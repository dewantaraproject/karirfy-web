import type { QuestionItem } from "../../types";

/**
 * Ekspansi Wave 3 HOTS TKP TIK & Layanan Digital ASN (35 soal berbobot skala 1-5: cpns26_tkp_tik_41 s.d. 75).
 * Melengkapi bank TKP TIK & Layanan Digital dari 40 -> 75 soal (100% target ideal CPNS SKD).
 * Distribusi kunci poin 5 exact 7/7/7/7/7 (A-E), permutasi {1,2,3,4,5}, kalibrasi panjang HOTS, bebas em/en dash.
 */
export const CPNS_TKP_TIK_DIGITAL_EXPANSION: QuestionItem[] = [
  {
    id: "cpns26_tkp_tik_41",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Perlindungan Data Pribadi Warga (UU PDP No. 27 Tahun 2022)",
    question:
      "Seorang rekan meminta Anda mengirimkan file spreadsheet berisi NIK, nomor telepon, dan alamat lengkap 2.000 penerima bantuan sosial melalui grup obrolan pesan instan pribadi agar ia bisa mengeceknya dari ponsel di rumah. Tindakan paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menyampaikan penolakan singkat atas pengiriman file penerima bansos ke grup pesan tanpa menawarkan jalur akses kerja lain." },
      { id: "b", text: "Mengirimkan berkas spreadsheet lewat pesan pribadi langsung disertai pesan agar rekan segera menghapusnya setelah diperiksa." },
      { id: "c", text: "Menolak kirim lewat kanal pribadi sesuai UU PDP, lalu memberi akses terbatas berbasis peran atau data anonim di sistem resmi." },
      { id: "d", text: "Mengirim berkas tersebut ke grup obrolan bidang agar beberapa staf bisa membantu verifikasi data dari rumah." },
      { id: "e", text: "Mengunggah data bansos ke tautan awan terbuka berbatas waktu agar rekan mudah membukanya lewat ponsel." },
    ],
    correct: "c",
    scores: { a: 4, b: 3, c: 5, d: 2, e: 1 },
    discussion:
      "Poin 5 (C): Mematuhi prinsip keamanan dan minimisasi data UU No. 27 Tahun 2022 tentang PDP dengan menolak kanal pribadi sekaligus solutif menyediakan akses berbasis peran (role-based) di sistem resmi atau data teranonimisasi. Poin 4 (A): Tegas menjaga kerahasiaan data pribadi warga, namun kurang kolaboratif menyediakan alternatif jalur verifikasi resmi bagi rekan. Poin 3 (B): Pengiriman lewat aplikasi pesan pribadi tanpa kontrol akses instansi tetap rawan kebocoran. Poin 2 (D): Membagikan ribuan data NIK dan alamat di grup obrolan melanggar prinsip pembatasan akses. Poin 1 (E): Tautan publik terbuka mengekspos data pribadi penerima bantuan secara massal.",
  },
  {
    id: "cpns26_tkp_tik_42",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Implementasi Tanda Tangan Elektronik (TTE) Tersertifikasi",
    question:
      "Instansi Anda mulai menerapkan Tanda Tangan Elektronik (TTE) tersertifikasi BSrE untuk mempercepat penerbitan surat keputusan. Seorang pejabat senior mengusulkan agar tetap menempelkan gambar pindaian (scan) tanda tangan basah pada PDF karena dinilai lebih cepat. Sikap profesional Anda adalah:",
    options: [
      { id: "a", text: "Mengirimkan salinan regulasi TTE lewat surel dinas kepada beliau agar memahami dasar kewajiban sertifikat elektronik." },
      { id: "b", text: "Menerapkan TTE pada dokumen yang Anda proses sambil membiarkan naskah lain memakai gambar pindaian sementara waktu." },
      { id: "c", text: "Menolak usulan pejabat tersebut secara lugas di forum rapat karena menempel gambar scan dianggap melanggar aturan." },
      { id: "d", text: "Mengikuti usulan penggunaan gambar pindaian pada surat mendesak agar ritme penerbitan keputusan tidak terhambat." },
      { id: "e", text: "Menjelaskan santun kekuatan hukum dan keamanan TTE dibanding gambar scan, lalu mendampingi langsung proses aktivasinya." },
    ],
    correct: "e",
    scores: { a: 4, b: 3, c: 2, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Mengedukasi secara santun keunggulan kepastian hukum, integritas kriptografi, dan keamanan anti-pemalsuan TTE tersertifikasi BSrE dibanding gambar scan, lalu mendampingi langsung proses aktivasinya agar transisi SPBE mulus. Poin 4 (A): Memberikan rujukan regulasi yang benar secara formal, tetapi belum mengatasi hambatan teknis praktis yang dihadapi pejabat senior. Poin 3 (B): Membiarkan standar ganda keamanan dokumen melemahkan keabsahan persuratan unit. Poin 2 (C): Penyampaian lugas di depan forum tanpa pendampingan berisiko memicu resistensi. Poin 1 (D): Gambar pindaian tanda tangan mudah disalin/dipalsukan dan lemah secara pembuktian elektronik.",
  },
  {
    id: "cpns26_tkp_tik_43",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Phishing & Lampiran Berbahaya pada Email Dinas",
    question:
      "Anda menerima surel dinas dari alamat domain yang sedikit berbeda dari domain resmi kementerian, berisi lampiran berekstensi '.exe' berjudul 'Pembaruan Skema Tunjangan Pegawai - Segera Buka'. Langkah paling tepat yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Menghapus surel beserta lampirannya dari kotak masuk pribadi secara langsung agar komputer kerja Anda tetap terlindungi." },
      { id: "b", text: "Tidak membuka lampiran, menandainya sebagai phishing, melapor ke tim CSIRT/TI, dan mengingatkan rekan satu unit." },
      { id: "c", text: "Mengunduh lampiran tersebut di ponsel pribadi terlebih dahulu untuk memeriksa isinya supaya jaringan kantor tetap aman." },
      { id: "d", text: "Meneruskan surel lengkap dengan lampirannya kepada rekan satu bidang untuk memastikan apakah pengirimnya benar resmi." },
      { id: "e", text: "Membuka lampiran di komputer kantor setelah memindainya dengan antivirus karena materinya menyangkut hak tunjangan." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Menerapkan prosedur keamanan siber terbaik: tidak membuka file eksekusi mencurigakan (.exe), menandai sebagai phishing, segera melapor ke CSIRT/TI agar domain diblokir merata, serta memberi peringatan dini kepada rekan unit. Poin 4 (A): Melindungi perangkat sendiri, tetapi tidak melapor ke TI membuat rekan lain tetap terancam menjadi korban. Poin 3 (C): Membuka lampiran berbahaya di perangkat pribadi tetap berisiko pencurian data dan penyebaran malware. Poin 2 (D): Meneruskan lampiran berbahaya memperbesar potensi infeksi di unit. Poin 1 (E): Menjalankan file '.exe' dari pengirim palsu berisiko langsung menginfeksi jaringan kantor.",
  },
  {
    id: "cpns26_tkp_tik_44",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Aksesibilitas Layanan Digital bagi Lansia & Disabilitas",
    question:
      "Dinas Anda meluncurkan portal pendaftaran bantuan secara penuh daring. Banyak warga lansia dan penyandang disabilitas netra mengeluhkan tombol yang terlalu kecil serta tidak ramah pembaca layar (screen reader). Langkah inklusif terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menambahkan tautan panduan PDF lengkap mengenai urutan tombol formulir di beranda portal agar pemohon mudah mempelajarinya." },
      { id: "b", text: "Mencatat seluruh masukan kendala tampilan tersebut sebagai bahan perbaikan pada siklus evaluasi pembaruan portal tahun depan." },
      { id: "c", text: "Mengusulkan penghentian sementara layanan daring dan kembali ke formulir cetak penuh bagi seluruh pemohon bantuan sosial." },
      { id: "d", text: "Mengusulkan perbaikan aksesibilitas UI (kontras, teks alternatif, screen reader) sambil membuka pojok asistensi di loket." },
      { id: "e", text: "Menyarankan warga lansia dan penyandang disabilitas meminta bantuan tetangga atau pengelola warnet sekitar untuk mendaftar." },
    ],
    correct: "d",
    scores: { a: 4, b: 3, c: 2, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Mewujudkan prinsip layanan digital inklusif (no one left behind) dengan memperbaiki standar aksesibilitas antarmuka/WCAG pada akar masalah sekaligus menghadirkan pojok pendampingan petugas selama masa transisi. Poin 4 (A): Menunjukkan niat membantu lewat dokumentasi, namun panduan PDF tetap sulit diakses pembaca layar dan tidak memperbaiki tombol formulir. Poin 3 (B): Menunda perbaikan hingga tahun depan merugikan kelompok rentan yang membutuhkan bantuan segera. Poin 2 (C): Mundur penuh ke sistem kertas menghapus manfaat efisiensi digital bagi warga lain. Poin 1 (E): Mengarahkan ke pihak luar menimbulkan risiko biaya tambahan dan kerahasiaan data.",
  },
  {
    id: "cpns26_tkp_tik_45",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pemanfaatan AI Generatif secara Etis & Aman",
    question:
      "Untuk mempercepat penyusunan ringkasan laporan, seorang rekan berencana menyalin seluruh dokumen rahasia rapat pimpinan beserta data pribadi pegawai ke layanan AI publik gratis di internet. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Melarang input data rahasia/PII ke AI publik, menyarankan kerangka anonim untuk bantu bahasa, dan wajib verifikasi fakta." },
      { id: "b", text: "Mengusulkan larangan total pemakaian seluruh perangkat AI generatif di unit kerja meskipun sebatas memeriksa ejaan umum." },
      { id: "c", text: "Menyarankan rekan menyamarkan nama pegawai tertentu terlebih dahulu sementara angka rahasia rapat tetap diolah lewat AI." },
      { id: "d", text: "Membolehkan pemakaian AI publik tersebut asalkan rekan menghapus seluruh riwayat obrolan setelah dokumen jadi." },
      { id: "e", text: "Ikut memakai AI publik untuk merangkum naskah rapat lain agar target penyusunan laporan unit tuntas lebih cepat." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menjaga keseimbangan antara adaptasi teknologi dan keamanan informasi: tegas mencegah unggah data rahasia maupun data pribadi ke AI publik, membatasi pemakaian AI pada kerangka anonim untuk penyuntingan bahasa, serta memastikan verifikasi fakta manusia. Poin 4 (B): Sangat aman mencegah kebocoran data, tetapi terlalu kaku sehingga menutup peluang pemanfaatan AI yang etis untuk tugas non-sensitif. Poin 3 (C): Meski sebagian nama disamarkan, substansi rahasia rapat pimpinan tetap bocor ke server pihak ketiga. Poin 2 (D): Menghapus riwayat tampilan tidak menjamin data tidak dicatat atau dipakai melatih model publik. Poin 1 (E): Melanggar langsung kerahasiaan jabatan dan UU PDP.",
  },
  {
    id: "cpns26_tkp_tik_46",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Integrasi Data & Penghapusan Duplikasi Input (Satu Data)",
    question:
      "Warga harus mengunggah ulang berkas KTP, KK, dan NPWP secara terpisah di tiga aplikasi berbeda milik instansi Anda untuk satu rangkaian pengurusan izin, sehingga menimbulkan keluhan dan ketidaksinkronan data. Gagasan terbaik yang Anda ajukan adalah:",
    options: [
      { id: "a", text: "Menugaskan petugas loket menyalin ulang data warga yang sudah masuk pada aplikasi pertama ke dua aplikasi lain secara teliti." },
      { id: "b", text: "Memasang pemberitahuan di beranda ketiga aplikasi agar warga menyiapkan salinan berkas terpisah sebelum mulai mendaftar." },
      { id: "c", text: "Mempertahankan pemisahan unggah di tiap aplikasi karena masing-masing sistem dikelola oleh bidang teknis yang berbeda." },
      { id: "d", text: "Mengusulkan integrasi data via API internal/SSO sesuai SPBE dan Satu Data agar berkas terverifikasi cukup diunggah sekali." },
      { id: "e", text: "Menghapus kewajiban unggah dokumen identitas pada dua aplikasi lanjutan tanpa mekanisme verifikasi data silang ke sistem awal." },
    ],
    correct: "d",
    scores: { a: 4, b: 3, c: 2, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Mengatasi fragmentasi aplikasi sesuai prinsip interoperabilitas SPBE (Perpres 95/2018) dan Satu Data Indonesia (Perpres 39/2019) melalui integrasi API internal dan Single Sign-On sehingga warga cukup mengunggah sekali dengan akurasi data terjaga. Poin 4 (A): Berupaya meringankan beban warga, namun pengetikan ulang manual oleh petugas tidak efisien dan rawan salah salin. Poin 3 (B): Membantu persiapan pemohon tetapi tetap membebankan kerumitan birokrasi ke warga. Poin 2 (C): Memelihara silo antarbidang. Poin 1 (E): Menghilangkan verifikasi identitas membuka celah penyalahgunaan izin.",
  },
  {
    id: "cpns26_tkp_tik_47",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Manajemen Cadangan Data (Backup) & Kontinuitas Kerja",
    question:
      "Seluruh rekapitulasi proyek triwulanan di unit Anda selama ini hanya tersimpan pada satu komputer staf tanpa cadangan. Suatu hari komputer tersebut mulai menunjukkan gejala kerusakan hard disk. Langkah antisipatif terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mencadangkan data ke server resmi terenkripsi, melapor TI untuk ganti perangkat, dan menerapkan jadwal backup berkala." },
      { id: "b", text: "Mencetak seluruh berkas rekapitulasi proyek penting ke kertas lalu menyimpannya rapi di lemari arsip bidang sementara." },
      { id: "c", text: "Menghapus berkas proyek tahun sebelumnya untuk meringankan kinerja hard disk agar proses kerja berjalan lancar kembali." },
      { id: "d", text: "Menyalin seluruh dokumen proyek tersebut ke flashdisk pribadi Anda untuk dibawa pulang sebagai pengaman sementara." },
      { id: "e", text: "Tetap memakai komputer tersebut hingga tidak bisa menyala baru mengajukan tiket penggantian perangkat keras ke bagian TI." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Cepat menyelamatkan aset data negara ke server/cloud resmi instansi yang terenkripsi, menindaklanjuti kerusakan perangkat keras lewat TI, serta menetapkan jadwal backup dan pengendalian versi berkala bagi unit. Poin 4 (B): Menyelamatkan substansi data dari risiko hilang mendadak, namun arsip kertas tidak efisien untuk pengolahan lanjutan. Poin 3 (C): Menghapus berkas lama tanpa cadangan berisiko memusnahkan arsip dinas. Poin 2 (D): Menyimpan data dinas di media pribadi rawan hilang atau bocor. Poin 1 (E): Membiarkan gejala kerusakan sampai mati total mengancam hilangnya seluruh data proyek.",
  },
  {
    id: "cpns26_tkp_tik_48",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Etika Rapat Daring & Kolaborasi Hibrida",
    question:
      "Anda memimpin rapat koordinasi daring lintas kabupaten beranggotakan 40 peserta. Di awal rapat, beberapa peserta lupa mematikan mikrofon sehingga muncul kebisingan, sementara tautan rapat ikut menyebar ke pihak luar tak diundang. Tindakan sigap Anda adalah:",
    options: [
      { id: "a", text: "Mengingatkan peserta satu per satu lewat kolom obrolan agar mematikan mikrofon sambil tetap melanjutkan paparan pembuka." },
      { id: "b", text: "Menegur tegas seluruh peserta rapat dengan suara lantang agar segera menertibkan penggunaan perangkat sebelum materi dimulai." },
      { id: "c", text: "Mengaktifkan mute massal santun, menyaring peserta via waiting room, mengunci ruang rapat, lalu melanjutkan agenda." },
      { id: "d", text: "Langsung mengakhiri sesi rapat saat itu juga dan menerbitkan tautan baru untuk jadwal pertemuan ulang pada pekan berikutnya." },
      { id: "e", text: "Membiarkan kondisi ruang rapat berjalan sebagaimana adanya agar suasana forum tetap terasa terbuka bagi seluruh pihak hadir." },
    ],
    correct: "c",
    scores: { a: 4, b: 3, c: 5, d: 2, e: 1 },
    discussion:
      "Poin 5 (C): Menguasai kendali keamanan rapat daring (mute all, waiting room, lock meeting) secara santun dan efektif sehingga ketertiban audio dan kerahasiaan pembahasan lintas kabupaten terjaga tanpa membatalkan rapat. Poin 4 (A): Menjaga kesantunan komunikasi, tetapi belum mengeluarkan pihak eksternal tak diundang yang mengancam kerahasiaan forum. Poin 3 (B): Cara penyampaian keras mengurangi kenyamanan kolaborasi dan belum memanfaatkan fitur keamanan aplikasi. Poin 2 (D): Mengakhiri rapat tanpa mitigasi fitur ruang rapat membuang waktu 40 peserta. Poin 1 (E): Membiarkan pihak luar hadir pada rapat dinas membahayakan kerahasiaan informasi.",
  },
  {
    id: "cpns26_tkp_tik_49",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penggunaan Perangkat Lunak Legal & Pembaruan Keamanan",
    question:
      "Untuk menyusun desain infografis dan publikasi layanan digital, seorang rekan menyarankan mengunduh perangkat lunak desain bajakan (crack) dari situs bebas agar tidak menunggu pengadaan lisensi kantor. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menyampaikan penolakan terhadap perangkat lunak bajakan serta melaporkannya kepada atasan agar unit tetap taat aturan." },
      { id: "b", text: "Menunda penerbitan materi infografis layanan publik hingga proses pengadaan lisensi resmi pada tahun anggaran baru selesai." },
      { id: "c", text: "Menyarankan pemasangan perangkat lunak tersebut pada laptop pribadi terlebih dulu lalu mentransfer hasilnya ke jaringan kantor." },
      { id: "d", text: "Memasang perangkat lunak itu di satu komputer desain khusus agar produksi materi publikasi segera rampung tepat waktu." },
      { id: "e", text: "Menolak aplikasi bajakan karena melanggar hukum dan risiko malware, memakai open-source resmi, serta mengajukan lisensi." },
    ],
    correct: "e",
    scores: { a: 4, b: 3, c: 2, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Memegang teguh kepatuhan UU Hak Cipta dan ketahanan siber (file crack merupakan jalur utama ransomware) sekaligus solutif memakai perangkat lunak sumber terbuka legal yang disetujui TI sembari mengusulkan lisensi resmi. Poin 4 (A): Patuh pada aturan dan melapor ke pimpinan, namun belum menawarkan alternatif alat legal agar produksi publikasi tetap berjalan. Poin 3 (B): Menunda sosialisasi layanan terlalu lama menghambat informasi ke masyarakat. Poin 2 (C) & Poin 1 (D): Tetap melanggar hukum dan membawa risiko infeksi malware ke lingkungan jaringan dinas.",
  },
  {
    id: "cpns26_tkp_tik_50",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Transparansi Pelacakan Status Berkas (Tracking Real-Time)",
    question:
      "Pemohon izin kerap datang berulang kali atau menelepon terus-menerus guna memastikan apakah berkas perizinannya sudah selesai diproses atau masih berada di meja verifikasi. Solusi berbasis TIK paling tepat untuk meningkatkan kualitas layanan adalah:",
    options: [
      { id: "a", text: "Memperbarui papan informasi perkembangan berkas di lobi pelayanan setiap Jumat sore agar warga dapat mengeceknya berkala." },
      { id: "b", text: "Mengusulkan pelacakan status berkas real-time berbasis nomor registrasi/QR disertai notifikasi otomatis di tiap tahap." },
      { id: "c", text: "Menyiapkan jawaban terstandar di layanan telepon bahwa berkas sedang dalam verifikasi berjenjang agar respons cepat." },
      { id: "d", text: "Menetapkan jadwal khusus bagi warga untuk menanyakan status berkas satu bulan setelah tanggal pengajuan permohonan." },
      { id: "e", text: "Mengalihkan saluran telepon konfirmasi ke pesan suara otomatis satu arah agar verifikator dapat fokus memeriksa berkas." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Menghadirkan transparansi layanan publik waktu nyata melalui pelacakan registrasi/QR dan notifikasi otomatis sehingga warga memperoleh kepastian tanpa bolak-balik sekaligus menekan beban telepon berulang dan peluang percaloan. Poin 4 (A): Berupaya membuka informasi status, namun masih manual, lambat, dan memaksa pemohon datang ke lobi. Poin 3 (C): Respons cepat tetapi generik tanpa informasi posisi berkas sesungguhnya. Poin 2 (D) & Poin 1 (E): Membatasi akses informasi warga dan menurunkan mutu pelayanan publik.",
  },
  {
    id: "cpns26_tkp_tik_51",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Menjaga Keamanan Perangkat Saat Kerja di Ruang Publik",
    question:
      "Saat dinas luar kota, Anda perlu segera meninjau dokumen anggaran instansi melalui laptop dinas di sebuah ruang tunggu publik yang menyediakan Wi-Fi gratis tanpa kata sandi. Tindakan keamanan digital paling tepat yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Tetap terhubung ke Wi-Fi publik tersebut namun memilih duduk membelakangi dinding agar isi layar tidak terlihat orang lain." },
      { id: "b", text: "Menunda peninjauan berkas anggaran hingga kembali ke kantor tiga hari lagi meskipun dokumen itu diperlukan untuk rapat besok." },
      { id: "c", text: "Meminta staf di kantor membacakan rincian pos anggaran lewat pengeras suara ponsel agar Anda tidak perlu membuka portal daring." },
      { id: "d", text: "Langsung masuk ke portal keuangan melalui Wi-Fi publik terbuka tersebut agar peninjauan dokumen selesai lebih cepat di lokasi." },
      { id: "e", text: "Memakai tethering seluler pribadi dan VPN instansi, menjaga privasi sudut layar, serta mengunci layar saat beranjak." },
    ],
    correct: "e",
    scores: { a: 4, b: 3, c: 2, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Menerapkan pertahanan keamanan berlapis saat bekerja di ruang publik (jaringan seluler terenkripsi dan VPN resmi untuk menangkal penyadapan Wi-Fi publik, privasi visual layar dari shoulder surfing, serta screen lock). Poin 4 (A): Memperhatikan privasi visual layar, tetapi jaringan Wi-Fi terbuka tetap rentan intersepsi data keuangan. Poin 3 (B): Mengorbankan ketepatan jadwal rapat penting padahal metode akses aman tersedia. Poin 2 (C) & Poin 1 (D): Membuka risiko kebocoran informasi anggaran negara di ruang publik.",
  },
  {
    id: "cpns26_tkp_tik_52",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Kolaborasi Dokumen Awan & Pengendalian Versi",
    question:
      "Tim Anda beranggotakan enam orang sedang menyusun laporan tahunan. Selama ini setiap anggota mengirim file Word lewat surel dengan nama serupa 'Final_revisi_v2_fix' sehingga banyak suntingan tertimpa. Langkah perbaikan alur kerja paling efektif adalah:",
    options: [
      { id: "a", text: "Meminta seluruh anggota tetap mengirim via surel tetapi wajib mencantumkan jam pengiriman pada nama berkas revisi." },
      { id: "b", text: "Menginisiasi ruang kerja awan resmi instansi berstruktur bab jelas, penamaan baku, riwayat versi, dan fitur komentar." },
      { id: "c", text: "Mempertahankan pengiriman surel seperti biasa karena seluruh anggota tim sudah terbiasa dengan alur penyuntingan lama." },
      { id: "d", text: "Menunjuk satu staf mengetik ulang seluruh masukan tim secara berurutan agar tidak ada suntingan yang saling menimpa." },
      { id: "e", text: "Membagikan naskah laporan melalui grup pesan instan pribadi tanpa pembatasan hak sunting agar revisi cepat terkumpul." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Membangun alur kolaborasi digital terstruktur berbasis satu sumber dokumen tunggal (cloud workspace resmi) dengan pembagian bab, konvensi penamaan, komentar, dan riwayat versi teraudit sehingga konflik suntingan hilang. Poin 4 (A): Memperbaiki keterlacakan waktu revisi, namun pengiriman file terpisah via surel tetap menimbulkan duplikasi versi. Poin 3 (C): Enggan memperbaiki proses kerja yang terbukti tidak efisien. Poin 2 (D): Membebani satu orang memperlambat penyusunan laporan. Poin 1 (E): Berbagi naskah di grup pribadi tanpa kontrol akses rawan bocor dan kacau.",
  },
  {
    id: "cpns26_tkp_tik_53",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Otomasi Laporan Berulang dengan Spreadsheet/Skrip",
    question:
      "Setiap hari Jumat, Anda menghabiskan empat jam menyalin dan menjumlahkan data kehadiran dari 12 lembar kerja terpisah secara manual sehingga rawan salah hitung. Upaya peningkatan kinerja berbasis TIK paling tepat adalah:",
    options: [
      { id: "a", text: "Merancang templat berumus otomatis (XLOOKUP/Pivot) tervalidasi, menguji akurasinya, lalu membagikan panduan ke tim." },
      { id: "b", text: "Menyusun rumus rekap otomatis pada lembar kerja pribadi Anda agar waktu pengolahan berkurang tanpa perlu mengubah SOP tim." },
      { id: "c", text: "Mengusulkan penambahan satu staf administrasi baru kepada pimpinan khusus membantu penyalinan data kehadiran setiap Jumat." },
      { id: "d", text: "Tetap menyalin angka kehadiran secara manual namun meluangkan waktu lembur di akhir pekan untuk memeriksa ulang totalnya." },
      { id: "e", text: "Mengambil rata-rata kehadiran pekan sebelumnya sebagai angka sementara agar rekap mingguan tuntas sebelum jam kerja usai." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menerapkan otomasi spreadsheet yang teruji akurasinya (XLOOKUP/QUERY/Pivot) serta mendokumentasikannya bagi tim sehingga efisiensi dan ketepatan data menjadi aset keberlanjutan unit. Poin 4 (B): Inovatif dan efisien untuk kinerja pribadi, namun ketiadaan dokumentasi menciptakan ketergantungan pada satu pegawai. Poin 3 (C): Menambah personel untuk pekerjaan berulang yang bisa diotomasi merupakan pemborosan anggaran. Poin 2 (D): Lembur manual tidak memperbaiki akar ketidakefisienan. Poin 1 (E): Memakai angka perkiraan melanggar akurasi dan integritas data kehadiran.",
  },
  {
    id: "cpns26_tkp_tik_54",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penanganan Insiden Kebocoran Data / Salah Kirim",
    question:
      "Anda mengetahui seorang staf di unit Anda tidak sengaja melampirkan berkas data sensitif wajib pajak pada balasan surel kepada pihak luar yang tidak berhak. Tindakan tanggap insiden paling tepat sesuai tata kelola keamanan informasi adalah:",
    options: [
      { id: "a", text: "Mengirim surel susulan singkat meminta penerima menghapus lampiran tersebut secepatnya agar persoalan segera mereda tenang." },
      { id: "b", text: "Memantau dulu selama beberapa hari apakah penerima menyebarkan data sebelum memutuskan langkah eskalasi resmi." },
      { id: "c", text: "Melapor pimpinan dan CSIRT/PPID sesuai tenggat UU PDP, meminta hapus tertulis ke penerima, serta mengevaluasi kontrol surel." },
      { id: "d", text: "Memberi teguran terbuka kepada staf bersangkutan di ruangan agar pegawai lain lebih teliti mengirim surel dinas." },
      { id: "e", text: "Menghapus salinan pesan tersebut dari folder terkirim pada akun surel unit agar jejak kekeliruan tidak tercatat di riwayat." },
    ],
    correct: "c",
    scores: { a: 4, b: 3, c: 5, d: 2, e: 1 },
    discussion:
      "Poin 5 (C): Transparan dan patuh terhadap ketentuan penanganan kegagalan pelindungan data pribadi (UU No. 27 Tahun 2022 mewajibkan notifikasi maksimal 3x24 jam), memitigasi paparan di penerima dengan konfirmasi penghapusan tertulis, serta memperbaiki kontrol pengiriman surel. Poin 4 (A): Cepat melakukan mitigasi awal ke penerima, namun gagal melaporkan insiden ke pimpinan/CSIRT sesuai mandat hukum. Poin 3 (B): Menunda respons memperbesar risiko penyalahgunaan data wajib pajak. Poin 2 (D): Menegur staf tanpa segera mengamankan data tidak mengatasi insiden. Poin 1 (E): Menghapus jejak di folder terkirim tidak menarik lampiran dari penerima sekaligus menyembunyikan insiden.",
  },
  {
    id: "cpns26_tkp_tik_55",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Autentikasi Multi-Faktor (MFA) pada Sistem Pemerintahan",
    question:
      "Tim TI mewajibkan aktivasi Autentikasi Multi-Faktor (MFA/OTP) pada seluruh akun aplikasi keuangan dan kepegawaian ASN. Beberapa rekan mengeluh proses masuk menjadi lebih lama beberapa detik dan meminta fitur itu dinonaktifkan. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Segera mengaktifkan MFA pada akun pribadi Anda sesuai edaran resmi sambil fokus menuntaskan target pekerjaan bidang Anda." },
      { id: "b", text: "Mengusulkan kepada tim TI agar MFA hanya diwajibkan bagi akun pimpinan dan bendahara demi mempercepat akses staf lainnya." },
      { id: "c", text: "Mengaktifkan MFA sesuai kewajiban lalu mencatat kode pemulihan pada kartu kecil di balik papan nama meja agar tidak lupa." },
      { id: "d", text: "Menjelaskan manfaat MFA melebihi jeda beberapa detik, mengaktifkannya lebih dulu, dan membantu rekan memasangnya." },
      { id: "e", text: "Mendukung usulan rekan untuk meminta penonaktifan sementara MFA selama periode pelaporan keuangan padat agar akses cepat." },
    ],
    correct: "d",
    scores: { a: 4, b: 3, c: 2, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Menjadi teladan kesadaran keamanan siber dengan memahami proporsi risiko keamanan dibanding jeda masuk beberapa detik, mengaktifkan MFA lebih dulu, serta membantu rekan memasang aplikasi autentikator. Poin 4 (A): Patuh pada standar keamanan untuk diri sendiri, namun kurang aktif sebagai penggerak adopsi di tim. Poin 3 (B): Pengecualian sebagian pegawai justru meninggalkan celah kompromi akun ke sistem keuangan. Poin 2 (C): Menaruh kode pemulihan terbuka di area meja melemahkan lapisan perlindungan MFA. Poin 1 (E): Meminta penonaktifan MFA saat periode keuangan padat membuka risiko peretasan di waktu paling kritis.",
  },
  {
    id: "cpns26_tkp_tik_56",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Standar Penamaan & Pengarsipan Digital Terstruktur",
    question:
      "Saat diminta mencari salinan perjanjian kerja sama dua tahun lalu di folder bersama kantor, Anda menemukan ribuan berkas bercampur tanpa folder tahun dengan nama acak seperti 'scan001.pdf'. Inisiatif perbaikan berkelanjutan yang tepat adalah:",
    options: [
      { id: "a", text: "Menyerahkan berkas perjanjian yang ditemukan lalu mengganti namanya menjadi rapi agar pencarian ulang dokumen itu lebih cepat." },
      { id: "b", text: "Usai menyerahkan dokumen, mengusulkan taksonomi folder (Tahun/Kategori/Kode) serta penamaan baku untuk penataan bersama tim." },
      { id: "c", text: "Segera memindahkan seluruh berkas lama ke subfolder baru versi rancangan Anda sendiri lalu memberi tahu rekan pada rapat depan." },
      { id: "d", text: "Menghapus sebagian berkas bernomor acak yang tanggal ubahnya sudah lebih dari dua tahun agar folder bersama lebih ringkas." },
      { id: "e", text: "Menyampaikan kepada pimpinan bahwa arsip digital terlalu berantakan untuk ditemukan sehingga unit perlu meminta salinan ke mitra." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Menyelesaikan kebutuhan mendesak pimpinan sekaligus membenahi tata kelola arsip digital secara sistemik dan terkoordinasi lewat struktur taksonomi serta standar penamaan baku bersama tim. Poin 4 (A): Menuntaskan tugas dan merapikan satu berkas, tetapi ribuan berkas lain tetap menghambat pencarian unit di kemudian hari. Poin 3 (C): Memindahkan berkas sepihak tanpa koordinasi berisiko memutus tautan kerja rekan. Poin 2 (D): Menghapus file bernomor acak tanpa verifikasi retensi berisiko memusnahkan arsip penting negara. Poin 1 (E): Menyerah sebelum menelusuri folder menandakan rendahnya ketekunan tata kelola arsip.",
  },
  {
    id: "cpns26_tkp_tik_57",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Validasi Kualitas Data Sebelum Publikasi Dasbor Publik",
    question:
      "Menjelang peluncuran dasbor data terbuka daerah, Anda melihat satu kolom angka kemiskinan kecamatan mengalami salah koma desimal sehingga tampak sepuluh kali lebih besar dari data resmi BPS. Langkah paling bertanggung jawab adalah:",
    options: [
      { id: "a", text: "Menahan rilis dataset terkait, memverifikasi ETL bersama tim data dan BPS, memperbaiki galat, plus memasang validasi rentang." },
      { id: "b", text: "Memperbaiki langsung nilai desimal pada baris kecamatan itu di tabel dasbor agar angka segera sesuai sebelum jam rilis." },
      { id: "c", text: "Mengirim catatan temuan ke bidang penyedia data lalu menunggu konfirmasi resmi mereka karena dataset berasal dari unit lain." },
      { id: "d", text: "Tetap meluncurkan dasbor tepat jadwal sambil menyisipkan catatan perbaikan berkala yang akan diperbarui pada bulan depan." },
      { id: "e", text: "Menyembunyikan sementara baris kecamatan bermasalah dari tampilan grafik agar presentasi peluncuran pimpinan berjalan mulus." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menjaga integritas data publik sesuai prinsip Satu Data Indonesia dengan menahan rilis dataset yang keliru, memverifikasi pipa olah data (ETL) bersama tim data dan BPS, serta memasang pagar validasi rentang otomatis. Poin 4 (B): Cepat membetulkan tampilan angka yang salah, tetapi perbaikan manual tanpa mengecek jalur ETL membuat kesalahan mudah terulang pada pembaruan berikutnya. Poin 3 (C): Pasif menunggu unit lain berisiko data keliru tetap lolos tayang saat peluncuran. Poin 2 (D): Merilis data salah sepuluh kali lipat menyesatkan publik dan pengambil kebijakan. Poin 1 (E): Menyembunyikan wilayah tertentu mencederai kelengkapan dan transparansi data publik.",
  },
  {
    id: "cpns26_tkp_tik_58",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Edukasi Warga Tentang Kanal Layanan Resmi vs Situs Tiruan",
    question:
      "Beberapa warga melapor nyaris tertipu situs tiruan (phishing website) yang menyerupai portal layanan instansi Anda dan meminta transfer biaya ke rekening pribadi. Respons cepat dan menyeluruh yang Anda usulkan adalah:",
    options: [
      { id: "a", text: "Menambahkan spanduk peringatan singkat di bagian bawah halaman beranda situs resmi mengenai ciri alamat situs layanan sah." },
      { id: "b", text: "Menghubungi satu per satu warga pelapor untuk memastikan situs itu palsu serta memberi tahu nomor rekening resmi pembayaran." },
      { id: "c", text: "Menonaktifkan sementara portal layanan daring instansi agar tampilan halaman tidak lagi disalin oleh pengelola situs tiruan." },
      { id: "d", text: "Menyampaikan pernyataan pers bahwa verifikasi keaslian alamat situs sebelum transfer menjadi tanggung jawab masing-masing warga." },
      { id: "e", text: "Melapor domain palsu ke CSIRT/Komdigi untuk pemblokiran, merilis imbauan ciri .go.id di semua kanal, dan menginfo loket." },
    ],
    correct: "e",
    scores: { a: 4, b: 3, c: 2, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Melindungi masyarakat secara proaktif lewat dua jalur terpadu: tindakan teknis pemblokiran (takedown) melalui CSIRT/Komdigi dan komunikasi literasi digital serentak di seluruh kanal resmi plus loket fisik mengenai ciri domain .go.id dan pembayaran sah. Poin 4 (A): Menyediakan peringatan resmi di situs, tetapi penempatan di bagian bawah tanpa sebaran media sosial memiliki jangkauan sangat terbatas. Poin 3 (B): Hanya melindungi pelapor tanpa mencegah munculnya korban baru. Poin 2 (C): Menonaktifkan situs resmi justru mengganggu layanan warga dan tidak mematikan situs palsu. Poin 1 (D): Melepas tanggung jawab perlindungan informasi publik menurunkan kepercayaan masyarakat.",
  },
  {
    id: "cpns26_tkp_tik_59",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pemilihan Metode Digitalisasi yang Efektif Biaya",
    question:
      "Unit kerja Anda ingin mempercepat pengisian survei kepuasan masyarakat. Seorang vendor menawarkan pembangunan aplikasi mobile baru berbiaya ratusan juta rupiah, padahal kebutuhan serupa dapat dijalankan lewat formulir web responsif dan kode QR terintegrasi situs resmi. Sikap bijak Anda adalah:",
    options: [
      { id: "a", text: "Menyerahkan kajian pemilihan teknologi kepada vendor mitra karena mereka dinilai lebih memahami tren aplikasi publik." },
      { id: "b", text: "Mengusulkan kembali ke lembar kuesioner cetak di loket layanan agar anggaran operasional unit tidak terserap proyek TI." },
      { id: "c", text: "Menyarankan pembelian aplikasi mobile vendor tersebut dalam versi ringan tanpa modul analitik guna menekan biaya." },
      { id: "d", text: "Membandingkan biaya, akses warga tanpa unduh, dan moratorium SPBE, lalu merekomendasikan formulir web responsif QR." },
      { id: "e", text: "Menyetujui pengadaan aplikasi mobile khusus survei supaya inovasi digital unit terlihat menonjol pada laporan kinerja." },
    ],
    correct: "d",
    scores: { a: 4, b: 3, c: 2, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Selaras dengan kebijakan efisiensi dan moratorium aplikasi parsial SPBE, berpihak pada kemudahan masyarakat tanpa perlu mengunduh aplikasi tambahan, serta rasional dalam penghematan anggaran negara. Poin 4 (A): Terbuka pada masukan teknis eksternal, namun berisiko bias kepentingan komersial vendor jika tanpa kajian mandiri. Poin 3 (B): Menghemat anggaran TI tetapi mundur dari kemudahan pengumpulan dan olah data digital. Poin 2 (C) & Poin 1 (E): Tetap menimbulkan pemborosan anggaran dan memperparah fragmentasi aplikasi pemerintah.",
  },
  {
    id: "cpns26_tkp_tik_60",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Etika Komunikasi Cepat pada Kanal Layanan Pengaduan Daring",
    question:
      "Sebagai admin kanal pengaduan daring resmi instansi (SP4N-LAPOR! dan pesan layanan), Anda menerima pesan beruntun berhuruf kapital dan bernada emosional dari warga yang mengeluhkan keterlambatan pencetakan dokumennya. Respons profesional Anda adalah:",
    options: [
      { id: "a", text: "Mengirim balasan otomatis standar bahwa laporan keterlambatan telah tercatat di sistem pengaduan untuk ditindaklanjuti." },
      { id: "b", text: "Menunda balasan selama beberapa hari kerja agar emosi warga mereda terlebih dahulu sebelum masuk tahap klarifikasi berkas." },
      { id: "c", text: "Tetap empatik, meminta nomor registrasi untuk mengecek sistem, memberi estimasi jelas, serta memantau hingga selesai." },
      { id: "d", text: "Membalas dengan nada tegas dan kalimat singkat bahwa petugas sedang menangani ribuan berkas sehingga warga perlu bersabar." },
      { id: "e", text: "Membatasi akses akun pengirim pada kanal pesan resmi sementara waktu karena cara penyampaiannya dianggap kurang santun." },
    ],
    correct: "c",
    scores: { a: 4, b: 3, c: 5, d: 2, e: 1 },
    discussion:
      "Poin 5 (C): Menggabungkan kecerdasan emosional pelayanan publik (tenang dan empatik) dengan pemanfaatan pelacakan sistem digital untuk memberi kepastian progres nyata dan memantau penyelesaian hingga tuntas. Poin 4 (A): Cepat dan sopan menanggapi, tetapi balasan generik belum memeriksa posisi berkas riil pemohon. Poin 3 (B): Menunda respons melanggar standar waktu layanan (SLA) dan memperbesar kekecewaan warga. Poin 2 (D) & Poin 1 (E): Bersikap defensif atau membatasi akses warga mencederai hak layanan publik.",
  },
  {
    id: "cpns26_tkp_tik_61",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Kepatuhan Kebijakan Penguncian Layar & Meja Bersih",
    question:
      "Saat hendak mengikuti rapat singkat selama 15 menit, Anda melihat komputer rekan di meja sebelah masih menyala dalam keadaan masuk ke aplikasi penganggaran dan tidak terkunci, sementara tamu eksternal melintas di koridor. Tindakan paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mengunci layar (Win+L) tanpa membuka data apa pun, lalu mengingatkan rekan secara santun soal kebijakan kunci layar." },
      { id: "b", text: "Menyampaikan pengingat mengenai pentingnya penguncian layar di grup koordinasi bidang disertai contoh foto area meja kerja." },
      { id: "c", text: "Tidak menyentuh perangkat milik rekan karena menjaga batas privasi meja kerja sambil berharap ia segera kembali dari luar." },
      { id: "d", text: "Memutus aliran daya pada stopkontak komputer tersebut agar tampilan aplikasi penganggaran langsung padam dari jangkauan tamu." },
      { id: "e", text: "Membuka rincian pos anggaran yang tampil pada layar rekan untuk memeriksa kesesuaiannya sebelum menutup jendela aplikasi." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Segera menutup celah keamanan fisik dan akses (screen lock & clean desk policy) tanpa mengintip data atau merusak pekerjaan yang belum tersimpan, dilanjutkan pengingat santun secara pribadi. Poin 4 (B): Berniat menegakkan disiplin keamanan tim, namun mengunggah foto meja rekan di grup mempermalukan secara terbuka dan tidak segera mengunci layar. Poin 3 (C): Membiarkan akun penganggaran aktif terbuka selama tamu melintas. Poin 2 (D): Memutus daya paksa berisiko merusak berkas dan perangkat. Poin 1 (E): Mengakses data pada akun milik orang lain melanggar kewenangan akses.",
  },
  {
    id: "cpns26_tkp_tik_62",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Uji Coba Pengguna (UAT) Sebelum Peluncuran Aplikasi Baru",
    question:
      "Instansi Anda akan meluncurkan pembaruan besar aplikasi perizinan daring pada Senin depan. Sebagai perwakilan operasional dalam User Acceptance Testing (UAT), Anda mendapati tombol unggah dokumen sering gagal pada peramban ponsel mayoritas warga. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menyampaikan secara lisan pada akhir rapat UAT bahwa fitur unggah sesekali menemui kendala saat dibuka dari ponsel." },
      { id: "b", text: "Menyerahkan penilaian kelayakan fitur tersebut ke vendor TI karena pengujian teknis berada dalam lingkup kontraknya." },
      { id: "c", text: "Mengusulkan imbauan di beranda portal agar pemohon mengakses layanan perizinan memakai komputer atau laptop." },
      { id: "d", text: "Tetap menandatangani berita acara lulus uji agar jadwal peluncuran seremonial pimpinan pada Senin depan tidak bergeser." },
      { id: "e", text: "Mendokumentasikan langkah reproduksi bug dan tipe peramban ke pengembang, mengusulkan perbaikan prarilis, lalu uji ulang." },
    ],
    correct: "e",
    scores: { a: 4, b: 3, c: 2, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Menjalankan peran UAT secara disiplin dan berbasis bukti teknis yang mudah direproduksi pengembang (langkah, tangkapan layar, peramban), meminta perbaikan kritis sebelum rilis publik, serta ikut menguji ulang. Poin 4 (A): Menyampaikan kendala, namun laporan lisan tanpa bukti reproduksi memperlambat perbaikan pengembang. Poin 3 (B): Melepas tanggung jawab pemilik proses bisnis pada sesi UAT. Poin 2 (C): Membatasi akses ke laptop menyulitkan mayoritas warga pengguna ponsel. Poin 1 (D): Meloloskan aplikasi cacat demi seremoni merugikan pelayanan publik.",
  },
  {
    id: "cpns26_tkp_tik_63",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Literasi Verifikasi Sumber Sebelum Berbagi Informasi Kerja",
    question:
      "Beredar berkas PDF di grup antar-ASN yang disebut sebagai draf aturan pemotongan tunjangan kinerja tanpa nomor surat dan tanpa tautan portal JDIH atau kementerian. Beberapa rekan mulai resah dan hendak meneruskannya ke grup unit lain. Sikap bijak Anda adalah:",
    options: [
      { id: "a", text: "Memilih tidak ikut meneruskan berkas PDF tersebut ke grup unit lain demi menjaga ketenangan di lingkungan kerja pribadi." },
      { id: "b", text: "Menahan penyebaran pesan, mengecek keabsahan lewat portal JDIH dan situs resmi, lalu membagikan hasil verifikasi ke tim." },
      { id: "c", text: "Mengubah judul berkas menjadi bahan diskusi internal sebelum dibagikan agar rekan tidak menganggapnya sebagai aturan final." },
      { id: "d", text: "Meneruskan berkas itu ke seluruh grup pegawai bidang supaya rekan kerja bisa bersiap lebih awal jika kebijakan benar terbit." },
      { id: "e", text: "Menuliskan komentar kritis di grup tentang kebiasaan perubahan aturan mendadak tanpa memastikan dahulu kebenaran dokumennya." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Mempraktikkan literasi digital ASN (saring sebelum sharing) berbasis kanal regulasi sah (JDIH dan situs resmi instansi) serta proaktif membagikan hasil klarifikasi fakta untuk mencegah kepanikan akibat disinformasi. Poin 4 (A): Bijak menahan diri secara pribadi, namun tidak meluruskan informasi sehingga rekan lain tetap berisiko menyebarkan hoaks. Poin 3 (C): Mengganti label judul tetap menyebarkan dokumen tidak terverifikasi. Poin 2 (D) & Poin 1 (E): Memperluas kepanikan dan prasangka tanpa dasar fakta resmi.",
  },
  {
    id: "cpns26_tkp_tik_64",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pemanfaatan Analitik Data untuk Jam Puncak Antrean",
    question:
      "Dari log antrean digital tiga bulan terakhir, Anda melihat lonjakan selalu terjadi setiap Senin dan Kamis pukul 09.00-11.00, sedangkan loket lengang di atas pukul 13.00. Rekomendasi berbasis data paling tepat bagi kepala layanan adalah:",
    options: [
      { id: "a", text: "Mengusulkan peningkatan target kecepatan pemeriksaan berkas per petugas loket saat Senin dan Kamis pagi agar antrean terurai." },
      { id: "b", text: "Menyimpan hasil log antrean tiga bulan itu sebagai lampiran arsip laporan tahunan unit tanpa perlu mengubah pola operasional." },
      { id: "c", text: "Mengatur piket lebih padat di jam puncak, membuka slot janji temu daring ke sesi siang, dan menampilkan indikator lengang." },
      { id: "d", text: "Memangkas kuota penerimaan berkas menjadi separuhnya setiap Senin dan Kamis pagi supaya ruang tunggu tidak terlalu penuh." },
      { id: "e", text: "Menutup layanan tatap muka setiap Senin dan Kamis pagi lalu mengalihkan seluruh jadwal pemeriksaan berkas ke hari lainnya." },
    ],
    correct: "c",
    scores: { a: 4, b: 3, c: 5, d: 2, e: 1 },
    discussion:
      "Poin 5 (C): Mengubah data log operasional menjadi kebijakan berbasis bukti (data-driven public service) lewat penyesuaian piket jam puncak, pemerataan beban melalui slot janji temu daring ke sesi siang, dan informasi jam lengang bagi warga. Poin 4 (A): Berusaha menjaga kapasitas, tetapi membebani petugas tanpa penataan jadwal atau manajemen permintaan rawan menurunkan ketelitian. Poin 3 (B): Tidak memanfaatkan temuan data untuk perbaikan layanan. Poin 2 (D) & Poin 1 (E): Mengurangi akses dan hak layanan masyarakat.",
  },
  {
    id: "cpns26_tkp_tik_65",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pengelolaan Hak Akses Pegawai Mutasi/Pensiun",
    question:
      "Sebagai admin aplikasi internal unit, Anda mengetahui dua pegawai sudah mutasi ke instansi lain sejak dua pekan lalu, tetapi akun administrator mereka pada sistem layanan unit masih aktif. Langkah paling tepat yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Mencabut akses kedua akun tersebut sekaligus menghapus seluruh catatan log kerja lamanya agar basis data lebih rapi." },
      { id: "b", text: "Menunggu pengajuan surat permohonan penonaktifan akun resmi dari kedua pegawai bersangkutan sesuai kelengkapan berkas." },
      { id: "c", text: "Mengganti nama profil pada kedua akun administrator lama itu untuk langsung dipakai oleh pegawai pengganti yang baru masuk." },
      { id: "d", text: "Mencabut hak akses sesuai SOP offboarding berdasar SK mutasi, menjaga arsip log audit, serta menyelaraskan alur kepegawaian." },
      { id: "e", text: "Membiarkan kedua akun tetap aktif sementara waktu untuk berjaga-jaga apabila unit membutuhkan bantuan teknis jarak jauh." },
    ],
    correct: "d",
    scores: { a: 4, b: 3, c: 2, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Menerapkan manajemen siklus hidup identitas (IAM offboarding) dan prinsip least privilege berbasis SK mutasi, tetap menjaga jejak audit (audit trail), sekaligus membenahi sinkronisasi rutin dengan bagian kepegawaian. Poin 4 (A): Tepat mencabut akses, namun menghapus riwayat log aktivitas melanggar ketentuan jejak audit sistem pemerintahan. Poin 3 (B): Bersikap pasif memperpanjang celah akses tidak berwenang. Poin 2 (C): Menggunakan ulang akun orang lain mengaburkan akuntabilitas audit. Poin 1 (E): Membiarkan akses admin aktif bagi mantan pegawai membuka ancaman keamanan serius.",
  },
  {
    id: "cpns26_tkp_tik_66",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Komunikasi Visual Infografis Kebijakan untuk Masyarakat",
    question:
      "Instansi Anda menerbitkan petunjuk teknis layanan baru setebal 45 halaman berbahasa hukum kaku yang sulit dicerna warga awam, sehingga banyak pemohon keliru melengkapi berkas. Upaya komunikasi digital paling efektif yang Anda gagas adalah:",
    options: [
      { id: "a", text: "Mengunggah tangkapan layar halaman daftar isi serta nomor pasal utama petunjuk teknis tersebut di kanal media sosial resmi." },
      { id: "b", text: "Membuat infografis alur, checklist syarat, dan video 60 detik berbahasa sederhana dengan tautan naskah aturan lengkap." },
      { id: "c", text: "Meringkas petunjuk teknis menjadi satu paragraf pengumuman umum di beranda situs tanpa merinci daftar berkas persyaratan." },
      { id: "d", text: "Menyiapkan skrip jawaban lisan bagi petugas telepon untuk menjelaskan aturan baru tersebut jika ada warga yang menghubungi." },
      { id: "e", text: "Memasang imbauan di beranda situs agar warga membaca utuh dokumen 45 halaman tersebut terlebih dulu sebelum datang ke loket." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Menggunakan komunikasi digital berpusat pada warga (infografis alur, daftar periksa, dan video singkat berbahasa sederhana) tanpa mengorbankan kepastian hukum karena tetap menautkan naskah peraturan resmi lengkap. Poin 4 (A): Berupaya mempermudah navigasi isi dokumen, tetapi tangkapan layar daftar isi tetap berbahasa teknis dan belum praktis bagi warga awam. Poin 3 (C): Ringkasan tanpa rincian syarat tetap memicu kesalahan berkas. Poin 2 (D): Bersifat reaktif menunggu telepon. Poin 1 (E): Membebankan bahasa hukum kaku ke masyarakat menurunkan efektivitas layanan.",
  },
  {
    id: "cpns26_tkp_tik_67",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Etika Penggunaan Media Sosial Selama Jam Kerja",
    question:
      "Anda melihat seorang rekan di loket pelayanan kerap membuka siaran langsung (live streaming) media sosial pribadi di meja kerjanya sambil melayani warga sehingga wajah pemohon dan berkas kependudukan sempat terekam kamera. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengingatkannya santun untuk segera menyetop siaran demi UU PDP dan etika layanan, lalu melapor ke koordinator loket." },
      { id: "b", text: "Mencatat kejadian tersebut untuk dilaporkan secara tertulis kepada koordinator loket saat evaluasi akhir hari kerja nanti." },
      { id: "c", text: "Merekam singkat suasana loket sebagai bukti objektif lalu mengunggah pengingat anonim di kanal diskusi internal pegawai." },
      { id: "d", text: "Memilih tidak menegur rekan tersebut selama jumlah berkas pemohon yang berhasil ia selesaikan masih sesuai target harian." },
      { id: "e", text: "Ikut menyapa penonton siaran langsung rekan tersebut secara singkat agar suasana ruang pelayanan terlihat ramah dan terbuka." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menghentikan segera paparan data pribadi warga (wajah dan berkas kependudukan sesuai UU PDP) dengan cara santun dan profesional di lokasi, serta menindaklanjutinya ke koordinator loket untuk penegasan disiplin layanan. Poin 4 (B): Patuh pada jalur pelaporan, namun membiarkan perekaman dan kebocoran data warga terus berlangsung hingga sore hari. Poin 3 (C): Merekam balik area loket justru menambah salinan data visual pemohon di perangkat tidak resmi. Poin 2 (D) & Poin 1 (E): Menormalisasi pelanggaran privasi warga dan etika ASN.",
  },
  {
    id: "cpns26_tkp_tik_68",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Memelihara Aset Perangkat Keras Dinas",
    question:
      "Laptop dinas yang Anda gunakan mulai sering panas berlebih dan baterai cepat habis, sementara notifikasi pembaruan sistem operasi wajib dari tim TI muncul tiap hari. Tindakan paling bertanggung jawab terhadap fasilitas TIK negara adalah:",
    options: [
      { id: "a", text: "Menjalankan seluruh pembaruan keamanan sistem operasi terlebih dahulu sambil memantau suhu perangkat pada penggunaan harian." },
      { id: "b", text: "Membawa laptop dinas tersebut ke gerai servis komputer di luar kantor guna mempercepat pembersihan kipas dan ganti baterai." },
      { id: "c", text: "Menunda pembaruan sistem sambil tetap memakai perangkat sampai rusak total agar masuk prioritas pengadaan unit baru tahun ini." },
      { id: "d", text: "Mencadangkan data kerja, menjalankan patch keamanan resmi, dan mengajukan tiket pemeliharaan TI/pengelola BMN prosedural." },
      { id: "e", text: "Menggunakan sementara laptop dinas cadangan milik rekan yang sedang cuti tanpa pencatatan berita acara serah terima aset." },
    ],
    correct: "d",
    scores: { a: 4, b: 3, c: 2, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Memelihara Barang Milik Negara (BMN) TIK secara utuh dan aman melalui pencadangan data kerja, kepatuhan pembaruan sistem keamanan resmi, serta pelaporan perawatan perangkat keras sesuai prosedur TI/pengelola BMN. Poin 4 (A): Patuh pada pembaruan keamanan siber, namun belum menindaklanjuti gejala kerusakan keras yang bisa menyebabkan kegagalan perangkat mendadak. Poin 3 (B): Membawa perangkat dinas ke servis luar tanpa izin melanggar prosedur BMN dan berisiko kebocoran data penyimpanan. Poin 2 (C) & Poin 1 (E): Tidak akuntabel dalam menjaga aset TIK negara.",
  },
  {
    id: "cpns26_tkp_tik_69",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pembelajaran Mandiri Keterampilan Digital Baru",
    question:
      "Instansi Anda merencanakan penerapan sistem pelaporan berbasis Business Intelligence (BI) enam bulan ke depan, sementara pelatihan resminya baru dijadwalkan untuk perwakilan kepala seksi. Sikap adaptif terbaik Anda sebagai pelaksana adalah:",
    options: [
      { id: "a", text: "Mempelajari dasar alat BI itu secara mandiri di luar jam layanan agar kesiapan pribadi Anda unggul saat implementasi dimulai." },
      { id: "b", text: "Menunggu jadwal surat tugas pelatihan lanjutan bagi staf pelaksana resmi diterbitkan agar materi belajarnya seragam di unit." },
      { id: "c", text: "Menyampaikan keberatan di rapat bidang karena pegawai pelaksana tidak diikutsertakan dalam gelombang pelatihan tahap pertama." },
      { id: "d", text: "Mengajukan pemindahan tugas ke bagian administrasi umum yang alur pelaporannya masih bertumpu pada format dokumen standar." },
      { id: "e", text: "Belajar mandiri lewat modul resmi, berlatih memakai data simulasi non-rahasia, dan siap berbagi pengetahuan ke rekan tim." },
    ],
    correct: "e",
    scores: { a: 4, b: 3, c: 2, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Menunjukkan growth mindset adaptif sekaligus kolaboratif dan sadar keamanan: belajar mandiri melalui modul resmi, berlatih memakai data simulasi non-rahasia, serta siap membagikan pemahaman kepada rekan tim saat implementasi. Poin 4 (A): Memiliki inisiatif belajar mandiri yang kuat, namun masih berorientasi keunggulan individu tanpa semangat berbagi ke tim. Poin 3 (B): Terlalu pasif menunggu pelatihan formal. Poin 2 (C) & Poin 1 (D): Menghindari kesiapan menghadapi transformasi digital organisasi.",
  },
  {
    id: "cpns26_tkp_tik_70",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Standar Metadata & Pencarian Informasi Publik (PPID)",
    question:
      "Portal PPID instansi Anda banyak dikeluhkan wartawan dan peneliti karena dokumen laporan kinerja yang diunggah berupa pindaian gambar miring yang tidak bisa dicari teksnya (non-searchable PDF) tanpa judul deskriptif. Perbaikan standar kerja paling tepat adalah:",
    options: [
      { id: "a", text: "Merapikan penamaan judul seluruh berkas laporan kinerja di portal agar terlihat sistematis meski isi file masih berupa gambar." },
      { id: "b", text: "Tetap mengunggah hasil pindaian dokumen cetak seperti prosedur biasa karena dianggap lebih cepat daripada ekspor berkas asli." },
      { id: "c", text: "Menerapkan unggah dokumen digital asli (searchable PDF/CSV terbuka) bermetadata jelas serta membenahi arsip prioritas." },
      { id: "d", text: "Menyarankan wartawan dan peneliti menghubungi meja PPID langsung untuk menyalin angka laporan kinerja yang mereka butuhkan." },
      { id: "e", text: "Menurunkan sementara berkas laporan kinerja tahun sebelumnya dari portal PPID agar keluhan kualitas dokumen tidak bertambah." },
    ],
    correct: "c",
    scores: { a: 4, b: 3, c: 5, d: 2, e: 1 },
    discussion:
      "Poin 5 (C): Menerapkan standar keterbukaan informasi modern (format machine-readable dan searchable PDF/CSV sesuai prinsip Satu Data/open data) dilengkapi judul serta metadata jelas, disertai pembenahan bertahap arsip prioritas. Poin 4 (A): Memperbaiki penamaan berkas, tetapi konten pindaian gambar tetap menyulitkan pencarian teks dan pengolahan data oleh publik. Poin 3 (B) & Poin 2 (D): Kurang berorientasi pada kemudahan akses informasi publik. Poin 1 (E): Menurunkan dokumen kinerja mengurangi transparansi lembaga.",
  },
  {
    id: "cpns26_tkp_tik_71",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Verifikasi Permintaan Perubahan Rekening via Pesan Instan",
    question:
      "Sebagai staf keuangan, Anda menerima pesan WhatsApp dari nomor tak dikenal berfoto profil direktur perusahaan rekanan, meminta pembayaran proyek besok dialihkan ke rekening pribadi baru karena rekening perusahaan diblokir. Tindakan pengamanan paling tepat adalah:",
    options: [
      { id: "a", text: "Menolak permintaan tersebut dan langsung memblokir nomor pengirim tanpa menindaklanjuti ke pihak lain di tim keuangan." },
      { id: "b", text: "Menolak ubah rekening via chat, memverifikasi ke nomor resmi dan syarat adendum kontrak, lalu memperingatkan tim keuangan." },
      { id: "c", text: "Mentransfer sebagian kecil nominal pembayaran dulu ke rekening baru tersebut untuk memastikan dana benar diterima pihak rekanan." },
      { id: "d", text: "Meminta pengirim melampirkan foto KTP direktur dan surat pernyataan singkat via chat sebelum memproses pengalihan rekening." },
      { id: "e", text: "Mengubah rekening tujuan sesuai pesan itu agar jadwal pencairan proyek rekanan besok tidak mengalami keterlambatan." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Menerapkan verifikasi lintas kanal (out-of-band verification) melalui kontak resmi perusahaan, mewajibkan prosedur adendum/dokumen kontrak sah untuk perubahan rekening, serta memperingatkan tim keuangan terhadap modus penipuan rekayasa sosial (Business Chat Compromise). Poin 4 (A): Berhasil melindungi transaksi yang Anda pegang, tetapi tidak mengonfirmasi ke rekanan maupun memperingatkan staf keuangan lain. Poin 3 (C), Poin 2 (D), dan Poin 1 (E): Tetap membuka kerugian langsung bagi keuangan negara karena foto KTP dan pesan instan sangat mudah dipalsukan.",
  },
  {
    id: "cpns26_tkp_tik_72",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pengurangan Kertas (Paperless) dalam Rapat Pimpinan",
    question:
      "Setiap pekan unit Anda mencetak ratusan lembar bahan rapat yang sebagian besar langsung berakhir di tempat sampah usai rapat. Anda ingin mengusulkan transisi rapat tanpa kertas (paperless) secara efektif tanpa menyulitkan peserta senior. Langkah terbaik adalah:",
    options: [
      { id: "a", text: "Mengirimkan berkas bahan rapat digital berukuran penuh ke grup pesan beberapa menit sebelum rapat dimulai agar hemat kertas." },
      { id: "b", text: "Memberlakukan aturan bebas kertas penuh mulai rapat pekan depan dengan pemberitahuan singkat agar seluruh peserta langsung siap." },
      { id: "c", text: "Tetap mencetak seluruh berkas bahan rapat seperti pola lama demi menghormati kebiasaan membaca sebagian peserta rapat senior." },
      { id: "d", text: "Mengirim tautan dokumen H-1 via kanal resmi, menayangkan slide ringkas, dan menyediakan cetak terbatas bagi yang perlu." },
      { id: "e", text: "Mengimbau masing-masing peserta mencetak sendiri bahan rapat yang dianggap penting menggunakan fasilitas di meja kerja sendiri." },
    ],
    correct: "d",
    scores: { a: 4, b: 3, c: 2, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Menjalankan manajemen perubahan digital ramah pengguna: mendistribusikan bahan ramah layar H-1 lewat kanal resmi, menampilkan ringkasan di proyektor, dan menyediakan cetakan terbatas bagi yang membutuhkan sehingga hemat ATK sekaligus inklusif bagi peserta senior. Poin 4 (A): Sudah beralih digital, tetapi pengiriman berkas besar mendadak menyulitkan persiapan peserta. Poin 3 (B): Penerapan mendadak tanpa masa adaptasi memicu resistensi. Poin 2 (C) & Poin 1 (E): Mempertahankan pemborosan kertas atau memindahkan beban pencetakan ke pegawai.",
  },
  {
    id: "cpns26_tkp_tik_73",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Etika Penggunaan Akun Resmi & Batas Opini Pribadi",
    question:
      "Anda memegang akses akun media sosial resmi instansi. Suatu sore Anda ingin menulis tanggapan pribadi atas sebuah isu politik hangat yang sedang ramai dibahas warganet. Prinsip tata kelola akun digital pemerintah yang benar adalah:",
    options: [
      { id: "a", text: "Memisahkan tegas akun kerja dan pribadi di profil berbeda agar tak salah unggah, serta tetap menjaga etika netralitas ASN." },
      { id: "b", text: "Menuliskan tanggapan tersebut melalui akun media sosial pribadi Anda yang terpasang pada aplikasi sama dengan akun dinas." },
      { id: "c", text: "Menulis komentar normatif melalui akun resmi instansi selama tidak menyebut nama kandidat atau partai politik secara eksplisit." },
      { id: "d", text: "Mengunggah pendapat singkat di akun resmi untuk menguji respons audiens lalu segera menghapusnya dalam hitungan beberapa menit." },
      { id: "e", text: "Berpartisipasi aktif menyampaikan opini politik lewat akun resmi instansi agar kanal komunikasi lembaga dinilai responsif." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menggabungkan kepatuhan mutlak pada netralitas ASN dengan pengendalian teknis pemisahan profil/peramban akun kerja dan akun pribadi sehingga risiko salah unggah (misposting) pada kanal lembaga tercegah tuntas. Poin 4 (B): Memakai akun pribadi sudah jauh lebih tepat, tetapi berada di aplikasi yang sama tetap rawan salah akun sekaligus tetap wajib menjaga etika netralitas ASN. Poin 3 (C), Poin 2 (D), dan Poin 1 (E): Menggunakan akun resmi lembaga untuk isu politik melanggar netralitas dan merusak kredibilitas instansi.",
  },
  {
    id: "cpns26_tkp_tik_74",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Kolaborasi Lintas Unit dalam Penyusunan SOP Layanan Digital",
    question:
      "Aplikasi perizinan daring baru telah selesai dibangun oleh tim TI, tetapi petugas operasional di lapangan bingung menentukan pihak penanggung jawab saat berkas warga ditolak sistem akibat format tidak sesuai. Langkah paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menyusun catatan panduan penanganan kendala di meja kerja Anda sendiri agar permohonan warga pada loket Anda tetap lancar." },
      { id: "b", text: "Menyarankan penundaan operasional aplikasi baru secara menyeluruh sampai seluruh kemungkinan galat format hilang total." },
      { id: "c", text: "Menginisiasi rapat operasional, TI, dan pengaduan untuk menyusun SOP kendala (FAQ, eskalasi tiket, SLA) plus simulasi." },
      { id: "d", text: "Meminta masing-masing petugas loket menyesuaikan solusi penanganan secara fleksibel sesuai situasi pemohon yang datang." },
      { id: "e", text: "Mengembalikan pengelolaan aplikasi ke tim TI untuk menambahkan panduan rinci karena kerumitan berasal dari desain sistem." },
    ],
    correct: "c",
    scores: { a: 4, b: 3, c: 5, d: 2, e: 1 },
    discussion:
      "Poin 5 (C): Memahami bahwa keberhasilan layanan digital membutuhkan keselarasan teknologi, proses (SOP penanganan kendala, FAQ, jalur eskalasi tiket, SLA), dan kesiapan SDM melalui kolaborasi lintas unit serta simulasi bersama. Poin 4 (A): Inisiatif pribadi yang membantu loket sendiri, namun belum memberi standar seragam bagi seluruh petugas lapangan. Poin 3 (B): Menunda operasional menunggu kesempurnaan mutlak tidak realistis dan menghambat layanan. Poin 2 (D): Solusi spontan tanpa SOP menciptakan standar layanan tidak konsisten. Poin 1 (E): Mentalitas silo saling melempar tanggung jawab menghambat pemecahan masalah.",
  },
  {
    id: "cpns26_tkp_tik_75",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Keberlanjutan & Transfer Pengetahuan Sistem Digital",
    question:
      "Anda baru merancang dasbor pemantauan realisasi anggaran otomatis yang sangat membantu pimpinan. Bulan depan Anda akan berangkat tugas belajar selama satu tahun. Tindakan paling bertanggung jawab agar inovasi digital tersebut tetap berjalan adalah:",
    options: [
      { id: "a", text: "Menyerahkan tautan dasbor beserta hak akses penyuntingan kepada kepala bidang pada pekan terakhir sebelum keberangkatan." },
      { id: "b", text: "Menawarkan komitmen untuk tetap memperbarui dan memelihara rumus dasbor tersebut dari jarak jauh selama masa tugas belajar." },
      { id: "c", text: "Mengunci seluruh rumus dasbor dengan kata sandi pribadi agar tidak rusak terubah lalu memberikan akses lihat ke staf lain." },
      { id: "d", text: "Menyarankan unit kembali memakai pencatatan tabel manual sementara selama Anda tugas belajar supaya tidak terjadi galat rumus." },
      { id: "e", text: "Menyusun dokumentasi operasional, mengalihkan kepemilikan file ke repositori unit, serta melatih dua rekan pengganti." },
    ],
    correct: "e",
    scores: { a: 4, b: 3, c: 2, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Menjamin keberlanjutan aset inovasi digital kelembagaan (institutional knowledge transfer) lewat dokumentasi teknis lengkap, pengalihan kepemilikan resmi ke repositori unit, serta pelatihan minimal dua rekan pengganti. Poin 4 (A): Menyerahkan akses resmi kepada pimpinan, tetapi tanpa dokumentasi dan pelatihan operasional dasbor berisiko terhenti saat menemui kendala. Poin 3 (B): Bergantung pada individu dari jarak jauh tidak berkelanjutan dan mengganggu fokus tugas belajar. Poin 2 (C) & Poin 1 (D): Menghambat pengembangan aset digital instansi atau mundur kembali ke proses manual.",
  },
];
