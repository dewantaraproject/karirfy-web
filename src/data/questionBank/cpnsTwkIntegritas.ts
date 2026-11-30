import type { QuestionItem } from "../../types";
import { CPNS_TWK_INTEGRITAS_EXPANSION } from "./cpnsTwkIntegritasExpansion";

/**
 * Bank soal terverifikasi TWK Integritas & Anti-Korupsi ASN (75 soal HOTS).
 * Dasar hukum terverifikasi:
 * - UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001 (Tipikor: Pasal 2, 3, 4, 7, 8, 9, 12, 12B, 12C, 21)
 * - UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara (Asas Netralitas & BerAKHLAK)
 * - PP No. 94 Tahun 2021 tentang Disiplin PNS & Perpres No. 54 Tahun 2018 (Stranas PK)
 * - 9 Nilai Integritas KPK (Jujur, Disiplin, Tanggung Jawab, Adil, Berani, Peduli, Kerja Keras, Mandiri, Sederhana)
 * - Peraturan KPK tentang Pelaporan Gratifikasi, LHKPN & Pengendalian Benturan Kepentingan
 */
const CPNS_TWK_INTEGRITAS_BASE: QuestionItem[] = [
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
  {
    id: "cpns26_twk_int_21",
    type: "TWK Integritas",
    category: "Nepotisme & Asas Meritokrasi (UU No. 20 Tahun 2023)",
    question:
      "Seorang kepala bidang berencana merekomendasikan keponakannya yang belum memenuhi syarat kompetensi teknis agar langsung diangkat mengisi posisi analis kebijakan strategis dengan alasan lebih mudah diajak bekerja sama. Dalam sistem kepegawaian ASN, tindakan tersebut bertentangan langsung dengan asas:",
    options: [
      { id: "a", text: "Sistem merit yang mensyaratkan pengisian jabatan berdasarkan kualifikasi, kompetensi, dan kinerja secara adil tanpa nepotisme." },
      { id: "b", text: "Desentralisasi fiskal dalam pembagian dana perimbangan pusat dan daerah." },
      { id: "c", text: "Asas praduga tak bersalah dalam pemeriksaan pelanggaran kode etik." },
      { id: "d", text: "Kebebasan berkontrak antara pejabat pembina kepegawaian dan pihak ketiga." },
      { id: "e", text: "Otonomi penuh pimpinan unit untuk menunjuk staf inti tanpa prosedur seleksi." },
    ],
    correct: "a",
    discussion:
      "1. UU No. 20 Tahun 2023 tentang ASN menegaskan bahwa manajemen ASN diselenggarakan berdasarkan sistem merit, yakni kebijakan yang berdasar pada kualifikasi, kompetensi, dan kinerja secara adil serta wajar tanpa diskriminasi atau nepotisme.\n2. Memilih kerabat karena alasan kedekatan pribadi sambil mengabaikan syarat kompetensi merusak kualitas birokrasi dan melanggar asas objektivitas pengisian jabatan.",
  },
  {
    id: "cpns26_twk_int_22",
    type: "TWK Integritas",
    category: "Pungutan Liar & Maladministrasi (UU Pelayanan Publik)",
    question:
      "Seorang petugas kelurahan meminta biaya administrasi sebesar Rp50.000,00 untuk penerbitan surat keterangan domisili padahal peraturan daerah menetapkan layanan tersebut gratis, lalu beralasan uang itu dipakai membeli air minum dan kertas kantor. Penilaian hukum paling tepat terhadap perbuatan tersebut adalah:",
    options: [
      { id: "a", text: "Dapat dibenarkan sepanjang seluruh warga yang datang menyetujuinya secara lisan." },
      { id: "b", text: "Termasuk pungutan liar yang melawan hukum karena tidak memiliki dasar peraturan resmi meskipun alasannya untuk operasional kantor." },
      { id: "c", text: "Bukan pelanggaran integritas karena nilainya relatif kecil dan tidak masuk rekening pribadi." },
      { id: "d", text: "Boleh dilakukan sementara waktu jika anggaran alat tulis kantor belum cair." },
      { id: "e", text: "Dianggap sumbangan sukarela masyarakat apabila petugas memasang kotak sumbangan di loket." },
    ],
    correct: "b",
    discussion:
      "1. Berdasarkan UU No. 25 Tahun 2009 tentang Pelayanan Publik, setiap biaya layanan publik wajib memiliki dasar hukum yang jelas dan diumumkan secara terbuka. Memungut biaya di luar ketentuan resmi merupakan pungutan liar (pungli) sekaligus bentuk penyalahgunaan wewenang.\n2. Alasan kekurangan biaya operasional kantor tidak pernah membenarkan penarikan pungutan ilegal dari warga karena pembiayaan layanan harus melalui mekanisme APBN/APBD yang akuntabel.",
  },
  {
    id: "cpns26_twk_int_23",
    type: "TWK Integritas",
    category: "Manipulasi SPJ & Perjalanan Dinas Fiktif",
    question:
      "Setelah menghadiri rapat koordinasi di luar kota selama dua hari, seorang pegawai diminta staf keuangan menandatangani kuitansi hotel untuk empat malam agar sisa anggarannya bisa digunakan untuk acara makan bersama akhir tahun unit. Sikap berintegritas yang harus diambil pegawai tersebut adalah:",
    options: [
      { id: "a", text: "Menandatangani kuitansi tersebut demi menjaga kekompakan tim di akhir tahun." },
      { id: "b", text: "Menandatangani kuitansi dengan syarat ia tidak ikut menerima bagian dana sisa." },
      { id: "c", text: "Menolak menandatangani kuitansi fiktif, menyerahkan bukti pengeluaran riil dua malam sesuai fakta, dan mengingatkan staf keuangan soal risiko pidana korupsi." },
      { id: "d", text: "Menunda tanda tangan hingga akhir tahun anggaran agar tidak terdeteksi auditor." },
      { id: "e", text: "Meminta pegawai lain menandatangani kuitansi tersebut atas namanya." },
    ],
    correct: "c",
    discussion:
      "1. Penggelembungan (mark-up) atau pemalsuan bukti pertanggungjawaban perjalanan dinas melanggar prinsip akuntabilitas anggaran (at cost) dan masuk kategori perbuatan melawan hukum yang merugikan keuangan negara (Pasal 2/3 atau Pasal 9 UU Tipikor tentang pemalsuan buku/daftar).\n2. Menolak manipulasi SPJ dan mempertanggungjawabkan biaya sesuai bukti riil merupakan wujud konkret nilai jujur, berani, dan tanggung jawab ASN.",
  },
  {
    id: "cpns26_twk_int_24",
    type: "TWK Integritas",
    category: "Kewajiban Menolak & Melapor Honorarium Ganda",
    question:
      "Sebagai narasumber internal yang ditugaskan atas nama jabatan dalam sosialisasi program instansi sendiri, seorang pejabat tetap ditawari amplop honorarium tambahan oleh panitia pelaksana padahal ketentuan standar biaya melarang pembayaran honor narasumber bagi pegawai dari satuan kerja penyelenggara yang sama. Tindakan paling berintegritas adalah:",
    options: [
      { id: "a", text: "Menerima amplop tersebut lalu membagikannya kepada staf pelaksana di bidangnya." },
      { id: "b", text: "Menerima amplop itu sementara waktu sampai ada teguran resmi dari inspektorat." },
      { id: "c", text: "Meminta panitia mengganti amplop uang dengan voucher belanja agar tidak tercatat di kas." },
      { id: "d", text: "Menolak penerimaan honorarium tersebut secara santun dengan menjelaskan larangan standar biaya dan memastikan dana tetap tercatat sah di kas negara." },
      { id: "e", text: "Mengambil sebagian saja sebagai pengganti waktu persiapan materi." },
    ],
    correct: "d",
    discussion:
      "1. Integritas dalam pengelolaan anggaran menuntut kepatuhan pada Standar Biaya Masukan (SBM) dan larangan pembayaran ganda atas tugas yang memang sudah melekat pada jabatan.\n2. Menolak pemberian secara langsung di awal adalah pencegahan korupsi paling efektif; mengalihkan bentuk uang menjadi voucher (C) atau menerimanya lalu dibagikan (A) tetap menyalahi aturan pertanggungjawaban keuangan negara.",
  },
  {
    id: "cpns26_twk_int_25",
    type: "TWK Integritas",
    category: "Perlindungan Pelapor Pelanggaran (Whistleblower)",
    question:
      "Seorang auditor internal menemukan bukti kuat penggelembungan harga pengadaan alat laboratorium yang melibatkan pejabat eselon di instansinya. Ia khawatir mendapat tekanan karier bila melapor terbuka. Mekanisme paling tepat sesuai tata kelola pemerintahan bersih adalah:",
    options: [
      { id: "a", text: "Menyimpan temuan tersebut sampai pejabat yang bersangkutan pensiun agar kariernya aman." },
      { id: "b", text: "Membocorkan dokumen audit mentah melalui akun anonim di forum publik tanpa verifikasi." },
      { id: "c", text: "Menghubungi pejabat tersebut secara pribadi untuk menegosiasikan pengembalian diam-diam." },
      { id: "d", text: "Menghapus temuan dari laporan audit agar hubungan kerja di kantor tetap harmonis." },
      { id: "e", text: "Menyampaikan laporan disertai bukti otentik melalui Whistleblowing System (WBS) resmi instansi/APIP atau KPK yang menjamin kerahasiaan identitas pelapor." },
    ],
    correct: "e",
    discussion:
      "1. Whistleblowing System (WBS) dan kanal pelaporan KPK/APIP dirancang khusus untuk menampung pengaduan dugaan tipikor berbasis bukti sekaligus melindungi kerahasiaan identitas serta hak kepegawaian pelapor beritikad baik.\n2. Membocorkan dokumen mentah ke media sosial (B) melanggar kode etik profesi audit dan dapat menghambat pembuktian hukum, sedangkan menyembunyikan temuan (A, D) bertentangan dengan nilai keberanian dan kejujuran.",
  },
  {
    id: "cpns26_twk_int_26",
    type: "TWK Integritas",
    category: "Integritas Netralitas ASN di Media Sosial Pemilu",
    question:
      "Menjelang pemilihan kepala daerah, seorang ASN aktif mengunggah foto dirinya berpose dengan simbol nomor urut salah satu pasangan calon sambil menuliskan ajakan memilih calon tersebut di akun media sosial pribadinya dengan alasan dilakukan pada hari Minggu di luar jam kantor. Menurut aturan netralitas ASN, tindakan tersebut:",
    options: [
      { id: "a", text: "Tetap melanggar asas netralitas ASN karena kewajiban netral melekat pada status kepegawaian kapan pun dan di ruang digital mana pun." },
      { id: "b", text: "Diperbolehkan sepenuhnya karena dilakukan pada hari libur di luar jam kerja dinas." },
      { id: "c", text: "Sah dilakukan asalkan pegawai tidak mengenakan seragam dinas saat berfoto." },
      { id: "d", text: "Hanya dilarang bagi pejabat eselon tinggi, sedangkan staf pelaksana bebas berkampanye." },
      { id: "e", text: "Tidak menjadi pelanggaran selama akun media sosialnya diatur dalam mode privat." },
    ],
    correct: "a",
    discussion:
      "1. Pasal 2 dan ketentuan netralitas dalam UU No. 20 Tahun 2023 serta SKB Netralitas ASN menegaskan bahwa setiap pegawai ASN wajib bebas dari pengaruh dan intervensi semua golongan dan partai politik, baik di dalam maupun di luar jam kerja, termasuk di media sosial.\n2. ASN tetap memiliki hak pilih di bilik suara, tetapi dilarang mengampanyekan, menyukai secara simbolis bentuk dukungan kampanye, atau mengarahkan pilihan publik kepada peserta pemilu/pilkada.",
  },
  {
    id: "cpns26_twk_int_27",
    type: "TWK Integritas",
    category: "9 Nilai Integritas KPK - Kesederhanaan & Gaya Hidup ASN",
    question:
      "Beberapa pegawai di instansi pelayanan publik kerap memamerkan barang mewah berharga fantastis di media sosial sehingga memicu kecurigaan masyarakat terhadap integritas lembaga. Dalam kerangka 9 nilai antikorupsi KPK, nilai utama yang sedang ditekankan melalui larangan gaya hidup hedonis (flexing) bagi aparatur negara adalah:",
    options: [
      { id: "a", text: "Kemandirian dalam menjalankan proyek pribadi di luar jam kantor." },
      { id: "b", text: "Kesederhanaan untuk menekan dorongan konsumtif yang kerap menjadi pemicu perilaku koruptif serta menjaga empati dan kepercayaan publik." },
      { id: "c", text: "Kompetisi status sosial agar aparatur terlihat lebih bergengsi di depan mitra swasta." },
      { id: "d", text: "Kerahasiaan total atas seluruh harta kekayaan pribadi agar tidak perlu dilaporkan." },
      { id: "e", text: "Kepatuhan formal untuk membatasi akses internet pegawai di lingkungan kerja." },
    ],
    correct: "b",
    discussion:
      "1. Kesederhanaan adalah salah satu dari 9 nilai antikorupsi KPK (jujur, peduli, mandiri, disiplin, tanggung jawab, kerja keras, sederhana, berani, adil). Gaya hidup bersahaja menekan keserakahan (greed) yang menjadi akar perilaku korupsi dalam teori GONE.\n2. Bagi aparatur negara, kesederhanaan juga mencerminkan kepekaan sosial (empati) terhadap masyarakat pembayar pajak dan menjaga marwah institusi publik.",
  },
  {
    id: "cpns26_twk_int_28",
    type: "TWK Integritas",
    category: "Peran Pengawas Internal (APIP) & Zona Integritas WBK/WBBM",
    question:
      "Sebuah kantor pelayanan mengejar predikat Wilayah Bebas dari Korupsi (WBK), tetapi pimpinan unit hanya memasang spanduk antikorupsi dan mempercepat proses hanya ketika tim penilai datang melakukan survei. Kelemahan mendasar dari pendekatan tersebut dalam pembangunan Zona Integritas adalah:",
    options: [
      { id: "a", text: "Kurangnya biaya publikasi media sosial untuk mempromosikan penghargaan unit." },
      { id: "b", text: "Terlalu banyak pegawai yang terlibat dalam penyusunan SOP pelayanan." },
      { id: "c", text: "Integritas direduksi menjadi pencitraan seremonial tanpa reformasi sistem pengendalian, transparansi layanan, dan perubahan budaya kerja nyata." },
      { id: "d", text: "Pelayanan publik seharusnya tidak memerlukan standar waktu tunggu yang terukur." },
      { id: "e", text: "Predikat WBK hanya ditentukan oleh keindahan gedung dan ruang tunggu kantor." },
    ],
    correct: "c",
    discussion:
      "1. Pembangunan Zona Integritas menuju WBK/WBBM mensyaratkan perubahan substantif pada 6 area pengungkit (manajemen perubahan, tata laksana, SDM, akuntabilitas, pengawasan, dan kualitas pelayanan publik), bukan sekadar simbolik saat penilaian.\n2. Pelayanan yang hanya rapi saat diawasi menunjukkan belum terbentuknya budaya integritas yang konsisten di lingkungan birokrasi.",
  },
  {
    id: "cpns26_twk_int_29",
    type: "TWK Integritas",
    category: "Suap Aktif vs Suap Pasif (UU Tipikor)",
    question:
      "Seorang kontraktor secara sengaja menyerahkan sejumlah uang kepada pejabat pembuat komitmen agar perusahaannya dimenangkan dalam lelang proyek perbaikan jalan, dan pejabat tersebut menyetujui serta menerima uangnya. Dalam UU Pemberantasan Tipikor, pihak yang dapat dipidana adalah:",
    options: [
      { id: "a", text: "Hanya pejabat penerima uang karena ia berstatus sebagai penyelenggara negara." },
      { id: "b", text: "Hanya kontraktor pemberi uang karena ia yang berinisiatif menawarkan suap." },
      { id: "c", text: "Tidak satu pun apabila kualitas jalan yang dikerjakan nantinya memenuhi spesifikasi." },
      { id: "d", text: "Baik pemberi suap (suap aktif) maupun pejabat penerima suap (suap pasif) sama-sama dijerat pidana korupsi." },
      { id: "e", text: "Hanya panitia lelang secara administratif tanpa menjerat direktur perusahaan." },
    ],
    correct: "d",
    discussion:
      "1. UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001 menjerat kedua belah pihak dalam transaksi suap: Pasal 5 ayat (1) dan Pasal 13 menjerat pemberi suap (suap aktif), sedangkan Pasal 5 ayat (2), Pasal 11, dan Pasal 12 huruf a/b menjerat pegawai negeri/penyelenggara negara penerima suap (suap pasif).\n2. Kualitas fisik proyek yang dikerjakan tidak menghapus tindak pidana suap yang telah terjadi dalam proses pemenangan tender.",
  },
  {
    id: "cpns26_twk_int_30",
    type: "TWK Integritas",
    category: "Kewajiban Menjaga Kerahasiaan Soal & Dokumen Seleksi",
    question:
      "Rina bertugas membantu tim teknis mencetak dan memverifikasi dokumen penting hasil penilaian seleksi bantuan beasiswa daerah yang belum diumumkan resmi. Seorang kerabat dekat menelepon dan mendesak Rina memberi tahu bocoran status kelulusan anaknya lebih awal. Sikap yang mencerminkan integritas profesi adalah:",
    options: [
      { id: "a", text: "Memberi tahu secara lisan saja tanpa mengirim tangkapan layar supaya tidak meninggalkan jejak." },
      { id: "b", text: "Memberi petunjuk samar apakah anaknya perlu menyiapkan berkas daftar ulang atau tidak." },
      { id: "c", text: "Menyerahkan ponselnya kepada rekan lain untuk membacakan hasilnya ke kerabat tersebut." },
      { id: "d", text: "Menolak memberi tahu karena takut ketahuan atasan, tetapi berjanji memberi bocoran pada seleksi berikutnya." },
      { id: "e", text: "Menolak permintaan secara tegas dan sopan, menjaga kerahasiaan data sampai pengumuman resmi, serta mengarahkan kerabat memantau portal resmi instansi." },
    ],
    correct: "e",
    discussion:
      "1. Membocorkan rahasia jabatan atau informasi seleksi yang belum dipublikasikan melanggar sumpah/janji ASN serta asas keadilan dan kesetaraan akses informasi bagi seluruh peserta.\n2. Memberi petunjuk samar (B) atau bocoran lisan tanpa jejak (A) tetap termasuk pelanggaran integritas dan penyalahgunaan akses data internal.",
  },
  {
    id: "cpns26_twk_int_31",
    type: "TWK Integritas",
    category: "Sanksi Disiplin PNS & Tanggung Jawab Atasan (PP No. 94 Tahun 2021)",
    question:
      "Seorang pejabat pengawas mengetahui bahwa salah satu bawahannya tidak masuk kerja tanpa alasan sah selama 12 hari kerja kumulatif dalam setahun, namun ia sengaja membiarkannya tanpa pemanggilan pemeriksaan karena merasa sungkan. Berdasarkan prinsip PP No. 94 Tahun 2021 tentang Disiplin PNS, sikap atasan tersebut:",
    options: [
      { id: "a", text: "Melanggar kewajiban penegakan disiplin sehingga atasan tersebut juga dapat dijatuhi hukuman disiplin karena membiarkan pelanggaran bawahannya." },
      { id: "b", text: "Merupakan bentuk empati kepemimpinan yang dianjurkan agar tim tidak tertekan." },
      { id: "c", text: "Sepenuhnya menjadi tanggung jawab bagian SDM pusat sehingga atasan langsung tidak berwenang menegur." },
      { id: "d", text: "Diperbolehkan sepanjang bawahan tersebut menyelesaikan tugasnya dari rumah secara informal." },
      { id: "e", text: "Hanya perlu dicatat tanpa sanksi bila jumlah mangkir belum mencapai 30 hari berturut-turut." },
    ],
    correct: "a",
    discussion:
      "1. PP No. 94 Tahun 2021 mewajibkan atasan langsung memeriksa dan menjatuhkan hukuman disiplin sesuai kewenangannya. Atasan yang tidak menjatuhkan hukuman disiplin terhadap PNS yang terbukti melanggar dapat dikenai hukuman disiplin yang lebih berat.\n2. Integritas kepemimpinan menuntut ketegasan yang adil: membiarkan pelanggaran disiplin karena rasa sungkan merusak rasa keadilan bagi pegawai lain yang taat aturan.",
  },
  {
    id: "cpns26_twk_int_32",
    type: "TWK Integritas",
    category: "Pemalsuan Buku/Daftar Administrasi (Pasal 9 UU Tipikor)",
    question:
      "Untuk menutupi selisih stok obat di gudang dinas kesehatan yang telah ia jual secara ilegal, seorang pengelola barang sengaja mengubah angka catatan kartu stok dan laporan inventaris tahunan. Selain penggelapan, perbuatan mengubah catatan administrasi dinas tersebut secara khusus dijerat dalam UU Tipikor sebagai:",
    options: [
      { id: "a", text: "Kesalahan ketik administratif yang cukup diperbaiki dengan berita acara koreksi." },
      { id: "b", text: "Pemalsuan buku atau daftar khusus untuk pemeriksaan administrasi (Pasal 9 UU Tipikor)." },
      { id: "c", text: "Kelalaian pencatatan stok biasa tanpa unsur kesengajaan." },
      { id: "d", text: "Pelanggaran hak cipta dokumen instansi pemerintah." },
      { id: "e", text: "Sengketa perdata antara pengelola gudang dan pemasok obat." },
    ],
    correct: "b",
    discussion:
      "1. Pasal 9 UU No. 20 Tahun 2001 secara tegas memidana pegawai negeri atau orang selain pegawai negeri yang diberi tugas menjalankan jabatan umum apabila dengan sengaja memalsu buku-buku atau daftar-daftar yang khusus untuk pemeriksaan administrasi.\n2. Kejujuran pencatatan data inventaris dan keuangan adalah fondasi akuntabilitas aset negara; memanipulasinya untuk menutupi penyimpangan adalah kejahatan jabatan yang serius.",
  },
  {
    id: "cpns26_twk_int_33",
    type: "TWK Integritas",
    category: "Konflik Kepentingan pada Pekerjaan Sampingan ASN",
    question:
      "Seorang analis perizinan lingkungan di dinas daerah membuka jasa konsultansi penyusunan dokumen AMDAL bagi perusahaan swasta yang kelak berkas izinnya dinilai oleh dinas tempatnya bekerja. Masalah integritas utama dari praktik tersebut adalah:",
    options: [
      { id: "a", text: "Pegawai tidak diperbolehkan memiliki pengetahuan teknis tentang penyusunan AMDAL." },
      { id: "b", text: "Tarif jasa konsultansi yang dipatok pegawai mungkin lebih murah dari konsultan lain." },
      { id: "c", text: "Timbul benturan kepentingan serius karena pegawai berperan ganda sebagai pembuat dokumen sekaligus pihak di instansi pemberi persetujuan izin." },
      { id: "d", text: "Tidak ada masalah selama konsultansi dilakukan menggunakan laptop pribadi di malam hari." },
      { id: "e", text: "Hanya bermasalah apabila perusahaan klien tersebut gagal memenuhi syarat teknis." },
    ],
    correct: "c",
    discussion:
      "1. Benturan kepentingan terjadi ketika kepentingan pribadi/finansial seorang pejabat dapat memengaruhi objektivitas dan kualitas keputusan publik yang menjadi kewenangan instansinya.\n2. Menjadi konsultan bagi pihak yang izinnya dinilai oleh dinas sendiri menciptakan konflik peran langsung (regulator merangkap konsultan) yang membuka celah suap, perlakuan istimewa, dan rusaknya kualitas pengawasan lingkungan.",
  },
  {
    id: "cpns26_twk_int_34",
    type: "TWK Integritas",
    category: "Akuntabilitas Kinerja & Larangan Manipulasi Data Capaian",
    question:
      "Menjelang evaluasi kinerja triwulanan, seorang ketua tim mengusulkan agar data jumlah penerima manfaat pelatihan UMKM dinaikkan 25% dari realisasi sebenarnya supaya serapan dan indikator kinerja unit terlihat mencapai target 100%. Respons paling tepat sebagai anggota tim adalah:",
    options: [
      { id: "a", text: "Menyetujui usulan itu agar seluruh anggota tim tetap menerima tunjangan kinerja penuh." },
      { id: "b", text: "Mencatat angka realisasi asli di buku pribadi tetapi tetap mengirim angka yang sudah dinaikkan ke pimpinan." },
      { id: "c", text: "Meminta ketua tim saja yang menandatangani laporan tersebut supaya risiko tidak mengenai anggota." },
      { id: "d", text: "Menolak manipulasi data, melaporkan capaian sesuai bukti kehadiran riil beserta analisis kendala dan rencana perbaikan konkret agar evaluasi pimpinan akurat." },
      { id: "e", text: "Mengurangi target di dokumen perencanaan secara sepihak tanpa persetujuan pimpinan." },
    ],
    correct: "d",
    discussion:
      "1. Laporan kinerja yang jujur berbasis data riil sangat penting karena menjadi dasar pengambilan keputusan anggaran dan kebijakan publik berikutnya. Manipulasi data kinerja menipu pimpinan sekaligus merugikan masyarakat penerima manfaat.\n2. Menyertakan analisis kendala dan langkah perbaikan menunjukkan kombinasi nilai kejujuran, akuntabilitas, dan tanggung jawab profesional.",
  },
  {
    id: "cpns26_twk_int_35",
    type: "TWK Integritas",
    category: "Gratifikasi dalam Bentuk Fasilitas & Diskon Khusus Rekanan",
    question:
      "Sebuah hotel yang sering digunakan untuk rapat resmi kementerian menawarkan potongan harga kamar 70% khusus bagi pejabat pengadaan dan keluarganya saat liburan pribadi, padahal promo tersebut tidak tersedia bagi masyarakat umum. Sikap paling tepat sesuai etika antikorupsi adalah:",
    options: [
      { id: "a", text: "Menerima tawaran karena masih membayar 30% sehingga bukan pemberian cuma-cuma." },
      { id: "b", text: "Menerima promo tersebut dengan menggunakan nama anggota keluarga saat pemesanan." },
      { id: "c", text: "Menerima fasilitas itu lalu memuji kualitas hotel tersebut di rapat penentuan lokasi berikutnya." },
      { id: "d", text: "Menyetujui diskon tersebut asalkan tidak disertai pemberian uang tunai." },
      { id: "e", text: "Menolak diskon khusus tersebut karena fasilitas potongan harga yang diberikan terkait jabatan termasuk kategori gratifikasi yang berpotensi menimbulkan benturan kepentingan." },
    ],
    correct: "e",
    discussion:
      "1. Penjelasan Pasal 12B UU No. 20 Tahun 2001 mendefinisikan gratifikasi dalam arti luas: meliputi uang, barang, rabat (diskon), komisi, pinjaman tanpa bunga, tiket perjalanan, fasilitas penginapan, perjalanan wisata, dan fasilitas lainnya.\n2. Diskon khusus yang tidak berlaku umum dan diberikan oleh rekanan terkait jabatan wajib ditolak demi menjaga objektivitas pemilihan penyedia di masa mendatang.",
  },
  {
    id: "cpns26_twk_int_36",
    type: "TWK Integritas",
    category: "Teori GONE dalam Pencegahan Korupsi",
    question:
      "Dalam teori GONE yang dikemukakan Jack Bologna (Greed, Opportunity, Need, Exposure), sebuah instansi memperketat audit digital transaksi, memisahkan fungsi pembuat komitmen dan bendahara, serta menerapkan sanksi tegas yang dipublikasikan secara berkala kepada pegawai. Langkah tersebut terutama ditujukan untuk menutup faktor:",
    options: [
      { id: "a", text: "Opportunity (kesempatan) melalui pemisahan kewenangan dan audit, serta Exposure (pengungkapan/konsekuensi hukuman) agar timbul efek jera." },
      { id: "b", text: "Need (kebutuhan dasar) karena langsung menaikkan gaji pokok seluruh aparatur." },
      { id: "c", text: "Greed (keserakahan) semata tanpa mengubah kelemahan tata kelola prosedur." },
      { id: "d", text: "Faktor eksternal pasar swasta yang tidak berhubungan dengan kontrol internal." },
      { id: "e", text: "Kebebasan diskresi pejabat dalam mengambil keputusan darurat di lapangan." },
    ],
    correct: "a",
    discussion:
      "1. Dalam teori GONE, Greed (keserakahan) dan Need (kebutuhan) bersifat individual, sedangkan Opportunity (peluang akibat lemahnya sistem kontrol) dan Exposure (rendahnya risiko terbongkar dan lemahnya efek jera sanksi) bersifat organisasional.\n2. Pemisahan tugas (segregation of duties) dan audit digital menutup Opportunity, sedangkan penegakan sanksi tegas yang konsisten memperkuat Exposure.",
  },
  {
    id: "cpns26_twk_int_37",
    type: "TWK Integritas",
    category: "Keadilan Layanan Tanpa Jalur Orang Dalam",
    question:
      "Saat antrean pengurusan dokumen kependudukan sedang panjang, seorang kenalan lama datang langsung ke balik meja Anda sambil menyelipkan map berkasnya agar diproses lebih dulu dibanding warga lain yang sudah mengantre sejak pagi. Tindakan yang paling mencerminkan nilai keadilan dan integritas adalah:",
    options: [
      { id: "a", text: "Memproses berkas kenalan tersebut diam-diam di sela-sela waktu istirahat sebelum giliran antrean berikutnya." },
      { id: "b", text: "Menolak permintaan mendahului antrean secara ramah namun tegas, menjelaskan aturan antrean yang berlaku adil bagi semua warga, dan mengarahkannya mengambil nomor antrean sesuai prosedur." },
      { id: "c", text: "Meminta rekan di loket sebelah memproses berkas kenalan tersebut agar bukan Anda yang terlihat melanggar." },
      { id: "d", text: "Memproses lebih dulu asalkan kenalan tersebut tidak memberi imbalan uang apa pun." },
      { id: "e", text: "Menolak membantu sama sekali bahkan menolak menjelaskan prosedur pengurusan berkas kepadanya." },
    ],
    correct: "b",
    discussion:
      "1. Layanan publik yang berintegritas berdiri di atas asas persamaan perlakuan dan non-diskriminasi (UU No. 25 Tahun 2009). Memprioritaskan kenalan ('jalur orang dalam') tetap merupakan bentuk penyalahgunaan wewenang meski tanpa imbalan uang.\n2. Menolak secara santun sambil tetap memberikan panduan prosedur antrean yang benar menjaga sekaligus keadilan dan kualitas pelayanan.",
  },
  {
    id: "cpns26_twk_int_38",
    type: "TWK Integritas",
    category: "Pengadaan Barang/Jasa - Pengaturan Spesifikasi Mengarah ke Merk Tertentu",
    question:
      "Dalam menyusun dokumen spesifikasi teknis pengadaan laptop kantor, seorang pejabat sengaja menuliskan rincian teknis yang sangat sempit sehingga hanya cocok dengan satu merek milik kenalan distributornya, padahal perangkat setara dari merek lain mampu memenuhi kebutuhan kerja dengan harga lebih hemat. Tindakan tersebut mencederai prinsip pengadaan pemerintah yaitu:",
    options: [
      { id: "a", text: "Prinsip kerahasiaan tunggal untuk mempercepat penunjukan langsung." },
      { id: "b", text: "Prinsip efisiensi semata tanpa memperhatikan kualitas barang." },
      { id: "c", text: "Prinsip bersaing, terbuka, adil, dan akuntabel karena spesifikasi diarahkan (directed specification) untuk menutup persaingan usaha sehat." },
      { id: "d", text: "Prinsip kearifan lokal yang hanya berlaku di instansi pemerintah daerah." },
      { id: "e", text: "Prinsip sentralisasi penuh pengadaan di luar sistem katalog elektronik." },
    ],
    correct: "c",
    discussion:
      "1. Perpres Pengadaan Barang/Jasa Pemerintah menetapkan prinsip efisien, efektif, transparan, terbuka, bersaing, adil, dan akuntabel. Mengarahkan spesifikasi ke satu penyedia tertentu merupakan modus klasik korupsi pengadaan dan persekongkolan tender.\n2. Spesifikasi teknis seharusnya disusun berdasarkan kebutuhan fungsional dan kinerja objektif agar berbagai penyedia yang memenuhi standar dapat bersaing secara sehat.",
  },
  {
    id: "cpns26_twk_int_39",
    type: "TWK Integritas",
    category: "Kepatuhan Tindak Lanjut Rekomendasi Audit BPK",
    question:
      "Hasil pemeriksaan Badan Pemeriksa Keuangan (BPK) menemukan kelebihan pembayaran kontrak proyek sebesar Rp120.000.000,00 pada sebuah dinas dan merekomendasikan penyetoran kembali ke kas daerah dalam batas waktu 60 hari. Wujud akuntabilitas dan integritas instansi yang tepat adalah:",
    options: [
      { id: "a", text: "Mengabaikan rekomendasi selama opini laporan keuangan instansi masih berstatus wajar." },
      { id: "b", text: "Membuat berita acara penagihan formalitas tanpa benar-benar menagih kelebihan bayar dari rekanan." },
      { id: "c", text: "Menutup kelebihan pembayaran tersebut menggunakan dana kegiatan lain pada tahun anggaran berikutnya." },
      { id: "d", text: "Menindaklanjuti rekomendasi secara transparan dalam 60 hari dengan menagih penyedia untuk menyetor kelebihan bayar ke kas daerah serta membenahi sistem verifikasi pembayaran." },
      { id: "e", text: "Menyimpan laporan hasil pemeriksaan tersebut sebagai dokumen rahasia agar tidak diketahui inspektorat." },
    ],
    correct: "d",
    discussion:
      "1. Berdasarkan Pasal 20 UU No. 15 Tahun 2004 tentang Pemeriksaan Pengelolaan dan Tanggung Jawab Keuangan Negara, pejabat wajib menindaklanjuti rekomendasi laporan hasil pemeriksaan BPK selambat-lambatnya 60 hari setelah laporan diterima.\n2. Menagih penyedia secara nyata untuk disetor ke kas daerah dan memperbaiki kontrol internal menunjukkan akuntabilitas publik yang sejati, bukan sekadar formalitas administratif.",
  },
  {
    id: "cpns26_twk_int_40",
    type: "TWK Integritas",
    category: "Integritas Moral Saat Menghadapi Perintah Atasan yang Melawan Hukum",
    question:
      "Atasan langsung memerintahkan Anda secara lisan untuk meloloskan verifikasi berkas pencairan hibah sebuah yayasan yang jelas-jelas belum melampirkan laporan pertanggungjawaban tahun sebelumnya, dengan alasan yayasan itu dekat dengan tokoh berpengaruh. Sikap berintegritas paling tepat adalah:",
    options: [
      { id: "a", text: "Langsung meloloskan berkas demi menjaga loyalitas mutlak kepada atasan langsung." },
      { id: "b", text: "Meloloskan berkas lalu diam-diam mengundurkan diri dari tim verifikasi keesokan harinya." },
      { id: "c", text: "Memarahi atasan di depan pegawai lain agar semua orang tahu ia melanggar aturan." },
      { id: "d", text: "Membiarkan berkas menumpuk di laci tanpa memberi jawaban resmi kepada atasan maupun pemohon." },
      { id: "e", text: "Menolak secara santun namun tegas dengan menunjukkan dasar aturan kelengkapan hibah, menyampaikan catatan verifikasi tertulis secara objektif, dan melapor berjenjang bila tekanan berlanjut." },
    ],
    correct: "e",
    discussion:
      "1. Loyalitas ASN dalam nilai BerAKHLAK adalah loyalitas kepada Pancasila, UUD NRI 1945, NKRI, dan pemerintahan yang sah berdasarkan peraturan perundang-undangan, bukan ketaatan buta terhadap perintah yang melanggar hukum.\n2. Menolak secara profesional dengan landasan regulasi dan dokumentasi tertulis melindungi keuangan negara sekaligus memberikan perlindungan hukum bagi pegawai bila terjadi audit di kemudian hari.",
  },
];

export const CPNS_TWK_INTEGRITAS_QUESTIONS: QuestionItem[] = [
  ...CPNS_TWK_INTEGRITAS_BASE,
  ...CPNS_TWK_INTEGRITAS_EXPANSION,
];
