import type {
  LearningModule,
  LearningModuleMeta,
  LearningModulePhase,
} from "../../types/modules";

export const LEARNING_MODULE_PHASES: LearningModulePhase[] = [
  {
    phaseNumber: 1,
    code: "Fase 1",
    title: "Fondasi Aritmatika & Pecahan",
    fullName: "Fase 1: Fondasi Aritmatika & Pecahan",
    subtitle:
      "Bangun akurasi berhitung cepat: urutan operasi KABATAKU, konversi pecahan istimewa, persentase bertingkat, serta hukum pangkat dan akar tanpa kalkulator.",
    focusLabel: "Fondasi Numerik",
    tone: "c-rose",
    moduleIds: [
      "mod-01-operasi-hitung",
      "mod-02-pecahan-desimal",
      "mod-03-persentase-diskon",
      "mod-04-pangkat-akar",
    ],
    linkedExerciseType: "Quantitative Reasoning",
  },
  {
    phaseNumber: 2,
    code: "Fase 2",
    title: "Perbandingan, Jarak & Produktivitas",
    fullName: "Fase 2: Perbandingan, Jarak & Produktivitas",
    subtitle:
      "Kuasai soal cerita terapan paling sering keluar di TIU dan TKD: rasio senilai-berbalik nilai, JKW berpapasan-menyusul, laju kerja bersama, dan statistika data.",
    focusLabel: "Numerik Terapan",
    tone: "c-dune",
    moduleIds: [
      "mod-05-perbandingan",
      "mod-06-jarak-kecepatan-waktu",
      "mod-07-laju-kerja-pipa",
      "mod-08-statistika-rata-rata",
    ],
    linkedExerciseType: "TIU Perbandingan Kuantitatif",
  },
  {
    phaseNumber: 3,
    code: "Fase 3",
    title: "Aljabar, Deret & Peluang",
    fullName: "Fase 3: Aljabar, Deret & Peluang",
    subtitle:
      "Pecahkan struktur kuantitatif tingkat menengah hingga lanjut: persamaan linear dan SPLDV, protokol bedah deret angka-huruf, perbandingan X vs Y, serta kombinatorika.",
    focusLabel: "Struktur Kuantitatif",
    tone: "c-mauve",
    moduleIds: [
      "mod-09-aljabar-linear",
      "mod-10-deret-pola",
      "mod-11-perbandingan-xy",
      "mod-12-peluang-kombinatorika",
    ],
    linkedExerciseType: "Aljabar",
  },
  {
    phaseNumber: 4,
    code: "Fase 4",
    title: "Silogisme, Analitis & Figural",
    fullName: "Fase 4: Silogisme, Analitis & Figural",
    subtitle:
      "Tajamkan logika deduktif dan spasial: diagram Venn kuantor, ekuivalensi implikasi, pemetaan urutan serta meja bundar, hingga rotasi 2D dan jaring kubus 3D.",
    focusLabel: "Logika & Spasial",
    tone: "c-graphite",
    moduleIds: [
      "mod-13-silogisme-kuantor",
      "mod-14-logika-proposisi",
      "mod-15-penalaran-analitis",
      "mod-16-figural-spasial",
    ],
    linkedExerciseType: "Logical Reasoning",
  },
  {
    phaseNumber: 5,
    code: "Fase 5",
    title: "TWK Kebangsaan, Konstitusi & EYD V",
    fullName: "Fase 5: TWK Kebangsaan, Konstitusi & EYD V",
    subtitle:
      "Kuasai fondasi TWK HOTS: pengamalan Pancasila, hierarki UUD NRI 1945 dan lembaga negara, integritas anti-korupsi, serta kalimat efektif EYD V.",
    focusLabel: "Wawasan Kebangsaan",
    tone: "c-crimson",
    moduleIds: [
      "mod-17-pancasila-nasionalisme",
      "mod-18-uud-ketatanegaraan",
      "mod-19-integritas-antikorupsi",
      "mod-20-bahasa-eyd-wacana",
    ],
    linkedExerciseType: "TWK Integritas",
  },
  {
    phaseNumber: 6,
    code: "Fase 6",
    title: "TKP 1-5, AKHLAK BUMN & Strategi CAT",
    fullName: "Fase 6: TKP 1-5, AKHLAK BUMN & Strategi CAT",
    subtitle:
      "Bedah pola opsi skor 5 TKP CPNS, adaptasi TIK dan anti-radikalisme, 6 nilai inti AKHLAK BUMN, serta manajemen waktu CAT 54 detik per soal.",
    focusLabel: "Perilaku & Strategi",
    tone: "c-rose",
    moduleIds: [
      "mod-21-tkp-pelayanan-jejaring",
      "mod-22-tkp-tik-antiradikalisme",
      "mod-23-bumn-akhlak",
      "mod-24-strategi-cat-pacing",
    ],
    linkedExerciseType: "Core Values AKHLAK",
  },
];

export const LEARNING_MODULES_META: LearningModuleMeta[] = [
  // Fase 1: Fondasi Aritmatika & Pecahan (c-rose)
  {
    id: "mod-01-operasi-hitung",
    moduleNumber: 1,
    phaseNumber: 1,
    phaseName: "Fase 1: Fondasi Aritmatika & Pecahan",
    tone: "c-rose",
    title: "Urutan Operasi, Sifat Bilangan & Hitung Cepat",
    subtitle:
      "Prioritas KABATAKU, sifat distributif, pemfaktoran cepat, cek digit satuan, dan trik kuadrat berakhiran 5 untuk efisiensi waktu CAT.",
    levelBadge: "Fase 1 · Modul 01",
    estimatedMinutes: 18,
    linkedExerciseType: "Quantitative Reasoning",
    tags: ["kabataku", "pemdas", "aritmatika", "distributif", "hitung cepat", "digit satuan"],
  },
  {
    id: "mod-02-pecahan-desimal",
    moduleNumber: 2,
    phaseNumber: 1,
    phaseName: "Fase 1: Fondasi Aritmatika & Pecahan",
    tone: "c-rose",
    title: "Pecahan, Desimal & Konversi Pecahan Istimewa",
    subtitle:
      "Tabel konversi pecahan istimewa, operasi pecahan bertingkat, perbandingan dua pecahan dengan kali silang, dan desimal berulang.",
    levelBadge: "Fase 1 · Modul 02",
    estimatedMinutes: 20,
    linkedExerciseType: "Quantitative Reasoning",
    tags: ["pecahan", "desimal", "pecahan istimewa", "kali silang", "kpk", "konversi"],
  },
  {
    id: "mod-03-persentase-diskon",
    moduleNumber: 3,
    phaseNumber: 1,
    phaseName: "Fase 1: Fondasi Aritmatika & Pecahan",
    tone: "c-rose",
    title: "Persentase, Diskon Bertingkat & Aritmatika Sosial",
    subtitle:
      "Persen perubahan, pengali beruntun pada diskon bertingkat, penentuan harga beli dari untung atau rugi, bunga tunggal, dan bruto-neto-tara.",
    levelBadge: "Fase 1 · Modul 03",
    estimatedMinutes: 20,
    linkedExerciseType: "Quantitative Reasoning",
    tags: ["persentase", "diskon bertingkat", "untung rugi", "bunga tunggal", "bruto neto tara"],
  },
  {
    id: "mod-04-pangkat-akar",
    moduleNumber: 4,
    phaseNumber: 1,
    phaseName: "Fase 1: Fondasi Aritmatika & Pecahan",
    tone: "c-rose",
    title: "Eksponen, Bentuk Akar & Aproksimasi Cepat",
    subtitle:
      "Tujuh hukum eksponen, penyederhanaan serta rasionalisasi bentuk akar, taksiran akar kuadrat tanpa kalkulator, dan komparasi pangkat besar.",
    levelBadge: "Fase 1 · Modul 04",
    estimatedMinutes: 18,
    linkedExerciseType: "Quantitative Reasoning",
    tags: ["eksponen", "pangkat", "akar kuadrat", "aproksimasi", "rasionalisasi"],
  },

  // Fase 2: Perbandingan, Jarak & Produktivitas (c-dune)
  {
    id: "mod-05-perbandingan",
    moduleNumber: 5,
    phaseNumber: 2,
    phaseName: "Fase 2: Perbandingan, Jarak & Produktivitas",
    tone: "c-dune",
    title: "Perbandingan Senilai, Berbalik Nilai & Skala",
    subtitle:
      "Identifikasi cepat senilai vs berbalik nilai, rasio bertingkat tiga variabel, kasus proyek terhenti, dan konversi skala jarak maupun luas.",
    levelBadge: "Fase 2 · Modul 05",
    estimatedMinutes: 20,
    linkedExerciseType: "TIU Perbandingan Kuantitatif",
    tags: ["perbandingan", "senilai", "berbalik nilai", "rasio", "skala peta", "proyek"],
  },
  {
    id: "mod-06-jarak-kecepatan-waktu",
    moduleNumber: 6,
    phaseNumber: 2,
    phaseName: "Fase 2: Perbandingan, Jarak & Produktivitas",
    tone: "c-dune",
    title: "Jarak, Kecepatan, Waktu, Berpapasan & Menyusul",
    subtitle:
      "Segitiga JKW, konversi satuan km/jam ke m/detik, strategi berpapasan beda jam berangkat, rumus menyusul, dan kecepatan rata-rata harmonik.",
    levelBadge: "Fase 2 · Modul 06",
    estimatedMinutes: 22,
    linkedExerciseType: "TIU Perbandingan Kuantitatif",
    tags: ["jkw", "jarak", "kecepatan", "waktu", "berpapasan", "menyusul"],
  },
  {
    id: "mod-07-laju-kerja-pipa",
    moduleNumber: 7,
    phaseNumber: 2,
    phaseName: "Fase 2: Perbandingan, Jarak & Produktivitas",
    tone: "c-dune",
    title: "Laju Kerja Bersama, Pekerja & Debit Pengisian",
    subtitle:
      "Kombinasi laju kerja bersama, metode KPK beban kerja bebas pecahan, skenario pekerja masuk-keluar, dan debit pipa pengisian vs pengurasan.",
    levelBadge: "Fase 2 · Modul 07",
    estimatedMinutes: 20,
    linkedExerciseType: "TIU Perbandingan Kuantitatif",
    tags: ["laju kerja", "pekerja bersama", "pipa", "debit", "kpk beban kerja"],
  },
  {
    id: "mod-08-statistika-rata-rata",
    moduleNumber: 8,
    phaseNumber: 2,
    phaseName: "Fase 2: Perbandingan, Jarak & Produktivitas",
    tone: "c-dune",
    title: "Rata-Rata Gabungan, Median & Analisis Tabel/Grafik",
    subtitle:
      "Mean-median-modus, metode jungkat-jungkit untuk rata-rata gabungan, dampak penambahan data baru, dan pembacaan cepat tabel serta grafik.",
    levelBadge: "Fase 2 · Modul 08",
    estimatedMinutes: 20,
    linkedExerciseType: "Penalaran Analitis & Data",
    tags: ["statistika", "rata-rata gabungan", "median", "modus", "tabel", "grafik"],
  },

  // Fase 3: Aljabar, Deret & Peluang (c-mauve)
  {
    id: "mod-09-aljabar-linear",
    moduleNumber: 9,
    phaseNumber: 3,
    phaseName: "Fase 3: Aljabar, Deret & Peluang",
    tone: "c-mauve",
    title: "Aljabar Dasar, Persamaan Linear & SPLDV",
    subtitle:
      "Kesetimbangan persamaan, aturan tanda pertidaksamaan negatif, eliminasi SPLDV cepat, identitas selisih kuadrat, dan pemodelan soal cerita.",
    levelBadge: "Fase 3 · Modul 09",
    estimatedMinutes: 22,
    linkedExerciseType: "Aljabar",
    tags: ["aljabar", "persamaan linear", "spldv", "pertidaksamaan", "identitas kuadrat"],
  },
  {
    id: "mod-10-deret-pola",
    moduleNumber: 10,
    phaseNumber: 3,
    phaseName: "Fase 3: Aljabar, Deret & Peluang",
    tone: "c-mauve",
    title: "Deret Angka, Deret Huruf & Pola Berlompat",
    subtitle:
      "Lima pola inti deret, protokol 15 detik membedah deret bertingkat maupun 2-larik, jangkar deret huruf EJOTY, dan deteksi angka menyimpang.",
    levelBadge: "Fase 3 · Modul 10",
    estimatedMinutes: 20,
    linkedExerciseType: "Quantitative Reasoning",
    tags: ["deret angka", "deret huruf", "fibonacci", "pola berlompat", "ejoty"],
  },
  {
    id: "mod-11-perbandingan-xy",
    moduleNumber: 11,
    phaseNumber: 3,
    phaseName: "Fase 3: Aljabar, Deret & Peluang",
    tone: "c-mauve",
    title: "Perbandingan Kuantitatif X vs Y & Kecukupan Data",
    subtitle:
      "Lima kategori hubungan X dan Y, uji empat zona bilangan untuk jebakan pecahan dan kuadrat, serta algoritma audit Kecukupan Data LPDP.",
    levelBadge: "Fase 3 · Modul 11",
    estimatedMinutes: 22,
    linkedExerciseType: "TIU Perbandingan Kuantitatif",
    tags: ["perbandingan kuantitatif", "x vs y", "kecukupan data", "data sufficiency", "zona bilangan"],
  },
  {
    id: "mod-12-peluang-kombinatorika",
    moduleNumber: 12,
    phaseNumber: 3,
    phaseName: "Fase 3: Aljabar, Deret & Peluang",
    tone: "c-mauve",
    title: "Himpunan, Permutasi, Kombinasi & Peluang",
    subtitle:
      "Diagram Venn dua himpunan, kaidah pencacahan, pembeda mutlak permutasi vs kombinasi, permutasi siklis, dan trik komplemen peluang.",
    levelBadge: "Fase 3 · Modul 12",
    estimatedMinutes: 22,
    linkedExerciseType: "TIU Perbandingan Kuantitatif",
    tags: ["himpunan", "permutasi", "kombinasi", "peluang", "kombinatorika", "komplemen"],
  },

  // Fase 4: Silogisme, Analitis & Figural (c-graphite)
  {
    id: "mod-13-silogisme-kuantor",
    moduleNumber: 13,
    phaseNumber: 4,
    phaseName: "Fase 4: Silogisme, Analitis & Figural",
    tone: "c-graphite",
    title: "Silogisme Kategorik, Kuantor & Diagram Venn",
    subtitle:
      "Tiga kuantor inti, empat hukum penarikan kesimpulan sah, eliminasi term tengah, dan pencegahan kesalahan membalik proposisi universal.",
    levelBadge: "Fase 4 · Modul 13",
    estimatedMinutes: 20,
    linkedExerciseType: "Logical Reasoning",
    tags: ["silogisme", "kuantor", "diagram venn", "premis", "deduksi"],
  },
  {
    id: "mod-14-logika-proposisi",
    moduleNumber: 14,
    phaseNumber: 4,
    phaseName: "Fase 4: Silogisme, Analitis & Figural",
    tone: "c-graphite",
    title: "Implikasi, Ekuivalensi, Modus Ponens & Tollens",
    subtitle:
      "Makna ketat implikasi jika-maka, Modus Ponens, Modus Tollens, kontraposisi ekuivalen, hukum De Morgan, dan jebakan konvers-invers.",
    levelBadge: "Fase 4 · Modul 14",
    estimatedMinutes: 22,
    linkedExerciseType: "Logical Reasoning",
    tags: ["implikasi", "modus ponens", "modus tollens", "kontraposisi", "de morgan", "ingkaran"],
  },
  {
    id: "mod-15-penalaran-analitis",
    moduleNumber: 15,
    phaseNumber: 4,
    phaseName: "Fase 4: Silogisme, Analitis & Figural",
    tone: "c-graphite",
    title: "Penalaran Analitis: Urutan, Jadwal & Meja Bundar",
    subtitle:
      "Protokol tiga langkah pemetaan syarat, soal urutan peringkat, jadwal bebas bentrok, strategi kursi berhadapan meja bundar, dan eliminasi opsi.",
    levelBadge: "Fase 4 · Modul 15",
    estimatedMinutes: 22,
    linkedExerciseType: "Penalaran Analitis & Data",
    tags: ["penalaran analitis", "urutan", "jadwal", "meja bundar", "posisi duduk"],
  },
  {
    id: "mod-16-figural-spasial",
    moduleNumber: 16,
    phaseNumber: 4,
    phaseName: "Fase 4: Silogisme, Analitis & Figural",
    tone: "c-graphite",
    title: "Figural: Rotasi 2D, Cermin, Matriks 3x3 & Jaring Kubus",
    subtitle:
      "Membedakan rotasi murni vs refleksi cermin, audit 4 atribut pola serial, strategi matriks gambar 3x3, dan aturan 1-lompatan jaring kubus 3D.",
    levelBadge: "Fase 4 · Modul 16",
    estimatedMinutes: 20,
    linkedExerciseType: "TIU Figural Spasial",
    tags: ["figural", "rotasi", "cermin", "matriks 3x3", "jaring kubus", "spasial"],
  },

  // Fase 5: TWK Kebangsaan, Konstitusi & EYD V (c-crimson)
  {
    id: "mod-17-pancasila-nasionalisme",
    moduleNumber: 17,
    phaseNumber: 5,
    phaseName: "Fase 5: TWK Kebangsaan, Konstitusi & EYD V",
    tone: "c-crimson",
    title: "Pengamalan Pancasila, Nasionalisme & Bela Negara",
    subtitle:
      "Membedakan batas pengamalan Sila 1 hingga 5 pada kasus HOTS, nasionalisme inklusif vs chauvinisme, serta 5 nilai dasar Bela Negara.",
    levelBadge: "Fase 5 · Modul 17",
    estimatedMinutes: 18,
    linkedExerciseType: "National Foundation",
    tags: ["twk", "pancasila", "nasionalisme", "bela negara", "sila 2", "sila 5", "chauvinisme"],
  },
  {
    id: "mod-18-uud-ketatanegaraan",
    moduleNumber: 18,
    phaseNumber: 5,
    phaseName: "Fase 5: TWK Kebangsaan, Konstitusi & EYD V",
    tone: "c-crimson",
    title: "UUD NRI 1945, Hierarki Hukum & Lembaga Negara",
    subtitle:
      "Makna 4 alinea Pembukaan UUD 1945, hierarki peraturan perundang-undangan UU 12/2011, serta kewenangan lembaga tinggi negara pasca-amandemen.",
    levelBadge: "Fase 5 · Modul 18",
    estimatedMinutes: 20,
    linkedExerciseType: "Government & Public Administration",
    tags: ["twk", "uud 1945", "hierarki hukum", "uu 12/2011", "mk", "ma", "lembaga negara"],
  },
  {
    id: "mod-19-integritas-antikorupsi",
    moduleNumber: 19,
    phaseNumber: 5,
    phaseName: "Fase 5: TWK Kebangsaan, Konstitusi & EYD V",
    tone: "c-crimson",
    title: "Integritas ASN, Anti-Korupsi & Pelaporan Gratifikasi",
    subtitle:
      "9 nilai integritas KPK, pembeda suap vs gratifikasi vs pemerasan, aturan lapor 30 hari kerja KPK, benturan kepentingan, dan netralitas ASN.",
    levelBadge: "Fase 5 · Modul 19",
    estimatedMinutes: 18,
    linkedExerciseType: "TWK Integritas",
    tags: ["twk", "integritas", "anti-korupsi", "gratifikasi", "kpk", "uu tipikor", "netralitas asn"],
  },
  {
    id: "mod-20-bahasa-eyd-wacana",
    moduleNumber: 20,
    phaseNumber: 5,
    phaseName: "Fase 5: TWK Kebangsaan, Konstitusi & EYD V",
    tone: "c-crimson",
    title: "Bahasa Indonesia EYD V, Kalimat Efektif & Gagasan Utama",
    subtitle:
      "Kaidah EYD Edisi V (kata baku, imbuhan di-, tanda baca, huruf kapital), 5 syarat kalimat efektif, dan teknik bedah gagasan utama teks.",
    levelBadge: "Fase 5 · Modul 20",
    estimatedMinutes: 20,
    linkedExerciseType: "Bahasa Indonesia",
    tags: ["twk", "bahasa indonesia", "eyd v", "kalimat efektif", "kata baku", "gagasan utama"],
  },

  // Fase 6: TKP 1-5, AKHLAK BUMN & Strategi CAT (c-rose)
  {
    id: "mod-21-tkp-pelayanan-jejaring",
    moduleNumber: 21,
    phaseNumber: 6,
    phaseName: "Fase 6: TKP 1-5, AKHLAK BUMN & Strategi CAT",
    tone: "c-rose",
    title: "Kerangka Skor 5 TKP: Pelayanan Publik, Sosial Budaya & Jejaring",
    subtitle:
      "Anatomi skala berbobot 1-5, pembeda opsi skor 5 vs skor 4 pada pelayanan publik, sosial budaya, profesionalisme, dan jejaring kerja.",
    levelBadge: "Fase 6 · Modul 21",
    estimatedMinutes: 18,
    linkedExerciseType: "Work Personality",
    tags: ["tkp", "skor 5", "pelayanan publik", "sosial budaya", "jejaring kerja", "profesionalisme"],
  },
  {
    id: "mod-22-tkp-tik-antiradikalisme",
    moduleNumber: 22,
    phaseNumber: 6,
    phaseName: "Fase 6: TKP 1-5, AKHLAK BUMN & Strategi CAT",
    tone: "c-rose",
    title: "TKP Era Digital: SPBE, Keamanan Siber & Anti-Radikalisme",
    subtitle:
      "Protokol respons skenario hoaks SARA, deteksi dini intoleransi kerja, keamanan data UU PDP, verifikasi TTE, dan layanan digital inklusif.",
    levelBadge: "Fase 6 · Modul 22",
    estimatedMinutes: 18,
    linkedExerciseType: "TKP Anti-Radikalisme",
    tags: ["tkp", "anti-radikalisme", "tik", "spbe", "uu pdp", "keamanan siber", "hoaks sara"],
  },
  {
    id: "mod-23-bumn-akhlak",
    moduleNumber: 23,
    phaseNumber: 6,
    phaseName: "Fase 6: TKP 1-5, AKHLAK BUMN & Strategi CAT",
    tone: "c-rose",
    title: "Core Values AKHLAK BUMN & Dilema Korporasi",
    subtitle:
      "Memetakan 6 nilai inti AKHLAK beserta 18 panduan perilaku resmi Kementerian BUMN dan teknik memilih jawaban terbaik pada skenario RBB.",
    levelBadge: "Fase 6 · Modul 23",
    estimatedMinutes: 18,
    linkedExerciseType: "Core Values AKHLAK",
    tags: ["bumn", "akhlak", "amanah", "kompeten", "harmonis", "loyal", "adaptif", "kolaboratif", "rbb"],
  },
  {
    id: "mod-24-strategi-cat-pacing",
    moduleNumber: 24,
    phaseNumber: 6,
    phaseName: "Fase 6: TKP 1-5, AKHLAK BUMN & Strategi CAT",
    tone: "c-rose",
    title: "Manajemen Waktu CAT, Pacing 54 Detik & Strategi Lulus PG",
    subtitle:
      "Alokasi 100 menit untuk 110 soal SKD, aturan skip detik ke-45, urutan subtes hemat energi kognitif, dan strategi aman melampaui PG.",
    levelBadge: "Fase 6 · Modul 24",
    estimatedMinutes: 16,
    linkedExerciseType: "Situational Judgement",
    tags: ["cat", "manajemen waktu", "pacing", "passing grade", "skd", "strategi ujian"],
  },
];

export const LEARNING_MODULE_COUNT = LEARNING_MODULES_META.length;

type PhaseNumber = LearningModulePhase["phaseNumber"];

const phaseCache = new Map<PhaseNumber, Promise<LearningModule[]>>();

function loadPhaseModules(phaseNumber: PhaseNumber): Promise<LearningModule[]> {
  const cached = phaseCache.get(phaseNumber);
  if (cached) return cached;

  let loader: Promise<LearningModule[]>;
  switch (phaseNumber) {
    case 1:
      loader = import("./phase1Aritmatika").then((m) => m.PHASE1_MODULES);
      break;
    case 2:
      loader = import("./phase2RasioJarak").then((m) => m.PHASE2_MODULES);
      break;
    case 3:
      loader = import("./phase3AljabarDeret").then((m) => m.PHASE3_MODULES);
      break;
    case 4:
      loader = import("./phase4LogikaFigural").then((m) => m.PHASE4_MODULES);
      break;
    case 5:
      loader = import("./phase5TwkKebangsaan").then((m) => m.PHASE5_MODULES);
      break;
    case 6:
      loader = import("./phase6TkpAkhlak").then((m) => m.PHASE6_MODULES);
      break;
  }

  phaseCache.set(phaseNumber, loader);
  return loader;
}

export async function loadLearningModuleById(
  id: string,
): Promise<LearningModule | null> {
  const cleanId = id.trim();
  if (!cleanId) return null;

  const meta = LEARNING_MODULES_META.find((m) => m.id === cleanId);
  if (meta) {
    const phaseModules = await loadPhaseModules(meta.phaseNumber);
    return phaseModules.find((m) => m.id === cleanId) ?? null;
  }

  const all = await loadAllLearningModules();
  return all.find((m) => m.id === cleanId) ?? null;
}

export async function loadAllLearningModules(): Promise<LearningModule[]> {
  const [p1, p2, p3, p4, p5, p6] = await Promise.all([
    loadPhaseModules(1),
    loadPhaseModules(2),
    loadPhaseModules(3),
    loadPhaseModules(4),
    loadPhaseModules(5),
    loadPhaseModules(6),
  ]);
  return [...p1, ...p2, ...p3, ...p4, ...p5, ...p6].sort(
    (a, b) => a.moduleNumber - b.moduleNumber,
  );
}
