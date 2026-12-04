import type { QuestionItem } from "../../types";
import { CPNS_TKP_ANTIRADIKALISME_EXPANSION } from "./cpnsTkpAntiRadikalismeExpansion";

/**
 * Bank soal terverifikasi TKP Anti-Radikalisme (75 soal berbobot skala 1-5).
 * Rubrik pembobotan HOTS (tanpa distraktor karikatur, panjang opsi setara, anti-bot):
 * 5 = Tegas pada nilai Pancasila, prosedural/berjenjang, dialogis, berpegang pada netralitas ASN, BNPT & PP 94/2021.
 * 4 = Masuk akal & berniat baik, namun kurang satu dimensi penting (mis. tanpa koordinasi atau edukasi awal).
 * 3 = Formal/normatif tetapi pasif atau sekadar meneruskan aturan umum tanpa penyelesaian situasional.
 * 2 = Defensif, reaktif, atau membatasi ruang dialog/layanan resmi secara sepihak.
 * 1 = Menghindar atau menyerahkan sepenuhnya pada pihak luar tanpa eskalasi internal yang terukur.
 */
const CPNS_TKP_ANTIRADIKALISME_BASE: QuestionItem[] = [
  {
    id: "cpns26_tkp_rad_01",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Batas Ideologi & Kebebasan Berpendapat)",
    question:
      "Seorang rekan baru di dinas Anda menganut pemikiran ekonomi kerakyatan yang kritis terhadap skema kerja sama swasta pada pengelolaan air bersih dan kerap mendiskusikannya secara santun di ruang istirahat. Seorang rekan lain mencurigainya terpapar paham terlarang dan meminta Anda ikut melaporkan namanya. Sikap paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menyarankan pelaporan tetap diajukan ke bagian kepegawaian sembari menunggu hasil telaah latar pergaulan rekan baru." },
      { id: "b", text: "Menyarankan rekan yang curiga menanyakan langsung maksud pandangan ekonomi itu tanpa mengaitkannya dengan keamanan." },
      { id: "c", text: "Meminta rekan baru menghentikan seluruh obrolan tema ekonomi di ruang istirahat supaya percakapan terasa ringan saja." },
      { id: "d", text: "Menyampaikan keberatan ikut melaporkan nama rekan baru tersebut, lalu menegaskan kritik kebijakan ekonomi bukan paham terlarang." },
      { id: "e", text: "Menyampaikan bahwa gagasan ekonomi kerakyatan yang damai tetap sejalan konstitusi sekaligus mengajak bertukar pikiran." },
    ],
    correct: "e",
    scores: { a: 1, b: 3, c: 2, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Tepat menerapkan prinsip KepmenPANRB 674/2026: menerima perbedaan gagasan konstitusional (Pasal 33 UUD 1945) yang menolak kekerasan. Poin 4 (D): Berhasil menolak pelabelan keliru secara prinsipil, tetapi belum mengajak dialog terbuka guna meluruskan kesalahpahaman antarrekan. Poin 3 (B): Berupaya mendorong klarifikasi langsung, namun belum menegaskan secara jelas batas antara gagasan kebijakan sah dan radikalisme. Poin 2 (C): Membatasi percakapan ilmiah yang damai dan konstitusional di ruang istirahat menciptakan budaya curiga yang tidak sehat. Poin 1 (A): Melaporkan pemikiran ekonomi kerakyatan yang sah ke pengawasan internal mencerminkan kecurigaan berlebihan tanpa dasar pelanggaran.",
  },
  {
    id: "cpns26_tkp_rad_02",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Simbol Negara",
    question:
      "Dalam persiapan upacara hari besar nasional di instansi, seorang rekan kerja baru menyatakan enggan mengikuti upacara dan menghormat bendera karena menganggap simbol negara bertentangan dengan keyakinan kelompoknya. Sebagai rekan satu tim, tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengajak rekan tersebut berdiskusi secara tenang mengenai makna bendera bagi persatuan ASN sebelum melibatkan atasan apabila penolakan berlanjut." },
      { id: "b", text: "Mengirimkan salinan regulasi tata upacara instansi kepadanya supaya ia menelaah kembali seluruh kewajiban dasar sebagai pegawai negeri." },
      { id: "c", text: "Mengusulkan kepada ketua panitia agar namanya diganti dari daftar petugas upacara demi menjaga kelancaran pelaksanaan di lapangan." },
      { id: "d", text: "Mencatat penolakannya secara objektif, menyiapkan kronologi singkat, lalu berkoordinasi dengan bagian kepegawaian agar pembinaan berjalan resmi." },
      { id: "e", text: "Memahami keengganannya sebagai ranah keyakinan pribadi sepanjang seluruh target operasional harian di unit kerjanya dapat diselesaikan." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 2, d: 4, e: 1 },
    discussion:
      "Poin 5 (A): Memadukan pendekatan persuasif mengenai makna simbol negara sesuai UU 24/2009 dengan eskalasi pembinaan kepada atasan apabila penolakan tetap berlangsung. Poin 4 (D): Tertib prosedural dan objektif sesuai tata kelola kepegawaian, namun melewati peluang klarifikasi personal awal sesama rekan tim. Poin 3 (B): Normatif dengan meneruskan aturan tertulis, tetapi kurang dialog situasional untuk meluruskan kesalahpahaman ideologisnya. Poin 2 (C): Menyingkirkan rekan dari kegiatan kebangsaan justru memperkuat sikap eksklusif tanpa memberi pembinaan kesetiaan ASN. Poin 1 (E): Bersikap permisif terhadap penolakan simbol negara yang merupakan kewajiban dasar kesetiaan ASN pada Pancasila dan NKRI.",
  },
  {
    id: "cpns26_tkp_rad_03",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Deteksi Dini & Pembinaan Berjenjang)",
    question:
      "Anda menghadiri diskusi sore di luar kantor atas undangan rekan satu bidang yang biasanya sangat membantu pekerjaan Anda. Di tengah acara, pembicara mulai menilai Pancasila tidak relevan dan mengajak hadirin menolak aturan pemerintah yang dianggap bertentangan dengan tafsir kelompoknya. Langkah paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Berpamitan keluar ruangan dengan wajar agar bisa meluruskan komitmen kebangsaan rekan sekaligus mengabarkan hal itu ke atasan." },
      { id: "b", text: "Menyela pemaparan pembicara dengan sanggahan lantang di hadapan seluruh hadirin agar sikap anti-negara terbantahkan jelas." },
      { id: "c", text: "Mengikuti rangkaian acara sampai penutupan demi menghormati tuan rumah serta menyerahkan penilaian materi ke tiap peserta." },
      { id: "d", text: "Meninggalkan pertemuan lebih awal dengan sopan kemudian mengajak rekan pengundang berbicara pribadi soal kewajiban pegawai." },
      { id: "e", text: "Tetap menyimak pemaparan dari kursi belakang sambil mencatat poin paparan menyimpang tersebut sebagai catatan pribadi saja." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Tegas menarik diri dari propaganda anti-Pancasila tanpa kericuhan, meluruskan rekan secara persuasif, dan mengaktifkan pelaporan dini. Poin 4 (D): Sikap pribadi dan nasihat kepada rekan sudah baik, namun belum mengaktifkan mekanisme kewaspadaan kelembagaan bagi pegawai lain. Poin 3 (E): Terlalu pasif bertahan di dalam forum bermuatan penolakan dasar negara tanpa menyatakan sikap maupun eskalasi pembinaan. Poin 2 (B): Konfrontasi terbuka di forum tertutup berisiko memicu kericuhan dan membahayakan keselamatan tanpa menghasilkan pembinaan efektif. Poin 1 (C): Bertahan hingga akhir atas nama kesopanan melemahkan ketegasan ASN terhadap ajakan menentang dasar negara dan hukum yang sah.",
  },
  {
    id: "cpns26_tkp_rad_04",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Kajian Tertutup Bernada Intoleran",
    question:
      "Anda diundang menghadiri diskusi rutin di luar kantor oleh rekan satu unit. Di tengah pertemuan, pembicara mulai menjelekkan dasar negara Pancasila dan menyarankan peserta memandang pemerintah sebagai pihak yang harus dilawan. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Tetap duduk di barisan belakang mencatat poin paparan yang menyimpang sebagai bahan pertimbangan pribadi sepulang dari pertemuan." },
      { id: "b", text: "Meninggalkan forum secara tertib untuk meluruskan kesetiaan Pancasila kepada rekan, lalu melapor resmi ke pimpinan guna deteksi dini." },
      { id: "c", text: "Berpamitan keluar lebih awal secara wajar lalu menasihati rekan pengundang mengenai kewajiban menjaga kesetiaan terhadap dasar negara." },
      { id: "d", text: "Mengikuti rangkaian diskusi sampai penutupan demi menghormati tuan rumah karena penilaian materi menjadi tanggung jawab tiap hadirin." },
      { id: "e", text: "Menyela pemaparan pembicara dengan bantahan keras di hadapan seluruh peserta demi menegaskan penolakan atas narasi anti-pemerintah." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 4, d: 1, e: 2 },
    discussion:
      "Poin 5 (B): Tegas menolak forum anti-Pancasila tanpa kericuhan, meluruskan komitmen kebangsaan rekan, dan mengaktifkan pelaporan dini kepada pimpinan sesuai SKB ASN. Poin 4 (C): Sikap pribadi dan nasihat kepada rekan sudah tepat, namun belum mengaktifkan deteksi dini kelembagaan guna melindungi pegawai lain. Poin 3 (A): Bersikap pasif tetap bertahan di forum bermuatan anti-Pancasila tanpa menyatakan penolakan maupun melakukan eskalasi. Poin 2 (E): Debat konfrontatif di forum tertutup berisiko memicu ketegangan fisik serta mengancam keselamatan pribadi tanpa hasil pembinaan. Poin 1 (D): Menghindar dari ketegasan terhadap propaganda perlawanan pada negara dengan dalih menjaga kesopanan pertemuan.",
  },
  {
    id: "cpns26_tkp_rad_05",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Kebebasan Keyakinan & Kepemimpinan Inklusif)",
    question:
      "Dalam penyusunan jadwal regu piket layanan selama masa libur panjang hari besar keagamaan, sebagian pegawai mengusulkan regu piket dikelompokkan berdasarkan kesamaan keyakinan agar koordinasi dan jadwal ibadah lebih mudah diatur. Anda bertugas merancang draf jadwal piket unit. Keputusan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menerima usulan pengelompokan regu berdasarkan kesamaan keyakinan agar koordinasi kehadiran tiap regu berjalan praktis." },
      { id: "b", text: "Menyusun regu piket campuran sesuai keahlian tiap loket layanan, lalu mengatur jeda istirahat seragam bagi semua staf." },
      { id: "c", text: "Menegur pengusul skema pemisahan regu secara terbuka saat rapat jadwal, lalu mewajibkan pakta tertulis sebelum masuk piket." },
      { id: "d", text: "Menyusun regu piket lintas latar belakang secara seimbang dengan pengaturan giliran waktu ibadah yang adil bagi petugas." },
      { id: "e", text: "Mengajukan dua rancangan jadwal tertulis kepada pimpinan unit sebagai pembanding supaya pilihan skema diputus atasan." },
    ],
    correct: "d",
    scores: { a: 1, b: 4, c: 2, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Memadukan pembauran kerja lintas latar belakang dengan pengaturan giliran ibadah dan hari raya yang akomodatif serta adil. Poin 4 (B): Menjaga komposisi tim inklusif berbasis kompetensi, namun belum merancang kelonggaran jadwal ibadah khusus hari raya secara rinci. Poin 3 (E): Menunjukkan sikap hati-hati terhadap pimpinan, tetapi belum memberikan rekomendasi prinsipil menolak segregasi kerja berbasis keyakinan. Poin 2 (C): Pendekatan formalistik yang kaku dan teguran terbuka dapat menimbulkan resistensi rekan meski tujuan dasarnya menjaga persatuan. Poin 1 (A): Mengelompokkan regu kerja berdasarkan kesamaan keyakinan membuka pola eksklusivisme dan melemahkan kohesi lintas latar belakang.",
  },
  {
    id: "cpns26_tkp_rad_06",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Mediasi Konflik & Penolakan Kekerasan)",
    question:
      "Di kecamatan tempat Anda bertugas sebagai staf tata pemerintahan, selebaran tanpa penulis memicu ketegangan warga soal rencana renovasi rumah ibadah kelompok minoritas meski izin resminya telah sah diterbitkan. Sebagian warga menuntut pengerjaan dihentikan segera. Peran paling tepat Anda bersama pimpinan adalah ...",
    options: [
      { id: "a", text: "Meminta panitia renovasi menunda pengerjaan bangunan sementara waktu sampai keberatan warga sekitar mereda sendiri." },
      { id: "b", text: "Mempertemukan tokoh lintas iman beserta pengurus forum kerukunan berdasar izin sah, kemudian meluruskan isu selebaran." },
      { id: "c", text: "Mengumpulkan salinan selebaran beserta berkas izin bangunan secara rapi, lalu meneruskan laporan lengkap kepada pimpinan." },
      { id: "d", text: "Mengedarkan salinan ringkasan aturan perizinan bangunan ke pengurus wilayah supaya warga mencermati ketentuan resmi." },
      { id: "e", text: "Memercayakan penyelesaian kesalahpahaman warga kepada pengurus lingkungan setempat sembari menunggu undangan resmi." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Mengedepankan mediasi konstitusional bersama FKUB berbasis kepastian hukum izin dan mengklarifikasi provokasi anonim secara transparan. Poin 4 (C): Dokumentasi dan eskalasi struktural sudah tertib, tetapi kurang inisiatif fasilitasi dialog cepat di tingkat kecamatan. Poin 3 (D): Formal menyebarkan regulasi tertulis, namun belum menjembatani kecurigaan warga melalui pertemuan dialogis. Poin 2 (A): Menghentikan kegiatan ibadah yang telah mengantongi izin sah tanpa dasar pelanggaran justru mencederai kepastian hukum warga. Poin 1 (E): Pasif menyerahkan potensi konflik bernuansa keyakinan kepada warga tanpa kehadiran negara sebagai fasilitator kerukunan.",
  },
  {
    id: "cpns26_tkp_rad_07",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Moderasi Ruang Digital Kerja)",
    question:
      "Saat Anda mendampingi persiapan sosialisasi layanan vaksinasi dan bantuan digital di balai desa, beredar rekaman suara hoaks di grup pesan warga yang menyebut program tersebut bertujuan melemahkan keyakinan agama lokal. Beberapa warga mulai datang mempertanyakan agenda acara. Langkah paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menunda jadwal sosialisasi ke pekan depan demi ketenangan warga sehingga pelurusan rumor diserahkan ke pengurus desa." },
      { id: "b", text: "Menyusun laporan situasi lapangan secara rinci ke kepala kecamatan, lalu meminta bantuan pengamanan sebelum acara dimulai." },
      { id: "c", text: "Membatasi kehadiran sosialisasi khusus bagi perangkat desa saja supaya risalah pertemuan berlangsung bebas perdebatan." },
      { id: "d", text: "Menggandeng tokoh agama dan perangkat desa memaparkan fakta program terbuka seraya menjawab keraguan warga pakai bukti." },
      { id: "e", text: "Tetap membawakan paparan sesuai bahan presentasi dinas yang tersedia, lalu mengarahkan warga mengecek situs kementerian." },
    ],
    correct: "d",
    scores: { a: 1, b: 4, c: 2, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Kontra-narasi paling efektif melalui kolaborasi tokoh lokal terpercaya dan dialog data resmi yang menenangkan kegelisahan warga. Poin 4 (B): Koordinasi kewaspadaan lapangan tertib, namun komunikasi publik dialogis tetap menjadi tugas utama pelaksana sosialisasi. Poin 3 (E): Penyampaian satu arah sesuai materi baku kurang menyentuh akar kekhawatiran warga yang terpapar rumor sensitif. Poin 2 (C): Membatasi akses masyarakat umum dalam forum sosialisasi justru memperkuat kecurigaan warga terhadap keterbukaan program negara. Poin 1 (A): Menyerahkan penanganan disinformasi program pemerintah sepenuhnya kepada desa tanpa pendampingan klarifikasi aktif.",
  },
  {
    id: "cpns26_tkp_rad_08",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Netralitas & Polarisasi Politik)",
    question:
      "Usai jam pulang kerja, beberapa rekan satu seksi mengajak Anda berfoto bersama di selasar gedung instansi sambil mengangkat gestur jari salah satu pasangan calon kepala daerah untuk diunggah ke media sosial pribadi. Mereka berdalih kegiatan dilakukan di luar jam dinas. Langkah paling tepat yang Anda lakukan adalah ...",
    options: [
      { id: "a", text: "Menyarankan rekan membatalkan foto gestur calon di selasar gedung kantor dan mengingatkan batas sikap pegawai negeri." },
      { id: "b", text: "Menyampaikan izin pamit pulang lebih awal dari selasar gedung agar diri sendiri tidak ikut terekam dalam swafoto dukungan." },
      { id: "c", text: "Memotret aktivitas rekan tersebut dari kejauhan di selasar untuk diteruskan ke forum lintas bidang sebagai bahan pengingat." },
      { id: "d", text: "Menjelaskan larangan memakai atribut politik di gedung kantor, lalu menyarankan foto tersebut diambil di luar area kerja." },
      { id: "e", text: "Ikut berdiri di sisi pinggir tanpa mengangkat gestur angka supaya pengunggah tetap menjaga jarak dari nama akun kantor." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 2, d: 3, e: 1 },
    discussion:
      "Poin 5 (A): Menegakkan netralitas ASN secara tegas dan santun sekaligus mencegah rekan melanggar aturan fasilitas negara serta gestur partisan. Poin 4 (B): Menjaga integritas pribadi dengan menghindari keterlibatan partisan, namun belum mengingatkan rekan satu seksi tentang risiko disiplinnya. Poin 3 (D): Mengingatkan larangan area kantor, tetapi keliru karena ASN tetap terikat kewajiban netralitas bahkan di luar jam dinas dan luar gedung. Poin 2 (C): Mempublikasikan pelanggaran rekan ke forum luas tanpa klarifikasi atau saluran resmi memperkeruh suasana kerja dan tidak prosedural. Poin 1 (E): Tetap hadir dalam dokumentasi bernuansa dukungan politik berpotensi menimbulkan persepsi keberpihakan aparatur di ruang publik.",
  },
  {
    id: "cpns26_tkp_rad_09",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Kurasi Program & Narasi Publik)",
    question:
      "Anda ditunjuk menjadi sekretaris panitia pembinaan rohani bulanan kantor. Seorang anggota panitia mengusulkan penceramah populer yang rekaman ceramahnya di ruang publik kerap merendahkan pemeluk keyakinan lain dan mempertanyakan Pancasila, dengan alasan kehadiran peserta pasti ramai. Keputusan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menyerahkan catatan faktual rekam jejak ceramah tokoh tersebut secara tertulis kepada ketua panitia agar tidak dijadwalkan." },
      { id: "b", text: "Menyetujui undangan tokoh populer tersebut demi tingginya partisipasi peserta agar pengawasan materi diatur oleh moderator." },
      { id: "c", text: "Menyampaikan bantahan tegas di grup panitia serta meminta ketua mencabut hak pengusulan anggota itu pada periode sekarang." },
      { id: "d", text: "Menyampaikan kriteria narasumber pembinaan pegawai yang merawat persatuan supaya panitia memilih daftar pengganti kredibel." },
      { id: "e", text: "Menempatkan nama usulan tersebut di daftar cadangan sementara untuk menunggu arahan pembina kerohanian di rapat panitia." },
    ],
    correct: "d",
    scores: { a: 4, b: 1, c: 2, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Menjaga kurasi narasumber instansi selaras nilai kebangsaan secara santun dan solutif dengan menghadirkan alternatif penceramah kredibel. Poin 4 (A): Berhasil mencegah penceramah intoleran tampil di acara resmi, tetapi belum memberi edukasi dialogis maupun alternatif pengganti. Poin 3 (E): Kompromi administratif yang masih menyisakan peluang panggung resmi kantor bagi penceramah berpandangan memecah belah. Poin 2 (C): Sanksi personal dan teguran terbuka di grup panitia berisiko menimbulkan konflik internal tanpa menyentuh edukasi kriteria kurasi. Poin 1 (B): Mengorbankan prinsip kehati-hatian ideologis acara instansi demi popularitas pembicara dan menyerahkan risiko pada moderator.",
  },
  {
    id: "cpns26_tkp_rad_10",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Moderasi Ruang Digital Kerja)",
    question:
      "Layar televisi informasi di ruang tunggu kantor cabang menampilkan unggahan gambar bernuansa kebencian antargolongan selama sepuluh menit karena akun folder tayangan bersama masih terhubung ke ponsel staf lama yang sudah mutasi bulan lalu. Beberapa pemohon di ruang tunggu mulai memotret layar tersebut. Langkah paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Meminta petugas keamanan mematikan stop kontak utama televisi ruang tunggu seharian supaya kegaduhan pengunjung lekas mereda." },
      { id: "b", text: "Menyampaikan permohonan maaf terbuka di meja informasi, lalu berjanji mengusut penyusup layar pada rapat Senin depan." },
      { id: "c", text: "Memutus tautan folder tayangan ruang tunggu seketika dalam memperbarui kata sandi akun unit maupun layar monitor lobi." },
      { id: "d", text: "Menghubungi staf mutasi via pesan pribadi, lalu memintanya menghapus tautan gambar layar tunggu dari perangkat ponselnya." },
      { id: "e", text: "Mengalihkan siaran layar televisi lobi menjadi siaran berita stasiun televisi nasional hingga akhir jam layanan hari ini." },
    ],
    correct: "c",
    scores: { a: 2, b: 3, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Langsung memutus sumber paparan konten intoleran pada aset digital publik, menutup celah tata kelola kredensial staf mutasi secara sistemik, dan memberi klarifikasi wajar tanpa kepanikan. Poin 4 (D): Berinisiatif menghubungi staf lama secara cepat, namun bergantung pada respons individu mutasi padahal akses akun seharusnya dikendalikan penuh oleh unit. Poin 3 (B): Sekadar meminta maaf menunda penyelesaian teknis. Poin 2 (A): Mematikan layanan informasi sehari penuh. Poin 1 (E): Menutup masalah dengan ganti saluran tanpa mencabut akses folder.",
  },
  {
    id: "cpns26_tkp_rad_11",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Deteksi Dini & Pembinaan Berjenjang)",
    question:
      "Seorang teknisi bengkel balai pelatihan kerja yang belakangan makin menutup diri dari pergaulan ruang makan pegawai kedapatan mencetak puluhan lembar buletin daring berisi ajakan menolak seluruh legitimasi hukum negara di mesin cetak bersama bengkel pada jam istirahat siang. Beberapa peserta pelatihan melihat lembaran cetakan tersebut tergeletak di meja cetak. Tindakan tepat Anda adalah ...",
    options: [
      { id: "a", text: "Membuang langsung tumpukan cetakan tersebut ke tempat sampah bengkel sebelum kepala balai maupun pengawas daerah melihatnya." },
      { id: "b", text: "Mengamankan semua lembar cetakan itu supaya tidak terbaca peserta dalam pelaporan berjenjang menuju pembinaan terstruktur." },
      { id: "c", text: "Menegur keras teknisi bengkel itu di depan pegawai ruang cetak supaya ia paham kesalahan memakai fasilitas cetak kantor." },
      { id: "d", text: "Mengajak kepala bengkel mengganti kata sandi mesin cetak bersama dengan memasang kartu akses tiap pegawai di ruangan itu." },
      { id: "e", text: "Membiarkan pegawai itu menyimpan buletinnya sendiri asalkan seluruh lembaran tidak dibagikan ke siswa peserta pelatihan." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (B): Mengamankan dampak langsung terhadap peserta pelatihan lewat penarikan materi ekstrem tanpa menciptakan kepanikan serta mengaktifkan prosedur pembinaan ideologi berjenjang. Poin 4 (D): Cekatan mengamankan akses mesin cetak umum agar tidak disalahgunakan kembali, namun melewatkan proses klarifikasi dan pembinaan pegawai terpapar. Poin 3 (C): Teguran keras terbuka di ruang cetak memicu sikap defensif dan menutup peluang pembinaan mendalam. Poin 2 (E): Membiarkan penyebaran paham anti-negara di fasilitas kantor. Poin 1 (A): Menghilangkan barang bukti.",
  },
  {
    id: "cpns26_tkp_rad_12",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Mediasi Konflik & Penolakan Kekerasan)",
    question:
      "Di wilayah binaan kelurahan tempat Anda bertugas, sekelompok warga merencanakan aksi pengusiran paksa terhadap keluarga penyewa rumah yang menjalankan kebiasaan ibadah berbeda secara tertutup di dalam kediamannya. Ketegangan diperkirakan memuncak malam nanti. Langkah paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Mendatangi kelompok warga tersebut sendirian sore hari guna melarang rencana aksi mereka serta menuntut tanggung jawab hukum." },
      { id: "b", text: "Menyerahkan penyelesaian persoalan ketetanggaan tersebut kepada pemilik kontrakan sebelum ketegangan warga memuncak." },
      { id: "c", text: "Melaporkan rencana aksi warga tersebut kepada aparat kepolisian setempat agar penjagaan keamanan sekitar rumah diperkuat." },
      { id: "d", text: "Meminta lurah bersama aparat keamanan segera memfasilitasi pertemuan tokoh warga agar rencana main hakim sendiri dicegah." },
      { id: "e", text: "Mengirimkan imbauan tertulis lewat grup pengurus wilayah mengenai kewajiban menjaga ketertiban bersama di lingkungan." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 4, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Menggabungkan perlindungan hukum cepat bersama aparat keamanan dengan mediasi tokoh masyarakat untuk menolak segala bentuk pemaksaan. Poin 4 (C): Cepat mengamankan potensi ancaman fisik warga, namun belum menggerakkan dialog tokoh masyarakat untuk meredam akar ketegangan. Poin 3 (E): Imbauan tertulis satu arah kurang memadai menghadapi rencana pengusiran paksa yang berpotensi memuncak dalam hitungan jam. Poin 2 (A): Tindakan konfrontatif sendirian tanpa koordinasi aparat berisiko memicu eskalasi emosi massa dan membahayakan keselamatan petugas. Poin 1 (B): Memperlakukan ancaman pengusiran paksa berbasis keyakinan sebagai urusan privat pemilik rumah melemahkan perlindungan hak warga.",
  },
  {
    id: "cpns26_tkp_rad_13",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Deteksi Dini & Pembinaan Berjenjang)",
    question:
      "Pembina asrama pelatihan pegawai melaporkan bahwa seorang peserta prajabatan menyimpan pamflet ajakan tidak menghormat bendera negara di lemarinya dan mulai mengajak dua teman sekamarnya tidak mengikuti kegiatan apel kebangsaan besok pagi karena dianggap tidak sesuai dengan keyakinan kelompok barunya. Sebagai penanggung jawab penyelenggaraan pelatihan, sikap tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menggeledah seluruh kamar peserta asrama malam ini, lalu menyita barang cetakan terlarang secara resmi sebelum apel besok." },
      { id: "b", text: "Mengeluarkan peserta tersebut dari daftar kepesertaan pelatihan besok pagi supaya paham eksklusifnya tidak meluas di asrama." },
      { id: "c", text: "Mengamankan pamflet ajakan tersebut untuk memanggil peserta berdiskusi terarah bersama pembina wawasan kebangsaan daerah." },
      { id: "d", text: "Memindahkan kedua teman sekamar ke kamar asrama lain supaya mereka aman dari pengaruh ajakan peserta bermasalah tersebut." },
      { id: "e", text: "Mengingatkan seluruh penghuni asrama melalui pengeras suara agar tidak melanggar disiplin tata tertib apel pagi esok hari." },
    ],
    correct: "c",
    scores: { a: 2, b: 3, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Menangani paparan intoleransi pra-jabatan secara sistematis lewat pengamanan bahan sebaran, klarifikasi dialogis empat mata, dan pembinaan berjenjang bersama pembina ideologi yang berwenang. Poin 4 (D): Sigap melindungi peserta lain dengan memindah kamar, namun membiarkan peserta terpapar tidak terdeteksi dan tidak terbina lebih dalam. Poin 3 (B): Pengeluaran mendadak tanpa mekanisme klarifikasi dan pembinaan melewatkan peluang rehabilitasi ideologi. Poin 2 (A): Penggeledahan massal memicu ketegangan asrama. Poin 1 (E): Peringatan umum tidak menyentuh akar paparan.",
  },
  {
    id: "cpns26_tkp_rad_14",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Deteksi Dini & Pembinaan Berjenjang)",
    question:
      "Anda mendapati unggahan publik seorang pegawai baru di akun media sosial yang menampilkan seragam dinas serta kutipan yang membenarkan tindakan kekerasan bermotif ideologi terhadap pihak berbeda pandangan. Pegawai tersebut belum lama bergabung di tim Anda. Tindakan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menghubungi pegawai tersebut secara pribadi menjelaskan risiko hukum, lalu memintanya segera menurunkan konten itu." },
      { id: "b", text: "Menulis komentar sanggahan keras pada unggahan akun media sosial pegawai tersebut untuk mengajak rekan menyuarakannya." },
      { id: "c", text: "Membagikan tautan surat edaran etika media sosial bagi seluruh staf unit, lalu mengingatkan pentingnya menjaga nama baik." },
      { id: "d", text: "Memercayakan pengawasan aktivitas media sosial pegawai kepada unit kehumasan pusat sembari menuntaskan target harian." },
      { id: "e", text: "Mengarsipkan bukti unggahan untuk meminta pegawai menarik konten secara pribadi dan meneruskan laporan pengawasan." },
    ],
    correct: "e",
    scores: { a: 4, b: 2, c: 3, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Mendokumentasikan bukti secara akuntabel, mendorong penghentian cepat narasi kekerasan, dan menempuh pembinaan pengawasan internal. Poin 4 (A): Pendekatan personal berniat baik dan cepat, tetapi pembenaran kekerasan ideologis dengan atribut dinas tetap wajib dilaporkan resmi. Poin 3 (C): Formal menyampaikan regulasi umum, namun tidak menyentuh pelanggaran berat yang sudah mencatut identitas lembaga secara langsung. Poin 2 (B): Perdebatan terbuka di kolom komentar justru memperluas jangkauan algoritma konten kekerasan sekaligus menurunkan wibawa instansi. Poin 1 (D): Melepas kewajiban deteksi dini sesama ASN terhadap konten pembenaran kekerasan yang mencantumkan identitas instansi.",
  },
  {
    id: "cpns26_tkp_rad_15",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Moderasi Ruang Digital Kerja)",
    question:
      "Seorang staf pelayanan masyarakat mengunggah ajakan boikot dan penolakan perizinan tempat ibadah komunitas lain pada cerita WhatsApp akun telepon kantor yang nomornya disebar resmi kepada warga di papan informasi loket kecamatan sebagai kanal konsultasi perizinan warga. Langkah paling tepat Anda ambil adalah ...",
    options: [
      { id: "a", text: "Menunggu masa tayang cerita akun pesan berakhir otomatis setelah dua puluh empat jam karena isinya dianggap opini pribadi." },
      { id: "b", text: "Mengingatkan staf tersebut agar memisahkan nomor pribadi dari akun layanan sebelum menghapus unggahan cerita secara mandiri." },
      { id: "c", text: "Memerintahkan staf menghapus status provokatif itu seketika, lalu menetapkan etika penggunaan akun dinas beserta pembinaan." },
      { id: "d", text: "Menjelaskan kepada pemohon yang bertanya secara resmi, lalu memisahkan status WhatsApp pribadi dari kantor kecamatan." },
      { id: "e", text: "Mengganti nomor kontak WhatsApp layanan loket dengan nomor baru di papan pengumuman tanpa memanggil pembuat unggahan cerita." },
    ],
    correct: "c",
    scores: { a: 1, b: 4, c: 5, d: 3, e: 2 },
    discussion:
      "Poin 5 (C): Langsung memutus paparan pesan intoleran yang mencemari kanal resmi instansi sekaligus membenahi tata kelola akun kerja dan membina pegawai agar batas sikap netral aparatur negara jelas. Poin 4 (B): Cepat mendorong penghapusan pribadi, namun menyerahkan kendali konten akun layanan resmi sepenuhnya kepada staf tanpa aturan baku tertulis berisiko berulang. Poin 3 (D): Klarifikasi defensif tanpa menurunkan status bermasalah. Poin 2 (E): Ganti nomor baru mengabaikan pembinaan staf. Poin 1 (A): Membiarkan konten kebencian di kanal negara 24 jam.",
  },
  {
    id: "cpns26_tkp_rad_16",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Kebebasan Keyakinan & Kepemimpinan Inklusif)",
    question:
      "Pada rapat evaluasi bantuan rehabilitasi rumah tidak layak huni di kecamatan binaan, panitia desa berencana hanya mengusulkan warga dari satu kelompok keyakinan mayoritas dusun sebagai penerima tahun ini karena khawatir proses verifikasi lapangan menuai protes tokoh lingkungan bila memasukkan warga berkeyakinan berbeda. Sebagai koordinator kecamatan, langkah Anda adalah ...",
    options: [
      { id: "a", text: "Menyetujui daftar usulan desa tahun ini terlebih dahulu agar serapan bantuan perumahan kecamatan tidak terlambat selesai." },
      { id: "b", text: "Menambahkan satu atau dua nama warga minoritas ke dalam daftar cadangan akhir apabila nantinya ada kuota sisa bantuan." },
      { id: "c", text: "Mengajak kepala desa bersama panitia maupun tokoh dusun menelaah ulang syarat objektif di penyaluran bantuan warga miskin." },
      { id: "d", text: "Meminta panitia desa mengganti format daftar penerima ke kode angka anonim untuk melanjutkan verifikasi data warga bersama." },
      { id: "e", text: "Menjelaskan kepada pengurus lingkungan bahwa penyaluran dana sosial kabupaten diawasi langsung oleh verifikator provinsi." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Memastikan kepemimpinan layanan publik inklusif yang menolak diskriminasi terselubung melalui dialog langsung bersama aparat desa dan tokoh warga guna memulihkan kriteria objektif kelayakan warga miskin. Poin 4 (D): Taktis menyamarkan identitas lewat kode angka, tetapi menghindari edukasi keterbukaan warga atas kesetaraan hak tanpa memandang keyakinan. Poin 3 (E): Menakuti lewat audit provinsi tanpa membangun konsensus keadilan di desa. Poin 2 (B): Menaruh minoritas pada daftar cadangan sisa. Poin 1 (A): Membiarkan diskriminasi terbuka atas anggaran negara.",
  },
  {
    id: "cpns26_tkp_rad_17",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Netralitas & Polarisasi Politik)",
    question:
      "Menjelang masa kampanye pemilihan umum, dua staf di meja pelayanan administrasi terpadu secara terbuka menempelkan stiker bernomor urut partai politik berbeda pada sampul map berkas kerjanya dan beberapa kali melontarkan sindiran pilihan politik di hadapan pemohon yang sedang mengantre verifikasi KTP. Sikap tepat Anda adalah ...",
    options: [
      { id: "a", text: "Mengimbau kedua staf menyimpan map pribadi berstiker partai di dalam laci meja selama jam pelayanan tatap muka warga." },
      { id: "b", text: "Mengajak keduanya memindahkan perbedaan pandangan ke grup pesan di luar ruang kerja, sambil menjaga suasana antrean tetap aman." },
      { id: "c", text: "Mengingatkan keduanya untuk tidak membahas politik saat melayani warga serta menukar map berstiker dengan map polos kantor." },
      { id: "d", text: "Mengumumkan imbauan netralitas politik secara umum pada apel pagi Senin tanpa memanggil dua staf tersebut secara khusus." },
      { id: "e", text: "Menarik map beratribut politik seketika dengan mengingatkan netralitas ASN dalam melayani seluruh masyarakat berimbang." },
    ],
    correct: "e",
    scores: { a: 3, b: 2, c: 4, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Menghentikan segera visualisasi partisan di meja layanan publik sekaligus menanamkan pemahaman netralitas ASN sebagai pelayan semua warga tanpa memihak golongan elektoral. Poin 4 (C): Sigap mengamankan map stiker dan melarang perdebatan di hadapan warga, namun berhenti pada teguran teknis tanpa memperkuat kesadaran prinsip netralitas aparatur. Poin 3 (A): Menyimpan di laci masih memelihara atribut partisan dalam lingkungan kerja. Poin 2 (B): Membiarkan polarisasi berlanjut. Poin 1 (D): Imbauan umum tidak menghentikan tindakan langsung di loket.",
  },
  {
    id: "cpns26_tkp_rad_18",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Ajakan Memboikot Kebijakan Negara",
    question:
      "Sebuah akun anonim di forum daring ASN mengajak pegawai di seluruh kementerian melakukan sabotase layanan publik selama satu hari sebagai protes ideologis terhadap sistem konstitusi negara. Respons paling tepat bagi seorang ASN adalah:",
    options: [
      { id: "a", text: "Menjaga kedisiplinan kerja pribadi dengan tetap hadir melayani warga secara penuh sepanjang hari sesuai target kinerja yang telah ditetapkan." },
      { id: "b", text: "Mengandalkan pengelola forum daring menertibkan unggahan tersebut karena identitas asli pemilik akun anonim itu belum teridentifikasi." },
      { id: "c", text: "Menuliskan sanggahan singkat secara santun, mengingatkan aturan profesional dan resmi, lalu menutup diskusi di kolom komentar forum daring." },
      { id: "d", text: "Mengajak seluruh rekan satu bidang keluar serentak dari berbagai forum daring ASN agar tidak terpapar isu yang mengganggu konsentrasi tugas." },
      { id: "e", text: "Menolak seruan sabotase dengan tetap melayani masyarakat secara penuh sembari melaporkan akun anonim provokatif itu ke saluran pengawasan kepegawaian." },
    ],
    correct: "e",
    scores: { a: 4, b: 1, c: 3, d: 2, e: 5 },
    discussion:
      "Poin 5 (E): Meneguhkan kesetiaan pada konstitusi, menjaga keberlangsungan layanan publik, dan aktif melaporkan ancaman sabotase melalui kanal pengawasan resmi. Poin 4 (A): Integritas kerja pribadi sudah baik, tetapi belum mencegah meluasnya ajakan sabotase melalui pelaporan akun provokator. Poin 3 (C): Memberi tanggapan normatif di kolom komentar, namun belum menempuh pengamanan kelembagaan atas ancaman sabotase layanan negara. Poin 2 (D): Reaksi defensif memutus kanal jejaring kolaborasi ASN secara sepihak tanpa melaporkan sumber ancaman provokatif. Poin 1 (B): Menyerahkan ancaman sabotase layanan publik sepenuhnya pada pihak luar tanpa eskalasi internal instansi.",
  },
  {
    id: "cpns26_tkp_rad_19",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Moderasi Ruang Digital Kerja)",
    question:
      "Pada kanal buletin digital internal instansi yang memuat liputan festival budaya daerah, seorang pegawai menuliskan komentar bernada merendahkan tradisi suku tertentu serta mengajak staf lain tidak mendukung agenda pelestarian budaya lokal. Pengelola kanal belum membaca unggahan tersebut. Langkah paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menuliskan tanggapan positif soal manfaat keberagaman budaya lokal di bawah berita tanpa menyinggung komentar rekan tersebut." },
      { id: "b", text: "Membalas komentar rekan itu dengan kecaman terbuka pada kolom buletin supaya pegawai lain mengetahui perilaku intolerannya." },
      { id: "c", text: "Memilih membaca liputan budaya lainnya di portal internal dan menyerahkan pengawasan kolom komentar penuh kepada tim humas." },
      { id: "d", text: "Menyimpan tangkapan layar komentar tersebut lalu melaporkannya langsung kepada pengelola buletin internal agar segera ditinjau." },
      { id: "e", text: "Menghubungi rekan pengomentar secara langsung sebelum menyampaikan catatan tertulis kepada pengelola buletin kantor." },
    ],
    correct: "e",
    scores: { a: 3, b: 2, c: 1, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menyatukan pendekatan dialog personal yang menyejukkan dengan moderasi prosedural kanal internal tanpa memperluas polemik publik. Poin 4 (D): Cepat dan tertib melalui jalur pengelola kanal resmi, tetapi belum menempuh upaya persuasif personal kepada rekan kerja. Poin 3 (A): Berniat baik membawa narasi positif, namun tidak menghentikan komentar merendahkan suku yang tetap terbaca seluruh pegawai. Poin 2 (B): Berdebat terbuka dengan kecaman di kolom komentar justru memicu kegaduhan ruang internal dan memperuncing polarisasi staf. Poin 1 (C): Terlalu pasif terhadap narasi merendahkan keberagaman suku di media resmi instansi dengan menyerahkan semuanya ke humas.",
  },
  {
    id: "cpns26_tkp_rad_20",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Mediasi Konflik & Penolakan Kekerasan)",
    question:
      "Ratusan warga tersulut kabar bohong di grup pesan instan berkumpul di sekitar bengkel kerajinan kayu milik warga pendatang sambil mengancam membongkar paksa gudang bahan baku mereka malam ini karena menuduh usaha tersebut membuang limbah beracun ke sumur kampung tanpa pernah dilakukan uji laboratorium resmi. Sebagai aparat wilayah kecamatan, tindakan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Meminta pemilik bengkel kayu menutup sementara seluruh gerbang usahanya dan mengungsi ke luar kota sampai massa pulang ke rumah." },
      { id: "b", text: "Mengeluarkan imbauan tertulis lewat pengurus RT agar warga menahan emosi sambil menunggu rapat balai desa pekan depan." },
      { id: "c", text: "Mengajak tokoh warga mengecek sampel sumur ke dinas kesehatan besok untuk menjaga suasana lokasi gudang malam hari ini." },
      { id: "d", text: "Mengimbau pengelola bengkel mengganti biaya pembersihan sumur kampung secara sukarela guna meredam amarah warga malam ini." },
      { id: "e", text: "Membuat posko mediasi cepat di lokasi bersama aparat berwajib untuk membantah hoaks berbasis uji sumur, lalu mencegah bentrok." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 4, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Hadir seketika mencegah kekerasan main hakim sendiri lewat mediasi langsung yang transparan berbasis rencana uji laboratorium faktual dengan pengamanan aparat sehingga kelompok minoritas pendatang terlindungi hukum. Poin 4 (C): Sigap menjaga keamanan gudang dan menjanjikan uji besok, namun tidak memfasilitasi komunikasi terbuka di lokasi untuk memadamkan hoaks malam itu juga. Poin 3 (D): Menekan pihak tak bersalah membayar ganti rugi hoaks membenarkan intimidasi massa. Poin 2 (B): Menunggu pekan depan terlalu lambat menghadapi ancaman malam ini. Poin 1 (A): Mengorbankan hak warga mencari nafkah aman.",
  },
  {
    id: "cpns26_tkp_rad_21",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Kurasi Program & Narasi Publik)",
    question:
      "Saat mendata ratusan buku hibah perusahaan swasta untuk perpustakaan umum daerah, Anda menemukan beberapa judul cerita anak yang memuat narasi merendahkan suku tertentu serta membenarkan kekerasan terhadap pihak berbeda pandangan. Donatur merupakan mitra rutin kegiatan literasi daerah. Tindakan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menempatkan seluruh buku hibah sesuai daftar serah terima pada katalog umum tanpa mencampuri pilihan bacaan pendamping." },
      { id: "b", text: "Memindahkan buku tersebut ke ruang koleksi peneliti dewasa saja dengan tambahan catatan pengawasan ketat petugas." },
      { id: "c", text: "Mengembalikan seluruh paket hibah termasuk judul layak baca kepada donatur supaya kemitraan literasi dihentikan dulu." },
      { id: "d", text: "Mengarantina judul bermasalah sesuai pedoman kurasi perpustakaan seraya menyusun berita acara laporan kepada pimpinan." },
      { id: "e", text: "Menyisihkan beberapa judul bermasalah dari rak bacaan anak secara cermat, lalu menyimpannya rapat di gudang tertutup." },
    ],
    correct: "d",
    scores: { a: 1, b: 3, c: 2, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Melindungi anak dari konten intoleran melalui SOP kurasi, akuntabilitas berita acara kepada pimpinan, dan komunikasi proporsional ke donatur. Poin 4 (E): Mencegah paparan langsung pada anak, tetapi belum mendokumentasikan temuan lewat berita acara maupun memberi umpan balik ke donatur. Poin 3 (B): Tampak prosedural, namun tetap mempertahankan materi pembenaran kekerasan di koleksi layanan publik tanpa evaluasi kelayakan isi. Poin 2 (C): Mengembalikan seluruh paket secara reaktif merugikan masyarakat yang membutuhkan judul layak baca lain tanpa kurasi proporsional. Poin 1 (A): Melepas fungsi kurasi literasi perpustakaan publik dengan berlindung pada kelengkapan administrasi pencatatan barang hibah.",
  },
  {
    id: "cpns26_tkp_rad_22",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Deteksi Dini & Pembinaan Berjenjang)",
    question:
      "Pengurus harian koperasi pegawai kantor melaporkan adanya pemotongan iuran sosial anggota secara sepihak oleh oknum bendahara koperasi yang ternyata disalurkan ke kelompok penggalangan dana daring tidak terdaftar resmi, sambil membujuk staf muda ikut rutin menyumbang tanpa tanda terima transparan. Sikap paling tepat Anda ambil adalah ...",
    options: [
      { id: "a", text: "Meminta bagian pengawasan koperasi mengaudit laporan kas akhir tahunan nanti supaya kejelasan aliran iuran sosial tercatat." },
      { id: "b", text: "Mengajak anggota muda koperasi menarik iuran simpanan pribadinya dari keanggotaan supaya tidak ikut menanggung risiko hukum." },
      { id: "c", text: "Menanyakan tujuan penyaluran dana sosial secara pribadi kepada oknum bendahara supaya ia menghentikan pungutan kasnya." },
      { id: "d", text: "Mengamankan bukti potongan kas pengurus sebelum melaporkannya ke pengawas koperasi dalam pembinaan pegawai unit." },
      { id: "e", text: "Menyarankan ketua koperasi menggelar rapat anggota lebih cepat untuk mengganti pengurus bendahara lewat mekanisme resmi." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menangani indikasi pembiayaan kelompok ilegal secara akuntabel dan prosedural dengan mengamankan bukti administratif dan melaporkannya lewat jalur pengawasan berjenjang sebelum staf muda terjerat lebih jauh. Poin 4 (E): Sigap mengganti pengurus melalui forum anggota, namun memutus pelaporan ke pengawas dan pembinaan staf membuka celah penyaluran dana tak terlacak terus berlanjut. Poin 3 (C): Pendekatan informal tanpa arsip pengawasan melemahkan akuntabilitas keuangan. Poin 2 (A): Menunggu akhir tahun membiarkan aliran dana berisiko terus mengalir. Poin 1 (B): Menghindar dengan mundur pribadi.",
  },
  {
    id: "cpns26_tkp_rad_23",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Stigma Negatif terhadap Warga Eks Narapidana Terorisme",
    question:
      "Di wilayah binaan instansi Anda, seorang warga eks narapidana terorisme yang telah menyelesaikan program deradikalisasi resmi dan berikrar setia kepada NKRI datang mengurus izin usaha mikro, namun beberapa warga sekitar memprotes agar berkasnya ditolak. Sikap Anda sebagai petugas pelayanan publik adalah:",
    options: [
      { id: "a", text: "Menangguhkan sementara penerbitan izin usaha mikro pemohon hingga situasi penolakan di lingkungan tempat tinggalnya dinilai mereda." },
      { id: "b", text: "Menjelaskan prosedur penerbitan izin usaha kepada perwakilan warga yang memprotes lalu mencatat keberatan mereka dalam buku laporan loket." },
      { id: "c", text: "Memproses berkas izin usaha pemohon secara adil sesuai aturan hukum sambil berkoordinasi dengan aparat wilayah mengedukasi warga soal reintegrasi." },
      { id: "d", text: "Menunggu pemohon dan pengurus lingkungan berdialog harmonis, mencapai kesepakatan warga secara objektif, serta menyampaikan hasil resmi sebelum berkas diproses." },
      { id: "e", text: "Tetap memproses berkas permohonan sesuai kelengkapan persyaratan hukum yang berlaku sambil menjaga ketertiban jalur antrean di ruang loket." },
    ],
    correct: "c",
    scores: { a: 2, b: 3, c: 5, d: 1, e: 4 },
    discussion:
      "Poin 5 (C): Menegakkan hak pelayanan publik non-diskriminatif bagi warga eks napiter yang berikrar setia NKRI sekaligus berkolaborasi meredam stigma sosial. Poin 4 (E): Patuh pada standar pelayanan non-diskriminatif, namun kurang proaktif merangkul aparat wilayah untuk meredam penolakan warga sekitar. Poin 3 (B): Normatif menyampaikan aturan dan mencatat keluhan, tetapi tidak mendorong edukasi reintegrasi yang menenangkan masyarakat. Poin 2 (A): Penundaan sepihak mencederai kepastian hukum warga yang telah tuntas menjalani deradikalisasi resmi dan berikrar setia NKRI. Poin 1 (D): Menghindar dari mandat layanan negara dengan menggantungkan hak konstitusional warga pada persetujuan sosial di luar aturan hukum.",
  },
  {
    id: "cpns26_tkp_rad_24",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Kebebasan Keyakinan & Kepemimpinan Inklusif)",
    question:
      "Dalam rapat tata kelola gedung kantor, sejumlah pegawai dari berbagai agama mengajukan pemakaian aula untuk peringatan hari besar masing-masing secara bergiliran. Seorang peserta rapat mengusulkan aula diprioritaskan bagi satu kelompok mayoritas saja agar penjadwalan gedung lebih sederhana. Usulan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Mengusulkan aula difokuskan bagi agenda dinas harian kantor sembari menyiapkan ruang alternatif netral bagi semua umat." },
      { id: "b", text: "Menyampaikan teguran keras kepada pengusul di tengah rapat dinas supaya kepala mencatat gagasannya sebagai pelanggaran." },
      { id: "c", text: "Menyarankan kalender pemakaian aula bergiliran sesuai jadwal dinas dengan memastikan seluruh pemeluk agama akses adil." },
      { id: "d", text: "Menyarankan bagian rumah tangga menyusun telaah ketersediaan ruang dahulu, lalu melaporkan hasilnya ke kepala bulan depan." },
      { id: "e", text: "Mengusulkan penentuan prioritas pemakaian aula lewat pemungutan suara terbanyak agar hasilnya berlaku sebagai aturan." },
    ],
    correct: "c",
    scores: { a: 4, b: 2, c: 5, d: 3, e: 1 },
    discussion:
      "Poin 5 (C): Menjamin keadilan akses fasilitas negara bagi semua pemeluk agama secara tertib, terukur, dan menghargai keberagaman pegawai. Poin 4 (A): Menjaga kesetaraan akses lintas agama dengan opsi ruang netral, meski kurang optimal memanfaatkan aula utama secara bergiliran. Poin 3 (D): Tertib prosedural secara kajian, namun menunda penegasan prinsip kesetaraan hak beribadah pegawai di lingkungan kantor. Poin 2 (B): Teguran keras di forum terbuka berpotensi memicu ketegangan personal alih-alih membangun kesepahaman tata kelola inklusif. Poin 1 (E): Menentukan hak beribadah minoritas lewat suara terbanyak bertentangan dengan prinsip keadilan dan kebinekaan instansi publik.",
  },
  {
    id: "cpns26_tkp_rad_25",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Mediasi Konflik & Penolakan Kekerasan)",
    question:
      "Saat banjir bandang melanda wilayah binaan dinas Anda, berbagai organisasi keagamaan dan komunitas adat mendirikan dapur umum bersama. Seorang rekan di tim logistik mengusulkan penyaluran bantuan pemerintah difokuskan ke dapur umum kelompok yang seiman dengannya agar koordinasi lebih cepat. Sikap paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Tetap menyalurkan paket logistik secara proporsional kepada seluruh dapur umum berdasar jumlah pengungsi di wilayah banjir." },
      { id: "b", text: "Menyampaikan prinsip kemanusiaan tanpa sekat identitas supaya logistik terbagi merata ke seluruh dapur umum sesuai posko." },
      { id: "c", text: "Menyerahkan penentuan mitra dapur umum penuh kepada ketua posko desa agar tim logistik terhindar dari perdebatan internal." },
      { id: "d", text: "Mengalihkan seluruh distribusi bantuan melalui petugas internal kantor saja agar tidak perlu berurusan dengan dapur warga." },
      { id: "e", text: "Meminta seluruh perwakilan dapur umum mengajukan surat permohonan tertulis terlebih dahulu supaya distribusi tercatat rapi." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 1, d: 2, e: 3 },
    discussion:
      "Poin 5 (B): Menjunjung nilai kemanusiaan yang adil tanpa diskriminasi, meluruskan pandangan eksklusif rekan, dan merawat sinergi lintas komunitas. Poin 4 (A): Distribusi bantuan sudah adil bagi pengungsi, tetapi melewatkan momen penting meluruskan sikap sektarian rekan tim. Poin 3 (E): Prosedur proposal tertulis di tengah keadaan darurat memperlambat bantuan kemanusiaan dan belum menyentuh bias rekan tim. Poin 2 (D): Menutup kolaborasi dengan relawan komunitas secara defensif justru melemahkan daya jangkau penanganan bencana bersama. Poin 1 (C): Menghindar dari tanggung jawab penjaminan keadilan distribusi bantuan negara dengan melimpahkan keputusan penuh ke pihak desa.",
  },
  {
    id: "cpns26_tkp_rad_26",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penyebaran Hoaks Penculikan Bermuatan SARA di Lingkungan Kerja",
    question:
      "Beredar pesan suara anonim yang mengklaim adanya aksi penyerangan bermotif SARA di dekat kantor instansi sehingga beberapa pegawai panik dan ingin menyebarkannya ke grup warga sekitar. Tindakan paling tepat yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Menyarankan rekan bersikap objektif, memantau berita secara sistematis, serta menunggu klarifikasi resmi media arus utama sebelum menyimpulkan kabar tersebut." },
      { id: "b", text: "Meminta koordinator ruangan menghentikan seluruh kegiatan dinas luar gedung sekaligus melarang pegawai memperbincangkan pesan suara tersebut." },
      { id: "c", text: "Mengingatkan seluruh rekan sekantor agar tidak meneruskan pesan suara tanpa sumber jelas supaya kepanikan tidak meluas ke masyarakat sekitar." },
      { id: "d", text: "Tetap memfokuskan perhatian pada penyelesaian berkas unit sambil menyerahkan pengecekan kabar tersebut kepada petugas keamanan gedung." },
      { id: "e", text: "Meminta rekan menahan penyebaran pesan suara itu sembari memverifikasi fakta ke kepolisian daerah guna membagikan klarifikasi yang menenangkan." },
    ],
    correct: "e",
    scores: { a: 3, b: 2, c: 4, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Memutus rantai kepanikan SARA secara aktif melalui verifikasi cepat ke otoritas berwenang lalu menyampaikan klarifikasi faktual di lingkungan kantor. Poin 4 (C): Imbauan menahan penyebaran hoaks sudah baik, namun belum menutup ketidakpastian informasi melalui konfirmasi ke otoritas berwenang. Poin 3 (A): Normatif menyarankan kehati-hatian pemantauan media, tetapi terlalu pasif ketika kepanikan pegawai mulai menyebar. Poin 2 (B): Pembatasan reaktif sepihak justru memperbesar kecemasan pegawai tanpa meluruskan fakta di lapangan. Poin 1 (D): Menghindar dari tanggung jawab literasi krisis ASN dengan menyerahkan klarifikasi seluruhnya kepada petugas luar unit.",
  },
  {
    id: "cpns26_tkp_rad_27",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Kurasi Program & Narasi Publik)",
    question:
      "Dalam proses penyiapan naskah siniar edukasi warga di kanal dinas komunikasi daerah, Anda mendapati rekaman wawancara bersama seorang narasumber tokoh komunitas memuat potongan komentar merendahkan tradisi kelompok minoritas lokal serta menyalahkan keberadaan mereka atas lambatnya pembangunan desa. Acara dijadwalkan tayang sore nanti pukul empat. Langkah paling tepat Anda ambil adalah ...",
    options: [
      { id: "a", text: "Menayangkan rekaman penuh sesuai durasi asli sambil menambahkan keterangan resmi bahwa isi komentar tanggung jawab narasumber." },
      { id: "b", text: "Menyunting potong bagian komentar intoleran bersama tim redaksi, sambil mengonfirmasi standar narasi inklusif ke narasumber." },
      { id: "c", text: "Mengganti jadwal tayang sore ini dengan arsip episode netral terdahulu agar keharmonisan dialog warga di portal tetap terjaga." },
      { id: "d", text: "Meminta pimpinan dinas mengeluarkan surat peringatan larangan mengundang kembali narasumber bersangkutan di semua acara pemda." },
      { id: "e", text: "Menahan penayangan segmen bermasalah itu dalam menyusun ulang naskah verifikasi berimbang bagi pendengar siniar." },
    ],
    correct: "e",
    scores: { a: 2, b: 4, c: 3, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Menjalankan fungsi kurasi media publik instansi secara bertanggung jawab dengan membatalkan penayangan narasi merendahkan sebelum merusak kohesi sosial serta memperbaiki standar naskah berimbang. Poin 4 (B): Cepat memotong bagian bermasalah dengan tetap berkomunikasi ke narasumber, namun mengedit sebagian wawancara di menit akhir tanpa verifikasi ulang keseluruhan konteks masih berisiko salah tafsir. Poin 3 (C): Mengganti episode lama tanpa membenahi SOP kurasi pra-tayang. Poin 2 (A): Menayangkan konten intoleran berdalih disclaimer. Poin 1 (D): Pemblokiran reaktif.",
  },
  {
    id: "cpns26_tkp_rad_28",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Kebebasan Keyakinan & Kepemimpinan Inklusif)",
    question:
      "Menjelang masa piket posko angkutan hari besar keagamaan di terminal tipe A, dua staf beragama berbeda menyampaikan keluhan bahwa draf jadwal piket selama dua tahun berturut-turut hanya disusun oleh kelompok staf tertentu yang menempatkan mereka tepat di jam ibadah utama tanpa pernah menanyakan kesediaan atau giliran pertukaran sebelumnya. Tindakan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Meminta maaf kepada kedua staf itu, lalu menjanjikan perbaikan jadwal piket posko tahun depan supaya terasa adil di unit." },
      { id: "b", text: "Menetapkan sistem giliran piket berdasarkan abjad nama pegawai supaya tidak ada kecurigaan keberpihakan latar keyakinan tim." },
      { id: "c", text: "Mengajak seluruh anggota tim menyusun jadwal piket silang sukarela yang memberi ruang aman bagi jam ibadah semua keyakinan." },
      { id: "d", text: "Meninjau ulang draf jadwal jaga posko bersama semua unsur staf dalam melindungi hak ibadah pemeluk keyakinan di terminal." },
      { id: "e", text: "Menyerahkan urusan pertukaran sif piket harian kepada masing-masing pasangan rekan kerja di terminal selama kuota meja aman." },
    ],
    correct: "d",
    scores: { a: 2, b: 3, c: 4, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Mewujudkan kepemimpinan inklusif dengan mengaudit dan meninjau ulang jadwal bersama seluruh tim saat ini juga agar kesetaraan hak beribadah terlembagakan secara adil, bukan sekadar janji tahun depan. Poin 4 (C): Positif mengajak pertukaran sukarela tim, namun menggantungkan perlindungan hak minoritas pada kesediaan sukarela rekan tanpa revisi sistem penyusunan jadwal tetap kurang menjamin keberlanjutan. Poin 3 (B): Urutan abjad abai terhadap kebutuhan jam ibadah spesifik tiap agama. Poin 2 (A): Menunda koreksi ke tahun depan. Poin 1 (E): Melepas tanggung jawab pemimpin unit.",
  },
  {
    id: "cpns26_tkp_rad_29",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Moderasi Ruang Digital Kerja)",
    question:
      "Di grup alumni pelatihan pegawai lintas instansi, seorang rekan membagikan ajakan memboikot produk usaha mikro milik warga berlatar keyakinan berbeda dengan menyertakan potongan berita lama yang tidak utuh. Beberapa anggota mulai terpengaruh ikut meneruskan pesan tersebut. Tindakan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Mengambil tangkapan layar identitas pengirim pesan di grup alumni untuk disebarkan ke grup instansi lain sebagai teguran." },
      { id: "b", text: "Menyampaikan tautan verifikasi fakta berita asli di obrolan alumni, lalu mengimbau anggota mengecek keutuhan kabar." },
      { id: "c", text: "Menyajikan klarifikasi utuh sumber berita di ruang grup sebelum menghubungi pengirim secara pribadi soal etika persatuan." },
      { id: "d", text: "Mengirimkan informasi lowongan kegiatan pelatihan bersama di grup tersebut dengan harapan topik bergeser lebih tenang." },
      { id: "e", text: "Memilih keluar sementara dari percakapan topik tersebut tanpa memberi tanggapan agar pengurus saja yang menertibkannya." },
    ],
    correct: "c",
    scores: { a: 2, b: 4, c: 5, d: 3, e: 1 },
    discussion:
      "Poin 5 (C): Meredam provokasi boikot berbasis hoaks lewat klarifikasi data yang santun sekaligus membina pengirim secara personal dan bermartabat. Poin 4 (B): Cepat meluruskan fakta berita di grup, namun belum melakukan pendekatan personal untuk meredam sikap eksklusif pengirim pesan. Poin 3 (D): Berupaya mendinginkan suasana secara halus, tetapi tidak meluruskan potongan berita keliru yang sudah telanjur memengaruhi anggota. Poin 2 (A): Menyebarkan identitas rekan ke grup lain tanpa saluran resmi bersifat mempermalukan publik dan tidak menyelesaikan akar persoalan. Poin 1 (E): Membiarkan ajakan boikot bernuansa keyakinan menyebar di kalangan sesama aparatur tanpa kontribusi pelurusan fakta.",
  },
  {
    id: "cpns26_tkp_rad_30",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Kurasi Program & Narasi Publik)",
    question:
      "Di tim publikasi dinas, seorang operator baru keliru menayangkan ulang video pendek bernuansa penolakan terhadap hukum negara pada akun resmi instansi tanpa proses kurasi redaksi. Tayangan tersebut mulai mendapat komentar ramai dari warga sejak sepuluh menit lalu. Langkah paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menonaktifkan akun resmi dinas sementara waktu tanpa penjelasan publik sekaligus mencabut akses seluruh operator di kantor." },
      { id: "b", text: "Meminta operator bersangkutan memperbaiki kekeliruan tayangannya sendiri sesuai kesadaran pribadi agar tidak melebar di tim." },
      { id: "c", text: "Segera menurunkan tayangan bersama arsip bukti untuk melapor kepada kepala humas agar klarifikasi publik terbit terkendali." },
      { id: "d", text: "Langsung menarik video dari beranda akun dinas lalu mengajak operator baru berbicara pribadi agar kurasi lebih disiplin." },
      { id: "e", text: "Menunggu persetujuan tertulis dari kepala bidang kehumasan terlebih dahulu sebelum menurunkan video agar alur tetap rapi." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menghentikan penyebaran konten anti-hukum di akun resmi secara cepat, mengamankan bukti pembinaan, dan memulihkan kepercayaan warga. Poin 4 (D): Sigap menurunkan unggahan dan menegur operator, tetapi belum melaporkan indikasi paparan ideologis ke pimpinan untuk evaluasi resmi. Poin 3 (E): Patuh alur persetujuan formal, namun penundaan penghapusan membuat konten bermasalah terus menyebar di ruang publik. Poin 2 (A): Penutupan total akun resmi tanpa klarifikasi memutus layanan informasi masyarakat dan memicu spekulasi luas yang tidak perlu. Poin 1 (B): Melepas akuntabilitas pengendalian kanal resmi negara dengan membiarkan operator baru menangani insiden serius sendirian.",
  },
  {
    id: "cpns26_tkp_rad_31",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pembagian Tugas Saat Perayaan Hari Besar Agama Lain",
    question:
      "Menjelang hari besar keagamaan yang dirayakan beberapa rekan di unit layanan Anda, jadwal piket layanan publik masih memerlukan petugas jaga pada hari cuti bersama. Sikap paling tepat yang mencerminkan toleransi dan soliditas ASN adalah:",
    options: [
      { id: "a", text: "Menawarkan diri mengisi jadwal piket agar rekan yang merayakan hari raya dapat beribadah tenang dengan kesepakatan giliran adil sepanjang tahun." },
      { id: "b", text: "Menunggu pengumuman daftar petugas jaga yang ditetapkan sepenuhnya oleh koordinator layanan tanpa mengajukan usulan penyesuaian." },
      { id: "c", text: "Menyarankan susunan petugas piket mengikuti urutan abjad daftar kepegawaian agar pembagian giliran tercatat rapi secara administratif." },
      { id: "d", text: "Menyetujui pengisian jadwal piket pengganti apabila bagian kepegawaian menerbitkan jaminan tambahan hari libur pengganti secara tertulis." },
      { id: "e", text: "Mengikuti penugasan piket resmi secara profesional, menjaga sinergi dan koordinasi tim, serta memastikan pelayanan publik tetap berjalan lancar." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 3, d: 2, e: 4 },
    discussion:
      "Poin 5 (A): Menginisiasi solidaritas lintas iman secara tulus sekaligus membangun pola giliran piket berkeadilan bagi seluruh pegawai sepanjang tahun. Poin 4 (E): Kooperatif dan patuh pada penugasan pimpinan, namun belum menunjukkan inisiatif aktif menawarkan bantuan bagi rekan yang beribadah. Poin 3 (C): Kaku mengikuti mekanisme administratif tanpa kepekaan terhadap momentum ibadah hari raya rekan kerja. Poin 2 (D): Bersikap transaksional dalam solidaritas kerja sama lintas agama di unit pelayanan publik. Poin 1 (B): Pasif menghindar dari kepedulian sosial dan menyerahkan pengaturan jadwal tanpa empati terhadap rekan.",
  },
  {
    id: "cpns26_tkp_rad_32",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Mediasi Konflik & Penolakan Kekerasan)",
    question:
      "Sejumlah orang tua murid disertai anggota organisasi masyarakat berkumpul di halaman kantor dinas pendidikan menuntut penghentian kegiatan pertukaran seni daerah antar-sekolah minggu depan dengan ancaman akan menyegel pintu gerbang sekolah pelaksana apabila tuntutan mereka tidak disetujui hari ini juga. Sebagai koordinator kegiatan dinas, sikap Anda adalah ...",
    options: [
      { id: "a", text: "Menyatakan pembatalan program pertukaran seni sekolah pekan depan di hadapan pengunjuk rasa agar situasi cepat kondusif." },
      { id: "b", text: "Meminta petugas keamanan mengunci gerbang utama dinas pendidikan dan menolak menemui perwakilan penuntut yang mengancam fisik." },
      { id: "c", text: "Menampung tuntutan pengunjuk rasa dalam notulensi resmi, serta menjanjikan peninjauan jadwal acara sampai situasi reda." },
      { id: "d", text: "Menerima perwakilan penuntut bermusyawarah tenang bersama aparat berwajib untuk menjamin program seni tetap aman terlaksana." },
      { id: "e", text: "Mengundang kepala sekolah pelaksana berdiskusi internal menentukan apakah acara seni perlu dipindah ke gedung tertutup kabupaten." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menolak tekanan pemaksaan ancaman penyegelan secara bermartabat dengan memfasilitasi dialog terbuka bersama perwakilan serta aparat pengamanan demi menjamin program pendidikan kebhinekaan tetap aman terselenggara. Poin 4 (E): Mencoba mencari opsi lokasi tertutup agar acara berlanjut, namun menghindari dialog langsung dan membiarkan ruang publik sekolah mundur oleh ancaman kekerasan. Poin 3 (C): Membekukan acara berarti tunduk sementara pada ancaman. Poin 2 (B): Memutus komunikasi total memicu eskalasi halaman. Poin 1 (A): Menyerah pada intimidasi.",
  },
  {
    id: "cpns26_tkp_rad_33",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Kebebasan Keyakinan & Kepemimpinan Inklusif)",
    question:
      "Pengelola ruang baca bersama di kantor dinas yang pintunya terhubung dengan selasar musala mendadak memasang pemberitahuan larangan masuk bagi pegawai perempuan yang tidak mengenakan penutup kepala tertentu dengan alasan menjaga kesopanan akses area ibadah. Kebijakan sepihak tersebut membuat beberapa pegawai merasa terkucilkan saat hendak meminjam buku referensi kerja. Langkah tepat Anda adalah ...",
    options: [
      { id: "a", text: "Mencabut pemberitahuan penutup kepala di ruang baca bersama dalam mengajak pengelola berdialog soal batas etika ruang kerja." },
      { id: "b", text: "Memindahkan seluruh koleksi buku referensi kerja dari ruang baca tersebut ke lemari terpisah di lobi utama kantor hari ini." },
      { id: "c", text: "Mengajak pegawai perempuan mengenakan penutup kepala sementara bila melintasi selasar demi menjaga kerukunan ruang musala." },
      { id: "d", text: "Meminta bagian umum membuka pintu akses luar gedung menuju ruang baca bersama tanpa melewati selasar tempat ibadah." },
      { id: "e", text: "Menyampaikan keluhan pegawai tersebut ke forum pengurus kerohanian kantor supaya mereka membahasnya pada rapat bulan depan." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 1, d: 4, e: 2 },
    discussion:
      "Poin 5 (A): Memulihkan hak setara ASN dalam fasilitas negara secara tegas dan damai melalui pencabutan aturan eksklusif sepihak serta edukasi pembatasan ruang privat ibadah vs ruang layanan/referensi bersama. Poin 4 (D): Mencari solusi teknis arsitektur pintu terpisah, namun menormalisasi aturan penyingkiran sepihak di fasilitas kantor negeri. Poin 3 (B): Memindah buku menghindari dialog batas netralitas ruang kerja bersama. Poin 2 (E): Menunda sebulan penuh membuat pegawai merasa terdiskriminasi. Poin 1 (C): Memaksakan atribut keagamaan kepada ASN beragam keyakinan.",
  },
  {
    id: "cpns26_tkp_rad_34",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Mediasi Konflik & Penolakan Kekerasan)",
    question:
      "Sekelompok warga mendatangi gerbang kantor camat menuntut pembatalan pendirian pusat kegiatan kebudayaan lintas komunitas di bekas gedung sekolah dasar yang tidak terpakai sambil mengancam akan mengerahkan massa apabila panitia tetap melanjutkan pemasangan papan nama sore ini. Situasi di halaman mulai tegang dan sebagian pegawai ketakutan. Sikap paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Memerintahkan staf lapangan mencopot papan nama pusat kebudayaan, sekaligus mengamankan halaman gedung sore ini." },
      { id: "b", text: "Mengundang perwakilan penuntut bermusyawarah tenang bersama aparat keamanan dalam merumuskan penyelesaian konflik damai." },
      { id: "c", text: "Menutup gerbang utama kantor camat sambil meminta petugas jaga menghubungi keamanan kabupaten membubarkan kerumunan." },
      { id: "d", text: "Menjanjikan pembekuan sementara izin renovasi gedung sekolah dasar selama satu bulan untuk meredam emosi massa di halaman." },
      { id: "e", text: "Menerima surat tuntutan perwakilan warga di gerbang kantor lalu melaporkannya langsung kepada bupati sesudah massa bubar." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 3, d: 1, e: 4 },
    discussion:
      "Poin 5 (B): Menolak tunduk pada intimidasi kekerasan sambil tetap mengedepankan dialog bermartabat bersama pengamanan proporsional sehingga hak ruang publik bersama terlindungi secara damai. Poin 4 (E): Santun menampung surat aspirasi tanpa eskalasi kekerasan, namun membiarkan proses pelaporan sepihak tanpa menginisiasi mediasi terukur berisiko aksi ancaman terus berulang. Poin 3 (C): Mengandalkan pembubaran sebelum memfasilitasi komunikasi perwakilan. Poin 2 (A): Tunduk pada ancaman massa. Poin 1 (D): Membekukan program sah di bawah tekanan.",
  },
  {
    id: "cpns26_tkp_rad_35",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Kurasi Program & Narasi Publik)",
    question:
      "Dalam panitia pekan film dokumenter pemerintah kabupaten bagi masyarakat umum, salah satu film pendek karya komunitas terpilih ternyata menyisipkan cuplikan narasi yang melabeli suku penghuni wilayah perbukitan sebagai komunitas tertinggal yang menghalangi kemajuan pembangunan daerah. Jadwal pemutaran perdana di gedung kesenian tinggal dua hari lagi. Tindakan Anda adalah ...",
    options: [
      { id: "a", text: "Mengganti tayangan segmen stereotip itu bersama panitia dengan mengajak pembuat film menyusun ulang naskah daerahnya." },
      { id: "b", text: "Menayangkan film dokumenter sebagaimana adanya, sambil membuka sesi tanya jawab langsung bersama warga desa bukit nanti." },
      { id: "c", text: "Meminta panitia mencetak pengumuman tertulis di tiket masuk bahwa sudut pandang film sepenuhnya menjadi kebebasan seni kreator." },
      { id: "d", text: "Mencoret film tersebut dari daftar pemutaran dua hari ini dan menukar jadwalnya memakai film dokumenter pariwisata arsip lama." },
      { id: "e", text: "Memotong bagian narasi suara film pada menit sensitif tanpa pemberitahuan lebih dulu kepada komunitas pembuat filmnya." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Melaksanakan kurasi narasi publik berbasis kesetaraan martabat daerah secara kolaboratif dengan mencegah penayangan stigma sosial sekaligus membina kreator lokal memperbaiki sudut pandang inklusif. Poin 4 (D): Berhati-hati mengamankan layar publik dari stigma suku, namun pencoretan sepihak tanpa mengajak pembuat film belajar berdialog menutup potensi perubahan karya inklusif. Poin 3 (E): Memotong karya tanpa izin melanggar etika kreator. Poin 2 (B): Memutar stigma sosial dulu lalu memicu debat defensif penonton. Poin 1 (C): Berlepas tangan atas kurasi publik.",
  },
  {
    id: "cpns26_tkp_rad_36",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Batas Ideologi & Kebebasan Berpendapat)",
    question:
      "Dalam rapat penyusunan tata tertib musyawarah desa binaan, seorang tokoh mengusulkan pasal pencabutan hak suara warga pendatang baru selama sepuluh tahun pertama tinggal demi menjaga kemurnian tata nilai adat kampung dari pengaruh budaya luar. Warga pendatang mulai resah mendengar draf usulan tersebut. Sikap tepat Anda sebagai pendamping pemerintahan adalah ...",
    options: [
      { id: "a", text: "Meluruskan prinsip kesetaraan hak warga sesuai konstitusi, lalu memfasilitasi pelestarian adat tanpa menyingkirkan hak pilih." },
      { id: "b", text: "Menampung usulan pasal itu sebagai aspirasi kearifan lokal supaya dibahas ulang pada masa sidang musyawarah desa nanti." },
      { id: "c", text: "Meminta kepala desa menerbitkan keputusan pengecualian hak suara, lalu membahas batas adat tanpa menyentuh dana desa." },
      { id: "d", text: "Menyarankan kelompok warga pendatang agar menghormati kesepakatan tokoh kampung tua selama tinggal sebagai penduduk baru desa." },
      { id: "e", text: "Mengajak tokoh pengusul berdiskusi terpisah di balai guna mencari cara menghormati tradisi lokal lewat kesepakatan sukarela." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 3, d: 1, e: 4 },
    discussion:
      "Poin 5 (A): Menegakkan batas jelas prinsip kewarganegaraan setara dalam konstitusi Indonesia sembari merangkul kebutuhan pelestarian adat secara bermartabat tanpa mengurangi hak sipil warga pendatang. Poin 4 (E): Berinisiatif mencari jalan tengah kultural secara santun lewat pendekatan tokoh, namun membiarkan asas kesetaraan warga bergantung pada kesediaan diskusi informal. Poin 3 (C): Kompromi pembatasan hak tetap rentan diskriminasi hukum. Poin 2 (B): Membiarkan usulan inkonstitusional bergantung di forum desa. Poin 1 (D): Menormalisasi penyingkiran hak penduduk baru.",
  },
  {
    id: "cpns26_tkp_rad_37",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Kurasi Program & Narasi Publik)",
    question:
      "Dalam proses penyusunan buku panduan saku keluarga sehat bagi kader posyandu kabupaten, penyunting naskah menyisipkan ilustrasi dan narasi contoh yang menganggap hanya pola pengasuhan satu tradisi daerah tertentu yang beradab sementara kebiasaan adat warga pesisir luar disebut terbelakang dan harus ditinggalkan seluruhnya. Naskah siap masuk percetakan pekan ini. Sikap tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menyerahkan penuh isi naskah kepada penulis modul karena materi dianggap sebagai pendekatan modernisasi kesehatan warga." },
      { id: "b", text: "Menghapus kata terbelakang dari kalimat narasi utama tanpa mengubah ilustrasi maupun pesan penyeragaman pola asuh warga pesisir." },
      { id: "c", text: "Mengganti naskah stereotip tersebut memakai contoh keragaman pola pengasuhan anak yang sehat dari daerah pesisir maupun desa." },
      { id: "d", text: "Meminta tim tata letak percetakan menunda cetak buku saku dua minggu untuk berkonsultasi dengan pihak dinas desa." },
      { id: "e", text: "Menyisipkan halaman pengantar umum di awal buku bahwa contoh gambar sekadar ilustrasi agar masyarakat tidak tersinggung." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Mengubah narasi monokultural yang merendahkan tradisi lokal menjadi materi penyuluhan inklusif yang mengakui keberagaman praktik sehat lintas wilayah tanpa mengorbankan standar medis. Poin 4 (D): Berhati-hati menunda cetak untuk meminta masukan dinas desa, tetapi belum secara langsung memperbaiki substansi contoh naskah stereotipnya. Poin 3 (E): Pengantar penyangkalan tidak menghapus bias isi buku. Poin 2 (B): Sekadar menghapus satu kata tetapi mempertahankan pesan merendahkan. Poin 1 (A): Meloloskan stigma budaya dalam dokumen negara.",
  },
  {
    id: "cpns26_tkp_rad_38",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Netralitas & Polarisasi Politik)",
    question:
      "Menjelang masa pemungutan suara pemilihan umum, dua kelompok staf di ruang kerja Anda mulai saling menyindir mengenai pilihan calon kepala daerah hingga menghambat koordinasi penyusunan laporan layanan bulanan. Masing-masing pihak merasa sekadar menyampaikan hak berpendapat. Langkah paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Mengingatkan kedua pihak bahwa pilihan politik dihormati secara pribadi supaya ruang kerja Anda kembali melayani warga." },
      { id: "b", text: "Memindahkan pembagian tugas penyusunan laporan lewat surel kantor agar kedua kelompok jarang bertatap muka di ruangan." },
      { id: "c", text: "Menyampaikan peringatan keras di depan seluruh pegawai unit serta melaporkan kedua kelompok ke bagian kepegawaian hari itu." },
      { id: "d", text: "Memfokuskan diri menuntaskan bagian data laporan Anda sendiri sambil menunggu kepala subbagian menenangkan perdebatan staf." },
      { id: "e", text: "Mengajak kedua kelompok menunda obrolan politik sampai jam pulang kantor agar penyusunan laporan layanan bulanan lancar." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 2, d: 1, e: 4 },
    discussion:
      "Poin 5 (A): Menjaga keseimbangan hak pilih pribadi pegawai dengan kewajiban netralitas ruang kerja secara persuasif agar layanan publik tetap utama. Poin 4 (E): Meredam perdebatan dan menyelamatkan tenggat laporan, tetapi belum menegaskan prinsip ruang kerja aparatur yang bebas tekanan politik. Poin 3 (B): Solusi teknis menghindari gesekan sementara, namun tidak meluruskan ketegangan polarisasi politik yang mengganggu iklim tim. Poin 2 (C): Ancaman pelaporan terbuka secara langsung memicu ketegangan baru padahal mediasi tenang di tingkat unit dapat meredam situasi. Poin 1 (D): Terlalu pasif menghadapi polarisasi politik di ruang kerja yang mulai menghambat mutu koordinasi layanan masyarakat.",
  },
  {
    id: "cpns26_tkp_rad_39",
    type: "TKP Anti-Radikalisme",
    category: "TKP 2026 - Anti-Radikalisme (Batas Ideologi & Kebebasan Berpendapat)",
    question:
      "Sebagai juri lomba karya tulis ilmiah pelajar tingkat kota bertema tata kelola kota masa depan, Anda membaca satu naskah berargumen rapi secara bahasa namun di bagian kesimpulan mengusulkan pembatasan hak suara warga berlatar agama minoritas dalam pemilihan ketua wilayah demi keseragaman nilai lokal. Ketua panitia bertanya apakah esai tersebut perlu diloloskan ke babak final karena nilainya tinggi. Sikap Anda adalah ...",
    options: [
      { id: "a", text: "Meloloskan esai itu ke babak final supaya juri lain dapat mengkritik langsung kesimpulannya saat forum terbuka." },
      { id: "b", text: "Memberi tahu guru pembimbing penulis agar menyunting paragraf kesimpulan sebelum karya dinilai di rapat penjurian." },
      { id: "c", text: "Menggunakan hak nilai tidak meloloskan esai karena melanggar kesetaraan konstitusi serta memberi catatan edukatif tertulis." },
      { id: "d", text: "Mengumpulkan dewan juri memeriksa aturan lomba supaya peserta pemula yang keliru diberi teguran tanpa pengurangan skor." },
      { id: "e", text: "Mendiskualifikasi karya pengikis hak konstitusional warga berdasar rubrik dewan juri dengan mengirim ulasan tertulisnya ke tim." },
    ],
    correct: "e",
    scores: { a: 2, b: 3, c: 4, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Menegakkan batas jelas antara kebebasan berpikir ilmiah dan gagasan yang meruntuhkan hak konstitusional kesetaraan warga melalui putusan rubrik juri yang objektif disertai pembinaan edukatif tertulis. Poin 4 (C): Tegas menjaga batas konstitusi melalui skor dan ulasan edukatif, namun kurang mengikat mekanisme putusan kolektif standar rubrik penyelenggara lomba. Poin 3 (B): Membuka celah revisi diam-diam demi nilai tinggi. Poin 2 (A): Mengakomodasi panggung gagasan diskriminatif. Poin 1 (D): Memaklumi penyangkalan hak dasar warga.",
  },
  {
    id: "cpns26_tkp_rad_40",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Komitmen Pancasila dalam Kegiatan Pembinaan Pegawai",
    question:
      "Instansi Anda diminta merancang kegiatan penguatan wawasan kebangsaan tahunan bagi pegawai agar tidak sekadar menjadi ceramah satu arah yang cepat dilupakan. Gagasan paling efektif yang Anda tawarkan adalah:",
    options: [
      { id: "a", text: "Menjadwalkan rangkaian seminar berkala bersama narasumber pakar regulasi kebangsaan lengkap dengan sesi tanya jawab terstruktur di akhir acara." },
      { id: "b", text: "Merancang lokakarya pemecahan kasus pelayanan inklusif yang dipadukan aksi sosial lintas komunitas guna membumikan nilai Pancasila secara nyata." },
      { id: "c", text: "Menyusun modul pembelajaran mandiri secara sistematis, menyediakan kuis studi kasus resmi di intranet, serta mendorong evaluasi berkala secara adaptif." },
      { id: "d", text: "Mendelegasikan perancangan bentuk pembinaan wawasan kebangsaan kepada tiap kepala subbagian sesuai kelonggaran ritme kerja unit masing-masing." },
      { id: "e", text: "Mewajibkan seluruh pegawai mengikuti ujian daring tertutup disertai penandatanganan pakta kepatuhan wawasan kebangsaan setiap awal semester." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 4, d: 1, e: 2 },
    discussion:
      "Poin 5 (B): Membumikan Pancasila melalui simulasi kerja nyata dan aksi sosial kolaboratif paling efektif membangun ketahanan ideologi pegawai. Poin 4 (C): Inovatif dan fleksibel diakses pegawai, tetapi masih minim interaksi langsung dan pengalaman kolaborasi lintas latar belakang. Poin 3 (A): Formal dan rapi secara jadwal, namun masih bertumpu pada pola ceramah satu arah yang kurang kontekstual. Poin 2 (E): Pendekatan pengawasan kaku yang berfokus pada kepatuhan administratif belum menumbuhkan penghayatan nilai Pancasila. Poin 1 (D): Melepas tanggung jawab perancangan program instansi tanpa standar kerangka pembinaan yang terarah.",
  },
];

export const CPNS_TKP_ANTIRADIKALISME_QUESTIONS: QuestionItem[] = [
  ...CPNS_TKP_ANTIRADIKALISME_BASE,
  ...CPNS_TKP_ANTIRADIKALISME_EXPANSION,
];
