import type { QuestionItem } from "../../types";

/**
 * Bank soal terverifikasi TKP TIK & Layanan Digital ASN (20 soal berbobot skala 1-5).
 * Rubrik pembobotan konsisten:
 * 5 = Adaptif pada teknologi/SPBE, patuh keamanan data (UU PDP), inklusif membantu tim/warga, menjaga kontinuitas layanan.
 * 4 = Patuh aturan/teknologi untuk diri sendiri, namun kurang kolaboratif atau minim mitigasi bagi pengguna lain.
 * 3 = Menjalankan sebatas minimal/pasif atau menunda menunggu arahan penuh.
 * 2 = Menghindari sistem digital, bertindak ceroboh, atau menimbulkan risiko data/layanan.
 * 1 = Menolak transformasi digital, membocorkan data pribadi/dinas, atau menelantarkan pemohon.
 */
export const CPNS_TKP_TIK_DIGITAL_QUESTIONS: QuestionItem[] = [
  {
    id: "cpns26_tkp_tik_01",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Migrasi Sistem Arsip Elektronik (SPBE)",
    question:
      "Instansi Anda resmi mewajibkan seluruh persuratan dinas beralih ke aplikasi arsip elektronik terpadu mulai bulan depan. Beberapa pegawai senior di bidang Anda tampak kesulitan mengoperasikannya dan memilih tetap mengetik surat secara manual. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mempelajari sistem baru dengan cepat, menerapkannya pada tugas sendiri, serta berinisiatif membuat panduan ringkas dan mendampingi rekan senior secara sabar." },
      { id: "b", text: "Segera memakai aplikasi baru untuk pekerjaan pribadi agar kinerja Anda terlihat menonjol." },
      { id: "c", text: "Menunggu sampai pelatihan resmi dari pusat selesai dilaksanakan baru mulai memakai aplikasi." },
      { id: "d", text: "Tetap memakai cara manual dulu demi menjaga kekompakan dengan pegawai senior." },
      { id: "e", text: "Mengeluh di grup kantor bahwa sistem baru terlalu rumit dan merepotkan pegawai lama." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menggabungkan kesiapan adaptasi teknologi dengan kolaborasi inklusif (membantu rekan senior lewat panduan praktis) sehingga transisi unit berjalan serentak. Poin 4 (B): Adaptif secara individu, tetapi belum membantu menutup kesenjangan tim. Poin 3 (C): Pasif menunda inisiatif belajar mandiri. Poin 2 (D): Menghambat implementasi SPBE di unit. Poin 1 (E): Menolak perubahan sekaligus menurunkan semangat tim.",
  },
  {
    id: "cpns26_tkp_tik_02",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Keamanan Akun & Berbagi Kata Sandi",
    question:
      "Saat Anda sedang cuti di luar kota, seorang rekan kerja menelepon dan meminta kata sandi akun sistem kepegawaian Anda karena ia perlu mengunduh data laporan mendadak sedangkan akunnya belum diberi hak akses. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Langsung memberikan kata sandi lewat pesan singkat agar laporan cepat beres." },
      { id: "b", text: "Menolak memberikan kata sandi, menjelaskan risiko keamanan dan jejak audit akun personal, lalu membantu mengarahkan permintaan akses resmi melalui admin TI atau atasan." },
      { id: "c", text: "Menolak dengan tegas dan langsung mematikan ponsel karena sedang cuti." },
      { id: "d", text: "Memberikan kata sandi sementara dengan janji akan menggantinya besok pagi." },
      { id: "e", text: "Menyuruh rekan tersebut menebak atau memakai akun pegawai lain yang sedang masuk." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 4, d: 2, e: 3 },
    discussion:
      "Poin 5 (B): Menjaga prinsip keamanan informasi (kredensial personal tidak boleh dibagikan karena tercatat dalam audit trail) sekaligus tetap solutif memberi jalur akses resmi melalui admin/atasan. Poin 4 (C): Patuh keamanan data, namun kurang komunikatif membantu solusi pekerjaan mendesak. Poin 3 (E): Tidak membocorkan akun sendiri tetapi menyarankan praktik yang tetap melanggar keamanan. Poin 2 (D): Berbagi kata sandi sementara tetap melanggar keamanan sistem. Poin 1 (A): Langsung menyerahkan kredensial dinas.",
  },
  {
    id: "cpns26_tkp_tik_03",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Gangguan Aplikasi Antrean Daring",
    question:
      "Pada Senin pagi, aplikasi antrean daring di loket pelayanan tiba-tiba mengalami gangguan server selama dua jam sementara puluhan pemohon sudah memadati ruang tunggu dan mulai gelisah. Langkah terbaik yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Menutup loket sementara dan meminta seluruh warga pulang lalu datang lagi besok." },
      { id: "b", text: "Menyalahkan tim TI pusat di hadapan para pemohon agar warga tidak marah kepada petugas loket." },
      { id: "c", text: "Segera berkoordinasi dengan tim TI terkait estimasi pemulihan, mengaktifkan prosedur pencatatan antrean cadangan (luring) sesuai SOP kontingensi, dan menginformasikan perkembangannya secara berkala kepada pemohon." },
      { id: "d", text: "Melaporkan gangguan ke tim TI melalui tiket sistem lalu duduk menunggu aplikasi pulih." },
      { id: "e", text: "Memilih melayani pemohon yang suaranya paling keras dulu supaya ruang tunggu tenang." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menjaga keberlangsungan layanan publik (business continuity) lewat koordinasi pemulihan teknis, aktivasi mekanisme cadangan tertib, dan komunikasi transparan ke warga. Poin 4 (D): Melapor ke TI benar, tetapi belum mengatasi penumpukan warga di lokasi. Poin 3 (E): Tidak adil terhadap urutan antrean. Poin 2 (B): Saling menyalahkan antarunit di depan warga menurunkan kepercayaan publik. Poin 1 (A): Menelantarkan pemohon yang sudah hadir.",
  },
  {
    id: "cpns26_tkp_tik_04",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Perlindungan Data Pribadi Pemohon",
    question:
      "Seorang kenalan dari perusahaan swasta menghubungi Anda dan meminta salinan daftar nomor telepon serta alamat pemohon izin usaha dari basis data instansi untuk keperluan promosi produk bisnisnya. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mengirimkan sebagian data saja yang dianggap sudah lama agar tidak mencolok." },
      { id: "b", text: "Meminta izin lisan kepada rekan semeja sebelum mengirim file." },
      { id: "c", text: "Menunda menjawab pesan hingga kenalan tersebut lupa sendiri." },
      { id: "d", text: "Menolak secara tegas dengan menjelaskan bahwa data pemohon dilindungi ketentuan perlindungan data pribadi dan hanya boleh dipakai sesuai tujuan pelayanan publik." },
      { id: "e", text: "Menolak singkat tanpa menjelaskan ketentuan kerahasiaan data pemohon." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Mematuhi prinsip perlindungan data pribadi (UU PDP) dengan penolakan tegas, santun, dan edukatif mengenai batasan pemanfaatan data publik. Poin 4 (E): Sudah melindungi data dengan menolak, tetapi kurang memberikan edukasi hukum agar permintaan serupa tidak berulang. Poin 3 (C): Mengabaikan pesan tanpa sikap tegas. Poin 2 (B): Meminta izin lisan rekan semeja tidak melegalkan pembocoran data. Poin 1 (A): Tetap membocorkan data pribadi warga meskipun data lama.",
  },
  {
    id: "cpns26_tkp_tik_05",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Deteksi Phishing Email Dinas",
    question:
      "Anda menerima surel berlogo mirip kementerian yang meminta Anda mengeklik tautan eksternal dan memasukkan NIP beserta kata sandi akun portal ASN dalam 24 jam agar tunjangan tidak diblokir. Alamat pengirimnya menggunakan domain gratis yang mencurigakan. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Segera mengisi formulir tersebut agar tunjangan tidak terlambat cair." },
      { id: "b", text: "Meneruskan tautan tersebut ke grup kantor agar rekan lain juga ikut mengisi." },
      { id: "c", text: "Mengeklik tautannya sebentar untuk melihat apakah tampilannya benar-benar resmi." },
      { id: "d", text: "Langsung menghapus surel tersebut dari kotak masuk tanpa memberi tahu tim TI." },
      { id: "e", text: "Tidak mengeklik tautan, memverifikasi ke pengelola TI/CSIRT instansi, melaporkan surel sebagai phishing, dan mengingatkan rekan unit agar waspada." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Melindungi kredensial pribadi sekaligus melindungi keamanan siber organisasi secara kolektif lewat pelaporan phishing ke tim TI/CSIRT dan peringatan dini ke rekan kerja. Poin 4 (D): Aman untuk diri sendiri, tetapi rekan lain masih berisiko terjebak. Poin 3 (C): Mengeklik tautan phishing sudah berisiko memicu unduhan berbahaya. Poin 2 (B): Memperluas risiko kebocoran massal. Poin 1 (A): Menyerahkan kredensial dinas ke pelaku phishing.",
  },
  {
    id: "cpns26_tkp_tik_06",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Layanan Digital Inklusif bagi Lansia",
    question:
      "Setelah seluruh pengajuan dokumen dialihkan ke portal daring, seorang warga lansia datang ke kantor karena tidak memiliki ponsel pintar dan kesulitan mengisi formulir elektronik. Sikap pelayanan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Memandu langsung pengisian melalui perangkat pojok layanan digital kantor dengan sabar, memastikan berkasnya terproses tuntas, serta mengusulkan meja pendampingan tetap bagi kelompok rentan." },
      { id: "b", text: "Membantu mengisikan formulirnya kali ini lalu memintanya membawa anggota keluarga lain kali." },
      { id: "c", text: "Memberinya brosur panduan tertulis cara membuka website agar dibaca di rumah." },
      { id: "d", text: "Menolak memproses karena aturan baru mensyaratkan seluruh pendaftaran mandiri dari rumah." },
      { id: "e", text: "Meminta warga tersebut membayar jasa pengetikan di warnet seberang kantor." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 1, e: 2 },
    discussion:
      "Poin 5 (A): Transformasi digital ASN wajib inklusif; membantu langsung hingga tuntas lewat perangkat kantor sekaligus mengusulkan perbaikan sistemik (meja pendampingan). Poin 4 (B): Solutif saat kejadian, namun kurang memberi jalan keluar jangka panjang bagi warga lansia tanpa pendamping. Poin 3 (C): Brosur tidak menyelesaikan kendala ketiadaan gawai. Poin 2 (E): Membebani warga dengan biaya pihak ketiga. Poin 1 (D): Menolak hak warga mengakses layanan publik.",
  },
  {
    id: "cpns26_tkp_tik_07",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pemanfaatan Data & Automasi Laporan",
    question:
      "Setiap akhir bulan, tim Anda menghabiskan tiga hari penuh menyalin data manual dari 15 file laporan kecamatan ke satu berkas rekapitulasi yang sering salah ketik. Anda menguasai teknik penggabungan data otomatis di spreadsheet. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Tetap menyalin manual seperti kebiasaan lama agar tidak dianggap menggurui rekan." },
      { id: "b", text: "Merancang templat rekap otomatis yang rapi, mengujinya bersama tim untuk memastikan akurasi, lalu mendokumentasikan cara pakainya agar seluruh unit bisa menggunakannya." },
      { id: "c", text: "Memakai rumus otomatis untuk bagian data Anda sendiri saja supaya cepat pulang." },
      { id: "d", text: "Menyampaikan keluhan saat rapat bahwa cara kerja tim selama ini terlalu lambat tanpa membawa solusi." },
      { id: "e", text: "Mengunggah data mentah kantor ke situs web konverter gratisan yang tidak jelas keamanannya." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 4, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Inovasi digital yang divalidasi akurasinya, aman secara data, dan ditransfer ilmunya ke tim sehingga dampak efisiensi berkelanjutan. Poin 4 (C): Efisien untuk diri sendiri, tetapi manfaatnya tidak meluas ke unit. Poin 3 (A): Mempertahankan proses rawan salah ketik. Poin 2 (D): Mengkritik tanpa solusi konstruktif. Poin 1 (E): Membahayakan kerahasiaan data dinas di layanan pihak ketiga tidak terverifikasi.",
  },
  {
    id: "cpns26_tkp_tik_08",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penyimpanan Dokumen Rahasia di Cloud Pribadi",
    question:
      "Karena kapasitas memori komputer kantor hampir penuh, seorang rekan menyarankan memindahkan seluruh arsip data kependudukan ke akun penyimpanan awan (cloud) pribadi gratis miliknya supaya mudah dibuka dari rumah. Respons paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Langsung menyetujui dan ikut mengunggah seluruh data penting unit ke akun pribadinya." },
      { id: "b", text: "Mengunggah data ke akun pribadi masing-masing saja asal diberi kata sandi." },
      { id: "c", text: "Menolak pemindahan ke cloud pribadi, menjelaskan risiko kebocoran data dinas, lalu berkoordinasi dengan unit TI untuk memanfaatkan penyimpanan resmi instansi atau penataan arsip aman." },
      { id: "d", text: "Menolak ikut memindahkan data Anda, namun membiarkan rekan tetap mengunggah data bagiannya." },
      { id: "e", text: "Menghapus sebagian arsip lama secara acak tanpa berita acara supaya memori kembali lega." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Mencegah kebocoran data negara di luar kendali infrastruktur resmi sekaligus mencarikan solusi penyimpanan legal bersama tim TI. Poin 4 (D): Aman di sisi pribadi, tetapi kebocoran data unit tetap terjadi lewat rekan. Poin 3 (E): Menghapus arsip tanpa prosedur retensi arsip melanggar tata kearsipan. Poin 2 (B) & Poin 1 (A): Menempatkan data kependudukan sensitif di akun pribadi melanggar keamanan informasi.",
  },
  {
    id: "cpns26_tkp_tik_09",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Rapat Daring & Etika Kolaborasi Virtual",
    question:
      "Anda memimpin rapat koordinasi daring lintas provinsi dengan 40 peserta. Sepuluh menit sebelum mulai, koneksi internet kantor mendadak tidak stabil dan materi paparan belum dibagikan ke seluruh peserta. Langkah paling sigap yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Membatalkan rapat mendadak tanpa pemberitahuan jadwal pengganti." },
      { id: "b", text: "Tetap memaksa membuka kamera resolusi tinggi meski suara terus terputus sehingga rapat tidak bisa dipahami." },
      { id: "c", text: "Meminta peserta menunggu tanpa batas waktu sampai jaringan kantor kembali normal." },
      { id: "d", text: "Segera beralih ke koneksi cadangan, membagikan salinan ringkas materi lewat tautan resmi sebelum mulai, menunjuk co-host cadangan, serta menonaktifkan video non-esensial agar audio jernih." },
      { id: "e", text: "Menyerahkan begitu saja pimpinan rapat kepada staf lain tanpa memberi bahan." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menunjukkan kesiapan teknis (jaringan cadangan + optimasi bandwidth), mitigasi peran (co-host), dan aksesibilitas bahan paparan sehingga rapat lintas provinsi tetap efektif. Poin 4 (E): Mencari pengganti lebih baik dari membatalkan, tetapi tanpa transfer materi koordinasi tetap terganggu. Poin 3 (C): Membuang waktu 40 peserta. Poin 2 (B): Tidak adaptif menyesuaikan pengaturan teknis. Poin 1 (A): Membatalkan rapat nasional tanpa solusi.",
  },
  {
    id: "cpns26_tkp_tik_10",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pengelolaan Komplain Publik di Kanal Digital",
    question:
      "Di aplikasi pengaduan resmi (SP4N-LAPOR!), masuk keluhan warga mengenai keterlambatan penerbitan surat rekomendasi di bidang Anda lengkap dengan nomor tiket dan bukti berkas. Sebagai petugas pengelola pengaduan, tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menghapus atau menutup tiket pengaduan secara sepihak agar rasio penyelesaian terlihat 100%." },
      { id: "b", text: "Menulis jawaban panjang membela diri bahwa petugas sedang sibuk tanpa mengecek berkas." },
      { id: "c", text: "Menunggu pimpinan menanyakan laporan bulanan baru memeriksa keluhan tersebut." },
      { id: "d", text: "Membalas dengan templat 'sedang diproses' tanpa menindaklanjuti ke petugas pelaksana." },
      { id: "e", text: "Segera memverifikasi posisi berkas ke unit teknis, memberi jawaban transparan berisi progres nyata dan estimasi penyelesaian sesuai SLA, lalu memantau hingga dokumen diterima warga." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Respons cepat berbasis verifikasi faktual, komunikasi transparan sesuai SLA, dan pemantauan sampai tuntas mencerminkan esensi layanan pengaduan digital. Poin 4 (D): Merespons cepat tetapi tidak menyelesaikan akar masalah warga. Poin 3 (C): Lamban dan reaktif menunggu teguran. Poin 2 (B): Defensif tanpa empati layanan. Poin 1 (A): Memanipulasi status tiket pengaduan publik.",
  },
  {
    id: "cpns26_tkp_tik_11",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Celah Bug pada Aplikasi Layanan Baru",
    question:
      "Saat menguji fitur baru portal perizinan instansi sebelum diluncurkan ke publik, Anda menemukan bug yang memungkinkan pengguna melihat sebagian data berkas milik pemohon lain. Atasan berharap aplikasi bisa diluncurkan besok pagi sesuai jadwal seremoni. Sikap profesional Anda adalah:",
    options: [
      { id: "a", text: "Segera mendokumentasikan bukti bug keamanan tersebut, melaporkannya kepada pimpinan dan tim pengembang, serta merekomendasikan penundaan fitur terdampak sampai celah keamanan ditutup total." },
      { id: "b", text: "Melaporkan bug ke tim pengembang sambil tetap membiarkan peluncuran besok berjalan agar acara tidak tertunda." },
      { id: "c", text: "Mengirim catatan bug lewat email biasa tanpa menandai tingkat urgensinya." },
      { id: "d", text: "Diam saja karena merasa tanggung jawab keamanan sepenuhnya milik vendor pengembang." },
      { id: "e", text: "Mengunggah temuan celah keamanan tersebut ke media sosial pribadi supaya cepat diperbaiki." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 4, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Keamanan data publik jauh lebih penting daripada seremoni peluncuran; pelaporan terstruktur beserta rekomendasi penundaan/mitigasi mencegah kebocoran data massal. Poin 4 (C): Melapor, tetapi tanpa penandaan urgensi kritis berisiko lolos ke produksi. Poin 3 (B): Membiarkan celah kebocoran data tayang ke publik sangat berbahaya. Poin 2 (D): Abai terhadap risiko publik. Poin 1 (E): Membuka celah keamanan (zero-day) secara publik mengundang eksploitasi.",
  },
  {
    id: "cpns26_tkp_tik_12",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pemanfaatan AI Generatif secara Bertanggung Jawab",
    question:
      "Anda sedang menyusun draf ringkasan kebijakan publik dan ingin memanfaatkan alat kecerdasan buatan (AI) untuk membantu merapikan struktur tulisan. Prinsip penggunaan TIK paling tepat dan aman yang Anda terapkan adalah:",
    options: [
      { id: "a", text: "Memasukkan seluruh data rahasia negara dan identitas warga ke AI publik lalu langsung menyalin hasilnya tanpa dibaca ulang." },
      { id: "b", text: "Menggunakan AI hanya sebagai alat bantu penyuntingan pada teks non-rahasia, tidak memasukkan data sensitif/pribadi, dan memverifikasi sendiri seluruh fakta, angka, serta dasar hukumnya." },
      { id: "c", text: "Menggunakan hasil AI apa adanya karena dianggap pasti lebih akurat daripada manusia." },
      { id: "d", text: "Menolak mengenal perkembangan AI sama sekali meski ada panduan resmi pemanfaatannya." },
      { id: "e", text: "Menyuruh staf lain membuat ringkasan dengan AI lalu mengakui seluruh isinya tanpa pengecekan." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 2, d: 4, e: 3 },
    discussion:
      "Poin 5 (B): Memanfaatkan teknologi secara produktif namun tetap disiplin pada keamanan informasi (tanpa input data rahasia/PII) dan akuntabilitas intelektual (verifikasi fakta dan dasar hukum). Poin 4 (D): Aman dari sisi kebocoran data, tetapi kurang adaptif terhadap perkembangan teknologi. Poin 3 (E): Melepas verifikasi akurasi. Poin 2 (C): Rawan halusinasi hukum/angka. Poin 1 (A): Membocorkan rahasia negara sekaligus mengabaikan akurasi.",
  },
  {
    id: "cpns26_tkp_tik_13",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pembaruan Perangkat & Kebersihan Siber",
    question:
      "Bagian TI mengirimkan pengumuman wajib pembaruan sistem keamanan (security patch) dan aktivasi autentikasi dua faktor (2FA) pada seluruh perangkat kerja sebelum Jumat sore. Rekan kerja mengeluh prosesnya memakan waktu 15 menit. Sikap Anda adalah:",
    options: [
      { id: "a", text: "Menunda terus-menerus notifikasi pembaruan sampai perangkat terkunci sendiri." },
      { id: "b", text: "Mematikan fitur pembaruan otomatis dan antivirus supaya komputer terasa lebih cepat." },
      { id: "c", text: "Segera menyelesaikan pembaruan keamanan dan aktivasi 2FA di sela jeda kerja serta membantu rekan yang bingung mengatur 2FA agar seluruh unit aman dari serangan siber." },
      { id: "d", text: "Menyelesaikan pembaruan pada komputer pribadi saja sesuai tenggat waktu." },
      { id: "e", text: "Menyarankan rekan mengabaikan pengumuman karena kantor belum pernah terkena peretasan." },
    ],
    correct: "c",
    scores: { a: 3, b: 1, c: 5, d: 4, e: 2 },
    discussion:
      "Poin 5 (C): Keamanan siber instansi hanya sekuat titik terlemahnya; cepat mematuhi patch + 2FA sekaligus membantu rekan menaikkan ketahanan siber seluruh unit. Poin 4 (D): Patuh secara pribadi, tetapi belum membantu rekan yang kesulitan. Poin 3 (A): Menunda celah keamanan. Poin 2 (E): Meremehkan ancaman siber. Poin 1 (B): Sengaja melumpuhkan pertahanan perangkat dinas.",
  },
  {
    id: "cpns26_tkp_tik_14",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Digitalisasi Tanpa Memutus Akses Daerah Minim Sinyal",
    question:
      "Unit Anda merancang formulir pelaporan bulanan berbasis web untuk seluruh puskesmas di kabupaten, termasuk 6 puskesmas di wilayah pegunungan yang sinyalnya sering terputus. Usulan rancangan TIK paling tepat yang Anda sampaikan adalah:",
    options: [
      { id: "a", text: "Tetap mewajibkan pengisian daring real-time dan memberi sanksi bagi puskesmas yang telat kirim." },
      { id: "b", text: "Membatalkan seluruh sistem digital dan kembali menggunakan pengiriman berkas pos ke semua puskesmas." },
      { id: "c", text: "Membiarkan puskesmas pegunungan tidak usah mengirim laporan bulanan." },
      { id: "d", text: "Merancang formulir ringan yang mendukung pengisian luring (offline-first/templat terstruktur) dan sinkronisasi otomatis saat sinyal tersedia, disertai pendampingan teknis." },
      { id: "e", text: "Meminta petugas puskesmas pegunungan berkendara ke ibu kota kabupaten setiap minggu hanya untuk mengunggah data." },
    ],
    correct: "d",
    scores: { a: 2, b: 3, c: 1, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Solusi teknologi tepat guna (offline-first / templat ringan tersinkron) menyelesaikan keterbatasan infrastruktur tanpa mengorbankan standar data digital. Poin 4 (E): Menjaga data masuk, tetapi sangat tidak efisien bagi tenaga kesehatan di lapangan. Poin 3 (B): Mundur ke manual bagi semua wilayah. Poin 2 (A): Tidak empatik terhadap kondisi geografis nyata. Poin 1 (C): Menghilangkan akuntabilitas data layanan kesehatan.",
  },
  {
    id: "cpns26_tkp_tik_15",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Verifikasi Dokumen Tanda Tangan Elektronik (TTE)",
    question:
      "Seorang pemohon menyerahkan surat rekomendasi berformat PDF dengan kode QR Tanda Tangan Elektronik (TTE), tetapi ia juga membawa versi cetak yang tampak berbeda pada bagian tanggal berlakunya. Langkah verifikasi paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Langsung mempercayai versi cetak karena sudah ada stempel basah warna biru." },
      { id: "b", text: "Langsung menolak seluruh berkas dan menuduh pemohon memalsukan dokumen di depan loket." },
      { id: "c", text: "Menerima berkas apa adanya supaya antrean cepat bergerak." },
      { id: "d", text: "Meminta pemohon pulang dulu tanpa memeriksa keaslian dokumen digitalnya." },
      { id: "e", text: "Memindai kode QR dan memeriksa sertifikat TTE pada berkas PDF asli melalui validator resmi untuk memastikan keutuhan data, lalu mengonfirmasi selisih tanggal secara profesional sesuai prosedur." },
    ],
    correct: "e",
    scores: { a: 2, b: 3, c: 1, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Memanfaatkan kekuatan kriptografi TTE (verifikasi PDF asli & QR di validator resmi) secara objektif dan profesional untuk memastikan keabsahan dokumen tanpa menuduh sembarangan. Poin 4 (D): Hati-hati, tetapi tidak menyelesaikan klarifikasi padahal verifikasi digital bisa dilakukan cepat. Poin 3 (B): Menuduh sebelum memverifikasi merusak etika pelayanan. Poin 2 (A): Mengabaikan keabsahan TTE. Poin 1 (C): Meloloskan potensi dokumen yang diubah.",
  },
  {
    id: "cpns26_tkp_tik_16",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Dashboard Kinerja & Transparansi Data",
    question:
      "Anda diberi tugas menyajikan perkembangan realisasi program bulanan untuk rapat pimpinan. Selama ini data dikirim sebagai tabel mentah puluhan halaman sehingga pimpinan sulit melihat unit mana yang tertinggal. Inisiatif terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menyusun ringkasan dashboard visual yang bersih berisi capaian utama, tren, dan penanda unit prioritas dengan data sumber terlampir rapi sehingga keputusan lebih cepat dan akurat." },
      { id: "b", text: "Tetap mengirim tabel mentah seperti biasa namun menandai beberapa baris dengan warna stabilo." },
      { id: "c", text: "Hanya menampilkan unit yang capaiannya tinggi agar suasana rapat menyenangkan." },
      { id: "d", text: "Menunggu pimpinan meminta format baru sebelum mengubah cara penyajian." },
      { id: "e", text: "Menghapus detail angka dan hanya menuliskan kesimpulan umum satu paragraf tanpa data pendukung." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 1, d: 3, e: 2 },
    discussion:
      "Poin 5 (A): Mengubah data mentah menjadi visualisasi informatif tanpa menghilangkan keterlacakan data sumber meningkatkan kualitas pengambilan keputusan pimpinan. Poin 4 (B): Ada upaya membantu pembacaan, meski belum seefektif ringkasan visual. Poin 3 (D): Pasif menunggu instruksi. Poin 2 (E): Menghilangkan bukti kuantitatif. Poin 1 (C): Menyembunyikan unit yang bermasalah mencederai transparansi.",
  },
  {
    id: "cpns26_tkp_tik_17",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Etika Berbagi Dokumen di Grup Pesan",
    question:
      "Anda baru selesai memotret formulir pendaftaran pemohon yang berisi NIK, alamat rumah, dan nomor rekening untuk keperluan verifikasi internal. Agar data tersebut tersampaikan aman kepada verifikator di gedung lain, cara terbaik adalah:",
    options: [
      { id: "a", text: "Mengirim foto tersebut ke grup WhatsApp besar berisi seluruh pegawai kantor agar cepat dibaca." },
      { id: "b", text: "Mengunggah berkas melalui sistem/kanal internal terenkripsi resmi yang hanya dapat diakses verifikator berwenang, lalu menghapus salinan sementara dari galeri pribadi." },
      { id: "c", text: "Mengirim lewat pesan pribadi aplikasi percakapan tanpa menghapusnya dari galeri ponsel pribadi." },
      { id: "d", text: "Menitipkan ponsel pribadi Anda kepada kurir kantor untuk diperlihatkan ke verifikator." },
      { id: "e", text: "Mengunggah ke tautan penyimpanan daring yang bisa dibuka siapa saja (public link) lalu membagikan tautannya." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Menerapkan prinsip akses terbatas (least privilege) melalui sistem resmi terenkripsi dan kebersihan data (menghapus salinan di perangkat pribadi). Poin 4 (C): Lebih terbatas daripada grup besar, namun menyimpan data NIK/rekening permanen di galeri pribadi tetap berisiko. Poin 3 (D): Tidak aman dan tidak efisien. Poin 2 (A): Menyebarkan PII ke pihak yang tidak berkepentingan. Poin 1 (E): Membuka data sensitif warga ke publik internet.",
  },
  {
    id: "cpns26_tkp_tik_18",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penyesuaian Standar Layanan Informasi Website",
    question:
      "Anda menyadari bahwa halaman informasi syarat layanan di website resmi instansi masih menampilkan formulir tahun lalu yang sudah tidak berlaku, sehingga banyak warga datang membawa berkas keliru. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Membiarkannya karena pembaruan website adalah tugas subbagian humas, bukan bidang Anda." },
      { id: "b", text: "Menyalahkan pemohon di loket karena tidak menelepon kantor terlebih dahulu." },
      { id: "c", text: "Segera menyiapkan daftar pembaruan syarat dan formulir terbaru yang terverifikasi, berkoordinasi dengan pengelola website/humas untuk segera menayangkannya, serta memasang informasi sementara di loket." },
      { id: "d", text: "Mengirim pesan singkat ke tim humas bahwa website sudah kedaluwarsa tanpa melampirkan dokumen terbaru." },
      { id: "e", text: "Membuat akun media sosial pribadi tidak resmi lalu meminta warga mengunduh formulir dari sana." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Proaktif lintas unit dengan menyediakan dokumen pembaruan siap tayang bagi humas dan menjaga kejelasan informasi di loket agar warga tidak terus dirugikan. Poin 4 (D): Melapor sudah baik, namun melampirkan materi terverifikasi mempercepat pembaruan nyata. Poin 3 (E): Kanal tidak resmi membingungkan warga dan rawan penipuan. Poin 2 (A): Mentalitas silo. Poin 1 (B): Menyalahkan warga atas kesalahan informasi instansi sendiri.",
  },
  {
    id: "cpns26_tkp_tik_19",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penggunaan Flashdisk Tidak Dikenal di Komputer Dinas",
    question:
      "Seorang pemohon layanan menyerahkan flashdisk pribadinya dan meminta Anda mencolokkannya langsung ke komputer loket yang terhubung ke jaringan server utama untuk mencetak berkasnya. Prosedur keamanan TIK terbaik yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Langsung mencolokkannya ke komputer server loket agar pemohon tidak menunggu lama." },
      { id: "b", text: "Menolak mencolokkan flashdisk sembarangan ke komputer jaringan utama, lalu mengarahkan pemohon mengirim berkas lewat kanal unggah/surel layanan resmi atau memindainya di perangkat isolasi sesuai SOP keamanan TI." },
      { id: "c", text: "Menolak tanpa memberi cara alternatif sehingga pemohon bingung harus bagaimana." },
      { id: "d", text: "Mencolokkannya dulu sambil berharap antivirus bawaan otomatis memblokir virus." },
      { id: "e", text: "Menyalin seluruh isi flashdisk pemohon ke desktop komputer loket agar mudah dicari." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Mencegah penyebaran malware/ransomware ke jaringan server instansi lewat media USB tak dikenal sekaligus tetap ramah memberikan jalur pengiriman dokumen yang aman dan resmi. Poin 4 (C): Menjaga keamanan, tetapi kurang membantu warga menemukan solusi. Poin 3 (D) & Poin 2 (A): Berisiko tinggi melumpuhkan jaringan layanan. Poin 1 (E): Berisiko malware sekaligus menyalin data pribadi pemohon yang tidak diperlukan.",
  },
  {
    id: "cpns26_tkp_tik_20",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pembelajaran Mandiri Fitur Sistem Baru",
    question:
      "Instansi meluncurkan modul analitik baru untuk memantau capaian anggaran secara real-time, tetapi jadwal sosialisasi untuk unit Anda baru tersedia dua minggu lagi sementara laporan triwulanan dibutuhkan pekan depan. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mengunduh buku panduan/video tutorial resmi sistem, berlatih pada lingkungan uji (sandbox), berdiskusi dengan helpdesk bila menemui kendala, lalu membagikan catatan ringkas ke tim." },
      { id: "b", text: "Mencoba langsung di sistem produksi dengan mengubah-ubah angka acak supaya cepat paham." },
      { id: "c", text: "Menunda penyusunan laporan sampai sosialisasi dua minggu lagi selesai." },
      { id: "d", text: "Mempelajari modul sendiri lewat panduan resmi untuk menyelesaikan tugas bagian Anda." },
      { id: "e", text: "Meminta unit lain mengerjakan seluruh bagian laporan Anda karena belum pernah dilatih." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (A): Menggabungkan kemandirian belajar digital (panduan resmi + sandbox aman + helpdesk) dengan berbagi pengetahuan ke tim sehingga tenggat laporan tetap tercapai tanpa merusak data produksi. Poin 4 (D): Mandiri dan baik, tetapi dampaknya terbatas pada tugas pribadi. Poin 3 (C): Melewati tenggat laporan penting. Poin 2 (E): Melempar tanggung jawab ke unit lain. Poin 1 (B): Mengotak-atik data produksi secara acak berisiko merusak data anggaran resmi.",
  },
];
