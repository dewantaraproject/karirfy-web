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
    category: "Anti-Radikalisme - Konten Ekstremisme di Akun Resmi Instansi",
    question:
      "Sebagai anggota tim kehumasan instansi, Anda mendapati akun media sosial resmi dinas tiba-tiba menayangkan ulang video pendek yang merendahkan Pancasila dan mengajak menolak hukum negara akibat ulah seorang operator baru yang mengunggah tanpa persetujuan kurasi. Langkah paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menonaktifkan akun resmi dinas secara menyeluruh, mencabut akses seluruh operator humas, serta menyusun evaluasi SOP publikasi dari awal tanpa klarifikasi." },
      { id: "b", text: "Membiarkan operator bersangkutan memperbaiki unggahannya sendiri sesuai kesadaran pribadi agar tidak memperpanjang persoalan di internal tim humas." },
      { id: "c", text: "Menunggu konfirmasi tertulis dari ketua tim humas terlebih dahulu sebelum menarik unggahan guna memastikan seluruh langkah tercatat sesuai alur kerja." },
      { id: "d", text: "Segera menarik unggahan tersebut beserta arsip buktinya untuk melapor ke pimpinan humas guna menerbitkan klarifikasi publik yang menenangkan." },
      { id: "e", text: "Langsung menurunkan video tersebut dari beranda akun resmi dinas lalu menegur operator baru secara pribadi agar tidak mengulangi kecerobohan itu." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menghentikan penyebaran konten anti-Pancasila di kanal resmi negara secara cepat, mengamankan bukti untuk pembinaan operator sesuai SKB ASN, dan menjaga kredibilitas lembaga. Poin 4 (E): Sigap menghapus konten menyimpang dan menegur operator, namun belum melaporkan temuan indikasi paparan ideologis ke pimpinan untuk pembinaan resmi. Poin 3 (C): Tertib alur birokrasi secara formal, tetapi menunda penghapusan konten anti-Pancasila yang terus dilihat publik di akun negara. Poin 2 (A): Penutupan total akun resmi tanpa klarifikasi memutus layanan informasi publik sekaligus menimbulkan spekulasi liar masyarakat. Poin 1 (B): Melepas kewajiban pengawasan kanal negara dan membiarkan unggahan anti-Pancasila ditangani tanpa akuntabilitas kelembagaan.",
  },
  {
    id: "cpns26_tkp_rad_42",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pengawasan Materi Kajian Internal Kantor",
    question:
      "Sebagai pengurus kegiatan kerohanian di instansi pemerintah, Anda diminta menyeleksi penceramah untuk kajian rutin bulanan pegawai. Seorang rekan menyodorkan nama penceramah populer yang rekam jejak ceramahnya di internet kerap merendahkan kelompok agama lain dan mempertanyakan keabsahan Pancasila. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menyampaikan keberatan tertulis mengenai rekam jejak penceramah itu kepada ketua pengurus supaya namanya dicoret dari daftar undangan." },
      { id: "b", text: "Menolak usulan secara santun dengan menjelaskan kriteria narasumber moderat ASN, lalu mengajukan alternatif penceramah kredibel ke pimpinan." },
      { id: "c", text: "Menyetujui usulan rekan berdasarkan pertimbangan popularitas pembicara sementara pengawasan substansi ceramah diserahkan kepada moderator acara." },
      { id: "d", text: "Menempatkan nama tersebut di daftar cadangan disertai ketentuan umum agar materi ceramah kelak tetap menjaga ketertiban pegawai." },
      { id: "e", text: "Menolak usulan tersebut secara terbuka di grup panitia sembari meminta pengurus membekukan sementara hak usul dari rekan tersebut." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 1, d: 3, e: 2 },
    discussion:
      "Poin 5 (B): Menegakkan kurasi narasumber kerohanian ASN berbasis moderasi beragama dan Pancasila secara bermartabat sekaligus menawarkan pengganti yang kredibel. Poin 4 (A): Berhasil mencegah penceramah intoleran tampil di instansi, tetapi belum memberi edukasi dialogis ke pengusul maupun alternatif pembicara. Poin 3 (D): Kompromi normatif yang masih membuka panggung resmi kantor bagi penceramah berpandangan anti-Pancasila. Poin 2 (E): Penolakan defensif di ruang terbuka yang mempermalukan rekan berisiko memicu gesekan antarpegawai. Poin 1 (C): Melepas tanggung jawab kurasi materi kerohanian ASN demi popularitas pembicara.",
  },
  {
    id: "cpns26_tkp_rad_43",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Kerja Sama Lintas Keyakinan",
    question:
      "Saat pelaksanaan orientasi lapangan CPNS di dinas daerah, seorang pegawai senior yang ditunjuk sebagai pendamping kerja menolak membimbing dan enggan menandatangani lembar evaluasi harian seorang peserta CPNS semata-mata karena berbeda keyakinan. Sebagai koordinator orientasi unit, langkah terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mempersilakan setiap peserta CPNS memilih sendiri pegawai senior yang berkenan membimbingnya agar pelaksanaan orientasi berjalan lancar." },
      { id: "b", text: "Menyampaikan kembali pedoman orientasi resmi secara santun, menjaga komunikasi tim tetap harmonis, serta meminta peserta CPNS menyesuaikan pola pendekatan sendiri." },
      { id: "c", text: "Segera memindahkan peserta CPNS berbeda keyakinan tersebut ke bidang lain supaya jadwal penandatanganan lembar evaluasi hariannya tidak terhambat." },
      { id: "d", text: "Langsung mencatat penolakan tersebut dalam berita acara orientasi lalu mengajukan laporan pembinaan disiplin ke bagian kepegawaian." },
      { id: "e", text: "Memanggil pendamping berdiskusi empat mata soal kode etik pembinaan ASN lintas iman sebelum melapor ke pimpinan bila berlanjut." },
    ],
    correct: "e",
    scores: { a: 1, b: 3, c: 2, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menegakkan prinsip non-diskriminasi pembinaan ASN secara dialogis dan bermartabat, melindungi hak bimbingan peserta CPNS, serta menyiapkan eskalasi PP 94/2021. Poin 4 (D): Patuh pada mekanisme penegakan disiplin, namun melewati ruang dialog pembinaan persuasif awal sebagai koordinator orientasi. Poin 3 (B): Sopan secara formal tetapi pasif membiarkan peserta baru menghadapi perlakuan diskriminatif tanpa koreksi kepada pendamping. Poin 2 (C): Memindahkan peserta yang tidak bersalah secara sepihak justru membenarkan dan melanggengkan sikap eksklusif pegawai senior. Poin 1 (A): Menghindar dari peran kepemimpinan koordinator dengan membuka ruang segregasi berbasis keyakinan di tempat kerja.",
  },
  {
    id: "cpns26_tkp_rad_44",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Isu Penggalangan Dana Organisasi Terlarang",
    question:
      "Sebagai panitia bazar UMKM dan layanan terpadu kecamatan, Anda menerima permohonan pendirian stan penggalangan dana sosial dari sebuah perkumpulan yang menawarkan kontribusi biaya acara besar, namun hasil verifikasi Kesbangpol menunjukkan perkumpulan tersebut terafiliasi jaringan organisasi terlarang. Keputusan paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menolak permohonan stan tersebut secara tertulis berdasar hasil verifikasi Kesbangpol sebelum melaporkannya ke pimpinan kecamatan untuk kewaspadaan wilayah." },
      { id: "b", text: "Meloloskan seluruh pendaftar stan sesuai urutan berkas masuk sembari menyerahkan pengawasan legalitas aktivitas stan kepada aparat keamanan lapangan." },
      { id: "c", text: "Menyetujui pendirian stan tersebut dengan syarat ketat tidak memasang atribut perkumpulan supaya bantuan biaya acara bazar tetap dapat dimanfaatkan." },
      { id: "d", text: "Menolak tawaran sponsor secara santun, mengarahkan kepedulian sosial ke lembaga resmi berizin, serta menyampaikan catatan evaluasi panitia internal." },
      { id: "e", text: "Menahan persetujuan permohonan stan tersebut sampai rapat akhir panitia dengan alasan keterbatasan kapasitas lahan lokasi bazar." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Menutup tegas peluang propaganda dan penggalangan dana jaringan terlarang di ruang acara pemerintah berdasarkan verifikasi resmi serta mengaktifkan deteksi dini wilayah. Poin 4 (D): Tegas menolak keterlibatan perkumpulan terlarang di bazar, namun kurang langkah pelaporan formal kepada pimpinan kecamatan dan aparat terkait. Poin 3 (E): Menghindari penolakan tegas berbasis prinsip hukum sehingga tidak ada dokumentasi kewaspadaan atas jaringan terlarang. Poin 2 (C): Kompromi pragmatis demi anggaran acara justru memfasilitasi ruang gerak dan pengumpulan dana kelompok terlarang di acara negara. Poin 1 (B): Melepas tanggung jawab verifikasi panitia pemerintah dengan melimpahkan risiko infiltrasi organisasi terlarang kepada pihak lain.",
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
    category: "Anti-Radikalisme - Seleksi Buku & Materi Perpustakaan Daerah",
    question:
      "Saat mendata buku hibah dari pihak swasta untuk perpustakaan umum daerah, Anda menemukan beberapa judul buku anak yang memuat ilustrasi dan narasi merendahkan suku tertentu serta membenarkan kekerasan terhadap kelompok berbeda pandangan. Tindakan paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menyisihkan judul bermasalah tersebut dari daftar pajangan rak anak lalu menyimpannya rapat di gudang arsip tertutup perpustakaan daerah." },
      { id: "b", text: "Mengarantina buku intoleran sesuai pedoman kurasi untuk dilaporkan melalui berita acara ke pimpinan sebelum menghubungi donatur." },
      { id: "c", text: "Memindahkan buku hibah tersebut ke ruang koleksi peneliti secara sistematis, melengkapi catatan kurasi resmi, serta menerapkan pengawasan ketat petugas." },
      { id: "d", text: "Mengembalikan seluruh paket buku hibah termasuk judul layak baca kepada pihak donatur secara sepihak agar perpustakaan terhindar dari polemik." },
      { id: "e", text: "Menempatkan buku tersebut ke rak katalog umum tanpa penanda khusus karena seluruh barang hibah tercatat sebagai aset resmi perpustakaan." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Melindungi literasi anak dari narasi kebencian dan kekerasan melalui karantina sesuai SOP kurasi, laporan berita acara akuntabel, dan klarifikasi ke donatur. Poin 4 (A): Berhasil mencegah buku terbaca anak-anak, tetapi belum membuat laporan resmi kepada pimpinan maupun memberi umpan balik ke donatur. Poin 3 (C): Terdengar tertib prosedural, namun tetap menyimpan narasi pembenaran kekerasan sebagai koleksi layanan publik tanpa evaluasi kelayakan. Poin 2 (D): Penolakan total secara reaktif mengorbankan banyak judul bacaan bermanfaat tanpa proses kurasi yang proporsional. Poin 1 (E): Melepas tanggung jawab kurasi literasi publik dengan berlindung di balik pencatatan administratif aset.",
  },
  {
    id: "cpns26_tkp_rad_47",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Perubahan Perilaku Eksklusif Rekan Kerja",
    question:
      "Sebagai atasan langsung di sebuah bidang, Anda mendapati seorang staf yang sebelumnya aktif mulai berulang kali mangkir dari upacara hari nasional, menolak menghadiri rapat lintas unit, dan enggan menandatangani pakta integritas kesetiaan ASN setelah mengikuti kelompok diskusi eksklusif di luar kantor. Langkah terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengusulkan mutasi staf tersebut ke ruang arsip tertutup di bagian belakang agar sikap eksklusifnya tidak memengaruhi pegawai lain." },
      { id: "b", text: "Tetap memantau penyelesaian target kerjanya lewat surat tugas tertulis guna menjaga batas formal hubungan antara atasan dengan staf." },
      { id: "c", text: "Memandang perubahan pergaulan staf tersebut sebagai urusan luar jam kerja sehingga pembinaannya diserahkan kepada komunitas di lingkungan rumahnya." },
      { id: "d", text: "Menyusun catatan kronologis ketidakhadiran secara objektif, mendokumentasikan bukti penolakan pakta, lalu berkoordinasi resmi ke bagian kepegawaian." },
      { id: "e", text: "Mengajak staf tersebut berdiskusi tertutup penuh empati untuk memahami alasannya sembari mengoordinasikan pembinaan berjenjang bersama kepegawaian." },
    ],
    correct: "e",
    scores: { a: 2, b: 3, c: 1, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menggabungkan kepemimpinan yang humanis agar staf tidak makin menjauh dari lingkungan kerja dengan pembinaan prosedural bersama bagian kepegawaian sesuai SKB ASN. Poin 4 (D): Pelaporan objektif dan prosedural sudah tepat, namun sebagai atasan langsung belum membuka ruang dialog pembinaan personal awal. Poin 3 (B): Sikap pasif administratif membiarkan jarak sosial serta potensi paparan ideologi eksklusif staf semakin mendalam. Poin 2 (A): Mengisolasi pegawai ke unit tertutup secara defensif justru mempercepat eksklusivisme dan menghambat pemulihan sosial. Poin 1 (C): Melepas kewajiban pengawasan melekat atasan langsung terhadap indikasi pelanggaran kesetiaan ASN.",
  },
  {
    id: "cpns26_tkp_rad_48",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Hoaks Kebijakan Pemerintah Bermuatan Konflik",
    question:
      "Beredar video potongan pendek yang dipelintir di grup warga RT Anda seolah-olah pemerintah pusat melarang tradisi adat daerah setempat, sehingga warga mulai merencanakan aksi penolakan besar-besaran. Sebagai ASN yang tinggal di lingkungan itu, tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Membagikan tautan siaran pers instansi terkait di grup RT sebagai rujukan bacaan warga supaya informasi yang beredar tetap berimbang." },
      { id: "b", text: "Menegur keras pengirim video di grup RT supaya segera menghapus pesannya karena berpotensi melanggar ketentuan informasi publik." },
      { id: "c", text: "Memverifikasi fakta kebijakan resmi, lalu membagikan penjelasan utuh secara santun di grup RT bersama koordinasi ketua lingkungan." },
      { id: "d", text: "Memilih tetap memantau obrolan grup dari jauh sementara pelurusan isu diserahkan kepada perangkat kelurahan pada hari kerja berikutnya." },
      { id: "e", text: "Mengingatkan warga secara singkat agar berhati-hati menerima potongan video daring tanpa melampirkan sumber penjelasan kebijakan yang benar." },
    ],
    correct: "c",
    scores: { a: 4, b: 2, c: 5, d: 1, e: 3 },
    discussion:
      "Poin 5 (C): Menjalankan peran ASN perekat bangsa di tengah masyarakat melalui verifikasi fakta, komunikasi publik yang utuh, serta kolaborasi bersama ketua RT. Poin 4 (A): Membagikan tautan resmi sudah membantu, tetapi kurang pendampingan dialog bersama tokoh lingkungan untuk meredam rencana aksi warga. Poin 3 (E): Normatif mengimbau kehati-hatian tanpa menghadirkan fakta resmi penyeimbang yang dibutuhkan warga. Poin 2 (B): Teguran bernada keras di grup permukiman rawan memicu sikap defensif dan memperkeruh emosi warga. Poin 1 (D): Menghindar dari keteladanan ASN sebagai perekat masyarakat ketika hoaks pemicu konflik mulai memanas.",
  },
  {
    id: "cpns26_tkp_rad_49",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Kebijakan Seragam & Atribut Simbol Kelompok",
    question:
      "Saat apel pagi dan pelayanan masyarakat, seorang pegawai bersikeras mengenakan pin dan atribut organisasi kemasyarakatan yang sudah resmi dibubarkan pemerintah pada seragam dinasnya dengan alasan kebebasan berekspresi. Tindakan paling tepat sebagai atasan langsung adalah:",
    options: [
      { id: "a", text: "Mengedarkan kembali surat edaran pakaian dinas resmi, mengingatkan standar profesional dan harmonis, serta meminta seluruh pegawai menaati SOP seragam." },
      { id: "b", text: "Menunggu tim penegak disiplin pusat menertibkan kelengkapan seragam pegawai pada jadwal inspeksi berkala triwulanan instansi." },
      { id: "c", text: "Menyampaikan laporan tertulis kepada bagian kepegawaian supaya segera diterbitkan surat teguran disiplin atas pelanggaran tata seragam dinas." },
      { id: "d", text: "Memanggil pegawai itu ke ruang tertutup untuk menegaskan larangan atribut organisasi terlarang pada seragam dinas guna memastikan pin segera dilepas." },
      { id: "e", text: "Menegur pegawai tersebut secara terbuka di tengah barisan apel pagi sambil memerintahkannya melepas pin di hadapan seluruh peserta apel." },
    ],
    correct: "d",
    scores: { a: 3, b: 1, c: 4, d: 5, e: 2 },
    discussion:
      "Poin 5 (D): Tegas menghentikan pelanggaran atribut organisasi terlarang secara tertutup bermartabat sekaligus mendokumentasikan pembinaan sesuai PP 94/2021. Poin 4 (C): Eskalasi resmi ke kepegawaian sudah sesuai prosedur, tetapi membiarkan atribut organisasi terlarang tetap dikenakan saat melayani warga. Poin 3 (A): Normatif dan umum bagi seluruh unit, namun pasif karena tidak menghentikan pelanggaran spesifik pegawai bersangkutan. Poin 2 (E): Teguran terbuka di barisan apel berisiko memicu kericuhan emosional dan menurunkan ketertiban suasana instansi. Poin 1 (B): Melepas fungsi pengawasan langsung atasan terhadap penggunaan simbol organisasi terlarang di ruang pelayanan.",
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
    category: "Anti-Radikalisme - Literasi Kebangsaan untuk Siswa Magang",
    question:
      "Anda membimbing beberapa mahasiswa magang di instansi pemerintah. Salah satu mahasiswa secara santai membagikan meme di grup magang yang menertawakan simbol burung Garuda dan menyebut upacara kemerdekaan sebagai ritual usang. Tindakan terbaik Anda sebagai pembimbing adalah:",
    options: [
      { id: "a", text: "Menerbitkan surat pemberhentian magang sepihak pada hari yang sama tanpa sesi klarifikasi agar tidak memengaruhi mahasiswa lainnya." },
      { id: "b", text: "Mengirimkan surat pemberitahuan resmi kepada dosen pembimbing kampus, melampirkan bukti tangkapan layar secara objektif, serta meminta tindak lanjut pembinaan." },
      { id: "c", text: "Mengajak mahasiswa itu berdiskusi tenang tentang penghormatan lambang negara sesuai UU 24/2009 agar ia segera menghapus unggahan meme tersebut." },
      { id: "d", text: "Memandang candaan meme itu sebagai ekspresi khas generasi muda sehingga penegurannya cukup diserahkan kepada sesama peserta magang." },
      { id: "e", text: "Mengunggah kembali dokumen tata tertib umum peserta magang di grup pesan tanpa mengulas unggahan meme burung Garuda tersebut." },
    ],
    correct: "c",
    scores: { a: 2, b: 4, c: 5, d: 1, e: 3 },
    discussion:
      "Poin 5 (C): Mengedukasi mahasiswa magang secara persuasif dan bermartabat mengenai kehormatan lambang negara serta etika instansi publik disertai tindakan korektif nyata. Poin 4 (B): Koordinasi formal dengan kampus sudah tertib, namun melewatkan peran pembinaan langsung seorang mentor lapangan terhadap peserta magang. Poin 3 (E): Normatif meneruskan berkas peraturan umum tanpa menyelesaikan unggahan yang merendahkan lambang negara. Poin 2 (A): Sanksi penghentian mendadak tanpa dialog menghilangkan kesempatan edukasi wawasan kebangsaan bagi generasi muda. Poin 1 (D): Menghindar dari tanggung jawab pembimbing instansi terhadap pelecehan simbol resmi negara.",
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
    category: "Anti-Radikalisme - Penolakan Bekerja di Bawah Pimpinan Perempuan",
    question:
      "Ketika unit kerja Anda dipimpin oleh kepala bidang perempuan baru yang berprestasi, seorang rekan pria mengajak Anda memboikot instruksi pimpinan tersebut dengan dalih keyakinan kelompoknya melarang tunduk pada pemimpin perempuan. Sikap tegas Anda adalah:",
    options: [
      { id: "a", text: "Mengusulkan alur koordinasi teknis harian melalui perantara koordinator pria sementara waktu supaya dinamika unit tetap kondusif." },
      { id: "b", text: "Memilih tidak ikut serta dalam rencana boikot sambil menunggu mekanisme penilaian kinerja tahunan mengevaluasi kepatuhan rekan tersebut." },
      { id: "c", text: "Menyatakan bahwa Anda tetap menjalankan arahan kedinasan sesuai struktur organisasi tanpa menanggapi pandangan diskriminatif rekan." },
      { id: "d", text: "Menolak ajakan boikot dengan menjelaskan prinsip sistem merit dan kesetaraan ASN, lalu melapor ke atasan bila muncul sabotase kerja." },
      { id: "e", text: "Menyampaikan laporan singkat tertulis ke bagian kepegawaian mengenai ajakan penolakan instruksi pimpinan oleh rekan tersebut." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menegakkan sistem merit, kesetaraan gender dalam jabatan publik, dan etika kolaborasi ASN sekaligus menjaga jalur pelaporan bila terjadi pembangkangan tugas. Poin 4 (E): Pelaporan prosedural ke kepegawaian sudah tepat, namun melewatkan upaya pelurusan prinsip kesetaraan secara langsung kepada rekan. Poin 3 (C): Patuh secara personal, tetapi pasif terhadap hasutan diskriminatif yang berpotensi mengganggu soliditas kinerja unit. Poin 2 (A): Kompromi defensif yang secara tidak langsung membenarkan penolakan kepemimpinan berbasis gender. Poin 1 (B): Menghindar dari kewaspadaan aktif terhadap potensi pembangkangan instruksi kedinasan.",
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
    category: "Anti-Radikalisme - Sikap Saat Menerima Buku Propaganda di Meja Kerja",
    question:
      "Saat tiba pagi hari di ruang kerja bidang, Anda menemukan kiriman buklet propaganda tanpa nama pengirim yang menghasut kebencian terhadap negara dan demokrasi diletakkan di atas meja kerja Anda serta beberapa meja rekan sekantor. Tindakan paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Meminta petugas kebersihan mengecek kerapian meja setiap pagi karena penataan barang tanpa pemilik di ruangan termasuk tugas harian mereka." },
      { id: "b", text: "Memasang pemberitahuan di pintu ruangan bahwa kiriman paket tanpa identitas pengirim tidak boleh diletakkan di meja kerja pegawai." },
      { id: "c", text: "Menutup akses ruang kerja bidang sementara, memeriksa tas seluruh tamu dan staf secara ketat, serta menyusun evaluasi SOP pengawasan sendiri." },
      { id: "d", text: "Segera menarik seluruh buklet propaganda itu dari meja para pegawai lalu menyimpannya di laci arsip bidang supaya rekan lain tidak membacanya." },
      { id: "e", text: "Segera menghimpun buklet tersebut untuk diserahkan ke bagian keamanan kantor guna menelusuri rekaman pengawas bersama pimpinan bidang." },
    ],
    correct: "e",
    scores: { a: 1, b: 3, c: 2, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Sigap mengamankan materi propaganda dari lingkungan kerja tanpa menimbulkan kegaduhan, mengaktifkan penelusuran sumber oleh keamanan, dan melapor ke pimpinan. Poin 4 (D): Cepat mencegah paparan pada rekan kerja, namun belum melibatkan keamanan kantor maupun pimpinan untuk menelusuri pelaku penyebaran. Poin 3 (B): Normatif memasang aturan ruangan tanpa mengamankan barang bukti buklet maupun menelusuri siapa yang masuk ke ruang kerja. Poin 2 (C): Tindakan pemeriksaan sepihak tanpa koordinasi keamanan melampaui wewenang sekaligus mengganggu kenyamanan pelayanan kantor. Poin 1 (A): Melepas tanggung jawab kewaspadaan keamanan ideologis di ruang kerja instansi kepada petugas kebersihan.",
  },
  {
    id: "cpns26_tkp_rad_56",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penggunaan Bahasa Daerah & Persatuan Nasional",
    question:
      "Dalam rapat koordinasi lintas daerah yang dihadiri pegawai dari berbagai provinsi, beberapa rekan dari daerah tuan rumah terus berbicara memakai bahasa daerah setempat saat membahas keputusan penting sehingga peserta dari provinsi lain kebingungan dan merasa tersisih. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengingatkan secara hangat di forum agar pembahasan memakai Bahasa Indonesia sebagai bahasa pemersatu supaya semua peserta provinsi terlibat setara." },
      { id: "b", text: "Mengikuti alur pembicaraan tuan rumah sampai selesai sembari mengandalkan salinan surat keputusan tertulis yang dibagikan pascarapat." },
      { id: "c", text: "Menyela keras peserta tuan rumah sambil menegaskan bahwa pemakaian bahasa daerah dalam rapat kedinasan melanggar ketentuan tata tertib." },
      { id: "d", text: "Meminta notulis menyusun rangkuman setiap keputusan penting dalam Bahasa Indonesia pada akhir sesi supaya perwakilan provinsi lain memahami hasilnya." },
      { id: "e", text: "Mengusulkan pada waktu jeda agar paparan teknis berikutnya disertai catatan ringkas yang transparan, sistematis, dan ditampilkan di layar presentasi." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Mengamalkan fungsi Bahasa Indonesia sebagai bahasa negara dan pemersatu sesuai UU 24/2009 secara hangat agar seluruh daerah berpartisipasi adil. Poin 4 (D): Membantu pemahaman akhir lewat rangkuman notulen, namun peserta luar daerah tetap tersisih selama proses perumusan keputusan. Poin 3 (E): Usulan teknis yang rapi tetapi pasif karena tidak meluruskan etika komunikasi inklusif dalam forum lintas provinsi. Poin 2 (C): Teguran keras dan kaku berisiko menimbulkan ketersinggungan terhadap bahasa daerah yang semestinya tetap dihormati di luar forum keputusan. Poin 1 (B): Memilih pasif menunggu dokumen akhir tanpa memperjuangkan kesetaraan partisipasi seluruh peserta rapat nasional.",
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
    category: "Anti-Radikalisme - Menanggapi Kritik Pedas Warga Tanpa Stigma",
    question:
      "Seorang warga datang menyampaikan kritik keras terhadap lambatnya perbaikan jalan di daerahnya. Rekan kerja Anda berbisik bahwa warga tersebut pasti bagian dari kelompok radikal anti-pemerintah karena nadanya kritis. Respons paling bijak dan konstitusional Anda adalah:",
    options: [
      { id: "a", text: "Menerima berkas pengaduan warga dengan ramah sesuai alur loket lalu mencatat seluruh keluhannya ke dalam sistem tanpa menanggapi bisikan rekan." },
      { id: "b", text: "Menyimak keluhan warga dengan tenang guna menjelaskan progres perbaikan jalan sembari meluruskan bisikan rekan bahwa kritik publik bukan radikalisme." },
      { id: "c", text: "Menyarankan warga mengirimkan laporan melalui portal aduan daring pemerintah daerah supaya keluhannya tercatat berurutan di dinas teknis." },
      { id: "d", text: "Mengarahkan warga menuliskan kritiknya dalam surat tertutup lalu segera mengakhiri percakapan lisan di depan antrean loket pengaduan." },
      { id: "e", text: "Mempersilakan rekan melayani aduan warga secara profesional, menjaga koordinasi loket tetap harmonis, serta berpedoman pada pembagian tugas resmi hari itu." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Membedakan kritik demokratis atas infrastruktur dari ancaman radikalisme, melayani warga secara transparan, serta mengoreksi stigma rekan. Poin 4 (A): Tetap melayani aduan warga sesuai prosedur, tetapi minim penjelasan progres jalan dan belum meluruskan prasangka keliru rekan. Poin 3 (C): Formal mengalihkan warga ke kanal daring tanpa memberi kejelasan layanan maupun meluruskan stigma di loket. Poin 2 (D): Membatasi ruang penyampaian aspirasi lisan secara defensif dapat memperkuat rasa ketidakpercayaan warga terhadap aparatur. Poin 1 (E): Menghindar dari tanggung jawab pelayanan inklusif dengan menyerahkan warga kepada rekan yang sedang berprasangka.",
  },
  {
    id: "cpns26_tkp_rad_59",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Kewaspadaan Hoaks Bencana Bermuatan SARA",
    question:
      "Sesaat setelah gempa bumi melanda sebuah kabupaten, muncul pesan berantai yang menuduh kelompok pendatang tertentu sebagai penyebab kemurkaan alam sehingga warga mulai mengusir mereka dari tenda pengungsian. Sebagai relawan ASN posko darurat, tindakan prioritas Anda adalah:",
    options: [
      { id: "a", text: "Memindahkan sementara tenda kelompok pendatang ke area terpisah di ujung posko supaya potensi gesekan fisik antarwarga lekas mereda." },
      { id: "b", text: "Menempelkan imbauan ketertiban umum secara resmi, menyusun informasi edukatif dan harmonis, serta melarang penyebaran kabar bohong di papan posko." },
      { id: "c", text: "Memfokuskan tugas pribadi pada pencatatan distribusi logistik posko sementara urusan ketertiban tenda diserahkan kepada aparat keamanan setempat." },
      { id: "d", text: "Segera mengirimkan laporan kronologi ketegangan warga tersebut ke posko induk kabupaten supaya segera dikirim tim mediasi ke lokasi." },
      { id: "e", text: "Berkoordinasi cepat bersama komandan posko serta tokoh lokal untuk melindungi semua pengungsi demi meluruskan fakta ilmiah gempa." },
    ],
    correct: "e",
    scores: { a: 2, b: 3, c: 1, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menempatkan keselamatan kemanusiaan tanpa diskriminasi sebagai prioritas darurat melalui koordinasi lintas unsur dan edukasi fakta kebencanaan. Poin 4 (D): Pelaporan cepat ke posko induk sudah tepat, tetapi upaya perlindungan pengungsi dan pelurusan hoaks di tempat tidak boleh menunggu. Poin 3 (B): Langkah normatif memasang pengumuman terlalu pasif menghadapi ancaman pengusiran warga dari tenda pengungsian. Poin 2 (A): Memisahkan pengungsi berdasarkan asal daerah justru membenarkan tuntutan pengusiran berbasis stigma SARA. Poin 1 (C): Menghindar dari tanggung jawab kemanusiaan darurat dengan berlindung di balik pembagian tugas logistik.",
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
    category: "Anti-Radikalisme - Sikap Terhadap Ujaran Kebencian di Grup Alumni",
    question:
      "Di grup pesan alumni sekolah kedinasan tempat banyak ASN aktif bergabung, seorang senior mengirim artikel yang membenarkan aksi kekerasan main hakim sendiri terhadap kelompok berbeda keyakinan. Tindakan paling konstruktif yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Mengirimkan ringkasan pasal tentang ketertiban umum tanpa menyinggung artikel senior itu lalu memilih keluar dari percakapan grup alumni." },
      { id: "b", text: "Menjaga kesopanan terhadap senior dengan menyerahkan penilaian kepatutan isi artikel tersebut sepenuhnya pada kebijaksanaan admin grup." },
      { id: "c", text: "Menghubungi admin grup secara pribadi, menyampaikan catatan objektif secara santun, serta berkoordinasi agar tautan artikel ditarik demi suasana harmonis." },
      { id: "d", text: "Menulis bantahan tajam yang mempersoalkan kelayakan keteladanan senior tersebut secara terbuka di hadapan seluruh anggota grup alumni." },
      { id: "e", text: "Menulis tanggapan santun berlandaskan prinsip negara hukum bahwa aksi kekerasan tidak dapat dibenarkan sebelum mendorong admin menertibkan tautan itu." },
    ],
    correct: "e",
    scores: { a: 3, b: 1, c: 4, d: 2, e: 5 },
    discussion:
      "Poin 5 (E): Menegakkan asas negara hukum dan anti-kekerasan secara santun namun tegas di ruang alumni ASN disertai permintaan penertiban konten kepada admin. Poin 4 (C): Koordinasi pribadi kepada pengelola grup sudah tertib, tetapi belum menghadirkan penegasan nilai anti-kekerasan bagi anggota grup yang telanjur membaca. Poin 3 (A): Formal meneruskan regulasi lalu menghindar secara pasif tanpa memastikan narasi pembenaran kekerasan ditertibkan. Poin 2 (D): Serangan personal terhadap senior di grup besar berisiko memicu polarisasi dan sikap defensif yang berkepanjangan. Poin 1 (B): Menghindar dari sikap tegas anti-kekerasan dengan berlindung di balik hierarki kesopanan senioritas.",
  },
  {
    id: "cpns26_tkp_rad_62",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penugasan di Daerah 3T dengan Adat Berbeda",
    question:
      "Anda baru saja ditempatkan sebagai CPNS di wilayah tertinggal, terdepan, dan terluar (3T) yang mayoritas penduduknya memiliki agama dan adat istiadat berbeda dari latar belakang Anda. Strategi adaptasi kebangsaan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Berkoordinasi dengan perangkat desa secara resmi, menyusun panduan komunikasi sistematis, serta meminta warga menyesuaikan alur layanan sesuai SOP pusat." },
      { id: "b", text: "Mengajukan permohonan peninjauan lokasi penempatan menjelang akhir masa percobaan dengan pertimbangan kecocokan adat istiadat daerah." },
      { id: "c", text: "Mempelajari kearifan lokal setempat dengan tulus sambil bersilaturahmi ke tokoh lintas unsur agar pelayanan masyarakat berjalan hangat dalam bingkai NKRI." },
      { id: "d", text: "Menjalankan tugas kedinasan secara disiplin pada jam kerja sembari menjaga batas pergaulan di luar kantor demi mempertahankan netralitas pegawai." },
      { id: "e", text: "Melimpahkan komunikasi sosial bersama masyarakat kepada pegawai lokal senior agar Anda fokus menyelesaikan pekerjaan administrasi dalam kantor." },
    ],
    correct: "c",
    scores: { a: 3, b: 2, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Mewujudkan jati diri ASN perekat bangsa yang adaptif, menghormati kearifan lokal Nusantara, dan merangkul seluruh warga di daerah 3T. Poin 4 (D): Disiplin kerja sudah baik, tetapi menjaga jarak sosial di luar kantor menghambat kedekatan pelayanan dan kohesi warga 3T. Poin 3 (A): Kaku secara birokratis karena menuntut warga menyesuaikan diri dengan prosedur pusat tanpa upaya adaptasi budaya petugas. Poin 2 (B): Defensif mengajukan perpindahan tugas berbasis perbedaan budaya bertentangan dengan kesiapan pengabdian CPNS di seluruh NKRI. Poin 1 (E): Menghindar dari interaksi lintas budaya dan peran ASN sebagai jembatan persatuan di wilayah 3T.",
  },
  {
    id: "cpns26_tkp_rad_63",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Keamanan Informasi & Penyalahgunaan Wi-Fi Kantor",
    question:
      "Sebagai admin jaringan kantor, Anda mendeteksi dari log sistem bahwa sebuah perangkat milik salah satu pegawai berulang kali mengakses dan mengunduh materi propaganda jaringan ekstremisme memakai jaringan internet instansi. Tindakan paling profesional yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Mendokumentasikan log akses tersebut secara rahasia sembari memperketat filter jaringan guna diserahkan ke pimpinan untuk pembinaan." },
      { id: "b", text: "Mengirimkan peringatan terbuka yang menyebut kode perangkat pelanggar secara transparan, mengajak evaluasi bersama, serta menegakkan SOP di grup umum instansi." },
      { id: "c", text: "Segera memperbarui daftar blokir situs propaganda pada sistem pengaman jaringan kantor supaya akses ke situs berbahaya berhenti seketika." },
      { id: "d", text: "Menyimpan catatan log tersebut secara rutin di server karena penelusuran perilaku pengguna dianggap berada di luar lingkup tim jaringan." },
      { id: "e", text: "Mengedarkan pengingat kebijakan penggunaan internet kantor kepada seluruh pegawai tanpa menindaklanjuti catatan log perangkat yang terdeteksi." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 4, d: 1, e: 3 },
    discussion:
      "Poin 5 (A): Menjalankan tata kelola keamanan TI secara profesional dengan menjaga kerahasiaan data personel, menutup celah akses, dan melapor berjenjang ke pimpinan. Poin 4 (C): Penanganan teknis firewall cepat dan efektif, namun melewatkan eskalasi resmi atas indikasi paparan ideologis pegawai. Poin 3 (E): Normatif menyebarkan imbauan umum tanpa mengamankan bukti log maupun menyampaikan laporan kewaspadaan dini. Poin 2 (B): Membuka identitas terduga pelanggar di grup umum melanggar asas kerahasiaan investigasi dini dan berpotensi memicu fitnah. Poin 1 (D): Bersikap pasif sektoral terhadap ancaman paparan propaganda ekstremisme pada infrastruktur TI pemerintah.",
  },
  {
    id: "cpns26_tkp_rad_64",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pemberdayaan Eks Napiter dalam Program Sosial",
    question:
      "Dinas sosial tempat Anda bekerja mendapat mandat menjalankan program reintegrasi dan pelatihan keterampilan kerja bagi mantan narapidana terorisme (eks napiter) yang telah berikrar setia kepada NKRI. Sebagian rekan merasa enggan terlibat karena takut dan berprasangka. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menangani bagian administrasi anggaran program sesuai surat tugas sambil membatasi kontak langsung dengan peserta di ruang pelatihan." },
      { id: "b", text: "Aktif mendampingi pelatihan keterampilan secara profesional, mematuhi SOP keamanan resmi, serta menjaga interaksi humanis tanpa membahas keraguan rekan di rapat." },
      { id: "c", text: "Mengusulkan pelaksanaan teknis pelatihan dilimpahkan seluruhnya ke lembaga mitra luar agar pegawai dinas cukup menerima laporan akhir kegiatan." },
      { id: "d", text: "Mendukung penuh pelatihan reintegrasi berpedoman protokol BNPT dengan melayani peserta tanpa stigma sembari meyakinkan rekan kerja agar terlibat aktif." },
      { id: "e", text: "Menyarankan pembatasan tatap muka dengan mengubah seluruh materi pelatihan keterampilan menjadi modul daring satu arah demi keamanan staf." },
    ],
    correct: "d",
    scores: { a: 3, b: 4, c: 1, d: 5, e: 2 },
    discussion:
      "Poin 5 (D): Menjalankan mandat deradikalisasi nasional secara profesional bersama protokol BNPT, memperlakukan peserta secara manusiawi, dan meredam prasangka rekan. Poin 4 (B): Berkomitmen baik secara personal dalam mendampingi peserta, tetapi belum membantu meluruskan kekhawatiran rekan satu tim. Poin 3 (A): Formal administratif dan cenderung berjarak dari substansi pemulihan sosial program reintegrasi. Poin 2 (E): Pembatasan sepihak secara kaku mengurangi efektivitas pendampingan reintegrasi sosial eks napiter. Poin 1 (C): Menghindar dari mandat dinas sosial dengan mengalihkan tanggung jawab pembinaan seluruhnya ke pihak luar.",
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
    category: "Anti-Radikalisme - Penolakan Vaksinasi/Program Kesehatan karena Hoaks",
    question:
      "Saat menyosialisasikan program imunisasi anak di sebuah kelurahan, sekelompok kecil warga menyebarkan selebaran bahwa program pemerintah tersebut merupakan konspirasi jahat sehingga menghasut warga lain menutup posyandu. Langkah terbaik Anda bersama tim kesehatan adalah:",
    options: [
      { id: "a", text: "Tetap membuka layanan imunisasi di puskesmas induk sembari mengabari warga yang bersedia hadir melalui bantuan kader kesehatan." },
      { id: "b", text: "Menunggu pengurus RT bersama tokoh lingkungan meredam penolakan warga sebelum tim kesehatan menjadwalkan ulang layanan posyandu." },
      { id: "c", text: "Membagikan brosur manfaat imunisasi dari kementerian ke rumah warga tanpa menjadwalkan pertemuan terbuka bersama tokoh masyarakat setempat." },
      { id: "d", text: "Menggandeng tokoh agama bersama tenaga medis berdialog resmi memakai bukti ilmiah, sembari menyiapkan pengamanan aparat." },
      { id: "e", text: "Menutup sementara kegiatan posyandu di kelurahan tersebut untuk mencegah potensi gesekan hingga suasana penolakan warga mereda." },
    ],
    correct: "d",
    scores: { a: 4, b: 1, c: 3, d: 5, e: 2 },
    discussion:
      "Poin 5 (D): Kolaborasi berbasis bukti medis dan kredibilitas tokoh lokal paling efektif mematahkan hoaks konspiratif, melindungi hak kesehatan anak, serta menjaga keamanan lapangan. Poin 4 (A): Menjaga layanan tetap tersedia bagi warga yang setuju, tetapi gagal meluruskan hoaks yang menghambat cakupan imunisasi kelurahan. Poin 3 (C): Komunikasi cetak satu arah kurang kuat meredam hasutan aktif yang menyebar di lingkungan kelurahan. Poin 2 (E): Penutupan posyandu secara sepihak mengorbankan hak kesehatan anak dan membiarkan hasutan hoaks menang. Poin 1 (B): Menghindar dari tanggung jawab komunikasi kesehatan publik dengan menyerahkannya sepenuhnya kepada pengurus RT.",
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
    category: "Anti-Radikalisme - Verifikasi Penerima Beasiswa & Bantuan Riset",
    question:
      "Anda menjadi tim administrasi seleksi beasiswa pendidikan daerah. Di tahap wawancara, seorang kandidat berprestasi secara terang-terangan menyatakan tidak mengakui keabsahan Pancasila dan enggan kembali mengabdi bagi NKRI setelah lulus nanti. Penilaian objektif yang paling tepat adalah:",
    options: [
      { id: "a", text: "Menuntaskan rekap nilai akademik secara objektif, menyusun catatan evaluasi wawancara sistematis, lalu melaporkan temuan resmi kepada ketua panitia." },
      { id: "b", text: "Menetapkan skor sesuai rubrik seleksi bahwa syarat komitmen pada Pancasila tidak terpenuhi agar kuota beasiswa diberikan ke kandidat berintegritas." },
      { id: "c", text: "Mencatat pernyataan kandidat pada lampiran terpisah sembari meminta panitia menunda penetapan hasil wawancara tahap akhir seleksi." },
      { id: "d", text: "Menyarankan kandidat merevisi pernyataan komitmennya di atas formulir tertulis supaya prestasinya tetap dapat dipertimbangkan dalam rapat pleno." },
      { id: "e", text: "Menetapkan kelulusan murni berdasarkan peringkat indeks prestasi tertinggi sedangkan pembinaan wawasan kebangsaan diserahkan pada kampus tujuan." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Menjalankan seleksi beasiswa dana publik secara objektif dan akuntabel sesuai mandat negara yang mensyaratkan prestasi akademik sekaligus komitmen NKRI. Poin 4 (A): Tertib pencatatan dan pelaporan kepada ketua panitia, namun belum menerapkan keputusan penilaian objektif langsung sesuai rubrik seleksi. Poin 3 (C): Pasif menunda keputusan atas syarat fundamental kesetiaan kebangsaan yang sudah jelas tidak terpenuhi. Poin 2 (D): Mengarahkan revisi formalitas di atas kertas semata mencederai kejujuran dan integritas proses seleksi beasiswa negara. Poin 1 (E): Melepas syarat komitmen NKRI dalam beasiswa anggaran daerah dan menyerahkannya kepada pihak eksternal.",
  },
  {
    id: "cpns26_tkp_rad_71",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Merespons Stereotip Antarwilayah di Kantor",
    question:
      "Saat makan siang di kantin kantor, beberapa pegawai melontarkan candaan yang menstereotipkan pegawai asal provinsi tertentu sebagai pemalas dan tidak dapat dipercaya, sementara seorang CPNS baru dari provinsi tersebut duduk di meja sebelah dengan wajah tidak nyaman. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menegur keras para rekan tersebut di tengah keramaian kantin supaya mereka segera menghentikan candaan bernuansa stereotip kedaerahan." },
      { id: "b", text: "Mengajak CPNS baru berpindah menuju meja sudut lain supaya ia tidak terus mendengar percakapan stereotip dari rekan di meja sebelah." },
      { id: "c", text: "Menikmati makan siang dengan tenang secara profesional, menjaga suasana istirahat tetap harmonis, serta memandang obrolan luar ruang kerja sebagai ranah pribadi." },
      { id: "d", text: "Menyapa serta menghibur CPNS baru tersebut secara pribadi selepas jam makan siang supaya semangat kerjanya di unit tetap terjaga baik." },
      { id: "e", text: "Mengalihkan obrolan hangat bahwa kinerja dinilai dari individu bukan daerah asal sambil menyapa CPNS baru sebelum mengingatkan rekan." },
    ],
    correct: "e",
    scores: { a: 2, b: 3, c: 1, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menghentikan candaan stereotip daerah secara hangat tanpa mempermalukan di depan umum, merangkul CPNS baru yang terdampak, dan membina rekan. Poin 4 (D): Menunjukkan empati yang baik kepada rekan terdampak, namun belum meluruskan budaya candaan stereotip antarwilayah. Poin 3 (B): Melindungi rekan secara pasif tanpa mengoreksi perilaku stereotip yang mencederai persatuan antardaerah. Poin 2 (A): Teguran bernada keras di ruang ramai berisiko memicu reaksi defensif dan menciptakan suasana canggung berkepanjangan. Poin 1 (C): Menghindar dari kepekaan merawat lingkungan kerja inklusif dengan dalih waktu istirahat di luar ruang kerja.",
  },
  {
    id: "cpns26_tkp_rad_72",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Sinergi Pencegahan dalam Program Desa Binaan",
    question:
      "Anda ditugaskan menyusun rencana kerja desa binaan sadar hukum dan kebangsaan. Agar program benar-benar membumi dan memperkuat daya tangkal warga terhadap paham intoleran, pendekatan paling strategis yang Anda rancang adalah:",
    options: [
      { id: "a", text: "Menjadwalkan sesi penyuluhan regulasi kebangsaan terstruktur bersama narasumber pemerintah daerah di balai desa setempat secara rutin." },
      { id: "b", text: "Mengajak karang taruna bersama tokoh lintas agama setempat merancang forum literasi digital yang memadukan kearifan lokal untuk ketahanan warga." },
      { id: "c", text: "Membentuk tim pemantau khusus yang mencatat aktivitas pertemuan warga secara tertutup untuk dilaporkan berkala ke kantor kecamatan." },
      { id: "d", text: "Menyalurkan alokasi dana program langsung kepada pemerintah desa agar perangkat setempat merancang sendiri format kegiatannya secara bebas." },
      { id: "e", text: "Menyediakan paket poster nilai Pancasila secara sistematis, menyusun panduan sadar hukum resmi, serta memasangnya merata di balai warga seluruh dusun." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 2, d: 1, e: 3 },
    discussion:
      "Poin 5 (B): Membangun ketahanan sosial partisipatif dari bawah dengan menggerakkan modal sosial desa lintas generasi dan lintas iman melalui kearifan lokal. Poin 4 (A): Penyuluhan regulasi terstruktur bermanfaat, namun pendekatan satu arah kurang menumbuhkan rasa kepemilikan aktif masyarakat desa. Poin 3 (E): Bersifat simbolis-normatif dan rapi secara sebaran, tetapi minim interaksi partisipatif yang membumi di tengah warga. Poin 2 (C): Pola pengawasan tertutup yang kaku justru memicu kecurigaan dan merusak kepercayaan sosial antarwarga desa. Poin 1 (D): Melepas tanggung jawab pendampingan substansi program desa binaan sadar hukum dan kebangsaan.",
  },
  {
    id: "cpns26_tkp_rad_73",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Menjaga Kerukunan Saat Kegiatan Kerja Bakti",
    question:
      "Dalam kegiatan gotong royong membersihkan lingkungan kantor dan permukiman sekitar, sekelompok kecil pegawai menolak membantu membersihkan halaman fasilitas umum yang juga dipakai warga lintas keyakinan. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Tetap membersihkan area fasilitas umum bersama warga sembari mempersilakan kelompok rekan tersebut menyelesaikan area halaman gedung kantor." },
      { id: "b", text: "Mengatur zona kerja bakti berdasarkan preferensi kelompok pegawai agar target kebersihan lingkungan sekitar kantor lekas tercapai." },
      { id: "c", text: "Memberi teladan membersihkan area bersama warga lintas iman, lalu mengajak rekan santun membaur sebelum melapor bila berulang." },
      { id: "d", text: "Mencatat keengganan kelompok pegawai tersebut secara cermat lalu melaporkannya kepada koordinator kegiatan seusai kerja bakti selesai." },
      { id: "e", text: "Mengusulkan penghentian kegiatan kerja bakti di luar pagar kantor supaya seluruh pegawai difokuskan membersihkan area dalam instansi saja." },
    ],
    correct: "c",
    scores: { a: 3, b: 1, c: 5, d: 4, e: 2 },
    discussion:
      "Poin 5 (C): Memimpin lewat keteladanan langsung, ajakan persuasif berbasis gotong royong Pancasila tanpa sekat golongan, disertai kontrol kelembagaan bila berulang. Poin 4 (D): Tertib pelaporan kepada koordinator kegiatan, namun melewatkan kesempatan memberi teladan langsung dan dialog persuasif di lapangan. Poin 3 (A): Teladan pribadi sudah baik tetapi pasif membiarkan sikap eksklusif rekan tanpa upaya ajakan pembauran. Poin 2 (E): Membatasi kerja bakti di dalam pagar secara defensif memutus ikatan sosial instansi dengan masyarakat sekitar. Poin 1 (B): Mengakomodasi segregasi berbasis keyakinan dengan dalih mempercepat penyelesaian kerja bakti.",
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
