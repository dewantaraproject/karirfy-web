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
      { id: "a", text: "Menyelesaikan persuratan bagian Anda lewat aplikasi baru lebih awal sambil menyiapkan contoh surat digital bagi rekan satu bidang." },
      { id: "b", text: "Mengusulkan perpanjangan masa transisi manual selama satu triwulan hingga seluruh jadwal pelatihan tatap muka selesai digelar." },
      { id: "c", text: "Memakai aplikasi baru di tugas Anda, menyusun panduan ringkas, serta mendampingi rekan senior agar transisi unit serentak." },
      { id: "d", text: "Membantu mengetik surat milik pegawai senior secara manual sementara waktu supaya target persuratan bulanan tidak terhambat." },
      { id: "e", text: "Mengusulkan pembagian peran tetap di mana staf muda mengurus aplikasi digital sementara pegawai senior menangani arsip kertas." },
    ],
    correct: "c",
    scores: { a: 4, b: 3, c: 5, d: 2, e: 1 },
    discussion:
      "Poin 5 (C): Menggabungkan adaptasi teknologi SPBE secara mandiri dengan manajemen perubahan inklusif melalui panduan ringkas dan pendampingan rekan senior agar seluruh unit bermigrasi serentak. Poin 4 (A): Sangat adaptif dan memberi teladan, tetapi belum aktif mendampingi rekan yang mengalami kendala teknis. Poin 3 (B): Berupaya menjaga ritme transisi, namun terlalu pasif menunda adopsi sembari menunggu pelatihan formal. Poin 2 (D): Membantu sementara secara manual justru menunda kemandirian digital pegawai senior. Poin 1 (E): Menciptakan sistem kerja ganda permanen yang bertentangan dengan mandatori persuratan elektronik SPBE.",
  },
  {
    id: "cpns26_tkp_tik_02",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Keamanan Akun & Berbagi Kata Sandi",
    question:
      "Saat Anda sedang cuti di luar kota, seorang rekan kerja menelepon dan meminta kata sandi akun sistem kepegawaian Anda karena ia harus mengunduh data laporan mendadak bagi pimpinan, sedangkan akunnya belum diberi hak akses modul tersebut. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menolak berbagi kata sandi demi jejak audit akun, lalu mengarahkan permintaan akses resmi lewat admin TI dan atasan." },
      { id: "b", text: "Menolak permintaan kata sandi sesuai aturan keamanan akun personal dan menyarankan pengunduhan ditunda hingga Anda masuk kerja." },
      { id: "c", text: "Meminta rekan berkoordinasi dengan staf lain yang sedang aktif di kantor agar laporan diunduh melalui komputer meja kerja unit." },
      { id: "d", text: "Memberikan sandi sementara lewat panggilan suara terpisah dengan kesepakatan segera menggantinya setelah berkas selesai diunduh." },
      { id: "e", text: "Mengirim kredensial login lewat pesan terenkripsi agar laporan pimpinan cepat terpenuhi lalu mencatat pemakaiannya secara pribadi." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menegakkan prinsip keamanan informasi dan akuntabilitas jejak audit (audit trail) dengan menolak berbagi kredensial personal, sekaligus solutif membuka jalur eskalasi akses resmi lewat admin TI dan atasan. Poin 4 (B): Patuh penuh terhadap larangan berbagi sandi, tetapi belum membantu menyelesaikan kebutuhan laporan mendesak melalui jalur resmi. Poin 3 (C): Menjaga kredensial pribadi, namun belum memastikan apakah pengunduhan oleh staf lain mengikuti kewenangan akses yang sah. Poin 2 (D): Berbagi kata sandi meski sementara tetap merusak akuntabilitas identitas digital. Poin 1 (E): Menyerahkan kredensial akun dinas secara tertulis melanggar kebijakan keamanan informasi secara langsung.",
  },
  {
    id: "cpns26_tkp_tik_03",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Gangguan Aplikasi Antrean Daring",
    question:
      "Pada Senin pagi, aplikasi antrean daring di loket pelayanan mendadak mengalami gangguan server sehingga nomor panggil tidak muncul, sementara puluhan pemohon sudah memadati ruang tunggu dan mulai resah. Langkah terbaik yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Mencatat tiket gangguan di portal bantuan TI lalu meminta petugas ruang tunggu menenangkan pemohon hingga pulih." },
      { id: "b", text: "Membagikan formulir penjadwalan ulang daring bagi pemohon yang berkenan kembali besok agar ruang tunggu lebih lega." },
      { id: "c", text: "Memprioritaskan berkas pemohon yang sudah lengkap secara fisik sambil menunggu kepastian pemulihan dari tim teknis." },
      { id: "d", text: "Menjelaskan gangguan berasal dari server pusat sehingga loket menghentikan pemanggilan sementara demi tertib data." },
      { id: "e", text: "Berkoordinasi dengan TI terkait estimasi pulih, mengaktifkan antrean luring sesuai SOP, dan memberi info berkala." },
    ],
    correct: "e",
    scores: { a: 4, b: 2, c: 3, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Menjaga keberlangsungan layanan publik (business continuity) melalui koordinasi pemulihan TI, aktivasi mekanisme antrean cadangan luring sesuai SOP kontingensi, dan komunikasi berkala kepada warga. Poin 4 (A): Cepat melapor gangguan secara prosedural dan menjaga kondusivitas ruang tunggu, tetapi belum mengaktifkan layanan cadangan agar pemohon tetap terlayani. Poin 3 (C): Berupaya tetap melayani, namun mengubah urutan berdasarkan kelengkapan fisik berisiko menimbulkan ketidakadilan antrean. Poin 2 (B): Meminta warga datang ulang membebani waktu dan biaya masyarakat padahal prosedur kontingensi tersedia. Poin 1 (D): Menghentikan layanan penuh sambil mengalihkan tanggung jawab ke server pusat menurunkan kepercayaan publik.",
  },
  {
    id: "cpns26_tkp_tik_04",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Perlindungan Data Pribadi Pemohon",
    question:
      "Seorang kenalan dari perusahaan swasta menghubungi Anda dan meminta salinan daftar nomor telepon serta alamat pemohon izin usaha dari basis data instansi untuk kegiatan sosialisasi program pendanaan bisnisnya. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menolak permintaan daftar kontak pemohon secara singkat serta menyarankan pihak swasta mencari data usaha secara mandiri." },
      { id: "b", text: "Menolak tegas berdasar UU PDP bahwa data pemohon dilindungi dan mengarahkan mekanisme kerja sama informasi resmi." },
      { id: "c", text: "Menyampaikan bahwa Anda perlu meminta pertimbangan kepala seksi dulu sebelum memutuskan apakah daftar kontak bisa dibagikan." },
      { id: "d", text: "Memberikan ringkasan jumlah usaha per kecamatan disertai daftar kontak sebagian pemohon lama yang izinnya telah selesai." },
      { id: "e", text: "Membagikan nama usaha dan nomor telepon kantor pemohon dengan syarat perusahaan tidak memakainya untuk promosi komersial." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Menegakkan asas pembatasan tujuan (purpose limitation) dalam UU No. 27 Tahun 2022 tentang PDP secara tegas dan edukatif, sekaligus mengarahkan jalur kemitraan resmi tanpa membocorkan data pribadi warga. Poin 4 (A): Sudah melindungi kerahasiaan data pemohon dengan menolak, namun kurang memberi edukasi regulasi dan alternatif jalur kemitraan publik yang sah. Poin 3 (C): Menunjukkan kehati-hatian hierarkis, padahal larangan pembagian data pribadi tanpa dasar hukum sudah jelas sehingga tidak perlu memberi harapan persetujuan. Poin 2 (D): Meski hanya data lama, nomor telepon pemohon tetap termasuk data pribadi yang dilarang dibagikan tanpa persetujuan. Poin 1 (E): Membagikan kontak pemohon secara langsung dengan perjanjian informal melanggar UU PDP.",
  },
  {
    id: "cpns26_tkp_tik_05",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Deteksi Phishing Email Dinas",
    question:
      "Anda menerima surel berlogo mirip kementerian yang meminta pengisian NIP dan kata sandi portal ASN melalui tautan eksternal dalam 24 jam agar tunjangan kinerja tidak tertunda. Alamat pengirimnya memakai domain publik yang mencurigakan. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mencatat domain pengirim lalu menghapus surel dari kotak masuk pribadi agar tidak terklik tidak sengaja di lain waktu." },
      { id: "b", text: "Membuka tautan tersebut lewat mode penyamaran peramban untuk memastikan apakah halaman formulir berasal dari portal resmi." },
      { id: "c", text: "Meneruskan tangkapan layar beserta tautan surel ke grup pegawai untuk menanyakan apakah rekan lain menerima pesan serupa." },
      { id: "d", text: "Tidak mengeklik tautan, memverifikasi ke CSIRT/TI instansi, melapor indikasi phishing, dan mengingatkan rekan unit." },
      { id: "e", text: "Mengisi NIP terlebih dulu tanpa kata sandi untuk mengecek apakah nama Anda masuk daftar pembaruan tunjangan kinerja." },
    ],
    correct: "d",
    scores: { a: 4, b: 3, c: 2, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Menerapkan respons insiden phishing yang utuh: menjaga kredensial dengan tidak membuka tautan, memverifikasi dan melapor ke tim CSIRT/TI agar domain diblokir, serta memberi peringatan dini ke rekan unit. Poin 4 (A): Berhasil melindungi akun pribadi, namun gagal membantu tim TI memblokir domain berbahaya sehingga rekan lain tetap rentan. Poin 3 (B): Mode penyamaran tidak melindungi perangkat dari skrip berbahaya atau pelacakan pada tautan phishing. Poin 2 (C): Meneruskan tautan aktif ke grup kerja berisiko diklik oleh pegawai lain. Poin 1 (E): Memasukkan NIP ke situs phishing sudah membocorkan identitas pegawai untuk serangan rekayasa sosial lanjutan.",
  },
  {
    id: "cpns26_tkp_tik_06",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Layanan Digital Inklusif bagi Lansia",
    question:
      "Setelah seluruh pengajuan dokumen dialihkan ke portal daring, seorang warga lansia datang ke loket karena tidak memiliki ponsel pintar dan kesulitan memahami alur formulir elektronik. Sikap pelayanan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Membantu mengisikan formulir lewat perangkat loket hari ini, lalu menyarankan agar kunjungan berikutnya didampingi keluarga." },
      { id: "b", text: "Memandu pengisian lewat perangkat kantor hingga tuntas dan mengusulkan meja pendampingan tetap bagi kelompok rentan." },
      { id: "c", text: "Memberikan brosur panduan bergambar cara daftar daring agar warga dapat meminta bantuan tetangga atau aparat kelurahan." },
      { id: "d", text: "Mengarahkan warga memakai jasa pengisian formulir di pusat fotokopi dekat kantor supaya berkas daringnya segera terunggah." },
      { id: "e", text: "Menyampaikan dengan sopan bahwa aturan baru mewajibkan seluruh pemohon mendaftar mandiri sebelum diverifikasi petugas loket." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Mewujudkan transformasi digital yang inklusif dengan menuntaskan hak layanan warga lansia melalui fasilitas kantor sekaligus mengusulkan solusi sistemik berupa meja pendampingan kelompok rentan. Poin 4 (A): Sangat responsif menolong pada hari kejadian, tetapi belum memberi jaminan akses berkelanjutan bagi lansia yang tinggal sendiri. Poin 3 (C): Panduan tertulis belum mengatasi hambatan utama berupa ketiadaan perangkat dan pendamping. Poin 2 (D): Mengarahkan ke jasa pihak ketiga membebani biaya tambahan dan membuka risiko penyalahgunaan data pribadi. Poin 1 (E): Menerapkan aturan digital secara kaku justru menyingkirkan hak kelompok rentan atas layanan publik.",
  },
  {
    id: "cpns26_tkp_tik_07",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pemanfaatan Data & Automasi Laporan",
    question:
      "Setiap akhir bulan, tim Anda menghabiskan tiga hari kerja menyalin data manual dari 15 file laporan kecamatan ke satu berkas rekapitulasi yang kerap memicu salah hitung. Anda menguasai teknik penggabungan data otomatis di spreadsheet. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menerapkan rumus otomatis pada lembar rekap kecamatan bagian Anda lebih dulu agar akurasi angka laporan Anda terjaga." },
      { id: "b", text: "Tetap mengikuti alur penyalinan manual bersama tim disertai pemeriksaan silang dua kali supaya akurasi angka tetap aman." },
      { id: "c", text: "Menyampaikan evaluasi di rapat bahwa cara manual rawan galat dan mengusulkan pengadaan aplikasi pelaporan baru terpisah." },
      { id: "d", text: "Menggabungkan seluruh laporan itu lewat situs penggabung tabel daring gratis agar rekapitulasi lebih cepat." },
      { id: "e", text: "Merancang templat otomatis, menguji akurasinya bersama tim, lalu mendokumentasikan cara pakai agar seluruh unit terbantu." },
    ],
    correct: "e",
    scores: { a: 4, b: 3, c: 2, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Menghadirkan inovasi digital tepat guna yang tervalidasi bersama, aman di lingkungan kerja internal, dan dilengkapi dokumentasi agar efisiensi berkelanjutan di seluruh unit. Poin 4 (A): Adaptif meningkatkan akurasi kinerja pribadi, tetapi manfaat otomasi belum ditularkan kepada tim. Poin 3 (B): Teliti menjaga akurasi, namun mempertahankan proses manual yang menyita waktu kerja berulang. Poin 2 (C): Mengusulkan aplikasi baru berbiaya tinggi padahal perbaikan sederhana lewat spreadsheet sudah efektif dan selaras moratorium aplikasi SPBE. Poin 1 (D): Mengunggah data dinas ke situs gratis tak terverifikasi mengancam keamanan data instansi.",
  },
  {
    id: "cpns26_tkp_tik_08",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penyimpanan Dokumen Rahasia di Cloud Pribadi",
    question:
      "Karena kapasitas penyimpanan komputer kantor hampir penuh, seorang rekan menyarankan memindahkan seluruh arsip data kependudukan ke akun cloud pribadi gratis miliknya agar mudah diakses saat bekerja jarak jauh. Respons paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menolak pemindahan ke cloud pribadi demi keamanan data, lalu berkoordinasi dengan TI untuk penyimpanan resmi dan tata arsip." },
      { id: "b", text: "Menolak mengunggah berkas bagian Anda ke cloud pribadi serta tetap menyimpannya pada komputer kerja lokal sementara." },
      { id: "c", text: "Menyarankan pembersihan berkas arsip lama di komputer kantor terlebih dahulu agar kapasitas ruang penyimpanan kembali lega." },
      { id: "d", text: "Menyetujui pemakaian cloud pribadi sementara asalkan arsip kependudukan dikompresi dengan kata sandi sebelum diunggah." },
      { id: "e", text: "Mengusulkan tiap staf memakai akun cloud pribadi terpisah untuk arsip tugasnya masing-masing demi kelancaran kerja hibrida." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Mencegah kebocoran data kependudukan di luar infrastruktur kendali instansi (shadow IT) sekaligus menghadirkan solusi resmi bersama unit TI dan penataan arsip sesuai ketentuan. Poin 4 (B): Disiplin mengamankan berkas sendiri, namun belum mencegah rekan lain mengunggah data sensitif unit atau menyelesaikan kendala kapasitas bersama TI. Poin 3 (C): Mengurangi beban penyimpanan tanpa verifikasi jadwal retensi arsip (JRA) berisiko menghilangkan dokumen negara. Poin 2 (D) & Poin 1 (E): Menempatkan data kependudukan di akun cloud pribadi melanggar tata kelola keamanan informasi dan UU PDP meski diberi kata sandi.",
  },
  {
    id: "cpns26_tkp_tik_09",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Rapat Daring & Etika Kolaborasi Virtual",
    question:
      "Anda memimpin rapat koordinasi daring lintas provinsi dengan 40 peserta. Sepuluh menit sebelum mulai, koneksi internet kantor mendadak tidak stabil sementara bahan paparan belum dibagikan kepada peserta. Langkah paling sigap yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Menghubungi moderator pendamping unit lain agar membuka rapat dulu sambil Anda memperbaiki kestabilan jaringan kantor." },
      { id: "b", text: "Menunda rapat tiga puluh menit dan mengumumkan lewat ruang obrolan agar seluruh peserta menunggu perbaikan jaringan kantor." },
      { id: "c", text: "Tetap memulai rapat dengan kamera menyala penuh agar wibawa forum terjaga meski suara presentasi sesekali terputus-putus." },
      { id: "d", text: "Beralih ke koneksi cadangan, membagikan tautan materi resmi, menunjuk co-host, dan mematikan video agar audio jernih." },
      { id: "e", text: "Menjadwalkan ulang rapat lintas provinsi ke pekan depan lewat pengumuman singkat demi menghindari gangguan teknis berkala." },
    ],
    correct: "d",
    scores: { a: 4, b: 3, c: 2, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Menunjukkan kesiapan mitigasi teknis yang matang (koneksi cadangan dan penghematan bandwidth), pembagian peran co-host, serta aksesibilitas bahan paparan sehingga rapat 40 peserta tetap produktif. Poin 4 (A): Cepat mencari pelapis moderator agar forum tetap dibuka, namun belum mengamankan jaringan cadangan dan distribusi materi sebelum rapat dimulai. Poin 3 (B): Berkomunikasi ke peserta, tetapi menunda rapat lintas provinsi menyita waktu banyak pihak tanpa mencoba jalur koneksi alternatif. Poin 2 (C): Mempertahankan video saat bandwidth sempit justru merusak kejelasan komunikasi inti rapat. Poin 1 (E): Membatalkan rapat besar mendadak tanpa upaya kontingensi mengganggu agenda koordinasi.",
  },
  {
    id: "cpns26_tkp_tik_10",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pengelolaan Komplain Publik di Kanal Digital",
    question:
      "Di kanal pengaduan resmi SP4N-LAPOR!, masuk keluhan warga mengenai keterlambatan penerbitan surat rekomendasi di bidang Anda lengkap dengan nomor tiket dan bukti berkas. Sebagai petugas pengelola pengaduan, tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Membalas tiket dengan konfirmasi penerimaan sistem serta keterangan bahwa berkas telah diteruskan ke pejabat bidang terkait." },
      { id: "b", text: "Mengumpulkan keluhan sejenis terlebih dahulu untuk dibahas terpadu pada rapat evaluasi mingguan bidang bersama pimpinan." },
      { id: "c", text: "Memverifikasi posisi berkas ke unit teknis, memberi info progres dan estimasi SLA, lalu memantau hingga dokumen terbit." },
      { id: "d", text: "Menuliskan penjelasan rinci bahwa antrean berkas minggu ini sedang melonjak tinggi sehingga warga diminta bersabar menunggu." },
      { id: "e", text: "Mengubah status tiket menjadi selesai setelah berkas ditemukan di meja verifikasi agar rasio respons bulanan tetap tinggi." },
    ],
    correct: "c",
    scores: { a: 4, b: 3, c: 5, d: 2, e: 1 },
    discussion:
      "Poin 5 (C): Menerapkan manajemen pengaduan publik digital yang akuntabel melalui verifikasi faktual ke unit teknis, komunikasi transparan berbasis SLA, dan pemantauan hingga dokumen benar-benar diterima warga. Poin 4 (A): Cepat merespons sesuai standar penerimaan tiket, tetapi belum menggali posisi riil berkas maupun memastikan kepastian waktu penyelesaian. Poin 3 (B): Menunggu rapat mingguan berisiko melewati batas waktu respons (SLA) pengaduan warga. Poin 2 (D): Jawaban defensif tanpa memeriksa berkas gagal menyelesaikan kendala pemohon. Poin 1 (E): Menutup tiket sebelum layanan tuntas merupakan manipulasi kinerja pengaduan.",
  },
  {
    id: "cpns26_tkp_tik_11",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Celah Bug pada Aplikasi Layanan Baru",
    question:
      "Saat menguji fitur baru portal perizinan sebelum peluncuran publik, Anda menemukan bug yang memungkinkan pengguna melihat sebagian data berkas pemohon lain. Atasan berharap aplikasi tetap diluncurkan besok pagi sesuai jadwal seremoni. Sikap profesional Anda adalah:",
    options: [
      { id: "a", text: "Mengirim laporan teknis bug tersebut kepada tim pengembang lewat surel dinas agar dimasukkan dalam agenda perbaikan versi." },
      { id: "b", text: "Melaporkan celah ke pengembang sekaligus menyarankan peluncuran tetap berjalan sambil menambal bug pada hari yang sama." },
      { id: "c", text: "Menyampaikan catatan temuan ke panitia acara secara lisan agar keputusan peluncuran ditentukan langsung oleh pihak vendor TI." },
      { id: "d", text: "Mengunggah tangkapan layar celah sistem di forum komunitas pengembang terbuka demi mendapat masukan perbaikan sebelum rilis." },
      { id: "e", text: "Mendokumentasikan bukti bug, melapor ke pimpinan dan pengembang, serta mengusulkan penundaan fitur hingga celah tertutup." },
    ],
    correct: "e",
    scores: { a: 4, b: 3, c: 2, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Menempatkan keamanan data pribadi publik di atas kepentingan seremoni melalui bukti bug terstruktur, eskalasi ke pimpinan dan pengembang, serta rekomendasi penundaan rilis fitur rentan sampai tertutup tuntas. Poin 4 (A): Melaporkan temuan secara tertulis ke pengembang, tetapi tanpa eskalasi urgensi ke pimpinan berisiko fitur tetap lolos tayang ke publik. Poin 3 (B): Meluncurkan fitur dengan celah kebocoran data aktif (IDOR/broken access control) tetap membahayakan pemohon. Poin 2 (C): Menyerahkan keputusan risiko data publik sepenuhnya pada vendor menunjukkan kurangnya akuntabilitas pemilik sistem. Poin 1 (D): Mempublikasikan celah keamanan terbuka mengundang eksploitasi sebelum diperbaiki.",
  },
  {
    id: "cpns26_tkp_tik_12",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pemanfaatan AI Generatif secara Bertanggung Jawab",
    question:
      "Anda menyusun draf ringkasan kebijakan publik dan berencana memanfaatkan alat kecerdasan buatan (AI) generatif untuk membantu merapikan alur tulisan. Prinsip penggunaan TIK paling tepat dan aman yang Anda terapkan adalah:",
    options: [
      { id: "a", text: "Menghindari pemakaian seluruh alat AI generatif dalam naskah dinas guna mencegah kekeliruan kutipan dan risiko keamanan data." },
      { id: "b", text: "Meminta staf lain merapikan draf menggunakan alat AI pilihan mereka, lalu Anda membaca bagian simpulan sebelum diserahkan." },
      { id: "c", text: "Memakai AI untuk menyunting teks non-rahasia tanpa data pribadi, lalu memverifikasi seluruh fakta, angka, dan dasar hukum." },
      { id: "d", text: "Memasukkan ringkasan capaian wilayah ke AI publik agar kerangka cepat tersusun, lalu langsung merapikan format penulisan." },
      { id: "e", text: "Mengunggah naskah kebijakan internal dan identitas penerima manfaat ke AI publik agar ringkasan keluar sangat terperinci." },
    ],
    correct: "c",
    scores: { a: 4, b: 3, c: 5, d: 2, e: 1 },
    discussion:
      "Poin 5 (C): Menerapkan tata kelola AI yang adaptif sekaligus aman: memanfaatkan AI untuk produktivitas bahasa pada materi non-sensitif, menjaga kerahasiaan data/PII, dan melakukan verifikasi manusia penuh terhadap fakta serta dasar hukum. Poin 4 (A): Sangat aman terhadap risiko kebocoran data dan halusinasi AI, namun terlalu kaku sehingga tidak memanfaatkan peluang efisiensi teknologi yang sah. Poin 3 (B): Mendelegasikan pemakaian AI tanpa verifikasi substansi penuh berisiko meloloskan kekeliruan data. Poin 2 (D): Mengandalkan keluaran AI tanpa verifikasi angka dan regulasi rawan halusinasi kebijakan. Poin 1 (E): Mengunggah data internal dan identitas warga ke AI publik melanggar kerahasiaan jabatan dan UU PDP.",
  },
  {
    id: "cpns26_tkp_tik_13",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pembaruan Perangkat & Kebersihan Siber",
    question:
      "Bagian TI mewajibkan pembaruan keamanan (security patch) dan aktivasi autentikasi dua faktor (2FA) pada seluruh komputer kerja sebelum Jumat sore. Beberapa rekan mengeluh prosesnya menyita 15 menit di tengah padatnya pelayanan. Sikap Anda adalah:",
    options: [
      { id: "a", text: "Menyelesaikan patch dan 2FA di sela jeda kerja, lalu membantu rekan yang kesulitan agar keamanan unit merata." },
      { id: "b", text: "Memastikan perangkat kerja dan akun dinas Anda selesai diperbarui serta aktif 2FA tepat sebelum tenggat yang ditetapkan TI." },
      { id: "c", text: "Menjadwalkan pembaruan keamanan pada Jumat sore setelah seluruh berkas mingguan tuntas agar tidak memotong jam layanan." },
      { id: "d", text: "Mengusulkan ke bagian TI agar patch dan 2FA didahulukan bagi pengelola keuangan terlebih dulu demi kelancaran loket warga." },
      { id: "e", text: "Menonaktifkan pengingat pembaruan otomatis selama pekan sibuk agar kinerja komputer loket tidak melambat saat melayani." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menyadari bahwa pertahanan siber organisasi ditentukan oleh titik terlemahnya; cepat mematuhi patch dan 2FA tanpa mengganggu layanan serta mendampingi rekan agar seluruh unit terlindungi merata. Poin 4 (B): Disiplin dan patuh pada tenggat keamanan secara individu, namun belum berkontribusi membantu rekan yang mengalami kendala teknis. Poin 3 (C): Mematuhi tenggat, tetapi menunda hingga akhir batas waktu memperpanjang jendela kerentanan sistem. Poin 2 (D): Mengecualikan sebagian unit membuka titik masuk peretasan ke jaringan instansi. Poin 1 (E): Mematikan pembaruan keamanan perangkat dinas secara langsung melemahkan pertahanan siber.",
  },
  {
    id: "cpns26_tkp_tik_14",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Digitalisasi Tanpa Memutus Akses Daerah Minim Sinyal",
    question:
      "Unit Anda merancang sistem pelaporan bulanan berbasis web untuk seluruh puskesmas di kabupaten, termasuk 6 puskesmas di wilayah pegunungan yang sinyalnya kerap terputus. Usulan rancangan TIK paling tepat yang Anda sampaikan adalah:",
    options: [
      { id: "a", text: "Menetapkan jadwal unggah rutin di kantor kecamatan terdekat tiap akhir bulan agar data puskesmas tetap masuk portal." },
      { id: "b", text: "Merancang formulir ringan berfitur luring (offline-first) dengan sinkronisasi otomatis saat sinyal stabil plus pendampingan." },
      { id: "c", text: "Mempertahankan pengiriman rekap cetak via kurir kecamatan bagi semua puskesmas hingga proyek jaringan selesai dibangun." },
      { id: "d", text: "Memberlakukan input daring waktu nyata bagi seluruh puskesmas disertai tenggat disiplin agar operator mencari titik sinyal." },
      { id: "e", text: "Mengecualikan sementara enam puskesmas pegunungan dari kewajiban laporan bulanan sampai menara sinyal baru beroperasi." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Menghadirkan arsitektur teknologi tepat guna (offline-first dan sinkronisasi otomatis) yang menjawab kendala geografis nyata sekaligus menjaga standar kualitas data digital secara inklusif. Poin 4 (A): Menjaga kelengkapan data digital dari seluruh wilayah, tetapi membebani mobilisasi tenaga kesehatan secara rutin padahal kendala bisa diatasi lewat fitur luring. Poin 3 (C): Kembali ke metode kertas untuk semua puskesmas menghambat kemajuan digitalisasi di wilayah yang sudah memiliki sinyal baik. Poin 2 (D): Memaksakan input real-time tanpa solusi teknis mengabaikan keterbatasan infrastruktur lapangan. Poin 1 (E): Menghilangkan pelaporan puskesmas pegunungan memutus akuntabilitas layanan kesehatan masyarakat.",
  },
  {
    id: "cpns26_tkp_tik_15",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Verifikasi Dokumen Tanda Tangan Elektronik (TTE)",
    question:
      "Seorang pemohon menyerahkan surat rekomendasi berbentuk PDF berkode QR Tanda Tangan Elektronik (TTE), sekaligus membawa salinan cetak yang tanggal berlakunya tampak berbeda. Langkah verifikasi paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menahan pemrosesan sementara dan meminta pemohon mengurus surat konfirmasi ulang dari penerbit sebelum mengajukan kembali." },
      { id: "b", text: "Menolak seluruh berkas di loket serta menyampaikan bahwa perbedaan tanggal mengindikasikan ketidakwajaran pada dokumen." },
      { id: "c", text: "Memakai salinan cetak berstempel basah sebagai dasar pemrosesan utama karena berkas fisik dinilai lebih lazim di arsip." },
      { id: "d", text: "Memindai QR dan mengecek sertifikat TTE pada PDF asli lewat validator resmi, lalu mengonfirmasi selisih sesuai prosedur." },
      { id: "e", text: "Menerima kedua berkas agar antrean cepat bergerak dan mencatat perbedaan tanggal sebagai keterangan tambahan pada input." },
    ],
    correct: "d",
    scores: { a: 4, b: 3, c: 2, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Memanfaatkan keunggulan kriptografi TTE tersertifikasi melalui validator resmi pada dokumen PDF asli untuk memastikan keutuhan data secara objektif, lalu mengklarifikasi selisih secara profesional. Poin 4 (A): Berhati-hati menjaga keabsahan dokumen, namun langsung meminta warga mengulang pengurusan padahal verifikasi digital TTE bisa dilakukan cepat di tempat. Poin 3 (B): Menolak sebelum memverifikasi bukti kriptografi dan menyinggung ketidakwajaran di loket kurang sesuai etika pelayanan. Poin 2 (C): Mengutamakan versi cetak dibanding dokumen elektronik bertanda tangan tersertifikasi keliru secara tata kelola SPBE. Poin 1 (E): Memproses berkas yang terindikasi berbeda tanpa verifikasi keabsahan berisiko meloloskan dokumen yang telah diubah.",
  },
  {
    id: "cpns26_tkp_tik_16",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Dashboard Kinerja & Transparansi Data",
    question:
      "Anda ditugaskan menyajikan perkembangan realisasi program bulanan untuk rapat pimpinan. Selama ini data dikirim sebagai tabel mentah puluhan halaman sehingga pimpinan kesulitan mengenali unit yang tertinggal. Inisiatif terbaik Anda adalah:",
    options: [
      { id: "a", text: "Melampirkan tabel lengkap sesuai format lama sambil menandai baris unit di bawah target memakai warna sorotan khusus." },
      { id: "b", text: "Mengirim tabel mentah seperti bulan lalu sembari menanyakan kepada pimpinan apakah dibutuhkan pembaruan format laporan." },
      { id: "c", text: "Meringkas seluruh laporan menjadi satu halaman narasi evaluatif singkat tanpa rincian angka per unit agar rapat hemat waktu." },
      { id: "d", text: "Menyusun dashboard visual berisi capaian, tren, dan unit prioritas dengan data sumber terlampir agar keputusan akurat." },
      { id: "e", text: "Menampilkan grafik unit bercapaian tertinggi pada paparan utama sambil menempatkan daftar unit tertinggal di file terpisah." },
    ],
    correct: "d",
    scores: { a: 4, b: 3, c: 2, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Mengolah data mentah menjadi visualisasi kinerja yang tajam dan seimbang sekaligus mempertahankan keterlacakan data sumber sehingga pimpinan mengambil keputusan berbasis bukti secara cepat. Poin 4 (A): Memberi penanda visual pada tabel untuk membantu pembacaan, namun belum seefektif ringkasan tren dan dashboard kinerja. Poin 3 (B): Menunggu arahan tanpa menawarkan perbaikan langsung kurang menunjukkan inisiatif literasi data. Poin 2 (C): Menghilangkan angka pendukung mengurangi ketepatan analisis evaluasi. Poin 1 (E): Menyisihkan unit bermasalah dari paparan utama mengurangi objektivitas dan transparansi pelaporan.",
  },
  {
    id: "cpns26_tkp_tik_17",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Etika Berbagi Dokumen di Grup Pesan",
    question:
      "Anda baru memotret formulir pendaftaran pemohon berisi NIK, alamat rumah, dan nomor rekening untuk keperluan verifikasi internal. Agar data tersebut sampai aman kepada verifikator di gedung lain, cara paling tepat adalah:",
    options: [
      { id: "a", text: "Mengunggah berkas lewat kanal internal terenkripsi khusus verifikator, lalu menghapus salinan sementara di galeri pribadi." },
      { id: "b", text: "Mengirim foto formulir lewat pesan pribadi terenkripsi langsung kepada verifikator terkait agar tidak terbaca pegawai lain." },
      { id: "c", text: "Menyimpan berkas foto pada map fisik tertutup lalu menitipkannya kepada petugas kurir internal gedung menuju meja verifikator." },
      { id: "d", text: "Mengirim berkas tersebut ke grup koordinasi bidang agar seluruh tim verifikasi dapat segera memantau permohonan warga." },
      { id: "e", text: "Mengunggah dokumen ke tautan penyimpanan awan terbuka tanpa login lalu mengirimkan alamat tautannya kepada verifikator." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Mematuhi prinsip akses terbatas (least privilege) pada infrastruktur resmi terenkripsi sekaligus menerapkan higiene data dengan menghapus salinan data pribadi warga (NIK dan rekening) dari perangkat pribadi. Poin 4 (B): Membatasi penerima pesan lebih aman daripada grup besar, namun penggunaan aplikasi pesan pribadi dan penyimpanan foto di galeri tetap rawan kebocoran. Poin 3 (C): Mengurangi paparan digital, tetapi lambat dan kurang memanfaatkan alur sistem elektronik aman yang tersedia. Poin 2 (D): Menyebarkan data pribadi sensitif ke grup bidang melanggar pembatasan akses. Poin 1 (E): Tautan publik tanpa autentikasi mengekspos data pribadi warga ke internet terbuka.",
  },
  {
    id: "cpns26_tkp_tik_18",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penyesuaian Standar Layanan Informasi Website",
    question:
      "Anda menyadari halaman syarat layanan di website resmi instansi masih menampilkan formulir tahun lalu yang sudah tidak berlaku, sehingga banyak warga datang membawa berkas keliru. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengirim pemberitahuan singkat ke subbagian humas bahwa tautan formulir situs sudah usang agar segera dicek." },
      { id: "b", text: "Mengunggah formulir baru di akun media sosial komunitas agar warga mendapat berkas benar sambil menunggu web." },
      { id: "c", text: "Menyiapkan formulir cetak versi terbaru di loket supaya pemohon yang keliru dapat mengisi ulang langsung tanpa pulang." },
      { id: "d", text: "Menyarankan warga yang datang agar mengonfirmasi syarat layanan lewat telepon kantor sebelum membawa berkas." },
      { id: "e", text: "Menyiapkan formulir terbaru terverifikasi, berkoordinasi dengan humas untuk pembaruan situs, dan memasang info sementara." },
    ],
    correct: "e",
    scores: { a: 4, b: 2, c: 3, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Berkolaborasi proaktif lintas unit dengan menyiapkan materi pembaruan siap tayang bagi pengelola website resmi sekaligus memasang informasi transisi di loket agar warga tidak terus dirugikan. Poin 4 (A): Sudah cepat melapor ke unit pengelola situs, tetapi melampirkan formulir terverifikasi akan jauh mempercepat pembaruan nyata. Poin 3 (C): Membantu pemohon yang sudah terlanjur datang, namun tidak menutup sumber kesalahan informasi di situs resmi. Poin 2 (B): Menyebar dokumen lewat kanal non-resmi justru membingungkan warga dan rentan ditiru pihak tidak bertanggung jawab. Poin 1 (D): Membebankan kewajiban konfirmasi ke masyarakat alih-alih memperbaiki informasi resmi instansi.",
  },
  {
    id: "cpns26_tkp_tik_19",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penggunaan Flashdisk Tidak Dikenal di Komputer Dinas",
    question:
      "Seorang pemohon layanan menyerahkan flashdisk pribadinya dan meminta Anda mencolokkannya langsung ke komputer loket yang terhubung ke server utama untuk mencetak berkas permohonan. Prosedur keamanan TIK terbaik yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Menolak mencolokkan flashdisk sesuai kebijakan keamanan dan meminta pemohon membawa salinan cetak berkas sendiri." },
      { id: "b", text: "Memindai flashdisk pemohon terlebih dulu dengan antivirus komputer loket sebelum membuka folder berkas untuk dicetak." },
      { id: "c", text: "Menolak mencolokkan flashdisk ke komputer jaringan utama, lalu mengarahkan unggah lewat kanal resmi atau perangkat isolasi." },
      { id: "d", text: "Mencolokkan flashdisk sebentar sambil menutup aplikasi lain agar berkas cepat tercetak lalu segera mencabutnya kembali." },
      { id: "e", text: "Menyalin berkas dari flashdisk ke folder lokal komputer loket agar mudah dicetak ulang jika terjadi kesalahan cetak." },
    ],
    correct: "c",
    scores: { a: 4, b: 3, c: 5, d: 2, e: 1 },
    discussion:
      "Poin 5 (C): Melindungi jaringan server instansi dari risiko malware/ransomware melalui media USB tak dikenal sekaligus tetap berorientasi layanan dengan memberi jalur unggah resmi atau perangkat pemindaian terisolasi sesuai SOP TI. Poin 4 (A): Taat penuh pada protokol keamanan perangkat, tetapi kurang membantu pemohon menemukan jalur pengiriman berkas yang cepat. Poin 3 (B): Mencolokkan USB ke komputer yang terhubung ke jaringan utama tetap berisiko infeksi sebelum pemindaian selesai. Poin 2 (D): Risiko penularan malware ke jaringan tetap tinggi meski koneksi singkat. Poin 1 (E): Memaparkan jaringan pada malware sekaligus menyimpan data pribadi pemohon secara tidak semestinya.",
  },
  {
    id: "cpns26_tkp_tik_20",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pembelajaran Mandiri Fitur Sistem Baru",
    question:
      "Instansi meluncurkan modul analitik baru untuk memantau capaian anggaran secara waktu nyata, tetapi jadwal sosialisasi untuk unit Anda baru tersedia dua pekan lagi sementara laporan triwulanan dibutuhkan pekan depan. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mempelajari panduan resmi secara mandiri agar laporan anggaran bagian Anda tuntas tepat waktu sebelum sosialisasi digelar." },
      { id: "b", text: "Mempelajari panduan resmi, berlatih di sandbox, berkonsultasi ke helpdesk, lalu membagikan catatan ringkas kepada tim." },
      { id: "c", text: "Menyusun laporan triwulanan memakai format lama dulu sambil mengajukan permintaan percepatan sosialisasi ke panitia TI." },
      { id: "d", text: "Meminta staf unit lain yang sudah mengikuti sosialisasi untuk mengerjakan penarikan data anggaran bidang Anda pekan ini." },
      { id: "e", text: "Langsung menguji berbagai tombol dan simulasi angka di akun produksi aktif agar lebih cepat memahami fitur dasbor baru." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Menggabungkan kemandirian belajar digital secara aman (panduan resmi, lingkungan sandbox, dan helpdesk) dengan berbagi pengetahuan kepada tim sehingga target laporan terpenuhi tanpa merisikokan data produksi. Poin 4 (A): Proaktif belajar mandiri dan menjaga ketepatan tenggat pribadi, namun belum memanfaatkan uji aman maupun berbagi pemahaman ke rekan tim. Poin 3 (C): Berupaya menjaga tenggat, tetapi belum berinisiatif memanfaatkan bahan belajar mandiri untuk beralih ke modul baru. Poin 2 (D): Mengandalkan unit lain mengerjakan tugas inti menghambat penguasaan sistem di bidang sendiri. Poin 1 (E): Mengubah angka uji pada sistem produksi berisiko merusak integritas data anggaran resmi.",
  },
  {
    id: "cpns26_tkp_tik_21",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penggunaan Wi-Fi Publik saat Mengakses Sistem Dinas",
    question:
      "Saat melakukan perjalanan dinas, Anda perlu segera meninjau dokumen data kepegawaian di portal internal instansi dari sebuah kafe yang hanya menyediakan Wi-Fi publik terbuka tanpa kata sandi. Tindakan paling tepat dan aman yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Menunda peninjauan berkas hingga kembali ke kantor tiga hari lagi demi memastikan seluruh data kepegawaian tetap aman." },
      { id: "b", text: "Mengakses portal melalui Wi-Fi kafe memakai mode penyamaran agar riwayat halaman tidak tersimpan di perangkat." },
      { id: "c", text: "Meminta rekan di kantor membacakan poin penting dokumen kepegawaian melalui sambungan telepon sambil mencatat di buku." },
      { id: "d", text: "Memakai tethering seluler pribadi dan VPN resmi instansi sebelum login portal, lalu segera keluar (logout) setelah selesai." },
      { id: "e", text: "Mengakses portal internal lewat Wi-Fi kafe sambil menyimpan kata sandi otomatis agar peninjauan tidak terputus." },
    ],
    correct: "d",
    scores: { a: 4, b: 3, c: 2, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Menjaga kontinuitas tugas mendesak sekaligus menerapkan protokol keamanan jaringan yang benar (tethering seluler pribadi, VPN resmi instansi, dan logout) guna mencegah penyadapan (man-in-the-middle) di Wi-Fi publik. Poin 4 (A): Sangat berhati-hati melindungi kerahasiaan data, namun menunda pekerjaan mendesak tiga hari padahal tersedia jalur aman via tethering dan VPN. Poin 3 (B): Mode penyamaran hanya mencegah riwayat lokal, bukan mengenkripsi lalu lintas data di jaringan publik terbuka. Poin 2 (C): Membacakan data kepegawaian di ruang publik kafe tetap rawan didengar pihak luar. Poin 1 (E): Membuka portal dinas di Wi-Fi terbuka sambil menyimpan kredensial membuka risiko pengambilalihan akun.",
  },
  {
    id: "cpns26_tkp_tik_22",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Aktivasi Autentikasi Dua Faktor (2FA) Akun Layanan",
    question:
      "Tim keamanan siber instansi mewajibkan seluruh pegawai mengaktifkan autentikasi dua faktor (2FA) pada akun surel dan aplikasi keuangan dalam 3 hari, namun beberapa rekan senior merasa prosesnya rumit. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mengaktifkan 2FA pada seluruh akun pribadi Anda lebih awal sesuai panduan agar tenggat keamanan terpenuhi tertib." },
      { id: "b", text: "Segera mengaktifkan 2FA di akun pribadi sesuai panduan resmi, lalu mendampingi rekan senior agar keamanan unit merata." },
      { id: "c", text: "Mengusulkan ke tim TI agar kewajiban 2FA diprioritaskan dulu bagi operator keuangan sembari memberi masa transisi." },
      { id: "d", text: "Menunggu hari ketiga sembari memantau apakah aplikasi autentikator berjalan lancar pada perangkat pegawai lainnya." },
      { id: "e", text: "Menyarankan penggunaan satu ponsel dinas bersama untuk menerima kode OTP seluruh pegawai bidang supaya lebih praktis." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Memadukan kepatuhan cepat pada standar keamanan siber (2FA) dengan pendampingan kolaboratif bagi rekan senior karena ketahanan siber instansi bergantung pada perlindungan merata di setiap akun. Poin 4 (A): Patuh dan disiplin secara individu, namun belum berkontribusi mengurangi kerentanan pada akun rekan satu unit. Poin 3 (C): Mengecualikan sebagian pegawai sementara tetap menyisakan celah peretasan akun berhak akses. Poin 2 (D): Menunda aktivasi memperpanjang risiko penyalahgunaan akun. Poin 1 (E): Berbagi satu penerima OTP merusak akuntabilitas identitas dan melemahkan prinsip autentikasi personal.",
  },
  {
    id: "cpns26_tkp_tik_23",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pencegahan Kebocoran Data pada Layanan Pengaduan Daring",
    question:
      "Saat hendak mempublikasikan rekap tindak lanjut pengaduan masyarakat di situs resmi sebagai wujud keterbukaan informasi, Anda melihat tabel staf masih memuat kolom NIK, nomor telepon, dan alamat lengkap pelapor. Tindakan paling tepat adalah:",
    options: [
      { id: "a", text: "Mengonversi tabel tersebut ke format PDF terkunci tanpa fitur salin teks sebelum ditayangkan agar datanya lebih terlindungi." },
      { id: "b", text: "Menunda publikasi rekap pengaduan di situs web hingga tim hukum menerbitkan pedoman baru terkait format keterbukaan data." },
      { id: "c", text: "Menghapus kolom NIK dari tabel rekap tetapi tetap menyertakan nomor telepon pelapor sebagai bukti keabsahan laporan warga." },
      { id: "d", text: "Menayangkan tabel lengkap tersebut sebagai bentuk akuntabilitas publik agar masyarakat yakin seluruh laporan ditindaklanjuti." },
      { id: "e", text: "Menyamarkan seluruh data pribadi pelapor sesuai UU PDP, menayangkan ringkasan status, dan memperbarui templat ekspor." },
    ],
    correct: "e",
    scores: { a: 4, b: 3, c: 2, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Menyeimbangkan asas keterbukaan informasi publik (UU KIP) dengan pelindungan data pribadi (UU No. 27 Tahun 2022 tentang PDP) sekaligus mencegah kesalahan berulang lewat pembaruan templat ekspor. Poin 4 (A): Berupaya membatasi penyalinan otomatis, tetapi data pribadi sensitif tetap terbaca secara visual dan masih melanggar UU PDP. Poin 3 (B): Menahan publikasi mengurangi pemenuhan hak transparansi publik padahal kolom data pribadi bisa segera dihapus. Poin 2 (C): Nomor telepon termasuk data pribadi yang tetap wajib dilindungi. Poin 1 (D): Mempublikasikan identitas lengkap pelapor melanggar kerahasiaan data warga.",
  },
  {
    id: "cpns26_tkp_tik_24",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Aksesibilitas Portal Layanan bagi Penyandang Disabilitas",
    question:
      "Anda terlibat dalam perancangan ulang portal perizinan daring instansi. Saat uji coba, pengguna tunanetra yang memakai pembaca layar (screen reader) kesulitan karena tombol hanya berupa ikon tanpa teks alternatif dan kontras warna rendah. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Memprioritaskan perbaikan aksesibilitas (teks alternatif, navigasi keyboard, kontras) dan melibatkan disabilitas dalam uji." },
      { id: "b", text: "Menambahkan tombol panggilan cepat dan nomor layanan bantuan khusus di halaman depan agar pemohon tunanetra terbantu segera." },
      { id: "c", text: "Mencatat temuan aksesibilitas tersebut dalam daftar rencana pengembangan tahap berikutnya setelah peluncuran versi utama." },
      { id: "d", text: "Menyediakan panduan pendaftaran khusus bagi pendamping keluarga agar pengajuan pemohon tunanetra dapat berjalan lebih lancar." },
      { id: "e", text: "Mempertahankan desain antarmuka saat ini terlebih dulu karena mayoritas statistik pemohon portal belum memakai pembaca layar." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menerapkan prinsip layanan digital inklusif sesuai standar aksesibilitas WCAG dan hak penyandang disabilitas dengan memperbaiki akar kendala teknis sekaligus melibatkan pengguna terdampak dalam pengujian ulang. Poin 4 (B): Menyediakan jalur bantuan alternatif yang bermanfaat, tetapi belum mewujudkan kemandirian akses digital bagi penyandang disabilitas. Poin 3 (C): Menunda perbaikan dasar aksesibilitas berarti menunda kesetaraan layanan publik. Poin 2 (D): Mengandalkan pendamping keluarga mengurangi otonomi dan privasi data warga disabilitas. Poin 1 (E): Membiarkan hambatan aksesibilitas dengan alasan porsi pengguna sedikit bersifat diskriminatif.",
  },
  {
    id: "cpns26_tkp_tik_25",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penanganan Serangan Rekayasa Sosial (Social Engineering) lewat Telepon",
    question:
      "Seseorang menelepon ke meja kerja Anda mengaku dari pusat data kementerian dan meminta Anda segera membacakan kode verifikasi (OTP) yang baru masuk ke ponsel dinas dengan alasan pemeliharaan darurat server. Langkah paling tepat adalah:",
    options: [
      { id: "a", text: "Menolak memberikan kode OTP dan segera mengakhiri panggilan telepon tersebut demi menjaga keamanan akun dinas Anda sendiri." },
      { id: "b", text: "Meminta penelepon mengirimkan surat tugas atau pesan resmi ke surel dinas Anda terlebih dulu sebelum memutuskan langkah lanjut." },
      { id: "c", text: "Menolak membacakan OTP, mengakhiri telepon, memverifikasi ke helpdesk resmi, dan melapor indikasi rekayasa sosial." },
      { id: "d", text: "Menanyakan nomor induk pegawai dan nama atasan penelepon terlebih dahulu untuk menilai apakah permintaannya dapat dipercaya." },
      { id: "e", text: "Membacakan kode OTP setelah penelepon berjanji mengirimkan berita acara pemeliharaan darurat server melalui kanal resmi." },
    ],
    correct: "c",
    scores: { a: 4, b: 3, c: 5, d: 2, e: 1 },
    discussion:
      "Poin 5 (C): Menerapkan verifikasi lintas kanal (out-of-band verification) dan kesadaran keamanan siber kolektif: menolak tegas penyerahan OTP, memastikan ke helpdesk resmi, serta melaporkan pola rekayasa sosial agar pegawai lain terlindungi. Poin 4 (A): Berhasil melindungi kredensial pribadi secara cepat, tetapi tidak melapor sehingga pelaku masih leluasa menyasar pegawai lain. Poin 3 (B): Membuka interaksi lanjutan lewat surel masih berisiko pancingan phishing tambahan padahal petugas resmi tidak pernah meminta OTP. Poin 2 (D): Nama dan NIP mudah dipalsukan atau diambil dari data publik. Poin 1 (E): Membacakan OTP langsung menyerahkan kendali akun dinas kepada penyerang.",
  },
  {
    id: "cpns26_tkp_tik_26",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Integrasi Data Lintas Unit untuk Mengurangi Duplikasi Berkas",
    question:
      "Warga sering mengeluhkan kewajiban mengunggah ulang pindaian dokumen identitas yang sama pada tiga aplikasi berbeda di lingkungan pemerintah daerah Anda. Sebagai analis sistem layanan, langkah inovatif paling tepat yang Anda dorong adalah:",
    options: [
      { id: "a", text: "Menambahkan panduan kompresi berkas serta notifikasi ukuran file pada ketiga aplikasi agar warga tidak mengalami gagal unggah." },
      { id: "b", text: "Mengusulkan interoperabilitas data antaraplikasi sesuai SPBE dan kontrol akses agar warga cukup verifikasi data sekali." },
      { id: "c", text: "Menugaskan operator loket mengunduh berkas dari aplikasi pertama lalu mengunggahnya kembali ke dua aplikasi lain untuk warga." },
      { id: "d", text: "Menjelaskan lewat laman bantuan bahwa setiap dinas wajib menyimpan salinan identitas terpisah demi kelengkapan arsip unit." },
      { id: "e", text: "Membuka folder penyimpanan bersama berisi seluruh dokumen identitas warga agar tiap staf dinas dapat mengambilnya langsung." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Mendorong prinsip interoperabilitas SPBE (Perpres 95/2018) dan Satu Data Indonesia berbasis kontrol akses aman serta persetujuan warga sehingga duplikasi unggah berkas terselesaikan di akar arsitekturnya. Poin 4 (A): Meningkatkan kenyamanan teknis pengunggahan, namun belum menghapus beban pengulangan berkas di tiga aplikasi terpisah. Poin 3 (C): Memindahkan beban ke petugas secara manual tidak efisien dan rentan kesalahan salin data. Poin 2 (D): Mempertahankan silo birokrasi antarunit layanan. Poin 1 (E): Folder bersama tanpa pembatasan hak akses melanggar prinsip least privilege dan UU PDP.",
  },
  {
    id: "cpns26_tkp_tik_27",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pencadangan (Backup) & Pemulihan Data Penting",
    question:
      "Komputer utama di unit pelayanan Anda yang menyimpan ratusan dokumen rancangan laporan anggaran mulai menunjukkan tanda kerusakan hard disk, sementara jadwal pencadangan rutin belum berjalan tertib. Tindakan paling tepat yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Segera menyalin seluruh dokumen penting ke server penyimpanan resmi instansi agar laporan tetap aman diakses tim." },
      { id: "b", text: "Mencetak seluruh rancangan laporan anggaran ke dalam berkas fisik sebagai salinan pengaman sementara sebelum ditangani." },
      { id: "c", text: "Menyalin dokumen penting unit ke flashdisk pribadi berkapasitas besar agar mudah dikembalikan saat perangkat diperbaiki." },
      { id: "d", text: "Mencadangkan data ke penyimpanan resmi terenkripsi, melapor TI untuk ganti perangkat, dan menyusun jadwal backup rutin." },
      { id: "e", text: "Mengurangi beban penyimpanan dengan memindahkan file lama ke partisi lain sambil menunggu jadwal servis perangkat rutin." },
    ],
    correct: "d",
    scores: { a: 4, b: 3, c: 2, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Mengamankan aset data negara ke media resmi terenkripsi, melaporkan kerusakan keras ke TI untuk penanganan tuntas, serta membangun jadwal pencadangan berkala agar risiko serupa tidak terulang. Poin 4 (A): Berhasil menyelamatkan data ke repositori resmi, tetapi belum menindaklanjuti kerusakan perangkat keras maupun memperbaiki tata kelola backup unit. Poin 3 (B): Salinan cetak membantu menjaga isi naskah, namun sulit diolah kembali secara digital dan tidak efisien. Poin 2 (C): Memindahkan dokumen anggaran ke flashdisk pribadi membuka risiko kehilangan dan kebocoran data. Poin 1 (E): Tetap mengandalkan hard disk yang mulai rusak berisiko menyebabkan kehilangan data permanen.",
  },
  {
    id: "cpns26_tkp_tik_28",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penguncian Layar Komputer Kerja saat Meninggalkan Meja",
    question:
      "Anda melihat seorang rekan meninggalkan meja kerjanya untuk makan siang dengan layar komputer masih terbuka menampilkan dasbor keuangan instansi dan akun persetujuan masih aktif, padahal banyak tamu lalu lalang di koridor. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengunci layar komputer (Win+L) tanpa melihat data, lalu mengingatkan rekan secara santun saat kembali ke meja kerja." },
      { id: "b", text: "Segera menghubungi rekan lewat pesan agar lekas kembali mengunci komputernya sambil mengawasi area meja dari jarak aman." },
      { id: "c", text: "Menunggu rekan selesai makan siang di sekitar ruangan lalu mengingatkan pentingnya penguncian layar pada waktu jeda kerja." },
      { id: "d", text: "Mematikan tombol daya perangkat keras secara langsung agar tampilan dasbor keuangan tertutup seketika dari jangkauan tamu." },
      { id: "e", text: "Memeriksa angka pada dasbor keuangan tersebut dulu untuk memastikan tidak ada transaksi ganjil sebelum menutup jendela." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Langsung menutup celah akses fisik (clean desk & screen lock policy) secara instan tanpa mengintip data atau merusak pekerjaan yang belum tersimpan, dilanjutkan edukasi santun kepada rekan. Poin 4 (B): Proaktif menjaga keamanan area dan menghubungi pemilik akun, namun layar tetap terbuka selama rekan dalam perjalanan kembali. Poin 3 (C): Tidak segera menutup akses aktif sehingga celah paparan visual tetap berlangsung. Poin 2 (D): Mematikan daya paksa berisiko merusak berkas yang belum disimpan dan sistem perangkat keras. Poin 1 (E): Memeriksa data keuangan pada akun milik orang lain melanggar kewenangan akses dan kerahasiaan data.",
  },
  {
    id: "cpns26_tkp_tik_29",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Validasi Otomatis untuk Mengurangi Kesalahan Input Data",
    question:
      "Dalam pendataan bantuan sosial, tim Anda kerap menerima spreadsheet dari kecamatan dengan format tanggal, NIK, dan ejaan wilayah tidak seragam sehingga verifikasi memakan waktu berhari-hari. Langkah paling efektif yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Mengirimkan surat edaran beserta contoh tabel format baku kepada seluruh operator kecamatan agar input data lebih seragam." },
      { id: "b", text: "Menambah jam kerja tim di akhir bulan untuk memeriksa dan menyeragamkan ejaan serta format tanggal data secara manual." },
      { id: "c", text: "Mengembalikan berkas spreadsheet yang formatnya belum sesuai ke kecamatan terkait agar operator memperbaiki ulang sendiri." },
      { id: "d", text: "Memisahkan baris data warga berformat keliru dari daftar penetapan bulanan supaya penyaluran bagi data valid tidak tertunda." },
      { id: "e", text: "Merancang templat bervalidasi otomatis (dropdown wilayah, panjang NIK, format tanggal) disertai panduan singkat operator." },
    ],
    correct: "e",
    scores: { a: 4, b: 3, c: 2, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Memanfaatkan fitur validasi input digital di hulu (dropdown wilayah, validasi panjang 16 digit NIK, format tanggal baku) disertai panduan singkat sehingga akurasi meningkat dan beban verifikasi manual terpangkas. Poin 4 (A): Berkoordinasi secara formal dengan memberi contoh baku, namun tanpa kontrol teknis pada templat kesalahan ketik manusia masih sering terjadi. Poin 3 (B): Bekerja keras secara manual tidak memperbaiki akar permasalahan kualitas input. Poin 2 (C): Mengembalikan berkas tanpa perangkat bantu memperlambat pendataan. Poin 1 (D): Menyisihkan data warga yang berhak hanya karena kesalahan format operator merugikan penerima bantuan.",
  },
  {
    id: "cpns26_tkp_tik_30",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pengelolaan Komentar & Disinformasi tentang Layanan di Media Sosial",
    question:
      "Akun media sosial resmi instansi Anda dibanjiri komentar warga yang bingung karena beredar poster palsu tentang syarat pendaftaran program bantuan yang berbeda dari aturan resmi. Sebagai pengelola kanal digital instansi, langkah terbaik adalah:",
    options: [
      { id: "a", text: "Menjawab komentar warga satu per satu dengan menyertakan tautan resmi persyaratan program agar penanya mendapat kejelasan." },
      { id: "b", text: "Menunggu arahan rapat pimpinan humas sebelum menerbitkan tanggapan tertulis agar narasi klarifikasi instansi seragam." },
      { id: "c", text: "Menerbitkan infografis klarifikasi resmi benar vs hoaks, menyematkannya di atas kanal, dan membalas warga dengan tautan." },
      { id: "d", text: "Membatasi sementara kolom komentar pada unggahan program bantuan agar informasi simpang siur tidak makin menyebar luas." },
      { id: "e", text: "Menghapus komentar warga yang memuat kutipan poster palsu sekaligus memblokir akun pengunggahnya demi menjaga ruang publik." },
    ],
    correct: "c",
    scores: { a: 4, b: 3, c: 5, d: 2, e: 1 },
    discussion:
      "Poin 5 (C): Mengatasi disinformasi publik secara cepat, visual, dan menjangkau luas lewat infografis klarifikasi yang disematkan (pinned) sekaligus tetap responsif menjawab pertanyaan warga dengan tautan sumber resmi. Poin 4 (A): Responsif membantu penanya, tetapi tanpa unggahan klarifikasi utama jangkauannya terbatas sehingga kebingungan massal tetap berlanjut. Poin 3 (B): Lamban merespons disinformasi memperbesar jumlah warga yang terlanjur salah syarat. Poin 2 (D) & Poin 1 (E): Menutup ruang dialog atau memblokir warga yang bertanya menurunkan keterbukaan dan kepercayaan publik.",
  },
  {
    id: "cpns26_tkp_tik_31",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penggunaan Perangkat Lunak Berlisensi Resmi",
    question:
      "Untuk menyunting video sosialisasi layanan publik, seorang rekan mengusulkan memasang perangkat lunak bajakan dari situs tidak resmi pada komputer dinas karena anggaran langganan berbayar belum tersedia. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menolak perangkat lunak bajakan dan mengusulkan penundaan produksi video hingga anggaran lisensi resmi tersedia." },
      { id: "b", text: "Menyarankan penyuntingan dilakukan pada laptop pribadi dulu lalu memindahkan berkas video jadi ke komputer dinas." },
      { id: "c", text: "Menolak aplikasi bajakan demi hukum dan keamanan, memakai alternatif open-source resmi TI, serta mengajukan lisensi." },
      { id: "d", text: "Memakai aplikasi tersebut sementara pada komputer luring yang diputus dari jaringan lalu menghapusnya usai produksi." },
      { id: "e", text: "Memasang aplikasi bajakan itu di komputer tim humas agar seluruh petugas bisa membantu mempercepat jadwal tayang." },
    ],
    correct: "c",
    scores: { a: 4, b: 3, c: 5, d: 2, e: 1 },
    discussion:
      "Poin 5 (C): Patuh terhadap UU Hak Cipta dan kebersihan siber (aplikasi bajakan sering disisipi malware/ransomware) sekaligus solutif memakai perangkat lunak sumber terbuka (open-source) legal yang disetujui TI sembari mengusulkan lisensi resmi. Poin 4 (A): Patuh pada legalitas dan keamanan, namun kurang solutif menjaga keberlanjutan produksi sosialisasi publik. Poin 3 (B), Poin 2 (D), dan Poin 1 (E): Tetap menggunakan perangkat lunak ilegal yang melanggar hukum dan berisiko membawa malware ke aset dinas.",
  },
  {
    id: "cpns26_tkp_tik_32",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Transparansi Pelacakan Status Berkas (Tracking) bagi Pemohon",
    question:
      "Banyak warga berulang kali datang ke kantor atau menelepon hanya untuk menanyakan sampai tahap mana berkas izinnya diproses. Perbaikan berbasis TIK paling berdampak yang dapat Anda usulkan adalah:",
    options: [
      { id: "a", text: "Menayangkan pembaruan daftar nomor pendaftaran berkas yang telah rampung pada papan informasi lobi setiap akhir pekan." },
      { id: "b", text: "Mencantumkan nomor pesan instan pribadi masing-masing verifikator di tanda terima agar pemohon bisa bertanya langsung." },
      { id: "c", text: "Menetapkan aturan bahwa pemohon baru dapat menghubungi pusat informasi setelah melewati batas estimasi tiga puluh hari." },
      { id: "d", text: "Menempatkan petugas informasi tambahan di pintu lobi untuk menyaring warga yang sekadar ingin menanyakan progres berkas." },
      { id: "e", text: "Menyediakan pelacakan berkas daring berbasis nomor resi/QR dengan notifikasi otomatis di tiap tahap agar transparan." },
    ],
    correct: "e",
    scores: { a: 4, b: 3, c: 2, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Menerapkan layanan publik digital yang transparan dan waktu nyata (tracking nomor resi/QR dan notifikasi tahap) untuk memangkas biaya transportasi warga, mengurangi kepadatan loket, dan menutup celah pungli. Poin 4 (A): Menunjukkan niat keterbukaan informasi, namun bersifat manual, berkala mingguan, dan tetap mengharuskan warga hadir fisik. Poin 3 (B): Membuka kontak pribadi verifikator mengaburkan batas privasi dan rawan transaksi informal di luar sistem. Poin 2 (C) & Poin 1 (D): Tidak memberikan kepastian informasi progres layanan kepada masyarakat.",
  },
  {
    id: "cpns26_tkp_tik_33",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Verifikasi Keaslian Tautan Situs Pemerintah (.go.id)",
    question:
      "Anda menerima surel berisi tautan pembaruan data kepegawaian yang memakai alamat mirip situs resmi instansi tetapi berakhiran domain umum mencurigakan dan meminta pengisian kata sandi akun ASN. Tindakan paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Segera memindahkan surel mencurigakan tersebut ke folder spam lalu menghapusnya permanen dari kotak masuk akun dinas." },
      { id: "b", text: "Tidak mengeklik tautan, memverifikasi lewat portal resmi (.go.id), dan melapor ke tim CSIRT/TI untuk pemblokiran domain." },
      { id: "c", text: "Membuka tautan tersebut sekilas tanpa memasukkan kata sandi guna memeriksa kesesuaian logo dan tata letak portal dinas." },
      { id: "d", text: "Meneruskan isi surel beserta tautannya ke grup koordinasi unit agar rekan lain membantu memastikan keaslian pengirim." },
      { id: "e", text: "Mengisi formulir pembaruan data tersebut lalu mengganti sandi portal kepegawaian segera setelah input selesai." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Mengenali teknik typosquatting domain, melakukan verifikasi langsung ke alamat resmi berakhiran .go.id, dan melaporkan indikasi phishing ke tim keamanan siber/TI agar domain tiruan diblokir di tingkat organisasi. Poin 4 (A): Melindungi akun sendiri dari jebakan phishing, tetapi gagal memberi peringatan teknis ke TI sehingga pegawai lain masih berisiko. Poin 3 (C): Mengeklik tautan phishing tetap memaparkan peramban pada ancaman drive-by download atau pelacakan aktif. Poin 2 (D): Meneruskan tautan berbahaya ke grup memperluas potensi korban. Poin 1 (E): Memasukkan kredensial di situs palsu langsung membocorkan akun dinas.",
  },
  {
    id: "cpns26_tkp_tik_34",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Manajemen Hak Akses Setelah Mutasi Pegawai",
    question:
      "Seorang pegawai di unit Anda baru saja dimutasi ke instansi daerah lain pekan lalu, tetapi Anda mendapati akunnya masih aktif memiliki hak akses penuh (admin) pada aplikasi basis data layanan unit Anda. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menghubungi pegawai yang telah mutasi secara langsung untuk memintanya tidak lagi masuk ke sistem basis data unit Anda." },
      { id: "b", text: "Mencatat temuan akun aktif tersebut untuk dimasukkan sebagai agenda pembersihan rutin pada audit akses akhir semester." },
      { id: "c", text: "Mempertahankan sementara akun tersebut hingga masa transisi satu bulan usai bila sewaktu-waktu diperlukan konsultasi teknis." },
      { id: "d", text: "Mengajukan pencabutan hak akses akun ke admin TI sesuai SOP offboarding dan mendokumentasikan berita acara serah terima." },
      { id: "e", text: "Mengubah kata sandi akun tersebut lalu menyerahkannya kepada pegawai pengganti agar alur pengelolaan basis data tak terhenti." },
    ],
    correct: "d",
    scores: { a: 4, b: 3, c: 2, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Menerapkan prinsip least privilege dan manajemen identitas/akses (IAM offboarding) secara prosedural segera setelah mutasi sehingga integritas data dan akuntabilitas audit trail tetap terjaga. Poin 4 (A): Menunjukkan kewaspadaan keamanan, tetapi bergantung pada komitmen lisan bukan kontrol akses sistem yang teraudit. Poin 3 (B): Menunggu audit berkala membiarkan akun berhak akses tinggi terbuka terlalu lama. Poin 2 (C): Membiarkan pegawai luar instansi memegang akses admin melanggar batas kewenangan. Poin 1 (E): Mengalihkan akun personal ke pegawai lain merusak integritas jejak audit sistem.",
  },
  {
    id: "cpns26_tkp_tik_35",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penanganan Error Sistem Saat Puncak Layanan",
    question:
      "Pada hari terakhir pendaftaran program beasiswa daerah, portal pendaftaran mengalami lonjakan trafik sehingga halaman unggah dokumen melambat dan memunculkan pesan galat bagi pendaftar. Sebagai koordinator operasional layanan, respons terbaik Anda adalah:",
    options: [
      { id: "a", text: "Berkoordinasi dengan TI menstabilkan server, merilis info progres transparan, dan mengusulkan perpanjangan waktu adil." },
      { id: "b", text: "Segera menghubungi tim infrastruktur TI untuk menaikkan kapasitas server secara darurat hingga proses unggah kembali lancar." },
      { id: "c", text: "Memantau beban trafik hingga malam hari sambil menyiapkan jawaban standar di layanan bantuan bila ada pendaftar bertanya." },
      { id: "d", text: "Mengunggah imbauan di media sosial agar masyarakat terbiasa mendaftar lebih awal dan tidak menumpuk di hari penutupan." },
      { id: "e", text: "Menonaktifkan sementara halaman pendaftaran tanpa pemberitahuan jadwal buka kembali hingga beban server kembali stabil." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menggabungkan respons teknis cepat (eskalasi kapasitas TI), komunikasi publik transparan untuk meredam kepanikan pendaftar, dan perlindungan hak warga lewat usulan perpanjangan waktu proporsional jika gangguan berdampak signifikan. Poin 4 (B): Sigap menyelesaikan akar teknis di sisi server, namun pendaftar dibiarkan cemas tanpa kepastian informasi dan perlindungan tenggat. Poin 3 (C): Terlalu pasif menghadapi insiden puncak layanan. Poin 2 (D): Menyalahkan kebiasaan pendaftar saat sistem sedang bermasalah kurang empatik dan tidak menyelesaikan kendala. Poin 1 (E): Menutup akses pendaftaran tanpa kejelasan merugikan hak pendaftar.",
  },
  {
    id: "cpns26_tkp_tik_36",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Etika Penggunaan Perangkat Dinas untuk Urusan Pribadi",
    question:
      "Laptop dinas yang dilengkapi akses jaringan internal instansi Anda bawa pulang untuk menyelesaikan laporan akhir pekan. Anggota keluarga meminta meminjam laptop tersebut untuk mengunduh gim dari situs gratis. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menolak tegas peminjaman laptop dinas karena aturan penggunaan perangkat inventaris kantor tidak boleh ditawar lagi." },
      { id: "b", text: "Mengizinkan pemakaian sebentar untuk membuka situs hiburan sambil mengawasi agar tidak membuka folder dokumen dinas." },
      { id: "c", text: "Membuat akun pengguna tamu terpisah di laptop dinas sebelum meminjamkannya agar berkas kerja tidak mudah terhapus." },
      { id: "d", text: "Meminjamkan laptop tersebut sepanjang akhir pekan dengan pesan agar seluruh berkas gim dihapus sebelum Senin pagi." },
      { id: "e", text: "Menolak lembut dengan menjelaskan risiko virus bagi data dinas, lalu menawarkan perangkat pribadi atau hiburan lain." },
    ],
    correct: "e",
    scores: { a: 4, b: 3, c: 2, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Menegakkan kebijakan keamanan aset TIK negara (mencegah infeksi malware dari situs unduhan tidak tepercaya dan melindungi akses jaringan dinas) sekaligus berkomunikasi bijak dengan menyediakan alternatif perangkat pribadi. Poin 4 (A): Tegas menjaga keamanan perangkat dinas, namun cara penyampaiannya kaku tanpa memberi penjelasan edukatif. Poin 3 (B), Poin 2 (C), dan Poin 1 (D): Tetap memaparkan laptop dinas yang terhubung ke sistem internal pada risiko malware, pencurian kredensial, dan pelanggaran tata kelola BMN.",
  },
  {
    id: "cpns26_tkp_tik_37",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pemanfaatan Repositori Dokumen Bersama untuk Versi Tunggal",
    question:
      "Penyusunan laporan lintas bidang sering terkendala karena anggota tim mengirim ulang file revisi berkali-kali lewat grup pesan dengan nama tidak teratur sehingga banyak bagian saling menimpa. Solusi digital paling efektif yang Anda terapkan adalah:",
    options: [
      { id: "a", text: "Menetapkan aturan wajib pencantuman tanggal dan inisial penyunting pada nama berkas tiap kali dikirim di grup pesan." },
      { id: "b", text: "Menunjuk satu koordinator khusus untuk menerima seluruh salinan revisi dan menggabungkannya secara terpusat tiap sore." },
      { id: "c", text: "Menyiapkan dokumen kolaborasi di repositori awan resmi dengan hak edit, riwayat versi, dan penamaan baku tunggal." },
      { id: "d", text: "Meminta tiap bidang mencetak hasil suntingannya masing-masing untuk dicocokkan bersama dalam rapat finalisasi dokumen." },
      { id: "e", text: "Menyerahkan bagian laporan masing-masing bidang sebagai lampiran terpisah kepada pimpinan agar tidak terjadi tumpang tindih." },
    ],
    correct: "c",
    scores: { a: 4, b: 3, c: 5, d: 2, e: 1 },
    discussion:
      "Poin 5 (C): Menerapkan konsep sumber kebenaran tunggal (single source of truth) pada repositori awan resmi instansi dengan pengaturan hak sunting, riwayat versi (version history), dan konvensi penamaan baku sehingga kolaborasi lintas bidang rapi dan aman. Poin 4 (A): Membantu keterbacaan urutan revisi, tetapi pengiriman file terpisah lewat grup tetap rawan konflik penyuntingan paralel. Poin 3 (B): Menciptakan hambatan (bottleneck) pada satu penggabung manual. Poin 2 (D): Kembali ke proses cetak manual kurang efisien. Poin 1 (E): Memecah laporan melanggar tujuan integrasi dokumen lintas bidang.",
  },
  {
    id: "cpns26_tkp_tik_38",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Deteksi Indikasi Ransomware pada Komputer Kantor",
    question:
      "Saat membuka komputer kantor di pagi hari, beberapa dokumen mendadak berubah ekstensinya dan muncul jendela pesan yang meminta pembayaran tebusan agar file bisa dibuka kembali. Langkah tanggap darurat pertama yang paling tepat adalah:",
    options: [
      { id: "a", text: "Memutus koneksi LAN/Wi-Fi agar tak menyebar ke server, menolak tebusan, dan melapor ke tim CSIRT/TI untuk pemulihan." },
      { id: "b", text: "Menjalankan ulang komputer dan memindai sistem memakai antivirus bawaan sambil memeriksa apakah berkas masih bisa dibuka." },
      { id: "c", text: "Membiarkan layar tetap menyala tanpa menutup aplikasi sambil menunggu tim TI datang saat jam operasional layanan dimulai." },
      { id: "d", text: "Mencolokkan flashdisk ke komputer terinfeksi untuk segera menyelamatkan berkas tersisa sebelum dipindahkan ke meja rekan." },
      { id: "e", text: "Mempertimbangkan pembayaran tebusan lewat kas operasional darurat agar dokumen pelayanan warga bisa segera dipulihkan." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menerapkan prosedur respons insiden ransomware standar BSSN/CSIRT: segera isolasi jaringan (cabut LAN/putus Wi-Fi) untuk mencegah penyebaran lateral ke server, tidak membayar tebusan, dan eskalasi cepat ke TI demi pemulihan dari cadangan bersih. Poin 4 (B): Tidak menyebarkan lewat USB atau membayar tebusan, tetapi gagal memutus jaringan segera sehingga perambatan ke server tetap berisiko. Poin 3 (C): Membiarkan perangkat tetap terhubung jaringan memperluas dampak enkripsi. Poin 2 (D): Media USB memicu penularan ke komputer lain. Poin 1 (E): Membayar tebusan tidak menjamin pemulihan data dan melanggar akuntabilitas keuangan negara.",
  },
  {
    id: "cpns26_tkp_tik_39",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Kualitas Data & Visualisasi Dasbor untuk Pimpinan",
    question:
      "Pimpinan meminta ringkasan tren pengaduan warga 6 bulan terakhir untuk rapat evaluasi siang ini, sementara data mentah yang tersedia berupa ribuan baris catatan aplikasi. Pemanfaatan TIK paling profesional yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Menyusun tabel rekapitulasi jumlah total pengaduan selama enam bulan dengan rincian per bulan agar angka tetap presisi." },
      { id: "b", text: "Mengolah data lewat pivot dan grafik tren bulanan, kategori terbanyak, dan rerata waktu selesai plus dua rekomendasi." },
      { id: "c", text: "Mengambil sampel dua puluh pengaduan terbaru sebagai gambaran cepat kondisi layanan untuk dibahas dalam rapat evaluasi." },
      { id: "d", text: "Mengirimkan seluruh file mentah ribuan baris tersebut kepada pimpinan agar setiap detail catatan bisa dilihat langsung." },
      { id: "e", text: "Menyusun estimasi persentase keluhan berdasarkan ingatan tren laporan harian karena tenggat rapat siang dianggap sempit." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Memanfaatkan kemampuan analisis dan visualisasi data (pivot/grafik) untuk menyajikan tren bulanan, kategori dominan, dan indikator waktu layanan (SLA) lengkap dengan rekomendasi perbaikan konkret bagi pengambil keputusan. Poin 4 (A): Menyajikan data agregat yang akurat, tetapi kurang membantu mengidentifikasi akar kategori masalah dan rekomendasi tindak lanjut. Poin 3 (C): Sampel kecil terlalu bias untuk mewakili kondisi enam bulan. Poin 2 (D): Menyerahkan data mentah membebani pimpinan tanpa nilai tambah analisis. Poin 1 (E): Menggunakan perkiraan tanpa olahan data melanggar prinsip integritas berbasis bukti.",
  },
  {
    id: "cpns26_tkp_tik_40",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Umpan Balik Pengguna untuk Penyempurnaan Aplikasi Publik",
    question:
      "Setelah aplikasi layanan daring baru di instansi Anda berjalan sebulan, peringkat pengguna di toko aplikasi menurun karena banyak warga mengeluhkan alur unggah foto KTP kerap gagal di ponsel berspesifikasi rendah. Sikap adaptif terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengangkat keluhan warga tersebut dalam rapat evaluasi bulanan unit agar tim pengembang mengetahui adanya kendala unggah." },
      { id: "b", text: "Membalas ulasan pengguna di toko aplikasi dengan permohonan maaf serta panduan memotong ukuran foto secara manual dulu." },
      { id: "c", text: "Menambahkan keterangan spesifikasi minimum ponsel di halaman deskripsi aplikasi agar warga menyesuaikan perangkat mereka." },
      { id: "d", text: "Menganalisis pola log eror, mengusulkan kompresi gambar otomatis dan unggah ringan ke tim TI, lalu memantau hasilnya." },
      { id: "e", text: "Mengajak pegawai internal instansi mengunggah ulasan positif di toko aplikasi agar citra layanan digital kembali membaik." },
    ],
    correct: "d",
    scores: { a: 4, b: 3, c: 2, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Menerapkan prinsip layanan digital berpusat pada pengguna (user-centered government) dengan menganalisis bukti log eror, merekomendasikan perbaikan teknis tepat sasaran (kompresi gambar otomatis/alur ringan), dan memantau keberhasilannya pascapembaruan. Poin 4 (A): Menyuarakan keluhan warga ke forum internal, tetapi belum didukung analisis log eror dan usulan perbaikan teknis konkret. Poin 3 (B): Responsif di permukaan, namun membebankan langkah teknis ke masyarakat tanpa membenahi aplikasi. Poin 2 (C): Membatasi spesifikasi perangkat mengurangi inklusivitas layanan bagi warga berponsel sederhana. Poin 1 (E): Merekayasa ulasan toko aplikasi melanggar integritas layanan publik.",
  },
];

export const CPNS_TKP_TIK_DIGITAL_QUESTIONS: QuestionItem[] = [
  ...CPNS_TKP_TIK_DIGITAL_BASE,
  ...CPNS_TKP_TIK_DIGITAL_EXPANSION,
];
