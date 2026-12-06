import React, { useEffect, useState } from "react";
import { ModuleVisualBlock } from "./ModuleVisualBlock";

const TABLE_SEP_RE = /^\s*\|?[\s:-]+\|[\s|:-]*$/;
const HEADING_RE = /^(#{1,4})\s+(.+)$/;
const UL_RE = /^\s*[-•*]\s+(.+)$/;
const OL_RE = /^\s*(\d+)[.)]\s+(.+)$/;
const QUOTE_RE = /^\s*>\s?(.*)$/;
const FENCE_RE = /^```\s*([a-z]*)\s*$/;

function normalizeArrows(input: string): string {
  return input.replace(/\s*<->\s*/g, " ↔ ").replace(/\s*->\s*/g, " → ");
}

function splitTableRow(row: string): string[] {
  const trimmed = row.trim().replace(/^\|/, "").replace(/\|$/, "");
  return trimmed.split("|").map((cell) => cell.trim());
}

/**
 * Parses inline markdown (`formula/code`, ***bold italic***, **bold**, *italic*)
 * and renders inline backtick math/logic expressions as crisp `.math-chip` pills.
 * Never applies phonetic IPA slash parsing so fractions like 3/4 or 1/2 remain intact.
 */
export function renderInlineMarkdown(text: string, depth = 0): React.ReactNode {
  const normalized = normalizeArrows(text);
  if (depth > 4) return normalized;

  const nodes: React.ReactNode[] = [];
  const tokenRe =
    /(([(\[]?)`([^`]+)`([.,;:!?)\]]*)|\*\*\*(?=\S)([\s\S]+?)(?<=\S)\*\*\*|\*\*(?=\S)([\s\S]+?)(?<=\S)\*\*|\*(?=\S)([^*\n]+?)(?<=\S)\*)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRe.exec(normalized)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(normalized.slice(lastIndex, match.index));
    }

    const full = match[0];
    if (match[3] !== undefined) {
      const leadingPunct = match[2] ?? "";
      const chipText = match[3];
      const trailingPunct = match[4] ?? "";
      const chipEl = (
        <code key={`c-${depth}-${keyIdx++}`} className="math-chip">
          {chipText}
        </code>
      );

      if ((leadingPunct || trailingPunct) && chipText.length <= 26) {
        nodes.push(
          <span key={`cw-${depth}-${keyIdx++}`} className="math-chip-wrap">
            {leadingPunct}
            {chipEl}
            {trailingPunct}
          </span>,
        );
      } else {
        if (leadingPunct) nodes.push(leadingPunct);
        nodes.push(chipEl);
        if (trailingPunct) nodes.push(trailingPunct);
      }
    } else if (match[5] !== undefined) {
      nodes.push(
        <strong key={`bi-${depth}-${keyIdx++}`} className="md-strong">
          <em>{renderInlineMarkdown(match[5], depth + 1)}</em>
        </strong>,
      );
    } else if (match[6] !== undefined) {
      nodes.push(
        <strong key={`b-${depth}-${keyIdx++}`} className="md-strong">
          {renderInlineMarkdown(match[6], depth + 1)}
        </strong>,
      );
    } else if (match[7] !== undefined) {
      nodes.push(
        <em key={`i-${depth}-${keyIdx++}`} className="md-em">
          {renderInlineMarkdown(match[7], depth + 1)}
        </em>,
      );
    }

    lastIndex = match.index + full.length;
  }

  if (lastIndex < normalized.length) {
    nodes.push(normalized.slice(lastIndex));
  }

  return nodes.length === 1 ? nodes[0] : nodes;
}

export interface ModuleRichMarkdownProps {
  text: string;
  className?: string;
}

/**
 * Lightweight zero-dependency Markdown renderer supporting GFM tables,
 * headings, unordered/ordered lists, blockquotes, inline bold/italic,
 * arrows (-> to Unicode arrow), and crisp `.math-chip` inline badges.
 */
export const ModuleRichMarkdown: React.FC<ModuleRichMarkdownProps> = ({
  text,
  className,
}) => {
  if (!text || !text.trim()) return null;

  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let blockKey = 0;

  const isTableStart = (idx: number): boolean =>
    idx + 1 < lines.length &&
    lines[idx].includes("|") &&
    TABLE_SEP_RE.test(lines[idx + 1]) &&
    lines[idx + 1].includes("-");

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // 0. Fenced visual block (board, chain, steps, bars, graph, venn)
    const fenceMatch = trimmed.match(FENCE_RE);
    if (fenceMatch) {
      const specLines: string[] = [];
      i += 1;
      while (i < lines.length && lines[i].trim() !== "```") {
        specLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push(
        <ModuleVisualBlock
          key={`v-${blockKey++}`}
          kind={fenceMatch[1]}
          spec={specLines.join("\n")}
        />,
      );
      continue;
    }

    // 1. GFM Markdown Table
    if (isTableStart(i)) {
      const headers = splitTableRow(lines[i]);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes("|")) {
        rows.push(splitTableRow(lines[i]));
        i += 1;
      }

      blocks.push(
        <div key={`tbl-${blockKey++}`} className="md-table-wrap">
          <table className="md-table">
            <thead>
              <tr>
                {headers.map((h, hIdx) => (
                  <th key={hIdx}>{renderInlineMarkdown(h)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {headers.map((_, cIdx) => (
                    <td key={cIdx}>{renderInlineMarkdown(row[cIdx] ?? "")}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // 2. Headings (# - ####)
    const headingMatch = trimmed.match(HEADING_RE);
    if (headingMatch) {
      blocks.push(
        <h4 key={`h-${blockKey++}`} className="md-heading">
          {renderInlineMarkdown(headingMatch[2])}
        </h4>,
      );
      i += 1;
      continue;
    }

    // 3. Blockquotes (> ...)
    if (QUOTE_RE.test(trimmed)) {
      const quoteLines: string[] = [];
      while (i < lines.length && QUOTE_RE.test(lines[i].trim())) {
        quoteLines.push(lines[i].trim().replace(QUOTE_RE, "$1"));
        i += 1;
      }
      blocks.push(
        <blockquote key={`q-${blockKey++}`} className="md-quote">
          {quoteLines.map((ql, qIdx) => (
            <p key={qIdx} className="md-p">
              {renderInlineMarkdown(ql)}
            </p>
          ))}
        </blockquote>,
      );
      continue;
    }

    // 4. Unordered List (- / • / * )
    if (UL_RE.test(line)) {
      const items: string[] = [];
      while (i < lines.length && UL_RE.test(lines[i])) {
        const m = lines[i].match(UL_RE);
        if (m) items.push(m[1]);
        i += 1;
      }
      blocks.push(
        <ul key={`ul-${blockKey++}`} className="md-list">
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineMarkdown(item)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    // 5. Ordered List (1. / 2) )
    if (OL_RE.test(line)) {
      const items: Array<{ num: string; text: string }> = [];
      while (i < lines.length && OL_RE.test(lines[i])) {
        const m = lines[i].match(OL_RE);
        if (m) items.push({ num: m[1], text: m[2] });
        i += 1;
      }
      blocks.push(
        <ol key={`ol-${blockKey++}`} className="md-olist">
          {items.map((item, idx) => (
            <li key={idx}>
              <span className="md-olist__num">{item.num}.</span>
              <span>{renderInlineMarkdown(item.text)}</span>
            </li>
          ))}
        </ol>,
      );
      continue;
    }

    // 6. Standard Paragraph
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !FENCE_RE.test(lines[i].trim()) &&
      !isTableStart(i) &&
      !HEADING_RE.test(lines[i].trim()) &&
      !QUOTE_RE.test(lines[i].trim()) &&
      !UL_RE.test(lines[i]) &&
      !OL_RE.test(lines[i])
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }

    blocks.push(
      <p key={`p-${blockKey++}`} className="md-p">
        {paraLines.map((pl, pIdx) => (
          <React.Fragment key={pIdx}>
            {pIdx > 0 && <br />}
            {renderInlineMarkdown(pl)}
          </React.Fragment>
        ))}
      </p>,
    );
  }

  return <div className={className ? `md-body ${className}` : "md-body"}>{blocks}</div>;
};

export const RichMarkdown = ModuleRichMarkdown;

export interface FormulaDisplayProps {
  text: string;
  className?: string;
  interactiveMatrix?: boolean;
}

interface ParsedFormulaTile {
  key: string;
  value: string;
  chips?: string[];
  mode: "arrow" | "colon" | "item";
}

function extractCompactChips(val: string): string[] | undefined {
  const cleaned = val.trim();
  const upperLettersRe =
    /^(?:[A-Z](?:=\d+)?)(?:\s+(?:[A-Z](?:=\d+)?)){2,}$/;
  if (upperLettersRe.test(cleaned)) {
    return cleaned.split(/\s+/);
  }
  return undefined;
}

/**
 * Converts pipe-delimited formula strings (e.g. "Jarak: J = K x W | Kecepatan: K = J / W")
 * into either structured rows or an Interactive Gradient Matrix
 * (clickable tiles + focused active insight strip).
 */
export const FormulaDisplay: React.FC<FormulaDisplayProps> = ({
  text,
  className,
  interactiveMatrix = false,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    setActiveIdx(0);
  }, [text]);

  const cleaned = text.trim();
  if (!cleaned) return null;

  const rawParts = cleaned
    .split(/\s+\|\s+/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (rawParts.length <= 1) {
    return (
      <div
        className={
          className
            ? `md-formula-single ${interactiveMatrix ? "md-formula-single--accent" : ""} ${className}`
            : `md-formula-single${interactiveMatrix ? " md-formula-single--accent" : ""}`
        }
      >
        {renderInlineMarkdown(cleaned)}
      </div>
    );
  }

  let heading: string | null = null;
  const parts = [...rawParts];
  const firstColon = parts[0].indexOf(":");
  const restHaveColon = parts.slice(1).every((p) => p.includes(":"));
  if (firstColon > 0 && !restHaveColon) {
    const candidateHead = parts[0].slice(0, firstColon).trim();
    const candidateBody = parts[0].slice(firstColon + 1).trim();
    if (candidateHead && candidateBody) {
      heading = candidateHead;
      parts[0] = candidateBody;
    }
  }

  const allColonPairs = parts.every((p) => p.includes(":"));
  const allArrowPairs = !allColonPairs && parts.every((p) => /\s*(?:->|→)\s*/.test(p));

  const tiles: ParsedFormulaTile[] = parts.map((part) => {
    if (allColonPairs) {
      const cIdx = part.indexOf(":");
      const left = part.slice(0, cIdx).trim();
      const right = part.slice(cIdx + 1).trim();
      return { key: left, value: right, chips: extractCompactChips(right), mode: "colon" };
    }
    if (allArrowPairs) {
      const [left, ...rightParts] = part.split(/\s*(?:->|→)\s*/);
      const val = rightParts.join(" → ");
      return { key: left.trim(), value: val.trim(), chips: extractCompactChips(val), mode: "arrow" };
    }
    return { key: "", value: part, chips: extractCompactChips(part), mode: "item" };
  });

  if (interactiveMatrix && tiles.length >= 2) {
    const safeIdx = Math.min(activeIdx, tiles.length - 1);
    const activeTile = tiles[safeIdx];
    const hasOddLast = tiles.length % 2 === 1;
    const compactGrid = tiles.every((t) => t.key.length + t.value.length <= 92);

    return (
      <div className={className ? `md-formula-stack ${className}` : "md-formula-stack"}>
        {heading && <span className="md-formula-heading">{renderInlineMarkdown(heading)}</span>}

        <div
          className={compactGrid ? "gm-matrix" : "gm-matrix gm-matrix--single"}
          role="listbox"
          aria-label="Bagan rumus interaktif"
        >
          {tiles.map((tile, idx) => {
            const isActive = idx === safeIdx;
            const spanFull = compactGrid && hasOddLast && idx === tiles.length - 1;
            return (
              <button
                key={idx}
                type="button"
                role="option"
                aria-selected={isActive}
                onClick={() => setActiveIdx(idx)}
                className={`md-kv-row gm-tile${isActive ? " gm-tile--active" : ""}${spanFull ? " gm-tile--span2" : ""}`}
              >
                {tile.key && (
                  <div className="gm-tile__head">
                    <span className="gm-tile__key">{renderInlineMarkdown(tile.key)}</span>
                    {tile.chips && (
                      <span className="gm-tile__count">{tile.chips.length} item</span>
                    )}
                  </div>
                )}

                {tile.chips ? (
                  <div className="gm-tile__chips">
                    {tile.chips.map((ch, cIdx) => (
                      <span key={cIdx} className="gm-chip">
                        {ch}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="gm-tile__val">{renderInlineMarkdown(tile.value)}</div>
                )}
              </button>
            );
          })}
        </div>

        {/* Focused Active Insight Strip tinted with the active phase gradient */}
        <div className="gm-focus" aria-live="polite">
          <div className="gm-focus__top">
            <span className="gm-focus__label">
              {activeTile.key ? (
                <>Fokus: {renderInlineMarkdown(activeTile.key)}</>
              ) : (
                `Pola ${safeIdx + 1} dari ${tiles.length}`
              )}
            </span>
            <span className="gm-focus__index">
              {safeIdx + 1}/{tiles.length}
            </span>
          </div>
          <div className="gm-focus__body">
            {activeTile.chips
              ? activeTile.chips.join(" · ")
              : renderInlineMarkdown(activeTile.value)}
          </div>
        </div>
      </div>
    );
  }

  if (allArrowPairs) {
    return (
      <div className={className ? `md-formula-stack ${className}` : "md-formula-stack"}>
        {heading && <span className="md-formula-heading">{renderInlineMarkdown(heading)}</span>}
        <div className="md-kv-list">
          {tiles.map((tile, idx) => (
            <div key={idx} className="md-kv-row">
              <span className="md-kv-key">{renderInlineMarkdown(tile.key)}</span>
              <span className="md-kv-arrow" aria-hidden="true">
                →
              </span>
              <span className="md-kv-val">{renderInlineMarkdown(tile.value)}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (allColonPairs) {
    return (
      <div className={className ? `md-formula-stack ${className}` : "md-formula-stack"}>
        {heading && <span className="md-formula-heading">{renderInlineMarkdown(heading)}</span>}
        <div className="md-kv-list">
          {tiles.map((tile, idx) => (
            <div key={idx} className="md-kv-row md-kv-row--colon">
              <span className="md-kv-key">{renderInlineMarkdown(tile.key)}</span>
              <span className="md-kv-val">{renderInlineMarkdown(tile.value)}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={className ? `md-formula-stack ${className}` : "md-formula-stack"}>
      {heading && <span className="md-formula-heading">{renderInlineMarkdown(heading)}</span>}
      <div className="md-kv-list">
        {tiles.map((tile, idx) => (
          <div key={idx} className="md-kv-item">
            {renderInlineMarkdown(tile.value)}
          </div>
        ))}
      </div>
    </div>
  );
};
