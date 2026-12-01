import type { QuestionItem } from "../../types";
import { CPNS_TKP_ANTIRADIKALISME_EXPANSION } from "./cpnsTkpAntiRadikalismeExpansion";

/**
 * Bank soal terverifikasi TKP Anti-Radikalisme (75 soal berbobot skala 1-5).
 * Rubrik pembobotan HOTS (tanpa distraktor karikatur, panjang opsi setara):
 * 5 = Solutif, prosedural/berjenjang, dialogis, berpegang pada netralitas ASN, Pancasila, BNPT & PP 94/2021.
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
      { id: "a", text: "Menegur santun di grup agar fokus pada urusan dinas, meluruskan dengan prinsip kebinekaan, lalu melapor bila berulang." },
      { id: "b", text: "Langsung menyampaikan laporan resmi beserta tangkapan layar ke atasan agar pembinaan disiplin berjalan sesuai ketentuan." },
      { id: "c", text: "Mengingatkan secara umum tata tertib komunikasi grup kerja tanpa menyinggung langsung pesan rekan yang bersangkutan." },
      { id: "d", text: "Meminta admin membatasi kolom pesan seluruh anggota grup sementara waktu supaya diskusi tidak melebar dari agenda kerja." },
      { id: "e", text: "Berfokus menyelesaikan tugas kedinasan sambil mempercayakan penilaian isi pesan tersebut kepada pengelola grup bidang." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menghentikan dampak ujaran kebencian di kanal dinas secara santun, meluruskan dengan nilai kebinekaan ASN, dan menyiapkan eskalasi berjenjang bila berulang. Poin 4 (B): Eskalasi resmi sudah tepat sesuai PP 94/2021, namun belum meredam provokasi langsung di grup. Poin 3 (C): Normatif dan sopan, tetapi terlalu pasif karena tidak meluruskan substansi intoleran. Poin 2 (D): Pembatasan sepihak mengganggu koordinasi kerja tim tanpa menyentuh akar perilaku. Poin 1 (E): Menyerahkan sepenuhnya kepada admin tanpa mengambil sikap korektif maupun eskalasi internal.",
  },
  {
    id: "cpns26_tkp_rad_02",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Simbol Negara",
    question:
      "Dalam persiapan upacara hari besar nasional di instansi, seorang rekan kerja baru menyatakan enggan mengikuti upacara dan menghormat bendera karena menganggap simbol negara bertentangan dengan keyakinan kelompoknya. Sebagai rekan satu tim, tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Meminta koordinator tim mengeluarkan namanya dari susunan panitia upacara agar pelaksanaannya tetap berjalan tenang." },
      { id: "b", text: "Mengajaknya berdialog tenang soal makna bendera dan kewajiban ASN, lalu berkoordinasi ke atasan bila tetap menolak." },
      { id: "c", text: "Mencatat ketidakhadirannya pada daftar peserta lalu menyerahkan catatan itu ke bagian kepegawaian sesuai prosedur." },
      { id: "d", text: "Mengirimkan salinan peraturan tata upacara resmi instansi kepadanya agar ia menelaah kembali kewajiban sebagai pegawai." },
      { id: "e", text: "Menghormati keputusan kehadiran sebagai pilihan pribadi rekan bersangkutan sepanjang tugas operasional hariannya tuntas." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Memadukan pendekatan dialogis-edukatif tentang simbol pemersatu bangsa (UU 24/2009) dengan koordinasi pembina kepegawaian jika penolakan berlanjut. Poin 4 (C): Patuh prosedur pelaporan kepegawaian, tetapi melewatkan ruang pembinaan persuasif awal. Poin 3 (D): Normatif meneruskan regulasi tertulis tanpa dialog situasional. Poin 2 (A): Menyingkirkan rekan dari kegiatan justru memperkuat isolasi eksklusif. Poin 1 (E): Bersikap permisif dan menyerahkan kepatuhan ideologi ASN pada pilihan pribadi tanpa eskalasi.",
  },
  {
    id: "cpns26_tkp_rad_03",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Diskriminasi Layanan Publik",
    question:
      "Saat bertugas di loket pelayanan terpadu, Anda melihat rekan petugas sengaja memperlambat berkas seorang pemohon yang berasal dari etnis minoritas sambil melontarkan komentar merendahkan secara pelan. Tindakan paling tepat yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Mengingatkan secara umum standar waktu layanan loket saat jeda istirahat tanpa membahas insiden pemohon tertentu." },
      { id: "b", text: "Memotong percakapan di meja sebelah secara terbuka di hadapan antrean warga agar perlakuan tidak setara cepat terhenti." },
      { id: "c", text: "Membantu layanan pemohon berjalan setara sesuai SOP, lalu menegur rekan secara pribadi dan melapor ke koordinator." },
      { id: "d", text: "Mencatat kronologi perlakuan tersebut dengan rapi lalu menyampaikannya ke koordinator loket saat evaluasi akhir hari." },
      { id: "e", text: "Memfokuskan perhatian pada antrean meja sendiri karena pemohon tetap dapat memakai kotak saran resmi untuk melapor." },
    ],
    correct: "c",
    scores: { a: 3, b: 2, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Langsung memulihkan hak pelayanan setara bagi pemohon sesuai asas non-diskriminasi, menjaga marwah ruang publik, lalu melakukan teguran personal dan pelaporan resmi. Poin 4 (D): Pelaporan berjenjang sudah benar, namun pemohon telanjur mengalami keterlambatan saat kejadian. Poin 3 (A): Sekadar mengingatkan SOP umum secara pasif tanpa koreksi situasional. Poin 2 (B): Intervensi terbuka di depan antrean berisiko memicu ketegangan dan menurunkan wibawa loket. Poin 1 (E): Menghindar dengan menyerahkan penanganan diskriminasi aktif kepada mekanisme keluhan pasif.",
  },
  {
    id: "cpns26_tkp_rad_04",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Kajian Tertutup Bernada Intoleran",
    question:
      "Anda diundang menghadiri diskusi rutin di luar kantor oleh rekan satu unit. Di tengah pertemuan, pembicara mulai menjelekkan dasar negara Pancasila dan menyarankan peserta memandang pemerintah sebagai pihak yang harus dilawan. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Tetap mengikuti sesi hingga usai demi menjaga sopan santun tuan rumah lalu menyerahkan penilaiannya pada masing-masing." },
      { id: "b", text: "Menyela pemaparan pembicara dengan bantahan keras di hadapan seluruh hadirin untuk menunjukkan penolakan ideologis." },
      { id: "c", text: "Memilih mendengarkan dari kursi belakang sambil mencatat poin yang janggal sebagai bahan refleksi pribadi di rumah." },
      { id: "d", text: "Meninggalkan forum secara tertib, meluruskan sikap setia pada Pancasila ke rekan, dan melapor indikasi tersebut ke pimpinan." },
      { id: "e", text: "Berpamitan keluar lebih awal secara sopan lalu memberi nasihat pribadi pada rekan yang mengundang mengenai netralitas ASN." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Tegas keluar secara tertib dari forum anti-Pancasila, memberi klarifikasi nilai kebangsaan kepada rekan, dan melapor resmi kepada pimpinan untuk mitigasi paparan pegawai lain. Poin 4 (E): Sikap pribadi dan nasihat rekan sudah tepat, tetapi belum mengaktifkan deteksi dini kelembagaan. Poin 3 (C): Bersikap pasif tetap bertahan di forum tanpa pernyataan sikap maupun eskalasi. Poin 2 (B): Debat konfrontatif di forum tertutup berisiko memicu kericuhan dan mengancam keselamatan. Poin 1 (A): Menghindar dari sikap tegas terhadap narasi anti-Pancasila dengan dalih sopan santun.",
  },
  {
    id: "cpns26_tkp_rad_05",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Konten Ekstremisme di Media Sosial",
    question:
      "Anda melihat seorang pegawai di instansi Anda secara terbuka mengunggah konten yang membenarkan aksi kekerasan bermotif ideologi di akun media sosial yang mencantumkan identitas instansi. Langkah paling tepat yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Menganggap pemantauan akun media sosial sebagai tugas tim humas pusat sehingga cukup dipantau oleh unit terkait." },
      { id: "b", text: "Menulis komentar penolakan tegas secara terbuka di bawah unggahannya agar publik mengetahui sikap berbeda dari rekan kantor." },
      { id: "c", text: "Membagikan tautan surat edaran etika bermedia sosial ASN di grup umum kantor tanpa menghubungi pegawai bersangkutan." },
      { id: "d", text: "Menghubungi pegawai tersebut secara pribadi untuk menjelaskan risiko hukum serta memintanya segera menurunkan unggahan itu." },
      { id: "e", text: "Menyimpan bukti tangkapan layar, menegur sopan agar konten dihapus, dan melaporkannya ke saluran pengawasan resmi." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Mendokumentasikan bukti, mendorong penghentian cepat penyebaran konten kekerasan, dan melapor ke saluran pengawasan resmi sesuai SKB Penanganan Radikalisme ASN. Poin 4 (D): Peringatan pribadi berniat baik, namun pembenaran kekerasan ideologis tetap wajib ditangani secara kelembagaan. Poin 3 (C): Sekadar meneruskan regulasi umum tanpa menangani pelanggaran nyata yang mencatut instansi. Poin 2 (B): Berdebat terbuka di media sosial justru meningkatkan eksposur propaganda kekerasan. Poin 1 (A): Melepas tanggung jawab kewaspadaan dini kepada unit lain tanpa eskalasi.",
  },
  {
    id: "cpns26_tkp_rad_06",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Kepemimpinan Berbeda Latar Belakang",
    question:
      "Instansi Anda baru saja melantik kepala bidang baru yang memiliki latar belakang agama dan suku berbeda dari mayoritas pegawai. Beberapa staf mengajak Anda membuat petisi menolak penempatan beliau dengan alasan 'tidak sejalan secara identitas'. Sikap Anda adalah:",
    options: [
      { id: "a", text: "Menolak ajakan petisi, menegaskan penempatan ASN berbasis sistem merit, dan mengajak tim bekerja sama profesional." },
      { id: "b", text: "Menolak menandatangani petisi secara tegas sambil tetap menjalankan instruksi kerja kepala bidang baru secara optimal." },
      { id: "c", text: "Menyarankan rekan mempelajari ulang surat keputusan pelantikan dari pimpinan agar memahami legalitas penempatan pejabat." },
      { id: "d", text: "Menegur para penggagas petisi dengan nada keras di ruang kerja bersama agar rencana tersebut segera dibatalkan hari itu." },
      { id: "e", text: "Meminta rekan menyampaikan aspirasi mereka langsung ke bagian kepegawaian sementara Anda memilih tidak memberi tanggapan." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Tegas menolak diskriminasi berbasis identitas, meluruskan pemahaman rekan soal sistem merit ASN (UU ASN), dan proaktif membangun kolaborasi inklusif. Poin 4 (B): Komitmen pribadi sudah baik, namun belum membantu meredam sentimen eksklusif di lingkungan tim. Poin 3 (C): Terlalu normatif dan pasif dalam merespons ajakan intoleran. Poin 2 (D): Teguran keras di ruang bersama memicu sikap defensif dan memperuncing polarisasi. Poin 1 (E): Menghindar dari prinsip non-diskriminasi dan menyerahkan aspirasi sektarian begitu saja ke jalur lain.",
  },
  {
    id: "cpns26_tkp_rad_07",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Literasi Digital Warga Desa",
    question:
      "Saat Anda ditugaskan mendampingi sosialisasi program pemerintah di sebuah kecamatan, beredar rumor hoaks bahwa program vaksinasi dan bantuan digital tersebut adalah agenda tersembunyi untuk merusak akidah warga sehingga warga mulai terprovokasi. Tindakan paling efektif Anda adalah:",
    options: [
      { id: "a", text: "Membatasi peserta sosialisasi hanya bagi perangkat desa agar forum tidak terganggu pertanyaan seputar rumor yang beredar." },
      { id: "b", text: "Menggandeng tokoh agama serta tokoh warga setempat dan memaparkan data resmi secara transparan dalam dialog terbuka." },
      { id: "c", text: "Menyusun laporan kondisi lapangan secara lengkap lalu meminta aparat wilayah mengambil alih pengamanan sebelum sosialisasi." },
      { id: "d", text: "Menyampaikan materi sosialisasi sesuai paparan resmi instansi sambil menyarankan warga memeriksa informasi di situs kementerian." },
      { id: "e", text: "Menunda jadwal sosialisasi hingga pengurus desa menyelesaikan sendiri rumor yang berkembang di tengah masyarakat setempat." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Kolaborasi dengan tokoh agama dan tokoh masyarakat lokal disertai transparansi data resmi merupakan kontra-narasi paling efektif untuk memulihkan kepercayaan warga. Poin 4 (C): Koordinasi keamanan tepat, tetapi komunikasi publik dialogis tetap menjadi tanggung jawab utama pelaksana program. Poin 3 (D): Terlalu formal dan satu arah sehingga keraguan warga belum terjawab di tempat. Poin 2 (A): Membatasi partisipasi warga justru memperkuat kecurigaan terhadap program negara. Poin 1 (E): Menyerahkan penanganan disinformasi program pemerintah sepenuhnya kepada pihak desa tanpa pendampingan.",
  },
  {
    id: "cpns26_tkp_rad_08",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Ruang Ibadah & Toleransi Kantor",
    question:
      "Di kantor Anda, beberapa pegawai dari berbagai agama memerlukan ruang untuk beribadah dan merayakan hari besar keagamaan secara tertib. Seorang rekan mengusulkan agar fasilitas aula kantor hanya boleh dipakai oleh satu kelompok agama tertentu saja. Pendapat terbaik yang Anda sampaikan dalam rapat adalah:",
    options: [
      { id: "a", text: "Mengusulkan agar keputusan pemakaian aula merujuk pedoman umum gedung pada agenda rapat evaluasi bulan depan." },
      { id: "b", text: "Menyatakan keberatan keras di forum bahwa usulan rekan tersebut kurang menghargai keberagaman pegawai instansi." },
      { id: "c", text: "Mengusulkan tata tertib penggunaan aula secara adil dan bergiliran bagi seluruh pegawai lintas agama sesuai jadwal dinas." },
      { id: "d", text: "Menyarankan aula difokuskan untuk rapat dinas sementara kegiatan ibadah dicarikan ruang terpisah yang netral." },
      { id: "e", text: "Mengikuti keputusan suara mayoritas unit mengenai pemakaian aula agar pembahasan rapat kerja dapat segera ditutup." },
    ],
    correct: "c",
    scores: { a: 3, b: 2, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Menghadirkan solusi tata kelola fasilitas negara yang inklusif, adil, dan menjamin hak beribadah seluruh pegawai lintas agama selaras dengan Pasal 29 UUD NRI 1945 dan Pancasila. Poin 4 (D): Berusaha menjaga netralitas aula, namun membatasi pemanfaatan aula untuk harmoni lintas iman kurang optimal. Poin 3 (A): Formal tetapi menunda penyelesaian isu inklusivitas yang sudah muncul di rapat. Poin 2 (B): Melabeli rekan secara konfrontatif di forum terbuka memicu defensif. Poin 1 (E): Menyerahkan hak kesetaraan pegawai minoritas pada mekanisme suara mayoritas tanpa prinsip kebinekaan.",
  },
  {
    id: "cpns26_tkp_rad_09",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Seleksi & Penilaian Objektif",
    question:
      "Anda menjadi anggota tim penilai magang mahasiswa di instansi. Salah satu peserta berprestasi tinggi berasal dari daerah konflik yang sering distigma negatif oleh sebagian rekan Anda, sehingga ada usulan tidak tertulis untuk tidak meloloskannya demi 'keamanan'. Sikap Anda adalah:",
    options: [
      { id: "a", text: "Mempercayakan pertimbangan wilayah asal peserta kepada koordinator seleksi demi menghindari perdebatan panjang tim." },
      { id: "b", text: "Meminta penundaan pengumuman seluruh peserta magang sampai latar belakang domisili tiap kandidat diteliti lebih ketat." },
      { id: "c", text: "Mencatat keberatan sebagian anggota tim dalam berita acara pleno tanpa memberikan argumentasi balik terhadap stigma tersebut." },
      { id: "d", text: "Menegaskan penilaian wajib murni berbasis indikator kompetensi tanpa stereotip wilayah serta menerapkan verifikasi setara." },
      { id: "e", text: "Tetap memberikan skor objektif sesuai prestasi pada lembar pribadi sambil berharap hasil rata-rata tim tetap berpihak adil." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Tegas menolak stereotip wilayah dalam pleno, menjaga objektivitas berbasis merit, dan tetap memastikan prosedur verifikasi standar berlaku setara bagi semua pelamar. Poin 4 (E): Jujur secara personal, tetapi membiarkan bias diskriminatif tim tetap mengancam keadilan keputusan kolektif. Poin 3 (C): Pasif administratif tanpa meluruskan stigma asal daerah. Poin 2 (B): Menerapkan pemeriksaan tambahan berbasis domisili secara sepihak tetap mencerminkan kecurigaan diskriminatif. Poin 1 (A): Menghindar dari tanggung jawab penilai objektif dan membiarkan stigma menentukan hasil seleksi.",
  },
  {
    id: "cpns26_tkp_rad_10",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Perubahan Perilaku Eksklusif Rekan Kerja",
    question:
      "Seorang rekan kerja yang dulunya ramah mendadak menjadi sangat tertutup, menolak bersalaman atau rapat dengan rekan berbeda keyakinan, dan kerap membagikan tautan ceramah yang mengkafirkan pihak luar. Langkah awal paling bijak yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Memandang perubahan sikap sosial sebagai urusan privat yang pembinaannya menjadi kewenangan keluarga di luar kantor." },
      { id: "b", text: "Tetap memperlakukannya sesuai batas formal jam kerja sembari menunggu apakah perilakunya berdampak pada target kinerja." },
      { id: "c", text: "Mengusulkan kepada koordinator agar rekan tersebut dipindahkan ke ruang kerja terpisah demi menjaga kenyamanan pegawai lain." },
      { id: "d", text: "Menyusun catatan kronologis perubahan sikap secara objektif lalu segera menyampaikannya kepada atasan untuk ditindaklanjuti." },
      { id: "e", text: "Membangun komunikasi empatik personal, mengingatkan inklusivitas ASN, dan berkoordinasi rahasia ke atasan untuk pembinaan." },
    ],
    correct: "e",
    scores: { a: 1, b: 3, c: 2, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Deteksi dini radikalisasi yang efektif memadukan pendekatan personal yang empatik (mencegah keterasingan) dengan koordinasi rahasia dan objektif bersama atasan/pembina kepegawaian. Poin 4 (D): Pelaporan objektif kepada atasan sudah tepat, namun belum disertai komunikasi persuasif awal. Poin 3 (B): Pasif menunggu dampak kinerja sehingga potensi paparan makin menguat. Poin 2 (C): Mengisolasi rekan ke ruang terpisah justru mempercepat eksklusivisme. Poin 1 (A): Menghindar dari peran kewaspadaan dini di lingkungan instansi dengan menyerahkan sepenuhnya pada pihak luar.",
  },
  {
    id: "cpns26_tkp_rad_11",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Materi Sosialisasi Kebangsaan",
    question:
      "Anda diminta menyiapkan materi orientasi CPNS baru bertema penguatan wawasan kebangsaan dan pencegahan ekstremisme. Pendekatan penyampaian yang paling efektif untuk audiens generasi muda ASN adalah:",
    options: [
      { id: "a", text: "Menyajikan studi kasus dilema layanan publik, literasi cek fakta digital, dan diskusi interaktif moderasi ASN." },
      { id: "b", text: "Membagikan kompilasi regulasi kebangsaan beserta rangkuman tertulis agar peserta mempelajarinya mandiri sesuai jadwal." },
      { id: "c", text: "Menyusun paparan terstruktur mengenai aturan disiplin ASN, batasan media sosial, dan sanksi pelanggaran ideologi." },
      { id: "d", text: "Menekankan sesi pengarahan satu arah berisi daftar larangan ketat agar peserta langsung memahami risiko pelanggaran." },
      { id: "e", text: "Menggunakan bahan presentasi standar tahun sebelumnya lalu menyerahkan pendalaman wawasan pada unit penempatan masing-masing." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 4, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Pendekatan studi kasus nyata, literasi digital, dan dialog interaktif paling efektif membangun daya tangkal ideologis generasi muda ASN. Poin 4 (C): Materi aturan dan etika digital kuat, tetapi kurang ruang diskusi kontekstual dan praktik moderasi. Poin 3 (B): Formal administratif namun pasif karena minim fasilitasi dialog. Poin 2 (D): Pendekatan represif satu arah cenderung menimbulkan kejenuhan dan resistensi. Poin 1 (E): Menyerahkan pendalaman ke unit lain tanpa merancang orientasi yang relevan bagi CPNS baru.",
  },
  {
    id: "cpns26_tkp_rad_12",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penggalangan Dana Tidak Jelas",
    question:
      "Di ruang kerja, seorang kenalan eksternal menitipkan kotak sumbangan berlabel 'bantuan kemanusiaan' tanpa izin resmi instansi, tanpa legalitas lembaga yang jelas, dan beberapa rekan mendengar lembaga tersebut diduga terafiliasi kelompok terlarang. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Memandang keputusan berdonasi sebagai pilihan privat tiap pegawai karena amal sukarela berada di luar urusan dinas." },
      { id: "b", text: "Langsung memindahkan kotak tersebut ke pos luar gedung dan melarang penitipnya masuk kembali tanpa konfirmasi tata usaha." },
      { id: "c", text: "Memilih menyalurkan bantuan pribadi melalui lembaga resmi sambil mengingatkan rekan untuk lebih teliti melihat asal kotak." },
      { id: "d", text: "Segera melaporkan keberadaan kotak sumbangan tanpa izin tersebut kepada bagian tata usaha dan keamanan agar segera ditertibkan." },
      { id: "e", text: "Mengonfirmasi izin ke bagian keamanan, mengedukasi rekan agar berdonasi lewat lembaga resmi, dan meminta penertiban." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Mencegah risiko pendanaan jaringan terlarang melalui verifikasi legalitas ke bagian keamanan/tata usaha, penertiban prosedural, dan edukasi rekan ke lembaga filantropi resmi. Poin 4 (D): Pelaporan prosedural sudah baik, tetapi belum disertai edukasi cepat agar rekan tidak telanjur menyumbang. Poin 3 (C): Sikap pribadi hati-hati namun belum menertibkan kotak ilegal di ruang kerja. Poin 2 (B): Bertindak sepihak tanpa dokumentasi dan koordinasi keamanan berisiko luput dari penelusuran. Poin 1 (A): Menghindar dari kewaspadaan potensi pendanaan ilegal di fasilitas negara.",
  },
  {
    id: "cpns26_tkp_rad_13",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Ujaran Kebencian di Komentar Akun Resmi",
    question:
      "Sebagai admin media sosial resmi dinas, Anda mendapati puluhan komentar provokatif bernuansa SARA dan ajakan kebencian pada unggahan pengumuman rekrutmen publik. Tindakan tata kelola paling tepat adalah:",
    options: [
      { id: "a", text: "Menghapus seluruh komentar kritis dan menyematkan peringatan keras bahwa akun provokatif akan dilaporkan langsung ke polisi." },
      { id: "b", text: "Menyaring komentar SARA sesuai SOP moderasi, menyimpan bukti bila ada ancaman, lalu menyematkan klarifikasi sejuk." },
      { id: "c", text: "Menonaktifkan sementara kolom komentar pada unggahan rekrutmen tersebut untuk meredam eskalasi sambil melapor ke atasan." },
      { id: "d", text: "Menyematkan imbauan etika berkomentar di bagian atas unggahan sembari tetap menampilkan seluruh komentar untuk publik." },
      { id: "e", text: "Mengandalkan fitur penyaringan kata otomatis milik platform digital agar pengelolaan komentar berjalan tanpa intervensi." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Menjalankan moderasi ruang digital resmi sesuai pedoman, mendokumentasikan bukti ancaman, serta menjaga kanal informasi publik tetap jernih dan menyejukkan. Poin 4 (C): Mencegah eskalasi dan melapor ke atasan, namun menutup kolom komentar mengurangi akses pertanyaan sah pelamar. Poin 3 (D): Normatif namun membiarkan ujaran SARA tetap terpampang di kanal negara. Poin 2 (A): Menghapus komentar kritis secara pukul rata dan bernada mengancam merusak wibawa komunikasi publik. Poin 1 (E): Mengandalkan sistem luar secara pasif tanpa kendali tata kelola instansi.",
  },
  {
    id: "cpns26_tkp_rad_14",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Konflik Pembangunan Fasilitas Umum",
    question:
      "Di wilayah tugas Anda, muncul ketegangan antarwarga terkait penolakan pembangunan fasilitas layanan masyarakat di dekat permukiman tertentu yang dipicu isu sektarian. Sebagai pejabat pelaksana di kecamatan, peran paling konstruktif yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Menunggu pengurus RT menyelesaikan perbedaan pendapat warga terlebih dahulu sebelum pihak kecamatan turun tangan." },
      { id: "b", text: "Membekukan seluruh tahapan persiapan proyek secara sepihak untuk meredam keluhan tanpa jadwal dialog warga." },
      { id: "c", text: "Mengedarkan brosur rencana tata ruang proyek ke kantor desa agar warga dapat membaca dasar hukum pembangunannya." },
      { id: "d", text: "Memfasilitasi musyawarah lintas unsur bersama FKUB dan tokoh warga berbasis aturan tata ruang serta asas manfaat bersama." },
      { id: "e", text: "Mengirim surat penjelasan resmi mengenai legalitas proyek kepada perwakilan warga menjelang jadwal pelaksanaan." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Mengedepankan musyawarah inklusif bersama FKUB dan tokoh warga berbasis aturan tata ruang dan asas keadilan sehingga ketegangan sektarian mereda permanen. Poin 4 (E): Berpegang pada transparansi hukum proyek, tetapi kurang pendekatan dialog sosial dua arah. Poin 3 (C): Administratif pasif yang belum menjembatani kesalahpahaman antarwarga. Poin 2 (B): Pembekuan sepihak tanpa dialog menghambat pelayanan publik dan tidak menyelesaikan isu sektarian. Poin 1 (A): Menghindar dari fungsi fasilitasi aparatur kecamatan dengan menyerahkan konflik ke tingkat bawah.",
  },
  {
    id: "cpns26_tkp_rad_15",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Candaan Stereotip Etnis di Rapat",
    question:
      "Saat rapat koordinasi lintas unit, seorang peserta melontarkan candaan yang menstereotipkan sifat buruk suatu suku tertentu sehingga membuat seorang staf dari suku tersebut tampak tidak nyaman. Reaksi terbaik Anda adalah:",
    options: [
      { id: "a", text: "Berfokus menyimak materi agenda rapat sambil mempercayakan penertiban ucapan peserta sepenuhnya pada pimpinan sidang." },
      { id: "b", text: "Menyela rapat dengan teguran tegas kepada pembicara tersebut agar ia segera meminta maaf di hadapan seluruh peserta." },
      { id: "c", text: "Menjaga ekspresi tetap netral selama rapat berlangsung lalu menyapa staf yang terdampak seusai acara untuk memberi semangat." },
      { id: "d", text: "Segera mengalihkan pembahasan kembali ke dokumen agenda utama rapat agar suasana cepat mencair dan pembahasan tetap fokus." },
      { id: "e", text: "Mengingatkan secara tenang bahwa forum kerja menghormati seluruh budaya, lalu mengembalikan fokus pada agenda rapat." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menegakkan standar lingkungan kerja inklusif secara elegan dan langsung, melindungi martabat rekan terdampak, serta menjaga efektivitas rapat. Poin 4 (D): Meredam situasi dengan baik, namun belum menegaskan batas etika bahwa stereotip etnis tidak pantas di forum dinas. Poin 3 (C): Empatik setelah acara, tetapi membiarkan stereotip berlalu tanpa koreksi di ruangan. Poin 2 (B): Teguran konfrontatif di forum terbuka berpotensi memicu ketegangan berkepanjangan. Poin 1 (A): Menghindar dari kepedulian aktif dengan menyerahkan sepenuhnya pada pimpinan sidang.",
  },
  {
    id: "cpns26_tkp_rad_16",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Verifikasi Berita Peristiwa Keamanan",
    question:
      "Tersebar video pendek di grup pesan yang mengklaim telah terjadi penyerangan rumah ibadah di kabupaten sebelah disertai ajakan 'siaga dan balas'. Sebelum kabar itu memicu kepanikan di lingkungan kantor Anda, tindakan paling tepat adalah:",
    options: [
      { id: "a", text: "Menahan penyebaran video, mengecek fakta ke kanal resmi kepolisian atau Komdigi, lalu membagikan klarifikasi resmi." },
      { id: "b", text: "Mengingatkan rekan di grup agar tidak meneruskan video sebelum ada rilis resmi, sambil menunggu informasi dari humas." },
      { id: "c", text: "Menyimpan catatan tautan video tersebut tanpa ikut mengomentari agar percakapan di grup tidak semakin panjang dan ramai." },
      { id: "d", text: "Meminta pengirim segera menghapus pesannya dari grup serta melarang pembahasan berita luar daerah di kanal kerja." },
      { id: "e", text: "Tetap memfokuskan diri pada tugas kantor sambil mempercayakan pengecekan video tersebut kepada tim keamanan daerah." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menerapkan prinsip saring sebelum sharing secara aktif, memverifikasi ke otoritas resmi (Polri/Pemda/Komdigi), dan menyebarkan klarifikasi untuk memutus provokasi. Poin 4 (B): Imbauan kehati-hatian sudah baik, namun belum proaktif menghadirkan fakta klarifikasi resmi. Poin 3 (C): Pasif diam sehingga rekan lain tetap rentan terprovokasi. Poin 2 (D): Reaktif melarang diskusi secara sepihak tanpa meluruskan hoaks yang telanjur dibaca. Poin 1 (E): Menyerahkan sepenuhnya pada pihak luar tanpa upaya mencegah kepanikan di lingkungan kerja.",
  },
  {
    id: "cpns26_tkp_rad_17",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Inklusivitas Tim Lintas Agama & Budaya",
    question:
      "Anda ditunjuk menjadi ketua panitia kegiatan rapat kerja nasional yang diikuti pegawai dari seluruh provinsi di Indonesia. Untuk memastikan acara berjalan inklusif dan mempererat persatuan, prioritas perencanaan Anda adalah:",
    options: [
      { id: "a", text: "Mengatur jadwal, konsumsi, dan ruang ibadah secara setara lintas iman serta mencampur komposisi kelompok diskusi." },
      { id: "b", text: "Menyediakan layanan konsumsi dan ruang ibadah standar hotel serta membuka formulir catatan kebutuhan khusus peserta." },
      { id: "c", text: "Mengelompokkan peserta diskusi berdasarkan wilayah regional provinsi agar koordinasi materi daerah berjalan lebih cepat." },
      { id: "d", text: "Menetapkan jadwal sesi pleno padat seragam dari pagi hingga sore agar seluruh agenda tuntas tepat waktu tanpa penyesuaian." },
      { id: "e", text: "Mengandalkan pihak pengelola hotel untuk mengatur sendiri kebutuhan konsumsi dan ruang ibadah masing-masing peserta." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Mengintegrasikan penghormatan keberagaman secara proaktif dalam jadwal, fasilitas, dan desain interaksi lintas provinsi guna memperkuat kohesi kebangsaan. Poin 4 (B): Sudah akomodatif secara administratif, tetapi belum merancang interaksi lintas budaya secara aktif. Poin 3 (C): Praktis secara regional namun melewatkan peluang pembauran antarprovinsi. Poin 2 (D): Jadwal kaku tanpa jeda ibadah kurang peka terhadap hak beragama peserta. Poin 1 (E): Menyerahkan tanggung jawab inklusivitas acara nasional sepenuhnya kepada vendor pihak luar.",
  },
  {
    id: "cpns26_tkp_rad_18",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Ajakan Memboikot Kebijakan Negara",
    question:
      "Sebuah akun anonim di forum daring ASN mengajak pegawai di seluruh kementerian melakukan sabotase layanan publik selama satu hari sebagai protes ideologis terhadap sistem konstitusi negara. Respons paling tepat bagi seorang ASN adalah:",
    options: [
      { id: "a", text: "Mengandalkan moderator forum daring untuk menertibkan unggahan tersebut karena identitas pengirimnya belum diketahui." },
      { id: "b", text: "Mengajak rekan unit keluar serentak dari seluruh forum diskusi ASN daring agar tidak terpapar isu yang mengganggu kerja." },
      { id: "c", text: "Menuliskan sanggahan singkat pada kolom komentar forum tersebut lalu menutup diskusi agar tidak berlarut panjang." },
      { id: "d", text: "Menolak ajakan, menjaga layanan publik optimal, serta melaporkan akun provokatif itu ke saluran pengaduan resmi." },
      { id: "e", text: "Menjaga profesionalisme kerja dengan tetap hadir melayani masyarakat penuh seperti biasa sesuai target kinerja unit." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Memegang teguh kesetiaan pada Pancasila dan konstitusi, menjaga kesinambungan layanan publik, serta aktif melaporkan ajakan sabotase ke kanal pengawasan resmi. Poin 4 (E): Integritas kerja pribadi sudah baik, tetapi belum mencegah risiko sabotase menyebar lewat pelaporan resmi. Poin 3 (C): Memberi sanggahan formal tetapi tanpa langkah pengamanan kelembagaan. Poin 2 (B): Reaksi defensif memutus forum kolaborasi ASN secara sepihak tanpa menangani sumber ancaman. Poin 1 (A): Menyerahkan ancaman sabotase layanan negara sepenuhnya kepada pihak luar tanpa eskalasi internal.",
  },
  {
    id: "cpns26_tkp_rad_19",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Tugas Penempatan Daerah 3T",
    question:
      "Anda mendapat surat tugas dinas lapangan selama dua minggu di wilayah pedalaman yang mayoritas penduduknya memiliki adat istiadat dan keyakinan berbeda dari Anda. Beberapa kenalan menyarankan Anda mencari alasan sakit karena khawatir tidak cocok dengan budaya setempat. Sikap Anda adalah:",
    options: [
      { id: "a", text: "Menerima tugas dengan penuh tanggung jawab, mempelajari adat lokal lebih dulu, dan melayani warga dengan sikap hormat." },
      { id: "b", text: "Tetap berangkat sesuai surat tugas sambil membatasi interaksi di luar urusan teknis agar kegiatan berjalan lancar." },
      { id: "c", text: "Mengusulkan kepada atasan agar tim pendamping lokal dilibatkan sehingga komunikasi adat dapat diwakilkan." },
      { id: "d", text: "Mengajukan peninjauan ulang lokasi penugasan secara tertulis dengan alasan perbedaan adat berisiko menghambat." },
      { id: "e", text: "Mengusulkan bagian kepegawaian menimbang rotasi personel jika masih ada rekan yang lebih akrab dengan wilayahnya." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Mengamalkan peran ASN sebagai perekat dan pemersatu bangsa (UU ASN) melalui kesiapan penuh, pemahaman adat lokal, dan pelayanan inklusif yang membangun kepercayaan warga. Poin 4 (B): Patuh menjalankan tugas, namun sikap menjaga jarak mengurangi kehangatan kohesi sosial. Poin 3 (C): Cenderung pasif dan enggan beradaptasi langsung dengan masyarakat setempat. Poin 2 (D): Defensif menolak penempatan berbasis perbedaan budaya meski dibungkus alasan teknis. Poin 1 (E): Menghindar dari amanah pengabdian lintas wilayah dengan melemparkan pertimbangan ke bagian kepegawaian.",
  },
  {
    id: "cpns26_tkp_rad_20",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Buku/Buletin Tanpa Izin di Perpustakaan Kantor",
    question:
      "Saat merapikan sudut baca ruang tunggu layanan instansi, Anda menemukan beberapa selebaran anonim berisi ajakan membenci kelompok masyarakat tertentu dan mempertanyakan keabsahan NKRI. Tindakan paling tepat yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Mempercayakan pemeriksaan kelayakan bacaan ruang tunggu kepada petugas kebersihan sesuai jadwal perapian harian." },
      { id: "b", text: "Mengamankan selebaran itu, melapor ke pimpinan dan keamanan untuk ditelusuri, lalu memperketat kurasi ruang baca." },
      { id: "c", text: "Segera menarik seluruh selebaran itu dari rak ruang tunggu dan menyimpannya di laci meja agar tidak terbaca pengunjung." },
      { id: "d", text: "Memasang pemberitahuan di sudut baca bahwa pengunjung dilarang meletakkan bahan cetakan pribadi tanpa izin petugas." },
      { id: "e", text: "Menutup layanan sudut baca ruang tunggu untuk sementara waktu bagi seluruh pemohon hingga aturan baru diterbitkan." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 4, d: 3, e: 2 },
    discussion:
      "Poin 5 (B): Sigap mensterilkan ruang layanan dari propaganda anti-NKRI, melapor secara berjenjang agar sumber penyusupan ditelusuri, dan memperkuat kontrol kurasi koleksi. Poin 4 (C): Cepat menghentikan paparan kepada pengunjung, tetapi belum menempuh pelaporan agar pencegahan sistemik berjalan. Poin 3 (D): Normatif menempel imbauan umum tanpa mengamankan atau menelusuri selebaran yang ada. Poin 2 (E): Menutup fasilitas publik secara sepihak merugikan kenyamanan warga tanpa menyasar pelaku penyusupan. Poin 1 (A): Melepas tanggung jawab pengawasan ke pihak lain tanpa eskalasi internal.",
  },
  {
    id: "cpns26_tkp_rad_21",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Rekan Kerja dalam Tim Lintas Iman",
    question:
      "Anda ditunjuk memimpin tim proyek lintas bidang. Seorang anggota tim meminta secara pribadi agar satu rekan lain dikeluarkan dari tim semata-mata karena berbeda keyakinan dan dikhawatirkan tidak sejalan saat bekerja lembur. Sikap terbaik Anda sebagai ketua tim adalah:",
    options: [
      { id: "a", text: "Menegaskan tim dibentuk berbasis kompetensi, menjaga komposisi inklusif, dan menyepakati jadwal ramah waktu ibadah." },
      { id: "b", text: "Menolak permintaan tersebut secara tegas dengan menyampaikan bahwa susunan anggota tim telah ditetapkan surat tugas." },
      { id: "c", text: "Memindahkan pembagian tugas kedua anggota itu ke sub-bagian terpisah agar koordinasi lembur berjalan tanpa gesekan." },
      { id: "d", text: "Mengingatkan seluruh anggota di awal rapat mengenai ketentuan umum kerja sama tim tanpa membahas keluhan personal itu." },
      { id: "e", text: "Meneruskan usulan perubahan komposisi tim tersebut kepada kepala bidang agar pimpinan menilai kelayakan penataannya." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 2, d: 3, e: 1 },
    discussion:
      "Poin 5 (A): Menolak diskriminasi secara elegan, menegakkan profesionalisme berbasis merit, dan memberi solusi konkret berupa kesepakatan jadwal yang menghormati waktu ibadah semua anggota. Poin 4 (B): Tegas menjaga keutuhan tim, tetapi kurang memberi solusi teknis yang meredakan kekhawatiran jadwal kerja. Poin 3 (D): Normatif di forum umum namun belum mengoreksi permintaan diskriminatif secara langsung. Poin 2 (C): Memisahkan secara sepihak justru mengakomodasi sikap eksklusif dalam tim. Poin 1 (E): Menghindar dari peran kepemimpinan dengan meneruskan permintaan diskriminatif kepada atasan.",
  },
  {
    id: "cpns26_tkp_rad_22",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Narasumber Kegiatan Kantor Terindikasi Intoleran",
    question:
      "Saat memeriksa daftar narasumber seminar pembinaan mental pegawai yang disusun panitia, Anda menemukan salah satu calon pembicara memiliki rekam jejak digital yang kerap menyebarkan narasi anti-Pancasila dan memusuhi kelompok agama lain. Tindakan paling tepat yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Meminta penundaan seluruh agenda seminar pembinaan mental secara sepihak hingga komposisi panitia penyelenggara diganti." },
      { id: "b", text: "Melaporkan bukti rekam jejak itu ke panitia dan pimpinan, merekomendasikan pengganti moderat, serta usul SOP kurasi." },
      { id: "c", text: "Menyarankan ketua panitia segera mengganti calon narasumber tersebut demi menjaga netralitas acara tanpa merinci bukti." },
      { id: "d", text: "Mengusulkan kepada panitia agar surat kerangka acuan narasumber menambahkan catatan larangan membahas isu sensitif." },
      { id: "e", text: "Mempercayakan penilaian kelayakan rekam jejak pembicara sepenuhnya kepada bidang pembinaan pegawai selaku pengusul." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Melakukan deteksi dini berbasis data objektif, memberikan alternatif narasumber moderat berwawasan kebangsaan, dan mendorong prosedur kurasi jangka panjang. Poin 4 (C): Mencegah infiltrasi paham intoleran, namun kurang transparan dalam bukti dan belum memperbaiki tata kelola kurasi. Poin 3 (D): Membatasi topik lewat KAK bersifat normatif tetapi tetap memberi panggung resmi pada sosok intoleran. Poin 2 (A): Menunda seluruh agenda secara sepihak tidak proporsional dan memicu resistensi panitia. Poin 1 (E): Melepas tanggung jawab verifikasi kepada pengusul tanpa eskalasi temuan.",
  },
  {
    id: "cpns26_tkp_rad_23",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Stigma Negatif terhadap Warga Eks Narapidana Terorisme",
    question:
      "Di wilayah binaan instansi Anda, seorang warga eks narapidana terorisme yang telah menyelesaikan program deradikalisasi resmi dan berikrar setia kepada NKRI datang mengurus izin usaha mikro, namun beberapa warga sekitar memprotes agar berkasnya ditolak. Sikap Anda sebagai petugas pelayanan publik adalah:",
    options: [
      { id: "a", text: "Menunggu pemohon dan pengurus RT menyepakati suasana lingkungan terlebih dahulu sebelum berkas izin usaha diproses." },
      { id: "b", text: "Menangguhkan sementara proses pengajuan izin usaha tersebut hingga kondisi lingkungan sekitar dinilai benar-benar tenang." },
      { id: "c", text: "Melayani berkas objektif sesuai hukum, berkoordinasi dengan aparat untuk edukasi reintegrasi, dan menjaga keamanan." },
      { id: "d", text: "Tetap memproses berkas permohonan sesuai kelengkapan syarat hukum yang berlaku sambil menjaga ketertiban antrean di loket." },
      { id: "e", text: "Menjelaskan prosedur perizinan standar kepada perwakilan warga yang protes lalu mencatat keberatan mereka dalam laporan." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menegakkan hak warga yang telah menjalani reintegrasi resmi sesuai hukum sekaligus berkoordinasi lintas unsur mengedukasi masyarakat guna mencegah stigma dan residivisme. Poin 4 (D): Patuh aturan pelayanan non-diskriminatif, namun kurang proaktif meredam ketegangan sosial di sekitar loket. Poin 3 (E): Normatif menjelaskan prosedur dan mencatat keluhan tanpa langkah kolaboratif reintegrasi. Poin 2 (B): Penundaan sepihak mencederai kepastian hukum warga yang telah berikrar setia NKRI. Poin 1 (A): Menghindar dari mandat pelayanan negara dengan menyerahkan hak warga pada persetujuan pihak luar.",
  },
  {
    id: "cpns26_tkp_rad_24",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Ajakan Menghindari Lagu Kebangsaan di Acara Resmi",
    question:
      "Sebelum membuka forum koordinasi lintas instansi daerah, seorang rekan panitia berbisik agar sesi menyanyikan lagu Indonesia Raya dilewati saja karena menurutnya tidak penting dan dianggap bertentangan dengan pandangan sebagian rekannya. Respons terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mempercayakan susunan acara pembukaan kepada pembawa acara agar panitia tidak terlibat perbedaan pendapat." },
      { id: "b", text: "Mengusulkan ketua panitia mencabut tugas rekan tersebut sebelum tamu memasuki ruangan rapat koordinasi." },
      { id: "c", text: "Menunjukkan salinan pedoman keprotokolan acara resmi kepadanya lalu kembali mengurus daftar hadir peserta." },
      { id: "d", text: "Tetap memasukkan sesi Indonesia Raya sesuai protokol negara, lalu mengajak rekan berdialog tenang seusai acara soal ASN." },
      { id: "e", text: "Memastikan lagu Indonesia Raya tetap masuk susunan pembukaan sesuai protokol negara sampai seluruh acara selesai." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menjaga kehormatan lagu kebangsaan sesuai UU 24/2009 secara tertib, lalu melakukan pendekatan dialogis seusai acara untuk meluruskan pemahaman kebangsaan rekan. Poin 4 (E): Patuh protokol kenegaraan, tetapi melewatkan sinyal dini potensi penolakan simbol negara. Poin 3 (C): Normatif memperlihatkan aturan tertulis tanpa memastikan dialog pembinaan. Poin 2 (B): Pencabutan tugas mendadak secara reaktif berpotensi memicu keributan sebelum forum dimulai. Poin 1 (A): Menghindar dari ketegasan protokol negara dengan melemparkan keputusan ke pembawa acara.",
  },
  {
    id: "cpns26_tkp_rad_25",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Konflik Penggunaan Ruang Publik saat Hari Besar Keagamaan",
    question:
      "Dua kelompok masyarakat di kecamatan tempat Anda bertugas berselisih terkait jadwal penggunaan lapangan kecamatan untuk kegiatan keagamaan dan festival budaya pada akhir pekan yang sama, dan tensi mulai memanas di media sosial lokal. Langkah terbaik Anda sebagai aparatur wilayah adalah:",
    options: [
      { id: "a", text: "Mempersilakan kedua panitia warga berunding mandiri menentukan pembagian jadwal lapangan sebelum kecamatan mencatatnya." },
      { id: "b", text: "Menunda izin pemakaian lapangan pada akhir pekan tersebut bagi kedua kegiatan hingga situasi media sosial kembali kondusif." },
      { id: "c", text: "Mengizinkan kegiatan yang surat permohonannya tercatat lebih awal sambil meminta kelompok lain mencari lokasi terpisah." },
      { id: "d", text: "Menerbitkan surat pengaturan pembagian jam pemakaian lapangan kecamatan secara tertulis agar kedua acara tetap terlaksana." },
      { id: "e", text: "Memfasilitasi musyawarah tokoh kedua kelompok dan FKUB untuk pembagian jadwal adil, lalu merilis info resmi yang sejuk." },
    ],
    correct: "e",
    scores: { a: 1, b: 3, c: 2, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Mengedepankan musyawarah inklusif bersama tokoh kedua pihak dan FKUB untuk solusi jadwal adil serta komunikasi publik menyejukkan guna meredam tensi media sosial. Poin 4 (D): Berupaya memberi solusi bagi kedua pihak, namun keputusan administratif sepihak tanpa dialog rawan memicu keberatan. Poin 3 (B): Penundaan bersifat formal-hati-hati tetapi belum menyelesaikan gesekan antarwarga. Poin 2 (C): Kaku administratif tanpa mediasi berisiko memicu perasaan diperlakukan tidak adil. Poin 1 (A): Menghindar dari peran mediasi aparatur wilayah saat konflik mulai memanas.",
  },
  {
    id: "cpns26_tkp_rad_26",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penyebaran Hoaks Penculikan Bermuatan SARA di Lingkungan Kerja",
    question:
      "Beredar pesan suara anonim yang mengklaim adanya aksi penyerangan bermotif SARA di dekat kantor instansi sehingga beberapa pegawai panik dan ingin menyebarkannya ke grup warga sekitar. Tindakan paling tepat yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Meminta rekan menahan penyebaran, mengecek kebenaran ke polisi atau humas daerah, lalu membagikan klarifikasi faktual." },
      { id: "b", text: "Mengingatkan rekan sekantor agar tidak meneruskan pesan suara yang belum terverifikasi demi mencegah kepanikan warga." },
      { id: "c", text: "Menyarankan rekan memantau pembaruan berita dari media daring arus utama terlebih dahulu sebelum mengambil kesimpulan." },
      { id: "d", text: "Meminta koordinator ruangan menghentikan seluruh aktivitas luar gedung dan melarang pegawai membahas pesan suara tersebut." },
      { id: "e", text: "Berfokus menyelesaikan berkas kantor sambil mempercayakan pengecekan kabar tersebut kepada petugas keamanan gedung." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Memutus rantai kepanikan dan hoaks SARA secara aktif, melakukan verifikasi cepat ke otoritas resmi, dan menyebarkan klarifikasi faktual yang menenangkan. Poin 4 (B): Imbauan menahan penyebaran sudah tepat, tetapi belum menutup ketidakpastian lewat klarifikasi resmi. Poin 3 (C): Pasif menyarankan pemantauan media tanpa langkah verifikasi cepat ke pihak berwenang. Poin 2 (D): Pembatasan reaktif sepihak justru dapat menambah kepanikan di lingkungan kantor. Poin 1 (E): Menghindar dari tanggung jawab literasi krisis dengan menyerahkan sepenuhnya pada petugas luar unit.",
  },
  {
    id: "cpns26_tkp_rad_27",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pelibatan Pemuda Lokal dalam Moderasi Digital",
    question:
      "Anda mengelola program literasi masyarakat di dinas komunikasi daerah dan mendapati pelajar lokal kerap terpapar konten kebencian identitas melalui algoritma video pendek. Inisiatif terbaik yang dapat Anda usulkan adalah:",
    options: [
      { id: "a", text: "Mengusulkan kebijakan pembatasan ketat gawai di seluruh lingkungan sekolah daerah agar akses video pendek dapat dihentikan." },
      { id: "b", text: "Menggandeng sekolah, komunitas pemuda, dan tokoh lintas iman membuat lokakarya cek fakta serta konten kebinekaan." },
      { id: "c", text: "Menyusun materi infografis panduan literasi digital resmi untuk didistribusikan ke papan informasi seluruh sekolah binaan." },
      { id: "d", text: "Mengirimkan surat edaran imbauan pengawasan penggunaan internet bagi pelajar kepada kepala sekolah dan komite pendidikan." },
      { id: "e", text: "Menempatkan pengawasan konten media sosial pelajar sebagai tanggung jawab utama keluarga dan penyedia platform digital." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Strategi kolaboratif lintas unsur dan kontra-narasi kreatif bersama komunitas pemuda sangat efektif membangun ketahanan literasi digital generasi muda. Poin 4 (C): Ada inisiatif edukasi nyata, namun media satu arah kurang menjangkau pola interaksi video pendek pelajar. Poin 3 (D): Formal administratif melalui surat edaran tanpa program pendampingan kontekstual. Poin 2 (A): Kebijakan pelarangan sepihak kurang realistis dan tidak melatih daya pikir kritis pelajar. Poin 1 (E): Menghindar dari tanggung jawab dinas komunikasi dengan menyerahkan persoalan sepenuhnya pada pihak luar.",
  },
  {
    id: "cpns26_tkp_rad_28",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Sikap Saat Menerima Ucapan Merendahkan Keyakinan Sendiri",
    question:
      "Saat Anda sedang membantu seorang warga mengurus bantuan sosial, warga tersebut tiba-tiba melontarkan ucapan sinis yang merendahkan latar belakang keyakinan Anda karena ia sedang kesal antreannya lama. Sikap profesional paling tepat yang Anda tunjukkan adalah:",
    options: [
      { id: "a", text: "Meminta petugas lain menggantikan pelayanan berkas warga tersebut agar Anda tidak perlu lagi berhadapan langsung dengannya." },
      { id: "b", text: "Menunda pemrosesan berkas warga itu hingga ia bersedia menyampaikan permintaan maaf atas ucapannya terhadap keyakinan Anda." },
      { id: "c", text: "Tetap tenang, menuntaskan berkasnya adil sesuai SOP, lalu menjelaskan sopan bahwa semua warga dilayani setara." },
      { id: "d", text: "Menyelesaikan pemeriksaan berkas bantuan sosialnya sesuai alur antrean tanpa memberikan tanggapan atas ucapan sinis tersebut." },
      { id: "e", text: "Menunjukkan papan standar etika pengunjung loket kepadanya lalu mencatat kejadian tersebut pada buku harian pelayanan." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menampilkan kematangan emosi, profesionalisme layanan tanpa diskriminasi, dan keteladanan moderasi yang meredam sentimen SARA secara bermartabat. Poin 4 (D): Tetap profesional melayani sesuai SOP, tetapi melewatkan kesempatan edukasi sopan tentang kesetaraan layanan. Poin 3 (E): Cenderung kaku formal dan pasif meredakan ketegangan emosi pemohon. Poin 2 (B): Menahan hak layanan publik secara reaktif bertentangan dengan kewajiban netralitas ASN. Poin 1 (A): Menghindar dari profesionalisme pelayanan langsung dengan melimpahkan pemohon kepada petugas lain.",
  },
  {
    id: "cpns26_tkp_rad_29",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Kerja Sama dengan Mitra Lintas Budaya",
    question:
      "Instansi Anda menjalin kemitraan pelatihan pemberdayaan ekonomi dengan lembaga sosial yang pengurusnya berasal dari beragam latar belakang agama dan daerah. Seorang rekan mengusulkan agar kerja sama dibatalkan saja karena khawatir terjadi perbedaan nilai. Tanggapan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mempercayakan evaluasi kemitraan tersebut pada bagian kerja sama tanpa memberi pandangan dalam diskusi unit." },
      { id: "b", text: "Menegur rekan agar tidak mengomentari kemitraan karena penetapan mitra merupakan kewenangan pimpinan unit." },
      { id: "c", text: "Menyarankan rekan memeriksa berkas profil legalitas mitra sosial tersebut untuk memperoleh gambaran kinerjanya." },
      { id: "d", text: "Menjelaskan kemitraan dinilai dari legalitas serta manfaat warga, lalu mengajak rekan berkolaborasi dalam bingkai kebinekaan." },
      { id: "e", text: "Tetap mendukung kelanjutan program pelatihan sambil mengusulkan pembagian peran supaya seluruh staf merasa nyaman." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Meluruskan cara pandang rekan berbasis legalitas, akuntabilitas, dan manfaat publik, sekaligus mendorong kolaborasi inklusif sesuai Bhinneka Tunggal Ika. Poin 4 (E): Menjaga kelanjutan kemitraan dengan niat baik, tetapi belum mengedukasi rekan agar keluar dari prasangka identitas. Poin 3 (C): Normatif merujuk dokumen tanpa dialog nilai kebinekaan. Poin 2 (B): Membungkam ruang diskusi rekan secara defensif tanpa meluruskan substansi prasangkanya. Poin 1 (A): Menghindar dari peran menjaga kolaborasi inklusif dengan menyerahkannya sepenuhnya ke bagian lain.",
  },
  {
    id: "cpns26_tkp_rad_30",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pengawasan Konten Papan Pengumuman & Kanal Internal",
    question:
      "Anda ditunjuk menjadi admin portal intranet pegawai dan menemukan sebuah artikel kiriman unit tertentu yang menyisipkan kalimat merendahkan sistem demokrasi Pancasila serta menganjurkan pegawai tidak percaya kepada konstitusi. Langkah terbaik yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Menganggap substansi artikel sebagai tanggung jawab penuh unit pengirim karena admin portal fokus pada aspek teknis." },
      { id: "b", text: "Menyunting langsung bagian kalimat bermasalah secara sepihak lalu menayangkan artikel agar jadwal publikasi portal tetap rapi." },
      { id: "c", text: "Menunda publikasi naskah dalam antrean draf sambil menunggu jadwal rapat redaksi bulanan guna memperoleh arahan resmi." },
      { id: "d", text: "Mengembalikan naskah kepada penulis disertai catatan penolakan tertulis bahwa isinya belum sesuai kebijakan redaksi portal." },
      { id: "e", text: "Menahan penayangan, mendokumentasikan bukti, melapor ke pimpinan untuk pembinaan, dan memperjelas pedoman Pancasila." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Mencegah penyebaran narasi anti-Pancasila di kanal internal negara, mengamankan bukti untuk pembinaan berjenjang, dan memperkuat standar editorial kelembagaan. Poin 4 (D): Menahan konten dan memberi catatan koreksi sudah tepat, namun belum mengaktifkan pembinaan kepegawaian atas indikasi paparan ideologis. Poin 3 (C): Terlalu pasif menunggu rapat rutin untuk isu serius kesetiaan konstitusi. Poin 2 (B): Mengubah naskah sepihak menutupi temuan sehingga penulis tidak mendapat pembinaan. Poin 1 (A): Melepas tanggung jawab kurasi kanal resmi negara pada pihak pengirim.",
  },
  {
    id: "cpns26_tkp_rad_31",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pembagian Tugas Saat Perayaan Hari Besar Agama Lain",
    question:
      "Menjelang hari besar keagamaan yang dirayakan beberapa rekan di unit layanan Anda, jadwal piket layanan publik masih memerlukan petugas jaga pada hari cuti bersama. Sikap paling tepat yang mencerminkan toleransi dan soliditas ASN adalah:",
    options: [
      { id: "a", text: "Sukarela menawarkan diri mengisi piket agar rekan dapat beribadah tenang, lalu menyepakati rotasi adil sepanjang tahun." },
      { id: "b", text: "Mengikuti penugasan jadwal piket yang ditetapkan koordinator unit secara profesional demi kelancaran layanan masyarakat." },
      { id: "c", text: "Menyepakati penggantian jadwal piket jika terdapat kompensasi penukaran hari libur tambahan yang disetujui secara tertulis." },
      { id: "d", text: "Menyarankan pembagian jadwal piket tetap mengikuti urutan abjad daftar pegawai agar pembagiannya terukur secara formal." },
      { id: "e", text: "Menunggu penyusunan daftar petugas jaga hari raya ditetapkan sepenuhnya oleh koordinator layanan tanpa memberi usulan." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 2, d: 3, e: 1 },
    discussion:
      "Poin 5 (A): Menginisiasi solidaritas lintas iman secara tulus sekaligus membangun mekanisme rotasi piket yang adil bagi seluruh pegawai sepanjang tahun. Poin 4 (B): Kooperatif dan patuh aturan, tetapi belum menunjukkan inisiatif empati aktif. Poin 3 (D): Kaku formal mengikuti urutan administratif tanpa mempertimbangkan momentum ibadah rekan. Poin 2 (C): Bersikap transaksional dalam semangat toleransi kerja tim. Poin 1 (E): Pasif menghindar dari kepekaan sosial dan menyerahkan seluruh pengaturan tanpa kepedulian tim.",
  },
  {
    id: "cpns26_tkp_rad_32",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Merespons Ajakan Donasi untuk Kelompok Terlarang",
    question:
      "Seorang kenalan mengirimkan tautan penggalangan dana berkedok bantuan kemanusiaan ke beberapa pegawai, namun saat Anda cek ternyata rekening tujuan dikelola oleh organisasi yang telah resmi dilarang pemerintah karena terafiliasi jaringan ekstremisme. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menempatkan verifikasi legalitas tautan tersebut sebagai pertimbangan masing-masing penerima karena memakai dana pribadi." },
      { id: "b", text: "Menolak donasi, mengingatkan rekan agar menyalurkan lewat lembaga resmi, serta melaporkan tautan itu ke saluran resmi." },
      { id: "c", text: "Menolak ajakan donasi tersebut dan menyarankan kenalan memakai lembaga kemanusiaan resmi tanpa mengabari rekan kantor." },
      { id: "d", text: "Menghapus pesan tersebut lalu mengedarkan tautan daftar lembaga filantropi resmi di grup tanpa menyebut kasus tautan itu." },
      { id: "e", text: "Meminta admin grup kantor memblokir semua jenis informasi penggalangan dana sosial agar pegawai terhindar dari risiko." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 4, d: 3, e: 2 },
    discussion:
      "Poin 5 (B): Melindungi diri dan rekan dari risiko pendanaan jaringan terlarang, mengarahkan filantropi ke lembaga akuntabel, dan melapor ke saluran pengawasan/otoritas resmi. Poin 4 (C): Sikap pribadi tegas dan memberi masukan ke pengirim, tetapi rekan lain yang menerima tautan tetap berisiko tertipu. Poin 3 (D): Normatif umum tanpa memperingatkan ancaman spesifik maupun melapor. Poin 2 (E): Pelarangan total penggalangan sosial secara defensif mengorbankan kepedulian sah warga kantor. Poin 1 (A): Menghindar dari kewaspadaan pencegahan pendanaan ekstremisme di lingkungan kerja.",
  },
  {
    id: "cpns26_tkp_rad_33",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Stereotip Daerah dalam Penilaian Usulan Program",
    question:
      "Dalam rapat pembahasan program bantuan desa, seorang peserta rapat menyepelekan usulan dari desa wilayah timur dengan komentar stereotip bahwa warganya dianggap sulit diajak maju. Sikap terbaik Anda dalam rapat tersebut adalah:",
    options: [
      { id: "a", text: "Memfokuskan telaah pribadi pada berkas wilayah tugas sambil mempercayakan penertiban komentar rapat pada pimpinan sidang." },
      { id: "b", text: "Mencatat poin perdebatan tersebut dalam resume rapat tanpa menanggapi pernyataan stereotip agar jadwal sidang tepat waktu." },
      { id: "c", text: "Meluruskan sopan berbasis data capaian bahwa tiap daerah setara, lalu mengajak penilaian murni dari kelayakan teknis." },
      { id: "d", text: "Tetap memberi nilai objektif sesuai indikator teknis pada lembar pribadi sambil mengusulkan bobot evaluasi tertulis yang ketat." },
      { id: "e", text: "Menyela keras pembicara tersebut dan meminta panitia menghapus seluruh catatannya dari pembahasan karena dinilai bias." },
    ],
    correct: "c",
    scores: { a: 1, b: 3, c: 5, d: 4, e: 2 },
    discussion:
      "Poin 5 (C): Berani meluruskan stereotip kedaerahan secara elegan berbasis data objektif dan mengembalikan forum pada asas keadilan pembangunan seluruh wilayah NKRI. Poin 4 (D): Objektif dalam penilaian pribadi, namun belum meluruskan bias yang dapat memengaruhi peserta rapat lain. Poin 3 (B): Formal administratif tetapi membiarkan stigma antarwilayah tidak dikoreksi. Poin 2 (E): Reaktif emosional sehingga memperuncing konflik antarpeserta rapat. Poin 1 (A): Menghindar dari peran menjaga keadilan antardaerah dengan menyerahkan sepenuhnya pada pimpinan sidang.",
  },
  {
    id: "cpns26_tkp_rad_34",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Rekan Baru Terpapar Konten Konspirasi Anti-Pemerintah",
    question:
      "Seorang CPNS baru di ruangan Anda sering menonton video teori konspirasi yang menuduh seluruh program pemerintah termasuk vaksinasi dan sensus penduduk sebagai agenda jahat, lalu mulai ragu menjalankan tugas pendataan lapangan. Sikap terbaik Anda sebagai senior adalah:",
    options: [
      { id: "a", text: "Mengusulkan penarikan nama CPNS baru tersebut dari tim lapangan agar target pendataan unit tidak terhambat." },
      { id: "b", text: "Memfokuskan waktu pada target tim sambil menunggu mentor pelatihan dasar membina adaptasi sikap kerjanya." },
      { id: "c", text: "Mengirimkan pedoman teknis sensus serta vaksinasi kepadanya agar ia membaca ulang dasar hukum program negara." },
      { id: "d", text: "Mengajak diskusi santai berbasis data manfaat program, mendampingi di lapangan, dan melapor ke pembina bila perlu." },
      { id: "e", text: "Menyampaikan laporan tertulis mengenai keraguan tugasnya kepada pembina unit untuk pengarahan kedinasan." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Memadukan pembinaan persuasif berbasis fakta lapangan, pendampingan langsung sebagai senior, dan eskalasi proporsional ke pembina jika hambatan berlanjut. Poin 4 (E): Koordinasi pengawasan kepada pembina sudah benar, namun kurang langkah dialog dan pendampingan praktis awal. Poin 3 (C): Normatif memberikan dokumen regulasi tanpa membantu membongkar keraguan konspiratifnya. Poin 2 (A): Menyingkirkan pegawai dari tugas lapangan secara defensif menghambat pembinaan dan memperdalam isolasi. Poin 1 (B): Melepas peran pembinaan rekan sejawat dan menyerahkan sepenuhnya ke pihak luar unit.",
  },
  {
    id: "cpns26_tkp_rad_35",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Etika Menyikapi Perbedaan Tradisi Lokal saat Dinas Luar",
    question:
      "Saat bertugas menyosialisasikan program pemerintah di sebuah kabupaten dengan tradisi adat yang kuat, seorang anggota tim Anda mencela ritual penyambutan adat setempat sebagai hal kuno di hadapan panitia daerah. Tindakan cepat terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mempercayakan klarifikasi kesalahpahaman budaya tersebut kepada panitia daerah agar agenda sosialisasi segera dimulai." },
      { id: "b", text: "Meminta anggota tim tersebut segera keluar dari barisan penyambutan untuk menghindari pembicaraan panjang di lokasi acara." },
      { id: "c", text: "Mengalihkan perhatian panitia menuju meja registrasi acara sambil menyarankan seluruh tim mengikuti susunan agenda resmi." },
      { id: "d", text: "Menyampaikan penghargaan hangat kepada tokoh adat atas sambutan daerahnya agar suasana kembali cair sebelum sesi dimulai." },
      { id: "e", text: "Segera mengapresiasi kearifan lokal panitia demi harmoni, lalu menegur rekan secara pribadi soal etika menghormati adat." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Langsung memulihkan kehormatan dan kepercayaan tokoh adat secara santun serta membina rekan secara personal tentang peran ASN sebagai perekat keberagaman budaya. Poin 4 (D): Berhasil mencairkan suasana di lokasi, namun melewatkan pembinaan rekan agar tidak mengulang kesalahan. Poin 3 (C): Formal mengalihkan agenda tanpa memulihkan rasa hormat terhadap tradisi tuan rumah. Poin 2 (B): Reaktif menyingkirkan rekan di depan tuan rumah justru menciptakan suasana canggung. Poin 1 (A): Menghindar dari tanggung jawab tim dengan menyerahkan klarifikasi pada panitia setempat.",
  },
  {
    id: "cpns26_tkp_rad_36",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Menggunakan Fasilitas Bersama Lintas Kelompok",
    question:
      "Di ruang makan kantor, sekelompok kecil pegawai mulai menempelkan catatan buatan sendiri yang membatasi penggunaan peralatan makan tertentu hanya bagi kelompok mereka dengan alasan perbedaan keyakinan secara berlebihan, sehingga menimbulkan rasa tersinggung pegawai lain. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengusulkan penertiban ruang bersama ke pengelola, membuka dialog empatik, dan menerapkan standar higienis inklusif." },
      { id: "b", text: "Melaporkan keberadaan catatan pembatasan sepihak tersebut kepada bagian umum agar segera ditertibkan sesuai aturan kantor." },
      { id: "c", text: "Langsung melepas catatan itu dan memasang larangan keras menempel pengumuman pribadi di seluruh dinding ruang makan." },
      { id: "d", text: "Menyarankan setiap pegawai membawa perlengkapan makan pribadi sementara waktu sambil menunggu kebijakan resmi bagian umum." },
      { id: "e", text: "Mengandalkan petugas pantry mengatur peralatan makan kantor agar persoalan tidak meluas ke dinamika kerja unit." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 2, d: 3, e: 1 },
    discussion:
      "Poin 5 (A): Menyelesaikan gesekan secara sistemik melalui pengelola fasilitas, membangun dialog empatik lintas pihak, dan menghadirkan standar higienis bersama tanpa eksklusivisme. Poin 4 (B): Tertib prosedural lewat bagian umum, namun belum memulihkan keharmonisan antarkelompok pegawai. Poin 3 (D): Kompromi normatif yang menghindari penyelesaian akar sikap eksklusif. Poin 2 (C): Tindakan sepihak yang kaku berisiko memicu reaksi defensif dan memperuncing ketegangan. Poin 1 (E): Menghindar dari peran menjaga harmoni kantor dengan menyerahkannya pada petugas non-struktural.",
  },
  {
    id: "cpns26_tkp_rad_37",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Konten Ekstremisme di Grup Alumni Pelatihan ASN",
    question:
      "Di grup pesan alumni pelatihan dasar CPNS yang beranggotakan ratusan ASN muda lintas kementerian, seseorang mengirimkan tautan artikel yang menghasut kebencian terhadap pemerintah sah dan menyerukan pembangkangan aturan negara. Sebagai anggota grup, sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Membagikan salinan kode etik komunikasi ASN di grup secara umum lalu menonaktifkan notifikasi agar tidak terganggu." },
      { id: "b", text: "Mengingatkan tenang soal sumpah ASN dan Pancasila di grup, lalu meminta admin menertibkan konten provokatif tersebut." },
      { id: "c", text: "Menghubungi admin grup melalui pesan pribadi agar tautan segera ditarik demi menjaga ketertiban komunikasi alumni." },
      { id: "d", text: "Mengusulkan grup alumni dibekukan sementara dan membatasi hak kirim pesan hanya untuk pengurus guna mencegah provokasi." },
      { id: "e", text: "Menganggap penertiban tautan grup sebagai tanggung jawab pengelola karena peserta berasal dari lintas instansi." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 4, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Memberikan kontra-narasi kebangsaan yang sejuk langsung di ruang grup agar ratusan ASN muda tidak terpengaruh, sekaligus mengaktifkan moderasi admin secara tertib. Poin 4 (C): Koordinasi ke admin sudah baik, tetapi ruang grup belum mendapat pelurusan nilai secara kolektif. Poin 3 (A): Formal membagikan kode etik namun langsung menarik diri secara pasif. Poin 2 (D): Membekukan komunikasi seluruh alumni secara sepihak berlebihan dan tidak menyentuh substansi pembinaan. Poin 1 (E): Menghindar dari tanggung jawab kebangsaan ASN dengan menyerahkan sepenuhnya pada pihak lain.",
  },
  {
    id: "cpns26_tkp_rad_38",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Menyikapi Perbedaan Pendapat dalam Forum Kebijakan Publik",
    question:
      "Dalam rapat dengar pendapat bersama masyarakat, seorang perwakilan warga mengkritik keras kebijakan instansi Anda dengan nada tinggi. Beberapa rekan mulai melabeli warga tersebut sebagai kelompok radikal tanpa dasar bukti. Tindakan paling bijak Anda adalah:",
    options: [
      { id: "a", text: "Memfokuskan diri menyimak catatan rapat sambil mengandalkan humas menilai sikap perwakilan warga setempat." },
      { id: "b", text: "Mengusulkan moderator menyudahi tanggapan warga tersebut agar suasana forum rapat tidak memicu polemik." },
      { id: "c", text: "Membedakan secara objektif kritik demokratis dan radikalisme, menyimak aspirasi warga, serta meluruskan stigma rekan." },
      { id: "d", text: "Tetap mencatat masukan warga secara objektif dalam notulen rapat untuk bahan evaluasi kebijakan pimpinan." },
      { id: "e", text: "Mengingatkan peserta rapat mengenai tata tertib penyampaian pendapat agar jalannya forum tetap kondusif." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menunjukkan kematangan konstitusional membedakan kritik demokratis yang sah dari radikalisme, mendengarkan warga secara objektif, dan mencegah stigmatisasi gegabah oleh rekan. Poin 4 (D): Profesional dalam pencatatan aspirasi warga, tetapi belum meluruskan pelabelan keliru di antara rekan. Poin 3 (E): Normatif mengingatkan tata tertib tanpa mengatasi stigma terhadap warga. Poin 2 (B): Memotong ruang aspirasi warga secara defensif justru merusak kepercayaan publik. Poin 1 (A): Menghindar dari prinsip demokrasi Pancasila dengan menyerahkan persoalan pada unit lain.",
  },
  {
    id: "cpns26_tkp_rad_39",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Kolaborasi Sosial Bersama Komunitas Lintas Agama",
    question:
      "Saat terjadi bencana banjir di wilayah kerja instansi Anda, relawan dari berbagai organisasi keagamaan dan komunitas adat turut membuka dapur umum bersama. Seorang staf mengusulkan agar penyaluran bantuan instansi hanya bekerja sama dengan satu kelompok tertentu yang seiman dengannya. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mendelegasikan penentuan mitra distribusi dapur umum kepada koordinator posko desa agar instansi tidak berdebat." },
      { id: "b", text: "Mengalihkan penyaluran bantuan melalui tim internal kantor secara terpisah agar tidak perlu memilih mitra komunitas mana pun." },
      { id: "c", text: "Meminta seluruh relawan mengajukan proposal tertulis ke posko instansi sebagai syarat standar sebelum menerima dukungan." },
      { id: "d", text: "Menegaskan misi bencana bersifat kemanusiaan non-diskriminatif, lalu mengoordinasikan bantuan merata bersama semua relawan." },
      { id: "e", text: "Tetap menyalurkan logistik merata ke seluruh dapur umum lintas komunitas sesuai data kebutuhan posko tanpa membatasi mitra." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menjadikan nilai kemanusiaan yang adil dan beradab sebagai prinsip utama, meluruskan pandangan staf, dan membangun kolaborasi merata bersama seluruh relawan lintas kelompok. Poin 4 (E): Distribusi logistik sudah adil, namun melewatkan momen pembinaan prinsip non-diskriminasi kepada staf. Poin 3 (C): Prosedur administratif formal yang lamban di situasi tanggap darurat. Poin 2 (B): Bekerja terpisah secara defensif melemahkan sinergi kemanusiaan lintas iman. Poin 1 (A): Menghindar dari tanggung jawab koordinasi kemanusiaan dengan menyerahkan seluruhnya pada pihak luar.",
  },
  {
    id: "cpns26_tkp_rad_40",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Komitmen Pancasila dalam Kegiatan Pembinaan Pegawai",
    question:
      "Instansi Anda diminta merancang kegiatan penguatan wawasan kebangsaan tahunan bagi pegawai agar tidak sekadar menjadi ceramah satu arah yang cepat dilupakan. Gagasan paling efektif yang Anda tawarkan adalah:",
    options: [
      { id: "a", text: "Mendelegasikan format pembinaan wawasan kebangsaan kepada tiap kepala subbagian sesuai ritme kerja unitnya." },
      { id: "b", text: "Mewajibkan seluruh pegawai mengikuti evaluasi tes daring tertutup disertai penandatanganan pakta komitmen setiap semester." },
      { id: "c", text: "Menyusun jadwal seminar berkala dengan narasumber ahli regulasi yang dilengkapi sesi tanya jawab terstruktur di akhir." },
      { id: "d", text: "Menyediakan modul pembelajaran mandiri dan kuis studi kasus kebangsaan di portal intranet agar dapat diakses fleksibel." },
      { id: "e", text: "Merancang lokakarya studi kasus layanan inklusif, dialog lintas budaya, dan aksi sosial kolaboratif berbasis nilai Pancasila." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Membumikan Pancasila secara kontekstual melalui lokakarya studi kasus kerja nyata, dialog lintas budaya, dan aksi sosial kolaboratif yang membentuk ketahanan ideologi pegawai. Poin 4 (D): Modul studi kasus daring cukup adaptif, tetapi minim interaksi kolaboratif langsung. Poin 3 (C): Formal dan terstruktur namun masih didominasi pola ceramah konvensional. Poin 2 (B): Pendekatan pengawasan kaku yang fokus pada kepatuhan administratif semata. Poin 1 (A): Melepas tanggung jawab desain program instansi dan menyerahkannya tanpa kerangka terukur.",
  },
];

export const CPNS_TKP_ANTIRADIKALISME_QUESTIONS: QuestionItem[] = [
  ...CPNS_TKP_ANTIRADIKALISME_BASE,
  ...CPNS_TKP_ANTIRADIKALISME_EXPANSION,
];
