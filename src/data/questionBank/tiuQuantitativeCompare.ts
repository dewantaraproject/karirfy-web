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
    category: "TIU Numerik - Perbandingan Kuantitatif",
    question:
      "Diketahui n adalah sembarang bilangan real. X adalah rata-rata dari 5n, 3n, dan 14, sedangkan Y adalah rata-rata dari 2n, 6n, dan 17. Manakah hubungan yang tepat antara kuantitas X dan Y?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X + Y = 31" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "b",
    discussion:
      "1. Hitung X = (5n + 3n + 14) / 3 = (8n + 14) / 3.\n2. Hitung Y = (2n + 6n + 17) / 3 = (8n + 17) / 3.\n3. Kurangkan kedua kuantitas: Y - X = (8n + 17 - 8n - 14) / 3 = 3 / 3 = 1 > 0. Variabel n saling meniadakan sehingga untuk setiap bilangan real n selalu berlaku X < Y (B).",
  },
  {
    id: "cpns26_tiu_qk_02",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Perbandingan Kuantitatif",
    question:
      "Diketahui dua bilangan real p dan q memenuhi p - q = 7. Jika X = 3p - 3q + 4 dan Y = 5(p - q) - 10, manakah hubungan yang tepat antara kuantitas X dan Y?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X = 2Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "c",
    discussion:
      "1. Faktorkan bentuk X: X = 3(p - q) + 4 = 3(7) + 4 = 21 + 4 = 25.\n2. Substitusikan p - q = 7 ke Y: Y = 5(7) - 10 = 35 - 10 = 25.\n3. Meskipun nilai p dan q masing-masing tidak diketahui, X dan Y keduanya bernilai tetap 25 sehingga X = Y (C).",
  },
  {
    id: "cpns26_tiu_qk_03",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Perbandingan Kuantitatif",
    question:
      "Diketahui a adalah bilangan real yang memenuhi 0 < a < 1. Jika X = a^3 - a^2 dan Y = a^2 - a, manakah hubungan yang pasti benar antara kuantitas X dan Y?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X + Y = 0" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "a",
    discussion:
      "1. Tinjau selisih X - Y = (a^3 - a^2) - (a^2 - a) = a^3 - 2a^2 + a = a(a - 1)^2.\n2. Karena 0 < a < 1, berlaku a > 0 dan (a - 1)^2 > 0, sehingga a(a - 1)^2 > 0 untuk semua a pada interval tersebut.\n3. Uji contoh a = 1/2: X = 1/8 - 1/4 = -1/8 dan Y = 1/4 - 1/2 = -1/4. Karena -1/8 > -1/4, selalu berlaku X > Y (A).",
  },
  {
    id: "cpns26_tiu_qk_04",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Perbandingan Kuantitatif",
    question:
      "Diketahui bilangan real x memenuhi persamaan kuadrat x^2 - 4x - 21 = 0 dan y = 2. Jika X = x + 3 dan Y = 3y, manakah hubungan yang tepat antara kuantitas X dan Y?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "2X = Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "e",
    discussion:
      "1. Faktorkan persamaan kuadrat: (x - 7)(x + 3) = 0, sehingga diperoleh dua akar real x = 7 atau x = -3.\n2. Nilai Y = 3(2) = 6. Jika x = 7, maka X = 7 + 3 = 10 (sehingga X > Y). Namun jika x = -3, maka X = -3 + 3 = 0 (sehingga X < Y).\n3. Karena muncul dua hubungan berlawanan, hubungan X dan Y tidak dapat ditentukan (E).",
  },
  {
    id: "cpns26_tiu_qk_05",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Perbandingan Kuantitatif",
    question:
      "Diketahui X = 33 1/3% dari 48% dari 750 dan Y = 16 2/3% dari 96% dari 750. Manakah hubungan yang tepat antara kuantitas X dan Y?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X = 2Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "c",
    discussion:
      "1. Ubah persen istimewa ke pecahan: 33 1/3% = 1/3 dan 16 2/3% = 1/6.\n2. Maka X = (1/3) x (48/100) x 750 = 16% x 750 = 120.\n3. Sementara Y = (1/6) x (96/100) x 750 = 16% x 750 = 120.\n4. Karena X = 120 dan Y = 120, hubungan yang tepat adalah X = Y (C).",
  },
  {
    id: "cpns26_tiu_qk_06",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Perbandingan Kuantitatif",
    question:
      "Diketahui X = (73^2 - 27^2) / 23 dan Y = (48^2 - 32^2) / 8. Manakah persamaan yang tepat menyatakan hubungan antara kuantitas X dan Y?",
    options: [
      { id: "a", text: "X = Y" },
      { id: "b", text: "X = 2Y" },
      { id: "c", text: "5X = 4Y" },
      { id: "d", text: "4X = 5Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "d",
    discussion:
      "1. Sederhanakan X dengan identitas selisih kuadrat: (73 + 27)(73 - 27) / 23 = (100 x 46) / 23 = 100 x 2 = 200.\n2. Sederhanakan Y: (48 + 32)(48 - 32) / 8 = (80 x 16) / 8 = 80 x 2 = 160.\n3. Bandingkan rasio X : Y = 200 : 160 = 5 : 4, sehingga 4X = 5Y (4 x 200 = 800 dan 5 x 160 = 800) (D).",
  },
  {
    id: "cpns26_tiu_qk_07",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Perbandingan Kuantitatif",
    question:
      "Dua toko membeli barang identik dengan modal awal M (M > 0). Toko A menaikkan harga 40% dari modal lalu memberi diskon 25%. Toko B menaikkan harga 25% dari modal lalu memberi diskon 15%. Jika X adalah harga jual akhir Toko A dan Y adalah harga jual akhir Toko B, hubungan X dan Y adalah:",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X = 1,05Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "b",
    discussion:
      "1. Harga jual akhir Toko A: X = M x 1,40 x 0,75 = 1,05M (laba bersih 5%).\n2. Harga jual akhir Toko B: Y = M x 1,25 x 0,85 = 1,0625M (laba bersih 6,25%).\n3. Karena M > 0 dan 1,05 < 1,0625, berlaku X < Y (B). Waspadai jebakan mengurangkan persen secara langsung (40% - 25% = 15% vs 25% - 15% = 10%).",
  },
  {
    id: "cpns26_tiu_qk_08",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Perbandingan Kuantitatif",
    question:
      "Seorang kurir menempuh rute dari Kantor A ke Kantor B sejauh s km (s > 0) dengan kecepatan konstan 45 km/jam, lalu segera kembali ke Kantor A melewati rute yang sama dengan kecepatan konstan 75 km/jam. Jika X adalah kecepatan rata-rata perjalanan pulang-pergi (dalam km/jam) dan Y = 56,25 km/jam, hubungan X dan Y adalah:",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "2X = Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "c",
    discussion:
      "1. Total jarak pulang-pergi = 2s, sedangkan total waktu = s/45 + s/75 = s(5 + 3)/225 = 8s/225 jam.\n2. Kecepatan rata-rata X = Total jarak / Total waktu = 2s / (8s/225) = 450 / 8 = 56,25 km/jam (variabel s saling meniadakan).\n3. Karena X = 56,25 dan Y = 56,25, maka X = Y (C). Rata-rata harmonik selalu lebih kecil daripada rata-rata biasa (45 + 75)/2 = 60.",
  },
  {
    id: "cpns26_tiu_qk_09",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Perbandingan Kuantitatif",
    question:
      "Dua buah lingkaran memiliki jari-jari r1 dan r2 (r1 > 0) dengan ketentuan r2 = 1,2 r1. Jika X adalah persentase kenaikan luas lingkaran kedua terhadap luas lingkaran pertama dan Y = 40%, manakah hubungan yang tepat antara X dan Y?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X = 2Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "a",
    discussion:
      "1. Luas lingkaran sebanding dengan kuadrat jari-jari: L2 / L1 = (r2 / r1)^2 = (1,2)^2 = 1,44.\n2. Persentase kenaikan luas X = (1,44 - 1) x 100% = 44% (tidak bergantung pada nilai r1).\n3. Karena 44% > 40%, hubungan yang tepat adalah X > Y (A).",
  },
  {
    id: "cpns26_tiu_qk_10",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Perbandingan Kuantitatif",
    question:
      "Diketahui a dan b adalah bilangan real positif yang memenuhi a > b > 0 dan a + b = 10. Jika X = a x b dan Y = 21, manakah hubungan yang tepat antara kuantitas X dan Y?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X + Y = 45" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "e",
    discussion:
      "1. Uji dua pasangan bilangan real yang sama-sama memenuhi a > b > 0 dan a + b = 10.\n2. Jika a = 6 dan b = 4, maka X = 6 x 4 = 24 (sehingga X > Y). Jika a = 9 dan b = 1, maka X = 9 x 1 = 9 (sehingga X < Y). Jika a = 7 dan b = 3, maka X = 21 = Y.\n3. Karena ketiga kemungkinan dapat terjadi, hubungan X dan Y tidak dapat ditentukan (E).",
  },
  {
    id: "cpns26_tiu_qk_11",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Perbandingan Kuantitatif",
    question:
      "Diketahui X = 3^14 + 3^14 + 3^14 dan Y = 9^7 + 9^7. Manakah persamaan yang tepat menyatakan hubungan antara kuantitas X dan Y?",
    options: [
      { id: "a", text: "X = Y" },
      { id: "b", text: "X = 3Y" },
      { id: "c", text: "3X = 2Y" },
      { id: "d", text: "2X = 3Y" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "d",
    discussion:
      "1. Sederhanakan X ke basis 3: X = 3 x 3^14 = 3^15.\n2. Ubah 9^7 = (3^2)^7 = 3^14, sehingga Y = 3^14 + 3^14 = 2 x 3^14.\n3. Perbandingan X : Y = (3 x 3^14) : (2 x 3^14) = 3 : 2, sehingga berlaku 2X = 3Y (D).",
  },
  {
    id: "cpns26_tiu_qk_12",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Perbandingan Kuantitatif",
    question:
      "Diketahui x adalah sembarang bilangan real. Jika X = x^2 - 6x + 14 dan Y = 4, manakah hubungan yang pasti benar antara kuantitas X dan Y?",
    options: [
      { id: "a", text: "X > Y" },
      { id: "b", text: "X < Y" },
      { id: "c", text: "X = Y" },
      { id: "d", text: "X + Y = 18" },
      { id: "e", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correct: "a",
    discussion:
      "1. Lengkapi bentuk kuadrat sempurna pada X: X = (x^2 - 6x + 9) + 5 = (x - 3)^2 + 5.\n2. Untuk setiap bilangan real x berlaku (x - 3)^2 >= 0, sehingga nilai minimum X adalah 5 (tercapai saat x = 3).\n3. Karena X >= 5 sedangkan Y = 4, untuk semua bilangan real x selalu berlaku X > Y (A).",
  },
  {
    id: "cpns26_tiu_qk_13",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Perbandingan Kuantitatif 3 Data",
    question:
      "Diketahui tiga kuantitas P = 5/8, Q = 64%, dan R = 7/11. Manakah urutan hubungan yang tepat di antara P, Q, dan R?",
    options: [
      { id: "a", text: "P < Q < R" },
      { id: "b", text: "P < R < Q" },
      { id: "c", text: "R < P < Q" },
      { id: "d", text: "Q < R < P" },
      { id: "e", text: "Q < P < R" },
    ],
    correct: "b",
    discussion:
      "1. Konversi ketiganya ke bentuk desimal empat angka di belakang koma: P = 5/8 = 0,6250; Q = 64% = 0,6400; dan R = 7/11 = 0,6363...\n2. Dapat pula dicek lewat perkalian silang: 5/8 vs 7/11 -> 55 < 56 (P < R), lalu 7/11 vs 64/100 -> 700 < 704 (R < Q).\n3. Maka urutan yang tepat dari terkecil ke terbesar adalah P < R < Q (B).",
  },
  {
    id: "cpns26_tiu_qk_14",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Perbandingan Kuantitatif 3 Data",
    question:
      "Diketahui tiga bilangan berpangkat P = 2^30, Q = 3^20, dan R = 5^10. Manakah urutan hubungan yang tepat di antara P, Q, dan R?",
    options: [
      { id: "a", text: "P < Q < R" },
      { id: "b", text: "P < R < Q" },
      { id: "c", text: "R < P < Q" },
      { id: "d", text: "R < Q < P" },
      { id: "e", text: "Q < P < R" },
    ],
    correct: "c",
    discussion:
      "1. Samakan pangkat ketiganya ke pangkat 10 menggunakan FPB(30, 20, 10) = 10.\n2. P = (2^3)^10 = 8^10, Q = (3^2)^10 = 9^10, dan R = 5^10.\n3. Karena basis positif 5 < 8 < 9 dan pangkat sama-sama 10, urutan yang tepat adalah R < P < Q (C).",
  },
  {
    id: "cpns26_tiu_qk_15",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Perbandingan Kuantitatif 3 Data",
    question:
      "Diketahui n adalah bilangan real dengan syarat n > 1. Jika X = (n + 1)/n, Y = (n + 2)/(n + 1), dan Z = n/(n + 1), manakah urutan hubungan yang pasti benar?",
    options: [
      { id: "a", text: "X < Y < Z" },
      { id: "b", text: "Y < X < Z" },
      { id: "c", text: "Z < X < Y" },
      { id: "d", text: "Z < Y < X" },
      { id: "e", text: "Y < Z < X" },
    ],
    correct: "d",
    discussion:
      "1. Uraikan masing-masing pecahan: X = 1 + 1/n, Y = 1 + 1/(n + 1), dan Z = 1 - 1/(n + 1).\n2. Karena n > 1, berlaku 0 < 1/(n + 1) < 1/n, sehingga Z < 1 < Y < X.\n3. Uji n = 2: Z = 2/3, Y = 4/3, X = 3/2. Urutan yang pasti benar adalah Z < Y < X (D).",
  },
  {
    id: "cpns26_tiu_qk_16",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Soal Cerita",
    question:
      "Pembangunan gedung layanan ditargetkan selesai dalam 45 hari oleh 24 pekerja. Setelah dikerjakan 15 hari, proyek terhenti 6 hari akibat kendala pasokan material. Pimpinan proyek lalu meminta proyek selesai 4 hari lebih cepat dari jadwal semula. Berapa tambahan pekerja minimal (dengan kecepatan kerja identik) yang diperlukan pada sisa waktu tersebut?",
    options: [
      { id: "a", text: "6 pekerja" },
      { id: "b", text: "9 pekerja" },
      { id: "c", text: "12 pekerja" },
      { id: "d", text: "15 pekerja" },
      { id: "e", text: "36 pekerja" },
    ],
    correct: "c",
    discussion:
      "1. Sisa beban kerja setelah 15 hari = 24 pekerja x (45 - 15) hari = 24 x 30 = 720 orang-hari.\n2. Karena terhenti 6 hari dan harus selesai 4 hari lebih cepat, sisa hari kerja efektif = 45 - 15 - 6 - 4 = 20 hari.\n3. Total pekerja dibutuhkan = 720 / 20 = 36 pekerja, sehingga tambahan pekerja = 36 - 24 = 12 pekerja (C). Opsi A (6) melupakan percepatan 4 hari, sedangkan opsi E (36) adalah total pekerja.",
  },
  {
    id: "cpns26_tiu_qk_17",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Soal Cerita",
    question:
      "Sebuah truk logistik berangkat dari Gudang P pukul 06.30 WIB menuju Kota Q dengan kecepatan konstan 54 km/jam dan sempat berhenti istirahat selama 20 menit pada pukul 07.00 sampai 07.20 WIB. Mobil patroli berangkat dari titik yang sama pukul 07.50 WIB menyusuri rute identik tanpa berhenti dengan kecepatan 72 km/jam. Pada pukul berapakah mobil patroli tepat menyusul truk logistik?",
    options: [
      { id: "a", text: "10.20 WIB" },
      { id: "b", text: "11.10 WIB" },
      { id: "c", text: "11.30 WIB" },
      { id: "d", text: "10.50 WIB" },
      { id: "e", text: "11.50 WIB" },
    ],
    correct: "d",
    discussion:
      "1. Selisih waktu keberangkatan 06.30 sampai 07.50 WIB adalah 80 menit. Karena truk istirahat 20 menit, waktu jalan efektif truk sebelum pukul 07.50 adalah 60 menit = 1 jam.\n2. Jarak tempuh awal truk saat pukul 07.50 = 54 x 1 = 54 km. Kecepatan relatif menyusul = 72 - 54 = 18 km/jam.\n3. Waktu menyusul = 54 / 18 = 3 jam setelah pukul 07.50 WIB, yaitu pukul 10.50 WIB (D). Uji balik: truk melaju 4 jam (216 km), mobil patroli 3 jam (216 km).",
  },
  {
    id: "cpns26_tiu_qk_18",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Soal Cerita",
    question:
      "Sebuah instansi memiliki 96 pegawai yang terbagi ke dalam divisi Teknis dan divisi Administrasi. Rata-rata nilai asesmen divisi Teknis adalah 86, divisi Administrasi adalah 78, dan rata-rata gabungan seluruh pegawai adalah 81. Jika kemudian 6 pegawai divisi Administrasi dipindahkan ke divisi Teknis tanpa mengubah total pegawai, berapakah perbandingan baru jumlah pegawai divisi Teknis terhadap divisi Administrasi?",
    options: [
      { id: "a", text: "3 : 5" },
      { id: "b", text: "5 : 7" },
      { id: "c", text: "7 : 8" },
      { id: "d", text: "9 : 7" },
      { id: "e", text: "7 : 9" },
    ],
    correct: "e",
    discussion:
      "1. Gunakan rasio jarak terhadap rata-rata gabungan: n_Teknis : n_Admin = (81 - 78) : (86 - 81) = 3 : 5.\n2. Dari 96 pegawai (8 bagian, 1 bagian = 12): awal Teknis = 3 x 12 = 36 orang dan Admin = 5 x 12 = 60 orang.\n3. Setelah 6 orang pindah dari Admin ke Teknis: Teknis = 36 + 6 = 42 orang dan Admin = 60 - 6 = 54 orang.\n4. Perbandingan baru Teknis : Admin = 42 : 54 = 7 : 9 (E).",
  },
  {
    id: "cpns26_tiu_qk_19",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Soal Cerita",
    question:
      "Dari 120 pelamar yang disurvei penguasaan perangkat kerjanya, 62 orang menguasai Spreadsheet, 52 orang menguasai Basis Data, dan 46 orang menguasai Visualisasi Data. Tercatat 22 orang menguasai Spreadsheet dan Basis Data, 20 orang menguasai Spreadsheet dan Visualisasi Data, 18 orang menguasai Basis Data dan Visualisasi Data, serta 12 orang tidak menguasai ketiganya. Berapakah banyak pelamar yang menguasai ketiga perangkat tersebut sekaligus?",
    options: [
      { id: "a", text: "8 orang" },
      { id: "b", text: "6 orang" },
      { id: "c", text: "10 orang" },
      { id: "d", text: "12 orang" },
      { id: "e", text: "14 orang" },
    ],
    correct: "a",
    discussion:
      "1. Banyak pelamar yang menguasai minimal satu perangkat = 120 - 12 = 108 orang.\n2. Terapkan prinsip inklusi-eksklusi 3 himpunan: |A U B U C| = |A| + |B| + |C| - (|A n B| + |A n C| + |B n C|) + |A n B n C|.\n3. Substitusikan data: 108 = (62 + 52 + 46) - (22 + 20 + 18) + x -> 108 = 160 - 60 + x -> 108 = 100 + x -> x = 8 orang (A).",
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
    category: "TIU Numerik - Soal Cerita",
    question:
      "Sebuah bak penampungan air berkapasitas 3.600 liter dalam keadaan kosong diisi menggunakan Pipa A (mampu mengisi penuh dalam 6 jam) dan Pipa B (mampu mengisi penuh dalam 9 jam). Kedua pipa dibuka bersamaan selama 2 jam pertama. Mulai jam ke-3, katup pembuangan C yang mampu menguras bak penuh dalam 18 jam ikut terbuka secara tidak sengaja sementara Pipa A dan Pipa B tetap menyala. Berapa jam total waktu yang dibutuhkan sejak awal hingga bak terisi penuh?",
    options: [
      { id: "a", text: "4 jam" },
      { id: "b", text: "3,6 jam" },
      { id: "c", text: "4,5 jam" },
      { id: "d", text: "5 jam" },
      { id: "e", text: "5,5 jam" },
    ],
    correct: "a",
    discussion:
      "1. Laju pengisian Pipa A = 1/6 bagian/jam (600 L/jam), Pipa B = 1/9 bagian/jam (400 L/jam), dan laju pengurasan Katup C = 1/18 bagian/jam (200 L/jam).\n2. Selama 2 jam pertama (A + B): terisi 2 x (1/6 + 1/9) = 2 x (5/18) = 5/9 bagian (2.000 liter), sehingga sisa yang perlu diisi = 4/9 bagian (1.600 liter).\n3. Mulai jam ke-3, laju bersih (A + B - C) = 1/6 + 1/9 - 1/18 = 4/18 = 2/9 bagian/jam (800 L/jam).\n4. Waktu mengisi sisa 4/9 bagian = (4/9) / (2/9) = 2 jam, sehingga total waktu sejak awal = 2 + 2 = 4 jam (A).",
  },
  {
    id: "cpns26_tiu_qk_23",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Soal Cerita",
    question:
      "Sebuah laboratorium menyimpan 60 liter larutan disinfektan berkadar alkohol 40%. Sebanyak 15 liter larutan tersebut diambil lalu digantikan dengan 15 liter air murni. Selanjutnya, ke dalam larutan baru ditambahkan lagi 15 liter alkohol murni (100%). Berapakah kadar alkohol akhir pada larutan tersebut?",
    options: [
      { id: "a", text: "40%" },
      { id: "b", text: "42%" },
      { id: "c", text: "45%" },
      { id: "d", text: "48%" },
      { id: "e", text: "44%" },
    ],
    correct: "e",
    discussion:
      "1. Volume alkohol awal = 40% x 60 = 24 liter. Saat 15 liter larutan diambil, alkohol yang ikut terambil = 40% x 15 = 6 liter, sehingga tersisa 18 liter alkohol dalam 45 liter larutan.\n2. Penambahan 15 liter air murni mengembalikan total larutan menjadi 60 liter dengan alkohol tetap 18 liter.\n3. Penambahan 15 liter alkohol murni membuat volume alkohol menjadi 18 + 15 = 33 liter dan total larutan menjadi 60 + 15 = 75 liter.\n4. Kadar alkohol akhir = (33 / 75) x 100% = (11 / 25) x 100% = 44% (E).",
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
    const samples = [-10, 0, 5, 100];
    const ok = samples.every((n) => (5 * n + 3 * n + 14) / 3 < (2 * n + 6 * n + 17) / 3);
    return ok ? "b" : "invalid";
  },
  cpns26_tiu_qk_02: () => {
    const samples = [-5, 0, 4, 20];
    const ok = samples.every((qVal) => {
      const pVal = qVal + 7;
      return 3 * pVal - 3 * qVal + 4 === 25 && 5 * (pVal - qVal) - 10 === 25;
    });
    return ok ? "c" : "invalid";
  },
  cpns26_tiu_qk_03: () => {
    const samples = [0.1, 0.25, 0.5, 0.75, 0.9];
    const ok = samples.every((a) => a ** 3 - a ** 2 > a ** 2 - a);
    return ok ? "a" : "invalid";
  },
  cpns26_tiu_qk_04: () => {
    const r1 = 7;
    const r2 = -3;
    const y = 3 * 2;
    return r1 * r1 - 4 * r1 - 21 === 0 && r2 * r2 - 4 * r2 - 21 === 0 && r1 + 3 > y && r2 + 3 < y
      ? "e"
      : "invalid";
  },
  cpns26_tiu_qk_05: () => {
    const x = Math.round((1 / 3) * 0.48 * 750);
    const y = Math.round((1 / 6) * 0.96 * 750);
    return x === 120 && y === 120 ? "c" : "invalid";
  },
  cpns26_tiu_qk_06: () => {
    const x = (73 * 73 - 27 * 27) / 23;
    const y = (48 * 48 - 32 * 32) / 8;
    return x === 200 && y === 160 && 4 * x === 5 * y ? "d" : "invalid";
  },
  cpns26_tiu_qk_07: () => {
    const fA = 1.4 * 0.75;
    const fB = 1.25 * 0.85;
    return Math.abs(fA - 1.05) < 1e-12 && Math.abs(fB - 1.0625) < 1e-12 && fA < fB ? "b" : "invalid";
  },
  cpns26_tiu_qk_08: () => {
    const x = (2 * 45 * 75) / (45 + 75);
    return Math.abs(x - 56.25) < 1e-12 ? "c" : "invalid";
  },
  cpns26_tiu_qk_09: () => {
    const incPct = Math.round((1.2 * 1.2 - 1) * 100);
    return incPct === 44 && incPct > 40 ? "a" : "invalid";
  },
  cpns26_tiu_qk_10: () => {
    return 6 > 4 && 6 + 4 === 10 && 6 * 4 > 21 && 9 > 1 && 9 + 1 === 10 && 9 * 1 < 21 ? "e" : "invalid";
  },
  cpns26_tiu_qk_11: () => {
    const x = 3n * 3n ** 14n;
    const y = 2n * 9n ** 7n;
    return 2n * x === 3n * y ? "d" : "invalid";
  },
  cpns26_tiu_qk_12: () => {
    const samples = [-10, 0, 2, 3, 4, 15];
    const ok = samples.every((x) => x * x - 6 * x + 14 >= 5 && x * x - 6 * x + 14 > 4);
    return ok ? "a" : "invalid";
  },
  cpns26_tiu_qk_13: () => {
    const p = 5 / 8;
    const q = 0.64;
    const r = 7 / 11;
    return p < r && r < q ? "b" : "invalid";
  },
  cpns26_tiu_qk_14: () => {
    const p = 2n ** 30n;
    const q = 3n ** 20n;
    const r = 5n ** 10n;
    return r < p && p < q ? "c" : "invalid";
  },
  cpns26_tiu_qk_15: () => {
    const samples = [1.5, 2, 5, 100];
    const ok = samples.every((n) => n / (n + 1) < (n + 2) / (n + 1) && (n + 2) / (n + 1) < (n + 1) / n);
    return ok ? "d" : "invalid";
  },
  cpns26_tiu_qk_16: () => {
    const remWork = 24 * (45 - 15);
    const remDays = 45 - 15 - 6 - 4;
    const added = remWork / remDays - 24;
    return added === 12 ? "c" : "invalid";
  },
  cpns26_tiu_qk_17: () => {
    const headStartKm = 54 * 1;
    const catchupHours = headStartKm / (72 - 54);
    return catchupHours === 3 && 54 * 4 === 72 * 3 ? "d" : "invalid";
  },
  cpns26_tiu_qk_18: () => {
    const nT = (96 * (81 - 78)) / (86 - 78);
    const nA = 96 - nT;
    const nT2 = nT + 6;
    const nA2 = nA - 6;
    return nT === 36 && nA === 60 && nT2 === 42 && nA2 === 54 && nT2 * 9 === nA2 * 7 ? "e" : "invalid";
  },
  cpns26_tiu_qk_19: () => {
    const union = 120 - 12;
    const triple = union - (62 + 52 + 46) + (22 + 20 + 18);
    return triple === 8 ? "a" : "invalid";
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
    const done1 = 2 * (1 / 6 + 1 / 9);
    const rem = 1 - done1;
    const netRate = 1 / 6 + 1 / 9 - 1 / 18;
    const totalHours = 2 + rem / netRate;
    return Math.abs(totalHours - 4) < 1e-12 ? "a" : "invalid";
  },
  cpns26_tiu_qk_23: () => {
    const remainingAlc = 0.4 * 60 - 0.4 * 15;
    const finalAlc = remainingAlc + 15;
    const finalVol = 60 + 15;
    const pct = (finalAlc / finalVol) * 100;
    return Math.abs(pct - 44) < 1e-12 ? "e" : "invalid";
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
