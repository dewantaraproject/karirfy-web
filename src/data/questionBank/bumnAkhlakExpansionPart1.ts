import type { QuestionItem } from "../../types";

/**
 * Ekspansi Bank Soal Core Values AKHLAK BUMN - Bagian 1 (42 soal: bumn26_akhlak_16 s.d. bumn26_akhlak_57)
 * Pilar: Amanah (14), Kompeten (14), Harmonis (14).
 * Seluruh soal berbobot 1-5 sesuai SE Menteri BUMN No. SE-7/MBU/07/2020.
 */
export const BUMN_AKHLAK_EXPANSION_PART1: QuestionItem[] = [
  // =========================================================================
  // PILAR AMANAH (16..29)
  // =========================================================================
  {
    id: "bumn26_akhlak_16",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Kepatuhan Verifikasi KYC Nasabah)",
    question:
      "Sebagai analis kredit di bank BUMN, seorang nasabah prioritas meminta Anda meloloskan pencairan fasilitas pembiayaan hari ini juga meskipun dua dokumen verifikasi identitas pemilik manfaat (beneficial owner) belum lengkap, dengan janji menyusulkannya pekan depan. Sikap paling mencerminkan nilai Amanah adalah:",
    options: [
      { id: "a", text: "Menolak mencairkan sebelum seluruh dokumen KYC dan verifikasi pemilik manfaat lengkap sesuai ketentuan kepatuhan, sambil menjelaskan syaratnya secara santun dan membantu percepatan pemeriksaan begitu berkas diterima." },
      { id: "b", text: "Menolak mentah-mentah tanpa menjelaskan alternatif langkah percepatan verifikasi yang sesuai prosedur." },
      { id: "c", text: "Menyetujui pencairan separuh plafon dulu sebagai jalan tengah sambil menunggu berkas susulan." },
      { id: "d", text: "Meminta nasabah menandatangani catatan pribadi di luar sistem agar dana bisa langsung cair." },
      { id: "e", text: "Meloloskan pencairan penuh hari ini demi menjaga target pertumbuhan kredit cabang." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Memegang teguh prinsip kepatuhan KYC/APU-PPT bank tanpa kompromi sekaligus tetap melayani nasabah secara profesional dengan komunikasi solutif dan percepatan jalur sah. Poin 4 (B): Patuh aturan, tetapi kurang ramah dan kurang solutif bagi nasabah. Poin 3 (C): Tetap melanggar prosedur meski plafon dikurangi. Poin 2 (D) & Poin 1 (E): Pelanggaran berat kepatuhan perbankan dan berisiko pidana pencucian uang.",
  },
  {
    id: "bumn26_akhlak_17",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Pelaporan Insiden Keselamatan Kerja HSE)",
    question:
      "Di terminal operasi BUMN energi, terjadi insiden nyaris celaka (near miss) berupa kebocoran kecil katup pipa yang berhasil Anda tutup cepat tanpa menimbulkan korban. Kepala shift menyarankan tidak perlu mencatatnya di sistem laporan HSE agar rekor nihil insiden bulan ini tidak terganggu. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menuruti saran kepala shift demi menjaga bonus kinerja keselamatan tim bulan ini." },
      { id: "b", text: "Tetap melaporkan insiden near miss tersebut secara akurat di sistem HSE sesuai prosedur keselamatan agar katup segera diaudit dan diganti sebelum memicu kecelakaan fatal." },
      { id: "c", text: "Hanya mencatatnya di buku catatan pribadi tanpa menginput ke sistem HSE perusahaan." },
      { id: "d", text: "Meminta teknisi mengganti katup diam-diam tanpa membuat berita acara insiden." },
      { id: "e", text: "Mengunggah foto kebocoran tersebut ke media sosial pribadi untuk menekan manajemen." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (B): Nilai Amanah dan budaya K3 menuntut transparansi penuh atas setiap near miss agar pencegahan sistemik berjalan dan nyawa pekerja serta aset vital terlindungi. Poin 4 (D): Memperbaiki komponen fisik, tetapi menghilangkan jejak data risiko untuk audit keselamatan. Poin 3 (C): Tidak memicu tindak lanjut resmi. Poin 2 (E): Menyebarkan foto fasilitas vital ke publik tanpa prosedur melanggar kerahasiaan operasional. Poin 1 (A): Menutupi risiko keselamatan demi angka statistik semu.",
  },
  {
    id: "bumn26_akhlak_18",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Larangan Penggunaan Informasi Material / Insider)",
    question:
      "Anda terlibat dalam tim penyusunan laporan keuangan konsolidasian sebuah BUMN terbuka (Tbk) yang akan mengumumkan lonjakan laba bersih signifikan pekan depan. Seorang kerabat menanyakan apakah ia sebaiknya membeli saham perusahaan Anda hari ini. Sikap paling tepat sesuai nilai Amanah adalah:",
    options: [
      { id: "a", text: "Memberinya kode halus bahwa minggu depan akan ada kabar baik tanpa menyebut angka." },
      { id: "b", text: "Menyarankannya membeli saham lewat akun orang lain supaya tidak terdeteksi." },
      { id: "c", text: "Menolak tegas membocorkan informasi material yang belum dipublikasikan dan menyampaikan bahwa keputusan investasi harus mengacu pada keterbukaan informasi resmi bursa." },
      { id: "d", text: "Mengalihkan pembicaraan sambil tersenyum tanpa menjelaskan larangan kerahasiaan data." },
      { id: "e", text: "Membagikan ringkasan draf laba bersih dengan syarat kerabat berjanji tidak memberi tahu siapa pun." },
    ],
    correct: "c",
    scores: { a: 3, b: 1, c: 5, d: 4, e: 2 },
    discussion:
      "Poin 5 (C): Menjaga amanah kerahasiaan informasi material perusahaan terbuka sesuai UU Pasar Modal dan larangan insider trading, serta mengarahkan pada keterbukaan resmi. Poin 4 (D): Tidak membocorkan informasi, namun kurang tegas mengedukasi batas kepatuhan. Poin 3 (A): Memberi sinyal tersembunyi tetap termasuk praktik tipping terlarang. Poin 2 (E): Membagikan draf laporan laba belum rilis melanggar kerahasiaan material berat. Poin 1 (B): Aktif menyarankan rekayasa transaksi lewat akun pihak lain (nominee).",
  },
  {
    id: "bumn26_akhlak_19",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Penggunaan Aset Operasional Perusahaan)",
    question:
      "Kendaraan operasional cabang yang berada di bawah tanggung jawab Anda sedang tidak dipakai pada akhir pekan. Seorang rekan meminjamnya untuk mengangkut barang pindahan rumah keluarganya ke luar kota. Tindakan paling mencerminkan nilai Amanah adalah:",
    options: [
      { id: "a", text: "Meminjamkannya asal rekan mengisi sendiri bahan bakar dan mencucinya sebelum Senin." },
      { id: "b", text: "Meminjamkannya dengan syarat mencatat perjalanan tersebut sebagai survei dinas fiktif." },
      { id: "c", text: "Menyerahkan kuncinya diam-diam agar tidak diketahui bagian umum cabang." },
      { id: "d", text: "Menolak peminjaman aset dinas untuk kepentingan pribadi secara sopan sesuai ketentuan pengelolaan aset perusahaan, lalu menawarkan rekomendasi jasa angkutan luar." },
      { id: "e", text: "Menyuruh rekan meminta izin langsung ke kepala cabang meskipun Anda tahu aturan melarang penggunaan pribadi." },
    ],
    correct: "d",
    scores: { a: 3, b: 1, c: 2, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menjaga integritas pengelolaan aset BUMN agar hanya digunakan untuk kepentingan dinas sekaligus tetap menjaga hubungan kerja santun dengan menawarkan alternatif sah. Poin 4 (E): Tidak langsung melanggar, tetapi melempar keputusan yang aturannya sudah jelas. Poin 3 (A): Mengizinkan pemakaian pribadi aset negara meski bensin ditanggung peminjam tetap menyalahi ketentuan asuransi dan aset. Poin 2 (C) & Poin 1 (B): Penyalahgunaan aset dan pemalsuan administrasi dinas.",
  },
  {
    id: "bumn26_akhlak_20",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Penolakan Mark-Up Biaya Perjalanan Dinas)",
    question:
      "Setelah dinas luar kota bersama tim proyek BUMN, staf penginapan menawarkan mencetak kuitansi hotel dengan nominal 25% lebih tinggi dari harga sebenarnya agar bisa diklaim penuh sesuai pagu maksimal perusahaan. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menerima tawaran itu lalu membagi selisihnya rata untuk kas makan tim." },
      { id: "b", text: "Menerima kuitansi mark-up tersebut karena masih berada di bawah batas pagu perjalanan dinas." },
      { id: "c", text: "Meminta rekan lain yang menandatangani formulir klaim supaya Anda tidak terlibat langsung." },
      { id: "d", text: "Menolak kuitansi mark-up untuk kamar sendiri, namun membiarkan rekan tim lain mengambilnya." },
      { id: "e", text: "Menolak tegas pembuatan kuitansi fiktif, meminta bukti bayar sesuai nominal aktual, dan memastikan seluruh laporan pertanggungjawaban tim bersih dari mark-up." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Memegang prinsip at-cost dan integritas keuangan perusahaan secara penuh bagi diri sendiri maupun tim. Poin 4 (D): Bersih secara pribadi, tetapi belum menjaga integritas kolektif tim. Poin 3 (C): Membiarkan pelanggaran dengan menghindari tanda tangan. Poin 2 (A) & Poin 1 (B): Mark-up kuitansi adalah fraud keuangan meski di bawah pagu maksimal.",
  },
  {
    id: "bumn26_akhlak_21",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Transparansi Penyaluran Dana TJSL / CSR)",
    question:
      "Anda ditugaskan memverifikasi proposal bantuan program Tanggung Jawab Sosial dan Lingkungan (TJSL) BUMN untuk pengembangan sarana air bersih desa. Salah satu pengusul yang ternyata kenalan lama Anda mengajukan anggaran alat yang harganya jauh di atas harga pasar. Langkah paling tepat adalah:",
    options: [
      { id: "a", text: "Melakukan verifikasi harga pasar secara objektif, meminta revisi RAB sesuai standar kewajaran, dan mendeklarasikan hubungan perkenalan kepada komite seleksi agar penilaian tetap independen." },
      { id: "b", text: "Menyetujui dulu proposalnya lalu memotong pencairannya secara lisan di belakang." },
      { id: "c", text: "Langsung meloloskan proposal tersebut karena program air bersih tujuannya mulia." },
      { id: "d", text: "Meminta pengusul menurunkan harga tanpa melaporkan adanya potensi benturan kepentingan." },
      { id: "e", text: "Menggugurkan proposal tersebut tanpa memberi kesempatan klarifikasi teknis." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Menegakkan akuntabilitas dana TJSL melalui verifikasi harga wajar sekaligus transparan mendeklarasikan potensi konflik kepentingan kepada komite. Poin 4 (D): Menjaga kewajaran harga, namun belum menerapkan deklarasi konflik kepentingan. Poin 3 (E): Kurang objektif karena tidak menguji klarifikasi teknis. Poin 2 (B) & Poin 1 (C): Merusak tata kelola dan akuntabilitas dana sosial perusahaan.",
  },
  {
    id: "bumn26_akhlak_22",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Kejujuran Mengakui Kesalahan Hitung Distribusi)",
    question:
      "Anda menyadari baru saja salah memasukkan angka alokasi pengiriman stok ke dua cabang ritel BUMN sehingga satu cabang kelebihan pasokan dan cabang lain berisiko kehabisan barang besok pagi. Tindakan paling mencerminkan nilai Amanah adalah:",
    options: [
      { id: "a", text: "Menunggu cabang yang kekurangan melapor dulu baru mencari alasan keterlambatan ekspedisi." },
      { id: "b", text: "Segera mengakui kesalahan input kepada koordinator logistik, menghubungi kedua cabang terkait untuk penyesuaian pengiriman darurat, dan menerapkan pengecekan silang sebelum rilis surat jalan." },
      { id: "c", text: "Menyalahkan sistem ERP yang lambat di hadapan atasan agar terhindar dari evaluasi." },
      { id: "d", text: "Memperbaiki angka di spreadsheet internal tanpa memberi tahu tim gudang yang sudah memuat barang." },
      { id: "e", text: "Menelepon sopir ekspedisi secara pribadi tanpa melapor ke koordinator logistik." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 1, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Bertanggung jawab penuh atas kekeliruan sendiri, bergerak cepat memitigasi dampak bisnis bagi kedua cabang lewat jalur resmi, dan memperbaiki kontrol agar tidak terulang. Poin 4 (E): Berusaha memperbaiki cepat tetapi melewati koordinasi resmi logistik. Poin 3 (D): Tidak menghentikan kesalahan pengiriman fisik. Poin 2 (A) & Poin 1 (C): Menutupi kesalahan dan melempar tanggung jawab.",
  },
  {
    id: "bumn26_akhlak_23",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Pelindungan Data Pribadi Pelanggan BUMN)",
    question:
      "Seorang kenalan dari perusahaan asuransi swasta meminta daftar nomor telepon dan alamat email pelanggan ritel di cabang BUMN Anda untuk penawaran produk, dengan imbalan komisi per prospek yang berhasil. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Memberikan sebagian data pelanggan lama yang sudah jarang bertransaksi." },
      { id: "b", text: "Menyerahkan data tersebut selama kenalan berjanji tidak menyebut sumber datanya." },
      { id: "c", text: "Menolak tegas permintaan tersebut karena melanggar kerahasiaan data pelanggan dan UU Pelindungan Data Pribadi, serta melaporkan upaya pengumpulan data tidak sah tersebut ke fungsi kepatuhan." },
      { id: "d", text: "Menolak permintaannya tanpa melapor ke unit kepatuhan maupun keamanan informasi." },
      { id: "e", text: "Menyarankannya meminta langsung ke bagian pemasaran cabang dengan imbalan serupa." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Melindungi privasi pelanggan sesuai UU PDP dan kode etik BUMN secara tegas sekaligus melakukan eskalasi agar celah upaya perolehan data ilegal terpantau unit kepatuhan. Poin 4 (D): Menolak secara pribadi sudah tepat, namun eskalasi membantu melindungi rekan lain. Poin 3 (E): Membuka peluang pelanggaran di unit lain. Poin 2 (A) & Poin 1 (B): Pembocoran data pribadi adalah pelanggaran hukum berat.",
  },
  {
    id: "bumn26_akhlak_24",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Konsistensi Janji & SLA Layanan)",
    question:
      "Anda berjanji kepada klien korporasi akan mengirim proposal revisi tarif paling lambat pukul 15.00 WIB. Pada pukul 13.00 WIB, tim legal mengabarkan ada satu klausul yang masih butuh waktu verifikasi hingga pukul 17.00 WIB. Tindakan paling berintegritas adalah:",
    options: [
      { id: "a", text: "Tetap diam sampai pukul 17.00 WIB lalu mengirim proposal seolah tidak ada perubahan jadwal." },
      { id: "b", text: "Mengirim draf yang belum diverifikasi tim legal pada pukul 15.00 WIB supaya terlihat tepat waktu." },
      { id: "c", text: "Menyuruh staf administrasi mengirim pesan singkat bahwa klien harap menunggu tanpa kepastian jam." },
      { id: "d", text: "Segera menghubungi klien sebelum pukul 15.00 WIB untuk menyampaikan pembaruan jujur soal finalisasi klausul legal, memberikan estimasi baru pukul 17.00 WIB, dan menepatinya tepat waktu." },
      { id: "e", text: "Menyampaikan ke klien bahwa penundaan terjadi karena tim legal bekerja lambat." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Memegang kepercayaan klien melalui komunikasi proaktif sebelum tenggat, memberi kepastian waktu realistis, menjaga akurasi legal, dan menepati komitmen baru. Poin 4 (E): Memberi kabar awal, namun menyalahkan tim internal di depan klien tidak profesional. Poin 3 (C): Tidak memberi kepastian waktu. Poin 2 (A): Membiarkan klien menunggu tanpa kabar. Poin 1 (B): Mengirim dokumen kontrak belum sah berisiko hukum bagi perusahaan.",
  },
  {
    id: "bumn26_akhlak_25",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Penolakan Gratifikasi Hari Raya dari Mitra)",
    question:
      "Menjelang hari raya, rekanan penyedia jasa pemeliharaan gedung BUMN mengirimkan bingkisan gadget bernilai jutaan rupiah ke alamat rumah Anda dengan kartu ucapan terima kasih atas kerja sama proyek tahun ini. Langkah paling tepat adalah:",
    options: [
      { id: "a", text: "Menyimpannya di rumah karena dikirim di luar jam kerja dan di luar kantor." },
      { id: "b", text: "Menukar barang tersebut dengan bingkisan yang nilainya lebih kecil agar terasa wajar." },
      { id: "c", text: "Membagikannya langsung ke satpam kantor tanpa membuat catatan pelaporan." },
      { id: "d", text: "Mengembalikannya secara pribadi tanpa melapor ke Unit Pengendalian Gratifikasi (UPG) perusahaan." },
      { id: "e", text: "Menolak atau mengembalikan bingkisan tersebut secara sopan sesuai kebijakan anti-gratifikasi perusahaan, serta melaporkannya melalui Unit Pengendalian Gratifikasi (UPG) agar tercatat transparan." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menjalankan kebijakan anti-gratifikasi BUMN dan pedoman KPK secara lengkap melalui penolakan/pengembalian santun dan pelaporan resmi ke UPG perusahaan. Poin 4 (D): Sudah menolak/mengembalikan namun belum terdokumentasi di sistem kepatuhan UPG. Poin 3 (C): Memindahtangankan tanpa laporan tidak menghapus catatan penerimaan. Poin 2 (B) & Poin 1 (A): Melanggar kode etik integritas dan peraturan gratifikasi.",
  },
  {
    id: "bumn26_akhlak_26",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Keterbukaan Saat Audit Internal SPI)",
    question:
      "Satuan Pengawas Intern (SPI) sedang mengaudit proses persetujuan pembelian suku cadang di unit Anda. Anda menemukan dua dokumen pendukung transaksi bulan lalu ternyata belum ditandatangani lengkap oleh pejabat berwenang. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menyajikan dokumen apa adanya secara transparan kepada auditor SPI, menjelaskan kronologi kekurangannya, serta segera melengkapi perbaikan pengendalian internal sesuai rekomendasi audit." },
      { id: "b", text: "Menyembunyikan sementara dua map transaksi tersebut sampai audit selesai." },
      { id: "c", text: "Meminta pejabat terkait menandatangani dokumen dengan tanggal mundur (backdate) diam-diam." },
      { id: "d", text: "Menyerahkan berkas tanpa memberi penjelasan apa pun lalu berharap auditor tidak menyadarinya." },
      { id: "e", text: "Membuat surat keterangan internal untuk melampirkan alasan kelalaian setelah auditor menemukannya." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 3, e: 4 },
    discussion:
      "Poin 5 (A): Bersikap jujur dan kooperatif dalam audit SPI demi perbaikan tata kelola perusahaan (GCG) tanpa merekayasa bukti. Poin 4 (E): Jujur saat ditemukan, namun kurang proaktif mengungkap fakta sejak awal. Poin 3 (D): Pasif menyembunyikan informasi relevan. Poin 2 (C) & Poin 1 (B): Pemalsuan tanggal (backdating) dan penyembunyian bukti audit merupakan pelanggaran integritas berat.",
  },
  {
    id: "bumn26_akhlak_27",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Akurasi Laporan Kinerja KPI Cabang)",
    question:
      "Pada akhir kuartal, capaian transaksi digital cabang Anda berada di angka 98,5% dari target 100%. Seorang rekan mengusulkan agar seluruh pegawai membuka akun transaksi fiktif masing-masing selama satu hari supaya target tercapai 100%. Respons paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Ikut membuka akun fiktif agar seluruh cabang mendapat insentif penuh." },
      { id: "b", text: "Menolak tegas praktik transaksi fiktif, melaporkan capaian riil 98,5% apa adanya, dan mengajak tim mengejar kekurangan 1,5% lewat aktivasi pelanggan nyata di sisa hari kerja." },
      { id: "c", text: "Tidak ikut membuka akun fiktif tetapi membiarkan rekan lain melakukannya." },
      { id: "d", text: "Menolak usulan tersebut dan langsung pasrah menutup buku di 98,5% tanpa upaya pemasaran tambahan." },
      { id: "e", text: "Meminta anggota keluarga membuat akun lalu langsung menutupnya besok setelah laporan dicetak." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (B): Menolak manipulasi angka kinerja (window dressing/fiktif), menjaga kejujuran pelaporan KPI, sekaligus tetap berorientasi prestasi lewat akuisisi pelanggan riil. Poin 4 (D): Jujur menolak manipulasi, tetapi belum mengupayakan solusi bisnis sah di sisa waktu. Poin 3 (C): Membiarkan praktik manipulatif di tim. Poin 2 (E) & Poin 1 (A): Manipulasi KPI merusak data strategis perusahaan.",
  },
  {
    id: "bumn26_akhlak_28",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Integritas Pengadaan Digital / e-Procurement)",
    question:
      "Sebagai anggota tim penyusun spesifikasi teknis tender perangkat lunak di BUMN, seorang perwakilan vendor meminta Anda menambahkan satu persyaratan merek fitur unik yang hanya dimiliki produk mereka agar pesaing gugur di tahap administrasi. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Memasukkan syarat tersebut karena produk vendor itu memang sudah sering dipakai." },
      { id: "b", text: "Memasukkan syarat tersebut secara samar agar tidak mudah dikenali panitia lelang." },
      { id: "c", text: "Menolak permintaan tersebut dan menyusun spesifikasi berbasis kebutuhan fungsional serta standar terbuka agar persaingan tender berjalan adil, transparan, dan menghasilkan nilai terbaik bagi perusahaan." },
      { id: "d", text: "Menolak permintaan vendor secara pribadi tanpa meninjau apakah draf spesifikasi sudah netral." },
      { id: "e", text: "Menyerahkan usulan vendor tersebut ke rapat tim agar mereka yang memutuskan." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menjaga keadilan dan transparansi e-procurement (prinsip GCG) dengan spesifikasi berbasis kinerja/fungsional yang netral merek sehingga perusahaan memperoleh kualitas dan harga optimal. Poin 4 (D): Menolak secara prinsip namun kurang menyeluruh memverifikasi kenetralan dokumen. Poin 3 (E): Membawa usulan penguncian merek ke rapat tidak seharusnya dilakukan. Poin 2 (A) & Poin 1 (B): Pengaturan spesifikasi mengarah ke persekongkolan tender.",
  },
  {
    id: "bumn26_akhlak_29",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Disiplin Jam Kerja & Akuntabilitas Kerja Hibrida)",
    question:
      "Perusahaan menerapkan jadwal kerja hibrida dua hari dari rumah (WFH). Anda menyelesaikan tugas rutin lebih cepat pukul 13.00 WIB sementara jam kerja resmi hingga 17.00 WIB. Sikap paling bertanggung jawab mencerminkan nilai Amanah adalah:",
    options: [
      { id: "a", text: "Langsung pergi mengurus urusan pribadi dan menonaktifkan notifikasi ponsel kantor." },
      { id: "b", text: "Memasang aplikasi penggerak kursor agar status daring terlihat aktif padahal tidak bekerja." },
      { id: "c", text: "Tetap siaga membalas pesan saja tanpa memanfaatkan waktu untuk tugas produktif lain." },
      { id: "d", text: "Memanfaatkan sisa jam kerja untuk memeriksa ulang kualitas pekerjaan, menyelesaikan backlog prioritas berikutnya, atau menawarkan bantuan ke rekan tim yang bebannya masih padat sambil tetap responsif." },
      { id: "e", text: "Mengabari atasan bahwa pekerjaan selesai lalu langsung beristirahat sampai sore." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Memegang amanah waktu kerja secara mandiri tanpa perlu diawasi dengan meningkatkan mutu hasil, menuntaskan backlog, dan mendukung tim. Poin 4 (E): Transparan melapor ke atasan, namun belum proaktif memberi kontribusi tambahan pada jam kerja aktif. Poin 3 (C): Pasif sekadar menjaga status online. Poin 2 (A) & Poin 1 (B): Mengabaikan kewajiban jam kerja dan memalsukan kehadiran daring.",
  },

  // =========================================================================
  // PILAR KOMPETEN (30..43)
  // =========================================================================
  {
    id: "bumn26_akhlak_30",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Root-Cause Analysis Gangguan Layanan)",
    question:
      "Aplikasi layanan pelanggan BUMN di unit Anda mengalami perlambatan transaksi dua kali berturut-turut setiap tanggal gajian. Rekan Anda menyarankan cukup merestart server tiap kali melambat. Tindakan paling mencerminkan nilai Kompeten adalah:",
    options: [
      { id: "a", text: "Mengikuti saran restart server karena paling cepat dan tidak butuh analisis panjang." },
      { id: "b", text: "Menyalahkan penyedia jaringan internet eksternal tanpa memeriksa log aplikasi." },
      { id: "c", text: "Menunggu keluhan pelanggan menumpuk baru membentuk tim perbaikan." },
      { id: "d", text: "Melakukan restart sementara agar layanan pulih, lalu membiarkannya sampai bulan depan." },
      { id: "e", text: "Memulihkan layanan secepatnya lalu memimpin analisis akar masalah (root-cause analysis) pada log database dan kapasitas server serta menerapkan perbaikan permanen sebelum siklus puncak berikutnya." },
    ],
    correct: "e",
    scores: { a: 3, b: 1, c: 2, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menyelesaikan tugas dengan kualitas terbaik melalui pemulihan cepat disertai root-cause analysis dan perbaikan arsitektur permanen agar masalah berulang tuntas. Poin 4 (D): Menangani gejala sementara tetapi tidak mencegah kejadian berulang. Poin 3 (A): Solusi tambal sulam. Poin 2 (C) & Poin 1 (B): Reaktif dan menghindar dari tanggung jawab teknis.",
  },
  {
    id: "bumn26_akhlak_31",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Standar Pengujian Kualitas Sebelum Go-Live)",
    question:
      "Tim Anda dijadwalkan meluncurkan fitur pembayaran baru di aplikasi BUMN besok pagi, tetapi pengujian keamanan terakhir masih menemukan satu celah validasi nominal pada skenario tertentu. Sikap paling mencerminkan nilai Kompeten adalah:",
    options: [
      { id: "a", text: "Melaporkan temuan celah secara terukur kepada manajer proyek, menunda rilis fitur bermasalah hingga patch selesai diuji ulang penuh, dan memastikan standar mutu zero-defect finansial terpenuhi." },
      { id: "b", text: "Tetap meluncurkan fitur sesuai jadwal lalu memperbaikinya diam-diam minggu depan." },
      { id: "c", text: "Menghapus skenario uji tersebut dari laporan QA supaya status pengujian tampak lulus 100%." },
      { id: "d", text: "Mengirim email laporan singkat di akhir jam kerja tanpa memberi opsi mitigasi teknis." },
      { id: "e", text: "Tetap merilis fitur dengan peringatan kecil di catatan pembaruan." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Mengutamakan standar kualitas tertinggi dan keselamatan transaksi nasabah dengan keputusan berbasis data uji QA serta komunikasi solusi perbaikan yang terukur. Poin 4 (D): Jujur melapor namun kurang aktif menyusun opsi mitigasi. Poin 3 (E) & Poin 2 (B): Merilis celah finansial ke produksi berisiko kerugian besar. Poin 1 (C): Memalsukan hasil pengujian kualitas.",
  },
  {
    id: "bumn26_akhlak_32",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Sertifikasi & Pembaruan Kompetensi Profesi)",
    question:
      "Regulasi baru mewajibkan analis risiko di sektor jasa keuangan BUMN menguasai standar perhitungan risiko iklim (ESG risk) dalam dua tahun ke depan, sementara materi tersebut belum pernah Anda pelajari. Langkah proaktif paling tepat adalah:",
    options: [
      { id: "a", text: "Menunggu hingga aturan benar-benar berlaku penuh baru meminta perusahaan membiayai kursus." },
      { id: "b", text: "Mulai mempelajari kerangka ESG risk dari publikasi regulator dan pelatihan mandiri sekarang, mengajukan sertifikasi relevan dalam rencana pengembangan individu, serta membagikan ringkasannya ke tim." },
      { id: "c", text: "Mengandalkan rekan yang lebih muda untuk mengerjakan bagian ESG saat nanti diterapkan." },
      { id: "d", text: "Mempelajari sedikit materinya untuk diri sendiri tanpa mencatat atau membagikannya ke unit." },
      { id: "e", text: "Menganggap aturan baru tersebut hanya formalitas administratif yang tidak perlu didalami." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 2, d: 4, e: 1 },
    discussion:
      "Poin 5 (B): Aktif mengembangkan kapabilitas diri jauh sebelum tenggat wajib, menyelaraskannya dengan rencana pengembangan karier, dan memperkuat kompetensi tim melalui berbagi pengetahuan. Poin 4 (D): Sudah belajar mandiri, tetapi belum berdampak ke peningkatan kapabilitas tim. Poin 3 (A): Menunggu terlalu pasif. Poin 2 (C) & Poin 1 (E): Tidak mau berkembang menghadapi tuntutan kompetensi baru.",
  },
  {
    id: "bumn26_akhlak_33",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Dokumentasi SOP & Transfer Pengetahuan)",
    question:
      "Anda satu-satunya staf di divisi yang menguasai skrip otomatisasi rekonsiliasi data harian yang menghemat 4 jam kerja per hari. Bulan depan Anda akan mengambil cuti panjang dua minggu. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Membiarkan tim kembali mengerjakan rekonsiliasi secara manual selama Anda cuti." },
      { id: "b", text: "Menyuruh rekan menelepon Anda saat cuti jika ada error pada skrip." },
      { id: "c", text: "Menyusun dokumentasi SOP langkah demi langkah yang jelas, melatih minimal dua rekan cadangan melalui praktik langsung sebelum cuti, dan memastikan mereka mandiri menangani skenario gangguan umum." },
      { id: "d", text: "Mengirimkan file skrip ke grup tim sehari sebelum cuti tanpa sesi simulasi." },
      { id: "e", text: "Menyimpan cara kerjanya secara pribadi agar peran Anda tetap dirasakan paling penting." },
    ],
    correct: "c",
    scores: { a: 2, b: 3, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Menjalankan panduan perilaku Kompeten (membantu orang lain belajar) dan menjaga keberlangsungan bisnis (business continuity) dengan SOP tertulis dan praktik langsung sebelum cuti. Poin 4 (D): Berbagi file adalah langkah baik, namun tanpa pelatihan risiko error operasional tinggi. Poin 3 (B) & Poin 2 (A): Tidak membangun kemandirian tim. Poin 1 (E): Menimbun pengetahuan merugikan organisasi.",
  },
  {
    id: "bumn26_akhlak_34",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Ketajaman Analisis Kelayakan Bisnis)",
    question:
      "Atasan meminta Anda meninjau proposal ekspansi gudang distribusi baru dengan waktu dua hari. Anda melihat proyeksi pendapatan dalam proposal terlalu optimistis karena belum memperhitungkan tren kenaikan biaya logistik regional. Sikap paling kompeten adalah:",
    options: [
      { id: "a", text: "Langsung menyetujui proposal itu karena disusun oleh konsultan eksternal ternama." },
      { id: "b", text: "Menolak proposal tanpa melampirkan perhitungan tandingan agar rapat cepat selesai." },
      { id: "c", text: "Menambahkan catatan kaki singkat tanpa menghitung ulang sensitivitas keuangannya." },
      { id: "d", text: "Menyusun analisis sensitivitas berbasis data biaya logistik aktual (skenario konservatif, moderat, optimistis) lalu memaparkan rekomendasi mitigasi yang objektif kepada atasan." },
      { id: "e", text: "Menyampaikan keraguan secara lisan di lorong kantor tanpa dokumen analisis tertulis." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 4, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Memberikan hasil kerja berstandar analitis tinggi melalui uji sensitivitas berbasis data aktual dan rekomendasi mitigasi konkret untuk mendukung keputusan direksi. Poin 4 (C): Menangkap kelemahan asumsi tetapi belum menyajikan dampak finansial terukur. Poin 3 (E): Masukan informal kurang kuat sebagai dasar keputusan bisnis. Poin 2 (B) & Poin 1 (A): Tidak analitis dan berisiko salah investasi.",
  },
  {
    id: "bumn26_akhlak_35",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Evaluasi Post-Mortem Proyek Gagal)",
    question:
      "Kampanye peluncuran layanan digital cabang yang Anda pimpin hanya mencapai 55% dari target akuisisi pengguna baru. Langkah paling mencerminkan pola pikir Kompeten adalah:",
    options: [
      { id: "a", text: "Segera melupakan kampanye tersebut dan beralih ke program lain tanpa evaluasi." },
      { id: "b", text: "Menyalahkan tim pemasaran pusat karena materi iklannya dianggap kurang menarik." },
      { id: "c", text: "Membuat laporan singkat yang hanya menonjolkan sisi positif kampanye saja." },
      { id: "d", text: "Mencatat kekurangan kampanye untuk diri sendiri tanpa mendiskusikannya bersama tim." },
      { id: "e", text: "Memimpin sesi post-mortem berbasis data corong konversi bersama tim untuk membedah titik hambatan utama, mendokumentasikan pelajaran kunci, dan merancang perbaikan konkret bagi gelombang berikutnya." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Mengubah kegagalan target menjadi pembelajaran organisasi berbasis data (post-mortem) yang meningkatkan kapabilitas seluruh tim pada eksekusi berikutnya. Poin 4 (D): Reflektif secara pribadi tetapi belum menularkan pembelajaran ke tim. Poin 3 (C): Mengaburkan fakta evaluasi. Poin 2 (A) & Poin 1 (B): Mengulang kesalahan dan saling menyalahkan.",
  },
  {
    id: "bumn26_akhlak_36",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Pembimbingan Peserta Magang Magenta BUMN)",
    question:
      "Anda ditunjuk menjadi mentor bagi dua mahasiswa peserta program Magang Generasi Bertalenta (Magenta) BUMN selama tiga bulan. Kesibukan operasional harian Anda sedang cukup tinggi. Pendekatan mentoring paling tepat adalah:",
    options: [
      { id: "a", text: "Menyusun proyek mini terukur yang bernilai bagi unit, menjadwalkan sesi review mingguan singkat 20 menit untuk umpan balik teknis, dan memberi ruang bagi mereka mempresentasikan hasilnya." },
      { id: "b", text: "Menyuruh mereka hanya membantu fotokopi dan mengantar dokumen agar tidak mengganggu pekerjaan utama." },
      { id: "c", text: "Membiarkan mereka membaca buku pedoman sendiri di sudut ruangan sampai masa magang selesai." },
      { id: "d", text: "Memberikan tugas operasional sesekali tanpa umpan balik tertulis maupun target belajar." },
      { id: "e", text: "Menyerahkan tanggung jawab bimbingan mereka sepenuhnya kepada staf administrasi." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Mengelola waktu efektif dengan proyek mini berdampak nyata dan review rutin singkat sehingga peserta magang belajar kompetensi sejati sekaligus membantu produktivitas unit. Poin 4 (D): Memberi paparan kerja nyata namun kurang terstruktur dalam umpan balik. Poin 3 (E), Poin 2 (B), dan Poin 1 (C): Mengabaikan tanggung jawab pembinaan talenta muda.",
  },
  {
    id: "bumn26_akhlak_37",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Benchmarking Praktik Terbaik Industri)",
    question:
      "Waktu tunggu bongkar muat di terminal logistik BUMN tempat Anda bekerja 20% lebih lama dibanding standar rata-rata pelabuhan regional terbaik. Sebagai analis operasional, langkah paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menganggap perbandingan dengan pelabuhan regional tidak relevan karena kondisi lokal berbeda." },
      { id: "b", text: "Memetakan tiap tahapan proses bongkar muat saat ini, mempelajari praktik terbaik terminal regional yang paling relevan, lalu menyusun usulan perbaikan alur prioritas berbasis data lapangan." },
      { id: "c", text: "Meminta operator crane bekerja lembur lebih lama tanpa membenahi kemacetan alur dokumen." },
      { id: "d", text: "Menyalin mentah seluruh SOP pelabuhan luar negeri tanpa menguji kecocokannya dengan peralatan lokal." },
      { id: "e", text: "Mencatat selisih 20% tersebut di laporan bulanan tanpa mengusulkan kajian perbaikan." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (B): Menggunakan benchmarking secara cerdas dengan mendiagnosis bottleneck lokal dulu lalu mengadaptasi praktik terbaik yang kontekstual dan terukur. Poin 4 (D): Ada inisiatif belajar dari luar, namun adopsi tanpa penyesuaian lokal berisiko gagal. Poin 3 (C): Menambah beban pekerja tanpa memperbaiki akar kemacetan. Poin 2 (E) & Poin 1 (A): Tidak berorientasi peningkatan mutu.",
  },
  {
    id: "bumn26_akhlak_38",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Menjaga Mutu Produk di Atas Standar Minimal)",
    question:
      "Pada lini produksi BUMN farmasi, satu batch produk sebenarnya masih lolos batas toleransi minimal standar mutu, namun tren pengukuran menunjukkan penyimpangan kecil yang makin mendekati ambang batas. Tindakan paling kompeten adalah:",
    options: [
      { id: "a", text: "Membiarkannya karena secara administratif masih berada di dalam batas toleransi." },
      { id: "b", text: "Mempercepat kecepatan mesin produksi supaya target kuantitas hari ini cepat tercapai." },
      { id: "c", text: "Segera melaporkan tren penyimpangan tersebut, menjadwalkan kalibrasi ulang mesin bersama tim pemeliharaan, dan menerapkan pemantauan ketat agar kualitas batch berikutnya kembali ke pusat standar optimal." },
      { id: "d", text: "Mencatat tren tersebut untuk dilihat lagi pada evaluasi kuartal mendatang." },
      { id: "e", text: "Menghentikan seluruh pabrik tanpa koordinasi dengan kepala produksi dan tim QA." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menerapkan pengendalian mutu preventif (statistical process control) sebelum produk keluar batas aman melalui koordinasi kalibrasi bersama tim pemeliharaan dan QA. Poin 4 (D): Mencatat tren namun terlalu lambat bertindak. Poin 3 (E): Peduli mutu tetapi bertindak sepihak tanpa koordinasi. Poin 2 (A) & Poin 1 (B): Mengabaikan sinyal dini penurunan kualitas produk kesehatan.",
  },
  {
    id: "bumn26_akhlak_39",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Penguasaan Alat Kerja Digital & ERP)",
    question:
      "Perusahaan baru saja meluncurkan modul pelaporan keuangan berbasis dashboard BI untuk menggantikan kompilasi manual 12 file spreadsheet tiap bulan. Sebagian rekan merasa lebih nyaman dengan cara lama. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Tetap memakai cara manual karena sudah hafal rumusnya sejak lima tahun lalu." },
      { id: "b", text: "Menunggu sampai sistem manual resmi dilarang baru mulai membuka dashboard BI." },
      { id: "c", text: "Meminta staf magang menginput ke dashboard BI sementara Anda tetap memakai file lama." },
      { id: "d", text: "Mempelajari fitur dashboard BI hingga mahir, memvalidasi kesesuaian angkanya terhadap laporan resmi, dan membantu rekan satu unit bermigrasi lewat panduan singkat." },
      { id: "e", text: "Memakai dashboard BI untuk laporan sendiri tanpa membantu rekan yang masih kesulitan." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menguasai perangkat kerja modern secara tuntas, memastikan validitas data, serta menularkan kemahiran tersebut ke rekan satu tim. Poin 4 (E): Menguasai alat untuk diri sendiri, tetapi belum menjalankan peran membantu orang lain belajar. Poin 3 (C), Poin 2 (B), dan Poin 1 (A): Resisten terhadap peningkatan produktivitas.",
  },
  {
    id: "bumn26_akhlak_40",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Akurasi Presentasi Data di Depan Direksi)",
    question:
      "Tiga puluh menit sebelum rapat tinjauan bisnis bersama direksi, Anda menemukan satu grafik pertumbuhan cabang di salindia presentasi memakai satuan persentase yang salah hitung karena salah rentang sel. Tindakan paling tepat adalah:",
    options: [
      { id: "a", text: "Membiarkannya saja dengan harapan direksi tidak memeriksa angka detail di grafik." },
      { id: "b", text: "Menghapus grafik tersebut mendadak tanpa memberi tahu pimpinan presentasi." },
      { id: "c", text: "Tetap menampilkan grafik salah itu lalu meralatnya secara lisan sambil bergumam." },
      { id: "d", text: "Memperbaiki file setelah rapat selesai lalu mengirimkannya lewat email tanpa ralat saat rapat." },
      { id: "e", text: "Segera memperbaiki perhitungan dan grafiknya, memverifikasi ulang seluruh angka terkait, lalu memperbarui dek presentasi sebelum rapat dimulai serta menginformasikan koreksi tersebut ke pimpinan." },
    ],
    correct: "e",
    scores: { a: 1, b: 3, c: 4, d: 2, e: 5 },
    discussion:
      "Poin 5 (E): Menunjukkan standar akurasi kerja tertinggi (attention to detail) dengan segera mengoreksi dan memverifikasi ulang seluruh data terkait sebelum rapat agar keputusan direksi berbasis fakta tepat. Poin 4 (C): Jujur meralat lisan, namun lebih profesional jika grafik sudah dibenahi sebelum tampil. Poin 3 (B): Menghapus tanpa koordinasi mengganggu alur pemaparan. Poin 2 (D) & Poin 1 (A): Membiarkan direksi mengambil keputusan dari data keliru.",
  },
  {
    id: "bumn26_akhlak_41",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Peningkatan Kemampuan Komunikasi Teknis)",
    question:
      "Anda seorang insinyur jaringan yang diminta menjelaskan penyebab gangguan dan rencana penguatan sistem kepada jajaran manajemen non-teknis. Pada rapat sebelumnya, peserta terlihat bingung karena penjelasan Anda terlalu penuh istilah teknis. Perbaikan paling tepat adalah:",
    options: [
      { id: "a", text: "Menyusun ringkasan eksekutif dalam bahasa bisnis yang jelas (dampak layanan, akar masalah, biaya, dan jadwal pemulihan) sambil menyiapkan lampiran teknis rinci bila ditanyakan." },
      { id: "b", text: "Meminta peserta rapat mempelajari istilah jaringan dulu sebelum menghadiri rapat berikutnya." },
      { id: "c", text: "Mengurangi isi presentasi menjadi dua kalimat umum tanpa data dampak yang jelas." },
      { id: "d", text: "Tetap menggunakan istilah teknis penuh namun menambah daftar glosarium di halaman terakhir." },
      { id: "e", text: "Meminta rekan bagian humas yang mempresentasikan seluruh materi teknis Anda." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Kompetensi profesional mencakup kemampuan menerjemahkan kompleksitas teknis menjadi informasi strategis yang mudah dipahami pengambil keputusan tanpa kehilangan kedalaman data. Poin 4 (D): Ada niat membantu dengan glosarium, tetapi alur utama tetap sulit dicerna. Poin 3 (E): Menghindari pengembangan skill komunikasi. Poin 2 (C) & Poin 1 (B): Tidak solutif terhadap kebutuhan audiens.",
  },
  {
    id: "bumn26_akhlak_42",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Menghadapi Umpan Balik Kinerja Konstruktif)",
    question:
      "Dalam evaluasi tengah tahun, manajer menilai kemampuan analisis teknis Anda sangat baik, tetapi ketepatan waktu penyelesaian laporan mingguan masih sering meleset satu hari. Respons paling mencerminkan nilai Kompeten adalah:",
    options: [
      { id: "a", text: "Membela diri dengan menyatakan kualitas lebih penting daripada ketepatan waktu." },
      { id: "b", text: "Menerima masukan dengan terbuka, memetakan penyebab keterlambatan pada alur kerja Anda, menyepakati sistem pengingat dan jadwal pengumpulan data lebih awal, lalu memantau konsistensinya tiap pekan." },
      { id: "c", text: "Mengurangi kedalaman analisis secara drastis supaya laporan selalu selesai lebih cepat." },
      { id: "d", text: "Mengangguk setuju saat evaluasi lalu tetap menjalankan pola kerja lama." },
      { id: "e", text: "Berjanji akan lebih rajin lembur setiap minggu tanpa menata ulang alur kerja." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 2, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Menerima umpan balik dengan sikap bertumbuh (growth mindset) dan memperbaiki sistem kerja secara terukur sehingga kualitas tinggi dan ketepatan waktu tercapai bersamaan. Poin 4 (E): Ada niat memperbaiki tetapi mengandalkan lembur tidak berkelanjutan. Poin 3 (D): Tidak ada aksi perbaikan nyata. Poin 2 (C) & Poin 1 (A): Mengorbankan mutu atau defensif terhadap evaluasi.",
  },
  {
    id: "bumn26_akhlak_43",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Kesiapan Penanganan Lonjakan Layanan Musiman)",
    question:
      "Sebagai koordinator layanan pelanggan BUMN transportasi menjelang puncak arus mudik, Anda tahu volume transaksi dan keluhan akan naik tiga kali lipat. Persiapan paling mencerminkan nilai Kompeten adalah:",
    options: [
      { id: "a", text: "Menunggu hari puncak tiba lalu menambah petugas seadanya jika antrean membludak." },
      { id: "b", text: "Mengirim imbauan agar penumpang tidak komplain karena musim mudik memang ramai." },
      { id: "c", text: "Melakukan simulasi beban puncak lebih awal, menyiapkan panduan penanganan cepat (FAQ & skrip eskalasi), melatih petugas tambahan, dan menetapkan titik pantau SLA harian selama masa puncak." },
      { id: "d", text: "Menambah jam kerja petugas tetap tanpa menyiapkan panduan eskalasi masalah umum." },
      { id: "e", text: "Mengandalkan catatan pengalaman mudik tiga tahun lalu tanpa mengecek kapasitas sistem baru." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menyiapkan operasi layanan berstandar tinggi melalui simulasi kapasitas, kesiapan SDM tambahan, panduan respons cepat, dan pemantauan SLA harian. Poin 4 (D): Menambah kapasitas tenaga tetapi rentan kelelahan dan inkonsistensi penanganan. Poin 3 (E): Data lama belum tentu sesuai kondisi sistem kini. Poin 2 (A) & Poin 1 (B): Reaktif dan mengabaikan standar kualitas layanan publik.",
  },

  // =========================================================================
  // PILAR HARMONIS (44..57)
  // =========================================================================
  {
    id: "bumn26_akhlak_44",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Sinergi Lintas Generasi di Kantor Cabang)",
    question:
      "Di unit kerja Anda terjadi gesekan halus: pegawai senior merasa pegawai baru terlalu cepat mengubah pola komunikasi ke aplikasi chat singkat, sementara pegawai baru merasa senior terlalu kaku dengan prosedur memo panjang. Sebagai anggota tim, peran terbaik Anda adalah:",
    options: [
      { id: "a", text: "Ikut mengelompok bersama rekan seusia agar suasana kerja terasa lebih nyaman." },
      { id: "b", text: "Meminta pegawai baru mengikuti sepenuhnya cara lama tanpa kompromi." },
      { id: "c", text: "Membiarkan kedua kelompok berjalan sendiri-sendiri selama tugas masih selesai." },
      { id: "d", text: "Menjembatani diskusi hangat untuk menyepakati aturan komunikasi bersama: chat cepat untuk koordinasi harian dan dokumentasi ringkas resmi untuk keputusan penting, sehingga kekuatan kedua generasi saling melengkapi." },
      { id: "e", text: "Menyarankan kedua pihak agar tidak terlalu sering berkomunikasi langsung." },
    ],
    correct: "d",
    scores: { a: 2, b: 3, c: 4, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Menghargai setiap orang tanpa memandang latar belakang atau usia serta membangun lingkungan kerja kondusif melalui kesepakatan komunikasi yang memanfaatkan keunggulan lintas generasi. Poin 4 (C): Tidak memperkeruh konflik tetapi membiarkan jarak tetap ada. Poin 3 (B): Tidak inklusif terhadap pembaruan. Poin 2 (A) & Poin 1 (E): Memperdalam sekat dan polarisasi tim.",
  },
  {
    id: "bumn26_akhlak_45",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Toleransi Jadwal Ibadah pada Shift 24 Jam)",
    question:
      "Unit operasi Anda bekerja dengan sistem shift 24 jam. Seorang rekan dari agama berbeda memohon tukar shift pada hari raya besar keagamaannya agar bisa beribadah bersama keluarga, sementara jadwal Anda sebenarnya cukup fleksibel. Sikap paling mencerminkan nilai Harmonis adalah:",
    options: [
      { id: "a", text: "Menolak karena setiap orang wajib mengikuti jadwal cetak awal tanpa pengecualian." },
      { id: "b", text: "Meminta imbalan uang tambahan pribadi jika ia ingin menukar shift dengan Anda." },
      { id: "c", text: "Menyetujui tukar shift secara diam-diam tanpa melaporkan ke pengawas shift." },
      { id: "d", text: "Menyuruhnya mencari rekan lain yang seagama saja untuk bertukar jadwal." },
      { id: "e", text: "Dengan tulus bersedia bertukar jadwal melalui prosedur persetujuan resmi pengawas shift agar operasional tetap aman dan rekan dapat beribadah dengan tenang." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 4, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Menunjukkan empati, toleransi keberagaman, dan suka menolong rekan sekaligus tetap tertib prosedur operasional melalui pengawas shift. Poin 4 (C): Niat menolong baik, namun tukar shift tanpa izin resmi berisiko administratif dan K3. Poin 3 (D) & Poin 2 (A): Kurang empati dalam lingkungan multikultural. Poin 1 (B): Memanfaatkan momen ibadah rekan untuk keuntungan pribadi.",
  },
  {
    id: "bumn26_akhlak_46",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Layanan Inklusif bagi Pelanggan Disabilitas & Lansia)",
    question:
      "Di gerai layanan BUMN yang sedang ramai, seorang pelanggan lanjut usia berkursi roda tampak kebingungan menggunakan mesin antrean layar sentuh yang posisinya agak tinggi. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Segera menghampiri dengan ramah, membantu mengambilkan nomor antrean prioritas sesuai haknya, memandunya ke area duduk yang nyaman, dan mengusulkan penyesuaian posisi aksesibilitas mesin ke pengelola gerai." },
      { id: "b", text: "Memintanya menunggu sampai petugas keamanan selesai membantu pengunjung lain." },
      { id: "c", text: "Menunjukkan arah mesin dari kejauhan sambil menjelaskan langkah-langkahnya dengan suara keras." },
      { id: "d", text: "Membantu mengambilkan nomor antrean reguler lalu segera kembali ke meja kerja." },
      { id: "e", text: "Menyarankan agar lain kali datang didampingi anggota keluarga yang lebih muda." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 2, d: 4, e: 1 },
    discussion:
      "Poin 5 (A): Menghormati martabat pelanggan rentan dengan bantuan langsung yang hangat, penerapan jalur prioritas, serta masukan perbaikan aksesibilitas permanen di gerai. Poin 4 (D): Sudah membantu namun belum memberikan hak antrean prioritas dan perbaikan sistem. Poin 3 (B) & Poin 2 (C): Kurang sigap dan kurang empatik. Poin 1 (E): Diskriminatif terhadap kemandirian pelanggan lansia/disabilitas.",
  },
  {
    id: "bumn26_akhlak_47",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Menyambut Rekan Mutasi dari Daerah Lain)",
    question:
      "Seorang pegawai baru hasil mutasi dari cabang luar pulau baru bergabung di tim Anda. Logat bicaranya cukup kental dan ia masih sering canggung saat istirahat makan siang bersama. Sikap paling mencerminkan nilai Harmonis adalah:",
    options: [
      { id: "a", text: "Menirukan logatnya sebagai bahan candaan agar suasana ruangan terasa cair." },
      { id: "b", text: "Menyambutnya dengan hangat, mengajaknya bergabung makan siang, mengenalkannya kepada rekan lintas unit, dan membantunya memahami kebiasaan kerja serta informasi praktis lingkungan kantor." },
      { id: "c", text: "Menunggu ia sendiri yang berinisiatif menyapa dan berbaur dengan tim." },
      { id: "d", text: "Hanya berbicara dengannya sebatas urusan pekerjaan formal agar ia merasa dihormati." },
      { id: "e", text: "Membicarakan perbedaan kebiasaannya di belakang bersama rekan lama." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (B): Aktif menciptakan rasa diterima dan lingkungan kerja inklusif bagi rekan baru lintas budaya sehingga adaptasi dan kinerja tim berjalan cepat. Poin 4 (D): Sopan secara profesional namun belum membangun kehangatan sosial tim. Poin 3 (C): Pasif. Poin 2 (E) & Poin 1 (A): Membentuk pengucilan dan ejekan latar belakang daerah yang melanggar nilai Harmonis.",
  },
  {
    id: "bumn26_akhlak_48",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Membantu Rekan yang Kewalahan Tutup Buku)",
    question:
      "Pada malam penutupan buku akhir bulan, tugas rekonsiliasi Anda sudah selesai pukul 18.30 WIB, sementara rekan satu tim di sebelah Anda masih kewalahan mencocokkan ratusan transaksi karena dua staf pembantunya sedang sakit. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Langsung pulang tepat waktu sambil berpesan agar ia tidak lupa mengunci pintu ruangan." },
      { id: "b", text: "Menyindir bahwa ia seharusnya mulai mencocokkan data sejak minggu lalu." },
      { id: "c", text: "Menawarkan bantuan konkret untuk berbagi sebagian daftar rekonsiliasi atau memverifikasi silang datanya agar target tutup buku unit selesai tepat waktu tanpa mengorbankan kesehatan rekan." },
      { id: "d", text: "Menemaninya mengobrol sebentar untuk menyemangati lalu pulang tanpa ikut membantu pekerjaan." },
      { id: "e", text: "Melaporkan ke atasan bahwa rekan tersebut kemungkinan gagal memenuhi tenggat tutup buku." },
    ],
    correct: "c",
    scores: { a: 3, b: 1, c: 5, d: 4, e: 2 },
    discussion:
      "Poin 5 (C): Mewujudkan panduan perilaku suka menolong orang lain dan solidaritas kerja saat tim menghadapi kondisi darurat/kekurangan tenaga. Poin 4 (D): Menunjukkan empati moral, tetapi belum memberi bantuan nyata yang dibutuhkan saat itu. Poin 3 (A): Fokus hanya pada batas tugas sendiri. Poin 2 (E) & Poin 1 (B): Tidak suportif dan memperburuk tekanan rekan.",
  },
  {
    id: "bumn26_akhlak_49",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Meredakan Emosi Pelanggan yang Marah di Gerai)",
    question:
      "Seorang pelanggan datang ke loket layanan BUMN dengan nada tinggi dan memarahi petugas karena kendala transaksi daringnya belum terselesaikan selama dua hari. Sebagai koordinator layanan yang melihat kejadian itu, tindakan paling tepat adalah:",
    options: [
      { id: "a", text: "Membalas dengan nada sama tingginya agar pelanggan tidak semena-mena kepada staf." },
      { id: "b", text: "Membiarkan staf loket menanganinya sendiri sebagai latihan mental menghadapi komplain." },
      { id: "c", text: "Langsung memanggil petugas keamanan untuk membawa pelanggan keluar sebelum mendengar keluhannya." },
      { id: "d", text: "Mendekat dengan tenang, mengajak pelanggan ke ruang konsultasi yang nyaman agar antrean lain tetap kondusif, mendengarkan keluhannya dengan empati, lalu menindaklanjuti penyelesaiannya secara transparan." },
      { id: "e", text: "Meminta pelanggan menulis keluhan di formulir saran lalu pulang menunggu email balasan." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menjaga keharmonisan ruang layanan, melindungi staf dan pelanggan sekaligus lewat de-eskalasi tenang, empati aktif, dan penyelesaian konkret. Poin 4 (E): Tetap sopan tetapi kurang meredakan kecemasan pelanggan yang sudah menunggu dua hari. Poin 3 (C): Eskalasi keamanan terlalu dini sebelum dialog. Poin 2 (B) & Poin 1 (A): Membiarkan konflik membesar dan merusak citra layanan.",
  },
  {
    id: "bumn26_akhlak_50",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Menghentikan Gosip & Klik di Lingkungan Kerja)",
    question:
      "Saat istirahat di pantri kantor, beberapa rekan mulai membicarakan kabar burung tentang kehidupan pribadi seorang pegawai dari divisi lain dan mengajak Anda ikut berkomentar. Sikap paling mencerminkan nilai Harmonis adalah:",
    options: [
      { id: "a", text: "Ikut menambahkan cerita yang pernah Anda dengar agar obrolan makin seru." },
      { id: "b", text: "Mendengarkan dengan antusias lalu meneruskannya ke grup obrolan pribadi." },
      { id: "c", text: "Diam mendengarkan sampai selesai lalu pergi tanpa bersikap." },
      { id: "d", text: "Memarahi rekan-rekan tersebut dengan keras hingga suasana pantri menjadi tegang." },
      { id: "e", text: "Menolak ikut bergosip secara halus namun tegas, mengingatkan bahwa membicarakan urusan pribadi rekan tidak sehat bagi lingkungan kerja, lalu mengalihkan percakapan ke topik yang positif." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 4, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Aktif menjaga budaya kerja yang sehat, saling menghormati privasi rekan, dan meredam gosip dengan cara yang tetap elegan dan tidak memecah hubungan. Poin 4 (C): Tidak ikut menyebarkan gosip, namun kurang berperan memperbaiki suasana. Poin 3 (D): Niat baik tetapi reaksi emosional memicu ketegangan baru. Poin 2 (A) & Poin 1 (B): Aktif merusak keharmonisan tim.",
  },
  {
    id: "bumn26_akhlak_51",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Keadilan Pembagian Beban Kerja Proyek Darurat)",
    question:
      "Sebagai ketua tim proyek, Anda menerima tugas tambahan mendadak yang harus tuntas akhir pekan ini. Ada satu anggota yang selalu cepat dan tidak pernah menolak lembur, sementara dua anggota lain bebannya minggu ini jauh lebih ringan. Keputusan paling harmonis adalah:",
    options: [
      { id: "a", text: "Membagi porsi tugas secara adil dan proporsional sesuai beban kerja minggu berjalan serta kompetensi masing-masing, lalu mendiskusikannya secara terbuka dengan seluruh tim agar tidak terjadi kelelahan sepihak." },
      { id: "b", text: "Memberikan seluruh tugas mendadak kepada satu anggota yang paling cepat itu karena pasti beres." },
      { id: "c", text: "Menunjuk dua anggota lain secara mendadak lewat pesan singkat tanpa memberi kesempatan diskusi." },
      { id: "d", text: "Mengerjakan semuanya sendirian diam-diam agar tidak ada anggota tim yang mengeluh." },
      { id: "e", text: "Mengundi nama secara acak tanpa melihat beban kerja masing-masing." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (A): Menjaga keadilan beban kerja, mencegah burnout pegawai berprestasi, dan membangun transparansi pembagian peran yang memperkuat kepercayaan tim. Poin 4 (D): Melindungi tim, tetapi pola kerja one-man show tidak sehat dan tidak memberdayakan anggota. Poin 3 (C): Mengarah ke pemerataan namun kurang komunikatif. Poin 2 (E) & Poin 1 (B): Tidak adil dan memicu kecemburuan/kelelahan kerja.",
  },
  {
    id: "bumn26_akhlak_52",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Etika Komunikasi Rapat Hibrida & Lintas Wilayah)",
    question:
      "Dalam rapat koordinasi nasional secara daring dan luring (hibrida), rekan-rekan dari kantor cabang daerah tampak kesulitan menyampaikan pendapat karena peserta di ruang rapat pusat terus mendominasi diskusi. Sebagai fasilitator rapat, langkah terbaik Anda adalah:",
    options: [
      { id: "a", text: "Melanjutkan diskusi di ruang pusat karena koneksi cabang daerah kadang terputus." },
      { id: "b", text: "Mengatur giliran bicara secara inklusif dengan secara khusus mengundang masukan dari peserta cabang daring tiap agenda, memastikan audio jelas, dan merangkum suara mereka dalam notulen keputusan." },
      { id: "c", text: "Meminta cabang daerah mengirim seluruh usulannya lewat email saja setelah rapat selesai." },
      { id: "d", text: "Membuka sesi tanya jawab 2 menit di akhir rapat jika waktu masih tersisa." },
      { id: "e", text: "Menonaktifkan mikrofon peserta daring selama rapat agar tidak ada suara latar." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Memastikan kesetaraan suara antarwilayah dalam rapat hibrida sehingga setiap pegawai merasa dihargai dan keputusan pusat mencerminkan realitas lapangan cabang. Poin 4 (C): Tetap membuka jalur masukan tetapi menghilangkan dialog langsung. Poin 3 (D): Terlalu sempit dan kurang inklusif. Poin 2 (A) & Poin 1 (E): Meminggirkan kontribusi pegawai cabang.",
  },
  {
    id: "bumn26_akhlak_53",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Menjaga Keamanan Psikologis Saat Ide Berbeda)",
    question:
      "Saat sesi curah pendapat peningkatan layanan, seorang staf junior mengajukan ide yang tampak sederhana dan langsung ditertawakan oleh satu rekan lain. Sikap terbaik Anda dalam rapat tersebut adalah:",
    options: [
      { id: "a", text: "Ikut tersenyum agar suasana rapat tidak canggung." },
      { id: "b", text: "Langsung melewati ide staf junior itu dan beralih ke pembicara berikutnya." },
      { id: "c", text: "Menghargai keberanian staf junior menyampaikan gagasan, menggali potensi inti dari idenya secara objektif, dan mengingatkan forum dengan hangat bahwa setiap ide berhak didengar tanpa ejekan." },
      { id: "d", text: "Menegur rekan yang tertawa setelah rapat berakhir tanpa menanggapi ide staf junior di forum." },
      { id: "e", text: "Meminta staf junior menyiapkan presentasi lengkap dulu baru boleh berbicara lagi." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Melindungi rasa aman psikologis (psychological safety) di forum rapat, menghormati setiap individu, dan memberi contoh budaya diskusi yang sehat serta konstruktif. Poin 4 (D): Menegur secara personal baik, tetapi staf junior tetap merasa tidak didukung saat kejadian. Poin 3 (E), Poin 2 (B), dan Poin 1 (A): Mematikan keberanian berpendapat anggota tim.",
  },
  {
    id: "bumn26_akhlak_54",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Mediasi Ketegangan Antar-Unit Operasional & Pemasaran)",
    question:
      "Tim pemasaran mengeluh tim operasional terlalu lambat memproses pesanan klien baru, sementara tim operasional mengeluh data pesanan dari tim pemasaran sering tidak lengkap. Anda bertugas memimpin rapat pertemuan kedua tim. Pendekatan paling harmonis adalah:",
    options: [
      { id: "a", text: "Menentukan siapa yang paling salah di awal rapat agar ada efek jera." },
      { id: "b", text: "Meminta kedua tim berhenti saling berinteraksi dan semua pesanan lewat Anda saja." },
      { id: "c", text: "Meminta masing-masing tim mengirim daftar keluhan tertulis untuk dibaca bulan depan." },
      { id: "d", text: "Mengarahkan rapat dari saling menyalahkan menjadi fokus pada tujuan bersama kepuasan pelanggan, mendengarkan kendala kedua sisi secara berimbang, lalu menyepakati daftar cek data pesanan dan SLA bersama." },
      { id: "e", text: "Meminta kedua tim berdamai dan berjanji lebih sabar tanpa menyepakati perbaikan alur." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Membangun harmoni berbasis solusi nyata dengan menyatukan tujuan bersama (kepuasan pelanggan), memberi ruang dengar adil, dan merumuskan standar serah terima kerja. Poin 4 (E): Mencairkan suasana sementara, namun akar gesekan akan berulang tanpa perbaikan proses. Poin 3 (C): Menunda penyelesaian. Poin 2 (B) & Poin 1 (A): Menciptakan bottleneck baru atau memperparah konflik.",
  },
  {
    id: "bumn26_akhlak_55",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Kepedulian Terhadap Rekan Terkena Musibah)",
    question:
      "Rumah salah satu rekan satu divisi Anda terdampak banjir sehingga ia harus izin mendadak selama tiga hari untuk menyelamatkan keluarganya. Sikap paling tepat Anda bersama tim adalah:",
    options: [
      { id: "a", text: "Mengeluhkan beban tugas tambahan yang harus ditanggung tim selama ia izin." },
      { id: "b", text: "Tetap menghubungi rekan tersebut berkali-kali untuk menanyakan status file pekerjaannya." },
      { id: "c", text: "Membiarkan pekerjaannya menumpuk di mejanya sampai ia masuk kerja kembali." },
      { id: "d", text: "Mengirim pesan ucapan prihatin di grup tanpa membagi pengamanan tugas mendesaknya." },
      { id: "e", text: "Menyampaikan empati tulus agar ia fokus pada keselamatan keluarga, mengoordinasikan pembagian sementara tugas mendesaknya bersama tim, serta menggalang bantuan sukarela secara tertib." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Memadukan empati kemanusiaan yang nyata (suka menolong & menjaga ketenangan rekan saat musibah) dengan tanggung jawab operasional tim agar layanan tetap berjalan lancar. Poin 4 (D): Berempati secara lisan, namun belum memberi ketenangan terkait tugas mendesak. Poin 3 (C): Menghambat operasional unit. Poin 2 (B) & Poin 1 (A): Tidak berempati pada rekan yang sedang tertimpa musibah.",
  },
  {
    id: "bumn26_akhlak_56",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Menghargai Kontribusi Pekerja Alih Daya & Pendukung)",
    question:
      "Setelah acara rapat umum dan pameran layanan BUMN sukses besar, tim panitia merayakan keberhasilan di ruang rapat. Anda melihat petugas kebersihan, teknisi audiovisual, dan pengemudi alih daya yang bekerja sejak subuh belum sempat disapa atau diajak menikmati hidangan. Tindakan Anda adalah:",
    options: [
      { id: "a", text: "Menyapa mereka dengan hangat, menyampaikan terima kasih langsung atas peran penting mereka, dan memastikan mereka memperoleh konsumsi serta apresiasi yang setara." },
      { id: "b", text: "Menganggap mereka sudah dibayar sesuai kontrak vendor sehingga tidak perlu diapresiasi khusus." },
      { id: "c", text: "Memberikan sisa makanan setelah seluruh panitia utama selesai memilih." },
      { id: "d", text: "Menyebut ucapan terima kasih umum di grup panitia tanpa menyapa mereka langsung." },
      { id: "e", text: "Menyerahkan urusan konsumsi petugas pendukung sepenuhnya kepada koordinator vendor mereka." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Menghargai setiap individu tanpa membedakan status kepegawaian (organik maupun alih daya) dengan apresiasi tulus dan perlakuan yang setara serta manusiawi. Poin 4 (D): Mengakui kontribusi namun kurang personal dan langsung. Poin 3 (E): Formalistis. Poin 2 (C) & Poin 1 (B): Merendahkan martabat pekerja pendukung.",
  },
  {
    id: "bumn26_akhlak_57",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Menjaga Kenyamanan Ruang Kerja Bersama)",
    question:
      "Beberapa pegawai di ruang kerja terbuka (open space) sering menerima panggilan telepon dengan pengeras suara (loudspeaker) sehingga mengganggu konsentrasi rekan yang sedang mengolah data keuangan. Sebagai rekan kerja, langkah paling santun adalah:",
    options: [
      { id: "a", text: "Membalas dengan menyalakan musik keras agar mereka merasakan gangguannya." },
      { id: "b", text: "Mengingatkan secara personal dengan nada ramah mengenai perlunya memakai headset atau ruang telepon khusus, lalu mengajak unit menyepakati etika ruang kerja terbuka bersama." },
      { id: "c", text: "Menempel kertas sindiran anonim di dinding ruangan agar mereka merasa malu." },
      { id: "d", text: "Pindah bekerja ke sudut lain sambil memendam kekesalan setiap hari." },
      { id: "e", text: "Langsung melaporkannya sebagai pelanggaran disiplin berat ke bagian SDM tanpa teguran ramah dulu." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 2, d: 4, e: 3 },
    discussion:
      "Poin 5 (B): Menyampaikan masukan secara asertif dan santun tanpa mempermalukan rekan sekaligus mendorong kesepakatan etika bersama demi kenyamanan seluruh penghuni ruang kerja. Poin 4 (D): Menghindari konflik tetapi membiarkan ketidaknyamanan berlarut. Poin 3 (E): Eskalasi berlebihan untuk hal yang bisa selesai dengan komunikasi sehat. Poin 2 (C) & Poin 1 (A): Pasif-agresif dan merusak harmoni.",
  },
];
