import type { QuestionItem } from "../../types";

/**
 * Ekspansi Bank Soal TIU Perbandingan Kuantitatif (X vs Y) & Aritmatika Terapan (50 soal: cpns26_tiu_qk_26..75).
 * 100% dibuktikan secara matematis melalui TIU_QUANT_EXPANSION_TRUTH_CHECKS pada Vitest.
 */
export const TIU_QUANTITATIVE_COMPARE_EXPANSION: QuestionItem[] = [
  {
    id: "cpns26_tiu_qk_26",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Pecahan Istimewa",
    question:
      "Diketahui X = 62,5% dari 480 dan Y = 7/9 dari 360. Manakah hubungan yang tepat antara kuantitas X dan Y?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X = 2Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "a",
    discussion:
      "1. Pecahan istimewa 62,5% = 5/8. Maka X = (5/8) x 480 = 5 x 60 = 300.\n2. Hitung Y = (7/9) x 360 = 7 x 40 = 280.\n3. Karena 300 > 280, hubungan yang tepat adalah X > Y (A).",
  },
  {
    id: "cpns26_tiu_qk_27",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Pecahan Istimewa",
    question:
      "Jika X = 87,5% dari 320 dan Y = 5/6 dari 360, manakah hubungan yang benar antara X dan Y?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "2X = Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "b",
    discussion:
      "1. Ubah 87,5% = 7/8. Maka X = (7/8) x 320 = 7 x 40 = 280.\n2. Hitung Y = (5/6) x 360 = 5 x 60 = 300.\n3. Karena 280 < 300, maka X < Y (B).",
  },
  {
    id: "cpns26_tiu_qk_28",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Desimal & Persentase",
    question:
      "Diketahui X = 12,5% dari 720 dan Y = 15% dari 600. Manakah hubungan yang tepat antara X dan Y?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X = 2Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "c",
    discussion:
      "1. 12,5% = 1/8, sehingga X = (1/8) x 720 = 90.\n2. Y = (15/100) x 600 = 15 x 6 = 90.\n3. Karena X = 90 dan Y = 90, maka X = Y (C).",
  },
  {
    id: "cpns26_tiu_qk_29",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Relasi Linear X dan Y",
    question:
      "Diketahui X = 4/5 dari 225 dan Y = 3/4 dari 160. Manakah persamaan yang tepat menggambarkan hubungan X dan Y?",
    options: [
      { id: "a", text: "X = Y" },
      { id: "b", text: "X = 2Y" },
      { id: "c", text: "3X = 2Y" },
      { id: "d", text: "2X = 3Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "d",
    discussion:
      "1. X = (4/5) x 225 = 4 x 45 = 180.\n2. Y = (3/4) x 160 = 3 x 40 = 120.\n3. Uji rasio: 2X = 2(180) = 360 dan 3Y = 3(120) = 360, sehingga 2X = 3Y (D).",
  },
  {
    id: "cpns26_tiu_qk_30",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Jebakan Nilai Mutlak",
    question:
      "Diketahui |a - 3| = 5 dan b = 4. Jika X = a + b dan Y = 6, manakah hubungan yang tepat antara X dan Y?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X = 2Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "e",
    discussion:
      "1. Persamaan |a - 3| = 5 memiliki dua solusi: a - 3 = 5 (a = 8) atau a - 3 = -5 (a = -2).\n2. Jika a = 8, maka X = 8 + 4 = 12 (X > Y). Namun jika a = -2, maka X = -2 + 4 = 2 (X < Y).\n3. Karena ada dua kemungkinan hubungan berlawanan, hubungan X dan Y tidak dapat ditentukan (E).",
  },
  {
    id: "cpns26_tiu_qk_31",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Diskon & PPN",
    question:
      "Sebuah laptop berharga awal Rp10.000.000. X adalah harga akhir jika diberi diskon 10% lalu dikenai PPN 10% dari harga terdiskon. Y adalah harga awal Rp10.000.000. Hubungan X dan Y adalah:",
    options: [
      { id: "a", text: "X < Y" },
      { id: "b", text: "X > Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X + Y = Rp19.000.000" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "a",
    discussion:
      "1. Setelah diskon 10%, harga menjadi 0,90 x Rp10.000.000 = Rp9.000.000.\n2. Setelah PPN 10%, X = 1,10 x Rp9.000.000 = Rp9.900.000 (faktor efektif 0,9 x 1,1 = 0,99).\n3. Karena Rp9.900.000 < Rp10.000.000, maka X < Y (A).",
  },
  {
    id: "cpns26_tiu_qk_32",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Pangkat & Eksponen",
    question:
      "Diketahui X = 3^6 dan Y = 9^3 + 7. Manakah hubungan yang tepat antara X dan Y?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "2X = Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "b",
    discussion:
      "1. Samakan basis: 9^3 = (3^2)^3 = 3^6 = 729.\n2. Maka X = 729 sedangkan Y = 729 + 7 = 736.\n3. Karena 729 < 736, maka X < Y (B).",
  },
  {
    id: "cpns26_tiu_qk_33",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Selisih Kuadrat Aljabar",
    question:
      "Diketahui X = 53^2 - 47^2 dan Y = 600. Manakah hubungan yang tepat antara X dan Y?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X = 2Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "c",
    discussion:
      "1. Gunakan identitas selisih kuadrat a^2 - b^2 = (a + b)(a - b).\n2. X = (53 + 47)(53 - 47) = 100 x 6 = 600.\n3. Karena X = 600 dan Y = 600, maka X = Y (C).",
  },
  {
    id: "cpns26_tiu_qk_34",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Geometri Kubus & Balok",
    question:
      "X adalah volume kubus dengan panjang rusuk 6 cm. Y adalah volume balok berukuran 9 cm x 6 cm x 4 cm. Hubungan antara X dan Y adalah:",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = 2Y" },
      { id: "d", text: "X = Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "d",
    discussion:
      "1. Volume kubus X = 6^3 = 216 cm^3.\n2. Volume balok Y = 9 x 6 x 4 = 216 cm^3.\n3. Karena X = 216 dan Y = 216, maka X = Y (D).",
  },
  {
    id: "cpns26_tiu_qk_35",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Jebakan Domain Bilangan",
    question:
      "Diketahui m dan n adalah bilangan real dengan m > n. Jika X = m^2 dan Y = n^2, manakah pernyataan yang pasti benar?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X >= Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "e",
    discussion:
      "1. Uji kasus 1 (bilangan positif): m = 4, n = 2 -> X = 16, Y = 4 (X > Y).\n2. Uji kasus 2 (bilangan negatif): m = -1, n = -5 (memenuhi -1 > -5) -> X = 1, Y = 25 (X < Y).\n3. Karena bisa X > Y maupun X < Y (bahkan X = Y saat m = 2, n = -2), hubungan tidak dapat ditentukan (E).",
  },
  {
    id: "cpns26_tiu_qk_36",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Geometri Lingkaran & Persegi",
    question:
      "Diketahui X adalah luas lingkaran berjari-jari 14 cm (gunakan pi = 22/7) dan Y adalah luas persegi bersisi 24 cm. Hubungan X dan Y adalah:",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X - Y = 100" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "a",
    discussion:
      "1. Luas lingkaran X = (22/7) x 14 x 14 = 22 x 2 x 14 = 616 cm^2.\n2. Luas persegi Y = 24 x 24 = 576 cm^2.\n3. Karena 616 > 576, maka X > Y (A).",
  },
  {
    id: "cpns26_tiu_qk_37",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Statistika Rata-Rata & Median",
    question:
      "Data nilai kuis lima peserta adalah 72, 78, 80, 84, dan 96. X adalah median data tersebut dan Y adalah rata-rata (mean) data tersebut. Hubungan X dan Y adalah:",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X + Y = 160" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "b",
    discussion:
      "1. Data sudah terurut: 72, 78, 80, 84, 96. Nilai tengah (median) X = 80.\n2. Rata-rata Y = (72 + 78 + 80 + 84 + 96) / 5 = 410 / 5 = 82.\n3. Karena 80 < 82, maka X < Y (B).",
  },
  {
    id: "cpns26_tiu_qk_38",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Sistem Persamaan Linear",
    question:
      "Diketahui 2p + 3q = 29 dan p - q = 2. Jika X = p + q dan Y = 12, manakah hubungan yang tepat?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "2X = Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "c",
    discussion:
      "1. Dari p - q = 2 diperoleh p = q + 2. Substitusi ke 2p + 3q = 29: 2(q + 2) + 3q = 29 -> 5q + 4 = 29 -> 5q = 25 -> q = 5.\n2. Maka p = 5 + 2 = 7, sehingga X = p + q = 7 + 5 = 12.\n3. Karena X = 12 dan Y = 12, maka X = Y (C).",
  },
  {
    id: "cpns26_tiu_qk_39",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Akar Kuadrat & Penjumlahan",
    question:
      "Diketahui X = akar(64) + akar(36) dan Y = akar(64 + 36). Hubungan yang benar antara X dan Y adalah:",
    options: [
      { id: "a", text: "X < Y" },
      { id: "b", text: "X = Y" },
      { id: "c", text: "X = 2Y" },
      { id: "d", text: "X > Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "d",
    discussion:
      "1. X = akar(64) + akar(36) = 8 + 6 = 14.\n2. Y = akar(64 + 36) = akar(100) = 10.\n3. Ingat sifat akar: untuk a, b > 0 selalu berlaku akar(a) + akar(b) > akar(a + b). Karena 14 > 10, maka X > Y (D).",
  },
  {
    id: "cpns26_tiu_qk_40",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Jebakan Pembagian Pecahan",
    question:
      "Diketahui k adalah bilangan positif tak nol (k > 0). Jika X = 10 / k dan Y = 10 x k, manakah pernyataan yang pasti benar?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X = 10Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "e",
    discussion:
      "1. Jika k = 2, maka X = 10/2 = 5 dan Y = 10 x 2 = 20 (X < Y).\n2. Jika k = 0,5 (tetap memenuhi k > 0), maka X = 10/0,5 = 20 dan Y = 10 x 0,5 = 5 (X > Y).\n3. Jika k = 1, maka X = Y = 10. Jadi hubungan X dan Y tidak dapat ditentukan (E).",
  },
  {
    id: "cpns26_tiu_qk_41",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Bunga Tunggal Tabungan",
    question:
      "Modal Rp12.000.000 disimpan dengan bunga tunggal 6% per tahun selama 10 bulan. X adalah besar bunga yang diterima (Rp) dan Y = Rp550.000. Hubungan X dan Y adalah:",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X = 2Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "a",
    discussion:
      "1. Bunga X = Rp12.000.000 x 6% x (10/12) = Rp720.000 x (5/6) = Rp600.000.\n2. Bandingkan dengan Y = Rp550.000.\n3. Karena Rp600.000 > Rp550.000, maka X > Y (A).",
  },
  {
    id: "cpns26_tiu_qk_42",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Geometri Segitiga Siku-Siku",
    question:
      "Sebuah segitiga siku-siku memiliki panjang alas 12 cm dan sisi miring 13 cm. X adalah luas segitiga tersebut (cm^2) dan Y = 35 cm^2. Hubungan X dan Y adalah:",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X = 2Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "b",
    discussion:
      "1. Dengan teorema Pythagoras (tripel 5-12-13), tinggi segitiga = akar(13^2 - 12^2) = akar(169 - 144) = akar(25) = 5 cm.\n2. Luas segitiga X = (1/2) x 12 x 5 = 30 cm^2.\n3. Karena 30 < 35, maka X < Y (B).",
  },
  {
    id: "cpns26_tiu_qk_43",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Perbandingan Waktu Tempuh",
    question:
      "Jarak dua pelabuhan adalah 180 km. X adalah waktu tempuh kapal (jam) jika melaju 45 km/jam. Y adalah waktu tempuh kapal lain (jam) yang menempuh 240 km dengan kecepatan 60 km/jam. Hubungan X dan Y adalah:",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "3X = 4Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "c",
    discussion:
      "1. X = 180 / 45 = 4 jam.\n2. Y = 240 / 60 = 4 jam.\n3. Karena X = 4 jam dan Y = 4 jam, maka X = Y (C).",
  },
  {
    id: "cpns26_tiu_qk_44",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Rasio Berbalik Nilai",
    question:
      "Persediaan logistik di posko cukup untuk 18 relawan selama 12 hari. X adalah lama hari persediaan itu cukup jika jumlah relawan bertambah menjadi 24 orang. Jika Y = 9 hari, hubungan X dan Y adalah:",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = 2Y" },
      { id: "d", text: "X = Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "d",
    discussion:
      "1. Perbandingan berbalik nilai: 18 x 12 = 24 x X -> 216 = 24X -> X = 9 hari.\n2. Diketahui Y = 9 hari.\n3. Karena X = 9 dan Y = 9, maka X = Y (D).",
  },
  {
    id: "cpns26_tiu_qk_45",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Keliling & Luas Persegi Panjang",
    question:
      "Diketahui dua persegi panjang A dan B sama-sama memiliki keliling 36 cm, tetapi ukuran panjang dan lebarnya tidak disebutkan secara spesifik. X adalah luas persegi panjang A dan Y adalah luas persegi panjang B. Hubungan X dan Y adalah:",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X + Y = 162" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "e",
    discussion:
      "1. Keliling 36 cm berarti p + l = 18 cm. Banyak pasangan (p, l) yang mungkin: misalnya 10 x 8 (luas 80), 12 x 6 (luas 72), atau 14 x 4 (luas 56).\n2. Karena ukuran masing-masing A dan B tidak ditentukan, luas A bisa lebih besar, lebih kecil, atau sama dengan luas B.\n3. Hubungan X dan Y tidak dapat ditentukan (E).",
  },

  // =========================================================================
  // PRODUKTIVITAS, PEKERJAAN BERSAMA, PIPA & PROYEK TERHENTI (46..60)
  // =========================================================================
  {
    id: "cpns26_tiu_qk_46",
    type: "TIU Perbandingan Kuantitatif",
    category: "Produktivitas - Pekerjaan Bersama 2 Mesin",
    question:
      "Mesin cetak A mampu menyelesaikan suatu batch dokumen dalam 10 jam, sedangkan mesin cetak B menyelesaikan batch yang sama dalam 15 jam. Jika kedua mesin bekerja bersama-sama, waktu yang dibutuhkan untuk menuntaskan satu batch adalah:",
    options: [
      { id: "a", text: "6 jam" },
      { id: "b", text: "5 jam" },
      { id: "c", text: "7,5 jam" },
      { id: "d", text: "8 jam" },
      { id: "e", text: "12,5 jam" },
    ],
    correct: "a",
    discussion:
      "1. Laju mesin A = 1/10 batch/jam dan laju mesin B = 1/15 batch/jam.\n2. Laju gabungan = 1/10 + 1/15 = 3/30 + 2/30 = 5/30 = 1/6 batch/jam.\n3. Waktu bersama = 1 / (1/6) = 6 jam (A).",
  },
  {
    id: "cpns26_tiu_qk_47",
    type: "TIU Perbandingan Kuantitatif",
    category: "Produktivitas - Pekerjaan Bersama 3 Petugas",
    question:
      "Arif, Budi, dan Citra masing-masing dapat menuntaskan input arsip secara mandiri dalam 6 jam, 12 jam, dan 4 jam. Jika ketiganya bekerja serentak dengan kecepatan konstan, seluruh arsip selesai dalam:",
    options: [
      { id: "a", text: "1,5 jam" },
      { id: "b", text: "2 jam" },
      { id: "c", text: "2,5 jam" },
      { id: "d", text: "3 jam" },
      { id: "e", text: "4 jam" },
    ],
    correct: "b",
    discussion:
      "1. Laju gabungan = 1/6 + 1/12 + 1/4 = 2/12 + 1/12 + 3/12 = 6/12 = 1/2 pekerjaan/jam.\n2. Maka waktu yang dibutuhkan = 1 / (1/2) = 2 jam (B).",
  },
  {
    id: "cpns26_tiu_qk_48",
    type: "TIU Perbandingan Kuantitatif",
    category: "Produktivitas - Proyek Terhenti & Tambah Pekerja",
    question:
      "Sebuah proyek perbaikan jalan direncanakan selesai dalam 40 hari oleh 15 pekerja. Setelah dikerjakan 10 hari, proyek terhenti 5 hari karena cuaca ekstrem. Agar selesai tepat waktu sesuai rencana awal, jumlah pekerja tambahan yang dibutuhkan adalah:",
    options: [
      { id: "a", text: "2 orang" },
      { id: "b", text: "4 orang" },
      { id: "c", text: "3 orang" },
      { id: "d", text: "5 orang" },
      { id: "e", text: "6 orang" },
    ],
    correct: "c",
    discussion:
      "1. Sisa beban kerja setelah 10 hari = 15 pekerja x (40 - 10) hari = 15 x 30 = 450 orang-hari.\n2. Sisa waktu efektif = 40 - 10 - 5 = 25 hari.\n3. Pekerja yang dibutuhkan = 450 / 25 = 18 orang. Tambahan pekerja = 18 - 15 = 3 orang (C).",
  },
  {
    id: "cpns26_tiu_qk_49",
    type: "TIU Perbandingan Kuantitatif",
    category: "Produktivitas - Proyek Terhenti Skala Besar",
    question:
      "Renovasi gedung kantor ditargetkan selesai dalam 24 hari oleh 18 pekerja. Setelah bekerja 8 hari, pekerjaan libur selama 4 hari. Berapa total pekerja yang harus bekerja pada sisa hari agar selesai tepat waktu?",
    options: [
      { id: "a", text: "20 orang" },
      { id: "b", text: "21 orang" },
      { id: "c", text: "22 orang" },
      { id: "d", text: "24 orang" },
      { id: "e", text: "27 orang" },
    ],
    correct: "d",
    discussion:
      "1. Sisa beban kerja = 18 x (24 - 8) = 18 x 16 = 288 orang-hari.\n2. Sisa hari kerja = 24 - 8 - 4 = 12 hari.\n3. Total pekerja dibutuhkan = 288 / 12 = 24 orang (D).",
  },
  {
    id: "cpns26_tiu_qk_50",
    type: "TIU Perbandingan Kuantitatif",
    category: "Produktivitas - Tiga Variabel (Pekerja, Hari, Output)",
    question:
      "Sebanyak 8 operator mampu memverifikasi 240 berkas dalam 3 hari. Dengan laju kerja yang sama, berapa berkas yang dapat diverifikasi oleh 12 operator dalam 5 hari?",
    options: [
      { id: "a", text: "450 berkas" },
      { id: "b", text: "500 berkas" },
      { id: "c", text: "540 berkas" },
      { id: "d", text: "720 berkas" },
      { id: "e", text: "600 berkas" },
    ],
    correct: "e",
    discussion:
      "1. Laju per operator per hari = 240 / (8 x 3) = 240 / 24 = 10 berkas/operator/hari.\n2. Untuk 12 operator selama 5 hari: output = 12 x 5 x 10 = 600 berkas (E).",
  },
  {
    id: "cpns26_tiu_qk_51",
    type: "TIU Perbandingan Kuantitatif",
    category: "Produktivitas - Pipa Pengisian & Pengurasan",
    question:
      "Pipa A dapat mengisi penuh sebuah tangki air dalam 6 jam, sedangkan pipa pembuangan B dapat mengosongkan tangki penuh dalam 10 jam. Jika tangki kosong dan kedua pipa dibuka bersamaan, tangki akan penuh dalam:",
    options: [
      { id: "a", text: "15 jam" },
      { id: "b", text: "12 jam" },
      { id: "c", text: "16 jam" },
      { id: "d", text: "18 jam" },
      { id: "e", text: "20 jam" },
    ],
    correct: "a",
    discussion:
      "1. Laju bersih = 1/6 - 1/10 = 5/30 - 3/30 = 2/30 = 1/15 tangki/jam.\n2. Waktu hingga penuh = 1 / (1/15) = 15 jam (A).",
  },
  {
    id: "cpns26_tiu_qk_52",
    type: "TIU Perbandingan Kuantitatif",
    category: "Produktivitas - Bekerja Bergantian (Staggered Work)",
    question:
      "Dina dapat menyelesaikan laporan audit dalam 12 hari, sedangkan Eko dalam 18 hari. Dina bekerja sendirian selama 4 hari, lalu sisa pekerjaan dituntaskan oleh Eko sendirian. Lama hari Eko menyelesaikan sisanya adalah:",
    options: [
      { id: "a", text: "10 hari" },
      { id: "b", text: "12 hari" },
      { id: "c", text: "14 hari" },
      { id: "d", text: "15 hari" },
      { id: "e", text: "9 hari" },
    ],
    correct: "b",
    discussion:
      "1. Bagian yang dikerjakan Dina dalam 4 hari = 4/12 = 1/3 pekerjaan.\n2. Sisa pekerjaan = 1 - 1/3 = 2/3 pekerjaan.\n3. Waktu Eko menyelesaikan 2/3 pekerjaan = (2/3) x 18 = 12 hari (B).",
  },
  {
    id: "cpns26_tiu_qk_53",
    type: "TIU Perbandingan Kuantitatif",
    category: "Produktivitas - Konversi Skala Peta & Luas",
    question:
      "Sebuah lahan berbentuk persegi panjang digambar pada peta berskala 1 : 20.000 dengan ukuran panjang 5 cm dan lebar 4 cm. Luas lahan sebenarnya dalam satuan hektare (1 ha = 10.000 m^2) adalah:",
    options: [
      { id: "a", text: "40 ha" },
      { id: "b", text: "60 ha" },
      { id: "c", text: "80 ha" },
      { id: "d", text: "100 ha" },
      { id: "e", text: "160 ha" },
    ],
    correct: "c",
    discussion:
      "1. Panjang sebenarnya = 5 cm x 20.000 = 100.000 cm = 1.000 m.\n2. Lebar sebenarnya = 4 cm x 20.000 = 80.000 cm = 800 m.\n3. Luas sebenarnya = 1.000 x 800 = 800.000 m^2 = 800.000 / 10.000 = 80 ha (C).",
  },
  {
    id: "cpns26_tiu_qk_54",
    type: "TIU Perbandingan Kuantitatif",
    category: "Produktivitas - Perbandingan Efisiensi 2 Mesin",
    question:
      "Lima mesin produksi menghasilkan 300 unit komponen dalam 4 jam. Jika ditambahkan 3 mesin identik sehingga seluruh mesin beroperasi bersamaan, waktu yang dibutuhkan untuk menghasilkan 720 unit adalah:",
    options: [
      { id: "a", text: "4 jam" },
      { id: "b", text: "5 jam" },
      { id: "c", text: "7,5 jam" },
      { id: "d", text: "6 jam" },
      { id: "e", text: "8 jam" },
    ],
    correct: "d",
    discussion:
      "1. Laju 1 mesin = 300 / (5 x 4) = 15 unit/jam.\n2. Total mesin baru = 5 + 3 = 8 mesin -> laju total = 8 x 15 = 120 unit/jam.\n3. Waktu untuk 720 unit = 720 / 120 = 6 jam (D).",
  },
  {
    id: "cpns26_tiu_qk_55",
    type: "TIU Perbandingan Kuantitatif",
    category: "Produktivitas - Rata-Rata Gabungan Pekerja",
    question:
      "Rata-rata skor simulasi 12 peserta kelas A adalah 75, sedangkan rata-rata skor 8 peserta kelas B adalah 85. Rata-rata skor gabungan seluruh 20 peserta tersebut adalah:",
    options: [
      { id: "a", text: "78" },
      { id: "b", text: "80" },
      { id: "c", text: "81" },
      { id: "d", text: "82" },
      { id: "e", text: "79" },
    ],
    correct: "e",
    discussion:
      "1. Total skor kelas A = 12 x 75 = 900. Total skor kelas B = 8 x 85 = 680.\n2. Total skor gabungan = 900 + 680 = 1.580 untuk 20 peserta.\n3. Rata-rata gabungan = 1.580 / 20 = 79 (E).",
  },
  {
    id: "cpns26_tiu_qk_56",
    type: "TIU Perbandingan Kuantitatif",
    category: "Produktivitas - Penambahan Data ke Rata-Rata",
    question:
      "Rata-rata nilai 9 kali ujian seorang peserta adalah 80. Berapa nilai yang harus diraih pada ujian ke-10 agar rata-rata keseluruhannya naik menjadi 82?",
    options: [
      { id: "a", text: "100" },
      { id: "b", text: "96" },
      { id: "c", text: "98" },
      { id: "d", text: "94" },
      { id: "e", text: "92" },
    ],
    correct: "a",
    discussion:
      "1. Total nilai 9 ujian = 9 x 80 = 720.\n2. Total nilai target 10 ujian = 10 x 82 = 820.\n3. Nilai ujian ke-10 yang dibutuhkan = 820 - 720 = 100 (A).",
  },
  {
    id: "cpns26_tiu_qk_57",
    type: "TIU Perbandingan Kuantitatif",
    category: "Produktivitas - Konversi Debit & Waktu",
    question:
      "Sebuah tandon berkapasitas 3,6 m^3 diisi air menggunakan pompa berdebit 2 liter/detik. Lama waktu yang dibutuhkan untuk mengisi tandon dari kosong hingga penuh (1 m^3 = 1.000 liter) adalah:",
    options: [
      { id: "a", text: "25 menit" },
      { id: "b", text: "30 menit" },
      { id: "c", text: "36 menit" },
      { id: "d", text: "45 menit" },
      { id: "e", text: "60 menit" },
    ],
    correct: "b",
    discussion:
      "1. Volume tandon = 3,6 x 1.000 = 3.600 liter.\n2. Waktu = 3.600 / 2 = 1.800 detik.\n3. Konversi ke menit: 1.800 / 60 = 30 menit (B).",
  },
  {
    id: "cpns26_tiu_qk_58",
    type: "TIU Perbandingan Kuantitatif",
    category: "Produktivitas - Pembagian Beban Kerja Rasio",
    question:
      "Sebuah paket anggaran Rp72.000.000 dibagi untuk tiga kegiatan A, B, dan C dengan perbandingan 2 : 3 : 4. Selisih alokasi antara kegiatan C dan kegiatan A adalah:",
    options: [
      { id: "a", text: "Rp8.000.000" },
      { id: "b", text: "Rp12.000.000" },
      { id: "c", text: "Rp16.000.000" },
      { id: "d", text: "Rp24.000.000" },
      { id: "e", text: "Rp32.000.000" },
    ],
    correct: "c",
    discussion:
      "1. Jumlah rasio = 2 + 3 + 4 = 9 bagian. Nilai 1 bagian = Rp72.000.000 / 9 = Rp8.000.000.\n2. Selisih rasio C dan A = 4 - 2 = 2 bagian.\n3. Selisih nominal = 2 x Rp8.000.000 = Rp16.000.000 (C).",
  },
  {
    id: "cpns26_tiu_qk_59",
    type: "TIU Perbandingan Kuantitatif",
    category: "Produktivitas - Konsumsi Bahan Bakar & Jarak",
    question:
      "Sebuah mobil operasional membutuhkan 9 liter bahan bakar untuk menempuh jarak 126 km. Jika tangki berisi 15 liter bahan bakar, jarak maksimal yang dapat ditempuh pada kondisi serupa adalah:",
    options: [
      { id: "a", text: "180 km" },
      { id: "b", text: "196 km" },
      { id: "c", text: "204 km" },
      { id: "d", text: "210 km" },
      { id: "e", text: "225 km" },
    ],
    correct: "d",
    discussion:
      "1. Efisiensi bahan bakar = 126 / 9 = 14 km per liter.\n2. Dengan 15 liter: jarak = 15 x 14 = 210 km (D).",
  },
  {
    id: "cpns26_tiu_qk_60",
    type: "TIU Perbandingan Kuantitatif",
    category: "Produktivitas - Perbandingan Berantai 3 Rasio",
    question:
      "Perbandingan jumlah pegawai unit P dan Q adalah 2 : 3, sedangkan perbandingan pegawai unit Q dan R adalah 4 : 5. Jika jumlah pegawai unit P sebanyak 24 orang, maka jumlah pegawai unit R adalah:",
    options: [
      { id: "a", text: "36 orang" },
      { id: "b", text: "40 orang" },
      { id: "c", text: "42 orang" },
      { id: "d", text: "48 orang" },
      { id: "e", text: "45 orang" },
    ],
    correct: "e",
    discussion:
      "1. Samakan rasio Q (KPK dari 3 dan 4 adalah 12): P : Q = 8 : 12 dan Q : R = 12 : 15, sehingga P : Q : R = 8 : 12 : 15.\n2. Karena P = 24 orang (8 bagian), maka 1 bagian = 24 / 8 = 3 orang.\n3. Jumlah pegawai R = 15 x 3 = 45 orang (E).",
  },

  // =========================================================================
  // ARITMATIKA SOSIAL, KECEPATAN, UMUR, CAMPURAN & KOMBINATORIKA (61..75)
  // =========================================================================
  {
    id: "cpns26_tiu_qk_61",
    type: "TIU Perbandingan Kuantitatif",
    category: "Aritmatika Sosial - Harga Beli dari Kerugian",
    question:
      "Seorang pedagang menjual sebuah perangkat bekas seharga Rp1.530.000 dan mengalami kerugian sebesar 15% dari harga beli awal. Harga beli awal perangkat tersebut adalah:",
    options: [
      { id: "a", text: "Rp1.800.000" },
      { id: "b", text: "Rp1.750.000" },
      { id: "c", text: "Rp1.759.500" },
      { id: "d", text: "Rp1.850.000" },
      { id: "e", text: "Rp1.900.000" },
    ],
    correct: "a",
    discussion:
      "1. Rugi 15% berarti harga jual = 85% dari harga beli (0,85 x HB).\n2. HB = Rp1.530.000 / 0,85 = Rp1.530.000 x (100/85) = Rp18.000 x 100 = Rp1.800.000 (A).",
  },
  {
    id: "cpns26_tiu_qk_62",
    type: "TIU Perbandingan Kuantitatif",
    category: "Aritmatika Sosial - Bruto, Tara & Netto",
    question:
      "Koperasi membeli 5 karung beras dengan bruto masing-masing 50 kg dan tara 2%. Jika seluruh beras netto dijual dengan harga Rp14.000 per kg, total penerimaan penjualan adalah:",
    options: [
      { id: "a", text: "Rp3.360.000" },
      { id: "b", text: "Rp3.430.000" },
      { id: "c", text: "Rp3.500.000" },
      { id: "d", text: "Rp3.290.000" },
      { id: "e", text: "Rp3.465.000" },
    ],
    correct: "b",
    discussion:
      "1. Netto per karung = 50 kg x (100% - 2%) = 50 x 0,98 = 49 kg.\n2. Total netto 5 karung = 5 x 49 = 245 kg.\n3. Total penjualan = 245 x Rp14.000 = Rp3.430.000 (B).",
  },
  {
    id: "cpns26_tiu_qk_63",
    type: "TIU Perbandingan Kuantitatif",
    category: "Kecepatan - Waktu Berpapasan Dua Kendaraan",
    question:
      "Kota P dan Kota Q berjarak 270 km. Pada pukul 08.00 WIB, bus A berangkat dari P menuju Q dengan kecepatan 50 km/jam, dan pada waktu sama bus B berangkat dari Q menuju P dengan kecepatan 40 km/jam lewat rute sama. Kedua bus berpapasan pada pukul:",
    options: [
      { id: "a", text: "10.00 WIB" },
      { id: "b", text: "10.30 WIB" },
      { id: "c", text: "11.00 WIB" },
      { id: "d", text: "11.30 WIB" },
      { id: "e", text: "12.00 WIB" },
    ],
    correct: "c",
    discussion:
      "1. Kecepatan relatif saling mendekat = 50 + 40 = 90 km/jam.\n2. Waktu berpapasan = 270 / 90 = 3 jam setelah keberangkatan.\n3. Pukul 08.00 + 3 jam = 11.00 WIB (C).",
  },
  {
    id: "cpns26_tiu_qk_64",
    type: "TIU Perbandingan Kuantitatif",
    category: "Kecepatan - Waktu Berpapasan Beda Jam Berangkat",
    question:
      "Jarak Kota X dan Kota Y adalah 310 km. Mobil A berangkat dari X ke Y pukul 07.00 WIB dengan kecepatan 60 km/jam. Pukul 08.00 WIB, mobil B berangkat dari Y ke X dengan kecepatan 65 km/jam. Kedua mobil berpapasan pada pukul:",
    options: [
      { id: "a", text: "09.00 WIB" },
      { id: "b", text: "09.30 WIB" },
      { id: "c", text: "10.30 WIB" },
      { id: "d", text: "10.00 WIB" },
      { id: "e", text: "11.00 WIB" },
    ],
    correct: "d",
    discussion:
      "1. Pada pukul 07.00 sampai 08.00 (1 jam), mobil A sudah menempuh 60 km sehingga sisa jarak pukul 08.00 = 310 - 60 = 250 km.\n2. Mulai pukul 08.00 keduanya saling mendekat dengan laju 60 + 65 = 125 km/jam.\n3. Waktu tersisa = 250 / 125 = 2 jam -> pukul 08.00 + 2 jam = 10.00 WIB (D).",
  },
  {
    id: "cpns26_tiu_qk_65",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Umur - Selisih & Masa Lampau",
    question:
      "Saat ini umur ayah adalah 3 kali umur anaknya. Sepuluh tahun yang lalu, jumlah umur ayah dan anak adalah 40 tahun. Umur ayah saat ini adalah:",
    options: [
      { id: "a", text: "36 tahun" },
      { id: "b", text: "39 tahun" },
      { id: "c", text: "42 tahun" },
      { id: "d", text: "48 tahun" },
      { id: "e", text: "45 tahun" },
    ],
    correct: "e",
    discussion:
      "1. Sepuluh tahun lalu jumlah umur keduanya 40 tahun, sehingga jumlah umur saat ini = 40 + 10 + 10 = 60 tahun.\n2. Perbandingan saat ini Ayah : Anak = 3 : 1 (total 4 bagian).\n3. Umur ayah saat ini = (3/4) x 60 = 45 tahun (dan anak 15 tahun; 10 tahun lalu 35 + 5 = 40) (E).",
  },
  {
    id: "cpns26_tiu_qk_66",
    type: "TIU Perbandingan Kuantitatif",
    category: "Campuran Larutan - Pemekatan Konsentrasi",
    question:
      "Terdapat 50 liter larutan gula berkadar 20%. Berapa liter air murni yang harus diuapkan agar kadar gula larutan naik menjadi 25%?",
    options: [
      { id: "a", text: "10 liter" },
      { id: "b", text: "8 liter" },
      { id: "c", text: "12 liter" },
      { id: "d", text: "12,5 liter" },
      { id: "e", text: "15 liter" },
    ],
    correct: "a",
    discussion:
      "1. Massa/volume gula murni tetap = 20% x 50 = 10 liter.\n2. Agar 10 liter gula menjadi 25% dari total larutan baru: volume baru = 10 / 0,25 = 40 liter.\n3. Air yang harus diuapkan = 50 - 40 = 10 liter (A).",
  },
  {
    id: "cpns26_tiu_qk_67",
    type: "TIU Perbandingan Kuantitatif",
    category: "Aritmatika Sosial - Harga Jual Target Laba Setelah Diskon",
    question:
      "Sebuah barang dibeli dengan modal Rp300.000. Pemilik toko ingin memberi diskon 20% dari harga label namun tetap memperoleh keuntungan 20% dari modal. Harga label yang harus dipasang adalah:",
    options: [
      { id: "a", text: "Rp420.000" },
      { id: "b", text: "Rp450.000" },
      { id: "c", text: "Rp440.000" },
      { id: "d", text: "Rp480.000" },
      { id: "e", text: "Rp400.000" },
    ],
    correct: "b",
    discussion:
      "1. Harga jual target (laba 20% dari modal) = 1,20 x Rp300.000 = Rp360.000.\n2. Harga jual tersebut adalah 80% dari harga label (setelah diskon 20%): 0,80 x Label = Rp360.000.\n3. Harga label = Rp360.000 / 0,80 = Rp450.000 (B).",
  },
  {
    id: "cpns26_tiu_qk_68",
    type: "TIU Perbandingan Kuantitatif",
    category: "Kombinatorika - Pemilihan Panitia (Kombinasi)",
    question:
      "Dari 7 kandidat analis kebijakan yang lolos tahap akhir, akan dipilih 3 orang secara acak untuk menjadi anggota tim perumus (tanpa pembedaan jabatan). Banyak cara pemilihan yang mungkin adalah:",
    options: [
      { id: "a", text: "21 cara" },
      { id: "b", text: "28 cara" },
      { id: "c", text: "35 cara" },
      { id: "d", text: "42 cara" },
      { id: "e", text: "210 cara" },
    ],
    correct: "c",
    discussion:
      "1. Karena tidak membedakan urutan/jabatan, gunakan kombinasi C(7, 3) = (7 x 6 x 5) / (3 x 2 x 1).\n2. C(7, 3) = 210 / 6 = 35 cara (C).",
  },
  {
    id: "cpns26_tiu_qk_69",
    type: "TIU Perbandingan Kuantitatif",
    category: "Peluang Dasar - Dua Dadu Bersamaan",
    question:
      "Dua buah dadu bermata enam yang setimbang dilempar bersamaan satu kali. Peluang munculnya jumlah mata kedua dadu sama dengan 9 adalah:",
    options: [
      { id: "a", text: "1/12" },
      { id: "b", text: "1/6" },
      { id: "c", text: "5/36" },
      { id: "d", text: "1/9" },
      { id: "e", text: "1/8" },
    ],
    correct: "d",
    discussion:
      "1. Total ruang sampel dua dadu = 6 x 6 = 36 pasangan.\n2. Pasangan berjumlah 9 ada 4 kejadian: (3,6), (4,5), (5,4), dan (6,3).\n3. Peluang = 4/36 = 1/9 (D).",
  },
  {
    id: "cpns26_tiu_qk_70",
    type: "TIU Perbandingan Kuantitatif",
    category: "Himpunan - Diagram Venn Dua Kategori",
    question:
      "Dari 45 peserta pelatihan, 28 orang mengambil kelas Analisis Data, 25 orang mengambil kelas Komunikasi Publik, dan 6 orang tidak mengambil keduanya. Banyak peserta yang mengambil kedua kelas tersebut sekaligus adalah:",
    options: [
      { id: "a", text: "8 orang" },
      { id: "b", text: "10 orang" },
      { id: "c", text: "12 orang" },
      { id: "d", text: "16 orang" },
      { id: "e", text: "14 orang" },
    ],
    correct: "e",
    discussion:
      "1. Peserta yang mengambil minimal satu kelas = 45 - 6 = 39 orang.\n2. Gunakan prinsip inklusi-eksklusi: n(A irisan B) = n(A) + n(B) - n(A gabungan B) = 28 + 25 - 39 = 14 orang (E).",
  },
  {
    id: "cpns26_tiu_qk_71",
    type: "TIU Perbandingan Kuantitatif",
    category: "Deret Aritmatika - Jumlah Suku Pertama",
    question:
      "Seorang pelamar menabung Rp50.000 pada minggu ke-1, Rp60.000 pada minggu ke-2, Rp70.000 pada minggu ke-3, dan seterusnya selalu bertambah Rp10.000 tiap minggu. Total tabungan setelah 10 minggu adalah:",
    options: [
      { id: "a", text: "Rp950.000" },
      { id: "b", text: "Rp900.000" },
      { id: "c", text: "Rp1.000.000" },
      { id: "d", text: "Rp850.000" },
      { id: "e", text: "Rp1.050.000" },
    ],
    correct: "a",
    discussion:
      "1. Deret aritmatika dengan a = 50.000, beda b = 10.000, n = 10.\n2. Suku ke-10 = 50.000 + 9(10.000) = 140.000.\n3. S_10 = (10/2) x (50.000 + 140.000) = 5 x 190.000 = Rp950.000 (A).",
  },
  {
    id: "cpns26_tiu_qk_72",
    type: "TIU Perbandingan Kuantitatif",
    category: "Geometri Terapan - Pagar & Lampu Keliling",
    question:
      "Taman kantor berbentuk persegi panjang berukuran 48 m x 32 m. Di sekeliling tepinya akan dipasang tiang lampu dengan jarak antar-tiang 8 m. Banyak tiang lampu yang dibutuhkan adalah:",
    options: [
      { id: "a", text: "18 tiang" },
      { id: "b", text: "20 tiang" },
      { id: "c", text: "21 tiang" },
      { id: "d", text: "22 tiang" },
      { id: "e", text: "24 tiang" },
    ],
    correct: "b",
    discussion:
      "1. Keliling taman = 2 x (48 + 32) = 2 x 80 = 160 m.\n2. Pada lintasan tertutup (keliling), banyak tiang = Keliling / jarak antar-tiang = 160 / 8 = 20 tiang (B).",
  },
  {
    id: "cpns26_tiu_qk_73",
    type: "TIU Perbandingan Kuantitatif",
    category: "Kombinatorika - Pengambilan Bola Berwarna",
    question:
      "Dalam sebuah kotak terdapat 4 kartu merah dan 6 kartu biru. Jika diambil 2 kartu sekaligus secara acak, peluang terambilnya kedua kartu berwarna biru adalah:",
    options: [
      { id: "a", text: "1/4" },
      { id: "b", text: "2/5" },
      { id: "c", text: "1/3" },
      { id: "d", text: "3/10" },
      { id: "e", text: "3/5" },
    ],
    correct: "c",
    discussion:
      "1. Total cara memilih 2 dari 10 kartu = C(10, 2) = (10 x 9) / 2 = 45.\n2. Cara memilih 2 dari 6 kartu biru = C(6, 2) = (6 x 5) / 2 = 15.\n3. Peluang = 15/45 = 1/3 (C).",
  },
  {
    id: "cpns26_tiu_qk_74",
    type: "TIU Perbandingan Kuantitatif",
    category: "Aritmatika Sosial - Pajak & Pendapatan Bersih",
    question:
      "Honorarium bruto seorang narasumber adalah Rp4.000.000 dan dikenai potongan pajak penghasilan final sebesar 5% serta biaya transfer bank Rp6.500. Total dana bersih yang diterima di rekening adalah:",
    options: [
      { id: "a", text: "Rp3.800.000" },
      { id: "b", text: "Rp3.795.000" },
      { id: "c", text: "Rp3.783.500" },
      { id: "d", text: "Rp3.793.500" },
      { id: "e", text: "Rp3.806.500" },
    ],
    correct: "d",
    discussion:
      "1. Pajak 5% x Rp4.000.000 = Rp200.000, sehingga sisa setelah pajak = Rp3.800.000.\n2. Dikurangi biaya transfer Rp6.500: Rp3.800.000 - Rp6.500 = Rp3.793.500 (D).",
  },
  {
    id: "cpns26_tiu_qk_75",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Pertumbuhan Persentase Beruntun",
    question:
      "Volume layanan digital suatu instansi naik 25% pada semester I, lalu kembali naik 20% pada semester II dibanding akhir semester I. Kenaikan kumulatif total dalam satu tahun dibandingkan kondisi awal adalah:",
    options: [
      { id: "a", text: "45%" },
      { id: "b", text: "48%" },
      { id: "c", text: "52%" },
      { id: "d", text: "55%" },
      { id: "e", text: "50%" },
    ],
    correct: "e",
    discussion:
      "1. Misalkan volume awal = 100. Setelah naik 25% -> 125.\n2. Naik lagi 20% dari 125 -> 125 x 1,20 = 150.\n3. Kenaikan kumulatif = (150 - 100) / 100 = 50% (bukan 25% + 20% = 45%) (E).",
  },
];

export const TIU_QUANT_EXPANSION_TRUTH_CHECKS: Record<string, () => string> = {
  cpns26_tiu_qk_26: () => (0.625 * 480 === 300 && (7 / 9) * 360 === 280 && 300 > 280 ? "a" : "invalid"),
  cpns26_tiu_qk_27: () => (0.875 * 320 === 280 && (5 / 6) * 360 === 300 && 280 < 300 ? "b" : "invalid"),
  cpns26_tiu_qk_28: () => (0.125 * 720 === 90 && 0.15 * 600 === 90 ? "c" : "invalid"),
  cpns26_tiu_qk_29: () => {
    const x = (4 / 5) * 225;
    const y = (3 / 4) * 160;
    return x === 180 && y === 120 && 2 * x === 3 * y ? "d" : "invalid";
  },
  cpns26_tiu_qk_30: () => {
    const x1 = 8 + 4;
    const x2 = -2 + 4;
    return Math.abs(8 - 3) === 5 && Math.abs(-2 - 3) === 5 && x1 > 6 && x2 < 6 ? "e" : "invalid";
  },
  cpns26_tiu_qk_31: () => {
    const x = Math.round(10_000_000 * 0.9 * 1.1);
    return x === 9_900_000 && x < 10_000_000 ? "a" : "invalid";
  },
  cpns26_tiu_qk_32: () => (3 ** 6 === 729 && 9 ** 3 + 7 === 736 && 729 < 736 ? "b" : "invalid"),
  cpns26_tiu_qk_33: () => (53 ** 2 - 47 ** 2 === 600 ? "c" : "invalid"),
  cpns26_tiu_qk_34: () => (6 ** 3 === 216 && 9 * 6 * 4 === 216 ? "d" : "invalid"),
  cpns26_tiu_qk_35: () => (4 > 2 && 16 > 4 && -1 > -5 && 1 < 25 ? "e" : "invalid"),
  cpns26_tiu_qk_36: () => ((22 / 7) * 14 * 14 === 616 && 24 * 24 === 576 && 616 > 576 ? "a" : "invalid"),
  cpns26_tiu_qk_37: () => {
    const arr = [72, 78, 80, 84, 96];
    const median = arr[2];
    const mean = arr.reduce((s, n) => s + n, 0) / arr.length;
    return median === 80 && mean === 82 && median < mean ? "b" : "invalid";
  },
  cpns26_tiu_qk_38: () => {
    const q = (29 - 4) / 5;
    const p = q + 2;
    return 2 * p + 3 * q === 29 && p - q === 2 && p + q === 12 ? "c" : "invalid";
  },
  cpns26_tiu_qk_39: () => (Math.sqrt(64) + Math.sqrt(36) === 14 && Math.sqrt(100) === 10 && 14 > 10 ? "d" : "invalid"),
  cpns26_tiu_qk_40: () => (10 / 2 < 10 * 2 && 10 / 0.5 > 10 * 0.5 ? "e" : "invalid"),
  cpns26_tiu_qk_41: () => {
    const x = Math.round(12_000_000 * 0.06 * (10 / 12));
    return x === 600_000 && x > 550_000 ? "a" : "invalid";
  },
  cpns26_tiu_qk_42: () => {
    const h = Math.sqrt(13 ** 2 - 12 ** 2);
    const area = 0.5 * 12 * h;
    return h === 5 && area === 30 && area < 35 ? "b" : "invalid";
  },
  cpns26_tiu_qk_43: () => (180 / 45 === 4 && 240 / 60 === 4 ? "c" : "invalid"),
  cpns26_tiu_qk_44: () => ((18 * 12) / 24 === 9 ? "d" : "invalid"),
  cpns26_tiu_qk_45: () => (2 * (10 + 8) === 36 && 2 * (12 + 6) === 36 && 10 * 8 !== 12 * 6 ? "e" : "invalid"),
  cpns26_tiu_qk_46: () => (Math.abs(1 / (1 / 10 + 1 / 15) - 6) < 1e-12 ? "a" : "invalid"),
  cpns26_tiu_qk_47: () => (Math.abs(1 / (1 / 6 + 1 / 12 + 1 / 4) - 2) < 1e-12 ? "b" : "invalid"),
  cpns26_tiu_qk_48: () => {
    const added = (15 * 30) / 25 - 15;
    return added === 3 ? "c" : "invalid";
  },
  cpns26_tiu_qk_49: () => ((18 * 16) / 12 === 24 ? "d" : "invalid"),
  cpns26_tiu_qk_50: () => ((240 / (8 * 3)) * 12 * 5 === 600 ? "e" : "invalid"),
  cpns26_tiu_qk_51: () => (Math.abs(1 / (1 / 6 - 1 / 10) - 15) < 1e-12 ? "a" : "invalid"),
  cpns26_tiu_qk_52: () => (Math.abs((1 - 4 / 12) * 18 - 12) < 1e-12 ? "b" : "invalid"),
  cpns26_tiu_qk_53: () => {
    const lenM = (5 * 20_000) / 100;
    const widM = (4 * 20_000) / 100;
    return (lenM * widM) / 10_000 === 80 ? "c" : "invalid";
  },
  cpns26_tiu_qk_54: () => {
    const rate1 = 300 / (5 * 4);
    return 720 / (8 * rate1) === 6 ? "d" : "invalid";
  },
  cpns26_tiu_qk_55: () => ((12 * 75 + 8 * 85) / 20 === 79 ? "e" : "invalid"),
  cpns26_tiu_qk_56: () => (10 * 82 - 9 * 80 === 100 ? "a" : "invalid"),
  cpns26_tiu_qk_57: () => (3600 / 2 / 60 === 30 ? "b" : "invalid"),
  cpns26_tiu_qk_58: () => (((4 - 2) / 9) * 72_000_000 === 16_000_000 ? "c" : "invalid"),
  cpns26_tiu_qk_59: () => ((126 / 9) * 15 === 210 ? "d" : "invalid"),
  cpns26_tiu_qk_60: () => ((24 / 8) * 15 === 45 ? "e" : "invalid"),
  cpns26_tiu_qk_61: () => (Math.round(1_530_000 / 0.85) === 1_800_000 ? "a" : "invalid"),
  cpns26_tiu_qk_62: () => (5 * (50 * 0.98) * 14_000 === 3_430_000 ? "b" : "invalid"),
  cpns26_tiu_qk_63: () => (8 + 270 / (50 + 40) === 11 ? "c" : "invalid"),
  cpns26_tiu_qk_64: () => (8 + (310 - 60) / (60 + 65) === 10 ? "d" : "invalid"),
  cpns26_tiu_qk_65: () => {
    const sumNow = 40 + 20;
    const ayah = (3 / 4) * sumNow;
    const anak = (1 / 4) * sumNow;
    return ayah === 45 && ayah - 10 + (anak - 10) === 40 ? "e" : "invalid";
  },
  cpns26_tiu_qk_66: () => {
    const sugar = 0.2 * 50;
    const newVol = sugar / 0.25;
    return 50 - newVol === 10 ? "a" : "invalid";
  },
  cpns26_tiu_qk_67: () => {
    const targetSell = 300_000 * 1.2;
    const label = targetSell / 0.8;
    return label === 450_000 ? "b" : "invalid";
  },
  cpns26_tiu_qk_68: () => ((7 * 6 * 5) / 6 === 35 ? "c" : "invalid"),
  cpns26_tiu_qk_69: () => {
    let hit = 0;
    for (let d1 = 1; d1 <= 6; d1++) for (let d2 = 1; d2 <= 6; d2++) if (d1 + d2 === 9) hit++;
    return hit === 4 && Math.abs(hit / 36 - 1 / 9) < 1e-12 ? "d" : "invalid";
  },
  cpns26_tiu_qk_70: () => (28 + 25 - (45 - 6) === 14 ? "e" : "invalid"),
  cpns26_tiu_qk_71: () => ((10 / 2) * (50_000 + 140_000) === 950_000 ? "a" : "invalid"),
  cpns26_tiu_qk_72: () => ((2 * (48 + 32)) / 8 === 20 ? "b" : "invalid"),
  cpns26_tiu_qk_73: () => {
    const num = (6 * 5) / 2;
    const den = (10 * 9) / 2;
    return num === 15 && den === 45 && Math.abs(num / den - 1 / 3) < 1e-12 ? "c" : "invalid";
  },
  cpns26_tiu_qk_74: () => (4_000_000 * 0.95 - 6_500 === 3_793_500 ? "d" : "invalid"),
  cpns26_tiu_qk_75: () => (Math.abs(1.25 * 1.2 - 1.5) < 1e-12 ? "e" : "invalid"),
};
