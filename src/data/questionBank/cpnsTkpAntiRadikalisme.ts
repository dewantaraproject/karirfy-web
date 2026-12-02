import type { QuestionItem } from "../../types";
import { CPNS_TKP_ANTIRADIKALISME_EXPANSION } from "./cpnsTkpAntiRadikalismeExpansion";

/**
 * Bank soal terverifikasi TKP Anti-Radikalisme (75 soal berbobot skala 1-5).
 * Rubrik pembobotan HOTS (tanpa distraktor karikatur, panjang opsi setara, anti-bot):
 * 5 = Tegas pada nilai Pancasila, prosedural/berjenjang, dialogis, berpegang pada netralitas ASN, BNPT & PP 94/2021.
 * 4 = Masuk akal & berniat baik, namun kurang satu dimensi penting (mis. tanpa koordinasi atau edukasi awal).
 * 3 = Formal/normatif tetapi pasif atau sekadar meneruskan aturan umum tanpa penyelesaian situasional.
 * 2 = Defensif, reaktif, atau membatasi ruang dialog/layanan resmi secara sepihak.
 * 1 = Menghindar atau menyerahkan sepenuhnya pada pihak luar tanpa eskalasi internal yang terukur.
 */
const CPNS_TKP_ANTIRADIKALISME_BASE: QuestionItem[] = [
  {
    id: "cpns26_tkp_rad_01",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Hoaks SARA di Grup Kerja",
    question:
      "Seorang rekan kerja membagikan pesan berantai berisi ujaran kebencian terhadap kelompok agama tertentu di grup WhatsApp resmi bidang Anda dan mengajak anggota grup memboikot kegiatan lintas iman kelurahan. Sikap paling tepat yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Mengingatkan tata tertib secara santun, membagikan pedoman komunikasi resmi, serta mendorong suasana grup tetap harmonis tanpa menunjuk pengirim." },
      { id: "b", text: "Menuntaskan target tugas harian secara tertib sambil mempercayakan penilaian kelayakan isi pesan sepenuhnya kepada pengelola grup bidang." },
      { id: "c", text: "Menegur pengirim secara langsung di grup agar menghentikan narasi kebencian agama sebelum melaporkan sikapnya ke atasan bila diulangi." },
      { id: "d", text: "Menyimpan tangkapan layar pesan tersebut lalu langsung menyampaikan laporan tertulis ke atasan agar pembinaan disiplin berjalan tegas." },
      { id: "e", text: "Meminta pengelola menutup kolom pesan seluruh anggota grup sementara waktu supaya obrolan kembali fokus pada agenda rutin bidang." },
    ],
    correct: "c",
    scores: { a: 3, b: 1, c: 5, d: 4, e: 2 },
    discussion:
      "Poin 5 (C): Menghentikan provokasi SARA secara tegas di kanal kerja sekaligus menyiapkan eskalasi berjenjang ke atasan sesuai PP 94/2021 bila perilaku berulang. Poin 4 (D): Langkah pelaporan disiplin berbasis bukti sudah prosedural, namun belum meredam dampak pesan kebencian yang telanjur dibaca anggota grup. Poin 3 (A): Sopan dan tertib secara normatif, tetapi terlalu pasif karena tidak meluruskan substansi ajakan boikot lintas iman secara spesifik. Poin 2 (E): Pembatasan sepihak menghambat koordinasi kerja seluruh tim tanpa menyentuh akar perilaku intoleran pengirim pesan. Poin 1 (B): Menghindar dari tanggung jawab kebangsaan ASN dengan menyerahkan penertiban ujaran kebencian seluruhnya kepada pengelola grup.",
  },
  {
    id: "cpns26_tkp_rad_02",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Simbol Negara",
    question:
      "Dalam persiapan upacara hari besar nasional di instansi, seorang rekan kerja baru menyatakan enggan mengikuti upacara dan menghormat bendera karena menganggap simbol negara bertentangan dengan keyakinan kelompoknya. Sebagai rekan satu tim, tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengajak rekan tersebut berdiskusi secara tenang mengenai makna bendera bagi persatuan ASN sebelum melibatkan atasan apabila penolakan berlanjut." },
      { id: "b", text: "Mengirimkan salinan regulasi tata upacara instansi kepadanya supaya ia menelaah kembali seluruh kewajiban dasar sebagai pegawai negeri." },
      { id: "c", text: "Mengusulkan kepada ketua panitia agar namanya diganti dari daftar petugas upacara demi menjaga kelancaran pelaksanaan di lapangan." },
      { id: "d", text: "Mencatat penolakannya secara objektif, menyiapkan kronologi singkat, lalu berkoordinasi dengan bagian kepegawaian agar pembinaan berjalan resmi." },
      { id: "e", text: "Memahami keengganannya sebagai ranah keyakinan pribadi sepanjang seluruh target operasional harian di unit kerjanya dapat diselesaikan." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 2, d: 4, e: 1 },
    discussion:
      "Poin 5 (A): Memadukan pendekatan persuasif mengenai makna simbol negara sesuai UU 24/2009 dengan eskalasi pembinaan kepada atasan apabila penolakan tetap berlangsung. Poin 4 (D): Tertib prosedural dan objektif sesuai tata kelola kepegawaian, namun melewati peluang klarifikasi personal awal sesama rekan tim. Poin 3 (B): Normatif dengan meneruskan aturan tertulis, tetapi kurang dialog situasional untuk meluruskan kesalahpahaman ideologisnya. Poin 2 (C): Menyingkirkan rekan dari kegiatan kebangsaan justru memperkuat sikap eksklusif tanpa memberi pembinaan kesetiaan ASN. Poin 1 (E): Bersikap permisif terhadap penolakan simbol negara yang merupakan kewajiban dasar kesetiaan ASN pada Pancasila dan NKRI.",
  },
  {
    id: "cpns26_tkp_rad_03",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Diskriminasi Layanan Publik",
    question:
      "Saat bertugas di loket pelayanan terpadu, Anda melihat rekan petugas sengaja memperlambat berkas seorang pemohon yang berasal dari etnis minoritas sambil melontarkan komentar merendahkan secara pelan. Tindakan paling tepat yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Menyela proses meja sebelah secara terbuka, mengingatkan prinsip pelayanan resmi dan objektif, serta meminta koreksi langsung di hadapan antrean warga." },
      { id: "b", text: "Mencatat kronologi perlakuan tidak setara tersebut secara runtut lalu menyerahkannya kepada koordinator loket saat evaluasi akhir hari." },
      { id: "c", text: "Memfokuskan pelayanan pada antrean meja sendiri karena masyarakat tetap memiliki saluran kotak pengaduan untuk melaporkan kendala loket." },
      { id: "d", text: "Mengingatkan standar waktu pelayanan loket secara umum saat jam istirahat tanpa menyinggung langsung insiden berkas pemohon tertentu." },
      { id: "e", text: "Menuntaskan berkas pemohon agar setara sesuai standar layanan sebelum menegur rekan secara pribadi untuk melapor ke koordinator." },
    ],
    correct: "e",
    scores: { a: 2, b: 4, c: 1, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Langsung memulihkan hak warga atas pelayanan non-diskriminatif di tempat, menjaga martabat loket, lalu menindaklanjuti dengan teguran personal dan pelaporan. Poin 4 (B): Pelaporan berjenjang sudah akuntabel, tetapi membiarkan pemohon mengalami diskriminasi dan keterlambatan saat kejadian berlangsung. Poin 3 (D): Formal dan menjaga perasaan rekan, namun terlalu pasif karena tidak mengoreksi perlakuan diskriminatif secara konkret. Poin 2 (A): Intervensi terbuka di depan antrean warga berisiko memicu ketegangan langsung dan menurunkan wibawa ruang pelayanan publik. Poin 1 (C): Menghindar dari kewajiban menghentikan diskriminasi aktif dengan menyerahkan koreksi kepada mekanisme pengaduan pasif.",
  },
  {
    id: "cpns26_tkp_rad_04",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Kajian Tertutup Bernada Intoleran",
    question:
      "Anda diundang menghadiri diskusi rutin di luar kantor oleh rekan satu unit. Di tengah pertemuan, pembicara mulai menjelekkan dasar negara Pancasila dan menyarankan peserta memandang pemerintah sebagai pihak yang harus dilawan. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Tetap duduk di barisan belakang mencatat poin paparan yang menyimpang sebagai bahan pertimbangan pribadi sepulang dari pertemuan." },
      { id: "b", text: "Meninggalkan forum secara tertib untuk meluruskan kesetiaan Pancasila kepada rekan, lalu melapor resmi ke pimpinan guna deteksi dini." },
      { id: "c", text: "Berpamitan keluar lebih awal secara wajar lalu menasihati rekan pengundang mengenai kewajiban menjaga kesetiaan terhadap dasar negara." },
      { id: "d", text: "Mengikuti rangkaian diskusi sampai penutupan demi menghormati tuan rumah karena penilaian materi menjadi tanggung jawab tiap hadirin." },
      { id: "e", text: "Menyela pemaparan pembicara dengan bantahan keras di hadapan seluruh peserta demi menegaskan penolakan atas narasi anti-pemerintah." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 4, d: 1, e: 2 },
    discussion:
      "Poin 5 (B): Tegas menolak forum anti-Pancasila tanpa kericuhan, meluruskan komitmen kebangsaan rekan, dan mengaktifkan pelaporan dini kepada pimpinan sesuai SKB ASN. Poin 4 (C): Sikap pribadi dan nasihat kepada rekan sudah tepat, namun belum mengaktifkan deteksi dini kelembagaan guna melindungi pegawai lain. Poin 3 (A): Bersikap pasif tetap bertahan di forum bermuatan anti-Pancasila tanpa menyatakan penolakan maupun melakukan eskalasi. Poin 2 (E): Debat konfrontatif di forum tertutup berisiko memicu ketegangan fisik serta mengancam keselamatan pribadi tanpa hasil pembinaan. Poin 1 (D): Menghindar dari ketegasan terhadap propaganda perlawanan pada negara dengan dalih menjaga kesopanan pertemuan.",
  },
  {
    id: "cpns26_tkp_rad_05",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Konten Ekstremisme di Media Sosial",
    question:
      "Anda melihat seorang pegawai di instansi Anda secara terbuka mengunggah konten yang membenarkan aksi kekerasan bermotif ideologi di akun media sosial yang mencantumkan identitas instansi. Langkah paling tepat yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Menulis tanggapan penolakan tegas di kolom komentar terbuka supaya publik mengetahui perbedaan sikap pegawai lain di instansi tersebut." },
      { id: "b", text: "Menyerahkan pemantauan akun media sosial pegawai kepada unit kehumasan pusat yang memiliki kewenangan pengawasan publikasi lembaga." },
      { id: "c", text: "Membagikan tautan surat edaran etika digital resmi, mengingatkan prinsip profesional dan harmonis, serta mengajak seluruh staf mematuhi SOP bermedia sosial." },
      { id: "d", text: "Mengarsipkan bukti tangkapan layar unggahan tersebut untuk menegur pengirim agar segera menghapusnya sebelum meneruskan laporan ke pengawasan internal." },
      { id: "e", text: "Menghubungi pegawai tersebut secara pribadi untuk menjelaskan ancaman hukum serta memintanya segera menarik unggahan kekerasan dari profilnya." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Mendokumentasikan bukti, mendorong penghentian cepat pembenaran kekerasan ideologis, dan menempuh jalur pengawasan resmi sesuai SKB Penanganan Radikalisme ASN. Poin 4 (E): Peringatan personal berniat baik, namun pembenaran aksi kekerasan bermotif ideologi tetap memerlukan penanganan pengawasan kelembagaan. Poin 3 (C): Normatif dan rapi dalam menyampaikan regulasi, tetapi tidak menyentuh pelanggaran serius yang mencatut identitas instansi. Poin 2 (A): Berdebat terbuka di kolom komentar justru memperbesar jangkauan algoritma konten propaganda kekerasan di ruang publik. Poin 1 (B): Melepas kewajiban kewaspadaan dini ASN terhadap pembenaran kekerasan ideologis dengan melimpahkannya pada unit lain.",
  },
  {
    id: "cpns26_tkp_rad_06",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Kepemimpinan Berbeda Latar Belakang",
    question:
      "Instansi Anda baru saja melantik kepala bidang baru yang memiliki latar belakang agama dan suku berbeda dari mayoritas pegawai. Beberapa staf mengajak Anda membuat petisi menolak penempatan beliau dengan alasan 'tidak sejalan secara identitas'. Sikap Anda adalah:",
    options: [
      { id: "a", text: "Menolak usulan petisi dengan menegaskan bahwa penempatan pejabat ASN berlandaskan sistem merit demi menjaga kekompakan kerja seluruh bidang." },
      { id: "b", text: "Menolak menandatangani petisi secara sopan dan profesional, tetap menjaga komunikasi harmonis, serta menjalankan arahan kepala bidang baru sesuai SOP." },
      { id: "c", text: "Mempersilakan rekan menyampaikan aspirasi keberatan langsung kepada bagian kepegawaian sementara Anda memilih menjaga jarak dari pembahasan." },
      { id: "d", text: "Menyarankan para staf membaca kembali surat keputusan pelantikan dari pimpinan agar memahami dasar legalitas penempatan pejabat tersebut." },
      { id: "e", text: "Menegur para pengusul petisi dengan suara tinggi di ruang kerja bersama agar rencana penolakan tersebut langsung dihentikan saat itu juga." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 1, d: 3, e: 2 },
    discussion:
      "Poin 5 (A): Tegas menolak diskriminasi berbasis identitas, meluruskan pemahaman rekan soal sistem merit UU ASN, dan mendorong kolaborasi tim tanpa sekat. Poin 4 (B): Komitmen kinerja pribadi sudah kuat, tetapi belum meluruskan sentimen sektarian yang sedang digalang di antara rekan satu bidang. Poin 3 (D): Terlalu formal dan pasif karena sekadar merujuk dokumen keputusan tanpa menolak substansi ajakan diskriminatif. Poin 2 (E): Teguran bernada keras di ruang terbuka memicu sikap defensif dan memperuncing polarisasi antarpegawai di unit. Poin 1 (C): Menghindar dari prinsip non-diskriminasi ASN dan membiarkan aspirasi sektarian bergulir tanpa penolakan tegas.",
  },
  {
    id: "cpns26_tkp_rad_07",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Literasi Digital Warga Desa",
    question:
      "Saat Anda ditugaskan mendampingi sosialisasi program pemerintah di sebuah kecamatan, beredar rumor hoaks bahwa program vaksinasi dan bantuan digital tersebut adalah agenda tersembunyi untuk merusak akidah warga sehingga warga mulai terprovokasi. Tindakan paling efektif Anda adalah:",
    options: [
      { id: "a", text: "Menunda jadwal kegiatan sosialisasi, berkoordinasi singkat dengan aparat desa, serta menyerahkan penyelesaian rumor secara mandiri kepada pengurus setempat." },
      { id: "b", text: "Menyampaikan paparan sesuai bahan presentasi instansi lalu mengarahkan warga mengecek informasi lanjutan melalui laman kementerian terkait." },
      { id: "c", text: "Membatasi undangan sosialisasi khusus bagi perangkat desa supaya jalannya forum tidak terganggu pertanyaan mengenai rumor yang beredar." },
      { id: "d", text: "Merangkul tokoh agama setempat untuk memaparkan fakta program secara terbuka dalam pertemuan warga agar kecurigaan terhadap pemerintah mereda." },
      { id: "e", text: "Menyusun laporan kondisi kerawanan lapangan secara rinci lalu meminta aparat wilayah memperkuat pengamanan sebelum kegiatan sosialisasi dimulai." },
    ],
    correct: "d",
    scores: { a: 1, b: 3, c: 2, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Kolaborasi bersama tokoh lokal yang dipercaya warga disertai keterbukaan data resmi merupakan kontra-narasi paling efektif memulihkan kepercayaan publik. Poin 4 (E): Langkah koordinasi keamanan sudah tertib, namun komunikasi publik yang dialogis tetap menjadi peran utama pelaksana program. Poin 3 (B): Komunikasi formal satu arah belum menjawab langsung kegelisahan warga yang terpapar rumor bernuansa agama. Poin 2 (C): Menutup akses partisipasi masyarakat justru mempertebal kecurigaan warga terhadap agenda program negara. Poin 1 (A): Menyerahkan penanganan disinformasi program pemerintah seluruhnya kepada pihak desa tanpa pendampingan klarifikasi aktif.",
  },
  {
    id: "cpns26_tkp_rad_08",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Ruang Ibadah & Toleransi Kantor",
    question:
      "Di kantor Anda, beberapa pegawai dari berbagai agama memerlukan ruang untuk beribadah dan merayakan hari besar keagamaan secara tertib. Seorang rekan mengusulkan agar fasilitas aula kantor hanya boleh dipakai oleh satu kelompok agama tertentu saja. Pendapat terbaik yang Anda sampaikan dalam rapat adalah:",
    options: [
      { id: "a", text: "Mengikuti keputusan berdasarkan pemungutan suara terbanyak peserta rapat supaya pembahasan tata kelola fasilitas gedung cepat disepakati." },
      { id: "b", text: "Mengajukan aturan pemakaian aula secara bergiliran bagi seluruh pemeluk agama di kantor sesuai kalender kedinasan agar hak beribadah terpenuhi adil." },
      { id: "c", text: "Menyampaikan teguran keras di tengah forum bahwa gagasan pembatasan tersebut melanggar semangat keberagaman pegawai di instansi pemerintah." },
      { id: "d", text: "Menyarankan aula difokuskan bagi rapat kedinasan sedangkan kegiatan hari besar keagamaan disediakan ruangan alternatif yang netral bagi semua pihak." },
      { id: "e", text: "Mengusulkan penyusunan evaluasi pedoman gedung resmi, menampung aspirasi secara santun dan harmonis, serta menunda keputusan pada rapat bulan depan." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 2, d: 4, e: 3 },
    discussion:
      "Poin 5 (B): Menghadirkan tata kelola fasilitas negara yang adil dan menjamin kebebasan beribadah seluruh pegawai lintas iman sesuai Pasal 29 UUD NRI 1945. Poin 4 (D): Berupaya menjaga netralitas aula kantor, namun membatasi pemanfaatan fasilitas utama untuk harmoni lintas iman kurang optimal. Poin 3 (E): Terdengar tertib dan sopan secara prosedural, tetapi menunda penyelesaian usulan eksklusif yang mestinya segera diluruskan di rapat. Poin 2 (C): Melabeli rekan secara konfrontatif di forum terbuka berisiko memicu defensivitas tanpa menawarkan skema tata kelola solusi. Poin 1 (A): Menyerahkan hak konstitusional kesetaraan pegawai minoritas pada mekanisme suara mayoritas tanpa prinsip kebinekaan.",
  },
  {
    id: "cpns26_tkp_rad_09",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Seleksi & Penilaian Objektif",
    question:
      "Anda menjadi anggota tim penilai magang mahasiswa di instansi. Salah satu peserta berprestasi tinggi berasal dari daerah konflik yang sering distigma negatif oleh sebagian rekan Anda, sehingga ada usulan tidak tertulis untuk tidak meloloskannya demi 'keamanan'. Sikap Anda adalah:",
    options: [
      { id: "a", text: "Menyerahkan pertimbangan aspek domisili peserta kepada ketua panitia seleksi supaya dinamika rapat tim tidak berlarut menjadi perdebatan." },
      { id: "b", text: "Tetap memberikan nilai prestasi sesuai indikator tertulis pada lembar pribadi sambil berharap hasil rata-rata panel masih meloloskan peserta tersebut." },
      { id: "c", text: "Mengusulkan penundaan pengumuman hasil resmi, melakukan evaluasi dan verifikasi latar belakang domisili secara ketat, serta menyusun laporan keamanan khusus." },
      { id: "d", text: "Mencatat keberatan sebagian penilai dalam berita acara rapat tanpa mengajukan sanggahan langsung terhadap prasangka wilayah asal pelamar." },
      { id: "e", text: "Menegaskan di rapat pleno bahwa kelulusan peserta wajib berdasar capaian kompetensi tanpa prasangka wilayah dengan verifikasi setara bagi semua pelamar." },
    ],
    correct: "e",
    scores: { a: 1, b: 4, c: 2, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Tegas menolak stereotip kedaerahan di dalam pleno, menegakkan sistem merit, dan menjaga prosedur verifikasi tetap adil bagi seluruh kandidat. Poin 4 (B): Menjaga kejujuran penilaian personal, tetapi membiarkan bias diskriminatif anggota panel lain mengancam objektivitas keputusan kolektif. Poin 3 (D): Pasif administratif karena hanya merekam bias tanpa meluruskan prinsip kesetaraan warga negara di forum pleno. Poin 2 (C): Pemeriksaan tambahan berbasis domisili secara sepihak tetap mencerminkan kecurigaan diskriminatif terhadap warga daerah tertentu. Poin 1 (A): Menghindar dari tanggung jawab penilai yang adil dan membiarkan stigma asal daerah menentukan nasib kandidat berprestasi.",
  },
  {
    id: "cpns26_tkp_rad_10",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Perubahan Perilaku Eksklusif Rekan Kerja",
    question:
      "Seorang rekan kerja yang dulunya ramah mendadak menjadi sangat tertutup, menolak bersalaman atau rapat dengan rekan berbeda keyakinan, dan kerap membagikan tautan ceramah yang mengkafirkan pihak luar. Langkah awal paling bijak yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Menyusun catatan kronologis perubahan sikap secara objektif, mendokumentasikan bukti tautan, lalu berkoordinasi resmi dengan atasan guna pembinaan." },
      { id: "b", text: "Tetap memperlakukannya sesuai batas hubungan formal jam kerja sembari memantau apakah sikap tertutupnya memengaruhi capaian target tim." },
      { id: "c", text: "Mendekati rekan tersebut secara hangat untuk mengajaknya tetap membaur dalam tim sebelum melaporkan temuan materi intolerannya secara rahasia ke atasan." },
      { id: "d", text: "Mengusulkan pemindahan meja rekan tersebut ke ruangan terpisah supaya pegawai lain tetap merasa nyaman menjalankan pekerjaan harian." },
      { id: "e", text: "Memandang perubahan pergaulan sosial tersebut sebagai urusan privat yang pembinaannya menjadi kewenangan keluarga di luar lingkungan kantor." },
    ],
    correct: "c",
    scores: { a: 4, b: 3, c: 5, d: 2, e: 1 },
    discussion:
      "Poin 5 (C): Deteksi dini radikalisasi memadukan pendekatan personal yang hangat agar rekan tidak makin terisolasi dengan pelaporan rahasia objektif ke atasan. Poin 4 (A): Pelaporan objektif dan prosedural kepada atasan sudah tepat, namun belum disertai jangkauan komunikasi personal untuk mencegah isolasi. Poin 3 (B): Sikap pasif menunggu penurunan kinerja membiarkan paparan ajaran pengkafiran semakin menguat di lingkungan kantor. Poin 2 (D): Mengisolasi pegawai ke ruang terpisah justru mempercepat eksklusivisme dan memutus interaksi sosial sehat di kantor. Poin 1 (E): Menghindar dari peran kewaspadaan dini ASN terhadap indikasi intoleransi aktif di lingkungan kerja.",
  },
  {
    id: "cpns26_tkp_rad_11",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Materi Sosialisasi Kebangsaan",
    question:
      "Anda diminta menyiapkan materi orientasi CPNS baru bertema penguatan wawasan kebangsaan dan pencegahan ekstremisme. Pendekatan penyampaian yang paling efektif untuk audiens generasi muda ASN adalah:",
    options: [
      { id: "a", text: "Menyajikan sesi pengarahan satu arah berisi daftar larangan ketat agar peserta baru segera memahami batas risiko pelanggaran kedinasan." },
      { id: "b", text: "Menyiapkan kompilasi regulasi resmi, menyusun rangkuman sistematis dan berkelanjutan, serta mendorong peserta mempelajarinya secara mandiri sesuai jadwal." },
      { id: "c", text: "Memakai ulang salinan presentasi standar tahun lalu sementara pendalaman materi kebangsaan diserahkan kepada tiap unit penempatan peserta." },
      { id: "d", text: "Menyusun paparan terstruktur mengenai aturan disiplin kepegawaian, etika bermedia sosial, serta ancaman sanksi bagi pelanggaran komitmen ideologi." },
      { id: "e", text: "Merancang pelatihan berbasis studi kasus dilema pelayanan masyarakat dilengkapi latihan cek fakta digital agar wawasan kebangsaan peserta terasah nyata." },
    ],
    correct: "e",
    scores: { a: 2, b: 3, c: 1, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Pendekatan studi kasus nyata dan literasi cek fakta paling efektif membentuk daya tangkal ideologis generasi muda ASN secara aplikatif. Poin 4 (D): Materi regulasi dan disiplin sudah kuat, tetapi kurang ruang simulasi kasus nyata dan praktik moderasi yang interaktif. Poin 3 (B): Tertib secara administratif dan rapi bahannya, namun pasif karena minim fasilitasi diskusi kritis di kelas orientasi. Poin 2 (A): Pendekatan represif satu arah cenderung memicu kejenuhan dan resistensi ketimbang kesadaran kebangsaan yang mendalam. Poin 1 (C): Melepas tanggung jawab perancangan orientasi yang kontekstual bagi kebutuhan literasi CPNS generasi muda.",
  },
  {
    id: "cpns26_tkp_rad_12",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penggalangan Dana Tidak Jelas",
    question:
      "Di ruang kerja, seorang kenalan eksternal menitipkan kotak sumbangan berlabel 'bantuan kemanusiaan' tanpa izin resmi instansi, tanpa legalitas lembaga yang jelas, dan beberapa rekan mendengar lembaga tersebut diduga terafiliasi kelompok terlarang. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Segera melaporkan keberadaan kotak sumbangan tanpa izin tersebut kepada bagian tata usaha agar petugas keamanan menertibkannya sesuai aturan." },
      { id: "b", text: "Langsung memindahkan kotak tersebut ke pos luar gedung dan melarang penitipnya memasuki area kantor tanpa memberi tahu bagian keamanan." },
      { id: "c", text: "Mengonfirmasi izin kotak sumbangan ke bagian keamanan untuk penertiban, lalu mengedukasi rekan berdonasi lewat lembaga resmi berizin." },
      { id: "d", text: "Memandang pilihan berdonasi sebagai urusan pribadi tiap pegawai karena amal sukarela dinilai berada di luar lingkup pekerjaan dinas." },
      { id: "e", text: "Menyalurkan sedekah pribadi melalui lembaga resmi negara sembari berpesan singkat agar rekan ruangan lebih teliti membaca asal kotak sumbangan." },
    ],
    correct: "c",
    scores: { a: 4, b: 2, c: 5, d: 1, e: 3 },
    discussion:
      "Poin 5 (C): Mencegah risiko pendanaan jaringan terlarang di fasilitas negara lewat verifikasi keamanan, penertiban prosedural, dan edukasi filantropi legal. Poin 4 (A): Pelaporan prosedural ke tata usaha sudah tepat, tetapi rekan satu ruangan yang belum tahu legalitas kotak tetap berisiko menyumbang. Poin 3 (E): Sikap pribadi sudah hati-hati, namun membiarkan kotak tanpa izin tetap berada di ruang kerja instansi. Poin 2 (B): Tindakan sepihak tanpa pencatatan dan keterlibatan keamanan berisiko menghilangkan jejak penelusuran pihak penitip. Poin 1 (D): Menghindar dari kewaspadaan pencegahan potensi penggalangan dana ilegal di lingkungan gedung pemerintahan.",
  },
  {
    id: "cpns26_tkp_rad_13",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Ujaran Kebencian di Komentar Akun Resmi",
    question:
      "Sebagai admin media sosial resmi dinas, Anda mendapati puluhan komentar provokatif bernuansa SARA dan ajakan kebencian pada unggahan pengumuman rekrutmen publik. Tindakan tata kelola paling tepat adalah:",
    options: [
      { id: "a", text: "Menyaring komentar bernuansa kebencian sesuai pedoman moderasi kanal dinas sebelum menyimpan bukti ancaman untuk menyematkan klarifikasi publik menyejukkan." },
      { id: "b", text: "Menyematkan imbauan tata krama berkomentar di bagian teratas unggahan sambil membiarkan seluruh komentar publik tetap tampil terbuka." },
      { id: "c", text: "Mengandalkan fitur penyaringan kata otomatis bawaan aplikasi media sosial agar pembersihan komentar berlangsung tanpa campur tangan admin." },
      { id: "d", text: "Menonaktifkan sementara kolom komentar pada unggahan rekrutmen, menyimpan catatan insiden secara sistematis, lalu berkoordinasi resmi dengan pimpinan humas." },
      { id: "e", text: "Menghapus seluruh komentar kritis pada unggahan tersebut disertai peringatan keras bahwa pengirim komentar akan dilaporkan ke aparat hukum." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 1, d: 4, e: 2 },
    discussion:
      "Poin 5 (A): Menjalankan moderasi ruang digital instansi secara akuntabel, mengamankan bukti bila terdapat ancaman, dan menjaga informasi rekrutmen tetap jernih. Poin 4 (D): Meredam eskalasi dan melapor ke pimpinan secara tertib, namun penutupan total kolom komentar membatasi pertanyaan sah para pelamar. Poin 3 (B): Normatif mengimbau etika, tetapi membiarkan ujaran kebencian SARA tetap terpampang di kanal resmi pemerintah. Poin 2 (E): Menghapus kritik publik secara pukul rata dan bernada mengancam merusak wibawa komunikasi pemerintah yang demokratis. Poin 1 (C): Bersikap pasif mengandalkan sistem pihak ketiga tanpa kendali tata kelola ruang digital instansi.",
  },
  {
    id: "cpns26_tkp_rad_14",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Konflik Pembangunan Fasilitas Umum",
    question:
      "Di wilayah tugas Anda, muncul ketegangan antarwarga terkait penolakan pembangunan fasilitas layanan masyarakat di dekat permukiman tertentu yang dipicu isu sektarian. Sebagai pejabat pelaksana di kecamatan, peran paling konstruktif yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Mengedarkan brosur tata ruang resmi secara transparan, menyusun informasi objektif, serta menempatkannya di kantor desa agar warga memahami aturan." },
      { id: "b", text: "Membekukan seluruh tahapan persiapan pembangunan fasilitas umum tersebut untuk meredam keluhan warga tanpa menetapkan jadwal pertemuan lanjutan." },
      { id: "c", text: "Mengirimkan surat penjelasan tertulis mengenai dasar hukum serta manfaat proyek kepada perwakilan warga menjelang hari dimulainya pekerjaan." },
      { id: "d", text: "Memfasilitasi musyawarah warga bersama FKUB berlandaskan aturan tata ruang guna menegaskan asas manfaat bersama fasilitas publik itu." },
      { id: "e", text: "Menunggu pengurus RT menyelesaikan perbedaan pandangan antarwarga secara internal sebelum pihak kecamatan mengambil peran dalam persoalan itu." },
    ],
    correct: "d",
    scores: { a: 3, b: 2, c: 4, d: 5, e: 1 },
    discussion:
      "Poin 5 (D): Mengedepankan mediasi lintas unsur melalui FKUB berbasis aturan tata ruang dan asas keadilan sehingga kecurigaan sektarian mereda permanen. Poin 4 (C): Mengedepankan transparansi legalitas proyek, tetapi komunikasi satu arah via surat belum membuka ruang dialog sosial antarwarga. Poin 3 (A): Administratif dan rapi secara informasi, namun pasif karena tidak menjembatani kesalahpahaman langsung di lapangan. Poin 2 (B): Pembekuan sepihak tanpa forum mediasi menghambat pelayanan publik sekaligus membiarkan isu sektarian tetap menggantung. Poin 1 (E): Menghindar dari mandat aparatur kecamatan sebagai perekat sosial saat gesekan sektarian sudah muncul.",
  },
  {
    id: "cpns26_tkp_rad_15",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Candaan Stereotip Etnis di Rapat",
    question:
      "Saat rapat koordinasi lintas unit, seorang peserta melontarkan candaan yang menstereotipkan sifat buruk suatu suku tertentu sehingga membuat seorang staf dari suku tersebut tampak tidak nyaman. Reaksi terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menyela pembicara secara tegas, menyampaikan evaluasi etika dan profesionalitas komunikasi, serta memintanya meminta maaf langsung di depan forum." },
      { id: "b", text: "Mengingatkan tenang bahwa forum kerja menghargai seluruh budaya sebelum membawa kembali pembahasan rapat menuju pokok agenda utama." },
      { id: "c", text: "Segera mengalihkan pembicaraan kembali ke berkas agenda utama rapat supaya suasana ruangan cepat mencair dan pembahasan tetap terarah." },
      { id: "d", text: "Memusatkan perhatian pada berkas materi rapat sambil mempercayakan penertiban ucapan seluruh peserta rapat kepada pimpinan sidang." },
      { id: "e", text: "Menjaga sikap tenang sepanjang jalannya sidang lalu menghampiri staf terdampak seusai rapat untuk menyampaikan dukungan moral pribadi." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 1, e: 3 },
    discussion:
      "Poin 5 (B): Menegakkan etika kerja inklusif secara elegan dan langsung, melindungi martabat staf terdampak, serta menjaga efektivitas rapat. Poin 4 (C): Berhasil mencairkan ketegangan rapat, namun belum menegaskan batas etika bahwa stereotip suku tidak pantas muncul di forum dinas. Poin 3 (E): Empatik setelah acara berakhir, tetapi membiarkan candaan stereotip etnis berlalu tanpa koreksi di ruang rapat. Poin 2 (A): Teguran konfrontatif di hadapan seluruh peserta lintas unit berpotensi memperkeruh suasana dan memicu defensivitas berkepanjangan. Poin 1 (D): Menghindar dari kepekaan menjaga lingkungan kerja bebas stereotip dengan menyerahkan sepenuhnya pada pimpinan rapat.",
  },
  {
    id: "cpns26_tkp_rad_16",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Verifikasi Berita Peristiwa Keamanan",
    question:
      "Tersebar video pendek di grup pesan yang mengklaim telah terjadi penyerangan rumah ibadah di kabupaten sebelah disertai ajakan 'siaga dan balas'. Sebelum kabar itu memicu kepanikan di lingkungan kantor Anda, tindakan paling tepat adalah:",
    options: [
      { id: "a", text: "Menyimpan tautan video tersebut sebagai catatan pribadi tanpa memberi tanggapan di grup supaya arus percakapan tidak makin ramai." },
      { id: "b", text: "Mengingatkan rekan secara santun, meminta seluruh anggota menahan penyebaran, serta menunggu rilis klarifikasi resmi dari humas daerah." },
      { id: "c", text: "Tetap memusatkan perhatian pada target kerja harian sambil mempercayakan pengecekan kebenaran video tersebut kepada tim keamanan daerah." },
      { id: "d", text: "Meminta rekan menahan penyebaran video tersebut sambil menelusuri kebenarannya ke kanal kepolisian guna membagikan klarifikasi faktual di grup." },
      { id: "e", text: "Meminta pengirim segera menghapus pesan tersebut disertai usulan melarang seluruh pembahasan berita luar daerah pada grup kerja bidang." },
    ],
    correct: "d",
    scores: { a: 3, b: 4, c: 1, d: 5, e: 2 },
    discussion:
      "Poin 5 (D): Menerapkan prinsip saring sebelum sharing secara aktif, memverifikasi ke otoritas berwenang, dan menghadirkan klarifikasi untuk memutus provokasi. Poin 4 (B): Imbauan kehati-hatian sudah tepat, namun belum proaktif melakukan verifikasi cepat agar ketidakpastian di grup segera tuntas. Poin 3 (A): Bersikap diam dan pasif sehingga anggota grup lain tetap rentan terprovokasi oleh ajakan pembalasan. Poin 2 (E): Reaktif membatasi komunikasi secara sepihak tanpa meluruskan hoaks yang telanjur dibaca dan dipercaya sebagian rekan. Poin 1 (C): Menyerahkan sepenuhnya pada pihak luar tanpa upaya memutus potensi kepanikan SARA di lingkungan kantor.",
  },
  {
    id: "cpns26_tkp_rad_17",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Inklusivitas Tim Lintas Agama & Budaya",
    question:
      "Anda ditunjuk menjadi ketua panitia kegiatan rapat kerja nasional yang diikuti pegawai dari seluruh provinsi di Indonesia. Untuk memastikan acara berjalan inklusif dan mempererat persatuan, prioritas perencanaan Anda adalah:",
    options: [
      { id: "a", text: "Menetapkan susunan sesi pleno padat seragam dari pagi hingga petang agar seluruh target materi nasional selesai tepat waktu tanpa jeda tambahan." },
      { id: "b", text: "Menyusun jadwal ramah ibadah dan konsumsi setara lintas iman, serta membaurkan peserta berbagai provinsi dalam kelompok diskusi." },
      { id: "c", text: "Menyerahkan pengaturan pilihan menu konsumsi beserta kesiapan ruang ibadah seluruh peserta sepenuhnya kepada pengelola hotel tempat acara." },
      { id: "d", text: "Mengelompokkan peserta diskusi berdasarkan kedekatan wilayah regional supaya pembahasan persoalan teknis daerah berlangsung lebih lancar." },
      { id: "e", text: "Menyediakan layanan konsumsi serta ruang ibadah standar hotel dilengkapi formulir pendataan kebutuhan khusus bagi seluruh peserta daerah." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 1, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Mengintegrasikan penghormatan keberagaman secara nyata dalam fasilitas, jadwal, dan komposisi interaksi lintas daerah untuk mempererat persatuan bangsa. Poin 4 (E): Sudah akomodatif secara administratif, tetapi belum merancang interaksi aktif lintas provinsi guna menumbuhkan kohesi kebangsaan. Poin 3 (D): Praktis bagi koordinasi regional, namun melewatkan momentum pembauran peserta dari beragam latar budaya Nusantara. Poin 2 (A): Penjadwalan kaku tanpa ruang penyesuaian waktu ibadah kurang menghormati hak keagamaan peserta lintas iman. Poin 1 (C): Melepas tanggung jawab inklusivitas acara nasional kepada penyedia jasa eksternal tanpa pengawasan panitia.",
  },
  {
    id: "cpns26_tkp_rad_18",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Ajakan Memboikot Kebijakan Negara",
    question:
      "Sebuah akun anonim di forum daring ASN mengajak pegawai di seluruh kementerian melakukan sabotase layanan publik selama satu hari sebagai protes ideologis terhadap sistem konstitusi negara. Respons paling tepat bagi seorang ASN adalah:",
    options: [
      { id: "a", text: "Menjaga kedisiplinan kerja pribadi dengan tetap hadir melayani warga secara penuh sepanjang hari sesuai target kinerja yang telah ditetapkan." },
      { id: "b", text: "Mengandalkan pengelola forum daring menertibkan unggahan tersebut karena identitas asli pemilik akun anonim itu belum teridentifikasi." },
      { id: "c", text: "Menuliskan sanggahan singkat secara santun, mengingatkan aturan profesional dan resmi, lalu menutup diskusi di kolom komentar forum daring." },
      { id: "d", text: "Mengajak seluruh rekan satu bidang keluar serentak dari berbagai forum daring ASN agar tidak terpapar isu yang mengganggu konsentrasi tugas." },
      { id: "e", text: "Menolak seruan sabotase dengan tetap melayani masyarakat secara penuh sembari melaporkan akun anonim provokatif itu ke saluran pengawasan kepegawaian." },
    ],
    correct: "e",
    scores: { a: 4, b: 1, c: 3, d: 2, e: 5 },
    discussion:
      "Poin 5 (E): Meneguhkan kesetiaan pada konstitusi, menjaga keberlangsungan layanan publik, dan aktif melaporkan ancaman sabotase melalui kanal pengawasan resmi. Poin 4 (A): Integritas kerja pribadi sudah baik, tetapi belum mencegah meluasnya ajakan sabotase melalui pelaporan akun provokator. Poin 3 (C): Memberi tanggapan normatif di kolom komentar, namun belum menempuh pengamanan kelembagaan atas ancaman sabotase layanan negara. Poin 2 (D): Reaksi defensif memutus kanal jejaring kolaborasi ASN secara sepihak tanpa melaporkan sumber ancaman provokatif. Poin 1 (B): Menyerahkan ancaman sabotase layanan publik sepenuhnya pada pihak luar tanpa eskalasi internal instansi.",
  },
  {
    id: "cpns26_tkp_rad_19",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Tugas Penempatan Daerah 3T",
    question:
      "Anda mendapat surat tugas dinas lapangan selama dua minggu di wilayah pedalaman yang mayoritas penduduknya memiliki adat istiadat dan keyakinan berbeda dari Anda. Beberapa kenalan menyarankan Anda mencari alasan sakit karena khawatir tidak cocok dengan budaya setempat. Sikap Anda adalah:",
    options: [
      { id: "a", text: "Mengusulkan bagian kepegawaian menimbang rotasi personel apabila masih tersedia pegawai lain yang lebih akrab dengan adat wilayah tersebut." },
      { id: "b", text: "Mengusulkan kepada pimpinan agar tim pendamping lokal dilibatkan penuh sehingga seluruh komunikasi adat dengan warga cukup diwakilkan." },
      { id: "c", text: "Menyambut surat tugas tersebut secara antusias dengan mempelajari adat setempat lebih dahulu supaya dapat melayani warga pedalaman penuh rasa hormat." },
      { id: "d", text: "Mengajukan permohonan evaluasi ulang lokasi penugasan secara tertulis, berkoordinasi dengan bagian teknis, serta menyoroti risiko kendala adat setempat." },
      { id: "e", text: "Tetap berangkat melaksanakan surat tugas sesuai jadwal dengan membatasi interaksi sosial di luar urusan teknis agar program dinas tuntas cepat." },
    ],
    correct: "c",
    scores: { a: 1, b: 3, c: 5, d: 2, e: 4 },
    discussion:
      "Poin 5 (C): Mengamalkan peran ASN sebagai perekat bangsa melalui kesiapan pengabdian lintas wilayah, pemahaman budaya lokal, dan pelayanan hangat. Poin 4 (E): Patuh menjalankan penugasan negara, namun menjaga jarak sosial mengurangi kedekatan dan kepercayaan warga daerah tujuan. Poin 3 (B): Cenderung pasif dan enggan beradaptasi langsung dengan keberagaman budaya masyarakat yang dilayani. Poin 2 (D): Defensif menghindari penempatan berbasis perbedaan budaya meski dikemas dalam alasan teknis kedinasan. Poin 1 (A): Menghindar dari amanah pengabdian di seluruh wilayah NKRI dengan melemparkan penataan tugas ke kepegawaian.",
  },
  {
    id: "cpns26_tkp_rad_20",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Buku/Buletin Tanpa Izin di Perpustakaan Kantor",
    question:
      "Saat merapikan sudut baca ruang tunggu layanan instansi, Anda menemukan beberapa selebaran anonim berisi ajakan membenci kelompok masyarakat tertentu dan mempertanyakan keabsahan NKRI. Tindakan paling tepat yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Segera mengamankan selebaran anti-NKRI tersebut untuk dilaporkan ke bagian keamanan agar pengawasan kurasi sudut baca ruang tunggu diperketat." },
      { id: "b", text: "Mempercayakan penyortiran kelayakan seluruh bahan bacaan di ruang tunggu kepada petugas kebersihan sesuai jadwal perapian harian gedung." },
      { id: "c", text: "Menutup layanan sudut baca ruang tunggu bagi seluruh pemohon sementara waktu sampai diterbitkan peraturan baru tata kelola bacaan." },
      { id: "d", text: "Segera menarik seluruh selebaran itu dari rak ruang tunggu, menyimpannya rapi sebagai arsip, lalu menata ulang koleksi agar pengunjung tetap nyaman." },
      { id: "e", text: "Memasang papan pemberitahuan di sudut baca bahwa pengunjung dilarang meletakkan bahan cetakan pribadi tanpa persetujuan petugas layanan." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 2, d: 4, e: 3 },
    discussion:
      "Poin 5 (A): Sigap mensterilkan ruang pelayanan dari propaganda anti-NKRI, melapor berjenjang untuk penelusuran sumber, dan memperbaiki kurasi bacaan. Poin 4 (D): Cepat menghentikan paparan terhadap warga, tetapi belum melaporkan temuan penyusupan propaganda agar sumbernya ditelusuri. Poin 3 (E): Normatif memasang larangan umum tanpa mengamankan barang bukti maupun menelusuri pelaku penyebaran selebaran. Poin 2 (C): Menutup fasilitas pelayanan publik secara sepihak merugikan kenyamanan warga tanpa menyasar pelaku penyusupan. Poin 1 (B): Melepas tanggung jawab kewaspadaan terhadap materi anti-NKRI di fasilitas negara kepada petugas non-struktural.",
  },
  {
    id: "cpns26_tkp_rad_21",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Rekan Kerja dalam Tim Lintas Iman",
    question:
      "Anda ditunjuk memimpin tim proyek lintas bidang. Seorang anggota tim meminta secara pribadi agar satu rekan lain dikeluarkan dari tim semata-mata karena berbeda keyakinan dan dikhawatirkan tidak sejalan saat bekerja lembur. Sikap terbaik Anda sebagai ketua tim adalah:",
    options: [
      { id: "a", text: "Meneruskan permohonan perubahan susunan anggota tim tersebut kepada kepala bidang agar pimpinan mempertimbangkan penataan ulang tim proyek." },
      { id: "b", text: "Mempertahankan komposisi tim berbasis kompetensi sembari menyepakati pengaturan jadwal lembur yang menghormati waktu ibadah seluruh anggota." },
      { id: "c", text: "Menolak permintaan penggantian anggota tersebut dengan menegaskan bahwa susunan tim proyek sudah ditetapkan mengikat melalui surat tugas resmi." },
      { id: "d", text: "Memindahkan pembagian tugas kedua anggota tersebut ke sub-kelompok terpisah agar koordinasi lembur berjalan lancar tanpa potensi gesekan." },
      { id: "e", text: "Mengingatkan pedoman kolaborasi secara santun, menekankan sikap profesional dan harmonis di awal rapat, serta menghindari pembahasan keluhan personal itu." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 4, d: 2, e: 3 },
    discussion:
      "Poin 5 (B): Menolak permintaan diskriminatif secara tegas, menegakkan prinsip merit, dan menghadirkan solusi jadwal kerja yang ramah bagi semua keyakinan. Poin 4 (C): Tegas mempertahankan keutuhan tim, tetapi kurang memberi solusi teknis yang menjawab kekhawatiran koordinasi waktu lembur. Poin 3 (E): Normatif dan rapi di forum umum, namun belum meluruskan permintaan eksklusif rekan tersebut secara langsung. Poin 2 (D): Memisahkan tugas secara sepihak justru mengakomodasi sikap intoleran dan memperkuat sekat berbasis keyakinan. Poin 1 (A): Menghindar dari ketegasan peran ketua tim dengan meneruskan permintaan diskriminatif kepada atasan.",
  },
  {
    id: "cpns26_tkp_rad_22",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Narasumber Kegiatan Kantor Terindikasi Intoleran",
    question:
      "Saat memeriksa daftar narasumber seminar pembinaan mental pegawai yang disusun panitia, Anda menemukan salah satu calon pembicara memiliki rekam jejak digital yang kerap menyebarkan narasi anti-Pancasila dan memusuhi kelompok agama lain. Tindakan paling tepat yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Menyarankan ketua panitia segera mengganti calon narasumber tersebut demi menjaga netralitas seminar tanpa melampirkan rincian bukti temuan." },
      { id: "b", text: "Mengusulkan panitia menambahkan klausul larangan membahas topik sensitif pada kerangka acuan tertulis yang dikirimkan kepada calon pembicara." },
      { id: "c", text: "Meminta penundaan seluruh rangkaian seminar pembinaan mental sampai komposisi panitia penyelenggara diganti secara menyeluruh oleh pimpinan." },
      { id: "d", text: "Mempercayakan penilaian kelayakan rekam jejak calon pembicara sepenuhnya kepada bidang pembinaan kepegawaian selaku pihak pengusul awal." },
      { id: "e", text: "Melaporkan bukti rekam jejak narasumber ke pimpinan untuk pengajuan pengganti moderat, sekaligus mengusulkan SOP kurasi pembicara." },
    ],
    correct: "e",
    scores: { a: 4, b: 3, c: 2, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Menjalankan deteksi dini berbasis data objektif, menghadirkan alternatif narasumber berwawasan kebangsaan, dan membangun prosedur kurasi berkelanjutan. Poin 4 (A): Mencegah kehadiran sosok intoleran, namun minim transparansi bukti dan belum memperbaiki tata kelola seleksi narasumber. Poin 3 (B): Pembatasan topik lewat KAK bersifat formal semata tetapi tetap memberi panggung resmi instansi kepada sosok anti-Pancasila. Poin 2 (C): Menunda seluruh agenda secara sepihak tidak proporsional dan memicu gesekan antarpanitia tanpa menyasar inti masalah. Poin 1 (D): Melepas tanggung jawab verifikasi atas temuan indikasi anti-Pancasila tanpa melaporkannya ke panitia atau pimpinan.",
  },
  {
    id: "cpns26_tkp_rad_23",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Stigma Negatif terhadap Warga Eks Narapidana Terorisme",
    question:
      "Di wilayah binaan instansi Anda, seorang warga eks narapidana terorisme yang telah menyelesaikan program deradikalisasi resmi dan berikrar setia kepada NKRI datang mengurus izin usaha mikro, namun beberapa warga sekitar memprotes agar berkasnya ditolak. Sikap Anda sebagai petugas pelayanan publik adalah:",
    options: [
      { id: "a", text: "Menangguhkan sementara penerbitan izin usaha mikro pemohon hingga situasi penolakan di lingkungan tempat tinggalnya dinilai mereda." },
      { id: "b", text: "Menjelaskan prosedur penerbitan izin usaha kepada perwakilan warga yang memprotes lalu mencatat keberatan mereka dalam buku laporan loket." },
      { id: "c", text: "Memproses berkas izin usaha pemohon secara adil sesuai aturan hukum sambil berkoordinasi dengan aparat wilayah mengedukasi warga soal reintegrasi." },
      { id: "d", text: "Menunggu pemohon dan pengurus lingkungan berdialog harmonis, mencapai kesepakatan warga secara objektif, serta menyampaikan hasil resmi sebelum berkas diproses." },
      { id: "e", text: "Tetap memproses berkas permohonan sesuai kelengkapan persyaratan hukum yang berlaku sambil menjaga ketertiban jalur antrean di ruang loket." },
    ],
    correct: "c",
    scores: { a: 2, b: 3, c: 5, d: 1, e: 4 },
    discussion:
      "Poin 5 (C): Menegakkan hak pelayanan publik non-diskriminatif bagi warga eks napiter yang berikrar setia NKRI sekaligus berkolaborasi meredam stigma sosial. Poin 4 (E): Patuh pada standar pelayanan non-diskriminatif, namun kurang proaktif merangkul aparat wilayah untuk meredam penolakan warga sekitar. Poin 3 (B): Normatif menyampaikan aturan dan mencatat keluhan, tetapi tidak mendorong edukasi reintegrasi yang menenangkan masyarakat. Poin 2 (A): Penundaan sepihak mencederai kepastian hukum warga yang telah tuntas menjalani deradikalisasi resmi dan berikrar setia NKRI. Poin 1 (D): Menghindar dari mandat layanan negara dengan menggantungkan hak konstitusional warga pada persetujuan sosial di luar aturan hukum.",
  },
  {
    id: "cpns26_tkp_rad_24",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Ajakan Menghindari Lagu Kebangsaan di Acara Resmi",
    question:
      "Sebelum membuka forum koordinasi lintas instansi daerah, seorang rekan panitia berbisik agar sesi menyanyikan lagu Indonesia Raya dilewati saja karena menurutnya tidak penting dan dianggap bertentangan dengan pandangan sebagian rekannya. Respons terbaik Anda adalah:",
    options: [
      { id: "a", text: "Tetap mempertahankan sesi menyanyikan Indonesia Raya sesuai protokol kenegaraan sebelum mengajak rekan tersebut berdiskusi tenang seusai forum selesai." },
      { id: "b", text: "Memastikan sesi lagu Indonesia Raya tetap berjalan tertib, mengawal protokol resmi secara profesional, serta mengoordinasikan teknis acara hingga selesai." },
      { id: "c", text: "Mengusulkan ketua panitia segera mencabut penugasan rekan tersebut di tempat sebelum tamu lintas instansi memasuki ruangan rapat." },
      { id: "d", text: "Menyerahkan penentuan urutan acara pembukaan kepada pembawa acara agar panitia tidak terlibat perbedaan pendapat sebelum forum dimulai." },
      { id: "e", text: "Menunjukkan salinan pedoman keprotokolan acara kedinasan kepadanya lalu segera kembali menata meja registrasi kehadiran tamu undangan." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 2, d: 1, e: 3 },
    discussion:
      "Poin 5 (A): Menjaga kehormatan lagu kebangsaan sesuai UU 24/2009 secara tertib, lalu melakukan pembinaan dialogis seusai acara atas sikap rekan panitia. Poin 4 (B): Patuh penuh pada protokol negara selama forum berlangsung, tetapi melewatkan deteksi dini pembinaan terhadap penolakan simbol negara oleh rekan. Poin 3 (E): Normatif memperlihatkan aturan tertulis tanpa memastikan dialog pelurusan wawasan kebangsaan sesudah acara. Poin 2 (C): Pencabutan tugas mendadak secara reaktif berpotensi menimbulkan kegaduhan panitia menjelang pembukaan acara resmi. Poin 1 (D): Menghindar dari ketegasan menjaga protokol lagu kebangsaan dengan melemparkan keputusan kepada pembawa acara.",
  },
  {
    id: "cpns26_tkp_rad_25",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Konflik Penggunaan Ruang Publik saat Hari Besar Keagamaan",
    question:
      "Dua kelompok masyarakat di kecamatan tempat Anda bertugas berselisih terkait jadwal penggunaan lapangan kecamatan untuk kegiatan keagamaan dan festival budaya pada akhir pekan yang sama, dan tensi mulai memanas di media sosial lokal. Langkah terbaik Anda sebagai aparatur wilayah adalah:",
    options: [
      { id: "a", text: "Menunda izin penggunaan lapangan secara resmi, melakukan evaluasi keamanan secara objektif, serta menunggu suasana media sosial kembali harmonis." },
      { id: "b", text: "Mempersilakan kedua panitia masyarakat berunding sendiri menetapkan pembagian waktu lapangan sebelum pihak kecamatan mencatat hasilnya." },
      { id: "c", text: "Menerbitkan surat keputusan pembagian jam pemakaian lapangan kecamatan secara tertulis supaya kedua kegiatan warga tetap berjalan di akhir pekan itu." },
      { id: "d", text: "Mempertemukan tokoh kedua kelompok bersama FKUB guna menyepakati pembagian jam pemakaian lapangan yang adil disertai rilis informasi publik menyejukkan." },
      { id: "e", text: "Mengizinkan kegiatan yang surat permohonannya masuk lebih dahulu sambil meminta kelompok warga lainnya mencari lokasi acara terpisah." },
    ],
    correct: "d",
    scores: { a: 3, b: 1, c: 4, d: 5, e: 2 },
    discussion:
      "Poin 5 (D): Mengedepankan musyawarah inklusif bersama FKUB untuk solusi jadwal yang adil serta komunikasi publik yang meredam ketegangan media sosial lokal. Poin 4 (C): Berupaya mengakomodasi kedua agenda, namun keputusan administratif sepihak tanpa musyawarah rawan memicu keberatan baru. Poin 3 (A): Terdengar hati-hati dan tertib secara prosedural, tetapi tidak menyelesaikan gesekan jadwal maupun menyatukan kedua kelompok warga. Poin 2 (E): Pendekatan kaku administratif tanpa mediasi berisiko menumbuhkan rasa diperlakukan tidak adil di tengah tensi sosial. Poin 1 (B): Menghindar dari tanggung jawab mediasi aparatur wilayah ketika ketegangan antarkelompok mulai memanas.",
  },
  {
    id: "cpns26_tkp_rad_26",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penyebaran Hoaks Penculikan Bermuatan SARA di Lingkungan Kerja",
    question:
      "Beredar pesan suara anonim yang mengklaim adanya aksi penyerangan bermotif SARA di dekat kantor instansi sehingga beberapa pegawai panik dan ingin menyebarkannya ke grup warga sekitar. Tindakan paling tepat yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Menyarankan rekan bersikap objektif, memantau berita secara sistematis, serta menunggu klarifikasi resmi media arus utama sebelum menyimpulkan kabar tersebut." },
      { id: "b", text: "Meminta koordinator ruangan menghentikan seluruh kegiatan dinas luar gedung sekaligus melarang pegawai memperbincangkan pesan suara tersebut." },
      { id: "c", text: "Mengingatkan seluruh rekan sekantor agar tidak meneruskan pesan suara tanpa sumber jelas supaya kepanikan tidak meluas ke masyarakat sekitar." },
      { id: "d", text: "Tetap memfokuskan perhatian pada penyelesaian berkas unit sambil menyerahkan pengecekan kabar tersebut kepada petugas keamanan gedung." },
      { id: "e", text: "Meminta rekan menahan penyebaran pesan suara itu sembari memverifikasi fakta ke kepolisian daerah guna membagikan klarifikasi yang menenangkan." },
    ],
    correct: "e",
    scores: { a: 3, b: 2, c: 4, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Memutus rantai kepanikan SARA secara aktif melalui verifikasi cepat ke otoritas berwenang lalu menyampaikan klarifikasi faktual di lingkungan kantor. Poin 4 (C): Imbauan menahan penyebaran hoaks sudah baik, namun belum menutup ketidakpastian informasi melalui konfirmasi ke otoritas berwenang. Poin 3 (A): Normatif menyarankan kehati-hatian pemantauan media, tetapi terlalu pasif ketika kepanikan pegawai mulai menyebar. Poin 2 (B): Pembatasan reaktif sepihak justru memperbesar kecemasan pegawai tanpa meluruskan fakta di lapangan. Poin 1 (D): Menghindar dari tanggung jawab literasi krisis ASN dengan menyerahkan klarifikasi seluruhnya kepada petugas luar unit.",
  },
  {
    id: "cpns26_tkp_rad_27",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pelibatan Pemuda Lokal dalam Moderasi Digital",
    question:
      "Anda mengelola program literasi masyarakat di dinas komunikasi daerah dan mendapati pelajar lokal kerap terpapar konten kebencian identitas melalui algoritma video pendek. Inisiatif terbaik yang dapat Anda usulkan adalah:",
    options: [
      { id: "a", text: "Menggandeng pihak sekolah bersama komunitas pemuda lintas iman untuk menyelenggarakan lokakarya cek fakta kreatif bertema persatuan bangsa." },
      { id: "b", text: "Mengusulkan kebijakan pelarangan total penggunaan gawai di seluruh lingkungan sekolah daerah agar akses video pendek dapat dihentikan." },
      { id: "c", text: "Menyusun paket infografis panduan literasi digital, mencetak poster edukasi resmi, lalu mendistribusikannya secara sistematis ke papan informasi sekolah binaan." },
      { id: "d", text: "Menempatkan pengawasan tontonan media sosial pelajar sebagai tanggung jawab utama orang tua bersama penyedia layanan platform digital." },
      { id: "e", text: "Mengirimkan surat edaran imbauan pengawasan penggunaan internet bagi pelajar kepada seluruh kepala sekolah beserta komite pendidikan daerah." },
    ],
    correct: "a",
    scores: { a: 5, b: 2, c: 4, d: 1, e: 3 },
    discussion:
      "Poin 5 (A): Pendekatan kolaboratif bersama sekolah dan komunitas pemuda lintas iman menghasilkan kontra-narasi kreatif yang relevan dengan ekosistem video pendek pelajar. Poin 4 (C): Menunjukkan inisiatif edukasi nyata, namun media cetak satu arah kurang efektif menandingi pola konsumsi video pendek pelajar. Poin 3 (E): Bersifat formal administratif lewat surat edaran tanpa program pendampingan literasi yang kontekstual bagi siswa. Poin 2 (B): Kebijakan pelarangan kaku kurang realistis sekaligus tidak melatih daya pikir kritis pelajar menghadapi propaganda digital. Poin 1 (D): Melepas mandat edukasi publik dinas komunikasi daerah dengan menyerahkan persoalan seluruhnya pada pihak eksternal.",
  },
  {
    id: "cpns26_tkp_rad_28",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Sikap Saat Menerima Ucapan Merendahkan Keyakinan Sendiri",
    question:
      "Saat Anda sedang membantu seorang warga mengurus bantuan sosial, warga tersebut tiba-tiba melontarkan ucapan sinis yang merendahkan latar belakang keyakinan Anda karena ia sedang kesal antreannya lama. Sikap profesional paling tepat yang Anda tunjukkan adalah:",
    options: [
      { id: "a", text: "Menunjukkan papan standar etika pengunjung loket kepadanya lalu mencatat kejadian ucapan sinis tersebut pada buku harian evaluasi loket." },
      { id: "b", text: "Menuntaskan pemeriksaan berkas bantuan sosial warga tersebut sesuai urutan antrean tanpa memberikan tanggapan atas ucapan sinis yang dilontarkannya." },
      { id: "c", text: "Meminta petugas meja lain mengambil alih pengurusan berkas warga tersebut agar Anda tidak perlu lagi berhadapan langsung dengannya." },
      { id: "d", text: "Tetap tenang menyelesaikan verifikasi berkas bantuan pemohon secara adil sembari menjelaskan lembut bahwa setiap warga menerima pelayanan setara." },
      { id: "e", text: "Menahan proses berkas warga tersebut sementara, mengingatkan tata krama layanan resmi secara tegas, serta meminta klarifikasi dan permintaan maaf tertulis." },
    ],
    correct: "d",
    scores: { a: 3, b: 4, c: 1, d: 5, e: 2 },
    discussion:
      "Poin 5 (D): Menampilkan kematangan emosi, keteguhan pelayanan non-diskriminatif, dan keteladanan moderasi yang meredam sentimen SARA secara bermartabat. Poin 4 (B): Tetap menjaga profesionalitas layanan sesuai antrean, tetapi melewatkan momen edukasi halus mengenai prinsip kesetaraan layanan publik. Poin 3 (A): Cenderung kaku dan formal administratif sehingga belum meredakan ketegangan emosi warga secara hangat. Poin 2 (E): Menunda hak pelayanan masyarakat secara reaktif bertentangan dengan prinsip netralitas dan kewajiban pelayanan ASN. Poin 1 (C): Menghindar dari profesionalitas pelayanan langsung dengan mengalihkan pemohon kepada petugas lain.",
  },
  {
    id: "cpns26_tkp_rad_29",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Kerja Sama dengan Mitra Lintas Budaya",
    question:
      "Instansi Anda menjalin kemitraan pelatihan pemberdayaan ekonomi dengan lembaga sosial yang pengurusnya berasal dari beragam latar belakang agama dan daerah. Seorang rekan mengusulkan agar kerja sama dibatalkan saja karena khawatir terjadi perbedaan nilai. Tanggapan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menegur rekan agar berhenti mengomentari keputusan kemitraan karena penetapan lembaga mitra sepenuhnya menjadi kewenangan pimpinan unit." },
      { id: "b", text: "Menjelaskan bahwa kemitraan dinilai dari legalitas dan manfaat warga, sehingga tim perlu berkolaborasi dalam semangat kebinekaan." },
      { id: "c", text: "Mempercayakan penilaian kelayakan kemitraan tersebut kepada bagian kerja sama tanpa menyampaikan pandangan dalam rapat koordinasi unit." },
      { id: "d", text: "Menyarankan rekan memeriksa berkas profil legalitas lembaga mitra tersebut guna memperoleh gambaran rekam jejak kegiatannya secara mandiri." },
      { id: "e", text: "Tetap mendukung keberlanjutan pelatihan ekonomi tersebut sambil mengusulkan pembagian peran teknis supaya seluruh staf merasa nyaman." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 1, d: 3, e: 4 },
    discussion:
      "Poin 5 (B): Meluruskan prasangka rekan berdasarkan legalitas lembaga dan manfaat ekonomi warga sembari meneguhkan kolaborasi lintas budaya sesuai Bhinneka Tunggal Ika. Poin 4 (E): Menjaga keberlanjutan kemitraan dengan niat baik, tetapi belum membantu rekan keluar dari prasangka berbasis latar belakang identitas. Poin 3 (D): Normatif merujuk dokumen administratif tanpa dialog nilai kebinekaan di dalam tim. Poin 2 (A): Membungkam diskusi secara defensif tanpa meluruskan akar kekhawatiran berbasis identitas yang disampaikan rekan. Poin 1 (C): Menghindar dari peran menjaga kemitraan inklusif dengan menyerahkan seluruh pertimbangan kepada bagian lain.",
  },
  {
    id: "cpns26_tkp_rad_30",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pengawasan Konten Papan Pengumuman & Kanal Internal",
    question:
      "Anda ditunjuk menjadi admin portal intranet pegawai dan menemukan sebuah artikel kiriman unit tertentu yang menyisipkan kalimat merendahkan sistem demokrasi Pancasila serta menganjurkan pegawai tidak percaya kepada konstitusi. Langkah terbaik yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Mengembalikan draf artikel kepada penulis disertai catatan penolakan tertulis bahwa naskah tersebut melampaui ketentuan redaksi portal instansi." },
      { id: "b", text: "Menganggap seluruh isi artikel menjadi tanggung jawab unit pengirim karena peran admin portal hanya memastikan tampilan teknis berjalan lancar." },
      { id: "c", text: "Menahan publikasi naskah bermuatan anti-Pancasila itu untuk dilaporkan beserta buktinya ke pimpinan agar pembinaan penulis berjalan terukur." },
      { id: "d", text: "Menyimpan naskah dalam antrean draf resmi, menyiapkan catatan evaluasi objektif, serta menunggu arahan pimpinan pada rapat redaksi bulanan." },
      { id: "e", text: "Menyunting langsung kalimat bermasalah secara sepihak lalu menayangkan artikel tersebut supaya jadwal publikasi portal tetap tepat waktu." },
    ],
    correct: "c",
    scores: { a: 4, b: 1, c: 5, d: 3, e: 2 },
    discussion:
      "Poin 5 (C): Mencegah penyebaran narasi anti-konstitusi di portal internal negara, mendokumentasikan bukti untuk pembinaan berjenjang, dan memperkuat standar kurasi. Poin 4 (A): Berhasil mencegah penayangan konten menyimpang, namun belum mengaktifkan eskalasi pembinaan kepegawaian atas indikasi paparan ideologis. Poin 3 (D): Tertib prosedural tetapi terlalu pasif menunda pelaporan terhadap isu serius mengenai penolakan konstitusi negara. Poin 2 (E): Mengubah naskah sepihak justru menutupi temuan indikasi paparan ideologi sehingga penulis luput dari pembinaan. Poin 1 (B): Melepas tanggung jawab pengawasan kurasi kanal resmi negara kepada unit pengirim.",
  },
  {
    id: "cpns26_tkp_rad_31",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pembagian Tugas Saat Perayaan Hari Besar Agama Lain",
    question:
      "Menjelang hari besar keagamaan yang dirayakan beberapa rekan di unit layanan Anda, jadwal piket layanan publik masih memerlukan petugas jaga pada hari cuti bersama. Sikap paling tepat yang mencerminkan toleransi dan soliditas ASN adalah:",
    options: [
      { id: "a", text: "Menawarkan diri mengisi jadwal piket agar rekan yang merayakan hari raya dapat beribadah tenang dengan kesepakatan giliran adil sepanjang tahun." },
      { id: "b", text: "Menunggu pengumuman daftar petugas jaga yang ditetapkan sepenuhnya oleh koordinator layanan tanpa mengajukan usulan penyesuaian." },
      { id: "c", text: "Menyarankan susunan petugas piket mengikuti urutan abjad daftar kepegawaian agar pembagian giliran tercatat rapi secara administratif." },
      { id: "d", text: "Menyetujui pengisian jadwal piket pengganti apabila bagian kepegawaian menerbitkan jaminan tambahan hari libur pengganti secara tertulis." },
      { id: "e", text: "Mengikuti penugasan piket resmi secara profesional, menjaga sinergi dan koordinasi tim, serta memastikan pelayanan publik tetap berjalan lancar." },
    ],
    correct: "a",
    scores: { a: 5, b: 1, c: 3, d: 2, e: 4 },
    discussion:
      "Poin 5 (A): Menginisiasi solidaritas lintas iman secara tulus sekaligus membangun pola giliran piket berkeadilan bagi seluruh pegawai sepanjang tahun. Poin 4 (E): Kooperatif dan patuh pada penugasan pimpinan, namun belum menunjukkan inisiatif aktif menawarkan bantuan bagi rekan yang beribadah. Poin 3 (C): Kaku mengikuti mekanisme administratif tanpa kepekaan terhadap momentum ibadah hari raya rekan kerja. Poin 2 (D): Bersikap transaksional dalam solidaritas kerja sama lintas agama di unit pelayanan publik. Poin 1 (B): Pasif menghindar dari kepedulian sosial dan menyerahkan pengaturan jadwal tanpa empati terhadap rekan.",
  },
  {
    id: "cpns26_tkp_rad_32",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Merespons Ajakan Donasi untuk Kelompok Terlarang",
    question:
      "Bendahara kas sosial sukarela di unit kerja Anda mengusulkan agar sebagian saldo iuran bulanan pegawai disalurkan rutin ke sebuah yayasan kemanusiaan yang setelah Anda cek di laman kementerian ternyata telah dicabut izinnya karena terafiliasi jaringan terlarang. Tindakan paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Menyerahkan penentuan yayasan penerima bantuan sepenuhnya kepada keputusan bendahara kas karena iuran dikelola secara kekeluargaan di luar dinas." },
      { id: "b", text: "Mengusulkan pembubaran seluruh kas sosial unit, membekukan iuran rutin secara resmi, serta menyusun evaluasi ketat agar pegawai terhindar dari risiko." },
      { id: "c", text: "Menolak usulan tersebut dengan menunjukkan bukti pencabutan izin resmi kementerian guna mengalihkan dana kas ke lembaga filantropi legal." },
      { id: "d", text: "Menyampaikan keberatan pribadi kepada bendahara agar yayasan tersebut dicoret dari daftar penerima bantuan kas sosial bulanan unit." },
      { id: "e", text: "Menyarankan bendahara menunda pencairan saldo kas bulan ini sembari membagikan daftar umum lembaga amal negara di grup ruangan." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Mencegah dana kolektif pegawai mengalir ke jaringan terlarang berbasis bukti otoritas resmi sekaligus mengarahkan kepedulian sosial ke lembaga berizin. Poin 4 (D): Berhasil mendorong pembatalan penyaluran dana, namun belum menyertakan edukasi fakta legalitas kepada seluruh anggota kas unit. Poin 3 (E): Hati-hati secara formal tetapi pasif karena tidak meluruskan bahaya afiliasi jaringan terlarang pada yayasan yang diusulkan. Poin 2 (B): Langkah defensif membubarkan kegiatan sosial sah antarpegawai tidak menyasar akar persoalan verifikasi legalitas lembaga penerima. Poin 1 (A): Menghindar dari kewaspadaan pencegahan pendanaan jaringan ekstremisme dengan dalih pengelolaan kas non-struktural.",
  },
  {
    id: "cpns26_tkp_rad_33",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Stereotip Daerah dalam Penilaian Usulan Program",
    question:
      "Dalam rapat pembahasan program bantuan desa, seorang peserta rapat menyepelekan usulan dari desa wilayah timur dengan komentar stereotip bahwa warganya dianggap sulit diajak maju. Sikap terbaik Anda dalam rapat tersebut adalah:",
    options: [
      { id: "a", text: "Memusatkan telaah pada berkas desa wilayah binaan sendiri sambil menyerahkan penertiban komentar peserta sepenuhnya pada pimpinan sidang." },
      { id: "b", text: "Meluruskan secara tenang berbasis data kinerja desa bahwa tiap wilayah setara sehingga penilaian wajib murni berdasar kelayakan teknis proposal." },
      { id: "c", text: "Tetap memberikan skor objektif sesuai indikator teknis pada lembar penilaian pribadi disertai usulan bobot verifikasi tertulis yang jelas." },
      { id: "d", text: "Menyela pembicara tersebut dengan nada keras lalu meminta panitia mencoret seluruh catatannya dari pembahasan rapat karena dinilai bias." },
      { id: "e", text: "Mencatat dinamika perdebatan dalam notulen resmi secara sistematis, menjaga suasana rapat tetap harmonis, serta menunda tanggapan agar jadwal tepat waktu." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 4, d: 2, e: 3 },
    discussion:
      "Poin 5 (B): Berani mengoreksi stereotip kedaerahan secara elegan berbasis data objektif guna menegakkan keadilan pembangunan bagi seluruh wilayah NKRI. Poin 4 (C): Menjaga objektivitas penilaian pribadi, tetapi belum meluruskan bias kedaerahan yang dapat memengaruhi peserta rapat lain. Poin 3 (E): Rapi secara administratif, namun membiarkan stigma negatif terhadap wilayah timur berlalu tanpa koreksi prinsip kesetaraan. Poin 2 (D): Reaksi emosional di ruang sidang justru memperuncing gesekan antarpeserta rapat tanpa argumentasi berbasis data. Poin 1 (A): Menghindar dari tanggung jawab menjaga keadilan antardaerah dengan melimpahkan sikap korektif kepada pimpinan rapat.",
  },
  {
    id: "cpns26_tkp_rad_34",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Rekan Baru Terpapar Konten Konspirasi Anti-Pemerintah",
    question:
      "Seorang CPNS baru di ruangan Anda sering menonton video teori konspirasi yang menuduh seluruh program pemerintah termasuk vaksinasi dan sensus penduduk sebagai agenda jahat, lalu mulai ragu menjalankan tugas pendataan lapangan. Sikap terbaik Anda sebagai senior adalah:",
    options: [
      { id: "a", text: "Menyusun laporan tertulis secara objektif, mendokumentasikan catatan keraguan tugasnya, lalu berkoordinasi resmi dengan pembina unit untuk pengarahan." },
      { id: "b", text: "Mengirimkan dokumen pedoman teknis pelaksanaan sensus beserta regulasi vaksinasi supaya ia membaca sendiri dasar hukum program pemerintah." },
      { id: "c", text: "Mengusulkan pencoretan nama CPNS baru tersebut dari regu pendataan lapangan supaya capaian target kerja unit tidak mengalami hambatan." },
      { id: "d", text: "Memfokuskan waktu pada target tim sembari menunggu mentor pelatihan dasar membina perubahan sikap kerjanya pada tahap evaluasi berkala." },
      { id: "e", text: "Mengajak CPNS tersebut berdiskusi santai memakai data manfaat program sambil mendampinginya langsung di lapangan agar keraguannya terkikis nyata." },
    ],
    correct: "e",
    scores: { a: 4, b: 3, c: 2, d: 1, e: 5 },
    discussion:
      "Poin 5 (E): Memadukan pembinaan persuasif berbasis data manfaat program dengan pendampingan langsung sebagai senior, disertai kesiapan melapor ke pembina bila perlu. Poin 4 (A): Koordinasi pengawasan ke pembina sudah tertib, namun melewatkan upaya dialog dan pendampingan lapangan awal sebagai rekan senior. Poin 3 (B): Normatif meneruskan dokumen tertulis tanpa membantu mematahkan keraguan konspiratifnya melalui dialog faktual. Poin 2 (C): Menyingkirkan pegawai baru dari penugasan lapangan menghambat proses pembinaan dan memperdalam isolasinya. Poin 1 (D): Melepas peran pembinaan rekan sejawat dan menyerahkan deteksi dini seluruhnya kepada pihak luar unit.",
  },
  {
    id: "cpns26_tkp_rad_35",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Etika Menyikapi Perbedaan Tradisi Lokal saat Dinas Luar",
    question:
      "Saat bertugas menyosialisasikan program pemerintah di sebuah kabupaten dengan tradisi adat yang kuat, seorang anggota tim Anda mencela ritual penyambutan adat setempat sebagai hal kuno di hadapan panitia daerah. Tindakan cepat terbaik Anda adalah:",
    options: [
      { id: "a", text: "Meminta anggota tim tersebut segera mundur dari barisan penyambutan untuk mencegah pembicaraan berkepanjangan di hadapan panitia daerah." },
      { id: "b", text: "Mengalihkan perhatian panitia menuju meja registrasi peserta sembari mengarahkan seluruh anggota tim mengikuti susunan agenda resmi." },
      { id: "c", text: "Mempercayakan klarifikasi kesalahpahaman budaya tersebut kepada panitia setempat agar agenda sosialisasi program dapat lekas dimulai." },
      { id: "d", text: "Segera mengapresiasi kearifan lokal panitia demi menjaga keharmonisan, lalu menegur rekan secara pribadi tentang penghormatan adat." },
      { id: "e", text: "Menyampaikan penghargaan hangat kepada tokoh adat atas sambutan daerahnya supaya suasana pertemuan kembali cair sebelum paparan dimulai." },
    ],
    correct: "d",
    scores: { a: 2, b: 3, c: 1, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Langsung memulihkan rasa hormat tokoh adat di lokasi secara santun sekaligus membina rekan secara pribadi mengenai etika ASN perekat budaya. Poin 4 (E): Berhasil mencairkan ketegangan di lokasi, namun belum menegur rekan secara pribadi sehingga perilaku merendahkan adat berpotensi berulang. Poin 3 (B): Formal mengalihkan alur acara tanpa memulihkan martabat tradisi tuan rumah maupun membina anggota tim. Poin 2 (A): Langkah reaktif menyingkirkan rekan di depan tuan rumah justru menciptakan suasana canggung yang makin terasa. Poin 1 (C): Menghindar dari tanggung jawab menjaga etika tim dinas dengan menyerahkan pemulihan suasana kepada tuan rumah.",
  },
  {
    id: "cpns26_tkp_rad_36",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Menggunakan Fasilitas Bersama Lintas Kelompok",
    question:
      "Di ruang makan kantor, sekelompok kecil pegawai mulai menempelkan catatan buatan sendiri yang membatasi penggunaan peralatan makan tertentu hanya bagi kelompok mereka dengan alasan perbedaan keyakinan secara berlebihan, sehingga menimbulkan rasa tersinggung pegawai lain. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Melaporkan keberadaan catatan pembatasan sepihak tersebut kepada bagian umum supaya segera ditertibkan sesuai ketentuan pemakaian fasilitas kantor." },
      { id: "b", text: "Langsung mencabut catatan tersebut sendiri lalu memasang larangan keras menempel pengumuman pribadi di seluruh area dinding ruang makan." },
      { id: "c", text: "Mengandalkan petugas dapur mengatur penempatan perlengkapan makan kantor supaya persoalan itu tidak meluas ke dinamika kerja harian." },
      { id: "d", text: "Menyarankan pegawai membawa peralatan makan pribadi secara adaptif, menjaga suasana harmonis dan santun, serta menunggu kebijakan resmi bagian umum." },
      { id: "e", text: "Mengusulkan penertiban catatan sepihak ke pengelola gedung disertai penerapan standar kebersihan alat makan bersama agar seluruh pegawai nyaman." },
    ],
    correct: "e",
    scores: { a: 4, b: 2, c: 1, d: 3, e: 5 },
    discussion:
      "Poin 5 (E): Menyelesaikan ketegangan secara kelembagaan melalui pengelola gedung sekaligus menghadirkan standar higienis bersama yang inklusif tanpa sekat. Poin 4 (A): Tertib prosedural lewat bagian umum, namun belum disertai solusi kebersihan bersama yang memulihkan keakraban antarpegawai. Poin 3 (D): Kompromi normatif yang terdengar sopan, tetapi membiarkan sikap eksklusif di ruang bersama tidak diselesaikan tuntas. Poin 2 (B): Tindakan sepihak bernada keras berisiko memicu reaksi defensif dan memperlebar gesekan antarpegawai. Poin 1 (C): Menghindar dari peran merawat harmoni ruang kerja dengan menyerahkannya kepada petugas penunjang.",
  },
  {
    id: "cpns26_tkp_rad_37",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Konten Ekstremisme di Grup Alumni Pelatihan ASN",
    question:
      "Di grup pesan alumni pelatihan dasar CPNS yang beranggotakan ratusan ASN muda lintas kementerian, seseorang mengirimkan tautan artikel yang menghasut kebencian terhadap pemerintah sah dan menyerukan pembangkangan aturan negara. Sebagai anggota grup, sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Membagikan salinan kode etik komunikasi pegawai di grup tanpa menyinggung tautan tersebut lalu menonaktifkan notifikasi percakapan grup." },
      { id: "b", text: "Menganggap penertiban kiriman tautan grup sebagai tanggung jawab pengelola penuh karena anggota berasal dari berbagai instansi berbeda." },
      { id: "c", text: "Menghubungi admin grup secara pribadi, menyampaikan bukti tautan secara objektif, lalu berkoordinasi agar konten hasutan ditarik sesuai etika resmi." },
      { id: "d", text: "Mengingatkan tenang di grup mengenai sumpah kesetiaan ASN pada Pancasila sebelum meminta pengurus grup segera menarik tautan hasutan tersebut." },
      { id: "e", text: "Mengusulkan grup alumni dibekukan sementara sekaligus membatasi hak kirim pesan khusus untuk pengurus guna mencegah hasutan serupa." },
    ],
    correct: "d",
    scores: { a: 3, b: 1, c: 4, d: 5, e: 2 },
    discussion:
      "Poin 5 (D): Menghadirkan kontra-narasi kebangsaan yang sejuk langsung di ruang grup alumni agar ASN muda tidak terpengaruh, disertai penertiban oleh admin. Poin 4 (C): Koordinasi pribadi kepada pengelola grup sudah tertib, namun anggota grup yang telanjur membaca tautan belum mendapat pelurusan nilai. Poin 3 (A): Formal meneruskan dokumen kode etik lalu menarik diri secara pasif tanpa memastikan tautan hasutan ditertibkan. Poin 2 (E): Membekukan seluruh komunikasi alumni lintas kementerian secara sepihak berlebihan dan tidak menyentuh pembinaan substansi. Poin 1 (B): Menghindar dari tanggung jawab kebangsaan ASN terhadap seruan pembangkangan aturan negara.",
  },
  {
    id: "cpns26_tkp_rad_38",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Menyikapi Perbedaan Pendapat dalam Forum Kebijakan Publik",
    question:
      "Dalam rapat dengar pendapat bersama masyarakat, seorang perwakilan warga mengkritik keras kebijakan instansi Anda dengan nada tinggi. Beberapa rekan mulai melabeli warga tersebut sebagai kelompok radikal tanpa dasar bukti. Tindakan paling bijak Anda adalah:",
    options: [
      { id: "a", text: "Menyimak substansi kritik warga secara terbuka sembari meluruskan bisikan rekan bahwa kritik kebijakan merupakan hak konstitusional masyarakat." },
      { id: "b", text: "Mengingatkan seluruh hadirin mengenai tata tertib penyampaian pendapat di forum umum agar jalannya dengar pendapat berlangsung tenang." },
      { id: "c", text: "Mengusulkan moderator segera menyudahi paparan perwakilan warga tersebut agar suasana forum publik tidak berkembang menjadi polemik panas." },
      { id: "d", text: "Tetap mencatat seluruh butir masukan warga secara lengkap dalam notulen resmi rapat sebagai bahan perbaikan layanan bagi pimpinan unit." },
      { id: "e", text: "Memfokuskan diri pada pencatatan teknis, menjaga sikap profesional dan harmonis, serta mempercayakan penilaian sikap warga secara resmi kepada tim humas." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 2, d: 4, e: 1 },
    discussion:
      "Poin 5 (A): Menunjukkan kematangan konstitusional membedakan kritik demokratis dari radikalisme, mendengarkan warga secara objektif, dan mencegah stigma gegabah. Poin 4 (D): Profesional dalam pencatatan aspirasi warga, tetapi belum mengoreksi kebiasaan rekan melabeli warga kritis sebagai kelompok radikal. Poin 3 (B): Normatif mengingatkan tata tertib persidangan tanpa meluruskan pelabelan keliru yang muncul di antara rekan. Poin 2 (C): Membungkam ruang aspirasi warga secara defensif justru merusak kepercayaan publik terhadap keterbukaan instansi. Poin 1 (E): Menghindar dari prinsip demokrasi Pancasila dan membiarkan stigma keliru terhadap warga terus beredar.",
  },
  {
    id: "cpns26_tkp_rad_39",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Kolaborasi Sosial Bersama Komunitas Lintas Agama",
    question:
      "Saat terjadi bencana banjir di wilayah kerja instansi Anda, relawan dari berbagai organisasi keagamaan dan komunitas adat turut membuka dapur umum bersama. Seorang staf mengusulkan agar penyaluran bantuan instansi hanya bekerja sama dengan satu kelompok tertentu yang seiman dengannya. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengalihkan penyaluran seluruh bantuan melalui regu internal kantor secara terpisah supaya instansi tidak perlu memilih mitra komunitas mana pun." },
      { id: "b", text: "Tetap mendistribusikan logistik bantuan secara merata ke seluruh dapur umum lintas komunitas sesuai data posko tanpa membatasi kelompok relawan." },
      { id: "c", text: "Menegaskan kepada staf bahwa misi tanggap bencana bersifat kemanusiaan tanpa sekat identitas guna menyalurkan bantuan merata bersama seluruh relawan." },
      { id: "d", text: "Melimpahkan penentuan mitra distribusi dapur umum kepada koordinator posko desa agar tim instansi tidak terlibat perdebatan internal." },
      { id: "e", text: "Menyusun tata cara verifikasi resmi, meminta seluruh kelompok relawan mengajukan proposal tertulis secara akuntabel, serta memprosesnya sesuai SOP posko." },
    ],
    correct: "c",
    scores: { a: 2, b: 4, c: 5, d: 1, e: 3 },
    discussion:
      "Poin 5 (C): Menempatkan nilai kemanusiaan yang adil dan beradab sebagai prinsip utama, meluruskan pandangan staf, dan merawat sinergi seluruh dapur umum lintas iman. Poin 4 (B): Distribusi logistik sudah adil, namun melewatkan momen penting meluruskan pandangan sektarian staf secara langsung. Poin 3 (E): Terdengar tertib administratif, tetapi birokratis dan lamban di tengah situasi darurat bencana sekaligus belum menegur sikap diskriminatif staf. Poin 2 (A): Bekerja terpisah secara defensif melemahkan kekuatan gotong royong kemanusiaan lintas organisasi keagamaan dan adat. Poin 1 (D): Menghindar dari tanggung jawab kepemimpinan misi kemanusiaan non-diskriminatif dengan melemparkannya ke pihak luar.",
  },
  {
    id: "cpns26_tkp_rad_40",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Komitmen Pancasila dalam Kegiatan Pembinaan Pegawai",
    question:
      "Instansi Anda diminta merancang kegiatan penguatan wawasan kebangsaan tahunan bagi pegawai agar tidak sekadar menjadi ceramah satu arah yang cepat dilupakan. Gagasan paling efektif yang Anda tawarkan adalah:",
    options: [
      { id: "a", text: "Menjadwalkan rangkaian seminar berkala bersama narasumber pakar regulasi kebangsaan lengkap dengan sesi tanya jawab terstruktur di akhir acara." },
      { id: "b", text: "Merancang lokakarya pemecahan kasus pelayanan inklusif yang dipadukan aksi sosial lintas komunitas guna membumikan nilai Pancasila secara nyata." },
      { id: "c", text: "Menyusun modul pembelajaran mandiri secara sistematis, menyediakan kuis studi kasus resmi di intranet, serta mendorong evaluasi berkala secara adaptif." },
      { id: "d", text: "Mendelegasikan perancangan bentuk pembinaan wawasan kebangsaan kepada tiap kepala subbagian sesuai kelonggaran ritme kerja unit masing-masing." },
      { id: "e", text: "Mewajibkan seluruh pegawai mengikuti ujian daring tertutup disertai penandatanganan pakta kepatuhan wawasan kebangsaan setiap awal semester." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 4, d: 1, e: 2 },
    discussion:
      "Poin 5 (B): Membumikan Pancasila melalui simulasi kerja nyata dan aksi sosial kolaboratif paling efektif membangun ketahanan ideologi pegawai. Poin 4 (C): Inovatif dan fleksibel diakses pegawai, tetapi masih minim interaksi langsung dan pengalaman kolaborasi lintas latar belakang. Poin 3 (A): Formal dan rapi secara jadwal, namun masih bertumpu pada pola ceramah satu arah yang kurang kontekstual. Poin 2 (E): Pendekatan pengawasan kaku yang berfokus pada kepatuhan administratif belum menumbuhkan penghayatan nilai Pancasila. Poin 1 (D): Melepas tanggung jawab perancangan program instansi tanpa standar kerangka pembinaan yang terarah.",
  },
];

export const CPNS_TKP_ANTIRADIKALISME_QUESTIONS: QuestionItem[] = [
  ...CPNS_TKP_ANTIRADIKALISME_BASE,
  ...CPNS_TKP_ANTIRADIKALISME_EXPANSION,
];
