import type { QuestionItem } from "../../types";
import { CPNS_TKP_TIK_DIGITAL_EXPANSION } from "./cpnsTkpTikDigitalExpansion";

/**
 * Bank soal terverifikasi TKP TIK & Layanan Digital ASN (75 soal berbobot skala 1-5).
 * Rubrik pembobotan konsisten:
 * 5 = Adaptif pada teknologi/SPBE, patuh keamanan data (UU PDP), inklusif membantu tim/warga, menjaga kontinuitas layanan.
 * 4 = Patuh aturan/teknologi untuk diri sendiri, namun kurang kolaboratif atau minim mitigasi bagi pengguna lain.
 * 3 = Menjalankan sebatas minimal/pasif atau menunda menunggu arahan penuh.
 * 2 = Menghindari sistem digital, bertindak ceroboh, atau menimbulkan risiko data/layanan.
 * 1 = Menolak transformasi digital, membocorkan data pribadi/dinas, atau menelantarkan pemohon.
 */
const CPNS_TKP_TIK_DIGITAL_BASE: QuestionItem[] = [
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
  {
    id: "cpns26_tkp_tik_21",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penggunaan Wi-Fi Publik saat Mengakses Sistem Dinas",
    question:
      "Saat melakukan perjalanan dinas, Anda perlu segera meninjau dokumen data kepegawaian di portal internal instansi dari sebuah kafe yang hanya menyediakan Wi-Fi publik terbuka tanpa kata sandi. Tindakan paling tepat dan aman yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Menggunakan tethering jaringan seluler pribadi dan mengaktifkan VPN resmi instansi sebelum masuk ke portal, serta selalu keluar (logout) setelah selesai." },
      { id: "b", text: "Tetap memakai Wi-Fi publik kafe asalkan menggunakan mode penyamaran (incognito) di peramban." },
      { id: "c", text: "Menunda peninjauan hingga kembali ke kantor tiga hari lagi meskipun dokumen dibutuhkan hari ini." },
      { id: "d", text: "Meminta rekan di kantor membacakan isi data kepegawaian tersebut melalui grup pesan umum." },
      { id: "e", text: "Langsung masuk ke portal internal memakai Wi-Fi kafe terbuka dan menyimpan kata sandi di peramban." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 4, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menjaga kelancaran tugas dinas sekaligus menerapkan higiene keamanan siber yang benar (jaringan pribadi + VPN resmi + logout) untuk mencegah penyadapan (man-in-the-middle) di Wi-Fi publik. Poin 4 (C): Aman terhadap data, tetapi menghambat urgensi pekerjaan padahal ada solusi tethering/VPN. Poin 3 (B): Mode incognito tidak mengenkripsi lalu lintas Wi-Fi publik. Poin 2 (D): Berisiko membocorkan data pribadi di grup pesan. Poin 1 (E): Sangat rentan pembobolan akun dinas.",
  },
  {
    id: "cpns26_tkp_tik_22",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Aktivasi Autentikasi Dua Faktor (2FA) Akun Layanan",
    question:
      "Tim keamanan siber instansi mewajibkan seluruh pegawai mengaktifkan autentikasi dua faktor (2FA) pada akun surat elektronik dan aplikasi keuangan dalam 3 hari, namun beberapa rekan senior merasa prosesnya merepotkan. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Ikut menunda aktivasi 2FA sampai sistem memblokir akun secara otomatis." },
      { id: "b", text: "Segera mengaktifkan 2FA pada akun pribadi Anda sesuai panduan resmi, lalu meluangkan waktu membantu mendampingi rekan senior mengaktifkannya agar keamanan unit terjaga merata." },
      { id: "c", text: "Langsung mengaktifkan 2FA pada akun sendiri tanpa peduli apakah rekan satu ruangan sudah berhasil atau belum." },
      { id: "d", text: "Mengusulkan kepada tim TI agar 2FA hanya diberlakukan bagi pegawai muda saja." },
      { id: "e", text: "Memakai satu nomor ponsel bersama untuk kode OTP seluruh pegawai bidang supaya lebih praktis." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Cepat beradaptasi dengan standar keamanan siber sekaligus menunjukkan kolaborasi dengan mendampingi rekan senior karena keamanan sistem ditentukan oleh mata rantai terlemahnya. Poin 4 (C): Patuh secara pribadi, tetapi kurang kolaboratif. Poin 3 (D): Pengecualian 2FA menciptakan celah serangan pada akun senior. Poin 2 (A): Menunda kewajiban keamanan. Poin 1 (E): Berbagi OTP merusak akuntabilitas dan keamanan akun individu.",
  },
  {
    id: "cpns26_tkp_tik_23",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pencegahan Kebocoran Data pada Layanan Pengaduan Daring",
    question:
      "Saat akan mempublikasikan rekap tindak lanjut pengaduan masyarakat di situs web instansi sebagai wujud keterbukaan informasi, Anda menyadari tabel yang disiapkan staf masih memuat kolom NIK, nomor telepon, dan alamat lengkap pelapor. Tindakan paling tepat adalah:",
    options: [
      { id: "a", text: "Langsung mengunggah tabel lengkap itu agar publik percaya pengaduan tersebut nyata." },
      { id: "b", text: "Membatalkan publikasi laporan tindak lanjut selamanya agar tidak repot menyunting data." },
      { id: "c", text: "Menyamarkan atau menghapus seluruh data pribadi pelapor (NIK, nomor telepon, alamat detail) sesuai UU Pelindungan Data Pribadi, menayangkan hanya ringkasan substansi dan status penyelesaian, lalu memperbarui template ekspor staf." },
      { id: "d", text: "Menghapus kolom NIK saja tetapi tetap membiarkan nomor telepon pelapor tampil di situs." },
      { id: "e", text: "Mengunggah tabel itu dalam format PDF terkunci tanpa menghapus data pribadi di dalamnya." },
    ],
    correct: "c",
    scores: { a: 1, b: 3, c: 5, d: 2, e: 4 },
    discussion:
      "Poin 5 (C): Menyeimbangkan transparansi layanan publik (UU KIP) dengan pelindungan data pribadi warga (UU No. 27 Tahun 2022 tentang PDP) serta mencegah kesalahan terulang melalui perbaikan template. Poin 4 (E): Berusaha membatasi salin-tempel tetapi data pribadi masih terekspos secara visual. Poin 3 (B): Mengorbankan hak publik atas transparansi laporan. Poin 2 (D) & Poin 1 (A): Melanggar kerahasiaan data pribadi warga.",
  },
  {
    id: "cpns26_tkp_tik_24",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Aksesibilitas Portal Layanan bagi Penyandang Disabilitas",
    question:
      "Anda terlibat dalam perancangan ulang laman layanan perizinan daring instansi. Dalam uji coba, seorang pengguna tunanetra yang memakai pembaca layar (screen reader) kesulitan karena banyak tombol hanya berupa ikon gambar tanpa teks alternatif dan kontras warna rendah. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengabaikan masukan tersebut karena jumlah pemohon tunanetra dianggap sangat sedikit." },
      { id: "b", text: "Menyarankan pemohon tunanetra selalu meminta bantuan anggota keluarganya saja." },
      { id: "c", text: "Mencatat keluhan itu untuk dipertimbangkan dua tahun lagi pada pembaruan besar berikutnya." },
      { id: "d", text: "Memprioritaskan perbaikan aksesibilitas digital (label teks alternatif, navigasi keyboard, dan kontras terbaca) bersama tim pengembang serta melibatkan pengguna disabilitas dalam uji ulang." },
      { id: "e", text: "Menambahkan nomor telepon loket bantuan di halaman utama tanpa memperbaiki aksesibilitas aplikasi." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Mewujudkan layanan digital inklusif yang setara bagi semua warga negara (standar aksesibilitas WCAG & UU Penyandang Disabilitas) dan mengujinya langsung bersama pengguna terdampak. Poin 4 (E): Menyediakan jalur bantuan alternatif tetapi belum menyelesaikan hambatan kemandirian digital. Poin 3 (C): Menunda hak akses layanan. Poin 2 (B) & Poin 1 (A): Diskriminatif terhadap penyandang disabilitas.",
  },
  {
    id: "cpns26_tkp_tik_25",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penanganan Serangan Rekayasa Sosial (Social Engineering) lewat Telepon",
    question:
      "Seseorang menelepon ke meja kerja Anda mengaku dari tim pusat data kementerian dan meminta Anda segera membacakan kode verifikasi (OTP) yang baru saja masuk ke ponsel dinas dengan dalih sedang melakukan pemeliharaan darurat server. Langkah paling tepat adalah:",
    options: [
      { id: "a", text: "Langsung membacakan kode OTP tersebut agar pemeliharaan server cepat selesai." },
      { id: "b", text: "Menanyakan nama lengkap penelepon lalu membacakan OTP jika nadanya terdengar meyakinkan." },
      { id: "c", text: "Meminta penelepon mengirim pesan WhatsApp terlebih dahulu sebelum memberikan kode OTP." },
      { id: "d", text: "Menutup telepon begitu saja tanpa memberi tahu tim TI instansi." },
      { id: "e", text: "Menolak tegas memberikan kode OTP apa pun, mengakhiri panggilan, segera memverifikasi ke helpdesk TI resmi melalui kontak terdaftar, dan melaporkan indikasi social engineering agar pegawai lain waspada." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Memahami prinsip mutlak keamanan siber (petugas TI resmi tidak pernah meminta OTP), memverifikasi lewat kanal resmi, dan melapor untuk melindungi seluruh instansi dari serangan phishing/social engineering. Poin 4 (D): Melindungi akun sendiri tetapi pegawai lain tetap menjadi target berikutnya. Poin 3 (C), Poin 2 (B), dan Poin 1 (A): Sangat berisiko menyerahkan kendali akun dinas kepada penyerang.",
  },
  {
    id: "cpns26_tkp_tik_26",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Integrasi Data Lintas Unit untuk Mengurangi Duplikasi Berkas",
    question:
      "Warga sering mengeluh harus mengunggah ulang fotokopi dokumen identitas yang sama pada tiga aplikasi berbeda di lingkungan pemerintah daerah Anda. Sebagai analis sistem layanan, langkah inovatif paling tepat yang Anda dorong adalah:",
    options: [
      { id: "a", text: "Mengusulkan integrasi interoperabilitas data antaraplikasi sesuai arsitektur SPBE dan standar keamanan akses sehingga warga cukup memverifikasi data satu kali dengan persetujuan yang jelas." },
      { id: "b", text: "Menambahkan panduan cara memperkecil ukuran file di ketiga aplikasi agar warga tidak gagal unggah." },
      { id: "c", text: "Menyuruh staf loket mengunduh berkas warga lalu memindahkannya secara manual antaraplikasi." },
      { id: "d", text: "Menyampaikan kepada warga bahwa setiap dinas memang wajib memiliki berkas terpisah." },
      { id: "e", text: "Membagikan basis data mentah warga secara terbuka ke seluruh staf tanpa pembatasan hak akses." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Sejalan dengan prinsip Satu Data Indonesia dan SPBE (Perpres 95/2018) yang menuntut interoperabilitas layanan berbasis izin keamanan sehingga birokrasi menjadi ringkas dan berpusat pada warga. Poin 4 (B): Membantu secara teknis tetapi belum menghilangkan duplikasi unggah. Poin 3 (C): Tidak efisien dan rawan salah salin. Poin 2 (D): Mempertahankan silo birokrasi. Poin 1 (E): Melanggar prinsip pembatasan akses data pribadi.",
  },
  {
    id: "cpns26_tkp_tik_27",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pencadangan (Backup) & Pemulihan Data Penting",
    question:
      "Komputer utama di unit pelayanan Anda yang menyimpan ratusan dokumen rancangan laporan anggaran mulai menunjukkan tanda kerusakan hard disk, sementara jadwal pencadangan rutin belum berjalan tertib. Tindakan paling tepat yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Tetap memakainya sampai benar-benar rusak baru melapor ke bagian perlengkapan." },
      { id: "b", text: "Segera mencadangkan seluruh dokumen penting ke penyimpanan resmi terenkripsi instansi, melapor ke tim TI untuk penggantian perangkat, dan menyusun jadwal backup otomatis berkala bagi unit." },
      { id: "c", text: "Menyalin semua dokumen ke penyimpanan resmi instansi tanpa melaporkan kondisi komputer yang mulai rusak." },
      { id: "d", text: "Menyalin seluruh dokumen dinas ke flashdisk pribadi dan menyimpannya di rumah." },
      { id: "e", text: "Mencetak seluruh dokumen ke kertas lalu menghapus file digitalnya." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 4, d: 2, e: 3 },
    discussion:
      "Poin 5 (B): Mengamankan kontinuitas data negara di media resmi terenkripsi, menangani akar masalah perangkat keras lewat TI, dan mencegah risiko kehilangan data di masa depan dengan backup berkala. Poin 4 (C): Menyelamatkan data saat ini tetapi perangkat berisiko mati mendadak. Poin 3 (E): Mundur dari efisiensi arsip digital. Poin 2 (D): Berisiko kebocoran data dinas di media pribadi. Poin 1 (A): Lalai terhadap risiko hilangnya arsip penting.",
  },
  {
    id: "cpns26_tkp_tik_28",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penguncian Layar Komputer Kerja saat Meninggalkan Meja",
    question:
      "Anda melihat seorang rekan meninggalkan meja kerjanya untuk makan siang dengan layar komputer masih terbuka menampilkan dashboard data keuangan instansi dan akun persetujuan masih aktif (logged in), padahal banyak tamu lalu lalang di koridor. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menunggu rekan kembali ke meja lalu baru mengingatkannya tanpa mengamankan layar saat itu." },
      { id: "b", text: "Mencoba melihat-lihat dan memotret rincian transaksi keuangan di layar karena penasaran." },
      { id: "c", text: "Segera mengunci layar komputer tersebut (Win+L / lock screen) tanpa melihat datanya, lalu mengingatkan rekan secara santun saat kembali agar selalu mengunci layar sebelum meninggalkan meja." },
      { id: "d", text: "Segera menghubungi rekan agar cepat kembali mengunci komputernya sambil mengawasi area meja sementara dari jarak aman." },
      { id: "e", text: "Langsung mencabut kabel listrik komputer supaya layarnya mati total meskipun dokumen yang belum tersimpan bisa hilang." },
    ],
    correct: "c",
    scores: { a: 3, b: 1, c: 5, d: 4, e: 2 },
    discussion:
      "Poin 5 (C): Mengamankan sesi aktif secara instan tanpa merusak pekerjaan atau mengintip data, lalu membangun budaya keamanan informasi (clean desk & lock screen) secara santun. Poin 4 (D): Proaktif menjaga keamanan area meja dan menghubungi pemilik akun meski sedikit lebih lambat menutup layar. Poin 3 (A): Membiarkan celah keamanan tetap terbuka selama rekan pergi. Poin 2 (E): Mencabut daya paksa berisiko merusak dokumen penting dan perangkat keras. Poin 1 (B): Mengakses dan memotret data keuangan tanpa izin merupakan pelanggaran serius kerahasiaan data instansi.",
  },
  {
    id: "cpns26_tkp_tik_29",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Validasi Otomatis untuk Mengurangi Kesalahan Input Data",
    question:
      "Dalam proses pendataan bantuan sosial, tim Anda sering menerima berkas spreadsheet dari kecamatan dengan format tanggal, nomor induk, dan ejaan wilayah yang tidak seragam sehingga verifikasi memakan waktu berhari-hari. Langkah paling efektif yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Menerima saja semua format acak lalu lembur setiap bulan merapikannya secara manual." },
      { id: "b", text: "Mengembalikan seluruh berkas yang tidak rapi tanpa memberi panduan format yang benar." },
      { id: "c", text: "Menghapus baris data warga yang formatnya salah agar laporan cepat selesai." },
      { id: "d", text: "Merancang formulir digital atau template spreadsheet bervalidasi otomatis (dropdown wilayah, validasi panjang NIK dan format tanggal) serta memberi panduan singkat ke operator kecamatan." },
      { id: "e", text: "Mengirimkan imbauan lewat surat edaran agar operator kecamatan lebih teliti mengetik." },
    ],
    correct: "d",
    scores: { a: 3, b: 2, c: 1, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Memanfaatkan fitur TIK secara cerdas untuk mencegah kesalahan di hulu (validasi input otomatis + panduan operator) sehingga akurasi data meningkat dan waktu verifikasi terpangkas drastis. Poin 4 (E): Ada upaya koordinasi tetapi belum memperbaiki sistem input. Poin 3 (A): Kerja keras manual yang tidak menyelesaikan akar masalah. Poin 2 (B): Memperlambat bantuan tanpa solusi. Poin 1 (C): Menghapus data merugikan hak warga penerima bantuan.",
  },
  {
    id: "cpns26_tkp_tik_30",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pengelolaan Komentar & Disinformasi tentang Layanan di Media Sosial",
    question:
      "Akun media sosial resmi instansi Anda dibanjiri komentar warga yang bingung karena beredar poster palsu tentang syarat pendaftaran program bantuan yang berbeda dari aturan resmi. Sebagai pengelola kanal digital instansi, langkah terbaik adalah:",
    options: [
      { id: "a", text: "Mematikan kolom komentar di seluruh unggahan instansi supaya tidak ramai." },
      { id: "b", text: "Membiarkan saja sampai warga mengetahui sendiri saat datang ke kantor." },
      { id: "c", text: "Menghapus komentar warga yang bertanya dan memblokir akun mereka." },
      { id: "d", text: "Menjawab beberapa komentar satu per satu secara singkat tanpa membuat unggahan klarifikasi utama." },
      { id: "e", text: "Segera menerbitkan infografis klarifikasi resmi yang mudah dipahami dengan penanda informasi benar vs hoaks, menyematkannya di bagian atas kanal, serta membalas pertanyaan warga secara ramah dengan tautan resmi." },
    ],
    correct: "e",
    scores: { a: 2, b: 3, c: 1, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Merespons disinformasi layanan publik secara cepat, terstruktur, visual, dan proaktif di kanal resmi sambil tetap melayani pertanyaan warga dengan ramah. Poin 4 (D): Responsif tetapi jangkauannya sempit dan tidak mencegah kebingungan massal. Poin 3 (B): Pasif membiarkan warga dirugikan. Poin 2 (A) & Poin 1 (C): Menutup ruang komunikasi publik dan mencederai kepercayaan masyarakat.",
  },
  {
    id: "cpns26_tkp_tik_31",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penggunaan Perangkat Lunak Berlisensi Resmi",
    question:
      "Untuk mengedit video sosialisasi layanan publik, seorang rekan menawarkan memasang aplikasi bajakan dari situs tidak resmi pada komputer dinas karena anggaran langganan aplikasi berbayar belum tersedia. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menolak pemasangan perangkat lunak bajakan karena melanggar hukum dan berisiko malware, lalu menggunakan alternatif perangkat lunak legal/sumber terbuka (open source) yang disetujui tim TI sambil mengusulkan kebutuhan lisensi resmi." },
      { id: "b", text: "Menolak aplikasi bajakan dan menghentikan produksi video sosialisasi sampai tahun anggaran depan." },
      { id: "c", text: "Memasang aplikasi bajakan itu di komputer pribadi sendiri saja lalu memindahkan hasilnya ke kantor." },
      { id: "d", text: "Memasang aplikasi bajakan tersebut sementara lalu menghapusnya setelah video selesai." },
      { id: "e", text: "Memasang aplikasi bajakan di beberapa komputer kantor agar seluruh tim bisa ikut mengedit." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Patuh pada hukum hak kekayaan intelektual dan keamanan siber (aplikasi bajakan sering disisipi trojan/ransomware) sekaligus adaptif mencari solusi legal berbasis open source agar program tetap jalan. Poin 4 (B): Taat aturan namun kurang solutif menjaga produktivitas. Poin 3 (C), Poin 2 (D), dan Poin 1 (E): Tetap melanggar hukum dan membuka celah ancaman siber.",
  },
  {
    id: "cpns26_tkp_tik_32",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Transparansi Pelacakan Status Berkas (Tracking) bagi Pemohon",
    question:
      "Banyak warga berulang kali datang ke kantor atau menelepon hanya untuk menanyakan sampai tahap mana berkas izinnya diproses. Perbaikan berbasis TIK paling berdampak yang dapat Anda usulkan adalah:",
    options: [
      { id: "a", text: "Menambah petugas keamanan di pintu masuk agar warga tidak sering bertanya ke loket." },
      { id: "b", text: "Menyediakan fitur pelacakan status berkas daring (tracking) berbasis nomor resi/QR dan notifikasi otomatis tiap perubahan tahap sehingga proses transparan dan warga tidak perlu bolak-balik." },
      { id: "c", text: "Menempel daftar nama pemohon yang sudah selesai di mading kantor setiap hari Jumat." },
      { id: "d", text: "Meminta warga menunggu minimal 30 hari kerja baru boleh menghubungi kantor." },
      { id: "e", text: "Membuka nomor WhatsApp pribadi seluruh verifikator agar warga bebas menghubungi kapan saja." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 4, d: 2, e: 3 },
    discussion:
      "Poin 5 (B): Menerapkan layanan digital berbasis transparansi real-time (tracking nomor resi + notifikasi) yang memangkas biaya waktu warga, mengurangi antrean fisik, dan menutup celah pungli. Poin 4 (C): Ada upaya keterbukaan tetapi masih konvensional dan lambat. Poin 3 (E): Membebani privasi pegawai dan rawan transaksi di luar sistem. Poin 2 (D) & Poin 1 (A): Tidak responsif terhadap kebutuhan transparansi warga.",
  },
  {
    id: "cpns26_tkp_tik_33",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Verifikasi Keaslian Tautan Situs Pemerintah (.go.id)",
    question:
      "Anda menerima email berisi tautan pembaruan data kepegawaian yang menggunakan domain mirip situs resmi instansi tetapi berakhiran domain umum mencurigakan dan meminta pengisian kata sandi akun ASN. Tindakan paling tepat yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Langsung mengisi formulir tersebut agar data kepegawaian tidak terhapus." },
      { id: "b", text: "Meneruskan email tersebut ke grup kantor agar rekan lain juga segera memperbarui datanya." },
      { id: "c", text: "Tidak mengeklik tautan mencurigakan itu, memverifikasi alamat resmi (.go.id) langsung melalui portal terdaftar, dan melaporkan email phishing tersebut ke tim keamanan siber/TI untuk pemblokiran massal." },
      { id: "d", text: "Langsung menghapus email tersebut dari kotak masuk pribadi tanpa melapor ke tim TI." },
      { id: "e", text: "Mengeklik tautannya dulu untuk melihat tampilannya tanpa mengisi kata sandi." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Mengenali ciri serangan phishing/typosquatting domain, memverifikasi lewat kanal .go.id resmi, dan melapor ke tim TI agar domain berbahaya diblokir demi melindungi seluruh pegawai. Poin 4 (D): Aman untuk diri sendiri namun rekan lain masih berisiko terjebak. Poin 3 (E): Mengeklik tautan berbahaya tetap berisiko drive-by download/pelacakan. Poin 2 (B) & Poin 1 (A): Sangat membahayakan keamanan akun instansi.",
  },
  {
    id: "cpns26_tkp_tik_34",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Manajemen Hak Akses Setelah Mutasi Pegawai",
    question:
      "Seorang pegawai di unit Anda baru saja dimutasi ke instansi daerah lain pekan lalu, tetapi Anda melihat akunnya masih aktif memiliki hak akses penuh (admin) pada aplikasi database layanan unit Anda. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Membiarkannya tetap aktif agar sewaktu-waktu masih bisa dimintai bantuan teknis dari jauh." },
      { id: "b", text: "Menggunakan akun lama pegawai tersebut sebagai akun cadangan bersama bagi staf baru." },
      { id: "c", text: "Menunggu audit tahunan untuk membersihkan seluruh akun pegawai yang sudah pindah." },
      { id: "d", text: "Segera melaporkan dan mengajukan pencabutan/penyesuaian hak akses akun tersebut ke administrator TI sesuai prosedur offboarding serta mendokumentasikan serah terima tugas akses." },
      { id: "e", text: "Menghubungi pegawai yang sudah pindah itu secara pribadi untuk memintanya tidak membuka aplikasi lagi." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menerapkan prinsip least privilege dan tata kelola akses (IAM) secara prosedural segera setelah mutasi sehingga integritas data dan jejak audit sistem tetap terjaga. Poin 4 (E): Beritikad baik tetapi mengandalkan kepercayaan lisan bukan kontrol sistem. Poin 3 (C): Membiarkan celah keamanan terlalu lama. Poin 2 (A) & Poin 1 (B): Melanggar akuntabilitas akun personal dan keamanan data.",
  },
  {
    id: "cpns26_tkp_tik_35",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penanganan Error Sistem Saat Puncak Layanan",
    question:
      "Pada hari terakhir pendaftaran program beasiswa daerah, portal pendaftaran mengalami lonjakan trafik sehingga halaman unggah dokumen melambat dan memunculkan pesan galat bagi pendaftar. Sebagai koordinator operasional layanan, respons terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menutup situs tanpa pemberitahuan lalu membiarkan pendaftar mencari tahu sendiri." },
      { id: "b", text: "Menyalahkan pendaftar di media sosial karena baru mendaftar pada hari terakhir." },
      { id: "c", text: "Menunggu trafik turun sendiri di malam hari tanpa berkoordinasi dengan tim infrastruktur TI." },
      { id: "d", text: "Meminta tim TI menaikkan kapasitas server tanpa menyampaikan informasi apa pun kepada pendaftar." },
      { id: "e", text: "Segera berkoordinasi dengan tim TI untuk stabilisasi kapasitas server, menerbitkan pengumuman transparan tentang status pemulihan beserta saran berkala, dan mengusulkan perpanjangan waktu proporsional bila gangguan signifikan." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menggabungkan respons teknis cepat (eskalasi TI), komunikasi publik yang transparan untuk meredam kepanikan, dan perlindungan hak warga lewat opsi perpanjangan waktu yang adil. Poin 4 (D): Fokus teknis bagus tetapi pendaftar dibiarkan cemas tanpa informasi. Poin 3 (C): Kurang sigap menghadapi insiden layanan. Poin 2 (B) & Poin 1 (A): Tidak profesional dan merugikan masyarakat.",
  },
  {
    id: "cpns26_tkp_tik_36",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Etika Penggunaan Perangkat Dinas untuk Urusan Pribadi",
    question:
      "Laptop dinas yang dilengkapi akses jaringan internal instansi dibawa pulang untuk menyelesaikan laporan akhir pekan. Anak atau anggota keluarga meminta meminjam laptop tersebut untuk mengunduh gim dari situs gratis. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menolak secara lembut dengan menjelaskan bahwa perangkat dinas berisi data kerja yang harus dilindungi dari risiko virus, lalu meminjamkan perangkat pribadi atau alternatif hiburan lain." },
      { id: "b", text: "Menolak meminjamkannya dengan nada kesal tanpa memberi penjelasan." },
      { id: "c", text: "Meminjamkannya sebentar asalkan tidak membuka folder dokumen pekerjaan." },
      { id: "d", text: "Membuat akun tamu di laptop dinas lalu membiarkannya mengunduh gim dari situs gratis." },
      { id: "e", text: "Meminjamkannya bebas selama laptop dikembalikan sebelum hari Senin pagi." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menjaga ketat keamanan perangkat dinas dan jaringan instansi dari ancaman malware/pencurian data sekaligus berkomunikasi secara bijak di lingkungan keluarga. Poin 4 (B): Tegas menjaga perangkat, tetapi penyampaiannya kurang bijak. Poin 3 (C), Poin 2 (D), dan Poin 1 (E): Memaparkan perangkat dinas pada risiko perangkat lunak berbahaya dan kebocoran data.",
  },
  {
    id: "cpns26_tkp_tik_37",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pemanfaatan Repositori Dokumen Bersama untuk Versi Tunggal",
    question:
      "Penyusunan laporan lintas bidang sering kacau karena anggota tim mengirim ulang file revisi berkali-kali lewat grup pesan dengan nama 'Final_Revisi_Fix2' sehingga banyak bagian tertimpa. Solusi digital paling efektif yang Anda terapkan adalah:",
    options: [
      { id: "a", text: "Meminta semua anggota mencetak draf di kertas lalu menggabungkannya secara manual." },
      { id: "b", text: "Menyiapkan satu dokumen kolaborasi pada repositori awan resmi instansi dengan pengaturan hak edit, riwayat versi (version history), serta konvensi penamaan baku agar semua tim bekerja pada sumber tunggal." },
      { id: "c", text: "Menunjuk satu orang khusus untuk terus-menerus menggabungkan file yang dikirim di grup pesan." },
      { id: "d", text: "Meminta anggota tim menambahkan tanggal di akhir nama file setiap mengirim ulang di grup." },
      { id: "e", text: "Membiarkan setiap bidang mengirim laporan terpisah tanpa perlu digabungkan." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 3, d: 4, e: 1 },
    discussion:
      "Poin 5 (B): Memanfaatkan kolaborasi cloud resmi instansi dengan version control dan single source of truth sehingga mengurangi human error, mempercepat revisi, dan menjaga keamanan dokumen. Poin 4 (D): Merapikan penamaan tetapi masih rawan konflik versi. Poin 3 (C): Menimbulkan bottleneck pada satu orang. Poin 2 (A): Tidak efisien. Poin 1 (E): Mengabaikan kewajiban integrasi laporan.",
  },
  {
    id: "cpns26_tkp_tik_38",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Deteksi Indikasi Ransomware pada Komputer Kantor",
    question:
      "Saat membuka komputer kantor di pagi hari, beberapa file dokumen tiba-tiba berubah ekstensinya dan muncul jendela pop-up meminta pembayaran tebusan agar file bisa dibuka kembali. Langkah tanggap darurat pertama yang paling tepat Anda lakukan adalah:",
    options: [
      { id: "a", text: "Segera mengikuti petunjuk pembayaran tebusan memakai uang kas kecil agar data cepat kembali." },
      { id: "b", text: "Mencolokkan flashdisk ke komputer itu untuk mencoba menyelamatkan file yang tersisa lalu memindahkannya ke komputer rekan." },
      { id: "c", text: "Segera memutus koneksi jaringan (kabel LAN/Wi-Fi) komputer tersebut agar infeksi tidak menyebar ke server kantor, tidak membayar tebusan, dan langsung melapor ke tim keamanan siber/TI untuk isolasi serta pemulihan dari backup." },
      { id: "d", text: "Melakukan restart komputer berkali-kali dengan harapan pesan tebusan hilang sendiri." },
      { id: "e", text: "Mendiamkannya sampai jam istirahat sambil tetap terhubung ke jaringan lokal kantor." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Respons insiden ransomware yang tepat sesuai standar keamanan siber (BSSN): putus jaringan segera untuk mencegah perambatan lateral ke server instansi, jangan bayar tebusan, dan eskalasi cepat ke tim TI untuk pemulihan dari cadangan bersih. Poin 4 (D): Tidak menghentikan penyebaran jaringan tetapi tidak memperburuk lewat USB/pembayaran. Poin 3 (E): Memberi waktu malware menyebar ke seluruh LAN. Poin 2 (B): Menyebarkan infeksi lewat USB. Poin 1 (A): Membayar tebusan tidak menjamin pemulihan dan melanggar aturan keuangan negara.",
  },
  {
    id: "cpns26_tkp_tik_39",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Kualitas Data & Visualisasi Dasbor untuk Pimpinan",
    question:
      "Pimpinan meminta ringkasan tren pengaduan warga 6 bulan terakhir untuk rapat evaluasi siang ini, sementara data mentah yang tersedia berupa ribuan baris catatan aplikasi. Pemanfaatan TIK paling profesional yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Mengirimkan seluruh file mentah ribuan baris tersebut langsung kepada pimpinan agar dibaca sendiri." },
      { id: "b", text: "Membuat perkiraan angka kasar tanpa mengolah data mentah karena waktu dianggap terlalu singkat." },
      { id: "c", text: "Menyalin hanya 20 baris pengaduan terbaru sebagai perwakilan kondisi 6 bulan." },
      { id: "d", text: "Mengolah data dengan pivot/grafik ringkas yang menampilkan tren bulanan, kategori keluhan terbanyak, dan waktu penyelesaian rata-rata beserta 2 rekomendasi perbaikan konkret." },
      { id: "e", text: "Menyusun tabel angka total 6 bulan tanpa rincian tren atau kategori masalah." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Memanfaatkan kemampuan olah data TIK untuk menghasilkan ringkasan visual yang akurat, cepat dipahami pengambil keputusan, dan langsung disertai rekomendasi perbaikan layanan. Poin 4 (E): Akurat tetapi kurang tajam untuk analisis akar masalah. Poin 3 (C): Sampel terlalu kecil dan bias. Poin 2 (A): Membebani pimpinan dengan data mentah. Poin 1 (B): Mengarang angka melanggar integritas data.",
  },
  {
    id: "cpns26_tkp_tik_40",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Umpan Balik Pengguna untuk Penyempurnaan Aplikasi Publik",
    question:
      "Setelah aplikasi layanan daring baru di instansi Anda berjalan sebulan, rating pengguna di toko aplikasi menurun karena banyak warga mengeluhkan alur unggah foto KTP yang sering gagal di ponsel berspesifikasi rendah. Sikap adaptif terbaik Anda adalah:",
    options: [
      { id: "a", text: "Meminta pegawai instansi memberi ulasan bintang lima massal untuk menaikkan rating." },
      { id: "b", text: "Menyimpulkan warga kurang cakap teknologi sehingga tidak perlu mengubah aplikasi." },
      { id: "c", text: "Menyampaikan keluhan itu secara lisan saat rapat tanpa data jenis kegagalan yang dialami pengguna." },
      { id: "d", text: "Menjawab ulasan warga dengan permintaan maaf standar tanpa menindaklanjuti ke tim pengembang." },
      { id: "e", text: "Mengelompokkan pola kendala dari ulasan pengguna dan log eror, merekomendasikan kompresi gambar otomatis serta alur unggah ringan ke tim pengembang, dan memantau peningkatan keberhasilan unggah setelah pembaruan." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 4, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Menjadikan keluhan warga sebagai bahan perbaikan produk berbasis data (user-centered digital government), mengusulkan solusi teknis konkret bagi pengguna ponsel spesifikasi rendah, dan mengevaluasi dampaknya. Poin 4 (C): Menyampaikan isu ke forum namun belum didukung bukti data teknis. Poin 3 (D): Responsif di permukaan tanpa perbaikan akar masalah. Poin 2 (B): Menyalahkan masyarakat. Poin 1 (A): Memanipulasi ulasan melanggar integritas pelayanan publik.",
  },
];

export const CPNS_TKP_TIK_DIGITAL_QUESTIONS: QuestionItem[] = [
  ...CPNS_TKP_TIK_DIGITAL_BASE,
  ...CPNS_TKP_TIK_DIGITAL_EXPANSION,
];
