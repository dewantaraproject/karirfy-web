import type { QuestionItem } from "../../types";
import { BUMN_AKHLAK_EXPANSION_PART1 } from "./bumnAkhlakExpansionPart1";
import { BUMN_AKHLAK_EXPANSION_PART2 } from "./bumnAkhlakExpansionPart2";

/**
 * Bank soal terverifikasi Core Values AKHLAK BUMN (100 soal berbobot skala 1-5).
 * Mengacu pada 6 pilar SE Menteri BUMN No. SE-7/MBU/07/2020:
 * Amanah, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif.
 * Dipisahkan secara tegas dari TKP CPNS agar konteks operasional, bisnis, dan layanan BUMN otentik.
 */
const BUMN_AKHLAK_CORE_QUESTIONS: QuestionItem[] = [
  {
    id: "bumn26_akhlak_01",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Integritas Vendor & Pengadaan)",
    question:
      "Anda bertugas mengevaluasi proposal tiga vendor infrastruktur IT di perusahaan BUMN tempat Anda bekerja. Sehari sebelum penetapan pemenang, salah satu vendor mengundang Anda makan malam pribadi dan menawarkan 'uang konsultasi' agar skor teknisnya dinaikkan. Sikap yang paling mencerminkan nilai Amanah adalah:",
    options: [
      { id: "a", text: "Menolak tegas undangan dan penawaran tersebut, mencatat insiden sesuai kebijakan anti-penyuapan perusahaan, serta tetap menilai seluruh vendor secara objektif sesuai kriteria RFP." },
      { id: "b", text: "Menolak uangnya tetapi tetap menghadiri makan malam agar hubungan bisnis tetap baik." },
      { id: "c", text: "Menolak secara singkat lewat pesan tanpa melaporkan upaya penyuapan ke unit kepatuhan." },
      { id: "d", text: "Menyarankan vendor tersebut menyerahkan tawaran lewat atasan langsung Anda." },
      { id: "e", text: "Menerima uangnya dengan catatan Anda tetap memberi nilai seobjektif mungkin." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 4, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Nilai Amanah menuntut integritas penuh: menolak keras undangan dan suap, melaporkan ke fungsi kepatuhan/SMAP perusahaan, serta menjaga objektivitas evaluasi. Poin 4 (C): Menolak tegas sudah benar, tetapi tidak melaporkan potensi penyuapan membuat risiko tetap ada. Poin 3 (B): Menolak uangnya, tetapi menghadiri makan malam pribadi dengan peserta tender tetap membuka konflik kepentingan. Poin 2 (D): Mengarahkan vendor ke atasan tanpa menolak tegas. Poin 1 (E): Menerima uang dari peserta tender adalah suap berat meski berdalih objektif.",
  },
  {
    id: "bumn26_akhlak_02",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Transparansi Kesalahan Proyek)",
    question:
      "Saat menyiapkan laporan kinerja proyek triwulanan untuk direksi, Anda menemukan bahwa realisasi biaya bahan baku di cabang Anda melampaui anggaran 12% akibat kesalahan proyeksi awal. Rekan tim menyarankan agar selisih tersebut digeser sementara ke pos kuartal berikutnya supaya grafik tampak hijau. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menyetujui penggeseran pos anggaran asalkan ditutup diam-diam pada kuartal depan." },
      { id: "b", text: "Menyajikan angka realisasi yang jujur sesuai data aktual, melampirkan analisis akar penyebab deviasi 12%, serta menyertakan rencana mitigasi efisiensi untuk kuartal berikutnya." },
      { id: "c", text: "Menyajikan angka sebenarnya tanpa menjelaskan penyebab maupun solusi perbaikannya." },
      { id: "d", text: "Meminta rekan lain yang menandatangani laporan tersebut agar Anda tidak menanggung risiko." },
      { id: "e", text: "Menghilangkan halaman rincian biaya dan hanya mengirim ringkasan pendapatan." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 4, d: 3, e: 2 },
    discussion:
      "Poin 5 (B): Nilai Amanah bukan hanya jujur menyampaikan angka aktual, melainkan juga bertanggung jawab menyediakan analisis akar masalah dan rencana perbaikan konkret bagi direksi. Poin 4 (C): Jujur secara angka, namun belum disertai tanggung jawab pemecahan masalah. Poin 3 (D): Menghindari tanggung jawab. Poin 2 (E) & Poin 1 (A): Menutupi fakta dan merekayasa laporan keuangan perusahaan.",
  },
  {
    id: "bumn26_akhlak_03",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Peningkatan Kapabilitas & Berbagi Ilmu)",
    question:
      "Divisi operasional Anda mulai menerapkan metode analitik prediktif untuk menekan downtime mesin pabrik. Anda baru saja menyelesaikan sertifikasi terkait topik tersebut dengan biaya perusahaan. Langkah paling tepat mencerminkan nilai Kompeten adalah:",
    options: [
      { id: "a", text: "Menyimpan modul sertifikasi untuk diri sendiri agar posisi Anda di tim tidak tergantikan." },
      { id: "b", text: "Menunggu instruksi manajer sebelum menerapkan metode baru di operasional harian." },
      { id: "c", text: "Menerapkan metode tersebut langsung pada proyek percontohan di unit Anda sekaligus mengadakan sesi sharing knowledge bagi rekan teknisi agar kapabilitas seluruh tim meningkat." },
      { id: "d", text: "Menerapkan metode tersebut hanya pada mesin yang menjadi tanggung jawab pribadi Anda." },
      { id: "e", text: "Mencantumkan sertifikat di profil profesional saja karena metode lama dianggap sudah cukup." },
    ],
    correct: "c",
    scores: { a: 2, b: 3, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Tiga panduan perilaku nilai Kompeten AKHLAK adalah meningkatkan kompetensi diri, membantu orang lain belajar, dan menyelesaikan tugas kualitas terbaik. Membuktikan hasil di pilot project lalu mentransfer ilmu ke tim memenuhi ketiganya sekaligus. Poin 4 (D): Sudah menerapkan di tugas sendiri, tapi belum membantu rekan lain belajar. Poin 3 (B): Pasif menunggu perintah. Poin 2 (A): Menimbun pengetahuan demi kepentingan pribadi. Poin 1 (E): Tidak menerapkan investasi pelatihan perusahaan.",
  },
  {
    id: "bumn26_akhlak_04",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Standar Kualitas Layanan Pelanggan)",
    question:
      "Seorang pelanggan korporasi menanyakan fitur skema tarif baru yang belum pernah Anda tangani sebelumnya saat sesi presentasi layanan. Respons paling profesional yang mencerminkan nilai Kompeten adalah:",
    options: [
      { id: "a", text: "Menebak-nebak rincian tarif di tempat agar terlihat serba tahu di depan klien." },
      { id: "b", text: "Mengalihkan pembicaraan ke topik lain dan berharap klien melupakan pertanyaannya." },
      { id: "c", text: "Menyuruh klien membaca sendiri dokumen syarat dan ketentuan di situs web perusahaan." },
      { id: "d", text: "Mengakui dengan elegan bahwa detail skema tersebut perlu diverifikasi ke tim produk, mencatat pertanyaannya dengan jelas, lalu mengirimkan jawaban terverifikasi beserta simulasi hitungan sesuai komitmen waktu." },
      { id: "e", text: "Mengatakan Anda tidak tahu lalu menyerahkan nomor telepon divisi produk agar klien menelepon sendiri." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menjaga akurasi informasi bisnis (tidak asal tebak), menunjukkan kepemilikan terhadap pertanyaan klien, dan menindaklanjuti dengan data terverifikasi secara tepat waktu. Poin 4 (E): Jujur dan tidak menyesatkan, tetapi melempar klien antar-divisi mengurangi kualitas layanan. Poin 3 (C): Kurang membantu. Poin 2 (B): Tidak transparan. Poin 1 (A): Memberi informasi salah berisiko menimbulkan sengketa kontrak.",
  },
  {
    id: "bumn26_akhlak_05",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Lingkungan Kerja Kondusif & Inklusif)",
    question:
      "Dalam proyek gabungan kantor pusat dan cabang daerah, terjadi ketegangan karena staf cabang merasa ide lapangan mereka diremehkan oleh tim pusat yang lebih senior. Sebagai koordinator proyek, sikap paling mencerminkan nilai Harmonis adalah:",
    options: [
      { id: "a", text: "Memihak tim pusat karena mereka yang menyusun kerangka awal proyek." },
      { id: "b", text: "Membiarkan kedua pihak berdebat di grup sampai salah satu mengalah sendiri." },
      { id: "c", text: "Memisahkan tugas kedua tim secara kaku agar tidak perlu lagi berkomunikasi langsung." },
      { id: "d", text: "Meminta kedua pihak saling memaafkan secara singkat tanpa membahas masukan teknis cabang." },
      { id: "e", text: "Memfasilitasi forum terbuka yang setara, memberi ruang penuh bagi tim cabang memaparkan realitas lapangan, lalu memadukan keunggulan analisis pusat dan pengalaman cabang dalam keputusan proyek." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Nilai Harmonis terwujud dengan menghargai setiap orang apa pun latar belakang/lokasinya serta membangun lingkungan kerja yang kondusif melalui integrasi perspektif pusat dan cabang. Poin 4 (D): Meredakan emosi sesaat, tetapi akar rasa tidak dihargai belum selesai. Poin 3 (C): Memecah sinergi tim. Poin 2 (B) & Poin 1 (A): Memperuncing konflik dan menumbuhkan sikap elitis.",
  },
  {
    id: "bumn26_akhlak_06",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Saling Peduli di Tengah Beban Kerja)",
    question:
      "Menjelang tutup buku akhir tahun, rekan satu divisi Anda mengalami musibah keluarga mendadak sehingga pekerjaannya yang tenggatnya besok pagi belum selesai sepenuhnya, sementara tugas utama Anda sendiri sudah tuntas 95%. Sikap Anda adalah:",
    options: [
      { id: "a", text: "Menyelesaikan sisa 5% tugas Anda dengan tuntas, berkoordinasi dengan atasan untuk membantu menangani bagian prioritas rekan yang berduka, serta menyampaikan empati secara tulus." },
      { id: "b", text: "Menyampaikan ucapan belasungkawa lalu pulang tepat waktu karena bukan bagian KPI pribadi Anda." },
      { id: "c", text: "Menunggu sampai atasan secara eksplisit menugaskan Anda mengambil alih pekerjaannya." },
      { id: "d", text: "Mengeluh di depan tim lain bahwa beban Anda bertambah karena masalah pribadi rekan." },
      { id: "e", text: "Meninggalkan pekerjaan rekan begitu saja supaya atasan melihat siapa yang paling disiplin." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 4, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Memenuhi panduan perilaku Harmonis (suka menolong orang lain) secara terukur: menuntaskan tanggung jawab pribadi lebih dulu, lalu berkoordinasi dengan atasan membantu pekerjaan krusial rekan yang tertimpa musibah. Poin 4 (C): Bersedia membantu tetapi kurang berinisiatif. Poin 3 (B): Berempati lisan namun tidak membantu tim saat krusial. Poin 2 (D) & Poin 1 (E): Merusak solidaritas dan kesehatan budaya kerja.",
  },
  {
    id: "bumn26_akhlak_07",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Menjaga Rahasia Strategis Perusahaan)",
    question:
      "Dalam pertemuan reuni alumni kampus, seorang teman yang bekerja di perusahaan kompetitor menanyakan rincian rencana ekspansi wilayah dan struktur harga baru perusahaan BUMN Anda yang belum diumumkan ke publik. Sikap paling mencerminkan nilai Loyal adalah:",
    options: [
      { id: "a", text: "Berpura-pura tidak memahami detail ekspansi sama sekali dan cepat mencari alasan ke toilet." },
      { id: "b", text: "Menjaga kerahasiaan informasi strategis perusahaan secara tegas namun tetap ramah, lalu mengalihkan percakapan ke informasi publik atau topik reuni." },
      { id: "c", text: "Menolak menjawab secara ketus dan langsung meninggalkan acara reuni." },
      { id: "d", text: "Menukar informasi strategi perusahaan Anda dengan bocoran data dari perusahaan teman tersebut." },
      { id: "e", text: "Membocorkan garis besarnya saja sambil berpesan agar tidak diceritakan ke kantornya." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 4, d: 1, e: 2 },
    discussion:
      "Poin 5 (B): Panduan perilaku Loyal mencakup menjaga nama baik dan rahasia perusahaan. Menolak membocorkan strategi rahasia secara tegas namun tetap hangat menjaga kepentingan perusahaan sekaligus etika pergaulan. Poin 4 (C): Rahasia terjaga dengan baik, hanya sikapnya kurang elegan. Poin 3 (A): Tidak membocorkan data, namun menghindar canggung tanpa menetapkan batas profesional. Poin 2 (E): Membocorkan garis besar rencana yang belum publik tetap melanggar kerahasiaan. Poin 1 (D): Menukar rahasia perusahaan dengan kompetitor adalah pelanggaran berat.",
  },
  {
    id: "bumn26_akhlak_08",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Dedikasi pada Kepentingan Bangsa & Layanan Publik)",
    question:
      "Terjadi bencana banjir bandang di akhir pekan yang memutus layanan utilitas dasar perusahaan BUMN Anda di tiga kecamatan. Pimpinan memanggil tim tanggap darurat sukarela untuk percepatan pemulihan, padahal Anda sudah merencanakan liburan santai di dalam kota. Sikap terbaik mencerminkan nilai Loyal adalah:",
    options: [
      { id: "a", text: "Mematikan ponsel sejak Sabtu pagi agar tidak bisa dihubungi pimpinan." },
      { id: "b", text: "Berangkat dengan syarat perusahaan menjamin lembur berlipat di luar ketentuan standar." },
      { id: "c", text: "Bersedia menunda rencana liburan pribadi, segera bergabung dalam koordinasi pemulihan layanan masyarakat terdampak sesuai arahan tim tanggap darurat, dan memastikan keselamatan kerja terjaga." },
      { id: "d", text: "Hanya memantau grup koordinasi dari rumah dan bersedia turun jika tidak ada orang lain sama sekali." },
      { id: "e", text: "Mengirim pesan menolak secara sopan karena hari libur adalah hak mutlak tanpa pengecualian." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Nilai Loyal dalam BUMN berarti berdedikasi dan mengutamakan kepentingan bangsa dan negara di atas kepentingan pribadi pada situasi darurat publik, sembari tetap disiplin keselamatan kerja (K3). Poin 4 (D): Menunjukkan kesiagaan cadangan, namun kurang proaktif. Poin 3 (E): Menolak secara sopan, tetapi kurang rasa kepemilikan saat krisis masyarakat. Poin 2 (B) & Poin 1 (A): Transaksional atau menghindari panggilan krisis.",
  },
  {
    id: "bumn26_akhlak_09",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Respons Cepat pada Perubahan Pasar & Teknologi)",
    question:
      "Perubahan regulasi industri terbaru membuat alur layanan lama di unit bisnis Anda tidak lagi kompetitif dan membutuhkan penyesuaian produk dalam waktu enam minggu. Reaksi terbaik yang mencerminkan nilai Adaptif adalah:",
    options: [
      { id: "a", text: "Mempertahankan prosedur lama dengan alasan pelanggan akan terbiasa sendiri." },
      { id: "b", text: "Menyalahkan regulator dalam setiap rapat karena dianggap menyulitkan target tahunan." },
      { id: "c", text: "Menunggu cabang lain meluncurkan perubahan lebih dulu baru menirunya." },
      { id: "d", text: "Cepat mempelajari dampak regulasi baru, memetakan celah proses saat ini, lalu mengajukan prototipe alur layanan baru yang ringkas untuk diuji coba bersama tim lintas fungsi." },
      { id: "e", text: "Siap mengikuti perubahan begitu buku petunjuk final dari kantor pusat turun." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Tiga perilaku utama Adaptif adalah cepat menyesuaikan diri, terus berinovasi mengembangkan kreativitas, dan bertindak proaktif. Menginisiasi pemetaan celah serta prototipe uji coba memperlihatkan ketangkasan nyata. Poin 4 (E): Kooperatif tetapi masih pasif menunggu petunjuk. Poin 3 (C): Reaktif mengikuti pihak lain. Poin 2 (B) & Poin 1 (A): Resisten terhadap perubahan lingkungan bisnis.",
  },
  {
    id: "bumn26_akhlak_10",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Menghadapi Umpan Balik Kritis)",
    question:
      "Fitur aplikasi layanan pelanggan yang baru Anda rancang mendapat ulasan bintang dua dari banyak pengguna karena alur verifikasinya dianggap terlalu panjang dan membingungkan. Sikap paling mencerminkan nilai Adaptif adalah:",
    options: [
      { id: "a", text: "Menyimpulkan bahwa pengguna saja yang kurang paham teknologi modern." },
      { id: "b", text: "Meminta tim pemasaran menghapus ulasan negatif agar rating terlihat bagus." },
      { id: "c", text: "Mencatat keluhan tersebut untuk evaluasi tahun depan karena rilis sudah selesai." },
      { id: "d", text: "Mengubah beberapa teks tombol saja tanpa meneliti titik di mana pengguna berhenti." },
      { id: "e", text: "Menganalisis data titik gagal (drop-off) dan ulasan pengguna secara objektif, menguji ulang alur bersama perwakilan pengguna, lalu merilis penyederhanaan yang tetap mematuhi standar keamanan." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menjadikan umpan balik kritis sebagai bahan iterasi cepat berbasis data (drop-off + usability test) tanpa mengorbankan standar keamanan. Poin 4 (D): Responsif mengubah tampilan, tetapi belum berbasis analisis akar kendala. Poin 3 (C): Terlalu lamban merespons keluhan massal. Poin 2 (A): Defensif menyalahkan pelanggan. Poin 1 (B): Memanipulasi umpan balik.",
  },
  {
    id: "bumn26_akhlak_11",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Sinergi Lintas Divisi & Anak Usaha)",
    question:
      "Perusahaan Anda menargetkan peluncuran paket layanan terintegrasi antara divisi logistik, keuangan digital, dan pemasaran. Namun, tiap divisi masih bekerja terpisah dengan target parsial masing-masing sehingga jadwal integrasi mulai meleset. Tindakan paling mencerminkan nilai Kolaboratif adalah:",
    options: [
      { id: "a", text: "Menginisiasi rapat penyelarasan lintas divisi untuk menyepakati sasaran bersama (shared KPI), memetakan ketergantungan jadwal, dan membuka kanal komunikasi berkala guna mengatasi hambatan bersama." },
      { id: "b", text: "Fokus menyelesaikan bagian divisi Anda 100% tepat waktu agar tidak disalahkan jika peluncuran gagal." },
      { id: "c", text: "Mengirim email laporan ke direksi bahwa dua divisi lain memperlambat pekerjaan Anda." },
      { id: "d", text: "Mengikuti rapat gabungan hanya jika diundang langsung oleh pimpinan tertinggi." },
      { id: "e", text: "Memutuskan merilis versi terpisah khusus divisi Anda tanpa menunggu integrasi." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 2, d: 4, e: 1 },
    discussion:
      "Poin 5 (A): Nilai Kolaboratif menekankan pembukaan ruang kerja sama dan mobilisasi sumber daya lintas unit demi tujuan bersama; menyepakati shared KPI dan pemetaan ketergantungan memecah silo. Poin 4 (D): Bersedia bekerja sama namun kurang inisiatif. Poin 3 (B): Mentalitas silo demi aman sendiri. Poin 2 (C): Eskalasi menyalahkan pihak lain tanpa dialog. Poin 1 (E): Merusak strategi integrasi perusahaan.",
  },
  {
    id: "bumn26_akhlak_12",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Kemitraan Eksternal & UMKM)",
    question:
      "Dalam program pemberdayaan UMKM binaan BUMN, beberapa pelaku usaha lokal kesulitan memenuhi standar kemasan dan pencatatan keuangan untuk masuk rantai pasok modern. Pendekatan paling tepat mencerminkan nilai Kolaboratif adalah:",
    options: [
      { id: "a", text: "Langsung mengganti seluruh pemasok UMKM lokal dengan importir besar agar tidak repot." },
      { id: "b", text: "Menggandeng dinas terkait, akademisi/desainer kemasan, dan tim keuangan internal untuk menjalankan pendampingan terukur bagi UMKM hingga memenuhi standar mutu rantai pasok." },
      { id: "c", text: "Memberikan bantuan dana tunai sekali saja tanpa pendampingan teknis lanjutan." },
      { id: "d", text: "Menurunkan standar mutu produk perusahaan demi meloloskan seluruh UMKM tanpa seleksi." },
      { id: "e", text: "Menunggu UMKM membenahi sendiri kemasannya baru diizinkan mendaftar ulang tahun depan." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 4, d: 2, e: 3 },
    discussion:
      "Poin 5 (B): Menggerakkan kolaborasi multipihak (BUMN, dinas, akademisi, UMKM) untuk menaikkan kelas mitra lokal sekaligus menjaga standar kualitas bisnis tetap tinggi. Poin 4 (C): Ada dukungan awal, tetapi tanpa transfer kapabilitas dampaknya kurang berkelanjutan. Poin 3 (E): Pasif tanpa fasilitasi. Poin 2 (D): Mengorbankan standar mutu perusahaan. Poin 1 (A): Mengabaikan mandat nilai sosial-ekonomi BUMN bagi UMKM.",
  },
  {
    id: "bumn26_akhlak_13",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah & Loyal (Etika Konflik Bisnis Sampingan)",
    question:
      "Anda bekerja di divisi rantai pasok sebuah BUMN logistik dan mendapat tawaran menjadi konsultan lepas di perusahaan ekspedisi swasta yang secara langsung bersaing memperebutkan klien korporasi yang sama. Sikap paling tepat sesuai nilai AKHLAK adalah:",
    options: [
      { id: "a", text: "Menerima tawaran secara diam-diam asalkan dikerjakan pada malam hari." },
      { id: "b", text: "Menerima tawaran tersebut dengan memakai nama anggota keluarga pada kontraknya." },
      { id: "c", text: "Menolak tawaran tersebut karena menimbulkan benturan kepentingan langsung dan berpotensi merugikan perusahaan tempat Anda mengabdi." },
      { id: "d", text: "Meminta izin lisan kepada rekan semeja lalu tetap mengambil proyeknya." },
      { id: "e", text: "Menunda jawaban sambil mengumpulkan informasi proyek kompetitor terlebih dahulu." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 3, e: 4 },
    discussion:
      "Poin 5 (C): Menjaga amanah jabatan dan loyalitas kepada perusahaan dengan menolak tegas pekerjaan sampingan pada kompetitor langsung yang menciptakan konflik kepentingan nyata. Poin 4 (E): Tidak langsung menerima, namun menunda dengan motif tidak jelas tetap berisiko. Poin 3 (D): Rekan semeja tidak berwenang memberi izin konflik kepentingan. Poin 2 (A) & Poin 1 (B): Pelanggaran berat integritas dan penyamaran konflik kepentingan.",
  },
  {
    id: "bumn26_akhlak_14",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten & Adaptif (Rotasi ke Unit Baru)",
    question:
      "Manajemen memindahkan Anda dari unit administrasi ke unit transformasi digital cabang yang memiliki target dan perangkat kerja baru. Banyak rekan memperkirakan Anda akan kesulitan beradaptasi. Langkah pertama paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mengajukan penolakan mutasi dengan alasan tidak sesuai jurusan kuliah dulu." },
      { id: "b", text: "Bekerja seminimal mungkin sambil menunggu kesempatan pindah kembali ke unit lama." },
      { id: "c", text: "Menunggu jadwal pelatihan formal sambil mengerjakan tugas administratif ringan saja." },
      { id: "d", text: "Mempelajari dokumentasi proses dan target unit baru secara proaktif, berdiskusi dengan rekan senior unit untuk memetakan kompetensi prioritas, dan menetapkan target belajar terukur dalam 30 hari pertama." },
      { id: "e", text: "Berusaha belajar sendiri tanpa mau bertanya kepada rekan tim baru karena takut terlihat belum paham." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Memadukan ketangkasan Adaptif dan semangat belajar Kompeten secara terstruktur (memetakan target unit, terbuka berdiskusi dengan rekan, dan membuat rencana belajar 30 hari). Poin 4 (E): Ada kemauan belajar mandiri, namun enggan bertanya memperlambat integrasi tim. Poin 3 (C): Pasif menunggu pelatihan. Poin 2 (B) & Poin 1 (A): Menolak pertumbuhan dan penugasan perusahaan.",
  },
  {
    id: "bumn26_akhlak_15",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis & Kolaboratif (Mentoring Junior di Tim)",
    question:
      "Seorang pegawai baru jalur MT di tim Anda melakukan kesalahan input konfigurasi yang hampir menunda pengiriman laporan mitra, dan kini ia tampak sangat tertekan serta takut berbicara di rapat. Tindakan terbaik Anda sebagai senior adalah:",
    options: [
      { id: "a", text: "Menyalahkannya di hadapan seluruh peserta rapat agar ia jera dan tidak mengulangi kesalahan." },
      { id: "b", text: "Mengambil alih seluruh pekerjaannya seterusnya agar tim tidak perlu menanggung risiko." },
      { id: "c", text: "Membiarkannya memperbaiki sendiri tanpa arahan supaya ia merasakan tekanan dunia kerja." },
      { id: "d", text: "Membantu memperbaiki kesalahan tersebut diam-diam tanpa menjelaskan letak kekeliruannya." },
      { id: "e", text: "Bersama-sama segera memperbaiki kesalahan sebelum tenggat, kemudian memberi umpan balik konstruktif secara personal dan menyusun daftar cek (checklist) agar ia percaya diri serta tidak mengulang kesalahan yang sama." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Mengamankan tenggat layanan terlebih dahulu, menjaga keamanan psikologis junior (Harmonis), dan membangun sistem pencegahan + coaching personal (Kompeten & Kolaboratif). Poin 4 (D): Menyelamatkan tenggat, tetapi tidak memberi pembelajaran bagi junior. Poin 3 (C): Tidak mendukung keberhasilan tim. Poin 2 (B): Mematikan ruang belajar pegawai baru. Poin 1 (A): Mempermalukan di depan umum merusak budaya kerja sehat.",
  },
];

export const BUMN_AKHLAK_QUESTIONS: QuestionItem[] = [
  ...BUMN_AKHLAK_CORE_QUESTIONS,
  ...BUMN_AKHLAK_EXPANSION_PART1,
  ...BUMN_AKHLAK_EXPANSION_PART2,
];
