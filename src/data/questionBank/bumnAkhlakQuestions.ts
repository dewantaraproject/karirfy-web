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
      { id: "a", text: "Menolak tegas undangan serta imbalan, mencatatnya pada kanal kepatuhan anti-penyuapan, dan menilai seluruh vendor objektif." },
      { id: "b", text: "Menolak imbalan tunai namun menghadiri jamuan makan agar relasi kemitraan operasional jangka panjang tetap terjaga." },
      { id: "c", text: "Menolak tawaran via pesan resmi dan menjaga objektivitas skor, lalu memilih penyelesaian internal di tingkat tim." },
      { id: "d", text: "Mengarahkan vendor berkomunikasi lewat pimpinan unit agar keputusan penanganan tawaran berada pada wewenang atasan." },
      { id: "e", text: "Menerima uang konsultasi sebagai honor kajian pasar luar jam kerja, sambil berkomitmen menjaga bobot skor teknis." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 4, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Nilai Amanah menuntut integritas penuh dengan menolak suap dan jamuan personal, melaporkannya ke kanal SMAP/kepatuhan perusahaan, serta menjaga objektivitas evaluasi tender. Poin 4 (C): Menolak dan tetap objektif sudah kuat, tetapi menyelesaikan di internal tim membuat risiko penyuapan berulang tidak tercatat di unit kepatuhan. Poin 3 (B): Menolak uang namun menghadiri jamuan personal peserta tender tetap membuka benturan kepentingan. Poin 2 (D): Melimpahkan komunikasi ke atasan tanpa penolakan tegas memberi sinyal ambigu pada vendor. Poin 1 (E): Menerima imbalan dari peserta tender merupakan pelanggaran berat anti-penyuapan meski berdalih tetap objektif.",
  },
  {
    id: "bumn26_akhlak_02",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah (Transparansi Kesalahan Proyek)",
    question:
      "Saat menyiapkan laporan kinerja proyek triwulanan untuk direksi, Anda menemukan bahwa realisasi biaya bahan baku di cabang Anda melampaui anggaran 12% akibat kesalahan proyeksi awal. Rekan tim menyarankan agar selisih tersebut digeser sementara ke pos kuartal berikutnya supaya grafik tampak hijau. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menyetujui penyesuaian akrual sementara ke kuartal depan agar stabilitas kinerja cabang di hadapan direksi terjaga." },
      { id: "b", text: "Menyajikan realisasi aktual, melampirkan analisis akar deviasi 12%, serta menyusun rencana mitigasi efisiensi terukur." },
      { id: "c", text: "Menyajikan angka realisasi biaya sesuai bukti transaksi aktual pada laporan, lalu menunggu arahan evaluasi dari direksi." },
      { id: "d", text: "Meminta penanggung jawab proyeksi awal menandatangani klarifikasi deviasi agar akuntabilitas terbagi sesuai peran." },
      { id: "e", text: "Menampilkan ringkasan pendapatan serta progres fisik dulu, lalu menunda lampiran rincian biaya hingga rekonsiliasi tuntas." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 4, d: 3, e: 2 },
    discussion:
      "Poin 5 (B): Nilai Amanah memadukan kejujuran penyajian data aktual dengan akuntabilitas solusi melalui analisis akar penyebab deviasi dan rencana efisiensi konkret. Poin 4 (C): Jujur melaporkan angka aktual sesuai fakta, tetapi masih pasif karena belum melengkapi laporan dengan mitigasi perbaikan. Poin 3 (D): Mendorong akuntabilitas pembuat proyeksi awal relevan, namun mengesampingkan kepemilikan kolektif atas laporan cabang. Poin 2 (E): Menunda penyajian rincian biaya mengurangi transparansi keputusan strategis direksi. Poin 1 (A): Menggeser pos anggaran secara artifisial adalah rekayasa laporan keuangan yang melanggar prinsip GCG.",
  },
  {
    id: "bumn26_akhlak_03",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Peningkatan Kapabilitas & Berbagi Ilmu)",
    question:
      "Divisi operasional Anda mulai menerapkan metode analitik prediktif untuk menekan downtime mesin pabrik. Anda baru saja menyelesaikan sertifikasi terkait topik tersebut dengan biaya perusahaan. Langkah paling tepat mencerminkan nilai Kompeten adalah:",
    options: [
      { id: "a", text: "Menjaga modul pelatihan sebagai rujukan kerja pribadi agar keunggulan keahlian teknis Anda tetap menonjol di evaluasi." },
      { id: "b", text: "Menunggu mandat resmi kepala divisi sebelum mengusulkan penerapan metode baru agar selaras dengan jadwal pemeliharaan." },
      { id: "c", text: "Menguji metode tersebut pada proyek percontohan unit sekaligus menggelar sharing knowledge bagi rekan teknisi." },
      { id: "d", text: "Menerapkan metode analitik prediktif secara disiplin pada lini mesin tanggung jawab Anda guna membuktikan penurunan downtime." },
      { id: "e", text: "Mendokumentasikan sertifikasi pada portofolio karier internal sambil mempertahankan prosedur inspeksi yang telah teruji." },
    ],
    correct: "c",
    scores: { a: 2, b: 3, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Memenuhi tiga panduan perilaku Kompeten sekaligus, yaitu menerapkan keahlian secara nyata pada pilot project, menjaga mutu hasil, dan membantu rekan tim belajar melalui transfer pengetahuan. Poin 4 (D): Sudah mengaplikasikan ilmu pada tugas sendiri secara disiplin, namun belum memperluas dampaknya ke kapabilitas kolektif unit. Poin 3 (B): Tertib pada komando struktural, tetapi kurang inisiatif mengoptimalkan investasi pelatihan perusahaan. Poin 2 (A): Menahan pengetahuan demi posisi pribadi menghambat pertumbuhan tim. Poin 1 (E): Mempertahankan cara lama tanpa menguji hasil sertifikasi menyia-nyiakan sumber daya pengembangan perusahaan.",
  },
  {
    id: "bumn26_akhlak_04",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten (Standar Kualitas Layanan Pelanggan)",
    question:
      "Seorang pelanggan korporasi menanyakan fitur skema tarif baru yang belum pernah Anda tangani sebelumnya saat sesi presentasi layanan. Respons paling profesional yang mencerminkan nilai Kompeten adalah:",
    options: [
      { id: "a", text: "Menyampaikan estimasi skema tarif berdasar pola produk lama agar alur presentasi tetap lancar dan klien yakin." },
      { id: "b", text: "Mengarahkan fokus diskusi pada fitur unggulan lain yang Anda kuasai sambil menjadwalkan tindak lanjut lanjutan." },
      { id: "c", text: "Menunjukkan tautan dokumen syarat dan ketentuan tarif resmi pada portal agar klien menelaah detailnya secara langsung." },
      { id: "d", text: "Menyampaikan perlunya verifikasi ke tim produk, mencatat pertanyaan klien, lalu mengirim simulasi tepat waktu." },
      { id: "e", text: "Mengakui keterbatasan informasi terbuka lalu memberikan kontak langsung tim produk agar klien memperoleh penjelasan cepat." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menjaga akurasi bisnis tanpa berspekulasi, mengambil kepemilikan penuh atas kebutuhan klien, dan menindaklanjuti dengan simulasi terverifikasi sesuai komitmen waktu. Poin 4 (E): Jujur dan menjaga akurasi informasi, tetapi menyerahkan koordinasi lintas unit ke klien menurunkan pengalaman layanan terpadu. Poin 3 (C): Mengarahkan ke dokumen resmi membantu secara informatif, namun kurang proaktif mendampingi klien korporasi. Poin 2 (B): Mengalihkan pembahasan membuat kebutuhan inti klien tidak terjawab tuntas. Poin 1 (A): Memberi estimasi tarif yang tidak terverifikasi berisiko memicu sengketa kontrak dan kerugian reputasi.",
  },
  {
    id: "bumn26_akhlak_05",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Lingkungan Kerja Kondusif & Inklusif)",
    question:
      "Dalam proyek gabungan kantor pusat dan cabang daerah, terjadi ketegangan karena staf cabang merasa ide lapangan mereka diremehkan oleh tim pusat yang lebih senior. Sebagai koordinator proyek, sikap paling mencerminkan nilai Harmonis adalah:",
    options: [
      { id: "a", text: "Memprioritaskan kerangka teknis tim pusat agar standar implementasi nasional seragam dan jadwal proyek aman." },
      { id: "b", text: "Memberi ruang kedua tim menyelesaikan perbedaan pendapat secara mandiri di grup proyek demi kedewasaan diskusi." },
      { id: "c", text: "Membagi ruang lingkup kerja pusat dan cabang secara terpisah dengan batas tegas supaya gesekan harian berkurang." },
      { id: "d", text: "Mengajak kedua pihak saling menghargai serta menjaga etika forum agar suasana rapat tenang sebelum agenda berikutnya." },
      { id: "e", text: "Memfasilitasi dialog setara agar tim cabang memaparkan realitas lapangan, lalu memadukannya dengan analisis pusat." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Nilai Harmonis terwujud melalui penghormatan setara lintas posisi dan lokasi dengan mengintegrasikan analisis kantor pusat serta pengalaman lapangan cabang dalam keputusan proyek. Poin 4 (D): Menjaga etika forum dan meredakan ketegangan emosional, namun belum menjawab akar rasa tidak didengar atas masukan teknis cabang. Poin 3 (C): Memisahkan lingkup kerja mengurangi gesekan sementara, tetapi melemahkan sinergi proyek gabungan. Poin 2 (B): Membiarkan perdebatan tanpa fasilitasi berisiko memperlebar jarak komunikasi. Poin 1 (A): Memihak satu sisi secara sepihak memperkuat sikap elitis dan merusak iklim kerja inklusif.",
  },
  {
    id: "bumn26_akhlak_06",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis (Saling Peduli di Tengah Beban Kerja)",
    question:
      "Menjelang tutup buku akhir tahun, rekan satu divisi Anda mengalami musibah keluarga mendadak sehingga pekerjaannya yang tenggatnya besok pagi belum selesai sepenuhnya, sementara tugas utama Anda sendiri sudah tuntas 95%. Sikap Anda adalah:",
    options: [
      { id: "a", text: "Menuntaskan sisa 5% tugas pribadi, berkoordinasi dengan atasan membantu prioritas rekan, serta memberi empati tulus." },
      { id: "b", text: "Menyampaikan ucapan belasungkawa tulus lalu merampungkan porsi KPI pribadi sesuai jam kerja agar akurasi terjaga." },
      { id: "c", text: "Menuntaskan sisa tugas pribadi dulu sambil bersiaga membantu apabila atasan menerbitkan penugasan pengalihan." },
      { id: "d", text: "Menyampaikan keberatan di forum internal bahwa lonjakan beban tutup buku akibat izin mendadak perlu jadwal ulang." },
      { id: "e", text: "Memfokuskan seluruh energi pada capaian target pribadi guna menunjukkan konsistensi disiplin laporan akhir tahun." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 4, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menunjukkan perilaku Harmonis (suka menolong) secara profesional dengan menuntaskan tanggung jawab sendiri, berkoordinasi dengan atasan mengambil bagian prioritas rekan, dan memberi empati tulus. Poin 4 (C): Menjaga kualitas tugas pribadi dan bersedia membantu, tetapi masih menunggu instruksi resmi ketimbang berinisiatif menawarkan bantuan. Poin 3 (B): Menunjukkan empati lisan namun kurang tanggap terhadap kebutuhan kritis tim menjelang tenggat. Poin 2 (D): Menyampaikan keberatan saat rekan tertimpa musibah melemahkan solidaritas unit. Poin 1 (E): Berorientasi semata pada citra individu di tengah situasi darurat tim.",
  },
  {
    id: "bumn26_akhlak_07",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Menjaga Rahasia Strategis Perusahaan)",
    question:
      "Dalam pertemuan reuni alumni kampus, seorang teman yang bekerja di perusahaan kompetitor menanyakan rincian rencana ekspansi wilayah dan struktur harga baru perusahaan BUMN Anda yang belum diumumkan ke publik. Sikap paling mencerminkan nilai Loyal adalah:",
    options: [
      { id: "a", text: "Menyatakan belum mengikuti perkembangan proyek ekspansi secara rinci lalu segera mencari alasan berpindah ke meja lain." },
      { id: "b", text: "Menjaga kerahasiaan strategi perusahaan tegas namun ramah, lalu mengalihkan obrolan ke topik publik atau reuni." },
      { id: "c", text: "Menyampaikan penolakan dengan nada tegas mengenai larangan berbagi data bisnis, lalu segera berpamitan dari acara reuni." },
      { id: "d", text: "Mengajak teman bertukar pandangan umum mengenai arah ekspansi pasar masing-masing sebagai bahan pembanding strategi." },
      { id: "e", text: "Menyebutkan gambaran besar wilayah prioritas dengan pesan khusus agar informasi dijaga sebagai obrolan antar-alumni." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 4, d: 1, e: 2 },
    discussion:
      "Poin 5 (B): Memenuhi panduan perilaku Loyal dengan melindungi rahasia strategis perusahaan secara tegas namun tetap santun menjaga etika relasi sosial. Poin 4 (C): Berhasil menjaga kerahasiaan data strategis dengan disiplin tinggi, tetapi sikap yang terlalu kaku mengurangi keluwesan komunikasi. Poin 3 (A): Tidak membocorkan informasi sensitif, namun menghindar tanpa menetapkan batasan profesional yang jelas. Poin 2 (E): Menyampaikan garis besar rencana yang belum dirilis publik tetap melanggar kerahasiaan bisnis. Poin 1 (D): Pertukaran informasi strategis dengan kompetitor berisiko melanggar kerahasiaan dagang dan persaingan usaha sehat.",
  },
  {
    id: "bumn26_akhlak_08",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Dedikasi pada Kepentingan Bangsa & Layanan Publik)",
    question:
      "Terjadi bencana banjir bandang di akhir pekan yang memutus layanan utilitas dasar perusahaan BUMN Anda di tiga kecamatan. Pimpinan memanggil tim tanggap darurat sukarela untuk percepatan pemulihan, padahal Anda sudah merencanakan liburan santai di dalam kota. Sikap terbaik mencerminkan nilai Loyal adalah:",
    options: [
      { id: "a", text: "Menjaga waktu istirahat akhir pekan dengan menonaktifkan kanal kerja sementara demi mempertahankan kebugaran Senin." },
      { id: "b", text: "Menyatakan kesediaan turun lapangan dengan syarat kepastian skema kompensasi insentif khusus di luar aturan lembur." },
      { id: "c", text: "Menunda rencana pribadi, segera bergabung dalam tim pemulihan layanan warga terdampak, dan mematuhi protokol K3." },
      { id: "d", text: "Memantau perkembangan dari posko daring di rumah sambil bersiaga menggantikan apabila personel lapangan kekurangan." },
      { id: "e", text: "Menyampaikan permohonan maaf santun kepada pimpinan karena agenda akhir pekan telah dijadwalkan keluarga sejak lama." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Mengutamakan kepentingan bangsa, negara, dan layanan publik di atas agenda pribadi saat kondisi darurat bencana, sembari tetap menegakkan keselamatan kerja (K3). Poin 4 (D): Menunjukkan kesiagaan cadangan yang baik, namun kurang proaktif hadir langsung saat krisis membutuhkan tenaga segera. Poin 3 (E): Menolak secara sopan dan transparan, tetapi belum menunjukkan rasa kepemilikan pada misi pelayanan publik BUMN. Poin 2 (B): Mengaitkan respons darurat kemanusiaan dengan syarat transaksional di luar ketentuan. Poin 1 (A): Memutus akses komunikasi saat situasi krisis layanan publik berlangsung.",
  },
  {
    id: "bumn26_akhlak_09",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Respons Cepat pada Perubahan Pasar & Teknologi)",
    question:
      "Perubahan regulasi industri terbaru membuat alur layanan lama di unit bisnis Anda tidak lagi kompetitif dan membutuhkan penyesuaian produk dalam waktu enam minggu. Reaksi terbaik yang mencerminkan nilai Adaptif adalah:",
    options: [
      { id: "a", text: "Mempertahankan alur layanan eksisting selama transisi dengan keyakinan segmen pelanggan setia akan tetap bertahan." },
      { id: "b", text: "Menyoroti tingginya beban penyesuaian regulasi pada rapat evaluasi agar target pendapatan tahunan unit direvisi turun." },
      { id: "c", text: "Mengamati langkah penyesuaian cabang percontohan lain terlebih dahulu untuk meminimalkan risiko uji coba awal unit." },
      { id: "d", text: "Mempelajari dampak regulasi, memetakan celah proses, lalu mengusulkan prototipe alur baru diuji lintas fungsi." },
      { id: "e", text: "Menyiapkan tim operasional agar siap mengeksekusi penyesuaian segera setelah petunjuk teknis final pusat diterbitkan." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Memenuhi tiga perilaku inti Adaptif, yaitu cepat memahami perubahan regulasi, memetakan celah proses, dan proaktif merancang prototipe uji coba lintas fungsi dalam batas enam minggu. Poin 4 (E): Kooperatif dan siap mendukung transisi, namun masih menunggu petunjuk final tanpa persiapan analisis awal. Poin 3 (C): Berhati-hati mengamati unit lain, tetapi terlalu reaktif ketika jendela adaptasi hanya enam minggu. Poin 2 (B): Berfokus pada penurunan target ketimbang inovasi solusi bisnis. Poin 1 (A): Mempertahankan status quo saat pasar berubah menurunkan daya saing perusahaan.",
  },
  {
    id: "bumn26_akhlak_10",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Menghadapi Umpan Balik Kritis)",
    question:
      "Fitur aplikasi layanan pelanggan yang baru Anda rancang mendapat ulasan bintang dua dari banyak pengguna karena alur verifikasinya dianggap terlalu panjang dan membingungkan. Sikap paling mencerminkan nilai Adaptif adalah:",
    options: [
      { id: "a", text: "Menilai keluhan tersebut sebagai fase adaptasi wajar pengguna terhadap standar keamanan digital yang perlu waktu." },
      { id: "b", text: "Berkoordinasi dengan tim pemasaran mendorong ulasan positif baru serta menyaring komentar agar rating cepat pulih." },
      { id: "c", text: "Menghimpun seluruh keluhan dalam arsip evaluasi tahunan karena siklus rilis fitur periode ini telah dinyatakan tuntas." },
      { id: "d", text: "Memperbarui label tombol dan teks panduan pada layar verifikasi agar terasa ramah tanpa mengubah arsitektur langkah." },
      { id: "e", text: "Menganalisis data drop-off dan ulasan, menguji ulang alur bersama pengguna, lalu merilis versi ringkas dan aman." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menjadikan umpan balik kritis sebagai dasar iterasi berbasis data (analisis drop-off dan uji kegunaan) untuk menyederhanakan alur tanpa menurunkan standar keamanan. Poin 4 (D): Responsif melakukan perbaikan antarmuka, namun belum menyentuh akar panjangnya langkah verifikasi berdasarkan data perilaku pengguna. Poin 3 (C): Mencatat umpan balik secara tertib, tetapi menundanya ke siklus tahunan terlalu lamban untuk keluhan massal. Poin 2 (A): Defensif dengan menganggap hambatan berasal dari kesiapan pengguna. Poin 1 (B): Memoles peringkat tanpa memperbaiki produk melanggar prinsip orientasi pelanggan.",
  },
  {
    id: "bumn26_akhlak_11",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Sinergi Lintas Divisi & Anak Usaha)",
    question:
      "Perusahaan Anda menargetkan peluncuran paket layanan terintegrasi antara divisi logistik, keuangan digital, dan pemasaran. Namun, tiap divisi masih bekerja terpisah dengan target parsial masing-masing sehingga jadwal integrasi mulai meleset. Tindakan paling mencerminkan nilai Kolaboratif adalah:",
    options: [
      { id: "a", text: "Menginisiasi penyelarasan lintas divisi guna menyepakati shared KPI, memetakan dependensi jadwal, dan membuka kanal rutin." },
      { id: "b", text: "Memastikan seluruh deliverables divisi sendiri selesai tepat jadwal agar kontribusi unit tercatat baik pada evaluasi." },
      { id: "c", text: "Mengirim nota eskalasi resmi ke direksi yang merinci keterlambatan dua divisi lain guna mendorong intervensi pimpinan." },
      { id: "d", text: "Berpartisipasi aktif dalam forum penyelarasan gabungan apabila pimpinan proyek mengagendakan rapat lintas unit." },
      { id: "e", text: "Mengusulkan peluncuran parsial fitur divisi sendiri terlebih dahulu agar target pendapatan kuartal unit tercapai." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 2, d: 4, e: 1 },
    discussion:
      "Poin 5 (A): Menerapkan nilai Kolaboratif secara aktif dengan memecah sekat antar-unit melalui penyelarasan shared KPI, pemetaan ketergantungan jadwal, dan ritme komunikasi bersama. Poin 4 (D): Terbuka untuk bekerja sama, tetapi masih pasif menunggu inisiatif pihak lain saat jadwal mulai meleset. Poin 3 (B): Menjaga disiplin unit sendiri baik, namun mentalitas silo tidak menyelamatkan keberhasilan paket terintegrasi. Poin 2 (C): Eskalasi langsung tanpa dialog lintas divisi terlebih dahulu memperbesar gesekan internal. Poin 1 (E): Rilis parsial sepihak menggagalkan strategi layanan terintegrasi perusahaan.",
  },
  {
    id: "bumn26_akhlak_12",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Kemitraan Eksternal & UMKM)",
    question:
      "Dalam program pemberdayaan UMKM binaan BUMN, beberapa pelaku usaha lokal kesulitan memenuhi standar kemasan dan pencatatan keuangan untuk masuk rantai pasok modern. Pendekatan paling tepat mencerminkan nilai Kolaboratif adalah:",
    options: [
      { id: "a", text: "Mengalihkan sementara kuota pengadaan ke distributor besar siap pakai agar target distribusi rantai pasok tercapai." },
      { id: "b", text: "Menggandeng dinas terkait, akademisi kemasan, dan tim keuangan mendampingi UMKM hingga memenuhi standar mutu." },
      { id: "c", text: "Menyalurkan hibah modal kerja tahap awal bagi UMKM terpilih agar mereka dapat membeli peralatan kemasan secara mandiri." },
      { id: "d", text: "Memberikan pelonggaran sementara pada kriteria mutu kemasan agar seluruh UMKM binaan segera masuk rantai pasok modern." },
      { id: "e", text: "Menyediakan buku panduan standar rantai pasok dan membuka seleksi ulang tahun depan setelah UMKM berbenah mandiri." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 4, d: 2, e: 3 },
    discussion:
      "Poin 5 (B): Menggerakkan kolaborasi multipihak (BUMN, dinas, akademisi, dan tim internal) untuk membangun kapabilitas nyata UMKM agar naik kelas sekaligus menjaga standar mutu rantai pasok. Poin 4 (C): Memberikan dukungan finansial awal yang bermanfaat, namun tanpa transfer keahlian teknis dampaknya kurang berkelanjutan. Poin 3 (E): Memberi panduan tertulis rapi, tetapi kurang kolaboratif mendampingi kendala lapangan mitra. Poin 2 (D): Melonggarkan standar mutu menurunkan daya saing produk BUMN dan UMKM di pasar modern. Poin 1 (A): Mengganti mitra binaan dengan distributor besar menjauh dari mandat pemberdayaan ekonomi BUMN.",
  },
  {
    id: "bumn26_akhlak_13",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Amanah & Loyal (Etika Konflik Bisnis Sampingan)",
    question:
      "Anda bekerja di divisi rantai pasok sebuah BUMN logistik dan mendapat tawaran menjadi konsultan lepas di perusahaan ekspedisi swasta yang secara langsung bersaing memperebutkan klien korporasi yang sama. Sikap paling tepat sesuai nilai AKHLAK adalah:",
    options: [
      { id: "a", text: "Menerima pekerjaan konsultansi khusus malam hari dan akhir pekan dengan komitmen tidak memakai fasilitas kantor." },
      { id: "b", text: "Menjalankan peran penasihat lewat badan usaha keluarga agar kontrak kerja formal tidak mencantumkan nama Anda." },
      { id: "c", text: "Menolak tawaran konsultansi secara tegas karena menimbulkan benturan kepentingan langsung yang merugikan BUMN." },
      { id: "d", text: "Menyampaikan rencana kerja lepas tersebut kepada rekan senior tim untuk meminta pertimbangan sebelum tanda tangan." },
      { id: "e", text: "Menangguhkan keputusan penerimaan sambil menelaah ruang lingkup proyek kompetitor guna menilai potensi tumpang tindih." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 3, e: 4 },
    discussion:
      "Poin 5 (C): Menegakkan nilai Amanah dan Loyalitas tanpa kompromi dengan menolak langsung peran pada kompetitor yang memperebutkan klien korporasi yang sama karena menciptakan benturan kepentingan nyata. Poin 4 (E): Tidak langsung menerima tawaran, namun menunda keputusan untuk mengkaji proyek kompetitor tetap menyimpan risiko etis dan kebocoran informasi. Poin 3 (D): Meminta pendapat rekan sejawat tidak menggantikan larangan formal konflik kepentingan dalam kode etik perusahaan. Poin 2 (A): Mengerjakan di luar jam kerja tetap melanggar larangan benturan kepentingan dengan pesaing langsung. Poin 1 (B): Menyamarkan keterlibatan lewat entitas keluarga merupakan pelanggaran integritas berat.",
  },
  {
    id: "bumn26_akhlak_14",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kompeten & Adaptif (Rotasi ke Unit Baru)",
    question:
      "Manajemen memindahkan Anda dari unit administrasi ke unit transformasi digital cabang yang memiliki target dan perangkat kerja baru. Banyak rekan memperkirakan Anda akan kesulitan beradaptasi. Langkah pertama paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mengajukan peninjauan ulang mutasi ke bagian SDM dengan alasan latar belakang pendidikan lebih sesuai unit lama." },
      { id: "b", text: "Menjalankan tugas dasar sesuai kemampuan saat ini sambil menanti periode rotasi berikutnya kembali ke unit awal." },
      { id: "c", text: "Memfokuskan pekan awal pada dukungan administrasi ringan sembari menunggu jadwal pelatihan formal perangkat dibuka." },
      { id: "d", text: "Mempelajari target unit baru, berdiskusi dengan senior soal prioritas, lalu menyusun target belajar 30 hari." },
      { id: "e", text: "Menyusun jadwal belajar mandiri intensif atas seluruh perangkat kerja baru guna membuktikan kemandirian di tim." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Memadukan ketangkasan Adaptif dan orientasi belajar Kompeten secara terstruktur dengan memetakan target unit, terbuka berdiskusi dengan rekan senior, dan menetapkan capaian belajar 30 hari. Poin 4 (E): Memiliki semangat belajar mandiri yang kuat, namun kurang melibatkan rekan senior memperlambat penyelarasan prioritas unit. Poin 3 (C): Tetap berkontribusi administratif tetapi terlalu pasif menunggu pelatihan formal. Poin 2 (B): Sekadar bertahan menunggu pindah kembali menghambat pertumbuhan kompetensi. Poin 1 (A): Menolak rotasi menghalangi kesiapan talenta menghadapi kebutuhan strategis perusahaan.",
  },
  {
    id: "bumn26_akhlak_15",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Harmonis & Kolaboratif (Mentoring Junior di Tim)",
    question:
      "Seorang pegawai baru jalur MT di tim Anda melakukan kesalahan input konfigurasi yang hampir menunda pengiriman laporan mitra, dan kini ia tampak sangat tertekan serta takut berbicara di rapat. Tindakan terbaik Anda sebagai senior adalah:",
    options: [
      { id: "a", text: "Membedah kronologi kekeliruan secara terbuka di rapat tim agar seluruh anggota memahami dampak keterlambatan." },
      { id: "b", text: "Mengambil alih seluruh tugas konfigurasi kritis periode berikutnya agar risiko keterlambatan mitra terkendali." },
      { id: "c", text: "Menyerahkan proses perbaikan kepada pegawai baru tersebut agar ia terlatih menanggung tekanan kerja secara mandiri." },
      { id: "d", text: "Membereskan kesalahan konfigurasi sebelum tenggat agar laporan mitra aman, lalu melanjutkan rapat tanpa membahasnya." },
      { id: "e", text: "Memperbaiki kesalahan bersama sebelum tenggat, memberi umpan balik personal, dan menyusun checklist pencegahan." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menyelamatkan tenggat laporan bersama junior, memulihkan keamanan psikologisnya lewat coaching personal (Harmonis), dan membangun sistem checklist pencegah kesalahan berulang (Kompeten & Kolaboratif). Poin 4 (D): Mengamankan tenggat layanan dengan sigap, namun tidak memberikan ruang refleksi dan pembelajaran teknis bagi junior. Poin 3 (C): Membiarkan junior memperbaiki sendiri saat tertekan berisiko pada kualitas laporan dan mentalnya. Poin 2 (B): Mengambil alih terus-menerus menutup kesempatan berkembang talenta MT. Poin 1 (A): Menyoroti kesalahan individu di depan umum meruntuhkan rasa aman psikologis tim.",
  },
];

export const BUMN_AKHLAK_QUESTIONS: QuestionItem[] = [
  ...BUMN_AKHLAK_CORE_QUESTIONS,
  ...BUMN_AKHLAK_EXPANSION_PART1,
  ...BUMN_AKHLAK_EXPANSION_PART2,
];
