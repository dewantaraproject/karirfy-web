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
    category: "TWK 2026 - Integritas (Batas Pelaporan Penerimaan Hadiah ke UPG/KPK)",
    question:
      "Saat sedang menjalankan dinas luar kota, seorang pejabat pembuat komitmen dikabari istrinya bahwa sebuah paket kiriman parsel bernilai tinggi dari mitra rekanan pengadaan diantarkan ke alamat rumah pribadi. Ia baru mengetahui barang itu dua hari setelah kembali ke rumah. Langkah tepat sesuai prosedur hukum pengendalian penerimaan dari mitra kerja adalah ...",
    options: [
      {
        id: "a",
        text: "Mengembalikan paket secara langsung ke kantor rekanan disertai foto serah terima di hadapan staf gudang",
      },
      {
        id: "b",
        text: "Melaporkan penerimaan itu kepada KPK atau melalui UPG instansi maksimal tiga puluh hari kerja setelah diterima",
      },
      {
        id: "c",
        text: "Mengirimkan pemberitahuan ke bagian inspektorat daerah maksimal empat belas hari kalender sejak paket dibuka",
      },
      {
        id: "d",
        text: "Menyalurkan seluruh paket parsel tersebut ke lembaga sosial terdekat melalui bagian rumah tangga instansi",
      },
      {
        id: "e",
        text: "Mencatat taksiran nilai paket barang dalam laporan harta kekayaan tahunan serta lampiran pengadaan",
      },
    ],
    correct: "b",
    discussion:
      "Berdasarkan Pasal 12C UU No. 20 Tahun 2001, penerima gratifikasi yang tidak sempat menolak wajib melaporkannya kepada KPK (atau melalui Unit Pengendalian Gratifikasi/UPG instansi) paling lambat 30 hari kerja terhitung sejak tanggal diterima untuk penetapan status kepemilikan agar ancaman pidana Pasal 12B gugur.",
  },
  {
    id: "cpns26_twk_int_02",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Beban Pembuktian Gratifikasi Pasal 12B)",
    question:
      "Dua pejabat pengawas perizinan menerima voucer wisata yang berkaitan dengan jabatan mereka dari perusahaan mitra tanpa pernah melaporkannya kepada lembaga berwenang hingga tenggat hukum terlewati. Pejabat pertama menerima voucer senilai Rp12.500.000,00, sedangkan pejabat kedua menerima voucer senilai Rp7.500.000,00. Berdasarkan ketentuan pembuktian dalam UU Pemberantasan Tindak Pidana Korupsi, perbedaan konsekuensi hukum atas keduanya adalah ...",
    options: [
      {
        id: "a",
        text: "Kedua pejabat memikul pembuktian bukan suap karena kedua voucer melampaui batas wajar Rp5.000.000,00.",
      },
      {
        id: "b",
        text: "Pejabat pertama memikul pembuktian bukan suap, sedangkan pejabat kedua dibuktikan oleh penuntut umum.",
      },
      {
        id: "c",
        text: "Penuntut umum memikul pembuktian keduanya karena batas pembuktian terbalik dimulai Rp25.000.000,00.",
      },
      {
        id: "d",
        text: "Pejabat pertama diperiksa penuntut umum, sedangkan pejabat kedua diselesaikan inspektorat pembina.",
      },
      {
        id: "e",
        text: "Pejabat kedua memikul pembuktian bukan suap, sedangkan pejabat pertama menyetor nilai ke kas daerah.",
      },
    ],
    correct: "b",
    discussion:
      "1. Pasal 12B ayat (1) UU No. 20 Tahun 2001 menetapkan batas tegas Rp10.000.000,00: bila nilai gratifikasi Rp10.000.000,00 atau lebih (pejabat pertama, Rp12.500.000,00), beban pembuktian bahwa pemberian itu bukan suap berada pada penerima (pembuktian terbalik); bila kurang dari Rp10.000.000,00 (pejabat kedua, Rp7.500.000,00), beban pembuktian bahwa itu suap berada pada penuntut umum.\n2. Opsi A dan C keliru menetapkan ambang batas nominal; opsi D salah karena gratifikasi di bawah Rp10 juta tetap dapat diproses pidana jika terbukti suap; dan opsi E terbalik dalam penempatan beban pembuktian.",
  },
  {
    id: "cpns26_twk_int_03",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Penarikan Diri dari Benturan Kepentingan Tender)",
    question:
      "Dalam proses evaluasi teknis pengadaan perangkat jaringan kantor, salah satu peserta tender diketahui dimiliki oleh kakak kandung ketua kelompok kerja pemilihan yang juga ikut menentukan skor kelulusan administrasi. Tindakan pengendalian konflik kepentingan yang tepat dan menjunjung keadilan persaingan usaha adalah ...",
    options: [
      {
        id: "a",
        text: "Mengundurkan diri dari tim evaluasi pengadaan terkait dan melaporkannya kepada pimpinan secara tertulis",
      },
      {
        id: "b",
        text: "Tetap memimpin rapat penilaian teknis sepanjang perusahaan kerabat tersebut menawarkan harga terendah",
      },
      {
        id: "c",
        text: "Meminta perusahaan milik kakak kandung menggunakan nama direktur pinjaman agar dokumen tampak netral",
      },
      {
        id: "d",
        text: "Menggugurkan penawaran perusahaan kerabat tersebut sebelum pemeriksaan dokumen kualifikasi secara objektif",
      },
      {
        id: "e",
        text: "Menandatangani pakta pernyataan netralitas di hadapan panitia sambil tetap memegang hak suara penilaian",
      },
    ],
    correct: "a",
    discussion:
      "Benturan kepentingan dalam pengadaan (sebagaimana diatur Perpres Pengadaan Barang/Jasa dan Pasal 12 huruf i UU Tipikor jika terlibat langsung) wajib dikendalikan secara konkret dengan menyatakan potensi konflik secara tertulis (disclosure) dan menarik diri (recusal) dari proses pengambilan keputusan.",
  },
  {
    id: "cpns26_twk_int_04",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Pemerasan dalam Jabatan vs Suap Pasif)",
    question:
      "Seorang koordinator verifikasi izin lingkungan menahan penerbitan rekomendasi operasional pabrik selama tiga pekan padahal seluruh dokumen analisis dampak lingkungan telah lengkap dan memenuhi standar. Ia kemudian menghubungi pengelola pabrik serta menyatakan berkas baru dapat ditandatangani hari itu jika perusahaan menyerahkan uang jasa percepatan di luar tarif resmi. Klasifikasi delik korupsi yang paling akurat atas tindakan pejabat tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Pemerasan jabatan Pasal 12 huruf e karena pejabat memaksa pemohon membayar memakai tekanan kewenangan.",
      },
      {
        id: "b",
        text: "Suap pasif Pasal 12 huruf a karena terbentuk kesepakatan transaksional timbal balik pejabat dan pemohon.",
      },
      {
        id: "c",
        text: "Gratifikasi ilegal Pasal 12B karena uang percepatan berhubungan dengan jabatan dan melampaui tenggat.",
      },
      {
        id: "d",
        text: "Benturan kepentingan Pasal 12 huruf i karena pejabat ikut mengarahkan proses izin usaha pihak swasta.",
      },
      {
        id: "e",
        text: "Perbuatan curang Pasal 7 karena penahanan rekomendasi merugikan kelancaran operasi fasilitas produksi.",
      },
    ],
    correct: "a",
    discussion:
      "1. Garis pembeda kunci antara suap dan pemerasan dalam jabatan terletak pada inisiatif dan unsur paksaan. Pada kasus ini, syarat izin sudah lengkap namun pejabat sengaja menahannya untuk memaksa pemohon menyerahkan uang. Hal itu memenuhi Pasal 12 huruf e UU No. 20 Tahun 2001 (pemerasan dalam jabatan).\n2. Opsi B (suap pasif) mensyaratkan kesepakatan transaksional yang lahir dari niat bersama tanpa pemaksaan sepihak; opsi C (gratifikasi) bersifat pemberian tanpa syarat paksaan eksplisit; opsi D (Pasal 12 huruf i) berlaku untuk turut serta dalam pengadaan/pemborongan; dan opsi E (Pasal 7) menyangkut kecurangan konstruksi atau pasokan pertahanan.",
  },
  {
    id: "cpns26_twk_int_05",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Pengembalian Kerugian Negara Pasal 4)",
    question:
      "Setelah laporan awal pemeriksaan keuangan mengungkap penggelembungan harga pada kontrak alat laboratorium daerah sebesar Rp450.000.000,00, pejabat pembuat komitmen segera menyetorkan kembali seluruh selisih kerugian tersebut ke kas daerah disertai surat penyesalan resmi. Kuasa hukumnya kemudian mengajukan penghentian penyidikan karena keuangan negara dianggap sudah pulih sepenuhnya. Berdasarkan asas hukum pemberantasan korupsi, penilaian paling tepat atas pengajuan tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Penyidikan patut dihentikan karena asas ultimum remedium mengutamakan pemulihan kas dibanding pidana.",
      },
      {
        id: "b",
        text: "Perkara beralih ke mekanisme tuntutan ganti rugi administrasi bila setoran tuntas sebelum dakwaan.",
      },
      {
        id: "c",
        text: "Tuntutan pidana dapat gugur apabila penyetoran dilengkapi persetujuan tertulis badan pemeriksa resmi.",
      },
      {
        id: "d",
        text: "Pengembalian kerugian negara tidak menghapus pidana pelaku tetapi menjadi pertimbangan meringankan.",
      },
      {
        id: "e",
        text: "Proses perkara tidak berlanjut ke pidana karena pemulihan kas dialihkan menuju hukuman disiplin berat.",
      },
    ],
    correct: "d",
    discussion:
      "1. Pasal 4 UU No. 31 Tahun 1999 menegaskan secara eksplisit bahwa pengembalian kerugian keuangan negara atau perekonomian negara tidak menghapuskan dipidananya pelaku tindak pidana sebagaimana dimaksud dalam Pasal 2 dan Pasal 3. Penjelasan Pasal 4 menyatakan pengembalian tersebut hanya menjadi salah satu faktor yang meringankan hukuman di persidangan.\n2. Opsi A, B, C, dan E semuanya keliru menganggap pemulihan kas negara atau persetujuan administratif mampu menggugurkan proses pidana korupsi.",
  },
  {
    id: "cpns26_twk_int_06",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Nilai Sikap Keberanian Moral KPK)",
    question:
      "Saat memverifikasi berkas pengawasan lapangan, seorang auditor muda menemukan selisih tarif penginapan yang telah disetujui kepala bidangnya yang dulu membimbingnya sejak masa prajabatan. Di tengah saran rekan senior agar selisih kecil itu dibahas secara kekeluargaan, ia tetap menuangkan temuan tersebut dalam kertas kerja resmi dan mempertahankannya pada forum paparan hasil audit. Dimensi utama yang paling mencerminkan keteguhan auditor tersebut dalam kerangka sembilan nilai integritas adalah ...",
    options: [
      {
        id: "a",
        text: "Nilai kedisiplinan kelompok inti karena ia menepati tenggat kertas kerja dan menjaga ketertiban audit.",
      },
      {
        id: "b",
        text: "Nilai keberanian kelompok sikap karena ia menyuarakan kebenaran temuan yang menantang desakan senior.",
      },
      {
        id: "c",
        text: "Nilai kemandirian kelompok etos karena ia menuntaskan telaah kuitansi secara swadaya bebas intervensi.",
      },
      {
        id: "d",
        text: "Nilai kesederhanaan kelompok etos karena ia menjaga kewajaran biaya dinas dan mencegah belanja berlebih.",
      },
      {
        id: "e",
        text: "Nilai kepedulian kelompok sikap karena ia merawat ketenteraman tim pengawas serta wibawa unit auditnya.",
      },
    ],
    correct: "b",
    discussion:
      "1. Dalam sembilan nilai integritas KPK, keberanian termasuk kelompok nilai sikap (bersama adil dan peduli), yang bermakna keteguhan hati menyatakan kebenaran dan menolak penyimpangan meskipun menghadapi risiko sosial, relasi kedekatan, atau tekanan senioritas.\n2. Opsi A (kedisiplinan) hanya menyoroti ketepatan waktu dan ketertiban jadwal; opsi C (kemandirian) berfokus pada kemampuan bekerja tanpa bergantung pada orang lain; opsi D (kesederhanaan) menyangkut gaya hidup proporsional; dan opsi E (kepedulian) tidak tepat bila dimaknai sebagai kompromi demi keharmonisan semu.",
  },
  {
    id: "cpns26_twk_int_07",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Independensi Pendataan Sosial dan Netralitas)",
    question:
      "Menjelang pemutakhiran data terpadu kesejahteraan sosial di tahun politik, seorang koordinator relawan calon anggota legislatif mendatangi petugas verifikasi dinas sosial sambil membawa daftar seratus keluarga miskin yang diklaim belum terdata. Ia menawarkan bantuan sukarela timnya untuk mempercepat survei lapangan agar warga miskin segera menerima bantuan. Tindakan paling tepat bagi petugas verifikasi demi menjaga kemurnian tata kelola data publik adalah ...",
    options: [
      {
        id: "a",
        text: "Menggunakan daftar relawan sebagai rujukan awal dan mempercepat verifikasi rumah tangga agar merata.",
      },
      {
        id: "b",
        text: "Melibatkan relawan kandidat dalam pendataan lapangan serta mewajibkan rompi netral beridentitas.",
      },
      {
        id: "c",
        text: "Menerima daftar usulan secara terbatas bagi warga luar daerah pemilihan lalu memasukkannya ke basis data.",
      },
      {
        id: "d",
        text: "Menunda pemutakhiran data kelurahan setempat dan mengalihkan jadwal survei selepas pemungutan suara.",
      },
      {
        id: "e",
        text: "Mengarahkan usulan warga pada musyawarah kelurahan dan verifikasi mandiri bebas perantara partisan.",
      },
    ],
    correct: "e",
    discussion:
      "1. Integritas data publik dan netralitas birokrasi (UU No. 20 Tahun 2023) menuntut agar pendataan penerima bantuan sosial dijalankan murni melalui mekanisme resmi negara (musyawarah desa/kelurahan dan verifikasi objektif petugas berwenang), bebas dari intervensi atau klaim jasa pihak partisan, meskipun tujuannya dibungkus alasan percepatan.\n2. Opsi A, B, dan C membuka celah politisasi bansos dan konflik netralitas; sedangkan opsi D merugikan hak warga miskin yang memang berhak atas pemutakhiran data berkala.",
  },
  {
    id: "cpns26_twk_int_08",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Kejujuran Pelaporan Capaian Kinerja Unit)",
    question:
      "Menjelang penutupan evaluasi tahunan kinerja instansi, capaian penyaluran bantuan alat pertanian di lapangan baru mencapai enam puluh persen. Atasan meminta staf penyusun laporan mengubah angka realisasi menjadi seratus persen dengan alasan sisa barang akan dikirim pada awal bulan depan supaya predikat unit tetap unggul. Sikap berintegritas staf penyusun laporan adalah ...",
    options: [
      {
        id: "a",
        text: "Mencantumkan angka capaian seratus persen agar citra pimpinan daerah tetap baik selama masa penilaian",
      },
      {
        id: "b",
        text: "Menyajikan data realisasi sesuai fakta enam puluh persen serta menjelaskan kendala distribusi apa adanya",
      },
      {
        id: "c",
        text: "Menunda pengiriman laporan kinerja tahunan selama tiga bulan hingga sisa barang seluruhnya tiba di desa",
      },
      {
        id: "d",
        text: "Mengubah indikator target tahunan di dokumen perencanaan supaya persentase serapan tampak menyentuh puncak",
      },
      {
        id: "e",
        text: "Membubuhkan catatan kaki terpisah sambil tetap mencetak angka penuh pada ringkasan eksekutif untuk atasan",
      },
    ],
    correct: "b",
    discussion:
      "Integritas akuntabilitas dan kejujuran menuntut pelaporan capaian kinerja disusun sesuai bukti lapangan yang sah. Manipulasi data realisasi (laporan kinerja fiktif) merusak pengambilan keputusan kebijakan dan mengaburkan pengawasan penggunaan anggaran negara.",
  },
  {
    id: "cpns26_twk_int_09",
    type: "TWK Integritas",
    category: "Gratifikasi Pengecualian vs Wajib Lapor",
    question:
      "Manakah situasi berikut yang paling tepat dikategorikan sebagai penerimaan yang WAJIB ditolak atau dilaporkan sebagai gratifikasi kepada KPK/UPG?",
    options: [
      {
        id: "a",
        text: "ASN menerima tas seminar dan buku catatan standar berlogo penyelenggara yang dibagikan merata kepada seluruh peserta lokakarya resmi.",
      },
      {
        id: "b",
        text: "ASN menerima hadiah ulang tahun dari orang tua kandungnya yang tidak memiliki hubungan usaha maupun konflik kepentingan dengan instansi.",
      },
      {
        id: "c",
        text: "ASN menerima honorarium narasumber resmi dari instansi lain sesuai standar biaya dan surat tugas atasan tanpa pembiayaan ganda.",
      },
      {
        id: "d",
        text: "ASN pengawas proyek menerima voucher hotel dari kontraktor sebagai ucapan terima kasih setelah serah terima pekerjaan selesai.",
      },
      {
        id: "e",
        text: "ASN menerima piagam penghargaan dan plakat resmi dari pemerintah daerah atas capaian inovasi pelayanan publik tingkat provinsi.",
      },
    ],
    correct: "d",
    discussion:
      "1. Voucher hotel dari kontraktor kepada pengawas proyek berhubungan langsung dengan jabatan dan berisiko menimbulkan benturan kepentingan atau tanam budi, meskipun diserahkan sesudah serah terima pekerjaan; penerimaan ini wajib ditolak atau dilaporkan ke KPK/UPG.\n2. Kenapa bukan A atau C? Seminar kit yang berlaku umum bagi seluruh peserta (A) dan honorarium resmi dari instansi lain sesuai standar biaya tanpa double funding (C) masuk daftar pengecualian wajib lapor menurut Peraturan KPK.",
  },
  {
    id: "cpns26_twk_int_10",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Penggelapan dalam Jabatan Pasal 8)",
    question:
      "Seorang bendahara penerimaan retribusi pasar menempatkan dana setoran tunai para pedagang sebesar Rp80.000.000,00 ke rekening deposito pribadinya selama tiga pekan untuk memperoleh bunga bagi kepentingan sendiri, lalu menyetorkan seluruh pokok dana ke kas daerah sehari sebelum rekonsiliasi bulanan. Berdasarkan kualifikasi delik dalam UU Pemberantasan Tindak Pidana Korupsi, perbuatan bendahara tersebut paling tepat memenuhi unsur ...",
    options: [
      {
        id: "a",
        text: "Perbuatan curang Pasal 7 karena bendahara mengurangi penerimaan daerah yang melemahkan keandalan anggaran.",
      },
      {
        id: "b",
        text: "Pemalsuan buku Pasal 9 karena bendahara menunda pencatatan setoran kas untuk menukar waktu rekonsiliasi.",
      },
      {
        id: "c",
        text: "Pemerasan jabatan Pasal 12 huruf e karena bendahara menekan pedagang pasar demi meraih keuntungan pribadi.",
      },
      {
        id: "d",
        text: "Gratifikasi ilegal Pasal 12B karena bendahara menikmati bunga simpanan dari pengelolaan dana retribusi.",
      },
      {
        id: "e",
        text: "Penggelapan jabatan Pasal 8 karena bendahara memakai uang kas simpanan tugasnya bagi keuntungan pribadi.",
      },
    ],
    correct: "e",
    discussion:
      "1. Pasal 8 UU No. 20 Tahun 2001 memidana pegawai negeri atau orang yang menjalankan jabatan umum yang dengan sengaja menggelapkan uang atau surat berharga yang disimpan karena jabatannya. Mengalihkan uang kas retribusi negara ke rekening deposito pribadi sudah menyempurnakan unsur penggelapan dalam jabatan meskipun pokok dana kemudian disetor kembali.\n2. Opsi A (Pasal 7) berlaku khusus bagi perbuatan curang pemborong/pengawas bangunan atau pasokan TNI/Polri; opsi B (Pasal 9) mensyaratkan pemalsuan buku/daftar pemeriksaan administrasi; opsi C (Pasal 12 huruf e) mensyaratkan pemaksaan kepada pembayar; dan opsi D (Pasal 12B) menyangkut pemberian pihak lain yang berhubungan dengan jabatan.",
  },
  {
    id: "cpns26_twk_int_11",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Pemisahan Aset Publik dan Privat)",
    question:
      "Meneladani ketegasan tokoh penegak hukum Baharuddin Lopa yang memisahkan secara ketat fasilitas negara dari kebutuhan keluarga, seorang kepala balai baru menolak memakai mobil dinas yang sedang kosong pada akhir pekan untuk mengantar pindahan kuliah anaknya meskipun ia sanggup menanggung sendiri seluruh biaya bahan bakar dan tol. Makna keteladanan integritas paling substansial dari sikap pejabat tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Menekan beban perawatan kendaraan operasional guna menjaga efisiensi pagu belanja kantor setiap tahun.",
      },
      {
        id: "b",
        text: "Menghindari kendala klaim asuransi untuk mengantisipasi kerusakan armada di luar hari kerja kedinasan.",
      },
      {
        id: "c",
        text: "Menunjukkan tertib pencatatan inventaris barang milik negara pada daftar arsip bagian rumah tangga.",
      },
      {
        id: "d",
        text: "Menegakkan batas amanah publik dari urusan privat agar pemakaian fasilitas kantor tidak dinormalisasi.",
      },
      {
        id: "e",
        text: "Menjaga kesiapan armada kendaraan dinas untuk kelancaran penjemputan tamu pimpinan pada akhir pekan.",
      },
    ],
    correct: "d",
    discussion:
      "1. Inti keteladanan Baharuddin Lopa adalah prinsip etika publik bahwa barang dan kewenangan negara merupakan amanah rakyat yang tidak boleh dicampuradukkan dengan kepentingan pribadi sekecil apa pun, meski biaya operasional ditanggung sendiri. Keteladanan pimpinan (tone at the top) mencegah normalisasi penyalahgunaan aset negara oleh bawahan.\n2. Opsi A, B, C, dan E semuanya merupakan manfaat administratif atau teknis yang wajar, namun bukan substansi moral integritas yang membedakan sikap berprinsip dari sekadar kehati-hatian prosedural.",
  },
  {
    id: "cpns26_twk_int_12",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Keadilan Antrean Tanpa Jalur Khusus Kerabat)",
    question:
      "Saat loket pelayanan sertifikasi halal penuh oleh puluhan pelaku usaha mikro yang mengantre sejak subuh, seorang kerabat atasan datang terlambat sambil menyerahkan map permohonan lewat pintu samping agar segera dicetak lebih dahulu pada pagi itu juga. Tindakan petugas loket yang menegakkan prinsip keadilan pelayanan publik adalah ...",
    options: [
      {
        id: "a",
        text: "Memproses permohonan kerabat atasan di meja belakang guna menjaga kelancaran hubungan kerja internal",
      },
      {
        id: "b",
        text: "Membuka loket tambahan dadakan khusus tamu pejabat pimpinan supaya antrean umum tidak merasa terganggu",
      },
      {
        id: "c",
        text: "Meminta tamu tersebut mengambil nomor antrean reguler sehingga seluruh warga dilayani sesuai urutan loket",
      },
      {
        id: "d",
        text: "Menitipkan berkas kerabat atasan kepada petugas arsip untuk dicetak khusus pada jam istirahat makan siang",
      },
      {
        id: "e",
        text: "Mendahulukan pencetakan berkas tamu kehormatan apabila telah mengantongi surat pengantar dari kepala bidang",
      },
    ],
    correct: "c",
    discussion:
      "Nilai keadilan dan anti-diskriminasi menuntut aparatur melayani seluruh masyarakat sesuai urutan dan prosedur yang berlaku tanpa keistimewaan karena kedekatan kekerabatan atau jabatan (tanpa jalur orang dalam), demi menjaga integritas birokrasi dan kesetaraan hak warga.",
  },
  {
    id: "cpns26_twk_int_13",
    type: "TWK Integritas",
    category: "Whistleblowing System (WBS) & Saluran Pelaporan",
    question:
      "Nadia mengetahui adanya dugaan pemotongan dana operasional kegiatan oleh oknum di unitnya, lengkap dengan bukti transfer dan daftar tanda tangan fiktif. Langkah pelaporan yang paling mencerminkan integritas dan akuntabilitas tata kelola ASN adalah:",
    options: [
      {
        id: "a",
        text: "Memublikasikan salinan dokumen internal beserta bukti transfer ke ruang publik digital agar pengawasan masyarakat berjalan lebih cepat.",
      },
      {
        id: "b",
        text: "Menyampaikan temuan tersebut secara terbuka dalam forum rapat evaluasi unit agar oknum terkait segera memberikan klarifikasi langsung.",
      },
      {
        id: "c",
        text: "Menyimpan salinan bukti di arsip pribadi sambil menunggu jadwal audit reguler BPK akhir tahun demi menjaga kondusivitas internal unit.",
      },
      {
        id: "d",
        text: "Melaporkan temuan beserta bukti pendukung melalui saluran Whistleblowing System resmi instansi, APIP/Inspektorat, atau KPK.",
      },
      {
        id: "e",
        text: "Menghubungi oknum terduga secara tertulis untuk mendorong pengembalian dana operasional sebelum pemeriksaan pengawas internal dimulai.",
      },
    ],
    correct: "d",
    discussion:
      "1. Whistleblowing System (WBS), APIP/Inspektorat, atau KPK adalah saluran resmi yang melindungi kerahasiaan identitas pelapor, menjaga keutuhan alat bukti, serta memastikan tindak lanjut investigasi sesuai prosedur hukum.\n2. Kenapa bukan A atau B? Mengunggah dokumen internal ke ruang publik (A) berisiko melanggar kerahasiaan data/UU PDP dan merusak pembuktian, sedangkan membuka temuan di rapat umum (B) memberi celah penghilangan barang bukti oleh terduga.",
  },
  {
    id: "cpns26_twk_int_14",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Disiplin Pemakaian Kendaraan Operasional Dinas)",
    question:
      "Akhir pekan menjelang liburan sekolah, seorang kepala seksi meminta kunci mobil dinas kantor kepada petugas garasi dengan alasan hendak mengantar keluarganya menghadiri acara pernikahan di luar provinsi agar lebih hemat bahan bakar pribadi. Sikap tepat petugas pengelola barang milik negara yang mencerminkan integritas penggunaan fasilitas publik adalah ...",
    options: [
      {
        id: "a",
        text: "Menolak peminjaman mobil dinas untuk keperluan pribadi keluarga dan mencatat dalam kendali garasi",
      },
      {
        id: "b",
        text: "Meminjamkan kendaraan dinas selama kepala seksi bersedia mengganti biaya bahan bakar serta biaya tol pribadi",
      },
      {
        id: "c",
        text: "Mengizinkan pemakaian mobil dinas asalkan pelat nomor kendaraan diganti sementara menggunakan pelat hitam",
      },
      {
        id: "d",
        text: "Meminta persetujuan lisan bendahara pengeluaran supaya penggunaan akhir pekan tetap masuk jam tugas luar",
      },
      {
        id: "e",
        text: "Menyerahkan kunci mobil operasional setelah kepala seksi berjanji menuliskan laporan perjalanan kunjungan",
      },
    ],
    correct: "a",
    discussion:
      "Kendaraan dinas adalah barang milik negara yang hanya boleh digunakan untuk tugas kedinasan. Menjaga pemisahan aset publik dan keperluan pribadi keluarga merupakan wujud nilai integritas disiplin, jujur, dan tanggung jawab aparatur terhadap pengelolaan kekayaan negara.",
  },
  {
    id: "cpns26_twk_int_15",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Kerahasiaan Nilai Perkiraan Sendiri Pengadaan)",
    question:
      "Dua pekan sebelum pembukaan penawaran lelang pembangunan puskesmas, seorang staf teknis pengadaan memberikan rincian harga perkiraan sendiri beserta bocoran kriteria penilaian teknis kepada seorang kenalan direktur perusahaan konstruksi agar dokumen penawarannya tepat sasaran. Dampak hukum dan etika utama tindakan staf teknis tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Membantu panitia pengadaan memperoleh calon penyedia berpengalaman agar proyek puskesmas segera berjalan lancar",
      },
      {
        id: "b",
        text: "Mempercepat proses verifikasi administrasi karena peserta sudah memahami batas atas anggaran sebelum rapat",
      },
      {
        id: "c",
        text: "Merupakan bentuk pendampingan teknis terbuka supaya pelaku usaha lokal mampu bersaing secara berimbang",
      },
      {
        id: "d",
        text: "Pelanggaran tata tertib ringan yang dapat diselesaikan cukup dengan memindahkan staf ke subbagian kearsipan",
      },
      {
        id: "e",
        text: "Pembocoran dokumen strategis merusak persaingan usaha sehat sekaligus melanggar kode etik kerahasiaan jabatan",
      },
    ],
    correct: "e",
    discussion:
      "Rincian Harga Perkiraan Sendiri (HPS) terperinci dan dokumen evaluasi internal sebelum waktunya termasuk informasi rahasia yang wajib dijaga. Membocorkannya kepada satu peserta meniadakan prinsip persaingan sehat dan berpotensi menyeret aparatur ke persekongkolan tindak pidana pengadaan.",
  },
  {
    id: "cpns26_twk_int_16",
    type: "TWK Integritas",
    category: "Faktor Penyebab Korupsi (Fraud Triangle)",
    question:
      "Sebuah unit pelayanan publik sering mengalami pungutan liar di loket manual karena seluruh berkas diperiksa secara tatap muka tanpa antrean transparan, tanpa tarif terpampang jelas, dan tanpa pengawasan atasan. Jika dianalisis dengan teori Fraud Triangle (Donald Cressey), membenahi sistem menjadi layanan daring transparan dengan tarif baku terutama bertujuan menutup unsur:",
    options: [
      {
        id: "a",
        text: "Tekanan ekonomi maupun beban kebutuhan finansial pribadi yang mendorong pegawai mencari penghasilan tambahan (pressure).",
      },
      {
        id: "b",
        text: "Pembenaran perilaku oleh pelaku yang menganggap pungutan kecil sebagai kebiasaan wajar di loket layanan (rationalization).",
      },
      {
        id: "c",
        text: "Kesempatan atau celah sistem akibat lemahnya pengendalian internal dan interaksi tatap muka tertutup tanpa pengawasan (opportunity).",
      },
      {
        id: "d",
        text: "Kapabilitas teknis serta kewenangan struktural pelaku untuk memanipulasi alur verifikasi secara sistematis (capability).",
      },
      {
        id: "e",
        text: "Sifat keserakahan individual aparatur terhadap gaya hidup konsumtif di luar kemampuan penghasilan resmi (greed).",
      },
    ],
    correct: "c",
    discussion:
      "1. Teori Fraud Triangle (Donald Cressey) mengidentifikasi tiga elemen pendorong kecurangan: pressure (tekanan), opportunity (kesempatan), dan rationalization (rasionalisasi). Digitalisasi antrean, kejelasan tarif baku, dan pengawasan menutup celah sistem, yaitu opportunity.\n2. Kenapa bukan D atau E? Capability (D) adalah unsur tambahan pada Fraud Diamond (Wolfe & Hermanson), sedangkan greed (E) merupakan unsur dalam teori GONE (Jack Bologna), bukan Fraud Triangle.",
  },
  {
    id: "cpns26_twk_int_17",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Kejujuran Ilmiah dan Sistem Merit ASN)",
    question:
      "Untuk memenuhi angka kredit publikasi kenaikan jenjang analis kebijakan madya, seorang ketua tim menugaskan staf analis muda menyusun seluruh naskah kajian kebijakan mulai dari pengumpulan data lapangan hingga penulisan analisis. Setelah melakukan penyuntingan tata letak singkat, ketua tim mengajukan naskah tersebut ke jurnal profesi dengan mencantumkan namanya sebagai penulis tunggal atas dasar kedudukan strukturalnya. Prinsip integritas yang dilanggar dalam kasus tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Kepatuhan hierarki jabatan karena penyuntingan tata letak naskah merupakan kewenangan redaksi jurnal.",
      },
      {
        id: "b",
        text: "Kejujuran ilmiah meritokrasi karena pengakuan penulis wajib sesuai dengan kontribusi intelektual nyata.",
      },
      {
        id: "c",
        text: "Efektivitas pembinaan staf karena ketua tim semestinya membagi beban survei lapangan ke seluruh analis.",
      },
      {
        id: "d",
        text: "Keterbukaan data instansi karena publikasi kajian lapangan wajib disetujui sekretaris unit sebelum terbit.",
      },
      {
        id: "e",
        text: "Kemandirian fungsional karena staf analis muda belum berwenang menyusun telaah kebijakan lintas bidang.",
      },
    ],
    correct: "b",
    discussion:
      "1. Dalam etika publikasi ilmiah dan sistem merit ASN (UU No. 20 Tahun 2023), jabatan struktural atau supervisi administratif tidak memberikan hak atas kepenulisan tunggal (ghost/gift authorship). Pengakuan penulis wajib didasarkan pada kontribusi intelektual yang jujur dan proporsional agar kenaikan jenjang karier benar-benar mencerminkan kompetensi nyata.\n2. Opsi A, C, D, dan E meleset dari inti pelanggaran berupa perampasan kredit intelektual dan manipulasi syarat meritokrasi.",
  },
  {
    id: "cpns26_twk_int_18",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Kepatuhan dan Akurasi Pelaporan LHKPN)",
    question:
      "Seorang pejabat pengawas proyek baru saja membeli sebidang tanah menggunakan kredit bank resmi namun sengaja tidak mencantumkannya pada pelaporan harta penyelenggara negara tahun berjalan karena menganggap cicilan kreditnya belum lunas penuh. Kelemahan sikap pejabat tersebut berdasarkan prinsip keterbukaan kekayaan aparatur adalah ...",
    options: [
      {
        id: "a",
        text: "Pelaporan LHKPN cukup mencantumkan rekening tabungan tunai sedangkan aset tanah dilaporkan seusai pensiun",
      },
      {
        id: "b",
        text: "Kewajiban lapor aset hanya berlaku bagi pejabat yang terindikasi menerima pengaduan masyarakat tertulis",
      },
      {
        id: "c",
        text: "Aset yang masih dalam masa angsuran perbankan dibebaskan dari pencatatan harta wajib lapor hingga lunas",
      },
      {
        id: "d",
        text: "Seluruh aset maupun kewajiban utang tetap wajib dilaporkan jujur dalam LHKPN sebagai kontrol transparansi",
      },
      {
        id: "e",
        text: "Pelaporan harta benda atas nama pasangan tidak perlu dimuat sepanjang penghasilan utama berasal dari usaha",
      },
    ],
    correct: "d",
    discussion:
      "Laporan Harta Kekayaan Penyelenggara Negara (LHKPN) berdasarkan UU No. 28 Tahun 1999 dan Peraturan KPK wajib memuat seluruh harta bergerak, tidak bergerak, surat berharga, kas, serta utang/kewajiban secara jujur termasuk kepemilikan pasangan/anak dalam tanggungan, bukan menunggu cicilan lunas.",
  },
  {
    id: "cpns26_twk_int_19",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Sistem Pelaporan Pelanggaran dan Bukti)",
    question:
      "Seorang analis pengadaan menemukan bukti kuat bahwa spesifikasi harga perkiraan sendiri proyek renovasi gedung telah dinaikkan secara terstruktur dengan melibatkan dua senior di bagiannya. Ia ingin pelanggaran tersebut ditindak tuntas sekaligus menjaga keabsahan alat bukti dan keamanan dirinya dari tekanan balasan di tempat kerja. Mekanisme pelaporan yang paling mencerminkan integritas sekaligus ketepatan prosedur hukum adalah ...",
    options: [
      {
        id: "a",
        text: "Menyampaikan laporan bukti terdokumentasi ke kanal resmi APIP maupun KPK untuk perlindungan hukum.",
      },
      {
        id: "b",
        text: "Memublikasikan salinan dokumen harga proyek di forum terbuka dan menggalang pengawasan masyarakat.",
      },
      {
        id: "c",
        text: "Mengungkap dugaan penyimpangan pada rapat evaluasi bulanan guna mengajak rekan kerja menilai bersama.",
      },
      {
        id: "d",
        text: "Menyimpan rapi salinan bukti awal hingga jadwal pemeriksaan reguler badan pemeriksa tiba semester depan.",
      },
      {
        id: "e",
        text: "Menyampaikan ringkasan temuan lisan kepada rekan senior lintas bidang untuk meminta saran penanganan.",
      },
    ],
    correct: "a",
    discussion:
      "1. Dalam kerangka Whistleblowing System (WBS) serta perlindungan pelapor (UU No. 31 Tahun 2014 dan PP No. 43 Tahun 2018), penyampaian laporan disertai bukti awal yang sah melalui kanal resmi (APIP/Inspektorat atau KPK) menjamin kerahasiaan identitas pelapor, keutuhan rantai pembuktian, dan perlindungan hukum dari tindakan balasan.\n2. Opsi B berisiko merusak kerahasiaan penyidikan, memicu penghilangan barang bukti, dan membuka potensi pelanggaran informasi rahasia; opsi C memberi peluang pelaku mengaburkan jejak; opsi D membiarkan kerugian negara terlanjur terjadi; dan opsi E tidak akuntabel serta rawan kebocoran.",
  },
  {
    id: "cpns26_twk_int_20",
    type: "TWK Integritas",
    category: "Disiplin Waktu & Korupsi Waktu Kerja",
    question:
      "Di sebuah kantor pelayanan, beberapa pegawai terbiasa melakukan presensi kehadiran pagi tepat waktu, lalu meninggalkan kantor berjam-jam untuk urusan bisnis pribadi dan baru kembali menjelang jam pulang untuk presensi sore. Dalam pendidikan antikorupsi, perilaku ini dikritik keras karena:",
    options: [
      {
        id: "a",
        text: "Baru memenuhi unsur pelanggaran disiplin apabila atasan langsung melakukan inspeksi mendadak dan menerbitkan berita acara temuan.",
      },
      {
        id: "b",
        text: "Masih dapat ditoleransi dalam batas kewajaran sepanjang target berkas harian unit pelayanan mampu diselesaikan pegawai magang.",
      },
      {
        id: "c",
        text: "Tidak tergolong pelanggaran integritas berat karena sistem mesin presensi elektronik telah merekam kehadiran pegawai secara penuh.",
      },
      {
        id: "d",
        text: "Hanya merupakan persoalan fleksibilitas jam kerja yang cukup diselesaikan dengan teguran lisan tanpa pemotongan tunjangan kinerja.",
      },
      {
        id: "e",
        text: "Merupakan bentuk korupsi waktu yang mengkhianati amanah gaji dari pajak rakyat serta menurunkan mutu layanan publik.",
      },
    ],
    correct: "e",
    discussion:
      "1. Integritas menuntut keselarasan ucapan, presensi, dan kinerja nyata meski tanpa pengawasan. Menerima gaji penuh dari pajak rakyat sambil meninggalkan jam kerja untuk bisnis pribadi merupakan korupsi waktu dan pelanggaran kewajiban jam kerja PP No. 94 Tahun 2021.\n2. Kenapa bukan C? Kepatuhan formal pada mesin presensi (C) justru merupakan manipulasi administratif yang merugikan masyarakat pengguna layanan.",
  },
  {
    id: "cpns26_twk_int_21",
    type: "TWK Integritas",
    category: "Nepotisme & Asas Meritokrasi (UU No. 20 Tahun 2023)",
    question:
      "Seorang kepala bidang berencana merekomendasikan keponakannya yang belum memenuhi syarat kompetensi teknis agar langsung diangkat mengisi posisi analis kebijakan strategis dengan alasan lebih mudah diajak bekerja sama. Dalam sistem kepegawaian ASN, tindakan tersebut bertentangan langsung dengan asas:",
    options: [
      {
        id: "a",
        text: "Desentralisasi fiskal dan perimbangan keuangan dalam pembagian pengelolaan anggaran antara pusat dan daerah.",
      },
      {
        id: "b",
        text: "Praduga tidak bersalah dalam proses pemeriksaan pelanggaran kode etik serta penjatuhan sanksi disiplin pegawai negeri sipil.",
      },
      {
        id: "c",
        text: "Diskresi manajerial yang memberi pimpinan unit keleluasaan memilih tim inti demi mempercepat pencapaian target kinerja bidang.",
      },
      {
        id: "d",
        text: "Sistem merit yang mensyaratkan pengisian jabatan berdasarkan kualifikasi, kompetensi, dan kinerja secara adil tanpa nepotisme.",
      },
      {
        id: "e",
        text: "Kebebasan berkontrak antara pejabat pembina kepegawaian dan pihak eksternal dalam penyediaan tenaga pendukung pemerintahan.",
      },
    ],
    correct: "d",
    discussion:
      "1. UU No. 20 Tahun 2023 tentang ASN mewajibkan manajemen ASN diselenggarakan berdasar sistem merit, yakni kesesuaian kualifikasi, kompetensi, dan kinerja secara objektif, adil, serta bebas dari nepotisme dan intervensi politik.\n2. Kenapa bukan C? Diskresi manajerial (C) tidak boleh melampaui syarat kompetensi jabatan maupun menggantikan mekanisme seleksi objektif yang ditetapkan peraturan perundang-undangan.",
  },
  {
    id: "cpns26_twk_int_22",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Pencegahan Pungutan Liar dalam Layanan Catatan Sipil)",
    question:
      "Meskipun pemerintah menetapkan penerbitan kutipan akta kelahiran dan kartu keluarga gratis tanpa biaya, oknum petugas dinas kependudukan tetap meminta biaya cetak dokumen kepada warga kurang mampu yang datang ke loket kelurahan. Klasifikasi pelanggaran hukum dan administrasi dari perbuatan oknum petugas tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Jasa ketik tambahan sukarela yang diperbolehkan selama besarannya disepakati lisan oleh pemohon di loket",
      },
      {
        id: "b",
        text: "Biaya operasional pemeliharaan mesin cetak kelurahan yang boleh dipungut guna menutupi kekurangan kertas",
      },
      {
        id: "c",
        text: "Pungutan liar dan maladministrasi layanan gratis yang bukan bagian dari ketentuan tarif resmi negara",
      },
      {
        id: "d",
        text: "Retribusi administratif sementara daerah sambil menunggu penerbitan peraturan bupati tentang tarif layanan baru",
      },
      {
        id: "e",
        text: "Kontribusi pembinaan arsip warga yang hasilnya digunakan mendukung kegiatan sosial rukun warga setempat",
      },
    ],
    correct: "c",
    discussion:
      "Meminta bayaran atas layanan publik yang berdasarkan undang-undang bersifat gratis merupakan pungutan liar (pungli) sekaligus maladministrasi dalam UU No. 25 Tahun 2009 tentang Pelayanan Publik serta melanggar nilai integritas keadilan dan amanah jabatan.",
  },
  {
    id: "cpns26_twk_int_23",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Pemalsuan Daftar Pemeriksaan Pasal 9)",
    question:
      "Setelah mengikuti rapat koordinasi nasional selama dua hari yang seluruh akomodasi hotelnya telah dibiayai panitia kementerian pusat, seorang peserta utusan daerah mengubah nomor folio dan tanggal bukti penginapan pada buku kendali pengeluaran resmi satuan kerjanya agar dapat mencairkan klaim biaya penginapan penuh sesuai batas atas perjalanan dinas. Delik khusus dalam UU Pemberantasan Tindak Pidana Korupsi yang secara spesifik menjerat perbuatan mengubah catatan resmi tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Pemerasan jabatan Pasal 12 huruf e karena pegawai menuntut pencairan tinggi kepada bendahara pengeluaran.",
      },
      {
        id: "b",
        text: "Penerimaan gratifikasi Pasal 12B karena pegawai menikmati fasilitas kamar gratis dari panitia kementerian.",
      },
      {
        id: "c",
        text: "Perbuatan curang Pasal 7 karena perubahan faktur menurunkan ketepatan arsip keuangan di satuan kerjanya.",
      },
      {
        id: "d",
        text: "Pemalsuan buku administrasi Pasal 9 karena pegawai sengaja mengubah daftar pemeriksaan dinas negara.",
      },
      {
        id: "e",
        text: "Benturan kepentingan Pasal 12 huruf i karena pegawai bersepakat dengan pengelola hotel penyedia kamar.",
      },
    ],
    correct: "d",
    discussion:
      "1. Pasal 9 UU No. 20 Tahun 2001 secara khusus memidana pegawai negeri atau orang selain pegawai negeri yang diberi tugas menjalankan suatu jabatan umum secara terus-menerus atau sementara waktu, yang dengan sengaja memalsu buku-buku atau daftar-daftar yang khusus untuk pemeriksaan administrasi.\n2. Opsi A (Pasal 12 huruf e) mensyaratkan pemaksaan terhadap pihak lain; opsi B (Pasal 12B) salah karena fasilitas resmi panitia dinas bukan gratifikasi ilegal melainkan melarang klaim ganda (prinsip at cost); opsi C (Pasal 7) menyangkut kecurangan konstruksi/barang pertahanan; dan opsi E (Pasal 12 huruf i) menyangkut keikutsertaan pejabat dalam pengadaan.",
  },
  {
    id: "cpns26_twk_int_24",
    type: "TWK Integritas",
    category: "Kewajiban Menolak & Melapor Honorarium Ganda",
    question:
      "Sebagai narasumber internal yang ditugaskan atas nama jabatan dalam sosialisasi program instansi sendiri, seorang pejabat tetap ditawari amplop honorarium tambahan oleh panitia pelaksana padahal ketentuan standar biaya melarang pembayaran honor narasumber bagi pegawai dari satuan kerja penyelenggara yang sama. Tindakan paling berintegritas adalah:",
    options: [
      {
        id: "a",
        text: "Menerima amplop honorarium tersebut lalu membagikannya secara proporsional kepada seluruh panitia pelaksana dan staf di bidangnya.",
      },
      {
        id: "b",
        text: "Menolak honorarium secara santun dengan menjelaskan larangan standar biaya agar dana tetap sah tercatat di kas negara.",
      },
      {
        id: "c",
        text: "Menerima amplop itu untuk disimpan sementara di brankas unit sambil menunggu konfirmasi resmi dari Inspektorat Jenderal kementerian.",
      },
      {
        id: "d",
        text: "Mengusulkan penggantian honorarium tunai menjadi paket cinderamata atau voucher belanja supaya tidak menyalahi pos belanja honor.",
      },
      {
        id: "e",
        text: "Menerima sebagian honorarium setara jam penyusunan paparan di luar jam kerja dengan menerbitkan tanda terima terpisah bagi panitia.",
      },
    ],
    correct: "b",
    discussion:
      "1. Sesuai Standar Biaya Masukan (SBM), pegawai yang menjadi narasumber pada kegiatan satuan kerja penyelenggara sendiri tidak berhak menerima honorarium tambahan karena hal itu sudah bagian dari tugas pokok jabatannya.\n2. Kenapa bukan A atau D? Membagikan dana tidak sah kepada staf (A) maupun mengalihkannya menjadi voucher/cinderamata (D) tetap melanggar akuntabilitas anggaran dan berpotensi menjadi temuan kerugian negara.",
  },
  {
    id: "cpns26_twk_int_25",
    type: "TWK Integritas",
    category: "Perlindungan Pelapor Pelanggaran (Whistleblower)",
    question:
      "Seorang auditor internal menemukan bukti kuat penggelembungan harga pengadaan alat laboratorium yang melibatkan pejabat eselon di instansinya. Ia khawatir mendapat tekanan karier bila melapor terbuka. Mekanisme paling tepat sesuai tata kelola pemerintahan bersih adalah:",
    options: [
      {
        id: "a",
        text: "Menyimpan dokumen temuan tersebut di arsip pribadi hingga pejabat terkait memasuki masa purnabakti demi menjaga stabilitas organisasi.",
      },
      {
        id: "b",
        text: "Membocorkan kertas kerja audit mentah melalui akun anonim di forum publik agar aparat penegak hukum segera memantau kasus tersebut.",
      },
      {
        id: "c",
        text: "Menyampaikan laporan berbasis bukti otentik melalui WBS resmi instansi/APIP atau KPK yang menjamin kerahasiaan pelapor.",
      },
      {
        id: "d",
        text: "Menghubungi pejabat terkait secara tertutup guna menegosiasikan pengembalian selisih harga pengadaan sebelum laporan audit diterbitkan.",
      },
      {
        id: "e",
        text: "Mencatat temuan mark-up terbatas sebagai catatan pembinaan administratif ringan agar hubungan kerja antarunit di instansi tetap harmonis.",
      },
    ],
    correct: "c",
    discussion:
      "1. Whistleblowing System (WBS) resmi APIP/Inspektorat atau KPK dirancang untuk menampung pengaduan berbasis bukti sekaligus menjamin kerahasiaan identitas dan perlindungan hukum pelapor beritikad baik (didukung LPSK).\n2. Kenapa bukan B atau D? Membocorkan kertas kerja mentah ke publik (B) melanggar kode etik profesi auditor dan merusak pembuktian, sedangkan negosiasi tertutup (D) mengaburkan tindak pidana korupsi yang wajib diproses hukum.",
  },
  {
    id: "cpns26_twk_int_26",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Netralitas Program dan Aset Daerah)",
    question:
      "Tiga bulan sebelum pemungutan suara pemilihan kepala daerah, seorang camat diminta menyesuaikan jadwal bazar pemberdayaan usaha mikro yang dibiayai APBD agar digelar bersebelahan dengan rapat akbar salah satu kandidat petahana, lengkap dengan kemasan bantuan bertuliskan semboyan kampanye kandidat tersebut. Alasan paling mendasar bagi camat untuk menolak penggabungan agenda itu sesuai ketentuan kepegawaian adalah ...",
    options: [
      {
        id: "a",
        text: "Larangan rangkap jabatan ASN karena camat tidak berwenang menjadi panitia kegiatan usaha mikro.",
      },
      {
        id: "b",
        text: "Kewajiban uji kompetensi jabatan karena perubahan jadwal bazar wajib dikaji pejabat fungsional.",
      },
      {
        id: "c",
        text: "Ketentuan rahasia jabatan pegawai karena rincian penerima bazar dilarang diumumkan secara terbuka.",
      },
      {
        id: "d",
        text: "Aturan pembagian kewenangan dinas karena penyelenggaraan bazar mikro berada di luar tugas camat.",
      },
      {
        id: "e",
        text: "Asas netralitas aparatur sipil karena program dan aset daerah dilarang dipakai menguntungkan calon.",
      },
    ],
    correct: "e",
    discussion:
      "1. UU No. 20 Tahun 2023 tentang ASN (asas netralitas) dan PP No. 94 Tahun 2021 tentang Disiplin PNS (Pasal 5 huruf n dan Pasal 14 huruf i) melarang keras PNS memberi dukungan kepada calon kepala daerah dengan memanfaatkan fasilitas, program, anggaran, atau keputusan terkait jabatan yang menguntungkan salah satu pasangan calon.\n2. Opsi A, B, C, dan D keliru mengaitkan kasus dengan larangan rangkap jabatan, uji kompetensi, rahasia jabatan, atau pembagian tugas kewenangan camat, padahal pelanggaran inti dalam kasus adalah politisasi program dan aset APBD yang melanggar asas netralitas ASN.",
  },
  {
    id: "cpns26_twk_int_27",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Keteladanan Kesederhanaan Pejabat di Media Sosial)",
    question:
      "Seorang kepala bidang pengawasan pelayanan publik mengunggah foto penggunaan jam tangan mewah serta kendaraan pribadi keluaran terbaru di akun media sosial pribadinya, lalu berargumen bahwa seluruh barang itu dibeli dari penghasilan sah di luar dinas. Penilaian etika jabatan paling tepat atas perilaku pejabat publik tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Penayangan gaya hidup pribadi di media sosial merupakan hak privat penuh apabila tidak memakai uang dinas",
      },
      {
        id: "b",
        text: "Pamer kemewahan pejabat publik melemahkan kepercayaan masyarakat dan menyimpangi etika kesederhanaan aparatur",
      },
      {
        id: "c",
        text: "Larangan pamer harta hanya berlaku bagi aparat penegak hukum sehingga bidang pelayanan sipil dikecualikan",
      },
      {
        id: "d",
        text: "Unggahan barang mewah diperbolehkan sepanjang akun media sosial memakai nama keluarga serta bukan nama dinas",
      },
      {
        id: "e",
        text: "Pejabat cukup memberi keterangan sumber warisan keluarga pada kolom komentar guna meredam kritik warga",
      },
    ],
    correct: "b",
    discussion:
      "Nilai kesederhanaan dalam sembilan nilai integritas KPK serta etika ASN (UU No. 20 Tahun 2023 jo. SE KemenPANRB/Mendagri tentang pola hidup sederhana) menekankan bahwa pejabat publik wajib menjaga kepatutan dan kewajaran gaya hidup demi menjaga legitimasi dan kepercayaan publik, sekalipun kekayaan berasal dari sumber sah.",
  },
  {
    id: "cpns26_twk_int_28",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Zona Integritas dan Kontrol Diskresi)",
    question:
      "Sebuah kantor layanan perizinan menargetkan predikat Wilayah Bebas dari Korupsi dengan memasang anjungan pendaftaran digital dan poster pakta integritas di ruang tunggu. Namun, kewenangan menyetujui percepatan berkas dan membebaskan persyaratan teknis tambahan masih terpusat pada satu kepala seksi tanpa jejak audit sistem maupun kanal pengaduan independen. Langkah pembenahan kelembagaan paling mendasar agar pencegahan korupsi efektif adalah ...",
    options: [
      {
        id: "a",
        text: "Memangkas monopoli diskresi tertutup lewat standar keputusan baku dan jejak audit sistem terbuka.",
      },
      {
        id: "b",
        text: "Memperbanyak anjungan pendaftaran terpadu dan memperpendek antrean pemohon di ruang tunggu utama.",
      },
      {
        id: "c",
        text: "Menambah intensitas pembinaan kode etik serta pembacaan pakta integritas berkala pada apel pegawai.",
      },
      {
        id: "d",
        text: "Memperluas kanal survei indeks kepuasan warga dan memantau ketepatan terbit izin tiap triwulan.",
      },
      {
        id: "e",
        text: "Meningkatkan skema tunjangan petugas verifikasi serta pembaruan perangkat keras loket pendaftaran.",
      },
    ],
    correct: "a",
    discussion:
      "1. Dalam rumus pencegahan korupsi Robert Klitgaard (Corruption = Monopoly + Discretion - Accountability) serta prinsip Zona Integritas WBK/WBBM, akar kerawanan korupsi layanan publik adalah monopoli kewenangan dan diskresi tertutup tanpa akuntabilitas yang dapat diaudit. Pemangkasan diskresi subjektif disertai jejak audit objektif menutup celah penyimpangan di sumbernya.\n2. Opsi B, C, D, dan E semuanya merupakan perbaikan layanan yang baik, tetapi tidak menyentuh celah struktural berupa kewenangan sepihak kepala seksi yang luput dari pengujian audit.",
  },
  {
    id: "cpns26_twk_int_29",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Suap Aktif vs Suap Pasif Tanpa Penyerahan)",
    question:
      "Seorang direktur perusahaan alat kesehatan mendatangi ketua kelompok kerja pengadaan rumah sakit daerah dan menjanjikan komisi lima persen dari nilai kontrak apabila spesifikasi teknis lelang diarahkan ke produknya. Ketua kelompok kerja segera menolak tawaran tersebut, menghentikan pertemuan, dan melaporkan peristiwa itu beserta bukti rekaman pesan kepada aparat pengawas. Status hukum perbuatan kedua pihak menurut UU Pemberantasan Tindak Pidana Korupsi adalah ...",
    options: [
      {
        id: "a",
        text: "Belum terpenuhi delik Pasal 5 karena tawaran ditolak serta belum ada serah terima uang maupun kerugian.",
      },
      {
        id: "b",
        text: "Kedua pihak dijerat Pasal 15 tentang percobaan suap hingga hakim menguji itikad ketua kelompok lelang.",
      },
      {
        id: "c",
        text: "Perbuatan direktur termasuk gratifikasi Pasal 12B yang langsung gugur karena pejabat menolak tawaran.",
      },
      {
        id: "d",
        text: "Perbuatan direktur masuk delik Pasal 7 pengadaan karena unsur kerugian keuangan negara belum terwujud.",
      },
      {
        id: "e",
        text: "Direktur memenuhi delik suap aktif Pasal 5 karena janji komisi sekalipun pejabat tegas menolak tawarannya.",
      },
    ],
    correct: "e",
    discussion:
      "1. Pasal 5 ayat (1) huruf a UU No. 20 Tahun 2001 merumuskan suap aktif sebagai perbuatan memberi ATAU MENJANJIKAN sesuatu kepada pegawai negeri/penyelenggara negara agar berbuat atau tidak berbuat sesuatu dalam jabatannya yang bertentangan dengan kewajibannya. Delik ini bersifat formil: cukup dengan adanya janji komisi, perbuatan pemberi sudah selesai secara hukum meski ditolak dan tanpa kerugian negara, sedangkan pejabat yang tegas menolak dan melapor bebas dari delik suap pasif.\n2. Opsi A dan D keliru mensyaratkan serah terima uang atau kerugian negara; opsi B salah menuduh pejabat yang menolak terlibat percobaan suap; dan opsi C mencampuradukkan janji suap transaksional dengan gratifikasi.",
  },
  {
    id: "cpns26_twk_int_30",
    type: "TWK Integritas",
    category: "Kewajiban Menjaga Kerahasiaan Soal & Dokumen Seleksi",
    question:
      "Rina bertugas membantu tim teknis mencetak dan memverifikasi dokumen penting hasil penilaian seleksi bantuan beasiswa daerah yang belum diumumkan resmi. Seorang kerabat dekat menelepon dan mendesak Rina memberi tahu bocoran status kelulusan anaknya lebih awal. Sikap yang mencerminkan integritas profesi adalah:",
    options: [
      {
        id: "a",
        text: "Menyampaikan informasi kelulusan secara lisan tanpa mengirimkan tangkapan layar dokumen agar tidak meninggalkan jejak digital.",
      },
      {
        id: "b",
        text: "Memberikan isyarat umum mengenai perlu tidaknya menyiapkan berkas daftar ulang tanpa menyebutkan skor maupun status kelulusan.",
      },
      {
        id: "c",
        text: "Menolak tegas secara sopan, menjaga kerahasiaan data hingga pengumuman resmi, dan mengarahkan kerabat memantau portal instansi.",
      },
      {
        id: "d",
        text: "Menyarankan kerabat menghubungi ketua tim seleksi secara langsung agar tanggung jawab konfirmasi informasi tidak berada di tangannya.",
      },
      {
        id: "e",
        text: "Menolak permintaan dengan alasan ketatnya pengawasan atasan pada periode ini sembari berjanji memberi informasi lebih awal lain waktu.",
      },
    ],
    correct: "c",
    discussion:
      "1. Menjaga kerahasiaan informasi jabatan sampai waktu pengumuman resmi merupakan kewajiban sumpah ASN sekaligus menjaga asas keadilan akses informasi bagi seluruh peserta seleksi.\n2. Kenapa bukan A atau B? Memberi tahu lisan tanpa tangkapan layar (A) maupun memberikan isyarat samar tentang daftar ulang (B) sama-sama merupakan pembocoran rahasia jabatan dan perlakuan istimewa berbasis kekerabatan.",
  },
  {
    id: "cpns26_twk_int_31",
    type: "TWK Integritas",
    category: "Sanksi Disiplin PNS & Tanggung Jawab Atasan (PP No. 94 Tahun 2021)",
    question:
      "Seorang pejabat pengawas mengetahui bahwa salah satu bawahannya tidak masuk kerja tanpa alasan sah selama 12 hari kerja kumulatif dalam setahun, namun ia sengaja membiarkannya tanpa pemanggilan pemeriksaan karena merasa sungkan. Berdasarkan prinsip PP No. 94 Tahun 2021 tentang Disiplin PNS, sikap atasan tersebut:",
    options: [
      {
        id: "a",
        text: "Merupakan bentuk pendekatan pembinaan persuasif yang diperbolehkan selama target kinerja tahunan unit tetap dapat dipenuhi tim.",
      },
      {
        id: "b",
        text: "Melanggar kewajiban penegakan disiplin sehingga atasan tersebut dapat dijatuhi hukuman disiplin yang lebih berat akibat pembiaran.",
      },
      {
        id: "c",
        text: "Tidak melanggar kewenangan karena pemeriksaan ketidakhadiran kumulatif menjadi tugas unit SDM bukan atasan langsung.",
      },
      {
        id: "d",
        text: "Dapat dibenarkan secara administratif sepanjang bawahan terkait tetap menyelesaikan berkas tugas dari rumah secara informal.",
      },
      {
        id: "e",
        text: "Belum memerlukan pemanggilan pemeriksaan resmi karena ambang batas hukuman disiplin mangkir baru dihitung setelah 21 hari kerja.",
      },
    ],
    correct: "b",
    discussion:
      "1. Pasal 24 PP No. 94 Tahun 2021 menegaskan bahwa atasan langsung yang tidak memanggil, memeriksa, atau menjatuhkan hukuman disiplin terhadap PNS yang terbukti melanggar dapat dijatuhi hukuman disiplin yang lebih berat.\n2. Kenapa bukan C atau E? Pemeriksaan awal merupakan kewajiban atasan langsung (bukan hanya unit SDM pusat seperti C), dan mangkir 12 hari kerja kumulatif sudah masuk kategori hukuman disiplin sedang (11 sampai 13 hari kerja, bukan menunggu 21 hari seperti E).",
  },
  {
    id: "cpns26_twk_int_32",
    type: "TWK Integritas",
    category: "Pemalsuan Buku/Daftar Administrasi (Pasal 9 UU Tipikor)",
    question:
      "Untuk menutupi selisih stok obat di gudang dinas kesehatan yang telah ia jual secara ilegal, seorang pengelola barang sengaja mengubah angka catatan kartu stok dan laporan inventaris tahunan. Selain penggelapan, perbuatan mengubah catatan administrasi dinas tersebut secara khusus dijerat dalam UU Tipikor sebagai:",
    options: [
      {
        id: "a",
        text: "Kekeliruan teknis pencatatan persediaan barang yang diselesaikan melalui penerbitan berita acara penyesuaian stok akhir tahun.",
      },
      {
        id: "b",
        text: "Perbuatan curang dalam penyerahan barang kebutuhan publik sebagaimana diatur dalam Pasal 7 ayat (1) UU Pemberantasan Tipikor.",
      },
      {
        id: "c",
        text: "Pelanggaran tata kelola kearsipan negara yang dikenai sanksi administratif ringan tanpa memenuhi unsur tindak pidana korupsi.",
      },
      {
        id: "d",
        text: "Benturan kepentingan dalam pengelolaan pengadaan obat pemerintah sebagaimana dimaksud dalam Pasal 12 huruf i UU Tipikor.",
      },
      {
        id: "e",
        text: "Pemalsuan buku atau daftar khusus untuk pemeriksaan administrasi sebagaimana diatur dalam Pasal 9 UU Tipikor.",
      },
    ],
    correct: "e",
    discussion:
      "1. Pasal 9 UU No. 20 Tahun 2001 secara khusus memidana pegawai negeri atau orang yang menjalankan jabatan umum apabila dengan sengaja memalsu buku-buku atau daftar-daftar khusus untuk pemeriksaan administrasi, seperti kartu stok dan inventaris.\n2. Kenapa bukan B atau D? Pasal 7 (B) menyasar kecurangan pemborong/rekanan proyek atau perlengkapan TNI/Polri, sedangkan Pasal 12 huruf i (D) menyasar turut serta pejabat dalam pemborongan/pengadaan, bukan pemalsuan buku pemeriksaan.",
  },
  {
    id: "cpns26_twk_int_33",
    type: "TWK Integritas",
    category: "Konflik Kepentingan pada Pekerjaan Sampingan ASN",
    question:
      "Seorang analis perizinan lingkungan di dinas daerah membuka jasa konsultansi penyusunan dokumen AMDAL bagi perusahaan swasta yang kelak berkas izinnya dinilai oleh dinas tempatnya bekerja. Masalah integritas utama dari praktik tersebut adalah:",
    options: [
      {
        id: "a",
        text: "Timbul benturan kepentingan serius karena pegawai berperan ganda sebagai penyusun dokumen sekaligus pihak di instansi penilai izin.",
      },
      {
        id: "b",
        text: "Pegawai negeri secara mutlak dilarang menguasai keahlian teknis penyusunan dokumen lingkungan yang bersifat komersial di pasar.",
      },
      {
        id: "c",
        text: "Persaingan tarif jasa konsultansi menjadi tidak sehat karena biaya yang ditawarkan pegawai cenderung lebih rendah dari konsultan swasta.",
      },
      {
        id: "d",
        text: "Baru menimbulkan pelanggaran etika apabila pekerjaan konsultansi tersebut dikerjakan pada jam dinas menggunakan komputer kantor.",
      },
      {
        id: "e",
        text: "Hanya berisiko melanggar ketentuan hukum apabila dokumen perusahaan klien yang bersangkutan gagal memenuhi baku mutu lingkungan.",
      },
    ],
    correct: "a",
    discussion:
      "1. Benturan kepentingan terjadi ketika kepentingan finansial pribadi pegawai berpotensi mempengaruhi objektivitas kewenangan instansinya. Merangkap sebagai konsultan bagi pemohon izin di dinas sendiri menciptakan konflik peran regulator-konsultan yang merusak integritas penilaian.\n2. Kenapa bukan D atau E? Konflik kepentingan melekat pada relasi peran ganda tersebut meskipun dikerjakan di malam hari memakai perangkat pribadi (D) dan meskipun berkas klien memenuhi syarat teknis (E).",
  },
  {
    id: "cpns26_twk_int_34",
    type: "TWK Integritas",
    category: "Akuntabilitas Kinerja & Larangan Manipulasi Data Capaian",
    question:
      "Menjelang evaluasi kinerja triwulanan, seorang ketua tim mengusulkan agar data jumlah penerima manfaat pelatihan UMKM dinaikkan 25% dari realisasi sebenarnya supaya serapan dan indikator kinerja unit terlihat mencapai target 100%. Respons paling tepat sebagai anggota tim adalah:",
    options: [
      {
        id: "a",
        text: "Menyetujui penyesuaian angka sementara agar nilai kinerja organisasi tidak turun dan tunjangan kinerja seluruh pegawai tetap terjaga.",
      },
      {
        id: "b",
        text: "Menyimpan catatan angka realisasi riil pada arsip pribadi sebagai bukti berjaga-jaga sambil tetap mengirim data yang dinaikkan.",
      },
      {
        id: "c",
        text: "Menolak manipulasi data, melaporkan capaian sesuai bukti kehadiran riil beserta analisis kendala dan rencana perbaikan konkret.",
      },
      {
        id: "d",
        text: "Meminta ketua tim menandatangani laporan capaian secara tunggal agar pertanggungjawaban administratif tidak membebani anggota tim.",
      },
      {
        id: "e",
        text: "Menyesuaikan target jumlah peserta dalam dokumen rencana kerja secara sepihak agar persentase capaian tampak mencapai target penuh.",
      },
    ],
    correct: "c",
    discussion:
      "1. Laporan kinerja yang jujur berbasis bukti riil menjadi landasan evaluasi kebijakan dan alokasi anggaran berikutnya. Menyampaikan realisasi apa adanya lengkap dengan analisis kendala dan rencana perbaikan mencerminkan kejujuran serta akuntabilitas publik.\n2. Kenapa bukan B atau E? Mengirim angka palsu meski menyimpan catatan pribadi (B) tetap merupakan manipulasi pelaporan, sedangkan mengubah target perencanaan tanpa persetujuan pejabat berwenang (E) melanggar tata kelola kinerja.",
  },
  {
    id: "cpns26_twk_int_35",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Gratifikasi Wajib Lapor vs Berlaku Umum)",
    question:
      "Seorang anggota kelompok kerja pengadaan menginap bersama keluarganya saat cuti di sebuah hotel yang rutin menjadi lokasi rapat kementeriannya. Hotel tersebut menyediakan potongan tarif 15 persen secara terbuka di situs web bagi seluruh pemegang kartu debit bank nasional, namun manajer pemasaran hotel juga menawarkan tambahan potongan khusus 40 persen khusus bagi pejabat pengadaan kementerian itu. Klasifikasi pengendalian gratifikasi yang paling tepat atas kedua potongan tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Kedua potongan bebas dari pelaporan KPK karena pemakaian kamar berlangsung di masa cuti keluarga.",
      },
      {
        id: "b",
        text: "Potongan 15 persen berlaku umum bebas lapor, sementara potongan khusus 40 persen wajib dilaporkan.",
      },
      {
        id: "c",
        text: "Kedua potongan wajib dilaporkan ke KPK dalam 30 hari kerja karena hotel merupakan mitra kementerian.",
      },
      {
        id: "d",
        text: "Potongan khusus 40 persen bebas lapor selama penghematan totalnya berada di bawah Rp10.000.000,00.",
      },
      {
        id: "e",
        text: "Potongan 15 persen dilaporkan ke UPG instansi, sementara potongan khusus 40 persen dicatat LHKPN.",
      },
    ],
    correct: "b",
    discussion:
      "1. Berdasarkan Peraturan KPK tentang Pelaporan Gratifikasi (negative list), diskon, rabat, atau voucer yang berlaku umum bagi masyarakat luas tanpa memandang jabatan (potongan 15 persen di situs web) tidak wajib dilaporkan. Sebaliknya, potongan khusus 40 persen yang diberikan eksklusif karena jabatan pengadaan wajib ditolak, atau jika terlanjur diterima wajib dilaporkan ke KPK paling lambat 30 hari kerja sejak diterima (Pasal 12C UU 20/2001).\n2. Opsi A keliru karena status cuti tidak menghapus keterkaitan jabatan; opsi C terlalu luas karena potongan publik berlaku umum dikecualikan; opsi D salah kaprah karena batas Rp10 juta hanya mengatur beban pembuktian (Pasal 12B), bukan batas boleh menerima gratifikasi; dan opsi E salah prosedur.",
  },
  {
    id: "cpns26_twk_int_36",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Faktor Sistemik dan Individual Teori GONE)",
    question:
      "Sebuah instansi telah menaikkan tunjangan kinerja pegawai secara signifikan dan mewajibkan pelatihan etika publik setiap triwulan. Meski demikian, praktik penggelembungan nota pengadaan barang habis pakai masih berulang karena satu petugas yang sama memegang kendali pemesanan, penerimaan barang, sekaligus persetujuan tagihan, sementara pelanggar yang tertangkap hanya mendapat teguran lisan. Dalam kerangka Teori GONE Jack Bologna, akar masalah yang belum tersentuh reformasi instansi itu adalah ...",
    options: [
      {
        id: "a",
        text: "Faktor individual berupa keserakahan dan kebutuhan karena kesejahteraan pegawai dinilai masih perlu naik.",
      },
      {
        id: "b",
        text: "Faktor individual berupa kebutuhan dan pengungkapan karena pegawai belum mendalami standar etika belanja.",
      },
      {
        id: "c",
        text: "Faktor generik berupa keserakahan dan kesempatan karena perilaku konsumtif memicu monopoli wewenang.",
      },
      {
        id: "d",
        text: "Faktor individual berupa kesempatan dan rasionalisasi karena pelatihan etika belum menyasar perencana.",
      },
      {
        id: "e",
        text: "Faktor generik berupa kesempatan dan pengungkapan karena fungsi menyatu dengan sanksi terlalu ringan.",
      },
    ],
    correct: "e",
    discussion:
      "1. Teori GONE (Jack Bologna) membagi penyebab korupsi menjadi dua faktor individual (Greed/keserakahan dan Need/kebutuhan) serta dua faktor generik/sistemik organisasi (Opportunity/kesempatan akibat lemahnya kontrol dan pemisahan fungsi, serta Exposure/pengungkapan dan konsekuensi hukuman yang tidak menjerakan). Kenaikan tunjangan dan pelatihan etika baru menyentuh sisi individual, sementara monopoli tiga fungsi oleh satu orang (Opportunity) dan sanksi ringan berupa teguran lisan (Exposure) belum dibenahi.\n2. Opsi A, B, C, dan D keliru mengelompokkan faktor individual vs generik atau mencampurkan istilah Fraud Triangle (rasionalisasi) ke dalam Teori GONE.",
  },
  {
    id: "cpns26_twk_int_37",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Kepatuhan Etik Menolak Suap Percepatan Izin)",
    question:
      "Seorang kenalan lama pengusaha mendatangi meja kerja analis verifikasi perizinan berusaha sambil menyelipkan amplop berisi uang tunai di dalam berkas permohonan izin klinik guna mempercepat penerbitan persetujuan sebelum pemeriksaan lokasi selesai. Langkah awal paling tegas dan sesuai standar pengendalian integritas adalah ...",
    options: [
      {
        id: "a",
        text: "Menolak amplop seketika di tempat secara tegas dan memproses permohonan izin sesuai tahapan verifikasi resmi",
      },
      {
        id: "b",
        text: "Menerima amplop itu terlebih dahulu sebagai dana titipan administrasi supaya tamu tidak tersinggung saat rapat",
      },
      {
        id: "c",
        text: "Mengalihkan isi amplop ke kotak sumbangan panti asuhan agar tidak tercatat sebagai penerimaan dana pribadi",
      },
      {
        id: "d",
        text: "Meminta staf loket mengembalikan amplop melalui kurir besok paginya sesudah berkas perizinan selesai dicetak",
      },
      {
        id: "e",
        text: "Menyimpan amplop pada laci meja kerja guna diserahkan kepada inspektorat apabila audit tahunan berlangsung",
      },
    ],
    correct: "a",
    discussion:
      "Pemberian yang disertai kesepakatan atau niat memengaruhi keputusan jabatan (mempercepat izin tanpa prosedur verifikasi) merupakan unsur suap (Pasal 5/12 UU Tipikor). Penolakan secara tegas dan langsung menjaga kemurnian keputusan jabatan tanpa perlu menunggu pelaporan.",
  },
  {
    id: "cpns26_twk_int_38",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Persaingan Sehat Spesifikasi Pengadaan)",
    question:
      "Ketika menyusun dokumen spesifikasi teknis pengadaan tiga ratus unit komputer jinjing untuk perangkat daerah, seorang perencana memasukkan fitur perangkat keras eksklusif milik satu merek tertentu karena teknisi kantornya sudah akrab dengan layanan purnajual merek tersebut dan ingin meminimalkan kendala pemeliharaan. Ditinjau dari prinsip tata kelola pengadaan barang dan jasa pemerintah yang berintegritas, kelemahan mendasar tindakan tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Prinsip efisiensi pengadaan karena pemilihan satu merek menaikkan biaya perawatan jangka panjang.",
      },
      {
        id: "b",
        text: "Prinsip akuntabilitas kontrak karena teknisi kantor dilarang memberi masukan bagi perencana unit.",
      },
      {
        id: "c",
        text: "Prinsip persaingan sehat karena spesifikasi lelang wajib berbasis fungsi teknis bukan satu merek.",
      },
      {
        id: "d",
        text: "Prinsip keterbukaan informasi karena spesifikasi komputer jinjing wajib disetujui dewan daerah.",
      },
      {
        id: "e",
        text: "Prinsip efektivitas belanja karena pengadaan ratusan komputer wajib memakai penunjukan langsung.",
      },
    ],
    correct: "c",
    discussion:
      "1. Sesuai prinsip pengadaan barang dan jasa pemerintah (Perpres No. 16 Tahun 2018 jo. Perpres No. 12 Tahun 2021), spesifikasi teknis dalam tender terbuka wajib disusun berbasis kinerja fungsional yang menjamin persaingan usaha sehat dan dilarang mengarah pada merek tertentu kecuali pada pengecualian terbatas (suku cadang, bagian sistem eksisting, atau e-purchasing katalog).\n2. Opsi A meleset karena persoalan pokok bukan jaminan biaya perawatan; opsi B keliru karena masukan teknis objektif diperbolehkan selama tidak mengunci merek; opsi D dan E salah menyebutkan kewenangan persetujuan DPRD maupun kewajiban penunjukan langsung.",
  },
  {
    id: "cpns26_twk_int_39",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Tindak Lanjut Rekomendasi Pemeriksaan Keuangan)",
    question:
      "Laporan hasil pemeriksaan badan audit eksternal mencatat adanya kelebihan pembayaran kontrak pengadaan buku pelajaran dan mewajibkan penyetoran kembali ke kas daerah. Pejabat penanggung jawab berencana menunda tindak lanjut hingga tahun anggaran berikutnya dengan alasan menunggu rapat evaluasi pergantian kepala dinas. Berdasarkan ketentuan pemeriksaan keuangan negara, batas hukum kewajiban tindak lanjut tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Pejabat boleh menangguhkan penyetoran pengembalian negara hingga dua tahun selama surat keberatan diajukan",
      },
      {
        id: "b",
        text: "Kewajiban pengembalian kas daerah cukup dialihkan menjadi pemotongan alokasi anggaran pemeliharaan kantor",
      },
      {
        id: "c",
        text: "Tanggung jawab tindak lanjut otomatis berpindah ke pejabat pengganti apabila kontrak ditandatangani lama",
      },
      {
        id: "d",
        text: "Pejabat wajib menindaklanjuti rekomendasi audit selambatnya enam puluh hari sesudah laporan resmi diterima",
      },
      {
        id: "e",
        text: "Rekomendasi badan pemeriksa bersifat saran administratif tahunan sehingga sanksinya hanya teguran tertulis",
      },
    ],
    correct: "d",
    discussion:
      "Pasal 20 ayat (2) dan (3) UU No. 15 Tahun 2004 tentang Pemeriksaan Pengelolaan dan Tanggung Jawab Keuangan Negara mewajibkan pejabat menindaklanjuti rekomendasi hasil pemeriksaan BPK serta menyampaikan jawaban paling lambat 60 hari setelah laporan diterima. Ketidakpatuhan dapat berujung sanksi administratif maupun pidana.",
  },
  {
    id: "cpns26_twk_int_40",
    type: "TWK Integritas",
    category: "Integritas Moral Saat Menghadapi Perintah Atasan yang Melawan Hukum",
    question:
      "Atasan langsung memerintahkan Anda secara lisan untuk meloloskan verifikasi berkas pencairan hibah sebuah yayasan yang jelas-jelas belum melampirkan laporan pertanggungjawaban tahun sebelumnya, dengan alasan yayasan itu dekat dengan tokoh berpengaruh. Sikap berintegritas paling tepat adalah:",
    options: [
      {
        id: "a",
        text: "Meloloskan berkas dengan meminta atasan menerbitkan nota dinas persetujuan tertulis agar seluruh risiko hukum beralih ke pimpinan.",
      },
      {
        id: "b",
        text: "Meloloskan tahap verifikasi awal sambil mensyaratkan yayasan menyusulkan laporan pertanggungjawaban setelah pencairan dana terbit.",
      },
      {
        id: "c",
        text: "Menangguhkan pemrosesan berkas di meja kerja tanpa menerbitkan catatan hasil verifikasi resmi guna menghindari konflik dengan atasan.",
      },
      {
        id: "d",
        text: "Menolak secara santun dengan dasar aturan hibah, menerbitkan catatan verifikasi tertulis objektif, dan melapor berjenjang bila ditekan.",
      },
      {
        id: "e",
        text: "Menegur atasan secara terbuka di hadapan seluruh pegawai verifikasi agar intervensi terhadap pencairan hibah tidak kembali terulang.",
      },
    ],
    correct: "d",
    discussion:
      "1. Loyalitas ASN dalam BerAKHLAK adalah kesetiaan kepada Pancasila, UUD NRI 1945, NKRI, dan peraturan perundang-undangan, bukan ketaatan pada perintah melawan hukum. Penolakan santun berbasis regulasi + berita acara verifikasi objektif melindungi keuangan negara dan diri pegawai.\n2. Kenapa bukan A atau B? Perintah tertulis atasan yang jelas melanggar hukum (A) tidak menghapus tanggung jawab hukum pelaksana, sedangkan mencairkan hibah sebelum syarat LPJ terpenuhi (B) melanggar ketentuan pengelolaan hibah daerah.",
  },
];

export const CPNS_TWK_INTEGRITAS_QUESTIONS: QuestionItem[] = [
  ...CPNS_TWK_INTEGRITAS_BASE,
  ...CPNS_TWK_INTEGRITAS_EXPANSION,
];
