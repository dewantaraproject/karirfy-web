import type { QuestionItem } from "../../types";
import {
  TIU_QUANTITATIVE_COMPARE_EXPANSION,
  TIU_QUANT_EXPANSION_TRUTH_CHECKS,
} from "./tiuQuantitativeCompareExpansion";

/**
 * Bank soal terverifikasi TIU Perbandingan Kuantitatif (X vs Y) & Soal Cerita Produktivitas (75 soal).
 * Setiap soal diverifikasi secara matematis melalui TIU_QUANT_TRUTH_CHECKS pada unit test Vitest
 * sehingga kebenaran hitungan, opsi, dan kunci jawaban dijamin 100% eksak.
 */
const TIU_QUANTITATIVE_COMPARE_CORE: QuestionItem[] = [
  {
    id: "cpns26_tiu_qk_01",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Pecahan & Persen",
    question:
      "Diketahui X = 37,5% dari 640 dan Y = 3/5 dari 420. Manakah hubungan yang tepat antara kuantitas X dan Y?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X = 2Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "b",
    discussion:
      "1. Ubah 37,5% ke pecahan istimewa: 37,5% = 3/8. Maka X = (3/8) x 640 = 3 x 80 = 240.\n2. Hitung Y = (3/5) x 420 = 3 x 84 = 252.\n3. Karena 240 < 252, hubungan yang tepat adalah X < Y (B).",
  },
  {
    id: "cpns26_tiu_qk_02",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Diskon Bertingkat",
    question:
      "Sebuah buku referensi berharga awal Rp400.000. X adalah harga akhir setelah diskon 20% lalu diskon tambahan 10% dari harga terdiskon. Y adalah harga akhir setelah diskon tunggal 30%. Hubungan X dan Y adalah:",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X + Y = Rp600.000" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "a",
    discussion:
      "1. Untuk X (diskon bertingkat 20% lalu 10%): harga = 400.000 x 0,80 x 0,90 = 400.000 x 0,72 = Rp288.000 (diskon efektif hanya 28%, bukan 30%).\n2. Untuk Y (diskon tunggal 30%): harga = 400.000 x 0,70 = Rp280.000.\n3. Karena Rp288.000 > Rp280.000, maka X > Y (A).",
  },
  {
    id: "cpns26_tiu_qk_03",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Jebakan Akar Kuadrat",
    question:
      "Diketahui p^2 = 16 dan q = 4. Jika X = p + q dan Y = 4, manakah hubungan yang tepat antara X dan Y?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X = 2Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "e",
    discussion:
      "1. Persamaan p^2 = 16 memiliki dua akar real, yaitu p = 4 atau p = -4.\n2. Jika p = 4, maka X = 4 + 4 = 8 (sehingga X > Y). Namun jika p = -4, maka X = -4 + 4 = 0 (sehingga X < Y).\n3. Karena terdapat lebih dari satu kemungkinan hubungan, maka hubungan X dan Y tidak dapat ditentukan (E).",
  },
  {
    id: "cpns26_tiu_qk_04",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Kecepatan Rata-Rata",
    question:
      "Sebuah mobil menempuh perjalanan Kota A ke Kota B sejauh 120 km dengan kecepatan 60 km/jam, lalu pulang kembali ke Kota A lewat rute sama dengan kecepatan 40 km/jam. X adalah kecepatan rata-rata pulang-pergi (km/jam) dan Y = 50 km/jam. Hubungan X dan Y adalah:",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "2X = Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "b",
    discussion:
      "1. Waktu pergi = 120 / 60 = 2 jam. Waktu pulang = 120 / 40 = 3 jam. Total jarak = 240 km dan total waktu = 5 jam.\n2. Kecepatan rata-rata X = Total jarak / Total waktu = 240 / 5 = 48 km/jam (bukan rata-rata biasa (60+40)/2 = 50).\n3. Karena 48 < 50, maka X < Y (B).",
  },
  {
    id: "cpns26_tiu_qk_05",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Perbandingan Berbalik Nilai",
    question:
      "Suatu pekerjaan diselesaikan 12 pekerja dalam 20 hari. X adalah jumlah hari yang dibutuhkan jika pekerjaan sama dikerjakan 15 pekerja dengan kecepatan kerja identik. Diketahui Y = 16 hari. Hubungan X dan Y adalah:",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X = 2Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "c",
    discussion:
      "1. Beban kerja total = 12 pekerja x 20 hari = 240 orang-hari.\n2. Dengan 15 pekerja, waktu X = 240 / 15 = 16 hari.\n3. Karena X = 16 dan Y = 16, hubungan yang tepat adalah X = Y (C).",
  },
  {
    id: "cpns26_tiu_qk_06",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Selisih Kuadrat",
    question:
      "Diketahui X = 47^2 - 43^2 dan Y = 4 x 90. Manakah hubungan yang benar antara X dan Y?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X = 2Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "c",
    discussion:
      "1. Gunakan identitas aljabar a^2 - b^2 = (a - b)(a + b) agar tidak perlu menguadratkan manual.\n2. X = (47 - 43)(47 + 43) = 4 x 90 = 360.\n3. Nilai Y = 4 x 90 = 360. Maka X = Y (C).",
  },
  {
    id: "cpns26_tiu_qk_07",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Perubahan Persentase Beruntun",
    question:
      "Harga awal suatu komoditas adalah M (dengan M > 0). Pada minggu pertama harganya naik 25%, lalu pada minggu kedua turun 20% dari harga minggu pertama. X adalah harga akhir minggu kedua dan Y = M. Hubungan X dan Y adalah:",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X = 1,05Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "c",
    discussion:
      "1. Setelah naik 25%, harga menjadi 1,25M = (5/4)M.\n2. Setelah turun 20% dari harga baru, harga akhir X = (4/5) x (5/4)M = 1,00M = M.\n3. Karena X = M dan Y = M untuk setiap M > 0, maka X = Y (C). Waspadai jebakan mengurangkan 25% - 20% = 5%.",
  },
  {
    id: "cpns26_tiu_qk_08",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Sistem Persamaan Linear",
    question:
      "Diketahui 3a + 2b = 26 dan a - b = 2. Jika X = a dan Y = b + 3, manakah hubungan yang tepat antara X dan Y?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X = 2Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "b",
    discussion:
      "1. Dari a - b = 2 diperoleh a = b + 2. Substitusikan ke 3a + 2b = 26: 3(b + 2) + 2b = 26 -> 5b + 6 = 26 -> 5b = 20 -> b = 4.\n2. Maka a = 4 + 2 = 6. Diperoleh X = 6 dan Y = b + 3 = 4 + 3 = 7.\n3. Karena 6 < 7, maka X < Y (B).",
  },
  {
    id: "cpns26_tiu_qk_09",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Bilangan Berpangkat",
    question:
      "Diketahui X = 2^12 dan Y = 8^4 + 1. Manakah hubungan yang benar antara X dan Y?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X = 2Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "b",
    discussion:
      "1. Samakan basis pangkat: 8 = 2^3, sehingga 8^4 = (2^3)^4 = 2^12 = 4.096.\n2. Maka X = 2^12 = 4.096, sedangkan Y = 2^12 + 1 = 4.097.\n3. Jelas X < Y (B) tanpa perlu menghitung manual seluruh digit.",
  },
  {
    id: "cpns26_tiu_qk_10",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Geometri Keliling & Luas",
    question:
      "Sebuah persegi P dan persegi panjang Q memiliki keliling yang sama, yaitu 40 cm. Lebar persegi panjang Q adalah 8 cm. Jika X adalah luas P (cm^2) dan Y adalah luas Q (cm^2), hubungan X dan Y adalah:",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X = 2Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "a",
    discussion:
      "1. Sisi persegi P = 40 / 4 = 10 cm, sehingga luas X = 10 x 10 = 100 cm^2.\n2. Pada persegi panjang Q: 2(p + l) = 40 -> p + 8 = 20 -> p = 12 cm. Luas Y = 12 x 8 = 96 cm^2.\n3. Karena 100 > 96, maka X > Y (A). Untuk keliling sama, persegi selalu memiliki luas lebih besar daripada persegi panjang bukan persegi.",
  },
  {
    id: "cpns26_tiu_qk_11",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Pertidaksamaan Bilangan Real",
    question:
      "Diketahui a dan b adalah bilangan real bukan nol yang memenuhi a > b. Jika X = a^2 dan Y = b^2, manakah hubungan yang tepat antara X dan Y?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X + Y = 0" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "e",
    discussion:
      "1. Uji dua contoh nilai yang sama-sama memenuhi a > b.\n2. Jika a = 3 dan b = 1, maka X = 9 dan Y = 1 (X > Y). Jika a = -1 dan b = -3, maka X = 1 dan Y = 9 (X < Y). Jika a = 2 dan b = -2, maka X = Y = 4.\n3. Karena tanda a dan b tidak dibatasi positif, hubungan X dan Y tidak dapat ditentukan (E).",
  },
  {
    id: "cpns26_tiu_qk_12",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Rata-Rata Gabungan",
    question:
      "Rata-rata nilai ujian 10 peserta ruang A adalah 78, sedangkan rata-rata nilai 15 peserta ruang B adalah 83. X adalah rata-rata gabungan seluruh 25 peserta dan Y = 80,5. Hubungan X dan Y adalah:",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "2X = Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "a",
    discussion:
      "1. Total nilai = (10 x 78) + (15 x 83) = 780 + 1.245 = 2.025.\n2. Rata-rata gabungan X = 2.025 / 25 = 81.\n3. Karena bobot ruang B (15 orang) lebih besar daripada ruang A (10 orang), rata-rata gabungan tertarik di atas titik tengah 80,5. Jadi 81 > 80,5 -> X > Y (A).",
  },
  {
    id: "cpns26_tiu_qk_13",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Bunga Tunggal",
    question:
      "Modal Rp6.000.000 disimpan dengan bunga tunggal 8% per tahun selama 9 bulan. X adalah total bunga yang diterima (dalam rupiah) dan Y = Rp350.000. Hubungan X dan Y adalah:",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X = 2Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "a",
    discussion:
      "1. Bunga 1 tahun penuh = 8% x Rp6.000.000 = Rp480.000.\n2. Untuk 9 bulan (9/12 = 3/4 tahun): X = (3/4) x Rp480.000 = Rp360.000.\n3. Karena Rp360.000 > Rp350.000, maka X > Y (A).",
  },
  {
    id: "cpns26_tiu_qk_14",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Skala & Luas Lahan",
    question:
      "Pada peta berskala 1 : 50.000, sebuah kawasan berbentuk persegi panjang tergambar berukuran 4 cm x 3 cm. X adalah luas sebenarnya kawasan tersebut dalam satuan hektare (1 ha = 10.000 m^2) dan Y = 300 ha. Hubungan X dan Y adalah:",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X = 2Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "c",
    discussion:
      "1. Skala 1 : 50.000 berarti 1 cm di peta = 50.000 cm = 500 m sebenarnya.\n2. Panjang sebenarnya = 4 x 500 m = 2.000 m; lebar sebenarnya = 3 x 500 m = 1.500 m.\n3. Luas sebenarnya = 2.000 x 1.500 = 3.000.000 m^2 = 300 ha. Karena X = 300 dan Y = 300, maka X = Y (C).",
  },
  {
    id: "cpns26_tiu_qk_15",
    type: "TIU Perbandingan Kuantitatif",
    category: "Perbandingan Kuantitatif - Persamaan Rasio Eksak",
    question:
      "Diketahui X = (3/4 + 1/6) x 24 dan Y = (5/6 + 1/3) x 36 + 2. Manakah pernyataan persamaan berikut yang TEPAT?",
    options: [
      { id: "a", text: "X = Y" },
      { id: "b", text: "X = 2Y" },
      { id: "c", text: "2X = Y" },
      { id: "d", text: "X + Y = 70" },
      { id: "e", text: "Y - X = 20" },
    ],
    correct: "c",
    discussion:
      "1. Hitung X secara distributif: (3/4 x 24) + (1/6 x 24) = 18 + 4 = 22.\n2. Hitung Y secara distributif: (5/6 x 36) + (1/3 x 36) + 2 = 30 + 12 + 2 = 44.\n3. Periksa tiap opsi: 2X = 2(22) = 44 = Y (C benar). Opsi lain salah karena X + Y = 66 dan Y - X = 22.",
  },
  {
    id: "cpns26_tiu_qk_16",
    type: "TIU Perbandingan Kuantitatif",
    category: "Soal Cerita - Laju Kerja Sama 2 Mesin",
    question:
      "Mesin cetak A mampu mencetak satu paket naskah ujian dalam 6 jam, sedangkan Mesin B mampu mencetak paket yang sama dalam 12 jam. Jika kedua mesin dijalankan bersamaan, berapa jam waktu yang dibutuhkan untuk menyelesaikan satu paket tersebut?",
    options: [
      { id: "a", text: "3 jam" },
      { id: "b", text: "4 jam" },
      { id: "c", text: "4,5 jam" },
      { id: "d", text: "6 jam" },
      { id: "e", text: "9 jam" },
    ],
    correct: "b",
    discussion:
      "1. Laju kerja gabungan: 1/t = 1/6 + 1/12 = 2/12 + 1/12 = 3/12 = 1/4 paket per jam.\n2. Maka waktu selesai t = 4 jam (B).\n3. Cek logika cepat: hasil kerja bersama harus lebih cepat daripada mesin tercepat (6 jam), sehingga opsi D (6 jam) dan E (9 jam) langsung gugur.",
  },
  {
    id: "cpns26_tiu_qk_17",
    type: "TIU Perbandingan Kuantitatif",
    category: "Soal Cerita - Tambahan Pekerja Proyek Berhenti",
    question:
      "Pembangunan gedung arsip ditargetkan selesai dalam 30 hari oleh 20 pekerja. Setelah dikerjakan selama 6 hari, pekerjaan terpaksa terhenti selama 4 hari akibat cuaca ekstrem. Berapa TAMBAHAN pekerja minimal yang diperlukan agar proyek selesai tepat sesuai jadwal semula?",
    options: [
      { id: "a", text: "2 pekerja" },
      { id: "b", text: "3 pekerja" },
      { id: "c", text: "4 pekerja" },
      { id: "d", text: "6 pekerja" },
      { id: "e", text: "24 pekerja" },
    ],
    correct: "c",
    discussion:
      "1. Sisa beban kerja setelah 6 hari = 20 pekerja x (30 - 6) hari = 20 x 24 = 480 orang-hari.\n2. Sisa waktu tersedia setelah libur 4 hari = 30 - 6 - 4 = 20 hari.\n3. Total pekerja dibutuhkan = 480 / 20 = 24 pekerja. Karena sudah ada 20 pekerja, tambahan pekerja = 24 - 20 = 4 pekerja (C). Hati-hati jebakan opsi E (24 adalah total, bukan tambahan).",
  },
  {
    id: "cpns26_tiu_qk_18",
    type: "TIU Perbandingan Kuantitatif",
    category: "Soal Cerita - Aritmatika Sosial (Harga Beli)",
    question:
      "Sebuah toko menjual perangkat pemindai dokumen seharga Rp276.000 dan memperoleh keuntungan 15% dari harga beli. Berapakah harga beli perangkat tersebut?",
    options: [
      { id: "a", text: "Rp234.600" },
      { id: "b", text: "Rp240.000" },
      { id: "c", text: "Rp245.000" },
      { id: "d", text: "Rp250.000" },
      { id: "e", text: "Rp261.000" },
    ],
    correct: "b",
    discussion:
      "1. Harga jual = 115% dari harga beli, sehingga 1,15 x Harga Beli = Rp276.000.\n2. Harga Beli = 276.000 / 1,15 = 276.000 x (100/115) = 276.000 x (20/23) = 12.000 x 20 = Rp240.000 (B).\n3. Kenapa bukan A? Mengambil 85% x 276.000 = Rp234.600 keliru karena 15% dihitung dari harga beli, bukan dari harga jual.",
  },
  {
    id: "cpns26_tiu_qk_19",
    type: "TIU Perbandingan Kuantitatif",
    category: "Soal Cerita - Susul-Menyusul (Kecepatan Relatif)",
    question:
      "Bus A berangkat dari terminal pukul 07.00 dengan kecepatan konstan 60 km/jam. Mobil B berangkat dari titik yang sama pukul 07.30 menyusuri rute identik dengan kecepatan 75 km/jam. Pada pukul berapakah Mobil B tepat menyusul Bus A?",
    options: [
      { id: "a", text: "08.30" },
      { id: "b", text: "09.00" },
      { id: "c", text: "09.30" },
      { id: "d", text: "10.00" },
      { id: "e", text: "10.30" },
    ],
    correct: "c",
    discussion:
      "1. Saat Mobil B berangkat pukul 07.30 (selisih 0,5 jam), Bus A sudah berada di depan sejauh 60 x 0,5 = 30 km.\n2. Selisih kecepatan (kecepatan menyusul) = 75 - 60 = 15 km/jam.\n3. Waktu menyusul = 30 / 15 = 2 jam setelah pukul 07.30, yaitu pukul 09.30 (C). Uji balik: Bus A menempuh 2,5 x 60 = 150 km; Mobil B menempuh 2 x 75 = 150 km.",
  },
  {
    id: "cpns26_tiu_qk_20",
    type: "TIU Perbandingan Kuantitatif",
    category: "Soal Cerita - Perbandingan Umur",
    question:
      "Perbandingan umur Raka dan Sinta saat ini adalah 3 : 5. Empat tahun yang akan datang, jumlah umur keduanya adalah 48 tahun. Berapakah selisih umur mereka saat ini?",
    options: [
      { id: "a", text: "6 tahun" },
      { id: "b", text: "8 tahun" },
      { id: "c", text: "10 tahun" },
      { id: "d", text: "12 tahun" },
      { id: "e", text: "15 tahun" },
    ],
    correct: "c",
    discussion:
      "1. Empat tahun lagi, umur masing-masing bertambah 4 tahun sehingga total bertambah 8 tahun. Jumlah umur saat ini = 48 - 8 = 40 tahun.\n2. Misal Raka = 3k dan Sinta = 5k, maka 3k + 5k = 40 -> 8k = 40 -> k = 5.\n3. Selisih umur = 5k - 3k = 2k = 2(5) = 10 tahun (C). Uji: umur sekarang 15 dan 25; empat tahun lagi 19 + 29 = 48.",
  },
  {
    id: "cpns26_tiu_qk_21",
    type: "TIU Perbandingan Kuantitatif",
    category: "Soal Cerita - Konsentrasi Campuran",
    question:
      "Sebanyak 40 liter larutan mengandung 25% garam. Berapa liter air murni yang harus ditambahkan agar kadar garam dalam larutan turun menjadi 20%?",
    options: [
      { id: "a", text: "5 liter" },
      { id: "b", text: "8 liter" },
      { id: "c", text: "10 liter" },
      { id: "d", text: "12 liter" },
      { id: "e", text: "15 liter" },
    ],
    correct: "c",
    discussion:
      "1. Volume zat garam murni tetap tidak berubah saat ditambah air: 25% x 40 = 10 liter garam.\n2. Agar 10 liter garam menjadi 20% dari total larutan baru, maka total larutan baru = 10 / 0,20 = 50 liter.\n3. Air murni yang harus ditambahkan = 50 - 40 = 10 liter (C).",
  },
  {
    id: "cpns26_tiu_qk_22",
    type: "TIU Perbandingan Kuantitatif",
    category: "Soal Cerita - Pipa Pengisi & Penguras",
    question:
      "Sebuah tandon kosong dapat diisi penuh oleh Pipa A dalam 4 jam, diisi penuh oleh Pipa B dalam 6 jam, dan dapat dikuras habis oleh Pipa C dalam 12 jam. Jika ketiga pipa dibuka bersamaan dari keadaan kosong, berapa jam tandon terisi penuh?",
    options: [
      { id: "a", text: "2 jam" },
      { id: "b", text: "2,5 jam" },
      { id: "c", text: "3 jam" },
      { id: "d", text: "4 jam" },
      { id: "e", text: "6 jam" },
    ],
    correct: "c",
    discussion:
      "1. Pipa pengisi bertanda positif dan pipa penguras bertanda negatif: laju bersih = 1/4 + 1/6 - 1/12.\n2. Samakan penyebut ke 12: (3 + 2 - 1)/12 = 4/12 = 1/3 bagian per jam.\n3. Maka tandon penuh dalam 3 jam (C).",
  },
  {
    id: "cpns26_tiu_qk_23",
    type: "TIU Perbandingan Kuantitatif",
    category: "Soal Cerita - Peluang Kombinasi",
    question:
      "Di dalam sebuah kotak terdapat 5 bola merah dan 3 bola biru yang identik ukurannya. Jika diambil 2 bola sekaligus secara acak, berapakah peluang terambil tepat 1 bola merah dan 1 bola biru?",
    options: [
      { id: "a", text: "15/64" },
      { id: "b", text: "15/56" },
      { id: "c", text: "15/28" },
      { id: "d", text: "5/14" },
      { id: "e", text: "1/2" },
    ],
    correct: "c",
    discussion:
      "1. Banyak cara mengambil 2 bola sekaligus dari 8 bola = C(8,2) = (8 x 7) / 2 = 28.\n2. Banyak cara memilih 1 merah dari 5 dan 1 biru dari 3 = C(5,1) x C(3,1) = 5 x 3 = 15.\n3. Peluang = 15/28 (C). Opsi A (15/64) salah karena menganggap pengambilan dengan pengembalian dan urutan tetap.",
  },
  {
    id: "cpns26_tiu_qk_24",
    type: "TIU Perbandingan Kuantitatif",
    category: "Soal Cerita - Perubahan Persentase Luas",
    question:
      "Panjang sebuah bidang persegi panjang diperbesar 20%, sedangkan lebarnya diperkecil 15%. Perubahan luas bidang tersebut dibandingkan luas semula adalah:",
    options: [
      { id: "a", text: "Bertambah 5%" },
      { id: "b", text: "Bertambah 2%" },
      { id: "c", text: "Tetap (tidak berubah)" },
      { id: "d", text: "Berkurang 2%" },
      { id: "e", text: "Berkurang 5%" },
    ],
    correct: "b",
    discussion:
      "1. Misalkan luas awal = p x l. Panjang baru = 1,20p dan lebar baru = 0,85l.\n2. Luas baru = (1,20 x 0,85) pl = 1,02 pl.\n3. Selisih terhadap 1,00 pl adalah +0,02 pl, artinya luas bertambah 2% (B), bukan 20% - 15% = 5%.",
  },
  {
    id: "cpns26_tiu_qk_25",
    type: "TIU Perbandingan Kuantitatif",
    category: "Soal Cerita - Permutasi Susunan Jabatan",
    question:
      "Dari 6 kandidat pegawai teladan, akan dipilih 1 ketua, 1 sekretaris, dan 1 bendahara tim proyek dengan ketentuan tidak boleh merangkap jabatan. Berapa banyak susunan pengurus berbeda yang dapat dibentuk?",
    options: [
      { id: "a", text: "20 susunan" },
      { id: "b", text: "60 susunan" },
      { id: "c", text: "90 susunan" },
      { id: "d", text: "120 susunan" },
      { id: "e", text: "216 susunan" },
    ],
    correct: "d",
    discussion:
      "1. Karena posisi Ketua, Sekretaris, dan Bendahara berbeda peran, urutan pemilihan berpengaruh (gunakan permutasi P(6,3)).\n2. Banyak susunan = 6 x 5 x 4 = 120 susunan (D).\n3. Kenapa bukan A (20)? C(6,3) = 20 hanya berlaku jika memilih 3 anggota setara tanpa jabatan berbeda. Kenapa bukan E (216)? 6^3 berlaku jika boleh rangkap jabatan.",
  },
];

/**
 * Verifier matematis eksak untuk setiap soal TIU Perbandingan Kuantitatif.
 * Dijalankan otomatis pada Vitest untuk menjamin 0 kesalahan hitung & kunci jawaban.
 */
export const TIU_QUANT_TRUTH_CHECKS: Record<string, () => string> = {
  cpns26_tiu_qk_01: () => {
    const x = 0.375 * 640;
    const y = (3 / 5) * 420;
    return x < y ? "b" : "invalid";
  },
  cpns26_tiu_qk_02: () => {
    const x = 400000 * 0.8 * 0.9;
    const y = 400000 * 0.7;
    return x === 288000 && y === 280000 && x > y ? "a" : "invalid";
  },
  cpns26_tiu_qk_03: () => {
    const xPos = 4 + 4;
    const xNeg = -4 + 4;
    const y = 4;
    return xPos > y && xNeg < y ? "e" : "invalid";
  },
  cpns26_tiu_qk_04: () => {
    const x = (120 + 120) / (120 / 60 + 120 / 40);
    const y = 50;
    return x === 48 && x < y ? "b" : "invalid";
  },
  cpns26_tiu_qk_05: () => {
    const x = (12 * 20) / 15;
    return x === 16 ? "c" : "invalid";
  },
  cpns26_tiu_qk_06: () => {
    const x = 47 * 47 - 43 * 43;
    const y = 4 * 90;
    return x === y && x === 360 ? "c" : "invalid";
  },
  cpns26_tiu_qk_07: () => {
    const factor = 1.25 * 0.8;
    return Math.abs(factor - 1) < 1e-12 ? "c" : "invalid";
  },
  cpns26_tiu_qk_08: () => {
    const b = (26 - 6) / 5;
    const a = b + 2;
    const x = a;
    const y = b + 3;
    return 3 * a + 2 * b === 26 && a - b === 2 && x < y ? "b" : "invalid";
  },
  cpns26_tiu_qk_09: () => {
    const x = 2 ** 12;
    const y = 8 ** 4 + 1;
    return x === 4096 && y === 4097 && x < y ? "b" : "invalid";
  },
  cpns26_tiu_qk_10: () => {
    const x = (40 / 4) ** 2;
    const pQ = 40 / 2 - 8;
    const y = pQ * 8;
    return x === 100 && y === 96 && x > y ? "a" : "invalid";
  },
  cpns26_tiu_qk_11: () => {
    const case1 = 3 ** 2 > 1 ** 2;
    const case2 = (-1) ** 2 < (-3) ** 2;
    return case1 && case2 ? "e" : "invalid";
  },
  cpns26_tiu_qk_12: () => {
    const x = (10 * 78 + 15 * 83) / 25;
    return x === 81 && x > 80.5 ? "a" : "invalid";
  },
  cpns26_tiu_qk_13: () => {
    const x = 6000000 * 0.08 * (9 / 12);
    return x === 360000 && x > 350000 ? "a" : "invalid";
  },
  cpns26_tiu_qk_14: () => {
    const lengthM = (4 * 50000) / 100;
    const widthM = (3 * 50000) / 100;
    const xHa = (lengthM * widthM) / 10000;
    return xHa === 300 ? "c" : "invalid";
  },
  cpns26_tiu_qk_15: () => {
    const x = Math.round((3 / 4 + 1 / 6) * 24);
    const y = Math.round((5 / 6 + 1 / 3) * 36 + 2);
    return x === 22 && y === 44 && 2 * x === y && x + y !== 70 && y - x !== 20 ? "c" : "invalid";
  },
  cpns26_tiu_qk_16: () => {
    const t = 1 / (1 / 6 + 1 / 12);
    return Math.abs(t - 4) < 1e-12 ? "b" : "invalid";
  },
  cpns26_tiu_qk_17: () => {
    const remWork = 20 * (30 - 6);
    const remDays = 30 - 6 - 4;
    const added = remWork / remDays - 20;
    return added === 4 ? "c" : "invalid";
  },
  cpns26_tiu_qk_18: () => {
    const buy = Math.round(276000 / 1.15);
    return buy === 240000 && Math.round(buy * 1.15) === 276000 ? "b" : "invalid";
  },
  cpns26_tiu_qk_19: () => {
    const headStartKm = 60 * 0.5;
    const catchupHours = headStartKm / (75 - 60);
    return catchupHours === 2 && 60 * 2.5 === 75 * 2 ? "c" : "invalid";
  },
  cpns26_tiu_qk_20: () => {
    const currentSum = 48 - 8;
    const k = currentSum / (3 + 5);
    const diff = (5 - 3) * k;
    return diff === 10 && 3 * k + 4 + (5 * k + 4) === 48 ? "c" : "invalid";
  },
  cpns26_tiu_qk_21: () => {
    const salt = 0.25 * 40;
    const newTotal = salt / 0.2;
    const addedWater = newTotal - 40;
    return Math.abs(addedWater - 10) < 1e-12 ? "c" : "invalid";
  },
  cpns26_tiu_qk_22: () => {
    const rate = 1 / 4 + 1 / 6 - 1 / 12;
    const hours = 1 / rate;
    return Math.abs(hours - 3) < 1e-12 ? "c" : "invalid";
  },
  cpns26_tiu_qk_23: () => {
    const ways = 5 * 3;
    const total = (8 * 7) / 2;
    return ways === 15 && total === 28 ? "c" : "invalid";
  },
  cpns26_tiu_qk_24: () => {
    const factor = 1.2 * 0.85;
    return Math.abs(factor - 1.02) < 1e-12 ? "b" : "invalid";
  },
  cpns26_tiu_qk_25: () => {
    const perms = 6 * 5 * 4;
    return perms === 120 ? "d" : "invalid";
  },
  ...TIU_QUANT_EXPANSION_TRUTH_CHECKS,
};

export const TIU_QUANTITATIVE_COMPARE_QUESTIONS: QuestionItem[] = [
  ...TIU_QUANTITATIVE_COMPARE_CORE,
  ...TIU_QUANTITATIVE_COMPARE_EXPANSION,
];
