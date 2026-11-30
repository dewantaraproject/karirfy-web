import type { QuestionItem } from "../../types";

/**
 * Bank soal terverifikasi TWK Integritas & Anti-Korupsi ASN (20 soal HOTS).
 * Dasar hukum terverifikasi:
 * - UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001 (Tipikor: Pasal 2, 3, 4, 8, 12, 12B, 12C)
 * - UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara (Asas Netralitas & BerAKHLAK)
 * - 9 Nilai Integritas KPK (Jujur, Disiplin, Tanggung Jawab, Adil, Berani, Peduli, Kerja Keras, Mandiri, Sederhana)
 * - Peraturan KPK tentang Pelaporan Gratifikasi & Pengendalian Benturan Kepentingan
 */
export const CPNS_TWK_INTEGRITAS_QUESTIONS: QuestionItem[] = [
  {
    id: "cpns26_twk_int_01",
    type: "TWK Integritas",
    category: "Gratifikasi & Pelaporan KPK (Pasal 12C)",
    question:
      "Seorang pejabat pembuat komitmen menerima parsel bernilai tinggi dari rekanan pengadaan yang diantarkan ke rumahnya saat ia sedang dinas luar kota. Ia baru mengetahui kiriman tersebut dua hari kemudian dan tidak sempat menolak secara langsung. Tindakan paling tepat sesuai ketentuan pemberantasan tindak pidana korupsi adalah:",
    options: [
      { id: "a", text: "Menyimpan parsel tersebut selama tidak memengaruhi keputusan evaluasi lelang berikutnya." },
      { id: "b", text: "Menyumbangkan langsung seluruh isi parsel ke panti asuhan tanpa membuat laporan tertulis." },
      { id: "c", text: "Melaporkan penerimaan gratifikasi tersebut kepada KPK atau melalui Unit Pengendalian Gratifikasi maksimal 30 hari kerja sejak diterima." },
      { id: "d", text: "Mengembalikan parsel secara diam-diam kepada rekanan setelah kontrak pengadaan selesai." },
      { id: "e", text: "Membagikan parsel kepada seluruh staf di kantor agar tidak dinikmati secara pribadi." },
    ],
    correct: "c",
    discussion:
      "1. Berdasarkan Pasal 12C UU No. 20 Tahun 2001, ancaman pidana gratifikasi dalam Pasal 12B gugur apabila penerima melaporkan gratifikasi kepada KPK paling lambat 30 hari kerja sejak tanggal diterima (dapat pula difasilitasi Unit Pengendalian Gratifikasi/UPG instansi).\n2. Kenapa bukan B atau E? Menyumbangkan atau membagikan parsel tanpa pelaporan resmi tidak menghapus status penerimaan gratifikasi dan tidak memberi kepastian hukum kepemilikan barang tersebut.",
  },
  {
    id: "cpns26_twk_int_02",
    type: "TWK Integritas",
    category: "Pembuktian Terbalik Gratifikasi (Pasal 12B)",
    question:
      "Berdasarkan Pasal 12B ayat (1) UU No. 20 Tahun 2001 tentang Perubahan atas UU Tipikor, seorang penyelenggara negara yang menerima gratifikasi berhubungan dengan jabatannya dengan nilai Rp15.000.000,00 dikenai mekanisme pembuktian sebagai berikut:",
    options: [
      { id: "a", text: "Beban pembuktian bahwa pemberian tersebut bukan suap berada pada penerima gratifikasi." },
      { id: "b", text: "Beban pembuktian sepenuhnya berada pada penuntut umum karena nilainya di bawah Rp50.000.000,00." },
      { id: "c", text: "Pembuktian dilakukan oleh Inspektorat Jenderal instansi penerima tanpa melalui proses peradilan." },
      { id: "d", text: "Perkara otomatis gugur jika penerima mengembalikan uang tersebut ke kas negara sebelum sidang." },
      { id: "e", text: "Beban pembuktian hanya berlaku apabila terdapat perjanjian tertulis antara pemberi dan penerima." },
    ],
    correct: "a",
    discussion:
      "1. Pasal 12B ayat (1) huruf a UU No. 20 Tahun 2001 menetapkan pembuktian terbalik: jika nilai gratifikasi Rp10.000.000,00 atau lebih, penerima gratifikasi wajib membuktikan bahwa pemberian itu bukan suap.\n2. Sebaliknya, jika nilainya kurang dari Rp10.000.000,00 (huruf b), beban pembuktian berada pada penuntut umum. Karena Rp15.000.000,00 >= Rp10.000.000,00, pilihan A yang tepat.",
  },
  {
    id: "cpns26_twk_int_03",
    type: "TWK Integritas",
    category: "Benturan Kepentingan dalam Pengadaan (Pasal 12 huruf i)",
    question:
      "Ardi ditugaskan sebagai anggota pokja pemilihan pengadaan perangkat jaringan di instansinya. Ketika membuka daftar peserta tender, ia mengetahui bahwa direktur salah satu perusahaan peserta adalah kakak kandungnya sendiri. Sikap berintegritas yang wajib dilakukan Ardi adalah:",
    options: [
      { id: "a", text: "Tetap ikut menilai seluruh peserta dan memberi nilai objektif agar tidak dicurigai." },
      { id: "b", text: "Meminta kakaknya menurunkan harga penawaran supaya menang secara wajar." },
      { id: "c", text: "Tetap bertahan di pokja namun tidak ikut menandatangani berita acara pemenang." },
      { id: "d", text: "Mendeklarasikan benturan kepentingan secara tertulis kepada atasan dan mengundurkan diri dari proses pemilihan tersebut." },
      { id: "e", text: "Menggugurkan perusahaan kakaknya sejak awal tanpa memeriksa kelengkapan dokumennya." },
    ],
    correct: "d",
    discussion:
      "1. Prinsip pengelolaan benturan kepentingan (conflict of interest) mewajibkan pegawai mendeklarasikan hubungan afiliasi/keluarga secara terbuka dan menarik diri dari pengambilan keputusan agar independensi pengadaan terjaga.\n2. Kenapa bukan A atau E? Tetap menilai (A) melanggar asas ketidakberpihakan dan berisiko masuk ranah benturan kepentingan pengadaan (Pasal 12 huruf i UU Tipikor), sedangkan menggugurkan sepihak tanpa pemeriksaan (E) justru melanggar prinsip keadilan dan objektivitas tender.",
  },
  {
    id: "cpns26_twk_int_04",
    type: "TWK Integritas",
    category: "Pembedaan Suap, Gratifikasi & Pemerasan",
    question:
      "Seorang petugas perizinan menahan penerbitan izin usaha yang sebenarnya sudah lengkap syaratnya selama dua minggu, lalu memberi isyarat kepada pemohon bahwa berkas baru bisa diproses hari ini apabila pemohon menyerahkan 'uang percepatan'. Perbuatan petugas tersebut paling tepat dikategorikan sebagai:",
    options: [
      { id: "a", text: "Gratifikasi pasif karena uangnya berasal dari pemohon layanan." },
      { id: "b", text: "Pemerasan dalam jabatan karena petugas menyalahgunakan kewenangan untuk memaksa pemohon membayar." },
      { id: "c", text: "Pelanggaran administrasi ringan yang cukup diselesaikan dengan teguran lisan." },
      { id: "d", text: "Penggelapan dalam jabatan karena menahan dokumen milik negara." },
      { id: "e", text: "Pungutan resmi daerah sepanjang diberikan kuitansi pribadi oleh petugas." },
    ],
    correct: "b",
    discussion:
      "1. Pasal 12 huruf e UU No. 20 Tahun 2001 mendefinisikan pemerasan dalam jabatan sebagai tindakan pegawai negeri yang menyalahgunakan kekuasaannya untuk memaksa seseorang memberikan sesuatu atau membayar demi menguntungkan diri sendiri/orang lain secara melawan hukum.\n2. Ciri pembeda tegas: pada suap ada kesepakatan transaksional dua arah, pada gratifikasi pemberian bersifat tanam budi tanpa paksaan seketika, sedangkan pada pemerasan ada inisiatif pemaksaan atau penyanderaan layanan oleh pejabat.",
  },
  {
    id: "cpns26_twk_int_05",
    type: "TWK Integritas",
    category: "Pengembalian Kerugian Negara (Pasal 4 UU Tipikor)",
    question:
      "Dalam audit inspektorat, seorang bendahara terbukti memakai uang kas kegiatan negara sebesar Rp40.000.000,00 untuk kebutuhan pribadi selama tiga bulan. Saat mulai diperiksa, ia segera mengembalikan seluruh uang tersebut ke kas negara. Menurut Pasal 4 UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001, akibat hukum dari pengembalian uang tersebut adalah:",
    options: [
      { id: "a", text: "Tindak pidana korupsi otomatis gugur karena kerugian negara sudah nihil." },
      { id: "b", text: "Perkara dialihkan sepenuhnya menjadi utang perdata antara pegawai dan instansi." },
      { id: "c", text: "Sanksi hanya berupa penurunan pangkat setingkat tanpa dapat diproses pidana." },
      { id: "d", text: "Pengembalian uang membebaskan pelaku selama disertai surat pernyataan penyesalan." },
      { id: "e", text: "Tidak menghapuskan sifat dipidananya pelaku, meskipun dapat menjadi pertimbangan hakim yang meringankan." },
    ],
    correct: "e",
    discussion:
      "1. Pasal 4 UU No. 31 Tahun 1999 secara tegas menyatakan bahwa pengembalian kerugian keuangan negara atau perekonomian negara tidak menghapuskan dipidananya pelaku tindak pidana sebagaimana dimaksud dalam Pasal 2 dan Pasal 3.\n2. Pengembalian dana hanya dapat dipertimbangkan hakim sebagai faktor meringankan hukuman, bukan penghapus pidana. Opsi A, B, C, dan D keliru karena menganggap pengembalian dana membatalkan tindak pidana.",
  },
  {
    id: "cpns26_twk_int_06",
    type: "TWK Integritas",
    category: "9 Nilai Integritas KPK - Keberanian & Kejujuran",
    question:
      "Saat menyusun laporan realisasi perjalanan dinas tim, ketua tim meminta Rina menaikkan tarif hotel pada kuitansi agar sisa anggarannya bisa digunakan membeli konsumsi rapat bulanan unit. Rina menolak mengubah kuitansi dan melaporkan permintaan tersebut melalui mekanisme pengawasan internal. Tindakan Rina terutama mencerminkan nilai integritas:",
    options: [
      { id: "a", text: "Jujur dan berani menolak rekayasa pertanggungjawaban keuangan meski atas permintaan atasan." },
      { id: "b", text: "Sederhana dan peduli karena menghemat kebutuhan konsumsi rapat unit." },
      { id: "c", text: "Mandiri dan kerja keras karena menyelesaikan seluruh laporan tanpa bantuan tim." },
      { id: "d", text: "Loyalitas hierarkis karena menjaga nama baik instansi dari pemeriksaan publik." },
      { id: "e", text: "Kompromistis karena tetap mengutamakan kepentingan bersama di atas prosedur kuitansi." },
    ],
    correct: "a",
    discussion:
      "1. Dalam 9 Nilai Integritas KPK, menolak pemalsuan kuitansi (mark-up) menunjukkan nilai jujur (kesesuaian laporan dengan fakta riil) dan nilai berani (teguh menolak penyimpangan meski berhadapan dengan atasan langsung).\n2. Alasan 'untuk kepentingan unit/bersama' bukan pembenaran untuk memalsukan pertanggungjawaban APBN/APBD karena penggelembungan biaya tetap termasuk perbuatan curang/koruptif.",
  },
  {
    id: "cpns26_twk_int_07",
    type: "TWK Integritas",
    category: "Netralitas ASN (UU No. 20 Tahun 2023)",
    question:
      "Menjelang pemilihan kepala daerah, seorang ASN membagikan poster kampanye salah satu pasangan calon di akun media sosial pribadinya sambil menuliskan dukungan terbuka di luar jam kerja. Berdasarkan UU No. 20 Tahun 2023 tentang ASN, tindakan tersebut dinilai:",
    options: [
      { id: "a", text: "Diperbolehkan karena dilakukan menggunakan ponsel pribadi di luar jam kantor." },
      { id: "b", text: "Melanggar asas netralitas ASN karena pegawai ASN wajib bebas dari pengaruh dan intervensi golongan maupun partai politik." },
      { id: "c", text: "Sah sepanjang akun media sosialnya diatur dalam mode privat untuk teman kantor." },
      { id: "d", text: "Dibenarkan selama tidak mengenakan seragam dinas pada foto profil akunnya." },
      { id: "e", text: "Hanya dilarang bagi pejabat eselon II ke atas, bukan pelaksana fungsional." },
    ],
    correct: "b",
    discussion:
      "1. UU No. 20 Tahun 2023 tentang ASN menegaskan asas netralitas (Pasal 2 huruf f dan Pasal 9 ayat 2): setiap pegawai ASN harus bebas dari pengaruh dan intervensi semua golongan dan partai politik.\n2. Netralitas berlaku melekat pada status ASN (baik di jam kerja maupun di luar jam kerja, baik media sosial publik maupun privat) agar pelayanan publik tetap imparsial dan tidak diskriminatif. Hak pilih ASN tetap dijamin di bilik suara tanpa berkampanye.",
  },
  {
    id: "cpns26_twk_int_08",
    type: "TWK Integritas",
    category: "Core Values BerAKHLAK - Akuntabel",
    question:
      "Seorang analis data di dinas sosial menemukan kesalahan rumus pada laporan penyaluran bantuan yang sudah telanjur ia kirim ke pimpinan satu jam sebelumnya. Meskipun pimpinan belum menyadari kekeliruan itu, ia segera mengirim revisi disertai catatan letak kesalahannya dan memperbaiki SOP verifikasi agar tidak terulang. Perilaku ini paling kuat mencerminkan panduan nilai BerAKHLAK aspek:",
    options: [
      { id: "a", text: "Harmonis, karena menjaga suasana kantor tetap kondusif tanpa perdebatan." },
      { id: "b", text: "Loyal, karena menjaga rahasia kesalahan internal di hadapan publik." },
      { id: "c", text: "Akuntabel, karena melaksanakan tugas dengan jujur, bertanggung jawab, cermat, dan berintegritas tinggi." },
      { id: "d", text: "Kolaboratif, karena membuka ruang diskusi antarbidang setelah laporan selesai." },
      { id: "e", text: "Kompeten, karena ia mampu menggunakan rumus pengolah angka tingkat lanjut." },
    ],
    correct: "c",
    discussion:
      "1. Dalam Core Values ASN BerAKHLAK (UU No. 20 Tahun 2023), Akuntabel dimaknai sebagai kewajiban mempertanggungjawabkan hasil kerja secara jujur, cermat, transparan, dan berani mengakui serta memperbaiki kekeliruan sebelum merugikan penerima bantuan.\n2. Kenapa bukan E (Kompeten)? Inti kasus ini bukan sekadar keahlian teknis rumus, melainkan kejujuran mengakui kesalahan dan kesediaan bertanggung jawab penuh atas akurasi data publik.",
  },
  {
    id: "cpns26_twk_int_09",
    type: "TWK Integritas",
    category: "Gratifikasi Pengecualian vs Wajib Lapor",
    question:
      "Manakah situasi berikut yang paling tepat dikategorikan sebagai penerimaan yang WAJIB ditolak atau dilaporkan sebagai gratifikasi kepada KPK/UPG?",
    options: [
      { id: "a", text: "ASN menerima tas seminar dan buku catatan standar yang dibagikan sama rata kepada seluruh peserta lokakarya." },
      { id: "b", text: "ASN menerima hadiah ulang tahun dari orang tua kandungnya yang tidak memiliki hubungan usaha dengan instansi." },
      { id: "c", text: "ASN menerima honorarium narasumber resmi dari instansi lain sesuai standar biaya dan izin tertulis atasan tanpa pembiayaan ganda." },
      { id: "d", text: "ASN pengawas proyek menerima voucher menginap hotel berbintang dari kontraktor sebagai ucapan terima kasih setelah serah terima pekerjaan." },
      { id: "e", text: "ASN menerima piagam penghargaan dari pemerintah daerah atas prestasi inovasi pelayanan publik." },
    ],
    correct: "d",
    discussion:
      "1. Voucher hotel dari kontraktor kepada pengawas proyek memiliki hubungan langsung dengan jabatan dan berpotensi menimbulkan konflik kepentingan/tanam budi, meskipun diberikan setelah proyek selesai. Ini termasuk gratifikasi yang wajib ditolak atau dilaporkan.\n2. Opsi A (seminar kit umum), B (pemberian keluarga tanpa konflik kepentingan), C (honorarium sah tanpa double funding), dan E (penghargaan resmi institusi) merupakan kategori yang dikecualikan dari kewajiban lapor gratifikasi.",
  },
  {
    id: "cpns26_twk_int_10",
    type: "TWK Integritas",
    category: "Penggelapan dalam Jabatan (Pasal 8 UU Tipikor)",
    question:
      "Seorang petugas loket retribusi daerah menerima pembayaran tunai dari 40 pedagang pasar, namun hanya menyetorkan dana dari 32 pedagang ke kas daerah dan menghapus catatan 8 transaksi lainnya dari buku penerimaan. Unsur tindak pidana korupsi yang paling tepat menggambarkan perbuatan tersebut adalah:",
    options: [
      { id: "a", text: "Penggelapan dalam jabatan, karena menggelapkan uang yang disimpan atau dikelola karena jabatannya." },
      { id: "b", text: "Gratifikasi, karena pedagang menyerahkan uang secara sukarela di loket." },
      { id: "c", text: "Suap-menyuap, karena ada kesepakatan antara petugas dan seluruh pedagang." },
      { id: "d", text: "Benturan kepentingan dalam pengadaan barang dan jasa." },
      { id: "e", text: "Kelalaian pencatatan administratif yang tidak memenuhi unsur pidana." },
    ],
    correct: "a",
    discussion:
      "1. Pasal 8 UU No. 20 Tahun 2001 mengatur penggelapan dalam jabatan: pegawai negeri yang dengan sengaja menggelapkan uang atau surat berharga yang disimpan karena jabatannya, atau memalsukan/menghapus catatan administrasi untuk menutupinya.\n2. Pedagang membayar retribusi resmi (bukan suap atau gratifikasi), namun petugas mengalihkan sebagian uang negara tersebut untuk diri sendiri sambil memanipulasi buku penerimaan.",
  },
  {
    id: "cpns26_twk_int_11",
    type: "TWK Integritas",
    category: "Keteladanan Integritas Tokoh Bangsa",
    question:
      "Semasa menjabat Wakil Presiden RI, Mohammad Hatta pernah mengembalikan sisa uang perjalanan dinas ke kas negara karena merasa dana tersebut milik rakyat, serta menolak memanfaatkan fasilitas negara untuk kepentingan keluarga pribadinya. Nilai integritas yang paling menonjol dari keteladanan tersebut bagi ASN masa kini adalah:",
    options: [
      { id: "a", text: "Menolak seluruh anggaran dinas walaupun perjalanan tersebut tugas resmi negara." },
      { id: "b", text: "Memisahkan secara tegas antara hak pribadi dan amanah keuangan negara, serta menjunjung kesederhanaan dan kejujuran." },
      { id: "c", text: "Mengutamakan pencitraan publik agar mendapat dukungan politik jangka panjang." },
      { id: "d", text: "Menghindari perjalanan dinas luar daerah agar anggaran kementerian selalu tersisa." },
      { id: "e", text: "Menyerahkan seluruh urusan keuangan dinas kepada staf tanpa pengawasan." },
    ],
    correct: "b",
    discussion:
      "1. Keteladanan Mohammad Hatta menegaskan batas mutlak antara kepemilikan pribadi dan aset/uang negara (tidak mencampuradukkan fasilitas jabatan untuk urusan keluarga serta mengembalikan sisa dana yang tidak terpakai).\n2. Nilai inti yang dipraktikkan adalah jujur, sederhana, dan tanggung jawab terhadap uang rakyat, bukan menolak tugas dinas (opsi A/D) ataupun sekadar pencitraan (opsi C).",
  },
  {
    id: "cpns26_twk_int_12",
    type: "TWK Integritas",
    category: "Sila Kelima & Keadilan Pelayanan Publik",
    question:
      "Di sebuah loket layanan kependudukan yang sedang antre panjang, seorang kenalan lama petugas datang dan meminta berkasnya didahulukan agar tidak perlu menunggu antrean reguler. Petugas menolak permintaan itu dengan sopan dan tetap memproses pemohon sesuai nomor urut antrean, kecuali bagi pemohon prioritas lansia/disabilitas sesuai SOP. Sikap petugas ini merupakan wujud nyata integritas nilai:",
    options: [
      { id: "a", text: "Kemandirian, karena petugas menyelesaikan seluruh berkas tanpa meminta bantuan rekan." },
      { id: "b", text: "Kepedulian personal terhadap kenalan lama agar hubungan sosial tetap terjaga." },
      { id: "c", text: "Adil dan disiplin pada aturan, dengan menolak nepotisme serta menghormati hak setara seluruh warga." },
      { id: "d", text: "Fleksibilitas layanan, karena SOP antrean dapat disesuaikan dengan kedekatan emosional." },
      { id: "e", text: "Loyalitas kepada pimpinan dengan mempercepat jumlah berkas yang selesai per hari." },
    ],
    correct: "c",
    discussion:
      "1. Menolak praktik 'titip berkas' atau mendahulukan kenalan merupakan penerapan nilai adil (memberikan hak yang sama tanpa pilih kasih) dan disiplin pada SOP pelayanan publik, sejalan dengan Sila Kelima Pancasila.\n2. Jalur prioritas untuk lansia dan penyandang disabilitas bukan pilih kasih, melainkan keadilan proporsional yang memang ditetapkan secara resmi dalam standar pelayanan publik.",
  },
  {
    id: "cpns26_twk_int_13",
    type: "TWK Integritas",
    category: "Whistleblowing System (WBS) & Saluran Pelaporan",
    question:
      "Nadia mengetahui adanya dugaan pemotongan dana operasional kegiatan oleh oknum di unitnya, lengkap dengan bukti transfer dan daftar tanda tangan fiktif. Langkah pelaporan yang paling mencerminkan integritas dan akuntabilitas tata kelola ASN adalah:",
    options: [
      { id: "a", text: "Mengunggah langsung seluruh dokumen internal beserta data pribadi pegawai lain ke media sosial agar viral." },
      { id: "b", text: "Meminta bagian dari dana tersebut agar konflik tidak meluas ke luar unit." },
      { id: "c", text: "Mendiamkan temuan tersebut karena merasa bukan tugas pokok jabatannya." },
      { id: "d", text: "Melaporkan temuan beserta bukti pendukung melalui saluran Whistleblowing System (WBS) resmi instansi atau APIP/KPK." },
      { id: "e", text: "Menyebarkan rumor secara lisan di kantin kantor supaya oknum tersebut merasa malu." },
    ],
    correct: "d",
    discussion:
      "1. Whistleblowing System (WBS) dan Aparat Pengawasan Intern Pemerintah (APIP/Inspektorat) atau KPK merupakan kanal resmi yang melindungi kerahasiaan pelapor, menjaga keutuhan alat bukti, serta memastikan pemeriksaan berjalan sesuai hukum.\n2. Kenapa bukan A? Mengunggah dokumen internal beserta data pribadi ke media sosial berisiko melanggar kerahasiaan data/UU PDP dan merusak barang bukti investigasi sebelum diverifikasi.",
  },
  {
    id: "cpns26_twk_int_14",
    type: "TWK Integritas",
    category: "Penggunaan Aset & Fasilitas Negara",
    question:
      "Pada akhir pekan, seorang kepala subbagian meminjam mobil dinas berpelat merah untuk keperluan berwisata keluarga ke luar kota sambil mengganti pelat nomornya sementara dengan pelat hitam pribadi. Dari perspektif etika dan integritas ASN, tindakan tersebut melanggar prinsip:",
    options: [
      { id: "a", text: "Disiplin jam kerja saja, selama biaya bahan bakar ditanggung pribadi." },
      { id: "b", text: "Efisiensi anggaran, karena seharusnya ia memakai uang kas kantor untuk menyewa mobil." },
      { id: "c", text: "Kerahasiaan jabatan, karena masyarakat bisa mengenali pejabat tersebut di tempat wisata." },
      { id: "d", text: "Kerja sama tim, karena kendaraan dinas seharusnya digunakan bersama rekan sekantor saat berwisata." },
      { id: "e", text: "Integritas pengelolaan barang milik negara, karena fasilitas dinas hanya untuk kepentingan tugas kedinasan dan manipulasi pelat melanggar hukum." },
    ],
    correct: "e",
    discussion:
      "1. Kendaraan dinas adalah Barang Milik Negara/Daerah (BMN/BMD) yang peruntukannya dibatasi untuk mendukung tugas kedinasan. Menanggung BBM sendiri tidak membenarkan pemakaian aset negara untuk rekreasi pribadi.\n2. Mengganti pelat dinas merah menjadi pelat hitam palsu menambah unsur ketidakjujuran (manipulasi identitas kendaraan) dan melanggar aturan lalu lintas.",
  },
  {
    id: "cpns26_twk_int_15",
    type: "TWK Integritas",
    category: "Penyalahgunaan Data & Rahasia Jabatan",
    question:
      "Seorang pegawai yang bertugas mengelola sistem seleksi pengadaan menerima pesan dari teman kuliahnya yang menanyakan kisaran Harga Perkiraan Sendiri (HPS) rahasia beserta rincian penawaran pesaing sebelum masa pembukaan dokumen. Sikap berintegritas yang harus diambil adalah:",
    options: [
      { id: "a", text: "Memberikan kisaran angka secara kasar saja tanpa mengirim file resmi." },
      { id: "b", text: "Menolak tegas permintaan tersebut, menjaga kerahasiaan dokumen pengadaan, dan mencatat potensi upaya intervensi." },
      { id: "c", text: "Mengirimkan dokumen tersebut kepada seluruh peserta tender agar adil." },
      { id: "d", text: "Menyuruh temannya menghubungi staf lain yang juga memegang akses sistem." },
      { id: "e", text: "Meminta imbalan kecil sebagai bentuk profesionalisme konsultasi." },
    ],
    correct: "b",
    discussion:
      "1. Membocorkan rincian penawaran pesaing atau informasi pengadaan yang bersifat rahasia merusak persaingan usaha sehat dan membuka jalan perbuatan curang/korupsi pengadaan.\n2. Menolak tegas (bukan memberi 'kisaran kasar' seperti opsi A dan bukan melempar ke staf lain seperti opsi D) merupakan manifestasi kewajiban ASN menjaga rahasia jabatan dan integritas proses pengadaan.",
  },
  {
    id: "cpns26_twk_int_16",
    type: "TWK Integritas",
    category: "Faktor Penyebab Korupsi (Fraud Triangle)",
    question:
      "Sebuah unit pelayanan publik sering mengalami pungutan liar di loket manual karena seluruh berkas diperiksa secara tatap muka tanpa antrean transparan, tanpa tarif terpampang jelas, dan tanpa pengawasan atasan. Jika dianalisis dengan teori Fraud Triangle (Donald Cressey), membenahi sistem menjadi layanan daring transparan dengan tarif baku terutama bertujuan menutup unsur:",
    options: [
      { id: "a", text: "Tekanan finansial pribadi pegawai (pressure)." },
      { id: "b", text: "Pembenaran perilaku oleh pelaku (rationalization)." },
      { id: "c", text: "Kesempatan atau celah sistem yang lemah (opportunity)." },
      { id: "d", text: "Latar belakang pendidikan pelaku (competency)." },
      { id: "e", text: "Keserakahan individual semata (greed)." },
    ],
    correct: "c",
    discussion:
      "1. Teori Fraud Triangle (Donald Cressey) menyebut tiga unsur pendorong kecurangan: tekanan (pressure), kesempatan (opportunity), dan rasionalisasi (rationalization).\n2. Digitalisasi layanan, transparansi tarif, dan pengawasan berlapis secara langsung mempersempit ruang gerak atau celah kelemahan kontrol internal, yakni unsur kesempatan (opportunity).",
  },
  {
    id: "cpns26_twk_int_17",
    type: "TWK Integritas",
    category: "Integritas Akademik & Administrasi Kepegawaian",
    question:
      "Dalam proses seleksi jabatan fungsional, seorang kandidat diminta mengunggah bukti karya tulis ilmiah. Ia tergoda menyalin sebagian besar laporan penelitian rekan kerjanya lalu mengganti nama penulisnya karena tenggat waktu tinggal dua jam. Tindakan yang seharusnya dipilih sesuai nilai integritas ASN adalah:",
    options: [
      { id: "a", text: "Mencantumkan nama atasan di urutan pertama agar tim penilai tidak curiga." },
      { id: "b", text: "Menyalin karya rekan tersebut lalu meminta izin secara lisan setelah pengumuman lolos." },
      { id: "c", text: "Mengubah judul dan urutan paragraf karya rekannya agar tidak terdeteksi mesin pemeriksa." },
      { id: "d", text: "Membeli jasa pembuatan karya tulis agar kualitas dokumennya memenuhi standar penilaian." },
      { id: "e", text: "Tetap mengunggah karya sendiri sesuai kemampuan riil meskipun sederhana, atau menunda pengusulan sampai karya orisinalnya siap." },
    ],
    correct: "e",
    discussion:
      "1. Plagiarisme maupun joki karya tulis (opsi B, C, D) melanggar nilai kejujuran, kemandirian, dan etika profesi ASN serta dapat membatalkan kelulusan atau berujung sanksi disiplin berat.\n2. Pilihan E menunjukkan integritas utuh: lebih baik bersikap jujur terhadap kapasitas diri sendiri daripada meraih jabatan lewat kecurangan.",
  },
  {
    id: "cpns26_twk_int_18",
    type: "TWK Integritas",
    category: "LHKPN & Transparansi Penyelenggara Negara",
    question:
      "Kewajiban pelaporan Laporan Harta Kekayaan Penyelenggara Negara (LHKPN) secara periodik kepada KPK pada hakikatnya dirancang sebagai instrumen pencegahan korupsi karena berfungsi untuk:",
    options: [
      { id: "a", text: "Menentukan besaran gaji pokok dan tunjangan kinerja setiap pejabat setiap tahun." },
      { id: "b", text: "Membatasi hak warga negara untuk memiliki tabungan pribadi sebelum menjadi pejabat." },
      { id: "c", text: "Memastikan transparansi profil harta pejabat sehingga lonjakan kekayaan tidak wajar dapat dideteksi dan diuji akuntabilitasnya." },
      { id: "d", text: "Menggantikan kewajiban pembayaran pajak penghasilan tahunan penyelenggara negara." },
      { id: "e", text: "Menjadi syarat tunggal agar penyelenggara negara bebas dari pemeriksaan audit keuangan." },
    ],
    correct: "c",
    discussion:
      "1. LHKPN merupakan instrumen transparansi dan pengawasan preventif agar perkembangan kekayaan penyelenggara negara selama menjabat dapat dibandingkan dengan profil penghasilan sahnya.\n2. LHKPN tidak menggantikan kewajiban pajak (D), tidak menentukan gaji pokok (A), dan tidak memberikan kekebalan terhadap audit (E).",
  },
  {
    id: "cpns26_twk_int_19",
    type: "TWK Integritas",
    category: "Perbuatan Curang dalam Pengadaan (Pasal 7 UU Tipikor)",
    question:
      "Seorang pemborong pembangunan jembatan milik pemerintah daerah sengaja mengurangi ketebalan besi tulangan dari spesifikasi kontrak demi memperbesar keuntungan, sementara pengawas lapangan yang mengetahui hal itu membiarkannya karena sudah menerima uang tutup mulut. Dampak terbesar dari integritas yang runtuh pada kasus ini adalah:",
    options: [
      { id: "a", text: "Sekadar keterlambatan administrasi serah terima dokumen proyek di akhir tahun." },
      { id: "b", text: "Kerugian keuangan negara sekaligus ancaman langsung terhadap keselamatan nyawa masyarakat pengguna jembatan." },
      { id: "c", text: "Penurunan minat kontraktor lokal untuk mengikuti lelang pada tahun anggaran berikutnya saja." },
      { id: "d", text: "Kewajiban mengganti warna cat jembatan agar sesuai dengan standar estetika daerah." },
      { id: "e", text: "Perselisihan internal antara pemborong dan pemasok bahan bangunan tanpa dampak publik." },
    ],
    correct: "b",
    discussion:
      "1. Pengurangan spesifikasi bangunan demi keuntungan pribadi merupakan tindak pidana perbuatan curang dalam pengadaan (Pasal 7 UU Tipikor) yang sekaligus disertai suap terhadap pengawas.\n2. Pada soal TWK HOTS, penting melihat dimensi dampak publik korupsi: korupsi infrastruktur bukan sekadar angka kerugian negara di atas kertas, melainkan secara langsung membahayakan keselamatan warga dan merusak hak publik atas fasilitas layak.",
  },
  {
    id: "cpns26_twk_int_20",
    type: "TWK Integritas",
    category: "Disiplin Waktu & Korupsi Waktu Kerja",
    question:
      "Di sebuah kantor pelayanan, beberapa pegawai terbiasa melakukan presensi kehadiran pagi tepat waktu, lalu meninggalkan kantor berjam-jam untuk urusan bisnis pribadi dan baru kembali menjelang jam pulang untuk presensi sore. Dalam pendidikan antikorupsi, perilaku ini dikritik keras karena:",
    options: [
      { id: "a", text: "Boleh dilakukan karena ASN memiliki kebebasan penuh mengatur aktivitas pribadi di jam kerja." },
      { id: "b", text: "Wajar dilakukan sepanjang target berkas harian masih bisa dialihkan ke pegawai magang." },
      { id: "c", text: "Hanya menjadi masalah apabila atasan langsung kebetulan melakukan inspeksi mendadak." },
      { id: "d", text: "Tidak melanggar integritas selama sistem mesin presensi mencatat kehadiran penuh 100%." },
      { id: "e", text: "Merupakan bentuk korupsi waktu dan pelanggaran amanah gaji yang dibayar dari pajak rakyat serta merugikan kualitas layanan publik." },
    ],
    correct: "e",
    discussion:
      "1. Integritas adalah keselarasan antara pikiran, ucapan, dan perbuatan meskipun tidak ada yang mengawasi. Memanipulasi kehadiran (presensi lalu pergi untuk urusan pribadi) adalah 'korupsi waktu' karena menerima gaji penuh dari uang rakyat tanpa menunaikan kewajiban kerja.\n2. Kenapa bukan D? Kepatuhan formal pada mesin presensi tanpa kehadiran kerja nyata justru memperlihatkan kepura-puraan administratif yang bertolak belakang dengan nilai jujur, disiplin, dan tanggung jawab.",
  },
];
