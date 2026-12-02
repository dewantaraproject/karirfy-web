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
      { id: "a", text: "Menanggapi rincian angka penawaran secara ringkas supaya penyelarasan tim selesai cepat sebelum waktu istirahat siang habis." },
      { id: "b", text: "Mengecilkan volume suara setiap kali Anda memberi tanggapan guna menjaga kerahasiaan tanpa menyela paparan rekan tersebut." },
      { id: "c", text: "Meminta izin keluar sebentar dari meja, beralasan menerima telepon resmi mendadak, lalu menghindari keterlibatan obrolan sensitif." },
      { id: "d", text: "Mengingatkan rekan secara halus agar menghentikan bahasan penawaran tender di restoran dan memindahkannya ke ruang rapat kantor." },
      { id: "e", text: "Membiarkan rekan menyelesaikan paparannya sambil mencatat poin penting harga tender di ponsel sebagai bahan rapat siang nanti." },
    ],
    correct: "d",
    scores: { a: 1, b: 4, c: 3, d: 5, e: 2 },
    discussion:
      "Poin 5 (D): Menjaga kerahasiaan strategi dan daya saing perusahaan secara proaktif namun tetap santun dengan memindahkan pembahasan tender ke ruang rapat yang aman. Poin 4 (B): Berusaha berhati-hati pada perilaku sendiri, namun potensi kebocoran informasi dari suara rekan tetap berlangsung. Poin 3 (C): Menjauhkan diri secara personal tetapi tidak melindungi rahasia perusahaan di meja tersebut. Poin 2 (E) & Poin 1 (A): Memperpanjang paparan informasi tender strategis di tengah pengunjung eksternal.",
  },
  {
    id: "bumn26_akhlak_59",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Pengabdian pada Proyek Strategis Wilayah 3T)",
    question:
      "Perusahaan BUMN infrastruktur tempat Anda bekerja menugaskan Anda selama enam bulan untuk mempercepat pembangunan jaringan layanan di wilayah terdepan, terluar, dan tertinggal (3T) yang fasilitas hiburannya terbatas. Sikap paling mencerminkan nilai Loyal adalah:",
    options: [
      { id: "a", text: "Menyampaikan keberatan resmi ke bagian SDM, berdialog secara profesional, lalu memaparkan alasan rencana karier di kantor pusat." },
      { id: "b", text: "Menerima penugasan proyek di wilayah 3T, sambil segera mengajukan jadwal izin pulang rutin tiap dua pekan demi kenyamanan." },
      { id: "c", text: "Menerima penugasan wilayah 3T dengan kesiapan logistik matang untuk menuntaskan target pembangunan layanan bagi masyarakat." },
      { id: "d", text: "Mengajukan penundaan penugasan berbasis surat keluhan kesehatan ringan serta meminta pertimbangan tetap bertugas di kantor pusat." },
      { id: "e", text: "Menyatakan kesiapan berangkat selama enam bulan lalu mengajukan syarat tambahan tunjangan khusus di luar skema perjalanan baku." },
    ],
    correct: "c",
    scores: { a: 2, b: 3, c: 5, d: 1, e: 4 },
    discussion:
      "Poin 5 (C): Mengutamakan kepentingan bangsa, negara, dan misi pemerataan layanan BUMN melalui kesiapan profesional, perencanaan logistik matang, dan komitmen mutu di wilayah 3T. Poin 4 (E): Bersedia menjalankan penugasan lapangan, namun masih mensyaratkan kompensasi tambahan di luar ketentuan standar. Poin 3 (B): Kurang menjaga efektivitas pengabdian di lokasi proyek. Poin 2 (A) & Poin 1 (D): Menolak misi strategis atau memanfaatkan alasan tidak objektif untuk menghindar dari penugasan.",
  },
  {
    id: "bumn26_akhlak_60",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Dedikasi Pemulihan Gangguan Vital di Hari Libur)",
    question:
      "Pada Minggu sore yang merupakan hari libur Anda, badai besar merusak fasilitas distribusi layanan vital BUMN yang melayani puluhan ribu rumah tangga, dan koordinator krisis mengundang relawan tim teknis untuk membantu pemulihan darurat. Respons terbaik Anda adalah:",
    options: [
      { id: "a", text: "Segera menyatakan kesiapan turun lapangan sesuai protokol K3 serta berkoordinasi dengan posko darurat memulihkan layanan warga." },
      { id: "b", text: "Menjaga pemulihan energi akhir pekan secara terencana, mematikan ponsel dinas sesuai aturan, lalu siap bertugas penuh hari Senin." },
      { id: "c", text: "Memberikan panduan teknis jarak jauh lewat telepon dari rumah guna mempercepat pemetaan kerusakan sambil memantau progres posko." },
      { id: "d", text: "Meninjau rincian laporan gangguan distribusi pada Senin pagi saat jam kerja reguler dimulai agar penanganan lapangan terarah." },
      { id: "e", text: "Menyampaikan penolakan di grup disertai usulan agar manajemen menambah regu jaga tetap ketimbang memanggil di hari libur." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (A): Berdedikasi tinggi menempatkan kepentingan publik dan keandalan layanan vital negara di atas kenyamanan pribadi pada situasi darurat, sambil tetap disiplin keselamatan kerja (K3). Poin 4 (C): Menunjukkan kepedulian dan dukungan teknis jarak jauh, namun kehadiran fisik di lapangan sangat dibutuhkan saat krisis distribusi berskala luas. Poin 3 (D), Poin 2 (B), dan Poin 1 (E): Kurang tanggap atau kurang menunjukkan solidaritas terhadap krisis masyarakat.",
  },
  {
    id: "bumn26_akhlak_61",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Menjaga Nama Baik Perusahaan di Media Sosial)",
    question:
      "Beredar unggahan viral yang keliru mengenai tarif layanan BUMN tempat Anda bekerja disertai komentar emosional dari warganet. Sebagai pegawai yang mengetahui fakta sebenarnya, sikap paling loyal dan profesional adalah:",
    options: [
      { id: "a", text: "Memberikan komentar persetujuan ringan pada keluhan publik bahwa informasi tarif korporasi memang masih memerlukan pembenahan." },
      { id: "b", text: "Menuliskan koreksi tarif berdasar dokumen internal pada kolom komentar agar publik segera memperoleh fakta angka yang lengkap." },
      { id: "c", text: "Meneruskan unggahan viral tersebut ke tim komunikasi korporat untuk klarifikasi resmi, kemudian membagikan rilisnya santun." },
      { id: "d", text: "Memantau perbincangan daring secara pasif dengan keyakinan divisi komunikasi korporat telah menanganinya sesuai fungsi kerja." },
      { id: "e", text: "Menanggapi komentar warganet memakai akun pribadi menggunakan argumen tegas demi membela reputasi perusahaan secara langsung." },
    ],
    correct: "c",
    scores: { a: 1, b: 4, c: 5, d: 3, e: 2 },
    discussion:
      "Poin 5 (C): Melindungi nama baik perusahaan secara tertib protokol komunikasi satu pintu melalui eskalasi cepat ke Corcomm dan amplifikasi rilis resmi secara santun. Poin 4 (B): Berniat meluruskan informasi demi membela perusahaan, namun merilis data internal tanpa otorisasi menyalahi protokol komunikasi resmi. Poin 3 (D): Tidak memperkeruh keadaan tetapi pasif membantu mitigasi reputasi. Poin 2 (E) & Poin 1 (A): Berdebat emosional atau memvalidasi kritik publik secara tidak tepat memperburuk citra BUMN.",
  },
  {
    id: "bumn26_akhlak_62",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Komitmen pada Kebijakan Efisiensi Perusahaan)",
    question:
      "Untuk menjaga kesehatan keuangan di tengah tekanan ekonomi global, direksi menetapkan kebijakan efisiensi biaya rapat, perjalanan dinas, dan fasilitas kantor sementara waktu. Beberapa rekan mulai mengeluh keras. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mendukung efisiensi lewat keteladanan hemat anggaran rapat daring serta mengajak tim menjaga ketahanan keuangan perusahaan." },
      { id: "b", text: "Mencari ruang fleksibilitas pada pos anggaran operasional lain supaya fasilitas rapat eksternal unit tetap setara periode lalu." },
      { id: "c", text: "Menerapkan seluruh pedoman efisiensi resmi secara disiplin, menjaga kinerja kerja pribadi, lalu membiarkan keresahan tim mereda." },
      { id: "d", text: "Menyuarakan ketidakpuasan bersama rekan lintas unit serta menyesuaikan tempo kerja atas pemangkasan fasilitas kantor tersebut." },
      { id: "e", text: "Menaati seluruh batasan biaya perjalanan dinas sesuai aturan, sambil tetap menyampaikan keluhan atas berkurangnya fasilitas rapat." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 4, d: 1, e: 3 },
    discussion:
      "Poin 5 (A): Menunjukkan loyalitas pada keberlanjutan perusahaan melalui keteladanan langsung dalam efisiensi biaya serta komunikasi konstruktif yang membantu rekan memahami konteks strategisnya. Poin 4 (C): Patuh secara pribadi terhadap arahan direksi, namun kurang berperan membangun dukungan moral di tim. Poin 3 (E): Patuh secara formal tetapi keluhan berulang menurunkan semangat unit. Poin 2 (B) & Poin 1 (D): Mengalihkan pos anggaran untuk menghindari efisiensi atau menurunkan ritme kerja merugikan kesehatan keuangan perusahaan.",
  },
  {
    id: "bumn26_akhlak_63",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Menaati Keputusan Kolektif Rapat Direksi)",
    question:
      "Dalam rapat perencanaan strategis, usulan model bisnis yang Anda perjuangkan tidak terpilih karena forum memutuskan memakai pendekatan alternatif yang dinilai lebih rendah risikonya. Setelah keputusan diketok, sikap paling loyal adalah:",
    options: [
      { id: "a", text: "Menjalankan porsi tugas operasional yang dibebankan sesuai batas peran sambil menahan usulan baru di luar rencana yang disetujui." },
      { id: "b", text: "Mengajukan permohonan mutasi resmi ke proyek lain, berkoordinasi dengan SDM, lalu memilih model bisnis yang selaras pandangan." },
      { id: "c", text: "Terus mendiskusikan kekurangan keputusan rapat bersama rekan lintas unit dan mendorong forum membuka kembali usulan awal Anda." },
      { id: "d", text: "Menerima keputusan kolektif rapat direksi dengan berkontribusi penuh menyukseskan strategi terpilih serta menyiapkan data uji." },
      { id: "e", text: "Mencatat seluruh titik lemah pendekatan terpilih secara rinci untuk membuktikan keunggulan rekomendasi awal Anda di rapat depan." },
    ],
    correct: "d",
    scores: { a: 4, b: 3, c: 2, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Menerapkan prinsip loyalitas organisasi (disagree and commit) dengan menghormati keputusan resmi forum, mendukung eksekusi secara total, dan tetap menyiapkan data objektif bila evaluasi berkala membuka ruang penyempurnaan. Poin 4 (A): Tidak menghambat keputusan rapat, namun kontribusi yang terbatas pada porsi minimal belum mencerminkan komitmen penuh. Poin 3 (B): Meminta pindah proyek menunjukkan ego sektoral atas gagasan pribadi. Poin 2 (C) & Poin 1 (E): Melemahkan soliditas eksekusi keputusan strategis perusahaan.",
  },
  {
    id: "bumn26_akhlak_64",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Menolak Ajakan Pindah Membawa Data Klien)",
    question:
      "Sebuah perusahaan pesaing menawari Anda posisi lebih tinggi dengan syarat Anda membawa salinan basis data pelanggan korporasi dan dokumen struktur harga dari BUMN tempat Anda bekerja sekarang. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menolak membawa berkas fisik maupun digital, sambil membagikan gambaran umum skema diskon korporasi secara lisan saat wawancara." },
      { id: "b", text: "Menolak tegas permintaan membawa salinan basis data pelanggan maupun rahasia dagang karena seluruh aset merupakan milik BUMN." },
      { id: "c", text: "Menyetujui syarat penyerahan dokumen referensi struktur harga serta mengirimkannya setelah masa ikatan kerja formal di BUMN usai." },
      { id: "d", text: "Mempertimbangkan membawa sebagian kontak klien binaan langsung, menjaga hubungan profesional, lalu menilai relasi hasil kerja pribadi." },
      { id: "e", text: "Menangguhkan jawaban atas syarat tersebut sambil menanyakan apakah pesaing bersedia menaikkan paket kompensasi jabatan ditawarkan." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 1, d: 2, e: 4 },
    discussion:
      "Poin 5 (B): Memegang teguh amanah dan loyalitas menjaga aset intelektual serta rahasia dagang perusahaan tanpa kompromi sesuai UU Rahasia Dagang dan etika profesi. Poin 4 (E): Tidak langsung membocorkan data, namun membuka negosiasi gaji atas tawaran yang mensyaratkan pelanggaran etika tetap tidak tepat. Poin 3 (A): Membocorkan strategi diskon secara lisan tetap melanggar kerahasiaan bisnis. Poin 2 (D) & Poin 1 (C): Membawa basis data klien atau struktur harga merupakan pencurian rahasia dagang.",
  },
  {
    id: "bumn26_akhlak_65",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Menjaga Netralitas BUMN dari Politik Praktis)",
    question:
      "Menjelang masa pemilihan kepala daerah, seorang kenalan meminta Anda menggunakan fasilitas ruang pertemuan kantor cabang BUMN dan grup pesan pelanggan untuk mendukung kampanye salah satu pasangan calon. Sikap paling mencerminkan nilai Loyal adalah:",
    options: [
      { id: "a", text: "Membantu menyebarkan agenda pasangan calon pada grup pelanggan serta memastikan pesan tidak mencantumkan atribut logo BUMN." },
      { id: "b", text: "Mengizinkan pemakaian ruang pertemuan cabang di luar jam kerja, menjaga tata tertib gedung, lalu memastikan layanan tetap aman." },
      { id: "c", text: "Menyarankan kenalan berkoordinasi informal dengan pengelola gedung cabang terkait prosedur peminjaman ruang pada akhir pekan." },
      { id: "d", text: "Menolak pemakaian fasilitas ruang pertemuan maupun grup pesan secara personal tanpa menyampaikan pemberitahuan ke pimpinan cabang." },
      { id: "e", text: "Menolak tegas pemakaian ruang pertemuan maupun kanal pelanggan bagi politik praktis sesuai aturan netralitas lalu melapor pimpinan." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menegakkan netralitas BUMN sebagai milik seluruh rakyat Indonesia dengan menolak tegas penggunaan aset serta kanal perusahaan untuk politik praktis, sekaligus memberi tahu pimpinan cabang agar unit lain waspada. Poin 4 (D): Sudah menolak dengan tegas secara personal, namun belum memberi peringatan preventif bagi cabang. Poin 3 (C): Mengarahkan ke pengelola gedung membuka peluang penyalahgunaan aset. Poin 2 (A) & Poin 1 (B): Pelanggaran langsung terhadap ketentuan netralitas BUMN.",
  },
  {
    id: "bumn26_akhlak_66",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Kesetiaan pada Misi Restrukturisasi Jangka Panjang)",
    question:
      "Perusahaan sedang menjalani masa restrukturisasi dan integrasi holding BUMN sehingga beberapa prosedur pelaporan berubah dan beban koordinasi meningkat sementara. Banyak isu simpang siur beredar di kalangan staf. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Meneruskan kabar perampingan unit di grup lintas staf supaya rekan memiliki waktu menyiapkan rencana karier cadangan sejak awal." },
      { id: "b", text: "Memusatkan perhatian penuh pada kestabilan KPI pribadi tanpa mencampuri kekhawatiran maupun percakapan rekan mengenai holding." },
      { id: "c", text: "Sering meluangkan jam kerja berdiskusi panjang bersama rekan untuk membahas berbagai kemungkinan perubahan struktur jabatan holding." },
      { id: "d", text: "Menyesuaikan ritme capaian target harian secara bertahap sembari menunggu kejelasan final struktur organisasi pasca-integrasi." },
      { id: "e", text: "Menjaga mutu kinerja harian lewat rujukan kanal resmi, sambil mengajak tim melihat manfaat strategis integrasi holding." },
    ],
    correct: "e",
    scores: { a: 1, b: 4, c: 3, d: 2, e: 5 },
    discussion:
      "Poin 5 (E): Menjadi teladan ketenangan dan loyalitas di tengah transformasi holding dengan mempertahankan mutu kinerja, merujuk informasi resmi, serta membangun optimisme tim atas tujuan jangka panjang. Poin 4 (B): Menjaga produktivitas pribadi secara disiplin, namun kurang berkontribusi menenangkan moral tim. Poin 3 (C): Membahas spekulasi di jam kerja menyita waktu produktif. Poin 2 (D) & Poin 1 (A): Menurunkan ritme kinerja atau memperluas rumor memicu keresahan organisasi.",
  },
  {
    id: "bumn26_akhlak_67",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Perlindungan Aset Strategis Negara dari Pihak Luar)",
    question:
      "Saat melakukan inspeksi rutin di area lahan milik BUMN, Anda melihat sebagian pagar pembatas mulai digeser oleh pihak luar yang memasang bangunan semi-permanen tanpa izin. Tindakan paling tepat adalah:",
    options: [
      { id: "a", text: "Mendokumentasikan bukti pergeseran pagar secara akurat serta melaporkannya segera ke unit pengelolaan aset guna pengamanan resmi." },
      { id: "b", text: "Membuat kesepakatan sementara berupa pungutan iuran perawatan lahan serta menjadikannya bukti pengakuan kepemilikan atas aset BUMN." },
      { id: "c", text: "Memfokuskan laporan inspeksi pada fasilitas inti cabang karena persoalan batas lahan merupakan wewenang divisi hukum kantor pusat." },
      { id: "d", text: "Mencatat pergeseran pagar lengkap pada arsip inspeksi, menyusun lampiran foto resmi, lalu memasukkannya ke laporan triwulan berikut." },
      { id: "e", text: "Langsung menegur pihak luar di lokasi hari itu juga, sambil meminta pembongkaran bangunan semi-permanen agar tidak berlarut." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Melindungi aset negara/BUMN secara sigap, berbasis bukti lapangan akurat, dan sesuai jalur prosedural melalui unit pengelolaan aset serta hukum perusahaan agar penertiban sah dan aman. Poin 4 (D): Mendokumentasikan temuan dengan rapi, tetapi menunggu laporan triwulanan memberi waktu penguasaan ilegal menguat. Poin 3 (E): Bertindak langsung tanpa koordinasi legal dan pengamanan berisiko memicu konflik lapangan. Poin 2 (C) & Poin 1 (B): Membiarkan pelanggaran batas aset atau membuat pungutan informal menyalahi tata kelola aset.",
  },
  {
    id: "bumn26_akhlak_68",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Kepatutan Perilaku & Atribut BUMN di Luar Kantor)",
    question:
      "Setelah jam kerja selesai, Anda dan beberapa rekan masih mengenakan seragam resmi berlogo BUMN saat singgah di kafe. Salah satu rekan bersitegang dengan pelayan kafe menggunakan kata-kata kasar dan mengancam menyebut jabatan kantornya. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menunggu perdebatan di meja mereda terlebih dahulu lalu menyampaikan teguran etika secara personal ke rekan saat di area parkir." },
      { id: "b", text: "Ikut menguatkan argumen rekan dengan nada tegas dan mendukung tim supaya ketidaknyamanan layanan kafe segera tuntas cepat." },
      { id: "c", text: "Menenangkan rekan secara persuasif sambil meminta maaf sopan kepada pelayan kafe guna menjaga nama baik atribut BUMN di publik." },
      { id: "d", text: "Segera melepaskan jaket seragam berlogo BUMN, menjaga jarak profesional, lalu menjauh agar identitas korporat tidak tersorot publik." },
      { id: "e", text: "Merekam kronologi perselisihan memakai ponsel pribadi sebagai bukti pembanding jika pelayan mengunggahnya ke media sosial." },
    ],
    correct: "c",
    scores: { a: 4, b: 2, c: 5, d: 3, e: 1 },
    discussion:
      "Poin 5 (C): Segera memitigasi risiko reputasi BUMN di ruang publik melalui de-eskalasi persuasif terhadap rekan, permohonan maaf rendah hati kepada pelayan, dan perlindungan citra institusi. Poin 4 (A): Memberikan teguran personal setelahnya baik, tetapi situasi ketegangan di kafe telanjur mencoreng citra perusahaan. Poin 3 (D): Menjaga jarak pribadi tidak menghentikan dampak reputasi dari perilaku rekan berseragam. Poin 2 (B) & Poin 1 (E): Memperkeruh perselisihan atau merekam tanpa meredakan konflik merusak nama baik BUMN.",
  },
  {
    id: "bumn26_akhlak_69",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Komitmen Menuntaskan Proyek Hingga Serah Terima)",
    question:
      "Dua minggu sebelum serah terima proyek strategis yang Anda pimpin selama setahun, Anda mendapat kesempatan rotasi internal ke divisi yang lebih bergengsi dan diminta segera bergabung. Sikap paling mencerminkan nilai Loyal adalah:",
    options: [
      { id: "a", text: "Mengusulkan penundaan jadwal serah terima proyek dua bulan, berkoordinasi bersama mitra, lalu menyelesaikan masa adaptasi di divisi baru." },
      { id: "b", text: "Memulai tugas penuh di divisi baru minggu ini, sambil berkomitmen menjawab pertanyaan tim proyek lama sewaktu-waktu ada jeda." },
      { id: "c", text: "Segera bergabung ke divisi baru pekan ini agar orientasi cepat berjalan serta meninggalkan berkas proyek kepada pengganti." },
      { id: "d", text: "Berdiskusi bersama pimpinan kedua divisi guna menyepakati masa transisi tertib hingga tuntas serah terima proyek strategis." },
      { id: "e", text: "Menolak kesempatan rotasi internal ke divisi bergengsi tersebut serta memastikan proyek strategis tuntas tanpa hambatan transisi." },
    ],
    correct: "d",
    scores: { a: 2, b: 3, c: 1, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Mendahulukan keberhasilan proyek strategis perusahaan sekaligus mengelola pertumbuhan karier secara profesional melalui kesepakatan transisi tertib dan dokumentasi handover penuh dengan kedua pimpinan. Poin 4 (E): Menunjukkan komitmen tinggi terhadap proyek saat ini, namun menolak rotasi tanpa membahas opsi transisi dua minggu kurang strategis bagi kebutuhan organisasi. Poin 3 (B), Poin 2 (A), dan Poin 1 (C): Mengorbankan ketuntasan serah terima proyek strategis yang tinggal dua minggu.",
  },
  {
    id: "bumn26_akhlak_70",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Kepatuhan Protokol Keamanan Siber Perusahaan)",
    question:
      "Tim keamanan informasi perusahaan melarang penggunaan layanan penyimpanan awan pribadi (personal cloud) untuk menyimpan dokumen rencana bisnis BUMN, meskipun mengunggah lewat cloud pribadi terasa lebih cepat saat bekerja di perjalanan. Sikap Anda adalah:",
    options: [
      { id: "a", text: "Mengunggah sementara berkas ke awan pribadi demi kelancaran tugas perjalanan untuk segera dihapus begitu kembali ke kantor." },
      { id: "b", text: "Mematuhi kebijakan keamanan memakai VPN bersama penyimpanan resmi perusahaan sambil memberi masukan optimasi akses ke tim TI." },
      { id: "c", text: "Mematuhi larangan awan pribadi khusus bagi berkas keuangan sementara salindia ringkasan proyek disimpan pada awan pribadi." },
      { id: "d", text: "Mengirimkan salinan dokumen rencana bisnis melalui surel pribadi dan membukanya lewat ponsel agar peninjauan berjalan praktis." },
      { id: "e", text: "Tetap memakai awan pribadi saat perjalanan dinas, menerapkan sandi berlapis, lalu menjaga kerahasiaan folder secara profesional." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 4, d: 1, e: 2 },
    discussion:
      "Poin 5 (B): Melindungi rahasia bisnis perusahaan secara konsisten pada seluruh jenis dokumen menggunakan VPN dan penyimpanan resmi, sembari memberi umpan balik konstruktif ke tim TI agar performa akses jarak jauh makin baik. Poin 4 (C): Patuh secara parsial, padahal materi salindia rencana bisnis juga mengandung rahasia strategis. Poin 3 (A), Poin 2 (E), dan Poin 1 (D): Penyimpanan sementara di cloud atau surel pribadi membuka celah kebocoran data korporasi.",
  },
  {
    id: "bumn26_akhlak_71",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Kesiapan Rotasi Cabang Demi Pemerataan Talenta)",
    question:
      "Sebagai lulusan program Management Trainee (MT) BUMN, setelah masa orientasi Anda ditempatkan sebagai pimpinan unit layanan di kota kabupaten yang sedang dikembangkan, berbeda dari kota besar pilihan pertama Anda. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menerima surat penempatan ke kabupaten tersebut dengan mengajukan fleksibilitas hadir fisik tiga hari kerja dalam sepekan." },
      { id: "b", text: "Menyambut penempatan cabang kabupaten sebagai ruang kepemimpinan, kemudian memetakan potensi daerah guna menumbuhkan unit." },
      { id: "c", text: "Menghubungi jejaring senior di luar unit SDM agar surat penempatan Anda ditinjau ulang kembali menuju cabang ibu kota provinsi." },
      { id: "d", text: "Menjalankan tugas operasional cabang sesuai target minimum sembari aktif menjajaki peluang perpindahan karier menuju kota besar." },
      { id: "e", text: "Menjalani penempatan di kota kabupaten secara patuh sesuai surat tugas namun membatasi interaksi bersama tim lokal sebatas formal." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 1, d: 2, e: 4 },
    discussion:
      "Poin 5 (B): Mengutamakan kebutuhan organisasi dan pemerataan talenta nasional dengan sikap positif, komitmen kepemimpinan penuh, serta fokus menumbuhkan kinerja ekonomi cabang baru. Poin 4 (E): Hadir menjalankan tugas secara tertib, tetapi sikap tertutup membatasi efektivitas kepemimpinan atas tim lokal. Poin 3 (A), Poin 2 (D), dan Poin 1 (C): Tidak mencerminkan komitmen pengabdian dan kesiapan rotasi program MT BUMN.",
  },
  {
    id: "bumn26_akhlak_72",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Integritas Komunikasi dengan Regulator)",
    question:
      "Saat regulator melakukan pemeriksaan kepatuhan di cabang BUMN Anda, ditemukan satu laporan periodik bulan sebelumnya terlambat diunggah dua jam dari batas sistem. Sikap paling loyal dan bertanggung jawab adalah:",
    options: [
      { id: "a", text: "Menyesuaikan tangkapan layar arsip bukti pengiriman laporan serta menyelaraskan jam unggah dengan tenggat administratif regulator." },
      { id: "b", text: "Menyatakan kepada pemeriksa bahwa staf pelaksana periode tersebut telah rotasi, sambil menjelaskan rincian kronologi belum pasti." },
      { id: "c", text: "Menyampaikan penjelasan bahwa kendala pemuatan portal regulator menjadi penyebab utama tertundanya pencatatan jam unggah berkas." },
      { id: "d", text: "Mengakui keterlambatan dua jam secara transparan di hadapan pemeriksa, mencatat kronologi resmi, lalu menunggu sanksi administratif." },
      { id: "e", text: "Menyampaikan fakta keterlambatan dua jam secara jujur sesuai arahan kepatuhan lalu menunjukkan perbaikan jadwal unggah lebih awal." },
    ],
    correct: "e",
    scores: { a: 1, b: 3, c: 2, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Loyalitas sejati melindungi kredibilitas jangka panjang BUMN di hadapan regulator melalui penyampaian fakta jujur, koordinasi dengan fungsi kepatuhan, serta bukti langkah korektif jadwal unggah lebih awal. Poin 4 (D): Jujur mengakui keterlambatan, namun belum meyakinkan regulator dengan bukti kontrol pencegahan berulang. Poin 3 (B) & Poin 2 (C): Menghindari tanggung jawab cabang secara defensif. Poin 1 (A): Memodifikasi bukti kirim kepada regulator merupakan pelanggaran hukum dan integritas berat.",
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
      { id: "a", text: "Mempelajari panduan platform cloud baru dengan cepat sambil mencatat laporan bug terstruktur untuk tim TI beserta tips bagi unit." },
      { id: "b", text: "Mempelajari seluruh alur antarmuka baru secara mandiri hingga tempo kerja pribadi pulih tanpa mengirimkan tiket kendala ke tim TI." },
      { id: "c", text: "Mengoperasikan fitur utama cloud sebatas transaksi prioritas, menjaga layanan harian, lalu menunggu pembaruan resmi bulan depan." },
      { id: "d", text: "Mempertahankan pencatatan transaksi memakai formulir kertas sementara waktu agar kecepatan pelayanan loket harian tidak melambat." },
      { id: "e", text: "Menghimpun keluhan rekan cabang di grup percakapan dan mengusulkan penundaan migrasi platform ke semester kerja berikutnya." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 1, e: 2 },
    discussion:
      "Poin 5 (A): Cepat menyesuaikan diri pada sistem baru sekaligus bertindak proaktif memberi umpan balik bug terstruktur ke tim TI dan menyusun tips pintasan guna mempercepat kurva belajar seluruh unit. Poin 4 (B): Tangkas beradaptasi untuk performa pribadi, tetapi tidak membantu perbaikan sistem lewat laporan kendala maupun pendampingan rekan. Poin 3 (C): Terlalu lambat mengoptimalkan fitur baru. Poin 2 (E) & Poin 1 (D): Menghambat keberhasilan transformasi digital perusahaan.",
  },
  {
    id: "bumn26_akhlak_74",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Inovasi Layanan Self-Service Mengurai Antrean)",
    question:
      "Antrean pelanggan di cabang BUMN Anda selalu memanjang di pagi hari karena 60% pengunjung hanya ingin mencetak mutasi atau memperbarui data kontak sederhana. Gagasan inovatif paling mencerminkan nilai Adaptif adalah:",
    options: [
      { id: "a", text: "Memasang papan informasi jam kunjungan sepi di pintu masuk, mengedukasi pengunjung santun, lalu mendorong kedatangan siang hari." },
      { id: "b", text: "Membatasi kuota nomor antrean pagi hingga pukul 11.00 WIB serta mengendalikan beban petugas loket sesuai kapasitas ruangan." },
      { id: "c", text: "Mendorong target kecepatan petugas loket tiap transaksi serta memantau antrean pagi tanpa menambah kanal layanan digital baru." },
      { id: "d", text: "Mengusulkan kios layanan mandiri dengan pemandu aplikasi di lobi supaya transaksi ringan cepat selesai sehingga loket fokus kasus rumit." },
      { id: "e", text: "Menambah kursi tunggu dan memperluas area lobi cabang, sambil menjaga kenyamanan pengunjung selama waktu antre pagi berlangsung." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 4, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Berinovasi berbasis data pola pengunjung (60% layanan sederhana) dengan mengusulkan kios self-service dan edukasi aktivasi aplikasi mobile sehingga waktu tunggu turun drastis dan loket fokus ke layanan bernilai tinggi. Poin 4 (C): Berupaya mempercepat layanan, namun memacu loket tanpa mengalihkan beban transaksi sederhana rawan kesalahan input. Poin 3 (E), Poin 2 (A), dan Poin 1 (B): Tidak menyentuh akar masalah produktivitas layanan.",
  },
  {
    id: "bumn26_akhlak_75",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Respons Cepat terhadap Disrupsi Kompetitor)",
    question:
      "Seorang pesaing swasta baru saja meluncurkan layanan pengiriman ekspres dengan fitur pelacakan waktu nyata (real-time) dan mulai menarik sebagian klien ritel cabang BUMN Anda. Sikap paling adaptif Anda adalah:",
    options: [
      { id: "a", text: "Memantau tren perpindahan klien ritel secara berkala guna menunggu arahan pembaruan portofolio tahunan dari kantor pusat." },
      { id: "b", text: "Mempertahankan fokus pada luasnya jaringan serta reputasi lama BUMN sebagai alasan utama menjaga kesetiaan segmen klien ritel." },
      { id: "c", text: "Mewawancarai klien memetakan kebutuhan pelacakan real-time serta mengajukan proyek percontohan fitur bersama tim produk perusahaan." },
      { id: "d", text: "Mengusulkan potongan tarif promo agresif di bawah biaya operasional sementara waktu demi menahan arus perpindahan klien ritel." },
      { id: "e", text: "Menekankan keterbatasan cakupan swasta dalam presentasi penjualan, membangun dialog persuasif, lalu meyakinkan klien keunggulan BUMN." },
    ],
    correct: "c",
    scores: { a: 4, b: 2, c: 5, d: 3, e: 1 },
    discussion:
      "Poin 5 (C): Proaktif merespons disrupsi pasar melalui riset langsung kebutuhan klien dan usulan pilot inovasi pelacakan real-time bersama tim produk secara sehat. Poin 4 (A): Tertib struktur dan memantau data, tetapi terlalu lamban merespons perubahan preferensi pasar yang cepat. Poin 3 (D): Perang harga di bawah biaya merusak profitabilitas berkelanjutan. Poin 2 (B) & Poin 1 (E): Terlalu nyaman dengan nama besar atau menyerang pesaing ketimbang berinovasi.",
  },
  {
    id: "bumn26_akhlak_76",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Penyesuaian Rencana Saat Gangguan Rantai Pasok)",
    question:
      "Pemasok utama komponen energi terbarukan dari luar negeri mengalami keterlambatan pengiriman 4 minggu akibat gangguan rute pelayaran global, mengancam jadwal proyek BUMN Anda. Langkah paling adaptif adalah:",
    options: [
      { id: "a", text: "Mengaktifkan rencana kontinjensi menata urutan kerja lapangan, sambil mengkaji pemasok cadangan TKDN tersertifikasi segera." },
      { id: "b", text: "Segera mengirim nota pemberitahuan tertulis keterlambatan empat minggu ke manajemen guna mengajukan penyesuaian tenggat proyek." },
      { id: "c", text: "Mengalihkan pembelian cepat pada komponen alternatif harga terjangkau di pasar bebas agar tenggat proyek tidak bergeser mundur." },
      { id: "d", text: "Mempertahankan jadwal awal selama dua minggu mendatang sembari berharap gangguan jalur pelayaran global kembali berangsur normal." },
      { id: "e", text: "Menghentikan sementara seluruh pengerjaan konstruksi di lapangan hingga kapal pemasok komponen utama dipastikan tiba di pelabuhan." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 1, d: 3, e: 2 },
    discussion:
      "Poin 5 (A): Mengelola disrupsi rantai pasok global secara tangkas melalui penataan ulang urutan kerja (re-sequencing), evaluasi pemasok alternatif TKDN tersertifikasi, dan pembaruan jadwal transparan bersama pemangku kepentingan. Poin 4 (B): Transparan dan cepat melapor ke manajemen, namun belum menyertakan rancangan mitigasi teknis urutan kerja. Poin 3 (D) & Poin 2 (E): Pasif membiarkan keterlambatan menghentikan progres proyek. Poin 1 (C): Membeli komponen tanpa sertifikasi mutu membahayakan keselamatan dan keandalan aset energi.",
  },
  {
    id: "bumn26_akhlak_77",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Mengubah Kritik Pelanggan Menjadi Perbaikan Produk)",
    question:
      "Ulasan aplikasi layanan BUMN Anda di toko aplikasi turun dari 4,5 menjadi 3,6 bintang dalam sebulan terakhir, mayoritas mengeluhkan proses verifikasi wajah yang sering gagal di ponsel kelas menengah. Tindakan paling adaptif adalah:",
    options: [
      { id: "a", text: "Mengajak seluruh pegawai cabang memberi ulasan bintang lima untuk membantu menyeimbangkan skor rata-rata aplikasi di toko digital." },
      { id: "b", text: "Menampung seluruh keluhan pengguna ke dalam laporan kuartalan, sambil mencatat bahwa kendala menyasar segmen kamera terbatas." },
      { id: "c", text: "Menambahkan panduan pencahayaan kamera, memperjelas petunjuk bantuan layar, lalu mempertahankan mesin verifikasi wajah yang ada." },
      { id: "d", text: "Menganalisis pola kegagalan verifikasi tiap perangkat serta menyederhanakan alur bersama tim pengembang hingga hasilnya terukur." },
      { id: "e", text: "Membalas ulasan pengguna dengan rekomendasi spesifikasi minimum ponsel serta menyarankan pemakaian kamera resolusi lebih tinggi." },
    ],
    correct: "d",
    scores: { a: 2, b: 3, c: 4, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Menggunakan suara pelanggan sebagai kompas iterasi produk berbasis data tipe perangkat bersama tim pengembang hingga akar kegagalan teknis terselesaikan dan terukur perbaikannya. Poin 4 (C): Memberikan panduan praktis bagi pengguna merupakan langkah cepat yang baik, namun belum menyelesaikan keterbatasan algoritma di ponsel kelas menengah. Poin 3 (B): Terlalu lamban merespons penurunan skor masif. Poin 2 (A) & Poin 1 (E): Memoles rating atau membebankan ganti perangkat ke pelanggan tidak berorientasi solusi.",
  },
  {
    id: "bumn26_akhlak_78",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Eksperimen Terukur / Pilot Program Skema Baru)",
    question:
      "Anda memiliki ide skema poin loyalitas baru untuk meningkatkan transaksi pelanggan UMKM, namun beberapa anggota tim khawatir biaya promosinya bisa membengkak jika langsung diterapkan secara nasional. Pendekatan paling adaptif adalah:",
    options: [
      { id: "a", text: "Menerapkan skema poin lebih awal secara informal di cabang lokal Anda memanfaatkan sisa alokasi operasional akhir bulan." },
      { id: "b", text: "Mengusulkan proyek percontohan 30 hari di dua cabang representatif berpagu terkendali serta berindikator ROI sebelum ekspansi." },
      { id: "c", text: "Menarik kembali usulan skema poin loyalitas secara santun, menjaga harmoni tim, lalu mendukung efisiensi anggaran berjalan." },
      { id: "d", text: "Tetap memperjuangkan peluncuran serentak nasional dan mendorong tim mengambil peluang kenaikan transaksi UMKM lebih cepat." },
      { id: "e", text: "Menyimpan rancangan skema loyalitas hingga tahun depan sambil mengamati hasil program serupa yang dijalankan pelaku industri lain." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 2, e: 4 },
    discussion:
      "Poin 5 (B): Menerapkan inovasi berbasis eksperimen terukur (pilot 30 hari, pagu anggaran terkendali, dan metrik ROI jelas) yang menjembatani kreativitas bisnis dengan manajemen risiko biaya. Poin 4 (E): Berhati-hati mengamati pasar, tetapi menunda hingga tahun depan berisiko kehilangan momentum keunggulan kompetitif. Poin 3 (C): Terlalu cepat menghentikan gagasan inovatif tanpa menguji opsi terkendali. Poin 2 (D) & Poin 1 (A): Mengambil risiko biaya nasional tanpa uji coba atau menjalankan program tanpa otorisasi anggaran.",
  },
  {
    id: "bumn26_akhlak_79",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Adopsi Praktik ESG & Efisiensi Energi Hijau)",
    question:
      "BUMN tempat Anda bekerja menetapkan peta jalan transisi menuju operasi rendah karbon (net-zero) dengan target pengurangan kertas dan konsumsi listrik kantor 20% tahun ini. Kontribusi proaktif paling adaptif dari Anda adalah:",
    options: [
      { id: "a", text: "Menerapkan disiplin mematikan lampu serta perangkat meja pribadi tiap pulang tanpa mengubah alur administrasi cetak unit." },
      { id: "b", text: "Tetap mencetak berkas rapat utama demi ketelitian koreksi, berkoordinasi santun, lalu mengurangi kertas pada arsip non-prioritas." },
      { id: "c", text: "Menginisiasi persetujuan dokumen tanpa kertas bertanda tangan digital untuk memantau penghematan bulanan pada agenda rapat unit." },
      { id: "d", text: "Memprioritaskan capaian target bisnis utama unit serta menyerahkan agenda pengurangan emisi kepada tim pelaporan keberlanjutan." },
      { id: "e", text: "Menunggu pedoman pemangkasan kuota kertas pusat, sambil menjalankan aturan pengawasan listrik gedung yang telah berlaku." },
    ],
    correct: "c",
    scores: { a: 4, b: 2, c: 5, d: 1, e: 3 },
    discussion:
      "Poin 5 (C): Proaktif menerjemahkan visi net-zero dan ESG korporasi menjadi inovasi alur kerja paperless, pemantauan penghematan terukur, dan budaya rapat digital di tingkat unit. Poin 4 (A): Menunjukkan keteladanan hemat energi secara pribadi, namun belum menciptakan perubahan sistemik yang menggerakkan target 20% unit. Poin 3 (E), Poin 2 (B), dan Poin 1 (D): Terlalu pasif atau belum menyelaraskan operasional harian dengan agenda keberlanjutan perusahaan.",
  },
  {
    id: "bumn26_akhlak_80",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Menyederhanakan Birokrasi Internal dengan Otomasi)",
    question:
      "Proses pengajuan izin pemeliharaan aset di unit Anda masih memerlukan 6 formulir fisik berulang yang menghabiskan 5 hari kerja hanya untuk verifikasi tanda tangan. Langkah proaktif Anda adalah:",
    options: [
      { id: "a", text: "Mematuhi seluruh alur enam formulir fisik tersebut secara konsisten karena prosedur tersebut merupakan standar pengendalian baku." },
      { id: "b", text: "Memangkas sementara dua tahap tanda tangan verifikasi di lapangan serta mempercepat proses pengerjaan pemeliharaan aset unit." },
      { id: "c", text: "Secara konsisten menyuarakan lamanya durasi lima hari, memaparkan keluhan evaluasi rapat, lalu meminta pimpinan mengambil solusi." },
      { id: "d", text: "Mengusulkan penambahan kurir internal khusus pengantar map persetujuan antar-lantai agar waktu tempuh verifikasi lebih singkat." },
      { id: "e", text: "Memetakan langkah tumpang tindih pada enam formulir fisik serta merancang formulir digital beralur paralel yang patuh audit." },
    ],
    correct: "e",
    scores: { a: 3, b: 1, c: 2, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Mengatasi inefisiensi birokrasi dari akarnya melalui pemetaan duplikasi dan simplifikasi menjadi satu formulir digital dengan persetujuan paralel yang tetap memenuhi jejak audit. Poin 4 (D): Berupaya mempercepat pergerakan berkas fisik, tetapi belum menyederhanakan akar duplikasi enam formulir. Poin 3 (A): Tertib aturan namun pasif mempertahankan ketidakefisienan. Poin 2 (C): Mengeluh tanpa usulan rancangan. Poin 1 (B): Melewati persetujuan secara sepihak melanggar pengendalian internal.",
  },
  {
    id: "bumn26_akhlak_81",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Penyesuaian Cepat pada Perubahan Regulasi Sektor)",
    question:
      "Kementerian dan regulator baru saja menerbitkan ketentuan tarif serta standar pelaporan baru yang berlaku efektif 30 hari lagi, sementara sistem laporan unit Anda masih menggunakan format lama. Langkah paling sigap adalah:",
    options: [
      { id: "a", text: "Mempelajari regulasi baru guna memetakan celah format, kemudian menyusun jadwal bersama TI untuk uji kirim laporan dini." },
      { id: "b", text: "Melanjutkan format laporan eksisting dengan perkiraan regulator umumnya memberikan masa relaksasi penyesuaian bagi industri." },
      { id: "c", text: "Menunggu surat pemberitahuan lanjutan atau klarifikasi tambahan regulator untuk memastikan tidak ada revisi aturan mendadak." },
      { id: "d", text: "Menyiapkan konversi laporan manual pada lembar kerja terpisah menjelang hari efektif sembari menunda pembaruan sistem utama." },
      { id: "e", text: "Menjadwalkan telaah rinci dokumen regulasi pada pekan terakhir menjelang tanggal efektif supaya fokus operasional harian terjaga." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Tangkas dan terencana merespons perubahan regulasi 30 hari sebelumnya lewat analisis gap format, koordinasi lintas fungsi TI dan keuangan, serta simulasi uji kirim sebelum tanggal efektif. Poin 4 (D): Tetap berupaya memenuhi kepatuhan batas waktu, namun proses manual di hari terakhir rentan salah hitung dan tidak berkelanjutan. Poin 3 (E), Poin 2 (B), dan Poin 1 (C): Terlalu lambat mengantisipasi kepatuhan regulasi sektor.",
  },
  {
    id: "bumn26_akhlak_82",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Mengadopsi AI & Analitik secara Bertanggung Jawab)",
    question:
      "Perusahaan mulai memperkenalkan asisten AI internal yang aman untuk mempercepat perangkuman ribuan laporan keluhan pelanggan. Sebagian rekan khawatir alat baru itu sulit dipelajari. Sikap paling adaptif Anda adalah:",
    options: [
      { id: "a", text: "Mengamati terlebih dahulu pengalaman pemakaian asisten AI dari rekan tim, mencatat evaluasi objektif, lalu memakainya semester depan." },
      { id: "b", text: "Langsung memasukkan hasil rangkuman otomatis asisten AI ke laporan manajemen, sambil mengejar kecepatan penyampaian harian." },
      { id: "c", text: "Mempelajari asisten AI resmi sesuai protokol keamanan data serta memverifikasi keluarannya secara kritis sebelum menyusun strategi." },
      { id: "d", text: "Tetap mengandalkan metode klasifikasi keluhan manual penuh karena kepekaan manusia membaca nuansa kalimat lebih terpercaya." },
      { id: "e", text: "Menguji perbandingan perangkuman memakai layanan AI publik gratis di luar jaringan kantor serta mengambil rangkuman paling kaya." },
    ],
    correct: "c",
    scores: { a: 4, b: 3, c: 5, d: 2, e: 1 },
    discussion:
      "Poin 5 (C): Mengadopsi teknologi AI secara cerdas, aman, dan bertanggung jawab dengan memakai platform internal resmi, melakukan verifikasi kritis atas keluaran AI, serta mengalihkan efisiensi waktu ke perancangan strategi layanan. Poin 4 (A): Terbuka pada inovasi tetapi menunggu enam bulan terlalu lamban memanfaatkan alat resmi. Poin 3 (B): Memakai hasil AI tanpa verifikasi berisiko membawa kekeliruan data ke laporan manajemen. Poin 2 (D): Resisten terhadap peningkatan produktivitas. Poin 1 (E): Memasukkan data keluhan pelanggan ke AI publik melanggar keamanan informasi dan UU PDP.",
  },
  {
    id: "bumn26_akhlak_83",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Menyesuaikan Komunikasi dengan Segmen Pelanggan Baru)",
    question:
      "Data demografi menunjukkan 45% nasabah baru produk investasi BUMN Anda kini berasal dari segmen pekerja muda yang lebih menyukai konten visual singkat dan bahasa lugas daripada brosur cetak penuh istilah teknis. Respons paling adaptif adalah:",
    options: [
      { id: "a", text: "Mempertahankan format brosur cetak formal lengkap, menjaga kewibawaan resmi institusi, lalu tetap menyebarkannya di setiap cabang." },
      { id: "b", text: "Mengusulkan adaptasi materi edukasi ke infografis interaktif dan video singkat lugas yang tetap patuh regulasi keterbukaan risiko." },
      { id: "c", text: "Menyusun kampanye media sosial bergaya santai dan menonjolkan potensi imbal hasil menarik tanpa mencantumkan rincian teknis risiko." },
      { id: "d", text: "Memfokuskan pengembangan materi pemasaran pada segmen mapan mengingat nilai dana kelolaan pekerja muda masih relatif kecil." },
      { id: "e", text: "Mengunggah langsung salinan PDF brosur cetak resmi perusahaan ke media sosial supaya mudah diunduh segmen nasabah pekerja muda." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 2, d: 1, e: 4 },
    discussion:
      "Poin 5 (B): Cepat membaca perubahan demografi 45% nasabah baru dengan berinovasi dalam format visual singkat yang lugas sekaligus tetap patuh regulasi dan transparan soal risiko investasi. Poin 4 (E): Sudah bergerak ke kanal digital, namun format PDF brosur cetak panjang belum disesuaikan dengan pola konsumsi segmen muda. Poin 3 (A): Terlalu kaku mempertahankan format lama. Poin 2 (C): Menyederhanakan gaya bahasa dengan menghilangkan keterangan risiko melanggar perlindungan konsumen. Poin 1 (D): Meremehkan segmen pertumbuhan utama masa depan.",
  },
  {
    id: "bumn26_akhlak_84",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Fleksibilitas Mengelola Proyek Lintas Zona Waktu)",
    question:
      "Anda masuk tim sinergi proyek yang anggotanya tersebar di WIB, WITA, dan WIT serta satu mitra teknologi di luar negeri. Rapat sinkron sering terhambat perbedaan jam kerja. Solusi adaptif terbaik adalah:",
    options: [
      { id: "a", text: "Mengurangi frekuensi koordinasi gabungan lintas wilayah serta memberi otonomi tiap zona menuntaskan porsi kerja terpisah." },
      { id: "b", text: "Menggilir jadwal rapat pembaruan status harian secara bergantian antar-zona waktu serta menjaga pemerataan beban jam kerja." },
      { id: "c", text: "Menjadwalkan rapat penyelarasan rutin dua jam setiap malam hari kerja, sambil meminta perwakilan seluruh zona waktu hadir penuh." },
      { id: "d", text: "Menerapkan pembaruan asinkron lewat papan progres digital untuk agenda rutin dengan rapat sinkron singkat di jam irisan adil." },
      { id: "e", text: "Menetapkan seluruh jadwal rapat sinkron mengikuti jam kantor pusat WIB, menjaga koordinasi resmi, lalu menyatukan satu acuan." },
    ],
    correct: "d",
    scores: { a: 1, b: 4, c: 3, d: 5, e: 2 },
    discussion:
      "Poin 5 (D): Beradaptasi pada pola kerja kolaboratif lintas zona waktu melalui pembaruan asinkron berbasis papan progres digital untuk hal rutin dan pembatasan rapat sinkron singkat di jam irisan yang adil. Poin 4 (B): Sudah adil menggilir jam rapat antar-wilayah, namun belum memangkas ketergantungan pada rapat sinkron untuk sekadar baca status. Poin 3 (C): Rapat malam dua jam setiap hari memicu kelelahan. Poin 2 (E) & Poin 1 (A): Tidak adil bagi wilayah lain atau memutus koordinasi proyek.",
  },
  {
    id: "bumn26_akhlak_85",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Terbuka Menerima Metode Kerja Baru dari Rekan Junior)",
    question:
      "Seorang staf baru yang lebih junior mengusulkan cara pengelompokan data persediaan yang terbukti memangkas waktu audit gudang hingga 40% dibanding metode yang Anda susun tiga tahun lalu. Sikap paling adaptif Anda adalah:",
    options: [
      { id: "a", text: "Mempertahankan metode pengelompokan yang Anda susun tiga tahun lalu serta menjaga kestabilan format yang teruji di beberapa audit." },
      { id: "b", text: "Mengintegrasikan gagasan efisiensi tersebut ke pembaruan sistem Anda, merapikan dokumentasi resmi, lalu menyajikan hasilnya ke pimpinan." },
      { id: "c", text: "Menyampaikan apresiasi lisan atas usulan efisiensi tersebut untuk dicatat sebagai bahan pertimbangan tinjauan pedoman tahun depan." },
      { id: "d", text: "Mengizinkan staf junior memakai metode barunya di area tugasnya sendiri sementara anggota tim lain tetap memakai cara baku." },
      { id: "e", text: "Mengapresiasi terbuka inisiatif junior sambil menguji keandalan metode barunya bersama tim untuk diadopsi dengan kredit penuh." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 4, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Terbuka pada inovasi tanpa ego senioritas dengan mengapresiasi secara terbuka, memvalidasi keandalan metode baru bersama tim, mengadopsinya sebagai standar unit, dan memberi kredit penuh kepada pencetusnya. Poin 4 (C): Terbuka secara sikap, tetapi menunda penerapan efisiensi 40% hingga tahun depan terlalu lamban. Poin 3 (D): Menerapkan secara terpisah menghilangkan manfaat standardisasi bagi seluruh unit. Poin 2 (A): Kaku mempertahankan metode lama. Poin 1 (B): Mengambil kredit ide rekan junior melanggar integritas dan mematikan budaya inovasi.",
  },
  {
    id: "bumn26_akhlak_86",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Ketangkasan Mengubah Format Layanan Saat Gangguan Cuaca)",
    question:
      "Hujan ekstrem dan genangan menutup akses jalan utama menuju gerai layanan fisik BUMN Anda pada hari jatuh tempo pembayaran banyak pelanggan. Langkah tanggap paling adaptif adalah:",
    options: [
      { id: "a", text: "Mengaktifkan layanan jarak jauh via call center maupun aplikasi, sambil mengumumkan opsi relaksasi sah bagi pelanggan." },
      { id: "b", text: "Memasang pengumuman penutupan sementara pada pintu kaca depan gerai agar pengunjung di lokasi mengetahui situasi operasional." },
      { id: "c", text: "Menginformasikan pengalihan sementara pembayaran langsung ke gerai cabang kota tetangga yang akses jalannya tidak terdampak banjir." },
      { id: "d", text: "Menutup operasional loket fisik demi keselamatan pegawai lalu membuka kembali layanan pembayaran setelah genangan surut esok hari." },
      { id: "e", text: "Meminta personel gerai tetap berupaya menembus genangan menuju kantor demi menepati komitmen loket pada hari jatuh tempo." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 4, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menggabungkan keselamatan pegawai dan aset dengan keberlangsungan bisnis (business continuity) secara tangkas melalui aktivasi kanal jarak jauh, pengumuman opsi relaksasi yang disetujui manajemen, serta pengamanan perangkat gerai. Poin 4 (C): Memberi solusi alternatif fisik yang proaktif, namun belum memaksimalkan layanan daring yang jauh lebih aman dan praktis di hari jatuh tempo. Poin 3 (B) & Poin 2 (D): Kurang proaktif menyediakan saluran transaksi pengganti bagi pelanggan. Poin 1 (E): Membahayakan keselamatan jiwa pegawai di tengah cuaca ekstrem.",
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
      { id: "a", text: "Mengajukan pemanfaatan layanan pembayaran mitra BUMN tanpa biaya awal, sambil mengandalkan semangat kekeluargaan tanpa kontrak." },
      { id: "b", text: "Menjalin kerja sama promosi terbatas dengan kedua BUMN mitra, menyusun agenda seremonial resmi, lalu fokus pada peluncuran perdana." },
      { id: "c", text: "Menunda integrasi sistem pembayaran hingga seluruh bangunan fisik pusat distribusi selesai dibangun serta beroperasi stabil nanti." },
      { id: "d", text: "Menginisiasi kerja sama lintas BUMN lewat SLA serta skema bagi nilai jelas agar keahlian tiap entitas holding saling menguatkan." },
      { id: "e", text: "Mengembangkan platform pembayaran internal dari awal supaya seluruh catatan transaksi tercatat penuh pada pembukuan unit sendiri." },
    ],
    correct: "d",
    scores: { a: 3, b: 4, c: 1, d: 5, e: 2 },
    discussion:
      "Poin 5 (D): Mengoptimalkan sumber daya ekosistem BUMN secara profesional melalui perjanjian tingkat layanan (SLA) dan skema bagi nilai transparan sehingga keahlian tiap entitas saling menguatkan demi kepuasan pelanggan. Poin 4 (B): Sudah membuka ruang kerja sama, namun lingkup seremonial jangka pendek belum menciptakan sinergi berkelanjutan. Poin 3 (A): Kerja sama tanpa perjanjian formal berisiko secara tata kelola bisnis. Poin 2 (E) & Poin 1 (C): Mentalitas silo yang memboroskan investasi atau melewatkan momentum pasar.",
  },
  {
    id: "bumn26_akhlak_88",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Koordinasi Tim Bisnis, TI & Hukum Saat Rilis Produk)",
    question:
      "Sebagai manajer produk di BUMN, Anda sering mendapati proyek peluncuran fitur baru terhambat di minggu terakhir karena tim hukum dan manajemen risiko baru dilibatkan setelah pengembangan selesai. Perbaikan paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Memajukan pengiriman berkas spesifikasi final dari dua hari menjadi lima hari sebelum rilis supaya tim hukum lebih leluasa mengkaji." },
      { id: "b", text: "Mengusulkan penyederhanaan peninjauan divisi hukum pada fitur berskala kecil agar kecepatan peluncuran produk ke pasar meningkat." },
      { id: "c", text: "Mengirimkan spesifikasi final ke tim hukum dua hari sebelum rilis dan memberi label prioritas tinggi agar peninjauan cepat rampung." },
      { id: "d", text: "Melatih tim produk mengkaji sendiri ketentuan hukum dasar, menyusun daftar cek SOP, lalu memangkas antrean konsultasi legal." },
      { id: "e", text: "Melibatkan perwakilan TI bersama tim hukum dan manajemen risiko sejak tahap desain awal agar ketentuan regulasi menyatu di produk." },
    ],
    correct: "e",
    scores: { a: 4, b: 1, c: 2, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Menerapkan kolaborasi lintas fungsi sejak awal (kick-off) dengan melibatkan TI, hukum, dan manajemen risiko sehingga syarat regulasi langsung menyatu dalam desain tanpa rework. Poin 4 (A): Memberi jeda waktu peninjauan lebih panjang di akhir proses, tetapi belum menyertakan perspektif mereka sejak tahap perancangan. Poin 3 (D): Mengkaji sendiri berisiko terlewatnya tafsir hukum presisi. Poin 2 (C) & Poin 1 (B): Memicu bottleneck mendadak atau melemahkan fungsi pengendalian risiko.",
  },
  {
    id: "bumn26_akhlak_89",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Kemitraan Komunitas & Pemda pada Proyek Infrastruktur)",
    question:
      "Pembangunan gardu infrastruktur BUMN di sebuah kecamatan sempat menimbulkan kekhawatiran warga sekitar mengenai dampak kebisingan konstruksi dan akses jalan desa. Langkah paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Menyerahkan pengelolaan komunikasi lapangan bersama warga ke kontraktor, menjaga koordinasi profesional, lalu fokus pada tenggat." },
      { id: "b", text: "Menggandeng pemerintah daerah bersama tokoh warga menyepakati jadwal kerja ramah lingkungan berikut perbaikan akses jalan desa." },
      { id: "c", text: "Menyebarkan selebaran resmi jadwal pelaksanaan konstruksi ke rumah warga sekitar, sambil mencantumkan nomor pengaduan proyek." },
      { id: "d", text: "Melanjutkan tahapan pekerjaan konstruksi sesuai jadwal kontrak serta merujuk seluruh dokumen izin prinsip pusat yang telah sah." },
      { id: "e", text: "Menggelar pertemuan singkat bersama kepala desa guna menjelaskan tujuan gardu serta mencatat masukan lisan tanpa nota kesepakatan." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 3, d: 1, e: 4 },
    discussion:
      "Poin 5 (B): Membangun kolaborasi inklusif bersama pemda dan warga melalui sosialisasi terbuka, kesepakatan jadwal ramah lingkungan, serta komitmen perbaikan akses desa. Poin 4 (E): Membuka komunikasi awal dengan kepala desa baik, tetapi belum menyepakati rencana mitigasi tertulis bersama perwakilan warga. Poin 3 (C): Komunikasi satu arah tidak menampung aspirasi warga. Poin 2 (A) & Poin 1 (D): Lepas tangan atau memaksakan konstruksi memicu gesekan sosial yang menghambat proyek strategis.",
  },
  {
    id: "bumn26_akhlak_90",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Berbagi Kapasitas Fasilitas Antar-Anak Usaha)",
    question:
      "Gudang pendingin milik anak usaha BUMN Anda hanya terpakai 60% kapasitasnya pada kuartal ini, sementara anak usaha lain dalam satu grup sedang kesulitan mencari ruang penyimpanan tambahan menjelang musim panen. Sikap paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Menawarkan sisa kapasitas 40% dengan diskon khusus kepada mitra eksternal baru serta memperluas porsi pendapatan pihak ketiga." },
      { id: "b", text: "Mempertahankan keterisian 60% kuartal ini secara terukur, menekan beban listrik pendingin, lalu menjaga efisiensi perawatan mesin." },
      { id: "c", text: "Menawarkan pemanfaatan sisa kapasitas 40% gudang pendingin ke anak usaha terkait dengan skema bagi biaya wajar serta patuh afiliasi." },
      { id: "d", text: "Menyiapkan draf kesepakatan internal sambil menunggu pengajuan surat permohonan resmi dari anak usaha yang membutuhkan ruang." },
      { id: "e", text: "Menawarkan kapasitas kosong tersebut kepada sesama anak usaha bertarif premium di atas harga pasar demi menambah margin unit." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Proaktif mengoptimalkan aset grup melalui pemanfaatan bersama sisa kapasitas 40% dengan skema bagi biaya (cost-sharing) wajar sesuai prinsip transaksi afiliasi (arm's length) sehingga efisiensi holding meningkat. Poin 4 (D): Terbuka mendukung sinergi grup, namun masih menunggu permohonan formal ketimbang berinisiatif menawarkan lebih awal. Poin 3 (E): Tarif di atas pasar menyulitkan sinergi sehat antar-entitas. Poin 2 (B) & Poin 1 (A): Ego sektoral yang membiarkan kapasitas menganggur atau menomorduakan kebutuhan kritis grup.",
  },
  {
    id: "bumn26_akhlak_91",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Integrasi Data Pelanggan Lintas Kanal Layanan)",
    question:
      "Pelanggan BUMN sering kesal karena setelah menyampaikan keluhan lewat call center, mereka harus menceritakan ulang kronologi dari awal ketika datang ke kantor cabang karena kedua kanal belum saling berbagi riwayat tiket. Usulan paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Membentuk grup pesan instan lintas cabang dengan petugas call center agar tim bisa saling menanyakan riwayat kasus pelanggan." },
      { id: "b", text: "Menginisiasi integrasi tiket CRM lintas call center bersama cabang, kemudian menyelaraskan riwayat keluhan secara real-time." },
      { id: "c", text: "Mengimbau pelanggan menyimpan tangkapan layar nomor laporan call center sebelum berkunjung ke loket cabang terdekat." },
      { id: "d", text: "Mengarahkan pelanggan sejak awal menuntaskan penanganan keluhan melalui satu kanal terpilih supaya catatan riwayat tetap menyatu." },
      { id: "e", text: "Mengajukan nota supaya tim call center mengirimkan rekap surel harian daftar keluhan pelanggan ke cabang pada tiap sore." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 2, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Memecah sekat antar-unit melalui proyek kolaboratif integrasi sistem tiket CRM lintas call center, cabang, dan TI sehingga tercipta layanan satu pintu secara real-time. Poin 4 (A): Berinisiatif menjembatani koordinasi antar-petugas, namun grup pesan manual sulit diskalakan dan rentan risiko privasi data. Poin 3 (D): Membatasi kanal membatasi kemudahan akses pelanggan. Poin 2 (C) & Poin 1 (E): Membebankan masalah silo internal kepada pelanggan atau sekadar meminta rekap manual.",
  },
  {
    id: "bumn26_akhlak_92",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Ko-Kreasi Solusi Bersama Klien Korporasi B2B)",
    question:
      "Sebuah klien korporasi strategis menghadapi penurunan efisiensi rantai pasok dan meminta solusi khusus dari BUMN Anda. Paket layanan standar yang ada saat ini hanya menjawab 70% kebutuhan mereka. Pendekatan paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Langsung menyanggupi seluruh permintaan khusus klien saat rapat demi kontrak sebelum menyesuaikan kesiapan kapasitas tim kemudian." },
      { id: "b", text: "Mengirim daftar modul layanan tambahan lewat surel resmi, melampirkan tarif baku, lalu meminta tim klien memilih kombinasi fitur." },
      { id: "c", text: "Mengarahkan klien memilih paket layanan standar tersedia, sambil memastikan kestabilan operasi dan pengelolaan internal terjaga." },
      { id: "d", text: "Menyampaikan penolakan halus atas permintaan khusus serta menjelaskan rancangannya jauh di luar katalog layanan baku perusahaan." },
      { id: "e", text: "Menggelar lokakarya perancangan bersama tim operasional klien serta ahli internal guna melahirkan solusi terpadu yang layak bisnis." },
    ],
    correct: "e",
    scores: { a: 2, b: 4, c: 3, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Membangun kemitraan strategis jangka panjang melalui ko-kreasi (co-creation) bersama tim operasional klien dan ahli teknis internal untuk melahirkan solusi tepat guna sekaligus layak secara komersial. Poin 4 (B): Memberikan pilihan modul tambahan yang fleksibel, namun kurang kolaboratif menggali akar kebutuhan bersama klien. Poin 3 (C): Terlalu kaku pada paket standar. Poin 2 (A): Overpromise tanpa koordinasi kesiapan internal berisiko gagal eksekusi. Poin 1 (D): Menutup peluang kemitraan strategis B2B.",
  },
  {
    id: "bumn26_akhlak_93",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Kemitraan Riset dengan Perguruan Tinggi Lokal)",
    question:
      "Unit R&D BUMN Anda perlu mengembangkan teknologi pengolahan limbah ramah lingkungan dengan anggaran riset terbatas, sementara dua universitas negeri terdekat memiliki laboratorium dan peneliti di bidang tersebut. Langkah paling tepat adalah:",
    options: [
      { id: "a", text: "Menginisiasi riset bersama kedua universitas mencakup pemakaian lab beserta pendanaan terukur serta tata kelola HKI untuk uji lapangan." },
      { id: "b", text: "Menggali data penelitian tugas akhir mahasiswa secara informal melalui kontak pribadi tanpa membuat perjanjian HKI tertulis." },
      { id: "c", text: "Mengundang dosen pakar dari kedua universitas mengisi satu sesi seminar wawasan bagi tim R&D dalam memetakan ide riset awal." },
      { id: "d", text: "Menangguhkan riset pengolahan limbah beberapa tahun dan menunggu sampai anggaran pembelian peralatan laboratorium internal cukup." },
      { id: "e", text: "Menyerahkan kontrak pengembangan teknologi limbah ke konsultan luar, menjaga kendali jadwal resmi, lalu mengevaluasi hasil akhir." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 4, d: 2, e: 3 },
    discussion:
      "Poin 5 (A): Menerapkan kolaborasi triple-helix antara industri BUMN dan perguruan tinggi secara profesional melalui riset bersama yang membagi sumber daya lab, pendanaan terukur, tata kelola HKI jelas, dan uji coba lapangan. Poin 4 (C): Membuka jejaring akademik awal yang positif, namun belum menghasilkan program riset bersama yang konkret. Poin 3 (E): Menyerahkan penuh ke luar menghilangkan transfer teknologi ke insinyur internal. Poin 2 (D) & Poin 1 (B): Pasif menunda inovasi atau melanggar etika kekayaan intelektual.",
  },
  {
    id: "bumn26_akhlak_94",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Menyelaraskan Target Penjualan & Kapasitas Operasional)",
    question:
      "Tim penjualan cabang merencanakan promo besar-besaran akhir bulan yang diperkirakan menggandakan volume pengiriman. Sebagai koordinator penjualan, langkah paling kolaboratif sebelum promo diumumkan adalah:",
    options: [
      { id: "a", text: "Menurunkan skala target promosi menjadi konservatif, sambil membatasi kuota penjualan supaya unit berjalan tanpa rapat lintas." },
      { id: "b", text: "Menyampaikan pemberitahuan resmi mengenai lonjakan target promo, melampirkan jadwal operasional, lalu mengirimkannya pada pagi promo." },
      { id: "c", text: "Segera merilis promo akhir bulan ke publik agar momentum pasar cepat tertangkap lalu meminta tim operasional menyesuaikan di lapangan." },
      { id: "d", text: "Duduk bersama tim operasi berikut gudang jauh hari guna menyelaraskan proyeksi volume armada menghadapi lonjakan promo akhir bulan." },
      { id: "e", text: "Mengirim salinan desain materi promo beserta tanggal pelaksanaan lewat surel ke kepala gudang agar jadwal lonjakan diketahui." },
    ],
    correct: "d",
    scores: { a: 3, b: 2, c: 1, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menyelaraskan seluruh rantai nilai internal (penjualan, operasional, dan gudang) jauh hari sebelumnya agar proyeksi volume dan kapasitas armada menjamin janji promo 100% terpenuhi. Poin 4 (E): Memberi informasi awal melalui surel sudah membantu, tetapi komunikasi satu arah belum memverifikasi kecukupan kapasitas armada dan gudang. Poin 3 (A): Mengorbankan peluang bisnis demi menghindari koordinasi. Poin 2 (B) & Poin 1 (C): Gagal berkolaborasi antar-fungsi sehingga merisikokan kegagalan pengiriman.",
  },
  {
    id: "bumn26_akhlak_95",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Sinergi Penanganan Tanggap Darurat Bencana Alam)",
    question:
      "Gempa bumi melanda salah satu kabupaten wilayah operasi BUMN Anda. Beberapa BUMN lain, BPBD, dan relawan lokal juga mulai mengirim bantuan logistik yang rawan tumpang tindih di satu posko sementara desa terpencil belum tersentuh. Langkah paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Menyalurkan paket bantuan mandiri di sepanjang jalan utama, mendokumentasikan kegiatan resmi, lalu menonjolkan atribut perusahaan." },
      { id: "b", text: "Menyerahkan seluruh logistik bantuan langsung ke satu posko induk terdekat supaya distribusi tuntas cepat dengan jalur ringkas." },
      { id: "c", text: "Bergabung pada posko Satgas BUMN bersama BPBD untuk menyinkronkan data kebutuhan riil serta membagi zona hingga desa terpencil." },
      { id: "d", text: "Mengoordinasikan rute pengiriman bantuan antar-unit internal perusahaan tanpa menyinkronkan peta posko terpadu bersama BPBD." },
      { id: "e", text: "Menahan pengiriman bantuan hingga lembaga lain menyelesaikan gelombang pertama agar pasokan logistik tidak menumpuk di hari sama." },
    ],
    correct: "c",
    scores: { a: 1, b: 3, c: 5, d: 4, e: 2 },
    discussion:
      "Poin 5 (C): Menggerakkan kolaborasi tanggap darurat terpadu melalui Satgas BUMN dan BPBD daerah untuk menyinkronkan data kebutuhan riil serta membagi zona distribusi secara merata hingga desa terpencil tanpa tumpang tindih. Poin 4 (D): Terkoordinasi rapi di internal perusahaan, namun masih berisiko duplikasi dengan lembaga lain di lapangan. Poin 3 (B) & Poin 2 (E): Kurang efektif menjangkau titik paling membutuhkan secara cepat. Poin 1 (A): Mengutamakan pencitraan di tepi jalan utama bertentangan dengan misi kemanusiaan BUMN.",
  },
  {
    id: "bumn26_akhlak_96",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Dialog Konstruktif Bersama Serikat Pekerja)",
    question:
      "Manajemen berencana menerapkan sistem pemantauan produktivitas berbasis aplikasi lapangan, namun perwakilan serikat pekerja khawatir kebijakan itu memicu beban berlebih tanpa kejelasan aturan lembur. Sebagai perwakilan tim implementasi, langkah terbaik adalah:",
    options: [
      { id: "a", text: "Memberlakukan kewajiban pemasangan aplikasi pemantauan lapangan mulai besok pagi agar target digitalisasi unit tidak tertunda." },
      { id: "b", text: "Menunda tanpa batas waktu seluruh rencana digitalisasi pemantauan lapangan demi menghindari gesekan hubungan industrial." },
      { id: "c", text: "Melanjutkan implementasi aplikasi sesuai mandat manajemen karena penentuan alat kerja lapangan merupakan wewenang operasional." },
      { id: "d", text: "Menerbitkan selebaran resmi beserta lembar tanya jawab batas jam kerja lembur tepat pada pekan pertama aplikasi mulai berjalan." },
      { id: "e", text: "Mengundang serikat pekerja berdialog sejak tahap desain, sambil menyerap masukan batas jam kerja lembur secara transparan." },
    ],
    correct: "e",
    scores: { a: 1, b: 3, c: 2, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Membangun hubungan industrial yang harmonis dan kolaboratif dengan melibatkan serikat pekerja sejak tahap perancangan sehingga transparansi tujuan, perlindungan jam kerja, dan pedoman bersama disepakati adil. Poin 4 (D): Menyediakan sosialisasi informasi tertulis baik, tetapi terlambat membuka ruang dialog sebelum aplikasi berjalan. Poin 3 (B): Membatalkan digitalisasi tanpa mencari titik temu menghambat kemajuan operasional. Poin 2 (C) & Poin 1 (A): Pendekatan sepihak memicu resistensi luas di lapangan.",
  },
  {
    id: "bumn26_akhlak_97",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Serah Terima Operasi Shift 24/7 Tanpa Celah)",
    question:
      "Di pusat kendali operasional 24/7 BUMN, sering muncul gangguan lanjutan pada awal shift berikutnya karena catatan kendala ringan dari shift sebelumnya hanya disampaikan sekilas secara lisan. Perbaikan paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Mengusulkan agar pengawas pusat kendali menampung seluruh laporan lisan setiap shift untuk diteruskan kepada regu pengganti." },
      { id: "b", text: "Mengingatkan operator regu berikutnya agar lebih sigap menanyakan riwayat gangguan ringan serta status mesin saat berganti shift." },
      { id: "c", text: "Membangun catatan log serah terima digital rinci khusus bagi regu Anda, merapikan prosedur internal, lalu mengarsipkannya rutin." },
      { id: "d", text: "Menyusun daftar cek serah terima digital bersama seluruh regu serta menerapkan briefing lintas shift 10 menit tiap pergantian jaga." },
      { id: "e", text: "Menuliskan catatan singkat kejadian penting pada papan tulis ruang kendali, sambil membiarkan regu pengganti membacanya sendiri." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 4, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Memperkuat kolaborasi antar-regu shift 24/7 melalui penyusunan daftar cek serah terima digital bersama dan briefing lintas shift 10 menit agar status kendala, mitigasi, dan prioritas berpindah tanpa celah. Poin 4 (C): Inisiatif pribadi yang teliti, namun belum menjadi standar kolaboratif bagi seluruh regu. Poin 3 (E): Catatan papan tulis tidak menjamin pembacaan dan konfirmasi pemahaman. Poin 2 (A): Memusatkan semua informasi di satu pengawas memicu bottleneck. Poin 1 (B): Menyalahkan regu berikutnya tidak menyelesaikan akar masalah serah terima.",
  },
  {
    id: "bumn26_akhlak_98",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Apresiasi Terbuka bagi Unit Pendukung Proyek)",
    question:
      "Proyek digitalisasi cabang yang Anda pimpin meraih penghargaan inovasi terbaik perusahaan. Keberhasilan tersebut banyak ditopang kerja senyap tim keuangan, pengadaan, dan infrastruktur TI. Saat diminta menyampaikan sambutan penerimaan penghargaan, sikap paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Menyampaikan terima kasih umum kepada seluruh keluarga besar perusahaan, menjaga durasi acara resmi, lalu menutup sambutan rapi." },
      { id: "b", text: "Mengakui secara terbuka peran tim keuangan bersama pengadaan maupun TI dalam sambutan sambil mengajak wakil mereka naik panggung." },
      { id: "c", text: "Memfokuskan sambutan pada kepemimpinan tim inti proyek berikut capaian metrik digitalisasi cabang sesuai tema acara penghargaan." },
      { id: "d", text: "Meminta panitia mencantumkan daftar nama unit pendukung proyek pada bagian catatan kaki dan lampiran buku profil pemenang." },
      { id: "e", text: "Menyampaikan sambutan ringkas tim inti lalu mengirim pesan terima kasih personal kepada beberapa kontak unit pendukung proyek." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 1, d: 2, e: 4 },
    discussion:
      "Poin 5 (B): Menumbuhkan budaya kolaborasi yang tulus dan berkelanjutan dengan mengakui secara terbuka peran vital tim keuangan, pengadaan, dan TI serta mengajak perwakilan lintas unit berbagi panggung apresiasi. Poin 4 (E): Berterima kasih secara personal menunjukkan niat baik, tetapi pengakuan terbuka di forum penghargaan jauh lebih memperkuat semangat sinergi lintas unit. Poin 3 (A), Poin 2 (D), dan Poin 1 (C): Kurang memberi pengakuan proporsional atas kontribusi kolektif.",
  },
  {
    id: "bumn26_akhlak_99",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Penyelarasan Standar Pasca-Integrasi Anak Usaha)",
    question:
      "Dua anak usaha BUMN baru saja digabungkan (merger) untuk memperkuat layanan nasional. Namun masing-masing pihak masih mempertahankan format laporan dan sebutan prosedur lama sehingga komunikasi proyek sering salah paham. Peran terbaik Anda dalam tim integrasi adalah:",
    options: [
      { id: "a", text: "Memfasilitasi lokakarya penyelarasan wakil kedua entitas untuk memadukan praktik terbaik menjadi satu kamus istilah kerja bersama." },
      { id: "b", text: "Merancang satu format standar kerja baru secara mandiri yang netral lalu langsung mengajukan pengesahan formalnya ke manajemen." },
      { id: "c", text: "Menyusun dua versi dokumen laporan berbeda setiap pekan sesuai istilah lama masing-masing pihak, sambil menunggu integrasi penuh." },
      { id: "d", text: "Mengusulkan penerapan penuh format laporan entitas asal Anda serta menjadikannya acuan tunggal karena skala asetnya lebih besar." },
      { id: "e", text: "Memberi kelonggaran masa transisi bagi kedua entitas, menjaga iklim harmonis, lalu membiarkan istilah prosedur menyatu alamiah." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 1, e: 2 },
    discussion:
      "Poin 5 (A): Mendorong integrasi pasca-merger secara adil dan kolaboratif melalui lokakarya bersama perwakilan kedua entitas untuk menyatukan praktik terbaik menjadi kamus istilah dan standar kerja terpadu. Poin 4 (B): Berniat baik menciptakan format netral, tetapi penyusunan sepihak tanpa partisipasi kedua entitas menurunkan rasa kepemilikan. Poin 3 (C): Duplikasi dua versi laporan tiap pekan tidak efisien. Poin 2 (E) & Poin 1 (D): Memperpanjang faksi lama atau memaksakan dominasi satu pihak.",
  },
  {
    id: "bumn26_akhlak_100",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Kemitraan Pemasok untuk Standar K3 & Ramah Lingkungan)",
    question:
      "Beberapa kontraktor pemasok lokal mitra BUMN Anda masih kesulitan memenuhi standar baru keselamatan kerja (K3) dan pengelolaan limbah ramah lingkungan yang menjadi syarat keberlanjutan perusahaan. Sikap paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Mengirimkan daftar tautan referensi standar K3 agar pemasok lokal belajar mandiri sebelum mengikuti peninjauan ulang tahun depan." },
      { id: "b", text: "Mengalihkan kontrak pengadaan bertahap ke pemasok besar luar negeri, menjaga evaluasi SLA, lalu memastikan sertifikasi K3 terpenuhi." },
      { id: "c", text: "Menggandeng tim HSE internal bersama asosiasi industri membina teknis K3 serta limbah bertahap berindikator jelas bagi pemasok." },
      { id: "d", text: "Menerbitkan surat peringatan kepatuhan berkala sesuai klausul kontrak hingga pemasok menyelesaikan pembenahan standar K3 sendiri." },
      { id: "e", text: "Memberi kelonggaran sementara standar K3 serta pengelolaan limbah bagi pemasok lokal dengan harga penawaran paling kompetitif." },
    ],
    correct: "c",
    scores: { a: 4, b: 2, c: 5, d: 3, e: 1 },
    discussion:
      "Poin 5 (C): Mendorong kolaborasi naik kelas bersama pemasok lokal melalui pembinaan teknis K3 dan pengelolaan limbah bareng tim HSE serta asosiasi industri, sembari menjaga target kepatuhan jelas tanpa menurunkan standar keberlanjutan. Poin 4 (A): Memberi kesempatan belajar dan tenggat evaluasi, namun tanpa pendampingan teknis nyata mitra lokal tetap kesulitan memenuhi standar baru. Poin 3 (D): Pendekatan administratif semata kurang membangun kapabilitas. Poin 2 (B) & Poin 1 (E): Memutus ekosistem lokal atau mengorbankan keselamatan K3 dan lingkungan.",
  },
];
