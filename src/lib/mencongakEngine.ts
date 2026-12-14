import { createQuestionRandom, hashQuestionSeed } from "../data/questionBank/questionRandom";

export type MencongakOperation =
  | "perkalian"
  | "pembagian"
  | "kuadrat"
  | "faktorial"
  | "akar"
  | "campuran";

export type MencongakBaseOperation = Exclude<MencongakOperation, "campuran">;
export type MencongakLevel = "dasar" | "menengah" | "lanjut";
export type MencongakMode = "belajar" | "latihan" | "sprint";
export type MencongakMasteryTier = "baru" | "paham" | "cepat" | "refleks";

export type MencongakTone =
  | "c-rose"
  | "c-sapphire"
  | "c-mauve"
  | "c-dune"
  | "c-crimson"
  | "c-navy";

export interface MencongakOperationMeta {
  key: MencongakOperation;
  label: string;
  shortLabel: string;
  symbol: string;
  tone: MencongakTone;
  cardVariant: "c-rose" | "c-navy" | "c-plum" | "c-amber" | "c-red" | "c-emerald";
  summary: string;
}

export interface MencongakCheatRule {
  title: string;
  formula: string;
  example: string;
  tip: string;
}

export interface MencongakItem {
  id: string;
  operation: MencongakBaseOperation;
  level: MencongakLevel;
  promptExpr: string;
  answer: number;
  trickTitle: string;
  trickSteps: string[];
}

export interface MencongakAnswerLog {
  item: MencongakItem;
  userAnswer: number | null;
  correct: boolean;
  usedHint: boolean;
  skipped: boolean;
  timeMs: number;
}

export interface MencongakEvaluation {
  operation: MencongakOperation;
  level: MencongakLevel;
  mode: MencongakMode;
  totalAnswered: number;
  totalCorrect: number;
  accuracyPct: number;
  avgSecondsPerItem: number;
  correctPerMinute: number;
  maxStreak: number;
  hintCount: number;
  compositeScore: number;
  masteryTier: MencongakMasteryTier;
  nextRecommendation: string;
  byOperation: Record<
    MencongakBaseOperation,
    { answered: number; correct: number; accuracyPct: number }
  >;
  mistakes: MencongakAnswerLog[];
}

export interface MencongakProgressEntry {
  sessions: number;
  bestRpm: number;
  bestAccuracy: number;
  masteryTier: MencongakMasteryTier;
  updatedAt: string;
}

export type MencongakProgressMap = Record<string, MencongakProgressEntry>;

export const MENCONGAK_STORAGE_KEY = "karirfy_mencongak_progress_v1";

export const MENCONGAK_BASE_OPERATIONS: MencongakBaseOperation[] = [
  "perkalian",
  "pembagian",
  "kuadrat",
  "faktorial",
  "akar",
];

export const MENCONGAK_OPERATIONS: MencongakOperationMeta[] = [
  {
    key: "perkalian",
    label: "Perkalian",
    shortLabel: "Kali",
    symbol: "\u00d7",
    tone: "c-rose",
    cardVariant: "c-rose",
    summary: "Dari tabel dasar hingga trik x11, x25, dan selisih kuadrat tanpa kertas buram.",
  },
  {
    key: "pembagian",
    label: "Pembagian",
    shortLabel: "Bagi",
    symbol: "\u00f7",
    tone: "c-sapphire",
    cardVariant: "c-navy",
    summary: "Bagi cepat bulat melalui scaling x2/x4 dan pemecahan kelipatan puluhan.",
  },
  {
    key: "kuadrat",
    label: "Kuadrat",
    shortLabel: "Pangkat 2",
    symbol: "n\u00b2",
    tone: "c-mauve",
    cardVariant: "c-plum",
    summary: "Jangkar 1-20, jurus akhiran 5 ([n(n+1)]|25), dekat 50, dan dekat 100.",
  },
  {
    key: "faktorial",
    label: "Faktorial",
    shortLabel: "Faktorial",
    symbol: "n!",
    tone: "c-dune",
    cardVariant: "c-amber",
    summary: "Paham nilai 0!-7! dan coret ekor pecahan permutasi serta kombinasi.",
  },
  {
    key: "akar",
    label: "Akar Pangkat",
    shortLabel: "Akar",
    symbol: "\u221a",
    tone: "c-crimson",
    cardVariant: "c-red",
    summary: "Pisah 2 digit + kunci ekor kuadrat serta ekor unik akar pangkat tiga.",
  },
  {
    key: "campuran",
    label: "Campuran CAT",
    shortLabel: "Campuran",
    symbol: "CAT",
    tone: "c-navy",
    cardVariant: "c-emerald",
    summary: "Latih perpindahan konteks cepat lintas seluruh 5 operasi inti ujian.",
  },
];

export const MENCONGAK_LEVELS: Array<{
  key: MencongakLevel;
  label: string;
  shortLabel: string;
  subtitle: string;
  targetSeconds: number;
}> = [
  {
    key: "dasar",
    label: "Level 1 · Dasar (Dari Nol)",
    shortLabel: "Dasar",
    subtitle: "Angka inti & aturan emas untuk membangun pemahaman pola",
    targetSeconds: 6,
  },
  {
    key: "menengah",
    label: "Level 2 · Menengah",
    shortLabel: "Menengah",
    subtitle: "Trik 2 digit, akhiran 5, rasio faktorial, & akar 4 digit",
    targetSeconds: 7,
  },
  {
    key: "lanjut",
    label: "Level 3 · Refleks CAT",
    shortLabel: "Lanjut",
    subtitle: "Kecepatan setara TIU CPNS, TKD BUMN, & TBS LPDP",
    targetSeconds: 8,
  },
];

export const MENCONGAK_MODES: Array<{
  key: MencongakMode;
  label: string;
  badge: string;
  desc: string;
  defaultCount: number;
  defaultSeconds: number;
}> = [
  {
    key: "belajar",
    label: "Belajar Pola",
    badge: "Tanpa Timer · Ulang Otomatis",
    desc: "Cocok untuk pemula: lihat trik kapan saja dan ulangi otomatis soal yang keliru.",
    defaultCount: 12,
    defaultSeconds: 0,
  },
  {
    key: "latihan",
    label: "Latihan 20 Soal",
    badge: "Target Akurasi & Pace",
    desc: "Ukur kecepatan rata-rata detik/soal tanpa tekanan hitungan mundur.",
    defaultCount: 20,
    defaultSeconds: 0,
  },
  {
    key: "sprint",
    label: "Sprint Mencongak",
    badge: "Refleks 60/90 Detik",
    desc: "Mode mencongak cepat: langsung lanjut otomatis begitu angka jawaban benar.",
    defaultCount: 120,
    defaultSeconds: 60,
  },
];

export function formatIdNumber(value: number): string {
  const clean = Math.trunc(value);
  return String(clean).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export const MENCONGAK_OPERATION_GUIDES: Record<MencongakOperation, MencongakCheatRule[]> = {
  perkalian: [
    {
      title: "Pecah Puluhan & Satuan (Distributif)",
      formula: "a x (10p + q) = (a x 10p) + (a x q)",
      example: "24 x 7 = (20 x 7) + (4 x 7) = 140 + 28 = 168",
      tip: "Mulai hitung dari angka paling kiri (puluhan) dulu, baru tambahkan ekor satuannya.",
    },
    {
      title: "Jangkar Kelipatan 5, 15, 25, dan 125",
      formula: "n x 5 = (n x 10) : 2 | n x 25 = (n : 4) x 100 | n x 125 = (n : 8) x 1.000",
      example: "48 x 25 = (48 : 4) x 100 = 12 x 100 = 1.200",
      tip: "Pasangan emas 25 adalah 4 (= 100), pasangan emas 125 adalah 8 (= 1.000).",
    },
    {
      title: "Trik Kali 11 & Selisih Kuadrat",
      formula: "ab x 11 -> a | (a+b) | b || (m - d)(m + d) = m^2 - d^2",
      example: "34 x 11 = 374 || 29 x 31 = 30^2 - 1^2 = 899",
      tip: "Untuk x11, sisipkan hasil jumlah dua digit di tengah (bawa 1 ke kiri jika >= 10).",
    },
  ],
  pembagian: [
    {
      title: "Baca sebagai Kebalikan Perkalian Bersih",
      formula: "A : B = C  <->  B x C = A",
      example: "56 : 7 = 8 karena 7 x 8 = 56",
      tip: "Ubah pembagian di kepala menjadi tebakan: 'B kali berapa yang pas mendekati A?'",
    },
    {
      title: "Pecah Kelipatan Bulat Terdekat",
      formula: "(P + Q) : B = (P : B) + (Q : B)",
      example: "216 : 6 = (180 : 6) + (36 : 6) = 30 + 6 = 36",
      tip: "Ambil kelipatan 10 x pembagi terbesar terlebih dahulu agar sisanya kecil.",
    },
    {
      title: "Skala Balik (:5, :25, :125) & Bagi Bertahap",
      formula: "n : 5 = (n x 2) : 10 | n : 25 = (n x 4) : 100 | n : 12 = (n : 3) : 4",
      example: "325 : 25 = (325 x 4) : 100 = 1.300 : 100 = 13",
      tip: "Daripada membagi angka jelek seperti 12 atau 18 sekaligus, pecah menjadi dua kali bagi kecil.",
    },
  ],
  kuadrat: [
    {
      title: "Jurus Akhiran 5 (Paling Cepat)",
      formula: "(n5)^2 = [n x (n + 1)] ditempel 25",
      example: "35^2 -> 3 x 4 = 12, tempel 25 -> 1.225",
      tip: "Berlaku mutlak untuk semua bilangan berakhiran 5 dari 15^2 sampai 95^2.",
    },
    {
      title: "Pola Dekat 50 (Jangkar 25)",
      formula: "(50 +/- d)^2 = (25 +/- d) | d^2 (2 digit)",
      example: "48^2 -> d = -2 -> 25 - 2 = 23, 2^2 = 04 -> 2.304",
      tip: "Pastikan bagian belakang d^2 selalu ditulis dua digit (misal 2^2 ditulis 04).",
    },
    {
      title: "Pola Dekat 100 & Aljabar (a +/- b)^2",
      formula: "(100 - d)^2 = (100 - 2d) | d^2 || (a + b)^2 = a^2 + 2ab + b^2",
      example: "97^2 -> d = 3 -> 97 - 3 = 94, 3^2 = 09 -> 9.409",
      tip: "Untuk angka bebas seperti 32^2, hitung dari 30^2 + 2(30)(2) + 2^2 = 900 + 120 + 4 = 1.024.",
    },
  ],
  faktorial: [
    {
      title: "Rantai Kali Mundur & Aturan 0!",
      formula: "n! = n x (n - 1) x ... x 1 | 0! = 1 | 1! = 1",
      example: "5! = 5 x 4 x 3 x 2 x 1 = 120; 6! = 6 x 5! = 720",
      tip: "Hafalkan jangkar 3! = 6, 4! = 24, 5! = 120, 6! = 720, lalu kalikan satu langkah lagi.",
    },
    {
      title: "Coret Ekor Pembagian Faktorial",
      formula: "n! : k! = n x (n - 1) x ... x (k + 1)",
      example: "8! : 6! = (8 x 7 x 6!) : 6! = 8 x 7 = 56",
      tip: "Jangan pernah menghitung 8! = 40.320! Langsung buka pembilang sampai bertemu penyebut lalu coret.",
    },
    {
      title: "Pola Kombinasi C(n, 2) & C(n, 3)",
      formula: "n! : ((n - 2)! x 2!) = n x (n - 1) : 2",
      example: "10! : (8! x 2!) = (10 x 9) : 2 = 45",
      tip: "Bentuk ini sering muncul di soal peluang & jabatan panitia TIU CPNS.",
    },
  ],
  akar: [
    {
      title: "Pisah 2 Digit + Kunci Ekor Akar Kuadrat",
      formula: "Ekor 1->1/9 | 4->2/8 | 5->5 | 6->4/6 | 9->3/7 | 0->0",
      example: "akar(1.296) -> 12|96 -> puluh 3 (3^2=9). Cek 3x4=12 <= 12 -> pilih ekor besar (6) -> 36",
      tip: "Pisahkan 2 angka paling kanan. Bandingkan blok kiri dengan [puluh x (puluh + 1)] untuk pilih ekor kecil (<) atau besar (>=).",
    },
    {
      title: "Kunci Ekor Unik Akar Pangkat Tiga",
      formula: "Ekor sama kecuali pasangan tukar 2<->8 dan 3<->7",
      example: "\u221b1.728 -> pisah 3 digit (1|728) -> 1^3 <= 1 (puluh 1), ekor 8 -> 2 -> 12",
      tip: "Untuk akar pangkat 3, pisahkan 3 digit kanan; digit ekor 0,1,4,5,6,9 tidak pernah berubah.",
    },
    {
      title: "Jangkar Wajib Kuadrat & Kubik Dasar",
      formula: "Hafalkan 1^2..15^2 dan 2^3..10^3 sebagai patokan blok kiri",
      example: "akar(144) + akar(81) = 12 + 9 = 21",
      tip: "Begitu hafal 11^2=121 s.d. 15^2=225 dan 1^3..10^3, hampir semua soal akar CAT selesai di bawah 4 detik.",
    },
  ],
  campuran: [
    {
      title: "Pindai Jenis Operasi dalam 1 Detik",
      formula: "Faktorial -> coret ekor | Kuadrat -> cari jangkar 5/50/100 | Akar -> pisah 2/3 digit",
      example: "Kombinasi lintas topik melatih otak tidak kaku saat menghadapi soal TIU acak",
      tip: "Aktifkan mode Sprint 60 detik hanya jika akurasi Mode Belajar di tiap topik sudah >= 85%.",
    },
    {
      title: "Amankan Akurasi Sebelum Kejar Tempo",
      formula: "Target Refleks CAT: Akurasi >= 92% dengan rata-rata <= 5 detik/soal",
      example: "Salah tebak hanya membuang tempo; pahami pola dasar sekali lalu ulangi cepat",
      tip: "Gunakan tombol Trik (H) di Mode Belajar kapan saja menemukan angka yang belum familier.",
    },
  ],
};

export const MENCONGAK_ANCHOR_TABLES = {
  squares1to20: Array.from({ length: 20 }, (_, idx) => {
    const n = idx + 1;
    return { n, val: n * n };
  }),
  factorials0to7: [
    { n: 0, val: 1 },
    { n: 1, val: 1 },
    { n: 2, val: 2 },
    { n: 3, val: 6 },
    { n: 4, val: 24 },
    { n: 5, val: 120 },
    { n: 6, val: 720 },
    { n: 7, val: 5040 },
  ],
  squareRootEndings: [
    { lastDigit: "0", candidates: "0", note: "Akhiran 00 -> 0" },
    { lastDigit: "1", candidates: "1 atau 9", note: "1^2=1, 9^2=81" },
    { lastDigit: "4", candidates: "2 atau 8", note: "2^2=4, 8^2=64" },
    { lastDigit: "5", candidates: "5", note: "Akhiran 25 -> 5" },
    { lastDigit: "6", candidates: "4 atau 6", note: "4^2=16, 6^2=36" },
    { lastDigit: "9", candidates: "3 atau 7", note: "3^2=9, 7^2=49" },
  ],
  cubeRootEndings: [
    { lastDigit: "0, 1, 4, 5, 6, 9", rootDigit: "Tetap sama", note: "Cukup salin digit ekor" },
    { lastDigit: "2", rootDigit: "8", note: "Pasangan komplemen 10" },
    { lastDigit: "8", rootDigit: "2", note: "Pasangan komplemen 10" },
    { lastDigit: "3", rootDigit: "7", note: "Pasangan komplemen 10" },
    { lastDigit: "7", rootDigit: "3", note: "Pasangan komplemen 10" },
  ],
};

function randInt(rng: () => number, min: number, max: number): number {
  return min + Math.floor(rng() * (max - min + 1));
}

function pickFrom<T>(rng: () => number, items: readonly T[]): T {
  return items[Math.floor(rng() * items.length)];
}

function buildPerkalianItem(
  level: MencongakLevel,
  rng: () => number,
  id: string,
): MencongakItem {
  if (level === "dasar") {
    const a = randInt(rng, 2, 9);
    const b = randInt(rng, 2, 9);
    const answer = a * b;
    let trickTitle = "Perkalian Inti Berpasangan";
    let trickSteps: string[];
    if (a === 5 || b === 5) {
      const other = a === 5 ? b : a;
      trickTitle = "Jangkar Kali 5 (Setengah dari Kali 10)";
      trickSteps = [
        `Kalikan ${other} dengan 10 menjadi ${other * 10}.`,
        `Bagi dua hasilnya: ${other * 10} : 2 = ${answer}.`,
      ];
    } else if (a === 9 || b === 9) {
      const other = a === 9 ? b : a;
      trickTitle = "Jangkar Kali 9 (Kali 10 Kurangi Diri Sendiri)";
      trickSteps = [
        `Hitung ${other} x 10 = ${other * 10}.`,
        `Kurangkan ${other}: ${other * 10} - ${other} = ${answer}.`,
      ];
    } else {
      const splitBase = Math.max(a, b);
      const small = Math.min(a, b);
      const half = Math.floor(small / 2);
      trickTitle = "Pecah Kelipatan Kecil (Tambahkan Bertahap)";
      trickSteps = [
        `Pecah ${small} menjadi ${half} + ${small - half}.`,
        `Hitung (${splitBase} x ${half}) + (${splitBase} x ${small - half}) = ${splitBase * half} + ${splitBase * (small - half)} = ${answer}.`,
      ];
    }
    return {
      id,
      operation: "perkalian",
      level,
      promptExpr: `${a} \u00d7 ${b}`,
      answer,
      trickTitle,
      trickSteps,
    };
  }

  if (level === "menengah") {
    const pattern = randInt(rng, 0, 3);
    if (pattern === 0) {
      const tens = randInt(rng, 1, 8);
      const ones = randInt(rng, 1, 9);
      const n = tens * 10 + ones;
      const answer = n * 11;
      const mid = tens + ones;
      const trickSteps =
        mid < 10
          ? [
              `Ambil digit depan ${tens} dan belakang ${ones}.`,
              `Sisipkan jumlahnya (${tens} + ${ones} = ${mid}) di tengah -> ${formatIdNumber(answer)}.`,
            ]
          : [
              `Jumlahkan kedua digit: ${tens} + ${ones} = ${mid} (tulis ${mid % 10}, simpan 1).`,
              `Tambahkan 1 ke digit depan (${tens} + 1 = ${tens + 1}), lalu susun ${tens + 1}${mid % 10}${ones} = ${formatIdNumber(answer)}.`,
            ];
      return {
        id,
        operation: "perkalian",
        level,
        promptExpr: `${n} \u00d7 11`,
        answer,
        trickTitle: "Trik Kali 11 (Sisip Jumlah Tengah)",
        trickSteps,
      };
    }
    if (pattern === 1) {
      const q = randInt(rng, 4, 24);
      const n = q * 4;
      const answer = n * 25;
      return {
        id,
        operation: "perkalian",
        level,
        promptExpr: `${n} \u00d7 25`,
        answer,
        trickTitle: "Pasangan Emas 25 (Bagi 4 Lalu Kali 100)",
        trickSteps: [
          `Karena 25 = 100 : 4, bagi ${n} dengan 4 -> ${n} : 4 = ${q}.`,
          `Tempel dua nol (x 100) -> ${formatIdNumber(answer)}.`,
        ],
      };
    }
    if (pattern === 2) {
      const n = randInt(rng, 4, 24) * 2;
      const answer = n * 15;
      return {
        id,
        operation: "perkalian",
        level,
        promptExpr: `${n} \u00d7 15`,
        answer,
        trickTitle: "Trik Kali 15 (Kali 10 + Setengahnya)",
        trickSteps: [
          `Hitung ${n} x 10 = ${n * 10}, lalu setengahnya = ${n * 5}.`,
          `Jumlahkan: ${n * 10} + ${n * 5} = ${formatIdNumber(answer)}.`,
        ],
      };
    }
    const tens = randInt(rng, 1, 7) * 10;
    const ones = randInt(rng, 2, 9);
    const n = tens + ones;
    const k = randInt(rng, 3, 9);
    const answer = n * k;
    return {
      id,
      operation: "perkalian",
      level,
      promptExpr: `${n} \u00d7 ${k}`,
      answer,
      trickTitle: "Pecah Puluhan + Satuan",
      trickSteps: [
        `Pecah ${n} menjadi ${tens} + ${ones}.`,
        `(${tens} x ${k}) + (${ones} x ${k}) = ${formatIdNumber(tens * k)} + ${ones * k} = ${formatIdNumber(answer)}.`,
      ],
    };
  }

  // Level Lanjut: Selisih Kuadrat, x125, x99, atau x25 besar
  const pattern = randInt(rng, 0, 2);
  if (pattern === 0) {
    const mid = pickFrom(rng, [20, 25, 30, 40, 50, 60, 70] as const);
    const d = randInt(rng, 1, 4);
    const a = mid - d;
    const b = mid + d;
    const answer = a * b;
    return {
      id,
      operation: "perkalian",
      level,
      promptExpr: `${a} \u00d7 ${b}`,
      answer,
      trickTitle: "Identitas Selisih Dua Kuadrat",
      trickSteps: [
        `Temukan titik tengahnya: ${mid} (selisih simetris ${d}).`,
        `Hitung ${mid}^2 - ${d}^2 = ${formatIdNumber(mid * mid)} - ${d * d} = ${formatIdNumber(answer)}.`,
      ],
    };
  }
  if (pattern === 1) {
    const q = randInt(rng, 3, 16);
    const n = q * 8;
    const answer = n * 125;
    return {
      id,
      operation: "perkalian",
      level,
      promptExpr: `${n} \u00d7 125`,
      answer,
      trickTitle: "Pasangan Emas 125 (Bagi 8 Lalu Kali 1.000)",
      trickSteps: [
        `Karena 125 = 1.000 : 8, bagi ${n} dengan 8 -> ${n} : 8 = ${q}.`,
        `Tempel tiga nol (x 1.000) -> ${formatIdNumber(answer)}.`,
      ],
    };
  }
  const n = randInt(rng, 14, 89);
  const answer = n * 99;
  return {
    id,
    operation: "perkalian",
    level,
    promptExpr: `${n} \u00d7 99`,
    answer,
    trickTitle: "Komplemen 99 = (100 - 1)",
    trickSteps: [
      `Hitung ${n} x 100 = ${formatIdNumber(n * 100)}.`,
      `Kurangi ${n}: ${formatIdNumber(n * 100)} - ${n} = ${formatIdNumber(answer)}.`,
    ],
  };
}

function buildPembagianItem(
  level: MencongakLevel,
  rng: () => number,
  id: string,
): MencongakItem {
  if (level === "dasar") {
    if (rng() < 0.35) {
      const q = randInt(rng, 4, 19);
      const dividend = q * 5;
      return {
        id,
        operation: "pembagian",
        level,
        promptExpr: `${dividend} \u00f7 5`,
        answer: q,
        trickTitle: "Trik Bagi 5 (Kali 2 Lalu Geser Nol)",
        trickSteps: [
          `Kalikan ${dividend} dengan 2 menjadi ${dividend * 2}.`,
          `Hilangkan satu nol (: 10) -> ${q}.`,
        ],
      };
    }
    const divisor = randInt(rng, 2, 9);
    const quotient = randInt(rng, 2, 9);
    const dividend = divisor * quotient;
    return {
      id,
      operation: "pembagian",
      level,
      promptExpr: `${dividend} \u00f7 ${divisor}`,
      answer: quotient,
      trickTitle: "Kebalikan Tabel Perkalian Inti",
      trickSteps: [
        `Cari pengali ${divisor} yang tepat menghasilkan ${dividend}.`,
        `Karena ${divisor} x ${quotient} = ${dividend}, maka hasilnya ${quotient}.`,
      ],
    };
  }

  if (level === "menengah") {
    const pattern = randInt(rng, 0, 2);
    if (pattern === 0) {
      const q = randInt(rng, 3, 24);
      const dividend = q * 25;
      return {
        id,
        operation: "pembagian",
        level,
        promptExpr: `${formatIdNumber(dividend)} \u00f7 25`,
        answer: q,
        trickTitle: "Skala Balik Bagi 25 (Kali 4 Lalu Bagi 100)",
        trickSteps: [
          `Tiap 100 habis dibagi 25 menghasilkan 4.`,
          `Kalikan ${formatIdNumber(dividend)} dengan 4 -> ${formatIdNumber(dividend * 4)}, buang dua nol -> ${q}.`,
        ],
      };
    }
    if (pattern === 1) {
      const q = randInt(rng, 4, 24);
      const dividend = q * 15;
      return {
        id,
        operation: "pembagian",
        level,
        promptExpr: `${formatIdNumber(dividend)} \u00f7 15`,
        answer: q,
        trickTitle: "Skala Balik Bagi 15 (Kali 2 Lalu Bagi 30)",
        trickSteps: [
          `Kalikan dua keduanya: (${formatIdNumber(dividend)} x 2) : 30 = ${formatIdNumber(dividend * 2)} : 30.`,
          `Coret satu nol lalu bagi 3: ${formatIdNumber((dividend * 2) / 10)} : 3 = ${q}.`,
        ],
      };
    }
    const divisor = randInt(rng, 3, 9);
    const tensPart = randInt(rng, 1, 5) * 10;
    const onesPart = randInt(rng, 1, 9);
    const quotient = tensPart + onesPart;
    const dividend = divisor * quotient;
    return {
      id,
      operation: "pembagian",
      level,
      promptExpr: `${formatIdNumber(dividend)} \u00f7 ${divisor}`,
      answer: quotient,
      trickTitle: "Pecah Kelipatan Puluhan Terdekat",
      trickSteps: [
        `Pecah ${formatIdNumber(dividend)} menjadi (${divisor * tensPart} + ${divisor * onesPart}).`,
        `(${divisor * tensPart} : ${divisor}) + (${divisor * onesPart} : ${divisor}) = ${tensPart} + ${onesPart} = ${quotient}.`,
      ],
    };
  }

  // Level Lanjut: Bagi 125 atau Bagi Bertahap (12, 18, 24)
  if (rng() < 0.45) {
    const q = randInt(rng, 4, 18);
    const dividend = q * 125;
    return {
      id,
      operation: "pembagian",
      level,
      promptExpr: `${formatIdNumber(dividend)} \u00f7 125`,
      answer: q,
      trickTitle: "Skala Balik Bagi 125 (Kali 8 Lalu Bagi 1.000)",
      trickSteps: [
        `Ingat bahwa 1.000 : 125 = 8.`,
        `Hitung (${formatIdNumber(dividend)} x 8) : 1.000 = ${formatIdNumber(dividend * 8)} : 1.000 = ${q}.`,
      ],
    };
  }
  const factorPair = pickFrom(rng, [
    { d: 12, f1: 3, f2: 4 },
    { d: 15, f1: 3, f2: 5 },
    { d: 18, f1: 2, f2: 9 },
    { d: 24, f1: 4, f2: 6 },
  ] as const);
  const q = randInt(rng, 12, 48);
  const dividend = factorPair.d * q;
  const mid = dividend / factorPair.f1;
  return {
    id,
    operation: "pembagian",
    level,
    promptExpr: `${formatIdNumber(dividend)} \u00f7 ${factorPair.d}`,
    answer: q,
    trickTitle: `Bagi Bertahap (:${factorPair.d} = :${factorPair.f1} lalu :${factorPair.f2})`,
    trickSteps: [
      `Langkah 1: ${formatIdNumber(dividend)} : ${factorPair.f1} = ${formatIdNumber(mid)}.`,
      `Langkah 2: ${formatIdNumber(mid)} : ${factorPair.f2} = ${q}.`,
    ],
  };
}

function buildKuadratItem(
  level: MencongakLevel,
  rng: () => number,
  id: string,
): MencongakItem {
  if (level === "dasar") {
    const useTenMultiple = rng() < 0.25;
    const n = useTenMultiple ? randInt(rng, 2, 9) * 10 : randInt(rng, 2, 15);
    const answer = n * n;
    return {
      id,
      operation: "kuadrat",
      level,
      promptExpr: `${n}^2`,
      answer,
      trickTitle: useTenMultiple
        ? "Kuadrat Kelipatan 10 (Tempel 00)"
        : n >= 11
          ? "Jangkar Kuadrat Belasan (11-15)"
          : "Jangkar Kuadrat Dasar (1-10)",
      trickSteps: useTenMultiple
        ? [
            `Kuadratkan digit depan: ${n / 10}^2 = ${(n / 10) * (n / 10)}.`,
            `Tempel dua nol di belakang -> ${formatIdNumber(answer)}.`,
          ]
        : [
            `${n}^2 berarti ${n} x ${n}.`,
            `Gunakan pemecahan ${n >= 11 ? `(10 + ${n - 10})^2 = 100 + ${20 * (n - 10)} + ${(n - 10) * (n - 10)}` : `hafalan dasar tabel kuadrat`} = ${formatIdNumber(answer)}.`,
          ],
    };
  }

  if (level === "menengah") {
    const pattern = randInt(rng, 0, 2);
    if (pattern === 0) {
      const prefix = randInt(rng, 1, 9);
      const n = prefix * 10 + 5;
      const answer = n * n;
      return {
        id,
        operation: "kuadrat",
        level,
        promptExpr: `${n}^2`,
        answer,
        trickTitle: "Jurus Emas Kuadrat Akhiran 5",
        trickSteps: [
          `Ambil angka sebelum 5 yaitu ${prefix}, kalikan kakaknya: ${prefix} x ${prefix + 1} = ${prefix * (prefix + 1)}.`,
          `Tempel 25 di belakangnya -> ${formatIdNumber(answer)}.`,
        ],
      };
    }
    if (pattern === 1) {
      const offset = pickFrom(rng, [-4, -3, -2, -1, 1, 2, 3, 4] as const);
      const n = 50 + offset;
      const answer = n * n;
      const absD = Math.abs(offset);
      const signText = offset >= 0 ? `+ ${absD}` : `- ${absD}`;
      return {
        id,
        operation: "kuadrat",
        level,
        promptExpr: `${n}^2`,
        answer,
        trickTitle: "Pola Kuadrat Dekat 50 (Jangkar 25)",
        trickSteps: [
          `Selisih terhadap 50 adalah ${signText}. Hitung bagian depan: 25 ${signText} = ${25 + offset}.`,
          `Bagian belakang 2 digit: ${absD}^2 = ${String(absD * absD).padStart(2, "0")} -> gabungkan jadi ${formatIdNumber(answer)}.`,
        ],
      };
    }
    const n = randInt(rng, 16, 29);
    const answer = n * n;
    const base = 20;
    const d = n - base;
    return {
      id,
      operation: "kuadrat",
      level,
      promptExpr: `${n}^2`,
      answer,
      trickTitle: "Identitas (a + b)^2 dari Basis Puluhan",
      trickSteps: [
        `Uraikan ${n}^2 = (${base} + ${d})^2 = ${base}^2 + 2(${base})(${d}) + ${d}^2.`,
        `= ${base * base} + ${2 * base * d} + ${d * d} = ${formatIdNumber(answer)}.`,
      ],
    };
  }

  // Level Lanjut: Dekat 50 (41-59), Dekat 100 (91-99), atau bebas 31-89
  const pattern = randInt(rng, 0, 2);
  if (pattern === 0) {
    const n = randInt(rng, 91, 99);
    const d = 100 - n;
    const answer = n * n;
    return {
      id,
      operation: "kuadrat",
      level,
      promptExpr: `${n}^2`,
      answer,
      trickTitle: "Pola Kuadrat Dekat 100",
      trickSteps: [
        `${n} kurang ${d} dari 100 -> depan = ${n} - ${d} = ${n - d}.`,
        `Belakang 2 digit = ${d}^2 = ${String(d * d).padStart(2, "0")} -> gabungkan jadi ${formatIdNumber(answer)}.`,
      ],
    };
  }
  if (pattern === 1) {
    const offset = pickFrom(rng, [-9, -8, -7, -6, 6, 7, 8, 9] as const);
    const n = 50 + offset;
    const absD = Math.abs(offset);
    const signText = offset >= 0 ? `+ ${absD}` : `- ${absD}`;
    const answer = n * n;
    return {
      id,
      operation: "kuadrat",
      level,
      promptExpr: `${n}^2`,
      answer,
      trickTitle: "Pola Kuadrat Dekat 50 (Jarak 6-9)",
      trickSteps: [
        `Depan: 25 ${signText} = ${25 + offset}.`,
        `Belakang: ${absD}^2 = ${absD * absD} -> gabungkan menjadi ${formatIdNumber(answer)}.`,
      ],
    };
  }
  const tensDigit = pickFrom(rng, [3, 6, 7, 8] as const);
  const onesDigit = pickFrom(rng, [1, 2, 3, 4, 6, 7, 8, 9] as const);
  const n = tensDigit * 10 + onesDigit;
  const tens = tensDigit * 10;
  const answer = n * n;
  return {
    id,
    operation: "kuadrat",
    level,
    promptExpr: `${n}^2`,
    answer,
    trickTitle: "Uraian Cepat (Puluhan + Satuan)^2",
    trickSteps: [
      `${n}^2 = ${tens}^2 + 2(${tens})(${onesDigit}) + ${onesDigit}^2.`,
      `= ${formatIdNumber(tens * tens)} + ${formatIdNumber(2 * tens * onesDigit)} + ${onesDigit * onesDigit} = ${formatIdNumber(answer)}.`,
    ],
  };
}

const FACTORIAL_TABLE = [1, 1, 2, 6, 24, 120, 720, 5040];

function factorialSmall(n: number): number {
  let acc = 1;
  for (let i = 2; i <= n; i += 1) acc *= i;
  return acc;
}

function buildFaktorialItem(
  level: MencongakLevel,
  rng: () => number,
  id: string,
): MencongakItem {
  if (level === "dasar") {
    const n = randInt(rng, 0, 7);
    const answer = FACTORIAL_TABLE[n];
    if (n <= 1) {
      return {
        id,
        operation: "faktorial",
        level,
        promptExpr: `${n}!`,
        answer: 1,
        trickTitle: `Definisi Dasar ${n}!`,
        trickSteps: [
          `Secara kesepakatan matematika, nilai 0! dan 1! selalu tepat sama dengan 1.`,
          `Ingat pola mundur: 1! = 1! / 1, jadi 0! = 1! : 1 = 1.`,
        ],
      };
    }
    const chain = Array.from({ length: n }, (_, idx) => n - idx).join(" x ");
    return {
      id,
      operation: "faktorial",
      level,
      promptExpr: `${n}!`,
      answer,
      trickTitle: "Rantai Kali Mundur Bertahap",
      trickSteps: [
        `Uraikan ${n}! = ${chain}.`,
        n >= 4
          ? `Gunakan jangkar ${n - 1}! = ${formatIdNumber(FACTORIAL_TABLE[n - 1])}, lalu kalikan ${n}: ${n} x ${formatIdNumber(FACTORIAL_TABLE[n - 1])} = ${formatIdNumber(answer)}.`
          : `Kalikan berurutan dari kiri -> ${answer}.`,
      ],
    };
  }

  if (level === "menengah") {
    const pattern = randInt(rng, 0, 2);
    if (pattern === 0) {
      const n = randInt(rng, 4, 15);
      return {
        id,
        operation: "faktorial",
        level,
        promptExpr: `${n}! \u00f7 ${n - 1}!`,
        answer: n,
        trickTitle: "Coret Langsung (n! : (n - 1)! = n)",
        trickSteps: [
          `Buka ${n}! = ${n} x ${n - 1}!.`,
          `Coret ${n - 1}! atas dan bawah -> tersisa ${n}.`,
        ],
      };
    }
    if (pattern === 1) {
      const n = randInt(rng, 4, 12);
      const answer = n * (n - 1);
      return {
        id,
        operation: "faktorial",
        level,
        promptExpr: `${n}! \u00f7 ${n - 2}!`,
        answer,
        trickTitle: "Coret Ekor Dua Langkah",
        trickSteps: [
          `Uraikan ${n}! = ${n} x ${n - 1} x ${n - 2}!.`,
          `Coret ${n - 2}!, lalu hitung ${n} x ${n - 1} = ${answer}.`,
        ],
      };
    }
    const n = randInt(rng, 3, 5);
    const isPlus = rng() < 0.6;
    const prevFact = factorialSmall(n - 1);
    const answer = isPlus ? (n + 1) * prevFact : (n - 1) * prevFact;
    return {
      id,
      operation: "faktorial",
      level,
      promptExpr: `${n}! ${isPlus ? "+" : "-"} ${n - 1}!`,
      answer,
      trickTitle: "Faktorkan Ekor Faktorial Bersama",
      trickSteps: [
        `Tarik ${n - 1}! keluar: ${n - 1}! x (${n} ${isPlus ? "+" : "-"} 1).`,
        `${prevFact} x ${isPlus ? n + 1 : n - 1} = ${formatIdNumber(answer)}.`,
      ],
    };
  }

  // Level Lanjut: Permutasi 3 langkah & Kombinasi C(n,2) / C(n,3)
  const pattern = randInt(rng, 0, 2);
  if (pattern === 0) {
    const n = randInt(rng, 5, 10);
    const answer = n * (n - 1) * (n - 2);
    return {
      id,
      operation: "faktorial",
      level,
      promptExpr: `${n}! \u00f7 ${n - 3}!`,
      answer,
      trickTitle: "Coret Ekor Tiga Langkah (Permutasi)",
      trickSteps: [
        `Buka tiga angka teratas hingga bertemu ${n - 3}!: ${n} x ${n - 1} x ${n - 2}.`,
        `Kalikan bertahap: ${n * (n - 1)} x ${n - 2} = ${formatIdNumber(answer)}.`,
      ],
    };
  }
  if (pattern === 1) {
    const n = randInt(rng, 5, 15);
    const answer = (n * (n - 1)) / 2;
    return {
      id,
      operation: "faktorial",
      level,
      promptExpr: `${n}! \u00f7 (${n - 2}! \u00d7 2!)`,
      answer,
      trickTitle: `Pola Kombinasi C(${n}, 2)`,
      trickSteps: [
        `Coret ${n - 2}! sehingga tersisa (${n} x ${n - 1}) : 2! = (${n} x ${n - 1}) : 2.`,
        `Bagi dua bilangan genapnya lebih dulu -> ${formatIdNumber(answer)}.`,
      ],
    };
  }
  const n = randInt(rng, 5, 10);
  const answer = (n * (n - 1) * (n - 2)) / 6;
  return {
    id,
    operation: "faktorial",
    level,
    promptExpr: `${n}! \u00f7 (${n - 3}! \u00d7 3!)`,
    answer,
    trickTitle: `Pola Kombinasi C(${n}, 3)`,
    trickSteps: [
      `Coret ${n - 3}! dan ganti 3! = 6: (${n} x ${n - 1} x ${n - 2}) : 6.`,
      `Sederhanakan pengali dengan pembagi 6 sebelum mengalikan -> ${formatIdNumber(answer)}.`,
    ],
  };
}

function buildSquareRootTrick(n: number): { trickTitle: string; trickSteps: string[] } {
  const sq = n * n;
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  const left = Math.floor(sq / 100);
  const rightStr = String(sq % 100).padStart(2, "0");
  const lastDigit = sq % 10;

  if (ones === 0) {
    return {
      trickTitle: "Akar Kuadrat Kelipatan 10 (Ekor 00)",
      trickSteps: [
        `Pisah dua nol di belakang (${left} | 00).`,
        `Akar dari ${left} adalah ${tens}, tempel satu nol -> ${n}.`,
      ],
    };
  }
  if (ones === 5) {
    return {
      trickTitle: "Akar Kuadrat Ekor 25 (Selalu Berakhir 5)",
      trickSteps: [
        `Dua digit akhir 25 memastikan satuannya pasti 5.`,
        `Cari n(n + 1) = ${left} -> ${tens} x ${tens + 1} = ${left}, jadi puluhan ${tens} -> ${n}.`,
      ],
    };
  }

  const smallCand = Math.min(ones, 10 - ones);
  const largeCand = 10 - smallCand;
  const threshold = tens * (tens + 1);
  const cmpWord = left >= threshold ? ">= (pilih besar)" : "< (pilih kecil)";

  return {
    trickTitle: "Pisah 2 Digit + Kunci Ekor Kuadrat",
    trickSteps: [
      `Pisah 2 digit kanan: ${left} | ${rightStr}. Kuadrat <= ${left} adalah ${tens}^2 = ${tens * tens}, puluhan = ${tens}.`,
      `Ekor ${lastDigit} memberi kandidat satuan ${smallCand} atau ${largeCand}. Uji ${tens} x ${tens + 1} = ${threshold}; karena ${left} ${cmpWord} -> ${n}.`,
    ],
  };
}

function buildCubeRootTrick(n: number): { trickTitle: string; trickSteps: string[] } {
  const cube = n * n * n;
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  const left = Math.floor(cube / 1000);
  const rightStr = String(cube % 1000).padStart(3, "0");
  const cubeLastDigit = cube % 10;
  const flipped = [2, 3, 7, 8].includes(cubeLastDigit);

  return {
    trickTitle: "Pisah 3 Digit + Ekor Unik Kubik",
    trickSteps: [
      `Pisah 3 digit kanan: ${left} | ${rightStr}. Kubik <= ${left} adalah ${tens}^3 = ${tens ** 3} -> puluhan = ${tens}.`,
      flipped
        ? `Ekor ${cubeLastDigit} bertukar pasangan (2<->8, 3<->7) menjadi satuan ${ones} -> ${n}.`
        : `Ekor ${cubeLastDigit} selalu tetap sama menjadi satuan ${ones} -> ${n}.`,
    ],
  };
}

function buildAkarItem(
  level: MencongakLevel,
  rng: () => number,
  id: string,
): MencongakItem {
  if (level === "dasar") {
    if (rng() < 0.28) {
      const n = randInt(rng, 2, 5);
      const cube = n * n * n;
      return {
        id,
        operation: "akar",
        level,
        promptExpr: `\u221b${cube}`,
        answer: n,
        trickTitle: "Akar Pangkat Tiga Dasar (Cari n x n x n)",
        trickSteps: [
          `Cari bilangan yang dipangkatkan 3 menghasilkan ${cube}.`,
          `Karena ${n} x ${n} x ${n} = ${cube}, maka jawabannya ${n}.`,
        ],
      };
    }
    const n = randInt(rng, 1, 15);
    const sq = n * n;
    return {
      id,
      operation: "akar",
      level,
      promptExpr: `\u221a${sq}`,
      answer: n,
      trickTitle: n <= 10 ? "Akar Kuadrat Inti (1-10)" : "Jangkar Kuadrat Belasan (11-15)",
      trickSteps: [
        `Cari bilangan yang dikuadratkan tepat sama dengan ${sq}.`,
        `Karena ${n}^2 = ${sq}, maka jawabannya ${n}.`,
      ],
    };
  }

  if (level === "menengah") {
    if (rng() < 0.25) {
      const n = randInt(rng, 6, 10);
      const cube = n * n * n;
      const cubeTail = cube % 10;
      return {
        id,
        operation: "akar",
        level,
        promptExpr: `\u221b${formatIdNumber(cube)}`,
        answer: n,
        trickTitle: "Jangkar Kubik 6-10 + Cek Ekor",
        trickSteps: [
          `Ekor ${cubeTail} pada akar kubik mengarah ke satuan ${n === 10 ? "0" : n}.`,
          `Verifikasi: ${n}^3 = ${formatIdNumber(cube)} -> ${n}.`,
        ],
      };
    }
    const n = randInt(rng, 16, 50);
    const { trickTitle, trickSteps } = buildSquareRootTrick(n);
    return {
      id,
      operation: "akar",
      level,
      promptExpr: `\u221a${formatIdNumber(n * n)}`,
      answer: n,
      trickTitle,
      trickSteps,
    };
  }

  // Level Lanjut: Akar kuadrat 51..99, akar kubik 11..21, atau operasi dua akar
  const pattern = randInt(rng, 0, 2);
  if (pattern === 0) {
    const n = randInt(rng, 51, 99);
    const { trickTitle, trickSteps } = buildSquareRootTrick(n);
    return {
      id,
      operation: "akar",
      level,
      promptExpr: `\u221a${formatIdNumber(n * n)}`,
      answer: n,
      trickTitle,
      trickSteps,
    };
  }
  if (pattern === 1) {
    const n = randInt(rng, 11, 21);
    const { trickTitle, trickSteps } = buildCubeRootTrick(n);
    return {
      id,
      operation: "akar",
      level,
      promptExpr: `\u221b${formatIdNumber(n * n * n)}`,
      answer: n,
      trickTitle,
      trickSteps,
    };
  }
  const a = randInt(rng, 7, 25);
  const b = randInt(rng, 4, a - 1);
  const isAdd = rng() < 0.6;
  const answer = isAdd ? a + b : a - b;
  return {
    id,
    operation: "akar",
    level,
    promptExpr: `\u221a${a * a} ${isAdd ? "+" : "-"} \u221a${b * b}`,
    answer,
    trickTitle: "Evaluasi Tiap Akar Terlebih Dahulu",
    trickSteps: [
      `Hitung masing-masing akar: akar(${a * a}) = ${a} dan akar(${b * b}) = ${b}.`,
      `Operasikan: ${a} ${isAdd ? "+" : "-"} ${b} = ${answer}.`,
    ],
  };
}

function generateSingleBaseItem(
  op: MencongakBaseOperation,
  level: MencongakLevel,
  rng: () => number,
  id: string,
): MencongakItem {
  switch (op) {
    case "perkalian":
      return buildPerkalianItem(level, rng, id);
    case "pembagian":
      return buildPembagianItem(level, rng, id);
    case "kuadrat":
      return buildKuadratItem(level, rng, id);
    case "faktorial":
      return buildFaktorialItem(level, rng, id);
    case "akar":
      return buildAkarItem(level, rng, id);
  }
}

export function generateMencongakItem(params: {
  operation: MencongakOperation;
  level: MencongakLevel;
  seed?: string;
  includeOps?: MencongakBaseOperation[];
  id?: string;
}): MencongakItem {
  const rng = createQuestionRandom(hashQuestionSeed(params.seed ?? `mc-${Date.now()}`));
  const poolOps =
    params.operation === "campuran"
      ? params.includeOps && params.includeOps.length > 0
        ? params.includeOps
        : MENCONGAK_BASE_OPERATIONS
      : [params.operation];
  const chosenOp = pickFrom(rng, poolOps);
  return generateSingleBaseItem(chosenOp, params.level, rng, params.id ?? `mc-${Date.now()}`);
}

export function generateMencongakBatch(params: {
  operation: MencongakOperation;
  level: MencongakLevel;
  count: number;
  seed: string;
  includeOps?: MencongakBaseOperation[];
}): MencongakItem[] {
  const rng = createQuestionRandom(hashQuestionSeed(params.seed));
  const poolOps =
    params.operation === "campuran"
      ? params.includeOps && params.includeOps.length > 0
        ? params.includeOps
        : MENCONGAK_BASE_OPERATIONS
      : [params.operation];

  const items: MencongakItem[] = [];
  const recentWindow: string[] = [];

  for (let i = 0; i < params.count; i += 1) {
    const chosenOp = poolOps[i % poolOps.length];
    const prevExpr = items[items.length - 1]?.promptExpr;
    const windowCap = chosenOp === "faktorial" && params.level === "dasar" ? 3 : 5;
    let candidate = generateSingleBaseItem(
      chosenOp,
      params.level,
      rng,
      `mc-${params.operation}-${params.level}-${i + 1}`,
    );
    for (let retry = 0; retry < 24; retry += 1) {
      if (!recentWindow.includes(candidate.promptExpr)) break;
      candidate = generateSingleBaseItem(
        chosenOp,
        params.level,
        rng,
        `mc-${params.operation}-${params.level}-${i + 1}`,
      );
    }
    for (let retry = 0; retry < 24 && candidate.promptExpr === prevExpr; retry += 1) {
      candidate = generateSingleBaseItem(
        chosenOp,
        params.level,
        rng,
        `mc-${params.operation}-${params.level}-${i + 1}`,
      );
    }
    items.push(candidate);
    recentWindow.push(candidate.promptExpr);
    if (recentWindow.length > windowCap) recentWindow.shift();
  }

  return items;
}

const MASTERY_RANK: Record<MencongakMasteryTier, number> = {
  baru: 0,
  paham: 1,
  cepat: 2,
  refleks: 3,
};

export function formatMencongakMasteryLabel(tier?: MencongakMasteryTier): string {
  switch (tier) {
    case "refleks":
      return "Refleks CAT";
    case "cepat":
      return "Cepat";
    case "paham":
      return "Paham Pola";
    default:
      return "Belum Mulai";
  }
}

export function evaluateMencongakSession(params: {
  operation: MencongakOperation;
  level: MencongakLevel;
  mode: MencongakMode;
  logs: MencongakAnswerLog[];
  durationSec: number;
}): MencongakEvaluation {
  const { operation, level, mode, logs } = params;
  const totalAnswered = logs.length;
  const totalCorrect = logs.filter((l) => l.correct).length;
  const hintCount = logs.filter((l) => l.usedHint).length;
  const accuracyPct = totalAnswered > 0 ? Math.round((totalCorrect * 100) / totalAnswered) : 0;

  const totalSec = Math.max(
    1,
    params.durationSec > 0
      ? params.durationSec
      : Math.round(logs.reduce((s, l) => s + l.timeMs, 0) / 1000),
  );
  const avgSecondsPerItem =
    totalAnswered > 0
      ? Number((logs.reduce((s, l) => s + l.timeMs, 0) / 1000 / totalAnswered).toFixed(1))
      : 0;
  const correctPerMinute =
    totalSec > 0 ? Number(((totalCorrect * 60) / totalSec).toFixed(1)) : 0;

  let streak = 0;
  let maxStreak = 0;
  for (const l of logs) {
    if (l.correct) {
      streak += 1;
      if (streak > maxStreak) maxStreak = streak;
    } else {
      streak = 0;
    }
  }

  const byOperation = {
    perkalian: { answered: 0, correct: 0, accuracyPct: 0 },
    pembagian: { answered: 0, correct: 0, accuracyPct: 0 },
    kuadrat: { answered: 0, correct: 0, accuracyPct: 0 },
    faktorial: { answered: 0, correct: 0, accuracyPct: 0 },
    akar: { answered: 0, correct: 0, accuracyPct: 0 },
  };
  for (const l of logs) {
    const bucket = byOperation[l.item.operation];
    bucket.answered += 1;
    if (l.correct) bucket.correct += 1;
  }
  for (const op of MENCONGAK_BASE_OPERATIONS) {
    const b = byOperation[op];
    b.accuracyPct = b.answered > 0 ? Math.round((b.correct * 100) / b.answered) : 0;
  }

  const targetSec = MENCONGAK_LEVELS.find((l) => l.key === level)?.targetSeconds ?? 7;
  const speedRatio =
    avgSecondsPerItem > 0 ? Math.min(1.2, targetSec / avgSecondsPerItem) : 0;
  const speedScore = Math.min(100, Math.round((speedRatio / 1.2) * 100));
  const compositeScore =
    totalAnswered > 0
      ? Math.max(0, Math.min(100, Math.round(accuracyPct * 0.65 + speedScore * 0.35)))
      : 0;

  let masteryTier: MencongakMasteryTier = "baru";
  if (totalAnswered >= 5) {
    if (accuracyPct >= 92 && avgSecondsPerItem <= 5.0 && hintCount === 0) {
      masteryTier = "refleks";
    } else if (accuracyPct >= 82 && avgSecondsPerItem <= targetSec + 1.5) {
      masteryTier = "cepat";
    } else if (accuracyPct >= 65) {
      masteryTier = "paham";
    }
  }

  const mistakes = logs.filter((l) => !l.correct);

  let nextRecommendation: string;
  if (totalAnswered === 0) {
    nextRecommendation = "Mulai dengan Mode Belajar Pola agar alur triknya terasa natural.";
  } else if (accuracyPct < 75) {
    nextRecommendation =
      "Ulangi Mode Belajar Pola dan pelajari trik pada soal salah agar akurasi tembus 85%+.";
  } else if (masteryTier === "refleks" && level !== "lanjut") {
    nextRecommendation =
      level === "dasar"
        ? "Fondasi sudah refleks! Naik ke Level 2 (Menengah) untuk trik 2 digit & akhiran 5."
        : "Sudah setara kecepatan CAT! Naik ke Level 3 (Refleks CAT) atau coba Sprint Campuran.";
  } else if (mode === "belajar") {
    nextRecommendation =
      "Pola sudah dipahami. Lanjutkan ke Latihan 20 Soal atau Sprint 60 Detik untuk kunci tempo.";
  } else if (avgSecondsPerItem > targetSec) {
    nextRecommendation = `Akurasi bagus (${accuracyPct}%). Tekan rata-rata waktu di bawah ${targetSec} dtk/soal lewat Sprint 60 Detik.`;
  } else {
    nextRecommendation =
      "Kecepatan & akurasi solid! Pertahankan konsistensi atau tantang dirimu di Campuran CAT.";
  }

  return {
    operation,
    level,
    mode,
    totalAnswered,
    totalCorrect,
    accuracyPct,
    avgSecondsPerItem,
    correctPerMinute,
    maxStreak,
    hintCount,
    compositeScore,
    masteryTier,
    nextRecommendation,
    byOperation,
    mistakes,
  };
}

export function getMencongakProgressKey(
  operation: MencongakOperation,
  level: MencongakLevel,
): string {
  return `${operation}:${level}`;
}

export function loadMencongakProgress(): MencongakProgressMap {
  if (typeof window === "undefined" || !window.localStorage) return {};
  try {
    const raw = window.localStorage.getItem(MENCONGAK_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as MencongakProgressMap) : {};
  } catch {
    return {};
  }
}

export function saveMencongakSessionProgress(evaluation: MencongakEvaluation): {
  progress: MencongakProgressMap;
  isNewBestRpm: boolean;
} {
  const current = loadMencongakProgress();
  if (evaluation.totalAnswered < 3) {
    return { progress: current, isNewBestRpm: false };
  }
  const key = getMencongakProgressKey(evaluation.operation, evaluation.level);
  const prev = current[key];
  const prevBestRpm = prev?.bestRpm ?? 0;
  const isNewBestRpm =
    evaluation.mode === "sprint" &&
    evaluation.correctPerMinute > 0 &&
    evaluation.correctPerMinute > prevBestRpm;

  const prevRank = prev ? MASTERY_RANK[prev.masteryTier] : -1;
  const nextTier =
    MASTERY_RANK[evaluation.masteryTier] >= prevRank
      ? evaluation.masteryTier
      : prev!.masteryTier;

  const updated: MencongakProgressMap = {
    ...current,
    [key]: {
      sessions: (prev?.sessions ?? 0) + 1,
      bestRpm: Math.max(prevBestRpm, evaluation.correctPerMinute),
      bestAccuracy: Math.max(prev?.bestAccuracy ?? 0, evaluation.accuracyPct),
      masteryTier: nextTier,
      updatedAt: new Date().toISOString(),
    },
  };

  if (typeof window !== "undefined" && window.localStorage) {
    try {
      window.localStorage.setItem(MENCONGAK_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage quota errors
    }
  }

  return { progress: updated, isNewBestRpm };
}
