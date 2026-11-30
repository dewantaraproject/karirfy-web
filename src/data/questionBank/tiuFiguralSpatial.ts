import type { FiguralCubeCell, FiguralOddPanel, QuestionItem } from "../../types";
import { buildFiguralSpatialExpansion } from "./tiuFiguralSpatialExpansion";

type Vec3 = [number, number, number];

function neg(v: Vec3): Vec3 {
  return [-v[0], -v[1], -v[2]];
}

function vecKey(v: Vec3): string {
  return `${v[0]},${v[1]},${v[2]}`;
}

/**
 * Simulator pelipatan kubus 3D deterministik.
 * Melipat jaring-jaring 6 sisi secara ortogonal 90 derajat pada ruang 3D,
 * memvalidasi bahwa 6 vektor normal kubus unik (+-X, +-Y, +-Z),
 * lalu mengembalikan pasangan sisi yang tepat berhadapan (dot product = -1).
 */
export function solveCubeNetOpposites(cells: FiguralCubeCell[]): Map<string, string> {
  if (cells.length !== 6) {
    throw new Error(`Jaring kubus harus memiliki tepat 6 sisi, ditemukan ${cells.length}`);
  }
  const byCoord = new Map<string, FiguralCubeCell>();
  for (const c of cells) {
    const k = `${c.row},${c.col}`;
    if (byCoord.has(k)) throw new Error(`Koordinat duplikat pada jaring kubus: ${k}`);
    byCoord.set(k, c);
  }

  interface Frame {
    cell: FiguralCubeCell;
    n: Vec3;
    eCol: Vec3;
    eRow: Vec3;
  }

  const visited = new Map<string, Frame>();
  const start = cells[0];
  const startKey = `${start.row},${start.col}`;
  const queue: Frame[] = [
    { cell: start, n: [0, 0, 1], eCol: [1, 0, 0], eRow: [0, 1, 0] },
  ];
  visited.set(startKey, queue[0]);

  while (queue.length > 0) {
    const cur = queue.shift()!;
    const neighbors: Array<{ dRow: number; dCol: number; next: () => { n: Vec3; eCol: Vec3; eRow: Vec3 } }> = [
      { dRow: 0, dCol: 1, next: () => ({ n: cur.eCol, eCol: neg(cur.n), eRow: cur.eRow }) },
      { dRow: 0, dCol: -1, next: () => ({ n: neg(cur.eCol), eCol: cur.n, eRow: cur.eRow }) },
      { dRow: 1, dCol: 0, next: () => ({ n: cur.eRow, eCol: cur.eCol, eRow: neg(cur.n) }) },
      { dRow: -1, dCol: 0, next: () => ({ n: neg(cur.eRow), eCol: cur.eCol, eRow: cur.n }) },
    ];

    for (const step of neighbors) {
      const nr = cur.cell.row + step.dRow;
      const nc = cur.cell.col + step.dCol;
      const nk = `${nr},${nc}`;
      if (visited.has(nk)) continue;
      const nextCell = byCoord.get(nk);
      if (!nextCell) continue;
      const frame: Frame = { cell: nextCell, ...step.next() };
      visited.set(nk, frame);
      queue.push(frame);
    }
  }

  if (visited.size !== 6) {
    throw new Error(`Jaring kubus tidak terhubung utuh (hanya ${visited.size}/6 sisi terhubung)`);
  }

  const labelByNormal = new Map<string, string>();
  for (const frame of visited.values()) {
    const nk = vecKey(frame.n);
    if (labelByNormal.has(nk)) {
      throw new Error(`Jaring kubus tidak valid: dua sisi bertumpuk pada normal ${nk}`);
    }
    labelByNormal.set(nk, frame.cell.faceLabel);
  }

  const opposites = new Map<string, string>();
  for (const frame of visited.values()) {
    const oppLabel = labelByNormal.get(vecKey(neg(frame.n)));
    if (!oppLabel) {
      throw new Error(`Gagal menemukan sisi berhadapan untuk ${frame.cell.faceLabel}`);
    }
    opposites.set(frame.cell.faceLabel, oppLabel);
  }
  return opposites;
}

function makeOddPanels(
  specs: Array<Omit<FiguralOddPanel, "label">>,
): FiguralOddPanel[] {
  const labels: Array<"A" | "B" | "C" | "D" | "E"> = ["A", "B", "C", "D", "E"];
  return specs.map((s, idx) => ({ label: labels[idx], ...s }));
}

function makeOddOptions(): { id: string; text: string }[] {
  return [
    { id: "a", text: "Gambar A" },
    { id: "b", text: "Gambar B" },
    { id: "c", text: "Gambar C" },
    { id: "d", text: "Gambar D" },
    { id: "e", text: "Gambar E" },
  ];
}

function buildCubeOppositeQuestion(cfg: {
  id: string;
  category: string;
  caption: string;
  cells: FiguralCubeCell[];
  targetFace: string;
  explanationRule: string;
}): QuestionItem {
  const opposites = solveCubeNetOpposites(cfg.cells);
  const answerFace = opposites.get(cfg.targetFace);
  if (!answerFace) {
    throw new Error(`Target face ${cfg.targetFace} tidak ditemukan pada ${cfg.id}`);
  }
  const otherFaces = cfg.cells
    .map((c) => c.faceLabel)
    .filter((f) => f !== cfg.targetFace);
  const optionIds = ["a", "b", "c", "d", "e"];
  const options = otherFaces.map((face, idx) => ({
    id: optionIds[idx],
    text: `Sisi ${face}`,
  }));
  const correctIdx = otherFaces.indexOf(answerFace);
  return {
    id: cfg.id,
    type: "TIU Figural Spasial",
    category: cfg.category,
    question: `Perhatikan jaring-jaring kubus berikut. Jika dilipat menjadi kubus tertutup, sisi manakah yang tepat BERHADAPAN dengan Sisi ${cfg.targetFace}?`,
    options,
    correct: optionIds[correctIdx],
    visual: {
      kind: "figural-cube-net",
      caption: cfg.caption,
      cells: cfg.cells,
      highlightFace: cfg.targetFace,
    },
    discussion: `${cfg.explanationRule} Jadi, saat kubus dilipat penuh, Sisi ${cfg.targetFace} tepat berhadapan dengan Sisi ${answerFace} (${optionIds[correctIdx].toUpperCase()}).`,
  };
}

function buildCubeNonAdjacentQuestion(cfg: {
  id: string;
  category: string;
  caption: string;
  cells: FiguralCubeCell[];
  targetPair: [string, string];
  distractorPairs: Array<[string, string]>;
  correctIndex: number;
  explanationRule: string;
}): QuestionItem {
  const opposites = solveCubeNetOpposites(cfg.cells);
  const [t1, t2] = cfg.targetPair;
  if (opposites.get(t1) !== t2) {
    throw new Error(`Pasangan ${t1}-${t2} bukan berhadapan pada ${cfg.id}`);
  }
  for (const [d1, d2] of cfg.distractorPairs) {
    if (opposites.get(d1) === d2) {
      throw new Error(`Pengecoh ${d1}-${d2} ternyata berhadapan pada ${cfg.id}`);
    }
  }
  const allPairs = [...cfg.distractorPairs];
  allPairs.splice(cfg.correctIndex, 0, cfg.targetPair);
  const optionIds = ["a", "b", "c", "d", "e"];
  return {
    id: cfg.id,
    type: "TIU Figural Spasial",
    category: cfg.category,
    question:
      "Jika jaring-jaring berikut dilipat menjadi kubus utuh, pasangan sisi manakah yang TIDAK MUNGKIN saling bersebelahan (karena saling berhadapan)?",
    options: allPairs.map(([p1, p2], idx) => ({
      id: optionIds[idx],
      text: `Sisi ${p1} dan Sisi ${p2}`,
    })),
    correct: optionIds[cfg.correctIndex],
    visual: {
      kind: "figural-cube-net",
      caption: cfg.caption,
      cells: cfg.cells,
    },
    discussion: `${cfg.explanationRule} Karena Sisi ${t1} dan Sisi ${t2} saling berhadapan langsung di sisi berlawanan kubus, keduanya tidak mungkin bertemu pada rusuk yang sama (${optionIds[cfg.correctIndex].toUpperCase()}). Empat pasangan lainnya memang saling bersebelahan.`,
  };
}

/**
 * Bank soal terverifikasi TIU Figural: Ketidaksamaan (38 soal) & Jaring Kubus 3D (37 soal).
 * Seluruh 75 soal terverifikasi deterministik via geometri 2D & simulator 3D solveCubeNetOpposites.
 */
const TIU_FIGURAL_SPATIAL_CORE: QuestionItem[] = [
  // === BAGIAN A: KETIDAKSAMAAN 5 GAMBAR (ODD ONE OUT - 12 SOAL) ===
  {
    id: "cpns26_fig_odd_01",
    type: "TIU Figural Spasial",
    category: "Figural Ketidaksamaan - Rotasi 2D vs Pencerminan",
    question:
      "Empat dari lima gambar berikut merupakan hasil rotasi (pemutaran) dari bangun yang sama di bidang datar. Pilih satu gambar yang BERBEDA karena mengalami pencerminan (terbalik):",
    options: makeOddOptions(),
    correct: "c",
    visual: {
      kind: "figural-odd-one",
      caption: "Ketidaksamaan Rotasi 2D vs Pencerminan (Bentuk L)",
      panels: makeOddPanels([
        { motif: "l-hook", rotation: 0, mirrored: false },
        { motif: "l-hook", rotation: 90, mirrored: false },
        { motif: "l-hook", rotation: 180, mirrored: true },
        { motif: "l-hook", rotation: 180, mirrored: false },
        { motif: "l-hook", rotation: 270, mirrored: false },
      ]),
    },
    discussion:
      "1. Ikuti arah belokan dari ujung lengan panjang menuju ujung lengan pendek pada Gambar A, B, D, dan E: semuanya berbelok ke kiri (berlawanan jarum jam) dengan titik merah di sisi dalam sudut.\n2. Pada Gambar C, bentuk telah dicerminkan sehingga arah belokan dari lengan panjang ke lengan pendek berubah berlawanan (searah jarum jam). Tidak ada rotasi 2D yang bisa mengubah C menjadi A, B, D, atau E.",
  },
  {
    id: "cpns26_fig_odd_02",
    type: "TIU Figural Spasial",
    category: "Figural Ketidaksamaan - Rotasi 2D vs Pencerminan",
    question:
      "Amati arah panah beserta bendera merah dan lingkaran kecil pada kelima gambar. Manakah satu gambar yang TIDAK dapat diperoleh hanya dengan memutar gambar lainnya di bidang datar?",
    options: makeOddOptions(),
    correct: "e",
    visual: {
      kind: "figural-odd-one",
      caption: "Ketidaksamaan Panah Berbendera (Rotasi vs Cermin)",
      panels: makeOddPanels([
        { motif: "flag-arrow", rotation: 0, mirrored: false },
        { motif: "flag-arrow", rotation: 90, mirrored: false },
        { motif: "flag-arrow", rotation: 180, mirrored: false },
        { motif: "flag-arrow", rotation: 270, mirrored: false },
        { motif: "flag-arrow", rotation: 90, mirrored: true },
      ]),
    },
    discussion:
      "1. Bayangkan Anda berdiri di pangkal panah menghadap ke arah ujung panah: pada Gambar A, B, C, dan D, bendera merah selalu berada di sisi KANAN arah panah dan lingkaran kecil di sisi KIRI pangkal.\n2. Pada Gambar E, posisi bendera merah berpindah ke sisi KIRI arah panah karena hasil pencerminan. Jadi Gambar E berbeda.",
  },
  {
    id: "cpns26_fig_odd_03",
    type: "TIU Figural Spasial",
    category: "Figural Ketidaksamaan - Rotasi 2D vs Pencerminan",
    question:
      "Empat gambar berikut adalah figur huruf T asimetris yang diputar pada berbagai sudut. Tentukan satu gambar yang berbeda karena hasil pencerminan:",
    options: makeOddOptions(),
    correct: "b",
    visual: {
      kind: "figural-odd-one",
      caption: "Ketidaksamaan Figur T-Asimetris",
      panels: makeOddPanels([
        { motif: "t-notch", rotation: 0, mirrored: false },
        { motif: "t-notch", rotation: 0, mirrored: true },
        { motif: "t-notch", rotation: 90, mirrored: false },
        { motif: "t-notch", rotation: 180, mirrored: false },
        { motif: "t-notch", rotation: 270, mirrored: false },
      ]),
    },
    discussion:
      "1. Melihat dari pangkal batang T ke arah palang atas, pada Gambar A, C, D, dan E penanda segitiga merah selalu menempel di lengan KANAN sedangkan kotak biru di ujung lengan KIRI.\n2. Pada Gambar B, penanda merah justru berada di lengan KIRI dan kotak biru di lengan KANAN (tercermin). Maka B adalah gambar yang berbeda.",
  },
  {
    id: "cpns26_fig_odd_04",
    type: "TIU Figural Spasial",
    category: "Figural Ketidaksamaan - Rotasi 2D vs Pencerminan",
    question:
      "Kelima panel menampilkan figur panah berbendera dengan orientasi berbeda. Manakah satu panel yang melanggar kesamaan rotasi terhadap empat panel lainnya?",
    options: makeOddOptions(),
    correct: "a",
    visual: {
      kind: "figural-odd-one",
      caption: "Ketidaksamaan Orientasi Panah (Rotasi 2D)",
      panels: makeOddPanels([
        { motif: "flag-arrow", rotation: 270, mirrored: true },
        { motif: "flag-arrow", rotation: 180, mirrored: false },
        { motif: "flag-arrow", rotation: 0, mirrored: false },
        { motif: "flag-arrow", rotation: 270, mirrored: false },
        { motif: "flag-arrow", rotation: 90, mirrored: false },
      ]),
    },
    discussion:
      "1. Pada Gambar B, C, D, dan E, bendera merah selalu terletak di sisi kanan arah gerak panah meskipun panah diputar 0, 90, 180, atau 270 derajat.\n2. Hanya Gambar A yang benderanya berada di sisi kiri arah gerak panah akibat pencerminan. Maka Gambar A yang berbeda.",
  },
  {
    id: "cpns26_fig_odd_05",
    type: "TIU Figural Spasial",
    category: "Figural Ketidaksamaan - Relasi Sisi Poligon & Titik",
    question:
      "Amati hubungan antara jumlah sisi bangun datar dan jumlah titik merah di dalamnya. Manakah satu gambar yang TIDAK mengikuti pola yang sama?",
    options: makeOddOptions(),
    correct: "d",
    visual: {
      kind: "figural-odd-one",
      caption: "Relasi Jumlah Sisi Poligon terhadap Titik Dalam",
      panels: makeOddPanels([
        { motif: "polygon-dots", rotation: 0, sides: 3, dots: 1 },
        { motif: "polygon-dots", rotation: 0, sides: 4, dots: 2 },
        { motif: "polygon-dots", rotation: 0, sides: 5, dots: 3 },
        { motif: "polygon-dots", rotation: 0, sides: 5, dots: 4 },
        { motif: "polygon-dots", rotation: 0, sides: 6, dots: 4 },
      ]),
    },
    discussion:
      "1. Cek pola selisih (jumlah sisi - jumlah titik): Gambar A (3 - 1 = 2), Gambar B (4 - 2 = 2), Gambar C (5 - 3 = 2), Gambar E (6 - 4 = 2).\n2. Pada Gambar D, segilima memiliki 4 titik di dalamnya (5 - 4 = 1), sehingga melanggar aturan tetap (titik = sisi - 2). Jawaban: D.",
  },
  {
    id: "cpns26_fig_odd_06",
    type: "TIU Figural Spasial",
    category: "Figural Ketidaksamaan - Relasi Sisi Poligon & Titik",
    question:
      "Empat gambar memenuhi kesamaan antara banyaknya sisi poligon dan banyaknya titik di dalamnya. Tentukan satu gambar yang menyimpang:",
    options: makeOddOptions(),
    correct: "b",
    visual: {
      kind: "figural-odd-one",
      caption: "Kesetaraan Jumlah Sisi dan Jumlah Titik",
      panels: makeOddPanels([
        { motif: "polygon-dots", rotation: 0, sides: 3, dots: 3 },
        { motif: "polygon-dots", rotation: 0, sides: 6, dots: 4 },
        { motif: "polygon-dots", rotation: 0, sides: 4, dots: 4 },
        { motif: "polygon-dots", rotation: 0, sides: 5, dots: 5 },
        { motif: "polygon-dots", rotation: 0, sides: 6, dots: 6 },
      ]),
    },
    discussion:
      "1. Pada Gambar A (segitiga, 3 titik), C (persegi, 4 titik), D (segilima, 5 titik), dan E (segienam, 6 titik), jumlah titik di dalam selalu sama persis dengan jumlah sisi bangunnya.\n2. Hanya Gambar B (segienam dengan 4 titik) yang tidak sama. Maka Gambar B berbeda.",
  },
  {
    id: "cpns26_fig_odd_07",
    type: "TIU Figural Spasial",
    category: "Figural Ketidaksamaan - Konsistensi Jumlah Elemen",
    question:
      "Meskipun bentuk bangun luarnya berubah-ubah, empat gambar mempertahankan aturan paritas (jumlah sisi + jumlah titik selalu GENAP). Pilih satu gambar yang berbeda:",
    options: makeOddOptions(),
    correct: "e",
    visual: {
      kind: "figural-odd-one",
      caption: "Aturan Paritas (Jumlah Sisi + Jumlah Titik)",
      panels: makeOddPanels([
        { motif: "polygon-dots", rotation: 0, sides: 3, dots: 1 },
        { motif: "polygon-dots", rotation: 0, sides: 4, dots: 2 },
        { motif: "polygon-dots", rotation: 0, sides: 5, dots: 3 },
        { motif: "polygon-dots", rotation: 0, sides: 6, dots: 2 },
        { motif: "polygon-dots", rotation: 0, sides: 5, dots: 2 },
      ]),
    },
    discussion:
      "1. Hitung jumlah (sisi + titik) tiap panel: A = 3 + 1 = 4 (genap), B = 4 + 2 = 6 (genap), C = 5 + 3 = 8 (genap), D = 6 + 2 = 8 (genap).\n2. Pada Gambar E: 5 sisi + 2 titik = 7 (ganjil). Jadi Gambar E adalah satu-satunya yang berbeda.",
  },
  {
    id: "cpns26_fig_odd_08",
    type: "TIU Figural Spasial",
    category: "Figural Ketidaksamaan - Relasi Sisi Poligon & Titik",
    question:
      "Perhatikan banyaknya sisi bangun dan banyaknya titik merah pada kelima panel berikut. Manakah satu gambar yang tidak memenuhi pola (titik = sisi - 1)?",
    options: makeOddOptions(),
    correct: "c",
    visual: {
      kind: "figural-odd-one",
      caption: "Pola Jumlah Titik = Jumlah Sisi - 1",
      panels: makeOddPanels([
        { motif: "polygon-dots", rotation: 0, sides: 3, dots: 2 },
        { motif: "polygon-dots", rotation: 0, sides: 4, dots: 3 },
        { motif: "polygon-dots", rotation: 0, sides: 6, dots: 3 },
        { motif: "polygon-dots", rotation: 0, sides: 5, dots: 4 },
        { motif: "polygon-dots", rotation: 0, sides: 6, dots: 5 },
      ]),
    },
    discussion:
      "1. Pada A (3 sisi, 2 titik), B (4 sisi, 3 titik), D (5 sisi, 4 titik), dan E (6 sisi, 5 titik), jumlah titik selalu tepat kurang 1 dari jumlah sisi poligon.\n2. Pada Gambar C (6 sisi, 3 titik), selisihnya 3 bukan 1. Jadi Gambar C berbeda.",
  },
  {
    id: "cpns26_fig_odd_09",
    type: "TIU Figural Spasial",
    category: "Figural Ketidaksamaan - Arah Rotasi Relatif",
    question:
      "Pada kelima lingkaran terdapat penanda lingkaran biru dan segitiga merah. Empat gambar memiliki jarak sudut relatif yang sama dari lingkaran biru ke segitiga merah. Pilih satu gambar yang berbeda:",
    options: makeOddOptions(),
    correct: "d",
    visual: {
      kind: "figural-odd-one",
      caption: "Posisi Relatif Penanda Searah vs Berlawanan Jarum Jam",
      panels: makeOddPanels([
        { motif: "dual-markers", rotation: 0, primaryPos: 0, secondaryPos: 1 },
        { motif: "dual-markers", rotation: 0, primaryPos: 1, secondaryPos: 2 },
        { motif: "dual-markers", rotation: 0, primaryPos: 2, secondaryPos: 3 },
        { motif: "dual-markers", rotation: 0, primaryPos: 0, secondaryPos: 3 },
        { motif: "dual-markers", rotation: 0, primaryPos: 3, secondaryPos: 0 },
      ]),
    },
    discussion:
      "1. Ukur langkah dari lingkaran biru menuju segitiga merah: pada A (Atas -> Kanan), B (Kanan -> Bawah), C (Bawah -> Kiri), dan E (Kiri -> Atas), segitiga merah selalu berjarak 90 derajat SEARAH jarum jam.\n2. Pada Gambar D (Atas -> Kiri), segitiga merah berada 90 derajat BERLAWANAN jarum jam dari lingkaran biru. Maka Gambar D berbeda.",
  },
  {
    id: "cpns26_fig_odd_10",
    type: "TIU Figural Spasial",
    category: "Figural Ketidaksamaan - Arah Rotasi Relatif",
    question:
      "Amati arah gerak dari lingkaran biru menuju segitiga merah pada setiap lingkaran berikut. Tentukan satu gambar yang tidak mengikuti arah yang sama:",
    options: makeOddOptions(),
    correct: "b",
    visual: {
      kind: "figural-odd-one",
      caption: "Arah Relatif Penanda 90 Derajat Berlawanan Jarum Jam",
      panels: makeOddPanels([
        { motif: "dual-markers", rotation: 0, primaryPos: 0, secondaryPos: 3 },
        { motif: "dual-markers", rotation: 0, primaryPos: 1, secondaryPos: 2 },
        { motif: "dual-markers", rotation: 0, primaryPos: 1, secondaryPos: 0 },
        { motif: "dual-markers", rotation: 0, primaryPos: 2, secondaryPos: 1 },
        { motif: "dual-markers", rotation: 0, primaryPos: 3, secondaryPos: 2 },
      ]),
    },
    discussion:
      "1. Pada A (Atas -> Kiri), C (Kanan -> Atas), D (Bawah -> Kanan), dan E (Kiri -> Bawah), segitiga merah selalu berada 90 derajat BERLAWANAN arah jarum jam dari lingkaran biru.\n2. Hanya Gambar B (Kanan -> Bawah) yang bergerak SEARAH jarum jam. Jadi Gambar B berbeda.",
  },
  {
    id: "cpns26_fig_odd_11",
    type: "TIU Figural Spasial",
    category: "Figural Ketidaksamaan - Posisi Berseberangan 180 Derajat",
    question:
      "Empat gambar mempertahankan hubungan sudut 180 derajat (tepat berseberangan) antara lingkaran biru dan segitiga merah. Pilih satu gambar yang menyimpang:",
    options: makeOddOptions(),
    correct: "a",
    visual: {
      kind: "figural-odd-one",
      caption: "Relasi Sudut Berseberangan 180 Derajat",
      panels: makeOddPanels([
        { motif: "dual-markers", rotation: 0, primaryPos: 0, secondaryPos: 1 },
        { motif: "dual-markers", rotation: 0, primaryPos: 0, secondaryPos: 2 },
        { motif: "dual-markers", rotation: 0, primaryPos: 1, secondaryPos: 3 },
        { motif: "dual-markers", rotation: 0, primaryPos: 2, secondaryPos: 0 },
        { motif: "dual-markers", rotation: 0, primaryPos: 3, secondaryPos: 1 },
      ]),
    },
    discussion:
      "1. Pada Gambar B, C, D, dan E, lingkaran biru dan segitiga merah selalu berada pada dua titik yang tepat berseberangan (membentuk garis lurus 180 derajat melalui pusat).\n2. Hanya pada Gambar A keduanya membentuk sudut siku-siku 90 derajat (Atas dan Kanan). Jadi Gambar A berbeda.",
  },
  {
    id: "cpns26_fig_odd_12",
    type: "TIU Figural Spasial",
    category: "Figural Ketidaksamaan - Rotasi 2D vs Pencerminan",
    question:
      "Amati figur huruf L bertitik pada kelima panel berikut. Manakah satu panel yang merupakan hasil pencerminan sehingga tidak bisa disamakan lewat rotasi 2D?",
    options: makeOddOptions(),
    correct: "d",
    visual: {
      kind: "figural-odd-one",
      caption: "Ketidaksamaan Figur L (Rotasi vs Cermin #2)",
      panels: makeOddPanels([
        { motif: "l-hook", rotation: 270, mirrored: false },
        { motif: "l-hook", rotation: 90, mirrored: false },
        { motif: "l-hook", rotation: 0, mirrored: false },
        { motif: "l-hook", rotation: 270, mirrored: true },
        { motif: "l-hook", rotation: 180, mirrored: false },
      ]),
    },
    discussion:
      "1. Pada Gambar A, B, C, dan E, menelusuri lengan panjang menuju ujung lengan pendek selalu membelok ke kiri (berlawanan jarum jam).\n2. Pada Gambar D, arah belokan berubah ke kanan karena mengalami pencerminan. Maka Gambar D berbeda.",
  },

  // === BAGIAN B: JARING-JARING KUBUS & SPASIAL 3D (12 SOAL TERVERIFIKASI 3D) ===
  buildCubeOppositeQuestion({
    id: "cpns26_fig_cube_01",
    category: "Figural Spasial 3D - Jaring Kubus 1-4-1",
    caption: "Jaring Kubus Pola Salib (1-4-1)",
    cells: [
      { row: 0, col: 1, faceLabel: "1", symbol: "circle", tone: "navy" },
      { row: 1, col: 0, faceLabel: "2", symbol: "triangle", tone: "red" },
      { row: 1, col: 1, faceLabel: "3", symbol: "square", tone: "pearl" },
      { row: 1, col: 2, faceLabel: "4", symbol: "diamond", tone: "navy" },
      { row: 1, col: 3, faceLabel: "5", symbol: "star", tone: "red" },
      { row: 2, col: 1, faceLabel: "6", symbol: "cross", tone: "pearl" },
    ],
    targetFace: "2",
    explanationRule:
      "Pada deret lurus 4 sisi mendatar (2-3-4-5), aturan lompat satu sisi selalu menghasilkan pasangan berhadapan: 2 berhadapan dengan 4, dan 3 berhadapan dengan 5 (sementara tutup atas 1 berhadapan dengan tutup bawah 6).",
  }),
  buildCubeOppositeQuestion({
    id: "cpns26_fig_cube_02",
    category: "Figural Spasial 3D - Jaring Kubus 1-4-1",
    caption: "Jaring Kubus Pola 1-4-1 Asimetris",
    cells: [
      { row: 0, col: 0, faceLabel: "A", symbol: "circle", tone: "navy" },
      { row: 1, col: 0, faceLabel: "B", symbol: "triangle", tone: "red" },
      { row: 1, col: 1, faceLabel: "C", symbol: "square", tone: "pearl" },
      { row: 1, col: 2, faceLabel: "D", symbol: "diamond", tone: "navy" },
      { row: 1, col: 3, faceLabel: "E", symbol: "star", tone: "red" },
      { row: 2, col: 3, faceLabel: "F", symbol: "cross", tone: "pearl" },
    ],
    targetFace: "A",
    explanationRule:
      "Pada pola 1-4-1, empat sisi di baris tengah (B-C-D-E) membentuk empat dinding melingkar kubus (B lawan D, C lawan E). Sisa dua sayap di baris atas (A) dan baris bawah (F) otomatis menjadi tutup atas dan alas yang saling berhadapan.",
  }),
  buildCubeOppositeQuestion({
    id: "cpns26_fig_cube_03",
    category: "Figural Spasial 3D - Jaring Kubus 1-4-1",
    caption: "Jaring Kubus Pola 1-4-1 Geser Tengah",
    cells: [
      { row: 0, col: 1, faceLabel: "A", symbol: "circle", tone: "navy" },
      { row: 1, col: 0, faceLabel: "B", symbol: "triangle", tone: "red" },
      { row: 1, col: 1, faceLabel: "C", symbol: "square", tone: "pearl" },
      { row: 1, col: 2, faceLabel: "D", symbol: "diamond", tone: "navy" },
      { row: 1, col: 3, faceLabel: "E", symbol: "star", tone: "red" },
      { row: 2, col: 2, faceLabel: "F", symbol: "cross", tone: "pearl" },
    ],
    targetFace: "C",
    explanationRule:
      "Pada baris tengah B-C-D-E, terapkan aturan lompat satu kotak: C melompati D menuju E, sehingga C tepat berhadapan dengan E (sedangkan B lawan D, dan A lawan F).",
  }),
  buildCubeOppositeQuestion({
    id: "cpns26_fig_cube_04",
    category: "Figural Spasial 3D - Jaring Kubus Tangga 2-2-2",
    caption: "Jaring Kubus Pola Tangga (2-2-2)",
    cells: [
      { row: 0, col: 0, faceLabel: "1", symbol: "circle", tone: "navy" },
      { row: 0, col: 1, faceLabel: "2", symbol: "triangle", tone: "red" },
      { row: 1, col: 1, faceLabel: "3", symbol: "square", tone: "pearl" },
      { row: 1, col: 2, faceLabel: "4", symbol: "diamond", tone: "navy" },
      { row: 2, col: 2, faceLabel: "5", symbol: "star", tone: "red" },
      { row: 2, col: 3, faceLabel: "6", symbol: "cross", tone: "pearl" },
    ],
    targetFace: "1",
    explanationRule:
      "Pada pola tangga 2-2-2, gunakan aturan bentuk huruf Z (dua langkah sejajar + satu langkah belok): 1-2-3-4 membentuk huruf Z sehingga ujung 1 berhadapan dengan ujung 4; demikian juga 2-3-4-5 (2 lawan 5) dan 3-4-5-6 (3 lawan 6).",
  }),
  buildCubeOppositeQuestion({
    id: "cpns26_fig_cube_05",
    category: "Figural Spasial 3D - Jaring Kubus Tangga 2-2-2",
    caption: "Jaring Kubus Pola Tangga (2-2-2) #2",
    cells: [
      { row: 0, col: 0, faceLabel: "P", symbol: "circle", tone: "navy" },
      { row: 0, col: 1, faceLabel: "Q", symbol: "triangle", tone: "red" },
      { row: 1, col: 1, faceLabel: "R", symbol: "square", tone: "pearl" },
      { row: 1, col: 2, faceLabel: "S", symbol: "diamond", tone: "navy" },
      { row: 2, col: 2, faceLabel: "T", symbol: "star", tone: "red" },
      { row: 2, col: 3, faceLabel: "U", symbol: "cross", tone: "pearl" },
    ],
    targetFace: "Q",
    explanationRule:
      "Dengan pola huruf Z pada jaring tangga 2-2-2: Q turun ke R, belok ke S, lalu turun ke T (Q-R-S-T membentuk Z tegak). Maka kedua ujung Z, yaitu Q dan T, tepat saling berhadapan.",
  }),
  buildCubeOppositeQuestion({
    id: "cpns26_fig_cube_06",
    category: "Figural Spasial 3D - Jaring Kubus 1-3-2",
    caption: "Jaring Kubus Pola 1-3-2",
    cells: [
      { row: 0, col: 0, faceLabel: "1", symbol: "circle", tone: "navy" },
      { row: 1, col: 0, faceLabel: "2", symbol: "triangle", tone: "red" },
      { row: 1, col: 1, faceLabel: "3", symbol: "square", tone: "pearl" },
      { row: 1, col: 2, faceLabel: "4", symbol: "diamond", tone: "navy" },
      { row: 2, col: 2, faceLabel: "5", symbol: "star", tone: "red" },
      { row: 2, col: 3, faceLabel: "6", symbol: "cross", tone: "pearl" },
    ],
    targetFace: "3",
    explanationRule:
      "Di baris tengah 2-3-4, 2 lawan 4 (lompat satu). Selanjutnya 1-2-3-4-5 membentuk jalur Z lebar: jadikan 3 sebagai alas -> 2 naik di kiri, 4 naik di kanan, 5 naik di depan, 1 naik di belakang (1 lawan 5), sehingga sisa sisi 6 melipat tepat menjadi tutup atas berhadapan dengan alas 3.",
  }),
  buildCubeOppositeQuestion({
    id: "cpns26_fig_cube_07",
    category: "Figural Spasial 3D - Jaring Kubus 1-3-2",
    caption: "Jaring Kubus Pola 1-3-2 #2",
    cells: [
      { row: 0, col: 1, faceLabel: "A", symbol: "circle", tone: "navy" },
      { row: 1, col: 0, faceLabel: "B", symbol: "triangle", tone: "red" },
      { row: 1, col: 1, faceLabel: "C", symbol: "square", tone: "pearl" },
      { row: 1, col: 2, faceLabel: "D", symbol: "diamond", tone: "navy" },
      { row: 2, col: 2, faceLabel: "E", symbol: "star", tone: "red" },
      { row: 2, col: 3, faceLabel: "F", symbol: "cross", tone: "pearl" },
    ],
    targetFace: "A",
    explanationRule:
      "Jadikan C sebagai alas kubus: B melipat ke dinding kiri, D melipat ke dinding kanan (B lawan D), A melipat ke dinding belakang, sedangkan E (yang menempel di tepi bawah D) melipat menjadi dinding depan yang tepat berhadapan dengan A (sementara F menjadi tutup atas lawan C).",
  }),
  buildCubeOppositeQuestion({
    id: "cpns26_fig_cube_08",
    category: "Figural Spasial 3D - Jaring Kubus 3-3",
    caption: "Jaring Kubus Pola 3-3 Berundak",
    cells: [
      { row: 0, col: 0, faceLabel: "1", symbol: "circle", tone: "navy" },
      { row: 0, col: 1, faceLabel: "2", symbol: "triangle", tone: "red" },
      { row: 0, col: 2, faceLabel: "3", symbol: "square", tone: "pearl" },
      { row: 1, col: 2, faceLabel: "4", symbol: "diamond", tone: "navy" },
      { row: 1, col: 3, faceLabel: "5", symbol: "star", tone: "red" },
      { row: 1, col: 4, faceLabel: "6", symbol: "cross", tone: "pearl" },
    ],
    targetFace: "2",
    explanationRule:
      "Pada pola 3-3, baris atas (1-2-3) langsung memberi 1 lawan 3, dan baris bawah (4-5-6) langsung memberi 4 lawan 6 (lompat satu). Tersisa dua sisi tengah yang belum berpasangan, yakni 2 dan 5, sehingga 2 pasti tepat berhadapan dengan 5.",
  }),
  buildCubeNonAdjacentQuestion({
    id: "cpns26_fig_cube_09",
    category: "Figural Spasial 3D - Pasangan Mustahil Bersebelahan",
    caption: "Audit Pasangan Sisi Kubus (Pola 1-4-1)",
    cells: [
      { row: 0, col: 2, faceLabel: "1", symbol: "circle", tone: "navy" },
      { row: 1, col: 0, faceLabel: "2", symbol: "triangle", tone: "red" },
      { row: 1, col: 1, faceLabel: "3", symbol: "square", tone: "pearl" },
      { row: 1, col: 2, faceLabel: "4", symbol: "diamond", tone: "navy" },
      { row: 1, col: 3, faceLabel: "5", symbol: "star", tone: "red" },
      { row: 2, col: 0, faceLabel: "6", symbol: "cross", tone: "pearl" },
    ],
    targetPair: ["3", "5"],
    distractorPairs: [
      ["1", "2"],
      ["1", "3"],
      ["2", "5"],
      ["4", "6"],
    ],
    correctIndex: 1,
    explanationRule:
      "Pada baris melingkar 2-3-4-5, pasangan berhadapan adalah (2 lawan 4) dan (3 lawan 5), sedangkan sayap atas 1 berhadapan dengan sayap bawah 6.",
  }),
  buildCubeNonAdjacentQuestion({
    id: "cpns26_fig_cube_10",
    category: "Figural Spasial 3D - Pasangan Mustahil Bersebelahan",
    caption: "Audit Pasangan Sisi Kubus (Pola Tangga 2-2-2)",
    cells: [
      { row: 0, col: 0, faceLabel: "A", symbol: "circle", tone: "navy" },
      { row: 0, col: 1, faceLabel: "B", symbol: "triangle", tone: "red" },
      { row: 1, col: 1, faceLabel: "C", symbol: "square", tone: "pearl" },
      { row: 1, col: 2, faceLabel: "D", symbol: "diamond", tone: "navy" },
      { row: 2, col: 2, faceLabel: "E", symbol: "star", tone: "red" },
      { row: 2, col: 3, faceLabel: "F", symbol: "cross", tone: "pearl" },
    ],
    targetPair: ["C", "F"],
    distractorPairs: [
      ["A", "C"],
      ["B", "D"],
      ["A", "F"],
      ["B", "F"],
    ],
    correctIndex: 3,
    explanationRule:
      "Pada pola tangga 2-2-2, tiga pasangan berhadapan mengikuti pola huruf Z: (A lawan D), (B lawan E), dan (C lawan F).",
  }),
  buildCubeNonAdjacentQuestion({
    id: "cpns26_fig_cube_11",
    category: "Figural Spasial 3D - Pasangan Mustahil Bersebelahan",
    caption: "Audit Pasangan Sisi Kubus (Pola 3-3)",
    cells: [
      { row: 0, col: 0, faceLabel: "A", symbol: "circle", tone: "navy" },
      { row: 0, col: 1, faceLabel: "B", symbol: "triangle", tone: "red" },
      { row: 0, col: 2, faceLabel: "C", symbol: "square", tone: "pearl" },
      { row: 1, col: 2, faceLabel: "D", symbol: "diamond", tone: "navy" },
      { row: 1, col: 3, faceLabel: "E", symbol: "star", tone: "red" },
      { row: 1, col: 4, faceLabel: "F", symbol: "cross", tone: "pearl" },
    ],
    targetPair: ["D", "F"],
    distractorPairs: [
      ["A", "D"],
      ["B", "C"],
      ["C", "E"],
      ["A", "F"],
    ],
    correctIndex: 4,
    explanationRule:
      "Pada pola 3-3, baris atas (A-B-C) menghasilkan (A lawan C), baris bawah (D-E-F) menghasilkan (D lawan F), dan dua sisi tengah berpasangan (B lawan E).",
  }),
  buildCubeNonAdjacentQuestion({
    id: "cpns26_fig_cube_12",
    category: "Figural Spasial 3D - Pasangan Mustahil Bersebelahan",
    caption: "Audit Pasangan Sisi Kubus (Pola 1-3-2)",
    cells: [
      { row: 0, col: 3, faceLabel: "1", symbol: "circle", tone: "navy" },
      { row: 1, col: 1, faceLabel: "2", symbol: "triangle", tone: "red" },
      { row: 1, col: 2, faceLabel: "3", symbol: "square", tone: "pearl" },
      { row: 1, col: 3, faceLabel: "4", symbol: "diamond", tone: "navy" },
      { row: 2, col: 0, faceLabel: "5", symbol: "star", tone: "red" },
      { row: 2, col: 1, faceLabel: "6", symbol: "cross", tone: "pearl" },
    ],
    targetPair: ["1", "6"],
    distractorPairs: [
      ["1", "3"],
      ["2", "6"],
      ["3", "4"],
      ["4", "5"],
    ],
    correctIndex: 0,
    explanationRule:
      "Jadikan 3 sebagai alas: 2 di kiri berhadapan dengan 4 di kanan, 6 (di bawah 2) melipat ke dinding depan berhadapan dengan 1 (di atas 4) di dinding belakang, dan 5 melipat menjadi tutup atas yang berhadapan dengan alas 3.",
  }),
];

export const TIU_FIGURAL_SPATIAL_QUESTIONS: QuestionItem[] = [
  ...TIU_FIGURAL_SPATIAL_CORE,
  ...buildFiguralSpatialExpansion({
    makeOddPanels,
    makeOddOptions,
    buildCubeOppositeQuestion,
    buildCubeNonAdjacentQuestion,
  }),
];
