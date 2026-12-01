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
      {
        id: "a",
        text: "Melaporkan penerimaan parsel kepada Inspektorat internal paling lambat 30 hari kalender disertai berita acara pengawasan.",
      },
      {
        id: "b",
        text: "Mengembalikan parsel kepada rekanan dengan berita acara serah terima disaksikan atasan langsung maksimal 14 hari kerja.",
      },
      {
        id: "c",
        text: "Melaporkan penerimaan gratifikasi ke KPK atau melalui UPG instansi maksimal 30 hari kerja sejak tanggal diterima.",
      },
      {
        id: "d",
        text: "Menyalurkan isi parsel ke panti asuhan setempat melalui bagian rumah tangga kantor disertai berita acara serah terima hibah.",
      },
      {
        id: "e",
        text: "Mencatat nilai parsel dalam pelaporan LHKPN tahunan serta melampirkan surat pernyataan independensi pada berkas lelang.",
      },
    ],
    correct: "c",
    discussion:
      "1. Berdasarkan Pasal 12C UU No. 20 Tahun 2001, ancaman pidana Pasal 12B gugur bila penerima melaporkan gratifikasi ke KPK (atau melalui UPG instansi) paling lambat 30 hari kerja sejak diterima untuk penetapan status kepemilikan.\n2. Kenapa bukan A atau B? Batas waktu hukum adalah 30 hari kerja ke KPK/UPG (bukan 30 hari kalender hanya ke Inspektorat seperti A), dan pengembalian sepihak ke rekanan (B) tidak memenuhi mekanisme penetapan status oleh KPK.",
  },
  {
    id: "cpns26_twk_int_02",
    type: "TWK Integritas",
    category: "Pembuktian Terbalik Gratifikasi (Pasal 12B)",
    question:
      "Berdasarkan Pasal 12B ayat (1) UU No. 20 Tahun 2001 tentang Perubahan atas UU Tipikor, seorang penyelenggara negara yang menerima gratifikasi berhubungan dengan jabatannya dengan nilai Rp15.000.000,00 dikenai mekanisme pembuktian sebagai berikut:",
    options: [
      {
        id: "a",
        text: "Beban pembuktian bahwa pemberian itu bukan suap berada pada penerima karena nilainya mencapai Rp10.000.000,00 atau lebih.",
      },
      {
        id: "b",
        text: "Beban pembuktian tetap berada pada penuntut umum karena batas ambang pembuktian terbalik dimulai pada nilai Rp50.000.000,00.",
      },
      {
        id: "c",
        text: "Pembuktian dilakukan berimbang antara jaksa dan penerima karena nilai gratifikasi berada di rentang Rp10.000.000,00 hingga Rp25.000.000,00.",
      },
      {
        id: "d",
        text: "Pemeriksaan bukti awal wajib diselesaikan Inspektorat Jenderal sebelum penuntut umum menentukan beban pembuktian di sidang.",
      },
      {
        id: "e",
        text: "Pembuktian terbalik hanya berlaku bagi pejabat eselon tinggi, sedangkan pelaksana fungsional mengikuti pembuktian biasa oleh jaksa.",
      },
    ],
    correct: "a",
    discussion:
      "1. Pasal 12B ayat (1) huruf a UU No. 20 Tahun 2001 menetapkan pembuktian terbalik: apabila nilai gratifikasi Rp10.000.000,00 atau lebih, penerima wajib membuktikan bahwa pemberian itu bukan suap. Karena Rp15.000.000,00 melampaui batas tersebut, pilihan A tepat.\n2. Kenapa bukan B atau C? Ambang batas bukan Rp50.000.000,00 (B), dan UU Tipikor tidak mengenal kategori pembuktian berimbang (C); beban ada pada jaksa hanya bila nilainya di bawah Rp10.000.000,00.",
  },
  {
    id: "cpns26_twk_int_03",
    type: "TWK Integritas",
    category: "Benturan Kepentingan dalam Pengadaan (Pasal 12 huruf i)",
    question:
      "Ardi ditugaskan sebagai anggota pokja pemilihan pengadaan perangkat jaringan di instansinya. Ketika membuka daftar peserta tender, ia mengetahui bahwa direktur salah satu perusahaan peserta adalah kakak kandungnya sendiri. Sikap berintegritas yang wajib dilakukan Ardi adalah:",
    options: [
      {
        id: "a",
        text: "Tetap ikut mengevaluasi seluruh peserta tender dengan menandatangani pakta integritas tambahan guna menjamin penilaian objektif.",
      },
      {
        id: "b",
        text: "Mengusulkan pengguguran perusahaan kakaknya pada tahap prakualifikasi administratif demi menghindari tudingan konflik kepentingan.",
      },
      {
        id: "c",
        text: "Tetap berada dalam susunan pokja pemilihan tetapi mendelegasikan tanda tangan berita acara pemenang kepada anggota pokja lainnya.",
      },
      {
        id: "d",
        text: "Mendeklarasikan benturan kepentingan secara tertulis kepada pimpinan UKPBJ dan mengundurkan diri dari pokja pemilihan.",
      },
      {
        id: "e",
        text: "Menyampaikan hubungan keluarga secara lisan kepada ketua pokja sambil tetap mengikuti klarifikasi teknis terhadap peserta lain.",
      },
    ],
    correct: "d",
    discussion:
      "1. Pengendalian benturan kepentingan dalam pengadaan mewajibkan deklarasi tertulis (disclosure) atas hubungan afiliasi keluarga dan penarikan diri penuh (recusal) dari pokja agar terhindar dari pelanggaran Pasal 12 huruf i UU Tipikor.\n2. Kenapa bukan A, B, atau C? Pakta tambahan (A) maupun delegasi tanda tangan sebagian (C) tidak menghilangkan bias dalam proses evaluasi, sedangkan menggugurkan sepihak tanpa pemeriksaan dokumen (B) melanggar prinsip keadilan tender.",
  },
  {
    id: "cpns26_twk_int_04",
    type: "TWK Integritas",
    category: "Pembedaan Suap, Gratifikasi & Pemerasan",
    question:
      "Seorang petugas perizinan menahan penerbitan izin usaha yang sebenarnya sudah lengkap syaratnya selama dua minggu, lalu memberi isyarat kepada pemohon bahwa berkas baru bisa diproses hari ini apabila pemohon menyerahkan 'uang percepatan'. Perbuatan petugas tersebut paling tepat dikategorikan sebagai:",
    options: [
      {
        id: "a",
        text: "Suap pasif menurut Pasal 12 huruf a UU Tipikor karena terbentuk kesepakatan transaksional antara petugas loket dan pemohon izin.",
      },
      {
        id: "b",
        text: "Pemerasan dalam jabatan menurut Pasal 12 huruf e UU Tipikor karena petugas menyalahgunakan kuasa memaksa pemohon membayar.",
      },
      {
        id: "c",
        text: "Gratifikasi terlarang menurut Pasal 12B UU Tipikor karena pemberian dana berasal dari pemohon layanan yang berhubungan dengan jabatan.",
      },
      {
        id: "d",
        text: "Penggelapan dalam jabatan menurut Pasal 8 UU Tipikor karena petugas sengaja menahan berkas perizinan resmi milik pemohon layanan.",
      },
      {
        id: "e",
        text: "Penyalahgunaan wewenang administratif menurut Pasal 3 UU Tipikor yang diselesaikan lewat mekanisme pembinaan Inspektorat Daerah.",
      },
    ],
    correct: "b",
    discussion:
      "1. Pasal 12 huruf e UU No. 20 Tahun 2001 merumuskan pemerasan dalam jabatan sebagai perbuatan pegawai negeri yang menyalahgunakan kekuasaannya untuk memaksa seseorang memberikan sesuatu atau membayar demi keuntungan melawan hukum.\n2. Kenapa bukan A atau C? Pada suap (A) ada pertemuan kehendak sukarela dua arah, dan pada gratifikasi (C) pemberian bersifat tanam budi tanpa penyanderaan layanan; sedangkan menahan izin lengkap untuk menuntut bayaran berciri khas paksaan pejabat.",
  },
  {
    id: "cpns26_twk_int_05",
    type: "TWK Integritas",
    category: "Pengembalian Kerugian Negara (Pasal 4 UU Tipikor)",
    question:
      "Dalam audit inspektorat, seorang bendahara terbukti memakai uang kas kegiatan negara sebesar Rp40.000.000,00 untuk kebutuhan pribadi selama tiga bulan. Saat mulai diperiksa, ia segera mengembalikan seluruh uang tersebut ke kas negara. Menurut Pasal 4 UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001, akibat hukum dari pengembalian uang tersebut adalah:",
    options: [
      {
        id: "a",
        text: "Perkara pidana korupsi gugur demi hukum sepanjang penyetoran kembali ke kas negara tuntas sebelum diterbitkannya surat penyidikan.",
      },
      {
        id: "b",
        text: "Penyelesaian dialihkan menjadi mekanisme Tuntutan Ganti Rugi administratif di bawah pengawasan Inspektorat Jenderal dan BPK.",
      },
      {
        id: "c",
        text: "Pelaku dibebaskan dari pidana penjara pokok tetapi tetap dijatuhi pidana denda serta sanksi penurunan jabatan selama dua belas bulan.",
      },
      {
        id: "d",
        text: "Penuntut umum wajib menghentikan perkara berdasarkan asas pemulihan aset karena kerugian keuangan negara telah pulih seluruhnya.",
      },
      {
        id: "e",
        text: "Tidak menghapuskan sifat dipidananya pelaku, meskipun dapat dipertimbangkan hakim sebagai keadaan yang meringankan pidana.",
      },
    ],
    correct: "e",
    discussion:
      "1. Pasal 4 UU No. 31 Tahun 1999 menegaskan bahwa pengembalian kerugian keuangan negara tidak menghapuskan dipidananya pelaku tindak pidana sebagaimana Pasal 2 dan Pasal 3; pengembalian hanya dapat dipertimbangkan hakim untuk meringankan hukuman.\n2. Kenapa bukan A atau B? Pengembalian sebelum penyidikan (A) maupun mekanisme TGR administratif (B) tidak menggugurkan unsur pidana perbuatan melawan hukum yang telah terjadi.",
  },
  {
    id: "cpns26_twk_int_06",
    type: "TWK Integritas",
    category: "9 Nilai Integritas KPK - Keberanian & Kejujuran",
    question:
      "Saat menyusun laporan realisasi perjalanan dinas tim, ketua tim meminta Rina menaikkan tarif hotel pada kuitansi agar sisa anggarannya bisa digunakan membeli konsumsi rapat bulanan unit. Rina menolak mengubah kuitansi dan melaporkan permintaan tersebut melalui mekanisme pengawasan internal. Tindakan Rina terutama mencerminkan nilai integritas:",
    options: [
      {
        id: "a",
        text: "Jujur dan berani, karena menjaga kesesuaian bukti keuangan dengan fakta riil serta teguh menolak rekayasa meski diminta atasan.",
      },
      {
        id: "b",
        text: "Sederhana dan peduli, karena menjaga efisiensi belanja konsumsi rapat bulanan agar anggaran unit kerja tetap hemat.",
      },
      {
        id: "c",
        text: "Mandiri dan kerja keras, karena menuntaskan penyusunan laporan perjalanan dinas tepat waktu tanpa bantuan tim.",
      },
      {
        id: "d",
        text: "Disiplin dan tanggung jawab, karena menertibkan berkas administrasi perjalanan dinas sebelum jadwal pemeriksaan.",
      },
      {
        id: "e",
        text: "Adil dan peduli, karena memastikan pembagian anggaran konsumsi rapat bulanan seluruh anggota tim dilakukan secara proporsional.",
      },
    ],
    correct: "a",
    discussion:
      "1. Dalam 9 Nilai Integritas KPK, menolak pemalsuan kuitansi (mark-up) menampilkan nilai jujur (kesesuaian laporan dengan bukti riil), sedangkan melaporkan instruksi menyimpang dari atasan langsung menampilkan nilai berani.\n2. Kenapa bukan D? Meski disiplin dan tanggung jawab penting dalam administrasi, inti dilema pada kasus ini adalah perlawanan aktif terhadap pemalsuan bukti keuangan atas tekanan atasan, bukan sekadar kepatuhan jadwal.",
  },
  {
    id: "cpns26_twk_int_07",
    type: "TWK Integritas",
    category: "Netralitas ASN (UU No. 20 Tahun 2023)",
    question:
      "Menjelang pemilihan kepala daerah, seorang ASN membagikan poster kampanye salah satu pasangan calon di akun media sosial pribadinya sambil menuliskan dukungan terbuka di luar jam kerja. Berdasarkan UU No. 20 Tahun 2023 tentang ASN, tindakan tersebut dinilai:",
    options: [
      {
        id: "a",
        text: "Diperbolehkan sebagai ekspresi hak politik warga negara sepanjang dilakukan di luar jam kantor memakai perangkat pribadi.",
      },
      {
        id: "b",
        text: "Melanggar asas netralitas ASN karena pegawai wajib bebas dari pengaruh dan intervensi semua golongan serta partai politik.",
      },
      {
        id: "c",
        text: "Dapat dibenarkan sepanjang akun media sosial diatur pada mode privat serta tidak menampilkan logo instansi ataupun seragam dinas.",
      },
      {
        id: "d",
        text: "Hanya dikenai pembinaan etika ringan bagi jabatan pelaksana, sedangkan larangan kampanye ketat berlaku bagi pejabat eselon II ke atas.",
      },
      {
        id: "e",
        text: "Sah dilakukan pada tahapan sebelum penetapan daftar calon tetap oleh KPU selama tidak memakai fasilitas maupun anggaran satuan kerja.",
      },
    ],
    correct: "b",
    discussion:
      "1. Pasal 2 huruf f dan Pasal 9 ayat (2) UU No. 20 Tahun 2023 menegaskan asas netralitas: setiap pegawai ASN harus bebas dari pengaruh dan intervensi semua golongan dan partai politik, melekat baik di dalam maupun di luar jam kerja serta di ruang digital.\n2. Kenapa bukan C atau E? Mode akun privat (C) maupun status sebelum penetapan calon tetap (E) tetap melanggar larangan keberpihakan ASN sesuai SKB Netralitas ASN.",
  },
  {
    id: "cpns26_twk_int_08",
    type: "TWK Integritas",
    category: "Core Values BerAKHLAK - Akuntabel",
    question:
      "Seorang analis data di dinas sosial menemukan kesalahan rumus pada laporan penyaluran bantuan yang sudah telanjur ia kirim ke pimpinan satu jam sebelumnya. Meskipun pimpinan belum menyadari kekeliruan itu, ia segera mengirim revisi disertai catatan letak kesalahannya dan memperbaiki SOP verifikasi agar tidak terulang. Perilaku ini paling kuat mencerminkan panduan nilai BerAKHLAK aspek:",
    options: [
      {
        id: "a",
        text: "Kompeten, karena analis data menguasai rumus pengolah angka lanjutan dan mampu meningkatkan kapasitas teknis pengelolaan data.",
      },
      {
        id: "b",
        text: "Loyal, karena segera menjaga reputasi pimpinan serta mencegah beredarnya kesalahan laporan dinas ke hadapan masyarakat luas.",
      },
      {
        id: "c",
        text: "Akuntabel, karena melaksanakan tugas secara jujur, cermat, bertanggung jawab, dan terbuka memperbaiki kekeliruan data.",
      },
      {
        id: "d",
        text: "Adaptif, karena tanggap menyesuaikan alur verifikasi data secara cepat ketika menghadapi perubahan kondisi penyaluran bantuan.",
      },
      {
        id: "e",
        text: "Kolaboratif, karena membuka komunikasi lintas bidang dalam pemutakhiran SOP verifikasi agar kinerja tim berjalan lebih selaras.",
      },
    ],
    correct: "c",
    discussion:
      "1. Dalam Core Values ASN BerAKHLAK (SE MenPANRB No. 20/2021 dan UU No. 20/2023), Akuntabel mencakup pelaksanaan tugas dengan jujur, bertanggung jawab, cermat, disiplin, dan berintegritas tinggi termasuk berani mengakui serta mengoreksi kesalahan data secara transparan.\n2. Kenapa bukan A atau D? Kompeten (A) menitikberatkan keahlian teknis dan Adaptif (D) pada inovasi menghadapi perubahan, sedangkan inti kasus ini adalah kejujuran mengakui kekeliruan yang belum diketahui atasan.",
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
    category: "Penggelapan dalam Jabatan (Pasal 8 UU Tipikor)",
    question:
      "Seorang petugas loket retribusi daerah menerima pembayaran tunai dari 40 pedagang pasar, namun hanya menyetorkan dana dari 32 pedagang ke kas daerah dan menghapus catatan 8 transaksi lainnya dari buku penerimaan. Unsur tindak pidana korupsi yang paling tepat menggambarkan perbuatan tersebut adalah:",
    options: [
      {
        id: "a",
        text: "Penggelapan dalam jabatan menurut Pasal 8 UU Tipikor karena mengalihkan uang yang dikelola akibat jabatannya secara melawan hukum.",
      },
      {
        id: "b",
        text: "Pemerasan dalam jabatan menurut Pasal 12 huruf e UU Tipikor karena petugas menerima pembayaran tunai langsung dari pedagang di loket.",
      },
      {
        id: "c",
        text: "Gratifikasi tidak dilaporkan menurut Pasal 12B UU Tipikor karena uang diterima dari para pedagang pasar yang sedang mengakses layanan.",
      },
      {
        id: "d",
        text: "Suap pasif menurut Pasal 11 UU Tipikor karena dana yang ditahan petugas berkaitan erat dengan kewenangan penerbitan karcis retribusi.",
      },
      {
        id: "e",
        text: "Perbuatan curang dalam pelayanan menurut Pasal 7 UU Tipikor karena menimbulkan selisih antara jumlah pedagang dan catatan kas daerah.",
      },
    ],
    correct: "a",
    discussion:
      "1. Pasal 8 UU No. 20 Tahun 2001 memidana pegawai negeri yang dengan sengaja menggelapkan uang atau surat berharga yang disimpan karena jabatannya; menahan setoran retribusi resmi dari 8 pedagang masuk langsung kategori ini (disertai pemalsuan catatan Pasal 9).\n2. Kenapa bukan B atau D? Pedagang membayar tarif retribusi resmi tanpa paksaan ilegal (bukan pemerasan Pasal 12 huruf e) dan tanpa kesepakatan suap (bukan Pasal 11).",
  },
  {
    id: "cpns26_twk_int_11",
    type: "TWK Integritas",
    category: "Keteladanan Integritas Tokoh Bangsa",
    question:
      "Semasa menjabat Wakil Presiden RI, Mohammad Hatta pernah mengembalikan sisa uang perjalanan dinas ke kas negara karena merasa dana tersebut milik rakyat, serta menolak memanfaatkan fasilitas negara untuk kepentingan keluarga pribadinya. Nilai integritas yang paling menonjol dari keteladanan tersebut bagi ASN masa kini adalah:",
    options: [
      {
        id: "a",
        text: "Prinsip penghematan ekstrem dengan membatasi seluruh perjalanan dinas luar daerah agar serapan anggaran kementerian selalu rendah.",
      },
      {
        id: "b",
        text: "Pemisahan tegas antara hak pribadi dan amanah keuangan negara melalui kejujuran, kesederhanaan, serta tanggung jawab atas uang rakyat.",
      },
      {
        id: "c",
        text: "Prinsip kemandirian finansial pejabat dengan membiayai seluruh kebutuhan dinas memakai harta pribadi di luar alokasi resmi APBN.",
      },
      {
        id: "d",
        text: "Delegasi akuntabilitas keuangan dengan menyerahkan seluruh verifikasi belanja dinas kepada bendahara tanpa keterlibatan pejabat.",
      },
      {
        id: "e",
        text: "Transparansi mutlak rumah tangga pejabat dengan memublikasikan rincian daftar belanja keluarga pribadi secara berkala ke publik.",
      },
    ],
    correct: "b",
    discussion:
      "1. Keteladanan Mohammad Hatta menegaskan garis batas mutlak antara kepemilikan pribadi dan amanah uang/fasilitas negara: anggaran dinas dipakai secukupnya untuk tugas resmi, sisanya dikembalikan ke kas negara, dan aset negara tidak dipakai keluarga.\n2. Kenapa bukan A atau C? Integritas bukan berarti menolak perjalanan dinas yang memang dibutuhkan negara (A) atau wajib membiayai tugas negara dengan uang pribadi (C), melainkan memakai hak dinas secara jujur dan proporsional.",
  },
  {
    id: "cpns26_twk_int_12",
    type: "TWK Integritas",
    category: "Sila Kelima & Keadilan Pelayanan Publik",
    question:
      "Di sebuah loket layanan kependudukan yang sedang antre panjang, seorang kenalan lama petugas datang dan meminta berkasnya didahulukan agar tidak perlu menunggu antrean reguler. Petugas menolak permintaan itu dengan sopan dan tetap memproses pemohon sesuai nomor urut antrean, kecuali bagi pemohon prioritas lansia/disabilitas sesuai SOP. Sikap petugas ini merupakan wujud nyata integritas nilai:",
    options: [
      {
        id: "a",
        text: "Kemandirian dan kerja keras, karena petugas menyelesaikan antrean dokumen kependudukan secara tertib tanpa melimpahkan tugas ke loket lain.",
      },
      {
        id: "b",
        text: "Kepedulian sosial dan harmonis, karena petugas tetap menjaga hubungan baik dan kesopanan saat merespons permintaan mendesak warga.",
      },
      {
        id: "c",
        text: "Adil dan disiplin, karena menolak keistimewaan berbasis kedekatan personal serta konsisten menegakkan SOP antrean resmi.",
      },
      {
        id: "d",
        text: "Tanggung jawab dan loyalitas, karena petugas menjaga target jumlah dokumen terbit harian agar indeks kinerja instansi tetap tercapai.",
      },
      {
        id: "e",
        text: "Jujur dan sederhana, karena petugas tidak meminta imbalan tambahan dari kenalan lama maupun warga pemohon layanan sepanjang hari kerja.",
      },
    ],
    correct: "c",
    discussion:
      "1. Menolak mendahulukan kenalan merupakan wujud nilai Adil (persamaan perlakuan sesuai Sila Kelima Pancasila) dan Disiplin terhadap SOP antrean. Jalur khusus bagi lansia/disabilitas adalah keadilan proporsional yang diatur resmi dalam UU Pelayanan Publik.\n2. Kenapa bukan B? Keramahan dan kepedulian sosial (B) adalah cara berkomunikasi, sedangkan substansi keputusan menolak pilih kasih demi kesetaraan antrean merupakan esensi nilai Adil dan Disiplin.",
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
    category: "Penggunaan Aset & Fasilitas Negara",
    question:
      "Pada akhir pekan, seorang kepala subbagian meminjam mobil dinas berpelat merah untuk keperluan berwisata keluarga ke luar kota sambil mengganti pelat nomornya sementara dengan pelat hitam pribadi. Dari perspektif etika dan integritas ASN, tindakan tersebut melanggar prinsip:",
    options: [
      {
        id: "a",
        text: "Tata tertib registrasi kendaraan bermotor, sedangkan pemakaian mobil dapat ditoleransi apabila seluruh biaya BBM ditanggung pribadi.",
      },
      {
        id: "b",
        text: "Disiplin jam kerja dan administrasi peminjaman, yang cukup diselesaikan melalui penggantian biaya perawatan ke bendahara barang.",
      },
      {
        id: "c",
        text: "Kerahasiaan profil jabatan, karena keberadaan pejabat beserta fasilitas instansi di lokasi wisata berpotensi menurunkan wibawa lembaga.",
      },
      {
        id: "d",
        text: "Efisiensi belanja operasional, yang seharusnya dapat dibenarkan apabila penggunaan akhir pekan telah mendapat izin lisan kepala bagian.",
      },
      {
        id: "e",
        text: "Integritas pengelolaan barang milik negara, karena kendaraan dinas khusus tugas kedinasan dan penggantian pelat merupakan manipulasi.",
      },
    ],
    correct: "e",
    discussion:
      "1. Kendaraan dinas adalah Barang Milik Negara/Daerah (BMN/BMD) yang hanya diperuntukkan bagi pelaksanaan tugas kedinasan; mengganti pelat merah menjadi hitam menambah unsur ketidakjujuran serta pelanggaran hukum lalu lintas.\n2. Kenapa bukan A atau D? Menanggung BBM sendiri (A) maupun izin lisan atasan (D) tidak mengubah ketentuan hukum bahwa fasilitas dinas dilarang dipakai untuk rekreasi keluarga pribadi.",
  },
  {
    id: "cpns26_twk_int_15",
    type: "TWK Integritas",
    category: "Penyalahgunaan Data & Rahasia Jabatan",
    question:
      "Seorang pegawai yang bertugas mengelola sistem seleksi pengadaan menerima pesan dari teman kuliahnya yang menanyakan kisaran rincian Harga Perkiraan Sendiri (HPS) rahasia beserta detail penawaran pesaing sebelum masa pembukaan dokumen. Sikap berintegritas yang harus diambil adalah:",
    options: [
      {
        id: "a",
        text: "Menolak tegas permintaan tersebut, menjaga kerahasiaan dokumen pengadaan, serta mencatat potensi upaya intervensi pengadaan.",
      },
      {
        id: "b",
        text: "Menyampaikan kisaran pagu global tanpa rincian komponen biaya satuan sebagai wujud pelayanan informasi terbuka kepada calon penyedia.",
      },
      {
        id: "c",
        text: "Mengirimkan ringkasan dokumen penawaran pesaing kepada seluruh peserta tender secara serentak agar prinsip kesetaraan tetap terjaga.",
      },
      {
        id: "d",
        text: "Mengarahkan temannya menghubungi anggota pokja pemilihan lainnya agar kewenangan pemberian informasi tidak melekat pada dirinya.",
      },
      {
        id: "e",
        text: "Menjelaskan struktur perhitungan rincian HPS secara informal di luar forum aanwijzing resmi selama tidak mengirimkan berkas digital.",
      },
    ],
    correct: "a",
    discussion:
      "1. Menurut Perpres Pengadaan Barang/Jasa Pemerintah, rincian perhitungan HPS dan dokumen penawaran sebelum pembukaan bersifat rahasia (yang terbuka adalah nilai total HPS). Menolak tegas dan mencatat indikasi intervensi menjaga integritas persaingan sehat.\n2. Kenapa bukan B atau E? Memberi informasi rincian secara informal di luar forum penjelasan resmi/aanwijzing (E) atau memberi bocoran parsial (B) menciptakan asimetri informasi dan membuka celah persekongkolan tender.",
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
    category: "Integritas Akademik & Administrasi Kepegawaian",
    question:
      "Dalam proses seleksi jabatan fungsional, seorang kandidat diminta mengunggah bukti karya tulis ilmiah. Ia tergoda menyalin sebagian besar laporan penelitian rekan kerjanya lalu mengganti nama penulisnya karena tenggat waktu tinggal dua jam. Tindakan yang seharusnya dipilih sesuai nilai integritas ASN adalah:",
    options: [
      {
        id: "a",
        text: "Menyalin kerangka dan analisis laporan rekan dengan mencantumkan nama atasan serta rekan tersebut sebagai penulis pendamping.",
      },
      {
        id: "b",
        text: "Mengunggah laporan rekan tersebut guna memenuhi tenggat sistem, lalu meminta persetujuan lisan pemakaian naskah setelah lolos.",
      },
      {
        id: "c",
        text: "Memparafrasakan judul serta urutan paragraf karya rekan agar tingkat kemiripan naskah berada di bawah batas sistem pemeriksa.",
      },
      {
        id: "d",
        text: "Menggunakan jasa penulis profesional eksternal untuk menyusun naskah cepat supaya kualitas dokumen memenuhi standar penilaian.",
      },
      {
        id: "e",
        text: "Mengunggah karya orisinal sesuai kemampuan riil atau menunda pengusulan hingga naskah asli selesai disusun secara jujur.",
      },
    ],
    correct: "e",
    discussion:
      "1. Plagiarisme (termasuk parafrasa terselubung tanpa kontribusi intelektual seperti C) dan joki karya ilmiah (D) mencederai kejujuran akademik, asas kemandirian, dan kode etik ASN serta dapat berujung pembatalan pengangkatan maupun sanksi disiplin berat.\n2. Kenapa bukan A atau B? Mencantumkan nama penulis tanpa kontribusi dan persetujuan (A) atau meminta izin belakangan (B) tetap melanggar integritas kepenulisan ilmiah.",
  },
  {
    id: "cpns26_twk_int_18",
    type: "TWK Integritas",
    category: "LHKPN & Transparansi Penyelenggara Negara",
    question:
      "Kewajiban pelaporan Laporan Harta Kekayaan Penyelenggara Negara (LHKPN) secara periodik kepada KPK pada hakikatnya dirancang sebagai instrumen pencegahan korupsi karena berfungsi untuk:",
    options: [
      {
        id: "a",
        text: "Menjadi dasar penetapan besaran gaji pokok, tunjangan kinerja, serta kelayakan promosi struktural pejabat setiap tahun anggaran.",
      },
      {
        id: "b",
        text: "Menggantikan kewajiban pelaporan Surat Pemberitahuan Tahunan pajak penghasilan bagi seluruh pejabat wajib lapor di kementerian.",
      },
      {
        id: "c",
        text: "Membatasi hak penyelenggara negara memiliki tabungan pribadi, warisan, maupun instrumen investasi resmi selama menduduki jabatan.",
      },
      {
        id: "d",
        text: "Memastikan transparansi profil harta pejabat agar lonjakan kekayaan tidak wajar dapat dideteksi dan diuji akuntabilitasnya.",
      },
      {
        id: "e",
        text: "Memberikan pengecualian dari audit pemeriksaan keuangan negara bagi pejabat yang menyampaikan pelaporan harta secara tepat waktu.",
      },
    ],
    correct: "d",
    discussion:
      "1. Berdasarkan UU No. 28 Tahun 1999 dan Peraturan KPK tentang LHKPN, pelaporan harta kekayaan secara berkala menjadi instrumen pengawasan preventif untuk membandingkan perkembangan aset pejabat dengan profil penghasilan sahnya.\n2. Kenapa bukan B atau E? LHKPN bersifat komplementer dan tidak menggantikan kewajiban SPT pajak tahunan (B) maupun memberikan kekebalan terhadap audit BPK atau APIP (E).",
  },
  {
    id: "cpns26_twk_int_19",
    type: "TWK Integritas",
    category: "Perbuatan Curang dalam Pengadaan (Pasal 7 UU Tipikor)",
    question:
      "Seorang pemborong pembangunan jembatan milik pemerintah daerah sengaja mengurangi ketebalan besi tulangan dari spesifikasi kontrak demi memperbesar keuntungan, sementara pengawas lapangan yang mengetahui hal itu membiarkannya karena sudah menerima uang tutup mulut. Dampak terbesar dari integritas yang runtuh pada kasus ini adalah:",
    options: [
      {
        id: "a",
        text: "Timbulnya denda keterlambatan kontrak serta kewajiban penyedia melakukan perbaikan minor selama masa pemeliharaan konstruksi.",
      },
      {
        id: "b",
        text: "Kerugian keuangan negara sekaligus ancaman langsung terhadap keselamatan jiwa masyarakat pengguna jembatan tersebut.",
      },
      {
        id: "c",
        text: "Menurunnya minat kontraktor lokal berpartisipasi pada tender proyek infrastruktur pemerintah daerah di tahun anggaran berikutnya.",
      },
      {
        id: "d",
        text: "Tertundanya penandatanganan berita acara serah terima pekerjaan sehingga target serapan belanja modal daerah mengalami koreksi.",
      },
      {
        id: "e",
        text: "Munculnya sengketa perdata antara pemborong utama dan pemasok material besi terkait ketidaksesuaian spesifikasi pengiriman barang.",
      },
    ],
    correct: "b",
    discussion:
      "1. Pengurangan spesifikasi bangunan oleh pemborong dan pembiaran sengaja oleh pengawas memenuhi unsur perbuatan curang Pasal 7 ayat (1) UU Tipikor yang tidak hanya merugikan keuangan negara, tetapi secara langsung mengancam keselamatan jiwa pengguna fasilitas publik.\n2. Kenapa bukan A atau E? Perkara ini bukan sekadar wanprestasi kontrak perdata (E) atau denda pemeliharaan (A) karena terdapat kesengajaan curang yang membahayakan keamanan orang dan barang.",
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
    category: "Pungutan Liar & Maladministrasi (UU Pelayanan Publik)",
    question:
      "Seorang petugas kelurahan meminta biaya administrasi sebesar Rp50.000,00 untuk penerbitan surat keterangan domisili padahal peraturan daerah menetapkan layanan tersebut gratis, lalu beralasan uang itu dipakai membeli air minum dan kertas kantor. Penilaian hukum paling tepat terhadap perbuatan tersebut adalah:",
    options: [
      {
        id: "a",
        text: "Termasuk pungutan liar melawan hukum karena tanpa dasar peraturan resmi meskipun alasannya untuk operasional kantor.",
      },
      {
        id: "b",
        text: "Dapat dibenarkan secara administratif sepanjang warga pemohon layanan menyatakan persetujuan lisan atas kontribusi operasional itu.",
      },
      {
        id: "c",
        text: "Bukan termasuk maladministrasi maupun pelanggaran integritas selama dana dicatat pada buku kas internal bukan rekening pribadi.",
      },
      {
        id: "d",
        text: "Diperbolehkan sementara waktu pada awal tahun anggaran apabila pencairan dana alat tulis kantor kelurahan mengalami keterlambatan.",
      },
      {
        id: "e",
        text: "Dikategorikan sebagai sumbangan sukarela masyarakat apabila petugas menyediakan kotak partisipasi terbuka dan tanda terima loket.",
      },
    ],
    correct: "a",
    discussion:
      "1. Berdasarkan UU No. 25 Tahun 2009 tentang Pelayanan Publik, setiap biaya layanan wajib memiliki dasar hukum resmi (UU/PP tentang PNBP atau Perda tentang Retribusi). Memungut uang di luar aturan adalah pungutan liar (pungli) dan maladministrasi.\n2. Kenapa bukan C atau D? Pencatatan pada kas internal (C) atau keterlambatan anggaran ATK (D) tidak pernah membenarkan penarikan pungutan tanpa dasar hukum; kebutuhan operasional kantor harus dibiayai APBD/APBN.",
  },
  {
    id: "cpns26_twk_int_23",
    type: "TWK Integritas",
    category: "Manipulasi SPJ & Perjalanan Dinas Fiktif",
    question:
      "Setelah menghadiri rapat koordinasi di luar kota selama dua hari, seorang pegawai diminta staf keuangan menandatangani kuitansi hotel untuk empat malam agar sisa anggarannya bisa digunakan untuk acara makan bersama akhir tahun unit. Sikap berintegritas yang harus diambil pegawai tersebut adalah:",
    options: [
      {
        id: "a",
        text: "Menandatangani kuitansi empat malam tersebut selama nilai tagihannya tetap berada di bawah pagu maksimal standar biaya masukan.",
      },
      {
        id: "b",
        text: "Menyetujui penandatanganan kuitansi dengan syarat selisih dana digunakan bagi kegiatan resmi unit dan tidak masuk rekening pribadi.",
      },
      {
        id: "c",
        text: "Menunda tanda tangan bukti pertanggungjawaban hingga akhir tahun anggaran sambil menunggu persetujuan tertulis kepala subbagian.",
      },
      {
        id: "d",
        text: "Mengusulkan pengalihan selisih dua malam menjadi belanja konsumsi rapat koordinasi melalui berita acara kesepakatan internal tim.",
      },
      {
        id: "e",
        text: "Menolak kuitansi fiktif, menyerahkan bukti riil dua malam sesuai fakta, serta mengingatkan risiko pidana pemalsuan SPJ.",
      },
    ],
    correct: "e",
    discussion:
      "1. Pertanggungjawaban biaya penginapan perjalanan dinas menganut prinsip at cost (sesuai biaya riil yang benar-benar dikeluarkan). Menggelembungkan jumlah malam termasuk pemalsuan dokumen SPJ (Pasal 9) dan merugikan keuangan negara (Pasal 2/3 UU Tipikor).\n2. Kenapa bukan A atau B? Pagu Standar Biaya Masukan (A) adalah batas tertinggi, bukan hak otomatis, dan pemanfaatan selisih untuk kegiatan unit (B) tetap melanggar hukum pengelolaan APBN/APBD.",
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
    category: "Integritas Netralitas ASN di Media Sosial Pemilu",
    question:
      "Menjelang pemilihan kepala daerah, seorang ASN aktif mengunggah foto dirinya berpose dengan simbol nomor urut salah satu pasangan calon sambil menuliskan ajakan memilih calon tersebut di akun media sosial pribadinya dengan alasan dilakukan pada hari Minggu di luar jam kantor. Menurut aturan netralitas ASN, tindakan tersebut:",
    options: [
      {
        id: "a",
        text: "Diperbolehkan sebagai penggunaan hak ekspresi warga negara karena dilakukan pada hari libur di luar jadwal jam kerja dinas.",
      },
      {
        id: "b",
        text: "Dapat dibenarkan secara administratif selama pegawai tidak mengenakan seragam dinas maupun atribut satuan kerja saat berfoto.",
      },
      {
        id: "c",
        text: "Hanya dilarang bagi pejabat pimpinan tinggi, sedangkan staf pelaksana memiliki ruang ekspresi politik terbatas.",
      },
      {
        id: "d",
        text: "Tidak memenuhi unsur pelanggaran netralitas apabila privasi akun dibatasi khusus bagi daftar kerabat dekat.",
      },
      {
        id: "e",
        text: "Tetap melanggar asas netralitas ASN karena kewajiban netral melekat pada status kepegawaian kapan pun termasuk di media sosial.",
      },
    ],
    correct: "e",
    discussion:
      "1. Berdasarkan UU No. 20 Tahun 2023 dan SKB Pedoman Pembinaan dan Pengawasan Netralitas Pegawai ASN, larangan mengunggah pose simbol nomor urut dan ajakan memilih berlaku penuh kapan pun, baik di dalam maupun di luar jam kerja serta di ruang media sosial.\n2. Kenapa bukan B atau D? Melepas seragam dinas (B) atau mengatur akun privat (D) tidak menghapus status kepegawaian ASN; hak pilih tetap disalurkan secara rahasia di bilik suara.",
  },
  {
    id: "cpns26_twk_int_27",
    type: "TWK Integritas",
    category: "9 Nilai Integritas KPK - Kesederhanaan & Gaya Hidup ASN",
    question:
      "Beberapa pegawai di instansi pelayanan publik kerap memamerkan barang mewah berharga fantastis di media sosial sehingga memicu kecurigaan masyarakat terhadap integritas lembaga. Dalam kerangka 9 nilai antikorupsi KPK, nilai utama yang sedang ditekankan melalui larangan gaya hidup hedonis (flexing) bagi aparatur negara adalah:",
    options: [
      {
        id: "a",
        text: "Kemandirian, untuk mendorong aparatur mengembangkan usaha sampingan legal agar mampu membiayai gaya hidup modern di luar gaji.",
      },
      {
        id: "b",
        text: "Kepatuhan formal, untuk membatasi aktivitas penggunaan media sosial pribadi seluruh aparatur negara baik di dalam maupun luar jam kerja.",
      },
      {
        id: "c",
        text: "Tanggung jawab administratif, agar seluruh pegawai memusatkan perhatian pada ketepatan waktu pelaporan harta tanpa sorotan publik.",
      },
      {
        id: "d",
        text: "Kesederhanaan, untuk menekan dorongan konsumtif pemicu perilaku koruptif serta menjaga empati dan kepercayaan publik.",
      },
      {
        id: "e",
        text: "Kerja keras, untuk memastikan seluruh aparatur memfokuskan energi pada pencapaian target layanan dibanding aktivitas media sosial.",
      },
    ],
    correct: "d",
    discussion:
      "1. Kesederhanaan merupakan satu dari 9 nilai antikorupsi KPK (jujur, peduli, mandiri, disiplin, tanggung jawab, kerja keras, sederhana, berani, adil). Hidup bersahaja menekan keserakahan (greed) pemicu korupsi sekaligus memelihara empati kepada pembayar pajak.\n2. Kenapa bukan B atau C? Larangan flexing bukan pelarangan total memakai media sosial (B) dan bukan sekadar urusan administrasi pelaporan harta (C), melainkan pembinaan karakter hidup wajar sesuai profil penghasilan sah.",
  },
  {
    id: "cpns26_twk_int_28",
    type: "TWK Integritas",
    category: "Peran Pengawas Internal (APIP) & Zona Integritas WBK/WBBM",
    question:
      "Sebuah kantor pelayanan mengejar predikat Wilayah Bebas dari Korupsi (WBK), tetapi pimpinan unit hanya memasang spanduk antikorupsi dan mempercepat proses hanya ketika tim penilai datang melakukan survei. Kelemahan mendasar dari pendekatan tersebut dalam pembangunan Zona Integritas adalah:",
    options: [
      {
        id: "a",
        text: "Integritas direduksi menjadi pencitraan seremonial tanpa reformasi pengendalian internal, transparansi, dan budaya kerja nyata.",
      },
      {
        id: "b",
        text: "Kurangnya alokasi anggaran publikasi digital untuk menyebarluaskan capaian inovasi layanan kepada responden survei kepuasan.",
      },
      {
        id: "c",
        text: "Terlalu banyak pegawai pelaksana yang dilibatkan dalam penyusunan SOP pelayanan sehingga evaluasi internal menjadi berlarut.",
      },
      {
        id: "d",
        text: "Belum terpenuhinya standar kemegahan fisik ruang tunggu serta gedung yang menjadi indikator penentu utama WBK.",
      },
      {
        id: "e",
        text: "Ketidaktepatan jadwal survei persepsi masyarakat yang seharusnya digelar setelah dokumen perubahan ditetapkan.",
      },
    ],
    correct: "a",
    discussion:
      "1. Pembangunan Zona Integritas menuju WBK/WBBM menuntut perubahan substantif pada 6 area pengungkit (manajemen perubahan, tata laksana, SDM, akuntabilitas, pengawasan, dan pelayanan publik) serta hasil nyata bebas pungli, bukan seremoni saat tim penilai datang.\n2. Kenapa bukan D atau B? Predikat WBK tidak ditentukan oleh kemegahan gedung (D) maupun gencarnya publikasi (B), melainkan konsistensi pelayanan bersih dan kepuasan riil masyarakat.",
  },
  {
    id: "cpns26_twk_int_29",
    type: "TWK Integritas",
    category: "Suap Aktif vs Suap Pasif (UU Tipikor)",
    question:
      "Seorang kontraktor secara sengaja menyerahkan sejumlah uang kepada pejabat pembuat komitmen agar perusahaannya dimenangkan dalam lelang proyek perbaikan jalan, dan pejabat tersebut menyetujui serta menerima uangnya. Dalam UU Pemberantasan Tipikor, pihak yang dapat dipidana adalah:",
    options: [
      {
        id: "a",
        text: "Hanya pejabat pembuat komitmen selaku penyelenggara negara penerima uang karena melanggar sumpah jabatan dan kewenangan publik.",
      },
      {
        id: "b",
        text: "Baik kontraktor pemberi suap (suap aktif) maupun pejabat penerima suap (suap pasif) sama-sama dijerat pidana korupsi.",
      },
      {
        id: "c",
        text: "Hanya kontraktor pemberi uang karena berinisiatif mempengaruhi hasil evaluasi lelang, sedangkan pejabat diproses disiplin ASN.",
      },
      {
        id: "d",
        text: "Keduanya tidak dapat dijerat pidana korupsi sepanjang spesifikasi konstruksi jalan yang dikerjakan nantinya memenuhi mutu kontrak.",
      },
      {
        id: "e",
        text: "Hanya pokja pemilihan dan panitia lelang secara administratif tanpa pertanggungjawaban pidana pribadi bagi direktur perusahaan.",
      },
    ],
    correct: "b",
    discussion:
      "1. UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001 menjerat kedua belah pihak dalam transaksi suap: pemberi suap (suap aktif, Pasal 5 ayat 1 / Pasal 13) dan pegawai negeri penerima suap (suap pasif, Pasal 5 ayat 2 / Pasal 12 huruf a dan b).\n2. Kenapa bukan A atau D? Suap bersifat delik kesepakatan dua arah sehingga pemberi tidak berstatus korban (bukan hanya pejabat seperti A), dan terpenuhinya mutu jalan (D) tidak menghapus tindak pidana suap yang sudah selesai terjadi.",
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
    category: "Gratifikasi dalam Bentuk Fasilitas & Diskon Khusus Rekanan",
    question:
      "Sebuah hotel yang sering digunakan untuk rapat resmi kementerian menawarkan potongan harga kamar 70% khusus bagi pejabat pengadaan dan keluarganya saat liburan pribadi, padahal promo tersebut tidak tersedia bagi masyarakat umum. Sikap paling tepat sesuai etika antikorupsi adalah:",
    options: [
      {
        id: "a",
        text: "Menerima potongan harga tersebut karena pejabat tetap membayar 30% tarif kamar sehingga bukan merupakan pemberian cuma-cuma.",
      },
      {
        id: "b",
        text: "Menerima penawaran tersebut memakai nama anggota keluarga saat pemesanan agar tidak tercatat sebagai fasilitas kedinasan pejabat.",
      },
      {
        id: "c",
        text: "Menerima fasilitas diskon sepanjang pejabat menandatangani surat pernyataan bahwa promo tidak mempengaruhi tender.",
      },
      {
        id: "d",
        text: "Menolak diskon khusus tersebut karena rabat istimewa terkait jabatan termasuk gratifikasi yang berpotensi memicu konflik kepentingan.",
      },
      {
        id: "e",
        text: "Menyetujui potongan harga selama tidak disertai pemberian uang tunai maupun fasilitas tambahan lain di luar tarif kamar hotel.",
      },
    ],
    correct: "d",
    discussion:
      "1. Penjelasan Pasal 12B UU No. 20 Tahun 2001 mendefinisikan gratifikasi dalam arti luas meliputi uang, barang, rabat (diskon), komisi, tiket perjalanan, serta fasilitas penginapan. Diskon 70% yang tidak berlaku umum dari rekanan wajib ditolak.\n2. Kenapa bukan A atau C? Membayar sebagian 30% (A) tetap mengandung unsur rabat terlarang, dan surat pernyataan objektivitas (C) tidak menghapus potensi tanam budi maupun benturan kepentingan di pengadaan berikutnya.",
  },
  {
    id: "cpns26_twk_int_36",
    type: "TWK Integritas",
    category: "Teori GONE dalam Pencegahan Korupsi",
    question:
      "Dalam teori GONE yang dikemukakan Jack Bologna (Greed, Opportunity, Need, Exposure), sebuah instansi memperketat audit digital transaksi, memisahkan fungsi pembuat komitmen dan bendahara, serta menerapkan sanksi tegas yang dipublikasikan secara berkala kepada pegawai. Langkah tersebut terutama ditujukan untuk menutup faktor:",
    options: [
      {
        id: "a",
        text: "Need (kebutuhan dasar) karena reformasi pengawasan otomatis memperbaiki kecukupan penghasilan seluruh pegawai.",
      },
      {
        id: "b",
        text: "Greed (keserakahan) secara langsung melalui pembinaan kesadaran moral tanpa mengubah prosedur pengendalian internal.",
      },
      {
        id: "c",
        text: "Opportunity melalui pemisahan tugas dan audit digital, serta Exposure melalui penegakan sanksi tegas untuk membangun efek jera.",
      },
      {
        id: "d",
        text: "Rationalization (pembenaran) melalui pembinaan mental agar pegawai tidak lagi mencari alasan atas penyimpangan.",
      },
      {
        id: "e",
        text: "Pressure (tekanan kinerja) dengan mengurangi beban verifikasi berlapis agar pencairan anggaran lebih fleksibel.",
      },
    ],
    correct: "c",
    discussion:
      "1. Dalam teori GONE (Jack Bologna), Greed dan Need bersumber dari faktor individu, sedangkan Opportunity (celah sistem) dan Exposure (konsekuensi pengungkapan dan sanksi) bersifat organisasional. Pemisahan tugas + audit menutup Opportunity, sedangkan sanksi tegas memperkuat Exposure.\n2. Kenapa bukan D atau E? Rationalization (D) dan Pressure (E) merupakan terminologi dari teori Fraud Triangle (Donald Cressey), bukan empat unsur teori GONE.",
  },
  {
    id: "cpns26_twk_int_37",
    type: "TWK Integritas",
    category: "Keadilan Layanan Tanpa Jalur Orang Dalam",
    question:
      "Saat antrean pengurusan dokumen kependudukan sedang panjang, seorang kenalan lama datang langsung ke balik meja Anda sambil menyelipkan map berkasnya agar diproses lebih dulu dibanding warga lain yang sudah mengantre sejak pagi. Tindakan yang paling mencerminkan nilai keadilan dan integritas adalah:",
    options: [
      {
        id: "a",
        text: "Menolak permintaan secara ramah dan tegas, menjelaskan aturan antrean setara, lalu mengarahkannya mengambil nomor antrean resmi.",
      },
      {
        id: "b",
        text: "Memproses berkas kenalan tersebut pada sela waktu istirahat makan siang agar tidak memotong alokasi jam antrean warga di ruang tunggu.",
      },
      {
        id: "c",
        text: "Mengarahkan kenalan tersebut kepada petugas loket sebelah yang antreannya lebih pendek agar Anda tetap menjaga netralitas di loket.",
      },
      {
        id: "d",
        text: "Memproses berkasnya lebih dahulu dengan syarat tidak ada penyerahan imbalan uang sehingga unsur gratifikasi maupun pungli tidak terjadi.",
      },
      {
        id: "e",
        text: "Menolak seluruh komunikasi serta enggan menjelaskan alur pengambilan nomor antrean sebagai bentuk ketegasan menolak nepotisme.",
      },
    ],
    correct: "a",
    discussion:
      "1. Layanan publik berdiri di atas asas persamaan perlakuan dan non-diskriminasi (UU No. 25 Tahun 2009). Menolak jalur orang dalam secara santun sambil tetap memandu prosedur antrean resmi memadukan keadilan dengan etika pelayanan prima.\n2. Kenapa bukan B atau D? Memproses di jam istirahat (B) atau tanpa imbalan uang (D) tetap merupakan perlakuan diskriminatif berbasis kedekatan personal yang merampas hak warga lain yang mengantre tertib.",
  },
  {
    id: "cpns26_twk_int_38",
    type: "TWK Integritas",
    category: "Pengadaan Barang/Jasa - Pengaturan Spesifikasi Mengarah ke Merk Tertentu",
    question:
      "Dalam menyusun dokumen spesifikasi teknis pengadaan laptop kantor, seorang pejabat sengaja menuliskan rincian teknis yang sangat sempit sehingga hanya cocok dengan satu merek milik kenalan distributornya, padahal perangkat setara dari merek lain mampu memenuhi kebutuhan kerja dengan harga lebih hemat. Tindakan tersebut mencederai prinsip pengadaan pemerintah yaitu:",
    options: [
      {
        id: "a",
        text: "Prinsip kerahasiaan tunggal yang bertujuan menyederhanakan penunjukan langsung kepada penyedia barang berkinerja baik.",
      },
      {
        id: "b",
        text: "Prinsip terbuka, bersaing, adil, dan akuntabel karena spesifikasi diarahkan untuk menutup persaingan usaha yang sehat.",
      },
      {
        id: "c",
        text: "Prinsip efisiensi anggaran yang mewajibkan pemilihan harga termurah meskipun spesifikasi kinerja perangkat tidak sesuai kebutuhan kerja.",
      },
      {
        id: "d",
        text: "Prinsip sentralisasi pengadaan nasional yang melarang instansi daerah menyusun rincian teknis kebutuhan perangkat secara mandiri.",
      },
      {
        id: "e",
        text: "Prinsip kearifan lokal yang mewajibkan seluruh paket belanja perangkat elektronik instansi menggunakan distributor berdomisili lokal.",
      },
    ],
    correct: "b",
    discussion:
      "1. Pasal 6 Perpres No. 16 Tahun 2018 jo. Perpres No. 12 Tahun 2021 menetapkan prinsip pengadaan: efisien, efektif, transparan, terbuka, bersaing, adil, dan akuntabel. Mengarahkan spesifikasi (directed specification) ke satu merek tanpa alasan teknis sah melanggar persaingan sehat.\n2. Kenapa bukan C? Prinsip efisiensi tidak menuntut barang termurah berkualitas rendah, melainkan nilai manfaat terbaik (value for money) melalui persaingan terbuka dari berbagai penyedia setara.",
  },
  {
    id: "cpns26_twk_int_39",
    type: "TWK Integritas",
    category: "Kepatuhan Tindak Lanjut Rekomendasi Audit BPK",
    question:
      "Hasil pemeriksaan Badan Pemeriksa Keuangan (BPK) menemukan kelebihan pembayaran kontrak proyek sebesar Rp120.000.000,00 pada sebuah dinas dan merekomendasikan penyetoran kembali ke kas daerah dalam batas waktu 60 hari. Wujud akuntabilitas dan integritas instansi yang tepat adalah:",
    options: [
      {
        id: "a",
        text: "Menunda penagihan hingga periode audit berikutnya karena laporan keuangan instansi tetap memperoleh opini Wajar Tanpa Pengecualian.",
      },
      {
        id: "b",
        text: "Menerbitkan surat teguran penagihan formal kepada penyedia sebagai bukti pemenuhan administrasi tanpa memantau penyetoran riil.",
      },
      {
        id: "c",
        text: "Menutup selisih kelebihan pembayaran tersebut melalui efisiensi pos belanja kegiatan lain pada tahun anggaran berikutnya agar kas seimbang.",
      },
      {
        id: "d",
        text: "Menyimpan laporan hasil pemeriksaan tersebut sebagai arsip internal terbatas agar tidak menimbulkan kegaduhan di lingkungan dinas.",
      },
      {
        id: "e",
        text: "Menindaklanjuti rekomendasi maksimal 60 hari dengan menagih penyedia menyetor ke kas daerah serta membenahi sistem verifikasi.",
      },
    ],
    correct: "e",
    discussion:
      "1. Pasal 20 ayat (3) UU No. 15 Tahun 2004 mewajibkan pejabat menindaklanjuti rekomendasi LHP BPK selambat-lambatnya 60 hari setelah laporan diterima. Penagihan nyata kepada penyedia hingga disetor ke kas daerah dan perbaikan kontrol internal adalah akuntabilitas sejati.\n2. Kenapa bukan A atau C? Opini WTP (A) tidak menghapus kewajiban menindaklanjuti temuan kerugian daerah, dan menutup kelebihan bayar dari pos anggaran lain (C) justru menyimpangkan alokasi APBD.",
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
