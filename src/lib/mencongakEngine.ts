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

export interface MencongakWorkedStep {
  title: string;
  detail: string;
  highlight?: string;
}

export type MencongakVisualSpec =
  | {
      kind: "digit-split";
      source: string;
      caption: string;
      blocks: Array<{ value: string; label: string; tone?: "primary" | "accent" | "muted" }>;
      result: string;
    }
  | {
      kind: "flow-steps";
      caption: string;
      nodes: Array<{ expr: string; label: string; tone?: "primary" | "accent" | "muted" }>;
    }
  | {
      kind: "cancel-fraction";
      caption: string;
      numeratorKeep: string;
      cancelToken: string;
      denominatorKeep?: string;
      result: string;
    }
  | {
      kind: "ending-why";
      caption: string;
      pairs: Array<{ ending: string; candidates: string; proof: string }>;
    };

export interface MencongakCheatRule {
  title: string;
  formula: string;
  example: string;
  tip: string;
  whyItWorks: string;
  exampleProblem: string;
  exampleAnswer: string;
  visual: MencongakVisualSpec;
  steps: MencongakWorkedStep[];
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
      title: "Pecah Puluhan & Satuan (Distributif Kiri-ke-Kanan)",
      formula: "a \u00d7 (10p + q) = (a \u00d7 10p) + (a \u00d7 q)",
      example: "24 \u00d7 7 = (20 \u00d7 7) + (4 \u00d7 7) = 140 + 28 = 168",
      tip: "Hitung bagian puluhan lebih dulu agar angka utamanya langsung terkunci di kepala.",
      whyItWorks: "Setiap bilangan dua digit terdiri dari puluhan utuh dan satuan. Mengalikan keduanya secara terpisah memberi hasil sama persis tanpa perlu mengingat angka simpanan.",
      exampleProblem: "24 \u00d7 7",
      exampleAnswer: "168",
      visual: {
        kind: "flow-steps",
        caption: "Pecah bilangan besar menjadi puluhan + satuan",
        nodes: [
          { expr: "24 = 20 + 4", label: "Uraikan", tone: "muted" },
          { expr: "20 \u00d7 7 = 140", label: "Puluhan", tone: "primary" },
          { expr: "4 \u00d7 7 = 28", label: "Satuan", tone: "accent" },
          { expr: "140 + 28 = 168", label: "Gabungkan", tone: "primary" },
        ],
      },
      steps: [
        {
          title: "Uraikan angka yang paling mudah dipecah",
          detail: "Pecah 24 menjadi puluhan utuh (20) ditambah sisa satuannya (4).",
          highlight: "24 = 20 + 4",
        },
        {
          title: "Kalikan bagian puluhan terlebih dahulu",
          detail: "Kalikan 20 \u00d7 7 = 140 (cukup hitung 2 \u00d7 7 = 14 lalu tempel satu nol).",
          highlight: "20 \u00d7 7 = 140",
        },
        {
          title: "Kalikan satuan lalu jumlahkan keduanya",
          detail: "Hitung sisa 4 \u00d7 7 = 28, kemudian gabungkan: 140 + 28 = 168.",
          highlight: "140 + 28 = 168",
        },
      ],
    },
    {
      title: "Pasangan Emas 5, 25, dan 125 (Skala Basis 10/100/1.000)",
      formula: "n \u00d7 5 = (n \u00f7 2) \u00d7 10 | n \u00d7 25 = (n \u00f7 4) \u00d7 100 | n \u00d7 125 = (n \u00f7 8) \u00d7 1.000",
      example: "48 \u00d7 25 = (48 \u00f7 4) \u00d7 100 = 12 \u00d7 100 = 1.200",
      tip: "Asal angka pembagi: 5 = 10 \u00f7 2, 25 = 100 \u00f7 4, dan 125 = 1.000 \u00f7 8.",
      whyItWorks: "Mengalikan dengan 10, 100, atau 1.000 jauh lebih cepat daripada mengali 5, 25, atau 125 secara langsung.",
      exampleProblem: "48 \u00d7 25",
      exampleAnswer: "1.200",
      visual: {
        kind: "flow-steps",
        caption: "Ubah \u00d7 25 menjadi (\u00f7 4) lalu tempel 00",
        nodes: [
          { expr: "25 = 100 \u00f7 4", label: "Konversi", tone: "muted" },
          { expr: "48 \u00f7 4 = 12", label: "Bagi 4", tone: "primary" },
          { expr: "12 \u00d7 100 = 1.200", label: "Tempel 00", tone: "accent" },
        ],
      },
      steps: [
        {
          title: "Kenali asal angka 4",
          detail: "Karena 100 \u00f7 4 = 25, mengalikan dengan 25 sama nilainya dengan membagi 4 lalu mengali 100.",
          highlight: "25 = 100 \u00f7 4",
        },
        {
          title: "Bagi bilangan depan dengan 4 lebih dulu",
          detail: "Hitung 48 \u00f7 4 = 12 agar angkanya langsung mengecil.",
          highlight: "48 \u00f7 4 = 12",
        },
        {
          title: "Kalikan 100 (tempel dua nol)",
          detail: "Tambahkan dua nol di belakang 12 menjadi 1.200. Pola yang sama berlaku untuk \u00d7125 (\u00f7 8 lalu tempel tiga nol).",
          highlight: "1.200",
        },
      ],
    },
    {
      title: "Trik Kali 11 (Sisip Jumlah) & Selisih Kuadrat",
      formula: "ab \u00d7 11 \u2192 a | (a + b) | b | (m - d)(m + d) = m^2 - d^2",
      example: "34 \u00d7 11 = 374 ; 29 \u00d7 31 = 30^2 - 1^2 = 899",
      tip: "Jika hasil jumlah dua digit >= 10 (misal 67 \u00d7 11: 6 + 7 = 13), tulis 3 di tengah dan tambahkan simpanan 1 ke digit paling kiri menjadi 737.",
      whyItWorks: "Mengali 11 sama dengan menjumlahkan 10 \u00d7 ab dengan 1 \u00d7 ab (geser satu posisi kiri lalu tambah), sehingga digit depan dan belakang tumpang tindih di tengah.",
      exampleProblem: "34 \u00d7 11",
      exampleAnswer: "374",
      visual: {
        kind: "digit-split",
        source: "34 \u00d7 11",
        caption: "Sisipkan hasil (3 + 4) di antara digit luar 3 dan 4",
        blocks: [
          { value: "3", label: "Digit awal", tone: "muted" },
          { value: "3 + 4 = 7", label: "Digit tengah", tone: "accent" },
          { value: "4", label: "Digit akhir", tone: "muted" },
        ],
        result: "374",
      },
      steps: [
        {
          title: "Salin posisi terluar (karena 340 + 34)",
          detail: "Angka 3 menempati ratusan dan angka 4 menempati satuan sebagai tepi kiri dan kanan.",
          highlight: "3 _ 4",
        },
        {
          title: "Jumlahkan kedua digit untuk posisi tengah",
          detail: "Tempat puluhan menerima gabungan dari ratusan dan satuan asli: 3 + 4 = 7.",
          highlight: "3 + 4 = 7",
        },
        {
          title: "Susun ketiga digit berurutan",
          detail: "Gabungkan menjadi 374. Untuk soal simetris seperti 29 \u00d7 31, pakai titik tengah 30 (jarak d = 1): 30^2 - 1^2 = 900 - 1 = 899.",
          highlight: "374",
        },
      ],
    },
  ],
  pembagian: [
    {
      title: "Pecah Kelipatan Puluhan Terbesar",
      formula: "(P + Q) \u00f7 B = (P \u00f7 B) + (Q \u00f7 B)",
      example: "216 \u00f7 6 = (180 \u00f7 6) + (36 \u00f7 6) = 30 + 6 = 36",
      tip: "Gunakan kelipatan 10 \u00d7 pembagi terdekat di bawah angka agar sisa pengurangannya selalu kecil.",
      whyItWorks: "Pembagian bersifat distributif terhadap penjumlahan pembilang: membagi potongan puluhan utuh dulu menyisakan angka kecil yang hafal di luar kepala.",
      exampleProblem: "216 \u00f7 6",
      exampleAnswer: "36",
      visual: {
        kind: "flow-steps",
        caption: "Tarik kelipatan 10 \u00d7 6 = 60 terbesar di bawah 216",
        nodes: [
          { expr: "180 = 6 \u00d7 30", label: "Potongan bersih", tone: "primary" },
          { expr: "216 - 180 = 36", label: "Sisa kecil", tone: "muted" },
          { expr: "36 \u00f7 6 = 6", label: "Bagi sisa", tone: "accent" },
          { expr: "30 + 6 = 36", label: "Jumlahkan", tone: "primary" },
        ],
      },
      steps: [
        {
          title: "Cari kelipatan 10 \u00d7 pembagi terbesar <= 216",
          detail: "Dari tabel 6 (6, 12, 18, 24), angka 18 \u2264 21, sehingga potongan terbesar adalah 180 (= 6 \u00d7 30).",
          highlight: "180 \u00f7 6 = 30",
        },
        {
          title: "Hitung sisanya",
          detail: "Kurangkan potongan tadi dari angka awal: 216 - 180 = 36.",
          highlight: "Sisa = 36",
        },
        {
          title: "Bagi sisa lalu gabungkan hasilnya",
          detail: "Bagi 36 \u00f7 6 = 6, lalu jumlahkan kedua hasil bagi: 30 + 6 = 36.",
          highlight: "30 + 6 = 36",
        },
      ],
    },
    {
      title: "Skala Balik (\u00f75, \u00f725, \u00f7125): Kali Pembilang & Penyebut",
      formula: "n \u00f7 5 = (n \u00d7 2) \u00f7 10 | n \u00f7 25 = (n \u00d7 4) \u00f7 100 | n \u00f7 125 = (n \u00d7 8) \u00f7 1.000",
      example: "325 \u00f7 25 = (325 \u00d7 4) \u00f7 100 = 1.300 \u00f7 100 = 13",
      tip: "Pembagi 15 juga bisa diskalakan \u00d7 2 menjadi (\u00f7 30): coret nol lalu bagi 3.",
      whyItWorks: "Mengali pembilang dan penyebut dengan angka sama (misal 4/4 = 1) tidak mengubah nilai pecahan, tetapi mengubah pembagi rumit menjadi 10, 100, atau 1.000.",
      exampleProblem: "325 \u00f7 25",
      exampleAnswer: "13",
      visual: {
        kind: "flow-steps",
        caption: "Skalakan \u00d7 4 atas & bawah supaya penyebut jadi 100",
        nodes: [
          { expr: "25 \u00d7 4 = 100", label: "Penyebut bulat", tone: "muted" },
          { expr: "325 \u00d7 4 = 1.300", label: "Pembilang \u00d7 4", tone: "primary" },
          { expr: "1.300 \u00f7 100 = 13", label: "Coret 2 nol", tone: "accent" },
        ],
      },
      steps: [
        {
          title: "Ubah pembagi 25 menjadi 100 dengan mengali 4",
          detail: "Karena tiap 100 berisi empat buah 25 (25 \u00d7 4 = 100), kalikan penyebut dan pembilang dengan 4.",
          highlight: "25 \u00d7 4 = 100",
        },
        {
          title: "Kalikan bilangan depan dengan 4",
          detail: "Pecah 325 \u00d7 4 = (300 \u00d7 4) + (25 \u00d7 4) = 1.200 + 100 = 1.300.",
          highlight: "325 \u00d7 4 = 1.300",
        },
        {
          title: "Bagi 100 (hapus dua nol di belakang)",
          detail: "1.300 \u00f7 100 = 13.",
          highlight: "13",
        },
      ],
    },
    {
      title: "Bagi Bertahap Pakai Faktor Kecil",
      formula: "n \u00f7 (p \u00d7 q) = (n \u00f7 p) \u00f7 q",
      example: "336 \u00f7 12 = (336 \u00f7 3) \u00f7 4 = 112 \u00f7 4 = 28",
      tip: "Pecah pembagi besar seperti 12 (= 3 \u00d7 4), 18 (= 2 \u00d7 9), atau 24 (= 4 \u00d7 6) menjadi dua langkah kecil.",
      whyItWorks: "Membagi satu kali dengan p lalu membagi hasilnya dengan q secara matematis identik dengan membagi langsung dengan (p \u00d7 q).",
      exampleProblem: "336 \u00f7 12",
      exampleAnswer: "28",
      visual: {
        kind: "flow-steps",
        caption: "Pecah pembagi 12 menjadi dua langkah mudah: \u00f7 3 lalu \u00f7 4",
        nodes: [
          { expr: "12 = 3 \u00d7 4", label: "Faktor 12", tone: "muted" },
          { expr: "336 \u00f7 3 = 112", label: "Tahap 1", tone: "primary" },
          { expr: "112 \u00f7 4 = 28", label: "Tahap 2", tone: "accent" },
        ],
      },
      steps: [
        {
          title: "Uraikan pembagi menjadi sepasang faktor kecil",
          detail: "Pilih faktor termudah dari 12, yaitu 3 dan 4 (karena 3 \u00d7 4 = 12).",
          highlight: "12 = 3 \u00d7 4",
        },
        {
          title: "Bagi dengan faktor pertama (3)",
          detail: "Setiap digit 336 habis dibagi 3: (300 + 36) \u00f7 3 = 100 + 12 = 112.",
          highlight: "336 \u00f7 3 = 112",
        },
        {
          title: "Lanjutkan membagi hasil dengan faktor kedua (4)",
          detail: "Pecah 112 \u00f7 4 = (100 + 12) \u00f7 4 = 25 + 3 = 28.",
          highlight: "28",
        },
      ],
    },
  ],
  kuadrat: [
    {
      title: "Jurus Akhiran 5: Dari Mana Asal n \u00d7 (n + 1) dan 25?",
      formula: "(10n + 5)^2 = 100 \u00d7 n(n + 1) + 25",
      example: "35^2 \u2192 depan 3 \u00d7 4 = 12, tempel 25 \u2192 1.225",
      tip: "Berlaku untuk seluruh kuadrat akhiran 5 dari 15^2 s.d. 95^2, sekaligus dipakai sebagai uji titik tengah akar kuadrat.",
      whyItWorks: "Saat membuka aljabar (10n + 5)^2 = 100n^2 + 100n + 25, suku depannya bisa difaktorkan menjadi 100 \u00d7 n(n + 1), sementara ekornya selalu 25.",
      exampleProblem: "35^2",
      exampleAnswer: "1.225",
      visual: {
        kind: "digit-split",
        source: "35^2",
        caption: "Pisahkan angka depan 3 dari ekor 5, lalu gabung hasil ratusan & 25",
        blocks: [
          { value: "3 \u00d7 4 = 12", label: "Ratusan: n \u00d7 (n + 1)", tone: "primary" },
          { value: "25", label: "Selalu 5^2 = 25", tone: "accent" },
        ],
        result: "1.225",
      },
      steps: [
        {
          title: "Ambil angka di sebelah kiri angka 5",
          detail: "Pada 35, angka sebelum 5 adalah puluhan n = 3.",
          highlight: "n = 3",
        },
        {
          title: "Kalikan n dengan kakaknya (n + 1)",
          detail: "Tambahkan 1 menjadi 4, lalu kalikan: 3 \u00d7 4 = 12. Hasil ini bernilai 12 ratusan (1.200).",
          highlight: "3 \u00d7 4 = 12",
        },
        {
          title: "Tempel 25 tepat di belakang 12",
          detail: "Karena 5^2 = 25, gabungkan 1.200 + 25 = 1.225.",
          highlight: "1.225",
        },
      ],
    },
    {
      title: "Pola Dekat 50 (Asal-Usul Jangkar 25)",
      formula: "(50 \u00b1 d)^2 = 100 \u00d7 (25 \u00b1 d) + d^2",
      example: "48^2 = (50 - 2)^2 \u2192 depan 25 - 2 = 23, belakang 2^2 = 04 \u2192 2.304",
      tip: "Pastikan ekor d^2 selalu ditulis dua digit (misal 2^2 menjadi 04). Jika d^2 >= 100 (untuk jarak >= 10), angka ratusannya ditambahkan ke depan.",
      whyItWorks: "Patokan tengahnya adalah 50^2 = 2.500 (25 ratusan). Menjabarkan (50 + d)^2 = 2.500 + 100d + d^2 = 100(25 + d) + d^2 berarti setiap selisih 1 dari 50 mengubah ratusan sebanyak 1 dari 25.",
      exampleProblem: "48^2",
      exampleAnswer: "2.304",
      visual: {
        kind: "flow-steps",
        caption: "Patokan 50^2 = 2.500 memberi jangkar ratusan 25",
        nodes: [
          { expr: "48 = 50 - 2", label: "Selisih d = -2", tone: "muted" },
          { expr: "25 - 2 = 23", label: "Bagian ratusan", tone: "primary" },
          { expr: "2^2 = 04", label: "2 digit akhir", tone: "accent" },
          { expr: "2.304", label: "Gabungkan", tone: "primary" },
        ],
      },
      steps: [
        {
          title: "Ukur selisih angka terhadap 50",
          detail: "48 lebih kecil 2 satuan dari 50, sehingga selisih bertanda d = -2.",
          highlight: "48 = 50 - 2",
        },
        {
          title: "Tambahkan/kurangkan d ke jangkar 25",
          detail: "Karena 50^2 = 2.500, hitung ratusan baru: 25 - 2 = 23 (artinya 2.300).",
          highlight: "25 - 2 = 23",
        },
        {
          title: "Hitung kuadrat jarak d^2 tepat 2 digit",
          detail: "Hitung 2^2 = 4 dan tulis dua digit sebagai 04, lalu gabung: 2.300 + 04 = 2.304.",
          highlight: "2.304",
        },
      ],
    },
    {
      title: "Pola Dekat 100 & Identitas (a \u00b1 b)^2",
      formula: "(100 - d)^2 = 100 \u00d7 (100 - 2d) + d^2 | (a \u00b1 b)^2 = a^2 \u00b1 2ab + b^2",
      example: "97^2 = (100 - 3)^2 \u2192 depan 97 - 3 = 94, belakang 09 \u2192 9.409",
      tip: "Mengurangi 97 dengan d (= 3) memberi 94 karena 97 sendiri sudah berjarak 3 di bawah 100, sehingga 97 - 3 tepat sama dengan 100 - 2(3).",
      whyItWorks: "Menguraikan (100 - d)^2 menghasilkan 10.000 - 200d + d^2 = 100(100 - 2d) + d^2. Karena n = 100 - d, maka (100 - 2d) tinggal dihitung sebagai (n - d) ratusan.",
      exampleProblem: "97^2",
      exampleAnswer: "9.409",
      visual: {
        kind: "flow-steps",
        caption: "Kurangi n sekali lagi dengan jaraknya ke 100, lalu tempel d^2 (2 digit)",
        nodes: [
          { expr: "d = 100 - 97 = 3", label: "Jarak ke 100", tone: "muted" },
          { expr: "97 - 3 = 94", label: "Ratusan", tone: "primary" },
          { expr: "3^2 = 09", label: "2 digit akhir", tone: "accent" },
          { expr: "9.409", label: "Gabungkan", tone: "primary" },
        ],
      },
      steps: [
        {
          title: "Cari jarak d ke 100",
          detail: "97 berjarak 3 angka di bawah 100 (d = 100 - 97 = 3).",
          highlight: "d = 3",
        },
        {
          title: "Kurangkan kembali jarak d dari bilangan awal",
          detail: "Hitung 97 - 3 = 94 (sama dengan 100 - 2\u00d73 = 94 ratusan = 9.400).",
          highlight: "97 - 3 = 94",
        },
        {
          title: "Tempel kuadrat jarak d^2 sebagai 2 digit akhir",
          detail: "Hitung 3^2 = 09, lalu gabungkan 9.400 + 09 = 9.409. Untuk angka bebas (misal 32^2), pakai (30 + 2)^2 = 900 + 2(30)(2) + 4 = 1.024.",
          highlight: "9.409",
        },
      ],
    },
  ],
  faktorial: [
    {
      title: "Rantai Kali Mundur & Mengapa 0! = 1",
      formula: "n! = n \u00d7 (n - 1)! | 0! = 1 | 1! = 1",
      example: "5! = 5 \u00d7 4 \u00d7 3 \u00d7 2 \u00d7 1 = 120",
      tip: "Cukup hafal 3! = 6, 4! = 24, 5! = 120, 6! = 720; untuk angka lebih besar tinggal kalikan satu langkah lagi.",
      whyItWorks: "Jika turun 1 langkah berarti membagi dengan n (karena n! = n \u00d7 (n - 1)!), maka turun dari 1! ke 0! harus membagi 1! dengan 1: 1 \u00f7 1 = 1.",
      exampleProblem: "5! dan 0!",
      exampleAnswer: "120 dan 1",
      visual: {
        kind: "flow-steps",
        caption: "Pola turun selalu dibagi n, maka 0! = 1! \u00f7 1 = 1",
        nodes: [
          { expr: "3! = 6", label: "\u00f7 3 -> 2!", tone: "muted" },
          { expr: "2! = 2", label: "\u00f7 2 -> 1!", tone: "primary" },
          { expr: "1! = 1", label: "\u00f7 1 -> 0!", tone: "primary" },
          { expr: "0! = 1", label: "Konsisten", tone: "accent" },
        ],
      },
      steps: [
        {
          title: "Pahami definisi n! sebagai kali berurutan hingga 1",
          detail: "Contoh 5! = 5 \u00d7 4 \u00d7 3 \u00d7 2 \u00d7 1. Kamu juga bisa pakai jangkar 4! = 24 lalu 5 \u00d7 24 = 120.",
          highlight: "5! = 5 \u00d7 4! = 120",
        },
        {
          title: "Lacak pola mundur ke bawah",
          detail: "3! = 4! \u00f7 4 = 24 \u00f7 4 = 6; lalu 2! = 3! \u00f7 3 = 2; lalu 1! = 2! \u00f7 2 = 1.",
          highlight: "1! = 2 \u00f7 2 = 1",
        },
        {
          title: "Turun satu langkah terakhir untuk 0!",
          detail: "Mengikuti aturan pembagi yang sama, 0! = 1! \u00f7 1 = 1 \u00f7 1 = 1 (tepat satu cara menyusun himpunan kosong).",
          highlight: "0! = 1",
        },
      ],
    },
    {
      title: "Coret Ekor Pembagian Faktorial",
      formula: "n! \u00f7 k! = n \u00d7 (n - 1) \u00d7 ... \u00d7 (k + 1)",
      example: "8! \u00f7 6! = (8 \u00d7 7 \u00d7 6!) \u00f7 6! = 8 \u00d7 7 = 56",
      tip: "Jangan pernah menghitung 8! = 40.320! Berhenti membuka pembilang begitu bertemu faktorial penyebut.",
      whyItWorks: "Seluruh ekor perkalian 6 \u00d7 5 \u00d7 4 \u00d7 3 \u00d7 2 \u00d7 1 di dalam 8! identik dengan 6!, sehingga saling menghabiskan menjadi 1 saat dibagi.",
      exampleProblem: "8! \u00f7 6!",
      exampleAnswer: "56",
      visual: {
        kind: "cancel-fraction",
        caption: "Buka 8! sampai 6! saja, lalu coret blok kembarnya",
        numeratorKeep: "8 \u00d7 7",
        cancelToken: "6!",
        result: "56",
      },
      steps: [
        {
          title: "Identifikasi ekor yang sama pada pembilang & penyebut",
          detail: "Penyebut berhenti di 6!, jadi tidak perlu membongkar 8! sampai 1.",
          highlight: "Stop di 6!",
        },
        {
          title: "Tulis 8! sebagai 8 \u00d7 7 \u00d7 6!",
          detail: "Pisahkan hanya dua faktor teratas sebelum 6! yaitu 8 dan 7.",
          highlight: "(8 \u00d7 7 \u00d7 6!) \u00f7 6!",
        },
        {
          title: "Coret 6! dan kalikan sisa pembilangnya",
          detail: "6! \u00f7 6! = 1, tersisa 8 \u00d7 7 = 56.",
          highlight: "8 \u00d7 7 = 56",
        },
      ],
    },
    {
      title: "Pola Kombinasi C(n, 2) & C(n, 3)",
      formula: "n! \u00f7 ((n - 2)! \u00d7 2!) = (n \u00d7 (n - 1)) \u00f7 2",
      example: "10! \u00f7 (8! \u00d7 2!) = (10 \u00d7 9) \u00f7 2 = 45",
      tip: "Selalu bagi bilangan genap dengan 2 atau 6 sebelum mengalikan agar tidak menghitung angka besar.",
      whyItWorks: "Coretan (n - 2)! langsung menyisakan 2 angka terbesar berurutan (pasti salah satunya genap), sehingga dibagi 2! (= 2) selalu menghasilkan bilangan bulat bersih.",
      exampleProblem: "10! \u00f7 (8! \u00d7 2!)",
      exampleAnswer: "45",
      visual: {
        kind: "cancel-fraction",
        caption: "Coret 8!, lalu bagi bilangan genap 10 dengan 2",
        numeratorKeep: "10 \u00d7 9",
        cancelToken: "8!",
        denominatorKeep: "2",
        result: "45",
      },
      steps: [
        {
          title: "Coret faktorial terbesar (8!)",
          detail: "Buka 10! = 10 \u00d7 9 \u00d7 8!, lalu coret 8! atas dan bawah.",
          highlight: "(10 \u00d7 9) \u00f7 2!",
        },
        {
          title: "Uraikan faktorial kecilnya (2! = 2 atau 3! = 6)",
          detail: "Di soal ini penyebut tersisa 2! = 2 \u00d7 1 = 2.",
          highlight: "2! = 2",
        },
        {
          title: "Sederhanakan lebih dulu sebelum mengali",
          detail: "Bagi angka genap 10 \u00f7 2 = 5, baru kalikan dengan 9: 5 \u00d7 9 = 45.",
          highlight: "5 \u00d7 9 = 45",
        },
      ],
    },
  ],
  akar: [
    {
      title: "Pisah 2 Digit + Uji Titik Tengah (Akar Kuadrat)",
      formula: "1) Pisah 2 digit kanan | 2) Puluhan dari blok kiri | 3) Uji puluh \u00d7 (puluh + 1)",
      example: "\u221a1.296 \u2192 12|96 \u2192 puluh 3, uji 3 \u00d7 4 = 12 \u2264 12 \u2192 pilih ekor 6 \u2192 36",
      tip: "Mengapa menguji puluh \u00d7 (puluh + 1)? Karena kuadrat bilangan berakhiran 5 adalah titik tengahnya: 35^2 = (3 \u00d7 4) | 25 = 1.225! Jika blok kiri \u2265 12, artinya angka aslinya \u2265 35 sehingga satuannya pasti pilihan besar.",
      whyItWorks: "Karena 10^2 = 100 punya tepat 2 angka nol, dua digit terakhir selalu dikendalikan oleh satuan, sedangkan blok kiri dikendalikan oleh puluhan (30^2 = 900 <= 1.296 < 1.600 = 40^2).",
      exampleProblem: "\u221a1.296",
      exampleAnswer: "36",
      visual: {
        kind: "digit-split",
        source: "\u221a1.296",
        caption: "Blok kiri menentukan puluhan (3), 2 digit kanan menentukan satuan (4 atau 6)",
        blocks: [
          { value: "12", label: "3^2 = 9 \u2264 12 (puluhan 3)", tone: "primary" },
          { value: "96", label: "Ekor 6 -> 4 atau 6", tone: "accent" },
        ],
        result: "36",
      },
      steps: [
        {
          title: "Langkah 1: Pisah 2 digit dari kanan",
          detail: "Karena 10^2 = 100 punya 2 nol, pecah 1.296 menjadi blok kiri (12) dan dua digit kanan (96).",
          highlight: "12 | 96",
        },
        {
          title: "Langkah 2: Cari puluhan dari blok kiri (12)",
          detail: "Cari kuadrat sempurna terbesar \u2264 12: 3^2 = 9 \u2264 12 < 16 = 4^2. Maka digit puluhannya pasti 3.",
          highlight: "Puluhan = 3 (karena 3^2 = 9)",
        },
        {
          title: "Langkah 3: Daftar dua kandidat satuan dari ekor 6",
          detail: "Kuadrat yang berekor 6 hanya 4^2 = 16 dan 6^2 = 36. Jadi jawabannya antara 34 (kecil) atau 36 (besar).",
          highlight: "Kandidat: 34 atau 36",
        },
        {
          title: "Langkah 4: Uji titik tengah 35^2 memakai 3 \u00d7 4 = 12",
          detail: "Dari jurus kuadrat akhiran 5, 35^2 diawali 3 \u00d7 (3 + 1) = 12 (= 1.225). Karena blok kiri 12 \u2265 12 (dan 1.296 > 1.225), pilih kandidat besar yaitu 6 \u2192 36.",
          highlight: "12 \u2265 12 -> 36",
        },
      ],
    },
    {
      title: "Asal-Usul Kunci Ekor Kuadrat (Kenapa Selalu Berjumlah 10?)",
      formula: "x^2 dan (10 - x)^2 memiliki digit ekor identik",
      example: "4^2 = 16 dan 6^2 = 36 sama-sama berekor 6 (4 + 6 = 10)",
      tip: "Cukup hafalkan digit 1 s.d. 5 (1->1, 2->4, 3->9, 4->6, 5->5); pasangan besarnya tinggal hitung (10 - x).",
      whyItWorks: "Secara aljabar, (10 - x)^2 = 100 - 20x + x^2. Dua suku awal habis dibagi 10 sehingga digit satuannya selalu identik dengan x^2.",
      exampleProblem: "Kenapa ekor 4 -> 2 atau 8?",
      exampleAnswer: "2 + 8 = 10",
      visual: {
        kind: "ending-why",
        caption: "Bukti asal pasangan kandidat satuan dari kuadrat 1 s.d. 10",
        pairs: [
          { ending: "Ekor 1", candidates: "1 atau 9", proof: "1^2 = 1, 9^2 = 81" },
          { ending: "Ekor 4", candidates: "2 atau 8", proof: "2^2 = 4, 8^2 = 64" },
          { ending: "Ekor 5", candidates: "5", proof: "5^2 = 25" },
          { ending: "Ekor 6", candidates: "4 atau 6", proof: "4^2 = 16, 6^2 = 36" },
          { ending: "Ekor 9", candidates: "3 atau 7", proof: "3^2 = 9, 7^2 = 49" },
          { ending: "Ekor 0", candidates: "0", proof: "10^2 = 100" },
        ],
      },
      steps: [
        {
          title: "Uji kuadrat angka satuan 1 sampai 5",
          detail: "Hasilnya adalah 1^2 = 1, 2^2 = 4, 3^2 = 9, 4^2 = 16 (ekor 6), dan 5^2 = 25 (ekor 5).",
          highlight: "1, 4, 9, 6, 5",
        },
        {
          title: "Lihat cerminannya di 6 sampai 9",
          detail: "6^2 = 36 (ekor 6 = sama dengan 4^2), 7^2 = 49 (= 3^2), 8^2 = 64 (= 2^2), 9^2 = 81 (= 1^2).",
          highlight: "(4,6), (3,7), (2,8), (1,9)",
        },
        {
          title: "Pahami mengapa angka 2, 3, 7, 8 tidak pernah jadi ekor kuadrat sempurna",
          detail: "Karena tabel di atas hanya menghasilkan ekor 0, 1, 4, 5, 6, 9, setiap akar kuadrat bulat sempurna pasti memiliki tepat 1 pasangan.",
          highlight: "Selalu unik per titik tengah",
        },
      ],
    },
    {
      title: "Akar Pangkat Tiga (Pisah 3 Digit + Ekor Unik)",
      formula: "1) Pisah 3 digit kanan | 2) Puluhan dari blok kiri | 3) Tukar hanya 2 \u2194 8 dan 3 \u2194 7",
      example: "\u221b1.728 \u2192 1|728 \u2192 1^3 = 1 \u2264 1 (puluh 1), ekor 8 \u2192 2 \u2192 12",
      tip: "Lebih mudah dari akar kuadrat! Tidak ada dua kandidat sehingga tidak perlu uji titik tengah lagi.",
      whyItWorks: "Karena 10^3 = 1.000 punya 3 nol, kita memisahkan 3 digit kanan. Setiap angka 0 s.d. 9 jika dipangkatkan 3 menghasilkan digit akhir yang semuanya berbeda.",
      exampleProblem: "\u221b1.728",
      exampleAnswer: "12",
      visual: {
        kind: "digit-split",
        source: "\u221b1.728",
        caption: "Pisahkan 3 digit kanan karena 10^3 = 1.000",
        blocks: [
          { value: "1", label: "1^3 = 1 \u2264 1 (puluhan 1)", tone: "primary" },
          { value: "728", label: "Ekor 8 tukar -> 2", tone: "accent" },
        ],
        result: "12",
      },
      steps: [
        {
          title: "Pisah 3 digit dari kanan",
          detail: "Karena pangkat 3 dari 10 bernilai 1.000 (3 nol), bagi 1.728 menjadi blok kiri (1) dan blok kanan (728).",
          highlight: "1 | 728",
        },
        {
          title: "Cari puluhan dari blok kiri (1)",
          detail: "Cari kubik sempurna \u2264 1: 1^3 = 1 \u2264 1 < 8 = 2^3, jadi puluhannya adalah 1.",
          highlight: "Puluhan = 1",
        },
        {
          title: "Cek ekor unik pangkat tiga dari digit paling belakang (8)",
          detail: "Mengapa 8 menjadi 2? Karena 2^3 = 8 dan 8^3 = 512 (ekor 2), demikian juga 3^3 = 27 dan 7^3 = 343. Digit ekor 0, 1, 4, 5, 6, 9 tetap sama.",
          highlight: "Ekor 8 -> 2",
        },
        {
          title: "Gabungkan puluhan dan satuan",
          detail: "Satukan puluhan 1 dan satuan 2 menjadi 12 (cek: 12^3 = 1.728).",
          highlight: "12",
        },
      ],
    },
  ],
  persen: [
    {
      title: "Konversi Persen Perempat & Persepuluh (% = /100)",
      formula: "25% = 1/4 | 50% = 1/2 | 75% = 3/4 | 20% = 1/5 | 10% = 1/10",
      example: "75% \u00d7 64 = (64 \u00f7 4) \u00d7 3 = 16 \u00d7 3 = 48",
      tip: "Selalu bagi basisnya dengan penyebut lebih dahulu agar angka tetap kecil sebelum dikalikan pembilang.",
      whyItWorks: "Tanda % berarti per seratus (/100). Menyederhanakan 75/100 menjadi 3/4 memangkas perkalian puluhan menjadi pembagian 4 yang jauh lebih ringan.",
      exampleProblem: "75% \u00d7 64",
      exampleAnswer: "48",
      visual: {
        kind: "flow-steps",
        caption: "Ubah persen menjadi pecahan sederhana lalu bagi basisnya dulu",
        nodes: [
          { expr: "75% = 75/100 = 3/4", label: "Sederhanakan", tone: "muted" },
          { expr: "64 \u00f7 4 = 16", label: "Bagi penyebut", tone: "primary" },
          { expr: "16 \u00d7 3 = 48", label: "Kali pembilang", tone: "accent" },
        ],
      },
      steps: [
        {
          title: "Ubah persen ke pecahan paling sederhana",
          detail: "75% berarti 75/100; bagi atas dan bawah dengan 25 menjadi 3/4.",
          highlight: "75% = 3/4",
        },
        {
          title: "Bagi basis (64) dengan penyebut (4) dahulu",
          detail: "Hitung 64 \u00f7 4 = 16 (satu bagian seperempat bernilai 16).",
          highlight: "64 \u00f7 4 = 16",
        },
        {
          title: "Kalikan dengan pembilang (3)",
          detail: "Karena yang diminta 3 bagian, hitung 16 \u00d7 3 = 48.",
          highlight: "48",
        },
      ],
    },
    {
      title: "Asal Pecahan Perdelapan (12,5% s.d. 87,5%)",
      formula: "12,5% = 1/8 | 37,5% = 3/8 | 62,5% = 5/8 | 87,5% = 7/8",
      example: "37,5% \u00d7 64 = (64 \u00f7 8) \u00d7 3 = 8 \u00d7 3 = 24",
      tip: "Asal angka 12,5%: 25% = 1/4, maka separuhnya 1/8 = 25% \u00f7 2 = 12,5%!",
      whyItWorks: "Mengingat 1/8 = 12,5% membuat semua kelipatan ganjilnya (3/8 = 37,5%, 5/8 = 62,5%, 7/8 = 87,5%) terbaca seketika tanpa menyentuh koma.",
      exampleProblem: "37,5% \u00d7 64",
      exampleAnswer: "24",
      visual: {
        kind: "flow-steps",
        caption: "Bangun kelipatan 1/8 dari patokan 12,5% = setengah dari 25%",
        nodes: [
          { expr: "1/8 = 12,5%", label: "Setengah 25%", tone: "muted" },
          { expr: "37,5% = 3 \u00d7 12,5% = 3/8", label: "Konversi", tone: "primary" },
          { expr: "64 \u00f7 8 = 8", label: "Bagi 8", tone: "primary" },
          { expr: "8 \u00d7 3 = 24", label: "Hasil", tone: "accent" },
        ],
      },
      steps: [
        {
          title: "Turunkan pecahan dari jangkar 12,5% = 1/8",
          detail: "Karena 12,5% = 1/8, perhatikan 37,5% adalah tepat 3 \u00d7 12,5%, sehingga pecahannya adalah 3/8.",
          highlight: "37,5% = 3/8",
        },
        {
          title: "Bagi bilangan basis (64) dengan penyebut 8",
          detail: "Hitung 64 \u00f7 8 = 8.",
          highlight: "64 \u00f7 8 = 8",
        },
        {
          title: "Kalikan hasil bagi dengan pembilang 3",
          detail: "Hitung 8 \u00d7 3 = 24.",
          highlight: "24",
        },
      ],
    },
    {
      title: "Pecahan Campuran & Pernambelas CAT (68,75%, 33 1/3%, 14 2/7%)",
      formula: "6,25% = 1/16 | 18,75% = 3/16 | 68,75% = 11/16 | 33 1/3% = 1/3 | 16 2/3% = 1/6",
      example: "68,75% \u00d7 48 = (48 \u00f7 16) \u00d7 11 = 3 \u00d7 11 = 33",
      tip: "Dari mana 68,75% = 11/16? Pecah dari patokan 50% (= 8/16) ditambah sisa 18,75% (= 3/16) = 11/16!",
      whyItWorks: "Pecahan per-16 lahir dari membagi dua lagi pecahan per-8 (12,5% \u00f7 2 = 6,25% = 1/16), sementara 100% \u00f7 3 = 33 1/3% dan 100% \u00f7 6 = 16 2/3%.",
      exampleProblem: "68,75% \u00d7 48",
      exampleAnswer: "33",
      visual: {
        kind: "flow-steps",
        caption: "Patok 1/16 = 6,25% untuk mengonversi 68,75% menjadi 11/16",
        nodes: [
          { expr: "50% + 18,75%", label: "8/16 + 3/16", tone: "muted" },
          { expr: "68,75% = 11/16", label: "Pecahan CAT", tone: "primary" },
          { expr: "48 \u00f7 16 = 3", label: "Bagi 16", tone: "primary" },
          { expr: "3 \u00d7 11 = 33", label: "Kali 11", tone: "accent" },
        ],
      },
      steps: [
        {
          title: "Bangun pecahan 11/16 dari patokan 50% dan 6,25%",
          detail: "Karena 1/16 = 12,5% \u00f7 2 = 6,25%, maka 18,75% = 3/16. Tambahkan ke 50% (= 8/16): 8/16 + 3/16 = 11/16.",
          highlight: "68,75% = 11/16",
        },
        {
          title: "Bagi basis 48 dengan penyebut 16",
          detail: "Hitung 48 \u00f7 16 = 3.",
          highlight: "48 \u00f7 16 = 3",
        },
        {
          title: "Kalikan hasil bagi dengan pembilang 11",
          detail: "Hitung 3 \u00d7 11 = 33.",
          highlight: "33",
        },
      ],
    },
  ],
  eksponen: [
    {
      title: "Tangga Perpangkatan Basis 2, 3, dan 5",
      formula: "2^5 = 32 | 2^6 = 64 | 2^10 = 1.024 | 3^4 = 81 | 5^3 = 125",
      example: "2^8 = 256 ; 3^5 = 243 ; 5^4 = 625",
      tip: "Cukup hafalkan patokan tengah 2^5 = 32 dan 3^3 = 27 agar pangkat lebih tinggi tinggal dikalikan 1 s.d. 3 kali.",
      whyItWorks: "Setiap kenaikan pangkat 1 unit pada basis b berarti mengalikan nilai sebelumnya satu kali lagi dengan b.",
      exampleProblem: "2^8",
      exampleAnswer: "256",
      visual: {
        kind: "flow-steps",
        caption: "Melompat dari jangkar tengah 2^5 = 32 (kalikan 2 tiap langkah)",
        nodes: [
          { expr: "2^5 = 32", label: "Jangkar", tone: "muted" },
          { expr: "2^6 = 64", label: "\u00d7 2", tone: "primary" },
          { expr: "2^7 = 128", label: "\u00d7 2", tone: "primary" },
          { expr: "2^8 = 256", label: "\u00d7 2 (Hasil)", tone: "accent" },
        ],
      },
      steps: [
        {
          title: "Mulai dari jangkar pangkat terdekat",
          detail: "Gunakan patokan wajib 2^5 = 32 daripada menghitung 2 \u00d7 2 \u00d7 2 ... dari awal.",
          highlight: "2^5 = 32",
        },
        {
          title: "Hitung selisih langkah pangkatnya",
          detail: "Dari pangkat 5 ke pangkat 8 butuh 3 langkah naik (8 - 5 = 3 kali kali 2).",
          highlight: "3 langkah \u00d7 2",
        },
        {
          title: "Gandakan berurutan 3 kali",
          detail: "32 \u2192 64 (2^6) \u2192 128 (2^7) \u2192 256 (2^8).",
          highlight: "256",
        },
      ],
    },
    {
      title: "Hukum Pangkat (Jumlah, Kurang & Samakan Basis)",
      formula: "a^m \u00d7 a^n = a^(m+n) | a^m \u00f7 a^n = a^(m-n) | (a^m)^n = a^(m \u00d7 n)",
      example: "2^5 \u00d7 2^3 \u00f7 2^4 = 2^(5 + 3 - 4) = 2^4 = 16",
      tip: "Jika basis berbeda (misal 9^3 \u00f7 3^4), ubah 9 menjadi 3^2 dulu sehingga (3^2)^3 \u00f7 3^4 = 3^6 \u00f7 3^4 = 3^2 = 9.",
      whyItWorks: "Eksponen menghitung berapa banyak angka basis yang dikalikan; perkalian menambah jumlah faktornya sedangkan pembagian mencoret faktor yang sama.",
      exampleProblem: "2^5 \u00d7 2^3 \u00f7 2^4",
      exampleAnswer: "16",
      visual: {
        kind: "flow-steps",
        caption: "Gabungkan pangkat pada basis kembar sebelum menghitung nilainya",
        nodes: [
          { expr: "Basis = 2", label: "Semua sama", tone: "muted" },
          { expr: "5 + 3 - 4 = 4", label: "Hitung pangkat", tone: "primary" },
          { expr: "2^4 = 16", label: "Evaluasi", tone: "accent" },
        ],
      },
      steps: [
        {
          title: "Pastikan semua bilangan memakai basis yang sama",
          detail: "Seluruh suku sudah memakai basis 2 (kalau belum, ubah misal 9 = 3^2 atau 8 = 2^3).",
          highlight: "Basis sama = 2",
        },
        {
          title: "Gabungkan pangkat: kali -> tambah (+), bagi -> kurang (-)",
          detail: "5 faktor dua + 3 faktor dua - 4 faktor dicoret = 5 + 3 - 4 = 4.",
          highlight: "2^4",
        },
        {
          title: "Hitung nilai pangkat akhirnya",
          detail: "2^4 = 2 \u00d7 2 \u00d7 2 \u00d7 2 = 16.",
          highlight: "16",
        },
      ],
    },
    {
      title: "Pangkat Pecahan a^(p/q): Arti Pembilang p vs Penyebut q",
      formula: "a^(p/q) = (akar pangkat q dari a)^p",
      example: "27^(2/3) \u2192 \u221b27 = 3, lalu 3^2 = 9",
      tip: "Selalu kerjakan penyebut (akar) terlebih dahulu agar angkanya langsung mengecil, baru kerjakan pembilang (pangkat)!",
      whyItWorks: "Penyebut q di bawah menandakan jenis akar (akar ke-q), sedangkan pembilang p di atas adalah pangkat biasa. Karena 27 = 3^3, maka (3^3)^(2/3) mencoret 3 dan 3 menjadi 3^2.",
      exampleProblem: "27^(2/3)",
      exampleAnswer: "9",
      visual: {
        kind: "flow-steps",
        caption: "Penyebut (bawah) = akar ke-q, Pembilang (atas) = pangkat p",
        nodes: [
          { expr: "Penyebut q = 3", label: "Ambil \u221b27", tone: "muted" },
          { expr: "\u221b27 = 3", label: "Karena 3^3 = 27", tone: "primary" },
          { expr: "Pembilang p = 2", label: "Pangkatkan 2", tone: "muted" },
          { expr: "3^2 = 9", label: "Hasil akhir", tone: "accent" },
        ],
      },
      steps: [
        {
          title: "Baca posisi penyebut q = 3 sebagai instruksi akar",
          detail: "Angka 3 di bagian bawah pecahan (2/3) berarti cari bilangan yang dipangkatkan 3 menghasilkan 27: \u221b27 = 3 (karena 3^3 = 27).",
          highlight: "\u221b27 = 3",
        },
        {
          title: "Baca pembilang p = 2 sebagai pangkat biasa",
          detail: "Ambil hasil akar tadi (3), lalu pangkatkan dengan angka atas (2): 3^2.",
          highlight: "3^2",
        },
        {
          title: "Selesaikan pangkat sederhana",
          detail: "3^2 = 3 \u00d7 3 = 9.",
          highlight: "9",
        },
      ],
    },
  ],
  aljabar: [
    {
      title: "Tarik Faktor Bersama (Distributif)",
      formula: "(k \u00d7 a) \u00b1 (k \u00d7 b) = k \u00d7 (a \u00b1 b)",
      example: "17 \u00d7 64 + 17 \u00d7 36 = 17 \u00d7 (64 + 36) = 17 \u00d7 100 = 1.700",
      tip: "Cari angka kembar di kedua suku; angka pengali yang tersisa di soal hampir selalu sengaja berjumlah bulat seperti 10, 50, atau 100.",
      whyItWorks: "Mengambil k buah dari (64 + 36) menghasilkan total item yang sama persis dengan mengambil k \u00d7 64 lalu ditambah k \u00d7 36.",
      exampleProblem: "17 \u00d7 64 + 17 \u00d7 36",
      exampleAnswer: "1.700",
      visual: {
        kind: "flow-steps",
        caption: "Keluarkan faktor kembar 17 agar 64 dan 36 bergabung menjadi 100",
        nodes: [
          { expr: "Faktor kembar = 17", label: "Tarik keluar", tone: "muted" },
          { expr: "64 + 36 = 100", label: "Jumlah sisa", tone: "primary" },
          { expr: "17 \u00d7 100 = 1.700", label: "Kalikan cepat", tone: "accent" },
        ],
      },
      steps: [
        {
          title: "Temukan angka kembar pada kedua suku",
          detail: "Angka 17 muncul di sisi kiri maupun kanan tanda tambah.",
          highlight: "Faktor sama = 17",
        },
        {
          title: "Gabungkan pasangan angkanya di dalam kurung",
          detail: "Satukan sisa pengalinya: 17 \u00d7 (64 + 36) = 17 \u00d7 100.",
          highlight: "64 + 36 = 100",
        },
        {
          title: "Kalikan dengan angka bulat 100",
          detail: "17 \u00d7 100 = 1.700.",
          highlight: "1.700",
        },
      ],
    },
    {
      title: "Selisih Dua Kuadrat Sekejap (a^2 - b^2)",
      formula: "a^2 - b^2 = (a + b) \u00d7 (a - b)",
      example: "23^2 - 17^2 = (23 + 17) \u00d7 (23 - 17) = 40 \u00d7 6 = 240",
      tip: "Jangan pernah menghitung 23^2 = 529 dan 17^2 = 289! Pasangan di ujian hampir selalu dibuat berjumlah bulat puluhan.",
      whyItWorks: "Mengalikan (a + b)(a - b) menghasilkan a^2 - ab + ab - b^2; suku tengah -ab dan +ab saling meniadakan sehingga tepat menjadi a^2 - b^2.",
      exampleProblem: "23^2 - 17^2",
      exampleAnswer: "240",
      visual: {
        kind: "flow-steps",
        caption: "Ubah selisih dua kuadrat menjadi (Jumlah) \u00d7 (Selisih)",
        nodes: [
          { expr: "23 + 17 = 40", label: "Jumlah (a + b)", tone: "primary" },
          { expr: "23 - 17 = 6", label: "Selisih (a - b)", tone: "accent" },
          { expr: "40 \u00d7 6 = 240", label: "Kalikan", tone: "primary" },
        ],
      },
      steps: [
        {
          title: "Identifikasi a dan b tanpa tanda kuadratnya",
          detail: "Pada 23^2 - 17^2, bilangan depannya adalah a = 23 dan b = 17.",
          highlight: "a = 23, b = 17",
        },
        {
          title: "Hitung dua angka ringan: jumlah dan selisihnya",
          detail: "Jumlahnya: 23 + 17 = 40. Selisihnya: 23 - 17 = 6.",
          highlight: "40 dan 6",
        },
        {
          title: "Kalikan hasil jumlah dengan hasil selisih",
          detail: "40 \u00d7 6 = 240.",
          highlight: "240",
        },
      ],
    },
    {
      title: "Coret Pecahan (a^2 - b^2) \u00f7 (a - b) & Identitas 4ab",
      formula: "(a^2 - b^2) \u00f7 (a - b) = a + b | (a + b)^2 - (a - b)^2 = 4 \u00d7 a \u00d7 b",
      example: "(68^2 - 32^2) \u00f7 36 = 68 + 32 = 100",
      tip: "Cek penyebutnya: apakah 36 sama dengan (68 - 32) atau (68 + 32)? Jika sama dengan selisih (a - b), langsung jumlahkan a + b!",
      whyItWorks: "Pembilang (68^2 - 32^2) berisi (68 + 32)(68 - 32). Karena 68 - 32 = 36 sama dengan penyebutnya, angka 36 langsung tercoret menjadi 1.",
      exampleProblem: "(68^2 - 32^2) \u00f7 36",
      exampleAnswer: "100",
      visual: {
        kind: "cancel-fraction",
        caption: "Buka 68^2 - 32^2 menjadi (68 + 32) \u00d7 36, lalu coret 36",
        numeratorKeep: "(68 + 32)",
        cancelToken: "36",
        result: "100",
      },
      steps: [
        {
          title: "Faktorkan pembilang memakai selisih dua kuadrat",
          detail: "Ubah 68^2 - 32^2 menjadi (68 + 32) \u00d7 (68 - 32).",
          highlight: "(68 + 32) \u00d7 36",
        },
        {
          title: "Sadari bahwa 68 - 32 = 36 cocok dengan pembagi",
          detail: "Pembilang dan penyebut sama-sama memiliki faktor 36 sehingga saling menghabiskan.",
          highlight: "Coret 36 \u00f7 36 = 1",
        },
        {
          title: "Jumlahkan suku yang tersisa",
          detail: "Tersisa hanya 68 + 32 = 100.",
          highlight: "100",
        },
      ],
    },
  ],
  campuran: [
    {
      title: "Pindai Pola dalam 1 Detik (Pohon Keputusan CAT)",
      formula: "Persen \u2192 pecahan | Eksponen \u2192 akar dulu | a^2 - b^2 \u2192 (a+b)(a-b) | Akar \u2192 pisah 2/3 digit",
      example: "Kenali bentuk soal dulu 1 detik sebelum mulai menghitung angka apa pun",
      tip: "Kesalahan terbanyak bukan lambat menghitung, tetapi memaksa menghitung cara biasa pada soal yang berpola cepat.",
      whyItWorks: "Memilih rumus yang tepat di detik pertama memangkas beban ingatan jangka pendek hingga 70%.",
      exampleProblem: "Pindai 8 Pola Inti",
      exampleAnswer: "< 4 detik/soal",
      visual: {
        kind: "flow-steps",
        caption: "Alur refleks membaca soal TIU / TKD / TBS",
        nodes: [
          { expr: "Lihat Simbol", label: "\u00d7 / \u00f7 / % / a^n / \u221a", tone: "muted" },
          { expr: "Pilih Jangkar", label: "Pecahan / Basis / Ekor", tone: "primary" },
          { expr: "Hitung Ringan", label: "Angka kecil dulu", tone: "accent" },
        ],
      },
      steps: [
        {
          title: "Jika melihat %, ubah dulu ke pecahan istimewa",
          detail: "Misal 12,5% = 1/8, 68,75% = 11/16, 33 1/3% = 1/3 lalu bagi basis dengan penyebutnya.",
          highlight: "% -> Pecahan",
        },
        {
          title: "Jika melihat a^(p/q) atau a^2 - b^2, jangan hitung kuadrat mentah",
          detail: "Ambil akar ke-q dulu pada eksponen pecahan, dan faktorkan selisih kuadrat menjadi (a + b)(a - b).",
          highlight: "Pangkat & Aljabar",
        },
        {
          title: "Jika melihat \u221a atau \u221b, langsung pisah 2 atau 3 digit kanan",
          detail: "Tentukan puluhan dari blok kiri, lalu tentukan satuan memakai kunci ekor.",
          highlight: "Pisah 2 / 3 digit",
        },
      ],
    },
    {
      title: "Urutan Belajar dari Nol ke Refleks CAT",
      formula: "1) Cek Refleks Awal \u2192 2) Tabel Jangkar \u2192 3) Belajar Pola (85%+) \u2192 4) Sprint 60 dtk",
      example: "Target Refleks CAT: Akurasi >= 92% dengan tempo rata-rata \u2264 5 detik/soal",
      tip: "Gunakan Cek Refleks Awal (16 Soal) kapan saja untuk mengetahui topik mana yang masih menjadi titik terlemah.",
      whyItWorks: "Kecepatan tanpa akurasi hanya menumpuk tebakan keliru; menguasai pola di Mode Belajar dulu baru mengunci kecepatan lewat Sprint membentuk refleks permanen.",
      exampleProblem: "Urutan Latihan Ideal",
      exampleAnswer: "Akurasi 92%+",
      visual: {
        kind: "flow-steps",
        caption: "Progres 4 tahap agar pemula cepat paham tanpa stres",
        nodes: [
          { expr: "1. Cek Refleks", label: "Peta titik lemah", tone: "muted" },
          { expr: "2. Uji Hafalan", label: "Tabel Jangkar", tone: "primary" },
          { expr: "3. Belajar Pola", label: "Pahami tiap trik", tone: "primary" },
          { expr: "4. Sprint 60s", label: "Kunci refleks CAT", tone: "accent" },
        ],
      },
      steps: [
        {
          title: "Jalankan Cek Refleks Awal & Uji Hafalan Tabel Jangkar",
          detail: "Pastikan kamu hafal kuadrat 1-15, kubik 1-10, faktorial 0!-6!, dan pecahan perdelapan di tab Tabel Jangkar Hafalan.",
          highlight: "Fondasi Hafalan",
        },
        {
          title: "Latih tiap topik di Mode Belajar Pola hingga tembus >= 85%",
          detail: "Klik Trik (H) tiap kali ragu dan pahami langkah-langkahnya saat soal salah diulang otomatis.",
          highlight: "Akurasi >= 85%",
        },
        {
          title: "Naik ke Latihan 20 Soal lalu Sprint 60/90 Detik",
          detail: "Aktifkan Sprint dan Mode Campuran untuk melatih perpindahan konteks setara ujian CAT asli.",
          highlight: "Refleks CAT",
        },
      ],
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
        `Ubah 5 menjadi (10 \u00f7 2) agar hitungan jauh lebih ringan.`,
        `Kalikan ${other} dengan 10 menjadi ${other * 10}.`,
        `Bagi dua hasilnya: ${other * 10} \u00f7 2 = ${answer}.`,
      ];
    } else if (a === 9 || b === 9) {
      const other = a === 9 ? b : a;
      trickTitle = "Jangkar Kali 9 (Kali 10 Kurangi Diri Sendiri)";
      trickSteps = [
        `Karena 9 = 10 - 1, hitung ${other} \u00d7 10 lebih dulu = ${other * 10}.`,
        `Kurangkan ${other} sebanyak 1 kali: ${other * 10} - ${other} = ${answer}.`,
      ];
    } else {
      const splitBase = Math.max(a, b);
      const small = Math.min(a, b);
      const half = Math.floor(small / 2);
      trickTitle = "Pecah Angka Kecil (Tambahkan Bertahap)";
      trickSteps = [
        `Pecah pengali kecil ${small} menjadi ${half} + ${small - half}.`,
        `Kalikan masing-masing: (${splitBase} \u00d7 ${half}) = ${splitBase * half} dan (${splitBase} \u00d7 ${small - half}) = ${splitBase * (small - half)}.`,
        `Jumlahkan keduanya: ${splitBase * half} + ${splitBase * (small - half)} = ${answer}.`,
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
          `Asal pembagi 4: karena 100 \u00f7 4 = 25, mengali 25 sama dengan membagi 4 lalu mengali 100.`,
          `Bagi ${n} dengan 4 lebih dulu: ${n} \u00f7 4 = ${q}.`,
          `Kalikan 100 (tempel dua nol): ${q} \u00d7 100 = ${formatIdNumber(answer)}.`,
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
          `Pecah 15 = 10 + 5 (separuh dari 10).`,
          `Hitung ${n} \u00d7 10 = ${formatIdNumber(n * 10)}, lalu ambil separuhnya = ${formatIdNumber(n * 5)}.`,
          `Jumlahkan: ${formatIdNumber(n * 10)} + ${formatIdNumber(n * 5)} = ${formatIdNumber(answer)}.`,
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
        `Uraikan ${n} menjadi puluhan (${tens}) + satuan (${ones}).`,
        `Kalikan puluhan: ${tens} \u00d7 ${k} = ${formatIdNumber(tens * k)}; kalikan satuan: ${ones} \u00d7 ${k} = ${ones * k}.`,
        `Gabungkan keduanya: ${formatIdNumber(tens * k)} + ${ones * k} = ${formatIdNumber(answer)}.`,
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
        `Cari titik tengah antara ${a} dan ${b}: rata-ratanya m = ${mid} (jarak d = ${d}).`,
        `Ubah ${a} \u00d7 ${b} = (${mid} - ${d})(${mid} + ${d}) = ${mid}^2 - ${d}^2.`,
        `Hitung ${formatIdNumber(mid * mid)} - ${d * d} = ${formatIdNumber(answer)}.`,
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
        `Asal pembagi 8: karena 1.000 \u00f7 8 = 125, mengali 125 sama dengan membagi 8 lalu mengali 1.000.`,
        `Bagi ${n} dengan 8 lebih dulu: ${n} \u00f7 8 = ${q}.`,
        `Tempel tiga nol (\u00d7 1.000) \u2192 ${formatIdNumber(answer)}.`,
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
      `Ubah 99 menjadi (100 - 1) agar tidak mengalikan 9 dua kali.`,
      `Hitung ${n} \u00d7 100 = ${formatIdNumber(n * 100)}.`,
      `Kurangkan ${n} sebanyak 1 kali: ${formatIdNumber(n * 100)} - ${n} = ${formatIdNumber(answer)}.`,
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
          `Membagi 5 sama persis dengan mengali 2/10 (karena 1/5 = 2/10 = 0,2).`,
          `Langkah 1 (kali 2): ${dividend} x 2 = ${dividend * 2}.`,
          `Langkah 2 (bagi 10, buang satu angka 0 di belakang): ${dividend * 2} : 10 = ${q}.`,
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
          `Membagi 25 sama dengan mengali 4/100 (karena 25 x 4 = 100, jadi 1/25 = 4/100).`,
          `Langkah 1 (kali 4): ${formatIdNumber(dividend)} x 4 = ${formatIdNumber(dividend * 4)}.`,
          `Langkah 2 (bagi 100, buang dua nol di belakang): ${formatIdNumber(dividend * 4)} : 100 = ${q}.`,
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
          `Ambil angka sebelum ekor 5 yaitu puluhan n = ${prefix} (asal rumus 100 \u00d7 n(n + 1) + 25).`,
          `Kalikan ${prefix} dengan kakaknya (${prefix} + 1 = ${prefix + 1}): ${prefix} \u00d7 ${prefix + 1} = ${prefix * (prefix + 1)} ratusan.`,
          `Tempel ekor 5^2 = 25 tepat di belakangnya \u2192 ${formatIdNumber(answer)}.`,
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
          `Gunakan patokan 50^2 = 2.500 (jangkar ratusan 25). Jarak ${n} terhadap 50 adalah ${signText}.`,
          `Hitung bagian ratusan: 25 ${signText} = ${25 + offset} (= ${formatIdNumber((25 + offset) * 100)}).`,
          `Tulis kuadrat jarak ${absD}^2 sebagai 2 digit (${String(absD * absD).padStart(2, "0")}) lalu gabung \u2192 ${formatIdNumber(answer)}.`,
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
        `Cari jarak ${n} ke 100: d = 100 - ${n} = ${d}.`,
        `Kurangkan kembali ${d} dari ${n} (asal rumus 100 - 2d): ${n} - ${d} = ${n - d} ratusan.`,
        `Hitung ${d}^2 tepat 2 digit (${String(d * d).padStart(2, "0")}) lalu gabung \u2192 ${formatIdNumber(answer)}.`,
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
        `Patokan 50^2 = 2.500 (jangkar ratusan 25). Jarak ${n} ke 50 adalah ${signText}.`,
        `Bagian ratusan: 25 ${signText} = ${25 + offset}.`,
        `Bagian 2 digit akhir: ${absD}^2 = ${absD * absD} \u2192 gabungkan menjadi ${formatIdNumber(answer)}.`,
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
          `Ingat definisi faktorial: ${n}! adalah perkalian turun dari ${n} sampai 1, jadi ${n}! = ${n} x ${n - 1} x ${n - 2}!.`,
          `Tulis sebagai pecahan: (${n} x ${n - 1} x ${n - 2}!) / ${n - 2}!.`,
          `Faktor ${n - 2}! muncul di pembilang dan penyebut, jadi habis dicoret (= 1).`,
          `Tersisa dua suku teratas: ${n} x ${n - 1} = ${formatIdNumber(answer)}.`,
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
        `Buka ${n}! tepat sampai berhenti di ${n - 2}!: (${n} x ${n - 1} x ${n - 2}!) \u00f7 (${n - 2}! \u00d7 2!).`,
        `Coret ${n - 2}! di atas dan bawah, lalu ganti 2! = 2 x 1 = 2 \u2192 (${n} x ${n - 1}) \u00f7 2.`,
        `Karena ${n} dan ${n - 1} berurutan, salah satunya pasti genap; bagi 2 bilangan genapnya dulu agar angkanya kecil \u2192 ${formatIdNumber(answer)}.`,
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
        `Uraikan ${n}! berhenti di ${n - 3}!: (${n} x ${n - 1} x ${n - 2} x ${n - 3}!) \u00f7 (${n - 3}! \u00d7 3!).`,
        `Coret ${n - 3}! di atas dan bawah, dan ingat 3! = 3 x 2 x 1 = 6 \u2192 (${n} x ${n - 1} x ${n - 2}) \u00f7 6.`,
        `Bagi salah satu faktor atau pasangan faktor dengan 6 dulu sebelum dikali \u2192 ${formatIdNumber(answer)}.`,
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
  const midRoot = tens * 10 + 5;
  const isLarge = left >= threshold;
  const chosenUnit = isLarge ? largeCand : smallCand;
  const cmpSymbol = isLarge ? "\u2265" : "<";
  const cmpWord = isLarge
    ? `pilih kandidat besar (${largeCand})`
    : `pilih kandidat kecil (${smallCand})`;

  return {
    trickTitle: "Pisah 2 Digit + Uji Titik Tengah",
    trickSteps: [
      `Pisah 2 digit kanan (karena 10^2 = 100): menjadi blok kiri ${left} dan kanan ${rightStr}.`,
      `Cari kuadrat terbesar \u2264 ${left}: ${tens}^2 = ${tens * tens} \u2264 ${left} < ${(tens + 1) ** 2}, jadi puluhan = ${tens}.`,
      `Digit ekor ${lastDigit} muncul dari ${smallCand}^2 = ${smallCand * smallCand} atau ${largeCand}^2 = ${largeCand * largeCand} (kandidat satuan: ${smallCand} atau ${largeCand}).`,
      `Uji titik tengah ${midRoot}^2 lewat ${tens} \u00d7 (${tens} + 1) = ${threshold}: karena ${left} ${cmpSymbol} ${threshold}, ${cmpWord} \u2192 ${tens}${chosenUnit} = ${n}.`,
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
      `Pisah 3 digit kanan (karena 10^3 = 1.000): menjadi blok kiri ${left} dan kanan ${rightStr}.`,
      `Kubik terbesar \u2264 ${left} adalah ${tens}^3 = ${tens ** 3} \u2264 ${left} < ${(tens + 1) ** 3}, jadi puluhan = ${tens}.`,
      flipped
        ? `Pada kubik, hanya 2 \u2194 8 dan 3 \u2194 7 yang bertukar ekor: ekor ${cubeLastDigit} menjadi ${ones}, gabung \u2192 ${n}.`
        : `Ekor ${cubeLastDigit} selalu tetap sama menjadi satuan ${ones}, gabung puluhan dan satuan \u2192 ${n}.`,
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
      `Terjemahkan persen istimewa: ${pct.label} sama tepat dengan pecahan ${pct.num}/${pct.den}.`,
      `Bagi bilangan basis dengan penyebut terlebih dahulu agar angkanya mengecil: ${formatIdNumber(base)} \u00f7 ${pct.den} = ${k}.`,
      `Kalikan hasil bagi dengan pembilang: ${k} \u00d7 ${pct.num} = ${formatIdNumber(answer)}.`,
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
    trickTitle: "Pangkat Pecahan (Akar Penyebut Dulu, Lalu Pangkat Pembilang)",
    trickSteps: [
      `Penyebut q = ${f.q} (angka bawah pecahan) artinya ambil akar pangkat ${f.q}: ${rootWord}.`,
      `Karena ${f.root}^${f.q} = ${f.base}, maka hasil akarnya = ${f.root}.`,
      `Pembilang p = ${f.p} (angka atas) memangkatkan hasilnya: ${f.root}^${f.p} = ${formatIdNumber(f.ans)}.`,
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
        `Kenali bentuk pembilang adalah selisih dua kuadrat: a^2 - b^2 dengan a = ${a} dan b = ${b}.`,
        `Faktorkan pakai identitas a^2 - b^2 = (a + b)(a - b) \u2192 (${a} + ${b})(${a} - ${b}).`,
        `Perhatikan penyebutnya ${diff} ternyata persis sama dengan (${a} - ${b}), jadi coret keduanya!`,
        `Tersisa (${a} + ${b}) = ${ans}.`,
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
        `Kenali pembilang memakai bentuk a^2 - b^2 dengan a = ${a} dan b = ${b}.`,
        `Faktorkan menjadi (${a} + ${b})(${a} - ${b}). Penyebutnya ${sum} persis sama dengan (${a} + ${b}).`,
        `Coret faktor (${a} + ${b}) = ${sum} di atas dan bawah \u2192 tersisa (${a} - ${b}) = ${ans}.`,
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
