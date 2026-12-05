import { LEARNING_MODULES_META } from "../data/modules";
import type { LearningModuleMeta } from "../types/modules";

interface KeywordCue {
  term: string;
  weight: number;
  exactWord?: boolean;
  numericOnly?: boolean;
}

interface CompiledCue extends KeywordCue {
  regex?: RegExp;
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function compileCues(cues: KeywordCue[]): CompiledCue[] {
  return cues.map((cue) => ({
    ...cue,
    term: cue.term.toLowerCase(),
    regex: cue.exactWord
      ? new RegExp(`(^|[^a-z0-9])${escapeRegex(cue.term.toLowerCase())}([^a-z0-9]|$)`)
      : undefined,
  }));
}

function matchesCue(text: string, cue: CompiledCue): boolean {
  if (!text) return false;
  if (cue.regex) {
    return cue.regex.test(text);
  }
  return text.includes(cue.term);
}

const MODULE_KEYWORD_CUES: Record<string, CompiledCue[]> = {
  "mod-01-operasi-hitung": compileCues([
    { term: "kabataku", weight: 7 },
    { term: "pemdas", weight: 7 },
    { term: "operasi hitung", weight: 6 },
    { term: "hitung cepat", weight: 6 },
    { term: "distributif", weight: 5 },
    { term: "digit satuan", weight: 6 },
    { term: "pemfaktoran", weight: 4 },
    { term: "aritmatika dasar", weight: 5 },
    { term: "aritmatika", weight: 3 },
  ]),
  "mod-02-pecahan-desimal": compileCues([
    { term: "pecahan", weight: 6 },
    { term: "desimal", weight: 6 },
    { term: "kali silang", weight: 6 },
    { term: "pembilang", weight: 5 },
    { term: "penyebut", weight: 5 },
    { term: "pecahan istimewa", weight: 7 },
  ]),
  "mod-03-persentase-diskon": compileCues([
    { term: "persentase", weight: 6 },
    { term: "persen", weight: 5 },
    { term: "diskon", weight: 6 },
    { term: "potongan harga", weight: 6 },
    { term: "untung", weight: 5, exactWord: true, numericOnly: true },
    { term: "rugi", weight: 5, exactWord: true, numericOnly: true },
    { term: "bunga", weight: 5, exactWord: true, numericOnly: true },
    { term: "bruto", weight: 6 },
    { term: "neto", weight: 6 },
    { term: "tara", weight: 5, exactWord: true, numericOnly: true },
    { term: "harga beli", weight: 5 },
    { term: "harga jual", weight: 5 },
    { term: "laba", weight: 4, exactWord: true, numericOnly: true },
    { term: "aritmatika sosial", weight: 6 },
  ]),
  "mod-04-pangkat-akar": compileCues([
    { term: "pangkat", weight: 6, exactWord: true, numericOnly: true },
    { term: "eksponen", weight: 6 },
    { term: "akar", weight: 5, exactWord: true, numericOnly: true },
    { term: "akar kuadrat", weight: 6 },
    { term: "rasionalisasi", weight: 6 },
    { term: "aproksimasi", weight: 5 },
    { term: "kuadrat", weight: 3 },
  ]),
  "mod-05-perbandingan": compileCues([
    { term: "perbandingan senilai", weight: 7 },
    { term: "berbalik nilai", weight: 7 },
    { term: "senilai", weight: 6, numericOnly: true },
    { term: "berbalik", weight: 6, numericOnly: true },
    { term: "skala", weight: 6, numericOnly: true },
    { term: "perbandingan", weight: 4, numericOnly: true },
    { term: "rasio", weight: 5, numericOnly: true },
    { term: "peta", weight: 4, exactWord: true, numericOnly: true },
  ]),
  "mod-06-jarak-kecepatan-waktu": compileCues([
    { term: "berpapasan", weight: 7 },
    { term: "menyusul", weight: 7, numericOnly: true },
    { term: "kecepatan", weight: 6, numericOnly: true },
    { term: "km/jam", weight: 7 },
    { term: "m/detik", weight: 6 },
    { term: "jarak", weight: 5, exactWord: true, numericOnly: true },
    { term: "jkw", weight: 7, exactWord: true },
    { term: "waktu tempuh", weight: 6 },
  ]),
  "mod-07-laju-kerja-pipa": compileCues([
    { term: "laju kerja", weight: 7 },
    { term: "pekerja", weight: 6, numericOnly: true },
    { term: "pipa", weight: 6, exactWord: true },
    { term: "debit", weight: 6 },
    { term: "pengisian", weight: 5, numericOnly: true },
    { term: "pengurasan", weight: 5 },
    { term: "kran", weight: 5, exactWord: true },
    { term: "keran", weight: 5, exactWord: true },
    { term: "kerja bersama", weight: 4, exactWord: true, numericOnly: true },
  ]),
  "mod-08-statistika-rata-rata": compileCues([
    { term: "rata-rata", weight: 6 },
    { term: "median", weight: 6 },
    { term: "modus", weight: 6, numericOnly: true },
    { term: "mean", weight: 5, exactWord: true, numericOnly: true },
    { term: "statistika", weight: 6 },
    { term: "grafik", weight: 5, numericOnly: true },
    { term: "diagram batang", weight: 6 },
    { term: "diagram lingkaran", weight: 6 },
    { term: "tabel", weight: 4, exactWord: true, numericOnly: true },
  ]),
  "mod-09-aljabar-linear": compileCues([
    { term: "aljabar", weight: 6 },
    { term: "spldv", weight: 7 },
    { term: "persamaan", weight: 5, numericOnly: true },
    { term: "pertidaksamaan", weight: 6 },
    { term: "linear", weight: 5 },
    { term: "umur", weight: 5, exactWord: true, numericOnly: true },
    { term: "usia", weight: 4, exactWord: true, numericOnly: true },
    { term: "eliminasi", weight: 4, numericOnly: true },
    { term: "substitusi", weight: 4, numericOnly: true },
  ]),
  "mod-10-deret-pola": compileCues([
    { term: "deret", weight: 6 },
    { term: "fibonacci", weight: 7 },
    { term: "ejoty", weight: 7 },
    { term: "pola", weight: 4, exactWord: true, numericOnly: true },
    { term: "barisan", weight: 5, numericOnly: true },
    { term: "larik", weight: 5, exactWord: true },
    { term: "suku berikutnya", weight: 6 },
  ]),
  "mod-11-perbandingan-xy": compileCues([
    { term: "x vs y", weight: 7 },
    { term: "p vs q", weight: 7 },
    { term: "kecukupan data", weight: 7 },
    { term: "data sufficiency", weight: 7 },
    { term: "perbandingan kuantitatif", weight: 5 },
    { term: "kuantitatif", weight: 2 },
    { term: "zona bilangan", weight: 6 },
  ]),
  "mod-12-peluang-kombinatorika": compileCues([
    { term: "peluang", weight: 6, numericOnly: true },
    { term: "permutasi", weight: 7 },
    { term: "kombinasi", weight: 7, numericOnly: true },
    { term: "kombinatorika", weight: 7 },
    { term: "himpunan", weight: 6, numericOnly: true },
    { term: "probabilitas", weight: 6 },
    { term: "komplemen", weight: 5, numericOnly: true },
    { term: "dadu", weight: 5, exactWord: true },
    { term: "koin", weight: 5, exactWord: true },
  ]),
  "mod-13-silogisme-kuantor": compileCues([
    { term: "silogisme", weight: 7 },
    { term: "kuantor", weight: 7 },
    { term: "kategorik", weight: 6 },
    { term: "premis", weight: 5 },
    { term: "diagram venn", weight: 5 },
    { term: "semua", weight: 2, exactWord: true },
    { term: "sebagian", weight: 2, exactWord: true },
  ]),
  "mod-14-logika-proposisi": compileCues([
    { term: "implikasi", weight: 7 },
    { term: "ponens", weight: 7 },
    { term: "tollens", weight: 7 },
    { term: "kontraposisi", weight: 7 },
    { term: "ingkaran", weight: 6 },
    { term: "de morgan", weight: 7 },
    { term: "ekuivalensi", weight: 6 },
    { term: "konvers", weight: 6 },
    { term: "invers", weight: 5, exactWord: true },
    { term: "jika-maka", weight: 6 },
  ]),
  "mod-15-penalaran-analitis": compileCues([
    { term: "meja bundar", weight: 7 },
    { term: "penalaran analitis", weight: 6 },
    { term: "urutan", weight: 4, exactWord: true },
    { term: "jadwal", weight: 5, exactWord: true },
    { term: "posisi", weight: 4, exactWord: true },
    { term: "peringkat", weight: 4 },
    { term: "berhadapan", weight: 4 },
  ]),
  "mod-16-figural-spasial": compileCues([
    { term: "figural", weight: 6 },
    { term: "kubus", weight: 6 },
    { term: "jaring", weight: 6 },
    { term: "rotasi", weight: 6 },
    { term: "cermin", weight: 6 },
    { term: "refleksi", weight: 5 },
    { term: "spasial", weight: 6 },
    { term: "matriks 3x3", weight: 6 },
    { term: "ketidaksamaan", weight: 4 },
  ]),
  "mod-17-pancasila-nasionalisme": compileCues([
    { term: "pancasila", weight: 7 },
    { term: "bela negara", weight: 7 },
    { term: "nasionalisme", weight: 6 },
    { term: "sila", weight: 5, exactWord: true },
    { term: "chauvinisme", weight: 6 },
    { term: "bhinneka", weight: 5 },
    { term: "wawasan nusantara", weight: 6 },
  ]),
  "mod-18-uud-ketatanegaraan": compileCues([
    { term: "uud", weight: 6, exactWord: true },
    { term: "hierarki", weight: 6 },
    { term: "ketatanegaraan", weight: 6 },
    { term: "konstitusi", weight: 6 },
    { term: "amandemen", weight: 6 },
    { term: "lembaga negara", weight: 6 },
    { term: "uu 12/2011", weight: 7 },
    { term: "mk", weight: 5, exactWord: true },
    { term: "ma", weight: 5, exactWord: true },
    { term: "dpr", weight: 5, exactWord: true },
    { term: "mpr", weight: 5, exactWord: true },
  ]),
  "mod-19-integritas-antikorupsi": compileCues([
    { term: "integritas", weight: 6 },
    { term: "gratifikasi", weight: 7 },
    { term: "kpk", weight: 6, exactWord: true },
    { term: "korupsi", weight: 6 },
    { term: "netralitas", weight: 6 },
    { term: "suap", weight: 5, exactWord: true },
    { term: "tipikor", weight: 7 },
    { term: "benturan kepentingan", weight: 6 },
  ]),
  "mod-20-bahasa-eyd-wacana": compileCues([
    { term: "eyd", weight: 7, exactWord: true },
    { term: "kalimat efektif", weight: 7 },
    { term: "gagasan utama", weight: 7 },
    { term: "kata baku", weight: 6 },
    { term: "baku", weight: 5, exactWord: true },
    { term: "imbuhan", weight: 5 },
    { term: "tanda baca", weight: 5 },
    { term: "paragraf", weight: 4 },
    { term: "bahasa indonesia", weight: 5 },
  ]),
  "mod-21-tkp-pelayanan-jejaring": compileCues([
    { term: "pelayanan publik", weight: 7 },
    { term: "sosial budaya", weight: 7 },
    { term: "jejaring", weight: 6 },
    { term: "profesionalisme", weight: 6 },
    { term: "pelayanan", weight: 4 },
    { term: "kepribadian kerja", weight: 5 },
  ]),
  "mod-22-tkp-tik-antiradikalisme": compileCues([
    { term: "radikalisme", weight: 7 },
    { term: "hoaks", weight: 6 },
    { term: "sara", weight: 6, exactWord: true },
    { term: "spbe", weight: 7, exactWord: true },
    { term: "siber", weight: 6 },
    { term: "pdp", weight: 6, exactWord: true },
    { term: "tte", weight: 6, exactWord: true },
    { term: "intoleransi", weight: 6 },
    { term: "tik", weight: 5, exactWord: true },
    { term: "layanan digital", weight: 6 },
  ]),
  "mod-23-bumn-akhlak": compileCues([
    { term: "akhlak", weight: 7 },
    { term: "amanah", weight: 5, exactWord: true },
    { term: "kompeten", weight: 5, exactWord: true },
    { term: "harmonis", weight: 5, exactWord: true },
    { term: "loyal", weight: 5, exactWord: true },
    { term: "adaptif", weight: 5, exactWord: true },
    { term: "kolaboratif", weight: 5, exactWord: true },
    { term: "bumn", weight: 5, exactWord: true },
    { term: "rbb", weight: 5, exactWord: true },
  ]),
  "mod-24-strategi-cat-pacing": compileCues([
    { term: "passing grade", weight: 7 },
    { term: "pacing", weight: 7 },
    { term: "manajemen waktu", weight: 7 },
    { term: "strategi ujian", weight: 6 },
    { term: "ambang batas", weight: 6 },
    { term: "cat", weight: 5, exactWord: true },
    { term: "skd", weight: 3, exactWord: true },
    { term: "waktu", weight: 2, exactWord: true },
  ]),
  "mod-25-skd-twk-nasionalisme": compileCues([
    { term: "bedah paket 1", weight: 8 },
    { term: "piagam jakarta", weight: 9 },
    { term: "wawasan nusantara", weight: 8 },
    { term: "fungsi sosial hak milik", weight: 9 },
    { term: "rekonsiliasi pasca", weight: 9 },
    { term: "nasionalisme inklusif", weight: 8 },
    { term: "pancasila", weight: 2 },
  ]),
  "mod-26-skd-twk-integritas": compileCues([
    { term: "whistleblowing", weight: 9 },
    { term: "wbs", weight: 8, exactWord: true },
    { term: "pasal 12b", weight: 8 },
    { term: "pasal 9", weight: 8 },
    { term: "kesederhanaan", weight: 8 },
    { term: "sppd", weight: 8, exactWord: true },
    { term: "gratifikasi", weight: 2 },
  ]),
  "mod-27-skd-twk-konsensus": compileCues([
    { term: "bank sentral", weight: 9 },
    { term: "regulatory impact", weight: 9 },
    { term: "pemakzulan", weight: 9 },
    { term: "perjanjian internasional", weight: 9 },
    { term: "bikameral lunak", weight: 9 },
    { term: "dpd", weight: 7, exactWord: true },
    { term: "interoperabilitas", weight: 8 },
  ]),
  "mod-28-skd-twk-belanegara": compileCues([
    { term: "kedaulatan rupiah", weight: 9 },
    { term: "dekrit", weight: 8, exactWord: true },
    { term: "konstituante", weight: 9 },
    { term: "hamengkubuwono", weight: 9 },
    { term: "ketahanan sosial budaya", weight: 8 },
    { term: "bela negara", weight: 2 },
  ]),
  "mod-29-skd-twk-bahasa": compileCues([
    { term: "kalimat sumbang", weight: 9 },
    { term: "kepaduan", weight: 8 },
    { term: "anaforis", weight: 9 },
    { term: "keparalelan", weight: 9 },
    { term: "kesejajaran", weight: 8 },
    { term: "nama jenis", weight: 8 },
    { term: "eyd", weight: 2 },
  ]),
  "mod-30-skd-tiu-silogisme": compileCues([
    { term: "hanya jika", weight: 9 },
    { term: "de morgan", weight: 9 },
    { term: "raperda", weight: 9 },
    { term: "tugas belajar", weight: 8 },
    { term: "3 premis", weight: 8 },
    { term: "silogisme", weight: 4 },
  ]),
  "mod-31-skd-tiu-induktif-argumen": compileCues([
    { term: "memperkuat argumen", weight: 10 },
    { term: "memperlemah argumen", weight: 10 },
    { term: "penalaran induktif", weight: 9 },
    { term: "puskesmas kepulauan", weight: 9 },
    { term: "banjir bandang", weight: 8 },
    { term: "fifo", weight: 8, exactWord: true },
    { term: "lifo", weight: 8, exactWord: true },
    { term: "induktif", weight: 4 },
  ]),
  "mod-32-skd-tiu-analitis-urutan-jadwal": compileCues([
    { term: "dermaga", weight: 9, exactWord: true },
    { term: "jadwal kereta", weight: 9 },
    { term: "rute", weight: 7, exactWord: true },
    { term: "peringkat", weight: 7 },
    { term: "urutan", weight: 4 },
    { term: "jadwal", weight: 4 },
  ]),
  "mod-33-skd-tiu-analitis-bundar-kategori": compileCues([
    { term: "meja bundar", weight: 9 },
    { term: "distribusi kategori", weight: 9 },
    { term: "dokter spesialis", weight: 8 },
    { term: "delegasi", weight: 7 },
    { term: "kategori", weight: 3 },
  ]),
  "mod-34-skd-tiu-berhitung-setara": compileCues([
    { term: "perkalian setara", weight: 10, numericOnly: true },
    { term: "pembagian setara", weight: 10, numericOnly: true },
    { term: "selisih kuadrat", weight: 9, numericOnly: true },
    { term: "operasi setara", weight: 9, numericOnly: true },
    { term: "berhitung", weight: 3, numericOnly: true },
  ]),
  "mod-35-skd-tiu-deret-angka": compileCues([
    { term: "deret 3 larik", weight: 9, numericOnly: true },
    { term: "deret pecahan", weight: 9, numericOnly: true },
    { term: "fibonacci", weight: 8, numericOnly: true },
    { term: "deret angka", weight: 4, numericOnly: true },
  ]),
  "mod-36-skd-tiu-matriks-tabel-angka": compileCues([
    { term: "matriks angka 3x3", weight: 9, numericOnly: true },
    { term: "pola bilangan tabel", weight: 10, numericOnly: true },
    { term: "matriks deret", weight: 9, numericOnly: true },
    { term: "pola kolom", weight: 8, numericOnly: true },
  ]),
  "mod-37-skd-tiu-perbandingan-kuantitatif": compileCues([
    { term: "3 variabel", weight: 9, numericOnly: true },
    { term: "tiga variabel", weight: 9, numericOnly: true },
    { term: "akar sejenis", weight: 8, numericOnly: true },
    { term: "parameter bebas", weight: 8, numericOnly: true },
    { term: "x vs y", weight: 5, numericOnly: true },
  ]),
  "mod-38-skd-tiu-kecukupan-data": compileCues([
    { term: "kecukupan data", weight: 10, numericOnly: true },
    { term: "data sufficiency", weight: 9, numericOnly: true },
    { term: "pernyataan (1) dan (2)", weight: 9, numericOnly: true },
    { term: "pernyataan (1) saja", weight: 9, numericOnly: true },
  ]),
  "mod-39-skd-tiu-soal-cerita-tabel-optimal": compileCues([
    { term: "tabel pernyataan", weight: 10, numericOnly: true },
    { term: "kombinasi optimal", weight: 10, numericOnly: true },
    { term: "tarif progresif", weight: 9, numericOnly: true },
    { term: "kanstin", weight: 9 },
    { term: "ongkir", weight: 8, numericOnly: true },
    { term: "aljabar", weight: 2, numericOnly: true },
  ]),
  "mod-40-skd-tiu-figural-matriks": compileCues([
    { term: "latin square", weight: 9 },
    { term: "penalaran matriks 3x3", weight: 9 },
    { term: "operasi xor", weight: 9 },
    { term: "xor", weight: 8, exactWord: true },
    { term: "figural matriks", weight: 8 },
  ]),
  "mod-41-skd-tiu-figural-serial": compileCues([
    { term: "8-sektor", weight: 9 },
    { term: "2-larik", weight: 9 },
    { term: "lintasan", weight: 8 },
    { term: "figural serial", weight: 9 },
    { term: "figural spasial", weight: 3 },
  ]),
  "mod-42-skd-tiu-figural-analogi": compileCues([
    { term: "figural analogi", weight: 9 },
    { term: "kuadran", weight: 8 },
    { term: "duplikasi elemen", weight: 8 },
    { term: "inversi warna", weight: 8 },
  ]),
  "mod-37-skd-tkp-pelayanan": compileCues([
    { term: "tkp 2026 - pelayanan publik", weight: 9 },
    { term: "sidik jari lansia", weight: 9 },
    { term: "pekerja shift", weight: 8 },
    { term: "nomor terlewat", weight: 8 },
    { term: "pelayanan publik", weight: 2 },
  ]),
  "mod-38-skd-tkp-jejaring": compileCues([
    { term: "tkp 2026 - jejaring kerja", weight: 9 },
    { term: "jejaring kerja", weight: 8 },
    { term: "kalibrasi standar", weight: 8 },
    { term: "lintas dinas", weight: 8 },
    { term: "jejaring", weight: 2 },
  ]),
  "mod-39-skd-tkp-sosbud": compileCues([
    { term: "tkp 2026 - sosial budaya", weight: 9 },
    { term: "lahan adat", weight: 9 },
    { term: "zona sakral", weight: 9 },
    { term: "tetua adat", weight: 8 },
    { term: "sosial budaya", weight: 2 },
  ]),
  "mod-40-skd-tkp-profesionalisme": compileCues([
    { term: "tkp 2026 - profesionalisme", weight: 9 },
    { term: "intervensi senior", weight: 9 },
    { term: "sisa dana dinas", weight: 9 },
    { term: "perkiraan harga", weight: 8 },
    { term: "profesionalisme", weight: 2 },
  ]),
  "mod-41-skd-tkp-tik": compileCues([
    { term: "tkp 2026 - adaptasi tik", weight: 9 },
    { term: "jejak audit", weight: 9 },
    { term: "ai generatif", weight: 9 },
    { term: "csirt", weight: 8, exactWord: true },
    { term: "uu pdp", weight: 2 },
  ]),
  "mod-42-skd-tkp-antiradikalisme": compileCues([
    { term: "tkp 2026 - anti-radikalisme", weight: 9 },
    { term: "moderasi ruang digital", weight: 9 },
    { term: "pembinaan berjenjang", weight: 9 },
    { term: "tabayyun", weight: 8 },
    { term: "radikalisme", weight: 2 },
  ]),
};

interface TopicAliasRule {
  match: string;
  exactWord?: boolean;
  moduleIds: string[];
  weight: number;
}

const TOPIC_ALIAS_RULES: Array<TopicAliasRule & { regex?: RegExp }> = [
  {
    match: "analisis visual",
    moduleIds: ["mod-08-statistika-rata-rata", "mod-15-penalaran-analitis"],
    weight: 4,
  },
  {
    match: "penalaran analitis & data",
    moduleIds: ["mod-15-penalaran-analitis", "mod-08-statistika-rata-rata"],
    weight: 3,
  },
  {
    match: "tkp tik & layanan digital",
    moduleIds: ["mod-22-tkp-tik-antiradikalisme"],
    weight: 5,
  },
  {
    match: "behavioral competencies",
    moduleIds: ["mod-21-tkp-pelayanan-jejaring"],
    weight: 4,
  },
  {
    match: "situational judgement",
    moduleIds: ["mod-21-tkp-pelayanan-jejaring", "mod-22-tkp-tik-antiradikalisme"],
    weight: 3,
  },
  {
    match: "abstract reasoning",
    moduleIds: ["mod-16-figural-spasial"],
    weight: 4,
  },
  {
    match: "numerical matrix",
    moduleIds: ["mod-10-deret-pola", "mod-16-figural-spasial"],
    weight: 4,
  },
  {
    match: "indonesian history",
    moduleIds: ["mod-17-pancasila-nasionalisme"],
    weight: 4,
  },
  {
    match: "tbs penalaran kuantitatif",
    moduleIds: ["mod-11-perbandingan-xy", "mod-09-aljabar-linear"],
    weight: 4,
  },
  {
    match: "tbs pemecahan masalah",
    moduleIds: ["mod-08-statistika-rata-rata", "mod-15-penalaran-analitis"],
    weight: 4,
  },
  {
    match: "tbs penalaran verbal",
    moduleIds: ["mod-13-silogisme-kuantor", "mod-20-bahasa-eyd-wacana"],
    weight: 4,
  },
  {
    match: "verbal reasoning",
    moduleIds: ["mod-13-silogisme-kuantor", "mod-20-bahasa-eyd-wacana"],
    weight: 3,
  },
  {
    match: "problem solving",
    moduleIds: ["mod-15-penalaran-analitis", "mod-08-statistika-rata-rata"],
    weight: 3,
  },
  {
    match: "tiu numerik",
    moduleIds: ["mod-01-operasi-hitung", "mod-02-pecahan-desimal"],
    weight: 2,
  },
  {
    match: "tiu verbal",
    moduleIds: ["mod-13-silogisme-kuantor", "mod-15-penalaran-analitis"],
    weight: 2,
  },
  {
    match: "tiu figural",
    moduleIds: ["mod-16-figural-spasial"],
    weight: 4,
  },
  {
    match: "twk",
    exactWord: true,
    moduleIds: ["mod-17-pancasila-nasionalisme", "mod-18-uud-ketatanegaraan"],
    weight: 2,
  },
  {
    match: "tkp",
    exactWord: true,
    moduleIds: ["mod-21-tkp-pelayanan-jejaring", "mod-22-tkp-tik-antiradikalisme"],
    weight: 2,
  },
].map((rule) => ({
  ...rule,
  regex: rule.exactWord
    ? new RegExp(`(^|[^a-z0-9])${escapeRegex(rule.match)}([^a-z0-9]|$)`)
    : undefined,
}));

function isNumericTopic(cleanTopic: string): boolean {
  if (!cleanTopic) return false;
  return (
    cleanTopic.includes("quant") ||
    cleanTopic.includes("kuantitatif") ||
    cleanTopic.includes("numer") ||
    cleanTopic.includes("aljabar") ||
    cleanTopic.includes("analitis") ||
    cleanTopic.includes("visual") ||
    cleanTopic.includes("statist") ||
    cleanTopic.includes("pemecahan masalah") ||
    cleanTopic.includes("matemat") ||
    cleanTopic.includes("perbandingan") ||
    cleanTopic.includes("peluang") ||
    cleanTopic.includes("kombinatorika") ||
    cleanTopic.includes("deret") ||
    cleanTopic.includes("matriks") ||
    /\bmod-0[1-9]\b|\bmod-1[0-2]\b|\bmod-3[4-9]\b/.test(cleanTopic)
  );
}

export function findRecommendedModulesForTopic(
  topicOrCategory: string,
  questionText?: string,
  maxResults = 2,
): LearningModuleMeta[] {
  if (maxResults <= 0) return [];

  const cleanTopic = (topicOrCategory ?? "").trim().toLowerCase();
  const cleanQuestion = (questionText ?? "").trim().toLowerCase();
  const haystack = [cleanTopic, cleanQuestion].filter(Boolean).join(" ");
  if (!haystack) return [];
  const numericTopic = isNumericTopic(cleanTopic);

  // Detect explicit module number reference such as "Modul 06: ..." or "mod-06-..."
  const directNumberMatch = cleanTopic.match(/\bmod(?:ul)?[\s-]*0?(\d{1,2})\b/);
  const directModuleNumber = directNumberMatch ? Number(directNumberMatch[1]) : null;

  const aliasBoost = new Map<string, number>();
  for (const rule of TOPIC_ALIAS_RULES) {
    const matched = rule.regex ? rule.regex.test(cleanTopic) : cleanTopic.includes(rule.match);
    if (!matched) continue;
    for (const modId of rule.moduleIds) {
      aliasBoost.set(modId, (aliasBoost.get(modId) ?? 0) + rule.weight);
    }
  }

  const scored: Array<{
    meta: LearningModuleMeta;
    score: number;
    keywordScore: number;
  }> = [];

  for (const meta of LEARNING_MODULES_META) {
    let score = 0;
    let keywordScore = 0;

    if (cleanTopic === meta.id.toLowerCase() || directModuleNumber === meta.moduleNumber) {
      score += 20;
      keywordScore += 20;
    }

    const cues = MODULE_KEYWORD_CUES[meta.id] ?? [];
    for (const cue of cues) {
      if (cue.numericOnly && !numericTopic) continue;
      if (matchesCue(haystack, cue)) {
        const topicBonus = matchesCue(cleanTopic, cue) ? 1 : 0;
        const pts = cue.weight + topicBonus;
        score += pts;
        keywordScore += pts;
      }
    }

    const linkedLower = meta.linkedExerciseType.toLowerCase();
    if (cleanTopic && (cleanTopic === linkedLower || cleanTopic.includes(linkedLower))) {
      score += 3;
    }

    const aliasPts = aliasBoost.get(meta.id) ?? 0;
    if (aliasPts > 0) {
      score += aliasPts;
    }

    if (score > 0) {
      scored.push({ meta, score, keywordScore });
    }
  }

  if (scored.length === 0) return [];

  scored.sort(
    (a, b) =>
      b.score - a.score ||
      b.keywordScore - a.keywordScore ||
      a.meta.moduleNumber - b.meta.moduleNumber,
  );

  return scored.slice(0, maxResults).map((item) => item.meta);
}

export function findPrimaryModuleForMistake(
  category: string,
  questionText?: string,
): LearningModuleMeta | null {
  return findRecommendedModulesForTopic(category, questionText, 1)[0] ?? null;
}
