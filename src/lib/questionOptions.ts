import { shuffleQuestionValues } from "../data/questionBank/questionRandom";
import type { QuestionItem } from "../types";

const explicitOption = /\b(?:opsi|pilihan(?: jawaban)?|jawaban|gambar|figur|option|choice|answer)\s+[A-G]\b/i;
const linkedChoices = /^(?:\s*\(?|both\s+)[A-G]\s*(?:dan|atau|and|or|&)\s*[A-G]\b/i;
const summaryChoice = /^(?:semua (?:jawaban|pilihan|opsi)|seluruh (?:jawaban|pilihan|opsi)|tidak ada (?:jawaban|pilihan|opsi)|(?:all|none) of the above)\b/i;

export const optionLabel = (index: number) => String.fromCharCode(65 + index);

export function shuffleQuestionOptions(question: QuestionItem, random = Math.random): QuestionItem {
  const { options } = question;
  if (
    options.length < 2 ||
    question.visual?.kind === "figural-odd-one" ||
    explicitOption.test(question.question) ||
    options.some(({ text }) => explicitOption.test(text) || linkedChoices.test(text))
  ) {
    return question;
  }

  const movable = shuffleQuestionValues(options.filter(({ text }) => !summaryChoice.test(text.trim())), random);
  let next = 0;
  const shuffled = options.map((option) => summaryChoice.test(option.text.trim()) ? option : movable[next++]);
  return { ...question, options: shuffled, sourceOptionOrder: question.sourceOptionOrder ?? options.map(({ id }) => id) };
}

const discussionReference =
  /(\b(?:opsi|pilihan(?: jawaban)?|jawaban(?: yang (?:benar|tepat))?(?: adalah)?|kunci(?: jawaban)?|option|choice|answer)(?:\s*:\s*|\s+)|\b(?:(?:kenapa|mengapa)\s+)?(?:bukan|selain|seperti|dibanding(?:kan)?(?:\s+dengan)?|sedangkan|sementara|adapun)\s+)([A-G](?!\.[A-Z]|\s*&)(?:(?:\s*[,/]\s*(?:(?:dan|atau|and|or)\s+)?|\s+(?:dan|atau|and|or)\s+)[A-G](?!\.[A-Z]|\s*&))*)\b|(\bpoin\s+[1-5]\s*\()([A-G])(?=\))|(\s\()([A-G])(?=\)(?:[\s.,;:!?)]|\r?\n|$))|(,\s+)([A-G](?:\s+(?:dan|atau)\s+[A-G])+)(?=\s+(?:berpola|adalah|merupakan|tidak|hanya|kurang|salah|keliru|lebih|termasuk|menunjukkan|menyatakan|memiliki|mengandung|justru|bersifat|tetap|masih)\b)/gi;

const cubeDiscussionReference =
  /(\b(?:opsi|pilihan(?: jawaban)?|jawaban(?: yang (?:benar|tepat))?(?: adalah)?|kunci(?: jawaban)?|option|choice|answer)(?:\s*:\s*|\s+))([A-G](?!\.[A-Z]|\s*&)(?:(?:\s*[,/]\s*(?:(?:dan|atau|and|or)\s+)?|\s+(?:dan|atau|and|or)\s+)[A-G](?!\.[A-Z]|\s*&))*)\b|(\bpoin\s+[1-5]\s*\()([A-G])(?=\))|((?:berhadapan\s+dengan\s+(?:sisi|bidang)\s+\S+|rusuk\s+yang\s+sama)\s*\()([A-G])(?=\))/gi;

const explicitIndoPrefix = /^\s*(?:opsi|pilihan|jawaban|kunci)\b/i;
const upperLabelList =
  /^[A-G](?:(?:\s*[,/]\s*(?:(?:dan|atau|and|or)\s+)?|\s+(?:dan|atau|and|or)\s+)[A-G])*$/;
const anyCaseLabelList =
  /^[A-Ga-g](?:(?:\s*[,/]\s*(?:(?:dan|atau|and|or)\s+)?|\s+(?:dan|atau|and|or)\s+)[A-Ga-g])*$/;

const cubeFacePrefixBeforeParen =
  /(?:baris\s+(?:atas|bawah)|sayap(?:\s+(?:atas|bawah))?|sisi|bidang|dinding|alas|tutup(?:\s+(?:atas|bawah))?|kotak|huruf)\s*$/i;
const cubeFaceDescriptorPattern =
  /\b(?:sisi|bidang|dinding|sayap(?:\s+(?:atas|bawah))?|alas|tutup(?:\s+(?:atas|bawah))?|baris\s+(?:atas|bawah)|ujung(?:\s+(?:kiri|kanan))?)\s+\(?[A-F]\)?\b/gi;
const cubeFaceRelationPattern =
  /\b[A-F]\s+(?:lawan|melompati|menuju|berhadapan\s+dengan)\s+[A-F]\b/gi;

const nonOptionNoise =
  /\b(?:[A-Z]\.){2,}|\b[A-Z]\.\s+(?=[A-Z][a-z]{2,})|\b[A-Z]\s*&\s*[A-Z]\b|\b[A-G](?:-[A-G])+\b|\b[CP]\s*\(\s*\d+\s*,\s*\d+\s*\)|'(?:(?:semua|sebagian|beberapa|tidak\s+ada)\s+)?[A-G]\s+(?:adalah|bukan|merupakan|pasti)\s+[A-G]'|\b(?:sisi|bidang|titik|sudut|garis|kubus|segitiga|persegi|vitamin|golongan|kelas|tipe|grup|tim|divisi|kolom|kuantitas|pelatihan|kota|toko|pipa|keran|mesin|produk|perusahaan|kandidat|pegawai|huruf|mobil|kereta|bus|kapal|pesawat|motor|sepeda|pelari|pekerja|peserta|proyek|ruang|gedung|paket|bagian|cabang|regu|kelompok|unit|jalur|blok|sektor|zona|wilayah|daerah|pos|loket|meja|kursi|pintu|lantai|rak|kotak|tabung|bejana|tangki|pompa|rute|stasiun|bandara|pelabuhan|sekolah|kampus|fakultas)\s+[A-G]\b/gi;
const bareLabel = /\b[A-G]\b/g;
const caseInsensitiveLabel = /\b[A-G]\b/gi;

function isValidPrefixLabelList(prefix: string, labels: string): boolean {
  if (upperLabelList.test(labels)) return true;
  return explicitIndoPrefix.test(prefix) && anyCaseLabelList.test(labels);
}

function isCubeFaceParenthetical(fullText: string, matchOffset: number): boolean {
  const prefix = fullText.slice(Math.max(0, matchOffset - 28), matchOffset);
  return cubeFacePrefixBeforeParen.test(prefix);
}

function getAlphaCubeFaceLabels(question: QuestionItem): Set<string> {
  if (question.visual?.kind !== "figural-cube-net") return new Set();
  const labels = new Set<string>();
  for (const cell of question.visual.cells) {
    const clean = (cell.faceLabel || "").trim().toUpperCase();
    if (/^[A-G]$/.test(clean)) labels.add(clean);
  }
  return labels;
}

function remapSinglePass(
  text: string,
  pattern: RegExp,
  references: Map<string, string>,
  guardCubeParen = false,
): string {
  return text.replace(
    pattern,
    (match, ...rest: unknown[]) => {
      const full = typeof rest[rest.length - 1] === "string" ? (rest[rest.length - 1] as string) : text;
      const offset = typeof rest[rest.length - 2] === "number" ? (rest[rest.length - 2] as number) : 0;
      const groups = rest.slice(0, -2) as (string | undefined)[];
      const [p1, l1, p2, l2, p3, l3, p4, l4] = groups;
      if (p1 && l1 && isValidPrefixLabelList(p1, l1)) {
        return (
          p1 +
          l1.replace(caseInsensitiveLabel, (label) => references.get(label.toUpperCase()) ?? label)
        );
      }
      if (p2 && l2 && /^[A-G]$/i.test(l2)) {
        return p2 + (references.get(l2.toUpperCase()) ?? l2);
      }
      if (
        p3 &&
        l3 &&
        /^[A-G]$/.test(l3) &&
        (!guardCubeParen || !isCubeFaceParenthetical(full, offset))
      ) {
        return p3 + (references.get(l3) ?? l3);
      }
      if (p4 && l4 && upperLabelList.test(l4)) {
        return (
          p4 +
          l4.replace(caseInsensitiveLabel, (label) => references.get(label.toUpperCase()) ?? label)
        );
      }
      return match;
    },
  );
}

function stripMatchedReferences(text: string, pattern: RegExp): string {
  return text.replace(
    pattern,
    (match, ...rest: unknown[]) => {
      const full = typeof rest[rest.length - 1] === "string" ? (rest[rest.length - 1] as string) : text;
      const offset = typeof rest[rest.length - 2] === "number" ? (rest[rest.length - 2] as number) : 0;
      const groups = rest.slice(0, -2) as (string | undefined)[];
      const [p1, l1, p2, l2, p3, l3, p4, l4] = groups;
      if (p1 && l1 && isValidPrefixLabelList(p1, l1)) return "";
      if (p2 && l2 && /^[A-G]$/i.test(l2)) return "";
      if (
        p3 &&
        l3 &&
        /^[A-G]$/.test(l3) &&
        !isCubeFaceParenthetical(full, offset)
      ) {
        return "";
      }
      if (p4 && l4 && upperLabelList.test(l4)) return "";
      return match;
    },
  );
}

export function getDiscussionForOptions(question: QuestionItem) {
  const text = typeof question.discussion === "string" ? question.discussion.trim() : "";
  const sourceLabels: [string, string][] = [];
  const display = new Map(question.options.map(({ id }, index) => [id, optionLabel(index)]));
  question.sourceOptionOrder?.forEach((id, index) => {
    const source = optionLabel(index);
    const label = display.get(id);
    if (label && label !== source) sourceLabels.push([source, label]);
  });
  if (sourceLabels.length === 0 || (!text && !question.explanationUrl)) return { text, sourceLabels: [] };
  if (question.explanationUrl) return { text, sourceLabels };

  const references = new Map(sourceLabels);
  const isCubeFaceDiscussion =
    question.visual?.kind === "figural-cube-net" ||
    /\b(?:[Ss]isi|[Bb]idang)\s+[A-G]\b/.test(text);

  if (isCubeFaceDiscussion) {
    return {
      text: remapSinglePass(text, cubeDiscussionReference, references, false),
      sourceLabels: [],
    };
  }

  const cubeFaceLabels = getAlphaCubeFaceLabels(question);
  const unrecognized = stripMatchedReferences(text, discussionReference)
    .replace(cubeFaceDescriptorPattern, " ")
    .replace(cubeFaceRelationPattern, " ")
    .replace(nonOptionNoise, " ")
    .match(bareLabel)
    ?.filter((label) => !cubeFaceLabels.has(label));
  if (unrecognized?.some((label) => references.has(label))) return { text, sourceLabels };

  return {
    text: remapSinglePass(text, discussionReference, references, true),
    sourceLabels: [],
  };
}
