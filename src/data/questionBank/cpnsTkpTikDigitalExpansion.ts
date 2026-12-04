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
    category: "TKP 2026 - Adaptasi TIK (Interoperabilitas & Satu Data)",
    question:
      "Pimpinan meminta ringkasan tren pengaduan masyarakat selama enam bulan terakhir untuk rapat evaluasi siang ini, sementara data yang tersedia berupa ribuan baris catatan mentah dari tiga kanal layanan berbeda. Waktu persiapan rapat tinggal dua jam. Langkah paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menggabungkan catatan tiga jalur lewat tabel pivot menjadi grafik tren bulanan beserta kategori utama dengan saran perbaikan." },
      { id: "b", text: "Mengambil lima puluh catatan pengaduan terbaru dari ketiga jalur layanan sebagai gambaran cepat kondisi lapangan rapat siang." },
      { id: "c", text: "Menyatukan catatan tiga jalur secara rapi ke dalam tabel rekap jumlah pengaduan bulanan serta melaporkannya kepada kepala." },
      { id: "d", text: "Menyusun perkiraan persentase kategori keluhan terbanyak berdasar ingatan piket loket supaya ringkasan selesai tepat siang." },
      { id: "e", text: "Mengirimkan berkas catatan mentah lengkap beserta keterangan kolom tersebut agar pimpinan mengecek rinciannya secara langsung." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 4, d: 1, e: 2 },
    discussion:
      "Poin 5 (A): Memanfaatkan kemampuan integrasi dan visualisasi data (pivot/grafik) untuk menyajikan wawasan tren, akar keluhan utama, dan rekomendasi konkret. Poin 4 (C): Menyajikan rekap agregat bulanan yang akurat, tetapi belum menggali kategori dominan maupun rekomendasi perbaikan yang bernilai tambah. Poin 3 (B): Sampel lima puluh aduan terakhir terlalu sempit dan bias untuk menggambarkan tren pengaduan enam bulan secara objektif. Poin 2 (E): Menyerahkan data mentah ribuan baris membebani pimpinan tanpa pengolahan analitis yang memudahkan pengambilan keputusan. Poin 1 (D): Mengandalkan perkiraan ingatan tanpa pengolahan data aktual menyalahi prinsip penyajian kebijakan berbasis bukti.",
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
    category: "TKP 2026 - Adaptasi TIK (Inklusi Digital & Aksesibilitas Warga)",
    question:
      "Instansi Anda meluncurkan video panduan pengajuan bantuan sosial tanpa takarir teks maupun penerjemah bahasa isyarat, serta mengatur batas waktu pengisian formulir hanya tiga puluh detik per halaman sehingga warga lanjut usia dan penyandang disabilitas tuli kerap gagal mengirim berkas. Langkah paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menyarankan penambahan takarir video beserta perpanjangan jeda formulir ramah lansia dengan pojok asistensi pada loket." },
      { id: "b", text: "Menyarankan penonaktifan seluruh pembatasan waktu sesi pengisian tersebut dan membiarkan pendaftar membuka laman lama." },
      { id: "c", text: "Menyarankan warga lanjut usia beserta penyandang disabilitas tuli meminta bantuan gerai daring di dekat kantor supaya cepat." },
      { id: "d", text: "Menyusun berkas transkrip tertulis isi video panduan di beranda portal agar pemohon mudah membaca urutan pendaftarannya." },
      { id: "e", text: "Mencatat seluruh keluhan kendala tampilan video serta singkatnya waktu formulir untuk bahan masukan pembaruan tahun depan." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 1, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Menghadirkan inklusivitas digital utuh melalui takarir aksesibel, jeda formulir yang manusiawi dan aman, serta pojok pendampingan loket. Poin 4 (D): Transkrip membantu memahami alur video, tetapi belum mengatasi persoalan batas waktu formulir 30 detik yang membuat lansia gagal kirim. Poin 3 (E): Menunda perbaikan aksesibilitas hingga tahun depan memperpanjang hambatan kelompok rentan memperoleh layanan bantuan sosial. Poin 2 (B): Menghapus total batas waktu sesi tanpa pengaturan keamanan membuka celah penyalahgunaan sesi terbuka pada perangkat publik. Poin 1 (C): Mengarahkan warga rentan ke jasa komersial luar membebani biaya masyarakat dan membuka risiko kebocoran data ke pihak tidak berwenang.",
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
    category: "TKP 2026 - Adaptasi TIK (Tata Kelola Akun & Jejak Audit)",
    question:
      "Kepala seksi Anda hendak menaiki penerbangan dinas ke luar pulau selama tiga hari ketika masuk lima berkas persetujuan pencairan hibah mendesak yang harus diteken elektronik hari ini. Beliau berinisiatif menitipkan nama akun serta mengirimkan kode sandi sekali pakai (OTP) dari ponselnya lewat pesan instan agar Anda bisa menandatangani berkas atas nama beliau sementara. Sikap tepat Anda adalah ...",
    options: [
      { id: "a", text: "Membantu menandatangani kelima berkas mendesak memakai akun atasan hari ini saja supaya pencairan hibah kelompok warga cepat." },
      { id: "b", text: "Meminta sekretaris bidang menyimpan kode sandi atasan itu sambil mencatat waktu pemakaiannya di buku agenda rahasia seksi." },
      { id: "c", text: "Mengusulkan mekanisme pelimpahan kewenangan pelaksana harian dalam sistem supaya riwayat tanda tangan tercatat sesuai jalur." },
      { id: "d", text: "Menyimpan berkas hibah sementara waktu hingga kepala seksi pulang dinas agar penandatanganan resmi tetap memakai akunnya." },
      { id: "e", text: "Meneruskan berkas pencairan dalam format dokumen cetak agar dipindai dulu sambil menunggu tanda tangan elektronik susulan." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menjaga integritas tata kelola otorisasi dan jejak audit digital (non-repudiation) dengan menolak penggunaan kredensial pribadi orang lain sekaligus memberikan solusi sah berjenjang (delegasi PLH resmi di sistem) tanpa menahan layanan hibah. Poin 4 (D): Patuh menjaga batas akun pribadi atasan, namun pasif membiarkan pencairan hibah tertunda tiga hari tanpa mengusulkan pelimpahan wewenang resmi di sistem. Poin 3 (E): Memakai dokumen cetak menyalahi alur TTE sah. Poin 2 (B): Berbagi OTP melanggar otorisasi. Poin 1 (A): Memalsukan tanda tangan elektronik pemilik akun.",
  },
  {
    id: "cpns26_tkp_tik_49",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Interoperabilitas & Satu Data)",
    question:
      "Bidang pembinaan usaha mikro dan bidang penyaluran bantuan sosial di dinas Anda memakai kode wilayah serta format penulisan alamat berbeda pada basis data masing-masing. Akibatnya petugas kecamatan terpaksa mengetik ulang profil warga setiap kali pertukaran daftar penerima dilakukan. Gagasan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Mengadakan rapat peninjauan antaroperator kecamatan agar ketelitian penyalinan alamat warga meningkat pada siklus depan." },
      { id: "b", text: "Menyusun tabel padanan antarformat kode wilayah kedua bidang untuk membantu petugas kecamatan mempercepat pencocokan." },
      { id: "c", text: "Menyarankan penyederhanaan kolom alamat saat pertukaran berkas lintas bidang agar pencocokan warga cukup memakai nama." },
      { id: "d", text: "Mempertahankan struktur basis data terpisah pada tiap bidang dan menjaga kebiasaan kerja pengelola sistem lama berjalan." },
      { id: "e", text: "Menyarankan penyatuan kode wilayah beserta metadata sesuai Satu Data Indonesia agar pertukaran lintas bidang terpadu." },
    ],
    correct: "e",
    scores: { a: 3, b: 4, c: 1, d: 2, e: 5 },
    discussion:
      "Poin 5 (E): Menerapkan interoperabilitas dan kode referensi tunggal Satu Data Indonesia sehingga menghapus duplikasi input serta salah sasaran permanen. Poin 4 (B): Solutif membantu kondisi sementara, tetapi tabel padanan manual tetap rawan tidak sinkron setiap terjadi pemekaran atau pembaruan wilayah. Poin 3 (A): Mengimbau ketelitian operator tidak menyelesaikan akar masalah teknis berupa ketiadaan standar metadata antarbidang. Poin 2 (D): Mempertahankan silo struktur data melanggengkan pemborosan tenaga petugas kecamatan dan kerawanan selisih catatan penerima. Poin 1 (C): Mencocokkan warga hanya berdasar nama tanpa kode wilayah dan alamat rinci berisiko besar memicu kekeliruan penyaluran bantuan.",
  },
  {
    id: "cpns26_tkp_tik_50",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Pendampingan Literasi Digital Tim)",
    question:
      "Mulai bulan depan seluruh persuratan dinas wajib diproses lewat aplikasi tata naskah elektronik baru. Beberapa pegawai senior di bidang Anda masih canggung mengoperasikannya dan memilih mengetik surat secara manual terlebih dahulu agar jadwal pengiriman tidak meleset. Tindakan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menuntaskan persuratan bagian Anda lewat aplikasi baru tepat waktu dan membagikan contoh templat digital ke rekan." },
      { id: "b", text: "Membantu mengetikkan surat milik rekan senior secara rutin sementara waktu untuk diserahkan sebagai naskah cetak ke meja." },
      { id: "c", text: "Mempelajari aplikasi naskah elektronik lebih awal untuk menyusun panduan visual, lalu mendampingi rekan senior mandiri." },
      { id: "d", text: "Mengusulkan perpanjangan masa transisi manual selama satu triwulan kepada atasan sambil menunggu jadwal pelatihan pusat." },
      { id: "e", text: "Mengusulkan pembagian peran tetap agar staf muda mengurus surat digital sedangkan pegawai senior fokus pada arsip fisik." },
    ],
    correct: "c",
    scores: { a: 4, b: 2, c: 5, d: 3, e: 1 },
    discussion:
      "Poin 5 (C): Memadukan adopsi awal teknologi dengan panduan praktis dan pendampingan bertahap menuju kemandirian digital seluruh tim. Poin 4 (A): Cepat beradaptasi dan berbagi templat berguna, namun belum memberi pendampingan langsung bagi rekan senior yang terkendala teknis. Poin 3 (D): Berupaya memberi waktu penyesuaian, tetapi menunda penerapan wajib sembari menunggu kelas formal memperlambat transformasi unit. Poin 2 (B): Mengerjakan secara manual untuk rekan senior menciptakan kerja ganda dan tidak menumbuhkan kemandirian penggunaan sistem baru. Poin 1 (E): Memisahkan peran digital dan fisik secara permanen bertentangan dengan mandat tata naskah elektronik serentak bagi seluruh ASN.",
  },
  {
    id: "cpns26_tkp_tik_51",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Etika AI Generatif & Otomasi)",
    question:
      "Tim publikasi dinas berencana memakai aplikasi kecerdasan buatan pembuat ilustrasi dan sulih suara otomatis guna mempercepat produksi video edukasi layanan publik tanpa mencantumkan keterangan konten sintetis maupun memeriksa izin hak cipta sumber rujukannya. Anggaran produksi tahun ini memang terbatas. Usulan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menyusun panduan pemakaian AI yang mencantumkan keterangan konten sintetis sekaligus mewajibkan pengecekan hak cipta." },
      { id: "b", text: "Menyarankan pemakaian ilustrasi buatan mesin khusus poster media sosial saja tanpa menayangkan catatan sumber pembuatnya." },
      { id: "c", text: "Memeriksa sendiri keakuratan seluruh naskah informasi layanan pada video itu, lalu memastikan data tepat sebelum tayang." },
      { id: "d", text: "Mengusulkan seksi humas tetap memakai foto dokumentasi kegiatan kantor saja tanpa memakai perangkat pembuat konten baru." },
      { id: "e", text: "Mendukung pemakaian penuh ilustrasi beserta sulih suara otomatis demi hemat biaya sembari menilai tanggapan warga nanti." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (A): Memanfaatkan efisiensi teknologi AI secara etis, transparan lewat pelabelan konten sintetis, taat hak cipta, dan akurat secara informasi. Poin 4 (C): Menjaga ketepatan isi layanan pada video, namun belum menata transparansi pelabelan konten sintetis maupun kepatuhan hak cipta. Poin 3 (D): Aman dari isu hak cipta AI, tetapi terlalu menutup diri dari inovasi kreatif yang tetap bisa diatur secara etis di tengah anggaran terbatas. Poin 2 (B): Menayangkan visual sintetis pada kanal resmi negara tanpa transparansi sumber berpotensi menurunkan kepercayaan publik. Poin 1 (E): Mengunggah konten buatan mesin tanpa pengecekan hak cipta, akurasi, dan transparansi berisiko menimbulkan sengketa hukum dan hoaks.",
  },
  {
    id: "cpns26_tkp_tik_52",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Pendampingan Literasi Digital Tim)",
    question:
      "Penerapan wajib presensi elektronik berbasis foto swafoto lokasi GPS di dinas pekerjaan umum daerah memicu keresahan empat petugas lapangan senior berumur di atas lima puluh tahun yang beberapa kali tercatat mangkir di aplikasi karena keliru menekan pengaturan izin lokasi ponsel pintar, padahal mereka selalu hadir bekerja di lokasi proyek pagi hari. Langkah paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Meneruskan catatan absensi manual bertanda tangan pengawas proyek setiap akhir bulan ke bagian kepegawaian tanpa aplikasi." },
      { id: "b", text: "Menyampaikan kepada petugas senior agar menyuruh anak atau anggota keluarganya mengatur fitur lokasi ponsel mereka di rumah." },
      { id: "c", text: "Membagikan tautan video tutorial cara pakai aplikasi presensi berdurasi panjang, lalu mengirimkannya ke grup umum pegawai." },
      { id: "d", text: "Mendampingi langsung empat petugas proyek mengatur izin lokasi ponsel sambil menyusun panduan bergambar ringkas bagi tim kerja." },
      { id: "e", text: "Mengusulkan kepada bagian kepegawaian supaya kewajiban swafoto GPS ditunda dulu bagi pegawai lapangan berusia senior tahun ini." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Memadukan pendampingan praktis tatap muka tanpa merendahkan martabat senior dengan alat bantu panduan bergambar sederhana sehingga kemandirian literasi digital tim terbangun merata. Poin 4 (E): Berempati mengusulkan masa kelonggaran kepegawaian, namun pengecualian kelompok senior menghambat kesetaraan pencatatan kinerja digital jangka panjang. Poin 3 (C): Tutorial video panjang tanpa pendampingan langsung sering menyulitkan pekerja lapangan. Poin 2 (A): Kembali ke absensi kertas manual. Poin 1 (B): Melepas pembinaan pegawai ke keluarga.",
  },
  {
    id: "cpns26_tkp_tik_53",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Privasi Data & Kepatuhan Etis)",
    question:
      "Perwakilan perusahaan sponsor acara webinar literasi usaha mikro milik dinas Anda meminta ekspor file berisi alamat surel aktif, nomor telepon seluler, dan domisili usaha seluruh seribu dua ratus peserta yang mendaftar kemarin guna mengirimkan penawaran produk kredit komersial perusahaannya bulan depan sebagai bagian manfaat kerja sama sponsor. Sikap Anda adalah ...",
    options: [
      { id: "a", text: "Memberikan file daftar alamat surel saja tanpa menyertakan nomor telepon seluler supaya komunikasi tetap berjalan baik." },
      { id: "b", text: "Mengirimkan semua data peserta kepada perusahaan sponsor dengan syarat mencantumkan tombol berhenti berlangganan iklan." },
      { id: "c", text: "Meminta persetujuan kepala bidang lebih dulu apakah hak sponsor acara mencakup pemberian basis data peserta webinar." },
      { id: "d", text: "Menyampaikan daftar peserta tidak dapat diserahkan, lalu membantu meneruskan brosur sponsor secara umum di kanal alumni." },
      { id: "e", text: "Menjaga ketat data pribadi seluruh peserta sesuai persetujuan awal dalam membatasi info penawaran mitra lingkup resmi." },
    ],
    correct: "e",
    scores: { a: 2, b: 1, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menegakkan kepatuhan UU Pelindungan Data Pribadi secara profesional: menjaga kerahasiaan data peserta sesuai tujuan persetujuan awal sembari memfasilitasi mekanisme opt-in sah apabila ada penawaran informasi mitra. Poin 4 (D): Baik menolak penyerahan data mentah ke pihak ketiga, namun melempar langsung brosur komersial ke grup alumni tanpa persetujuan penerimaan promosi kurang menjaga etika kanal instansi. Poin 3 (C): Meminta atasan menyetujui pelanggaran tujuan privasi data. Poin 2 (A): Alamat surel tetap data pribadi terlindungi. Poin 1 (B): Menjual/menyerahkan data peserta tanpa dasar hukum.",
  },
  {
    id: "cpns26_tkp_tik_54",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Etika AI Generatif & Otomasi)",
    question:
      "Untuk mempercepat seleksi administrasi seribu lima ratus proposal bantuan modal usaha mikro pemuda, vendor sistem menawarkan fitur penyaringan otomatis berbasiskan kecerdasan buatan yang langsung meluluskan atau menggugurkan pendaftar tanpa menampilkan alasan bobot skor sehingga pelamar yang gugur tidak mendapat rincian penyebab ketidaklolosan. Keputusan tepat Anda adalah ...",
    options: [
      { id: "a", text: "Mengaktifkan langsung fitur penyaringan otomatis vendor karena seluruh pelamar sebelumnya telah menyetujui putusan panitia." },
      { id: "b", text: "Membatalkan pemanfaatan penyaringan berbasis otomasi seluruhnya, lalu meminta pegawai memeriksa seribu lima ratus berkas." },
      { id: "c", text: "Meminta vendor menampilkan pesan standar umum di portal agar peserta gagal tidak mempertanyakan algoritma seleksi panitia." },
      { id: "d", text: "Menjadikan alat otomatis sebatas pemeringkat awal lewat verifikasi tim penilai manusia dengan alasan nilai tiap peserta." },
      { id: "e", text: "Memeriksa ulang khusus proposal dari pelamar yang mengajukan protes sanggahan tertulis seusai pengumuman kelulusan selesai." },
    ],
    correct: "d",
    scores: { a: 1, b: 3, c: 2, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menjaga asas transparansi, akuntabilitas, dan keadilan keputusan publik dengan menjadikan AI alat bantu triase awal di bawah verifikasi tim penilai manusia serta memastikan hak peserta memahami alasan objektif. Poin 4 (E): Responsif memeriksa sanggahan pasca-pengumuman, tetapi membiarkan sistem kotak hitam memutuskan nasib warga terlebih dahulu sebelum dikoreksi. Poin 3 (B): Kembali seratus persen manual di tengah 1.500 berkas memperlambat proses tanpa memanfaatkan otomasi terawasi. Poin 2 (C): Pesan standar umum menghindari akuntabilitas. Poin 1 (A): Menyerahkan putusan publik sepenuhnya ke algoritma kotak hitam.",
  },
  {
    id: "cpns26_tkp_tik_55",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Keamanan Siber & Proteksi Akses)",
    question:
      "Anda menerima surel dinas berjudul pembaruan skema tunjangan jabatan dengan lampiran berekstensi skrip eksekusi dari alamat yang sekilas mirip nama kepala biro, tetapi memakai akhiran domain tidak biasa. Dua rekan kerja di ruangan mengaku baru saja menerima pesan identik. Langkah paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Meminta dua rekan menunggu konfirmasi pengumuman tertulis pada papan informasi kantor dahulu sebelum membuka lampiran itu." },
      { id: "b", text: "Mengunduh berkas lampiran melalui ponsel pribadi di luar jaringan kantor guna memeriksa isi dokumen agar komputer aman." },
      { id: "c", text: "Memindai lampiran memakai program antivirus bawaan komputer kantor lalu membukanya guna mengecek jadwal pembaruan itu." },
      { id: "d", text: "Menahan lampiran tetap tertutup agar keaslian pesan dicek lewat jalur lain sebelum mengabarkan phishing tersebut ke tim TI." },
      { id: "e", text: "Menyampaikan pengingat langsung ke dua rekan seruangan agar tidak mengklik lampiran serta melapor kejadian ke pengelola." },
    ],
    correct: "d",
    scores: { a: 3, b: 2, c: 1, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menerapkan protokol keamanan siber menyeluruh: tidak mengeksekusi berkas asing, verifikasi luar-kanal, dan melapor tim TI untuk perlindungan unit. Poin 4 (E): Sigap melindungi dua rekan dan melapor pengelola, namun belum melakukan verifikasi luar-kanal langsung ke biro atas kebenaran informasi tunjangan. Poin 3 (A): Hati-hati secara lokal, namun membiarkan pesan berbahaya beredar di kotak masuk pegawai lain tanpa eskalasi pemblokiran domain. Poin 2 (B): Membuka berkas eksekusi berbahaya di ponsel pribadi tetap berisiko infeksi perangkat lunak perusak dan pencurian akun kerja di ponsel. Poin 1 (C): Antivirus tidak selalu mendeteksi skrip berbahaya baru sehingga membuka lampiran eksekusi dari domain palsu mengancam jaringan kantor.",
  },
  {
    id: "cpns26_tkp_tik_56",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Keamanan Siber & Proteksi Akses)",
    question:
      "Seseorang menelepon ke nomor ponsel Anda mengaku sebagai teknisi pusat data kepegawaian yang sedang memperbaiki gangguan presensi bulanan. Ia menyebutkan NIP Anda dengan tepat lalu meminta Anda membacakan kode OTP yang baru masuk lewat pesan singkat agar catatan kehadiran sore ini tidak terhapus. Langkah paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Meminta penelepon mengirimkan surat tugas tertulis terlebih dahulu melalui pesan instan guna memastikan identitas petugas." },
      { id: "b", text: "Menghubungi rekan satu bidang lewat grup pesan untuk menanyakan apakah mereka menerima panggilan permintaan kode serupa." },
      { id: "c", text: "Mencocokkan sebagian digit awal kode verifikasi guna meyakinkan apakah penelepon benar mengakses sistem presensi kantor." },
      { id: "d", text: "Menutup pembicaraan tegas tanpa membacakan kode OTP sebelum melaporkan nomor penelepon tersebut kepada unit pengamanan siber." },
      { id: "e", text: "Menjelaskan bahwa Anda tidak pernah membacakan kode verifikasi kepada siapa pun lalu memblokir nomor penelepon dari ponsel." },
    ],
    correct: "d",
    scores: { a: 3, b: 2, c: 1, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Mengenali pola rekayasa sosial, melindungi kode OTP mutlak, dan melaporkan nomor pelaku ke unit keamanan siber guna mencegah korban lain. Poin 4 (E): Melindungi akun pribadi dan memblokir pelaku, namun belum melapor ke unit keamanan siber untuk mencegah pegawai lain tertipu. Poin 3 (A): Pihak penipu mudah memalsukan gambar surat tugas, padahal prinsip mutlaknya petugas resmi tidak pernah meminta kode OTP pegawai. Poin 2 (B): Bertanya di grup tanpa melapor ke tim keamanan siber memperlambat penanganan resmi terhadap kampanye rekayasa sosial yang sedang aktif. Poin 1 (C): Membacakan sebagian kode verifikasi tetap membahayakan keamanan akses akun dan memberi informasi bagi pelaku rekayasa sosial.",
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
    category: "TKP 2026 - Adaptasi TIK (Privasi Data & Kepatuhan Etis)",
    question:
      "Seorang mitra dari lembaga pelatihan usaha mikro menghubungi Anda dan meminta salinan daftar nomor telepon serta alamat pemohon izin usaha dari basis data instansi guna mengundang mereka ikut pelatihan modal kerja gratis besok pagi. Program pelatihan itu sebenarnya bermanfaat bagi pelaku usaha. Keputusan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menyampaikan keberatan menyerahkan daftar kontak pemohon izin usaha secara tegas agar kerahasiaan data warga tetap aman." },
      { id: "b", text: "Menyarankan lembaga mitra memakai jalur kerja sama publikasi dinas agar tidak menyalahi batas tujuan data pada UU PDP." },
      { id: "c", text: "Memberikan nama usaha dan nomor telepon pemohon terbatas dengan janji tertulis bahwa lembaga tidak mengirim iklan niaga." },
      { id: "d", text: "Menyiapkan ringkasan sebaran wilayah usaha beserta sebagian nomor kontak lama agar sosialisasi pelatihan tetap berjalan." },
      { id: "e", text: "Menjelaskan bahwa Anda memerlukan arahan tertulis kepada kepala seksi terlebih dahulu sebelum memastikan data diberikan." },
    ],
    correct: "b",
    scores: { a: 4, b: 5, c: 1, d: 2, e: 3 },
    discussion:
      "Poin 5 (B): Mematuhi asas pembatasan tujuan UU PDP No. 27/2022 secara edukatif sekaligus solutif mengarahkan sosialisasi lewat kanal kemitraan resmi. Poin 4 (A): Berhasil melindungi kerahasiaan kontak warga dari kebocoran, tetapi belum menawarkan jalur publikasi resmi agar pelaku usaha tetap terbantu. Poin 3 (E): Hati-hati secara hierarkis, namun larangan menyerahkan data pribadi warga tanpa dasar persetujuan sah sudah jelas tanpa perlu menunda. Poin 2 (D): Nomor kontak pemohon tahun lalu tetap merupakan data pribadi warga yang dilindungi dan tidak boleh diserahkan kepada pihak luar. Poin 1 (C): Menyerahkan data pribadi pemohon dengan kesepakatan informal melanggar prinsip persetujuan pemilik data dalam UU PDP.",
  },
  {
    id: "cpns26_tkp_tik_60",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Kontinuitas Layanan & Perbaikan Aplikasi)",
    question:
      "Tim pengembang berencana menerapkan pembaruan besar pada aplikasi perizinan daring pada Rabu siang saat trafik pengajuan warga sedang tinggi agar target kalender rilis pekan ini terpenuhi. Pembaruan tersebut berpotensi memutus proses unggah puluhan pemohon bila muncul galat tak terduga. Usulan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Meminta penundaan pembaruan aplikasi ke bulan depan sampai antrean melandai dengan mempertahankan versi lama dahulu." },
      { id: "b", text: "Menyarankan pembaruan dijalankan di luar jam layanan usai uji simulasi tuntas dan mengumumkan jadwal ke warga lebih awal." },
      { id: "c", text: "Memasang spanduk pemberitahuan singkat pada beranda aplikasi pada Rabu pagi sembari tetap menjalankan rilis sesuai jadwal." },
      { id: "d", text: "Mengusulkan rilis fitur baru dijalankan langsung pada jam layanan tanpa jeda sambil menyiagakan petugas menampung aduan." },
      { id: "e", text: "Menyarankan penundaan jadwal rilis hingga akhir pekan setelah uji fungsi selesai, lalu memantau kestabilan sistem aktif." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 2, e: 4 },
    discussion:
      "Poin 5 (B): Menerapkan manajemen rilis layanan digital profesional: jadwal di luar jam sibuk, uji simulasi pra-rilis, dan transparansi jadwal ke warga. Poin 4 (E): Aman memilih akhir pekan dan uji fungsi, tetapi belum menekankan pengumuman jadwal pemeliharaan terbuka agar warga dapat bersiap. Poin 3 (C): Memberi informasi di pagi hari tidak mencegah terputusnya transaksi warga pada jam puncak Rabu siang akibat pembaruan besar. Poin 2 (D): Menerapkan pembaruan besar pada jam puncak mengorbankan stabilitas transaksi warga meski petugas disiapkan menampung keluhan. Poin 1 (A): Menunda tanpa kepastian jadwal menghambat perbaikan aplikasi padahal jendela pemeliharaan di luar jam layanan dapat dijadwalkan rapi.",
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
    category: "TKP 2026 - Adaptasi TIK (Interoperabilitas & Satu Data)",
    question:
      "Untuk memantau capaian pembangunan desa, tiga bidang di dinas Anda berencana membeli tiga aplikasi pelaporan berbeda dari penyedia swasta karena masing-masing menginginkan tampilan khusus. Padahal pemerintah pusat telah menyediakan portal pemantauan terpadu yang mendukung penambahan modul daerah. Usulan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menyusun kajian perbandingan biaya lisensi dari tiga penyedia tersebut agar kepala dinas mudah memilih tawaran termurah." },
      { id: "b", text: "Menyarankan pemakaian portal pusat terpadu dengan tambahan modul lintas bidang supaya hemat belanja tanpa duplikasi input." },
      { id: "c", text: "Menyarankan ketiga bidang menyepakati satu standar metadata pelaporan terlebih dahulu sebelum mengajukan usulan sistem baru." },
      { id: "d", text: "Mendukung rencana pembelian tiga aplikasi terpisah sesuai ciri khas tiap bidang agar pelaporan desa berjalan tanpa jeda." },
      { id: "e", text: "Mengusulkan pembelian satu aplikasi daerah baru terpisah dari portal pusat agar seluruh keinginan tampilan tiga bidang pas." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 4, d: 1, e: 2 },
    discussion:
      "Poin 5 (B): Selaras arsitektur SPBE nasional: mencegah proliferasi aplikasi tumpang tindih, menghemat belanja negara, dan menjamin keterpaduan data. Poin 4 (C): Langkah penyelarasan standar data baik, namun belum mengarahkan pemanfaatan portal terpadu pusat yang sudah siap dipakai bersama. Poin 3 (A): Perbandingan biaya tetap mengarah pada pengadaan aplikasi baru yang duplikatif dengan infrastruktur portal nasional yang telah tersedia. Poin 2 (E): Membangun aplikasi terpisah di luar portal pusat menciptakan silo baru dan menambah beban integrasi pelaporan di masa depan. Poin 1 (D): Membeli tiga aplikasi berbeda untuk satu objek pantauan desa memboroskan anggaran dan membebani operator desa dengan input berulang.",
  },
  {
    id: "cpns26_tkp_tik_63",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Kontinuitas Layanan & Perbaikan Aplikasi)",
    question:
      "Pada Senin pagi yang padat, aplikasi antrean daring di ruang pelayanan mendadak mengalami gangguan server sehingga layar nomor panggil kosong. Puluhan warga mulai resah karena khawatir waktu kerja mereka terbuang, sementara teknisi pusat masih menelusuri penyebab kendala. Tindakan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menyampaikan pengumuman penundaan pemanggilan loket sementara waktu sembari menunggu pulihnya server demi tertib urutan." },
      { id: "b", text: "Memeriksa kelengkapan fisik berkas warga lebih awal di meja depan supaya pemanggilan didasarkan pada kelengkapan berkas." },
      { id: "c", text: "Membagikan formulir penjadwalan ulang layanan daring bagi warga yang berkenan kembali besok guna mengurai ruang tunggu." },
      { id: "d", text: "Segera membuka tiket laporan gangguan pada portal bantuan pengelola TI, lalu menenangkan warga di ruang tunggu hingga pulih." },
      { id: "e", text: "Mengaktifkan buku antrean luring darurat sesuai prosedur cadangan serta menyampaikan kabar estimasi pemulihan teknisi." },
    ],
    correct: "e",
    scores: { a: 1, b: 3, c: 2, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menjaga keberlanjutan layanan publik lewat protokol luring darurat yang adil sekaligus memberi kepastian informasi pemulihan ke warga. Poin 4 (D): Sigap berkoordinasi ke tim TI dan ramah menenangkan warga, namun layanan tetap macet karena antrean cadangan luring belum dibuka. Poin 3 (B): Berupaya proaktif, tetapi menggeser urutan panggilan berdasar kelengkapan berkas merugikan warga yang sudah mengantre lebih awal. Poin 2 (C): Meminta warga pulang dan kembali besok membebani biaya dan waktu masyarakat padahal mekanisme layanan luring darurat tersedia. Poin 1 (A): Menghentikan jalannya pemanggilan loket saat tersedia prosedur kontingensi menurunkan mutu dan kepercayaan layanan publik.",
  },
  {
    id: "cpns26_tkp_tik_64",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Inklusi Digital & Aksesibilitas Warga)",
    question:
      "Seorang penyandang disabilitas netra menyampaikan masukan bahwa formulir pengaduan daring dinas sulit dibaca perangkat pembaca layar karena sejumlah tombol unggah tidak memiliki label teks alternatif. Di sisi lain tim pengembang sedang padat menyelesaikan daftar pembaruan fitur internal. Sikap paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menjelaskan dengan sopan bahwa pengembang memprioritaskan sistem internal sehingga usulan tampilan dicatat buat tahun depan." },
      { id: "b", text: "Menyarankan pemohon meminta pendampingan keluarga saat mengakses formulir daring agar seluruh tombol terbaca tanpa keliru." },
      { id: "c", text: "Membantu pelapor mengisi aduannya hari ini dan mencatat detail tombol terkendala sebagai bahan prioritas pembaruan." },
      { id: "d", text: "Membantu mengisikan pengaduan warga tersebut hari itu lalu mengirimkan catatan masukan perbaikan kepada pengelola situs dinas." },
      { id: "e", text: "Menyediakan saluran pesan suara sementara bagi pelapor untuk menyampaikan keluhan sambil menunggu jadwal pembaruan situs." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Langsung memastikan hak pengaduan warga terpenuhi sekaligus mendorong perbaikan struktural aksesibilitas pembaca layar bersama pelapor dan TI. Poin 4 (D): Responsif menuntaskan pengaduan hari itu, tetapi laporan masukan umum tanpa rincian teknis tombol kurang mempercepat perbaikan permanen. Poin 3 (E): Kanal suara sementara membantu jangka pendek, namun belum menyentuh perbaikan mendasar aksesibilitas formulir daring bagi pengguna lain. Poin 2 (A): Menunda perbaikan aksesibilitas dasar hingga tahun depan memperlama hambatan setara bagi warga penyandang disabilitas netra. Poin 1 (B): Mengalihkan beban aksesibilitas kepada keluarga pelapor mengurangi kemandirian warga disabilitas dalam mengakses layanan publik digital.",
  },
  {
    id: "cpns26_tkp_tik_65",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Pendampingan Literasi Digital Tim)",
    question:
      "Anda memimpin rapat koordinasi hibrida lintas empat puluh kecamatan untuk pertama kalinya. Pada sepuluh menit awal, sejumlah peserta di wilayah terpencil kesulitan membagikan layar paparan dan lupa mematikan mikrofon hingga timbul kebisingan, sementara jadwal rapat cukup padat. Langkah paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menertibkan audio ruang rapat dari panel pengelola secara sigap, lalu meminta peserta daerah mengirim bahan lewat pesan." },
      { id: "b", text: "Menutup sesi rapat daring hari ini guna menjadwalkan pertemuan ulang pekan depan agar peserta sempat berlatih perangkat." },
      { id: "c", text: "Mengingatkan peserta satu per satu melalui kolom obrolan dengan sopan sebelum melanjutkan pembacaan materi sesuai alur." },
      { id: "d", text: "Membiarkan ruang rapat berjalan apa adanya tanpa mengatur mikrofon peserta supaya sesi tanya jawab tidak perlu dipangkas." },
      { id: "e", text: "Mengatur kendali mikrofon peserta dengan rapi untuk memandu berbagi layar dan menyiapkan panduan rapat berikutnya." },
    ],
    correct: "e",
    scores: { a: 4, b: 2, c: 3, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Cekatan mengelola ruang rapat daring secara santun, memberdayakan peserta kecamatan berbagi layar, dan membangun kesiapan untuk sesi berikut. Poin 4 (A): Efektif meredam gangguan audio agar rapat berjalan, tetapi belum melatih kemampuan teknis peserta daerah memakai fitur berbagi layar. Poin 3 (C): Mengingatkan satu per satu di kolom obrolan lambat meredam kebisingan dan kurang membantu peserta yang terkendala teknis. Poin 2 (B): Membatalkan rapat lintas empat puluh kecamatan secara mendadak memboroskan waktu koordinasi padahal kendala teknis bisa dipandu cepat. Poin 1 (D): Membiarkan gangguan suara berlangsung lalu memangkas ruang dialog menurunkan mutu komunikasi koordinasi lintas wilayah.",
  },
  {
    id: "cpns26_tkp_tik_66",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Etika AI Generatif & Otomasi)",
    question:
      "Kepala unit hukum merencanakan peluncuran asisten tanya jawab kecerdasan buatan otomatis penuh di situs dinas untuk memberi jawaban konsultasi sengketa tanah maupun waris warga secara instan tanpa menampilkan batasan ketidakpastian hukum ataupun opsi sambungan langsung kepada analis hukum manusia. Saran perbaikan paling tepat Anda sampaikan adalah ...",
    options: [
      { id: "a", text: "Menambahkan catatan penafian di bagian bawah situs, lalu mewajibkan pengguna menyetujui hasil jawaban otomatis tanpa tuntutan." },
      { id: "b", text: "Meminta pengembang menonaktifkan sementara seluruh layanan konsultasi hukum daring sampai akurasi model mencapai seratus persen." },
      { id: "c", text: "Meluncurkan asisten percakapan otomatis penuh selama uji coba sebulan untuk menghimpun seberapa banyak keluhan warga." },
      { id: "d", text: "Mengusulkan pembatasan asisten percakapan pada informasi administrasi dasar berpagar aturan dengan eskalasi langsung analis." },
      { id: "e", text: "Menyiapkan tim verifikasi membaca riwayat tanya jawab warga setiap akhir pekan untuk meralat kekeliruan jawaban AI." },
    ],
    correct: "d",
    scores: { a: 2, b: 3, c: 1, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menerapkan tata kelola otomasi AI berisiko tinggi (khususnya nasihat hukum warga) secara aman melalui pembatasan lingkup pada informasi prosedural terverifikasi serta penyediaan jalur eskalasi cepat ke analis manusia agar warga tidak tersesat informasi hukum. Poin 4 (E): Berusaha menambal kesalahan lewat tinjauan akhir pekan, namun koreksi tertunda lima hari membiarkan warga mengambil langkah hukum keliru terlebih dahulu. Poin 3 (B): Menghentikan penuh layanan konsultasi daring merugikan akses informasi warga. Poin 2 (A): Pelepasan tanggung jawab sepihak merugikan warga. Poin 1 (C): Uji coba di kasus hukum nyata membahayakan hak warga.",
  },
  {
    id: "cpns26_tkp_tik_67",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Kontinuitas Layanan & Perbaikan Aplikasi)",
    question:
      "Seusai migrasi server basis data perizinan usaha minggu lalu, fitur unduh rekapitulasi laporan bulanan membutuhkan waktu tunggu empat menit hingga kerap putus gagal muat pada jam padat pagi, sehingga petugas keuangan terlambat mencocokkan setoran harian yang ditunggu pimpinan. Tindakan paling tepat Anda ambil adalah ...",
    options: [
      { id: "a", text: "Mengimbau staf keuangan mengekspor rekapitulasi berkas pada malam hari di rumah masing-masing saat server sudah lengang." },
      { id: "b", text: "Meminta bagian pengadaan membeli perangkat server cadangan baru supaya kapasitas penyimpanan laporan tahun depan lebih luas." },
      { id: "c", text: "Mengumpulkan daftar hari yang sering gagal ekspor di buku log meja guna dilaporkan saat rapat evaluasi akhir triwulan depan." },
      { id: "d", text: "Menyediakan pembagian ekspor data per pekan sementara guna mengurangi beban kueri sembari menyurati tim pengembang aplikasi." },
      { id: "e", text: "Mengoptimalkan kueri bersama tim pengembang melalui indeks data dan penjadwalan ekspor otomatis setiap subuh sebelum jam buka." },
    ],
    correct: "e",
    scores: { a: 2, b: 3, c: 1, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menyelesaikan akar keterlambatan kinerja aplikasi secara teknis bersama pengembang (optimasi kueri dan ekspor terjadwal sebelum jam padat) sehingga layanan harian keuangan pulih lancar tanpa membebani jam kerja malam staf. Poin 4 (D): Taktis memecah beban per minggu agar harian berjalan dulu, namun baru melapor tanpa mengawal optimasi kueri teknis secepatnya bersama pengembang. Poin 3 (B): Membeli perangkat baru belum tentu mengatasi kueri lambat. Poin 2 (A): Membebani lembur malam staf. Poin 1 (C): Menunda hingga evaluasi triwulan.",
  },
  {
    id: "cpns26_tkp_tik_68",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Tata Kelola Akun & Jejak Audit)",
    question:
      "Tiga operator muda di subbagian penganggaran bersepakat memakai bersama satu akun login bendahara pengeluaran pada aplikasi sistem informasi keuangan daerah untuk mengejar tenggat penyerapan akhir tahun karena pengajuan akun pribadi operator baru dari pusat TI belum diterbitkan hingga pagi ini. Sebagai koordinator subbagian, langkah tepat Anda adalah ...",
    options: [
      { id: "a", text: "Mengizinkan pemakaian satu akun bersama hanya hingga Jumat ini asalkan ketiga operator mencatat jam masuknya di buku meja." },
      { id: "b", text: "Mengusulkan percepatan pembuatan akun terpisah ke TI, sambil tetap membiarkan salah satu staf membantu memakai akun bendahara." },
      { id: "c", text: "Memutus pemakaian akun bersama segera untuk memproses penerbitan akun terpisah dari tim TI bagi kejelasan catatan tiap entri." },
      { id: "d", text: "Meminta bendahara pengeluaran mengganti kata sandi akunnya seusai masa tutup buku akhir tahun supaya keamanan kembali pulih." },
      { id: "e", text: "Membatasi penggunaan akun bersama itu hanya untuk melihat tabel status pengajuan tanpa diizinkan melakukan persetujuan bayar." },
    ],
    correct: "c",
    scores: { a: 3, b: 2, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Menjaga prinsip akuntabilitas tunggal (individual accountability & audit trail) sistem keuangan negara dengan menghentikan praktik berbagi akun berisiko tinggi sembari menuntaskan jalur percepatan akun resmi tiap operator ke TI. Poin 4 (D): Berinisiatif rotasi sandi pasca-tutup buku, namun membiarkan hilangnya kejelasan jejak siapa mengubah transaksi keuangan selama periode krusial akhir tahun. Poin 3 (A): Catatan kertas manual tidak sah dalam audit elektronik. Poin 2 (B): Membiarkan praktik berbagi akun berlanjut. Poin 1 (E): Berbagi kredensial tetap melanggar kebijakan otorisasi.",
  },
  {
    id: "cpns26_tkp_tik_69",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Etika AI Generatif & Otomasi)",
    question:
      "Menjelang rapat pembahasan kebijakan daerah, seorang staf muda menyerahkan draf naskah akademik yang seluruhnya disusun menggunakan perangkat kecerdasan buatan publik lengkap dengan kutipan nomor peraturan dan angka statistik yang belum diperiksa keabsahannya. Waktu rapat tinggal dua jam. Tindakan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Meminta staf menyusun ulang seluruh naskah dari awal tanpa alat bantu digital dengan penjadwalan ulang rapat pekan depan." },
      { id: "b", text: "Memeriksa ulang kutipan aturan maupun angka statistik pada sumber asli bersama staf sekaligus membimbing batas bantu AI." },
      { id: "c", text: "Mengoreksi sendiri seluruh rujukan pasal maupun angka statistik pada draf, lalu menyerahkan revisi tepat sebelum rapat." },
      { id: "d", text: "Menambahkan catatan bahwa sebagian ringkasan memakai perangkat daring sehingga peserta rapat memeriksa ulang angkanya." },
      { id: "e", text: "Memakai alur gagasan utama beserta sebagian kutipan aturan dari draf tersebut sambil memperbarui angka usai rapat." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Menjaga akurasi fakta dan integritas kebijakan publik dari risiko halusinasi AI sekaligus mendampingi staf memakai teknologi secara bertanggung jawab. Poin 4 (C): Berhasil menyelamatkan keakuratan dokumen rapat tepat waktu, tetapi melewatkan momen pembinaan agar staf memverifikasi sumber sendiri. Poin 3 (D): Transparan soal penggunaan alat bantu, namun menyerahkan dokumen belum terverifikasi ke forum pimpinan menurunkan kualitas tata kelola. Poin 2 (A): Penolakan total terhadap alat bantu dan penundaan rapat kurang proporsional padahal verifikasi sumber resmi dapat dilakukan bersama. Poin 1 (E): Membawa kutipan peraturan dan angka yang belum dicek keabsahannya ke rapat pimpinan berisiko melahirkan keputusan keliru.",
  },
  {
    id: "cpns26_tkp_tik_70",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Pendampingan Literasi Digital Tim)",
    question:
      "Bidang Anda diminta mulai memakai papan pantau tugas digital bersama guna memetakan tenggat berkas lintas seksi, tetapi beberapa staf merasa pencatatan di buku agenda fisik jauh lebih praktis dan khawatir papan digital justru menambah beban administrasi harian. Pendekatan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menyusun contoh papan pantau digital ringkas bagi seksi Anda sendiri supaya manfaatnya terlihat dalam rapat mingguan." },
      { id: "b", text: "Menyepakati pengisian papan kerja digital dikerjakan staf tata usaha saja supaya pegawai lain tetap memakai buku manual." },
      { id: "c", text: "Mengedarkan panduan tertulis fitur papan kerja digital lewat surel kantor, lalu meminta seluruh staf mengisi pada Senin." },
      { id: "d", text: "Menyarankan uji coba bertahap pada satu alur berkas prioritas dahulu dengan meninjau kemudahan maupun hambatannya bersama." },
      { id: "e", text: "Mempertahankan pencatatan tenggat di buku agenda fisik tiap seksi sembari memindahkan rekap ke papan digital akhir bulan." },
    ],
    correct: "d",
    scores: { a: 4, b: 2, c: 3, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Mengelola perubahan teknologi secara partisipatif lewat uji coba terfokus dan evaluasi bersama sehingga resistensi berubah jadi rasa memiliki. Poin 4 (A): Memberi teladan nyata di seksi sendiri, tetapi belum melibatkan staf lain sejak awal dalam penyesuaian alur agar mereka merasa didengar. Poin 3 (C): Mewajibkan serentak hanya lewat panduan surel tanpa dialog praktis berisiko menimbulkan pengisian asal-asalan atau penolakan diam-diam. Poin 2 (B): Menumpuk input pada satu staf administrasi menciptakan botol leher informasi dan tidak menumbuhkan kolaborasi digital seluruh tim. Poin 1 (E): Memindahkan catatan sebulan sekali menghilangkan fungsi utama papan pantau digital sebagai kendali tenggat waktu nyata lintas seksi.",
  },
  {
    id: "cpns26_tkp_tik_71",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Inklusi Digital & Aksesibilitas Warga)",
    question:
      "Portal pendaftaran bantuan riset mahasiswa daerah mewajibkan unggahan dokumen pindaian berwarna resolusi super tinggi dan pemutaran animasi peta berat di halaman depan sehingga puluhan pelamar dari kecamatan kepulauan bersinyal seluler lemah berulang kali terputus waktu unggah menjelang penutupan sistem. Solusi paling tepat Anda ajukan adalah ...",
    options: [
      { id: "a", text: "Meminta pengembang portal menampilkan saran resmi di halaman muka agar pendaftar desa mengakses laman dari wilayah kota." },
      { id: "b", text: "Mengaktifkan mode formulir ringan berkapasitas berkas terukur untuk mempercepat unggahan di pos bantu desa kepulauan ini." },
      { id: "c", text: "Memperpanjang jam buka penerimaan berkas di portal pendaftaran menjadi tengah malam ketika trafik jaringan seluler lebih sepi." },
      { id: "d", text: "Menyediakan layanan kirim berkas lampiran melalui surel cadangan admin dinas bagi pendaftar yang mengalami gagal muat portal." },
      { id: "e", text: "Mengimbau pendaftar desa mengecilkan ukuran foto berkas di aplikasi luar, sambil menyiapkan panduan umum di halaman depan." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (B): Mewujudkan inklusi digital yang berkeadilan geografis dengan menyederhanakan arsitektur aplikasi ramah pita sempit sekaligus mendekatkan fasilitasi akses titik bantu desa agar hak pelamar pelosok terlindungi setara. Poin 4 (D): Sigap membuka saluran surel darurat, namun menyebarkan berkas ke surel manual merusak integritas alur peladen tanpa memperbaiki beratnya portal utama. Poin 3 (C): Menggeser jam ke tengah malam membebani warga. Poin 2 (E): Membebani pendaftar mencari aplikasi kompresi eksternal. Poin 1 (A): Memaksa warga desa berpindah ke kota.",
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
    category: "TKP 2026 - Adaptasi TIK (Etika AI Generatif & Otomasi)",
    question:
      "Setiap akhir bulan tim Anda menghabiskan tiga hari kerja menyalin manual data dari delapan belas berkas laporan kecamatan ke satu rekap utama sehingga rawan salah hitung. Seorang rekan ingin mengunggah semua berkas ke situs penggabung tabel daring gratis, sedangkan Anda menguasai rumus otomasi lembar kerja kantor. Langkah paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Merancang templat penggabungan otomatis teruji pada lembar kerja kantor sekaligus membagikan panduan pemakaian ke rekan." },
      { id: "b", text: "Mengusulkan pengadaan perangkat lunak pelaporan khusus dari penyedia luar untuk diajukan anggarannya dalam rapat unit." },
      { id: "c", text: "Menerapkan rumus rekap otomatis pada berkas laporan bagian Anda sendiri, lalu melaporkan penghematan waktu ke kepala." },
      { id: "d", text: "Mempertahankan alur penyalinan manual bersama anggota seksi dengan pengecekan silang dua kali demi menjaga ketelitian." },
      { id: "e", text: "Mengunggah delapan belas berkas laporan kecamatan ke situs penggabung tabel gratis, lalu memeriksa ulang hasil akhirnya." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (A): Menghadirkan otomasi internal yang aman, bebas risiko kebocoran data ke situs luar, dan memberdayakan seluruh tim secara berkelanjutan. Poin 4 (C): Meningkatkan efisiensi dan akurasi kinerja sendiri, tetapi templat otomatis belum dibagikan agar beban manual seluruh unit ikut selesai. Poin 3 (D): Menjaga ketelitian hasil, namun mempertahankan metode manual tiga hari kerja padahal solusi otomasi internal yang aman telah dikuasai. Poin 2 (B): Mengusulkan belanja aplikasi baru yang mahal tidak efisien bila masalah tuntas lewat lembar kerja resmi dan selaras pengendalian aplikasi SPBE. Poin 1 (E): Mengunggah berkas laporan dinas ke situs gratis tak terverifikasi mengancam kerahasiaan dan integritas data instansi.",
  },
  {
    id: "cpns26_tkp_tik_74",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Kontinuitas Layanan & Perbaikan Aplikasi)",
    question:
      "Saat hujan deras memicu luapan sungai di tiga kecamatan malam ini, situs peta peringatan titik genangan serta posko pengungsian milik dinas mendadak lumpuh tidak dapat diakses akibat lonjakan pengunjung sepuluh kali lipat sehingga warga panik kehilangan informasi rute evakuasi resmi. Sebagai penanggung jawab operasional layanan digital, langkah tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menunggu berkurangnya jumlah pengakses di situs utama tengah malam nanti sebelum memulai ulang server aplikasi dinas daerah." },
      { id: "b", text: "Meminta bagian pengadaan menyiapkan rencana tambah kapasitas server, lalu menjadwalkan pembahasan anggaran semester baru." },
      { id: "c", text: "Mengunggah tangkapan layar peta posko ke akun media sosial dinas sambil menonaktifkan sementara fitur peta interaktif di web." },
      { id: "d", text: "Mengumumkan nomor telepon darurat posko induk di laman error situs supaya warga dapat menanyakan kondisi rute lewat suara." },
      { id: "e", text: "Mengaktifkan halaman cermin statis ringan dengan penjadwalan skala otomatis server untuk memulihkan informasi jalur evakuasi." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 4, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Menyelamatkan kontinuitas informasi penyelamatan jiwa warga seketika lewat pengalihan ke halaman cermin ringan (graceful degradation) serta penskalaan infrastruktur server tanpa mengorbankan penyebaran info rute resmi. Poin 4 (C): Cekatan menyebar tangkapan layar ke media sosial, namun mematikan situs resmi tanpa mekanisme mirror ringan memutus warga non-pengguna medsos tertentu. Poin 3 (D): Call center suara berisiko jebol di tengah ribuan panggilan panik serentak. Poin 2 (B): Rencana semester depan tidak membantu bencana malam ini. Poin 1 (A): Bersikap pasif menunggu trafik surut.",
  },
  {
    id: "cpns26_tkp_tik_75",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Interoperabilitas & Satu Data)",
    question:
      "Program bantuan perlengkapan sekolah dari dinas pendidikan gagal tersambung ke basis data keluarga prasejahtera dinas sosial akibat perbedaan penulisan nama dan kode wilayah pemekaran sehingga ratusan anak dari keluarga miskin tidak muncul pada daftar verifikasi pencairan otomatis tahun ajaran baru bulan ini. Tindakan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menugaskan staf sekolah di kecamatan menginput ulang manual ratusan data anak miskin ke sistem baru dinas pendidikan." },
      { id: "b", text: "Meminta dinas sosial mencetak buku daftar keluarga miskin untuk dibawa manual saat rapat verifikasi di dinas pendidikan." },
      { id: "c", text: "Menggunakan daftar lama tahun lalu sebagai dasar pencairan resmi awal bulan ini sambil menunggu pembaruan kode pusat data." },
      { id: "d", text: "Membentuk meja pengaduan manual khusus wali murid terdampak di kantor dinas pendidikan guna mendata ulang anak yang terlewat." },
      { id: "e", text: "Menyelaraskan pemetaan padanan kode wilayah baku bersama kedua dinas berbasis NIK guna membenahi pencocokan data daerah." },
    ],
    correct: "e",
    scores: { a: 2, b: 3, c: 1, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menuntaskan akar masalah interoperabilitas data sosial-pendidikan dengan menyelaraskan referensi kode wilayah resmi dan pencocokan berbasis NIK lintas dinas agar penyaluran tepat sasaran secara berkelanjutan. Poin 4 (D): Empatik membantu korban lewat meja pengaduan manual, namun tidak memperbaiki cacat pencocokan sistem sehingga masih berisiko meloloskan banyak keluarga pelosok yang tidak sempat datang ke dinas. Poin 3 (B): Berkas cetak mempersulit otomasi. Poin 2 (A): Membebani sekolah input ulang manual. Poin 1 (C): Memakai data usang.",
  },
];
