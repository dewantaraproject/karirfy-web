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
    title: "Bedah Tryout SKD TIU Visual & Logika (Paket 1 · 35 Soal)",
    fullName: "Fase 8: Bedah Tryout SKD TIU Visual & Logika (Paket 1 · 35 Soal)",
    subtitle:
      "Kupas 35 soal TIU Paket 1 berbasis diagram visual interaktif: Silogisme & Induktif, Logika & Jadwal, Aljabar, Deret & Matriks 3x3, Perbandingan 3 Variabel, serta 11 Figural SVG asli.",
    focusLabel: "Bedah TIU Paket 1",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 35 Soal TIU",
    tone: "c-graphite",
    moduleIds: [
      "mod-30-skd-tiu-silogisme-analitis",
      "mod-31-skd-tiu-logika-deduksi",
      "mod-32-skd-tiu-aljabar-cerita",
      "mod-33-skd-tiu-deret-matriks-angka",
      "mod-34-skd-tiu-jarak-perbandingan",
      "mod-35-skd-tiu-matriks-spasial",
      "mod-36-skd-tiu-serial-analogi",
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

  // Fase 8: Bedah Tryout SKD TIU Visual & Logika (c-graphite)
  {
    id: "mod-30-skd-tiu-silogisme-analitis",
    moduleNumber: 30,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Visual & Logika (Paket 1 · 35 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 7 Soal TIU",
    tone: "c-graphite",
    title: "TIU · Silogisme, Induktif & Analitis",
    subtitle:
      "Bedah 7 soal Paket 1: Generalisasi obat puskesmas & waktu bongkar muat, syarat mutlak kenaikan pangkat, arsip digital, cadangan air, dermaga 6 kapal, dan meja bundar 6 dokter.",
    levelBadge: "Fase 8 · Bedah TIU #31-37",
    estimatedMinutes: 24,
    linkedExerciseType: "Verbal Reasoning",
    tags: ["skd", "bedah paket 1", "tiu", "silogisme", "induktif", "analitis", "meja bundar"],
  },
  {
    id: "mod-31-skd-tiu-logika-deduksi",
    moduleNumber: 31,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Visual & Logika (Paket 1 · 35 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 6 Soal TIU",
    tone: "c-graphite",
    title: "TIU · Logika Deduksi, Induktif & Jadwal",
    subtitle:
      "Bedah 6 soal Paket 1: Kontraposisi tugas belajar ASN & raperda, uji klaim induktif banjir bandang & gudang beras, meja bundar 6 delegasi, dan antrean jadwal 6 kereta.",
    levelBadge: "Fase 8 · Bedah TIU #49-54",
    estimatedMinutes: 22,
    linkedExerciseType: "Logical Reasoning",
    tags: ["skd", "bedah paket 1", "tiu", "logika", "kontraposisi", "induktif", "jadwal"],
  },
  {
    id: "mod-32-skd-tiu-aljabar-cerita",
    moduleNumber: 32,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Visual & Logika (Paket 1 · 35 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 4 Soal TIU",
    tone: "c-graphite",
    title: "TIU · Hitung Cepat, Aljabar & Soal Cerita",
    subtitle:
      "Bedah 4 soal Paket 1: Identitas selisih kuadrat & pangkat pecahan, ekspansi luas parkir persen, tarif cetak progresif bertingkat, dan margin laba + ongkir distributor.",
    levelBadge: "Fase 8 · Bedah TIU Aljabar",
    estimatedMinutes: 20,
    linkedExerciseType: "Aljabar",
    tags: ["skd", "bedah paket 1", "tiu", "aljabar", "hitung cepat", "tarif progresif", "aritmatika sosial"],
  },
  {
    id: "mod-33-skd-tiu-deret-matriks-angka",
    moduleNumber: 33,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Visual & Logika (Paket 1 · 35 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 3 Soal TIU + 1 Bonus",
    tone: "c-graphite",
    title: "TIU · Deret Angka, Pecahan & Matriks 3x3",
    subtitle:
      "Bedah 3 soal Paket 1 + 1 latihan pola kolom: Barisan 3 larik loncat, matriks angka 3x3 pola baris (2c1 + c2/2), deret pecahan kuadrat bertingkat, dan matriks pola kolom.",
    levelBadge: "Fase 8 · Bedah Deret & Matriks",
    estimatedMinutes: 20,
    linkedExerciseType: "Numerical Matrix",
    tags: ["skd", "bedah paket 1", "tiu", "deret angka", "deret pecahan", "matriks angka 3x3"],
  },
  {
    id: "mod-34-skd-tiu-jarak-perbandingan",
    moduleNumber: 34,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Visual & Logika (Paket 1 · 35 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 4 Soal TIU",
    tone: "c-graphite",
    title: "TIU · Perbandingan X-Y, 3 Variabel & Kecukupan Data",
    subtitle:
      "Bedah 4 soal Paket 1: Pecahan istimewa X vs Y, rata-rata aljabar berparameter n, urutan tiga bentuk akar (P, Q, R), dan uji kecukupan pernyataan (1) & (2).",
    levelBadge: "Fase 8 · Bedah Kuantitatif",
    estimatedMinutes: 20,
    linkedExerciseType: "TIU Perbandingan Kuantitatif",
    tags: ["skd", "bedah paket 1", "tiu", "perbandingan kuantitatif", "3 variabel", "kecukupan data"],
  },
  {
    id: "mod-35-skd-tiu-matriks-spasial",
    moduleNumber: 35,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Visual & Logika (Paket 1 · 35 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 5 Soal TIU Figural",
    tone: "c-graphite",
    title: "TIU · Penalaran Matriks 3x3 & Spasial",
    subtitle:
      "Bedah 5 soal Figural Spasial Paket 1 (#61-#65): Matriks 3x3 Latin Square 3 atribut, deret 2-larik selang-seling, analogi rotasi-inversi, matriks hitung titik hitam/putih, dan lintasan 3 objek kisi 3x3.",
    levelBadge: "Fase 8 · Bedah Figural #61-65",
    estimatedMinutes: 22,
    linkedExerciseType: "TIU Figural Spasial",
    tags: ["skd", "bedah paket 1", "tiu", "figural", "matriks 3x3", "spasial", "latin square", "rotasi"],
  },
  {
    id: "mod-36-skd-tiu-serial-analogi",
    moduleNumber: 36,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Visual & Logika (Paket 1 · 35 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 6 Soal TIU Figural",
    tone: "c-graphite",
    title: "TIU · Figural Serial, Analogi & Operasi XOR",
    subtitle:
      "Bedah 6 soal Figural Abstrak Paket 1 (#55-#60): Matriks tumpang-tindih XOR, deret 8-sektor bertingkat (+1,+2,+3,+4), analogi +2 kuadran & tukar warna, matriks penjumlahan lingkaran, rotasi -90 derajat, dan duplikasi elemen.",
    levelBadge: "Fase 8 · Bedah Figural #55-60",
    estimatedMinutes: 22,
    linkedExerciseType: "Abstract Reasoning",
    tags: ["skd", "bedah paket 1", "tiu", "figural", "serial", "analogi", "xor", "abstract reasoning"],
  },

  // Fase 9: Bedah Tryout SKD TKP 6 Aspek (c-rose)
  {
    id: "mod-37-skd-tkp-pelayanan",
    moduleNumber: 37,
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
    moduleNumber: 38,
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
    moduleNumber: 39,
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
    moduleNumber: 40,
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
    moduleNumber: 41,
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
    moduleNumber: 42,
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
