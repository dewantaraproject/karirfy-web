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
    category: "TWK 2026 - Integritas (Larangan Pemakaian Dana Panjar Kas Kantor)",
    question:
      "Seorang bendahara kegiatan lapangan menggunakan sementara sisa uang persediaan kantor sebesar dua puluh juta rupiah untuk membayar tunggakan cicilan kendaraan pribadinya, lalu mengembalikan uang tunai itu kembali ke brankas kantor dua pekan kemudian sebelum jadwal pemeriksaan keuangan dimulai. Status perbuatan tersebut menurut ketentuan hukum pemberantasan korupsi adalah ...",
    options: [
      {
        id: "a",
        text: "Tetap memenuhi unsur penyalahgunaan uang negara yang dipercayakan kepadanya meski sudah dikembalikan",
      },
      {
        id: "b",
        text: "Bukan pelanggaran hukum karena seluruh dana brankas telah kembali utuh sebelum jadwal pemeriksaan dimulai",
      },
      {
        id: "c",
        text: "Sekadar pinjaman darurat internal pegawai yang cukup dicatat sebagai kas bon dalam buku catatan harian",
      },
      {
        id: "d",
        text: "Kesalahan administrasi ringan yang otomatis gugur apabila atasan langsung menyetujui secara lisan",
      },
      {
        id: "e",
        text: "Prosedur sah pengelolaan kas tunai sepanjang uang persediaan tidak dipindahkan ke rekening bank swasta",
      },
    ],
    correct: "a",
    discussion:
      "Berdasarkan Pasal 8 UU Tipikor (penggelapan dalam jabatan) jo. Pasal 4 UU Tipikor, pengembalian uang atau kerugian negara yang sempat digelapkan dari kas yang berada dalam penguasaan jabatannya tidak menghapus sifat melawan hukum tindak pidana korupsi tersebut, melainkan hanya menjadi pertimbangan meringankan.",
  },
  {
    id: "cpns26_twk_int_42",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Keabsahan Berita Acara Pemeriksaan Barang)",
    question:
      "Pemasok alat pengolah data baru mengirimkan tiga puluh unit dari seratus unit pesanan kontrak pengadaan pada hari terakhir tahun anggaran, namun memohon pejabat penerima hasil pekerjaan tetap menandatangani berita acara serah terima seratus persen agar pencairan dana cair penuh sebelum tutup kas. Sikap pejabat penerima hasil pekerjaan yang menegakkan aturan hukum adalah ...",
    options: [
      {
        id: "a",
        text: "Menandatangani berita acara seratus unit sementara sisa tujuh puluh unit ditunggu melalui surat janji pemasok",
      },
      {
        id: "b",
        text: "Mencatat penerimaan penuh di buku inventaris agar realisasi serapan anggaran instansi mencapai angka sempurna",
      },
      {
        id: "c",
        text: "Menolak menandatangani berita acara penerimaan penuh serta mencatat jumlah barang nyata yang sudah diterima",
      },
      {
        id: "d",
        text: "Menyerahkan keputusan penandatanganan dokumen serah terima palsu kepada petugas gudang agar beban terbagi",
      },
      {
        id: "e",
        text: "Membubuhkan tanda tangan persetujuan bersyarat dengan menahan faktur pajak hingga pengiriman susulan tiba",
      },
    ],
    correct: "c",
    discussion:
      "Memalsukan atau sengaja menerangkan tidak benar jumlah barang dalam buku/berita acara pemeriksaan administrasi merupakan delik pemalsuan dalam jabatan (Pasal 9 UU Tipikor) serta melanggar prinsip akuntabilitas belanja negara. BA hanya sah ditandatangani sesuai barang nyata yang diperiksa.",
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
    category: "TWK 2026 - Integritas (Benturan Kepentingan Panitia Seleksi)",
    question:
      "Seorang pejabat fungsional ditunjuk menjadi anggota panitia seleksi terbuka pengisian jabatan pimpinan tinggi pratama di instansinya. Ketika berkas administrasi dibuka, ia mendapati salah satu peserta yang lolos ke tahap wawancara adalah ipar kandungnya yang juga pernah menjadi mitra usaha konsultansi keluarganya dua tahun lalu. Tindakan pengendalian benturan kepentingan yang paling tepat dilakukan pejabat tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Menandatangani pakta objektivitas khusus untuk tetap menjalankan sesi wawancara sesuai rubrik baku.",
      },
      {
        id: "b",
        text: "Menilai para peserta memakai indikator baku dan meminta panitia pendamping menguji ulang skor kerabat.",
      },
      {
        id: "c",
        text: "Melaporkan hubungan afiliasi tertulis kepada ketua panitia dan mundur penuh dari keanggotaan seleksi.",
      },
      {
        id: "d",
        text: "Menyerahkan sesi wawancara iparnya kepada rekan panel lain namun tetap memutus peringkat akhir tim.",
      },
      {
        id: "e",
        text: "Mengusulkan penjadwalan ulang khusus peserta terkait guna menunggu pembentukan tim penilai independen.",
      },
    ],
    correct: "c",
    discussion:
      "1. Standar pengendalian benturan kepentingan mensyaratkan dua langkah kumulatif saat muncul relasi keluarga atau afiliasi bisnis dengan pihak yang dinilai: pengungkapan tertulis secara terbuka (disclosure) dan penarikan diri penuh dari seluruh tahapan pengambilan keputusan (recusal).\n2. Opsi A, B, dan D tetap menempatkan pejabat yang berafiliasi di dalam struktur pengambil keputusan sehingga bias maupun persepsi ketidakadilan tidak hilang. Opsi E menghambat hak peserta yang sah, padahal yang wajib mundur adalah penilai yang berkonflik kepentingan.",
  },
  {
    id: "cpns26_twk_int_46",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Perbuatan Curang Pengawas Proyek Pasal 7)",
    question:
      "Seorang pengawas proyek jembatan daerah mengetahui penyedia jasa mengganti baja tulangan utama dengan mutu jauh di bawah spesifikasi teknis sehingga membahayakan keselamatan pengguna jalan. Tanpa menerima imbalan uang sepeser pun dari penyedia, ia tetap menandatangani berita acara kemajuan pekerjaan agar target serapan anggaran akhir tahun instansinya tercapai. Kualifikasi hukum paling tepat atas tindakan pengawas tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Pelanggaran disiplin administratif PP 94/2021 karena pengawas tidak menerima aliran imbalan uang rekanan.",
      },
      {
        id: "b",
        text: "Perbuatan curang pengawas Pasal 7 UU Tipikor karena sengaja membiarkan kecurangan konstruksi berbahaya.",
      },
      {
        id: "c",
        text: "Suap pasif Pasal 12 huruf a UU Tipikor karena pengawas mengesahkan berkas yang menyalahi tugas jabatan.",
      },
      {
        id: "d",
        text: "Penggelapan jabatan Pasal 8 UU Tipikor karena pengawas menguasai dokumen serah terima material jembatan.",
      },
      {
        id: "e",
        text: "Gratifikasi ilegal Pasal 12B UU Tipikor karena pengawas meraih keuntungan reputasi atas capaian serapan.",
      },
    ],
    correct: "b",
    discussion:
      "1. Pasal 7 ayat (1) huruf b UU No. 20 Tahun 2001 secara khusus memidana setiap orang yang bertugas mengawasi pembangunan atau penyerahan bahan bangunan yang dengan sengaja membiarkan perbuatan curang yang dapat membahayakan keamanan orang atau barang. Delik ini tidak mensyaratkan adanya suap atau aliran uang kepada pengawas.\n2. Opsi A keliru karena ketiadaan uang suap tidak menghapus delik Pasal 7; opsi C (suap pasif) mensyaratkan penerimaan hadiah/janji; opsi D (Pasal 8) menyangkut penggelapan uang/surat berharga; dan opsi E (Pasal 12B) menyangkut pemberian bernilai dari pihak lain.",
  },
  {
    id: "cpns26_twk_int_47",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Kemandirian dan Etos Kerja Aparatur Penilai)",
    question:
      "Seorang pejabat fungsional analis anggaran ditugasi menyusun telaah kelayakan belanja modal perangkat laboratorium daerah. Alih-alih memeriksa rincian harga pasar secara teliti, ia justru meminta staf magang merangkum brosur penawaran satu vendor saja menjadi naskah kajian akhir yang langsung ia tandatangani. Prinsip dasar kepribadian berintegritas yang diabaikan pegawai tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Kebiasaan menunda pelaporan hasil kajian sampai batas akhir rapat paripurna anggaran tahunan berlangsung",
      },
      {
        id: "b",
        text: "Kepatuhan pada arahan pimpinan unit dalam memilih rekanan lama yang sudah dikenal baik oleh kantor",
      },
      {
        id: "c",
        text: "Kepekaan menjaga keharmonisan relasi kerja antarseksi agar beban kerja staf terdistribusi secara merata",
      },
      {
        id: "d",
        text: "Ketertiban pengarsipan surat keluar instansi sesuai tata naskah dinas yang berlaku di pemerintah daerah",
      },
      {
        id: "e",
        text: "Kemandirian analisis serta tanggung jawab profesional terhadap akurasi kajian teknis yang ditandatangani",
      },
    ],
    correct: "e",
    discussion:
      "Nilai integritas kemandirian, kerja keras, dan tanggung jawab menuntut aparatur memeriksa substansi pekerjaan sesuai kompetensi jabatannya secara objektif, tidak mengandalkan salinan sepihak dari vendor maupun melempar tanggung jawab substantif ke tenaga magang.",
  },
  {
    id: "cpns26_twk_int_48",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Kerahasiaan Identitas Pelapor Pelanggaran Internal)",
    question:
      "Melalui kanal pengaduan internal instansi, seorang staf melaporkan indikasi penyimpangan dana pemeliharaan kendaraan oleh kepala subbagiannya. Alih-alih memeriksa substansi bukti laporan, pimpinan unit justru mengungkap identitas pelapor dalam rapat bidang dan memutasikannya ke gudang arsip terpencil. Dampak kerusakan tata kelola dari sikap pimpinan tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Mempercepat penyelesaian konflik antarpegawai di unit kerja supaya koordinasi rutin kembali kondusif segera",
      },
      {
        id: "b",
        text: "Mendorong transparansi terbuka antarpihak karena identitas pengadu dan terlapor dapat berdebat secara langsung",
      },
      {
        id: "c",
        text: "Membentuk budaya kewaspadaan kerja agar pegawai lebih berhati-hati sebelum mengirim aduan ke kanal resmi",
      },
      {
        id: "d",
        text: "Melumpuhkan perlindungan sistem pelaporan pelanggaran sehingga pegawai unit kerja enggan mengadukan kasus",
      },
      {
        id: "e",
        text: "Menyederhanakan pembuktian kasus korupsi karena staf terlapor mudah mengklarifikasi langsung sumber pengaduan",
      },
    ],
    correct: "d",
    discussion:
      "Efektivitas Whistleblowing System (WBS) bergantung pada jaminan kerahasiaan identitas pelapor dan perlindungan dari tindakan balasan (retaliasi) seperti mutasi sewenang-wenang. Membongkar identitas pelapor mematikan keberanian moral pengawasan internal.",
  },
  {
    id: "cpns26_twk_int_49",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Tingkatan Hukuman Disiplin PP 94/2021)",
    question:
      "Hasil pemeriksaan tim pemeriksa internal membuktikan seorang PNS menyalahgunakan wewenang jabatannya untuk meloloskan izin usaha rekanan dekat sehingga menimbulkan dampak negatif serius bagi instansi dan kepercayaan negara. Selain ancaman pidana bila ditemukan unsur korupsi, berdasarkan PP No. 94 Tahun 2021 tentang Disiplin PNS, jenis hukuman disiplin yang secara tepat tergolong pada tingkatan pelanggaran tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Disiplin ringan berupa pernyataan tidak puas tertulis yang dicatat pada berkas kepegawaian satu tahun.",
      },
      {
        id: "b",
        text: "Disiplin berat berupa penurunan jabatan setingkat lebih rendah selama 12 bulan atau pembebasan jabatan.",
      },
      {
        id: "c",
        text: "Disiplin sedang berupa pemotongan tunjangan kinerja 25 persen selama 12 bulan disertai pembinaan berkala.",
      },
      {
        id: "d",
        text: "Disiplin sedang berupa penundaan kenaikan gaji berkala atau penundaan kenaikan pangkat selama setahun.",
      },
      {
        id: "e",
        text: "Disiplin berat berupa pemotongan tunjangan kinerja sebesar 50 persen selama dua tahun tanpa mutasi.",
      },
    ],
    correct: "b",
    discussion:
      "1. Berdasarkan Pasal 14 dan Pasal 8 ayat (4) PP No. 94 Tahun 2021 tentang Disiplin PNS, penyalahgunaan wewenang yang berdampak negatif bagi instansi/negara dikenai Hukuman Disiplin Berat, yang jenisnya meliputi: penurunan jabatan setingkat lebih rendah selama 12 bulan, pembebasan dari jabatan menjadi pelaksana selama 12 bulan, atau pemberhentian dengan hormat tidak atas permintaan sendiri sebagai PNS.\n2. Opsi A (ringan) dan opsi C (sedang: pemotongan tukin 25% selama 6, 9, atau 12 bulan) tidak sesuai tingkat pelanggaran penyalahgunaan wewenang; opsi D masih mengacu pada PP 53/2010 yang sudah dicabut; dan opsi E mengarang jenis hukuman yang tidak ada dalam PP 94/2021.",
  },
  {
    id: "cpns26_twk_int_50",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Batas Pengecualian Cenderamata Seminar Kedinasan)",
    question:
      "Usai menjadi narasumber seminar terbuka mengenai tata kelola pengadaan barang jasa yang dihadiri ratusan peserta lintas instansi, seorang analis kebijakan menerima tas kit seminar beserta plakat penghargaan resmi bernilai dua ratus ribu rupiah yang juga dibagikan kepada peserta. Ditinjau dari regulasi pengendalian penerimaan hadiah bagi aparatur, status pemberian tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Wajib disita seketika oleh inspektorat karena pegawai negeri dilarang menerima benda dalam bentuk apa pun",
      },
      {
        id: "b",
        text: "Harus diserahkan ke bagian bendahara penerima negara karena seminar mengundang peserta dari pihak swasta",
      },
      {
        id: "c",
        text: "Dikategorikan sebagai suap pasif jabatan apabila analis tidak mengembalikan plakat sebelum acara berakhir",
      },
      {
        id: "d",
        text: "Wajib dicatat pada laporan kekayaan penyelenggara negara tahun berikutnya guna menghindari sanksi disiplin",
      },
      {
        id: "e",
        text: "Dikecualikan dari kewajiban pelaporan karena berlaku umum dan nilainya masih berada dalam batas wajar",
      },
    ],
    correct: "e",
    discussion:
      "Peraturan KPK tentang Pengendalian Gratifikasi mengatur kategori pemberian yang tidak wajib dilaporkan (negative list), antara lain seminar kit atau cenderamata resmi dalam kegiatan kedinasan yang berlaku umum, terbuka, bernilai wajar, dan tidak menimbulkan benturan kepentingan.",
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
    category: "TWK 2026 - Integritas (Uji Konsekuensi Keterbukaan Informasi)",
    question:
      "Sebuah lembaga pemantau anggaran mengajukan permohonan resmi untuk memperoleh ringkasan nilai penawaran pemenang dan rekapitulasi skor evaluasi teknis pengadaan alat kesehatan yang sudah selesai berkontrak. Unit pengadaan berpendapat seluruh berkas tender sebaiknya ditutup dengan alasan melindungi kerahasiaan strategi bisnis rekanan. Sikap pejabat pengelola informasi yang paling sesuai dengan UU Keterbukaan Informasi Publik adalah ...",
    options: [
      {
        id: "a",
        text: "Menutup arsip pengadaan tersebut untuk melindungi dokumen penawaran swasta sebagai rahasia dagang bisnis.",
      },
      {
        id: "b",
        text: "Membuka lampiran teknis rekanan termasuk rincian hak kekayaan intelektual demi mewujudkan keterbukaan.",
      },
      {
        id: "c",
        text: "Melakukan uji konsekuensi tertulis guna mengecualikan rahasia dagang sambil membuka data kontrak.",
      },
      {
        id: "d",
        text: "Menunggu pengesahan laporan hasil pemeriksaan badan pemeriksa yang memvalidasi data pengadaan.",
      },
      {
        id: "e",
        text: "Meminta persetujuan tertulis para peserta lelang untuk menentukan informasi teknis yang layak diakses.",
      },
    ],
    correct: "c",
    discussion:
      "1. Berdasarkan UU No. 14 Tahun 2008 tentang Keterbukaan Informasi Publik (Pasal 2, 17, dan 19), setiap informasi publik pada dasarnya bersifat terbuka; pengecualian bersifat ketat dan terbatas serta wajib melalui uji konsekuensi tertulis oleh PPID. Bagian yang benar-benar memuat hak kekayaan intelektual/rahasia dagang dapat dikecualikan secara terpisah, sementara data nilai kontrak dan ringkasan akuntabilitas pengadaan tetap terbuka.\n2. Opsi A melanggar asas keterbukaan dengan pengecualian menyeluruh; opsi B mengabaikan batas perlindungan rahasia dagang Pasal 17 huruf b; opsi D dan E menambahkan syarat penundaan atau veto pihak lain yang tidak dibenarkan undang-undang.",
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
    category: "TWK 2026 - Integritas (Pengawasan Melekat Atasan Langsung dalam Belanja)",
    question:
      "Sebagai kepala bagian keuangan, seorang pejabat rutin langsung membubuhkan tanda tangan pengesahan pada daftar pengeluaran rapat yang disodorkan stafnya tanpa membandingkannya dengan daftar hadir dan bukti nota resmi karena merasa saling percaya. Kelemahan tata kelola integritas dari kebiasaan pemimpin unit tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Pendelegasian kewenangan verifikasi kepada bendahara unit selalu memperlambat pencairan dana kegiatan",
      },
      {
        id: "b",
        text: "Kepercayaan antarpegawai mengharuskan tanda tangan pengesahan diberikan cepat sebelum nota lengkap",
      },
      {
        id: "c",
        text: "Pemeriksaan bukti pengeluaran hanya dilakukan oleh auditor eksternal sesudah tahun anggaran berakhir",
      },
      {
        id: "d",
        text: "Pengabaian fungsi pengawasan melekat atasan langsung membuka celah penyimpangan belanja keuangan kantor",
      },
      {
        id: "e",
        text: "Pembuatan daftar hadir kegiatan rapat cukup diwakili satu tanda tangan koordinator bidang setempat",
      },
    ],
    correct: "d",
    discussion:
      "Pengawasan Melekat (Waskat) merupakan tanggung jawab atasan langsung untuk memverifikasi kesesuaian bukti pendukung dengan dokumen pertanggungjawaban keuangan sebelum mengesahkan pengeluaran. Kelalaian pengawasan melekat membuka peluang belanja fiktif yang juga membebani tanggung jawab pimpinan unit.",
  },
  {
    id: "cpns26_twk_int_58",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Strategi Pencegahan Korupsi Sektor Perizinan)",
    question:
      "Di sebuah dinas penanaman modal daerah, proses penerbitan izin lingkungan kerap terhambat oleh antrean tatap muka di meja loket sehingga memicu praktik percaloan dan pungutan tidak resmi oleh oknum perantara. Rancangan pembenahan sistem paling mendasar sesuai arah pencegahan korupsi nasional di sektor perizinan adalah ...",
    options: [
      {
        id: "a",
        text: "Menambah jumlah loket penerimaan berkas fisik di ruang tunggu guna memperpendek antrean pemohon harian",
      },
      {
        id: "b",
        text: "Mewajibkan surat rekomendasi asosiasi pengusaha daerah sebelum permohonan izin diproses petugas teknis",
      },
      {
        id: "c",
        text: "Mengintegrasikan perizinan daring berbasis keterbukaan biaya resmi dan tenggat terukur yang bebas percaloan",
      },
      {
        id: "d",
        text: "Memberikan insentif khusus bagi petugas yang sanggup menyelesaikan berkas izin dalam waktu kurang sehari",
      },
      {
        id: "e",
        text: "Memindahkan kantor pelayanan izin ke kawasan terpadu agar perantara usaha sulit mendekati loket utama",
      },
    ],
    correct: "c",
    discussion:
      "Strategi Nasional Pencegahan Korupsi (Perpres No. 54 Tahun 2018) di fokus perizinan dan tata niaga mengutamakan digitalisasi proses terintegrasi (seperti OSS), keterbukaan tarif dan tenggat waktu (SLA), serta penghapusan pertemuan tatap muka tertutup guna menutup celah percaloan dan pungutan liar.",
  },
  {
    id: "cpns26_twk_int_59",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Akuntabilitas Bukti Perjalanan Dinas Luar Kota)",
    question:
      "Setelah menuntaskan tugas pengawasan di kabupaten lain selama dua hari, seorang pelaksana meminta petugas resepsionis hotel menerbitkan kuitansi tarif kamar senilai tiga kali lipat harga sebenarnya agar sisa uang harian perjalanan dinas dapat dibagi dengan anggota tim lain sebagai bonus lelah. Pelanggaran mendasar terhadap integritas keuangan publik pada kasus tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Penggunaan penginapan berstandar tinggi selama dinas luar kota wajib mendapat izin tertulis kepala bagian",
      },
      {
        id: "b",
        text: "Rekayasa bukti pertanggungjawaban perjalanan dinas untuk mengambil keuntungan pribadi merugikan negara",
      },
      {
        id: "c",
        text: "Pembagian sisa dana perjalanan dinas dibolehkan sepanjang disepakati seluruh anggota tim pengawasan lapangan",
      },
      {
        id: "d",
        text: "Kelebihan tarif penginapan dari standar biaya cukup dicatat sebagai bantuan transportasi tim tanpa bukti asli",
      },
      {
        id: "e",
        text: "Petugas bendahara wajib melunasi selisih tagihan kuitansi sebelum memeriksa kesesuaian tanggal surat tugas",
      },
    ],
    correct: "b",
    discussion:
      "Manipulasi kuitansi hotel, tiket, atau Surat Pertanggungjawaban (SPJ) perjalanan dinas (mark-up atau perjalanan fiktif) merupakan bentuk penggelapan/kerugian keuangan negara yang melanggar prinsip akuntabel, jujur, dan tanggung jawab ASN.",
  },
  {
    id: "cpns26_twk_int_60",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Kerahasiaan Informasi Strategis Jabatan)",
    question:
      "Seorang perencana tata ruang mengetahui rancangan final lokasi simpang susun jalan tol baru sebelum dokumen resmi ditetapkan dan diumumkan kepada publik. Ia menahan diri untuk tidak membeli tanah di sekitar titik tersebut atas nama pribadi, namun membocorkan peta koordinat itu kepada koperasi alumni kampusnya agar keuntungan kenaikan harga lahan kelak dipakai mendanai beasiswa mahasiswa kurang mampu. Klasifikasi pelanggaran hukum atau etika kepegawaian yang paling tepat atas perbuatan perencana tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Penerimaan gratifikasi Pasal 12B karena bocoran peta menghasilkan imbalan dari koperasi alumni.",
      },
      {
        id: "b",
        text: "Suap pasif Pasal 12 huruf a karena perencana bersepakat dengan koperasi demi mengarahkan proyek.",
      },
      {
        id: "c",
        text: "Penggelapan jabatan Pasal 8 karena perencana mengambil aset peta lahan yang disimpan kantornya.",
      },
      {
        id: "d",
        text: "Pelanggaran rahasia jabatan PP 94/2021 karena informasi strategis dipakai menguntungkan pihak lain.",
      },
      {
        id: "e",
        text: "Benturan kepentingan Pasal 12 huruf i karena perencana ikut serta pada pengadaan pembebasan lahan.",
      },
    ],
    correct: "d",
    discussion:
      "1. Kewajiban menyimpan rahasia jabatan dalam Pasal 4 huruf c PP No. 94 Tahun 2021 tentang Disiplin PNS serta kode perilaku UU No. 20 Tahun 2023 tentang ASN melarang aparatur membocorkan atau menyalahgunakan informasi strategis yang belum terbuka untuk menguntungkan diri sendiri maupun pihak lain, termasuk lembaga alumni atau tujuan beasiswa.\n2. Opsi A (Pasal 12B) dan B (Pasal 12 huruf a) tidak terpenuhi karena tidak ada penerimaan hadiah maupun kesepakatan suap; opsi C (Pasal 8) menyangkut penggelapan uang atau surat berharga yang disimpan karena jabatan; dan opsi E (Pasal 12 huruf i) menyangkut keterlibatan langsung/tidak langsung dalam pengadaan atau pemborongan yang diurusnya.",
  },
  {
    id: "cpns26_twk_int_61",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Kejujuran Kualifikasi Akademik dan Pengakuan Karya)",
    question:
      "Untuk memenuhi syarat administrasi seleksi kenaikan jenjang jabatan pengawas, seorang pegawai melampirkan ijazah pascasarjana dari lembaga yang belum memiliki izin operasional resmi sekaligus mengklaim naskah panduan layanan hasil kerja kelompok tim sebagai karya tulis tunggalnya. Sikap tepat tim verifikasi kepegawaian terhadap temuan ketidakjujuran tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Mengakui klaim berkas tersebut sebagai pertimbangan tambahan sepanjang pegawai berkinerja baik di loket",
      },
      {
        id: "b",
        text: "Menunda verifikasi kepegawaian hingga pegawai bersangkutan memperoleh penghargaan pegawai teladan tahunan",
      },
      {
        id: "c",
        text: "Mengesahkan usulan kenaikan jenjang dengan catatan evaluasi lisan di hadapan kepala bidang masing-masing",
      },
      {
        id: "d",
        text: "Menghapus syarat verifikasi keaslian ijazah agar peluang promosi jabatan di unit kerja lebih merata",
      },
      {
        id: "e",
        text: "Menggugurkan berkas pengajuan terkait dan memproses pemeriksaan disiplin atas pemalsuan kualifikasi resmi",
      },
    ],
    correct: "e",
    discussion:
      "Nilai integritas kejujuran menuntut kebenaran kualifikasi akademik dan penghormatan hak cipta/kontribusi rekan kerja. Pengajuan gelar tidak sah serta klaim karya orang lain merusak integritas sistem merit ASN dan wajib ditindak tegas sesuai peraturan kepegawaian.",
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
    category: "TWK 2026 - Integritas (Kesederhanaan dan Legitimasi Publik)",
    question:
      "Seorang pejabat eselon di instansi pemungut pajak secara rutin mengunggah koleksi jam tangan mewah dan perjalanan kelas utama di akun media sosial pribadinya. Seluruh harta tersebut terbukti sah bersumber dari warisan usaha keluarga serta sudah dicantumkan lengkap dalam laporan harta kekayaan tahunan, namun unggahan itu memicu penurunan kepercayaan wajib pajak. Aspek integritas dan kode perilaku aparatur yang paling tepat menjadi dasar penilaian atas unggahan pejabat tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Nilai kesederhanaan etos kerja karena gaya hidup mewah merusak kepantasan jabatan di mata publik.",
      },
      {
        id: "b",
        text: "Kewajiban pelaporan LHKPN karena unggahan barang mewah otomatis membuktikan laporan harta tidak sah.",
      },
      {
        id: "c",
        text: "Larangan gratifikasi Pasal 12B karena koleksi jam tangan mewah dianggap berasal dari wajib pajak.",
      },
      {
        id: "d",
        text: "Asas netralitas media sosial karena unggahan ruang pribadi pejabat mengarah pada dukungan politik.",
      },
      {
        id: "e",
        text: "Penyalahgunaan wewenang Pasal 3 karena unggahan gaya hidup langsung menimbulkan kerugian kas negara.",
      },
    ],
    correct: "a",
    discussion:
      "1. Dalam sembilan nilai integritas KPK (nilai kesederhanaan pada kelompok etos kerja) dan kode perilaku ASN, keabsahan sumber harta tidak menggugurkan kewajiban menjaga kepantasan serta kepekaan sosial. Jabatan publik melekat pada kepercayaan masyarakat, sehingga pamer kemewahan oleh aparatur pajak merusak legitimasi lembaga.\n2. Opsi B keliru karena harta sudah dilaporkan lengkap di LHKPN; opsi C dan E salah kualifikasi karena harta berasal dari warisan sah tanpa unsur gratifikasi maupun kerugian kas negara; dan opsi D keliru karena tidak ada muatan keberpihakan politik.",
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
    category: "TWK 2026 - Integritas (Pemaksaan Pembayaran Ilegal dalam Kewenangan Jabatan)",
    question:
      "Seorang koordinator inspeksi kelayakan gedung komersial menyampaikan secara halus bahwa berkas sertifikat laik fungsi pemilik bangunan akan sengaja ditahan berbulan-bulan apabila pemilik tidak mentransfer sejumlah uang kompensasi ke rekening pribadi oknum tersebut, padahal syarat teknis gedung telah memenuhi standar. Unsur utama pelanggaran korupsi dalam peristiwa tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Pemberian hadiah sukarela setelah izin terbit sebagai bentuk ucapan terima kasih atas kerja cepat tim",
      },
      {
        id: "b",
        text: "Keterlambatan jadwal survei lapangan karena jumlah petugas pemeriksa bangunan daerah terbatas",
      },
      {
        id: "c",
        text: "Pemaksaan kehendak dengan memanfaatkan kekuasaan jabatan untuk menguntungkan diri secara melawan hukum",
      },
      {
        id: "d",
        text: "Kesepakatan pembagian jasa konsultasi teknis resmi antara pemilik gedung dan dinas tata kota setempat",
      },
      {
        id: "e",
        text: "Kekeliruan pengisian formulir permohonan sertifikat laik fungsi oleh staf pengelola bangunan swasta",
      },
    ],
    correct: "c",
    discussion:
      "Memaksa seseorang memberikan sesuatu atau membayar dengan menyalahgunakan kekuasaan jabatan disertai tekanan penahanan layanan hak merupakan unsur pemerasan dalam jabatan (Pasal 12 huruf e UU Tipikor). Hal ini berbeda dari suap murni di mana kedua pihak bersepakat memberi-menerima keuntungan tanpa unsur pemaksaan sepihak pejabat.",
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
    category: "TWK 2026 - Integritas (Tanggung Jawab Otorisasi dan Pengawasan)",
    question:
      "Seorang pejabat pembuat komitmen menandatangani surat perintah pembayaran proyek pemeliharaan aplikasi layanan hanya berdasarkan pernyataan lisan staf pelaksana bahwa pembaruan telah selesai, tanpa memeriksa berita acara uji fungsi maupun bukti serah terima pekerjaan. Belakangan tim pemeriksa menemukan separuh modul aplikasi belum terpasang. Prinsip pertanggungjawaban jabatan yang paling dilanggar dalam peristiwa tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Asas pemisahan fungsi karena pejabat wajib menyerahkan verifikasi fisik kepada bendahara pengeluaran.",
      },
      {
        id: "b",
        text: "Asas ketepatan pembayaran karena pejabat berkewajiban melunasi tagihan rekanan sesuai jatuh tempo.",
      },
      {
        id: "c",
        text: "Asas akuntabilitas otorisasi karena tanggung jawab penanda tangan tetap melekat meski ada pelimpahan.",
      },
      {
        id: "d",
        text: "Asas kesetaraan kemitraan karena staf pelaksana memikul ganti rugi akibat kekeliruan laporan berkas.",
      },
      {
        id: "e",
        text: "Asas efisiensi prosedur karena pengujian fungsi aplikasi dan berita acara disusun pada akhir anggaran.",
      },
    ],
    correct: "c",
    discussion:
      "1. Dalam tata kelola keuangan negara dan pengawasan melekat (waskat), pejabat yang menandatangani otorisasi pembayaran memikul tanggung jawab hukum dan administratif atas kebenaran materiil prestasi pekerjaan (berdasarkan BAST dan bukti uji fungsi). Pelimpahan pengecekan teknis kepada staf tidak pernah memindahkan tanggung jawab penanda tangan.\n2. Opsi A keliru karena pengujian prestasi materiil justru melekat pada PPK sebelum SPP diterbitkan ke PPSPM/bendahara; opsi B dan E mengorbankan kehati-hatian demi kecepatan semu; dan opsi D melepaskan tanggung jawab struktural pemegang kewenangan.",
  },
  {
    id: "cpns26_twk_int_68",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Batas Peran Inspektorat dan Aparat Penegak Hukum)",
    question:
      "Saat memeriksa laporan pengelolaan dana bantuan operasional sekolah daerah, tim inspektorat menemukan indikasi kuat pemalsuan kuitansi bernilai ratusan juta rupiah disertai penerimaan imbalan oleh oknum pejabat dinas. Pimpinan dinas memohon kasus itu ditutup cukup dengan teguran tertulis internal agar nama baik daerah terjaga. Langkah inspektorat yang tepat sesuai koordinasi pengawasan adalah ...",
    options: [
      {
        id: "a",
        text: "Menerima permohonan pembinaan tertutup agar reputasi instansi daerah di mata publik tetap terpelihara",
      },
      {
        id: "b",
        text: "Menindaklanjuti temuan indikasi pidana ke penegak hukum sekaligus memproses penegakan disiplin pegawai",
      },
      {
        id: "c",
        text: "Meminta kepala dinas mengumpulkan dana pengganti dari pegawai unit guna menutupi selisih nota belanja",
      },
      {
        id: "d",
        text: "Menyimpan berkas audit dalam arsip rahasia dinas hingga pergantian pejabat kepala daerah selesai",
      },
      {
        id: "e",
        text: "Membebaskan oknum terkait dari sanksi kepegawaian selama nota palsu diganti salinan bukti baru",
      },
    ],
    correct: "b",
    discussion:
      "Aparat Pengawasan Intern Pemerintah (APIP/Inspektorat) berwenang melakukan pembinaan serta audit administratif atas maladministrasi ringan, namun apabila ditemukan bukti permulaan cukup adanya unsur tindak pidana korupsi dan kerugian negara, APIP wajib berkoordinasi dengan Aparat Penegak Hukum sambil memproses sanksi disiplin ASN.",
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
    category: "TWK 2026 - Integritas (Disiplin Kehadiran dan Presensi Elektronik)",
    question:
      "Seorang pegawai meminta rekannya melakukan pemindaian presensi wajah cadangan maupun pencatatan kehadiran pagi karena ia sering mengurus usaha pribadi di luar kantor hingga siang hari. Rekannya bersedia membantu demi menjaga solidaritas satu ruangan. Penilaian nilai integritas yang paling tepat terhadap perbuatan kedua pegawai tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Bentuk tolong-menolong wajar antarsesama rekan kerja selama pekerjaan administratif unit tetap selesai sore hari",
      },
      {
        id: "b",
        text: "Kebiasaan fleksibilitas kehadiran dapat diterima apabila kepala seksi tidak melakukan apel pagi secara rutin",
      },
      {
        id: "c",
        text: "Tanggung jawab presensi cukup dibuktikan lewat unggahan foto kegiatan lapangan pada grup pesan internal unit",
      },
      {
        id: "d",
        text: "Manipulasi bukti kehadiran melanggar nilai disiplin kerja sekaligus merusak kejujuran aparatur kantor",
      },
      {
        id: "e",
        text: "Kekeliruan pengisian absensi harian cukup diganti pemotongan uang makan tanpa pemeriksaan etika kerja lanjut",
      },
    ],
    correct: "d",
    discussion:
      "Titip absen atau manipulasi presensi elektronik merupakan pelanggaran serius terhadap nilai disiplin, kejujuran, dan tanggung jawab ASN. Pekerjaan tambahan di luar kantor pada jam dinas tanpa izin resmi menyalahi kewajiban jam kerja sesuai PP tentang Disiplin PNS.",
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
    category: "TWK 2026 - Integritas (Batas Akuntabel dan Loyal BerAKHLAK)",
    question:
      "Dua pekan menjelang tutup tahun anggaran, realisasi kegiatan bimbingan teknis sebuah satuan kerja masih berada di angka 78 persen karena beberapa daerah dilanda banjir. Pimpinan unit mengarahkan pejabat pembuat komitmen memindahkan sisa dana tersebut ke kontrak belanja perlengkapan rapat yang pencairannya dipercepat sebelum barang tiba agar nilai penyerapan instansi mencapai target 95 persen. Nilai dasar aparatur sipil negara yang paling utama dilanggar oleh arahan pencairan sebelum prestasi pekerjaan selesai tersebut adalah ...",
    options: [
      {
        id: "a",
        text: "Nilai akuntabel karena pencairan anggaran wajib sesuai prestasi nyata dan tidak boleh direkayasa.",
      },
      {
        id: "b",
        text: "Nilai harmonis karena pemindahan pos anggaran mengurangi keseimbangan kerja antarbagian pelaksana.",
      },
      {
        id: "c",
        text: "Nilai kompeten karena pejabat seharusnya merancang pelatihan ulang agar keahlian staf terus naik.",
      },
      {
        id: "d",
        text: "Nilai kolaboratif karena keputusan perubahan belanja belum terlebih dahulu dibahas bersama penyedia.",
      },
      {
        id: "e",
        text: "Nilai adaptif karena unit kerja terlambat menata ulang jadwal bimbingan teknis saat musim hujan.",
      },
    ],
    correct: "a",
    discussion:
      "1. Dalam nilai dasar ASN BerAKHLAK (UU No. 20 Tahun 2023), nilai Akuntabel mewajibkan penggunaan kekayaan dan anggaran negara secara jujur, bertanggung jawab, dan sesuai prestasi pekerjaan nyata (tidak boleh mencairkan pembayaran sebelum barang diterima tanpa mekanisme jaminan sah demi angka serapan semu).\n2. Opsi B (harmonis), C (kompeten), D (kolaboratif), dan E (adaptif) semuanya merupakan nilai BerAKHLAK yang sah, tetapi bukan inti pelanggaran tata kelola pencairan keuangan negara fiktif yang diuji dalam kasus.",
  },
  {
    id: "cpns26_twk_int_74",
    type: "TWK Integritas",
    category: "TWK 2026 - Integritas (Larangan Perintangan Penyidikan Tindak Korupsi)",
    question:
      "Ketika penyidik tindak pidana korupsi melayangkan panggilan pemeriksaan terhadap pejabat pembuat komitmen atas dugaan pengadaan fiktif, seorang kepala subbagian memerintahkan staf arsip memindahkan dokumen kontrak asli ke gudang luar kantor dan melarang saksi bawahan hadir dengan alasan sedang bertugas mendadak. Perbuatan kepala subbagian tersebut secara hukum termasuk ...",
    options: [
      {
        id: "a",
        text: "Tindak pidana merintangi proses penyidikan perkara korupsi dengan ancaman hukuman pidana tersendiri",
      },
      {
        id: "b",
        text: "Pelaksanaan perlindungan internal pegawai yang diperbolehkan selama putusan pengadilan belum dijatuhkan",
      },
      {
        id: "c",
        text: "Pelanggaran tata krama administrasi ringan yang diselesaikan melalui teguran lisan atasan langsung saja",
      },
      {
        id: "d",
        text: "Upaya penataan ulang kearsipan instansi supaya dokumen penting kantor terlindungi dari kebocoran publik",
      },
      {
        id: "e",
        text: "Hak diskresi pejabat pengelola barang guna menunggu penunjukan kuasa hukum resmi dari pemerintah daerah",
      },
    ],
    correct: "a",
    discussion:
      "Pasal 21 UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001 mengatur delik perintangan penyidikan, penuntutan, maupun pemeriksaan di sidang pengadilan (obstruction of justice), dengan ancaman pidana penjara 3 hingga 12 tahun bagi siapa pun yang sengaja mencegah atau menggagalkan proses hukum korupsi.",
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
