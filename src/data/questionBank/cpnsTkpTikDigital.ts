import type { QuestionItem } from "../../types";
import { CPNS_TKP_TIK_DIGITAL_EXPANSION } from "./cpnsTkpTikDigitalExpansion";

/**
 * Bank soal HOTS TKP TIK & Layanan Digital ASN (75 soal berbobot skala 1-5).
 * Rubrik pembobotan konsisten berbasis SPBE, UU PDP, keamanan informasi, dan layanan publik inklusif:
 * 5 = Adaptif pada teknologi/SPBE, patuh keamanan data (UU PDP/CSIRT/audit trail), inklusif kolaboratif, solutif sistemik.
 * 4 = Patuh aturan/keamanan atau responsif secara individu, namun parsial secara kolaborasi tim atau mitigasi sistemik.
 * 3 = Menjalankan langkah minimal/pasif, menunda, atau memilih jalan pintas prosedural ringan.
 * 2 = Mengutamakan kenyamanan jangka pendek dengan risiko tata kelola, silo data, atau hambatan akses.
 * 1 = Melanggar prinsip keamanan data/UU PDP, tata kelola SPBE, integritas jejak audit, atau hak layanan publik.
 */
const CPNS_TKP_TIK_DIGITAL_BASE: QuestionItem[] = [
  {
    id: "cpns26_tkp_tik_01",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Interoperabilitas & Satu Data)",
    question:
      "Dinas ketenagakerjaan membangun aplikasi kartu pencari kerja baru dengan pengelompokan kode klasifikasi keahlian sendiri, sedangkan dinas koperasi di kabupaten sama sudah mengoperasikan aplikasi pendataan usaha mikro memakai kode kategori baku nasional yang berbeda sehingga data lulusan pelatihan gagal tersambung ke program permodalan daerah. Tindakan perbaikan Anda adalah ...",
    options: [
      { id: "a", text: "Menugaskan staf operator menyalin ulang manual data profil lulusan dari aplikasi, lalu mengisi ke tabel dinas koperasi." },
      { id: "b", text: "Mengusulkan pengadaan aplikasi penghubung baru pada anggaran tahun depan supaya masing-masing dinas mempertahankan sistemnya." },
      { id: "c", text: "Meminta dinas koperasi menyesuaikan seluruh tabel basis datanya mengikuti format kategori aplikasi ketenagakerjaan bulan ini." },
      { id: "d", text: "Menghubungkan laporan hasil pencari kerja dinas dalam format dokumen ringkasan PDF agar dibaca bagian permodalan koperasi." },
      { id: "e", text: "Mengajak tim TI kedua dinas memetakan padanan standar kode baku nasional dalam membuka jalur pertukaran data antaraplikasi." },
    ],
    correct: "e",
    scores: { a: 2, b: 3, c: 1, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Mendorong interoperabilitas Satu Data melalui standardisasi referensi kode nasional dan antarmuka pertukaran data resmi (API/kamus data) lintas dinas tanpa membangun silo aplikasi baru. Poin 4 (D): Berusaha membagi informasi lewat berkas PDF, namun file statis tidak memungkinkan integrasi basis data pencocokan modal otomatis. Poin 3 (B): Membeli aplikasi tambahan memperbesar silo anggaran. Poin 2 (A): Salin manual rawan galat ketik. Poin 1 (C): Memaksakan format non-baku lokal ke dinas lain.",
  },
  {
    id: "cpns26_tkp_tik_02",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Etika AI Generatif & Otomasi)",
    question:
      "Tenggat laporan evaluasi kinerja triwulan tinggal tiga jam lagi, sementara berkas rekap memuat ribuan baris nama warga, nomor identitas, dan catatan keluhan layanan. Seorang rekan menyarankan menyalin utuh tabel tersebut ke layanan kecerdasan buatan publik gratis agar ringkasan tersusun instan. Langkah paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menyarankan rekan menyamarkan sebagian nama pemohon dahulu sebelum memasukkan kolom keluhan maupun nomor ke situs itu." },
      { id: "b", text: "Menyarankan tim mengolah rekap langsung memakai rumus lembar kerja kantor, lalu mengecek ketepatan angka sebelum rapat." },
      { id: "c", text: "Meminta rekan tidak mengunggah identitas warga ke alat AI publik sekaligus menyusun ringkasan lewat templat anonim." },
      { id: "d", text: "Mengusulkan kebijakan pembatasan penuh pemakaian seluruh kecerdasan buatan di unit sembari melapor ke pimpinan unit." },
      { id: "e", text: "Menyetujui pemakaian layanan kecerdasan buatan publik demi mengejar jadwal rapat dengan syarat menghapus riwayat obrolan." },
    ],
    correct: "c",
    scores: { a: 2, b: 4, c: 5, d: 3, e: 1 },
    discussion:
      "Poin 5 (C): Menyeimbangkan ketepatan waktu dan etika digital: menolak input data sensitif ke AI publik serta mengarahkan otomasi internal atau data anonim. Poin 4 (B): Aman secara tata kelola data dan kolaboratif, tetapi belum memberi panduan batas pemakaian AI yang etis untuk kebutuhan draf non-sensitif. Poin 3 (D): Sangat berhati-hati menjaga kerahasiaan data, namun pelarangan mutlak menutup peluang pemanfaatan teknologi yang aman pada teks umum. Poin 2 (A): Menyamarkan sebagian nama saja masih berisiko membuka informasi sensitif warga melalui nomor berkas dan rincian keluhan ke server eksternal. Poin 1 (E): Menghapus tampilan riwayat obrolan tidak menjamin data warga tidak tersimpan atau digunakan melatih model pada server pihak ketiga.",
  },
  {
    id: "cpns26_tkp_tik_03",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Inklusi Digital & Aksesibilitas Warga)",
    question:
      "Setelah pengajuan surat keterangan dialihkan penuh ke portal daring, seorang warga lanjut usia datang ke loket layanan karena tidak memiliki ponsel pintar dan kesulitan memahami alur formulir elektronik. Antrean pemohon lain sedang berjalan lancar di loket sebelah. Langkah paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Mengarahkan warga mendatangi gerai pengetikan daring di seberang kantor lalu mengunggah formulir elektroniknya siang ini." },
      { id: "b", text: "Memandu pengisian formulir lewat perangkat loket sampai berkas tuntas sebelum mengusulkan meja asistensi kepada kepala." },
      { id: "c", text: "Menjelaskan dengan sopan bahwa ketentuan baru mewajibkan tiap pemohon mendaftar mandiri daring sebelum pemeriksaan loket." },
      { id: "d", text: "Membantu mengisikan permohonan warga tersebut lewat komputer loket hari ini agar dokumennya cepat terproses sebelum sore." },
      { id: "e", text: "Memberikan selebaran panduan bergambar tata cara pendaftaran daring agar pemohon dapat meminta bantuan keluarga di rumah." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 1, d: 4, e: 3 },
    discussion:
      "Poin 5 (B): Menjamin hak pelayanan warga lanjut usia secara langsung lewat fasilitas kantor dan mendorong solusi sistemik berupa meja asistensi. Poin 4 (D): Responsif membantu pemohon pada hari kejadian, tetapi belum mengusulkan pembenahan berkelanjutan bagi warga non-digital berikutnya. Poin 3 (E): Panduan cetak belum menjawab kendala nyata pemohon yang tidak memiliki perangkat pintar maupun pendamping di lokasi. Poin 2 (A): Mengarahkan warga ke jasa pihak ketiga menambah beban biaya masyarakat dan memaparkan data pribadi ke pihak tidak berwenang. Poin 1 (C): Menerapkan prosedur digital secara kaku tanpa pendampingan justru mengecualikan hak kelompok rentan atas layanan publik.",
  },
  {
    id: "cpns26_tkp_tik_04",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Tata Kelola Akun & Jejak Audit)",
    question:
      "Saat Anda sedang mengambil cuti keluarga di luar kota, seorang rekan satu bidang menelepon meminta akses masuk portal kepegawaian milik Anda karena ia perlu mengunduh data laporan mendadak bagi rapat pimpinan, sedangkan akunnya belum diberi hak akses modul tersebut. Sikap paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menyampaikan keberatan meminjamkan akses akun demi keutuhan jejak audit serta mengarahkan permintaan akses ke admin TI." },
      { id: "b", text: "Membantu memberikan kode masuk sementara melalui panggilan telepon pribadi dan bersepakat mengganti sandi usai diunduh." },
      { id: "c", text: "Menyampaikan penolakan meminjamkan akun sesuai ketentuan sistem, lalu menyarankan unduhan berkas menunggu Anda masuk." },
      { id: "d", text: "Menyarankan rekan masuk memakai komputer meja Anda yang masih aktif dengan mencatat nama pengunduh pada buku kendali." },
      { id: "e", text: "Menjaga kerahasiaan akun pribadi Anda sendiri serta menyerahkan pencarian staf pengganti di ruangan ke rekan tersebut." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 4, d: 2, e: 3 },
    discussion:
      "Poin 5 (A): Menegakkan akuntabilitas jejak audit identitas digital sekaligus solutif memberi jalan sah melalui permintaan akses sementara ke admin TI. Poin 4 (C): Patuh penuh menjaga integritas akun personal, tetapi menunda hingga cuti selesai belum membantu kebutuhan data mendesak lewat jalur sah. Poin 3 (E): Melindungi akun pribadi, namun pasif menyerahkan pencarian petugas pengganti kepada rekan tanpa mengarahkan jalur akses sementara resmi ke admin TI. Poin 2 (D): Memakai sesi login akun orang lain di meja kantor tetap mencampuradukkan tanggung jawab transaksi pada log sistem elektronik. Poin 1 (B): Berbagi akses akun meskipun sementara dan segera diganti tetap merusak keabsahan log audit transaksi instansi.",
  },
  {
    id: "cpns26_tkp_tik_05",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Keamanan Siber & Proteksi Akses)",
    question:
      "Saat jaringan nirkabel utama kantor melemah menjelang siang, seorang staf loket menyambungkan ponsel pribadinya ke port USB komputer layanan terhubung server kependudukan untuk mengisi daya sembari menyalakan hotspot publik tanpa kata sandi agar ponsel pemohon sekitar ikut terhubung sementara. Langkah paling tepat Anda lakukan adalah ...",
    options: [
      { id: "a", text: "Memutus sambungan kabel ponsel maupun hotspot terbuka seketika untuk menghubungi tim teknis TI memulihkan jaringan aman." },
      { id: "b", text: "Meminta staf loket mengatur kata sandi angka sederhana pada hotspot ponselnya sebelum melanjutkan input data warga siang ini." },
      { id: "c", text: "Membiarkan pengisian daya melalui komputer kantor berlangsung asalkan akses folder server utama dinonaktifkan di layar loket." },
      { id: "d", text: "Mengingatkan seluruh pegawai loket pada rapat sore nanti bahwa kabel pengisi daya pribadi sebaiknya memakai stopkontak dinding." },
      { id: "e", text: "Membatasi kecepatan unduh perangkat luar di pengaturan komputer loket, lalu mengunggah berkas kependudukan satu per satu." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 1, d: 4, e: 2 },
    discussion:
      "Poin 5 (A): Menghentikan potensi vektor serangan siber (USB tethering/rogue hotspot terbuka pada terminal server kependudukan) secara cepat sambil melibatkan tim TI memulihkan konektivitas kerja aman. Poin 4 (D): Baik membangun kebiasaan keamanan kabel saat rapat sore, tetapi membiarkan komputer server terhubung ke hotspot terbuka selama jam sibuk berlangsung berisiko kebocoran data warga. Poin 3 (B): Kata sandi sederhana pada hotspot pribadi tetap tidak memisahkan jaringan aman server negara. Poin 2 (E): Membatasi kecepatan tidak menutup risiko penyadapan trafik. Poin 1 (C): Membiarkan celah keamanan aktif.",
  },
  {
    id: "cpns26_tkp_tik_06",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Kontinuitas Layanan & Perbaikan Aplikasi)",
    question:
      "Unit Anda sudah menjalankan pencadangan otomatis harian basis data layanan ke server lokal di ruang kerja yang sama, tetapi selama setahun terakhir belum pernah dilakukan uji pemulihan berkas maupun penyimpanan salinan terenkripsi di luar gedung utama. Risiko gangguan fisik sewaktu-waktu tetap ada. Langkah paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Mempertahankan skema pencadangan lokal harian yang berjalan sekarang sampai server memunculkan pesan galat penyimpanan." },
      { id: "b", text: "Meminta jadwal uji pemulihan berkas berkala kepada pengelola sistem serta menyiapkan salinan terenkripsi di gedung lain." },
      { id: "c", text: "Mencetak laporan ringkasan arsip layanan terpenting pada setiap akhir triwulan untuk disimpan rapi di lemari lantai bawah." },
      { id: "d", text: "Menyalin arsip cadangan bulanan ke cakram keras eksternal pribadi koordinator agar tersimpan aman di rumah masing-masing." },
      { id: "e", text: "Memeriksa catatan status pencadangan harian server lokal secara rutin, lalu melaporkan kapasitas ruang ke pimpinan bulanan." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 2, e: 4 },
    discussion:
      "Poin 5 (B): Menerapkan ketahanan data standar (uji restore berkala dan salinan luar lokasi terenkripsi) agar layanan cepat pulih saat insiden gedung. Poin 4 (E): Disiplin memantau log harian, namun tanpa uji pemulihan keutuhan berkas belum terjamin dan penyimpanan satu lokasi tetap rentan bencana. Poin 3 (C): Arsip cetak triwulanan tidak menyelamatkan transaksi harian dan tidak dapat dipulihkan cepat ke dalam basis data operasional. Poin 2 (D): Menyimpan data dinas di cakram keras pribadi di rumah melanggar keamanan fisik informasi dan rawan hilang atau bocor. Poin 1 (A): Menunggu server rusak baru bertindak berisiko besar menyebabkan kehilangan data layanan masyarakat secara permanen.",
  },
  {
    id: "cpns26_tkp_tik_07",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Tata Kelola Akun & Jejak Audit)",
    question:
      "Sebulan sesudah mutasi internal di tingkat dinas, lima pegawai yang dipindahkan dari unit pengadaan barang ke unit kehumasan ternyata masih memegang peran otorisasi aktif untuk menyetujui dokumen paket kontrak di aplikasi pengadaan elektronik, karena formulir pencabutan hak akses unit lama belum pernah diajukan ke administrator pusat. Sikap paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Meminta kelima pegawai mutasi berjanji lisan di grup tim untuk tidak membuka lagi menu persetujuan aplikasi pengadaan." },
      { id: "b", text: "Mengirimkan daftar pegawai mutasi seketika dalam pencabutan hak akses unit lama atas pembaruan alur mutasi bersama tim TI." },
      { id: "c", text: "Membekukan akun pengadaan kelima staf hanya ketika masa tutup anggaran pengadaan akhir tahun berlangsung bulan Desember nanti." },
      { id: "d", text: "Menugaskan staf baru unit pengadaan memantau daftar persetujuan kontrak setiap minggu guna mencegah klik salah unit." },
      { id: "e", text: "Menyampaikan daftar lima pegawai pindah tugas ke kepegawaian, lalu meminta pencatatan pada arsip rotasi pegawai bulan ini." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 2, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Menutup celah pemisahan tugas dan integritas otorisasi pengadaan barang/jasa dengan langsung mengajukan pencabutan hak akses mutasi serta membenahi sinkronisasi otomatis mutasi kepegawaian-TI. Poin 4 (E): Tertib melapor secara administratif ke kepegawaian, namun melewatkan jalur cepat langsung ke administrator sistem guna memutus segera hak persetujuan aktif tersebut. Poin 3 (D): Pemantauan mingguan bersifat reaktif setelah kesalahan klik terjadi. Poin 2 (C): Menunda hingga Desember membuka celah panjang. Poin 1 (A): Menggantungkan kontrol keuangan negara pada janji lisan.",
  },
  {
    id: "cpns26_tkp_tik_08",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Tata Kelola Akun & Jejak Audit)",
    question:
      "Pada ruang loket pelayanan yang beroperasi dua giliran kerja, petugas giliran pagi terbiasa membiarkan akun portal layanan tetap terbuka di komputer meja agar petugas giliran siang bisa langsung memproses berkas warga tanpa perlu masuk ulang. Kebiasaan itu dianggap mempercepat pergantian layanan. Sikap paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Mengikuti kebiasaan membiarkan sesi portal terbuka saat antrean padat sampai keluar akun bersama ketika loket tutup sore." },
      { id: "b", text: "Selalu menutup sesi akun pribadi Anda saat pergantian giliran kerja, lalu menyarankan rekan memakai akun sendiri." },
      { id: "c", text: "Membiasakan keluar akun setiap selesai giliran tugas demi jejak audit jelas seraya menyepakati serah terima di rapat." },
      { id: "d", text: "Mengusulkan penambahan satu komputer cadangan khusus giliran siang kepada kepala supaya sesi tetap aktif saat loket buka." },
      { id: "e", text: "Mencatat jam pergantian petugas pada buku log meja loket tiap hari sebagai bukti rekam siapa petugas yang melayani." },
    ],
    correct: "c",
    scores: { a: 1, b: 4, c: 5, d: 2, e: 3 },
    discussion:
      "Poin 5 (C): Menjaga integritas jejak audit setiap transaksi atas nama petugas sesungguhnya sekaligus membangun budaya keamanan akses bersama di loket. Poin 4 (B): Disiplin menjaga keamanan sesi akun sendiri, tetapi belum mendorong kesepakatan prosedur serah terima akun yang konsisten di seluruh tim. Poin 3 (E): Catatan buku log manual tidak menggantikan keabsahan log identitas pengguna di dalam sistem elektronik saat terjadi audit insiden. Poin 2 (D): Membiarkan sesi akun aktif tanpa pengawasan berisiko penyalahgunaan akses dan tidak efisien secara pengadaan perangkat. Poin 1 (A): Memproses berkas memakai akun petugas giliran lain mengaburkan akuntabilitas apabila terjadi kekeliruan data atau penyimpangan layanan.",
  },
  {
    id: "cpns26_tkp_tik_09",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Interoperabilitas & Satu Data)",
    question:
      "Instansi Anda mulai menerapkan Tanda Tangan Elektronik tersertifikasi BSrE guna mempercepat pengesahan surat keputusan layanan. Seorang pejabat senior mengusulkan tetap menempel gambar pindaian tanda tangan basah pada berkas PDF dengan pertimbangan lebih ringkas saat jadwal sedang padat. Sikap paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menerapkan TTE tersertifikasi pada seluruh naskah bagian tugas Anda sambil menunggu arahan penyesuaian dari kepala unit." },
      { id: "b", text: "Menyampaikan kekuatan hukum TTE BSrE dibanding gambar pindaian secara ramah sebelum mendampingi aktivasi sertifikat beliau." },
      { id: "c", text: "Mengirimkan salinan pedoman ketentuan kekuatan hukum TTE lewat surel kantor supaya pejabat menelaah dasar aturannya utuh." },
      { id: "d", text: "Mengikuti usulan pemakaian gambar pindaian tanda tangan basah pada berkas mendesak supaya penerbitan surat tidak tertunda." },
      { id: "e", text: "Menyampaikan keberatan atas usulan pemakaian gambar pindaian di tengah rapat agar penerapan aturan elektronik berjalan tegas." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 4, d: 1, e: 2 },
    discussion:
      "Poin 5 (B): Mengedukasi kepastian hukum dan keamanan anti-pemalsuan TTE BSrE secara persuasif sambil mendampingi aktivasi agar hambatan teknis tuntas. Poin 4 (C): Formal dan akurat menyampaikan rujukan aturan, tetapi belum membantu mengatasi kendala teknis aktivasi yang dialami pejabat senior. Poin 3 (A): Patuh secara individu, namun membiarkan standar ganda keabsahan dokumen elektronik di dalam satu unit pelayanan. Poin 2 (E): Penolakan langsung di hadapan forum rapat tanpa tawaran pendampingan praktis berpotensi menimbulkan resistensi terhadap sistem baru. Poin 1 (D): Gambar pindaian tanda tangan basah mudah disalin atau dipalsukan serta tidak memiliki verifikasi keutuhan dokumen secara elektronik.",
  },
  {
    id: "cpns26_tkp_tik_10",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pengelolaan Komplain Publik di Kanal Digital",
    question:
      "Di kanal pengaduan resmi SP4N-LAPOR!, masuk keluhan warga mengenai keterlambatan penerbitan surat rekomendasi di bidang Anda lengkap dengan nomor tiket dan bukti berkas. Sebagai petugas pengelola pengaduan, tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menuliskan penjelasan rinci bahwa antrean berkas minggu ini sedang melonjak tinggi sehingga warga dimohon menunggu giliran." },
      { id: "b", text: "Mengecek letak berkas di meja verifikasi, mencatat tiket sesuai SOP resmi, lalu menutup status laporan agar skor respons tinggi." },
      { id: "c", text: "Memeriksa posisi berkas ke bidang teknis untuk memberi info progres berbasis SLA kepada warga hingga surat rekomendasi terbit." },
      { id: "d", text: "Membalas tiket pengaduan dengan tanda terima penerimaan sistem guna memastikan berkas telah diteruskan ke pejabat bidang terkait." },
      { id: "e", text: "Mengumpulkan keluhan keterlambatan sejenis agar dibahas terpadu bersama pimpinan pada jadwal evaluasi mingguan bidang." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menjalankan manajemen pengaduan publik digital yang akuntabel melalui verifikasi faktual ke unit teknis, info SLA jelas, dan pemantauan hingga terbit. Poin 4 (D): Cepat merespons penerimaan tiket secara prosedural, namun belum menelusuri posisi riil berkas maupun kepastian waktu terbit bagi warga. Poin 3 (E): Menunggu rapat mingguan berisiko melewati batas waktu respons (SLA) pengaduan dan memperlama ketidakpastian pemohon. Poin 2 (A): Penjelasan defensif soal lonjakan antrean tanpa mengecek posisi berkas tidak menyelesaikan kendala warga. Poin 1 (B): Menutup status tiket pengaduan sebelum layanan benar-benar tuntas merupakan manipulasi kinerja pengaduan.",
  },
  {
    id: "cpns26_tkp_tik_11",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Keamanan Siber & Proteksi Akses)",
    question:
      "Saat merapikan ruang pertemuan bersama seusai kunjungan mitra tamu luar kantor sore ini, Anda melihat sebuah alat pemancar kecil tak berlabel menempel tersambung di kabel antara port dinding jaringan lokal kantor dan sakelar meja komputer layanan tanpa tercatat dalam daftar aset perangkat teknologi informasi gedung. Langkah paling tepat Anda ambil adalah ...",
    options: [
      { id: "a", text: "Memutus sambungan alat asing itu dengan teliti untuk diserahkan ke tim keamanan TI dalam pemeriksaan forensik jaringan." },
      { id: "b", text: "Mencabut langsung alat itu lalu menyimpannya di laci meja staf umum sambil menanyakan ke panitia tamu siapa pemilik perangkat." },
      { id: "c", text: "Memotret posisi pemasangan perangkat asing itu lebih dulu sebelum meninggalkannya terpasang agar tim TI melihat besok." },
      { id: "d", text: "Mengajak petugas keamanan ruangan memutus aliran listrik ruang rapat sementara sebelum jadwal pemakaian gedung besok pagi." },
      { id: "e", text: "Memasang stiker penanda barang tertinggal pada meja ruangan supaya peserta tamu pertemuan siang tadi bisa mengambilnya kembali." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 2, d: 4, e: 1 },
    discussion:
      "Poin 5 (A): Mengamankan jaringan kantor dari indikasi perangkat penyadapan fisik (hardware tap/rogue AP) dengan langsung mengisolasinya secara aman tanpa menghilangkan jejak perangkat dan melibatkan tim keamanan siber segera. Poin 4 (D): Berhati-hati memutus daya ruangan, tetapi menunda hingga besok pagi membuka celah pengambilan kembali alat oleh pelaku di malam hari. Poin 3 (B): Mengira perangkat tertinggal tamu mengabaikan risiko penyadapan LAN. Poin 2 (C): Membiarkan alat aktif menyadap data semalam. Poin 1 (E): Menyerahkan kembali potensi alat sadap.",
  },
  {
    id: "cpns26_tkp_tik_12",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Keamanan Siber & Proteksi Akses)",
    question:
      "Selama mengikuti kegiatan evaluasi anggaran di luar kota, tiga pegawai subbagian Anda terbiasa membuka portal dokumen rahasia instansi memakai jaringan Wi-Fi gratis terbuka di kedai kopi umum tanpa mengaktifkan terowongan jaringan privat aman (VPN) resmi kantor dengan alasan koneksi langsung terasa lebih cepat. Tindakan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menyarankan ketiga pegawai cukup memposisikan layar laptop agar tidak diintip pengunjung sebelah selama bertugas di luar." },
      { id: "b", text: "Mengajak ketiganya beralih memakai jaringan seluler pribadi sambil tetap menunggu jadwal pembinaan penggunaan VPN oleh TI." },
      { id: "c", text: "Meminta ketiganya mengaktifkan jalur VPN kantor seketika dan menyegarkan panduan koneksi jaringan aman saat tugas luar kota." },
      { id: "d", text: "Mengumpulkan berkas dokumen penting agar dikerjakan khusus di kantor pusat sepulangnya dari perjalanan dinas luar kota nanti." },
      { id: "e", text: "Mengirimkan tautan artikel berita bahaya peretasan Wi-Fi publik ke grup percakapan subbagian seusai jam rapat evaluasi malam." },
    ],
    correct: "c",
    scores: { a: 1, b: 3, c: 5, d: 2, e: 4 },
    discussion:
      "Poin 5 (C): Langsung memutus risiko penyadapan trafik data rahasia negara di jaringan terbuka dengan mewajibkan koneksi VPN instansi saat itu juga dan memperkuat pembiasaan literasi keamanan siber bagi tim perjalanan dinas. Poin 4 (E): Informatif berbagi artikel edukasi di malam hari, namun membiarkan koneksi dokumen rahasia terbuka berlangsung sepanjang jam kerja di kedai kopi tanpa penindakan segera. Poin 3 (B): Beralih ke hotspot pribadi tanpa panduan VPN standar instansi kurang membangun tata kelola baku. Poin 2 (D): Menghentikan produktivitas dinas luar. Poin 1 (A): Hanya menjaga sudut pandang fisik.",
  },
  {
    id: "cpns26_tkp_tik_13",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Tata Kelola Akun & Jejak Audit)",
    question:
      "Audit internal menemukan bahwa akun administrator penuh sistem perizinan berusaha daerah milik seorang tenaga kontrak programmer yang sudah berakhir masa kerjanya sejak empat bulan lalu masih berstatus aktif dan pernah terdeteksi masuk pada jam malam minggu lalu karena belum adanya alur penutupan akun saat masa kerja berakhir. Langkah paling tepat Anda ambil adalah ...",
    options: [
      { id: "a", text: "Mengganti nama profil akun administrator itu ke nama kepala seksi layanan agar penanggung jawab sistem di layar tercatat jelas." },
      { id: "b", text: "Menghubungi mantan tenaga kontrak tersebut secara pribadi untuk menanyakan apakah beliau masih mengakses server guna membantu." },
      { id: "c", text: "Menonaktifkan permanen akun lama itu seketika bersama tim TI untuk mengaudit riwayat perubahan data dan aturan mutasi harian." },
      { id: "d", text: "Membekukan akses masuk akun lama sementara satu bulan, sambil menugasi staf loket memeriksa ulang perubahan berkas terakhir." },
      { id: "e", text: "Memastikan kelanjutan fungsi cetak izin berusaha di loket tetap berjalan sebelum mengambil tindakan pada akun sistem lama." },
    ],
    correct: "c",
    scores: { a: 2, b: 3, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Mematuhi standar keamanan siber siklus akun (offboarding/IAM) dengan langsung menonaktifkan permanen akun yatim berhak istimewa, menjalankan investigasi jejak audit atas aktivitas mencurigakan malam hari, dan membakukan prosedur pencabutan akses setiap mutasi/berakhir kontrak. Poin 4 (D): Proaktif membekukan sementara, namun belum melakukan pencabutan permanen beserta audit log TI secara terstandar dan perbaikan SOP offboarding. Poin 3 (B): Mengonfirmasi informal memberi kesempatan menghapus jejak. Poin 2 (A): Menimpa akun merusak kejelasan jejak audit. Poin 1 (E): Membiarkan akses tidak sah aktif.",
  },
  {
    id: "cpns26_tkp_tik_14",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Pendampingan Literasi Digital Tim)",
    question:
      "Usai antarmuka dasbor pelaporan layanan diperbarui ke versi terbaru, dua rekan senior di seksi Anda merasa kesulitan menemukan menu unggah data dan meminta Anda selalu menginputkan laporan mingguan mereka agar angka kinerja seksi tidak terlambat terkirim. Langkah paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Membantu menginputkan laporan mingguan mereka pada pekan awal dahulu, lalu menyiapkan catatan ringkas menu saat senggang." },
      { id: "b", text: "Menjelaskan bahwa tiap pegawai wajib mengunggah laporan dengan akun sendiri serta mengarahkan keduanya ke pusat bantuan." },
      { id: "c", text: "Mengirimkan tautan video sosialisasi aplikasi terbaru dari pusat supaya keduanya menonton sebelum batas waktu unggah." },
      { id: "d", text: "Menyetujui membantu penginputan seluruh laporan mingguan mereka rutin agar keduanya cukup mencatat angka di kertas saja." },
      { id: "e", text: "Menawarkan latihan singkat memakai panduan bergambar bagi rekan senior serta mendampingi proses unggah hingga mandiri." },
    ],
    correct: "e",
    scores: { a: 4, b: 2, c: 3, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Mendorong kemandirian digital tim secara empatik dan berkelanjutan lewat panduan visual serta pendampingan praktik langsung. Poin 4 (A): Menjaga ketepatan waktu laporan pekan pertama, namun menunda latihan nyata berisiko memperpanjang ketergantungan pada satu orang. Poin 3 (C): Memberi bahan belajar resmi, tetapi video panjang kurang praktis menjawab kebingungan spesifik rekan senior menjelang tenggat. Poin 2 (B): Benar secara prinsip kepemilikan akun, namun terlalu kaku tanpa solidaritas pendampingan sesama rekan satu seksi. Poin 1 (D): Mengambil alih pekerjaan digital rekan secara permanen menghambat literasi teknologi tim dan berisiko mengganggu akuntabilitas akun.",
  },
  {
    id: "cpns26_tkp_tik_15",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Kontinuitas Layanan & Perbaikan Aplikasi)",
    question:
      "Setiap tanggal dua puluh lima pukul delapan hingga tengah malam, portal pengunggahan laporan bulanan aparatur se-provinsi selalu melambat parah bahkan gagal menyimpan berkas akibat ribuan pegawai mengakses bersamaan tepat menjelang batas tutup unggah sistem, memicu puluhan aduan gagal lapor ke meja layanan TI tiap bulan. Solusi paling efektif Anda ajukan adalah ...",
    options: [
      { id: "a", text: "Mengatur jadwal unggah bertahap tiap unit kerja melalui mekanisme antrean peladen supaya beban trafik sistem selalu merata." },
      { id: "b", text: "Mengingatkan seluruh pegawai tiap awal bulan melalui edaran resmi agar mengunggah laporan kerja pada minggu kedua bulanan." },
      { id: "c", text: "Meminta bagian kepegawaian memperpanjang batas tutup portal sampai tanggal dua puluh delapan tiap bulan tanpa ubah sistem." },
      { id: "d", text: "Menyiagakan tiga petugas lembur malam tanggal dua puluh lima guna membalas pengaduan pegawai gagal simpan di media sosial." },
      { id: "e", text: "Membatasi ukuran maksimum lampiran foto laporan menjadi seratus kilobita saja tanpa membenahi arsitektur penampungan peladen." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menyelesaikan masalah kemacetan periodik sistem lewat kombinasi rekayasa teknis (antrean peladen/load smoothing) dan manajemen jadwal unggah bertahap antarunit sehingga kontinuitas serta keandalan layanan terjaga sepanjang bulan. Poin 4 (B): Komunikatif mendorong kesadaran unggah lebih awal lewat edaran, namun tanpa pengaturan antrean teknis dan penjadwalan terikat tetap rentan penumpukan di hari akhir. Poin 3 (C): Menggeser tanggal tutup hanya memindahkan kemacetan ke tanggal 28. Poin 2 (D): Respons reaktif lembur tiap bulan. Poin 1 (E): Pembatasan ketat ukuran merusak mutu lampiran.",
  },
  {
    id: "cpns26_tkp_tik_16",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Etika AI Generatif & Otomasi)",
    question:
      "Dua jam menjelang tenggat penyerahan laporan evaluasi aduan layanan publik triwulanan ke pimpinan dinas, seorang staf muda menyerahkan ringkasan eksekutif yang ternyata dihasilkan langsung dari alat kecerdasan buatan generatif berisi kutipan angka survei dan nama kecamatan fiktif yang tidak tercantum dalam rekap data mentah instansi. Tindakan paling tepat Anda lakukan adalah ...",
    options: [
      { id: "a", text: "Menyunting bagian angka kecamatan fiktif dengan menghapus paragraf bermasalah lalu menyerahkan sisanya ke pimpinan dinas." },
      { id: "b", text: "Meminta staf muda itu menerangkan perintah teks AI apa yang dipakai agar alat langsung memperbaiki isi naskahnya." },
      { id: "c", text: "Melaporkan staf muda ke kepala bagian kepegawaian siang ini karena dinilai memalsukan isi dokumen laporan kinerja dinas daerah." },
      { id: "d", text: "Mengajak staf muda memvalidasi ulang data mentah asli bersama tim guna menyusun laporan lengkap berpenanda pakai alat AI." },
      { id: "e", text: "Menahan penggunaan ringkasan buatan alat tersebut sekaligus menyusun ulang laporan lengkap sendirian memakai tabel data kantor." },
    ],
    correct: "d",
    scores: { a: 3, b: 2, c: 1, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menegakkan integritas akurasi informasi publik dan etika pemanfaatan AI (human-in-the-loop dan verifikasi sumber primer) sambil membina kompetensi kerja staf muda tanpa melempar tanggung jawab maupun membunuh adopsi teknologi yang benar. Poin 4 (E): Sigap menyelamatkan keakuratan naskah pimpinan secara mandiri, namun menutup peluang membimbing staf muda cara memvalidasi luaran AI secara akuntabel. Poin 3 (A): Menghapus paragraf saja masih menyisakan bagian lain buatan AI belum teruji. Poin 2 (B): Mempercayakan koreksi fakta kembali ke halusinasi AI. Poin 1 (C): Pendekatan hukuman prematur.",
  },
  {
    id: "cpns26_tkp_tik_17",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Kontinuitas Layanan & Perbaikan Aplikasi)",
    question:
      "Pembaruan sistem antrean rumah sakit daerah semalam tanpa uji coba penuh mengakibatkan fitur cetak tiket kode QR bukti pendaftaran daring gagal muncul pada layar ponsel ratusan pasien rawat jalan pagi ini. Suasana ruang tunggu mulai ricuh karena petugas gerbang poli hanya menerima tiket kode QR digital tersebut. Langkah paling tepat Anda lakukan adalah ...",
    options: [
      { id: "a", text: "Menunggu tim pengembang aplikasi menyelesaikan perbaikan skrip kode QR sekitar dua jam lagi sebelum membuka pintu gerbang poli." },
      { id: "b", text: "Menginstruksikan pasien rawat jalan mencetak nomor kertas di pintu lobi, lalu mengulang alur pendaftaran awal di meja poli." },
      { id: "c", text: "Mengalihkan verifikasi pasien ke nomor induk di meja poli rumah sakit bersama tim TI untuk memulihkan antrean ke versi awal." },
      { id: "d", text: "Meminta pasien menunjukkan tangkapan layar SMS konfirmasi pendaftaran kemarin malam sebagai pengganti kode QR di gerbang." },
      { id: "e", text: "Mengunggah pengumuman permohonan maaf gangguan pembaruan aplikasi di layar papan info supaya seluruh pengantre tenang duduk." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Mengamankan keselamatan serta kelancaran pasien lewat fallback verifikasi NIK/data daftar sah di tempat sekaligus memulihkan akar gangguan sistem (rollback ke versi stabil) bersama tim TI. Poin 4 (D): Cepat memakai tangkapan layar SMS sebagai jalan tengah, namun pasien yang tidak menyimpan SMS konfirmasi tetap tertahan bila rollback dan verifikasi NIK tidak diaktifkan. Poin 3 (E): Pengumuman pasif di tengah antrean pasien sakit. Poin 2 (B): Memaksa ratusan pasien mengulang pendaftaran dari nol. Poin 1 (A): Menghentikan layanan poli dua jam.",
  },
  {
    id: "cpns26_tkp_tik_18",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Interoperabilitas & Satu Data)",
    question:
      "Dinas perindustrian masih mengolah pendaftaran pelaku usaha kecil lewat file lembar hitung terpisah bulanan, sedangkan dinas perdagangan memakai aplikasi perizinan ekspor daring berstruktur kategori lain sehingga banyak perajin binaan gagal terverifikasi otomatis ketika mengajukan akses pembiayaan modal bersama pemerintah daerah. Langkah paling tepat Anda lakukan adalah ...",
    options: [
      { id: "a", text: "Meminta staf perindustrian mengirimkan salinan file lembar hitung bulanan ke surel dinas perdagangan pada awal tiap bulan." },
      { id: "b", text: "Mengajak tim teknis lintas dinas menyepakati standar kamus data baku dalam menghubungkan jalur pertukaran data tiap aplikasi." },
      { id: "c", text: "Mengusulkan agar pelaku usaha kecil mendaftarkan ulang seluruh profil usahanya langsung pada portal baru dinas perdagangan." },
      { id: "d", text: "Membentuk tim penyusun laporan rekapitulasi gabungan bulanan memakai format tabel cetak untuk dirujuk bagian pembiayaan." },
      { id: "e", text: "Menyiapkan skrip pembersih tabel sementara supaya berkas lembar hitung dapat diunggah rutin tiap minggu oleh staf dinas." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 1, d: 2, e: 4 },
    discussion:
      "Poin 5 (B): Menyelesaikan akar fragmentasi sistem lewat standar kamus data bersama dan integrasi antarsistem terotomatisasi (interoperabilitas) sehingga pelaku usaha tidak mengulang input maupun menjadi korban galat salin. Poin 4 (E): Pragmatis mempercepat unggahan mingguan lewat skrip, namun tetap bergantung pada kiriman manual file statis tanpa integrasi langsung dua aplikasi. Poin 3 (A): Kirim file bulanan lambat bagi pengajuan harian. Poin 2 (D): Rekap cetak mengulang kerja manual. Poin 1 (C): Membebani pelaku usaha input ganda.",
  },
  {
    id: "cpns26_tkp_tik_19",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Privasi Data & Kepatuhan Etis)",
    question:
      "Seorang peneliti perguruan tinggi mengajukan permohonan data mentah kunjungan pasien puskesmas lengkap dengan nama, NIK, dan riwayat diagnosis selama dua tahun guna publikasi jurnal kebijakan kesehatan daerah. Riset tersebut berpotensi memberi masukan perbaikan layanan puskesmas. Sikap paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menyampaikan keberatan menyerahkan catatan kunjungan berisi nama dan NIK pasien kepada peneliti demi menjaga privasi warga." },
      { id: "b", text: "Menyediakan salinan data kunjungan pasien utuh dengan syarat peneliti menandatangani surat janji menjaga kerahasiaan isi." },
      { id: "c", text: "Menyerahkan data diagnosis lengkap dengan inisial nama beserta tanggal lahir pasien agar peneliti bisa melacak kunjungan." },
      { id: "d", text: "Meminta peneliti melengkapi surat pengantar tertulis dari kampus dahulu sebelum menelaah kolom identitas yang boleh dibuka." },
      { id: "e", text: "Menawarkan format agregat anonim kepada peneliti atas izin kepala dinas agar batasan medis spesifik UU PDP tetap terjaga." },
    ],
    correct: "e",
    scores: { a: 4, b: 1, c: 2, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Menegakkan perlindungan data kesehatan bersifat spesifik dalam UU PDP sambil tetap mendukung riset publik lewat data teranonimisasi sah. Poin 4 (A): Tegas melindungi rahasia medis pasien, tetapi belum menawarkan format data agregat anonim agar manfaat riset kebijakan tetap tercapai. Poin 3 (D): Surat pengantar kampus tidak otomatis memberi hak membuka NIK dan identitas medis spesifik pasien tanpa dasar hukum dan persetujuan. Poin 2 (C): Kombinasi inisial, tanggal lahir, dan riwayat diagnosis di wilayah kecil tetap mudah diidentifikasi ulang sehingga melanggar privasi pasien. Poin 1 (B): Menyerahkan data medis utuh berisi NIK walau dengan janji kerahasiaan melanggar asas minimisasi dan perlindungan data spesifik UU PDP.",
  },
  {
    id: "cpns26_tkp_tik_20",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Pendampingan Literasi Digital Tim)",
    question:
      "Sejak instansi mewajibkan login aplikasi kepegawaian dan persetujuan cuti memakai otentikasi dua langkah berbasis kode acak telepon pintar, tiga pegawai senior di unit tata usaha hampir setiap pagi meminta bantuan Anda mengetikkan kode OTP pada ponsel mereka karena takut akun terblokir apabila salah menekan tombol layar sentuh. Sikap paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Mengusulkan ke bagian TI agar ketiga pegawai senior mendapat pengecualian masuk aplikasi cukup memakai kata sandi tetap." },
      { id: "b", text: "Membuatkan catatan tertulis berisi kata sandi serta kode pemulihan darurat yang ditempelkan di balik laci meja kerja mereka." },
      { id: "c", text: "Membagikan panduan teknis keamanan aplikasi resmi dari vendor sistem di grup kantor supaya dipelajari mandiri oleh pegawai." },
      { id: "d", text: "Mendampingi praktik langsung bertahap, lalu membuat panduan langkah sederhana hingga para pegawai senior terbiasa mandiri." },
      { id: "e", text: "Membantu mengetikkan proses masuk aplikasi setiap pagi di sela jam kerja supaya berkas cuti unit tidak mengalami hambatan." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Membangun kemandirian digital pegawai senior secara sabar dan menghormati martabat lewat praktik langsung terpandu serta ringkasan langkah sederhana agar keamanan akun dua faktor berjalan tanpa ketergantungan terus-menerus. Poin 4 (E): Sigap membantu kelancaran harian, namun mengambil alih terus-menerus melanggengkan ketergantungan sekaligus menyentuh akses otentikasi pribadi orang lain. Poin 3 (C): Manual vendor terlalu teknis untuk pemula. Poin 2 (A): Melemahkan keamanan akun instansi. Poin 1 (B): Menempel kredensial di laci melanggar keamanan siber.",
  },
  {
    id: "cpns26_tkp_tik_21",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Inklusi Digital & Aksesibilitas Warga)",
    question:
      "Warga di sejumlah desa kepulauan melaporkan portal pendaftaran bantuan daring instansi terlalu berat dibuka pada jaringan seluler lambat karena memuat gambar beresolusi besar, sehingga pengunggahan berkas sering terputus sebelum selesai. Mayoritas warga di wilayah itu hanya memiliki akses sinyal terbatas. Usulan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menyusun surat edaran jadwal pengiriman berkas fisik melalui pos khusus warga kepulauan tanpa mengubah tampilan portal itu." },
      { id: "b", text: "Menjelaskan bahwa tampilan portal mengikuti standar desain instansi sehingga warga perlu mencari lokasi sinyal kuat dahulu." },
      { id: "c", text: "Meminta pengembang membuat versi portal ringan hemat kuota sebelum menyiapkan titik bantu pendaftaran di kantor kecamatan." },
      { id: "d", text: "Menyampaikan laporan kendala beratnya halaman portal di kepulauan kepada pengembang supaya ukuran gambar diperkecil." },
      { id: "e", text: "Menyarankan warga desa kepulauan mengakses portal layanan pada malam hari saat beban trafik jaringan cenderung lebih sepi." },
    ],
    correct: "c",
    scores: { a: 2, b: 1, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Mengatasi kesenjangan infrastruktur digital secara menyeluruh lewat optimasi portal hemat data dan dukungan titik layanan resmi kecamatan. Poin 4 (D): Usulan optimasi ukuran gambar tepat sasaran, tetapi belum menyiapkan layanan bantuan transisi di kecamatan selama pembaruan dikerjakan. Poin 3 (E): Menyuruh warga mendaftar tengah malam membebani masyarakat dan tidak menyelesaikan rancangan portal yang tidak ramah jaringan lambat. Poin 2 (A): Pengiriman berkas fisik lewat pos memperlambat verifikasi serta melewatkan peluang membangun layanan digital yang inklusif bagi wilayah 3T. Poin 1 (B): Mempertahankan desain berat tanpa empati kondisi sinyal kepulauan menghambat pemerataan akses layanan publik digital.",
  },
  {
    id: "cpns26_tkp_tik_22",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Pendampingan Literasi Digital Tim)",
    question:
      "Unit kerja Anda beralih memakai folder dokumen kolaboratif awan untuk menyusun naskah evaluasi program kerja tim lintas seksi, tetapi empat staf senior terus mengunduh naskah ke komputer lokal dan mengirim ulang lampiran berkas berbeda via surel berbalas setiap malam sehingga suntingan anggota tim lain berulang kali tertimpa hilang. Langkah paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Mengunci izin sunting folder awan pada satu operator sekretariat sambil meminta anggota menyetor draf laporan via surel." },
      { id: "b", text: "Menegur rekan yang mengirim lampiran surel di forum grup kantor supaya mereka segera mematuhi aturan kerja kolaboratif awan." },
      { id: "c", text: "Menggabungkan manual semua kiriman lampiran surel setiap pagi untuk menjaga tenggat penyusunan naskah laporan kerja unit." },
      { id: "d", text: "Membiarkan pegawai senior memakai lampiran surel pada triwulan ini lalu menyalin bagian mereka saat naskah difinalisasi." },
      { id: "e", text: "Memandu langsung sesi praktik singkat penyuntingan satu dokumen awan tim dalam pembiasaan fitur pemulihan riwayat versi." },
    ],
    correct: "e",
    scores: { a: 2, b: 3, c: 4, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Membangun budaya kerja digital kolaboratif tim tanpa menyalahkan senior melalui bimbingan praktis cara penyuntingan langsung di awan serta pengenalan fitur riwayat versi sehingga risiko hilangnya revisi tuntas permanen. Poin 4 (C): Berdedikasi menggabungkan manual kiriman setiap pagi, tetapi menyita energi tinggi sekaligus tidak mengajarkan cara kerja kolaboratif ke tim senior. Poin 3 (B): Teguran di grup memicu rasa segan atau defensif. Poin 2 (A): Menutup fitur kolaboratif awan menjadi satu operator. Poin 1 (D): Membiarkan pekerjaan ganda berlanjut.",
  },
  {
    id: "cpns26_tkp_tik_23",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Interoperabilitas & Satu Data)",
    question:
      "Bidang farmasi dan bidang perencanaan anggaran dinas kesehatan mengoperasikan dua aplikasi stok obat daerah terpisah dengan penamaan satuan kemasan berbeda antara kotak boks dan butir tablet sehingga grafik ketersediaan obat puskesmas pada dasbor pimpinan daerah berulang kali menampilkan selisih kritis yang memicu keterlambatan pengiriman darurat. Langkah Anda adalah ...",
    options: [
      { id: "a", text: "Meminta staf farmasi menghitung manual konversi angka stok, lalu menyerahkan rekap kertas sebelum rapat pimpinan dimulai." },
      { id: "b", text: "Menampilkan dua angka versi tiap aplikasi berdampingan di layar dasbor pimpinan supaya pengambil keputusan memilih sendiri." },
      { id: "c", text: "Mengusulkan agar seluruh puskesmas cukup mengisi aplikasi milik bidang perencanaan saja dan menutup sistem bidang farmasi." },
      { id: "d", text: "Menyamakan definisi kamus satuan obat antarbidang, lalu membangun aturan konversi otomatis yang terpasang langsung di dasbor." },
      { id: "e", text: "Menambahkan kolom catatan kaki penjelasan satuan kemasan boks versus tablet pada halaman laporan tercetak bulanan pimpinan." },
    ],
    correct: "d",
    scores: { a: 2, b: 3, c: 1, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menuntaskan persoalan akurasi pengambilan keputusan krisis logistik medis lewat penyatuan standar kamus data lintas aplikasi dan aturan konversi otomatis yang terintegrasi berkelanjutan. Poin 4 (E): Komunikatif menjelaskan perbedaan satuan di laporan cetak bulanan, namun membiarkan dasbor waktu nyata pimpinan tetap menayangkan selisih menyesatkan bagi distribusi darurat. Poin 3 (B): Membebani pimpinan memilih dua angka konflik. Poin 2 (A): Konversi manual rentan salah hitung. Poin 1 (C): Mematikan sistem pencatatan rinci farmasi.",
  },
  {
    id: "cpns26_tkp_tik_24",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Privasi Data & Kepatuhan Etis)",
    question:
      "Menjelang batas akhir verifikasi pencairan beasiswa daerah, seorang rekan tim meminta Anda mengirim berkas lembar kerja berisi NIK, nomor rekening, dan alamat 1.500 mahasiswa melalui grup pesan instan pribadi agar beberapa staf dapat membantu mengecek dari rumah malam ini. Sikap paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menyampaikan keberatan mengirim berkas mahasiswa ke grup obrolan pribadi secara tegas agar catatan nomor rekening aman." },
      { id: "b", text: "Mengunggah berkas penerima beasiswa ke tautan penyimpanan awan berbatas waktu semalam supaya staf mudah membuka di rumah." },
      { id: "c", text: "Meminta rekan tidak memakai grup obrolan pribadi sesuai UU PDP agar pengecekan memakai portal dinas atau berkas anonim." },
      { id: "d", text: "Mengirimkan berkas lembar kerja lewat pesan pribadi langsung kepada rekan tersebut disertai pesan agar file dihapus segera." },
      { id: "e", text: "Mengirimkan daftar kode pendaftaran mahasiswa saja lewat surel kantor sambil menunggu jam kerja esok untuk pemeriksaan." },
    ],
    correct: "c",
    scores: { a: 4, b: 1, c: 5, d: 2, e: 3 },
    discussion:
      "Poin 5 (C): Mematuhi asas keamanan dan minimisasi UU PDP sekaligus menghadirkan jalur verifikasi sah melalui portal resmi atau data teranonimisasi. Poin 4 (A): Tegas menjaga keamanan data sensitif mahasiswa, tetapi kurang solutif menyediakan alternatif alur verifikasi resmi agar tenggat tetap aman. Poin 3 (E): Aman menjaga data pribadi, namun menunda penyelesaian tanpa menawarkan mekanisme akses berbasis peran yang tersedia pada sistem resmi. Poin 2 (D): Mengirim berkas ribuan NIK dan rekening lewat pesan pribadi tanpa kendali akses instansi tetap rentan kebocoran di perangkat personal. Poin 1 (B): Tautan awan eksternal berbatas waktu tetap berisiko tinggi mengekspos data pribadi dan rekening penerima beasiswa ke pihak luar.",
  },
  {
    id: "cpns26_tkp_tik_25",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Tata Kelola Akun & Jejak Audit)",
    question:
      "Akibat kesalahan ketik satu digit pada modul pelaporan realisasi anggaran daring yang sudah berstatus terkunci, seorang rekan menyarankan Anda meminta operator sistem mengubah langsung angka di tabel basis data belakang agar tidak muncul catatan riwayat koreksi menjelang pemeriksaan. Sikap paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menyetujui usulan pengubahan langsung pada tabel basis data demi kesesuaian angka dengan menyimpan kuitansi di lemari." },
      { id: "b", text: "Menyampaikan keberatan meminta pengubahan langsung basis data belakang, lalu melaporkan adanya salah ketik ke atasan." },
      { id: "c", text: "Meminta operator mengecek peluang revisi angka sebelum tutup buku sembari menanyakan kepada admin soal riwayat ubah." },
      { id: "d", text: "Mencatat selisih satu digit angka tersebut pada berkas lampiran penjelasan cetak dan membiarkan angka daring terkunci." },
      { id: "e", text: "Menempuh pengajuan perbaikan berkas memakai berita acara koreksi angka seraya menjaga jejak audit sistem tetap utuh." },
    ],
    correct: "e",
    scores: { a: 1, b: 4, c: 2, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Menjunjung transparansi dan integritas jejak audit sistem keuangan melalui mekanisme perbaikan resmi yang akuntabel beserta berita acara. Poin 4 (B): Tegas menolak manipulasi basis data belakang, tetapi belum langsung mengajukan mekanisme berita acara koreksi agar data sistem akurat. Poin 3 (D): Menghindari manipulasi sistem, namun membiarkan ketidaksesuaian antara angka elektronik dan lampiran cetak memicu temuan rekonsiliasi. Poin 2 (C): Mempertanyakan perlunya jejak perubahan menunjukkan keraguan atas prinsip dasar akuntabilitas audit trail sistem keuangan negara. Poin 1 (A): Mengubah langsung tabel basis data tanpa log revisi melanggar integritas sistem elektronik dan dapat dinilai sebagai manipulasi audit.",
  },
  {
    id: "cpns26_tkp_tik_26",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Inklusi Digital & Aksesibilitas Warga)",
    question:
      "Portal pendaftaran program bantuan modal usaha perempuan desa baru dibuka secara daring, tetapi antarmuka menunya masih mencampur istilah berbahasa asing dan mewajibkan unggahan rekening dompet digital swasta berverifikasi berbayar yang belum dikenal warga kampung pegunungan, sehingga puluhan calon peserta mundur di tahap awal. Langkah tepat Anda adalah ...",
    options: [
      { id: "a", text: "Mengajak pelaku usaha desa yang mahir aplikasi belanja membantu tetangga mendaftar di pos layanan resmi balai kampung." },
      { id: "b", text: "Membagikan brosur glosarium terjemahan istilah teknis portal di kantor kepala desa agar peserta paham kosakatanya dulu." },
      { id: "c", text: "Menyederhanakan bahasa menu ke istilah sehari-hari bagi kemudahan warga lewat pilihan rekening desa pada pos bantu lokal." },
      { id: "d", text: "Mengusulkan pembukaan masa perpanjangan pendaftaran portal selama dua pekan agar warga pegunungan punya waktu mendaftar akun." },
      { id: "e", text: "Menyampaikan kepada warga bahwa standar aplikasi layanan memang dirancang selaras dengan ekosistem dompet digital nasional." },
    ],
    correct: "c",
    scores: { a: 3, b: 2, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Menghapus hambatan bahasa, teknologi, dan akses finansial masyarakat desa secara holistik lewat penyederhanaan UI ke bahasa warga yang akrab, fleksibilitas saluran penyaluran desa, dan fasilitasi titik bantu tanpa menurunkan inklusi digital. Poin 4 (D): Empatik memperpanjang batas waktu pendaftaran, namun tidak membenahi istilah bahasa asing maupun hambatan syarat dompet digital sehingga warga tetap tersandung. Poin 3 (A): Menyerahkan ke bantuan warga lain secara informal. Poin 2 (B): Membagikan glosarium kaku. Poin 1 (E): Menuntut warga menyesuaikan syarat tak inklusif.",
  },
  {
    id: "cpns26_tkp_tik_27",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Privasi Data & Kepatuhan Etis)",
    question:
      "Dalam pengembangan formulir pengaduan layanan puskesmas versi baru, konsultan pengembang mengusulkan fitur perekaman otomatis koordinat GPS presisi alamat rumah pelapor serta daftar kontak telepon di latar belakang ponsel tanpa kotak persetujuan eksplisit guna memetakan sebaran keluhan secara terperinci. Sikap paling tepat Anda ambil adalah ...",
    options: [
      { id: "a", text: "Menyetujui perekaman GPS presisi tersebut asal hasil datanya nanti hanya disimpan pada folder internal pimpinan puskesmas." },
      { id: "b", text: "Mengganti pengumpulan koordinat GPS tepat dengan pilihan nama kelurahan sukarela beserta penjelasan ringkas hak privasi warga." },
      { id: "c", text: "Menonaktifkan sementara seluruh kanal aduan berbasis ponsel, sambil menunggu terbitnya peraturan bupati mengenai privasi." },
      { id: "d", text: "Memasang pemberitahuan kecil di penutup formulir resmi bahwa aplikasi merekam data lokasi guna perbaikan mutu daerah." },
      { id: "e", text: "Menyerahkan penuh rancangan teknis pengumpulan data lokasi kepada konsultan pengembang karena mereka paling paham sistem." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 3, d: 4, e: 1 },
    discussion:
      "Poin 5 (B): Menerapkan prinsip minimalisasi data dan privasi berbasis desain (privacy by design + informed consent) sehingga tujuan pemetaan wilayah keluhan tetap tercapai tanpa mengintai lokasi pribadi serta kontak pelapor warga. Poin 4 (D): Berusaha jujur mencantumkan pemberitahuan di akhir formulir, namun penempatan di penutup setelah data telanjur terekam ditambah pengambilan daftar kontak tetap melanggar prinsip persetujuan awal dan proporsionalitas. Poin 3 (C): Mematikan kanal keluhan warga. Poin 2 (A): Penyimpanan internal tidak membenarkan pengumpulan berlebih. Poin 1 (E): Melepas kontrol etis ke vendor.",
  },
  {
    id: "cpns26_tkp_tik_28",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Etika AI Generatif & Otomasi)",
    question:
      "Dalam menyusun kampanye poster keselamatan berkendara bagi pelajar daerah, staf publikasi memakai foto wajah pegawai maupun siswa yang diubah memakai kecerdasan buatan menjadi tampilan korban kecelakaan disertai kutipan testimoni dramatis rekaan alat tanpa pernah mendapat izin pemilik wajah maupun verifikasi kejadian nyata. Tindakan tepat Anda adalah ...",
    options: [
      { id: "a", text: "Mencetak poster tersebut dengan menambahkan keterangan di pojok bawah bahwa gambar hanya merupakan ilustrasi visual belaka." },
      { id: "b", text: "Membiarkan poster beredar di media sosial dinas selama nama lengkap pemilik wajah aslinya disamarkan dengan inisial huruf saja." },
      { id: "c", text: "Mengganti kutipan testimoni rekaan alat dengan himbauan aturan lalu lintas umum tanpa mengubah gambar wajah hasil AI tersebut." },
      { id: "d", text: "Menghentikan rilis poster manipulatif itu seketika dalam menyiapkan ilustrasi netral berizin dan pesan edukasi teruji." },
      { id: "e", text: "Meminta staf publikasi meminta izin resmi pemilik wajah, lalu menunda rilis poster hingga surat persetujuan diterima dinas." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Mencegah disinformasi publik dan pelanggaran hak identitas warga (deepfake/manipulasi citra) dengan menghentikan konten manipulatif serta menggantinya ke materi edukatif beretika dan faktual berizin. Poin 4 (E): Peka terhadap hak izin pemilik wajah, namun tetap membiarkan penyebaran testimoni kecelakaan rekaan yang menipu persepsi fakta publik. Poin 3 (C): Memakai manipulasi wajah warga tanpa izin tetap melanggar etika identitas. Poin 2 (A): Disclaimer kecil tidak melegalkan manipulasi citra warga. Poin 1 (B): Disinformasi berbahaya atas nama instansi.",
  },
  {
    id: "cpns26_tkp_tik_29",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Kontinuitas Layanan & Perbaikan Aplikasi)",
    question:
      "Sebulan setelah aplikasi layanan daring dinas dirilis, nilai ulasan masyarakat di toko aplikasi menurun karena banyak warga berponsel sederhana mengeluhkan fitur unggah foto dokumen kerap gagal di tengah proses. Pimpinan meminta langkah perbaikan cepat menjelang evaluasi triwulan. Keputusan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Mengajak pegawai dinas memberi penjelasan di kolom ulasan publik sembari merencanakan pembaruan besar semester depan." },
      { id: "b", text: "Membalas komentar warga di toko aplikasi dengan permohonan maaf, lalu menyertakan panduan memotong ukuran foto secara manual." },
      { id: "c", text: "Menambahkan keterangan syarat spesifikasi ponsel minimal pada deskripsi aplikasi agar warga memakai perangkat lebih baru." },
      { id: "d", text: "Menganalisis catatan galat unggah foto agar kompresi gambar otomatis diterapkan dan memantau kestabilan rilis terbaru." },
      { id: "e", text: "Mengangkat rekap keluhan warga tersebut pada rapat bulanan bersama pimpinan, lalu meminta pengembang meninjau fitur." },
    ],
    correct: "d",
    scores: { a: 1, b: 3, c: 2, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Berpusat pada pengguna berbasis bukti log galat, menghadirkan solusi teknis kompresi otomatis yang ringan, dan memastikan efektivitas rilis. Poin 4 (E): Menyuarakan aspirasi warga ke forum evaluasi, tetapi belum membawa analisis log galat dan usulan perbaikan teknis yang siap dieksekusi. Poin 3 (B): Komunikatif di permukaan, namun membebankan langkah teknis pemotongan ukuran foto kepada masyarakat tanpa membenahi akar galat aplikasi. Poin 2 (C): Meninggikan syarat spesifikasi ponsel justru mempersempit akses layanan digital bagi warga berpenghasilan rendah. Poin 1 (A): Hanya menanggapi komentar publik dan menunda perbaikan teknis hingga semester depan tidak menuntaskan kegagalan unggah warga.",
  },
  {
    id: "cpns26_tkp_tik_30",
    type: "TKP TIK & Layanan Digital",
    category: "TIK - Pengelolaan Komentar & Disinformasi tentang Layanan di Media Sosial",
    question:
      "Akun media sosial resmi instansi Anda dibanjiri komentar warga yang bingung karena beredar poster palsu tentang syarat pendaftaran program bantuan yang berbeda dari aturan resmi. Sebagai pengelola kanal digital instansi, langkah terbaik adalah:",
    options: [
      { id: "a", text: "Menjawab komentar pertanyaan warga satu per satu dengan menyertakan tautan aturan program agar penanya memperoleh kejelasan." },
      { id: "b", text: "Membatasi sementara kolom komentar pada unggahan program bantuan agar informasi simpang siur tidak semakin meluas ke warga." },
      { id: "c", text: "Menerbitkan infografis klarifikasi poster palsu versus syarat sah yang disematkan di puncak kanal beserta tautan panduan resmi." },
      { id: "d", text: "Menunggu arahan rapat pimpinan humas sebelum menerbitkan tanggapan tertulis agar narasi klarifikasi instansi seragam semua." },
      { id: "e", text: "Menghapus komentar yang mengutip poster palsu secara sistematis, memblokir pengunggahnya, lalu menjaga kanal tetap kondusif." },
    ],
    correct: "c",
    scores: { a: 4, b: 2, c: 5, d: 3, e: 1 },
    discussion:
      "Poin 5 (C): Mengatasi disinformasi publik secara cepat dan menjangkau luas lewat infografis klarifikasi tersemat lengkap dengan tautan sumber sah. Poin 4 (A): Responsif membantu penanya, tetapi tanpa unggahan klarifikasi utama jangkauannya terbatas sehingga kebingungan warga tetap meluas. Poin 3 (D): Lamban merespons disinformasi memperbesar jumlah warga yang terlanjur menyiapkan berkas keliru. Poin 2 (B): Menutup kolom komentar menghambat interaksi publik padahal klarifikasi terbuka lebih efektif meredam hoaks. Poin 1 (E): Menghapus pertanyaan warga dan memblokir akun mereka menurunkan keterbukaan dan kepercayaan publik.",
  },
  {
    id: "cpns26_tkp_tik_31",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Privasi Data & Kepatuhan Etis)",
    question:
      "Menjelang penyaluran bantuan perlengkapan sekolah dari komite daerah, seorang staf tata usaha mengirim file tabel berisi nama lengkap siswa, nomor induk kependudukan, nomor telepon orang tua, dan keterangan penghasilan keluarga ke grup obrolan WhatsApp terbuka orang tua wali murid supaya warga cepat mengecek status kelulusan penerimaan secara transparan. Langkah tepat Anda adalah ...",
    options: [
      { id: "a", text: "Meminta admin grup obrolan orang tua wali murid menghapus komentar anggota yang mempertanyakan rincian pendapatan keluarga lain." },
      { id: "b", text: "Menghentikan pengiriman pesan ke grup obrolan wali murid untuk menarik berkas mentah sebelum merilis pengumuman berkode." },
      { id: "c", text: "Menjelaskan kepada orang tua bahwa pengiriman daftar lengkap itu murni dimaksudkan untuk mempercepat informasi kelulusan bantuan." },
      { id: "d", text: "Meminta staf tata usaha mengirimkan pesan permintaan maaf pribadi di grup obrolan tanpa menarik berkas pengumuman awal." },
      { id: "e", text: "Mengingatkan seluruh staf pada rapat sore nanti agar kolom nomor induk kependudukan disembunyikan dari daftar umum." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 2, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Langsung membatasi eskalasi kebocoran data pribadi sensitif anak dan keluarga di ruang publik terbuka melalui penarikan berkas segera serta penggantian ke pengumuman teranonimisasi berbasis kode pendaftaran. Poin 4 (E): Peduli mencegah pengulangan ke depan saat rapat sore, namun membiarkan data NIK dan penghasilan warga beredar terus di grup obrolan. Poin 3 (D): Minta maaf tanpa menarik berkas bocor. Poin 2 (C): Mengorbankan privasi data berdalih transparansi. Poin 1 (A): Menghukum penanya bukan kebocoran.",
  },
  {
    id: "cpns26_tkp_tik_32",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Privasi Data & Kepatuhan Etis)",
    question:
      "Karena ruang penyimpanan komputer kerja di seksi Anda hampir penuh menjelang akhir tahun, seorang rekan mengusulkan memindahkan seluruh arsip data kependudukan warga ke akun penyimpanan awan pribadi gratis miliknya supaya dokumen tetap ringan dan mudah dibuka saat tugas luar kota. Tindakan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menyampaikan keberatan mengunggah arsip bagian Anda ke layanan awan pribadi sehingga seluruh berkas warga tetap aman." },
      { id: "b", text: "Menyetujui pemindahan sementara arsip warga ke akun awan rekan dan membatasi akses khusus bagi tiga staf seksi dahulu." },
      { id: "c", text: "Meminta rekan tidak memindahkan arsip warga ke awan pribadi sesuai UU PDP sebelum mengajukan tambahan ruang server kantor." },
      { id: "d", text: "Menyarankan tiap pegawai memakai akun awan pribadi masing-masing bersandi kuat agar berkas dinas lapangan mudah diakses." },
      { id: "e", text: "Mengusulkan penyortiran arsip lama untuk dicadangkan ke ruang simpan lokal dahulu sambil melapor kepada pengelola sistem." },
    ],
    correct: "c",
    scores: { a: 4, b: 1, c: 5, d: 2, e: 3 },
    discussion:
      "Poin 5 (C): Menegakkan kepatuhan UU PDP terhadap penyimpanan di luar kendali negara sekaligus solutif meminta penambahan kapasitas server resmi TI. Poin 4 (A): Menjaga kerahasiaan data di komputer kantor, tetapi belum memecahkan masalah kapasitas penyimpanan yang menipis secara sistemik. Poin 3 (E): Berupaya menghemat ruang secara lokal, namun tidak memberi solusi akses aman saat dinas luar maupun penguatan infrastruktur resmi. Poin 2 (D): Pemakaian akun awan pribadi meski bersandi tetap berada di luar kendali keamanan, audit, dan retensi data instansi pemerintah. Poin 1 (B): Menempatkan arsip kependudukan di layanan awan gratis milik pribadi melanggar prinsip keamanan pemrosesan data pribadi warga.",
  },
  {
    id: "cpns26_tkp_tik_33",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Inklusi Digital & Aksesibilitas Warga)",
    question:
      "Aplikasi pengaduan infrastruktur desa hanya menerima kiriman laporan berupa pengisian kolom teks panjang berbahasa Indonesia baku serta gagal dibaca perangkat pembaca layar, sehingga sejumlah warga lanjut usia dan penyandang disabilitas penglihatan dari kawasan pinggiran terpaksa membayar jasa perantara warung hanya untuk menyampaikan keluhan jalan rusak. Tindakan tepat Anda adalah ...",
    options: [
      { id: "a", text: "Memperbaiki antarmuka aplikasi menuju dukungan pembaca layar beserta unggahan suara dan pilihan loket bantu warga di desa." },
      { id: "b", text: "Mengimbau perangkat rukun warga di tiap dusun membantu mengetik keluhan lansia, lalu meneruskannya ke admin pengaduan." },
      { id: "c", text: "Membuat poster informasi ukuran besar di balai desa tentang contoh kalimat baku pengisian formulir aduan infrastruktur." },
      { id: "d", text: "Menyediakan nomor layanan pesan suara sementara pada jam kerja loket kecamatan sekaligus mempertahankan formulir web lama." },
      { id: "e", text: "Mengusulkan kajian evaluasi kesetaraan akses layanan publik elektronik pada rencana pengembangan sistem dua tahun lagi." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 1, d: 4, e: 2 },
    discussion:
      "Poin 5 (A): Menyelesaikan eksklusi digital secara menyeluruh baik dari sisi teknis (dukungan screen reader dan input suara) maupun jalur bantu terpercaya agar kelompok rentan melapor mandiri bebas pungutan jasa pihak ketiga. Poin 4 (D): Cepat memberi jalur suara sementara di kecamatan, namun tidak membenahi hambatan aksesibilitas dasar aplikasi web/ponsel instansi sendiri. Poin 3 (B): Menggantungkan hak lapor warga pada kesiapan RT setempat. Poin 2 (E): Menunda perbaikan dua tahun ke depan. Poin 1 (C): Poster tidak menyelesaikan hambatan ketik dan netra.",
  },
  {
    id: "cpns26_tkp_tik_34",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Tata Kelola Akun & Jejak Audit)",
    question:
      "Seorang operator sistem penganggaran di unit Anda baru saja resmi pindah tugas ke instansi kabupaten lain awal pekan ini. Beberapa staf mengusulkan agar akun operator lamanya dibiarkan aktif dahulu selama sebulan supaya pengesahan berkas rutin tidak melambat sembari menunggu pengganti. Keputusan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Meminta pengelola sistem segera menutup akun pegawai mutasi tersebut serta mengajukan pelimpahan kewenangan ke pengganti." },
      { id: "b", text: "Menyetujui pemakaian akun lama selama dua pekan menunggu SK pengganti dengan menunjuk satu staf piket penanggung jawab." },
      { id: "c", text: "Menyampaikan surat tertulis penutupan akun pegawai mutasi kepada admin TI, lalu menunda persetujuan berkas sementara." },
      { id: "d", text: "Mengusulkan pembatasan hak akses akun lama pada modul rutin saja agar pemakaiannya terpantau bersama sampai pengganti tiba." },
      { id: "e", text: "Mencatat setiap berkas rutin masa transisi pada buku kendali harian sebelum meminta tanda tangan basah kepala seksi." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 4, d: 2, e: 3 },
    discussion:
      "Poin 5 (A): Menerapkan siklus manajemen akses yang aman (cabut akun pegawai mutasi segera) sekaligus menjamin layanan lancar lewat pelimpahan resmi. Poin 4 (C): Tegas mematuhi penutupan akun pegawai mutasi, tetapi belum mengusulkan mekanisme pelimpahan kewenangan resmi agar ritme kerja tetap jalan. Poin 3 (E): Menjaga keamanan akun dengan tidak memakai akun lama, namun kembali ke proses manual memperlambat integrasi sistem elektronik unit. Poin 2 (D): Membiarkan akun milik pegawai yang sudah pindah tetap aktif melanggar prinsip kejelasan identitas pada jejak audit sistem informasi. Poin 1 (B): Menggunakan akun pegawai instansi lain walau dipantau staf piket tetap menciptakan risiko kebocoran akses dan catatan audit tidak sah.",
  },
  {
    id: "cpns26_tkp_tik_35",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Privasi Data & Kepatuhan Etis)",
    question:
      "Menjelang penghapusan aset komputer lama di subbagian arsip yang masih menyimpan ratusan folder pindaian kartu keluarga dan salinan akta warga tahun-tahun lalu, staf rumah tangga berencana langsung menyerahkan unit-unit komputer tersebut kepada pihak pembeli barang bekas lelang sore ini dengan hanya memindahkan pintasan layar utamanya ke tempat sampah. Sikap tepat Anda adalah ...",
    options: [
      { id: "a", text: "Memformat cepat partisi data utama secara sepintas lalu memastikan perangkat pembeli lelang berjanji tidak membuka file lama." },
      { id: "b", text: "Menahan serah terima komputer bekas lelang sementara, lalu menuntaskan pemusnahan data aman terstandar bersama unit TI." },
      { id: "c", text: "Mengingatkan petugas lelang di berita acara resmi bahwa risiko temuan sisa data pada cakram keras ditanggung pembeli." },
      { id: "d", text: "Memeriksa folder penyimpanan dokumen pribadi sendiri untuk menghapus salinan berkas sebelum komputer diangkut dari bidang." },
      { id: "e", text: "Meminta staf arsip menyalin semua folder pindaian kartu keluarga ke diska eksternal dulu kemudian menghapus folder utama biasa." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 1, d: 2, e: 4 },
    discussion:
      "Poin 5 (B): Mencegah insiden kebocoran data kependudukan permanen pada perangkat bekas pakai instansi dengan menunda penyerahan lelang hingga penghapusan tingkat sektor aman (secure wipe/degaussing) dilakukan sesuai standar TI. Poin 4 (E): Berinisiatif mencadangkan arsip sah dulu, namun penghapusan folder biasa masih mudah dipulihkan kembali lewat perangkat lunak pemulihan data oleh pembeli lelang. Poin 3 (A): Format cepat dan janji lisan pembeli tidak aman secara forensik. Poin 2 (D): Hanya membersihkan data pribadi sendiri. Poin 1 (C): Mengalihkan tanggung jawab pelindungan data warga.",
  },
  {
    id: "cpns26_tkp_tik_36",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Keamanan Siber & Proteksi Akses)",
    question:
      "Saat meninjau ulang tautan arsip kegiatan diklat tahun lalu pada portal pengumuman pelatihan daerah, Anda menemukan satu folder penyimpanan awan publik masih disetel terbuka untuk siapa saja di internet sehingga seluruh salinan KTP dan nomor rekening ratusan peserta dapat diunduh bebas tanpa masuk akun apa pun. Tindakan paling tepat Anda lakukan adalah ...",
    options: [
      { id: "a", text: "Mengubah izin folder awan menjadi privat segera bersama tim TI dalam menyisir riwayat log unduhan maupun arsip berkas peserta." },
      { id: "b", text: "Menyampaikan pengingat tata cara berbagi tautan folder awan aman pada rapat evaluasi bulanan bidang pelatihan minggu depan." },
      { id: "c", text: "Menghapus seluruh salinan dokumen KTP peserta dari folder awan tersebut dengan mencatat perubahan di arsip seksi pelatihan." },
      { id: "d", text: "Meminta staf penyelenggara acara tahun lalu mengecek apakah tautan folder pengumuman itu masih banyak dikunjungi pengguna luar." },
      { id: "e", text: "Menambahkan pemberitahuan kata sandi pengaman sederhana di halaman utama situs supaya hanya peserta pelatihan yang membuka." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 4, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menghentikan paparan kebocoran data seketika melalui pencabutan izin publik, mengecek jejak akses forensik (apakah sudah terunduh pihak tak berwenang) bersama TI, serta melakukan penyisiran pencegahan menyeluruh pada arsip lain. Poin 4 (C): Cekatan menghapus file bocor, tetapi melewatkan audit log insiden siber serta pengecekan berkas sejenis yang masih terbuka. Poin 3 (B): Menunggu minggu depan membiarkan KTP dan rekening warga terbuka berhari-hari. Poin 2 (D): Mengamati kunjungan sambil data bocor. Poin 1 (E): Kata sandi halaman web tidak mengamankan tautan folder langsung.",
  },
  {
    id: "cpns26_tkp_tik_37",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Pendampingan Literasi Digital Tim)",
    question:
      "Sejak tanda tangan elektronik tersertifikasi diterapkan pada penerbitan surat keterangan resmi unit, seorang pejabat fungsional senior selalu meminta staf sekretaris memindai kode verifikasi persetujuan naskah memakai aplikasi di ponsel pejabat yang ditinggal di atas meja rapat agar proses pengesahan cepat sambil beliau menerima tamu. Langkah tepat Anda adalah ...",
    options: [
      { id: "a", text: "Menyimpan aman ponsel pejabat tersebut di laci sekretariat sepanjang hari kerja supaya penandatanganan berkas berlangsung cepat." },
      { id: "b", text: "Mendampingi pejabat senior praktik tanda tangan elektronik satu sentuhan dalam menjelaskan dasar hukum otentikasi sah." },
      { id: "c", text: "Mengingatkan staf sekretaris agar meminta persetujuan lisan lebih dulu sebelum mengetuk tombol setuju di layar pejabat." },
      { id: "d", text: "Mengirimkan surat edaran keamanan tanda tangan elektronik dari badan siber, lalu menyosialisasikannya kepada seluruh pejabat." },
      { id: "e", text: "Mengembalikan semua pengesahan surat keterangan warga menjadi tanda tangan basah bertinta sampai pejabat terbiasa penuh." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 3, d: 4, e: 2 },
    discussion:
      "Poin 5 (B): Memadukan pendampingan praktis langsung ramah pengguna (membangun kepercayaan diri pejabat senior mengoperasikan TTE) dengan edukasi akuntabilitas hukum kepemilikan tanda tangan pribadi. Poin 4 (D): Tertib menyebar edaran keamanan secara formal, namun kurang menyentuh hambatan keterampilan teknis pejabat senior yang tetap butuh bimbingan praktik sederhana. Poin 3 (C): Izin lisan tidak sah menggantikan otentikasi pribadi TTE. Poin 2 (E): Kemunduran ke tanda tangan basah. Poin 1 (A): Memegang akses otentikasi pribadi atasan.",
  },
  {
    id: "cpns26_tkp_tik_38",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Keamanan Siber & Proteksi Akses)",
    question:
      "Seorang tamu rapat eksternal meminta bantuan mencetak bahan paparan dari diska lepas USB pribadinya melalui komputer meja loket yang terhubung langsung ke jaringan basis data kependudukan internal instansi. Rapat koordinasi akan dimulai lima belas menit lagi. Tindakan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Meminta tamu mengirimkan berkas paparannya ke surel dinas Anda dahulu supaya dapat dicek sebelum dicetak di ruang rapat." },
      { id: "b", text: "Memindai diska lepas USB tamu memakai antivirus pada komputer loket terlebih dahulu agar bahan paparan rapat segera dicetak." },
      { id: "c", text: "Membantu mencetak langsung berkas paparan dari diska lepas tamu di komputer loket mengingat rapat lintas unit segera mulai." },
      { id: "d", text: "Mengarahkan tamu mengirim berkas lewat portal unggah atau komputer pemindai agar aturan proteksi jaringan loket tetap aman." },
      { id: "e", text: "Menyampaikan permohonan maaf secara sopan untuk tidak mencolokkan diska lepas eksternal pada komputer jaringan kerja loket." },
    ],
    correct: "d",
    scores: { a: 3, b: 2, c: 1, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menjaga keamanan jaringan inti dari ancaman malware media eksternal dengan tetap ramah menyediakan jalur unggah resmi atau perangkat terisolasi. Poin 4 (E): Tegas mematuhi kebijakan keamanan perangkat internal, tetapi belum menawarkan jalur alternatif yang membantu tamu menyiapkan bahan rapat. Poin 3 (A): Lebih aman dibanding mencolokkan USB langsung, namun memakai surel personal petugas belum seaman portal unggah rapat atau komputer pemindai. Poin 2 (B): Mencolokkan media USB tak dikenal ke komputer jaringan inti sudah membuka peluang eksekusi otomatis malware sebelum pemindaian selesai. Poin 1 (C): Mengutamakan kecepatan sesaat dengan mencolokkan USB eksternal ke jaringan basis data kependudukan membahayakan keamanan sistem negara.",
  },
  {
    id: "cpns26_tkp_tik_39",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Inklusi Digital & Aksesibilitas Warga)",
    question:
      "Aplikasi perpanjangan pajak daerah menetapkan batas waktu pengisian formulir serta pemindaian foto langsung hanya dua menit per sesi sebelum keluar otomatis, sehingga banyak wajib pajak lansia yang masih meminta bimbingan anggota keluarga di rumah terputus berulang kali di tengah proses. Solusi perbaikan paling tepat Anda usulkan adalah ...",
    options: [
      { id: "a", text: "Menyediakan fitur simpan draf sementara dengan perpanjangan jeda waktu formulir maupun opsi loket bantu warga pos kelurahan." },
      { id: "b", text: "Memasang teks peringatan berukuran besar di halaman depan agar pengisi menyiapkan seluruh fotokopi berkas sebelum memulai." },
      { id: "c", text: "Menambah fitur hitung mundur waktu tersisa berwarna merah berkedip di pojok layar agar pengguna mengetik lebih cepat." },
      { id: "d", text: "Membuka layanan pengisian formulir bantuan tatap muka khusus wajib pajak lansia di kantor utama setiap hari Senin dan Kamis." },
      { id: "e", text: "Menyarankan pemohon lansia menggunakan komputer warung internet kecamatan supaya pengisian formulir selesai di bawah dua menit." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 1, d: 4, e: 2 },
    discussion:
      "Poin 5 (A): Memperbaiki akar hambatan desain digital secara inklusif (fitur simpan draf + jeda sesi ramah pengguna) sekaligus menyediakan kanal pendampingan merata hingga tingkat kelurahan. Poin 4 (D): Empatik menyediakan meja bantu hari tertentu di kantor pusat, namun tidak memperbaiki rancangan sesi singkat aplikasi dan membatasi akses lansia pada dua hari di ibu kota saja. Poin 3 (B): Peringatan teks tidak menambah waktu ketik lansia. Poin 2 (E): Membebani ke warung internet. Poin 1 (C): Hitung mundur merah justru menambah kepanikan.",
  },
  {
    id: "cpns26_tkp_tik_40",
    type: "TKP TIK & Layanan Digital",
    category: "TKP 2026 - Adaptasi TIK (Keamanan Siber & Proteksi Akses)",
    question:
      "Anda menerima surel berlogo mirip kementerian dari alamat domain eksternal yang meminta pengisian NIP beserta kata sandi portal pegawai melalui tautan daring dalam batas waktu 24 jam agar pencairan tunjangan tidak tertunda. Beberapa rekan mengaku menerima surel serupa pagi ini. Tindakan paling tepat Anda adalah ...",
    options: [
      { id: "a", text: "Mengecek keaslian jadwal pencairan tunjangan ke bagian keuangan secara langsung sambil menunggu kabar dari pengelola TI." },
      { id: "b", text: "Meneruskan salinan surel lengkap beserta tautan formulir ke grup pegawai untuk menanyakan apakah ada rekan sudah mengisi." },
      { id: "c", text: "Membuka tautan lewat jendela penyamaran peramban secara hati-hati untuk mengecek tampilan formulir tanpa mengetik sandi." },
      { id: "d", text: "Membiarkan tautan phishing tetap tertutup lalu melapor domain pengirim kepada tim CSIRT agar peringatan segera tersebar." },
      { id: "e", text: "Mencatat alamat pengirim mencurigakan itu dengan rapi kemudian melaporkannya kepada pengelola TI sambil menghapus pesan." },
    ],
    correct: "d",
    scores: { a: 3, b: 2, c: 1, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Respons insiden phishing utuh: tidak membuka tautan, melapor ke tim CSIRT untuk pemblokiran domain, dan memperingatkan unit. Poin 4 (E): Melindungi akun sendiri dan melapor pengelola TI, tetapi belum menyebarkan pengingat cepat agar rekan yang menerima surel pagi ini waspada. Poin 3 (A): Verifikasi ke bagian keuangan baik, namun tanpa pelaporan domain palsu ke tim TI potensi peretasan akun pegawai lain tetap terbuka. Poin 2 (B): Meneruskan tautan phishing aktif ke grup pegawai justru meningkatkan risiko tautan tidak sengaja terklik oleh anggota tim lain. Poin 1 (C): Mode penyamaran peramban tidak melindungi perangkat kerja dari skrip berbahaya atau pengumpulan jejak pada halaman phishing.",
  },
];

export const CPNS_TKP_TIK_DIGITAL_QUESTIONS: QuestionItem[] = [
  ...CPNS_TKP_TIK_DIGITAL_BASE,
  ...CPNS_TKP_TIK_DIGITAL_EXPANSION,
];
