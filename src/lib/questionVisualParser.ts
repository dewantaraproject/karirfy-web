import { AKHLAK_TYPES, TIU_TYPES, TKP_TYPES, TWK_TYPES } from "./examTaxonomy";

export type QuestionPhaseTone =
  | "c-rose"
  | "c-dune"
  | "c-mauve"
  | "c-sapphire"
  | "c-crimson"
  | "c-graphite";

export type InlineMathToken =
  | { kind: "text"; value: string }
  | { kind: "radical"; body: string; prefix?: string; index?: string }
  | { kind: "fraction"; num: string; den: string; whole?: string; suffix?: string }
  | { kind: "sup"; base: string; exp: string }
  | { kind: "symbol"; value: string };

export interface ParsedRouteNode {
  id: string;
  x: number;
  y: number;
  role: "start" | "goal" | "must" | "ban" | "plain";
}

export interface ParsedRouteEdge {
  from: string;
  to: string;
  both: boolean;
  curveOffset: number;
}

export interface ParsedRouteGraph {
  title: string;
  nodes: ParsedRouteNode[];
  edges: ParsedRouteEdge[];
  width: number;
  height: number;
  constraints: string[];
}

export interface ParsedTableBlock {
  headers: string[];
  rows: string[][];
  numericCols: boolean[];
  hasQuestionMark: boolean;
}

export interface ParsedQuantityItem {
  label: string;
  expression: string;
}

export interface ParsedStatementItem {
  marker: string;
  text: string;
}

export interface ParsedFractionTerm {
  raw: string;
  num?: string;
  den?: string;
  whole?: string;
  isQuery?: boolean;
}

export type QuestionStemBlock =
  | { kind: "prose"; text: string }
  | { kind: "table"; table: ParsedTableBlock }
  | { kind: "route-graph"; graph: ParsedRouteGraph }
  | { kind: "fraction-sequence"; terms: ParsedFractionTerm[] }
  | { kind: "quantity-cards"; items: ParsedQuantityItem[] }
  | { kind: "math-spotlight"; expression: string }
  | { kind: "statements"; items: ParsedStatementItem[]; variant: "roman" | "sufficiency" };

export interface ParsedQuestionVisuals {
  blocks: QuestionStemBlock[];
  hasRichVisual: boolean;
  primaryVisualKind:
    | "none"
    | "table"
    | "route-graph"
    | "fraction-sequence"
    | "quantity-cards"
    | "math-spotlight"
    | "statements";
}

const ROUTE_PLACE_NOUNS = "(?:Halte|Gudang|Stasiun|Dermaga|Pos|Hub|Titik|Simpul|Kota)";
const TABLE_DIVIDER_RE = /^\s*\|?(?:\s*:?-{2,}:?\s*\|)+\s*:?-{2,}:?\s*\|?\s*$/;
const ROMAN_STMT_RE = /^\s*\((I|II|III|IV|V|VI)\)\s+(.+)$/;
const NUM_STMT_RE = /^\s*\((\d+)\)\s+(.+)$/;
const MULTILINE_QUANT_RE = /^\s*((?:Kuantitas|Kolom)\s+[A-Z])\s*[:=]\s*(.+)$/i;
const SINGLE_LETTER_QUANT_RE = /^\s*([PQRXYZ])\s*=\s*(.+)$/;
const PAIRED_SINGLE_LETTER_SETS = new Set(["P,Q", "P,Q,R", "X,Y", "X,Y,Z"]);
const NUMERIC_CELL_RE =
  /^(?:[+-]?\s*(?:Rp\.?\s*)?\d[\d.,]*(?:\s*(?:%|persen|unit|paket|ruang|orang|hari|jam|menit|detik|kg|ton|liter|l|eks|eksemplar|buah|lembar|juta|jt|ribu|rb|m|cm|km|ha|m\^?2|cm\^?2))?|\?)$/i;

function pushTextToken(tokens: InlineMathToken[], value: string): void {
  if (!value) return;
  const last = tokens[tokens.length - 1];
  if (last && last.kind === "text") {
    last.value += value;
  } else {
    tokens.push({ kind: "text", value });
  }
}

function findMatchingParen(text: string, openIdx: number): number {
  let depth = 0;
  for (let i = openIdx; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === "(") depth += 1;
    else if (ch === ")") {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function isValidMathFraction(
  num: string,
  den: string,
  text: string,
  matchStart: number,
  matchEnd: number,
): boolean {
  if (num === "24" && den === "7") return false;
  if (/^0\d/.test(num) || /^0\d/.test(den)) return false;
  const nVal = Number(num);
  const dVal = Number(den);
  if (!Number.isFinite(nVal) || !Number.isFinite(dVal) || nVal <= 0 || dVal < 2) return false;
  if (dVal >= 1900 || nVal >= 1900) return false;
  if (dVal === 110) return false;
  if (text[matchEnd] === "/") return false;
  if (matchStart > 0 && text[matchStart - 1] === "/") return false;

  const prefix = text.slice(Math.max(0, matchStart - 28), matchStart);
  if (
    /\b(?:no\.?|nomor|pasal|ayat|uu|pp|perpres|permen|kepmen|se|sk|tanggal|tgl|lahir|skor|soal|progres|halaman|hal\.?)\s*$/i.test(
      prefix,
    )
  ) {
    return false;
  }
  if (/\b(?:tanggal|tgl|bulan)\s+\d{1,2}\s*$/i.test(prefix)) return false;
  return true;
}

function isDivisionContext(text: string, wsStart: number, afterEnd: number): boolean {
  const left = text.slice(Math.max(0, wsStart - 24), wsStart);
  const right = text.slice(afterEnd, Math.min(text.length, afterEnd + 24));

  // Relational operators: <= -> ≤, >= -> ≥, != -> ≠
  // Arrows (inline prose): <-> -> ↔, -> -> →
  // Tight digit x digit: 1x2 -> 1×2, 3x3 -> 3×3 (excluding hex 0x...)
  // Variable `a x` or `b y` stays literal.
  if (/\d,\d\s*$/.test(left) || /^\s*\d+,\d/.test(right)) return true;
  if (/(?:\d+\/\d+|\))\s*$/.test(left) || /^\s*(?:\(|akar|sqrt|\u221a|\d+\/\d+)/i.test(right)) {
    return true;
  }
  if (/\^[0-9a-zA-Z]+\s*$/.test(left) || /^\s*\d+\^[0-9a-zA-Z]+/.test(right)) return true;

  // Triple ratio a : b : c must stay ':'
  if (/:\s*\d/.test(right) || /\d\s*:\s*$/.test(left.replace(/\d[\d.,]*\s*$/, ""))) {
    return false;
  }

  // Explicit ratio cues stay ':' unless overridden by explicit pembagian without skala
  if (/\b(?:skala|perbandingan|rasio)\b/i.test(left)) return false;
  if (/\b(?:pembagian|dibagi)\b/i.test(text) && !/\bskala\b/i.test(text)) return true;
  if (/^\s*[\d.]+\s*=\s*(?:\.\.\.|…|\?)/.test(right)) return true;
  return false;
}

export function tokenizeInlineMath(text: string): InlineMathToken[] {
  if (!text) return [];
  const tokens: InlineMathToken[] = [];
  let i = 0;

  while (i < text.length) {
    const rest = text.slice(i);
    const prevChar = i > 0 ? text[i - 1] : "";
    const boundaryBefore = i === 0 || !/[A-Za-z0-9_.]/.test(prevChar);

    // 0. Relational operators & inline arrows
    if (rest.startsWith("<->")) {
      tokens.push({ kind: "symbol", value: "\u2194" });
      i += 3;
      continue;
    }
    if (rest.startsWith("->")) {
      tokens.push({ kind: "symbol", value: "\u2192" });
      i += 2;
      continue;
    }
    if (rest.startsWith("<=")) {
      tokens.push({ kind: "symbol", value: "\u2264" });
      i += 2;
      continue;
    }
    if (rest.startsWith(">=")) {
      tokens.push({ kind: "symbol", value: "\u2265" });
      i += 2;
      continue;
    }
    if (rest.startsWith("!=")) {
      tokens.push({ kind: "symbol", value: "\u2260" });
      i += 2;
      continue;
    }

    // 1. Radicals: optional numeric/single-var prefix + akar(...)/sqrt(...)/√(...)
    if (boundaryBefore) {
      const radPrefixMatch = rest.match(
        /^(\d+(?:[.,]\d+)?)\s*(?:(akar|sqrt)\s*\(|(\u221a)(?:\(|([A-Za-z0-9]+(?:[.,]\d+)?)))/i,
      );
      if (radPrefixMatch) {
        const prefix = radPrefixMatch[1];
        if (radPrefixMatch[4]) {
          tokens.push({ kind: "radical", body: radPrefixMatch[4], prefix });
          i += radPrefixMatch[0].length;
          continue;
        }
        const openIdx = i + radPrefixMatch[0].length - 1;
        const closeIdx = findMatchingParen(text, openIdx);
        if (closeIdx > openIdx) {
          tokens.push({ kind: "radical", body: text.slice(openIdx + 1, closeIdx), prefix });
          i = closeIdx + 1;
          continue;
        }
      }

      const singleVarRad = rest.match(/^([a-z])\s*(?:akar|sqrt)\s*\(/i);
      if (
        singleVarRad &&
        (i === 0 || /(?:^|[=+\-*/\u00d7\u00f7:(]\s*)$/.test(text.slice(Math.max(0, i - 6), i)))
      ) {
        const openIdx = i + singleVarRad[0].length - 1;
        const closeIdx = findMatchingParen(text, openIdx);
        if (closeIdx > openIdx) {
          tokens.push({
            kind: "radical",
            body: text.slice(openIdx + 1, closeIdx),
            prefix: singleVarRad[1],
          });
          i = closeIdx + 1;
          continue;
        }
      }

      const bareWordRad = rest.match(/^(?:akar|sqrt)\s*\(/i);
      if (bareWordRad) {
        const openIdx = i + bareWordRad[0].length - 1;
        const closeIdx = findMatchingParen(text, openIdx);
        if (closeIdx > openIdx) {
          tokens.push({ kind: "radical", body: text.slice(openIdx + 1, closeIdx) });
          i = closeIdx + 1;
          continue;
        }
      }

      if (text[i] === "\u221a") {
        if (text[i + 1] === "(") {
          const closeIdx = findMatchingParen(text, i + 1);
          if (closeIdx > i + 1) {
            tokens.push({ kind: "radical", body: text.slice(i + 2, closeIdx) });
            i = closeIdx + 1;
            continue;
          }
        } else {
          const bareSymRad = rest.match(/^\u221a([A-Za-z0-9]+(?:[.,]\d+)*)/);
          if (bareSymRad) {
            tokens.push({ kind: "radical", body: bareSymRad[1] });
            i += bareSymRad[0].length;
            continue;
          }
        }
      }

      if (text[i] === "\u221b") {
        if (text[i + 1] === "(") {
          const closeIdx = findMatchingParen(text, i + 1);
          if (closeIdx > i + 1) {
            tokens.push({ kind: "radical", body: text.slice(i + 2, closeIdx), index: "3" });
            i = closeIdx + 1;
            continue;
          }
        } else {
          const bareCubeRad = rest.match(/^\u221b([A-Za-z0-9]+(?:[.,]\d+)*)/);
          if (bareCubeRad) {
            tokens.push({ kind: "radical", body: bareCubeRad[1], index: "3" });
            i += bareCubeRad[0].length;
            continue;
          }
        }
      }
    }

    // 2. Exponents: (...)^exp or ident^exp
    if (text[i] === "(") {
      const closeIdx = findMatchingParen(text, i);
      if (closeIdx > i && closeIdx - i <= 64 && !text.slice(i, closeIdx).includes("\n")) {
        const afterParen = text.slice(closeIdx + 1);
        const expMatch = afterParen.match(/^\^(?:\(([^()]+)\)|(-?[0-9]+|[A-Za-z])\b)/);
        if (expMatch) {
          tokens.push({
            kind: "sup",
            base: text.slice(i, closeIdx + 1),
            exp: expMatch[1] ?? expMatch[2],
          });
          i = closeIdx + 1 + expMatch[0].length;
          continue;
        }
      }
    }

    if (boundaryBefore) {
      const supMatch = rest.match(
        /^([A-Za-z0-9]+(?:[.,]\d+)?)\^(?:\(([^()]+)\)|(-?[0-9]+|[A-Za-z])\b)/,
      );
      if (supMatch) {
        tokens.push({
          kind: "sup",
          base: supMatch[1],
          exp: supMatch[2] ?? supMatch[3],
        });
        i += supMatch[0].length;
        continue;
      }
    }

    // 3. Mixed & simple numeric fractions (negative lookahead excludes '^' so 1/2^2 renders 1/2²)
    if (i === 0 || !/[A-Za-z0-9_.,/]/.test(prevChar)) {
      const mixedMatch = rest.match(/^(\d+)\s+(\d+)\/(\d+)(%?)(?![A-Za-z0-9_./^])/);
      if (mixedMatch) {
        const whole = mixedMatch[1];
        const num = mixedMatch[2];
        const den = mixedMatch[3];
        const suffix = mixedMatch[4] || undefined;
        if (isValidMathFraction(num, den, text, i, i + mixedMatch[0].length - (suffix ? 1 : 0))) {
          tokens.push({
            kind: "fraction",
            whole,
            num,
            den,
            ...(suffix ? { suffix } : {}),
          });
          i += mixedMatch[0].length;
          continue;
        }
      }

      const fracMatch = rest.match(/^(\d+)\/(\d+)(%?)(?![A-Za-z0-9_./^])/);
      if (fracMatch) {
        const num = fracMatch[1];
        const den = fracMatch[2];
        const suffix = fracMatch[3] || undefined;
        if (isValidMathFraction(num, den, text, i, i + fracMatch[0].length - (suffix ? 1 : 0))) {
          tokens.push({
            kind: "fraction",
            num,
            den,
            ...(suffix ? { suffix } : {}),
          });
          i += fracMatch[0].length;
          continue;
        }
      }
    }

    // 4. Math constant `pi` -> π
    if ((i === 0 || !/[A-Za-z_]/.test(prevChar)) && rest.startsWith("pi")) {
      const nextAfterPi = text[i + 2] ?? "";
      if (!/[A-Za-z0-9_]/.test(nextAfterPi)) {
        const beforeSlice = text.slice(Math.max(0, i - 24), i);
        const afterSlice = text.slice(i + 2, Math.min(text.length, i + 24));
        const hasBeforeCue =
          /(?:[=+\-*/\u00d7\u00f7:^(\[]\s*|\d\s*|\b(?:gunakan|nilai|dengan|diketahui|luas|keliling|volume|sudut|radian)\s+)$/.test(
            beforeSlice,
          );
        const hasAfterCue =
          /^\s*(?:[=+\-*/\u00d7\u00f7:^)\]]|x\s|\d|\b[rd]\b|cm|m\b|rad|derajat|kuadrat)/.test(
            afterSlice,
          );
        if (hasBeforeCue || hasAfterCue) {
          tokens.push({ kind: "symbol", value: "\u03c0" });
          i += 2;
          continue;
        }
      }
    }

    // 5a. Tight digit multiplication: 1x2, 15x16, 3x3 (skip hex 0x...)
    if (
      text[i] === "x" &&
      i > 0 &&
      /\d/.test(prevChar) &&
      /\d/.test(text[i + 1] ?? "") &&
      !(prevChar === "0" && (i === 1 || !/[A-Za-z0-9]/.test(text[i - 2])))
    ) {
      tokens.push({ kind: "symbol", value: "\u00d7" });
      i += 1;
      continue;
    }

    // 5b. Numeric `x` -> × and division `:` -> ÷
    if (/\s/.test(text[i])) {
      const opMatch = rest.match(/^(\s+)(x|:)(\s+)/);
      if (opMatch) {
        const [fullOp, leadWs, opSym, trailWs] = opMatch;
        const leftCtx = text.slice(Math.max(0, i - 16), i);
        const rightCtx = text.slice(i + fullOp.length, Math.min(text.length, i + fullOp.length + 16));
        const validLeft = /(?:\d|%|pi|\))\s*$/i.test(leftCtx);
        const validRight = /^(?:\d|\(|akar|sqrt|\u221a|pi\b)/i.test(rightCtx);

        if (opSym === "x" && validLeft && validRight) {
          pushTextToken(tokens, leadWs);
          tokens.push({ kind: "symbol", value: "\u00d7" });
          pushTextToken(tokens, trailWs);
          i += fullOp.length;
          continue;
        }
        if (opSym === ":" && validLeft && validRight && isDivisionContext(text, i, i + fullOp.length)) {
          pushTextToken(tokens, leadWs);
          tokens.push({ kind: "symbol", value: "\u00f7" });
          pushTextToken(tokens, trailWs);
          i += fullOp.length;
          continue;
        }
      }
    }

    pushTextToken(tokens, text[i]);
    i += 1;
  }

  return tokens;
}

export function parseRouteOptionChain(text: string): string[] | null {
  if (!text) return null;
  const trimmed = text.trim();
  if (!/^[A-Z](?:\s*(?:\u2192|->)\s*[A-Z]){1,5}$/.test(trimmed)) {
    return null;
  }
  const nodes = trimmed
    .split(/\s*(?:\u2192|->)\s*/)
    .map((part) => part.trim())
    .filter(Boolean);
  if (nodes.length < 2 || nodes.length > 6) return null;
  return nodes.every((n) => /^[A-Z]$/.test(n)) ? nodes : null;
}

function isNumericTableCell(raw: string): boolean {
  const cell = raw.trim();
  if (!cell) return false;
  return NUMERIC_CELL_RE.test(cell);
}

function isQuestionMarkCell(raw: string): boolean {
  const cell = raw.trim();
  return cell === "?" || /\(\?\)/.test(cell) || /(?:^|\s)\?(?:\s|$)/.test(cell);
}

function splitPipeCells(line: string): string[] | null {
  if (!line.includes("|")) return null;
  if (ROMAN_STMT_RE.test(line) || NUM_STMT_RE.test(line) || MULTILINE_QUANT_RE.test(line)) {
    return null;
  }
  let normalized = line.trim();
  if (!normalized) return null;
  if (normalized.startsWith("|")) normalized = normalized.slice(1);
  if (normalized.endsWith("|")) normalized = normalized.slice(0, -1);
  const cells = normalized.split("|").map((c) => c.trim());
  if (cells.length < 2) return null;
  if (cells[0] === "" || cells.some((c) => /^[=+\-*/<>]\s*\d/.test(c))) return null;
  return cells;
}

function tryParsePipeTableAt(
  lines: string[],
  startIdx: number,
): { table: ParsedTableBlock; endIdx: number } | null {
  const collected: { cells: string[] | null; isDivider: boolean }[] = [];
  let idx = startIdx;

  while (idx < lines.length) {
    const line = lines[idx];
    if (!line.trim()) break;
    if (TABLE_DIVIDER_RE.test(line)) {
      collected.push({ cells: null, isDivider: true });
      idx += 1;
      continue;
    }
    const cells = splitPipeCells(line);
    if (!cells) break;
    collected.push({ cells, isDivider: false });
    idx += 1;
  }

  const dataRows = collected
    .filter((entry): entry is { cells: string[]; isDivider: boolean } => !entry.isDivider && Boolean(entry.cells))
    .map((entry) => entry.cells);

  if (dataRows.length < 2) return null;
  const colCount = dataRows[0].length;
  if (colCount < 2 || dataRows[0].some((h) => !h)) return null;
  if (!dataRows.every((row) => row.length === colCount)) return null;

  const headers = dataRows[0];
  const rows = dataRows.slice(1);
  const hasQuestionMark =
    rows.some((r) => r.some(isQuestionMarkCell)) || headers.some(isQuestionMarkCell);
  const numericCols = headers.map((_, cIdx) => {
    const numCount = rows.filter((r) => isNumericTableCell(r[cIdx] ?? "")).length;
    return rows.length > 0 && numCount / rows.length >= 0.6;
  });

  return {
    table: { headers, rows, numericCols, hasQuestionMark },
    endIdx: idx,
  };
}

function tryParseStatementsAt(
  lines: string[],
  startIdx: number,
): { items: ParsedStatementItem[]; variant: "roman" | "sufficiency"; endIdx: number } | null {
  const firstRoman = lines[startIdx].match(ROMAN_STMT_RE);
  if (firstRoman) {
    const items: ParsedStatementItem[] = [];
    let idx = startIdx;
    while (idx < lines.length) {
      const m = lines[idx].match(ROMAN_STMT_RE);
      if (!m) break;
      items.push({ marker: `(${m[1]})`, text: m[2].trim() });
      idx += 1;
    }
    if (items.length >= 2) {
      return { items, variant: "roman", endIdx: idx };
    }
  }

  const firstNum = lines[startIdx].match(NUM_STMT_RE);
  if (firstNum) {
    const items: ParsedStatementItem[] = [];
    let idx = startIdx;
    while (idx < lines.length) {
      const m = lines[idx].match(NUM_STMT_RE);
      if (!m) break;
      items.push({ marker: `(${m[1]})`, text: m[2].trim() });
      idx += 1;
    }
    if (items.length >= 2) {
      return { items, variant: "sufficiency", endIdx: idx };
    }
  }

  return null;
}

function pointToSegmentDist(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
): { dist: number; t: number; signedDist: number } {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-6) return { dist: Math.hypot(px - ax, py - ay), t: 0, signedDist: 0 };
  const t = ((px - ax) * dx + (py - ay) * dy) / lenSq;
  const clamped = Math.max(0, Math.min(1, t));
  const projX = ax + clamped * dx;
  const projY = ay + clamped * dy;
  const len = Math.sqrt(lenSq);
  const nx = -dy / len;
  const ny = dx / len;
  const signedDist = (px - ax) * nx + (py - ay) * ny;
  return { dist: Math.hypot(px - projX, py - projY), t, signedDist };
}

function tryParseRouteGraph(text: string): ParsedRouteGraph | null {
  const edgeMatches = [...text.matchAll(/\b([A-Z])\s*(\u2194|<->|\u2192|->)\s*([A-Z])\b/g)];
  if (edgeMatches.length < 3) return null;

  const rawEdges: { from: string; to: string; both: boolean }[] = [];
  const seenEdge = new Set<string>();
  const edgeNodes: string[] = [];

  for (const m of edgeMatches) {
    const from = m[1];
    const op = m[2];
    const to = m[3];
    if (from === to) continue;
    const both = op === "\u2194" || op === "<->";
    const key = both ? [from, to].sort().join("<->") : `${from}->${to}`;
    if (!seenEdge.has(key)) {
      seenEdge.add(key);
      rawEdges.push({ from, to, both });
    }
    if (!edgeNodes.includes(from)) edgeNodes.push(from);
    if (!edgeNodes.includes(to)) edgeNodes.push(to);
  }

  const nodeIds: string[] = [];
  const parenNodesMatch = text.match(/\(([A-Z](?:\s*,\s*[A-Z]){3,7})\)/);
  if (parenNodesMatch) {
    for (const ch of parenNodesMatch[1].split(",")) {
      const id = ch.trim();
      if (/^[A-Z]$/.test(id) && !nodeIds.includes(id)) nodeIds.push(id);
    }
  }
  for (const id of edgeNodes) {
    if (!nodeIds.includes(id)) nodeIds.push(id);
  }

  if (rawEdges.length < 3 || nodeIds.length < 4) return null;

  const startMatch =
    text.match(
      new RegExp(
        `(?:berangkat|dikirim|bergerak|mulai|asal|start)\\s+(?:dari\\s+)?(?:${ROUTE_PLACE_NOUNS}\\s+)?([A-Z])\\b`,
        "i",
      ),
    ) ||
    text.match(
      new RegExp(`\\bdari\\s+(?:${ROUTE_PLACE_NOUNS}\\s+)?([A-Z])\\s+(?:menuju|ke)\\b`, "i"),
    );
  const goalMatch =
    text.match(
      new RegExp(
        `(?:menuju|tujuan|sampai)\\s+(?:${ROUTE_PLACE_NOUNS}\\s+)?([A-Z])\\b`,
        "i",
      ),
    ) ||
    text.match(
      new RegExp(
        `\\bdari\\s+(?:${ROUTE_PLACE_NOUNS}\\s+)?[A-Z]\\s+ke\\s+(?:${ROUTE_PLACE_NOUNS}\\s+)?([A-Z])\\b`,
        "i",
      ),
    );
  const mustMatch = text.match(
    new RegExp(
      `(?:wajib|harus)\\s+(?:melewati|singgah\\s+di)\\s+(?:${ROUTE_PLACE_NOUNS}\\s+)?([A-Z])\\b`,
      "i",
    ),
  );
  const banMatch = text.match(
    new RegExp(
      `(?:tidak boleh|dilarang|hindari)\\s+(?:melewati|singgah\\s+di|masuk(?:\\s+ke)?|mengunjungi)\\s+(?:${ROUTE_PLACE_NOUNS}\\s+)?([A-Z])\\b`,
      "i",
    ),
  );
  const maxSegMatch = text.match(/(?:batas\s+)?maksimal\s+(\d+)\s+segmen/i);

  const startId = startMatch?.[1] && nodeIds.includes(startMatch[1]) ? startMatch[1] : nodeIds[0];
  const goalId =
    goalMatch?.[1] && nodeIds.includes(goalMatch[1]) && goalMatch[1] !== startId
      ? goalMatch[1]
      : nodeIds[nodeIds.length - 1];
  const mustId = mustMatch?.[1] && nodeIds.includes(mustMatch[1]) ? mustMatch[1] : undefined;
  const banId = banMatch?.[1] && nodeIds.includes(banMatch[1]) ? banMatch[1] : undefined;

  const constraints: string[] = [];
  if (maxSegMatch) constraints.push(`Maks. ${maxSegMatch[1]} segmen`);
  if (mustId) constraints.push(`Wajib ${mustId}`);
  if (banId) constraints.push(`Dilarang ${banId}`);

  const width = 360;
  const height = 220;
  const others = nodeIds.filter((id) => id !== startId && id !== goalId);
  const coords = new Map<string, { x: number; y: number }>();
  coords.set(startId, { x: 56, y: 110 });
  coords.set(goalId, { x: 304, y: 110 });

  const topCount = Math.ceil(others.length / 2);
  const bottomCount = others.length - topCount;
  const topNodes = others.slice(0, topCount);
  const bottomNodes = others.slice(topCount);

  topNodes.forEach((id, idx) => {
    const x = topCount === 1 ? 180 : 122 + (idx * (238 - 122)) / (topCount - 1);
    const y = topCount >= 3 && idx === Math.floor(topCount / 2) ? 38 : 48;
    coords.set(id, { x: Math.round(x), y });
  });
  bottomNodes.forEach((id, idx) => {
    const x = bottomCount === 1 ? 180 : 122 + (idx * (238 - 122)) / (bottomCount - 1);
    const y = bottomCount >= 3 && idx === Math.floor(bottomCount / 2) ? 182 : 172;
    coords.set(id, { x: Math.round(x), y });
  });

  const nodes: ParsedRouteNode[] = nodeIds.map((id) => {
    const pos = coords.get(id) ?? { x: 180, y: 110 };
    const role: ParsedRouteNode["role"] =
      id === startId
        ? "start"
        : id === goalId
          ? "goal"
          : id === banId
            ? "ban"
            : id === mustId
              ? "must"
              : "plain";
    return { id, x: pos.x, y: pos.y, role };
  });

  const edges: ParsedRouteEdge[] = rawEdges.map((edge) => {
    const a = coords.get(edge.from)!;
    const b = coords.get(edge.to)!;
    let curveOffset = 0;

    // Bend chord away if it passes within 22px of any intermediate node center
    for (const node of nodes) {
      if (node.id === edge.from || node.id === edge.to) continue;
      const { dist, t, signedDist } = pointToSegmentDist(node.x, node.y, a.x, a.y, b.x, b.y);
      if (t > 0.05 && t < 0.95 && dist < 22) {
        if (Math.abs(signedDist) > 0.5) {
          curveOffset = signedDist > 0 ? -28 : 28;
        } else {
          const midY = (a.y + b.y) / 2;
          curveOffset = midY <= 110 ? -28 : 28;
        }
        break;
      }
    }

    // Offset parallel opposite one-way edges so arrowheads never collide
    if (
      curveOffset === 0 &&
      !edge.both &&
      rawEdges.some((other) => !other.both && other.from === edge.to && other.to === edge.from)
    ) {
      curveOffset = 22;
    }

    return {
      from: edge.from,
      to: edge.to,
      both: edge.both,
      curveOffset,
    };
  });

  const title = startId && goalId ? `Peta Jaringan Rute (${startId} -> ${goalId})` : "Peta Jaringan Rute";
  return { title, nodes, edges, width, height, constraints };
}

function tryParseFractionSequence(
  prose: string,
): { before: string; terms: ParsedFractionTerm[]; after: string } | null {
  const seqRe =
    /(?<![A-Za-z0-9=/])((?:(?:\d+\s+)?\d+\/\d+)(?:\s*[,;]\s*(?:(?:\d+\s+)?\d+\/\d+|\d+|\.{3,4}|\u2026|\?|[xy])){2,}(?:\s*[,;]\s*(?:\.{3,4}|\u2026|\?))?)/g;

  for (const match of prose.matchAll(seqRe)) {
    const full = match[1];
    const startIdx = match.index ?? 0;
    const beforeSlice = prose.slice(Math.max(0, startIdx - 12), startIdx);
    if (/=\s*$/.test(beforeSlice)) continue;

    const rawTokens = full
      .split(/\s*[,;]\s*/)
      .map((t) => t.trim())
      .filter(Boolean);

    const fracCount = rawTokens.filter((t) => /^(?:\d+\s+)?\d+\/\d+$/.test(t)).length;
    if (fracCount < 3) continue;

    const terms: ParsedFractionTerm[] = rawTokens.map((tok) => {
      if (/^(?:\.{3,4}|\u2026|\?)$/.test(tok)) {
        return { raw: "?", isQuery: true };
      }
      if (/^[xy]$/.test(tok)) {
        return { raw: tok, isQuery: true };
      }
      const mixed = tok.match(/^(\d+)\s+(\d+)\/(\d+)$/);
      if (mixed) {
        return { raw: tok, whole: mixed[1], num: mixed[2], den: mixed[3] };
      }
      const simple = tok.match(/^(\d+)\/(\d+)$/);
      if (simple) {
        return { raw: tok, num: simple[1], den: simple[2] };
      }
      return { raw: tok };
    });

    // Ensure sequence ends with a trailing '?' tile when continuing a series
    const last = terms[terms.length - 1];
    const hasInlineQuery = terms.some((t) => t.isQuery);
    if (!last?.isQuery && !hasInlineQuery) {
      terms.push({ raw: "?", isQuery: true });
    }

    const before = prose.slice(0, startIdx).trim();
    const after = prose
      .slice(startIdx + full.length)
      .replace(/^[.\s]+/, "")
      .trim();

    return { before, terms, after };
  }

  return null;
}

function cleanQuantityLeadPrefix(before: string): string {
  const trimmed = before.trim();
  if (
    /^(?:Diketahui|Diberikan)\s+(?:tiga\s+)?(?:bilangan(?:\s+(?:berpangkat|irasional|pecahan))?|kuantitas|besaran)\s*:?\s*$/i.test(
      trimmed,
    ) ||
    /^(?:Diketahui|Diberikan|Jika|Apabila)\s*:?\s*$/i.test(trimmed)
  ) {
    return "";
  }
  return trimmed
    .replace(/(?:^|\.\s+)(?:Jika|Apabila|Diketahui|Diberikan)\s*$/i, (m) =>
      m.startsWith(".") ? "." : "",
    )
    .trim();
}

function cleanQuantityTailSuffix(after: string, hadLeadingConditional: boolean): string {
  let cleaned = after.replace(/^[,;.\s]+/, "").trim();
  if (!cleaned) return "";
  if (hadLeadingConditional && /^[a-z]/.test(cleaned)) {
    cleaned = cleaned[0].toUpperCase() + cleaned.slice(1);
  }
  return cleaned;
}

function scanExpressionUntilNextQuant(
  text: string,
  startIdx: number,
  expectedLabels: string[],
): { expr: string; nextSepIdx: number; nextLabelStart: number; nextLabel: string } | null {
  let depth = 0;
  for (let i = startIdx; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === "(") depth += 1;
    else if (ch === ")" && depth > 0) depth -= 1;

    if (depth === 0) {
      const rest = text.slice(i);
      for (const lbl of expectedLabels) {
        const sepRe = new RegExp(
          `^(?:\\s*(?:,|;)\\s*(?:dan|serta)?\\s*|\\s+(?:dan|serta)\\s+)(${lbl})\\s*=\\s*`,
          "i",
        );
        const m = rest.match(sepRe);
        if (m && m[1] === lbl) {
          return {
            expr: text.slice(startIdx, i).trim(),
            nextSepIdx: i,
            nextLabelStart: i + m[0].length,
            nextLabel: lbl,
          };
        }
      }
    }
  }
  return null;
}

function scanFinalQuantExpression(text: string, startIdx: number): { expr: string; endIdx: number } {
  let depth = 0;
  for (let i = startIdx; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === "(") depth += 1;
    else if (ch === ")" && depth > 0) depth -= 1;

    if (depth === 0) {
      if (ch === "\n" || ch === "?") {
        return { expr: text.slice(startIdx, i).trim(), endIdx: i };
      }
      if (ch === ".") {
        const prev = i > 0 ? text[i - 1] : "";
        const next = text[i + 1] ?? "";
        // Preserve thousand separators like 2.025, stop on sentence punctuation
        if (!(/\d/.test(prev) && /\d/.test(next))) {
          return { expr: text.slice(startIdx, i).trim(), endIdx: i + 1 };
        }
      }
      if (ch === ",") {
        const afterComma = text.slice(i + 1);
        if (/^\s*(?:manakah|hubungan|maka|tentukan|urutkan|pernyataan)\b/i.test(afterComma)) {
          return { expr: text.slice(startIdx, i).trim(), endIdx: i };
        }
      }
    }
  }
  return { expr: text.slice(startIdx).trim(), endIdx: text.length };
}

function tryParseInlineQuantities(
  prose: string,
): { before: string; items: ParsedQuantityItem[]; after: string } | null {
  const startRe = /(?<![A-Za-z0-9_])(P|X|A)\s*=\s*/g;
  const pairMap: Record<string, [string, string]> = {
    P: ["Q", "R"],
    X: ["Y", "Z"],
    A: ["B", "C"],
  };

  for (const m of prose.matchAll(startRe)) {
    const l1 = m[1];
    const [l2, l3] = pairMap[l1];
    const matchStart = m.index ?? 0;
    const expr1Start = matchStart + m[0].length;

    const hit2 = scanExpressionUntilNextQuant(prose, expr1Start, [l2]);
    if (!hit2 || !hit2.expr) continue;

    const hit3 = scanExpressionUntilNextQuant(prose, hit2.nextLabelStart, [l3]);
    if (hit3 && hit3.expr) {
      const fin = scanFinalQuantExpression(prose, hit3.nextLabelStart);
      if (!fin.expr) continue;
      const rawBefore = prose.slice(0, matchStart);
      const hadCond = /\b(?:jika|apabila)\s*$/i.test(rawBefore.trim());
      return {
        before: cleanQuantityLeadPrefix(rawBefore),
        items: [
          { label: l1, expression: hit2.expr },
          { label: l2, expression: hit3.expr },
          { label: l3, expression: fin.expr },
        ],
        after: cleanQuantityTailSuffix(prose.slice(fin.endIdx), hadCond || !cleanQuantityLeadPrefix(rawBefore)),
      };
    }

    const fin2 = scanFinalQuantExpression(prose, hit2.nextLabelStart);
    if (!fin2.expr) continue;
    const rawBefore = prose.slice(0, matchStart);
    const hadCond = /\b(?:jika|apabila)\s*$/i.test(rawBefore.trim());
    return {
      before: cleanQuantityLeadPrefix(rawBefore),
      items: [
        { label: l1, expression: hit2.expr },
        { label: l2, expression: fin2.expr },
      ],
      after: cleanQuantityTailSuffix(prose.slice(fin2.endIdx), hadCond || !cleanQuantityLeadPrefix(rawBefore)),
    };
  }

  return null;
}

function tryParseMultilineQuantities(
  lines: string[],
  startIdx: number,
): { items: ParsedQuantityItem[]; endIdx: number } | null {
  const items: ParsedQuantityItem[] = [];
  let idx = startIdx;
  while (idx < lines.length) {
    const line = lines[idx];
    if (!line.trim()) {
      if (items.length > 0 && idx + 1 < lines.length && MULTILINE_QUANT_RE.test(lines[idx + 1])) {
        idx += 1;
        continue;
      }
      break;
    }
    const m = line.match(MULTILINE_QUANT_RE);
    if (!m) break;
    items.push({ label: m[1].trim(), expression: m[2].trim() });
    idx += 1;
  }
  if (items.length >= 2) {
    return { items, endIdx: idx };
  }

  // Paired P = ... / Q = ... (+ R = ...) or X = ... / Y = ... (+ Z = ...) lines
  const firstSingle = lines[startIdx].match(SINGLE_LETTER_QUANT_RE);
  if (firstSingle && (firstSingle[1] === "P" || firstSingle[1] === "X")) {
    const singleItems: ParsedQuantityItem[] = [];
    let sIdx = startIdx;
    while (sIdx < lines.length) {
      const line = lines[sIdx];
      if (!line.trim()) {
        if (
          singleItems.length > 0 &&
          sIdx + 1 < lines.length &&
          SINGLE_LETTER_QUANT_RE.test(lines[sIdx + 1])
        ) {
          sIdx += 1;
          continue;
        }
        break;
      }
      const m = line.match(SINGLE_LETTER_QUANT_RE);
      if (!m) break;
      singleItems.push({
        label: m[1],
        expression: m[2].trim().replace(/\.$/, "").trim(),
      });
      sIdx += 1;
    }
    const labelKey = singleItems.map((it) => it.label).join(",");
    if (PAIRED_SINGLE_LETTER_SETS.has(labelKey)) {
      return { items: singleItems, endIdx: sIdx };
    }
  }

  return null;
}

function hasBalancedBrackets(text: string): boolean {
  const stack: string[] = [];
  for (const ch of text) {
    if (ch === "(" || ch === "[") stack.push(ch);
    else if (ch === ")") {
      if (stack.pop() !== "(") return false;
    } else if (ch === "]") {
      if (stack.pop() !== "[") return false;
    }
  }
  return stack.length === 0;
}

function isValidSpotlightExpr(raw: string, fullProse: string): boolean {
  const expr = raw.replace(/\s*(?:=|\badalah\b)\s*(?:\.\.\.|\u2026|\?)?\s*$/i, "").trim();
  if (expr.length < 5 || !hasBalancedBrackets(expr)) return false;
  // Reject multi-word prose phrases inside expression (`dari` is allowed as math connective: 15% dari 80)
  if (/\b(?!dari\b)[A-Za-z]{3,}\s+(?!dari\b)[A-Za-z]{3,}\b/i.test(expr)) return false;
  // Reject units like 52 m x 36 m or 8 cm x 5 cm
  if (/\b(?:cm|mm|km|m|kg|ton|liter|jam|menit|detik|hari|orang|unit)\s+[x\u00d7]/i.test(expr)) {
    return false;
  }
  if (/[x\u00d7]\s*\d+(?:[.,]\d+)?\s*(?:cm|mm|km|m)\b/i.test(expr)) {
    return false;
  }
  const hasArith =
    /(?:akar|sqrt|\u221a)\s*\(/i.test(expr) ||
    /\^/.test(expr) ||
    /\s[+*\u00d7\u00f7/]\s/.test(expr) ||
    /\s-\s/.test(expr) ||
    /(?:\d|%|pi|\))\s*x\s*(?:\d|\(|akar|sqrt|\u221a|pi\b)/i.test(expr) ||
    /(?:\d,\d|\))\s*:\s*(?:\d|\(|akar|sqrt|\d+\/\d+)/i.test(expr) ||
    (/\b(?:pembagian|dibagi|operasi)\b/i.test(fullProse) &&
      !/\bskala\b/i.test(fullProse) &&
      /\d[\d.,]*\s*:\s*\d[\d.,]*/.test(expr));

  if (!hasArith) return false;
  if (/^\d{1,2}:\d{2}$/.test(expr)) return false;
  if (/^\d+\s*:\s*\d+\s*:\s*\d+$/.test(expr)) return false;
  return true;
}

function splitLeadSentenceAndExpr(lhs: string): { lead: string; expr: string } {
  // Match a prose intro colon (preceded by letters, never a division operator like `) : (` or `2,25 : 0,625`)
  const proseColonMatch = lhs.match(/^([^\n]*?[A-Za-z]{2,}:)\s+([\s\S]+)$/);
  if (proseColonMatch && proseColonMatch[2].trim().length >= 5) {
    return {
      lead: proseColonMatch[1].trim(),
      expr: proseColonMatch[2].trim(),
    };
  }

  const working = lhs.trim();
  const cueRe =
    /^(.*?\b(?:hitung(?:lah)?|tentukan(?:lah)?|sederhanakan|nilai|hasil)(?:\s+(?:yang|paling|eksak|pasti|tepat|akhir|operasi|hitung|nilai|hasil))*\s+dari(?:\s+operasi(?:\s+hitung)?)?)\s*:?\s*(.+)$/i;
  const cueMatch = working.match(cueRe);
  if (cueMatch) {
    return {
      lead: `${cueMatch[1].trim().replace(/[:\s]+$/, "")}:`,
      expr: cueMatch[2].trim(),
    };
  }

  // Fallback sentence boundary (ignoring ellipsis `...` and decimals)
  const sentMatch = working.match(/^(.+?(?<!\.)\.(?!\.))\s+([^.].*)$/);
  if (sentMatch && hasBalancedBrackets(sentMatch[1])) {
    return { lead: sentMatch[1].trim(), expr: sentMatch[2].trim() };
  }

  return { lead: "", expr: working };
}

function tryExtractMathSpotlight(
  prose: string,
): { before: string; expression: string; after: string; stripFromProse: boolean } | null {
  if (!prose.trim()) return null;

  // Strategy 1: Target expression line/sentence ending in `= ...` / `= ?` OR `adalah ...`
  // Extract cleanly into `before` + `math-spotlight` + `after` with ZERO duplication.
  const eqTargetMatch = prose.match(
    /^(.*?)\s*(?:=\s*(?:\.\.\.|\u2026|\?)|(?<=\S)\s+adalah\s+(?:\.\.\.|\u2026|\?))(?=\s*$|\s*\n|[.?!])/m,
  );
  if (eqTargetMatch) {
    const fullMatchIdx = eqTargetMatch.index ?? 0;
    const prefixLines = prose.slice(0, fullMatchIdx).trim();
    const matchedLhs = eqTargetMatch[1].trim();
    const tailAfter = prose
      .slice(fullMatchIdx + eqTargetMatch[0].length)
      .replace(/^[.\s]+/, "")
      .trim();

    const { lead, expr } = splitLeadSentenceAndExpr(matchedLhs);
    if (isValidSpotlightExpr(expr, prose)) {
      const beforeParts = [prefixLines, lead].filter(Boolean);
      return {
        before: beforeParts.join("\n").trim(),
        expression: expr,
        after: tailAfter,
        stripFromProse: true,
      };
    }
  }

  // Strategy 2 & 3: Inline equivalence prompts (e.g. cpns26_tiu_setara_01..06: "48 x 12,5", "8,75 : 0,25").
  // Restrict to explicit multiplication/division so polynomial subtractions (a^2 - 4a) or sums (6 + 4 = 10) never match.
  const binaryMulDivRe =
    /(?<![A-Za-z0-9_^])((?:\(*(?:(?:akar|sqrt)\s*\([^)]*\)|\u221a\([^)]*\)|\d+(?:[.,]\d+)?(?:\s+\d+\/\d+|\/\d+)?%?)\)*)(?:\s+(?:[*\u00d7\u00f7/:]|x)\s+(?:\(*(?:(?:akar|sqrt)\s*\([^)]*\)|\u221a\([^)]*\)|\d+(?:[.,]\d+)?(?:\s+\d+\/\d+|\/\d+)?%?)\)*))+)(?![A-Za-z0-9_^])/gi;

  for (const m of prose.matchAll(binaryMulDivRe)) {
    const candidate = m[1].replace(/[.,;?]+$/, "").trim();
    const startIdx = m.index ?? 0;
    const endIdx = startIdx + m[1].length;
    const leftSlice = prose.slice(Math.max(0, startIdx - 18), startIdx);
    const rightSlice = prose.slice(endIdx, Math.min(prose.length, endIdx + 12));
    if (/\b(?:skala|perbandingan|pukul|jam)\s*$/i.test(leftSlice)) continue;
    if (/^\s*=/.test(rightSlice)) continue;
    if (isValidSpotlightExpr(candidate, prose)) {
      return { before: prose, expression: candidate, after: "", stripFromProse: false };
    }
  }

  return null;
}

export function parseQuestionStem(questionText: string): ParsedQuestionVisuals {
  const raw = (questionText || "").replace(/\r\n/g, "\n");
  if (!raw.trim()) {
    return { blocks: [], hasRichVisual: false, primaryVisualKind: "none" };
  }

  // 1. Check route graph across full prompt first
  const routeGraph = tryParseRouteGraph(raw);
  if (routeGraph) {
    return {
      blocks: [
        { kind: "prose", text: raw.trim() },
        { kind: "route-graph", graph: routeGraph },
      ],
      hasRichVisual: true,
      primaryVisualKind: "route-graph",
    };
  }

  // 2. Scan lines for pipe tables, multiline quantity blocks, and statements
  const lines = raw.split("\n");
  type Segment =
    | { kind: "prose"; text: string }
    | { kind: "table"; table: ParsedTableBlock }
    | { kind: "quantity-cards"; items: ParsedQuantityItem[] }
    | { kind: "statements"; items: ParsedStatementItem[]; variant: "roman" | "sufficiency" };

  const segments: Segment[] = [];
  let proseBuf: string[] = [];

  const flushProse = () => {
    const joined = proseBuf
      .map((line) => line.trim())
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
    if (joined) segments.push({ kind: "prose", text: joined });
    proseBuf = [];
  };

  let i = 0;
  while (i < lines.length) {
    const tableHit = tryParsePipeTableAt(lines, i);
    if (tableHit) {
      flushProse();
      segments.push({ kind: "table", table: tableHit.table });
      i = tableHit.endIdx;
      continue;
    }

    const quantHit = tryParseMultilineQuantities(lines, i);
    if (quantHit) {
      flushProse();
      segments.push({ kind: "quantity-cards", items: quantHit.items });
      i = quantHit.endIdx;
      continue;
    }

    const stmtHit = tryParseStatementsAt(lines, i);
    if (stmtHit) {
      flushProse();
      segments.push({ kind: "statements", items: stmtHit.items, variant: stmtHit.variant });
      i = stmtHit.endIdx;
      continue;
    }

    proseBuf.push(lines[i]);
    i += 1;
  }
  flushProse();

  // 3. Extract fraction sequences or inline quantities inside prose segments
  let blocks: QuestionStemBlock[] = [];
  let hasStructural = segments.some(
    (s) => s.kind === "table" || s.kind === "quantity-cards" || s.kind === "statements",
  );
  let hasTableOrQuant = segments.some((s) => s.kind === "table" || s.kind === "quantity-cards");

  for (const seg of segments) {
    if (seg.kind !== "prose") {
      blocks.push(seg);
      continue;
    }

    if (!hasTableOrQuant) {
      const seqHit = tryParseFractionSequence(seg.text);
      if (seqHit) {
        if (seqHit.before) blocks.push({ kind: "prose", text: seqHit.before });
        blocks.push({ kind: "fraction-sequence", terms: seqHit.terms });
        if (seqHit.after) blocks.push({ kind: "prose", text: seqHit.after });
        hasStructural = true;
        hasTableOrQuant = true;
        continue;
      }

      const inlineQuantHit = tryParseInlineQuantities(seg.text);
      if (inlineQuantHit) {
        if (inlineQuantHit.before) blocks.push({ kind: "prose", text: inlineQuantHit.before });
        blocks.push({ kind: "quantity-cards", items: inlineQuantHit.items });
        if (inlineQuantHit.after) blocks.push({ kind: "prose", text: inlineQuantHit.after });
        hasStructural = true;
        hasTableOrQuant = true;
        continue;
      }
    }

    blocks.push({ kind: "prose", text: seg.text });
  }

  // 4. Math spotlight only if no table / graph / sequence / quantity-cards / statements matched
  if (!hasStructural) {
    const nextBlocks: QuestionStemBlock[] = [];
    let matchedSpotlight = false;
    for (const b of blocks) {
      if (!matchedSpotlight && b.kind === "prose") {
        const spot = tryExtractMathSpotlight(b.text);
        if (spot) {
          matchedSpotlight = true;
          if (spot.stripFromProse) {
            if (spot.before) nextBlocks.push({ kind: "prose", text: spot.before });
            nextBlocks.push({ kind: "math-spotlight", expression: spot.expression });
            if (spot.after) nextBlocks.push({ kind: "prose", text: spot.after });
          } else {
            nextBlocks.push(b);
            nextBlocks.push({ kind: "math-spotlight", expression: spot.expression });
          }
          continue;
        }
      }
      nextBlocks.push(b);
    }
    blocks = nextBlocks;
  }

  const kinds = new Set(blocks.map((b) => b.kind));
  const primaryVisualKind: ParsedQuestionVisuals["primaryVisualKind"] = kinds.has("route-graph")
    ? "route-graph"
    : kinds.has("table")
      ? "table"
      : kinds.has("fraction-sequence")
        ? "fraction-sequence"
        : kinds.has("quantity-cards")
          ? "quantity-cards"
          : kinds.has("statements")
            ? "statements"
            : kinds.has("math-spotlight")
              ? "math-spotlight"
              : "none";

  return {
    blocks,
    hasRichVisual: primaryVisualKind !== "none",
    primaryVisualKind,
  };
}

export function resolveQuestionPhaseTone(
  question: { type?: string; category?: string; question?: string; matrixData?: unknown },
  primaryVisualKind?: ParsedQuestionVisuals["primaryVisualKind"],
): QuestionPhaseTone {
  const parsed =
    primaryVisualKind === undefined && question.question
      ? parseQuestionStem(question.question)
      : null;
  const visualKind = primaryVisualKind ?? parsed?.primaryVisualKind ?? "none";

  if (
    visualKind === "route-graph" ||
    (Array.isArray(question.matrixData) && question.matrixData.length > 0)
  ) {
    return "c-sapphire";
  }

  const typeLower = (question.type || "").trim().toLowerCase();
  const catLower = (question.category || "").trim().toLowerCase();
  const typeAndCat = `${typeLower} ${catLower}`;

  if (
    TWK_TYPES.has(typeLower) ||
    /\btwk\b|wawasan kebangsaan|pancasila|uud\s*1945|bhinneka|nkri|integritas|anti-?korupsi|bela negara|bahasa indonesia|eyd/i.test(
      typeAndCat,
    )
  ) {
    return "c-crimson";
  }

  if (
    TKP_TYPES.has(typeLower) ||
    AKHLAK_TYPES.has(typeLower) ||
    /\btkp\b|\bakhlak\b|pelayanan publik|jejaring kerja|sosial budaya|profesionalisme|anti-?radikalisme|tik & layanan/i.test(
      typeAndCat,
    )
  ) {
    return "c-rose";
  }

  if (visualKind === "fraction-sequence" || visualKind === "math-spotlight") {
    return "c-rose";
  }

  if (visualKind === "table") {
    const stemParsed = parsed ?? (question.question ? parseQuestionStem(question.question) : null);
    const tableBlock = stemParsed?.blocks.find(
      (b): b is Extract<QuestionStemBlock, { kind: "table" }> => b.kind === "table",
    );
    return tableBlock?.table.hasQuestionMark ? "c-sapphire" : "c-dune";
  }

  if (visualKind === "quantity-cards" || visualKind === "statements") {
    return "c-mauve";
  }

  const stemLower = (question.question || "").toLowerCase();
  if (
    /\b(?:pecahan|berhitung|perkalian setara|pembagian setara|persen|kuadrat|aritmatika)\b/i.test(
      typeAndCat,
    ) ||
    /\b(?:akar|sqrt)\s*\(|\u221a/.test(stemLower)
  ) {
    return "c-rose";
  }

  if (
    /\b(?:aljabar|deret|kecukupan data|perbandingan kuantitatif|peluang|himpunan|kombinatorika)\b/i.test(
      typeAndCat,
    )
  ) {
    return "c-mauve";
  }

  if (/\b(?:kombinasi optimal|tabel pernyataan)\b/i.test(typeAndCat)) {
    return "c-dune";
  }

  if (
    TIU_TYPES.has(typeLower) ||
    /\btiu\b|verbal reasoning|quantitative reasoning|logical reasoning|abstract reasoning|numerical matrix|penalaran|figural|silogisme|analitis/i.test(
      typeAndCat,
    )
  ) {
    return "c-sapphire";
  }

  return "c-graphite";
}
