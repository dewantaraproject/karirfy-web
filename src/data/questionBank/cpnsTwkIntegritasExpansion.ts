import type { QuestionItem } from "../../types";

/**
 * Ekspansi Wave 3 TWK Integritas & Anti-Korupsi ASN (35 soal HOTS: cpns26_twk_int_41 s.d. 75).
 * Melengkapi bank TWK Integritas dari 40 -> 75 soal (100% target ideal CPNS SKD).
 * Distribusi kunci exact 7/7/7/7/7 (A-E), bebas em/en dash, berbasis regulasi sah Indonesia.
 */
export const CPNS_TWK_INTEGRITAS_EXPANSION: QuestionItem[] = [
  {
    id: "cpns26_twk_int_41",
    type: "TWK Integritas",
    category: "Penggelapan dalam Jabatan (Pasal 8 UU Tipikor)",
    question:
      "Seorang bendahara pengeluaran pembantu secara diam-diam meminjam uang persediaan kas instansi sebesar Rp25.000.000,00 untuk menalangi kebutuhan pribadi keluarganya dan berencana mengembalikannya sebelum akhir bulan. Meskipun ia berniat mengembalikan dana tersebut, perbuatan itu dalam UU No. 20 Tahun 2001 dikualifikasikan sebagai:",
    options: [
      { id: "a", text: "Penggelapan dalam jabatan berdasarkan Pasal 8 UU Tipikor karena uang kas negara digunakan untuk kepentingan pribadi tanpa hak." },
      { id: "b", text: "Pelanggaran administrasi ringan yang otomatis selesai jika uang dikembalikan sebelum pemeriksaan BPK." },
      { id: "c", text: "Utang piutang perdata biasa antara bendahara dan satuan kerja selama ada catatan kuitansi internal." },
      { id: "d", text: "Tindakan diskresi keuangan yang dapat dibenarkan apabila atasan langsung belum mengetahui." },
      { id: "e", text: "Gratifikasi internal yang hanya perlu dilaporkan melalui Unit Pengendalian Gratifikasi." },
    ],
    correct: "a",
    discussion:
      "1. Pasal 8 UU No. 20 Tahun 2001 mengancam pidana bagi pegawai negeri atau orang selain pegawai negeri yang ditugaskan menjalankan jabatan umum yang dengan sengaja menggelapkan uang atau surat berharga yang disimpan karena jabatannya.\n2. Sesuai Pasal 4 UU No. 31 Tahun 1999, pengembalian kerugian keuangan negara tidak menghapus dipidananya pelaku tindak pidana korupsi.",
  },
  {
    id: "cpns26_twk_int_42",
    type: "TWK Integritas",
    category: "Pemalsuan Buku & Daftar Pemeriksaan Administrasi (Pasal 9)",
    question:
      "Untuk menutupi ketidaksesuaian realisasi belanja bahan bakar kendaraan dinas, seorang petugas logistik mengubah angka kilometer dan tanggal faktur pada buku pencatatan resmi instansi sebelum diserahkan kepada auditor internal. Perbuatan tersebut secara khusus memenuhi unsur tindak pidana korupsi berupa:",
    options: [
      { id: "a", text: "Pemerasan dalam jabatan karena memaksa penyedia SPBU menerbitkan nota tambahan." },
      { id: "b", text: "Benturan kepentingan dalam pengadaan barang dan jasa pemerintah." },
      { id: "c", text: "Pemalsuan buku atau daftar khusus untuk pemeriksaan administrasi sesuai Pasal 9 UU Tipikor." },
      { id: "d", text: "Perbuatan curang pemborong dalam proyek pembangunan fisik sebagaimana Pasal 7 UU Tipikor." },
      { id: "e", text: "Penerimaan hadiah yang berhubungan dengan kekuasaan jabatan sebagaimana Pasal 11 UU Tipikor." },
    ],
    correct: "c",
    discussion:
      "1. Pasal 9 UU No. 20 Tahun 2001 secara tegas mengatur pidana bagi pegawai negeri yang dengan sengaja memalsu buku-buku atau daftar-daftar khusus untuk pemeriksaan administrasi.\n2. Memanipulasi catatan operasional dan faktur untuk mengelabui audit melanggar kejujuran dan akuntabilitas pengelolaan keuangan negara.",
  },
  {
    id: "cpns26_twk_int_43",
    type: "TWK Integritas",
    category: "Kewajiban Pelaporan LHKPN bagi Penyelenggara Negara",
    question:
      "Seorang pejabat eselon II baru saja dilantik menduduki jabatan strategis pengelola anggaran, namun menunda penyampaian Laporan Harta Kekayaan Penyelenggara Negara (LHKPN) dengan alasan seluruh asetnya merupakan warisan keluarga sebelum menjadi ASN. Penilaian paling tepat atas sikap tersebut adalah:",
    options: [
      { id: "a", text: "Dapat dibenarkan karena harta warisan sebelum menjabat tidak berkaitan dengan penghasilan negara." },
      { id: "b", text: "Cukup melaporkan rekening gaji saja agar privasi keluarga besar tetap terjaga." },
      { id: "c", text: "Pelaporan LHKPN bersifat sukarela dan hanya diminta jika ada dugaan laporan masyarakat." },
      { id: "d", text: "Harta warisan baru wajib dilaporkan setelah pejabat tersebut menjabat minimal lima tahun." },
      { id: "e", text: "Keliru, karena UU No. 28 Tahun 1999 dan Peraturan KPK mewajibkan penyelenggara negara melaporkan seluruh harta kekayaan secara jujur dan berkala termasuk aset warisan." },
    ],
    correct: "e",
    discussion:
      "1. UU No. 28 Tahun 1999 tentang Penyelenggara Negara yang Bersih dan Bebas dari KKN serta Peraturan KPK tentang LHKPN mewajibkan pejabat wajib lapor menyampaikan seluruh harta kekayaan beserta asal-usulnya (termasuk warisan/hibah) saat awal menjabat, periodik tahunan, dan akhir menjabat.\n2. Transparansi aset awal justru melindungi pejabat berintegritas karena menjadi garis dasar pembanding bila muncul tuduhan penambahan kekayaan tidak wajar.",
  },
  {
    id: "cpns26_twk_int_44",
    type: "TWK Integritas",
    category: "Netralitas ASN dalam Pemilu & Pilkada (UU ASN No. 20 Tahun 2023)",
    question:
      "Menjelang pemilihan kepala daerah, seorang ASN aktif menggunakan akun media sosial pribadinya di luar jam kerja untuk mengunggah foto berpose bersama salah satu pasangan calon disertai ajakan memilih pasangan tersebut. Menurut ketentuan netralitas ASN dalam UU No. 20 Tahun 2023 dan peraturan terkait, tindakan tersebut:",
    options: [
      { id: "a", text: "Diperbolehkan sepenuhnya selama dilakukan di luar jam kantor dan tidak memakai seragam dinas." },
      { id: "b", text: "Melanggar asas netralitas ASN karena pegawai ASN dilarang memberikan dukungan terbuka atau berkampanye bagi calon peserta pemilu/pilkada." },
      { id: "c", text: "Hanya melanggar etika apabila unggahan tersebut dipromosikan memakai anggaran kantor." },
      { id: "d", text: "Dibenarkan sebagai wujud hak pilih warga negara asalkan kolom komentar dimatikan." },
      { id: "e", text: "Tidak melanggar aturan selama pasangan calon tersebut merupakan petahana di daerah tempat ia bertugas." },
    ],
    correct: "b",
    discussion:
      "1. Pasal 2 dan Pasal 9 ayat (2) UU No. 20 Tahun 2023 menegaskan pegawai ASN harus bebas dari pengaruh dan intervensi semua golongan dan partai politik, serta dilarang menunjukkan keberpihakan publik dalam pemilu/pilkada baik di dalam maupun di luar jam kerja.\n2. Hak pilih ASN tetap dijamin di bilik suara secara rahasia, namun ekspresi dukungan terbuka di ruang publik atau media sosial merusak kepercayaan publik atas imparsialitas birokrasi.",
  },
  {
    id: "cpns26_twk_int_45",
    type: "TWK Integritas",
    category: "Pengendalian Benturan Kepentingan dalam Rekrutmen",
    question:
      "Anda ditunjuk menjadi anggota panitia seleksi penerimaan pegawai non-ASN pada instansi Anda. Saat memeriksa berkas administrasi, Anda mengetahui salah satu pelamar adalah adik kandung Anda sendiri yang memenuhi persyaratan dasar. Langkah berintegritas yang paling tepat adalah:",
    options: [
      { id: "a", text: "Tetap ikut menilai dengan berjanji di dalam hati akan bersikap sangat ketat kepadanya." },
      { id: "b", text: "Meminta adik Anda mengundurkan diri dari seleksi agar nama baik Anda tidak tercoreng." },
      { id: "c", text: "Tetap menilai tanpa memberi tahu ketua panitia agar tidak menimbulkan kecurigaan rekan lain." },
      { id: "d", text: "Segera mendeklarasikan hubungan kekerabatan secara tertulis kepada ketua panitia dan mengajukan pengunduran diri dari penilaian terhadap pelamar terkait." },
      { id: "e", text: "Memberi nilai maksimal di tahap administrasi lalu menyerahkan penilaian wawancara ke rekan lain." },
    ],
    correct: "d",
    discussion:
      "1. Penanganan benturan kepentingan (conflict of interest) yang baku mensyaratkan dua hal: deklarasi transparan (disclosure) kepada pimpinan/ketua panitia dan penarikan diri (recusal) dari proses penilaian atau pengambilan keputusan yang melibatkan pihak terafiliasi.\n2. Meminta adik mundur tanpa dasar hukum justru melanggar hak warga negara yang memenuhi syarat; yang harus ditarik adalah kewenangan penilai yang berpotensi bias.",
  },
  {
    id: "cpns26_twk_int_46",
    type: "TWK Integritas",
    category: "Tindak Pidana Perbuatan Curang dalam Pengadaan (Pasal 7)",
    question:
      "Seorang pengawas proyek pembangunan gedung sekolah milik pemerintah sengaja membiarkan kontraktor mengurangi spesifikasi diameter besi tulangan di bawah kontrak demi mempercepat pencairan termin dan menerima imbalan uang. Dalam klasifikasi 30 bentuk tipikor, perbuatan pengawas tersebut erat kaitannya dengan:",
    options: [
      { id: "a", text: "Gratifikasi rutin yang dikecualikan dari pelaporan KPK." },
      { id: "b", text: "Perbuatan curang yang membahayakan keselamatan umum dan menerima suap dalam pengawasan proyek (Pasal 7 & Pasal 12 UU Tipikor)." },
      { id: "c", text: "Kelalaian teknis konstruksi murni yang hanya diselesaikan lewat denda keterlambatan proyek." },
      { id: "d", text: "Pelanggaran kode etik profesi arsitek tanpa unsur kerugian negara." },
      { id: "e", text: "Diskresi percepatan serapan anggaran akhir tahun." },
    ],
    correct: "b",
    discussion:
      "1. Pasal 7 ayat (1) huruf b UU No. 20 Tahun 2001 memidana setiap orang yang bertugas mengawasi pembangunan yang sengaja membiarkan perbuatan curang kontraktor yang dapat membahayakan keamanan orang atau barang, diperberat dengan unsur suap (Pasal 12).\n2. Integritas pengawasan proyek publik menyangkut nyawa dan keselamatan warga (siswa dan guru), bukan sekadar angka kontrak.",
  },
  {
    id: "cpns26_twk_int_47",
    type: "TWK Integritas",
    category: "Nilai Integritas KPK - Kemandirian & Kerja Keras",
    question:
      "Seorang analis kebijakan muda mendapat tugas menyusun naskah kajian teknis pertama kalinya dengan tenggat dua minggu. Rekan senior menawarkan untuk menyalin hampir seluruh laporan daerah lain dan mengganti nama kabupatennya saja agar cepat selesai. Sikap yang mencerminkan nilai integritas mandiri dan kerja keras adalah:",
    options: [
      { id: "a", text: "Menggunakan laporan daerah lain tersebut utuh karena substansi masalahnya dianggap serupa." },
      { id: "b", text: "Menyerahkan pekerjaan kepada konsultan pribadi di luar kantor memakai dana taktis unit." },
      { id: "c", text: "Meminta atasan memindahkan tugas tersebut kepada pegawai yang lebih senior agar hasilnya cepat." },
      { id: "d", text: "Mengumpulkan data primer daerah sendiri, menyusun kerangka analisis secara mandiri, memakai studi daerah lain sebatas pembanding dengan sitasi jujur, dan berkonsultasi metodologi saat diperlukan." },
      { id: "e", text: "Menunda pengerjaan hingga hari terakhir lalu menyusun ringkasan singkat satu halaman." },
    ],
    correct: "d",
    discussion:
      "1. Dalam 9 Nilai Integritas KPK, kemandirian berarti tidak bergantung pada cara instan atau curang, sedangkan kerja keras berarti berupaya sungguh-sungguh menghasilkan karya akurat berbasis data.\n2. Plagiarisme dokumen kebijakan (copy-paste laporan daerah lain) menyesatkan pengambilan keputusan publik dan melanggar kejujuran intelektual ASN.",
  },
  {
    id: "cpns26_twk_int_48",
    type: "TWK Integritas",
    category: "Perlindungan Pelapor Pelanggaran (Whistleblowing System)",
    question:
      "Seorang staf menemukan indikasi kuat penggelembungan harga pengadaan alat kesehatan oleh pejabat di unitnya. Ia khawatir mengalami intimidasi atau mutasi sepihak bila melapor. Saluran dan prinsip pelaporan paling tepat dalam tata kelola integritas pemerintahan adalah:",
    options: [
      { id: "a", text: "Melaporkan disertai bukti awal objektif melalui kanal resmi Whistleblowing System (WBS) instansi, APIP/Inspektorat, atau KPK yang menjamin kerahasiaan identitas pelapor." },
      { id: "b", text: "Membocorkan dokumen mentah ke akun gosip anonim media sosial tanpa verifikasi bukti." },
      { id: "c", text: "Menyimpan bukti untuk alat tawar-menawar promosi jabatan di kemudian hari." },
      { id: "d", text: "Diam saja sepenuhnya agar karier aman karena bukan merupakan atasan langsung pejabat tersebut." },
      { id: "e", text: "Mengonfrontasi pejabat terkait di rapat umum tanpa membawa dokumen pendukung apa pun." },
    ],
    correct: "a",
    discussion:
      "1. Whistleblowing System (WBS) resmi di APIP/Inspektorat dan KPK dirancang dengan mekanisme kerahasiaan identitas dan perlindungan hukum (didukung pula oleh LPSK sesuai UU Perlindungan Saksi dan Korban) agar ASN berani melaporkan dugaan korupsi berbasis bukti.\n2. Menyimpan bukti untuk tawar-menawar jabatan (opsi C) justru termasuk pemerasan/kompromi integritas, sedangkan membocorkan dokumen dinas tanpa kanal resmi berisiko hukum dan merusak proses pembuktian.",
  },
  {
    id: "cpns26_twk_int_49",
    type: "TWK Integritas",
    category: "Sanksi Disiplin PNS dalam PP No. 94 Tahun 2021",
    question:
      "Berdasarkan PP No. 94 Tahun 2021 tentang Disiplin PNS, seorang PNS yang menyalahgunakan wewenang atau menerima hadiah/suap yang berhubungan dengan jabatan sehingga berdampak negatif pada instansi dan negara dapat dijatuhi hukuman disiplin tingkat:",
    options: [
      { id: "a", text: "Teguran lisan oleh atasan langsung tanpa pencatatan pada dokumen kepegawaian." },
      { id: "b", text: "Hukuman disiplin ringan berupa pernyataan tidak puas secara tertulis." },
      { id: "c", text: "Penundaan cuti tahunan selama satu periode anggaran." },
      { id: "d", text: "Pemotongan tunjangan kinerja sebesar 5% selama satu bulan." },
      { id: "e", text: "Hukuman disiplin berat, mulai dari penurunan jabatan setingkat lebih rendah hingga pemberhentian dengan hormat tidak atas permintaan sendiri sebagai PNS." },
    ],
    correct: "e",
    discussion:
      "1. PP No. 94 Tahun 2021 mengklasifikasikan penyalahgunaan wewenang dan penerimaan imbalan terkait jabatan yang merugikan instansi/negara sebagai pelanggaran disiplin berat (Pasal 11 & Pasal 14), dengan jenis hukuman berat berupa penurunan jabatan 12 bulan, pembebasan dari jabatan menjadi pelaksana 12 bulan, hingga pemberhentian dengan hormat tidak atas permintaan sendiri.\n2. Apabila terdapat putusan pengadilan berkekuatan hukum tetap atas tindak pidana kejahatan jabatan (tipikor), ASN diberhentikan tidak dengan hormat sesuai UU ASN.",
  },
  {
    id: "cpns26_twk_int_50",
    type: "TWK Integritas",
    category: "Gratifikasi yang Tidak Wajib Dilaporkan (Negative List KPK)",
    question:
      "Menurut Peraturan KPK No. 2 Tahun 2019 tentang Pelaporan Gratifikasi, manakah di antara penerimaan berikut yang termasuk kategori gratifikasi yang TIDAK wajib dilaporkan karena berlaku umum dan tidak menimbulkan benturan kepentingan?",
    options: [
      { id: "a", text: "Voucer menginap di hotel mewah dari vendor yang sedang mengikuti tender di instansi Anda." },
      { id: "b", text: "Amplop uang terima kasih sebesar Rp1.500.000,00 dari pemohon izin usaha setelah izin terbit." },
      { id: "c", text: "Seminar kit berupa tas kain dan buku catatan berlogo penyelenggara yang dibagikan sama rata kepada seluruh peserta konferensi terbuka." },
      { id: "d", text: "Tiket pesawat pulang-pergi kelas bisnis bagi keluarga pejabat yang dibayarkan oleh mitra proyek." },
      { id: "e", text: "Jam tangan mewah sebagai kado ulang tahun pribadi dari direktur perusahaan penerima subsidi." },
    ],
    correct: "c",
    discussion:
      "1. Peraturan KPK No. 2 Tahun 2019 (Pasal 2 ayat 3) menetapkan daftar gratifikasi yang tidak wajib dilaporkan (negative list), salah satunya seminar kit yang berlaku umum bagi seluruh peserta kegiatan resmi dan tidak memiliki konflik kepentingan.\n2. Sebaliknya, uang terima kasih dari pemohon layanan, fasilitas tiket/hotel vendor, dan barang mewah dari mitra kerja merupakan gratifikasi terlarang/wajib lapor karena berhubungan dengan jabatan dan berlawanan dengan kewajiban.",
  },
  {
    id: "cpns26_twk_int_51",
    type: "TWK Integritas",
    category: "Keadilan & Anti-Diskriminasi Layanan Publik (Nilai Adil)",
    question:
      "Seorang pejabat daerah menelepon petugas loket kependudukan agar berkas kerabatnya langsung dicetak hari itu juga mendahului puluhan warga lain yang sudah mengantre tertib sejak pagi. Prinsip integritas pelayanan publik yang paling tepat diterapkan petugas adalah:",
    options: [
      { id: "a", text: "Mengutamakan berkas kerabat pejabat tersebut demi menghindari konflik dengan pimpinan daerah." },
      { id: "b", text: "Memproses berkas tersebut diam-diam di jam istirahat agar warga di ruang tunggu tidak melihat." },
      { id: "c", text: "Menolak permintaan jalur khusus secara santun dengan menjelaskan standar urutan antrean dan prioritas resmi (hanya bagi lansia, disabilitas, ibu hamil/menyusui), lalu memproses sesuai giliran." },
      { id: "d", text: "Menghentikan sementara layanan loket sampai pejabat tersebut datang sendiri menemui kepala dinas." },
      { id: "e", text: "Meminta biaya percepatan resmi yang tidak tercantum dalam perda agar kerabat pejabat bisa didahulukan." },
    ],
    correct: "c",
    discussion:
      "1. Nilai integritas 'Adil' menuntut kesetaraan perlakuan (equality before the service) berdasarkan aturan baku, bukan relasi kuasa atau nepotisme.\n2. Pengecualian antrean dalam UU No. 25 Tahun 2009 tentang Pelayanan Publik hanya diberikan kepada kelompok rentan (lansia, penyandang disabilitas, ibu hamil/menyusui) berdasarkan SOP terbuka, bukan berdasarkan kedekatan dengan pejabat.",
  },
  {
    id: "cpns26_twk_int_52",
    type: "TWK Integritas",
    category: "Keterbukaan Informasi Publik (UU No. 14 Tahun 2008)",
    question:
      "Sebuah organisasi pemantau anggaran mengajukan permohonan resmi data rincian paket pengadaan dan realisasi anggaran proyek jalan kabupaten yang sudah selesai dilaksanakan. Sikap badan publik yang menjunjung transparansi dan integritas sesuai UU No. 14 Tahun 2008 adalah:",
    options: [
      { id: "a", text: "Menolak mentah-mentah karena dokumen anggaran dianggap rahasia dapur instansi." },
      { id: "b", text: "Meminta pemohon menandatangani surat pernyataan tidak akan memublikasikan temuan ke media." },
      { id: "c", text: "Memberikan informasi secara berkala atau saat diminta melalui PPID sesuai klasifikasi informasi publik terbuka dengan mengecualikan data pribadi/rahasia dagang yang sah menurut uji konsekuensi." },
      { id: "d", text: "Mengenakan tarif tinggi di luar biaya salin wajar supaya pemohon membatalkan permintaannya." },
      { id: "e", text: "Menunda tanggapan hingga melewati batas waktu layanan agar pemohon bosan menunggu." },
    ],
    correct: "c",
    discussion:
      "1. Berdasarkan UU No. 14 Tahun 2008 tentang Keterbukaan Informasi Publik, informasi mengenai rencana dan realisasi anggaran serta pengadaan publik adalah informasi terbuka yang wajib disediakan melalui PPID, kecuali bagian yang dikecualikan secara ketat lewat uji konsekuensi (misalnya data pribadi warga).\n2. Transparansi anggaran merupakan benteng pencegahan korupsi sekaligus meningkatkan kepercayaan warga.",
  },
  {
    id: "cpns26_twk_int_53",
    type: "TWK Integritas",
    category: "Pencegahan Pemecahan Paket Pengadaan (Split Package)",
    question:
      "Untuk menghindari mekanisme tender terbuka yang memakan waktu lebih lama, seorang pejabat pengadaan mengusulkan memecah satu paket belanja komputer senilai Rp800.000.000,00 menjadi lima kontrak kecil masing-masing Rp160.000.000,00 agar dapat dilakukan lewat pengadaan langsung kepada rekanan langganan. Analisis integritas atas usulan tersebut adalah:",
    options: [
      { id: "a", text: "Strategi efisiensi pengadaan yang sah asalkan seluruh komputer benar-benar tiba di kantor." },
      { id: "b", text: "Melanggar prinsip pengadaan barang/jasa pemerintah (Perpres Pengadaan) karena dilarang memecah paket secara artifisial demi menghindari tender dan membuka celah kolusi." },
      { id: "c", text: "Diperbolehkan apabila dilakukan pada triwulan keempat untuk mengejar target serapan anggaran." },
      { id: "d", text: "Tidak bermasalah selama kelima kontrak menggunakan lima perusahaan berbeda yang pemiliknya sama." },
      { id: "e", text: "Dapat dibenarkan bila disetujui secara lisan oleh bendahara pengeluaran." },
    ],
    correct: "b",
    discussion:
      "1. Perpres No. 16 Tahun 2018 jo. Perpres No. 12 Tahun 2021 tentang Pengadaan Barang/Jasa Pemerintah secara tegas melarang pemecahan paket pengadaan untuk menghindari tender/seleksi.\n2. Pemecahan paket buatan (split package) merusak prinsip persaingan sehat, transparansi, dan akuntabilitas, serta sering menjadi modus korupsi pengadaan.",
  },
  {
    id: "cpns26_twk_int_54",
    type: "TWK Integritas",
    category: "Pertanggungjawaban Perjalanan Dinas (At Cost & Riil)",
    question:
      "Setelah mengikuti rapat koordinasi di luar kota, seorang ASN diminta rekannya meminta nota hotel dengan nominal dinaikkan Rp400.000,00 per malam dari harga asli yang dibayar agar selisihnya bisa dibagi sebagai uang saku tambahan. Sikap berintegritas yang tepat adalah:",
    options: [
      { id: "a", text: "Menyetujuinya asalkan angka yang dinaikkan masih berada di bawah batas maksimal standar biaya masukan." },
      { id: "b", text: "Mengikuti usulan tersebut sekali ini saja karena biaya makan selama dinas dirasa kurang." },
      { id: "c", text: "Menyuruh rekan lain yang mengurus nota hotel tersebut agar Anda tidak menandatangani kuitansi." },
      { id: "d", text: "Menolak tegas praktik mark-up kuitansi, melampirkan bukti pembayaran riil (at cost) sesuai pengeluaran sebenarnya, serta mengingatkan rekan tentang risiko pidana pemalsuan bukti SPJ." },
      { id: "e", text: "Meminta hotel menerbitkan dua kuitansi berbeda untuk berjaga-jaga saat pemeriksaan." },
    ],
    correct: "d",
    discussion:
      "1. Pertanggungjawaban biaya penginapan perjalanan dinas pemerintah menganut prinsip at cost (sesuai biaya riil yang benar-benar dikeluarkan), bukan otomatis mengambil pagu maksimum standar biaya masukan.\n2. Merekayasa atau menaikkan nilai kuitansi penginapan termasuk perbuatan curang/korupsi perjalanan dinas fiktif atau mark-up yang merugikan keuangan negara.",
  },
  {
    id: "cpns26_twk_int_55",
    type: "TWK Integritas",
    category: "Asas Proporsionalitas & Kepastian Hukum dalam Zona Integritas",
    question:
      "Dalam pembangunan Zona Integritas menuju Wilayah Bebas dari Korupsi (WBK) dan Wilayah Birokrasi Bersih dan Melayani (WBBM), indikator utama keberhasilan unit kerja bukan hanya kelengkapan dokumen formal, melainkan:",
    options: [
      { id: "a", text: "Terciptanya layanan publik yang bersih dari pungli/gratifikasi, sistem pengendalian internal berjalan nyata, dan tingkat kepuasan serta persepsi anti-korupsi pengguna layanan tinggi." },
      { id: "b", text: "Banyaknya spanduk slogan anti-korupsi yang dipasang di halaman kantor." },
      { id: "c", text: "Tingginya jumlah rapat seremonial pencanangan zona integritas bersama tokoh masyarakat." },
      { id: "d", text: "Pembuatan aplikasi baru setiap tahun meskipun tidak dipakai warga." },
      { id: "e", text: "Penghapusan seluruh pengaduan masyarakat dari kanal evaluasi agar skor tampak sempurna." },
    ],
    correct: "a",
    discussion:
      "1. Sesuai PermenPANRB tentang Pembangunan Zona Integritas menuju WBK/WBBM, komponen hasil (outcome) bobot utamanya adalah Survei Persepsi Anti-Korupsi (SPAK) dan Survei Persepsi Kualitas Pelayanan (SPKP) dari masyarakat pengguna layanan, di samping pengungkit manajemen perubahan dan pengawasan.\n2. Pembangunan zona integritas bersifat substantif pada budaya bersih dan pelayanan prima, bukan sekadar seremoni atau manipulasi aduan.",
  },
  {
    id: "cpns26_twk_int_56",
    type: "TWK Integritas",
    category: "Larangan Penyalahgunaan Aset & Fasilitas Negara",
    question:
      "Seorang kepala bidang meminjamkan mobil operasional dinas berpelat merah kepada keluarganya selama libur panjang akhir pekan untuk berwisata ke luar provinsi dan mengganti pelat nomornya menjadi pelat hitam agar tidak dikenali warga. Tindakan ini melanggar integritas ASN karena:",
    options: [
      { id: "a", text: "Sebenarnya tidak melanggar jika bahan bakar dibeli menggunakan uang pribadi." },
      { id: "b", text: "Hanya melanggar aturan lalu lintas soal pelat nomor tanpa melanggar etika ASN." },
      { id: "c", text: "Dapat dimaklumi sebagai tunjangan tidak langsung bagi pejabat struktural." },
      { id: "d", text: "Menyalahgunakan barang milik negara di luar kepentingan dinas sekaligus memanipulasi identitas kendaraan dinas untuk mengelabui pengawasan publik." },
      { id: "e", text: "Diperbolehkan asalkan mobil dicuci bersih sebelum hari Senin." },
    ],
    correct: "d",
    discussion:
      "1. Barang Milik Negara/Daerah termasuk kendaraan operasional dinas hanya diperuntukkan bagi pelaksanaan tugas kedinasan (PP Pengelolaan BMN/BMD & kode etik ASN).\n2. Mengganti pelat nomor dinas menjadi pelat pribadi memperlihatkan kesadaran akan pelanggaran sekaligus niat menghindari pengawasan masyarakat, yang bertentangan dengan nilai kejujuran dan tanggung jawab.",
  },
  {
    id: "cpns26_twk_int_57",
    type: "TWK Integritas",
    category: "Tanggung Jawab Jabatan & Pengawasan Melekat (Waskat)",
    question:
      "Seorang kepala seksi selalu menandatangani berkas pencairan kegiatan yang disodorkan stafnya tanpa pernah memeriksa kelengkapan bukti dukung karena merasa sudah saling percaya. Ketika auditor menemukan kuitansi fiktif dalam berkas yang ia paraf, pertanggungjawaban integritas yang tepat adalah:",
    options: [
      { id: "a", text: "Kepala seksi tetap ikut bertanggung jawab atas kelalaian pengawasan melekat (waskat) dan fungsi verifikasi yang melekat pada tanda tangannya." },
      { id: "b", text: "Kepala seksi bebas sepenuhnya dari tanggung jawab karena yang membuat kuitansi adalah staf." },
      { id: "c", text: "Kesalahan sepenuhnya dilimpahkan kepada auditor yang terlambat memberi peringatan." },
      { id: "d", text: "Paraf atasan hanyalah formalitas administratif tanpa konsekuensi hukum apa pun." },
      { id: "e", text: "Cukup memindahkan staf tersebut ke seksi lain tanpa melaporkan temuan kuitansi fiktif." },
    ],
    correct: "a",
    discussion:
      "1. Dalam sistem pengendalian intern pemerintah (SPIP, PP No. 60 Tahun 2008), tanda tangan dan paraf pejabat bukan formalitas kosong melainkan bentuk pengesahan bahwa verifikasi subtansi dan kelengkapan telah dilakukan.\n2. Nilai tanggung jawab menuntut pejabat menjalankan pengawasan melekat secara konsisten dan tidak lepas tangan ketika kelalaian terjadi di bawah kendalinya.",
  },
  {
    id: "cpns26_twk_int_58",
    type: "TWK Integritas",
    category: "Strategi Nasional Pencegahan Korupsi (Stranas PK)",
    question:
      "Peraturan Presiden No. 54 Tahun 2018 tentang Strategi Nasional Pencegahan Korupsi (Stranas PK) menitikberatkan pencegahan korupsi secara sistemik pada tiga fokus utama, yaitu:",
    options: [
      { id: "a", text: "Penambahan jumlah lembaga peradilan, kenaikan gaji hakim, dan pembangunan gedung tahanan baru." },
      { id: "b", text: "Penghapusan seluruh izin usaha, privatisasi seluruh BUMN, dan pengurangan jumlah ASN." },
      { id: "c", text: "Perizinan dan tata niaga, keuangan negara, serta penegakan hukum dan reformasi birokrasi." },
      { id: "d", text: "Kampanye media massa, pendidikan tinggi wajib militer, dan pembatasan akses internet." },
      { id: "e", text: "Sentralisasi seluruh APBD ke pemerintah pusat dan penghapusan dana desa." },
    ],
    correct: "c",
    discussion:
      "1. Pasal 3 Perpres No. 54 Tahun 2018 menetapkan tiga fokus utama Stranas PK: (1) Perizinan dan Tata Niaga, (2) Keuangan Negara (termasuk perencanaan, penganggaran, dan pengadaan elektronik), serta (3) Penegakan Hukum dan Reformasi Birokrasi.\n2. Pencegahan sistemik ini menyasar akar kerawanan korupsi lewat digitalisasi (seperti OSS, e-Katalog, Satu Data Indonesia) guna meminimalkan interaksi tatap muka yang rawan transaksional.",
  },
  {
    id: "cpns26_twk_int_59",
    type: "TWK Integritas",
    category: "Larangan Pungutan Liar dalam Layanan Administrasi",
    question:
      "Di sebuah kantor kelurahan, warga yang mengurus surat keterangan domisili yang seharusnya gratis kerap diminta menyumbang 'uang kas kebersihan' sebesar Rp20.000,00 tanpa kuitansi resmi oleh oknum petugas. Meskipun nominalnya kecil dan sebagian digunakan untuk membeli air minum kantor, praktik tersebut tetap merupakan:",
    options: [
      { id: "a", text: "Gotong royong partisipatif warga yang patut dilestarikan di tingkat kelurahan." },
      { id: "b", text: "Retribusi daerah sah yang dapat dipungut langsung tanpa perlu peraturan daerah." },
      { id: "c", text: "Bentuk kreativitas pembiayaan operasional kantor ketika anggaran ATK menipis." },
      { id: "d", text: "Gratifikasi yang dikecualikan karena nilainya di bawah Rp1.000.000,00." },
      { id: "e", text: "Pungutan liar (pungli) yang melanggar hukum, asas layanan tanpa biaya di luar PNBP/retribusi resmi, dan merusak integritas pelayanan publik." },
    ],
    correct: "e",
    discussion:
      "1. Setiap pungutan biaya layanan publik wajib memiliki dasar hukum jelas (UU/PP tentang PNBP atau Perda tentang Retribusi Daerah) dan disetorkan resmi ke kas negara/daerah dengan bukti setor sah.\n2. Menarik uang di luar ketentuan meski berdalih 'kas kebersihan' atau bernilai kecil tetap merupakan pungli (petty corruption) yang melanggar UU Pelayanan Publik dan membuka normalisasi korupsi.",
  },
  {
    id: "cpns26_twk_int_60",
    type: "TWK Integritas",
    category: "Etika Penggunaan Data & Informasi Rahasia Jabatan",
    question:
      "Seorang analis data di badan perencanaan mengetahui rencana lokasi pembebasan lahan proyek infrastruktur strategis yang belum diumumkan resmi ke publik. Kerabatnya meminta bocoran peta lokasi tersebut untuk membeli tanah murah terlebih dahulu agar dijual mahal ke pemerintah. Tindakan berintegritas ASN adalah:",
    options: [
      { id: "a", text: "Memberikan informasi secara lisan tanpa mengirim file peta agar tidak meninggalkan jejak digital." },
      { id: "b", text: "Menolak membocorkan informasi rahasia jabatan dan mengingatkan bahwa penyalahgunaan informasi orang dalam (insider information) merugikan negara serta melanggar sumpah jabatan ASN." },
      { id: "c", text: "Membocorkan lokasi alternatif terdekat saja agar kerabatnya tetap mendapat keuntungan kecil." },
      { id: "d", text: "Menyarankan kerabatnya bertanya langsung kepada staf honorer lain di bidang perencanaan." },
      { id: "e", text: "Membeli tanah tersebut atas nama pasangan sendiri sebelum pengumuman resmi diterbitkan." },
    ],
    correct: "b",
    discussion:
      "1. UU No. 20 Tahun 2023 dan kode etik ASN mewajibkan pegawai menjaga kerahasiaan informasi jabatan yang belum boleh dipublikasikan.\n2. Membocorkan rencana pembebasan lahan memicu spekulasi harga tanah yang membengkakkan beban APBN/APBD dan merupakan bentuk penyalahgunaan wewenang/informasi jabatan untuk memperkaya diri sendiri atau orang lain.",
  },
  {
    id: "cpns26_twk_int_61",
    type: "TWK Integritas",
    category: "Kejujuran Akademik & Kualifikasi Administrasi ASN",
    question:
      "Seorang pegawai ingin cepat memenuhi syarat kenaikan pangkat sehingga mempertimbangkan membeli sertifikat pelatihan dari lembaga tidak resmi tanpa benar-benar mengikuti pembelajaran. Mengapa tindakan ini merusak integritas birokrasi secara mendasar?",
    options: [
      { id: "a", text: "Bukan hanya merupakan pemalsuan dokumen kualifikasi, tetapi juga menurunkan kompetensi nyata ASN dalam melayani publik dan mencederai sistem merit." },
      { id: "b", text: "Hanya bermasalah apabila lembaga penerbit sertifikat tidak memiliki nomor pokok wajib pajak." },
      { id: "c", text: "Tidak menjadi soal selama pegawai tersebut memiliki penilaian kinerja tahunan yang baik." },
      { id: "d", text: "Merupakan pelanggaran ringan yang cukup diperbaiki dengan mengikuti pelatihan susulan tahun depan." },
      { id: "e", text: "Diperbolehkan apabila dilakukan atas izin rekan kerja satu bidang." },
    ],
    correct: "a",
    discussion:
      "1. Sistem merit dalam manajemen ASN bertumpu pada kualifikasi, kompetensi, dan kinerja yang objektif serta jujur.\n2. Memperoleh sertifikat fiktif tanpa proses belajar mencerminkan ketidakjujuran, menipu sistem pengembangan kompetensi, dan dapat dikenai sanksi disiplin berat maupun pidana pemalsuan dokumen.",
  },
  {
    id: "cpns26_twk_int_62",
    type: "TWK Integritas",
    category: "Nilai Peduli & Keberanian dalam 9 Nilai Integritas KPK",
    question:
      "Dalam pengawasan penyaluran bantuan sosial pangan di desa terpencil, Anda melihat beras yang dikirim pemasok sebagian besar berkutu dan jauh di bawah standar kualitas kontrak, sementara aparat setempat menyarankan agar tetap dibagikan saja supaya tidak repot mengurus retur. Sikap yang mencerminkan nilai peduli dan berani adalah:",
    options: [
      { id: "a", text: "Tetap membagikan beras tersebut dengan catatan warga diminta mencucinya berulang kali." },
      { id: "b", text: "Menolak menerima barang yang tidak sesuai spesifikasi, membuat berita acara penolakan resmi beserta dokumentasi bukti, menuntut penggantian segera oleh pemasok, dan melaporkan ke PPK." },
      { id: "c", text: "Memilih beras yang masih bagus untuk keluarga dekat dan membagikan sisanya ke warga lain." },
      { id: "d", text: "Menandatangani berita acara serah terima penuh lalu meminta kompensasi potongan harga tunai dari pemasok." },
      { id: "e", text: "Meninggalkan lokasi distribusi agar tidak perlu menandatangani dokumen penerimaan." },
    ],
    correct: "b",
    discussion:
      "1. Nilai 'Peduli' berarti berpihak pada hak dan martabat masyarakat penerima manfaat, sementara nilai 'Berani' berarti tegas menolak penyimpangan meski menghadapi tekanan agar mengambil jalan pintas.\n2. Menolak barang cacat lewat berita acara resmi mencegah kerugian negara sekaligus memastikan warga miskin menerima hak pangan layak konsumsi.",
  },
  {
    id: "cpns26_twk_int_63",
    type: "TWK Integritas",
    category: "Kewajiban Menjaga Kesederhanaan & Gaya Hidup ASN",
    question:
      "Mengapa gaya hidup mewah dan pamer kekayaan (flexing) oleh penyelenggara negara atau keluarganya di ruang publik menjadi perhatian serius dalam upaya pencegahan korupsi di Indonesia?",
    options: [
      { id: "a", text: "Karena ASN secara hukum dilarang memiliki tabungan atau investasi yang sah." },
      { id: "b", text: "Karena pamer kekayaan melanggar aturan perpajakan daerah terkait iklan digital." },
      { id: "c", text: "Karena ketidaksesuaian profil gaya hidup dengan penghasilan resmi merupakan indikator awal kerawanan korupsi (red flag) sekaligus menggerus kepercayaan dan empati publik terhadap birokrasi." },
      { id: "d", text: "Karena seluruh pejabat negara wajib tinggal di rumah dinas tanpa kendaraan pribadi." },
      { id: "e", text: "Karena peraturan kepegawaian melarang ASN dan keluarganya menggunakan media sosial sama sekali." },
    ],
    correct: "c",
    discussion:
      "1. Salah satu dari 9 Nilai Integritas KPK adalah 'Sederhana', yang melatih pengendalian diri agar tidak terdorong mencari penghasilan tidak sah demi memenuhi gaya hidup konsumtif.\n2. Dalam analisis integritas dan LHKPN, kesenjangan antara profil penghasilan resmi dan gaya hidup mewah menjadi sinyal awal (red flag) potensi penyimpangan sekaligus melukai rasa keadilan masyarakat pembayar pajak.",
  },
  {
    id: "cpns26_twk_int_64",
    type: "TWK Integritas",
    category: "Suap Aktif vs Suap Pasif dalam UU Tipikor",
    question:
      "Seorang pengusaha berinisiatif menawarkan uang Rp100.000.000,00 kepada kepala dinas perizinan agar izin lokasi tambangnya disetujui meski melanggar tata ruang, dan kepala dinas tersebut menerima tawarannya. Dalam UU Tipikor, pertanggungjawaban pidana berlaku bagi:",
    options: [
      { id: "a", text: "Hanya kepala dinas sebagai penyelenggara negara, sedangkan pengusaha berstatus saksi korban." },
      { id: "b", text: "Hanya pengusaha sebagai pihak yang pertama kali berinisiatif menawarkan uang." },
      { id: "c", text: "Keduanya tidak dapat dipidana jika izin tambang akhirnya dibatalkan sebelum beroperasi." },
      { id: "d", text: "Hanya kepala dinas jika uangnya sudah dibelanjakan untuk kepentingan pribadi." },
      { id: "e", text: "Keduanya, yakni pengusaha sebagai pelaku suap aktif (Pasal 5 ayat 1) dan kepala dinas sebagai penerima suap pasif (Pasal 12 huruf a/b atau Pasal 5 ayat 2)." },
    ],
    correct: "e",
    discussion:
      "1. UU No. 20 Tahun 2001 memidana kedua belah pihak dalam transaksi suap: pemberi suap (suap aktif, Pasal 5 ayat 1 / Pasal 13) dan pegawai negeri/penyelenggara negara penerima suap (suap pasif, Pasal 5 ayat 2 / Pasal 12 huruf a dan b).\n2. Berbeda dengan pemerasan di mana pemberi berada di bawah paksaan, dalam penyuapan terdapat kesepakatan kehendak (meeting of minds) sehingga pemberi maupun penerima sama-sama bertanggung jawab secara pidana.",
  },
  {
    id: "cpns26_twk_int_65",
    type: "TWK Integritas",
    category: "Pemerasan dalam Jabatan (Pasal 12 huruf e UU Tipikor)",
    question:
      "Seorang petugas inspeksi keselamatan kerja mendatangi sebuah pabrik dan mengancam akan mencabut izin operasional pabrik tersebut dengan alasan pelanggaran yang dibuat-buat, kecuali pemilik pabrik menyerahkan uang 'koordinasi' Rp30.000.000,00. Perbuatan petugas tersebut dikategorikan sebagai:",
    options: [
      { id: "a", text: "Gratifikasi pasif yang dapat diputihkan bila dilaporkan ke UPG." },
      { id: "b", text: "Pemerasan dalam jabatan (Pasal 12 huruf e UU Tipikor) karena menyalahgunakan kekuasaan untuk memaksa pihak lain memberikan sesuatu." },
      { id: "c", text: "Denda administratif langsung yang sah demi menegakkan keselamatan kerja." },
      { id: "d", text: "Perbuatan curang dalam pemborongan proyek pemerintah." },
      { id: "e", text: "Konflik kepentingan biasa tanpa unsur tindak pidana korupsi." },
    ],
    correct: "b",
    discussion:
      "1. Pasal 12 huruf e UU No. 20 Tahun 2001 memidana pegawai negeri atau penyelenggara negara yang dengan maksud menguntungkan diri sendiri atau orang lain secara melawan hukum, atau dengan menyalahgunakan kekuasaannya memaksa seseorang memberikan sesuatu, membayar, atau menerima pembayaran dengan potongan.\n2. Ciri khas pemerasan dalam jabatan adalah adanya inisiatif paksaan atau ancaman penyalahgunaan kewenangan dari pejabat terhadap warga/pelaku usaha.",
  },
  {
    id: "cpns26_twk_int_66",
    type: "TWK Integritas",
    category: "Integritas dalam Pengelolaan Dana Hibah & Bantuan Sosial",
    question:
      "Saat melakukan verifikasi lapangan calon penerima bantuan modal UMKM dari APBD, Anda mendapati salah satu kelompok usaha yang diusulkan ternyata fiktif dan alamatnya merupakan rumah kosong milik kerabat oknum pengusul. Langkah berintegritas yang harus Anda lakukan adalah:",
    options: [
      { id: "a", text: "Tetap meloloskan usulan tersebut karena daftarnya sudah masuk dalam nota pengantar resmi." },
      { id: "b", text: "Meminta oknum pengusul mengganti nama penerima secara lisan tanpa mengubah berita acara." },
      { id: "c", text: "Membiarkan berkasnya menggantung tanpa keputusan agar orang lain yang menanggung risikonya." },
      { id: "d", text: "Mencatat temuan faktual apa adanya dalam berita acara verifikasi lapangan dilengkapi bukti foto/geotag, menyatakan tidak layak salur, dan melaporkan indikasi manipulasi kepada pimpinan serta APIP." },
      { id: "e", text: "Meloloskan setengah nilai bantuan agar tidak menyinggung pihak pengusul." },
    ],
    correct: "d",
    discussion:
      "1. Verifikasi faktual merupakan gerbang utama pencegahan bantuan sosial/hibah fiktif yang kerap menimbulkan kerugian keuangan negara.\n2. Pencatatan objektif berbasis bukti lapangan dan penolakan pencairan melindungi APBD sekaligus memastikan dana bantuan tepat sasaran ke pelaku UMKM yang benar-benar berhak.",
  },
  {
    id: "cpns26_twk_int_67",
    type: "TWK Integritas",
    category: "Prinsip Akuntabilitas & Larangan Laporan Kinerja Fiktif",
    question:
      "Menjelang akhir tahun anggaran, sebuah tim kegiatan belum sempat melaksanakan lokakarya pemberdayaan masyarakat karena keterlambatan persiapan. Ketua tim mengusulkan mencetak daftar hadir dan foto kegiatan rapat internal lama sebagai bukti pertanggungjawaban agar anggaran tidak hangus kembali ke kas negara. Penilaian paling tepat atas usulan tersebut adalah:",
    options: [
      { id: "a", text: "Merupakan perbuatan korupsi kegiatan fiktif; anggaran yang tidak terlaksana sahnya dikembalikan ke kas negara secara transparan disertai evaluasi perencanaan." },
      { id: "b", text: "Dapat dibenarkan demi menjaga capaian serapan anggaran instansi di atas 95%." },
      { id: "c", text: "Boleh dilakukan asalkan dana yang cair disimpan untuk melaksanakan lokakarya pada tahun berikutnya." },
      { id: "d", text: "Tidak melanggar hukum sepanjang seluruh anggota tim sepakat menandatangani daftar hadir." },
      { id: "e", text: "Boleh dilakukan dengan mengganti judul laporan menjadi rapat persiapan lokakarya." },
    ],
    correct: "a",
    discussion:
      "1. Mengklaim dan mencairkan dana negara untuk kegiatan yang tidak pernah dilaksanakan (kegiatan fiktif) dengan memalsukan daftar hadir dan dokumentasi adalah tindak pidana korupsi yang merugikan keuangan negara (Pasal 2/3 & Pasal 9 UU Tipikor).\n2. Sisa anggaran kegiatan yang tidak terlaksana wajib tetap berada di/dikembalikan ke kas negara (SiLPA); rendahnya serapan jauh lebih bermartabat daripada rekayasa fiktif.",
  },
  {
    id: "cpns26_twk_int_68",
    type: "TWK Integritas",
    category: "Sinergi APIP, BPK, dan Aparat Penegak Hukum",
    question:
      "Dalam ekosistem pengawasan keuangan negara di Indonesia, manakah pernyataan yang paling tepat membedakan peran Aparat Pengawasan Intern Pemerintah (APIP/Inspektorat) dengan Badan Pemeriksa Keuangan (BPK)?",
    options: [
      { id: "a", text: "APIP hanya berwenang memeriksa pegawai honorer, sedangkan BPK memeriksa pejabat eselon I." },
      { id: "b", text: "APIP merupakan pengawas internal di dalam pemerintahan (fungsi pembinaan, konsultansi, dan audit internal), sedangkan BPK adalah lembaga negara eksternal yang bebas dan mandiri sesuai UUD NRI 1945." },
      { id: "c", text: "BPK berada di bawah koordinasi Presiden, sedangkan APIP bertanggung jawab langsung kepada DPR." },
      { id: "d", text: "APIP memiliki wewenang menjatuhkan vonis penjara bagi pelaku tipikor tanpa melalui pengadilan." },
      { id: "e", text: "BPK hanya memeriksa BUMN, sedangkan APIP memeriksa seluruh kementerian dan lembaga negara." },
    ],
    correct: "b",
    discussion:
      "1. Pasal 23E UUD NRI 1945 menetapkan BPK sebagai lembaga pemeriksa keuangan negara yang bebas dan mandiri (auditor eksternal) dan menyerahkan hasil pemeriksaannya kepada DPR, DPD, dan DPRD.\n2. Sementara itu, APIP (BPKP, Inspektorat Jenderal Kementerian, Inspektorat Daerah) adalah pengawas internal pemerintah berdasarkan PP No. 60 Tahun 2008 tentang SPIP.",
  },
  {
    id: "cpns26_twk_int_69",
    type: "TWK Integritas",
    category: "Integritas dalam Pemanfaatan Teknologi Pengadaan (e-Katalog)",
    question:
      "Meskipun transaksi belanja instansi dilakukan melalui e-Katalog yang terbuka, praktik korupsi tetap bisa muncul apabila pejabat pembuat komitmen secara diam-diam bersepakat dengan satu penyedia untuk mengunci spesifikasi teknis yang tidak relevan dengan kebutuhan layanan demi menyingkirkan pesaing lain. Prinsip yang dilanggar dari praktik tersebut adalah:",
    options: [
      { id: "a", text: "Prinsip efisiensi semata tanpa melanggar ketentuan hukum karena transaksi tercatat elektronik." },
      { id: "b", text: "Hanya melanggar etika pemasaran produk tanpa menyangkut integritas pejabat." },
      { id: "c", text: "Prinsip pengadaan terbuka, adil, bersaing sehat, dan akuntabel karena spesifikasi teknis diarahkan secara kolutif (bid rigging)." },
      { id: "d", text: "Prinsip otonomi daerah dalam memilih produk unggulan wilayah tertentu." },
      { id: "e", text: "Tidak ada pelanggaran karena e-Katalog sudah menjamin bebas dari konflik kepentingan secara otomatis." },
    ],
    correct: "c",
    discussion:
      "1. Sistem digital seperti e-Katalog adalah alat bantu transparansi, tetapi integritas manusianya tetap menentukan: mengarahkan spesifikasi teknis ke merek/penyedia tertentu tanpa dasar kebutuhan fungsional objektif melanggar prinsip persaingan sehat dan anti-kolusi dalam Perpres Pengadaan.\n2. Pejabat wajib menyusun spesifikasi berbasis kinerja/fungsi objektif serta membandingkan harga dan kualitas secara akuntabel.",
  },
  {
    id: "cpns26_twk_int_70",
    type: "TWK Integritas",
    category: "Kepatuhan Jam Kerja & Disiplin Kehadiran ASN",
    question:
      "Di kantor Anda, beberapa pegawai saling menitipkan kartu akses atau meminjamkan ponsel untuk melakukan presensi digital (absensi daring) agar rekan yang datang terlambat atau pulang lebih awal tetap tercatat hadir penuh dan menerima tunjangan kinerja utuh. Sikap berintegritas yang tepat adalah:",
    options: [
      { id: "a", text: "Ikut membantu menitipkan presensi sesekali demi menjaga solidaritas antarrekan kerja." },
      { id: "b", text: "Membiarkan saja selama pekerjaan rekan tersebut tidak dilimpahkan kepada Anda." },
      { id: "c", text: "Menyindir perilaku tersebut lewat status media sosial pribadi tanpa menyebut nama." },
      { id: "d", text: "Ikut mempraktikkannya karena merasa rugi jika hanya diri sendiri yang disiplin datang tepat waktu." },
      { id: "e", text: "Menolak tegas praktik titip presensi karena termasuk manipulasi data kehadiran dan penerimaan hak tunjangan tidak sah, menjaga disiplin diri, serta mendorong perbaikan pengawasan kehadiran kepada atasan." },
    ],
    correct: "e",
    discussion:
      "1. Memalsukan kehadiran demi memperoleh tunjangan kinerja penuh adalah bentuk ketidakjujuran (korupsi waktu dan anggaran) yang melanggar PP No. 94 Tahun 2021 tentang Disiplin PNS.\n2. Solidaritas sejati dibangun di atas integritas dan saling mengingatkan pada kebaikan, bukan saling menutupi kecurangan.",
  },
  {
    id: "cpns26_twk_int_71",
    type: "TWK Integritas",
    category: "Konsekuensi Hukum Pengembalian Kerugian Negara (Pasal 4)",
    question:
      "Seorang pejabat yang terbukti secara melawan hukum menyalahgunakan dana operasional proyek sebesar Rp200.000.000,00 segera mengembalikan seluruh uang tersebut ke kas negara setelah kasusnya mulai diselidiki aparat penegak hukum. Berdasarkan Pasal 4 UU No. 31 Tahun 1999 tentang Pemberantasan Tipikor, akibat hukum pengembalian tersebut adalah:",
    options: [
      { id: "a", text: "Pengembalian kerugian keuangan negara tidak menghapuskan dipidananya pelaku, melainkan hanya dapat menjadi faktor yang dipertimbangkan hakim dalam meringankan pidana." },
      { id: "b", text: "Proses penyidikan wajib dihentikan demi hukum karena kerugian negara telah menjadi nol." },
      { id: "c", text: "Perkara otomatis berubah menjadi sengketa perdata biasa di pengadilan negeri." },
      { id: "d", text: "Pelaku dibebaskan dari segala tuntutan pidana dan sanksi disiplin kepegawaian." },
      { id: "e", text: "Pengadilan wajib mengembalikan separuh uang tersebut kepada pelaku sebagai insentif kerja sama." },
    ],
    correct: "a",
    discussion:
      "1. Pasal 4 UU No. 31 Tahun 1999 secara eksplisit menyatakan: 'Pengembalian kerugian keuangan negara atau perekonomian negara tidak menghapuskan dipidananya pelaku tindak pidana sebagaimana dimaksud dalam Pasal 2 dan Pasal 3.'\n2. Ketentuan ini mencegah efek jera hilang akibat mentalitas 'korupsi dulu, kalau ketahuan tinggal dikembalikan'.",
  },
  {
    id: "cpns26_twk_int_72",
    type: "TWK Integritas",
    category: "Etika Hubungan ASN dengan Mitra Swasta / Vendor",
    question:
      "Sebuah perusahaan penyedia perangkat lunak yang baru memenangkan kontrak kerja sama dengan instansi Anda mengundang seluruh anggota tim teknis makan malam di restoran mewah akhir pekan ini dengan alasan silaturahmi perkenalan. Sikap paling tepat sesuai etika pencegahan gratifikasi adalah:",
    options: [
      { id: "a", text: "Menghadiri undangan tersebut karena kontrak sudah ditandatangani sehingga tidak lagi memengaruhi tender." },
      { id: "b", text: "Menghadiri undangan namun hanya memesan menu paling murah agar tidak dianggap gratifikasi." },
      { id: "c", text: "Mengusulkan pertemuan dipindahkan ke hotel luar kota agar tidak dilihat pegawai lain." },
      { id: "d", text: "Menolak undangan jamuan mewah di luar kedinasan secara santun dan mengarahkan komunikasi teknis pelaksanaan kontrak tetap dilakukan dalam rapat kerja resmi di kantor sesuai etika pengadaan." },
      { id: "e", text: "Mengirimkan perwakilan staf junior saja agar pejabat inti tetap tampak bersih." },
    ],
    correct: "d",
    discussion:
      "1. Meskipun kontrak sudah ditandatangani, fase pelaksanaan proyek masih mengandung keputusan krusial seperti pemeriksaan mutu (BAST), adendum, dan pencairan pembayaran sehingga jamuan mewah dari vendor tetap berpotensi menimbulkan konflik kepentingan dan gratifikasi.\n2. Menjaga batas profesional antara rapat kerja resmi dan jamuan pribadi melindungi objektivitas tim teknis dalam mengawasi kualitas hasil pekerjaan vendor.",
  },
  {
    id: "cpns26_twk_int_73",
    type: "TWK Integritas",
    category: "Nilai BerAKHLAK - Akuntabel & Integritas Penggunaan Anggaran",
    question:
      "Salah satu panduan perilaku nilai 'Akuntabel' dalam Core Values ASN BerAKHLAK yang ditetapkan Presiden RI melalui SE MenPANRB No. 20 Tahun 2021 adalah:",
    options: [
      { id: "a", text: "Mengutamakan kecepatan pencairan anggaran di atas ketepatan bukti pertanggungjawaban." },
      { id: "b", text: "Melaksanakan tugas dengan jujur, bertanggung jawab, cermat, disiplin, berintegritas tinggi, menggunakan kekayaan/BMN secara bertanggung jawab, efektif, dan efisien, serta tidak menyalahgunakan kewenangan jabatan." },
      { id: "c", text: "Menaati seluruh perintah lisan atasan meskipun bertentangan dengan peraturan perundang-undangan." },
      { id: "d", text: "Menjaga kerahasiaan seluruh informasi publik agar tidak dikritik masyarakat." },
      { id: "e", text: "Memprioritaskan pelayanan kepada pihak yang memiliki rekomendasi pejabat daerah." },
    ],
    correct: "b",
    discussion:
      "1. SE MenPANRB No. 20 Tahun 2021 merumuskan tiga panduan perilaku nilai 'Akuntabel' dalam BerAKHLAK: (1) melaksanakan tugas dengan jujur, bertanggung jawab, cermat, disiplin, dan berintegritas tinggi; (2) menggunakan kekayaan dan BMN secara bertanggung jawab, efektif, dan efisien; serta (3) tidak menyalahgunakan kewenangan jabatan.\n2. Ketiga panduan ini menjadi standar perilaku sehari-hari setiap ASN dari pusat hingga daerah.",
  },
  {
    id: "cpns26_twk_int_74",
    type: "TWK Integritas",
    category: "Penghalangan Proses Penyidikan Korupsi (Obstruction of Justice)",
    question:
      "Ketika tim penyidik tindak pidana korupsi meminta arsip kontrak proyek tahun lalu, seorang pejabat sengaja memerintahkan stafnya menghancurkan dokumen asli dan mengarahkan saksi-saksi agar memberikan keterangan palsu. Dalam UU Tipikor, tindakan tersebut diancam pidana tersendiri berdasarkan:",
    options: [
      { id: "a", text: "Pasal 21 UU No. 31 Tahun 1999 tentang perbuatan sengaja mencegah, merintangi, atau menggagalkan penyidikan, penuntutan, dan pemeriksaan di sidang pengadilan." },
      { id: "b", text: "Pelanggaran kearsipan biasa yang hanya berujung teguran dari Arsip Nasional." },
      { id: "c", text: "Pasal 12C UU No. 20 Tahun 2001 mengenai batas waktu pelaporan gratifikasi." },
      { id: "d", text: "Sanksi administratif ringan karena pejabat tersebut belum tentu menerima uang proyek." },
      { id: "e", text: "Hak imunitas pejabat tata usaha negara selama masih menjabat aktif." },
    ],
    correct: "a",
    discussion:
      "1. Pasal 21 UU No. 31 Tahun 1999 mengatur pidana tersendiri (penjara 3 hingga 12 tahun) bagi setiap orang yang dengan sengaja mencegah, merintangi, atau menggagalkan secara langsung atau tidak langsung penyidikan, penuntutan, dan pemeriksaan perkara tindak pidana korupsi (obstruction of justice).\n2. Menutupi kejahatan dengan merusak bukti atau merekayasa kesaksian merupakan pelanggaran serius terhadap supremasi hukum dan integritas aparatur.",
  },
  {
    id: "cpns26_twk_int_75",
    type: "TWK Integritas",
    category: "Keteladanan Pimpinan dalam Budaya Anti-Korupsi",
    question:
      "Seorang kepala kantor selalu menekankan slogan anti-korupsi dalam apel pagi, tetapi diam-diam sering meminta staf menggunakan anggaran makan rapat untuk keperluan jamuan tamu pribadinya. Dampak paling berbahaya dari inkonsistensi pimpinan semacam ini terhadap integritas organisasi adalah:",
    options: [
      { id: "a", text: "Hanya memengaruhi anggaran konsumsi tanpa berdampak pada unit kerja lainnya." },
      { id: "b", text: "Staf akan semakin hormat karena merasa dilibatkan dalam urusan pribadi pimpinan." },
      { id: "c", text: "Menumbuhkan sinisme, melemahkan keteladanan (tone at the top), dan menormalisasi pelanggaran serupa di tingkat bawahan sehingga sistem pengendalian internal lumpuh." },
      { id: "d", text: "Tidak berdampak pada budaya kerja selama nominal jamuan pribadi masih di bawah Rp5.000.000,00." },
      { id: "e", text: "Mempercepat pencapaian target serapan anggaran operasional kantor." },
    ],
    correct: "c",
    discussion:
      "1. Dalam manajemen risiko korupsi dan integritas organisasi, keteladanan pimpinan (tone at the top) adalah pilar utama: bawahan meniru apa yang dilakukan pimpinan, bukan semata apa yang diucapkan.\n2. Ketika pimpinan sendiri menyalahgunakan anggaran kecil untuk urusan pribadi, kredibilitas sistem pengawasan runtuh dan pelanggaran etika terbiasa dianggap lumrah (normalisasi penyimpangan).",
  },
];
