import type { LearningModule } from "../../types/modules";
import { PAKET1_TIU_EXAMPLES } from "./phase8Paket1Items";

const PHASE8_NAME = "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)";

export const PHASE8_VERBAL_MODULES: LearningModule[] = [
  {
    id: "mod-30-skd-tiu-silogisme",
    moduleNumber: 30,
    phaseNumber: 8,
    phaseName: PHASE8_NAME,
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 5 Soal Silogisme",
    tone: "c-sapphire",
    title: "TIU · Silogisme & Logika Deduksi",
    subtitle:
      "Fokus khusus deduksi formal 2-3 premis & narasi (Paket 1 #32, #35, #37, #49, #52): arah panah 'hanya jika', kontraposisi konjungsi, hukum De Morgan, dan kuantor irisan.",
    levelBadge: "Fase 8 · TIU Verbal #1",
    estimatedMinutes: 20,
    linkedExerciseType: "Logical Reasoning",
    tags: ["skd", "tiu", "verbal", "silogisme", "3 premis", "kontraposisi", "de morgan", "kuantor"],
    mentalModelIntro:
      "Modul ini mengkhususkan latihan pada **TIU Silogisme & Logika Deduksi** sesuai kisi-kisi terbaru 2026 yang memperdalam pola **2-3 premis dan format narasi** (`#32, #35, #37, #49, #52`). Tanpa bercampur materi lain, Anda dapat melatih refleks menerjemahkan teks panjang menjadi panah implikasi dalam 8 detik.\n\nAturan emasnya: ubah kata kunci syarat mutlak (`hanya jika`, `mensyaratkan`) menjadi arah `Akibat → Syarat Wajib`, pakai **Modus Tollens (`~q → ~p`)** saat syarat wajib gagal, dan bongkar negasi gabungan memakai **De Morgan (`~(A ∧ B) ≡ ~A ∨ ~B`)** tanpa pernah terjebak konvers atau invers.",
    goldenRules: [
      "Terjemahkan **`P hanya jika Q`** sebagai **`P → Q`** (syarat wajib Q ada di kanan panah; jangan balik jadi `Q → P`!).",
      "Rantai 3 premis konjungsi `(S → R) ∧ (R → (P ∧ Q))` diikuti fakta `~Q` langsung memicu efek domino **`~Q → ~(P ∧ Q) → ~R → ~S`**.",
      "Pada kuantor campuran **`Semua A adalah B`** dan **`Sebagian A adalah D`**, hanya tarik kesimpulan beriris pada **`Sebagian A`**, bukan seluruh himpunan.",
      "Hati-hati dengan **pengalih fakta netral** (mis. *notulensi sudah ditandatangani*) yang tidak terhubung dengan predikat syarat pada implikasi.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Silogisme 'Hanya Jika' & Kuantor Irisan (#32 & #35)",
        explanation:
          "Dua soal pertama membedah jebakan bahasa paling sering di CAT BKN: arti arah **`hanya jika`** (`#32`) dan batas himpunan irisan **`Semua` vs `Sebagian`** (`#35`). Dengan memetakan lingkaran Venn, Anda langsung melihat bahwa irisan pada `Sebagian` tidak pernah membenarkan simpulan universal.",
        diagram: {
          kind: "venn-syllogism",
          title: "Peta Venn Kuantor & Arah Syarat Wajib",
          caption: "Periksa batas irisan Sebagian A agar tidak melompat ke kesimpulan Semua B.",
        },
        formula: "Arah Syarat Wajib: `P hanya jika Q ≡ P → Q` | Tollens: `(P → Q) ∧ ~Q ⇒ ~P`",
        contrastive: {
          incorrectApproach: "Mengira 'diusulkan hanya jika kinerja sangat baik' berarti 'kinerja sangat baik → pasti diusulkan'.",
          correctApproach: "Posiskan 'kinerja sangat baik' sebagai syarat perlu (`P → Q`), lalu uji kegagalan syarat (`~Q`) untuk menarik `~P`.",
          reason: "Pengecoh A di #32 dan A/B di #35 sengaja membalik arah implikasi atau memperluas kuantor Sebagian menjadi Semua.",
        },
        examples: [PAKET1_TIU_EXAMPLES["#32"], PAKET1_TIU_EXAMPLES["#35"]],
        commonPitfall: "Mengira 'sebagian A bukan C' otomatis berarti 'sebagian A pasti C'.",
      },
      {
        stepNumber: "02",
        title: "Kontraposisi Berantai 3 Premis (#49)",
        explanation:
          "Soal `#49` menguji rantai deduksi 3 premis dengan jebakan kalimat pengalih. Ketika simpul hilir (`Q`) gagal, **Modus Tollens berantai** menggugurkan blok konjungsi di tengah (`P ∧ Q`) hingga membatalkan status awal (`S`).",
        diagram: {
          kind: "logic-implication",
          title: "Papan Kaidah Implikasi: Ponens, Tollens, Kontraposisi & Jebakan",
          caption: "Bandingkan jalur sah melawan jalur terlarang Konvers dan Invers.",
        },
        formula: "Domino Tollens: `(S → R) ∧ (R → (P ∧ Q)) ∧ ~Q` | `Simpulan Sah: ~R ∧ ~S`",
        contrastive: {
          incorrectApproach: "Memastikan P ikut salah hanya karena P berada satu blok dengan Q di dalam konjungsi `P ∧ Q`.",
          correctApproach: "Saat `~(P ∧ Q)` terjadi karena `~Q`, status `P` tetap terbuka (bisa benar atau salah), sedangkan `~R` dan `~S` pasti.",
          reason: "Hukum De Morgan atas konjungsi menghasilkan disjungsi `~P ∨ ~Q`, bukan `~P ∧ ~Q`.",
        },
        examples: [PAKET1_TIU_EXAMPLES["#49"]],
        commonPitfall: "Menarik kesimpulan pada salah satu anggota blok DAN (`P`) padahal yang gagal hanya anggota pasangannya (`Q`).",
      },
      {
        stepNumber: "03",
        title: "Hukum De Morgan pada Raperda & Syarat Ganda (#52)",
        explanation:
          "Pada kasus disjungsi dan konjungsi di `#52`, negasi syarat gabungan harus dibalik operatornya (`DAN` menjadi `ATAU`, `ATAU` menjadi `DAN`) sesuai **De Morgan**. Ini mencegah kelolosan draf ketika satu dari dua syarat masih gagal.",
        formula: "De Morgan Konjungsi: `~(A ∧ B) ≡ ~A ∨ ~B` | De Morgan Disjungsi: `~(A ∨ B) ≡ ~A ∧ ~B`",
        contrastive: {
          incorrectApproach: "Menyimpulkan rapat paripurna bisa lanjut selama salah satu syarat (keuangan saja) terpenuhi pada hubungan `A ∧ B`.",
          correctApproach: "Jika konsekuensi akhir (`P`) menuntut `A ∧ B`, maka kegagalan `~B` saja sudah cukup menggagalkan `P`.",
          reason: "Pada syarat DAN, seluruh komponen wajib bernilai benar secara bersamaan.",
        },
        examples: [PAKET1_TIU_EXAMPLES["#52"]],
        commonPitfall: "Mengabaikan tanda hubung 'dan' vs 'atau' dalam premis narasi 3 kalimat.",
      },
      {
        stepNumber: "04",
        title: "Uji Konsistensi Silogisme Kondisi Terbantah (#37)",
        explanation:
          "Soal narasi `#37` menuntut ketelitian memetakan lebih dari satu aturan bersyarat dengan beberapa fakta lapangan. Tandai fakta pasti yang bertindak sebagai kunci pembuka (`Modus Tollens`), lalu coret opsi yang memakai konvers maupun invers.",
        formula: "Protokol 15 Detik: `Simbolkan P, Q, R` | `Cari Fakta Negasi ~Q` | `Tolak Konvers Q → P`",
        contrastive: {
          incorrectApproach: "Membaca opsi jawaban satu per satu lalu mencocokkan dengan perasaan intuitif tanpa diagram panah.",
          correctApproach: "Tulis rantai simbol 1 baris di kertas buram (`P → Q → R`), beri tanda silang di variabel yang diingkari fakta, dan baca mundur.",
          reason: "Simbolisasi 1 baris mencegah kelelahan membaca kalimat panjang di menit akhir TIU.",
        },
        examples: [PAKET1_TIU_EXAMPLES["#37"]],
        commonPitfall: "Memilih opsi bernada negatif yang terdengar masuk akal padahal hanya berasal dari pola invers (`~p → ~q`).",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Baca Teks",
      basic: "Baca seluruh kalimat berulang dan cocokkan makna opsi jawaban secara verbal.",
      standardLabel: "Cara Diagram Panah",
      standard: "Simbolkan P, Q, R beserta arah panah →, lalu terapkan Modus Tollens dan Venn.",
      shortcutLabel: "Trik 20 Detik",
      shortcut: "Langsung cari fakta penolakan (~Q) di kalimat terakhir, tarik mundur ke hulunya.",
      analysis: "Memisahkan deduksi dari teks naratif menghemat 30-40 detik dan menghilangkan jebakan konvers/invers.",
    },
    decisionTree: [
      {
        step: "Cek Kata Hubung",
        question: "Apa penanda logika di Premis Utama?",
        branches: [
          { condition: "Ada 'hanya jika'", outcome: "P → Q (syarat di kanan)", rule: "Kegagalan syarat kanan (~Q) menggugurkan kiri (~P)." },
          { condition: "Ada 'Semua / Sebagian'", outcome: "Pakai Diagram Venn", rule: "Kesimpulan dari irisan maksimal bertaraf 'Sebagian'." },
        ],
      },
      {
        step: "Audit Fakta Lapangan",
        question: "Apakah fakta di premis terakhir menggugurkan syarat konjungsi (`A ∧ B`)?",
        branches: [
          { condition: "Satu anggota (`~B`) gagal", outcome: "Modus Tollens ke Hulu", rule: "Rantai sebab hingga blok `P → (A ∧ B)` ikut batal, tetapi status `A` tak bisa dipastikan." },
          { condition: "Pemicu depan (`A ∧ B`) tercapai penuh", outcome: "Modus Ponens Sah", rule: "Kesimpulan positif di sisi kanan langsung sah." },
        ],
      },
    ],
    examBridge: {
      cpnsApplication: "Menjawab 4-6 soal Silogisme 2-3 premis & narasi KepmenPANRB 2026 dengan akurasi 100%.",
      bumnApplication: "Berlaku langsung pada subtes Logical Reasoning TKD BUMN.",
      lpdpScoringImpact: "Menopang akurasi cepat di subtes Penalaran Verbal TBS LPDP.",
    },
    questions: [
      {
        id: "m30-q1",
        difficulty: "Dasar",
        question: "Pegawai dapat mengikuti diklat lanjutan hanya jika masa kerjanya minimal 2 tahun. Budi masa kerjanya 1 tahun. Simpulan yang sah adalah...",
        options: [
          "Budi tidak dapat mengikuti diklat lanjutan",
          "Pegawai bermasa kerja 3 tahun pasti ikut diklat",
          "Budi wajib mengulang orientasi",
          "Sebagian pegawai bermasa kerja 1 tahun ikut diklat",
        ],
        correctAnswer: "Budi tidak dapat mengikuti diklat lanjutan",
        ruleReference: "Modus Tollens pada P hanya jika Q",
        explanation: "Diklat (P) → masa kerja >= 2 thn (Q). Fakta Budi: ~Q → Modus Tollens memaksa ~P.",
      },
      {
        id: "m30-q2",
        difficulty: "Menengah",
        question: "Negasi yang setara secara logika dengan pernyataan: 'Peserta lulus administrasi DAN lolos SKD' adalah...",
        options: [
          "Peserta tidak lulus administrasi ATAU tidak lolos SKD",
          "Peserta tidak lulus administrasi DAN tidak lolos SKD",
          "Jika tidak lulus administrasi maka lolos SKD",
          "Peserta hanya lulus administrasi saja",
        ],
        correctAnswer: "Peserta tidak lulus administrasi ATAU tidak lolos SKD",
        ruleReference: "Hukum De Morgan: ~(A ∧ B) ≡ ~A ∨ ~B",
        explanation: "Menurut hukum De Morgan, ingkaran dari konjungsi DAN berubah menjadi disjungsi ATAU.",
      },
      {
        id: "m30-q3",
        difficulty: "Menengah",
        question: "Semua dokumen arsip aktif tersimpan di rak baja. Sebagian dokumen yang tersimpan di rak baja belum terindeks digital. Simpulan yang paling tepat adalah...",
        options: [
          "Semua dokumen di rak baja adalah arsip aktif",
          "Ada dokumen di rak baja yang belum terindeks digital",
          "Semua arsip aktif belum terindeks digital",
          "Tidak ada arsip aktif yang terindeks digital",
        ],
        correctAnswer: "Ada dokumen di rak baja yang belum terindeks digital",
        ruleReference: "Kuantor Eksistensial (Sebagian)",
        explanation: "Premis (2) secara sah hanya menjamin eksistensi sebagian dokumen di rak baja yang belum terindeks.",
      },
      {
        id: "m30-q4",
        difficulty: "Lanjutan",
        question: "Jika S → R dan R → (P ∧ Q), diketahui Q salah. Pernyataan yang PASTI benar adalah...",
        options: [
          "R salah dan S salah",
          "P pasti salah dan R benar",
          "S salah tetapi R benar",
          "P dan Q keduanya benar",
        ],
        correctAnswer: "R salah dan S salah",
        ruleReference: "Kontraposisi Berantai",
        explanation: "~Q menggugurkan (P ∧ Q), sehingga ~R, lalu ~S. Status P sendiri tetap tidak dapat dipastikan.",
      },
      {
        id: "m30-q5",
        difficulty: "Lanjutan",
        question: "Pernyataan yang ekuivalen dengan 'Jika layanan luring tutup, warga mengakses kanal daring' adalah...",
        options: [
          "Jika warga tidak mengakses kanal daring, layanan luring tidak tutup",
          "Jika warga mengakses kanal daring, layanan luring pasti tutup",
          "Jika layanan luring tidak tutup, warga tidak mengakses kanal daring",
          "Warga selalu mengakses kanal daring setiap hari",
        ],
        correctAnswer: "Jika warga tidak mengakses kanal daring, layanan luring tidak tutup",
        ruleReference: "Kontraposisi: p → q ≡ ~q → ~p",
        explanation: "Hanya kontraposisi (~q → ~p) yang selalu memiliki nilai kebenaran sama dengan p → q.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m30-e1",
        flawLocation: "Konvers kalimat 'hanya jika'",
        flawedWork: "Pegawai naik pangkat hanya jika berprestasi → kesimpulan: siapa pun berprestasi pasti naik pangkat.",
        correctedWork: "Naik pangkat → berprestasi. Jadi berprestasi belum menjamin naik pangkat; gagal berprestasi pasti batal.",
        reason: "'Hanya jika' mengunci sisi kanan sebagai syarat wajib, bukan syarat cukup.",
      },
      {
        id: "m30-e2",
        flawLocation: "Kuantor sebagian vs semua",
        flawedWork: "Sebagian dokumen bersifat rahasia → berarti sebagian dokumen lainnya pasti tidak rahasia.",
        correctedWork: "Sebagian rahasia artinya minimal satu rahasia; masih mungkin sisanya juga rahasia.",
        reason: "'Sebagian' dalam logika formal mencakup rentang 'minimal 1 hingga semua'.",
      },
    ],
  },
  {
    id: "mod-31-skd-tiu-induktif-argumen",
    moduleNumber: 31,
    phaseNumber: 8,
    phaseName: PHASE8_NAME,
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 (#31,#34,#50,#53) + Evaluasi Argumen 2026",
    tone: "c-sapphire",
    title: "TIU · Penalaran Induktif & Evaluasi Argumen",
    subtitle:
      "Kupas tuntas subtes baru 2026: Generalisasi induktif, isolasi variabel 4 kasus (#31, #34, #50, #53), serta soal Memperkuat dan Memperlemah Argumen.",
    levelBadge: "Fase 8 · TIU Verbal #2",
    estimatedMinutes: 24,
    linkedExerciseType: "Verbal Reasoning",
    tags: ["skd", "tiu", "verbal", "induktif", "memperkuat argumen", "memperlemah argumen", "analogi"],
    mentalModelIntro:
      "KepmenPANRB No. 674 Tahun 2026 menghapus subtes Analogi Kata dan menggantinya dengan **Penalaran Induktif** serta memperkuat pengujian **Memperkuat / Memperlemah Argumen**. Modul khusus ini membedah 4 soal Paket 1 (`#31, #34, #50, #53`) ditambah 2 latihan HOTS evaluasi argumen.\n\nKunci utama Induktif berbeda 180 derajat dari Silogisme Deduktif: kesimpulan sah di Induktif **tidak pernah berbunyi mutlak** (*pasti/selalu/100%*), melainkan terukur (*cenderung, sebagian besar, berpotensi*). Sementara pada soal Memperkuat/Memperlemah, Anda wajib menemukan **asumsi jembatan** antara fakta bukti dan klaim penulis!",
    goldenRules: [
      "Tolak instan opsi Induktif berkemasan **absolut** (*selalu, semua pasti, tanpa pengecualian*) karena sampel empiris bersifat probabilistik.",
      "Pada tabel 4 kasus (`#34`, `#50`, `#53`), cari pasangan baris yang **hanya berbeda 1 variabel** agar faktor penyebab terkuat langsung terlihat.",
      "**Memperkuat Argumen (+)** selalu menutup penjelasan tandingan atau mengonfirmasi konsistensi asumsi jembatan (`Premis → Klaim`).",
      "**Memperlemah Argumen (-)** tidak menyerang angka di premis, melainkan memunculkan **faktor perancu (variabel Z)** atau contoh balik yang memutus klaim.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Generalisasi Sampel & Uji Analogi Induktif (#31 & #34)",
        explanation:
          "Dua kasus `#31` (obat puskesmas) dan `#34` (cadangan air desa) melatih kemampuan memisahkan simpulan terukur dari asumsi melampaui data. Perhatikan kata pembatas proporsi (*mayoritas, cenderung*) agar tidak memilih lompatan kesimpulan.",
        diagram: {
          kind: "inductive-pattern-map",
          title: "Peta Penalaran Induktif 2026: Sampel Nyata vs Lompatan Asumsi",
          caption: "Bandingkan generalisasi sah yang terukur dengan jebakan klaim mutlak 100%.",
        },
        formula: "Induktif Sah: `Data Sampel + Konteks Sesuai → Kata Pembatas (cenderung / berpotensi)` | Hindari: `Pasti / Selalu / 100%`",
        contrastive: {
          incorrectApproach: "Memilih opsi yang terdengar meyakinkan karena menyimpulkan 100% fasilitas lain akan mengalami hasil identik.",
          correctApproach: "Cocokkan cakupan populasi pada sampel, cek variabel penjelas dominan, lalu pilih simpulan terukur paling didukung fakta.",
          reason: "Induktif mengukur derajat dukungan bukti, bukan kepastian deduktif mutlak.",
        },
        examples: [PAKET1_TIU_EXAMPLES["#31"], PAKET1_TIU_EXAMPLES["#34"]],
        commonPitfall: "Terpancing oleh angka persentase baru yang tidak pernah dihitung atau disebut dalam bacaan.",
      },
      {
        stepNumber: "02",
        title: "Isolasi Variabel Faktor Terkuat pada Matriks 2x2 (#50 & #53)",
        explanation:
          "Soal `#50` (risiko banjir DAS) dan `#53` (susut stok gudang beras) menguji analisis komparatif multi-faktor. Cara tercepatnya bukan merata-rata seluruh baris, melainkan membandingkan dua kasus yang memiliki kombinasi variabel berlawanan (`kontrol A vs B`).",
        formula: "Isolasi Kontrol: `Uji 1 Variabel Pembeda (Tetapkan Faktor Lain)` | Hindari `Menggabung 2 Perubahan Sekaligus`",
        contrastive: {
          incorrectApproach: "Menebak variabel penyebab hanya karena angkanya paling mencolok tanpa mengecek kasus pembanding.",
          correctApproach: "Bandingkan dua baris yang berbagi satu metode sama atau berbeda tepat satu intervensi untuk membuktikan selisih dampaknya.",
          reason: "Perubahan output ketika satu variabel konstan memastikan faktor tersebut memang penggerak dominan.",
        },
        examples: [PAKET1_TIU_EXAMPLES["#50"], PAKET1_TIU_EXAMPLES["#53"]],
        commonPitfall: "Menarik hubungan sebab-akibat dari dua kejadian yang kebetulan beriringan.",
      },
      {
        stepNumber: "03",
        title: "Menentukan Pernyataan yang Paling Memperkuat Argumen",
        explanation:
          "Tipe soal **Memperkuat Argumen** (kisi-kisi TIU Verbal 2026) menyajikan kesimpulan kebijakan atau klaim penelitian lalu bertanya opsi mana yang paling mendukung kesimpulan tersebut. Gunakan peta jembatan di bawah untuk mengidentifikasi opsi penguat terkuat.",
        diagram: {
          kind: "argument-strength-map",
          title: "Peta Evaluasi Argumen: Jembatan Penguat vs Pelemah Kausal",
          caption: "Uji bagaimana opsi memperkuat asumsi jembatan atau memunculkan variabel tandingan Z.",
        },
        formula: "Memperkuat (+): `Tutup Penyebab Alternatif Z` | `Konfirmasi Mekanisme Asumsi X → Y`",
        contrastive: {
          incorrectApproach: "Memilih opsi yang hanya mengulang fakta dari premis atau memuji kebijakan secara normatif tanpa menguji sebab-akibat.",
          correctApproach: "Temukan celah asumsi paling lemah dari klaim penulis, lalu pilih fakta baru yang menutup celah atau menyingkirkan faktor pesaing.",
          reason: "Penguat terbaik meningkatkan probabilitas kebenaran klaim secara langsung, bukan sekadar relevan topiknya.",
        },
        examples: [
          {
            sourceBadge: "Latihan HOTS 2026 · Memperkuat Argumen",
            timeTargetSec: 45,
            problem:
              "Pemerintah daerah mewajibkan jam belajar malam tanpa gawai di 12 asrama pelajar mulai semester ini. Tiga bulan berselang, nilai rata-rata literasi pelajar asrama naik 14 persen. Pihak pengelola menyimpulkan bahwa pembatasan gawai pada malam hari adalah penyebab langsung lonjakan skor literasi tersebut.\nManakah pernyataan berikut yang PALING MEMPERKUAT simpulan pihak pengelola?",
            options: [
              {
                id: "A",
                text: "Sebagian besar pelajar asrama menyukai suasana belajar malam yang lebih tenang.",
                isCorrect: false,
                trapReason: "Membahas kenyamanan subjektif, tidak membuktikan bahwa gawai memang penyebab kenaikan literasi.",
              },
              {
                id: "B",
                text: "Pada periode yang sama, 12 asrama pembanding dengan kurikulum dan tutor identik yang tidak membatasi gawai tidak mengalami kenaikan skor literasi.",
                isCorrect: true,
              },
              {
                id: "C",
                text: "Biaya pengadaan buku cetak di perpustakaan asrama meningkat selama tiga bulan terakhir.",
                isCorrect: false,
                trapReason: "Justru berpotensi menjadi faktor perancu/pelemah karena ada intervensi tambahan berupa buku baru.",
              },
              {
                id: "D",
                text: "Angka kelulusan pelajar asrama lima tahun lalu pernah mencapai titik tertinggi nasional.",
                isCorrect: false,
                trapReason: "Fakta historis lama di luar periode pengukuran tidak relevan memverifikasi kebijakan saat ini.",
              },
              {
                id: "E",
                text: "Seluruh pengasuh asrama telah menandatangani pakta integritas pengawasan jam malam.",
                isCorrect: false,
                trapReason: "Hanya menjelaskan kepatuhan administratif pengawas, bukan menyingkirkan faktor lain penentu skor.",
              },
            ],
            steps: [
              "Identifikasi Premis: kebijakan pembatasan gawai diikuti kenaikan skor 14%.",
              "Identifikasi Asumsi Jembatan: tidak ada faktor lain (kurikulum, tutor, waktu) yang memicu lonjakan tersebut.",
              "Opsi B menghadirkan **kelompok kontrol identik** tanpa pembatasan gawai yang hasilnya stagnan → mengisolasi pembatasan gawai sebagai pemicu utama!",
            ],
            answer: "`Opsi B` (Asrama kontrol identik tanpa pembatasan gawai tidak naik skornya)",
            shortcutNote: "Kelompok kontrol yang identik selain variabel X = penguat kausal nomor satu!",
          },
        ],
        commonPitfall: "Memilih opsi yang bernada positif mendukung ide utama padahal gagal membuktikan hubungan kausalnya.",
      },
      {
        stepNumber: "04",
        title: "Menentukan Pernyataan yang Paling Memperlemah Argumen",
        explanation:
          "Pada soal **Memperlemah Argumen**, kita tidak menyangkal data yang sudah terjadi di teks, melainkan membuktikan bahwa kesimpulan yang ditarik penulis itu **terburu-buru** karena adanya variabel perancu tersembunyi, bias sampel, atau sebab-akibat terbalik.",
        formula: "Memperlemah (-): `Munculkan Variabel Pengganggu Z` | `Buktikan Sampel Tidak Mewakili / Arah Terbalik`",
        contrastive: {
          incorrectApproach: "Mencari opsi yang bertentangan langsung dengan fakta angka pada soal (misal menyangkal data yang tertulis).",
          correctApproach: "Terima fakta soal apa adanya, lalu pilih pernyataan baru yang membuat loncatan menuju kesimpulan menjadi rapuh atau meragukan.",
          reason: "Dalam penalaran kritis BKN, fakta soal dianggap benar; yang diuji ialah sah tidaknya kesimpulan.",
        },
        examples: [
          {
            sourceBadge: "Latihan HOTS 2026 · Memperlemah Argumen",
            timeTargetSec: 45,
            problem:
              "Survei kepuasan daring yang disebarkan melalui tautan aplikasi pajak daerah mencatat 88 persen responden menyatakan puas atas kecepatan layanan digital. Kepala dinas menyimpulkan bahwa mayoritas seluruh wajib pajak di wilayah tersebut tidak mengalami hambatan teknis dalam melapor pajak secara daring.\nPernyataan manakah yang PALING MEMPERLEMAH simpulan kepala dinas?",
            options: [
              {
                id: "A",
                text: "Aplikasi pajak daerah telah meraih penghargaan inovasi pelayanan publik tingkat provinsi.",
                isCorrect: false,
                trapReason: "Mendukung reputasi aplikasi sehingga cenderung memperkuat, bukan melemahkan.",
              },
              {
                id: "B",
                text: "Tautan survei hanya muncul otomatis setelah pengguna berhasil menuntaskan transaksi daring tanpa error, sehingga warga yang gagal login atau terhambat jaringan tidak tercakup.",
                isCorrect: true,
              },
              {
                id: "C",
                text: "Sekitar 12 persen responden aplikasi menyampaikan saran penambahan fitur cetak ulang bukti bayar.",
                isCorrect: false,
                trapReason: "Sudah tersirat dari angka 88% puas (sisa 12% kurang puas), tidak meruntuhkan representasi sampel.",
              },
              {
                id: "D",
                text: "Petugas loket fisik tetap melayani wajib pajak lansia setiap hari kerja hingga pukul 15.00.",
                isCorrect: false,
                trapReason: "Tidak menguji validitas kesimpulan terkait hambatan layanan daring.",
              },
              {
                id: "E",
                text: "Anggaran pemeliharaan server aplikasi pajak tahun ini naik sebesar 10 persen.",
                isCorrect: false,
                trapReason: "Tidak relevan dengan bias responden atau ada tidaknya hambatan teknis pengguna.",
              },
            ],
            steps: [
              "Premis: 88% pengisi survei di dalam aplikasi puas. Klaim: mayoritas SELURUH wajib pajak bebas hambatan teknis.",
              "Celah Logika (Bias Seleksi / Survivorship Bias): hanya orang yang sukses menembus aplikasi yang melihat survei!",
              "Opsi B membongkar bias sampel fatal tersebut sehingga klaim tentang seluruh populasi wajib pajak langsung gugur.",
            ],
            answer: "`Opsi B` (Survei hanya menjangkau pengguna yang sukses transaksi tanpa kendala teknis)",
            shortcutNote: "Bias sampel & faktor perancu adalah senjata tercepat mematahkan generalisasi!",
          },
        ],
        commonPitfall: "Terkecoh opsi pengalih yang membahas persentase pelengkap (100% - 88% = 12%) alih-alih menyerang celah metodologi argumen.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Baca Linear",
      basic: "Baca paragraf atau tabel berkali-kali lalu perkirakan mana kalimat yang paling nyambung.",
      standardLabel: "Cara Matriks Kontrol",
      standard: "Untuk induktif tabel, bandingkan pasangan 1-faktor; untuk argumen, uraikan Premis → Jembatan → Klaim.",
      shortcutLabel: "Trik 25 Detik",
      shortcut: "Induktif: coret kata mutlak + cek kontrol. Argumen: cari bias sampel/penyebab lain Z!",
      analysis: "Memisahkan modul Induktif & Evaluasi Argumen mengasah intuisi kausal dan probabilistik yang menjadi ruh TIU Verbal 2026.",
    },
    decisionTree: [
      {
        step: "Klasifikasikan Soal",
        question: "Apa jenis pertanyaan pada soal verbal non-silogisme ini?",
        branches: [
          { condition: "Minta simpulan tabel/sampel", outcome: "Mode Induktif", rule: "Pilih simpulan probabilistik terukur paling dekat ke fakta." },
          { condition: "Tanya Memperkuat / Memperlemah", outcome: "Mode Evaluasi Argumen", rule: "Bidik Asumsi Jembatan: kontrol identik (+) atau bias/faktor Z (-)." },
        ],
      },
      {
        step: "Uji Filter Kata Kunci",
        question: "Apakah terdapat kata bermuatan mutlak atau angka baru di luar teks?",
        branches: [
          { condition: "Memuat 'pasti/selalu/100%' pada Induktif", outcome: "Langsung Coret (Jebakan)", rule: "Sampel empiris hanya mendukung pernyataan terukur seperti 'cenderung'." },
          { condition: "Menyentuh asumsi jembatan penyebab", outcome: "Kandidat Terkuat", rule: "Uji apakah bukti menutup variabel pesaing (+) atau membuka celah bias (-)." },
        ],
      },
    ],
    examBridge: {
      cpnsApplication: "Menutup kebutuhan soal baru TIU Verbal 2026: Penalaran Induktif serta Memperkuat & Memperlemah Argumen.",
      bumnApplication: "Identik dengan bagian Verbal Critical Reasoning pada TKD & tes perusahaan BUMN.",
      lpdpScoringImpact: "Kuasai langsung subtes Critical & Analytical Verbal TBS LPDP tanpa adaptasi ulang.",
    },
    questions: [
      {
        id: "m31-q1",
        difficulty: "Dasar",
        question: "Dari 60 UKM binaan yang menerapkan pembukuan digital, 54 UKM mengalami peningkatan ketepatan waktu laporan keuangan. Simpulan induktif yang paling kuat adalah...",
        options: [
          "Penerapan pembukuan digital cenderung membantu meningkatkan ketepatan waktu laporan keuangan UKM",
          "Setiap UKM di Indonesia pasti tepat waktu melaporkan keuangan jika memakai pembukuan digital",
          "UKM yang tidak memakai pembukuan digital selalu bangkrut dalam setahun",
          "Omzet seluruh UKM binaan meningkat dua kali lipat setelah memakai pembukuan digital",
        ],
        correctAnswer: "Penerapan pembukuan digital cenderung membantu meningkatkan ketepatan waktu laporan keuangan UKM",
        ruleReference: "Generalisasi Induktif Terukur",
        explanation: "54 dari 60 mendukung kecenderungan kuat tanpa membuat klaim mutlak 100% maupun menyebut omzet yang tidak ada di teks.",
      },
      {
        id: "m31-q2",
        difficulty: "Menengah",
        question: "Puskesmas Mawar menambah 2 loket farmasi sehingga waktu tunggu obat turun dari 35 menit menjadi 18 menit. Untuk MEMPERKUAT simpulan bahwa penambahan loket adalah pemicu utamanya, bukti terbaik adalah...",
        options: [
          "Puskesmas Melati dengan beban pasien sama yang tidak menambah loket tetap memiliki waktu tunggu sekitar 35 menit",
          "Gedung Puskesmas Mawar baru saja dicat ulang agar pasien merasa lebih nyaman",
          "Pasien di Puskesmas Mawar kebanyakan datang antara pukul 08.00 sampai 10.00 pagi",
          "Harga obat generik di seluruh daerah tidak mengalami perubahan tahun ini",
        ],
        correctAnswer: "Puskesmas Melati dengan beban pasien sama yang tidak menambah loket tetap memiliki waktu tunggu sekitar 35 menit",
        ruleReference: "Penguat Kelompok Kontrol Identik",
        explanation: "Adanya pembanding dengan beban sama tanpa perubahan loket menunjukkan tidak ada faktor eksternal umum lain.",
      },
      {
        id: "m31-q3",
        difficulty: "Menengah",
        question: "Kota K menaikkan tarif parkir pusat kota sebesar 50%, lalu jumlah kunjungan mal turun 20%. Manakah pernyataan yang PALING MEMPERLEMAH klaim bahwa kenaikan tarif parkir menyebabkan penurunan kunjungan mal?",
        options: [
          "Sebulan yang sama bertepatan dengan renovasi total akses jalan utama menuju pusat kota sehingga warga menghindari area tersebut",
          "Pendapatan retribusi parkir di pinggiran kota mengalami kenaikan kecil",
          "Sebagian pengunjung mal menggunakan layanan transportasi daring",
          "Tarif parkir di Kota L lebih murah dibandingkan Kota K",
        ],
        correctAnswer: "Sebulan yang sama bertepatan dengan renovasi total akses jalan utama menuju pusat kota sehingga warga menghindari area tersebut",
        ruleReference: "Pelemah Faktor Pengganggu Alternatif",
        explanation: "Penutupan/renovasi akses jalan utama menghadirkan penyebab alternatif Z yang menjelaskan turunnya kunjungan mal.",
      },
      {
        id: "m31-q4",
        difficulty: "Lanjutan",
        question: "Laporan inspektorat menunjukkan: Unit berprosedur X & audit mingguan memotong cacat produk 70%, sedangkan Unit berprosedur X tanpa audit mingguan memotong cacat hanya 15%. Simpulan yang paling tepat adalah...",
        options: [
          "Kombinasi prosedur X bersama audit mingguan jauh lebih efektif menekan cacat daripada prosedur X sendirian",
          "Audit mingguan saja tanpa prosedur apa pun pasti menekan cacat 70%",
          "Prosedur X sama sekali tidak berguna dalam produksi unit",
          "Seluruh unit yang tidak diaudit akan mengalami kenaikan cacat 70%",
        ],
        correctAnswer: "Kombinasi prosedur X bersama audit mingguan jauh lebih efektif menekan cacat daripada prosedur X sendirian",
        ruleReference: "Isolasi Variabel Uji Komparatif",
        explanation: "Perbedaan 70% vs 15% saat prosedur X hadir di kedua kasus membuktikan peran krusial kombinasi bersama audit mingguan.",
      },
      {
        id: "m31-q5",
        difficulty: "Lanjutan",
        question: "Manakah ciri opsi yang HAMPIR PASTI SALAH pada soal Generalisasi Induktif TIU CPNS?",
        options: [
          "Memuat kata 'pasti/selalu/semua tanpa kecuali' atau memunculkan angka di luar data sampel",
          "Memakai kata pembatas probabilistik seperti 'cenderung' atau 'berpeluang'",
          "Membatasi simpulan hanya pada kelompok yang sebanding konteksnya dengan sampel",
          "Mengacu langsung pada variabel yang diuji pada tabel data soal",
        ],
        correctAnswer: "Memuat kata 'pasti/selalu/semua tanpa kecuali' atau memunculkan angka di luar data sampel",
        ruleReference: "Anti-Lompatan Asumsi Induktif",
        explanation: "Generalisasi induktif bersifat mendukung (probabilistik), sehingga klaim mutlak 100% hampir selalu menjadi pengecoh.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m31-e1",
        flawLocation: "Klaim kausal dari data korelasi tunggal",
        flawedWork: "Penjualan es krim dan angka tenggelam naik bersama tiap Juli → kesimpulan: makan es krim menyebabkan tenggelam.",
        correctedWork: "Keduanya dipicu oleh variabel perancu Z (suhu panas liburan musim panas); cari bukti Z untuk melemahkan argumen.",
        reason: "Korelasi antara X dan Y sering bersumber dari faktor ketiga Z yang menggerakkan keduanya sekaligus.",
      },
      {
        id: "m31-e2",
        flawLocation: "Generalisasi dari sampel bias seleksi",
        flawedWork: "95% pengisi formulir ulasan bintang-5 menyatakan sangat puas → pasti 95% seluruh pelanggan juga puas.",
        correctedWork: "Hanya pelanggan puas yang terdorong mengisi formulir tertentu; cek bagaimana cara sampel dijaring sebelum menyimpulkan populasi.",
        reason: "Sampel yang tersaring otomatis di ujung proses (survivorship bias) merusak keabsahan generalisasi ke populasi total.",
      },
    ],
  },
  {
    id: "mod-32-skd-tiu-analitis-urutan-jadwal",
    moduleNumber: 32,
    phaseNumber: 8,
    phaseName: PHASE8_NAME,
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 (#33,#54) + Peringkat & Rute 2026",
    tone: "c-sapphire",
    title: "TIU · Analitis: Urutan, Peringkat, Jadwal & Rute",
    subtitle:
      "Fokus pemetaan slot linear, antrean jadwal bersyarat (#33 & #54), pemeringkatan bertingkat, serta penentuan rute dan jalur terhubung.",
    levelBadge: "Fase 8 · TIU Verbal #3",
    estimatedMinutes: 20,
    linkedExerciseType: "Penalaran Analitis & Data",
    tags: ["skd", "tiu", "analitis", "urutan", "peringkat", "jadwal", "rute", "slot linear"],
    mentalModelIntro:
      "Subtes **Penalaran Analitis Urutan, Peringkat, Jadwal, dan Rute** mengandalkan satu keterampilan visual: mengubah paragraf aturan acak menjadi **diagram kotak berurutan (`1..N`) atau graf simpul (`A → B → C`)**.\n\nDengan memisahkan materi ini dari Meja Bundar dan Silogisme, Anda belajar mengeksekusi teknik **Tanam Jangkar Tetap Terlebih Dahulu**: pasang elemen berposisi mutlak (mis. *di slot 3*, *paling awal*), susun blok pasangan berdampingan (`[X-Y]`), lalu kunci syarat negatif (*tidak boleh bersebelahan*) untuk mengeliminasi opsi A-E di bawah 45 detik.",
    goldenRules: [
      "Gambar deretan slot bernomor **`[1] [2] [3] [4] [5] [6]`** sejak kalimat pertama soal Urutan atau Jadwal; jangan mencongak di kepala!",
      "Pasang aturan **posisi absolut** dulu (misal *'di slot 4'*), baru tempelkan **blok paket terikat** (misal *'A tepat sebelum B'* atau *'jarak 2 selisih'*).",
      "Pada soal **Peringkat**, ubah kalimat perbandingan menjadi rantai tanda **`>`** ke satu arah konsisten (`Juara > ... > Terendah`).",
      "Pada soal **Rute & Jalur**, gambar titik simpul dan panah arah (`1-arah` vs `2-arah`), lalu lacak jalur terpendek dengan menandai node yang boleh dilalui ulang atau tidak.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Peta Slot Linear & Blok Jarak Tetap (#33)",
        explanation:
          "Soal `#33` (urutan 6 kapal di dermaga) mendemonstrasikan bagaimana aturan blok jarak tetap (*antara D dan E ada tepat satu kapal lain* + syarat ujung/larangan posisi) menciutkan puluhan kombinasi menjadi satu konfigurasi sah tunggal.",
        diagram: {
          kind: "circular-seating",
          title: "Simulator Slot Linear vs Peta Kursi Analitis",
          caption: "Ubah ke mode Peta Slot Linear untuk memvisualisasikan strategi jangkar tetap dan blok kendala.",
        },
        formula: "Slot Linear: `Jangkar Absolut` + `Blok [X _ Y]` | Cek Syarat Negatif `∉ {ujung, bersebelahan}`",
        contrastive: {
          incorrectApproach: "Mencoba mengisi slot dari huruf A lalu B lalu C secara alfabetis tanpa memprioritaskan aturan paling kaku.",
          correctApproach: "Cari syarat paling membatasi terlebih dulu (posisi nomor tetap atau larangan kedua ujung + jarak tepat k slot).",
          reason: "Aturan paling ketat langsung memangkas 80% kemungkinan palsu sejak langkah pertama.",
        },
        examples: [PAKET1_TIU_EXAMPLES["#33"]],
        commonPitfall: "Mengira 'di antara A dan B ada satu slot' berarti A wajib selalu berada di kiri B (padahal bisa `A _ B` atau `B _ A` kecuali disebut 'sebelum').",
      },
      {
        stepNumber: "02",
        title: "Penjadwalan Berantai & Pergeseran Slot Waktu (#54)",
        explanation:
          "Pada soal antrean jadwal seperti `#54` (6 jadwal kereta), syarat relatif (*sebelum/sesudah*, *tepat setelah*, dan batas jeda waktu) sering mengunci sebagian slot dan meninggalkan maksimal dua cabang skenario yang mudah dicek pada opsi.",
        formula: "Jadwal Berantai: `Tulis Jam/Urutan 1..6` | `Kunci Blok Rapat [X → Y]` | `Uji 2 Cabang Sisa`",
        contrastive: {
          incorrectApproach: "Hanya mencari satu susunan sah lalu langsung mengira opsi lain yang berbeda pasti mustahil.",
          correctApproach: "Jika ada dua susunan sama-sama sah memenuhi semua premis, catat posisi yang WAJIB tetap dan mana yang bebas bertukar.",
          reason: "Pertanyaan jadwal sering menanyakan 'mana yang PASTI benar / TIDAK MUNGKIN terjadi' dari seluruh skenario sah.",
        },
        examples: [PAKET1_TIU_EXAMPLES["#54"]],
        commonPitfall: "Tertukar antara 'sebelum' (boleh selisih berapapun) dengan 'tepat sebelum' (harus bersebelahan n dan n+1).",
      },
      {
        stepNumber: "03",
        title: "Pemeringkatan Bertingkat & Selisih Skor/Umur",
        explanation:
          "Soal **Peringkat & Urutan Skor** menyusun hubungan komparatif (*lebih tinggi dari*, *di bawah*, *tepat satu tingkat*). Selalu seragamkan seluruh kalimat ke satu arah pertidaksamaan (`Tertinggi > ... > Terendah`) sebelum menggabungkan cabang.",
        formula: "Standardisasi Peringkat: `Ubah 'lebih rendah' → balik jadi '>'` | `Jarak Langkah: Δslot ≥ k`",
        contrastive: {
          incorrectApproach: "Menulis campuran simbol `<` dan `>` dari kalimat soal apa adanya sehingga urutan terbalik saat menggabung baris.",
          correctApproach: "Langsung balik semua fakta ke bentuk kiri-lebih-besar (`A > B`) dengan tanda kurung bila berurutan langsung.",
          reason: "Satu arah simbol membuat penggabungan rantai dan identifikasi posisi tengah langsung kasatmata.",
        },
        examples: [
          {
            sourceBadge: "Latihan HOTS 2026 · Peringkat & Skor",
            timeTargetSec: 45,
            problem:
              "Lima peserta seleksi jabatan (Rani, Sinta, Tari, Umar, Wawan) memperoleh skor total berbeda tanpa ada nilai seri:\n(1) Skor Tari lebih tinggi daripada Umar, tetapi lebih rendah daripada Wawan.\n(2) Skor Rani lebih tinggi daripada Wawan, tetapi bukan yang tertinggi.\n(3) Di antara Rani dan Umar terdapat tepat dua peserta lain.\nSiapakah peserta dengan skor tertinggi kedua dan peserta dengan skor paling rendah berturut-turut?",
            options: [
              {
                id: "A",
                text: "Rani dan Umar",
                isCorrect: true,
              },
              {
                id: "B",
                text: "Wawan dan Umar",
                isCorrect: false,
                trapReason: "Dari Premis (2), Rani > Wawan sehingga Wawan tidak mungkin tertinggi kedua.",
              },
              {
                id: "C",
                text: "Sinta dan Tari",
                isCorrect: false,
                trapReason: "Rani bukan tertinggi artinya Sinta lah juara 1, bukan Tari terendah.",
              },
              {
                id: "D",
                text: "Rani dan Tari",
                isCorrect: false,
                trapReason: "Dari Premis (1), Tari > Umar sehingga Tari tidak bisa menempati posisi terendah.",
              },
              {
                id: "E",
                text: "Wawan dan Sinta",
                isCorrect: false,
                trapReason: "Bertentangan dengan Premis (2) yang memaksa Sinta menjadi juara tertinggi (slot 1).",
              },
            ],
            steps: [
              "Dari (1): `Wawan > Tari > Umar`.",
              "Dari (2): `Rani > Wawan` dan Rani bukan #1 → slot #1 wajib sisa kandidat (`Sinta`), karena seluruh peserta lain berada di bawah Rani.",
              "Rantai lengkap: `Sinta (#1) > Rani (#2) > Wawan (#3) > Tari (#4) > Umar (#5)`. Syarat (3) terpenuhi (Wawan & Tari berada di antara Rani dan Umar).",
            ],
            answer: "`Opsi A` (Rani dan Umar)",
            shortcutNote: "Rani di atas rantai Wawan > Tari > Umar tetapi bukan #1 otomatis memaksa Sinta #1!",
          },
        ],
        commonPitfall: "Kurang teliti membaca syarat 'bukan yang tertinggi' yang sebenarnya mengunci posisi #1 milik peserta tersisa.",
      },
      {
        stepNumber: "04",
        title: "Analisis Rute, Jalur Transit & Arah Panah",
        explanation:
          "Soal **Rute & Jalur** menguji kemampuan menelusuri simpul kota/gedung dengan jalur satu arah vs dua arah. Gambar simpul huruf besar melingkar, pakai panah tunggal untuk satu arah dan panah berkepala ganda untuk dua arah.",
        formula: "Graf Rute: `Panah → (1 Arah)` vs `↔ (2 Arah)` | `Catat Jumlah Transit & Node Terlarang`",
        contrastive: {
          incorrectApproach: "Menganggap jalan dari A ke B selalu bisa dilewati balik dari B ke A tanpa mengecek keterangan satu arah.",
          correctApproach: "Beri tanda panah tegas pada sketsa mini dan coret simpul yang terblokir atau melebihi batas transit.",
          reason: "Kesalahan terfatal di soal rute adalah melewati jalur searah dalam arah mundur.",
        },
        examples: [
          {
            sourceBadge: "Latihan HOTS 2026 · Jaringan Rute & Jalur",
            timeTargetSec: 45,
            problem:
              "Jaringan bus pengumpan melayani 5 halte (P, Q, R, S, T) dengan rute berikut:\n- Jalur dua arah: P ↔ Q dan R ↔ T.\n- Jalur satu arah saja: Q → R, R → S, S → P, dan Q → T.\nSeorang penumpang berangkat dari Halte S menuju Halte T dengan syarat maksimal melalui 3 perjalanan (segmen rute) dan tidak boleh melewati Halte R. Rute manakah yang memenuhi seluruh syarat?",
            options: [
              {
                id: "A",
                text: "S → P → Q → T",
                isCorrect: true,
              },
              {
                id: "B",
                text: "S → P → Q → R → T",
                isCorrect: false,
                trapReason: "Melanggar dua syarat sekaligus: melewati Halte R dan memakai 4 perjalanan (> 3 segmen).",
              },
              {
                id: "C",
                text: "S → R → T",
                isCorrect: false,
                trapReason: "Selain melewati Halte R yang dilarang, rute R → S bersifat satu arah (tidak bisa S → R).",
              },
              {
                id: "D",
                text: "S → Q → T",
                isCorrect: false,
                trapReason: "Tidak ada jalur langsung dari Halte S menuju Halte Q.",
              },
              {
                id: "E",
                text: "S → P → T",
                isCorrect: false,
                trapReason: "Tidak ada jalur langsung antara Halte P dan Halte T.",
              },
            ],
            steps: [
              "Dari `S`, satu-satunya jalur keluar adalah panah searah `S → P` (karena `R → S` juga searah masuk dan R dilarang).",
              "Dari `P`, jalur dua arah hanya menghubungkan ke `Q` (`P → Q`).",
              "Dari `Q`, hindari `R` yang dilarang → ambil jalur searah `Q → T`. Total: `S → P → Q → T` (3 segmen, sah!).",
            ],
            answer: "`Opsi A` (S → P → Q → T)",
            shortcutNote: "Mulai dari simpul awal S: periksa panah keluar yang legal dulu untuk memangkas opsi tak berdasar!",
          },
        ],
        commonPitfall: "Melewati jalur searah berlawanan arus saat melihat huruf dua simpul tampak berdekatan di teks.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Mencoba Opsi",
      basic: "Ambil setiap opsi A-E satu per satu lalu uji terhadap semua kalimat soal.",
      standardLabel: "Cara Sketsa Slot / Graf",
      standard: "Gambar kotak 1..N untuk urutan/jadwal, atau graf panah untuk rute, baru baca kesimpulan.",
      shortcutLabel: "Trik 20 Detik",
      shortcut: "Eliminasi opsi memakai syarat paling mutlak dulu (posisi tetap / larangan arah).",
      analysis: "Sketsa 10 detik mencegah keharusan membaca ulang paragraf syarat berkali-kali saat mengecek 5 opsi.",
    },
    decisionTree: [
      {
        step: "Pilih Bentuk Visual",
        question: "Apa struktur ruang masalah pada soal analitis ini?",
        branches: [
          { condition: "Urutan / Peringkat / Jadwal", outcome: "Deretan Slot 1..N", rule: "Tanam jangkar absolut dulu, baru blok pasangan terikat." },
          { condition: "Rute / Jalur / Transit", outcome: "Graf Simpul Berarah", rule: "Bedakan panah 1-arah vs 2-arah sebelum melangkah dari titik awal." },
        ],
      },
      {
        step: "Tangani Skenario Bercabang",
        question: "Setelah seluruh syarat terpasang, masih adakah lebih dari 1 susunan sah?",
        branches: [
          { condition: "Hanya 1 susunan tunggal", outcome: "Kunci Slot Final", rule: "Jawab langsung pertanyaan posisi atau selisih urutan." },
          { condition: "Tersisa 2 cabang cermin", outcome: "Cek Syarat Tambahan Soal", rule: "Gunakan premis kondisi pada kalimat tanya penutup untuk memilih satu cabang." },
        ],
      },
    ],
    examBridge: {
      cpnsApplication: "Mengamankan seluruh soal TIU Verbal Analitis pola linear, peringkat, jadwal, dan rute 2026.",
      bumnApplication: "Dipakai intensif pada Diagram Reasoning & Scheduling TKD BUMN.",
      lpdpScoringImpact: "Meningkatkan kecepatan di blok Analytical Reasoning TBS LPDP.",
    },
    questions: [
      {
        id: "m32-q1",
        difficulty: "Dasar",
        question: "Lima buku (K, L, M, N, O) disusun dari kiri (1) ke kanan (5). M tepat di kiri O, K di posisi 1, dan N tidak di sebelah K. Jika O di posisi 4, urutan lengkap yang pasti benar adalah...",
        options: [
          "K, L, M, O, N",
          "K, M, L, O, N",
          "K, N, M, O, L",
          "K, L, N, O, M",
        ],
        correctAnswer: "K, L, M, O, N",
        ruleReference: "Slot Linear + Jangkar Tetap",
        explanation: "K=1, O=4, M tepat kiri O → M=3. N tidak boleh di sebelah K (posisi 2), jadi N=5 dan L=2.",
      },
      {
        id: "m32-q2",
        difficulty: "Menengah",
        question: "Skor Andi lebih tinggi dari Bima. Skor Candra tidak lebih tinggi dari Deni. Skor Bima sama dengan Deni. Urutan skor dari tertinggi adalah...",
        options: [
          "Andi > (Bima = Deni) >= Candra",
          "Candra > Andi > Bima > Deni",
          "Deni > Andi > Bima > Candra",
          "Andi > Candra > Bima > Deni",
        ],
        correctAnswer: "Andi > (Bima = Deni) >= Candra",
        ruleReference: "Standardisasi Peringkat Ketidaksamaan",
        explanation: "'Tidak lebih tinggi' berarti lebih rendah atau sama (`<=`). Maka Candra <= Deni = Bima < Andi.",
      },
      {
        id: "m32-q3",
        difficulty: "Menengah",
        question: "Rute searah tersedia: A → B, B → C, C → A, dan B → D. Dari simpul C ke simpul D tanpa mengulang halte, lintasan sah adalah...",
        options: [
          "C → A → B → D",
          "C → B → D",
          "C → D langsung",
          "C → A → D",
        ],
        correctAnswer: "C → A → B → D",
        ruleReference: "Graf Jalur Searah",
        explanation: "Dari C hanya bisa ke A (`C → A`), lalu A → B, lalu B → D. Tidak ada jalur B → C balik (`B → C` searah, bukan `C → B`).",
      },
      {
        id: "m32-q4",
        difficulty: "Lanjutan",
        question: "Lima jadwal wawancara (P, Q, R, S, T) berlangsung Senin-Jumat. Q lebih dulu dari T. R tepat sesudah S. Jika P pada Rabu dan R pada Selasa, siapakah yang bertugas hari Jumat?",
        options: [
          "T",
          "S",
          "Q",
          "R",
        ],
        correctAnswer: "T",
        ruleReference: "Jadwal Berantai + Blok Rapat",
        explanation: "R=Selasa & R tepat sesudah S → S=Senin, P=Rabu. Sisa Kamis & Jumat untuk Q & T dengan Q < T → Q=Kamis, T=Jumat.",
      },
      {
        id: "m32-q5",
        difficulty: "Lanjutan",
        question: "Dalam soal urutan, manakah jenis syarat yang wajib dikunci PERTAMA kali di sketsa?",
        options: [
          "Syarat posisi mutlak ('di slot 3') dan blok bersebelahan tetap",
          "Syarat urutan alfabet nama peserta",
          "Syarat yang hanya membandingkan dua nama paling akhir",
          "Syarat negatif paling longgar ('tidak di nomor 1')",
        ],
        correctAnswer: "Syarat posisi mutlak ('di slot 3') dan blok bersebelahan tetap",
        ruleReference: "Prioritas Jangkar Analitis",
        explanation: "Jangkar absolut langsung mengunci koordinat tetap sehingga cabang kombinasi menyusut drastis.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m32-e1",
        flawLocation: "Arti 'antara A dan B ada 1 orang'",
        flawedWork: "Menggambar hanya formasi `A _ B` tanpa memeriksa kemungkinan cermin `B _ A`.",
        correctedWork: "Catat dua kemungkinan simetris `A _ B` maupun `B _ A` selama tidak ada kata 'sebelum' atau 'di kiri'.",
        reason: "Mengabaikan permutasi balik `B _ A` sering memicu kesalahan fatal pada soal 'yang mungkin benar'.",
      },
      {
        id: "m32-e2",
        flawLocation: "Jalur satu arah pada rute",
        flawedWork: "Diketahui `Q → R` (searah), lalu memilih lintasan `R → Q → T`.",
        correctedWork: "Cek tanda panah satu arah vs dua arah di peta graf; rute `Q → R` dilarang ditempuh mundur `R → Q`.",
        reason: "Hanya jalur berlabel dua arah (`↔`) yang sah dilewati bolak-balik.",
      },
    ],
  },
  {
    id: "mod-33-skd-tiu-analitis-bundar-kategori",
    moduleNumber: 33,
    phaseNumber: 8,
    phaseName: PHASE8_NAME,
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 (#36,#51) + Distribusi & Kategori 2026",
    tone: "c-sapphire",
    title: "TIU · Analitis: Meja Bundar & Distribusi Kategori",
    subtitle:
      "Fokus khusus susunan melingkar (Meja Bundar #36 & #51), pengelompokan tim, serta pemetaan tabel distribusi kategori bersyarat.",
    levelBadge: "Fase 8 · TIU Verbal #4",
    estimatedMinutes: 20,
    linkedExerciseType: "Penalaran Analitis & Data",
    tags: ["skd", "tiu", "analitis", "meja bundar", "distribusi", "kategori", "susunan posisi"],
    mentalModelIntro:
      "Berbeda dengan urutan garis lurus, soal **Meja Bundar** (`#36`, `#51`) memiliki simetri putar (tidak punya ujung kiri/kanan) dan **Distribusi Kategori** menuntut pembagian grup berkuota dengan syarat pasangan/pantangan.\n\nDengan aturan praktis: tanam simpul **jangkar di jam 12 (kursi 1)** pada meja bundar agar pasangan berhadapan langsung terbaca pada diameter (`1 ↔ 4` untuk 6 kursi), selalu ingat semua orang menghadap pusat meja (kanan = berlawanan jarum jam), serta pakai **matriks centang/silang** untuk soal Distribusi Kategori!",
    goldenRules: [
      "Pada **Meja Bundar `n` genap**, posisi **tepat berhadapan** berjarak `n/2` kursi (untuk `6` kursi: `1↔4, 2↔5, 3↔6`; untuk `8` kursi: `1↔5`, dst.).",
      "Karena semua peserta **menghadap pusat meja**, arah **kanan = berlawanan jarum jam**, dan **kiri = searah jarum jam**.",
      "Untuk soal **Distribusi & Kategori** (`misal 6 orang dibagi ke 3 divisi`), tulis kolom kategori di atas, lalu kunci pasangan wajib `[A=B]` dan pantangan `[C != D]`.",
      "Jika tersisa **2 cabang cermin simetris** pada meja bundar, jadikan posisi satu nama tambahan sebagai pemutus kanan vs kiri.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Simetri Meja Bundar 6 Kursi & Diameter Berhadapan (#36)",
        explanation:
          "Soal `#36` (6 dokter spesialis di meja bundar) menunjukkan bagaimana menempatkan jangkar pertama di posisi puncak (jam 12) dan pasangan berhadapan di jam 6 langsung memotong setengah ruang ketidakpastian sebelum menanam syarat kiri/kanan.",
        diagram: {
          kind: "circular-seating",
          title: "Simulator Meja Bundar 6 Kursi & Arah Kiri-Kanan",
          caption: "Klik kursi pada lingkaran jam 12..6 untuk menguji siapa di kanan, kiri, dan tepat berhadapan.",
        },
        formula: "Meja Bundar `N=6`: `Hadapan = (Posisi +- 3)` | `Hadap Pusat: Kanan = CCW, Kiri = CW`",
        contrastive: {
          incorrectApproach: "Menggambar meja datar atau bingung menentukan sebelah kiri/kanan karena membayangkan dari sudut pandang pembaca kertas.",
          correctApproach: "Putar kepala secara mental menghadap ke tengah lingkaran (arah ke dalam pusat): tangan kanan bergerak berlawanan jarum jam.",
          reason: "Kesalahan terbalik kiri vs kanan saat menggambar kursi di setengah lingkaran bawah adalah jebakan nomor 1 di soal meja bundar.",
        },
        examples: [PAKET1_TIU_EXAMPLES["#36"]],
        commonPitfall: "Mengira posisi kiri kursi di bagian bawah lingkaran sama arahnya dengan kiri kursi di bagian atas (padahal berlawanan di layar!).",
      },
      {
        stepNumber: "02",
        title: "Meja Bundar dengan Jarak & Larangan Bersebelahan (#51)",
        explanation:
          "Soal `#51` (6 delegasi melingkar) menambahkan syarat larangan bersebelahan dan posisi relatif beberapa langkah. Saat sebuah blok menempati sisi kanan/kiri jangkar, langsung tandai dua slot kiri-kanan pihak terlarang dengan tanda silang (`X`).",
        formula: "Filter Larangan Bundar: `Kunci Blok Wajib [A - B]` | `Tandai Silang [X] Kursi Apit Lawan`",
        contrastive: {
          incorrectApproach: "Menaruh semua nama secara coba-coba tanpa menandai kursi yang dilarang ditempati pihak tertentu.",
          correctApproach: "Cek kursi sisa paling terjepit (misal diapit dua larangan) karena biasanya langsung memaksa hanya 1 penghuni sah.",
          reason: "Slot berlarangan ganda bertindak sebagai jangkar tidak langsung yang menyudutkan pilihan.",
        },
        examples: [PAKET1_TIU_EXAMPLES["#51"]],
        commonPitfall: "Lupa memeriksa apakah sisa nama di slot terakhir melanggar syarat 'tidak boleh berhadapan'.",
      },
      {
        stepNumber: "03",
        title: "Matriks Distribusi Kategori & Kuota Grup",
        explanation:
          "Pada soal **Distribusi & Kategori**, beberapa objek/pegawai harus dialokasikan ke 2 atau 3 kelompok dengan kuota tertentu, syarat menyatu (`X = Y`), dan syarat berpisah (`Z != W`). Matriks grid kolom menjamin zero duplikasi.",
        formula: "Distribusi Grup: `Total Kuota Wajib` + `Blok Wajib Satu Grup [X+Y]` + `Pantangan [Z | W]`",
        contrastive: {
          incorrectApproach: "Menulis pembagian grup secara acak dalam kalimat sehingga satu orang terhitung dua kali atau kuota grup melenceng.",
          correctApproach: "Buat header kolom grup beserta kuota slotnya `[Grup 1 (2)] [Grup 2 (2)] [Grup 3 (2)]`, taruh pasangan terbesar dahulu.",
          reason: "Pasangan terikat berukuran 2 mengisi langsung seluruh slot grup berkuota 2 atau membatasi grup lain.",
        },
        examples: [
          {
            sourceBadge: "Latihan HOTS 2026 · Distribusi Tim & Divisi",
            timeTargetSec: 45,
            problem:
              "Enam analis kebijakan (Fajar, Gita, Hadi, Intan, Jaka, Kartika) ditugaskan ke tepat dua unit kerja: Unit A (kapasitas 3 orang) dan Unit B (kapasitas 3 orang) dengan syarat:\n(1) Fajar dan Gita wajib berada di unit yang sama.\n(2) Hadi dan Jaka tidak boleh berada dalam satu unit yang sama.\n(3) Jika Intan masuk Unit A, maka Jaka wajib masuk Unit B.\nApabila Intan ditempatkan di Unit A, siapa sajakah seluruh anggota Unit B yang pasti terbentuk?",
            options: [
              {
                id: "A",
                text: "Fajar, Gita, dan Jaka",
                isCorrect: true,
              },
              {
                id: "B",
                text: "Jaka, Kartika, dan Fajar",
                isCorrect: false,
                trapReason: "Memisahkan pasangan wajib Fajar dan Gita (melanggar Syarat 1).",
              },
              {
                id: "C",
                text: "Fajar, Gita, dan Hadi",
                isCorrect: false,
                trapReason: "Intan di A memaksa Jaka di B dan Hadi di A; selain itu Fajar-Gita di Unit B selalu bersama Jaka.",
              },
              {
                id: "D",
                text: "Intan, Hadi, dan Jaka",
                isCorrect: false,
                trapReason: "Kontradiksi dengan fakta Intan di Unit A sekaligus melanggar Syarat (2) Hadi != Jaka.",
              },
              {
                id: "E",
                text: "Hadi, Kartika, dan Gita",
                isCorrect: false,
                trapReason: "Memisahkan Fajar-Gita sekaligus melanggar posisi wajib Hadi di Unit A dan Jaka di Unit B.",
              },
            ],
            steps: [
              "Intan di Unit A → Syarat (3) memaksa `Jaka di Unit B`.",
              "Syarat (2): Hadi tidak boleh bersama Jaka → `Hadi wajib di Unit A`. Saat ini `Unit A = {Intan, Hadi, _}` (sisa 1 kursi) dan `Unit B = {Jaka, _, _}` (sisa 2 kursi).",
              "Syarat (1): pasangan wajib `Fajar + Gita` butuh 2 kursi dalam unit yang sama → otomatis menempati 2 kursi tersisa di **Unit B** (`Kartika` mengisi kursi terakhir Unit A).",
              "Susunan unik Unit B yang pasti terbentuk adalah `{Fajar, Gita, Jaka}` (`Opsi A`).",
            ],
            answer: "`Opsi A` (Fajar, Gita, dan Jaka)",
            shortcutNote: "Pasangan berdua `Fajar + Gita` otomatis masuk ke unit yang masih menyisakan >= 2 kursi kosong!",
          },
        ],
        commonPitfall: "Lupa memeriksa syarat kapasitas tersisa saat ingin memasukkan pasangan wajib berisi 2 orang sekaligus.",
      },
      {
        stepNumber: "04",
        title: "Kombinasi Syarat Bersyarat pada Logika Pernyataan Kategori",
        explanation:
          "Ketika soal kategori digabung dengan aturan **jika A dipilih, maka B ikut** (`A → B`), uji efek berantai terlebih dulu jika seorang anggota dilarang hadir (`~B → ~A`) sebelum mengisi sisa kategori.",
        formula: "Kategori Implikasi: `Jika P di Grup X → Q di Grup Y` | `Kontraposisi Langsung Coret Kandidat`",
        contrastive: {
          incorrectApproach: "Membiarkan kondisi bersyarat 'jika-maka' ke urutan pemeriksaan paling akhir.",
          correctApproach: "Aktifkan kondisi 'jika-maka' seketika apabila pemicunya ('apabila Intan...') disebutkan oleh pertanyaan soal.",
          reason: "Pertanyaan analitis sering memberikan pemicu spesifik tepat di kalimat tanya terakhir.",
        },
        examples: [
          {
            sourceBadge: "Latihan HOTS 2026 · Kombinasi Kategori Multi-Syarat",
            timeTargetSec: 45,
            problem:
              "Dari 5 calon narasumber (P, Q, R, S, T), akan dipilih tepat 3 orang untuk menjadi panelis dalam satu sesi:\n(1) Jika P dipilih, maka Q harus dipilih.\n(2) R dan S tidak dapat dipilih bersama-sama dalam sesi yang sama.\n(3) T hanya bersedia dipilih apabila S juga ikut dipilih (`T → S`).\nJika panitia memastikan T hadir sebagai salah satu dari 3 panelis, siapakah kombinasi 3 panelis yang PASTI terbentuk?",
            options: [
              {
                id: "A",
                text: "P, Q, dan T",
                isCorrect: false,
                trapReason: "Jika T hadir tanpa S, melanggar Syarat (3) `T → S`.",
              },
              {
                id: "B",
                text: "S, T, dan P",
                isCorrect: false,
                trapReason: "Jika P dipilih maka Q wajib ikut (Syarat 1), sehingga butuh 4 panelis padahal kuota hanya 3.",
              },
              {
                id: "C",
                text: "S, T, dan Q",
                isCorrect: true,
              },
              {
                id: "D",
                text: "S, T, dan R",
                isCorrect: false,
                trapReason: "R dan S dilarang tampil bersamaan dalam satu sesi (Syarat 2).",
              },
              {
                id: "E",
                text: "Q, R, dan T",
                isCorrect: false,
                trapReason: "Melanggar Syarat (3): kehadiran T menuntut S ikut terpilih.",
              },
            ],
            steps: [
              "Pemicu soal: `T dipilih` → Syarat (3) memaksa `S dipilih`. (Sudah 2 orang: `S, T`; tinggal 1 slot!).",
              "Syarat (2): karena `S` hadir, maka `R dilarang` (`~R`).",
              "Syarat (1): `P → Q`. Karena tersisa tepat `1 slot`, `P` mustahil dipilih (kalau P masuk, Q ikut → jadi 4 orang!).",
              "Jadi satu-satunya kandidat tersisa untuk mengisi slot ke-3 adalah `Q` → Panelis = `{S, T, Q}`!",
            ],
            answer: "`Opsi C` (S, T, dan Q)",
            shortcutNote: "Jika kuota tinggal 1 kursi, syarat berantai `P → Q` otomatis menutup pintu bagi `P` (hanya `Q` yang bisa masuk sendirian)!",
          },
        ],
        commonPitfall: "Mengira `P → Q` berarti `Q` pun tidak bisa masuk tanpa `P` (konvers salah!).",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Coba Opsi",
      basic: "Cek kesesuaian 5 opsi jawaban satu per satu terhadap semua larangan.",
      standardLabel: "Cara Sketsa Lingkaran & Grid",
      standard: "Gambar lingkaran 6-8 titik bernomor jam atau tabel grup berkuota dengan kunci implikasi.",
      shortcutLabel: "Trik 20 Detik",
      shortcut: "Cek pasangan berhadapan / larangan bersebelahan dan aturan kuota sisa untuk coret 3 opsi instan.",
      analysis: "Kombinasi sketsa lingkaran jam dan efek domino syarat implikasi memangkas waktu baca ulang secara drastis.",
    },
    decisionTree: [
      {
        step: "Identifikasi Pola Analitis Non-Linear",
        question: "Bentuk ruang penempatan mana yang diminta?",
        branches: [
          { condition: "Melingkar / Meja Bundar", outcome: "Gambar Jam 12-3-6-9", rule: "Gunakan jarak n/2 untuk berhadapan & CCW = Kanan saat hadap pusat." },
          { condition: "Pembagian Tim / Kategori", outcome: "Grid Kolom + Implikasi", rule: "Isi pemicu 'Jika X' dulu lalu cek benturan blok berdua terhadap sisa slot." },
        ],
      },
      {
        step: "Verifikasi Kuota & Pantangan",
        question: "Apakah pasangan wajib dan larangan sudah memenuhi kapasitas setiap unit?",
        branches: [
          { condition: "Sisa slot unit = 1 padahal ada syarat `P → Q`", outcome: "Coret P dari Sisa Slot", rule: "P butuh Q ikut masuk sehingga memakan 2 kursi; hanya Q yang sah masuk sendirian." },
          { condition: "Dua pihak dilarang berdampingan", outcome: "Tandai Kursi X", rule: "Kunci posisi terjepit yang hanya bisa diisi satu kandidat tersisa." },
        ],
      },
    ],
    examBridge: {
      cpnsApplication: "Menguasai seluruh varian Meja Bundar, Distribusi & Kategori pada kisi-kisi TIU Verbal 2026.",
      bumnApplication: "Langsung terpakai pada Group Allocation & Logical Grid TKD BUMN.",
      lpdpScoringImpact: "Menunjang soal multi-kondisi pada subtes Pemecahan Masalah TBS LPDP.",
    },
    questions: [
      {
        id: "m33-q1",
        difficulty: "Dasar",
        question: "Pada meja bundar 6 kursi bernomor searah jarum jam 1 sampai 6 (semua menghadap pusat meja), jika B duduk di kursi 2, siapa nomor kursi yang duduk TEPAT DI SEBELAH KANAN B?",
        options: [
          "Kursi 1",
          "Kursi 3",
          "Kursi 5",
          "Kursi 4",
        ],
        correctAnswer: "Kursi 1",
        ruleReference: "Arah Kanan Hadap Pusat = Berlawanan Jarum Jam",
        explanation: "Kursi 1..6 bernomor searah jarum jam. Menghadap ke tengah membuat tangan kanan mengarah berlawanan jarum jam: dari 2 mundur ke 1.",
      },
      {
        id: "m33-q2",
        difficulty: "Menengah",
        question: "Delapan peserta duduk melingkar merata di kursi 1..8 searah jarum jam. Peserta di kursi 3 berhadapan langsung dengan kursi nomor...",
        options: [
          "7",
          "6",
          "8",
          "1",
        ],
        correctAnswer: "7",
        ruleReference: "Pasangan Diameter Lingkaran N=8",
        explanation: "Untuk N = 8 genap, pasangan berhadapan selalu berselisih 8 / 2 = 4 kursi: 3 + 4 = 7.",
      },
      {
        id: "m33-q3",
        difficulty: "Menengah",
        question: "Empat orang (K, L, M, N) dipilih 2 orang untuk menjadi panitia. Jika K dipilih maka L tidak dipilih. Jika M tidak dipilih maka N dipilih. Jika K dan N sama-sama gagal masuk...",
        options: [
          "L dan M wajib menjadi pasangan yang terpilih",
          "L pasti gagal masuk bersama M",
          "Hanya M yang dapat dipilih dari 4 kandidat",
          "Panitia pasti berisi 3 orang sekaligus",
        ],
        correctAnswer: "L dan M wajib menjadi pasangan yang terpilih",
        ruleReference: "Eliminasi Kuota Kategori",
        explanation: "Dari 4 kandidat, bila K dan N tidak dipilih, tersisa tepat 2 kandidat (L dan M) untuk 2 kursi panitia (dan N gagal tidak memicu pelanggaran M).",
      },
      {
        id: "m33-q4",
        difficulty: "Lanjutan",
        question: "Jika syarat kategori berbunyi 'Jika A di Tim 1 maka B di Tim 2', dan diketahui B ada di Tim 1 (bukan Tim 2). Simpulan yang PASTI benar adalah...",
        options: [
          "A tidak berada di Tim 1",
          "A wajib berada di Tim 1 bersama B",
          "Tim 1 tidak boleh berisi orang lain",
          "B berpindah otomatis ke Tim 2",
        ],
        correctAnswer: "A tidak berada di Tim 1",
        ruleReference: "Kontraposisi Syarat Kategori",
        explanation: "(A ∈ T1) → (B ∈ T2). Karena faktanya B ∉ T2, Modus Tollens memastikan A ∉ T1.",
      },
      {
        id: "m33-q5",
        difficulty: "Lanjutan",
        question: "Dalam soal pemilihan 3 dari 5 kandidat, jika tersisa 1 slot dan ada aturan `X → Y`, status kandidat X adalah...",
        options: [
          "X mustahil dipilih karena akan memaksa Y ikut masuk dan melebihi kuota",
          "X dan Y sama-sama pasti terpilih bersama",
          "Y juga ikut dilarang dipilih sama sekali",
          "Kuota panitia otomatis bertambah menjadi 4",
        ],
        correctAnswer: "X mustahil dipilih karena akan memaksa Y ikut masuk dan melebihi kuota",
        ruleReference: "Kendala Implikasi + Batas Kuota",
        explanation: "Memilih X menarik Y sehingga makan 2 slot, padahal sisa slot hanya 1. Namun Y sendirian masih sah masuk!",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m33-e1",
        flawLocation: "Arah kiri vs kanan di meja bundar",
        flawedWork: "Mencari sebelah kanan kursi jam 6 dengan bergerak searah jarum jam ke kursi jam 7.",
        correctedWork: "Orang di kursi jam 6 menghadap ke pusat (ke atas), sehingga tangan kanannya menghadap ke jam 5 (berlawanan jarum jam).",
        reason: "Selalu bayangkan diri duduk menghadap titik pusat lingkaran: kanan = berlawanan jarum jam.",
      },
      {
        id: "m33-e2",
        flawLocation: "Salah kaprah kuota blok implisit (`P → Q`)",
        flawedWork: "Jika kuota tinggal 1 kursi dan ada syarat `P → Q`, mengira P dan Q sama-sama tidak bisa dipilih.",
        correctedWork: "Hanya P yang gagal dipilih (karena P menarik Q). Q sendiri masih BISA dipilih mengisi 1 slot tanpa P!",
        reason: "Syarat `P → Q` hanya satu arah: Q boleh hadir tanpa P.",
      },
    ],
  },
];
