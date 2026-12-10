import { supabase, withTimeout } from "./supabase";
import { getOfflineQuestionsByTypes } from "./offlinePackService";
import { normalizeSupabaseQuestionRow, QUESTION_SELECT } from "./questionRows";
import { loadSeenQuestionIds, markQuestionsAsSeen } from "./seenQuestions";
import { shuffleQuestionOptions } from "./questionOptions";
import { applyReviewedQuestion } from "../data/questionBank/questionCorrections";
import { createQuestionRandom, hashQuestionSeed } from "../data/questionBank/questionRandom";
import type {
  QuestionItem,
  QuizSessionConfig,
} from "../types";

export { normalizeSupabaseQuestionRow } from "./questionRows";
export { loadSeenQuestionIds, markQuestionsAsSeen };

let numericalMatrixBankPromise:
  | Promise<typeof import("../data/questionBank/NumericalMatrix")["default"]>
  | undefined;
let digitSymbolBankPromise:
  | Promise<typeof import("../data/questionBank/Digitsymbol")["default"]>
  | undefined;
let speedAccuracyBankPromise:
  | Promise<typeof import("../data/questionBank/speedAccuracy")["speedAccuracyQuestions"]>
  | undefined;
let fallbackQuestionsBankPromise:
  | Promise<typeof import("../data/questionBank/fallbackQuestions")["getFallbackQuestions"]>
  | undefined;
let visualBankPromise:
  | Promise<typeof import("../data/questionBank/visualExercises")["visualExerciseBank"]>
  | undefined;
const verifiedTopicBankPromises = new Map<string, Promise<QuestionItem[]>>();

function loadNumericalMatrixBank() {
  if (!numericalMatrixBankPromise) {
    numericalMatrixBankPromise = import("../data/questionBank/NumericalMatrix")
      .then((m) => m.default)
      .catch((error) => {
        numericalMatrixBankPromise = undefined;
        throw error;
      });
  }
  return numericalMatrixBankPromise;
}

function loadDigitSymbolBank() {
  if (!digitSymbolBankPromise) {
    digitSymbolBankPromise = import("../data/questionBank/Digitsymbol")
      .then((m) => m.default)
      .catch((error) => {
        digitSymbolBankPromise = undefined;
        throw error;
      });
  }
  return digitSymbolBankPromise;
}

function loadSpeedAccuracyBank() {
  if (!speedAccuracyBankPromise) {
    speedAccuracyBankPromise = import("../data/questionBank/speedAccuracy")
      .then((m) => m.speedAccuracyQuestions)
      .catch((error) => {
        speedAccuracyBankPromise = undefined;
        throw error;
      });
  }
  return speedAccuracyBankPromise;
}

function loadFallbackQuestionsBank() {
  if (!fallbackQuestionsBankPromise) {
    fallbackQuestionsBankPromise = import("../data/questionBank/fallbackQuestions")
      .then((m) => m.getFallbackQuestions)
      .catch((error) => {
        fallbackQuestionsBankPromise = undefined;
        throw error;
      });
  }
  return fallbackQuestionsBankPromise;
}

function loadVisualExerciseBank() {
  if (!visualBankPromise) {
    visualBankPromise = import("../data/questionBank/visualExercises")
      .then((m) => m.visualExerciseBank)
      .catch((error) => {
        visualBankPromise = undefined;
        throw error;
      });
  }
  return visualBankPromise;
}

function loadVerifiedTopicBank(topicKey: string): Promise<QuestionItem[]> {
  const key = topicKey.trim().toLowerCase();
  const cached = verifiedTopicBankPromises.get(key);
  if (cached) return cached;

  let loader: Promise<QuestionItem[]>;
  switch (key) {
    case "twk integritas":
      loader = import("../data/questionBank/cpnsTwkIntegritas").then(
        (m) => m.CPNS_TWK_INTEGRITAS_QUESTIONS,
      );
      break;
    case "tkp anti-radikalisme":
      loader = import("../data/questionBank/cpnsTkpAntiRadikalisme").then(
        (m) => m.CPNS_TKP_ANTIRADIKALISME_QUESTIONS,
      );
      break;
    case "tkp tik & layanan digital":
      loader = import("../data/questionBank/cpnsTkpTikDigital").then(
        (m) => m.CPNS_TKP_TIK_DIGITAL_QUESTIONS,
      );
      break;
    case "core values akhlak":
      loader = import("../data/questionBank/bumnAkhlakQuestions").then(
        (m) => m.BUMN_AKHLAK_QUESTIONS,
      );
      break;
    case "tiu perbandingan kuantitatif":
      loader = import("../data/questionBank/tiuQuantitativeCompare").then(
        (m) => m.TIU_QUANTITATIVE_COMPARE_QUESTIONS,
      );
      break;
    case "tiu figural spasial":
      loader = import("../data/questionBank/tiuFiguralSpatial").then(
        (m) => m.TIU_FIGURAL_SPATIAL_QUESTIONS,
      );
      break;
    default:
      return Promise.resolve([]);
  }

  const tracked = loader.catch((error) => {
    verifiedTopicBankPromises.delete(key);
    throw error;
  });
  verifiedTopicBankPromises.set(key, tracked);
  return tracked;
}

const VERIFIED_LOCAL_TOPIC_KEYS = new Set([
  "twk integritas",
  "tkp anti-radikalisme",
  "tkp tik & layanan digital",
  "core values akhlak",
  "tiu perbandingan kuantitatif",
  "tiu figural spasial",
]);

function applySafeOptionOrder(
  questions: QuestionItem[],
  tryoutPackageIndex?: number,
): QuestionItem[] {
  return questions.map((question) =>
    tryoutPackageIndex && tryoutPackageIndex >= 1
      ? shuffleQuestionOptions(
          question,
          createQuestionRandom(hashQuestionSeed(`pkg:${tryoutPackageIndex}:${question.id}`)),
        )
      : shuffleQuestionOptions(question),
  );
}

export function prioritizeUnseenQuestions(
  pool: QuestionItem[],
  count: number,
  seenIds: Set<string>,
): QuestionItem[] {
  if (count <= 0 || pool.length === 0) return [];
  const uniqueMap = new Map<string, QuestionItem>();
  pool.forEach((q) => {
    if (!uniqueMap.has(q.id)) {
      uniqueMap.set(q.id, q);
    }
  });
  const deduped = Array.from(uniqueMap.values());
  const unseenVerified = shuffleArray(
    deduped.filter((q) => !seenIds.has(q.id) && Boolean(q.verifiedAt)),
  );
  const unseenUnverified = shuffleArray(
    deduped.filter((q) => !seenIds.has(q.id) && !q.verifiedAt),
  );
  const unseen = [...unseenVerified, ...unseenUnverified];
  if (unseen.length >= count) {
    return unseen.slice(0, count);
  }
  const seenVerified = shuffleArray(
    deduped.filter((q) => seenIds.has(q.id) && Boolean(q.verifiedAt)),
  );
  const seenUnverified = shuffleArray(
    deduped.filter((q) => seenIds.has(q.id) && !q.verifiedAt),
  );
  return [...unseen, ...seenVerified, ...seenUnverified].slice(0, count);
}

const GENERIC_CATEGORY_PREFIXES = new Set([
  "twk",
  "twk 2026",
  "tiu",
  "tkp",
  "tkp 2026",
  "sjt",
  "verbal",
  "numerical",
  "numerik",
  "figural",
  "tiu figural",
  "tiu numerik",
  "tiu verbal",
  "logika",
  "logical",
  "critical reasoning",
  "akhlak",
  "anti-radikalisme",
  "tik",
  "perbandingan kuantitatif",
]);

export type FiguralSubtype2026 =
  | "matriks"
  | "serial"
  | "analogi"
  | "odd"
  | "cube"
  | "other_legacy";

export type NumericSubtype2026 =
  | "qk"
  | "deret"
  | "berhitung"
  | "matriks_angka"
  | "cerita"
  | "visual_noncore";

export type VerbalLogicSubtype2026 =
  | "silogisme"
  | "induktif"
  | "analitis"
  | "fallback_wacana"
  | "fallback_argumen"
  | "excluded_legacy";

export type SkdPackageBand = "standard" | "hard" | "extreme" | "p13" | "p14" | "p15" | "p16";

export const SKD_HARD_ID_PREFIX = "cpns26_hard_";
export const SKD_EXTREME_ID_PREFIX = "cpns26_ext_";
export const SKD_P13_ID_PREFIX = "cpns26_p13_";
export const SKD_P14_ID_PREFIX = "cpns26_p14_";
export const SKD_P15_ID_PREFIX = "cpns26_p15_";
export const SKD_P16_ID_PREFIX = "cpns26_p16_";

export function getSkdPackageBand(packageIndex?: number): SkdPackageBand {
  const idx = Math.floor(packageIndex ?? 0);
  if (idx === 16) return "p16";
  if (idx === 15) return "p15";
  if (idx === 14) return "p14";
  if (idx === 13) return "p13";
  if (idx >= 11) return "extreme";
  if (idx >= 9) return "hard";
  return "standard";
}

export function getSkdRelativePackageIndex(packageIndex: number): number {
  const idx = Math.floor(packageIndex);
  if (idx >= 13) return 1;
  if (idx >= 11) return idx - 10;
  if (idx >= 9) return idx - 8;
  return Math.max(1, idx);
}

export function getSkdBandIdPrefix(band?: SkdPackageBand): string | null {
  switch (band) {
    case "hard":
      return SKD_HARD_ID_PREFIX;
    case "extreme":
      return SKD_EXTREME_ID_PREFIX;
    case "p13":
      return SKD_P13_ID_PREFIX;
    case "p14":
      return SKD_P14_ID_PREFIX;
    case "p15":
      return SKD_P15_ID_PREFIX;
    case "p16":
      return SKD_P16_ID_PREFIX;
    default:
      return null;
  }
}

export function getQuestionSkdBand(q: Pick<QuestionItem, "id">): SkdPackageBand {
  const idLower = String(q.id ?? "").trim().toLowerCase();
  if (idLower.startsWith(SKD_P16_ID_PREFIX)) return "p16";
  if (idLower.startsWith(SKD_P15_ID_PREFIX)) return "p15";
  if (idLower.startsWith(SKD_P14_ID_PREFIX)) return "p14";
  if (idLower.startsWith(SKD_P13_ID_PREFIX)) return "p13";
  if (idLower.startsWith(SKD_EXTREME_ID_PREFIX)) return "extreme";
  if (idLower.startsWith(SKD_HARD_ID_PREFIX)) return "hard";
  return "standard";
}

export interface SkdFilterOptions {
  pure2026?: boolean;
  minNeeded?: number;
  packageBand?: SkdPackageBand;
}

function isFiguralDomainItem(q: QuestionItem): boolean {
  const typeLower = (q.type ?? "").trim().toLowerCase();
  if (typeLower === "abstract reasoning" || typeLower === "tiu figural spasial") {
    return true;
  }
  if (q.visual?.kind === "figural-odd-one" || q.visual?.kind === "figural-cube-net") {
    return true;
  }
  const catLower = (q.category ?? "").trim().toLowerCase();
  return /^(?:tiu\s+)?figural\b|^spasial\s+3d|^spatial\b|^mekanika\s+visual|^pattern\s+(?:matrix|sequence|logic)|^logical\s+matrix|^odd[\s-]*one|^analogi\s+transformasi|^visual\s+(?:folding|rotation)/.test(
    catLower,
  );
}

export function classifyFiguralSubtype(q: QuestionItem): FiguralSubtype2026 {
  const cat = (q.category ?? "").trim().toLowerCase();
  const stem = (q.question ?? "").trim().toLowerCase();

  // Category FIRST so in-place replaced IDs (e.g. cpns26_fig_odd_01..24 with
  // category "TIU Figural - Penalaran Matriks 3x3") classify as pure 2026.
  if (/matriks|matrix/i.test(cat)) return "matriks";
  if (/\b(?:serial|deret|pattern\s+sequence|pattern\s+logic)\b/i.test(cat)) return "serial";
  if (/\banalogi\b/i.test(cat)) return "analogi";

  if (/^figural\s*-\s*pola$/i.test(cat)) {
    if (/matriks/i.test(stem)) return "matriks";
    if (/\banalogi\b/i.test(stem)) return "analogi";
    if (/jaring-jaring|kubus/i.test(stem)) return "cube";
    if (/pencerminan|bayangan\s+cermin|potongan|pecahan|penyusun/i.test(stem)) {
      return "other_legacy";
    }
    return "serial";
  }

  if (q.visual?.kind === "figural-odd-one" || /ketidaksamaan|odd[\s-]*one/i.test(cat)) {
    return "odd";
  }
  if (
    q.visual?.kind === "figural-cube-net" ||
    /kubus|dadu|cube[\s-]*net|3d\s+cubes|net\s+counting|sisi\s+berhadapan/i.test(cat)
  ) {
    return "cube";
  }
  if (
    /roda\s+gigi|gear|katrol|lipat\s+kertas|paper\s+punch|folding|pencerminan|jam|mirror|reflection|hitung\s+balok|tampak\s+atas|tangram|konstruksi|spasial\s+3d|spatial|rotation|diagonal\s+count/i.test(
      cat,
    )
  ) {
    return "other_legacy";
  }

  if (!cat) {
    if (/fig_odd/i.test(q.id)) return "odd";
    if (/fig_cube|cube-net/i.test(q.id)) return "cube";
  }
  return "other_legacy";
}

export function isPure2026FiguralSubtype(subtype: FiguralSubtype2026): boolean {
  return subtype === "matriks" || subtype === "serial" || subtype === "analogi";
}

function isFiguralOddItem(q: QuestionItem): boolean {
  return isFiguralDomainItem(q) && classifyFiguralSubtype(q) === "odd";
}

function isFiguralCubeItem(q: QuestionItem): boolean {
  return isFiguralDomainItem(q) && classifyFiguralSubtype(q) === "cube";
}

function isNumericDomainItem(q: QuestionItem): boolean {
  const typeLower = (q.type ?? "").trim().toLowerCase();
  return (
    typeLower === "quantitative reasoning" ||
    typeLower === "tiu perbandingan kuantitatif"
  );
}

export function classifyNumericSubtype(q: QuestionItem): NumericSubtype2026 {
  const cat = (q.category ?? "").trim().toLowerCase();
  const stem = (q.question ?? "").trim().toLowerCase();
  const visualKind = String((q.visual as { kind?: unknown } | undefined)?.kind ?? "")
    .trim()
    .toLowerCase();
  const isVisual = Boolean(q.imageUrl || q.visual);

  if (
    /matriks\s*(?:angka|numerik|deret)|pola\s+(?:matriks|bilangan\s+tabel)|tabel\s*angka/i.test(cat) ||
    visualKind === "matrix" ||
    visualKind === "number-matrix" ||
    (Array.isArray(q.matrixData) && q.matrixData.length > 0) ||
    /^\s*\[\s*(?:-?\d+|\?)\s*\|\s*(?:-?\d+|\?)\s*\|\s*(?:-?\d+|\?)\s*\]\s*$/m.test(stem)
  ) {
    return "matriks_angka";
  }

  if (
    /perbandingan\s+kuantitatif|quantitative\s+comparison|kecukupan\s+data|data\s+sufficiency/i.test(
      cat,
    ) ||
    /kolom\s+a[\s\S]*kolom\s+b|hubungan\s+(?:yang\s+(?:tepat|benar)\s+)?antara\s+(?:kuantitas\s+)?(?:x\s+dan\s+y|p\s*,\s*q|p\s+dan\s+q|x\s*,\s*y)|bandingkan\s+kuantitas/i.test(
      stem,
    )
  ) {
    return "qk";
  }

  if (
    isVisual &&
    /geometri|garis\s+bilangan|irisan\s+interval|nilai\s+mutlak\s+visual|histogram|dot\s+plot|grafik|spinner|kotak\s+bola|diagram\s+venn/i.test(
      cat,
    )
  ) {
    return "visual_noncore";
  }

  if (
    /deret\s+angka|pola\s+bilangan|barisan\s+bilangan/i.test(cat) ||
    (/deret|barisan/i.test(cat) &&
      !/aula|kursi|gedung|tabungan|gaji|produksi|pekerja/i.test(stem))
  ) {
    return "deret";
  }

  if (
    /berhitung|identitas\s+kuadrat|operasi\s+hitung|perkalian\s+setara|pembagian\s+setara|operasi\s+setara/i.test(cat) &&
    !/larutan|pedagang|toko|pekerja|kendaraan|mesin|tabungan|proyek|jarak/i.test(stem)
  ) {
    return "berhitung";
  }

  return "cerita";
}

function isVerbalLogicDomainItem(q: QuestionItem): boolean {
  const typeLower = (q.type ?? "").trim().toLowerCase();
  return (
    typeLower === "verbal reasoning" ||
    typeLower === "logical reasoning" ||
    typeLower === "penalaran analitis & data"
  );
}

export function classifyVerbalLogicSubtype(q: QuestionItem): VerbalLogicSubtype2026 {
  const cat = (q.category ?? "").trim().toLowerCase();
  const id = (q.id ?? "").trim().toLowerCase();
  const typeLower = (q.type ?? "").trim().toLowerCase();

  // Check Penalaran Induktif FIRST so "Penalaran Induktif - Analogi" is never excluded as legacy Analogi.
  if (/penalaran\s+induktif|\binduktif\b/i.test(cat)) return "induktif";

  if (
    /\b(?:sinonim|antonim|pengelompokan\s+(?:kata|konsep)|padanan\s+hubungan|analogi\s+(?:kata|kalimat|verbal))\b/i.test(
      cat,
    )
  ) {
    return "excluded_legacy";
  }

  const isBknAnalitisOrSilogisme =
    /\b(?:silogisme|penalaran\s+analitis|penalaran\s+induktif|memperkuat|memperlemah|evaluasi\s+argumen)\b/i.test(cat) ||
    typeLower === "penalaran analitis & data";
  if (
    !isBknAnalitisOrSilogisme &&
    (/^arch_criticalreasoning_/i.test(id) || /\bcritical\s+reasoning\b/i.test(cat))
  ) {
    return "excluded_legacy";
  }

  if (
    /gerbang\s+(?:syarat|negasi|logika)|kisi\s+koordinat|arah\s+mata\s+angin|pohon\s+keluarga|struktur\s+organisasi|rentang\s+kendali/i.test(
      cat,
    )
  ) {
    return "excluded_legacy";
  }

  if (
    typeLower === "penalaran analitis & data" ||
    /penalaran\s+analitis|\banalitis\b|\bpuzzle\b|graf\s+peringkat|jalur\s+syarat|pohon\s+keputusan|jaringan\s+rute|\brute\b|memperkuat|memperlemah|evaluasi\s+argumen/i.test(
      cat,
    )
  ) {
    return "analitis";
  }

  if (
    /silogisme|deduksi|kuantor|implikasi|diagram\s+euler|benar\/salah|logika\s*-\s*logika/i.test(
      cat,
    )
  ) {
    return "silogisme";
  }

  if (/penalaran\s+wacana/i.test(cat)) return "fallback_wacana";
  if (/analisis\s+argumen/i.test(cat)) return "fallback_argumen";

  return "excluded_legacy";
}

export function isPure2026VerbalSubtype(subtype: VerbalLogicSubtype2026): boolean {
  return subtype === "silogisme" || subtype === "induktif" || subtype === "analitis";
}

const QUESTION_THEME_RULES: Array<[string, RegExp]> = [
  ["netralitas-asn", /netralitas\s+(?:asn|program|birokrasi|aparatur)|dan\s+netralitas|kampanye.*pasangan\s+calon|pilkada.*media\s+sosial|deklarasi.*pasangan\s+calon/i],
  ["penggelapan-jabatan", /penggelapan\s+dalam\s+jabatan|pasal\s+8\s+uu\s+tipikor/i],
  ["pemalsuan-buku", /pemalsuan\s+(?:buku|daftar)|pasal\s+9\s+uu\s+tipikor|\(pasal\s+9\)/i],
  ["perbuatan-curang-pengadaan", /perbuatan\s+curang|pasal\s+7\s+uu\s+tipikor|\(pasal\s+7\)/i],
  ["pengembalian-kerugian", /pengembalian\s+kerugian\s+negara|pasal\s+4\s+uu\s+tipikor|\(pasal\s+4\)/i],
  ["pemerasan-jabatan", /pemerasan\s+dalam\s+jabatan|pasal\s+12\s+huruf\s+e/i],
  ["suap-aktif-pasif", /suap\s+aktif|suap\s+pasif/i],
  ["gratifikasi", /gratifikasi/i],
  ["benturan-kepentingan", /benturan\s+kepentingan|konflik\s+kepentingan|pasal\s+12\s+huruf\s+i/i],
  ["whistleblowing", /whistleblow|pelapor(?:an)?\s+pelanggaran/i],
  ["lhkpn", /\blhkpn\b/i],
  ["aset-fasilitas-negara", /aset\s*(?:&|dan)\s*fasilitas\s+negara|pemisahan\s+aset\s+publik/i],
  ["rahasia-jabatan", /rahasia\s+jabatan|kerahasiaan\s+(?:soal|informasi\s+strategis\s+jabatan)/i],
  ["disiplin-pp94", /pp\s+(?:no\.?\s*)?94\s*(?:tahun\s+|\/)2021|sanksi\s+disiplin\s+pns|hukuman\s+disiplin\s+pp\s*94/i],
  ["kesederhanaan-gaya-hidup", /kesederhanaan\s*(?:&|dan)\s*(?:gaya\s+hidup|legitimasi\s+publik)/i],
  ["pungli", /pungutan\s+liar|\bpungli\b/i],
  ["perjalanan-dinas", /perjalanan\s+dinas|manipulasi\s+spj/i],
  ["integritas-akademik", /(?:integritas|kejujuran)\s+(?:akademik|ilmiah)/i],
  ["laporan-kinerja-fiktif", /manipulasi\s+data\s+capaian|laporan\s+kinerja\s+fiktif/i],
  ["zona-integritas-apip", /zona\s+integritas|wbk\/wbbm|\bapip\b/i],
  ["keadilan-layanan", /keadilan.*layanan|tanpa\s+jalur\s+orang\s+dalam/i],
  ["split-package-pengadaan", /split\s+package|pemecahan\s+paket|spesifikasi\s+mengarah\s+ke\s+merk|persaingan\s+sehat\s+spesifikasi\s+pengadaan/i],
  ["uu-pdp", /\buu\s+pdp\b|pelindungan\s+data\s+pribadi|uu\s+(?:no\.?\s*)?27\s+tahun\s+2022/i],
  ["tte-bsre", /tanda\s+tangan\s+elektronik|\btte\b|bsre/i],
  ["phishing-otp", /\bphishing\b|verifikasi\s+otp|kode\s+otp|rekayasa\s+sosial/i],
];

const THEME_STOPWORDS = new Set([
  "yang", "dan", "di", "ke", "dari", "pada", "dalam", "untuk", "dengan", "adalah",
  "atau", "oleh", "sebagai", "tidak", "akan", "telah", "dapat", "harus", "saat",
  "atas", "agar", "bagi", "secara", "sesuai", "terhadap", "tentang", "melalui",
  "seorang", "tersebut", "sebuah", "bahwa", "namun", "tetapi", "serta", "juga",
  "sudah", "belum", "lebih", "paling", "bukan", "antara", "karena", "sehingga",
  "jika", "bila", "ketika", "berikut", "pilihan", "pernyataan", "manakah",
  "tindakan", "sikap", "langkah", "asn", "pns", "twk", "tiu", "tkp", "nilai",
  "integritas", "uu", "no", "tahun", "pasal",
]);

export function getQuestionThemeKey(q: QuestionItem): string | null {
  if (
    q.imageUrl ||
    q.visual ||
    q.matrixData ||
    q.digitSymbolData ||
    (isNumericDomainItem(q) && classifyNumericSubtype(q) === "matriks_angka")
  ) {
    return null;
  }
  const hay = `${q.category ?? ""} ${q.question ?? ""}`;
  for (const [key, pattern] of QUESTION_THEME_RULES) {
    if (pattern.test(hay)) return key;
  }
  return null;
}

function getQuestionContentTokens(q: QuestionItem): Set<string> | null {
  if (
    q.imageUrl ||
    q.visual ||
    q.matrixData ||
    q.digitSymbolData ||
    (isNumericDomainItem(q) && classifyNumericSubtype(q) !== "cerita")
  ) {
    return null;
  }
  const stem = (q.question ?? "").trim();
  if (stem.length < 80) return null;
  const raw = `${q.category ?? ""} ${stem}`
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !THEME_STOPWORDS.has(w));
  return raw.length > 0 ? new Set(raw) : null;
}

function tokenJaccardSimilarity(a: Set<string> | null, b: Set<string> | null): number {
  if (!a || !b || a.size === 0 || b.size === 0) return 0;
  let intersection = 0;
  for (const word of a) {
    if (b.has(word)) intersection += 1;
  }
  return intersection / (a.size + b.size - intersection);
}

export function getQuestionStratumKey(q: QuestionItem): string {
  const raw = (q.category ?? "").trim().toLowerCase().replace(/\s+/g, " ");
  if (isFiguralDomainItem(q)) {
    const st = classifyFiguralSubtype(q);
    if (st === "odd" || st === "cube") {
      const sub = raw.includes(" - ") ? raw.split(" - ").slice(1).join(" - ").trim() : raw;
      return `figural-${st}:${sub || "general"}`;
    }
  }
  if (isNumericDomainItem(q) && classifyNumericSubtype(q) === "qk") {
    const stem = (q.question ?? "").toLowerCase();
    const isThreeVar =
      /3\s*(?:data|variabel)|tiga\s+data|\bp\s*,\s*q\s*,?\s*(?:dan\s+)?r\b|\bx\s*,\s*y\s*,?\s*(?:dan\s+)?z\b/i.test(
        `${raw} ${stem}`,
      );
    const sub = raw.includes(" - ") ? raw.split(" - ").slice(1).join(" - ").trim() : raw;
    return `${isThreeVar ? "qk-3var" : "qk-2var"}:${sub || "general"}`;
  }
  if (!raw) return "(default)";
  if (raw.includes(" - ")) {
    const [prefix, ...rest] = raw.split(" - ");
    const cleanPrefix = prefix.trim();
    const cleanRest = rest.join(" - ").trim();
    if (GENERIC_CATEGORY_PREFIXES.has(cleanPrefix)) {
      return cleanRest || cleanPrefix;
    }
    return cleanPrefix;
  }
  return raw;
}

function stratifyTier(items: QuestionItem[]): QuestionItem[] {
  if (items.length <= 1) return [...items];
  const buckets = new Map<string, QuestionItem[]>();
  for (const item of items) {
    const key = getQuestionStratumKey(item);
    const list = buckets.get(key);
    if (list) list.push(item);
    else buckets.set(key, [item]);
  }

  const orderedBuckets = Array.from(buckets.entries())
    .map(([key, list]) => ({
      key,
      hash: hashQuestionSeed(`stratum:${key}`),
      items: [...list].sort((a, b) => {
        const ha = hashQuestionSeed(`item:${a.id}`);
        const hb = hashQuestionSeed(`item:${b.id}`);
        return ha !== hb ? ha - hb : a.id.localeCompare(b.id);
      }),
    }))
    .sort((a, b) => {
      if (b.items.length !== a.items.length) return b.items.length - a.items.length;
      if (a.hash !== b.hash) return a.hash - b.hash;
      return a.key.localeCompare(b.key);
    });

  const interleaved: QuestionItem[] = [];
  let cursor = 0;
  let remaining = items.length;
  while (remaining > 0) {
    let progressed = false;
    for (const bucket of orderedBuckets) {
      if (cursor < bucket.items.length) {
        interleaved.push(bucket.items[cursor]);
        remaining -= 1;
        progressed = true;
      }
    }
    if (!progressed) break;
    cursor += 1;
  }
  return interleaved;
}

function isCalibrated2026TiuCategory(q: QuestionItem): boolean {
  const cat = (q.category ?? "").trim();
  return (
    /^tiu\s+verbal\s*-\s*(?:penalaran\s+induktif|silogisme|penalaran\s+analitis|memperkuat|memperlemah|evaluasi\s+argumen|analitis\s+rute|jaringan\s+rute|rute)\b/i.test(cat) ||
    /^tiu\s+numerik\s*-\s*(?:perbandingan\s+kuantitatif|kecukupan\s+data|matriks\s+(?:angka|deret)|pola\s+bilangan\s+tabel|deret\s+angka|berhitung|perkalian\s+setara|pembagian\s+setara|operasi\s+setara|soal\s+cerita|tabel\s+pernyataan|kombinasi\s+optimal)\b/i.test(
      cat,
    )
  );
}

export function isCalibrated2026TwkCategory(q: QuestionItem): boolean {
  const cat = (q.category ?? "").trim();
  return /^twk\s*2026\s*-/i.test(cat);
}

export function isCalibrated2026TkpCategory(q: QuestionItem): boolean {
  const cat = (q.category ?? "").trim();
  return /^tkp\s*2026\s*-/i.test(cat);
}

function isCalibrated2026Category(q: QuestionItem): boolean {
  return (
    isCalibrated2026TiuCategory(q) ||
    isCalibrated2026TwkCategory(q) ||
    isCalibrated2026TkpCategory(q)
  );
}

function stratifyVerifiedFirst(items: QuestionItem[]): QuestionItem[] {
  const verifiedCalibrated = items.filter(
    (q) => Boolean(q.verifiedAt) && isCalibrated2026Category(q),
  );
  const verifiedLegacy = items.filter(
    (q) => Boolean(q.verifiedAt) && !isCalibrated2026Category(q),
  );
  const unverified = items.filter((q) => !q.verifiedAt);
  return [
    ...stratifyTier(verifiedCalibrated),
    ...stratifyTier(verifiedLegacy),
    ...stratifyTier(unverified),
  ];
}

function interleaveBySubtypePattern<K extends string>(
  buckets: Record<K, QuestionItem[]>,
  pattern: K[],
): QuestionItem[] {
  const keys = Object.keys(buckets) as K[];
  const ordered = {} as Record<K, QuestionItem[]>;
  const cursors = {} as Record<K, number>;
  let total = 0;
  for (const key of keys) {
    ordered[key] = stratifyVerifiedFirst(buckets[key]);
    cursors[key] = 0;
    total += ordered[key].length;
  }
  const activePattern = pattern.filter((key) => ordered[key].length > 0);
  if (activePattern.length === 0 || total === 0) return [];

  const result: QuestionItem[] = [];
  while (result.length < total) {
    let progressed = false;
    for (const slot of activePattern) {
      if (result.length >= total) break;
      if (cursors[slot] < ordered[slot].length) {
        result.push(ordered[slot][cursors[slot]++]);
        progressed = true;
      } else {
        let bestKey: K | null = null;
        let bestRemaining = 0;
        for (const key of keys) {
          const rem = ordered[key].length - cursors[key];
          if (rem > bestRemaining) {
            bestRemaining = rem;
            bestKey = key;
          }
        }
        if (bestKey) {
          result.push(ordered[bestKey][cursors[bestKey]++]);
          progressed = true;
        }
      }
    }
    if (!progressed) break;
  }
  return result;
}

function getSlotSubtypeKey(q: QuestionItem): string | null {
  if (isFiguralDomainItem(q)) return `fig:${classifyFiguralSubtype(q)}`;
  if (isNumericDomainItem(q)) return `num:${classifyNumericSubtype(q)}`;
  if (isVerbalLogicDomainItem(q)) return `ver:${classifyVerbalLogicSubtype(q)}`;
  return null;
}

function spaceThemeTwinsForWindow(ordered: QuestionItem[], windowSize: number): QuestionItem[] {
  if (windowSize < 2 || ordered.length <= windowSize) return ordered;
  const themes = ordered.map(getQuestionThemeKey);
  const tokens = ordered.map(getQuestionContentTokens);
  const subtypes = ordered.map(getSlotSubtypeKey);
  const verified = ordered.map(
    (q) => (q.verifiedAt ? 2 : 0) + (isCalibrated2026Category(q) ? 1 : 0),
  );
  const used = new Array<boolean>(ordered.length).fill(false);
  const spaced: QuestionItem[] = [];

  for (let winStart = 0; winStart < ordered.length; winStart += windowSize) {
    const winThemes = new Set<string>();
    const winTokens: Set<string>[] = [];

    for (let s = 0; s < windowSize && winStart + s < ordered.length; s += 1) {
      const slotIdx = winStart + s;
      const reqSub = subtypes[slotIdx];
      const reqVer = verified[slotIdx];
      let chosen = -1;

      const hasConflict = (idx: number): boolean => {
        const theme = themes[idx];
        if (theme && winThemes.has(theme)) return true;
        const tok = tokens[idx];
        if (tok && winTokens.some((wt) => tokenJaccardSimilarity(tok, wt) >= 0.3)) return true;
        return false;
      };

      // 1. Prefer the exact stratified slot if unused and conflict-free
      if (!used[slotIdx] && !hasConflict(slotIdx)) {
        chosen = slotIdx;
      }

      // 2. Otherwise search earliest unused item preserving subtype, verified tier, and zero theme collision
      if (chosen === -1) {
        for (let j = 0; j < ordered.length; j += 1) {
          if (used[j]) continue;
          if (verified[j] !== reqVer) continue;
          if (reqSub !== null && subtypes[j] !== reqSub) continue;
          if (hasConflict(j)) continue;
          chosen = j;
          break;
        }
      }

      // 3. Relax verified tier only if needed while keeping subtype + zero theme collision
      if (chosen === -1) {
        for (let j = 0; j < ordered.length; j += 1) {
          if (used[j]) continue;
          if (reqSub !== null && subtypes[j] !== reqSub) continue;
          if (hasConflict(j)) continue;
          chosen = j;
          break;
        }
      }

      // 4. Fallback: earliest unused preserving subtype
      if (chosen === -1 && reqSub !== null) {
        for (let j = 0; j < ordered.length; j += 1) {
          if (!used[j] && subtypes[j] === reqSub) {
            chosen = j;
            break;
          }
        }
      }

      // 5. Final fallback: earliest unused item
      if (chosen === -1) {
        for (let j = 0; j < ordered.length; j += 1) {
          if (!used[j]) {
            chosen = j;
            break;
          }
        }
      }

      used[chosen] = true;
      spaced.push(ordered[chosen]);
      const chosenTheme = themes[chosen];
      if (chosenTheme) winThemes.add(chosenTheme);
      const chosenTokens = tokens[chosen];
      if (chosenTokens) winTokens.push(chosenTokens);
    }
  }

  return spaced;
}

function interleaveStratifiedPool(items: QuestionItem[]): QuestionItem[] {
  if (items.length === 0) return [];

  // 1. Figural pools (Abstract Reasoning & TIU Figural Spasial):
  //    Never allow odd/cube items to hijack pure 2026 Matriks 3x3, Serial, and Analogi pools.
  if (items.every(isFiguralDomainItem)) {
    const buckets: Record<FiguralSubtype2026, QuestionItem[]> = {
      matriks: [],
      serial: [],
      analogi: [],
      odd: [],
      cube: [],
      other_legacy: [],
    };
    for (const q of items) {
      buckets[classifyFiguralSubtype(q)].push(q);
    }

    const pureCount =
      buckets.matriks.length + buckets.serial.length + buckets.analogi.length;
    if (pureCount > 0) {
      const isSpatialTopic = items.every(
        (q) => (q.type ?? "").trim().toLowerCase() === "tiu figural spasial",
      );
      // Abstract Reasoning (quota=6): 2 Matriks + 2 Serial + 2 Analogi
      // TIU Figural Spasial (quota=5): 2 Matriks + 2 Serial + 1 Analogi
      // Combined 11 slots/paket: 4 Matriks 3x3 + 4 Serial + 3 Analogi across Paket 1..8
      const pattern: Array<"matriks" | "serial" | "analogi"> = isSpatialTopic
        ? ["matriks", "serial", "analogi", "matriks", "serial"]
        : ["matriks", "serial", "analogi", "matriks", "serial", "analogi"];
      const pureOrdered = interleaveBySubtypePattern(
        {
          matriks: buckets.matriks,
          serial: buckets.serial,
          analogi: buckets.analogi,
        },
        pattern,
      );
      const legacyResidual = stratifyVerifiedFirst([
        ...buckets.other_legacy,
        ...buckets.odd,
        ...buckets.cube,
      ]);
      return [...pureOrdered, ...legacyResidual];
    }

    // Legacy 3:2 interleaving applies ONLY when the pool is strictly odd + cube with 0 pure/other items.
    if (
      buckets.odd.length > 0 &&
      buckets.cube.length > 0 &&
      buckets.other_legacy.length === 0
    ) {
      return interleaveBySubtypePattern(
        { odd: buckets.odd, cube: buckets.cube },
        ["odd", "cube", "odd", "cube", "odd"],
      );
    }

    return stratifyVerifiedFirst(items);
  }

  // 2. Numeric pools (Quantitative Reasoning & TIU Perbandingan Kuantitatif):
  //    Balanced deterministic subtype interleaving across Berhitung, Deret Angka, Matriks Angka 3x3,
  //    Perbandingan Kuantitatif (2-3 Data), and Soal Cerita, strictly before visual non-core filler.
  if (items.every(isNumericDomainItem)) {
    const buckets: Record<NumericSubtype2026, QuestionItem[]> = {
      qk: [],
      deret: [],
      berhitung: [],
      matriks_angka: [],
      cerita: [],
      visual_noncore: [],
    };
    for (const q of items) {
      buckets[classifyNumericSubtype(q)].push(q);
    }

    const isCompareTopic = items.every(
      (q) => (q.type ?? "").trim().toLowerCase() === "tiu perbandingan kuantitatif",
    );
    let coreOrdered: QuestionItem[];
    if (isCompareTopic) {
      const nonQk = [
        ...buckets.cerita,
        ...buckets.deret,
        ...buckets.berhitung,
        ...buckets.matriks_angka,
      ];
      coreOrdered =
        buckets.qk.length > 0 && nonQk.length > 0
          ? interleaveBySubtypePattern(
              { qk: buckets.qk, nonQk },
              ["qk", "nonQk", "qk", "nonQk", "qk"],
            )
          : stratifyVerifiedFirst([...buckets.qk, ...nonQk]);
    } else {
      const activeCoreTypes = (
        ["deret", "berhitung", "matriks_angka", "cerita", "qk"] as const
      ).filter((key) => buckets[key].length > 0);
      const pattern: Array<"deret" | "berhitung" | "matriks_angka" | "cerita" | "qk"> =
        buckets.matriks_angka.length > 0
          ? ["deret", "berhitung", "matriks_angka", "deret", "cerita", "qk"]
          : ["deret", "berhitung", "cerita", "deret", "cerita", "qk"];
      coreOrdered =
        activeCoreTypes.length >= 2
          ? interleaveBySubtypePattern(
              {
                deret: buckets.deret,
                berhitung: buckets.berhitung,
                matriks_angka: buckets.matriks_angka,
                cerita: buckets.cerita,
                qk: buckets.qk,
              },
              pattern,
            )
          : stratifyVerifiedFirst([
              ...buckets.deret,
              ...buckets.berhitung,
              ...buckets.matriks_angka,
              ...buckets.cerita,
              ...buckets.qk,
            ]);
    }
    const visualTail = stratifyVerifiedFirst(buckets.visual_noncore);
    return [...coreOrdered, ...visualTail];
  }

  // 3. Verbal & Logical pools: strictly prioritize pure 2026 Silogisme, Penalaran Induktif, and Analitis.
  if (items.every(isVerbalLogicDomainItem)) {
    const buckets: Record<VerbalLogicSubtype2026, QuestionItem[]> = {
      silogisme: [],
      induktif: [],
      analitis: [],
      fallback_wacana: [],
      fallback_argumen: [],
      excluded_legacy: [],
    };
    for (const q of items) {
      buckets[classifyVerbalLogicSubtype(q)].push(q);
    }
    const pureCount =
      buckets.silogisme.length + buckets.induktif.length + buckets.analitis.length;
    if (pureCount > 0) {
      const isLogicTopic = items.every(
        (q) => (q.type ?? "").trim().toLowerCase() === "logical reasoning",
      );
      // Combined 13 slots/paket once Tahap 3 lands:
      // Verbal Reasoning (7): 3 Silogisme + 2 Penalaran Induktif + 2 Analitis
      // Logical Reasoning (6): 2 Silogisme + 2 Penalaran Induktif + 2 Analitis
      // Total: 5 Silogisme + 4 Penalaran Induktif + 4 Analitis (with graceful pre-upload fallback)
      const useTwoLogicInduktif =
        buckets.induktif.length >= 16 ||
        (buckets.induktif.length > 0 && buckets.induktif.length * 3 >= pureCount);
      const pattern: Array<"silogisme" | "induktif" | "analitis"> = isLogicTopic
        ? useTwoLogicInduktif
          ? ["silogisme", "induktif", "analitis", "silogisme", "induktif", "analitis"]
          : ["silogisme", "induktif", "analitis", "silogisme", "analitis", "silogisme"]
        : buckets.analitis.length > 0
          ? ["induktif", "silogisme", "analitis", "induktif", "silogisme", "analitis", "silogisme"]
          : ["induktif", "silogisme", "induktif", "silogisme", "induktif", "silogisme", "silogisme"];
      const pureOrdered = interleaveBySubtypePattern(
        {
          silogisme: buckets.silogisme,
          induktif: buckets.induktif,
          analitis: buckets.analitis,
        },
        pattern,
      );
      const fallbackOrdered = stratifyVerifiedFirst([
        ...buckets.fallback_wacana,
        ...buckets.fallback_argumen,
      ]);
      const legacyOrdered = stratifyVerifiedFirst(buckets.excluded_legacy);
      return [...pureOrdered, ...fallbackOrdered, ...legacyOrdered];
    }
    return stratifyVerifiedFirst(items);
  }

  return stratifyVerifiedFirst(items);
}

export function isCpnsSkdAssessmentConfig(
  config: Pick<QuizSessionConfig, "source" | "category" | "title">,
): boolean {
  if (config.source !== "assessment") return false;
  const label = `${config.category} ${config.title ?? ""}`.toLowerCase();
  if (
    label.includes("skd+") ||
    label.includes("bumn") ||
    label.includes("lpdp") ||
    label.includes("tbs") ||
    label.includes("pcpm")
  ) {
    return false;
  }
  return (
    label.includes("skd") ||
    label.includes("seleksi kompetensi dasar") ||
    label.includes("kedinasan") ||
    label.includes("wawasan kebangsaan") ||
    label.includes("intelegensia umum") ||
    label.includes("karakteristik pribadi")
  );
}

export function isPureCpns2026AssessmentConfig(
  config: Pick<QuizSessionConfig, "source" | "category" | "title">,
): boolean {
  if (!isCpnsSkdAssessmentConfig(config)) return false;
  const label = `${config.category} ${config.title ?? ""}`.toLowerCase();
  return !label.includes("kedinasan");
}

const BKN_LOGIC_PRIORITY_ID = /^(?:arch_logika_|v2_logic_|v3_logic_|cpns26_tiu_)/i;
const BKN_LOGIC_CATEGORY = /\b(?:silogisme|penalaran\s+analitis|penalaran\s+induktif|deduksi|kuantor|implikasi|logika)\b/i;

export function filterSkdCategoryPool(
  categoryType: string,
  candidates: QuestionItem[],
  minNeededOrOptions: number | SkdFilterOptions = 0,
): QuestionItem[] {
  if (candidates.length === 0) return candidates;
  const opts: SkdFilterOptions =
    typeof minNeededOrOptions === "number"
      ? { minNeeded: minNeededOrOptions, pure2026: true }
      : { pure2026: true, minNeeded: 0, ...minNeededOrOptions };
  if (opts.packageBand) {
    const bandItems = candidates.filter((q) => getQuestionSkdBand(q) === opts.packageBand);
    if (bandItems.length === 0 && opts.packageBand !== "standard") {
      return [];
    }
    return filterSkdCategoryPool(
      categoryType,
      bandItems.length > 0 ? bandItems : candidates,
      { ...opts, packageBand: undefined },
    );
  }
  const pure2026 = opts.pure2026 !== false;
  const minNeeded = Math.max(0, opts.minNeeded ?? 0);
  const catLower = categoryType.trim().toLowerCase();

  if (catLower === "abstract reasoning" || catLower === "tiu figural spasial") {
    if (!pure2026) return candidates;
    const pure = candidates.filter((q) =>
      isPure2026FiguralSubtype(classifyFiguralSubtype(q)),
    );
    if (pure.length > 0 && (minNeeded <= 0 || pure.length >= minNeeded)) {
      return pure;
    }
    if (pure.length > 0) {
      const pureIds = new Set(pure.map((q) => q.id));
      return [...pure, ...candidates.filter((q) => !pureIds.has(q.id))];
    }
    return candidates;
  }

  if (
    catLower === "quantitative reasoning" ||
    catLower === "tiu perbandingan kuantitatif"
  ) {
    if (!pure2026) return candidates;
    const core = candidates.filter(
      (q) => classifyNumericSubtype(q) !== "visual_noncore",
    );
    if (core.length > 0 && (minNeeded <= 0 || core.length >= minNeeded)) {
      return core;
    }
    if (core.length > 0) {
      const coreIds = new Set(core.map((q) => q.id));
      return [...core, ...candidates.filter((q) => !coreIds.has(q.id))];
    }
    return candidates;
  }

  if (catLower === "logical reasoning") {
    const nonGmat = candidates.filter((q) => {
      const cat = q.category ?? "";
      const isBknTagged = /\b(?:silogisme|penalaran\s+analitis|penalaran\s+induktif|memperkuat|memperlemah|evaluasi\s+argumen)\b/i.test(cat);
      const isGmat =
        /^arch_criticalreasoning_/i.test(q.id) || /\bcritical\s+reasoning\b/i.test(cat);
      return !isGmat || isBknTagged;
    });
    if (nonGmat.length === 0) return candidates;

    if (pure2026) {
      const pure = nonGmat.filter((q) =>
        isPure2026VerbalSubtype(classifyVerbalLogicSubtype(q)),
      );
      if (pure.length > 0 && (minNeeded <= 0 || pure.length >= minNeeded)) {
        return pure;
      }
      const tier2 = nonGmat.filter(
        (q) => classifyVerbalLogicSubtype(q) === "fallback_argumen",
      );
      const combined = [...pure, ...tier2];
      if (combined.length > 0 && (minNeeded <= 0 || combined.length >= minNeeded)) {
        return combined;
      }
      if (combined.length > 0) {
        const usedIds = new Set(combined.map((q) => q.id));
        return [...combined, ...nonGmat.filter((q) => !usedIds.has(q.id))];
      }
      return nonGmat;
    }

    const prioritized = nonGmat.filter(
      (q) =>
        BKN_LOGIC_PRIORITY_ID.test(q.id) ||
        q.type.trim().toLowerCase() === "penalaran analitis & data" ||
        BKN_LOGIC_CATEGORY.test(q.category ?? ""),
    );
    const residual = nonGmat.filter((q) => !prioritized.includes(q));
    return prioritized.length > 0 ? [...prioritized, ...residual] : nonGmat;
  }

  if (catLower === "verbal reasoning") {
    const nonVocab = candidates.filter(
      (q) =>
        !/\b(?:sinonim|antonim|pengelompokan\s+(?:kata|konsep))\b/i.test(
          q.category ?? "",
        ),
    );
    if (!pure2026) {
      return nonVocab.length > 0 ? nonVocab : candidates;
    }

    const pure = nonVocab.filter((q) =>
      isPure2026VerbalSubtype(classifyVerbalLogicSubtype(q)),
    );
    if (pure.length > 0 && (minNeeded <= 0 || pure.length >= minNeeded)) {
      return pure;
    }
    const tier2 = nonVocab.filter(
      (q) => classifyVerbalLogicSubtype(q) === "fallback_wacana",
    );
    const combined = [...pure, ...tier2];
    if (combined.length > 0 && (minNeeded <= 0 || combined.length >= minNeeded)) {
      return combined;
    }
    if (combined.length > 0) {
      const usedIds = new Set(combined.map((q) => q.id));
      return [...combined, ...nonVocab.filter((q) => !usedIds.has(q.id))];
    }
    return nonVocab.length > 0 ? nonVocab : candidates;
  }

  if (catLower === "work personality") {
    const eligible = candidates.filter((q) => {
      const cat = q.category ?? "";
      return (
        !/anti[\s-]*radikalisme|radikalisme/i.test(cat) &&
        !/\bakhlak\b/i.test(cat)
      );
    });
    return eligible.length > 0 ? eligible : candidates;
  }

  if (catLower === "behavioral competencies") {
    const eligible = candidates.filter((q) => {
      const cat = q.category ?? "";
      const isAkhlak =
        /\bakhlak\b/i.test(cat) ||
        /core\s+values\s+akhlak/i.test(q.question ?? "");
      const isTik = /\btik\b|teknologi\s+informasi|layanan\s+digital/i.test(cat);
      return !isAkhlak && !isTik;
    });
    return eligible.length > 0 ? eligible : candidates;
  }

  if (catLower === "situational judgement") {
    const eligible = candidates.filter((q) => {
      const cat = q.category ?? "";
      return !/\bakhlak\b|anti[\s-]*radikalisme|radikalisme|\btik\b|teknologi\s+informasi/i.test(cat);
    });
    return eligible.length > 0 ? eligible : candidates;
  }

  return candidates;
}

export function pickTryoutPackageSlice(
  pool: QuestionItem[],
  count: number,
  packageIndex: number,
  excludeIds?: Set<string>,
): QuestionItem[] {
  if (count <= 0 || pool.length === 0) return [];
  const uniqueMap = new Map<string, QuestionItem>();
  pool.forEach((q) => {
    if (excludeIds?.has(q.id)) return;
    if (!uniqueMap.has(q.id)) {
      uniqueMap.set(q.id, q);
    }
  });
  const ordered = spaceThemeTwinsForWindow(
    interleaveStratifiedPool(Array.from(uniqueMap.values())),
    count,
  );
  if (ordered.length === 0) return [];

  const pkgIdx = Math.max(0, Math.floor(packageIndex) - 1);
  const start = pkgIdx * count;
  if (start + count <= ordered.length) {
    return ordered.slice(start, start + count);
  }
  const result: QuestionItem[] = [];
  const pickedIds = new Set<string>();
  const take = Math.min(count, ordered.length);
  for (let i = 0; i < ordered.length && result.length < take; i += 1) {
    const candidate = ordered[(start + i) % ordered.length];
    if (!pickedIds.has(candidate.id)) {
      pickedIds.add(candidate.id);
      result.push(candidate);
    }
  }
  return result;
}

export function shuffleArray<T>(array: T[]): T[] {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pairDiagnosticQuestions(
  pool: QuestionItem[], count: number, seen: Set<string>, difficulty = new Map<string, number>(),
): QuestionItem[] {
  const groups = new Map<string, QuestionItem[]>();
  for (const question of prioritizeUnseenQuestions(pool, pool.length, seen).filter((q) => !seen.has(q.id))) {
    const key = JSON.stringify([
      question.question_format, Boolean(question.scores), Boolean(question.imageUrl),
      Boolean(question.matrixData), question.visual?.kind, question.options.length,
    ]);
    const items = groups.get(key) ?? [];
    items.push(question);
    groups.set(key, items);
  }
  const pairs: QuestionItem[] = [];
  for (const items of groups.values()) {
    const measured = items.filter((item) => difficulty.has(item.id))
      .sort((a, b) => difficulty.get(a.id)! - difficulty.get(b.id)!);
    const unknown = items.filter((item) => !difficulty.has(item.id));
    for (const group of [measured, unknown]) {
      for (let index = 0; index + 1 < group.length && pairs.length < count; index++) {
        const question = group[index];
        const partner = group[index + 1];
        if (group === measured && difficulty.get(partner.id)! - difficulty.get(question.id)! > 0.12) continue;
        pairs.push({ ...question, benchmarkPartnerId: partner.id });
        index++;
      }
    }
  }
  return pairs;
}

async function loadItemDifficulty(questions: QuestionItem[]): Promise<Map<string, number>> {
  if (!questions.length || (typeof navigator !== "undefined" && navigator.onLine === false)) return new Map();
  try {
    const ids = [...new Set(questions.map(({ id }) => id))].slice(0, 600);
    const { data, error } = await withTimeout(supabase.rpc("get_karirfy_item_difficulty", { p_question_ids: ids }), 2200);
    if (!error && Array.isArray(data)) return new Map(data.map(({ question_id, success_rate }) => [question_id, Number(success_rate)]));
  } catch {
    // Diagnostic pairing can still use shared structure without measured difficulty.
  }
  return new Map();
}

async function getLocalNumericalMatrixQuestions(count: number): Promise<QuestionItem[]> {
  const generatedNumerik = await loadNumericalMatrixBank();
  const picked = shuffleArray(generatedNumerik).slice(0, count);
  return picked.map((q) => normalizeSupabaseQuestionRow(q));
}

async function getLocalDigitSymbolQuestions(count: number): Promise<QuestionItem[]> {
  const generatedDigitSymbol = await loadDigitSymbolBank();
  const picked = shuffleArray(generatedDigitSymbol).slice(0, count);
  return picked.map((q) => normalizeSupabaseQuestionRow(q));
}

async function getLocalAttentionDetailQuestions(count: number): Promise<QuestionItem[]> {
  const [generatedDigitSymbol, speedAccuracyQuestions] = await Promise.all([
    loadDigitSymbolBank(),
    loadSpeedAccuracyBank(),
  ]);
  const combined = deduplicateQuestionContent([
    ...speedAccuracyQuestions,
    ...generatedDigitSymbol.map((q) => normalizeSupabaseQuestionRow(q)),
  ]);
  return shuffleArray(combined).slice(0, count);
}

async function normalizeFallbackList(category: string, count: number): Promise<QuestionItem[]> {
  const getFallbackQuestions = await loadFallbackQuestionsBank();
  const raw = getFallbackQuestions(category, count);
  return raw.map((q) => normalizeSupabaseQuestionRow(q));
}

interface QuestionFetchOptions {
  allowOfflinePack?: boolean;
  onOfflinePack?: () => void;
  excludeQuestionIds?: string[];
}

export function deduplicateQuestionContent(pool: QuestionItem[]): QuestionItem[] {
  const plain = (text: string) => text.trim().replace(/\s+/g, " ");
  const seenIds = new Set<string>();
  const signatures = new Set<string>();
  return pool.filter((question) => {
    if (question.id) {
      if (seenIds.has(question.id)) return false;
      seenIds.add(question.id);
    }
    if (question.options.length < 2) return true;
    const choices = question.options.map(({ id, text }) => JSON.stringify([
      plain(text), id === question.correct, question.scores?.[id],
    ])).sort();
    const signature = JSON.stringify([question.type, plain(question.question), question.imageUrl,
      question.matrixData, question.visual, question.digitSymbolData, choices]);
    if (signatures.has(signature)) return false;
    signatures.add(signature);
    return true;
  });
}

function createBatchFetchOptions(options?: QuestionFetchOptions): QuestionFetchOptions | undefined {
  if (!options) return undefined;
  let offlineNotified = false;
  return {
    ...options,
    onOfflinePack: options.onOfflinePack
      ? () => {
          if (offlineNotified) return;
          offlineNotified = true;
          options.onOfflinePack?.();
        }
      : undefined,
  };
}

async function loadQuestionPool(
  loadRemote: () => PromiseLike<{ data: unknown[] | null; error: unknown }>,
  types: string[],
  timeout: number,
  options?: QuestionFetchOptions,
): Promise<QuestionItem[]> {
  if (typeof navigator === "undefined" || navigator.onLine !== false) {
    try {
      const { data, error } = await withTimeout(loadRemote(), timeout);
      if (!error) return deduplicateQuestionContent((data ?? []).map(normalizeSupabaseQuestionRow));
    } catch {
      // Try the downloaded bank before using the built-in sample.
    }
  }
  if (!options?.allowOfflinePack) return [];
  const cached = await getOfflineQuestionsByTypes(types).catch(() => []);
  if (cached.length > 0) options.onOfflinePack?.();
  return deduplicateQuestionContent(cached.map(applyReviewedQuestion));
}

async function loadVisualTopicQuestions(catLower: string): Promise<QuestionItem[] | null> {
  const resolvedKey = catLower === "analisis visual" ? "penalaran analitis & data" : catLower;
  if (resolvedKey !== "aljabar" && resolvedKey !== "penalaran analitis & data") {
    return null;
  }
  const visualExerciseBank = await loadVisualExerciseBank();
  const builtInTopic = Object.entries(visualExerciseBank).find(
    ([type]) => type.toLowerCase() === resolvedKey,
  )?.[1];
  return builtInTopic ? deduplicateQuestionContent(builtInTopic) : [];
}

export async function fetchQuizQuestions(
  config: QuizSessionConfig,
  options?: QuestionFetchOptions,
): Promise<QuestionItem[]> {
  const cleanCategory = config.category.replace(/["\\]/g, "").trim();
  const catLower = cleanCategory.toLowerCase();
  const seenIds = loadSeenQuestionIds();
  const excluded = new Set([...(config.excludeQuestionIds ?? []), ...(options?.excludeQuestionIds ?? [])]);
  if (
    config.source === "exercise" &&
    (catLower === "aljabar" ||
      catLower === "analisis visual" ||
      catLower === "penalaran analitis & data")
  ) {
    const builtInTopic = await loadVisualTopicQuestions(catLower);
    if (builtInTopic && builtInTopic.length > 0) {
      return applySafeOptionOrder(
        prioritizeUnseenQuestions(
          builtInTopic.filter(
            ({ id }) => !excluded.has(id) && (!config.requireFreshQuestions || !seenIds.has(id)),
          ),
          config.totalQuestions,
          seenIds,
        ),
        config.tryoutPackageIndex,
      );
    }
  }

  if (
    config.source === "assessment" &&
    config.assessmentCategories &&
    config.assessmentCategories.length > 0
  ) {
    const categories = Array.from(new Set(config.assessmentCategories));
    const isSkdBlueprint = isCpnsSkdAssessmentConfig(config);
    const isPure2026Skd = isPureCpns2026AssessmentConfig(config);
    const tryoutBandPrefix =
      isSkdBlueprint && config.tryoutPackageIndex
        ? getSkdBandIdPrefix(getSkdPackageBand(config.tryoutPackageIndex))
        : null;
    const perCat = Math.floor(config.totalQuestions / categories.length);
    let remainder = config.totalQuestions % categories.length;
    const batchOptions = createBatchFetchOptions(options);

    const pool =
      config.sessionMode ||
      config.studySession?.kind === "diagnostic" ||
      config.benchmarkIds ||
      Boolean(config.categoryQuotas) ||
      Boolean(config.tryoutPackageIndex)
        ? (await Promise.all(categories
        .filter((type) => config.categoryQuotas?.[type] !== 0)
        .map((type) => loadQuestionPool(
          () => {
            const baseQuery = supabase.from("questions").select(QUESTION_SELECT).eq("type", type);
            const scopedQuery = tryoutBandPrefix
              ? baseQuery.like("id", `${tryoutBandPrefix}%`)
              : baseQuery;
            return config.tryoutPackageIndex
              ? scopedQuery.order("id", { ascending: true }).limit(450)
              : scopedQuery.limit(450);
          },
          [type], 12000, batchOptions,
        )))).flat()
        : await loadQuestionPool(
        () => supabase.from("questions").select(QUESTION_SELECT)
          .in("type", categories).limit(Math.max(500, config.totalQuestions * 4)),
        categories, 12000, batchOptions,
      );

    const difficulty = config.studySession?.kind === "diagnostic" ? await loadItemDifficulty(pool) : undefined;
    const combined: QuestionItem[] = [];
    const combinedIds = new Set<string>();
    const combinedStemSigs = new Set<string>();
    const normStem = (q: QuestionItem) =>
      (q.question || "").trim().toLowerCase().replace(/\s+/g, " ");
    const hasVisualAsset = (q: QuestionItem) =>
      Boolean(q.imageUrl || q.visual || q.matrixData || q.digitSymbolData);
    const isNotTaken = (q: QuestionItem) => {
      if (excluded.has(q.id) || combinedIds.has(q.id)) return false;
      if (hasVisualAsset(q)) return true;
      const stem = normStem(q);
      return stem.length < 25 || !combinedStemSigs.has(stem);
    };
    const pushUnique = (items: QuestionItem[]) => {
      for (const q of items) {
        if (!isNotTaken(q)) continue;
        combinedIds.add(q.id);
        if (!hasVisualAsset(q)) {
          const stem = normStem(q);
          if (stem.length >= 25) combinedStemSigs.add(stem);
        }
        combined.push(q);
      }
    };
    const pickUnseenAvoidThemeTwins = (
      items: QuestionItem[],
      targetCount: number,
    ): QuestionItem[] => {
      if (targetCount <= 1 || items.length <= 1) {
        return prioritizeUnseenQuestions(items, targetCount, seenIds);
      }
      const ordered = prioritizeUnseenQuestions(items, items.length, seenIds);
      const picked: QuestionItem[] = [];
      const deferred: QuestionItem[] = [];
      const usedThemes = new Set<string>();
      for (const q of ordered) {
        if (picked.length >= targetCount) break;
        const theme = getQuestionThemeKey(q);
        if (theme && usedThemes.has(theme)) {
          deferred.push(q);
          continue;
        }
        picked.push(q);
        if (theme) usedThemes.add(theme);
      }
      for (const q of deferred) {
        if (picked.length >= targetCount) break;
        picked.push(q);
      }
      return picked.slice(0, targetCount);
    };

    const pickBalancedFromGroups = (
      groups: QuestionItem[][],
      weights: number[],
      allItems: QuestionItem[],
      targetCount: number,
    ): QuestionItem[] => {
      const merged: QuestionItem[] = [];
      const pickedIds = new Set<string>();
      const nonEmptyIndices = groups
        .map((g, idx) => (g.length > 0 ? idx : -1))
        .filter((idx) => idx >= 0);
      if (nonEmptyIndices.length === 0) {
        return pickUnseenAvoidThemeTwins(allItems, targetCount);
      }
      const weightSum = nonEmptyIndices.reduce((s, idx) => s + (weights[idx] ?? 1), 0);
      let allocated = 0;
      const quotas = new Map<number, number>();
      nonEmptyIndices.forEach((idx, pos) => {
        const share =
          pos === nonEmptyIndices.length - 1
            ? Math.max(0, targetCount - allocated)
            : Math.min(
                groups[idx].length,
                Math.max(1, Math.round((targetCount * (weights[idx] ?? 1)) / Math.max(1, weightSum))),
              );
        const bounded = Math.min(groups[idx].length, share, Math.max(0, targetCount - allocated));
        quotas.set(idx, bounded);
        allocated += bounded;
      });
      for (const idx of nonEmptyIndices) {
        const qCount = quotas.get(idx) ?? 0;
        if (qCount <= 0) continue;
        const picked = prioritizeUnseenQuestions(groups[idx], qCount, seenIds);
        for (const item of picked) {
          if (!pickedIds.has(item.id)) {
            pickedIds.add(item.id);
            merged.push(item);
          }
        }
      }
      if (merged.length < targetCount) {
        const residual = allItems.filter((q) => !pickedIds.has(q.id));
        merged.push(...prioritizeUnseenQuestions(residual, targetCount - merged.length, seenIds));
      }
      return merged.slice(0, targetCount);
    };

    const pickBalancedUnseen = (
      cat: string,
      items: QuestionItem[],
      targetCount: number,
    ): QuestionItem[] => {
      const catKey = cat.trim().toLowerCase();
      if (catKey === "abstract reasoning" || catKey === "tiu figural spasial") {
        const matriksPool = items.filter((q) => classifyFiguralSubtype(q) === "matriks");
        const serialPool = items.filter((q) => classifyFiguralSubtype(q) === "serial");
        const analogiPool = items.filter((q) => classifyFiguralSubtype(q) === "analogi");
        if (matriksPool.length + serialPool.length + analogiPool.length > 0) {
          const weights = catKey === "tiu figural spasial" ? [2, 2, 1] : [2, 2, 2];
          return pickBalancedFromGroups(
            [matriksPool, serialPool, analogiPool],
            weights,
            [...matriksPool, ...serialPool, ...analogiPool, ...items],
            targetCount,
          );
        }
        if (catKey === "tiu figural spasial") {
          const oddPool = items.filter(isFiguralOddItem);
          const cubePool = items.filter(isFiguralCubeItem);
          if (oddPool.length > 0 && cubePool.length > 0) {
            return pickBalancedFromGroups([oddPool, cubePool], [3, 2], items, targetCount);
          }
        }
      }
      if (catKey === "tiu perbandingan kuantitatif") {
        const qkPool = items.filter((q) => classifyNumericSubtype(q) === "qk");
        const ceritaPool = items.filter((q) => {
          const st = classifyNumericSubtype(q);
          return st !== "qk" && st !== "visual_noncore";
        });
        if (qkPool.length > 0 && ceritaPool.length > 0) {
          return pickBalancedFromGroups([qkPool, ceritaPool], [3, 2], items, targetCount);
        }
      }
      if (catKey === "quantitative reasoning" && isPure2026Skd) {
        const deretPool = items.filter((q) => classifyNumericSubtype(q) === "deret");
        const berhitungPool = items.filter((q) => classifyNumericSubtype(q) === "berhitung");
        const matriksPool = items.filter((q) => classifyNumericSubtype(q) === "matriks_angka");
        const ceritaPool = items.filter((q) => classifyNumericSubtype(q) === "cerita");
        const qkPool = items.filter((q) => classifyNumericSubtype(q) === "qk");
        const activeCount = [deretPool, berhitungPool, matriksPool, ceritaPool, qkPool].filter(
          (g) => g.length > 0,
        ).length;
        if (activeCount >= 2) {
          return pickBalancedFromGroups(
            [deretPool, berhitungPool, matriksPool, ceritaPool, qkPool],
            matriksPool.length > 0 ? [2, 1, 1, 1, 1] : [2, 1, 0, 2, 1],
            items,
            targetCount,
          );
        }
      }
      if ((catKey === "verbal reasoning" || catKey === "logical reasoning") && isPure2026Skd) {
        const silPool = items.filter((q) => classifyVerbalLogicSubtype(q) === "silogisme");
        const indPool = items.filter((q) => classifyVerbalLogicSubtype(q) === "induktif");
        const anaPool = items.filter((q) => classifyVerbalLogicSubtype(q) === "analitis");
        if (silPool.length + indPool.length + anaPool.length > 0) {
          const weights = catKey === "logical reasoning" ? [2, 2, 2] : [3, 2, 2];
          return pickBalancedFromGroups(
            [silPool, indPool, anaPool],
            weights,
            [...silPool, ...indPool, ...anaPool, ...items],
            targetCount,
          );
        }
      }
      return pickUnseenAvoidThemeTwins(items, targetCount);
    };

    for (const cat of categories) {
      let target = config.categoryQuotas?.[cat] ?? perCat;
      if (!config.categoryQuotas && remainder > 0) {
        target += 1;
        remainder -= 1;
      }
      if (target <= 0) continue;

      const packageBand =
        isSkdBlueprint && config.tryoutPackageIndex && config.tryoutPackageIndex >= 1
          ? getSkdPackageBand(config.tryoutPackageIndex)
          : undefined;
      const relativePackageIndex =
        config.tryoutPackageIndex && config.tryoutPackageIndex >= 1
          ? isSkdBlueprint
            ? getSkdRelativePackageIndex(config.tryoutPackageIndex)
            : config.tryoutPackageIndex
          : undefined;
      const bandCapacity =
        packageBand === "standard"
          ? 8
          : packageBand === "hard" || packageBand === "extreme"
            ? 2
            : 1;
      const skdFilterOpts: SkdFilterOptions = {
        pure2026: isPure2026Skd,
        packageBand,
        minNeeded: relativePackageIndex
          ? target * Math.max(bandCapacity, relativePackageIndex)
          : target,
      };
      const rawMatching = pool.filter(
        (q) => isNotTaken(q) && (q.type === cat || q.category === cat),
      );
      const matching = isSkdBlueprint
        ? filterSkdCategoryPool(cat, rawMatching, skdFilterOpts)
        : rawMatching;
      if (relativePackageIndex && relativePackageIndex >= 1) {
        let candidates = matching;
        const desiredCount = target * relativePackageIndex;
        if (candidates.length < desiredCount) {
          const localItems = await localTopicQuestions(cat, desiredCount + excluded.size);
          const filteredLocal = isSkdBlueprint
            ? filterSkdCategoryPool(cat, localItems, skdFilterOpts)
            : localItems;
          candidates = deduplicateQuestionContent([
            ...candidates,
            ...filteredLocal.filter(isNotTaken),
          ]);
        }
        if (
          isSkdBlueprint &&
          cat.trim().toLowerCase() === "logical reasoning" &&
          candidates.length < desiredCount
        ) {
          const analyticalLocal = await localTopicQuestions(
            "Penalaran Analitis & Data",
            desiredCount + excluded.size,
          );
          const filteredAnalytical = packageBand
            ? analyticalLocal.filter((q) => getQuestionSkdBand(q) === packageBand)
            : analyticalLocal;
          candidates = deduplicateQuestionContent([
            ...candidates,
            ...filteredAnalytical.filter(isNotTaken),
          ]);
        }
        const picked = pickTryoutPackageSlice(
          candidates,
          target,
          relativePackageIndex,
          combinedIds,
        );
        const beforeLen = combined.length;
        pushUnique(picked);
        const added = combined.length - beforeLen;
        if (added < target) {
          const extraRaw = await localTopicQuestions(cat, target + added + excluded.size);
          const extraFiltered = isSkdBlueprint
            ? filterSkdCategoryPool(cat, extraRaw, skdFilterOpts)
            : extraRaw;
          pushUnique(extraFiltered.filter(isNotTaken).slice(0, target - added));
        }
        continue;
      }
      if (config.requireFreshQuestions || config.studySession?.kind === "diagnostic" || config.sessionMode) {
        const eligible = matching.filter((q) => q.type === cat && (!config.requireFreshQuestions || !seenIds.has(q.id)));
        const reserved = config.benchmarkIds?.[cat];
        const paired = config.studySession?.kind === "diagnostic" ? pairDiagnosticQuestions(eligible, target, seenIds, difficulty) : [];
        const picked = paired.length === target ? paired : pickBalancedUnseen(
          cat,
          reserved ? eligible.filter((q) => reserved.includes(q.id)) : eligible,
          target,
        );
        if (picked.length < target) {
          if (!config.sessionMode) return [];
          const pickedIds = new Set(picked.map((q) => q.id));
          const localRaw = await localTopicQuestions(cat, target + picked.length + excluded.size);
          const localFiltered = isSkdBlueprint
            ? filterSkdCategoryPool(cat, localRaw, skdFilterOpts)
            : localRaw;
          const local = localFiltered.filter(
            (q) =>
              isNotTaken(q) &&
              !pickedIds.has(q.id) &&
              (!config.requireFreshQuestions || !seenIds.has(q.id)),
          );
          const full = pickBalancedUnseen(
            cat,
            deduplicateQuestionContent([...eligible, ...local]),
            target,
          );
          if (full.length < target) return [];
          pushUnique(full);
          continue;
        }
        pushUnique(picked);
        continue;
      }

      const picked = pickBalancedUnseen(cat, matching, target);
      const beforeLen = combined.length;
      pushUnique(picked);
      const added = combined.length - beforeLen;
      if (added < target) {
        const needed = target - added;
        const localRaw = await localTopicQuestions(cat, target + added + excluded.size);
        const localFiltered = isSkdBlueprint
          ? filterSkdCategoryPool(cat, localRaw, skdFilterOpts)
          : localRaw;
        const local = localFiltered.filter(
          (q) =>
            isNotTaken(q) &&
            (!config.requireFreshQuestions || !seenIds.has(q.id)),
        );
        const extra = pickBalancedUnseen(
          cat,
          deduplicateQuestionContent(local),
          needed,
        );
        if (extra.length > 0) {
          pushUnique(extra);
        } else if (added === 0) {
          const fbRaw = await normalizeFallbackList(cat, target + excluded.size);
          const fbFiltered = isSkdBlueprint
            ? filterSkdCategoryPool(cat, fbRaw, skdFilterOpts)
            : fbRaw;
          const fb = fbFiltered.filter(
            (q) =>
              isNotTaken(q) &&
              (!config.requireFreshQuestions || !seenIds.has(q.id)),
          );
          pushUnique(pickBalancedUnseen(cat, fb, needed));
        }
      }
    }

    if (combined.length > 0) {
      return applySafeOptionOrder(
        combined.slice(0, config.totalQuestions),
        config.tryoutPackageIndex,
      );
    }
    return applySafeOptionOrder(
      await normalizeFallbackList(cleanCategory, config.totalQuestions),
      config.tryoutPackageIndex,
    );
  }

  // Exercise / single-topic fetch (including Numerical Matrix & Attention to Detail via Supabase first)
  const pool = await loadQuestionPool(
    () => supabase.from("questions").select(QUESTION_SELECT)
      .eq("type", cleanCategory).limit(Math.max(200, config.totalQuestions * 4)),
    [cleanCategory], 4500, options,
  );
  if (pool.length > 0) {
    let enrichedPool = pool;
    if (catLower.includes("attention to detail")) {
      const speedAccuracyQuestions = await loadSpeedAccuracyBank();
      enrichedPool = deduplicateQuestionContent([...pool, ...speedAccuracyQuestions]);
    } else if (catLower.includes("numerical matrix")) {
      const generatedNumerik = await loadNumericalMatrixBank();
      enrichedPool = deduplicateQuestionContent([
        ...pool,
        ...generatedNumerik.map((q) => normalizeSupabaseQuestionRow(q)),
      ]);
    }
    const picked = prioritizeUnseenQuestions(
      enrichedPool.filter(
        (q) => !excluded.has(q.id) && (!config.requireFreshQuestions || !seenIds.has(q.id)),
      ),
      config.totalQuestions,
      seenIds,
    );
    const canSupplementLocally =
      Boolean(config.sessionMode) ||
      catLower === "bahasa indonesia" ||
      VERIFIED_LOCAL_TOPIC_KEYS.has(catLower) ||
      catLower.includes("digit symbol");
    if (picked.length === config.totalQuestions || !canSupplementLocally) {
      return applySafeOptionOrder(picked, config.tryoutPackageIndex);
    }
    const pickedIds = new Set(picked.map((q) => q.id));
    const local = (
      await localTopicQuestions(cleanCategory, config.totalQuestions + picked.length + excluded.size)
    ).filter(
      (q) =>
        !excluded.has(q.id) &&
        !pickedIds.has(q.id) &&
        (!config.requireFreshQuestions || !seenIds.has(q.id)),
    );
    const extra = prioritizeUnseenQuestions(
      deduplicateQuestionContent(local),
      config.totalQuestions - picked.length,
      seenIds,
    );
    return applySafeOptionOrder([...picked, ...extra], config.tryoutPackageIndex);
  }

  const local = (
    await localTopicQuestions(cleanCategory, config.totalQuestions + excluded.size)
  ).filter(
    (q) => !excluded.has(q.id) && (!config.requireFreshQuestions || !seenIds.has(q.id)),
  );
  return applySafeOptionOrder(
    prioritizeUnseenQuestions(local, config.totalQuestions, seenIds),
    config.tryoutPackageIndex,
  );
}

async function localTopicQuestions(category: string, count: number): Promise<QuestionItem[]> {
  const catLower = category.trim().toLowerCase();
  if (VERIFIED_LOCAL_TOPIC_KEYS.has(catLower)) {
    const items = await loadVerifiedTopicBank(catLower);
    return items.map((q) => ({ ...q, verifiedAt: q.verifiedAt ?? "local-verified" }));
  }
  const visualItems = await loadVisualTopicQuestions(catLower);
  if (visualItems !== null) {
    return visualItems;
  }
  if (catLower.includes("numerical matrix") || catLower === "numerik") {
    const generatedNumerik = await loadNumericalMatrixBank();
    return getLocalNumericalMatrixQuestions(generatedNumerik.length);
  }
  if (catLower.includes("attention to detail")) {
    const [generatedDigitSymbol, speedAccuracyQuestions] = await Promise.all([
      loadDigitSymbolBank(),
      loadSpeedAccuracyBank(),
    ]);
    return getLocalAttentionDetailQuestions(speedAccuracyQuestions.length + generatedDigitSymbol.length);
  }
  if (catLower.includes("digit symbol")) {
    const generatedDigitSymbol = await loadDigitSymbolBank();
    return getLocalDigitSymbolQuestions(generatedDigitSymbol.length);
  }
  return (await normalizeFallbackList(category, Number.MAX_SAFE_INTEGER))
    .filter((question) => question.type.toLowerCase() === catLower)
    .slice(0, count);
}

function getDailySprintTopicsForGoal(careerGoal?: string): string[] {
  const goal = (careerGoal || "CPNS").toLowerCase();
  if (goal.includes("lpdp") || goal.includes("beasiswa")) {
    return [
      "TBS Penalaran Verbal",
      "TBS Penalaran Kuantitatif",
      "TBS Pemecahan Masalah",
      "Reading Comprehension",
    ];
  }
  if (goal.includes("bi") || goal.includes("bank indonesia") || goal.includes("pcpm")) {
    return [
      "BI Essential",
      "Monetary Policy",
      "Quantitative Reasoning",
      "Logical Reasoning",
    ];
  }
  if (goal.includes("bumn")) {
    return [
      "Verbal Reasoning",
      "Quantitative Reasoning",
      "Core Values AKHLAK",
      "Attention to Detail",
    ];
  }
  if (goal.includes("pppk")) {
    return [
      "Situational Judgement",
      "Work Personality",
      "Behavioral Competencies",
      "Government & Public Administration",
    ];
  }
  return [
    "National Foundation",
    "Verbal Reasoning",
    "Quantitative Reasoning",
    "Situational Judgement",
  ];
}

export async function fetchDailySprintQuestions(
  careerGoal: string,
  todayISO: string,
  options?: QuestionFetchOptions,
): Promise<QuestionItem[]> {
  const seenIds = loadSeenQuestionIds();
  const excluded = new Set(options?.excludeQuestionIds);
  const batchOptions = createBatchFetchOptions(options);
  const sprintTypes = ["Abstract Reasoning", ...getDailySprintTopicsForGoal(careerGoal)];
  const perTopicPools = await Promise.all(
    sprintTypes.map((topicType) =>
      loadQuestionPool(
        () =>
          supabase
            .from("questions")
            .select(QUESTION_SELECT)
            .eq("type", topicType)
            .limit(60),
        [topicType],
        4500,
        batchOptions,
      ),
    ),
  );

  const picked: QuestionItem[] = [];
  const usedIds = new Set<string>();

  for (let idx = 0; idx < sprintTypes.length; idx += 1) {
    const topicType = sprintTypes[idx];
    let candidates = perTopicPools[idx]
      .filter((q) => q.type === topicType && !usedIds.has(q.id) && !excluded.has(q.id))
      .sort((a, b) => a.id.localeCompare(b.id));

    if (candidates.length === 0) {
      const localPool = await localTopicQuestions(topicType, 20);
      candidates = localPool
        .filter((q) => !usedIds.has(q.id) && !excluded.has(q.id))
        .sort((a, b) => a.id.localeCompare(b.id));
    }

    if (candidates.length > 0) {
      const unseen = candidates.filter((q) => !seenIds.has(q.id));
      const activePool = unseen.length > 0 ? unseen : candidates;
      const pickIndex =
        hashQuestionSeed(`${todayISO}:${careerGoal}:${topicType}:${idx}`) %
        activePool.length;
      const chosen = activePool[pickIndex];
      picked.push(
        shuffleQuestionOptions(
          chosen,
          createQuestionRandom(hashQuestionSeed(`sprint:${todayISO}:${chosen.id}`)),
        ),
      );
      usedIds.add(chosen.id);
    } else {
      const fb = (await normalizeFallbackList(topicType, 5)).find(
        (q) => !usedIds.has(q.id) && !excluded.has(q.id),
      );
      if (fb) {
        picked.push(
          shuffleQuestionOptions(
            fb,
            createQuestionRandom(hashQuestionSeed(`sprint:${todayISO}:${fb.id}`)),
          ),
        );
        usedIds.add(fb.id);
      }
    }
  }

  return picked.slice(0, 5);
}
