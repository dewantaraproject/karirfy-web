import type { LearningModule } from "../../types/modules";
import { PAKET1_TIU_EXAMPLES } from "./phase8Paket1Items";

const PHASE8_NAME = "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)";

export const PHASE8_FIGURAL_MODULES: LearningModule[] = [
  {
    id: "mod-40-skd-tiu-figural-matriks",
    moduleNumber: 40,
    phaseNumber: 8,
    phaseName: PHASE8_NAME,
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 4 SVG Matriks Figural",
    tone: "c-sapphire",
    title: "TIU · Figural Penalaran Matriks 3x3",
    subtitle:
      "Fokus penuh subtes baru SKD 2026 (menggantikan Ketidaksamaan): Matriks XOR (#55), penjumlahan figur (#58), Latin Square 3 atribut (#61), dan hitung titik (#64).",
    levelBadge: "Fase 8 · TIU Figural #1",
    estimatedMinutes: 20,
    linkedExerciseType: "TIU Figural Spasial",
    tags: ["skd", "tiu", "figural", "matriks 3x3", "xor", "latin square", "spasial"],
    mentalModelIntro:
      "KepmenPANRB No. 674 Tahun 2026 mengganti *Figural Ketidaksamaan* menjadi **Penalaran Matriks 3x3**. Memisahkannya ke modul khusus memastikan Anda langsung mengenali 4 mesin aturan kisi 3x3 Paket 1 (`#55, #58, #61, #64`) lewat gambar SVG asli tanpa campur aduk dengan Serial atau Analogi!\n\nDengan protokol **Cek Baris 1 dalam 5 Detik**, Anda langsung membedakan apakah matriks memakai operasi **tumpang-tindih XOR**, **penjumlahan/selisih elemen**, atau **kelengkapan set 3 varian Latin Square**.",
    goldenRules: [
      "Jika kolom 1, 2, 3 pada baris 1 menampilkan garis yang sebagian hilang saat digabung → uji **Operasi XOR (`muncul 2x = hapus`)** (`#55`).",
      "Jika isi matriks berupa tiga jenis bangun berbeda beserta tiga pola isi berbeda di setiap baris → **Latin Square** (`#61`): cukup cari atribut yang absen di Baris 3!",
      "Jika jumlah lingkaran/garis hitam & putih berubah terpisah → **Hitung Terpisah (`Hitam = c1+c2`, `Putih = c1-c2`)** (`#64`).",
      "Selalu coret opsi pengecoh **berdasarkan 1 atribut terbesar** dahulu sebelum menghitung detail kecil.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Matriks 3x3 Operasi Tumpang-Tindih XOR (#55)",
        explanation:
          "Pada matriks XOR (`#55`), baris ketiga menuntut gabungan selektif antara Kolom 1 dan Kolom 2: elemen/ruas yang muncul di keduanya akan saling menghapus (OR eksklusif), sedangkan yang hanya ada di satu sel tetap bertahan.",
        diagram: {
          kind: "figural-matrix-3x3",
          title: "Simulator Matriks Figural 3x3: Baris, Kolom & XOR",
          caption: "Uji mode Rotasi Baris, Penjumlahan Kolom, dan Eliminasi XOR beserta checklist eliminasi 35 detik.",
        },
        formula: "Operasi XOR Visual: `Ada di C1 & C2 → Hilang` | `Ada di Tepat Satu Sel → Tampil di C3`",
        contrastive: {
          incorrectApproach: "Menjumlahkan seluruh ruas garis dari C1 + C2 secara mentah tanpa menghapus ruas yang bertumpuk sama.",
          correctApproach: "Pilih tepat 1 sudut atau diagonal pembeda di C1 & C2 Baris 1 untuk memverifikasi apakah ia hilang (XOR) atau bertahan (UNION).",
          reason: "Memeriksa 1 ruas kunci hanya butuh 3 detik untuk menggugurkan 3-4 opsi sekaligus.",
        },
        examples: [PAKET1_TIU_EXAMPLES["#55"]],
        commonPitfall: "Terkecoh memilih opsi UNION biasa padahal ruas yang sama harus terhapus di kolom ke-3.",
      },
      {
        stepNumber: "02",
        title: "Matriks Penjumlahan & Pengurangan Elemen (#58)",
        explanation:
          "Soal `#58` melatih deteksi perubahan jumlah komponen figur secara aditif dari kolom kiri ke kanan. Hitung angka simbol per sel (`1 → 2 → 3` atau `c1 + c2 = c3`) daripada menaksir luasan bentuk.",
        formula: "Aditif Simbol: `Hitung Jumlah Elemen Baris 1 & 2` | `Audit Konsistensi Sisi/Arah di C3`",
        contrastive: {
          incorrectApproach: "Melihat komposisi bentuk keseluruhan secara kabur sehingga salah hitung 1 elemen kecil.",
          correctApproach: "Tulis angka hitungan mini di baris 1 dan 2 (mis. `3, 2 → 5`), baru cocokkan atribut bentuknya di baris 3.",
          reason: "Mengubah visual menjadi angka kecil menghilangkan bias ilusi optik.",
        },
        examples: [PAKET1_TIU_EXAMPLES["#58"]],
        commonPitfall: "Lupa memeriksa orientasi/rotasi elemen setelah jumlah totalnya sudah sesuai.",
      },
      {
        stepNumber: "03",
        title: "Matriks Latin Square 3 Atribut (#61)",
        explanation:
          "Pada **Latin Square 3x3** (`#61`), setiap baris dan kolom wajib memuat tepat satu kali setiap varian bentuk luar, pola arsiran, dan simbol pusat. Cukup buat daftar 3 atribut yang masih kosong di Baris 3 & Kolom 3!",
        formula: "Latin Square: `Bangun Luar Unik (3)` + `Isi/Arsir Unik (3)` + `Inti Unik (3)` | `Cari Yang Absen di B3`",
        contrastive: {
          incorrectApproach: "Mencari aturan rotasi atau penjumlahan antar-kolom pada matriks yang semua bentuk luarnya berlainan.",
          correctApproach: "Begitu melihat 3 bangun berbeda di Baris 1, langsung aktifkan mode eliminasi set kelengkapan Latin Square.",
          reason: "Latin Square hampir selalu menjadi pembuka poin tercepat (< 25 detik) bila dikenali seketika.",
        },
        examples: [PAKET1_TIU_EXAMPLES["#61"]],
        commonPitfall: "Sudah tepat memilih bangun luarnya, tetapi lalai memeriksa simbol kecil di tengah figur.",
      },
      {
        stepNumber: "04",
        title: "Matriks Hitung Terpisah Hitam vs Putih & Audit 35 Detik (#64)",
        explanation:
          "Soal `#64` menampilkan dua jenis titik berlawanan (hitam vs putih). Jangan campur! Hitung aturan kolom hitam secara mandiri (`c1 + c2`), lalu aturan titik putih secara terpisah (`c1 - c2`), baru eliminasi opsi A-E dalam 35 detik.",
        formula: "Audit Terpisah: `Hitam (c1 +- c2)` | `Putih (c1 +- c2)` | `Eliminasi Bertahap 1 Atribut Sekaligus`",
        contrastive: {
          incorrectApproach: "Menjumlahkan total lingkaran tanpa memisahkan warna hitam dengan lingkaran putih berongga.",
          correctApproach: "Buat pasangan koordinat mini `(Hitam, Putih)` di setiap sel Baris 1 & 2 sampai ketemu dua aturan independen.",
          reason: "Dua atribut sering bergerak ke arah berlawanan (`satu naik, satu turun`).",
        },
        examples: [PAKET1_TIU_EXAMPLES["#64"]],
        commonPitfall: "Mengira kedua atribut selalu memakai operasi yang sama (sama-sama ditambah).",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Visual Utuh",
      basic: "Perhatikan seluruh gambar 8 kotak lalu kira-kira kotak ke-9 mana yang paling mirip dengan A-E.",
      standardLabel: "Cara Klasifikasi 3 Pola",
      standard: "Identifikasi apakah Baris 1 merupakan XOR, Hitung Elemen, atau Latin Square, lalu audit satu atribut dulu.",
      shortcutLabel: "Trik 25 Detik",
      shortcut: "Audit 1 atribut terbesar untuk coret 3 opsi instan, lalu konfirmasi lewat 1 atribut detail penentu.",
      analysis: "Memisahkan modul khusus Matriks 3x3 melatih pengenalan pola subtes baru 2026 tanpa gangguan soal serial atau analogi.",
    },
    decisionTree: [
      {
        step: "Pindai Baris 1 Matriks 3x3",
        question: "Apa ciri visual paling menonjol di 3 kotak pertama?",
        branches: [
          { condition: "3 bangun berbeda semua", outcome: "Latin Square", rule: "Daftar atribut luar, arsir, dan pusat yang belum muncul di Baris 3." },
          { condition: "Ruas/titik bertumpuk atau berubah jumlah", outcome: "XOR atau Hitung Simbol", rule: "Cek 1 ruas pembeda (XOR) atau hitung titik hitam/putih terpisah." },
        ],
      },
      {
        step: "Eliminasi Opsi Ganda",
        question: "Setelah pola Baris 1 terkonfirmasi identik pada Baris 2, bagaimana menyaring opsi A-E?",
        branches: [
          { condition: "Banyak varian bentuk luar/arsir", outcome: "Coret Bentuk Terbesar Dulu", rule: "Pilih bangun luar yang hilang dari Baris 3 untuk langsung membuang 3 opsi." },
          { condition: "Bentuk sama hanya beda titik/arah", outcome: "Uji Hitung & Arah Jarum", rule: "Verifikasi jumlah hitam-putih serta orientasi garis penanda." },
        ],
      },
    ],
    examBridge: {
      cpnsApplication: "Mengamankan soal subtes baru Penalaran Matriks 3x3 (pengganti Ketidaksamaan) di TIU Figural 2026.",
      bumnApplication: "Dipakai langsung di Matrix Spatial Reasoning TKD BUMN.",
      lpdpScoringImpact: "Melatih ketajaman deduksi pola visual kompleks.",
    },
    questions: [
      {
        id: "m40-q1",
        difficulty: "Dasar",
        question: "Pada matriks 3x3 beraturan XOR, sebuah garis horizontal muncul di Kolom 1 dan juga muncul di Kolom 2 pada posisi persis sama. Pada Kolom 3, garis tersebut akan...",
        options: [
          "Menghilang (tidak digambar karena muncul dua kali)",
          "Menjadi dua kali lebih tebal",
          "Berputar otomatis 90 derajat",
          "Digandakan ke kotak di bawahnya",
        ],
        correctAnswer: "Menghilang (tidak digambar karena muncul dua kali)",
        ruleReference: "Prinsip Eliminasi XOR Matriks",
        explanation: "Pada aturan XOR visual, elemen yang hadir pada dua sel sumber akan saling meniadakan di sel hasil.",
      },
      {
        id: "m40-q2",
        difficulty: "Dasar",
        question: "Di dalam matriks Latin Square 3x3, Baris 3 sudah berisi Segitiga (arsir penuh) dan Lingkaran (kosong). Jika Baris 1 & 2 memuat varian Segitiga, Lingkaran, Persegi serta isi Penuh, Kosong, Arsir Garis, maka sel ke-3 Baris 3 pasti berbentuk...",
        options: [
          "Persegi dengan isi Arsir Garis",
          "Persegi dengan isi Penuh",
          "Segitiga dengan isi Arsir Garis",
          "Lingkaran dengan isi Arsir Garis",
        ],
        correctAnswer: "Persegi dengan isi Arsir Garis",
        ruleReference: "Kelengkapan Unik Latin Square",
        explanation: "Atribut bentuk luar yang absen ialah Persegi, dan atribut isi yang absen ialah Arsir Garis.",
      },
      {
        id: "m40-q3",
        difficulty: "Menengah",
        question: "Matriks memiliki aturan terpisah: titik hitam = C1 + C2, titik putih = C1 - C2. Jika di Baris 3 sel C1 punya `(5 hitam, 6 putih)` dan sel C2 punya `(2 hitam, 4 putih)`, isi target `?` adalah...",
        options: [
          "7 titik hitam dan 2 titik putih",
          "3 titik hitam dan 10 titik putih",
          "7 titik hitam dan 10 titik putih",
          "3 titik hitam dan 2 titik putih",
        ],
        correctAnswer: "7 titik hitam dan 2 titik putih",
        ruleReference: "Aritmetika Visual Terpisah",
        explanation: "Hitam: 5 + 2 = 7. Putih: 6 - 4 = 2.",
      },
      {
        id: "m40-q4",
        difficulty: "Lanjutan",
        question: "Jika pada soal Matriks 3x3 keempat opsi tersisa sama-sama punya jumlah titik yang benar, langkah verifikasi tercepat berikutnya adalah...",
        options: [
          "Cek sudut rotasi atau posisi kuadran figur pada Baris 1 dan Baris 2",
          "Menghitung ulang jumlah titik sebanyak tiga kali",
          "Langsung memilih gambar pertama dengan bentuk paling simetris",
          "Mengabaikan Baris 1 dan menebak hanya dari Kolom 3",
        ],
        correctAnswer: "Cek sudut rotasi atau posisi kuadran figur pada Baris 1 dan Baris 2",
        ruleReference: "Audit Multi-Atribut Bertahap",
        explanation: "Soal TIU HOTS kerap memadukan 2 aturan (jumlah + rotasi); cek atribut kedua memecahkan hasil seri.",
      },
      {
        id: "m40-q5",
        difficulty: "Lanjutan",
        question: "Di Baris 1 dan 2 matriks rotasi, panah bergerak +90 derajat searah jarum jam per kolom ke kanan. Di Baris 3 sel pertama panah menunjuk ke Kiri (270 deg). Maka sel target `?` di Kolom 3 Baris 3 menunjuk ke...",
        options: [
          "Kanan (90 deg)",
          "Atas (0 deg)",
          "Bawah (180 deg)",
          "Kiri (270 deg)",
        ],
        correctAnswer: "Kanan (90 deg)",
        ruleReference: "Rotasi Matriks Baris +90 CW",
        explanation: "Kolom 1 = 270 deg (Kiri) → Kolom 2 = 0 deg (Atas) → Kolom 3 = 90 deg (Kanan).",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m40-e1",
        flawLocation: "Menggabungkan hitungan simbol berbeda di Matriks 3x3",
        flawedWork: "Menghitung total semua lingkaran hitam + putih menjadi `7` lalu bingung mencari pola `c1 + c2 = c3`.",
        correctedWork: "Pisahkan koordinat `(Hitam, Putih)`: hitam ikuti `c1 + c2`, putih ikuti `c1 - c2`.",
        reason: "Elemen hitam dan putih hampir selalu membawa aturan aritmetika yang berdiri sendiri.",
      },
      {
        id: "m40-e2",
        flawLocation: "Membaca pola secara acak antara baris dan kolom",
        flawedWork: "Menentukan aturan bangun luar dari baris horizontal lalu melompat membaca pola isi dari diagonal.",
        correctedWork: "Tetapkan sumbu pembacaan yang sama (Baris 1 → Baris 2 → Baris 3) atau cek konsistensi dua baris penuh.",
        reason: "Mengubah arah sumbu di tengah soal tanpa verifikasi menimbulkan aturan palsu.",
      },
    ],
  },
  {
    id: "mod-41-skd-tiu-figural-serial",
    moduleNumber: 41,
    phaseNumber: 8,
    phaseName: PHASE8_NAME,
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 4 SVG Figural Serial",
    tone: "c-sapphire",
    title: "TIU · Figural Serial & Lintasan Spasial",
    subtitle:
      "Fokus deret figur berurutan: serial 8-sektor bertingkat (#56), pergeseran & rotasi terpadu (#59), deret 2-larik selang-seling (#62), dan lintasan kisi 3x3 (#65).",
    levelBadge: "Fase 8 · TIU Figural #2",
    estimatedMinutes: 20,
    linkedExerciseType: "TIU Figural Spasial",
    tags: ["skd", "tiu", "figural", "serial", "deret gambar", "8 sektor", "2 larik", "lintasan"],
    mentalModelIntro:
      "Soal **Figural Serial** menampilkan empat atau lima kotak berurutan dan meminta gambar kelanjutan berikutnya (`#56, #59, #62, #65`). Tanpa memecah atributnya, mata cepat lelah menatap semua garis dan arsiran sekaligus.\n\nDengan aturan **Lacak 1 Penanda pada Satu Waktu**: ukur perubahan tepat satu objek (mis. jarum di grid 8-sektor naik `+1 → +2 → +3 → +4` atau dua lintasan terpisah pada kisi 3x3) dan gugurkan 3 pengecoh terlebih dahulu sebelum memeriksa warna isi!",
    goldenRules: [
      "Pada **deret 8-sektor** (`#56`), ubah posisi sudut menjadi **angka jam 1 sampai 8**, lalu baca deret angkanya (`+1, +2, +3, +4`).",
      "Bila Kotak 1 dan Kotak 2 terasa melompat ke dua keluarga bentuk berbeda (`#62`), aktifkan **mode Serial 2-Larik** (`Kotak 1 → 3 → 5`).",
      "Pada **lintasan 3 objek kisi 3x3** (`#65`), jangan gabungkan ketiganya! Lacak posisi objek A sendirian dari frame 1 sampai 4 untuk mencoret 3-4 opsi langsung.",
      "Audit perubahan atribut isi (**hitam / bergaris / putih**) terakhir hanya bila masih ada dua opsi bersaing.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Serial 8-Sektor Bertingkat (+1, +2, +3, +4) (#56)",
        explanation:
          "Pada `#56`, penunjuk bergerak melingkar mengikuti irama kenaikan langkah aritmetika bertingkat (`+1, +2, +3`, sehingga langkah menuju kotak tanya pasti `+4`). Beri nomor titik kompas `0..7` pada tiap frame!",
        diagram: {
          kind: "figural-serial-analogy",
          title: "Simulator Audit 4 Atribut Figural: Sisi, Rotasi, Orbit & Fill",
          caption: "Ubah tab atribut untuk melacak satu komponen per tahap secara disiplin.",
        },
        formula: "8-Sektor Jam: `Ubah Posisi → Indeks 0..7` | `Cek Beda Sudut (+1, +2, +3, +4 mod 8)`",
        contrastive: {
          incorrectApproach: "Mengira jarak langkah berputar selalu tetap konstan sehingga memilih langkah `+3` alih-alih `+4`.",
          correctApproach: "Tulis perbedaan sudut antar-frame di atas panah (`+45, +90, +135 → +180 deg`) sebelum memilih gambar.",
          reason: "Pola progresif `+1, +2, +3, +4` paling sering menjebak peserta yang berhenti mengecek pada frame ke-2.",
        },
        examples: [PAKET1_TIU_EXAMPLES["#56"]],
        commonPitfall: "Salah arah putar antara searah jarum jam (CW) dan berlawanan jarum jam (CCW).",
      },
      {
        stepNumber: "02",
        title: "Serial Rotasi Elemen & Pergeseran Terpadu (#59)",
        explanation:
          "Soal `#59` memadukan rotasi figur utama dan pergeseran elemen pendamping. Kunci elemen paling mudah dikenali arahnya (mis. ujung runcing atau posisi titik pojok) untuk membuang opsi arah terbalik.",
        formula: "Serial Gabungan: `Lacak Rotasi Figur Utama` | `Lacak Orbit Penanda Kecil Terpisah`",
        contrastive: {
          incorrectApproach: "Menyerah saat melihat tiga simbol bergerak serentak di dalam kotak.",
          correctApproach: "Pilih hanya satu simbol sudut, lacak posisinya di frame 1..4, dan langsung coret semua opsi salah posisi.",
          reason: "Memecah gabungan gerakan kompleks menjadi 1 pelacakan titik saja memotong beban kerja otak hingga 70%.",
        },
        examples: [PAKET1_TIU_EXAMPLES["#59"]],
        commonPitfall: "Tertukar antara rotasi elemen dan pencerminan figur pada langkah ganjil.",
      },
      {
        stepNumber: "03",
        title: "Serial 2-Larik Ganjil-Genap (#62)",
        explanation:
          "Pada `#62`, kotak `1 → 3 → 5` berbagi pola bentuk atau aturan rotasi sendiri, sementara kotak `2 → 4` berjalan pada trek independennya. Begitu frame 1 dan 2 terlihat tidak berlanjut mulus, langsung lompat ke indeks ganjil!",
        formula: "Serial 2-Larik: `Jika Kotak 5 Ditanya → Lacak HANYA Kotak 1 → 3 → 5` | `Abaikan Kotak 2 & 4`",
        contrastive: {
          incorrectApproach: "Memaksa mencari transformasi tunggal dari Kotak 1 ke Kotak 2 lalu ke Kotak 3.",
          correctApproach: "Bandingkan Kotak 1 dan Kotak 3 terlebih dulu; jika relasinya bersih dan konsisten, langsung ekstrapolasi ke Kotak 5.",
          reason: "Dua larik independen sangat sering dipakai mengecoh peserta yang terpaku perubahan berurutan.",
        },
        examples: [PAKET1_TIU_EXAMPLES["#62"]],
        commonPitfall: "Salah mengaplikasikan aturan perubahan dari Kotak 4 (larik genap) ke target Kotak 5 (larik ganjil).",
      },
      {
        stepNumber: "04",
        title: "Lintasan Multi-Objek pada Kisi 3x3 (#65)",
        explanation:
          "Soal `#65` menyajikan 3 objek berpindah di atas papan kisi `3x3`. Kuncinya: **beri kode baris-kolom `(1..9)`** untuk **Objek 1 saja**, temukan ke sel mana ia mendarat di frame target, lalu periksa Objek 2 hanya jika opsi masih > 1!",
        formula: "Kisi 3x3 Serial: `Track Objek-1 Saja (Frame 1→2→3→4)` | `Cek Benturan Tumpang-Tindih`",
        contrastive: {
          incorrectApproach: "Berusaha melacak arah jalan ketiga ikon (segitiga, lingkaran, bintang) sekaligus dari kotak ke kotak.",
          correctApproach: "Lacak 1 ikon dulu: hampir selalu 3 dari 5 opsi sudah langsung gugur akibat salah kotak pada ikon pertama.",
          reason: "Setiap pengecoh pada kisi 3x3 biasanya sengaja menggeser posisi minimal satu objek utama.",
        },
        examples: [PAKET1_TIU_EXAMPLES["#65"]],
        commonPitfall: "Lupa memperhitungkan pantulan arah atau lompatan pembungkus (*wrap-around*) di tepi kisi 3x3.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Baca Semua Simbol",
      basic: "Amati seluruh elemen di tiap frame dan gambar ulang proyeksi lengkapnya di kepala.",
      standardLabel: "Cara Pelacakan Satu Atribut",
      standard: "Pecah sudut menjadi sektor jam 0..7 atau indeks sel kisi 1..9, lalu verifikasi 1 objek per putaran.",
      shortcutLabel: "Trik 20 Detik",
      shortcut: "Cek lonjakan 1 → 3 (jika 2-larik) atau lacak tepat 1 penanda titik untuk buang 3-4 pengecoh seketika!",
      analysis: "Fokus tunggal pada Figural Serial membuat Anda mengenali deret 8-sektor, 2-larik, dan kisi 3x3 secara otomatis.",
    },
    decisionTree: [
      {
        step: "Pilih Taktik Serial",
        question: "Jenis lintasan apa yang muncul pada barisan frame?",
        branches: [
          { condition: "Kotak 1 & 2 tampak berbeda keluarga", outcome: "Mode Serial 2-Larik", rule: "Lompat 1 → 3 → 5 untuk target ganjil, atau 2 → 4 → 6 untuk target genap." },
          { condition: "Semua frame satu keluarga bergerak", outcome: "Ukur Langkah Sektor/Kisi", rule: "Ubah gerakan sudut ke delta (+1,+2,+3,+4) atau track 1 ikon kisi dulu." },
        ],
      },
      {
        step: "Verifikasi Fill & Posisi Akhir",
        question: "Jika dua opsi masih berbagi posisi sudut yang benar, apa pembeda terakhirnya?",
        branches: [
          { condition: "Pola isi bergantian biner", outcome: "Cek Hitam / Kosong", rule: "Hitung selang-seling frame ganjil vs genap hingga frame target." },
          { condition: "Ada dua ikon berpapasan di kisi", outcome: "Track Ikon Kedua", rule: "Konfirmasi jarak langkah ikon kedua agar tidak memilih opsi tumpang-tindih keliru." },
        ],
      },
    ],
    examBridge: {
      cpnsApplication: "Menguasai tuntas soal TIU Figural Serial 2026 (deret sektor bertingkat, 2-larik, lintasan kisi 3x3).",
      bumnApplication: "Dipakai intensif di Abstract Reasoning Sequence TKD BUMN.",
      lpdpScoringImpact: "Menunjang ketangkasan pengenalan deret figur tes bakat.",
    },
    questions: [
      {
        id: "m41-q1",
        difficulty: "Dasar",
        question: "Pada barisan 8-sektor searah jarum jam (posisi 0 di atas), jarum berada di posisi `0, 1, 3, 6`. Posisi jarum pada frame ke-5 adalah...",
        options: [
          "Posisi 2 (karena 6 + 4 = 10 mod 8 = 2)",
          "Posisi 1 (bertambah +3 lagi)",
          "Posisi 7 (bertambah +1)",
          "Posisi 4 (kembali setengah putaran)",
        ],
        correctAnswer: "Posisi 2 (karena 6 + 4 = 10 mod 8 = 2)",
        ruleReference: "Beda Bertingkat Modulo 8",
        explanation: "Selisih posisi: +1 (0→1), +2 (1→3), +3 (3→6), berikutnya +4 → 6 + 4 = 10, sisa bagi 8 = 2 (sektor Kanan).",
      },
      {
        id: "m41-q2",
        difficulty: "Menengah",
        question: "Jika pada deret 5 kotak frame ke-1 berbentuk Segitiga, ke-2 Persegi, ke-3 Segitiga, ke-4 Persegi, strategi tercepat mencari frame ke-5 adalah...",
        options: [
          "Lacak hanya lompatan frame 1 → 3 → 5 (Serial 2-Larik)",
          "Putar frame ke-4 sebesar 90 derajat",
          "Menggabung Segitiga dan Persegi menjadi Segi Lima",
          "Membalik warna frame ke-2",
        ],
        correctAnswer: "Lacak hanya lompatan frame 1 → 3 → 5 (Serial 2-Larik)",
        ruleReference: "Deteksi Serial 2-Larik",
        explanation: "Pola ganjil (1, 3, 5) membentuk larik Segitiga sendiri tanpa terpengaruh larik genap (2, 4).",
      },
      {
        id: "m41-q3",
        difficulty: "Menengah",
        question: "Pada soal lintasan kisi 3x3 dengan 3 objek (bintang, kotak, titik), berapakah minimum objek yang sebaiknya dilacak pertama kali untuk menghemat waktu?",
        options: [
          "1 objek saja terlebih dulu untuk mencoret 3-4 opsi salah",
          "Ketiga objek wajib dilacak serentak dalam satu tarikan",
          "Pilih garis tepi kotak terluar saja",
          "Hitung rata-rata luas ketiga objek",
        ],
        correctAnswer: "1 objek saja terlebih dulu untuk mencoret 3-4 opsi salah",
        ruleReference: "Pelacakan Sekuensial 1-Objek",
        explanation: "Melacak 1 objek memakan ~10 detik dan umumnya langsung menggugurkan mayoritas opsi A-E.",
      },
      {
        id: "m41-q4",
        difficulty: "Lanjutan",
        question: "Sebuah titik mengorbit keempat sudut kotak berurutan: Kiri-Atas → Kanan-Atas → Kanan-Bawah → Kiri-Bawah. Arah perputaran titik tersebut adalah...",
        options: [
          "Searah jarum jam (CW) +90 derajat per langkah",
          "Berlawanan jarum jam (CCW) +90 derajat per langkah",
          "Melompat diagonal +180 derajat per langkah",
          "Diam statis di sumbu horizontal",
        ],
        correctAnswer: "Searah jarum jam (CW) +90 derajat per langkah",
        ruleReference: "Identifikasi Arah Orbit CW vs CCW",
        explanation: "Kiri-Atas → Kanan-Atas → Kanan-Bawah mengikuti arah putaran jarum jam (+90 CW).",
      },
      {
        id: "m41-q5",
        difficulty: "Lanjutan",
        question: "Jumlah sisi poligon pada Serial bertambah +1 setiap frame (`Segitiga, Segi-4, Segi-5`), sementara arsiran bergantian (`Penuh, Kosong, Penuh`). Frame ke-4 pasti berupa...",
        options: [
          "Segi-6 (heksagon) dengan isi Kosong",
          "Segi-6 dengan isi Penuh",
          "Segi-5 dengan isi Kosong",
          "Segi-7 dengan isi Kosong",
        ],
        correctAnswer: "Segi-6 (heksagon) dengan isi Kosong",
        ruleReference: "Kombinasi Atribut Sisi + Fill Biner",
        explanation: "Sisi: 3, 4, 5, 6 (Segi-6). Fill: Penuh, Kosong, Penuh, Kosong.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m41-e1",
        flawLocation: "Salah hitung modulo lintasan 8-sektor",
        flawedWork: "Dari sektor 6 melangkah +4 sektor dianggap berhenti di sektor 8 (atau kembali ke 0).",
        correctedWork: "Posisi 6 + 4 = 10 pada siklus 8 sektor = `10 - 8 = 2` (sektor posisi ke-2).",
        reason: "Banyak peserta keliru menganggap titik 1 sampai 8 bermakna modulo 9 alih-alih modulo 8.",
      },
      {
        id: "m41-e2",
        flawLocation: "Lupa memeriksa arah orbit saat gambar berputar",
        flawedWork: "Hanya melihat bahwa tanda titik ada di sudut bawah kanan pada opsi, tanpa mengecek rotasi figur utamanya.",
        correctedWork: "Cek apakah titik berada di posisi sudut absolut atau ikut menempel berputar bersama bangun utamanya.",
        reason: "Di kisi serial TIU, sudut penanda sering menempel pada figur yang turut berotasi.",
      },
    ],
  },
  {
    id: "mod-42-skd-tiu-figural-analogi",
    moduleNumber: 42,
    phaseNumber: 8,
    phaseName: PHASE8_NAME,
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 3 SVG Figural Analogi",
    tone: "c-sapphire",
    title: "TIU · Figural Analogi Transformasi",
    subtitle:
      "Fokus memetakan hukum transformasi A → B untuk C → ? (#57, #60, #63): pergeseran kuadran, tukar warna/ukuran, rotasi -90 derajat, serta anti-jebakan pencerminan.",
    levelBadge: "Fase 8 · TIU Figural #3",
    estimatedMinutes: 18,
    linkedExerciseType: "Abstract Reasoning",
    tags: ["skd", "tiu", "figural", "analogi", "rotasi", "inversi warna", "pencerminan"],
    mentalModelIntro:
      "Subtes **Figural Analogi** (`A : B :: C : ?`) diwakili tiga soal visual Paket 1 (`#57, #60, #63`). Berbeda dengan serial yang berkelanjutan 4-5 kotak, Analogi meminta Anda **mengekstrak tepat satu operator perubahan `T` yang mengubah Gambar `A` menjadi `B`**, lalu menembakkan operator identik ke Gambar `C`.\n\nDengan protokol **Daftar 3 Perubahan (`Rotasi, Skala/Isi, Pergeseran Kuadran`)**: uraikan apa yang berpindah, berputar, atau bertukar warna pada pasangan `A → B` sebelum menengok opsi jawaban!",
    goldenRules: [
      "Uraikan pasangan sumber `A → B` menjadi **vektor aturan (`Rotasi +-90/180`, `Tukar Warna`, `Geser +k Kuadran`, `Perubahan Sisi`)** sebelum melihat Gambar `C`.",
      "Waspadai **jebakan pencerminan (mirror flip)**: rotasi 2D murni menjaga arah tangan kanan/kiri figur terhadap titik pusatnya, sedangkan cermin membaliknya!",
      "Jika terjadi **inversi warna** (`hitam menjadi putih, luar menjadi dalam`), pastikan semua lapis luar dan inti ikut bertukar secara konsisten (`#57`, `#63`).",
      "Pada analogi posisi kuadran (`#57`), ubah letak tiap sudut ke arah jam atau kuadran 1-2-3-4 untuk memastikan geseran `+2 kuadran` atau `+1 langkah`.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Analogi Pergeseran Kuadran & Inversi Warna (#57)",
        explanation:
          "Pada `#57`, perubahan dari gambar A ke gambar B terjadi secara simetris melalui perpindahan kuadran sekaligus pertukaran status warna hitam/putih antar elemen. Pastikan kedua perubahan dieksekusi serempak pada gambar C.",
        diagram: {
          kind: "figural-serial-analogy",
          title: "Simulator Ekstraksi Transformasi 4 Atribut (A → B :: C → ?)",
          caption: "Pelajari urutan pembacaan jumlah sisi, sudut rotasi, orbit kuadran, dan pertukaran fill.",
        },
        formula: "Operator Analogi: `B = T(A)` | `Target = T(C) (Eksekusi Geser Kuadran + Tukar Warna Bersamaan)`",
        contrastive: {
          incorrectApproach: "Hanya menerapkan perubahan posisi tanpa membalik warna isi figur atau ukuran luar-dalamnya.",
          correctApproach: "Tulis 2-3 poin checklist perubahan dari `A → B` (mis. `1. Rotasi +90, 2. Tukar warna, 3. Geser +2 kuadran`) lalu centang ke `C → ?`.",
          reason: "Pembuat soal selalu menyediakan pengecoh yang hanya benar 1 atribut tetapi meleset di atribut penukar warna.",
        },
        examples: [PAKET1_TIU_EXAMPLES["#57"]],
        commonPitfall: "Mengira gambar yang dirotasi 180 derajat juga otomatis bertukar posisi cerminnya.",
      },
      {
        stepNumber: "02",
        title: "Analogi Rotasi Terarah -90 Derajat & Jumlah Garis (#60)",
        explanation:
          "Soal `#60` menguji ketajaman membaca arah rotasi berlawanan jarum jam (`-90 deg CCW`) yang digabung dengan penambahan elemen atau duplikasi simpul. Selalu ukur sudut dari satu sisi dasar yang asimetris!",
        formula: "Rotasi Analogi: `Tentukan Sisi Jangkar A` | `Ukur Sudut A ke B (+90/-90/180)` | `Terapkan ke C`",
        contrastive: {
          incorrectApproach: "Memutar gambar secara kira-kira atau memilih gambar rotasi yang mengalami pencerminan vertikal.",
          correctApproach: "Bayangkan memutar seluruh kertas soal sebesar `-90 derajat` di kepala: sisi kanan A naik ke atas menjadi posisi B.",
          reason: "Memutar bidang secara utuh memelihara kiralitas (posisi kiri-kanan relatif antarbagian).",
        },
        examples: [PAKET1_TIU_EXAMPLES["#60"]],
        commonPitfall: "Tertukar `+90 derajat searah jarum jam` dengan `-90 derajat berlawanan jarum jam` pada opsi berpasangan mirip.",
      },
      {
        stepNumber: "03",
        title: "Analogi Multi-Transformasi: Rotasi, Inversi & Skala (#63)",
        explanation:
          "Pada tingkat lanjut (`#63`), tiga transformasi berjalan serempak: figur luar bertukar skala/posisi dengan elemen dalam sambil berotasi dan berganti pola isi. Audit dari perubahan bentuk terluar menuju simbol paling dalam!",
        formula: "Multi-Transformasi: `1. Tukar Luar ↔ Dalam` | `2. Rotasi Inti` | `3. Inversi Isi`",
        contrastive: {
          incorrectApproach: "Langsung mencari gambar akhir di opsi A-E sebelum mendefinisikan urutan tukar luar-dalam pada `A → B`.",
          correctApproach: "Tentukan dulu siapa yang keluar dan siapa yang masuk ke tengah dari `A → B`, lalu coret 3 opsi yang keliru lapis luarnya.",
          reason: "Lapis luar figur paling cepat terlihat perbedaannya saat memindai opsi ganda.",
        },
        examples: [PAKET1_TIU_EXAMPLES["#63"]],
        commonPitfall: "Lupa menerapkan inversi rotasi pada elemen kecil di bagian dalam setelah elemen tersebut bertukar lapisan.",
      },
      {
        stepNumber: "04",
        title: "Protokol Audit 4 Atribut & Uji Anti-Cermin Analogi",
        explanation:
          "Ketika menghadapi opsi ganda yang sama persis kecuali posisi cermin (*mirror*), pakai **Uji Arah Jarum Jam Kiralitas**: urutkan dua komponen terhadap satu titik pusat (misal *dari ujung panah menuju titik kecil = searah jarum jam*). Pada rotasi murni tanpa pencerminan, urutan CW/CCW tersebut **TIDAK PERNAH BERUBAH**!",
        formula: "Hukum Invarian Rotasi: `Arah Relatif CW/CCW Antarbagian Tetap Sama pada Rotasi` | `Terbalik → Cermin (Pengecoh)`",
        contrastive: {
          incorrectApproach: "Tertipu opsi cermin yang bentuk komponen dan sudut utamanya tampak seukuran padahal kiri-kanannya terbalik.",
          correctApproach: "Tunjuk komponen kecil (titik/bendera) lalu cek apakah ia berada di sisi kiri atau kanan sumbu panah setelah diputar.",
          reason: "Uji arah kiri-kanan relatif terhadap sumbu utama menjamin 100% imunitas terhadap pengecoh pencerminan.",
        },
        examples: [
          {
            sourceBadge: "Latihan HOTS 2026 · SVG Analogi Anti-Cermin",
            timeTargetSec: 35,
            imageUrl:
              "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%20640%20220'%20width%3D'640'%20height%3D'220'%20style%3D'font-family%3Asystem-ui%2Csans-serif'%3E%3Crect%20x%3D'8'%20y%3D'8'%20width%3D'624'%20height%3D'92'%20rx%3D'10'%20fill%3D'%23f8fafc'%20stroke%3D'%23cbd5e1'%2F%3E%3Crect%20x%3D'46'%20y%3D'18'%20width%3D'72'%20height%3D'72'%20rx%3D'8'%20fill%3D'%23ffffff'%20stroke%3D'%2318181b'%20stroke-width%3D'2'%2F%3E%3Cg%20transform%3D'translate(82%2054)'%3E%3Cline%20x1%3D'-8'%20y1%3D'20'%20x2%3D'-8'%20y2%3D'-20'%20stroke%3D'%2318181b'%20stroke-width%3D'4'%2F%3E%3Cpolygon%20points%3D'-6%2C-20%2018%2C-12%20-6%2C-2'%20fill%3D'%2318181b'%2F%3E%3Ccircle%20cx%3D'-18'%20cy%3D'12'%20r%3D'4.5'%20fill%3D'%2318181b'%2F%3E%3C%2Fg%3E%3Ctext%20x%3D'140'%20y%3D'60'%20font-size%3D'18'%20font-weight%3D'800'%20fill%3D'%2318181b'%3E%E2%86%92%3C%2Ftext%3E%3Crect%20x%3D'168'%20y%3D'18'%20width%3D'72'%20height%3D'72'%20rx%3D'8'%20fill%3D'%23ffffff'%20stroke%3D'%2318181b'%20stroke-width%3D'2'%2F%3E%3Cg%20transform%3D'translate(204%2054)%20rotate(90)'%3E%3Cline%20x1%3D'-8'%20y1%3D'20'%20x2%3D'-8'%20y2%3D'-20'%20stroke%3D'%2318181b'%20stroke-width%3D'4'%2F%3E%3Cpolygon%20points%3D'-6%2C-20%2018%2C-12%20-6%2C-2'%20fill%3D'%23ffffff'%20stroke%3D'%2318181b'%20stroke-width%3D'2'%2F%3E%3Ccircle%20cx%3D'-18'%20cy%3D'12'%20r%3D'4.5'%20fill%3D'%2318181b'%2F%3E%3C%2Fg%3E%3Ctext%20x%3D'320'%20y%3D'60'%20text-anchor%3D'middle'%20font-size%3D'18'%20font-weight%3D'800'%20fill%3D'%2318181b'%3E%3A%3A%3C%2Ftext%3E%3Crect%20x%3D'396'%20y%3D'18'%20width%3D'72'%20height%3D'72'%20rx%3D'8'%20fill%3D'%23ffffff'%20stroke%3D'%2318181b'%20stroke-width%3D'2'%2F%3E%3Cg%20transform%3D'translate(432%2054)%20rotate(180)'%3E%3Cline%20x1%3D'-8'%20y1%3D'20'%20x2%3D'-8'%20y2%3D'-20'%20stroke%3D'%2318181b'%20stroke-width%3D'4'%2F%3E%3Cpolygon%20points%3D'-6%2C-20%2018%2C-12%20-6%2C-2'%20fill%3D'%23ffffff'%20stroke%3D'%2318181b'%20stroke-width%3D'2'%2F%3E%3Ccircle%20cx%3D'-18'%20cy%3D'12'%20r%3D'4.5'%20fill%3D'%2318181b'%2F%3E%3C%2Fg%3E%3Ctext%20x%3D'490'%20y%3D'60'%20font-size%3D'18'%20font-weight%3D'800'%20fill%3D'%2318181b'%3E%E2%86%92%3C%2Ftext%3E%3Crect%20x%3D'518'%20y%3D'18'%20width%3D'72'%20height%3D'72'%20rx%3D'8'%20fill%3D'%23e4e4e7'%20stroke%3D'%2318181b'%20stroke-width%3D'2'%20stroke-dasharray%3D'4%203'%2F%3E%3Ctext%20x%3D'554'%20y%3D'62'%20text-anchor%3D'middle'%20font-size%3D'24'%20font-weight%3D'800'%20fill%3D'%2318181b'%3E%3F%3C%2Ftext%3E%3Crect%20x%3D'24'%20y%3D'114'%20width%3D'108'%20height%3D'94'%20rx%3D'8'%20fill%3D'%23f8fafc'%20stroke%3D'%23cbd5e1'%2F%3E%3Ctext%20x%3D'78'%20y%3D'130'%20text-anchor%3D'middle'%20font-size%3D'12'%20font-weight%3D'700'%20fill%3D'%2318181b'%3E(A)%3C%2Ftext%3E%3Cg%20transform%3D'translate(78%20172)%20scale(-1%201)%20rotate(270)'%3E%3Cline%20x1%3D'-8'%20y1%3D'20'%20x2%3D'-8'%20y2%3D'-20'%20stroke%3D'%2318181b'%20stroke-width%3D'4'%2F%3E%3Cpolygon%20points%3D'-6%2C-20%2018%2C-12%20-6%2C-2'%20fill%3D'%2318181b'%2F%3E%3Ccircle%20cx%3D'-18'%20cy%3D'12'%20r%3D'4.5'%20fill%3D'%2318181b'%2F%3E%3C%2Fg%3E%3Crect%20x%3D'144'%20y%3D'114'%20width%3D'108'%20height%3D'94'%20rx%3D'8'%20fill%3D'%23f8fafc'%20stroke%3D'%23cbd5e1'%2F%3E%3Ctext%20x%3D'198'%20y%3D'130'%20text-anchor%3D'middle'%20font-size%3D'12'%20font-weight%3D'700'%20fill%3D'%2318181b'%3E(B)%3C%2Ftext%3E%3Cg%20transform%3D'translate(198%20172)%20rotate(270)'%3E%3Cline%20x1%3D'-8'%20y1%3D'20'%20x2%3D'-8'%20y2%3D'-20'%20stroke%3D'%2318181b'%20stroke-width%3D'4'%2F%3E%3Cpolygon%20points%3D'-6%2C-20%2018%2C-12%20-6%2C-2'%20fill%3D'%2318181b'%2F%3E%3Ccircle%20cx%3D'-18'%20cy%3D'12'%20r%3D'4.5'%20fill%3D'%2318181b'%2F%3E%3C%2Fg%3E%3Crect%20x%3D'264'%20y%3D'114'%20width%3D'108'%20height%3D'94'%20rx%3D'8'%20fill%3D'%23f8fafc'%20stroke%3D'%23cbd5e1'%2F%3E%3Ctext%20x%3D'318'%20y%3D'130'%20text-anchor%3D'middle'%20font-size%3D'12'%20font-weight%3D'700'%20fill%3D'%2318181b'%3E(C)%3C%2Ftext%3E%3Cg%20transform%3D'translate(318%20172)%20rotate(270)'%3E%3Cline%20x1%3D'-8'%20y1%3D'20'%20x2%3D'-8'%20y2%3D'-20'%20stroke%3D'%2318181b'%20stroke-width%3D'4'%2F%3E%3Cpolygon%20points%3D'-6%2C-20%2018%2C-12%20-6%2C-2'%20fill%3D'%23ffffff'%20stroke%3D'%2318181b'%20stroke-width%3D'2'%2F%3E%3Ccircle%20cx%3D'-18'%20cy%3D'12'%20r%3D'4.5'%20fill%3D'%2318181b'%2F%3E%3C%2Fg%3E%3Crect%20x%3D'384'%20y%3D'114'%20width%3D'108'%20height%3D'94'%20rx%3D'8'%20fill%3D'%23f8fafc'%20stroke%3D'%23cbd5e1'%2F%3E%3Ctext%20x%3D'438'%20y%3D'130'%20text-anchor%3D'middle'%20font-size%3D'12'%20font-weight%3D'700'%20fill%3D'%2318181b'%3E(D)%3C%2Ftext%3E%3Cg%20transform%3D'translate(438%20172)%20rotate(90)'%3E%3Cline%20x1%3D'-8'%20y1%3D'20'%20x2%3D'-8'%20y2%3D'-20'%20stroke%3D'%2318181b'%20stroke-width%3D'4'%2F%3E%3Cpolygon%20points%3D'-6%2C-20%2018%2C-12%20-6%2C-2'%20fill%3D'%2318181b'%2F%3E%3Ccircle%20cx%3D'-18'%20cy%3D'12'%20r%3D'4.5'%20fill%3D'%2318181b'%2F%3E%3C%2Fg%3E%3Crect%20x%3D'504'%20y%3D'114'%20width%3D'108'%20height%3D'94'%20rx%3D'8'%20fill%3D'%23f8fafc'%20stroke%3D'%23cbd5e1'%2F%3E%3Ctext%20x%3D'558'%20y%3D'130'%20text-anchor%3D'middle'%20font-size%3D'12'%20font-weight%3D'700'%20fill%3D'%2318181b'%3E(E)%3C%2Ftext%3E%3Cg%20transform%3D'translate(558%20172)%20scale(-1%201)%20rotate(90)'%3E%3Cline%20x1%3D'-8'%20y1%3D'20'%20x2%3D'-8'%20y2%3D'-20'%20stroke%3D'%2318181b'%20stroke-width%3D'4'%2F%3E%3Cpolygon%20points%3D'-6%2C-20%2018%2C-12%20-6%2C-2'%20fill%3D'%2318181b'%2F%3E%3Ccircle%20cx%3D'-18'%20cy%3D'12'%20r%3D'4.5'%20fill%3D'%2318181b'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
            problem:
              "Perhatikan hubungan transformasi Gambar A → B pada panel SVG di atas, lalu tentukan figur yang tepat mengisi (?) sebagai hasil transformasi C → (?):",
            options: [
              { id: "A", text: "Gambar A", isCorrect: false, trapReason: "Mengalami pencerminan cermin (mirror) sehingga posisi titik penanda terhadap bendera berbalik sisi." },
              { id: "B", text: "Gambar B", isCorrect: true },
              { id: "C", text: "Gambar C", isCorrect: false, trapReason: "Lupa menukar warna isi segitiga bendera (putih seharusnya berbalik menjadi hitam)." },
              { id: "D", text: "Gambar D", isCorrect: false, trapReason: "Salah arah rotasi (-90 CCW alih-alih +90 CW seperti pada A → B)." },
              { id: "E", text: "Gambar E", isCorrect: false, trapReason: "Salah arah rotasi sekaligus terkena pencerminan terbalik." },
            ],
            steps: [
              "Ekstrak aturan `A → B`: figur berputar **+90 derajat searah jarum jam** DAN bendera **bertukar warna (hitam → putih)** tanpa pencerminan.",
              "Terapkan ke Gambar C (sudah berorientasi 180 deg dengan bendera putih): putar `+90 deg` menjadi `270 deg`, dan balik warna bendera putih menjadi **hitam**.",
              "Bandingkan B vs A (A terkena cermin membalik titik terhadap tiang) → **`Opsi B`** tepat!",
            ],
            answer: "`Opsi B` (Gambar B: rotasi 270 deg murni tanpa cermin + bendera hitam)",
            shortcutNote: "Cek arah titik kecil vs tiang terlebih dulu untuk membunuh pengecoh cermin A & E dalam 5 detik!",
          },
        ],
        commonPitfall: "Menganggap semua soal analogi figural boleh dibalik cermin padahal soal hanya memerintahkan rotasi.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Tebak Kemiripan",
      basic: "Lihat cepat pasangan A:B lalu pilih gambar di A-E yang paling menyerupai hubungan kasarnya dengan C.",
      standardLabel: "Cara Vektor Perubahan T",
      standard: "Catat aturan rotasi, posisi kuadran, dan inversi warna pada A → B, lalu terapkan satu per satu pada C.",
      shortcutLabel: "Trik 20 Detik",
      shortcut: "Audit bentuk luar/warna dulu (buang 3 opsi) + pakai Uji Arah Relatif CW/CCW untuk membunuh opsi cermin!",
      analysis: "Pemisahan modul Figural Analogi membuat Anda mahir membaca operator transformasi tanpa tertukar pola deret serial.",
    },
    decisionTree: [
      {
        step: "Ekstrak Operator T(A) = B",
        question: "Perubahan apa yang paling tampak antara Gambar A dan Gambar B?",
        branches: [
          { condition: "Warna & ukuran bertukar", outcome: "Tukar Lapisan / Inversi", rule: "Audit siapa yang berpindah ke luar/dalam serta pertukaran hitam-putih." },
          { condition: "Orientasi figur miring/berbalik", outcome: "Uji Rotasi vs Cermin", rule: "Pastikan arah relatif penanda kecil tidak terbalik kiri-kanannya." },
        ],
      },
      {
        step: "Saring Opsi Ganda A-E",
        question: "Bagaimana memangkas 5 pilihan analogi secara terurut?",
        branches: [
          { condition: "Terdapat beda warna / bentuk luar", outcome: "Coret 3 Opsi Seketika", rule: "Samakan status warna & bangun luar hasil operator ke C terlebih dulu." },
          { condition: "Tersisa 2 gambar berarah mirip", outcome: "Uji Kiralitas Penanda", rule: "Buang gambar cermin yang menukar sisi kiri-kanan terhadap poros." },
        ],
      },
    ],
    examBridge: {
      cpnsApplication: "Mengamankan soal TIU Figural Analogi murni 2026 bebas jebakan pencerminan dan multi-atribut.",
      bumnApplication: "Muncul langsung di Abstract Reasoning Analogy TKD BUMN.",
      lpdpScoringImpact: "Menunjang kemampuan visual-spasial pada asesmen psikometri lanjutan.",
    },
    questions: [
      {
        id: "m42-q1",
        difficulty: "Dasar",
        question: "Dari Gambar A ke B, bangun luar berubah menjadi bangun dalam, dan warna putih berubah menjadi hitam. Jika Gambar C berupa Lingkaran Putih besar dengan Segitiga Hitam di tengah, maka jawabannya adalah...",
        options: [
          "Segitiga Putih besar dengan Lingkaran Hitam di tengah",
          "Lingkaran Hitam besar dengan Segitiga Putih di tengah",
          "Segitiga Hitam besar dengan Lingkaran Putih di tengah",
          "Persegi Putih besar dengan Lingkaran Hitam di tengah",
        ],
        correctAnswer: "Segitiga Putih besar dengan Lingkaran Hitam di tengah",
        ruleReference: "Tukar Lapisan + Inversi Warna",
        explanation: "Segitiga dalam menjadi besar & bertukar warna (hitam→putih); Lingkaran luar menjadi kecil di tengah & bertukar warna (putih→hitam).",
      },
      {
        id: "m42-q2",
        difficulty: "Dasar",
        question: "Pada pasangan `A → B`, figur berotasi -90 derajat (berlawanan jarum jam) tanpa pencerminan. Jika huruf F pada Gambar C menghadap ke Atas-Kanan normal, setelah transformasi arah bendera menghadap ke...",
        options: [
          "Atas-Kiri (ujung atas mengarah ke kiri, bendera ke atas)",
          "Bawah-Kanan (pencerminan vertikal)",
          "Bawah-Kiri (rotasi +180 derajat)",
          "Atas-Kiri terbalik pencerminan",
        ],
        correctAnswer: "Atas-Kiri (ujung atas mengarah ke kiri, bendera ke atas)",
        ruleReference: "Rotasi -90 Derajat CCW",
        explanation: "Putar -90 CCW: bagian atas menunjuk ke Kiri, sisi kanan (lengan bendera) kini menghadap ke Atas.",
      },
      {
        id: "m42-q3",
        difficulty: "Menengah",
        question: "Apakah perbedaan paling menentukan untuk membedakan gambar hasil ROTASI 180 derajat dari gambar hasil PENCERMINAN (mirror flip)?",
        options: [
          "Orientasi kiri-kanan relatif komponen asimetris terhadap porosnya tetap terjaga pada rotasi, tetapi terbalik pada pencerminan",
          "Gambar rotasi selalu lebih kecil ukurannya daripada cermin",
          "Gambar pencerminan selalu menghilangkan satu garis tepi",
          "Rotasi 180 derajat selalu mengubah warna hitam menjadi putih",
        ],
        correctAnswer: "Orientasi kiri-kanan relatif komponen asimetris terhadap porosnya tetap terjaga pada rotasi, tetapi terbalik pada pencerminan",
        ruleReference: "Uji Kiralitas Anti-Cermin",
        explanation: "Pencerminan membalik orientasi ruang (kiralitas), sedangkan rotasi 2D murni mempertahankan arah relatif antar-komponen.",
      },
      {
        id: "m42-q4",
        difficulty: "Menengah",
        question: "Jika tanda titik di `A` berada pada Kuadran I (Kanan-Atas) dan di `B` berada pada Kuadran III (Kiri-Bawah), transformasi kuadran yang setara ialah...",
        options: [
          "Pergeseran +2 kuadran (rotasi +180 derajat / diagonal berlawanan)",
          "Pergeseran +1 kuadran searah jarum jam",
          "Pencerminan sumbu vertikal kanan-kiri saja",
          "Tetap diam tanpa perubahan sudut",
        ],
        correctAnswer: "Pergeseran +2 kuadran (rotasi +180 derajat / diagonal berlawanan)",
        ruleReference: "Pergeseran Kuadran +2",
        explanation: "Dari Kuadran I ke Kuadran III berselisih tepat 2 kuadran menyilang pusat (+180 derajat).",
      },
      {
        id: "m42-q5",
        difficulty: "Lanjutan",
        question: "Urutan prioritas tercepat memverifikasi soal Figural Analogi multi-transformasi dengan 5 opsi A-E adalah...",
        options: [
          "Audit bentuk terluar & warna terlebih dulu (eliminasi 3 opsi), baru audit rotasi/kiralitas pada 2 opsi tersisa",
          "Langsung periksa detail terkecil di pusat sebelum melihat bentuk terluarnya",
          "Hitung keliling piksel tiap opsi satu per satu",
          "Samakan dulu Gambar C dengan Gambar A tanpa membaca B",
        ],
        correctAnswer: "Audit bentuk terluar & warna terlebih dulu (eliminasi 3 opsi), baru audit rotasi/kiralitas pada 2 opsi tersisa",
        ruleReference: "Strategi Audit Bertahap Analogi",
        explanation: "Atribut makro (bangun luar & warna) cepat memangkas pengecoh besar, lalu rotasi/kiralitas menjadi penentu akhir.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m42-e1",
        flawLocation: "Tertipu opsi cermin pada soal rotasi 90/180 derajat",
        flawedWork: "Melihat jarum sudah mengarah benar ke bawah lalu langsung memilih opsi tanpa mengecek di sisi kiri atau kanan garis penanda kecilnya berada.",
        correctedWork: "Cek orientasi relatif CW/CCW penanda kecil terhadap arah jarum: jika posisinya berbalik sisi, itu gambar cermin yang salah.",
        reason: "Banyak pengecoh Figural Analogi sengaja menyajikan refleksi cermin dari jawaban benar.",
      },
      {
        id: "m42-e2",
        flawLocation: "Menerapkan hanya 1 dari 2 aturan transformasi A → B",
        flawedWork: "Sudah tepat memutar Gambar C sebesar +90 derajat, tetapi lupa menukar warna hitam menjadi putih seperti pada A → B.",
        correctedWork: "Tuliskan checklist 2-3 perubahan pada A → B dan verifikasi satu per satu pada opsi terpilih.",
        reason: "Analogi multi-atribut menuntut seluruh transformasi berjalan bersamaan pada C.",
      },
    ],
  },
];
