import type { QuestionItem } from "../../types";

/**
 * Ekspansi Wave 3 TKP Anti-Radikalisme (35 soal berbobot skala 1-5: cpns26_tkp_rad_41 s.d. 75).
 * Melengkapi bank TKP Anti-Radikalisme dari 40 -> 75 soal (100% target ideal CPNS SKD).
 * Distribusi kunci poin 5 exact 7/7/7/7/7 (A-E), permutasi {1,2,3,4,5}, bebas em/en dash.
 */
export const CPNS_TKP_ANTIRADIKALISME_EXPANSION: QuestionItem[] = [
  {
    id: "cpns26_tkp_rad_41",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Konten Ekstremisme di Akun Resmi Instansi",
    question:
      "Saat memeriksa komentar pada unggahan media sosial resmi instansi Anda, Anda melihat beberapa akun secara terorganisasi menuliskan komentar provokatif yang mengajak warga menolak pajak dan mengganti dasar negara. Sebagai pengelola komunikasi publik, tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Membiarkan seluruh komentar tersebut tampil berhari-hari agar tampak tidak anti-kritik." },
      { id: "b", text: "Melakukan moderasi/sembunyikan komentar bermuatan kebencian atau ajakan inkonstitusional sesuai pedoman medsos instansi, mendokumentasikan bukti akun, berkoordinasi dengan pimpinan/tim humas, dan membalas dengan edukasi publik yang sejuk." },
      { id: "c", text: "Membalas komentar tersebut dengan kata-kata kasar memakai akun resmi instansi agar mereka jera." },
      { id: "d", text: "Menutup permanen seluruh kolom komentar semua kanal resmi instansi agar tidak repot memantau." },
      { id: "e", text: "Menyukai sebagian komentar tersebut karena merasa warga memang sedang kesal." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 2, d: 4, e: 1 },
    discussion:
      "Poin 5 (B): Menjalankan moderasi ruang digital resmi sesuai SOP, menyimpan bukti untuk koordinasi keamanan informasi, dan menghadirkan narasi edukatif yang menenangkan tanpa memicu eskalasi. Poin 4 (D): Mencegah penyebaran konten ekstrem tetapi mematikan kanal aspirasi publik yang sehat. Poin 3 (A): Membiarkan kanal negara menjadi corong propaganda anti-konstitusi. Poin 2 (C): Balasan emosional merusak wibawa instansi. Poin 1 (E): Memberi dukungan pada narasi anti-konstitusi melanggar kode etik ASN.",
  },
  {
    id: "cpns26_tkp_rad_42",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pengawasan Materi Kajian Internal Kantor",
    question:
      "Sebagai pengurus kegiatan kerohanian di instansi pemerintah, Anda diminta menyeleksi penceramah untuk kajian rutin bulanan pegawai. Seorang rekan menyodorkan nama penceramah populer yang rekam jejak ceramahnya di internet kerap merendahkan kelompok agama lain dan mempertanyakan keabsahan Pancasila. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Langsung menyetujui usulan rekan karena penceramah tersebut memiliki banyak pengikut daring." },
      { id: "b", text: "Membiarkan rekan itu mengundang sendiri tanpa melapor kepada pimpinan instansi." },
      { id: "c", text: "Menolak usulan tersebut secara emosional sambil menuduh rekan Anda telah terpapar paham radikal di depan forum." },
      { id: "d", text: "Menolak secara santun dengan menjelaskan kriteria narasumber ASN yang wajib berwawasan kebangsaan dan moderat, lalu mengusulkan daftar penceramah kredibel yang menyejukkan kepada pengurus dan pimpinan." },
      { id: "e", text: "Menyetujui undangan tersebut dengan syarat judul poster dibuat tampak netral." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menerapkan kurasi ketat kegiatan pembinaan rohani ASN agar sejalan dengan moderasi beragama dan Pancasila secara santun sekaligus menawarkan alternatif narasumber kredibel. Poin 4 (E): Mencoba membatasi tema di permukaan tetapi tetap membuka panggung bagi narasi intoleran. Poin 3 (C): Menolak paham intoleran tetapi dengan cara menuduh terbuka yang memecah suasana. Poin 2 (B): Lepas tanggung jawab atas ruang pembinaan kantor. Poin 1 (A): Memfasilitasi narasi intoleran dan anti-Pancasila di lingkungan instansi.",
  },
  {
    id: "cpns26_tkp_rad_43",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Kerja Sama Lintas Keyakinan",
    question:
      "Dalam proyek penyuluhan kesehatan desa, salah satu anggota tim Anda menolak ditugaskan satu kelompok dengan rekan kerja yang berbeda keyakinan dengan alasan ia hanya ingin bekerja sama dengan orang seagama. Sebagai ketua tim, langkah terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengajaknya berdialog empat mata untuk menegaskan bahwa profesionalisme dan kolaborasi inklusif lintas suku/agama adalah kewajiban ASN, memberi pembinaan jelas, dan melaporkan berjenjang bila ia tetap menolak." },
      { id: "b", text: "Langsung memindahkan rekan minoritas tersebut ke tim lain agar suasana cepat damai." },
      { id: "c", text: "Mencatat penolakannya dan langsung mengajukan sanksi tanpa mencoba mengajak dialog terlebih dahulu." },
      { id: "d", text: "Membiarkan ia bekerja sendirian di pos terpisah supaya tidak mengganggu jadwal penyuluhan." },
      { id: "e", text: "Menyetujui permintaannya lalu mengelompokkan seluruh tim berdasarkan kesamaan agama." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (A): Menegakkan prinsip inklusivitas dan kode etik ASN melalui dialog pembinaan yang tegas namun konstruktif, disertai jalur eskalasi resmi bila penolakan berlanjut. Poin 4 (C): Patuh aturan penegakan disiplin namun melewati langkah pembinaan persuasif awal. Poin 3 (D): Kompromi pasif yang membiarkan sikap eksklusif tetap hidup. Poin 2 (B): Justru merugikan rekan minoritas yang tidak bersalah. Poin 1 (E): Melembagakan segregasi SARA dalam tim ASN.",
  },
  {
    id: "cpns26_tkp_rad_44",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Isu Penggalangan Dana Organisasi Terlarang",
    question:
      "Anda menerima pesan pribadi dari seseorang yang mengaku alumni kampus Anda, mengajak ikut patungan donasi kemanusiaan melalui rekening pribadi yang tidak berizin dan setelah Anda telusuri ternyata terafiliasi dengan jaringan organisasi terlarang. Sikap terbaik yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Tetap menyumbang nominal kecil demi menjaga hubungan pertemanan sesama alumni." },
      { id: "b", text: "Menolak lalu meneruskan nomor rekening itu ke rekan lain yang mungkin berminat." },
      { id: "c", text: "Mengabaikan pesan tersebut dan memblokir kontaknya tanpa memberi tahu siapa pun." },
      { id: "d", text: "Mengingatkan pengirim untuk berhati-hati dan langsung menyumbang lewat lembaga resmi saja." },
      { id: "e", text: "Menolak tegas, mengarahkan bantuan kemanusiaan hanya melalui lembaga resmi berizin dan akuntabel, serta melaporkan indikasi penggalangan dana terafiliasi jaringan terlarang ke kanal resmi terkait." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Melindungi diri dan publik dari risiko pendanaan ekstremisme (termasuk kewajiban kewaspadaan ASN), mengarahkan filantropi ke kanal sah/transparan, serta melapor ke otoritas berwenang. Poin 4 (D): Menolak dan memberi edukasi jalur resmi tetapi belum melaporkan indikasi jaringan terlarang. Poin 3 (C): Aman secara pribadi tetapi membiarkan upaya penggalangan dana menyasar korban lain. Poin 2 (B) & Poin 1 (A): Terlibat langsung atau memfasilitasi pendanaan jaringan terlarang.",
  },
  {
    id: "cpns26_tkp_rad_45",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Konflik Pendirian Rumah Ibadah di Wilayah Tugas",
    question:
      "Di wilayah kecamatan tempat Anda bertugas sebagai staf pemerintahan, muncul ketegangan warga terkait rencana renovasi rumah ibadah kelompok minoritas akibat provokasi selebaran tanpa penulis yang menyulut kecurigaan. Peran paling tepat Anda bersama pimpinan kecamatan adalah:",
    options: [
      { id: "a", text: "Meminta kelompok minoritas menunda permanen renovasi tanpa memeriksa legalitas izinnya." },
      { id: "b", text: "Menyerahkan masalah itu sepenuhnya kepada kedua kelompok warga untuk menyelesaikannya sendiri." },
      { id: "c", text: "Mendorong fasilitasi dialog lintas tokoh bersama FKUB, aparat keamanan, dan pemerintah daerah berbasis aturan resmi dan fakta perizinan, serta mengklarifikasi selebaran provokatif secara cepat." },
      { id: "d", text: "Mengumpulkan bukti selebaran tersebut lalu melaporkannya secara tertulis tanpa mengadakan pertemuan warga." },
      { id: "e", text: "Menyebarkan ulang selebaran tersebut ke grup warga desa agar semua orang mengetahui isinya." },
    ],
    correct: "c",
    scores: { a: 2, b: 3, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Mengedepankan mediasi konstitusional melalui Forum Kerukunan Umat Beragama (FKUB), kepastian hukum perizinan, dan klarifikasi cepat atas disinformasi provokatif untuk merawat harmoni sosial. Poin 4 (D): Melapor secara administratif benar namun kurang gerak cepat meredakan ketegangan sosial di lapangan. Poin 3 (B): Abai terhadap fungsi perekat bangsa ASN. Poin 2 (A): Tunduk pada tekanan intoleran tanpa dasar hukum. Poin 1 (E): Memperluas provokasi konflik SARA.",
  },
  {
    id: "cpns26_tkp_rad_46",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Seleksi Buku & Materi Perpustakaan Daerah",
    question:
      "Saat mendata buku hibah dari pihak swasta untuk perpustakaan umum daerah, Anda menemukan beberapa judul buku anak yang memuat ilustrasi dan narasi merendahkan suku tertentu serta membenarkan kekerasan terhadap kelompok berbeda pandangan. Tindakan paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Tetap memajang semua buku di rak anak karena merupakan sumbangan gratis dari donatur." },
      { id: "b", text: "Membakar buku tersebut di halaman kantor sambil merekamnya untuk konten media sosial." },
      { id: "c", text: "Menarik dan mengarantina buku bermuatan intoleransi/kekerasan sesuai pedoman kurasi koleksi, menyusun berita acara laporan kepada kepala perpustakaan, serta berkomunikasi santun dengan pihak donatur." },
      { id: "d", text: "Menyimpan buku itu di gudang tanpa membuat catatan atau memberi tahu kepala perpustakaan." },
      { id: "e", text: "Memindahkan buku tersebut dari rak anak ke rak bacaan dewasa saja." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menjaga ruang literasi publik (terutama anak-anak) dari muatan kebencian dan kekerasan melalui mekanisme kurasi akuntabel, terdokumentasi, dan komunikatif dengan pimpinan serta donatur. Poin 4 (D): Mencegah buku dibaca anak, namun kurang transparan dan tidak ada tindak lanjut kelembagaan. Poin 3 (E): Tetap membiarkan materi ujaran kebencian beredar di fasilitas publik. Poin 2 (B): Aksi emosional dan tidak prosedural. Poin 1 (A): Membiarkan indoktrinasi intoleransi diakses anak-anak.",
  },
  {
    id: "cpns26_tkp_rad_47",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Perubahan Perilaku Eksklusif Rekan Kerja",
    question:
      "Dalam enam bulan terakhir, seorang rekan satu bidang yang sebelumnya ramah mulai menarik diri dari seluruh kegiatan sosial kantor, menolak bersalaman atau berdiskusi dengan rekan lain di luar kelompok pengajian tertutupnya, dan kerap menyebut negara sebagai sistem yang salah. Respons terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menjaga pendekatan empatik secara personal tanpa menghakimi, tetap melibatkannya dalam kerja kolaboratif, serta berkoordinasi secara rahasia dan prosedural dengan atasan/pembina kepegawaian untuk pendampingan dini." },
      { id: "b", text: "Menjadikannya bahan gosip di ruang istirahat agar pegawai lain berhati-hati." },
      { id: "c", text: "Langsung melaporkannya ke bagian kepegawaian tanpa pernah mengajaknya bicara secara manusiawi." },
      { id: "d", text: "Menghindarinya total dan meminta atasan tidak menempatkannya satu ruangan dengan Anda." },
      { id: "e", text: "Mengikuti ajakannya masuk ke kelompok tertutup tersebut supaya ia kembali ramah." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (A): Menggabungkan deteksi dini yang peka dengan pendekatan kemanusiaan/inklusif (mencegah isolasi sosial yang mempercepat radikalisasi) sekaligus koordinasi resmi bersama pembina kepegawaian. Poin 4 (C): Prosedural tetapi berisiko kurang menyeluruh tanpa sentuhan pembinaan awal. Poin 3 (D): Mengisolasi justru mendorong individu makin dalam ke kelompok eksklusif. Poin 2 (B): Bergosip merusak etika dan memperparah stigma. Poin 1 (E): Ikut larut dalam paparan narasi anti-negara.",
  },
  {
    id: "cpns26_tkp_rad_48",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Hoaks Kebijakan Pemerintah Bermuatan Konflik",
    question:
      "Beredar video potongan pendek yang dipelintir di grup warga RT Anda seolah-olah pemerintah pusat melarang tradisi adat daerah setempat, sehingga warga mulai merencanakan aksi penolakan besar-besaran. Sebagai ASN yang tinggal di lingkungan itu, tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Ikut membagikan video itu ke grup lain sambil menambahkan keterangan bahwa pemerintah memang sering keliru." },
      { id: "b", text: "Diam saja karena merasa sedang berada di luar jam kantor dan tidak ingin ikut campur." },
      { id: "c", text: "Memarahi warga yang membagikan video itu di grup RT agar tidak mudah percaya hoaks." },
      { id: "d", text: "Mengirimkan tautan klarifikasi resmi instansi terkait di grup RT lalu keluar dari percakapan." },
      { id: "e", text: "Memverifikasi fakta ke sumber resmi, membagikan penjelasan utuh dan dokumen kebijakan asli secara santun di grup warga, serta berkoordinasi dengan ketua RT/tokoh masyarakat untuk meredam provokasi." },
    ],
    correct: "e",
    scores: { a: 1, b: 3, c: 2, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menjalankan fungsi ASN sebagai perekat dan pemersatu bangsa di tengah masyarakat lewat verifikasi fakta, komunikasi publik yang sejuk, dan kolaborasi dengan tokoh lingkungan. Poin 4 (D): Berbagi klarifikasi sudah baik, namun kurang komunikasi dialogis bersama tokoh setempat. Poin 3 (B): Pasif membiarkan misinformasi berpotensi memicu kerusuhan. Poin 2 (C): Nada memarahi membuat warga defensif. Poin 1 (A): Ikut menyebarkan hoaks yang memicu perpecahan.",
  },
  {
    id: "cpns26_tkp_rad_49",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Kebijakan Seragam & Atribut Simbol Kelompok",
    question:
      "Saat apel pagi dan pelayanan masyarakat, seorang pegawai bersikeras mengenakan pin dan atribut organisasi kemasyarakatan yang sudah resmi dibubarkan pemerintah pada seragam dinasnya dengan alasan kebebasan berekspresi. Tindakan paling tepat sebagai atasan langsung adalah:",
    options: [
      { id: "a", text: "Membiarkannya memakai atribut tersebut asalkan kinerjanya di meja pelayanan cepat." },
      { id: "b", text: "Memanggilnya ke ruang kerja secara tertutup, menegaskan ketentuan seragam dinas dan larangan atribut organisasi terlarang, meminta atribut segera dilepas, serta mencatat pembinaan sesuai aturan disiplin ASN." },
      { id: "c", text: "Langsung melepas paksa pin tersebut di hadapan seluruh peserta apel pagi." },
      { id: "d", text: "Meminta rekan sejawatnya saja yang menegur agar Anda tidak terlihat terlalu kaku." },
      { id: "e", text: "Meminta bagian kepegawaian menerbitkan surat peringatan tanpa pernah memanggil atau menegur pegawai bersangkutan." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 2, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Tegas menegakkan kepatuhan ideologi dan tata tertib seragam ASN secara bermartabat, tertutup (menjaga marwah lembaga di depan umum), langsung menghentikan pelanggaran, dan terdokumentasi untuk pembinaan. Poin 4 (E): Jalur disiplin resmi benar tetapi melewati langkah langsung menghentikan pelanggaran saat itu juga. Poin 3 (D): Melempar tanggung jawab kepemimpinan. Poin 2 (C): Tindakan fisik di depan publik tidak profesional. Poin 1 (A): Membiarkan simbol organisasi terlarang melekat pada seragam negara.",
  },
  {
    id: "cpns26_tkp_rad_50",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Diskusi Politik Identitas Saat Rapat Dinas",
    question:
      "Di tengah rapat penyusunan program pemberdayaan UMKM daerah, seorang peserta rapat tiba-tiba melontarkan usulan agar kuota bantuan diprioritaskan hanya bagi penduduk asli suku tertentu saja. Sikap paling tepat Anda dalam forum tersebut adalah:",
    options: [
      { id: "a", text: "Mendukung usulan tersebut agar proses pembagian kuota lebih cepat disepakati." },
      { id: "b", text: "Menyela keras dan mengusir peserta rapat itu dari ruangan saat itu juga." },
      { id: "c", text: "Diam saja selama rapat berlangsung dan berharap pimpinan rapat melupakannya." },
      { id: "d", text: "Menyampaikan tanggapan tenang dan objektif bahwa program pemerintah wajib berpedoman pada asas keadilan konstitusional dan kriteria ekonomi/kelayakan usaha, bukan identitas suku, serta memastikan kesepakatan rapat tetap inklusif." },
      { id: "e", text: "Mencatat usulan itu dalam notulen lalu menyerahkan keputusan akhirnya kepada atasan setelah rapat." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menjaga kebijakan publik tetap adil, konstitusional, dan non-diskriminatif dengan argumentasi objektif berbasis kriteria kesejahteraan tanpa memancing kericuhan forum. Poin 4 (E): Mencatat untuk keputusan pimpinan tetapi tidak langsung meluruskan prinsip dasar dalam diskusi. Poin 3 (C): Pasif menghadapi gagasan diskriminatif. Poin 2 (B): Reaktif berlebihan. Poin 1 (A): Mendukung kebijakan diskriminatif berbasis etnis.",
  },
  {
    id: "cpns26_tkp_rad_51",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Literasi Kebangsaan untuk Siswa Magang",
    question:
      "Anda membimbing beberapa mahasiswa magang di instansi pemerintah. Salah satu mahasiswa secara santai membagikan meme di grup magang yang menertawakan simbol burung Garuda dan menyebut upacara kemerdekaan sebagai ritual usang. Tindakan terbaik Anda sebagai pembimbing adalah:",
    options: [
      { id: "a", text: "Ikut tertawa di grup agar dianggap pembimbing yang gaul dan dekat dengan generasi muda." },
      { id: "b", text: "Langsung mengeluarkan mahasiswa tersebut dari program magang pada hari itu juga tanpa penjelasan." },
      { id: "c", text: "Menghapus pesan tersebut jika bisa lalu tidak membahasnya lagi." },
      { id: "d", text: "Mengajak mahasiswa tersebut berdiskusi santai namun jelas tentang etika ruang kerja publik, makna hukum dan sejarah lambang negara (UU No. 24 Tahun 2009), serta membimbingnya menyampaikan permohonan maaf dan menghapus unggahan." },
      { id: "e", text: "Melaporkan kejadian itu ke pihak kampus melalui surat resmi tanpa pernah menasihati mahasiswa secara langsung." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Mendidik generasi muda secara persuasif dan bermartabat tentang penghormatan lambang negara (UU No. 24 Tahun 2009) dan etika profesional, sekaligus mendorong perbaikan perilaku nyata. Poin 4 (E): Eskalasi formal ke kampus benar namun melewatkan fungsi pembinaan langsung seorang mentor. Poin 3 (C): Tidak memberi pembelajaran nilai. Poin 2 (B): Penghukuman sepihak tanpa ruang edukasi. Poin 1 (A): Membenarkan pelecehan simbol negara.",
  },
  {
    id: "cpns26_tkp_rad_52",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Fasilitas Ruang Doa & Toleransi Hari Raya",
    question:
      "Jadwal pelaksanaan uji kompetensi internal instansi kebetulan bertepatan dengan hari raya keagamaan besar salah satu kelompok pegawai minoritas. Sebagai panitia pelaksana, langkah paling tepat yang mencerminkan moderasi dan persatuan adalah:",
    options: [
      { id: "a", text: "Tetap memaksa semua pegawai hadir pada hari itu tanpa opsi penyesuaian karena mayoritas pegawai tidak merayakannya." },
      { id: "b", text: "Meminta pegawai yang merayakan hari raya memilih sendiri antara ikut ujian atau dinyatakan gugur." },
      { id: "c", text: "Menyarankan mereka mengambil cuti sakit saja agar tidak tercatat mangkir." },
      { id: "d", text: "Mencatat keberatan mereka lalu menunggu instruksi pimpinan mendekati hari pelaksanaan." },
      { id: "e", text: "Proaktif mengusulkan penyesuaian jadwal atau penyediaan sesi ujian susulan resmi yang setara tanpa mengurangi hak penilaian bagi pegawai yang menjalankan hari raya keagamaannya." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menghormati hak kebebasan beribadah seluruh warga negara (Pasal 29 UUD NRI 1945) melalui solusi administratif yang adil dan setara tanpa mengorbankan standar kompetensi. Poin 4 (D): Responsif tetapi kurang inisiatif solusi. Poin 3 (C): Mengajarkan manipulasi alasan cuti. Poin 2 (B) & Poin 1 (A): Mengabaikan hak beribadah dan menciptakan diskriminasi struktural.",
  },
  {
    id: "cpns26_tkp_rad_53",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Bekerja di Bawah Pimpinan Perempuan",
    question:
      "Ketika unit kerja Anda dipimpin oleh kepala bidang perempuan baru yang berprestasi, seorang rekan pria mengajak Anda memboikot instruksi pimpinan tersebut dengan dalih keyakinan kelompoknya melarang tunduk pada pemimpin perempuan. Sikap tegas Anda adalah:",
    options: [
      { id: "a", text: "Ikut menunda-nunda tugas dari pimpinan baru demi menjaga solidaritas dengan rekan tersebut." },
      { id: "b", text: "Menolak ajakan boikot, menjelaskan bahwa jabatan publik dan kepemimpinan ASN berdasarkan sistem merit dan kesetaraan warga negara dalam konstitusi, tetap mendukung kinerja unit secara profesional, dan melapor jika sabotase terjadi." },
      { id: "c", text: "Tidak ikut memboikot tetapi membiarkan rekan tersebut menghasut pegawai lain." },
      { id: "d", text: "Melaporkan rekan tersebut ke bagian kepegawaian tanpa menanggapi ajakannya." },
      { id: "e", text: "Menyarankan pimpinan baru agar menyerahkan seluruh rapat teknis kepada wakilnya yang laki-laki." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (B): Menegakkan sistem merit, kesetaraan gender dalam jabatan publik, dan etika kolaborasi ASN, serta melindungi kinerja layanan dari sabotase berbasis paham eksklusif. Poin 4 (D): Eskalasi formal tepat tetapi melewatkan ketegasan sikap langsung. Poin 3 (C): Pasif membiarkan hasutan menyebar. Poin 2 (E): Menyerah pada bias diskriminatif. Poin 1 (A): Ikut melakukan insubordinasi diskriminatif.",
  },
  {
    id: "cpns26_tkp_rad_54",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Kolaborasi Kontra-Narasi di Program Pemuda",
    question:
      "Instansi Anda mengelola program pelatihan wirausaha pemuda desa. Dari laporan pendamping lapangan, beberapa peserta muda tampak rentan terpengaruh akun media sosial yang menyebarkan narasi kebencian dan anti-NKRI. Upaya pencegahan yang paling tepat Anda integrasikan ke dalam program adalah:",
    options: [
      { id: "a", text: "Menyelipkan sesi literasi digital, cek fakta, dan kolaborasi proyek usaha lintas komunitas desa agar pemuda memiliki ketahanan berpikir kritis serta rasa memiliki terhadap persatuan bangsa." },
      { id: "b", text: "Langsung mencoret nama seluruh pemuda yang pernah membuka akun tersebut dari program pelatihan." },
      { id: "c", text: "Mengabaikannya karena pelatihan ini fokus pada wirausaha, bukan wawasan kebangsaan." },
      { id: "d", text: "Membagikan brosur larangan radikalisme pada akhir hari pelatihan tanpa sesi diskusi." },
      { id: "e", text: "Meminta peserta menyerahkan ponselnya selama pelatihan lalu membiarkan mereka pulang tanpa pendampingan." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Pendekatan pencegahan (soft approach) yang sangat efektif: menguatkan literasi digital, berpikir kritis, dan jejaring inklusif dalam konteks nyata kehidupan pemuda. Poin 4 (D): Ada niat pencegahan namun kurang partisipatif. Poin 3 (E): Pembatasan mekanis tanpa membangun daya tangkal. Poin 2 (B): Mengucilkan pemuda rentan justru memperbesar celah rekrutmen radikal. Poin 1 (C): Abai terhadap kerawanan ideologis di lapangan.",
  },
  {
    id: "cpns26_tkp_rad_55",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Sikap Saat Menerima Buku Propaganda di Meja Kerja",
    question:
      "Pada pagi hari, Anda menemukan beberapa selebaran anonim diletakkan di ruang tunggu kantor pelayanan yang isinya menghasut warga agar memusuhi aparatur negara dan menolak demokrasi. Tindakan paling tepat dan sigap yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Membiarkannya di meja ruang tunggu karena merasa itu bagian dari kebebasan berpendapat." },
      { id: "b", text: "Memfoto selebaran itu lalu menyebarkannya ke berbagai grup publik sehingga isinya makin viral." },
      { id: "c", text: "Segera mengamankan selebaran tersebut agar tidak memprovokasi warga, memeriksa rekaman pengawas/koordinasi dengan petugas keamanan kantor, serta melaporkan secara resmi kepada pimpinan instansi." },
      { id: "d", text: "Membuang seluruh selebaran ke tempat sampah tanpa melaporkan kejadiannya kepada keamanan atau pimpinan." },
      { id: "e", text: "Membacakan isi selebaran dengan suara lantang di ruang tunggu sambil mengomentarinya." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Sigap mensterilkan ruang pelayanan publik dari materi hasutan tanpa menimbulkan kepanikan, sekaligus menjaga jejak bukti untuk pengamanan internal dan tindak lanjut pimpinan. Poin 4 (D): Menghentikan dampak langsung tetapi menghilangkan bukti untuk pencegahan berulang. Poin 3 (E): Justru memperluas perhatian terhadap materi provokatif. Poin 2 (B): Memviralkan propaganda. Poin 1 (A): Membiarkan fasilitas negara dijadikan media hasutan anti-negara.",
  },
  {
    id: "cpns26_tkp_rad_56",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penggunaan Bahasa Daerah & Persatuan Nasional",
    question:
      "Dalam rapat koordinasi lintas daerah yang dihadiri pegawai dari berbagai provinsi, beberapa rekan dari daerah tuan rumah terus berbicara memakai bahasa daerah setempat saat membahas keputusan penting sehingga peserta dari provinsi lain kebingungan dan merasa tersisih. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengingatkan secara sopan dan hangat agar rapat menggunakan Bahasa Indonesia sebagai bahasa pemersatu sehingga seluruh peserta dapat memahami dan berpartisipasi setara." },
      { id: "b", text: "Ikut membentuk obrolan tandingan dengan bahasa daerah Anda sendiri bersama rekan sedaerah." },
      { id: "c", text: "Membiarkan saja lalu mengeluh di luar ruangan setelah rapat berakhir." },
      { id: "d", text: "Meminta notulis menerjemahkan hasil akhirnya saja setelah rapat selesai." },
      { id: "e", text: "Menegur dengan nada tinggi bahwa penggunaan bahasa daerah di kantor adalah bentuk separatisme." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (A): Mengamalkan fungsi Bahasa Indonesia sebagai bahasa negara dan pemersatu (UU No. 24 Tahun 2009) secara santun demi inklusivitas diskusi tanpa merendahkan bahasa daerah. Poin 4 (D): Membantu pemahaman akhir tetapi membiarkan eksklusi selama proses pengambilan keputusan. Poin 3 (C): Pasif tidak menyelesaikan kebuntuan komunikasi. Poin 2 (E): Melabeli secara berlebihan justru memicu ketersinggungan etnis. Poin 1 (B): Memperkuat sekat kedaerahan.",
  },
  {
    id: "cpns26_tkp_rad_57",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Evaluasi Mitra Pelaksana Event Budaya",
    question:
      "Instansi Anda akan menyelenggarakan festival budaya Nusantara. Salah satu vendor pengisi acara mengusulkan materi drama yang menyindir stereotip negatif suku tertentu demi mengundang tawa penonton. Sebagai penanggung jawab acara, keputusan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menyetujui naskah tersebut karena hanya bersifat komedi panggung." },
      { id: "b", text: "Membatalkan seluruh festival budaya agar tidak ada risiko salah bicara." },
      { id: "c", text: "Meminta vendor merevisi naskah agar humor tetap cerdas, menghormati martabat seluruh suku, dan menonjolkan semangat Bhinneka Tunggal Ika sebelum menyetujui penampilan." },
      { id: "d", text: "Meminta vendor mengurangi porsi sindirannya saja sedikit agar tidak terlalu mencolok." },
      { id: "e", text: "Membiarkan vendor tampil apa adanya lalu menyiapkan permintaan maaf jika warga protes." },
    ],
    correct: "c",
    scores: { a: 1, b: 3, c: 5, d: 4, e: 2 },
    discussion:
      "Poin 5 (C): Menjaga standar inklusivitas dan penghormatan antarsuku sejak tahap kurasi naskah sekaligus tetap menyukseskan festival budaya yang mempersatukan. Poin 4 (D): Mengurangi kadar stereotip namun masih menyisakan potensi penghinaan etnis. Poin 3 (B): Membatalkan seluruh acara bukan solusi proporsional. Poin 2 (E) & Poin 1 (A): Membiarkan stereotip SARA tampil di panggung resmi pemerintah.",
  },
  {
    id: "cpns26_tkp_rad_58",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Menanggapi Kritik Pedas Warga Tanpa Stigma",
    question:
      "Seorang warga datang menyampaikan kritik keras terhadap lambatnya perbaikan jalan di daerahnya. Rekan kerja Anda berbisik bahwa warga tersebut pasti bagian dari kelompok radikal anti-pemerintah karena nadanya kritis. Respons paling bijak dan konstitusional Anda adalah:",
    options: [
      { id: "a", text: "Setuju dengan bisikan rekan lalu menolak menerima surat pengaduan warga tersebut." },
      { id: "b", text: "Meminta petugas keamanan mengusir warga tersebut dari kantor pelayanan." },
      { id: "c", text: "Membiarkan rekan Anda yang melayani agar Anda tidak terlibat perdebatan." },
      { id: "d", text: "Meluruskan kepada rekan bahwa kritik pelayanan publik adalah hak konstitusional warga yang berbeda dari radikalisme, mendengarkan keluhan warga secara empatik, mencatat aduan resmi, dan menjelaskan progres tindak lanjut secara transparan." },
      { id: "e", text: "Menerima surat pengaduan warga tanpa memberi penjelasan apa pun lalu segera memintanya pulang." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Mampu membedakan secara jernih antara kritik demokratis yang sah terhadap kinerja layanan dengan ancaman radikalisme/ekstremisme, sekaligus melayani warga dengan transparan dan berempati. Poin 4 (E): Tetap menerima aduan namun minim komunikasi konstruktif. Poin 3 (C): Pasif membiarkan pelabelan keliru oleh rekan. Poin 2 (B) & Poin 1 (A): Membungkam aspirasi sah warga dengan stigma.",
  },
  {
    id: "cpns26_tkp_rad_59",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Kewaspadaan Hoaks Bencana Bermuatan SARA",
    question:
      "Sesaat setelah gempa bumi melanda sebuah kabupaten, muncul pesan berantai yang menuduh kelompok pendatang tertentu sebagai penyebab kemurkaan alam sehingga warga mulai mengusir mereka dari tenda pengungsian. Sebagai relawan ASN posko darurat, tindakan prioritas Anda adalah:",
    options: [
      { id: "a", text: "Ikut memisahkan tenda pengungsian berdasarkan asal suku sesuai desakan sebagian warga." },
      { id: "b", text: "Menunggu situasi mereda sendiri karena fokus Anda hanya menghitung stok logistik." },
      { id: "c", text: "Menegur warga secara emosional bahwa mereka tidak berperikemanusiaan." },
      { id: "d", text: "Melaporkan kejadian itu ke posko induk pusat melalui pesan teks." },
      { id: "e", text: "Segera berkoordinasi dengan komandan posko, aparat keamanan, dan tokoh lokal untuk memastikan perlindungan keselamatan seluruh pengungsi tanpa diskriminasi serta meluruskan bahwa gempa adalah fenomena geologis." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menempatkan keselamatan kemanusiaan dan persatuan di atas segalanya saat krisis melalui koordinasi cepat lintas unsur dan edukasi berbasis sains untuk menghentikan persekusi pengungsi. Poin 4 (D): Melapor sudah tepat tetapi kurang cepat melindungi korban di lokasi. Poin 3 (C): Konfrontasi emosional dapat memicu amarah massa. Poin 2 (B): Abai pada bahaya kemanusiaan. Poin 1 (A): Memenuhi tuntutan segregasi diskriminatif.",
  },
  {
    id: "cpns26_tkp_rad_60",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pengisian Survei & Pemetaan Kebangsaan Internal",
    question:
      "Instansi Anda mengadakan asesmen pemetaan wawasan kebangsaan dan moderasi beragama bagi seluruh pegawai untuk merancang program pembinaan yang tepat. Beberapa rekan mengajak mengisi jawaban asal-asalan atau seragam agar cepat selesai. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Ikut menyalin jawaban rekan agar seluruh ruangan selesai bersamaan." },
      { id: "b", text: "Mengisi asesmen secara jujur dan sungguh-sungguh sesuai pemahaman diri serta mengajak rekan memahami bahwa data akurat membantu instansi merancang pembinaan yang relevan dan bermanfaat." },
      { id: "c", text: "Mengisi milik sendiri dengan jujur tanpa memedulikan ajakan rekan." },
      { id: "d", text: "Mengosongkan sebagian pertanyaan yang dianggap sensitif agar aman." },
      { id: "e", text: "Mengajak rekan lain menolak mengisi asesmen tersebut karena dianggap mencampuri urusan pribadi." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Menunjukkan integritas pribadi sekaligus mendorong budaya partisipatif positif di lingkungan kerja demi keberhasilan program pembinaan kebangsaan instansi. Poin 4 (C): Jujur secara individu tetapi melewatkan peran mengingatkan rekan. Poin 3 (D): Tidak tuntas dan menghindari evaluasi. Poin 2 (A): Memanipulasi data asesmen. Poin 1 (E): Menghambat program resmi pembinaan ASN.",
  },
  {
    id: "cpns26_tkp_rad_61",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Sikap Terhadap Ujaran Kebencian di Grup Alumni",
    question:
      "Di grup pesan alumni sekolah kedinasan tempat banyak ASN aktif bergabung, seorang senior mengirim artikel yang membenarkan aksi kekerasan main hakim sendiri terhadap kelompok berbeda keyakinan. Tindakan paling konstruktif yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Ikut memberikan komentar setuju demi menghormati posisi senior tersebut." },
      { id: "b", text: "Keluar diam-diam dari grup alumni tanpa memberikan tanggapan apa pun." },
      { id: "c", text: "Membalas dengan hinaan pribadi terhadap senior tersebut agar ia malu di depan alumni lain." },
      { id: "d", text: "Menghubungi admin grup secara pribadi agar unggahan dihapus tanpa ikut meluruskan di grup." },
      { id: "e", text: "Menyampaikan tanggapan santun namun tegas berbasis supremasi hukum dan Pancasila bahwa kekerasan main hakim sendiri tidak dapat dibenarkan, serta mendorong admin grup menegakkan aturan anti-kebencian." },
    ],
    correct: "e",
    scores: { a: 1, b: 3, c: 2, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menegakkan prinsip negara hukum (rechstaat) dan anti-kekerasan secara bermartabat di ruang komunitas ASN sekaligus mendorong tata kelola grup yang sehat. Poin 4 (D): Koordinasi admin baik tetapi ruang diskusi masih sempat membentuk pembenaran diam-diam. Poin 3 (B): Pasif menghindar. Poin 2 (C): Serangan pribadi tidak edukatif. Poin 1 (A): Membenarkan tindakan kekerasan intoleran.",
  },
  {
    id: "cpns26_tkp_rad_62",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penugasan di Daerah 3T dengan Adat Berbeda",
    question:
      "Anda baru saja ditempatkan sebagai CPNS di wilayah tertinggal, terdepan, dan terluar (3T) yang mayoritas penduduknya memiliki agama dan adat istiadat berbeda dari latar belakang Anda. Strategi adaptasi kebangsaan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengajukan pindah tugas secepat mungkin karena merasa tidak cocok dengan budaya warga setempat." },
      { id: "b", text: "Mempelajari adat dan kearifan lokal dengan tulus, bersilaturahmi dengan tokoh masyarakat lintas unsur, serta memadukan komunikasi pelayanan publik yang menghormati budaya lokal dalam bingkai NKRI." },
      { id: "c", text: "Tetap bertugas sesuai jam kantor lalu langsung pulang ke mess tanpa bergaul dengan warga." },
      { id: "d", text: "Meminta warga menyesuaikan seluruh kebiasaan lokal mereka dengan standar budaya dari kota asal Anda." },
      { id: "e", text: "Hanya bergaul dan melayani dengan ramah warga yang berasal dari daerah asal Anda." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Wujud nyata ASN perekat bangsa yang adaptif, menghormati kearifan lokal Nusantara, dan merangkul seluruh warga tanpa sekat demi efektivitas pelayanan publik. Poin 4 (C): Menjalankan tugas formal tetapi minim kepekaan sosial budaya. Poin 3 (D): Sikap etnosentris yang memicu jarak dengan masyarakat. Poin 2 (A): Menghindari amanah pengabdian. Poin 1 (E): Eksklusif dan diskriminatif.",
  },
  {
    id: "cpns26_tkp_rad_63",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Keamanan Informasi & Penyalahgunaan Wi-Fi Kantor",
    question:
      "Sebagai admin jaringan kantor, Anda mendeteksi dari log sistem bahwa sebuah perangkat milik salah satu pegawai berulang kali mengakses dan mengunduh materi propaganda jaringan ekstremisme memakai jaringan internet instansi. Tindakan paling profesional yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Mengumumkan nama pegawai tersebut di grup besar kantor agar ia ketakutan." },
      { id: "b", text: "Mengabaikan log tersebut karena merasa kebebasan berselancar di internet adalah urusan pribadi." },
      { id: "c", text: "Mendokumentasikan bukti log secara objektif dan rahasia, memperketat filter situs berbahaya sesuai kebijakan keamanan TI, lalu menyerahkan laporan resmi kepada pimpinan dan tim keamanan/kepegawaian berwenang." },
      { id: "d", text: "Langsung memblokir akses situs tersebut tanpa melaporkan temuan polanya kepada pimpinan." },
      { id: "e", text: "Ikut mengunduh materi tersebut untuk sekadar dibaca bersama rekan tim TI." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menjalankan tanggung jawab keamanan jaringan secara profesional, menjaga kerahasiaan data personel agar tidak menjadi fitnah publik, sekaligus menempuh pelaporan resmi berjenjang untuk pembinaan/penanganan dini. Poin 4 (D): Menutup celah teknis tetapi melewatkan eskalasi pembinaan pegawai. Poin 3 (E): Tidak tepat menyebarkan/mengakses konten terlarang tanpa mandat. Poin 2 (A): Mempermalukan di ruang publik melanggar prosedur. Poin 1 (B): Abai terhadap risiko keamanan lembaga.",
  },
  {
    id: "cpns26_tkp_rad_64",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pemberdayaan Eks Napiter dalam Program Sosial",
    question:
      "Dinas sosial tempat Anda bekerja mendapat mandat menjalankan program reintegrasi dan pelatihan keterampilan kerja bagi mantan narapidana terorisme (eks napiter) yang telah berikrar setia kepada NKRI. Sebagian rekan merasa enggan terlibat karena takut dan berprasangka. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menolak terlibat dan meminta program tersebut diserahkan seluruhnya ke pihak kepolisian." },
      { id: "b", text: "Menyetujui ketakutan rekan dan menyarankan program dibuat sekadar formalitas di atas kertas." },
      { id: "c", text: "Mengikuti tugas secara terpaksa tanpa mau berkomunikasi langsung dengan peserta program." },
      { id: "d", text: "Mendukung program reintegrasi secara profesional sesuai protokol keamanan bersama BNPT/aparat terkait, memperlakukan peserta secara manusiawi tanpa stigma, dan membantu meyakinkan rekan tentang pentingnya deradikalisasi berkelanjutan." },
      { id: "e", text: "Tetap membantu program tersebut secara pribadi tanpa berusaha menjelaskan manfaatnya kepada tim." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Mendukung keberhasilan deradikalisasi nasional secara profesional, terukur dengan protokol keamanan, dan berempati agar eks napiter dapat kembali berkontribusi positif bagi masyarakat dan tidak kembali ke jaringan lama. Poin 4 (E): Berkomitmen pribadi namun belum membangun dukungan tim. Poin 3 (C): Pelaksanaan setengah hati. Poin 2 (B) & Poin 1 (A): Menggagalkan misi kemanusiaan dan keamanan negara.",
  },
  {
    id: "cpns26_tkp_rad_65",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pemeliharaan Ruang Kerja Bersama yang Inklusif",
    question:
      "Seorang pegawai menempelkan poster besar bernada merendahkan praktik ibadah keyakinan lain di papan pengumuman umum ruang kerja bersama. Sebagai koordinator tata usaha ruangan, langkah paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menurunkan poster tersebut secara tertib, mengajak pegawai terkait berdialog pribadi mengenai aturan tata ruang publik kantor yang netral dan saling menghormati, serta mengingatkan ketentuan etika ASN." },
      { id: "b", text: "Membiarkan poster itu terpasang selama tidak ada pegawai lain yang melapor keberatan." },
      { id: "c", text: "Menempelkan poster balasan di sebelahnya agar terlihat seimbang." },
      { id: "d", text: "Menurunkan poster itu diam-diam saat kantor sepi tanpa berbicara dengan pemasangnya." },
      { id: "e", text: "Merobek poster tersebut di depan seluruh pegawai sambil memarahi pemasangnya." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Mengamankan ruang kerja agar tetap ramah bagi seluruh pegawai sekaligus memberikan pembinaan personal yang santun dan tegas tentang nilai kebinekaan. Poin 4 (D): Menertibkan ruangan tetapi tidak mencegah pengulangan perilaku. Poin 3 (E): Menertibkan tetapi memicu ketegangan terbuka. Poin 2 (C): Memperuncing polarisasi di kantor. Poin 1 (B): Membiarkan intoleransi terpampang di ruang dinas.",
  },
  {
    id: "cpns26_tkp_rad_66",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Vaksinasi/Program Kesehatan karena Hoaks",
    question:
      "Saat menyosialisasikan program imunisasi anak di sebuah kelurahan, sekelompok kecil warga menyebarkan selebaran bahwa program pemerintah tersebut merupakan konspirasi jahat sehingga menghasut warga lain menutup posyandu. Langkah terbaik Anda bersama tim kesehatan adalah:",
    options: [
      { id: "a", text: "Langsung membatalkan seluruh program imunisasi di kelurahan tersebut agar aman." },
      { id: "b", text: "Menggandeng tokoh agama, tokoh adat, dan tenaga medis tepercaya untuk berdialog terbuka dengan warga, menyajikan bukti ilmiah dan kehalalan/keamanan resmi secara ramah, serta berkoordinasi dengan aparat bila ada intimidasi." },
      { id: "c", text: "Berdebat sengit dengan penyebar selebaran di depan ibu-ibu posyandu." },
      { id: "d", text: "Meminta warga yang tidak menolak untuk datang diam-diam ke puskesmas tanpa sosialisasi lanjutan." },
      { id: "e", text: "Membiarkan selebaran itu menyebar karena setiap orang tua bebas memilih informasinya." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 3, d: 4, e: 1 },
    discussion:
      "Poin 5 (B): Pendekatan kolaboratif berbasis bukti ilmiah dan kredibilitas tokoh masyarakat sangat efektif mematahkan narasi konspirasi sekaligus melindungi hak kesehatan anak dan keamanan layanan. Poin 4 (D): Menjaga sebagian layanan tetapi gagal meluruskan disinformasi di masyarakat. Poin 3 (C): Debat emosional kurang efektif. Poin 2 (A): Menyerah pada intimidasi hoaks. Poin 1 (E): Membiarkan hasutan mengancam kesehatan publik.",
  },
  {
    id: "cpns26_tkp_rad_67",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Etika Bermedia Sosial Pribadi ASN",
    question:
      "Anda melihat seorang rekan kerja satu tim secara rutin menyukai dan membagikan ulang unggahan akun anonim yang menghina lambang negara dan memprovokasi kebencian antargolongan di profil media sosial pribadinya yang mencantumkan nama instansi Anda. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mengikuti akun anonim tersebut karena penasaran dengan isi unggahannya." },
      { id: "b", text: "Membuat akun palsu untuk membalas sindiran di kolom komentar rekan Anda." },
      { id: "c", text: "Mengabaikannya saja karena akun tersebut bukan akun dinas kantor." },
      { id: "d", text: "Menyimpan tangkapan layar dan langsung menyerahkannya ke inspektorat tanpa komunikasi awal." },
      { id: "e", text: "Mengingatkannya secara pribadi dan bersahabat mengenai regulasi etika bermedia sosial ASN serta dampak hukumnya bagi diri dan nama baik lembaga, lalu melapor berjenjang ke atasan bila tidak ada perbaikan." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Mengedepankan teguran persaudaraan dan edukasi etika digital ASN (SKB Penanganan Radikalisme ASN) secara pribadi terlebih dahulu, sambil tetap menjaga koridor pelaporan resmi jika berlanjut. Poin 4 (D): Patuh pelaporan namun melewatkan upaya koreksi dini antarsesama rekan. Poin 3 (C): Membiarkan pelanggaran etika yang mencatut nama instansi. Poin 2 (B) & Poin 1 (A): Tidak etis dan memperburuk masalah.",
  },
  {
    id: "cpns26_tkp_rad_68",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penanganan Konflik Antarpelajar di Sekolah Negeri",
    question:
      "Sebagai staf dinas pendidikan yang mendampingi pembinaan kesiswaan, Anda menerima laporan adanya kelompok siswa yang mulai memisahkan diri, mengintimidasi siswa berbeda keyakinan saat jam istirahat, dan membawa bacaan bermuatan kebencian ke sekolah. Rekomendasi tindakan paling komprehensif adalah:",
    options: [
      { id: "a", text: "Berkoordinasi dengan kepala sekolah, guru BK, orang tua, dan komite sekolah untuk melakukan pendampingan psikologis/dialogis bagi pelaku, menjamin perlindungan korban, dan memperkuat kegiatan ekstrakurikuler inklusif kebangsaan." },
      { id: "b", text: "Langsung mengeluarkan seluruh siswa tersebut dari sekolah tanpa konseling maupun pendampingan orang tua." },
      { id: "c", text: "Menganggapnya sekadar kenakalan remaja biasa yang tidak perlu ditindaklanjuti." },
      { id: "d", text: "Meminta korban pindah kelas agar tidak bertemu kelompok pelaku lagi." },
      { id: "e", text: "Menyita buku bacaan tersebut lalu memberi teguran tertulis singkat tanpa melibatkan orang tua." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 3, e: 4 },
    discussion:
      "Poin 5 (A): Pendekatan komprehensif dan berpihak pada masa depan anak: melindungi korban, membina pelaku bersama keluarga/BK agar tidak teradikalisasi lebih jauh, dan merawat ekosistem sekolah yang toleran. Poin 4 (E): Tindakan awal benar tetapi kurang melibatkan ekosistem keluarga dan pembinaan lanjutan. Poin 3 (D): Merugikan korban. Poin 2 (B): Mengeluarkan tanpa pendampingan berisiko mendorong anak makin rentan direkrut kelompok ekstrem. Poin 1 (C): Abai pada bibit intoleransi di sekolah.",
  },
  {
    id: "cpns26_tkp_rad_69",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Netralitas Fasilitas Gedung Pemerintah",
    question:
      "Sebuah komunitas mengajukan izin peminjaman aula kantor pemerintahan pada akhir pekan untuk seminar kepemudaan. Setelah Anda verifikasi susunan pembicara dan pamfletnya, agenda tersebut ternyata mengarah pada kampanye penggantian sistem negara demokrasi Pancasila. Keputusan paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Tetap mengizinkan peminjaman karena aula sedang kosong dan mereka membayar sewa resmi." },
      { id: "b", text: "Mengizinkan acara berlangsung dengan syarat spanduk hanya dipasang di dalam ruangan." },
      { id: "c", text: "Menolak permohonan peminjaman secara resmi dan tertulis berdasarkan ketentuan pemanfaatan aset negara yang wajib selaras dengan Pancasila dan UUD NRI 1945, serta melaporkan temuan tersebut kepada pimpinan." },
      { id: "d", text: "Membiarkan surat permohonan tidak dibalas hingga melewati tanggal acara." },
      { id: "e", text: "Menolak secara lisan dengan nada marah sambil mengusir utusan komunitas dari kantor." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menjaga agar fasilitas milik negara tidak pernah digunakan untuk agenda anti-konstitusi melalui penolakan formal yang jelas dasar hukumnya, tertib administrasi, dan dilaporkan ke pimpinan. Poin 4 (D): Mencegah acara namun tidak profesional dalam pelayanan administrasi. Poin 3 (E): Tegas prinsip tetapi emosional. Poin 2 (B) & Poin 1 (A): Memfasilitasi agenda anti-Pancasila di gedung pemerintah.",
  },
  {
    id: "cpns26_tkp_rad_70",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Verifikasi Penerima Beasiswa & Bantuan Riset",
    question:
      "Anda menjadi tim administrasi seleksi beasiswa pendidikan daerah. Di tahap wawancara, seorang kandidat berprestasi secara terang-terangan menyatakan tidak mengakui keabsahan Pancasila dan enggan kembali mengabdi bagi NKRI setelah lulus nanti. Penilaian objektif yang paling tepat adalah:",
    options: [
      { id: "a", text: "Tetap meloloskannya karena nilai indeks prestasinya paling tinggi di antara seluruh pelamar." },
      { id: "b", text: "Memberikan penilaian objektif sesuai rubrik seleksi bahwa syarat komitmen kebangsaan dan kesetiaan pada NKRI tidak terpenuhi, mendokumentasikan hasil wawancara secara akuntabel, dan merekomendasikan peserta lain yang berprestasi serta berkomitmen pada bangsa." },
      { id: "c", text: "Meminta kandidat tersebut berbohong sebentar di atas materai agar tetap bisa diloloskan." },
      { id: "d", text: "Menyebarkan rekaman wawancaranya ke media sosial agar mendapat sanksi publik." },
      { id: "e", text: "Mengabaikan bagian wawancara kebangsaan dan menilai murni dari berkas akademik saja." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 2, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Menjalankan fungsi seleksi beasiswa publik secara objektif, akuntabel, dan setia pada mandat anggaran negara yang mensyaratkan integritas akademik sekaligus komitmen kebangsaan. Poin 4 (E): Mencoba objektif pada nilai akademik tetapi melanggar syarat wajib beasiswa negara. Poin 3 (D): Menyebarkan data pribadi peserta melanggar etika seleksi. Poin 2 (C) & Poin 1 (A): Mengkhianati mandat seleksi dan integritas kebangsaan.",
  },
  {
    id: "cpns26_tkp_rad_71",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Merespons Stereotip Antarwilayah di Kantor",
    question:
      "Saat makan siang di kantin kantor, beberapa pegawai melontarkan candaan yang menstereotipkan pegawai asal provinsi tertentu sebagai pemalas dan tidak dapat dipercaya, sementara seorang CPNS baru dari provinsi tersebut duduk di meja sebelah dengan wajah tidak nyaman. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Ikut tertawa kecil supaya suasana makan siang tidak menjadi canggung." },
      { id: "b", text: "Langsung berdiri dan memarahi rekan-rekan tersebut dengan keras di depan seluruh pengunjung kantin." },
      { id: "c", text: "Diam saja lalu menenangkan CPNS baru tersebut secara terpisah setelah jam makan siang." },
      { id: "d", text: "Mengalihkan percakapan secara hangat dan tegas bahwa kinerja dinilai dari individu bukan asal daerah, menyapa dan melibatkan CPNS baru tersebut dalam obrolan positif, serta mengingatkan rekan secara pribadi." },
      { id: "e", text: "Meminta CPNS baru tersebut tidak terlalu sensitif karena hal itu sudah biasa di kantor." },
    ],
    correct: "d",
    scores: { a: 1, b: 3, c: 4, d: 5, e: 2 },
    discussion:
      "Poin 5 (D): Menghentikan mikro-agresi berbasis etnis/daerah secara elegan tanpa mempermalukan di depan umum, merangkul rekan baru yang terdampak, dan membina kesadaran inklusif rekan kerja. Poin 4 (C): Menunjukkan empati kepada korban namun tidak meluruskan perilaku stereotip. Poin 3 (B): Berani membela namun kurang taktis dalam komunikasi. Poin 2 (E) & Poin 1 (A): Menormalisasi diskriminasi kedaerahan.",
  },
  {
    id: "cpns26_tkp_rad_72",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Sinergi Pencegahan dalam Program Desa Binaan",
    question:
      "Anda ditugaskan menyusun rencana kerja desa binaan sadar hukum dan kebangsaan. Agar program benar-benar membumi dan memperkuat daya tangkal warga terhadap paham intoleran, pendekatan paling strategis yang Anda rancang adalah:",
    options: [
      { id: "a", text: "Menggandeng karang taruna, PKK, tokoh lintas agama, dan perangkat desa untuk merancang forum dialog rutin, festival kearifan lokal, serta pelatihan verifikasi informasi digital yang sesuai kebutuhan warga." },
      { id: "b", text: "Menyuruh perangkat desa menempelkan poster Pancasila di tiap rumah tanpa kegiatan bersama." },
      { id: "c", text: "Mengadakan satu kali ceramah formal pejabat kabupaten lalu segera menyusun laporan selesai." },
      { id: "d", text: "Membentuk tim pengawas rahasia untuk saling memata-matai tetangga di tingkat RT." },
      { id: "e", text: "Menyerahkan seluruh anggarannya ke desa tanpa pendampingan substansi apa pun." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 4, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Membangun ketahanan sosial dari bawah (bottom-up) lewat modal sosial desa, lintas generasi, lintas iman, dan literasi digital sehingga persatuan tumbuh organik. Poin 4 (C): Ada sosialisasi tetapi terlalu seremonial dan satu arah. Poin 3 (B): Sekadar simbolis. Poin 2 (D): Saling memata-matai justru merusak kepercayaan sosial warga. Poin 1 (E): Lepas tanggung jawab pembinaan.",
  },
  {
    id: "cpns26_tkp_rad_73",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Menjaga Kerukunan Saat Kegiatan Kerja Bakti",
    question:
      "Dalam kegiatan gotong royong membersihkan lingkungan kantor dan permukiman sekitar, sekelompok kecil pegawai menolak membantu membersihkan halaman fasilitas umum yang juga dipakai warga lintas keyakinan. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengikuti mereka membersihkan bagian lain saja agar tidak terjadi perdebatan." },
      { id: "b", text: "Membatalkan kegiatan gotong royong bersama masyarakat dan kembali ke kantor." },
      { id: "c", text: "Memberi teladan langsung dengan tetap membersihkan fasilitas umum bersama warga, mengajak mereka secara santun memahami bahwa kepedulian sosial tidak mengenal sekat golongan, dan melapor ke koordinator bila sikap eksklusif berulang." },
      { id: "d", text: "Mencatat nama pegawai tersebut untuk dilaporkan kepada atasan tanpa menegur di tempat." },
      { id: "e", text: "Menyetujui alasan mereka bahwa gotong royong cukup dilakukan bersama golongan sendiri." },
    ],
    correct: "c",
    scores: { a: 3, b: 2, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Kepemimpinan lewat keteladanan langsung, ajakan persuasif berbasis nilai kemanusiaan dan gotong royong Pancasila, disertai kontrol kelembagaan bila berulang. Poin 4 (D): Patuh pelaporan namun melewatkan kesempatan memberi teladan persuasif. Poin 3 (A): Membiarkan sikap eksklusif. Poin 2 (B) & Poin 1 (E): Merusak misi kerukunan sosial.",
  },
  {
    id: "cpns26_tkp_rad_74",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pelaporan Dugaan Paparan Jaringan Terlarang",
    question:
      "Seorang warga yang Anda layani dengan baik menceritakan secara rahasia bahwa kerabatnya yang bekerja di instansi pemerintah lain sedang dibujuk masuk grup daring tertutup yang mengajarkan aksi kekerasan atas nama ideologi tertentu. Langkah paling bertanggung jawab yang Anda sarankan dan lakukan adalah:",
    options: [
      { id: "a", text: "Menyarankan warga tersebut mendiamkannya saja supaya tidak merepotkan keluarga." },
      { id: "b", text: "Mendengarkan dengan tenang, mengapresiasi kepeduliannya, membantu mengarahkan pelaporan resmi yang aman melalui kanal pengaduan BNPT/aparat berwenang atau saluran pengaduan ASN, serta menjaga kerahasiaan identitas pelapor." },
      { id: "c", text: "Menceritakan informasi tersebut ke rekan-rekan di kantor Anda agar menjadi bahan diskusi." },
      { id: "d", text: "Menyarankan warga tersebut masuk juga ke grup tertutup itu untuk menyelidiki sendiri." },
      { id: "e", text: "Mengatakan bahwa hal itu bukan wewenang kantor Anda sehingga Anda tidak mau tahu." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 1, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Cepat tanggap pada indikasi ancaman kekerasan/radikalisme lewat jalur resmi yang aman, menjaga kerahasiaan pelapor agar tidak terancam, dan menghargai partisipasi warga menjaga keselamatan bersama. Poin 4 (E): Memahami batas wewenang namun abai membantu mengarahkan ke otoritas yang tepat. Poin 3 (D): Berbahaya bagi keselamatan warga. Poin 2 (A): Membiarkan potensi ancaman kekerasan. Poin 1 (C): Membocorkan informasi sensitif sebagai gosip.",
  },
  {
    id: "cpns26_tkp_rad_75",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Keteladanan Moderasi dalam Kepemimpinan Tim",
    question:
      "Anda dipercaya memimpin tim lintas instansi dengan latar belakang agama, suku, dan generasi yang sangat beragam untuk menyelesaikan proyek strategis nasional. Praktik kepemimpinan paling efektif untuk menumbuhkan ketahanan tim terhadap perpecahan dan paham eksklusif adalah:",
    options: [
      { id: "a", text: "Melarang pegawai membicarakan segala hal terkait budaya atau tradisi daerahnya di luar rapat." },
      { id: "b", text: "Mengelompokkan sub-tim berdasarkan kesamaan asal daerah supaya komunikasi lebih cepat." },
      { id: "c", text: "Fokus murni pada target angka dan menyerahkan urusan kecocokan budaya kepada masing-masing anggota." },
      { id: "d", text: "Meminta semua anggota menandatangani deklarasi anti-radikalisme di awal proyek tanpa interaksi lebih lanjut." },
      { id: "e", text: "Membangun norma kerja saling menghargai waktu ibadah dan latar budaya, membagi peran secara adil berbasis kompetensi, membuka ruang dialog terbuka, dan mencontohkan sikap inklusif dalam setiap keputusan." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Kepemimpinan inklusif berbasis merit, penghargaan keberagaman yang tulus, dan keteladanan nyata menciptakan tim yang kokoh terhadap sentimen eksklusif maupun perpecahan. Poin 4 (D): Simbol administratif awal baik namun perlu dihidupi dalam praktik harian. Poin 3 (C): Kurang proaktif membangun kohesi tim. Poin 2 (A): Menghapus ekspresi keberagaman yang sehat. Poin 1 (B): Segregasi berbasis daerah justru memupuk sektarianisme.",
  },
];
