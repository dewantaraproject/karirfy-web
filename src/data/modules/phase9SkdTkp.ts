import type { LearningModule } from "../../types/modules";
import { PHASE9_TKP_CASES } from "./phase9TkpCases";

const SVC = PHASE9_TKP_CASES["mod-37-skd-tkp-pelayanan"];
const NET = PHASE9_TKP_CASES["mod-38-skd-tkp-jejaring"];
const SOC = PHASE9_TKP_CASES["mod-39-skd-tkp-sosbud"];
const PRO = PHASE9_TKP_CASES["mod-40-skd-tkp-profesionalisme"];
const TIK = PHASE9_TKP_CASES["mod-41-skd-tkp-tik"];
const RAD = PHASE9_TKP_CASES["mod-42-skd-tkp-antiradikalisme"];

export const PHASE9_MODULES: LearningModule[] = [
  {
    id: "mod-37-skd-tkp-pelayanan",
    moduleNumber: 37,
    phaseNumber: 9,
    phaseName: "Fase 9: Bedah Tryout SKD TKP 6 Aspek (Paket 1 · 45 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 10 Soal TKP",
    tone: "c-rose",
    title: "TKP · Pelayanan Publik & Solusi Cepat",
    subtitle:
      "Bedah 10 soal Pelayanan Publik Paket 1: Pembeda Skor 5 vs Skor 4 pada antrean warga, keluhan publik, layanan inklusif difabel/lansia, dan perbaikan prosedur loket.",
    levelBadge: "Fase 9 · Bedah TKP Pelayanan",
    estimatedMinutes: 25,
    linkedExerciseType: "Work Personality",
    tags: [
      "skd",
      "bedah paket 1",
      "tkp",
      "pelayanan publik",
      "skor 5",
      "layanan inklusif",
    ],
    mentalModelIntro:
      "Aspek **Pelayanan Publik** menyumbang 10 soal nyata di Paket 1 (`#68, #69, #72, #73, #75, #76, #88, #89, #91, #95`). Pola paling mematikan di subtes ini bukanlah membedakan Skor 5 dari Skor 1, melainkan memisahkan **Skor 5 dari Skor 4**! Opsi Skor 4 nyaris selalu terdengar sangat sopan, empatik, dan patuh aturan, tetapi kalah satu tingkat dari Skor 5 karena berhenti di ucapan ramah sambil tetap menyuruh warga pulang-pergi, menunda proses sampai alat normal, atau tidak menambal akar kesenjangan akses.\n\nDengan memetakan dilemma pada **Matriks 5→1 Pelayanan Publik**, kunci **Skor 5** selalu berdiri di persimpangan dua prinsip: **(1) Lindungi hak layanan warga seketika secara kreatif-prosedural (jalur susulan resmi / cadangan sah / inklusif tanpa langgar aturan)**, DAN **(2) tutup celah sistemik agar kejadian serupa tak terulang**.",
    goldenRules: [
      "Skor 5 Pelayanan Publik = **Empati + Solusi Kontinuitas Layanan Sekarang + Kepatuhan Verifikasi Sah** (jangan paksa warga bolak-balik bila berkas inti lengkap).",
      "Pembeda cepat Skor 5 vs Skor 4: Skor 4 bersikap ramah & menjelaskan aturan formal, sedangkan Skor 5 hadir dengan **mekanisme alternatif resmi** (jalur unggah susulan, verifikasi manual tertib, antar/loker fleksibel).",
      "Dalam kasus warga rentan (**lansia sidik jari aus**, **korban banjir**, **warga desa terpencil**, **pekerja shift**), layanan inklusif wajib menyesuaikan metode tanpa memotong standar keabsahan.",
      "Saat terjadi penumpukan antrean atau nomor terlewat karena kondisi darurat, keterbukaan alasan berbasis urutan objektif dan jalur tunggu adil selalu mengungguli penolakan kaku.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Kontinuitas Layanan Saat Gangguan Teknis & Aturan Baru (#68, #69, #72)",
        explanation:
          "Tiga kasus pembuka (`#68` syarat baru belum sinkron di web, `#69` scanner rusak saat antre, `#72` gagal pindai sidik jari lansia) membedah satu inti nilai: **warga tidak boleh menanggung kerugian akibat kendala internal instansi atau keterbatasan fisik**. Kunci Skor 5 memproses berkas inti yang sudah sah sambil membuka saluran susulan resmi atau metode biometrik/verifikasi cadangan berpersetujuan pimpinan, ketimbang menunda total.",
        diagram: {
          kind: "tkp-score-ladder",
          title: "Tangga Kalibrasi Skor 5 → 1 Aspek Pelayanan Publik",
          caption:
            "Bandingkan beda sikap proaktif-solutif (Skor 5) terhadap sekadar sopan-kaku (Skor 4) hingga menolak layanan (Skor 1).",
        },
        formula:
          "Skor 5 Loket Adaptif: `Terima Berkas Inti Sah + Kanal Susulan/Cadangan Sah` | Hindari `Skor 4 (Sopan Tetapi Suruh Balik Lagi)`",
        contrastive: {
          incorrectApproach:
            "Memilih opsi yang terkesan disiplin ketat ('tolak dulu semua berkas sampai lampiran baru lengkap dalam satu map fisik') atau hanya ramah menjelaskan kerusakan scanner.",
          correctApproach:
            "Pisahkan inti verifikasi yang dapat dijalankan hari ini (`layanan tetap jalan`) dari langkah pengamanan dokumen susulan/biometrik sah tanpa merugikan warga yang sudah mengambil cuti.",
          reason:
            "Pelayanan prima ASN BerAKHLAK mengukur output **ketuntasan solusi bagi masyarakat** tanpa melanggar integritas prosedur.",
        },
        examples: SVC.slice(0, 3),
        commonPitfall:
          "Terkecoh memilih opsi Skor 4 yang dimulai kata-kata hangat seperti `'Menjelaskan dengan sangat sopan...'` padahal ekor kalimatnya tetap meminta pemohon pulang tanpa solusi.",
      },
      {
        stepNumber: "02",
        title: "Fleksibilitas Jam Kerja, SLA Waktu & Redakan Keluhan Emosi (#73, #75, #76)",
        explanation:
          "Klaster `#73` (pekerja shift tak bisa ambil dokumen jam kerja), `#75` (menjaga ketepatan SLA verifikasi), dan `#76` (keluhan emosional orang tua pemohon) menguji keseimbangan **standar baku waktu + empati komunikasi tenang + jalur fleksibel yang akuntabel**. Jangan memilih opsi yang melempar pekerjaan ke jam istirahat tanpa pencatatan atau terpancing emosi menghadapi nada tinggi warga.",
        diagram: {
          kind: "tkp-dilemma-matrix",
          title: "Matriks Dilema Pelayanan: Kecepatan SLA vs Akuntabilitas Prosedur",
          caption:
            "Uji posisi opsi jawaban pada sumbu empati solutif vs kepatuhan aturan agar selalu mengunci kuadran Skor 5.",
        },
        formula:
          "Layanan Inklusif Shift (`#73`): `Kanal Resmi Pengambilan Fleksibel/Kuasa/Loker` | Emosi Warga (`#76`): `Tenang + Validasi + Solusi Terukur`",
        contrastive: {
          incorrectApproach:
            "Memberi syarat kaku hanya jam operasional kantor tanpa kanal perwakilan/loker atau berdebat balik membela diri saat orang tua pemohon marah.",
          correctApproach:
            "Sediakan opsi resmi di luar batas tatap muka sempit (surat kuasa sah / loker terverifikasi / pengiriman terdata) dan tanggapi keluhan emosional dengan de-eskalasi factual yang menyelesaikan masalah.",
          reason:
            "Kepatuhan SLA dan empati komunikasi wajib bermuara pada penyelesaian hambatan konkret penerima layanan.",
        },
        examples: SVC.slice(3, 6),
        commonPitfall:
          "Memilih janji lisan cepat atau penyelesaian informal di luar loket tanpa bukti serah terima resmi yang akuntabel.",
      },
      {
        stepNumber: "03",
        title: "Transparansi Antrean & Penanganan Nomor Terlewat (#88, #89)",
        explanation:
          "Dua kasus antrean (`#88` transparansi alasan keterlambatan pemeriksaan kendaraan & `#89` pemegang nomor terlewat berhalangan medis/darurat) menunjukkan cara ASN mengelola rasa keadilan ruang tunggu. Transparansi alasan teknis ditambah pemulihan urutan berimbang (tanpa menyerobot seluruh antrean yang sudah duduk) menghasilkan Skor 5 karena menjaga ketertiban sekaligus empati.",
        formula:
          "Keadilan Ruang Tunggu: `Transparansi Alasan Terbuka + Estimasi Waktu` | Nomor Terlewat: `Sisip Terukur/Verifikasi Tanpa Rugikan Antrean Lain`",
        contrastive: {
          incorrectApproach:
            "Menghanguskan sepihak nomor antrean pemohon yang baru kembali dari toilet/darurat atau menyembunyikan kendala alat dari warga agar tak ribut.",
          correctApproach:
            "Informasikan secara terbuka penyebab hambatan + estimasi baru di papan/pengeras suara, dan atur penyisipan proporsional atas persetujuan prosedur antrean.",
          reason:
            "Keterbukaan progres meredam keresahan antrean jauh lebih efektif ketimbang berdiam atau mengambil keputusan semena-mena.",
        },
        examples: SVC.slice(6, 8),
        commonPitfall:
          "Memilih menghanguskan mutlak nomor antrean atau menyuruh daftar ulang besok hanya demi kesederhanaan petugas.",
      },
      {
        stepNumber: "04",
        title: "Pemulihan Pasca-Bencana & Pemerataan Akses Desa 3T (#91, #95)",
        explanation:
          "Dua penutup Pelayanan Publik Paket 1 (`#91` pemulihan dokumen warga korban banjir & `#95` warga desa terpencil minim akses internet) menekankan watak layanan aktif menjemput bola. Di masa darurat bencana maupun kesenjangan wilayah 3T, ASN Skor 5 tidak menunggu warga datang ke kota dengan berkas utuh, melainkan menghadirkan **jemput bola / validasi silang basis data terpusat + kanal informasi luring terjangkau**.",
        formula:
          "Pasca-Banjir (`#91`): `Layanan Darurat + Validasi Basis Data Induk` | Desa Terpencil (`#95`): `Jemput Bola + Media Akses Lokal`",
        contrastive: {
          incorrectApproach:
            "Menyamakan standar syarat pengajuan normal (surat kehilangan rinci fisik) kepada korban banjir yang kehilangan seluruh berkasnya.",
          correctApproach:
            "Manfaatkan pos layanan darurat terpadu + verifikasi data kependudukan/arsip digital untuk menerbitkan ulang dokumen penting warga terdampak dengan cepat.",
          reason:
            "Asas responsivitas dan keadilan pelayanan publik menuntut negara adaptif saat masyarakat mengalami keadaan kahar atau kesenjangan infrastruktur.",
        },
        examples: SVC.slice(8, 10),
        commonPitfall:
          "Mewajibkan warga terpencil mengakses aplikasi daring penuh tanpa menyediakan pos layanan keliling atau pendampingan perangkat desa.",
      },
    ],
    strategyLadder: {
      basicLabel: "Basic (Cari Sikap Peduli)",
      basic: "Gugurkan opsi kaku menolak warga atau acuh terhadap hambatan lapangan (Skor 1-2) dalam 5 detik pertama.",
      standardLabel: "Standard (Audit Skor 5 vs 4)",
      standard: "Bandingkan dua opsi teratas: pilih yang menuntaskan hambatan saat itu juga secara prosedural tanpa menyuruh bolak-balik.",
      shortcutLabel: "Shortcut (< 25 Detik)",
      shortcut: "Cari kombinasi kata `terima berkas utama + jalur susulan resmi / alternatif inklusif sah + tutup celah akar`.",
      analysis: "Poin 4 biasanya sopan dan simpatik tetapi pasif; Poin 5 menggabungkan empati dengan solusi operasional terukur.",
    },
    decisionTree: [
      {
        step: "Tahap 1 · Diagnosa Hambatan Warga",
        question: "Apa akar kendala warga di meja loket?",
        branches: [
          {
            condition: "Kesalahan sinkronisasi informasi dinas / alat rusak / keterbatasan lansia",
            outcome: "Aktifkan Solusi Kontinuitas Sah",
            rule: "Jangan limpahkan dampak kegagalan internal dinas ke warga; proses yang ada + beri jalur susulan/alternatif sah.",
          },
          {
            condition: "Keadaan kahar (banjir) atau jarak desa terpencil 3T",
            outcome: "Terapkan Pos Jemput Bola & Basis Data Induk",
            rule: "Ringankan proses pembuktian fisik via padanan data kependudukan dan layanan keliling terjadwal.",
          },
        ],
      },
      {
        step: "Tahap 2 · Pemisah Skor 5 vs Skor 4",
        question: "Dua opsi sama-sama ramah & patuh aturan; mana yang Skor 5?",
        branches: [
          {
            condition: "Hanya menjelaskan aturan sopan lalu menyuruh warga kembali lengkap",
            outcome: "Skor 4 (Kalah Solutif)",
            rule: "Baik secara tata krama, tetapi belum menghilangkan beban biaya/waktu pemohon hari ini.",
          },
          {
            condition: "Memberi mekanisme resmi agar warga tuntas tanpa bolak-balik / langgar SOP",
            outcome: "Kunci Skor 5",
            rule: "Gabungkan inovasi saluran resmi + koordinasi atasan/sistem agar berulang secara aman.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Pelayanan Publik (10 dari 45 soal TKP Paket 1 = 22% porsi TKP) adalah pengangkat skor TKP di atas ambang aman 166-200.",
      bumnApplication:
        "Sejalan dengan core value Kompeten dan Harmonis saat menangani keluhan pelanggan maupun perbaikan SOP layanan BUMN.",
      lpdpScoringImpact:
        "Refleksi solusi sistemik untuk warga rentan memperkuat komitmen pengabdian publik di wawancara beasiswa.",
    },
    questions: [
      {
        id: "m37-q1",
        difficulty: "Dasar",
        question:
          "Saat situs resmi dinas belum mencantumkan syarat tambahan terbaru padahal pemohon sudah mengambil cuti kerja membawa berkas lama lengkap sesuai web, respons bernilai **Skor 5** adalah ...",
        options: [
          "Memverifikasi berkas utama yang sah sambil membuka jalur unggah daring susulan untuk syarat tambahan",
          "Menjelaskan dengan amat sopan bahwa syarat berubah minggu ini lalu meminta pemohon kembali besok membawa map baru",
          "Menempelkan salinan surat edaran syarat terbaru di kaca loket tanpa menerima berkas hari itu",
          "Menerima seluruh berkas tanpa meminta syarat tambahan selamanya di luar pengetahuan atasan",
        ],
        correctAnswer:
          "Memverifikasi berkas utama yang sah sambil membuka jalur unggah daring susulan untuk syarat tambahan",
        ruleReference: "Skor 5 Pelayanan Publik: Kontinuitas & Akuntabilitas",
        explanation:
          "Skor 5 melindungi warga dari kelalaian pembaruan informasi internal tanpa melanggar aturan (syarat tambahan tetap dipenuhi lewat jalur susulan).",
      },
      {
        id: "m37-q2",
        difficulty: "Menengah",
        question:
          "Apa pembeda terpenting antara opsi **Skor 5** dan opsi **Skor 4** pada skenario Pelayanan Publik TKP?",
        options: [
          "Skor 5 menuntaskan masalah lewat jalur alternatif sah sekarang juga, sedangkan Skor 4 masih menyuruh warga menunggu/bolak-balik",
          "Skor 5 berani melanggar semua aturan SOP secara diam-diam demi mempercepat waktu tunggu",
          "Skor 4 tidak pernah menyapa warga sedangkan Skor 5 hanya memberi senyuman dan pamflet",
          "Skor 5 melimpahkan seluruh pemohon keluhan langsung kepada kepala dinas di ruang kerja",
        ],
        correctAnswer:
          "Skor 5 menuntaskan masalah lewat jalur alternatif sah sekarang juga, sedangkan Skor 4 masih menyuruh warga menunggu/bolak-balik",
        ruleReference: "Kalibrasi Poin 5 vs Poin 4 TKP",
        explanation:
          "Poin 4 umumnya sudah sangat sopan dan berempati, namun solusinya belum tuntas memutus hambatan warga secara resmi.",
      },
      {
        id: "m37-q3",
        difficulty: "Menengah",
        question:
          "Jika pemindai sidik jari gagal membaca sidik jari seorang pemohon lansia yang sudah berulang kali mencoba di loket layanan, langkah bernilai **Skor 5** ialah ...",
        options: [
          "Menawarkan metode verifikasi biometrik/identitas alternatif yang sah (mis. iris/dokumen pendukung) sesuai ketentuan resmi",
          "Meminta pemohon lansia mencoba terus sampai alat pembaca bisa mendeteksi sidik jari secara normal",
          "Menolak permohonan pelayanan karena sistem hanya menerima satu jenis input sidik jari",
          "Meminta lansia mencari surat keterangan medis dari rumah sakit sebelum kembali ke loket bulan depan",
        ],
        correctAnswer:
          "Menawarkan metode verifikasi biometrik/identitas alternatif yang sah (mis. iris/dokumen pendukung) sesuai ketentuan resmi",
        ruleReference: "Layanan Inklusif Kelompok Rentan & Lansia",
        explanation:
          "Pelayanan inklusif tidak boleh menghambat hak lansia akibat faktor fisik alami; selalu aktifkan kanal autentikasi cadangan yang sah.",
      },
      {
        id: "m37-q4",
        difficulty: "Lanjutan",
        question:
          "Dalam memulihkan dokumen warga korban banjir bandang yang seluruh arsip rumahnya hanyut (`#91`), prinsip layanan darurat bernilai **Skor 5** menekankan ...",
        options: [
          "Menggelar layanan darurat berbasis verifikasi silang basis data kependudukan/induk agar dokumen terbit cepat tanpa syarat berkas hanyut",
          "Mensyaratkan fotokopi dokumen lama dan kartu keluarga asli agar arsip pencetakan baru tertib secara hukum",
          "Menunggu seluruh lingkungan permukiman warga selesai dibersihkan total dua bulan setelah banjir",
          "Meminta warga datang antre satu per satu ke kantor pusat provinsi dengan surat pengantar RT berstempel basah",
        ],
        correctAnswer:
          "Menggelar layanan darurat berbasis verifikasi silang basis data kependudukan/induk agar dokumen terbit cepat tanpa syarat berkas hanyut",
        ruleReference: "Responsivitas Layanan Pasca-Bencana",
        explanation:
          "Pada kondisi darurat kahar, basis data digital terpusat menggantikan persyaratan fisik yang hilang agar hak sipil korban segera pulih.",
      },
      {
        id: "m37-q5",
        difficulty: "Dasar",
        question:
          "Ketika antrean loket terhenti sementara akibat perbaikan teknis sistem, tindakan komunikasi antrean bernilai **Skor 5** ialah ...",
        options: [
          "Menjelaskan penyebab gangguan secara jujur, menyampaikan estimasi waktu, dan menyusun solusi cadangan tertib",
          "Diam melayani seadanya supaya pemohon tidak bertanya tentang durasi perbaikan alat",
          "Membatalkan semua nomor antrean hari itu dan menyuruh seluruh warga pulang tanpa catatan",
          "Menyalahkan tim TI internal secara terbuka di depan kerumunan pemohon agar loket dianggap bersih",
        ],
        correctAnswer:
          "Menjelaskan penyebab gangguan secara jujur, menyampaikan estimasi waktu, dan menyusun solusi cadangan tertib",
        ruleReference: "Transparansi Antrean & Pengelolaan Ekspektasi Publik",
        explanation:
          "Transparansi jujur tanpa melempar kesalahan antarunit ditambah perkiraan waktu dan jalur alternatif meredam kepanikan antrean.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m37-err1",
        flawLocation: "Terjebak Opsi 'Sopan Tetapi Memulangkan Pemohon' (Skor 4)",
        flawedWork:
          "Memilih jawaban yang ramah menjelaskan aturan baru lalu meminta warga pulang dulu melengkapi dokumen kelurahan/kecamatan (#68).",
        correctedWork:
          "Cari opsi Skor 5 yang **menerima dan memproses berkas inti yang sudah sah hari ini** serta memberi jalur susulan daring/resmi untuk kekurangan baru.",
        reason: "Kesopanan pasif hanya memberi Skor 4; penyelesaian tuntas tanpa merugikan pemohon menghasilkan Skor 5.",
      },
      {
        id: "m37-err2",
        flawLocation: "Memaksakan Prosedur Kertas Normal ke Korban Bencana / Desa 3T",
        flawedWork:
          "Menuntut persyaratan berkas hilang lengkap atau pendaftaran daring penuh bagi korban banjir dan warga minim sinyal (#91, #95).",
        correctedWork:
          "Gunakan verifikasi basis data terpusat + layanan darurat / jemput bola perangkat desa agar layanan tetap inklusif.",
        reason: "Keadilan layanan publik adaptif terhadap kondisi kahar dan keterbatasan infrastruktur lokal.",
      },
    ],
  },
  {
    id: "mod-38-skd-tkp-jejaring",
    moduleNumber: 38,
    phaseNumber: 9,
    phaseName: "Fase 9: Bedah Tryout SKD TKP 6 Aspek (Paket 1 · 45 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 6 Soal TKP",
    tone: "c-rose",
    title: "TKP · Jejaring Kerja & Kolaborasi Lintas Unit",
    subtitle:
      "Bedah 6 soal Jejaring Kerja Paket 1: Mediasi tanpa menyalahkan, kalibrasi standar lintas dinas, sinkronisasi agenda bersama, dan merawat kepercayaan mitra kerja.",
    levelBadge: "Fase 9 · Bedah TKP Jejaring",
    estimatedMinutes: 20,
    linkedExerciseType: "Behavioral Competencies",
    tags: [
      "skd",
      "bedah paket 1",
      "tkp",
      "jejaring kerja",
      "kolaborasi",
      "mediasi",
    ],
    mentalModelIntro:
      "Aspek **Jejaring Kerja** pada Paket 1 (6 soal: `#81, #83, #86, #90, #93, #94`) mengangkat friksi klasik antarinstansi: standar ukur mutu ekspor berbeda antara petani dan karantina (`#81`), kemitraan bersama OMS/masyarakat sipil (`#83`), ego promosi wisata tiga kabupaten (`#86`), penyelamatan ternak warga saat erupsi lintas sektor (`#90`), permintaan data mendadak berulang antardinas (`#93`), serta koordinasi bantuan darurat perbatasan daerah (`#94`).\n\nKesalahan peserta saat menjawab TKP Jejaring ialah memilih sikap defensif ('menolak karena bukan tupoksi dinas saya') atau sikap baik namun pasif ('meneruskan keluhan lewat surat resmi tanpa mempertemukan para pihak'). Prinsip emas **Skor 5 Jejaring Kerja** ialah menjadi **jembatan penyelarasan akar teknis bersama** tanpa saling mencari kambing hitam.",
    goldenRules: [
      "Saat dua unit saling menyalahkan perbedaan angka/standar (`#81`), Skor 5 selalu **kalibrasi teknis & verifikasi bersama di meja mediasi**, bukan mencari pihak bersalah.",
      "Pada proyek gabungan antardaerah (`#86` pariwisata tiga wilayah), hilangkan ego sektoral dengan menyusun **paket lintas wilayah & jadwal terpadu** yang saling memperbesar manfaat.",
      "Saat menerima permintaan data berulang antarunit (`#93`), hentikan ketidakefisienan lewat **templat baku / kanal pertukaran bersama**, alih-alih mengirim mentahan berulang atau menolak mentah.",
      "Dalam kondisi bencana lintas batas wilayah administratif (`#90`, `#94`), keselamatan warga menuntut **komando posko terpadu dan penyelarasan logistik cepat tanpa menunggu sekat yurisdiksi kaku**.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Mediasi Standar Lintas Dinas & Kemitraan Sipil (#81, #83)",
        explanation:
          "Dua kasus pertama (`#81` perbedaan hasil uji mutu ekspor pertanian dan `#83` kemitraan lembaga masyarakat sipil/LSM) menguji kedewasaan ASN bekerja dengan mitra eksternal. Ketika standar mutu bertabrakan, Skor 5 mempertemukan ketiga pihak guna mengkalibrasi alat dan menyamakan protokol sebelum pengiriman. Saat OMS melontarkan kritik atau mengajak kolaborasi, dialog terbuka berbasis data bersama selalu unggul di atas penutupan akses.",
        diagram: {
          kind: "tkp-dilemma-matrix",
          title: "Matriks Mediasi Kolaboratif: Ego Tupoksi vs Kalibrasi Akar Teknis",
          caption:
            "Posisikan sikap membangun jembatan tiga pihak tanpa mencari kesalahan untuk mengamankan Skor 5 Jejaring Kerja.",
        },
        formula:
          "Friksi Teknis Mitra (`#81`): `Mediasi Tiga Pihak + Kalibrasi Standar` | Kemitraan Sipil (`#83`): `Dialog Data Terbuka + Sinergi Peran`",
        contrastive: {
          incorrectApproach:
            "Memilih menyurati atasan atau menyarankan mitra tunduk sepihak tanpa forum kalibrasi alat ukur bersama.",
          correctApproach:
            "Fasilitasi pertemuan teknis tiga pihak menyamakan tolok ukur alat sebelum barang berangkat, dan buka ruang kolaborasi dengan komunitas sipil sesuai aturan.",
          reason:
            "Kolaborasi sejati membidik perbaikan proses hulu ke hilir bersama mitra, bukan sekadar menang argumen birokrasi.",
        },
        examples: NET.slice(0, 2),
        commonPitfall:
          "Terkecoh memilih opsi Skor 4 yang rajin mencatat & meneruskan laporan ke atasan, namun tidak memprakarsai penyelesaian teknis bersama para pihak.",
      },
      {
        stepNumber: "02",
        title: "Sinergi Tiga Daerah & Koordinasi Darurat Erupsi (#86, #90)",
        explanation:
          "Soal `#86` dan `#90` menempatkan ASN pada kolaborasi multipihak berskala luas: menyelaraskan agenda wisata tiga pemda yang tumpang tindih serta mengoordinasikan penyelamatan ternak warga saat erupsi gunung bersama BNPB/veteriner/relawan. Kunci Skor 5 menukar persaingan promosi menjadi rute kalender terpadu (`co-promotion`) serta memetakan pembagian peran logistik agar tidak terjadi kekosongan ataupun penumpukan tim.",
        diagram: {
          kind: "tkp-score-ladder",
          title: "Spektrum Skor 5 → 1 Kolaborasi Antarwilayah & Lintas Sektor",
          caption:
            "Bandingkan inisiatif orkestrasi lintas daerah/tim (Skor 5) vs jalan sendiri-sendiri di wilayah masing-masing (Skor 1-2).",
        },
        formula:
          "Promosi 3 Daerah (`#86`): `Rute Terpadu + Kalender Silang (Bukan Bersaing)` | Darurat Erupsi (`#90`): `Posko Terpadu Lintas Sektor & Logistik`",
        contrastive: {
          incorrectApproach:
            "Memfokuskan anggaran promosi hanya pada destinasi kabupaten sendiri (#86) atau mengevakuasi ternak sebisanya tanpa menyambungkan jaringan relawan & kendaraan (#90).",
          correctApproach:
            "Inisiasi rapat sinkronisasi agenda tiga daerah menjadi satu ekosistem perjalanan, dan bentuk simpul pembagian sektor evakuasi bersama instansi terkait.",
          reason:
            "Skala masalah regional dan bencana melampaui batas kabupaten; orkestrasi jejaring selalu mengalahkan kerja sendiri.",
        },
        examples: NET.slice(2, 4),
        commonPitfall:
          "Mengira koordinasi lintas daerah akan memakan waktu terlalu lama sehingga lebih memilih bekerja terpisah di yurisdiksi sendiri (Skor 3).",
      },
      {
        stepNumber: "03",
        title: "Sinkronisasi Permintaan Laporan Berulang Antarunit (#93)",
        explanation:
          "Pada Soal `#93`, berbagai unit meminta versi laporan yang hampir sama secara mendadak dengan format berbeda-beda. Skor 5 bukan menolak unit lain dan bukan pula lembur pasrah mengetik ulang selamanya, melainkan menginisiasi **satu dasbor atau templat pertukaran data terpadu** dengan tetap memenuhi tenggat darurat hari ini secara sopan.",
        formula:
          "Duplikasi Laporan Lintas Unit (`#93`): `Penuhi Urgensi Sekarang` | Jangka Panjang: `Inisiasi Templat/Portal Bersama`",
        contrastive: {
          incorrectApproach:
            "Menolak permintaan data unit lain sambil mengirim surat teguran kewenangan, atau membiarkan format pecah berulang tiap bulan.",
          correctApproach:
            "Penuhi kebutuhan segera secara kooperatif sekaligus tawarkan standardisasi satu tabel acuan antarunit untuk siklus berikutnya.",
          reason:
            "Jejaring kerja profesional memadukan ketanggapan jangka pendek dengan efisiensi kolaborasi jangka panjang.",
        },
        examples: NET.slice(4, 5),
        commonPitfall:
          "Mengirimkan berkas mentah acak dengan alasan supaya unit peminta mengolah sendiri (Skor 2-3).",
      },
      {
        stepNumber: "04",
        title: "Koordinasi Bantuan Cepat Daerah Perbatasan (#94)",
        explanation:
          "Soal `#94` menutup klaster Jejaring Kerja dengan uji kemitraan antarwilayah di garis batas kabupaten. Ketika kebutuhan darurat menimpa wilayah perbatasan sebelah, sikap kaku menunggu surat izin resmi berlapis menunda pertolongan. Skor 5 menghubungkan pos lapangan kedua wilayah secepatnya lewat kanal koordinasi resmi agar bantuan tiba tepat waktu dan pertanggungjawaban tetap tercatat rapi.",
        formula:
          "Lintas Batas Administratif (`#94`): `Aksi Cepat Lintas Posko` | Tata Tertib: `Administrasi Pencatatan Paralel`",
        contrastive: {
          incorrectApproach:
            "Menahan bantuan kemanusiaan di gudang batas wilayah sampai surat permintaan resmi antarkepala daerah turun lengkap.",
          correctApproach:
            "Aktifkan kontak komando antarpimpinan wilayah secara cepat guna penyaluran tepat sasaran sambil membereskan berita acara secara paralel.",
          reason:
            "Kedaruratan warga lintas batas menuntut kelenturan koordinasi tanpa melepaskan pencatatan pertanggungjawaban.",
        },
        examples: NET.slice(5, 6),
        commonPitfall:
          "Menyerahkan bantuan begitu saja tanpa komunikasi kepada perangkat wilayah sebelah sehingga terjadi tumpang tindih atau konflik catatan logistik.",
      },
    ],
    strategyLadder: {
      basicLabel: "Basic (Buang Ego Sektor)",
      basic: "Singkirkan opsi yang menyalahkan dinas lain atau menutup diri berdasar batas tupoksi sempit.",
      standardLabel: "Standard (Satukan Teknis & Rute)",
      standard: "Cari kata kunci penyelarasan protokol bersama: mediasi tiga pihak, kalibrasi standar, templat data terpadu, posko lintas wilayah.",
      shortcutLabel: "Shortcut (< 25 Detik)",
      shortcut: "Jika dua opsi sama ramah, pilih yang memuat **langkah pertemuan teknis / integrasi format jangka panjang**!",
      analysis: "Skor 4 kerap mengirim laporan/surat satu arah; Skor 5 merancang ekosistem komunikasi dua arah yang berkelanjutan.",
    },
    decisionTree: [
      {
        step: "Tahap 1 · Diagnosa Friksi Lintas Unit",
        question: "Di mana letak gesekan antarinstansi atau mitra?",
        branches: [
          {
            condition: "Perbedaan alat ukur/format laporan (`#81`, `#93`)",
            outcome: "Kalibrasi Standar & Templat Tunggal Bersama",
            rule: "Hilangkan gesekan lewat penyamaan standar di muka, bukan terus saling menyalahkan tiap kejadian.",
          },
          {
            condition: "Tumpang tindih wilayah wisata atau darurat perbatasan (`#86`, `#90`, `#94`)",
            outcome: "Sinergi Kalender Bersama / Posko Terpadu Cepat",
            rule: "Gabungkan agenda antarwilayah serta prioritaskan bantuan darurat sambil mendokumentasikan koordinasi secara paralel.",
          },
        ],
      },
      {
        step: "Tahap 2 · Validasi Mitra Eksternal",
        question: "Bagaimana merangkul lembaga masyarakat sipil & relawan (`#83`)?",
        branches: [
          {
            condition: "Ada kritik data atau tawaran kolaborasi lapangan",
            outcome: "Dialog Terbuka Berbasis Data & Peran Terukur",
            rule: "Jejaring sehat menempatkan masyarakat sipil sebagai mitra pengawasan yang produktif sesuai koridor aturan.",
          },
          {
            condition: "Tergoda bekerja tertutup agar rapat lebih singkat",
            outcome: "Jebakan Skor 1-2 (Eksklusif)",
            rule: "Menutup kanal mitra eksternal melemahkan legitimasi dan jangkauan eksekusi program.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Jejaring Kerja (6 soal di Paket 1) mengukur kompetensi kolaboratif ASN lintas K/L dan pemerintah daerah.",
      bumnApplication:
        "Sangat relevan langsung dengan panduan perilaku **Kolaboratif** dan **Harmonis** pada core values AKHLAK BUMN.",
      lpdpScoringImpact:
        "Menunjukkan kematangan kepemimpinan lintas pemangku kepentingan (*multi-stakeholder*) saat wawancara LGD & substansi.",
    },
    questions: [
      {
        id: "m38-q1",
        difficulty: "Dasar",
        question:
          "Ketika eksportir, dinas pertanian, dan balai karantina mendapati perbedaan hasil uji kadar air pada komoditas pertanian (`#81`), langkah **Skor 5** paling tepat adalah ...",
        options: [
          "Memfasilitasi mediasi tiga pihak untuk mengkalibrasi alat ukur serta menyamakan protokol pengujian bersama",
          "Mengirim surat teguran resmi agar kelompok tani menyesuaikan diri memakai alat ukur dinas sendiri saja",
          "Menyarankan eksportir menunda seluruh pengiriman dua bulan sampai keluhan mereda dengan sendirinya",
          "Meneruskan laporan aduan ke pimpinan kementerian tanpa mempertemukan ketiga tim teknis lapangan",
        ],
        correctAnswer:
          "Memfasilitasi mediasi tiga pihak untuk mengkalibrasi alat ukur serta menyamakan protokol pengujian bersama",
        ruleReference: "Kolaborasi Lintas Unit: Kalibrasi Akar Teknis (#81)",
        explanation:
          "Skor 5 Jejaring Kerja memulihkan kelancaran kerja lewat sinkronisasi teknis di akar masalah bersama seluruh pihak terkait.",
      },
      {
        id: "m38-q2",
        difficulty: "Menengah",
        question:
          "Tiga kabupaten bertetangga selama ini menggelar festival wisata pada tanggal bentrok sehingga turis terpecah (`#86`). Langkah bernilai **Skor 5** adalah ...",
        options: [
          "Mengusulkan forum koordinasi tiga pemda menyusun kalender wisata terintegrasi & rute paket promosi bersama",
          "Memperbesar hadiah panggung di kabupaten sendiri supaya seluruh wisatawan tersedot ke satu daerah saja",
          "Memindahkan tanggal festival secara mendadak seminggu sebelum acara tanpa memberi tahu dinas tetangga",
          "Mengurangi anggaran promosi luar daerah agar hanya warga lokal kabupaten yang menghadiri festival",
        ],
        correctAnswer:
          "Mengusulkan forum koordinasi tiga pemda menyusun kalender wisata terintegrasi & rute paket promosi bersama",
        ruleReference: "Sinergi Lintas Daerah Berbasis Ekosistem (#86)",
        explanation:
          "Kolaborasi antarwilayah mengubah persaingan zero-sum menjadi pertumbuhan kunjungan bersama untuk seluruh kawasan.",
      },
      {
        id: "m38-q3",
        difficulty: "Menengah",
        question:
          "Tiga bidang sering meminta rekap data yang substansinya identik namun berbeda format di jam mepet tenggat (`#93`). Solusi bernilai **Skor 5** ialah ...",
        options: [
          "Menyajikan data mendesak tepat waktu sambil mengusulkan templat terstandar bersama antartiga bidang",
          "Menolak seluruh permintaan unit lain dan meminta mereka mengolah sendiri data mentah di gudang arsip",
          "Membiarkan tim kerja lembur mengetik format baru tiap pekan tanpa mengajak diskusi penyederhanaan format",
          "Mengirim data seadanya yang kurang lengkap supaya ketiga bidang berhenti meminta pada hari kerja sibuk",
        ],
        correctAnswer:
          "Menyajikan data mendesak tepat waktu sambil mengusulkan templat terstandar bersama antartiga bidang",
        ruleReference: "Efisiensi Koordinasi Lintas Unit",
        explanation:
          "Pelayanan mitra internal tetap berjalan hari ini sembari membenahi akar ketidakefisienan untuk siklus berikutnya.",
      },
      {
        id: "m38-q4",
        difficulty: "Lanjutan",
        question:
          "Saat erupsi gunung mengancam desa lintas kabupaten, tim Anda berfokus menyelamatkan ternak warga (`#90`). Strategi jejaring **Skor 5** ialah ...",
        options: [
          "Menyambungkan posko relawan, dinas peternakan, dan angkutan lintas sektor lewat peta titik kumpul terpadu",
          "Bergerak sendiri menyelamatkan ternak di satu dusun terdekat tanpa berkoordinasi agar cepat selesai",
          "Menunggu surat tugas resmi gabungan dari seluruh bupati baru berani menggerakkan kendaraan operasional",
          "Memfokuskan petugas hanya mencatat jumlah ternak yang tertinggal di zona bahaya sesudah warga mengungsi",
        ],
        correctAnswer:
          "Menyambungkan posko relawan, dinas peternakan, dan angkutan lintas sektor lewat peta titik kumpul terpadu",
        ruleReference: "Orkestrasi Tanggap Darurat Lintas Sektor (#90)",
        explanation:
          "Kedaruratan menuntut simpul koordinasi bersama agar sumber daya angkutan dan tim medis hewan menjangkau seluruh dusun.",
      },
      {
        id: "m38-q5",
        difficulty: "Dasar",
        question:
          "Pembeda utama antara sikap **Jejaring Kerja Skor 5** dan **Skor 4** ketika membantu unit daerah tetangga yang mengalami kendala (`#94`) adalah ...",
        options: [
          "Skor 5 bergerak cepat menyelaraskan posko & pertanggungjawaban paralel, bukan sekadar bersimpati menunggu surat berjenjang",
          "Skor 5 membagikan aset dinas tanpa pencatatan apa pun demi menghindari dokumen serah terima",
          "Skor 4 langsung berangkat ke perbatasan tanpa melaporkan tujuan maupun isi bantuan kepada pimpinan",
          "Skor 5 membebankan seluruh ongkos pengiriman kepada warga desa perbatasan agar hemat kas dinas",
        ],
        correctAnswer:
          "Skor 5 bergerak cepat menyelaraskan posko & pertanggungjawaban paralel, bukan sekadar bersimpati menunggu surat berjenjang",
        ruleReference: "Kelenturan Koordinasi Darurat Berakuntabilitas",
        explanation:
          "Skor 5 mengombinasikan respons tanggap darurat dengan komunikasi resmi paralel agar bantuan legal dan tepat guna.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m38-err1",
        flawLocation: "Hanya Mengirim Nota Dinas Keluhan Tanpa Mediasi (#81)",
        flawedWork:
          "Memilih menyurati atasan melaporkan kesalahan karantina atau petani pada selisih uji ekspor (Skor 3-4).",
        correctedWork:
          "Pertemukan ketiga pihak guna mengkalibrasi alat ukur dan menyepakati standar bersama di lapangan (Skor 5).",
        reason: "Jejaring kerja menuntut penyelesaian teknis kolaboratif daripada eskalasi surat sepihak.",
      },
      {
        id: "m38-err2",
        flawLocation: "Menahan Bantuan Lintas Batas Demi Formalitas Kertas (#94)",
        flawedWork:
          "Menunda pengiriman logistik darurat perbatasan hingga seluruh disposisi administratif selesai di kantor pusat.",
        correctedWork:
          "Aktifkan saluran komunikasi cepat antarpejabat pengampu untuk penyaluran segera seraya melengkapi berita acara secara paralel.",
        reason: "Bantuan tanggap darurat mendahulukan keselamatan publik sambil menjaga tata tertib administrasi.",
      },
    ],
  },
  {
    id: "mod-39-skd-tkp-sosbud",
    moduleNumber: 39,
    phaseNumber: 9,
    phaseName: "Fase 9: Bedah Tryout SKD TKP 6 Aspek (Paket 1 · 45 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 3 Soal TKP + 1 Bonus",
    tone: "c-rose",
    title: "TKP · Sosial Budaya, Adat & Keberagaman",
    subtitle:
      "Bedah 3 soal Sosial Budaya Paket 1 + 1 studi kasus tambahan: Mediasi lahan adat, empati lintas budaya di daerah penempatan, bahasa lokal, dan kohesi warga.",
    levelBadge: "Fase 9 · Bedah TKP Sosbud",
    estimatedMinutes: 18,
    linkedExerciseType: "Behavioral Competencies",
    tags: [
      "skd",
      "bedah paket 1",
      "tkp",
      "sosial budaya",
      "keberagaman",
      "adat",
    ],
    mentalModelIntro:
      "Walaupun hanya muncul 3 nomor spesifik di Paket 1 (`#80` jalur pipa di lahan adat desa, `#85` penugasan ASN di wilayah 3T/adat, `#87` penyesuaian media penyuluhan masyarakat pesisir), **Sosial Budaya** kerap menjadi penentu kelolosan TKP karena jebakannya mempertentangkan **kepentingan pembangunan negara** vs **penghormatan kearifan & hukum adat lokal**.\n\nPeserta yang keliru sering memilih salah satu ekstrem: memaksakan penggusuran memakai izin negara (Skor 1-2), atau sebaliknya menyerah membubarkan proyek air bersih karena segan kepada tetua adat (Skor 2-3). Rumus **Skor 5 Sosial Budaya** selalu menyatukan keduanya lewat **musyawarah setara berbasis penghormatan batas sakral + solusi rute/media adaptif kontekstual**.",
    goldenRules: [
      "Dalam sengketa proyek publik vs tanah/batas sakral adat (`#80`), jangan paksakan alat berat ataupun membatalkan manfaat warga: **musyawarah setara dengan tetua adat menyusun peta batas sakral & rute alternatif** = Skor 5!",
      "Saat bertugas di wilayah 3T/adat baru (`#85`), adaptasi budaya sehat memadukan **rendah hati mempelajari bahasa & tata krama setempat** sambil **tetap menjaga netralitas serta kode etik ASN**.",
      "Penyuluhan kebijakan kepada komunitas pesisir atau agraris tradisional (`#87`) menuntut **adaptasi media visual & kosakata lokal**, bukan memaksakan salindia akademik kaku.",
      "Menghormati perbedaan hari besar, tradisi jamuan, maupun gaya komunikasi tim multikultural tanpa merendahkan siapa pun menjaga kohesi sosial unit kerja.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Mediasi Jalur Proyek Publik di Lahan & Batas Sakral Adat (#80)",
        explanation:
          "Soal `#80` mempertemukan kebutuhan mendesak air bersih warga desa dengan keberadaan area sakral masyarakat adat di calon jalur pipa. Skor 5 menghindari pendekatan koersif maupun menunda total proyek dengan mengajak tetua adat dan perwakilan warga bermusyawarah sejajar memetakan zona sakral dan menyepakati koridor rute alternatif yang aman secara budaya dan teknis.",
        diagram: {
          kind: "tkp-dilemma-matrix",
          title: "Matriks Mediasi Budaya: Tujuan Program Negara vs Kearifan Adat Lokal",
          caption:
            "Posisikan sikap musyawarah setara + peta zona sakral + kesepakatan rute alternatif untuk mengunci poin maksimal 5.",
        },
        formula:
          "Urgensi Air Bersih + Zona Sakral Adat (`#80`): `Musyawarah Setara Tetua Adat + Pemetaan Batas` | Solusi: `Rute Alternatif → Skor 5`",
        contrastive: {
          incorrectApproach:
            "Membawa aparat keamanan untuk memaksa penggalian berdasar surat izin dinas semata, atau sekadar menggali informasi diam-diam tanpa melibatkan tetua dalam peta solusi.",
          correctApproach:
            "Gabungkan **pengakuan tulus hak adat** (pemetaan bersama batas sakral oleh tetua) dengan **keberlanjutan proyek publik** (rute alternatif disepakati bersama).",
          reason:
            "Hukum nasional menghormati kesatuan masyarakat hukum adat (`Pasal 18B ayat 2 UUD 1945`); legitimasi sosial menjamin proyek tidak dirusak jangka panjang.",
        },
        examples: SOC.slice(0, 1),
        commonPitfall:
          "Memilih opsi Skor 4 yang baru menggali informasi adat secara hati-hati tanpa membawa forum kesepakatan rute alternatif konkret.",
      },
      {
        stepNumber: "02",
        title: "Adaptasi Bermartabat ASN di Wilayah 3T & Adat Baru (#85)",
        explanation:
          "Pada Soal `#85`, seorang ASN ditempatkan di wilayah terdepan dengan struktur sosial adat yang jauh berbeda dari kota asalnya. Kunci **Skor 5 Sosial Budaya** menggabungkan kesiapan belajar adat-bahasa setempat dan menghargai tokoh masyarakat tanpa larut ke dalam praktik nepotisme atau penyimpangan integritas pelayanan.",
        formula:
          "Penempatan 3T/Adat Baru (`#85`): `Belajar Bahasa & Norma Lokal + Bangun Kepercayaan Tokoh` | Tetap `Tegak Pada Kode Etik Layanan`",
        contrastive: {
          incorrectApproach:
            "Menutup diri bergaul hanya di mes sesama pendatang, atau memaksakan kebiasaan kota seraya merendahkan tradisi setempat.",
          correctApproach:
            "Hadir aktif memahami kearifan warga lokal secara tulus dan merangkul tokoh komunitas agar agenda pelayanan diterima penuh oleh masyarakat.",
          reason:
            "Penerimaan sosial menentukan keberhasilan implementasi seluruh layanan kesehatan, pendidikan, maupun administrasi di wilayah 3T.",
        },
        examples: SOC.slice(1, 2),
        commonPitfall:
          "Menganggap penyesuaian adat berarti memperbolehkan pungutan/hadiah jabatan di luar aturan resmi dengan dalih 'menghormati tradisi lokal'.",
      },
      {
        stepNumber: "03",
        title: "Penyesuaian Media & Bahasa Penyuluhan Komunitas Pesisir (#87)",
        explanation:
          "Soal `#87` membedah hambatan komunikasi kebijakan di desa pesisir: penyuluh membawa paparan teks panjang penuh istilah birokrasi berbahasa asing sehingga nelayan pasif. Skor 5 tidak menyalahkan tingkat pendidikan nelayan, melainkan mengubah format materi ke **bahasa sehari-hari warga, peraga visual konkret/simulasi langsung, serta sesi tanya jawab santai di waktu senggang nelayan**.",
        formula:
          "Hambatan Literasi Komunitas (`#87`): `Bahasa Istilah Lokal + Peraga Visual` | Jadwal: `Sesuaikan Ritme Nelayan`",
        contrastive: {
          incorrectApproach:
            "Membagikan buku pedoman tebal beristilah teknis hukum kepada warga lalu langsung menutup sesi karena jadwal dinas ketat.",
          correctApproach:
            "Terjemahkan pesan inti kebijakan ke contoh keseharian melaut, pakai alat peraga sederhana/visual mudah, dan sesuaikan jam pertemuan di luar jadwal tangkap.",
          reason:
            "Ukuran kesuksesan komunikasi ASN adalah pemahaman penerima manfaat, bukan banyaknya halaman slide yang dibacakan.",
        },
        examples: SOC.slice(2, 3),
        commonPitfall:
          "Memilih opsi Skor 4 yang mau menjelaskan ulang lebih pelan namun tetap mempertahankan istilah akademik dan jadwal kantor yang bentrok dengan jam melaut.",
      },
      {
        stepNumber: "04",
        title: "Latihan Tambahan: Etika Harmoni Multikultural Tim Lintas Daerah",
        explanation:
          "Selain menghadapi warga eksternal, Sosial Budaya juga menguji keseharian di kantor multikultural: bagaimana merespons perbedaan logat daerah, kebiasaan ibadah, maupun selera menu jamuan kerja ketika memimpin rapat lintas provinsi. Gunakan prinsip **empati inklusif + ruang aman tanpa lelucon stereotip** untuk menjaga kohesi tim.",
        formula:
          "Tim Multikultural Kantor: `Cegah Lelucon Stereotip Suku/Logat` | `Akkomodasi Adil Kebutuhan Ibadah & Konsumsi Tim`",
        contrastive: {
          incorrectApproach:
            "Ikut menertawakan tiruan logat rekan kerja dari daerah lain agar suasana rapat terkesan cair atau menyamakan semua konsumsi rapat tanpa peduli pantangan keyakinan.",
          correctApproach:
            "Alihkan candaan stereotip dengan elegan tanpa mempermalukan pihak mana pun, bangun norma hormat lintas budaya, serta sediakan pilihan kebutuhan dasar tim secara inklusif.",
          reason:
            "Rasa aman psikologis lintas latar belakang budaya menjaga produktivitas kolaborasi dan mencegah perpecahan internal tim.",
        },
        examples: [
          {
            sourceBadge: "Latihan Pola Sosbud · SKD 2026",
            timeTargetSec: 40,
            problem:
              "Dalam rapat penyusunan program lintas provinsi, seorang rekan senior melontarkan candaan menirukan logat daerah asal anggota tim baru hingga sebagian peserta tertawa canggung dan anggota baru itu tampak terdiam menarik diri. Sebagai pimpinan rapat, respons Anda adalah ...",
            options: [
              {
                id: "A",
                text: "Mengalihkan suasana dengan menegaskan fokus kualitas ide tiap daerah secara hangat, sekaligus berbicara empat mata seusai rapat agar budaya saling menghargai terjaga.",
                score: 5,
                isCorrect: true,
              },
              {
                id: "B",
                text: "Menegur senior tersebut dengan nada tinggi langsung di tengah forum rapat agar tidak terulang kembali.",
                score: 4,
                isCorrect: false,
                trapReason: "Skor 4: Tegas menolak stereotip budaya, namun menegur keras di depan umum dapat memicu ketegangan berkepanjangan dalam tim.",
              },
              {
                id: "C",
                text: "Menjelaskan kepada anggota tim baru seusai rapat bahwa candaan logat di kantor ini sekadar tanda keakraban.",
                score: 3,
                isCorrect: false,
                trapReason: "Skor 3: Berusaha menenangkan korban secara pribadi, tetapi menormalisasi stereotip logat daerah tanpa mengoreksi pelaku.",
              },
              {
                id: "D",
                text: "Membiarkan tawa reda sendiri lalu melanjutkan agenda bacaan dokumen berikutnya tanpa berkomentar.",
                score: 2,
                isCorrect: false,
                trapReason: "Skor 2: Bersikap pasif membiarkan anggota tim baru tersisih psikologis di ruang rapat resmi.",
              },
              {
                id: "E",
                text: "Ikut menimpali candaan dengan kisah logat daerah sendiri supaya anggota baru tidak merasa disudutkan.",
                score: 1,
                isCorrect: false,
                trapReason: "Skor 1: Memperpanjang lelucon berbasis ciri suku/daerah sehingga melegalkan eksklusivisme di forum dinas.",
              },
            ],
            steps: [
              "Kunci Skor 5 (Opsi A): Menjaga martabat psikologis rekan baru di forum saat itu juga sekaligus melakukan pembinaan bermartabat secara personal kepada senior.",
              "Pembeda Skor 5 vs Skor 4 (Opsi B): Opsi B benar secara substansi anti-stereotip, tetapi berisiko mempermalukan senior secara terbuka alih-alih pembinaan elegan.",
              "Hindari Skor Terendah (Opsi E): Mengikuti candaan logat suku melanggengkan stereotip kerja.",
            ],
            answer: "`Opsi A` (Skor 5 · Sosial Budaya: Melindungi inklusivitas forum & membina empat mata)",
            shortcutNote:
              "Saat senior menyentuh stereotip suku/logat, alihkan elegan di forum + luruskan empat mata → kombinasi terukur `Skor 5`!",
          },
        ],
        commonPitfall:
          "Memilih membiarkan lelucon logat demi menjaga 'harmoni rapat palsu' atau menegur membentak di depan semua bawahan sehingga konflik meluas.",
      },
    ],
    strategyLadder: {
      basicLabel: "Basic (Hormati Tanpa Pasrah)",
      basic: "Tolak dua ekstrem sekaligus: memaksa gusur adat dengan surat izin atau membatalkan pelayanan dasar warga sama sekali.",
      standardLabel: "Standard (Musyawarah + Adaptasi Media)",
      standard: "Satukan dialog setara tetua adat dengan solusi rute/media komunikasi yang sesuai konteks lokal warga.",
      shortcutLabel: "Shortcut (< 25 Detik)",
      shortcut: "Cari kata kunci pemenang: `musyawarah setara + batas sakral + rute alternatif / bahasa lokal + peraga visual`.",
      analysis: "Poin 4 kerap menggali info budaya tetapi takut merancang rute kesepakatan konkret atau masih memakai slide istilah birokrasi.",
    },
    decisionTree: [
      {
        step: "Tahap 1 · Audit Benturan Adat vs Program Negara",
        question: "Jenis tantangan sosial budaya apa yang terjadi?",
        branches: [
          {
            condition: "Proyek publik menyentuh tanah/batas sakral adat (`#80`)",
            outcome: "Musyawarah Setara + Peta Batas Sakral + Rute Alternatif",
            rule: "Hukum adat dan kebutuhan dasar air/jalan warga dijembatani lewat desain partisipatif, bukan paksaan aparat.",
          },
          {
            condition: "Warga lokal tak paham slide penyuluhan atau ASN pendatang di daerah 3T (`#85`, `#87`)",
            outcome: "Adaptasi Bahasa Harian + Peraga Nyata + Pelajari Tata Krama",
            rule: "Pendekatan membumi menumbuhkan kepercayaan sambil menjaga batas kode etik dinas.",
          },
        ],
      },
      {
        step: "Tahap 2 · Harmonisasi Internal Tim Multikultural",
        question: "Jika ada candaan stereotip suku/logat dalam rapat?",
        branches: [
          {
            condition: "Senior melontarkan lelucon logat daerah rekan baru",
            outcome: "Alihkan Elegan di Forum + Pembinaan Empat Mata",
            rule: "Lindungi rasa aman anggota baru sekaligus jaga kehormatan relasi dengan senior lewat pembinaan pribadi.",
          },
          {
            condition: "Tergoda tertawa agar cair atau menegur membentak di rapat besar",
            outcome: "Jebakan Skor 1 (Normalisasi) atau Skor 4 (Tegangan Publik)",
            rule: "Pimpinan sejati menenangkan dinamika terbuka lalu menyelesaikan koreksi sikap di ruang pribadi.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Sosial Budaya mengukur kesiapan penempatan ASN di seluruh NKRI dari Sabang sampai Merauke tanpa sikap etnosentris.",
      bumnApplication:
        "Menjadi bekal vital proyek infrastruktur & CSR BUMN saat berinteraksi dengan komunitas hukum adat di daerah operasi.",
      lpdpScoringImpact:
        "Keterampilan lintas budaya dan komunikasi partisipatif menjadi nilai plus untuk kontribusi daerah 3T.",
    },
    questions: [
      {
        id: "m39-q1",
        difficulty: "Dasar",
        question:
          "Saat jalur pipa air bersih mendesak melintasi wilayah berbatas zona sakral masyarakat adat (`#80`), keputusan bernilai **Skor 5** adalah ...",
        options: [
          "Menghadirkan musyawarah setara dengan tetua adat untuk memetakan batas sakral & menyepakati rute alternatif",
          "Mengirim tim penggali beserta surat izin resmi dinas dan meminta aparat menertibkan warga penghalang",
          "Membatalkan total proyek air bersih selamanya sehingga desa hilir ikut kekurangan air minum",
          "Mengerjakan penggalian pada malam hari secara diam-diam di tepi hutan sebelum tetua mengetahui",
        ],
        correctAnswer:
          "Menghadirkan musyawarah setara dengan tetua adat untuk memetakan batas sakral & menyepakati rute alternatif",
        ruleReference: "Mediasi Sosial Budaya Lahan Adat (#80)",
        explanation:
          "Skor 5 memadukan penghormatan tulus terhadap hukum adat dengan terobosan rute alternatif agar kebutuhan air warga tetap terpenuhi.",
      },
      {
        id: "m39-q2",
        difficulty: "Menengah",
        question:
          "Sebagai ASN baru yang ditempatkan di pulau terluar bercorak adat kuat (`#85`), sikap adaptif bernilai **Skor 5** ialah ...",
        options: [
          "Aktif belajar bahasa lokal dan tata krama adat warga sambil menjaga netralitas serta standar kode etik layanan",
          "Hanya berinteraksi dengan sesama ASN perantau di asrama dinas sesudah jam kerja berakhir",
          "Meminta pindah tugas sebelum masa penempatan selesai karena kuliner dan adat setempat berbeda jauh",
          "Menerima segala bentuk pungutan atau bingkisan khusus di luar aturan atas nama menghormati tamu lokal",
        ],
        correctAnswer:
          "Aktif belajar bahasa lokal dan tata krama adat warga sambil menjaga netralitas serta standar kode etik layanan",
        ruleReference: "Adaptasi Lintas Budaya & Integritas ASN 3T (#85)",
        explanation:
          "Menyatu hangat bersama masyarakat lokal memperluas efektivitas layanan tanpa boleh menggadaikan integritas aturan negara.",
      },
      {
        id: "m39-q3",
        difficulty: "Menengah",
        question:
          "Warga pesisir kebingungan mengikuti paparan regulasi kelautan berisi puluhan istilah teknis birokrasi (`#87`). Solusi **Skor 5** ialah ...",
        options: [
          "Menyederhanakan materi memakai peraga visual, contoh keseharian melaut, dan jadwal diskusi sesuai ritme warga",
          "Mengulangi pembacaan slide yang sama lebih keras dengan menyorot nomor pasal undang-undang resmi",
          "Mewajibkan seluruh nelayan membeli buku pedoman teknis kementerian sebelum pertemuan berikutnya",
          "Mengganti acara penyuluhan dialog warga dengan menempel brosur teks panjang di kantor kecamatan",
        ],
        correctAnswer:
          "Menyederhanakan materi memakai peraga visual, contoh keseharian melaut, dan jadwal diskusi sesuai ritme warga",
        ruleReference: "Komunikasi Publik Adaptif Lintas Latar (#87)",
        explanation:
          "Keahlian Sosial Budaya tampak dari kemampuan menyesuaikan bahasa, media peraga, dan waktu tanpa merendahkan masyarakat.",
      },
      {
        id: "m39-q4",
        difficulty: "Lanjutan",
        question:
          "Dalam rapat kerja, senior bercanda meniru logat daerah staf baru hingga staf baru diam tersinggung. Respons pemimpin **Skor 5** ialah ...",
        options: [
          "Mengalihkan suasana hangat demi menghargai kontribusi semua daerah, lalu berbicara empat mata seusai rapat agar tak berulang",
          "Berteriak menegur senior di tengah ruangan rapat di hadapan puluhan staf yunior",
          "Membiarkan lelucon terus berjalan agar rapat tetap terasa santai sampai akhir jam",
          "Menasehati staf baru bahwa meniru logat daerah memang budaya bercanda biasa di kantor tersebut",
        ],
        correctAnswer:
          "Mengalihkan suasana hangat demi menghargai kontribusi semua daerah, lalu berbicara empat mata seusai rapat agar tak berulang",
        ruleReference: "Psikologi Keselamatan Forum Multikultural",
        explanation:
          "Membela korban di forum tanpa memicu pertengkaran publik sekaligus membina senior empat mata memberi hasil terbaik secara sosial budaya.",
      },
      {
        id: "m39-q5",
        difficulty: "Dasar",
        question:
          "Apa kelemahan utama opsi **Skor 4** pada kasus mediasi budaya (`#80`) bila dibandingkan dengan opsi **Skor 5**?",
        options: [
          "Skor 4 sudah sopan mendengarkan cerita tokoh adat, tetapi belum menginisiasi pemetaan batas & kesepakatan solusi bersama",
          "Skor 4 selalu menandatangani surat izin penggusuran memakai pasukan pengamanan",
          "Skor 5 tidak pernah mendengarkan masukan tetua adat dan langsung menentukan jalur pipa dari kota",
          "Skor 4 selalu membatalkan program pemerintah pusat setiap kali ada pertanyaan dari warga",
        ],
        correctAnswer:
          "Skor 4 sudah sopan mendengarkan cerita tokoh adat, tetapi belum menginisiasi pemetaan batas & kesepakatan solusi bersama",
        ruleReference: "Audit Skor 5 vs Skor 4 Sosial Budaya",
        explanation:
          "Menggali info adat tanpa menyusun solusi konkret (rute alternatif / media adaptif) menempatkan pilihan di level empat.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m39-err1",
        flawLocation: "Memilih 'Mendengar Tanpa Solusi Konkret' pada Sengketa Adat (#80)",
        flawedWork:
          "Menganggap mendengar keluhan tetua lalu meneruskan laporan tanpa forum rute alternatif sudah berpoin maksimal.",
        correctedWork:
          "Dorong musyawarah setara menyusun peta batas zona sakral sekaligus menyepakati rute pipa alternatif agar air warga tetap mengalir.",
        reason: "Mediasi Sosial Budaya menuntut titik temu win-win antara kesakralan adat dan hak layanan warga.",
      },
      {
        id: "m39-err2",
        flawLocation: "Mengikuti Candaan Stereotip Logat Daerah Demi Keakraban",
        flawedWork:
          "Ikut menertawakan candaan logat suku rekan kerja agar suasana rapat tidak kaku.",
        correctedWork:
          "Jaga kesetaraan martabat tim dengan mengalihkan fokus forum pada gagasan substantif dan membina etika komunikasi secara personal.",
        reason: "Normalisasi lelucon identitas suku merusak inklusivitas budaya organisasi ASN.",
      },
    ],
  },
  {
    id: "mod-40-skd-tkp-profesionalisme",
    moduleNumber: 40,
    phaseNumber: 9,
    phaseName: "Fase 9: Bedah Tryout SKD TKP 6 Aspek (Paket 1 · 45 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 11 Soal TKP",
    tone: "c-rose",
    title: "TKP · Profesionalisme, Integritas Kerja & Fokus Target",
    subtitle:
      "Bedah 11 soal Profesionalisme Paket 1: Menolak intervensi senior secara objektif, manajemen tenggat krisis, dokumentasi resmi, dan tanggung jawab mutu kerja ASN.",
    levelBadge: "Fase 9 · Bedah TKP Profesionalisme",
    estimatedMinutes: 25,
    linkedExerciseType: "Work Personality",
    tags: [
      "skd",
      "bedah paket 1",
      "tkp",
      "profesionalisme",
      "objektivitas",
      "target kerja",
    ],
    mentalModelIntro:
      "Dengan porsi **11 soal di Paket 1** (`#66, #67, #70, #71, #74, #77, #78, #79, #82, #84, #92`), **Profesionalisme** merupakan klaster terbesar dalam TKP 2026! Tema sentralnya membedah keberanian ASN menjaga standar mutu & kerahasiaan di tengah godaan efisiensi semu maupun tekanan relasi: menolak lobi senior disertai dokumentasi resmi (`#66`), menguji ulang modul rilis di batas akhir (`#67`), mempertahankan objektivitas izin tata ruang (`#70`), memperbaiki temuan audit (`#71`), mandiri di pos terpencil (`#74`), tak mengorbankan ketelitian menjelang libur panjang (`#77`), jujur kredit kontribusi (`#78`), menjaga rahasia perkiraan harga pengadaan (`#79`), mengembalikan sisa anggaran perjalanan (`#82`), tahan banting audit mepet (`#84`), serta jujur mengaku batas kompetensi teknis sebelum membahayakan proyek (`#92`).\n\nPembeda **Skor 5 vs Skor 4** pada Profesionalisme terletak pada **kombinasi teguh pada standar objektif + jejak akuntabilitas tertulis (dokumentasi/perbaikan proses)**, bukan sekadar menuruti atau membangkang tanpa bukti formal.",
    goldenRules: [
      "Menghadapi lobi senior/atasan menyimpang (`#66`, `#70`): Skor 5 tidak cukup menolak secara lisan santun (`Skor 4`), tetapi **menegakkan rubrik objektif DAN mendokumentasikan upaya lobi lewat mekanisme resmi**.",
      "Pada **pengujian kualitas & tenggat mepet (`#67`, `#77`, `#84`)**, Skor 5 menolak jalan pintas melewati verifikasi menjelang libur atau peluncuran: kualitas tuntas hari ini melindungi risiko hukum hari esok.",
      "Informasi rahasia pengadaan (`HPS #79`), sisa dana dinas (`#82`), maupun batas keahlian teknis (`#92`) wajib dijunjung jujur dan transparan melalui kanal berwenang tanpa manipulasi.",
      "Saat menerima kritik atau temuan audit (`#71`), sikap profesional sejati menghentikan pencarian pembelaan diri dan langsung menelusuri akar penyebab + mengeksekusi rencana perbaikan.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Kemandirian Objektivitas, Uji Mutu Rilis & Integritas Ruang (#66, #67, #70)",
        explanation:
          "Ketiga kasus awal Profesionalisme (`#66, #67, #70`) menguji tulang punggung etos kerja aparatur: tidak tunduk pada intervensi lobi senior (`#66`) atau tekanan pelolos izin tata ruang (`#70`), sekaligus menolak merilis modul aplikasi layanan yang belum lolos uji tuntas (`#67`). Opsi Skor 5 selalu melampaui sekadar sopan menjaga rubrik (Skor 4) dengan menghadirkan **perlindungan kelembagaan / pengujian ulang sistematis sebelum tanda tangan**.",
        diagram: {
          kind: "tkp-dilemma-matrix",
          title: "Matriks Dilema Profesionalisme: Kecepatan/Relasi vs Mutu & Akuntabilitas",
          caption:
            "Audit posisi ideal pada kuadran atas-kanan: mempertahankan standar objektif sekaligus mendokumentasikan prosedur perbaikan resmi.",
        },
        formula:
          "Intervensi Senior (`#66`, `#70`): `Tegak pada Rubrik Objektif + Catat/Dokumentasi Resmi` | Pra-Rilis (`#67`): `Tunda Singkat Untuk Uji Tuntas Mutu`",
        contrastive: {
          incorrectApproach:
            "Menolak permintaan lobi secara pribadi saja tanpa mencatat di mekanisme resmi (#66) atau langsung meluncurkan modul setengah teruji demi mengejar tanggal seremonial (#67).",
          correctApproach:
            "Pertahankan kriteria penilaian terukur, amankan dokumentasi kelembagaan agar tidak ada lobi susulan, dan selesaikan uji ulang penuh pra-rilis.",
          reason:
            "Profesionalisme modern menempatkan **jejak dokumentasi objektif** dan **zero-defect layanan publik** di atas kompromi seremonial.",
        },
        examples: PRO.slice(0, 3),
        commonPitfall:
          "Memilih Skor 4 yang berkata 'santun menolak lewat pesan pribadi' alih-alih mencatat upaya lobi pada saluran resmi kepatuhan/dokumentasi.",
      },
      {
        stepNumber: "02",
        title: "Respons Temuan Audit, Kerja Mandiri 3T & Disiplin Pra-Libur (#71, #74, #77)",
        explanation:
          "Klaster `#71, #74, #77` memotret ketangguhan eksekusi di situasi sulit: merespons temuan auditor dengan perbaikan akar masalah alih-alih defensive (`#71`), bekerja produktif tanpa diawasi atasan langsung di wilayah terpencil (`#74`), serta menolak mengendurkan verifikasi berkas pemohon pada hari-hari terakhir sebelum cuti bersama libur panjang (`#77`).",
        diagram: {
          kind: "tkp-score-ladder",
          title: "Kalibrasi Tangga Skor 5 → 1 Ketahanan Mutu Kerja ASN",
          caption:
            "Lihat loncatan kualitas dari sekadar taat jam hadir menjadi penjaga kendali mutu sampai titik akhir periode kerja.",
        },
        formula:
          "Temuan Audit (`#71`): `Terima Objektif + Koreksi Sistemik` | Pos 3T & Pra-Libur (`#74`, `#77`): `Standar Mutu Sama Tinggi Tanpa Pengawasan Ketat`",
        contrastive: {
          incorrectApproach:
            "Menghabiskan energi menyalahkan aturan audit sebelumnya (#71) atau menumpuk berkas jelang libur tanpa memeriksa kecocokan data.",
          correctApproach:
            "Jadikan temuan audit cermin pembenahan SOP, susun jadwal prioritas mandiri terukur saat tanpa pengawas di daerah, dan tuntas memeriksa setiap berkas sebelum cuti.",
          reason:
            "Integritas profesional diuji justru pada saat pengawas tak hadir atau saat rekan lain mulai bersiap libur.",
        },
        examples: PRO.slice(3, 6),
        commonPitfall:
          "Mengira menunda berkas jelang libur panjang hingga pekan masuk kembali agar 'tenang memeriksanya nanti' lebih baik, padahal menyia-nyiakan hak jadwal selesai pemohon.",
      },
      {
        stepNumber: "03",
        title: "Kejujuran Kontribusi, Kerahasiaan HPS & Sisa Dana Dinas (#78, #79, #82)",
        explanation:
          "Tiga soal ini menguji batas etis di balik layar kantor: mengakui kontribusi nyata anggota tim dalam laporan riset/kajian bersama (`#78`), menolak keras permintaan rekan/vendor membocorkan **Harga Perkiraan Sendiri (HPS) atau dokumen rahasia pengadaan (`#79`)**, serta mengembalikan tepat rupiah sisa panjar/dana dinas tanpa mencari pembenaran pembulatan kuitansi (`#82`).",
        formula:
          "Tim Kajian (`#78`): `Kredit Data Jujur` | Pengadaan (`#79`): `Kerahasiaan Mutlak + Lapor Kepatuhan` | Keuangan (`#82`): `At-Cost + Setor Sisa Negara`",
        contrastive: {
          incorrectApproach:
            "Diam membiarkan nama kontributor aktif dicoret atasan (#78) atau membelanjakan sisa uang saku dinas untuk suvenir bidang daripada mengembalikannya ke bendahara (#82).",
          correctApproach:
            "Sampaikan fakta kontribusi secara objektif bermartabat, lindungi kerahasiaan HPS mutlak (`#79`), serta kembalikan selisih dana dinas lengkap beserta bukti sah.",
          reason:
            "Akuntabilitas keuangan, kredit kekayaan intelektual, dan kerahasiaan lelang merupakan fondasi tata kelola bersih pengadaan & riset pemerintahan.",
        },
        examples: PRO.slice(6, 9),
        commonPitfall:
          "Mencampur antara kewajiban rahasia lelang (#79: dokumen pengadaan tidak pernah boleh dikongkalikongkan) dengan kolaborasi antartim.",
      },
      {
        stepNumber: "04",
        title: "Ketelitian di Bawah Tenggat & Kejujuran Batas Kompetensi (#84, #92)",
        explanation:
          "Dua penutup Profesionalisme (`#84` audit kilat tenggat ketat & `#92` jujur batas kompetensi teknis proyek berisiko) mengajarkan batas sehat kapabilitas individu. Saat tenggat mepet, Skor 5 **memprioritaskan titik risiko tinggi & verifikasi silang** tanpa mengorbankan akurasi inti. Dan ketika diminta menangani modul teknis spesialis di luar keahlian yang berpotensi memicu kesalahan sistem, Skor 5 **jujur mengakui batas kemampuan seraya mengusulkan pendampingan ahli atau pembagian peran** alih-alih nekat coba-coba.",
        formula:
          "Tenggat Krisis (`#84`): `Prioritas Titik Kritis + Check-List Verifikasi` | Batas Keahlian (`#92`): `Jujur Batas + Pendampingan Ahli`",
        contrastive: {
          incorrectApproach:
            "Nekat mengerjakan sendiri tugas teknis kritis di luar kompetensi demi gengsi atau menolak total tugas tanpa mengusulkan solusi pendamping.",
          correctApproach:
            "Transparan menyatakan batas keahlian teknis sejak dini, tetap berkontribusi di porsi yang dikuasai, dan mengundang pakar terverifikasi mengaudit bagian berisiko.",
          reason:
            "Mengakui batas kompetensi bukan kelemahan, melainkan tanggung jawab profesional melindungi instansi dari kegagalan fatal.",
        },
        examples: PRO.slice(9, 11),
        commonPitfall:
          "Tertipu semangat semu 'pantang menolak tugas apa pun secara buta' sehingga memilih nekat mengeksekusi proyek kritis yang tidak dikuasai (Skor 1-2).",
      },
    ],
    strategyLadder: {
      basicLabel: "Basic (Pilih Standar Mutu)",
      basic: "Gugurkan segera jalan pintas: meloloskan tekanan senior, rilis belum teruji, membocorkan HPS, atau menghabiskan sisa kas dinas.",
      standardLabel: "Standard (Tegak + Dokumentasi)",
      standard: "Padankan sikap teguh pada standar teknis/etika dengan pencatatan resmi atau perbaikan proses berjenjang.",
      shortcutLabel: "Shortcut (< 25 Detik)",
      shortcut: "Cek opsi yang mengandung kombinasi `objektif sesuai rubrik + mekanisme resmi tertulis + koreksi akar`!",
      analysis: "Skor 4 berhenti pada kesantunan pribadi; Skor 5 membentengi sistem lewat pencatatan formal dan verifikasi ulang.",
    },
    decisionTree: [
      {
        step: "Tahap 1 · Audit Tekanan & Godaan Kerja",
        question: "Jenis tantangan profesional apa yang muncul di narasi?",
        branches: [
          {
            condition: "Lobi senior/vendor, kebocoran HPS, atau sisa uang dinas (`#66`, `#70`, `#79`, `#82`)",
            outcome: "Tolak Tegas Berbasis Rubrik + Catat Resmi + Kembalikan Kas",
            rule: "Standar teknis & keuangan negara tidak tunduk pada senioritas atau hubungan pertemanan.",
          },
          {
            condition: "Tenggat mepet, rilis pra-cuti, atau tugas di luar kompetensi (`#67`, `#77`, `#84`, `#92`)",
            outcome: "Prioritas Titik Kritis + Jujur Batas + Uji Tuntas",
            rule: "Jangan memaksakan eksekusi gegabah; utamakan keandalan hasil melalui checklist kritis & dukungan ahli.",
          },
        ],
      },
      {
        step: "Tahap 2 · Respon Kesalahan & Kontribusi Tim",
        question: "Bagaimana sikap ideal saat menerima temuan audit atau pembagian kredit tim (`#71`, `#78`)?",
        branches: [
          {
            condition: "Menerima catatan audit objektif & membenahi akar SOP (`#71`)",
            outcome: "Kunci Skor 5 Profesional",
            rule: "Jadikan kritik auditor sebagai titik awal perbaikan berkesinambungan, bukan ajang bela diri.",
          },
          {
            condition: "Nama kontributor kajian berupaya dihilangkan secara sepihak (`#78`)",
            outcome: "Sampaikan Bukti Kontribusi Jujur & Bermartabat",
            rule: "Kredit kerja kolektif menjaga keadilan dan kepercayaan ilmiah maupun birokrasi.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Profesionalisme (11 dari 45 soal Paket 1) menyumbang hampir seperempat total bobot TKP SKD CPNS 2026.",
      bumnApplication:
        "Sangat selaras dengan kompetensi **Amanah** (integritas rahasia & dana) dan **Kompeten** (kualitas hasil & belajar) BUMN.",
      lpdpScoringImpact:
        "Kejujuran akademik, anti-plagiarisme kontribusi, dan objektivitas tata kelola langsung diuji pada asesmen seleksi beasiswa.",
    },
    questions: [
      {
        id: "m40-q1",
        difficulty: "Dasar",
        question:
          "Saat senior melobi Anda meluluskan dokumen mitra kerabat yang tak memenuhi ambang rubrik teknis (`#66`), tindakan bernilai **Skor 5** adalah ...",
        options: [
          "Menegakkan hasil penilaian objektif sesuai rubrik tanpa kompromi sekaligus mendokumentasikan upaya lobi melalui saluran resmi",
          "Menolak secara santun melalui pesan pribadi agar relasi terjaga lalu menyimpannya sendiri tanpa pencatatan unit",
          "Meluluskan bersyarat berkas kerabat senior asalkan berkas perbaikannya dikirim susulan bulan depan",
          "Meminta rekan lain menandatangani berita acara kelulusan agar tanggung jawab tidak berada di Anda",
        ],
        correctAnswer:
          "Menegakkan hasil penilaian objektif sesuai rubrik tanpa kompromi sekaligus mendokumentasikan upaya lobi melalui saluran resmi",
        ruleReference: "Kemandirian Keputusan Teknis & Jejak Kepatuhan (#66)",
        explanation:
          "Menolak lisan saja (Skor 4) belum melindungi kelembagaan dari pengulangan intervensi; pencatatan resmi membentengi objektivitas unit.",
      },
      {
        id: "m40-q2",
        difficulty: "Menengah",
        question:
          "Dua hari menjelang peluncuran seremonial aplikasi layanan baru, uji akhir menemukan bug gagal simpan berisiko tinggi (`#67`). Sikap **Skor 5** adalah ...",
        options: [
          "Melaporkan fakta pengujian objektif guna menunda peluncuran sementara sampai perbaikan lulus uji ulang penuh",
          "Membiarkan peluncuran seremonial berlangsung tepat jadwal baru menambal bug diam-diam setelahnya",
          "Menghilangkan skenario kasus gagal dari laporan tes supaya grafik kelulusan terlihat hijau",
          "Menyalahkan vendor terdahulu lalu menyerahkan keputusan tanpa memberi alternatif perbaikan target",
        ],
        correctAnswer:
          "Melaporkan fakta pengujian objektif guna menunda peluncuran sementara sampai perbaikan lulus uji ulang penuh",
        ruleReference: "Zero-Defect & Integritas Kualitas Rilis (#67)",
        explanation:
          "Profesionalisme mengutamakan keselamatan data & kesiapan sistem riil bagi warga di atas kesuksesan panggung seremonial.",
      },
      {
        id: "m40-q3",
        difficulty: "Menengah",
        question:
          "Sesudah penugasan dinas rampung, biaya hotel riil ternyata Rp900.000 lebih hemat dari plafon panjar awal (`#82`). Tindakan bernilai **Skor 5** ialah ...",
        options: [
          "Mengembalikan penuh sisa Rp900.000 ke bendahara instansi disertai seluruh bukti pertanggungjawaban riil (`at cost`)",
          "Menggunakan sisa panjar untuk membelikan camilan tim kantor sebagai ucapan terima kasih",
          "Menyimpan selisih dana ke kas kecil tidak resmi bidang demi keperluan mendadak staf",
          "Meminta hotel mencetak nota nominal plafon maksimal selama tarifnya masih di bawah batas atas",
        ],
        correctAnswer:
          "Mengembalikan penuh sisa Rp900.000 ke bendahara instansi disertai seluruh bukti pertanggungjawaban riil (`at cost`)",
        ruleReference: "Akuntabilitas Keuangan Dinas At-Cost (#82)",
        explanation:
          "Seluruh selisih belanja perjalanan dinas adalah hak keuangan negara yang wajib disetor kembali secara jujur.",
      },
      {
        id: "m40-q4",
        difficulty: "Lanjutan",
        question:
          "Seorang pimpinan meminta Anda seorang diri meneken rancangan arsitektur keamanan sistem berisiko tinggi yang sama sekali di luar keahlian teknis Anda (`#92`). Sikap **Skor 5** ialah ...",
        options: [
          "Jujur menyampaikan batas kompetensi teknis sambil mengusulkan keterlibatan pakar bersertifikat untuk menelaah bersama",
          "Meneken langsung berkas tersebut setelah membaca ringkasan manual internet semalaman demi menjaga nama baik",
          "Menolak seluruh keterlibatan dalam tim proyek dan mengembalikan surat tugas tanpa solusi alternatif",
          "Meminta staf magang meninjau keamanan sistem lalu meneken persetujuan mengatasnamakan bidang Anda",
        ],
        correctAnswer:
          "Jujur menyampaikan batas kompetensi teknis sambil mengusulkan keterlibatan pakar bersertifikat untuk menelaah bersama",
        ruleReference: "Keterbukaan Batas Kompetensi Teknis (#92)",
        explanation:
          "Integritas profesional mencegah kegagalan sistem kritis dengan mengakui batas keahlian sejak awal dan menghadirkan ahli tepat.",
      },
      {
        id: "m40-q5",
        difficulty: "Dasar",
        question:
          "Ketika auditor eksternal menemukan ketidaksesuaian prosedur arsip pada unit kerja Anda (`#71`), langkah profesional bernilai **Skor 5** ialah ...",
        options: [
          "Menerima catatan audit secara terbuka, memetakan akar masalah, lalu mengeksekusi rencana perbaikan SOP terukur",
          "Menyerahkan tumpukan dokumen mentah sambil berdebat membuktikan auditor salah membaca aturan",
          "Menimpakan tanggung jawab penuh ke staf lama yang sudah pensiun tahun lalu",
          "Menyetujui temuan hanya di atas kertas tanpa mengubah kebiasaan kerja harian tim sesudahnya",
        ],
        correctAnswer:
          "Menerima catatan audit secara terbuka, memetakan akar masalah, lalu mengeksekusi rencana perbaikan SOP terukur",
        ruleReference: "Respons Konstruktif atas Audit (#71)",
        explanation:
          "Audit adalah instrumen kendali mutu; respons Skor 5 berorientasi pada perbaikan proses jangka panjang.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m40-err1",
        flawLocation: "Hanya Menolak Lobi Senior Tanpa Dokumentasi Resmi (#66)",
        flawedWork:
          "Memilih jawaban santun menjaga jarak lewat percakapan pribadi tanpa mencatat upaya intervensi lobi di catatan resmi unit.",
        correctedWork:
          "Tegakkan rubrik objektif sekaligus dokumentasikan intervensi melalui mekanisme pencatatan resmi guna membentengi unit kerja (`Skor 5`).",
        reason: "Tanpa dokumentasi resmi, integritas individu mudah dipatahkan tekanan berulang di masa depan.",
      },
      {
        id: "m40-err2",
        flawLocation: "Mengambil Risiko Menangani Bidang Teknis Kritis Tanpa Ahli (#92)",
        flawedWork:
          "Mengira 'pantang menolak tugas apa pun' berarti wajib nekat memvalidasi desain keamanan sistem berisiko tinggi walau di luar keahlian.",
        correctedWork:
          "Sampaikan batas kompetensi secara terbuka seraya menggandeng pakar terverifikasi dan tetap bertanggung jawab pada porsi kerja yang dikuasai.",
        reason: "Keberanian profesional berarti melindungi keselamatan layanan negara dari kesalahan teknis akibat kurangnya kompetensi spesifik.",
      },
    ],
  },
  {
    id: "mod-41-skd-tkp-tik",
    moduleNumber: 41,
    phaseNumber: 9,
    phaseName: "Fase 9: Bedah Tryout SKD TKP 6 Aspek (Paket 1 · 45 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 8 Soal TKP",
    tone: "c-rose",
    title: "TKP · Teknologi Informasi, SPBE & Keamanan Data",
    subtitle:
      "Bedah 8 soal TIK Paket 1: Jejak audit akun loket, keamanan data pribadi UU PDP, literasi aplikasi baru tim lintas generasi, verifikasi TTE, dan mitigasi gangguan sistem.",
    levelBadge: "Fase 9 · Bedah TKP TIK",
    estimatedMinutes: 22,
    linkedExerciseType: "TKP TIK & Layanan Digital",
    tags: [
      "skd",
      "bedah paket 1",
      "tkp",
      "tik",
      "spbe",
      "uu pdp",
      "keamanan siber",
      "jejak audit",
    ],
    mentalModelIntro:
      "Delapan soal penutup Paket 1 (`#103` hingga `#110`) memotret kesiapan **ASN Era Digital (Adaptasi TIK)** melampaui sekadar bisa memakai komputer! Soal TIK 2026 menguji delapan risiko nyata tata kelola sistem pemerintahan modern: larangan meminjamkan akun loket agar **jejak audit** bersih (`#103`), menjaga **inklusi digital warga disabilitas/non-gawai** (`#104`), mitigasi gangguan aplikasi + perbaikan sistemik (`#105`), mendampingi rekan senior gagap aplikasi (`#106`), **etika AI generatif tanpa mengunggah data rahasia atau menyerahkan keputusan akhir ke mesin (`#107`)**, kepatuhan **`UU No. 27/2022` tentang Pelindungan Data Pribadi (`#108`)**, deteksi tautan phishing & proteksi akses (`#109`), serta interoperabilitas portal dalam arsitektur **SPBE & Satu Data Indonesia (`#110`)**.\n\nRumus **Skor 5 TIK** berdiri pada tiga kaki: **(1) Keamanan & Jejak Audit Mutlak (tak pernah pinjam akun / sebar OTP / unggah rahasia ke AI publik)**, **(2) Pendampingan Inklusif Tim & Warga**, dan **(3) Integrasi Sistem Berstandar Terbuka (`SPBE`)**.",
    goldenRules: [
      "**Prinsip Jejak Audit Tunggal (`#103`)**: satu petugas satu akun + wajib `logout/lock`; meminjamkan akun aktif kepada rekan meskipun sedang buru-buru merusak integritas audit sistem!",
      "**Etika AI Generatif di Pemerintahan (`#107`)**: AI boleh membantu perapian struktur atau draf umum, tetapi dilarang mengunggah data rahasia/pribadi warga dan keputusan akhir wajib diverifikasi manusia (`human-in-the-loop`).",
      "**Kepatuhan `UU No. 27/2022 (UU PDP)` (`#108`, `#109`)**: lindungi NIK, alamat, dan riwayat layanan di aplikasi maupun grup pesan; cegah phishing, pakai MFA/TTE sah, dan tutup kebocoran segera lewat tim CSIRT/TI.",
      "**Pendampingan Tim & Inklusi Warga (`#104`, `#106`)**: saat meluncurkan sistem baru, bantu rekan senior lewat panduan bergambar/pendampingan sabar, serta sediakan akses bantuan bagi warga non-digital.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Jejak Audit Akun Tunggal & Inklusi Digital Warga (#103, #104)",
        explanation:
          "Dua kasus pembuka (`#103` berbagi akun operator loket yang sibuk & `#104` warga lansia/difabel kesulitan mendaftar portal baru) membenturkan kecepatan instan dengan akuntabilitas sistemik. Pada `#103`, Skor 5 menolak keras berbagi sesi akun aktif (`menjaga keutuhan log setiap transaksi atas nama operator asli`), lalu mendorong penyediaan akun resmi atau mekanisme *role* terpisah. Pada `#104`, digitalisasi tidak boleh menyingkirkan kelompok rentan: sediakan antarmuka ramah aksesibilitas serta meja pendampingan terbantu.",
        diagram: {
          kind: "tkp-digital-shield",
          title: "Perisai Digital ASN: Jejak Audit Akun, UU PDP, TTE & Etika AI",
          caption:
            "Aktifkan modul pengaman untuk mengaudit langkah Skor 5 saat menghadapi ajakan berbagi password, data sensitif UU PDP, dan draf AI.",
        },
        formula:
          "Akun Loket (`#103`): `1 Operator = 1 Akun + Log Bersih + Ajukan Akun Resmi` | Inklusi (`#104`): `Portal Aksesibel + Pos Pendampingan`",
        contrastive: {
          incorrectApproach:
            "Membiarkan rekan memakai sesi login Anda sementara 'asal nanti dilaporkan ke atasan' demi memangkas antrean (#103), atau memaksa lansia menyuruh anaknya mengurus dari rumah (#104).",
          correctApproach:
            "Jaga batas akun pribadi mutlak (`lock screen / logout`) dan dorong pemisahan kredensial per staf, sekaligus hadirkan layanan digital berbantuan bagi pemohon rentan di loket.",
          reason:
            "Kebocoran akuntabilitas log operator dapat mengaburkan pelaku apabila muncul sengketa perubahan data kependudukan atau keuangan di kemudian hari.",
        },
        examples: TIK.slice(0, 2),
        commonPitfall:
          "Memilih Skor 4 pada `#103` yang disiplin mengunci akun sendiri saja tetapi membiarkan staf baru kebingungan tanpa mendorong perbaikan alokasi akun oleh admin TI.",
      },
      {
        stepNumber: "02",
        title: "Mitigasi Gangguan Aplikasi & Pendampingan Tim Lintas Generasi (#105, #106)",
        explanation:
          "Soal `#105` (aplikasi layanan mendadak macet di jam sibuk) dan `#106` (rekan kerja senior cemas menghadapi migrasi aplikasi pelaporan baru) mengukur kepemimpinan teknologi yang membumi. Di `#105`, Skor 5 mengamankan **kontinuitas pencatatan sementara/cadangan sah** sembari melaporkan log kendala rinci ke tim teknis agar bug diperbaiki permanen. Di `#106`, Skor 5 mendampingi secara konkret melalui **panduan ringkas langkah demi langkah dan latihan bersama** tanpa mengambil alih permanen pekerjaan senior tersebut.",
        diagram: {
          kind: "tkp-dilemma-matrix",
          title: "Matriks Dilema TIK: Kecepatan Darurat vs Ketertiban Proses & Literasi Tim",
          caption:
            "Posisikan strategi pendampingan yang memberdayakan rekan kerja dan mengamankan bukti pencatatan saat gangguan sistem.",
        },
        formula:
          "Aplikasi Gangguan (`#105`): `Protokol Darurat Resmi + Tiket Bug Terinci` | Rekan Senior (`#106`): `Panduan Praktis + Latih Mandiri`",
        contrastive: {
          incorrectApproach:
            "Meminta izin mengambil alih selamanya pekerjaan rekan senior (#106) sehingga rekan senior tetap tidak paham cara mengoperasikan sistem.",
          correctApproach:
            "Berikan pendampingan praktis sekali dua kali disertai catatan ringkas yang mudah dibaca agar rekan senior menjadi mandiri.",
          reason:
            "Transformasi digital gagal jika ketergantungan hanya berpindah kepada satu pegawai muda yang mengerjakan tugas semua orang.",
        },
        examples: TIK.slice(2, 4),
        commonPitfall:
          "Menyuruh warga pulang saat aplikasi error alih-alih mencatat pelaporan di jalur darurat sah untuk disinkronkan setelah server pulih.",
      },
      {
        stepNumber: "03",
        title: "Etika AI Generatif Pemerintahan & Kepatuhan UU PDP (#107, #108)",
        explanation:
          "Soal `#107` dan `#108` merupakan soal modern SKD CPNS 2026 paling krusial! Di `#107`, penggunaan AI generatif publik (LLM) dilarang keras menerima **dokumen rahasia negara, NIK, atau data pribadi**; draf keluaran AI wajib melalui **audit faktual dan tanggung jawab penuh manusia (`human-in-the-loop`)**. Di `#108`, penyebaran tangkapan layar data pribadi pemohon (`UU PDP No. 27/2022`) ke grup chat tak terotorisasi atau spreadsheet publik harus segera dihentikan dan ditata lewat akses berbasis izin (*need-to-know*).",
        formula:
          "AI Pemerintahan (`#107`): `Nol Rahasia Negara di Prompt + Verifikasi Fakta Manusia` | UU PDP (`#108`): `Minimalisasi Data + Izin Terbatas`",
        contrastive: {
          incorrectApproach:
            "Mengunggah laporan pemeriksaan lengkap berisi identitas warga ke alat AI gratisan di web untuk meringkas naskah dinas dalam 1 menit.",
          correctApproach:
            "Gunakan AI hanya dengan kerangka/data teranonimkan sesuai kebijakan TIK instansi, verifikasi akurasi hukumnya secara manual, dan jaga privasi data UU PDP pada repositori terenkripsi.",
          reason:
            "Kebocoran prompt rahasia dan distribusi file tanpa kontrol akses merupakan pelanggaran berat UU PDP 27/2022 dan disiplin ASN.",
        },
        examples: TIK.slice(4, 6),
        commonPitfall:
          "Menganggap penayangan daftar lengkap NIK dan nomor HP pemohon di folder terbuka internal cukup aman asalkan hanya dibagikan ke sesama rekan sebidang.",
      },
      {
        stepNumber: "04",
        title: "Keamanan Siber CSIRT & Interoperabilitas Satu Data (#109, #110)",
        explanation:
          "Dua nomor pamungkas Paket 1 (`#109` ancaman phishing / tautan mencurigakan pada perangkat kantor & `#110` portal terfragmentasi antardinas) menuntut kesadaran keamanan siber sekaligus visi arsitektur SPBE. Di `#109`, jangan menunda pelaporan atau meneruskan tautan uji coba ke rekan: isolasi perangkat mencurigakan dan lapor tim keamanan siber (`CSIRT`) sambil mengganti kredensial via portal sah. Di `#110`, arahkan pembenahan melalui **pertukaran data API terstandar / Satu Data Indonesia**.",
        formula:
          "Phishing / Insiden Siber (`#109`): `Putus Akses Mencurigakan + Lapor Tim CSIRT + Edukasi Tim` | SPBE (`#110`): `API Terintegrasi Satu Data`",
        contrastive: {
          incorrectApproach:
            "Mengklik tautan verifikasi gaji/akun untuk 'mengecek apakah benar palsu' lalu meneruskannya ke grup kantor untuk ditanyakan ke teman.",
          correctApproach:
            "Verifikasi lewat portal resmi instansi tanpa mengklik tautan asing, putuskan jaringan bila telanjur terunduh, laporkan ke CSIRT/Admin TI, dan sebarkan peringatan resmi.",
          reason:
            "Satu klik atau penerusan file berbahaya di jaringan kantor cukup memicu penyebaran ransomware lintas unit instansi.",
        },
        examples: TIK.slice(6, 8),
        commonPitfall:
          "Memilih mengganti password di tautan yang sama pada email pengirim alih-alih mengetik alamat portal resmi instansi secara mandiri.",
      },
    ],
    strategyLadder: {
      basicLabel: "Basic (Tutup Celah Risiko)",
      basic: "Tolak berbagi password/akun, mengunggah data pribadi ke AI publik, atau menyebar screenshot NIK ke grup pesan.",
      standardLabel: "Standard (Sistemik + Inklusif)",
      standard: "Padankan standar keamanan (UU PDP, Jejak Audit, CSIRT) dengan inklusi warga disabilitas/lansia & pendampingan senior.",
      shortcutLabel: "Shortcut (< 25 Detik)",
      shortcut: "Cek opsi dengan kombinasi `kunci log akun pribadi + perbaiki tata kelola admin / verifikasi manusia / lapor CSIRT`.",
      analysis: "Poin 4 biasanya taat pribadi ('saya tidak pakai AI/pinjam akun'), sedangkan Poin 5 sekaligus mengamankan kebijakan unit.",
    },
    decisionTree: [
      {
        step: "Tahap 1 · Cek Keamanan Akses & Data UU PDP",
        question: "Adakah unsur akun bersama, data pribadi warga, atau pemakaian AI?",
        branches: [
          {
            condition: "Ajakan meminjam akun loket (`#103`) atau tautan phishing (`#109`)",
            outcome: "Tolak Keras Berbagi Kredensial + Putus Tautan + Lapor TI/CSIRT",
            rule: "Integritas jejak audit menuntut satu operator satu identitas terautentikasi.",
          },
          {
            condition: "Pemrosesan AI generatif (`#107`) atau berbagi file data warga (`#108`)",
            outcome: "Nol Rahasia Negara di AI + Anonimisasi + Kendali Akses Terbatas",
            rule: "Pastikan `human-in-the-loop` memverifikasi keluaran AI sebelum dijadikan naskah resmi.",
          },
        ],
      },
      {
        step: "Tahap 2 · Dampak Sosialisasi & Gangguan",
        question: "Apakah tantangan menyangkut gap kemampuan tim/warga atau sistem mati?",
        branches: [
          {
            condition: "Rekan senior tertinggal sistem baru atau lansia gagap aplikasi (`#104`, `#106`)",
            outcome: "Dampingi Praktis + Sediakan Meja Bantuan Inklusif",
            rule: "Bantu sampai mampu mandiri; jangan mengerjakan tugas senior seumur hidup atau menolak warga non-digital.",
          },
          {
            condition: "Sistem layanan offline (`#105`) atau portal dinas terpencar (`#110`)",
            outcome: "Catat di Jalur Cadangan Sah + Dorong Interoperabilitas API",
            rule: "Layanan tetap jalan melalui bukti sah sementara sambil memicu perbaikan struktural.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "TIK (8 soal di Paket 1) kini berfokus penuh ke tata kelola keamanan informasi, UU PDP, etika AI, dan SPBE Satu Data.",
      bumnApplication:
        "Selaras erat dengan panduan perilaku **Adaptif** (cepat menyesuaikan perubahan digital aman) & keandalan GCG keamanan data korporasi.",
      lpdpScoringImpact:
        "Kepatuhan etika AI (tanpa fabrikasi dan jaga kerahasiaan data riset) merupakan syarat krusial tata tulis akademik modern.",
    },
    questions: [
      {
        id: "m41-q1",
        difficulty: "Dasar",
        question:
          "Saat antrean loket memanjang dan rekan baru belum memiliki username sendiri (`#103`), keputusan bernilai **Skor 5** ialah ...",
        options: [
          "Menjaga akun pribadi tetap terkunci demi jejak audit sah sekaligus membantu menyiapkan jalur darurat dan meminta penerbitan akun resmi ke TI",
          "Meminjamkan akun yang sudah login agar pelayanan cepat berjalan selama pengawasan berlangsung",
          "Menuliskan username serta kata sandi bersama di kertas tempel monitor meja loket supaya bergantian mudah",
          "Mengunci akun sendiri tanpa berbuat apa-apa membiarkan antrean rekan menumpuk tanpa solusi",
        ],
        correctAnswer:
          "Menjaga akun pribadi tetap terkunci demi jejak audit sah sekaligus membantu menyiapkan jalur darurat dan meminta penerbitan akun resmi ke TI",
        ruleReference: "Tata Kelola Akun & Jejak Audit Loket (#103)",
        explanation:
          "Skor 5 mempertahankan integritas audit tiap transaksi sekaligus berinisiatif menyelesaikan akar masalah pengadaan kredensial baru.",
      },
      {
        id: "m41-q2",
        difficulty: "Menengah",
        question:
          "Batas etika wajib ASN saat memanfaatkan AI generatif untuk membantu menyusun ringkasan kebijakan (`#107`) adalah ...",
        options: [
          "Tidak memasukkan data rahasia/pribadi warga ke alat publik dan memverifikasi ulang seluruh fakta serta dasar hukumnya secara manusiawi",
          "Menempel langsung salinan berkas NIK dan rekam aduan masyarakat ke chatbot agar ringkasan lebih akurat",
          "Mengirim mentah keluaran AI menjadi keputusan final dinas tanpa membaca ulang referensi pasalnya",
          "Melarang total penggunaan komputer dan hanya menulis laporan dengan mesin ketik selamanya",
        ],
        correctAnswer:
          "Tidak memasukkan data rahasia/pribadi warga ke alat publik dan memverifikasi ulang seluruh fakta serta dasar hukumnya secara manusiawi",
        ruleReference: "Etika AI Generatif Pemerintahan & Human-in-the-Loop (#107)",
        explanation:
          "AI berperan sebagai asisten penyusunan struktur draf dengan input non-rahasia, sedangkan keabsahan fakta tetap tanggung jawab penuh pejabat ASN.",
      },
      {
        id: "m41-q3",
        difficulty: "Menengah",
        question:
          "Untuk mematuhi **UU No. 27/2022 (UU PDP)** saat membagikan berkas verifikasi ke tim lintas unit (`#108`), praktik **Skor 5** ialah ...",
        options: [
          "Menghapus/menganonimkan kolom sensitif yang tak dibutuhkan dan membagikan lewat repositori berizin terbatas",
          "Mengirim tangkapan layar penuh NIK dan nomor rekening warga ke grup pesan terbuka agar cepat dibaca",
          "Mengunggah file daftar pemohon ke tautan penyimpanan umum tanpa kata sandi",
          "Menyerahkan data mentah warga via flashdisk pribadi yang dipakai bergantian di warnet",
        ],
        correctAnswer:
          "Menghapus/menganonimkan kolom sensitif yang tak dibutuhkan dan membagikan lewat repositori berizin terbatas",
        ruleReference: "Minimalisasi Data & Kepatuhan UU PDP (#108)",
        explanation:
          "Prinsip minimalisasi data dan kontrol akses need-to-know melindungi privasi warga sesuai mandat UU PDP 27/2022.",
      },
      {
        id: "m41-q4",
        difficulty: "Lanjutan",
        question:
          "Menerima pesan berisi tautan pembaruan akun mendesak bernada mengancam pemblokiran jika tak diisi 1 jam ke depan (`#109`), respons **Skor 5** ialah ...",
        options: [
          "Tidak mengklik tautan, mengecek ulang langsung lewat portal resmi terverifikasi, melaporkan indikasi phishing ke CSIRT/TI, dan mengingatkan rekan",
          "Mengklik tautan sekali memakai tab penyamaran untuk melihat wujud formulir aslinya",
          "Meneruskan tautan mentah tersebut ke grup dinas lengkap dengan ajakan agar teman lain ikut mencoba login",
          "Memasukkan password cadangan di formulir email agar akun tidak diblokir mendadak",
        ],
        correctAnswer:
          "Tidak mengklik tautan, mengecek ulang langsung lewat portal resmi terverifikasi, melaporkan indikasi phishing ke CSIRT/TI, dan mengingatkan rekan",
        ruleReference: "Mitigasi Phishing & Keamanan Siber CSIRT (#109)",
        explanation:
          "Mengisolasi tautan mencurigakan sekaligus melapor CSIRT melindungi seluruh jaringan instansi dari pencurian kredensial.",
      },
      {
        id: "m41-q5",
        difficulty: "Dasar",
        question:
          "Ketika rekan senior kesulitan beradaptasi dengan aplikasi pelaporan digital baru (`#106`), bentuk pendampingan bernilai **Skor 5** adalah ...",
        options: [
          "Membuatkan catatan ringkas langkah praktik dan mendampingi latihan sampai rekan senior mampu mengoperasikan mandiri",
          "Mengambil alih permanen seluruh input data rekan senior setiap bulan supaya laporan lekas terkirim",
          "Menyarankan rekan senior minta pensiun dini atau dipindah ke bagian arsip manual",
          "Menyuruh rekan senior mencari tutorial video berjam-jam sendirian tanpa bimbingan unit",
        ],
        correctAnswer:
          "Membuatkan catatan ringkas langkah praktik dan mendampingi latihan sampai rekan senior mampu mengoperasikan mandiri",
        ruleReference: "Pendampingan Literasi Digital Lintas Generasi (#106)",
        explanation:
          "Pemberdayaan kolaboratif meningkatkan kompetensi kolektif unit ketimbang menumpuk ketergantungan pada satu operator.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m41-err1",
        flawLocation: "Hanya Mengunci Akun Pribadi Tanpa Membenahi Masalah Akses Unit (#103)",
        flawedWork:
          "Menjawab opsi 'Saya menjaga akun saya aman saja tanpa meminjamkan kepada staf baru' padahal masih di level Skor 4.",
        correctedWork:
          "Gabungkan menjaga keamanan jejak audit pribadi DENGAN inisiatif menyiapkan akses sementara terotorisasi & meminta penerbitan akun staf baru ke admin TI (`Skor 5`).",
        reason: "Skor 5 TIK memadukan kepatuhan keamanan siber dengan kepemimpinan solusi di tingkat loket.",
      },
      {
        id: "m41-err2",
        flawLocation: "Mengambil Alih Pekerjaan Rekan Senior Secara Permanen (#106)",
        flawedWork:
          "Mengira membantu menginput semua laporan rekan senior tiap pekan menunjukkan kesetiakawanan tertinggi.",
        correctedWork:
          "Latih dan beri panduan ringkas praktis agar rekan senior paham dan berdaya menjalankan aplikasi secara mandiri.",
        reason: "Transformasi digital unit hanya berkelanjutan apabila literasi mengoperasikan sistem menyebar ke seluruh tim.",
      },
    ],
  },
  {
    id: "mod-42-skd-tkp-antiradikalisme",
    moduleNumber: 42,
    phaseNumber: 9,
    phaseName: "Fase 9: Bedah Tryout SKD TKP 6 Aspek (Paket 1 · 45 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 7 Soal TKP",
    tone: "c-rose",
    title: "TKP · Anti-Radikalisme & Moderasi Ruang Kerja",
    subtitle:
      "Bedah 7 soal Anti-Radikalisme Paket 1: Moderasi konten intoleran portal instansi, tabayyun & pelaporan berjenjang, membentengi tim dari eksklusivisme, dan edukasi kebangsaan.",
    levelBadge: "Fase 9 · Bedah TKP Anti-Radikalisme",
    estimatedMinutes: 22,
    linkedExerciseType: "TKP Anti-Radikalisme",
    tags: [
      "skd",
      "bedah paket 1",
      "tkp",
      "anti-radikalisme",
      "moderasi",
      "intoleransi",
      "hoaks sara",
    ],
    mentalModelIntro:
      "Tujuh soal **Anti-Radikalisme** Paket 1 (`#96` hingga `#102`) membidik keseimbangan kritis antara **ketegasan menindak narasi intoleran/eksklusif** dan **kepatuhan prosedur hukum negara** agar aparatur tidak bertindak gegabah main hakim sendiri. Enam skenarionya membedah: moderasi konten provokatif pada portal digital internal (`#96`), mediasi konflik menolak kekerasan (`#97`), batas kebebasan berpendapat yang tak boleh meruntuhkan Pancasila/NKRI (`#98`), netralitas menghadapi polarisasi politik di kantor (`#99`), kurasi materi narasi program publik (`#100`), deteksi dini serta pembinaan berjenjang staf terpapar paham eksklusif (`#101`), dan kepemimpinan inklusif menjamin hak berkeyakinan warga/rekan kerja (`#102`).\n\nKunci **Skor 5 Anti-Radikalisme**: **Tegas Hentikan Penyimpangan/Eksklusivisme Sekarang + Perbaiki Kurasi/Pembinaan Resmi Berjenjang + Rangkul Inklusivitas Kebangsaan**.",
    goldenRules: [
      "Saat konten provokatif/intoleran lolos tayang di kanal internal dinas (`#96`, `#100`), Skor 5 **segera memulihkan netralitas kanal (cabut/hentikan distribusi) DAN membenahi SOP kurasi pra-publikasi**.",
      "Menghadapi rekan yang mulai terpapar eksklusivisme atau ujaran kebencian (`#101`): terapkan **klarifikasi berbasis fakta (`tabayyun`), dialog pembinaan berjenjang resmi, dan pengamatan pimpinan**, bukan membungkam tanpa proses atau membiarkannya menyebar.",
      "Kebebasan berpendapat ASN dan warga dijamin UUD 1945 sepanjang **tidak mengajarkan kebencian SARA, kekerasan, maupun penolakan dasar negara Pancasila (`#97`, `#98`)**.",
      "Pemimpin inklusif (`#102`) menjamin seluruh anggota tim bebas menjalankan ibadah sesuai keyakinan tanpa diskriminasi akses layanan maupun pembagian beban kerja adil.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Moderasi Ruang Digital Kerja & Penolakan Kekerasan (#96, #97)",
        explanation:
          "Soal `#96` dan `#97` menguji garis pertahanan pertama unit kerja: saat artikel atau unggahan provokatif bernuansa intoleran berhasil tayang di portal berita internal instansi (`#96`), serta ketika konflik kepentingan antarwarga mengarah pada ancaman intimidasi atau main hakim sendiri (`#97`). Skor 5 bertindak tanggap **mengamankan ruang publik/portal sekarang** lalu **memperketat prosedur kurasi atau mediasi damai anti-kekerasan** berlandaskan hukum.",
        diagram: {
          kind: "tkp-digital-shield",
          title: "Perisai Anti-Radikalisme: Moderasi Portal, Tabayyun & Prosedur Berjenjang",
          caption:
            "Posisikan sikap tegas memulihkan netralitas portal sekaligus membangun pembinaan & tata kelola pencegahan di unit kerja.",
        },
        formula:
          "Konten Provokatif Portal (`#96`): `Pulihkan Netralitas/Tarik Konten + Revisi SOP Kurasi` | Konflik (`#97`): `Mediasi Damai + Tolak Kekerasan Mutlak`",
        contrastive: {
          incorrectApproach:
            "Hanya menegur admin portal secara lisan sambil membiarkan konten provokatif tetap terpasang hingga jam pulang (#96), atau membiarkan mediasi sepihak tanpa jaminan anti-intimidasi (#97).",
          correctApproach:
            "Hentikan segera paparan konten pemecah belah di kanal negara dan perbaiki alur verifikasi pra-tayang, serta bawa mediasi sengketa ke ruang dialog damai bebas tekanan fisik.",
          reason:
            "Kanal resmi pemerintah dan ruang publik pelayanan wajib bebas dari propaganda kebencian setiap saat tanpa menunda pemulihan.",
        },
        examples: RAD.slice(0, 2),
        commonPitfall:
          "Memilih Skor 4 pada `#96` yang berani menegur admin portal tetapi tidak langsung mencabut narasi intoleran serta tidak membenahi prosedur kurasi pra-publikasi.",
      },
      {
        stepNumber: "02",
        title: "Batas Ideologi, Kebebasan Berpendapat & Polarisasi (#98, #99)",
        explanation:
          "Dua kasus tengah (`#98` kritik kebijakan publik vs hasutan menentang dasar Pancasila/NKRI, dan `#99` polarisasi kubu politik merasuk ke ruang rapat kantor) menuntut pembedaan jernih: kritik berdata terhadap kinerja layanan adalah bagian sehat demokrasi, tetapi ujaran menentang konsensus dasar atau mengucilkan rekan karena pilihan politik harus ditertibkan tegas melalui **etika ASN netral & dialog rasional berbasis peraturan**.",
        diagram: {
          kind: "tkp-dilemma-matrix",
          title: "Matriks Batas Kritik Demokrasi vs Intoleransi & Polarisasi Kantor",
          caption:
            "Pisahkan kritik konstruktif berbasis data (dilindungi) dari ajakan intoleransi/keberpihakan partisan ASN (ditertibkan sesuai prosedur).",
        },
        formula:
          "Kritik vs Ideologi (`#98`): `Lindungi Kritik Berdata | Tolak Ajaran Anti-NKRI/SARA` || Polarisasi (`#99`): `Netralitas Total + Fokus Layanan`",
        contrastive: {
          incorrectApproach:
            "Membungkam segala bentuk kritik warga seolah radikalisme, atau membiarkan labelisasi kubu politik merusak kerja tim ASN.",
          correctApproach:
            "Bedakan kritik kebijakan yang sah (tanggap konstruktif) dari hasutan kebencian/eksklusivisme (tindak sesuai aturan disipliner) dan kembalikan tim ke netralitas pelayanan.",
          reason:
            "Moderasi sehat melindungi demokrasi berkonstitusi sekaligus menolak politisasi birokrasi.",
        },
        examples: RAD.slice(2, 4),
        commonPitfall:
          "Mengira netral dalam polarisasi kantor berarti diam membiarkan grup kerja dipenuhi propaganda hoaks politik partisan (Skor 1-2).",
      },
      {
        stepNumber: "03",
        title: "Kurasi Narasi Publik & Pembinaan Dini Berjenjang (#100, #101)",
        explanation:
          "Soal `#100` menguji ketelitian saat menyaring narasumber maupun draf acara publik instansi agar bebas dari tokoh pengusung pesan eksklusif/kebencian, sementara `#101` membedah langkah paling bijak saat menemukan tanda awal staf mulai menyebarkan narasi eksklusif atau menarik diri dari kerja kolaboratif lintas agama/suku. Hindari menghakimi sepihak langsung memecat tanpa bukti; lakukan **pembinaan dialogis berjenjang, klarifikasi, dan koordinasi resmi atasan/unit kepatuhan**.",
        formula:
          "Kurasi Acara Publik (`#100`): `Uji Rekam Jejak + Pedoman Moderasi` | Deteksi Dini Staf (`#101`): `Klarifikasi Dialogis + Laporan Berjenjang Resmi`",
        contrastive: {
          incorrectApproach:
            "Mengucilkan rekan yang terpapar ide eksklusif dari pergaulan unit tanpa dialog pembinaan, atau meloloskan narasumber provokatif demi popularitas acara.",
          correctApproach:
            "Audit materi/rekam jejak pengisi acara secara objektif sebelum penugasan, dan jalankan pembinaan berjenjang + pendampingan berbasis bukti bersama pimpinan berwenang.",
          reason:
            "Deteksi dini berfokus memulihkan wawasan kebangsaan serta mencegah penyebaran di unit kerja melalui jalur pembinaan formal.",
        },
        examples: RAD.slice(4, 6),
        commonPitfall:
          "Menerapkan sanksi emosional sepihak (mengumumkan tudingan radikal di grup kantor sebelum klarifikasi & laporan resmi berjenjang).",
      },
      {
        stepNumber: "04",
        title: "Kepemimpinan Inklusif & Jaminan Kebebasan Keyakinan (#102)",
        explanation:
          "Soal `#102` menutup tuntas seluruh 110 soal Paket 1 dengan esensi kepemimpinan ASN moderat: mengatur pembagian jadwal kerja, izin ibadah hari raya, dan akses promosi tim secara objektif adil tanpa bias golongan, sembari memastikan tidak ada satu kelompok pun memaksakan standar keyakinannya atas fasilitas ruang kerja bersama.",
        formula:
          "Kepemimpinan Inklusif (`#102`): `Jadwal Adil + Akses Setara Semua Keyakinan` | Norma Kerja: `Bebas Diskriminasi Ruang Kerja`",
        contrastive: {
          incorrectApproach:
            "Mengakomodasi permintaan sepihak kelompok mayoritas menggeser seluruh jadwal rapat secara merugikan kesempatan ibadah atau hari besar kelompok minoritas.",
          correctApproach:
            "Atur jadwal operasional dan kesempatan pengembangan secara proporsional inklusif sehingga kewajiban dinas tuntas dan hak keyakinan seluruh aparatur tetap terlindungi.",
          reason:
            "Keadilan inklusif di tempat kerja membangun benteng sosial paling kokoh melawan benih eksklusivisme dan radikalisme.",
        },
        examples: RAD.slice(6, 7),
        commonPitfall:
          "Menganggap sikap netral berarti melarang semua fasilitas ibadah atau peringatan hari besar alih-alih memberi jaminan akses yang setara dan tertib bagi seluruh agama.",
      },
    ],
    strategyLadder: {
      basicLabel: "Basic (Tolak Intoleransi & Kekerasan)",
      basic: "Gugurkan opsi pembiaran konten kebencian, sikap memaksakan keyakinan, maupun tuduhan tanpa tabayyun.",
      standardLabel: "Standard (Moderasi + Pembinaan Berjenjang)",
      standard: "Padankan ketegasan mencabut materi provokatif dengan perbaikan SOP kurasi, dialog pembinaan, dan pelaporan berjenjang.",
      shortcutLabel: "Shortcut (< 25 Detik)",
      shortcut: "Cek opsi yang memuat `pulihkan netralitas / pembinaan berjenjang + perbaiki prosedur pra-publikasi / inklusivitas setara`!",
      analysis: "Skor 4 umumnya mengandalkan teguran lisan personal atau penolakan reaktif tanpa membenahi mekanisme kurasi/pembinaan resmi.",
    },
    decisionTree: [
      {
        step: "Tahap 1 · Diagnosa Gangguan Moderasi",
        question: "Bentuk ancaman intoleransi/eksklusivisme apa yang muncul?",
        branches: [
          {
            condition: "Konten provokatif lolos di portal internal atau draf acara publik (`#96`, `#100`)",
            outcome: "Cabut/Hentikan Segera + Perbaiki Kurasi Pra-Publikasi",
            rule: "Kanal resmi negara wajib netral segera sembari membenahi standar penyaringan berikutnya.",
          },
          {
            condition: "Staf mulai eksklusif atau hoaks polarisasi di ruang kerja (`#99`, `#101`)",
            outcome: "Tabayyun Dialogis + Pembinaan Berjenjang + Netralitas Tim",
            rule: "Hindari menghakimi sepihak di muka umum; laporkan berjenjang dengan bukti objektif untuk pendampingan.",
          },
        ],
      },
      {
        step: "Tahap 2 · Pisahkan Kritik Sah vs Anti-Konsensus",
        question: "Bagaimana merespons kritik keras warga atau jadwal ibadah lintas agama (`#98`, `#102`)?",
        branches: [
          {
            condition: "Kritik kebijakan pelayanan berbasis data tanpa ujaran kebencian (`#98`)",
            outcome: "Lindungi Hak Berpendapat & Jawab Konstruktif",
            rule: "Jangan menyamaratakan kritik publik yang sah sebagai sikap radikalisme.",
          },
          {
            condition: "Pengaturan jadwal kerja/acara di tim beragam keyakinan (`#102`)",
            outcome: "Kebijakan Jadwal Inklusif Setara Tanpa Diskriminasi",
            rule: "Pastikan seluruh staf memperoleh hak ibadah dan peluang karier yang adil.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Anti-Radikalisme (7 soal di Paket 1) merupakan sub-aspek strategis KemenPANRB sejak formasi CPNS 2019 hingga 2026 dengan passing grade wajib TKP.",
      bumnApplication:
        "Menopang nilai **Harmonis** & kepatuhan tata kelola SDM BUMN dari konflik suku, agama, ras, serta politisasi kerja.",
      lpdpScoringImpact:
        "Ketegasan terhadap inklusivitas kebinekaan memperkuat profil pemimpin moderat pada seleksi LGD dan substansi.",
    },
    questions: [
      {
        id: "m42-q1",
        difficulty: "Dasar",
        question:
          "Saat artikel bernada provokasi intoleran telanjur terbit di portal komunikasi internal instansi (`#96`), respons bernilai **Skor 5** ialah ...",
        options: [
          "Segera memulihkan netralitas portal dengan menarik konten bermasalah sekaligus membenahi prosedur kurasi pra-publikasi admin",
          "Menegur admin portal secara lisan lewat telepon tanpa menyentuh konten yang masih terbaca staf di portal",
          "Mengirim pesan sanggahan pribadi di kolom komentar sembari membiarkan artikel provokatif tetap tayang sepekan",
          "Mengunggah artikel balasan bernada menyindir penulis agar suasana portal terlihat imbang",
        ],
        correctAnswer:
          "Segera memulihkan netralitas portal dengan menarik konten bermasalah sekaligus membenahi prosedur kurasi pra-publikasi admin",
        ruleReference: "Moderasi Ruang Digital Internal (#96)",
        explanation:
          "Skor 5 menghentikan penyebaran konten provokatif seketika serta menutup celah penyebab di prosedur kurasi pra-tayang.",
      },
      {
        id: "m42-q2",
        difficulty: "Menengah",
        question:
          "Ketika mendapati rekan satu bidang mulai menyebarkan narasi eksklusif yang menolak kerja sama dengan kolega berbeda keyakinan (`#101`), tindakan **Skor 5** adalah ...",
        options: [
          "Mengajak dialog klarifikasi bermartabat, mencatat bukti objektif, serta melaporkan secara berjenjang untuk pembinaan resmi pimpinan",
          "Mengumumkan langsung di grup obrolan besar kantor bahwa rekan tersebut pasti menganut paham terlarang",
          "Membiarkan perilakunya selama laporan pekerjaan bulanannya masih selesai tepat waktu",
          "Mengajak seluruh anggota bidang memboikot dan mengucilkan rekan tersebut dari daftar makan maupun tugas kantor",
        ],
        correctAnswer:
          "Mengajak dialog klarifikasi bermartabat, mencatat bukti objektif, serta melaporkan secara berjenjang untuk pembinaan resmi pimpinan",
        ruleReference: "Deteksi Dini & Pembinaan Berjenjang (#101)",
        explanation:
          "Pembinaan terstruktur berbasis fakta dan kewenangan berjenjang jauh lebih efektif dan sesuai hukum dibanding persekusi sosial di unit.",
      },
      {
        id: "m42-q3",
        difficulty: "Menengah",
        question:
          "Bagaimana sikap ASN **Skor 5** dalam membedakan kritik warga yang sah vs konten yang harus ditindak di kanal aduan (`#98`)?",
        options: [
          "Menampung kritik kinerja publik berbasis data secara konstruktif, sambil menolak & memproses ajaran kebencian SARA atau penolakan Pancasila",
          "Menghapus seluruh komentar warga yang bernada kritis terhadap pelayanan loket agar citra instansi tetap bersih",
          "Membebaskan ajakan kekerasan dan perusakan fasilitas umum di kolom forum atas nama kebebasan berekspresi",
          "Membiarkan pertengkaran antarwarga bernuansa SARA di akun resmi dinas tanpa moderasi apa pun",
        ],
        correctAnswer:
          "Menampung kritik kinerja publik berbasis data secara konstruktif, sambil menolak & memproses ajaran kebencian SARA atau penolakan Pancasila",
        ruleReference: "Batas Kebebasan Berpendapat Berkonstitusi (#98)",
        explanation:
          "Kebebasan demokrasi melindungi kritik kebijakan layanan, tetapi membatasi tegas ujaran kebencian SARA dan hasutan kekerasan.",
      },
      {
        id: "m42-q4",
        difficulty: "Lanjutan",
        question:
          "Menjelang pembagian jadwal piket layanan hari libur dan jam ibadah di tim multikultural (`#102`), kebijakan pemimpin bernilai **Skor 5** ialah ...",
        options: [
          "Menyusun jadwal rotasi proporsional yang menjamin hak ibadah semua agama secara adil tanpa mengorbankan layanan warga",
          "Menyerahkan seluruh jatah piket hari besar ke kelompok minoritas agar kelompok mayoritas bebas penuh setiap saat",
          "Melarang siapa pun mengajukan penyesuaian jam ibadah demi keseragaman kaku kalender kerja",
          "Membagi piket hanya berdasar kedekatan pribadi pimpinan dengan kelompok asal yang sama",
        ],
        correctAnswer:
          "Menyusun jadwal rotasi proporsional yang menjamin hak ibadah semua agama secara adil tanpa mengorbankan layanan warga",
        ruleReference: "Kepemimpinan Inklusif & Keadilan Ibadah (#102)",
        explanation:
          "Pengaturan rotasi berbasis musyawarah adil menjunjung kebebasan berkeyakinan sekaligus keutuhan operasional dinas.",
      },
      {
        id: "m42-q5",
        difficulty: "Dasar",
        question:
          "Saat grup kerja ASN ramai saling melempar meme partisan menjelekkan peserta pemilu yang berbeda pandangan (`#99`), langkah bernilai **Skor 5** ialah ...",
        options: [
          "Mengingatkan pedoman netralitas ASN dengan santun, mengajak grup kembali ke koordinasi kerja, dan menindaklanjuti lewat mekanisme etika bila berulang",
          "Ikut mengunggah perbandingan prestasi kandidat favorit agar suasana diskusi menjadi seimbang",
          "Keluar diam-diam dari grup kerja resmi supaya tidak mengetahui urusan koordinasi kedinasan lagi",
          "Menghapus diri dari tugas layanan sambil membiarkan pertengkaran politik di saluran resmi kantor",
        ],
        correctAnswer:
          "Mengingatkan pedoman netralitas ASN dengan santun, mengajak grup kembali ke koordinasi kerja, dan menindaklanjuti lewat mekanisme etika bila berulang",
        ruleReference: "Netralitas ASN & Redam Polarisasi Politik Kantor (#99)",
        explanation:
          "Menjaga ruang komunikasi kedinasan bebas kampanye partisan merupakan kewajiban netralitas berintegritas setiap ASN.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m42-err1",
        flawLocation: "Hanya Menegur Admin Tanpa Menarik Konten & Perbaiki Kurasi (#96)",
        flawedWork:
          "Memilih menegur admin lisan secara pribadi namun tetap membiarkan unggahan provokatif intoleran terbaca publik di portal instansi.",
        correctedWork:
          "Segera pulihkan netralitas portal dengan menarik konten bermasalah sekaligus membenahi prosedur kurasi pra-publikasi (`Skor 5`).",
        reason: "Setiap menit artikel provokatif bertahan di kanal negara memperbesar dampak perpecahan dan menggerus netralitas institusi.",
      },
      {
        id: "m42-err2",
        flawLocation: "Mengucilkan Rekan Kerja Tanpa Klarifikasi & Pembinaan Berjenjang (#101)",
        flawedWork:
          "Menggelar pemboikotan sosial terbuka dan menyebut rekan 'radikal' di grup chat besar tanpa pemeriksaan pimpinan.",
        correctedWork:
          "Lakukan dialog klarifikasi bermartabat, catat bukti objektif, lalu eskalasi melalui pembinaan resmi pimpinan secara berjenjang.",
        reason: "Penanganan radikalisme harus tegas, terukur, berdasar fakta, dan mengikuti prosedur pembinaan aparatur negara.",
      },
    ],
  },
];
