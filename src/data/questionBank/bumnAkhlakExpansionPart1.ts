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
      { id: "a", text: "Menahan pencairan hingga berkas KYC lengkap, menjelaskan syarat santun, lalu mempercepat proses begitu dokumen tiba." },
      { id: "b", text: "Menyampaikan penolakan formal sesuai aturan KYC bank lalu menunggu nasabah melengkapi berkas di loket reguler." },
      { id: "c", text: "Menyetujui pencairan sebagian plafon kredit lebih dulu sebagai dukungan arus kas sambil memantau berkas susulan." },
      { id: "d", text: "Meminta nasabah menandatangani pernyataan kesanggupan di luar sistem agar pencairan dapat segera diproses." },
      { id: "e", text: "Memproses pencairan penuh sesuai reputasi historis nasabah demi menjaga hubungan bisnis dan target kredit cabang." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Memegang teguh kepatuhan KYC/APU-PPT tanpa kompromi sekaligus tetap memberi pengalaman layanan profesional melalui penjelasan santun dan percepatan jalur verifikasi sah. Poin 4 (B): Patuh aturan kepatuhan secara konsisten, namun kurang solutif membantu kelancaran pemenuhan berkas nasabah. Poin 3 (C): Pencairan parsial tetap melanggar syarat verifikasi pemilik manfaat sebelum dana keluar. Poin 2 (D): Pernyataan di luar sistem tidak menggantikan kepatuhan wajib KYC. Poin 1 (E): Meloloskan pencairan penuh demi target kredit membuka risiko hukum dan pencucian uang.",
  },
  {
    id: "bumn26_akhlak_17",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Pelaporan Insiden Keselamatan Kerja HSE)",
    question:
      "Di terminal operasi BUMN energi, terjadi insiden nyaris celaka (near miss) berupa kebocoran kecil katup pipa yang berhasil Anda tutup cepat tanpa menimbulkan korban. Kepala shift menyarankan tidak perlu mencatatnya di sistem laporan HSE agar rekor nihil insiden bulan ini tidak terganggu. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengikuti arahan kepala shift dengan alasan kebocoran tertangani cepat sehingga rekor nihil insiden regu aman." },
      { id: "b", text: "Melaporkan insiden near miss akurat di sistem HSE agar katup segera diaudit dan diganti sebelum memicu celaka." },
      { id: "c", text: "Mendokumentasikan kronologi kebocoran pada buku log pribadi sebagai rujukan pemantauan selama jadwal jaga Anda." },
      { id: "d", text: "Berkoordinasi langsung dengan regu teknisi pemeliharaan mengganti katup pipa segera agar risiko operasi cepat hilang." },
      { id: "e", text: "Membagikan dokumentasi foto kebocoran katup ke grup komunitas pekerja energi guna mendorong perhatian manajemen." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (B): Menegakkan nilai Amanah dan budaya K3 dengan melaporkan setiap near miss secara transparan ke sistem HSE agar investigasi dan penggantian komponen berjalan sistemik. Poin 4 (D): Sigap menuntaskan perbaikan fisik katup, namun absennya pencatatan di sistem HSE menghilangkan data tren risiko untuk audit keselamatan. Poin 3 (C): Mencatat pada log pribadi tidak menggerakkan tindak lanjut organisasi. Poin 2 (E): Menyebarkan dokumentasi fasilitas vital ke luar kanal resmi melanggar protokol keamanan informasi operasional. Poin 1 (A): Menahan laporan keselamatan demi statistik nihil insiden mempertaruhkan nyawa pekerja.",
  },
  {
    id: "bumn26_akhlak_18",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Larangan Penggunaan Informasi Material / Insider)",
    question:
      "Anda terlibat dalam tim penyusunan laporan keuangan konsolidasian sebuah BUMN terbuka (Tbk) yang akan mengumumkan lonjakan laba bersih signifikan pekan depan. Seorang kerabat menanyakan apakah ia sebaiknya membeli saham perusahaan Anda hari ini. Sikap paling tepat sesuai nilai Amanah adalah:",
    options: [
      { id: "a", text: "Menyampaikan sinyal optimistis bahwa kinerja kuartal ini sangat menjanjikan sambil tetap merahasiakan angkanya." },
      { id: "b", text: "Menyarankan kerabat bertransaksi lewat rekening sekuritas pihak lain jika ingin masuk sebelum rilis kinerja resmi." },
      { id: "c", text: "Menolak membocorkan informasi material belum publik dan mengarahkan kerabat merujuk keterbukaan resmi bursa." },
      { id: "d", text: "Mengalihkan obrolan keluarga ke topik lain dengan senyum ramah agar pembahasan kinerja keuangan perusahaan tidak berlanjut." },
      { id: "e", text: "Memperlihatkan ringkasan draf kinerja keuangan terbatas dengan komitmen lisan kerabat menjaga informasi di keluarga." },
    ],
    correct: "c",
    scores: { a: 3, b: 1, c: 5, d: 4, e: 2 },
    discussion:
      "Poin 5 (C): Menjaga amanah kerahasiaan informasi material emiten sesuai UU Pasar Modal dan larangan insider trading, sekaligus mengedukasi rujukan keterbukaan informasi resmi bursa. Poin 4 (D): Berhasil melindungi informasi rahasia, namun kurang tegas menjelaskan batasan kepatuhan emiten. Poin 3 (A): Memberi isyarat arah kinerja tetap termasuk praktik tipping informasi material yang dilarang. Poin 2 (E): Membagikan draf laporan keuangan sebelum publikasi melanggar kerahasiaan material berat. Poin 1 (B): Mengarahkan transaksi lewat rekening pihak lain merupakan fasilitasi insider trading ilegal.",
  },
  {
    id: "bumn26_akhlak_19",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Penggunaan Aset Operasional Perusahaan)",
    question:
      "Kendaraan operasional cabang yang berada di bawah tanggung jawab Anda sedang tidak dipakai pada akhir pekan. Seorang rekan meminjamnya untuk mengangkut barang pindahan rumah keluarganya ke luar kota. Tindakan paling mencerminkan nilai Amanah adalah:",
    options: [
      { id: "a", text: "Mengizinkan pemakaian akhir pekan dengan syarat biaya bensin, tol, dan cuci kendaraan ditanggung pribadi rekan." },
      { id: "b", text: "Menyetujui peminjaman kendaraan lalu mencatat perjalanan luar kota tersebut sebagai survei rute pada buku log." },
      { id: "c", text: "Menyerahkan kunci kendaraan secara informal pada hari Minggu agar jadwal operasional rutin hari kerja tidak terganggu." },
      { id: "d", text: "Menolak peminjaman aset dinas santun sesuai tata kelola aset, lalu membantu mencarikan jasa angkutan luar." },
      { id: "e", text: "Mengarahkan rekan meminta izin langsung kepada kepala cabang meskipun Anda tahu aturan melarang pemakaian pribadi." },
    ],
    correct: "d",
    scores: { a: 3, b: 1, c: 2, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menjaga integritas pengelolaan aset negara/BUMN agar khusus untuk kepentingan dinas, sekaligus menjaga keharmonisan relasi lewat penolakan santun dan rekomendasi alternatif sah. Poin 4 (E): Tidak langsung melanggar aturan aset, namun melempar keputusan kepada pimpinan atas larangan yang sudah jelas. Poin 3 (A): Menanggung biaya operasional pribadi tetap menyalahi ketentuan pemakaian aset dinas dan pertanggungan asuransi. Poin 2 (C): Pemakaian informal di luar catatan resmi tetap merupakan penyalahgunaan aset. Poin 1 (B): Merekayasa catatan perjalanan dinas adalah pemalsuan administrasi berat.",
  },
  {
    id: "bumn26_akhlak_20",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Penolakan Mark-Up Biaya Perjalanan Dinas)",
    question:
      "Setelah dinas luar kota bersama tim proyek BUMN, staf penginapan menawarkan mencetak kuitansi hotel dengan nominal 25% lebih tinggi dari harga sebenarnya agar bisa diklaim penuh sesuai pagu maksimal perusahaan. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menyetujui pencetakan kuitansi sesuai batas pagu lalu menyisihkan selisihnya untuk kas konsumsi bersama tim." },
      { id: "b", text: "Menerima kuitansi penyesuaian pagu tersebut karena nilainya masih berada di bawah alokasi perjalanan dinas." },
      { id: "c", text: "Menyerahkan pengisian dan tanda tangan lembar pertanggungjawaban perjalanan dinas kepada administrasi tim." },
      { id: "d", text: "Meminta kuitansi nominal aktual khusus untuk kamar pribadi Anda, lalu menyerahkan pilihan kamar lain ke rekan." },
      { id: "e", text: "Menolak penggelembungan kuitansi, meminta bukti bayar aktual, dan memastikan laporan pertanggungjawaban seluruh tim bersih." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menegakkan prinsip at-cost dan integritas keuangan perusahaan secara menyeluruh, baik bagi diri sendiri maupun pertanggungjawaban tim proyek. Poin 4 (D): Menjaga kejujuran klaim secara pribadi, tetapi belum mendorong kepatuhan kolektif di dalam tim. Poin 3 (C): Melimpahkan penandatanganan dokumen untuk menghindari keterlibatan langsung tidak menghentikan penyimpangan. Poin 2 (A): Menggunakan selisih penggelembungan untuk kas tim tetap termasuk manipulasi bukti transaksi. Poin 1 (B): Menggelembungkan kuitansi meskipun masih di bawah pagu maksimal adalah pelanggaran fraud keuangan.",
  },
  {
    id: "bumn26_akhlak_21",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Transparansi Penyaluran Dana TJSL / CSR)",
    question:
      "Anda ditugaskan memverifikasi proposal bantuan program Tanggung Jawab Sosial dan Lingkungan (TJSL) BUMN untuk pengembangan sarana air bersih desa. Salah satu pengusul yang ternyata kenalan lama Anda mengajukan anggaran alat yang harganya jauh di atas harga pasar. Langkah paling tepat adalah:",
    options: [
      { id: "a", text: "Memverifikasi harga pasar objektif, meminta revisi RAB wajar, serta mendeklarasikan kenalan ke komite seleksi." },
      { id: "b", text: "Menyetujui alokasi proposal lebih dulu agar jadwal penyaluran desa terjaga, lalu menegosiasikan pengembalian selisih." },
      { id: "c", text: "Meloloskan anggaran proposal sesuai pengajuan awal dengan mempertimbangkan besarnya manfaat air bersih bagi warga." },
      { id: "d", text: "Meminta pengusul menurunkan rincian anggaran sesuai harga pasar lalu melanjutkan verifikasi teknis mandiri di meja Anda." },
      { id: "e", text: "Langsung menggugurkan proposal di tahap awal demi menghindari kesan keberpihakan, tanpa sesi klarifikasi teknis." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Menjaga akuntabilitas dana TJSL melalui verifikasi harga wajar secara objektif sekaligus mendeklarasikan potensi benturan kepentingan kepada komite agar independensi penilaian terjamin. Poin 4 (D): Sudah mengoreksi kewajaran RAB, tetapi tidak mendeklarasikan hubungan perkenalan ke komite seleksi. Poin 3 (E): Niat menjaga objektivitas baik, namun menggugurkan tanpa klarifikasi teknis kurang adil terhadap warga penerima manfaat. Poin 2 (B): Negosiasi informal pasca-persetujuan merusak jejak audit tata kelola. Poin 1 (C): Meloloskan anggaran tidak wajar mencederai akuntabilitas dana sosial BUMN.",
  },
  {
    id: "bumn26_akhlak_22",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Kejujuran Mengakui Kesalahan Hitung Distribusi)",
    question:
      "Anda menyadari baru saja salah memasukkan angka alokasi pengiriman stok ke dua cabang ritel BUMN sehingga satu cabang kelebihan pasokan dan cabang lain berisiko kehabisan barang besok pagi. Tindakan paling mencerminkan nilai Amanah adalah:",
    options: [
      { id: "a", text: "Memantau laporan penerimaan stok cabang besok pagi dulu sebelum mengajukan penyesuaian rute siklus berikutnya." },
      { id: "b", text: "Mengakui kekeliruan ke koordinator logistik, mengatur penyesuaian dua cabang, dan menambah verifikasi silang." },
      { id: "c", text: "Menyampaikan catatan evaluasi bahwa jeda sistem ERP memicu ketidaktepatan angka alokasi agar penilaian tetap adil." },
      { id: "d", text: "Segera memutakhirkan data alokasi pada lembar kerja internal unit guna memastikan catatan persediaan bulan sinkron." },
      { id: "e", text: "Menghubungi langsung pengemudi armada pengiriman mengalihkan sebagian muatan antar-cabang agar stok tetap aman." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 1, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Mengakui kekeliruan secara jujur lewat jalur resmi koordinator logistik, memitigasi dampak stok pada kedua cabang, dan memperkuat kontrol pengecekan silang. Poin 4 (E): Berupaya cepat memperbaiki distribusi fisik, tetapi melewati otorisasi resmi koordinator logistik berisiko mengacaukan surat jalan. Poin 3 (D): Memperbarui lembar kerja internal tanpa menghentikan kesalahan muat fisik tidak menyelamatkan cabang yang kekurangan stok. Poin 2 (A): Menunggu keluhan cabang memperbesar risiko kekosongan barang. Poin 1 (C): Mengalihkan tanggung jawab kekeliruan pribadi kepada sistem melanggar nilai Amanah.",
  },
  {
    id: "bumn26_akhlak_23",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Pelindungan Data Pribadi Pelanggan BUMN)",
    question:
      "Seorang kenalan dari perusahaan asuransi swasta meminta daftar nomor telepon dan alamat email pelanggan ritel di cabang BUMN Anda untuk penawaran produk, dengan imbalan komisi per prospek yang berhasil. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Membagikan terbatas kontak pelanggan non-aktif setahun terakhir yang tidak lagi berdampak pada transaksi utama." },
      { id: "b", text: "Memberikan sebagian daftar kontak terseleksi dengan syarat kenalan tidak menyebut sumber institusi ke pelanggan." },
      { id: "c", text: "Menolak tegas permintaan data demi kepatuhan UU PDP serta melaporkannya kepada unit kepatuhan keamanan data." },
      { id: "d", text: "Menyampaikan penolakan sopan namun tegas kepada kenalan tersebut lalu mengakhiri pembicaraan secara personal." },
      { id: "e", text: "Mengarahkan kenalan tersebut mengajukan proposal pemasaran silang langsung ke bagian komersial dengan skema serupa." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Melindungi data pribadi pelanggan secara konsisten sesuai UU PDP dan kode etik perusahaan, sekaligus melaporkannya ke unit kepatuhan guna mencegah upaya serupa menyasar pegawai lain. Poin 4 (D): Menolak secara tegas sudah benar, namun tanpa eskalasi internal celah sosial-rekayasa tetap mengintai cabang. Poin 3 (E): Mengarahkan proposal skema komisi pribadi ke bagian lain tetap menyalahi prinsip persetujuan subjek data. Poin 2 (A) & Poin 1 (B): Menyerahkan data pelanggan aktif maupun non-aktif tanpa persetujuan sah merupakan pelanggaran hukum berat.",
  },
  {
    id: "bumn26_akhlak_24",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Konsistensi Janji & SLA Layanan)",
    question:
      "Anda berjanji kepada klien korporasi akan mengirim proposal revisi tarif paling lambat pukul 15.00 WIB. Pada pukul 13.00 WIB, tim legal mengabarkan ada satu klausul yang masih butuh waktu verifikasi hingga pukul 17.00 WIB. Tindakan paling berintegritas adalah:",
    options: [
      { id: "a", text: "Menunggu verifikasi legal tuntas pukul 17.00 WIB lalu mengirim dokumen lengkap agar komunikasi klien ringkas." },
      { id: "b", text: "Mengirim draf proposal pukul 15.00 WIB dengan catatan revisi sementara agar janji ketepatan jam pengiriman terpenuhi." },
      { id: "c", text: "Meminta staf administrasi mengirim pemberitahuan singkat bahwa proposal masih dalam proses peninjauan internal." },
      { id: "d", text: "Menghubungi klien sebelum 15.00 WIB dengan kabar jujur soal klausul legal, memberi jadwal 17.00 WIB, dan menepatinya." },
      { id: "e", text: "Menginformasikan lebih awal ke klien bahwa pengiriman mundur ke pukul 17.00 WIB karena antrean verifikasi tim legal padat." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menjaga kepercayaan klien secara proaktif sebelum tenggat dengan komunikasi transparan, kepastian estimasi waktu baru, kepatuhan legal, dan penepatan komitmen pukul 17.00 WIB. Poin 4 (E): Memberi kabar awal dan estimasi jelas, namun menimpakan keterlambatan pada tim legal di depan klien kurang mencerminkan profesionalisme satu perusahaan. Poin 3 (C): Memberi kabar namun tanpa kepastian jam pengiriman menyulitkan agenda klien. Poin 2 (A): Membiarkan klien menunggu melewati pukul 15.00 WIB tanpa pemberitahuan merusak kepercayaan. Poin 1 (B): Mengirim draf belum sah secara legal berisiko hukum.",
  },
  {
    id: "bumn26_akhlak_25",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Penolakan Gratifikasi Hari Raya dari Mitra)",
    question:
      "Menjelang hari raya, rekanan penyedia jasa pemeliharaan gedung BUMN mengirimkan bingkisan gadget bernilai jutaan rupiah ke alamat rumah Anda dengan kartu ucapan terima kasih atas kerja sama proyek tahun ini. Langkah paling tepat adalah:",
    options: [
      { id: "a", text: "Menerima bingkisan sebagai silaturahmi hari raya mengingat pengirimannya ke rumah di luar jam kerja kantor." },
      { id: "b", text: "Meminta rekanan mengganti gadget tersebut dengan bingkisan pangan sederhana yang nilainya terasa lebih wajar." },
      { id: "c", text: "Menyalurkan langsung gadget tersebut sebagai apresiasi petugas keamanan gedung agar tidak dipakai sendiri." },
      { id: "d", text: "Mengembalikan bingkisan secara santun ke rekanan disertai terima kasih, lalu menutup urusan secara personal." },
      { id: "e", text: "Mengembalikan bingkisan secara santun sesuai kebijakan anti-gratifikasi serta melaporkannya melalui UPG perusahaan." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menjalankan kebijakan anti-gratifikasi BUMN dan pedoman KPK secara lengkap melalui pengembalian santun dan pelaporan terdokumentasi di Unit Pengendalian Gratifikasi (UPG). Poin 4 (D): Menolak dan mengembalikan sudah sesuai etika pribadi, namun belum melengkapi transparansi pencatatan pada UPG perusahaan. Poin 3 (C): Memindahtangankan bingkisan tanpa prosedur UPG tetap tercatat sebagai penerimaan gratifikasi. Poin 2 (B): Meminta penggantian jenis hadiah tetap melanggar prinsip penolakan gratifikasi dari rekanan. Poin 1 (A): Menerima hadiah bernilai tinggi dari mitra melanggar kode etik meski dikirim ke rumah.",
  },
  {
    id: "bumn26_akhlak_26",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Keterbukaan Saat Audit Internal SPI)",
    question:
      "Satuan Pengawas Intern (SPI) sedang mengaudit proses persetujuan pembelian suku cadang di unit Anda. Anda menemukan dua dokumen pendukung transaksi bulan lalu ternyata belum ditandatangani lengkap oleh pejabat berwenang. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menyajikan berkas apa adanya ke auditor SPI, menjelaskan kronologinya, dan menjalankan rekomendasi kontrol." },
      { id: "b", text: "Memisahkan sementara dua map transaksi tersebut dari sampel audit hingga seluruh tanda tangan persetujuan lengkap." },
      { id: "c", text: "Meminta pejabat terkait membubuhkan tanda tangan memakai tanggal transaksi bulan lalu agar arsip terlihat tertib." },
      { id: "d", text: "Menyerahkan seluruh map transaksi sesuai urutan tanggal lalu menunggu klarifikasi jika kekurangan tersebut terdeteksi." },
      { id: "e", text: "Menyiapkan nota kronologi kelalaian administrasi sejak awal untuk langsung diserahkan begitu auditor menanyakannya." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 3, e: 4 },
    discussion:
      "Poin 5 (A): Menunjukkan transparansi penuh dan sikap kooperatif terhadap audit SPI guna memperkuat pengendalian internal GCG tanpa merekayasa dokumen. Poin 4 (E): Jujur menyiapkan penjelasan saat ditanyakan, namun kurang proaktif mengungkap temuan sejak penyerahan awal. Poin 3 (D): Tidak memanipulasi berkas, tetapi bersikap pasif atas kelemahan kontrol yang sudah diketahui. Poin 2 (C): Membubuhkan tanggal mundur (backdating) merupakan pemalsuan bukti audit. Poin 1 (B): Menyembunyikan berkas dari lingkup audit merupakan pelanggaran berat integritas.",
  },
  {
    id: "bumn26_akhlak_27",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Akurasi Laporan Kinerja KPI Cabang)",
    question:
      "Pada akhir kuartal, capaian transaksi digital cabang Anda berada di angka 98,5% dari target 100%. Seorang rekan mengusulkan agar seluruh pegawai membuka akun transaksi fiktif masing-masing selama satu hari supaya target tercapai 100%. Respons paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mendukung inisiatif aktivasi internal pegawai agar target kolektif cabang dan hak insentif seluruh tim tetap aman." },
      { id: "b", text: "Menolak transaksi semu, melaporkan capaian riil 98,5%, dan mengejar sisa 1,5% lewat aktivasi nasabah nyata." },
      { id: "c", text: "Memilih tidak ikut membuka akun sementara secara pribadi, namun menyerahkan keputusan masing-masing ke rekan tim." },
      { id: "d", text: "Menolak tegas usulan transaksi semu lalu menutup laporan kuartal pada 98,5% sambil menyiapkan evaluasi kuartal depan." },
      { id: "e", text: "Mengajak anggota keluarga membuka akun transaksi nyata sementara agar secara administratif tercatat sebagai eksternal." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (B): Menolak manipulasi angka kinerja (window dressing), menjaga akurasi pelaporan KPI, dan tetap berorientasi hasil melalui upaya akuisisi nasabah nyata di sisa hari kerja. Poin 4 (D): Menjaga integritas pelaporan secara penuh, tetapi belum memaksimalkan ikhtiar bisnis yang sah sebelum penutupan kuartal. Poin 3 (C): Bersih secara pribadi namun membiarkan potensi penyimpangan berlangsung di dalam unit. Poin 2 (E): Mendorong transaksi sementara lewat keluarga tetap mendistorsi data bisnis nyata. Poin 1 (A): Rekayasa transaksi internal merusak validitas KPI dan keandalan data strategis perusahaan.",
  },
  {
    id: "bumn26_akhlak_28",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Integritas Pengadaan Digital / e-Procurement)",
    question:
      "Sebagai anggota tim penyusun spesifikasi teknis tender perangkat lunak di BUMN, seorang perwakilan vendor meminta Anda menambahkan satu persyaratan merek fitur unik yang hanya dimiliki produk mereka agar pesaing gugur di tahap administrasi. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mempertimbangkan pencantuman fitur merek tersebut karena produk vendor telah terbukti stabil di proyek sebelumnya." },
      { id: "b", text: "Merumuskan spesifikasi teknis dengan deskripsi arsitektur yang mengarah pada fitur unik vendor agar mutu terjamin." },
      { id: "c", text: "Menolak permintaan vendor dan menyusun spesifikasi berbasis fungsi serta standar terbuka agar tender adil." },
      { id: "d", text: "Menyampaikan penolakan sopan kepada perwakilan vendor lalu melanjutkan rapat penyusunan dokumen sesuai draf awal." },
      { id: "e", text: "Mencatat usulan fitur dari vendor tersebut sebagai bahan bahasan di rapat panitia agar keputusan diambil kolektif." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menjaga keadilan dan transparansi e-procurement (prinsip GCG) melalui spesifikasi berbasis kebutuhan fungsional dan standar terbuka agar persaingan sehat memberi nilai optimal bagi BUMN. Poin 4 (D): Menolak permintaan vendor sudah tepat, namun belum aktif memastikan draf spesifikasi telah bersih dari penguncian merek. Poin 3 (E): Membawa usulan penguncian fitur dari peserta tender ke rapat panitia tidak sesuai etika pengadaan. Poin 2 (A) & Poin 1 (B): Mengarahkan spesifikasi kepada satu merek melanggar prinsip persaingan sehat dan berisiko persekongkolan tender.",
  },
  {
    id: "bumn26_akhlak_29",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Disiplin Jam Kerja & Akuntabilitas Kerja Hibrida)",
    question:
      "Perusahaan menerapkan jadwal kerja hibrida dua hari dari rumah (WFH). Anda menyelesaikan tugas rutin lebih cepat pukul 13.00 WIB sementara jam kerja resmi hingga 17.00 WIB. Sikap paling bertanggung jawab mencerminkan nilai Amanah adalah:",
    options: [
      { id: "a", text: "Memanfaatkan sore hari untuk mengurus keperluan keluarga di luar rumah setelah seluruh target harian utama rampung." },
      { id: "b", text: "Menggunakan aplikasi otomatisasi layar agar status kehadiran daring tetap aktif sembari beristirahat hingga sore." },
      { id: "c", text: "Tetap siaga memantau pesan dan surel kantor di meja kerja hingga pulang tanpa mengambil tugas tambahan di luar daftar." },
      { id: "d", text: "Menggunakan sisa jam kerja meninjau mutu hasil, mencicil backlog prioritas, atau membantu rekan tetap responsif." },
      { id: "e", text: "Melaporkan penyelesaian target harian secara terbuka ke atasan pukul 13.00 WIB lalu meminta izin beristirahat sore." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menjaga amanah jam kerja hibrida secara mandiri dan produktif dengan meningkatkan mutu pekerjaan, mencicil prioritas berikutnya, serta membantu rekan unit yang bebannya masih padat. Poin 4 (E): Bersikap jujur dan transparan melapor ke atasan, namun belum mengoptimalkan sisa jam kerja untuk kontribusi produktif. Poin 3 (C): Menjaga ketersediaan komunikasi baik, tetapi pasif memanfaatkan waktu luang. Poin 2 (A): Meninggalkan kesiagaan pada jam kerja resmi tanpa izin mengurangi akuntabilitas WFH. Poin 1 (B): Memalsukan status keaktifan daring merupakan pelanggaran integritas kerja.",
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
      { id: "a", text: "Menjadwalkan restart server otomatis setiap menjelang tanggal gajian sebagai langkah praktis menjaga respons awal." },
      { id: "b", text: "Mengirim nota komplain ke penyedia jaringan eksternal dengan asumsi lonjakan trafik berasal dari koneksi luar." },
      { id: "c", text: "Memantau apakah keluhan pelanggan pada siklus bulan depan kembali naik sebelum membentuk gugus tugas perbaikan." },
      { id: "d", text: "Melakukan restart segera agar layanan kembali lancar, lalu mencatatnya sebagai prosedur mitigasi baku bulanan." },
      { id: "e", text: "Memulihkan layanan cepat lalu memimpin root-cause analysis pada log database dan kapasitas server untuk perbaikan permanen." },
    ],
    correct: "e",
    scores: { a: 3, b: 1, c: 2, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menunjukkan standar kerja Kompeten melalui pemulihan cepat sekaligus analisis akar masalah (root-cause analysis) pada database dan kapasitas server untuk perbaikan permanen. Poin 4 (D): Tanggap memulihkan layanan sementara dan mendokumentasikannya, namun belum menuntaskan penyebab teknis berulang. Poin 3 (A): Otomatisasi restart hanya meredakan gejala sementara tanpa memperkuat arsitektur. Poin 2 (C): Menunggu lonjakan keluhan bulan berikutnya terlalu reaktif. Poin 1 (B): Menyalahkan pihak eksternal tanpa pemeriksaan log internal tidak berbasis bukti teknis.",
  },
  {
    id: "bumn26_akhlak_31",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Standar Pengujian Kualitas Sebelum Go-Live)",
    question:
      "Tim Anda dijadwalkan meluncurkan fitur pembayaran baru di aplikasi BUMN besok pagi, tetapi pengujian keamanan terakhir masih menemukan satu celah validasi nominal pada skenario tertentu. Sikap paling mencerminkan nilai Kompeten adalah:",
    options: [
      { id: "a", text: "Melaporkan celah ke manajer proyek, menunda rilis hingga patch teruji penuh, dan menjaga zero-defect finansial." },
      { id: "b", text: "Tetap meluncurkan fitur sesuai target tanggal agar jadwal terjaga, lalu menjadwalkan patch di pembaruan berikut." },
      { id: "c", text: "Mengklasifikasikan skenario uji sebagai kasus ekstrem di luar cakupan rilis tahap pertama agar status QA lulus." },
      { id: "d", text: "Mengirim ringkasan temuan uji celah lewat surel kepada manajer proyek pada akhir hari untuk keputusan esok pagi." },
      { id: "e", text: "Melanjutkan peluncuran tepat waktu disertai pemberitahuan batasan skenario transaksi pada catatan rilis pengguna." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Memegang standar mutu dan keamanan transaksi nasabah secara profesional dengan eskalasi berbasis data uji QA, penundaan rilis fitur bermasalah, dan verifikasi patch menyeluruh. Poin 4 (D): Jujur melaporkan temuan celah kepada pimpinan, namun belum menyertakan rekomendasi penundaan serta rencana mitigasi teknis. Poin 3 (E): Pemberitahuan pada catatan rilis tidak menghilangkan risiko kerugian transaksi finansial. Poin 2 (B): Memaksakan peluncuran dengan celah keamanan aktif membahayakan dana nasabah. Poin 1 (C): Mengeluarkan skenario uji penting demi status lulus memanipulasi hasil QA.",
  },
  {
    id: "bumn26_akhlak_32",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Sertifikasi & Pembaruan Kompetensi Profesi)",
    question:
      "Regulasi baru mewajibkan analis risiko di sektor jasa keuangan BUMN menguasai standar perhitungan risiko iklim (ESG risk) dalam dua tahun ke depan, sementara materi tersebut belum pernah Anda pelajari. Langkah proaktif paling tepat adalah:",
    options: [
      { id: "a", text: "Menunggu jadwal resmi berlakunya regulasi tersebut sebelum mengajukan anggaran pelatihan agar materi paling baru." },
      { id: "b", text: "Mempelajari kerangka ESG risk dini, mengusulkan sertifikasi pengembangan, dan membagikan ringkasannya ke tim." },
      { id: "c", text: "Membagi peran analisis dengan mempercayakan pemodelan ESG ke analis baru sambil fokus pada risiko kredit lama." },
      { id: "d", text: "Mempelajari kerangka perhitungan ESG risk secara mandiri dari publikasi regulator agar kesiapan pribadi Anda terjaga." },
      { id: "e", text: "Menempatkan kajian ESG risk di prioritas akhir karena dinilai lebih dominan sebagai format laporan keberlanjutan." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 2, d: 4, e: 1 },
    discussion:
      "Poin 5 (B): Memenuhi seluruh dimensi Kompeten dengan proaktif belajar jauh sebelum tenggat regulasi, merancang sertifikasi terstruktur, dan membagikan ilmu guna menaikkan kapabilitas tim. Poin 4 (D): Memiliki inisiatif belajar mandiri yang kuat, namun belum memperluas manfaatnya kepada rekan satu unit. Poin 3 (A): Menunggu hingga tenggat berlaku membuat waktu penguasaan dan praktik terlalu sempit. Poin 2 (C): Menghindari pembaruan keahlian membatasi daya saing profesional jangka panjang. Poin 1 (E): Meremehkan standar risiko baru berisiko menimbulkan ketidakpatuhan lembaga keuangan.",
  },
  {
    id: "bumn26_akhlak_33",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Dokumentasi SOP & Transfer Pengetahuan)",
    question:
      "Anda satu-satunya staf di divisi yang menguasai skrip otomatisasi rekonsiliasi data harian yang menghemat 4 jam kerja per hari. Bulan depan Anda akan mengambil cuti panjang dua minggu. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menyiapkan templat lembar kerja manual cadangan agar tim tetap dapat merekonsiliasi data akurat selama cuti Anda." },
      { id: "b", text: "Menyediakan kontak aktif selama masa cuti agar rekan dapat menghubungi sewaktu-waktu jika skrip mengalami kendala." },
      { id: "c", text: "Menyusun SOP langkah demi langkah, melatih dua rekan cadangan lewat praktik langsung, dan memastikan mereka mandiri." },
      { id: "d", text: "Mengunggah berkas skrip beserta catatan komentar teknis ke folder bersama divisi menjelang cuti agar rekan belajar sendiri." },
      { id: "e", text: "Menjaga pengaturan inti skrip pada akses terbatas Anda untuk menghindari risiko perubahan kode yang tidak disengaja." },
    ],
    correct: "c",
    scores: { a: 2, b: 3, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Mewujudkan panduan Kompeten (membantu orang lain belajar) dan menjamin business continuity lewat SOP tertulis serta praktik langsung bersama dua rekan cadangan sebelum cuti. Poin 4 (D): Sudah berbagi berkas dan catatan teknis, namun tanpa sesi praktik langsung risiko kendala operasional saat cuti masih tinggi. Poin 3 (B): Siap membantu dari jarak jauh tetapi tidak membangun kemandirian tim. Poin 2 (A): Kembali ke proses manual mengurangi efisiensi kerja 4 jam per hari. Poin 1 (E): Membatasi akses pengetahuan menciptakan ketergantungan tunggal yang merugikan organisasi.",
  },
  {
    id: "bumn26_akhlak_34",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Ketajaman Analisis Kelayakan Bisnis)",
    question:
      "Atasan meminta Anda meninjau proposal ekspansi gudang distribusi baru dengan waktu dua hari. Anda melihat proyeksi pendapatan dalam proposal terlalu optimistis karena belum memperhitungkan tren kenaikan biaya logistik regional. Sikap paling kompeten adalah:",
    options: [
      { id: "a", text: "Menyetujui kelayakan proposal sesuai proyeksi konsultan eksternal karena metodologinya menjadi acuan umum industri." },
      { id: "b", text: "Merekomendasikan penolakan proposal langsung berdasarkan tingginya risiko biaya logistik agar rapat cepat tuntas." },
      { id: "c", text: "Menambahkan catatan tinjauan kualitatif mengenai kenaikan biaya logistik regional pada ringkasan sebelum diserahkan." },
      { id: "d", text: "Menyusun analisis sensitivitas berbasis data biaya logistik aktual dan memaparkan rekomendasi mitigasi objektif ke atasan." },
      { id: "e", text: "Menyampaikan kekhawatiran atas asumsi pendapatan secara lisan saat diskusi singkat dengan atasan sebelum rapat." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 4, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Menampilkan ketajaman analisis profesional melalui uji sensitivitas berbasis data biaya logistik aktual (skenario konservatif hingga optimistis) beserta rekomendasi mitigasi objektif. Poin 4 (C): Menangkap kelemahan asumsi secara tertulis, tetapi belum menyajikan simulasi dampak finansial yang terukur. Poin 3 (E): Masukan lisan informal kurang kuat sebagai dasar dokumentasi keputusan investasi. Poin 2 (B): Menolak tanpa data tandingan tidak memberi alternatif keputusan bagi pimpinan. Poin 1 (A): Menyetujui tanpa verifikasi asumsi berisiko menimbulkan salah alokasi modal BUMN.",
  },
  {
    id: "bumn26_akhlak_35",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Evaluasi Post-Mortem Proyek Gagal)",
    question:
      "Kampanye peluncuran layanan digital cabang yang Anda pimpin hanya mencapai 55% dari target akuisisi pengguna baru. Langkah paling mencerminkan pola pikir Kompeten adalah:",
    options: [
      { id: "a", text: "Menutup buku kampanye periode ini lebih cepat agar seluruh energi dan anggaran tim beralih ke program berikut." },
      { id: "b", text: "Menyusun catatan evaluasi yang menyoroti ketidaksesuaian materi promosi pusat sebagai faktor utama rendahnya hasil." },
      { id: "c", text: "Menyajikan laporan hasil kampanye yang menonjolkan kenaikan kesadaran merek serta respon positif segmen tertentu." },
      { id: "d", text: "Menganalisis catatan kekurangan eksekusi kampanye secara pribadi sebagai bahan perbaikan strategi proyek di masa depan." },
      { id: "e", text: "Memimpin post-mortem berbasis data konversi bersama tim, mendokumentasikan pelajaran kunci, dan merancang perbaikan." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Mengubah capaian 55% menjadi pembelajaran kolektif berbasis data corong konversi (post-mortem) sehingga kapabilitas tim dan strategi gelombang berikutnya meningkat terukur. Poin 4 (D): Reflektif dan mau belajar secara pribadi, tetapi belum membagikan pelajaran kunci untuk menaikkan kompetensi seluruh tim. Poin 3 (C): Menekankan capaian parsial tanpa membedah kesenjangan target mengaburkan evaluasi objektif. Poin 2 (A): Beralih tanpa evaluasi berisiko mengulangi kekeliruan yang sama. Poin 1 (B): Menyalahkan unit lain menghambat budaya akuntabilitas dan perbaikan mutu.",
  },
  {
    id: "bumn26_akhlak_36",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Pembimbingan Peserta Magang Magenta BUMN)",
    question:
      "Anda ditunjuk menjadi mentor bagi dua mahasiswa peserta program Magang Generasi Bertalenta (Magenta) BUMN selama tiga bulan. Kesibukan operasional harian Anda sedang cukup tinggi. Pendekatan mentoring paling tepat adalah:",
    options: [
      { id: "a", text: "Merancang proyek mini terukur bagi unit, menjadwalkan review teknis mingguan 20 menit, dan memberi sesi presentasi." },
      { id: "b", text: "Menugaskan peserta membantu pengarsipan berkas rutin serta dukungan rapat agar ritme pekerjaan inti Anda lancar." },
      { id: "c", text: "Menyediakan akses penuh ke seluruh buku pedoman unit agar peserta mempelajari alur bisnis secara mandiri di kantor." },
      { id: "d", text: "Melibatkan peserta dalam beberapa tugas operasional harian sesuai kebutuhan mendadak saat jadwal Anda memungkinkan." },
      { id: "e", text: "Mendelegasikan pendampingan harian peserta magang kepada staf administrasi senior agar mereka tetap mendapat arahan." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Mengelola keterbatasan waktu secara efektif lewat proyek mini berdampak nyata, review mingguan singkat namun konsisten, dan ruang presentasi yang mengasah kompetensi talenta muda. Poin 4 (D): Memberikan paparan kerja operasional nyata, tetapi kurang terstruktur dalam target belajar dan umpan balik berkala. Poin 3 (E): Mendelegasikan pembinaan penuh kepada staf lain mengurangi peran inti mentor yang ditunjuk. Poin 2 (B) & Poin 1 (C): Tugas klerikal semata atau membaca pedoman sendiri tidak memenuhi tujuan transfer kompetensi program Magenta.",
  },
  {
    id: "bumn26_akhlak_37",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Benchmarking Praktik Terbaik Industri)",
    question:
      "Waktu tunggu bongkar muat di terminal logistik BUMN tempat Anda bekerja 20% lebih lama dibanding standar rata-rata pelabuhan regional terbaik. Sebagai analis operasional, langkah paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menyampaikan catatan bahwa perbandingan lintas negara kurang sebanding karena kondisi infrastruktur lokal berbeda." },
      { id: "b", text: "Memetakan tahapan bongkar muat lokal, mempelajari praktik terbaik regional, lalu mengusulkan perbaikan prioritas." },
      { id: "c", text: "Mengusulkan penambahan jam lembur operator lapangan selama masa sibuk agar volume bongkar muat mengejar standar." },
      { id: "d", text: "Mengadopsi secara menyeluruh dokumen SOP terminal pelabuhan regional terbaik agar standar kerja unit langsung sejajar." },
      { id: "e", text: "Mencantumkan angka selisih waktu tunggu 20% secara transparan dalam laporan bulanan sebagai informasi manajemen." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (B): Menerapkan benchmarking secara cerdas dengan mendiagnosis titik hambat (bottleneck) lokal terlebih dahulu, lalu mengadaptasi praktik terbaik regional menjadi usulan perbaikan terukur. Poin 4 (D): Berinisiatif belajar dari standar terbaik dunia, namun menyalin SOP tanpa penyesuaian peralatan lokal berisiko gagal eksekusi. Poin 3 (C): Menambah lembur operator meningkatkan biaya dan kelelahan tanpa memperbaiki alur proses. Poin 2 (E): Sekadar mencatat selisih tanpa analisis usulan perbaikan kurang proaktif. Poin 1 (A): Menolak tolok ukur regional menutup ruang peningkatan daya saing.",
  },
  {
    id: "bumn26_akhlak_38",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Menjaga Mutu Produk di Atas Standar Minimal)",
    question:
      "Pada lini produksi BUMN farmasi, satu batch produk sebenarnya masih lolos batas toleransi minimal standar mutu, namun tren pengukuran menunjukkan penyimpangan kecil yang makin mendekati ambang batas. Tindakan paling kompeten adalah:",
    options: [
      { id: "a", text: "Melanjutkan jadwal produksi sesuai rencana awal mengingat seluruh parameter mutu batch masih memenuhi syarat resmi." },
      { id: "b", text: "Mengoptimalkan kecepatan lini produksi pada shift berjalan agar target volume pasokan kuartalan segera tercapai." },
      { id: "c", text: "Melaporkan tren penyimpangan, menjadwalkan kalibrasi bersama pemeliharaan, dan memperketat pemantauan mutu." },
      { id: "d", text: "Mendokumentasikan grafik tren penyimpangan secara rinci sebagai bahan tinjauan prioritas evaluasi kuartal mendatang." },
      { id: "e", text: "Langsung menghentikan operasional seluruh lini pabrik secara sepihak pada shift itu demi kehati-hatian pemeriksaan." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menjalankan pengendalian mutu preventif (statistical process control) melalui pelaporan dini, koordinasi kalibrasi bersama pemeliharaan dan QA, serta pemantauan ketat agar produk tetap pada standar optimal. Poin 4 (D): Teliti mendokumentasikan tren mutu, namun menunggu evaluasi kuartalan berisiko membuat batch berikutnya melewati ambang batas. Poin 3 (E): Peduli keselamatan mutu, tetapi penghentian total pabrik tanpa koordinasi kepala produksi dan QA menimbulkan gangguan pasokan tidak terukur. Poin 2 (A) & Poin 1 (B): Lalai merespons sinyal dini penurunan kualitas obat.",
  },
  {
    id: "bumn26_akhlak_39",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Penguasaan Alat Kerja Digital & ERP)",
    question:
      "Perusahaan baru saja meluncurkan modul pelaporan keuangan berbasis dashboard BI untuk menggantikan kompilasi manual 12 file spreadsheet tiap bulan. Sebagian rekan merasa lebih nyaman dengan cara lama. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mempertahankan kompilasi spreadsheet manual yang telah teruji akurasinya selama ini agar jadwal tutup buku aman." },
      { id: "b", text: "Menunggu surat edaran resmi penghentian format manual sebelum mulai mengalihkan pelaporan ke dashboard BI." },
      { id: "c", text: "Menugaskan staf yunior mengelola input dashboard BI sementara Anda menyusun laporan lewat templat spreadsheet." },
      { id: "d", text: "Menguasai fitur dashboard BI hingga mahir, memvalidasi kesesuaian angkanya terhadap laporan resmi, dan membimbing rekan." },
      { id: "e", text: "Mempelajari seluruh fitur dashboard BI secara tuntas guna meningkatkan ketepatan laporan rutin porsi Anda." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menguasai teknologi kerja baru sampai mahir, memastikan akurasi data melalui validasi silang, sekaligus membantu rekan satu unit bermigrasi lewat panduan ringkas. Poin 4 (E): Sudah antusias menguasai alat baru untuk meningkatkan performa diri, namun belum membantu rekan lain belajar sesuai panduan nilai Kompeten. Poin 3 (C): Mendelegasikan adopsi sistem baru menghambat pembaruan keahlian pribadi. Poin 2 (B) & Poin 1 (A): Menunda atau menolak perangkat modern menurunkan efisiensi organisasi.",
  },
  {
    id: "bumn26_akhlak_40",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Akurasi Presentasi Data di Depan Direksi)",
    question:
      "Tiga puluh menit sebelum rapat tinjauan bisnis bersama direksi, Anda menemukan satu grafik pertumbuhan cabang di salindia presentasi memakai satuan persentase yang salah hitung karena salah rentang sel. Tindakan paling tepat adalah:",
    options: [
      { id: "a", text: "Melanjutkan presentasi dengan salindia terpasang karena ringkasan narasi utama halaman eksekutif sudah benar." },
      { id: "b", text: "Menyembunyikan halaman grafik tersebut sesaat sebelum tampil supaya direksi tidak melihat tampilan hitung keliru." },
      { id: "c", text: "Tetap menayangkan salindia yang telah dibagikan sebelumnya lalu menyampaikan koreksi angka persentase secara lisan di rapat." },
      { id: "d", text: "Menyelesaikan presentasi sesuai jadwal lalu mengirim versi perbaikan grafik lewat surel resmi setelah rapat selesai." },
      { id: "e", text: "Segera memperbaiki rumus dan grafik, memverifikasi ulang data terkait, memperbarui salindia, dan mengabari pimpinan." },
    ],
    correct: "e",
    scores: { a: 1, b: 3, c: 4, d: 2, e: 5 },
    discussion:
      "Poin 5 (E): Menegakkan standar ketelitian kerja tertinggi dengan segera mengoreksi rumus dan grafik dalam 30 menit tersisa, memverifikasi data terkait, memperbarui berkas presentasi, dan melapor ke pimpinan rapat. Poin 4 (C): Jujur meralat secara lisan saat rapat, namun memperbarui salindia sebelum tampil jauh lebih profesional dan mencegah salah baca visual. Poin 3 (B): Menghapus halaman mendadak tanpa koordinasi mengganggu alur pemaparan pimpinan. Poin 2 (D) & Poin 1 (A): Membiarkan direksi mengambil keputusan di rapat berdasarkan grafik yang keliru.",
  },
  {
    id: "bumn26_akhlak_41",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Peningkatan Kemampuan Komunikasi Teknis)",
    question:
      "Anda seorang insinyur jaringan yang diminta menjelaskan penyebab gangguan dan rencana penguatan sistem kepada jajaran manajemen non-teknis. Pada rapat sebelumnya, peserta terlihat bingung karena penjelasan Anda terlalu penuh istilah teknis. Perbaikan paling tepat adalah:",
    options: [
      { id: "a", text: "Menyusun ringkasan bisnis berisi dampak, akar masalah, biaya, dan jadwal, disertai lampiran teknis rinci." },
      { id: "b", text: "Mengirim bahan bacaan dasar arsitektur jaringan beberapa hari sebelum rapat agar manajemen memahami terminologi." },
      { id: "c", text: "Menyederhanakan materi rapat menjadi pernyataan status umum dua paragraf agar diskusi berjalan singkat dan ringan." },
      { id: "d", text: "Mempertahankan kedalaman paparan istilah teknis utama disertai halaman glosarium khusus di akhir berkas rapat." },
      { id: "e", text: "Meminta bantuan perwakilan tim komunikasi korporat membawakan seluruh paparan sistem jaringan pada forum manajemen." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Kompetensi profesional mencakup kemampuan menerjemahkan kompleksitas teknis ke bahasa keputusan bisnis (dampak, akar masalah, biaya, jadwal) sambil tetap menyediakan lampiran teknis rinci. Poin 4 (D): Menjaga akurasi teknis dengan tambahan glosarium, tetapi alur utama tetap menyulitkan pengambil keputusan non-teknis. Poin 3 (E): Menyerahkan seluruh presentasi ke humas menghindari pengasahan komunikasi teknis Anda. Poin 2 (C): Terlalu dangkal untuk dasar keputusan anggaran. Poin 1 (B): Membebankan pemahaman jargon teknis kepada audiens eksekutif tidak efektif.",
  },
  {
    id: "bumn26_akhlak_42",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Menghadapi Umpan Balik Kinerja Konstruktif)",
    question:
      "Dalam evaluasi tengah tahun, manajer menilai kemampuan analisis teknis Anda sangat baik, tetapi ketepatan waktu penyelesaian laporan mingguan masih sering meleset satu hari. Respons paling mencerminkan nilai Kompeten adalah:",
    options: [
      { id: "a", text: "Menjelaskan bahwa kedalaman analisis membutuhkan ketelitian ekstra sehingga tenggat laporan idealnya dilonggarkan." },
      { id: "b", text: "Menerima masukan terbuka, memetakan hambat kerja, menarik data lebih awal, dan memantau konsistensi pekanan." },
      { id: "c", text: "Memangkas sebagian tahap verifikasi mendalam laporan mingguan agar dokumen selalu terkirim sebelum batas waktu." },
      { id: "d", text: "Menyambut masukan evaluasi secara profesional pada diskusi lalu berupaya bekerja lebih fokus sesuai rutinitas biasa." },
      { id: "e", text: "Berkomitmen menyisihkan jam lembur rutin setiap malam menjelang tenggat agar laporan mingguan tidak lagi terlambat." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 2, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Menerima umpan balik dengan pola pikir bertumbuh (growth mindset) dan menata ulang sistem alur kerja (penarikan data lebih awal dan pemantauan konsistensi) agar kualitas tinggi dan ketepatan waktu tercapai bersamaan. Poin 4 (E): Menunjukkan komitmen kuat memperbaiki ketepatan waktu, namun mengandalkan lembur rutin tidak sehat dan kurang efisien. Poin 3 (D): Sikap terbuka secara lisan belum disertai perubahan metode kerja nyata. Poin 2 (C): Mengorbankan akurasi analisis demi kecepatan menurunkan mutu kerja. Poin 1 (A): Defensif terhadap evaluasi kinerja.",
  },
  {
    id: "bumn26_akhlak_43",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Kesiapan Penanganan Lonjakan Layanan Musiman)",
    question:
      "Sebagai koordinator layanan pelanggan BUMN transportasi menjelang puncak arus mudik, Anda tahu volume transaksi dan keluhan akan naik tiga kali lipat. Persiapan paling mencerminkan nilai Kompeten adalah:",
    options: [
      { id: "a", text: "Menyiapkan daftar kontak petugas cadangan yang sewaktu-waktu dapat dipanggil jika antrean melampaui kapasitas." },
      { id: "b", text: "Memasang pengumuman imbauan di kanal resmi agar penumpang memaklumi potensi keterlambatan respons saat mudik." },
      { id: "c", text: "Menggelar simulasi beban puncak, menyiapkan panduan FAQ serta eskalasi, melatih staf tambahan, dan memantau SLA harian." },
      { id: "d", text: "Menambah alokasi jam shift petugas layanan berpengalaman sepanjang minggu mudik guna memperluas kapasitas loket." },
      { id: "e", text: "Menggunakan kembali susunan jadwal serta catatan penanganan arus mudik tiga tahun lalu yang terbukti berhasil." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menyiapkan keunggulan operasional layanan publik secara menyeluruh lewat simulasi beban puncak, panduan cepat (FAQ dan eskalasi), pelatihan petugas tambahan, serta pemantauan SLA harian. Poin 4 (D): Memperluas jam layanan staf berpengalaman membantu sementara, tetapi rentan memicu kelelahan dan tidak dilengkapi panduan eskalasi terstandar. Poin 3 (E): Acuan tiga tahun lalu belum tentu selaras dengan sistem dan volume penumpang terkini. Poin 2 (A): Menunggu antrean membludak terlalu reaktif. Poin 1 (B): Meminta publik memaklumi penurunan mutu tanpa persiapan nyata tidak profesional.",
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
      { id: "a", text: "Menyesuaikan gaya interaksi dengan kelompok rekan seusia agar suasana kerja harian nyaman dan bebas perbedaan." },
      { id: "b", text: "Menyarankan pegawai baru mengikuti sepenuhnya standar memo formal lama agar hierarki tata persuratan unit terjaga." },
      { id: "c", text: "Menghargai cara komunikasi masing-masing kelompok selama seluruh target operasional unit tetap selesai tepat waktu." },
      { id: "d", text: "Menjembatani kesepakatan komunikasi: chat cepat untuk koordinasi harian dan memo ringkas untuk keputusan penting." },
      { id: "e", text: "Mengusulkan pembagian sub-tim berdasar kesesuaian gaya komunikasi supaya kedua pihak jarang berinteraksi langsung." },
    ],
    correct: "d",
    scores: { a: 2, b: 3, c: 4, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Mewujudkan Harmonis lintas generasi dengan menjembatani kesepakatan hibrida yang memadukan kelincahan chat untuk koordinasi harian dan ketertiban memo ringkas bagi keputusan formal. Poin 4 (C): Menjaga suasana netral dan tidak memperkeruh keadaan, namun membiarkan kesenjangan komunikasi tetap berlangsung. Poin 3 (B): Menjaga tata persuratan formal, tetapi kurang inklusif terhadap efisiensi komunikasi baru. Poin 2 (A): Membentuk kelompok sebaya memperkuat sekat antar-generasi. Poin 1 (E): Memisahkan sub-tim merusak kohesi dan sinergi unit.",
  },
  {
    id: "bumn26_akhlak_45",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Toleransi Jadwal Ibadah pada Shift 24 Jam)",
    question:
      "Unit operasi Anda bekerja dengan sistem shift 24 jam. Seorang rekan dari agama berbeda memohon tukar shift pada hari raya besar keagamaannya agar bisa beribadah bersama keluarga, sementara jadwal Anda sebenarnya cukup fleksibel. Sikap paling mencerminkan nilai Harmonis adalah:",
    options: [
      { id: "a", text: "Mempertahankan jadwal shift cetak awal secara konsisten agar keadilan rotasi tidak memicu preseden perubahan rutin." },
      { id: "b", text: "Menyetujui pertukaran shift hari raya tersebut dengan mengusulkan kompensasi pribadi ganti agenda libur Anda." },
      { id: "c", text: "Menyepakati tukar jadwal jaga kekeluargaan antar-rekan demi kemudahan cepat tanpa merepotkan administrasi pengawas." },
      { id: "d", text: "Menyarankan rekan terlebih dahulu mencari pengganti dari sesama regu yang memiliki hari libur keagamaan serupa." },
      { id: "e", text: "Tulus bertukar jadwal melalui persetujuan resmi pengawas shift agar operasi aman dan rekan beribadah tenang." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 4, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Menunjukkan toleransi keberagaman dan sikap suka menolong secara tulus sekaligus tetap menjaga ketertiban administratif serta keselamatan operasi lewat persetujuan resmi pengawas shift. Poin 4 (C): Niat menolong dan toleransinya sangat baik, namun menukar jadwal tanpa pencatatan resmi pengawas berisiko administratif dan K3. Poin 3 (D) & Poin 2 (A): Kurang empati dalam mendukung harmoni keberagaman saat jadwal sebenarnya fleksibel. Poin 1 (B): Menjadikan momen ibadah rekan sebagai transaksi finansial pribadi mencederai nilai Harmonis.",
  },
  {
    id: "bumn26_akhlak_46",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Layanan Inklusif bagi Pelanggan Disabilitas & Lansia)",
    question:
      "Di gerai layanan BUMN yang sedang ramai, seorang pelanggan lanjut usia berkursi roda tampak kebingungan menggunakan mesin antrean layar sentuh yang posisinya agak tinggi. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menghampiri ramah, mengambil antrean prioritas, memandu ke kursi nyaman, lalu mengusulkan perbaikan akses mesin." },
      { id: "b", text: "Meminta pelanggan menunggu sebentar di pintu masuk hingga petugas keamanan selesai membantu pengunjung lain." },
      { id: "c", text: "Memberi panduan arah tombol layar sentuh dari meja layanan dengan suara lantang agar pelanggan menekan sendiri." },
      { id: "d", text: "Segera menghampiri membantu mengambil nomor antrean reguler pada layar sentuh lalu kembali melanjutkan tugas meja Anda." },
      { id: "e", text: "Menyarankan halus agar pada kunjungan berikutnya pelanggan hadir bersama pendamping keluarga demi kenyamanan." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 2, d: 4, e: 1 },
    discussion:
      "Poin 5 (A): Menghormati martabat pelanggan lansia dan penyandang disabilitas melalui bantuan hangat, pemberian hak antrean prioritas, serta usulan perbaikan aksesibilitas fisik jangka panjang. Poin 4 (D): Sigap membantu secara langsung, namun belum memberikan hak antrean prioritas dan belum mengusulkan perbaikan desain fasilitas. Poin 3 (B) & Poin 2 (C): Kurang tanggap dan kurang empatik terhadap kenyamanan pelanggan rentan. Poin 1 (E): Membatasi kemandirian akses layanan publik bagi pelanggan lansia atau berkursi roda bersifat diskriminatif.",
  },
  {
    id: "bumn26_akhlak_47",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Menyambut Rekan Mutasi dari Daerah Lain)",
    question:
      "Seorang pegawai baru hasil mutasi dari cabang luar pulau baru bergabung di tim Anda. Logat bicaranya cukup kental dan ia masih sering canggung saat istirahat makan siang bersama. Sikap paling mencerminkan nilai Harmonis adalah:",
    options: [
      { id: "a", text: "Menirukan beberapa ungkapan khas logat daerahnya secara ringan saat makan siang untuk mencairkan suasana tim." },
      { id: "b", text: "Menyambutnya hangat, mengajaknya makan siang, mengenalkannya ke lintas unit, dan membantunya memahami budaya kantor." },
      { id: "c", text: "Memberinya ruang adaptasi alami hingga ia merasa nyaman mengambil inisiatif bergabung dalam obrolan makan siang." },
      { id: "d", text: "Menjaga komunikasi yang santun dan formal sebatas koordinasi tugas kantor guna menghormati privasi rekan baru." },
      { id: "e", text: "Mendiskusikan perbedaan kebiasaan komunikasi rekan mutasi bersama rekan lama di luar ruangan guna penyesuaian." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (B): Aktif membangun iklim kerja inklusif dan rasa diterima bagi pegawai mutasi lintas daerah melalui sapaan hangat, pengenalan jejaring kerja, dan dukungan adaptasi lingkungan kantor. Poin 4 (D): Sopan secara profesional namun kurang menghadirkan kehangatan sosial untuk mengurangi kecanggungan awal. Poin 3 (C): Pasif menunggu rekan baru membuka diri lebih dulu. Poin 2 (E): Membicarakan perbedaan rekan di belakang rentan memicu eksklusi sosial. Poin 1 (A): Menirukan logat daerah meski berniat bercanda berisiko menyinggung latar belakang budaya rekan.",
  },
  {
    id: "bumn26_akhlak_48",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Membantu Rekan yang Kewalahan Tutup Buku)",
    question:
      "Pada malam penutupan buku akhir bulan, tugas rekonsiliasi Anda sudah selesai pukul 18.30 WIB, sementara rekan satu tim di sebelah Anda masih kewalahan mencocokkan ratusan transaksi karena dua staf pembantunya sedang sakit. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Berpamitan sopan sesuai jam kerja sambil mengingatkan rekan menjaga kesehatan serta keamanan ruangan sebelum pulang." },
      { id: "b", text: "Memberi masukan bahwa pencocokan transaksi sebaiknya dicicil sejak pertengahan bulan agar tidak menumpuk di akhir." },
      { id: "c", text: "Menawarkan bantuan konkret berbagi daftar rekonsiliasi atau verifikasi silang agar tutup buku unit tepat waktu." },
      { id: "d", text: "Meluangkan waktu sejenak menemani, menyediakan minuman hangat, dan memberi semangat moral sebelum kembali ke rumah." },
      { id: "e", text: "Segera melaporkan kekurangan tenaga di meja rekan kepada pimpinan agar potensi keterlambatan tercatat sejak malam." },
    ],
    correct: "c",
    scores: { a: 3, b: 1, c: 5, d: 4, e: 2 },
    discussion:
      "Poin 5 (C): Mewujudkan perilaku Harmonis (suka menolong orang lain) secara nyata di momen kritis unit dengan berbagi beban rekonsiliasi agar tenggat tutup buku aman dan kesehatan rekan terjaga. Poin 4 (D): Menunjukkan empati emosional yang hangat, namun belum membantu menyelesaikan beban kerja mendesak. Poin 3 (A): Sopan secara personal, tetapi membatasi kontribusi hanya pada tugas individu. Poin 2 (E): Melaporkan potensi gagal tenggat tanpa menawarkan bantuan terlebih dahulu kurang suportif. Poin 1 (B): Memberi kritik manajemen waktu di tengah krisis menambah tekanan psikologis rekan.",
  },
  {
    id: "bumn26_akhlak_49",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Meredakan Emosi Pelanggan yang Marah di Gerai)",
    question:
      "Seorang pelanggan datang ke loket layanan BUMN dengan nada tinggi dan memarahi petugas karena kendala transaksi daringnya belum terselesaikan selama dua hari. Sebagai koordinator layanan yang melihat kejadian itu, tindakan paling tepat adalah:",
    options: [
      { id: "a", text: "Menegur pelanggan dengan nada tegas setara di loket untuk melindungi wibawa staf dan menuntut etika berkomunikasi." },
      { id: "b", text: "Memantau dari belakang tanpa menyela agar petugas loket terlatih membangun ketangguhan mental saat menghadapi komplain." },
      { id: "c", text: "Segera meminta petugas keamanan menertibkan posisi pelanggan menjauh dari loket sebelum menggali rincian kendalanya." },
      { id: "d", text: "Mendekat tenang, mengajak pelanggan ke ruang konsultasi, mendengarkan empati, dan mengawal penyelesaian transparan." },
      { id: "e", text: "Menenangkan pelanggan secara sopan lalu memintanya mengisi formulir eskalasi layanan untuk balasan surel dalam 24 jam." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menjaga kondusivitas gerai, melindungi staf loket, dan menghargai pelanggan melalui de-eskalasi tenang di ruang konsultasi, empati aktif, serta pengawalan penyelesaian yang transparan. Poin 4 (E): Tetap santun dan menenangkan, namun meminta pelanggan menunggu balasan surel lagi belum meredakan kekhawatiran setelah dua hari tertunda. Poin 3 (C): Melibatkan pengamanan sebelum dialog simpatik dapat memperkeruh emosi. Poin 2 (B) & Poin 1 (A): Membiarkan staf tertekan atau membalas dengan nada tinggi merusak harmoni dan citra layanan.",
  },
  {
    id: "bumn26_akhlak_50",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Menghentikan Gosip & Klik di Lingkungan Kerja)",
    question:
      "Saat istirahat di pantri kantor, beberapa rekan mulai membicarakan kabar burung tentang kehidupan pribadi seorang pegawai dari divisi lain dan mengajak Anda ikut berkomentar. Sikap paling mencerminkan nilai Harmonis adalah:",
    options: [
      { id: "a", text: "Menambahkan informasi yang pernah Anda dengar secara netral agar obrolan istirahat tetap mengalir hangat di pantri." },
      { id: "b", text: "Menyimak cerita tersebut dengan minat lalu menanyakan kebenarannya kepada rekan dekat di divisi lain lewat pesan." },
      { id: "c", text: "Memilih diam mendengarkan sambil menyelesaikan makan siang tanpa memberi tanggapan apa pun, lalu kembali ke meja." },
      { id: "d", text: "Menegur keras rekan-rekan di pantri bahwa penyebaran rumor melanggar etika kerja hingga percakapan terhenti seketika." },
      { id: "e", text: "Menolak bergosip halus namun tegas, mengingatkan dampaknya bagi budaya kerja, dan mengalihkan ke topik positif." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 4, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Aktif menjaga lingkungan kerja yang sehat dan saling menghormati privasi dengan menolak gosip secara elegan, memberi pengingat santun, dan mengalihkan obrolan ke hal positif. Poin 4 (C): Tidak ikut memperkeruh rumor, tetapi kurang aktif membentuk norma interaksi sehat di pantri. Poin 3 (D): Berniat baik menghentikan gosip, namun teguran keras di ruang bersama berpotensi memicu ketegangan baru. Poin 2 (A) & Poin 1 (B): Ikut memperluas kabar burung merusak kepercayaan dan harmoni antar-divisi.",
  },
  {
    id: "bumn26_akhlak_51",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Keadilan Pembagian Beban Kerja Proyek Darurat)",
    question:
      "Sebagai ketua tim proyek, Anda menerima tugas tambahan mendadak yang harus tuntas akhir pekan ini. Ada satu anggota yang selalu cepat dan tidak pernah menolak lembur, sementara dua anggota lain bebannya minggu ini jauh lebih ringan. Keputusan paling harmonis adalah:",
    options: [
      { id: "a", text: "Membagi porsi tugas adil sesuai beban pekan berjalan dan kompetensi, lalu mendiskusikannya terbuka bersama tim." },
      { id: "b", text: "Mempercayakan tugas tambahan kepada anggota yang paling cepat dan teruji guna memastikan tenggat akhir pekan aman." },
      { id: "c", text: "Langsung menerbitkan pembagian tugas bagi dua anggota berbeban ringan lewat grup proyek agar pengerjaan cepat mulai." },
      { id: "d", text: "Mengambil alih seluruh porsi tugas tambahan secara pribadi di akhir pekan demi menjaga kenyamanan istirahat seluruh tim." },
      { id: "e", text: "Melakukan pengundian acak di depan tim agar penunjukan penanggung jawab tugas akhir pekan terasa netral tanpa bias." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (A): Menjaga keadilan pembagian beban kerja secara proporsional dan transparan untuk mencegah kelelahan (burnout) pegawai berprestasi sekaligus memperkuat rasa kepemilikan kolektif. Poin 4 (D): Menunjukkan kepedulian pada istirahat anggota, tetapi pola kerja serba sendiri tidak sehat dan menghambat pemberdayaan tim. Poin 3 (C): Mengarah pada pemerataan beban namun kurang membuka ruang dialog koordinasi. Poin 2 (E): Pengundian acak mengesampingkan keseimbangan beban aktual. Poin 1 (B): Terus membebani satu orang yang cepat menimbulkan ketidakadilan dan burnout.",
  },
  {
    id: "bumn26_akhlak_52",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Etika Komunikasi Rapat Hibrida & Lintas Wilayah)",
    question:
      "Dalam rapat koordinasi nasional secara daring dan luring (hibrida), rekan-rekan dari kantor cabang daerah tampak kesulitan menyampaikan pendapat karena peserta di ruang rapat pusat terus mendominasi diskusi. Sebagai fasilitator rapat, langkah terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menuntaskan pembahasan utama bersama peserta pusat lebih dulu mengingat koneksi cabang daerah kerap jeda." },
      { id: "b", text: "Mengatur giliran bicara inklusif mengundang masukan cabang daring tiap agenda, menjaga audio, dan mencatatnya di notulen." },
      { id: "c", text: "Menyediakan formulir masukan daring khusus bagi cabang daerah untuk dikirim lewat surel setelah rapat selesai." },
      { id: "d", text: "Menyisihkan waktu tanya jawab khusus dua menit menjelang penutupan rapat guna menampung komentar peserta daring." },
      { id: "e", text: "Mematikan mikrofon peserta daring sepanjang pemaparan dan membuka kolom obrolan demi kejernihan audio ruang." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Mewujudkan kesetaraan suara antarwilayah dalam rapat hibrida dengan mengundang aktif peserta cabang pada tiap agenda, menjaga kejernihan audio, dan merekam masukan mereka dalam notulen keputusan. Poin 4 (C): Tetap membuka ruang kontribusi cabang, namun jalur surel pasca-rapat menghilangkan dialog dua arah saat keputusan diambil. Poin 3 (D): Jendela dua menit di akhir rapat terlalu sempit untuk partisipasi setara. Poin 2 (A) & Poin 1 (E): Meminggirkan perspektif lapangan cabang dalam forum nasional.",
  },
  {
    id: "bumn26_akhlak_53",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Menjaga Keamanan Psikologis Saat Ide Berbeda)",
    question:
      "Saat sesi curah pendapat peningkatan layanan, seorang staf junior mengajukan ide yang tampak sederhana dan langsung ditertawakan oleh satu rekan lain. Sikap terbaik Anda dalam rapat tersebut adalah:",
    options: [
      { id: "a", text: "Ikut tersenyum ringan menyambut tawa tersebut agar suasana sesi curah pendapat tidak berubah menjadi kaku." },
      { id: "b", text: "Segera mengalihkan giliran bicara ke peserta berikutnya supaya staf junior tidak semakin disorot peserta rapat." },
      { id: "c", text: "Menghargai keberanian junior, menggali inti idenya objektif, dan mengingatkan forum menjaga rasa saling hormat." },
      { id: "d", text: "Menemui rekan yang menertawakan seusai rapat memberi masukan etika pribadi sembari melanjutkan rapat sesuai agenda." },
      { id: "e", text: "Menyarankan staf junior menyusun kajian pendukung lebih matang dulu sebelum kembali memaparkan idenya di rapat." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Melindungi keamanan psikologis (psychological safety) di saat kejadian dengan menghargai keberanian staf junior, mengkaji nilai gagasannya secara objektif, dan menegakkan norma forum yang saling menghormati. Poin 4 (D): Menegur rekan secara personal baik, namun staf junior tidak merasakan pembelaan dan dukungan saat momen berlangsung. Poin 3 (E): Meminta persiapan ekstra tanpa menanggapi ejekan membuat junior ragu berpendapat lagi. Poin 2 (B) & Poin 1 (A): Melewati ide atau ikut tersenyum mematikan budaya inovasi inklusif.",
  },
  {
    id: "bumn26_akhlak_54",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Mediasi Ketegangan Antar-Unit Operasional & Pemasaran)",
    question:
      "Tim pemasaran mengeluh tim operasional terlalu lambat memproses pesanan klien baru, sementara tim operasional mengeluh data pesanan dari tim pemasaran sering tidak lengkap. Anda bertugas memimpin rapat pertemuan kedua tim. Pendekatan paling harmonis adalah:",
    options: [
      { id: "a", text: "Menelaah kasus pesanan terlambat satu per satu untuk menetapkan unit mana yang paling banyak berbuat keliru." },
      { id: "b", text: "Menetapkan alur terpisah di mana seluruh berkas pesanan pemasaran disalurkan lewat meja Anda sebelum ke operasi." },
      { id: "c", text: "Meminta masing-masing kepala unit menyerahkan daftar kendala tertulis untuk dikaji terpisah pada rapat bulan depan." },
      { id: "d", text: "Mengarahkan fokus pada kepuasan klien, mendengar kedua sisi berimbang, lalu menyepakati checklist dan SLA bersama." },
      { id: "e", text: "Mengajak perwakilan pemasaran dan operasional saling memahami tekanan kerja masing-masing agar hubungan harmonis." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Membangun harmoni substantif dengan menggeser diskusi dari saling menyalahkan ke tujuan bersama kepuasan pelanggan, mendengar adil kedua sisi, dan menyepakati daftar cek data serta SLA serah terima. Poin 4 (E): Membangun empati emosional yang positif, tetapi tanpa perbaikan standar proses gesekan serupa akan terus berulang. Poin 3 (C): Menunda dialog ke bulan depan memperpanjang gangguan layanan klien. Poin 2 (B): Memutus interaksi langsung menciptakan bottleneck baru. Poin 1 (A): Mencari pihak paling salah memperdalam konflik antar-unit.",
  },
  {
    id: "bumn26_akhlak_55",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Kepedulian Terhadap Rekan Terkena Musibah)",
    question:
      "Rumah salah satu rekan satu divisi Anda terdampak banjir sehingga ia harus izin mendadak selama tiga hari untuk menyelamatkan keluarganya. Sikap paling tepat Anda bersama tim adalah:",
    options: [
      { id: "a", text: "Menyampaikan catatan ke pimpinan mengenai lonjakan beban unit selama tiga hari agar target minggu ini disesuaikan." },
      { id: "b", text: "Menghubungi rekan tersebut berkala lewat pesan singkat untuk memastikan posisi berkasnya agar alur tidak tertunda." },
      { id: "c", text: "Menjaga seluruh berkas di meja rekan tersebut tetap utuh tanpa dipindahkan hingga ia kembali bertugas hari keempat." },
      { id: "d", text: "Mengirimkan pesan empati dan doa keselamatan keluarga di grup divisi sebagai solidaritas hangat terhadap musibahnya." },
      { id: "e", text: "Menyampaikan empati agar ia fokus keluarga, membagi tugas mendesaknya bersama tim, dan menggalang bantuan." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Memadukan kepedulian kemanusiaan yang nyata (menenangkan rekan dan menggalang bantuan sukarela) dengan tanggung jawab operasional melalui pembagian sementara tugas mendesak bersama tim. Poin 4 (D): Menunjukkan empati moral hangat, namun belum mengamankan kelangsungan tugas mendesak yang dapat membebani pikiran rekan. Poin 3 (C): Membiarkan pekerjaan tertunda tiga hari berisiko mengganggu SLA unit. Poin 2 (B) & Poin 1 (A): Menekan rekan yang sedang tertimpa bencana atau memfokuskan reaksi pada keluhan beban merusak solidaritas.",
  },
  {
    id: "bumn26_akhlak_56",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Menghargai Kontribusi Pekerja Alih Daya & Pendukung)",
    question:
      "Setelah acara rapat umum dan pameran layanan BUMN sukses besar, tim panitia merayakan keberhasilan di ruang rapat. Anda melihat petugas kebersihan, teknisi audiovisual, dan pengemudi alih daya yang bekerja sejak subuh belum sempat disapa atau diajak menikmati hidangan. Tindakan Anda adalah:",
    options: [
      { id: "a", text: "Menyapa hangat, menyampaikan terima kasih langsung atas peran mereka, serta memastikan konsumsi dan apresiasi setara." },
      { id: "b", text: "Melanjutkan syukuran panitia inti karena hak kerja serta konsumsi pekerja alih daya sudah diatur kontrak vendor." },
      { id: "c", text: "Meminta petugas pantri menyisihkan sebagian hidangan penutup setelah seluruh panitia utama selesai bersantap." },
      { id: "d", text: "Menuliskan ucapan terima kasih tulus bagi seluruh pendukung acara pada pesan ringkasan evaluasi di grup panitia." },
      { id: "e", text: "Menghubungi koordinator lapangan vendor guna memastikan para petugas telah menerima jatah makan sesuai kontrak." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Menghargai martabat setiap individu tanpa membedakan status organik maupun alih daya melalui sapaan hangat, apresiasi langsung, dan perlakuan konsumsi yang setara. Poin 4 (D): Mengakui peran pekerja pendukung dalam pesan panitia, namun kurang personal dan belum memastikan mereka merasakan langsung apresiasinya. Poin 3 (E): Memastikan hak kontraktual lewat vendor baik secara administratif, tetapi terasa kaku secara relasi manusiawi. Poin 2 (C) & Poin 1 (B): Memperlakukan pekerja pendukung secara tidak setara bertentangan dengan nilai Harmonis.",
  },
  {
    id: "bumn26_akhlak_57",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Menjaga Kenyamanan Ruang Kerja Bersama)",
    question:
      "Beberapa pegawai di ruang kerja terbuka (open space) sering menerima panggilan telepon dengan pengeras suara (loudspeaker) sehingga mengganggu konsentrasi rekan yang sedang mengolah data keuangan. Sebagai rekan kerja, langkah paling santun adalah:",
    options: [
      { id: "a", text: "Memutar musik instrumental volume sedang dari meja kerja Anda guna membantu meredam bising percakapan telepon." },
      { id: "b", text: "Mengingatkan personal ramah soal pemakaian headset atau ruang telepon, lalu menyepakati etika ruang terbuka." },
      { id: "c", text: "Menempatkan poster pengingat etika ketenangan ruang kerja di dinding pantri tanpa menyebut nama agar semua sadar." },
      { id: "d", text: "Memindahkan posisi duduk ke sudut ruangan lebih tenang saat mengolah data keuangan demi menjaga konsentrasi kerja." },
      { id: "e", text: "Melaporkan kebiasaan tersebut resmi ke bagian SDM agar diterbitkan teguran tertulis demi disiplin ruang terbuka." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 2, d: 4, e: 3 },
    discussion:
      "Poin 5 (B): Menyampaikan masukan secara asertif, personal, dan santun tanpa mempermalukan rekan sekaligus mendorong kesepakatan etika ruang kerja bersama demi kenyamanan kolektif. Poin 4 (D): Menjaga keharmonisan dengan menghindari konflik, tetapi membiarkan gangguan konsentrasi rekan lain tetap berlangsung. Poin 3 (E): Eskalasi langsung ke SDM terlalu keras untuk hal yang dapat diselesaikan lewat komunikasi sehat. Poin 2 (C): Pengingat tidak langsung kurang efektif dan cenderung pasif-agresif. Poin 1 (A): Menambah sumber suara baru justru memperburuk kenyamanan ruang kerja.",
  },
];
