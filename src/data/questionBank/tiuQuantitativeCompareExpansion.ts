import type { QuestionItem } from "../../types";

/**
 * Ekspansi Bank Soal TIU Perbandingan Kuantitatif (X vs Y) & Aritmatika Terapan (50 soal: cpns26_tiu_qk_26..75).
 * 100% dibuktikan secara matematis melalui TIU_QUANT_EXPANSION_TRUTH_CHECKS pada Vitest.
 */
export const TIU_QUANTITATIVE_COMPARE_EXPANSION: QuestionItem[] = [
  {
    id: "cpns26_tiu_qk_26",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Perbandingan Kuantitatif 3 Data",
    question:
      "Tiga mesin pencetak memproses dokumen identik dengan catatan berikut: Mesin P mencetak 180 lembar dalam 4 menit, Mesin Q mencetak 264 lembar dalam 6 menit, dan Mesin R mencetak 315 lembar dalam 7 menit. Jika P, Q, dan R berturut-turut menyatakan laju cetak (lembar per menit) tiap mesin, hubungan yang tepat adalah:",
    options: [
      { id: "a", text: "P < Q < R" },
      { id: "b", text: "Q < P < R" },
      { id: "c", text: "Q < P = R" },
      { id: "d", text: "P = Q < R" },
      { id: "e", text: "R < Q < P" },
    ],
    correct: "c",
    discussion:
      "1. Hitung laju cetak per menit masing-masing mesin: P = 180 / 4 = 45 lembar/menit.\n2. Q = 264 / 6 = 44 lembar/menit, dan R = 315 / 7 = 45 lembar/menit.\n3. Karena 44 < 45 = 45, hubungan yang tepat adalah Q < P = R (C).",
  },
  {
    id: "cpns26_tiu_qk_27",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Perbandingan Kuantitatif 3 Data",
    question:
      "Sebuah kursi kerja berharga awal Rp2.000.000 ditawarkan dalam tiga skema diskon. X adalah harga akhir setelah diskon 30% lalu diskon tambahan 10% dari harga terdiskon. Y adalah harga akhir setelah diskon tunggal 38%. Z adalah harga akhir setelah diskon 20% lalu diskon tambahan 20% dari harga terdiskon. Hubungan X, Y, dan Z yang tepat adalah:",
    options: [
      { id: "a", text: "X < Y < Z" },
      { id: "b", text: "Y < X < Z" },
      { id: "c", text: "Z < X < Y" },
      { id: "d", text: "X = Z < Y" },
      { id: "e", text: "Y < Z < X" },
    ],
    correct: "b",
    discussion:
      "1. Hitung faktor bayar tiap skema: X = 0,70 x 0,90 = 0,63 (Rp1.260.000; diskon efektif 37%).\n2. Y = 1 - 0,38 = 0,62 (Rp1.240.000; diskon 38%).\n3. Z = 0,80 x 0,80 = 0,64 (Rp1.280.000; diskon efektif 36%).\n4. Urutan harga akhir dari termurah ke termahal adalah Y < X < Z (B).",
  },
  {
    id: "cpns26_tiu_qk_28",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Perbandingan Kuantitatif 3 Data",
    question:
      "Diketahui tiga kuantitas P = 1/4 dari 280, Q = 37,5% dari 240, dan R = 5/6 dari 132. Manakah pernyataan hubungan yang tepat di antara P, Q, dan R?",
    options: [
      { id: "a", text: "P + R = 2Q" },
      { id: "b", text: "P + R > 2Q" },
      { id: "c", text: "P + R < 2Q" },
      { id: "d", text: "2P + Q = 2R" },
      { id: "e", text: "Q + R = 3P" },
    ],
    correct: "a",
    discussion:
      "1. Hitung nilai eksak masing-masing: P = (1/4) x 280 = 70; Q = (3/8) x 240 = 90; dan R = (5/6) x 132 = 110.\n2. Periksa setiap opsi: P + R = 70 + 110 = 180 dan 2Q = 2(90) = 180, sehingga P + R = 2Q benar (A).\n3. Opsi lain salah karena 2P + Q = 230 != 220 (2R) dan Q + R = 200 != 210 (3P).",
  },
  {
    id: "cpns26_tiu_qk_29",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Perbandingan Kuantitatif 3 Data",
    question:
      "Diketahui tiga bilangan P = akar(18) + akar(8), Q = akar(50), dan R = akar(26) + 2. Manakah hubungan yang tepat di antara P, Q, dan R?",
    options: [
      { id: "a", text: "R < P = Q" },
      { id: "b", text: "P < Q < R" },
      { id: "c", text: "P = Q = R" },
      { id: "d", text: "Q < P < R" },
      { id: "e", text: "P = Q < R" },
    ],
    correct: "e",
    discussion:
      "1. Sederhanakan P: akar(18) + akar(8) = 3 akar(2) + 2 akar(2) = 5 akar(2) = akar(50) = Q, sehingga P = Q.\n2. Bandingkan R dan Q dengan menguadratkan kedua bilangan positif: R^2 = (akar(26) + 2)^2 = 30 + 4 akar(26) dan Q^2 = 50.\n3. Karena akar(26) > akar(25) = 5, maka 4 akar(26) > 20, sehingga R^2 > 50 = Q^2 (R > Q). Jadi P = Q < R (E).",
  },
  {
    id: "cpns26_tiu_qk_30",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Perbandingan Kuantitatif 3 Data",
    question:
      "Tiga bidang datar memiliki luas sebagai berikut: X adalah luas persegi dengan panjang diagonal 12 akar(2) cm, Y adalah luas segitiga siku-siku dengan panjang kedua sisi siku-sikunya 16 cm dan 18 cm, serta Z adalah luas trapesium dengan sisi sejajar 15 cm dan 21 cm serta tinggi 7,5 cm. Hubungan X, Y, dan Z adalah:",
    options: [
      { id: "a", text: "X = Y < Z" },
      { id: "b", text: "X < Z < Y" },
      { id: "c", text: "Y < Z < X" },
      { id: "d", text: "Z < X = Y" },
      { id: "e", text: "X = Y = Z" },
    ],
    correct: "d",
    discussion:
      "1. Pada persegi, diagonal d = s akar(2) = 12 akar(2) -> sisi s = 12 cm, sehingga luas X = 12 x 12 = 144 cm^2.\n2. Luas segitiga siku-siku Y = (1/2) x 16 x 18 = 144 cm^2.\n3. Luas trapesium Z = (1/2) x (15 + 21) x 7,5 = 18 x 7,5 = 135 cm^2.\n4. Karena 135 < 144 = 144, hubungan yang tepat adalah Z < X = Y (D).",
  },
  {
    id: "cpns26_tiu_qk_31",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Kecukupan Data",
    question:
      "Apakah bilangan bulat n merupakan bilangan genap?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) 3n + 5 adalah bilangan ganjil.\n(2) n^2 + n adalah bilangan genap.",
    options: [
      { id: "a", text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup." },
      { id: "b", text: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup." },
      { id: "c", text: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup." },
      { id: "d", text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA juga sudah cukup." },
      { id: "e", text: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan yang diberikan." },
    ],
    correct: "a",
    discussion:
      "1. Uji pernyataan (1): agar 3n + 5 ganjil, maka 3n harus genap. Karena 3 ganjil, n PASTI bilangan genap. Pernyataan (1) SAJA cukup menjawab \"Ya\".\n2. Uji pernyataan (2): n^2 + n = n(n + 1) adalah hasil kali dua bilangan bulat berurutan sehingga SELALU genap untuk setiap n. Contoh: n = 2 (genap) dan n = 3 (ganjil) sama-sama memenuhi (2). Pernyataan (2) SAJA tidak cukup.\n3. Jadi jawaban yang tepat adalah A.",
  },
  {
    id: "cpns26_tiu_qk_32",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Kecukupan Data",
    question:
      "Diketahui x dan y adalah bilangan real. Berapakah nilai dari 2x - 6y?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) x + y = 11.\n(2) x - 3y = 7.",
    options: [
      { id: "a", text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup." },
      { id: "b", text: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup." },
      { id: "c", text: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup." },
      { id: "d", text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA juga sudah cukup." },
      { id: "e", text: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan yang diberikan." },
    ],
    correct: "b",
    discussion:
      "1. Uji pernyataan (1): dari x + y = 11, pasangan (x = 11, y = 0) menghasilkan 2x - 6y = 22, sedangkan (x = 6, y = 5) menghasilkan 2x - 6y = -18. Pernyataan (1) SAJA tidak cukup.\n2. Uji pernyataan (2): perhatikan bahwa 2x - 6y = 2(x - 3y) = 2(7) = 14. Nilai tersebut tunggal tanpa perlu mengetahui x dan y secara terpisah. Pernyataan (2) SAJA cukup.\n3. Jadi jawaban yang tepat adalah B.",
  },
  {
    id: "cpns26_tiu_qk_33",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Kecukupan Data",
    question:
      "Berapakah luas sebuah persegi panjang ABCD?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) Keliling persegi panjang ABCD adalah 42 cm.\n(2) Panjang diagonal persegi panjang ABCD adalah 15 cm.",
    options: [
      { id: "a", text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup." },
      { id: "b", text: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup." },
      { id: "c", text: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup." },
      { id: "d", text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA juga sudah cukup." },
      { id: "e", text: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan yang diberikan." },
    ],
    correct: "c",
    discussion:
      "1. Misalkan panjang p dan lebar l. Pernyataan (1) memberi p + l = 21. Pasangan (12, 9) memberi luas 108 cm^2, sedangkan (11, 10) memberi luas 110 cm^2 -> (1) SAJA tidak cukup.\n2. Pernyataan (2) memberi p^2 + l^2 = 225. Pasangan (12, 9) memberi luas 108 cm^2, sedangkan p = l = 15/akar(2) memberi luas 112,5 cm^2 -> (2) SAJA tidak cukup.\n3. Gabungan (1) dan (2): (p + l)^2 = p^2 + l^2 + 2pl -> 441 = 225 + 2pl -> pl = 108 cm^2 secara tunggal. Kedua pernyataan bersama-sama cukup (C).",
  },
  {
    id: "cpns26_tiu_qk_34",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Kecukupan Data",
    question:
      "Diketahui lima bilangan bulat berurutan a, b, c, d, dan e dengan urutan a < b < c < d < e. Berapakah rata-rata kelima bilangan tersebut?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) Jumlah bilangan pertama dan kelima adalah 34.\n(2) Nilai bilangan ketiga (c) adalah 17.",
    options: [
      { id: "a", text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup." },
      { id: "b", text: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup." },
      { id: "c", text: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup." },
      { id: "d", text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA juga sudah cukup." },
      { id: "e", text: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan yang diberikan." },
    ],
    correct: "d",
    discussion:
      "1. Lima bilangan bulat berurutan dapat ditulis c - 2, c - 1, c, c + 1, c + 2, sehingga rata-ratanya selalu sama dengan suku tengah c.\n2. Dari (1): a + e = (c - 2) + (c + 2) = 2c = 34 -> c = 17, maka rata-rata = 17. Pernyataan (1) SAJA cukup.\n3. Dari (2): langsung diketahui c = 17, maka rata-rata = 17. Pernyataan (2) SAJA juga cukup.\n4. Jadi jawaban yang tepat adalah D.",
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
    category: "TIU Numerik - Soal Cerita",
    question:
      "Pagu anggaran operasional sebesar Rp180.000.000 semula dialokasikan ke Bidang A, Bidang B, dan Bidang C dengan perbandingan 2 : 3 : 4. Setelah evaluasi tengah tahun, 15% alokasi awal Bidang C dipindahkan ke Bidang A, dan 10% alokasi awal Bidang B dipindahkan ke Bidang C. Berapakah selisih alokasi akhir antara Bidang C dan Bidang A setelah realokasi tersebut?",
    options: [
      { id: "a", text: "Rp16.000.000" },
      { id: "b", text: "Rp20.000.000" },
      { id: "c", text: "Rp22.000.000" },
      { id: "d", text: "Rp28.000.000" },
      { id: "e", text: "Rp40.000.000" },
    ],
    correct: "c",
    discussion:
      "1. Jumlah rasio = 2 + 3 + 4 = 9 bagian, sehingga 1 bagian = Rp180.000.000 / 9 = Rp20.000.000. Alokasi awal: A = Rp40.000.000, B = Rp60.000.000, dan C = Rp80.000.000.\n2. Pemindahan pertama (15% dari C ke A) = 0,15 x Rp80.000.000 = Rp12.000.000.\n3. Pemindahan kedua (10% dari B ke C) = 0,10 x Rp60.000.000 = Rp6.000.000.\n4. Alokasi akhir: A = 40 + 12 = Rp52.000.000 dan C = 80 - 12 + 6 = Rp74.000.000, sehingga selisih C - A = Rp74.000.000 - Rp52.000.000 = Rp22.000.000 (C).",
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
    category: "TIU Numerik - Soal Cerita",
    question:
      "Dari 6 analis pria dan 5 analis wanita, akan dibentuk sebuah tim evaluasi beranggotakan 4 orang dengan syarat terdapat paling sedikit 3 analis wanita di dalam tim. Berapa banyak susunan tim berbeda yang dapat dibentuk?",
    options: [
      { id: "a", text: "55 susunan" },
      { id: "b", text: "65 susunan" },
      { id: "c", text: "60 susunan" },
      { id: "d", text: "70 susunan" },
      { id: "e", text: "75 susunan" },
    ],
    correct: "b",
    discussion:
      "1. Syarat paling sedikit 3 analis wanita dari 4 anggota tim terbagi menjadi dua kasus saling lepas.\n2. Kasus 1 (3 wanita dan 1 pria): C(5, 3) x C(6, 1) = 10 x 6 = 60 susunan.\n3. Kasus 2 (4 wanita dan 0 pria): C(5, 4) x C(6, 0) = 5 x 1 = 5 susunan.\n4. Total susunan tim berbeda = 60 + 5 = 65 susunan (B). Opsi C (60) keliru karena melupakan kasus keempat anggota wanita seluruhnya.",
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
    category: "TIU Numerik - Soal Cerita",
    question:
      "Pada pukul 06.30 WIB, sebuah truk logistik berangkat dari Kota M menuju Kota N dengan kecepatan rata-rata 48 km/jam. Pukul 07.15 WIB, sebuah mobil pengawal berangkat dari Kota M melewati rute yang sama dengan kecepatan 72 km/jam untuk menyusul truk tersebut. Setelah melaju tepat 1 jam, mobil pengawal mengalami hambatan lalu lintas sehingga kecepatannya turun menjadi 60 km/jam hingga berhasil menyusul truk. Pada pukul berapakah mobil pengawal tepat menyusul truk?",
    options: [
      { id: "a", text: "08.30 WIB" },
      { id: "b", text: "08.45 WIB" },
      { id: "c", text: "09.00 WIB" },
      { id: "d", text: "09.30 WIB" },
      { id: "e", text: "09.15 WIB" },
    ],
    correct: "e",
    discussion:
      "1. Dari pukul 06.30 hingga 07.15 (45 menit = 3/4 jam), truk sudah unggul jarak 48 x (3/4) = 36 km.\n2. Selama 1 jam pertama pengejaran (07.15 sampai 08.15), selisih kecepatan 72 - 48 = 24 km/jam memperkecil jarak sebesar 24 km, menyisakan jarak 36 - 24 = 12 km pada pukul 08.15.\n3. Mulai pukul 08.15, selisih kecepatan menjadi 60 - 48 = 12 km/jam sehingga sisa 12 km terkejar dalam 12 / 12 = 1 jam.\n4. Mobil pengawal tepat menyusul truk pada pukul 08.15 + 1 jam = 09.15 WIB (E), dengan jarak tempuh sama-sama 132 km.",
  },
  {
    id: "cpns26_tiu_qk_65",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Soal Cerita",
    question:
      "Lima tahun yang lalu, perbandingan umur Ibu dan umur Anak sulung adalah 5 : 2, sedangkan umur Anak bungsu saat itu tepat setengah dari umur Anak sulung. Enam tahun yang akan datang, jumlah umur Ibu dan kedua anaknya adalah 105 tahun. Berapakah selisih umur Ibu dan Anak bungsu saat ini?",
    options: [
      { id: "a", text: "27 tahun" },
      { id: "b", text: "36 tahun" },
      { id: "c", text: "32 tahun" },
      { id: "d", text: "41 tahun" },
      { id: "e", text: "45 tahun" },
    ],
    correct: "b",
    discussion:
      "1. Misalkan umur 5 tahun lalu adalah Ibu = 5k, Sulung = 2k, dan Bungsu = k, sehingga jumlah umur mereka 5 tahun lalu = 8k.\n2. Rentang dari 5 tahun lalu menuju 6 tahun yang akan datang adalah 11 tahun per orang, sehingga total umur ketiga orang bertambah 3 x 11 = 33 tahun.\n3. Diperoleh 8k + 33 = 105 => 8k = 72 => k = 9. Umur 5 tahun lalu: Ibu = 45 tahun, Sulung = 18 tahun, Bungsu = 9 tahun (umur saat ini: 50, 23, dan 14 tahun).\n4. Selisih umur Ibu dan Anak bungsu selalu tetap = 50 - 14 = 36 tahun (B).",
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
    category: "TIU Numerik - Soal Cerita",
    question:
      "Seorang distributor membeli perangkat pemindai dengan harga modal Rp1.200.000 per unit dan menanggung biaya pengiriman Rp60.000 per unit. Pada penjualan ritel, ia menetapkan diskon bertingkat 20% + 10% dari harga label (diskon 10% dihitung dari harga setelah diskon 20%). Jika distributor menginginkan laba bersih tepat 25% dari total biaya perolehan (modal ditambah pengiriman), berapakah harga label yang harus dipasang?",
    options: [
      { id: "a", text: "Rp2.085.000" },
      { id: "b", text: "Rp2.125.000" },
      { id: "c", text: "Rp2.250.000" },
      { id: "d", text: "Rp2.187.500" },
      { id: "e", text: "Rp2.312.500" },
    ],
    correct: "d",
    discussion:
      "1. Total biaya perolehan per unit = Rp1.200.000 + Rp60.000 = Rp1.260.000.\n2. Target harga jual bersih untuk laba 25% = 1,25 x Rp1.260.000 = Rp1.575.000.\n3. Diskon bertingkat 20% + 10% menghasilkan faktor bayar 0,80 x 0,90 = 0,72 dari harga label (diskon efektif 28%, bukan 30%).\n4. Harga label = Rp1.575.000 / 0,72 = Rp2.187.500 (D). Opsi C (Rp2.250.000) keliru karena menjumlahkan diskon menjadi 30%.",
  },
  {
    id: "cpns26_tiu_qk_68",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Soal Cerita",
    question:
      "Dari 8 kandidat auditor internal yang terdiri atas 5 auditor senior dan 3 auditor junior, akan dibentuk sebuah tim berisi 1 ketua tim, 1 sekretaris, dan 2 anggota pemeriksa. Ketua tim wajib berasal dari auditor senior, sedangkan sekretaris dan kedua anggota pemeriksa dapat dipilih dari sisa kandidat mana pun tanpa pembedaan jabatan di antara kedua anggota pemeriksa. Berapa banyak susunan tim berbeda yang dapat dibentuk?",
    options: [
      { id: "a", text: "525 susunan" },
      { id: "b", text: "175 susunan" },
      { id: "c", text: "225 susunan" },
      { id: "d", text: "840 susunan" },
      { id: "e", text: "1.050 susunan" },
    ],
    correct: "a",
    discussion:
      "1. Pemilihan ketua tim (wajib dari 5 auditor senior) = 5 cara, menyisakan 7 kandidat.\n2. Pemilihan sekretaris dari 7 kandidat tersisa = 7 cara, menyisakan 6 kandidat.\n3. Pemilihan 2 anggota pemeriksa tanpa pembedaan jabatan dari 6 kandidat tersisa menggunakan kombinasi: C(6, 2) = (6 x 5) / 2 = 15 cara.\n4. Total susunan tim berbeda = 5 x 7 x 15 = 525 susunan (A).",
  },
  {
    id: "cpns26_tiu_qk_69",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Soal Cerita",
    question:
      "Di dalam sebuah kotak arsip terdapat 5 berkas berlabel prioritas dan 4 berkas berlabel reguler yang ukuran serta warna amplopnya identik. Seorang verifikator mengambil 3 berkas secara acak sekaligus tanpa pengembalian. Berapakah peluang terambilnya paling sedikit 2 berkas berlabel prioritas?",
    options: [
      { id: "a", text: "10/21" },
      { id: "b", text: "17/42" },
      { id: "c", text: "11/21" },
      { id: "d", text: "19/42" },
      { id: "e", text: "25/42" },
    ],
    correct: "e",
    discussion:
      "1. Banyak seluruh cara memilih 3 berkas dari 9 berkas = C(9, 3) = (9 x 8 x 7) / (3 x 2 x 1) = 84.\n2. Kasus tepat 2 prioritas dan 1 reguler = C(5, 2) x C(4, 1) = 10 x 4 = 40 cara.\n3. Kasus tepat 3 prioritas dan 0 reguler = C(5, 3) x C(4, 0) = 10 x 1 = 10 cara.\n4. Total kejadian paling sedikit 2 prioritas = 40 + 10 = 50 cara, sehingga peluangnya = 50 / 84 = 25/42 (E).",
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
    category: "TIU Numerik - Soal Cerita",
    question:
      "Lahan balai pelatihan berbentuk persegi panjang berukuran 52 m x 36 m akan dipagari di sekeliling tepinya dengan menyisakan satu bukaan gerbang masuk selebar 8 m pada salah satu sisi panjang yang tidak dipasangi pagar. Di sepanjang tepi pagar tersebut (termasuk tepat di kedua ujung gerbang) dipasang tiang lampu setiap jarak 4 m, sedangkan di dalam bukaan gerbang selebar 8 m tidak dipasang tiang lampu. Jika biaya pemasangan pagar Rp250.000 per meter dan harga satu tiang lampu Rp400.000, berapakah total biaya pagar dan lampu tersebut?",
    options: [
      { id: "a", text: "Rp58.800.000" },
      { id: "b", text: "Rp59.600.000" },
      { id: "c", text: "Rp59.200.000" },
      { id: "d", text: "Rp61.200.000" },
      { id: "e", text: "Rp61.600.000" },
    ],
    correct: "c",
    discussion:
      "1. Keliling lahan = 2 x (52 + 36) = 176 m. Karena dikurangi satu bukaan gerbang 8 m, panjang pagar = 176 - 8 = 168 m.\n2. Biaya pagar = 168 x Rp250.000 = Rp42.000.000.\n3. Sepanjang jalur pagar terbuka sepanjang 168 m yang dipasangi tiang tiap 4 m termasuk kedua ujung gerbang, banyak tiang = (168 / 4) + 1 = 42 + 1 = 43 tiang (setara keliling tertutup 176/4 = 44 titik dikurangi 1 titik di tengah gerbang 8 m).\n4. Biaya lampu = 43 x Rp400.000 = Rp17.200.000, sehingga total biaya = Rp42.000.000 + Rp17.200.000 = Rp59.200.000 (C).",
  },
  {
    id: "cpns26_tiu_qk_73",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Soal Cerita",
    question:
      "Jarak antara Kota P dan Kota Q adalah 328 km. Pada pukul 07.15 WIB, Bus A berangkat dari Kota P menuju Kota Q dengan kecepatan konstan 64 km/jam. Pada pukul 08.00 WIB, Bus B berangkat dari Kota Q menuju Kota P melalui jalur yang sama dengan kecepatan konstan 76 km/jam. Berapakah jarak titik berpapasan kedua bus diukur dari Kota Q?",
    options: [
      { id: "a", text: "128 km" },
      { id: "b", text: "144 km" },
      { id: "c", text: "152 km" },
      { id: "d", text: "164 km" },
      { id: "e", text: "176 km" },
    ],
    correct: "c",
    discussion:
      "1. Dari pukul 07.15 hingga 08.00 WIB (45 menit = 3/4 jam), Bus A sudah menempuh 64 x (3/4) = 48 km, sehingga sisa jarak antar-bus pada pukul 08.00 WIB = 328 - 48 = 280 km.\n2. Kecepatan saling mendekat = 64 + 76 = 140 km/jam, sehingga keduanya berpapasan setelah 280 / 140 = 2 jam dari pukul 08.00 WIB (pukul 10.00 WIB).\n3. Jarak titik papasan dari Kota Q sama dengan jarak tempuh Bus B = 76 x 2 = 152 km (C). Opsi E (176 km) adalah jarak dari Kota P.",
  },
  {
    id: "cpns26_tiu_qk_74",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Soal Cerita",
    question:
      "Suatu unit layanan menerapkan tarif cetak dokumen progresif: 200 lembar pertama dikenai Rp400 per lembar, 300 lembar berikutnya dikenai Rp350 per lembar, dan setiap lembar di atas 500 lembar dikenai Rp250 per lembar. Jika total tagihan seorang pemohon adalah Rp247.500 (sudah termasuk biaya administrasi tetap Rp12.500), berapakah total lembar dokumen yang dicetak pemohon tersebut?",
    options: [
      { id: "a", text: "650 lembar" },
      { id: "b", text: "680 lembar" },
      { id: "c", text: "720 lembar" },
      { id: "d", text: "700 lembar" },
      { id: "e", text: "750 lembar" },
    ],
    correct: "d",
    discussion:
      "1. Biaya cetak murni tanpa biaya administrasi = Rp247.500 - Rp12.500 = Rp235.000.\n2. Biaya 200 lembar pertama = 200 x Rp400 = Rp80.000; biaya 300 lembar berikutnya = 300 x Rp350 = Rp105.000; subtotal 500 lembar = Rp185.000.\n3. Sisa biaya cetak pada tarif ketiga = Rp235.000 - Rp185.000 = Rp50.000, yang setara 50.000 / 250 = 200 lembar.\n4. Total lembar dicetak = 500 + 200 = 700 lembar (D). Opsi E (750) adalah jebakan jika lupa mengurangkan biaya administrasi Rp12.500.",
  },
  {
    id: "cpns26_tiu_qk_75",
    type: "TIU Perbandingan Kuantitatif",
    category: "Soal Cerita - Pertumbuhan Persentase Beruntun",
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
  cpns26_tiu_qk_26: () => (180 / 4 === 45 && 264 / 6 === 44 && 315 / 7 === 45 ? "c" : "invalid"),
  cpns26_tiu_qk_27: () => {
    const x = Math.round(2_000_000 * 0.7 * 0.9);
    const y = Math.round(2_000_000 * 0.62);
    const z = Math.round(2_000_000 * 0.8 * 0.8);
    return x === 1_260_000 && y === 1_240_000 && z === 1_280_000 && y < x && x < z ? "b" : "invalid";
  },
  cpns26_tiu_qk_28: () => {
    const p = 280 / 4;
    const q = 0.375 * 240;
    const r = (5 / 6) * 132;
    return p === 70 && q === 90 && r === 110 && p + r === 2 * q ? "a" : "invalid";
  },
  cpns26_tiu_qk_29: () => {
    const p = Math.sqrt(18) + Math.sqrt(8);
    const q = Math.sqrt(50);
    const r = Math.sqrt(26) + 2;
    return Math.abs(p - q) < 1e-12 && q < r ? "e" : "invalid";
  },
  cpns26_tiu_qk_30: () => {
    const x = 12 * 12;
    const y = 0.5 * 16 * 18;
    const z = 0.5 * (15 + 21) * 7.5;
    return x === 144 && y === 144 && z === 135 && z < x ? "d" : "invalid";
  },
  cpns26_tiu_qk_31: () => {
    const s1OnlyEven = [-4, -2, 0, 2, 4].every((n) => Math.abs(3 * n + 5) % 2 === 1) &&
      [-3, -1, 1, 3].every((n) => Math.abs(3 * n + 5) % 2 === 0);
    const s2BothParities = (2 * 2 + 2) % 2 === 0 && (3 * 3 + 3) % 2 === 0;
    return s1OnlyEven && s2BothParities ? "a" : "invalid";
  },
  cpns26_tiu_qk_32: () => {
    const s1Ambiguous = 11 + 0 === 11 && 6 + 5 === 11 && 2 * 11 - 6 * 0 !== 2 * 6 - 6 * 5;
    const s2Unique = [[7, 0], [10, 1], [-2, -3]].every(([x, y]) => x - 3 * y === 7 && 2 * x - 6 * y === 14);
    return s1Ambiguous && s2Unique ? "b" : "invalid";
  },
  cpns26_tiu_qk_33: () => {
    const s1Ambiguous = 2 * (12 + 9) === 42 && 2 * (11 + 10) === 42 && 12 * 9 !== 11 * 10;
    const combinedArea = (21 * 21 - 15 * 15) / 2;
    return s1Ambiguous && combinedArea === 108 ? "c" : "invalid";
  },
  cpns26_tiu_qk_34: () => {
    const mean1 = 34 / 2;
    const mean2 = 17;
    return mean1 === 17 && mean2 === 17 ? "d" : "invalid";
  },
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
  cpns26_tiu_qk_58: () => {
    const a0 = 40_000_000;
    const b0 = 60_000_000;
    const c0 = 80_000_000;
    const moveCA = 0.15 * c0;
    const moveBC = 0.1 * b0;
    const diff = c0 - moveCA + moveBC - (a0 + moveCA);
    return Math.abs(diff - 22_000_000) < 1e-6 ? "c" : "invalid";
  },
  cpns26_tiu_qk_59: () => ((126 / 9) * 15 === 210 ? "d" : "invalid"),
  cpns26_tiu_qk_60: () => {
    const c53 = (5 * 4 * 3) / (3 * 2 * 1);
    const c61 = 6;
    const c54 = 5;
    return c53 * c61 + c54 === 65 ? "b" : "invalid";
  },
  cpns26_tiu_qk_61: () => (Math.round(1_530_000 / 0.85) === 1_800_000 ? "a" : "invalid"),
  cpns26_tiu_qk_62: () => (5 * (50 * 0.98) * 14_000 === 3_430_000 ? "b" : "invalid"),
  cpns26_tiu_qk_63: () => (8 + 270 / (50 + 40) === 11 ? "c" : "invalid"),
  cpns26_tiu_qk_64: () => {
    const gap0 = 48 * 0.75;
    const gap1 = gap0 - (72 - 48) * 1;
    const t2 = gap1 / (60 - 48);
    const catchUpMins = 7 * 60 + 15 + (1 + t2) * 60;
    return catchUpMins === 9 * 60 + 15 && 48 * 2.75 === 72 + 60 ? "e" : "invalid";
  },
  cpns26_tiu_qk_65: () => {
    const k = (105 - 33) / 8;
    const diff = 5 * k - k;
    return k === 9 && diff === 36 ? "b" : "invalid";
  },
  cpns26_tiu_qk_66: () => {
    const sugar = 0.2 * 50;
    const newVol = sugar / 0.25;
    return 50 - newVol === 10 ? "a" : "invalid";
  },
  cpns26_tiu_qk_67: () => {
    const targetSell = (1_200_000 + 60_000) * 1.25;
    const label = targetSell / (0.8 * 0.9);
    return Math.abs(label - 2_187_500) < 1e-6 ? "d" : "invalid";
  },
  cpns26_tiu_qk_68: () => (5 * 7 * ((6 * 5) / 2) === 525 ? "a" : "invalid"),
  cpns26_tiu_qk_69: () => {
    const total = (9 * 8 * 7) / 6;
    const fav = ((5 * 4) / 2) * 4 + ((5 * 4 * 3) / 6);
    return total === 84 && fav === 50 && Math.abs(fav / total - 25 / 42) < 1e-12 ? "e" : "invalid";
  },
  cpns26_tiu_qk_70: () => (28 + 25 - (45 - 6) === 14 ? "e" : "invalid"),
  cpns26_tiu_qk_71: () => ((10 / 2) * (50_000 + 140_000) === 950_000 ? "a" : "invalid"),
  cpns26_tiu_qk_72: () => {
    const fence = 2 * (52 + 36) - 8;
    const lamps = fence / 4 + 1;
    const total = fence * 250_000 + lamps * 400_000;
    return fence === 168 && lamps === 43 && total === 59_200_000 ? "c" : "invalid";
  },
  cpns26_tiu_qk_73: () => {
    const headStartKm = 64 * 0.75;
    const remKm = 328 - headStartKm;
    const meetHrs = remKm / (64 + 76);
    const distFromQ = 76 * meetHrs;
    return meetHrs === 2 && distFromQ === 152 && headStartKm + 64 * meetHrs + distFromQ === 328 ? "c" : "invalid";
  },
  cpns26_tiu_qk_74: () => {
    const printBill = 247_500 - 12_500;
    const tier12 = 200 * 400 + 300 * 350;
    const tier3Sheets = (printBill - tier12) / 250;
    return 500 + tier3Sheets === 700 ? "d" : "invalid";
  },
  cpns26_tiu_qk_75: () => (Math.abs(1.25 * 1.2 - 1.5) < 1e-12 ? "e" : "invalid"),
};
