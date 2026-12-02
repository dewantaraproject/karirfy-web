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
      { id: "a", text: "Mengirim berkas tersebut ke grup obrolan bidang supaya beberapa staf bisa berbagi tugas verifikasi data penerima dari rumah." },
      { id: "b", text: "Mengunggah data bansos ke tautan awan terbuka berbatas waktu agar rekan mudah membukanya lewat layar ponsel di rumah." },
      { id: "c", text: "Menolak pengiriman lewat kanal pribadi sesuai UU PDP, lalu menyediakan akses berbasis peran resmi atau data anonim yang aman." },
      { id: "d", text: "Menyampaikan penolakan singkat atas pengiriman file penerima bansos ke grup pesan tanpa menawarkan jalur akses kerja lainnya." },
      { id: "e", text: "Mengirimkan berkas spreadsheet lewat pesan pribadi langsung agar rekan segera menghapusnya begitu pengecekan di rumah selesai." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Mematuhi asas keamanan dan minimisasi data UU PDP dengan menolak kanal pribadi sekaligus solutif menyediakan akses berbasis peran di sistem resmi atau data anonim. Poin 4 (D): Tegas menjaga kerahasiaan data pribadi warga, namun kurang kolaboratif menyediakan alternatif jalur verifikasi resmi bagi rekan. Poin 3 (E): Pengiriman berkas NIK lewat aplikasi pesan pribadi tanpa kontrol akses instansi tetap rentan kebocoran data. Poin 2 (A): Membagikan ribuan NIK dan alamat lengkap di grup obrolan melanggar pembatasan akses data pribadi. Poin 1 (B): Tautan awan terbuka mengekspos data pribadi penerima bantuan sosial secara massal ke pihak tak berwenang.",
  },
  {
    id: "cpns26_tkp_tik_42",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Implementasi Tanda Tangan Elektronik (TTE) Tersertifikasi",
    question:
      "Instansi Anda mulai menerapkan Tanda Tangan Elektronik (TTE) tersertifikasi BSrE untuk mempercepat penerbitan surat keputusan. Seorang pejabat senior mengusulkan agar tetap menempelkan gambar pindaian (scan) tanda tangan basah pada PDF karena dinilai lebih cepat. Sikap profesional Anda adalah:",
    options: [
      { id: "a", text: "Mengirimkan salinan regulasi TTE lewat surel resmi, merangkum dasar hukum secara sistematis, lalu menunggu tanggapan beliau." },
      { id: "b", text: "Menerapkan TTE pada dokumen yang Anda proses sembari membiarkan naskah lain memakai gambar pindaian untuk sementara waktu." },
      { id: "c", text: "Menolak usulan pejabat tersebut secara lugas di tengah rapat karena menempel gambar scan dianggap menyalahi ketentuan kantor." },
      { id: "d", text: "Mengikuti usulan pemakaian gambar pindaian pada surat mendesak agar ritme penerbitan keputusan tidak mengalami keterlambatan." },
      { id: "e", text: "Menjelaskan kekuatan hukum TTE BSrE dibanding gambar pindaian sambil mendampingi langsung aktivasi sertifikat beliau." },
    ],
    correct: "e",
    scores: { a: 4, b: 3, c: 2, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Mengedukasi keunggulan kepastian hukum dan keamanan anti-pemalsuan TTE tersertifikasi BSrE sekaligus mendampingi langsung proses aktivasinya. Poin 4 (A): Memberikan rujukan regulasi secara formal, tetapi belum mengatasi hambatan teknis praktis yang dihadapi pejabat senior. Poin 3 (B): Membiarkan standar ganda keamanan dokumen melemahkan keabsahan persuratan elektronik unit. Poin 2 (C): Penyampaian lugas di depan forum tanpa pendampingan berisiko memicu resistensi terhadap adopsi SPBE. Poin 1 (D): Gambar pindaian tanda tangan mudah disalin atau dipalsukan serta lemah secara pembuktian elektronik.",
  },
  {
    id: "cpns26_tkp_tik_43",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Phishing & Lampiran Berbahaya pada Email Dinas",
    question:
      "Anda menerima surel dinas dari alamat domain yang sedikit berbeda dari domain resmi kementerian, berisi lampiran berekstensi '.exe' berjudul 'Pembaruan Skema Tunjangan Pegawai - Segera Buka'. Langkah paling tepat yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Mengunduh lampiran di ponsel pribadi secara terpisah, memeriksa isi dokumen secara objektif, dan menjaga jaringan resmi aman." },
      { id: "b", text: "Membiarkan lampiran .exe tetap tertutup untuk menandainya sebagai phishing sambil melapor ke tim CSIRT agar rekan unit waspada." },
      { id: "c", text: "Menghapus surel beserta lampirannya dari kotak masuk pribadi secara langsung agar komputer kerja Anda tetap aman dari gangguan." },
      { id: "d", text: "Meneruskan surel lengkap dengan lampirannya kepada rekan satu bidang guna memastikan apakah pengirimnya benar berasal dari kantor." },
      { id: "e", text: "Membuka lampiran di komputer kantor setelah memindainya memakai antivirus karena materinya menyangkut skema hak tunjangan pegawai." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 4, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Menerapkan respons insiden phishing terbaik: tidak membuka file eksekusi berbahaya, melapor ke CSIRT untuk pemblokiran domain, dan memperingatkan rekan. Poin 4 (C): Melindungi perangkat sendiri, tetapi tidak melapor ke tim keamanan siber membuat rekan lain tetap terancam menjadi korban. Poin 3 (A): Membuka lampiran berbahaya di perangkat pribadi tetap berisiko infeksi malware dan pencurian data pegawai. Poin 2 (D): Meneruskan lampiran '.exe' berbahaya memperbesar potensi infeksi di seluruh unit kerja. Poin 1 (E): Menjalankan file eksekusi dari pengirim palsu berisiko langsung menginfeksi jaringan kantor.",
  },
  {
    id: "cpns26_tkp_tik_44",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Aksesibilitas Layanan Digital bagi Lansia & Disabilitas",
    question:
      "Instansi Anda merilis video panduan layanan bantuan daring tanpa takarir teks (subtitle) maupun bahasa isyarat, serta memasang kode verifikasi OTP berdurasi 30 detik yang kerap kedaluwarsa sebelum warga lansia dan penyandang disabilitas tuli selesai mengetik. Langkah inklusif terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menyarankan warga lansia beserta penyandang disabilitas tuli meminta bantuan tetangga atau jasa pengisian formulir di sekitar loket." },
      { id: "b", text: "Menyusun transkrip tertulis isi video panduan dalam berkas PDF di beranda portal agar pemohon mudah membaca urutan pendaftarannya." },
      { id: "c", text: "Mencatat seluruh masukan kendala tampilan video beserta batas waktu OTP sebagai bahan perbaikan pada siklus pembaruan tahun depan." },
      { id: "d", text: "Mengusulkan penambahan takarir teks pada video panduan dengan perpanjangan durasi OTP ramah lansia serta pojok asistensi loket." },
      { id: "e", text: "Mengusulkan penghapusan fitur verifikasi OTP secara menyeluruh, berkoordinasi resmi, lalu membuka pendaftaran tanpa kode aman." },
    ],
    correct: "d",
    scores: { a: 1, b: 4, c: 3, d: 5, e: 2 },
    discussion:
      "Poin 5 (D): Mewujudkan layanan digital setara bagi penyandang disabilitas tuli dan lansia lewat takarir video, durasi OTP yang manusiawi, serta pojok asistensi loket. Poin 4 (B): Transkrip PDF membantu pemahaman alur video, namun belum menyelesaikan hambatan kedaluwarsanya kode OTP 30 detik pada formulir. Poin 3 (C): Menunda perbaikan hingga tahun depan memperpanjang hambatan akses kelompok rentan yang membutuhkan bantuan segera. Poin 2 (E): Menghapus verifikasi OTP untuk seluruh pendaftar membuka celah pendaftaran palsu dan penyalahgunaan akun. Poin 1 (A): Mengarahkan warga ke pihak luar menambah biaya masyarakat dan memaparkan data pribadi ke pihak tidak berwenang.",
  },
  {
    id: "cpns26_tkp_tik_45",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pemanfaatan AI Generatif secara Etis & Aman",
    question:
      "Untuk mempercepat penyusunan ringkasan laporan, seorang rekan berencana menyalin seluruh dokumen rahasia rapat pimpinan beserta data pribadi pegawai ke layanan AI publik gratis di internet. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mencegah input naskah rahasia maupun data pegawai ke AI publik dengan mengarahkan kerangka anonim yang wajib diverifikasi fakta." },
      { id: "b", text: "Membolehkan pemakaian AI publik tersebut asalkan rekan menghapus seluruh riwayat obrolan segera setelah ringkasan laporan jadi." },
      { id: "c", text: "Menggunakan AI publik secara proaktif, berkoordinasi dengan tim, dan merangkum naskah rapat lain agar target tuntas cepat." },
      { id: "d", text: "Menyarankan rekan menyamarkan nama pegawai tertentu terlebih dahulu sementara angka rahasia rapat tetap diolah melalui AI publik." },
      { id: "e", text: "Mengusulkan larangan total pemakaian seluruh perangkat AI generatif di unit kerja meskipun hanya sebatas memeriksa ejaan umum." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 3, e: 4 },
    discussion:
      "Poin 5 (A): Menjaga keseimbangan adaptasi teknologi dan keamanan data: melarang unggah rahasia/PII ke AI publik, membatasi pada teks anonim, serta mewajibkan verifikasi fakta. Poin 4 (E): Sangat aman mencegah kebocoran data, tetapi pelarangan mutlak menutup peluang pemanfaatan AI yang etis untuk tugas non-sensitif. Poin 3 (D): Menyamarkan sebagian nama tetap membocorkan substansi angka dan strategi rahasia rapat pimpinan ke server pihak ketiga. Poin 2 (B): Menghapus riwayat tampilan tidak menjamin data tidak dicatat atau dipakai melatih model AI publik. Poin 1 (C): Mengunggah naskah rapat rahasia ke layanan AI publik melanggar kerahasiaan jabatan dan UU PDP.",
  },
  {
    id: "cpns26_tkp_tik_46",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Integrasi Data & Penghapusan Duplikasi Input (Satu Data)",
    question:
      "Bidang pendataan UMKM dan bidang bantuan sosial di dinas Anda memakai kode wilayah serta format alamat yang berbeda pada basis data masing-masing, sehingga petugas kecamatan terpaksa mengetik ulang profil warga setiap kali pertukaran daftar penerima dilakukan. Gagasan terbaik yang Anda ajukan adalah:",
    options: [
      { id: "a", text: "Menyusun tabel padanan antarformat kode wilayah kedua bidang agar petugas kecamatan terbantu saat menyalin profil penerima." },
      { id: "b", text: "Mempertahankan struktur basis data terpisah pada masing-masing bidang demi menghormati kewenangan teknis pengelola sistem lama." },
      { id: "c", text: "Menghapus kolom alamat rinci saat pertukaran data lintas bidang supaya pencocokan daftar penerima cukup memakai nama warga saja." },
      { id: "d", text: "Mengusulkan penyeragaman kode wilayah dan metadata sesuai Satu Data Indonesia, serta pertukaran data kolaboratif yang konsisten." },
      { id: "e", text: "Mengadakan rapat antaroperator kecamatan untuk mencatat perbedaan penulisan alamat agar ketelitian penyalinan data meningkat." },
    ],
    correct: "d",
    scores: { a: 4, b: 2, c: 1, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Menerapkan prinsip Satu Data Indonesia (standar data, metadata, dan kode referensi tunggal) sehingga pertukaran lintas bidang berjalan akurat tanpa ketik ulang. Poin 4 (A): Membantu menyelaraskan sementara, tetapi tabel padanan manual tetap rawan tidak sinkron setiap terjadi pembaruan daftar penerima. Poin 3 (E): Mengimbau ketelitian petugas tidak menghilangkan akar masalah berupa ketiadaan standar kode wilayah bersama. Poin 2 (B): Mempertahankan silo struktur data melanggengkan pemborosan kerja dan ketidaksinkronan data warga. Poin 1 (C): Mencocokkan warga hanya berdasar nama tanpa kode wilayah dan alamat rinci memicu kesalahan sasaran bantuan.",
  },
  {
    id: "cpns26_tkp_tik_47",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Manajemen Cadangan Data (Backup) & Kontinuitas Kerja",
    question:
      "Unit Anda sudah menjalankan pencadangan otomatis harian ke server lokal di ruang yang sama, tetapi selama delapan bulan terakhir belum pernah dilakukan uji pemulihan (restore test) maupun penyimpanan salinan cadangan di luar lokasi gedung utama. Langkah antisipatif terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengusulkan uji pemulihan berkala terhadap salinan cadangan dengan replikasi terenkripsi di lokasi terpisah bersama tim TI." },
      { id: "b", text: "Mempertahankan skema cadangan lokal yang sudah berjalan karena proses pencadangan otomatis harian belum pernah menunjukkan galat." },
      { id: "c", text: "Memeriksa catatan log harian server cadangan resmi, mengecek kapasitas secara sistematis, lalu melaporkan statusnya tiap bulan." },
      { id: "d", text: "Mencetak dokumen laporan strategis paling penting setiap akhir kuartal agar tersimpan rapi di ruang arsip lantai bawah kantor." },
      { id: "e", text: "Menyalin arsip cadangan bulanan ke cakram keras eksternal pribadi milik koordinator unit untuk disimpan di rumah sebagai pengaman." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 4, d: 3, e: 2 },
    discussion:
      "Poin 5 (A): Menerapkan standar ketahanan data (backup 3-2-1 dan restore test berkala) agar cadangan terbukti bisa dipulihkan dan tetap selamat jika gedung utama terdampak insiden. Poin 4 (C): Disiplin memantau log harian server lokal, tetapi tanpa uji restore tidak ada kepastian berkas utuh dan penyimpanan satu gedung tetap rentan bencana fisik. Poin 3 (D): Arsip cetak kuartalan tidak menyelamatkan data operasional harian dan sulit dikembalikan ke format digital. Poin 2 (E): Menyimpan cadangan data dinas di media eksternal pribadi di rumah menimbulkan risiko kehilangan fisik serta kebocoran informasi. Poin 1 (B): Mengasumsikan cadangan aman tanpa uji pemulihan dan salinan luar lokasi berisiko kehilangan data permanen saat insiden terjadi.",
  },
  {
    id: "cpns26_tkp_tik_48",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Etika Rapat Daring & Kolaborasi Hibrida",
    question:
      "Anda memimpin rapat koordinasi daring lintas kabupaten beranggotakan 40 peserta. Di awal rapat, beberapa peserta lupa mematikan mikrofon sehingga muncul kebisingan, sementara tautan rapat ikut menyebar ke pihak luar tak diundang. Tindakan sigap Anda adalah:",
    options: [
      { id: "a", text: "Membiarkan ruang rapat berjalan sebagaimana adanya agar suasana koordinasi lintas kabupaten tetap terasa terbuka bagi hadirin." },
      { id: "b", text: "Menegur peserta secara profesional, menertibkan audio sesuai SOP rapat, dan menanyakan identitas peserta asing satu per satu." },
      { id: "c", text: "Mengaktifkan bisu mikrofon massal dengan verifikasi ruang tunggu untuk mengeluarkan pihak luar sebelum mengunci ruang rapat." },
      { id: "d", text: "Langsung mengakhiri sesi rapat saat itu juga guna menerbitkan tautan baru bagi jadwal pertemuan ulang pada pekan berikutnya." },
      { id: "e", text: "Mengingatkan peserta satu per satu lewat kolom obrolan agar mematikan mikrofon sementara Anda tetap melanjutkan paparan awal." },
    ],
    correct: "c",
    scores: { a: 1, b: 3, c: 5, d: 2, e: 4 },
    discussion:
      "Poin 5 (C): Menguasai fitur pengamanan rapat daring (mute all, waiting room, lock meeting) sehingga ketertiban audio dan kerahasiaan pembahasan terjaga tanpa membatalkan rapat. Poin 4 (E): Menjaga kesantunan komunikasi, namun belum mengeluarkan pihak eksternal tak diundang yang mengancam kerahasiaan pembahasan dinas. Poin 3 (B): Menanyakan identitas secara terbuka membuang waktu forum dan belum memakai fitur keamanan teknis ruang rapat. Poin 2 (D): Membatalkan rapat tanpa memanfaatkan fitur kunci ruang membuang waktu 40 peserta lintas kabupaten. Poin 1 (A): Membiarkan pihak tak berwenang hadir pada rapat dinas membahayakan kerahasiaan informasi lembaga.",
  },
  {
    id: "cpns26_tkp_tik_49",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penggunaan Perangkat Lunak Legal & Pembaruan Keamanan",
    question:
      "Beberapa komputer loket pelayanan masih menjalankan perangkat lunak pengolah PDF berlisensi versi lama yang dukungan pembaruan keamanannya sudah dihentikan (end-of-life), namun operator keberatan beralih ke versi legal terbaru karena khawatir tata letak menu berubah. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mempertahankan perangkat lunak versi lama tersebut pada komputer loket dengan tambahan pemindaian antivirus sebelum berkas dibuka." },
      { id: "b", text: "Mengirimkan edaran mengenai risiko celah keamanan perangkat lunak kedaluwarsa agar operator memahami urgensi pembaruan aplikasi." },
      { id: "c", text: "Memperbarui aplikasi hanya di bagian keuangan secara bertahap, berkoordinasi resmi, serta membiarkan loket memakai versi lama." },
      { id: "d", text: "Menonaktifkan pembaruan otomatis aplikasi di seluruh loket demi menjaga tata letak antarmuka tetap seragam bagi petugas layanan." },
      { id: "e", text: "Mengajukan pembaruan ke versi legal berdukungan patch keamanan bersama tim TI sambil menyiapkan panduan singkat letak menu baru." },
    ],
    correct: "e",
    scores: { a: 3, b: 4, c: 2, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Menutup celah keamanan perangkat lunak end-of-life lewat pembaruan legal yang didukung patch sekaligus mengatasi kekhawatiran operator dengan panduan menu ringkas. Poin 4 (B): Mengedukasi risiko secara formal, tetapi tanpa aksi pembaruan dan pendampingan praktis celah keamanan komputer loket tetap terbuka. Poin 3 (A): Antivirus tambahan tidak menambal kerentanan kode pada perangkat lunak yang sudah dihentikan dukungan pembaruan keamanannya. Poin 2 (C): Membiarkan komputer loket tetap memakai aplikasi kedaluwarsa menyisakan titik masuk serangan ke jaringan kantor. Poin 1 (D): Menonaktifkan pembaruan demi kenyamanan tampilan menu melanggar prinsip kebersihan siber perangkat dinas.",
  },
  {
    id: "cpns26_tkp_tik_50",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Transparansi Pelacakan Status Berkas (Tracking Real-Time)",
    question:
      "Portal perizinan instansi Anda sudah menyediakan halaman pengecekan nomor resi, tetapi status berkas warga kerap berhenti pada keterangan umum 'Sedang Diproses' selama dua pekan tanpa rincian unit penanggung jawab atau info berkas kurang sehingga pengaduan menumpuk. Perbaikan TIK paling tepat yang Anda usulkan adalah:",
    options: [
      { id: "a", text: "Memperbarui status berkas secara serentak hanya pada setiap Jumat sore supaya verifikator tidak terganggu oleh pembaruan harian." },
      { id: "b", text: "Merinci status pelacakan per unit penanggung jawab dengan notifikasi otomatis jika ada syarat kurang atau tenggat SLA mendekat." },
      { id: "c", text: "Menyiapkan skrip jawaban santun pada saluran telepon resmi, mencatat nomor resi warga, dan meneruskannya ke verifikator harian." },
      { id: "d", text: "Menambahkan estimasi rata-rata lama pemrosesan berkas pada laman beranda portal agar pemohon memahami gambaran waktu layanan." },
      { id: "e", text: "Menghapus tampilan tanggal masuk berkas pada halaman pelacakan daring agar pemohon tidak terus menanyakan lamanya verifikasi." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 3, d: 4, e: 1 },
    discussion:
      "Poin 5 (B): Menyempurnakan pelacakan waktu nyata dengan rincian tahapan per unit, peringatan SLA, dan notifikasi berkas kurang agar warga mendapat kepastian akurat. Poin 4 (D): Memberi informasi umum di beranda, namun tidak menjelaskan posisi riil berkas maupun memberi tahu jika ada kekurangan syarat yang harus dilengkapi. Poin 3 (C): Saluran telepon berulang tetap membebani petugas dan warga padahal perbaikan rincian status di portal menyelesaikan akar kendala. Poin 2 (A): Pembaruan mingguan menghilangkan fungsi tracking waktu nyata dan memperlama koreksi berkas kurang. Poin 1 (E): Menyembunyikan tanggal masuk berkas mengurangi transparansi serta menurunkan kepercayaan masyarakat.",
  },
  {
    id: "cpns26_tkp_tik_51",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Menjaga Keamanan Perangkat Saat Kerja di Ruang Publik",
    question:
      "Saat menunggu penerbangan di ruang tunggu bandara, baterai laptop dinas Anda menipis di tengah penyusunan bahan evaluasi strategis. Di dekat kursi tersedia porta USB pengisi daya umum tanpa adaptor dan bangku tepat di belakang Anda ditempati penumpang lain. Tindakan keamanan perangkat paling tepat adalah:",
    options: [
      { id: "a", text: "Menggunakan porta USB pengisi daya umum sambil menutup jendela berkas rahasia supaya indikator transfer data mudah diawasi." },
      { id: "b", text: "Mengisi daya lewat porta USB publik bandara dalam keadaan laptop mati total sebelum menyalakannya lagi setelah baterai penuh." },
      { id: "c", text: "Memilih duduk membelakangi dinding supaya isi layar tidak terlihat penumpang lain sebelum menunda pengetikan sampai di hotel." },
      { id: "d", text: "Menyambungkan kabel laptop langsung ke porta USB umum sembari tetap mengetik bahan evaluasi di kursi tengah ruang tunggu." },
      { id: "e", text: "Memakai adaptor pribadi di stopkontak listrik, menjaga sudut layar membelakangi dinding, serta mengunci layar saat beranjak." },
    ],
    correct: "e",
    scores: { a: 2, b: 3, c: 4, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Menerapkan pengamanan perangkat lengkap di ruang publik: menghindari risiko pencurian data lewat USB publik (juice jacking) dengan adaptor AC pribadi, mencegah pengintipan layar, dan mengunci layar saat beranjak. Poin 4 (C): Berhasil mencegah pengintipan layar dan ancaman USB publik, tetapi menunda bahan mendesak padahal pengisian aman via stopkontak AC dengan adaptor pribadi tersedia. Poin 3 (B): Sebagian perangkat tetap rentan pada jalur daya atau antarmuka data porta USB publik tanpa adaptor maupun data blocker resmi. Poin 2 (A): Pemantauan visual di layar tidak mampu mendeteksi penyusupan perangkat lunak melalui porta USB umum yang dimodifikasi. Poin 1 (D): Menghubungkan laptop dinas ke USB publik sambil membuka dokumen strategis di keramaian memaparkan perangkat pada pencurian data fisik dan visual.",
  },
  {
    id: "cpns26_tkp_tik_52",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Kolaborasi Dokumen Awan & Pengendalian Versi",
    question:
      "Dokumen Rencana Strategis lintas bidang sudah ditempatkan pada ruang kerja awan resmi instansi, tetapi karena seluruh anggota diberi hak sunting penuh tanpa pembatasan peran, tabel indikator kinerja utama versi sebelumnya terhapus tidak sengaja menjelang rapat pimpinan. Langkah perbaikan paling tepat adalah:",
    options: [
      { id: "a", text: "Memindahkan draf Rencana Strategis ke grup pesan instan pribadi tanpa kendali versi supaya setiap bidang cukup menyetor file akhir." },
      { id: "b", text: "Memulihkan tabel yang hilang lewat riwayat versi awan untuk menata ulang hak akses peran sunting maupun komentar tiap bab." },
      { id: "c", text: "Mengunci dokumen awan menjadi mode baca saja sementara waktu agar seluruh masukan lanjutan dikirimkan ulang lewat surel." },
      { id: "d", text: "Mengaktifkan fitur lacak perubahan bagi seluruh anggota tanpa mengubah hak sunting penuh agar semua staf tetap bebas menyunting." },
      { id: "e", text: "Menyusun ulang tabel dari berkas surel minggu lalu, berkoordinasi resmi ke penulis bab, serta mengingatkan ketelitian tim." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 2, e: 4 },
    discussion:
      "Poin 5 (B): Memanfaatkan keunggulan riwayat versi awan (version history restore) secara cepat sekaligus membenahi akar persoalan melalui pembatasan hak akses berbasis peran per bab. Poin 4 (E): Berupaya menyelamatkan data indikator, namun menyalin ulang dari berkas surel lama berisiko tertinggal dari revisi terbaru dan tidak membenahi kontrol akses. Poin 3 (C): Kembali ke alur surel luring menghilangkan keunggulan kolaborasi awan waktu nyata yang sudah dimiliki instansi. Poin 2 (D): Hak sunting penuh tanpa pembatasan peran tetap rentan terhadap penghapusan tidak sengaja di bagian milik bidang lain. Poin 1 (A): Memindahkan naskah strategis ke grup pesan pribadi mengorbankan keamanan akses sekaligus keterlacakan versi.",
  },
  {
    id: "cpns26_tkp_tik_53",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Otomasi Laporan Berulang dengan Spreadsheet/Skrip",
    question:
      "Untuk menyiapkan rekap harian antrean dari berkas ekspor CSV sistem layanan, seorang staf mengunduh skrip makro tak dikenal dari forum internet agar pemformatan selesai dalam beberapa detik tanpa memeriksa keamanan kodenya. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menghentikan pemakaian makro dari forum luar dengan menyusun rumus bawaan spreadsheet atau skrip internal yang telah diaudit TI." },
      { id: "b", text: "Menghentikan penggunaan makro tak dikenal tersebut sesuai aturan keamanan komputer kantor guna kembali memakai format manual." },
      { id: "c", text: "Membagikan berkas makro tersebut ke seluruh operator loket karena hasil pemformatan CSV terbukti memangkas jam kerja harian." },
      { id: "d", text: "Memindai file makro dengan antivirus resmi, mencobanya di salinan data kecil secara objektif, dan mengecek hasil tabelnya." },
      { id: "e", text: "Mengizinkan pemakaian makro forum tersebut hanya pada komputer yang diputus dari jaringan internet agar rekap harian tetap cepat." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 1, d: 3, e: 2 },
    discussion:
      "Poin 5 (A): Menjaga ketahanan siber dari risiko makro berbahaya sekaligus tetap menghadirkan efisiensi lewat rumus bawaan atau skrip internal yang teraudit TI. Poin 4 (B): Disiplin mencegah eksekusi kode tak terpercaya, namun mundur penuh ke pengerjaan manual tanpa menyediakan alternatif otomasi aman. Poin 3 (D): Antivirus standar tidak selalu mengenali skrip makro terselubung sehingga mengujinya pada komputer kantor tetap berisiko. Poin 2 (E): Menjalankan skrip tak dikenal di komputer luring tetap rawan menyisipkan muatan berbahaya saat berkas dipindahkan ke sistem utama. Poin 1 (C): Menyebarkan makro tidak terverifikasi ke seluruh loket membuka celah infeksi perangkat secara massal.",
  },
  {
    id: "cpns26_tkp_tik_54",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Penanganan Insiden Kebocoran Data / Salah Kirim",
    question:
      "Anda mengetahui seorang staf di unit Anda tidak sengaja melampirkan berkas data sensitif wajib pajak pada balasan surel kepada pihak luar yang tidak berhak. Tindakan tanggap insiden paling tepat sesuai tata kelola keamanan informasi adalah:",
    options: [
      { id: "a", text: "Memantau selama beberapa hari kerja apakah penerima menyebarkan berkas itu sebelum menentukan langkah pelaporan selanjutnya." },
      { id: "b", text: "Memberi teguran objektif di ruang kerja, berdialog secara terbuka, lalu mengingatkan seluruh staf agar cermat mengirim surel." },
      { id: "c", text: "Melaporkan insiden salah kirim ke pimpinan beserta CSIRT sesuai tenggat UU PDP untuk meminta bukti hapus tertulis penerima." },
      { id: "d", text: "Mengirim surel susulan singkat meminta penerima menghapus lampiran wajib pajak tersebut secepatnya agar paparan tidak meluas." },
      { id: "e", text: "Menghapus salinan surel tersebut dari folder terkirim akun unit agar riwayat kekeliruan pengiriman lampiran tidak tercatat di log." },
    ],
    correct: "c",
    scores: { a: 3, b: 2, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Patuh pada kewajiban penanganan insiden data pribadi UU PDP (notifikasi maksimal 3x24 jam), memitigasi paparan dengan bukti hapus tertulis, serta mengevaluasi kontrol surel. Poin 4 (D): Cepat melakukan mitigasi awal ke penerima, namun melewatkan kewajiban pelaporan insiden resmi ke pimpinan dan CSIRT sesuai mandat UU PDP. Poin 3 (A): Menunda respons sambil memantau memperbesar risiko penyalahgunaan data wajib pajak dan melanggar tenggat notifikasi. Poin 2 (B): Menegur staf tanpa segera mengendalikan kebocoran data di pihak penerima tidak mengatasi inti insiden. Poin 1 (E): Menghapus pesan dari folder terkirim tidak menarik lampiran dari kotak masuk penerima sekaligus menyembunyikan insiden.",
  },
  {
    id: "cpns26_tkp_tik_55",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Autentikasi Multi-Faktor (MFA) pada Sistem Pemerintahan",
    question:
      "Pada tengah malam saat Anda tidak sedang membuka portal SPBE keuangan, ponsel dinas Anda menerima lima notifikasi beruntun permintaan persetujuan login MFA dari lokasi tak dikenal, sementara rekan menyarankan menekan setuju sekali saja agar notifikasi berhenti. Tindakan paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menolak kelima notifikasi persetujuan login sesuai aturan keamanan akun sebelum mematikan bunyi ponsel sampai esok pagi." },
      { id: "b", text: "Menekan tombol setuju satu kali agar pesan berhenti, mencatat waktunya secara resmi, lalu mengganti sandi saat pagi tiba." },
      { id: "c", text: "Menghapus sementara aplikasi autentikator dari ponsel dinas agar gangguan pesan berhenti sebelum memasangnya lagi di kantor." },
      { id: "d", text: "Menolak seluruh permintaan login tak dikenal itu guna segera mengganti sandi akun SPBE sebelum melapor ke CSIRT." },
      { id: "e", text: "Membiarkan notifikasi berhenti sendiri tanpa menekan tombol apa pun untuk menanyakan ke rekan kerja saat apel pagi esok hari." },
    ],
    correct: "d",
    scores: { a: 4, b: 1, c: 2, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Mengenali serangan MFA fatigue (prompt bombing) yang menandakan kata sandi telah bocor, sehingga wajib menolak permintaan, segera mengganti sandi, dan melapor ke CSIRT. Poin 4 (A): Berhasil menahan akses penyerang malam itu, tetapi menunda penggantian sandi dan pelaporan hingga besok membiarkan kredensial bocor tetap aktif. Poin 3 (E): Sikap pasif tidak menutup kebocoran kata sandi yang sudah dikuasai penyerang untuk mencoba masuk kembali. Poin 2 (C): Mencopot aplikasi autentikator menyulitkan pemulihan akses sah tanpa mengamankan kata sandi yang sudah terkompromi. Poin 1 (B): Menyetujui satu permintaan saja langsung menyerahkan kendali penuh akun SPBE keuangan kepada penyerang.",
  },
  {
    id: "cpns26_tkp_tik_56",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Standar Penamaan & Pengarsipan Digital Terstruktur",
    question:
      "Saat diminta mencari salinan perjanjian kerja sama dua tahun lalu di folder bersama kantor, Anda menemukan ribuan berkas bercampur tanpa folder tahun dengan nama acak seperti 'scan001.pdf'. Inisiatif perbaikan berkelanjutan yang tepat adalah:",
    options: [
      { id: "a", text: "Menyerahkan berkas perjanjian yang ditemukan tepat waktu sembari mengganti namanya menjadi rapi agar pencarian ulang lebih cepat." },
      { id: "b", text: "Menyerahkan berkas perjanjian yang ditemukan, mengusulkan struktur folder baku resmi, serta menata arsip bersama secara kolaboratif." },
      { id: "c", text: "Memindahkan seluruh arsip lama ke susunan subfolder rancangan Anda sendiri sebelum memberi tahu rekan pada rapat bulan depan." },
      { id: "d", text: "Melaporkan kepada pimpinan bahwa arsip digital terlalu acak untuk ditemukan sehingga unit perlu meminta salinan ke pihak mitra." },
      { id: "e", text: "Menghapus sebagian berkas bernomor acak yang tanggal ubahnya melewati dua tahun supaya tampilan folder bersama lebih ringkas." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 3, d: 1, e: 2 },
    discussion:
      "Poin 5 (B): Menuntaskan kebutuhan mendesak pimpinan sekaligus membenahi tata kelola arsip digital secara terkoordinasi lewat struktur folder dan penamaan baku bersama tim. Poin 4 (A): Menyelesaikan tugas dan merapikan satu berkas, namun ribuan berkas lain tetap menghambat pencarian unit di kemudian hari. Poin 3 (C): Memindahkan berkas secara sepihak tanpa koordinasi berisiko memutus tautan kerja rekan lain. Poin 2 (E): Menghapus file bernomor acak tanpa verifikasi retensi arsip berisiko memusnahkan dokumen negara. Poin 1 (D): Menyerah sebelum menelusuri folder menandakan rendahnya ketekunan tata kelola arsip.",
  },
  {
    id: "cpns26_tkp_tik_57",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Validasi Kualitas Data Sebelum Publikasi Dasbor Publik",
    question:
      "Menjelang peluncuran dasbor data terbuka daerah, Anda melihat satu kolom angka kemiskinan kecamatan mengalami salah koma desimal sehingga tampak sepuluh kali lebih besar dari data resmi BPS. Langkah paling bertanggung jawab adalah:",
    options: [
      { id: "a", text: "Menahan tayang dataset keliru guna memverifikasi jalur olah data bersama tim BPS sekaligus memasang validasi rentang angka otomatis." },
      { id: "b", text: "Mengirimkan catatan temuan kepada bidang penyedia data untuk menunggu konfirmasi tertulis karena dataset berasal dari unit lain." },
      { id: "c", text: "Tetap meluncurkan dasbor tepat jadwal sembari menyisipkan catatan kaki bahwa angka kecamatan itu akan diperbarui bulan depan." },
      { id: "d", text: "Membetulkan langsung letak desimal baris kecamatan itu, mengecek tampilan grafik secara sistematis, lalu menjaga jadwal rilis." },
      { id: "e", text: "Menyembunyikan sementara baris kecamatan bermasalah dari tampilan grafik agar presentasi peluncuran pimpinan berjalan mulus." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 2, d: 4, e: 1 },
    discussion:
      "Poin 5 (A): Menjaga integritas data publik sesuai Satu Data Indonesia dengan menahan rilis angka keliru, memverifikasi jalur ETL bersama BPS, dan memasang validasi rentang. Poin 4 (D): Cepat membetulkan tampilan angka yang salah, tetapi perbaikan manual tanpa mengecek jalur ETL membuat kesalahan berisiko terulang di pembaruan berikutnya. Poin 3 (B): Pasif menunggu unit lain berisiko membuat data meleset sepuluh kali lipat tetap lolos tayang pada acara peluncuran. Poin 2 (C): Merilis angka kemiskinan salah sepuluh kali lipat menyesatkan publik maupun pengambil kebijakan meski diberi catatan perbaikan. Poin 1 (E): Menyembunyikan wilayah tertentu mencederai kelengkapan dan transparansi data publik.",
  },
  {
    id: "cpns26_tkp_tik_58",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Edukasi Warga Tentang Kanal Layanan Resmi vs Situs Tiruan",
    question:
      "Beberapa warga melapor nyaris tertipu situs tiruan (phishing website) yang menyerupai portal layanan instansi Anda dan meminta transfer biaya ke rekening pribadi. Respons cepat dan menyeluruh yang Anda usulkan adalah:",
    options: [
      { id: "a", text: "Menonaktifkan sementara portal layanan daring instansi agar tampilan halaman tidak lagi disalin oleh pengelola situs tiruan." },
      { id: "b", text: "Menerbitkan pernyataan pers bahwa pemeriksaan keaslian alamat situs sebelum transfer biaya menjadi tanggung jawab masing-masing warga." },
      { id: "c", text: "Menambahkan spanduk peringatan tertulis di bagian bawah beranda situs instansi mengenai ciri alamat portal layanan yang sah." },
      { id: "d", text: "Menghubungi satu per satu warga pelapor secara santun, mengonfirmasi situs resmi, dan mengirimkan nomor rekening pembayaran sah." },
      { id: "e", text: "Melaporkan domain tiruan ke CSIRT guna pemblokiran sambil menyiarkan ciri alamat .go.id di seluruh kanal maupun loket." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 4, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Melindungi masyarakat lewat aksi terpadu: pemblokiran situs palsu bersama CSIRT/Komdigi serta edukasi ciri domain .go.id secara serentak di kanal daring dan loket. Poin 4 (C): Menyediakan peringatan di situs resmi, tetapi penempatan di bagian bawah tanpa sebaran media sosial memiliki jangkauan pencegahan sangat sempit. Poin 3 (D): Hanya menolong pelapor tanpa mencegah munculnya korban baru di masyarakat luas. Poin 2 (A): Menonaktifkan situs resmi justru mengganggu layanan warga dan tidak mematikan situs tiruan milik pelaku. Poin 1 (B): Melepas tanggung jawab perlindungan informasi publik menurunkan kepercayaan masyarakat.",
  },
  {
    id: "cpns26_tkp_tik_59",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pemilihan Metode Digitalisasi yang Efektif Biaya",
    question:
      "Unit kerja Anda ingin mempercepat pengisian survei kepuasan masyarakat. Seorang vendor menawarkan pembangunan aplikasi mobile baru berbiaya ratusan juta rupiah, padahal kebutuhan serupa dapat dijalankan lewat formulir web responsif dan kode QR terintegrasi situs resmi. Sikap bijak Anda adalah:",
    options: [
      { id: "a", text: "Mengusulkan kembali ke lembar kuesioner cetak di ruang tunggu supaya anggaran operasional unit tidak terserap belanja proyek TI." },
      { id: "b", text: "Menyarankan pembelian aplikasi vendor versi ringan secara adaptif, berkoordinasi anggaran, lalu memangkas modul analitiknya." },
      { id: "c", text: "Menyetujui pengadaan aplikasi mobile khusus survei tersebut agar inovasi digital unit tampak menonjol pada laporan kinerja." },
      { id: "d", text: "Menyusun perbandingan biaya beserta aturan moratorium aplikasi SPBE untuk merekomendasikan formulir web responsif berkode QR." },
      { id: "e", text: "Meminta vendor memaparkan kajian perbandingan pemilihan teknologi karena mereka dinilai memahami perkembangan aplikasi publik." },
    ],
    correct: "d",
    scores: { a: 3, b: 2, c: 1, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Selaras dengan efisiensi anggaran dan moratorium aplikasi parsial SPBE sekaligus memudahkan warga mengisi survei lewat web QR tanpa mengunduh aplikasi tambahan. Poin 4 (E): Terbuka pada paparan teknis eksternal, namun menyerahkan kajian kepada vendor berisiko bias komersial jika tanpa analisis mandiri. Poin 3 (A): Menghemat belanja TI tetapi mundur dari kemudahan pengumpulan dan olah data survei digital. Poin 2 (B): Tetap memboroskan anggaran dan memperparah fragmentasi aplikasi pemerintah untuk fungsi survei sederhana. Poin 1 (C): Mengadakan aplikasi berbiaya ratusan juta demi citra inovasi melanggar prinsip efisiensi dan arsitektur SPBE.",
  },
  {
    id: "cpns26_tkp_tik_60",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Etika Komunikasi Cepat pada Kanal Layanan Pengaduan Daring",
    question:
      "Sebagai admin kanal pengaduan daring resmi instansi (SP4N-LAPOR! dan pesan layanan), Anda menerima pesan beruntun berhuruf kapital dan bernada emosional dari warga yang mengeluhkan keterlambatan pencetakan dokumennya. Respons profesional Anda adalah:",
    options: [
      { id: "a", text: "Membatasi akses akun pengirim sesuai SOP kanal resmi, mencatat pesan secara objektif, lalu menjaga ketertiban ruang obrolan." },
      { id: "b", text: "Mengirim balasan otomatis standar bahwa laporan keterlambatan warga telah tercatat di sistem pengaduan untuk ditindaklanjuti." },
      { id: "c", text: "Membalas tenang untuk meminta nomor registrasi guna melacak status cetak dokumen pada sistem hingga memberi estimasi pasti." },
      { id: "d", text: "Membalas dengan kalimat singkat lugas bahwa petugas sedang menangani ribuan berkas sehingga pemohon dimohon menunggu giliran." },
      { id: "e", text: "Menunda balasan selama beberapa hari kerja supaya emosi warga mereda terlebih dahulu sebelum masuk tahap klarifikasi berkas." },
    ],
    correct: "c",
    scores: { a: 1, b: 4, c: 5, d: 2, e: 3 },
    discussion:
      "Poin 5 (C): Menggabungkan sikap tenang dan empatik dalam layanan publik dengan pelacakan nomor registrasi sistem untuk memberi kepastian penyelesaian dokumen. Poin 4 (B): Cepat dan sopan merespons secara formal, tetapi balasan generik belum memeriksa posisi cetak berkas riil milik pemohon. Poin 3 (E): Menunda balasan melanggar standar waktu respons (SLA) dan memperbesar kekecewaan warga. Poin 2 (D): Jawaban defensif mengenai beban berkas tidak menjawab kepastian nasib dokumen pemohon. Poin 1 (A): Membatasi akses warga yang mengeluhkan keterlambatan layanan mencederai hak atas pengaduan publik.",
  },
  {
    id: "cpns26_tkp_tik_61",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Kepatuhan Kebijakan Penguncian Layar & Meja Bersih",
    question:
      "Saat memeriksa ruang kerja bersama menjelang pulang kantor, Anda mendapati beberapa meja menempelkan catatan sandi login pada tepi monitor, berkas cetak berisi NIK warga tertinggal di baki printer bersama, serta fitur kunci layar otomatis dinonaktifkan agar layar tidak cepat redup. Langkah paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Mengamankan cetakan berisi NIK ke lemari terkunci, berdialog santun agar sandi dicopot, serta menyalakan kunci layar otomatis." },
      { id: "b", text: "Membiarkan catatan sandi di tepi monitor karena dianggap ruang pribadi rekan sambil merapikan tumpukan kertas di baki printer." },
      { id: "c", text: "Menyimpan berkas cetak yang tertinggal di meja koordinator sebelum mengunggah foto meja kerja sebagai pengingat di grup unit." },
      { id: "d", text: "Mencatat seluruh temuan ketidaktertiban meja kerja tersebut untuk disampaikan sebagai bahan perbaikan pada rapat pekan depan." },
      { id: "e", text: "Meminta petugas kebersihan malam langsung membuang seluruh kertas cetakan tersisa di baki printer ke tempat sampah umum." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (A): Menegakkan kebijakan meja bersih (clean desk), pelindungan data pribadi (UU PDP), dan disiplin kunci layar otomatis secara langsung serta konstruktif. Poin 4 (C): Sigap mengamankan berkas, tetapi memotret meja rekan yang memuat catatan sandi lalu membagikannya di grup justru memicu risiko kebocoran baru. Poin 3 (D): Menunggu rapat pekan depan membiarkan cetakan NIK warga dan catatan sandi tetap terpapar di ruang kerja bersama. Poin 2 (B): Membiarkan catatan sandi terbuka di tepi monitor membuka celah pengambilalihan akun dinas oleh pihak tak berwenang. Poin 1 (E): Membuang dokumen berisi NIK warga ke tempat sampah umum tanpa penghancuran aman melanggar UU PDP.",
  },
  {
    id: "cpns26_tkp_tik_62",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Uji Coba Pengguna (UAT) Sebelum Peluncuran Aplikasi Baru",
    question:
      "Instansi Anda akan meluncurkan pembaruan besar aplikasi perizinan daring pada Senin depan. Sebagai perwakilan operasional dalam User Acceptance Testing (UAT), Anda mendapati tombol unggah dokumen sering gagal pada peramban ponsel mayoritas warga. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Tetap menandatangani berita acara lulus uji terima agar jadwal peluncuran seremonial pimpinan pada Senin depan tidak bergeser." },
      { id: "b", text: "Menyerahkan penilaian kelayakan fitur tersebut kepada vendor TI karena pengujian teknis berada dalam lingkup kontraknya." },
      { id: "c", text: "Mengusulkan imbauan di beranda portal agar pemohon mengakses layanan perizinan memakai komputer atau laptop di rumah." },
      { id: "d", text: "Menyampaikan catatan kendala secara lisan, berdiskusi santun di rapat evaluasi UAT, lalu meminta perhatian tim pengembang." },
      { id: "e", text: "Mencatat langkah reproduksi galat unggah beserta jenis peramban ponsel bagi pengembang guna perbaikan prarilis sampai uji ulang." },
    ],
    correct: "e",
    scores: { a: 1, b: 3, c: 2, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menjalankan peran UAT secara disiplin berbasis bukti reproduksi teknis yang mudah ditindaklanjuti pengembang, meminta perbaikan sebelum rilis, dan ikut uji ulang. Poin 4 (D): Menyuarakan adanya kendala, namun laporan lisan tanpa langkah reproduksi dan tipe peramban memperlambat perbaikan pengembang. Poin 3 (B): Melepaskan kewajiban verifikasi pemilik proses bisnis saat sesi UAT berisiko meloloskan aplikasi yang gagal dipakai warga. Poin 2 (C): Membatasi akses hanya ke laptop menyulitkan mayoritas warga pengguna ponsel. Poin 1 (A): Meloloskan aplikasi bermasalah demi agenda seremoni merugikan pelayanan publik.",
  },
  {
    id: "cpns26_tkp_tik_63",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Literasi Verifikasi Sumber Sebelum Berbagi Informasi Kerja",
    question:
      "Beredar berkas PDF di grup antar-ASN yang disebut sebagai draf aturan pemotongan tunjangan kinerja tanpa nomor surat dan tanpa tautan portal JDIH atau kementerian. Beberapa rekan mulai resah dan hendak meneruskannya ke grup unit lain. Sikap bijak Anda adalah:",
    options: [
      { id: "a", text: "Memilih tidak ikut meneruskan berkas PDF itu ke grup unit lain demi menjaga ketenangan informasi pada lingkungan kerja pribadi." },
      { id: "b", text: "Menahan penyebaran berkas PDF tersebut untuk mengecek keabsahannya di portal JDIH kementerian sebelum membagikan hasil cek ke tim." },
      { id: "c", text: "Menuliskan komentar kritis di grup mengenai kebiasaan perubahan aturan mendadak sebelum memastikan kebenaran dokumen tersebut." },
      { id: "d", text: "Meneruskan berkas tersebut ke seluruh grup pegawai bidang supaya rekan kerja bisa bersiap lebih awal jika kebijakan benar terbit." },
      { id: "e", text: "Mengubah judul berkas secara konstruktif, menambahkan catatan evaluasi diskusi, dan mengirimnya sebagai bahan bahasan awal." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 1, d: 2, e: 3 },
    discussion:
      "Poin 5 (B): Mempraktikkan literasi verifikasi sumber (portal JDIH dan situs resmi) serta proaktif membagikan hasil klarifikasi fakta untuk meredam keresahan akibat hoaks. Poin 4 (A): Bijak menahan diri secara pribadi, namun tidak meluruskan informasi sehingga rekan lain tetap berisiko menyebarkan berkas tidak sah. Poin 3 (E): Mengganti judul tidak mengubah fakta bahwa berkas tidak terverifikasi tetap ikut disebarkan ke pegawai lain. Poin 2 (D): Meneruskan berkas tanpa nomor surat dan sumber resmi memperluas kepanikan di unit kerja. Poin 1 (C): Memicu prasangka dan komentar kritis tanpa memastikan kebenaran dokumen merusak kondusivitas kerja.",
  },
  {
    id: "cpns26_tkp_tik_64",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pemanfaatan Analitik Data untuk Jam Puncak Antrean",
    question:
      "Dari log antrean digital tiga bulan terakhir, Anda melihat lonjakan selalu terjadi setiap Senin dan Kamis pukul 09.00-11.00, sedangkan loket lengang di atas pukul 13.00. Rekomendasi berbasis data paling tepat bagi kepala layanan adalah:",
    options: [
      { id: "a", text: "Menyimpan hasil log antrean tiga bulan tersebut sebagai lampiran arsip laporan tahunan unit tanpa perlu mengubah pola operasional." },
      { id: "b", text: "Mengusulkan peningkatan target kecepatan pemeriksaan berkas per petugas loket saat Senin dan Kamis pagi agar antrean cepat terurai." },
      { id: "c", text: "Mengatur tambahan piket pada jam puncak Senin-Kamis dengan pembukaan slot janji temu sesi siang serta penanda jam lengang daring." },
      { id: "d", text: "Menutup layanan tatap muka setiap Senin dan Kamis pagi guna mengalihkan seluruh jadwal pemeriksaan berkas ke hari kerja lainnya." },
      { id: "e", text: "Memangkas kuota berkas secara sistematis, berkoordinasi di unit, lalu membatasi antrean Senin dan Kamis pagi jadi separuhnya." },
    ],
    correct: "c",
    scores: { a: 3, b: 4, c: 5, d: 1, e: 2 },
    discussion:
      "Poin 5 (C): Mengubah data log antrean menjadi kebijakan berbasis bukti lewat penataan piket jam puncak, pemerataan slot janji temu sesi siang, dan info jam lengang. Poin 4 (B): Berupaya meningkatkan kapasitas, tetapi memacu kecepatan petugas tanpa menata jadwal maupun permintaan rawan menurunkan ketelitian. Poin 3 (A): Menyimpan temuan data sekadar sebagai arsip tahunan menyia-nyiakan peluang perbaikan mutu layanan. Poin 2 (E): Memangkas kuota penerimaan berkas mengurangi kesempatan warga memperoleh layanan tepat waktu. Poin 1 (D): Menutup layanan tatap muka pada hari permintaan tinggi justru menghambat hak akses masyarakat.",
  },
  {
    id: "cpns26_tkp_tik_65",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pengelolaan Hak Akses Pegawai Mutasi/Pensiun",
    question:
      "Bendahara senior di bidang Anda akan memasuki masa purnatugas (pensiun) pada akhir bulan ini, padahal hak akses administrator utama dan token sertifikat elektronik arsip keuangan masih melekat tunggal pada akun beliau, lalu pegawai pengganti mengusulkan memakai akun lama itu agar transisi cepat. Langkah tata kelola akses paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Membiarkan akun lama tetap aktif selama dua bulan masa transisi agar bendahara pengganti mudah berkonsultasi bila butuh arsip lama." },
      { id: "b", text: "Mengganti nama profil akun lama secara resmi, memperbarui kata sandi sesuai SOP, lalu menyerahkannya ke pengganti agar cepat." },
      { id: "c", text: "Menunggu pengajuan surat permohonan penonaktifan akun tertulis dari bendahara pensiun sesuai kelengkapan administrasi kepegawaian." },
      { id: "d", text: "Mengajukan akun admin baru beserta sertifikat elektronik pengganti lewat TI sebelum menonaktifkan akun pensiun dengan log utuh." },
      { id: "e", text: "Menonaktifkan akun administrator bendahara segera pada hari terakhir kerja beserta pembersihan log lamanya sebelum membuka akun baru." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menerapkan manajemen siklus hidup identitas purnatugas (offboarding dan provisioning) berbasis akun personal baru, sertifikat elektronik sah, dan penyimpanan utuh jejak audit. Poin 4 (E): Tepat mencabut akun lama dan menerbitkan akun baru, namun menghapus catatan log kerja lama melanggar ketentuan jejak audit keuangan negara. Poin 3 (C): Menunggu permohonan pasif dari pegawai yang pensiun berisiko menunda kesiapan akses pengganti dan menyisakan akun aktif tak terkelola. Poin 2 (A): Membiarkan akun pegawai purnatugas tetap memiliki hak admin membuka celah keamanan serius pada sistem keuangan. Poin 1 (B): Menggunakan ulang akun lama dengan mengganti nama profil merusak akuntabilitas identitas dan jejak audit sistem.",
  },
  {
    id: "cpns26_tkp_tik_66",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Komunikasi Visual Infografis Kebijakan untuk Masyarakat",
    question:
      "Instansi Anda menerbitkan petunjuk teknis layanan baru setebal 45 halaman berbahasa hukum kaku yang sulit dicerna warga awam, sehingga banyak pemohon keliru melengkapi berkas. Upaya komunikasi digital paling efektif yang Anda gagas adalah:",
    options: [
      { id: "a", text: "Memasang imbauan di beranda situs agar warga membaca utuh dokumen 45 halaman tersebut terlebih dulu sebelum datang ke loket." },
      { id: "b", text: "Membuat infografis alur dan checklist syarat, menyusun video 60 detik berbahasa lugas, serta menautkan naskah resmi lengkap." },
      { id: "c", text: "Menyiapkan panduan jawaban lisan bagi petugas telepon untuk menjelaskan aturan baru tersebut jika ada warga yang menghubungi." },
      { id: "d", text: "Meringkas petunjuk teknis menjadi satu paragraf pengumuman umum di beranda situs tanpa merinci daftar berkas persyaratan." },
      { id: "e", text: "Mengunggah tangkapan layar halaman daftar isi beserta nomor pasal utama petunjuk teknis tersebut di kanal media sosial instansi." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 2, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Menerapkan komunikasi digital ramah warga (infografis alur, daftar periksa, video ringkas berbahasa sederhana) sambil menjaga kepastian hukum lewat tautan aturan lengkap. Poin 4 (E): Berupaya membantu navigasi awal, tetapi tangkapan layar daftar isi tetap berbahasa teknis hukum sehingga kurang praktis bagi warga awam. Poin 3 (D): Ringkasan umum tanpa rincian syarat tetap memicu kesalahan kelengkapan berkas pemohon. Poin 2 (C): Bersifat reaktif menunggu warga menelepon sehingga tidak mencegah kesalahan sejak awal. Poin 1 (A): Membebankan naskah hukum kaku sepanjang 45 halaman ke masyarakat menurunkan efektivitas pelayanan publik.",
  },
  {
    id: "cpns26_tkp_tik_67",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Etika Penggunaan Media Sosial Selama Jam Kerja",
    question:
      "Anda melihat seorang rekan di loket pelayanan kerap membuka siaran langsung (live streaming) media sosial pribadi di meja kerjanya sambil melayani warga sehingga wajah pemohon dan berkas kependudukan sempat terekam kamera. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengingatkan rekan menghentikan siaran langsung demi privasi wajah serta berkas warga sesuai UU PDP sebelum melapor atasan." },
      { id: "b", text: "Merekam singkat suasana loket sebagai bukti faktual sebelum mengunggah pengingat anonim di kanal diskusi internal pegawai." },
      { id: "c", text: "Mencatat kejadian pelanggaran secara objektif, menyusun laporan evaluasi tertulis resmi, lalu menyerahkannya ke koordinator sore." },
      { id: "d", text: "Memilih tidak menegur rekan tersebut selama jumlah berkas pemohon yang berhasil ia selesaikan masih memenuhi target harian." },
      { id: "e", text: "Ikut menyapa penonton siaran langsung rekan tersebut secara singkat agar suasana ruang pelayanan terlihat ramah di media sosial." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 4, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menghentikan segera paparan data pribadi warga (wajah dan berkas kependudukan sesuai UU PDP) secara profesional di tempat, lalu menindaklanjutinya ke koordinator loket. Poin 4 (C): Patuh pada jalur pelaporan tertulis, namun membiarkan siaran langsung terus merekam data pemohon sampai sore melanggengkan pelanggaran UU PDP. Poin 3 (B): Merekam balik area loket justru menambah salinan data visual pemohon di perangkat tidak resmi. Poin 2 (D): Membiarkan pelanggaran privasi warga demi target jumlah berkas melanggar etika ASN dan UU PDP. Poin 1 (E): Turut tampil pada siaran langsung di loket menormalisasi pelanggaran privasi warga dan etika layanan.",
  },
  {
    id: "cpns26_tkp_tik_68",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Memelihara Aset Perangkat Keras Dinas",
    question:
      "Laptop dinas yang Anda gunakan mulai sering panas berlebih dan baterai cepat habis, sementara notifikasi pembaruan sistem operasi wajib dari tim TI muncul tiap hari. Tindakan paling bertanggung jawab terhadap fasilitas TIK negara adalah:",
    options: [
      { id: "a", text: "Menunda pembaruan sistem sembari tetap memakai perangkat sampai rusak total agar masuk prioritas pengadaan unit baru tahun ini." },
      { id: "b", text: "Menjalankan seluruh pembaruan keamanan sistem operasi terlebih dahulu sembari memantau suhu perangkat pada penggunaan harian." },
      { id: "c", text: "Menggunakan sementara laptop dinas cadangan milik rekan yang sedang cuti tanpa pencatatan berita acara serah terima aset." },
      { id: "d", text: "Mencadangkan dokumen kerja lalu memasang patch keamanan sistem sambil mengajukan tiket perawatan perangkat ke tim TI atau BMN." },
      { id: "e", text: "Membawa laptop dinas ke gerai servis luar secara proaktif, memeriksa kipas, dan mengganti baterai agar kinerja cepat pulih." },
    ],
    correct: "d",
    scores: { a: 2, b: 4, c: 1, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Memelihara Barang Milik Negara TIK secara menyeluruh lewat pencadangan data, kepatuhan patch keamanan resmi, dan tiket perawatan prosedural ke TI/BMN. Poin 4 (B): Patuh pada pembaruan keamanan siber, namun belum menindaklanjuti gejala kerusakan keras yang bisa memicu kegagalan perangkat mendadak. Poin 3 (E): Membawa perangkat dinas ke servis luar tanpa izin melanggar prosedur BMN dan membuka risiko kebocoran data penyimpanan. Poin 2 (A): Membiarkan perangkat rusak total demi pengadaan baru melanggar akuntabilitas pemeliharaan aset negara. Poin 1 (C): Menggunakan perangkat dinas rekan tanpa pencatatan serah terima melanggar tata kelola BMN dan akuntabilitas akses.",
  },
  {
    id: "cpns26_tkp_tik_69",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pembelajaran Mandiri Keterampilan Digital Baru",
    question:
      "Instansi Anda merencanakan penerapan sistem pelaporan berbasis Business Intelligence (BI) enam bulan ke depan, sementara pelatihan resminya baru dijadwalkan untuk perwakilan kepala seksi. Sikap adaptif terbaik Anda sebagai pelaksana adalah:",
    options: [
      { id: "a", text: "Mempelajari dasar alat BI itu secara mandiri di luar jam layanan agar kesiapan pribadi Anda unggul saat implementasi dimulai." },
      { id: "b", text: "Menyampaikan keberatan secara konstruktif, berdialog di rapat evaluasi bidang, lalu meminta pelaksana masuk gelombang pertama." },
      { id: "c", text: "Menunggu jadwal surat tugas pelatihan lanjutan bagi staf pelaksana resmi diterbitkan agar materi belajarnya seragam di unit." },
      { id: "d", text: "Mengajukan pemindahan tugas ke bagian administrasi umum yang alur pelaporannya masih bertumpu pada format dokumen standar." },
      { id: "e", text: "Mempelajari modul resmi BI secara mandiri memakai data simulasi non-rahasia agar siap menerapkan dan berbagi ilmu ke rekan tim." },
    ],
    correct: "e",
    scores: { a: 4, b: 2, c: 3, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Menunjukkan pola pikir pembelajar adaptif sekaligus sadar keamanan (memakai data simulasi non-rahasia) serta semangat berbagi pemahaman ke rekan tim. Poin 4 (A): Memiliki inisiatif belajar mandiri yang baik, tetapi masih berorientasi pada keunggulan individu tanpa semangat berbagi ke rekan bidang. Poin 3 (C): Terlalu pasif menunggu jadwal pelatihan formal padahal bahan belajar resmi tersedia untuk dipelajari lebih awal. Poin 2 (B): Berfokus menyampaikan keberatan atas urutan pelatihan tanpa mulai membangun kesiapan keterampilan digital secara mandiri. Poin 1 (D): Menghindari transformasi sistem pelaporan dengan pindah unit menunjukkan rendahnya adaptabilitas terhadap perkembangan TIK.",
  },
  {
    id: "cpns26_tkp_tik_70",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Standar Metadata & Pencarian Informasi Publik (PPID)",
    question:
      "Portal PPID instansi Anda banyak dikeluhkan wartawan dan peneliti karena dokumen laporan kinerja yang diunggah berupa pindaian gambar miring yang tidak bisa dicari teksnya (non-searchable PDF) tanpa judul deskriptif. Perbaikan standar kerja paling tepat adalah:",
    options: [
      { id: "a", text: "Tetap mengunggah hasil pindaian dokumen cetak seperti kebiasaan lama karena dinilai lebih cepat daripada ekspor berkas asli." },
      { id: "b", text: "Menurunkan sementara berkas laporan kinerja tahun sebelumnya, melakukan evaluasi arsip resmi, lalu menahannya sampai keluhan reda." },
      { id: "c", text: "Menerapkan unggah dokumen digital asli berformat searchable PDF atau CSV bermetadata lengkap dengan pembenahan arsip prioritas." },
      { id: "d", text: "Merapikan penamaan judul seluruh berkas laporan kinerja di portal agar terlihat terstruktur meski isi file masih berupa gambar." },
      { id: "e", text: "Menyarankan wartawan maupun peneliti menghubungi meja PPID langsung untuk menyalin angka laporan kinerja yang mereka butuhkan." },
    ],
    correct: "c",
    scores: { a: 3, b: 1, c: 5, d: 4, e: 2 },
    discussion:
      "Poin 5 (C): Menerapkan standar keterbukaan informasi modern (format terbuka yang dapat dicari dan diolah mesin beserta metadata jelas) disertai pembenahan arsip prioritas. Poin 4 (D): Memperbaiki penamaan berkas, tetapi konten pindaian gambar tetap menyulitkan pencarian teks dan pengolahan data oleh publik. Poin 3 (A): Mempertahankan pindaian gambar tidak menyelesaikan keluhan aksesibilitas pencarian teks oleh pengguna PPID. Poin 2 (E): Meminta publik datang menyalin di meja PPID bertentangan dengan kemudahan akses informasi digital. Poin 1 (B): Menurunkan berkas laporan kinerja dari portal PPID mengurangi transparansi dan akuntabilitas lembaga.",
  },
  {
    id: "cpns26_tkp_tik_71",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Verifikasi Permintaan Perubahan Rekening via Pesan Instan",
    question:
      "Sebagai staf keuangan, Anda menerima pesan WhatsApp dari nomor tak dikenal berfoto profil direktur perusahaan rekanan, meminta pembayaran proyek besok dialihkan ke rekening pribadi baru karena rekening perusahaan diblokir. Tindakan pengamanan paling tepat adalah:",
    options: [
      { id: "a", text: "Mentransfer sebagian kecil nominal pembayaran dulu ke rekening baru itu guna memastikan dana benar diterima pihak rekanan." },
      { id: "b", text: "Menolak ubah rekening lewat chat guna mengecek ke nomor rekanan sesuai adendum kontrak sebelum mengingatkan tim keuangan." },
      { id: "c", text: "Mengubah rekening tujuan sesuai pesan tersebut agar jadwal pencairan proyek rekanan besok tidak mengalami keterlambatan." },
      { id: "d", text: "Menolak pesan tersebut sesuai SOP keuangan resmi, memblokir nomor pengirim segera, lalu menjaga transaksi pribadi tetap aman." },
      { id: "e", text: "Meminta pengirim melampirkan foto KTP direktur bersama surat pernyataan singkat lewat chat sebelum memproses pengalihan rekening." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 1, d: 4, e: 2 },
    discussion:
      "Poin 5 (B): Menerapkan verifikasi lintas kanal ke nomor resmi perusahaan, mewajibkan prosedur adendum kontrak sah untuk perubahan rekening, serta memperingatkan tim keuangan. Poin 4 (D): Berhasil melindungi transaksi yang Anda pegang, namun tidak mengonfirmasi ke rekanan resmi maupun memperingatkan staf keuangan lain. Poin 3 (A): Transfer percobaan tetap membocorkan dana negara ke rekening penipu dan melanggar prosedur perubahan data penyedia. Poin 2 (E): Foto KTP dan surat pernyataan via pesan instan sangat mudah dipalsukan pelaku rekayasa sosial. Poin 1 (C): Mengubah rekening pencairan berdasar pesan tak dikenal membuka kerugian langsung bagi keuangan negara.",
  },
  {
    id: "cpns26_tkp_tik_72",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pengurangan Kertas (Paperless) dalam Rapat Pimpinan",
    question:
      "Setiap pekan unit Anda mencetak ratusan lembar bahan rapat yang sebagian besar langsung berakhir di tempat sampah usai rapat. Anda ingin mengusulkan transisi rapat tanpa kertas (paperless) secara efektif tanpa menyulitkan peserta senior. Langkah terbaik adalah:",
    options: [
      { id: "a", text: "Tetap mencetak seluruh berkas bahan rapat seperti pola lama demi menghormati kebiasaan membaca sebagian peserta rapat senior." },
      { id: "b", text: "Mengimbau masing-masing peserta mencetak sendiri bahan rapat yang dianggap penting memakai fasilitas printer di meja kerja sendiri." },
      { id: "c", text: "Memberlakukan aturan bebas kertas penuh mulai pekan depan, menerbitkan edaran resmi, dan meminta seluruh peserta beradaptasi." },
      { id: "d", text: "Mengirimkan tautan dokumen ramah layar H-1 lewat kanal instansi dengan tayangan slide ringkas plus cetakan terbatas bagi yang perlu." },
      { id: "e", text: "Mengirimkan berkas bahan rapat digital berukuran penuh ke grup pesan beberapa menit sebelum rapat dimulai agar hemat kertas." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menjalankan manajemen perubahan digital ramah pengguna: distribusi bahan H-1 lewat kanal resmi, paparan ringkas, dan cetakan terbatas bagi yang membutuhkan. Poin 4 (E): Sudah beralih ke dokumen digital, namun pengiriman berkas besar secara mendadak menyulitkan persiapan peserta membaca materi. Poin 3 (C): Penerapan mendadak tanpa masa penyesuaian maupun opsi terbatas bagi peserta senior berisiko memicu resistensi. Poin 2 (A): Mempertahankan pencetakan ratusan lembar setiap pekan melanggengkan pemborosan kertas dan anggaran ATK. Poin 1 (B): Memindahkan beban pencetakan ke tiap meja kerja tidak mengurangi pemborosan kertas dan menyulitkan peserta.",
  },
  {
    id: "cpns26_tkp_tik_73",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Etika Penggunaan Akun Resmi & Batas Opini Pribadi",
    question:
      "Anda memegang akses akun media sosial resmi instansi. Suatu sore Anda ingin menulis tanggapan pribadi atas sebuah isu politik hangat yang sedang ramai dibahas warganet. Prinsip tata kelola akun digital pemerintah yang benar adalah:",
    options: [
      { id: "a", text: "Memisahkan akun kerja dari akun pribadi pada peramban berbeda guna mencegah salah unggah sembari menjaga netralitas ASN." },
      { id: "b", text: "Menuliskan tanggapan pribadi lewat akun media sosial pribadi Anda yang terpasang pada aplikasi sama dengan akun dinas." },
      { id: "c", text: "Mengunggah pandangan singkat secara komunikatif, memantau respons audiens secara objektif, lalu menghapusnya beberapa menit lagi." },
      { id: "d", text: "Menulis komentar normatif melalui akun instansi selama tidak menyebut nama kandidat maupun partai politik secara eksplisit." },
      { id: "e", text: "Berpartisipasi aktif menyampaikan opini politik lewat akun instansi agar kanal komunikasi lembaga dinilai tanggap isu hangat." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 2, d: 3, e: 1 },
    discussion:
      "Poin 5 (A): Menggabungkan pengendalian teknis pemisahan profil/peramban akun kerja dan pribadi dengan kepatuhan mutlak pada netralitas ASN sehingga risiko salah unggah tercegah. Poin 4 (B): Memakai akun pribadi sudah jauh lebih tepat, tetapi berada di aplikasi yang sama tetap rawan salah akun serta tetap wajib menjaga etika netralitas ASN. Poin 3 (D): Mengomentari isu politik lewat akun resmi lembaga tetap melanggar asas netralitas meski tanpa menyebut nama kandidat. Poin 2 (C): Mengunggah lalu menghapus tetap meninggalkan jejak tangkapan layar yang mencoreng kredibilitas kanal resmi instansi. Poin 1 (E): Menggunakan akun resmi lembaga untuk opini politik melanggar netralitas ASN secara langsung.",
  },
  {
    id: "cpns26_tkp_tik_74",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Kolaborasi Lintas Unit dalam Penyusunan SOP Layanan Digital",
    question:
      "Aplikasi perizinan daring baru telah selesai dibangun oleh tim TI, tetapi petugas operasional di lapangan bingung menentukan pihak penanggung jawab saat berkas warga ditolak sistem akibat format tidak sesuai. Langkah paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menyusun catatan panduan kendala secara sistematis, memperbaruinya sesuai SOP loket, lalu menjaga layanan meja Anda tetap lancar." },
      { id: "b", text: "Meminta masing-masing petugas loket menyesuaikan cara penanganan kendala secara fleksibel sesuai situasi pemohon yang hadir." },
      { id: "c", text: "Menginisiasi rapat operasional bersama tim TI guna menyusun panduan kendala lengkap dengan alur eskalasi tiket serta simulasi." },
      { id: "d", text: "Mengembalikan pengelolaan aplikasi ke tim TI untuk menambahkan panduan rinci karena kerumitan berasal dari desain sistemnya." },
      { id: "e", text: "Menyarankan penundaan operasional aplikasi baru secara menyeluruh hingga seluruh kemungkinan galat format benar-benar hilang total." },
    ],
    correct: "c",
    scores: { a: 4, b: 2, c: 5, d: 1, e: 3 },
    discussion:
      "Poin 5 (C): Menyelaraskan teknologi, proses kerja (FAQ, jalur eskalasi tiket, SLA), dan kesiapan petugas melalui kolaborasi lintas unit serta simulasi bersama. Poin 4 (A): Inisiatif pribadi yang baik untuk kelancaran loket sendiri, namun belum menghasilkan standar seragam bagi seluruh petugas lapangan. Poin 3 (E): Menunda operasional menunggu kesempurnaan mutlak tidak realistis dan menghambat pemanfaatan aplikasi baru. Poin 2 (B): Penanganan spontan tanpa panduan baku menciptakan ketidakseragaman mutu layanan antarpetugas. Poin 1 (D): Mentalitas silo saling melempar tanggung jawab ke tim TI menghambat pemecahan kendala layanan.",
  },
  {
    id: "cpns26_tkp_tik_75",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Keberlanjutan & Transfer Pengetahuan Sistem Digital",
    question:
      "Anda baru merancang dasbor pemantauan realisasi anggaran otomatis yang sangat membantu pimpinan. Bulan depan Anda akan berangkat tugas belajar selama satu tahun. Tindakan paling bertanggung jawab agar inovasi digital tersebut tetap berjalan adalah:",
    options: [
      { id: "a", text: "Menyarankan unit kembali memakai pencatatan tabel manual sementara selama Anda tugas belajar supaya tidak terjadi kesalahan rumus." },
      { id: "b", text: "Menawarkan komitmen tetap memelihara dasbor secara proaktif, berkoordinasi jarak jauh, dan memperbaiki rumus bila ada galat." },
      { id: "c", text: "Menyerahkan tautan dasbor beserta hak akses penyuntingan kepada kepala bidang pada pekan terakhir sebelum keberangkatan Anda." },
      { id: "d", text: "Mengunci seluruh rumus dasbor memakai kata sandi pribadi agar tidak rusak terubah lalu memberi akses lihat bagi staf lainnya." },
      { id: "e", text: "Mengalihkan kepemilikan dasbor ke repositori unit lengkap dengan panduan teknis sambil melatih dua rekan pengganti sebelum berangkat." },
    ],
    correct: "e",
    scores: { a: 1, b: 3, c: 4, d: 2, e: 5 },
    discussion:
      "Poin 5 (E): Menjamin keberlanjutan aset inovasi digital kelembagaan lewat dokumentasi teknis lengkap, pengalihan kepemilikan resmi ke repositori unit, dan pelatihan dua pengganti. Poin 4 (C): Tertib menyerahkan akses kepada pimpinan, tetapi tanpa panduan teknis dan pelatihan operasional dasbor berisiko terhenti saat menemui kendala. Poin 3 (B): Bergantung pada pemeliharaan jarak jauh oleh satu individu tidak berkelanjutan dan mengganggu fokus tugas belajar. Poin 2 (D): Mengunci rumus dengan kata sandi pribadi menghambat pemeliharaan dan pengembangan aset digital unit. Poin 1 (A): Mundur kembali ke tabel manual menghentikan manfaat efisiensi yang sudah berjalan di instansi.",
  },
];
