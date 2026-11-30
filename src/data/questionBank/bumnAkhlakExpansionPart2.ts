import type { QuestionItem } from "../../types";

/**
 * Ekspansi Bank Soal Core Values AKHLAK BUMN - Bagian 2 (43 soal: bumn26_akhlak_58 s.d. bumn26_akhlak_100)
 * Pilar: Loyal (15), Adaptif (14), Kolaboratif (14).
 * Seluruh soal berbobot 1-5 sesuai SE Menteri BUMN No. SE-7/MBU/07/2020.
 */
export const BUMN_AKHLAK_EXPANSION_PART2: QuestionItem[] = [
  // =========================================================================
  // PILAR LOYAL (58..72)
  // =========================================================================
  {
    id: "bumn26_akhlak_58",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Kerahasiaan Strategi Bisnis di Ruang Publik)",
    question:
      "Saat makan siang bersama rekan satu divisi di restoran umum yang ramai, seorang rekan mulai membahas angka penawaran rahasia tender proyek strategis BUMN dengan suara cukup keras padahal meja sebelah penuh pengunjung eksternal. Sikap paling mencerminkan nilai Loyal adalah:",
    options: [
      { id: "a", text: "Ikut menanggapi rincian harga penawaran agar diskusi cepat tuntas sebelum kembali ke kantor." },
      { id: "b", text: "Membiarkannya berbicara sambil merekam diskusi tersebut di ponsel pribadi." },
      { id: "c", text: "Mengingatkan rekan secara halus untuk segera menghentikan pembahasan informasi strategis di ruang publik dan menjadwalkan kelanjutannya di ruang rapat kantor yang aman." },
      { id: "d", text: "Menurunkan suara Anda sendiri saat menjawab tetapi tidak mengingatkan rekan yang bersuara keras." },
      { id: "e", text: "Pura-pura menerima telepon agar tidak terlihat terlibat dalam percakapan tersebut." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menjaga rahasia jabatan dan daya saing strategis perusahaan secara aktif dengan cara santun, lalu memindahkan diskusi sensitif ke ruang aman. Poin 4 (D): Berusaha hati-hati sendiri namun kebocoran dari rekan tetap terjadi. Poin 3 (E): Menghindar tanpa melindungi informasi perusahaan. Poin 2 (B) & Poin 1 (A): Memperluas risiko kebocoran rahasia bisnis.",
  },
  {
    id: "bumn26_akhlak_59",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Pengabdian pada Proyek Strategis Wilayah 3T)",
    question:
      "Perusahaan BUMN infrastruktur tempat Anda bekerja menugaskan Anda selama enam bulan untuk mempercepat pembangunan jaringan layanan di wilayah terdepan, terluar, dan tertinggal (3T) yang fasilitas hiburannya terbatas. Sikap paling mencerminkan nilai Loyal adalah:",
    options: [
      { id: "a", text: "Mengajukan surat sakit buatan supaya batal diberangkatkan ke lokasi tersebut." },
      { id: "b", text: "Menolak penugasan secara langsung karena hanya ingin bekerja di kantor pusat." },
      { id: "c", text: "Berangkat dengan sikap terpaksa dan mengajukan permintaan pulang setiap dua minggu." },
      { id: "d", text: "Menerima penugasan dengan penuh dedikasi sebagai kontribusi nyata bagi bangsa, mempersiapkan koordinasi teknis dan logistik dengan matang, serta bertekad menuntaskan target proyek tepat mutu." },
      { id: "e", text: "Menerima penugasan dengan syarat tunjangan tambahan di luar ketentuan standar perusahaan." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Mengutamakan kepentingan bangsa, negara, dan misi pelayanan publik BUMN melalui kesiapan total dalam penugasan strategis wilayah 3T. Poin 4 (E): Bersedia berangkat namun masih menuntut syarat transaksional di luar aturan. Poin 3 (C): Kurang komitmen. Poin 2 (B) & Poin 1 (A): Menolak pengabdian atau merekayasa alasan ketidakhadiran.",
  },
  {
    id: "bumn26_akhlak_60",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Dedikasi Pemulihan Gangguan Vital di Hari Libur)",
    question:
      "Pada Minggu sore yang merupakan hari libur Anda, badai besar merusak fasilitas distribusi layanan vital BUMN yang melayani puluhan ribu rumah tangga, dan koordinator krisis mengundang relawan tim teknis untuk membantu pemulihan darurat. Respons terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mematikan ponsel kantor sejak Jumat sore agar tidak pernah dihubungi saat akhir pekan." },
      { id: "b", text: "Menolak membantu dan menyindir di grup bahwa manajemen seharusnya menambah pegawai saja." },
      { id: "c", text: "Baru merespons pesan pada Senin pagi ketika jam kerja reguler dimulai." },
      { id: "d", text: "Memberikan arahan singkat lewat telepon dari rumah meskipun lokasi gangguan dekat dan butuh bantuan langsung." },
      { id: "e", text: "Segera menyatakan kesiapan bergabung sesuai protokol keselamatan kerja, berkoordinasi dengan posko darurat, dan membantu pemulihan layanan masyarakat hingga kondisi kembali normal." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Berdedikasi tinggi menempatkan kepentingan publik dan keselamatan layanan vital negara di atas kenyamanan pribadi saat keadaan darurat terjadi. Poin 4 (D): Tetap peduli dari jarak jauh, namun kehadiran fisik dibutuhkan di situasi krisis. Poin 3 (C), Poin 2 (A), dan Poin 1 (B): Tidak tanggap terhadap krisis layanan masyarakat.",
  },
  {
    id: "bumn26_akhlak_61",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Menjaga Nama Baik Perusahaan di Media Sosial)",
    question:
      "Beredar unggahan viral yang keliru mengenai tarif layanan BUMN tempat Anda bekerja disertai komentar emosional dari warganet. Sebagai pegawai yang mengetahui fakta sebenarnya, sikap paling loyal dan profesional adalah:",
    options: [
      { id: "a", text: "Segera meneruskan informasi unggahan viral itu ke tim komunikasi perusahaan (Corcomm) agar diterbitkan klarifikasi resmi, serta membagikan ulang rilis resmi perusahaan secara santun tanpa berdebat kasar." },
      { id: "b", text: "Membalas komentar warganet satu per satu dengan kata-kata keras menggunakan akun pribadi." },
      { id: "c", text: "Ikut mengomentari secara sinis bahwa sistem informasi perusahaan memang sering membingungkan." },
      { id: "d", text: "Membiarkannya saja karena urusan reputasi hanya tugas divisi humas." },
      { id: "e", text: "Menulis penjelasan panjang dari data internal yang belum dirilis resmi di kolom komentar." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 3, e: 4 },
    discussion:
      "Poin 5 (A): Menjaga nama baik perusahaan secara cerdas dan tertib protokol komunikasi satu pintu (eskalasi ke Corcomm + amplifikasi rilis resmi secara santun). Poin 4 (E): Berniat membela perusahaan tetapi merilis data internal tanpa izin berisiko menyalahi protokol komunikasi. Poin 3 (D): Pasif. Poin 2 (B) & Poin 1 (C): Memperburuk citra BUMN di ruang publik.",
  },
  {
    id: "bumn26_akhlak_62",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Komitmen pada Kebijakan Efisiensi Perusahaan)",
    question:
      "Untuk menjaga kesehatan keuangan di tengah tekanan ekonomi global, direksi menetapkan kebijakan efisiensi biaya rapat, perjalanan dinas, dan fasilitas kantor sementara waktu. Beberapa rekan mulai mengeluh keras. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Ikut menyebarkan kekecewaan ke unit lain dan memperlambat ritme kerja sebagai bentuk protes." },
      { id: "b", text: "Mendukung penuh kebijakan efisiensi tersebut dengan memberi contoh penggunaan anggaran hemat dan rapat daring efektif, serta membantu rekan memahami pentingnya menjaga keberlanjutan perusahaan." },
      { id: "c", text: "Menaati aturan tersebut sambil tetap mengeluh setiap kali diminta berangkat dinas." },
      { id: "d", text: "Mencari celah pos anggaran lain supaya fasilitas rapat unit tetap mewah seperti sebelumnya." },
      { id: "e", text: "Menjalankan kebijakan efisiensi secara diam-diam tanpa peduli suasana tim yang sedang resah." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 2, e: 4 },
    discussion:
      "Poin 5 (B): Menunjukkan kesetiaan pada keberlangsungan perusahaan dengan keteladanan langsung dalam efisiensi dan komunikasi positif yang menenangkan tim. Poin 4 (E): Patuh secara pribadi, namun kurang berperan membangun dukungan kolektif. Poin 3 (C): Patuh setengah hati. Poin 2 (D) & Poin 1 (A): Mengakali kebijakan dan menurunkan produktivitas.",
  },
  {
    id: "bumn26_akhlak_63",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Menaati Keputusan Kolektif Rapat Direksi)",
    question:
      "Dalam rapat perencanaan strategis, usulan model bisnis yang Anda perjuangkan tidak terpilih karena forum memutuskan memakai pendekatan alternatif yang dinilai lebih rendah risikonya. Setelah keputusan diketok, sikap paling loyal adalah:",
    options: [
      { id: "a", text: "Berharap pendekatan terpilih gagal supaya usulan Anda terbukti paling benar." },
      { id: "b", text: "Tetap membicarakan kelemahan keputusan rapat di belakang agar tim ragu menjalankannya." },
      { id: "c", text: "Menerima keputusan organisasi secara dewasa dan berkontribusi penuh menyukseskan pendekatan terpilih, sembari menyiapkan data objektif bila suatu saat evaluasi membuka ruang penyesuaian." },
      { id: "d", text: "Menjalankan tugas minimal sesuai porsi Anda saja tanpa memberi saran perbaikan." },
      { id: "e", text: "Meminta dipindahkan ke proyek lain karena strategi yang dipilih bukan ide Anda." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Prinsip loyalitas organisasi (disagree and commit): menghormati keputusan resmi setelah ditetapkan dan mengerahkan kemampuan terbaik demi keberhasilan bersama. Poin 4 (D): Tidak sabotase tetapi kontribusi belum optimal. Poin 3 (E): Mengutamakan ego pribadi. Poin 2 (B) & Poin 1 (A): Melemahkan eksekusi keputusan strategis perusahaan.",
  },
  {
    id: "bumn26_akhlak_64",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Menolak Ajakan Pindah Membawa Data Klien)",
    question:
      "Sebuah perusahaan pesaing menawari Anda posisi lebih tinggi dengan syarat Anda membawa salinan basis data pelanggan korporasi dan dokumen struktur harga dari BUMN tempat Anda bekerja sekarang. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menyalin sebagian data klien yang selama ini Anda tangani sendiri karena merasa itu hasil kerja Anda." },
      { id: "b", text: "Menyetujui syarat tersebut asalkan data dikirim setelah hari terakhir bekerja." },
      { id: "c", text: "Menolak syarat membawa data namun tetap membocorkan strategi diskon perusahaan secara lisan saat wawancara." },
      { id: "d", text: "Menolak tegas permintaan membawa atau membocorkan data dan rahasia dagang perusahaan, karena seluruh informasi bisnis adalah milik institusi yang wajib dijaga sesuai hukum dan etika profesi." },
      { id: "e", text: "Mempertimbangkan dulu sambil menanyakan apakah pesaing bisa menaikkan tawaran gajinya." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Memegang teguh amanah dan loyalitas menjaga rahasia dagang/aset intelektual perusahaan tanpa kompromi, baik saat masih aktif maupun setelahnya (UU Rahasia Dagang). Poin 4 (E): Tidak langsung membocorkan tetapi masih tergoda tawar-menawar atas permintaan tidak etis. Poin 3 (C), Poin 2 (A), dan Poin 1 (B): Pencurian dan pembocoran rahasia perusahaan.",
  },
  {
    id: "bumn26_akhlak_65",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Menjaga Netralitas BUMN dari Politik Praktis)",
    question:
      "Menjelang masa pemilihan kepala daerah, seorang kenalan meminta Anda menggunakan fasilitas ruang pertemuan kantor cabang BUMN dan grup pesan pelanggan untuk mendukung kampanye salah satu pasangan calon. Sikap paling mencerminkan nilai Loyal adalah:",
    options: [
      { id: "a", text: "Mengizinkan pemakaian ruang pertemuan pada malam hari agar tidak terlihat pegawai lain." },
      { id: "b", text: "Membantu menyebarkan pesan kampanye di grup pelanggan asal tidak mencantumkan logo BUMN." },
      { id: "c", text: "Menyarankan kenalan menghubungi staf keamanan gedung agar diatur secara informal." },
      { id: "d", text: "Menolak secara pribadi namun tidak melaporkan adanya upaya pelibatan fasilitas kantor dalam kampanye." },
      { id: "e", text: "Menolak tegas penggunaan fasilitas kantor, kanal komunikasi, dan nama BUMN untuk politik praktis sesuai ketentuan netralitas BUMN, serta menginformasikannya ke pimpinan cabang agar seluruh unit waspada." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menjaga netralitas BUMN sebagai aset seluruh rakyat Indonesia serta melindungi fasilitas dan reputasi perusahaan dari penyalahgunaan politik praktis lewat penolakan tegas dan pelaporan pimpinan. Poin 4 (D): Menolak secara tepat namun belum memberi peringatan preventif bagi cabang. Poin 3 (C), Poin 2 (B), dan Poin 1 (A): Melanggar aturan netralitas BUMN.",
  },
  {
    id: "bumn26_akhlak_66",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Kesetiaan pada Misi Restrukturisasi Jangka Panjang)",
    question:
      "Perusahaan sedang menjalani masa restrukturisasi dan integrasi holding BUMN sehingga beberapa prosedur pelaporan berubah dan beban koordinasi meningkat sementara. Banyak isu simpang siur beredar di kalangan staf. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Tetap fokus menjaga kualitas kinerja harian, memverifikasi informasi hanya lewat kanal resmi manajemen, dan mengajak rekan melihat restrukturisasi sebagai fondasi penguatan daya saing jangka panjang." },
      { id: "b", text: "Ikut menyebarkan rumor pemangkasan unit di grup tidak resmi agar semua orang bersiap pindah kerja." },
      { id: "c", text: "Mengurangi target kerja harian sampai proses restrukturisasi dinyatakan selesai." },
      { id: "d", text: "Menjaga performa diri sendiri saja tanpa peduli kepanikan rekan satu tim." },
      { id: "e", text: "Sering menghentikan pekerjaan untuk membahas spekulasi struktur organisasi baru." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Menjadi jangkar ketenangan dan loyalitas selama fase transformasi perusahaan dengan menjaga performa, merujuk informasi resmi, dan membangun optimisme tim. Poin 4 (D): Menjaga kinerja pribadi baik, tetapi kurang memberi pengaruh positif pada moral tim. Poin 3 (E), Poin 2 (C), dan Poin 1 (B): Menurunkan produktivitas dan menyebarkan kecemasan.",
  },
  {
    id: "bumn26_akhlak_67",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Perlindungan Aset Strategis Negara dari Pihak Luar)",
    question:
      "Saat melakukan inspeksi rutin di area lahan milik BUMN, Anda melihat sebagian pagar pembatas mulai digeser oleh pihak luar yang memasang bangunan semi-permanen tanpa izin. Tindakan paling tepat adalah:",
    options: [
      { id: "a", text: "Membiarkannya saja karena urusan sengketa lahan adalah tanggung jawab divisi hukum pusat." },
      { id: "b", text: "Mendokumentasikan bukti lapangan secara akurat, segera melaporkannya ke unit pengelolaan aset dan hukum perusahaan, serta mengawal tindak lanjut pengamanan sesuai prosedur agar aset perusahaan terlindungi." },
      { id: "c", text: "Langsung membongkar bangunan tersebut sendirian pada hari itu juga tanpa koordinasi." },
      { id: "d", text: "Mencatat temuan di laporan triwulanan beberapa bulan kemudian." },
      { id: "e", text: "Meminta imbalan sewa informal kepada pihak tersebut agar lahan tetap terasa diawasi." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 3, d: 4, e: 1 },
    discussion:
      "Poin 5 (B): Menjaga aset negara/BUMN secara sigap, terdokumentasi, dan prosedural melalui eskalasi cepat ke fungsi aset dan legal sehingga penertiban berjalan sah dan aman. Poin 4 (D): Melaporkan tetapi terlambat sehingga penguasaan ilegal makin mengakar. Poin 3 (C): Berisiko konflik fisik dan salah prosedur. Poin 2 (A) & Poin 1 (E): Lalai atau menyalahgunakan aset perusahaan.",
  },
  {
    id: "bumn26_akhlak_68",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Kepatutan Perilaku & Atribut BUMN di Luar Kantor)",
    question:
      "Setelah jam kerja selesai, Anda dan beberapa rekan masih mengenakan seragam resmi berlogo BUMN saat singgah di kafe. Salah satu rekan bersitegang dengan pelayan kafe menggunakan kata-kata kasar dan mengancam menyebut jabatan kantornya. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Ikut membela rekan dengan nada tinggi agar rekan tidak merasa malu." },
      { id: "b", text: "Merekam kejadian itu lalu mengunggahnya ke media sosial." },
      { id: "c", text: "Segera menenangkan rekan secara persuasif, meminta maaf dengan sopan kepada pelayan kafe atas ketidaknyamanan yang terjadi, dan mengingatkan rekan agar selalu menjaga martabat serta nama baik perusahaan." },
      { id: "d", text: "Segera melepas jaket seragam Anda sendiri lalu berjalan keluar meninggalkan rekan." },
      { id: "e", text: "Menunggu perdebatan selesai baru menegur rekan di parkiran." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 3, e: 4 },
    discussion:
      "Poin 5 (C): Langsung memitigasi risiko pencemaran nama baik institusi di ruang publik, bersikap rendah hati kepada masyarakat, dan mengingatkan rekan tentang tanggung jawab etika membawa identitas BUMN. Poin 4 (E): Menegur setelahnya baik, tetapi situasi di kafe telanjur memanas. Poin 3 (D): Menyelamatkan diri sendiri. Poin 2 (A) & Poin 1 (B): Merusak reputasi BUMN.",
  },
  {
    id: "bumn26_akhlak_69",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Komitmen Menuntaskan Proyek Hingga Serah Terima)",
    question:
      "Dua minggu sebelum serah terima proyek strategis yang Anda pimpin selama setahun, Anda mendapat kesempatan rotasi internal ke divisi yang lebih bergengsi dan diminta segera bergabung. Sikap paling mencerminkan nilai Loyal adalah:",
    options: [
      { id: "a", text: "Langsung pindah besok pagi dan meninggalkan dokumen proyek setengah selesai bagi pengganti." },
      { id: "b", text: "Meminta penundaan serah terima proyek dua bulan agar bisa pindah dulu." },
      { id: "c", text: "Pindah sekarang lalu sesekali saja membalas pertanyaan tim lama jika sempat." },
      { id: "d", text: "Berdiskusi dengan pimpinan kedua divisi untuk menyepakati jadwal transisi tertib: menuntaskan serah terima proyek strategis dan dokumentasi handover penuh sehingga kinerja perusahaan tidak terganggu." },
      { id: "e", text: "Menolak kesempatan rotasi sama sekali tanpa mendiskusikan opsi transisi." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Mendahulukan keberhasilan proyek strategis perusahaan melalui koordinasi transisi profesional dan serah terima tuntas sebelum berpindah posisi. Poin 4 (E): Mengutamakan proyek saat ini, namun koordinasi jadwal transisi jauh lebih strategis bagi perusahaan dan karier. Poin 3 (C), Poin 2 (B), dan Poin 1 (A): Mengorbankan kelancaran serah terima proyek.",
  },
  {
    id: "bumn26_akhlak_70",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Kepatuhan Protokol Keamanan Siber Perusahaan)",
    question:
      "Tim keamanan informasi perusahaan melarang penggunaan layanan penyimpanan awan pribadi (personal cloud) untuk menyimpan dokumen rencana bisnis BUMN, meskipun mengunggah lewat cloud pribadi terasa lebih cepat saat bekerja di perjalanan. Sikap Anda adalah:",
    options: [
      { id: "a", text: "Tetap memakai cloud pribadi asal folder dibuat terkunci kata sandi biasa." },
      { id: "b", text: "Mengunggah sementara ke cloud pribadi lalu menghapusnya seminggu kemudian." },
      { id: "c", text: "Mengirimkan dokumen strategis lewat email pribadi agar mudah dibuka di ponsel." },
      { id: "d", text: "Mematuhi larangan tersebut hanya untuk file keuangan, sedangkan materi presentasi tetap di cloud pribadi." },
      { id: "e", text: "Mematuhi sepenuhnya kebijakan keamanan informasi dengan hanya memakai VPN dan penyimpanan resmi perusahaan, serta memberi masukan konstruktif ke tim TI bila akses resmi perlu dioptimalkan." },
    ],
    correct: "e",
    scores: { a: 2, b: 3, c: 1, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menjaga kerahasiaan data strategis perusahaan secara konsisten pada seluruh jenis dokumen melalui jalur resmi sekaligus mendorong perbaikan kenyamanan sistem lewat kanal TI. Poin 4 (D): Patuh parsial, padahal materi presentasi strategis juga sensitif. Poin 3 (B), Poin 2 (A), dan Poin 1 (C): Membuka celah kebocoran rahasia perusahaan.",
  },
  {
    id: "bumn26_akhlak_71",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Kesiapan Rotasi Cabang Demi Pemerataan Talenta)",
    question:
      "Sebagai lulusan program Management Trainee (MT) BUMN, setelah masa orientasi Anda ditempatkan sebagai pimpinan unit layanan di kota kabupaten yang sedang dikembangkan, berbeda dari kota besar pilihan pertama Anda. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menyambut penempatan tersebut sebagai amanah dan ruang belajar kepemimpinan nyata, mempelajari potensi ekonomi daerah setempat, dan berkomitmen menumbuhkan kinerja cabang sebaik mungkin." },
      { id: "b", text: "Melobi pihak eksternal agar surat penempatan Anda dibatalkan dan dipindah ke ibu kota." },
      { id: "c", text: "Bekerja sekadar menggugurkan kewajiban sambil terus mencari lowongan di perusahaan lain." },
      { id: "d", text: "Menerima penempatan itu tetapi meminta dispensasi hadir di cabang hanya tiga hari seminggu." },
      { id: "e", text: "Menerima penempatan dengan perasaan kecewa dan jarang berinteraksi dengan tim lokal." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 3, e: 4 },
    discussion:
      "Poin 5 (A): Mengutamakan kebutuhan organisasi dan pemerataan layanan nasional dengan sikap positif, penuh dedikasi, dan orientasi pertumbuhan di wilayah penugasan baru. Poin 4 (E): Tetap hadir menjalankan tugas tetapi sikap tertutup menghambat efektivitas kepemimpinan. Poin 3 (D), Poin 2 (C), dan Poin 1 (B): Tidak loyal pada komitmen penugasan MT.",
  },
  {
    id: "bumn26_akhlak_72",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Integritas Komunikasi dengan Regulator)",
    question:
      "Saat regulator melakukan pemeriksaan kepatuhan di cabang BUMN Anda, ditemukan satu laporan periodik bulan sebelumnya terlambat diunggah dua jam dari batas sistem. Sikap paling loyal dan bertanggung jawab adalah:",
    options: [
      { id: "a", text: "Menyalahkan sistem portal regulator agar cabang terlihat tidak bersalah." },
      { id: "b", text: "Menyampaikan fakta keterlambatan dan penyebab teknisnya secara jujur kepada regulator sesuai arahan unit kepatuhan, lalu menunjukkan langkah korektif jadwal pengunggahan lebih awal agar tidak terulang." },
      { id: "c", text: "Menyunting tangkapan layar jam pengiriman supaya tampak tepat waktu." },
      { id: "d", text: "Menjawab singkat tidak tahu siapa staf yang bertugas pada bulan tersebut." },
      { id: "e", text: "Mengakui keterlambatan secara singkat tanpa menyiapkan rencana pencegahan." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 1, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Loyalitas sejati melindungi kredibilitas jangka panjang BUMN di hadapan regulator melalui kejujuran, koordinasi fungsi kepatuhan, dan bukti perbaikan sistemik. Poin 4 (E): Jujur namun belum meyakinkan regulator akan pencegahan berulang. Poin 3 (D) & Poin 2 (A): Menghindari tanggung jawab. Poin 1 (C): Memalsukan bukti kepada regulator adalah pelanggaran berat.",
  },

  // =========================================================================
  // PILAR ADAPTIF (73..86)
  // =========================================================================
  {
    id: "bumn26_akhlak_73",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Migrasi Sistem Core Operasional Baru)",
    question:
      "Perusahaan BUMN Anda memigrasikan sistem transaksi utama ke platform cloud baru. Pada minggu pertama pasca-migrasi, antarmuka dan alur kerja berubah total sehingga beberapa pekerjaan terasa lebih lambat dari biasa. Respons paling adaptif adalah:",
    options: [
      { id: "a", text: "Menolak memakai platform baru dan tetap mencatat transaksi di formulir kertas." },
      { id: "b", text: "Mengeluh sepanjang hari di grup cabang agar manajemen membatalkan migrasi." },
      { id: "c", text: "Cepat mempelajari panduan alur baru, mencatat bug atau hambatan nyata secara terstruktur untuk tim TI, dan menyusun tips pintasan kerja bagi rekan unit agar masa transisi berjalan mulus." },
      { id: "d", text: "Menggunakan sistem baru seperlunya saja sambil menunggu versi pembaruan bulan depan." },
      { id: "e", text: "Beradaptasi sendiri secara diam-diam tanpa melaporkan temuan kendala ke tim TI." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 3, e: 4 },
    discussion:
      "Poin 5 (C): Cepat menyesuaikan diri menghadapi perubahan teknologi sekaligus proaktif memberi umpan balik terstruktur ke TI dan mempercepat kurva belajar tim. Poin 4 (E): Cepat beradaptasi pribadi namun melewatkan kontribusi perbaikan sistem. Poin 3 (D), Poin 2 (B), dan Poin 1 (A): Resisten terhadap transformasi digital perusahaan.",
  },
  {
    id: "bumn26_akhlak_74",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Inovasi Layanan Self-Service Mengurai Antrean)",
    question:
      "Antrean pelanggan di cabang BUMN Anda selalu memanjang di pagi hari karena 60% pengunjung hanya ingin mencetak mutasi atau memperbarui data kontak sederhana. Gagasan inovatif paling mencerminkan nilai Adaptif adalah:",
    options: [
      { id: "a", text: "Menambah kursi tunggu di lobi supaya pelanggan lebih sabar mengantre lama." },
      { id: "b", text: "Membatasi jam penerimaan pengunjung hanya sampai pukul 11.00 WIB." },
      { id: "c", text: "Memasang spanduk pengumuman agar pelanggan datang di hari lain yang lebih sepi." },
      { id: "d", text: "Mengusulkan penyediaan kios layanan mandiri (self-service) dan pemandu aktivasi aplikasi mobile di area lobi agar transaksi sederhana selesai dalam hitungan menit, sementara loket fokus pada kasus kompleks." },
      { id: "e", text: "Meminta petugas loket mempercepat pelayanan tanpa memangkas beban transaksi sederhana." },
    ],
    correct: "d",
    scores: { a: 3, b: 1, c: 2, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Terus berinovasi dan mengembangkan kreativitas berbasis pola data antrean (60% transaksi sederhana dialihkan ke self-service & digital) sehingga layanan jauh lebih cepat dan efisien. Poin 4 (E): Berusaha cepat tetapi rawan kesalahan karena akar antrean belum diubah. Poin 3 (A), Poin 2 (C), dan Poin 1 (B): Tidak menyelesaikan masalah produktivitas layanan.",
  },
  {
    id: "bumn26_akhlak_75",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Respons Cepat terhadap Disrupsi Kompetitor)",
    question:
      "Seorang pesaing swasta baru saja meluncurkan layanan pengiriman ekspres dengan fitur pelacakan waktu nyata (real-time) dan mulai menarik sebagian klien ritel cabang BUMN Anda. Sikap paling adaptif Anda adalah:",
    options: [
      { id: "a", text: "Mengabaikannya karena yakin nama besar BUMN tidak akan tergantikan." },
      { id: "b", text: "Menyebarkan rumor negatif tentang kualitas pesaing kepada pelanggan lama." },
      { id: "c", text: "Mengajukan penurunan harga drastis di bawah biaya operasional supaya klien tidak pindah." },
      { id: "d", text: "Menunggu instruksi strategi tahunan dari kantor pusat tanpa mengumpulkan masukan klien." },
      { id: "e", text: "Segera mewawancarai klien untuk memetakan fitur yang paling dibutuhkan, mengajukan pilot inovasi pelacakan real-time & jaminan ketepatan waktu bersama tim produk, serta memperkuat layanan purnajual." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Bertindak proaktif merespons disrupsi pasar dengan riset kebutuhan pelanggan dan usulan inovasi nilai tambah yang sehat serta berkelanjutan. Poin 4 (D): Tertib struktur tapi terlalu pasif melihat perubahan pasar cepat. Poin 3 (C): Perang harga merusak margin perusahaan. Poin 2 (A) & Poin 1 (B): Meremehkan persaingan atau bertindak tidak etis.",
  },
  {
    id: "bumn26_akhlak_76",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Penyesuaian Rencana Saat Gangguan Rantai Pasok)",
    question:
      "Pemasok utama komponen energi terbarukan dari luar negeri mengalami keterlambatan pengiriman 4 minggu akibat gangguan rute pelayaran global, mengancam jadwal proyek BUMN Anda. Langkah paling adaptif adalah:",
    options: [
      { id: "a", text: "Segera mengaktifkan rencana kontinjensi: menata ulang urutan pekerjaan lapangan yang belum butuh komponen tersebut, mengevaluasi pemasok cadangan tersertifikasi dalam negeri (TKDN), dan memperbarui jadwal proyek bersama pemangku kepentingan." },
      { id: "b", text: "Menghentikan seluruh aktivitas konstruksi di lapangan hingga kapal pemasok utama tiba." },
      { id: "c", text: "Membeli komponen murah tanpa sertifikasi mutu di pasar bebas agar jadwal tidak mundur." },
      { id: "d", text: "Menunggu dua minggu lagi dengan harapan pelayaran kembali normal dengan sendirinya." },
      { id: "e", text: "Hanya melaporkan keterlambatan ke manajemen tanpa menyiapkan penyesuaian urutan kerja." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 3, e: 4 },
    discussion:
      "Poin 5 (A): Mengelola disrupsi eksternal secara tangkas melalui re-sequencing pekerjaan lapangan, optimalisasi pemasok tersertifikasi/TKDN, dan komunikasi jadwal transparan. Poin 4 (E): Transparan melapor tetapi belum menyertakan solusi kontinjensi. Poin 3 (D) & Poin 2 (B): Pasif membiarkan proyek terhenti. Poin 1 (C): Membeli barang tanpa standar mutu membahayakan proyek.",
  },
  {
    id: "bumn26_akhlak_77",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Mengubah Kritik Pelanggan Menjadi Perbaikan Produk)",
    question:
      "Ulasan aplikasi layanan BUMN Anda di toko aplikasi turun dari 4,5 menjadi 3,6 bintang dalam sebulan terakhir, mayoritas mengeluhkan proses verifikasi wajah yang sering gagal di ponsel kelas menengah. Tindakan paling adaptif adalah:",
    options: [
      { id: "a", text: "Meminta seluruh pegawai memberi ulasan bintang 5 supaya skor rata-rata naik lagi." },
      { id: "b", text: "Menganalisis pola keluhan pengguna berdasarkan tipe perangkat, menggandeng tim pengembang untuk menguji dan menyederhanakan alur verifikasi agar stabil di perangkat spesifikasi menengah, lalu mengukur kembali tingkat keberhasilannya." },
      { id: "c", text: "Membalas ulasan dengan menyarankan pengguna mengganti ponsel ke model yang lebih mahal." },
      { id: "d", text: "Menutup kolom ulasan atau mengabaikannya karena dianggap keluhan minor." },
      { id: "e", text: "Menambahkan teks tips pencahayaan di halaman bantuan tanpa memperbaiki performa kamera di aplikasi." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 1, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Menggunakan umpan balik pasar secara objektif untuk melakukan iterasi produk berbasis data nyata pengguna hingga akar kegagalan teknis terselesaikan. Poin 4 (E): Membantu sedikit melalui edukasi pengguna tetapi belum menyentuh inti kendala teknis. Poin 3 (D), Poin 2 (A), dan Poin 1 (C): Mengabaikan atau memanipulasi suara pelanggan.",
  },
  {
    id: "bumn26_akhlak_78",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Eksperimen Terukur / Pilot Program Skema Baru)",
    question:
      "Anda memiliki ide skema poin loyalitas baru untuk meningkatkan transaksi pelanggan UMKM, namun beberapa anggota tim khawatir biaya promosinya bisa membengkak jika langsung diterapkan secara nasional. Pendekatan paling adaptif adalah:",
    options: [
      { id: "a", text: "Langsung membatalkan ide tersebut agar tidak perlu berdebat dengan tim." },
      { id: "b", text: "Memaksakan peluncuran serentak nasional agar dampaknya cepat terasa besar." },
      { id: "c", text: "Mengusulkan uji coba terbatas (pilot project) selama 30 hari di dua cabang representatif dengan pagu anggaran terkendali dan indikator ROI jelas sebelum memutuskan ekspansi skala nasional." },
      { id: "d", text: "Menjalankan ide tersebut diam-diam di cabang Anda tanpa persetujuan anggaran." },
      { id: "e", text: "Menyimpan ide itu sampai tahun depan menunggu ada pesaing yang mencobanya dulu." },
    ],
    correct: "c",
    scores: { a: 3, b: 2, c: 5, d: 1, e: 4 },
    discussion:
      "Poin 5 (C): Menerapkan budaya inovasi cerdas berbasis eksperimen terukur (pilot & uji ROI) sehingga risiko finansial terkendali sekaligus ruang kreativitas tetap hidup. Poin 4 (E): Berhati-hati tetapi kehilangan momentum keunggulan awal. Poin 3 (A): Mudah menyerah berinovasi. Poin 2 (B) & Poin 1 (D): Mengambil risiko tak terukur atau melanggar tata kelola.",
  },
  {
    id: "bumn26_akhlak_79",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Adopsi Praktik ESG & Efisiensi Energi Hijau)",
    question:
      "BUMN tempat Anda bekerja menetapkan peta jalan transisi menuju operasi rendah karbon (net-zero) dengan target pengurangan kertas dan konsumsi listrik kantor 20% tahun ini. Kontribusi proaktif paling adaptif dari Anda adalah:",
    options: [
      { id: "a", text: "Menganggap target lingkungan hanya slogan hubungan masyarakat di laporan tahunan." },
      { id: "b", text: "Tetap mencetak seluruh dokumen rapat ratusan halaman karena lebih enak dicoret di kertas." },
      { id: "c", text: "Hanya mematikan lampu meja sendiri saat pulang tanpa mengusulkan perubahan pola kerja unit." },
      { id: "d", text: "Menginisiasi alur persetujuan dokumen tanpa kertas (paperless) berbasis tanda tangan digital di unit Anda, memantau penghematan kertas/listrik bulanan, dan mengajak rekan membiasakan rapat tanpa cetakan." },
      { id: "e", text: "Menunggu surat edaran sanksi dari kantor pusat sebelum mengubah kebiasaan cetak dokumen." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 4, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Proaktif menerjemahkan arah strategis ESG perusahaan menjadi inovasi operasional konkret (paperless & pemantauan penghematan) di tingkat unit kerja. Poin 4 (C): Sudah berkontribusi secara personal namun belum menciptakan dampak sistemik di unit. Poin 3 (E), Poin 2 (B), dan Poin 1 (A): Lamban atau abai terhadap agenda keberlanjutan.",
  },
  {
    id: "bumn26_akhlak_80",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Menyederhanakan Birokrasi Internal dengan Otomasi)",
    question:
      "Proses pengajuan izin pemeliharaan aset di unit Anda masih memerlukan 6 formulir fisik berulang yang menghabiskan 5 hari kerja hanya untuk verifikasi tanda tangan. Langkah proaktif Anda adalah:",
    options: [
      { id: "a", text: "Tetap mengikutinya tanpa pertanyaan karena memang sudah seperti itu sejak lama." },
      { id: "b", text: "Melewati beberapa tahap tanda tangan secara sepihak agar pekerjaan lebih cepat." },
      { id: "c", text: "Mengeluhkan lamanya birokrasi di setiap rapat tanpa membawa rancangan perbaikan." },
      { id: "d", text: "Meminta penambahan staf kurir internal untuk mengantar map formulir antar-lantai lebih cepat." },
      { id: "e", text: "Memetakan langkah yang tumpang tindih, merancang usulan satu formulir digital terpadu dengan alur persetujuan paralel yang tetap memenuhi syarat audit, lalu mengajukannya ke pimpinan untuk diuji coba." },
    ],
    correct: "e",
    scores: { a: 3, b: 1, c: 2, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Memangkas inefisiensi dari akarnya melalui simplifikasi proses dan digitalisasi alur persetujuan tanpa mengorbankan kepatuhan audit. Poin 4 (D): Mempercepat sedikit secara fisik tapi belum menyelesaikan duplikasi 6 formulir. Poin 3 (A): Nyaman dengan status quo. Poin 2 (C) & Poin 1 (B): Hanya mengeluh atau melanggar pengendalian internal.",
  },
  {
    id: "bumn26_akhlak_81",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Penyesuaian Cepat pada Perubahan Regulasi Sektor)",
    question:
      "Kementerian dan regulator baru saja menerbitkan ketentuan tarif serta standar pelaporan baru yang berlaku efektif 30 hari lagi, sementara sistem laporan unit Anda masih menggunakan format lama. Langkah paling sigap adalah:",
    options: [
      { id: "a", text: "Segera mempelajari perubahan regulasi tersebut, memetakan gap antara format lama dan baru, menyusun jadwal penyesuaian template bersama tim TI/keuangan, dan melakukan simulasi uji kirim sebelum tanggal efektif." },
      { id: "b", text: "Menunggu surat teguran dari regulator dulu baru menyesuaikan format laporan." },
      { id: "c", text: "Berharap masa berlaku aturan akan diperpanjang oleh pemerintah seperti sebelumnya." },
      { id: "d", text: "Baru mulai membaca rincian regulasinya seminggu sebelum batas efektif berlaku." },
      { id: "e", text: "Menyesuaikan laporan secara manual pada hari terakhir tanpa memperbarui sistem." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 3, e: 4 },
    discussion:
      "Poin 5 (A): Bertindak proaktif dan terencana menghadapi perubahan regulasi melalui pemetaan gap, koordinasi lintas fungsi, dan uji coba sebelum tenggat sehingga transisi 100% patuh tanpa kepanikan. Poin 4 (E): Tetap berusaha memenuhi aturan namun rentan salah hitung dan tidak berkelanjutan. Poin 3 (D), Poin 2 (C), dan Poin 1 (B): Terlambat mengantisipasi perubahan.",
  },
  {
    id: "bumn26_akhlak_82",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Mengadopsi AI & Analitik secara Bertanggung Jawab)",
    question:
      "Perusahaan mulai memperkenalkan asisten AI internal yang aman untuk mempercepat perangkuman ribuan laporan keluhan pelanggan. Sebagian rekan khawatir alat baru itu sulit dipelajari. Sikap paling adaptif Anda adalah:",
    options: [
      { id: "a", text: "Menolak memakai AI karena takut kualitas analisis manusia tergantikan." },
      { id: "b", text: "Mempelajari penggunaan asisten AI resmi perusahaan sesuai pedoman keamanan data, memverifikasi akurasi keluarannya secara kritis, dan memanfaatkan waktu hematnya untuk merancang strategi layanan lebih mendalam." },
      { id: "c", text: "Langsung menyalin-tempel seluruh keluaran AI ke laporan direksi tanpa memeriksa ulang datanya." },
      { id: "d", text: "Memasukkan data rahasia nasabah ke layanan AI publik gratis di luar sistem resmi perusahaan." },
      { id: "e", text: "Membiarkan rekan lain mencobanya dulu selama enam bulan sebelum Anda ikut memakai." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 3, d: 1, e: 4 },
    discussion:
      "Poin 5 (B): Adaptif terhadap teknologi baru secara cerdas dan bertanggung jawab: memakai platform resmi aman, tetap menjaga verifikasi kritis manusia, dan mengalihkan efisiensi ke pekerjaan bernilai strategis tinggi. Poin 4 (E): Terlalu lambat mengadopsi inovasi. Poin 3 (C): Mengandalkan AI secara buta berisiko halusinasi data. Poin 2 (A) & Poin 1 (D): Resisten atau membocorkan data ke layanan tidak resmi.",
  },
  {
    id: "bumn26_akhlak_83",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Menyesuaikan Komunikasi dengan Segmen Pelanggan Baru)",
    question:
      "Data demografi menunjukkan 45% nasabah baru produk investasi BUMN Anda kini berasal dari segmen pekerja muda yang lebih menyukai konten visual singkat dan bahasa lugas daripada brosur cetak penuh istilah teknis. Respons paling adaptif adalah:",
    options: [
      { id: "a", text: "Tetap mempertahankan brosur cetak panjang agar kesan formal lembaga keuangan terjaga." },
      { id: "b", text: "Menganggap segmen pekerja muda belum penting karena nominal awalnya masih kecil." },
      { id: "c", text: "Mengusulkan adaptasi materi edukasi ke format infografis interaktif dan video pendek yang akurat secara regulasi namun mudah dicerna, sambil tetap menjaga kejelasan risiko produk." },
      { id: "d", text: "Menggunakan bahasa gaul berlebihan tanpa mencantumkan rincian risiko produk." },
      { id: "e", text: "Mengunggah versi PDF brosur cetak lama ke media sosial tanpa mengubah format tampilannya." },
    ],
    correct: "c",
    scores: { a: 3, b: 1, c: 5, d: 2, e: 4 },
    discussion:
      "Poin 5 (C): Membaca pergeseran perilaku pasar dengan cepat dan berinovasi dalam format komunikasi digital yang relevan bagi segmen muda tanpa mengorbankan kepatuhan keterbukaan risiko. Poin 4 (E): Sudah memanfaatkan kanal digital namun formatnya belum disesuaikan dengan kebiasaan pembaca. Poin 3 (A), Poin 2 (D), dan Poin 1 (B): Tidak adaptif atau mengabaikan perlindungan konsumen.",
  },
  {
    id: "bumn26_akhlak_84",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Fleksibilitas Mengelola Proyek Lintas Zona Waktu)",
    question:
      "Anda masuk tim sinergi proyek yang anggotanya tersebar di WIB, WITA, dan WIT serta satu mitra teknologi di luar negeri. Rapat sinkron sering terhambat perbedaan jam kerja. Solusi adaptif terbaik adalah:",
    options: [
      { id: "a", text: "Memaksa seluruh anggota mengikuti jam kerja kantor pusat tanpa mempertimbangkan zona waktu lain." },
      { id: "b", text: "Mengurangi koordinasi dan membiarkan tiap wilayah bekerja sendiri-sendiri." },
      { id: "c", text: "Menjadwalkan rapat harian dua jam di malam hari setiap hari kerja." },
      { id: "d", text: "Menerapkan pola kerja asinkron berbasis papan progres digital untuk pembaruan rutin dan membatasi rapat sinkron singkat hanya pada jam irisan yang adil bagi seluruh zona waktu." },
      { id: "e", text: "Menggilir waktu rapat tanpa mengubah budaya rapat panjang untuk sekadar membaca status." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Beradaptasi pada pola kerja terdistribusi modern dengan memanfaatkan dokumentasi asinkron untuk hal rutin dan jam irisan singkat untuk keputusan penting. Poin 4 (E): Sudah adil menggilir jam, namun belum mengoptimalkan efisiensi kerja asinkron. Poin 3 (C), Poin 2 (A), dan Poin 1 (B): Memicu kelelahan atau memutus koordinasi.",
  },
  {
    id: "bumn26_akhlak_85",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Terbuka Menerima Metode Kerja Baru dari Rekan Junior)",
    question:
      "Seorang staf baru yang lebih junior mengusulkan cara pengelompokan data persediaan yang terbukti memangkas waktu audit gudang hingga 40% dibanding metode yang Anda susun tiga tahun lalu. Sikap paling adaptif Anda adalah:",
    options: [
      { id: "a", text: "Menolak usulannya karena merasa metode lama Anda sudah terbukti stabil bertahun-tahun." },
      { id: "b", text: "Mengambil idenya lalu menyampaikannya ke atasan seolah-olah rancangan Anda sendiri." },
      { id: "c", text: "Membiarkannya memakai metode itu sendiri sementara seluruh tim tetap memakai cara lama." },
      { id: "d", text: "Menyetujui idenya secara lisan namun menunda penerapannya tanpa jadwal pasti." },
      { id: "e", text: "Mengapresiasi inisiatifnya secara terbuka, menguji keandalan metode barunya bersama tim, dan mengadopsinya sebagai standar unit dengan memberikan pengakuan penuh atas kontribusinya." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Terbuka terhadap pembaruan dari siapa pun tanpa ego senioritas, memvalidasi efektivitasnya secara objektif, dan memberi pengakuan jujur atas inovasi rekan. Poin 4 (D): Terbuka secara wacana tapi lamban eksekusi. Poin 3 (C): Tidak menyeragamkan perbaikan bagi tim. Poin 2 (A) & Poin 1 (B): Kaku terhadap perubahan atau tidak berintegritas.",
  },
  {
    id: "bumn26_akhlak_86",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Ketangkasan Mengubah Format Layanan Saat Gangguan Cuaca)",
    question:
      "Hujan ekstrem dan genangan menutup akses jalan utama menuju gerai layanan fisik BUMN Anda pada hari jatuh tempo pembayaran banyak pelanggan. Langkah tanggap paling adaptif adalah:",
    options: [
      { id: "a", text: "Segera mengaktifkan layanan jarak jauh (call center/WhatsApp resmi/aplikasi), mengumumkan panduan kanal alternatif beserta opsi relaksasi administrasi yang disetujui manajemen ke pelanggan terdampak, dan mengamankan peralatan gerai." },
      { id: "b", text: "Menutup gerai tanpa pengumuman apa pun dan menunggu banjir surut besok." },
      { id: "c", text: "Tetap memaksa seluruh staf menerobos banjir tinggi demi membuka loket fisik." },
      { id: "d", text: "Menempel kertas pengumuman tutup di pintu kaca gerai saja tanpa informasi di kanal digital." },
      { id: "e", text: "Meminta pelanggan datang ke cabang kota lain tanpa menginformasikan opsi transaksi daring." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 3, e: 4 },
    discussion:
      "Poin 5 (A): Menggabungkan keselamatan pegawai/aset dengan kelangsungan layanan pelanggan (business continuity) secara tangkas lewat kanal digital dan komunikasi proaktif. Poin 4 (E): Memberi alternatif fisik tetapi belum memaksimalkan layanan daring yang lebih aman. Poin 3 (D) & Poin 2 (B): Kurang informatif bagi pelanggan terdampak. Poin 1 (C): Membahayakan keselamatan jiwa pegawai.",
  },

  // =========================================================================
  // PILAR KOLABORATIF (87..100)
  // =========================================================================
  {
    id: "bumn26_akhlak_87",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Sinergi Lintas BUMN dalam Ekosistem Holding)",
    question:
      "BUMN logistik tempat Anda bekerja sedang mengembangkan pusat distribusi baru yang juga membutuhkan pembiayaan mitra UMKM dan sistem pembayaran digital. Dua BUMN lain dalam ekosistem sudah memiliki layanan perbankan dan QRIS yang siap pakai. Pendekatan paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Membangun aplikasi pembayaran sendiri dari nol agar seluruh pendapatan tercatat di unit Anda saja." },
      { id: "b", text: "Menginisiasi kerja sama sinergi BUMN dengan perjanjian tingkat layanan (SLA) dan skema bagi nilai yang transparan sehingga keahlian masing-masing perusahaan saling menguatkan dan cepat memberi nilai tambah bagi pelanggan." },
      { id: "c", text: "Meminta BUMN mitra memberi layanan gratis tanpa menyusun perjanjian kerja sama tertulis." },
      { id: "d", text: "Bekerja sama seadanya secara informal hanya untuk tahap peluncuran seremonial." },
      { id: "e", text: "Menunda integrasi pembayaran sampai seluruh bangunan fisik beroperasi dua tahun lagi." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 3, d: 4, e: 1 },
    discussion:
      "Poin 5 (B): Menggerakkan pemanfaatan berbagai sumber daya lintas BUMN secara profesional, saling menguntungkan, dan terukur (SLA & tata kelola jelas) demi percepatan nilai tambah pelanggan. Poin 4 (D): Ada niat kolaborasi tetapi belum berkelanjutan. Poin 3 (C): Tidak sehat secara tata kelola bisnis. Poin 2 (A) & Poin 1 (E): Mentalitas silo dan memboroskan investasi.",
  },
  {
    id: "bumn26_akhlak_88",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Koordinasi Tim Bisnis, TI & Hukum Saat Rilis Produk)",
    question:
      "Sebagai manajer produk di BUMN, Anda sering mendapati proyek peluncuran fitur baru terhambat di minggu terakhir karena tim hukum dan manajemen risiko baru dilibatkan setelah pengembangan selesai. Perbaikan paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Meminta pimpinan memangkas kewenangan tinjauan tim hukum agar rilis lebih cepat." },
      { id: "b", text: "Mengirimkan dokumen produk final ke tim hukum dua hari sebelum peluncuran dengan label sangat mendesak." },
      { id: "c", text: "Melibatkan perwakilan tim TI, hukum, kepatuhan, dan manajemen risiko sejak tahap desain awal (kick-off) dalam forum lintas fungsi berkala agar persyaratan regulasi dan mitigasi risiko langsung menyatu dalam produk." },
      { id: "d", text: "Meminta tim bisnis merangkap mempelajari aturan hukum sendiri tanpa berkonsultasi ke divisi legal." },
      { id: "e", text: "Memajukan pengiriman dokumen final dari dua hari menjadi lima hari sebelum rilis tanpa diskusi awal." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 3, e: 4 },
    discussion:
      "Poin 5 (C): Memberi kesempatan berbagai fungsi berkontribusi sejak awal (cross-functional collaboration) sehingga risiko terdeteksi dini, rework hilang, dan peluncuran produk lebih cepat serta patuh aturan. Poin 4 (E): Memberi waktu lebih sedikit panjang namun belum melibatkan perspektif mereka sejak perancangan. Poin 3 (D), Poin 2 (B), dan Poin 1 (A): Menghindari kolaborasi lintas keahlian.",
  },
  {
    id: "bumn26_akhlak_89",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Kemitraan Komunitas & Pemda pada Proyek Infrastruktur)",
    question:
      "Pembangunan gardu infrastruktur BUMN di sebuah kecamatan sempat menimbulkan kekhawatiran warga sekitar mengenai dampak kebisingan konstruksi dan akses jalan desa. Langkah paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Tetap melanjutkan pekerjaan konstruksi tanpa dialog karena izin prinsip dari pusat sudah keluar." },
      { id: "b", text: "Menyerahkan sepenuhnya komunikasi dengan warga kepada kontraktor lapangan." },
      { id: "c", text: "Membagikan brosur satu arah tanpa membuka forum tanya jawab bersama tokoh masyarakat." },
      { id: "d", text: "Menggandeng pemerintah daerah dan tokoh masyarakat dalam forum sosialisasi terbuka, menyerap aspirasi warga, menyepakati jadwal kerja minim gangguan serta perbaikan akses jalan, dan melibatkan tenaga kerja lokal sesuai kualifikasi." },
      { id: "e", text: "Mengadakan pertemuan singkat dengan kepala desa saja tanpa menyepakati rencana mitigasi tertulis." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Membangun kolaborasi inklusif bersama pemda dan warga sekitar sehingga proyek strategis berjalan lancar tanpa konflik sosial sekaligus memberi manfaat langsung bagi masyarakat lokal. Poin 4 (E): Ada komunikasi awal namun belum menyepakati mitigasi transparan bersama warga. Poin 3 (C), Poin 2 (B), dan Poin 1 (A): Mengabaikan kolaborasi pemangku kepentingan.",
  },
  {
    id: "bumn26_akhlak_90",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Berbagi Kapasitas Fasilitas Antar-Anak Usaha)",
    question:
      "Gudang pendingin milik anak usaha BUMN Anda hanya terpakai 60% kapasitasnya pada kuartal ini, sementara anak usaha lain dalam satu grup sedang kesulitan mencari ruang penyimpanan tambahan menjelang musim panen. Sikap paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Membiarkan ruang 40% itu kosong supaya biaya listrik dan pemeliharaan unit Anda tetap rendah." },
      { id: "b", text: "Menyewakan ruang tersebut ke pihak luar dengan harga lebih murah daripada menawarkannya ke sesama grup." },
      { id: "c", text: "Menunggu anak usaha lain datang memohon secara resmi baru mempertimbangkannya." },
      { id: "d", text: "Menawarkan ruang tersebut dengan harga jauh di atas pasar demi mendongkrak laba unit sendiri." },
      { id: "e", text: "Secara proaktif menawarkan pemanfaatan bersama sisa kapasitas 40% tersebut kepada anak usaha terkait dengan skema pembagian biaya (cost-sharing) wajar sesuai aturan transaksi afiliasi agar aset grup optimal." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 4, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Mengoptimalkan sumber daya bersama lintas grup secara proaktif dan sesuai prinsip kewajaran (arm's length) sehingga efisiensi dan daya saing holding meningkat menyeluruh. Poin 4 (C): Terbuka membantu tetapi kurang proaktif. Poin 3 (D), Poin 2 (A), dan Poin 1 (B): Ego sektoral yang merugikan sinergi grup.",
  },
  {
    id: "bumn26_akhlak_91",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Integrasi Data Pelanggan Lintas Kanal Layanan)",
    question:
      "Pelanggan BUMN sering kesal karena setelah menyampaikan keluhan lewat call center, mereka harus menceritakan ulang kronologi dari awal ketika datang ke kantor cabang karena kedua kanal belum saling berbagi riwayat tiket. Usulan paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Menginisiasi proyek integrasi sistem tiket CRM bersama antara tim call center, cabang, dan TI sehingga seluruh kanal berbagi riwayat penanganan real-time dan pelanggan merasakan layanan satu pintu." },
      { id: "b", text: "Menyuruh pelanggan selalu mencetak sendiri transkrip percakapan call center sebelum ke cabang." },
      { id: "c", text: "Menyalahkan tim call center karena dianggap tidak mengirim email laporan tiap sore ke cabang." },
      { id: "d", text: "Membuat grup chat manual antar-cabang dan call center untuk saling bertanya kasus pelanggan." },
      { id: "e", text: "Meminta pelanggan menyelesaikan kasusnya lewat satu kanal saja sejak awal." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Meruntuhkan sekat antar-unit melalui kolaborasi sistemik (CRM terintegrasi lintas kanal) yang langsung meningkatkan kepuasan pelanggan dan produktivitas petugas. Poin 4 (D): Berusaha menjembatani koordinasi tetapi cara manual sulit diskalakan dan rawan privasi data. Poin 3 (E), Poin 2 (B), dan Poin 1 (C): Membebankan masalah silo internal ke pelanggan.",
  },
  {
    id: "bumn26_akhlak_92",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Ko-Kreasi Solusi Bersama Klien Korporasi B2B)",
    question:
      "Sebuah klien korporasi strategis menghadapi penurunan efisiensi rantai pasok dan meminta solusi khusus dari BUMN Anda. Paket layanan standar yang ada saat ini hanya menjawab 70% kebutuhan mereka. Pendekatan paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Memaksa klien membeli paket standar saja karena paling mudah dikelola tim internal." },
      { id: "b", text: "Mengadakan lokakarya bersama (co-creation) yang melibatkan tim operasional klien dan ahli teknis internal untuk merancang solusi terpadu yang sesuai kebutuhan lapangan sekaligus tetap layak secara bisnis." },
      { id: "c", text: "Menolak permintaan klien karena dianggap terlalu rumit dan berbeda dari brosur layanan." },
      { id: "d", text: "Langsung menjanjikan seluruh permintaan klien tanpa mengecek kesiapan tim operasional internal." },
      { id: "e", text: "Mengirimkan daftar layanan tambahan lewat email agar klien memilih sendiri tanpa pendampingan." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 1, d: 2, e: 4 },
    discussion:
      "Poin 5 (B): Membangun kemitraan strategis jangka panjang melalui ko-kreasi bersama klien dan tim teknis internal untuk menghasilkan nilai tambah bersama yang realistis. Poin 4 (E): Memberi pilihan namun kurang kolaboratif menggali kebutuhan bersama. Poin 3 (A): Kaku. Poin 2 (D) & Poin 1 (C): Overpromise tanpa koordinasi internal atau menolak peluang kemitraan.",
  },
  {
    id: "bumn26_akhlak_93",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Kemitraan Riset dengan Perguruan Tinggi Lokal)",
    question:
      "Unit R&D BUMN Anda perlu mengembangkan teknologi pengolahan limbah ramah lingkungan dengan anggaran riset terbatas, sementara dua universitas negeri terdekat memiliki laboratorium dan peneliti di bidang tersebut. Langkah paling tepat adalah:",
    options: [
      { id: "a", text: "Menunda riset tanpa batas waktu sampai perusahaan mampu membeli seluruh alat lab sendiri." },
      { id: "b", text: "Meminta data penelitian mahasiswa secara informal tanpa perjanjian hak kekayaan intelektual." },
      { id: "c", text: "Menginisiasi kemitraan riset terstruktur (joint research) dengan universitas terkait yang mencakup pembagian sumber daya lab, pendanaan terukur, kejelasan hak kekayaan intelektual, dan uji coba di fasilitas BUMN." },
      { id: "d", text: "Menyerahkan seluruh masalah riset ke pihak luar tanpa keterlibatan insinyur internal." },
      { id: "e", text: "Mengundang dosen menjadi pembicara seminar satu kali tanpa agenda riset lanjutan." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 3, e: 4 },
    discussion:
      "Poin 5 (C): Menerapkan kolaborasi triple-helix (industri BUMN dan perguruan tinggi) secara profesional, saling menguntungkan, dan jelas tata kelola HKI sehingga inovasi terwujud efisien. Poin 4 (E): Membuka jejaring awal tapi belum menghasilkan riset kolaboratif. Poin 3 (D): Tidak ada transfer teknologi ke tim internal. Poin 2 (A) & Poin 1 (B): Pasif atau melanggar etika akademik.",
  },
  {
    id: "bumn26_akhlak_94",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Menyelaraskan Target Penjualan & Kapasitas Operasional)",
    question:
      "Tim penjualan cabang merencanakan promo besar-besaran akhir bulan yang diperkirakan menggandakan volume pengiriman. Sebagai koordinator penjualan, langkah paling kolaboratif sebelum promo diumumkan adalah:",
    options: [
      { id: "a", text: "Langsung meluncurkan promo ke publik dan membiarkan tim operasional menyesuaikan diri di belakang." },
      { id: "b", text: "Memberi tahu tim operasional pada pagi hari saat promo resmi dimulai." },
      { id: "c", text: "Memangkas target promo secara sepihak agar tidak perlu repot berkoordinasi." },
      { id: "d", text: "Duduk bersama tim operasional, gudang, dan layanan pelanggan jauh hari sebelumnya untuk menyelaraskan perkiraan volume, kapasitas armada, dan rencana cadangan sehingga janji promo ke pelanggan 100% terpenuhi." },
      { id: "e", text: "Mengirimkan salinan poster promo lewat email ke kepala gudang tanpa sesi diskusi kapasitas." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menjaga keselarasan rantai nilai internal (sales, operasi, gudang, CS) sejak perencanaan agar pertumbuhan penjualan diikuti kepuasan pelanggan yang terjaga. Poin 4 (E): Ada informasi awal tetapi komunikasi satu arah tidak memastikan kesiapan kapasitas. Poin 3 (C), Poin 2 (B), dan Poin 1 (A): Gagal berkolaborasi antar-fungsi.",
  },
  {
    id: "bumn26_akhlak_95",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Sinergi Penanganan Tanggap Darurat Bencana Alam)",
    question:
      "Gempa bumi melanda salah satu kabupaten wilayah operasi BUMN Anda. Beberapa BUMN lain, BPBD, dan relawan lokal juga mulai mengirim bantuan logistik yang rawan tumpang tindih di satu posko sementara desa terpencil belum tersentuh. Langkah paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Menyalurkan bantuan sendiri hanya di tepi jalan utama supaya spanduk perusahaan mudah difoto." },
      { id: "b", text: "Menunggu seluruh lembaga lain selesai menyalurkan dulu baru perusahaan bergerak minggu depan." },
      { id: "c", text: "Membagikan seluruh logistik langsung ke satu posko terdekat agar cepat habis dan selesai." },
      { id: "d", text: "Berkoordinasi hanya dengan sesama unit internal perusahaan tanpa terhubung ke posko BPBD." },
      { id: "e", text: "Bergabung dalam posko terpadu Satgas BUMN dan BPBD daerah untuk menyinkronkan data kebutuhan riil, membagi zona distribusi hingga wilayah terpencil, dan memastikan bantuan tepat sasaran tanpa tumpang tindih." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menggerakkan kolaborasi terpadu lintas BUMN, pemerintah daerah (BPBD), dan relawan sehingga distribusi kemanusiaan adil, cepat, dan menjangkau titik paling membutuhkan. Poin 4 (D): Terkoordinasi di internal tetapi masih berisiko duplikasi dengan lembaga lain. Poin 3 (C), Poin 2 (B), dan Poin 1 (A): Tidak kolaboratif atau mengutamakan pencitraan.",
  },
  {
    id: "bumn26_akhlak_96",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Dialog Konstruktif Bersama Serikat Pekerja)",
    question:
      "Manajemen berencana menerapkan sistem pemantauan produktivitas berbasis aplikasi lapangan, namun perwakilan serikat pekerja khawatir kebijakan itu memicu beban berlebih tanpa kejelasan aturan lembur. Sebagai perwakilan tim implementasi, langkah terbaik adalah:",
    options: [
      { id: "a", text: "Mengundang perwakilan serikat pekerja berdialog terbuka sejak tahap perancangan, memaparkan transparansi tujuan aplikasi, menyerap masukan soal perlindungan jam kerja, dan menyepakati pedoman implementasi bersama." },
      { id: "b", text: "Mewajibkan pemasangan aplikasi secara sepihak mulai besok pagi tanpa sosialisasi." },
      { id: "c", text: "Mengabaikan kekhawatiran serikat pekerja karena aplikasi adalah hak penuh manajemen." },
      { id: "d", text: "Mengirimkan selebaran penjelasan setelah aplikasi resmi dijalankan." },
      { id: "e", text: "Membatalkan seluruh rencana digitalisasi lapangan tanpa mencari titik temu." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Membangun hubungan industrial yang harmonis dan kolaboratif melalui pelibatan serikat pekerja sejak awal sehingga produktivitas naik sekaligus hak pekerja terlindungi jelas. Poin 4 (D): Ada sosialisasi tetapi terlambat membuka ruang dialog. Poin 3 (E): Mundur dari inovasi. Poin 2 (C) & Poin 1 (B): Otoriter dan memicu resistensi luas.",
  },
  {
    id: "bumn26_akhlak_97",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Serah Terima Operasi Shift 24/7 Tanpa Celah)",
    question:
      "Di pusat kendali operasional 24/7 BUMN, sering muncul gangguan lanjutan pada awal shift berikutnya karena catatan kendala ringan dari shift sebelumnya hanya disampaikan sekilas secara lisan. Perbaikan paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Menyalahkan operator shift berikutnya karena dianggap kurang teliti bertanya." },
      { id: "b", text: "Menyusun log serah terima shift terstandar (digital handover checklist) bersama seluruh regu shift dan menerapkan briefing lintas shift 10 menit agar konteks kendala, status mitigasi, dan prioritas tersampaikan utuh." },
      { id: "c", text: "Meninggalkan pesan singkat di papan tulis ruangan tanpa memastikan regu berikutnya membacanya." },
      { id: "d", text: "Mencatat detail lengkap hanya untuk shift Anda sendiri tanpa menyepakati format bersama." },
      { id: "e", text: "Meminta pengawas pusat yang mencatat dan menyampaikan semuanya ke tiap regu." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (B): Memperkuat kerja sama antar-regu melalui standar serah terima bersama dan briefing singkat sehingga keandalan operasi 24/7 terjaga tanpa celah informasi. Poin 4 (D): Baik secara inisiatif pribadi namun belum seragam di semua shift. Poin 3 (C), Poin 2 (E), dan Poin 1 (A): Tidak membangun sistem kolaborasi antar-shift.",
  },
  {
    id: "bumn26_akhlak_98",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Apresiasi Terbuka bagi Unit Pendukung Proyek)",
    question:
      "Proyek digitalisasi cabang yang Anda pimpin meraih penghargaan inovasi terbaik perusahaan. Keberhasilan tersebut banyak ditopang kerja senyap tim keuangan, pengadaan, dan infrastruktur TI. Saat diminta menyampaikan sambutan penerimaan penghargaan, sikap paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Menyoroti kerja keras pribadi dan tim inti proyek saja supaya posisi karier Anda makin menonjol." },
      { id: "b", text: "Menyebut sekilas ucapan terima kasih umum tanpa menyinggung peran unit pendukung." },
      { id: "c", text: "Secara terbuka mengakui dan menyebutkan kontribusi penting tim keuangan, pengadaan, TI, serta cabang dalam sambutan, sekaligus mengajak perwakilan lintas unit berbagi panggung apresiasi dan dokumentasi pembelajaran." },
      { id: "d", text: "Mengirim pesan terima kasih pribadi saja ke beberapa orang yang dekat dengan Anda setelah acara." },
      { id: "e", text: "Meminta panitia mencantumkan nama unit pendukung di catatan kaki brosur acara saja." },
    ],
    correct: "c",
    scores: { a: 1, b: 3, c: 5, d: 4, e: 2 },
    discussion:
      "Poin 5 (C): Membangun budaya kolaborasi yang kuat dengan berbagi pengakuan secara tulus dan terbuka kepada seluruh fungsi pendukung yang ikut menyukseskan hasil bersama. Poin 4 (D): Berterima kasih secara personal baik, tetapi pengakuan publik jauh lebih menguatkan semangat sinergi lintas unit. Poin 3 (B), Poin 2 (E), dan Poin 1 (A): Kurang menghargai kerja kolektif.",
  },
  {
    id: "bumn26_akhlak_99",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Penyelarasan Standar Pasca-Integrasi Anak Usaha)",
    question:
      "Dua anak usaha BUMN baru saja digabungkan (merger) untuk memperkuat layanan nasional. Namun masing-masing pihak masih mempertahankan format laporan dan sebutan prosedur lama sehingga komunikasi proyek sering salah paham. Peran terbaik Anda dalam tim integrasi adalah:",
    options: [
      { id: "a", text: "Memaksakan seluruh format perusahaan asal Anda karena asetnya lebih besar." },
      { id: "b", text: "Membiarkan kedua pihak memakai format masing-masing sampai terbiasa sendiri." },
      { id: "c", text: "Membuat dua versi laporan berbeda setiap pekan untuk menyenangkan kedua pihak." },
      { id: "d", text: "Memfasilitasi lokakarya penyelarasan bersama wakil kedua entitas untuk mengambil praktik terbaik dari masing-masing pihak menjadi satu kamus istilah dan standar kerja terpadu." },
      { id: "e", text: "Mengusulkan penggunaan format baru yang dibuat sendiri tanpa meminta masukan wakil entitas lain." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menciptakan integrasi pasca-merger yang kolaboratif dan adil dengan mengadopsi keunggulan terbaik kedua entitas melalui penyusunan standar bersama. Poin 4 (E): Ingin menyatukan standar tetapi kurang partisipatif melibatkan kedua pihak. Poin 3 (C): Duplikasi kerja tidak efisien. Poin 2 (B) & Poin 1 (A): Memperpanjang faksi lama.",
  },
  {
    id: "bumn26_akhlak_100",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Kemitraan Pemasok untuk Standar K3 & Ramah Lingkungan)",
    question:
      "Beberapa kontraktor pemasok lokal mitra BUMN Anda masih kesulitan memenuhi standar baru keselamatan kerja (K3) dan pengelolaan limbah ramah lingkungan yang menjadi syarat keberlanjutan perusahaan. Sikap paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Langsung memutus seluruh mitra lokal tanpa peringatan lalu mengimpor pemasok besar asing." },
      { id: "b", text: "Menutup mata terhadap pelanggaran K3 mitra asalkan harga penawarannya paling murah." },
      { id: "c", text: "Memberikan surat peringatan tertulis berulang kali tanpa membantu mereka memahami standar teknisnya." },
      { id: "d", text: "Meminta mitra belajar sendiri dari internet lalu mengevaluasi ulang setahun kemudian." },
      { id: "e", text: "Menggandeng tim HSE internal dan asosiasi industri untuk menyelenggarakan pembinaan teknis K3 serta pengelolaan limbah bertahap bagi mitra lokal, sambil menetapkan target kepatuhan jelas agar seluruh rantai pasok naik kelas bersama." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Mendorong kolaborasi naik kelas bersama mitra lokal melalui pendampingan teknis K3 dan lingkungan yang terukur tanpa menurunkan standar keselamatan serta keberlanjutan perusahaan. Poin 4 (D): Memberi kesempatan waktu namun tanpa pendampingan nyata. Poin 3 (C): Kaku administratif. Poin 2 (A) & Poin 1 (B): Memutus ekosistem lokal atau mengorbankan standar K3.",
  },
];
