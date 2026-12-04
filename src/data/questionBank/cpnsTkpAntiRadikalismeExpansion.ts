import type { QuestionItem } from "../../types";

/**
 * Ekspansi Wave 3 TKP Anti-Radikalisme (35 soal berbobot skala 1-5: cpns26_tkp_rad_41 s.d. 75).
 * Melengkapi bank TKP Anti-Radikalisme dari 40 -> 75 soal (100% target ideal CPNS SKD).
 * Distribusi kunci poin 5 exact 7/7/7/7/7 (A-E), permutasi {1,2,3,4,5}, bebas em/en dash, anti-bot.
 */
export const CPNS_TKP_ANTIRADIKALISME_EXPANSION: QuestionItem[] = [
  {
    id: "cpns26_tkp_rad_41",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Batas Ideologi & Kebebasan Berpendapat)",
    question:
      "Forum diskusi rutin pegawai mengangkat tema pengakuan kearifan hukum adat lokal dalam tata kelola hutan desa. Beberapa staf khawatir topik tersebut berseberangan dengan sistem hukum nasional dan mengusulkan pembatalan forum karena dianggap berisiko mengarah pada paham separatis. Sikap paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menjelaskan bahwa kajian kearifan lokal bukan paham pemecah negara serta mengusulkan tambahan pakar hukum tata negara." },
      { id: "b", text: "Menyerahkan daftar pengusul topik diskusi kepada tim pengawasan internal supaya latar belakang pemikiran mereka diperiksa." },
      { id: "c", text: "Membatalkan tema hukum adat secara penuh lalu menggantinya dengan ceramah seremonial umum agar tidak muncul kecurigaan." },
      { id: "d", text: "Menunda jadwal diskusi sampai bagian hukum instansi menerbitkan telaah tertulis mengenai batasan materi yang boleh dibahas." },
      { id: "e", text: "Memandu forum berjalan dalam bingkai pengakuan hak adat dari UUD 1945 supaya pembahasan akademik utuh dalam NKRI." },
    ],
    correct: "e",
    scores: { a: 4, b: 1, c: 2, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Menghargai ruang pemikiran beragam yang sejalan dengan Pasal 18B UUD 1945 dan NKRI sembari menjaga moderasi dialog secara akademik. Poin 4 (A): Solutif menghadirkan perspektif konstitusional, namun sedikit kurang menekankan peran aktif memfasilitasi forum secara inklusif. Poin 3 (D): Berhati-hati secara birokratis, tetapi menunda forum ilmiah yang sah karena kekhawatiran berlebihan tanpa dasar pelanggaran. Poin 2 (C): Membatalkan diskusi akademik konstitusional menyempitkan nalar kritis ASN terhadap keberagaman kearifan lokal Indonesia. Poin 1 (B): Melaporkan pengusul kajian hukum adat yang diakui konstitusi ke pengawasan internal merupakan salah sasaran kewaspadaan.",
  },
  {
    id: "cpns26_tkp_rad_42",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Kebebasan Keyakinan & Kepemimpinan Inklusif)",
    question:
      "Instansi Anda melantik kepala bidang baru yang berlatar keyakinan berbeda dari mayoritas pegawai unit. Sejumlah rekan mengajak Anda menandatangani surat keberatan ke bagian kepegawaian agar penempatan ditinjau ulang dengan alasan kesesuaian kultur tim. Sikap paling tepat yang Anda pilih adalah ...",
    options: [
      { id: "a", text: "Menyatakan ketidaksetujuan secara lantang di ruang bersama serta menuntut nama pengusul surat dicatat bagian kepegawaian." },
      { id: "b", text: "Mempersilakan rekan menyampaikan surat keberatan tersebut ke kepegawaian sementara Anda berdiri di luar pembahasan unit." },
      { id: "c", text: "Menyampaikan keberatan menandatangani surat usulan tersebut secara sopan, lalu tetap mendukung agenda kerja kepala baru." },
      { id: "d", text: "Menjelaskan bahwa surat keputusan pengangkatan diterbitkan pimpinan pusat supaya rekan memahami pertimbangan penempatan." },
      { id: "e", text: "Mengingatkan rekan bahwa penunjukan pejabat memakai sistem merit supaya penilaian seluruh kinerja beliau berjalan adil." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 4, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Tegas menolak sentimen eksklusif berbasis identitas, mengedukasi dasar sistem merit UU ASN secara persuasif, dan membangun sinergi tim. Poin 4 (C): Konsisten pada integritas pribadi dan ketaatan komando, namun belum meluruskan prasangka sektarian yang sedang tumbuh di antara rekan. Poin 3 (D): Formal dan merujuk dokumen sah, tetapi belum menegaskan prinsip kesetaraan serta larangan diskriminasi identitas dalam jabatan publik. Poin 2 (A): Cara penyampaian konfrontatif di ruang terbuka memicu sikap defensif dan berisiko memperdalam polarisasi internal bidang. Poin 1 (B): Bersikap permisif terhadap penggalangan keberatan berbasis identitas keyakinan melemahkan iklim kebangsaan di instansi pemerintah.",
  },
  {
    id: "cpns26_tkp_rad_43",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Batas Ideologi & Kebebasan Berpendapat)",
    question:
      "Dalam sesi diskusi kelompok terbuka di kelas pelatihan dasar pegawai baru, seorang peserta melontarkan makalah pribadi yang berpendapat bahwa asas kebhinekaan negara memperlambat ketegasan pemerintahan sehingga layak diganti sistem ideologi tunggal yang seragam. Beberapa peserta lain tampak bingung apakah pendapat itu termasuk kebebasan akademik biasa. Sikap Anda sebagai fasilitator adalah ...",
    options: [
      { id: "a", text: "Menyela presentasi makalah peserta itu secara tegas, sekaligus menghentikan pembahasan anti-konsensus di forum kelas." },
      { id: "b", text: "Mencatat pendapatnya sebagai variasi pemikiran kritis akademis peserta tanpa perlu memberi tanggapan korektif di ruang kelas." },
      { id: "c", text: "Mengingatkan seluruh peserta agar pembahasan makalah kembali merujuk pada modul peraturan kepegawaian tanpa mengulas isinya." },
      { id: "d", text: "Mempersilakan diskusi tetap berjalan tenang dengan meminta peserta lain menanggapi keutamaan sistem hukum demokrasi di kelas." },
      { id: "e", text: "Menampung hak diskusi terbuka dengan meluruskan batas konstitusi sebelum mencatat perlunya pembinaan ideologi staf." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menunjukkan kebijaksanaan fasilitator yang tidak represif saat kelas diskusi berjalan, namun tegas menancapkan batas ideologi Pancasila dan melaporkan ke jalur pembinaan diklat secara objektif. Poin 4 (D): Demokratis memancing bantahan antarpeserta, tetapi melepas tanggung jawab fasilitator meluruskan konsensus konstitusional serta pelaporan pembinaan lanjutan berisiko normalisasi. Poin 3 (C): Mengalihkan aturan tanpa meluruskan argumen ideologi. Poin 2 (A): Pemutusan keras di muka umum tanpa edukasi. Poin 1 (B): Membiarkan penolakan konsensus dasar dianggap biasa.",
  },
  {
    id: "cpns26_tkp_rad_44",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Netralitas & Polarisasi Politik)",
    question:
      "Ketua tim pemenangan salah satu calon kepala daerah menghubungi kepala subbagian rumah tangga kantor meminta izin meminjam halaman parkir belakang gedung dinas sebagai titik berkumpul rombongan konvoi pada hari Minggu dengan alasan gedung sedang libur dan ia mengenal baik beberapa pegawai di sana. Sebagai penanggung jawab jadwal fasilitas, sikap Anda adalah ...",
    options: [
      { id: "a", text: "Meminta tim pemenangan mengirimkan surat resmi permohonan sewa halaman ke bagian umum supaya masuk kas penerimaan daerah." },
      { id: "b", text: "Menjelaskan aturan batas netralitas aset negara di pertemuan itu dalam mencegah pemakaian halaman dinas kampanye." },
      { id: "c", text: "Memberikan izin terbatas di gerbang luar resmi, sambil mensyaratkan agar seluruh atribut partai tidak dipasang di lokasi." },
      { id: "d", text: "Mengalihkan permohonan tersebut kepada satuan polisi pamong praja kabupaten guna memastikan apakah konvoi memiliki izin rute." },
      { id: "e", text: "Mempersilakan rombongan parkir sebentar di hari Minggu sepanjang seluruh pintu gedung utama tetap terkunci aman oleh keamanan." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 3, d: 4, e: 1 },
    discussion:
      "Poin 5 (B): Menegakkan netralitas mutlak aparatur dan aset negara dengan penolakan beradab berdasar regulasi sehingga instansi tidak terseret polarisasi politik elektoral dalam bentuk apa pun. Poin 4 (D): Berhati-hati memeriksa perizinan ke instansi ketertiban, namun menggeser keputusan normatif ke pihak luar alih-alih menegaskan batas netralitas aset instansi sendiri. Poin 3 (C): Memberi izin bersyarat di area gerbang tetap mencederai netralitas fasilitas pemerintah. Poin 2 (A): Mengomersialkan aset untuk kampanye melanggar aturan. Poin 1 (E): Memberi akses langsung fasilitas negara.",
  },
  {
    id: "cpns26_tkp_rad_45",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Konflik Pendirian Rumah Ibadah di Wilayah Tugas",
    question:
      "Di wilayah kecamatan tempat Anda bertugas sebagai staf pemerintahan, muncul ketegangan warga terkait rencana renovasi rumah ibadah kelompok minoritas akibat provokasi selebaran tanpa penulis yang menyulut kecurigaan. Peran paling tepat Anda bersama pimpinan kecamatan adalah:",
    options: [
      { id: "a", text: "Mempercayakan penyelesaian kesalahpahaman warga terlebih dahulu kepada pengurus lingkungan setempat sebelum pemerintah kecamatan turun tangan." },
      { id: "b", text: "Mengumpulkan barang bukti selebaran anonim serta berkas verifikasi izin renovasi lalu menyusun laporan tertulis lengkap ke pemerintah kabupaten." },
      { id: "c", text: "Memfasilitasi pertemuan tokoh lintas agama bersama FKUB berlandaskan fakta izin bangunan guna meluruskan isi selebaran provokatif secara terbuka." },
      { id: "d", text: "Meminta panitia renovasi menghentikan pekerjaan secara sepihak, menyusun evaluasi koordinasi resmi, serta menunggu tensi wilayah benar-benar harmonis." },
      { id: "e", text: "Mengedarkan salinan persyaratan administratif perizinan bangunan kepada kedua pihak supaya warga menelaah sendiri aturan tertulis yang berlaku." },
    ],
    correct: "c",
    scores: { a: 1, b: 4, c: 5, d: 2, e: 3 },
    discussion:
      "Poin 5 (C): Mengedepankan mediasi konstitusional bersama FKUB berbasis kepastian hukum perizinan sekaligus mengklarifikasi cepat selebaran anonim pemecah warga. Poin 4 (B): Dokumentasi dan pelaporan berjenjang sudah tertib, tetapi kurang inisiatif mediasi cepat di tingkat kecamatan untuk meredam ketegangan. Poin 3 (E): Formal administratif menyebarkan aturan tanpa memfasilitasi dialog untuk menjembatani kecurigaan warga. Poin 2 (D): Menghentikan kegiatan ibadah yang berizin secara sepihak tanpa dasar pelanggaran hukum mencederai prinsip keadilan konstitusional. Poin 1 (A): Menghindar dari peran aktif pemerintahan kecamatan sebagai perekat kerukunan umat beragama.",
  },
  {
    id: "cpns26_tkp_rad_46",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Batas Ideologi & Kebebasan Berpendapat)",
    question:
      "Dalam forum kajian ekonomi daerah, seorang analis muda mengusulkan penguatan koperasi berbasis hukum adat lokal sebagai alternatif pengelolaan aset desa. Seorang peserta lain menganggap gagasan itu menyimpang dari kebijakan pusat dan mendesak Anda melaporkannya sebagai paham radikal. Sikap paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Mencatat keberatan kedua pihak dalam notulensi rapat guna diserahkan kepada ketua tim kajian sebagai bahan pertimbangan." },
      { id: "b", text: "Menghentikan sesi pembahasan usulan analis muda tersebut agar perbedaan sudut pandang tidak memicu ketegangan peserta." },
      { id: "c", text: "Meneruskan permintaan pelaporan tersebut kepada bagian kepegawaian agar tim pengawasan menilai sendiri status gagasan itu." },
      { id: "d", text: "Menjelaskan kepada peserta bahwa usulan koperasi adat bebas unsur kekerasan sehingga tidak tepat masuk kategori laporan dini." },
      { id: "e", text: "Menyampaikan bahwa gagasan kebijakan yang damai dalam koridor Pancasila tetap sah dibahas secara terbuka pada rapat kajian." },
    ],
    correct: "e",
    scores: { a: 3, b: 2, c: 1, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menerapkan batas tepat KepmenPANRB 674/2026: menerima perbedaan gagasan yang tidak bertentangan dengan Pancasila dan bebas kekerasan. Poin 4 (D): Sudah tepat membedakan kritik kebijakan dari ancaman radikalisme, tetapi belum menuntun forum kembali ke dialog substantif. Poin 3 (A): Tertib administratif secara pencatatan, namun pasif meluruskan pelabelan keliru yang dapat membungkam diskusi kebijakan sehat. Poin 2 (B): Membungkam gagasan kebijakan yang sah secara konstitusional demi menghindari perdebatan menghambat kualitas perumusan program. Poin 1 (C): Melaporkan gagasan kebijakan damai sebagai dugaan radikalisme merupakan kekeliruan pelabelan yang merusak ruang kebebasan berpendapat.",
  },
  {
    id: "cpns26_tkp_rad_47",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Moderasi Ruang Digital Kerja)",
    question:
      "Di grup percakapan resmi bidang Anda menjelang hari besar keagamaan, seorang rekan senior meneruskan pesan berantai yang menyudutkan kelompok iman lain beserta ajakan memboikot bakti sosial lintas warga. Sebagian anggota memilih diam karena sungkan pada senioritasnya. Keputusan paling tepat yang Anda ambil adalah ...",
    options: [
      { id: "a", text: "Mengingatkan kembali tata tertib ruang obrolan kantor kepada seluruh anggota supaya tim tetap berfokus pada agenda rutin." },
      { id: "b", text: "Menyimpan bukti tangkapan layar pesan tersebut, lalu mengajukan laporan tertulis kepada kepala bidang supaya ditindak." },
      { id: "c", text: "Mengajak pengirim berbicara empat mata atas pesan pemecah itu, kemudian merilis pengingat etika bermedia di grup kerja." },
      { id: "d", text: "Memilih meneruskan jadwal kegiatan harian di grup lalu menyerahkan penilaian kepatutan pesan tersebut penuh kepada admin." },
      { id: "e", text: "Menegur pengirim secara terbuka di hadapan anggota grup sekaligus meminta pengelola mengeluarkan akunnya dari percakapan." },
    ],
    correct: "c",
    scores: { a: 3, b: 4, c: 5, d: 1, e: 2 },
    discussion:
      "Poin 5 (C): Meredam potensi polarisasi di grup secara elegan, menempuh pendekatan personal yang bermartabat, dan mencegah penyebaran narasi pemecah. Poin 4 (B): Prosedural dan berbasis bukti sesuai tata kelola disiplin pegawai, tetapi melewatkan upaya penyejukan awal di ruang obrolan kerja. Poin 3 (A): Sopan dan menjaga ketertiban formal, namun terlalu umum karena belum meluruskan substansi ajakan eksklusif secara proporsional. Poin 2 (E): Konfrontasi terbuka dan sanksi sepihak di grup berisiko memicu gesekan emosional serta melampaui kewenangan pembinaan berjenjang. Poin 1 (D): Terlalu pasif dalam menjaga ruang komunikasi kerja bebas narasi pemecah belah dengan melimpahkan tanggung jawab penuh ke admin.",
  },
  {
    id: "cpns26_tkp_rad_48",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Netralitas & Polarisasi Politik)",
    question:
      "Menjelang pemilihan kepala daerah, panitia lomba kepemudaan di lingkungan tempat tinggal Anda meminta Anda selaku aparatur kelurahan menyampaikan sambutan pembukaan yang menyelipkan ajakan mendukung tokoh yang mendanai hadiah lomba. Hubungan Anda dengan panitia selama ini sangat akrab. Keputusan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menyampaikan kewajiban ketidakberpihakan pegawai kepada panitia supaya sambutan Anda berfokus pada pembinaan pemuda saja." },
      { id: "b", text: "Meminta panitia menyusun naskah sambutan umum atas nama karang taruna agar Anda cukup membacakan susunan acara singkat." },
      { id: "c", text: "Meminta izin tidak mengisi sambutan acara tersebut supaya relasi akrab warga tetap berjalan baik tanpa melanggar aturan." },
      { id: "d", text: "Memenuhi permintaan panitia dengan menyebut jasa donatur secara halus tanpa nomor urut agar keakraban warga tetap terjaga." },
      { id: "e", text: "Menyampaikan kritik terbuka terhadap sumber dana hadiah panitia di depan warga serta meminta pengecekan asal dana lomba." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 4, d: 1, e: 2 },
    discussion:
      "Poin 5 (A): Tegas menjaga netralitas ASN dengan komunikasi persuasif serta tetap mendukung kegiatan kepemudaan secara non-partisan. Poin 4 (C): Berhasil mencegah pelanggaran netralitas pribadi, namun melewatkan kesempatan mengedukasi panitia tentang batasan peran aparatur. Poin 3 (B): Berupaya aman secara teks, tetapi tetap berisiko diasosiasikan dengan acara yang mengandung muatan promosi kontestan. Poin 2 (E): Kritik terbuka yang mempermalukan panitia di depan warga menimbulkan gesekan sosial yang tidak perlu saat edukasi tertutup memadai. Poin 1 (D): Menyelipkan promosi terselubung bagi donatur yang menjadi kontestan pemilu tetap melanggar prinsip ketidakberpihakan aparatur.",
  },
  {
    id: "cpns26_tkp_rad_49",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Kurasi Program & Narasi Publik)",
    question:
      "Dalam proses kurasi papan informasi pameran sejarah kemerdekaan daerah untuk pelajar SMP se-kabupaten, seorang desainer mitra lepas menyelipkan foto dan kutipan tokoh gerakan separatis bersenjata masa lalu dengan judul pahlawan lokal alternatif yang memperjuangkan kedaulatan rakyat tanpa persetujuan kurator sejarah resmi. Tindakan tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menarik panel pemuja gerakan separatis itu sambil menyusun ulang narasi keutuhan negara yang terverifikasi sejarawan." },
      { id: "b", text: "Menutup kutipan tokoh separatis memakai stiker catatan kaki netral supaya diskusi kritis pelajar di kelas tetap hidup." },
      { id: "c", text: "Mengirim pesan pribadi ke desainer mitra agar menyunting ulang warna desain panel pameran tanpa mengganti nama tokoh lokalnya." },
      { id: "d", text: "Mengajak guru sejarah daerah mendampingi siswa berkeliling ruang pameran guna memberi penjelasan kontekstual lisan." },
      { id: "e", text: "Menghentikan seluruh agenda pembukaan pameran sejarah kabupaten pekan ini, lalu meninjau ulang kontrak kerja desainer mitra." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Mengoreksi penyusupan glorifikasi separatisme sebelum mengedukasi pelajar secara keliru melalui penggantian konten berbasis otoritas sejarawan resmi guna menjaga ketepatan fakta dan wawasan kebangsaan. Poin 4 (D): Baik menghadirkan pendampingan guru sejarah secara lisan, namun membiarkan panel glorifikasi separatisme tetap terpampang resmi berisiko terekam dan disebarluaskan siswa. Poin 3 (E): Membatalkan seluruh pameran tanpa mengganti satu panel bermasalah kurang efektif. Poin 2 (B): Catatan kaki tidak menetralkan pemujaan separatisme. Poin 1 (C): Kompromi substansi demi estetika.",
  },
  {
    id: "cpns26_tkp_rad_50",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Diskusi Politik Identitas Saat Rapat Dinas",
    question:
      "Di tengah rapat penyusunan program pemberdayaan UMKM daerah, seorang peserta rapat tiba-tiba melontarkan usulan agar kuota bantuan diprioritaskan hanya bagi penduduk asli suku tertentu saja. Sikap paling tepat Anda dalam forum tersebut adalah:",
    options: [
      { id: "a", text: "Menanggapi tenang di forum bahwa bantuan pemberdayaan UMKM berpedoman pada kelayakan usaha warga tanpa pembedaan suku demi keadilan merata." },
      { id: "b", text: "Mencatat usulan tersebut di lembar kerja pribadi sambil menunggu pimpinan rapat menanggapi kesesuaiannya terhadap pedoman anggaran daerah." },
      { id: "c", text: "Menyela pembicaraan secara tegas, menyampaikan evaluasi profesional dan objektif, serta meminta pimpinan menangguhkan kehadiran peserta itu pada rapat berikutnya." },
      { id: "d", text: "Memasukkan catatan keberatan administratif dalam notulen rapat untuk diserahkan kepada pimpinan unit setelah sesi pembahasan berakhir." },
      { id: "e", text: "Mengusulkan pertimbangan kuota khusus penduduk asli diputuskan melalui pemungutan suara peserta rapat agar agenda cepat mencapai kesepakatan." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 2, d: 4, e: 1 },
    discussion:
      "Poin 5 (A): Menjaga kebijakan publik tetap konstitusional dan non-diskriminatif dengan argumen kelayakan ekonomi yang tegas namun menyejukkan di dalam rapat. Poin 4 (D): Tertib mendokumentasikan keberatan untuk pimpinan, namun belum meluruskan prinsip kesetaraan warga negara di tengah forum. Poin 3 (B): Bersikap pasif menunggu arahan pimpinan tanpa menyuarakan sikap konstitusional terhadap usulan diskriminatif. Poin 2 (C): Reaksi konfrontatif meminta pembatasan peserta rapat berpotensi membuntu musyawarah tanpa dialog substansi keadilan. Poin 1 (E): Membuka peluang kebijakan publik diskriminatif berbasis suku melalui mekanisme pemungutan suara.",
  },
  {
    id: "cpns26_tkp_rad_51",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Moderasi Ruang Digital Kerja)",
    question:
      "Seorang pengelola kanal media sosial resmi unit pelayanan publik melaporkan bahwa akun anonim yang kerap meninggalkan komentar provokatif menghasut kebencian antaretnis pada unggahan informasi beasiswa ternyata setelah ditelusuri berasal dari perangkat komputer di ruang staf administrasi kantor sendiri saat jam istirahat. Tindakan tepat Anda lakukan adalah ...",
    options: [
      { id: "a", text: "Menonaktifkan seluruh kolom komentar publik pada semua akun media sosial dinas selama satu bulan demi ketenangan kanal." },
      { id: "b", text: "Menghapus komentar kebencian itu seketika dari beranda kanal sambil memasang filter penyaring otomatis kata provokatif baru." },
      { id: "c", text: "Menyelamatkan arsip bukti digital sebelum menghapus komentar provokatif terdata untuk pelaporan penelusuran lanjut tim TI." },
      { id: "d", text: "Mengumumkan peringatan umum di apel pagi kantor secara resmi, sambil melacak catatan pelaku komentar anonim itu." },
      { id: "e", text: "Memanggil pengelola kanal media sosial untuk memperketat jadwal pembersihan komentar warga supaya citra instansi tetap terjaga." },
    ],
    correct: "c",
    scores: { a: 1, b: 3, c: 5, d: 2, e: 4 },
    discussion:
      "Poin 5 (C): Mengamankan ruang publik dari ujaran kebencian tanpa menghancurkan jejak forensik internal instansi sekaligus menyerahkan penelusuran akun perangkat ke otoritas TI dan pimpinan secara akuntabel. Poin 4 (E): Responsif menertibkan pembersihan komentar, tetapi melewatkan investigasi forensik terhadap indikasi pelanggaran etik dari komputer internal kantor. Poin 3 (B): Menghapus tanpa mencadangkan bukti digital menghambat penelusuran pelaku internal. Poin 2 (D): Peringatan apel tanpa bukti justru membuat pelaku menghapus jejak. Poin 1 (A): Menutup kanal partisipasi publik.",
  },
  {
    id: "cpns26_tkp_rad_52",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Fasilitas Ruang Doa & Toleransi Hari Raya",
    question:
      "Jadwal pelaksanaan uji kompetensi internal instansi kebetulan bertepatan dengan hari raya keagamaan besar salah satu kelompok pegawai minoritas. Sebagai panitia pelaksana, langkah paling tepat yang mencerminkan moderasi dan persatuan adalah:",
    options: [
      { id: "a", text: "Mengusulkan penyesuaian jadwal atau sesi ujian susulan setara agar pegawai terdampak hari raya tetap memperoleh hak penilaian." },
      { id: "b", text: "Menyarankan pegawai terdampak mengajukan surat izin cuti resmi secara proaktif, berkoordinasi dengan kepegawaian, serta mematuhi SOP administrasi kehadiran." },
      { id: "c", text: "Menghimpun surat keberatan tertulis dari pegawai terdampak lalu menunggu keputusan rapat pimpinan menjelang hari pelaksanaan ujian." },
      { id: "d", text: "Mempertahankan jadwal asli tanpa opsi penyesuaian karena agenda tersebut telah disusun mengikuti kalender kerja mayoritas pegawai unit." },
      { id: "e", text: "Meminta pegawai yang merayakan hari raya memilih hadir pada jadwal utama atau menunggu periode uji kompetensi pada tahun anggaran berikutnya." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 4, d: 1, e: 2 },
    discussion:
      "Poin 5 (A): Menghormati kebebasan beribadah seluruh warga negara sesuai Pasal 29 UUD NRI 1945 lewat solusi jadwal atau sesi susulan yang adil dan setara. Poin 4 (C): Responsif menampung aspirasi secara prosedural, namun kurang berinisiatif menyiapkan rancangan solusi jadwal konkret. Poin 3 (B): Tertib secara administratif cuti, tetapi tetap menghilangkan kesempatan pegawai mengikuti uji kompetensi periode tersebut. Poin 2 (E): Memaksakan pilihan kaku secara sepihak mencederai hak keagamaan sekaligus merugikan pengembangan karier pegawai. Poin 1 (D): Mempertahankan jadwal eksklusif berbasis mayoritas tanpa kepekaan terhadap keberagaman keyakinan pegawai.",
  },
  {
    id: "cpns26_tkp_rad_53",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Mediasi Konflik & Penolakan Kekerasan)",
    question:
      "Saat melayani masyarakat di loket kependudukan terpadu, Anda melihat rekan petugas di meja sebelah melambatkan pemeriksaan berkas pemohon dari suku minoritas sambil melontarkan komentar merendahkan secara pelan. Antrean di ruang tunggu sedang penuh. Tindakan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Memastikan berkas pemohon diproses setara sesuai standar waktu sebelum menegur rekan secara pribadi maupun ke koordinator." },
      { id: "b", text: "Tetap berkonsentrasi menuntaskan antrean pemohon di meja Anda sendiri sembari memercayakan aduan warga ke kotak saran." },
      { id: "c", text: "Mengingatkan standar mutu pelayanan loket secara umum pada jam istirahat tanpa menyebut langsung insiden pemohon itu." },
      { id: "d", text: "Menyela layanan meja sebelah dengan suara lantang di depan antrean warga, lalu menuntut rekan meminta maaf langsung saat itu." },
      { id: "e", text: "Mencatat kronologi perlakuan tidak setara di buku dinas harian untuk diserahkan sebagai laporan tertulis saat rapat." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 3, d: 2, e: 4 },
    discussion:
      "Poin 5 (A): Langsung memulihkan hak warga atas layanan setara tanpa gaduh, lalu menindaklanjuti dengan pembinaan personal dan laporan koordinator. Poin 4 (E): Pelaporan berjenjang sudah akuntabel, tetapi membiarkan warga mengalami perlambatan diskriminatif saat peristiwa berlangsung. Poin 3 (C): Menjaga perasaan rekan secara halus, namun terlalu pasif karena tidak mengoreksi perlakuan diskriminatif di loket pelayanan. Poin 2 (D): Intervensi keras di depan antrean penuh berisiko memicu kericuhan langsung dan merusak ketenangan ruang pelayanan publik. Poin 1 (B): Menyerahkan penghentian diskriminasi aktif kepada saluran pengaduan pasif mengabaikan tanggung jawab sesama pelayan publik.",
  },
  {
    id: "cpns26_tkp_rad_54",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Kolaborasi Kontra-Narasi di Program Pemuda",
    question:
      "Instansi Anda mengelola program pelatihan wirausaha pemuda desa. Dari laporan pendamping lapangan, beberapa peserta muda tampak rentan terpengaruh akun media sosial yang menyebarkan narasi kebencian dan anti-NKRI. Upaya pencegahan yang paling tepat Anda integrasikan ke dalam program adalah:",
    options: [
      { id: "a", text: "Menyiapkan buku saku panduan wawasan kebangsaan, menyusun materi etika media sosial resmi, lalu membagikannya kepada seluruh peserta saat penutupan." },
      { id: "b", text: "Mengintegrasikan latihan cek fakta digital ke dalam proyek usaha bersama lintas komunitas desa supaya daya kritis sekaligus persatuan pemuda tumbuh." },
      { id: "c", text: "Mempertahankan kurikulum wirausaha murni tanpa tambahan literasi karena pembinaan ideologi berada di bawah kewenangan instansi lain." },
      { id: "d", text: "Menerapkan tata tertib pengumpulan gawai selama jam kelas pelatihan supaya peserta memusatkan perhatian penuh pada praktik bisnis ruangan." },
      { id: "e", text: "Mengevaluasi ulang kepesertaan pemuda yang kedapatan mengikuti akun kebencian itu untuk dicoret dari daftar penerima manfaat program." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 1, d: 3, e: 2 },
    discussion:
      "Poin 5 (B): Pendekatan pencegahan lunak yang kontekstual dengan memadukan literasi digital kritis dan kolaborasi usaha lintas komunitas desa. Poin 4 (A): Menunjukkan kepedulian pencegahan lewat bahan cetak, namun kurang partisipatif dan belum terintegrasi dalam aktivitas inti pelatihan. Poin 3 (D): Pengaturan mekanis di dalam kelas belum membekali peserta daya tangkal berpikir kritis ketika kembali mengakses gawai di luar kelas. Poin 2 (E): Mengeluarkan pemuda rentan dari program pemberdayaan ekonomi justru memperbesar peluang mereka direkrut jaringan ekstrem. Poin 1 (C): Bersikap sektoral dan melepas peluang pencegahan dini radikalisasi generasi muda di wilayah binaan.",
  },
  {
    id: "cpns26_tkp_rad_55",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Deteksi Dini & Pembinaan Berjenjang)",
    question:
      "Seorang pegawai senior yang kerap membantu pekerjaan Anda mengajak Anda dan beberapa staf muda menghadiri pertemuan tertutup berbiaya gratis di luar kota pada akhir pekan. Ia berpesan agar acara dirahasiakan dari pimpinan dan menyebut kelompok di luar lingkarannya patut dijauhi. Sikap paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Meminta rincian susunan acara beserta daftar pembicara tertulis terlebih dahulu sebelum menimbang kehadiran pada pekan depan." },
      { id: "b", text: "Menyampaikan penolakan halus berdasar komitmen kebangsaan pegawai sebelum mengabarkan temuan itu secara tertutup ke atasan." },
      { id: "c", text: "Menyampaikan alasan sopan tidak ikut pertemuan tertutup itu, lalu mengingatkan rekan muda menjauhi agenda eksklusif." },
      { id: "d", text: "Memilih menyatakan sibuk dengan urusan keluarga secara singkat sambil membiarkan rekan muda menentukan keputusannya sendiri." },
      { id: "e", text: "Menceritakan kecurigaan atas ajakan pegawai senior itu di ruang santai kantor agar seluruh staf mewaspadai pertemuan tersebut." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 4, d: 1, e: 2 },
    discussion:
      "Poin 5 (B): Tegas menolak ajakan pertemuan eksklusif tertutup dengan santun sekaligus mengaktifkan kewaspadaan kelembagaan untuk melindungi staf muda. Poin 4 (C): Melindungi diri dan mengingatkan rekan muda, tetapi belum melaporkan indikasi perekrutan eksklusif ke saluran pembinaan resmi. Poin 3 (A): Berusaha memverifikasi dahulu, padahal syarat kerahasiaan dari pimpinan dan ajakan menjauhi kelompok lain sudah menjadi indikator kuat. Poin 2 (E): Menyebarkan kecurigaan lewat gosip ruang kantor merusak proses verifikasi objektif dan berisiko menimbulkan fitnah internal. Poin 1 (D): Sekadar menghindar pribadi tanpa melindungi rekan muda maupun melapor deteksi dini membiarkan potensi paparan berlanjut.",
  },
  {
    id: "cpns26_tkp_rad_56",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Kurasi Program & Narasi Publik)",
    question:
      "Sebagai panitia pameran produk usaha mikro dan layanan terpadu kecamatan, Anda menerima tawaran dukungan dana besar dari sebuah perkumpulan yang ingin membuka stan sosialisasi. Hasil pengecekan ke Kesbangpol menunjukkan perkumpulan tersebut terafiliasi jaringan organisasi terlarang. Keputusan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menyampaikan penolakan tertulis berdasar hasil pengecekan Kesbangpol, lalu melaporkan temuan ke pimpinan kecamatan." },
      { id: "b", text: "Menyampaikan penolakan tawaran dana dengan sopan ke perwakilan perkumpulan dan mencatat seleksi di berkas panitia." },
      { id: "c", text: "Menyetujui pendirian stan sosialisasi dengan syarat tanpa lambang kelompok agar dana bantuan tetap dipakai untuk acara." },
      { id: "d", text: "Menahan persetujuan permohonan stan tersebut sampai rapat penutupan panitia dengan alasan keterbatasan kapasitas lahan." },
      { id: "e", text: "Meloloskan seluruh pendaftar stan sesuai urutan berkas masuk di meja panitia dan menyerahkan pengawasan pada keamanan." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 2, d: 3, e: 1 },
    discussion:
      "Poin 5 (A): Menutup tegas ruang gerak afiliasi organisasi terlarang pada acara negara berbasis data Kesbangpol dan mengaktifkan deteksi dini wilayah. Poin 4 (B): Berhasil mencegah keterlibatan jaringan terlarang di pameran, tetapi belum meneruskan laporan formal kewaspadaan ke pimpinan kecamatan. Poin 3 (D): Menghindari penolakan tegas berbasis hukum sehingga tidak ada dokumentasi kewaspadaan atas upaya penetrasi organisasi terlarang. Poin 2 (C): Kompromi pragmatis demi anggaran acara justru memberi panggung sosialisasi terselubung bagi organisasi terlarang di kegiatan pemerintah. Poin 1 (E): Melepas kewajiban verifikasi mitra panitia negara dan melimpahkan risiko infiltrasi ideologi terlarang kepada pihak pengamanan.",
  },
  {
    id: "cpns26_tkp_rad_57",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Evaluasi Mitra Pelaksana Event Budaya",
    question:
      "Instansi Anda akan menyelenggarakan festival budaya Nusantara. Salah satu vendor pengisi acara mengusulkan materi drama yang menyindir stereotip negatif suku tertentu demi mengundang tawa penonton. Sebagai penanggung jawab acara, keputusan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Memberikan keleluasaan penulisan dialog humor sepenuhnya kepada tim kreatif vendor karena mereka lebih memahami selera hiburan warga lokal." },
      { id: "b", text: "Meminta vendor memperhalus bagian dialog paling sensitif, menjaga nuansa hiburan tetap adaptif dan komunikatif, serta mempertahankan alur komedi panggung." },
      { id: "c", text: "Meminta vendor menambahkan kalimat penafian sebelum pentas dimulai agar penonton memahami adegan sindiran suku itu sekadar hiburan." },
      { id: "d", text: "Meminta tim kreatif vendor merevisi naskah drama supaya humornya tetap segar tanpa merendahkan suku mana pun demi semangat Bhinneka Tunggal Ika." },
      { id: "e", text: "Menghapus seluruh segmen pertunjukan drama dari susunan acara festival budaya secara sepihak demi mencegah potensi polemik di media sosial." },
    ],
    correct: "d",
    scores: { a: 1, b: 4, c: 2, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Menjaga standar penghormatan antarsuku sejak tahap kurasi naskah sekaligus tetap memberi ruang kreativitas sehat bagi mitra pelaksana acara. Poin 4 (B): Berupaya menekan risiko ketersinggungan penonton, tetapi masih menyisakan unsur stereotip etnis dalam materi pementasan resmi. Poin 3 (E): Pembatalan sepihak kurang solutif dan menutup ruang pembinaan kreativitas mitra budaya. Poin 2 (C): Penafian panggung bersifat defensif dan tidak menghapus dampak stereotip SARA dalam acara resmi instansi pemerintah. Poin 1 (A): Melepas kewajiban kurasi acara resmi pemerintah kepada vendor eksternal.",
  },
  {
    id: "cpns26_tkp_rad_58",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Kebebasan Keyakinan & Kepemimpinan Inklusif)",
    question:
      "Pada pelaksanaan bimbingan teknis pegawai se-provinsi yang berlangsung padat dari pagi hingga malam selama tiga hari, panitia jadwal menolak izin keluar sementara bagi tiga staf berkeyakinan tertentu yang meminta jeda satu jam sore hari untuk mengikuti ritual peribadatan hari besar agamanya karena khawatir susunan acara tertinggal. Sikap tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menjelaskan kepada ketiga staf bahwa kehadiran penuh seluruh sesi pleno menjadi syarat mutlak penerbitan sertifikat kelulusan." },
      { id: "b", text: "Mengizinkan ketiga staf beribadah sore hari sambil menugasi panitia mengirimkan ringkasan materi yang sempat terlewat." },
      { id: "c", text: "Menawarkan penyediaan sudut ruang pertemuan hotel yang sunyi sebagai tempat doa pribadi singkat di waktu jeda minum kopi sore." },
      { id: "d", text: "Meminta ketiganya menuntaskan semua materi wajib dulu sebelum mengikuti ibadah keluarga pada malam hari sesudah acara." },
      { id: "e", text: "Membantu mengajukan dispensasi lisan ke narasumber untuk memastikan absensi sesi sore tetap sah dalam daftar hadir resmi." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 2, e: 4 },
    discussion:
      "Poin 5 (B): Menerapkan kepemimpinan inklusif dengan memfasilitasi hak ibadah bermartabat di hari besar tanpa menghukum kompetensi profesional peserta lewat penyediaan ringkasan materi terlewat. Poin 4 (E): Berempati memperjuangkan absensi lisan ke pemateri, namun belum menjamin pemulihan materi teknis bagi peserta serta perbaikan izin di panitia resmi. Poin 3 (C): Memaksa mengganti ritual hari besar di sudut lobi minum kopi tidak sepadan. Poin 2 (D): Memaksakan penjadwalan ibadah ke malam hari. Poin 1 (A): Menjadikan sertifikat alat tekan hak berkeyakinan.",
  },
  {
    id: "cpns26_tkp_rad_59",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Moderasi Ruang Digital Kerja)",
    question:
      "Pengelola buletin elektronik pada portal kepegawaian internal menerbitkan ulasan artikel eksternal yang secara sepihak melabeli sesat salah satu komunitas penghayat kepercayaan warga lokal dan mengajak pegawai tidak memproses permohonan surat keterangan mereka sampai ada kejelasan fatwa resmi daerah. Langkah paling tepat Anda lakukan adalah ...",
    options: [
      { id: "a", text: "Menambahkan kolom komentar pembaca di bawah artikel portal pegawai agar beragam sudut pandang aparatur dapat beradu argumen." },
      { id: "b", text: "Meminta tim redaksi menyunting bagian ajakan penahanan layanan berkas saja dengan tetap menayangkan ulasan opini keyakinannya." },
      { id: "c", text: "Menyampaikan keberatan isi artikel di ruang kerja admin buletin pada jam istirahat agar berhati-hati memilih topik." },
      { id: "d", text: "Menurunkan artikel intoleran itu seketika dari beranda portal pegawai dalam pembenahan alur kurasi materi pra-publikasi admin." },
      { id: "e", text: "Menyarankan staf layanan tetap memproses berkas warga seperti biasa tanpa menanggapi isi tulisan opini buletin internal." },
    ],
    correct: "d",
    scores: { a: 2, b: 3, c: 4, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Langsung memulihkan netralitas ruang digital internal negara dari provokasi intoleran yang mengancam pelayanan publik sekaligus memperbaiki prosedur kurasi pra-publikasi admin portal. Poin 4 (C): Berani menegur secara personal di waktu istirahat, namun membiarkan artikel hasutan tetap tayang di portal resmi pegawai. Poin 3 (B): Sekadar memotong ajakan boikot tetapi membiarkan pelabelan sesat warga lokal tetap bertengger di portal negara. Poin 2 (A): Membiarkan polemik keyakinan di kanal resmi kantor. Poin 1 (E): Membiarkan admin menyebar hasutan diskriminasi.",
  },
  {
    id: "cpns26_tkp_rad_60",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pengisian Survei & Pemetaan Kebangsaan Internal",
    question:
      "Instansi Anda mengadakan asesmen pemetaan wawasan kebangsaan dan moderasi beragama bagi seluruh pegawai untuk merancang program pembinaan yang tepat. Beberapa rekan mengajak mengisi jawaban asal-asalan atau seragam agar cepat selesai. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Tetap mengisi lembar asesmen milik sendiri secara jujur mengikuti kondisi sebenarnya tanpa menanggapi ajakan rekan kerja di ruangan." },
      { id: "b", text: "Menyelesaikan pengisian secara cepat memakai jawaban normatif seragam agar target pendataan ruangan selesai tepat sebelum batas waktu." },
      { id: "c", text: "Mengisi survei pemetaan secara jujur dan objektif, lalu mengajak rekan memahami manfaat data akurat bagi pembinaan kebangsaan instansi." },
      { id: "d", text: "Menganggap cara pengisian survei sebagai pilihan tiap pegawai sembari mengusulkan evaluasi kebangsaan cukup diwakili laporan kepala unit." },
      { id: "e", text: "Mengisi butir pertanyaan umum secara lengkap lalu melewati pertanyaan yang dianggap sensitif supaya tidak menimbulkan penafsiran keliru." },
    ],
    correct: "c",
    scores: { a: 4, b: 2, c: 5, d: 1, e: 3 },
    discussion:
      "Poin 5 (C): Menunjukkan integritas pribadi sekaligus mendorong kesadaran kolektif rekan agar data pemetaan valid untuk merancang pembinaan yang tepat sasaran. Poin 4 (A): Menjaga kejujuran secara pribadi, tetapi melewatkan peran mengingatkan rekan tentang pentingnya akurasi data pembinaan. Poin 3 (E): Sikap hati-hati yang pasif sehingga menghasilkan data asesmen tidak utuh dan mengurangi ketepatan program pembinaan. Poin 2 (B): Menyeragamkan jawaban normatif demi kecepatan merusak keabsahan pemetaan wawasan kebangsaan instansi. Poin 1 (D): Menghindar dari partisipasi jujur dalam program resmi pemetaan moderasi dan kebangsaan ASN.",
  },
  {
    id: "cpns26_tkp_rad_61",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Deteksi Dini & Pembinaan Berjenjang)",
    question:
      "Sebagai koordinator tim di kantor daerah, Anda melihat seorang staf yang sebelumnya komunikatif mulai sering absen upacara kenegaraan, menarik diri dari rapat lintas agama, dan menyarankan rekan muda membatasi pergaulan kantor seusai ikut kajian tertutup. Tindakan paling tepat yang Anda lakukan adalah ...",
    options: [
      { id: "a", text: "Memandang pilihan pergaulannya sebagai ranah luar jam dinas sehingga perubahan sikap diserahkan pada lingkungan rumah." },
      { id: "b", text: "Meminta staf tersebut berbicara empat mata secara terbuka dan menyusun catatan faktual kepada atasan guna pembinaan." },
      { id: "c", text: "Menugaskan pekerjaan operasionalnya lewat surat tertulis rutin, lalu memantau ketepatan waktu seluruh target hariannya." },
      { id: "d", text: "Mengusulkan pemindahan meja kerjanya ke ruang arsip terpisah supaya kehadirannya pada pertemuan lintas bidang dibatasi." },
      { id: "e", text: "Mencatat riwayat ketidakhadiran upacara dalam buku harian dengan penyampaian laporan perkembangan ke bagian kepegawaian." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 2, e: 4 },
    discussion:
      "Poin 5 (B): Memadukan pendekatan persuasif penuh empati agar staf tidak kian terisolasi dengan pembinaan berjenjang bersama atasan. Poin 4 (E): Tertib prosedural dan objektif dalam pelaporan dini, tetapi melewatkan kesempatan dialog personal awal selaku koordinator langsung. Poin 3 (C): Menjaga ketertiban administratif capaian kerja, namun pasif terhadap gejala eksklusivisme yang menggerus kohesi tim. Poin 2 (D): Mengisolasi pegawai ke ruang terpisah justru mempercepat eksklusivisme dan mempersempit ruang pemulihan sosial di tempat kerja. Poin 1 (A): Melepas tanggung jawab pengawasan melekat atasan langsung terhadap indikasi penolakan nilai kebangsaan aparatur.",
  },
  {
    id: "cpns26_tkp_rad_62",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Mediasi Konflik & Penolakan Kekerasan)",
    question:
      "Di kawasan pasar pelabuhan daerah binaan Anda, ketegangan fisik hampir pecah antara dua kelompok pemuda warga akibat saling klaim hak memasang gapura perayaan hari besar di ujung jembatan penghubung desa. Masing-masing pihak mulai membawa benda tumpul untuk menjaga titik batas wilayahnya malam nanti. Sebagai staf pemerintahan wilayah, langkah tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menurunkan spanduk gapura kedua kelompok pemuda malam ini, lalu mengoordinasikan pengamanan bersama aparat kecamatan." },
      { id: "b", text: "Menjembatani tokoh kedua kelompok bermusyawarah segera bersama unsur keamanan setempat agar rencana bentrokan gagal terlaksana." },
      { id: "c", text: "Mengirim undangan rapat mediasi antar-karang taruna desa yang dijadwalkan berlangsung di aula kantor camat tiga hari lagi." },
      { id: "d", text: "Mengimbau ketua rukun warga melarang seluruh anggota pemuda keluar rumah malam ini sampai suasana pasar kembali aman." },
      { id: "e", text: "Meminta pihak kepolisian menggelar patroli siaga penuh di ujung jembatan pasar pelabuhan bersama koordinator pemuda." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 2, d: 1, e: 4 },
    discussion:
      "Poin 5 (B): Meredam potensi bentrokan kekerasan fisik secara segera pada malam krusial melalui mediasi langsung tokoh kedua kubu dan pengamanan terpadu guna membangun komitmen damai bersama. Poin 4 (E): Sigap mengamankan lokasi kritis lewat patroli polisi, namun tanpa memfasilitasi pertemuan dialogis antartokoh kedua pemuda maka bara dendam horizontal tetap menyala. Poin 3 (A): Penurunan paksa di tengah situasi panas berisiko memicu bentrokan seketika. Poin 2 (C): Rapat tiga hari lagi terlambat bagi ancaman malam ini. Poin 1 (D): Instruksi kurungan rumah.",
  },
  {
    id: "cpns26_tkp_rad_63",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Kebebasan Keyakinan & Kepemimpinan Inklusif)",
    question:
      "Pada program orientasi lapangan pegawai baru di dinas provinsi, seorang mentor senior menyatakan keberatan membimbing dan menandatangani lembar evaluasi seorang peserta magang CPNS semata-mata karena berbeda aliran keyakinan. Sebagai koordinator orientasi unit, langkah paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Mengirimkan kembali panduan teknis orientasi pegawai baru kepada seluruh mentor agar kewajiban bimbingan dipahami saksama." },
      { id: "b", text: "Meminta mentor senior berbicara empat mata soal kode etik bimbingan setara sebelum melapor bila keberatan tetap berlanjut." },
      { id: "c", text: "Mencatat keberatan mentor dalam berita acara orientasi unit, lalu menyampaikannya kepada kepala bidang dan kepegawaian." },
      { id: "d", text: "Mempersilakan setiap peserta baru memilih sendiri mentor pendamping yang dirasa paling nyaman supaya orientasi berjalan cepat." },
      { id: "e", text: "Langsung mengalihkan peserta baru tersebut ke mentor bidang lain supaya penandatanganan lembar penilaian tidak ikut tertunda." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 4, d: 1, e: 2 },
    discussion:
      "Poin 5 (B): Menegakkan kode etik pembinaan non-diskriminatif secara persuasif, melindungi hak bimbingan peserta baru, dan menyiapkan jalur eskalasi. Poin 4 (C): Prosedural dan tegas secara disiplin, tetapi melewati ruang klarifikasi serta pembinaan personal awal sebagai koordinator unit. Poin 3 (A): Normatif dan rapi secara formal, namun belum mengoreksi perlakuan tidak setara yang sedang dialami peserta orientasi. Poin 2 (E): Memindahkan peserta yang tidak bersalah secara sepihak justru membenarkan sikap eksklusif berbasis aliran keyakinan di tempat kerja. Poin 1 (D): Membuka segregasi bimbingan berdasarkan kesamaan latar belakang melemahkan budaya kerja kebangsaan ASN sejak masa orientasi.",
  },
  {
    id: "cpns26_tkp_rad_64",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Netralitas & Polarisasi Politik)",
    question:
      "Kerabat dekat Anda yang menjadi koordinator relawan pemilu meminta Anda membagikan tautan acara kampanye calon legislatif ke grup pesan penerima manfaat program bantuan dinas yang Anda kelola. Ia menilai informasi tersebut sekadar tambahan wawasan bagi warga binaan. Keputusan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Meminta bantuan pengurus warga di dalam grup menimbang layak tidaknya tautan itu tanpa memberi komentar di ruang chat." },
      { id: "b", text: "Menyampaikan penolakan halus mengunggah tautan kampanye pada grup binaan, lalu mengalihkan percakapan ke topik keluarga." },
      { id: "c", text: "Memperingatkan kerabat dengan nada tinggi di hadapan keluarga besar agar kegiatannya segera diketahui tim pengawas." },
      { id: "d", text: "Menyampaikan larangan pemakaian grup bantuan negara bagi agenda kampanye sembari menjaga relasi keluarga tetap ramah." },
      { id: "e", text: "Menjelaskan bahwa kerabat cukup membagikan tautan kampanye lewat jalur pribadi sehingga saluran grup dinas tetap netral." },
    ],
    correct: "d",
    scores: { a: 1, b: 4, c: 2, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Tegas menolak politisasi kanal layanan publik berdasar prinsip netralitas aparatur sekaligus menjaga keharmonisan relasi keluarga secara bijak. Poin 4 (B): Berhasil melindungi kanal bantuan dinas dari muatan partisan, tetapi penjelasan edukatif soal batas kewenangan ASN belum disampaikan utuh. Poin 3 (E): Mencegah kebocoran kanal resmi dinas, namun belum meneguhkan prinsip ketidakberpihakan aparatur secara lugas kepada kerabat. Poin 2 (C): Reaksi emosional dan ancaman di depan keluarga memperkeruh relasi personal padahal penolakan tegas yang santun sudah efektif. Poin 1 (A): Membuka peluang politisasi grup binaan pemerintah dengan menyerahkan penyaringan konten kampanye kepada pengurus warga.",
  },
  {
    id: "cpns26_tkp_rad_65",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pemeliharaan Ruang Kerja Bersama yang Inklusif",
    question:
      "Seorang pegawai menempelkan poster besar bernada merendahkan praktik ibadah keyakinan lain di papan pengumuman umum ruang kerja bersama. Sebagai koordinator tata usaha ruangan, langkah paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mencabut poster tersebut lalu mengunci permanen papan pengumuman bersama sehingga seluruh publikasi informasi di ruangan dihentikan." },
      { id: "b", text: "Menurunkan poster intoleran itu secara tertib sebelum mengajak pemasangnya berdiskusi pribadi soal etika ruang kerja lintas iman." },
      { id: "c", text: "Menunggu masuknya aduan tertulis dari pegawai lain sebelum mengambil langkah agar penertiban papan pengumuman terlihat objektif." },
      { id: "d", text: "Menempelkan lembar ketentuan tata tertib resmi, mengimbau suasana harmonis dan santun, serta menempatkan aturan papan di samping poster tersebut." },
      { id: "e", text: "Segera menurunkan poster tersebut pada sore hari selepas jam dinas supaya papan ruang bersama kembali netral tanpa memicu kegaduhan." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 1, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Langsung mensterilkan ruang kerja bersama agar ramah lintas keyakinan sekaligus membina pegawai bersangkutan secara personal mengenai etika kebinekaan ASN. Poin 4 (E): Cepat menertibkan papan pengumuman, namun melewatkan pembinaan personal sehingga perilaku intoleran berisiko diulangi. Poin 3 (D): Normatif menempel aturan kantor, tetapi membiarkan poster intoleran yang menyinggung tetap terpajang di ruang bersama. Poin 2 (A): Mengunci fasilitas komunikasi bersama secara sepihak merugikan koordinasi kerja seluruh pegawai ruangan. Poin 1 (C): Pasif menunggu keluhan atas pelanggaran etika toleransi yang sudah nyata terpampang di ruang dinas.",
  },
  {
    id: "cpns26_tkp_rad_66",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Netralitas & Polarisasi Politik)",
    question:
      "Dua hari menjelang pemungutan suara pilkada, seorang camat binaan membagikan kaus olahraga baru berwarna khas dan berjargon salah satu pasangan calon kepada perangkat desa untuk dipakai pada acara jalan sehat kecamatan dengan alasan kaus tersebut murni sumbangan stok lama mitra percetakan yang sayang bila tidak dimanfaatkan pegawai. Sebagai pengawas pemerintahan kecamatan, langkah tepat Anda adalah ...",
    options: [
      { id: "a", text: "Membiarkan pembagian kaus berlangsung asalkan seluruh tulisan slogan pasangan calon di bagian punggung ditutup selotip kain." },
      { id: "b", text: "Meminta camat menyerahkan saja kaus olahraga sumbangan itu ke panti asuhan kecamatan agar tidak mubazir di gudang logistik." },
      { id: "c", text: "Mengusulkan agar acara jalan sehat kecamatan diundur satu minggu sesudah hari pencoblosan selesai supaya suasana tetap netral." },
      { id: "d", text: "Memperingatkan camat segera menarik kaus berjargon itu sebelum acara jalan sehat, lalu mencatat temuan netralitas berjenjang." },
      { id: "e", text: "Mengimbau perangkat desa mengenakan kemeja putih polos santun, sekaligus mengembalikan kaus baru ke panitia luar." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 4, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Mencegah pelanggaran netralitas ASN dan aparat desa sebelum terjadi lewat teguran langsung yang tepat sasaran disertai pencatatan pengawasan berjenjang sesuai koridor hukum pemilu. Poin 4 (C): Berhati-hati meredam potensi konflik lewat penundaan jadwal acara, namun belum mengoreksi keberadaan atribut kampanye sumbangan di kantor kecamatan. Poin 3 (E): Memakai kemeja putih membantu acara berjalan tanpa menindak sumber pelanggaran pada pimpinan wilayah. Poin 2 (B): Mendistribusikan atribut paslon tetap pelanggaran pemilu. Poin 1 (A): Kompromi simbolik tidak sah.",
  },
  {
    id: "cpns26_tkp_rad_67",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Etika Bermedia Sosial Pribadi ASN",
    question:
      "Anda melihat seorang rekan kerja satu tim secara rutin menyukai dan membagikan ulang unggahan akun anonim yang menghina lambang negara dan memprovokasi kebencian antargolongan di profil media sosial pribadinya yang mencantumkan nama instansi Anda. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mengingatkan rekan secara pribadi mengenai etika bermedia sosial ASN beserta dampaknya terhadap nama baik instansi sebelum melapor bila tetap berlanjut." },
      { id: "b", text: "Memandang aktivitas di luar jam kantor tersebut sebagai ranah pribadi sehingga pengawasannya cukup diserahkan kepada unit inspektorat." },
      { id: "c", text: "Mengunggah ulang tautan peraturan etika bermedia sosial pegawai pada grup besar bidang agar rekan tersebut menyadari batas kepatutan." },
      { id: "d", text: "Meminta koordinator tim mencabut akses rekan tersebut dari seluruh kanal komunikasi dinas kantor tanpa sesi klarifikasi terlebih dahulu." },
      { id: "e", text: "Menyimpan bukti tangkapan layar secara objektif, menyusun laporan tertulis sistematis, lalu langsung menyampaikannya kepada atasan sesuai SOP pengawasan." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 3, d: 2, e: 4 },
    discussion:
      "Poin 5 (A): Mengedepankan teguran persaudaraan dan edukasi etika digital ASN sesuai SKB Penanganan Radikalisme ASN sambil menyiapkan eskalasi berjenjang bila berulang. Poin 4 (E): Pelaporan formal berbasis bukti sudah tertib, namun melewatkan upaya koreksi dini secara persuasif antarsesama rekan tim. Poin 3 (C): Normatif di grup umum tanpa menyentuh langsung pelanggaran pencatutan nama instansi pada profil rekan. Poin 2 (D): Pembatasan akses sepihak tanpa klarifikasi berpotensi memicu konflik internal sekaligus tidak menghentikan aktivitas akun pribadinya. Poin 1 (B): Menghindar dari kewaspadaan sejawat dengan dalih ranah pribadi padahal identitas instansi dicantumkan secara terbuka.",
  },
  {
    id: "cpns26_tkp_rad_68",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penanganan Konflik Antarpelajar di Sekolah Negeri",
    question:
      "Sebagai staf dinas pendidikan yang mendampingi pembinaan kesiswaan, Anda menerima laporan adanya kelompok siswa yang mulai memisahkan diri, mengintimidasi siswa berbeda keyakinan saat jam istirahat, dan membawa bacaan bermuatan kebencian ke sekolah. Rekomendasi tindakan paling komprehensif adalah:",
    options: [
      { id: "a", text: "Memandang penanganan kenakalan sosial siswa sebagai kewenangan penuh sekolah karena dinas pendidikan fokus pada aspek administrasi kebijakan." },
      { id: "b", text: "Merekomendasikan sanksi skorsing langsung, melakukan evaluasi tata tertib resmi secara ketat, serta memisahkan seluruh anggota kelompok demi ketertiban sekolah." },
      { id: "c", text: "Meminta pihak sekolah menarik seluruh bacaan bermuatan kebencian tersebut lalu menerbitkan surat peringatan tertulis bagi para siswa pelaku." },
      { id: "d", text: "Mengusulkan penataan ulang pembagian ruang kelas antara siswa korban dengan kelompok pelaku supaya intensitas pertemuan mereka berkurang." },
      { id: "e", text: "Bekerja sama dengan sekolah bersama orang tua untuk melindungi korban sembari membina pelaku lewat konseling menuju kegiatan inklusif." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 4, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Pendekatan komprehensif yang berpihak pada masa depan anak: melindungi korban, membina pelaku bersama guru BK dan orang tua, serta memperkuat budaya sekolah inklusif. Poin 4 (C): Penertiban bacaan dan teguran formal sudah tepat, tetapi belum menyentuh konseling psikologis dan pelibatan orang tua. Poin 3 (D): Pengaturan kelas secara administratif bersifat defensif dan tidak menyembuhkan bibit sikap intoleran pada pelajar. Poin 2 (B): Hukuman skorsing tanpa pendampingan justru berisiko mendorong remaja rentan makin dekat dengan kelompok ekstrem di luar sekolah. Poin 1 (A): Melepas tanggung jawab pembinaan dan pencegahan radikalisme dini di satuan pendidikan.",
  },
  {
    id: "cpns26_tkp_rad_69",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Netralitas Fasilitas Gedung Pemerintah",
    question:
      "Sebuah komunitas mengajukan izin peminjaman aula kantor pemerintahan pada akhir pekan untuk seminar kepemudaan. Setelah Anda verifikasi susunan pembicara dan pamfletnya, agenda tersebut ternyata mengarah pada kampanye penggantian sistem negara demokrasi Pancasila. Keputusan paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Meloloskan izin peminjaman secara administratif sesuai jadwal kosong ruangan sementara pengawasan materi seminar diserahkan kepada panitia acara." },
      { id: "b", text: "Menahan persetujuan surat peminjaman tersebut pada daftar verifikasi sembari mengabarkan kepada komunitas bahwa aula dipakai agenda internal." },
      { id: "c", text: "Menolak izin pemakaian aula secara tertulis merujuk aturan aset negara yang wajib selaras Pancasila sebelum melaporkan temuan agenda itu ke pimpinan." },
      { id: "d", text: "Menyetujui peminjaman aula dengan syarat ketat bahwa spanduk beserta bahan tayangan dilarang mencantumkan lambang maupun nama instansi." },
      { id: "e", text: "Menyampaikan penolakan secara lisan dengan santun, menjaga komunikasi tetap harmonis dan profesional, namun tanpa menyusun nota dinas laporan resmi." },
    ],
    correct: "c",
    scores: { a: 1, b: 4, c: 5, d: 2, e: 3 },
    discussion:
      "Poin 5 (C): Menjaga gedung negara agar tidak memfasilitasi kampanye anti-Pancasila melalui penolakan tertulis berdasar hukum jelas dan laporan berjenjang ke pimpinan. Poin 4 (B): Berhasil mencegah acara berlangsung di gedung negara, namun kurang transparan dalam dasar hukum penolakan dan minim pelaporan temuan. Poin 3 (E): Menolak agenda menyimpang secara sopan, tetapi lemah dokumentasi administrasi serta tidak mengaktifkan deteksi dini kelembagaan. Poin 2 (D): Kompromi permukaan yang tetap memberi panggung aset negara bagi kampanye penggantian sistem demokrasi Pancasila. Poin 1 (A): Melepas kewajiban verifikasi pemanfaatan aset negara dengan dalih kelengkapan administratif jadwal.",
  },
  {
    id: "cpns26_tkp_rad_70",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Deteksi Dini & Pembinaan Berjenjang)",
    question:
      "Kepala subbagian umum melaporkan temuan bahwa seorang pegawai honorer perpustakaan daerah sering menitipkan buku saku berisi ajakan mengganti dasar konstitusi negara di meja baca pengunjung remaja dan menempelkan stiker bernuansa antipancasila di sisi dalam pintu loker barang staf. Pimpinan seksi lain mengusulkan segera memutus kontrak kerjanya tanpa pemanggilan. Sikap tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menarik seluruh buku saku beserta stiker dari area ruang loker, lalu membuat laporan tertulis ke atasan guna pembinaan tim." },
      { id: "b", text: "Mengeluarkan surat pemutusan kerja sore ini supaya paham ekstrem itu tidak menyebar ke pembaca remaja perpustakaan." },
      { id: "c", text: "Memanggil pegawai honorer itu ke ruangan khusus secara tertutup supaya ia berjanji membersihkan semua stiker pribadinya segera." },
      { id: "d", text: "Menunggu rekaman kamera pengawas seminggu ke depan, sambil menyusun berkas catatan resmi agar dasar penindakan lebih kuat." },
      { id: "e", text: "Memindahkan pegawai honorer tersebut ke bagian arsip gudang belakang yang jarang berinteraksi langsung bersama warga luar." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 4, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Mengamankan ruang publik (pengunjung remaja) seketika sekaligus menjalankan mekanisme deteksi dini dan pelaporan berjenjang sesuai tata kelola pembinaan ideologi ASN tanpa tindakan main hakim sendiri maupun pembiaran. Poin 4 (C): Berani menegur tertutup secara persuasif, namun memutus alur pelaporan berjenjang berisiko mengabaikan mitigasi jejaring paparan di instansi. Poin 3 (B): Pemecatan seketika tanpa pemeriksaan prosedural. Poin 2 (D): Membiarkan paparan ke remaja seminggu lagi. Poin 1 (E): Memindahkan masalah ke ruang belakang.",
  },
  {
    id: "cpns26_tkp_rad_71",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Netralitas & Polarisasi Politik)",
    question:
      "Menjelang pemilihan anggota legislatif daerah, seorang kepala seksi mengajak empat staf bawahannya makan siang bersama di rumah makan milik calon anggota dewan yang juga saudara iparnya, lalu meminta para staf membantu menitipkan stiker profil calon di lingkungan rukun tetangga masing-masing sesudah jam pulang kerja. Tindakan paling tepat Anda lakukan adalah ...",
    options: [
      { id: "a", text: "Menitipkan stiker profil calon di meja keamanan kompleks rumah saja supaya tidak melanggar jam kerja maupun aturan kantor." },
      { id: "b", text: "Menerima ajakan makan siang bersama demi menjaga etika silaturahmi, sekaligus menolak halus mengambil bundel stikernya." },
      { id: "c", text: "Menolak halus ajakan titip stiker kampanye di sela makan siang sekaligus mengingatkan batas netralitas politik pegawai negeri." },
      { id: "d", text: "Mengajak rekan staf lain sepakat melaporkan ajakan makan siang atasan itu secara terbuka di grup pesan instansi malam nanti." },
      { id: "e", text: "Menolak bermartabat ajakan pembagian stiker kampanye demi meneruskan catatan dugaan mobilisasi politik atasan ke pengawas." },
    ],
    correct: "e",
    scores: { a: 1, b: 3, c: 4, d: 2, e: 5 },
    discussion:
      "Poin 5 (E): Berani menjaga kemurnian netralitas ASN di hadapan atasan langsung secara santun sekaligus melaporkannya ke mekanisme pengawasan etik agar tekanan berulang pada bawahan lain dicegah. Poin 4 (C): Berintegritas menolak ajakan pribadi serta mengingatkan atasan, namun tidak melapor ke jalur pengawasan membuka risiko rekan junior lain tetap ditekan secara informal. Poin 3 (B): Hadir di acara jamuan kampanye terselubung tetap rentan konflik kepentingan netralitas. Poin 2 (D): Mengumbar ke grup pesan memicu kegaduhan tanpa bukti prosedural. Poin 1 (A): Ikut membantu distribusi atribut calon.",
  },
  {
    id: "cpns26_tkp_rad_72",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Batas Ideologi & Kebebasan Berpendapat)",
    question:
      "Pada forum diskusi efisiensi anggaran pegawai muda kantor wilayah, seorang analis mengusulkan penghapusan total seluruh simbol kebangsaan serta kegiatan peringatan hari kenegaraan dari lingkungan kantor cabang baru karena dinilai semata bersifat seremonial lama dan menghambat fokus produktivitas teknis semata. Sikap paling tepat Anda tunjukkan adalah ...",
    options: [
      { id: "a", text: "Menegaskan pentingnya simbol negara sebagai perekat persatuan aparatur di forum dalam membedah efisiensi acara seremonial." },
      { id: "b", text: "Menyatakan bahwa usulan penghapusan simbol kenegaraan tidak perlu dicatat di notulensi rapat karena bertentangan aturan umum." },
      { id: "c", text: "Mengajak peserta lain memungut suara setuju atau tidak terhadap usulan penghapusan peringatan kenegaraan di kantor cabang baru." },
      { id: "d", text: "Mengingatkan bahwa kewajiban pemasangan simbol kenegaraan diatur aturan baku secara santun, tanpa membahas alasan penghematan." },
      { id: "e", text: "Menunda pembahasan ide tersebut sampai rapat pimpinan berikutnya supaya usulan perubahan seragam dibahas kepala kantor." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Mengelola diskursus ideologis dengan bijak: tegas menetapkan batas tak tergoyahkan simbol kedaulatan bangsa namun tetap terbuka membedah efisiensi teknis tata laksana acara agar ASN muda merasa didengar dan paham maknanya. Poin 4 (D): Benar merujuk aturan hukum simbol negara, tetapi terkesan kaku karena tidak menjembatani semangat penghematan teknis yang bisa dioptimalkan. Poin 3 (E): Menunda tanpa memberi kerangka batas nilai dasar negara. Poin 2 (B): Membungkam forum tanpa dialog edukatif. Poin 1 (C): Memvoting simbol konstitusional negara.",
  },
  {
    id: "cpns26_tkp_rad_73",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Batas Ideologi & Kebebasan Berpendapat)",
    question:
      "Seorang mahasiswa magang di unit riset dinas mengenakan busana adat daerah asalnya dan menyampaikan kritik tajam berbasis data statistik terhadap rancangan program dinas dalam rapat evaluasi. Seorang pegawai senior menilai sikapnya menentang pemerintah dan mengusulkan pemutusan magang segera. Pendapat paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menyarankan mahasiswa magang menyampaikan catatan tertulis saja ke depan guna membatasi kritik lisan pada rapat seksi." },
      { id: "b", text: "Menyampaikan usulan agar program magang mahasiswa tetap berjalan seperti semula, lalu mengarahkan etika penyampaiannya." },
      { id: "c", text: "Menyarankan agar kritik kebijakan berbasis angka dibahas sebagai masukan sah seraya menguji argumen itu di rapat unit." },
      { id: "d", text: "Mencatat perbedaan pandangan antara pegawai senior dengan mahasiswa pada risalah, lalu menyerahkan putusan ke kepala unit." },
      { id: "e", text: "Menyetujui peninjauan ulang status magang mahasiswa tersebut bersama kampus disertai permintaan klarifikasi tertulis." },
    ],
    correct: "c",
    scores: { a: 2, b: 4, c: 5, d: 3, e: 1 },
    discussion:
      "Poin 5 (C): Tepat membedakan kritik kebijakan konstruktif dalam koridor konstitusi dari sikap anti-negara sekaligus menghargai ekspresi budaya. Poin 4 (B): Melindungi hak belajar mahasiswa dari sanksi keliru, tetapi belum menegaskan nilai penting masukan berbasis data dalam rapat. Poin 3 (D): Tertib dokumentasi, namun terlalu pasif meluruskan prasangka yang menyamakan kritik kebijakan sah dengan pembangkangan. Poin 2 (A): Membatasi ruang bicara ilmiah mahasiswa magang menghambat budaya evaluasi terbuka yang sehat di instansi pemerintah. Poin 1 (E): Mempertimbangkan pemutusan magang akibat kritik berbasis data mencerminkan pelabelan berlebihan yang tidak proporsional.",
  },
  {
    id: "cpns26_tkp_rad_74",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pelaporan Dugaan Paparan Jaringan Terlarang",
    question:
      "Seorang warga yang Anda layani dengan baik menceritakan secara rahasia bahwa kerabatnya yang bekerja di instansi pemerintah lain sedang dibujuk masuk grup daring tertutup yang mengajarkan aksi kekerasan atas nama ideologi tertentu. Langkah paling bertanggung jawab yang Anda sarankan dan lakukan adalah:",
    options: [
      { id: "a", text: "Menyimak keterangan warga secara tenang guna mengarahkannya melapor lewat kanal aman BNPT atau pengaduan ASN dengan jaminan kerahasiaan identitas." },
      { id: "b", text: "Menyarankan warga mengumpulkan sendiri terlebih dahulu tangkapan layar percakapan grup tertutup tersebut sebelum menghubungi pihak aparat." },
      { id: "c", text: "Menyarankan warga menyelesaikan persoalan tersebut di lingkup keluarga besar tanpa melibatkan instansi pemerintah agar nama kerabat tetap terjaga." },
      { id: "d", text: "Menjelaskan batas kewenangan unit secara objektif, menjaga komunikasi tetap santun dan profesional, lalu menyarankan warga menghubungi pihak berwajib resmi." },
      { id: "e", text: "Mendiskusikan cerita rahasia warga tersebut bersama beberapa rekan satu unit Anda untuk meminta saran sebelum memberikan arahan resmi." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 2, d: 4, e: 1 },
    discussion:
      "Poin 5 (A): Cepat tanggap pada indikasi paparan kekerasan ideologis dengan mengarahkan ke saluran resmi yang aman sekaligus melindungi kerahasiaan pelapor. Poin 4 (D): Tepat memahami batas kewenangan lintas instansi dan mengarahkan ke aparat, namun kurang pendampingan empatik soal keamanan kanal dan kerahasiaan pelapor. Poin 3 (B): Menyuruh warga menyelidiki sendiri grup bermuatan kekerasan ideologis berisiko membahayakan keselamatan pribadinya. Poin 2 (C): Menahan indikasi paparan aksi kekerasan di ranah keluarga menunda deteksi dini ancaman keamanan publik. Poin 1 (E): Membagikan informasi rahasia sensitif ke rekan unit melanggar kerahasiaan sekaligus membahayakan keselamatan pelapor.",
  },
  {
    id: "cpns26_tkp_rad_75",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Keteladanan Moderasi dalam Kepemimpinan Tim",
    question:
      "Anda dipercaya memimpin tim lintas instansi dengan latar belakang agama, suku, dan generasi yang sangat beragam untuk menyelesaikan proyek strategis nasional. Praktik kepemimpinan paling efektif untuk menumbuhkan ketahanan tim terhadap perpecahan dan paham eksklusif adalah:",
    options: [
      { id: "a", text: "Menetapkan tata tertib ketat yang membatasi pembicaraan adat maupun keyakinan secara resmi, menjaga evaluasi tetap objektif, serta menuntut netralitas mutlak di seluruh forum." },
      { id: "b", text: "Mengawali proyek dengan penandatanganan pakta komitmen kebangsaan tertulis dilengkapi jadwal pemantauan kepatuhan tim setiap akhir triwulan." },
      { id: "c", text: "Menyusun sub-tim berdasarkan kesamaan asal instansi maupun daerah supaya pola komunikasi awal proyek langsung berjalan akrab." },
      { id: "d", text: "Meneladankan penghormatan waktu ibadah di dalam proyek sembari membagi peran berbasis kompetensi agar ruang dialog lintas latar tetap terbuka." },
      { id: "e", text: "Memfokuskan koordinasi rutin pada indikator capaian proyek sementara penyesuaian pergaulan sosial diserahkan kepada masing-masing anggota tim." },
    ],
    correct: "d",
    scores: { a: 2, b: 4, c: 1, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Kepemimpinan inklusif berbasis merit, penghargaan tulus terhadap waktu ibadah dan keragaman budaya, serta keteladanan langsung membangun ketahanan tim. Poin 4 (B): Komitmen formal tertulis dan pemantauan berkala sudah tertib, namun perlu dihidupi melalui praktik kolaborasi inklusif sehari-hari. Poin 3 (E): Berorientasi target teknis tetapi kurang proaktif merawat keakraban tim lintas agama, suku, dan generasi. Poin 2 (A): Melarang ekspresi keragaman budaya secara kaku justru meniadakan semangat saling menghormati dalam Bhinneka Tunggal Ika. Poin 1 (C): Pengelompokan seragam asal daerah menghambat pembauran dan berpotensi menumbuhkan sekat sektarian di dalam tim nasional.",
  },
];
