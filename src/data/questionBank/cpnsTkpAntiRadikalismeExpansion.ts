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
      { id: "a", text: "Menyematkan imbauan tata krama berkomentar di kolom publik sambil tetap menampilkan seluruh tanggapan secara terbuka." },
      { id: "b", text: "Memoderasi komentar inkonstitusional sesuai SOP, menyimpan bukti akun, berkoordinasi humas, dan membalas edukatif." },
      { id: "c", text: "Menulis balasan tegas beruntun pada tiap akun provokatif tersebut agar pengikut melihat bantahan keras dari dinas." },
      { id: "d", text: "Menutup kolom komentar pada unggahan tersebut untuk sementara waktu sambil menyampaikan rekap insiden ke pimpinan humas." },
      { id: "e", text: "Mengandalkan sistem penyaringan kata otomatis milik platform media sosial agar pemantauan tetap berjalan tanpa campur tangan." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 2, d: 4, e: 1 },
    discussion:
      "Poin 5 (B): Menjalankan moderasi ruang digital resmi sesuai SOP, mendokumentasikan bukti terorganisasi untuk koordinasi keamanan informasi, dan menghadirkan edukasi publik yang menyejukkan. Poin 4 (D): Mencegah penyebaran provokasi dan melapor ke pimpinan, namun penutupan kolom komentar membatasi interaksi warga yang sah. Poin 3 (A): Normatif mengimbau etika tetapi membiarkan ajakan inkonstitusional tetap tampil di kanal resmi. Poin 2 (C): Berdebat keras secara beruntun justru menaikkan jangkauan akun provokator. Poin 1 (E): Bersikap pasif mengandalkan sistem pihak luar tanpa eskalasi internal.",
  },
  {
    id: "cpns26_tkp_rad_42",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pengawasan Materi Kajian Internal Kantor",
    question:
      "Sebagai pengurus kegiatan kerohanian di instansi pemerintah, Anda diminta menyeleksi penceramah untuk kajian rutin bulanan pegawai. Seorang rekan menyodorkan nama penceramah populer yang rekam jejak ceramahnya di internet kerap merendahkan kelompok agama lain dan mempertanyakan keabsahan Pancasila. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mengikuti usulan rekan atas pertimbangan daya tarik pembicara populer lalu menyerahkan pengawasan materi pada moderator." },
      { id: "b", text: "Menolak usulan tersebut secara terbuka di grup panitia sambil meminta pengurus membekukan sementara usulan dari rekan itu." },
      { id: "c", text: "Menyetujui pencalonan dalam daftar cadangan sambil menambahkan syarat umum agar tema ceramah tetap menjaga ketertiban." },
      { id: "d", text: "Menolak santun dengan menjelaskan kriteria narasumber moderat ASN, lalu mengusulkan alternatif kredibel ke pimpinan." },
      { id: "e", text: "Menyampaikan keberatan tertulis mengenai rekam jejak penceramah itu kepada ketua pengurus agar namanya dicoret dari daftar." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menerapkan kurasi narasumber kerohanian ASN secara tegas dan santun berbasis moderasi beragama serta Pancasila sekaligus menawarkan alternatif penceramah kredibel. Poin 4 (E): Mencegah narasumber intoleran lewat jalur pengurus, tetapi kurang edukasi dialogis ke pengusul dan belum memberi solusi pengganti. Poin 3 (C): Kompromi normatif yang masih membuka peluang panggung bagi narasi anti-Pancasila. Poin 2 (B): Penolakan defensif di ruang terbuka berisiko memicu gesekan antarpegawai. Poin 1 (A): Melepas tanggung jawab kurasi dengan mengikuti popularitas dan menyerahkan pengawasan pada moderator.",
  },
  {
    id: "cpns26_tkp_rad_43",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Kerja Sama Lintas Keyakinan",
    question:
      "Dalam proyek penyuluhan kesehatan desa, salah satu anggota tim Anda menolak ditugaskan satu kelompok dengan rekan kerja yang berbeda keyakinan dengan alasan ia hanya ingin bekerja sama dengan orang seagama. Sebagai ketua tim, langkah terbaik Anda adalah:",
    options: [
      { id: "a", text: "Berdialog empat mata menegaskan kewajiban kolaborasi inklusif ASN, memberi pembinaan, dan melapor bila tetap menolak." },
      { id: "b", text: "Memindahkan rekan berbeda keyakinan tersebut ke regu lain sementara waktu agar jadwal penyuluhan desa tetap berjalan." },
      { id: "c", text: "Mencatat penolakan tersebut dalam berita acara tim lalu langsung mengusulkan pembinaan disiplin ke bagian kepegawaian." },
      { id: "d", text: "Mengatur pembagian pos kerja terpisah bagi anggota tersebut selama kegiatan lapangan tanpa membahas keberatan pribadinya." },
      { id: "e", text: "Meminta masing-masing anggota memilih sendiri pasangan kerja lapangannya demi menghindari kendala koordinasi di lokasi." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (A): Menegakkan kode etik kolaborasi inklusif ASN melalui dialog pembinaan yang tegas dan manusiawi, disertai jalur eskalasi berjenjang sesuai PP 94/2021 bila penolakan berlanjut. Poin 4 (C): Patuh prosedur penegakan disiplin, namun melewati langkah dialog persuasif awal sebagai ketua tim. Poin 3 (D): Pengaturan formal yang pasif mengakomodasi sikap eksklusif tanpa pembinaan. Poin 2 (B): Memindahkan rekan yang tidak bersalah secara sepihak justru melegitimasi perlakuan diskriminatif. Poin 1 (E): Menghindar dari peran kepemimpinan dengan membuka peluang segregasi berbasis keyakinan.",
  },
  {
    id: "cpns26_tkp_rad_44",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Isu Penggalangan Dana Organisasi Terlarang",
    question:
      "Anda menerima pesan pribadi dari seseorang yang mengaku alumni kampus Anda, mengajak ikut patungan donasi kemanusiaan melalui rekening pribadi yang tidak berizin dan setelah Anda telusuri ternyata terafiliasi dengan jaringan organisasi terlarang. Sikap terbaik yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Memilih tidak merespons pesan tersebut sambil menunggu pengurus alumni menelusuri legalitas penggalangan dana." },
      { id: "b", text: "Memblokir pengirim serta mengusulkan grup alumni melarang seluruh kiriman penggalangan dana sosial tanpa kecuali." },
      { id: "c", text: "Menolak ajakan donasi dengan sopan lalu menutup percakapan agar Anda tidak terlibat dalam pengumpulan dana." },
      { id: "d", text: "Menolak tegas dan menyarankan pengirim menyalurkan donasi kemanusiaan lewat lembaga sosial resmi berizin." },
      { id: "e", text: "Menolak tegas, mengarahkan bantuan lewat lembaga resmi akuntabel, serta melaporkan jaringan terlarang ke kanal resmi." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Melindungi diri dan publik dari risiko pendanaan ekstremisme, mengarahkan kepedulian kemanusiaan ke lembaga resmi berizin, serta melaporkan temuan ke kanal otoritas/BNPT. Poin 4 (D): Penolakan dan edukasi jalur resmi sudah baik, namun belum melapor untuk mencegah alumni lain menjadi sasaran. Poin 3 (C): Aman secara personal tetapi pasif terhadap indikasi jaringan terlarang. Poin 2 (B): Memblokir dan melarang semua kegiatan sosial di grup secara defensif tidak menyasar akar risiko pendanaan ilegal. Poin 1 (A): Menghindar dari kewaspadaan ASN dengan menyerahkan verifikasi pada pihak luar.",
  },
  {
    id: "cpns26_tkp_rad_45",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Konflik Pendirian Rumah Ibadah di Wilayah Tugas",
    question:
      "Di wilayah kecamatan tempat Anda bertugas sebagai staf pemerintahan, muncul ketegangan warga terkait rencana renovasi rumah ibadah kelompok minoritas akibat provokasi selebaran tanpa penulis yang menyulut kecurigaan. Peran paling tepat Anda bersama pimpinan kecamatan adalah:",
    options: [
      { id: "a", text: "Meminta panitia renovasi menghentikan seluruh pekerjaan sementara secara sepihak hingga tensi di wilayah kembali reda." },
      { id: "b", text: "Mengedarkan salinan syarat administratif perizinan bangunan kepada kedua pihak agar warga merujuk ketentuan tertulis." },
      { id: "c", text: "Memfasilitasi dialog tokoh lintas unsur bersama FKUB dan aparat berbasis fakta izin, serta mengklarifikasi selebaran." },
      { id: "d", text: "Mengumpulkan bukti selebaran anonim dan verifikasi berkas izin lalu menyusun laporan tertulis lengkap ke pemerintah daerah." },
      { id: "e", text: "Mempercayakan penyelesaian ketegangan terlebih dahulu kepada pengurus lingkungan setempat sebelum kecamatan terlibat." },
    ],
    correct: "c",
    scores: { a: 2, b: 3, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Mengedepankan mediasi konstitusional melalui FKUB dan aparat wilayah berbasis kepastian hukum perizinan serta klarifikasi cepat atas selebaran provokatif. Poin 4 (D): Pengumpulan bukti dan pelaporan tertulis sudah tertib, tetapi kurang langkah mediasi cepat untuk meredam gesekan warga. Poin 3 (B): Formal administratif meneruskan aturan tertulis tanpa memfasilitasi dialog. Poin 2 (A): Menghentikan kegiatan secara sepihak tanpa dasar pelanggaran hukum mencederai keadilan. Poin 1 (E): Menghindar dari peran aktif pemerintahan kecamatan sebagai perekat sosial.",
  },
  {
    id: "cpns26_tkp_rad_46",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Seleksi Buku & Materi Perpustakaan Daerah",
    question:
      "Saat mendata buku hibah dari pihak swasta untuk perpustakaan umum daerah, Anda menemukan beberapa judul buku anak yang memuat ilustrasi dan narasi merendahkan suku tertentu serta membenarkan kekerasan terhadap kelompok berbeda pandangan. Tindakan paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menyalurkan buku tersebut ke rak katalog umum tanpa label khusus karena seluruh hibah dicatat sebagai aset perpustakaan." },
      { id: "b", text: "Mengembalikan seluruh paket buku hibah termasuk judul yang layak kepada donatur secara sepihak agar menghindari risiko." },
      { id: "c", text: "Mengarantina buku intoleran sesuai SOP kurasi, membuat berita acara ke kepala perpustakaan, lalu menghubungi donatur." },
      { id: "d", text: "Menyisihkan judul bermasalah tersebut dari daftar pajangan rak anak dan menyimpannya di ruang arsip tertutup instansi." },
      { id: "e", text: "Memindahkan buku tersebut dari ruang baca anak ke ruang koleksi referensi peneliti dengan catatan pengawasan petugas." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Melindungi ruang literasi publik dari muatan kebencian dan kekerasan melalui karantina sesuai pedoman kurasi, pelaporan berita acara akuntabel, dan komunikasi santun ke donatur. Poin 4 (D): Mencegah akses anak terhadap buku bermasalah, tetapi kurang dokumentasi resmi dan tindak lanjut ke pimpinan/donatur. Poin 3 (E): Memindahkan ke ruang referensi tetap membiarkan konten kebencian menjadi koleksi layanan publik. Poin 2 (B): Menolak seluruh paket hibah secara reaktif mengorbankan buku berkualitas lainnya. Poin 1 (A): Melepas tanggung jawab kurasi dengan dalih pencatatan aset.",
  },
  {
    id: "cpns26_tkp_rad_47",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Perubahan Perilaku Eksklusif Rekan Kerja",
    question:
      "Dalam enam bulan terakhir, seorang rekan satu bidang yang sebelumnya ramah mulai menarik diri dari seluruh kegiatan sosial kantor, menolak bersalaman atau berdiskusi dengan rekan lain di luar kelompok pengajian tertutupnya, dan kerap menyebut negara sebagai sistem yang salah. Respons terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menjaga komunikasi empatik personal, tetap melibatkannya di kerja tim, dan berkoordinasi rahasia ke pembina kepegawaian." },
      { id: "b", text: "Mengusulkan rotasi rekan tersebut ke bagian arsip non-pelayanan secara sepihak agar tidak memengaruhi dinamika tim kerja." },
      { id: "c", text: "Segera menyusun laporan kronologis perilaku dan pernyataannya untuk disampaikan langsung kepada bagian kepegawaian." },
      { id: "d", text: "Tetap berinteraksi sebatas penyampaian instruksi pekerjaan tertulis guna menjaga batas profesionalitas di lingkungan kantor." },
      { id: "e", text: "Memandang pilihan pergaulan sosialnya sebagai ranah pribadi sehingga pembinaannya diserahkan pada komunitas luar kantor." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (A): Menggabungkan deteksi dini yang empatik agar rekan tidak semakin terisolasi secara sosial dengan koordinasi rahasia dan prosedural bersama atasan/pembina kepegawaian. Poin 4 (C): Pelaporan prosedural ke bagian kepegawaian sudah tepat, namun belum disertai pendekatan manusiawi untuk menjaga inklusi kerja. Poin 3 (D): Formal dan pasif sehingga membiarkan jarak sosial dan paparan ideologi makin dalam. Poin 2 (B): Mengisolasi ke unit tertutup secara defensif justru mempercepat radikalisasi. Poin 1 (E): Menghindar dari kewaspadaan dini ASN dengan menyerahkannya pada ranah pribadi.",
  },
  {
    id: "cpns26_tkp_rad_48",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Hoaks Kebijakan Pemerintah Bermuatan Konflik",
    question:
      "Beredar video potongan pendek yang dipelintir di grup warga RT Anda seolah-olah pemerintah pusat melarang tradisi adat daerah setempat, sehingga warga mulai merencanakan aksi penolakan besar-besaran. Sebagai ASN yang tinggal di lingkungan itu, tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Memilih tetap memantau percakapan grup dari luar dan menyerahkan pelurusan berita kepada pengurus kelurahan saat jam kerja." },
      { id: "b", text: "Menegur tegas pengirim video di grup RT agar segera menghapus pesannya karena berpotensi melanggar aturan informasi publik." },
      { id: "c", text: "Mengingatkan warga secara singkat agar berhati-hati menerima informasi daring tanpa melampirkan sumber penjelasan kebijakan." },
      { id: "d", text: "Membagikan tautan rilis klarifikasi resmi instansi terkait di grup RT sebagai rujukan bacaan warga agar informasi seimbang." },
      { id: "e", text: "Memverifikasi fakta resmi, membagikan penjelasan kebijakan utuh secara santun, dan berkoordinasi dengan ketua RT setempat." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menjalankan peran ASN sebagai perekat bangsa di masyarakat lewat verifikasi fakta, komunikasi publik yang utuh dan santun, serta koordinasi dengan ketua RT/tokoh warga. Poin 4 (D): Membagikan tautan klarifikasi sudah baik, tetapi kurang pendekatan dialogis bersama tokoh lingkungan untuk meredam rencana aksi. Poin 3 (C): Normatif mengimbau kehati-hatian tanpa memberi fakta penyeimbang. Poin 2 (B): Nada menegur keras di grup warga dapat memicu sikap defensif dan memperkeruh suasana. Poin 1 (A): Menghindar dari peran perekat bangsa di lingkungan tempat tinggal.",
  },
  {
    id: "cpns26_tkp_rad_49",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Kebijakan Seragam & Atribut Simbol Kelompok",
    question:
      "Saat apel pagi dan pelayanan masyarakat, seorang pegawai bersikeras mengenakan pin dan atribut organisasi kemasyarakatan yang sudah resmi dibubarkan pemerintah pada seragam dinasnya dengan alasan kebebasan berekspresi. Tindakan paling tepat sebagai atasan langsung adalah:",
    options: [
      { id: "a", text: "Menunggu tim penegak disiplin pusat menertibkan pemakaian seragam pegawai pada jadwal pemeriksaan berkala instansi." },
      { id: "b", text: "Memanggil tertutup, menegaskan larangan atribut ormas terlarang di seragam dinas, meminta dilepas, dan mencatat pembinaan." },
      { id: "c", text: "Menegur pegawai itu secara terbuka di barisan apel pagi serta memerintahkan pelepasan atribut di hadapan peserta lain." },
      { id: "d", text: "Mengedarkan kembali surat edaran tata tertib pakaian dinas harian kepada seluruh pegawai unit seusai apel pagi berakhir." },
      { id: "e", text: "Menyampaikan laporan tertulis kepada bagian kepegawaian agar menerbitkan surat teguran resmi atas pelanggaran seragam." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 2, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Tegas menegakkan larangan atribut organisasi terlarang dan tata tertib seragam ASN secara tertutup bermartabat, langsung menghentikan pelanggaran, serta mendokumentasikan pembinaan sesuai PP 94/2021. Poin 4 (E): Eskalasi resmi ke kepegawaian benar, tetapi tidak segera menghentikan pemakaian atribut saat pelayanan berlangsung. Poin 3 (D): Terlalu umum dan pasif menghadapi pelanggaran spesifik. Poin 2 (C): Menegur terbuka di barisan apel berpotensi memicu ketegangan dan menurunkan marwah instansi. Poin 1 (A): Melepas peran pengawasan langsung atasan dengan menunda ke pemeriksaan berkala.",
  },
  {
    id: "cpns26_tkp_rad_50",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Diskusi Politik Identitas Saat Rapat Dinas",
    question:
      "Di tengah rapat penyusunan program pemberdayaan UMKM daerah, seorang peserta rapat tiba-tiba melontarkan usulan agar kuota bantuan diprioritaskan hanya bagi penduduk asli suku tertentu saja. Sikap paling tepat Anda dalam forum tersebut adalah:",
    options: [
      { id: "a", text: "Mengusulkan pertimbangan kuota lokal diserahkan pada hasil pemungutan suara peserta rapat agar pembahasan segera selesai." },
      { id: "b", text: "Menyela pembicaraan secara keras serta meminta pimpinan rapat menunda kehadiran peserta itu pada sesi pembahasan berikutnya." },
      { id: "c", text: "Mencatat usulan tersebut di lembar pribadi sambil menunggu tanggapan pimpinan rapat mengenai kesesuaiannya dengan aturan." },
      { id: "d", text: "Menanggapi tenang bahwa bantuan negara berpedoman pada asas keadilan dan kelayakan usaha, bukan suku, demi inklusivitas." },
      { id: "e", text: "Memasukkan catatan keberatan administratif dalam notulen rapat untuk diserahkan kepada pimpinan unit setelah sidang selesai." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menjaga kebijakan publik tetap konstitusional dan non-diskriminatif dengan argumen objektif berbasis kelayakan ekonomi serta menjaga kesepakatan forum tetap inklusif. Poin 4 (E): Mencatat keberatan dalam notulen untuk pimpinan sudah baik, tetapi belum meluruskan prinsip dasar di tengah forum. Poin 3 (C): Pasif menunggu sikap pimpinan tanpa mengambil posisi konstitusional. Poin 2 (B): Reaksi konfrontatif berlebihan berpotensi membuntu jalannya rapat. Poin 1 (A): Membuka ruang kebijakan diskriminatif berbasis suku melalui pemungutan suara.",
  },
  {
    id: "cpns26_tkp_rad_51",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Literasi Kebangsaan untuk Siswa Magang",
    question:
      "Anda membimbing beberapa mahasiswa magang di instansi pemerintah. Salah satu mahasiswa secara santai membagikan meme di grup magang yang menertawakan simbol burung Garuda dan menyebut upacara kemerdekaan sebagai ritual usang. Tindakan terbaik Anda sebagai pembimbing adalah:",
    options: [
      { id: "a", text: "Memandang candaan tersebut sebagai ekspresi generasi muda sehingga penegurannya cukup diserahkan pada sesama rekan magang." },
      { id: "b", text: "Mengeluarkan surat penghentian magang sepihak pada hari itu juga tanpa sesi klarifikasi agar tidak memengaruhi mahasiswa lain." },
      { id: "c", text: "Mengirimkan berkas tata tertib umum peserta magang di grup pesan tanpa mengulas unggahan meme yang telah dikirimkan." },
      { id: "d", text: "Berdiskusi santun soal etika kerja publik dan UU 24/2009 tentang lambang negara, lalu membimbingnya menghapus unggahan." },
      { id: "e", text: "Mengirim surat pemberitahuan resmi mengenai pelanggaran etika tersebut kepada dosen pembimbing kampus agar ditindaklanjuti." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Mengedukasi mahasiswa magang secara persuasif dan bermartabat tentang penghormatan lambang negara (UU 24/2009) dan etika instansi publik, disertai perbaikan perilaku nyata. Poin 4 (E): Koordinasi formal ke kampus tepat, namun melewatkan peran pembinaan langsung seorang mentor lapangan. Poin 3 (C): Normatif meneruskan tata tertib umum tanpa menuntaskan unggahan yang melanggar. Poin 2 (B): Pemberhentian mendadak tanpa dialog menghilangkan kesempatan edukasi kebangsaan. Poin 1 (A): Menghindar dari tanggung jawab pembimbing dengan melemparkan koreksi pada sesama mahasiswa.",
  },
  {
    id: "cpns26_tkp_rad_52",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Fasilitas Ruang Doa & Toleransi Hari Raya",
    question:
      "Jadwal pelaksanaan uji kompetensi internal instansi kebetulan bertepatan dengan hari raya keagamaan besar salah satu kelompok pegawai minoritas. Sebagai panitia pelaksana, langkah paling tepat yang mencerminkan moderasi dan persatuan adalah:",
    options: [
      { id: "a", text: "Mempertahankan jadwal asli tanpa opsi penyesuaian karena agenda tersebut telah mengikuti kalender kegiatan mayoritas unit." },
      { id: "b", text: "Meminta pegawai yang merayakan hari raya memilih hadir pada jadwal utama atau menunggu periode uji kompetensi tahun depan." },
      { id: "c", text: "Menyarankan pegawai terdampak mengajukan surat izin cuti resmi agar ketidakhadiran tidak tercatat sebagai pelanggaran disiplin." },
      { id: "d", text: "Menghimpun surat keberatan tertulis dari pegawai terdampak lalu menunggu keputusan rapat pimpinan menjelang hari pelaksanaan." },
      { id: "e", text: "Proaktif mengusulkan penyesuaian jadwal atau sesi ujian susulan resmi yang setara tanpa mengurangi hak penilaian pegawai." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menghormati hak kebebasan beribadah seluruh warga negara (Pasal 29 UUD NRI 1945) secara proaktif lewat penyesuaian jadwal atau sesi susulan resmi yang adil dan setara. Poin 4 (D): Responsif menampung keberatan secara prosedural, namun kurang inisiatif menawarkan rancangan solusi konkret. Poin 3 (C): Solusi administratif cuti tetap menghilangkan hak pegawai mengikuti uji kompetensi periode tersebut. Poin 2 (B): Memaksa pilihan kaku secara sepihak merugikan hak keagamaan dan karier pegawai. Poin 1 (A): Mempertahankan jadwal eksklusif berbasis mayoritas tanpa kepekaan kebinekaan.",
  },
  {
    id: "cpns26_tkp_rad_53",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Bekerja di Bawah Pimpinan Perempuan",
    question:
      "Ketika unit kerja Anda dipimpin oleh kepala bidang perempuan baru yang berprestasi, seorang rekan pria mengajak Anda memboikot instruksi pimpinan tersebut dengan dalih keyakinan kelompoknya melarang tunduk pada pemimpin perempuan. Sikap tegas Anda adalah:",
    options: [
      { id: "a", text: "Memilih tidak ikut serta dalam rencana boikot sambil menunggu mekanisme penilaian kinerja tahunan mengevaluasi rekan." },
      { id: "b", text: "Menolak boikot, menjelaskan sistem merit dan kesetaraan ASN, mendukung kinerja unit, serta melapor bila terjadi sabotase." },
      { id: "c", text: "Menyatakan bahwa Anda tetap mengikuti arahan kedinasan sesuai struktur organisasi tanpa menanggapi pandangan rekan." },
      { id: "d", text: "Menyampaikan laporan singkat ke bagian kepegawaian mengenai ajakan penolakan instruksi pimpinan oleh rekan itu." },
      { id: "e", text: "Mengusulkan alur komunikasi teknis harian melalui koordinator pria sementara waktu agar dinamika unit stabil." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (B): Menegakkan sistem merit, kesetaraan warga negara dalam jabatan publik, dan etika kolaborasi ASN, sekaligus menjaga jalur pelaporan bila muncul upaya sabotase kinerja. Poin 4 (D): Pelaporan formal ke kepegawaian sudah tepat, namun melewatkan pelurusan prinsip langsung kepada rekan. Poin 3 (C): Patuh secara pribadi tetapi pasif terhadap hasutan diskriminatif yang berpotensi meluas. Poin 2 (E): Kompromi defensif yang secara tidak langsung melegitimasi penolakan pimpinan berbasis gender. Poin 1 (A): Menghindar dari pengawasan aktif dan menunda persoalan serius hingga evaluasi tahunan.",
  },
  {
    id: "cpns26_tkp_rad_54",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Kolaborasi Kontra-Narasi di Program Pemuda",
    question:
      "Instansi Anda mengelola program pelatihan wirausaha pemuda desa. Dari laporan pendamping lapangan, beberapa peserta muda tampak rentan terpengaruh akun media sosial yang menyebarkan narasi kebencian dan anti-NKRI. Upaya pencegahan yang paling tepat Anda integrasikan ke dalam program adalah:",
    options: [
      { id: "a", text: "Menyelipkan literasi digital, cek fakta, dan proyek usaha lintas komunitas desa agar daya kritis dan persatuan tumbuh." },
      { id: "b", text: "Mengevaluasi ulang kepesertaan pemuda yang kedapatan mengikuti akun tersebut untuk dikeluarkan dari daftar penerima manfaat." },
      { id: "c", text: "Mempertahankan kurikulum wirausaha murni tanpa tambahan materi karena pembinaan ideologi berada di bawah instansi lain." },
      { id: "d", text: "Membagikan buku saku panduan wawasan kebangsaan serta etika bermedia sosial kepada seluruh peserta pada penutupan sesi." },
      { id: "e", text: "Menerapkan aturan pengumpulan gawai selama jam kelas pelatihan agar peserta fokus penuh pada praktik bisnis di ruangan." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Pendekatan pencegahan lunak (soft approach) yang sangat kontekstual dengan menggabungkan literasi digital, cek fakta, dan kolaborasi usaha lintas komunitas desa. Poin 4 (D): Ada niat pencegahan melalui bahan bacaan, namun belum partisipatif maupun terintegrasi dalam kegiatan. Poin 3 (E): Pengaturan kelas formal-mekanis yang tidak membangun daya tangkal berpikir kritis di luar jam kelas. Poin 2 (B): Mengeluarkan pemuda rentan dari program pemberdayaan justru memperbesar kerentanan terhadap rekrutmen radikal. Poin 1 (C): Bersikap sektoral dan melepas peluang pencegahan dini kepada instansi lain.",
  },
  {
    id: "cpns26_tkp_rad_55",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Sikap Saat Menerima Buku Propaganda di Meja Kerja",
    question:
      "Pada pagi hari, Anda menemukan beberapa selebaran anonim diletakkan di ruang tunggu kantor pelayanan yang isinya menghasut warga agar memusuhi aparatur negara dan menolak demokrasi. Tindakan paling tepat dan sigap yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Meminta petugas kebersihan mengecek meja ruang tunggu secara berkala karena penataan area tamu termasuk tugas harian mereka." },
      { id: "b", text: "Menutup akses ruang tunggu sementara dan memeriksa tas pengunjung yang baru tiba tanpa berkoordinasi dengan keamanan." },
      { id: "c", text: "Segera mengamankan selebaran agar warga tidak terprovokasi, mengecek pengawas bersama keamanan, lalu melapor pimpinan." },
      { id: "d", text: "Segera menyingkirkan seluruh selebaran tersebut dari ruang tunggu dan menyimpannya di arsip unit agar warga tetap tenang." },
      { id: "e", text: "Memasang pengumuman tertulis di pintu masuk bahwa segala bentuk penyebaran brosur tanpa izin dilarang di area kantor." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Sigap mensterilkan ruang pelayanan publik dari materi hasutan tanpa menimbulkan kepanikan, berkoordinasi dengan keamanan untuk penelusuran CCTV/sumber, dan melapor resmi kepada pimpinan. Poin 4 (D): Cepat menghentikan paparan pada warga, namun kurang koordinasi pengamanan dan pelaporan pimpinan. Poin 3 (E): Normatif menempel larangan umum tanpa mengamankan bukti maupun menelusuri pelaku. Poin 2 (B): Langkah represif sepihak terhadap pengunjung mengganggu layanan dan melampaui wewenang. Poin 1 (A): Melepas tanggung jawab kewaspadaan keamanan kantor kepada petugas non-struktural.",
  },
  {
    id: "cpns26_tkp_rad_56",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penggunaan Bahasa Daerah & Persatuan Nasional",
    question:
      "Dalam rapat koordinasi lintas daerah yang dihadiri pegawai dari berbagai provinsi, beberapa rekan dari daerah tuan rumah terus berbicara memakai bahasa daerah setempat saat membahas keputusan penting sehingga peserta dari provinsi lain kebingungan dan merasa tersisih. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengingatkan santun agar rapat memakai Bahasa Indonesia sebagai bahasa pemersatu sehingga semua peserta terlibat setara." },
      { id: "b", text: "Mengikuti alur pembicaraan tuan rumah sampai selesai lalu mengandalkan salinan keputusan resmi yang dibagikan pascarapat." },
      { id: "c", text: "Mengusulkan di sela jeda rapat agar pembahasan teknis berikutnya dilengkapi ringkasan singkat tertulis di layar presentasi." },
      { id: "d", text: "Meminta notulis merangkum setiap kesepakatan penting dalam Bahasa Indonesia di akhir sesi agar semua provinsi memahami." },
      { id: "e", text: "Menyela keras peserta tuan rumah dengan mengingatkan bahwa penggunaan bahasa daerah di forum resmi melanggar aturan." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (A): Mengamalkan fungsi Bahasa Indonesia sebagai bahasa negara dan pemersatu (UU 24/2009) secara hangat dan santun agar semua perwakilan provinsi berpartisipasi setara. Poin 4 (D): Membantu pemahaman akhir lewat rangkuman notulis, tetapi peserta provinsi lain tetap tersisih selama proses pengambilan keputusan. Poin 3 (C): Usulan teknis pasif yang belum meluruskan etika komunikasi inklusif forum nasional. Poin 2 (E): Teguran keras yang kaku berisiko menimbulkan ketersinggungan terhadap bahasa daerah. Poin 1 (B): Memilih pasif menunggu dokumen akhir tanpa menjaga inklusivitas forum.",
  },
  {
    id: "cpns26_tkp_rad_57",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Evaluasi Mitra Pelaksana Event Budaya",
    question:
      "Instansi Anda akan menyelenggarakan festival budaya Nusantara. Salah satu vendor pengisi acara mengusulkan materi drama yang menyindir stereotip negatif suku tertentu demi mengundang tawa penonton. Sebagai penanggung jawab acara, keputusan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Memberikan kebebasan penulisan dialog humor kepada tim kreatif vendor karena mereka memahami selera hiburan warga." },
      { id: "b", text: "Menghapus seluruh segmen pertunjukan drama dari susunan festival budaya secara sepihak demi mencegah potensi polemik." },
      { id: "c", text: "Meminta vendor merevisi naskah agar humor tetap cerdas, menghormati semua suku, dan mengusung Bhinneka Tunggal Ika." },
      { id: "d", text: "Meminta vendor memperhalus bagian dialog yang paling sensitif agar nuansa komedi tetap terjaga saat tampil di panggung." },
      { id: "e", text: "Meminta vendor menyertakan kalimat penafian sebelum pentas dimulai agar penonton memahami drama tersebut sekadar hiburan." },
    ],
    correct: "c",
    scores: { a: 1, b: 3, c: 5, d: 4, e: 2 },
    discussion:
      "Poin 5 (C): Menjaga standar inklusivitas dan penghormatan antarsuku sejak tahap kurasi naskah sekaligus tetap mendukung kreativitas vendor yang memperkuat Bhinneka Tunggal Ika. Poin 4 (D): Berupaya mengurangi risiko ketersinggungan, tetapi masih menyisakan unsur stereotip etnis dalam materi. Poin 3 (B): Menghapus segmen secara administratif kurang solutif dan membunuh ruang pembinaan mitra. Poin 2 (E): Penafian panggung bersifat defensif dan tidak menghilangkan dampak stereotip SARA di acara resmi. Poin 1 (A): Melepas tanggung jawab kurasi acara pemerintah kepada pihak vendor.",
  },
  {
    id: "cpns26_tkp_rad_58",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Menanggapi Kritik Pedas Warga Tanpa Stigma",
    question:
      "Seorang warga datang menyampaikan kritik keras terhadap lambatnya perbaikan jalan di daerahnya. Rekan kerja Anda berbisik bahwa warga tersebut pasti bagian dari kelompok radikal anti-pemerintah karena nadanya kritis. Respons paling bijak dan konstitusional Anda adalah:",
    options: [
      { id: "a", text: "Mempersilakan rekan Anda melayani keluhan warga itu karena ia bertugas lebih awal di meja pengaduan hari tersebut." },
      { id: "b", text: "Mengarahkan warga menyampaikan kritiknya lewat surat tertulis tertutup lalu menyudahi percakapan lisan di loket." },
      { id: "c", text: "Menyarankan warga mengakses portal aduan resmi daring pemerintah daerah tanpa menanggapi bisikan rekan kerja." },
      { id: "d", text: "Meluruskan ke rekan bahwa kritik publik adalah hak konstitusional, menyimak warga empatik, dan menjelaskan progres resmi." },
      { id: "e", text: "Menerima berkas pengaduan warga dengan sopan sesuai prosedur lalu mencatatnya di sistem tanpa memberi ulasan." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Mampu membedakan kritik demokratis yang sah terhadap layanan publik dari ancaman radikalisme, meluruskan stigma rekan, dan melayani warga secara empatik serta transparan. Poin 4 (E): Tetap melayani aduan sesuai prosedur, namun minim penjelasan progres dan tidak mengoreksi stigma rekan. Poin 3 (C): Formal mengalihkan ke portal daring tanpa meredam prasangka di loket. Poin 2 (B): Membatasi penyampaian aspirasi lisan secara defensif dapat memperkuat rasa tidak percaya warga. Poin 1 (A): Menghindar dari tanggung jawab pelayanan inklusif dengan melimpahkannya pada rekan yang berprasangka.",
  },
  {
    id: "cpns26_tkp_rad_59",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Kewaspadaan Hoaks Bencana Bermuatan SARA",
    question:
      "Sesaat setelah gempa bumi melanda sebuah kabupaten, muncul pesan berantai yang menuduh kelompok pendatang tertentu sebagai penyebab kemurkaan alam sehingga warga mulai mengusir mereka dari tenda pengungsian. Sebagai relawan ASN posko darurat, tindakan prioritas Anda adalah:",
    options: [
      { id: "a", text: "Memfokuskan peran pribadi pada pencatatan distribusi logistik posko sambil menyerahkan urusan keamanan tenda ke aparat lokal." },
      { id: "b", text: "Memindahkan sementara tenda kelompok pendatang ke lokasi terpisah di pinggir posko agar potensi gesekan fisik segera reda." },
      { id: "c", text: "Menempelkan pengumuman imbauan menjaga ketertiban umum dan larangan menyebarkan kabar bohong di papan informasi posko." },
      { id: "d", text: "Segera mengirimkan laporan kronologi situasi ketegangan warga tersebut ke posko induk kabupaten agar dikirim tim mediasi." },
      { id: "e", text: "Berkoordinasi cepat ke komandan posko, aparat, dan tokoh lokal guna melindungi semua pengungsi serta meluruskan fakta gempa." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menempatkan keselamatan kemanusiaan tanpa diskriminasi sebagai prioritas darurat melalui koordinasi cepat lintas unsur dan edukasi geologis yang mematahkan hoaks SARA. Poin 4 (D): Pelaporan cepat ke posko induk sudah tepat, tetapi perlindungan dan pelurusan di lokasi tidak boleh tertunda. Poin 3 (C): Langkah normatif menempel imbauan terlalu pasif menghadapi risiko pengusiran warga. Poin 2 (B): Memisahkan pengungsi secara sepihak berisiko membenarkan tuntutan segregasi berbasis stigma. Poin 1 (A): Menghindar dari tanggung jawab kemanusiaan darurat dengan berlindung di balik pembagian tugas logistik.",
  },
  {
    id: "cpns26_tkp_rad_60",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pengisian Survei & Pemetaan Kebangsaan Internal",
    question:
      "Instansi Anda mengadakan asesmen pemetaan wawasan kebangsaan dan moderasi beragama bagi seluruh pegawai untuk merancang program pembinaan yang tepat. Beberapa rekan mengajak mengisi jawaban asal-asalan atau seragam agar cepat selesai. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menyelesaikan pengisian secara cepat dengan jawaban normatif seragam agar alur pendataan ruangan tuntas sesuai target waktu." },
      { id: "b", text: "Mengisi asesmen secara jujur dan mengajak rekan memahami bahwa data akurat mendukung program pembinaan yang relevan." },
      { id: "c", text: "Tetap mengisi lembar asesmen milik sendiri secara jujur dan cermat tanpa menanggapi ajakan rekan kerja di ruangan tersebut." },
      { id: "d", text: "Mengisi butir pertanyaan umum secara lengkap lalu melewati pernyataan yang dinilai sensitif agar tidak menimbulkan tafsir." },
      { id: "e", text: "Menganggap metode pengisian survei sebagai pilihan tiap pegawai serta mengusulkan penilaian cukup diwakili atasan." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Menunjukkan integritas pribadi sekaligus mendorong kesadaran kolektif rekan kerja agar data asesmen valid untuk merancang pembinaan kebangsaan yang tepat sasaran. Poin 4 (C): Jujur secara individu, tetapi melewatkan peran mengingatkan rekan tentang manfaat program. Poin 3 (D): Sikap hati-hati yang pasif sehingga menghasilkan data asesmen tidak lengkap. Poin 2 (A): Menyeragamkan jawaban normatif demi kecepatan merusak validitas pemetaan instansi. Poin 1 (E): Menghindar dari partisipasi jujur dalam program resmi pembinaan ASN.",
  },
  {
    id: "cpns26_tkp_rad_61",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Sikap Terhadap Ujaran Kebencian di Grup Alumni",
    question:
      "Di grup pesan alumni sekolah kedinasan tempat banyak ASN aktif bergabung, seorang senior mengirim artikel yang membenarkan aksi kekerasan main hakim sendiri terhadap kelompok berbeda keyakinan. Tindakan paling konstruktif yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Menjaga kesopanan terhadap senior dengan menyerahkan penilaian isi artikel tersebut sepenuhnya pada kebijaksanaan admin grup." },
      { id: "b", text: "Mengirimkan ringkasan pasal tentang ketertiban umum tanpa menyinggung artikel tersebut lalu memilih keluar dari diskusi grup." },
      { id: "c", text: "Menulis bantahan tajam yang mempersoalkan kelayakan keteladanan senior tersebut di hadapan seluruh anggota grup alumni." },
      { id: "d", text: "Menghubungi admin grup secara pribadi agar tautan artikel tersebut segera ditarik demi menjaga kondusivitas ruang komunikasi." },
      { id: "e", text: "Menyampaikan tanggapan santun berbasis negara hukum dan Pancasila bahwa kekerasan salah, lalu mendorong penertiban admin." },
    ],
    correct: "e",
    scores: { a: 1, b: 3, c: 2, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menegakkan prinsip negara hukum dan anti-kekerasan secara santun namun tegas di komunitas ASN sekaligus mendorong admin menjaga tata kelola grup yang sehat. Poin 4 (D): Koordinasi pribadi ke admin sudah baik, tetapi belum memberi penegasan nilai bersama bagi anggota grup yang sempat membaca. Poin 3 (B): Formal membagikan regulasi lalu menghindar secara pasif. Poin 2 (C): Serangan personal kepada senior memicu polarisasi dan defensivitas grup. Poin 1 (A): Menghindar dari prinsip anti-kekerasan dengan berlindung di balik hierarki kesopanan.",
  },
  {
    id: "cpns26_tkp_rad_62",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penugasan di Daerah 3T dengan Adat Berbeda",
    question:
      "Anda baru saja ditempatkan sebagai CPNS di wilayah tertinggal, terdepan, dan terluar (3T) yang mayoritas penduduknya memiliki agama dan adat istiadat berbeda dari latar belakang Anda. Strategi adaptasi kebangsaan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengajukan permohonan evaluasi lokasi penempatan di akhir masa percobaan dengan alasan kecocokan budaya." },
      { id: "b", text: "Mempelajari kearifan lokal tulus, bersilaturahmi dengan tokoh lintas unsur, dan melayani warga ramah dalam bingkai NKRI." },
      { id: "c", text: "Menjalankan tugas kedinasan secara disiplin saat jam kerja sambil membatasi pergaulan luar kantor demi netralitas." },
      { id: "d", text: "Meminta perangkat desa menyesuaikan pola komunikasi warga dengan prosedur baku pelayanan dari instansi pusat." },
      { id: "e", text: "Mendelegasikan komunikasi sosial warga kepada pegawai lokal senior agar Anda fokus penuh pada administrasi." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Mewujudkan jati diri ASN perekat bangsa yang adaptif, menghormati kearifan lokal Nusantara, dan merangkul seluruh unsur masyarakat tanpa sekat dalam bingkai NKRI. Poin 4 (C): Disiplin kerja sudah baik, tetapi menjaga jarak sosial membatasi kedekatan pelayanan di wilayah 3T. Poin 3 (D): Terlalu kaku prosedural dan mengharapkan warga menyesuaikan diri tanpa upaya adaptasi petugas. Poin 2 (A): Defensif mengajukan perpindahan berbasis perbedaan budaya. Poin 1 (E): Menghindar dari interaksi lintas budaya dengan melimpahkannya ke pegawai lokal.",
  },
  {
    id: "cpns26_tkp_rad_63",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Keamanan Informasi & Penyalahgunaan Wi-Fi Kantor",
    question:
      "Sebagai admin jaringan kantor, Anda mendeteksi dari log sistem bahwa sebuah perangkat milik salah satu pegawai berulang kali mengakses dan mengunduh materi propaganda jaringan ekstremisme memakai jaringan internet instansi. Tindakan paling profesional yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Mengirimkan peringatan terbuka yang menyebut perangkat pelanggar pada grup umum instansi agar menimbulkan efek jera." },
      { id: "b", text: "Menyimpan catatan log secara rutin di server karena penelusuran perilaku individu dinilai di luar lingkup tim jaringan." },
      { id: "c", text: "Mendokumentasikan log secara rahasia, memperketat filter keamanan TI, lalu menyerahkan laporan resmi ke pimpinan berwenang." },
      { id: "d", text: "Langsung memperbarui daftar blokir situs berbahaya pada sistem firewall kantor agar akses tersebut berhenti secara teknis." },
      { id: "e", text: "Mengedarkan pengingat kebijakan pemakaian internet kantor kepada seluruh pegawai tanpa menindaklanjuti temuan log spesifik." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menjalankan tata kelola keamanan TI secara profesional dengan menjaga kerahasiaan data personel, menutup celah filter teknis, dan melapor berjenjang ke pimpinan/kepegawaian untuk penanganan dini. Poin 4 (D): Penanganan teknis firewall cepat, namun melewatkan eskalasi resmi atas indikasi paparan pegawai. Poin 3 (E): Normatif mengedarkan imbauan umum tanpa mengamankan log maupun melapor. Poin 2 (A): Membuka identitas pelanggar di grup umum melanggar kerahasiaan dan berpotensi memicu fitnah. Poin 1 (B): Bersikap pasif sektoral terhadap risiko keamanan ideologis lembaga.",
  },
  {
    id: "cpns26_tkp_rad_64",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pemberdayaan Eks Napiter dalam Program Sosial",
    question:
      "Dinas sosial tempat Anda bekerja mendapat mandat menjalankan program reintegrasi dan pelatihan keterampilan kerja bagi mantan narapidana terorisme (eks napiter) yang telah berikrar setia kepada NKRI. Sebagian rekan merasa enggan terlibat karena takut dan berprasangka. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengusulkan pelaksanaan teknis pelatihan dilimpahkan sepenuhnya ke lembaga mitra luar agar pegawai dinas cukup menerima laporan." },
      { id: "b", text: "Menyarankan pembatasan interaksi langsung dengan mengubah seluruh pelatihan menjadi modul daring satu arah demi keamanan staf." },
      { id: "c", text: "Menjalankan bagian administrasi anggaran program secara tertib sesuai surat tugas sambil membatasi kontak langsung di kelas." },
      { id: "d", text: "Mendukung program reintegrasi sesuai protokol BNPT, melayani peserta manusiawi tanpa stigma, dan meyakinkan rekan kerja." },
      { id: "e", text: "Aktif mendampingi pelatihan keterampilan peserta sesuai SOP keamanan secara pribadi tanpa membahas keraguan rekan di rapat." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Mendukung keberhasilan deradikalisasi nasional secara profesional bersama protokol BNPT/aparat, memperlakukan peserta secara manusiawi tanpa stigma, serta mengedukasi rekan kerja. Poin 4 (E): Berkomitmen penuh secara personal, namun belum membantu meredam prasangka rekan tim. Poin 3 (C): Formal administratif tetapi cenderung pasif dan berjarak dari substansi reintegrasi. Poin 2 (B): Pembatasan kaku secara sepihak mengurangi efektivitas pemulihan sosial peserta. Poin 1 (A): Menghindar dari mandat dinas sosial dengan melimpahkan tugas sepenuhnya ke pihak luar.",
  },
  {
    id: "cpns26_tkp_rad_65",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pemeliharaan Ruang Kerja Bersama yang Inklusif",
    question:
      "Seorang pegawai menempelkan poster besar bernada merendahkan praktik ibadah keyakinan lain di papan pengumuman umum ruang kerja bersama. Sebagai koordinator tata usaha ruangan, langkah paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menurunkan poster secara tertib, mengajak pemasang berdialog pribadi soal ruang kerja inklusif, dan mengingatkan etika ASN." },
      { id: "b", text: "Menunggu masukan resmi dari pegawai lain sebelum mengambil tindakan agar penertiban papan pengumuman terlihat objektif." },
      { id: "c", text: "Mencabut poster tersebut lalu mengunci permanen papan pengumuman bersama sehingga seluruh publikasi ruangan dihentikan." },
      { id: "d", text: "Segera menurunkan poster tersebut pada sore hari seusai jam kerja agar ruang bersama kembali netral tanpa menimbulkan gaduh." },
      { id: "e", text: "Menempelkan lembar ketentuan tata tertib papan pengumuman kantor di samping poster itu sebagai pengingat aturan ruangan." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Langsung mensterilkan ruang kerja bersama agar tetap ramah lintas iman sekaligus membina pegawai terkait secara personal dan santun tentang etika kebinekaan ASN. Poin 4 (D): Menertibkan ruang dengan cepat, tetapi tidak membina pemasang sehingga perilaku berisiko terulang. Poin 3 (E): Normatif menempel aturan tanpa menurunkan konten intoleran yang menyinggung. Poin 2 (C): Mengunci papan pengumuman secara sepihak menghambat komunikasi bersama kantor. Poin 1 (B): Pasif menunggu keluhan untuk pelanggaran etika toleransi yang sudah nyata.",
  },
  {
    id: "cpns26_tkp_rad_66",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Vaksinasi/Program Kesehatan karena Hoaks",
    question:
      "Saat menyosialisasikan program imunisasi anak di sebuah kelurahan, sekelompok kecil warga menyebarkan selebaran bahwa program pemerintah tersebut merupakan konspirasi jahat sehingga menghasut warga lain menutup posyandu. Langkah terbaik Anda bersama tim kesehatan adalah:",
    options: [
      { id: "a", text: "Menutup sementara kegiatan posyandu di kelurahan tersebut untuk mencegah potensi gesekan hingga situasi warga tenang." },
      { id: "b", text: "Menggandeng tokoh agama, adat, dan tenaga medis berdialog terbuka dengan bukti resmi, serta berkoordinasi aparat bila perlu." },
      { id: "c", text: "Membagikan brosur resmi manfaat imunisasi dari kementerian ke rumah warga tanpa menjadwalkan dialog bersama tokoh lokal." },
      { id: "d", text: "Tetap membuka layanan imunisasi di puskesmas induk sambil menginformasikan warga yang bersedia hadir melalui kader." },
      { id: "e", text: "Menunggu pengurus RT dan tokoh lingkungan meredam penolakan warga sebelum tim kesehatan menjadwalkan posyandu." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 3, d: 4, e: 1 },
    discussion:
      "Poin 5 (B): Kolaborasi berbasis bukti ilmiah dan kredibilitas tokoh agama/adat mematahkan hoaks konspiratif secara persuasif, melindungi hak kesehatan anak, dan menyiapkan koordinasi aparat bila ada intimidasi. Poin 4 (D): Menjaga keberlangsungan layanan bagi warga yang setuju, tetapi gagal mematahkan hoaks di tengah kelurahan. Poin 3 (C): Komunikasi satu arah kurang efektif meredam hasutan aktif. Poin 2 (A): Menutup posyandu secara sepihak merugikan layanan kesehatan masyarakat. Poin 1 (E): Menghindar dari tanggung jawab komunikasi kesehatan publik dengan menyerahkannya ke pengurus RT.",
  },
  {
    id: "cpns26_tkp_rad_67",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Etika Bermedia Sosial Pribadi ASN",
    question:
      "Anda melihat seorang rekan kerja satu tim secara rutin menyukai dan membagikan ulang unggahan akun anonim yang menghina lambang negara dan memprovokasi kebencian antargolongan di profil media sosial pribadinya yang mencantumkan nama instansi Anda. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Memandang aktivitas di luar jam dinas itu sebagai ranah pribadi sehingga pengawasannya diserahkan pada unit inspektorat." },
      { id: "b", text: "Meminta koordinator tim mencabut akses rekan tersebut dari seluruh kanal komunikasi resmi kantor tanpa klarifikasi awal." },
      { id: "c", text: "Mengunggah ulang tautan regulasi etika digital ASN pada grup besar bidang agar rekan tersebut menyadari batas kepatutan." },
      { id: "d", text: "Menyimpan bukti tangkapan layar aktivitasnya lalu langsung menyampaikan laporan formal kepada atasan untuk ditindaklanjuti." },
      { id: "e", text: "Mengingatkan secara pribadi dan bersahabat soal etika medsos ASN serta dampaknya bagi lembaga, lalu melapor bila berlanjut." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Mengedepankan teguran persaudaraan dan edukasi etika digital ASN (SKB Penanganan Radikalisme ASN & PP 94/2021) secara pribadi terlebih dahulu sambil tetap menjaga koridor eskalasi berjenjang bila berulang. Poin 4 (D): Pelaporan formal disertai bukti sudah tertib, tetapi melewatkan upaya koreksi dini antarsesama rekan. Poin 3 (C): Normatif di grup umum tanpa menyentuh pelanggaran nyata. Poin 2 (B): Pembatasan sepihak tanpa klarifikasi memicu konflik internal. Poin 1 (A): Menghindar dari kewaspadaan sejawat dengan dalih ranah pribadi padahal identitas instansi dicantumkan.",
  },
  {
    id: "cpns26_tkp_rad_68",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penanganan Konflik Antarpelajar di Sekolah Negeri",
    question:
      "Sebagai staf dinas pendidikan yang mendampingi pembinaan kesiswaan, Anda menerima laporan adanya kelompok siswa yang mulai memisahkan diri, mengintimidasi siswa berbeda keyakinan saat jam istirahat, dan membawa bacaan bermuatan kebencian ke sekolah. Rekomendasi tindakan paling komprehensif adalah:",
    options: [
      { id: "a", text: "Berkoordinasi dengan sekolah, guru BK, dan orang tua untuk konseling pelaku, perlindungan korban, serta ekskul inklusif." },
      { id: "b", text: "Merekomendasikan skorsing langsung bagi seluruh siswa dalam kelompok tersebut agar suasana sekolah segera kembali kondusif." },
      { id: "c", text: "Memandang penanganan perilaku siswa sebagai kewenangan penuh sekolah karena dinas fokus pada aspek administrasi." },
      { id: "d", text: "Mengusulkan penataan ulang pembagian kelas siswa korban dan kelompok pelaku agar intensitas pertemuan mereka berkurang." },
      { id: "e", text: "Meminta pihak sekolah menarik bacaan bermuatan kebencian tersebut serta menerbitkan surat peringatan tertulis bagi pelaku." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 3, e: 4 },
    discussion:
      "Poin 5 (A): Pendekatan komprehensif dan berpihak pada masa depan anak: melindungi korban, membina pelaku bersama guru BK dan orang tua agar tidak teradikalisasi lebih jauh, serta memperkuat ekosistem sekolah inklusif. Poin 4 (E): Penertiban materi dan teguran tertulis sudah tepat, namun kurang menyentuh pendampingan psikologis dan peran orang tua. Poin 3 (D): Pengaturan kelas formal bersifat defensif dan tidak menyembuhkan bibit intoleransi. Poin 2 (B): Sanksi keras tanpa pendampingan berisiko mendorong siswa makin rentan direkrut kelompok ekstrem. Poin 1 (C): Melepas tanggung jawab pembinaan dinas pendidikan.",
  },
  {
    id: "cpns26_tkp_rad_69",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Netralitas Fasilitas Gedung Pemerintah",
    question:
      "Sebuah komunitas mengajukan izin peminjaman aula kantor pemerintahan pada akhir pekan untuk seminar kepemudaan. Setelah Anda verifikasi susunan pembicara dan pamfletnya, agenda tersebut ternyata mengarah pada kampanye penggantian sistem negara demokrasi Pancasila. Keputusan paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Meloloskan izin peminjaman secara administratif sesuai jadwal kosong aula sambil menyerahkan pengawasan isi pada panitia." },
      { id: "b", text: "Menyetujui peminjaman dengan syarat spanduk dan materi presentasi tidak boleh mencantumkan simbol atau logo instansi." },
      { id: "c", text: "Menolak izin secara resmi tertulis merujuk aturan aset negara yang wajib selaras Pancasila, lalu melapor ke pimpinan." },
      { id: "d", text: "Menahan persetujuan surat peminjaman tersebut dalam daftar verifikasi sambil memberitahukan aula dipakai agenda internal." },
      { id: "e", text: "Menyampaikan penolakan secara lisan kepada utusan komunitas tanpa menyusun nota dinas laporan mengenai temuan agenda itu." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menjaga aset negara agar tidak pernah memfasilitasi agenda anti-Pancasila melalui penolakan tertulis berdasar hukum jelas dan pelaporan berjenjang kepada pimpinan. Poin 4 (D): Berhasil mencegah acara berlangsung, namun kurang transparan dalam dasar penolakan dan tidak mencatat temuan secara resmi. Poin 3 (E): Menolak agenda tetapi lemah dokumentasi administrasi serta deteksi dini kelembagaan. Poin 2 (B): Kompromi permukaan yang tetap membuka gedung pemerintah bagi kampanye anti-konstitusi. Poin 1 (A): Melepas tanggung jawab verifikasi aset negara dengan dalih kelengkapan administratif.",
  },
  {
    id: "cpns26_tkp_rad_70",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Verifikasi Penerima Beasiswa & Bantuan Riset",
    question:
      "Anda menjadi tim administrasi seleksi beasiswa pendidikan daerah. Di tahap wawancara, seorang kandidat berprestasi secara terang-terangan menyatakan tidak mengakui keabsahan Pancasila dan enggan kembali mengabdi bagi NKRI setelah lulus nanti. Penilaian objektif yang paling tepat adalah:",
    options: [
      { id: "a", text: "Menetapkan kelulusan berdasarkan peringkat indeks prestasi tertinggi dan menyerahkan pembinaan sikap pada kampus tujuan." },
      { id: "b", text: "Menilai objektif sesuai rubrik bahwa komitmen NKRI tidak terpenuhi, mendokumentasikan, dan merekomendasikan kandidat lain." },
      { id: "c", text: "Menyarankan kandidat merevisi pernyataan komitmennya di atas formulir tertulis agar tetap dapat dipertimbangkan dalam rapat." },
      { id: "d", text: "Mencatat pernyataan kandidat sebagai catatan tambahan terpisah sambil meminta panitia menunda hasil wawancara tahap akhir." },
      { id: "e", text: "Tetap menuntaskan rekap nilai akademik objektif secara terpisah sambil melaporkan temuan wawancara itu ke ketua panitia." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 2, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Menjalankan seleksi beasiswa publik secara objektif, akuntabel, dan setia pada mandat anggaran negara yang mensyaratkan prestasi akademik sekaligus komitmen kebangsaan pada Pancasila dan NKRI. Poin 4 (E): Tertib administrasi dan melapor ke ketua panitia, namun belum menerapkan keputusan objektif langsung sesuai rubrik seleksi. Poin 3 (D): Pasif menunda keputusan atas syarat fundamental yang sudah jelas tidak terpenuhi. Poin 2 (C): Mengarahkan revisi formalitas di atas kertas mencederai integritas seleksi. Poin 1 (A): Menyerahkan syarat kebangsaan ke pihak luar dan meloloskan kandidat yang menolak komitmen NKRI.",
  },
  {
    id: "cpns26_tkp_rad_71",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Merespons Stereotip Antarwilayah di Kantor",
    question:
      "Saat makan siang di kantin kantor, beberapa pegawai melontarkan candaan yang menstereotipkan pegawai asal provinsi tertentu sebagai pemalas dan tidak dapat dipercaya, sementara seorang CPNS baru dari provinsi tersebut duduk di meja sebelah dengan wajah tidak nyaman. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Tetap menikmati makan siang dengan tenang karena obrolan di luar ruang kerja dinilai urusan pergaulan pribadi." },
      { id: "b", text: "Mengajak CPNS baru berpindah ke meja sudut lain agar ia tidak terus mendengar percakapan rekan di sebelah." },
      { id: "c", text: "Menyapa dan menghibur CPNS baru secara pribadi seusai makan siang supaya semangat kerjanya tetap terjaga." },
      { id: "d", text: "Mengalihkan obrolan hangat bahwa kinerja dinilai dari individu bukan daerah, menyapa CPNS baru, lalu mengingatkan rekan." },
      { id: "e", text: "Menegur keras rekan tersebut di tengah keramaian kantin agar mereka segera menghentikan candaan stereotip." },
    ],
    correct: "d",
    scores: { a: 1, b: 3, c: 4, d: 5, e: 2 },
    discussion:
      "Poin 5 (D): Menghentikan mikro-agresi kedaerahan secara hangat dan elegan tanpa mempermalukan di depan umum, merangkul CPNS baru yang terdampak, serta membina kesadaran inklusif rekan kerja. Poin 4 (C): Menunjukkan empati kepada korban, namun belum meluruskan budaya candaan stereotip. Poin 3 (B): Melindungi secara pasif tetapi tidak menegakkan nilai kesetaraan antardaerah. Poin 2 (E): Teguran keras di ruang ramai berisiko memicu reaksi defensif dan suasana canggung. Poin 1 (A): Menghindar dari kepekaan inklusivitas kerja dengan dalih waktu istirahat.",
  },
  {
    id: "cpns26_tkp_rad_72",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Sinergi Pencegahan dalam Program Desa Binaan",
    question:
      "Anda ditugaskan menyusun rencana kerja desa binaan sadar hukum dan kebangsaan. Agar program benar-benar membumi dan memperkuat daya tangkal warga terhadap paham intoleran, pendekatan paling strategis yang Anda rancang adalah:",
    options: [
      { id: "a", text: "Menggandeng karang taruna, PKK, tokoh lintas agama, dan desa membuat forum dialog, kearifan lokal, dan literasi digital." },
      { id: "b", text: "Menyediakan paket poster nilai Pancasila serta panduan sadar hukum untuk dipasang merata di balai warga seluruh dusun." },
      { id: "c", text: "Menjadwalkan sesi penyuluhan regulasi kebangsaan terstruktur bersama narasumber pemerintah daerah di balai desa setempat." },
      { id: "d", text: "Membentuk tim pemantau khusus yang mencatat aktivitas pertemuan warga secara tertutup untuk dilaporkan rutin ke kecamatan." },
      { id: "e", text: "Menyalurkan alokasi dana program langsung kepada pemerintah desa agar perangkat setempat menyusun sendiri format kegiatannya." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 4, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Membangun ketahanan sosial dari bawah (bottom-up) dengan melibatkan modal sosial desa lintas generasi dan lintas iman melalui dialog, kearifan lokal, dan literasi digital. Poin 4 (C): Penyuluhan regulasi terstruktur bermanfaat, namun pendekatan satu arah kurang menumbuhkan rasa kepemilikan warga. Poin 3 (B): Bersifat simbolis-normatif tanpa partisipasi aktif masyarakat. Poin 2 (D): Pola pemantauan tertutup yang kaku justru merusak kepercayaan sosial antarwarga. Poin 1 (E): Melepas tanggung jawab pendampingan substansi program desa binaan.",
  },
  {
    id: "cpns26_tkp_rad_73",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Menjaga Kerukunan Saat Kegiatan Kerja Bakti",
    question:
      "Dalam kegiatan gotong royong membersihkan lingkungan kantor dan permukiman sekitar, sekelompok kecil pegawai menolak membantu membersihkan halaman fasilitas umum yang juga dipakai warga lintas keyakinan. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Tetap membersihkan area fasilitas umum bersama warga sambil mempersilakan kelompok rekan tersebut fokus di area gedung." },
      { id: "b", text: "Mengusulkan penutupan sesi kerja bakti di luar pagar kantor agar seluruh pegawai difokuskan pada halaman internal instansi." },
      { id: "c", text: "Memberi teladan membersihkan area bersama warga, mengajak mereka santun soal inklusivitas, dan melapor bila berulang." },
      { id: "d", text: "Mencatat keengganan kelompok pegawai tersebut secara objektif lalu melaporkannya kepada koordinator kegiatan seusai acara." },
      { id: "e", text: "Mengatur zona kerja bakti berdasarkan preferensi kelompok pegawai agar target kebersihan lingkungan lekas selesai." },
    ],
    correct: "c",
    scores: { a: 3, b: 2, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Kepemimpinan lewat keteladanan langsung, ajakan persuasif berbasis gotong royong Pancasila tanpa sekat golongan, disertai kontrol kelembagaan bila sikap eksklusif berulang. Poin 4 (D): Tertib pelaporan kepada koordinator, namun melewatkan kesempatan memberi teladan dan dialog persuasif di lokasi. Poin 3 (A): Teladan pribadi baik tetapi pasif terhadap perilaku eksklusif rekan. Poin 2 (B): Membatasi kegiatan di dalam kantor secara defensif memutus ikatan sosial bersama warga. Poin 1 (E): Mengakomodasi segregasi berbasis keyakinan dengan dalih efisiensi kerja bakti.",
  },
  {
    id: "cpns26_tkp_rad_74",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pelaporan Dugaan Paparan Jaringan Terlarang",
    question:
      "Seorang warga yang Anda layani dengan baik menceritakan secara rahasia bahwa kerabatnya yang bekerja di instansi pemerintah lain sedang dibujuk masuk grup daring tertutup yang mengajarkan aksi kekerasan atas nama ideologi tertentu. Langkah paling bertanggung jawab yang Anda sarankan dan lakukan adalah:",
    options: [
      { id: "a", text: "Menyarankan warga membahasnya dulu di lingkup keluarga besar tanpa melibatkan instansi mana pun agar nama kerabat terjaga." },
      { id: "b", text: "Menyimak tenang, mengarahkan pelaporan aman ke kanal BNPT atau aduan ASN resmi, serta menjaga kerahasiaan pelapor." },
      { id: "c", text: "Mendiskusikan cerita tersebut bersama beberapa rekan satu unit Anda untuk meminta pertimbangan sebelum memberi saran resmi." },
      { id: "d", text: "Menyarankan warga mengumpulkan terlebih dahulu tangkapan layar percakapan grup tersebut sendiri sebelum menghubungi aparat." },
      { id: "e", text: "Menjelaskan bahwa penanganan pegawai lintas instansi berada di luar kewenangan unit lalu menyarankan menghubungi pihak berwajib." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 1, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Cepat tanggap pada indikasi paparan kekerasan ideologis dengan mengarahkan ke kanal resmi yang aman (BNPT/aparat/aduan ASN) sekaligus menjaga ketat kerahasiaan identitas pelapor. Poin 4 (E): Tepat memahami batas kewenangan dan mengarahkan ke pihak berwajib, namun kurang pendampingan empatik soal keamanan kanal dan kerahasiaan pelapor. Poin 3 (D): Menyuruh warga menyelidiki grup ekstrem sendiri berisiko membahayakan keselamatannya. Poin 2 (A): Menahan penanganan di lingkup internal keluarga menunda deteksi dini ancaman kekerasan. Poin 1 (C): Membagikan informasi rahasia sensitif ke rekan unit melanggar kerahasiaan dan membahayakan pelapor.",
  },
  {
    id: "cpns26_tkp_rad_75",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Keteladanan Moderasi dalam Kepemimpinan Tim",
    question:
      "Anda dipercaya memimpin tim lintas instansi dengan latar belakang agama, suku, dan generasi yang sangat beragam untuk menyelesaikan proyek strategis nasional. Praktik kepemimpinan paling efektif untuk menumbuhkan ketahanan tim terhadap perpecahan dan paham eksklusif adalah:",
    options: [
      { id: "a", text: "Menetapkan aturan ketat yang membatasi pembicaraan seputar adat atau keyakinan di seluruh forum agar tim tetap netral." },
      { id: "b", text: "Menyusun sub-tim berdasarkan kesamaan asal instansi dan daerah supaya pola komunikasi proyek langsung terasa akrab." },
      { id: "c", text: "Memfokuskan koordinasi rutin pada indikator capaian proyek sambil menyerahkan adaptasi sosial pada masing-masing anggota." },
      { id: "d", text: "Mengawali proyek dengan penandatanganan pakta komitmen anti-radikalisme tertulis dan evaluasi kepatuhan tiap triwulan." },
      { id: "e", text: "Membangun norma saling menghargai waktu ibadah dan budaya, membagi peran berbasis merit, membuka dialog, dan memberi teladan." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Kepemimpinan inklusif berbasis merit, penghargaan tulus terhadap waktu ibadah dan keragaman budaya, dialog terbuka, serta keteladanan nyata membangun tim yang tangguh terhadap eksklusivisme. Poin 4 (D): Komitmen tertulis dan evaluasi berkala baik secara formal, namun perlu dihidupi melalui praktik kolaborasi harian. Poin 3 (C): Fokus target semata tetapi kurang proaktif merawat kohesi lintas latar belakang. Poin 2 (A): Melarang ekspresi budaya secara kaku justru meniadakan semangat Bhinneka Tunggal Ika. Poin 1 (B): Pengelompokan seragam asal daerah menghambat pembauran dan berpotensi menumbuhkan sekat sektarian.",
  },
];
