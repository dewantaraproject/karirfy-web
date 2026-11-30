import type { QuestionItem } from "../../types";
import { CPNS_TKP_ANTIRADIKALISME_EXPANSION } from "./cpnsTkpAntiRadikalismeExpansion";

/**
 * Bank soal terverifikasi TKP Anti-Radikalisme (75 soal berbobot skala 1-5).
 * Rubrik pembobotan konsisten:
 * 5 = Proaktif, edukatif/dialogis, konstitusional, berpegang pada Pancasila & prosedur resmi instansi.
 * 4 = Tepat secara aturan/eskalasi resmi, namun kurang langkah dialog atau pencegahan aktif.
 * 3 = Netral/pasif atau sekadar menjaga jarak tanpa upaya perbaikan.
 * 2 = Reaktif, emosional, atau memperkeruh suasana secara terbuka.
 * 1 = Mendukung, menyebarkan, atau membiarkan perilaku intoleran/radikal melanggar kode etik ASN.
 */
const CPNS_TKP_ANTIRADIKALISME_BASE: QuestionItem[] = [
  {
    id: "cpns26_tkp_rad_01",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Hoaks SARA di Grup Kerja",
    question:
      "Seorang rekan kerja membagikan pesan berantai berisi ujaran kebencian terhadap kelompok agama tertentu di grup WhatsApp resmi bidang Anda dan mengajak anggota grup memboikot kegiatan lintas iman kelurahan. Sikap paling tepat yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Menegur secara santun di grup agar fokus pada urusan dinas, meluruskan dengan prinsip kebinekaan, lalu mengingatkan secara personal serta melapor ke atasan bila berulang." },
      { id: "b", text: "Langsung melaporkan tangkapan layar tersebut ke atasan tanpa menegur di grup." },
      { id: "c", text: "Memilih diam dan mematikan notifikasi grup agar tidak terlibat perdebatan." },
      { id: "d", text: "Membalas dengan sindiran keras di grup agar rekan tersebut merasa malu di depan semua orang." },
      { id: "e", text: "Ikut meneruskan pesan tersebut ke grup keluarga karena merasa isinya perlu diketahui." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menghentikan penyebaran ujaran kebencian di kanal dinas secara santun, meluruskan berdasarkan nilai kebinekaan, menindaklanjuti secara personal, dan tetap menyiapkan eskalasi resmi bila berulang. Poin 4 (B): Eskalasi resmi sudah benar, namun belum menghentikan dampak langsung di grup. Poin 3 (C): Pasif membiarkan narasi kebencian beredar di ruang dinas. Poin 2 (D): Konfrontasi emosional justru memicu polarisasi tim. Poin 1 (E): Ikut menyebarkan konten intoleran melanggar kode etik ASN.",
  },
  {
    id: "cpns26_tkp_rad_02",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Simbol Negara",
    question:
      "Dalam persiapan upacara hari besar nasional di instansi, seorang rekan kerja baru menyatakan enggan mengikuti upacara dan menghormat bendera karena menganggap simbol negara bertentangan dengan keyakinan kelompoknya. Sebagai rekan satu tim, tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengucilkannya dari pergaulan kantor agar ia sadar dengan sendirinya." },
      { id: "b", text: "Mengajaknya berdialog secara tenang tentang makna penghormatan bendera sebagai simbol persatuan dan kewajiban ASN, serta melibatkan atasan/pembina kepegawaian jika ia tetap menolak." },
      { id: "c", text: "Mencatat ketidakhadirannya lalu langsung menyerahkan laporan ke bagian kepegawaian." },
      { id: "d", text: "Membiarkannya tidak ikut upacara karena itu urusan pribadi masing-masing." },
      { id: "e", text: "Menyetujui pendapatnya dan ikut mengusulkan penghapusan upacara rutin kantor." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Mengedepankan pendekatan dialogis-edukatif tentang nilai kebangsaan sekaligus menjaga kepatuhan aturan ASN dengan melibatkan pembina kepegawaian jika penolakan berlanjut. Poin 4 (C): Patuh prosedur pelaporan, tetapi melewatkan upaya pembinaan persuasif awal. Poin 3 (D): Sikap permisif terhadap penolakan simbol negara oleh ASN. Poin 2 (A): Pengucilan berisiko mendorong individu makin eksklusif/teradikalisasi. Poin 1 (E): Ikut menolak simbol negara melanggar sumpah janji ASN.",
  },
  {
    id: "cpns26_tkp_rad_03",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Diskriminasi Layanan Publik",
    question:
      "Saat bertugas di loket pelayanan terpadu, Anda melihat rekan petugas sengaja memperlambat berkas seorang pemohon yang berasal dari etnis minoritas sambil melontarkan komentar merendahkan secara pelan. Tindakan paling tepat yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Membiarkan saja karena setiap petugas memiliki meja pelayanan masing-masing." },
      { id: "b", text: "Menegur rekan tersebut dengan suara keras di depan antrean pemohon." },
      { id: "c", text: "Segera membantu memastikan layanan pemohon berjalan setara sesuai SOP, lalu menegur rekan secara pribadi dan melaporkan kejadian ke koordinator loket untuk pembinaan." },
      { id: "d", text: "Melaporkan perilaku rekan kepada koordinator loket pada akhir jam kerja." },
      { id: "e", text: "Ikut menertawakan komentar rekan agar suasana loket tetap akrab." },
    ],
    correct: "c",
    scores: { a: 3, b: 2, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Langsung melindungi hak pemohon agar menerima pelayanan setara tanpa diskriminasi, menjaga marwah layanan publik di depan warga, lalu melakukan teguran personal dan pelaporan resmi. Poin 4 (D): Pelaporan sudah benar, namun pemohon telanjur dirugikan saat kejadian. Poin 3 (A): Membiarkan diskriminasi terjadi di depan mata. Poin 2 (B): Memarahi rekan di hadapan antrean warga merusak ketertiban layanan. Poin 1 (E): Ikut serta dalam perilaku diskriminatif.",
  },
  {
    id: "cpns26_tkp_rad_04",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Kajian Tertutup Bernada Intoleran",
    question:
      "Anda diundang menghadiri diskusi rutin di luar kantor oleh rekan satu unit. Di tengah pertemuan, pembicara mulai menjelekkan dasar negara Pancasila dan menyarankan peserta memandang pemerintah sebagai pihak yang harus dilawan. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Tetap mengikuti sampai selesai dan mendaftar menjadi panitia pertemuan berikutnya." },
      { id: "b", text: "Berdiri dan berdebat keras dengan seluruh hadirin hingga suasana ricuh." },
      { id: "c", text: "Diam mengikuti sampai acara usai lalu pulang tanpa mengambil sikap apa pun." },
      { id: "d", text: "Meninggalkan forum secara tertib, menjelaskan sikap berpegang pada Pancasila kepada rekan yang mengundang, dan melaporkan indikasi penyebaran paham anti-Pancasila di lingkungan kerja kepada pimpinan." },
      { id: "e", text: "Segera pulang diam-diam dan menghindari komunikasi dengan rekan tersebut seterusnya." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Tegas menolak paham anti-Pancasila secara tertib, mengedukasi rekan yang mengundang, dan melakukan mitigasi kelembagaan lewat laporan resmi kepada pimpinan agar pegawai lain tidak terpapar. Poin 4 (E): Menyelamatkan diri sendiri, tetapi tidak mencegah penyebaran ke pegawai lain. Poin 3 (C): Pasif tetap berada di forum tanpa kejelasan sikap. Poin 2 (B): Memicu kericuhan yang membahayakan keselamatan diri. Poin 1 (A): Terlibat aktif dalam forum anti-Pancasila.",
  },
  {
    id: "cpns26_tkp_rad_05",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Konten Ekstremisme di Media Sosial",
    question:
      "Anda melihat seorang pegawai di instansi Anda secara terbuka mengunggah konten yang membenarkan aksi kekerasan bermotif ideologi di akun media sosial yang mencantumkan identitas instansi. Langkah paling tepat yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Menyukai unggahan tersebut sebagai bentuk solidaritas sesama pegawai." },
      { id: "b", text: "Menyebarkan tangkapan layar ke kolom komentar akun publik agar ia segera viral dan dipecat." },
      { id: "c", text: "Mengabaikannya karena media sosial adalah ruang kebebasan berekspresi pribadi." },
      { id: "d", text: "Mengingatkannya lewat pesan pribadi bahwa unggahan itu membahayakan dirinya." },
      { id: "e", text: "Mengamankan bukti tangkapan layar, mengingatkannya secara tegas namun sopan untuk menghapus konten tersebut, dan melaporkannya melalui saluran pengawasan kepegawaian/atasan resmi." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Mendokumentasikan bukti secara tertib, meminta penghentian penyebaran konten kekerasan, dan melaporkannya ke saluran pengawasan resmi karena dukungan terhadap kekerasan ideologis mengancam keamanan dan mencoreng institusi. Poin 4 (D): Peringatan pribadi baik, tetapi ancaman ekstremisme kekerasan tetap perlu penanganan kelembagaan. Poin 3 (C): Kebebasan berekspresi tidak mencakup pembenaran kekerasan. Poin 2 (B): Memviralkan secara liar berpotensi memperluas jangkauan propaganda kekerasan. Poin 1 (A): Mendukung propaganda kekerasan.",
  },
  {
    id: "cpns26_tkp_rad_06",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Kepemimpinan Berbeda Latar Belakang",
    question:
      "Instansi Anda baru saja melantik kepala bidang baru yang memiliki latar belakang agama dan suku berbeda dari mayoritas pegawai. Beberapa staf mengajak Anda membuat petisi menolak penempatan beliau dengan alasan 'tidak sejalan secara identitas'. Sikap Anda adalah:",
    options: [
      { id: "a", text: "Menolak ajakan tersebut, menegaskan bahwa penempatan ASN berdasarkan sistem merit dan kompetensi, serta mengajak rekan bekerja sama secara profesional." },
      { id: "b", text: "Menolak menandatangani petisi tersebut tetapi tidak berkomentar apa-apa kepada rekan lain." },
      { id: "c", text: "Mengatakan masih mempertimbangkan petisi agar tidak dimusuhi rekan kerja." },
      { id: "d", text: "Memarahi para penggagas petisi di ruang rapat hingga terjadi pertengkaran." },
      { id: "e", text: "Ikut menandatangani petisi demi menjaga kekompakan kelompok mayoritas." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Tegas menolak diskriminasi berbasis identitas, mengedukasi tim mengenai sistem merit ASN, dan aktif membangun iklim kerja inklusif. Poin 4 (B): Sikap pribadi sudah tepat, namun belum membantu meredam sentimen intoleran di tim. Poin 3 (C): Ragu-ragu terhadap isu diskriminasi mendasar. Poin 2 (D): Reaktif emosional memperuncing konflik. Poin 1 (E): Mendukung penolakan pejabat berdasarkan SARA.",
  },
  {
    id: "cpns26_tkp_rad_07",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Literasi Digital Warga Desa",
    question:
      "Saat Anda ditugaskan mendampingi sosialisasi program pemerintah di sebuah kecamatan, beredar rumor hoaks bahwa program vaksinasi dan bantuan digital tersebut adalah agenda tersembunyi untuk merusak akidah warga sehingga warga mulai terprovokasi. Tindakan paling efektif Anda adalah:",
    options: [
      { id: "a", text: "Menyuruh warga tidak usah percaya berita tanpa menjelaskan fakta medis dan teknisnya." },
      { id: "b", text: "Menggandeng tokoh agama, tokoh masyarakat setempat, dan menyajikan data resmi yang transparan dalam dialog terbuka untuk meluruskan disinformasi." },
      { id: "c", text: "Menunda seluruh kegiatan dan menyerahkan sepenuhnya kepada aparat keamanan." },
      { id: "d", text: "Menunggu sampai rumor mereda sendiri sebelum kembali ke kecamatan." },
      { id: "e", text: "Membatalkan program selamanya agar tidak menimbulkan perdebatan." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Kolaborasi dengan tokoh agama/masyarakat lokal disertai transparansi data adalah strategi kontra-narasi paling efektif dan meredakan provokasi secara bermartabat. Poin 4 (C): Menjaga keamanan itu penting, tetapi komunikasi publik proaktif tetap tanggung jawab pelaksana program. Poin 3 (D): Pasif membiarkan hoaks berkembang liar. Poin 2 (A): Komunikasi satu arah tanpa bukti justru menumbuhkan ketidakpercayaan. Poin 1 (E): Menyerah pada provokasi hoaks merugikan hak masyarakat luas.",
  },
  {
    id: "cpns26_tkp_rad_08",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Ruang Ibadah & Toleransi Kantor",
    question:
      "Di kantor Anda, beberapa pegawai dari berbagai agama memerlukan ruang untuk beribadah dan merayakan hari besar keagamaan secara tertib. Seorang rekan mengusulkan agar fasilitas aula kantor hanya boleh dipakai oleh satu kelompok agama tertentu saja. Pendapat terbaik yang Anda sampaikan dalam rapat adalah:",
    options: [
      { id: "a", text: "Tidak ikut berpendapat dan menyerahkan keputusan kepada suara terbanyak saja." },
      { id: "b", text: "Menolak usulan itu dengan nada tinggi dan menuduh rekan tersebut berpaham radikal di depan forum." },
      { id: "c", text: "Mengusulkan tata tertib penggunaan fasilitas kantor secara adil dan bergiliran bagi seluruh pegawai lintas agama sesuai jadwal dinas untuk memperkuat harmoni." },
      { id: "d", text: "Menyarankan agar aula ditutup saja untuk semua kegiatan keagamaan supaya tidak ribut." },
      { id: "e", text: "Mendukung usulan pembatasan tersebut karena dinilai lebih praktis." },
    ],
    correct: "c",
    scores: { a: 3, b: 2, c: 5, d: 4, e: 1 },
    discussion:
      "Poin 5 (C): Menghadirkan solusi tata kelola yang inklusif, adil, dan menjamin hak beribadah seluruh pegawai lintas agama sesuai Sila Pertama dan Ketiga Pancasila. Poin 4 (D): Netral secara formal, tetapi kurang mendukung pemenuhan hak beragama pegawai secara harmonis. Poin 3 (A): Pasif terhadap potensi kebijakan diskriminatif. Poin 2 (B): Melabeli rekan secara kasar di forum rapat memicu defensif dan konflik. Poin 1 (E): Mendukung eksklusivisme di fasilitas negara.",
  },
  {
    id: "cpns26_tkp_rad_09",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Seleksi & Penilaian Objektif",
    question:
      "Anda menjadi anggota tim penilai magang mahasiswa di instansi. Salah satu peserta berprestasi tinggi berasal dari daerah konflik yang sering distigma negatif oleh sebagian rekan Anda, sehingga ada usulan tidak tertulis untuk tidak meloloskannya demi 'keamanan'. Sikap Anda adalah:",
    options: [
      { id: "a", text: "Mengikuti kekhawatiran rekan demi menghindari risiko di masa depan." },
      { id: "b", text: "Mengkritik keras rekan tim di luar rapat sehingga hubungan tim rusak." },
      { id: "c", text: "Meminta dipindahkan dari tim penilai agar tidak perlu memutuskan." },
      { id: "d", text: "Menegaskan bahwa penilaian wajib murni berbasis indikator kompetensi dan rekam jejak objektif tanpa stereotip daerah, sembari tetap menerapkan prosedur verifikasi administrasi standar yang setara bagi semua peserta." },
      { id: "e", text: "Tetap memberi nilai objektif versi Anda sendiri tanpa membahas stereotip rekan dalam rapat pleno." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menolak stereotip/stigma wilayah secara tegas di forum pleno, menjaga objektivitas seleksi berbasis merit, sekaligus menjamin prosedur verifikasi yang adil dan setara untuk semua peserta. Poin 4 (E): Pribadi objektif, tetapi membiarkan bias diskriminatif tim tetap memengaruhi keputusan kolektif. Poin 3 (C): Menghindari tanggung jawab. Poin 2 (B): Membicarakan rekan di belakang tidak menyelesaikan bias seleksi. Poin 1 (A): Melegalkan diskriminasi berbasis asal daerah.",
  },
  {
    id: "cpns26_tkp_rad_10",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Perubahan Perilaku Eksklusif Rekan Kerja",
    question:
      "Seorang rekan kerja yang dulunya ramah mendadak menjadi sangat tertutup, menolak bersalaman atau rapat dengan rekan berbeda keyakinan, dan kerap membagikan tautan ceramah yang mengkafirkan pihak luar. Langkah awal paling bijak yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Menjauhinya total dan menyebarkan gosip di kantor bahwa ia sudah masuk jaringan teroris." },
      { id: "b", text: "Mendiamkannya karena perubahan kepribadian adalah hak setiap orang." },
      { id: "c", text: "Langsung meminta bagian SDM memberhentikannya tanpa proses klarifikasi." },
      { id: "d", text: "Menyampaikan pengamatan secara objektif kepada atasan agar segera dilakukan pendampingan." },
      { id: "e", text: "Membangun komunikasi empatik secara personal untuk memahami kondisinya, tetap mengingatkan komitmen inklusivitas kerja ASN, serta berkoordinasi secara rahasia dan objektif dengan atasan/pembina kepegawaian untuk pembinaan dini." },
    ],
    correct: "e",
    scores: { a: 1, b: 3, c: 2, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Deteksi dini radikalisasi yang efektif menggabungkan pendekatan humanis (agar tidak makin terisolasi) dengan koordinasi resmi dan rahasia kepada pimpinan untuk pembinaan terukur. Poin 4 (D): Koordinasi ke atasan sudah baik, namun kurang sentuhan komunikasi personal yang mencegah keterasingan. Poin 3 (B): Pembiaran dapat membuat paparan makin dalam. Poin 2 (C): Pemecatan sepihak tanpa verifikasi melanggar prosedur kepegawaian. Poin 1 (A): Gosip dan stigmatisasi liar justru memperparah polarisasi.",
  },
  {
    id: "cpns26_tkp_rad_11",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Materi Sosialisasi Kebangsaan",
    question:
      "Anda diminta menyiapkan materi orientasi CPNS baru bertema penguatan wawasan kebangsaan dan pencegahan ekstremisme. Pendekatan penyampaian yang paling efektif untuk audiens generasi muda ASN adalah:",
    options: [
      { id: "a", text: "Menghadirkan studi kasus nyata dilema pelayanan publik, literasi cek fakta digital, dan diskusi interaktif tentang praktik moderasi serta Pancasila di lingkungan kerja." },
      { id: "b", text: "Membagikan salinan peraturan perundangan lengkap untuk dibaca sendiri tanpa sesi diskusi." },
      { id: "c", text: "Menyampaikan ceramah satu arah berisi daftar larangan dan ancaman sanksi semata." },
      { id: "d", text: "Mengganti sesi kebangsaan dengan permainan hiburan penuh agar peserta tidak bosan." },
      { id: "e", text: "Mempersingkat materi menjadi lima menit karena dianggap sekadar formalitas." },
    ],
    correct: "a",
    scores: { a: 5, b: 3, c: 4, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Materi berbasis studi kasus kontekstual, literasi digital, dan dialog interaktif jauh lebih membangun daya tangkal ideologis dibanding hafalan. Poin 4 (C): Penekanan aturan tetap penting, tetapi pendekatan satu arah kurang efektif mengubah pola pikir. Poin 3 (B): Hanya membagikan dokumen tanpa fasilitasi pemahaman. Poin 2 (D): Menghilangkan substansi utama orientasi kebangsaan. Poin 1 (E): Menganggap pencegahan ekstremisme sekadar formalitas.",
  },
  {
    id: "cpns26_tkp_rad_12",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penggalangan Dana Tidak Jelas",
    question:
      "Di ruang kerja, seorang kenalan eksternal menitipkan kotak sumbangan berlabel 'bantuan kemanusiaan' tanpa izin resmi instansi, tanpa legalitas lembaga yang jelas, dan beberapa rekan mendengar lembaga tersebut diduga terafiliasi kelompok terlarang. Sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Tetap menyumbang uang tunai karena yang terpenting adalah niat beramal." },
      { id: "b", text: "Mengusir penitip kotak dengan kata-kata kasar di depan tamu kantor." },
      { id: "c", text: "Memilih tidak menyumbang namun membiarkan kotak itu tetap beredar di meja rekan lain." },
      { id: "d", text: "Melaporkan keberadaan kotak tanpa izin tersebut ke bagian keamanan/tata usaha instansi." },
      { id: "e", text: "Mengonfirmasi izin dan legalitas lembaga kepada bagian tata usaha/keamanan, mengingatkan rekan agar berdonasi hanya melalui lembaga resmi terverifikasi, serta meminta penertiban sesuai aturan instansi." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Mencegah risiko pendanaan kelompok terlarang secara tertib melalui verifikasi legalitas ke bagian keamanan/tata usaha sekaligus mengedukasi rekan agar menyalurkan donasi lewat lembaga resmi dan akuntabel. Poin 4 (D): Pelaporan sudah tepat, namun belum dibarengi edukasi cepat kepada rekan. Poin 3 (C): Membiarkan rekan lain berisiko menyumbang ke saluran ilegal. Poin 2 (B): Tindakan kasar di ruang publik melanggar etika layanan. Poin 1 (A): Mengabaikan kehati-hatian terhadap potensi pendanaan ilegal.",
  },
  {
    id: "cpns26_tkp_rad_13",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Ujaran Kebencian di Komentar Akun Resmi",
    question:
      "Sebagai admin media sosial resmi dinas, Anda mendapati puluhan komentar provokatif bernuansa SARA dan ajakan kebencian pada unggahan pengumuman rekrutmen publik. Tindakan tata kelola paling tepat adalah:",
    options: [
      { id: "a", text: "Membalas komentar provokator dengan argumen emosional menggunakan akun resmi dinas." },
      { id: "b", text: "Menyaring/menyembunyikan komentar ujaran kebencian sesuai pedoman moderasi, mendokumentasikan bukti bila mengarah ancaman pidana, lalu menyematkan pernyataan resmi yang informatif dan menyejukkan." },
      { id: "c", text: "Menonaktifkan seluruh kolom komentar di semua unggahan dinas secara permanen." },
      { id: "d", text: "Membiarkan seluruh komentar itu terbuka tanpa moderasi agar terlihat demokratis." },
      { id: "e", text: "Menghapus unggahan pengumuman resmi tersebut agar tidak ada lagi komentar." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Moderasi ruang digital resmi secara terukur, mengamankan bukti apabila ada unsur ancaman, dan menjaga layanan informasi publik tetap jernih serta menyejukkan. Poin 4 (C): Mencegah eskalasi, tetapi menutup saluran aspirasi warga secara permanen kurang ideal. Poin 3 (D): Membiarkan kanal resmi negara menjadi tempat penyebaran SARA. Poin 2 (A): Berdebat emosional atas nama akun resmi merusak wibawa instansi. Poin 1 (E): Menghapus informasi publik resmi merugikan hak warga.",
  },
  {
    id: "cpns26_tkp_rad_14",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Konflik Pembangunan Fasilitas Umum",
    question:
      "Di wilayah tugas Anda, muncul ketegangan antarwarga terkait penolakan pembangunan fasilitas layanan masyarakat di dekat permukiman tertentu yang dipicu isu sektarian. Sebagai pejabat pelaksana di kecamatan, peran paling konstruktif yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Memihak kelompok warga yang jumlah massanya lebih besar supaya proyek cepat selesai." },
      { id: "b", text: "Menyalahkan kelompok yang menolak secara terbuka di media lokal." },
      { id: "c", text: "Menunggu sampai kedua kelompok berdamai sendiri tanpa memfasilitasi komunikasi." },
      { id: "d", text: "Memfasilitasi musyawarah lintas unsur (FKUB, tokoh masyarakat, perwakilan warga) berbasis aturan tata ruang dan asas manfaat bersama agar tercapai solusi damai." },
      { id: "e", text: "Mengirim surat pemberitahuan sepihak bahwa proyek tetap berjalan tanpa dialog." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Mengedepankan musyawarah inklusif dengan melibatkan FKUB dan tokoh masyarakat berlandaskan aturan hukum sehingga akar ketegangan selesai permanen. Poin 4 (E): Berpegang pada aturan proyek, namun minim komunikasi sosial berisiko memicu gesekan lapangan. Poin 3 (C): Pasif membiarkan konflik horizontal berlarut. Poin 2 (B): Menyudutkan satu pihak di media memperkeras penolakan. Poin 1 (A): Memihak berdasarkan tekanan massa mengabaikan asas keadilan.",
  },
  {
    id: "cpns26_tkp_rad_15",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Candaan Stereotip Etnis di Rapat",
    question:
      "Saat rapat koordinasi lintas unit, seorang peserta melontarkan candaan yang menstereotipkan sifat buruk suatu suku tertentu sehingga membuat seorang staf dari suku tersebut tampak tidak nyaman. Reaksi terbaik Anda adalah:",
    options: [
      { id: "a", text: "Ikut tertawa agar rapat tidak terasa kaku." },
      { id: "b", text: "Menghentikan rapat dengan marah besar dan meminta peserta itu keluar ruangan." },
      { id: "c", text: "Tetap diam pura-pura tidak mendengar karena dianggap hanya gurauan." },
      { id: "d", text: "Mengalihkan pembicaraan ke agenda rapat berikutnya agar suasana cepat berganti." },
      { id: "e", text: "Mengingatkan dengan tenang dan profesional bahwa forum kerja menjunjung penghormatan terhadap seluruh latar belakang budaya, lalu mengembalikan fokus ke agenda rapat." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Menegakkan standar lingkungan kerja yang saling menghormati secara elegan, melindungi kenyamanan rekan terdampak, dan menjaga rapat tetap produktif. Poin 4 (D): Meredam situasi dengan baik, namun tidak memberi batas jelas bahwa stereotip SARA tidak pantas di forum kerja. Poin 3 (C): Menormalisasi mikroagresi berbasis etnis. Poin 2 (B): Reaksi berlebihan justru mempermalukan forum dan merusak koordinasi. Poin 1 (A): Ikut melegitimasi penghinaan berbasis suku.",
  },
  {
    id: "cpns26_tkp_rad_16",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Verifikasi Berita Peristiwa Keamanan",
    question:
      "Tersebar video pendek di grup pesan yang mengklaim telah terjadi penyerangan rumah ibadah di kabupaten sebelah disertai ajakan 'siaga dan balas'. Sebelum kabar itu memicu kepanikan di lingkungan kantor Anda, tindakan paling tepat adalah:",
    options: [
      { id: "a", text: "Tidak ikut meneruskan pesan, segera mengecek kebenarannya ke kanal resmi kepolisian/Pemda/Komdigi, lalu membagikan klarifikasi resmi untuk meredam kepanikan dan mencegah provokasi." },
      { id: "b", text: "Menghapus pesan di ponsel pribadi dan tidak membagikannya kepada siapa pun." },
      { id: "c", text: "Menanyakan di grup apakah video tersebut asli tanpa mencari sumber resmi terlebih dahulu." },
      { id: "d", text: "Meneruskan video ke grup lain dengan tambahan tulisan 'belum tahu benar atau tidak'." },
      { id: "e", text: "Langsung menyerukan rekan sekantor ikut menyebarkan ajakan waspada balasan." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Menerapkan prinsip saring sebelum sharing sekaligus aktif melakukan verifikasi ke otoritas resmi dan menyebarkan klarifikasi untuk memutus rantai provokasi. Poin 4 (B): Tidak memperburuk penyebaran, namun belum membantu meluruskan kepanikan rekan lain. Poin 3 (C): Memperpanjang diskusi spekulatif tanpa data resmi. Poin 2 (D): Tetap menyebarkan provokasi meski diberi catatan keraguan. Poin 1 (E): Memperbesar potensi konflik kekerasan.",
  },
  {
    id: "cpns26_tkp_rad_17",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Inklusivitas Tim Lintas Agama & Budaya",
    question:
      "Anda ditunjuk menjadi ketua panitia kegiatan rapat kerja nasional yang diikuti pegawai dari seluruh provinsi di Indonesia. Untuk memastikan acara berjalan inklusif dan mempererat persatuan, prioritas perencanaan Anda adalah:",
    options: [
      { id: "a", text: "Menyusun jadwal, konsumsi, dan fasilitas ibadah yang mengakomodasi kebutuhan beragam keyakinan secara setara, serta mencampur komposisi kelompok diskusi lintas daerah." },
      { id: "b", text: "Menyediakan kebutuhan standar umum tanpa menanyakan preferensi khusus peserta." },
      { id: "c", text: "Mengelompokkan peserta berdasarkan asal provinsi masing-masing agar lebih nyaman." },
      { id: "d", text: "Menyusun jadwal padat tanpa jeda ibadah khusus agar materi cepat tuntas." },
      { id: "e", text: "Hanya mengakomodasi kebiasaan mayoritas daerah tuan rumah agar anggaran paling murah." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Mengintegrasikan penghormatan keberagaman ke dalam desain operasional acara sekaligus mendorong interaksi lintas daerah yang memupuk kohesi kebangsaan. Poin 4 (B): Netral, tetapi kurang peka terhadap kebutuhan beragam peserta. Poin 3 (C): Pengelompokan seragam per daerah mengurangi peluang pembauran antarbudaya. Poin 2 (D): Mengabaikan hak ibadah peserta. Poin 1 (E): Eksklusif dan tidak menghargai keberagaman peserta nasional.",
  },
  {
    id: "cpns26_tkp_rad_18",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Ajakan Memboikot Kebijakan Negara",
    question:
      "Sebuah akun anonim di forum daring ASN mengajak pegawai di seluruh kementerian melakukan sabotase layanan publik selama satu hari sebagai protes ideologis terhadap sistem konstitusi negara. Respons paling tepat bagi seorang ASN adalah:",
    options: [
      { id: "a", text: "Ikut memperlambat layanan secara diam-diam sebagai bentuk simpati." },
      { id: "b", text: "Membagikan tautan ajakan tersebut di grup kantor untuk melihat tanggapan teman-teman." },
      { id: "c", text: "Mengabaikan unggahan tersebut dan tetap masuk kerja seperti biasa." },
      { id: "d", text: "Menolak ajakan tersebut, tetap menjaga pelayanan publik optimal, serta melaporkan akun provokatif tersebut ke saluran pengaduan resmi instansi/otoritas terkait." },
      { id: "e", text: "Menulis komentar balasan penuh caci maki terhadap akun anonim tersebut." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 4, d: 5, e: 3 },
    discussion:
      "Poin 5 (D): Menjaga kesetiaan pada konstitusi dan keberlanjutan pelayanan masyarakat sekaligus berkontribusi pada keamanan informasi dengan melaporkan upaya sabotase ke saluran resmi. Poin 4 (C): Menjaga diri tetap patuh kerja, namun tidak melaporkan upaya sabotase terorganisasi. Poin 3 (E): Memancing kegaduhan di forum anonim tanpa penanganan resmi. Poin 2 (B): Ikut memperluas distribusi ajakan sabotase. Poin 1 (A): Terlibat dalam sabotase pelayanan negara.",
  },
  {
    id: "cpns26_tkp_rad_19",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Tugas Penempatan Daerah 3T",
    question:
      "Anda mendapat surat tugas dinas lapangan selama dua minggu di wilayah pedalaman yang mayoritas penduduknya memiliki adat istiadat dan keyakinan berbeda dari Anda. Beberapa kenalan menyarankan Anda mencari alasan sakit karena khawatir tidak cocok dengan budaya setempat. Sikap Anda adalah:",
    options: [
      { id: "a", text: "Menerima tugas dengan penuh tanggung jawab, mempelajari adat istiadat setempat terlebih dahulu, dan melayani masyarakat dengan sikap hormat serta terbuka." },
      { id: "b", text: "Tetap berangkat sesuai surat tugas tetapi membatasi interaksi dengan warga di luar jam kerja." },
      { id: "c", text: "Meminta atasan menukar lokasi tugas ke daerah yang budayanya sama dengan asal Anda." },
      { id: "d", text: "Berangkat dengan terpaksa sambil sering mengeluhkan perbedaan kebiasaan warga di media sosial." },
      { id: "e", text: "Membuat surat keterangan sakit palsu agar terhindar dari penugasan." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): ASN adalah perekat dan pemersatu bangsa (UU ASN); mempelajari adat lokal dan hadir dengan sikap hormat menciptakan kepercayaan masyarakat terhadap negara. Poin 4 (B): Menjalankan tugas secara formal, tetapi kurang membangun kedekatan sosial budaya. Poin 3 (C): Menolak keberagaman wilayah penugasan. Poin 2 (D): Mengeluhkan budaya warga di media sosial mencederai persatuan. Poin 1 (E): Memalsukan alasan sakit melanggar disiplin sekaligus menolak semangat kebinekaan.",
  },
  {
    id: "cpns26_tkp_rad_20",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Buku/Buletin Tanpa Izin di Perpustakaan Kantor",
    question:
      "Saat merapikan sudut baca ruang tunggu layanan instansi, Anda menemukan beberapa selebaran anonim berisi ajakan membenci kelompok masyarakat tertentu dan mempertanyakan keabsahan NKRI. Tindakan paling tepat yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Membiarkannya di rak supaya warga bebas memilih bacaan apa saja." },
      { id: "b", text: "Mengamankan selebaran tersebut agar tidak dibaca pengunjung, melaporkannya kepada pimpinan dan bagian keamanan untuk ditelusuri sumbernya, serta memperketat kurasi materi ruang tunggu." },
      { id: "c", text: "Langsung membuangnya ke tempat sampah tanpa memberi tahu siapa pun." },
      { id: "d", text: "Memfoto selebaran itu dan mengunggahnya ke status pribadi untuk memperingatkan teman-teman." },
      { id: "e", text: "Membawanya pulang untuk dibagikan kepada tetangga sebagai bahan obrolan." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 4, d: 3, e: 2 },
    discussion:
      "Poin 5 (B): Mengamankan ruang publik instansi dari propaganda anti-NKRI, melapor secara resmi agar sumber penyusupan ditelusuri, dan memperbaiki kontrol kurasi ruang tunggu. Poin 4 (C): Menghilangkan selebaran segera, tetapi potensi penyusupan berulang tidak terdeteksi bagian keamanan. Poin 3 (D): Mengunggah materi propaganda ke status pribadi berisiko ikut menyebarluaskan isinya. Poin 2 (E): Menyebarkan selebaran intoleran ke lingkungan masyarakat. Poin 1 (A): Membiarkan propaganda kebencian terpajang di ruang layanan negara.",
  },
  {
    id: "cpns26_tkp_rad_21",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Rekan Kerja dalam Tim Lintas Iman",
    question:
      "Anda ditunjuk memimpin tim proyek lintas bidang. Seorang anggota tim meminta secara pribadi agar satu rekan lain dikeluarkan dari tim semata-mata karena berbeda keyakinan dan dikhawatirkan tidak sejalan saat bekerja lembur. Sikap terbaik Anda sebagai ketua tim adalah:",
    options: [
      { id: "a", text: "Menegaskan secara santun bahwa pembagian tim didasarkan pada kompetensi profesional, tetap mempertahankan komposisi tim inklusif, dan memfasilitasi kesepakatan jam kerja yang menghormati waktu ibadah semua anggota." },
      { id: "b", text: "Menolak permintaannya dengan tegas tanpa perlu menjelaskan mekanisme pengaturan jadwal ibadah tim." },
      { id: "c", text: "Memindahkan rekan yang dipersoalkan ke tim lain agar suasana kerja cepat tenang." },
      { id: "d", text: "Memarahi anggota yang mengajukan permintaan tersebut di dalam rapat terbuka." },
      { id: "e", text: "Menyetujui usulannya karena menganggap tim yang seragam latar belakangnya lebih nyaman." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 2, d: 3, e: 1 },
    discussion:
      "Poin 5 (A): Menolak diskriminasi secara elegan, menegaskan prinsip profesionalisme inklusif, dan memberi solusi praktis pengaturan jadwal yang menghormati semua keyakinan. Poin 4 (B): Tegas menolak diskriminasi, tetapi belum menawarkan solusi kolaborasi praktis. Poin 3 (D): Bermaksud membela keberagaman namun caranya emosional di forum terbuka. Poin 2 (C): Mengalah pada tuntutan diskriminatif merusak prinsip kebinekaan. Poin 1 (E): Mendukung eksklusivisme berbasis identitas di lingkungan ASN.",
  },
  {
    id: "cpns26_tkp_rad_22",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Narasumber Kegiatan Kantor Terindikasi Intoleran",
    question:
      "Saat memeriksa daftar narasumber seminar pembinaan mental pegawai yang disusun panitia, Anda menemukan salah satu calon pembicara memiliki rekam jejak digital yang kerap menyebarkan narasi anti-Pancasila dan memusuhi kelompok agama lain. Tindakan paling tepat yang Anda lakukan adalah:",
    options: [
      { id: "a", text: "Membiarkannya saja karena ia mungkin hanya membahas topik manajemen stres." },
      { id: "b", text: "Menyampaikan temuan rekam jejak tersebut secara objektif kepada ketua panitia dan pimpinan, merekomendasikan penggantian narasumber yang moderat dan berwawasan kebangsaan, serta mengusulkan prosedur kurasi pembicara." },
      { id: "c", text: "Meminta ketua panitia membatalkan undangan tanpa memberikan alasan tertulis yang jelas." },
      { id: "d", text: "Menyebarkan rekam jejak pembicara itu ke grup tidak resmi agar pegawai lain memboikot acara." },
      { id: "e", text: "Tetap meloloskan undangan tersebut karena ia memiliki banyak pengikut di media sosial." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Melakukan deteksi dini berbasis data objektif, memberikan solusi penggantian narasumber moderat, dan membangun sistem pencegahan jangka panjang melalui kurasi pembicara. Poin 4 (C): Mencegah paparan paham intoleran, tetapi kurang transparan dan belum memberi perbaikan sistem. Poin 3 (D): Memicu kegaduhan internal alih-alih memakai jalur panitia resmi. Poin 2 (A): Lalai terhadap risiko infiltrasi paham anti-Pancasila. Poin 1 (E): Memfasilitasi narasumber intoleran di ruang resmi instansi.",
  },
  {
    id: "cpns26_tkp_rad_23",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Stigma Negatif terhadap Warga Eks Narapidana Terorisme",
    question:
      "Di wilayah binaan instansi Anda, seorang warga eks narapidana terorisme yang telah menyelesaikan program deradikalisasi resmi dan berikrar setia kepada NKRI datang mengurus izin usaha mikro, namun beberapa warga sekitar memprotes agar berkasnya ditolak. Sikap Anda sebagai petugas pelayanan publik adalah:",
    options: [
      { id: "a", text: "Menolak berkasnya untuk menghindari protes warga sekitar." },
      { id: "b", text: "Menunda proses berkas tanpa batas waktu sambil menunggu situasi mereda." },
      { id: "c", text: "Tetap melayani permohonan sesuai persyaratan hukum yang berlaku secara objektif, berkoordinasi dengan aparat/pemuka setempat untuk mengedukasi warga tentang reintegrasi sosial resmi, dan menjaga keamanan layanan." },
      { id: "d", text: "Memproses berkasnya sesuai syarat hukum tetapi tidak peduli pada keresahan warga di luar loket." },
      { id: "e", text: "Meminta warga yang memprotes untuk ikut memverifikasi kelayakan pribadi pemohon." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menegakkan hak warga negara yang telah menjalani reintegrasi resmi sesuai hukum sekaligus berperan aktif sebagai perekat sosial lewat koordinasi dan edukasi masyarakat agar reintegrasi berhasil dan tidak memicu residivisme. Poin 4 (D): Patuh aturan pelayanan, namun kurang peka meredam potensi konflik sosial. Poin 3 (E): Melibatkan warga dalam verifikasi izin menyalahi kewenangan. Poin 2 (B) & Poin 1 (A): Diskriminatif terhadap warga yang sudah menempuh jalur deradikalisasi resmi.",
  },
  {
    id: "cpns26_tkp_rad_24",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Ajakan Menghindari Lagu Kebangsaan di Acara Resmi",
    question:
      "Sebelum membuka forum koordinasi lintas instansi daerah, seorang rekan panitia berbisik agar sesi menyanyikan lagu Indonesia Raya dilewati saja karena menurutnya tidak penting dan dianggap bertentangan dengan pandangan sebagian rekannya. Respons terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menyetujui usulan itu agar acara bisa dimulai 5 menit lebih cepat." },
      { id: "b", text: "Memarahi rekan tersebut dengan nada tinggi di depan tamu undangan." },
      { id: "c", text: "Mengalihkan keputusan ke pembawa acara tanpa menyatakan sikap tegas." },
      { id: "d", text: "Tetap memasukkan sesi Indonesia Raya sesuai protokol resmi acara kenegaraan, lalu mengajak rekan tersebut berdialog secara tenang seusai acara tentang makna kebangsaan dan kewajiban ASN." },
      { id: "e", text: "Tetap memutar lagu Indonesia Raya sesuai susunan acara tanpa pernah menindaklanjuti ucapan rekan tersebut." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menjaga kehormatan simbol negara sesuai UU No. 24 Tahun 2009 secara tertib tanpa kericuhan, lalu melakukan pendekatan dialogis-pembinaan seusai acara. Poin 4 (E): Patuh protokol acara, tetapi melewatkan sinyal dini potensi penolakan simbol negara pada rekan kerja. Poin 3 (C): Menghindari tanggung jawab. Poin 2 (B): Mempermalukan rekan di depan tamu undangan. Poin 1 (A): Menyetujui pengabaian lagu kebangsaan di forum resmi negara.",
  },
  {
    id: "cpns26_tkp_rad_25",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Konflik Penggunaan Ruang Publik saat Hari Besar Keagamaan",
    question:
      "Dua kelompok masyarakat di kecamatan tempat Anda bertugas berselisih terkait jadwal penggunaan lapangan kecamatan untuk kegiatan keagamaan dan festival budaya pada akhir pekan yang sama, dan tensi mulai memanas di media sosial lokal. Langkah terbaik Anda sebagai aparatur wilayah adalah:",
    options: [
      { id: "a", text: "Membiarkan kedua kelompok menyelesaikan sendiri siapa yang lebih dulu datang ke lapangan." },
      { id: "b", text: "Membatalkan kedua kegiatan sekaligus tanpa berdiskusi dengan perwakilan warga." },
      { id: "c", text: "Menyetujui kelompok yang jumlah massanya lebih besar supaya tidak terjadi keributan." },
      { id: "d", text: "Mengumumkan jadwal baru sepihak melalui papan pengumuman kecamatan." },
      { id: "e", text: "Segera memfasilitasi musyawarah bersama tokoh kedua kelompok dan FKUB/aparat wilayah untuk menyepakati pembagian waktu atau lokasi alternatif yang adil, serta menyampaikan hasil kesepakatan secara menyejukkan di kanal resmi." },
    ],
    correct: "e",
    scores: { a: 1, b: 3, c: 2, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Mengedepankan musyawarah inklusif, melibatkan FKUB/tokoh masyarakat, menghasilkan solusi adil bagi semua pihak, dan memadamkan provokasi digital lewat komunikasi resmi yang menenangkan. Poin 4 (D): Berusaha menengahi, namun keputusan sepihak rawan diprotes. Poin 3 (B): Membatalkan sepihak tidak menyelesaikan akar gesekan. Poin 2 (C): Tidak adil dan rentan diskriminasi mayoritas-minoritas. Poin 1 (A): Membiarkan potensi bentrok horizontal terjadi.",
  },
  {
    id: "cpns26_tkp_rad_26",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penyebaran Hoaks Penculikan Bermuatan SARA di Lingkungan Kerja",
    question:
      "Beredar pesan suara anonim yang mengklaim adanya aksi penyerangan bermotif SARA di dekat kantor instansi sehingga beberapa pegawai panik dan ingin menyebarkannya ke grup warga sekitar. Tindakan paling tepat yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Meminta rekan-rekan menahan penyebaran pesan yang belum terverifikasi, segera mengecek kebenaran informasi ke aparat kepolisian/humas resmi daerah, lalu membagikan klarifikasi faktual agar situasi tetap kondusif." },
      { id: "b", text: "Mengingatkan rekan kerja untuk tidak langsung percaya tanpa sempat memeriksa kebenarannya ke pihak berwenang." },
      { id: "c", text: "Tidak ikut berkomentar karena belum tahu mana berita yang benar." },
      { id: "d", text: "Meneruskan pesan suara itu dengan tambahan kalimat 'mohon dicek kebenarannya' ke grup keluarga." },
      { id: "e", text: "Langsung membagikan pesan itu ke media sosial pribadi supaya warga segera siaga." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion:
      "Poin 5 (A): Memutus rantai kepanikan dan hoaks SARA secara aktif, melakukan tabayyun/verifikasi ke otoritas resmi, dan menyebarkan informasi akurat yang menenangkan. Poin 4 (B): Sudah mengingatkan dengan baik, namun belum menutup ruang ketidakpastian lewat verifikasi resmi. Poin 3 (C): Pasif membiarkan kepanikan berkembang. Poin 2 (D) & Poin 1 (E): Tetap menjadi bagian dari penyebar hoaks provokatif meski memakai kalimat kehati-hatian.",
  },
  {
    id: "cpns26_tkp_rad_27",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pelibatan Pemuda Lokal dalam Moderasi Digital",
    question:
      "Anda mengelola program literasi masyarakat di dinas komunikasi daerah dan mendapati pelajar lokal kerap terpapar konten kebencian identitas melalui algoritma video pendek. Inisiatif terbaik yang dapat Anda usulkan adalah:",
    options: [
      { id: "a", text: "Mengusulkan pelarangan total penggunaan ponsel bagi seluruh pelajar di daerah." },
      { id: "b", text: "Menggandeng sekolah, komunitas kreatif pemuda, dan tokoh lintas iman untuk membuat lokakarya cek fakta serta konten positif kebinekaan yang relevan dengan gaya komunikasi anak muda." },
      { id: "c", text: "Membuat poster imbauan standar lalu menempelkannya di papan pengumuman kantor dinas." },
      { id: "d", text: "Menyerahkan masalah itu sepenuhnya kepada orang tua masing-masing pelajar." },
      { id: "e", text: "Mengabaikannya karena algoritma platform digital berada di luar kendali dinas." },
    ],
    correct: "b",
    scores: { a: 2, b: 5, c: 4, d: 3, e: 1 },
    discussion:
      "Poin 5 (B): Menggunakan strategi kolaboratif dan kontra-narasi kreatif bersama komunitas pemuda serta tokoh lintas iman sehingga pesan moderasi dan literasi digital benar-benar menjangkau generasi muda. Poin 4 (C): Ada inisiatif edukasi tetapi jangkauannya sangat terbatas. Poin 3 (D): Melepas peran pembinaan instansi. Poin 2 (A): Solusi tidak realistis dan represif. Poin 1 (E): Apatis terhadap kerentanan radikalisasi generasi muda.",
  },
  {
    id: "cpns26_tkp_rad_28",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Sikap Saat Menerima Ucapan Merendahkan Keyakinan Sendiri",
    question:
      "Saat Anda sedang membantu seorang warga mengurus bantuan sosial, warga tersebut tiba-tiba melontarkan ucapan sinis yang merendahkan latar belakang keyakinan Anda karena ia sedang kesal antreannya lama. Sikap profesional paling tepat yang Anda tunjukkan adalah:",
    options: [
      { id: "a", text: "Membalas ucapannya dengan komentar serupa tentang latar belakang warga tersebut." },
      { id: "b", text: "Langsung menolak melayani berkasnya dan menyuruhnya pulang." },
      { id: "c", text: "Tetap tenang mengendalikan emosi, menyelesaikan layanan berkasnya secara adil sesuai prosedur, lalu menyampaikan secara sopan bahwa seluruh warga dilayani setara tanpa memandang latar belakang." },
      { id: "d", text: "Melayani berkasnya dengan wajah masam tanpa berbicara sepatah kata pun." },
      { id: "e", text: "Merekam wajah warga tersebut dengan ponsel pribadi lalu mengunggahnya agar diberi sanksi sosial." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Menunjukkan kematangan emosi, profesionalisme pelayanan publik tanpa diskriminasi, dan keteladanan sikap moderat yang meredam provokasi SARA secara bermartabat. Poin 4 (D): Tetap melayani namun respons non-verbal masih terbawa emosi. Poin 3 (E): Memperbesar konflik di ruang digital dan melanggar privasi warga. Poin 2 (B): Mengabaikan kewajiban layanan publik. Poin 1 (A): Terpancing membalas ujaran intoleran.",
  },
  {
    id: "cpns26_tkp_rad_29",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Kerja Sama dengan Mitra Lintas Budaya",
    question:
      "Instansi Anda menjalin kemitraan pelatihan pemberdayaan ekonomi dengan lembaga sosial yang pengurusnya berasal dari beragam latar belakang agama dan daerah. Seorang rekan mengusulkan agar kerja sama dibatalkan saja karena khawatir terjadi perbedaan nilai. Tanggapan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mendukung pembatalan kemitraan supaya kantor tidak perlu repot menyesuaikan diri." },
      { id: "b", text: "Menyarankan rekan tersebut memprotes pimpinan secara terbuka agar kerja sama dihentikan." },
      { id: "c", text: "Diam saja dan membiarkan pimpinan mengambil keputusan sendiri tanpa memberi masukan." },
      { id: "d", text: "Menjelaskan bahwa kemitraan dinilai dari legalitas, akuntabilitas, dan manfaatnya bagi warga, serta mengajak rekan tetap berkolaborasi profesional dalam kerangka Bhinneka Tunggal Ika." },
      { id: "e", text: "Tetap mendukung kerja sama tersebut tetapi menyarankan rekan yang keberatan tidak usah dilibatkan sama sekali." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Meluruskan cara pandang rekan kerja secara objektif berdasarkan legalitas dan manfaat publik, sekaligus menumbuhkan semangat kolaborasi inklusif dalam bingkai kebinekaan. Poin 4 (E): Menjaga kerja sama tetap berjalan, namun belum mengedukasi rekan agar keluar dari prasangka eksklusif. Poin 3 (C): Pasif. Poin 2 (B) & Poin 1 (A): Menghambat pelayanan publik karena prasangka identitas.",
  },
  {
    id: "cpns26_tkp_rad_30",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pengawasan Konten Papan Pengumuman & Kanal Internal",
    question:
      "Anda ditunjuk menjadi admin portal intranet pegawai dan menemukan sebuah artikel kiriman unit tertentu yang menyisipkan kalimat merendahkan sistem demokrasi Pancasila serta menganjurkan pegawai tidak percaya kepada konstitusi. Langkah terbaik yang Anda ambil adalah:",
    options: [
      { id: "a", text: "Tetap menayangkan artikel itu demi menjaga kebebasan berpendapat internal." },
      { id: "b", text: "Menghapus bagian kalimat tersebut diam-diam lalu menayangkan sisanya tanpa memberi tahu siapa pun." },
      { id: "c", text: "Menunda penayangan tanpa memberi klarifikasi kepada pengirim maupun atasan." },
      { id: "d", text: "Menolak penayangan artikel melalui pesan singkat tanpa membuat laporan ke pimpinan." },
      { id: "e", text: "Menahan penayangan konten tersebut, mencatat bukti sumber pengiriman, melaporkan kepada pimpinan/pengelola kehumasan untuk pembinaan penulis, serta memperjelas pedoman editorial berbasis nilai Pancasila." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Mencegah penyebaran paham anti-Pancasila di kanal resmi instansi, mendokumentasikan bukti untuk pembinaan berjenjang, dan memperkuat standar editorial agar kasus serupa tidak terulang. Poin 4 (D): Menahan konten sudah tepat, tetapi belum disertai langkah pembinaan kelembagaan. Poin 3 (C): Menggantung tanpa kejelasan. Poin 2 (B): Mengedit diam-diam tidak menyelesaikan indikasi paparan ideologi pada penulisnya. Poin 1 (A): Memfasilitasi konten anti-konstitusi di portal negara.",
  },
  {
    id: "cpns26_tkp_rad_31",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Pembagian Tugas Saat Perayaan Hari Besar Agama Lain",
    question:
      "Menjelang hari besar keagamaan yang dirayakan beberapa rekan di unit layanan Anda, jadwal piket layanan publik masih memerlukan petugas jaga pada hari cuti bersama. Sikap paling tepat yang mencerminkan toleransi dan soliditas ASN adalah:",
    options: [
      { id: "a", text: "Secara sukarela menawarkan diri mengisi jadwal piket terlebih dahulu agar rekan yang merayakan hari besar dapat beribadah bersama keluarga dengan tenang, lalu mengatur rotasi piket yang adil sepanjang tahun." },
      { id: "b", text: "Mengikuti jadwal piket yang sudah ditetapkan koordinator tanpa keberatan." },
      { id: "c", text: "Bersedia menggantikan piket hanya jika rekan tersebut memberikan uang pengganti tambahan." },
      { id: "d", text: "Menolak membantu piket karena merasa jatah libur bersama adalah hak pribadi." },
      { id: "e", text: "Mengusulkan agar semua rekan yang merayakan tetap wajib piket seperti biasa tanpa pengecualian." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 2, d: 3, e: 1 },
    discussion:
      "Poin 5 (A): Menginisiasi solidaritas lintas iman secara tulus sekaligus menciptakan sistem rotasi piket yang adil bagi seluruh pegawai sepanjang tahun. Poin 4 (B): Kooperatif mengikuti aturan, tetapi belum menunjukkan inisiatif empati aktif. Poin 3 (D): Kurang toleran secara sosial. Poin 2 (C): Mengomersialkan semangat toleransi di tim kerja. Poin 1 (E): Tidak peka terhadap kebebasan beribadah rekan kerja.",
  },
  {
    id: "cpns26_tkp_rad_32",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Merespons Ajakan Donasi untuk Kelompok Terlarang",
    question:
      "Seorang kenalan mengirimkan tautan penggalangan dana berkedok bantuan kemanusiaan ke beberapa pegawai, namun saat Anda cek ternyata rekening tujuan dikelola oleh organisasi yang telah resmi dilarang pemerintah karena terafiliasi jaringan ekstremisme. Tindakan terbaik Anda adalah:",
    options: [
      { id: "a", text: "Ikut menyumbang sedikit saja dengan niat membantu korban kemanusiaan." },
      { id: "b", text: "Menolak menyumbang, mengingatkan rekan-rekan kantor secara objektif untuk menyalurkan donasi hanya melalui lembaga kemanusiaan resmi yang terdaftar, serta melaporkan temuan tautan tersebut kepada pimpinan/saluran resmi." },
      { id: "c", text: "Menolak menyumbang dan menghapus pesan itu tanpa memberi tahu rekan-rekan lain." },
      { id: "d", text: "Membalas kenalan tersebut dengan caci maki lalu memblokir nomornya." },
      { id: "e", text: "Meneruskan tautan tersebut kepada rekan lain agar mereka menilai sendiri." },
    ],
    correct: "b",
    scores: { a: 1, b: 5, c: 4, d: 3, e: 2 },
    discussion:
      "Poin 5 (B): Melindungi diri dan rekan kantor dari risiko pendanaan kelompok terlarang, mengarahkan semangat kepedulian ke lembaga resmi yang akuntabel, dan melapor lewat saluran berwenang. Poin 4 (C): Aman secara pribadi, tetapi rekan lain berisiko tertipu. Poin 3 (D): Emosional dan tidak menyentuh perlindungan rekan kerja. Poin 2 (E) & Poin 1 (A): Berpotensi memfasilitasi pendanaan jaringan ekstremisme.",
  },
  {
    id: "cpns26_tkp_rad_33",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Stereotip Daerah dalam Penilaian Usulan Program",
    question:
      "Dalam rapat pembahasan program bantuan desa, seorang peserta rapat menyepelekan usulan dari desa wilayah timur dengan komentar stereotip bahwa warganya dianggap sulit diajak maju. Sikap terbaik Anda dalam rapat tersebut adalah:",
    options: [
      { id: "a", text: "Ikut tertawa kecil agar suasana rapat tidak menjadi canggung." },
      { id: "b", text: "Membiarkan komentar itu berlalu karena fokus Anda hanya pada proposal wilayah Anda." },
      { id: "c", text: "Meluruskan secara sopan dan berbasis data capaian objektif bahwa setiap wilayah memiliki potensi setara, lalu mengajak forum menilai seluruh proposal berdasarkan indikator kebutuhan dan kelayakan teknis." },
      { id: "d", text: "Tetap menilai proposal secara objektif di lembar penilaian sendiri tanpa menanggapi komentar stereotip itu." },
      { id: "e", text: "Menegur pembicara itu dengan kalimat sinis yang menyinggung asal daerahnya pula." },
    ],
    correct: "c",
    scores: { a: 1, b: 3, c: 5, d: 4, e: 2 },
    discussion:
      "Poin 5 (C): Berani meluruskan stereotip kedaerahan secara elegan berbasis data objektif dan mengembalikan forum pada standar penilaian adil bagi seluruh wilayah NKRI. Poin 4 (D): Objektif secara pribadi, namun membiarkan bias stereotip memengaruhi anggota rapat lain. Poin 3 (B): Kurang peduli pada keadilan antarwilayah. Poin 2 (E): Membalas stereotip dengan stereotip memperburuk polarisasi. Poin 1 (A): Menormalisasi diskriminasi daerah.",
  },
  {
    id: "cpns26_tkp_rad_34",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Rekan Baru Terpapar Konten Konspirasi Anti-Pemerintah",
    question:
      "Seorang CPNS baru di ruangan Anda sering menonton video teori konspirasi yang menuduh seluruh program pemerintah termasuk vaksinasi dan sensus penduduk sebagai agenda jahat, lalu mulai ragu menjalankan tugas pendataan lapangan. Sikap terbaik Anda sebagai senior adalah:",
    options: [
      { id: "a", text: "Menjauhinya dan meminta pimpinan membatalkan status kepegawaiannya segera." },
      { id: "b", text: "Membiarkannya saja asalkan ia tetap datang ke kantor tepat waktu." },
      { id: "c", text: "Berdebat sengit dengannya setiap pagi sampai ia mengakui kesalahannya." },
      { id: "d", text: "Mengajaknya berdiskusi santai dengan data resmi dan bukti manfaat nyata program pemerintah bagi warga, mendampinginya saat turun lapangan, serta berkoordinasi dengan pembina/mentor bila keraguannya tetap menghambat tugas." },
      { id: "e", text: "Langsung melaporkan perilaku menonton videonya ke atasan tanpa pernah mengajaknya berdialog." },
    ],
    correct: "d",
    scores: { a: 2, b: 1, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Mengombinasikan pembinaan persuasif berbasis fakta lapangan, pendampingan kerja langsung, dan koordinasi mentor secara proporsional. Poin 4 (E): Langkah pengawasan tepat, tetapi lebih efektif bila didahului dialog pembinaan rekan kerja. Poin 3 (C): Debat konfrontatif sering memicu sikap defensif. Poin 2 (A): Menjauhi pegawai baru berisiko mendorong isolasi. Poin 1 (B): Membiarkan pegawai gagal menjalankan tugas pelayanan negara.",
  },
  {
    id: "cpns26_tkp_rad_35",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Etika Menyikapi Perbedaan Tradisi Lokal saat Dinas Luar",
    question:
      "Saat bertugas menyosialisasikan program pemerintah di sebuah kabupaten dengan tradisi adat yang kuat, seorang anggota tim Anda mencela ritual penyambutan adat setempat sebagai hal kuno di hadapan panitia daerah. Tindakan cepat terbaik Anda adalah:",
    options: [
      { id: "a", text: "Ikut mengkritik ritual penyambutan itu supaya acara cepat masuk ke materi inti." },
      { id: "b", text: "Pura-pura tidak mendengar karena merasa tidak enak menegur teman sendiri." },
      { id: "c", text: "Menegur rekan itu dengan keras di depan tokoh adat agar mereka tahu tim Anda tidak sependapat." },
      { id: "d", text: "Mengucapkan terima kasih kepada tokoh adat tanpa pernah mengingatkan rekan Anda soal ucapannya." },
      { id: "e", text: "Segera menyampaikan apresiasi tulus atas sambutan hangat dan kearifan lokal masyarakat untuk menjaga keharmonisan, lalu mengingatkan rekan secara pribadi mengenai etika menghormati budaya daerah." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Langsung memulihkan kehormatan dan kepercayaan tokoh adat secara santun serta membina rekan secara personal agar memahami peran ASN sebagai perekat kebinekaan budaya. Poin 4 (D): Menjaga situasi sesaat, tetapi rekan bisa mengulangi kesalahan serupa di tempat lain. Poin 3 (C): Menegur keras di depan umum menciptakan suasana canggung. Poin 2 (B): Membiarkan penghinaan budaya lokal. Poin 1 (A): Ikut merendahkan kearifan lokal.",
  },
  {
    id: "cpns26_tkp_rad_36",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Penolakan Menggunakan Fasilitas Bersama Lintas Kelompok",
    question:
      "Di ruang makan kantor, sekelompok kecil pegawai mulai menempelkan catatan buatan sendiri yang membatasi penggunaan peralatan makan tertentu hanya bagi kelompok mereka dengan alasan perbedaan keyakinan secara berlebihan, sehingga menimbulkan rasa tersinggung pegawai lain. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Mengusulkan kepada pengelola fasilitas kantor untuk menertibkan aturan ruang bersama secara inklusif, mengajak dialog kedua pihak dengan penuh empati, dan menyediakan penanda standar higienis yang menghormati kebutuhan semua pegawai tanpa eksklusivisme." },
      { id: "b", text: "Melaporkan kejadian tersebut kepada bagian umum agar catatan itu segera dicabut." },
      { id: "c", text: "Langsung merobek catatan tersebut sambil memarahi kelompok yang menempelkannya." },
      { id: "d", text: "Memilih makan di luar kantor setiap hari agar tidak terlibat persoalan itu." },
      { id: "e", text: "Membuat catatan balasan serupa di meja lain untuk kelompok sendiri." },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 2, d: 3, e: 1 },
    discussion:
      "Poin 5 (A): Menyelesaikan gesekan secara sistemik dan empatik melalui pengelola fasilitas, membuka dialog agar tidak ada pihak merasa terdiskriminasi, dan menerapkan standar kebersihan bersama yang inklusif. Poin 4 (B): Tertib prosedural, namun belum memulihkan keharmonisan antarpegawai. Poin 3 (D): Menghindar dari masalah. Poin 2 (C) & Poin 1 (E): Memperuncing polarisasi kelompok di tempat kerja.",
  },
  {
    id: "cpns26_tkp_rad_37",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Konten Ekstremisme di Grup Alumni Pelatihan ASN",
    question:
      "Di grup pesan alumni pelatihan dasar CPNS yang beranggotakan ratusan ASN muda lintas kementerian, seseorang mengirimkan tautan artikel yang menghasut kebencian terhadap pemerintah sah dan menyerukan pembangkangan aturan negara. Sebagai anggota grup, sikap paling tepat Anda adalah:",
    options: [
      { id: "a", text: "Keluar dari grup secara diam-diam supaya akun Anda tidak dikaitkan dengan kiriman itu." },
      { id: "b", text: "Mengingatkan secara tenang di grup mengenai komitmen sumpah ASN dan etika komunikasi digital, meminta admin menertibkan konten provokatif, serta meluruskan dengan prinsip kesetiaan pada Pancasila dan UUD NRI 1945." },
      { id: "c", text: "Menghubungi admin grup secara pribadi agar menghapus tautan tersebut tanpa menyampaikan pengingat di grup." },
      { id: "d", text: "Membalas dengan komentar ejekan keras agar pengirimnya keluar dari grup." },
      { id: "e", text: "Membaca dan meneruskan tautan itu ke grup lain untuk menanyakan pendapat teman." },
    ],
    correct: "b",
    scores: { a: 3, b: 5, c: 4, d: 2, e: 1 },
    discussion:
      "Poin 5 (B): Memberikan kontra-narasi kebangsaan yang menyejukkan langsung di ruang publik grup agar anggota lain tidak terpengaruh, sekaligus mengaktifkan peran moderasi admin secara tertib. Poin 4 (C): Menjaga kebersihan grup lewat admin, tetapi belum memberi edukasi kolektif kepada anggota lain. Poin 3 (A): Menyelamatkan diri sendiri tanpa mencegah penyebaran. Poin 2 (D): Memicu keributan. Poin 1 (E): Memperluas jangkauan propaganda pembangkangan.",
  },
  {
    id: "cpns26_tkp_rad_38",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Menyikapi Perbedaan Pendapat dalam Forum Kebijakan Publik",
    question:
      "Dalam rapat dengar pendapat bersama masyarakat, seorang perwakilan warga mengkritik keras kebijakan instansi Anda dengan nada tinggi. Beberapa rekan mulai melabeli warga tersebut sebagai kelompok radikal tanpa dasar bukti. Tindakan paling bijak Anda adalah:",
    options: [
      { id: "a", text: "Ikut melabeli warga tersebut supaya kritiknya tidak perlu ditanggapi dalam notulen rapat." },
      { id: "b", text: "Meminta petugas keamanan mengusir warga tersebut begitu ia mulai mengkritik." },
      { id: "c", text: "Membedakan secara objektif antara kritik kebijakan yang sah dalam demokrasi dan tindakan radikalisme, mendengarkan substansi masukan warga secara tenang, serta meluruskan rekan agar tidak gegabah memberi stigma." },
      { id: "d", text: "Tetap mencatat masukan warga di notulen tanpa menegur rekan yang melontarkan stigma." },
      { id: "e", text: "Menghentikan rapat lebih awal supaya tidak terjadi perdebatan lanjutan." },
    ],
    correct: "c",
    scores: { a: 1, b: 2, c: 5, d: 4, e: 3 },
    discussion:
      "Poin 5 (C): Memahami secara matang perbedaan antara kritik demokratis yang konstitusional dengan radikalisme/ekstremisme kekerasan, tetap melayani aspirasi warga, dan mencegah stigmatisasi sepihak yang justru merusak kepercayaan publik. Poin 4 (D): Profesional dalam pencatatan, tetapi belum meluruskan bias rekan. Poin 3 (E): Menghindari dialog publik. Poin 2 (B) & Poin 1 (A): Bersikap otoriter dan menyalahgunakan label radikalisme untuk membungkam kritik.",
  },
  {
    id: "cpns26_tkp_rad_39",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Kolaborasi Sosial Bersama Komunitas Lintas Agama",
    question:
      "Saat terjadi bencana banjir di wilayah kerja instansi Anda, relawan dari berbagai organisasi keagamaan dan komunitas adat turut membuka dapur umum bersama. Seorang staf mengusulkan agar penyaluran bantuan instansi hanya bekerja sama dengan satu kelompok tertentu yang seiman dengannya. Sikap terbaik Anda adalah:",
    options: [
      { id: "a", text: "Menyetujui usulan staf itu agar koordinasi lapangan terasa lebih singkat." },
      { id: "b", text: "Menyerahkan bantuan ke satu kelompok dulu, sementara kelompok lain dibantu bila masih ada sisa." },
      { id: "c", text: "Menyalurkan bantuan sendiri secara terpisah tanpa berkoordinasi dengan relawan mana pun." },
      { id: "d", text: "Menegaskan bahwa penanggulangan bencana bersifat kemanusiaan dan non-diskriminatif, lalu mengoordinasikan distribusi bantuan secara merata bersama seluruh relawan lintas kelompok sesuai data kebutuhan korban." },
      { id: "e", text: "Tetap menyalurkan ke semua posko relawan tetapi tanpa mengajak staf tersebut berdiskusi soal prinsip non-diskriminasi." },
    ],
    correct: "d",
    scores: { a: 1, b: 2, c: 3, d: 5, e: 4 },
    discussion:
      "Poin 5 (D): Menjadikan nilai kemanusiaan yang adil dan beradab sebagai kompas utama, membangun kolaborasi lintas iman di situasi darurat, dan memastikan distribusi bantuan berbasis kebutuhan riil korban. Poin 4 (E): Praktik penyalurannya adil, tetapi melewatkan momen pembinaan nilai kepada staf. Poin 3 (C): Kurang kolaboratif di saat darurat. Poin 2 (B) & Poin 1 (A): Diskriminatif dalam misi kemanusiaan.",
  },
  {
    id: "cpns26_tkp_rad_40",
    type: "TKP Anti-Radikalisme",
    category: "Anti-Radikalisme - Komitmen Pancasila dalam Kegiatan Pembinaan Pegawai",
    question:
      "Instansi Anda diminta merancang kegiatan penguatan wawasan kebangsaan tahunan bagi pegawai agar tidak sekadar menjadi ceramah satu arah yang cepat dilupakan. Gagasan paling efektif yang Anda tawarkan adalah:",
    options: [
      { id: "a", text: "Menghapus kegiatan tersebut karena semua ASN dianggap sudah paham Pancasila sejak sekolah." },
      { id: "b", text: "Cukup meminta pegawai menandatangani pakta integritas tertulis setiap tahun tanpa kegiatan diskusi." },
      { id: "c", text: "Mengadakan seminar panjang seharian yang hanya berisi pembacaan peraturan oleh satu pembicara." },
      { id: "d", text: "Membagikan modul PDF wawasan kebangsaan lewat email untuk dibaca masing-masing pegawai." },
      { id: "e", text: "Merancang lokakarya studi kasus dilema pelayanan inklusif, dialog lintas budaya, dan aksi sosial kolaboratif di masyarakat sehingga nilai Pancasila dipraktikkan langsung dalam kerja sehari-hari." },
    ],
    correct: "e",
    scores: { a: 1, b: 2, c: 3, d: 4, e: 5 },
    discussion:
      "Poin 5 (E): Membumikan Pancasila secara kontekstual melalui studi kasus kerja nyata, dialog inklusif, dan praktik pengabdian masyarakat agar benar-benar membentuk ketahanan ideologi pegawai. Poin 4 (D): Ada upaya literasi tetapi pasif dan minim interaksi. Poin 3 (C): Formalistis dan kurang membekas. Poin 2 (B): Sekadar simbol administratif. Poin 1 (A): Mengabaikan pentingnya pembinaan kebangsaan berkelanjutan.",
  },
];

export const CPNS_TKP_ANTIRADIKALISME_QUESTIONS: QuestionItem[] = [
  ...CPNS_TKP_ANTIRADIKALISME_BASE,
  ...CPNS_TKP_ANTIRADIKALISME_EXPANSION,
];
