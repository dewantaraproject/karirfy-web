import { createQuestionRandom, hashQuestionSeed } from "../data/questionBank/questionRandom";

export type MencongakOperation =
  | "perkalian"
  | "pembagian"
  | "kuadrat"
  | "faktorial"
  | "akar"
  | "persen"
  | "eksponen"
  | "aljabar"
  | "campuran";

export type MencongakBaseOperation = Exclude<MencongakOperation, "campuran">;
export type MencongakLevel = "dasar" | "menengah" | "lanjut";
export type MencongakMode = "belajar" | "latihan" | "sprint";
export type MencongakMasteryTier = "baru" | "paham" | "cepat" | "refleks";

export type MencongakCardVariant =
  | "c-wine"
  | "c-navy"
  | "c-plum"
  | "c-amber"
  | "c-red"
  | "c-emerald"
  | "c-pearl";

export interface MencongakOperationMeta {
  key: MencongakOperation;
  label: string;
  shortLabel: string;
  symbol: string;
  cardVariant: MencongakCardVariant;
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
  weakestOperation: MencongakBaseOperation | null;
  nextRecommendation: string;
  byOperation: Record<
    MencongakBaseOperation,
    { answered: number; correct: number; accuracyPct: number }
  >;
  mistakes: MencongakAnswerLog[];
}

export interface MencongakWeakItem {
  promptExpr: string;
  operation: MencongakBaseOperation;
  level: MencongakLevel;
  answer: number;
  trickTitle: string;
  trickSteps: string[];
  missCount: number;
  updatedAt: string;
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
export const MENCONGAK_WEAK_STORAGE_KEY = "karirfy_mencongak_weak_v1";

export const MENCONGAK_BASE_OPERATIONS: MencongakBaseOperation[] = [
  "perkalian",
  "pembagian",
  "kuadrat",
  "faktorial",
  "akar",
  "persen",
  "eksponen",
  "aljabar",
];

export const MENCONGAK_OPERATIONS: MencongakOperationMeta[] = [
  {
    key: "perkalian",
    label: "Perkalian",
    shortLabel: "Kali",
    symbol: "\u00d7",
    cardVariant: "c-wine",
    summary: "Dari tabel dasar hingga trik \u00d711, \u00d725, dan selisih kuadrat tanpa buram.",
  },
  {
    key: "pembagian",
    label: "Pembagian",
    shortLabel: "Bagi",
    symbol: "\u00f7",
    cardVariant: "c-navy",
    summary: "Bagi cepat bulat melalui scaling \u00d72/\u00d74 dan pemecahan kelipatan puluhan.",
  },
  {
    key: "kuadrat",
    label: "Kuadrat",
    shortLabel: "Pangkat 2",
    symbol: "n\u00b2",
    cardVariant: "c-plum",
    summary: "Jangkar 1-20, jurus akhiran 5 ([n(n+1)] lalu 25), dekat 50, dan dekat 100.",
  },
  {
    key: "faktorial",
    label: "Faktorial",
    shortLabel: "Faktorial",
    symbol: "n!",
    cardVariant: "c-amber",
    summary: "Paham nilai 0!-7! dan coret ekor pecahan permutasi serta kombinasi.",
  },
  {
    key: "akar",
    label: "Akar Pangkat",
    shortLabel: "Akar",
    symbol: "\u221a",
    cardVariant: "c-red",
    summary: "Pisah 2 digit + kunci ekor kuadrat serta ekor unik akar pangkat tiga.",
  },
  {
    key: "persen",
    label: "Persen & Pecahan",
    shortLabel: "Persen",
    symbol: "%",
    cardVariant: "c-emerald",
    summary: "Konversi cepat 12,5%, 37,5%, 68,75%, dan 33 1/3% menjadi pecahan bersih.",
  },
  {
    key: "eksponen",
    label: "Pangkat & Eksponen",
    shortLabel: "Eksponen",
    symbol: "a\u207f",
    cardVariant: "c-navy",
    summary: "Jangkar 2\u207f, 3\u207f, 5\u207f, hukum pangkat, hingga pangkat pecahan CAT.",
  },
  {
    key: "aljabar",
    label: "Aljabar Kilat",
    shortLabel: "Aljabar",
    symbol: "a\u00b2-b\u00b2",
    cardVariant: "c-wine",
    summary: "Faktor bersama distributif dan pemfaktoran selisih dua kuadrat dalam 3 detik.",
  },
  {
    key: "campuran",
    label: "Campuran CAT",
    shortLabel: "Campuran",
    symbol: "CAT",
    cardVariant: "c-pearl",
    summary: "Latih perpindahan konteks cepat lintas seluruh 8 operasi inti ujian.",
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
      formula: "a \u00d7 (10p + q) = (a \u00d7 10p) + (a \u00d7 q)",
      example: "24 \u00d7 7 = (20 \u00d7 7) + (4 \u00d7 7) = 140 + 28 = 168",
      tip: "Mulai hitung dari angka paling kiri (puluhan) dulu, baru tambahkan ekor satuannya.",
    },
    {
      title: "Jangkar Kelipatan 5, 15, 25, dan 125",
      formula: "n \u00d7 5 = (n \u00d7 10) \u00f7 2 | n \u00d7 25 = (n \u00f7 4) \u00d7 100 | n \u00d7 125 = (n \u00f7 8) \u00d7 1.000",
      example: "48 \u00d7 25 = (48 \u00f7 4) \u00d7 100 = 12 \u00d7 100 = 1.200",
      tip: "Pasangan emas 25 adalah 4 (= 100), pasangan emas 125 adalah 8 (= 1.000).",
    },
    {
      title: "Trik Kali 11 & Selisih Kuadrat",
      formula: "ab \u00d7 11 \u2192 a | (a+b) | b | (m - d)(m + d) = m^2 - d^2",
      example: "34 \u00d7 11 = 374 ; 29 \u00d7 31 = 30^2 - 1^2 = 899",
      tip: "Untuk \u00d711, sisipkan hasil jumlah dua digit di tengah (simpan 1 ke kiri jika >= 10).",
    },
  ],
  pembagian: [
    {
      title: "Baca sebagai Kebalikan Perkalian Bersih",
      formula: "A \u00f7 B = C \u2194 B \u00d7 C = A",
      example: "56 \u00f7 7 = 8 karena 7 \u00d7 8 = 56",
      tip: "Ubah pembagian di kepala menjadi tebakan: 'B kali berapa yang pas tepat sama dengan A?'",
    },
    {
      title: "Pecah Kelipatan Bulat Terdekat",
      formula: "(P + Q) \u00f7 B = (P \u00f7 B) + (Q \u00f7 B)",
      example: "216 \u00f7 6 = (180 \u00f7 6) + (36 \u00f7 6) = 30 + 6 = 36",
      tip: "Ambil kelipatan 10 \u00d7 pembagi terbesar terlebih dahulu agar sisanya kecil.",
    },
    {
      title: "Skala Balik (\u00f75, \u00f725, \u00f7125) & Bagi Bertahap",
      formula: "n \u00f7 5 = (n \u00d7 2) \u00f7 10 | n \u00f7 25 = (n \u00d7 4) \u00f7 100 | n \u00f7 12 = (n \u00f7 3) \u00f7 4",
      example: "325 \u00f7 25 = (325 \u00d7 4) \u00f7 100 = 1.300 \u00f7 100 = 13",
      tip: "Daripada membagi angka besar seperti 12 atau 18 sekaligus, pecah menjadi dua kali bagi kecil.",
    },
  ],
  kuadrat: [
    {
      title: "Jurus Akhiran 5 (Paling Cepat)",
      formula: "(n5)^2 \u2192 [n \u00d7 (n + 1)] lalu tempel 25",
      example: "35^2 \u2192 3 \u00d7 4 = 12, tempel 25 \u2192 1.225",
      tip: "Berlaku mutlak untuk semua bilangan berakhiran 5 dari 15^2 s.d. 95^2.",
    },
    {
      title: "Pola Dekat 50 (Jangkar 25)",
      formula: "(50 \u00b1 d)^2 \u2192 depan (25 \u00b1 d), belakang d^2 (2 digit)",
      example: "48^2 = (50 - 2)^2 \u2192 depan 25 - 2 = 23, belakang 2^2 = 04 \u2192 2.304",
      tip: "Pastikan bagian belakang d^2 selalu ditulis dua digit (misal 2^2 ditulis 04).",
    },
    {
      title: "Pola Dekat 100 & Aljabar (a \u00b1 b)^2",
      formula: "(100 - d)^2 \u2192 (100 - 2d) dan d^2 | (a \u00b1 b)^2 = a^2 \u00b1 2ab + b^2",
      example: "97^2 = (100 - 3)^2 \u2192 depan 94, belakang 09 \u2192 9.409",
      tip: "Untuk angka bebas seperti 32^2, hitung 30^2 + 2(30)(2) + 2^2 = 900 + 120 + 4 = 1.024.",
    },
  ],
  faktorial: [
    {
      title: "Rantai Kali Mundur & Aturan 0!",
      formula: "n! = n \u00d7 (n - 1) \u00d7 ... \u00d7 1 | 0! = 1 | 1! = 1",
      example: "5! = 5 \u00d7 4 \u00d7 3 \u00d7 2 \u00d7 1 = 120 ; 6! = 6 \u00d7 5! = 720",
      tip: "Hafalkan jangkar 3! = 6, 4! = 24, 5! = 120, 6! = 720, lalu kalikan satu langkah lagi.",
    },
    {
      title: "Coret Ekor Pembagian Faktorial",
      formula: "n! \u00f7 k! = n \u00d7 (n - 1) \u00d7 ... \u00d7 (k + 1)",
      example: "8! \u00f7 6! = (8 \u00d7 7 \u00d7 6!) \u00f7 6! = 8 \u00d7 7 = 56",
      tip: "Jangan pernah menghitung 8! = 40.320; langsung buka pembilang sampai bertemu penyebut lalu coret.",
    },
    {
      title: "Pola Kombinasi C(n, 2) & C(n, 3)",
      formula: "n! \u00f7 ((n - 2)! \u00d7 2!) = n \u00d7 (n - 1) \u00f7 2",
      example: "10! \u00f7 (8! \u00d7 2!) = (10 \u00d7 9) \u00f7 2 = 45",
      tip: "Bentuk ini sangat sering muncul pada soal peluang & pemilihan panitia TIU CPNS.",
    },
  ],
  akar: [
    {
      title: "Pisah 2 Digit + Kunci Ekor Akar Kuadrat",
      formula: "Ekor 1 \u2192 1 atau 9 | Ekor 4 \u2192 2 atau 8 | Ekor 5 \u2192 5 | Ekor 6 \u2192 4 atau 6 | Ekor 9 \u2192 3 atau 7 | Ekor 0 \u2192 0",
      example: "\u221a1.296 \u2192 12|96 \u2192 puluh 3 (3^2 = 9). Uji 3 \u00d7 4 = 12 \u2264 12 \u2192 pilih ekor besar (6) \u2192 36",
      tip: "Pisah 2 digit kanan. Bandingkan blok kiri dengan [puluh \u00d7 (puluh + 1)] untuk pilih ekor kecil (<) atau besar (\u2265).",
    },
    {
      title: "Kunci Ekor Unik Akar Pangkat Tiga",
      formula: "Ekor sama kecuali pasangan tukar 2 \u2194 8 dan 3 \u2194 7",
      example: "\u221b1.728 \u2192 pisah 3 digit (1|728) \u2192 1^3 \u2264 1 (puluh 1), ekor 8 \u2192 2 \u2192 12",
      tip: "Untuk akar pangkat 3, pisahkan 3 digit kanan; digit ekor 0, 1, 4, 5, 6, 9 tidak pernah berubah.",
    },
    {
      title: "Jangkar Wajib Kuadrat & Kubik Dasar",
      formula: "Hafalkan 1^2 s.d. 15^2 dan 2^3 s.d. 10^3 sebagai patokan blok kiri",
      example: "\u221a144 + \u221a81 = 12 + 9 = 21",
      tip: "Begitu hafal 11^2 = 121 s.d. 15^2 = 225 dan 1^3 s.d. 10^3, hampir semua soal akar CAT selesai di bawah 4 detik.",
    },
  ],
  persen: [
    {
      title: "Konversi Persen Perempat & Persepuluh",
      formula: "25% = 1/4 | 50% = 1/2 | 75% = 3/4 | 20% = 1/5 | 10% = 1/10",
      example: "75% \u00d7 64 = (64 \u00f7 4) \u00d7 3 = 16 \u00d7 3 = 48",
      tip: "Selalu bagi basisnya dengan penyebut terlebih dahulu sebelum dikali pembilang agar angkanya tetap kecil.",
    },
    {
      title: "Pecahan Emas Perdelapan (12,5% s.d. 87,5%)",
      formula: "12,5% = 1/8 | 37,5% = 3/8 | 62,5% = 5/8 | 87,5% = 7/8",
      example: "37,5% \u00d7 64 = (64 \u00f7 8) \u00d7 3 = 8 \u00d7 3 = 24",
      tip: "Setiap kenaikan 12,5% bertambah 1/8. Jika terlihat angka kelipatan 8, langsung ubah ke perdelapan.",
    },
    {
      title: "Persen Pecahan Campuran & Pernambelas CAT",
      formula: "33 1/3% = 1/3 | 66 2/3% = 2/3 | 16 2/3% = 1/6 | 68,75% = 11/16 | 14 2/7% = 1/7",
      example: "68,75% \u00d7 48 = (48 \u00f7 16) \u00d7 11 = 3 \u00d7 11 = 33",
      tip: "Jangan pernah menghitung 68,75 \u00d7 48 \u00f7 100! Hafalkan 6,25% = 1/16 dan kelipatannya.",
    },
  ],
  eksponen: [
    {
      title: "Jangkar Basis Pangkat 2, 3, dan 5",
      formula: "2^5 = 32 | 2^6 = 64 | 2^10 = 1.024 | 3^4 = 81 | 5^3 = 125",
      example: "2^8 = 256 ; 3^5 = 243 ; 5^4 = 625",
      tip: "Menguasai perpangkatan 2 sampai 2^10 mempercepat soal deret, eksponen, dan estimasi numerik.",
    },
    {
      title: "Hukum Pangkat (Tambah, Kurang, Samakan Basis)",
      formula: "a^m \u00d7 a^n = a^(m+n) | a^m \u00f7 a^n = a^(m-n) | (a^m)^n = a^(m \u00d7 n)",
      example: "2^5 \u00d7 2^3 \u00f7 2^4 = 2^(5 + 3 - 4) = 2^4 = 16",
      tip: "Jika basis berbeda (misal 9^3 \u00f7 3^4), ubah ke basis terkecil (3^2)^3 \u00f7 3^4 = 3^2 = 9.",
    },
    {
      title: "Pangkat Pecahan a^(p/q) ala CAT",
      formula: "a^(p/q) = (\u221aa berpangkat q)^p (ambil akar q dulu lalu pangkatkan p)",
      example: "27^(2/3) \u2192 \u221b27 = 3, lalu 3^2 = 9",
      tip: "Selalu ambil akarnya dulu agar bilangan menjadi kecil, baru dipangkatkan pembilang p.",
    },
  ],
  aljabar: [
    {
      title: "Tarik Faktor Bersama (Distributif)",
      formula: "(k \u00d7 a) \u00b1 (k \u00d7 b) = k \u00d7 (a \u00b1 b)",
      example: "17 \u00d7 64 + 17 \u00d7 36 = 17 \u00d7 (64 + 36) = 17 \u00d7 100 = 1.700",
      tip: "Jangan mengalikan satu per satu! Cari angka yang muncul dua kali lalu keluarkan sebagai pengali.",
    },
    {
      title: "Selisih Dua Kuadrat Sekejap",
      formula: "a^2 - b^2 = (a + b) \u00d7 (a - b)",
      example: "23^2 - 17^2 = (23 + 17) \u00d7 (23 - 17) = 40 \u00d7 6 = 240",
      tip: "Begitu melihat pola dua kuadrat dikurangi, langsung ubah menjadi (jumlah) \u00d7 (selisih).",
    },
    {
      title: "Coret Pecahan & Identitas 4ab",
      formula: "(a^2 - b^2) \u00f7 (a - b) = a + b | (a + b)^2 - (a - b)^2 = 4 \u00d7 a \u00d7 b",
      example: "(68^2 - 32^2) \u00f7 36 = 68 + 32 = 100",
      tip: "Lihat penyebut pembaginya: jika sama dengan (a - b), jawabannya otomatis a + b!",
    },
  ],
  campuran: [
    {
      title: "Pindai Jenis Operasi dalam 1 Detik",
      formula: "Persen \u2192 pecahan | Eksponen \u2192 akar/pangkat | a^2 - b^2 \u2192 (a+b)(a-b) | Akar \u2192 pisah 2/3 digit",
      example: "Kombinasi lintas 8 topik melatih otak tidak kaku saat menghadapi soal TIU acak",
      tip: "Aktifkan mode Sprint 60 detik hanya jika akurasi Mode Belajar di tiap topik sudah >= 85%.",
    },
    {
      title: "Amankan Akurasi Sebelum Kejar Tempo",
      formula: "Target Refleks CAT: Akurasi >= 92% dengan rata-rata \u2264 5 detik/soal",
      example: "Salah tebak hanya membuang tempo; pahami pola dasar sekali lalu ulangi cepat",
      tip: "Gunakan tombol Trik (H) di Mode Belajar atau Cek Refleks Awal untuk mendeteksi operasi terlemah.",
    },
  ],
};

export const MENCONGAK_ANCHOR_TABLES = {
  squares1to20: Array.from({ length: 20 }, (_, idx) => {
    const n = idx + 1;
    return { n, val: n * n };
  }),
  cubes1to10: Array.from({ length: 10 }, (_, idx) => {
    const n = idx + 1;
    return { n, val: n * n * n };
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
  powersQuick: [
    { expr: "2^2", val: 4 },
    { expr: "2^3", val: 8 },
    { expr: "2^4", val: 16 },
    { expr: "2^5", val: 32 },
    { expr: "2^6", val: 64 },
    { expr: "2^7", val: 128 },
    { expr: "2^8", val: 256 },
    { expr: "2^9", val: 512 },
    { expr: "2^10", val: 1024 },
    { expr: "3^2", val: 9 },
    { expr: "3^3", val: 27 },
    { expr: "3^4", val: 81 },
    { expr: "3^5", val: 243 },
    { expr: "5^2", val: 25 },
    { expr: "5^3", val: 125 },
    { expr: "5^4", val: 625 },
  ],
  specialFractions: [
    { frac: "1/2", pct: "50%" },
    { frac: "1/3", pct: "33 1/3%" },
    { frac: "2/3", pct: "66 2/3%" },
    { frac: "1/4", pct: "25%" },
    { frac: "3/4", pct: "75%" },
    { frac: "1/5", pct: "20%" },
    { frac: "2/5", pct: "40%" },
    { frac: "3/5", pct: "60%" },
    { frac: "4/5", pct: "80%" },
    { frac: "1/6", pct: "16 2/3%" },
    { frac: "5/6", pct: "83 1/3%" },
    { frac: "1/7", pct: "14 2/7%" },
    { frac: "1/8", pct: "12,5%" },
    { frac: "3/8", pct: "37,5%" },
    { frac: "5/8", pct: "62,5%" },
    { frac: "7/8", pct: "87,5%" },
    { frac: "1/16", pct: "6,25%" },
    { frac: "3/16", pct: "18,75%" },
    { frac: "11/16", pct: "68,75%" },
    { frac: "3/20", pct: "15%" },
  ],
  squareRootEndings: [
    { lastDigit: "0", candidates: "0", note: "Akhiran 00 -> 0" },
    { lastDigit: "1", candidates: "1 atau 9", note: "1^2 = 1, 9^2 = 81" },
    { lastDigit: "4", candidates: "2 atau 8", note: "2^2 = 4, 8^2 = 64" },
    { lastDigit: "5", candidates: "5", note: "Akhiran 25 -> 5" },
    { lastDigit: "6", candidates: "4 atau 6", note: "4^2 = 16, 6^2 = 36" },
    { lastDigit: "9", candidates: "3 atau 7", note: "3^2 = 9, 7^2 = 49" },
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
    const n = pickFrom(rng, [16, 17, 18, 19, 21, 22, 23, 24, 26, 27, 28, 29] as const);
    const answer = n * n;
    const base = 20;
    const absD = Math.abs(n - base);
    const opSign = n > base ? "+" : "-";
    const midTerm = 2 * base * absD;
    const sqTail = absD * absD;
    return {
      id,
      operation: "kuadrat",
      level,
      promptExpr: `${n}^2`,
      answer,
      trickTitle: "Identitas (a \u00b1 b)^2 dari Basis 20",
      trickSteps: [
        `Uraikan ${n}^2 = (${base} ${opSign} ${absD})^2 = ${base}^2 ${opSign} 2(${base})(${absD}) + ${absD}^2.`,
        `= 400 ${opSign} ${midTerm} + ${sqTail} = ${formatIdNumber(answer)}.`,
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
          `Pola mundur: 2! = 3! \u00f7 3 = 2, 1! = 2! \u00f7 2 = 1, sehingga 0! = 1! \u00f7 1 = 1.`,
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
  const cmpWord =
    left >= threshold
      ? `>= ${threshold} (pilih besar)`
      : `< ${threshold} (pilih kecil)`;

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
      `Hitung masing-masing akar: \u221a${a * a} = ${a} dan \u221a${b * b} = ${b}.`,
      `Operasikan: ${a} ${isAdd ? "+" : "-"} ${b} = ${answer}.`,
    ],
  };
}

const PERSEN_DASAR = [
  { label: "10%", num: 1, den: 10 },
  { label: "20%", num: 1, den: 5 },
  { label: "25%", num: 1, den: 4 },
  { label: "50%", num: 1, den: 2 },
  { label: "75%", num: 3, den: 4 },
] as const;

const PERSEN_MENENGAH = [
  { label: "12,5%", num: 1, den: 8 },
  { label: "37,5%", num: 3, den: 8 },
  { label: "62,5%", num: 5, den: 8 },
  { label: "87,5%", num: 7, den: 8 },
  { label: "15%", num: 3, den: 20 },
  { label: "30%", num: 3, den: 10 },
  { label: "40%", num: 2, den: 5 },
  { label: "60%", num: 3, den: 5 },
  { label: "80%", num: 4, den: 5 },
  { label: "120%", num: 6, den: 5 },
] as const;

const PERSEN_LANJUT = [
  { label: "33 1/3%", num: 1, den: 3 },
  { label: "66 2/3%", num: 2, den: 3 },
  { label: "16 2/3%", num: 1, den: 6 },
  { label: "83 1/3%", num: 5, den: 6 },
  { label: "6,25%", num: 1, den: 16 },
  { label: "18,75%", num: 3, den: 16 },
  { label: "68,75%", num: 11, den: 16 },
  { label: "14 2/7%", num: 1, den: 7 },
] as const;

function buildPersenItem(
  level: MencongakLevel,
  rng: () => number,
  id: string,
): MencongakItem {
  const pool: ReadonlyArray<{ label: string; num: number; den: number }> =
    level === "dasar"
      ? PERSEN_DASAR
      : level === "menengah"
        ? PERSEN_MENENGAH
        : PERSEN_LANJUT;
  const pct = pickFrom(rng, pool);
  const maxMult = level === "dasar" ? 24 : level === "menengah" ? 16 : 12;
  const k = randInt(rng, 2, maxMult);
  const base = k * pct.den;
  const answer = k * pct.num;
  return {
    id,
    operation: "persen",
    level,
    promptExpr: `${pct.label} \u00d7 ${formatIdNumber(base)}`,
    answer,
    trickTitle: `Konversi Persen Istimewa (${pct.label} = ${pct.num}/${pct.den})`,
    trickSteps: [
      `Ubah ${pct.label} ke pecahan istimewa: ${pct.num}/${pct.den}.`,
      `Bagi basisnya dulu: (${formatIdNumber(base)} \u00f7 ${pct.den}) \u00d7 ${pct.num} = ${k} \u00d7 ${pct.num} = ${formatIdNumber(answer)}.`,
    ],
  };
}

const EKSPONEN_DASAR = [
  { b: 2, e: 3, ans: 8 },
  { b: 2, e: 4, ans: 16 },
  { b: 2, e: 5, ans: 32 },
  { b: 2, e: 6, ans: 64 },
  { b: 2, e: 7, ans: 128 },
  { b: 2, e: 8, ans: 256 },
  { b: 2, e: 9, ans: 512 },
  { b: 2, e: 10, ans: 1024 },
  { b: 3, e: 2, ans: 9 },
  { b: 3, e: 3, ans: 27 },
  { b: 3, e: 4, ans: 81 },
  { b: 3, e: 5, ans: 243 },
  { b: 5, e: 2, ans: 25 },
  { b: 5, e: 3, ans: 125 },
  { b: 5, e: 4, ans: 625 },
  { b: 4, e: 3, ans: 64 },
  { b: 6, e: 3, ans: 216 },
  { b: 7, e: 3, ans: 343 },
  { b: 8, e: 3, ans: 512 },
  { b: 9, e: 3, ans: 729 },
] as const;

const EKSPONEN_POWER_OF_POWER = [
  { b: 2, p1: 2, p2: 3 },
  { b: 2, p1: 3, p2: 2 },
  { b: 2, p1: 2, p2: 4 },
  { b: 2, p1: 4, p2: 2 },
  { b: 3, p1: 2, p2: 2 },
  { b: 5, p1: 2, p2: 2 },
  { b: 2, p1: 3, p2: 3 },
] as const;

const EKSPONEN_SAME_BASE = [
  { expr: "9^2 \u00f7 3^2", ans: 9, step: "Ubah 9 = 3^2 sehingga (3^2)^2 \u00f7 3^2 = 3^4 \u00f7 3^2 = 3^2 = 9." },
  { expr: "9^3 \u00f7 3^4", ans: 9, step: "Ubah 9^3 = 3^6, lalu 3^6 \u00f7 3^4 = 3^2 = 9." },
  { expr: "4^3 \u00f7 2^4", ans: 4, step: "Ubah 4^3 = 2^6, lalu 2^6 \u00f7 2^4 = 2^2 = 4." },
  { expr: "8^2 \u00f7 2^3", ans: 8, step: "Ubah 8^2 = (2^3)^2 = 2^6, lalu 2^6 \u00f7 2^3 = 2^3 = 8." },
  { expr: "16^2 \u00f7 4^2", ans: 16, step: "Ubah 16^2 = 4^4, lalu 4^4 \u00f7 4^2 = 4^2 = 16." },
  { expr: "25^2 \u00f7 5^2", ans: 25, step: "Ubah 25^2 = 5^4, lalu 5^4 \u00f7 5^2 = 5^2 = 25." },
  { expr: "27^2 \u00f7 9^2", ans: 9, step: "Ubah ke basis 3: 3^6 \u00f7 3^4 = 3^2 = 9." },
] as const;

const EKSPONEN_FRAC = [
  { base: 8, p: 2, q: 3, root: 2, ans: 4 },
  { base: 27, p: 2, q: 3, root: 3, ans: 9 },
  { base: 64, p: 2, q: 3, root: 4, ans: 16 },
  { base: 125, p: 2, q: 3, root: 5, ans: 25 },
  { base: 216, p: 2, q: 3, root: 6, ans: 36 },
  { base: 16, p: 3, q: 4, root: 2, ans: 8 },
  { base: 81, p: 3, q: 4, root: 3, ans: 27 },
  { base: 256, p: 3, q: 4, root: 4, ans: 64 },
  { base: 32, p: 2, q: 5, root: 2, ans: 4 },
  { base: 32, p: 3, q: 5, root: 2, ans: 8 },
  { base: 32, p: 4, q: 5, root: 2, ans: 16 },
  { base: 64, p: 5, q: 6, root: 2, ans: 32 },
  { base: 4, p: 5, q: 2, root: 2, ans: 32 },
  { base: 9, p: 3, q: 2, root: 3, ans: 27 },
  { base: 16, p: 3, q: 2, root: 4, ans: 64 },
  { base: 25, p: 3, q: 2, root: 5, ans: 125 },
  { base: 36, p: 3, q: 2, root: 6, ans: 216 },
  { base: 100, p: 3, q: 2, root: 10, ans: 1000 },
] as const;

function buildEksponenItem(
  level: MencongakLevel,
  rng: () => number,
  id: string,
): MencongakItem {
  if (level === "dasar") {
    const pick = pickFrom(rng, EKSPONEN_DASAR);
    const prevExp = pick.e - 1;
    const prevVal = pick.b ** prevExp;
    return {
      id,
      operation: "eksponen",
      level,
      promptExpr: `${pick.b}^${pick.e}`,
      answer: pick.ans,
      trickTitle: `Jangkar Perpangkatan Basis ${pick.b}`,
      trickSteps: [
        `${pick.b}^${pick.e} = ${pick.b} \u00d7 ${pick.b}^${prevExp}.`,
        `Dari jangkar ${pick.b}^${prevExp} = ${formatIdNumber(prevVal)}, kalikan ${pick.b} \u2192 ${formatIdNumber(pick.ans)}.`,
      ],
    };
  }

  if (level === "menengah") {
    const pattern = randInt(rng, 0, 3);
    if (pattern === 0) {
      const net = randInt(rng, 2, 8);
      const c = randInt(rng, 1, 4);
      const sum = net + c;
      const a = Math.ceil(sum / 2);
      const b = sum - a;
      const ans = 2 ** net;
      return {
        id,
        operation: "eksponen",
        level,
        promptExpr: `2^${a} \u00d7 2^${b} \u00f7 2^${c}`,
        answer: ans,
        trickTitle: "Hukum Pangkat Kali-Tambah & Bagi-Kurang",
        trickSteps: [
          `Satukan eksponen basis 2: ${a} + ${b} - ${c} = ${net}.`,
          `Hitung 2^${net} = ${formatIdNumber(ans)}.`,
        ],
      };
    }
    if (pattern === 1) {
      const base = pickFrom(rng, [3, 4, 5] as const);
      const diff = randInt(rng, 2, base === 3 ? 4 : 3);
      const b = randInt(rng, 1, 3);
      const a = b + diff;
      const ans = base ** diff;
      return {
        id,
        operation: "eksponen",
        level,
        promptExpr: `${base}^${a} \u00f7 ${base}^${b}`,
        answer: ans,
        trickTitle: "Pembagian Pangkat Basis Sama",
        trickSteps: [
          `Kurangkan eksponen: ${base}^(${a} - ${b}) = ${base}^${diff}.`,
          `Hitung ${base}^${diff} = ${formatIdNumber(ans)}.`,
        ],
      };
    }
    if (pattern === 2) {
      const row = pickFrom(rng, EKSPONEN_POWER_OF_POWER);
      const e = row.p1 * row.p2;
      const ans = row.b ** e;
      return {
        id,
        operation: "eksponen",
        level,
        promptExpr: `(${row.b}^${row.p1})^${row.p2}`,
        answer: ans,
        trickTitle: "Pangkat Dipangkatkan (Kalikan Eksponen)",
        trickSteps: [
          `Kalikan kedua eksponen: ${row.p1} \u00d7 ${row.p2} = ${e}.`,
          `Evaluasi ${row.b}^${e} = ${formatIdNumber(ans)}.`,
        ],
      };
    }
    const conv = pickFrom(rng, EKSPONEN_SAME_BASE);
    return {
      id,
      operation: "eksponen",
      level,
      promptExpr: conv.expr,
      answer: conv.ans,
      trickTitle: "Samakan Basis Terkecil Dahulu",
      trickSteps: [
        conv.step,
        `Hasil akhirnya tetap bulat bersih = ${conv.ans}.`,
      ],
    };
  }

  const f = pickFrom(rng, EKSPONEN_FRAC);
  const rootWord = f.q === 2 ? `\u221a${f.base}` : f.q === 3 ? `\u221b${f.base}` : `akar ke-${f.q} dari ${f.base}`;
  return {
    id,
    operation: "eksponen",
    level,
    promptExpr: `${f.base}^(${f.p}/${f.q})`,
    answer: f.ans,
    trickTitle: "Pangkat Pecahan (Akar Dulu Baru Pangkat)",
    trickSteps: [
      `Ambil penyebut q = ${f.q}: ${rootWord} = ${f.root} (karena ${f.root}^${f.q} = ${f.base}).`,
      `Pangkatkan pembilang p = ${f.p}: ${f.root}^${f.p} = ${formatIdNumber(f.ans)}.`,
    ],
  };
}

function buildAljabarItem(
  level: MencongakLevel,
  rng: () => number,
  id: string,
): MencongakItem {
  if (level === "dasar") {
    const isPlus = rng() < 0.6;
    const k = randInt(rng, 4, 24);
    if (isPlus) {
      const targetSum = pickFrom(rng, [10, 20, 50, 100] as const);
      const a = randInt(rng, 3, targetSum - 3);
      const b = targetSum - a;
      const ans = k * targetSum;
      return {
        id,
        operation: "aljabar",
        level,
        promptExpr: `${k} \u00d7 ${a} + ${k} \u00d7 ${b}`,
        answer: ans,
        trickTitle: "Faktor Bersama Distributif (Jumlah)",
        trickSteps: [
          `Keluarkan faktor bersama ${k}: ${k} \u00d7 (${a} + ${b}) = ${k} \u00d7 ${targetSum}.`,
          `Kalikan cepat: ${k} \u00d7 ${targetSum} = ${formatIdNumber(ans)}.`,
        ],
      };
    }
    const targetDiff = pickFrom(rng, [10, 20, 50] as const);
    const b = randInt(rng, 3, 25);
    const a = b + targetDiff;
    const ans = k * targetDiff;
    return {
      id,
      operation: "aljabar",
      level,
      promptExpr: `${k} \u00d7 ${a} - ${k} \u00d7 ${b}`,
      answer: ans,
      trickTitle: "Faktor Bersama Distributif (Selisih)",
      trickSteps: [
        `Keluarkan faktor bersama ${k}: ${k} \u00d7 (${a} - ${b}) = ${k} \u00d7 ${targetDiff}.`,
        `Kalikan cepat: ${k} \u00d7 ${targetDiff} = ${formatIdNumber(ans)}.`,
      ],
    };
  }

  if (level === "menengah") {
    const sum = pickFrom(rng, [20, 30, 40, 50, 60, 80, 100] as const);
    const diff = pickFrom(rng, [2, 4, 6, 8, 10] as const);
    const a = (sum + diff) / 2;
    const b = (sum - diff) / 2;
    const ans = sum * diff;
    return {
      id,
      operation: "aljabar",
      level,
      promptExpr: `${a}^2 - ${b}^2`,
      answer: ans,
      trickTitle: "Selisih Dua Kuadrat a^2 - b^2 = (a + b)(a - b)",
      trickSteps: [
        `Jumlahkan & kurangkan: (${a} + ${b}) \u00d7 (${a} - ${b}) = ${sum} \u00d7 ${diff}.`,
        `Kalikan cepat: ${sum} \u00d7 ${diff} = ${formatIdNumber(ans)}.`,
      ],
    };
  }

  const pattern = randInt(rng, 0, 2);
  if (pattern === 0) {
    const a = randInt(rng, 18, 85);
    const b = randInt(rng, 7, a - 4);
    const diff = a - b;
    const ans = a + b;
    return {
      id,
      operation: "aljabar",
      level,
      promptExpr: `(${a}^2 - ${b}^2) \u00f7 ${diff}`,
      answer: ans,
      trickTitle: "Coret Faktor Selisih (a - b)",
      trickSteps: [
        `Faktorkan pembilang: (${a} + ${b})(${a} - ${b}) \u00f7 ${diff}.`,
        `Coret (${a} - ${b}) = ${diff} di atas dan bawah \u2192 tersisa ${a} + ${b} = ${ans}.`,
      ],
    };
  }
  if (pattern === 1) {
    const a = randInt(rng, 22, 85);
    const b = randInt(rng, 6, a - 5);
    const sum = a + b;
    const ans = a - b;
    return {
      id,
      operation: "aljabar",
      level,
      promptExpr: `(${a}^2 - ${b}^2) \u00f7 ${sum}`,
      answer: ans,
      trickTitle: "Coret Faktor Jumlah (a + b)",
      trickSteps: [
        `Faktorkan pembilang: (${a} + ${b})(${a} - ${b}) \u00f7 ${sum}.`,
        `Coret (${a} + ${b}) = ${sum} di atas dan bawah \u2192 tersisa ${a} - ${b} = ${ans}.`,
      ],
    };
  }
  const a = randInt(rng, 6, 25);
  const b = randInt(rng, 2, Math.min(9, a - 1));
  const ans = 4 * a * b;
  return {
    id,
    operation: "aljabar",
    level,
    promptExpr: `(${a} + ${b})^2 - (${a} - ${b})^2`,
    answer: ans,
    trickTitle: "Identitas (a + b)^2 - (a - b)^2 = 4ab",
    trickSteps: [
      `Jangan kuadratkan satu per satu! Gunakan rumus cepat 4 \u00d7 a \u00d7 b.`,
      `Hitung 4 \u00d7 ${a} \u00d7 ${b} = ${4 * a} \u00d7 ${b} = ${formatIdNumber(ans)}.`,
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
    case "persen":
      return buildPersenItem(level, rng, id);
    case "eksponen":
      return buildEksponenItem(level, rng, id);
    case "aljabar":
      return buildAljabarItem(level, rng, id);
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

export function generateDiagnosticBatch(seed: string): MencongakItem[] {
  const rng = createQuestionRandom(hashQuestionSeed(seed));
  const items: MencongakItem[] = [];
  const seen = new Set<string>();
  const rounds: Array<{ level: MencongakLevel; idxOffset: number }> = [
    { level: "dasar", idxOffset: 0 },
    { level: "menengah", idxOffset: MENCONGAK_BASE_OPERATIONS.length },
  ];

  for (const round of rounds) {
    for (let i = 0; i < MENCONGAK_BASE_OPERATIONS.length; i += 1) {
      const op = MENCONGAK_BASE_OPERATIONS[i];
      const itemId = `mc-diag-${round.level}-${op}-${round.idxOffset + i + 1}`;
      let candidate = generateSingleBaseItem(op, round.level, rng, itemId);
      for (let retry = 0; retry < 20 && seen.has(candidate.promptExpr); retry += 1) {
        candidate = generateSingleBaseItem(op, round.level, rng, itemId);
      }
      seen.add(candidate.promptExpr);
      items.push(candidate);
    }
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

  const byOperation: Record<
    MencongakBaseOperation,
    { answered: number; correct: number; accuracyPct: number; totalTimeMs: number }
  > = {
    perkalian: { answered: 0, correct: 0, accuracyPct: 0, totalTimeMs: 0 },
    pembagian: { answered: 0, correct: 0, accuracyPct: 0, totalTimeMs: 0 },
    kuadrat: { answered: 0, correct: 0, accuracyPct: 0, totalTimeMs: 0 },
    faktorial: { answered: 0, correct: 0, accuracyPct: 0, totalTimeMs: 0 },
    akar: { answered: 0, correct: 0, accuracyPct: 0, totalTimeMs: 0 },
    persen: { answered: 0, correct: 0, accuracyPct: 0, totalTimeMs: 0 },
    eksponen: { answered: 0, correct: 0, accuracyPct: 0, totalTimeMs: 0 },
    aljabar: { answered: 0, correct: 0, accuracyPct: 0, totalTimeMs: 0 },
  };
  for (const l of logs) {
    const bucket = byOperation[l.item.operation];
    bucket.answered += 1;
    bucket.totalTimeMs += l.timeMs;
    if (l.correct) bucket.correct += 1;
  }
  const cleanByOperation = {} as Record<
    MencongakBaseOperation,
    { answered: number; correct: number; accuracyPct: number }
  >;
  for (const op of MENCONGAK_BASE_OPERATIONS) {
    const b = byOperation[op];
    const pct = b.answered > 0 ? Math.round((b.correct * 100) / b.answered) : 0;
    b.accuracyPct = pct;
    cleanByOperation[op] = { answered: b.answered, correct: b.correct, accuracyPct: pct };
  }

  const answeredOps = MENCONGAK_BASE_OPERATIONS.filter((op) => byOperation[op].answered > 0);
  let weakestOperation: MencongakBaseOperation | null = null;
  if (answeredOps.length >= 2) {
    weakestOperation = [...answeredOps].sort((a, b) => {
      const accDiff = byOperation[a].accuracyPct - byOperation[b].accuracyPct;
      if (accDiff !== 0) return accDiff;
      const avgA = byOperation[a].totalTimeMs / byOperation[a].answered;
      const avgB = byOperation[b].totalTimeMs / byOperation[b].answered;
      return avgB - avgA;
    })[0];
  } else if (answeredOps.length === 1 && byOperation[answeredOps[0]].accuracyPct < 80) {
    weakestOperation = answeredOps[0];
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
    weakestOperation,
    nextRecommendation,
    byOperation: cleanByOperation,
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

export function loadMencongakWeakItems(): MencongakWeakItem[] {
  if (typeof window === "undefined" || !window.localStorage) return [];
  try {
    const raw = window.localStorage.getItem(MENCONGAK_WEAK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as MencongakWeakItem[]) : [];
  } catch {
    return [];
  }
}

function saveMencongakWeakItems(items: MencongakWeakItem[]): void {
  if (typeof window === "undefined" || !window.localStorage) return;
  try {
    window.localStorage.setItem(MENCONGAK_WEAK_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}

export function recordMencongakMistakes(mistakes: MencongakAnswerLog[]): MencongakWeakItem[] {
  const existing = loadMencongakWeakItems();
  if (mistakes.length === 0) return existing;

  const map = new Map<string, MencongakWeakItem>();
  for (const item of existing) {
    map.set(item.promptExpr, item);
  }
  const now = new Date().toISOString();
  for (const log of mistakes) {
    const prev = map.get(log.item.promptExpr);
    map.set(log.item.promptExpr, {
      promptExpr: log.item.promptExpr,
      operation: log.item.operation,
      level: log.item.level,
      answer: log.item.answer,
      trickTitle: log.item.trickTitle,
      trickSteps: log.item.trickSteps,
      missCount: (prev?.missCount ?? 0) + 1,
      updatedAt: now,
    });
  }

  const next = Array.from(map.values())
    .sort((a, b) => b.missCount - a.missCount || b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 24);
  saveMencongakWeakItems(next);
  return next;
}

export function resolveMencongakWeakItem(promptExpr: string): MencongakWeakItem[] {
  const next = loadMencongakWeakItems().filter((x) => x.promptExpr !== promptExpr);
  saveMencongakWeakItems(next);
  return next;
}

export function weakItemToMencongakItem(entry: MencongakWeakItem, idx: number): MencongakItem {
  return {
    id: `mc-weak-${idx + 1}-${hashQuestionSeed(entry.promptExpr)}`,
    operation: entry.operation,
    level: entry.level,
    promptExpr: entry.promptExpr,
    answer: entry.answer,
    trickTitle: entry.trickTitle,
    trickSteps: entry.trickSteps,
  };
}
