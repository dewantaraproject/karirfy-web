import type { AlgebraShape, QuestionItem, QuestionVisual } from "../../types";

export const ALGEBRA_TOPIC = "Aljabar";
export const ANALYTICAL_DATA_TOPIC = "Penalaran Analitis & Data";
// Preserved alias for backward-compatible imports
export const VISUAL_ANALYSIS_TOPIC = ANALYTICAL_DATA_TOPIC;

function item(
  type: string,
  id: string,
  question: string,
  answer: string | number,
  distractors: (string | number)[],
  slot: number,
  discussion: string,
  visual?: QuestionVisual,
  category?: string,
): QuestionItem {
  const uniqueDistractors: string[] = [];
  const ansStr = String(answer);
  for (const d of distractors) {
    const s = String(d);
    if (s !== ansStr && !uniqueDistractors.includes(s)) {
      uniqueDistractors.push(s);
    }
  }
  const choices = uniqueDistractors.slice(0, 4);
  choices.splice(slot % (choices.length + 1), 0, ansStr);
  const options = choices.map((text, i) => ({ id: String.fromCharCode(97 + i), text }));
  return {
    type,
    category,
    id,
    question,
    options,
    correct: options.find(({ text }) => text === ansStr)!.id,
    discussion,
    visual,
  };
}

function makeNumericDistractors(answer: number, offsets: number[]): number[] {
  const set = new Set<number>();
  for (const off of offsets) {
    const cand = answer + off;
    if (cand > 0 && cand !== answer) set.add(cand);
  }
  let step = 1;
  while (set.size < 4) {
    if (answer + step !== answer) set.add(answer + step);
    if (set.size < 4 && answer - step > 0) set.add(answer - step);
    step += 1;
  }
  return Array.from(set).slice(0, 4);
}

const algebraOffsets = [
  [-4, -2, 1, 3],
  [-2, 1, 3, 5],
  [-3, -1, 2, 4],
  [-3, -2, -1, 2],
];

// 1. Aljabar: Sistem 3 Persamaan Simbol Penjumlahan (Card Navy, Red, Pearl)
function symbolAlgebra(i: number): QuestionItem {
  const a = 3 + (i % 6);
  const b = 5 + (i % 4);
  const c = 2 + (i % 5);
  const factor = 2 + (i % 2);
  const p = a + b;
  const q = a + b + c;
  const r = factor * a + b + c;
  const query = [1 + (i % 3), 2 + (i % 2), 1 + (i % 2)];
  const answer = query[0] * a + query[1] * b + query[2] * c;
  return item(
    ALGEBRA_TOPIC,
    `local-algebra-symbol-v1-${i}`,
    "Setiap bangun mewakili satu bilangan bulat tetap. Berapa hasil persamaan pada baris terakhir?",
    answer,
    makeNumericDistractors(answer, algebraOffsets[i % 4]),
    i,
    `1. Kurangi persamaan kedua dengan pertama: lingkaran biru dan segitiga merah saling menghilangkan, sehingga persegi pearl = ${q} - ${p} = ${c}.\n2. Kurangi persamaan ketiga dengan kedua: ${factor - 1} lingkaran biru = ${r - q}, maka lingkaran biru = ${a}.\n3. Dari persamaan pertama: segitiga merah = ${p} - ${a} = ${b}.\n4. Substitusikan ke baris terakhir: (${query[0]} x ${a}) + (${query[1]} x ${b}) + (${query[2]} x ${c}) = ${answer}.`,
    {
      kind: "algebra",
      symbols: ["circle", "triangle", "square"],
      equations: [
        { terms: [1, 1, 0], result: p },
        { terms: [1, 1, 1], result: q },
        { terms: [factor, 1, 1], result: r },
      ],
      query,
    },
    "Aljabar - Persamaan Simbol",
  );
}

// 2. Aljabar: Sistem Persamaan Campuran Tambah & Kurang
function symbolSubtractionAlgebra(i: number): QuestionItem {
  const circle = 8 + (i % 5);
  const triangle = 4 + (i % 4);
  const square = 3 + ((i * 2) % 5);
  const eq1 = circle + triangle;
  const eq2 = circle - triangle;
  const eq3 = triangle + square;
  const qTerms =
    i % 2 === 0
      ? [2, -1, 1] // 2*circle - triangle + square
      : [1, 2, -1]; // circle + 2*triangle - square
  const answer = qTerms[0] * circle + qTerms[1] * triangle + qTerms[2] * square;
  const exprText =
    i % 2 === 0
      ? `(2 x ${circle}) - ${triangle} + ${square} = ${answer}`
      : `${circle} + (2 x ${triangle}) - ${square} = ${answer}`;

  return item(
    ALGEBRA_TOPIC,
    `local-algebra-sub-v2-${i}`,
    "Perhatikan tanda penjumlahan dan pengurangan pada setiap baris. Berapa nilai baris terakhir?",
    answer,
    makeNumericDistractors(answer, [-5, -2, 2, 4]),
    i + 1,
    `1. Jumlahkan persamaan pertama dan kedua: 2 lingkaran biru = ${eq1} + ${eq2} = ${eq1 + eq2}, sehingga lingkaran biru = ${circle}.\n2. Substitusikan ke persamaan pertama: segitiga merah = ${eq1} - ${circle} = ${triangle}.\n3. Dari persamaan ketiga: persegi pearl = ${eq3} - ${triangle} = ${square}.\n4. Hitung baris terakhir: ${exprText}.`,
    {
      kind: "algebra",
      symbols: ["circle", "triangle", "square"],
      equations: [
        { terms: [1, 1, 0], result: eq1 },
        { terms: [1, -1, 0], result: eq2 },
        { terms: [0, 1, 1], result: eq3 },
      ],
      query: qTerms,
    },
    "Aljabar - Eliminasi Campuran",
  );
}

// 3. Aljabar: Grid 3x3 Penjumlahan Baris & Kolom
function symbolGridAlgebra(i: number): QuestionItem {
  const vals: Record<AlgebraShape, number> = {
    circle: 4 + (i % 5),
    triangle: 6 + ((i + 1) % 5),
    square: 3 + ((i + 2) % 4),
  };
  const patterns: AlgebraShape[][][] = [
    [
      ["circle", "circle", "circle"],
      ["circle", "triangle", "triangle"],
      ["triangle", "square", "square"],
    ],
    [
      ["triangle", "triangle", "triangle"],
      ["triangle", "square", "circle"],
      ["square", "square", "circle"],
    ],
    [
      ["square", "square", "square"],
      ["circle", "square", "circle"],
      ["circle", "triangle", "square"],
    ],
  ];
  const cells = patterns[i % patterns.length];
  const rowTotals = cells.map((row) => row.reduce((sum, s) => sum + vals[s], 0));
  const colTotals = [0, 1, 2].map((c) => cells.reduce((sum, row) => sum + vals[row[c]], 0));

  const askCol = i % 2 === 0;
  const targetIdx = askCol ? 2 : 2;
  const answer = askCol ? colTotals[targetIdx] : rowTotals[targetIdx];
  const rowSums: (number | "?")[] = askCol
    ? rowTotals
    : [rowTotals[0], rowTotals[1], "?"];
  const colSums: (number | "?")[] = askCol
    ? [colTotals[0], colTotals[1], "?"]
    : colTotals;

  const firstShape = cells[0][0];
  const firstLabel =
    firstShape === "circle" ? "lingkaran biru" : firstShape === "triangle" ? "segitiga merah" : "persegi pearl";

  return item(
    ALGEBRA_TOPIC,
    `local-algebra-grid-v2-${i}`,
    "Setiap bilangan di tepi kanan adalah jumlah nilai bangun pada barisnya, dan bilangan di tepi bawah adalah jumlah nilai bangun pada kolomnya. Berapa nilai tanda tanya (?)?",
    answer,
    makeNumericDistractors(answer, [-4, -2, 2, 5]),
    i + 2,
    `1. Baris pertama berisi tiga ${firstLabel} identik dengan jumlah ${rowTotals[0]}, maka satu ${firstLabel} = ${rowTotals[0]} / 3 = ${vals[firstShape]}.\n2. Dari baris dan kolom lain yang jumlahnya diketahui, diperoleh: lingkaran biru = ${vals.circle}, segitiga merah = ${vals.triangle}, dan persegi pearl = ${vals.square}.\n3. Jumlahkan bangun pada ${askCol ? "kolom ketiga" : "baris ketiga"}: hasilnya = ${answer}.`,
    {
      kind: "algebra-grid",
      symbols: ["circle", "triangle", "square"],
      cells,
      rowSums,
      colSums,
    },
    "Aljabar - Grid 3x3 Simbol",
  );
}

// 4. Aljabar: Timbangan Seimbang Visual
function balanceScaleAlgebra(i: number): QuestionItem {
  const c = 4 + (i % 5); // circle
  const t = 6 + ((i + 2) % 5); // triangle
  const s = 3 + ((i + 1) % 4); // square
  const w1 = 2 * c;
  const w2 = c + t;
  const w3 = t + 2 * s;
  const query: AlgebraShape[] =
    i % 2 === 0 ? ["circle", "triangle", "square"] : ["circle", "square", "square"];
  const answer = query.reduce(
    (sum, sh) => sum + (sh === "circle" ? c : sh === "triangle" ? t : s),
    0,
  );

  return item(
    ALGEBRA_TOPIC,
    `local-algebra-scale-v2-${i}`,
    "Ketiga timbangan berikut berada dalam posisi setimbang. Berapa total beban kombinasi bangun yang ditanyakan?",
    answer,
    makeNumericDistractors(answer, [-3, -1, 2, 4]),
    i + 3,
    `1. Dari Timbangan 1: 2 lingkaran biru = ${w1}, sehingga 1 lingkaran biru = ${c}.\n2. Dari Timbangan 2: lingkaran biru + segitiga merah = ${w2}, maka segitiga merah = ${w2} - ${c} = ${t}.\n3. Dari Timbangan 3: segitiga merah + 2 persegi pearl = ${w3}, sehingga 2 persegi pearl = ${w3 - t} dan 1 persegi pearl = ${s}.\n4. Jumlahkan bangun pada soal: ${query
      .map((sh) => (sh === "circle" ? c : sh === "triangle" ? t : s))
      .join(" + ")} = ${answer}.`,
    {
      kind: "balance-scale",
      scales: [
        { left: [{ shape: "circle" }, { shape: "circle" }], right: [{ weight: w1 }] },
        { left: [{ shape: "circle" }, { shape: "triangle" }], right: [{ weight: w2 }] },
        { left: [{ shape: "triangle" }, { shape: "square" }, { shape: "square" }], right: [{ weight: w3 }] },
      ],
      query,
    },
    "Aljabar - Timbangan Seimbang",
  );
}

// 5. Aljabar: Model Batang Rasio & Bagian Visual
function ratioBarAlgebra(i: number): QuestionItem {
  const scenarios = [
    {
      caption: "Perbandingan porsi anggaran tiga divisi",
      names: ["Operasional", "Riset", "Pelatihan"],
      unitName: "juta rupiah",
    },
    {
      caption: "Perbandingan jumlah peserta tiga kelompok",
      names: ["Gelombang A", "Gelombang B", "Gelombang C"],
      unitName: "peserta",
    },
    {
      caption: "Perbandingan unit produksi tiga lini",
      names: ["Lini Utara", "Lini Tengah", "Lini Selatan"],
      unitName: "unit",
    },
  ];
  const sc = scenarios[i % scenarios.length];
  const segs = [2 + (i % 3), 3 + ((i + 1) % 3), 1 + (i % 2)];
  const unitVal = 12 + (i % 5) * 4;
  const totalSeg = segs[0] + segs[1] + segs[2];
  const totalVal = totalSeg * unitVal;
  const targetIdx = i % 3;
  const answer = segs[targetIdx] * unitVal;

  return item(
    ALGEBRA_TOPIC,
    `local-algebra-ratio-v2-${i}`,
    `Setiap kotak batang pada diagram bernilai sama. Jika total gabungan ketiga kelompok adalah ${totalVal} ${sc.unitName}, berapa nilai untuk ${sc.names[targetIdx]}?`,
    `${answer} ${sc.unitName}`,
    makeNumericDistractors(answer, [-unitVal, unitVal, -unitVal / 2, unitVal * 2]).map(
      (n) => `${Math.round(n)} ${sc.unitName}`,
    ),
    i,
    `1. Hitung total seluruh kotak bagian: ${segs[0]} + ${segs[1]} + ${segs[2]} = ${totalSeg} bagian.\n2. Nilai 1 bagian = ${totalVal} / ${totalSeg} = ${unitVal} ${sc.unitName}.\n3. ${sc.names[targetIdx]} memiliki ${segs[targetIdx]} bagian, sehingga nilainya = ${segs[targetIdx]} x ${unitVal} = ${answer} ${sc.unitName}.`,
    {
      kind: "ratio-bars",
      caption: sc.caption,
      rows: [
        { label: sc.names[0], segments: segs[0], tone: "navy", note: `${segs[0]} bagian` },
        { label: sc.names[1], segments: segs[1], tone: "red", note: `${segs[1]} bagian` },
        { label: sc.names[2], segments: segs[2], tone: "pearl", note: `${segs[2]} bagian` },
      ],
    },
    "Aljabar - Model Rasio Batang",
  );
}

// 6. Aljabar: Soal Cerita Sistem Persamaan Linear Variatif
function appliedAlgebra(i: number): QuestionItem {
  const mode = i % 3;
  if (mode === 0) {
    // Tiket reguler & VIP
    const pReg = 25 + (i % 4) * 5;
    const pVip = pReg + 15;
    const qtyReg = 3 + (i % 3);
    const qtyVip = 2;
    const total1 = qtyReg * pReg + qtyVip * pVip;
    const total2 = (qtyReg - 1) * pReg + qtyVip * pVip;
    const answer = pVip;
    return item(
      ALGEBRA_TOPIC,
      `local-algebra-word-v2-${i}`,
      `Paket A terdiri atas ${qtyReg} tiket reguler dan ${qtyVip} tiket khusus seharga Rp${total1} ribu. Paket B terdiri atas ${qtyReg - 1} tiket reguler dan ${qtyVip} tiket khusus seharga Rp${total2} ribu. Berapa harga 1 tiket khusus (dalam ribu rupiah)?`,
      answer,
      makeNumericDistractors(answer, [-10, -5, 5, 10]),
      i + 2,
      `1. Kurangi harga Paket A dengan Paket B untuk memperoleh harga 1 tiket reguler: ${total1} - ${total2} = ${pReg} ribu.\n2. Substitusikan ke Paket B: ${qtyVip} tiket khusus = ${total2} - (${qtyReg - 1} x ${pReg}) = ${qtyVip * pVip} ribu.\n3. Maka harga 1 tiket khusus = ${qtyVip * pVip} / ${qtyVip} = ${pVip} ribu.`,
      undefined,
      "Aljabar - Sistem Persamaan Cerita",
    );
  }
  if (mode === 1) {
    // Perbandingan umur sekarang & beberapa tahun mendatang
    const child = 8 + (i % 5);
    const diff = 24 + (i % 3) * 2;
    const parent = child + diff;
    const yearsAhead = 4 + (i % 3);
    const sumFuture = parent + yearsAhead + (child + yearsAhead);
    const answer = parent;
    return item(
      ALGEBRA_TOPIC,
      `local-algebra-word-v2-${i}`,
      `Selisih usia ayah dan anaknya saat ini adalah ${diff} tahun. ${yearsAhead} tahun lagi, jumlah usia keduanya menjadi ${sumFuture} tahun. Berapa usia ayah saat ini?`,
      answer,
      makeNumericDistractors(answer, [-4, -2, 2, 6]),
      i + 1,
      `1. Jumlah usia saat ini = ${sumFuture} - (2 x ${yearsAhead}) = ${parent + child} tahun.\n2. Diketahui A - B = ${diff} dan A + B = ${parent + child}.\n3. Jumlahkan kedua persamaan: 2A = ${2 * parent}, sehingga usia ayah A = ${parent} tahun.`,
      undefined,
      "Aljabar - Usia & Selisih",
    );
  }
  // Selisih produksi 2 mesin
  const y = 14 + (i % 6) * 2;
  const diff = 6 + (i % 4) * 2;
  const x = y + diff;
  const hours = 3;
  const totalProd = hours * (x + y);
  const answer = x;
  return item(
    ALGEBRA_TOPIC,
    `local-algebra-word-v2-${i}`,
    `Mesin P menghasilkan ${diff} unit per jam lebih banyak daripada Mesin Q. Jika keduanya bekerja bersama selama ${hours} jam dan memproduksi total ${totalProd} unit, berapa kapasitas Mesin P per jam?`,
    answer,
    makeNumericDistractors(answer, [-4, -2, 2, 4]),
    i + 3,
    `1. Gabungan kapasitas per jam = ${totalProd} / ${hours} = ${x + y} unit/jam.\n2. Karena P = Q + ${diff}, maka 2Q + ${diff} = ${x + y}, sehingga Q = ${y} unit/jam.\n3. Kapasitas Mesin P = ${y} + ${diff} = ${x} unit/jam.`,
    undefined,
    "Aljabar - Laju Produksi",
  );
}

function formatSlot(minutes: number) {
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}.${String(minutes % 60).padStart(2, "0")}`;
}

// 1. Penalaran Analitis & Data: Jadwal Rapat Interaktif
function schedule(i: number): QuestionItem {
  const start = i >= 5 ? 13 * 60 : 8 * 60;
  const slots = Array.from({ length: 8 }, (_, j) => formatSlot(start + 30 * j));
  const target = 1 + ((i * 5) % 6);
  const names = [
    ["Nisa", "Adit", "Rani"],
    ["Sita", "Fikri", "Dewi"],
    ["Bima", "Tari", "Eka"],
  ][i % 3];
  const rows = names.map((label, person) => ({
    label,
    free: slots.map((_, slot) => slot === target || slot === target + 1 || (slot + i) % 3 !== person),
  }));
  const distractors = Array.from({ length: 7 }, (_, j) => j)
    .filter((slot) => slot !== target)
    .sort((a, b) => Math.abs(a - target) - Math.abs(b - target))
    .slice(0, 4)
    .map((slot) => slots[slot]);
  return item(
    ANALYTICAL_DATA_TOPIC,
    `local-visual-schedule-v1-${i}`,
    "Setiap kolom mewakili 30 menit. Pukul berapa rapat 60 menit bisa dimulai ketika semua anggota tim tersedia?",
    slots[target],
    distractors,
    i,
    `1. Periksa kolom yang seluruh barisnya bertanda hijau (tersedia).\n2. Hanya dua slot berurutan ${slots[target]} dan ${slots[target + 1]} yang kosong bagi ketiganya.\n3. Karena rapat berdurasi 60 menit (2 slot), rapat dapat dimulai pukul ${slots[target]} hingga ${formatSlot(start + 30 * (target + 2))}.`,
    { kind: "schedule", slots, rows },
    "Penalaran Analitis - Jadwal",
  );
}

// 2. Penalaran Analitis & Data: Urutan Presentasi (Tabel Petunjuk)
function ranking(i: number): QuestionItem {
  const letters = ["Ayu", "Bagas", "Citra", "Dimas", "Evi"];
  const possibleOrders = [
    [0, 3, 1, 4, 2],
    [3, 2, 4, 0, 1],
    [4, 1, 2, 3, 0],
    [2, 0, 3, 1, 4],
  ];
  const order = possibleOrders[i % possibleOrders.length].map((index) => letters[index]);
  const [first, second, third, fourth, last] = order;
  const position = 2 + (Math.floor(i / possibleOrders.length) % 3);
  return item(
    ANALYTICAL_DATA_TOPIC,
    `local-visual-order-v1-${i}`,
    `Lima anggota tim mempresentasikan laporan secara bergantian. Berdasarkan petunjuk pada tabel, siapa yang tampil pada urutan ke-${position}?`,
    order[position - 1],
    letters.filter((name) => name !== order[position - 1]),
    i,
    `1. ${second} tepat setelah ${first}, sehingga keduanya berurutan (${first} -> ${second}).\n2. ${third} tampil setelah ${second} dan sebelum ${fourth}.\n3. ${last} tampil paling akhir. Urutan lengkapnya: ${order.join(" -> ")}, sehingga urutan ke-${position} adalah ${order[position - 1]}.`,
    {
      kind: "table",
      caption: "Petunjuk urutan presentasi",
      headings: ["Anggota", "Petunjuk"],
      rows: [
        [last, "Tampil paling akhir"],
        [third, `Setelah ${second} dan sebelum ${fourth}`],
        [second, `Tepat setelah ${first}`],
      ],
    },
    "Penalaran Analitis - Urutan Posisi",
  );
}

// 3. Penalaran Analitis & Data: Denah Meja Bundar SVG (6 Kursi)
function circularSeating(i: number): QuestionItem {
  const sets = [
    ["Arif", "Bela", "Candra", "Dina", "Eko", "Fani"],
    ["Gita", "Hadi", "Intan", "Joko", "Kiki", "Lina"],
    ["Maya", "Naufal", "Oki", "Putri", "Raka", "Sari"],
  ];
  const people = sets[i % sets.length];
  const rot = i % 6;
  const arranged = Array.from({ length: 6 }, (_, k) => people[(k + rot) % 6]);
  // Show seats 0, 2, 4 on the SVG diagram; hide seats 1, 3, 5 with clear logical clues.
  // Clue 1: arranged[1] sits directly opposite arranged[4] (already seated at Kursi 5 -> so arranged[1] must be Kursi 2)
  // Clue 2: arranged[3] sits right next to arranged[2] (Kursi 3) and arranged[4] (Kursi 5) -> must be Kursi 4
  // Remaining seat Kursi 6 must be arranged[5]!
  const askSeatIdx = i % 2 === 0 ? 5 : 1; // ask Kursi 6 or Kursi 2
  const answer = arranged[askSeatIdx];
  const distractors = people.filter((p) => p !== answer).slice(0, 4);

  return item(
    ANALYTICAL_DATA_TOPIC,
    `local-analytical-seating-v2-${i}`,
    `Enam peserta rapat duduk mengelilingi meja bundar (Kursi 1 sampai Kursi 6 searah jarum jam). Diketahui:\n- ${arranged[1]} duduk tepat berseberangan dengan ${arranged[4]}.\n- ${arranged[3]} duduk di antara ${arranged[2]} dan ${arranged[4]}.\nSiapakah yang duduk di Kursi ${askSeatIdx + 1}?`,
    answer,
    distractors,
    i + 1,
    `1. Pada denah 6 kursi, kursi yang berseberangan berjarak 3 posisi: Kursi 1 <-> Kursi 4, Kursi 2 <-> Kursi 5, dan Kursi 3 <-> Kursi 6.\n2. Karena ${arranged[4]} ada di Kursi 5, maka ${arranged[1]} duduk di Kursi 2.\n3. Kursi di antara Kursi 3 (${arranged[2]}) dan Kursi 5 (${arranged[4]}) adalah Kursi 4, sehingga ditempati ${arranged[3]}.\n4. Sisa kursi kosong adalah Kursi 6 yang ditempati ${arranged[5]}. Jadi penghuni Kursi ${askSeatIdx + 1} adalah ${answer}.`,
    {
      kind: "seating",
      caption: "Denah Meja Bundar (Searah Jarum Jam)",
      seats: [
        { position: "Kursi 1", label: arranged[0] },
        { position: "Kursi 2", label: askSeatIdx === 1 ? "?" : "Kosong", highlight: askSeatIdx === 1 },
        { position: "Kursi 3", label: arranged[2] },
        { position: "Kursi 4", label: "Kosong" },
        { position: "Kursi 5", label: arranged[4] },
        { position: "Kursi 6", label: askSeatIdx === 5 ? "?" : "Kosong", highlight: askSeatIdx === 5 },
      ],
    },
    "Penalaran Analitis - Meja Bundar",
  );
}

// 4. Penalaran Analitis & Data: Matriks Deduksi Divisi & Kota
function logicGrid(i: number): QuestionItem {
  const people = [
    ["Rina", "Tomi", "Wulan", "Yusuf"],
    ["Dian", "Farhan", "Laras", "Reza"],
  ][i % 2];
  const cities = ["Bandung", "Surabaya", "Medan", "Makassar"];
  const shift = i % 4;
  const assigned = people.map((_, idx) => cities[(idx + shift) % 4]);
  // Clues uniquely pin everyone:
  // person[0] -> assigned[0] directly
  // person[1] NOT assigned[2] and NOT assigned[3] -> must be assigned[1]
  // person[2] NOT assigned[3] -> must be assigned[2]
  // person[3] -> remaining assigned[3]
  const askIdx = i % 2 === 0 ? 3 : 2;
  const answer = assigned[askIdx];

  return item(
    ANALYTICAL_DATA_TOPIC,
    `local-analytical-deduction-v2-${i}`,
    `Empat auditor ditempatkan di empat kota berbeda (${cities.join(", ")}). Berdasarkan tabel syarat penugasan, di kota mana ${people[askIdx]} bertugas?`,
    answer,
    cities.filter((c) => c !== answer),
    i + 2,
    `1. ${people[0]} sudah pasti bertugas di ${assigned[0]}.\n2. ${people[1]} tidak ditempatkan di ${assigned[2]} maupun ${assigned[3]} (dan ${assigned[0]} sudah terisi), sehingga ${people[1]} bertugas di ${assigned[1]}.\n3. ${people[2]} tidak di ${assigned[3]}, maka tersisa ${assigned[2]}.\n4. Otomatis ${people[3]} bertugas di ${assigned[3]}. Jadi ${people[askIdx]} bertugas di ${answer}.`,
    {
      kind: "table",
      caption: "Syarat Penempatan Auditor",
      headings: ["Auditor", "Ketentuan Penempatan"],
      rows: [
        [people[0], `Ditugaskan ke ${assigned[0]}`],
        [people[1], `Bukan di ${assigned[2]} dan bukan di ${assigned[3]}`],
        [people[2], `Tidak ditempatkan di ${assigned[3]}`],
        [people[3], "Menempati kota tersisa"],
      ],
    },
    "Penalaran Analitis - Deduksi Matriks",
  );
}

// 5. Penalaran Analitis & Data: Grafik Batang Proporsi
function charts(i: number): QuestionItem {
  const target = 22 + i * 2;
  const values = [target * 2, target, target * 5, target * 2];
  const entries = ["Senin", "Selasa", "Rabu", "Kamis"].map((label, j) => ({
    label,
    value: values[(j + i) % 4],
  }));
  const selected = entries[i % 4];
  const total = entries.reduce((sum, entry) => sum + entry.value, 0);
  const answer = (100 * selected.value) / total;
  return item(
    ANALYTICAL_DATA_TOPIC,
    `local-visual-chart-v1-${i}`,
    `Berapa persen pesanan tercatat pada hari ${selected.label} dari total seluruh empat hari?`,
    `${answer}%`,
    [5, 10, 15, 20, 25, 30, 40, 50]
      .filter((value) => value !== answer)
      .sort((a, b) => Math.abs(a - answer) - Math.abs(b - answer))
      .slice(0, 4)
      .map((value) => `${value}%`),
    i + 2,
    `1. Jumlah seluruh batang: ${entries.map(({ value }) => value).join(" + ")} = ${total} pesanan.\n2. Hari ${selected.label} mencatat ${selected.value} pesanan.\n3. Persentase: (${selected.value} / ${total}) x 100% = ${answer}%.`,
    { kind: "bars", caption: "Jumlah pesanan harian", unit: "pesanan", entries },
    "Interpretasi Data - Grafik Batang",
  );
}

// 6. Penalaran Analitis & Data: Tabel Pertumbuhan Persentase
function growthTable(i: number): QuestionItem {
  const branches = ["Aruna", "Bela", "Cipta", "Daya"];
  const target = (i + 1) % branches.length;
  const baseline = [100 + 20 * i, 200 + 20 * i, 300 + 20 * i, 400 + 20 * i];
  const rates = [10, 5, 15, 10];
  rates[target] = 20;
  const rows = branches.map((branch, j) =>
    [branch, baseline[j], baseline[j] * (1 + rates[j] / 100)].map((value) =>
      typeof value === "number" ? Math.round(value) : value,
    ),
  );
  return item(
    ANALYTICAL_DATA_TOPIC,
    `local-visual-table-v1-${i}`,
    "Cabang mana yang mengalami kenaikan persentase penjualan tertinggi dari Periode 1 ke Periode 2?",
    branches[target],
    branches.filter((branch) => branch !== branches[target]),
    i + 1,
    `1. Hitung kenaikan relatif tiap cabang: ((Periode 2 - Periode 1) / Periode 1) x 100%.\n2. Hasilnya: ${branches.map((branch, j) => `${branch} ${rates[j]}%`).join(", ")}.\n3. Kenaikan persentase tertinggi dicatat cabang ${branches[target]} (20%).`,
    {
      kind: "table",
      caption: "Penjualan per cabang (unit)",
      headings: ["Cabang", "Periode 1", "Periode 2"],
      rows,
    },
    "Interpretasi Data - Tabel Pertumbuhan",
  );
}

// 7. Penalaran Analitis & Data: Penjadwalan Shift dengan Syarat Larangan
function multiConstraintShift(i: number): QuestionItem {
  const staff = [
    ["Andi", "Budi", "Citra", "Dodi"],
    ["Eka", "Fajar", "Gina", "Hendra"],
  ][i % 2];
  const days = ["Senin", "Selasa", "Rabu", "Kamis"];
  const perm = [
    [0, 2, 1, 3],
    [1, 3, 0, 2],
    [2, 0, 3, 1],
    [3, 1, 2, 0],
  ][i % 4];
  const order = perm.map((idx) => staff[idx]); // order[d] = staff on day d
  const askDayIdx = i % 2 === 0 ? 2 : 1; // Rabu or Selasa
  const answer = order[askDayIdx];

  return item(
    ANALYTICAL_DATA_TOPIC,
    `local-analytical-shift-v2-${i}`,
    `Setiap hari dari Senin sampai Kamis hanya dijaga oleh satu petugas jaga berbeda. Berdasarkan tabel aturan piket, siapa yang bertugas pada hari ${days[askDayIdx]}?`,
    answer,
    staff.filter((s) => s !== answer),
    i + 3,
    `1. Hari Senin sudah dipastikan dijaga oleh ${order[0]}.\n2. ${order[3]} selalu bertugas tepat satu hari setelah ${order[2]}, dan ${order[3]} bertugas pada hari Kamis -> maka ${order[2]} bertugas pada hari Rabu.\n3. Tersisa hari Selasa yang otomatis diisi oleh ${order[1]}.\n4. Urutan piket: Senin ${order[0]}, Selasa ${order[1]}, Rabu ${order[2]}, Kamis ${order[3]}. Jadi petugas hari ${days[askDayIdx]} adalah ${answer}.`,
    {
      kind: "table",
      caption: "Aturan Jadwal Piket Loket",
      headings: ["Aturan", "Keterangan"],
      rows: [
        ["Aturan 1", `${order[0]} bertugas pada hari Senin`],
        ["Aturan 2", `${order[3]} bertugas pada hari Kamis`],
        ["Aturan 3", `${order[2]} bertugas tepat satu hari sebelum ${order[3]}`],
        ["Aturan 4", `${order[1]} mengisi hari yang masih tersisa`],
      ],
    },
    "Penalaran Analitis - Aturan Shift",
  );
}

// 8. Penalaran Analitis & Data: Diagram Lingkaran / Proporsi Anggaran SVG
function pieProportionChart(i: number): QuestionItem {
  const unit = [10, 15, 20, 25][i % 4];
  const parts = [
    [4, 3, 2, 1], // 40%, 30%, 20%, 10%
    [5, 2, 2, 1], // 50%, 20%, 20%, 10%
    [3, 3, 2, 2], // 30%, 30%, 20%, 20%
    [4, 4, 1, 1], // 40%, 40%, 10%, 10%
  ][i % 4];
  const labels = ["Infrastruktur", "SDM", "Operasional", "Cadangan"];
  const tones: ("navy" | "red" | "pearl" | "slate")[] = ["navy", "red", "pearl", "slate"];
  const entries = labels.map((label, idx) => ({
    label,
    value: parts[idx] * unit,
    tone: tones[idx],
  }));
  const total = entries.reduce((sum, e) => sum + e.value, 0);
  const idxA = i % 2 === 0 ? 0 : 1;
  const idxB = idxA + 1;
  const combinedPct = Math.round(((entries[idxA].value + entries[idxB].value) / total) * 100);

  return item(
    ANALYTICAL_DATA_TOPIC,
    `local-analytical-pie-v2-${i}`,
    `Diagram menunjukkan pembagian anggaran tahunan (dalam miliar rupiah). Berapa persen gabungan porsi ${labels[idxA]} dan ${labels[idxB]} terhadap total anggaran?`,
    `${combinedPct}%`,
    [30, 40, 45, 50, 55, 60, 70, 75, 80]
      .filter((p) => p !== combinedPct)
      .sort((a, b) => Math.abs(a - combinedPct) - Math.abs(b - combinedPct))
      .slice(0, 4)
      .map((p) => `${p}%`),
    i,
    `1. Total anggaran = ${entries.map((e) => e.value).join(" + ")} = ${total} miliar.\n2. Gabungan ${labels[idxA]} (${entries[idxA].value}) dan ${labels[idxB]} (${entries[idxB].value}) = ${entries[idxA].value + entries[idxB].value} miliar.\n3. Persentase gabungan = (${entries[idxA].value + entries[idxB].value} / ${total}) x 100% = ${combinedPct}%.`,
    {
      kind: "pie",
      caption: "Alokasi Anggaran Tahunan",
      unit: "Miliar",
      entries,
    },
    "Interpretasi Data - Diagram Lingkaran",
  );
}

const algebraQuestions: QuestionItem[] = Array.from({ length: 12 }, (_, i) => [
  symbolAlgebra(i),
  symbolSubtractionAlgebra(i),
  symbolGridAlgebra(i),
  balanceScaleAlgebra(i),
  ratioBarAlgebra(i),
  appliedAlgebra(i),
]).flat();

const analyticalDataQuestions: QuestionItem[] = Array.from({ length: 10 }, (_, i) => [
  schedule(i),
  ranking(i),
  circularSeating(i),
  logicGrid(i),
  charts(i),
  growthTable(i),
  multiConstraintShift(i),
  pieProportionChart(i),
]).flat();

export const visualExerciseBank: Record<string, QuestionItem[]> = {
  [ALGEBRA_TOPIC]: algebraQuestions,
  [ANALYTICAL_DATA_TOPIC]: analyticalDataQuestions,
  "Analisis Visual": analyticalDataQuestions,
};
