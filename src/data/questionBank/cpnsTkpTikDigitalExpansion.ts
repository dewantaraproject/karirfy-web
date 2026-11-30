import type { QuestionItem } from "../../types";

/**
 * Ekspansi Wave 3 TKP TIK & Layanan Digital ASN (35 soal berbobot skala 1-5: cpns26_tkp_tik_41 s.d. 75).
 * Melengkapi bank TKP TIK & Layanan Digital dari 40 -> 75 soal (100% target ideal CPNS SKD).
 * Distribusi kunci poin 5 exact 7/7/7/7/7 (A-E), permutasi {1,2,3,4,5}, bebas em/en dash.
 */
export const CPNS_TKP_TIK_DIGITAL_EXPANSION: QuestionItem[] = [
  {
    id: "cpns26_tkp_tik_41",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Perlindungan Data Pribadi Warga (UU PDP No. 27 Tahun 2022)",
    question:
      "Seorang rekan meminta Anda mengirimkan file spreadsheet berisi NIK, nomor telepon, dan alamat lengkap 2.000 penerima bantuan sosial melalui grup obrolan pesan instan pribadi agar ia bisa mengeceknya dari ponsel di rumah. Tindakan paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Langsung mengirim file tersebut ke grup obrolan agar pekerjaan rekan cepat terbantu." },
      { id: "b", text: "Mengirim file tersebut lewat pesan pribadi tanpa enkripsi lalu meminta rekan menghapusnya setelah dibaca." },
      { id: "c", text: "Menolak pengiriman lewat kanal pribadi, menjelaskan kewajiban perlindungan data pribadi (UU PDP), lalu menyediakan akses terbatas berbasis hak akses (role-based) melalui sistem resmi instansi atau data teranonimisasi sesuai kebutuhan kerja." },
      { id: "d", text: "Menolak singkat tanpa memberikan solusi cara lain agar rekan dapat melakukan verifikasi data." },
      { id: "e", text: "Mengunggah file tersebut ke tautan penyimpanan awan publik yang bisa dibuka siapa saja agar mudah diakses." },
    ],
    correct: "c",
    scores: { a: 2, b: 3, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Mematuhi prinsip keamanan dan minimisasi data dalam UU No. 27 Tahun 2022 tentang Perlindungan Data Pribadi sekaligus tetap solutif menyediakan jalur akses resmi berizin atau data teranonimisasi. Poin 4 (D): Patuh keamanan data namun kurang kolaboratif memberi solusi kerja. Poin 3 (B): Pengiriman tanpa enkripsi di kanal pribadi tetap berisiko kebocoran. Poin 2 (A) & Poin 1 (E): Membuka peluang kebocoran massal data pribadi warga.",
  },
  {
    id: "cpns26_tkp_tik_42",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Implementasi Tanda Tangan Elektronik (TTE) Tersertifikasi",
    question:
      "Instansi Anda mulai menerapkan Tanda Tangan Elektronik (TTE) tersertifikasi BSrE untuk mempercepat penerbitan surat keputusan. Seorang pejabat senior mengusulkan agar tetap menempelkan gambar pindaian (scan) tanda tangan basah di dokumen PDF saja karena dianggap lebih cepat. Sikap profesional Anda adalah:",
    options: [
      { id: "a", text: "Langsung menuruti usulan menempelkan gambar tanda tangan basah agar pejabat tidak merasa direpotkan." },
      { id: "b", text: "Menolak dengan nada tinggi bahwa usulan pejabat tersebut ketinggalan zaman." },
      { id: "c", text: "Memakai TTE hanya untuk surat sendiri dan membiarkan pejabat menggunakan gambar scan untuk surat lainnya." },
      { id: "d", text: "Mengirimkan salinan regulasi TTE lewat email tanpa membantu proses aktivasinya." },
      { id: "e", text: "Menjelaskan secara santun keunggulan kekuatan hukum, keaslian kriptografis, dan keamanan anti-pemalsuan TTE tersertifikasi dibanding gambar scan, lalu mendampingi langsung proses aktivasi dan penggunaan TTE beliau." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Mengedukasi dasar keamanan dan kepastian hukum TTE (UU ITE & PP PSTE) dengan sopan serta memberi pendampingan teknis nyata sehingga adopsi SPBE berjalan mulus. Poin 4 (D): Memberi referensi regulasi tetapi kurang membantu hambatan praktis. Poin 3 (C): Membiarkan standar ganda keamanan dokumen. Poin 2 (B): Komunikasi tidak santun. Poin 1 (A): Menggunakan scan tanda tangan yang mudah dipalsukan dan lemah secara hukum.",
  },
  {
    id: "cpns26_tkp_tik_43",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Phishing & Lampiran Berbahaya pada Email Dinas",
    question:
      "Anda menerima surel dinas dari pengirim yang alamat domainnya sedikit berbeda dari domain resmi kementerian, berisi lampiran file berekstensi '.exe' dengan judul 'Pembaruan Skema Tunjangan Pegawai - Segera Buka'. Langkah paling tepat yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Langsung mengunduh dan membuka file tersebut di komputer kantor karena topiknya menyangkut tunjangan." },
      { id: "b", text: "Tidak membuka tautan atau lampiran, menandainya sebagai phishing, segera melaporkan ke tim CSIRT/keamanan siber instansi, dan mengingatkan rekan satu unit agar tidak tertipu surel serupa." },
      { id: "c", text: "Menghapus surel tersebut dari kotak masuk pribadi tanpa melaporkannya ke tim TI." },
      { id: "d", text: "Meneruskan surel lengkap beserta lampirannya ke rekan kerja lain untuk menanyakan apakah surel itu asli." },
      { id: "e", text: "Membuka file tersebut menggunakan ponsel pribadi saja supaya komputer kantor tetap aman." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 4, d: 2, e: 3 },
    discussion:
      "Poin 5 (B): Praktik higiene siber terbaik: tidak mengklik lampiran berbahaya, melaporkan ke tim CSIRT/TI agar domain dapat diblokir secara menyeluruh, serta memperingatkan tim kerja. Poin 4 (C): Melindungi diri sendiri tetapi rekan lain tetap rentan menjadi korban. Poin 3 (E): Membuka malware di perangkat pribadi tetap berbahaya. Poin 2 (D): Meneruskan malware ke rekan lain. Poin 1 (A): Langsung menginfeksi jaringan kantor.",
  },
  {
    id: "cpns26_tkp_tik_44",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Aksesibilitas Layanan Digital bagi Lansia & Disabilitas",
    question:
      "Dinas Anda baru meluncurkan portal pendaftaran layanan bantuan secara 100% daring. Namun, banyak warga lansia dan penyandang disabilitas netra mengeluhkan kesulitan mengisi formulir karena tombol kecil dan tidak ramah pembaca layar (screen reader). Langkah inovatif dan inklusif terbaik Anda adalah:",
    options: [
      { id: "a", text: "Meminta warga lansia dan disabilitas menyuruh tetangga atau calo mengisikan formulirnya." },
      { id: "b", text: "Menutup kembali layanan daring dan kembali ke sistem kertas penuh untuk semua warga." },
      { id: "c", text: "Menyampaikan keluhan warga pada evaluasi tahunan berikutnya saja." },
      { id: "d", text: "Mengusulkan perbaikan aksesibilitas antarmuka portal (kontras tinggi, teks alternatif, dukungan screen reader) kepada tim pengembang sekaligus menyediakan pojok pendampingan berbantuan petugas di loket selama masa transisi." },
      { id: "e", text: "Memasang panduan PDF 20 halaman di beranda situs tanpa mengubah tampilan formulir." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menerapkan prinsip layanan digital inklusif (no one left behind): memperbaiki standar aksesibilitas UI/WCAG di akar masalah sekaligus menyediakan layanan asistensi manusia bagi kelompok rentan. Poin 4 (E): Ada niat membantu namun panduan PDF tidak menyelesaikan hambatan aksesibilitas. Poin 3 (C): Terlalu lambat merespons kebutuhan mendesak. Poin 2 (B): Mundur dari transformasi digital. Poin 1 (A): Mendorong ketergantungan pada calo dan risiko privasi.",
  },
  {
    id: "cpns26_tkp_tik_45",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pemanfaatan AI Generatif secara Etis & Aman",
    question:
      "Untuk mempercepat penyusunan draf ringkasan laporan, seorang rekan berencana menyalin seluruh dokumen rahasia rapat pimpinan beserta data pribadi pegawai ke layanan AI publik gratis di internet. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mengingatkan rekan agar tidak pernah memasukkan data rahasia dinas atau data pribadi ke platform AI publik, menyarankan pemakaian kerangka anonim/umum bila memakai AI sebagai alat bantu bahasa, serta wajib memverifikasi ulang seluruh fakta sebelum finalisasi." },
      { id: "b", text: "Ikut mencoba memasukkan dokumen rahasia lain supaya pekerjaan tim selesai dua kali lebih cepat." },
      { id: "c", text: "Melarang total seluruh penggunaan teknologi AI dalam pekerjaan apa pun meski hanya untuk mengecek tata bahasa umum." },
      { id: "d", text: "Membiarkan saja asalkan rekan tersebut menghapus riwayat obrolannya setelah selesai." },
      { id: "e", text: "Menyarankan rekan mengganti sebagian kecil nama saja sementara angka rahasia tetap dimasukkan." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 4, d: 2, e: 3 },
    discussion:
      "Poin 5 (A): Seimbang antara adaptasi teknologi modern dan tata kelola keamanan informasi: melarang tegas unggah data rahasia/pribadi ke AI publik, memanfaatkan AI sebatas kerangka non-sensitif, dan selalu melakukan verifikasi manusia. Poin 4 (C): Aman terhadap data tetapi terlalu kaku menolak manfaat produktivitas yang aman. Poin 3 (E): Tetap membocorkan informasi sensitif instansi. Poin 2 (D) & Poin 1 (B): Melanggar kerahasiaan jabatan dan UU PDP.",
  },
  {
    id: "cpns26_tkp_tik_46",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Integrasi Data & Penghapusan Duplikasi Input (Satu Data)",
    question:
      "Anda melihat warga harus mengunggah ulang berkas KTP, KK, dan NPWP secara terpisah di tiga aplikasi berbeda milik instansi Anda untuk satu rangkaian pengurusan izin, sehingga menimbulkan keluhan dan data sering tidak sinkron. Gagasan terbaik yang Anda ajukan adalah:",
    options: [
      { id: "a", text: "Mengusulkan integrasi basis data melalui API internal/Single Sign-On sesuai arsitektur SPBE dan prinsip Satu Data sehingga dokumen terverifikasi cukup diunggah sekali dan dipakai lintas layanan." },
      { id: "b", text: "Menambahkan pengumuman besar di halaman depan bahwa warga wajib menyiapkan salinan berkas untuk setiap aplikasi." },
      { id: "c", text: "Membiarkannya karena ketiga aplikasi dikembangkan oleh bidang yang berbeda-beda." },
      { id: "d", text: "Meminta petugas loket mengetik ulang data warga secara manual dari aplikasi pertama ke aplikasi lain." },
      { id: "e", text: "Menghapus fitur unggah berkas tanpa verifikasi identitas apa pun." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 2, d: 4, e: 1 },
    discussion:
      "Poin 5 (A): Mengatasi silo aplikasi sesuai prinsip interoperabilitas SPBE (Perpres No. 95 Tahun 2018) dan Satu Data Indonesia (Perpres No. 39 Tahun 2019), memangkas beban warga dan menjaga konsistensi data. Poin 4 (D): Mengurangi beban warga namun tidak efisien dan rawan salah ketik manual. Poin 3 (B): Membebankan kerumitan birokrasi ke masyarakat. Poin 2 (C): Memelihara ego sektoral. Poin 1 (E): Menghilangkan verifikasi keamanan.",
  },
  {
    id: "cpns26_tkp_tik_47",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Manajemen Cadangan Data (Backup) & Kontinuitas Kerja",
    question:
      "Seluruh rekapitulasi proyek triwulanan di unit Anda selama ini hanya disimpan di satu komputer staf tanpa cadangan. Suatu hari komputer tersebut mulai menunjukkan gejala kerusakan cakram keras (hard disk). Langkah antisipatif terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menunggu sampai komputer benar-benar mati baru mengajukan permintaan perbaikan ke tim TI." },
      { id: "b", text: "Menyalin seluruh dokumen dinas tersebut ke flashdisk pribadi Anda lalu membawanya pulang." },
      { id: "c", text: "Menghapus file lama untuk memperingan kerja komputer tanpa memindahkannya terlebih dahulu." },
      { id: "d", text: "Segera mencadangkan data penting ke repositori server/cloud resmi instansi yang terenkripsi, melapor ke tim TI untuk penggantian perangkat, dan menerapkan jadwal backup berkala serta versi dokumen tim." },
      { id: "e", text: "Mencetak seluruh file ke kertas lalu menyimpannya di lemari arsip." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Cepat memitigasi risiko kehilangan data dinas ke repositori resmi yang aman, memperbaiki perangkat, sekaligus membangun kebiasaan tata kelola backup jangka panjang di tim. Poin 4 (E): Ada upaya penyelamatan informasi tetapi kurang efisien dan sulit diolah ulang secara digital. Poin 3 (C): Berisiko menghapus arsip penting. Poin 2 (B): Menyimpan data dinas di perangkat pribadi rawan hilang/bocor. Poin 1 (A): Membiarkan aset data negara lenyap.",
  },
  {
    id: "cpns26_tkp_tik_48",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Etika Rapat Daring & Kolaborasi Hibrida",
    question:
      "Anda memimpin rapat koordinasi daring lintas kabupaten yang diikuti 40 peserta. Di awal rapat, beberapa peserta lupa mematikan mikrofon sehingga terdengar kebisingan, sementara tautan rapat ternyata ikut dibagikan ke pihak luar yang tidak diundang. Tindakan sigap Anda sebagai tuan rumah (host) adalah:",
    options: [
      { id: "a", text: "Langsung mengakhiri rapat secara sepihak dan menjadwalkan ulang bulan depan." },
      { id: "b", text: "Membiarkan kebisingan dan peserta tidak dikenal tetap berada di ruang rapat agar tidak terkesan kasar." },
      { id: "c", text: "Mengaktifkan fitur mute massal secara sopan, memverifikasi dan mengeluarkan peserta tanpa izin lewat fitur ruang tunggu (waiting room), mengunci ruang rapat untuk mencegah gangguan lanjutan, lalu melanjutkan agenda tertib." },
      { id: "d", text: "Meminta satu per satu peserta mematikan mikrofon lewat obrolan teks tanpa menertibkan peserta tak dikenal." },
      { id: "e", text: "Memarahi seluruh peserta rapat karena tidak tertib memakai aplikasi pertemuan daring." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Penguasaan fitur keamanan rapat daring (waiting room, mute all, lock meeting) yang profesional sekaligus menjaga kelancaran rapat dan kerahasiaan pembahasan dinas. Poin 4 (D): Menjaga kesopanan namun membiarkan risiko kebocoran dari pihak luar. Poin 3 (E): Tidak profesional. Poin 2 (A): Menunda pekerjaan penting tanpa upaya mitigasi. Poin 1 (B): Mengabaikan keamanan rapat dinas.",
  },
  {
    id: "cpns26_tkp_tik_49",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penggunaan Perangkat Lunak Legal & Pembaruan Keamanan",
    question:
      "Untuk mengedit video sosialisasi layanan publik, seorang rekan menyarankan mengunduh perangkat lunak bajakan (crack) dari situs tidak resmi agar tidak perlu menunggu pengadaan lisensi kantor. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Langsung memasang perangkat lunak bajakan itu di komputer kantor agar video cepat tayang." },
      { id: "b", text: "Menyarankan rekan memasangnya di laptop pribadi saja lalu menyambungkannya ke jaringan kantor." },
      { id: "c", text: "Menunda pembuatan video tanpa batas waktu sampai anggaran lisensi tahun depan turun." },
      { id: "d", text: "Melaporkan niat rekan itu kepada pimpinan tanpa memberikan alternatif alat produksi video." },
      { id: "e", text: "Menolak penggunaan perangkat lunak bajakan karena melanggar hak cipta dan membawa risiko tinggi malware/ransomware, lalu memanfaatkan aplikasi resmi open-source atau lisensi legal instansi sambil mengusulkan kebutuhan lisensi secara prosedural." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Patuh hukum hak kekayaan intelektual (UU Hak Cipta) dan keamanan siber (software crack adalah vektor utama ransomware), sekaligus solutif memakai perangkat lunak legal/open-source agar tugas tetap tuntas. Poin 4 (D): Patuh aturan tetapi belum menawarkan solusi kerja. Poin 3 (C): Menghambat produktivitas. Poin 2 (B) & Poin 1 (A): Melanggar hukum dan mengancam keamanan jaringan instansi.",
  },
  {
    id: "cpns26_tkp_tik_50",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Transparansi Pelacakan Status Berkas (Tracking Real-Time)",
    question:
      "Warga sering datang bolak-balik ke kantor atau menelepon terus-menerus hanya untuk menanyakan apakah berkas perizinan mereka sudah selesai diproses atau masih tertahan di meja verifikasi. Solusi berbasis TIK paling tepat untuk meningkatkan kualitas layanan adalah:",
    options: [
      { id: "a", text: "Mematikan nomor telepon pengaduan agar petugas bisa bekerja lebih tenang." },
      { id: "b", text: "Mengusulkan fitur pelacakan status berkas real-time berbasis nomor registrasi/QR code disertai notifikasi otomatis (WhatsApp/email resmi) pada setiap tahapan pemrosesan." },
      { id: "c", text: "Meminta warga datang menanyakan status berkas satu bulan setelah pengajuan saja." },
      { id: "d", text: "Memperbarui papan tulis manual di lobi kantor setiap hari Jumat sore." },
      { id: "e", text: "Menjawab setiap telepon dengan jawaban seragam bahwa berkas sedang dalam proses tanpa mengecek sistem." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 2, d: 4, e: 3 },
    discussion:
      "Poin 5 (B): Menerapkan keterbukaan status layanan berbasis digital (tracking & notifikasi otomatis) yang memangkas biaya/waktu warga, menekan beban pertanyaan berulang petugas, dan menutup celah percaloan. Poin 4 (D): Ada niat transparansi namun manual, lambat, dan tetap memaksa warga datang. Poin 3 (E): Tidak informatif. Poin 2 (C) & Poin 1 (A): Menurunkan kualitas pelayanan publik.",
  },
  {
    id: "cpns26_tkp_tik_51",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Menjaga Keamanan Perangkat Saat Kerja di Ruang Publik",
    question:
      "Saat sedang dinas luar kota, Anda perlu segera meninjau dokumen keuangan instansi dari laptop dinas di sebuah kafe yang menyediakan Wi-Fi publik gratis tanpa kata sandi. Tindakan keamanan digital paling tepat yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Langsung menyambung ke Wi-Fi gratis kafe tersebut dan membuka seluruh portal keuangan tanpa pengaman." },
      { id: "b", text: "Menyuruh rekan lain membacakan isi dokumen keuangan lewat sambungan suara speaker ponsel di tengah kafe." },
      { id: "c", text: "Menunda pekerjaan penting tersebut hingga kembali ke kantor tiga hari lagi." },
      { id: "d", text: "Memakai Wi-Fi gratis kafe tetapi memilih duduk di sudut ruangan." },
      { id: "e", text: "Menggunakan tethering seluler pribadi yang terenkripsi serta VPN resmi instansi, memakai pelindung layar/posisi duduk aman dari intipan, dan mengunci layar setiap kali meninggalkan laptop." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Penerapan keamanan siber menyeluruh saat mobilitas kerja (jaringan seluler + VPN resmi menghindari penyadapan man-in-the-middle pada Wi-Fi publik, ditambah keamanan fisik layar). Poin 4 (D): Menjaga privasi visual namun jaringan tetap rentan penyadapan. Poin 3 (C): Mengorbankan ketepatan waktu tugas padahal ada cara aman. Poin 2 (B) & Poin 1 (A): Membuka kerentanan kebocoran data keuangan negara.",
  },
  {
    id: "cpns26_tkp_tik_52",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Kolaborasi Dokumen Awan & Pengendalian Versi",
    question:
      "Tim Anda beranggotakan enam orang sedang menyusun laporan tahunan. Selama ini setiap anggota mengirim file Word lewat email dengan nama 'Final_revisi_v2_fix' sehingga banyak bagian tertimpa dan waktu habis untuk menggabungkan ulang. Langkah perbaikan alur kerja paling efektif adalah:",
    options: [
      { id: "a", text: "Menunjuk satu orang saja yang mengetik ulang seluruh laporan sementara lima orang lainnya menonton." },
      { id: "b", text: "Menginisiasi pemakaian ruang kerja dokumen kolaboratif resmi instansi (cloud workspace) dengan struktur bab jelas, aturan penamaan berkas standar, dan fitur riwayat versi (version history) serta komentar." },
      { id: "c", text: "Meminta semua anggota tetap mengirim lewat email tetapi wajib menambahkan jam pengiriman pada nama file." },
      { id: "d", text: "Membiarkan cara lama berjalan karena semua anggota sudah terbiasa memakai email." },
      { id: "e", text: "Membagi laporan lewat grup obrolan pribadi tanpa pembatasan hak sunting." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Mendorong efisiensi kolaborasi modern lewat satu sumber kebenaran dokumen (single source of truth), riwayat perubahan teraudit, dan mengurangi kesalahan penggabungan manual. Poin 4 (C): Sedikit merapikan penamaan namun tidak menghilangkan duplikasi versi. Poin 3 (D): Enggan beradaptasi. Poin 2 (A): Tidak efisien dan menghambat kerja tim. Poin 1 (E): Rawan bocor dan kacau.",
  },
  {
    id: "cpns26_tkp_tik_53",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Otomasi Laporan Berulang dengan Spreadsheet/Skrip",
    question:
      "Setiap hari Jumat, Anda menghabiskan empat jam menyalin dan menjumlahkan data kehadiran dari 12 lembar kerja terpisah secara manual sehingga rawan salah hitung. Upaya peningkatan kinerja berbasis TIK paling tepat adalah:",
    options: [
      { id: "a", text: "Merancang template spreadsheet terstandardisasi dengan rumus otomatis/validasi data (seperti XLOOKUP/QUERY/Pivot), menguji akurasinya pada data uji, lalu membagikan template dan panduan singkatnya kepada tim." },
      { id: "b", text: "Meminta atasan menambah satu staf baru khusus untuk membantu menyalin angka setiap Jumat." },
      { id: "c", text: "Tetap menyalin secara manual tetapi mengerjakannya sambil lembur di akhir pekan." },
      { id: "d", text: "Membuat rumus otomatis untuk pemakaian pribadi tanpa pernah mendokumentasikannya bagi rekan pengganti." },
      { id: "e", text: "Mengira-ngira angka rekap mingguan agar selesai dalam sepuluh menit." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 2, d: 4, e: 1 },
    discussion:
      "Poin 5 (A): Memanfaatkan otomasi sederhana yang tervalidasi untuk meningkatkan akurasi dan kecepatan sekaligus mendokumentasikannya agar menjadi aset keberlanjutan unit kerja. Poin 4 (D): Adaptif secara individu namun menciptakan ketergantungan pada satu orang. Poin 3 (B): Pemborosan sumber daya. Poin 2 (C): Tidak efisien dan rawan galat manusia. Poin 1 (E): Memanipulasi data.",
  },
  {
    id: "cpns26_tkp_tik_54",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penanganan Insiden Kebocoran Data / Salah Kirim",
    question:
      "Anda baru menyadari seorang staf di unit Anda tanpa sengaja melampirkan file berisi data sensitif wajib pajak pada balasan surel kepada pihak luar yang tidak berhak. Tindakan tanggap insiden paling tepat sesuai tata kelola keamanan informasi adalah:",
    options: [
      { id: "a", text: "Menghapus surel tersebut dari folder 'Terkirim' lalu berpura-pura insiden tidak pernah terjadi." },
      { id: "b", text: "Menyalahkan staf tersebut di depan seluruh ruangan tanpa menghubungi penerima surel." },
      { id: "c", text: "Segera melaporkan insiden kepada pimpinan dan tim keamanan siber/PPID (sesuai tenggat notifikasi insiden UU PDP), menghubungi penerima secara resmi meminta penghapusan berkas dan konfirmasi tertulis, serta mengevaluasi kontrol kirim surel." },
      { id: "d", text: "Cukup mengirim surel susulan singkat meminta penerima mengabaikan lampiran sebelumnya tanpa melapor ke pimpinan." },
      { id: "e", text: "Menunggu apakah penerima surel menyebarkan data tersebut atau tidak baru mengambil tindakan." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Transparan dan taat prosedur respons insiden data pribadi (UU No. 27 Tahun 2022 mewajibkan notifikasi kegagalan perlindungan data paling lambat 3x24 jam), segera memitigasi risiko di penerima, serta memperbaiki SOP pencegahannya. Poin 4 (D): Ada mitigasi langsung tetapi menutupi insiden dari pimpinan/tim keamanan. Poin 3 (E): Menunda respons memperbesar dampak. Poin 2 (B) & Poin 1 (A): Tidak bertanggung jawab dan melanggar hukum PDP.",
  },
  {
    id: "cpns26_tkp_tik_55",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Autentikasi Multi-Faktor (MFA) pada Sistem Pemerintahan",
    question:
      "Tim TI mewajibkan aktivasi Autentikasi Multi-Faktor (MFA/OTP) untuk seluruh akun aplikasi keuangan dan kepegawaian ASN. Beberapa rekan mengeluh langkah masuk menjadi lebih lama beberapa detik dan meminta fitur itu dimatikan. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Ikut menandatangani petisi penolakan MFA agar proses masuk aplikasi lebih cepat." },
      { id: "b", text: "Menjelaskan bahwa beberapa detik tambahan untuk MFA jauh lebih kecil dibanding risiko pembobolan akun dan penyalahgunaan data negara, mengaktifkannya lebih dulu, serta membantu rekan memasang aplikasi autentikator." },
      { id: "c", text: "Mengaktifkan MFA untuk akun sendiri tanpa ikut menanggapi keluhan rekan." },
      { id: "d", text: "Mengaktifkan MFA lalu menulis kode pemulihannya di kertas tempel pada layar monitor." },
      { id: "e", text: "Meminta tim TI mematikan MFA khusus bagi pegawai yang sudah berpengalaman." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 4, d: 2, e: 3 },
    discussion:
      "Poin 5 (B): Menjadi teladan kesadaran keamanan siber (cyber awareness), memahami keseimbangan kemudahan vs keamanan, dan aktif membantu rekan mengatasi hambatan teknis aktivasi MFA. Poin 4 (C): Patuh secara pribadi tetapi kurang berperan sebagai agen perubahan. Poin 3 (E): Pengecualian justru membuka celah peretasan akun berhak akses tinggi. Poin 2 (D): Menempel kode pemulihan di monitor menggagalkan fungsi keamanan. Poin 1 (A): Menolak pengamanan kritis.",
  },
  {
    id: "cpns26_tkp_tik_56",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Standar Penamaan & Pengarsipan Digital Terstruktur",
    question:
      "Saat Anda diminta mencari salinan surat perjanjian kerja sama dua tahun lalu di folder bersama kantor, Anda menemukan ribuan file bercampur tanpa folder tahun dengan nama acak seperti 'scan001.pdf' dan 'baru_banget.pdf'. Inisiatif perbaikan berkelanjutan yang tepat adalah:",
    options: [
      { id: "a", text: "Menutup folder bersama lalu mengatakan kepada pimpinan bahwa dokumennya sudah hilang." },
      { id: "b", text: "Setelah menemukan dokumen yang diminta, segera mengusulkan struktur taksonomi folder (Tahun/Kategori/Kode Klasifikasi) dan standar penamaan berkas baku ke unit, lalu mengoordinasikan penataan bertahap bersama tim." },
      { id: "c", text: "Hanya mengganti nama file yang Anda cari saja lalu membiarkan ribuan file lain tetap acak." },
      { id: "d", text: "Menghapus semua file yang namanya tidak jelas agar kapasitas penyimpanan kembali lega." },
      { id: "e", text: "Memindahkan seluruh isi folder ke lokasi baru diam-diam tanpa memberi tahu rekan lain." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 4, d: 2, e: 3 },
    discussion:
      "Poin 5 (B): Menyelesaikan kebutuhan mendesak sekaligus memperbaiki tata kelola arsip digital secara sistemik dan terkoordinasi agar seluruh tim cepat menemukan dokumen di masa depan. Poin 4 (C): Menyelesaikan tugas sendiri tetapi membiarkan masalah berulang. Poin 3 (E): Memindahkan tanpa koordinasi memecah tautan kerja rekan. Poin 2 (D): Berisiko memusnahkan arsip negara. Poin 1 (A): Menyerah dan tidak jujur.",
  },
  {
    id: "cpns26_tkp_tik_57",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Validasi Kualitas Data Sebelum Publikasi Dasbor Publik",
    question:
      "Menjelang peluncuran dasbor data terbuka (open data) daerah kepada publik, Anda menemukan satu kolom angka kemiskinan kecamatan mengalami salah koma desimal sehingga angkanya tampak sepuluh kali lebih besar dari data resmi BPS. Langkah paling bertanggung jawab adalah:",
    options: [
      { id: "a", text: "Segera menahan publikasi dataset terkait, memverifikasi sumber data mentah dan rumus ETL bersama tim data serta BPS, memperbaiki galat sebelum rilis, dan menambahkan pemeriksaan validasi rentang otomatis." },
      { id: "b", text: "Tetap meluncurkan dasbor tepat waktu karena kesalahan satu kecamatan dianggap kecil dan bisa diperbaiki bulan depan." },
      { id: "c", text: "Menghapus baris kecamatan tersebut saja agar angka tidak terlihat aneh saat presentasi pimpinan." },
      { id: "d", text: "Mengubah angka tersebut secara manual tanpa mencari penyebab kesalahan pada alur impor data." },
      { id: "e", text: "Membiarkannya karena yang menyiapkan dataset adalah bidang lain." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Menjaga kredibilitas data publik (prinsip akurasi Satu Data), menelusuri akar masalah teknis pada pipa data, dan memasang pagar validasi otomatis agar kesalahan serupa tidak terulang. Poin 4 (D): Memperbaiki tampilan sementara tetapi gagal mengatasi akar kesalahan di alur data. Poin 3 (E): Ego sektoral. Poin 2 (B): Merilis informasi menyesatkan ke publik. Poin 1 (C): Memanipulasi kelengkapan data wilayah.",
  },
  {
    id: "cpns26_tkp_tik_58",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Edukasi Warga Tentang Kanal Layanan Resmi vs Situs Tiruan",
    question:
      "Beberapa warga melapor nyaris tertipu situs tiruan (phishing website) yang tampilannya mirip portal pendaftaran layanan instansi Anda dan meminta transfer biaya ke rekening pribadi. Respons cepat dan menyeluruh yang Anda usulkan adalah:",
    options: [
      { id: "a", text: "Menyatakan bahwa hal itu sepenuhnya tanggung jawab warga sendiri yang kurang teliti." },
      { id: "b", text: "Menghapus sementara situs resmi instansi agar tidak bisa ditiru lagi." },
      { id: "c", text: "Memasang peringatan kecil di bagian paling bawah situs resmi tanpa menyebarkannya ke media sosial." },
      { id: "d", text: "Menjawab secara pribadi kepada warga yang melapor saja bahwa situs tersebut palsu." },
      { id: "e", text: "Segera melaporkan domain tiruan tersebut ke tim CSIRT/Komdigi untuk pemblokiran (takedown), merilis peringatan publik jelas melalui semua kanal resmi tentang ciri domain '.go.id' dan mekanisme pembayaran sah, serta menginformasikan petugas loket." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 4, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Melindungi masyarakat luas secara proaktif lewat dua jalur sekaligus: penindakan teknis pemblokiran situs palsu dan edukasi literasi digital yang cepat di seluruh kanal komunikasi resmi. Poin 4 (C): Ada peringatan tetapi jangkauannya terlalu sempit. Poin 3 (D): Hanya menolong pelapor tanpa mencegah korban baru. Poin 2 (B) & Poin 1 (A): Merugikan masyarakat.",
  },
  {
    id: "cpns26_tkp_tik_59",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pemilihan Metode Digitalisasi yang Efektif Biaya",
    question:
      "Unit kerja Anda ingin meningkatkan kecepatan pengisian survei kepuasan masyarakat. Seorang vendor menawarkan pembangunan aplikasi mobile baru berbiaya ratusan juta rupiah, padahal layanan yang sama bisa dijalankan optimal lewat formulir web responsif dan QR code terintegrasi situs resmi. Sikap bijak Anda adalah:",
    options: [
      { id: "a", text: "Langsung menyetujui pembuatan aplikasi mobile mahal agar unit terlihat canggih dan anggaran terserap." },
      { id: "b", text: "Menolak seluruh bentuk survei digital dan kembali mencetak ribuan lembar kuesioner kertas." },
      { id: "c", text: "Menyarankan membeli aplikasi vendor tersebut tetapi tanpa fitur analisis data." },
      { id: "d", text: "Menyajikan perbandingan biaya, kemudahan akses warga tanpa perlu unduh aplikasi, serta kesesuaian dengan moratorium aplikasi parsial SPBE, lalu merekomendasikan solusi formulir web responsif QR code yang hemat dan terintegrasi." },
      { id: "e", text: "Menyerahkan keputusan sepenuhnya kepada vendor karena mereka dianggap lebih ahli TI." },
    ],
    correct: "d",
    scores: { a: 1, b: 3, c: 2, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Selaras dengan kebijakan efisiensi SPBE nasional (mencegah proliferasi aplikasi baru yang tidak perlu), berpihak pada kemudahan warga (tidak perlu instal banyak aplikasi), dan menghemat anggaran negara secara rasional. Poin 4 (E): Terbuka pada masukan ahli tetapi berisiko bias komersial. Poin 3 (B): Mundur dari digitalisasi. Poin 2 (C) & Poin 1 (A): Pemborosan anggaran dan menambah fragmentasi aplikasi.",
  },
  {
    id: "cpns26_tkp_tik_60",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Etika Komunikasi Cepat pada Kanal Layanan Pengaduan Daring",
    question:
      "Sebagai admin layanan pengaduan daring (SP4N-LAPOR! / chat resmi instansi), Anda menerima pesan beruntun dengan huruf kapital dan nada marah dari warga yang mengeluhkan keterlambatan pencetakan dokumennya. Respons profesional Anda adalah:",
    options: [
      { id: "a", text: "Membalas dengan huruf kapital juga agar warga mengerti bahwa petugas sedang sibuk." },
      { id: "b", text: "Memblokir nomor warga tersebut karena dianggap tidak sopan." },
      { id: "c", text: "Tetap tenang dan empatik, meminta nomor registrasi berkas untuk mengecek status di sistem secara langsung, menyampaikan permohonan maaf atas ketidaknyamanan serta estimasi penyelesaian yang jelas, dan memantau tindak lanjutnya hingga tuntas." },
      { id: "d", text: "Mengirim balasan otomatis standar bahwa laporan sudah diterima tanpa mengecek berkas yang dimaksud." },
      { id: "e", text: "Membiarkan pesan tidak dibalas selama beberapa hari sampai emosi warga mereda sendiri." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menggabungkan kecerdasan emosional pelayanan publik dengan pemanfaatan sistem pelacakan digital untuk memberi kepastian solusi nyata kepada warga. Poin 4 (D): Sopan tetapi belum menyelesaikan masalah riil pemohon. Poin 3 (E): Melanggar standar waktu respons layanan (SLA). Poin 2 (A) & Poin 1 (B): Tidak profesional dan merusak citra instansi.",
  },
  {
    id: "cpns26_tkp_tik_61",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Kepatuhan Kebijakan Penguncian Layar & Meja Bersih",
    question:
      "Saat meninggalkan meja kerja selama 15 menit untuk rapat singkat, Anda melihat komputer rekan di sebelah Anda masih menyala dalam keadaan masuk ke aplikasi penganggaran dan tidak terkunci, padahal beberapa tamu eksternal melintas di koridor. Tindakan paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Membiarkannya terbuka karena Anda tidak ingin menyentuh komputer milik orang lain." },
      { id: "b", text: "Memanfaatkan kesempatan untuk melihat-lihat rincian anggaran bidang rekan tersebut." },
      { id: "c", text: "Langsung mencabut kabel listrik komputernya agar layarnya mati seketika." },
      { id: "d", text: "Segera mengunci layar komputer tersebut (Win+L / Ctrl+Cmd+Q) tanpa membuka data apa pun, lalu mengingatkan rekan secara santun saat ia kembali tentang kebijakan penguncian layar otomatis dan keamanan akses." },
      { id: "e", text: "Melaporkan kecerobohan rekan itu secara terbuka di grup kantor disertai foto mejanya." },
    ],
    correct: "d",
    scores: { a: 3, b: 1, c: 2, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Langsung menutup celah keamanan fisik/akses tanpa melanggar privasi atau merusak pekerjaan yang belum tersimpan, disertai pengingat konstruktif tentang budaya keamanan informasi (clean desk & screen lock policy). Poin 4 (E): Berniat menegakkan disiplin tetapi mempermalukan di ruang publik. Poin 3 (A): Membiarkan risiko akses ilegal. Poin 2 (C): Mencabut listrik berisiko merusak file dan perangkat. Poin 1 (B): Mengintip data tanpa hak.",
  },
  {
    id: "cpns26_tkp_tik_62",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Uji Coba Pengguna (UAT) Sebelum Peluncuran Aplikasi Baru",
    question:
      "Instansi Anda akan meluncurkan pembaruan besar aplikasi perizinan daring pada Senin depan. Sebagai perwakilan pengguna operasional dalam sesi User Acceptance Testing (UAT), Anda menemukan tombol unggah dokumen sering gagal pada peramban ponsel yang paling banyak dipakai warga. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Tetap menandatangani berita acara lulus uji supaya jadwal peluncuran seremonial tidak mundur." },
      { id: "b", text: "Menyuruh warga lewat pengumuman nanti agar membeli ponsel tipe tertentu saja." },
      { id: "c", text: "Mendokumentasikan langkah reproduksi bug, tangkapan layar, dan jenis peramban secara rinci ke tim pengembang, merekomendasikan perbaikan kritis sebelum rilis publik, serta membantu uji ulang pascaperbaikan." },
      { id: "d", text: "Hanya menyampaikan secara lisan di akhir rapat bahwa aplikasi kadang bermasalah di ponsel." },
      { id: "e", text: "Tidak ikut memberi masukan karena merasa urusan teknis sepenuhnya tanggung jawab vendor." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menjalankan peran UAT secara disiplin dan berbasis bukti teknis yang mudah direproduksi pengembang sehingga layanan publik yang dirilis benar-benar siap pakai, bukan sekadar seremoni. Poin 4 (D): Melapor namun kurang detail untuk perbaikan cepat. Poin 3 (E): Lepas tanggung jawab sebagai pemilik proses bisnis. Poin 2 (B) & Poin 1 (A): Mengorbankan pengalaman dan hak layanan masyarakat.",
  },
  {
    id: "cpns26_tkp_tik_63",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Literasi Verifikasi Sumber Sebelum Berbagi Informasi Kerja",
    question:
      "Beredar dokumen PDF di grup antar-ASN yang disebut sebagai 'draf aturan baru pemotongan tunjangan kinerja' tanpa nomor surat resmi dan tanpa sumber tautan portal JDIH/kementerian. Beberapa rekan panik dan hendak meneruskannya ke grup unit masing-masing. Sikap bijak Anda adalah:",
    options: [
      { id: "a", text: "Segera meneruskannya ke semua grup kantor agar pegawai bisa bersiap lebih awal." },
      { id: "b", text: "Menahan penyebaran pesan, mengecek keabsahan regulasi langsung melalui portal resmi JDIH dan kanal resmi instansi terkait, lalu membagikan hasil verifikasi fakta kepada rekan agar tidak terjadi kepanikan akibat hoaks." },
      { id: "c", text: "Tidak ikut meneruskan pesan tetapi membiarkan rekan lain menyebarkannya ke mana-mana." },
      { id: "d", text: "Mengomentari bahwa pemerintah memang selalu membuat aturan mendadak tanpa mengecek kebenarannya." },
      { id: "e", text: "Mengubah sedikit judul file PDF itu sebelum dibagikan agar terlihat seperti sekadar bahan diskusi." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 1, e: 3 },
    discussion:
      "Poin 5 (B): Mempraktikkan prinsip saring sebelum sharing berbasis sumber resmi (JDIH/situs kementerian) sekaligus menenangkan lingkungan kerja dari kegaduhan misinformasi. Poin 4 (C): Bijak secara pribadi namun belum membantu mencegah penyebaran hoaks di unit. Poin 3 (E): Tetap menyebarkan dokumen tidak terverifikasi. Poin 2 (A) & Poin 1 (D): Menyebarkan kepanikan dan prasangka tanpa fakta.",
  },
  {
    id: "cpns26_tkp_tik_64",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pemanfaatan Analitik Data untuk Jam Puncak Antrean",
    question:
      "Dari data log antrean digital selama tiga bulan terakhir, Anda melihat lonjakan antrean selalu terjadi setiap hari Senin dan Kamis pukul 09.00-11.00, sedangkan loket sepi di atas pukul 13.00. Rekomendasi berbasis data paling tepat yang Anda sampaikan ke kepala layanan adalah:",
    options: [
      { id: "a", text: "Mengusulkan penyesuaian jadwal piket petugas loket lebih padat di jam puncak, membuka slot janji temu daring terjadwal untuk meratakan beban kunjungan ke sesi siang, dan menampilkan indikator jam lengang bagi warga." },
      { id: "b", text: "Menutup layanan setiap Senin dan Kamis pagi agar antrean tidak terlihat menumpuk." },
      { id: "c", text: "Menyimpan data log tersebut sebagai lampiran laporan akhir tahun saja tanpa analisis." },
      { id: "d", text: "Meminta petugas loket bekerja lebih cepat tanpa mengubah pengaturan jadwal atau kuota daring." },
      { id: "e", text: "Membatasi kuota pemohon menjadi separuhnya setiap hari Senin dan Kamis." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (A): Mengubah data operasional digital menjadi kebijakan berbasis bukti (data-driven public service) yang mengurai antrean secara cerdas tanpa mengurangi kapasitas pelayanan warga. Poin 4 (D): Menekan beban petugas tanpa solusi sistemik. Poin 3 (C): Data tidak dimanfaatkan untuk perbaikan layanan. Poin 2 (E) & Poin 1 (B): Mengurangi akses layanan publik.",
  },
  {
    id: "cpns26_tkp_tik_65",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pengelolaan Hak Akses Pegawai Mutasi/Pensiun",
    question:
      "Sebagai admin aplikasi internal unit, Anda mengetahui dua pegawai sudah mutasi ke instansi lain sejak dua minggu lalu, tetapi akun administrator mereka pada sistem layanan unit Anda ternyata masih aktif. Langkah paling tepat yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Membiarkan akun mereka tetap aktif untuk berjaga-jaga bila suatu saat perlu dimintai bantuan." },
      { id: "b", text: "Mengganti nama akun mereka untuk dipakai oleh pegawai baru agar tidak repot membuat akun baru." },
      { id: "c", text: "Menunggu surat permintaan penonaktifan resmi dari pegawai yang sudah mutasi tersebut." },
      { id: "d", text: "Segera menonaktifkan atau mencabut hak akses akun tersebut sesuai SOP offboarding TI berdasarkan SK mutasi, memastikan arsip log aktivitas tetap terjaga, dan menyelaraskan prosedur koordinasi rutin dengan bagian kepegawaian." },
      { id: "e", text: "Menghapus seluruh riwayat data dan catatan log kerja yang pernah dibuat kedua pegawai tersebut." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menerapkan prinsip least privilege dan tata kelola siklus hidup akun (IAM offboarding) sambil mempertahankan jejak audit (audit trail) serta memperbaiki alur koordinasi dengan HR/kepegawaian. Poin 4 (E): Mencabut akses tetapi menghapus riwayat log melanggar ketentuan jejak audit. Poin 3 (C): Pasif membiarkan celah keamanan. Poin 2 (B): Berbagi akun merusak akuntabilitas audit. Poin 1 (A): Celah risiko kebocoran/penyalahgunaan akses eksternal.",
  },
  {
    id: "cpns26_tkp_tik_66",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Komunikasi Visual Infografis Kebijakan untuk Masyarakat",
    question:
      "Instansi Anda menerbitkan petunjuk teknis baru layanan publik setebal 45 halaman berbahasa hukum kaku yang sulit dipahami masyarakat awam, sehingga banyak warga salah melengkapi berkas. Upaya komunikasi digital paling efektif yang Anda gagas adalah:",
    options: [
      { id: "a", text: "Menyuruh warga membaca ulang dokumen 45 halaman tersebut dengan teliti sebelum datang." },
      { id: "b", text: "Menyusun infografis alur ringkas, daftar periksa (checklist) syarat, dan video pendek 60 detik berbahasa sederhana dengan tetap mencantumkan tautan dokumen peraturan lengkap di kanal digital resmi instansi." },
      { id: "c", text: "Mengunggah tangkapan layar halaman daftar isi peraturan tersebut ke media sosial." },
      { id: "d", text: "Meringkas aturan menjadi satu kalimat umum tanpa mencantumkan syarat berkasnya." },
      { id: "e", text: "Hanya menjelaskan aturan baru tersebut jika warga menelepon kantor." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 4, d: 3, e: 2 },
    discussion:
      "Poin 5 (B): Memanfaatkan media komunikasi digital ramah warga (infografis, checklist, video singkat) tanpa mengorbankan akurasi hukum karena tetap menautkan naskah peraturan resmi. Poin 4 (C): Ada niat berbagi informasi tetapi masih sulit dipahami warga. Poin 3 (D): Terlalu dangkal sehingga tetap memicu salah berkas. Poin 2 (E) & Poin 1 (A): Tidak proaktif melayani informasi publik.",
  },
  {
    id: "cpns26_tkp_tik_67",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Etika Penggunaan Media Sosial Selama Jam Kerja",
    question:
      "Anda mendapati seorang rekan di loket pelayanan sering membuka siaran langsung (live streaming) media sosial pribadi di meja kerjanya sambil melayani warga sehingga wajah pemohon dan berkas kependudukan sempat terekam kamera. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Ikut melambaikan tangan ke kamera rekan Anda agar suasana loket terlihat santai." },
      { id: "b", text: "Membiarkannya saja karena ia tidak mengurangi jumlah berkas yang selesai." },
      { id: "c", text: "Mengingatkannya secara langsung dan santun agar segera menghentikan siaran demi melindungi privasi data warga (UU PDP) dan menjaga profesionalisme layanan, serta melaporkan kepada koordinator loket untuk penegasan aturan." },
      { id: "d", text: "Melaporkan ke koordinator loket di akhir hari tanpa menghentikan perekaman yang sedang berlangsung." },
      { id: "e", text: "Merekam balik perbuatannya lalu mengunggahnya ke media sosial agar mendapat perhatian pimpinan." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Segera menghentikan potensi kebocoran data pribadi warga di ruang layanan secara santun dan prosedural, lalu memastikan pencegahan berulang melalui koordinator loket. Poin 4 (D): Patuh pelaporan namun membiarkan data warga terekam sepanjang hari. Poin 3 (E): Justru menyebarkan rekaman ruang pelayanan ke publik. Poin 2 (B) & Poin 1 (A): Mengabaikan privasi warga dan etika ASN.",
  },
  {
    id: "cpns26_tkp_tik_68",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Memelihara Aset Perangkat Keras Dinas",
    question:
      "Laptop dinas yang Anda gunakan mulai sering panas berlebih dan baterai cepat habis, sementara ada pembaruan sistem operasi wajib dari tim TI yang muncul tiap hari. Tindakan paling bertanggung jawab terhadap fasilitas TIK negara adalah:",
    options: [
      { id: "a", text: "Menunda terus pembaruan sistem keamanan dan membiarkan laptop dipakai sampai rusak total agar diganti baru." },
      { id: "b", text: "Membongkar sendiri laptop dinas atau membawanya ke tukang servis pinggir jalan tanpa melapor ke bagian aset." },
      { id: "c", text: "Menukar laptop tersebut diam-diam dengan laptop rekan lain yang sedang cuti." },
      { id: "d", text: "Mencadangkan data kerja terlebih dahulu, menjalankan pembaruan sistem keamanan resmi, serta melaporkan kondisi perangkat keras melalui tiket pemeliharaan TI/pengelola BMN agar ditangani prosedural." },
      { id: "e", text: "Menginstal pembaruan keamanan saja tanpa melaporkan masalah panas berlebih ke tim TI." },
    ],
    correct: "d",
    scores: { a: 2, b: 3, c: 1, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Merawat Barang Milik Negara secara disiplin (backup data, patuh patch keamanan, dan pemeliharaan resmi melalui unit TI/BMN) demi kontinuitas kerja dan keamanan perangkat. Poin 4 (E): Menjalankan patch namun mengabaikan risiko kerusakan perangkat keras. Poin 3 (B): Servis pihak tidak resmi berisiko kebocoran data penyimpanan dan melanggar prosedur BMN. Poin 2 (A) & Poin 1 (C): Tidak bertanggung jawab atas aset negara.",
  },
  {
    id: "cpns26_tkp_tik_69",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pembelajaran Mandiri Keterampilan Digital Baru",
    question:
      "Instansi Anda merencanakan penerapan sistem pelaporan berbasis Business Intelligence (BI) enam bulan ke depan, sementara pelatihan resminya baru dijadwalkan untuk perwakilan kepala seksi. Sikap adaptif terbaik Anda sebagai pelaksana adalah:",
    options: [
      { id: "a", text: "Mulai mempelajari dasar-dasar alat BI tersebut secara mandiri melalui modul daring gratis/resmi instansi, mempraktikkannya pada data simulasi non-rahasia, dan siap berbagi pengetahuan ketika sistem mulai diterapkan." },
      { id: "b", text: "Menunggu saja hingga ada surat tugas pelatihan resmi yang membiayai keikutsertaan Anda." },
      { id: "c", text: "Mengeluh bahwa pegawai pelaksana tidak diberi kesempatan pelatihan sejak awal." },
      { id: "d", text: "Meminta dipindahkan ke unit lain yang masih menggunakan laporan manual." },
      { id: "e", text: "Mempelajarinya diam-diam lalu menolak membantu rekan lain agar hanya Anda yang menguasainya." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 2, d: 1, e: 4 },
    discussion:
      "Poin 5 (A): Menggabungkan inisiatif belajar mandiri (growth mindset) dengan kesiapan berbagi pengetahuan bagi kemajuan tim, sekaligus tetap menjaga keamanan dengan berlatih memakai data simulasi. Poin 4 (E): Punya inisiatif belajar tetapi egois tidak mau berkolaborasi. Poin 3 (B): Pasif menunggu. Poin 2 (C) & Poin 1 (D): Menghindari transformasi digital.",
  },
  {
    id: "cpns26_tkp_tik_70",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Standar Metadata & Pencarian Informasi Publik (PPID)",
    question:
      "Portal PPID instansi Anda banyak dikeluhkan wartawan dan peneliti karena dokumen laporan kinerja yang diunggah berupa pindaian gambar miring yang tidak bisa dicari teksnya (non-searchable PDF) dan tidak memiliki judul deskriptif. Perbaikan standar kerja paling tepat adalah:",
    options: [
      { id: "a", text: "Menyarankan peneliti mengetik ulang sendiri angka-angka dari gambar pindaian tersebut." },
      { id: "b", text: "Tetap mengunggah pindaian gambar saja karena lebih cepat daripada mengekspor PDF asli." },
      { id: "c", text: "Menghapus laporan kinerja lama dari situs agar tidak banyak dikeluhkan pengunjung." },
      { id: "d", text: "Mengganti judul file menjadi lebih rapi tetapi tetap mengunggah gambar pindaian buram." },
      { id: "e", text: "Menerapkan standar unggah dokumen digital asli (searchable PDF/CSV terbuka sesuai prinsip open data) dengan judul dan metadata jelas, serta memperbaiki arsip prioritas secara bertahap." },
    ],
    correct: "e",
    scores: { a: 2, b: 3, c: 1, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Mendukung standar keterbukaan informasi modern (machine-readable & searchable format) yang memudahkan publik, akademisi, dan pengawas mengakses data akurat secara efisien. Poin 4 (D): Memperbaiki penamaan namun belum menyelesaikan masalah aksesibilitas isi dokumen. Poin 3 (B) & Poin 2 (A): Kurang berorientasi pada kenyamanan pengguna layanan. Poin 1 (C): Mengurangi transparansi publik.",
  },
  {
    id: "cpns26_tkp_tik_71",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Verifikasi Permintaan Perubahan Rekening via Pesan Instan",
    question:
      "Sebagai staf keuangan, Anda menerima pesan WhatsApp dari nomor tidak dikenal yang memasang foto profil direktur perusahaan rekanan, meminta agar pembayaran proyek besok segera dialihkan ke nomor rekening pribadi baru karena rekening perusahaan sedang diblokir. Tindakan pengamanan paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Langsung mengubah rekening tujuan pembayaran agar vendor tidak terlambat menerima dana." },
      { id: "b", text: "Membalas pesan tersebut meminta foto KTP saja lalu segera mentransfer dananya." },
      { id: "c", text: "Menolak memproses perubahan rekening via pesan instan, memverifikasi langsung melalui nomor resmi perusahaan dan prosedur adendum/surat resmi bermeterai sesuai kontrak, serta memperingatkan tim keuangan atas modus penipuan social engineering." },
      { id: "d", text: "Mengabaikan pesan tersebut tanpa mengonfirmasi ke perusahaan rekanan maupun tim keuangan." },
      { id: "e", text: "Mentransfer separuh dananya dulu ke rekening baru tersebut untuk mengecek apakah sampai." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menerapkan verifikasi lintas kanal (out-of-band verification) dan kepatuhan dokumen kontrak resmi untuk menggagalkan modus penipuan rekayasa sosial (Business Email/Chat Compromise) serta melindungi keuangan negara. Poin 4 (D): Aman untuk diri sendiri namun gagal mencegah rekan lain menjadi korban modus sama. Poin 3 (E), Poin 2 (B), & Poin 1 (A): Menyebabkan kerugian langsung keuangan negara.",
  },
  {
    id: "cpns26_tkp_tik_72",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pengurangan Kertas (Paperless) dalam Rapat Pimpinan",
    question:
      "Setiap minggu unit Anda mencetak ratusan lembar bahan rapat yang sebagian besar langsung berakhir di tempat sampah setelah rapat selesai. Anda ingin mengusulkan transisi rapat tanpa kertas (paperless) secara efektif tanpa menyulitkan peserta senior. Langkah terbaik Anda adalah:",
    options: [
      { id: "a", text: "Langsung melarang total keberadaan kertas di ruang rapat mulai besok pagi tanpa pemberitahuan." },
      { id: "b", text: "Tetap mencetak bahan rapat lengkap seperti biasa agar tidak ada peserta yang protes." },
      { id: "c", text: "Mengirim tautan dokumen digital satu hari sebelum rapat melalui kanal resmi dengan tata letak mudah dibaca di layar, menampilkan slide ringkas di proyektor, dan menyediakan cetak terbatas hanya untuk peserta yang benar-benar membutuhkan." },
      { id: "d", text: "Mengirim file berukuran sangat besar lima menit sebelum rapat dimulai melalui grup pesan." },
      { id: "e", text: "Meminta setiap peserta mencetak sendiri bahan rapat memakai kertas masing-masing di rumah." },
    ],
    correct: "c",
    scores: { a: 3, b: 2, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Transformasi digital ramah pengguna yang menghemat anggaran ATK dan ramah lingkungan sekaligus tetap inklusif terhadap kenyamanan peserta senior melalui masa transisi yang tertata. Poin 4 (D): Sudah digital tetapi pengiriman mendadak menyulitkan persiapan peserta. Poin 3 (A): Perubahan drastis tanpa sosialisasi memicu resistensi. Poin 2 (B) & Poin 1 (E): Tidak efisien dan membebankan biaya ke pegawai.",
  },
  {
    id: "cpns26_tkp_tik_73",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Etika Penggunaan Akun Resmi & Batas Opini Pribadi",
    question:
      "Anda memegang akses akun media sosial resmi instansi. Suatu sore Anda ingin menulis opini pribadi terkait sebuah isu politik hangat yang sedang ramai dibahas warganet. Prinsip tata kelola akun digital pemerintah yang benar adalah:",
    options: [
      { id: "a", text: "Tidak pernah menggunakan akun resmi instansi untuk opini pribadi, memisahkan profil akun kerja dan pribadi secara tegas (bahkan berbeda browser/profil login) agar tidak terjadi salah unggah, serta tetap menjaga etika netralitas ASN di akun pribadi." },
      { id: "b", text: "Mengunggah opini tersebut di akun instansi sebentar saja lalu menghapusnya setelah lima menit." },
      { id: "c", text: "Memakai akun instansi untuk berkomentar selama tidak menyebut nama partai politik." },
      { id: "d", text: "Menulis opini pribadi tersebut di akun sendiri sambil tetap masuk ke akun instansi pada aplikasi yang sama tanpa kehati-hatian." },
      { id: "e", text: "Mengunggah opini politik secara terbuka di akun instansi agar terlihat aktif berdiskusi." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 3, d: 4, e: 1 },
    discussion:
      "Poin 5 (A): Menggabungkan kepatuhan netralitas ASN dengan kontrol teknis pemisahan profil/aplikasi untuk mencegah insiden salah akun (misposting) yang dapat merusak reputasi lembaga. Poin 4 (D): Memakai akun pribadi sudah lebih tepat tetapi tetap berisiko salah kirim dan wajib menjaga netralitas. Poin 3 (C), Poin 2 (B), & Poin 1 (E): Menyalahgunakan kanal resmi pemerintah.",
  },
  {
    id: "cpns26_tkp_tik_74",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Kolaborasi Lintas Unit dalam Penyusunan SOP Layanan Digital",
    question:
      "Aplikasi perizinan daring baru sudah selesai dibangun oleh tim TI, tetapi petugas operasional di lapangan bingung menentukan siapa yang bertanggung jawab saat berkas warga ditolak sistem karena format tidak sesuai. Langkah paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Meminta petugas lapangan menebak sendiri solusinya saat warga datang bertanya." },
      { id: "b", text: "Menyalahkan tim TI karena membangun aplikasi tanpa menjelaskan cara kerjanya." },
      { id: "c", text: "Menginisiasi rapat sinkronisasi singkat antara tim operasional, tim TI, dan layanan pengaduan untuk menyusun SOP penanganan kendala (FAQ, jalur eskalasi tiket, SLA perbaikan) serta melakukan simulasi bersama sebelum beroperasi penuh." },
      { id: "d", text: "Membuat catatan panduan pribadi di meja sendiri tanpa membagikannya ke petugas loket lain." },
      { id: "e", text: "Menolak mengoperasikan aplikasi baru hingga semua kendala teknis hilang seratus persen." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Memahami bahwa keberhasilan transformasi digital bertumpu pada keselarasan teknologi, proses (SOP), dan manusia melalui kolaborasi lintas unit dan simulasi operasional. Poin 4 (D): Punya inisiatif tetapi belum berdampak sistemik bagi tim. Poin 3 (E): Menunda inovasi secara tidak realistis. Poin 2 (A) & Poin 1 (B): Menciptakan kebingungan pelayanan dan konflik internal.",
  },
  {
    id: "cpns26_tkp_tik_75",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Keberlanjutan & Transfer Pengetahuan Sistem Digital",
    question:
      "Anda baru saja merancang dasbor pemantauan realisasi anggaran otomatis yang sangat membantu pimpinan. Bulan depan Anda akan mengikuti tugas belajar selama satu tahun. Tindakan paling bertanggung jawab agar inovasi digital tersebut tidak mati saat Anda pergi adalah:",
    options: [
      { id: "a", text: "Mengunci akses rumus dasbor tersebut dengan kata sandi pribadi agar tidak rusak diubah orang lain." },
      { id: "b", text: "Menyusun dokumentasi teknis dan panduan operasional langkah demi langkah, memindahkan kepemilikan file ke akun repositori unit, serta melatih minimal dua rekan kerja pengganti sebelum masa tugas belajar dimulai." },
      { id: "c", text: "Menyerahkan tautan dasbor kepada atasan di hari terakhir sebelum berangkat tanpa sesi pelatihan." },
      { id: "d", text: "Menghapus dasbor tersebut dan menyarankan unit kembali ke pencatatan manual sementara Anda pergi." },
      { id: "e", text: "Menjanjikan akan tetap mengerjakannya sendiri dari jarak jauh selama masa tugas belajar." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 1, e: 3 },
    discussion:
      "Poin 5 (B): Menjamin keberlanjutan inovasi kelembagaan (institutional knowledge transfer) lewat dokumentasi lengkap, pengalihan kepemilikan resmi unit, dan kaderisasi pengelola pengganti. Poin 4 (C): Menyerahkan akses namun berisiko macet tanpa transfer keterampilan. Poin 3 (E): Tidak berkelanjutan dan mengganggu fokus tugas belajar. Poin 2 (A) & Poin 1 (D): Menghilangkan manfaat aset digital instansi.",
  },
];
