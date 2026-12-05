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
    tone: "c-sapphire",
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
  {
    phaseNumber: 7,
    code: "Fase 7",
    title: "Bedah Tryout SKD TWK (Paket 1 · 30 Soal)",
    fullName: "Fase 7: Bedah Tryout SKD TWK (Paket 1 · 30 Soal)",
    subtitle:
      "Kupas tuntas 30 soal TWK Tryout SKD Paket 1: Nasionalisme, Integritas & Gratifikasi, Pilar Negara UUD 1945, Bela Negara, dan Bahasa Indonesia EYD V.",
    focusLabel: "Bedah TWK Paket 1",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 30 Soal TWK",
    tone: "c-crimson",
    moduleIds: [
      "mod-25-skd-twk-nasionalisme",
      "mod-26-skd-twk-integritas",
      "mod-27-skd-twk-konsensus",
      "mod-28-skd-twk-belanegara",
      "mod-29-skd-twk-bahasa",
    ],
    linkedExerciseType: "National Foundation",
  },
  {
    phaseNumber: 8,
    code: "Fase 8",
    title: "Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)",
    fullName: "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)",
    subtitle:
      "Kupas tuntas tiap tipe soal TIU dalam modul tersendiri berbasis diagram visual: Silogisme, Induktif & Evaluasi Argumen, Analitis Peringkat/Rute & Meja Bundar, Berhitung Setara, Deret, Matriks/Tabel Bilangan, Perbandingan 3 Variabel, Kecukupan Data 3 Ranah, Tabel Kombinasi Optimal, serta 3 modul Figural Murni 2026.",
    focusLabel: "Bedah TIU Fokus",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 (35 Soal) + Ekspansi Kisi-Kisi 2026",
    tone: "c-sapphire",
    moduleIds: [
      "mod-30-skd-tiu-silogisme",
      "mod-31-skd-tiu-induktif-argumen",
      "mod-32-skd-tiu-analitis-urutan-jadwal",
      "mod-33-skd-tiu-analitis-bundar-kategori",
      "mod-34-skd-tiu-berhitung-setara",
      "mod-35-skd-tiu-deret-angka",
      "mod-36-skd-tiu-matriks-tabel-angka",
      "mod-37-skd-tiu-perbandingan-kuantitatif",
      "mod-38-skd-tiu-kecukupan-data",
      "mod-39-skd-tiu-soal-cerita-tabel-optimal",
      "mod-40-skd-tiu-figural-matriks",
      "mod-41-skd-tiu-figural-serial",
      "mod-42-skd-tiu-figural-analogi",
    ],
    linkedExerciseType: "TIU Figural Spasial",
  },
  {
    phaseNumber: 9,
    code: "Fase 9",
    title: "Bedah Tryout SKD TKP 6 Aspek (Paket 1 · 45 Soal)",
    fullName: "Fase 9: Bedah Tryout SKD TKP 6 Aspek (Paket 1 · 45 Soal)",
    subtitle:
      "Bedah tuntas seluruh 45 soal TKP Paket 1 skala 5 ke 1 pada 6 aspek resmi KepmenPANRB: Pelayanan Publik, Jejaring Kerja, Sosial Budaya, Profesionalisme, TIK, dan Anti-Radikalisme.",
    focusLabel: "Bedah TKP Paket 1",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 45 Soal TKP",
    tone: "c-rose",
    moduleIds: [
      "mod-37-skd-tkp-pelayanan",
      "mod-38-skd-tkp-jejaring",
      "mod-39-skd-tkp-sosbud",
      "mod-40-skd-tkp-profesionalisme",
      "mod-41-skd-tkp-tik",
      "mod-42-skd-tkp-antiradikalisme",
    ],
    linkedExerciseType: "Work Personality",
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

  // Fase 4: Silogisme, Analitis & Figural (c-sapphire)
  {
    id: "mod-13-silogisme-kuantor",
    moduleNumber: 13,
    phaseNumber: 4,
    phaseName: "Fase 4: Silogisme, Analitis & Figural",
    tone: "c-sapphire",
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
    tone: "c-sapphire",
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
    tone: "c-sapphire",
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
    tone: "c-sapphire",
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

  // Fase 7: Bedah Tryout SKD TWK (c-crimson)
  {
    id: "mod-25-skd-twk-nasionalisme",
    moduleNumber: 25,
    phaseNumber: 7,
    phaseName: "Fase 7: Bedah Tryout SKD TWK (Paket 1 · 30 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 6 Soal TWK",
    tone: "c-crimson",
    title: "TWK · Nasionalisme & Pengamalan Pancasila",
    subtitle:
      "Bedah 6 soal Paket 1: Kompromi Piagam Jakarta, kedaulatan pulau terluar, batas pembubaran ormas, kemanusiaan lintas batas, fungsi sosial hak milik, dan rekonsiliasi pasca-pilkada.",
    levelBadge: "Fase 7 · Bedah TWK #1-6",
    estimatedMinutes: 20,
    linkedExerciseType: "National Foundation",
    tags: ["skd", "bedah paket 1", "twk", "nasionalisme", "pancasila", "sila 1-5", "piagam jakarta"],
  },
  {
    id: "mod-26-skd-twk-integritas",
    moduleNumber: 26,
    phaseNumber: 7,
    phaseName: "Fase 7: Bedah Tryout SKD TWK (Paket 1 · 30 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 6 Soal TWK",
    tone: "c-crimson",
    title: "TWK · Integritas ASN, Gratifikasi & Antikorupsi",
    subtitle:
      "Bedah 6 soal Paket 1: Voucer wisata mitra kerja, netralitas camat di pilkada, antrean izin & pungli, SPPD ganda, perlindungan pelapor (WBS), dan gaya hidup mewah pejabat pajak.",
    levelBadge: "Fase 7 · Bedah TWK #7-12",
    estimatedMinutes: 20,
    linkedExerciseType: "TWK Integritas",
    tags: ["skd", "bedah paket 1", "twk", "integritas", "gratifikasi", "netralitas asn", "wbs", "antikorupsi"],
  },
  {
    id: "mod-27-skd-twk-konsensus",
    moduleNumber: 27,
    phaseNumber: 7,
    phaseName: "Fase 7: Bedah Tryout SKD TWK (Paket 1 · 30 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 6 Soal TWK",
    tone: "c-crimson",
    title: "TWK · Pilar Negara, UUD 1945 & Tata Kelola",
    subtitle:
      "Bedah 6 soal Paket 1: Independensi Bank Sentral, uji publik regulasi, mekanisme pemakzulan Presiden, ratifikasi perjanjian internasional, kewenangan DPD, dan interoperabilitas SPBE.",
    levelBadge: "Fase 7 · Bedah TWK #13-18",
    estimatedMinutes: 22,
    linkedExerciseType: "Government & Public Administration",
    tags: ["skd", "bedah paket 1", "twk", "uud 1945", "pilar negara", "dpd", "pemakzulan", "tata kelola"],
  },
  {
    id: "mod-28-skd-twk-belanegara",
    moduleNumber: 28,
    phaseNumber: 7,
    phaseName: "Fase 7: Bedah Tryout SKD TWK (Paket 1 · 30 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 6 Soal TWK",
    tone: "c-crimson",
    title: "TWK · Bela Negara, Sejarah & Ketahanan Bangsa",
    subtitle:
      "Bedah 6 soal Paket 1: Dekrit Presiden 1959, kedaulatan Rupiah di perbatasan, algoritma polarisasi digital, keteladanan HB IX, partisipasi warga perbatasan, dan pengabdian dokter pulau terluar.",
    levelBadge: "Fase 7 · Bedah TWK #19-24",
    estimatedMinutes: 20,
    linkedExerciseType: "Indonesian History",
    tags: ["skd", "bedah paket 1", "twk", "bela negara", "sejarah", "ketahanan bangsa", "pengabdian profesi"],
  },
  {
    id: "mod-29-skd-twk-bahasa",
    moduleNumber: 29,
    phaseNumber: 7,
    phaseName: "Fase 7: Bedah Tryout SKD TWK (Paket 1 · 30 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 6 Soal TWK",
    tone: "c-crimson",
    title: "TWK · Bahasa Indonesia, EYD V & Wacana",
    subtitle:
      "Bedah 6 soal Paket 1: Gagasan utama paragraf, kesejajaran kalimat efektif, gabungan kata & imbuhan EYD V, huruf kapital geografi vs jenis, simpulan tersirat, dan koherensi kalimat sumbang.",
    levelBadge: "Fase 7 · Bedah TWK #25-30",
    estimatedMinutes: 20,
    linkedExerciseType: "Bahasa Indonesia",
    tags: ["skd", "bedah paket 1", "twk", "bahasa indonesia", "eyd v", "kalimat efektif", "gagasan utama"],
  },

  // Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul, c-sapphire)
  {
    id: "mod-30-skd-tiu-silogisme",
    moduleNumber: 30,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 5 Soal Silogisme",
    tone: "c-sapphire",
    title: "TIU · Silogisme & Logika Deduksi",
    subtitle:
      "Fokus khusus deduksi formal 2-3 premis & narasi (Paket 1 #32, #35, #37, #49, #52): arah panah 'hanya jika', kontraposisi konjungsi, hukum De Morgan, dan kuantor irisan.",
    levelBadge: "Fase 8 · TIU Verbal #1",
    estimatedMinutes: 20,
    linkedExerciseType: "Logical Reasoning",
    tags: ["skd", "tiu", "verbal", "silogisme", "3 premis", "kontraposisi", "de morgan", "kuantor"],
  },
  {
    id: "mod-31-skd-tiu-induktif-argumen",
    moduleNumber: 31,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 (#31,#34,#50,#53) + Evaluasi Argumen 2026",
    tone: "c-sapphire",
    title: "TIU · Penalaran Induktif & Evaluasi Argumen",
    subtitle:
      "Kupas tuntas subtes baru 2026: Generalisasi induktif, isolasi variabel 4 kasus (#31, #34, #50, #53), serta soal Memperkuat dan Memperlemah Argumen.",
    levelBadge: "Fase 8 · TIU Verbal #2",
    estimatedMinutes: 24,
    linkedExerciseType: "Verbal Reasoning",
    tags: ["skd", "tiu", "verbal", "induktif", "memperkuat argumen", "memperlemah argumen", "analogi"],
  },
  {
    id: "mod-32-skd-tiu-analitis-urutan-jadwal",
    moduleNumber: 32,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 (#33,#54) + Peringkat & Rute 2026",
    tone: "c-sapphire",
    title: "TIU · Analitis: Urutan, Peringkat, Jadwal & Rute",
    subtitle:
      "Fokus pemetaan slot linear, antrean jadwal bersyarat (#33 & #54), pemeringkatan bertingkat, serta penentuan rute dan jalur terhubung.",
    levelBadge: "Fase 8 · TIU Verbal #3",
    estimatedMinutes: 20,
    linkedExerciseType: "Penalaran Analitis & Data",
    tags: ["skd", "tiu", "analitis", "urutan", "peringkat", "jadwal", "rute", "slot linear"],
  },
  {
    id: "mod-33-skd-tiu-analitis-bundar-kategori",
    moduleNumber: 33,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 (#36,#51) + Distribusi & Kategori 2026",
    tone: "c-sapphire",
    title: "TIU · Analitis: Meja Bundar & Distribusi Kategori",
    subtitle:
      "Fokus khusus susunan melingkar (Meja Bundar #36 & #51), pengelompokan tim, serta pemetaan tabel distribusi kategori bersyarat.",
    levelBadge: "Fase 8 · TIU Verbal #4",
    estimatedMinutes: 20,
    linkedExerciseType: "Penalaran Analitis & Data",
    tags: ["skd", "tiu", "analitis", "meja bundar", "distribusi", "kategori", "susunan posisi"],
  },
  {
    id: "mod-34-skd-tiu-berhitung-setara",
    moduleNumber: 34,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 (#39) + Operasi Setara 2026",
    tone: "c-sapphire",
    title: "TIU · Berhitung Cepat, Pecahan & Operasi Setara",
    subtitle:
      "Fokus berhitung tanpa kalkulator: aljabar selisih kuadrat (#39), pecahan istimewa, serta trik Perkalian Setara & Pembagian Setara di kisi-kisi 2026.",
    levelBadge: "Fase 8 · TIU Numerik #1",
    estimatedMinutes: 20,
    linkedExerciseType: "Quantitative Reasoning",
    tags: ["skd", "tiu", "numerik", "berhitung cepat", "perkalian setara", "pembagian setara", "pecahan"],
  },
  {
    id: "mod-35-skd-tiu-deret-angka",
    moduleNumber: 35,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 (#38,#41) + Fibonacci & Campuran 2026",
    tone: "c-sapphire",
    title: "TIU · Deret Angka, Pecahan & Fibonacci",
    subtitle:
      "Fokus khusus barisan 1-D: deret 1 sampai 3 larik lompat (#38), deret pecahan kuadrat (#41), barisan Fibonacci modifikasi, serta operasi campuran.",
    levelBadge: "Fase 8 · TIU Numerik #2",
    estimatedMinutes: 20,
    linkedExerciseType: "Numerical Matrix",
    tags: ["skd", "tiu", "numerik", "deret angka", "3 larik", "pecahan", "fibonacci", "campuran"],
  },
  {
    id: "mod-36-skd-tiu-matriks-tabel-angka",
    moduleNumber: 36,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 (#40) + Pola Tabel 2026",
    tone: "c-sapphire",
    title: "TIU · Matriks Deret 3x3 & Pola Bilangan Tabel",
    subtitle:
      "Fokus khusus pola numerik 2 dimensi: Matriks Angka 3x3 (#40 + variasi kolom) serta Pola Bilangan Tabel multi-kolom kisi-kisi TIU 2026.",
    levelBadge: "Fase 8 · TIU Numerik #3",
    estimatedMinutes: 20,
    linkedExerciseType: "Numerical Matrix",
    tags: ["skd", "tiu", "numerik", "matriks deret", "matriks 3x3", "pola bilangan tabel", "digit satuan"],
  },
  {
    id: "mod-37-skd-tiu-perbandingan-kuantitatif",
    moduleNumber: 37,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 (#43,#44,#46) + 3 Variabel 2026",
    tone: "c-sapphire",
    title: "TIU · Perbandingan Kuantitatif (X-Y & 3 Variabel)",
    subtitle:
      "Fokus khusus membandingkan 2 variabel (X vs Y) & mengurutkan 3 variabel (P, Q, R) lewat uji 4 zona bilangan (#43, #44, #46).",
    levelBadge: "Fase 8 · TIU Numerik #4",
    estimatedMinutes: 20,
    linkedExerciseType: "TIU Perbandingan Kuantitatif",
    tags: ["skd", "tiu", "numerik", "perbandingan kuantitatif", "x vs y", "3 variabel", "zona bilangan"],
  },
  {
    id: "mod-38-skd-tiu-kecukupan-data",
    moduleNumber: 38,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 (#48) + Kecukupan Data 3 Ranah 2026",
    tone: "c-sapphire",
    title: "TIU · Kecukupan Data (Aljabar, Bilangan & Cerita)",
    subtitle:
      "Fokus subtes primadona SKD 2026 (#48 + 3 ranah lengkap): alur eliminasi A-E untuk Kecukupan Data Aljabar, Teori Bilangan, dan Soal Cerita.",
    levelBadge: "Fase 8 · TIU Numerik #5",
    estimatedMinutes: 22,
    linkedExerciseType: "TIU Perbandingan Kuantitatif",
    tags: ["skd", "tiu", "numerik", "kecukupan data", "data sufficiency", "aljabar", "bilangan"],
  },
  {
    id: "mod-39-skd-tiu-soal-cerita-tabel-optimal",
    moduleNumber: 39,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 (#42,#45,#47) + Tabel Optimal 2026",
    tone: "c-sapphire",
    title: "TIU · Soal Cerita, Tabel Pernyataan & Kombinasi Optimal",
    subtitle:
      "Fokus khusus pemodelan aljabar soal cerita (#42, #45, #47), plus dua format HOTS 2026: Tabel Kombinasi Pernyataan dan Kombinasi Optimal.",
    levelBadge: "Fase 8 · TIU Numerik #6",
    estimatedMinutes: 24,
    linkedExerciseType: "Aljabar",
    tags: ["skd", "tiu", "numerik", "soal cerita", "tabel pernyataan", "kombinasi optimal", "tarif progresif"],
  },
  {
    id: "mod-40-skd-tiu-figural-matriks",
    moduleNumber: 40,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 4 SVG Matriks Figural",
    tone: "c-sapphire",
    title: "TIU · Figural Penalaran Matriks 3x3",
    subtitle:
      "Fokus penuh subtes baru SKD 2026 (menggantikan Ketidaksamaan): Matriks XOR (#55), penjumlahan figur (#58), Latin Square 3 atribut (#61), dan hitung titik (#64).",
    levelBadge: "Fase 8 · TIU Figural #1",
    estimatedMinutes: 20,
    linkedExerciseType: "TIU Figural Spasial",
    tags: ["skd", "tiu", "figural", "matriks 3x3", "xor", "latin square", "spasial"],
  },
  {
    id: "mod-41-skd-tiu-figural-serial",
    moduleNumber: 41,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 4 SVG Figural Serial",
    tone: "c-sapphire",
    title: "TIU · Figural Serial & Lintasan Spasial",
    subtitle:
      "Fokus deret figur berurutan: serial 8-sektor bertingkat (#56), pergeseran & rotasi terpadu (#59), deret 2-larik selang-seling (#62), dan lintasan kisi 3x3 (#65).",
    levelBadge: "Fase 8 · TIU Figural #2",
    estimatedMinutes: 20,
    linkedExerciseType: "TIU Figural Spasial",
    tags: ["skd", "tiu", "figural", "serial", "deret gambar", "8 sektor", "2 larik", "lintasan"],
  },
  {
    id: "mod-42-skd-tiu-figural-analogi",
    moduleNumber: 42,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 3 SVG Figural Analogi",
    tone: "c-sapphire",
    title: "TIU · Figural Analogi Transformasi",
    subtitle:
      "Fokus memetakan hukum transformasi A → B untuk C → ? (#57, #60, #63): pergeseran kuadran, tukar warna/ukuran, rotasi -90 derajat, serta anti-jebakan pencerminan.",
    levelBadge: "Fase 8 · TIU Figural #3",
    estimatedMinutes: 18,
    linkedExerciseType: "Abstract Reasoning",
    tags: ["skd", "tiu", "figural", "analogi", "rotasi", "inversi warna", "pencerminan"],
  },

  // Fase 9: Bedah Tryout SKD TKP 6 Aspek (c-rose)
  {
    id: "mod-37-skd-tkp-pelayanan",
    moduleNumber: 43,
    phaseNumber: 9,
    phaseName: "Fase 9: Bedah Tryout SKD TKP 6 Aspek (Paket 1 · 45 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 10 Soal TKP",
    tone: "c-rose",
    title: "TKP · Pelayanan Publik & Solusi Cepat",
    subtitle:
      "Bedah 10 soal Pelayanan Publik Paket 1: Pembeda Skor 5 vs Skor 4 pada antrean warga, keluhan publik, layanan inklusif difabel/lansia, dan perbaikan prosedur loket.",
    levelBadge: "Fase 9 · Bedah TKP Pelayanan",
    estimatedMinutes: 25,
    linkedExerciseType: "Work Personality",
    tags: ["skd", "bedah paket 1", "tkp", "pelayanan publik", "skor 5", "layanan inklusif"],
  },
  {
    id: "mod-38-skd-tkp-jejaring",
    moduleNumber: 44,
    phaseNumber: 9,
    phaseName: "Fase 9: Bedah Tryout SKD TKP 6 Aspek (Paket 1 · 45 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 6 Soal TKP",
    tone: "c-rose",
    title: "TKP · Jejaring Kerja & Kolaborasi Lintas Unit",
    subtitle:
      "Bedah 6 soal Jejaring Kerja Paket 1: Mediasi tanpa menyalahkan, kalibrasi standar lintas dinas, sinkronisasi agenda bersama, dan merawat kepercayaan mitra kerja.",
    levelBadge: "Fase 9 · Bedah TKP Jejaring",
    estimatedMinutes: 20,
    linkedExerciseType: "Behavioral Competencies",
    tags: ["skd", "bedah paket 1", "tkp", "jejaring kerja", "kolaborasi", "mediasi"],
  },
  {
    id: "mod-39-skd-tkp-sosbud",
    moduleNumber: 45,
    phaseNumber: 9,
    phaseName: "Fase 9: Bedah Tryout SKD TKP 6 Aspek (Paket 1 · 45 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 3 Soal TKP + 1 Bonus",
    tone: "c-rose",
    title: "TKP · Sosial Budaya, Adat & Keberagaman",
    subtitle:
      "Bedah 3 soal Sosial Budaya Paket 1 + 1 studi kasus tambahan: Mediasi lahan adat, empati lintas budaya di daerah penempatan, bahasa lokal, dan kohesi warga.",
    levelBadge: "Fase 9 · Bedah TKP Sosbud",
    estimatedMinutes: 18,
    linkedExerciseType: "Behavioral Competencies",
    tags: ["skd", "bedah paket 1", "tkp", "sosial budaya", "keberagaman", "adat"],
  },
  {
    id: "mod-40-skd-tkp-profesionalisme",
    moduleNumber: 46,
    phaseNumber: 9,
    phaseName: "Fase 9: Bedah Tryout SKD TKP 6 Aspek (Paket 1 · 45 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 11 Soal TKP",
    tone: "c-rose",
    title: "TKP · Profesionalisme, Integritas Kerja & Fokus Target",
    subtitle:
      "Bedah 11 soal Profesionalisme Paket 1: Menolak intervensi senior secara objektif, manajemen tenggat krisis, dokumentasi resmi, dan tanggung jawab mutu kerja ASN.",
    levelBadge: "Fase 9 · Bedah TKP Profesionalisme",
    estimatedMinutes: 25,
    linkedExerciseType: "Work Personality",
    tags: ["skd", "bedah paket 1", "tkp", "profesionalisme", "objektivitas", "target kerja"],
  },
  {
    id: "mod-41-skd-tkp-tik",
    moduleNumber: 47,
    phaseNumber: 9,
    phaseName: "Fase 9: Bedah Tryout SKD TKP 6 Aspek (Paket 1 · 45 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 8 Soal TKP",
    tone: "c-rose",
    title: "TKP · Teknologi Informasi, SPBE & Keamanan Data",
    subtitle:
      "Bedah 8 soal TIK Paket 1: Jejak audit akun loket, keamanan data pribadi UU PDP, literasi aplikasi baru tim lintas generasi, verifikasi TTE, dan mitigasi gangguan sistem.",
    levelBadge: "Fase 9 · Bedah TKP TIK",
    estimatedMinutes: 22,
    linkedExerciseType: "TKP TIK & Layanan Digital",
    tags: ["skd", "bedah paket 1", "tkp", "tik", "spbe", "uu pdp", "keamanan siber", "jejak audit"],
  },
  {
    id: "mod-42-skd-tkp-antiradikalisme",
    moduleNumber: 48,
    phaseNumber: 9,
    phaseName: "Fase 9: Bedah Tryout SKD TKP 6 Aspek (Paket 1 · 45 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 7 Soal TKP",
    tone: "c-rose",
    title: "TKP · Anti-Radikalisme & Moderasi Ruang Kerja",
    subtitle:
      "Bedah 7 soal Anti-Radikalisme Paket 1: Moderasi konten intoleran portal instansi, tabayyun & pelaporan berjenjang, membentengi tim dari eksklusivisme, dan edukasi kebangsaan.",
    levelBadge: "Fase 9 · Bedah TKP Anti-Radikalisme",
    estimatedMinutes: 22,
    linkedExerciseType: "TKP Anti-Radikalisme",
    tags: ["skd", "bedah paket 1", "tkp", "anti-radikalisme", "moderasi", "intoleransi", "hoaks sara"],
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
    case 7:
      loader = import("./phase7SkdTwk").then((m) => m.PHASE7_MODULES);
      break;
    case 8:
      loader = Promise.all([
        import("./phase8SkdTiuVerbalNum"),
        import("./phase8SkdTiuFigural"),
      ]).then(([verbalNum, figural]) => [
        ...verbalNum.PHASE8_VERBAL_NUM_MODULES,
        ...figural.PHASE8_FIGURAL_MODULES,
      ]);
      break;
    case 9:
      loader = import("./phase9SkdTkp").then((m) => m.PHASE9_MODULES);
      break;
    default:
      loader = Promise.resolve([]);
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
  const phases = await Promise.all(
    ([1, 2, 3, 4, 5, 6, 7, 8, 9] as PhaseNumber[]).map((n) => loadPhaseModules(n)),
  );
  return phases.flat().sort((a, b) => a.moduleNumber - b.moduleNumber);
}
