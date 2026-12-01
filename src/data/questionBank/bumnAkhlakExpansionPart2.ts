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
      { id: "a", text: "Menanggapi rincian harga penawaran secara ringkas agar penyelarasan tim selesai cepat sebelum jam istirahat habis." },
      { id: "b", text: "Membiarkan rekan menyelesaikan paparannya sembari mencatat poin penting di ponsel sebagai bahan rapat siang nanti." },
      { id: "c", text: "Mengingatkan rekan halus agar menghentikan bahasan rahasia di publik dan menjadwalkannya di ruang rapat kantor." },
      { id: "d", text: "Mengecilkan volume suara setiap kali Anda memberi tanggapan guna menjaga etika meja, tanpa menyela rekan tersebut." },
      { id: "e", text: "Meminta izin keluar sebentar dari meja beralasan menerima telepon penting agar Anda tidak terlibat obrolan sensitif." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menjaga kerahasiaan strategi dan daya saing perusahaan secara proaktif namun tetap santun dengan memindahkan pembahasan tender ke ruang rapat yang aman. Poin 4 (D): Berusaha berhati-hati pada perilaku sendiri, namun potensi kebocoran informasi dari suara rekan tetap berlangsung. Poin 3 (E): Menjauhkan diri secara personal tetapi tidak melindungi rahasia perusahaan di meja tersebut. Poin 2 (B) & Poin 1 (A): Memperpanjang paparan informasi tender strategis di tengah pengunjung eksternal.",
  },
  {
    id: "bumn26_akhlak_59",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Pengabdian pada Proyek Strategis Wilayah 3T)",
    question:
      "Perusahaan BUMN infrastruktur tempat Anda bekerja menugaskan Anda selama enam bulan untuk mempercepat pembangunan jaringan layanan di wilayah terdepan, terluar, dan tertinggal (3T) yang fasilitas hiburannya terbatas. Sikap paling mencerminkan nilai Loyal adalah:",
    options: [
      { id: "a", text: "Mengajukan penundaan penugasan berbasis surat keluhan kesehatan ringan agar dapat tetap bertugas di kantor pusat." },
      { id: "b", text: "Menyampaikan keberatan resmi ke bagian SDM dengan alasan rencana karier pribadi Anda lebih optimal di kantor pusat." },
      { id: "c", text: "Menerima penugasan lokasi 3T namun segera mengajukan jadwal izin pulang rutin tiap dua pekan demi kenyamanan." },
      { id: "d", text: "Menerima penugasan penuh dedikasi demi pelayanan bangsa, menyiapkan logistik matang, dan menuntaskan target mutu." },
      { id: "e", text: "Menyatakan kesiapan berangkat enam bulan dengan syarat tambahan tunjangan khusus di luar skema perjalanan baku." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Mengutamakan kepentingan bangsa, negara, dan misi pemerataan layanan BUMN melalui kesiapan profesional, perencanaan logistik matang, dan komitmen mutu di wilayah 3T. Poin 4 (E): Bersedia menjalankan penugasan lapangan, namun masih mensyaratkan kompensasi tambahan di luar ketentuan standar. Poin 3 (C): Kurang menjaga efektivitas pengabdian di lokasi proyek. Poin 2 (B) & Poin 1 (A): Menolak misi strategis atau memanfaatkan alasan tidak objektif untuk menghindar dari penugasan.",
  },
  {
    id: "bumn26_akhlak_60",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Dedikasi Pemulihan Gangguan Vital di Hari Libur)",
    question:
      "Pada Minggu sore yang merupakan hari libur Anda, badai besar merusak fasilitas distribusi layanan vital BUMN yang melayani puluhan ribu rumah tangga, dan koordinator krisis mengundang relawan tim teknis untuk membantu pemulihan darurat. Respons terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menjaga pemulihan energi akhir pekan dengan menonaktifkan perangkat dinas sejak Jumat sore hingga Senin pagi." },
      { id: "b", text: "Menyampaikan penolakan di grup disertai saran agar manajemen menambah regu jaga tetap dibanding hari libur." },
      { id: "c", text: "Meninjau rincian laporan gangguan pada Senin pagi saat jam reguler dimulai agar kontribusi perbaikan terstruktur." },
      { id: "d", text: "Memberikan panduan teknis jarak jauh lewat telepon dari rumah guna mempercepat pemetaan kerusakan sambil memantau." },
      { id: "e", text: "Segera menyatakan siap bergabung sesuai protokol K3, berkoordinasi dengan posko, dan memulihkan layanan warga." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Berdedikasi tinggi menempatkan kepentingan publik dan keandalan layanan vital negara di atas kenyamanan pribadi pada situasi darurat, sambil tetap disiplin keselamatan kerja (K3). Poin 4 (D): Menunjukkan kepedulian dan dukungan teknis jarak jauh, namun kehadiran fisik di lapangan sangat dibutuhkan saat krisis distribusi berskala luas. Poin 3 (C), Poin 2 (A), dan Poin 1 (B): Kurang tanggap atau kurang menunjukkan solidaritas terhadap krisis masyarakat.",
  },
  {
    id: "bumn26_akhlak_61",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Menjaga Nama Baik Perusahaan di Media Sosial)",
    question:
      "Beredar unggahan viral yang keliru mengenai tarif layanan BUMN tempat Anda bekerja disertai komentar emosional dari warganet. Sebagai pegawai yang mengetahui fakta sebenarnya, sikap paling loyal dan profesional adalah:",
    options: [
      { id: "a", text: "Meneruskan unggahan viral ke tim komunikasi korporat untuk klarifikasi resmi, lalu membagikan rilisnya secara santun." },
      { id: "b", text: "Menanggapi komentar warganet memakai akun pribadi dengan argumen tegas demi membela reputasi perusahaan langsung." },
      { id: "c", text: "Memberikan komentar persetujuan ringan pada keluhan publik bahwa informasi tarif korporasi memang butuh pembenahan." },
      { id: "d", text: "Memantau perbincangan daring pasif dengan keyakinan divisi komunikasi korporat menanganinya sesuai fungsi resmi." },
      { id: "e", text: "Menuliskan koreksi tarif berdasarkan dokumen internal pada kolom komentar agar publik memperoleh fakta lengkap." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 3, e: 4 },
    discussion:
      "Poin 5 (A): Melindungi nama baik perusahaan secara tertib protokol komunikasi satu pintu melalui eskalasi cepat ke Corcomm dan amplifikasi rilis resmi secara santun. Poin 4 (E): Berniat meluruskan informasi demi membela perusahaan, namun merilis data internal tanpa otorisasi menyalahi protokol komunikasi resmi. Poin 3 (D): Tidak memperkeruh keadaan tetapi pasif membantu mitigasi reputasi. Poin 2 (B) & Poin 1 (C): Berdebat emosional atau memvalidasi kritik publik secara tidak tepat memperburuk citra BUMN.",
  },
  {
    id: "bumn26_akhlak_62",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Komitmen pada Kebijakan Efisiensi Perusahaan)",
    question:
      "Untuk menjaga kesehatan keuangan di tengah tekanan ekonomi global, direksi menetapkan kebijakan efisiensi biaya rapat, perjalanan dinas, dan fasilitas kantor sementara waktu. Beberapa rekan mulai mengeluh keras. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menyuarakan ketidakpuasan bersama rekan lintas unit sekaligus menyesuaikan tempo kerja atas pemangkasan fasilitas." },
      { id: "b", text: "Mendukung efisiensi lewat teladan hemat anggaran dan rapat daring, serta mengajak tim menjaga daya tahan BUMN." },
      { id: "c", text: "Menaati seluruh batasan biaya dinas sesuai aturan sambil tetap menyampaikan keluhan atas berkurangnya kenyamanan." },
      { id: "d", text: "Mencari ruang fleksibilitas pada pos anggaran operasional lain agar fasilitas rapat eksternal unit tetap setara dulu." },
      { id: "e", text: "Menerapkan seluruh pedoman efisiensi secara disiplin untuk kerja pribadi sembari membiarkan keresahan tim mereda." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 2, e: 4 },
    discussion:
      "Poin 5 (B): Menunjukkan loyalitas pada keberlanjutan perusahaan melalui keteladanan langsung dalam efisiensi biaya serta komunikasi konstruktif yang membantu rekan memahami konteks strategisnya. Poin 4 (E): Patuh secara pribadi terhadap arahan direksi, namun kurang berperan membangun dukungan moral di tim. Poin 3 (C): Patuh secara formal tetapi keluhan berulang menurunkan semangat unit. Poin 2 (D) & Poin 1 (A): Mengalihkan pos anggaran untuk menghindari efisiensi atau menurunkan ritme kerja merugikan kesehatan keuangan perusahaan.",
  },
  {
    id: "bumn26_akhlak_63",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Menaati Keputusan Kolektif Rapat Direksi)",
    question:
      "Dalam rapat perencanaan strategis, usulan model bisnis yang Anda perjuangkan tidak terpilih karena forum memutuskan memakai pendekatan alternatif yang dinilai lebih rendah risikonya. Setelah keputusan diketok, sikap paling loyal adalah:",
    options: [
      { id: "a", text: "Mencatat seluruh titik lemah pendekatan terpilih secara rinci guna membuktikan keunggulan rekomendasi awal Anda." },
      { id: "b", text: "Terus mendiskusikan kekurangan keputusan rapat bersama rekan lintas unit agar forum membuka ulang strategi awal." },
      { id: "c", text: "Menerima keputusan kolektif dewasa, berkontribusi penuh menyukseskan strategi terpilih, dan menyiapkan data uji." },
      { id: "d", text: "Menjalankan porsi tugas operasional yang dibebankan sesuai batas peran tanpa mengajukan inisiatif di luar rencana." },
      { id: "e", text: "Mengajukan permohonan mutasi ke proyek strategis lain yang pendekatan model bisnisnya lebih selaras pandangan Anda." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menerapkan prinsip loyalitas organisasi (disagree and commit) dengan menghormati keputusan resmi forum, mendukung eksekusi secara total, dan tetap menyiapkan data objektif bila evaluasi berkala membuka ruang penyempurnaan. Poin 4 (D): Tidak menghambat keputusan rapat, namun kontribusi yang terbatas pada porsi minimal belum mencerminkan komitmen penuh. Poin 3 (E): Meminta pindah proyek menunjukkan ego sektoral atas gagasan pribadi. Poin 2 (B) & Poin 1 (A): Melemahkan soliditas eksekusi keputusan strategis perusahaan.",
  },
  {
    id: "bumn26_akhlak_64",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Menolak Ajakan Pindah Membawa Data Klien)",
    question:
      "Sebuah perusahaan pesaing menawari Anda posisi lebih tinggi dengan syarat Anda membawa salinan basis data pelanggan korporasi dan dokumen struktur harga dari BUMN tempat Anda bekerja sekarang. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mempertimbangkan membawa sebagian kontak klien binaan langsung karena relasi tersebut terbangun dari kerja pribadi." },
      { id: "b", text: "Menyetujui syarat penyerahan dokumen referensi harga khusus setelah masa ikatan kerja formal di BUMN berakhir." },
      { id: "c", text: "Menolak membawa berkas fisik maupun digital, tetapi membagikan gambaran umum skema diskon secara lisan di wawancara." },
      { id: "d", text: "Menolak tegas permintaan membawa atau membocorkan data dan rahasia dagang karena seluruh aset milik institusi." },
      { id: "e", text: "Menangguhkan jawaban atas syarat tersebut sambil menanyakan apakah pesaing bersedia menaikkan paket kompensasi." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Memegang teguh amanah dan loyalitas menjaga aset intelektual serta rahasia dagang perusahaan tanpa kompromi sesuai UU Rahasia Dagang dan etika profesi. Poin 4 (E): Tidak langsung membocorkan data, namun membuka negosiasi gaji atas tawaran yang mensyaratkan pelanggaran etika tetap tidak tepat. Poin 3 (C): Membocorkan strategi diskon secara lisan tetap melanggar kerahasiaan bisnis. Poin 2 (A) & Poin 1 (B): Membawa basis data klien atau struktur harga merupakan pencurian rahasia dagang.",
  },
  {
    id: "bumn26_akhlak_65",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Menjaga Netralitas BUMN dari Politik Praktis)",
    question:
      "Menjelang masa pemilihan kepala daerah, seorang kenalan meminta Anda menggunakan fasilitas ruang pertemuan kantor cabang BUMN dan grup pesan pelanggan untuk mendukung kampanye salah satu pasangan calon. Sikap paling mencerminkan nilai Loyal adalah:",
    options: [
      { id: "a", text: "Mengizinkan pemakaian ruang pertemuan cabang di luar jam kerja malam agar layanan publik tidak terganggu." },
      { id: "b", text: "Membantu menyebarkan agenda pasangan calon di grup pelanggan dengan syarat tidak memakai atribut BUMN." },
      { id: "c", text: "Menyarankan kenalan berkoordinasi informal dengan pengelola gedung cabang soal peminjaman ruang akhir pekan." },
      { id: "d", text: "Menolak pemakaian fasilitas serta kanal komunikasi secara santun dan pribadi, lalu menutup obrolan tersebut." },
      { id: "e", text: "Menolak tegas pemakaian fasilitas serta kanal BUMN untuk politik praktis sesuai aturan netralitas, lalu melapor pimpinan." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menegakkan netralitas BUMN sebagai milik seluruh rakyat Indonesia dengan menolak tegas penggunaan aset serta kanal perusahaan untuk politik praktis, sekaligus memberi tahu pimpinan cabang agar unit lain waspada. Poin 4 (D): Sudah menolak dengan tegas secara personal, namun belum memberi peringatan preventif bagi cabang. Poin 3 (C): Mengarahkan ke pengelola gedung membuka peluang penyalahgunaan aset. Poin 2 (B) & Poin 1 (A): Pelanggaran langsung terhadap ketentuan netralitas BUMN.",
  },
  {
    id: "bumn26_akhlak_66",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Kesetiaan pada Misi Restrukturisasi Jangka Panjang)",
    question:
      "Perusahaan sedang menjalani masa restrukturisasi dan integrasi holding BUMN sehingga beberapa prosedur pelaporan berubah dan beban koordinasi meningkat sementara. Banyak isu simpang siur beredar di kalangan staf. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Fokus menjaga mutu kinerja, memverifikasi kabar lewat kanal resmi, dan mengajak tim melihat manfaat jangka panjang." },
      { id: "b", text: "Meneruskan isu perampingan unit di grup lintas staf agar rekan memiliki waktu menyiapkan rencana karier cadangan." },
      { id: "c", text: "Menyesuaikan ritme capaian target harian secara bertahap sambil menunggu kejelasan final struktur pasca-integrasi." },
      { id: "d", text: "Memusatkan perhatian penuh pada kestabilan KPI pribadi tanpa mencampuri kekhawatiran maupun diskusi rekan di sekitar." },
      { id: "e", text: "Sering meluangkan jam kerja berdiskusi panjang bersama rekan membahas skenario perubahan struktur jabatan holding." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Menjadi teladan ketenangan dan loyalitas di tengah transformasi holding dengan mempertahankan mutu kinerja, merujuk informasi resmi, serta membangun optimisme tim atas tujuan jangka panjang. Poin 4 (D): Menjaga produktivitas pribadi secara disiplin, namun kurang berkontribusi menenangkan moral tim. Poin 3 (E): Membahas spekulasi di jam kerja menyita waktu produktif. Poin 2 (C) & Poin 1 (B): Menurunkan ritme kinerja atau memperluas rumor memicu keresahan organisasi.",
  },
  {
    id: "bumn26_akhlak_67",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Perlindungan Aset Strategis Negara dari Pihak Luar)",
    question:
      "Saat melakukan inspeksi rutin di area lahan milik BUMN, Anda melihat sebagian pagar pembatas mulai digeser oleh pihak luar yang memasang bangunan semi-permanen tanpa izin. Tindakan paling tepat adalah:",
    options: [
      { id: "a", text: "Memfokuskan laporan inspeksi pada fasilitas inti karena urusan sengketa batas lahan wewenang divisi hukum pusat." },
      { id: "b", text: "Mendokumentasikan bukti akurat, melaporkannya segera ke unit aset dan hukum, serta mengawal pengamanan sesuai SOP." },
      { id: "c", text: "Langsung menegur dan meminta pembongkaran bangunan semi-permanen hari itu juga demi mencegah penguasaan berlarut." },
      { id: "d", text: "Mencatat pergeseran pagar secara lengkap dalam arsip inspeksi untuk dimasukkan ke laporan evaluasi triwulan berikut." },
      { id: "e", text: "Membuat kesepakatan sementara berupa pungutan iuran perawatan lahan agar pihak luar mengakui kepemilikan BUMN." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 3, d: 4, e: 1 },
    discussion:
      "Poin 5 (B): Melindungi aset negara/BUMN secara sigap, berbasis bukti lapangan akurat, dan sesuai jalur prosedural melalui unit pengelolaan aset serta hukum perusahaan agar penertiban sah dan aman. Poin 4 (D): Mendokumentasikan temuan dengan rapi, tetapi menunggu laporan triwulanan memberi waktu penguasaan ilegal menguat. Poin 3 (C): Bertindak langsung tanpa koordinasi legal dan pengamanan berisiko memicu konflik lapangan. Poin 2 (A) & Poin 1 (E): Membiarkan pelanggaran batas aset atau membuat pungutan informal menyalahi tata kelola aset.",
  },
  {
    id: "bumn26_akhlak_68",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Kepatutan Perilaku & Atribut BUMN di Luar Kantor)",
    question:
      "Setelah jam kerja selesai, Anda dan beberapa rekan masih mengenakan seragam resmi berlogo BUMN saat singgah di kafe. Salah satu rekan bersitegang dengan pelayan kafe menggunakan kata-kata kasar dan mengancam menyebut jabatan kantornya. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Ikut menguatkan argumen rekan dengan nada tegas guna mendukung tim agar ketidaknyamanan layanan cepat tuntas." },
      { id: "b", text: "Merekam kronologi perselisihan memakai ponsel pribadi sebagai bukti pembanding jika pelayan mengunggahnya ke publik." },
      { id: "c", text: "Menenangkan rekan persuasif, meminta maaf sopan ke pelayan kafe, dan mengingatkan etika menjaga nama baik BUMN." },
      { id: "d", text: "Segera melepaskan jaket seragam berlogo BUMN yang Anda kenakan lalu menjauh agar identitas korporat tidak tersorot." },
      { id: "e", text: "Menunggu perdebatan di meja mereda terlebih dahulu lalu memberi teguran etika personal ke rekan saat di area parkir." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 3, e: 4 },
    discussion:
      "Poin 5 (C): Segera memitigasi risiko reputasi BUMN di ruang publik melalui de-eskalasi persuasif terhadap rekan, permohonan maaf rendah hati kepada pelayan, dan pengingat etika membawa atribut institusi. Poin 4 (E): Memberikan teguran personal setelahnya baik, tetapi situasi ketegangan di kafe telanjur mencoreng citra perusahaan. Poin 3 (D): Menjaga jarak pribadi tidak menghentikan dampak reputasi dari perilaku rekan berseragam. Poin 2 (A) & Poin 1 (B): Memperkeruh perselisihan atau merekam tanpa meredakan konflik merusak nama baik BUMN.",
  },
  {
    id: "bumn26_akhlak_69",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Komitmen Menuntaskan Proyek Hingga Serah Terima)",
    question:
      "Dua minggu sebelum serah terima proyek strategis yang Anda pimpin selama setahun, Anda mendapat kesempatan rotasi internal ke divisi yang lebih bergengsi dan diminta segera bergabung. Sikap paling mencerminkan nilai Loyal adalah:",
    options: [
      { id: "a", text: "Segera bergabung ke divisi baru pekan ini agar orientasi cepat berjalan, sembari meninggalkan berkas bagi pengganti." },
      { id: "b", text: "Mengusulkan penundaan jadwal serah terima proyek dua bulan ke pemangku kepentingan agar Anda sempat beradaptasi." },
      { id: "c", text: "Memulai tugas penuh di divisi baru minggu ini dengan komitmen menjawab pertanyaan tim lama sewaktu-waktu ada jeda." },
      { id: "d", text: "Berdiskusi dengan pimpinan dua divisi menyepakati transisi tertib: menuntaskan serah terima dan handover penuh." },
      { id: "e", text: "Menolak kesempatan rotasi internal ke divisi baru secara langsung demi memastikan proyek strategis bebas gangguan." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Mendahulukan keberhasilan proyek strategis perusahaan sekaligus mengelola pertumbuhan karier secara profesional melalui kesepakatan transisi tertib dan dokumentasi handover penuh dengan kedua pimpinan. Poin 4 (E): Menunjukkan komitmen tinggi terhadap proyek saat ini, namun menolak rotasi tanpa membahas opsi transisi dua minggu kurang strategis bagi kebutuhan organisasi. Poin 3 (C), Poin 2 (B), dan Poin 1 (A): Mengorbankan ketuntasan serah terima proyek strategis yang tinggal dua minggu.",
  },
  {
    id: "bumn26_akhlak_70",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Kepatuhan Protokol Keamanan Siber Perusahaan)",
    question:
      "Tim keamanan informasi perusahaan melarang penggunaan layanan penyimpanan awan pribadi (personal cloud) untuk menyimpan dokumen rencana bisnis BUMN, meskipun mengunggah lewat cloud pribadi terasa lebih cepat saat bekerja di perjalanan. Sikap Anda adalah:",
    options: [
      { id: "a", text: "Tetap memakai awan pribadi saat perjalanan dinas dengan menerapkan proteksi kata sandi berlapis pada folder." },
      { id: "b", text: "Mengunggah sementara berkas ke awan pribadi demi kecepatan perjalanan, lalu menghapusnya begitu kembali ke kantor." },
      { id: "c", text: "Mengirimkan salinan dokumen rencana bisnis melalui surel pribadi agar lebih praktis ditinjau lewat ponsel." },
      { id: "d", text: "Mematuhi larangan awan pribadi khusus bagi berkas keuangan, sementara salindia ringkasan proyek disimpan di awan pribadi." },
      { id: "e", text: "Mematuhi kebijakan keamanan memakai VPN serta penyimpanan resmi perusahaan, dan memberi masukan optimasi ke tim TI." },
    ],
    correct: "e",
    scores: { a: 2, b: 3, c: 1, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Melindungi rahasia bisnis perusahaan secara konsisten pada seluruh jenis dokumen menggunakan VPN dan penyimpanan resmi, sembari memberi umpan balik konstruktif ke tim TI agar performa akses jarak jauh makin baik. Poin 4 (D): Patuh secara parsial, padahal materi salindia rencana bisnis juga mengandung rahasia strategis. Poin 3 (B), Poin 2 (A), dan Poin 1 (C): Penyimpanan sementara di cloud atau surel pribadi membuka celah kebocoran data korporasi.",
  },
  {
    id: "bumn26_akhlak_71",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Kesiapan Rotasi Cabang Demi Pemerataan Talenta)",
    question:
      "Sebagai lulusan program Management Trainee (MT) BUMN, setelah masa orientasi Anda ditempatkan sebagai pimpinan unit layanan di kota kabupaten yang sedang dikembangkan, berbeda dari kota besar pilihan pertama Anda. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menyambut penempatan sebagai ruang belajar kepemimpinan, memetakan potensi daerah, dan menumbuhkan kinerja cabang." },
      { id: "b", text: "Menghubungi jejaring senior di luar unit SDM agar surat penempatan Anda ditinjau ulang kembali ke cabang ibu kota." },
      { id: "c", text: "Menjalankan tugas operasional cabang sesuai target minimum sembari aktif menjajaki peluang karier di kota besar." },
      { id: "d", text: "Menerima surat penempatan ke kabupaten tersebut dengan mengajukan fleksibilitas hadir fisik tiga hari per pekan." },
      { id: "e", text: "Menjalani penempatan di kabupaten secara patuh sesuai surat tugas, namun membatasi interaksi tim lokal sebatas formal." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 3, e: 4 },
    discussion:
      "Poin 5 (A): Mengutamakan kebutuhan organisasi dan pemerataan talenta nasional dengan sikap positif, komitmen kepemimpinan penuh, serta fokus menumbuhkan kinerja ekonomi cabang baru. Poin 4 (E): Hadir menjalankan tugas secara tertib, tetapi sikap tertutup membatasi efektivitas kepemimpinan atas tim lokal. Poin 3 (D), Poin 2 (C), dan Poin 1 (B): Tidak mencerminkan komitmen pengabdian dan kesiapan rotasi program MT BUMN.",
  },
  {
    id: "bumn26_akhlak_72",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Loyal (Integritas Komunikasi dengan Regulator)",
    question:
      "Saat regulator melakukan pemeriksaan kepatuhan di cabang BUMN Anda, ditemukan satu laporan periodik bulan sebelumnya terlambat diunggah dua jam dari batas sistem. Sikap paling loyal dan bertanggung jawab adalah:",
    options: [
      { id: "a", text: "Menyampaikan penjelasan bahwa kendala pemuatan portal regulator menjadi penyebab utama tertundanya pencatatan jam." },
      { id: "b", text: "Menyampaikan fakta keterlambatan jujur sesuai arahan kepatuhan, lalu menunjukkan perbaikan jadwal unggah lebih awal." },
      { id: "c", text: "Menyesuaikan tangkapan layar arsip bukti pengiriman laporan agar jam unggah selaras tenggat administratif regulator." },
      { id: "d", text: "Menyatakan ke pemeriksa bahwa staf pelaksana periode tersebut telah rotasi sehingga rincian kronologi belum pasti." },
      { id: "e", text: "Mengakui keterlambatan dua jam secara terbuka di hadapan pemeriksa, lalu menunggu catatan atau sanksi administratif resmi." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 1, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Loyalitas sejati melindungi kredibilitas jangka panjang BUMN di hadapan regulator melalui penyampaian fakta jujur, koordinasi dengan fungsi kepatuhan, serta bukti langkah korektif jadwal unggah lebih awal. Poin 4 (E): Jujur mengakui keterlambatan, namun belum meyakinkan regulator dengan bukti kontrol pencegahan berulang. Poin 3 (D) & Poin 2 (A): Menghindari tanggung jawab cabang secara defensif. Poin 1 (C): Memodifikasi bukti kirim kepada regulator merupakan pelanggaran hukum dan integritas berat.",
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
      { id: "a", text: "Mempertahankan pencatatan transaksi di formulir kertas sementara waktu agar kecepatan layanan loket harian terjaga." },
      { id: "b", text: "Menghimpun keluhan rekan cabang di grup resmi guna mengusulkan penundaan migrasi platform ke semester berikutnya." },
      { id: "c", text: "Cepat mempelajari panduan baru, mencatat bug terstruktur untuk tim TI, dan menyusun tips pintasan bagi unit." },
      { id: "d", text: "Mengoperasikan fitur utama cloud sebatas kebutuhan transaksi prioritas sambil menunggu pembaruan sistem bulan depan." },
      { id: "e", text: "Mempelajari seluruh alur antarmuka baru secara mandiri hingga tempo kerja pribadi pulih, tanpa membuat tiket ke TI." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 3, e: 4 },
    discussion:
      "Poin 5 (C): Cepat menyesuaikan diri pada sistem baru sekaligus bertindak proaktif memberi umpan balik bug terstruktur ke tim TI dan menyusun tips pintasan guna mempercepat kurva belajar seluruh unit. Poin 4 (E): Tangkas beradaptasi untuk performa pribadi, tetapi tidak membantu perbaikan sistem lewat laporan kendala maupun pendampingan rekan. Poin 3 (D): Terlalu lambat mengoptimalkan fitur baru. Poin 2 (B) & Poin 1 (A): Menghambat keberhasilan transformasi digital perusahaan.",
  },
  {
    id: "bumn26_akhlak_74",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Inovasi Layanan Self-Service Mengurai Antrean)",
    question:
      "Antrean pelanggan di cabang BUMN Anda selalu memanjang di pagi hari karena 60% pengunjung hanya ingin mencetak mutasi atau memperbarui data kontak sederhana. Gagasan inovatif paling mencerminkan nilai Adaptif adalah:",
    options: [
      { id: "a", text: "Menambah kursi tunggu serta memperluas area lobi cabang agar kenyamanan pengunjung saat mengantre terpelihara." },
      { id: "b", text: "Membatasi kuota nomor antrean pagi hingga pukul 11.00 WIB agar beban petugas loket terkendali sesuai kapasitas." },
      { id: "c", text: "Memasang info jam kunjungan sepi di pintu masuk agar pelanggan bertahap memilih datang pada siang atau hari lain." },
      { id: "d", text: "Mengusulkan kios self-service dan pemandu aplikasi di lobi agar transaksi sederhana cepat, loket fokus kasus kompleks." },
      { id: "e", text: "Mendorong target kecepatan petugas loket tiap transaksi agar antrean pagi terurai tanpa menambah kanal layanan." },
    ],
    correct: "d",
    scores: { a: 3, b: 1, c: 2, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Berinovasi berbasis data pola pengunjung (60% layanan sederhana) dengan mengusulkan kios self-service dan edukasi aktivasi aplikasi mobile sehingga waktu tunggu turun drastis dan loket fokus ke layanan bernilai tinggi. Poin 4 (E): Berupaya mempercepat layanan, namun memacu loket tanpa mengalihkan beban transaksi sederhana rawan kesalahan input. Poin 3 (A), Poin 2 (C), dan Poin 1 (B): Tidak menyentuh akar masalah produktivitas layanan.",
  },
  {
    id: "bumn26_akhlak_75",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Respons Cepat terhadap Disrupsi Kompetitor)",
    question:
      "Seorang pesaing swasta baru saja meluncurkan layanan pengiriman ekspres dengan fitur pelacakan waktu nyata (real-time) dan mulai menarik sebagian klien ritel cabang BUMN Anda. Sikap paling adaptif Anda adalah:",
    options: [
      { id: "a", text: "Mempertahankan fokus pada jaringan luas dan reputasi BUMN yang selama ini menjadi alasan utama kesetiaan klien." },
      { id: "b", text: "Menekankan dalam presentasi penjualan keterbatasan cakupan layanan swasta baru dibandingkan jaringan luas BUMN." },
      { id: "c", text: "Mengusulkan potongan tarif promo agresif di bawah struktur biaya operasional sementara demi menahan klien ritel." },
      { id: "d", text: "Memantau tren perpindahan klien secara berkala sambil menunggu arahan pembaruan portofolio tahunan dari kantor pusat." },
      { id: "e", text: "Mewawancarai klien memetakan kebutuhan, mengajukan pilot pelacakan real-time bersama tim produk, dan kuatkan layanan." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Proaktif merespons disrupsi pasar melalui riset langsung kebutuhan klien, usulan pilot inovasi pelacakan real-time bersama tim produk, serta penguatan layanan purnajual secara sehat. Poin 4 (D): Tertib struktur dan memantau data, tetapi terlalu lamban merespons perubahan preferensi pasar yang cepat. Poin 3 (C): Perang harga di bawah biaya merusak profitabilitas berkelanjutan. Poin 2 (A) & Poin 1 (B): Terlalu nyaman dengan nama besar atau menyerang pesaing ketimbang berinovasi.",
  },
  {
    id: "bumn26_akhlak_76",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Penyesuaian Rencana Saat Gangguan Rantai Pasok)",
    question:
      "Pemasok utama komponen energi terbarukan dari luar negeri mengalami keterlambatan pengiriman 4 minggu akibat gangguan rute pelayaran global, mengancam jadwal proyek BUMN Anda. Langkah paling adaptif adalah:",
    options: [
      { id: "a", text: "Mengaktifkan kontinjensi: menata urutan kerja lapangan, mengkaji pemasok cadangan TKDN tersertifikasi, dan perbarui jadwal." },
      { id: "b", text: "Menghentikan sementara seluruh pengerjaan konstruksi di lapangan hingga kapal pemasok utama dipastikan tiba." },
      { id: "c", text: "Mengalihkan pembelian cepat pada komponen alternatif harga terjangkau di pasar bebas agar jadwal tidak mundur." },
      { id: "d", text: "Mempertahankan jadwal awal selama dua minggu ke depan sembari berharap jalur pelayaran global kembali normal." },
      { id: "e", text: "Segera mengirim nota pemberitahuan resmi keterlambatan empat minggu ke manajemen guna mengajukan revisi tenggat." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 3, e: 4 },
    discussion:
      "Poin 5 (A): Mengelola disrupsi rantai pasok global secara tangkas melalui penataan ulang urutan kerja (re-sequencing), evaluasi pemasok alternatif TKDN tersertifikasi, dan pembaruan jadwal transparan bersama pemangku kepentingan. Poin 4 (E): Transparan dan cepat melapor ke manajemen, namun belum menyertakan rancangan mitigasi teknis urutan kerja. Poin 3 (D) & Poin 2 (B): Pasif membiarkan keterlambatan menghentikan progres proyek. Poin 1 (C): Membeli komponen tanpa sertifikasi mutu membahayakan keselamatan dan keandalan aset energi.",
  },
  {
    id: "bumn26_akhlak_77",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Mengubah Kritik Pelanggan Menjadi Perbaikan Produk)",
    question:
      "Ulasan aplikasi layanan BUMN Anda di toko aplikasi turun dari 4,5 menjadi 3,6 bintang dalam sebulan terakhir, mayoritas mengeluhkan proses verifikasi wajah yang sering gagal di ponsel kelas menengah. Tindakan paling adaptif adalah:",
    options: [
      { id: "a", text: "Mengajak seluruh pegawai cabang memberi ulasan bintang lima guna membantu menyeimbangkan skor rata-rata aplikasi." },
      { id: "b", text: "Menganalisis pola gagal tiap perangkat, berkolaborasi menyederhanakan alur verifikasi, dan mengukur hasilnya." },
      { id: "c", text: "Membalas ulasan pengguna dengan rekomendasi spesifikasi minimum ponsel agar kamera sesuai kebutuhan verifikasi." },
      { id: "d", text: "Menampung seluruh keluhan dalam laporan kuartalan karena kendala dinilai menyasar segmen kamera terbatas." },
      { id: "e", text: "Menambahkan panduan pencahayaan dan jarak kamera pada layar bantuan aplikasi tanpa mengubah mesin verifikasi." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 1, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Menggunakan suara pelanggan sebagai kompas iterasi produk berbasis data tipe perangkat bersama tim pengembang hingga akar kegagalan teknis terselesaikan dan terukur perbaikannya. Poin 4 (E): Memberikan panduan praktis bagi pengguna merupakan langkah cepat yang baik, namun belum menyelesaikan keterbatasan algoritma di ponsel kelas menengah. Poin 3 (D): Terlalu lamban merespons penurunan skor masif. Poin 2 (A) & Poin 1 (C): Memoles rating atau membebankan ganti perangkat ke pelanggan tidak berorientasi solusi.",
  },
  {
    id: "bumn26_akhlak_78",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Eksperimen Terukur / Pilot Program Skema Baru)",
    question:
      "Anda memiliki ide skema poin loyalitas baru untuk meningkatkan transaksi pelanggan UMKM, namun beberapa anggota tim khawatir biaya promosinya bisa membengkak jika langsung diterapkan secara nasional. Pendekatan paling adaptif adalah:",
    options: [
      { id: "a", text: "Menarik kembali usulan skema poin loyalitas demi menjaga keharmonisan tim dan efisiensi anggaran berjalan." },
      { id: "b", text: "Tetap memperjuangkan peluncuran serentak nasional agar peningkatan transaksi UMKM segera terlihat signifikan." },
      { id: "c", text: "Mengusulkan pilot project 30 hari di dua cabang representatif berpagu terkendali dan metrik ROI sebelum ekspansi." },
      { id: "d", text: "Menerapkan skema poin lebih dulu secara informal di cabang lokal Anda memakai sisa pos operasional bulanan." },
      { id: "e", text: "Menyimpan rancangan skema tersebut hingga tahun depan sambil mengamati hasil program loyalitas pelaku industri lain." },
    ],
    correct: "c",
    scores: { a: 3, b: 2, c: 5, d: 1, e: 4 },
    discussion:
      "Poin 5 (C): Menerapkan inovasi berbasis eksperimen terukur (pilot 30 hari, pagu anggaran terkendali, dan metrik ROI jelas) yang menjembatani kreativitas bisnis dengan manajemen risiko biaya. Poin 4 (E): Berhati-hati mengamati pasar, tetapi menunda hingga tahun depan berisiko kehilangan momentum keunggulan kompetitif. Poin 3 (A): Terlalu cepat menghentikan gagasan inovatif tanpa menguji opsi terkendali. Poin 2 (B) & Poin 1 (D): Mengambil risiko biaya nasional tanpa uji coba atau menjalankan program tanpa otorisasi anggaran.",
  },
  {
    id: "bumn26_akhlak_79",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Adopsi Praktik ESG & Efisiensi Energi Hijau)",
    question:
      "BUMN tempat Anda bekerja menetapkan peta jalan transisi menuju operasi rendah karbon (net-zero) dengan target pengurangan kertas dan konsumsi listrik kantor 20% tahun ini. Kontribusi proaktif paling adaptif dari Anda adalah:",
    options: [
      { id: "a", text: "Memprioritaskan target bisnis utama unit karena agenda pengurangan emisi lebih dekat ke laporan keberlanjutan." },
      { id: "b", text: "Tetap mencetak berkas rapat utama demi koreksi manual, sambil mengurangi kertas pada dokumen non-prioritas." },
      { id: "c", text: "Menerapkan disiplin mematikan lampu serta perangkat meja pribadi tiap pulang tanpa mengubah administrasi tim." },
      { id: "d", text: "Menginisiasi persetujuan paperless bertanda tangan digital, memantau hemat bulanan, dan membiasakan rapat digital." },
      { id: "e", text: "Menunggu pedoman pemangkasan kuota kertas dan aturan pengawasan energi pusat sebelum mengubah kebiasaan unit." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 4, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Proaktif menerjemahkan visi net-zero dan ESG korporasi menjadi inovasi alur kerja paperless, pemantauan penghematan terukur, dan budaya rapat digital di tingkat unit. Poin 4 (C): Menunjukkan keteladanan hemat energi secara pribadi, namun belum menciptakan perubahan sistemik yang menggerakkan target 20% unit. Poin 3 (E), Poin 2 (B), dan Poin 1 (A): Terlalu pasif atau belum menyelaraskan operasional harian dengan agenda keberlanjutan perusahaan.",
  },
  {
    id: "bumn26_akhlak_80",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Menyederhanakan Birokrasi Internal dengan Otomasi)",
    question:
      "Proses pengajuan izin pemeliharaan aset di unit Anda masih memerlukan 6 formulir fisik berulang yang menghabiskan 5 hari kerja hanya untuk verifikasi tanda tangan. Langkah proaktif Anda adalah:",
    options: [
      { id: "a", text: "Mematuhi seluruh alur enam formulir fisik tersebut secara konsisten karena prosedur itu standar pengendalian lama." },
      { id: "b", text: "Memangkas sementara dua tahap tanda tangan verifikasi di lapangan agar waktu pengerjaan aset cepat terpangkas." },
      { id: "c", text: "Secara konsisten menyuarakan lamanya durasi lima hari dalam rapat evaluasi unit agar pimpinan mengambil kebijakan." },
      { id: "d", text: "Mengusulkan penambahan kurir internal khusus pengantar map persetujuan antar-lantai agar perpindahan lebih cepat." },
      { id: "e", text: "Memetakan langkah tumpang tindih, merancang formulir digital beralur paralel patuh audit, dan ajukan uji coba." },
    ],
    correct: "e",
    scores: { a: 3, b: 1, c: 2, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Mengatasi inefisiensi birokrasi dari akarnya melalui pemetaan duplikasi, simplifikasi menjadi satu formulir digital dengan persetujuan paralel yang tetap memenuhi jejak audit, serta pengajuan uji coba resmi. Poin 4 (D): Berupaya mempercepat pergerakan berkas fisik, tetapi belum menyederhanakan akar duplikasi enam formulir. Poin 3 (A): Tertib aturan namun pasif mempertahankan ketidakefisienan. Poin 2 (C): Mengeluh tanpa usulan rancangan. Poin 1 (B): Melewati persetujuan secara sepihak melanggar pengendalian internal.",
  },
  {
    id: "bumn26_akhlak_81",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Penyesuaian Cepat pada Perubahan Regulasi Sektor)",
    question:
      "Kementerian dan regulator baru saja menerbitkan ketentuan tarif serta standar pelaporan baru yang berlaku efektif 30 hari lagi, sementara sistem laporan unit Anda masih menggunakan format lama. Langkah paling sigap adalah:",
    options: [
      { id: "a", text: "Mempelajari regulasi baru, memetakan gap format, menyusun jadwal bersama TI dan keuangan, lalu uji kirim dini." },
      { id: "b", text: "Menunggu surat pemberitahuan lanjutan atau klarifikasi regulator guna memastikan tidak ada revisi mendadak." },
      { id: "c", text: "Melanjutkan format laporan eksisting dengan perkiraan regulator umumnya memberi masa relaksasi penyesuaian." },
      { id: "d", text: "Menjadwalkan telaah rinci dokumen regulasi pada pekan terakhir menjelang tanggal efektif agar fokus harian terjaga." },
      { id: "e", text: "Menyiapkan konversi laporan manual pada lembar kerja terpisah menjelang hari efektif sambil menunda ubah sistem." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 3, e: 4 },
    discussion:
      "Poin 5 (A): Tangkas dan terencana merespons perubahan regulasi 30 hari sebelumnya lewat analisis gap format, koordinasi lintas fungsi TI dan keuangan, serta simulasi uji kirim sebelum tanggal efektif. Poin 4 (E): Tetap berupaya memenuhi kepatuhan batas waktu, namun proses manual di hari terakhir rentan salah hitung dan tidak berkelanjutan. Poin 3 (D), Poin 2 (C), dan Poin 1 (B): Terlalu lambat mengantisipasi kepatuhan regulasi sektor.",
  },
  {
    id: "bumn26_akhlak_82",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Mengadopsi AI & Analitik secara Bertanggung Jawab)",
    question:
      "Perusahaan mulai memperkenalkan asisten AI internal yang aman untuk mempercepat perangkuman ribuan laporan keluhan pelanggan. Sebagian rekan khawatir alat baru itu sulit dipelajari. Sikap paling adaptif Anda adalah:",
    options: [
      { id: "a", text: "Tetap mengandalkan metode klasifikasi manual penuh karena analisis manusia lebih peka terhadap nuansa keluhan." },
      { id: "b", text: "Mempelajari AI resmi sesuai keamanan data, memverifikasi keluarannya kritis, dan alihkan hemat waktu ke strategi." },
      { id: "c", text: "Langsung memasukkan hasil rangkuman otomatis asisten AI ke laporan manajemen demi kecepatan penyampaian harian." },
      { id: "d", text: "Menguji perbandingan perangkuman memakai layanan AI publik gratis di luar jaringan kantor agar hasil lebih kaya." },
      { id: "e", text: "Mengamati terlebih dahulu pengalaman pemakaian asisten AI dari rekan tim selama satu semester sebelum menggunakannya." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 3, d: 1, e: 4 },
    discussion:
      "Poin 5 (B): Mengadopsi teknologi AI secara cerdas, aman, dan bertanggung jawab dengan memakai platform internal resmi, melakukan verifikasi kritis atas keluaran AI, serta mengalihkan efisiensi waktu ke perancangan strategi layanan. Poin 4 (E): Terbuka pada inovasi tetapi menunggu enam bulan terlalu lamban memanfaatkan alat resmi. Poin 3 (C): Memakai hasil AI tanpa verifikasi berisiko membawa kekeliruan data ke laporan manajemen. Poin 2 (A): Resisten terhadap peningkatan produktivitas. Poin 1 (D): Memasukkan data keluhan pelanggan ke AI publik melanggar keamanan informasi dan UU PDP.",
  },
  {
    id: "bumn26_akhlak_83",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Menyesuaikan Komunikasi dengan Segmen Pelanggan Baru)",
    question:
      "Data demografi menunjukkan 45% nasabah baru produk investasi BUMN Anda kini berasal dari segmen pekerja muda yang lebih menyukai konten visual singkat dan bahasa lugas daripada brosur cetak penuh istilah teknis. Respons paling adaptif adalah:",
    options: [
      { id: "a", text: "Mempertahankan format brosur cetak formal lengkap agar kewibawaan institusi keuangan BUMN tetap terjaga." },
      { id: "b", text: "Memfokuskan pengembangan materi pada segmen mapan mengingat nilai dana kelolaan pekerja muda masih kecil." },
      { id: "c", text: "Mengusulkan adaptasi edukasi ke infografis interaktif dan video pendek lugas yang patuh regulasi serta jelas risikonya." },
      { id: "d", text: "Menyusun kampanye media sosial bergaya santai menonjolkan imbal hasil menarik tanpa rincian teknis risiko." },
      { id: "e", text: "Mengunggah langsung salinan PDF brosur cetak resmi perusahaan ke media sosial agar mudah diunduh segmen muda." },
    ],
    correct: "c",
    scores: { a: 3, b: 1, c: 5, d: 2, e: 4 },
    discussion:
      "Poin 5 (C): Cepat membaca perubahan demografi 45% nasabah baru dengan berinovasi dalam format visual singkat yang lugas sekaligus tetap patuh regulasi dan transparan soal risiko investasi. Poin 4 (E): Sudah bergerak ke kanal digital, namun format PDF brosur cetak panjang belum disesuaikan dengan pola konsumsi segmen muda. Poin 3 (A): Terlalu kaku mempertahankan format lama. Poin 2 (D): Menyederhanakan gaya bahasa dengan menghilangkan keterangan risiko melanggar perlindungan konsumen. Poin 1 (B): Meremehkan segmen pertumbuhan utama masa depan.",
  },
  {
    id: "bumn26_akhlak_84",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Fleksibilitas Mengelola Proyek Lintas Zona Waktu)",
    question:
      "Anda masuk tim sinergi proyek yang anggotanya tersebar di WIB, WITA, dan WIT serta satu mitra teknologi di luar negeri. Rapat sinkron sering terhambat perbedaan jam kerja. Solusi adaptif terbaik adalah:",
    options: [
      { id: "a", text: "Menetapkan seluruh jadwal rapat sinkron mengikuti jam operasional kantor pusat WIB agar agenda terpusat satu acuan." },
      { id: "b", text: "Mengurangi frekuensi koordinasi gabungan dan memberi otonomi tiap wilayah menyelesaikan porsi kerja secara terpisah." },
      { id: "c", text: "Menjadwalkan rapat penyelarasan rutin dua jam setiap malam hari kerja agar seluruh perwakilan zona dapat hadir." },
      { id: "d", text: "Menerapkan kerja asinkron lewat papan progres digital untuk rutin, dan membatasi rapat sinkron di jam irisan adil." },
      { id: "e", text: "Menggilir jadwal rapat pembaruan status harian bergantian antar-zona waktu agar perbedaan jam terasa merata." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Beradaptasi pada pola kerja kolaboratif lintas zona waktu melalui pembaruan asinkron berbasis papan progres digital untuk hal rutin dan pembatasan rapat sinkron singkat di jam irisan yang adil. Poin 4 (E): Sudah adil menggilir jam rapat antar-wilayah, namun belum memangkas ketergantungan pada rapat sinkron untuk sekadar baca status. Poin 3 (C): Rapat malam dua jam setiap hari memicu kelelahan. Poin 2 (A) & Poin 1 (B): Tidak adil bagi wilayah lain atau memutus koordinasi proyek.",
  },
  {
    id: "bumn26_akhlak_85",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Terbuka Menerima Metode Kerja Baru dari Rekan Junior)",
    question:
      "Seorang staf baru yang lebih junior mengusulkan cara pengelompokan data persediaan yang terbukti memangkas waktu audit gudang hingga 40% dibanding metode yang Anda susun tiga tahun lalu. Sikap paling adaptif Anda adalah:",
    options: [
      { id: "a", text: "Mempertahankan metode pengelompokan yang Anda susun tiga tahun lalu karena kestabilannya teruji beberapa audit." },
      { id: "b", text: "Mengintegrasikan gagasan efisiensi tersebut ke pembaruan sistem Anda lalu menyajikannya sebagai penyempurnaan unit." },
      { id: "c", text: "Mengizinkan staf junior memakai metode barunya di area tugasnya sendiri sembari tim lain tetap memakai cara baku." },
      { id: "d", text: "Menyampaikan apresiasi lisan atas usulan efisiensi tersebut lalu mencatatnya bagi tinjauan SOP tahun mendatang." },
      { id: "e", text: "Mengapresiasi terbuka inisiatifnya, menguji keandalan metode barunya bersama tim, dan mengadopsinya penuh kredit." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Terbuka pada inovasi tanpa ego senioritas dengan mengapresiasi secara terbuka, memvalidasi keandalan metode baru bersama tim, mengadopsinya sebagai standar unit, dan memberi kredit penuh kepada pencetusnya. Poin 4 (D): Terbuka secara sikap, tetapi menunda penerapan efisiensi 40% hingga tahun depan terlalu lamban. Poin 3 (C): Menerapkan secara terpisah menghilangkan manfaat standardisasi bagi seluruh unit. Poin 2 (A): Kaku mempertahankan metode lama. Poin 1 (B): Mengambil kredit ide rekan junior melanggar integritas dan mematikan budaya inovasi.",
  },
  {
    id: "bumn26_akhlak_86",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Adaptif (Ketangkasan Mengubah Format Layanan Saat Gangguan Cuaca)",
    question:
      "Hujan ekstrem dan genangan menutup akses jalan utama menuju gerai layanan fisik BUMN Anda pada hari jatuh tempo pembayaran banyak pelanggan. Langkah tanggap paling adaptif adalah:",
    options: [
      { id: "a", text: "Mengaktifkan layanan jarak jauh via call center dan aplikasi, umumkan opsi relaksasi sah, lalu amankan perangkat." },
      { id: "b", text: "Menutup operasional loket fisik demi keselamatan pegawai lalu membuka kembali setelah genangan surut esok hari." },
      { id: "c", text: "Meminta personel gerai tetap berupaya menembus genangan menuju kantor demi komitmen loket di hari jatuh tempo." },
      { id: "d", text: "Memasang pengumuman penutupan sementara di pintu kaca depan gerai agar pengunjung di lokasi mengetahui situasinya." },
      { id: "e", text: "Menginformasikan pengalihan sementara pembayaran langsung ke gerai cabang kota tetangga yang akses jalannya aman." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 3, e: 4 },
    discussion:
      "Poin 5 (A): Menggabungkan keselamatan pegawai dan aset dengan keberlangsungan bisnis (business continuity) secara tangkas melalui aktivasi kanal jarak jauh, pengumuman opsi relaksasi yang disetujui manajemen, serta pengamanan perangkat gerai. Poin 4 (E): Memberi solusi alternatif fisik yang proaktif, namun belum memaksimalkan layanan daring yang jauh lebih aman dan praktis di hari jatuh tempo. Poin 3 (D) & Poin 2 (B): Kurang proaktif menyediakan saluran transaksi pengganti bagi pelanggan. Poin 1 (C): Membahayakan keselamatan jiwa pegawai di tengah cuaca ekstrem.",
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
      { id: "a", text: "Mengembangkan platform pembayaran internal dari awal agar seluruh data transaksi tercatat penuh di pembukuan unit." },
      { id: "b", text: "Menginisiasi sinergi BUMN dengan SLA dan skema bagi nilai transparan agar keahlian tiap entitas saling menguatkan." },
      { id: "c", text: "Mengajukan pemanfaatan layanan pembayaran mitra BUMN tanpa biaya awal sebagai kekeluargaan grup tanpa kontrak." },
      { id: "d", text: "Menjalin kerja sama promosi terbatas dengan kedua BUMN mitra khusus untuk agenda peluncuran perdana pusat logistik." },
      { id: "e", text: "Menunda integrasi sistem pembayaran hingga seluruh bangunan fisik pusat distribusi beroperasi stabil dua tahun lagi." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 3, d: 4, e: 1 },
    discussion:
      "Poin 5 (B): Mengoptimalkan sumber daya ekosistem BUMN secara profesional melalui perjanjian tingkat layanan (SLA) dan skema bagi nilai transparan sehingga keahlian tiap entitas saling menguatkan demi kepuasan pelanggan. Poin 4 (D): Sudah membuka ruang kerja sama, namun lingkup seremonial jangka pendek belum menciptakan sinergi berkelanjutan. Poin 3 (C): Kerja sama tanpa perjanjian formal berisiko secara tata kelola bisnis. Poin 2 (A) & Poin 1 (E): Mentalitas silo yang memboroskan investasi atau melewatkan momentum pasar.",
  },
  {
    id: "bumn26_akhlak_88",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Koordinasi Tim Bisnis, TI & Hukum Saat Rilis Produk)",
    question:
      "Sebagai manajer produk di BUMN, Anda sering mendapati proyek peluncuran fitur baru terhambat di minggu terakhir karena tim hukum dan manajemen risiko baru dilibatkan setelah pengembangan selesai. Perbaikan paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Mengusulkan penyederhanaan peninjauan divisi hukum pada fitur kecil agar kecepatan rilis ke pasar meningkat." },
      { id: "b", text: "Mengirimkan spesifikasi final ke tim hukum dua hari sebelum rilis berlabel prioritas tinggi agar cepat tuntas." },
      { id: "c", text: "Melibatkan perwakilan TI, hukum, kepatuhan, dan risiko sejak tahap desain awal dalam forum rutin agar aturan menyatu." },
      { id: "d", text: "Melatih tim produk mengkaji sendiri ketentuan hukum dasar pengembangan guna mengurangi antrean konsultasi legal." },
      { id: "e", text: "Memajukan pengiriman berkas final dari dua hari menjadi lima hari sebelum rilis agar tim hukum lebih leluasa." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 3, e: 4 },
    discussion:
      "Poin 5 (C): Menerapkan kolaborasi lintas fungsi sejak awal (kick-off) dengan melibatkan TI, hukum, kepatuhan, dan manajemen risiko secara berkala sehingga syarat regulasi langsung menyatu dalam desain tanpa rework. Poin 4 (E): Memberi jeda waktu peninjauan lebih panjang di akhir proses, tetapi belum menyertakan perspektif mereka sejak tahap perancangan. Poin 3 (D): Mengkaji sendiri berisiko terlewatnya tafsir hukum presisi. Poin 2 (B) & Poin 1 (A): Memicu bottleneck mendadak atau melemahkan fungsi pengendalian risiko.",
  },
  {
    id: "bumn26_akhlak_89",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Kemitraan Komunitas & Pemda pada Proyek Infrastruktur)",
    question:
      "Pembangunan gardu infrastruktur BUMN di sebuah kecamatan sempat menimbulkan kekhawatiran warga sekitar mengenai dampak kebisingan konstruksi dan akses jalan desa. Langkah paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Melanjutkan tahapan pekerjaan konstruksi sesuai jadwal kontrak karena seluruh dokumen izin prinsip pusat telah sah." },
      { id: "b", text: "Menyerahkan pengelolaan komunikasi lapangan bersama warga kepada kontraktor pelaksana sesuai ruang lingkup proyek." },
      { id: "c", text: "Menyebarkan selebaran resmi jadwal pelaksanaan konstruksi ke rumah warga sekitar agar info tersampaikan satu arah." },
      { id: "d", text: "Menggandeng pemda dan tokoh warga berdialog terbuka, menyepakati jadwal ramah, perbaikan jalan, serta tenaga lokal." },
      { id: "e", text: "Menggelar pertemuan singkat bersama kepala desa menjelaskan tujuan gardu tanpa menyusun kesepakatan mitigasi tertulis." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Membangun kolaborasi inklusif bersama pemda dan warga melalui sosialisasi terbuka, kesepakatan jadwal ramah lingkungan, komitmen perbaikan akses desa, dan pelibatan tenaga kerja lokal sesuai kualifikasi. Poin 4 (E): Membuka komunikasi awal dengan kepala desa baik, tetapi belum menyepakati rencana mitigasi tertulis bersama perwakilan warga. Poin 3 (C): Komunikasi satu arah tidak menampung aspirasi warga. Poin 2 (B) & Poin 1 (A): Lepas tangan atau memaksakan konstruksi memicu gesekan sosial yang menghambat proyek strategis.",
  },
  {
    id: "bumn26_akhlak_90",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Berbagi Kapasitas Fasilitas Antar-Anak Usaha)",
    question:
      "Gudang pendingin milik anak usaha BUMN Anda hanya terpakai 60% kapasitasnya pada kuartal ini, sementara anak usaha lain dalam satu grup sedang kesulitan mencari ruang penyimpanan tambahan menjelang musim panen. Sikap paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Mempertahankan keterisian 60% kuartal ini agar biaya listrik pendingin dan beban pemeliharaan mesin tetap rendah." },
      { id: "b", text: "Menawarkan sisa kapasitas 40% dengan diskon khusus kepada mitra eksternal baru demi memperluas pasar pihak ketiga." },
      { id: "c", text: "Menyiapkan draf kesepakatan internal sambil menunggu pengajuan surat permohonan resmi dari anak usaha yang butuh ruang." },
      { id: "d", text: "Menawarkan kapasitas kosong tersebut kepada sesama anak usaha bertarif premium di atas pasar demi margin unit." },
      { id: "e", text: "Proaktif menawarkan pemanfaatan sisa kapasitas 40% ke anak usaha terkait dengan skema cost-sharing wajar afiliasi." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 4, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Proaktif mengoptimalkan aset grup melalui pemanfaatan bersama sisa kapasitas 40% dengan skema bagi biaya (cost-sharing) wajar sesuai prinsip transaksi afiliasi (arm's length) sehingga efisiensi holding meningkat. Poin 4 (C): Terbuka mendukung sinergi grup, namun masih menunggu permohonan formal ketimbang berinisiatif menawarkan lebih awal. Poin 3 (D): Tarif di atas pasar menyulitkan sinergi sehat antar-entitas. Poin 2 (A) & Poin 1 (B): Ego sektoral yang membiarkan kapasitas menganggur atau menomorduakan kebutuhan kritis grup.",
  },
  {
    id: "bumn26_akhlak_91",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Integrasi Data Pelanggan Lintas Kanal Layanan)",
    question:
      "Pelanggan BUMN sering kesal karena setelah menyampaikan keluhan lewat call center, mereka harus menceritakan ulang kronologi dari awal ketika datang ke kantor cabang karena kedua kanal belum saling berbagi riwayat tiket. Usulan paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Menginisiasi integrasi tiket CRM antara call center, cabang, dan TI agar seluruh kanal berbagi riwayat real-time." },
      { id: "b", text: "Mengimbau pelanggan menyimpan serta mencetak tangkapan layar nomor laporan call center sebelum datang ke cabang." },
      { id: "c", text: "Mengajukan nota evaluasi agar tim call center mengirimkan rekap surel harian daftar keluhan ke cabang setiap sore." },
      { id: "d", text: "Membentuk grup pesan instan lintas cabang dan call center untuk saling menanyakan riwayat kasus pelanggan manual." },
      { id: "e", text: "Mengarahkan pelanggan sejak awal menuntaskan penanganan keluhan melalui satu kanal terpilih agar catatan menyatu." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Memecah sekat antar-unit melalui proyek kolaboratif integrasi sistem tiket CRM lintas call center, cabang, dan TI sehingga tercipta layanan satu pintu secara real-time. Poin 4 (D): Berinisiatif menjembatani koordinasi antar-petugas, namun grup pesan manual sulit diskalakan dan rentan risiko privasi data. Poin 3 (E): Membatasi kanal membatasi kemudahan akses pelanggan. Poin 2 (B) & Poin 1 (C): Membebankan masalah silo internal kepada pelanggan atau sekadar meminta rekap manual.",
  },
  {
    id: "bumn26_akhlak_92",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Ko-Kreasi Solusi Bersama Klien Korporasi B2B)",
    question:
      "Sebuah klien korporasi strategis menghadapi penurunan efisiensi rantai pasok dan meminta solusi khusus dari BUMN Anda. Paket layanan standar yang ada saat ini hanya menjawab 70% kebutuhan mereka. Pendekatan paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Mengarahkan klien memilih paket standar tersedia agar kestabilan operasi dan pengelolaan internal tetap terjaga." },
      { id: "b", text: "Menggelar lokakarya co-creation melibatkan tim klien serta ahli internal merancang solusi terpadu yang layak bisnis." },
      { id: "c", text: "Menyampaikan penolakan halus atas permintaan khusus karena rancangannya berbeda jauh dari katalog layanan baku." },
      { id: "d", text: "Langsung menyanggupi seluruh permintaan khusus klien saat rapat demi kontrak, lalu menyesuaikan tim kemudian." },
      { id: "e", text: "Mengirim daftar modul layanan tambahan lewat surel agar tim klien memilih sendiri kombinasi fitur yang cocok." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 1, d: 2, e: 4 },
    discussion:
      "Poin 5 (B): Membangun kemitraan strategis jangka panjang melalui ko-kreasi (co-creation) bersama tim operasional klien dan ahli teknis internal untuk melahirkan solusi tepat guna sekaligus layak secara komersial. Poin 4 (E): Memberikan pilihan modul tambahan yang fleksibel, namun kurang kolaboratif menggali akar kebutuhan bersama klien. Poin 3 (A): Terlalu kaku pada paket standar. Poin 2 (D): Overpromise tanpa koordinasi kesiapan internal berisiko gagal eksekusi. Poin 1 (C): Menutup peluang kemitraan strategis B2B.",
  },
  {
    id: "bumn26_akhlak_93",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Kemitraan Riset dengan Perguruan Tinggi Lokal)",
    question:
      "Unit R&D BUMN Anda perlu mengembangkan teknologi pengolahan limbah ramah lingkungan dengan anggaran riset terbatas, sementara dua universitas negeri terdekat memiliki laboratorium dan peneliti di bidang tersebut. Langkah paling tepat adalah:",
    options: [
      { id: "a", text: "Menangguhkan riset pengolahan limbah hingga beberapa tahun sampai anggaran pembelian peralatan lab internal cukup." },
      { id: "b", text: "Menggali data penelitian tugas akhir mahasiswa secara informal melalui kontak pribadi tanpa perjanjian HKI tertulis." },
      { id: "c", text: "Menginisiasi joint research bersama universitas mencakup berbagi lab, pendanaan terukur, HKI, dan uji lapangan." },
      { id: "d", text: "Menyerahkan kontrak pengembangan teknologi limbah sepenuhnya ke konsultan luar tanpa keterlibatan insinyur R&D." },
      { id: "e", text: "Mengundang dosen pakar dari kedua universitas mengisi satu sesi seminar wawasan bagi tim R&D memetakan ide awal." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 3, e: 4 },
    discussion:
      "Poin 5 (C): Menerapkan kolaborasi triple-helix antara industri BUMN dan perguruan tinggi secara profesional melalui joint research yang membagi sumber daya lab, pendanaan terukur, tata kelola HKI jelas, dan uji coba lapangan. Poin 4 (E): Membuka jejaring akademik awal yang positif, namun belum menghasilkan program riset bersama yang konkret. Poin 3 (D): Menyerahkan penuh ke luar menghilangkan transfer teknologi ke insinyur internal. Poin 2 (A) & Poin 1 (B): Pasif menunda inovasi atau melanggar etika kekayaan intelektual.",
  },
  {
    id: "bumn26_akhlak_94",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Menyelaraskan Target Penjualan & Kapasitas Operasional)",
    question:
      "Tim penjualan cabang merencanakan promo besar-besaran akhir bulan yang diperkirakan menggandakan volume pengiriman. Sebagai koordinator penjualan, langkah paling kolaboratif sebelum promo diumumkan adalah:",
    options: [
      { id: "a", text: "Segera merilis promo akhir bulan ke publik agar momentum pasar cepat tertangkap lalu operasional menyesuaikan." },
      { id: "b", text: "Menyampaikan pemberitahuan resmi mengenai lonjakan target promo kepada tim operasional pada pagi hari promo mulai." },
      { id: "c", text: "Menurunkan skala target promosi secara sepihak menjadi konservatif agar unit penjualan berjalan tanpa rapat lintas." },
      { id: "d", text: "Duduk bersama tim operasi, gudang, dan CS jauh hari menyelaraskan proyeksi volume, armada, dan rencana cadangan." },
      { id: "e", text: "Mengirim salinan desain materi promo beserta tanggal pelaksanaan lewat surel ke kepala gudang agar jadwal diketahui." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menyelaraskan seluruh rantai nilai internal (penjualan, operasional, gudang, dan layanan pelanggan) jauh hari sebelumnya agar proyeksi volume, kapasitas armada, dan mitigasi cadangan menjamin janji promo 100% terpenuhi. Poin 4 (E): Memberi informasi awal melalui surel sudah membantu, tetapi komunikasi satu arah belum memverifikasi kecukupan kapasitas armada dan gudang. Poin 3 (C): Mengorbankan peluang bisnis demi menghindari koordinasi. Poin 2 (B) & Poin 1 (A): Gagal berkolaborasi antar-fungsi sehingga merisikokan kegagalan pengiriman.",
  },
  {
    id: "bumn26_akhlak_95",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Sinergi Penanganan Tanggap Darurat Bencana Alam)",
    question:
      "Gempa bumi melanda salah satu kabupaten wilayah operasi BUMN Anda. Beberapa BUMN lain, BPBD, dan relawan lokal juga mulai mengirim bantuan logistik yang rawan tumpang tindih di satu posko sementara desa terpencil belum tersentuh. Langkah paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Menyalurkan paket bantuan mandiri di sepanjang jalan utama agar dokumentasi serta atribut perusahaan mudah tampak." },
      { id: "b", text: "Menahan pengiriman bantuan hingga lembaga lain menyelesaikan gelombang pertama agar tidak menumpuk di hari sama." },
      { id: "c", text: "Menyerahkan seluruh logistik bantuan langsung ke satu posko induk terdekat agar distribusi tuntas cepat dan ringkas." },
      { id: "d", text: "Mengoordinasikan rute pengiriman bantuan antar-unit internal perusahaan tanpa menyinkronkan peta posko terpadu BPBD." },
      { id: "e", text: "Bergabung ke posko Satgas BUMN dan BPBD menyinkronkan data kebutuhan riil serta membagi zona hingga desa terpencil." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menggerakkan kolaborasi tanggap darurat terpadu melalui Satgas BUMN dan BPBD daerah untuk menyinkronkan data kebutuhan riil serta membagi zona distribusi secara merata hingga desa terpencil tanpa tumpang tindih. Poin 4 (D): Terkoordinasi rapi di internal perusahaan, namun masih berisiko duplikasi dengan lembaga lain di lapangan. Poin 3 (C) & Poin 2 (B): Kurang efektif menjangkau titik paling membutuhkan secara cepat. Poin 1 (A): Mengutamakan pencitraan di tepi jalan utama bertentangan dengan misi kemanusiaan BUMN.",
  },
  {
    id: "bumn26_akhlak_96",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Dialog Konstruktif Bersama Serikat Pekerja)",
    question:
      "Manajemen berencana menerapkan sistem pemantauan produktivitas berbasis aplikasi lapangan, namun perwakilan serikat pekerja khawatir kebijakan itu memicu beban berlebih tanpa kejelasan aturan lembur. Sebagai perwakilan tim implementasi, langkah terbaik adalah:",
    options: [
      { id: "a", text: "Mengundang serikat pekerja berdialog sejak desain, memaparkan tujuan, menyerap masukan jam kerja, dan sepakati pedoman." },
      { id: "b", text: "Memberlakukan kewajiban pemasangan aplikasi lapangan mulai besok pagi agar target digitalisasi tidak tertunda." },
      { id: "c", text: "Melanjutkan implementasi aplikasi sesuai mandat manajemen karena penentuan alat kerja wewenang operasional." },
      { id: "d", text: "Menerbitkan selebaran resmi serta lembar tanya jawab batas jam kerja tepat pada pekan pertama aplikasi berjalan." },
      { id: "e", text: "Menunda tanpa batas waktu seluruh rencana digitalisasi lapangan demi menghindari gesekan hubungan industrial." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Membangun hubungan industrial yang harmonis dan kolaboratif dengan melibatkan serikat pekerja sejak tahap perancangan sehingga transparansi tujuan, perlindungan jam kerja, dan pedoman bersama disepakati adil. Poin 4 (D): Menyediakan sosialisasi informasi tertulis baik, tetapi terlambat membuka ruang dialog sebelum aplikasi berjalan. Poin 3 (E): Membatalkan digitalisasi tanpa mencari titik temu menghambat kemajuan operasional. Poin 2 (C) & Poin 1 (B): Pendekatan sepihak memicu resistensi luas di lapangan.",
  },
  {
    id: "bumn26_akhlak_97",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Serah Terima Operasi Shift 24/7 Tanpa Celah)",
    question:
      "Di pusat kendali operasional 24/7 BUMN, sering muncul gangguan lanjutan pada awal shift berikutnya karena catatan kendala ringan dari shift sebelumnya hanya disampaikan sekilas secara lisan. Perbaikan paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Mengingatkan operator regu berikutnya agar lebih proaktif menanyakan riwayat gangguan tiap pergantian shift." },
      { id: "b", text: "Menyusun digital handover checklist bersama seluruh regu dan menerapkan briefing lintas shift 10 menit terpadu." },
      { id: "c", text: "Menuliskan catatan singkat kejadian penting pada papan tulis ruang kendali sebagai rujukan visual regu berikut." },
      { id: "d", text: "Membangun catatan log serah terima digital rinci khusus untuk regu shift Anda tanpa menyepakati format lintas regu." },
      { id: "e", text: "Mengusulkan agar pengawas pusat kendali menampung seluruh laporan lisan lalu menyampaikannya ke shift pengganti." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (B): Memperkuat kolaborasi antar-regu shift 24/7 melalui penyusunan digital handover checklist bersama dan briefing lintas shift 10 menit agar status kendala, mitigasi, dan prioritas berpindah tanpa celah. Poin 4 (D): Inisiatif pribadi yang teliti, namun belum menjadi standar kolaboratif bagi seluruh regu. Poin 3 (C): Catatan papan tulis tidak menjamin pembacaan dan konfirmasi pemahaman. Poin 2 (E): Memusatkan semua informasi di satu pengawas memicu bottleneck. Poin 1 (A): Menyalahkan regu berikutnya tidak menyelesaikan akar masalah serah terima.",
  },
  {
    id: "bumn26_akhlak_98",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Apresiasi Terbuka bagi Unit Pendukung Proyek)",
    question:
      "Proyek digitalisasi cabang yang Anda pimpin meraih penghargaan inovasi terbaik perusahaan. Keberhasilan tersebut banyak ditopang kerja senyap tim keuangan, pengadaan, dan infrastruktur TI. Saat diminta menyampaikan sambutan penerimaan penghargaan, sikap paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Memfokuskan sambutan pada kepemimpinan tim inti proyek serta capaian metrik digitalisasi cabang sesuai tema acara." },
      { id: "b", text: "Menyampaikan terima kasih umum kepada seluruh keluarga besar perusahaan tanpa merinci peran unit pendukung proyek." },
      { id: "c", text: "Mengakui terbuka kontribusi tim keuangan, pengadaan, TI, dan cabang dalam sambutan serta mengajak berbagi panggung." },
      { id: "d", text: "Menyampaikan sambutan ringkas tim inti, lalu mengirim pesan terima kasih personal ke beberapa kontak unit pendukung." },
      { id: "e", text: "Meminta panitia mencantumkan daftar nama unit pendukung proyek pada bagian catatan kaki buku profil pemenang." },
    ],
    correct: "c",
    scores: { a: 1, b: 3, c: 5, d: 4, e: 2 },
    discussion:
      "Poin 5 (C): Menumbuhkan budaya kolaborasi yang tulus dan berkelanjutan dengan mengakui secara terbuka peran vital tim keuangan, pengadaan, TI, dan cabang serta mengajak perwakilan lintas unit berbagi panggung apresiasi. Poin 4 (D): Berterima kasih secara personal menunjukkan niat baik, tetapi pengakuan terbuka di forum penghargaan jauh lebih memperkuat semangat sinergi lintas unit. Poin 3 (B), Poin 2 (E), dan Poin 1 (A): Kurang memberi pengakuan proporsional atas kontribusi kolektif.",
  },
  {
    id: "bumn26_akhlak_99",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Penyelarasan Standar Pasca-Integrasi Anak Usaha)",
    question:
      "Dua anak usaha BUMN baru saja digabungkan (merger) untuk memperkuat layanan nasional. Namun masing-masing pihak masih mempertahankan format laporan dan sebutan prosedur lama sehingga komunikasi proyek sering salah paham. Peran terbaik Anda dalam tim integrasi adalah:",
    options: [
      { id: "a", text: "Mengusulkan penerapan penuh format laporan entitas asal Anda karena skala aset dan operasionalnya lebih besar." },
      { id: "b", text: "Memberi kelonggaran masa transisi kedua entitas memakai format masing-masing hingga istilah menyatu alamiah." },
      { id: "c", text: "Menyusun dua versi dokumen laporan berbeda setiap pekan sesuai istilah lama masing-masing pihak demi kenyamanan." },
      { id: "d", text: "Memfasilitasi lokakarya penyelarasan wakil dua entitas memadukan praktik terbaik menjadi satu kamus dan standar." },
      { id: "e", text: "Merancang satu format standar kerja baru secara mandiri yang netral lalu langsung mengajukan pengesahan formalnya." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Mendorong integrasi pasca-merger secara adil dan kolaboratif melalui lokakarya bersama perwakilan kedua entitas untuk menyatukan praktik terbaik menjadi kamus istilah dan standar kerja terpadu. Poin 4 (E): Berniat baik menciptakan format netral, tetapi penyusunan sepihak tanpa partisipasi kedua entitas menurunkan rasa kepemilikan. Poin 3 (C): Duplikasi dua versi laporan tiap pekan tidak efisien. Poin 2 (B) & Poin 1 (A): Memperpanjang faksi lama atau memaksakan dominasi satu pihak.",
  },
  {
    id: "bumn26_akhlak_100",
    type: "Core Values AKHLAK",
    category: "AKHLAK - Kolaboratif (Kemitraan Pemasok untuk Standar K3 & Ramah Lingkungan)",
    question:
      "Beberapa kontraktor pemasok lokal mitra BUMN Anda masih kesulitan memenuhi standar baru keselamatan kerja (K3) dan pengelolaan limbah ramah lingkungan yang menjadi syarat keberlanjutan perusahaan. Sikap paling kolaboratif adalah:",
    options: [
      { id: "a", text: "Mengalihkan kontrak pengadaan bertahap kepada pemasok besar luar negeri yang telah mengantongi sertifikasi K3." },
      { id: "b", text: "Memberi kelonggaran sementara standar K3 dan limbah bagi pemasok lokal dengan harga penawaran paling kompetitif." },
      { id: "c", text: "Menerbitkan surat peringatan kepatuhan berkala sesuai klausul kontrak hingga pemasok menyelesaikan pembenahan." },
      { id: "d", text: "Mengirimkan daftar tautan referensi standar K3 agar pemasok lokal belajar mandiri sebelum dievaluasi tahun depan." },
      { id: "e", text: "Menggandeng HSE internal serta asosiasi membina teknis K3 dan limbah bertahap dengan target jelas agar mitra naik kelas." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Mendorong kolaborasi naik kelas bersama pemasok lokal melalui pembinaan teknis K3 dan pengelolaan limbah bareng tim HSE serta asosiasi industri, sembari menjaga target kepatuhan jelas tanpa menurunkan standar keberlanjutan. Poin 4 (D): Memberi kesempatan belajar dan tenggat evaluasi, namun tanpa pendampingan teknis nyata mitra lokal tetap kesulitan memenuhi standar baru. Poin 3 (C): Pendekatan administratif semata kurang membangun kapabilitas. Poin 2 (A) & Poin 1 (B): Memutus ekosistem lokal atau mengorbankan keselamatan K3 dan lingkungan.",
  },
];
