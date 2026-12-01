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
      "Seorang bendahara pengeluaran pembantu secara sepihak meminjam uang persediaan kas instansi sebesar Rp25.000.000,00 untuk menalangi kebutuhan pribadi keluarganya dan berencana mengembalikannya sebelum akhir bulan. Meskipun ia berniat mengembalikan dana tersebut, perbuatan itu dalam UU No. 20 Tahun 2001 dikualifikasikan sebagai:",
    options: [
      {
        id: "a",
        text: "Penggelapan dalam jabatan menurut Pasal 8 UU Tipikor karena uang kas negara digunakan untuk kepentingan pribadi tanpa hak.",
      },
      {
        id: "b",
        text: "Pelanggaran administrasi pengelolaan kas yang diselesaikan melalui mekanisme Tuntutan Ganti Rugi apabila dana dikembalikan sebelum audit BPK.",
      },
      {
        id: "c",
        text: "Hubungan utang piutang perdata antara bendahara dan kuasa pengguna anggaran selama dicatat pada buku pembantu kas satuan kerja.",
      },
      {
        id: "d",
        text: "Penyalahgunaan diskresi perbendaharaan menurut Pasal 3 UU Tipikor yang baru dapat dipidana apabila melampaui tutup tahun anggaran.",
      },
      {
        id: "e",
        text: "Penerimaan gratifikasi internal menurut Pasal 12B UU Tipikor yang wajib dilaporkan kepada Unit Pengendalian Gratifikasi dalam 30 hari kerja.",
      },
    ],
    correct: "a",
    discussion:
      "1. Pasal 8 UU No. 20 Tahun 2001 memidana pegawai negeri atau orang yang menjalankan jabatan umum yang sengaja menggelapkan uang atau surat berharga yang disimpan karena jabatannya. Memakai uang persediaan kas negara untuk kebutuhan pribadi memenuhi delik ini meski ada niat mengembalikan.\n2. Kenapa bukan B atau D? Sesuai Pasal 4 UU No. 31 Tahun 1999, pengembalian kerugian negara sebelum audit (B) atau sebelum akhir tahun anggaran (D) tidak menghapus dipidananya pelaku tipikor.",
  },
  {
    id: "cpns26_twk_int_42",
    type: "TWK Integritas",
    category: "Pemalsuan Buku & Daftar Pemeriksaan Administrasi (Pasal 9)",
    question:
      "Untuk menutupi ketidaksesuaian realisasi belanja bahan bakar kendaraan dinas, seorang petugas logistik mengubah angka kilometer dan tanggal faktur pada buku pencatatan resmi instansi sebelum diserahkan kepada auditor internal. Perbuatan tersebut secara khusus memenuhi unsur tindak pidana korupsi berupa:",
    options: [
      {
        id: "a",
        text: "Pemerasan dalam jabatan menurut Pasal 12 huruf e UU Tipikor karena petugas menekan penyedia SPBU agar menerbitkan nota tambahan.",
      },
      {
        id: "b",
        text: "Benturan kepentingan dalam pengadaan barang dan jasa pemerintah sebagaimana dirumuskan dalam Pasal 12 huruf i UU Tipikor.",
      },
      {
        id: "c",
        text: "Pemalsuan buku atau daftar khusus untuk pemeriksaan administrasi sesuai ketentuan Pasal 9 UU Tipikor.",
      },
      {
        id: "d",
        text: "Perbuatan curang dalam penyerahan barang kebutuhan dinas sebagaimana diatur secara khusus pada Pasal 7 ayat (1) UU Tipikor.",
      },
      {
        id: "e",
        text: "Penerimaan hadiah yang berhubungan dengan kekuasaan jabatan sebagaimana diatur dalam Pasal 11 UU Pemberantasan Tipikor.",
      },
    ],
    correct: "c",
    discussion:
      "1. Pasal 9 UU No. 20 Tahun 2001 secara tegas memidana pegawai negeri atau orang yang diberi tugas menjalankan jabatan umum apabila dengan sengaja memalsu buku-buku atau daftar-daftar khusus untuk pemeriksaan administrasi.\n2. Kenapa bukan D atau E? Pasal 7 (D) mengatur kecurangan pemborong/rekanan barang konstruksi atau perlengkapan TNI/Polri, sedangkan Pasal 11 (E) mengatur penerimaan suap/hadiah, bukan rekayasa catatan buku pemeriksaan.",
  },
  {
    id: "cpns26_twk_int_43",
    type: "TWK Integritas",
    category: "Kewajiban Pelaporan LHKPN bagi Penyelenggara Negara",
    question:
      "Seorang pejabat eselon II baru saja dilantik menduduki jabatan strategis pengelola anggaran, namun menunda penyampaian Laporan Harta Kekayaan Penyelenggara Negara (LHKPN) dengan alasan seluruh asetnya merupakan warisan keluarga sebelum menjadi ASN. Penilaian paling tepat atas sikap tersebut adalah:",
    options: [
      {
        id: "a",
        text: "Dapat dibenarkan menurut ketentuan pelaporan harta karena aset warisan sebelum menjabat tidak bersumber dari penghasilan APBN.",
      },
      {
        id: "b",
        text: "Cukup melaporkan rekening penerimaan gaji dan tunjangan kinerja agar privasi kepemilikan harta keluarga besar tetap terlindungi.",
      },
      {
        id: "c",
        text: "Kewajiban pelaporan aset warisan baru berlaku pada penyampaian LHKPN periodik setelah pejabat menduduki jabatan strategis selama lima tahun.",
      },
      {
        id: "d",
        text: "Pelaporan LHKPN cukup disampaikan kepada Inspektorat Jenderal instansi sendiri apabila seluruh aset telah tercatat dalam SPT pajak tahunan.",
      },
      {
        id: "e",
        text: "Keliru, karena UU No. 28 Tahun 1999 dan Peraturan KPK mewajibkan penyelenggara negara melaporkan seluruh harta termasuk warisan.",
      },
    ],
    correct: "e",
    discussion:
      "1. UU No. 28 Tahun 1999 dan Peraturan KPK tentang LHKPN mewajibkan penyelenggara negara melaporkan seluruh harta kekayaan beserta asal-usulnya (hasil sendiri, warisan, hibah) saat awal menjabat, periodik tahunan, dan akhir menjabat.\n2. Kenapa bukan A atau D? Mencatat warisan sejak awal justru menjadi baseline transparan pembanding kekayaan (bukan dikecualikan seperti A), dan LHKPN wajib disampaikan kepada KPK, tidak tergantikan oleh SPT pajak atau laporan internal Inspektorat (D).",
  },
  {
    id: "cpns26_twk_int_44",
    type: "TWK Integritas",
    category: "Netralitas ASN dalam Pemilu & Pilkada (UU ASN No. 20 Tahun 2023)",
    question:
      "Menjelang pemilihan kepala daerah, seorang ASN aktif menghadiri acara deklarasi salah satu bakal pasangan calon di luar jam kerja lalu membagikan tautan siaran langsung kampanye petahana disertai dukungan tertulis di grup percakapan warga. Menurut UU No. 20 Tahun 2023 dan aturan netralitas ASN, tindakan tersebut:",
    options: [
      {
        id: "a",
        text: "Diperbolehkan sebagai bentuk partisipasi demokrasi warga sepanjang dilakukan pada akhir pekan dan tidak memakai seragam dinas.",
      },
      {
        id: "b",
        text: "Melanggar asas netralitas ASN karena pegawai dilarang menghadiri deklarasi maupun menyebarkan dukungan bagi peserta pemilu.",
      },
      {
        id: "c",
        text: "Baru dikategorikan melanggar hukum apabila tautan kampanye tersebut disebarluaskan menggunakan perangkat atau jaringan internet kantor.",
      },
      {
        id: "d",
        text: "Masih dapat dibenarkan secara etis selama acara deklarasi digelar sebelum penetapan resmi pasangan calon oleh penyelenggara pemilu.",
      },
      {
        id: "e",
        text: "Tidak tergolong pelanggaran disiplin apabila dukungan diberikan kepada kepala daerah petahana sebagai bentuk loyalitas kepada pimpinan.",
      },
    ],
    correct: "b",
    discussion:
      "1. Pasal 2 dan Pasal 9 ayat (2) UU No. 20 Tahun 2023 serta SKB Netralitas ASN melarang pegawai ASN menghadiri deklarasi bakal pasangan calon ataupun menyebarkan dukungan terbuka di ruang digital demi menjaga imparsialitas birokrasi.\n2. Kenapa bukan D atau E? Larangan keberpihakan sudah berlaku sejak tahap penjaringan/bakal calon (bukan setelah penetapan seperti D), dan loyalitas ASN ditujukan kepada negara dan hukum, bukan dukungan elektoral bagi petahana (E).",
  },
  {
    id: "cpns26_twk_int_45",
    type: "TWK Integritas",
    category: "Pengendalian Benturan Kepentingan dalam Rekrutmen",
    question:
      "Anda ditunjuk menjadi anggota panitia seleksi penerimaan pegawai non-ASN pada instansi Anda. Saat memeriksa berkas administrasi, Anda mengetahui salah satu pelamar adalah adik kandung Anda sendiri yang memenuhi persyaratan dasar. Langkah berintegritas yang paling tepat adalah:",
    options: [
      {
        id: "a",
        text: "Tetap melaksanakan penilaian seluruh berkas dengan menerapkan standar kelulusan lebih ketat khusus bagi adik Anda agar tidak dicurigai.",
      },
      {
        id: "b",
        text: "Meminta adik Anda menarik berkas lamaran secara sukarela supaya proses rekrutmen instansi terbebas dari potensi isu nepotisme.",
      },
      {
        id: "c",
        text: "Tetap ikut menilai pada tahap verifikasi berkas administrasi lalu menyerahkan penilaian tahap wawancara kepada anggota panitia lainnya.",
      },
      {
        id: "d",
        text: "Mendeklarasikan hubungan kekerabatan secara tertulis kepada ketua panitia dan mengundurkan diri dari penilaian pelamar terkait.",
      },
      {
        id: "e",
        text: "Menyampaikan hubungan keluarga secara lisan pada rapat pleno kelulusan akhir setelah seluruh nilai ujian peserta selesai direkapitulasi.",
      },
    ],
    correct: "d",
    discussion:
      "1. Pengendalian benturan kepentingan mensyaratkan dua langkah baku sejak awal: deklarasi tertulis (disclosure) kepada pimpinan/ketua panitia dan penarikan diri (recusal) dari seluruh tahapan penilaian yang melibatkan pihak terafiliasi.\n2. Kenapa bukan B atau C? Meminta adik mundur (B) justru merampas hak konstitusional warga negara yang memenuhi syarat, sedangkan ikut menilai di tahap administrasi (C) tetap mengandung konflik kepentingan yang merusak integritas seleksi.",
  },
  {
    id: "cpns26_twk_int_46",
    type: "TWK Integritas",
    category: "Tindak Pidana Perbuatan Curang dalam Pengadaan (Pasal 7)",
    question:
      "Seorang pengawas proyek pembangunan gedung sekolah milik pemerintah sengaja membiarkan kontraktor mengurangi spesifikasi diameter besi tulangan di bawah kontrak demi mempercepat pencairan termin dan menerima imbalan uang. Dalam klasifikasi 30 bentuk tipikor, perbuatan pengawas tersebut erat kaitannya dengan:",
    options: [
      {
        id: "a",
        text: "Gratifikasi pasif menurut Pasal 12B UU Tipikor yang pidananya gugur bila dilaporkan ke UPG dalam 30 hari kerja.",
      },
      {
        id: "b",
        text: "Wanprestasi konstruksi murni hukum perdata yang diselesaikan lewat denda keterlambatan dan pemutusan kontrak.",
      },
      {
        id: "c",
        text: "Penggelapan dalam jabatan menurut Pasal 8 UU Tipikor karena pengawas menyimpan dokumen gambar teknis gedung.",
      },
      {
        id: "d",
        text: "Pelanggaran kode etik profesi jasa konstruksi yang pemeriksaannya berada di majelis kehormatan asosiasi insinyur.",
      },
      {
        id: "e",
        text: "Perbuatan curang yang membahayakan keselamatan umum serta penerimaan suap dalam pengawasan proyek (Pasal 7 dan Pasal 12).",
      },
    ],
    correct: "e",
    discussion:
      "1. Pasal 7 ayat (1) huruf b UU No. 20 Tahun 2001 memidana pengawas pembangunan yang dengan sengaja membiarkan perbuatan curang pemborong yang dapat membahayakan keamanan orang atau barang, disertai delik suap (Pasal 12) karena adanya imbalan uang.\n2. Kenapa bukan A atau B? Imbalan uang untuk membiarkan pengurangan mutu adalah suap transaksional yang tidak bisa diputihkan lewat lapor gratifikasi (A), dan unsur kesengajaan membahayakan keselamatan siswa melampaui wanprestasi perdata biasa (B).",
  },
  {
    id: "cpns26_twk_int_47",
    type: "TWK Integritas",
    category: "Nilai Integritas KPK - Kemandirian & Kerja Keras",
    question:
      "Seorang analis kebijakan muda mendapat tugas menyusun naskah kajian teknis pertama kalinya dengan tenggat dua minggu. Rekan senior menawarkan untuk menyalin hampir seluruh laporan daerah lain dan mengganti nama kabupatennya agar cepat selesai. Sikap yang mencerminkan nilai integritas mandiri dan kerja keras adalah:",
    options: [
      {
        id: "a",
        text: "Mengumpulkan data primer daerah sendiri, menyusun analisis mandiri, serta memakai studi daerah lain sebatas pembanding bersitasi.",
      },
      {
        id: "b",
        text: "Mengadaptasi sebagian besar isi laporan daerah lain yang karakter wilayahnya serupa lalu mencantumkan catatan kaki pada daftar pustaka.",
      },
      {
        id: "c",
        text: "Menugaskan konsultan eksternal menggunakan dana operasional unit agar naskah kajian teknis selesai sesuai standar sebelum tenggat.",
      },
      {
        id: "d",
        text: "Meminta atasan mengalihkan penugasan naskah kajian tersebut kepada analis kebijakan senior yang lebih berpengalaman di bidangnya.",
      },
      {
        id: "e",
        text: "Menyusun ringkasan eksekutif singkat berbasis data sekunder nasional lalu mengusulkan perpanjangan tenggat kajian selama satu bulan.",
      },
    ],
    correct: "a",
    discussion:
      "1. Dalam 9 Nilai Integritas KPK, kemandirian berarti tidak bergantung pada cara instan/curang dan berani memikul tugas sesuai kapasitas, sedangkan kerja keras diwujudkan lewat upaya sungguh-sungguh mengolah data primer dan sitasi pembanding secara jujur.\n2. Kenapa bukan B atau D? Menyalin sebagian besar naskah daerah lain meski diberi catatan kaki (B) tetap menyesatkan kebijakan lokal karena tidak berbasis data primer, sedangkan mengalihkan tugas ke senior (D) menghindari proses belajar mandiri.",
  },
  {
    id: "cpns26_twk_int_48",
    type: "TWK Integritas",
    category: "Perlindungan Pelapor Pelanggaran (Whistleblowing System)",
    question:
      "Seorang staf menemukan indikasi kuat penggelembungan harga pengadaan alat kesehatan oleh pejabat di unitnya. Ia khawatir mengalami intimidasi atau mutasi sepihak bila melapor. Saluran dan prinsip pelaporan paling tepat dalam tata kelola integritas pemerintahan adalah:",
    options: [
      {
        id: "a",
        text: "Membagikan salinan rincian dokumen pengadaan melalui akun anonim media sosial agar aparat penegak hukum cepat melakukan penyelidikan.",
      },
      {
        id: "b",
        text: "Menyimpan bukti transaksi tersebut di arsip pribadi sambil menunggu masa rotasi jabatan pejabat terkait selesai agar posisi tetap aman.",
      },
      {
        id: "c",
        text: "Menyampaikan dugaan mark-up secara terbuka pada forum rapat evaluasi bulanan tanpa membawa dokumen pendukung agar terduga sadar.",
      },
      {
        id: "d",
        text: "Melapor disertai bukti awal objektif via Whistleblowing System resmi instansi, APIP, atau KPK yang melindungi identitas pelapor.",
      },
      {
        id: "e",
        text: "Menemui pejabat terkait secara tertutup untuk meminta revisi nilai kontrak sebagai syarat agar temuan tidak diteruskan ke inspektorat.",
      },
    ],
    correct: "d",
    discussion:
      "1. Whistleblowing System (WBS) pada APIP/Inspektorat atau KPK menyediakan mekanisme kerahasiaan identitas dan perlindungan hukum dari tindakan balasan (didukung LPSK sesuai UU Perlindungan Saksi dan Korban) bagi pelapor beritikad baik.\n2. Kenapa bukan A atau E? Membocorkan dokumen ke media sosial (A) berpotensi merusak keutuhan alat bukti dan melanggar rahasia jabatan, sedangkan menegosiasikan revisi tertutup (E) justru mengaburkan dugaan tindak pidana korupsi.",
  },
  {
    id: "cpns26_twk_int_49",
    type: "TWK Integritas",
    category: "Sanksi Disiplin PNS dalam PP No. 94 Tahun 2021",
    question:
      "Berdasarkan PP No. 94 Tahun 2021 tentang Disiplin PNS, seorang PNS yang menyalahgunakan wewenang atau menerima hadiah/suap yang berhubungan dengan jabatan sehingga berdampak negatif pada instansi dan negara dapat dijatuhi hukuman disiplin tingkat:",
    options: [
      {
        id: "a",
        text: "Hukuman disiplin ringan berupa pernyataan tidak puas secara tertulis disertai kewajiban pembinaan etika selama enam bulan.",
      },
      {
        id: "b",
        text: "Hukuman disiplin berat, mulai penurunan jabatan setingkat lebih rendah hingga pemberhentian dengan hormat tidak atas permintaan sendiri.",
      },
      {
        id: "c",
        text: "Hukuman disiplin sedang berupa pemotongan tunjangan kinerja sebesar 25% selama dua belas bulan tanpa pencabutan jabatan struktural.",
      },
      {
        id: "d",
        text: "Sanksi administratif penundaan kenaikan gaji berkala serta penundaan kenaikan pangkat selama satu tahun sesuai regulasi kepegawaian.",
      },
      {
        id: "e",
        text: "Teguran tertulis dari pejabat pembina kepegawaian disertai pencatatan khusus dalam penilaian sasaran kinerja pegawai tahunan.",
      },
    ],
    correct: "b",
    discussion:
      "1. Pasal 11 dan Pasal 14 PP No. 94 Tahun 2021 menetapkan penyalahgunaan wewenang atau penerimaan imbalan terkait jabatan berdampak negatif pada instansi/negara sebagai pelanggaran disiplin berat (penurunan jabatan 12 bulan, pembebasan jabatan 12 bulan, hingga pemberhentian dengan hormat tidak atas permintaan sendiri).\n2. Kenapa bukan C atau D? Pemotongan tukin 25% selama 12 bulan (C) adalah hukuman disiplin sedang, sedangkan penundaan KGB/pangkat (D) merupakan sanksi rezim lama PP No. 53 Tahun 2010 yang sudah diganti PP No. 94 Tahun 2021.",
  },
  {
    id: "cpns26_twk_int_50",
    type: "TWK Integritas",
    category: "Gratifikasi yang Tidak Wajib Dilaporkan (Negative List KPK)",
    question:
      "Menurut Peraturan KPK No. 2 Tahun 2019 tentang Pelaporan Gratifikasi, manakah di antara penerimaan berikut yang termasuk kategori gratifikasi yang TIDAK wajib dilaporkan karena berlaku umum dan tidak menimbulkan benturan kepentingan?",
    options: [
      {
        id: "a",
        text: "Voucher menginap dua malam di hotel berbintang dari penyedia barang yang sedang mengikuti evaluasi tender di satuan kerja Anda.",
      },
      {
        id: "b",
        text: "Amplop uang ucapan terima kasih sebesar Rp1.500.000,00 dari pemohon perizinan usaha setelah surat keputusan izin resmi diterbitkan.",
      },
      {
        id: "c",
        text: "Seminar kit berupa tas kain dan buku catatan berlogo penyelenggara yang dibagikan merata kepada seluruh peserta konferensi.",
      },
      {
        id: "d",
        text: "Tiket pesawat pulang-pergi kelas bisnis bagi keluarga pejabat yang dibiayai mitra proyek dalam rangka seremoni peresmian fasilitas.",
      },
      {
        id: "e",
        text: "Jam tangan bermerek sebagai bingkisan ulang tahun pribadi dari direktur perusahaan penerima fasilitas subsidi daerah setempat.",
      },
    ],
    correct: "c",
    discussion:
      "1. Peraturan KPK No. 2 Tahun 2019 menetapkan daftar gratifikasi yang tidak wajib dilaporkan (negative list), antara lain seminar kit yang berlaku umum bagi seluruh peserta kegiatan resmi tanpa benturan kepentingan.\n2. Kenapa bukan B atau E? Uang terima kasih dari pemohon izin meski setelah izin terbit (B) serta bingkisan ulang tahun dari direktur mitra penerima subsidi (E) tetap berhubungan dengan jabatan dan wajib ditolak atau dilaporkan ke KPK/UPG.",
  },
  {
    id: "cpns26_twk_int_51",
    type: "TWK Integritas",
    category: "Keadilan & Anti-Diskriminasi Layanan Publik (Nilai Adil)",
    question:
      "Seorang pejabat daerah menelepon petugas loket kependudukan agar berkas kerabatnya langsung dicetak hari itu juga mendahului puluhan warga lain yang sudah mengantre tertib sejak pagi. Prinsip integritas pelayanan publik yang paling tepat diterapkan petugas adalah:",
    options: [
      {
        id: "a",
        text: "Memproses berkas kerabat pejabat tersebut lebih dahulu demi menjaga koordinasi lintas pimpinan serta mencegah hambatan kerja dinas.",
      },
      {
        id: "b",
        text: "Mencetak dokumen tersebut pada waktu jeda istirahat loket agar warga yang duduk di ruang tunggu tidak merasa tersalip antreannya.",
      },
      {
        id: "c",
        text: "Menghentikan sementara seluruh layanan loket untuk berkonsultasi langsung dengan kepala dinas mengenai pengecualian prosedur antrean.",
      },
      {
        id: "d",
        text: "Menetapkan jalur layanan cepat berbayar khusus bagi berkas rekomendasi pimpinan daerah lalu mencatat penerimaan pada kas internal dinas.",
      },
      {
        id: "e",
        text: "Menolak santun permintaan jalur khusus, menjelaskan aturan urutan antrean serta prioritas resmi kelompok rentan, lalu memproses sesuai giliran.",
      },
    ],
    correct: "e",
    discussion:
      "1. Nilai Adil menuntut kesetaraan perlakuan (equality before the service) berdasar SOP baku, bukan relasi kuasa. Menurut UU No. 25 Tahun 2009, prioritas antrean hanya diperuntukkan bagi kelompok rentan (lansia, disabilitas, ibu hamil/menyusui).\n2. Kenapa bukan B atau C? Memproses pada jam istirahat (B) tetap merupakan perlakuan istimewa berbasis nepotisme, sedangkan menghentikan seluruh layanan loket (C) justru merugikan hak puluhan warga yang sedang mengantre.",
  },
  {
    id: "cpns26_twk_int_52",
    type: "TWK Integritas",
    category: "Keterbukaan Informasi Publik (UU No. 14 Tahun 2008)",
    question:
      "Sebuah organisasi pemantau anggaran mengajukan permohonan resmi data rincian paket pengadaan dan realisasi anggaran proyek jalan kabupaten yang sudah selesai dilaksanakan. Sikap badan publik yang menjunjung transparansi dan integritas sesuai UU No. 14 Tahun 2008 adalah:",
    options: [
      {
        id: "a",
        text: "Memberikan informasi terbuka via PPID sesuai klasifikasi sambil mengecualikan data pribadi atau rahasia dagang lewat uji konsekuensi.",
      },
      {
        id: "b",
        text: "Menolak permohonan secara tertulis karena seluruh dokumen realisasi paket pengadaan proyek dikategorikan sebagai rahasia internal daerah.",
      },
      {
        id: "c",
        text: "Menyerahkan dokumen realisasi dengan syarat pemohon menandatangani perjanjian tertulis tidak akan memublikasikan data ke media massa.",
      },
      {
        id: "d",
        text: "Menetapkan tarif layanan informasi khusus di luar biaya penggandaan wajar guna menyaring keseriusan lembaga pemantau anggaran.",
      },
      {
        id: "e",
        text: "Menangguhkan tanggapan hingga melampaui batas waktu sepuluh hari kerja sambil meminta rekomendasi persetujuan terlebih dahulu dari penyedia.",
      },
    ],
    correct: "a",
    discussion:
      "1. Berdasarkan UU No. 14 Tahun 2008 tentang KIP, informasi mengenai perencanaan, pengadaan, dan realisasi anggaran badan publik merupakan informasi terbuka yang disediakan lewat PPID, dengan pengecualian ketat (misalnya data pribadi/rahasia dagang) yang sah melalui uji konsekuensi.\n2. Kenapa bukan B atau C? Dokumen realisasi anggaran proyek selesai bukan rahasia internal (B), dan badan publik tidak berwenang membatasi penggunaan informasi terbuka dengan larangan publikasi (C).",
  },
  {
    id: "cpns26_twk_int_53",
    type: "TWK Integritas",
    category: "Pencegahan Pemecahan Paket Pengadaan (Split Package)",
    question:
      "Untuk menghindari mekanisme tender terbuka yang memakan waktu lebih lama, seorang pejabat pengadaan mengusulkan memecah satu paket belanja komputer senilai Rp800.000.000,00 menjadi lima kontrak kecil masing-masing Rp160.000.000,00 agar dapat dilakukan lewat pengadaan langsung kepada rekanan langganan. Analisis integritas atas usulan tersebut adalah:",
    options: [
      {
        id: "a",
        text: "Strategi percepatan pengadaan yang sah sepanjang seluruh unit komputer yang dikirim memenuhi spesifikasi teknis dan diterima utuh.",
      },
      {
        id: "b",
        text: "Diperbolehkan pada triwulan keempat tahun anggaran berdasarkan asas efektivitas guna mengejar capaian target serapan belanja modal.",
      },
      {
        id: "c",
        text: "Memenuhi ketentuan hukum pengadaan selama kelima kontrak pengadaan langsung ditandatangani dengan lima badan usaha berbadan hukum berbeda.",
      },
      {
        id: "d",
        text: "Melanggar Perpres Pengadaan karena memecah paket secara artifisial demi menghindari tender dan membuka celah persekongkolan.",
      },
      {
        id: "e",
        text: "Dapat dibenarkan secara administratif sepanjang pemecahan paket tersebut memperoleh persetujuan tertulis dari bendahara pengeluaran.",
      },
    ],
    correct: "d",
    discussion:
      "1. Pasal 20 ayat (2) Perpres No. 16 Tahun 2018 jo. Perpres No. 12 Tahun 2021 secara tegas melarang pemecahan paket pengadaan untuk menghindari tender/seleksi. Pemecahan buatan (split package) merusak persaingan sehat, transparansi, dan rawan kolusi.\n2. Kenapa bukan B atau C? Mengejar serapan akhir tahun (B) maupun memakai lima perusahaan berbeda (C) tidak membenarkan pemecahan paket yang satu kesatuan kebutuhan demi menghindari ambang batas tender Rp200.000.000,00.",
  },
  {
    id: "cpns26_twk_int_54",
    type: "TWK Integritas",
    category: "Pertanggungjawaban Perjalanan Dinas (At Cost & Riil)",
    question:
      "Setelah mengikuti rapat koordinasi di luar kota, seorang ASN diminta rekannya meminta nota hotel dengan nominal dinaikkan Rp400.000,00 per malam dari harga asli yang dibayar agar selisihnya bisa dibagi sebagai uang saku tambahan. Sikap berintegritas yang tepat adalah:",
    options: [
      {
        id: "a",
        text: "Menyetujui penyesuaian nota hotel tersebut sepanjang total tarif kamar masih berada di bawah batas maksimal standar biaya masukan.",
      },
      {
        id: "b",
        text: "Menolak mark-up kuitansi, melampirkan bukti bayar riil (at cost), dan mengingatkan rekan atas risiko pidana pemalsuan SPJ.",
      },
      {
        id: "c",
        text: "Menyerahkan pengurusan nota penginapan kepada rekan perjalanan dinas lainnya agar tanda tangan pada kuitansi tidak mencantumkan nama Anda.",
      },
      {
        id: "d",
        text: "Meminta pihak hotel menerbitkan dua lembar kuitansi dengan nominal berbeda sebagai antisipasi apabila auditor melakukan konfirmasi langsung.",
      },
      {
        id: "e",
        text: "Menggunakan selisih tarif hotel tersebut untuk menutupi kekurangan biaya konsumsi tim tanpa mengambil keuntungan pribadi sepeser pun.",
      },
    ],
    correct: "b",
    discussion:
      "1. Pertanggungjawaban biaya penginapan perjalanan dinas pemerintah menganut prinsip at cost (sesuai pengeluaran riil berdasarkan bukti sah), bukan klaim otomatis sesuai batas tertinggi SBM. Menaikkan nominal kuitansi termasuk pemalsuan SPJ dan kerugian negara.\n2. Kenapa bukan A atau E? Pagu SBM (A) merupakan plafon maksimum dan bukan hak lumpsum penginapan, sedangkan mengalihkan selisih fiktif untuk konsumsi tim (E) tetap menyalahi aturan pertanggungjawaban anggaran.",
  },
  {
    id: "cpns26_twk_int_55",
    type: "TWK Integritas",
    category: "Asas Proporsionalitas & Kepastian Hukum dalam Zona Integritas",
    question:
      "Dalam pembangunan Zona Integritas menuju Wilayah Bebas dari Korupsi (WBK) dan Wilayah Birokrasi Bersih dan Melayani (WBBM), indikator utama keberhasilan unit kerja bukan hanya kelengkapan dokumen formal, melainkan:",
    options: [
      {
        id: "a",
        text: "Banyaknya spanduk deklarasi pakta integritas serta publikasi slogan antikorupsi yang dipasang di seluruh area gedung kantor.",
      },
      {
        id: "b",
        text: "Tingginya frekuensi rapat seremonial pencanangan zona integritas bersama tokoh daerah dan peluncuran aplikasi baru setiap tahun.",
      },
      {
        id: "c",
        text: "Terwujudnya layanan bebas pungli/gratifikasi, pengendalian internal nyata, serta tingginya indeks persepsi antikorupsi pengguna.",
      },
      {
        id: "d",
        text: "Penutupan sementara kanal pengaduan daring selama masa survei evaluasi agar catatan keluhan masyarakat tidak menurunkan skor unit.",
      },
      {
        id: "e",
        text: "Kelengkapan arsip sertifikat pelatihan seluruh pegawai yang dilaporkan tepat waktu sebelum tim penilai nasional melakukan verifikasi.",
      },
    ],
    correct: "c",
    discussion:
      "1. Sesuai PermenPANRB tentang Pembangunan Zona Integritas menuju WBK/WBBM, komponen hasil (outcome) berfokus pada birokrasi yang bersih dan akuntabel serta kualitas pelayanan publik yang diukur melalui Survei Persepsi Anti-Korupsi (SPAK) dan Survei Persepsi Kualitas Pelayanan (SPKP).\n2. Kenapa bukan B atau E? Seremoni dan aplikasi baru tanpa manfaat nyata (B) serta kelengkapan dokumen administratif (E) bukan jaminan terwujudnya budaya bersih bebas pungli di mata masyarakat.",
  },
  {
    id: "cpns26_twk_int_56",
    type: "TWK Integritas",
    category: "Larangan Penyalahgunaan Aset & Fasilitas Negara",
    question:
      "Seorang kepala bidang meminjamkan mobil operasional dinas berpelat merah kepada keluarganya selama libur panjang akhir pekan untuk urusan bisnis dan wisata ke luar provinsi sambil mengganti pelat nomornya menjadi pelat hitam agar tidak dikenali warga. Tindakan ini melanggar integritas ASN karena:",
    options: [
      {
        id: "a",
        text: "Menyalahgunakan barang milik negara di luar tugas dinas sekaligus memanipulasi identitas kendaraan guna menghindari pengawasan publik.",
      },
      {
        id: "b",
        text: "Baru memenuhi unsur pelanggaran pengelolaan aset apabila biaya bahan bakar serta tarif tol dibebankan kepada pos anggaran operasional dinas.",
      },
      {
        id: "c",
        text: "Hanya merupakan pelanggaran administratif registrasi kendaraan bermotor tanpa menyentuh ketentuan kode etik dan disiplin kepegawaian ASN.",
      },
      {
        id: "d",
        text: "Masih dapat ditoleransi sebagai fasilitas kesejahteraan tidak langsung bagi pejabat struktural selama kondisi mobil dikembalikan utuh.",
      },
      {
        id: "e",
        text: "Dapat dibenarkan sepanjang kepala bidang telah menerbitkan surat peminjaman sementara internal yang diketahui bagian perlengkapan.",
      },
    ],
    correct: "a",
    discussion:
      "1. Peraturan pengelolaan Barang Milik Negara/Daerah (BMN/BMD) dan kode etik ASN menegaskan bahwa kendaraan dinas operasional hanya digunakan untuk mendukung tugas kedinasan. Memakai aset untuk kepentingan pribadi sambil mengganti pelat dinas menambah unsur manipulasi dan kesengajaan.\n2. Kenapa bukan B atau E? Menanggung BBM secara pribadi (B) ataupun surat peminjaman internal (E) tidak membenarkan pengalihan fungsi fasilitas negara untuk bisnis atau wisata keluarga.",
  },
  {
    id: "cpns26_twk_int_57",
    type: "TWK Integritas",
    category: "Tanggung Jawab Jabatan & Pengawasan Melekat (Waskat)",
    question:
      "Seorang kepala seksi selalu menandatangani berkas pencairan kegiatan yang disodorkan stafnya tanpa pernah memeriksa kelengkapan bukti dukung karena merasa sudah saling percaya. Ketika auditor menemukan kuitansi fiktif dalam berkas yang ia paraf, pertanggungjawaban integritas yang tepat adalah:",
    options: [
      {
        id: "a",
        text: "Kepala seksi bebas dari pertanggungjawaban hukum dan etik karena pemalsuan kuitansi seluruhnya dilakukan secara sepihak oleh staf.",
      },
      {
        id: "b",
        text: "Paraf verifikasi pejabat struktural bersifat pencatatan administratif antarmeja sehingga risiko temuan sepenuhnya ditanggung bendahara.",
      },
      {
        id: "c",
        text: "Tanggung jawab utama beralih kepada auditor internal karena dianggap terlambat memberikan pendampingan berkala pada unit terkait.",
      },
      {
        id: "d",
        text: "Kepala seksi ikut bertanggung jawab atas kelalaian pengawasan melekat (waskat) dan fungsi verifikasi yang melekat pada parafnya.",
      },
      {
        id: "e",
        text: "Penyelesaian cukup dilakukan dengan mengusulkan mutasi staf pembuat kuitansi ke unit lain demi mencegah terulangnya kesalahan berkas.",
      },
    ],
    correct: "d",
    discussion:
      "1. Dalam Sistem Pengendalian Intern Pemerintah (PP No. 60 Tahun 2008), paraf dan tanda tangan pejabat bukan formalitas kosong, melainkan pengesahan bahwa verifikasi substantif dan pengawasan melekat (waskat) telah dijalankan. Kelalaian memverifikasi menimbulkan pertanggungjawaban jabatan.\n2. Kenapa bukan A atau B? Asas saling percaya tidak menggugurkan fungsi kontrol atasan (A), dan tanggung jawab verifikasi tidak bisa dilempar seluruhnya ke bendahara pengeluaran (B).",
  },
  {
    id: "cpns26_twk_int_58",
    type: "TWK Integritas",
    category: "Strategi Nasional Pencegahan Korupsi (Stranas PK)",
    question:
      "Peraturan Presiden No. 54 Tahun 2018 tentang Strategi Nasional Pencegahan Korupsi (Stranas PK) menitikberatkan pencegahan korupsi secara sistemik pada tiga fokus utama, yaitu:",
    options: [
      {
        id: "a",
        text: "Penambahan jumlah pengadilan tipikor daerah, kenaikan tunjangan aparat penegak hukum, serta pembangunan lembaga pemasyarakatan khusus.",
      },
      {
        id: "b",
        text: "Perizinan dan tata niaga, keuangan negara, serta penegakan hukum dan reformasi birokrasi secara terintegrasi.",
      },
      {
        id: "c",
        text: "Penghapusan seluruh rezim perizinan usaha daerah, privatisasi badan usaha milik negara, serta penyusutan formasi pegawai aparatur sipil.",
      },
      {
        id: "d",
        text: "Sentralisasi seluruh pengelolaan anggaran pendapatan dan belanja daerah ke pemerintah pusat serta penghapusan alokasi dana desa.",
      },
      {
        id: "e",
        text: "Pendidikan karakter antikorupsi di perguruan tinggi, pembatasan transaksi tunai masyarakat, serta pengawasan ketat ruang media digital.",
      },
    ],
    correct: "b",
    discussion:
      "1. Pasal 3 Perpres No. 54 Tahun 2018 menetapkan tiga fokus utama Stranas PK: (1) Perizinan dan Tata Niaga, (2) Keuangan Negara (perencanaan, penganggaran, pengadaan elektronik), serta (3) Penegakan Hukum dan Reformasi Birokrasi.\n2. Kenapa bukan A atau E? Stranas PK menitikberatkan pencegahan sistemik berbasis perbaikan tata kelola dan digitalisasi (OSS, e-Katalog, Satu Data), bukan sekadar penambahan sarana peradilan represif (A) atau pembatasan media digital (E).",
  },
  {
    id: "cpns26_twk_int_59",
    type: "TWK Integritas",
    category: "Larangan Pungutan Liar dalam Layanan Administrasi",
    question:
      "Di sebuah kantor kelurahan, warga yang mengurus surat keterangan domisili yang seharusnya gratis kerap diminta menyumbang 'uang kas kebersihan' sebesar Rp20.000,00 tanpa kuitansi resmi oleh oknum petugas. Meskipun nominalnya kecil dan sebagian digunakan untuk membeli air minum kantor, praktik tersebut tetap merupakan:",
    options: [
      {
        id: "a",
        text: "Partisipasi gotong royong swadaya masyarakat kelurahan yang diperbolehkan sepanjang disetujui oleh pengurus rukun warga setempat.",
      },
      {
        id: "b",
        text: "Retribusi pelayanan administrasi tingkat kelurahan yang sah dipungut langsung oleh petugas loket tanpa menunggu peraturan daerah.",
      },
      {
        id: "c",
        text: "Gratifikasi bernilai kecil yang dikecualikan dari kewajiban pelaporan KPK karena nominalnya berada di bawah Rp1.000.000,00.",
      },
      {
        id: "d",
        text: "Diskresi pembiayaan operasional kelurahan sementara yang dibenarkan secara administratif ketika pagu belanja alat tulis kantor menipis.",
      },
      {
        id: "e",
        text: "Pungutan liar (pungli) yang melanggar asas layanan tanpa biaya di luar PNBP atau retribusi resmi serta merusak integritas publik.",
      },
    ],
    correct: "e",
    discussion:
      "1. Setiap pungutan biaya layanan publik wajib memiliki dasar hukum sah (UU/PP PNBP atau Perda Retribusi) dan disetor ke kas negara/daerah dengan bukti resmi. Meminta uang di luar aturan meski bernominal kecil tetap merupakan pungutan liar (petty corruption).\n2. Kenapa bukan B atau C? Retribusi daerah tidak pernah sah tanpa Perda (B), dan ketentuan ambang Rp1.000.000,00 pada gratifikasi (C) hanya berlaku pada penerimaan tertentu non-konflik seperti sumbangan pernikahan/kedukaan, bukan pungutan layanan loket.",
  },
  {
    id: "cpns26_twk_int_60",
    type: "TWK Integritas",
    category: "Etika Penggunaan Data & Informasi Rahasia Jabatan",
    question:
      "Seorang analis data di badan perencanaan mengetahui rencana lokasi pembebasan lahan proyek infrastruktur strategis yang belum diumumkan resmi ke publik. Kerabatnya meminta bocoran peta lokasi tersebut untuk membeli tanah murah terlebih dahulu agar dijual mahal ke pemerintah. Tindakan berintegritas ASN adalah:",
    options: [
      {
        id: "a",
        text: "Menyampaikan kisaran koridor wilayah secara lisan tanpa mengirimkan berkas peta digital agar tidak meninggalkan jejak dokumen resmi.",
      },
      {
        id: "b",
        text: "Memberikan informasi lokasi alternatif terdekat di luar batas proyek agar kerabat tetap memperoleh peluang investasi tanpa merugikan negara.",
      },
      {
        id: "c",
        text: "Menolak membocorkan rahasia jabatan serta menegaskan bahwa penyalahgunaan informasi orang dalam merugikan negara dan melanggar sumpah ASN.",
      },
      {
        id: "d",
        text: "Mengarahkan kerabat menanyakan rencana tata ruang proyek tersebut kepada staf administrasi bidang lain agar tanggung jawab tidak di dirinya.",
      },
      {
        id: "e",
        text: "Menunda jawaban hingga satu hari sebelum pengumuman resmi pemerintah daerah diterbitkan agar selisih waktu informasi dianggap tidak signifikan.",
      },
    ],
    correct: "c",
    discussion:
      "1. UU No. 20 Tahun 2023 dan kode etik ASN mewajibkan aparatur menjaga rahasia jabatan. Membocorkan peta pembebasan lahan memicu spekulasi harga tanah yang membengkakkan beban APBN/APBD dan memenuhi unsur penyalahgunaan informasi jabatan untuk menguntungkan orang lain.\n2. Kenapa bukan A atau E? Membocorkan secara lisan (A) maupun satu hari sebelum pengumuman resmi (E) tetap menciptakan asimetri informasi (insider information) yang melanggar hukum dan asas keadilan publik.",
  },
  {
    id: "cpns26_twk_int_61",
    type: "TWK Integritas",
    category: "Kejujuran Akademik & Kualifikasi Administrasi ASN",
    question:
      "Seorang pegawai ingin cepat memenuhi syarat kenaikan pangkat sehingga mempertimbangkan membeli sertifikat pelatihan dari lembaga tidak resmi tanpa benar-benar mengikuti pembelajaran. Mengapa tindakan ini merusak integritas birokrasi secara mendasar?",
    options: [
      {
        id: "a",
        text: "Baru menimbulkan persoalan hukum kepegawaian apabila lembaga penerbit sertifikat pelatihan tersebut tidak terdaftar secara perpajakan.",
      },
      {
        id: "b",
        text: "Merupakan pemalsuan kualifikasi yang menggerus kompetensi nyata ASN dalam melayani masyarakat sekaligus mencederai sistem merit.",
      },
      {
        id: "c",
        text: "Hanya tergolong pelanggaran administratif ringan yang dapat diperbaiki dengan mengikuti pelatihan susulan pada tahun anggaran berikutnya.",
      },
      {
        id: "d",
        text: "Tidak berdampak pada kualitas pelayanan publik sepanjang pegawai tersebut meraih predikat penilaian kinerja tahunan bernilai baik.",
      },
      {
        id: "e",
        text: "Terutama merugikan keuangan lembaga diklat pemerintah karena berkurangnya jumlah peserta pada program pelatihan resmi setiap tahun.",
      },
    ],
    correct: "b",
    discussion:
      "1. Manajemen ASN berdasarkan sistem merit (UU No. 20 Tahun 2023) menuntut keabsahan kualifikasi, kompetensi, dan kinerja. Membeli sertifikat fiktif tanpa pembelajaran adalah pemalsuan kualifikasi yang merusak mutu layanan publik dan dapat dijatuhi sanksi disiplin berat.\n2. Kenapa bukan C atau D? Sertifikat fiktif bukan pelanggaran administratif ringan yang bisa ditambal belakangan (C) dan tidak bisa dibenarkan oleh nilai SKP tahunan baik (D) karena menyangkut integritas dan kejujuran dasar ASN.",
  },
  {
    id: "cpns26_twk_int_62",
    type: "TWK Integritas",
    category: "Nilai Peduli & Keberanian dalam 9 Nilai Integritas KPK",
    question:
      "Dalam pengawasan penyaluran bantuan sosial pangan di desa terpencil, Anda melihat beras yang dikirim pemasok sebagian besar berkutu dan jauh di bawah standar kualitas kontrak, sementara aparat setempat menyarankan agar tetap dibagikan supaya tidak repot mengurus retur. Sikap yang mencerminkan nilai peduli dan berani adalah:",
    options: [
      {
        id: "a",
        text: "Tetap menyalurkan seluruh paket beras tersebut disertai imbauan kepada warga penerima manfaat agar mencucinya berulang sebelum dimasak.",
      },
      {
        id: "b",
        text: "Menandatangani berita acara serah terima penuh lalu meminta potongan harga pengembalian tunai dari pemasok untuk kas sosial desa setempat.",
      },
      {
        id: "c",
        text: "Memisahkan sebagian beras yang kondisinya masih layak bagi keluarga prioritas dan membagikan sisanya agar jadwal distribusi tidak mundur.",
      },
      {
        id: "d",
        text: "Menyerahkan keputusan penerimaan beras sepenuhnya kepada aparat desa setempat agar Anda tidak menandatangani dokumen serah terima barang.",
      },
      {
        id: "e",
        text: "Menolak penerimaan barang cacat, menyusun berita acara penolakan disertai bukti, menuntut penggantian pemasok, dan melapor ke PPK.",
      },
    ],
    correct: "e",
    discussion:
      "1. Nilai Peduli dalam 9 Nilai Integritas KPK berarti keberpihakan nyata pada martabat dan hak warga penerima manfaat, sedangkan nilai Berani berarti tegas menolak penyimpangan mutu meski didesak mengambil jalan pintas.\n2. Kenapa bukan B atau D? Menandatangani BAST penuh untuk barang cacat meski ada kompensasi tunai (B) melanggar kontrak dan berisiko pidana curang/suap, sedangkan lepas tangan kepada aparat desa (D) mengingkari tugas pengawasan.",
  },
  {
    id: "cpns26_twk_int_63",
    type: "TWK Integritas",
    category: "Kewajiban Menjaga Kesederhanaan & Gaya Hidup ASN",
    question:
      "Mengapa gaya hidup mewah dan pamer kekayaan (flexing) oleh penyelenggara negara atau keluarganya di ruang publik menjadi perhatian serius dalam upaya pencegahan korupsi di Indonesia?",
    options: [
      {
        id: "a",
        text: "Kesenjangan gaya hidup dengan penghasilan resmi menjadi sinyal awal kerawanan korupsi (red flag) sekaligus menggerus kepercayaan publik.",
      },
      {
        id: "b",
        text: "Peraturan perundang-undangan kepegawaian secara mutlak melarang aparatur sipil negara memiliki tabungan, warisan, atau investasi pribadi.",
      },
      {
        id: "c",
        text: "Aktivitas pamer barang mewah di ruang digital secara langsung melanggar ketentuan retribusi iklan dan pajak penghasilan daerah setempat.",
      },
      {
        id: "d",
        text: "Kode etik aparatur mewajibkan seluruh pejabat penyelenggara negara menempati rumah dinas tanpa diperbolehkan memiliki kendaraan pribadi.",
      },
      {
        id: "e",
        text: "Ketentuan disiplin PNS melarang seluruh pegawai negeri sipil dan anggota keluarganya mengoperasikan akun media sosial secara terbuka.",
      },
    ],
    correct: "a",
    discussion:
      "1. Nilai Sederhana dalam 9 Nilai Integritas KPK melatih pengendalian diri terhadap dorongan konsumtif (greed). Dalam pengawasan LHKPN dan pencegahan korupsi, ketidaksesuaian gaya hidup mewah dengan profil penghasilan sah merupakan red flag awal sekaligus melukai empati pembayar pajak.\n2. Kenapa bukan B atau E? ASN tetap berhak memiliki aset/investasi sah yang dilaporkan jujur (B) dan boleh menggunakan media sosial secara bijak (E), namun wajib menjaga kepatutan dan kesederhanaan di ruang publik.",
  },
  {
    id: "cpns26_twk_int_64",
    type: "TWK Integritas",
    category: "Suap Aktif vs Suap Pasif dalam UU Tipikor",
    question:
      "Seorang pengusaha berinisiatif menawarkan uang Rp100.000.000,00 kepada kepala dinas perizinan agar izin lokasi tambangnya disetujui meski melanggar tata ruang, dan kepala dinas tersebut menerima tawarannya. Dalam UU Tipikor, pertanggungjawaban pidana berlaku bagi:",
    options: [
      {
        id: "a",
        text: "Hanya kepala dinas selaku penyelenggara negara penerima uang, sedangkan pengusaha pemberi berstatus saksi korban.",
      },
      {
        id: "b",
        text: "Hanya pengusaha sebagai pihak pertama yang menawarkan uang, sedangkan kepala dinas diproses sanksi disiplin ASN.",
      },
      {
        id: "c",
        text: "Keduanya tidak dapat dipidana korupsi apabila surat keputusan izin tambang segera dibatalkan sebelum beroperasi.",
      },
      {
        id: "d",
        text: "Keduanya, yakni pengusaha sebagai pelaku suap aktif (Pasal 5 ayat 1) dan kepala dinas sebagai penerima suap pasif (Pasal 12 huruf a/b).",
      },
      {
        id: "e",
        text: "Hanya kepala dinas dengan syarat uang suap tersebut terbukti telah dibelanjakan untuk kepentingan pribadi bukan operasional kantor.",
      },
    ],
    correct: "d",
    discussion:
      "1. UU No. 20 Tahun 2001 memidana kedua belah pihak dalam transaksi suap: pengusaha pemberi suap dijerat Pasal 5 ayat (1) atau Pasal 13 (suap aktif), sedangkan kepala dinas penerima suap dijerat Pasal 5 ayat (2) atau Pasal 12 huruf a/b (suap pasif).\n2. Kenapa bukan A atau C? Pengusaha bukan korban pemerasan (A) karena ada kesepakatan kehendak dua arah (meeting of minds), dan pembatalan izin kemudian (C) tidak menghapus delik suap yang sudah sempurna sejak uang/janji diterima.",
  },
  {
    id: "cpns26_twk_int_65",
    type: "TWK Integritas",
    category: "Pemerasan dalam Jabatan (Pasal 12 huruf e UU Tipikor)",
    question:
      "Seorang petugas inspeksi keselamatan kerja mendatangi sebuah pabrik dan mengancam akan mencabut izin operasional pabrik tersebut dengan alasan pelanggaran yang dibuat-buat, kecuali pemilik pabrik menyerahkan uang 'koordinasi' Rp30.000.000,00. Perbuatan petugas tersebut dikategorikan sebagai:",
    options: [
      {
        id: "a",
        text: "Gratifikasi pasif menurut Pasal 12B UU Tipikor yang status hukumnya dapat ditetapkan tidak melawan hukum bila dilaporkan ke UPG.",
      },
      {
        id: "b",
        text: "Suap aktif dan pasif menurut Pasal 5 UU Tipikor karena muncul transaksi pemberian dana antara pengelola pabrik dan petugas pengawas.",
      },
      {
        id: "c",
        text: "Pemerasan dalam jabatan (Pasal 12 huruf e UU Tipikor) karena menyalahgunakan kekuasaan untuk memaksa pihak lain membayar.",
      },
      {
        id: "d",
        text: "Perbuatan curang dalam pelaksanaan pengawasan teknis menurut Pasal 7 UU Tipikor yang diselesaikan lewat denda administratif daerah.",
      },
      {
        id: "e",
        text: "Benturan kepentingan administratif menurut Pasal 12 huruf i UU Tipikor yang cukup ditindaklanjuti pembinaan oleh Inspektorat Daerah.",
      },
    ],
    correct: "c",
    discussion:
      "1. Pasal 12 huruf e UU No. 20 Tahun 2001 memidana pegawai negeri atau penyelenggara negara yang menyalahgunakan kekuasaannya untuk memaksa seseorang memberikan sesuatu atau membayar. Ancaman pencabutan izin dengan dalih dibuat-buat adalah ciri khas pemerasan dalam jabatan.\n2. Kenapa bukan A atau B? Pemerasan berbeda dari gratifikasi (A) maupun suap sukarela (B) karena ada unsur paksaan sepihak dari pejabat sehingga pihak pabrik berada dalam tekanan, bukan kesepakatan bebas.",
  },
  {
    id: "cpns26_twk_int_66",
    type: "TWK Integritas",
    category: "Integritas dalam Pengelolaan Dana Hibah & Bantuan Sosial",
    question:
      "Saat melakukan verifikasi lapangan calon penerima bantuan modal UMKM dari APBD, Anda mendapati salah satu kelompok usaha yang diusulkan ternyata fiktif dan alamatnya merupakan rumah kosong milik kerabat oknum pengusul. Langkah berintegritas yang harus Anda lakukan adalah:",
    options: [
      {
        id: "a",
        text: "Tetap meloloskan usulan tersebut pada daftar sementara karena berkas telah dilengkapi nota pengantar resmi dari pimpinan wilayah.",
      },
      {
        id: "b",
        text: "Mencatat temuan faktual beserta bukti foto/geotag di berita acara, menyatakan tidak layak salur, dan melaporkan ke pimpinan serta APIP.",
      },
      {
        id: "c",
        text: "Meminta oknum pengusul mengganti nama kelompok penerima lain secara lisan tanpa mengubah catatan hasil verifikasi lapangan semula.",
      },
      {
        id: "d",
        text: "Menangguhkan status berkas tanpa penerbitan berita acara verifikasi supaya keputusan pencairan diambil sepenuhnya oleh pejabat pembuat komitmen.",
      },
      {
        id: "e",
        text: "Menyetujui penyaluran separuh nilai bantuan sambil memberi tenggat dua bulan kepada pengusul untuk membentuk kelompok usaha aktif.",
      },
    ],
    correct: "b",
    discussion:
      "1. Verifikasi faktual berbasis bukti lapangan (foto/geotag) dan penolakan pencairan terhadap penerima fiktif merupakan gerbang utama pencegahan korupsi dana hibah/bansos APBD agar bantuan tepat sasaran kepada pelaku UMKM berhak.\n2. Kenapa bukan A atau D? Nota pengantar resmi (A) tidak boleh mengalahkan fakta lapangan, sedangkan menggantung berkas tanpa berita acara (D) membuka celah pencairan ilegal di tahap berikutnya.",
  },
  {
    id: "cpns26_twk_int_67",
    type: "TWK Integritas",
    category: "Prinsip Akuntabilitas & Larangan Laporan Kinerja Fiktif",
    question:
      "Menjelang akhir tahun anggaran, sebuah tim kegiatan belum sempat melaksanakan lokakarya pemberdayaan masyarakat karena keterlambatan persiapan. Ketua tim mengusulkan mencetak daftar hadir dan foto kegiatan rapat internal lama sebagai bukti pertanggungjawaban agar anggaran tidak hangus kembali ke kas negara. Penilaian paling tepat atas usulan tersebut adalah:",
    options: [
      {
        id: "a",
        text: "Dapat dibenarkan secara manajerial demi menjaga capaian serapan anggaran satuan kerja di atas 95% sesuai indikator evaluasi kementerian.",
      },
      {
        id: "b",
        text: "Diperbolehkan sepanjang seluruh dana yang dicairkan disimpan aman di rekening bendahara untuk melaksanakan lokakarya awal tahun depan.",
      },
      {
        id: "c",
        text: "Tidak memenuhi unsur pelanggaran pidana apabila seluruh anggota tim kegiatan menyepakati dan menandatangani berita acara daftar hadir.",
      },
      {
        id: "d",
        text: "Dapat diselesaikan secara administratif dengan mengubah judul laporan pertanggungjawaban menjadi rapat koordinasi persiapan lokakarya.",
      },
      {
        id: "e",
        text: "Termasuk korupsi kegiatan fiktif; anggaran tidak terlaksana wajib dikembalikan ke kas negara disertai evaluasi perencanaan kerja.",
      },
    ],
    correct: "e",
    discussion:
      "1. Mencairkan dana APBN/APBD untuk kegiatan yang tidak pernah dilaksanakan menggunakan daftar hadir dan foto palsu adalah tindak pidana korupsi kegiatan fiktif (Pasal 2/3 dan Pasal 9 UU Tipikor). Anggaran yang tidak terlaksana wajib kembali ke kas negara (SiLPA).\n2. Kenapa bukan B atau D? Menyimpan dana cair lintas tahun anggaran di luar mekanisme resmi (B) dan mengubah judul kegiatan fiktif (D) tetap melanggar asas tahunan anggaran serta akuntabilitas keuangan negara.",
  },
  {
    id: "cpns26_twk_int_68",
    type: "TWK Integritas",
    category: "Sinergi APIP, BPK, dan Aparat Penegak Hukum",
    question:
      "Dalam ekosistem pengawasan keuangan negara di Indonesia, manakah pernyataan yang paling tepat membedakan peran Aparat Pengawasan Intern Pemerintah (APIP/Inspektorat) dengan Badan Pemeriksa Keuangan (BPK)?",
    options: [
      {
        id: "a",
        text: "APIP adalah pengawas internal pemerintahan (pembinaan dan audit intern), sedangkan BPK adalah lembaga eksternal bebas mandiri sesuai UUD 1945.",
      },
      {
        id: "b",
        text: "BPK berada di bawah koordinasi langsung Presiden bidang pengawasan keuangan, sedangkan APIP bertanggung jawab penuh kepada DPR RI.",
      },
      {
        id: "c",
        text: "APIP hanya berwenang memeriksa kepatuhan administrasi pelaksana daerah, sedangkan BPK secara khusus mengaudit kementerian dan BUMN pusat.",
      },
      {
        id: "d",
        text: "APIP memiliki kewenangan menetapkan tersangka serta menjatuhkan hukuman pidana korupsi, sedangkan BPK hanya memberi opini laporan keuangan.",
      },
      {
        id: "e",
        text: "BPK melakukan pengawasan harian terhadap seluruh transaksi berjalan instansi, sedangkan APIP hanya melakukan audit investigasi pascaproyek.",
      },
    ],
    correct: "a",
    discussion:
      "1. Pasal 23E UUD NRI 1945 menetapkan BPK sebagai lembaga negara pemeriksa keuangan eksternal yang bebas dan mandiri serta menyerahkan hasil pemeriksaannya kepada DPR, DPD, dan DPRD. Adapun APIP (BPKP, Itjen, Inspektorat Daerah) adalah pengawas internal pemerintah berdasar PP No. 60 Tahun 2008.\n2. Kenapa bukan B atau D? Kedudukan koordinasi pada opsi B terbalik, dan penetapan tersangka/vonis pidana (D) adalah kewenangan aparat penegak hukum serta pengadilan, bukan APIP.",
  },
  {
    id: "cpns26_twk_int_69",
    type: "TWK Integritas",
    category: "Integritas dalam Pemanfaatan Teknologi Pengadaan (e-Katalog)",
    question:
      "Meskipun transaksi belanja instansi dilakukan melalui e-Katalog yang terbuka, praktik korupsi tetap bisa muncul apabila pejabat pembuat komitmen bersepakat secara tertutup dengan satu penyedia untuk mengunci spesifikasi teknis yang tidak relevan dengan kebutuhan layanan demi menyingkirkan pesaing lain. Prinsip yang dilanggar dari praktik tersebut adalah:",
    options: [
      {
        id: "a",
        text: "Prinsip efisiensi belanja tanpa implikasi hukum pengadaan karena seluruh transaksi pembelian telah tercatat dalam sistem elektronik resmi.",
      },
      {
        id: "b",
        text: "Ketentuan etika pemasaran produk oleh pelaku usaha swasta tanpa menyangkut pertanggungjawaban hukum pejabat pembuat komitmen.",
      },
      {
        id: "c",
        text: "Prinsip otonomi pengadaan daerah dalam memprioritaskan produk unggulan wilayah tertentu di luar daftar katalog elektronik nasional.",
      },
      {
        id: "d",
        text: "Prinsip pengadaan terbuka, adil, bersaing sehat, dan akuntabel karena spesifikasi diarahkan secara kolutif (bid rigging).",
      },
      {
        id: "e",
        text: "Tidak terdapat pelanggaran prinsip pengadaan karena sistem e-Katalog telah meniadakan seluruh potensi benturan kepentingan secara otomatis.",
      },
    ],
    correct: "d",
    discussion:
      "1. Teknologi e-Katalog adalah instrumen transparansi, namun integritas pelaksananya tetap menentukan: mengunci spesifikasi teknis yang tidak relevan demi menyingkirkan pesaing melanggar prinsip terbuka, adil, bersaing sehat, dan akuntabel dalam Perpres Pengadaan.\n2. Kenapa bukan A atau E? Tercatatnya transaksi secara elektronik (A) dan penggunaan e-Katalog (E) tidak otomatis meniadakan kolusi apabila penyusunan spesifikasi di hulu telah diarahkan secara tidak objektif.",
  },
  {
    id: "cpns26_twk_int_70",
    type: "TWK Integritas",
    category: "Kepatuhan Jam Kerja & Disiplin Kehadiran ASN",
    question:
      "Di kantor Anda, beberapa pegawai saling menitipkan kartu akses atau meminjamkan ponsel untuk melakukan presensi digital (absensi daring) agar rekan yang datang terlambat atau pulang lebih awal tetap tercatat hadir penuh dan menerima tunjangan kinerja utuh. Sikap berintegritas yang tepat adalah:",
    options: [
      {
        id: "a",
        text: "Membantu menitipkan presensi dalam kondisi darurat tertentu demi menjaga solidaritas dan keharmonisan kerja antarrekan satu bidang.",
      },
      {
        id: "b",
        text: "Membiarkan praktik tersebut berjalan di unit selama beban penyelesaian tugas harian rekan yang terlambat tidak dialihkan kepada Anda.",
      },
      {
        id: "c",
        text: "Menolak praktik titip presensi karena memanipulasi kehadiran dan hak tunjangan, menjaga disiplin diri, serta melapor ke atasan.",
      },
      {
        id: "d",
        text: "Menyampaikan sindiran secara anonim di media sosial pribadi tanpa menyebut nama instansi agar rekan kerja sadar dengan sendirinya.",
      },
      {
        id: "e",
        text: "Mengikuti pola kelonggaran presensi yang berlaku di unit sambil tetap menyelesaikan seluruh target berkas harian sebelum jam pulang.",
      },
    ],
    correct: "c",
    discussion:
      "1. Titip presensi merupakan pemalsuan data kehadiran untuk memperoleh tunjangan kinerja penuh secara tidak sah (korupsi waktu dan anggaran) yang melanggar PP No. 94 Tahun 2021 tentang Disiplin PNS. Penolakan tegas, keteladanan diri, dan pelaporan perbaikan kontrol adalah langkah berintegritas.\n2. Kenapa bukan A atau E? Solidaritas tim (A) tidak dibangun dengan menutupi kecurangan, dan selesainya target berkas (E) tidak membenarkan manipulasi sistem presensi pegawai.",
  },
  {
    id: "cpns26_twk_int_71",
    type: "TWK Integritas",
    category: "Konsekuensi Hukum Pengembalian Kerugian Negara (Pasal 4)",
    question:
      "Seorang pejabat yang terbukti secara melawan hukum menyalahgunakan dana operasional proyek sebesar Rp200.000.000,00 segera mengembalikan seluruh uang tersebut ke kas negara setelah kasusnya mulai diselidiki aparat penegak hukum. Berdasarkan Pasal 4 UU No. 31 Tahun 1999 tentang Pemberantasan Tipikor, akibat hukum pengembalian tersebut adalah:",
    options: [
      {
        id: "a",
        text: "Proses penyelidikan dan penyidikan wajib dihentikan demi hukum karena unsur kerugian keuangan negara telah pulih menjadi nol rupiah.",
      },
      {
        id: "b",
        text: "Perkara dialihkan dari pengadilan tipikor menjadi penyelesaian sengketa wanprestasi perdata di bawah pengawasan Inspektorat Jenderal.",
      },
      {
        id: "c",
        text: "Pelaku dibebaskan dari tuntutan pidana penjara pokok namun tetap dikenai hukuman disiplin penurunan pangkat oleh pejabat pembina.",
      },
      {
        id: "d",
        text: "Pengembalian tidak menghapus dipidananya pelaku, melainkan hanya dapat menjadi faktor yang dipertimbangkan hakim meringankan hukuman.",
      },
      {
        id: "e",
        text: "Aparat penegak hukum wajib mengajukan mekanisme keadilan restoratif di luar sidang apabila dana dikembalikan sebelum tahap penuntutan.",
      },
    ],
    correct: "d",
    discussion:
      "1. Pasal 4 UU No. 31 Tahun 1999 secara eksplisit menyatakan bahwa pengembalian kerugian keuangan negara atau perekonomian negara tidak menghapuskan dipidananya pelaku tindak pidana sebagaimana Pasal 2 dan Pasal 3; hal itu hanya dapat dipertimbangkan hakim meringankan pidana.\n2. Kenapa bukan A atau E? Delik korupsi tetap berjalan meski kerugian telah dikembalikan (tidak wajib SP3 seperti A) dan bukan perkara yang gugur melalui penyelesaian luar sidang (E) agar efek jera tetap terjaga.",
  },
  {
    id: "cpns26_twk_int_72",
    type: "TWK Integritas",
    category: "Etika Hubungan ASN dengan Mitra Swasta / Vendor",
    question:
      "Sebuah perusahaan penyedia perangkat lunak yang baru memenangkan kontrak kerja sama dengan instansi Anda mengundang seluruh anggota tim teknis makan malam di restoran mewah akhir pekan ini dengan alasan silaturahmi perkenalan. Sikap paling tepat sesuai etika pencegahan gratifikasi adalah:",
    options: [
      {
        id: "a",
        text: "Menghadiri makan malam tersebut karena kontrak sudah diteken sehingga tidak lagi mempengaruhi seleksi tender.",
      },
      {
        id: "b",
        text: "Menolak santun jamuan mewah di luar dinas dan mengarahkan komunikasi teknis pelaksanaan kontrak tetap lewat rapat resmi di kantor.",
      },
      {
        id: "c",
        text: "Menghadiri jamuan silaturahmi dengan memesan hidangan wajar serta melaporkan estimasi nilainya ke atasan lisan.",
      },
      {
        id: "d",
        text: "Mengusulkan lokasi pertemuan dipindah ke ruang privat hotel agar pembahasan teknis tidak memicu persepsi keliru.",
      },
      {
        id: "e",
        text: "Menugaskan perwakilan staf pelaksana hadir mewakili tim agar pejabat pembuat komitmen tetap terjaga netralitasnya.",
      },
    ],
    correct: "b",
    discussion:
      "1. Meskipun kontrak sudah ditandatangani, fase pelaksanaan proyek masih memuat keputusan krusial seperti pemeriksaan mutu, penerbitan BAST, adendum, dan pencairan termin. Menolak jamuan mewah vendor dan memusatkan komunikasi pada rapat resmi kantor menjaga objektivitas tim teknis.\n2. Kenapa bukan A atau E? Konflik kepentingan tetap hidup sepanjang pelaksanaan kontrak (A), dan mengutus staf pelaksana (E) tetap melanggar etika pencegahan gratifikasi karena staf tersebut ikut menilai kinerja teknis penyedia.",
  },
  {
    id: "cpns26_twk_int_73",
    type: "TWK Integritas",
    category: "Nilai BerAKHLAK - Akuntabel & Integritas Penggunaan Anggaran",
    question:
      "Salah satu panduan perilaku nilai 'Akuntabel' dalam Core Values ASN BerAKHLAK yang ditetapkan Presiden RI melalui SE MenPANRB No. 20 Tahun 2021 adalah:",
    options: [
      {
        id: "a",
        text: "Memegang teguh ideologi Pancasila dan UUD 1945 serta menjaga rahasia jabatan dan negara dalam setiap pelaksanaan tugas kedinasan.",
      },
      {
        id: "b",
        text: "Memahami dan memenuhi kebutuhan masyarakat secara ramah, cekatan, solutif, serta melakukan perbaikan pelayanan secara tiada henti.",
      },
      {
        id: "c",
        text: "Terus berinovasi dan mengembangkan kreativitas serta bertindak proaktif dalam menghadapi dinamika perubahan kebijakan publik.",
      },
      {
        id: "d",
        text: "Meningkatkan kompetensi diri untuk menjawab tantangan yang selalu berubah serta membantu rekan kerja belajar demi kualitas tugas terbaik.",
      },
      {
        id: "e",
        text: "Melaksanakan tugas jujur, bertanggung jawab, cermat, disiplin, mengelola BMN efektif efisien, dan tidak menyalahgunakan wewenang.",
      },
    ],
    correct: "e",
    discussion:
      "1. SE MenPANRB No. 20 Tahun 2021 merumuskan tiga panduan perilaku nilai 'Akuntabel': (1) melaksanakan tugas dengan jujur, bertanggung jawab, cermat, disiplin, dan berintegritas tinggi; (2) menggunakan kekayaan dan BMN secara bertanggung jawab, efektif, dan efisien; serta (3) tidak menyalahgunakan kewenangan jabatan.\n2. Kenapa bukan A, B, C, atau D? Keempat opsi tersebut merupakan panduan perilaku nilai BerAKHLAK lainnya: A (Loyal), B (Berorientasi Pelayanan), C (Adaptif), dan D (Kompeten).",
  },
  {
    id: "cpns26_twk_int_74",
    type: "TWK Integritas",
    category: "Penghalangan Proses Penyidikan Korupsi (Obstruction of Justice)",
    question:
      "Ketika tim penyidik tindak pidana korupsi meminta arsip kontrak proyek tahun lalu, seorang pejabat sengaja memerintahkan stafnya menghancurkan dokumen asli dan mengarahkan saksi-saksi agar memberikan keterangan palsu. Dalam UU Tipikor, tindakan tersebut diancam pidana tersendiri berdasarkan:",
    options: [
      {
        id: "a",
        text: "Pasal 9 UU No. 20 Tahun 2001 tentang pemalsuan buku-buku atau daftar khusus pemeriksaan administrasi keuangan oleh pegawai negeri.",
      },
      {
        id: "b",
        text: "Pasal 12C UU No. 20 Tahun 2001 mengenai gugurnya ancaman pidana gratifikasi melalui mekanisme pelaporan resmi kepada KPK.",
      },
      {
        id: "c",
        text: "Pasal 21 UU No. 31 Tahun 1999 tentang sengaja mencegah, merintangi, atau menggagalkan penyidikan, penuntutan, dan pemeriksaan sidang.",
      },
      {
        id: "d",
        text: "Pasal 10 huruf a UU No. 20 Tahun 2001 mengenai kelalaian kearsipan yang cukup dikenai pembinaan administratif dari Arsip Nasional.",
      },
      {
        id: "e",
        text: "Pasal 3 UU No. 31 Tahun 1999 tentang penyalahgunaan wewenang yang berlaku apabila pejabat terbukti menerima dana proyek.",
      },
    ],
    correct: "c",
    discussion:
      "1. Pasal 21 UU No. 31 Tahun 1999 mengatur pidana tersendiri (penjara 3 hingga 12 tahun) bagi setiap orang yang sengaja mencegah, merintangi, atau menggagalkan secara langsung maupun tidak langsung penyidikan, penuntutan, dan pemeriksaan sidang perkara tipikor (obstruction of justice).\n2. Kenapa bukan A atau E? Menghancurkan bukti saat penyidikan dan mengarahkan keterangan palsu saksi secara khusus masuk delik Pasal 21, bukan sekadar pemalsuan daftar administrasi (Pasal 9) dan tidak mensyaratkan pelaku menerima aliran dana (E).",
  },
  {
    id: "cpns26_twk_int_75",
    type: "TWK Integritas",
    category: "Keteladanan Pimpinan dalam Budaya Anti-Korupsi",
    question:
      "Seorang kepala kantor selalu menekankan slogan anti-korupsi dalam apel pagi, tetapi secara tertutup sering meminta staf menggunakan anggaran makan rapat untuk keperluan jamuan tamu pribadinya. Dampak paling berbahaya dari inkonsistensi pimpinan semacam ini terhadap integritas organisasi adalah:",
    options: [
      {
        id: "a",
        text: "Menumbuhkan sinisme, melemahkan keteladanan (tone at the top), dan menormalisasi penyimpangan bawahan sehingga kontrol internal lumpuh.",
      },
      {
        id: "b",
        text: "Menimbulkan selisih kecil pada pos belanja konsumsi bulanan tanpa mempengaruhi tingkat kepatuhan pegawai di unit pelayanan lainnya.",
      },
      {
        id: "c",
        text: "Meningkatkan kekompakan informal antara pimpinan dan staf karena pegawai merasa dipercaya membantu urusan operasional pimpinan.",
      },
      {
        id: "d",
        text: "Baru berdampak pada penilaian budaya integritas organisasi apabila akumulasi nominal jamuan pribadi melampaui Rp10.000.000,00.",
      },
      {
        id: "e",
        text: "Mempercepat pencapaian target serapan belanja barang operasional kantor sehingga indikator kinerja pelaksanaan anggaran terlihat optimal.",
      },
    ],
    correct: "a",
    discussion:
      "1. Dalam manajemen risiko korupsi dan SPIP, keteladanan pimpinan (tone at the top) adalah fondasi budaya integritas: bawahan meneladani perilaku nyata pimpinan, bukan slogan. Penyalahgunaan anggaran kecil oleh pimpinan meruntuhkan kredibilitas kontrol internal dan memicu normalisasi penyimpangan.\n2. Kenapa bukan B atau D? Dampak keruntuhan integritas organisasi tidak ditentukan oleh kecilnya nominal belanja (B) maupun batas Rp10.000.000,00 (D), melainkan runtuhnya standar moral dan keberanian pegawai menegakkan aturan.",
  },
];
