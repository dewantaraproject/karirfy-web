import type { FiguralCubeCell, FiguralOddPanel, QuestionItem } from "../../types";

export interface FiguralSpatialHelpers {
  makeOddPanels: (specs: Array<Omit<FiguralOddPanel, "label">>) => FiguralOddPanel[];
  makeOddOptions: () => { id: string; text: string }[];
  buildCubeOppositeQuestion: (cfg: {
    id: string;
    category: string;
    caption: string;
    cells: FiguralCubeCell[];
    targetFace: string;
    explanationRule: string;
  }) => QuestionItem;
  buildCubeNonAdjacentQuestion: (cfg: {
    id: string;
    category: string;
    caption: string;
    cells: FiguralCubeCell[];
    targetPair: [string, string];
    distractorPairs: Array<[string, string]>;
    correctIndex: number;
    explanationRule: string;
  }) => QuestionItem;
}

const SYMBOLS: Array<NonNullable<FiguralCubeCell["symbol"]>> = [
  "circle",
  "triangle",
  "square",
  "diamond",
  "star",
  "cross",
];

const TONES: Array<NonNullable<FiguralCubeCell["tone"]>> = ["navy", "red", "pearl"];

function makeNetCells(
  coords: Array<[number, number]>,
  labels: [string, string, string, string, string, string],
  symbolShift = 0,
  toneShift = 0,
): FiguralCubeCell[] {
  return coords.map(([row, col], idx) => ({
    row,
    col,
    faceLabel: labels[idx],
    symbol: SYMBOLS[(idx + symbolShift) % SYMBOLS.length],
    tone: TONES[(idx + toneShift) % TONES.length],
  }));
}

// All 11 valid hexomino cube nets (3D-verified by solveCubeNetOpposites)
const NET_141_A: Array<[number, number]> = [[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [2, 0]];
const NET_141_B: Array<[number, number]> = [[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1]];
const NET_141_C: Array<[number, number]> = [[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [2, 2]];
const NET_141_D: Array<[number, number]> = [[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [2, 3]];
const NET_141_E: Array<[number, number]> = [[0, 1], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1]];
const NET_141_F: Array<[number, number]> = [[0, 1], [1, 0], [1, 1], [1, 2], [1, 3], [2, 2]];
const NET_132_A: Array<[number, number]> = [[0, 0], [1, 0], [1, 1], [1, 2], [2, 2], [2, 3]];
const NET_132_B: Array<[number, number]> = [[0, 1], [1, 0], [1, 1], [1, 2], [2, 2], [2, 3]];
const NET_132_C: Array<[number, number]> = [[0, 2], [1, 0], [1, 1], [1, 2], [2, 2], [2, 3]];
const NET_222: Array<[number, number]> = [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3]];
const NET_33: Array<[number, number]> = [[0, 0], [0, 1], [0, 2], [1, 2], [1, 3], [1, 4]];

export function buildFiguralSpatialExpansion(h: FiguralSpatialHelpers): QuestionItem[] {
  const { makeOddPanels, makeOddOptions, buildCubeOppositeQuestion, buildCubeNonAdjacentQuestion } = h;
  const optLetters = ["a", "b", "c", "d", "e"] as const;

  const oddRotSpecs: Array<{
    id: string;
    motif: "l-hook" | "flag-arrow" | "t-notch";
    motifName: string;
    caption: string;
    angles: [number, number, number, number, number];
    oddIdx: 0 | 1 | 2 | 3 | 4;
    tone: "navy" | "red" | "pearl";
  }> = [
    {
      id: "cpns26_fig_odd_13",
      motif: "l-hook",
      motifName: "pengait L bertitik",
      caption: "Rotasi Miring 45 Derajat vs Pencerminan (Pengait L)",
      angles: [45, 135, 225, 315, 90],
      oddIdx: 0,
      tone: "navy",
    },
    {
      id: "cpns26_fig_odd_14",
      motif: "l-hook",
      motifName: "pengait L bertitik",
      caption: "Ketidaksamaan Orientasi Pengait L (Sudut 30-300)",
      angles: [30, 120, 210, 300, 60],
      oddIdx: 1,
      tone: "red",
    },
    {
      id: "cpns26_fig_odd_15",
      motif: "l-hook",
      motifName: "pengait L bertitik",
      caption: "Audit Pencerminan Bidang Datar (Pengait L Mutiara)",
      angles: [15, 105, 195, 285, 345],
      oddIdx: 3,
      tone: "pearl",
    },
    {
      id: "cpns26_fig_odd_16",
      motif: "l-hook",
      motifName: "pengait L bertitik",
      caption: "Rotasi 60 Derajat vs Refleksi (Pengait L)",
      angles: [60, 150, 240, 330, 0],
      oddIdx: 4,
      tone: "navy",
    },
    {
      id: "cpns26_fig_odd_17",
      motif: "flag-arrow",
      motifName: "panah berbendera",
      caption: "Ketidaksamaan Panah Berbendera (Sudut Diagonal)",
      angles: [45, 135, 225, 315, 180],
      oddIdx: 1,
      tone: "red",
    },
    {
      id: "cpns26_fig_odd_18",
      motif: "flag-arrow",
      motifName: "panah berbendera",
      caption: "Rotasi vs Pencerminan Panah Berbendera (30-300)",
      angles: [30, 120, 210, 300, 270],
      oddIdx: 2,
      tone: "navy",
    },
    {
      id: "cpns26_fig_odd_19",
      motif: "flag-arrow",
      motifName: "panah berbendera",
      caption: "Identifikasi Refleksi Panah Berbendera (Sudut 15-285)",
      angles: [15, 105, 195, 285, 75],
      oddIdx: 3,
      tone: "pearl",
    },
    {
      id: "cpns26_fig_odd_20",
      motif: "flag-arrow",
      motifName: "panah berbendera",
      caption: "Uji Kongruensi Rotasi Panah Berbendera",
      angles: [60, 150, 240, 330, 120],
      oddIdx: 0,
      tone: "red",
    },
    {
      id: "cpns26_fig_odd_21",
      motif: "t-notch",
      motifName: "huruf T bertakik",
      caption: "Rotasi 45 Derajat vs Cermin (T Bertakik)",
      angles: [45, 135, 225, 315, 270],
      oddIdx: 2,
      tone: "navy",
    },
    {
      id: "cpns26_fig_odd_22",
      motif: "t-notch",
      motifName: "huruf T bertakik",
      caption: "Deteksi Pencerminan Sisi Takik (T Bertakik Merah)",
      angles: [30, 120, 210, 300, 150],
      oddIdx: 4,
      tone: "red",
    },
    {
      id: "cpns26_fig_odd_23",
      motif: "t-notch",
      motifName: "huruf T bertakik",
      caption: "Orientasi T Bertakik pada Putaran Bebas",
      angles: [15, 105, 195, 285, 0],
      oddIdx: 0,
      tone: "pearl",
    },
    {
      id: "cpns26_fig_odd_24",
      motif: "t-notch",
      motifName: "huruf T bertakik",
      caption: "Perbandingan Rotasi Murni vs Refleksi (T Bertakik)",
      angles: [60, 150, 240, 330, 210],
      oddIdx: 1,
      tone: "navy",
    },
  ];

  const oddRotQuestions: QuestionItem[] = oddRotSpecs.map((spec) => {
    const oddLetter = optLetters[spec.oddIdx];
    const oddCap = oddLetter.toUpperCase();
    return {
      id: spec.id,
      type: "TIU Figural Spasial",
      category: "Figural Ketidaksamaan - Rotasi 2D vs Pencerminan",
      question: `Empat dari lima gambar ${spec.motifName} berikut saling kongruen melalui rotasi 2D di bidang datar. Pilih satu gambar yang BERBEDA karena mengalami pencerminan (refleksi):`,
      options: makeOddOptions(),
      correct: oddLetter,
      visual: {
        kind: "figural-odd-one",
        caption: spec.caption,
        panels: makeOddPanels(
          spec.angles.map((rotation, idx) => ({
            motif: spec.motif,
            rotation,
            mirrored: idx === spec.oddIdx,
            tone: spec.tone,
          })),
        ),
      },
      discussion: `1. Putar empat gambar non-cermin searah/berlawanan jarum jam pada bidang datar: orientasi sisi aksen dan arah belokannya selalu identik.\n2. Hanya Gambar ${oddCap} yang telah dicerminkan sehingga posisi aksen berpindah ke sisi berlawanan dan tidak mungkin berimpit dengan empat gambar lainnya hanya lewat rotasi 2D.`,
    };
  });

  const oddPolygonQuestions: QuestionItem[] = [
    {
      id: "cpns26_fig_odd_25",
      type: "TIU Figural Spasial",
      category: "Figural Ketidaksamaan - Relasi Sisi Poligon & Titik",
      question:
        "Amati hubungan antara jumlah sisi segi banyak (poligon) dan jumlah titik di bagian dalamnya. Pilih satu gambar yang menyimpang dari aturan mayoritas:",
      options: makeOddOptions(),
      correct: "b",
      visual: {
        kind: "figural-odd-one",
        caption: "Aturan Kesamaan Jumlah Sisi dan Titik (S = T)",
        panels: makeOddPanels([
          { motif: "polygon-dots", rotation: 0, sides: 3, dots: 3, tone: "navy" },
          { motif: "polygon-dots", rotation: 15, sides: 5, dots: 3, tone: "navy" },
          { motif: "polygon-dots", rotation: 30, sides: 4, dots: 4, tone: "navy" },
          { motif: "polygon-dots", rotation: 0, sides: 6, dots: 6, tone: "navy" },
          { motif: "polygon-dots", rotation: 18, sides: 5, dots: 5, tone: "navy" },
        ]),
      },
      discussion:
        "1. Hitung pasangan (sisi, titik): A = (3, 3), C = (4, 4), D = (6, 6), dan E = (5, 5). Keempatnya mematuhi aturan jumlah titik tepat sama dengan jumlah sisi (sisi - titik = 0).\n2. Pada Gambar B, segilima (5 sisi) hanya berisi 3 titik (selisih 2), sehingga Gambar B yang berbeda.",
    },
    {
      id: "cpns26_fig_odd_26",
      type: "TIU Figural Spasial",
      category: "Figural Ketidaksamaan - Relasi Sisi Poligon & Titik",
      question:
        "Empat gambar memiliki relasi numerik yang konsisten antara banyak sisi bangun datar dan banyak titik di dalamnya. Manakah satu gambar yang berbeda?",
      options: makeOddOptions(),
      correct: "d",
      visual: {
        kind: "figural-odd-one",
        caption: "Aturan Selisih Tetap Sisi - Titik = 1",
        panels: makeOddPanels([
          { motif: "polygon-dots", rotation: 0, sides: 4, dots: 3, tone: "red" },
          { motif: "polygon-dots", rotation: 20, sides: 5, dots: 4, tone: "red" },
          { motif: "polygon-dots", rotation: 10, sides: 6, dots: 5, tone: "red" },
          { motif: "polygon-dots", rotation: 0, sides: 6, dots: 4, tone: "red" },
          { motif: "polygon-dots", rotation: 30, sides: 3, dots: 2, tone: "red" },
        ]),
      },
      discussion:
        "1. Pada A (4 sisi, 3 titik), B (5 sisi, 4 titik), C (6 sisi, 5 titik), dan E (3 sisi, 2 titik), jumlah titik selalu tepat 1 kurangnya dari jumlah sisi (sisi - titik = 1).\n2. Pada Gambar D, segienam (6 sisi) berisi 4 titik (selisih 2), sehingga Gambar D menyimpang.",
    },
    {
      id: "cpns26_fig_odd_27",
      type: "TIU Figural Spasial",
      category: "Figural Ketidaksamaan - Relasi Sisi Poligon & Titik",
      question:
        "Perhatikan pola banyak sisi poligon terhadap banyak titik bagian dalam pada lima panel berikut. Tentukan satu gambar yang tidak mengikuti aturan:",
      options: makeOddOptions(),
      correct: "e",
      visual: {
        kind: "figural-odd-one",
        caption: "Aturan Selisih Tetap Sisi - Titik = 2",
        panels: makeOddPanels([
          { motif: "polygon-dots", rotation: 0, sides: 5, dots: 3, tone: "pearl" },
          { motif: "polygon-dots", rotation: 15, sides: 6, dots: 4, tone: "pearl" },
          { motif: "polygon-dots", rotation: 30, sides: 4, dots: 2, tone: "pearl" },
          { motif: "polygon-dots", rotation: 45, sides: 3, dots: 1, tone: "pearl" },
          { motif: "polygon-dots", rotation: 0, sides: 5, dots: 4, tone: "pearl" },
        ]),
      },
      discussion:
        "1. Gambar A (5-3=2), B (6-4=2), C (4-2=2), dan D (3-1=2) seluruhnya memenuhi selisih tetap sisi dikurangi titik = 2.\n2. Hanya Gambar E (5 sisi dan 4 titik, selisih 1) yang melanggar aturan tersebut.",
    },
    {
      id: "cpns26_fig_odd_28",
      type: "TIU Figural Spasial",
      category: "Figural Ketidaksamaan - Relasi Sisi Poligon & Titik",
      question:
        "Bandingkan jumlah sisi bangun luar dengan jumlah titik bagian dalam di kelima gambar. Pilih satu gambar yang melanggar pola:",
      options: makeOddOptions(),
      correct: "a",
      visual: {
        kind: "figural-odd-one",
        caption: "Aturan Titik Lebih Banyak 1 dari Sisi (T = S + 1)",
        panels: makeOddPanels([
          { motif: "polygon-dots", rotation: 10, sides: 4, dots: 4, tone: "navy" },
          { motif: "polygon-dots", rotation: 0, sides: 3, dots: 4, tone: "navy" },
          { motif: "polygon-dots", rotation: 15, sides: 4, dots: 5, tone: "navy" },
          { motif: "polygon-dots", rotation: 30, sides: 5, dots: 6, tone: "navy" },
          { motif: "polygon-dots", rotation: 45, sides: 3, dots: 4, tone: "navy" },
        ]),
      },
      discussion:
        "1. Gambar B (3 sisi, 4 titik), C (4 sisi, 5 titik), D (5 sisi, 6 titik), dan E (3 sisi, 4 titik) semuanya memenuhi pola titik = sisi + 1 (sisi - titik = -1).\n2. Hanya Gambar A yang memiliki jumlah titik sama dengan sisi (4 sisi, 4 titik), sehingga Gambar A adalah pengecualian.",
    },
    {
      id: "cpns26_fig_odd_29",
      type: "TIU Figural Spasial",
      category: "Figural Ketidaksamaan - Paritas Sisi & Titik",
      question:
        "Analisis jumlah total unsur (banyak sisi poligon ditambah banyak titik di dalam) pada kelima gambar. Pilih satu gambar yang memiliki paritas (genap/ganjil) berbeda:",
      options: makeOddOptions(),
      correct: "c",
      visual: {
        kind: "figural-odd-one",
        caption: "Paritas Genap Jumlah Sisi + Titik",
        panels: makeOddPanels([
          { motif: "polygon-dots", rotation: 0, sides: 3, dots: 1, tone: "red" },
          { motif: "polygon-dots", rotation: 12, sides: 4, dots: 2, tone: "red" },
          { motif: "polygon-dots", rotation: 24, sides: 5, dots: 2, tone: "red" },
          { motif: "polygon-dots", rotation: 0, sides: 6, dots: 2, tone: "red" },
          { motif: "polygon-dots", rotation: 18, sides: 5, dots: 5, tone: "red" },
        ]),
      },
      discussion:
        "1. Hitung (sisi + titik): A = 3+1 = 4 (genap), B = 4+2 = 6 (genap), D = 6+2 = 8 (genap), E = 5+5 = 10 (genap).\n2. Hanya Gambar C yang menghasilkan jumlah ganjil: 5 + 2 = 7. Jadi Gambar C yang berbeda.",
    },
    {
      id: "cpns26_fig_odd_30",
      type: "TIU Figural Spasial",
      category: "Figural Ketidaksamaan - Paritas Sisi & Titik",
      question:
        "Empat dari lima gambar memiliki jumlah (sisi poligon + titik bagian dalam) bernilai GANJIL. Tentukan satu gambar yang bernilai GENAP:",
      options: makeOddOptions(),
      correct: "e",
      visual: {
        kind: "figural-odd-one",
        caption: "Paritas Ganjil Jumlah Sisi + Titik",
        panels: makeOddPanels([
          { motif: "polygon-dots", rotation: 0, sides: 3, dots: 2, tone: "pearl" },
          { motif: "polygon-dots", rotation: 20, sides: 4, dots: 1, tone: "pearl" },
          { motif: "polygon-dots", rotation: 10, sides: 5, dots: 4, tone: "pearl" },
          { motif: "polygon-dots", rotation: 30, sides: 6, dots: 3, tone: "pearl" },
          { motif: "polygon-dots", rotation: 0, sides: 6, dots: 2, tone: "pearl" },
        ]),
      },
      discussion:
        "1. Jumlah (sisi + titik): A = 3+2 = 5 (ganjil), B = 4+1 = 5 (ganjil), C = 5+4 = 9 (ganjil), D = 6+3 = 9 (ganjil).\n2. Pada Gambar E, 6 + 2 = 8 (genap), sehingga Gambar E adalah satu-satunya pengecualian.",
    },
    {
      id: "cpns26_fig_odd_31",
      type: "TIU Figural Spasial",
      category: "Figural Ketidaksamaan - Relasi Sisi Poligon & Titik",
      question:
        "Periksa pola jumlah sisi luar dan titik dalam pada kelima bangun berikut. Manakah satu bangun yang tidak seragam?",
      options: makeOddOptions(),
      correct: "b",
      visual: {
        kind: "figural-odd-one",
        caption: "Uji Konsistensi Sisi - Titik = 3",
        panels: makeOddPanels([
          { motif: "polygon-dots", rotation: 0, sides: 6, dots: 3, tone: "navy" },
          { motif: "polygon-dots", rotation: 0, sides: 6, dots: 5, tone: "navy" },
          { motif: "polygon-dots", rotation: 15, sides: 5, dots: 2, tone: "navy" },
          { motif: "polygon-dots", rotation: 30, sides: 4, dots: 1, tone: "navy" },
          { motif: "polygon-dots", rotation: 45, sides: 6, dots: 3, tone: "navy" },
        ]),
      },
      discussion:
        "1. Pada A (6-3=3), C (5-2=3), D (4-1=3), dan E (6-3=3), selisih jumlah sisi dan titik konsisten bernilai 3.\n2. Hanya Gambar B (6 sisi dan 5 titik, selisih 1) yang tidak mengikuti pola.",
    },
    {
      id: "cpns26_fig_odd_32",
      type: "TIU Figural Spasial",
      category: "Figural Ketidaksamaan - Relasi Sisi Poligon & Titik",
      question:
        "Amati poligon dan titik di dalamnya pada kelima opsi. Pilih satu gambar yang memiliki hubungan jumlah sisi dan titik berbeda dari empat lainnya:",
      options: makeOddOptions(),
      correct: "d",
      visual: {
        kind: "figural-odd-one",
        caption: "Uji Konsistensi Sisi = Titik (Rotasi Acak)",
        panels: makeOddPanels([
          { motif: "polygon-dots", rotation: 45, sides: 4, dots: 4, tone: "red" },
          { motif: "polygon-dots", rotation: 36, sides: 5, dots: 5, tone: "red" },
          { motif: "polygon-dots", rotation: 30, sides: 6, dots: 6, tone: "red" },
          { motif: "polygon-dots", rotation: 60, sides: 4, dots: 2, tone: "red" },
          { motif: "polygon-dots", rotation: 60, sides: 3, dots: 3, tone: "red" },
        ]),
      },
      discussion:
        "1. Gambar A (4,4), B (5,5), C (6,6), dan E (3,3) seluruhnya memiliki jumlah titik sama persis dengan jumlah sisi (selisih 0).\n2. Hanya Gambar D (4 sisi, 2 titik) yang selisihnya tidak nol.",
    },
  ];

  const oddDualSpecs: Array<{
    id: string;
    caption: string;
    ruleDesc: string;
    oddDesc: string;
    oddIdx: 0 | 1 | 2 | 3 | 4;
    pairs: Array<[0 | 1 | 2 | 3, 0 | 1 | 2 | 3]>;
    tone: "navy" | "red" | "pearl";
  }> = [
    {
      id: "cpns26_fig_odd_33",
      caption: "Posisi Relatif Penanda Ganda (+90 Derajat Searah Jarum Jam)",
      ruleDesc: "penanda kedua berada tepat 1 langkah (90 derajat) searah jarum jam dari penanda utama",
      oddDesc: "berada tepat berseberangan (180 derajat / 2 langkah)",
      oddIdx: 0,
      pairs: [[0, 2], [1, 2], [2, 3], [3, 0], [0, 1]],
      tone: "navy",
    },
    {
      id: "cpns26_fig_odd_34",
      caption: "Posisi Relatif Penanda Ganda (Saling Berseberangan 180 Derajat)",
      ruleDesc: "penanda utama dan penanda kedua selalu tepat saling berseberangan diagonal (180 derajat)",
      oddDesc: "saling bersebelahan 90 derajat saja",
      oddIdx: 2,
      pairs: [[0, 2], [1, 3], [2, 3], [2, 0], [3, 1]],
      tone: "red",
    },
    {
      id: "cpns26_fig_odd_35",
      caption: "Posisi Relatif Penanda Ganda (90 Derajat Berlawanan Jarum Jam)",
      ruleDesc: "penanda kedua berada 1 langkah berlawanan jarum jam (270 derajat searah) dari penanda utama",
      oddDesc: "berada 1 langkah searah jarum jam dari penanda utama",
      oddIdx: 4,
      pairs: [[0, 3], [1, 0], [2, 1], [3, 2], [1, 2]],
      tone: "pearl",
    },
    {
      id: "cpns26_fig_odd_36",
      caption: "Uji Sudut Relatif Kuadran (+90 Derajat Searah Jarum Jam)",
      ruleDesc: "penanda kedua tepat 1 kuadran searah jarum jam setelah penanda utama",
      oddDesc: "justru 1 kuadran berlawanan jarum jam dari penanda utama",
      oddIdx: 1,
      pairs: [[2, 3], [3, 2], [3, 0], [0, 1], [1, 2]],
      tone: "navy",
    },
    {
      id: "cpns26_fig_odd_37",
      caption: "Uji Sudut Relatif Kuadran (Diagonal Berlawanan 180 Derajat)",
      ruleDesc: "kedua penanda selalu terpisah 2 kuadran (berseberangan diagonal)",
      oddDesc: "hanya terpisah 1 kuadran (bersebelahan)",
      oddIdx: 3,
      pairs: [[1, 3], [2, 0], [3, 1], [0, 3], [0, 2]],
      tone: "red",
    },
    {
      id: "cpns26_fig_odd_38",
      caption: "Uji Sudut Relatif Kuadran (Berlawanan Jarum Jam -90 Derajat)",
      ruleDesc: "penanda kedua berada tepat 1 kuadran berlawanan jarum jam dari penanda utama",
      oddDesc: "berada tepat berseberangan (180 derajat) dengan penanda utama",
      oddIdx: 2,
      pairs: [[1, 0], [2, 1], [1, 3], [3, 2], [0, 3]],
      tone: "pearl",
    },
  ];

  const oddDualQuestions: QuestionItem[] = oddDualSpecs.map((spec) => {
    const oddLetter = optLetters[spec.oddIdx];
    const oddCap = oddLetter.toUpperCase();
    return {
      id: spec.id,
      type: "TIU Figural Spasial",
      category: "Figural Ketidaksamaan - Sudut Relatif Penanda Ganda",
      question:
        "Amati posisi relatif antara penanda utama (lingkaran) dan penanda kedua (segitiga/kotak kecil) di keempat sudut bingkai. Pilih satu gambar yang memiliki posisi relatif BERBEDA:",
      options: makeOddOptions(),
      correct: oddLetter,
      visual: {
        kind: "figural-odd-one",
        caption: spec.caption,
        panels: makeOddPanels(
          spec.pairs.map(([primaryPos, secondaryPos]) => ({
            motif: "dual-markers",
            rotation: 0,
            primaryPos,
            secondaryPos,
            tone: spec.tone,
          })),
        ),
      },
      discussion: `1. Pada empat gambar mayoritas, ${spec.ruleDesc}.\n2. Hanya pada Gambar ${oddCap}, penanda kedua ${spec.oddDesc}, sehingga Gambar ${oddCap} tidak sebangun lewat rotasi 2D.`,
    };
  });

  // === BAGIAN B: 25 JARING KUBUS 3D TERVERIFIKASI (13..37) ===
  const cubeOppositeQuestions: QuestionItem[] = [
    buildCubeOppositeQuestion({
      id: "cpns26_fig_cube_13",
      category: "Figural Spasial 3D - Jaring Kubus (Pola 1-4-1)",
      caption: "Jaring Kubus 3D Pola 1-4-1 (Sayap Kiri-Kiri)",
      cells: makeNetCells(NET_141_A, ["P", "Q", "R", "S", "T", "U"], 0, 0),
      targetFace: "P",
      explanationRule:
        "Baris melingkar 4 sisi (Q-R-S-T) membentuk empat dinding samping (Q lawan S, R lawan T), sedangkan sayap atas P dan sayap bawah U melipat menjadi tutup dan alas yang saling berhadapan.",
    }),
    buildCubeOppositeQuestion({
      id: "cpns26_fig_cube_14",
      category: "Figural Spasial 3D - Jaring Kubus (Pola 1-4-1)",
      caption: "Jaring Kubus 3D Pola 1-4-1 (Sayap Geser 1)",
      cells: makeNetCells(NET_141_B, ["K", "L", "M", "N", "O", "P"], 1, 1),
      targetFace: "L",
      explanationRule:
        "Pada deretan empat sisi sebaris (L-M-N-O), aturan lompat satu sisi langsung menghasilkan pasangan L berhadapan dengan N, dan M berhadapan dengan O.",
    }),
    buildCubeOppositeQuestion({
      id: "cpns26_fig_cube_15",
      category: "Figural Spasial 3D - Jaring Kubus (Pola 1-4-1)",
      caption: "Jaring Kubus 3D Pola 1-4-1 (Sayap Geser 2)",
      cells: makeNetCells(NET_141_C, ["1", "2", "3", "4", "5", "6"], 2, 2),
      targetFace: "3",
      explanationRule:
        "Pada baris utama 2-3-4-5, sisi yang dipisahkan tepat satu kotak saling berhadapan: 2 lawan 4 dan 3 lawan 5, sedangkan 1 lawan 6.",
    }),
    buildCubeOppositeQuestion({
      id: "cpns26_fig_cube_16",
      category: "Figural Spasial 3D - Jaring Kubus (Pola 1-4-1)",
      caption: "Jaring Kubus 3D Pola 1-4-1 (Sayap Berujung)",
      cells: makeNetCells(NET_141_D, ["A", "B", "C", "D", "E", "F"], 3, 0),
      targetFace: "A",
      explanationRule:
        "Meskipun sayap atas A di kolom pertama dan sayap bawah F di kolom keempat, deret tengah B-C-D-E melingkar penuh sebagai 4 dinding sehingga tutup A tetap tepat berhadapan dengan alas F.",
    }),
    buildCubeOppositeQuestion({
      id: "cpns26_fig_cube_17",
      category: "Figural Spasial 3D - Jaring Kubus (Pola 1-4-1)",
      caption: "Jaring Kubus 3D Pola 1-4-1 (Salib Simetris)",
      cells: makeNetCells(NET_141_E, ["M", "N", "O", "P", "Q", "R"], 4, 1),
      targetFace: "N",
      explanationRule:
        "Pada pola salib 1-4-1, deretan horizontal N-O-P-Q memberi pasangan N lawan P dan O lawan Q (lompat satu kotak), sedangkan M lawan R.",
    }),
    buildCubeOppositeQuestion({
      id: "cpns26_fig_cube_18",
      category: "Figural Spasial 3D - Jaring Kubus (Pola 1-4-1)",
      caption: "Jaring Kubus 3D Pola 1-4-1 (Sayap Tengah Geser)",
      cells: makeNetCells(NET_141_F, ["1", "2", "3", "4", "5", "6"], 5, 2),
      targetFace: "6",
      explanationRule:
        "Empat kotak baris tengah (2-3-4-5) membentuk selimut 4 sisi samping kubus, sehingga sayap bawah 6 pasti berhadapan langsung dengan sayap atas 1.",
    }),
    buildCubeOppositeQuestion({
      id: "cpns26_fig_cube_19",
      category: "Figural Spasial 3D - Jaring Kubus (Pola 1-3-2)",
      caption: "Jaring Kubus 3D Pola 1-3-2 (Varian A)",
      cells: makeNetCells(NET_132_A, ["A", "B", "C", "D", "E", "F"], 0, 1),
      targetFace: "B",
      explanationRule:
        "Pada baris tengah B-C-D (3 kotak berderet), ujung kiri B dan ujung kanan D terpisah 1 kotak sehingga langsung saling berhadapan (B lawan D).",
    }),
    buildCubeOppositeQuestion({
      id: "cpns26_fig_cube_20",
      category: "Figural Spasial 3D - Jaring Kubus (Pola 1-3-2)",
      caption: "Jaring Kubus 3D Pola 1-3-2 (Varian A - Tutup/Alas)",
      cells: makeNetCells(NET_132_A, ["P", "Q", "R", "S", "T", "U"], 2, 0),
      targetFace: "R",
      explanationRule:
        "Jadikan R sebagai alas: Q (kiri) lawan S (kanan), P (atas kiri) melipat berhadapan dengan T (bawah kanan), dan U melipat di atas menutup kubus tepat berhadapan dengan alas R.",
    }),
    buildCubeOppositeQuestion({
      id: "cpns26_fig_cube_21",
      category: "Figural Spasial 3D - Jaring Kubus (Pola 1-3-2)",
      caption: "Jaring Kubus 3D Pola 1-3-2 (Varian B)",
      cells: makeNetCells(NET_132_B, ["1", "2", "3", "4", "5", "6"], 3, 2),
      targetFace: "1",
      explanationRule:
        "Jadikan 3 sebagai alas: 2 lawan 4 secara horizontal, 1 di sisi belakang berhadapan langsung dengan 5 di sisi depan (membentuk huruf Z dengan 3-4), dan 6 menjadi tutup berhadapan dengan 3.",
    }),
    buildCubeOppositeQuestion({
      id: "cpns26_fig_cube_22",
      category: "Figural Spasial 3D - Jaring Kubus (Pola 1-3-2)",
      caption: "Jaring Kubus 3D Pola 1-3-2 (Varian B - Sisi Tutup)",
      cells: makeNetCells(NET_132_B, ["K", "L", "M", "N", "O", "P"], 1, 0),
      targetFace: "M",
      explanationRule:
        "Dengan M sebagai alas, L lawan N (kiri-kanan), K lawan O (belakang-depan), sehingga sisi terakhir P melipat menjadi tutup atas tepat berhadapan dengan M.",
    }),
    buildCubeOppositeQuestion({
      id: "cpns26_fig_cube_23",
      category: "Figural Spasial 3D - Jaring Kubus (Pola 1-3-2)",
      caption: "Jaring Kubus 3D Pola 1-3-2 (Varian C)",
      cells: makeNetCells(NET_132_C, ["A", "B", "C", "D", "E", "F"], 4, 2),
      targetFace: "A",
      explanationRule:
        "Pada kolom kanan A-D-E yang tegak 3 kotak berderet, aturan lompat satu vertikal langsung menghasilkan A berhadapan dengan E.",
    }),
    buildCubeOppositeQuestion({
      id: "cpns26_fig_cube_24",
      category: "Figural Spasial 3D - Jaring Kubus (Pola 1-3-2)",
      caption: "Jaring Kubus 3D Pola 1-3-2 (Varian C - Alas)",
      cells: makeNetCells(NET_132_C, ["1", "2", "3", "4", "5", "6"], 5, 1),
      targetFace: "3",
      explanationRule:
        "Dari baris tengah 2-3-4 diperoleh 2 lawan 4, dari kolom vertikal 1-4-5 diperoleh 1 lawan 5, sehingga tersisa tepat pasangan 3 berhadapan dengan 6.",
    }),
    buildCubeOppositeQuestion({
      id: "cpns26_fig_cube_25",
      category: "Figural Spasial 3D - Jaring Kubus (Pola Tangga 2-2-2)",
      caption: "Jaring Kubus 3D Pola Tangga 2-2-2 (Pasangan Z Pertama)",
      cells: makeNetCells(NET_222, ["P", "Q", "R", "S", "T", "U"], 0, 2),
      targetFace: "P",
      explanationRule:
        "Pada pola tangga 2-2-2, tiga pasangan berhadapan selalu membentuk huruf Z: P lawan S, Q lawan T, dan R lawan U.",
    }),
    buildCubeOppositeQuestion({
      id: "cpns26_fig_cube_26",
      category: "Figural Spasial 3D - Jaring Kubus (Pola Tangga 2-2-2)",
      caption: "Jaring Kubus 3D Pola Tangga 2-2-2 (Pasangan Z Kedua)",
      cells: makeNetCells(NET_222, ["1", "2", "3", "4", "5", "6"], 2, 1),
      targetFace: "2",
      explanationRule:
        "Pada pola tangga 2-2-2, lipatan bertahap menghasilkan pasangan huruf Z: 1 lawan 4, 2 lawan 5, dan 3 lawan 6.",
    }),
    buildCubeOppositeQuestion({
      id: "cpns26_fig_cube_27",
      category: "Figural Spasial 3D - Jaring Kubus (Pola 3-3)",
      caption: "Jaring Kubus 3D Pola 3-3 (Sisi Tengah)",
      cells: makeNetCells(NET_33, ["K", "L", "M", "N", "O", "P"], 3, 0),
      targetFace: "L",
      explanationRule:
        "Pada pola 3-3, baris atas K-L-M menghasilkan K lawan M, baris bawah N-O-P menghasilkan N lawan P, sehingga dua sisi tengah L dan O pasti saling berhadapan.",
    }),
  ];

  const cubeNonAdjacentQuestions: QuestionItem[] = [
    buildCubeNonAdjacentQuestion({
      id: "cpns26_fig_cube_28",
      category: "Figural Spasial 3D - Pasangan Mustahil Bersebelahan",
      caption: "Audit Pasangan Sisi Kubus (Pola 1-4-1 Varian A)",
      cells: makeNetCells(NET_141_A, ["A", "B", "C", "D", "E", "F"], 1, 0),
      targetPair: ["A", "F"],
      distractorPairs: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "F"]],
      correctIndex: 0,
      explanationRule:
        "Baris B-C-D-E membentuk 4 dinding samping (B lawan D, C lawan E), sedangkan sayap atas A berhadapan dengan sayap bawah F.",
    }),
    buildCubeNonAdjacentQuestion({
      id: "cpns26_fig_cube_29",
      category: "Figural Spasial 3D - Pasangan Mustahil Bersebelahan",
      caption: "Audit Pasangan Sisi Kubus (Pola 1-4-1 Varian B)",
      cells: makeNetCells(NET_141_B, ["1", "2", "3", "4", "5", "6"], 2, 1),
      targetPair: ["2", "4"],
      distractorPairs: [["1", "2"], ["1", "4"], ["2", "5"], ["4", "6"]],
      correctIndex: 1,
      explanationRule:
        "Pada baris tengah 2-3-4-5, lompat satu sisi menghasilkan 2 berhadapan dengan 4 dan 3 berhadapan dengan 5, sedangkan 1 berhadapan dengan 6.",
    }),
    buildCubeNonAdjacentQuestion({
      id: "cpns26_fig_cube_30",
      category: "Figural Spasial 3D - Pasangan Mustahil Bersebelahan",
      caption: "Audit Pasangan Sisi Kubus (Pola 1-4-1 Varian D)",
      cells: makeNetCells(NET_141_D, ["P", "Q", "R", "S", "T", "U"], 3, 2),
      targetPair: ["R", "T"],
      distractorPairs: [["P", "Q"], ["Q", "R"], ["S", "U"], ["P", "T"]],
      correctIndex: 2,
      explanationRule:
        "Deret horizontal Q-R-S-T menghasilkan pasangan berhadapan (Q lawan S) dan (R lawan T), sedangkan sayap P berhadapan dengan U.",
    }),
    buildCubeNonAdjacentQuestion({
      id: "cpns26_fig_cube_31",
      category: "Figural Spasial 3D - Pasangan Mustahil Bersebelahan",
      caption: "Audit Pasangan Sisi Kubus (Pola 1-4-1 Salib)",
      cells: makeNetCells(NET_141_E, ["K", "L", "M", "N", "O", "P"], 4, 0),
      targetPair: ["K", "P"],
      distractorPairs: [["K", "L"], ["K", "N"], ["L", "O"], ["M", "P"]],
      correctIndex: 3,
      explanationRule:
        "Baris horizontal L-M-N-O melingkar menjadi 4 sisi samping (L lawan N, M lawan O), sementara tutup K berhadapan dengan alas P.",
    }),
    buildCubeNonAdjacentQuestion({
      id: "cpns26_fig_cube_32",
      category: "Figural Spasial 3D - Pasangan Mustahil Bersebelahan",
      caption: "Audit Pasangan Sisi Kubus (Pola 1-3-2 Varian A)",
      cells: makeNetCells(NET_132_A, ["1", "2", "3", "4", "5", "6"], 5, 1),
      targetPair: ["1", "5"],
      distractorPairs: [["1", "2"], ["2", "3"], ["3", "5"], ["4", "6"]],
      correctIndex: 4,
      explanationRule:
        "Pada pola 1-3-2 Varian A, pasangan berhadapan adalah (2 lawan 4), (3 lawan 6), dan (1 lawan 5).",
    }),
    buildCubeNonAdjacentQuestion({
      id: "cpns26_fig_cube_33",
      category: "Figural Spasial 3D - Pasangan Mustahil Bersebelahan",
      caption: "Audit Pasangan Sisi Kubus (Pola 1-3-2 Varian B)",
      cells: makeNetCells(NET_132_B, ["A", "B", "C", "D", "E", "F"], 0, 2),
      targetPair: ["C", "F"],
      distractorPairs: [["A", "B"], ["A", "C"], ["B", "E"], ["D", "F"]],
      correctIndex: 0,
      explanationRule:
        "Dengan C sebagai alas, B lawan D secara horizontal dan A lawan E secara depan-belakang, sehingga F menjadi tutup yang berhadapan dengan C.",
    }),
    buildCubeNonAdjacentQuestion({
      id: "cpns26_fig_cube_34",
      category: "Figural Spasial 3D - Pasangan Mustahil Bersebelahan",
      caption: "Audit Pasangan Sisi Kubus (Pola 1-3-2 Varian C)",
      cells: makeNetCells(NET_132_C, ["P", "Q", "R", "S", "T", "U"], 1, 1),
      targetPair: ["P", "T"],
      distractorPairs: [["P", "Q"], ["Q", "R"], ["R", "T"], ["S", "U"]],
      correctIndex: 1,
      explanationRule:
        "Kolom vertikal P-S-T langsung memberi pasangan P lawan T, baris Q-R-S memberi Q lawan S, dan sisanya R lawan U.",
    }),
    buildCubeNonAdjacentQuestion({
      id: "cpns26_fig_cube_35",
      category: "Figural Spasial 3D - Pasangan Mustahil Bersebelahan",
      caption: "Audit Pasangan Sisi Kubus (Pola Tangga 2-2-2)",
      cells: makeNetCells(NET_222, ["M", "N", "O", "P", "Q", "R"], 2, 0),
      targetPair: ["N", "Q"],
      distractorPairs: [["M", "N"], ["M", "O"], ["N", "P"], ["Q", "R"]],
      correctIndex: 2,
      explanationRule:
        "Pada pola tangga 2-2-2, pasangan berhadapan huruf Z adalah (M lawan P), (N lawan Q), dan (O lawan R).",
    }),
    buildCubeNonAdjacentQuestion({
      id: "cpns26_fig_cube_36",
      category: "Figural Spasial 3D - Pasangan Mustahil Bersebelahan",
      caption: "Audit Pasangan Sisi Kubus (Pola 3-3)",
      cells: makeNetCells(NET_33, ["1", "2", "3", "4", "5", "6"], 4, 2),
      targetPair: ["1", "3"],
      distractorPairs: [["1", "2"], ["2", "4"], ["3", "5"], ["4", "5"]],
      correctIndex: 3,
      explanationRule:
        "Pada pola 3-3, baris atas (1-2-3) menghasilkan 1 lawan 3, baris bawah (4-5-6) menghasilkan 4 lawan 6, dan sisi tengah 2 lawan 5.",
    }),
    buildCubeNonAdjacentQuestion({
      id: "cpns26_fig_cube_37",
      category: "Figural Spasial 3D - Pasangan Mustahil Bersebelahan",
      caption: "Audit Pasangan Sisi Kubus (Pola 1-4-1 Varian F)",
      cells: makeNetCells(NET_141_F, ["A", "B", "C", "D", "E", "F"], 5, 0),
      targetPair: ["C", "E"],
      distractorPairs: [["A", "B"], ["A", "E"], ["B", "F"], ["D", "F"]],
      correctIndex: 4,
      explanationRule:
        "Pada baris tengah B-C-D-E, lompat satu sisi langsung menghasilkan (B lawan D) dan (C lawan E), sementara sayap atas A berhadapan dengan sayap bawah F.",
    }),
  ];

  return [
    ...oddRotQuestions,
    ...oddPolygonQuestions,
    ...oddDualQuestions,
    ...cubeOppositeQuestions,
    ...cubeNonAdjacentQuestions,
  ];
}
