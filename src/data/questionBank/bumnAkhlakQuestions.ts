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
      { id: "a", text: "Menolak imbalan uang tunai namun tetap menghadiri jamuan makan malam guna menjaga hubungan kemitraan operasional jangka panjang." },
      { id: "b", text: "Menolak tegas jamuan pribadi maupun imbalan vendor, sambil mencatat upaya suap itu pada kanal kepatuhan anti-penyuapan." },
      { id: "c", text: "Menolak tawaran vendor lewat pesan tertulis serta menjaga keadilan skor teknis dengan penyelesaian di internal tim." },
      { id: "d", text: "Menerima uang konsultasi sebagai honor kajian pasar di luar jam kantor dengan komitmen tetap menilai proposal secara adil." },
      { id: "e", text: "Mengarahkan vendor menghubungi pimpinan unit supaya penanganan tawaran berada pada wewenang atasan di luar penilaian tim." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 4, d: 1, e: 2 },
    discussion:
      "Poin 5 (B): Nilai Amanah menuntut integritas penuh dengan menolak suap dan jamuan personal, melaporkannya ke kanal SMAP/kepatuhan perusahaan, serta menjaga objektivitas evaluasi tender. Poin 4 (C): Menolak dan tetap objektif sudah kuat, tetapi menyelesaikan di internal tim membuat risiko penyuapan berulang tidak tercatat di unit kepatuhan. Poin 3 (A): Menolak uang namun menghadiri jamuan personal peserta tender tetap membuka benturan kepentingan. Poin 2 (E): Melimpahkan komunikasi ke atasan tanpa penolakan tegas memberi sinyal ambigu pada vendor. Poin 1 (D): Menerima imbalan dari peserta tender merupakan pelanggaran berat anti-penyuapan meski berdalih tetap objektif.",
  },
  {
    id: "bumn26_akhlak_02",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Transparansi Kesalahan Proyek)",
    question:
      "Saat menyiapkan laporan kinerja proyek triwulanan untuk direksi, Anda menemukan bahwa realisasi biaya bahan baku di cabang Anda melampaui anggaran 12% akibat kesalahan proyeksi awal. Rekan tim menyarankan agar selisih tersebut digeser sementara ke pos kuartal berikutnya supaya grafik tampak hijau. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menyajikan angka realisasi biaya aktual beserta analisis akar deviasi 12% guna menyusun rencana mitigasi efisiensi terukur." },
      { id: "b", text: "Menyetujui penyesuaian akrual sementara ke pos kuartal berikutnya serta menyelaraskan grafik kinerja cabang bagi rapat direksi." },
      { id: "c", text: "Menampilkan ringkasan pendapatan berikut progres fisik proyek lebih dulu dengan menunda lampiran rincian biaya hingga tuntas." },
      { id: "d", text: "Menyajikan angka realisasi biaya sesuai bukti transaksi, mencatat rincian deviasi 12% transparan, lalu menunggu arahan direksi." },
      { id: "e", text: "Meminta penyusun proyeksi awal menandatangani nota klarifikasi deviasi, sambil menegaskan pembagian akuntabilitas di tingkat cabang." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Nilai Amanah memadukan kejujuran penyajian data aktual dengan akuntabilitas solusi melalui analisis akar penyebab deviasi dan rencana efisiensi konkret. Poin 4 (D): Jujur melaporkan angka aktual sesuai fakta, tetapi masih pasif karena belum melengkapi laporan dengan mitigasi perbaikan. Poin 3 (E): Mendorong akuntabilitas pembuat proyeksi awal relevan, namun mengesampingkan kepemilikan kolektif atas laporan cabang. Poin 2 (C): Menunda penyajian rincian biaya mengurangi transparansi keputusan strategis direksi. Poin 1 (B): Menggeser pos anggaran secara artifisial adalah rekayasa laporan keuangan yang melanggar prinsip GCG.",
  },
  {
    id: "bumn26_akhlak_03",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Peningkatan Kapabilitas & Berbagi Ilmu)",
    question:
      "Divisi operasional Anda mulai menerapkan metode analitik prediktif untuk menekan downtime mesin pabrik. Anda baru saja menyelesaikan sertifikasi terkait topik tersebut dengan biaya perusahaan. Langkah paling tepat mencerminkan nilai Kompeten adalah:",
    options: [
      { id: "a", text: "Menerapkan metode prediktif pada lini mesin tanggung jawab Anda guna membuktikan efektivitas penurunan downtime secara mandiri." },
      { id: "b", text: "Menyimpan modul sertifikasi sebagai rujukan kerja pribadi dan tetap menjalankan standar inspeksi mesin yang telah berlaku." },
      { id: "c", text: "Menguji metode analitik prediktif pada proyek percontohan unit sekaligus menggelar sesi berbagi ilmu bagi seluruh teknisi." },
      { id: "d", text: "Menunggu mandat resmi kepala divisi, menyelaraskan jadwal pemeliharaan pabrik, lalu mengajukan usulan penerapan secara sistematis." },
      { id: "e", text: "Mencatat sertifikasi pada portofolio karier internal untuk kelengkapan profil SDM tanpa mengubah prosedur inspeksi pabrik." },
    ],
    correct: "c",
    scores: { a: 4, b: 2, c: 5, d: 3, e: 1 },
    discussion:
      "Poin 5 (C): Memenuhi panduan perilaku Kompeten sekaligus, yaitu menerapkan keahlian secara nyata pada pilot project, menjaga mutu hasil, dan membantu rekan tim belajar melalui transfer pengetahuan. Poin 4 (A): Sudah mengaplikasikan ilmu pada tugas sendiri secara disiplin, namun belum memperluas dampaknya ke kapabilitas kolektif unit. Poin 3 (D): Tertib pada komando struktural, tetapi kurang inisiatif mengoptimalkan investasi pelatihan perusahaan. Poin 2 (B): Menahan modul demi keunggulan pribadi menghambat pertumbuhan tim. Poin 1 (E): Mempertahankan cara lama tanpa menguji hasil sertifikasi menyia-nyiakan sumber daya pengembangan perusahaan.",
  },
  {
    id: "bumn26_akhlak_04",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Standar Kualitas Layanan Pelanggan)",
    question:
      "Seorang pelanggan korporasi menanyakan fitur skema tarif baru yang belum pernah Anda tangani sebelumnya saat sesi presentasi layanan. Respons paling profesional yang mencerminkan nilai Kompeten adalah:",
    options: [
      { id: "a", text: "Menyampaikan estimasi skema tarif berdasar pola produk lama dan menjaga alur presentasi supaya klien korporasi tetap yakin." },
      { id: "b", text: "Mengakui keterbatasan informasi terbuka lalu memberikan kontak langsung tim produk agar klien memperoleh penjelasan lebih cepat." },
      { id: "c", text: "Menunjukkan tautan dokumen syarat tarif pada portal perusahaan, sambil mempersilakan klien menelaah rincian skema sendiri." },
      { id: "d", text: "Mengarahkan diskusi pada fitur unggulan lain yang dikuasai, menjaga suasana dialog profesional, lalu menjadwalkan tindak lanjut." },
      { id: "e", text: "Menyampaikan perlunya verifikasi ke tim produk terlebih dahulu untuk mengirim simulasi tarif akurat sesuai tenggat klien." },
    ],
    correct: "e",
    scores: { a: 1, b: 4, c: 3, d: 2, e: 5 },
    discussion:
      "Poin 5 (E): Menjaga akurasi bisnis tanpa berspekulasi, mengambil kepemilikan penuh atas kebutuhan klien, dan menindaklanjuti dengan simulasi terverifikasi sesuai komitmen waktu. Poin 4 (B): Jujur dan menjaga akurasi informasi, tetapi menyerahkan koordinasi lintas unit ke klien menurunkan pengalaman layanan terpadu. Poin 3 (C): Mengarahkan ke dokumen resmi membantu secara informatif, namun kurang proaktif mendampingi klien korporasi. Poin 2 (D): Mengalihkan pembahasan membuat kebutuhan inti klien tidak terjawab tuntas. Poin 1 (A): Memberi estimasi tarif yang tidak terverifikasi berisiko memicu sengketa kontrak dan kerugian reputasi.",
  },
  {
    id: "bumn26_akhlak_05",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Lingkungan Kerja Kondusif & Inklusif)",
    question:
      "Dalam proyek gabungan kantor pusat dan cabang daerah, terjadi ketegangan karena staf cabang merasa ide lapangan mereka diremehkan oleh tim pusat yang lebih senior. Sebagai koordinator proyek, sikap paling mencerminkan nilai Harmonis adalah:",
    options: [
      { id: "a", text: "Memberi ruang kedua pihak menyelesaikan perbedaan pendapat mandiri di grup proyek sambil memantau tenggat laporan bulanan." },
      { id: "b", text: "Membagi ruang lingkup kerja pusat serta cabang secara terpisah dengan batas tegas guna mengurangi gesekan koordinasi harian." },
      { id: "c", text: "Memprioritaskan kerangka teknis kantor pusat sebagai standar resmi, menjaga keseragaman nasional, lalu mengunci jadwal implementasi." },
      { id: "d", text: "Memfasilitasi forum setara agar masukan lapangan tim cabang berpadu langsung dengan analisis teknis kantor pusat." },
      { id: "e", text: "Mengajak kedua tim menjaga ketenangan suasana rapat sebelum memasuki agenda proyek gabungan berikutnya tanpa menelaah masukan." },
    ],
    correct: "d",
    scores: { a: 2, b: 3, c: 1, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Nilai Harmonis terwujud melalui penghormatan setara lintas posisi dan lokasi dengan mengintegrasikan analisis kantor pusat serta pengalaman lapangan cabang dalam keputusan proyek. Poin 4 (E): Menjaga etika forum dan meredakan ketegangan emosional, namun belum menjawab akar rasa tidak didengar atas masukan teknis cabang. Poin 3 (B): Memisahkan lingkup kerja mengurangi gesekan sementara, tetapi melemahkan sinergi proyek gabungan. Poin 2 (A): Membiarkan perdebatan tanpa fasilitasi berisiko memperlebar jarak komunikasi. Poin 1 (C): Memihak satu sisi secara sepihak memperkuat sikap elitis dan merusak iklim kerja inklusif.",
  },
  {
    id: "bumn26_akhlak_06",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Saling Peduli di Tengah Beban Kerja)",
    question:
      "Menjelang tutup buku akhir tahun, rekan satu divisi Anda mengalami musibah keluarga mendadak sehingga pekerjaannya yang tenggatnya besok pagi belum selesai sepenuhnya, sementara tugas utama Anda sendiri sudah tuntas 95%. Sikap Anda adalah:",
    options: [
      { id: "a", text: "Menyelesaikan sisa pekerjaan sendiri tepat waktu sambil bersiaga membantu apabila atasan menerbitkan penugasan pengalihan." },
      { id: "b", text: "Menyampaikan ucapan belasungkawa secara tulus kemudian merampungkan porsi KPI pribadi sesuai batas jam kerja reguler." },
      { id: "c", text: "Menyampaikan keberatan pada forum internal bahwa izin mendadak memicu lonjakan beban tutup buku yang perlu dijadwal ulang." },
      { id: "d", text: "Memfokuskan seluruh waktu pada ketuntasan target laporan pribadi guna mempertahankan catatan kinerja tutup buku tahunan." },
      { id: "e", text: "Menuntaskan sisa 5% tugas pribadi segera, kemudian berkoordinasi dengan atasan mengambil alih prioritas mendesak rekan." },
    ],
    correct: "e",
    scores: { a: 4, b: 3, c: 2, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Menunjukkan perilaku Harmonis (suka menolong) secara profesional dengan menuntaskan tanggung jawab sendiri, berkoordinasi dengan atasan mengambil bagian prioritas rekan, dan memberi empati tulus. Poin 4 (A): Menjaga kualitas tugas pribadi dan bersedia membantu, tetapi masih menunggu instruksi resmi ketimbang berinisiatif menawarkan bantuan. Poin 3 (B): Menunjukkan empati lisan namun kurang tanggap terhadap kebutuhan kritis tim menjelang tenggat. Poin 2 (C): Menyampaikan keberatan saat rekan tertimpa musibah melemahkan solidaritas unit. Poin 1 (D): Berorientasi semata pada citra individu di tengah situasi darurat tim.",
  },
  {
    id: "bumn26_akhlak_07",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Menjaga Rahasia Strategis Perusahaan)",
    question:
      "Dalam pertemuan reuni alumni kampus, seorang teman yang bekerja di perusahaan kompetitor menanyakan rincian rencana ekspansi wilayah dan struktur harga baru perusahaan BUMN Anda yang belum diumumkan ke publik. Sikap paling mencerminkan nilai Loyal adalah:",
    options: [
      { id: "a", text: "Menyatakan belum mengikuti rincian proyek ekspansi, sambil tersenyum ramah untuk segera berpindah ke meja alumni lainnya." },
      { id: "b", text: "Menyebutkan gambaran besar wilayah prioritas dengan pesan khusus supaya obrolan itu tetap berada pada lingkup antar-alumni." },
      { id: "c", text: "Menolak halus bahasan ekspansi belum publik lalu mengalihkan obrolan reuni ke topik umum yang menyenangkan bagi semua." },
      { id: "d", text: "Menyampaikan larangan resmi berbagi data strategis dengan nada tegas, menutup pembicaraan, lalu segera berpamitan dari reuni." },
      { id: "e", text: "Mengajak teman bertukar pandangan umum mengenai arah ekspansi pasar masing-masing serta membandingkan tren bisnis terkini." },
    ],
    correct: "c",
    scores: { a: 3, b: 2, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Memenuhi panduan perilaku Loyal dengan melindungi rahasia strategis perusahaan secara tegas namun tetap ramah menjaga etika relasi sosial. Poin 4 (D): Berhasil menjaga kerahasiaan data strategis dengan disiplin tinggi, tetapi sikap yang terlalu kaku mengurangi keluwesan komunikasi. Poin 3 (A): Tidak membocorkan informasi sensitif, namun menghindar tanpa menetapkan batasan profesional yang jelas. Poin 2 (B): Menyampaikan garis besar rencana yang belum dirilis publik tetap melanggar kerahasiaan bisnis. Poin 1 (E): Pertukaran informasi strategis dengan kompetitor berisiko melanggar kerahasiaan dagang dan persaingan usaha sehat.",
  },
  {
    id: "bumn26_akhlak_08",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Dedikasi pada Kepentingan Bangsa & Layanan Publik)",
    question:
      "Terjadi bencana banjir bandang di akhir pekan yang memutus layanan utilitas dasar perusahaan BUMN Anda di tiga kecamatan. Pimpinan memanggil tim tanggap darurat sukarela untuk percepatan pemulihan, padahal Anda sudah merencanakan liburan santai di dalam kota. Sikap terbaik mencerminkan nilai Loyal adalah:",
    options: [
      { id: "a", text: "Menunda agenda liburan pribadi serta segera bergabung ke tim pemulihan layanan utilitas warga sesuai protokol keselamatan K3." },
      { id: "b", text: "Menonaktifkan kanal komunikasi dinas sepanjang akhir pekan untuk menjaga waktu istirahat agar kebugaran hari Senin terjaga." },
      { id: "c", text: "Memantau perkembangan banjir dari posko daring di rumah sambil bersiaga menggantikan apabila personel lapangan kekurangan." },
      { id: "d", text: "Menyatakan kesiapan turun ke wilayah banjir disertai syarat kepastian skema insentif khusus di luar ketentuan lembur kantor." },
      { id: "e", text: "Menyampaikan permohonan maaf santun ke pimpinan, menjelaskan agenda keluarga yang terjadwal, lalu menawarkan dukungan administratif." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 4, d: 2, e: 3 },
    discussion:
      "Poin 5 (A): Mengutamakan kepentingan bangsa, negara, dan layanan publik di atas agenda pribadi saat kondisi darurat bencana, sembari tetap menegakkan keselamatan kerja (K3). Poin 4 (C): Menunjukkan kesiagaan cadangan yang baik, namun kurang proaktif hadir langsung saat krisis membutuhkan tenaga segera. Poin 3 (E): Menolak secara sopan dan transparan, tetapi belum menunjukkan rasa kepemilikan pada misi pelayanan publik BUMN. Poin 2 (D): Mengaitkan respons darurat kemanusiaan dengan syarat transaksional di luar ketentuan. Poin 1 (B): Memutus akses komunikasi saat situasi krisis layanan publik berlangsung.",
  },
  {
    id: "bumn26_akhlak_09",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Respons Cepat pada Perubahan Pasar & Teknologi)",
    question:
      "Perubahan regulasi industri terbaru membuat alur layanan lama di unit bisnis Anda tidak lagi kompetitif dan membutuhkan penyesuaian produk dalam waktu enam minggu. Reaksi terbaik yang mencerminkan nilai Adaptif adalah:",
    options: [
      { id: "a", text: "Menyoroti tingginya beban penyesuaian regulasi pada rapat evaluasi, memaparkan proyeksi biaya, lalu mengusulkan penurunan target." },
      { id: "b", text: "Memetakan celah alur layanan terhadap regulasi terbaru guna mengajukan prototipe produk baru untuk diuji lintas fungsi." },
      { id: "c", text: "Mempertahankan alur layanan eksisting selama masa transisi serta mengandalkan kesetiaan segmen pelanggan korporasi lama." },
      { id: "d", text: "Mengamati langkah penyesuaian cabang percontohan lain terlebih dulu, sambil mencatat pembelajaran risiko uji coba awal." },
      { id: "e", text: "Menyiapkan tim operasional unit agar segera siap mengeksekusi penyesuaian setelah petunjuk teknis final pusat diterbitkan." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 1, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Memenuhi perilaku inti Adaptif, yaitu cepat memahami perubahan regulasi, memetakan celah proses, dan proaktif merancang prototipe uji coba lintas fungsi dalam batas enam minggu. Poin 4 (E): Kooperatif dan siap mendukung transisi, namun masih menunggu petunjuk final tanpa persiapan analisis awal. Poin 3 (D): Berhati-hati mengamati unit lain, tetapi terlalu reaktif ketika jendela adaptasi hanya enam minggu. Poin 2 (A): Berfokus pada penurunan target ketimbang inovasi solusi bisnis. Poin 1 (C): Mempertahankan status quo saat pasar berubah menurunkan daya saing perusahaan.",
  },
  {
    id: "bumn26_akhlak_10",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Menghadapi Umpan Balik Kritis)",
    question:
      "Fitur aplikasi layanan pelanggan yang baru Anda rancang mendapat ulasan bintang dua dari banyak pengguna karena alur verifikasinya dianggap terlalu panjang dan membingungkan. Sikap paling mencerminkan nilai Adaptif adalah:",
    options: [
      { id: "a", text: "Berkoordinasi bersama tim pemasaran mendorong ulasan positif baru, menyaring komentar, lalu memulihkan peringkat aplikasi cepat." },
      { id: "b", text: "Memperbarui label tombol beserta teks panduan layar agar terasa lebih ramah tanpa mengubah arsitektur langkah verifikasi." },
      { id: "c", text: "Menghimpun seluruh ulasan pengguna ke dalam arsip tinjauan tahunan karena siklus rilis periode berjalan telah tuntas." },
      { id: "d", text: "Menganalisis data titik henti verifikasi bersama uji pengguna guna meluncurkan pembaruan alur yang lebih ringkas dan aman." },
      { id: "e", text: "Menilai keluhan tersebut sebagai fase adaptasi wajar terhadap standar keamanan digital, sambil menanti pengguna terbiasa bertahap." },
    ],
    correct: "d",
    scores: { a: 1, b: 4, c: 3, d: 5, e: 2 },
    discussion:
      "Poin 5 (D): Menjadikan umpan balik kritis sebagai dasar iterasi berbasis data (analisis drop-off dan uji kegunaan) untuk menyederhanakan alur tanpa menurunkan standar keamanan. Poin 4 (B): Responsif melakukan perbaikan antarmuka, namun belum menyentuh akar panjangnya langkah verifikasi berdasarkan data perilaku pengguna. Poin 3 (C): Mencatat umpan balik secara tertib, tetapi menundanya ke siklus tahunan terlalu lamban untuk keluhan massal. Poin 2 (E): Defensif dengan menganggap hambatan berasal dari kesiapan pengguna. Poin 1 (A): Memoles peringkat tanpa memperbaiki produk melanggar prinsip orientasi pelanggan.",
  },
  {
    id: "bumn26_akhlak_11",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Sinergi Lintas Divisi & Anak Usaha)",
    question:
      "Perusahaan Anda menargetkan peluncuran paket layanan terintegrasi antara divisi logistik, keuangan digital, dan pemasaran. Namun, tiap divisi masih bekerja terpisah dengan target parsial masing-masing sehingga jadwal integrasi mulai meleset. Tindakan paling mencerminkan nilai Kolaboratif adalah:",
    options: [
      { id: "a", text: "Mengusulkan peluncuran parsial fitur divisi sendiri lebih awal agar target pendapatan kuartalan unit bisnis tetap tercapai." },
      { id: "b", text: "Mengirim nota eskalasi tertulis kepada direksi mengenai keterlambatan dua divisi lain guna mendorong intervensi pimpinan." },
      { id: "c", text: "Memastikan seluruh keluaran divisi sendiri rampung tepat waktu serta melaporkan capaian unit pada tinjauan berkala." },
      { id: "d", text: "Menginisiasi forum penyelarasan lintas divisi, sambil menyepakati KPI bersama untuk memetakan ketergantungan jadwal rilis." },
      { id: "e", text: "Berpartisipasi aktif menyampaikan usulan unit apabila pimpinan proyek mengagendakan rapat penyelarasan gabungan lintas fungsi." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menerapkan nilai Kolaboratif secara aktif dengan memecah sekat antar-unit melalui penyelarasan shared KPI, pemetaan ketergantungan jadwal, dan ritme komunikasi bersama. Poin 4 (E): Terbuka untuk bekerja sama, tetapi masih pasif menunggu inisiatif pihak lain saat jadwal mulai meleset. Poin 3 (C): Menjaga disiplin unit sendiri baik, namun mentalitas silo tidak menyelamatkan keberhasilan paket terintegrasi. Poin 2 (B): Eskalasi langsung tanpa dialog lintas divisi terlebih dahulu memperbesar gesekan internal. Poin 1 (A): Rilis parsial sepihak menggagalkan strategi layanan terintegrasi perusahaan.",
  },
  {
    id: "bumn26_akhlak_12",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Kemitraan Eksternal & UMKM)",
    question:
      "Dalam program pemberdayaan UMKM binaan BUMN, beberapa pelaku usaha lokal kesulitan memenuhi standar kemasan dan pencatatan keuangan untuk masuk rantai pasok modern. Pendekatan paling tepat mencerminkan nilai Kolaboratif adalah:",
    options: [
      { id: "a", text: "Menggandeng dinas terkait bersama akademisi kemasan dan tim keuangan guna mendampingi UMKM hingga memenuhi standar mutu." },
      { id: "b", text: "Mengalihkan sementara kuota pengadaan kepada distributor besar siap pakai serta menjaga target distribusi kuartalan perusahaan." },
      { id: "c", text: "Memberi pelonggaran sementara kriteria mutu kemasan supaya seluruh UMKM binaan dapat segera masuk ke rantai pasok modern." },
      { id: "d", text: "Menyalurkan hibah modal kerja tahap awal, mencatat penyaluran transparan, lalu mendorong UMKM membeli alat kemasan mandiri." },
      { id: "e", text: "Menyediakan buku panduan standar rantai pasok resmi, sambil membuka seleksi ulang tahun depan setelah UMKM berbenah." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Menggerakkan kolaborasi multipihak (BUMN, dinas, akademisi, dan tim internal) untuk membangun kapabilitas nyata UMKM agar naik kelas sekaligus menjaga standar mutu rantai pasok. Poin 4 (D): Memberikan dukungan finansial awal yang bermanfaat, namun tanpa transfer keahlian teknis dampaknya kurang berkelanjutan. Poin 3 (E): Memberi panduan tertulis rapi, tetapi kurang kolaboratif mendampingi kendala lapangan mitra. Poin 2 (C): Melonggarkan standar mutu menurunkan daya saing produk BUMN dan UMKM di pasar modern. Poin 1 (B): Mengganti mitra binaan dengan distributor besar menjauh dari mandat pemberdayaan ekonomi BUMN.",
  },
  {
    id: "bumn26_akhlak_13",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah & Loyal (Etika Konflik Bisnis Sampingan)",
    question:
      "Anda bekerja di divisi rantai pasok sebuah BUMN logistik dan mendapat tawaran menjadi konsultan lepas di perusahaan ekspedisi swasta yang secara langsung bersaing memperebutkan klien korporasi yang sama. Sikap paling tepat sesuai nilai AKHLAK adalah:",
    options: [
      { id: "a", text: "Menangguhkan keputusan penerimaan sambil menelaah ruang lingkup proyek kompetitor untuk menilai potensi tumpang tindih klien." },
      { id: "b", text: "Menolak tawaran konsultansi pesaing secara tegas guna mencegah benturan kepentingan langsung yang merugikan perusahaan." },
      { id: "c", text: "Menjalankan peran penasihat lewat badan usaha milik keluarga supaya kontrak kerja formal tidak mencantumkan nama pribadi Anda." },
      { id: "d", text: "Menyampaikan rencana kerja lepas ke rekan senior, meminta masukan etika profesional, lalu menimbang risiko sebelum tanda tangan." },
      { id: "e", text: "Menerima pekerjaan konsultansi khusus malam hari dan akhir pekan dengan komitmen tidak memakai fasilitas maupun data kantor." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 1, d: 3, e: 2 },
    discussion:
      "Poin 5 (B): Menegakkan nilai Amanah dan Loyalitas tanpa kompromi dengan menolak langsung peran pada kompetitor yang memperebutkan klien korporasi yang sama karena menciptakan benturan kepentingan nyata. Poin 4 (A): Tidak langsung menerima tawaran, namun menunda keputusan untuk mengkaji proyek kompetitor tetap menyimpan risiko etis dan kebocoran informasi. Poin 3 (D): Meminta pendapat rekan sejawat tidak menggantikan larangan formal konflik kepentingan dalam kode etik perusahaan. Poin 2 (E): Mengerjakan di luar jam kerja tetap melanggar larangan benturan kepentingan dengan pesaing langsung. Poin 1 (C): Menyamarkan keterlibatan lewat entitas keluarga merupakan pelanggaran integritas berat.",
  },
  {
    id: "bumn26_akhlak_14",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten & Adaptif (Rotasi ke Unit Baru)",
    question:
      "Manajemen memindahkan Anda dari unit administrasi ke unit transformasi digital cabang yang memiliki target dan perangkat kerja baru. Banyak rekan memperkirakan Anda akan kesulitan beradaptasi. Langkah pertama paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menjalankan tugas dasar sesuai keahlian lama secara profesional, menjaga hubungan harmonis, lalu menanti periode rotasi berikutnya." },
      { id: "b", text: "Memfokuskan pekan awal pada dukungan administrasi ringan, sambil menunggu jadwal pelatihan formal perangkat baru dibuka." },
      { id: "c", text: "Menyusun jadwal belajar mandiri intensif atas seluruh perangkat kerja baru guna membuktikan kemandirian pribadi di unit." },
      { id: "d", text: "Mengajukan peninjauan ulang mutasi ke bagian SDM serta menjelaskan kesesuaian latar belakang pendidikan pada unit sebelumnya." },
      { id: "e", text: "Mempelajari target unit digital bersama senior untuk menyusun rencana capaian belajar terukur selama tiga puluh hari." },
    ],
    correct: "e",
    scores: { a: 2, b: 3, c: 4, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Memadukan ketangkasan Adaptif dan orientasi belajar Kompeten secara terstruktur dengan memetakan target unit bersama senior dan menetapkan capaian belajar 30 hari. Poin 4 (C): Memiliki semangat belajar mandiri yang kuat, namun kurang melibatkan rekan senior memperlambat penyelarasan prioritas unit. Poin 3 (B): Tetap berkontribusi administratif tetapi terlalu pasif menunggu pelatihan formal. Poin 2 (A): Sekadar bertahan menunggu pindah kembali menghambat pertumbuhan kompetensi. Poin 1 (D): Menolak rotasi menghalangi kesiapan talenta menghadapi kebutuhan strategis perusahaan.",
  },
  {
    id: "bumn26_akhlak_15",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis & Kolaboratif (Mentoring Junior di Tim)",
    question:
      "Seorang pegawai baru jalur MT di tim Anda melakukan kesalahan input konfigurasi yang hampir menunda pengiriman laporan mitra, dan kini ia tampak sangat tertekan serta takut berbicara di rapat. Tindakan terbaik Anda sebagai senior adalah:",
    options: [
      { id: "a", text: "Menyerahkan proses perbaikan konfigurasi ke pegawai baru tersebut supaya ia terlatih menghadapi tekanan operasional secara mandiri." },
      { id: "b", text: "Membereskan kesalahan konfigurasi cepat sebelum tenggat agar laporan mitra aman lalu melanjutkan agenda rapat tanpa membahasnya." },
      { id: "c", text: "Memperbaiki kesalahan konfigurasi bersama junior sebelum tenggat sambil memberi bimbingan personal untuk daftar cek pencegahan." },
      { id: "d", text: "Mengambil alih seluruh tugas konfigurasi kritis periode mendatang secara sistematis, menjaga SLA mitra, serta memantau junior." },
      { id: "e", text: "Membedah kronologi kekeliruan input secara terbuka di rapat tim agar seluruh anggota memahami dampak keterlambatan laporan." },
    ],
    correct: "c",
    scores: { a: 3, b: 4, c: 5, d: 2, e: 1 },
    discussion:
      "Poin 5 (C): Menyelamatkan tenggat laporan bersama junior, memulihkan keamanan psikologisnya lewat bimbingan personal (Harmonis), dan membangun daftar cek pencegah kesalahan berulang (Kompeten & Kolaboratif). Poin 4 (B): Mengamankan tenggat layanan dengan sigap, namun tidak memberikan ruang refleksi dan pembelajaran teknis bagi junior. Poin 3 (A): Membiarkan junior memperbaiki sendiri saat tertekan berisiko pada kualitas laporan dan mentalnya. Poin 2 (D): Mengambil alih terus-menerus menutup kesempatan berkembang talenta MT. Poin 1 (E): Menyoroti kesalahan individu di depan umum meruntuhkan rasa aman psikologis tim.",
  },
];

export const BUMN_AKHLAK_QUESTIONS: QuestionItem[] = [
  ...BUMN_AKHLAK_CORE_QUESTIONS,
  ...BUMN_AKHLAK_EXPANSION_PART1,
  ...BUMN_AKHLAK_EXPANSION_PART2,
];
