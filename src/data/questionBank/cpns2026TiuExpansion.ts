import type { Cpns2026RawQuestion } from "./cpns2026Questions";

/**
 * Ekspansi 36 soal HOTS TIU SKD CPNS 2026 (KepmenPANRB No. 674 Tahun 2026):
 * - 6 Memperkuat & Memperlemah Argumen (cpns26_tiu_arg_01..06)
 * - 6 Analitis Rute & Jalur Graf Arah (cpns26_tiu_rute_01..06)
 * - 6 Berhitung Perkalian & Pembagian Setara (cpns26_tiu_setara_01..06)
 * - 6 Pola Bilangan Tabel 3-Baris Terkunci (cpns26_tiu_tabel_01..06)
 * - 6 Kecukupan Data 3 Ranah: Aljabar, Bilangan, Cerita (cpns26_tiu_kd_01..06)
 * - 6 Soal Cerita: Tabel Pernyataan & Kombinasi Optimal (cpns26_tiu_opt_01..06)
 */
export const CPNS_2026_TIU_EXPANSION_QUESTIONS: Cpns2026RawQuestion[] = [
  // === 1. MEMPERKUAT & MEMPERLEMAH ARGUMEN (6 SOAL) ===
  {
    id: "cpns26_tiu_arg_01",
    type: "Logical Reasoning",
    category: "TIU Verbal - Memperkuat Argumen",
    question:
      "Dinas Perhubungan menyimpulkan bahwa pemasangan lampu lalu lintas adaptif berbasis sensor antrean di 12 persimpangan utama merupakan faktor utama yang memangkas waktu tempuh bus kota sebesar 28% dalam enam bulan terakhir. Pernyataan manakah yang paling memperkuat simpulan tersebut?",
    options: [
      { id: "a", text: "Tarif bus kota tidak mengalami kenaikan selama periode enam bulan evaluasi berjalan." },
      { id: "b", text: "Koridor lain dengan armada baru namun tanpa sensor antrean tidak mencatat penurunan waktu tempuh." },
      { id: "c", text: "Sebagian besar pengemudi bus kota telah mengikuti pelatihan keselamatan berkendara tahun lalu." },
      { id: "d", text: "Jumlah halte transit di sepanjang koridor utama ditambah dua titik untuk kenyamanan penumpang." },
      { id: "e", text: "Pemerintah daerah berencana memperluas pemasangan sensor ke sepuluh persimpangan pinggiran." },
    ],
    correct: "b",
    discussion:
      "1. Klaim inti menghubungkan pemasangan sensor antrean dengan penurunan waktu tempuh 28%.\n2. Pilihan B paling memperkuat karena menghadirkan kelompok pembanding (koridor tanpa sensor) yang tidak mengalami penurunan waktu tempuh, sehingga menyingkirkan faktor armada baru sebagai penyebab utama.\n3. Pilihan A, C, D, dan E tidak menguji hubungan kausal antara sensor adaptif dan kecepatan bus.",
  },
  {
    id: "cpns26_tiu_arg_02",
    type: "Verbal Reasoning",
    category: "TIU Verbal - Memperkuat Argumen",
    question:
      "Kementerian Kesehatan menyatakan bahwa peralihan antrean pendaftaran puskesmas ke aplikasi daring mempercepat waktu tunggu pasien di poliklinik umum dari 45 menit menjadi 18 menit. Manakah data lapangan berikut yang paling memperkuat argumen tersebut?",
    options: [
      { id: "a", text: "Jumlah tenaga administrasi di loket pendaftaran tetap sama seperti sebelum aplikasi diluncurkan." },
      { id: "b", text: "Tingkat kepuasan pasien terhadap kebersihan ruang tunggu meningkat setelah renovasi gedung selesai." },
      { id: "c", text: "Sebanyak 80% pengunjung puskesmas merupakan peserta jaminan kesehatan yang rutin berobat tiap bulan." },
      { id: "d", text: "Waktu tunggu pasien kembali melonjak ke 43 menit pada pekan ketika sistem aplikasi mengalami gangguan." },
      { id: "e", text: "Beberapa klinik swasta di wilayah kecamatan yang sama juga mulai mengembangkan layanan daftar daring." },
    ],
    correct: "d",
    discussion:
      "1. Argumen menyatakan aplikasi daring adalah penyebab turunnya waktu tunggu dari 45 menjadi 18 menit.\n2. Pilihan D paling memperkuat lewat bukti uji ketiadaan sebab: saat aplikasi terganggu, waktu tunggu langsung kembali ke 43 menit, menunjukkan faktor aplikasi benar-benar menentukan kecepatan layanan.\n3. Pilihan A hanya menunjukkan kondisi staf tetap, sedangkan B, C, dan E tidak membuktikan peran aplikasi.",
  },
  {
    id: "cpns26_tiu_arg_03",
    type: "Logical Reasoning",
    category: "TIU Verbal - Memperkuat Argumen",
    question:
      "Tim kajian pertanian daerah menyimpulkan bahwa pemberian subsidi pupuk organik cair kepada petani padi di Kabupaten Timur secara langsung meningkatkan hasil panen rata-rata sebesar 1,2 ton per hektare pada musim tanam tahun ini. Fakta manakah yang paling memperkuat argumen tersebut?",
    options: [
      { id: "a", text: "Curah hujan, varietas benih, dan pola irigasi tahun ini identik dengan tiga musim sebelumnya." },
      { id: "b", text: "Harga jual gabah kering panen di tingkat petani naik sepuluh persen dibanding tahun lalu." },
      { id: "c", text: "Pemerintah kabupaten mengalokasikan anggaran penyuluhan pertanian lebih besar untuk kelompok tani." },
      { id: "d", text: "Luas lahan sawah produktif di Kabupaten Timur tidak mengalami penyusutan dalam lima tahun terakhir." },
      { id: "e", text: "Produsen pupuk organik lokal memperluas kapasitas pabrik untuk memenuhi permintaan daerah lain." },
    ],
    correct: "a",
    discussion:
      "1. Simpulan mengklaim subsidi pupuk organik cair sebagai penyebab langsung kenaikan panen 1,2 ton/ha.\n2. Pilihan A paling memperkuat karena mengisolasi variabel pengganggu utama pertanian (curah hujan, benih, irigasi) yang ternyata konstan, sehingga kenaikan panen lebih kuat dikaitkan dengan pupuk organik cair.\n3. Pilihan B, C, D, dan E tidak menyingkirkan faktor alam maupun teknis lain.",
  },
  {
    id: "cpns26_tiu_arg_04",
    type: "Verbal Reasoning",
    category: "TIU Verbal - Memperlemah Argumen",
    question:
      "Pengelola perpustakaan kota berargumen bahwa penambahan jam buka hingga pukul 21.00 berhasil meningkatkan minat baca masyarakat karena jumlah pengunjung harian naik 40% selama tiga bulan terakhir. Fakta manakah yang paling memperlemah argumen tersebut?",
    options: [
      { id: "a", text: "Biaya operasional listrik dan pendingin ruangan meningkat dua puluh persen sejak jam buka ditambah." },
      { id: "b", text: "Koleksi buku fiksi dan referensi ilmiah di rak utama baru ditata ulang agar mudah ditemukan." },
      { id: "c", text: "Sebagian pustakawan harus dibagi ke dalam dua jadwal kerja bergiliran setiap hari kerja." },
      { id: "d", text: "Pengelola perpustakaan juga meluncurkan program kartu anggota digital yang gratis bagi pelajar." },
      { id: "e", text: "Sebanyak 85% pengunjung tambahan datang hanya memakai internet gratis tanpa meminjam atau membaca buku." },
    ],
    correct: "e",
    discussion:
      "1. Argumen menyamakan kenaikan jumlah pengunjung 40% dengan kenaikan minat baca.\n2. Pilihan E paling memperlemah karena memutus jembatan bukti ke simpulan: mayoritas pengunjung baru tidak membaca maupun meminjam buku, melainkan sekadar memakai internet gratis.\n3. Pilihan A, B, C, dan D membahas biaya atau operasional tanpa menggugurkan klaim kenaikan minat baca.",
  },
  {
    id: "cpns26_tiu_arg_05",
    type: "Logical Reasoning",
    category: "TIU Verbal - Memperlemah Argumen",
    question:
      "Sebuah laporan evaluasi menyatakan bahwa kebijakan kerja fleksibel dua hari dari rumah menyebabkan produktivitas pegawai turun karena jumlah surat keputusan yang diterbitkan bulan ini 15% lebih sedikit dari bulan lalu. Pernyataan manakah yang paling memperlemah simpulan laporan tersebut?",
    options: [
      { id: "a", text: "Sebagian pegawai menyatakan lebih nyaman bekerja dari rumah karena hemat waktu perjalanan." },
      { id: "b", text: "Rapat koordinasi mingguan antarbidang kini dilakukan secara daring melalui ruang pertemuan virtual." },
      { id: "c", text: "Bulan ini memiliki empat hari libur nasional dan berkas yang masuk dari pemohon juga turun 20%." },
      { id: "d", text: "Instansi lain yang masih mewajibkan kerja penuh di kantor juga sedang mengevaluasi jam kerja." },
      { id: "e", text: "Aplikasi persuratan elektronik baru saja memperbarui tampilan antarmuka pada awal pekan ini." },
    ],
    correct: "c",
    discussion:
      "1. Laporan menyimpulkan kerja fleksibel menurunkan produktivitas berdasarkan turunnya surat terbit sebesar 15%.\n2. Pilihan C paling memperlemah dengan menyajikan sebab alternatif yang jauh lebih kuat: hari kerja lebih sedikit (4 hari libur) dan berkas masuk turun 20%, artinya rasio penyelesaian berkas justru lebih baik.\n3. Pilihan A, B, D, dan E tidak menjelaskan penurunan volume surat terbit.",
  },
  {
    id: "cpns26_tiu_arg_06",
    type: "Verbal Reasoning",
    category: "TIU Verbal - Memperlemah Argumen",
    question:
      "Berdasarkan survei kepuasan daring yang diisi 400 pengguna aplikasi pajak daerah, sebanyak 92% responden menilai aplikasi sangat mudah dipakai. Panitia pun menyimpulkan bahwa mayoritas wajib pajak di seluruh daerah tidak menemui kendala digital. Fakta manakah yang paling memperlemah simpulan tersebut?",
    options: [
      { id: "a", text: "Aplikasi pajak daerah tersebut baru tersedia untuk sistem operasi telepon pintar versi terbaru." },
      { id: "b", text: "Tautan survei hanya muncul pada layar setelah pengguna berhasil menuntaskan transaksi tanpa gagal." },
      { id: "c", text: "Sebagian responden mengisi kuesioner evaluasi pada malam hari setelah jam pelayanan loket tutup." },
      { id: "d", text: "Tampilan menu pembayaran di halaman utama aplikasi telah disederhanakan pada pembaruan bulan lalu." },
      { id: "e", text: "Kantor pelayanan pajak tetap membuka loket bantuan tatap muka setiap hari Senin sampai Jumat." },
    ],
    correct: "b",
    discussion:
      "1. Simpulan menggeneralisasi hasil survei 400 pengisi ke seluruh wajib pajak.\n2. Pilihan B paling memperlemah karena mengungkap bias penyaringan sampel (survivorship bias): wajib pajak yang gagal atau kesulitan memakai aplikasi tidak pernah mencapai layar survei.\n3. Pilihan A hanya menyebut syarat sistem, sedangkan C, D, dan E tidak meruntuhkan keabsahan sampel survei.",
  },
  // === 2. ANALITIS RUTE & JALUR GRAF ARAH (6 SOAL) ===
  {
    id: "cpns26_tiu_rute_01",
    type: "Logical Reasoning",
    category: "TIU Verbal - Penalaran Analitis Rute & Jalur",
    question:
      "Jaringan bus pengumpan melayani lima halte (A, B, C, D, E) dengan aturan jalur: jalur dua arah menghubungkan A ↔ B dan C ↔ D; jalur satu arah hanya melayani B → C, D → E, E → A, dan B → D. Seorang petugas berangkat dari Halte A menuju Halte E dengan syarat maksimal 3 segmen rute dan tidak boleh melewati Halte C. Rute manakah yang sah?",
    options: [
      { id: "a", text: "A → E langsung" },
      { id: "b", text: "A → B → C → D → E" },
      { id: "c", text: "A → B → D → E" },
      { id: "d", text: "A → D → E" },
      { id: "e", text: "A → B → E" },
    ],
    correct: "c",
    discussion:
      "1. Daftar keluar dari tiap halte: A → B; B → A, C, D; C → D; D → C, E; E → A.\n2. Mulai dari A, satu-satunya jalur keluar adalah A → B. Dari B, Halte C dilarang sehingga wajib ke D (B → D). Dari D, jalur menuju tujuan adalah D → E.\n3. Rute A → B → D → E memakai 3 segmen dan bebas dari C (Pilihan C). Pilihan A terbalik arah (hanya ada E → A), B melewati C dan 4 segmen, D tidak ada jalur A → D, dan E tidak ada jalur B → E.",
  },
  {
    id: "cpns26_tiu_rute_02",
    type: "Verbal Reasoning",
    category: "TIU Verbal - Penalaran Analitis Rute & Jalur",
    question:
      "Distribusi logistik antargudang melayani lima titik (K, L, M, N, P): jalur dua arah K ↔ L dan M ↔ N; jalur satu arah L → M, M → P, N → P, K → N, dan P → L. Kurir berangkat dari Gudang K menuju Gudang P dengan syarat maksimal 3 segmen, wajib melewati Gudang M, dan tidak boleh melewati Gudang N. Lintasan manakah yang memenuhi seluruh syarat?",
    options: [
      { id: "a", text: "K → L → M → P" },
      { id: "b", text: "K → N → M → P" },
      { id: "c", text: "K → M → P" },
      { id: "d", text: "K → L → P" },
      { id: "e", text: "K → N → P" },
    ],
    correct: "a",
    discussion:
      "1. Dari Gudang K tersedia K → L dan K → N. Karena N dilarang, langkah pertama wajib K → L.\n2. Dari L jalur keluar menuju M (L → M), lalu dari M langsung menuju P (M → P).\n3. Lintasan K → L → M → P memakai 3 segmen, melewati M, dan menghindari N (Pilihan A). Pilihan B dan E melewati N, C tidak memiliki jalur langsung K → M, sedangkan D terbalik arah dari P → L dan tidak melewati M.",
  },
  {
    id: "cpns26_tiu_rute_03",
    type: "Logical Reasoning",
    category: "TIU Verbal - Penalaran Analitis Rute & Jalur",
    question:
      "Jalur kereta komuter menghubungkan lima stasiun (P, Q, R, S, T): jalur dua arah P ↔ Q dan R ↔ S; jalur satu arah Q → R, S → T, T → P, Q → S, dan R → T. Penumpang berangkat dari Stasiun P ke Stasiun T dengan batas maksimal 3 segmen dan dilarang melewati Stasiun R karena perbaikan rel. Rute manakah yang sah?",
    options: [
      { id: "a", text: "P → T langsung" },
      { id: "b", text: "P → Q → R → T" },
      { id: "c", text: "P → S → T" },
      { id: "d", text: "P → Q → T" },
      { id: "e", text: "P → Q → S → T" },
    ],
    correct: "e",
    discussion:
      "1. Dari P hanya ada satu panah keluar yaitu P → Q (T → P adalah jalur satu arah masuk ke P).\n2. Dari Q tersedia Q → R dan Q → S. Karena R dilarang, wajib mengambil Q → S.\n3. Dari S jalur keluar ke tujuan adalah S → T, menghasilkan P → Q → S → T dengan 3 segmen tanpa R (Pilihan E). Pilihan A melawan arus T → P, B melewati R, C dan D memakai jalur yang tidak tersedia.",
  },
  {
    id: "cpns26_tiu_rute_04",
    type: "Verbal Reasoning",
    category: "TIU Verbal - Penalaran Analitis Rute & Jalur",
    question:
      "Kapal patroli melayani lima dermaga (V, W, X, Y, Z) dengan alur pelayaran: jalur dua arah W ↔ X dan Y ↔ Z; jalur satu arah V → W, X → Y, Z → V, V → X, dan W → Z. Kapal berangkat dari Dermaga V menuju Dermaga Y dengan maksimal 3 segmen dan tidak boleh singgah di Dermaga X. Rute manakah yang sah?",
    options: [
      { id: "a", text: "V → Z → Y" },
      { id: "b", text: "V → X → Y" },
      { id: "c", text: "V → W → Y" },
      { id: "d", text: "V → W → Z → Y" },
      { id: "e", text: "V → W → X → Y" },
    ],
    correct: "d",
    discussion:
      "1. Dari V terdapat V → W dan V → X. Karena X dilarang, langkah pertama pasti V → W (Z → V satu arah masuk ke V).\n2. Dari W tersedia W → X (dilarang) dan W → Z, sehingga wajib ke Z.\n3. Dari Z ada jalur dua arah Z ↔ Y, sehingga Z → Y sah. Rute V → W → Z → Y memakai 3 segmen tanpa X (Pilihan D). Pilihan A melawan arus Z → V, B dan E melewati X, sedangkan C tidak memiliki jalur W → Y.",
  },
  {
    id: "cpns26_tiu_rute_05",
    type: "Logical Reasoning",
    category: "TIU Verbal - Penalaran Analitis Rute & Jalur",
    question:
      "Enam pos pemantauan (F, G, H, I, J, K) terhubung oleh jalur berikut: dua arah G ↔ H dan I ↔ J; satu arah F → G, H → I, J → K, G → J, I → K, dan K → F. Tim lapangan bergerak dari Pos F ke Pos K dengan syarat maksimal 3 segmen dan tidak boleh melewati Pos I. Lintasan manakah yang memenuhi seluruh syarat?",
    options: [
      { id: "a", text: "F → K langsung" },
      { id: "b", text: "F → G → J → K" },
      { id: "c", text: "F → G → H → I → K" },
      { id: "d", text: "F → G → K" },
      { id: "e", text: "F → H → J → K" },
    ],
    correct: "b",
    discussion:
      "1. Dari Pos F satu-satunya panah keluar adalah F → G (jalur K → F satu arah menuju F).\n2. Dari G tersedia G → H dan G → J. Jika ke H, satu-satunya jalur lanjutan adalah H → I yang dilarang. Maka wajib mengambil G → J.\n3. Dari J menuju K melalui J → K, menghasilkan F → G → J → K dengan 3 segmen tanpa I (Pilihan B). Pilihan A melawan arus, C melewati I dan 4 segmen, D dan E memakai jalur yang tidak ada.",
  },
  {
    id: "cpns26_tiu_rute_06",
    type: "Verbal Reasoning",
    category: "TIU Verbal - Penalaran Analitis Rute & Jalur",
    question:
      "Lima hub kurir (M, N, O, P, Q) dihubungkan rute berikut: dua arah M ↔ N dan O ↔ P; satu arah N → O, P → Q, Q → M, M → P, dan O → Q. Paket dikirim dari Hub M ke Hub Q dengan maksimal 3 segmen, wajib melewati Hub N, dan dilarang melewati Hub P. Lintasan manakah yang sah?",
    options: [
      { id: "a", text: "M → P → Q" },
      { id: "b", text: "M → Q langsung" },
      { id: "c", text: "M → N → O → Q" },
      { id: "d", text: "M → N → P → Q" },
      { id: "e", text: "M → O → Q" },
    ],
    correct: "c",
    discussion:
      "1. Karena wajib melewati N dan P dilarang, langkah pertama dari M adalah M → N.\n2. Dari N panah keluar selain kembali ke M adalah N → O.\n3. Dari O tersedia O → P (dilarang) dan O → Q, sehingga rute sah tunggal adalah M → N → O → Q dengan 3 segmen (Pilihan C). Pilihan A dan D melewati P, B melawan arus Q → M, dan E tidak memiliki jalur langsung M → O.",
  },
  // === 3. BERHITUNG: PERKALIAN & PEMBAGIAN SETARA (6 SOAL) ===
  {
    id: "cpns26_tiu_setara_01",
    type: "Quantitative Reasoning",
    category: "TIU Numerik - Perkalian Setara",
    question:
      "Dalam perhitungan cepat pengadaan perlengkapan kantor, panitia perlu menyederhanakan bentuk perkalian 48 x 12,5 agar dapat dihitung tanpa kalkulator. Operasi perkalian manakah yang nilainya tepat setara dengan 48 x 12,5?",
    options: [
      { id: "a", text: "24 x 20" },
      { id: "b", text: "16 x 40" },
      { id: "c", text: "6 x 90" },
      { id: "d", text: "12 x 50" },
      { id: "e", text: "15 x 45" },
    ],
    correct: "d",
    discussion:
      "1. Kaidah perkalian setara: bagi faktor pertama dengan k dan kalikan faktor kedua dengan k yang sama agar hasil tetap.\n2. Gunakan k = 4: 48 : 4 = 12 dan 12,5 x 4 = 50, sehingga 48 x 12,5 = 12 x 50 = 600 (Pilihan D).\n3. Cek pengecoh: 24 x 20 = 480, 16 x 40 = 640, 6 x 90 = 540, dan 15 x 45 = 675, semuanya tidak sama dengan 600.",
  },
  {
    id: "cpns26_tiu_setara_02",
    type: "Quantitative Reasoning",
    category: "TIU Numerik - Perkalian Setara",
    question:
      "Sebuah anggaran cetak menghitung nilai total dari operasi 7,5 x 64. Dengan prinsip pemindahan faktor perkalian setara, manakah bentuk perkalian berikut yang menghasilkan nilai persis sama dengan 7,5 x 64?",
    options: [
      { id: "a", text: "15 x 16" },
      { id: "b", text: "15 x 32" },
      { id: "c", text: "30 x 18" },
      { id: "d", text: "25 x 20" },
      { id: "e", text: "12 x 36" },
    ],
    correct: "b",
    discussion:
      "1. Kalikan faktor pertama dengan 2 untuk menghilangkan desimal, lalu bagi faktor kedua dengan 2 agar nilai produk tidak berubah.\n2. 7,5 x 2 = 15 dan 64 : 2 = 32, sehingga 7,5 x 64 = 15 x 32 = 480 (Pilihan B).\n3. Pengecoh: 15 x 16 = 240, 30 x 18 = 540, 25 x 20 = 500, dan 12 x 36 = 432.",
  },
  {
    id: "cpns26_tiu_setara_03",
    type: "Quantitative Reasoning",
    category: "TIU Numerik - Perkalian Setara",
    question:
      "Seorang analis keuangan hendak menghitung cepat nilai 36% x 125 dengan cara menyetarakan pasangan persentase dan pengalinya. Bentuk perkalian manakah yang nilainya persis sama dengan 36% x 125?",
    options: [
      { id: "a", text: "18% x 200" },
      { id: "b", text: "12% x 350" },
      { id: "c", text: "6% x 800" },
      { id: "d", text: "45% x 90" },
      { id: "e", text: "9% x 500" },
    ],
    correct: "e",
    discussion:
      "1. Bagi persentase dengan 4 dan kalikan pengali dengan 4: 36% : 4 = 9% dan 125 x 4 = 500.\n2. Maka 36% x 125 = 9% x 500 = 45 (Pilihan E).\n3. Uji pengecoh: 18% x 200 = 36, 12% x 350 = 42, 6% x 800 = 48, dan 45% x 90 = 40,5.",
  },
  {
    id: "cpns26_tiu_setara_04",
    type: "Quantitative Reasoning",
    category: "TIU Numerik - Pembagian Setara",
    question:
      "Untuk menghindari kesalahan koma saat menghitung 12,6 : 0,45 di kertas buram, pembilang dan penyebut dikalikan faktor skala yang sama. Bentuk pembagian manakah yang hasilnya tepat setara dengan 12,6 : 0,45?",
    options: [
      { id: "a", text: "252 : 9" },
      { id: "b", text: "126 : 45" },
      { id: "c", text: "252 : 4,5" },
      { id: "d", text: "63 : 2,5" },
      { id: "e", text: "504 : 16" },
    ],
    correct: "a",
    discussion:
      "1. Kaidah pembagian setara: kalikan pembilang dan penyebut dengan faktor k yang sama agar rasio tetap.\n2. Gunakan k = 20: 12,6 x 20 = 252 dan 0,45 x 20 = 9, sehingga 12,6 : 0,45 = 252 : 9 = 28 (Pilihan A).\n3. Uji pengecoh: 126 : 45 = 2,8, 252 : 4,5 = 56, 63 : 2,5 = 25,2, dan 504 : 16 = 31,5.",
  },
  {
    id: "cpns26_tiu_setara_05",
    type: "Quantitative Reasoning",
    category: "TIU Numerik - Pembagian Setara",
    question:
      "Sebuah unit logistik membagi 8,75 ton beras ke dalam kemasan masing-masing 0,25 ton, ditulis sebagai operasi 8,75 : 0,25. Bentuk pembagian bilangan bulat manakah yang nilainya persis setara dengan operasi tersebut?",
    options: [
      { id: "a", text: "87,5 : 25" },
      { id: "b", text: "35 : 0,5" },
      { id: "c", text: "175 : 5" },
      { id: "d", text: "140 : 5" },
      { id: "e", text: "175 : 2,5" },
    ],
    correct: "c",
    discussion:
      "1. Kalikan pembilang dan penyebut dengan k = 20: 8,75 x 20 = 175 dan 0,25 x 20 = 5.\n2. Maka 8,75 : 0,25 = 175 : 5 = 35 (Pilihan C).\n3. Uji pengecoh: 87,5 : 25 = 3,5 (hanya menggeser koma pembilang satu digit dan penyebut dua digit), 35 : 0,5 = 70, 140 : 5 = 28, dan 175 : 2,5 = 70.",
  },
  {
    id: "cpns26_tiu_setara_06",
    type: "Quantitative Reasoning",
    category: "TIU Numerik - Pembagian Setara",
    question:
      "Dalam menyederhanakan rasio anggaran 2.250 : 125 tanpa membagi bersusun, kedua bilangan dapat diskalakan secara setara. Operasi pembagian manakah yang nilainya sama persis dengan 2.250 : 125?",
    options: [
      { id: "a", text: "4.500 : 125" },
      { id: "b", text: "9.000 : 250" },
      { id: "c", text: "1.125 : 75" },
      { id: "d", text: "4.500 : 250" },
      { id: "e", text: "225 : 15" },
    ],
    correct: "d",
    discussion:
      "1. Kalikan pembilang dan penyebut dengan k = 2: 2.250 x 2 = 4.500 dan 125 x 2 = 250.\n2. Hasilnya 4.500 : 250 = 18, tepat setara dengan 2.250 : 125 = 18 (Pilihan D).\n3. Cek pengecoh: 4.500 : 125 = 36, 9.000 : 250 = 36, 1.125 : 75 = 15, dan 225 : 15 = 15.",
  },
  // === 4. POLA BILANGAN TABEL (6 SOAL, 3 BARIS LENGKAP + 1 TARGET) ===
  {
    id: "cpns26_tiu_tabel_01",
    type: "Quantitative Reasoning",
    category: "TIU Numerik - Pola Bilangan Tabel",
    question:
      "Perhatikan tabel pola bilangan berikut di mana setiap baris mengikuti operasi aritmetika yang sama untuk menghasilkan kolom Z:\nX | Y | Z\n4 | 5 | 23\n7 | 2 | 20\n6 | 4 | 24\n8 | 3 | ?\nNilai yang paling tepat menggantikan tanda tanya (?) pada baris keempat adalah ...",
    options: [
      { id: "a", text: "22" },
      { id: "b", text: "23" },
      { id: "c", text: "24" },
      { id: "d", text: "27" },
      { id: "e", text: "25" },
    ],
    correct: "e",
    discussion:
      "1. Uji pola linier Z = aX + bY pada tiga baris lengkap: Baris 1 (4, 5) → 2(4) + 3(5) = 8 + 15 = 23; Baris 2 (7, 2) → 2(7) + 3(2) = 14 + 6 = 20; Baris 3 (6, 4) → 2(6) + 3(4) = 12 + 12 = 24.\n2. Aturan tunggal yang terkunci pada ketiga baris adalah Z = 2X + 3Y.\n3. Terapkan ke baris keempat: Z = 2(8) + 3(3) = 16 + 9 = 25 (Pilihan E).",
  },
  {
    id: "cpns26_tiu_tabel_02",
    type: "Quantitative Reasoning",
    category: "TIU Numerik - Pola Bilangan Tabel",
    question:
      "Empat baris data pada tabel berikut mematuhi satu aturan hitung tetap dari kolom A, B, dan C menuju kolom Hasil:\nA | B | C | Hasil\n3 | 5 | 4 | 32\n2 | 7 | 3 | 27\n6 | 4 | 5 | 50\n5 | 8 | 4 | ?\nBilangan yang tepat untuk mengisi tanda tanya (?) adalah ...",
    options: [
      { id: "a", text: "44" },
      { id: "b", text: "48" },
      { id: "c", text: "52" },
      { id: "d", text: "56" },
      { id: "e", text: "60" },
    ],
    correct: "c",
    discussion:
      "1. Periksa hubungan (A + B) x C pada seluruh baris lengkap: Baris 1 → (3 + 5) x 4 = 32; Baris 2 → (2 + 7) x 3 = 27; Baris 3 → (6 + 4) x 5 = 50.\n2. Ketiga baris mengonfirmasi aturan Hasil = (A + B) x C.\n3. Untuk baris keempat: Hasil = (5 + 8) x 4 = 13 x 4 = 52 (Pilihan C).",
  },
  {
    id: "cpns26_tiu_tabel_03",
    type: "Quantitative Reasoning",
    category: "TIU Numerik - Pola Bilangan Tabel",
    question:
      "Tentukan nilai pengganti tanda tanya (?) pada baris keempat tabel bilangan berikut jika seluruh baris memakai rumus yang konsisten:\nA | B | C | Z\n6 | 5 | 7 | 23\n8 | 4 | 9 | 23\n7 | 6 | 11 | 31\n9 | 5 | 8 | ?",
    options: [
      { id: "a", text: "37" },
      { id: "b", text: "35" },
      { id: "c", text: "39" },
      { id: "d", text: "41" },
      { id: "e", text: "33" },
    ],
    correct: "a",
    discussion:
      "1. Cek hasil kali A x B dibanding Z: Baris 1 → 6 x 5 = 30, dikurangi C (7) = 23; Baris 2 → 8 x 4 = 32, dikurangi 9 = 23; Baris 3 → 7 x 6 = 42, dikurangi 11 = 31.\n2. Rumus terkunci pada ketiga baris adalah Z = (A x B) - C.\n3. Terapkan ke baris keempat: Z = (9 x 5) - 8 = 45 - 8 = 37 (Pilihan A).",
  },
  {
    id: "cpns26_tiu_tabel_04",
    type: "Quantitative Reasoning",
    category: "TIU Numerik - Pola Bilangan Tabel",
    question:
      "Setiap baris pada tabel tiga kolom di bawah menghubungkan nilai kolom A dan B ke kolom Z dengan pola kuadrat tetap:\nA | B | Z\n5 | 9 | 16\n7 | 13 | 36\n6 | 8 | 28\n9 | 17 | ?\nBilangan yang tepat untuk mengisi tanda tanya (?) adalah ...",
    options: [
      { id: "a", text: "58" },
      { id: "b", text: "61" },
      { id: "c", text: "62" },
      { id: "d", text: "64" },
      { id: "e", text: "66" },
    ],
    correct: "d",
    discussion:
      "1. Uji pola Z = A^2 - B pada tiga baris lengkap: Baris 1 → 5^2 - 9 = 25 - 9 = 16; Baris 2 → 7^2 - 13 = 49 - 13 = 36; Baris 3 → 6^2 - 8 = 36 - 8 = 28.\n2. Aturan konsisten pada semua baris adalah Z = A^2 - B.\n3. Pada baris keempat: Z = 9^2 - 17 = 81 - 17 = 64 (Pilihan D).",
  },
  {
    id: "cpns26_tiu_tabel_05",
    type: "Quantitative Reasoning",
    category: "TIU Numerik - Pola Bilangan Tabel",
    question:
      "Perhatikan tabel empat kolom berikut yang mengikuti satu aturan pembagian dan penjumlahan seragam di tiap baris:\nA | B | C | Z\n24 | 6 | 5 | 9\n35 | 7 | 8 | 13\n48 | 8 | 3 | 9\n54 | 9 | 11 | ?\nNilai yang paling tepat menggantikan tanda tanya (?) adalah ...",
    options: [
      { id: "a", text: "15" },
      { id: "b", text: "17" },
      { id: "c", text: "18" },
      { id: "d", text: "19" },
      { id: "e", text: "21" },
    ],
    correct: "b",
    discussion:
      "1. Amati bahwa kolom A selalu habis dibagi kolom B: Baris 1 → 24 : 6 = 4, lalu 4 + 5 = 9; Baris 2 → 35 : 7 = 5, lalu 5 + 8 = 13; Baris 3 → 48 : 8 = 6, lalu 6 + 3 = 9.\n2. Rumus terkunci adalah Z = (A : B) + C.\n3. Terapkan ke baris keempat: Z = (54 : 9) + 11 = 6 + 11 = 17 (Pilihan B).",
  },
  {
    id: "cpns26_tiu_tabel_06",
    type: "Quantitative Reasoning",
    category: "TIU Numerik - Pola Bilangan Tabel",
    question:
      "Tabel empat kolom di bawah menyusun nilai Z dari kombinasi kolom A, B, dan C dengan aturan yang sama pada setiap baris:\nA | B | C | Z\n9 | 4 | 6 | 31\n7 | 2 | 10 | 35\n8 | 5 | 12 | 21\n11 | 5 | 7 | ?\nBilangan yang tepat untuk mengisi tanda tanya (?) adalah ...",
    options: [
      { id: "a", text: "38" },
      { id: "b", text: "41" },
      { id: "c", text: "42" },
      { id: "d", text: "45" },
      { id: "e", text: "43" },
    ],
    correct: "e",
    discussion:
      "1. Hitung selisih (A - B) lalu kuadratkan dan tambah C: Baris 1 → (9 - 4)^2 + 6 = 25 + 6 = 31; Baris 2 → (7 - 2)^2 + 10 = 25 + 10 = 35; Baris 3 → (8 - 5)^2 + 12 = 9 + 12 = 21.\n2. Aturan konsisten adalah Z = (A - B)^2 + C.\n3. Untuk baris keempat: Z = (11 - 5)^2 + 7 = 36 + 7 = 43 (Pilihan E).",
  },
  // === 5. KECUKUPAN DATA 3 RANAH: ALJABAR, BILANGAN, CERITA (6 SOAL) ===
  {
    id: "cpns26_tiu_kd_01",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Kecukupan Data",
    question:
      "Diketahui x dan y adalah bilangan real. Berapakah nilai dari 3x - 6y?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) x - 2y = 7\n(2) x + y = 10",
    options: [
      { id: "a", text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup." },
      { id: "b", text: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup." },
      { id: "c", text: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU saja tidak cukup." },
      { id: "d", text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup." },
      { id: "e", text: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan." },
    ],
    correct: "a",
    discussion:
      "1. Faktorkan bentuk target: 3x - 6y = 3(x - 2y).\n2. Uji (1) saja: diketahui x - 2y = 7, sehingga 3(x - 2y) = 3 x 7 = 21 (tunggal, CUKUP).\n3. Uji (2) saja: x + y = 10 memberi nilai berbeda, misalnya (x = 10, y = 0) menghasilkan 30 sedangkan (x = 5, y = 5) menghasilkan -15 (TIDAK CUKUP). Jadi pernyataan (1) saja cukup (Pilihan A).",
  },
  {
    id: "cpns26_tiu_kd_02",
    type: "Quantitative Reasoning",
    category: "TIU Numerik - Kecukupan Data",
    question:
      "Diketahui n adalah bilangan bulat positif. Apakah n habis dibagi 6?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) n habis dibagi 3.\n(2) n merupakan kelipatan 12.",
    options: [
      { id: "a", text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup." },
      { id: "b", text: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup." },
      { id: "c", text: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU saja tidak cukup." },
      { id: "d", text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup." },
      { id: "e", text: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan." },
    ],
    correct: "b",
    discussion:
      "1. Uji (1) saja: jika n = 3 maka tidak habis dibagi 6 (Tidak), tetapi jika n = 6 maka habis dibagi 6 (Ya). Hasil ganda, jadi (1) TIDAK CUKUP.\n2. Uji (2) saja: setiap kelipatan 12 dapat ditulis n = 12k = 6(2k), sehingga pasti habis dibagi 6 (jawaban tunggal: Ya, CUKUP).\n3. Oleh karena itu pernyataan (2) saja cukup (Pilihan B).",
  },
  {
    id: "cpns26_tiu_kd_03",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Kecukupan Data",
    question:
      "Diketahui x merupakan bilangan bulat. Berapakah nilai tunggal dari x?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) x^2 - 9x + 18 = 0\n(2) 2x > 7",
    options: [
      { id: "a", text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup." },
      { id: "b", text: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup." },
      { id: "c", text: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU saja tidak cukup." },
      { id: "d", text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup." },
      { id: "e", text: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan." },
    ],
    correct: "c",
    discussion:
      "1. Uji (1) saja: x^2 - 9x + 18 = (x - 3)(x - 6) = 0 menghasilkan dua solusi, x = 3 atau x = 6 (TIDAK CUKUP).\n2. Uji (2) saja: 2x > 7 berarti x > 3,5, sehingga x bisa 4, 5, 6, dan seterusnya (TIDAK CUKUP).\n3. Gabungan (1) dan (2): dari {3, 6} yang memenuhi x > 3,5 hanya x = 6 (tunggal, CUKUP). Jawaban tepat adalah Pilihan C.",
  },
  {
    id: "cpns26_tiu_kd_04",
    type: "Quantitative Reasoning",
    category: "TIU Numerik - Kecukupan Data",
    question:
      "Sebuah kereta eksekutif menempuh jarak tepat 240 km dari Stasiun A ke Stasiun B tanpa berhenti. Berapakah kecepatan rata-rata kereta tersebut dalam km/jam?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) Total waktu tempuh perjalanan adalah 4 jam.\n(2) Kereta berangkat pukul 07.30 dan tiba pukul 11.30 pada hari yang sama.",
    options: [
      { id: "a", text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup." },
      { id: "b", text: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup." },
      { id: "c", text: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU saja tidak cukup." },
      { id: "d", text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup." },
      { id: "e", text: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan." },
    ],
    correct: "d",
    discussion:
      "1. Kecepatan rata-rata = Jarak : Waktu = 240 : t, sehingga cukup mengetahui waktu tempuh t.\n2. Uji (1) saja: t = 4 jam langsung memberi v = 240 : 4 = 60 km/jam (CUKUP).\n3. Uji (2) saja: selisih pukul 07.30 hingga 11.30 pada hari sama tanpa berhenti memberi t = 4 jam, sehingga v = 60 km/jam (CUKUP). Masing-masing pernyataan saja cukup (Pilihan D).",
  },
  {
    id: "cpns26_tiu_kd_05",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Kecukupan Data",
    question:
      "Diketahui k adalah bilangan bulat. Apakah k merupakan bilangan prima?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) 10 < k < 20\n(2) k adalah bilangan ganjil.",
    options: [
      { id: "a", text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup." },
      { id: "b", text: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup." },
      { id: "c", text: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU saja tidak cukup." },
      { id: "d", text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup." },
      { id: "e", text: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan." },
    ],
    correct: "e",
    discussion:
      "1. Uji (1) saja: rentang 11 sampai 19 memuat bilangan prima (11) dan komposit (12), jadi TIDAK CUKUP.\n2. Uji (2) saja: bilangan ganjil memuat prima (3) dan bukan prima (9), jadi TIDAK CUKUP.\n3. Gabungan (1) dan (2): kandidatnya {11, 13, 15, 17, 19}. Masih terdapat k = 11 (prima → Ya) dan k = 15 = 3 x 5 (komposit → Tidak). Keduanya tetap tidak cukup (Pilihan E).",
  },
  {
    id: "cpns26_tiu_kd_06",
    type: "Quantitative Reasoning",
    category: "TIU Numerik - Kecukupan Data",
    question:
      "Rata-rata skor ujian peserta Kelas A adalah 78. Setelah satu peserta susulan bergabung ke dalam kelas tersebut, berapakah skor peserta susulan itu?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) Rata-rata skor Kelas A naik menjadi 80 setelah peserta susulan bergabung.\n(2) Jumlah peserta awal di Kelas A sebelum susulan adalah 9 orang.",
    options: [
      { id: "a", text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup." },
      { id: "b", text: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup." },
      { id: "c", text: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU saja tidak cukup." },
      { id: "d", text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup." },
      { id: "e", text: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan." },
    ],
    correct: "c",
    discussion:
      "1. Misalkan jumlah awal n orang, maka skor baru x = 80(n + 1) - 78n = 2n + 80.\n2. Uji (1) saja: tanpa nilai n, skor x bergantung pada jumlah awal (bila n = 5 maka x = 90; bila n = 9 maka x = 98), sehingga TIDAK CUKUP.\n3. Uji (2) saja: mengetahui n = 9 tanpa rata-rata baru tidak menentukan x (TIDAK CUKUP).\n4. Gabungan (1) dan (2): x = 2(9) + 80 = 98 (tunggal, CUKUP). Jawaban tepat adalah Pilihan C.",
  },
  // === 6. SOAL CERITA: TABEL PERNYATAAN & KOMBINASI OPTIMAL (6 SOAL) ===
  {
    id: "cpns26_tiu_opt_01",
    type: "Quantitative Reasoning",
    category: "TIU Numerik - Tabel Pernyataan",
    question:
      "Perhatikan rekap kinerja empat unit layanan berikut:\nUnit | Pagu (Rp juta) | Realisasi (Rp juta) | Berkas Selesai\nU1 | 200 | 180 | 360\nU2 | 250 | 200 | 500\nU3 | 150 | 135 | 270\nU4 | 300 | 270 | 600\nTinjaulah empat pernyataan berikut:\n(I) Persentase realisasi anggaran U2 adalah yang terendah.\n(II) Biaya rata-rata per berkas selesai pada U2 adalah yang paling efisien.\n(III) Total realisasi anggaran U1 dan U3 lebih kecil dari pagu U4.\n(IV) Selisih pagu dan realisasi terbesar berada pada unit U4.\nManakah kombinasi pernyataan yang benar berdasarkan tabel tersebut?",
    options: [
      { id: "a", text: "Pernyataan (I), (II), dan (III) saja." },
      { id: "b", text: "Pernyataan (I) dan (IV) saja." },
      { id: "c", text: "Pernyataan (II), (III), dan (IV) saja." },
      { id: "d", text: "Pernyataan (I) dan (II) saja." },
      { id: "e", text: "Semua pernyataan (I), (II), (III), dan (IV) benar." },
    ],
    correct: "d",
    discussion:
      "1. Cek (I): realisasi U1 = 180/200 = 90%, U2 = 200/250 = 80%, U3 = 135/150 = 90%, U4 = 270/300 = 90% → U2 terendah (BENAR).\n2. Cek (II): biaya per berkas U1 = 0,50 jt, U2 = 0,40 jt, U3 = 0,50 jt, U4 = 0,45 jt → U2 paling efisien (BENAR).\n3. Cek (III): U1 + U3 = 180 + 135 = 315 jt, lebih besar dari pagu U4 = 300 jt (SALAH).\n4. Cek (IV): selisih terbesar adalah U2 = 50 jt, bukan U4 = 30 jt (SALAH). Jadi hanya (I) dan (II) yang benar (Pilihan D).",
  },
  {
    id: "cpns26_tiu_opt_02",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Tabel Pernyataan",
    question:
      "Tabel berikut merangkum empat proyek pemeliharaan fasilitas publik:\nProyek | Tenaga (orang) | Durasi (hari) | Output (unit)\nP1 | 10 | 12 | 240\nP2 | 8 | 15 | 300\nP3 | 12 | 10 | 240\nP4 | 15 | 8 | 270\nEvaluasilah empat pernyataan berikut:\n(I) Produktivitas per orang-hari tertinggi dicapai oleh proyek P2.\n(II) Proyek P1 dan P3 menggunakan total orang-hari yang sama.\n(III) Output rata-rata per hari pada proyek P4 adalah yang tertinggi.\n(IV) Total output gabungan P1 dan P3 melampaui gabungan P2 dan P4.\nKombinasi pernyataan manakah yang tepat?",
    options: [
      { id: "a", text: "Pernyataan (I), (II), dan (III) saja." },
      { id: "b", text: "Pernyataan (I) dan (II) saja." },
      { id: "c", text: "Pernyataan (II), (III), dan (IV) saja." },
      { id: "d", text: "Pernyataan (I), (III), dan (IV) saja." },
      { id: "e", text: "Pernyataan (II) dan (IV) saja." },
    ],
    correct: "a",
    discussion:
      "1. Cek (I): total orang-hari P1 = 120 (2,0 unit/OH), P2 = 120 (2,5 unit/OH), P3 = 120 (2,0 unit/OH), P4 = 120 (2,25 unit/OH) → P2 tertinggi (BENAR).\n2. Cek (II): P1 = 10 x 12 = 120 OH dan P3 = 12 x 10 = 120 OH (BENAR).\n3. Cek (III): output harian P1 = 20, P2 = 20, P3 = 24, P4 = 270 : 8 = 33,75 unit/hari → P4 tertinggi (BENAR).\n4. Cek (IV): P1 + P3 = 480 unit, lebih kecil dari P2 + P4 = 570 unit (SALAH). Jadi (I), (II), dan (III) benar (Pilihan A).",
  },
  {
    id: "cpns26_tiu_opt_03",
    type: "Quantitative Reasoning",
    category: "TIU Numerik - Tabel Pernyataan",
    question:
      "Empat paket pelatihan teknis memiliki rincian berikut:\nPaket | Peserta | Biaya Total (Rp juta) | Durasi (jam)\nK1 | 20 | 30 | 24\nK2 | 25 | 35 | 20\nK3 | 30 | 48 | 30\nK4 | 15 | 24 | 24\nPerhatikan empat pernyataan berikut:\n(I) Biaya per peserta paling hemat terdapat pada paket K2.\n(II) Biaya per jam pelatihan paling rendah terdapat pada paket K4.\n(III) Paket K3 dan K4 memiliki biaya per peserta yang sama.\n(IV) Biaya per peserta paket K1 lebih mahal daripada paket K4.\nManakah kombinasi pernyataan yang benar?",
    options: [
      { id: "a", text: "Pernyataan (I) dan (II) saja." },
      { id: "b", text: "Pernyataan (I), (II), dan (IV) saja." },
      { id: "c", text: "Pernyataan (II) dan (III) saja." },
      { id: "d", text: "Pernyataan (I), (III), dan (IV) saja." },
      { id: "e", text: "Pernyataan (I), (II), dan (III) saja." },
    ],
    correct: "e",
    discussion:
      "1. Biaya per peserta: K1 = 30/20 = 1,5 jt; K2 = 35/25 = 1,4 jt; K3 = 48/30 = 1,6 jt; K4 = 24/15 = 1,6 jt. Maka (I) BENAR, (III) BENAR, dan (IV) SALAH karena 1,5 jt < 1,6 jt.\n2. Biaya per jam: K1 = 30/24 = 1,25 jt; K2 = 35/20 = 1,75 jt; K3 = 48/30 = 1,60 jt; K4 = 24/24 = 1,00 jt → K4 terendah, jadi (II) BENAR.\n3. Kombinasi pernyataan benar adalah (I), (II), dan (III) (Pilihan E).",
  },
  {
    id: "cpns26_tiu_opt_04",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Kombinasi Optimal",
    question:
      "Panitia logistik harus mengirim minimal 150 kotak bantuan dengan pilihan armada berikut:\nArmada | Kapasitas (kotak) | Biaya Sewa | Stok Maksimal\nTruk | 60 | Rp900.000 | 2 unit\nVan | 40 | Rp650.000 | 4 unit\nMobil Box | 25 | Rp470.000 | 4 unit\nKombinasi armada manakah yang memenuhi kebutuhan minimal 150 kotak dengan total biaya sewa paling murah?",
    options: [
      { id: "a", text: "1 Truk, 1 Van, dan 2 Mobil Box (total Rp2.490.000)" },
      { id: "b", text: "2 Truk dan 1 Van (total Rp2.450.000)" },
      { id: "c", text: "4 Van tanpa Truk dan Mobil Box (total Rp2.600.000)" },
      { id: "d", text: "1 Truk, 2 Van, dan 1 Mobil Box (total Rp2.670.000)" },
      { id: "e", text: "2 Van dan 3 Mobil Box (total Rp2.710.000)" },
    ],
    correct: "b",
    discussion:
      "1. Bandingkan biaya per kotak: Truk Rp15.000, Van Rp16.250, Mobil Box Rp18.800. Maka maksimalkan Truk terlebih dulu sambil tetap menguji cabang jumlah Truk (0, 1, 2).\n2. Dengan 2 Truk (120 kotak, Rp1.800.000), sisa minimal 30 kotak. Tambah 1 Van (40 kotak, Rp650.000) memberi kapasitas 160 kotak dengan total Rp2.450.000.\n3. Cabang 1 Truk pas 150 kotak (1 Truk + 1 Van + 2 Mobil Box) biayanya Rp2.490.000, lebih mahal Rp40.000 walau pas tanpa sisa kapasitas. Jadi kombinasi termurah adalah Pilihan B.",
  },
  {
    id: "cpns26_tiu_opt_05",
    type: "Quantitative Reasoning",
    category: "TIU Numerik - Kombinasi Optimal",
    question:
      "Sebuah balai diklat membutuhkan pencetakan minimal 220 eksemplar modul dengan tarif paket percetakan berikut:\nPaket | Isi (eksemplar) | Harga Paket | Kuota Maksimal\nPaket A | 90 | Rp1.300.000 | 2 paket\nPaket B | 50 | Rp780.000 | 4 paket\nPaket C | 30 | Rp500.000 | 4 paket\nKombinasi paket manakah yang memenuhi minimal 220 eksemplar dengan total biaya paling rendah?",
    options: [
      { id: "a", text: "2 Paket A dan 1 Paket B (total Rp3.380.000)" },
      { id: "b", text: "2 Paket B dan 4 Paket C (total Rp3.560.000)" },
      { id: "c", text: "1 Paket A, 2 Paket B, dan 1 Paket C (total Rp3.360.000)" },
      { id: "d", text: "1 Paket A, 1 Paket B, dan 3 Paket C (total Rp3.580.000)" },
      { id: "e", text: "2 Paket A dan 2 Paket C (total Rp3.600.000)" },
    ],
    correct: "c",
    discussion:
      "1. Uji sistematis per jumlah Paket A (0, 1, 2) yang memenuhi minimal 220 eksemplar:\n2. A = 2 (180 eks, Rp2.600.000) butuh sisa 40 eks → tambah 1 Paket B (230 eks, Rp3.380.000) atau 2 Paket C (240 eks, Rp3.600.000).\n3. A = 1 (90 eks, Rp1.300.000) butuh sisa 130 eks → tambah 2 Paket B + 1 Paket C = 100 + 30 = 130 eks, total 220 eks seharga Rp1.300.000 + Rp1.560.000 + Rp500.000 = Rp3.360.000.\n4. A = 0 termurah adalah 2 Paket B + 4 Paket C = Rp3.560.000. Maka optimum tunggal adalah Pilihan C.",
  },
  {
    id: "cpns26_tiu_opt_06",
    type: "TIU Perbandingan Kuantitatif",
    category: "TIU Numerik - Kombinasi Optimal",
    question:
      "Panitia ujian perlu menyewa ruang kelas berkapasitas total minimal 130 peserta dengan daftar tarif berikut:\nRuang | Kapasitas (peserta) | Tarif Sewa | Ketersediaan\nAula Besar | 55 | Rp2.200.000 | 2 ruang\nRuang Sedang | 35 | Rp1.500.000 | 3 ruang\nRuang Kecil | 20 | Rp950.000 | 4 ruang\nKombinasi ruang manakah yang memenuhi kuota minimal 130 peserta dengan total tarif sewa paling hemat?",
    options: [
      { id: "a", text: "2 Aula Besar dan 1 Ruang Kecil (total Rp5.350.000)" },
      { id: "b", text: "1 Aula Besar, 1 Ruang Sedang, dan 2 Ruang Kecil (total Rp5.600.000)" },
      { id: "c", text: "2 Ruang Sedang dan 3 Ruang Kecil (total Rp5.850.000)" },
      { id: "d", text: "2 Aula Besar dan 1 Ruang Sedang (total Rp5.900.000)" },
      { id: "e", text: "1 Aula Besar dan 4 Ruang Kecil (total Rp6.000.000)" },
    ],
    correct: "a",
    discussion:
      "1. Biaya per kursi: Aula Besar Rp40.000, Ruang Sedang Rp42.857, Ruang Kecil Rp47.500.\n2. Uji cabang 2 Aula Besar (110 peserta, Rp4.400.000): sisa kebutuhan 20 peserta pas ditutup 1 Ruang Kecil (Rp950.000) → kapasitas 130 peserta, total Rp5.350.000.\n3. Cabang 1 Aula Besar termurah adalah 1 Aula + 1 Sedang + 2 Kecil = Rp5.600.000, sedangkan 0 Aula termurah adalah 2 Sedang + 3 Kecil = Rp5.850.000. Jadi kombinasi paling hemat adalah Pilihan A.",
  },
];
