import type {
  AssessmentCategory,
  AssessmentCategoryKey,
  ExerciseDomain,
  ExerciseDomainKey,
  PrototypeCardVariant,
} from "../types";

export const CARD_VARIANTS: PrototypeCardVariant[] = [
  "c-red",
  "c-navy",
  "c-pearl",
  "c-milk",
  "sf",
];

export function getCardVariant(index: number): PrototypeCardVariant {
  return CARD_VARIANTS[index % CARD_VARIANTS.length];
}

const EXERCISE_DOMAIN_VARIANT: Record<ExerciseDomainKey, PrototypeCardVariant> = {
  CPNS_TWK: "c-red",
  CPNS_TIU: "c-navy",
  CPNS_TKP: "c-pearl",
  BUMN_AKHLAK: "c-red",
  LPDP_Scholastic: "c-navy",
  PCPM_BI: "c-navy",
  English_Proficiency: "c-milk",
  Business_Economics: "c-milk",
  General_Knowledge: "c-pearl",
};

const ASSESSMENT_CATEGORY_VARIANT: Record<AssessmentCategoryKey, PrototypeCardVariant> = {
  Government_BUMN: "c-red",
  Premium_Comprehensive: "c-red",
  LPDP_Scholastic: "c-navy",
  Bank_Indonesia: "c-navy",
  Cognitive_Screening: "c-navy",
  Comprehensive_Aptitude: "c-navy",
  English_Proficiency: "c-milk",
  Domain_Expertise: "c-milk",
  Applied_Reasoning: "c-milk",
  Psychometric_Behavioral: "c-pearl",
};

/**
 * Returns a deterministic semantic glass variant per domain/category.
 * Alternates odd cards with neutral frosted `.sf` when stacked in the same domain
 * so consecutive cards keep depth contrast while preserving domain color grammar.
 */
export function getExerciseDomainVariant(
  domainKey: ExerciseDomainKey,
  stackIndex = 0,
): PrototypeCardVariant {
  const base = EXERCISE_DOMAIN_VARIANT[domainKey] ?? "c-navy";
  return stackIndex % 2 === 1 ? "sf" : base;
}

export function getAssessmentCategoryVariant(
  categoryKey: AssessmentCategoryKey,
  stackIndex = 0,
): PrototypeCardVariant {
  const base = ASSESSMENT_CATEGORY_VARIANT[categoryKey] ?? "c-red";
  return stackIndex % 2 === 1 ? "sf" : base;
}

export const EXERCISE_DOMAINS: ExerciseDomain[] = [
  {
    key: "CPNS_TWK",
    label: "SKD CPNS: TWK (5 Pilar Kebangsaan)",
    shortLabel: "TWK CPNS",
    topics: [
      {
        type: "National Foundation",
        title: "TWK Nasionalisme & Pancasila",
        desc: "Pengamalan nilai Pancasila, wawasan nusantara, dan fondasi kebangsaan.",
        level: "Dasar",
        defaultQuestions: 15,
        defaultMinutes: 12,
      },
      {
        type: "TWK Integritas",
        title: "TWK Integritas & Anti-Korupsi",
        desc: "Studi kasus HOTS UU Tipikor, gratifikasi (30 hari kerja KPK), 9 nilai integritas, benturan kepentingan, dan netralitas ASN.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 12,
      },
      {
        type: "Government & Public Administration",
        title: "TWK Pilar Negara & UUD 1945",
        desc: "Sistem ketatanegaraan UUD NRI 1945, NKRI, Bhinneka Tunggal Ika, dan tata kelola publik.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 12,
      },
      {
        type: "Indonesian History",
        title: "TWK Sejarah & Bela Negara",
        desc: "Sejarah pergerakan nasional, perjuangan kemerdekaan, dan sikap bela negara.",
        level: "Dasar",
        defaultQuestions: 15,
        defaultMinutes: 12,
      },
      {
        type: "Bahasa Indonesia",
        title: "TWK Bahasa Indonesia (EYD V)",
        desc: "Kebahasaan EYD V, kalimat efektif, gagasan utama, evaluasi, dan refleksi teks kebangsaan.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 12,
      },
    ],
  },
  {
    key: "CPNS_TIU",
    label: "SKD CPNS: TIU (Verbal, Numerik & Figural)",
    shortLabel: "TIU CPNS",
    topics: [
      {
        type: "Verbal Reasoning",
        title: "TIU Verbal: Analogi, Sinonim & Antonim",
        desc: "Hubungan kata, analogi verbal, sinonim, antonim, dan pemahaman wacana.",
        level: "Dasar",
        defaultQuestions: 15,
        defaultMinutes: 12,
      },
      {
        type: "Logical Reasoning",
        title: "TIU Verbal: Silogisme & Logika",
        desc: "Penarikan kesimpulan deduktif, silogisme premis majemuk, dan penalaran induktif.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 15,
      },
      {
        type: "Penalaran Analitis & Data",
        title: "TIU Verbal: Penalaran Analitis & Data",
        desc: "Logika jadwal rapat, urutan posisi, denah meja bundar, deduksi tabel, grafik batang, dan proporsi diagram.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 18,
      },
      {
        type: "Quantitative Reasoning",
        title: "TIU Numerik: Berhitung & Deret Angka",
        desc: "Operasi aritmatika cepat, pecahan, persentase, dan pola deret angka.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 15,
      },
      {
        type: "TIU Perbandingan Kuantitatif",
        title: "TIU Numerik: Perbandingan X vs Y",
        desc: "Perbandingan kuantitas X vs Y, perbandingan berbalik nilai, laju kerja bersama, kecepatan relatif, dan peluang.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 18,
      },
      {
        type: "Aljabar",
        title: "TIU Numerik: Aljabar Visual & Persamaan",
        desc: "Simbol persamaan, grid penjumlahan, timbangan seimbang, perbandingan batang, dan soal cerita linear.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 18,
      },
      {
        type: "Abstract Reasoning",
        title: "TIU Figural: Analogi & Serial Gambar",
        desc: "Analogi figural, serial pola bangun datar, dan penalaran matriks visual.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 12,
      },
      {
        type: "TIU Figural Spasial",
        title: "TIU Figural: Ketidaksamaan & Spasial 3D",
        desc: "Ketidaksamaan 5 gambar (rotasi 2D vs cermin, poligon, sudut relatif) dan jaring-jaring kubus 3D terverifikasi.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 15,
      },
      {
        type: "Numerical Matrix",
        title: "TIU Figural: Matriks Angka 3x3",
        desc: "Matriks angka 3x3 dan aturan aritmatika baris-kolom tingkat lanjut.",
        level: "Lanjut",
        defaultQuestions: 15,
        defaultMinutes: 15,
      },
    ],
  },
  {
    key: "CPNS_TKP",
    label: "SKD CPNS: TKP (Skala Berbobot 1-5)",
    shortLabel: "TKP CPNS",
    topics: [
      {
        type: "Work Personality",
        title: "TKP Pelayanan Publik & Sosial Budaya",
        desc: "Orientasi layanan warga yang responsif, ramah, adil, dan adaptif terhadap keberagaman.",
        level: "Dasar",
        defaultQuestions: 15,
        defaultMinutes: 12,
      },
      {
        type: "Behavioral Competencies",
        title: "TKP Profesionalisme & Jejaring Kerja",
        desc: "Kompetensi profesional ASN, akuntabilitas target kerja, dan kolaborasi lintas unit.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 12,
      },
      {
        type: "Situational Judgement",
        title: "TKP Dilema Situasional ASN (SJT)",
        desc: "Pengambilan keputusan strategis dalam skenario dilema etika dan operasional birokrasi.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 15,
      },
      {
        type: "TKP Anti-Radikalisme",
        title: "TKP Anti-Radikalisme",
        desc: "Penanganan hoaks SARA, toleransi kerja, deteksi dini intoleransi, dan komitmen Pancasila skala 1-5.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 15,
      },
      {
        type: "TKP TIK & Layanan Digital",
        title: "TKP TIK & Layanan Digital ASN",
        desc: "Adaptasi SPBE/arsip elektronik, keamanan siber & UU PDP, verifikasi TTE, dan layanan digital inklusif.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 15,
      },
    ],
  },
  {
    key: "BUMN_AKHLAK",
    label: "RBB BUMN & Core Values AKHLAK",
    shortLabel: "BUMN & AKHLAK",
    topics: [
      {
        type: "Core Values AKHLAK",
        title: "Core Values AKHLAK BUMN",
        desc: "Skenario otentik 6 nilai utama BUMN (Amanah, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif) skala 1-5.",
        level: "Dasar",
        defaultQuestions: 15,
        defaultMinutes: 12,
      },
      {
        type: "Attention to Detail",
        title: "Ketelitian & Verifikasi Data TKD",
        desc: "Kecepatan verifikasi kode, ledger data, simbol-angka, dan akurasi audit administratif.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 10,
      },
      {
        type: "Problem Solving",
        title: "Learning Agility & Problem Solving",
        desc: "Pemecahan masalah terstruktur, adaptasi situasi baru, dan pengambilan keputusan cepat.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 15,
      },
      {
        type: "Case Reasoning",
        title: "Studi Kasus Bisnis & Manajerial",
        desc: "Analisis kasus operasional korporasi, prioritas proyek, dan penalaran bisnis kontekstual.",
        level: "Lanjut",
        defaultQuestions: 15,
        defaultMinutes: 15,
      },
    ],
  },
  {
    key: "LPDP_Scholastic",
    label: "TBS LPDP",
    shortLabel: "TBS LPDP",
    topics: [
      {
        type: "TBS Penalaran Verbal",
        title: "TBS Penalaran Verbal",
        desc: "Analogi akademik, logika analitis, dan critical reasoning wacana.",
        level: "Menengah",
        defaultQuestions: 23,
        defaultMinutes: 30,
      },
      {
        type: "TBS Penalaran Kuantitatif",
        title: "TBS Penalaran Kuantitatif",
        desc: "Kecukupan data (Data Sufficiency), P vs Q, aljabar, dan deret LPDP.",
        level: "Lanjut",
        defaultQuestions: 25,
        defaultMinutes: 40,
      },
      {
        type: "TBS Pemecahan Masalah",
        title: "TBS Pemecahan Masalah",
        desc: "Analisis kasus multidimensi berbasis grafik, tabel, dan data kuantitatif.",
        level: "Lanjut",
        defaultQuestions: 12,
        defaultMinutes: 20,
      },
    ],
  },
  {
    key: "PCPM_BI",
    label: "PCPM Bank Indonesia",
    shortLabel: "PCPM BI",
    topics: [
      {
        type: "BI Essential",
        title: "BI Essential & Mandat Bank Sentral",
        desc: "Pengetahuan dasar kebanksentralan, tugas utama, dan mandat Bank Indonesia.",
        level: "Dasar",
        defaultQuestions: 15,
        defaultMinutes: 12,
      },
      {
        type: "BI Institutional Framework",
        title: "Kelembagaan & Tata Kelola BI",
        desc: "Struktur kelembagaan, independensi, akuntabilitas, dan Dewan Gubernur BI.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 15,
      },
      {
        type: "Monetary Policy",
        title: "Kebijakan Moneter & Inflasi",
        desc: "Transmisi kebijakan moneter, BI-Rate, inflasi, dan stabilitas nilai Rupiah.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 15,
      },
      {
        type: "Macroprudential Policy",
        title: "Kebijakan Makroprudensial",
        desc: "Stabilitas sistem keuangan, risiko sistemik, dan intermediasi makroprudensial.",
        level: "Lanjut",
        defaultQuestions: 15,
        defaultMinutes: 15,
      },
      {
        type: "Payment Systems",
        title: "Sistem Pembayaran (QRIS & BI-FAST)",
        desc: "Sistem pembayaran nasional, BI-FAST, QRIS, SNAP, dan digitalisasi rupiah.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 12,
      },
      {
        type: "BI Strategic Role",
        title: "Peran Strategis Bank Indonesia",
        desc: "Sinergi bauran kebijakan bank sentral dalam transformasi ekonomi nasional.",
        level: "Lanjut",
        defaultQuestions: 15,
        defaultMinutes: 15,
      },
    ],
  },
  {
    key: "English_Proficiency",
    label: "Bahasa Inggris (BUMN, LPDP & PCPM)",
    shortLabel: "Bahasa Inggris",
    topics: [
      {
        type: "Grammar & Structure",
        title: "Structure & Written Expression",
        desc: "Tata bahasa Inggris akademik, tenses, klausa, dan struktur kalimat baku.",
        level: "Dasar",
        defaultQuestions: 15,
        defaultMinutes: 12,
      },
      {
        type: "Vocabulary & Usage",
        title: "Academic Vocabulary & Usage",
        desc: "Penguasaan kosakata akademik, kolokasi, dan ketepatan konteks kalimat.",
        level: "Dasar",
        defaultQuestions: 15,
        defaultMinutes: 10,
      },
      {
        type: "Reading Comprehension",
        title: "Reading Comprehension",
        desc: "Pemahaman teks bacaan analitis, inferensi, dan gagasan utama berbahasa Inggris.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 15,
      },
      {
        type: "Writing & Expression",
        title: "Error Recognition & Writing",
        desc: "Deteksi kesalahan tata bahasa, koherensi paragraf, dan komposisi tertulis.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 12,
      },
      {
        type: "Business English",
        title: "Business English",
        desc: "Bahasa Inggris profesional dalam korespondensi, laporan, dan komunikasi bisnis.",
        level: "Lanjut",
        defaultQuestions: 15,
        defaultMinutes: 15,
      },
    ],
  },
  {
    key: "Business_Economics",
    label: "Ekonomi, Akuntansi & Tata Kelola",
    shortLabel: "Ekonomi & Bisnis",
    topics: [
      {
        type: "Fundamental Economics",
        title: "Ekonomi Mikro & Makro",
        desc: "Permintaan-penawaran, elastisitas, PDB, kebijakan fiskal, dan makroekonomi.",
        level: "Dasar",
        defaultQuestions: 15,
        defaultMinutes: 15,
      },
      {
        type: "Accounting Principles",
        title: "Prinsip Akuntansi & Laporan",
        desc: "Persamaan akuntansi, neraca, laba rugi, arus kas, dan rasio keuangan dasar.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 15,
      },
      {
        type: "Corporate Governance",
        title: "Good Corporate Governance (GCG)",
        desc: "Prinsip TARIF, manajemen risiko, etika korporasi, dan pengendalian internal.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 12,
      },
      {
        type: "Business Law",
        title: "Hukum Bisnis & Korporasi",
        desc: "Hukum perikatan, perseroan terbatas, persaingan usaha, dan regulasi bisnis.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 12,
      },
      {
        type: "Contemporary Issues",
        title: "Isu Fiskal & Ekonomi Terkini",
        desc: "Dinamika APBN, transisi energi, geopolitik dagang, dan isu ekonomi global.",
        level: "Lanjut",
        defaultQuestions: 15,
        defaultMinutes: 15,
      },
    ],
  },
  {
    key: "General_Knowledge",
    label: "Wawasan Global & Sains",
    shortLabel: "Wawasan Global",
    topics: [
      {
        type: "World Geography & Events",
        title: "Geografi & Geopolitik Dunia",
        desc: "Geografi strategis, organisasi internasional, dan dinamika geopolitik global.",
        level: "Dasar",
        defaultQuestions: 15,
        defaultMinutes: 12,
      },
      {
        type: "Science & Technology Basics",
        title: "Sains & Teknologi Terapan",
        desc: "Konsep dasar sains terapan, energi, lingkungan, dan teknologi modern.",
        level: "Menengah",
        defaultQuestions: 15,
        defaultMinutes: 12,
      },
    ],
  },
];

const SKD_CPNS_2026_CATEGORIES: string[] = [
  "National Foundation",
  "TWK Integritas",
  "Government & Public Administration",
  "Indonesian History",
  "Bahasa Indonesia",
  "Verbal Reasoning",
  "Quantitative Reasoning",
  "TIU Perbandingan Kuantitatif",
  "Logical Reasoning",
  "Abstract Reasoning",
  "TIU Figural Spasial",
  "Work Personality",
  "Behavioral Competencies",
  "Situational Judgement",
  "TKP Anti-Radikalisme",
  "TKP TIK & Layanan Digital",
];

const SKD_CPNS_2026_QUOTAS: Record<string, number> = {
  "National Foundation": 6,
  "TWK Integritas": 6,
  "Government & Public Administration": 6,
  "Indonesian History": 6,
  "Bahasa Indonesia": 6,
  "Verbal Reasoning": 7,
  "Quantitative Reasoning": 6,
  "TIU Perbandingan Kuantitatif": 5,
  "Logical Reasoning": 6,
  "Abstract Reasoning": 6,
  "TIU Figural Spasial": 5,
  "Work Personality": 10,
  "Behavioral Competencies": 9,
  "Situational Judgement": 10,
  "TKP Anti-Radikalisme": 8,
  "TKP TIK & Layanan Digital": 8,
};

export const ASSESSMENT_CATEGORIES: AssessmentCategory[] = [
  {
    key: "LPDP_Scholastic",
    label: "Tes Bakat Skolastik LPDP",
    shortLabel: "TBS LPDP",
    description: "Simulasi TBS Beasiswa LPDP (60 soal · 90 menit · skala 0-300).",
    batteries: [
      {
        type: "Simulasi Penuh TBS LPDP",
        title: "Simulasi Penuh TBS LPDP",
        desc: "Simulasi lengkap TBS LPDP mencakup Verbal (23), Kuantitatif (25), dan Pemecahan Masalah (12).",
        defaultQuestions: 60,
        defaultMinutes: 90,
        passingScore: 55,
        exerciseCategories: [
          "TBS Penalaran Verbal",
          "TBS Penalaran Kuantitatif",
          "TBS Pemecahan Masalah",
        ],
        categoryQuotas: {
          "TBS Penalaran Verbal": 23,
          "TBS Penalaran Kuantitatif": 25,
          "TBS Pemecahan Masalah": 12,
        },
      },
      {
        type: "TBS LPDP - Penalaran Verbal",
        title: "TBS Penalaran Verbal",
        desc: "Simulasi khusus subtes Penalaran Verbal LPDP (23 soal · 30 menit).",
        defaultQuestions: 23,
        defaultMinutes: 30,
        passingScore: 60,
        exerciseCategories: ["TBS Penalaran Verbal"],
      },
      {
        type: "TBS LPDP - Penalaran Kuantitatif",
        title: "TBS Penalaran Kuantitatif",
        desc: "Simulasi khusus Data Sufficiency, P vs Q, dan kuantitatif LPDP (25 soal · 40 menit).",
        defaultQuestions: 25,
        defaultMinutes: 40,
        passingScore: 60,
        exerciseCategories: ["TBS Penalaran Kuantitatif"],
      },
      {
        type: "TBS LPDP - Pemecahan Masalah",
        title: "TBS Pemecahan Masalah",
        desc: "Simulasi khusus studi kasus & analisis grafik TBS LPDP (12 soal · 20 menit).",
        defaultQuestions: 12,
        defaultMinutes: 20,
        passingScore: 60,
        exerciseCategories: ["TBS Pemecahan Masalah"],
      },
    ],
  },
  {
    key: "Government_BUMN",
    label: "CPNS, BUMN & Kedinasan",
    shortLabel: "CPNS · BUMN · Kedinasan",
    description: "Tryout SKD CPNS Paket 1-3 (330 soal unik), simulasi CAT SKD (TWK, TIU, TKP), BUMN, dan Kedinasan.",
    batteries: [
      {
        type: "Tryout SKD CPNS Paket 1 (110 Soal)",
        title: "Tryout SKD CPNS Paket 1 (110 Soal)",
        desc: "Paket 1 dari 3 (330 soal unik tanpa duplikat). 30 TWK, 35 TIU, dan 45 TKP dalam 100 menit sesuai format CAT.",
        defaultQuestions: 110,
        defaultMinutes: 100,
        passingScore: 68,
        tryoutPackageIndex: 1,
        exerciseCategories: SKD_CPNS_2026_CATEGORIES,
        categoryQuotas: SKD_CPNS_2026_QUOTAS,
      },
      {
        type: "Tryout SKD CPNS Paket 2 (110 Soal)",
        title: "Tryout SKD CPNS Paket 2 (110 Soal)",
        desc: "Paket 2 dari 3 (100% soal berbeda dari Paket 1 & 3). 30 TWK, 35 TIU, dan 45 TKP dalam 100 menit sesuai format CAT.",
        defaultQuestions: 110,
        defaultMinutes: 100,
        passingScore: 68,
        tryoutPackageIndex: 2,
        exerciseCategories: SKD_CPNS_2026_CATEGORIES,
        categoryQuotas: SKD_CPNS_2026_QUOTAS,
      },
      {
        type: "Tryout SKD CPNS Paket 3 (110 Soal)",
        title: "Tryout SKD CPNS Paket 3 (110 Soal)",
        desc: "Paket 3 dari 3 (100% soal berbeda dari Paket 1 & 2). 30 TWK, 35 TIU, dan 45 TKP dalam 100 menit sesuai format CAT.",
        defaultQuestions: 110,
        defaultMinutes: 100,
        passingScore: 68,
        tryoutPackageIndex: 3,
        exerciseCategories: SKD_CPNS_2026_CATEGORIES,
        categoryQuotas: SKD_CPNS_2026_QUOTAS,
      },
      {
        type: "Simulasi Penuh SKD CPNS (110 Soal)",
        title: "Simulasi Penuh SKD CPNS Acak (110 Soal)",
        desc: "Mode acak pintar 110 soal dalam 100 menit yang memprioritaskan soal belum dikerjakan lintas 16 topik TWK, TIU, dan TKP.",
        defaultQuestions: 110,
        defaultMinutes: 100,
        passingScore: 68,
        exerciseCategories: SKD_CPNS_2026_CATEGORIES,
        categoryQuotas: SKD_CPNS_2026_QUOTAS,
      },
      {
        type: "Seleksi Kompetensi Dasar (SKD)",
        title: "Simulasi Ringkas SKD CPNS (50 Soal)",
        desc: "Latihan proporsional 50 soal dalam 45 menit: 14 TWK, 16 TIU, dan 20 TKP mencakup seluruh 16 topik SKD CPNS 2026.",
        defaultQuestions: 50,
        defaultMinutes: 45,
        passingScore: 70,
        exerciseCategories: SKD_CPNS_2026_CATEGORIES,
        categoryQuotas: {
          "National Foundation": 3,
          "TWK Integritas": 3,
          "Government & Public Administration": 3,
          "Indonesian History": 2,
          "Bahasa Indonesia": 3,
          "Verbal Reasoning": 3,
          "Quantitative Reasoning": 3,
          "TIU Perbandingan Kuantitatif": 2,
          "Logical Reasoning": 3,
          "Abstract Reasoning": 3,
          "TIU Figural Spasial": 2,
          "Work Personality": 4,
          "Behavioral Competencies": 4,
          "Situational Judgement": 4,
          "TKP Anti-Radikalisme": 4,
          "TKP TIK & Layanan Digital": 4,
        },
      },
      {
        type: "Simulasi SKD Kedinasan (110 Soal)",
        title: "Simulasi SKD Kedinasan (110 Soal)",
        desc: "Simulasi penuh 110 soal dalam 100 menit (30 TWK, 35 TIU berbobot analitis/figural tinggi, 45 TKP) untuk persiapan Sekolah Kedinasan.",
        defaultQuestions: 110,
        defaultMinutes: 100,
        passingScore: 70,
        exerciseCategories: [
          "National Foundation",
          "TWK Integritas",
          "Government & Public Administration",
          "Indonesian History",
          "Bahasa Indonesia",
          "Verbal Reasoning",
          "Quantitative Reasoning",
          "TIU Perbandingan Kuantitatif",
          "Logical Reasoning",
          "Abstract Reasoning",
          "TIU Figural Spasial",
          "Numerical Matrix",
          "Work Personality",
          "Behavioral Competencies",
          "Situational Judgement",
          "TKP Anti-Radikalisme",
          "TKP TIK & Layanan Digital",
        ],
        categoryQuotas: {
          "National Foundation": 6,
          "TWK Integritas": 6,
          "Government & Public Administration": 6,
          "Indonesian History": 6,
          "Bahasa Indonesia": 6,
          "Verbal Reasoning": 6,
          "Quantitative Reasoning": 6,
          "TIU Perbandingan Kuantitatif": 5,
          "Logical Reasoning": 5,
          "Abstract Reasoning": 5,
          "TIU Figural Spasial": 4,
          "Numerical Matrix": 4,
          "Work Personality": 10,
          "Behavioral Competencies": 9,
          "Situational Judgement": 10,
          "TKP Anti-Radikalisme": 8,
          "TKP TIK & Layanan Digital": 8,
        },
      },
      {
        type: "Simulasi BUMN Tahap 1",
        title: "Simulasi BUMN Tahap 1 (TKD, AKHLAK & TWK)",
        desc: "Paket terstruktur 80 soal dalam 70 menit: 40 soal TKD, 26 soal Core Values AKHLAK & sikap kerja, serta 14 soal Wawasan Kebangsaan.",
        defaultQuestions: 80,
        defaultMinutes: 70,
        passingScore: 72,
        exerciseCategories: [
          "Verbal Reasoning",
          "Quantitative Reasoning",
          "Logical Reasoning",
          "Abstract Reasoning",
          "Attention to Detail",
          "Core Values AKHLAK",
          "Work Personality",
          "Behavioral Competencies",
          "National Foundation",
          "Indonesian History",
        ],
        categoryQuotas: {
          "Verbal Reasoning": 10,
          "Quantitative Reasoning": 10,
          "Logical Reasoning": 8,
          "Abstract Reasoning": 7,
          "Attention to Detail": 5,
          "Core Values AKHLAK": 10,
          "Work Personality": 8,
          "Behavioral Competencies": 8,
          "National Foundation": 8,
          "Indonesian History": 6,
        },
      },
      {
        type: "Simulasi BUMN Tahap 2",
        title: "Simulasi BUMN Tahap 2 (Inggris & Learning Agility)",
        desc: "Paket lanjutan 60 soal dalam 55 menit: 40 soal Bahasa Inggris (Reading, Grammar, Vocab, Business) dan 20 soal Learning Agility.",
        defaultQuestions: 60,
        defaultMinutes: 55,
        passingScore: 72,
        exerciseCategories: [
          "Reading Comprehension",
          "Grammar & Structure",
          "Vocabulary & Usage",
          "Business English",
          "Situational Judgement",
          "Problem Solving",
          "Case Reasoning",
        ],
        categoryQuotas: {
          "Reading Comprehension": 12,
          "Grammar & Structure": 12,
          "Vocabulary & Usage": 10,
          "Business English": 6,
          "Situational Judgement": 10,
          "Problem Solving": 5,
          "Case Reasoning": 5,
        },
      },
      {
        type: "BUMN Comprehensive Selection",
        title: "Simulasi Ringkas Terpadu BUMN (45 Soal)",
        desc: "Latihan ringkas 45 soal gabungan TKD BUMN, nilai inti kerja, wawasan kebangsaan, dan ketelitian data.",
        defaultQuestions: 45,
        defaultMinutes: 40,
        passingScore: 72,
        exerciseCategories: [
          "Verbal Reasoning",
          "Quantitative Reasoning",
          "Logical Reasoning",
          "National Foundation",
          "Work Personality",
          "Attention to Detail",
        ],
        categoryQuotas: {
          "Verbal Reasoning": 8,
          "Quantitative Reasoning": 8,
          "Logical Reasoning": 7,
          "National Foundation": 7,
          "Work Personality": 9,
          "Attention to Detail": 6,
        },
      },
      {
        type: "Tes Wawasan Kebangsaan (TWK)",
        title: "TWK Pendalaman (30 Soal)",
        desc: "Pendalaman 5 pilar TWK: Nasionalisme, Integritas, UUD 1945, Bela Negara, dan Bahasa Indonesia.",
        defaultQuestions: 30,
        defaultMinutes: 25,
        passingScore: 65,
        exerciseCategories: [
          "National Foundation",
          "TWK Integritas",
          "Government & Public Administration",
          "Indonesian History",
          "Bahasa Indonesia",
        ],
        categoryQuotas: {
          "National Foundation": 6,
          "TWK Integritas": 6,
          "Government & Public Administration": 6,
          "Indonesian History": 6,
          "Bahasa Indonesia": 6,
        },
      },
      {
        type: "Tes Intelegensia Umum (TIU)",
        title: "TIU Lengkap (35 Soal)",
        desc: "Penguasaan verbal, numerik, perbandingan kuantitatif X vs Y, silogisme, figural spasial, dan matriks angka.",
        defaultQuestions: 35,
        defaultMinutes: 30,
        passingScore: 70,
        exerciseCategories: [
          "Verbal Reasoning",
          "Quantitative Reasoning",
          "TIU Perbandingan Kuantitatif",
          "Logical Reasoning",
          "Abstract Reasoning",
          "TIU Figural Spasial",
          "Numerical Matrix",
        ],
        categoryQuotas: {
          "Verbal Reasoning": 6,
          "Quantitative Reasoning": 6,
          "TIU Perbandingan Kuantitatif": 5,
          "Logical Reasoning": 5,
          "Abstract Reasoning": 5,
          "TIU Figural Spasial": 4,
          "Numerical Matrix": 4,
        },
      },
      {
        type: "Tes Karakteristik Pribadi (TKP)",
        title: "TKP 6 Aspek (45 Soal)",
        desc: "Latihan skala 1-5 mencakup Pelayanan Publik, Jejaring Kerja, Sosial Budaya, TIK, Profesionalisme, dan Anti-Radikalisme.",
        defaultQuestions: 45,
        defaultMinutes: 40,
        passingScore: 74,
        exerciseCategories: [
          "Work Personality",
          "Behavioral Competencies",
          "Situational Judgement",
          "TKP Anti-Radikalisme",
          "TKP TIK & Layanan Digital",
        ],
        categoryQuotas: {
          "Work Personality": 10,
          "Behavioral Competencies": 9,
          "Situational Judgement": 10,
          "TKP Anti-Radikalisme": 8,
          "TKP TIK & Layanan Digital": 8,
        },
      },
    ],
  },
  {
    key: "Bank_Indonesia",
    label: "PCPM Bank Indonesia",
    shortLabel: "PCPM BI",
    description: "Simulasi khusus seleksi PCPM Bank Indonesia dengan proporsi subtes terukur.",
    batteries: [
      {
        type: "PCPM - Tes Potensi Dasar",
        title: "PCPM Tes Potensi Dasar",
        desc: "Simulasi TPD 60 soal mencakup verbal, kuantitatif, logika, figural, dan penalaran analitis data.",
        defaultQuestions: 60,
        defaultMinutes: 50,
        passingScore: 75,
        exerciseCategories: [
          "Verbal Reasoning",
          "Quantitative Reasoning",
          "Logical Reasoning",
          "Abstract Reasoning",
          "Penalaran Analitis & Data",
        ],
        categoryQuotas: {
          "Verbal Reasoning": 14,
          "Quantitative Reasoning": 14,
          "Logical Reasoning": 12,
          "Abstract Reasoning": 10,
          "Penalaran Analitis & Data": 10,
        },
      },
      {
        type: "PCPM - Kebanksentralan",
        title: "PCPM Kebanksentralan",
        desc: "Uji wawasan kebanksentralan, kebijakan moneter, makroprudensial, sistem pembayaran, dan ekonomi dasar.",
        defaultQuestions: 40,
        defaultMinutes: 40,
        passingScore: 72,
        exerciseCategories: [
          "BI Essential",
          "BI Institutional Framework",
          "Monetary Policy",
          "Macroprudential Policy",
          "Payment Systems",
          "Fundamental Economics",
        ],
        categoryQuotas: {
          "BI Essential": 8,
          "BI Institutional Framework": 6,
          "Monetary Policy": 8,
          "Macroprudential Policy": 6,
          "Payment Systems": 6,
          "Fundamental Economics": 6,
        },
      },
      {
        type: "PCPM - Bahasa Inggris",
        title: "PCPM Bahasa Inggris",
        desc: "Latihan pemahaman bacaan, tata bahasa, dan kosakata Inggris untuk persiapan seleksi PCPM BI.",
        defaultQuestions: 50,
        defaultMinutes: 45,
        passingScore: 75,
        exerciseCategories: [
          "Reading Comprehension",
          "Grammar & Structure",
          "Vocabulary & Usage",
        ],
        categoryQuotas: {
          "Reading Comprehension": 20,
          "Grammar & Structure": 18,
          "Vocabulary & Usage": 12,
        },
      },
    ],
  },
  {
    key: "Cognitive_Screening",
    label: "Skrining Diagnostik Kognitif",
    shortLabel: "Skrining",
    description: "Asesmen cepat untuk memetakan baseline penalaran dan ketelitian awal.",
    batteries: [
      {
        type: "Diagnostic Placement Test",
        title: "Tes Diagnostik Awal (30 Soal)",
        desc: "Pemetaan cepat kekuatan dan celah di tiga pilar penalaran utama: verbal, kuantitatif, dan logika.",
        defaultQuestions: 30,
        defaultMinutes: 25,
        passingScore: 70,
        exerciseCategories: [
          "Verbal Reasoning",
          "Quantitative Reasoning",
          "Logical Reasoning",
        ],
        categoryQuotas: {
          "Verbal Reasoning": 10,
          "Quantitative Reasoning": 10,
          "Logical Reasoning": 10,
        },
      },
      {
        type: "Visual & Spatial Quick Check",
        title: "Skrining Visual, Aljabar & Data (30 Soal)",
        desc: "Asesmen cepat berbasis gambar dan grafik: figural, aljabar visual, matriks angka, dan penalaran analitis data.",
        defaultQuestions: 30,
        defaultMinutes: 25,
        passingScore: 70,
        exerciseCategories: [
          "Abstract Reasoning",
          "Aljabar",
          "Numerical Matrix",
          "Penalaran Analitis & Data",
        ],
        categoryQuotas: {
          "Abstract Reasoning": 8,
          "Aljabar": 8,
          "Numerical Matrix": 6,
          "Penalaran Analitis & Data": 8,
        },
      },
    ],
  },
  {
    key: "Comprehensive_Aptitude",
    label: "Baterai Bakat Kognitif",
    shortLabel: "Aptitude",
    description: "Simulasi tes bakat kognitif lintas penalaran untuk jalur ODP, MT, dan seleksi korporasi.",
    batteries: [
      {
        type: "Cognitive Aptitude Battery",
        title: "Baterai Kognitif 5 Domain (45 Soal)",
        desc: "Uji bakat kognitif lengkap lintas verbal, numerik, logika, figural, dan matriks angka.",
        defaultQuestions: 45,
        defaultMinutes: 40,
        passingScore: 72,
        exerciseCategories: [
          "Verbal Reasoning",
          "Quantitative Reasoning",
          "Logical Reasoning",
          "Abstract Reasoning",
          "Numerical Matrix",
        ],
        categoryQuotas: {
          "Verbal Reasoning": 10,
          "Quantitative Reasoning": 10,
          "Logical Reasoning": 9,
          "Abstract Reasoning": 8,
          "Numerical Matrix": 8,
        },
      },
      {
        type: "Professional Aptitude Test",
        title: "Tes Bakat Profesional & SJT (40 Soal)",
        desc: "Gabungan penalaran kognitif utama dengan skenario keputusan kerja (Situational Judgement).",
        defaultQuestions: 40,
        defaultMinutes: 35,
        passingScore: 72,
        exerciseCategories: [
          "Verbal Reasoning",
          "Quantitative Reasoning",
          "Logical Reasoning",
          "Situational Judgement",
        ],
        categoryQuotas: {
          "Verbal Reasoning": 10,
          "Quantitative Reasoning": 10,
          "Logical Reasoning": 10,
          "Situational Judgement": 10,
        },
      },
      {
        type: "Graduate Aptitude Test",
        title: "Tes Bakat Jalur ODP / MT (40 Soal)",
        desc: "Latihan penalaran verbal, kuantitatif, logika, dan figural untuk persiapan jalur ODP/MT.",
        defaultQuestions: 40,
        defaultMinutes: 35,
        passingScore: 72,
        exerciseCategories: [
          "Verbal Reasoning",
          "Quantitative Reasoning",
          "Logical Reasoning",
          "Abstract Reasoning",
        ],
        categoryQuotas: {
          "Verbal Reasoning": 10,
          "Quantitative Reasoning": 10,
          "Logical Reasoning": 10,
          "Abstract Reasoning": 10,
        },
      },
      {
        type: "Executive Reasoning Assessment",
        title: "Penalaran Analitis & Studi Kasus (40 Soal)",
        desc: "Penilaian penalaran analitis, pemecahan masalah, studi kasus, dan SJT tingkat lanjut.",
        defaultQuestions: 40,
        defaultMinutes: 35,
        passingScore: 74,
        exerciseCategories: [
          "Logical Reasoning",
          "Problem Solving",
          "Case Reasoning",
          "Situational Judgement",
        ],
        categoryQuotas: {
          "Logical Reasoning": 10,
          "Problem Solving": 10,
          "Case Reasoning": 10,
          "Situational Judgement": 10,
        },
      },
    ],
  },
  {
    key: "English_Proficiency",
    label: "English Proficiency",
    shortLabel: "English",
    description: "Evaluasi struktur, kosakata, dan pemahaman bacaan bahasa Inggris.",
    batteries: [
      {
        type: "Business English Test",
        title: "Business English Test",
        desc: "Tes bahasa Inggris profesional, bacaan analitis, dan korespondensi bisnis.",
        defaultQuestions: 35,
        defaultMinutes: 30,
        exerciseCategories: [
          "Business English",
          "Writing & Expression",
          "Reading Comprehension",
        ],
        categoryQuotas: {
          "Business English": 13,
          "Writing & Expression": 10,
          "Reading Comprehension": 12,
        },
      },
      {
        type: "Academic English Assessment",
        title: "Academic English Assessment",
        desc: "Penilaian bahasa Inggris akademik, struktur kalimat, dan pemahaman wacana.",
        defaultQuestions: 35,
        defaultMinutes: 30,
        exerciseCategories: [
          "Reading Comprehension",
          "Grammar & Structure",
          "Writing & Expression",
        ],
        categoryQuotas: {
          "Reading Comprehension": 13,
          "Grammar & Structure": 12,
          "Writing & Expression": 10,
        },
      },
      {
        type: "Professional Communication Test",
        title: "Professional Comm Test",
        desc: "Komunikasi profesional bahasa Inggris di dunia kerja.",
        defaultQuestions: 30,
        defaultMinutes: 25,
        exerciseCategories: [
          "Writing & Expression",
          "Vocabulary & Usage",
          "Business English",
        ],
        categoryQuotas: {
          "Writing & Expression": 10,
          "Vocabulary & Usage": 10,
          "Business English": 10,
        },
      },
      {
        type: "TOEFL-Style Practice",
        title: "TOEFL-Style Practice",
        desc: "Latihan lengkap berformat tes TOEFL Reading, Structure, dan Vocabulary.",
        defaultQuestions: 45,
        defaultMinutes: 40,
        exerciseCategories: [
          "Reading Comprehension",
          "Grammar & Structure",
          "Writing & Expression",
          "Vocabulary & Usage",
        ],
        categoryQuotas: {
          "Reading Comprehension": 15,
          "Grammar & Structure": 12,
          "Writing & Expression": 10,
          "Vocabulary & Usage": 8,
        },
      },
      {
        type: "IELTS-Style Practice",
        title: "IELTS-Style Practice",
        desc: "Latihan berformat IELTS Reading dan Academic Expression.",
        defaultQuestions: 40,
        defaultMinutes: 35,
        exerciseCategories: [
          "Reading Comprehension",
          "Writing & Expression",
          "Vocabulary & Usage",
        ],
        categoryQuotas: {
          "Reading Comprehension": 18,
          "Writing & Expression": 12,
          "Vocabulary & Usage": 10,
        },
      },
    ],
  },
  {
    key: "Domain_Expertise",
    label: "Domain Expertise",
    shortLabel: "Domain",
    description: "Asesmen spesialisasi bidang ekonomi, perbankan, dan publik.",
    batteries: [
      {
        type: "Business & Economics Comprehensive",
        title: "Ekonomi & Bisnis Terpadu",
        desc: "Latihan ilmu ekonomi, akuntansi, tata kelola, hukum bisnis, dan isu terkini.",
        defaultQuestions: 40,
        defaultMinutes: 35,
        exerciseCategories: [
          "Fundamental Economics",
          "Accounting Principles",
          "Corporate Governance",
          "Business Law",
          "Contemporary Issues",
        ],
        categoryQuotas: {
          "Fundamental Economics": 10,
          "Accounting Principles": 8,
          "Corporate Governance": 8,
          "Business Law": 7,
          "Contemporary Issues": 7,
        },
      },
      {
        type: "Banking & Monetary Policy (PCPM BI)",
        title: "Kebanksentralan & Moneter (PCPM)",
        desc: "Spesialisasi perbankan sentral, kebijakan moneter, makroprudensial, dan sistem pembayaran.",
        defaultQuestions: 45,
        defaultMinutes: 40,
        exerciseCategories: [
          "BI Essential",
          "BI Institutional Framework",
          "Monetary Policy",
          "Macroprudential Policy",
          "Payment Systems",
          "BI Strategic Role",
          "Fundamental Economics",
        ],
        categoryQuotas: {
          "BI Essential": 7,
          "BI Institutional Framework": 6,
          "Monetary Policy": 8,
          "Macroprudential Policy": 6,
          "Payment Systems": 6,
          "BI Strategic Role": 6,
          "Fundamental Economics": 6,
        },
      },
      {
        type: "Public Administration & Civic",
        title: "Administrasi Publik & Kenegaraan",
        desc: "Administrasi pemerintahan, kenegaraan, sejarah nasional, dan studi kasus kebijakan.",
        defaultQuestions: 35,
        defaultMinutes: 30,
        exerciseCategories: [
          "National Foundation",
          "Government & Public Administration",
          "Indonesian History",
          "Case Reasoning",
        ],
        categoryQuotas: {
          "National Foundation": 10,
          "Government & Public Administration": 10,
          "Indonesian History": 8,
          "Case Reasoning": 7,
        },
      },
      {
        type: "General Knowledge Mastery",
        title: "Wawasan Umum & Isu Global",
        desc: "Penguasaan pengetahuan umum nasional, geografi dunia, sains terapan, dan isu global.",
        defaultQuestions: 35,
        defaultMinutes: 30,
        exerciseCategories: [
          "Indonesian History",
          "World Geography & Events",
          "Science & Technology Basics",
          "Contemporary Issues",
        ],
        categoryQuotas: {
          "Indonesian History": 9,
          "World Geography & Events": 9,
          "Science & Technology Basics": 9,
          "Contemporary Issues": 8,
        },
      },
      {
        type: "Integrated Domain Knowledge",
        title: "Pengetahuan Domain Terintegrasi",
        desc: "Pengetahuan domain terintegrasi lintas ekonomi, kelembagaan BI, dan kebijakan publik.",
        defaultQuestions: 40,
        defaultMinutes: 35,
        exerciseCategories: [
          "Fundamental Economics",
          "BI Institutional Framework",
          "Government & Public Administration",
          "Indonesian History",
          "Reading Comprehension",
        ],
        categoryQuotas: {
          "Fundamental Economics": 8,
          "BI Institutional Framework": 8,
          "Government & Public Administration": 8,
          "Indonesian History": 8,
          "Reading Comprehension": 8,
        },
      },
    ],
  },
  {
    key: "Psychometric_Behavioral",
    label: "Psychometric & Behavioral",
    shortLabel: "Psikometri",
    description: "Asesmen kepribadian kerja, ketelitian, dan kepemimpinan.",
    batteries: [
      {
        type: "TKP - Professional Profile",
        title: "Profil Profesional & TKP",
        desc: "Profil karakteristik pribadi dan kompetensi perilaku kerja.",
        defaultQuestions: 35,
        defaultMinutes: 30,
        exerciseCategories: ["Work Personality", "Behavioral Competencies"],
        categoryQuotas: {
          "Work Personality": 18,
          "Behavioral Competencies": 17,
        },
      },
      {
        type: "SJT - Workplace Scenarios",
        title: "SJT Skenario Dunia Kerja",
        desc: "Penilaian situasi kerja dan dilema etika profesional.",
        defaultQuestions: 30,
        defaultMinutes: 25,
        exerciseCategories: ["Situational Judgement"],
      },
      {
        type: "Cognitive Processing Profile",
        title: "Ketelitian & Pola Abstrak",
        desc: "Ketelitian verifikasi data dan pemrosesan pola abstrak.",
        defaultQuestions: 30,
        defaultMinutes: 25,
        exerciseCategories: ["Attention to Detail", "Abstract Reasoning"],
        categoryQuotas: {
          "Attention to Detail": 15,
          "Abstract Reasoning": 15,
        },
      },
      {
        type: "Comprehensive Psychometric Battery",
        title: "Baterai Psikometri Lengkap",
        desc: "Baterai psikometri lengkap mencakup kepribadian, SJT, dan ketelitian detail.",
        defaultQuestions: 40,
        defaultMinutes: 35,
        exerciseCategories: [
          "Work Personality",
          "Situational Judgement",
          "Attention to Detail",
        ],
        categoryQuotas: {
          "Work Personality": 14,
          "Situational Judgement": 14,
          "Attention to Detail": 12,
        },
      },
      {
        type: "Leadership & Management Assessment",
        title: "Kepemimpinan & Resolusi Kasus",
        desc: "Penilaian kepemimpinan, kolaborasi tim, dan resolusi kasus.",
        defaultQuestions: 35,
        defaultMinutes: 30,
        exerciseCategories: [
          "Situational Judgement",
          "Behavioral Competencies",
          "Case Reasoning",
        ],
        categoryQuotas: {
          "Situational Judgement": 12,
          "Behavioral Competencies": 12,
          "Case Reasoning": 11,
        },
      },
    ],
  },
  {
    key: "Applied_Reasoning",
    label: "Applied Reasoning",
    shortLabel: "Studi Kasus",
    description: "Penalaran terapan berbasis studi kasus, analisis data, dan kuantitatif bisnis.",
    batteries: [
      {
        type: "Business Case Analysis",
        title: "Analisis Kasus Bisnis",
        desc: "Analisis kasus bisnis dan pengambilan keputusan berbasis data.",
        defaultQuestions: 35,
        defaultMinutes: 35,
        exerciseCategories: [
          "Case Reasoning",
          "Problem Solving",
          "Quantitative Reasoning",
        ],
        categoryQuotas: {
          "Case Reasoning": 12,
          "Problem Solving": 12,
          "Quantitative Reasoning": 11,
        },
      },
      {
        type: "Quantitative Business Mastery",
        title: "Kuantitatif & Analisis Data Bisnis",
        desc: "Penguasaan perhitungan kuantitatif dan interpretasi grafik/tabel untuk analisis bisnis.",
        defaultQuestions: 30,
        defaultMinutes: 30,
        exerciseCategories: ["Quantitative Reasoning", "Penalaran Analitis & Data"],
        categoryQuotas: {
          "Quantitative Reasoning": 18,
          "Penalaran Analitis & Data": 12,
        },
      },
      {
        type: "Strategic Problem Solving",
        title: "Pemecahan Masalah Strategis",
        desc: "Pemecahan masalah strategis dan penalaran logis terapan.",
        defaultQuestions: 35,
        defaultMinutes: 30,
        exerciseCategories: [
          "Problem Solving",
          "Logical Reasoning",
          "Case Reasoning",
        ],
        categoryQuotas: {
          "Problem Solving": 13,
          "Logical Reasoning": 11,
          "Case Reasoning": 11,
        },
      },
      {
        type: "Case-Based Reasoning Test",
        title: "Penalaran Berbasis Kasus",
        desc: "Tes penalaran berbasis kasus manajerial dan organisasi.",
        defaultQuestions: 30,
        defaultMinutes: 30,
        exerciseCategories: ["Case Reasoning"],
      },
      {
        type: "Integrated Business Reasoning",
        title: "Penalaran Bisnis & Bahasa Inggris",
        desc: "Penalaran bisnis terintegrasi dengan bahasa Inggris profesional.",
        defaultQuestions: 40,
        defaultMinutes: 35,
        exerciseCategories: [
          "Quantitative Reasoning",
          "Case Reasoning",
          "Problem Solving",
          "Business English",
        ],
        categoryQuotas: {
          "Quantitative Reasoning": 10,
          "Case Reasoning": 10,
          "Problem Solving": 10,
          "Business English": 10,
        },
      },
    ],
  },
  {
    key: "Premium_Comprehensive",
    label: "Paket Komprehensif Lanjutan",
    shortLabel: "Komprehensif",
    description: "Simulasi gabungan lintas domain untuk menguji ketahanan pengerjaan.",
    batteries: [
      {
        type: "Full Spectrum Assessment (SKD+)",
        title: "Simulasi Gabungan SKD+",
        desc: "Latihan gabungan materi SKD ditambah ekonomi dasar dan pemahaman bacaan.",
        defaultQuestions: 60,
        defaultMinutes: 55,
        exerciseCategories: [
          "National Foundation",
          "Government & Public Administration",
          "Verbal Reasoning",
          "Quantitative Reasoning",
          "Logical Reasoning",
          "Work Personality",
          "Fundamental Economics",
          "Reading Comprehension",
          "Indonesian History",
        ],
        categoryQuotas: {
          "National Foundation": 7,
          "Government & Public Administration": 7,
          "Verbal Reasoning": 7,
          "Quantitative Reasoning": 7,
          "Logical Reasoning": 7,
          "Work Personality": 7,
          "Fundamental Economics": 6,
          "Reading Comprehension": 6,
          "Indonesian History": 6,
        },
      },
      {
        type: "Executive Selection Battery",
        title: "Simulasi Analitis & Kasus Kerja",
        desc: "Latihan gabungan penalaran, ekonomi dasar, studi kasus, dan SJT.",
        defaultQuestions: 55,
        defaultMinutes: 50,
        exerciseCategories: [
          "Verbal Reasoning",
          "Logical Reasoning",
          "Fundamental Economics",
          "Contemporary Issues",
          "Case Reasoning",
          "Work Personality",
          "Situational Judgement",
          "Business English",
        ],
        categoryQuotas: {
          "Verbal Reasoning": 7,
          "Logical Reasoning": 7,
          "Fundamental Economics": 7,
          "Contemporary Issues": 7,
          "Case Reasoning": 7,
          "Work Personality": 7,
          "Situational Judgement": 7,
          "Business English": 6,
        },
      },
      {
        type: "Professional Certification Test",
        title: "Simulasi Tata Kelola & Publik",
        desc: "Latihan penalaran umum, administrasi publik, menulis, dan kepribadian kerja.",
        defaultQuestions: 50,
        defaultMinutes: 45,
        exerciseCategories: [
          "Verbal Reasoning",
          "Quantitative Reasoning",
          "Logical Reasoning",
          "Government & Public Administration",
          "Writing & Expression",
          "Work Personality",
        ],
        categoryQuotas: {
          "Verbal Reasoning": 9,
          "Quantitative Reasoning": 9,
          "Logical Reasoning": 8,
          "Government & Public Administration": 8,
          "Writing & Expression": 8,
          "Work Personality": 8,
        },
      },
      {
        type: "BUMN Executive Program",
        title: "Simulasi Jalur MT BUMN",
        desc: "Latihan gabungan untuk persiapan jalur Management Trainee BUMN.",
        defaultQuestions: 50,
        defaultMinutes: 45,
        exerciseCategories: [
          "Verbal Reasoning",
          "Quantitative Reasoning",
          "Logical Reasoning",
          "National Foundation",
          "Contemporary Issues",
          "Work Personality",
          "Situational Judgement",
        ],
        categoryQuotas: {
          "Verbal Reasoning": 8,
          "Quantitative Reasoning": 8,
          "Logical Reasoning": 7,
          "National Foundation": 7,
          "Contemporary Issues": 6,
          "Work Personality": 7,
          "Situational Judgement": 7,
        },
      },
      {
        type: "Master Comprehensive Assessment",
        title: "Simulasi Lintas 11 Domain",
        desc: "Simulasi gabungan lintas 11 topik inti Karirfy.",
        defaultQuestions: 65,
        defaultMinutes: 60,
        exerciseCategories: [
          "National Foundation",
          "Verbal Reasoning",
          "Quantitative Reasoning",
          "Logical Reasoning",
          "Work Personality",
          "Fundamental Economics",
          "BI Essential",
          "BI Institutional Framework",
          "Indonesian History",
          "Reading Comprehension",
          "Case Reasoning",
        ],
        categoryQuotas: {
          "National Foundation": 6,
          "Verbal Reasoning": 6,
          "Quantitative Reasoning": 6,
          "Logical Reasoning": 6,
          "Work Personality": 6,
          "Fundamental Economics": 6,
          "BI Essential": 6,
          "BI Institutional Framework": 6,
          "Indonesian History": 6,
          "Reading Comprehension": 6,
          "Case Reasoning": 5,
        },
      },
    ],
  },
];

export function getPrimaryDomainKeysForGoal(careerGoal?: string): ExerciseDomainKey[] {
  const goal = (careerGoal || "CPNS").toLowerCase();
  if (goal.includes("bi") || goal.includes("bank indonesia") || goal.includes("pcpm")) {
    return ["PCPM_BI", "CPNS_TIU", "English_Proficiency", "Business_Economics"];
  }
  if (goal.includes("bumn")) {
    return ["BUMN_AKHLAK", "CPNS_TIU", "English_Proficiency", "CPNS_TWK"];
  }
  if (goal.includes("lpdp") || goal.includes("beasiswa")) {
    return ["LPDP_Scholastic", "English_Proficiency", "CPNS_TIU"];
  }
  if (goal.includes("pppk")) {
    return ["CPNS_TKP", "CPNS_TWK", "BUMN_AKHLAK"];
  }
  // Default: CPNS & Kedinasan (SKD 3 pilar utama)
  return ["CPNS_TWK", "CPNS_TIU", "CPNS_TKP"];
}

export function getOrderedExerciseDomains(careerGoal?: string): ExerciseDomain[] {
  const goal = (careerGoal || "CPNS").toLowerCase();
  let priorityOrder: ExerciseDomainKey[] = [
    "CPNS_TWK",
    "CPNS_TIU",
    "CPNS_TKP",
    "BUMN_AKHLAK",
    "LPDP_Scholastic",
    "PCPM_BI",
    "English_Proficiency",
    "Business_Economics",
    "General_Knowledge",
  ];

  if (goal.includes("bi") || goal.includes("bank indonesia") || goal.includes("pcpm")) {
    priorityOrder = [
      "PCPM_BI",
      "CPNS_TIU",
      "English_Proficiency",
      "Business_Economics",
      "BUMN_AKHLAK",
      "CPNS_TWK",
      "CPNS_TKP",
      "LPDP_Scholastic",
      "General_Knowledge",
    ];
  } else if (goal.includes("bumn")) {
    priorityOrder = [
      "BUMN_AKHLAK",
      "CPNS_TIU",
      "English_Proficiency",
      "CPNS_TWK",
      "Business_Economics",
      "CPNS_TKP",
      "PCPM_BI",
      "LPDP_Scholastic",
      "General_Knowledge",
    ];
  } else if (goal.includes("lpdp") || goal.includes("beasiswa")) {
    priorityOrder = [
      "LPDP_Scholastic",
      "English_Proficiency",
      "CPNS_TIU",
      "General_Knowledge",
      "BUMN_AKHLAK",
      "Business_Economics",
      "CPNS_TWK",
      "CPNS_TKP",
      "PCPM_BI",
    ];
  } else if (goal.includes("pppk")) {
    priorityOrder = [
      "CPNS_TKP",
      "CPNS_TWK",
      "BUMN_AKHLAK",
      "CPNS_TIU",
      "English_Proficiency",
      "Business_Economics",
      "LPDP_Scholastic",
      "PCPM_BI",
      "General_Knowledge",
    ];
  }

  return priorityOrder
    .map((key) => EXERCISE_DOMAINS.find((d) => d.key === key))
    .filter((d): d is ExerciseDomain => Boolean(d));
}

export function getOrderedAssessmentCategories(
  careerGoal?: string,
): AssessmentCategory[] {
  const goal = (careerGoal || "CPNS").toLowerCase();
  let priorityOrder: AssessmentCategoryKey[] = [
    "Government_BUMN",
    "Cognitive_Screening",
    "Comprehensive_Aptitude",
    "Psychometric_Behavioral",
    "Bank_Indonesia",
    "English_Proficiency",
    "LPDP_Scholastic",
    "Domain_Expertise",
    "Applied_Reasoning",
    "Premium_Comprehensive",
  ];

  if (goal.includes("bi") || goal.includes("bank indonesia")) {
    priorityOrder = [
      "Bank_Indonesia",
      "Cognitive_Screening",
      "Domain_Expertise",
      "English_Proficiency",
      "Comprehensive_Aptitude",
      "Psychometric_Behavioral",
      "Applied_Reasoning",
      "LPDP_Scholastic",
      "Government_BUMN",
      "Premium_Comprehensive",
    ];
  } else if (goal.includes("bumn")) {
    priorityOrder = [
      "Government_BUMN",
      "Psychometric_Behavioral",
      "Applied_Reasoning",
      "Comprehensive_Aptitude",
      "English_Proficiency",
      "Domain_Expertise",
      "Cognitive_Screening",
      "Bank_Indonesia",
      "LPDP_Scholastic",
      "Premium_Comprehensive",
    ];
  } else if (goal.includes("lpdp") || goal.includes("beasiswa")) {
    priorityOrder = [
      "LPDP_Scholastic",
      "English_Proficiency",
      "Cognitive_Screening",
      "Comprehensive_Aptitude",
      "Applied_Reasoning",
      "Domain_Expertise",
      "Psychometric_Behavioral",
      "Government_BUMN",
      "Bank_Indonesia",
      "Premium_Comprehensive",
    ];
  }

  return priorityOrder
    .map((key) => ASSESSMENT_CATEGORIES.find((c) => c.key === key))
    .filter((c): c is AssessmentCategory => Boolean(c));
}

export function getFeaturedAssessmentForGoal(careerGoal?: string) {
  const goal = (careerGoal || "CPNS").toLowerCase();
  if (goal.includes("bi") || goal.includes("bank indonesia")) {
    return ASSESSMENT_CATEGORIES.find((c) => c.key === "Bank_Indonesia")!
      .batteries[0];
  }
  if (goal.includes("bumn")) {
    const govtBumn = ASSESSMENT_CATEGORIES.find((c) => c.key === "Government_BUMN")!;
    return (
      govtBumn.batteries.find((b) => b.type.includes("BUMN")) ||
      govtBumn.batteries[1]
    );
  }
  if (goal.includes("kedinasan")) {
    const govtBumn = ASSESSMENT_CATEGORIES.find((c) => c.key === "Government_BUMN")!;
    return (
      govtBumn.batteries.find((b) => b.type.includes("Kedinasan")) ||
      govtBumn.batteries[1]
    );
  }
  if (goal.includes("lpdp") || goal.includes("beasiswa")) {
    return ASSESSMENT_CATEGORIES.find((c) => c.key === "LPDP_Scholastic")!
      .batteries[0];
  }
  return ASSESSMENT_CATEGORIES.find((c) => c.key === "Government_BUMN")!
    .batteries[0];
}

export const TOTAL_EXERCISE_TOPICS = EXERCISE_DOMAINS.reduce(
  (sum, dom) => sum + dom.topics.length,
  0,
);

export const TOTAL_ASSESSMENT_BATTERIES = ASSESSMENT_CATEGORIES.reduce(
  (sum, cat) => sum + cat.batteries.length,
  0,
);
