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
      { id: "a", text: "Menyetujui pencairan sebagian plafon kredit lebih awal guna mendukung arus kas nasabah sambil memantau dokumen susulan." },
      { id: "b", text: "Memproses pencairan penuh sesuai rekam jejak baik nasabah prioritas demi menjaga hubungan bisnis cabang di kuartal berjalan." },
      { id: "c", text: "Menahan pencairan kredit hingga berkas pemilik manfaat lengkap, kemudian mempercepat verifikasi segera saat dokumen masuk." },
      { id: "d", text: "Menyampaikan penolakan formal sesuai aturan KYC bank serta menunggu nasabah melengkapi berkas di jalur antrean reguler." },
      { id: "e", text: "Meminta nasabah menandatangani surat pernyataan kesanggupan di luar sistem supaya proses pencairan fasilitas berjalan cepat." },
    ],
    correct: "c",
    scores: { a: 3, b: 1, c: 5, d: 4, e: 2 },
    discussion:
      "Poin 5 (C): Memegang teguh kepatuhan KYC/APU-PPT tanpa kompromi sekaligus tetap memberi pengalaman layanan profesional melalui penjelasan jelas dan percepatan jalur verifikasi sah. Poin 4 (D): Patuh aturan kepatuhan secara konsisten, namun kurang solutif membantu kelancaran pemenuhan berkas nasabah. Poin 3 (A): Pencairan parsial tetap melanggar syarat verifikasi pemilik manfaat sebelum dana keluar. Poin 2 (E): Pernyataan di luar sistem tidak menggantikan kepatuhan wajib KYC. Poin 1 (B): Meloloskan pencairan penuh demi target kredit membuka risiko hukum dan pencucian uang.",
  },
  {
    id: "bumn26_akhlak_17",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Pelaporan Insiden Keselamatan Kerja HSE)",
    question:
      "Di terminal operasi BUMN energi, terjadi insiden nyaris celaka (near miss) berupa kebocoran kecil katup pipa yang berhasil Anda tutup cepat tanpa menimbulkan korban. Kepala shift menyarankan tidak perlu mencatatnya di sistem laporan HSE agar rekor nihil insiden bulan ini tidak terganggu. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengikuti saran kepala shift tidak mencatat insiden karena kebocoran tertangani cepat serta menjaga rekor nihil kecelakaan regu." },
      { id: "b", text: "Berkoordinasi langsung dengan regu pemeliharaan, mengganti katup pipa segera, lalu memastikan operasi terminal kembali normal." },
      { id: "c", text: "Mendokumentasikan kronologi kebocoran pada buku log pribadi, sambil terus memantau kondisi pipa selama jadwal jaga Anda." },
      { id: "d", text: "Membagikan foto kebocoran katup ke grup komunitas pekerja energi untuk mendorong perhatian manajemen terhadap kondisi fasilitas." },
      { id: "e", text: "Mencatat insiden near miss kebocoran katup di sistem HSE perusahaan agar komponen diaudit dan diganti sebelum memicu celaka." },
    ],
    correct: "e",
    scores: { a: 1, b: 4, c: 3, d: 2, e: 5 },
    discussion:
      "Poin 5 (E): Menegakkan nilai Amanah dan budaya K3 dengan melaporkan setiap near miss secara transparan ke sistem HSE agar investigasi dan penggantian komponen berjalan sistemik. Poin 4 (B): Sigap menuntaskan perbaikan fisik katup, namun absennya pencatatan di sistem HSE menghilangkan data tren risiko untuk audit keselamatan. Poin 3 (C): Mencatat pada log pribadi tidak menggerakkan tindak lanjut organisasi. Poin 2 (D): Menyebarkan dokumentasi fasilitas vital ke luar kanal resmi melanggar protokol keamanan informasi operasional. Poin 1 (A): Menahan laporan keselamatan demi statistik nihil insiden mempertaruhkan nyawa pekerja.",
  },
  {
    id: "bumn26_akhlak_18",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Larangan Penggunaan Informasi Material / Insider)",
    question:
      "Anda terlibat dalam tim penyusunan laporan keuangan konsolidasian sebuah BUMN terbuka (Tbk) yang akan mengumumkan lonjakan laba bersih signifikan pekan depan. Seorang kerabat menanyakan apakah ia sebaiknya membeli saham perusahaan Anda hari ini. Sikap paling tepat sesuai nilai Amanah adalah:",
    options: [
      { id: "a", text: "Mengalihkan obrolan keluarga ke topik lain dengan senyum ramah agar pembahasan kinerja keuangan perusahaan tidak berlanjut." },
      { id: "b", text: "Memperlihatkan ringkasan draf kinerja keuangan terbatas sambil meminta komitmen lisan kerabat menjaga informasi di keluarga." },
      { id: "c", text: "Menyarankan kerabat bertransaksi lewat rekening sekuritas pihak lain jika ingin membeli saham sebelum rilis kinerja emiten." },
      { id: "d", text: "Menolak membocorkan angka kinerja konsolidasian belum publik serta mengarahkan kerabat merujuk keterbukaan resmi bursa." },
      { id: "e", text: "Menyampaikan sinyal optimistis bahwa kinerja kuartal ini menjanjikan, tetap merahasiakan angka resmi, lalu menutup percakapan." },
    ],
    correct: "d",
    scores: { a: 4, b: 2, c: 1, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Menjaga amanah kerahasiaan informasi material emiten sesuai UU Pasar Modal dan larangan insider trading, sekaligus mengedukasi rujukan keterbukaan informasi resmi bursa. Poin 4 (A): Berhasil melindungi informasi rahasia, namun kurang tegas menjelaskan batasan kepatuhan emiten. Poin 3 (E): Memberi isyarat arah kinerja tetap termasuk praktik tipping informasi material yang dilarang. Poin 2 (B): Membagikan draf laporan keuangan sebelum publikasi melanggar kerahasiaan material berat. Poin 1 (C): Mengarahkan transaksi lewat rekening pihak lain merupakan fasilitasi insider trading ilegal.",
  },
  {
    id: "bumn26_akhlak_19",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Penggunaan Aset Operasional Perusahaan)",
    question:
      "Kendaraan operasional cabang yang berada di bawah tanggung jawab Anda sedang tidak dipakai pada akhir pekan. Seorang rekan meminjamnya untuk mengangkut barang pindahan rumah keluarganya ke luar kota. Tindakan paling mencerminkan nilai Amanah adalah:",
    options: [
      { id: "a", text: "Menyerahkan kunci kendaraan secara informal pada hari Minggu, menjaga relasi tim harmonis, lalu memastikan kembali sebelum Senin." },
      { id: "b", text: "Menolak peminjaman kendaraan dinas sesuai tata kelola aset perusahaan dengan menawarkan rekomendasi jasa angkutan luar." },
      { id: "c", text: "Mengarahkan rekan meminta izin langsung kepada kepala cabang dan menjelaskan ketentuan pemakaian kendaraan di luar jam dinas." },
      { id: "d", text: "Mengizinkan pemakaian akhir pekan dengan syarat biaya bensin serta tol ditanggung pribadi, sambil meminta mobil dijaga rapi." },
      { id: "e", text: "Menyetujui peminjaman kendaraan luar kota lalu mencatat perjalanan pindahan tersebut sebagai survei rute pada buku log cabang." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Menjaga integritas pengelolaan aset BUMN agar khusus untuk kepentingan dinas, sekaligus menjaga keharmonisan relasi lewat penolakan santun dan rekomendasi alternatif sah. Poin 4 (C): Tidak langsung melanggar aturan aset, namun melempar keputusan kepada pimpinan atas larangan yang sudah jelas. Poin 3 (D): Menanggung biaya operasional pribadi tetap menyalahi ketentuan pemakaian aset dinas dan pertanggungan asuransi. Poin 2 (A): Pemakaian informal di luar catatan resmi tetap merupakan penyalahgunaan aset. Poin 1 (E): Merekayasa catatan perjalanan dinas adalah pemalsuan administrasi berat.",
  },
  {
    id: "bumn26_akhlak_20",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Penolakan Mark-Up Biaya Perjalanan Dinas)",
    question:
      "Setelah dinas luar kota bersama tim proyek BUMN, staf penginapan menawarkan mencetak kuitansi hotel dengan nominal 25% lebih tinggi dari harga sebenarnya agar bisa diklaim penuh sesuai pagu maksimal perusahaan. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menolak penggelembungan kuitansi hotel serta memastikan laporan pertanggungjawaban seluruh tim memakai bukti bayar aktual." },
      { id: "b", text: "Menyerahkan pengisian beserta tanda tangan lembar pertanggungjawaban perjalanan dinas kepada staf administrasi tim proyek." },
      { id: "c", text: "Menyetujui pencetakan kuitansi sesuai pagu maksimal lalu menyisihkan selisihnya untuk kas konsumsi bersama tim proyek." },
      { id: "d", text: "Menerima kuitansi penyesuaian pagu tersebut secara profesional, memastikan berkas sesuai SOP batas atas, lalu merampungkan klaim." },
      { id: "e", text: "Meminta kuitansi nominal aktual khusus untuk kamar pribadi Anda tanpa mencampuri pilihan administrasi kamar rekan proyek lainnya." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 2, d: 1, e: 4 },
    discussion:
      "Poin 5 (A): Menegakkan prinsip at-cost dan integritas keuangan perusahaan secara menyeluruh, baik bagi diri sendiri maupun pertanggungjawaban tim proyek. Poin 4 (E): Menjaga kejujuran klaim secara pribadi, tetapi belum mendorong kepatuhan kolektif di dalam tim. Poin 3 (B): Melimpahkan penandatanganan dokumen untuk menghindari keterlibatan langsung tidak menghentikan penyimpangan. Poin 2 (C): Menggunakan selisih penggelembungan untuk kas tim tetap termasuk manipulasi bukti transaksi. Poin 1 (D): Menggelembungkan kuitansi meskipun masih di bawah pagu maksimal adalah pelanggaran fraud keuangan.",
  },
  {
    id: "bumn26_akhlak_21",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Transparansi Penyaluran Dana TJSL / CSR)",
    question:
      "Anda ditugaskan memverifikasi proposal bantuan program Tanggung Jawab Sosial dan Lingkungan (TJSL) BUMN untuk pengembangan sarana air bersih desa. Salah satu pengusul yang ternyata kenalan lama Anda mengajukan anggaran alat yang harganya jauh di atas harga pasar. Langkah paling tepat adalah:",
    options: [
      { id: "a", text: "Langsung menggugurkan proposal pada tahap awal demi menghindari kesan keberpihakan tanpa membuka sesi klarifikasi teknis." },
      { id: "b", text: "Meminta pengusul menurunkan rincian anggaran sesuai harga pasar lalu melanjutkan verifikasi teknis mandiri di meja Anda." },
      { id: "c", text: "Menyetujui alokasi proposal lebih awal agar jadwal penyaluran desa terjaga sambil menegosiasikan pengembalian selisih harga." },
      { id: "d", text: "Meloloskan anggaran proposal sesuai pengajuan awal dengan mempertimbangkan besarnya manfaat sarana air bersih bagi warga desa." },
      { id: "e", text: "Memverifikasi kewajaran RAB sesuai harga pasar, sambil mendeklarasikan hubungan perkenalan pengusul secara resmi ke komite." },
    ],
    correct: "e",
    scores: { a: 3, b: 4, c: 2, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Menjaga akuntabilitas dana TJSL melalui verifikasi harga wajar secara objektif sekaligus mendeklarasikan potensi benturan kepentingan kepada komite agar independensi penilaian terjamin. Poin 4 (B): Sudah mengoreksi kewajaran RAB, tetapi tidak mendeklarasikan hubungan perkenalan ke komite seleksi. Poin 3 (A): Niat menjaga objektivitas baik, namun menggugurkan tanpa klarifikasi teknis kurang adil terhadap warga penerima manfaat. Poin 2 (C): Negosiasi informal pasca-persetujuan merusak jejak audit tata kelola. Poin 1 (D): Meloloskan anggaran tidak wajar mencederai akuntabilitas dana sosial BUMN.",
  },
  {
    id: "bumn26_akhlak_22",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Kejujuran Mengakui Kesalahan Hitung Distribusi)",
    question:
      "Anda menyadari baru saja salah memasukkan angka alokasi pengiriman stok ke dua cabang ritel BUMN sehingga satu cabang kelebihan pasokan dan cabang lain berisiko kehabisan barang besok pagi. Tindakan paling mencerminkan nilai Amanah adalah:",
    options: [
      { id: "a", text: "Memantau laporan penerimaan stok cabang besok pagi terlebih dulu sebelum mengajukan penyesuaian rute pada siklus berikutnya." },
      { id: "b", text: "Menyampaikan catatan bahwa jeda sinkronisasi sistem ERP memicu selisih angka alokasi serta menjaga objektivitas penilaian unit." },
      { id: "c", text: "Mengakui kekeliruan hitung kepada koordinator logistik segera dan menyusun penyesuaian pengiriman stok bagi kedua cabang." },
      { id: "d", text: "Segera memutakhirkan data alokasi pada lembar kerja internal, sambil menyelaraskan catatan persediaan bulanan unit logistik." },
      { id: "e", text: "Menghubungi langsung pengemudi armada pengiriman, mengarahkan pengalihan muatan antar-cabang, lalu memastikan stok aman di tujuan." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 3, e: 4 },
    discussion:
      "Poin 5 (C): Mengakui kekeliruan secara jujur lewat jalur resmi koordinator logistik, memitigasi dampak stok pada kedua cabang, dan memperkuat kontrol pengecekan silang. Poin 4 (E): Berupaya cepat memperbaiki distribusi fisik, tetapi melewati otorisasi resmi koordinator logistik berisiko mengacaukan surat jalan. Poin 3 (D): Memperbarui lembar kerja internal tanpa menghentikan kesalahan muat fisik tidak menyelamatkan cabang yang kekurangan stok. Poin 2 (A): Menunggu keluhan cabang memperbesar risiko kekosongan barang. Poin 1 (B): Mengalihkan tanggung jawab kekeliruan pribadi kepada sistem melanggar nilai Amanah.",
  },
  {
    id: "bumn26_akhlak_23",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Pelindungan Data Pribadi Pelanggan BUMN)",
    question:
      "Seorang kenalan dari perusahaan asuransi swasta meminta daftar nomor telepon dan alamat email pelanggan ritel di cabang BUMN Anda untuk penawaran produk, dengan imbalan komisi per prospek yang berhasil. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menolak permintaan daftar kontak pelanggan sesuai UU PDP serta melaporkan upaya tersebut ke unit kepatuhan keamanan data." },
      { id: "b", text: "Mengarahkan kenalan mengajukan proposal pemasaran silang resmi ke bagian komersial, menyusun skema kerja sama, serta menunggu ulasan." },
      { id: "c", text: "Menyampaikan penolakan sopan namun tegas kepada kenalan tersebut lalu mengakhiri pembicaraan di jalur personal." },
      { id: "d", text: "Membagikan terbatas kontak pelanggan non-aktif setahun terakhir dan menjaga kerahasiaan data transaksi utama nasabah cabang." },
      { id: "e", text: "Memberikan sebagian daftar kontak terseleksi dengan syarat kenalan tidak menyebut asal lembaga perbankan kepada pelanggan." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 4, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Melindungi data pribadi pelanggan secara konsisten sesuai UU PDP dan kode etik perusahaan, sekaligus melaporkannya ke unit kepatuhan guna mencegah upaya serupa menyasar pegawai lain. Poin 4 (C): Menolak secara tegas sudah benar, namun tanpa eskalasi internal celah rekayasa sosial tetap mengintai cabang. Poin 3 (B): Mengarahkan proposal skema komisi pribadi ke bagian lain tetap menyalahi prinsip persetujuan subjek data. Poin 2 (D) & Poin 1 (E): Menyerahkan data pelanggan aktif maupun non-aktif tanpa persetujuan sah merupakan pelanggaran hukum berat.",
  },
  {
    id: "bumn26_akhlak_24",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Konsistensi Janji & SLA Layanan)",
    question:
      "Anda berjanji kepada klien korporasi akan mengirim proposal revisi tarif paling lambat pukul 15.00 WIB. Pada pukul 13.00 WIB, tim legal mengabarkan ada satu klausul yang masih butuh waktu verifikasi hingga pukul 17.00 WIB. Tindakan paling berintegritas adalah:",
    options: [
      { id: "a", text: "Mengirim draf proposal pukul 15.00 WIB disertai catatan revisi sementara agar janji ketepatan jam pengiriman tetap terpenuhi." },
      { id: "b", text: "Menghubungi klien sebelum pukul 15.00 WIB untuk menyampaikan penyesuaian jadwal verifikasi legal hingga pukul 17.00 WIB." },
      { id: "c", text: "Meminta staf administrasi mengirim pemberitahuan singkat, sambil menginformasikan proposal masih dalam peninjauan internal unit." },
      { id: "d", text: "Mengabari klien lebih awal bahwa pengiriman mundur ke pukul 17.00 WIB karena antrean verifikasi tim legal sedang padat." },
      { id: "e", text: "Menunggu verifikasi tim legal tuntas pukul 17.00 WIB, memastikan klausul resmi sesuai SOP, lalu mengirim dokumen lengkap sekaligus." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (B): Menjaga kepercayaan klien secara proaktif sebelum tenggat dengan komunikasi transparan, kepastian estimasi waktu baru, kepatuhan legal, dan penepatan komitmen pukul 17.00 WIB. Poin 4 (D): Memberi kabar awal dan estimasi jelas, namun menimpakan keterlambatan pada tim legal di depan klien kurang mencerminkan profesionalisme satu perusahaan. Poin 3 (C): Memberi kabar namun tanpa kepastian jam pengiriman menyulitkan agenda klien. Poin 2 (E): Membiarkan klien menunggu melewati pukul 15.00 WIB tanpa pemberitahuan merusak kepercayaan. Poin 1 (A): Mengirim draf belum sah secara legal berisiko hukum.",
  },
  {
    id: "bumn26_akhlak_25",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Penolakan Gratifikasi Hari Raya dari Mitra)",
    question:
      "Menjelang hari raya, rekanan penyedia jasa pemeliharaan gedung BUMN mengirimkan bingkisan gadget bernilai jutaan rupiah ke alamat rumah Anda dengan kartu ucapan terima kasih atas kerja sama proyek tahun ini. Langkah paling tepat adalah:",
    options: [
      { id: "a", text: "Mengembalikan bingkisan secara santun ke rekanan disertai ucapan terima kasih tanpa mencatatkan pelaporannya pada UPG kantor." },
      { id: "b", text: "Meminta rekanan mengganti gadget dengan bingkisan pangan sederhana, menjaga silaturahmi harmonis, serta merawat kemitraan proyek." },
      { id: "c", text: "Menerima bingkisan tersebut sebagai silaturahmi hari raya mengingat pengirimannya ke rumah dan berada di luar jam kantor." },
      { id: "d", text: "Mengembalikan bingkisan gadget ke rekanan sesuai kebijakan anti-gratifikasi serta melaporkannya melalui kanal UPG perusahaan." },
      { id: "e", text: "Menyalurkan langsung gadget tersebut sebagai apresiasi petugas keamanan gedung supaya hadiah tidak dimanfaatkan secara pribadi." },
    ],
    correct: "d",
    scores: { a: 4, b: 2, c: 1, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Menjalankan kebijakan anti-gratifikasi BUMN dan pedoman KPK secara lengkap melalui pengembalian santun dan pelaporan terdokumentasi di Unit Pengendalian Gratifikasi (UPG). Poin 4 (A): Menolak dan mengembalikan sudah sesuai etika pribadi, namun belum melengkapi transparansi pencatatan pada UPG perusahaan. Poin 3 (E): Memindahtangankan bingkisan tanpa prosedur UPG tetap tercatat sebagai penerimaan gratifikasi. Poin 2 (B): Meminta penggantian jenis hadiah tetap melanggar prinsip penolakan gratifikasi dari rekanan. Poin 1 (C): Menerima hadiah bernilai tinggi dari mitra melanggar kode etik meski dikirim ke rumah.",
  },
  {
    id: "bumn26_akhlak_26",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Keterbukaan Saat Audit Internal SPI)",
    question:
      "Satuan Pengawas Intern (SPI) sedang mengaudit proses persetujuan pembelian suku cadang di unit Anda. Anda menemukan dua dokumen pendukung transaksi bulan lalu ternyata belum ditandatangani lengkap oleh pejabat berwenang. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Memisahkan sementara dua map transaksi tersebut dari sampel audit hingga seluruh tanda tangan pejabat berwenang lengkap." },
      { id: "b", text: "Menyiapkan nota kronologi kelalaian administrasi sejak awal untuk langsung diserahkan begitu auditor SPI menanyakannya." },
      { id: "c", text: "Meminta pejabat terkait membubuhkan tanda tangan memakai tanggal transaksi bulan lalu agar arsip pembelian terlihat tertib." },
      { id: "d", text: "Menyerahkan seluruh map transaksi sesuai urutan tanggal sambil menunggu klarifikasi jika kekurangan tanda tangan terdeteksi." },
      { id: "e", text: "Menyajikan berkas apa adanya ke auditor SPI, sambil menjelaskan kronologi kelalaian guna menjalankan rekomendasi kontrol." },
    ],
    correct: "e",
    scores: { a: 1, b: 4, c: 2, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Menunjukkan transparansi penuh dan sikap kooperatif terhadap audit SPI guna memperkuat pengendalian internal GCG tanpa merekayasa dokumen. Poin 4 (B): Jujur menyiapkan penjelasan saat ditanyakan, namun kurang proaktif mengungkap temuan sejak penyerahan awal. Poin 3 (D): Tidak memanipulasi berkas, tetapi bersikap pasif atas kelemahan kontrol yang sudah diketahui. Poin 2 (C): Membubuhkan tanggal mundur (backdating) merupakan pemalsuan bukti audit. Poin 1 (A): Menyembunyikan berkas dari lingkup audit merupakan pelanggaran berat integritas.",
  },
  {
    id: "bumn26_akhlak_27",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Akurasi Laporan Kinerja KPI Cabang)",
    question:
      "Pada akhir kuartal, capaian transaksi digital cabang Anda berada di angka 98,5% dari target 100%. Seorang rekan mengusulkan agar seluruh pegawai membuka akun transaksi fiktif masing-masing selama satu hari supaya target tercapai 100%. Respons paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mengajak anggota keluarga membuka akun transaksi nyata sementara supaya secara administratif tercatat sebagai nasabah eksternal." },
      { id: "b", text: "Mendukung inisiatif aktivasi internal pegawai dan menjaga target kolektif cabang agar hak insentif seluruh tim tetap aman." },
      { id: "c", text: "Memilih tidak ikut membuka akun sementara secara pribadi, sambil menyerahkan keputusan masing-masing kepada rekan satu cabang." },
      { id: "d", text: "Menolak usulan transaksi semu serta melaporkan capaian riil 98,5% sembari mengejar sisa target lewat aktivasi nasabah nyata." },
      { id: "e", text: "Menolak tegas usulan transaksi semu, menutup laporan kuartal pada 98,5% transparan, lalu menyiapkan bahan evaluasi kuartal depan." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menolak manipulasi angka kinerja (window dressing), menjaga akurasi pelaporan KPI, dan tetap berorientasi hasil melalui upaya akuisisi nasabah nyata di sisa hari kerja. Poin 4 (E): Menjaga integritas pelaporan secara penuh, tetapi belum memaksimalkan ikhtiar bisnis yang sah sebelum penutupan kuartal. Poin 3 (C): Bersih secara pribadi namun membiarkan potensi penyimpangan berlangsung di dalam unit. Poin 2 (A): Mendorong transaksi sementara lewat keluarga tetap mendistorsi data bisnis nyata. Poin 1 (B): Rekayasa transaksi internal merusak validitas KPI dan keandalan data strategis perusahaan.",
  },
  {
    id: "bumn26_akhlak_28",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Integritas Pengadaan Digital / e-Procurement)",
    question:
      "Sebagai anggota tim penyusun spesifikasi teknis tender perangkat lunak di BUMN, seorang perwakilan vendor meminta Anda menambahkan satu persyaratan merek fitur unik yang hanya dimiliki produk mereka agar pesaing gugur di tahap administrasi. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menolak permintaan vendor serta menyusun spesifikasi teknis berbasis fungsi terbuka agar persaingan tender berjalan adil." },
      { id: "b", text: "Mencatat usulan fitur dari vendor tersebut, menyusun bahan bahasan resmi, lalu membawanya ke rapat panitia agar diputuskan kolektif." },
      { id: "c", text: "Menyampaikan penolakan sopan kepada perwakilan vendor lalu melanjutkan rapat penyusunan dokumen spesifikasi sesuai draf awal." },
      { id: "d", text: "Merumuskan spesifikasi teknis dengan deskripsi arsitektur yang mengarah pada fitur unik vendor supaya mutu proyek terjamin." },
      { id: "e", text: "Mempertimbangkan pencantuman fitur merek tersebut dan menimbang rekam jejak stabilitas produk vendor pada proyek sebelumnya." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 4, d: 1, e: 2 },
    discussion:
      "Poin 5 (A): Menjaga keadilan dan transparansi e-procurement (prinsip GCG) melalui spesifikasi berbasis kebutuhan fungsional dan standar terbuka agar persaingan sehat memberi nilai optimal bagi BUMN. Poin 4 (C): Menolak permintaan vendor sudah tepat, namun belum aktif memastikan draf spesifikasi telah bersih dari penguncian merek. Poin 3 (B): Membawa usulan penguncian fitur dari peserta tender ke rapat panitia tidak sesuai etika pengadaan. Poin 2 (E) & Poin 1 (D): Mengarahkan spesifikasi kepada satu merek melanggar prinsip persaingan sehat dan berisiko persekongkolan tender.",
  },
  {
    id: "bumn26_akhlak_29",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Disiplin Jam Kerja & Akuntabilitas Kerja Hibrida)",
    question:
      "Perusahaan menerapkan jadwal kerja hibrida dua hari dari rumah (WFH). Anda menyelesaikan tugas rutin lebih cepat pukul 13.00 WIB sementara jam kerja resmi hingga 17.00 WIB. Sikap paling bertanggung jawab mencerminkan nilai Amanah adalah:",
    options: [
      { id: "a", text: "Tetap siaga memantau pesan dan surel kantor di meja kerja hingga jam pulang, sambil menunggu arahan tambahan dari atasan." },
      { id: "b", text: "Memanfaatkan sore hari mengurus keperluan keluarga, tetap menjaga ponsel profesional aktif, lalu siap membalas pesan mendadak." },
      { id: "c", text: "Menggunakan sisa jam kerja WFH meninjau mutu hasil pekerjaan untuk mencicil prioritas minggu berikutnya di unit." },
      { id: "d", text: "Melaporkan penyelesaian target harian secara terbuka ke atasan pukul 13.00 WIB lalu mengajukan izin beristirahat pada sore hari." },
      { id: "e", text: "Menggunakan aplikasi otomatisasi layar agar status kehadiran daring tetap aktif serta beristirahat penuh hingga pukul 17.00 WIB." },
    ],
    correct: "c",
    scores: { a: 3, b: 2, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Menjaga amanah jam kerja hibrida secara mandiri dan produktif dengan meningkatkan mutu pekerjaan serta mencicil prioritas berikutnya pada sisa jam kerja resmi. Poin 4 (D): Bersikap jujur dan transparan melapor ke atasan, namun belum mengoptimalkan sisa jam kerja untuk kontribusi produktif. Poin 3 (A): Menjaga ketersediaan komunikasi baik, tetapi pasif memanfaatkan waktu luang. Poin 2 (B): Meninggalkan kesiagaan pada jam kerja resmi tanpa izin mengurangi akuntabilitas WFH. Poin 1 (E): Memalsukan status keaktifan daring merupakan pelanggaran integritas kerja.",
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
      { id: "a", text: "Melakukan restart server segera supaya transaksi pelanggan lancar kembali dengan mencatat langkah itu dalam panduan mitigasi bulanan." },
      { id: "b", text: "Memulihkan layanan pelanggan segera lalu memimpin analisis akar masalah pada log basis data untuk perbaikan kapasitas permanen." },
      { id: "c", text: "Mengirim nota komplain resmi ke penyedia jaringan eksternal, menuntut evaluasi SLA, lalu menduga lonjakan berasal dari luar." },
      { id: "d", text: "Memantau tren keluhan pelanggan pada siklus gajian bulan depan sambil menimbang perlu tidaknya membentuk gugus tugas teknis." },
      { id: "e", text: "Menjadwalkan restart server otomatis setiap menjelang tanggal gajian serta memantau kestabilan respons awal pada jam sibuk." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 1, d: 2, e: 3 },
    discussion:
      "Poin 5 (B): Menunjukkan standar kerja Kompeten melalui pemulihan cepat sekaligus analisis akar masalah (root-cause analysis) pada basis data dan kapasitas server untuk perbaikan permanen. Poin 4 (A): Tanggap memulihkan layanan sementara dan mendokumentasikannya, namun belum menuntaskan penyebab teknis berulang. Poin 3 (E): Otomatisasi restart hanya meredakan gejala sementara tanpa memperkuat arsitektur. Poin 2 (D): Menunggu lonjakan keluhan bulan berikutnya terlalu reaktif. Poin 1 (C): Menyalahkan pihak eksternal tanpa pemeriksaan log internal tidak berbasis bukti teknis.",
  },
  {
    id: "bumn26_akhlak_31",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Standar Pengujian Kualitas Sebelum Go-Live)",
    question:
      "Tim Anda dijadwalkan meluncurkan fitur pembayaran baru di aplikasi BUMN besok pagi, tetapi pengujian keamanan terakhir masih menemukan satu celah validasi nominal pada skenario tertentu. Sikap paling mencerminkan nilai Kompeten adalah:",
    options: [
      { id: "a", text: "Melaporkan celah validasi ke manajer proyek, kemudian menunda rilis hingga patch teruji penuh demi keamanan finansial." },
      { id: "b", text: "Mengirim ringkasan temuan uji celah lewat surel kepada manajer proyek pada akhir hari kerja untuk keputusan esok pagi." },
      { id: "c", text: "Tetap meluncurkan fitur sesuai target tanggal agar jadwal rilis terjaga lalu menjadwalkan perbaikan patch pada pembaruan berikut." },
      { id: "d", text: "Mengklasifikasikan skenario uji tersebut sebagai kasus ekstrem di luar cakupan tahap pertama supaya status pengujian QA lulus." },
      { id: "e", text: "Melanjutkan peluncuran tepat waktu disertai pemberitahuan batasan skenario transaksi pada catatan rilis aplikasi bagi pengguna." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 2, d: 1, e: 3 },
    discussion:
      "Poin 5 (A): Memegang standar mutu dan keamanan transaksi nasabah secara profesional dengan eskalasi berbasis data uji QA, penundaan rilis fitur bermasalah, dan verifikasi patch menyeluruh. Poin 4 (B): Jujur melaporkan temuan celah kepada pimpinan, namun belum menyertakan rekomendasi penundaan serta rencana mitigasi teknis. Poin 3 (E): Pemberitahuan pada catatan rilis tidak menghilangkan risiko kerugian transaksi finansial. Poin 2 (C): Memaksakan peluncuran dengan celah keamanan aktif membahayakan dana nasabah. Poin 1 (D): Mengeluarkan skenario uji penting demi status lulus memanipulasi hasil QA.",
  },
  {
    id: "bumn26_akhlak_32",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Sertifikasi & Pembaruan Kompetensi Profesi)",
    question:
      "Regulasi baru mewajibkan analis risiko di sektor jasa keuangan BUMN menguasai standar perhitungan risiko iklim (ESG risk) dalam dua tahun ke depan, sementara materi tersebut belum pernah Anda pelajari. Langkah proaktif paling tepat adalah:",
    options: [
      { id: "a", text: "Menunggu jadwal resmi berlakunya regulasi tersebut, sambil menyusun usulan anggaran pelatihan agar silabus materi paling mutakhir." },
      { id: "b", text: "Mempelajari kerangka ESG risk sejak dini serta mengusulkan program sertifikasi agar ringkasannya segera dibagikan ke rekan unit." },
      { id: "c", text: "Mempelajari kerangka ESG risk secara mandiri, merangkum publikasi resmi regulator, lalu menyiapkan kompetensi pribadi menjelang tenggat." },
      { id: "d", text: "Membagi peran analisis dengan mempercayakan pemodelan ESG ke analis baru supaya Anda fokus pada keahlian risiko kredit lama." },
      { id: "e", text: "Menempatkan kajian ESG risk pada prioritas akhir serta menganggapnya sebatas format pelaporan keberlanjutan tahunan perusahaan." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 4, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Memenuhi seluruh dimensi Kompeten dengan proaktif belajar jauh sebelum tenggat regulasi, merancang sertifikasi terstruktur, dan membagikan ilmu guna menaikkan kapabilitas tim. Poin 4 (C): Memiliki inisiatif belajar mandiri yang kuat, namun belum memperluas manfaatnya kepada rekan satu unit. Poin 3 (A): Menunggu hingga tenggat berlaku membuat waktu penguasaan dan praktik terlalu sempit. Poin 2 (D): Menghindari pembaruan keahlian membatasi daya saing profesional jangka panjang. Poin 1 (E): Meremehkan standar risiko baru berisiko menimbulkan ketidakpatuhan lembaga keuangan.",
  },
  {
    id: "bumn26_akhlak_33",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Dokumentasi SOP & Transfer Pengetahuan)",
    question:
      "Anda satu-satunya staf di divisi yang menguasai skrip otomatisasi rekonsiliasi data harian yang menghemat 4 jam kerja per hari. Bulan depan Anda akan mengambil cuti panjang dua minggu. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menjaga pengaturan inti skrip pada akses terbatas Anda untuk menghindari risiko perubahan kode yang tidak disengaja saat cuti." },
      { id: "b", text: "Menyediakan kontak aktif selama masa cuti, berkoordinasi santun, lalu siap membantu rekan sewaktu-waktu bila skrip menemui kendala." },
      { id: "c", text: "Menyusun panduan langkah kerja skrip otomatisasi serta melatih dua rekan cadangan melalui praktik langsung sebelum masa cuti." },
      { id: "d", text: "Mengunggah berkas skrip beserta catatan komentar teknis ke folder bersama divisi menjelang cuti agar rekan dapat mempelajarinya." },
      { id: "e", text: "Menyiapkan templat lembar kerja manual cadangan dan mengarahkan tim memakainya supaya rekonsiliasi data harian tetap berjalan." },
    ],
    correct: "c",
    scores: { a: 1, b: 3, c: 5, d: 4, e: 2 },
    discussion:
      "Poin 5 (C): Mewujudkan panduan Kompeten (membantu orang lain belajar) dan menjamin business continuity lewat panduan tertulis serta praktik langsung bersama dua rekan cadangan sebelum cuti. Poin 4 (D): Sudah berbagi berkas dan catatan teknis, namun tanpa sesi praktik langsung risiko kendala operasional saat cuti masih tinggi. Poin 3 (B): Siap membantu dari jarak jauh tetapi tidak membangun kemandirian tim. Poin 2 (E): Kembali ke proses manual mengurangi efisiensi kerja 4 jam per hari. Poin 1 (A): Membatasi akses pengetahuan menciptakan ketergantungan tunggal yang merugikan organisasi.",
  },
  {
    id: "bumn26_akhlak_34",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Ketajaman Analisis Kelayakan Bisnis)",
    question:
      "Atasan meminta Anda meninjau proposal ekspansi gudang distribusi baru dengan waktu dua hari. Anda melihat proyeksi pendapatan dalam proposal terlalu optimistis karena belum memperhitungkan tren kenaikan biaya logistik regional. Sikap paling kompeten adalah:",
    options: [
      { id: "a", text: "Menambahkan catatan tinjauan kualitatif mengenai kenaikan biaya logistik regional pada ringkasan proposal sebelum diserahkan." },
      { id: "b", text: "Merekomendasikan penolakan proposal secara objektif, memaparkan tingginya risiko biaya, lalu mengarahkan rapat agar segera tuntas." },
      { id: "c", text: "Menyetujui kelayakan proposal sesuai proyeksi konsultan eksternal dan menggunakan metodologi mereka sebagai rujukan baku industri." },
      { id: "d", text: "Menyampaikan kekhawatiran atas asumsi pendapatan secara lisan, sambil mengingatkan tren tarif angkutan saat diskusi singkat atasan." },
      { id: "e", text: "Menyusun analisis sensitivitas berbasis data biaya logistik regional aktual untuk memaparkan rekomendasi mitigasi ke atasan." },
    ],
    correct: "e",
    scores: { a: 4, b: 2, c: 1, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Menampilkan ketajaman analisis profesional melalui uji sensitivitas berbasis data biaya logistik aktual (skenario konservatif hingga optimistis) beserta rekomendasi mitigasi objektif. Poin 4 (A): Menangkap kelemahan asumsi secara tertulis, tetapi belum menyajikan simulasi dampak finansial yang terukur. Poin 3 (D): Masukan lisan informal kurang kuat sebagai dasar dokumentasi keputusan investasi. Poin 2 (B): Menolak tanpa data tandingan tidak memberi alternatif keputusan bagi pimpinan. Poin 1 (C): Menyetujui tanpa verifikasi asumsi berisiko menimbulkan salah alokasi modal BUMN.",
  },
  {
    id: "bumn26_akhlak_35",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Evaluasi Post-Mortem Proyek Gagal)",
    question:
      "Kampanye peluncuran layanan digital cabang yang Anda pimpin hanya mencapai 55% dari target akuisisi pengguna baru. Langkah paling mencerminkan pola pikir Kompeten adalah:",
    options: [
      { id: "a", text: "Menutup buku kampanye periode ini lebih awal, berkoordinasi dengan unit lain, lalu mengalihkan seluruh anggaran ke program berikut." },
      { id: "b", text: "Menyusun catatan bahwa ketidaksesuaian materi promosi pusat menjadi faktor utama rendahnya akuisisi dan memengaruhi target cabang." },
      { id: "c", text: "Menyajikan laporan capaian kampanye yang menonjolkan pertumbuhan kesadaran merek pada beberapa segmen pelanggan tertentu." },
      { id: "d", text: "Memimpin sesi bedah data konversi kampanye bersama tim serta merancang perbaikan terukur untuk gelombang peluncuran berikutnya." },
      { id: "e", text: "Menganalisis catatan kekurangan eksekusi kampanye secara pribadi lalu menyimpannya sebagai bahan perbaikan strategi proyek mendatang." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Mengubah capaian 55% menjadi pembelajaran kolektif berbasis data corong konversi (post-mortem) sehingga kapabilitas tim dan strategi gelombang berikutnya meningkat terukur. Poin 4 (E): Reflektif dan mau belajar secara pribadi, tetapi belum membagikan pelajaran kunci untuk menaikkan kompetensi seluruh tim. Poin 3 (C): Menekankan capaian parsial tanpa membedah kesenjangan target mengaburkan evaluasi objektif. Poin 2 (A): Beralih tanpa evaluasi berisiko mengulangi kekeliruan yang sama. Poin 1 (B): Menyalahkan unit lain menghambat budaya akuntabilitas dan perbaikan mutu.",
  },
  {
    id: "bumn26_akhlak_36",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Pembimbingan Peserta Magang Magenta BUMN)",
    question:
      "Anda ditunjuk menjadi mentor bagi dua mahasiswa peserta program Magang Generasi Bertalenta (Magenta) BUMN selama tiga bulan. Kesibukan operasional harian Anda sedang cukup tinggi. Pendekatan mentoring paling tepat adalah:",
    options: [
      { id: "a", text: "Menyediakan akses penuh ke seluruh buku pedoman unit agar peserta mempelajari sendiri alur bisnis perusahaan selama tiga bulan." },
      { id: "b", text: "Menugaskan peserta membantu pengarsipan berkas rutin serta dukungan rapat unit supaya alur pekerjaan inti Anda tidak terganggu." },
      { id: "c", text: "Melibatkan peserta dalam beberapa tugas operasional harian sesuai kebutuhan mendadak saat jadwal kerja Anda memungkinkan." },
      { id: "d", text: "Merancang proyek mini terukur bagi unit, sambil menjadwalkan evaluasi teknis mingguan 20 menit bagi peserta magang." },
      { id: "e", text: "Mendelegasikan pendampingan harian peserta magang kepada staf administrasi senior sambil memantau kehadirannya tiap akhir bulan." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 4, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Mengelola keterbatasan waktu secara efektif lewat proyek mini berdampak nyata, tinjauan mingguan singkat namun konsisten, dan ruang presentasi yang mengasah kompetensi talenta muda. Poin 4 (C): Memberikan paparan kerja operasional nyata, tetapi kurang terstruktur dalam target belajar dan umpan balik berkala. Poin 3 (E): Mendelegasikan pembinaan penuh kepada staf lain mengurangi peran inti mentor yang ditunjuk. Poin 2 (B) & Poin 1 (A): Tugas klerikal semata atau membaca pedoman sendiri tidak memenuhi tujuan transfer kompetensi program Magenta.",
  },
  {
    id: "bumn26_akhlak_37",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Benchmarking Praktik Terbaik Industri)",
    question:
      "Waktu tunggu bongkar muat di terminal logistik BUMN tempat Anda bekerja 20% lebih lama dibanding standar rata-rata pelabuhan regional terbaik. Sebagai analis operasional, langkah paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mengadopsi penuh dokumen SOP pelabuhan regional terbaik, menyelaraskan aturan baku, lalu menerapkannya langsung di terminal lokal." },
      { id: "b", text: "Memetakan titik hambat alur bongkar muat lokal serta mengadaptasi praktik terbaik pelabuhan regional menjadi usulan perbaikan." },
      { id: "c", text: "Mengusulkan penambahan jam lembur operator selama masa sibuk, sambil memantau peningkatan volume bongkar muat mingguan." },
      { id: "d", text: "Menyampaikan catatan bahwa perbandingan lintas negara tidak sebanding dan kondisi infrastruktur pelabuhan lokal jauh berbeda." },
      { id: "e", text: "Mencantumkan angka selisih waktu tunggu 20% dalam laporan bulanan unit sebagai informasi bagi jajaran manajemen operasional." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 3, d: 1, e: 2 },
    discussion:
      "Poin 5 (B): Menerapkan benchmarking secara cerdas dengan mendiagnosis titik hambat (bottleneck) lokal terlebih dahulu, lalu mengadaptasi praktik terbaik regional menjadi usulan perbaikan terukur. Poin 4 (A): Berinisiatif belajar dari standar terbaik dunia, namun menyalin SOP tanpa penyesuaian peralatan lokal berisiko gagal eksekusi. Poin 3 (C): Menambah lembur operator meningkatkan biaya dan kelelahan tanpa memperbaiki alur proses. Poin 2 (E): Sekadar mencatat selisih tanpa analisis usulan perbaikan kurang proaktif. Poin 1 (D): Menolak tolok ukur regional menutup ruang peningkatan daya saing.",
  },
  {
    id: "bumn26_akhlak_38",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Menjaga Mutu Produk di Atas Standar Minimal)",
    question:
      "Pada lini produksi BUMN farmasi, satu batch produk sebenarnya masih lolos batas toleransi minimal standar mutu, namun tren pengukuran menunjukkan penyimpangan kecil yang makin mendekati ambang batas. Tindakan paling kompeten adalah:",
    options: [
      { id: "a", text: "Melaporkan tren penyimpangan ke tim QA serta menjadwalkan kalibrasi mesin bersama pemeliharaan guna menjaga standar mutu optimal." },
      { id: "b", text: "Langsung menghentikan operasional seluruh lini pabrik secara sepihak, menjalankan inspeksi SOP menyeluruh, lalu melapor seusai shift." },
      { id: "c", text: "Mengoptimalkan kecepatan lini produksi pada shift berjalan supaya target volume pasokan kuartalan pabrik segera tercapai." },
      { id: "d", text: "Melanjutkan jadwal produksi sesuai rencana awal dan menjaga kecepatan lini karena seluruh parameter batch masih memenuhi batas." },
      { id: "e", text: "Mendokumentasikan grafik tren penyimpangan secara teliti lalu menyiapkannya sebagai prioritas bahasan tinjauan kuartal mendatang." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 1, d: 2, e: 4 },
    discussion:
      "Poin 5 (A): Menjalankan pengendalian mutu preventif (statistical process control) melalui pelaporan dini dan koordinasi kalibrasi bersama pemeliharaan dan QA agar produk tetap pada standar optimal. Poin 4 (E): Teliti mendokumentasikan tren mutu, namun menunggu evaluasi kuartalan berisiko membuat batch berikutnya melewati ambang batas. Poin 3 (B): Peduli keselamatan mutu, tetapi penghentian total pabrik tanpa koordinasi kepala produksi dan QA menimbulkan gangguan pasokan tidak terukur. Poin 2 (D) & Poin 1 (C): Lalai merespons sinyal dini penurunan kualitas obat.",
  },
  {
    id: "bumn26_akhlak_39",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Penguasaan Alat Kerja Digital & ERP)",
    question:
      "Perusahaan baru saja meluncurkan modul pelaporan keuangan berbasis dashboard BI untuk menggantikan kompilasi manual 12 file spreadsheet tiap bulan. Sebagian rekan merasa lebih nyaman dengan cara lama. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menunggu surat edaran resmi penghentian format manual, berkoordinasi bersama tim akuntansi, lalu memulai peralihan bertahap." },
      { id: "b", text: "Mempelajari seluruh fitur dashboard BI secara tuntas serta menerapkannya demi meningkatkan ketepatan laporan rutin porsi Anda." },
      { id: "c", text: "Menguasai fitur dashboard BI hingga mahir untuk memvalidasi akurasi angkanya terhadap laporan buku besar bersama rekan unit." },
      { id: "d", text: "Menugaskan staf yunior mengelola input dashboard BI, sambil tetap menyusun laporan bulanan memakai templat spreadsheet lama." },
      { id: "e", text: "Mempertahankan kompilasi 12 spreadsheet manual yang telah lama teruji serta memastikan jadwal tutup buku unit tetap aman." },
    ],
    correct: "c",
    scores: { a: 2, b: 4, c: 5, d: 3, e: 1 },
    discussion:
      "Poin 5 (C): Menguasai teknologi kerja baru sampai mahir, memastikan akurasi data melalui validasi silang, sekaligus membantu rekan satu unit bermigrasi. Poin 4 (B): Sudah antusias menguasai alat baru untuk meningkatkan performa diri, namun belum membantu rekan lain belajar sesuai panduan nilai Kompeten. Poin 3 (D): Mendelegasikan adopsi sistem baru menghambat pembaruan keahlian pribadi. Poin 2 (A) & Poin 1 (E): Menunda atau menolak perangkat modern menurunkan efisiensi organisasi.",
  },
  {
    id: "bumn26_akhlak_40",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Akurasi Presentasi Data di Depan Direksi)",
    question:
      "Tiga puluh menit sebelum rapat tinjauan bisnis bersama direksi, Anda menemukan satu grafik pertumbuhan cabang di salindia presentasi memakai satuan persentase yang salah hitung karena salah rentang sel. Tindakan paling tepat adalah:",
    options: [
      { id: "a", text: "Menyembunyikan halaman grafik tersebut sesaat sebelum tampil agar direksi tidak melihat tampilan persentase keliru di layar." },
      { id: "b", text: "Melanjutkan presentasi dengan salindia terpasang, berfokus pada narasi eksekutif resmi, lalu menjaga alur rapat tetap profesional." },
      { id: "c", text: "Menyelesaikan presentasi sesuai jadwal lalu mengirim versi perbaikan grafik lewat surel kepada seluruh peserta seusai rapat." },
      { id: "d", text: "Tetap menayangkan berkas salindia yang telah beredar guna menyampaikan ralat persentase secara lisan di tengah rapat direksi." },
      { id: "e", text: "Segera memperbaiki rumus grafik cabang serta memverifikasi ulang data terkait sebelum memperbarui salindia rapat direksi." },
    ],
    correct: "e",
    scores: { a: 3, b: 1, c: 2, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menegakkan standar ketelitian kerja tertinggi dengan segera mengoreksi rumus dan grafik dalam 30 menit tersisa, memverifikasi data terkait, dan memperbarui berkas presentasi sebelum rapat. Poin 4 (D): Jujur meralat secara lisan saat rapat, namun memperbarui salindia sebelum tampil jauh lebih profesional dan mencegah salah baca visual. Poin 3 (A): Menghapus halaman mendadak tanpa koordinasi mengganggu alur pemaparan pimpinan. Poin 2 (C) & Poin 1 (B): Membiarkan direksi mengambil keputusan di rapat berdasarkan grafik yang keliru.",
  },
  {
    id: "bumn26_akhlak_41",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Peningkatan Kemampuan Komunikasi Teknis)",
    question:
      "Anda seorang insinyur jaringan yang diminta menjelaskan penyebab gangguan dan rencana penguatan sistem kepada jajaran manajemen non-teknis. Pada rapat sebelumnya, peserta terlihat bingung karena penjelasan Anda terlalu penuh istilah teknis. Perbaikan paling tepat adalah:",
    options: [
      { id: "a", text: "Meminta bantuan perwakilan tim komunikasi korporat membawakan seluruh paparan sistem jaringan pada forum jajaran manajemen." },
      { id: "b", text: "Mengirim bahan bacaan dasar arsitektur jaringan beberapa hari sebelumnya agar peserta memahami istilah teknis yang dipakai." },
      { id: "c", text: "Menyederhanakan materi rapat menjadi pernyataan status umum dua paragraf supaya diskusi berjalan singkat tanpa istilah rumit." },
      { id: "d", text: "Mempertahankan kedalaman paparan istilah teknis utama disertai halaman glosarium khusus pada bagian akhir berkas presentasi." },
      { id: "e", text: "Menyusun ringkasan bisnis tentang dampak gangguan maupun jadwal pemulihan, disertai lampiran teknis rinci bagi manajemen." },
    ],
    correct: "e",
    scores: { a: 3, b: 1, c: 2, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Kompetensi profesional mencakup kemampuan menerjemahkan kompleksitas teknis ke bahasa keputusan bisnis (dampak, akar masalah, biaya, jadwal) sambil tetap menyediakan lampiran teknis rinci. Poin 4 (D): Menjaga akurasi teknis dengan tambahan glosarium, tetapi alur utama tetap menyulitkan pengambil keputusan non-teknis. Poin 3 (A): Menyerahkan seluruh presentasi ke humas menghindari pengasahan komunikasi teknis Anda. Poin 2 (C): Terlalu dangkal untuk dasar keputusan anggaran. Poin 1 (B): Membebankan pemahaman jargon teknis kepada audiens eksekutif tidak efektif.",
  },
  {
    id: "bumn26_akhlak_42",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Menghadapi Umpan Balik Kinerja Konstruktif)",
    question:
      "Dalam evaluasi tengah tahun, manajer menilai kemampuan analisis teknis Anda sangat baik, tetapi ketepatan waktu penyelesaian laporan mingguan masih sering meleset satu hari. Respons paling mencerminkan nilai Kompeten adalah:",
    options: [
      { id: "a", text: "Menjelaskan bahwa kedalaman analisis membutuhkan ketelitian ekstra serta mengusulkan pelonggaran tenggat pengiriman laporan." },
      { id: "b", text: "Menyambut kritik secara profesional, berkomitmen menyisihkan jam lembur rutin tiap pekan, lalu memastikan laporan terkirim tepat." },
      { id: "c", text: "Menerima masukan manajer secara terbuka lalu menata ulang jadwal penarikan data lebih awal agar laporan mingguan tepat waktu." },
      { id: "d", text: "Memangkas sebagian tahap pemeriksaan mendalam laporan mingguan supaya dokumen selalu terkirim sebelum batas waktu berakhir." },
      { id: "e", text: "Menghargai masukan evaluasi pada sesi diskusi, sambil berupaya meningkatkan fokus kerja harian sesuai rutinitas yang berjalan." },
    ],
    correct: "c",
    scores: { a: 1, b: 4, c: 5, d: 2, e: 3 },
    discussion:
      "Poin 5 (C): Menerima umpan balik dengan pola pikir bertumbuh (growth mindset) dan menata ulang sistem alur kerja (penarikan data lebih awal) agar kualitas tinggi dan ketepatan waktu tercapai bersamaan. Poin 4 (B): Menunjukkan komitmen kuat memperbaiki ketepatan waktu, namun mengandalkan lembur rutin tidak sehat dan kurang efisien. Poin 3 (E): Sikap terbuka secara lisan belum disertai perubahan metode kerja nyata. Poin 2 (D): Mengorbankan akurasi analisis demi kecepatan menurunkan mutu kerja. Poin 1 (A): Defensif terhadap evaluasi kinerja.",
  },
  {
    id: "bumn26_akhlak_43",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Kesiapan Penanganan Lonjakan Layanan Musiman)",
    question:
      "Sebagai koordinator layanan pelanggan BUMN transportasi menjelang puncak arus mudik, Anda tahu volume transaksi dan keluhan akan naik tiga kali lipat. Persiapan paling mencerminkan nilai Kompeten adalah:",
    options: [
      { id: "a", text: "Menggelar simulasi lonjakan beban puncak bersama pelatihan petugas tambahan guna menyiapkan panduan eskalasi dan pantauan SLA." },
      { id: "b", text: "Menggunakan kembali susunan jadwal arus mudik tiga tahun lalu, menyelaraskan SOP lama, serta mengandalkan pola yang pernah berhasil." },
      { id: "c", text: "Menambah alokasi jam shift petugas layanan berpengalaman sepanjang minggu mudik agar kapasitas loket mampu menahan lonjakan." },
      { id: "d", text: "Memasang pengumuman imbauan di gerai agar penumpang memaklumi potensi keterlambatan respons layanan selama masa puncak mudik." },
      { id: "e", text: "Menyiapkan daftar kontak petugas cadangan dan memanggilnya sewaktu-waktu apabila panjang antrean pelanggan melampaui batas." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 4, d: 1, e: 2 },
    discussion:
      "Poin 5 (A): Menyiapkan keunggulan operasional layanan publik secara menyeluruh lewat simulasi beban puncak, panduan cepat eskalasi, pelatihan petugas tambahan, serta pemantauan SLA harian. Poin 4 (C): Memperluas jam layanan staf berpengalaman membantu sementara, tetapi rentan memicu kelelahan dan tidak dilengkapi panduan eskalasi terstandar. Poin 3 (B): Acuan tiga tahun lalu belum tentu selaras dengan sistem dan volume penumpang terkini. Poin 2 (E): Menunggu antrean membludak terlalu reaktif. Poin 1 (D): Meminta publik memaklumi penurunan mutu tanpa persiapan nyata tidak profesional.",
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
      { id: "a", text: "Menyesuaikan gaya interaksi dengan kelompok rekan seusia, membangun suasana harmonis, lalu menjaga kenyamanan kerja harian." },
      { id: "b", text: "Menjembatani kesepakatan kanal kerja hibrida berupa pesan singkat untuk koordinasi harian dengan memo ringkas bagi keputusan utama." },
      { id: "c", text: "Mengusulkan pembagian sub-tim berdasar kesesuaian gaya komunikasi serta memisahkan jalur interaksi rutin antar-generasi." },
      { id: "d", text: "Menyarankan pegawai baru mengikuti standar memo formal lama, sambil menjaga ketertiban hierarki tata persuratan kantor cabang." },
      { id: "e", text: "Menghargai cara komunikasi masing-masing kelompok selama seluruh target operasional unit cabang tetap tuntas sesuai jadwal." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 1, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Mewujudkan Harmonis lintas generasi dengan menjembatani kesepakatan hibrida yang memadukan kelincahan pesan singkat untuk koordinasi harian dan ketertiban memo ringkas bagi keputusan formal. Poin 4 (E): Menjaga suasana netral dan tidak memperkeruh keadaan, namun membiarkan kesenjangan komunikasi tetap berlangsung. Poin 3 (D): Menjaga tata persuratan formal, tetapi kurang inklusif terhadap efisiensi komunikasi baru. Poin 2 (A): Membentuk kelompok sebaya memperkuat sekat antar-generasi. Poin 1 (C): Memisahkan sub-tim merusak kohesi dan sinergi unit.",
  },
  {
    id: "bumn26_akhlak_45",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Toleransi Jadwal Ibadah pada Shift 24 Jam)",
    question:
      "Unit operasi Anda bekerja dengan sistem shift 24 jam. Seorang rekan dari agama berbeda memohon tukar shift pada hari raya besar keagamaannya agar bisa beribadah bersama keluarga, sementara jadwal Anda sebenarnya cukup fleksibel. Sikap paling mencerminkan nilai Harmonis adalah:",
    options: [
      { id: "a", text: "Menyepakati tukar jadwal jaga secara kekeluargaan antar-rekan demi kemudahan cepat tanpa perlu merepotkan administrasi pengawas." },
      { id: "b", text: "Mempertahankan jadwal shift cetak awal secara konsisten, mengikuti SOP rotasi resmi, lalu mencegah preseden perubahan berkala." },
      { id: "c", text: "Menyarankan rekan mencari pengganti terlebih dahulu dari sesama anggota regu dengan jadwal libur hari raya keagamaan serupa." },
      { id: "d", text: "Tulus menyetujui pertukaran jadwal melalui pengesahan resmi pengawas shift agar operasi aman serta rekan dapat beribadah tenang." },
      { id: "e", text: "Menyetujui pertukaran jadwal hari raya tersebut disertai usulan kompensasi pribadi sebagai pengganti agenda libur Anda." },
    ],
    correct: "d",
    scores: { a: 4, b: 2, c: 3, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Menunjukkan toleransi keberagaman dan sikap suka menolong secara tulus sekaligus tetap menjaga ketertiban administratif serta keselamatan operasi lewat persetujuan resmi pengawas shift. Poin 4 (A): Niat menolong dan toleransinya sangat baik, namun menukar jadwal tanpa pencatatan resmi pengawas berisiko administratif dan K3. Poin 3 (C) & Poin 2 (B): Kurang empati dalam mendukung harmoni keberagaman saat jadwal sebenarnya fleksibel. Poin 1 (E): Menjadikan momen ibadah rekan sebagai transaksi finansial pribadi mencederai nilai Harmonis.",
  },
  {
    id: "bumn26_akhlak_46",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Layanan Inklusif bagi Pelanggan Disabilitas & Lansia)",
    question:
      "Di gerai layanan BUMN yang sedang ramai, seorang pelanggan lanjut usia berkursi roda tampak kebingungan menggunakan mesin antrean layar sentuh yang posisinya agak tinggi. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menghampiri ramah mengambil nomor antrean prioritas ke kursi nyaman, kemudian mengusulkan perbaikan tinggi layar akses." },
      { id: "b", text: "Meminta pelanggan menunggu sebentar di pintu masuk hingga petugas keamanan gerai selesai melayani pengunjung lainnya." },
      { id: "c", text: "Menyarankan halus agar pada kunjungan berikutnya pelanggan hadir bersama pendamping keluarga demi kemudahan akses gerai." },
      { id: "d", text: "Memberi panduan arah tombol layar sentuh dari meja layanan dengan suara lantang agar pelanggan mampu menekan tombol sendiri." },
      { id: "e", text: "Segera menghampiri membantu mengambilkan nomor antrean reguler pada layar sentuh lalu kembali melanjutkan tugas meja layanan." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 1, d: 2, e: 4 },
    discussion:
      "Poin 5 (A): Menghormati martabat pelanggan lansia dan penyandang disabilitas melalui bantuan hangat, pemberian hak antrean prioritas, serta usulan perbaikan aksesibilitas fisik jangka panjang. Poin 4 (E): Sigap membantu secara langsung, namun belum memberikan hak antrean prioritas dan belum mengusulkan perbaikan desain fasilitas. Poin 3 (B) & Poin 2 (D): Kurang tanggap dan kurang empatik terhadap kenyamanan pelanggan rentan. Poin 1 (C): Membatasi kemandirian akses layanan publik bagi pelanggan lansia atau berkursi roda bersifat diskriminatif.",
  },
  {
    id: "bumn26_akhlak_47",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Menyambut Rekan Mutasi dari Daerah Lain)",
    question:
      "Seorang pegawai baru hasil mutasi dari cabang luar pulau baru bergabung di tim Anda. Logat bicaranya cukup kental dan ia masih sering canggung saat istirahat makan siang bersama. Sikap paling mencerminkan nilai Harmonis adalah:",
    options: [
      { id: "a", text: "Mendiskusikan perbedaan kebiasaan komunikasi rekan mutasi bersama rekan lama di luar ruangan untuk penyesuaian kerja tim." },
      { id: "b", text: "Menjaga komunikasi yang santun dan profesional, membatasi interaksi sebatas koordinasi resmi, lalu menghormati privasi rekan baru." },
      { id: "c", text: "Memberinya ruang adaptasi alami di pekan awal, sambil menanti ia merasa nyaman bergabung sendiri dalam obrolan makan siang." },
      { id: "d", text: "Menirukan beberapa ungkapan khas logat daerahnya secara ringan saat makan siang serta mengajak tim bercanda agar suasana cair." },
      { id: "e", text: "Menyambut hangat rekan mutasi serta mengajaknya makan siang bersama guna memperkenalkannya pada jejaring lintas unit kantor." },
    ],
    correct: "e",
    scores: { a: 2, b: 4, c: 3, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Aktif membangun iklim kerja inklusif dan rasa diterima bagi pegawai mutasi lintas daerah melalui sapaan hangat, ajakan makan siang, dan pengenalan jejaring kerja. Poin 4 (B): Sopan secara profesional namun kurang menghadirkan kehangatan sosial untuk mengurangi kecanggungan awal. Poin 3 (C): Pasif menunggu rekan baru membuka diri lebih dulu. Poin 2 (A): Membicarakan perbedaan rekan di belakang rentan memicu eksklusi sosial. Poin 1 (D): Menirukan logat daerah meski berniat bercanda berisiko menyinggung latar belakang budaya rekan.",
  },
  {
    id: "bumn26_akhlak_48",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Membantu Rekan yang Kewalahan Tutup Buku)",
    question:
      "Pada malam penutupan buku akhir bulan, tugas rekonsiliasi Anda sudah selesai pukul 18.30 WIB, sementara rekan satu tim di sebelah Anda masih kewalahan mencocokkan ratusan transaksi karena dua staf pembantunya sedang sakit. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Berpamitan santun sesuai jam kerja, mengingatkan rekan menjaga kesehatan, serta memastikan keamanan ruangan sebelum pulang." },
      { id: "b", text: "Segera melaporkan kekurangan tenaga di meja rekan kepada pimpinan unit dan mencatat potensi keterlambatan tutup buku malam itu." },
      { id: "c", text: "Menawarkan bantuan konkret berbagi daftar rekonsiliasi serta verifikasi silang transaksi agar tutup buku unit rampung tepat waktu." },
      { id: "d", text: "Meluangkan waktu sejenak menemani rekan, menyediakan minuman hangat sambil memberi semangat moral sebelum Anda pulang ke rumah." },
      { id: "e", text: "Memberi masukan bahwa pencocokan transaksi sebaiknya dicicil sejak pertengahan bulan supaya tidak menumpuk pada malam akhir." },
    ],
    correct: "c",
    scores: { a: 3, b: 2, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Mewujudkan perilaku Harmonis (suka menolong orang lain) secara nyata di momen kritis unit dengan berbagi beban rekonsiliasi agar tenggat tutup buku aman dan kesehatan rekan terjaga. Poin 4 (D): Menunjukkan empati emosional yang hangat, namun belum membantu menyelesaikan beban kerja mendesak. Poin 3 (A): Sopan secara personal, tetapi membatasi kontribusi hanya pada tugas individu. Poin 2 (B): Melaporkan potensi gagal tenggat tanpa menawarkan bantuan terlebih dahulu kurang suportif. Poin 1 (E): Memberi kritik manajemen waktu di tengah krisis menambah tekanan psikologis rekan.",
  },
  {
    id: "bumn26_akhlak_49",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Meredakan Emosi Pelanggan yang Marah di Gerai)",
    question:
      "Seorang pelanggan datang ke loket layanan BUMN dengan nada tinggi dan memarahi petugas karena kendala transaksi daringnya belum terselesaikan selama dua hari. Sebagai koordinator layanan yang melihat kejadian itu, tindakan paling tepat adalah:",
    options: [
      { id: "a", text: "Menenangkan pelanggan secara sopan lalu memintanya mengisi formulir eskalasi layanan untuk menerima balasan surel dalam 24 jam." },
      { id: "b", text: "Menegur pelanggan dengan nada tegas setara di depan loket serta menuntut etika berkomunikasi demi menjaga wibawa petugas." },
      { id: "c", text: "Memantau situasi dari belakang secara objektif, membiarkan petugas loket berdialog mandiri, lalu mengevaluasi ketangguhannya." },
      { id: "d", text: "Mendekat tenang mengajak pelanggan ke ruang konsultasi untuk mendengarkan keluhannya guna mengawal penyelesaian secara langsung." },
      { id: "e", text: "Segera meminta petugas keamanan menertibkan posisi pelanggan menjauh dari loket, sambil menyiapkan formulir rincian kendalanya." },
    ],
    correct: "d",
    scores: { a: 4, b: 1, c: 2, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Menjaga kondusivitas gerai, melindungi staf loket, dan menghargai pelanggan melalui de-eskalasi tenang di ruang konsultasi, pendengaran empatik, serta pengawalan penyelesaian langsung. Poin 4 (A): Tetap santun dan menenangkan, namun meminta pelanggan menunggu balasan surel lagi belum meredakan kekhawatiran setelah dua hari tertunda. Poin 3 (E): Melibatkan pengamanan sebelum dialog simpatik dapat memperkeruh emosi. Poin 2 (C) & Poin 1 (B): Membiarkan staf tertekan atau membalas dengan nada tinggi merusak harmoni dan citra layanan.",
  },
  {
    id: "bumn26_akhlak_50",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Menghentikan Gosip & Klik di Lingkungan Kerja)",
    question:
      "Saat istirahat di pantri kantor, beberapa rekan mulai membicarakan kabar burung tentang kehidupan pribadi seorang pegawai dari divisi lain dan mengajak Anda ikut berkomentar. Sikap paling mencerminkan nilai Harmonis adalah:",
    options: [
      { id: "a", text: "Menyimak cerita tersebut dengan antusias, berdialog santai bersama rekan pantri, lalu menanyakan kebenarannya lewat pesan singkat." },
      { id: "b", text: "Menolak bergosip secara halus sambil mengingatkan dampaknya terhadap budaya kerja agar obrolan pantri beralih ke topik positif." },
      { id: "c", text: "Memilih diam mendengarkan sambil menyelesaikan makan siang tanpa memberi tanggapan apa pun sebelum kembali ke meja kerja." },
      { id: "d", text: "Menegur keras rekan di pantri bahwa penyebaran rumor melanggar etika kerja hingga percakapan terhenti seketika di ruangan." },
      { id: "e", text: "Menambahkan informasi netral yang pernah Anda dengar serta menjaga agar obrolan jam istirahat di pantri tetap mengalir hangat." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 4, d: 3, e: 2 },
    discussion:
      "Poin 5 (B): Aktif menjaga lingkungan kerja yang sehat dan saling menghormati privasi dengan menolak gosip secara elegan, memberi pengingat santun, dan mengalihkan obrolan ke hal positif. Poin 4 (C): Tidak ikut memperkeruh rumor, tetapi kurang aktif membentuk norma interaksi sehat di pantri. Poin 3 (D): Berniat baik menghentikan gosip, namun teguran keras di ruang bersama berpotensi memicu ketegangan baru. Poin 2 (E) & Poin 1 (A): Ikut memperluas kabar burung merusak kepercayaan dan harmoni antar-divisi.",
  },
  {
    id: "bumn26_akhlak_51",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Keadilan Pembagian Beban Kerja Proyek Darurat)",
    question:
      "Sebagai ketua tim proyek, Anda menerima tugas tambahan mendadak yang harus tuntas akhir pekan ini. Ada satu anggota yang selalu cepat dan tidak pernah menolak lembur, sementara dua anggota lain bebannya minggu ini jauh lebih ringan. Keputusan paling harmonis adalah:",
    options: [
      { id: "a", text: "Langsung menerbitkan pembagian tugas bagi dua anggota berbeban ringan lewat grup proyek agar pengerjaan akhir pekan segera jalan." },
      { id: "b", text: "Membagi porsi tugas akhir pekan secara adil sesuai beban berjalan, sambil berdiskusi terbuka menyepakati prioritas tim." },
      { id: "c", text: "Melakukan pengundian acak di depan seluruh anggota tim supaya penunjukan penanggung jawab tugas akhir pekan terasa netral." },
      { id: "d", text: "Mempercayakan tugas tambahan kepada anggota tercepat yang sudah teruji guna memastikan tenggat proyek akhir pekan tetap aman." },
      { id: "e", text: "Mengambil alih seluruh porsi tugas tambahan secara pribadi di akhir pekan demi menjaga kenyamanan istirahat seluruh anggota tim." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 2, d: 1, e: 4 },
    discussion:
      "Poin 5 (B): Menjaga keadilan pembagian beban kerja secara proporsional dan transparan untuk mencegah kelelahan (burnout) pegawai berprestasi sekaligus memperkuat rasa kepemilikan kolektif. Poin 4 (E): Menunjukkan kepedulian pada istirahat anggota, tetapi pola kerja serba sendiri tidak sehat dan menghambat pemberdayaan tim. Poin 3 (A): Mengarah pada pemerataan beban namun kurang membuka ruang dialog koordinasi. Poin 2 (C): Pengundian acak mengesampingkan keseimbangan beban aktual. Poin 1 (D): Terus membebani satu orang yang cepat menimbulkan ketidakadilan dan burnout.",
  },
  {
    id: "bumn26_akhlak_52",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Etika Komunikasi Rapat Hibrida & Lintas Wilayah)",
    question:
      "Dalam rapat koordinasi nasional secara daring dan luring (hibrida), rekan-rekan dari kantor cabang daerah tampak kesulitan menyampaikan pendapat karena peserta di ruang rapat pusat terus mendominasi diskusi. Sebagai fasilitator rapat, langkah terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menuntaskan pembahasan utama bersama peserta kantor pusat terlebih dahulu karena koneksi internet cabang daerah kerap jeda." },
      { id: "b", text: "Menyisihkan waktu tanya jawab singkat dua menit menjelang penutupan rapat, sambil menampung komentar perwakilan cabang daring." },
      { id: "c", text: "Menyediakan formulir masukan daring khusus, membagikan tautan resmi cabang, lalu meminta tanggapan dikirim surel seusai rapat." },
      { id: "d", text: "Mengatur giliran bicara setara agar peserta cabang daring ikut memberi masukan tiap agenda serta memastikan catatannya masuk notulen." },
      { id: "e", text: "Mematikan mikrofon peserta daring sepanjang pemaparan serta membuka kolom obrolan teks demi menjaga kejernihan audio ruang." },
    ],
    correct: "d",
    scores: { a: 2, b: 3, c: 4, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Mewujudkan kesetaraan suara antarwilayah dalam rapat hibrida dengan mengundang aktif peserta cabang pada tiap agenda dan merekam masukan mereka dalam notulen keputusan. Poin 4 (C): Tetap membuka ruang kontribusi cabang, namun jalur surel pasca-rapat menghilangkan dialog dua arah saat keputusan diambil. Poin 3 (B): Jendela dua menit di akhir rapat terlalu sempit untuk partisipasi setara. Poin 2 (A) & Poin 1 (E): Meminggirkan perspektif lapangan cabang dalam forum nasional.",
  },
  {
    id: "bumn26_akhlak_53",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Menjaga Keamanan Psikologis Saat Ide Berbeda)",
    question:
      "Saat sesi curah pendapat peningkatan layanan, seorang staf junior mengajukan ide yang tampak sederhana dan langsung ditertawakan oleh satu rekan lain. Sikap terbaik Anda dalam rapat tersebut adalah:",
    options: [
      { id: "a", text: "Menemui rekan yang menertawakan seusai rapat untuk memberi masukan etika pribadi sembari melanjutkan agenda sesi sesuai jadwal." },
      { id: "b", text: "Segera mengalihkan giliran bicara ke peserta selanjutnya dan memindahkan perhatian agar staf junior tidak semakin disorot." },
      { id: "c", text: "Ikut tersenyum ringan menyambut tawa di ruangan supaya suasana sesi curah pendapat tim tetap cair tidak berubah menjadi kaku." },
      { id: "d", text: "Menyarankan staf junior menyusun kajian pendukung, melengkapi data evaluasi teknis, lalu memaparkan ulang idenya di rapat berikut." },
      { id: "e", text: "Menghargai keberanian staf junior serta menggali inti gagasannya secara adil guna menjaga rasa saling hormat di forum rapat." },
    ],
    correct: "e",
    scores: { a: 4, b: 2, c: 1, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Melindungi keamanan psikologis (psychological safety) di saat kejadian dengan menghargai keberanian staf junior, mengkaji nilai gagasannya secara objektif, dan menegakkan norma forum yang saling menghormati. Poin 4 (A): Menegur rekan secara personal baik, namun staf junior tidak merasakan pembelaan dan dukungan saat momen berlangsung. Poin 3 (D): Meminta persiapan ekstra tanpa menanggapi ejekan membuat junior ragu berpendapat lagi. Poin 2 (B) & Poin 1 (C): Melewati ide atau ikut tersenyum mematikan budaya inovasi inklusif.",
  },
  {
    id: "bumn26_akhlak_54",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Mediasi Ketegangan Antar-Unit Operasional & Pemasaran)",
    question:
      "Tim pemasaran mengeluh tim operasional terlalu lambat memproses pesanan klien baru, sementara tim operasional mengeluh data pesanan dari tim pemasaran sering tidak lengkap. Anda bertugas memimpin rapat pertemuan kedua tim. Pendekatan paling harmonis adalah:",
    options: [
      { id: "a", text: "Menelaah kasus pesanan terlambat satu per satu serta menetapkan unit mana yang paling sering memicu kekeliruan jadwal klien." },
      { id: "b", text: "Mengajak perwakilan pemasaran serta operasional memahami tekanan kerja masing-masing supaya suasana antar-unit kembali tenang." },
      { id: "c", text: "Mengarahkan pertemuan pada kepuasan pelanggan dengan mendengar kedua unit berimbang untuk menyepakati daftar cek pesanan bersama." },
      { id: "d", text: "Menetapkan alur koordinasi terpisah, menyalurkan seluruh berkas pemasaran lewat meja Anda, lalu meneruskannya sesuai SOP operasi." },
      { id: "e", text: "Meminta masing-masing kepala unit menyerahkan daftar kendala tertulis, sambil menjadwalkan tinjauan terpisah bulan mendatang." },
    ],
    correct: "c",
    scores: { a: 1, b: 4, c: 5, d: 2, e: 3 },
    discussion:
      "Poin 5 (C): Membangun harmoni substantif dengan menggeser diskusi dari saling menyalahkan ke tujuan bersama kepuasan pelanggan, mendengar adil kedua sisi, dan menyepakati daftar cek data serta SLA serah terima. Poin 4 (B): Membangun empati emosional yang positif, tetapi tanpa perbaikan standar proses gesekan serupa akan terus berulang. Poin 3 (E): Menunda dialog ke bulan depan memperpanjang gangguan layanan klien. Poin 2 (D): Memutus interaksi langsung menciptakan bottleneck baru. Poin 1 (A): Mencari pihak paling salah memperdalam konflik antar-unit.",
  },
  {
    id: "bumn26_akhlak_55",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Kepedulian Terhadap Rekan Terkena Musibah)",
    question:
      "Rumah salah satu rekan satu divisi Anda terdampak banjir sehingga ia harus izin mendadak selama tiga hari untuk menyelamatkan keluarganya. Sikap paling tepat Anda bersama tim adalah:",
    options: [
      { id: "a", text: "Menyampaikan dukungan agar rekan fokus menyelamatkan keluarga sambil membagi tugas mendesaknya bersama penggalangan bantuan tim." },
      { id: "b", text: "Menyampaikan catatan resmi ke pimpinan, memaparkan lonjakan beban evaluasi unit tiga hari, lalu meminta revisi target mingguan." },
      { id: "c", text: "Menjaga seluruh berkas di meja rekan tersebut tetap utuh tanpa dipindahkan hingga ia kembali bertugas pada hari keempat." },
      { id: "d", text: "Mengirimkan pesan belasungkawa berikut doa keselamatan keluarga pada grup divisi sebagai wujud kepedulian terhadap musibah rekan." },
      { id: "e", text: "Menghubungi rekan tersebut berkala lewat pesan singkat serta memastikan posisi berkas agar alur kerja harian tidak tertunda." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (A): Memadukan kepedulian kemanusiaan yang nyata (menenangkan rekan dan menggalang bantuan sukarela) dengan tanggung jawab operasional melalui pembagian sementara tugas mendesak bersama tim. Poin 4 (D): Menunjukkan empati moral hangat, namun belum mengamankan kelangsungan tugas mendesak yang dapat membebani pikiran rekan. Poin 3 (C): Membiarkan pekerjaan tertunda tiga hari berisiko mengganggu SLA unit. Poin 2 (E) & Poin 1 (B): Menekan rekan yang sedang tertimpa bencana atau memfokuskan reaksi pada keluhan beban merusak solidaritas.",
  },
  {
    id: "bumn26_akhlak_56",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Menghargai Kontribusi Pekerja Alih Daya & Pendukung)",
    question:
      "Setelah acara rapat umum dan pameran layanan BUMN sukses besar, tim panitia merayakan keberhasilan di ruang rapat. Anda melihat petugas kebersihan, teknisi audiovisual, dan pengemudi alih daya yang bekerja sejak subuh belum sempat disapa atau diajak menikmati hidangan. Tindakan Anda adalah:",
    options: [
      { id: "a", text: "Menghubungi koordinator lapangan vendor guna memastikan para petugas alih daya telah menerima jatah makan sesuai klausul kontrak." },
      { id: "b", text: "Melanjutkan syukuran panitia inti di ruang rapat karena seluruh hak upah maupun konsumsi pekerja alih daya diatur kontrak vendor." },
      { id: "c", text: "Meminta petugas pantri menyisihkan sebagian hidangan penutup setelah seluruh anggota panitia utama selesai bersantap di ruangan." },
      { id: "d", text: "Menuliskan ucapan terima kasih tulus bagi seluruh pendukung acara pada pesan ringkasan acara di grup percakapan panitia inti." },
      { id: "e", text: "Menyapa hangat seluruh pekerja alih daya, sambil menyampaikan terima kasih langsung atas kontribusi mereka dengan apresiasi setara." },
    ],
    correct: "e",
    scores: { a: 3, b: 1, c: 2, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menghargai martabat setiap individu tanpa membedakan status organik maupun alih daya melalui sapaan hangat, apresiasi langsung, dan perlakuan konsumsi yang setara. Poin 4 (D): Mengakui peran pekerja pendukung dalam pesan panitia, namun kurang personal dan belum memastikan mereka merasakan langsung apresiasinya. Poin 3 (A): Memastikan hak kontraktual lewat vendor baik secara administratif, tetapi terasa kaku secara relasi manusiawi. Poin 2 (C) & Poin 1 (B): Memperlakukan pekerja pendukung secara tidak setara bertentangan dengan nilai Harmonis.",
  },
  {
    id: "bumn26_akhlak_57",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Menjaga Kenyamanan Ruang Kerja Bersama)",
    question:
      "Beberapa pegawai di ruang kerja terbuka (open space) sering menerima panggilan telepon dengan pengeras suara (loudspeaker) sehingga mengganggu konsentrasi rekan yang sedang mengolah data keuangan. Sebagai rekan kerja, langkah paling santun adalah:",
    options: [
      { id: "a", text: "Memindahkan posisi duduk ke sudut ruangan tenang, menjaga konsentrasi olah data keuangan, lalu menghindari teguran agar tetap harmonis." },
      { id: "b", text: "Mengingatkan rekan secara personal tentang pemakaian headset atau ruang telepon sekaligus menyepakati etika ruang terbuka bersama." },
      { id: "c", text: "Memutar musik instrumental volume sedang dari meja kerja Anda serta memakainya guna meredam bising percakapan telepon rekan." },
      { id: "d", text: "Menempatkan poster pengingat ketenangan ruang kerja di dinding pantri tanpa menyebut nama agar seluruh pegawai sadar sendiri." },
      { id: "e", text: "Melaporkan kebiasaan tersebut secara resmi ke bagian SDM, sambil meminta penerbitan teguran tertulis demi ketertiban kantor." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 1, d: 2, e: 3 },
    discussion:
      "Poin 5 (B): Menyampaikan masukan secara asertif, personal, dan santun tanpa mempermalukan rekan sekaligus mendorong kesepakatan etika ruang kerja bersama demi kenyamanan kolektif. Poin 4 (A): Menjaga keharmonisan dengan menghindari konflik, tetapi membiarkan gangguan konsentrasi rekan lain tetap berlangsung. Poin 3 (E): Eskalasi langsung ke SDM terlalu keras untuk hal yang dapat diselesaikan lewat komunikasi sehat. Poin 2 (D): Pengingat tidak langsung kurang efektif dan cenderung pasif-agresif. Poin 1 (C): Menambah sumber suara baru justru memperburuk kenyamanan ruang kerja.",
  },
];
