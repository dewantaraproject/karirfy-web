import type { QuestionItem } from "../../types";
import { CPNS_TKP_TIK_DIGITAL_EXPANSION } from "./cpnsTkpTikDigitalExpansion";

/**
 * Bank soal HOTS TKP TIK & Layanan Digital ASN (75 soal berbobot skala 1-5).
 * Rubrik pembobotan konsisten berbasis SPBE, UU PDP, keamanan informasi, dan layanan publik inklusif:
 * 5 = Adaptif pada teknologi/SPBE, patuh keamanan data (UU PDP/CSIRT/audit trail), inklusif kolaboratif, solutif sistemik.
 * 4 = Patuh aturan/keamanan atau responsif secara individu, namun parsial secara kolaborasi tim atau mitigasi sistemik.
 * 3 = Menjalankan langkah minimal/pasif, menunda, atau memilih jalan pintas prosedural ringan.
 * 2 = Mengutamakan kenyamanan jangka pendek dengan risiko tata kelola, silo data, atau hambatan akses.
 * 1 = Melanggar prinsip keamanan data/UU PDP, tata kelola SPBE, integritas jejak audit, atau hak layanan publik.
 */
const CPNS_TKP_TIK_DIGITAL_BASE: QuestionItem[] = [
  {
    id: "cpns26_tkp_tik_01",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Migrasi Sistem Arsip Elektronik (SPBE)",
    question:
      "Instansi Anda mewajibkan seluruh persuratan dinas beralih ke aplikasi arsip elektronik SPBE mulai bulan depan. Beberapa pegawai senior di bidang Anda masih kesulitan mengoperasikannya dan memilih menyusun surat secara manual agar tenggat tetap terkejar. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menyelesaikan persuratan Anda lewat aplikasi baru lebih awal sambil menyiapkan contoh surat digital bagi rekan satu bidang." },
      { id: "b", text: "Mengusulkan perpanjangan masa transisi manual selama satu triwulan hingga seluruh pelatihan tatap muka selesai digelar unit." },
      { id: "c", text: "Mengoperasikan aplikasi arsip SPBE lebih awal, menyusun panduan ringkas, serta mendampingi rekan senior secara kolaboratif." },
      { id: "d", text: "Membantu mengetik surat milik rekan senior secara manual sementara waktu agar target persuratan bulanan unit tetap terkejar." },
      { id: "e", text: "Mengusulkan pembagian peran tetap agar staf muda mengurus aplikasi digital sedangkan pegawai senior menangani arsip kertas." },
    ],
    correct: "c",
    scores: { a: 4, b: 3, c: 5, d: 2, e: 1 },
    discussion:
      "Poin 5 (C): Memadukan adopsi aplikasi SPBE lebih awal dengan panduan ringkas dan pendampingan rekan senior agar seluruh unit bermigrasi serentak. Poin 4 (A): Cepat beradaptasi dan menyiapkan contoh surat digital, namun belum mendampingi rekan senior yang masih terkendala teknis. Poin 3 (B): Berupaya menjaga ritme transisi, tetapi menunda adopsi wajib sembari menunggu pelatihan formal memperlambat migrasi SPBE. Poin 2 (D): Membantu pengetikan manual sementara justru menghambat kemandirian digital pegawai senior dan menciptakan kerja ganda. Poin 1 (E): Memisahkan peran digital dan kertas secara permanen bertentangan dengan mandat persuratan elektronik SPBE.",
  },
  {
    id: "cpns26_tkp_tik_02",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Keamanan Akun & Berbagi Kata Sandi",
    question:
      "Saat Anda sedang cuti di luar kota, seorang rekan kerja menelepon dan meminta kata sandi akun sistem kepegawaian Anda karena ia harus mengunduh data laporan mendadak bagi pimpinan, sedangkan akunnya belum diberi hak akses modul tersebut. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menolak berbagi kata sandi demi keutuhan jejak audit akun sambil mengarahkan permohonan akses sementara lewat admin TI." },
      { id: "b", text: "Memberikan sandi sementara lewat panggilan suara terpisah dengan kesepakatan segera menggantinya usai berkas laporan selesai diunduh." },
      { id: "c", text: "Menolak permintaan sandi sesuai SOP resmi, mencatat kronologi permintaan, lalu menyarankan unduhan ditunda hingga Anda masuk." },
      { id: "d", text: "Mengirim kredensial login lewat pesan terenkripsi agar laporan mendadak pimpinan cepat terpenuhi meski melalui akun personal." },
      { id: "e", text: "Menjaga kerahasiaan akun pribadi sembari meminta rekan mengecek apakah staf aktif lain di ruangan memiliki wewenang akses." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 4, d: 1, e: 3 },
    discussion:
      "Poin 5 (A): Menegakkan integritas jejak audit akun personal sekaligus menyediakan jalan keluar sah melalui permohonan akses sementara ke admin TI. Poin 4 (C): Patuh penuh terhadap larangan berbagi kredensial, tetapi menunda hingga cuti selesai belum membantu kebutuhan laporan mendesak via jalur sah. Poin 3 (E): Melindungi sandi pribadi, namun mengarahkan rekan ke staf lain tanpa kepastian kewenangan akses tetap menyisakan risiko tata kelola. Poin 2 (B): Berbagi kata sandi meski sementara dan segera diganti tetap merusak akuntabilitas identitas digital pada log sistem. Poin 1 (D): Mengirim kredensial akun kepegawaian melanggar kebijakan keamanan informasi instansi secara langsung.",
  },
  {
    id: "cpns26_tkp_tik_03",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Gangguan Aplikasi Antrean Daring",
    question:
      "Pada Senin pagi, aplikasi antrean daring di loket pelayanan mendadak mengalami gangguan server sehingga nomor panggil tidak muncul, sementara puluhan pemohon sudah memadati ruang tunggu dan mulai resah. Langkah terbaik yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Membagikan formulir penjadwalan ulang daring bagi pemohon yang berkenan kembali besok agar kepadatan ruang tunggu cepat reda." },
      { id: "b", text: "Menghentikan sementara pemanggilan loket sampai server pusat pulih guna menjaga ketertiban nomor pencatatan antrean digital." },
      { id: "c", text: "Menyaring berkas pemohon yang sudah lengkap, mencatat data kontak secara resmi, dan mengatur panggilan sesuai SOP sementara." },
      { id: "d", text: "Mencatat tiket gangguan pada portal bantuan TI agar teknisi segera bergerak sembari meminta petugas menenangkan ruang tunggu." },
      { id: "e", text: "Mengaktifkan antrean cadangan luring sesuai alur darurat sambil meminta estimasi pemulihan server ke tim TI bagi pemohon." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menjaga keberlanjutan layanan publik lewat aktivasi antrean luring darurat sekaligus memberi kepastian estimasi pemulihan kepada warga. Poin 4 (D): Cepat melaporkan gangguan ke TI dan menjaga ketertiban ruang tunggu, namun belum mengaktifkan antrean luring agar warga tetap terlayani. Poin 3 (C): Berupaya tetap melayani, tetapi mengubah urutan berdasar kelengkapan fisik menimbulkan ketidakadilan antrean bagi warga yang datang lebih awal. Poin 2 (A): Meminta pemohon kembali besok membebani waktu dan biaya masyarakat padahal antrean cadangan luring dapat segera dibuka. Poin 1 (B): Menghentikan layanan total saat mekanisme kontingensi tersedia menurunkan mutu dan kepercayaan publik.",
  },
  {
    id: "cpns26_tkp_tik_04",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Perlindungan Data Pribadi Pemohon",
    question:
      "Seorang kenalan dari perusahaan swasta menghubungi Anda dan meminta salinan daftar nomor telepon serta alamat pemohon izin usaha dari basis data instansi untuk kegiatan sosialisasi program pendanaan bisnisnya. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Membagikan nama usaha beserta nomor telepon pemohon dengan syarat perusahaan tidak memakainya untuk promosi komersial apa pun." },
      { id: "b", text: "Menolak penyerahan kontak pemohon berdasar UU PDP untuk menjaga privasi warga sekaligus mengarahkan jalur kemitraan resmi." },
      { id: "c", text: "Menyusun ringkasan sebaran usaha secara transparan, berkoordinasi singkat, lalu menyertakan sebagian kontak pemohon izin lama." },
      { id: "d", text: "Menyampaikan kepada kenalan tersebut bahwa Anda perlu meminta pertimbangan kepala seksi sebelum menentukan apakah data boleh diberi." },
      { id: "e", text: "Menolak permintaan daftar nomor telepon secara tegas agar kerahasiaan data usaha terjaga tanpa membuka daftar kontak mana pun." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 2, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Menegakkan asas pembatasan tujuan UU PDP secara tegas dan edukatif sekaligus mengarahkan pihak swasta ke jalur kerja sama resmi. Poin 4 (E): Berhasil melindungi kerahasiaan kontak pemohon, tetapi belum menjelaskan dasar regulasi UU PDP maupun kanal kemitraan yang sah. Poin 3 (D): Menunjukkan kehati-hatian hierarkis, padahal larangan menyerahkan data pribadi warga tanpa dasar hukum sudah jelas tanpa perlu menunda penolakan. Poin 2 (C): Nomor telepon pemohon lama tetap merupakan data pribadi yang dilarang diserahkan kepada pihak luar tanpa persetujuan. Poin 1 (A): Membagikan kontak pemohon secara langsung dengan perjanjian informal melanggar ketentuan UU PDP.",
  },
  {
    id: "cpns26_tkp_tik_05",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Deteksi Phishing Email Dinas",
    question:
      "Anda menerima surel berlogo mirip kementerian yang meminta pengisian NIP dan kata sandi portal ASN melalui tautan eksternal dalam 24 jam agar tunjangan kinerja tidak tertunda. Alamat pengirimnya memakai domain publik yang mencurigakan. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Membuka tautan tersebut lewat mode penyamaran peramban guna memastikan apakah halaman formulir berasal dari situs resmi instansi." },
      { id: "b", text: "Mencatat alamat domain mencurigakan tersebut sebelum menghapus surel dari kotak masuk pribadi agar tidak terklik tanpa sengaja." },
      { id: "c", text: "Memasukkan NIP terlebih dulu tanpa kata sandi, mengecek keaslian daftar tunjangan secara objektif, lalu berkoordinasi ke admin." },
      { id: "d", text: "Membiarkan tautan tertutup guna melindungi akun sambil melapor alamat pengirim ke tim CSIRT untuk peringatan unit." },
      { id: "e", text: "Meneruskan tangkapan layar beserta tautan surel ke grup pegawai untuk menanyakan apakah rekan lain menerima pesan yang sama." },
    ],
    correct: "d",
    scores: { a: 3, b: 4, c: 1, d: 5, e: 2 },
    discussion:
      "Poin 5 (D): Menerapkan respons insiden phishing secara utuh: tidak membuka tautan, melapor ke CSIRT untuk pemblokiran domain, dan memperingatkan rekan. Poin 4 (B): Berhasil melindungi akun pribadi dari jebakan phishing, tetapi gagal melapor ke TI sehingga pegawai lain tetap rentan menjadi korban. Poin 3 (A): Mode penyamaran peramban tidak melindungi perangkat dari skrip berbahaya atau pelacakan pada halaman phishing. Poin 2 (E): Meneruskan tautan phishing aktif ke grup pegawai memperbesar risiko terklik oleh rekan kerja lain. Poin 1 (C): Mengisi NIP pada halaman phishing sudah membocorkan identitas pegawai sebagai bahan serangan rekayasa sosial lanjutan.",
  },
  {
    id: "cpns26_tkp_tik_06",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Layanan Digital Inklusif bagi Lansia",
    question:
      "Setelah seluruh pengajuan dokumen dialihkan ke portal daring, seorang warga lansia datang ke loket karena tidak memiliki ponsel pintar dan kesulitan memahami alur formulir elektronik. Sikap pelayanan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Memberikan brosur panduan bergambar tata cara pendaftaran daring agar pemohon bisa meminta bantuan keluarga atau aparat kelurahan." },
      { id: "b", text: "Memandu pengisian formulir lewat perangkat kantor secara inklusif, menuntaskan permohonan, serta mengusulkan meja pendampingan." },
      { id: "c", text: "Menyampaikan dengan tertib bahwa ketentuan baru mewajibkan setiap pemohon mendaftar mandiri sebelum berkas diverifikasi petugas." },
      { id: "d", text: "Mengarahkan warga memakai jasa pengisian daring di pusat fotokopi dekat kantor supaya berkas elektroniknya segera terunggah." },
      { id: "e", text: "Membantu mengisikan formulir warga melalui perangkat loket hari ini agar berkas segera terproses sebelum jam layanan ditutup." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 1, d: 2, e: 4 },
    discussion:
      "Poin 5 (B): Menjamin hak layanan warga lansia saat itu juga melalui fasilitas kantor sekaligus menghadirkan solusi sistemik berupa meja pendampingan kelompok rentan. Poin 4 (E): Responsif membantu pemohon pada hari kejadian, namun belum mendorong perbaikan berkelanjutan bagi lansia lain yang datang tanpa pendamping. Poin 3 (A): Panduan bergambar belum menjawab hambatan utama pemohon yang tidak memiliki ponsel pintar maupun pendamping. Poin 2 (D): Mengarahkan warga ke jasa pihak luar menambah biaya masyarakat dan memaparkan data pribadi ke pihak tak berwenang. Poin 1 (C): Menerapkan aturan digital secara kaku justru menyingkirkan hak kelompok rentan atas pelayanan publik.",
  },
  {
    id: "cpns26_tkp_tik_07",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pemanfaatan Data & Automasi Laporan",
    question:
      "Setiap akhir bulan, tim Anda menghabiskan tiga hari kerja menyalin data manual dari 15 file laporan kecamatan ke satu berkas rekapitulasi yang kerap memicu salah hitung. Anda menguasai teknik penggabungan data otomatis di spreadsheet. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengunggah seluruh berkas laporan kecamatan ke situs penggabung tabel daring gratis agar penyusunan rekap selesai jauh lebih cepat." },
      { id: "b", text: "Menerapkan rumus rekap otomatis di lembar kerja bagian Anda, melakukan evaluasi akurasi secara sistematis, lalu melapor resmi." },
      { id: "c", text: "Menyampaikan catatan di rapat bahwa cara manual rawan salah hitung guna mengusulkan pengadaan aplikasi pelaporan baru terpisah." },
      { id: "d", text: "Mempertahankan alur penyalinan manual bersama tim dengan pemeriksaan silang dua kali supaya ketelitian angka rekap tetap terjaga." },
      { id: "e", text: "Merancang templat penggabungan otomatis teruji pada spreadsheet internal agar rekap 15 kecamatan tim tuntas akurat dengan panduan." },
    ],
    correct: "e",
    scores: { a: 1, b: 4, c: 2, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Menghadirkan otomasi internal yang aman, teruji bersama, dan dilengkapi panduan sehingga efisiensi rekap dinikmati seluruh unit secara berkelanjutan. Poin 4 (B): Adaptif meningkatkan akurasi kinerja individu, tetapi templat otomatis belum dibagikan agar rekan satu tim terbebas dari pekerjaan manual. Poin 3 (D): Menjaga ketelitian angka, namun mempertahankan proses manual berulang yang menyita tiga hari kerja setiap akhir bulan. Poin 2 (C): Mengusulkan aplikasi baru berbiaya tinggi padahal perbaikan lewat spreadsheet internal sudah efektif dan selaras moratorium aplikasi SPBE. Poin 1 (A): Mengunggah data dinas ke situs gratis tak terverifikasi mengancam kerahasiaan dan keamanan data instansi.",
  },
  {
    id: "cpns26_tkp_tik_08",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penyimpanan Dokumen Rahasia di Cloud Pribadi",
    question:
      "Karena kapasitas penyimpanan komputer kantor hampir penuh, seorang rekan menyarankan memindahkan seluruh arsip data kependudukan ke akun cloud pribadi gratis miliknya agar mudah diakses saat bekerja jarak jauh. Respons paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menolak pemindahan arsip ke cloud pribadi guna meminta tambahan kapasitas server internal melalui tim TI." },
      { id: "b", text: "Menyusun daftar berkas lama, berkoordinasi dalam evaluasi arsip unit, dan menghapus file lawas agar kapasitas ruang kembali lega." },
      { id: "c", text: "Menolak mengunggah berkas bagian Anda ke cloud pribadi agar data warga tetap berada pada komputer kerja lokal instansi." },
      { id: "d", text: "Mengusulkan setiap pegawai memakai akun cloud pribadi masing-masing agar dokumen bagiannya mudah dibuka saat kerja jarak jauh." },
      { id: "e", text: "Menyetujui pemakaian cloud pribadi sementara dengan syarat berkas kependudukan dikompresi memakai kata sandi sebelum diunggah." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 4, d: 1, e: 2 },
    discussion:
      "Poin 5 (A): Mencegah kebocoran data kependudukan di luar infrastruktur kendali instansi sekaligus menghadirkan solusi resmi penyimpanan bersama tim TI. Poin 4 (C): Disiplin mengamankan berkas sendiri, namun belum mencegah rekan mengunggah data unit maupun menyelesaikan persoalan penuhnya penyimpanan. Poin 3 (B): Menghapus arsip lama tanpa verifikasi jadwal retensi arsip (JRA) berisiko menghilangkan dokumen negara yang wajib dipertahankan. Poin 2 (E): Menempatkan data kependudukan di akun cloud pribadi melanggar tata kelola keamanan informasi dan UU PDP meski diberi kata sandi. Poin 1 (D): Memecah arsip negara ke akun pribadi tiap pegawai melanggar standar keamanan informasi instansi secara langsung.",
  },
  {
    id: "cpns26_tkp_tik_09",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Rapat Daring & Etika Kolaborasi Virtual",
    question:
      "Anda memimpin rapat koordinasi daring lintas provinsi dengan 40 peserta. Sepuluh menit sebelum mulai, koneksi internet kantor mendadak tidak stabil sementara bahan paparan belum dibagikan kepada peserta. Langkah paling sigap yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Menghubungi moderator pendamping unit lain agar forum tetap dibuka tepat waktu sementara Anda menstabilkan jaringan kantor." },
      { id: "b", text: "Tetap membuka rapat tepat jadwal, berkoordinasi secara profesional, dan menyalakan kamera penuh meski suara sesekali terputus." },
      { id: "c", text: "Mengumumkan penundaan rapat tiga puluh menit melalui ruang obrolan supaya peserta menunggu proses pemulihan koneksi kantor." },
      { id: "d", text: "Mengalihkan jaringan ke tethering cadangan sembari membagikan tautan paparan internal dan menunjuk co-host agar suara tetap jernih." },
      { id: "e", text: "Menjadwalkan ulang rapat lintas provinsi ke pekan depan lewat pengumuman singkat guna menghindari gangguan teknis berkala." },
    ],
    correct: "d",
    scores: { a: 4, b: 2, c: 3, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Menunjukkan kesiapan mitigasi teknis yang matang lewat jaringan cadangan, distribusi materi awal, dan co-host agar rapat 40 peserta tetap efektif. Poin 4 (A): Sigap memastikan forum tetap dibuka tepat waktu, tetapi belum mengamankan jaringan cadangan dan bahan paparan sebelum sesi dimulai. Poin 3 (C): Komunikatif kepada peserta, namun menunda rapat lintas provinsi menyita waktu banyak pihak sebelum mencoba koneksi cadangan. Poin 2 (B): Mempertahankan kamera saat bandwidth sempit justru memperburuk kejelasan suara dan mengganggu substansi rapat. Poin 1 (E): Membatalkan rapat besar mendadak tanpa mencoba mitigasi teknis mengganggu agenda koordinasi lintas wilayah.",
  },
  {
    id: "cpns26_tkp_tik_10",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pengelolaan Komplain Publik di Kanal Digital",
    question:
      "Di kanal pengaduan resmi SP4N-LAPOR!, masuk keluhan warga mengenai keterlambatan penerbitan surat rekomendasi di bidang Anda lengkap dengan nomor tiket dan bukti berkas. Sebagai petugas pengelola pengaduan, tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menuliskan penjelasan rinci bahwa antrean berkas minggu ini sedang melonjak tinggi sehingga warga dimohon menunggu giliran." },
      { id: "b", text: "Mengecek letak berkas di meja verifikasi, mencatat tiket sesuai SOP resmi, lalu menutup status laporan agar skor respons tinggi." },
      { id: "c", text: "Memeriksa posisi berkas ke bidang teknis untuk memberi info progres berbasis SLA kepada warga hingga surat rekomendasi terbit." },
      { id: "d", text: "Membalas tiket pengaduan dengan tanda terima penerimaan sistem guna memastikan berkas telah diteruskan ke pejabat bidang terkait." },
      { id: "e", text: "Mengumpulkan keluhan keterlambatan sejenis agar dibahas terpadu bersama pimpinan pada jadwal evaluasi mingguan bidang." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menjalankan manajemen pengaduan publik digital yang akuntabel melalui verifikasi faktual ke unit teknis, info SLA jelas, dan pemantauan hingga terbit. Poin 4 (D): Cepat merespons penerimaan tiket secara prosedural, namun belum menelusuri posisi riil berkas maupun kepastian waktu terbit bagi warga. Poin 3 (E): Menunggu rapat mingguan berisiko melewati batas waktu respons (SLA) pengaduan dan memperlama ketidakpastian pemohon. Poin 2 (A): Penjelasan defensif soal lonjakan antrean tanpa mengecek posisi berkas tidak menyelesaikan kendala warga. Poin 1 (B): Menutup status tiket pengaduan sebelum layanan benar-benar tuntas merupakan manipulasi kinerja pengaduan.",
  },
  {
    id: "cpns26_tkp_tik_11",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Celah Bug pada Aplikasi Layanan Baru",
    question:
      "Saat menguji fitur baru portal perizinan sebelum peluncuran publik, Anda menemukan bug yang memungkinkan pengguna melihat sebagian data berkas pemohon lain. Atasan berharap aplikasi tetap diluncurkan besok pagi sesuai jadwal seremoni. Sikap profesional Anda adalah:",
    options: [
      { id: "a", text: "Mengunggah tangkapan layar celah sistem pada forum komunitas pengembang terbuka demi mendapat masukan perbaikan sebelum tayang." },
      { id: "b", text: "Menyampaikan temuan uji coba secara lisan kepada panitia acara agar jadwal peluncuran diputuskan langsung oleh pihak vendor TI." },
      { id: "c", text: "Mengirimkan laporan teknis temuan bug kepada tim pengembang melalui surel dinas agar masuk daftar perbaikan versi berikutnya." },
      { id: "d", text: "Melaporkan celah tersebut ke pengembang sembari menyarankan peluncuran tetap berjalan sesuai acara dengan tambalan hari itu." },
      { id: "e", text: "Mendokumentasikan bukti bug secara objektif, berkoordinasi ke pimpinan dan pengembang, lalu mengusulkan tunda rilis hingga aman." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 4, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Menempatkan perlindungan data pribadi publik di atas agenda seremoni melalui bukti bug terstruktur, eskalasi ke pimpinan, dan penundaan rilis fitur rentan. Poin 4 (C): Tertib melapor ke tim pengembang secara tertulis, tetapi tanpa eskalasi urgensi ke pimpinan berisiko fitur bermasalah tetap lolos tayang. Poin 3 (D): Meluncurkan fitur dengan celah kebocoran data aktif tetap mengekspos berkas pemohon lain sejak jam pertama. Poin 2 (B): Menyerahkan keputusan risiko keamanan data publik sepenuhnya kepada vendor menunjukkan lemahnya akuntabilitas pemilik sistem. Poin 1 (A): Mempublikasikan celah keamanan secara terbuka sebelum ditambal mengundang eksploitasi pihak luar.",
  },
  {
    id: "cpns26_tkp_tik_12",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pemanfaatan AI Generatif secara Bertanggung Jawab",
    question:
      "Anda menyusun draf ringkasan kebijakan publik dan berencana memanfaatkan alat kecerdasan buatan (AI) generatif untuk membantu merapikan alur tulisan. Prinsip penggunaan TIK paling tepat dan aman yang Anda terapkan adalah:",
    options: [
      { id: "a", text: "Menghindari seluruh alat AI generatif sesuai SOP resmi, memeriksa kutipan secara sistematis, lalu menyunting naskah manual." },
      { id: "b", text: "Mengunggah naskah kebijakan internal beserta identitas penerima manfaat ke AI publik supaya hasil ringkasan keluar sangat rinci." },
      { id: "c", text: "Memakai AI sebatas menyunting bahasa teks non-rahasia tanpa data pribadi dengan pengecekan ulang fakta maupun dasar hukumnya." },
      { id: "d", text: "Memasukkan ringkasan capaian wilayah ke layanan AI publik agar struktur kerangka cepat jadi sebelum merapikan tata letak tulisan." },
      { id: "e", text: "Meminta staf lain merapikan naskah menggunakan alat AI pilihan mereka sementara Anda cukup membaca bagian simpulan akhirnya." },
    ],
    correct: "c",
    scores: { a: 4, b: 1, c: 5, d: 2, e: 3 },
    discussion:
      "Poin 5 (C): Menerapkan pemanfaatan AI yang adaptif sekaligus aman: hanya untuk materi non-sensitif tanpa PII disertai verifikasi manusia atas fakta dan dasar hukum. Poin 4 (A): Sangat aman terhadap kebocoran data dan halusinasi AI, namun menolak total menutup peluang efisiensi penyuntingan bahasa yang sah. Poin 3 (E): Mendelegasikan pemakaian AI tanpa verifikasi substansi penuh berisiko meloloskan kekeliruan data maupun kutipan regulasi. Poin 2 (D): Mengandalkan keluaran AI publik tanpa verifikasi angka dan aturan hukum rawan menghasilkan halusinasi kebijakan. Poin 1 (B): Mengunggah dokumen internal beserta identitas warga ke AI publik melanggar kerahasiaan dinas dan UU PDP.",
  },
  {
    id: "cpns26_tkp_tik_13",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pembaruan Perangkat & Kebersihan Siber",
    question:
      "Bagian keamanan TI mewajibkan pemasangan pembaruan sistem operasi (security patch) dan pembaruan agen antivirus (EDR) pada seluruh komputer kerja sebelum Jumat sore. Beberapa rekan mengeluh proses muat ulang menyita 15 menit di tengah padatnya loket. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menuntaskan pemasangan patch sistem operasi beserta antivirus di jeda layanan sambil membantu rekan satu bidang yang terkendala." },
      { id: "b", text: "Memastikan komputer kerja pribadi Anda selesai menerima pembaruan keamanan sebelum tenggat Jumat sore yang ditetapkan tim TI." },
      { id: "c", text: "Menjadwalkan pemasangan patch pada Jumat sore usai loket tutup, berkoordinasi resmi di unit, dan menjaga layanan tetap penuh." },
      { id: "d", text: "Menonaktifkan pengingat pembaruan otomatis selama pekan padat supaya kinerja komputer pelayanan tidak melambat saat memproses berkas." },
      { id: "e", text: "Mengusulkan ke bagian TI agar kewajiban pembaruan sistem didahulukan bagi pengelola keuangan terlebih dulu demi kelancaran loket." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 1, e: 2 },
    discussion:
      "Poin 5 (A): Menyadari ketahanan siber instansi bergantung pada perlindungan merata sehingga segera mematuhi patch tanpa mengganggu layanan sambil membantu rekan. Poin 4 (B): Disiplin memenuhi kewajiban pembaruan keamanan pada perangkat sendiri, tetapi belum membantu rekan yang mengalami kendala teknis. Poin 3 (C): Mematuhi batas waktu, namun menunda hingga akhir tenggat memperpanjang jendela kerentanan perangkat loket terhadap eksploitasi. Poin 2 (E): Mengecualikan sebagian unit membuka titik masuk peretasan ke seluruh jaringan kantor. Poin 1 (D): Mematikan pembaruan keamanan perangkat dinas secara langsung melemahkan pertahanan siber instansi.",
  },
  {
    id: "cpns26_tkp_tik_14",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Digitalisasi Tanpa Memutus Akses Daerah Minim Sinyal",
    question:
      "Unit Anda merancang sistem pelaporan bulanan berbasis web untuk seluruh puskesmas di kabupaten, termasuk 6 puskesmas di wilayah pegunungan yang sinyalnya kerap terputus. Usulan rancangan TIK paling tepat yang Anda sampaikan adalah:",
    options: [
      { id: "a", text: "Mempertahankan pengiriman rekap cetak lewat kurir kecamatan bagi seluruh puskesmas hingga proyek jaringan selesai dibangun." },
      { id: "b", text: "Mengusulkan formulir ringan berfitur luring dengan sinkronisasi otomatis saat sinyal stabil disertai pendampingan bagi operator." },
      { id: "c", text: "Memberlakukan input daring waktu nyata, berkoordinasi resmi tiap bulan, serta menetapkan tenggat disiplin agar operator cari sinyal." },
      { id: "d", text: "Menetapkan jadwal unggah berkala di kantor kecamatan terdekat tiap akhir bulan agar laporan enam puskesmas tetap masuk portal." },
      { id: "e", text: "Mengecualikan sementara enam puskesmas pegunungan dari kewajiban laporan bulanan sampai menara jaringan baru resmi beroperasi." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 2, d: 4, e: 1 },
    discussion:
      "Poin 5 (B): Menghadirkan arsitektur teknologi tepat guna (offline-first dan sinkronisasi otomatis) yang menjawab kendala sinyal lapangan secara inklusif. Poin 4 (D): Menjaga kelengkapan data digital dari seluruh wilayah, tetapi membebani mobilisasi tenaga kesehatan secara rutin padahal fitur luring tersedia. Poin 3 (A): Mempertahankan metode kertas bagi semua puskesmas menghambat kemajuan digitalisasi wilayah yang sudah bersinyal baik. Poin 2 (C): Memaksakan input daring waktu nyata tanpa solusi teknis mengabaikan keterbatasan infrastruktur wilayah pegunungan. Poin 1 (E): Mengecualikan enam puskesmas pegunungan memutus akuntabilitas pemantauan layanan kesehatan masyarakat.",
  },
  {
    id: "cpns26_tkp_tik_15",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Verifikasi Dokumen Tanda Tangan Elektronik (TTE)",
    question:
      "Seorang pemohon menyerahkan surat rekomendasi berbentuk PDF berkode QR Tanda Tangan Elektronik (TTE), sekaligus membawa salinan cetak yang tanggal berlakunya tampak berbeda. Langkah verifikasi paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menggunakan salinan cetak berstempel basah sebagai dasar pemrosesan utama karena berkas fisik dinilai lebih lazim pada arsip unit." },
      { id: "b", text: "Menolak seluruh berkas di loket sambil menyampaikan bahwa perbedaan tanggal menunjukkan adanya ketidakwajaran pada dokumen." },
      { id: "c", text: "Menerima kedua berkas secara proaktif, mencatat selisih tanggal secara transparan, lalu memprosesnya agar antrean cepat berjalan." },
      { id: "d", text: "Memverifikasi sertifikat TTE berkas PDF asli lewat validator resmi guna memastikan keutuhan sebelum mengonfirmasi selisih." },
      { id: "e", text: "Menahan pemrosesan sementara agar pemohon mengurus surat konfirmasi ulang dari instansi penerbit sebelum mengajukan berkas lagi." },
    ],
    correct: "d",
    scores: { a: 2, b: 3, c: 1, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Memanfaatkan keunggulan kriptografi TTE lewat validator resmi pada dokumen elektronik asli secara objektif sebelum mengklarifikasi selisih versi cetak. Poin 4 (E): Berhati-hati menjaga keabsahan dokumen, namun membebani warga mengulang pengurusan padahal pengecekan validator TTE bisa dilakukan cepat di tempat. Poin 3 (B): Menolak sebelum memverifikasi bukti kriptografi dan menyinggung ketidakwajaran di loket kurang tepat secara etika pelayanan. Poin 2 (A): Mengutamakan salinan cetak dibanding dokumen elektronik tersertifikasi keliru menurut tata kelola SPBE. Poin 1 (C): Memproses berkas yang terindikasi berbeda tanpa verifikasi keabsahan berisiko meloloskan dokumen yang telah diubah.",
  },
  {
    id: "cpns26_tkp_tik_16",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Dashboard Kinerja & Transparansi Data",
    question:
      "Anda ditugaskan menyajikan perkembangan realisasi program bulanan untuk rapat pimpinan. Selama ini data dikirim sebagai tabel mentah puluhan halaman sehingga pimpinan kesulitan mengenali unit yang tertinggal. Inisiatif terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengirimkan tabel mentah seperti bulan lalu sembari menanyakan kepada pimpinan apakah dibutuhkan pembaruan format laporan." },
      { id: "b", text: "Meringkas seluruh laporan menjadi satu halaman narasi evaluatif singkat tanpa rincian angka per unit agar waktu rapat lebih hemat." },
      { id: "c", text: "Menampilkan grafik unit bercapaian tertinggi pada paparan utama sembari menempatkan daftar unit tertinggal di berkas terpisah." },
      { id: "d", text: "Menyusun dasbor visual capaian dan tren secara transparan, menyoroti unit prioritas, serta melampirkan data sumber lengkap." },
      { id: "e", text: "Melampirkan tabel data lengkap sesuai format bulan lalu sambil menandai baris unit di bawah target memakai warna sorotan khusus." },
    ],
    correct: "d",
    scores: { a: 3, b: 2, c: 1, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Mengolah data mentah menjadi visualisasi kinerja yang tajam dan berimbang sekaligus menjaga keterlacakan data sumber agar keputusan akurat. Poin 4 (E): Memberi penanda warna membantu pembacaan tabel, namun belum seefektif ringkasan tren dan dasbor kinerja bagi pimpinan. Poin 3 (A): Menunggu arahan tanpa langsung menghadirkan perbaikan format kurang menunjukkan inisiatif literasi data. Poin 2 (B): Menghilangkan angka per unit mengurangi ketepatan analisis evaluasi berbasis bukti. Poin 1 (C): Menyisihkan unit bermasalah dari paparan utama mengurangi objektivitas dan keterbukaan laporan kinerja.",
  },
  {
    id: "cpns26_tkp_tik_17",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Etika Berbagi Dokumen di Grup Pesan",
    question:
      "Anda baru memotret formulir pendaftaran pemohon berisi NIK, alamat rumah, dan nomor rekening untuk keperluan verifikasi internal. Agar data tersebut sampai aman kepada verifikator di gedung lain, cara paling tepat adalah:",
    options: [
      { id: "a", text: "Mengunggah berkas pemohon lewat sistem internal terenkripsi khusus verifikator lalu menghapus salinan sementara di galeri ponsel." },
      { id: "b", text: "Mengunggah berkas ke tautan penyimpanan awan terbuka tanpa login agar verifikator di gedung lain dapat langsung membukanya." },
      { id: "c", text: "Mengirim foto formulir lewat pesan pribadi terenkripsi, berkoordinasi resmi ke verifikator, lalu memastikan data tetap aman." },
      { id: "d", text: "Menyimpan hasil cetak formulir pada map fisik tertutup untuk dititipkan lewat kurir internal gedung menuju meja verifikator." },
      { id: "e", text: "Mengirim berkas tersebut ke grup koordinasi bidang agar seluruh anggota tim verifikasi dapat segera memantau permohonan warga." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 4, d: 3, e: 2 },
    discussion:
      "Poin 5 (A): Mematuhi prinsip akses minimal pada infrastruktur resmi terenkripsi sekaligus menerapkan higiene data dengan menghapus salinan dari perangkat pribadi. Poin 4 (C): Membatasi penerima lebih aman daripada grup besar, namun pengiriman lewat pesan pribadi dan salinan galeri tetap rawan kebocoran. Poin 3 (D): Menghindari paparan kanal pesan, tetapi lambat dan tidak memanfaatkan alur sistem elektronik aman yang sudah tersedia. Poin 2 (E): Menyebarkan data NIK dan nomor rekening ke grup bidang melanggar asas pembatasan akses data pribadi. Poin 1 (B): Tautan awan terbuka tanpa autentikasi mengekspos data pribadi warga ke internet terbuka.",
  },
  {
    id: "cpns26_tkp_tik_18",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penyesuaian Standar Layanan Informasi Website",
    question:
      "Anda menyadari halaman syarat layanan di website resmi instansi masih menampilkan formulir tahun lalu yang sudah tidak berlaku, sehingga banyak warga datang membawa berkas keliru. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengirim pemberitahuan tertulis kepada subbagian humas bahwa tautan formulir situs sudah usang agar segera diperiksa pengelola." },
      { id: "b", text: "Menyiapkan formulir cetak versi baru secara proaktif, berdialog santun dengan warga, dan membantu pengisian ulang di loket." },
      { id: "c", text: "Mengunggah formulir baru di akun media sosial komunitas warga supaya pemohon memperoleh berkas benar sambil menunggu situs diperbarui." },
      { id: "d", text: "Menyarankan warga yang datang agar selalu mengonfirmasi syarat layanan lewat telepon kantor sebelum membawa berkas ke loket." },
      { id: "e", text: "Menyiapkan formulir terbaru terverifikasi bagi humas untuk pembaruan situs web sambil memasang pengumuman sementara di loket." },
    ],
    correct: "e",
    scores: { a: 4, b: 3, c: 2, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Mempercepat perbaikan akar masalah dengan menyerahkan materi siap tayang ke pengelola web resmi sekaligus memasang info transisi di loket. Poin 4 (A): Sudah cepat melapor ke pengelola situs, tetapi melampirkan formulir terverifikasi langsung akan jauh mempercepat pembaruan. Poin 3 (B): Membantu pemohon yang sudah terlanjur datang, namun tidak menutup sumber informasi usang di situs resmi instansi. Poin 2 (C): Menyebarkan formulir lewat kanal non-resmi membingungkan masyarakat dan rawan ditiru pihak tidak bertanggung jawab. Poin 1 (D): Membebankan kewajiban konfirmasi ke warga alih-alih memperbaiki informasi resmi di laman instansi.",
  },
  {
    id: "cpns26_tkp_tik_19",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penggunaan Flashdisk Tidak Dikenal di Komputer Dinas",
    question:
      "Seorang pemohon layanan menyerahkan flashdisk pribadinya dan meminta Anda mencolokkannya langsung ke komputer loket yang terhubung ke server utama untuk mencetak berkas permohonan. Prosedur keamanan TIK terbaik yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Menyalin berkas dari flashdisk ke folder lokal komputer loket agar mudah dicetak ulang apabila terjadi kesalahan cetak dokumen." },
      { id: "b", text: "Menolak pemasangan flashdisk sesuai aturan keamanan perangkat sembari meminta pemohon membawa salinan cetak berkas sendiri." },
      { id: "c", text: "Menolak pemasangan flashdisk di komputer jaringan utama guna mengarahkan unggah lewat kanal resmi atau perangkat isolasi." },
      { id: "d", text: "Mencolokkan flashdisk sebentar sesuai prinsip solutif, menutup aplikasi server sementara, lalu segera mencabutnya usai cetak." },
      { id: "e", text: "Memindai flashdisk pemohon terlebih dulu memakai antivirus komputer loket sebelum membuka folder berkas untuk dicetak petugas." },
    ],
    correct: "c",
    scores: { a: 1, b: 4, c: 5, d: 2, e: 3 },
    discussion:
      "Poin 5 (C): Melindungi jaringan server instansi dari risiko malware media USB asing sekaligus tetap membantu warga lewat jalur unggah resmi atau perangkat isolasi. Poin 4 (B): Patuh penuh pada kebijakan keamanan perangkat, tetapi kurang membantu pemohon menemukan jalur pengiriman berkas yang cepat. Poin 3 (E): Mencolokkan USB asing ke komputer yang tersambung jaringan utama tetap berisiko infeksi sebelum pemindaian selesai. Poin 2 (D): Risiko penularan malware ke jaringan tetap tinggi meski flashdisk hanya terpasang sebentar. Poin 1 (A): Memaparkan jaringan utama pada malware sekaligus menyimpan data pribadi warga secara tidak semestinya pada komputer loket.",
  },
  {
    id: "cpns26_tkp_tik_20",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pembelajaran Mandiri Fitur Sistem Baru",
    question:
      "Instansi meluncurkan modul analitik baru untuk memantau capaian anggaran secara waktu nyata, tetapi jadwal sosialisasi untuk unit Anda baru tersedia dua pekan lagi sementara laporan triwulanan dibutuhkan pekan depan. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Meminta bantuan staf unit lain yang sudah mengikuti sosialisasi untuk mengerjakan penarikan data anggaran bidang Anda pekan ini." },
      { id: "b", text: "Mempelajari panduan modul baru di ruang latihan sandbox bersama helpdesk TI untuk membagikan catatan ringkas bagi rekan tim." },
      { id: "c", text: "Menyusun laporan triwulanan memakai format lama terlebih dulu sembari mengajukan permintaan percepatan sosialisasi ke panitia TI." },
      { id: "d", text: "Mempelajari panduan resmi secara mandiri agar laporan anggaran bagian Anda selesai tepat waktu sebelum jadwal sosialisasi tiba." },
      { id: "e", text: "Menguji berbagai tombol secara proaktif, berkoordinasi singkat, dan melakukan simulasi angka langsung pada akun produksi aktif." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 3, d: 4, e: 1 },
    discussion:
      "Poin 5 (B): Memadukan kemandirian belajar digital secara aman lewat panduan, sandbox, dan helpdesk dengan berbagi pengetahuan ke rekan satu tim. Poin 4 (D): Proaktif belajar mandiri dan menjaga ketepatan tenggat pribadi, namun belum memakai sandbox aman maupun berbagi catatan ke rekan bidang. Poin 3 (C): Berupaya menjaga tenggat laporan, tetapi belum mengambil inisiatif mempelajari panduan resmi untuk beralih ke modul baru. Poin 2 (A): Mengandalkan unit lain mengerjakan tugas inti menghambat penguasaan sistem di bidang sendiri. Poin 1 (E): Mengubah angka simulasi pada akun produksi aktif berisiko merusak integritas data anggaran resmi instansi.",
  },
  {
    id: "cpns26_tkp_tik_21",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penggunaan Wi-Fi Publik saat Mengakses Sistem Dinas",
    question:
      "Saat melakukan perjalanan dinas, Anda perlu segera meninjau dokumen data kepegawaian di portal internal instansi dari sebuah kafe yang hanya menyediakan Wi-Fi publik terbuka tanpa kata sandi. Tindakan paling tepat dan aman yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Mengakses portal internal lewat Wi-Fi kafe sambil menyimpan kata sandi otomatis agar peninjauan dokumen tidak sering terputus." },
      { id: "b", text: "Mengakses portal melalui Wi-Fi kafe menggunakan mode penyamaran peramban supaya riwayat halaman tidak tersimpan pada perangkat." },
      { id: "c", text: "Menunda peninjauan berkas hingga kembali ke kantor tiga hari lagi agar seluruh data kepegawaian terlindungi dari Wi-Fi publik." },
      { id: "d", text: "Memakai tethering seluler pribadi dan VPN resmi instansi, meninjau berkas secukupnya, lalu segera keluar dari sesi portal." },
      { id: "e", text: "Meminta rekan di kantor membacakan poin penting dokumen kepegawaian melalui sambungan telepon sambil mencatatnya di buku kerja." },
    ],
    correct: "d",
    scores: { a: 1, b: 3, c: 4, d: 5, e: 2 },
    discussion:
      "Poin 5 (D): Menjaga kontinuitas tugas mendesak dengan protokol keamanan jaringan tepat (tethering pribadi, VPN resmi, dan logout) guna mencegah penyadapan Wi-Fi publik. Poin 4 (C): Sangat berhati-hati menjaga kerahasiaan data, namun menunda pekerjaan mendesak tiga hari padahal jalur aman lewat tethering dan VPN tersedia. Poin 3 (B): Mode penyamaran hanya mencegah riwayat lokal, bukan mengenkripsi lalu lintas data pada jaringan publik terbuka. Poin 2 (E): Membacakan data kepegawaian lewat telepon di kafe tetap rawan didengar pihak luar. Poin 1 (A): Login ke portal dinas di Wi-Fi terbuka sambil menyimpan kredensial membuka risiko pengambilalihan akun.",
  },
  {
    id: "cpns26_tkp_tik_22",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Aktivasi Autentikasi Dua Faktor (2FA) Akun Layanan",
    question:
      "Tim keamanan siber instansi mewajibkan seluruh pegawai mengaktifkan autentikasi dua faktor (2FA) pada akun surel dan aplikasi keuangan dalam 3 hari, namun beberapa rekan senior merasa prosesnya rumit. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mengaktifkan 2FA pada seluruh akun pribadi lebih awal, mengikuti SOP resmi secara disiplin, lalu melaporkan kepatuhan ke TI." },
      { id: "b", text: "Mengaktifkan 2FA pada akun kerja pribadi sejak hari pertama sambil mendampingi rekan senior memasang aplikasi autentikator." },
      { id: "c", text: "Menunggu hingga hari ketiga sambil memantau apakah aplikasi autentikator berjalan lancar pada perangkat pegawai di unit lain." },
      { id: "d", text: "Menyarankan pemakaian satu ponsel dinas bersama untuk menerima kode OTP seluruh pegawai bidang supaya login terasa lebih ringkas." },
      { id: "e", text: "Mengusulkan kepada tim TI agar kewajiban 2FA diprioritaskan dulu bagi operator keuangan sembari memberi masa penyesuaian." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 2, d: 1, e: 3 },
    discussion:
      "Poin 5 (B): Memadukan kepatuhan cepat pada standar keamanan 2FA dengan pendampingan kolaboratif bagi rekan senior agar perlindungan unit merata. Poin 4 (A): Patuh dan tertib secara individu, tetapi belum ikut mengatasi kendala teknis rekan senior sehingga titik lemah di unit masih ada. Poin 3 (E): Mengecualikan sebagian pegawai sementara tetap menyisakan celah peretasan akun berhak akses. Poin 2 (C): Menunda aktivasi sampai hari terakhir memperpanjang risiko penyalahgunaan kredensial pegawai. Poin 1 (D): Berbagi satu ponsel penerima OTP merusak prinsip autentikasi personal dan akuntabilitas identitas.",
  },
  {
    id: "cpns26_tkp_tik_23",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pencegahan Kebocoran Data pada Layanan Pengaduan Daring",
    question:
      "Saat hendak mempublikasikan rekap tindak lanjut pengaduan masyarakat di situs resmi sebagai wujud keterbukaan informasi, Anda melihat tabel staf masih memuat kolom NIK, nomor telepon, dan alamat lengkap pelapor. Tindakan paling tepat adalah:",
    options: [
      { id: "a", text: "Mengonversi tabel tersebut ke format PDF terkunci tanpa fitur salin teks sebelum ditayangkan supaya datanya sulit disalin pihak luar." },
      { id: "b", text: "Menghapus kolom NIK beserta alamat pelapor pada berkas bulan ini agar penayangan rekap pengaduan di situs tetap tepat waktu." },
      { id: "c", text: "Menayangkan seluruh kolom tabel pengaduan apa adanya sebagai wujud keterbukaan penuh bahwa laporan masyarakat telah ditindaklanjuti." },
      { id: "d", text: "Menahan publikasi rekap pengaduan secara resmi, berkoordinasi dengan bagian hukum, dan menunggu pedoman keterbukaan terbaru." },
      { id: "e", text: "Menyamarkan seluruh data pribadi pelapor sesuai UU PDP sebelum menayangkan ringkasan status dengan pembaruan templat ekspor unit." },
    ],
    correct: "e",
    scores: { a: 2, b: 4, c: 1, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Menyeimbangkan keterbukaan informasi publik dengan UU PDP sekaligus membenahi templat ekspor unit agar kebocoran serupa tidak berulang. Poin 4 (B): Berhasil melindungi data pribadi pelapor pada publikasi kali ini, namun belum memperbaiki templat ekspor sehingga risiko kekeliruan masih terulang bulan depan. Poin 3 (D): Menunda publikasi mengurangi pemenuhan hak transparansi publik padahal kolom data pribadi dapat langsung dibersihkan sebelum tayang. Poin 2 (A): Mengunci fitur salin PDF tidak menyembunyikan tampilan visual NIK dan alamat pelapor sehingga tetap melanggar UU PDP. Poin 1 (C): Mempublikasikan identitas lengkap pelapor ke situs terbuka melanggar kerahasiaan data pribadi warga.",
  },
  {
    id: "cpns26_tkp_tik_24",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Aksesibilitas Portal Layanan bagi Penyandang Disabilitas",
    question:
      "Anda terlibat dalam perancangan ulang portal perizinan daring instansi. Saat uji coba, pengguna tunanetra yang memakai pembaca layar (screen reader) kesulitan karena tombol hanya berupa ikon tanpa teks alternatif dan kontras warna rendah. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Memprioritaskan pembenahan teks alternatif ikon beserta navigasi papan ketik untuk diuji ulang bersama pemohon tunanetra." },
      { id: "b", text: "Mempertahankan desain antarmuka saat ini terlebih dulu karena mayoritas statistik pemohon portal dinilai belum memakai pembaca layar." },
      { id: "c", text: "Mencatat temuan hambatan pembaca layar tersebut ke dalam daftar rencana pengembangan tahap berikutnya usai peluncuran versi utama." },
      { id: "d", text: "Menyusun panduan pendaftaran inklusif bagi pendamping keluarga, berkoordinasi dengan loket, serta membagikannya secara resmi." },
      { id: "e", text: "Menambahkan tombol panggilan cepat dan nomor layanan bantuan khusus pada halaman depan agar pemohon tunanetra terbantu segera." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 3, d: 2, e: 4 },
    discussion:
      "Poin 5 (A): Mewujudkan standar aksesibilitas digital WCAG pada akar kendala teknis sekaligus melibatkan langsung penyandang disabilitas dalam pengujian ulang. Poin 4 (E): Menyediakan saluran bantuan alternatif yang responsif, namun belum menghadirkan kemandirian akses langsung bagi pemohon tunanetra. Poin 3 (C): Menunda pembenahan dasar aksesibilitas berarti memperpanjang hambatan kesetaraan layanan publik. Poin 2 (D): Mengandalkan pendamping keluarga mengurangi kemandirian dan privasi data pribadi warga disabilitas. Poin 1 (B): Membiarkan hambatan aksesibilitas dengan alasan porsi pengguna sedikit bersifat diskriminatif.",
  },
  {
    id: "cpns26_tkp_tik_25",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penanganan Serangan Rekayasa Sosial (Social Engineering) lewat Telepon",
    question:
      "Seseorang menelepon ke meja kerja Anda mengaku dari pusat data kementerian dan meminta Anda segera membacakan kode verifikasi (OTP) yang baru masuk ke ponsel dinas dengan alasan pemeliharaan darurat server. Langkah paling tepat adalah:",
    options: [
      { id: "a", text: "Meminta penelepon mengirim surat tugas resmi ke surel dinas, mencatat nomor penelepon, dan menunggu evaluasi verifikasi tertulis." },
      { id: "b", text: "Menanyakan nomor induk pegawai beserta nama atasan penelepon terlebih dahulu untuk menilai apakah permintaannya dapat dipercaya." },
      { id: "c", text: "Menolak membacakan kode OTP dengan memutus panggilan telepon untuk mengecek ke helpdesk TI sekaligus melapor modus penipuan." },
      { id: "d", text: "Menolak memberikan kode OTP lalu segera mengakhiri panggilan telepon tersebut demi menjaga keamanan akun dinas milik Anda sendiri." },
      { id: "e", text: "Membacakan kode OTP setelah penelepon berjanji mengirimkan berita acara pemeliharaan darurat server melalui saluran surel kantor." },
    ],
    correct: "c",
    scores: { a: 3, b: 2, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Menerapkan verifikasi lintas kanal (out-of-band) dan kesadaran siber kolektif: menolak OTP, mengecek helpdesk resmi, serta melapor rekayasa sosial. Poin 4 (D): Berhasil melindungi akun pribadi secara cepat, tetapi tidak melapor sehingga pelaku tetap leluasa menyasar pegawai lain. Poin 3 (A): Membuka interaksi lanjutan via surel tetap rawan pancingan phishing padahal tim TI resmi tidak pernah meminta kode OTP. Poin 2 (B): Nama atasan dan NIP mudah dipalsukan atau diambil dari direktori publik sehingga bukan bukti keaslian. Poin 1 (E): Membacakan kode OTP langsung menyerahkan kendali akun dinas kepada penyerang.",
  },
  {
    id: "cpns26_tkp_tik_26",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Integrasi Data Lintas Unit untuk Mengurangi Duplikasi Berkas",
    question:
      "Warga sering mengeluhkan kewajiban mengunggah ulang pindaian dokumen identitas yang sama pada tiga aplikasi berbeda di lingkungan pemerintah daerah Anda. Sebagai analis sistem layanan, langkah inovatif paling tepat yang Anda dorong adalah:",
    options: [
      { id: "a", text: "Menugaskan operator loket mengunduh berkas dari aplikasi pertama guna mengunggahnya ulang ke dua aplikasi lain untuk warga." },
      { id: "b", text: "Mengusulkan interoperabilitas data antaraplikasi sesuai SPBE dan kontrol akses resmi, serta verifikasi tunggal yang transparan." },
      { id: "c", text: "Menambahkan panduan kompresi berkas pada ketiga aplikasi agar pemohon lebih mudah menyesuaikan ukuran file sebelum mengunggah." },
      { id: "d", text: "Membuka folder penyimpanan bersama berisi pindaian identitas warga agar setiap staf dinas dapat mengambilnya secara langsung." },
      { id: "e", text: "Menjelaskan lewat laman bantuan bahwa setiap dinas wajib menyimpan salinan identitas terpisah demi kelengkapan arsip unit." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 4, d: 1, e: 2 },
    discussion:
      "Poin 5 (B): Mendorong interoperabilitas SPBE dan Satu Data Indonesia berbasis kontrol akses aman sehingga warga cukup memverifikasi berkas sekali. Poin 4 (C): Membantu kenyamanan teknis pengunggahan, namun belum menghapus kewajiban mengulang berkas yang sama pada tiga aplikasi terpisah. Poin 3 (A): Memindahkan beban ke petugas secara manual tidak efisien dan rentan kesalahan penyalinan data. Poin 2 (E): Mempertahankan silo birokrasi antarunit layanan tanpa membenahi integrasi sistem. Poin 1 (D): Folder bersama tanpa pembatasan hak akses melanggar prinsip akses minimal dan UU PDP.",
  },
  {
    id: "cpns26_tkp_tik_27",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pencadangan (Backup) & Pemulihan Data Penting",
    question:
      "Komputer utama di unit pelayanan Anda yang menyimpan ratusan dokumen rancangan laporan anggaran mulai menunjukkan tanda kerusakan hard disk, sementara jadwal pencadangan rutin belum berjalan tertib. Tindakan paling tepat yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Menyalin dokumen penting unit ke flashdisk pribadi berkapasitas besar agar mudah dikembalikan saat perangkat selesai diservis." },
      { id: "b", text: "Mencetak seluruh rancangan laporan anggaran ke berkas fisik sebagai salinan pengaman sementara sebelum perangkat ditangani." },
      { id: "c", text: "Memindahkan file lama ke partisi lain guna meringankan beban ruang penyimpanan sampai jadwal perawatan berkala perangkat tiba." },
      { id: "d", text: "Memindahkan arsip anggaran ke server terenkripsi instansi sembari melapor kerusakan hard disk ke TI untuk jadwal backup." },
      { id: "e", text: "Menyalin berkas penting ke server resmi segera, memeriksa keutuhan file secara sistematis, lalu mengabari rekan satu bidang." },
    ],
    correct: "d",
    scores: { a: 2, b: 3, c: 1, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menyelamatkan aset data ke repositori resmi terenkripsi sekaligus menindaklanjuti kerusakan perangkat keras ke TI dan menetapkan jadwal backup berkala. Poin 4 (E): Berhasil menyelamatkan berkas ke server resmi, tetapi belum melaporkan kerusakan hard disk maupun memperbaiki tata kelola cadangan unit. Poin 3 (B): Salinan cetak mengamankan naskah secara fisik, namun sulit diolah kembali secara digital dan tidak efisien. Poin 2 (A): Memindahkan dokumen anggaran ke flashdisk pribadi membuka risiko kehilangan dan kebocoran data negara. Poin 1 (C): Tetap mengandalkan cakram keras yang mulai rusak berisiko menyebabkan kehilangan data permanen.",
  },
  {
    id: "cpns26_tkp_tik_28",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penguncian Layar Komputer Kerja saat Meninggalkan Meja",
    question:
      "Anda melihat seorang rekan meninggalkan meja kerjanya untuk makan siang dengan layar komputer masih terbuka menampilkan dasbor keuangan instansi dan akun persetujuan masih aktif, padahal banyak tamu lalu lalang di koridor. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengunci layar komputer rekan memakai tombol Win+L tanpa memeriksa isinya untuk mengingatkannya secara pribadi saat ia kembali." },
      { id: "b", text: "Memeriksa angka pada dasbor keuangan tersebut lebih dulu sebelum menutup jendela aplikasi guna memastikan tidak ada kejanggalan." },
      { id: "c", text: "Mematikan tombol daya perangkat keras secara langsung agar tampilan dasbor keuangan tertutup seketika dari jangkauan tamu lewat." },
      { id: "d", text: "Menghubungi rekan lewat pesan agar segera kembali mengunci perangkat sambil mengawasi area mejanya dari jarak aman di ruangan." },
      { id: "e", text: "Menunggu rekan selesai makan siang di sekitar meja kerja, mencatat risiko akses resmi, dan berdialog santun soal kunci layar." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Langsung menutup celah akses fisik dan paparan visual tanpa mengintip data atau merusak berkas aktif, dilanjutkan pengingat santun secara pribadi. Poin 4 (D): Sigap menjaga area meja dan menghubungi pemilik akun, namun layar tetap terbuka selama rekan dalam perjalanan kembali. Poin 3 (E): Membiarkan layar akun persetujuan terbuka sepanjang jam istirahat memperpanjang paparan informasi keuangan instansi. Poin 2 (C): Mematikan daya paksa berisiko merusak berkas yang belum disimpan maupun komponen perangkat keras. Poin 1 (B): Memeriksa data keuangan pada akun milik pegawai lain melanggar batas kewenangan akses dan kerahasiaan data.",
  },
  {
    id: "cpns26_tkp_tik_29",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Validasi Otomatis untuk Mengurangi Kesalahan Input Data",
    question:
      "Dalam pendataan bantuan sosial, tim Anda kerap menerima spreadsheet dari kecamatan dengan format tanggal, NIK, dan ejaan wilayah tidak seragam sehingga verifikasi memakan waktu berhari-hari. Langkah paling efektif yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Memisahkan baris data warga berformat keliru dari daftar penetapan bulanan supaya pencairan bagi berkas valid tidak tertunda." },
      { id: "b", text: "Mengirimkan surat edaran beserta contoh tabel format baku kepada seluruh operator kecamatan agar pengisian data lebih seragam." },
      { id: "c", text: "Menambah jam kerja tim pada akhir bulan guna memeriksa dan menyeragamkan ejaan serta format tanggal data secara manual teliti." },
      { id: "d", text: "Mengembalikan berkas berformat keliru secara objektif, memberi catatan evaluasi resmi, lalu meminta operator memperbaiki ulang." },
      { id: "e", text: "Merancang templat bervalidasi otomatis untuk pilihan wilayah maupun digit NIK dengan panduan singkat bagi operator kecamatan." },
    ],
    correct: "e",
    scores: { a: 1, b: 4, c: 3, d: 2, e: 5 },
    discussion:
      "Poin 5 (E): Memanfaatkan validasi input digital di hulu (dropdown wilayah, panjang 16 digit NIK, format tanggal) sehingga akurasi meningkat tanpa kerja ulang. Poin 4 (B): Memberi acuan tertulis secara formal, namun tanpa validasi teknis pada templat kesalahan ketik manusia tetap sering terjadi. Poin 3 (C): Menambah jam kerja manual tidak memperbaiki akar persoalan kualitas input dari kecamatan. Poin 2 (D): Mengembalikan berkas tanpa perangkat bantu format memperlambat proses verifikasi bantuan sosial. Poin 1 (A): Menyisihkan data warga yang berhak hanya karena kesalahan ketik format operator merugikan penerima bantuan.",
  },
  {
    id: "cpns26_tkp_tik_30",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pengelolaan Komentar & Disinformasi tentang Layanan di Media Sosial",
    question:
      "Akun media sosial resmi instansi Anda dibanjiri komentar warga yang bingung karena beredar poster palsu tentang syarat pendaftaran program bantuan yang berbeda dari aturan resmi. Sebagai pengelola kanal digital instansi, langkah terbaik adalah:",
    options: [
      { id: "a", text: "Menjawab komentar pertanyaan warga satu per satu dengan menyertakan tautan aturan program agar penanya memperoleh kejelasan." },
      { id: "b", text: "Membatasi sementara kolom komentar pada unggahan program bantuan agar informasi simpang siur tidak semakin meluas ke warga." },
      { id: "c", text: "Menerbitkan infografis klarifikasi poster palsu versus syarat sah yang disematkan di puncak kanal beserta tautan panduan resmi." },
      { id: "d", text: "Menunggu arahan rapat pimpinan humas sebelum menerbitkan tanggapan tertulis agar narasi klarifikasi instansi seragam semua." },
      { id: "e", text: "Menghapus komentar yang mengutip poster palsu secara sistematis, memblokir pengunggahnya, lalu menjaga kanal tetap kondusif." },
    ],
    correct: "c",
    scores: { a: 4, b: 2, c: 5, d: 3, e: 1 },
    discussion:
      "Poin 5 (C): Mengatasi disinformasi publik secara cepat dan menjangkau luas lewat infografis klarifikasi tersemat lengkap dengan tautan sumber sah. Poin 4 (A): Responsif membantu penanya, tetapi tanpa unggahan klarifikasi utama jangkauannya terbatas sehingga kebingungan warga tetap meluas. Poin 3 (D): Lamban merespons disinformasi memperbesar jumlah warga yang terlanjur menyiapkan berkas keliru. Poin 2 (B): Menutup kolom komentar menghambat interaksi publik padahal klarifikasi terbuka lebih efektif meredam hoaks. Poin 1 (E): Menghapus pertanyaan warga dan memblokir akun mereka menurunkan keterbukaan dan kepercayaan publik.",
  },
  {
    id: "cpns26_tkp_tik_31",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penggunaan Perangkat Lunak Berlisensi Resmi",
    question:
      "Untuk menyunting video sosialisasi layanan publik, seorang rekan mengusulkan memasang perangkat lunak bajakan dari situs tidak resmi pada komputer dinas karena anggaran langganan berbayar belum tersedia. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Memasang aplikasi bajakan itu di komputer tim humas agar seluruh petugas bisa membantu mempercepat jadwal tayang sosialisasi." },
      { id: "b", text: "Menolak pemasangan perangkat lunak bajakan tersebut guna mengusulkan penundaan produksi video hingga anggaran lisensi siap." },
      { id: "c", text: "Menolak aplikasi bajakan sesuai SOP dan hukum, memakai perangkat open-source resmi TI, serta mengajukan pengadaan lisensi." },
      { id: "d", text: "Menyarankan penyuntingan dilakukan pada laptop pribadi dulu untuk memindahkan berkas video jadi ke komputer dinas saat selesai." },
      { id: "e", text: "Memakai aplikasi tersebut sementara pada komputer luring yang diputus dari jaringan sebelum mencopot pemasangannya usai tayang." },
    ],
    correct: "c",
    scores: { a: 1, b: 4, c: 5, d: 3, e: 2 },
    discussion:
      "Poin 5 (C): Mematuhi UU Hak Cipta dan kebersihan siber sekaligus tetap produktif memakai perangkat lunak open-source legal yang disetujui TI sembari mengajukan lisensi. Poin 4 (B): Patuh pada legalitas dan keamanan perangkat, namun menunda sosialisasi publik padahal alternatif sumber terbuka legal tersedia. Poin 3 (D): Memakai aplikasi ilegal di laptop pribadi untuk produksi dinas tetap melanggar hukum dan rentan menyisipkan malware ke berkas transfer. Poin 2 (E): Komputer luring tetap berisiko menularkan malware saat berkas hasil produksi dipindahkan kembali ke jaringan kantor. Poin 1 (A): Memasang perangkat lunak ilegal pada komputer tim melanggar hukum dan membuka celah serangan siber.",
  },
  {
    id: "cpns26_tkp_tik_32",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Transparansi Pelacakan Status Berkas (Tracking) bagi Pemohon",
    question:
      "Banyak warga berulang kali datang ke kantor atau menelepon hanya untuk menanyakan sampai tahap mana berkas izinnya diproses. Perbaikan berbasis TIK paling berdampak yang dapat Anda usulkan adalah:",
    options: [
      { id: "a", text: "Menyusun daftar nomor berkas rampung secara transparan, memperbaruinya tiap Jumat resmi, lalu memasangnya di papan lobi." },
      { id: "b", text: "Mencantumkan nomor pesan instan pribadi masing-masing verifikator pada tanda terima supaya pemohon bisa bertanya langsung." },
      { id: "c", text: "Menempatkan petugas informasi tambahan di pintu lobi khusus menyaring warga yang sekadar ingin menanyakan progres berkasnya." },
      { id: "d", text: "Menetapkan aturan bahwa pemohon baru dapat menghubungi pusat informasi setelah melewati estimasi batas tiga puluh hari kerja." },
      { id: "e", text: "Mengusulkan pelacakan berkas daring berbasis nomor resi atau kode QR dengan notifikasi otomatis tiap tahap verifikasi." },
    ],
    correct: "e",
    scores: { a: 4, b: 3, c: 1, d: 2, e: 5 },
    discussion:
      "Poin 5 (E): Menerapkan transparansi layanan waktu nyata lewat pelacakan nomor resi/QR dan notifikasi otomatis guna memangkas biaya warga dan menutup celah pungli. Poin 4 (A): Menunjukkan niat keterbukaan informasi, tetapi pembaruan papan mingguan tetap manual dan memaksa warga hadir fisik ke lobi. Poin 3 (B): Membuka nomor pribadi verifikator mengaburkan batas privasi pegawai dan rawan membuka transaksi informal di luar sistem. Poin 2 (D): Membatasi hak bertanya hingga tiga puluh hari mengurangi kepastian informasi layanan kepada masyarakat. Poin 1 (C): Menyaring warga di pintu masuk tidak menjawab kebutuhan dasar masyarakat atas kejelasan progres berkas.",
  },
  {
    id: "cpns26_tkp_tik_33",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Verifikasi Keaslian Tautan Situs Pemerintah (.go.id)",
    question:
      "Warga dan beberapa pegawai melaporkan adanya tautan iklan berbayar di urutan teratas mesin pencari beralamat 'layanan-izin-daerah.com' yang tampilannya menyerupai portal resmi '.go.id' instansi Anda serta meminta unggah KTP dan biaya verifikasi. Langkah pengamanan paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mengumpulkan tautan iklan palsu secara sistematis, menyusun bahan evaluasi resmi, dan membahasnya pada rapat humas pekan depan." },
      { id: "b", text: "Melaporkan situs tiruan itu ke tim CSIRT untuk pemblokiran domain sambil menyiarkan imbauan ciri alamat sah .go.id ke warga." },
      { id: "c", text: "Menghubungi pelapor satu per satu untuk memastikan alamat domain sah instansi agar mereka mengabari kerabat terdekatnya." },
      { id: "d", text: "Memasang pengumuman tertulis mengenai ciri akhiran domain pemerintah pada halaman depan situs instansi bagi pengunjung web." },
      { id: "e", text: "Menyampaikan keterangan bahwa pemeriksaan keaslian alamat situs pada hasil pencarian sepenuhnya menjadi tanggung jawab pemohon." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 2, d: 4, e: 1 },
    discussion:
      "Poin 5 (B): Menggabungkan penindakan teknis pemblokiran situs palsu lewat CSIRT/Komdigi dengan edukasi publik luas tentang keabsahan domain .go.id agar warga terlindungi. Poin 4 (D): Memberi informasi di beranda resmi, tetapi warga yang tersesat lewat iklan pencarian berisiko tidak pernah membuka situs asli tanpa pemblokiran domain. Poin 3 (A): Menunggu rapat humas pekan depan membiarkan iklan palsu terus menjebak warga dan mencuri data KTP mereka. Poin 2 (C): Klarifikasi terbatas hanya kepada pelapor tidak melindungi calon korban lain di masyarakat luas. Poin 1 (E): Melepaskan tanggung jawab perlindungan publik terhadap pemalsuan identitas digital instansi menurunkan kepercayaan masyarakat.",
  },
  {
    id: "cpns26_tkp_tik_34",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Manajemen Hak Akses Setelah Mutasi Pegawai",
    question:
      "Seorang pegawai di unit Anda baru saja dimutasi ke instansi daerah lain pekan lalu, tetapi Anda mendapati akunnya masih aktif memiliki hak akses penuh (admin) pada aplikasi basis data layanan unit Anda. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mempertahankan sementara akun tersebut, berkoordinasi secara profesional, dan memanfaatkannya selama satu bulan masa transisi." },
      { id: "b", text: "Mengubah kata sandi akun tersebut guna diserahkan langsung kepada pegawai pengganti agar pengelolaan basis data tidak terhenti." },
      { id: "c", text: "Menghubungi pegawai yang sudah mutasi secara langsung untuk memintanya tidak lagi masuk ke aplikasi basis data unit Anda." },
      { id: "d", text: "Mengajukan pencabutan akses akun pegawai mutasi melalui admin TI lengkap dengan berita acara serah terima tugas." },
      { id: "e", text: "Mencatat temuan akun admin aktif tersebut untuk dimasukkan ke agenda pembersihan rutin pada audit akses akhir semester nanti." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 4, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Menerapkan siklus hidup identitas dan akses (offboarding) segera setelah mutasi sehingga integritas data dan akuntabilitas jejak audit tetap terjaga. Poin 4 (C): Menunjukkan kewaspadaan keamanan, tetapi bergantung pada komitmen lisan tanpa pencabutan teknis pada sistem tidak menutup celah akses. Poin 3 (E): Menunggu audit berkala semesteran membiarkan akun berhak akses tinggi milik pegawai luar instansi terbuka terlalu lama. Poin 2 (A): Membiarkan pegawai yang sudah mutasi memegang akses admin melanggar batas kewenangan dan prinsip akses minimal. Poin 1 (B): Mengalihkan akun personal ke pegawai pengganti merusak integritas jejak audit aktivitas sistem.",
  },
  {
    id: "cpns26_tkp_tik_35",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penanganan Error Sistem Saat Puncak Layanan",
    question:
      "Pada hari terakhir pendaftaran program beasiswa daerah, portal pendaftaran mengalami lonjakan trafik sehingga halaman unggah dokumen melambat dan memunculkan pesan galat bagi pendaftar. Sebagai koordinator operasional layanan, respons terbaik Anda adalah:",
    options: [
      { id: "a", text: "Meminta tim infrastruktur TI menaikkan kapasitas server sembari mengumumkan info progres dan usulan perpanjangan waktu adil." },
      { id: "b", text: "Mengunggah imbauan di media sosial agar masyarakat terbiasa mendaftar lebih awal tanpa menumpuk berkas di hari penutupan." },
      { id: "c", text: "Memantau beban trafik pendaftar hingga malam hari sembari menyiapkan jawaban standar di layanan bantuan bila ada yang bertanya." },
      { id: "d", text: "Menonaktifkan sementara halaman pendaftaran secara sistematis, berkoordinasi internal, lalu membukanya kembali tanpa jadwal." },
      { id: "e", text: "Menghubungi segera tim infrastruktur TI agar kapasitas server dinaikkan secara darurat sampai proses unggah kembali lancar." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 3, d: 1, e: 4 },
    discussion:
      "Poin 5 (A): Menggabungkan eskalasi teknis kapasitas server, komunikasi publik terbuka untuk meredam kepanikan, dan perlindungan hak lewat usulan perpanjangan waktu adil. Poin 4 (E): Sigap menangani akar kendala kapasitas di sisi server, namun pendaftar dibiarkan cemas tanpa informasi progres maupun perlindungan tenggat. Poin 3 (C): Terlalu pasif menghadapi lonjakan beban pada hari terakhir pendaftaran beasiswa. Poin 2 (B): Menyalahkan kebiasaan pendaftar saat sistem sedang gagal tidak menyelesaikan gangguan layanan. Poin 1 (D): Menutup akses pendaftaran tanpa pemberitahuan jadwal buka kembali merugikan hak warga.",
  },
  {
    id: "cpns26_tkp_tik_36",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Etika Penggunaan Perangkat Dinas untuk Urusan Pribadi",
    question:
      "Laptop dinas yang dilengkapi akses jaringan internal instansi Anda bawa pulang untuk menyelesaikan laporan akhir pekan. Anggota keluarga meminta meminjam laptop tersebut untuk mengunduh gim dari situs gratis. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menolak tegas peminjaman laptop dinas karena aturan pemakaian perangkat inventaris kantor berlaku ketat bagi seluruh pegawai." },
      { id: "b", text: "Meminjamkan laptop tersebut sepanjang akhir pekan dengan pesan agar seluruh berkas gim dihapus bersih sebelum hari Senin pagi." },
      { id: "c", text: "Membuat akun pengguna tamu terpisah pada laptop dinas sebelum meminjamkannya supaya berkas kerja tidak mudah terhapus keluarga." },
      { id: "d", text: "Mengizinkan pemakaian sebentar guna membuka situs hiburan ringan sembari mengawasi agar tidak menyentuh folder dokumen dinas." },
      { id: "e", text: "Menolak santun dengan menjelaskan risiko malware bagi data dinas, lalu menawarkan perangkat pribadi sebagai solusi hiburan lain." },
    ],
    correct: "e",
    scores: { a: 4, b: 1, c: 2, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Menegakkan kebijakan keamanan aset TIK negara dari risiko malware situs gratis sekaligus berkomunikasi bijak dengan menyediakan alternatif perangkat pribadi. Poin 4 (A): Tegas menjaga keamanan perangkat dinas, namun penyampaiannya kurang edukatif dan tidak menawarkan alternatif ramah bagi keluarga. Poin 3 (D): Membuka situs hiburan di perangkat berjaringan dinas tetap berisiko infeksi skrip berbahaya meski diawasi. Poin 2 (C): Akun tamu tetap tidak menjamin isolasi penuh dari malware serta melanggar tata kelola Barang Milik Negara. Poin 1 (B): Meminjamkan laptop dinas untuk mengunduh gim gratis memaparkan akses jaringan internal pada ancaman malware dan pencurian kredensial.",
  },
  {
    id: "cpns26_tkp_tik_37",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pemanfaatan Repositori Dokumen Bersama untuk Versi Tunggal",
    question:
      "Penyusunan laporan lintas bidang sering terkendala karena anggota tim mengirim ulang file revisi berkali-kali lewat grup pesan dengan nama tidak teratur sehingga banyak bagian saling menimpa. Solusi digital paling efektif yang Anda terapkan adalah:",
    options: [
      { id: "a", text: "Meminta tiap bidang mencetak hasil suntingannya masing-masing untuk dicocokkan bersama dalam rapat finalisasi dokumen laporan." },
      { id: "b", text: "Menetapkan aturan pencantuman tanggal serta inisial resmi, berkoordinasi di grup, lalu mengecek berkas akhir secara sistematis." },
      { id: "c", text: "Menyiapkan dokumen kerja bersama di repositori awan instansi berhak edit terkelola lengkap dengan riwayat versi dan nama baku." },
      { id: "d", text: "Menyerahkan bagian laporan masing-masing bidang sebagai lampiran terpisah kepada pimpinan agar tidak terjadi suntingan tertimpa." },
      { id: "e", text: "Menunjuk satu koordinator khusus untuk menerima seluruh salinan revisi dan menggabungkannya secara terpusat pada setiap sore." },
    ],
    correct: "c",
    scores: { a: 2, b: 4, c: 5, d: 1, e: 3 },
    discussion:
      "Poin 5 (C): Menerapkan satu sumber dokumen tunggal di repositori awan resmi lengkap dengan hak sunting, riwayat versi, dan penamaan baku sehingga konflik revisi hilang. Poin 4 (B): Membantu keterbacaan urutan revisi, tetapi pengiriman file terpisah lewat grup pesan tetap rawan benturan penyuntingan bersamaan. Poin 3 (E): Mengandalkan satu penggabung manual menciptakan hambatan kerja dan rentan kesalahan salin. Poin 2 (A): Kembali ke penyandingan cetak manual membuang waktu dan tidak efisien. Poin 1 (D): Memecah laporan menjadi lampiran terpisah melanggar tujuan integrasi dokumen lintas bidang.",
  },
  {
    id: "cpns26_tkp_tik_38",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Deteksi Indikasi Ransomware pada Komputer Kantor",
    question:
      "Saat membuka komputer kantor di pagi hari, beberapa dokumen mendadak berubah ekstensinya dan muncul jendela pesan yang meminta pembayaran tebusan agar file bisa dibuka kembali. Langkah tanggap darurat pertama yang paling tepat adalah:",
    options: [
      { id: "a", text: "Memutus segera koneksi LAN maupun Wi-Fi tanpa membayar tebusan untuk melapor ke tim CSIRT demi pemulihan dari cadangan bersih." },
      { id: "b", text: "Membiarkan layar tetap menyala sesuai SOP observasi, mencatat pesan secara objektif, dan menunggu tim TI tiba saat jam layanan." },
      { id: "c", text: "Menjalankan ulang komputer kerja agar sistem dipindai memakai antivirus bawaan sambil mengecek apakah berkas masih bisa dibuka." },
      { id: "d", text: "Mencolokkan flashdisk ke komputer terinfeksi guna segera menyelamatkan berkas tersisa sebelum dipindahkan ke meja kerja rekan." },
      { id: "e", text: "Mempertimbangkan pembayaran tebusan lewat kas operasional darurat agar dokumen pelayanan warga bisa segera dipulihkan hari itu." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 4, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menjalankan respons insiden ransomware standar BSSN/CSIRT: isolasi jaringan segera agar tidak merambat ke server, tolak tebusan, dan eskalasi pemulihan. Poin 4 (C): Tidak membayar tebusan atau mencolokkan USB, tetapi gagal memutus jaringan segera sehingga penyebaran lateral ke server tetap mengancam. Poin 3 (B): Membiarkan perangkat terinfeksi tetap tersambung jaringan kantor memperluas dampak enkripsi ke server bersama. Poin 2 (D): Media USB yang dicolokkan ke komputer terinfeksi memicu penularan ransomware ke perangkat lain. Poin 1 (E): Membayar tebusan tidak menjamin pemulihan data dan melanggar akuntabilitas keuangan negara.",
  },
  {
    id: "cpns26_tkp_tik_39",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Kualitas Data & Visualisasi Dasbor untuk Pimpinan",
    question:
      "Pimpinan meminta ringkasan tren pengaduan warga 6 bulan terakhir untuk rapat evaluasi siang ini, sementara data mentah yang tersedia berupa ribuan baris catatan aplikasi. Pemanfaatan TIK paling profesional yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Mengambil sampel dua puluh pengaduan terbaru sebagai gambaran cepat kondisi layanan untuk dibahas dalam rapat evaluasi siang." },
      { id: "b", text: "Mengolah ribuan data memakai tabel pivot menjadi grafik tren bulanan beserta kategori dominan dan dua rekomendasi perbaikan." },
      { id: "c", text: "Menyusun estimasi persentase keluhan berdasar ingatan tren laporan harian karena waktu persiapan rapat siang dianggap sempit." },
      { id: "d", text: "Menyusun tabel rekapitulasi jumlah total pengaduan selama enam bulan dengan rincian per bulan agar seluruh angka tetap presisi." },
      { id: "e", text: "Mengirimkan berkas mentah secara transparan, menyusun keterangan kolom resmi, lalu mempersilakan pimpinan mengeceknya langsung." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 1, d: 4, e: 2 },
    discussion:
      "Poin 5 (B): Memanfaatkan kemampuan analisis dan visualisasi data (pivot/grafik) untuk menyajikan tren, kategori terbanyak, SLA, dan rekomendasi konkret bagi pimpinan. Poin 4 (D): Menyajikan rekap agregat yang akurat, tetapi belum mengurai akar kategori keluhan maupun rekomendasi tindak lanjut. Poin 3 (A): Sampel dua puluh data terbaru terlalu bias untuk mewakili tren layanan enam bulan. Poin 2 (E): Menyerahkan data mentah ribuan baris membebani pimpinan tanpa nilai tambah analitis. Poin 1 (C): Menggunakan perkiraan tanpa olahan data melanggar prinsip integritas penyajian berbasis bukti.",
  },
  {
    id: "cpns26_tkp_tik_40",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Umpan Balik Pengguna untuk Penyempurnaan Aplikasi Publik",
    question:
      "Setelah aplikasi layanan daring baru di instansi Anda berjalan sebulan, peringkat pengguna di toko aplikasi menurun karena banyak warga mengeluhkan alur unggah foto KTP kerap gagal di ponsel berspesifikasi rendah. Sikap adaptif terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengajak pegawai internal secara kolaboratif, berkoordinasi di unit, lalu mengunggah ulasan positif agar peringkat toko membaik." },
      { id: "b", text: "Menambahkan keterangan spesifikasi minimum ponsel di halaman deskripsi aplikasi agar pemohon menyesuaikan perangkat mereka." },
      { id: "c", text: "Membalas ulasan pengguna di toko aplikasi dengan permohonan maaf bersama panduan memotong ukuran foto secara manual terlebih dulu." },
      { id: "d", text: "Menganalisis catatan galat unggah foto KTP untuk mengusulkan kompresi gambar otomatis ke tim TI sembari memantau hasil rilisnya." },
      { id: "e", text: "Mengangkat keluhan warga tersebut dalam rapat bulanan unit agar tim pengembang mengetahui adanya kendala unggah di ponsel lama." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menerapkan perbaikan layanan berpusat pada pengguna melalui analisis log eror, kompresi gambar otomatis yang ringan, dan pemantauan pascapembaruan. Poin 4 (E): Menyuarakan keluhan warga ke forum internal, tetapi belum membawa bukti log eror dan usulan teknis perbaikan yang terukur. Poin 3 (C): Responsif secara permukaan, namun membebankan langkah teknis pemotongan foto ke masyarakat tanpa membenahi aplikasi. Poin 2 (B): Membatasi spesifikasi minimum ponsel mengurangi inklusivitas layanan bagi warga berponsel sederhana. Poin 1 (A): Merekayasa ulasan toko aplikasi melanggar integritas pelayanan publik dan tidak menyelesaikan masalah unggah.",
  },
];

export const CPNS_TKP_TIK_DIGITAL_QUESTIONS: QuestionItem[] = [
  ...CPNS_TKP_TIK_DIGITAL_BASE,
  ...CPNS_TKP_TIK_DIGITAL_EXPANSION,
];
