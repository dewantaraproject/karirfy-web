import type { LearningModule } from "../../types/modules";

export const PHASE1_MODULES: LearningModule[] = [
  {
    id: "mod-01-operasi-hitung",
    moduleNumber: 1,
    phaseNumber: 1,
    phaseName: "Fase 1: Fondasi Aritmatika & Pecahan",
    tone: "c-rose",
    title: "Urutan Operasi, Sifat Bilangan & Hitung Cepat",
    subtitle:
      "Prioritas KABATAKU, sifat distributif, pemfaktoran cepat, cek digit satuan, dan trik kuadrat berakhiran 5 untuk efisiensi waktu CAT.",
    levelBadge: "Fase 1 · Modul 01",
    estimatedMinutes: 18,
    linkedExerciseType: "Quantitative Reasoning",
    tags: ["kabataku", "pemdas", "aritmatika", "distributif", "hitung cepat", "digit satuan"],
    mentalModelIntro:
      "Banyak peserta gagal di soal berhitung TIU bukan karena tidak bisa mengalikan, melainkan karena terjebak urutan operasi dan kehabisan waktu menghitung cara panjang. Dalam ujian berbasis komputer (CAT) seperti CPNS, RBB BUMN, dan TBS LPDP, satu soal aritmatika hanya ideal diselesaikan dalam 25 hingga 40 detik agar jatah waktu soal analitis tidak tergerus.\n\nAnggap setiap ekspresi matematika sebagai rangkaian instruksi bertingkat yang memiliki prioritas eksekusi ketat, bukan kalimat biasa yang dibaca lurus dari kiri ke kanan. Sebelum menyentuh kertas buram untuk perkalian bersusun, biasakan memindai pola selama 3 detik: apakah ada faktor kembar yang bisa ditarik keluar, pola selisih kuadrat, atau digit terakhir yang langsung mengeliminasi tiga opsi jawaban sekaligus.\n\nDi modul pembuka ini, kamu akan melatih empat senjata dasar hitung cepat: disiplin hierarki KABATAKU tanpa salah urutan setara, pemfaktoran distributif untuk membentuk kelipatan `100`, teknik eliminasi angka satuan, serta pintasan kuadrat bilangan berakhiran `5` dan perkalian `25`.",
    goldenRules: [
      "Eksekusi operasi setara (`×` dengan `÷`, atau `+` dengan `-`) wajib lurus dari kiri ke kanan, tidak boleh mendahulukan perkalian jika pembagian muncul lebih dulu.",
      "Pindai faktor kembar sebelum mengalikan: ubah `a × b + a × c` menjadi `a(b + c)` agar perkalian menyusut menjadi kelipatan `10`, `100`, atau `1.000`.",
      "Gunakan angka satuan (digit terakhir) untuk memangkas opsi pilihan ganda sebelum melakukan hitungan penuh.",
      "Kuadrat bilangan berakhiran `5` selalu mengikuti pola `(n5)^2 = [n × (n + 1)]` ditempel `25` di belakang, seperti `35^2 = 1.225`.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Hierarki KABATAKU & Jebakan Operasi Setara",
        explanation:
          "Urutan prioritas operasi hitung (KABATAKU / PEMDAS) menetapkan empat lapisan eksekusi: **tanda kurung**, **pangkat dan akar**, **perkalian serta pembagian**, lalu **penjumlahan serta pengurangan**.\n\nKesalahan paling sering muncul pada lapisan ketiga. Banyak peserta mengira perkalian selalu lebih tinggi daripada pembagian karena singkatannya berbunyi 'Ka-Ba'. Padahal keduanya setara: siapa yang ditulis lebih kiri, dialah yang dikerjakan lebih dulu. Prinsip yang sama berlaku untuk penjumlahan dan pengurangan.",
        diagram: {
          kind: "order-of-ops",
          title: "Tangga Prioritas Operasi Hitung (KABATAKU / PEMDAS)",
          caption:
            "Kurung dan pangkat selalu menang duluan; operasi setara (× dan ÷, atau + dan -) dikerjakan lurus dari kiri ke kanan.",
        },
        formula:
          "Tingkat 1: `( )` kurung terdalam | Tingkat 2: `a^n` pangkat dan `√a` | Tingkat 3: `×` dan `÷` kiri ke kanan | Tingkat 4: `+` dan `-` kiri ke kanan",
        contrastive: {
          incorrectApproach: "`48 ÷ 6 × 2 = 48 ÷ 12 = 4` (mengalikan `6 × 2` lebih dulu)",
          correctApproach: "`48 ÷ 6 × 2 = 8 × 2 = 16` (kerjakan `48 ÷ 6` dari kiri dulu)",
          reason:
            "Pembagian dan perkalian memiliki derajat prioritas yang sama. Mengerjakan bagian kanan lebih dulu mengubah struktur pembagian menjadi `48 ÷ (6 × 2)`.",
        },
        examples: [
          {
            problem: "Hitung nilai dari `72 ÷ 8 × 3 - 5 × (4 - 2)^2`.",
            steps: [
              "Kerjakan tanda kurung terlebih dahulu: `4 - 2 = 2`, sehingga soal menjadi `72 ÷ 8 × 3 - 5 × 2^2`.",
              "Kerjakan pangkat: `2^2 = 4`, sehingga soal menjadi `72 ÷ 8 × 3 - 5 × 4`.",
              "Kerjakan kali dan bagi dari kiri ke kanan: `72 ÷ 8 = 9`, lalu `9 × 3 = 27`, dan `5 × 4 = 20`.",
              "Terakhir, kurangkan: `27 - 20 = 7`.",
            ],
            answer: "`7`",
            shortcutNote:
              "Tandai pemisah suku di tanda `+` dan `-` utama agar bagian kiri (`72 ÷ 8 × 3 = 27`) dan kanan (`5 × 4 = 20`) bisa dihitung rapi secara paralel.",
          },
          {
            problem: "Tentukan hasil dari `100 - 36 ÷ 4 × 3 + 12 ÷ 6`.",
            steps: [
              "Kerjakan kelompok pembagian-perkalian kiri ke kanan: `36 ÷ 4 = 9`, lalu `9 × 3 = 27`.",
              "Kerjakan pembagian di suku terakhir: `12 ÷ 6 = 2`.",
              "Substitusi kembali: `100 - 27 + 2`.",
              "Kerjakan kurang lalu tambah dari kiri ke kanan: `73 + 2 = 75`.",
            ],
            answer: "`75`",
            shortcutNote:
              "Hati-hati pada `- 27 + 2`: jangan pernah menggabungkan `27 + 2 = 29` lalu menghitung `100 - 29 = 71`, karena tanda minus hanya milik `27`.",
          },
        ],
        commonPitfall:
          "Menjumlahkan `b + c` pada bentuk `a - b + c` seperti `100 - 27 + 2` menjadi `100 - 29`. Selalu ikat tanda negatif ke angka tepat di belakangnya (`-27 + 2 = -25`).",
      },
      {
        stepNumber: "02",
        title: "Sifat Distributif & Pemfaktoran Hitung Cepat",
        explanation:
          "Pembuat soal TIU CPNS dan TKD BUMN sangat menyukai angka besar yang sebenarnya berpasangan manis. Jika kamu melihat dua suku perkalian memiliki satu bilangan yang sama (atau kelipatannya), tarik bilangan tersebut keluar dengan sifat distributif `a × b ± a × c = a(b ± c)`.\n\nSelain faktor kembar, identitas selisih dua kuadrat `a^2 - b^2 = (a + b)(a - b)` adalah penyelamat utama ketika soal meminta selisih kuadrat dua bilangan dua digit. Jumlah keduanya sering kali langsung membentuk angka bulat seperti `100` atau `200`.",
        formula:
          "Distributif Tambah: `a×b + a×c = a(b + c)` | Distributif Kurang: `a×b - a×c = a(b - c)` | Selisih Kuadrat: `a^2 - b^2 = (a + b)(a - b)` | Pecah Bulat: `a × 99 = a(100 - 1)`",
        contrastive: {
          incorrectApproach:
            "Menghitung bersusun `37 × 18 = 666` dan `37 × 82 = 3.034`, lalu menjumlahkannya secara manual selama 45 detik.",
          correctApproach:
            "Tarik faktor `37` keluar: `37 × (18 + 82) = 37 × 100 = 3.700` dalam 4 detik.",
          reason:
            "Mengalikan di awal justru menghancurkan pasangan `18 + 82 = 100` yang sengaja dirancang pembuat soal.",
        },
        examples: [
          {
            problem: "Hitung cepat nilai dari `37 × 18 + 37 × 82`.",
            steps: [
              "Identifikasi faktor bersama pada kedua suku perkalian, yaitu `37`.",
              "Gunakan sifat distributif: `37 × (18 + 82)`.",
              "Jumlahkan di dalam kurung: `18 + 82 = 100`.",
              "Kalikan: `37 × 100 = 3.700`.",
            ],
            answer: "`3.700`",
            shortcutNote:
              "Setiap kali melihat penjumlahan dua perkalian di soal CAT, langsung cek jumlah pasangannya apakah membentuk `10`, `50`, `100`, atau `1.000`.",
          },
          {
            problem: "Tentukan hasil `64^2 - 36^2` tanpa menghitung kuadrat satu per satu.",
            steps: [
              "Terapkan rumus selisih kuadrat `a^2 - b^2 = (a + b)(a - b)` dengan `a = 64` dan `b = 36`.",
              "Hitung jumlahnya: `64 + 36 = 100`.",
              "Hitung selisihnya: `64 - 36 = 28`.",
              "Kalikan keduanya: `100 × 28 = 2.800`.",
            ],
            answer: "`2.800`",
            shortcutNote:
              "Pola ini juga sering disamarkan dalam pecahan, misalnya `(64^2 - 36^2) / 28` yang langsung menyisakan `64 + 36 = 100`.",
          },
        ],
        commonPitfall:
          "Lupa mengalikan kedua suku saat memecah bilangan, misalnya menulis `29 × 102` sebagai `29 × 100 + 2 = 2.902` padahal seharusnya `29 × 100 + 29 × 2 = 2.958`.",
      },
      {
        stepNumber: "03",
        title: "Cek Angka Satuan (Digit Terakhir) untuk Eliminasi Opsi",
        explanation:
          "Pada soal pilihan ganda CAT, kamu tidak selalu perlu menyelesaikan seluruh digit jawaban. Digit satuan (angka paling belakang) dari hasil penjumlahan, pengurangan, atau perkalian bilangan bulat hanya ditentukan oleh digit satuan masing-masing bilangan pembentuknya.\n\nDengan menggabungkan **cek angka satuan** dan **taksiran kasar** (pembulatan ke puluhan atau ratusan terdekat), kamu sering kali bisa mengunci satu-satunya opsi yang masuk akal dalam waktu kurang dari 10 detik.",
        formula:
          "Satuan Jumlah: cek `satuan(a) + satuan(b)` | Satuan Kali: cek `satuan(a) × satuan(b)` | Taksir Kasar: bulatkan ke puluhan terdekat | Uji Ganda: cocokkan taksiran + digit akhir",
        examples: [
          {
            problem:
              "Tanpa melakukan perkalian penuh, tentukan digit terakhir dari `438 × 67 + 219 × 14`.",
            steps: [
              "Ambil digit satuan suku pertama: `8 × 7 = 56`, berarti berakhir dengan angka `6`.",
              "Ambil digit satuan suku kedua: `9 × 4 = 36`, berarti berakhir dengan angka `6`.",
              "Jumlahkan kedua digit satuan tersebut: `6 + 6 = 12`.",
              "Ambil digit terakhirnya, yaitu `2` (hasil eksaknya `29.346 + 3.066 = 32.412`).",
            ],
            answer: "Digit terakhir adalah `2`",
            shortcutNote:
              "Jika hanya ada satu opsi pilihan ganda yang berakhiran `2`, langsung klik dan hemat 35 detik.",
          },
          {
            problem:
              "Hasil dari `127 × 83` berada di antara opsi `10.521`, `10.541`, `10.544`, dan `10.567`. Tentukan jawabannya secepat mungkin.",
            steps: [
              "Cek digit satuan: `7 × 3 = 21`, jadi jawaban wajib berakhiran `1`. Langsung coret `10.544` dan `10.567`.",
              "Untuk membedakan `10.521` dan `10.541`, pecah perkalian: `127 × 83 = 127 × 80 + 127 × 3`.",
              "Hitung cepat: `127 × 80 = 10.160` dan `127 × 3 = 381`.",
              "Jumlahkan: `10.160 + 381 = 10.541`.",
            ],
            answer: "`10.541`",
            shortcutNote:
              "Cek satuan membuang 50% opsi seketika, lalu pecah distributif menyelesaikan sisa dua opsi secara presisi.",
          },
        ],
        commonPitfall:
          "Mengandalkan digit satuan secara membabi buta pada pembagian atau pengurangan yang menghasilkan angka negatif. Pada pengurangan `...2 - ...7`, ingat teknik pinjam puluhan (`12 - 7 = 5`).",
      },
      {
        stepNumber: "04",
        title: "Trik Kuadrat Berakhiran 5 & Perkalian Cepat 5 atau 25",
        explanation:
          "Bilangan kelipatan `5` dan `25` sangat sering muncul dalam soal aritmatika maupun geometri TIU. Untuk mengkuadratkan bilangan apa pun yang berakhiran `5` (misalnya `35^2`, `65^2`, `95^2`), pisahkan angka di depan `5` (sebut `n`), kalikan `n` dengan `n + 1`, lalu tempelkan `25` tepat di belakangnya.\n\nSementara itu, mengalikan dengan `25` identik dengan mengalikan `100/4`: cukup bagi bilangan pasangannya dengan `4` lalu tambahkan dua nol di belakang. Prinsip serupa berlaku untuk perkalian `5` (`10/2`), yakni bagi `2` lalu kali `10`.",
        formula:
          "Kuadrat Akhir 5: `(n5)^2 = n(n+1)` + `25` | Kali 25: `a × 25 = (a ÷ 4) × 100` | Kali 5: `a × 5 = (a ÷ 2) × 10` | Bagi 25: `a ÷ 25 = (a × 4) ÷ 100`",
        examples: [
          {
            problem: "Hitung `35^2` dan `85^2` secara mental.",
            steps: [
              "Untuk `35^2`: angka depan `n = 3`. Kalikan `3 × (3 + 1) = 3 × 4 = 12`.",
              "Tempelkan `25` di belakang `12` sehingga menjadi `1.225`.",
              "Untuk `85^2`: angka depan `n = 8`. Kalikan `8 × (8 + 1) = 8 × 9 = 72`.",
              "Tempelkan `25` di belakang `72` sehingga menjadi `7.225`.",
            ],
            answer: "`35^2 = 1.225` dan `85^2 = 7.225`",
            shortcutNote:
              "Trik ini juga berlaku untuk bilangan 3 digit seperti `105^2`: `10 × 11 = 110`, tempel `25` -> `11.025`.",
          },
          {
            problem: "Hitung cepat `48 × 25 + 65^2`.",
            steps: [
              "Sederhanakan `48 × 25`: bagi `48` dengan `4` hasilnya `12`, lalu kali `100` menjadi `1.200`.",
              "Hitung `65^2`: ambil `n = 6`, hitung `6 × 7 = 42`, tempelkan `25` menjadi `4.225`.",
              "Jumlahkan kedua hasil: `1.200 + 4.225 = 5.425`.",
            ],
            answer: "`5.425`",
            shortcutNote:
              "Tidak ada satu pun perkalian bersusun yang perlu ditulis; seluruh langkah bisa selesai di kepala dalam 7 detik.",
          },
        ],
        commonPitfall:
          "Menambahkan `n(n+1)` dengan `25` alih-alih menempelkannya di posisi ratusan (menulis `35^2` sebagai `12 + 25 = 37`). Secara aljabar, `(10n + 5)^2 = 100n(n + 1) + 25`, jadi `n(n+1)` selalu berada di nilai tempat ratusan.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Manual (45-60 detik)",
      basic:
        "Soal: `46 × 38 + 46 × 62 - 35^2`. Hitung bersusun satu per satu: `46 × 38 = 1.748`, `46 × 62 = 2.852`, dan `35 × 35 = 1.225`. Lalu jumlahkan `1.748 + 2.852 = 4.600`, terakhir kurangkan `4.600 - 1.225 = 3.375`.",
      standardLabel: "Cara Aljabar Terstruktur (20 detik)",
      standard:
        "Keluarkan faktor `46`: `46 × (38 + 62) = 46 × 100 = 4.600`. Hitung `35^2 = 1.225`. Kurangkan `4.600 - 1.225 = 3.375`.",
      shortcutLabel: "Cara Kilat CAT (8 detik)",
      shortcut:
        "Mata langsung menangkap `38 + 62 = 100` -> `4.600`, dan `35^2 -> 3×4 | 25 = 1.225`. Kurangkan bertahap `4.600 - 1.200 = 3.400`, lalu `- 25 = 3.375` (terkonfirmasi berakhiran `5`).",
      analysis:
        "Ketiga level menghasilkan jawaban persis sama (`3.375`), tetapi Cara Kilat CAT memotong jumlah operasi perkalian dua digit dari tiga kali menjadi nol kali. Risiko salah hitung menyusut drastis saat waktu ujian menipis.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Pindai Struktur Ekspresi (3 Detik Pertama)",
        question: "Apakah ekspresi memuat faktor kembar, pola kuadrat, atau pengali `25`/`5`?",
        branches: [
          {
            condition: "Ada bilangan sama di dua suku (`a×b ± a×c`)",
            outcome: "Tarik faktor `a` keluar dengan sifat distributif sebelum mengalikan.",
            rule: "Prioritaskan pembentukan kelipatan `10`, `100`, atau `1.000` di dalam kurung.",
          },
          {
            condition: "Berbentuk selisih kuadrat (`a^2 - b^2`)",
            outcome: "Ubah menjadi `(a + b)(a - b)`.",
            rule: "Hindari mengkuadratkan bilangan dua digit secara manual.",
          },
          {
            condition: "Operasi campuran tanpa pola faktor jelas",
            outcome: "Terapkan hierarki KABATAKU ketat dari kiri ke kanan untuk operasi setara.",
            rule: "Kurung -> Pangkat -> Kali/Bagi (kiri-kanan) -> Tambah/Kurang (kiri-kanan).",
          },
        ],
      },
      {
        step: "Langkah 2: Cek Opsi Jawaban Sebelum Hitung Penuh",
        question: "Apakah digit terakhir opsi pilihan ganda berbeda-beda?",
        branches: [
          {
            condition: "Semua atau sebagian besar opsi punya digit satuan unik",
            outcome: "Hitung digit satuan dan cocokkan dengan taksiran kasar.",
            rule: "Jika hanya satu opsi yang cocok satuan dan skalanya, langsung kunci jawaban.",
          },
          {
            condition: "Beberapa opsi punya digit satuan yang sama",
            outcome: "Eliminasi opsi bersatuan salah dulu, lalu hitung eksak bagian pembedanya.",
            rule: "Gunakan pemecahan puluhan (`× 83 = × 80 + × 3`) agar presisi dan tetap cepat.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Dalam SKD CPNS TIU Kemampuan Numerik (Berhitung), 3 hingga 5 soal pembuka hampir selalu menguji operasi campuran, pemfaktoran distributif, dan penyederhanaan kuadrat. Menuntaskan blok ini dalam rata-rata 25 detik per soal memberi tabungan waktu untuk soal cerita dan analitis.",
      bumnApplication:
        "Pada TKD BUMN subtes Number Sequence dan Arithmetic Reasoning, kecepatan eliminasi digit satuan serta perkalian kelipatan `25` dan `5` menentukan apakah kamu bisa menyelesaikan seluruh nomor sebelum timer habis.",
      lpdpScoringImpact:
        "Di TBS LPDP Penalaran Kuantitatif, aritmatika cepat jarang berdiri sendiri, tetapi menjadi fondasi di balik hampir setiap soal perbandingan kuantitatif dan kecukupan data. Nol salah hitung di fondasi menjaga skor tetap konsisten di atas ambang lolos.",
    },
    questions: [
      {
        id: "m01-q1",
        difficulty: "Dasar",
        question: "Hasil dari `60 ÷ 5 × 3 - 4 × (7 - 5)^2` adalah ...",
        options: ["-12", "4", "20", "28"],
        correctAnswer: "20",
        ruleReference: "Hierarki KABATAKU & Operasi Setara Kiri ke Kanan",
        explanation:
          "Kerjakan kurung dan pangkat dulu: `(7 - 5)^2 = 2^2 = 4`. Lalu kerjakan kali dan bagi dari kiri ke kanan: `60 ÷ 5 = 12`, `12 × 3 = 36`, dan `4 × 4 = 16`. Terakhir, `36 - 16 = 20`.",
      },
      {
        id: "m01-q2",
        difficulty: "Dasar",
        question: "Nilai dari `73 × 44 + 73 × 56` adalah ...",
        options: ["7.100", "7.250", "7.300", "7.420"],
        correctAnswer: "7.300",
        ruleReference: "Sifat Distributif Pemfaktoran",
        explanation:
          "Tarik faktor bersama `73` keluar: `73 × (44 + 56) = 73 × 100 = 7.300`.",
      },
      {
        id: "m01-q3",
        difficulty: "Menengah",
        question: "Hasil dari `75^2 - 25^2` adalah ...",
        options: ["2.500", "4.500", "5.000", "5.250"],
        correctAnswer: "5.000",
        ruleReference: "Identitas Selisih Dua Kuadrat",
        explanation:
          "Gunakan `a^2 - b^2 = (a + b)(a - b)`: `(75 + 25)(75 - 25) = 100 × 50 = 5.000`. Verifikasi manual: `5.625 - 625 = 5.000`.",
      },
      {
        id: "m01-q4",
        difficulty: "Menengah",
        question: "Nilai dari `95^2 + 36 × 25` adalah ...",
        options: ["9.825", "9.925", "10.025", "10.125"],
        correctAnswer: "9.925",
        ruleReference: "Trik Kuadrat Akhir 5 & Perkalian 25",
        explanation:
          "Hitung `95^2`: `9 × 10 = 90`, tempel `25` menjadi `9.025`. Hitung `36 × 25 = (36 ÷ 4) × 100 = 900`. Jumlahkan: `9.025 + 900 = 9.925`.",
      },
      {
        id: "m01-q5",
        difficulty: "Lanjutan",
        question: "Jika `M = 247 × 39 - 247 × 19 + 45^2`, berapakah nilai `M` yang tepat?",
        options: ["6.865", "6.945", "6.965", "7.065"],
        correctAnswer: "6.965",
        ruleReference: "Kombinasi Distributif & Kuadrat Akhir 5",
        explanation:
          "Faktorkan dua suku awal: `247 × (39 - 19) = 247 × 20 = 4.940`. Hitung `45^2`: `4 × 5 = 20`, tempel `25` menjadi `2.025`. Jumlahkan: `4.940 + 2.025 = 6.965`.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m01-err1",
        flawLocation: "Urutan eksekusi pembagian dan perkalian",
        flawedWork: "`80 ÷ 4 × 5 = 80 ÷ 20 = 4`",
        correctedWork: "`80 ÷ 4 × 5 = 20 × 5 = 100`",
        reason:
          "Pembagian dan perkalian setara, sehingga harus dikerjakan lurus dari kiri ke kanan (`80 ÷ 4 = 20`), bukan mengalikan `4 × 5` terlebih dahulu.",
      },
      {
        id: "m01-err2",
        flawLocation: "Distribusi perkalian ke suku kedua dalam kurung",
        flawedWork: "`29 × 102 = 29 × (100 + 2) = 2.900 + 2 = 2.902`",
        correctedWork: "`29 × 102 = 29 × (100 + 2) = 2.900 + 58 = 2.958`",
        reason:
          "Pengali `29` wajib didistribusikan ke setiap suku di dalam kurung: `29 × 100 = 2.900` dan `29 × 2 = 58`.",
      },
    ],
  },

  {
    id: "mod-02-pecahan-desimal",
    moduleNumber: 2,
    phaseNumber: 1,
    phaseName: "Fase 1: Fondasi Aritmatika & Pecahan",
    tone: "c-rose",
    title: "Pecahan, Desimal & Konversi Pecahan Istimewa",
    subtitle:
      "Tabel konversi pecahan istimewa, operasi pecahan bertingkat, perbandingan dua pecahan dengan kali silang, dan desimal berulang.",
    levelBadge: "Fase 1 · Modul 02",
    estimatedMinutes: 20,
    linkedExerciseType: "Quantitative Reasoning",
    tags: ["pecahan", "desimal", "pecahan istimewa", "kali silang", "kpk", "konversi"],
    mentalModelIntro:
      "Begitu melihat angka seperti `0,375 × 64` atau `62,5% × 72`, peserta yang belum terlatih akan langsung mengalikan desimal tiga angka di belakang koma dengan penuh keringat. Padahal, angka-angka itu adalah samaran dari pecahan istimewa yang sangat sederhana (`3/8` dan `5/8`). Sekali kamu melihat `0,375` sebagai `3/8`, hitungan berubah menjadi `64 ÷ 8 × 3 = 24` dalam tiga detik.\n\nKemampuan berpindah secara luwes antara bentuk pecahan biasa, desimal, dan persen adalah pembeda terbesar antara peserta yang kewalahan waktu dan peserta yang santai di subtes numerik. Pecahan istimewa membuat angka-angka rumit langsung bisa dicoret terhadap kelipatan penyebutnya.\n\nPada modul ini, kamu akan mengunci daftar pecahan istimewa wajib hafal, menuntaskan operasi pecahan termasuk pecahan bertingkat tanpa terbalik, membandingkan pecahan dalam 5 detik tanpa membagi panjang, serta menjinakkan desimal berulang seperti `0,333...` dan `0,272727...`.",
    goldenRules: [
      "Ubah desimal atau persen 'jelek' menjadi pecahan istimewa sebelum mengalikan: `0,125 = 1/8`, `0,375 = 3/8`, `0,625 = 5/8`, `0,875 = 7/8`, dan `16,67% = 1/6`.",
      "Pada pembagian pecahan `(a/b) ÷ (c/d)`, balik hanya pecahan pembagi menjadi `(a/b) × (d/c)`, lalu sederhanakan silang sebelum mengalikan.",
      "Untuk membandingkan `a/b` dan `c/d`, kalikan silang dari penyebut ke pembilang seberang (`a × d` vs `c × b`) tanpa perlu mengubah ke desimal.",
      "Desimal berulang murni selalu berpenyebut deretan angka `9`: `0,aaa... = a/9` dan `0,abab... = ab/99`.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Tabel Pecahan Istimewa Wajib Hafal",
        explanation:
          "Hafalan pecahan istimewa bukan soal menghafal tanpa arti, melainkan membangun kamus refleks untuk ujian CAT. Fokus paling besar ada pada keluarga penyebut `8` (kelipatan `12,5%`) dan keluarga penyebut `3`, `6`, serta `12`.\n\n| Pecahan | Desimal | Persen | Catatan Refleks |\n| :--- | :--- | :--- | :--- |\n| `1/2` | `0,5` | `50%` | Setengah bagian |\n| `1/3` | `0,333...` | `33,33%` | Sepertiga |\n| `1/4` | `0,25` | `25%` | Seperempat |\n| `1/5` | `0,2` | `20%` | Kelipatan `20%` (`2/5 = 40%`, `3/5 = 60%`) |\n| `1/6` | `0,1667` | `16,67%` | Setengah dari `1/3` |\n| `1/8` | `0,125` | `12,5%` | Setengah dari `1/4` |\n| `3/8` | `0,375` | `37,5%` | `3 × 12,5%` |\n| `5/8` | `0,625` | `62,5%` | `5 × 12,5%` |\n| `7/8` | `0,875` | `87,5%` | `1 - 1/8` |\n| `1/12` | `0,0833` | `8,33%` | Setengah dari `1/6` |",
        diagram: {
          kind: "fraction-bar",
          title: "Peta Batang Pecahan Istimewa ke Desimal dan Persen",
          caption:
            "Perhatikan bagaimana kelipatan 1/8 (0,125; 0,375; 0,625; 0,875) dan 1/6 (0,1667) memotong angka menjadi pembagian bulat.",
        },
        formula:
          "Basis 8 Awal: `1/8 = 12,5%`, `3/8 = 37,5%` | Basis 8 Lanjut: `5/8 = 62,5%`, `7/8 = 87,5%` | Basis 3 & 6: `1/3 = 33,33%`, `1/6 = 16,67%` | Basis 4 & 12: `1/4 = 25%`, `1/12 = 8,33%`",
        examples: [
          {
            problem: "Hitung cepat `0,375 × 64 + 0,125 × 48`.",
            steps: [
              "Konversi desimal istimewa ke pecahan: `0,375 = 3/8` dan `0,125 = 1/8`.",
              "Hitung suku pertama: `(3/8) × 64 = 3 × (64 ÷ 8) = 3 × 8 = 24`.",
              "Hitung suku kedua: `(1/8) × 48 = 48 ÷ 8 = 6`.",
              "Jumlahkan kedua hasil: `24 + 6 = 30`.",
            ],
            answer: "`30`",
            shortcutNote:
              "Bandingkan dengan perkalian desimal manual: mengubah ke penyebut `8` memotong hitungan jadi pembagian tabel dasar.",
          },
          {
            problem: "Tentukan nilai dari `62,5% × 72 - 16,67% × 42` (dengan `16,67% = 1/6`).",
            steps: [
              "Ubah `62,5% = 5/8` dan `16,67% = 1/6`.",
              "Hitung `(5/8) × 72 = 5 × 9 = 45`.",
              "Hitung `(1/6) × 42 = 7`.",
              "Kurangkan: `45 - 7 = 38`.",
            ],
            answer: "`38`",
            shortcutNote:
              "Dalam soal CAT, `16,67%`, `33,33%`, `66,67%`, dan `83,33%` hampir selalu dimaksudkan sebagai `1/6`, `1/3`, `2/3`, dan `5/6`.",
          },
        ],
        commonPitfall:
          "Tertukar antara `0,375` (`3/8`) dengan `0,333...` (`1/3`), atau lupa bahwa `0,625` adalah `5/8` (bukan `6/8`). Ingat pembilang ganjil `1, 3, 5, 7` untuk kelipatan `0,125`.",
      },
      {
        stepNumber: "02",
        title: "Operasi Pecahan & Pecahan Bertingkat",
        explanation:
          "Pada **penjumlahan dan pengurangan**, penyebut wajib sama terlebih dahulu melalui KPK (atau pola kali silang `(ad ± bc)/(bd)` untuk dua pecahan berpenyebut kecil). Pada **perkalian**, kalikan pembilang dengan pembilang dan penyebut dengan penyebut setelah mencoret faktor persekutuan.\n\nUntuk **pembagian dan pecahan bertingkat** `(a/b) / (c/d)`, terapkan aturan *tetap-ubah-balik*: pecahan pembilang tetap, tanda bagi berubah menjadi kali, dan pecahan penyebut dibalik menjadi `(a/b) × (d/c)`.",
        formula:
          "Tambah/Kurang: `a/b ± c/d = (ad ± bc)/(bd)` | Perkalian: `(a/b) × (c/d) = (ac)/(bd)` | Pembagian: `(a/b) ÷ (c/d) = (a/b) × (d/c)` | Bertingkat: `(a/b)/(c/d) = (ad)/(bc)`",
        contrastive: {
          incorrectApproach: "`2/3 + 3/4 = (2 + 3) / (3 + 4) = 5/7`",
          correctApproach: "`2/3 + 3/4 = 8/12 + 9/12 = 17/12 = 1 5/12`",
          reason:
            "Penyebut menunjukkan ukuran potongan. Potongan pertigaan dan perempatan tidak bisa langsung dijumlahkan sebelum diubah ke ukuran potongan yang sama (`12`).",
        },
        examples: [
          {
            problem: "Hitung hasil dari `5/6 + 3/8 - 1/4`.",
            steps: [
              "Cari KPK dari penyebut `6`, `8`, dan `4`, yaitu `24`.",
              "Ubah masing-masing pecahan: `5/6 = 20/24`, `3/8 = 9/24`, dan `1/4 = 6/24`.",
              "Operasikan pembilangnya: `(20 + 9 - 6) / 24 = 23/24`.",
            ],
            answer: "`23/24`",
          },
          {
            problem: "Sederhanakan pecahan bertingkat `(2/5 + 1/2) ÷ (3/4 - 3/10)`.",
            steps: [
              "Sederhanakan pembilang (kurung kiri): `2/5 + 1/2 = 4/10 + 5/10 = 9/10`.",
              "Sederhanakan penyebut (kurung kanan): `3/4 - 3/10 = 15/20 - 6/20 = 9/20`.",
              "Ubah pembagian menjadi perkalian terbalik: `(9/10) × (20/9)`.",
              "Coret angka `9` di pembilang dan penyebut, lalu hitung `20 ÷ 10 = 2`.",
            ],
            answer: "`2`",
            shortcutNote:
              "Cek penyebut `10` dan `20`: `9/10` tepat dua kali lipat dari `9/20`, jadi hasil baginya pasti `2`.",
          },
        ],
        commonPitfall:
          "Langsung mencoret angka silang pada tanda tambah/kurang atau lupa menyederhanakan penjumlahan di pembilang-penyebut pecahan bertingkat sebelum membalik.",
      },
      {
        stepNumber: "03",
        title: "Membandingkan Dua Pecahan Tanpa Desimal Panjang",
        explanation:
          "Menentukan pecahan terbesar atau mengurutkan pecahan adalah langganan soal TIU. Jangan membagi satu per satu dengan porogapit! Pilih satu dari tiga teknik cepat ini sesuai bentuk pecahannya:\n\n1. **Kali Silang (Universal)**: bandingkan `a/b` dan `c/d` dengan mengalikan `a × d` (letakkan di kiri) vs `c × b` (letakkan di kanan).\n2. **Jangkar `1/2`**: kelompokkan mana pecahan yang kurang dari `1/2` dan mana yang lebih dari `1/2`.\n3. **Selisih terhadap `1`**: jika semua pecahan hampir mencapai `1` (seperti `7/8`, `11/12`, `14/15`), semakin kecil kekurangannya ke angka `1`, semakin besar nilai pecahannya.",
        formula:
          "Kali Silang: `a/b vs c/d` -> uji `a×d` vs `c×b` | Jangkar 1/2: cek `2×pembilang` vs penyebut | Selisih ke 1: sisa kecil berarti nilai besar | Pembilang Sama: penyebut kecil = nilai besar",
        examples: [
          {
            problem: "Manakah yang lebih besar antara `7/12` dan `5/9`?",
            steps: [
              "Kalikan penyebut kanan ke pembilang kiri: `7 × 9 = 63` (mewakili `7/12`).",
              "Kalikan penyebut kiri ke pembilang kanan: `5 × 12 = 60` (mewakili `5/9`).",
              "Karena `63 > 60`, maka `7/12 > 5/9`.",
            ],
            answer: "`7/12` lebih besar dari `5/9`",
            shortcutNote:
              "Arah panah kali silang selalu naik dari bawah ke atas, sehingga hasil kali tetap berada di sisi pembilangnya.",
          },
          {
            problem: "Urutkan dari yang terkecil ke terbesar: `11/12`, `7/8`, `14/15`.",
            steps: [
              "Amati jarak masing-masing pecahan ke angka `1`: `11/12 = 1 - 1/12`, `7/8 = 1 - 1/8`, dan `14/15 = 1 - 1/15`.",
              "Bandingkan kekurangannya: karena pembilang sama (`1`), maka `1/8 > 1/12 > 1/15`.",
              "Kekurangan terbesar menghasilkan nilai terkecil, sehingga `7/8 < 11/12 < 14/15`.",
            ],
            answer: "`7/8`, `11/12`, `14/15`",
            shortcutNote:
              "Aturan praktis: untuk pecahan murni berbentuk `n / (n + 1)`, makin besar nilai `n`, makin besar pula pecahannya.",
          },
        ],
        commonPitfall:
          "Salah meletakkan hasil kali silang (menaruh `b × c` di sisi kiri). Selalu ikuti lokasi PEMBILANG: hasil `a × d` milik pecahan yang pembilangnya `a`.",
      },
      {
        stepNumber: "04",
        title: "Pecahan Desimal Berulang (Repeating Decimals)",
        explanation:
          "Berbeda dengan desimal berhenti seperti `0,45 = 45/100`, desimal berulang tak hingga seperti `0,333...` atau `0,454545...` lahir dari penyebut deretan angka `9`.\n\nJika ada **1 digit** yang terus berulang (`0,aaa...`), bentuk pecahannya adalah `a/9`. Jika **2 digit** berulang (`0,ababab...`), bentuknya `ab/99`. Jika **3 digit** berulang (`0,abcabc...`), bentuknya `abc/999`. Setelah ditulis dengan penyebut `9`, `99`, atau `999`, jangan lupa menyederhanakan dengan FPB (biasanya dibagi `3` atau `9`).",
        formula:
          "1 Digit Ulang: `0,aaa... = a/9` | 2 Digit Ulang: `0,abab... = ab/99` | 3 Digit Ulang: `0,abcabc... = abc/999` | Wajib Hafal: `0,333... = 1/3`, `0,666... = 2/3`",
        contrastive: {
          incorrectApproach:
            "Menulis `0,454545... = 45/100 = 9/20` (memotong titik-titik berulang).",
          correctApproach:
            "Karena pola dua digit `45` berulang tak hingga, bagi dengan `99`: `0,454545... = 45/99 = 5/11`.",
          reason:
            "Misalkan `x = 0,4545...`, maka `100x = 45,4545...`. Selisihnya `99x = 45`, sehingga `x = 45/99 = 5/11`.",
        },
        examples: [
          {
            problem: "Ubah `0,272727...` menjadi pecahan biasa paling sederhana.",
            steps: [
              "Hitung panjang blok angka yang berulang: ada 2 digit (`27`).",
              "Tulis blok berulang tersebut per `99`: `27/99`.",
              "Bagi pembilang dan penyebut dengan FPB-nya (`9`): `27/99 = 3/11`.",
            ],
            answer: "`3/11`",
          },
          {
            problem: "Hitung nilai eksak dari `0,666... × 27 + 0,875 × 32`.",
            steps: [
              "Ubah `0,666... = 6/9 = 2/3` dan `0,875 = 7/8`.",
              "Hitung suku pertama: `(2/3) × 27 = 2 × 9 = 18`.",
              "Hitung suku kedua: `(7/8) × 32 = 7 × 4 = 28`.",
              "Jumlahkan: `18 + 28 = 46`.",
            ],
            answer: "`46`",
            shortcutNote:
              "Mengubah desimal berulang ke pecahan menghindarkan kamu dari angka koma `17,982...` yang sering membuat ragu di ujian.",
          },
        ],
        commonPitfall:
          "Membulatkan `0,666...` menjadi `0,66` atau `0,67` lalu mengalikannya dengan bilangan besar, sehingga muncul selisih desimal yang membingungkan saat mencocokkan opsi.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Manual Desimal (50 detik)",
      basic:
        "Soal: `0,875 × 48 + 0,333... × 36`. Kalikan bersusun `0,875 × 48 = 42,000`, lalu kalikan pendekatan `0,333 × 36 = 11,988`, kemudian bulatkan `42 + 11,988 ≈ 54`.",
      standardLabel: "Cara Konversi Penuh (20 detik)",
      standard:
        "Tulis `0,875 = 875/1000 = 7/8` dan `0,333... = 3/9 = 1/3`. Hitung `(7/8) × 48 = 42` dan `(1/3) × 36 = 12`, total `42 + 12 = 54`.",
      shortcutLabel: "Cara Refleks Pecahan Istimewa (7 detik)",
      shortcut:
        "Baca langsung dari tabel memori: `0,875 -> 7/8` (`48 ÷ 8 = 6`, `6 × 7 = 42`) dan `0,333... -> 1/3` (`36 ÷ 3 = 12`). Total `42 + 12 = 54` eksak tanpa koma.",
      analysis:
        "Cara Refleks Pecahan Istimewa bukan hanya 7 kali lebih cepat, tetapi juga memberi angka bulat eksak (`54`) tanpa risiko salah pembulatan seperti cara desimal manual.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Cek Bentuk Bilangan Desimal atau Persen",
        question: "Apakah angka desimal atau persen termasuk keluarga pecahan istimewa (`1/3`, `1/6`, `1/8`, `1/12`)?",
        branches: [
          {
            condition: "Ya (seperti `0,125`, `0,375`, `0,625`, `0,875`, `33,33%`, `16,67%`)",
            outcome: "Konversi segera ke pecahan biasa sebelum mengalikan atau membagi.",
            rule: "Coret penyebut pecahan dengan bilangan pengali untuk mengubah soal menjadi perkalian 1 digit.",
          },
          {
            condition: "Berupa desimal berulang (`0,2727...`, `0,444...`)",
            outcome: "Ubah menjadi `a/9` atau `ab/99` lalu sederhanakan.",
            rule: "Jangan pernah memotong desimal berulang menjadi per `100`.",
          },
        ],
      },
      {
        step: "Langkah 2: Memilih Teknik Perbandingan Pecahan",
        question: "Bagaimana struktur pecahan-pecahan yang sedang dibandingkan?",
        branches: [
          {
            condition: "Hanya membandingkan dua pecahan berbeda penyebut",
            outcome: "Gunakan metode kali silang (`a × d` vs `c × b`).",
            rule: "Letakkan hasil kali di sisi pembilangnya.",
          },
          {
            condition: "Selisih pembilang dan penyebut sama pada semua opsi (misal kurang `1` dari `1`)",
            outcome: "Gunakan metode jarak ke angka `1`.",
            rule: "Semakin kecil kekurangannya, semakin besar nilai pecahannya.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Konversi pecahan istimewa (`0,375`, `0,625`, `0,875`, `33,33%`) muncul nyaris di setiap paket TIU CPNS, baik dalam soal berhitung langsung maupun perbandingan kuantitatif X vs Y.",
      bumnApplication:
        "Di TKD BUMN, operasi pecahan bertingkat dan pengurutan pecahan sering ditempatkan di awal sesi sebagai penyaring kecepatan peserta.",
      lpdpScoringImpact:
        "Pada TBS LPDP, kemampuan mengubah desimal berulang dan membandingkan pecahan lewat kali silang menghemat waktu berharga untuk soal interpretasi grafik dan kecukupan data.",
    },
    questions: [
      {
        id: "m02-q1",
        difficulty: "Dasar",
        question: "Hasil dari `0,375 × 96 - 0,125 × 32` adalah ...",
        options: ["28", "30", "32", "36"],
        correctAnswer: "32",
        ruleReference: "Konversi Pecahan Istimewa Basis 8",
        explanation:
          "Ubah `0,375 = 3/8` dan `0,125 = 1/8`. Hitung `(3/8) × 96 = 3 × 12 = 36` dan `(1/8) × 32 = 4`. Selisihnya `36 - 4 = 32`.",
      },
      {
        id: "m02-q2",
        difficulty: "Dasar",
        question: "Manakah di antara pecahan berikut yang nilainya paling besar?",
        options: ["5/8", "7/11", "9/14", "2/3"],
        correctAnswer: "2/3",
        ruleReference: "Perbandingan Pecahan dengan Kali Silang",
        explanation:
          "Uji bertahap dengan kali silang: `5/8` vs `7/11` -> `55 < 56` (`7/11` menang). `7/11` vs `9/14` -> `98 < 99` (`9/14` menang). `9/14` vs `2/3` -> `27 < 28` (`2/3` menang). Jadi `2/3` terbesar.",
      },
      {
        id: "m02-q3",
        difficulty: "Menengah",
        question: "Nilai dari `(3/4 + 1/6) ÷ (11/12 - 1/3)` adalah ...",
        options: ["7/11", "11/7", "11/8", "13/7"],
        correctAnswer: "11/7",
        ruleReference: "Operasi Pecahan Bertingkat",
        explanation:
          "Samakan penyebut ke `12`: pembilang `9/12 + 2/12 = 11/12`, penyebut `11/12 - 4/12 = 7/12`. Bagi keduanya: `(11/12) × (12/7) = 11/7`.",
      },
      {
        id: "m02-q4",
        difficulty: "Menengah",
        question: "Jika `p = 0,363636...`, bentuk pecahan biasa paling sederhana dari `p` adalah ...",
        options: ["9/25", "4/11", "3/8", "11/30"],
        correctAnswer: "4/11",
        ruleReference: "Konversi Desimal Berulang 2 Digit",
        explanation:
          "Blok berulang 2 digit (`36`) ditulis per `99`: `36/99`. Bagi pembilang dan penyebut dengan `9` sehingga menjadi `4/11`.",
      },
      {
        id: "m02-q5",
        difficulty: "Lanjutan",
        question: "Hasil dari `0,625 × 56 + 0,8333... × 24` (dengan `0,8333... = 5/6`) adalah ...",
        options: ["51", "53", "55", "57"],
        correctAnswer: "55",
        ruleReference: "Kombinasi Pecahan Istimewa & Desimal Berulang",
        explanation:
          "Ubah `0,625 = 5/8` dan `0,8333... = 5/6`. Hitung `(5/8) × 56 = 5 × 7 = 35`, lalu `(5/6) × 24 = 5 × 4 = 20`. Totalnya `35 + 20 = 55`.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m02-err1",
        flawLocation: "Pembagian dua pecahan tanpa membalik pembagi",
        flawedWork: "`3/4 ÷ 1/2 = 3/4 × 1/2 = 3/8`",
        correctedWork: "`3/4 ÷ 1/2 = 3/4 × 2/1 = 6/4 = 3/2`",
        reason:
          "Saat mengubah tanda bagi menjadi kali, pecahan pembagi (`1/2`) wajib dibalik menjadi kebalikannya (`2/1`).",
      },
      {
        id: "m02-err2",
        flawLocation: "Memotong desimal berulang menjadi per seratus",
        flawedWork: "`0,666... + 1/6 = 66/100 + 1/6 = 198/300 + 50/300 = 248/300`",
        correctedWork: "`0,666... + 1/6 = 2/3 + 1/6 = 4/6 + 1/6 = 5/6`",
        reason:
          "`0,666...` adalah `6/9 = 2/3`, bukan `66/100`. Memotong desimal berulang menghilangkan nilai tak hingga di belakang koma dan menghasilkan jawaban salah.",
      },
    ],
  },

  {
    id: "mod-03-persentase-diskon",
    moduleNumber: 3,
    phaseNumber: 1,
    phaseName: "Fase 1: Fondasi Aritmatika & Pecahan",
    tone: "c-rose",
    title: "Persentase, Diskon Bertingkat & Aritmatika Sosial",
    subtitle:
      "Persen perubahan, pengali beruntun pada diskon bertingkat, penentuan harga beli dari untung atau rugi, bunga tunggal, dan bruto-neto-tara.",
    levelBadge: "Fase 1 · Modul 03",
    estimatedMinutes: 20,
    linkedExerciseType: "Quantitative Reasoning",
    tags: ["persentase", "diskon bertingkat", "untung rugi", "bunga tunggal", "bruto neto tara"],
    mentalModelIntro:
      "Persentase adalah bahasa sehari-hari soal cerita TIU, TKD BUMN, hingga studi kasus bisnis. Namun justru karena terasa akrab, topik ini menyimpan jebakan paling klasik: mengira diskon `50% + 20%` sama dengan `70%`, atau mencari harga beli dengan langsung memotong persentase untung dari harga jual.\n\nKunci menguasai persentase bukan menghafal selusin rumus terpisah, melainkan satu konsep tunggal bernama **basis 100% dan faktor pengali (multiplier)**. Setiap kenaikan `p%` berarti mengalikan dengan `(1 + p%)`, dan setiap penurunan `p%` berarti mengalikan dengan `(1 - p%)`. Jika terjadi dua perubahan berurutan, cukup kalikan kedua pengalinya.\n\nModul ini melatih kamu menghitung persen secara simetris (`a% dari b = b% dari a`), menghitung persen perubahan dengan penyebut awal yang benar, membedah diskon bertingkat, mencari harga beli mundur dari untung/rugi, serta menuntaskan bunga tunggal bank dan bruto-neto-tara.",
    goldenRules: [
      "Gunakan sifat simetri `a% dari b = b% dari a`: alih-alih bingung menghitung `16% dari 25`, balik menjadi `25% dari 16 = 4`.",
      "Penyebut persen perubahan wajib nilai AWAL: `((Baru - Awal) / Awal) × 100%`, bukan nilai akhir.",
      "Diskon bertingkat `d1 + d2` tidak pernah dijumlahkan langsung; kalikan pengali sisanya `(1 - d1) × (1 - d2)`.",
      "Persen untung dan rugi selalu mengacu pada Harga Beli (`HB = 100%`), sehingga mencari `HB` dari `HJ` dilakukan lewat pembagian `HJ ÷ (1 ± %)`.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Persen Simetris, Persen Perubahan & Faktor Pengali",
        explanation:
          "Karena `a% × b = (a/100) × b = (b/100) × a = b% × a`, kamu bebas menukar posisi angka mana yang memakai tanda persen. Trik ini langsung mengubah angka canggung menjadi pecahan istimewa (`25%`, `50%`, `10%`, `20%`).\n\nSementara itu, saat soal menanyakan persentase kenaikan atau penurunan, selalu kunci **nilai mula-mula (Awal)** sebagai penyebut. Untuk perubahan beruntun, biasakan berpikir dalam **faktor pengali**: naik `20%` berarti `× 1,2`, turun `15%` berarti `× 0,85`.",
        diagram: {
          kind: "percent-chain",
          title: "Rantai Faktor Pengali Persentase dan Diskon Bertingkat",
          caption:
            "Setiap perubahan persentase berurutan bekerja sebagai perkalian berantai terhadap basis baru, bukan penjumlahan langsung.",
        },
        formula:
          "Simetri Persen: `a% × b = b% × a` | Persen Ubah: `((Baru - Awal)/Awal) × 100%` | Pengali Naik: `× (1 + p%)` | Pengali Turun: `× (1 - p%)`",
        contrastive: {
          incorrectApproach:
            "Harga naik dari `Rp200.000` menjadi `Rp250.000`, lalu menghitung persen kenaikan `50.000 / 250.000 = 20%`.",
          correctApproach:
            "Gunakan harga awal `Rp200.000` sebagai penyebut: `(50.000 / 200.000) × 100% = 25%`.",
          reason:
            "Persentase perubahan selalu mengukur seberapa besar perubahan dibanding titik mulanya (`Awal`), bukan titik akhirnya (`Baru`).",
        },
        examples: [
          {
            problem: "Hitung `16% dari 25` dan `24% dari 50` tanpa kertas coretan.",
            steps: [
              "Balik posisi persen pertama: `16% dari 25 = 25% dari 16`.",
              "Karena `25% = 1/4`, maka `(1/4) × 16 = 4`.",
              "Balik posisi persen kedua: `24% dari 50 = 50% dari 24 = 12`.",
            ],
            answer: "`4` dan `12`",
            shortcutNote:
              "Setiap kali melihat pengali `25`, `50`, `20`, atau `12,5`, langsung pindahkan simbol `%` ke angka tersebut.",
          },
          {
            problem:
              "Omzet bulanan sebuah kedai naik dari `Rp8.000.000` menjadi `Rp10.000.000`. Berapa persen kenaikannya?",
            steps: [
              "Hitung selisih kenaikan: `Rp10.000.000 - Rp8.000.000 = Rp2.000.000`.",
              "Bagi dengan omzet awal (`Rp8.000.000`): `2.000.000 / 8.000.000 = 1/4`.",
              "Ubah ke persen: `(1/4) × 100% = 25%`.",
            ],
            answer: "`25%`",
          },
        ],
        commonPitfall:
          "Menganggap naik `25%` lalu turun `25%` akan kembali ke angka awal. Karena basis penurunan lebih besar (`125%`), hasilnya justru turun `6,25%` (`1,25 × 0,75 = 0,9375`).",
      },
      {
        stepNumber: "02",
        title: "Diskon Bertingkat (Pengali Beruntun)",
        explanation:
          "Label diskon `50% + 20%` di pusat perbelanjaan atau soal CAT berarti diskon pertama `50%` dikenakan pada harga awal, lalu diskon kedua `20%` hanya dikenakan pada **sisa harga** setelah diskon pertama.\n\nCara tercepat mencari harga bayar akhir adalah mengalikan persentase sisa yang dibayar: `Harga Akhir = Harga Awal × (1 - d1) × (1 - d2)`. Jika soal menanyakan diskon tunggal yang setara, gunakan `d_eq = d1 + d2 - (d1 × d2)`.",
        formula:
          "Harga Bayar: `Awal × (1 - d1) × (1 - d2)` | Diskon Setara: `d_eq = d1 + d2 - (d1 × d2)` | Kasus 50%+20%: bayar `0,5 × 0,8 = 40%` | Naik-Turun Sama: `(1 + p)(1 - p) = 1 - p^2`",
        contrastive: {
          incorrectApproach:
            "Menjumlahkan langsung diskon `30% + 20% = 50%`, sehingga jaket `Rp400.000` dianggap berharga `Rp200.000`.",
          correctApproach:
            "Kalikan pengali sisa: `0,7 × 0,8 = 0,56` (`56%`). Harga bayar = `0,56 × Rp400.000 = Rp224.000` (diskon efektif `44%`).",
          reason:
            "Diskon kedua sebesar `20%` hanya memotong `70%` sisa harga (yaitu `14%` dari harga awal), bukan `20%` penuh dari harga awal.",
        },
        examples: [
          {
            problem:
              "Sebuah jaket berlabel `Rp400.000` mendapat diskon bertingkat `30% + 20%`. Berapa harga yang harus dibayar pembeli?",
            steps: [
              "Sisa setelah diskon `30%` adalah `100% - 30% = 70% = 0,7`.",
              "Sisa setelah diskon `20%` adalah `100% - 20% = 80% = 0,8`.",
              "Kalikan pengali sisa: `0,7 × 0,8 = 0,56` (`56%`).",
              "Kalikan dengan harga label: `0,56 × Rp400.000 = Rp224.000`.",
            ],
            answer: "`Rp224.000`",
            shortcutNote:
              "Cek diskon tunggal setara: `30% + 20% - (30% × 20%) = 50% - 6% = 44%`, sehingga sisa bayar `100% - 44% = 56%`.",
          },
          {
            problem:
              "Harga suatu komoditas naik `20%` pada hari Senin lalu turun `20%` pada hari Selasa. Berapa persen perubahan harga akhirnya dibanding posisi semula?",
            steps: [
              "Pengali hari Senin (naik `20%`): `1 + 0,20 = 1,20`.",
              "Pengali hari Selasa (turun `20%`): `1 - 0,20 = 0,80`.",
              "Pengali gabungan: `1,20 × 0,80 = 0,96` (`96%`).",
              "Bandingkan dengan `100%`: `96% - 100% = -4%` (turun `4%`).",
            ],
            answer: "Turun `4%` dari harga semula",
            shortcutNote:
              "Gunakan pintasan naik-turun sama: selalu TURUN sebesar `p^2` (`20% × 20% = 4%`).",
          },
        ],
        commonPitfall:
          "Salah mengira urutan diskon memengaruhi hasil (`30% + 20%` vs `20% + 30%`). Karena perkalian bersifat komutatif (`0,7 × 0,8 = 0,8 × 0,7`), urutan diskon mana yang didahulukan memberi hasil persis sama.",
      },
      {
        stepNumber: "03",
        title: "Aritmatika Sosial: Harga Beli, Harga Jual, Untung & Rugi",
        explanation:
          "Dalam perdagangan, **Harga Beli (`HB`) atau modal selalu bernilai `100%`**. Jika pedagang untung `U%`, maka Harga Jual (`HJ`) setara `(100% + U%) × HB`. Jika rugi `R%`, maka `HJ` setara `(100% - R%) × HB`.\n\nSoal jebakan yang paling sering muncul justru membalik arahnya: `HJ` dan persentase untung/rugi diketahui, lalu kamu diminta mencari `HB`. Karena `HB` yang dicari, lakukan **pembagian** dengan faktor pengalinya (`HB = HJ ÷ (1 ± %)`), bukan mengurangkan persentase dari `HJ`.",
        formula:
          "Jual Untung: `HJ = HB × (100% + U%)` | Jual Rugi: `HJ = HB × (100% - R%)` | Cari HB Untung: `HB = HJ ÷ (1 + U%)` | Cari HB Rugi: `HB = HJ ÷ (1 - R%)`",
        contrastive: {
          incorrectApproach:
            "Barang dijual `Rp120.000` dengan untung `20%`, lalu mencari harga beli via `120.000 - (20% × 120.000) = Rp96.000`.",
          correctApproach:
            "Karena `Rp120.000` mewakili `120%` dari modal, maka `HB = Rp120.000 ÷ 1,2 = Rp100.000`.",
          reason:
            "Jika modal benar `Rp96.000`, untung `20%` hanya `Rp19.200` sehingga harga jualnya `Rp115.200`, bukan `Rp120.000`.",
        },
        examples: [
          {
            problem:
              "Seorang pedagang menjual tas seharga `Rp270.000` dan menanggung rugi `10%`. Berapa harga beli tas tersebut?",
            steps: [
              "Rugi `10%` berarti harga jual adalah `100% - 10% = 90%` (`0,9`) dari harga beli.",
              "Tulis persamaan: `0,9 × HB = Rp270.000`.",
              "Hitung `HB = Rp270.000 ÷ 0,9 = Rp300.000`.",
            ],
            answer: "`Rp300.000`",
            shortcutNote:
              "Uji cepat: `Rp300.000` dipotong `10%` (`Rp30.000`) tepat menjadi `Rp270.000`.",
          },
          {
            problem:
              "Sepasang sepatu dibeli dengan modal `Rp320.000`. Jika penjual menargetkan keuntungan `25%`, berapa harga jualnya?",
            steps: [
              "Untung `25%` berarti `HJ = 125% × HB = (5/4) × HB`.",
              "Hitung `(5/4) × Rp320.000 = 5 × Rp80.000 = Rp400.000`.",
            ],
            answer: "`Rp400.000`",
          },
        ],
        commonPitfall:
          "Menghitung persentase untung dari harga jual. Kecuali soal secara eksplisit menyatakan 'untung 20% dari harga jual', standar ujian CPNS dan BUMN selalu berbasis Harga Beli.",
      },
      {
        stepNumber: "04",
        title: "Bunga Tunggal Bank & Bruto-Neto-Tara",
        explanation:
          "Pada **bunga tunggal**, suku bunga tahunan (`p%` per tahun) selalu dihitung dari modal awal (`M`). Jika lama menabung hanya `n` bulan, kalikan dengan proporsi tahun `n/12`: `Bunga = (n/12) × p% × M`.\n\nPada **bruto-neto-tara**, ingat rumus sederhana `Bruto = Neto + Tara` (berat kotor = berat bersih + berat kemasan). Persentase tara selalu dihitung dari **Bruto**, sedangkan harga jual komoditas (seperti beras atau gula) dihitung dari berat bersih (**Neto**).",
        formula:
          "Bunga n Bulan: `B = (n/12) × p% × Modal` | Total Tabungan: `M_akhir = Modal + Bunga` | Berat Kemasan: `Bruto = Neto + Tara` | Persen Tara: `Tara = %Tara × Bruto`",
        examples: [
          {
            problem:
              "Dinda menabung `Rp6.000.000` di bank dengan bunga tunggal `8%` per tahun. Berapa total tabungan Dinda setelah `9` bulan?",
            steps: [
              "Hitung proporsi tahun: `9/12 = 3/4` tahun.",
              "Hitung suku bunga efektif selama `9` bulan: `(3/4) × 8% = 6%`.",
              "Hitung nominal bunga: `6% × Rp6.000.000 = Rp360.000`.",
              "Tambahkan ke modal awal: `Rp6.000.000 + Rp360.000 = Rp6.360.000`.",
            ],
            answer: "`Rp6.360.000`",
            shortcutNote:
              "Kalikan `(n/12) × p%` terlebih dahulu sebelum mengalikan dengan jutaan rupiah agar angkanya kecil (`6%`).",
          },
          {
            problem:
              "Satu karung beras memiliki bruto `50 kg` dan tara `2%`. Jika harga beras bersih `Rp14.000/kg`, berapa total harga beras dalam karung tersebut?",
            steps: [
              "Hitung berat karung (tara): `2% × 50 kg = 1 kg`.",
              "Hitung berat bersih (neto): `50 kg - 1 kg = 49 kg`.",
              "Hitung total harga dengan distributif: `49 × Rp14.000 = (50 - 1) × 14.000 = 700.000 - 14.000 = Rp686.000`.",
            ],
            answer: "`Rp686.000`",
          },
        ],
        commonPitfall:
          "Lupa membaca apakah pertanyaan meminta **besar bunganya saja** atau **total tabungan akhir (modal + bunga)**, serta lupa membagi jumlah bulan dengan `12`.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Bertahap Manual (35 detik)",
      basic:
        "Soal: Barang `Rp500.000` didiskon `20% + 25%`. Diskon 1 = `20% × 500.000 = 100.000` -> sisa `400.000`. Diskon 2 = `25% × 400.000 = 100.000` -> harga akhir `300.000`.",
      standardLabel: "Cara Diskon Tunggal Setara (20 detik)",
      standard:
        "Hitung `d_eq = 20% + 25% - (20% × 25%) = 45% - 5% = 40%`. Harga bayar = `60% × Rp500.000 = Rp300.000`.",
      shortcutLabel: "Cara Pengali Pecahan Kilat (8 detik)",
      shortcut:
        "Sisa bayar `20%` adalah `4/5`, sisa bayar `25%` adalah `3/4`. Kalikan `(4/5) × (3/4) = 3/5` (coret angka `4`!). Langsung `(3/5) × Rp500.000 = Rp300.000`.",
      analysis:
        "Mengubah faktor pengali sisa menjadi pecahan (`4/5 × 3/4`) sering memunculkan pencoretan silang otomatis, sehingga harga akhir terbaca nyaris instan.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Identifikasi Posisi Basis 100%",
        question: "Apakah nilai mula-mula (Harga Awal / Harga Beli / Modal) diketahui atau justru ditanyakan?",
        branches: [
          {
            condition: "Nilai awal diketahui, mencari nilai akhir",
            outcome: "Kalikan nilai awal dengan faktor pengali `(1 ± p%)`.",
            rule: "Untuk perubahan bertingkat, kalikan semua faktor pengali secara berurutan.",
          },
          {
            condition: "Nilai akhir diketahui, mencari nilai awal (Harga Beli / Harga Sebelum Diskon)",
            outcome: "Bagi nilai akhir dengan faktor pengali `(1 ± p%)`.",
            rule: "Jangan pernah mengurangi persentase langsung dari harga akhir.",
          },
        ],
      },
      {
        step: "Langkah 2: Evaluasi Soal Bunga atau Kemasan",
        question: "Apakah soal melibatkan waktu menabung atau berat kotor-bersih?",
        branches: [
          {
            condition: "Bunga tunggal dalam bulan (`n` bulan)",
            outcome: "Sederhanakan `(n/12) × p%` terlebih dahulu sebelum dikali modal.",
            rule: "Cek apakah yang ditanya nominal bunga saja atau saldo akhir.",
          },
          {
            condition: "Bruto, Neto, dan Tara",
            outcome: "Hitung `Tara = %Tara × Bruto`, lalu `Neto = Bruto - Tara`.",
            rule: "Harga jual komoditas selalu dikalikan dengan Neto.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Aritmatika sosial (untung-rugi, diskon ganda, bunga tabungan) masuk kategori soal cerita TIU Numerik yang nyaris pasti hadir 2 hingga 3 nomor setiap sesi SKD.",
      bumnApplication:
        "Dalam TKD BUMN dan tes masuk perbankan (PCPM BI / ODP), pemahaman bunga tunggal, margin keuntungan, dan perubahan persentase menjadi ukuran langsung ketajaman literasi finansial.",
      lpdpScoringImpact:
        "Soal persentase bertingkat dan kenaikan-penurunan basis baru adalah favorit pembuat soal Penalaran Kuantitatif LPDP karena mudah menjebak peserta yang hanya menghafal rumus permukaan.",
    },
    questions: [
      {
        id: "m03-q1",
        difficulty: "Dasar",
        question: "Berapakah nilai dari `32% dari 25` ditambah `18% dari 50`?",
        options: ["15", "16", "17", "19"],
        correctAnswer: "17",
        ruleReference: "Sifat Simetri Persentase",
        explanation:
          "Tukar posisi persen: `32% dari 25 = 25% dari 32 = 8`, dan `18% dari 50 = 50% dari 18 = 9`. Jumlahnya `8 + 9 = 17`.",
      },
      {
        id: "m03-q2",
        difficulty: "Dasar",
        question:
          "Sebuah toko memberi diskon bertingkat `40% + 20%` pada kemeja seharga `Rp250.000`. Harga yang harus dibayar pembeli adalah ...",
        options: ["Rp100.000", "Rp115.000", "Rp120.000", "Rp130.000"],
        correctAnswer: "Rp120.000",
        ruleReference: "Faktor Pengali Diskon Bertingkat",
        explanation:
          "Pengali sisa bayar adalah `(1 - 0,40) × (1 - 0,20) = 0,6 × 0,8 = 0,48`. Harga bayar = `0,48 × Rp250.000 = Rp120.000`.",
      },
      {
        id: "m03-q3",
        difficulty: "Menengah",
        question:
          "Raka menjual laptop bekas seharga `Rp4.600.000` dan memperoleh keuntungan `15%`. Harga beli laptop tersebut semula adalah ...",
        options: ["Rp3.910.000", "Rp4.000.000", "Rp4.100.000", "Rp4.200.000"],
        correctAnswer: "Rp4.000.000",
        ruleReference: "Mencari Harga Beli dari Harga Jual Untung",
        explanation:
          "Untung `15%` berarti `HJ = 115% × HB = 1,15 × HB`. Maka `HB = Rp4.600.000 ÷ 1,15 = Rp4.000.000`.",
      },
      {
        id: "m03-q4",
        difficulty: "Menengah",
        question:
          "Modal sebesar `Rp12.000.000` ditabung dengan bunga tunggal `9%` per tahun. Setelah `8` bulan, jumlah bunga yang diperoleh adalah ...",
        options: ["Rp640.000", "Rp720.000", "Rp810.000", "Rp900.000"],
        correctAnswer: "Rp720.000",
        ruleReference: "Rumus Bunga Tunggal Bulanan",
        explanation:
          "Hitung persentase bunga 8 bulan: `(8/12) × 9% = (2/3) × 9% = 6%`. Nominal bunga = `6% × Rp12.000.000 = Rp720.000`.",
      },
      {
        id: "m03-q5",
        difficulty: "Lanjutan",
        question:
          "Harga suatu komoditas naik `25%` pada kuartal pertama. Agar harganya kembali tepat ke harga semula, berapa persen penurunan yang diperlukan dari harga baru?",
        options: ["15%", "20%", "22,5%", "25%"],
        correctAnswer: "20%",
        ruleReference: "Perubahan Basis Persentase",
        explanation:
          "Misalkan harga awal `100`. Setelah naik `25%`, harga baru menjadi `125`. Untuk kembali ke `100`, harus turun `25` dari basis baru `125`: `(25 / 125) × 100% = (1/5) × 100% = 20%`.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m03-err1",
        flawLocation: "Menjumlahkan langsung persentase diskon bertingkat",
        flawedWork:
          "Diskon `30% + 10% = 40%`, maka barang `Rp200.000` dibayar `60% × Rp200.000 = Rp120.000`.",
        correctedWork:
          "Pengali sisa bayar `0,7 × 0,9 = 0,63`, maka harga bayar `0,63 × Rp200.000 = Rp126.000` (diskon efektif `37%`).",
        reason:
          "Diskon `10%` kedua hanya memotong `70%` sisa harga (`7%`), bukan memotong penuh `10%` dari harga label awal.",
      },
      {
        id: "m03-err2",
        flawLocation: "Menghitung harga beli dengan memotong persen untung dari harga jual",
        flawedWork:
          "Dijual `Rp360.000` untung `20%`, maka `HB = 360.000 - (20% × 360.000) = Rp288.000`.",
        correctedWork:
          "Karena `Rp360.000` adalah `120%` dari modal, maka `HB = Rp360.000 ÷ 1,2 = Rp300.000`.",
        reason:
          "Persentase untung selalu dihitung dari Harga Beli (`100%`), bukan dari Harga Jual (`120%`).",
      },
    ],
  },

  {
    id: "mod-04-pangkat-akar",
    moduleNumber: 4,
    phaseNumber: 1,
    phaseName: "Fase 1: Fondasi Aritmatika & Pecahan",
    tone: "c-rose",
    title: "Eksponen, Bentuk Akar & Aproksimasi Cepat",
    subtitle:
      "Tujuh hukum eksponen, penyederhanaan serta rasionalisasi bentuk akar, taksiran akar kuadrat tanpa kalkulator, dan komparasi pangkat besar.",
    levelBadge: "Fase 1 · Modul 04",
    estimatedMinutes: 18,
    linkedExerciseType: "Quantitative Reasoning",
    tags: ["eksponen", "pangkat", "akar kuadrat", "aproksimasi", "rasionalisasi"],
    mentalModelIntro:
      "Ketika soal menampilkan ekspresi seperti `(8^2 × 4^3) ÷ 16^2` atau memintamu mengurutkan `2^60`, `3^45`, dan `5^30`, panik adalah reaksi paling wajar jika kamu mencoba menghitung nilainya secara harfiah. Tidak ada manusia yang bisa menghitung `2^60` di atas kertas buram ujian, dan pembuat soal pun tahu itu.\n\nRahasia soal eksponen dan akar adalah **menyamakan bahasa** sebelum berhitung: ubah semua angka besar menjadi basis bilangan prima kecil (`2`, `3`, `5`), atau samakan pangkatnya memakai FPB. Begitu basis atau pangkatnya sejajar, angka triliunan langsung menciut menjadi perbandingan bilangan dua digit.\n\nDi modul penutup Fase 1 ini, kamu akan menguasai 7 hukum eksponen tanpa keliru tanda negatif, menyederhanakan dan merasionalkan akar, menaksir nilai akar non-bulat secara akurat tanpa kalkulator, serta membandingkan pangkat raksasa dalam hitungan detik.",
    goldenRules: [
      "Pangkat negatif berarti kebalikan pecahan (`a^(-n) = 1/a^n`), BUKAN bilangan negatif; dan pangkat nol dari bilangan tak nol selalu `1` (`a^0 = 1`).",
      "Akar hanya bisa digabung pada perkalian dan pembagian (`√a × √b = √(ab)`), TIDAK PERNAH pada penjumlahan (`√9 + √16 = 7`, bukan `√25`).",
      "Taksir `√N` tanpa kalkulator dengan mengapit kuadrat sempurna `n^2 < N < (n+1)^2` lalu pakai rumus `√N ≈ n + (N - n^2)/(2n)`.",
      "Untuk membandingkan pangkat besar seperti `2^50` vs `3^30`, bagi semua pangkat dengan FPB-nya (`10`) sehingga berubah menjadi `32^10` vs `27^10`.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "7 Hukum Dasar Eksponen & Konversi Basis Prima",
        explanation:
          "Seluruh soal pangkat di ujian CAT bertumpu pada tujuh hukum dasar berikut (dengan syarat basis `a, b ≠ 0`):\n\n1. Perkalian basis sama: `a^m × a^n = a^(m + n)`\n2. Pembagian basis sama: `a^m ÷ a^n = a^(m - n)`\n3. Pangkat dipangkatkan: `(a^m)^n = a^(m × n)`\n4. Pangkat perkalian: `(a × b)^n = a^n × b^n`\n5. Pangkat pembagian: `(a / b)^n = a^n / b^n`\n6. Pangkat nol: `a^0 = 1`\n7. Pangkat negatif: `a^(-n) = 1 / a^n`\n\nStrategi tercepat saat bertemu angka seperti `4`, `8`, `16`, `27`, `81`, atau `125` adalah segera memecahnya ke basis prima `2`, `3`, atau `5`.",
        diagram: {
          kind: "exponent-rules",
          title: "Peta 7 Hukum Eksponen dan Transformasi Basis Prima",
          caption:
            "Ubah 4, 8, 16 ke basis 2 (atau 9, 27, 81 ke basis 3) agar perkalian dan pembagian cukup diselesaikan lewat tambah-kurang eksponen.",
        },
        formula:
          "Kali & Bagi: `a^m×a^n = a^(m+n)`, `a^m÷a^n = a^(m-n)` | Pangkat Lapis: `(a^m)^n = a^(mn)` | Pangkat Nol: `a^0 = 1` (`a ≠ 0`) | Pangkat Negatif: `a^(-n) = 1/a^n`",
        contrastive: {
          incorrectApproach: "`(2^3)^2 = 2^(3 + 2) = 2^5 = 32` dan `3^(-2) = -9`",
          correctApproach: "`(2^3)^2 = 2^(3 × 2) = 2^6 = 64` dan `3^(-2) = 1 / 3^2 = 1/9`",
          reason:
            "Eksponen dijumlahkan saat dua bilangan berpangkat dikalikan (`2^3 × 2^2`), sedangkan pangkat di luar kurung dikalikan. Pangkat negatif membalik posisi ke penyebut, bukan memberi tanda minus.",
        },
        examples: [
          {
            problem: "Sederhanakan nilai dari `(8^2 × 4^3) ÷ 16^2`.",
            steps: [
              "Ubah semua bilangan ke basis prima `2`: `8 = 2^3`, `4 = 2^2`, dan `16 = 2^4`.",
              "Terapkan hukum pangkat dipangkatkan: `((2^3)^2 × (2^2)^3) ÷ (2^4)^2 = (2^6 × 2^6) ÷ 2^8`.",
              "Jumlahkan pangkat perkalian lalu kurangkan pangkat pembagian: `2^(6 + 6 - 8) = 2^4`.",
              "Hitung nilai akhirnya: `2^4 = 16`.",
            ],
            answer: "`16`",
            shortcutNote:
              "Tanpa menyentuh `64 × 64 ÷ 256`, kamu cukup menghitung `6 + 6 - 8 = 4` -> `2^4 = 16`.",
          },
          {
            problem: "Hitung nilai dari `2^(-3) + 4^(-1) + 7^0`.",
            steps: [
              "Ubah pangkat negatif dan nol: `2^(-3) = 1/8`, `4^(-1) = 1/4 = 2/8`, dan `7^0 = 1`.",
              "Jumlahkan ketiganya: `1/8 + 2/8 + 1 = 3/8 + 1 = 1 3/8`.",
              "Dalam bentuk desimal istimewa (`3/8 = 0,375`), nilainya `1,375`.",
            ],
            answer: "`1 3/8` atau `1,375`",
          },
        ],
        commonPitfall:
          "Mengira `2^3 + 2^3 = 2^6`. Hukum penjumlahan eksponen hanya berlaku untuk PERKALIAN (`2^3 × 2^3 = 2^6`), sedangkan `2^3 + 2^3 = 2 × 2^3 = 2^4 = 16`.",
      },
      {
        stepNumber: "02",
        title: "Menyederhanakan & Merasionalkan Bentuk Akar",
        explanation:
          "Untuk menyederhanakan akar seperti `√75`, pecah angka di dalam akar menjadi perkalian **bilangan kuadrat sempurna terbesar** (`4, 9, 16, 25, 36, 49...`) dengan faktor sisanya: `√75 = √(25 × 3) = 5√3`. Penjumlahan dan pengurangan hanya bisa dilakukan pada akar sejenis (`p√c ± q√c = (p ± q)√c`).\n\nJika bentuk akar berada di penyebut pecahan seperti `k / (√a - √b)`, rasionalkan dengan mengalikan bentuk **sekawannya** `(√a + √b) / (√a + √b)` sehingga penyebut berubah rapi menjadi `a - b` berdasarkan identitas `(√a - √b)(√a + √b) = a - b`.",
        formula:
          "Pecah Kuadrat: `√(a^2 × b) = a√b` | Akar Sejenis: `p√c ± q√c = (p ± q)√c` | Rasional Tunggal: `k/√a = (k√a)/a` | Sekawan: `k/(√a - √b) = k(√a + √b)/(a - b)`",
        contrastive: {
          incorrectApproach: "`√9 + √16 = √(9 + 16) = √25 = 5`",
          correctApproach: "`√9 + √16 = 3 + 4 = 7`",
          reason:
            "Tanda akar tidak boleh digabung melintasi operasi tambah atau kurang; penggabungan `√a × √b = √(ab)` hanya sah pada perkalian dan pembagian.",
        },
        examples: [
          {
            problem: "Sederhanakan `√75 + √48 - √27`.",
            steps: [
              "Pecah tiap akar dengan faktor kuadrat sempurna: `√75 = √(25 × 3) = 5√3`, `√48 = √(16 × 3) = 4√3`, dan `√27 = √(9 × 3) = 3√3`.",
              "Karena semua sudah sejenis (`√3`), gabungkan koefisiennya: `(5 + 4 - 3)√3`.",
              "Diperoleh hasil akhir `6√3`.",
            ],
            answer: "`6√3`",
          },
          {
            problem: "Rasionalkan penyebut dari pecahan `10 / (√7 - √2)`.",
            steps: [
              "Kalikan pembilang dan penyebut dengan sekawan penyebut, yaitu `(√7 + √2)`.",
              "Hitung penyebut: `(√7 - √2)(√7 + √2) = 7 - 2 = 5`.",
              "Sederhanakan pembilang dan penyebut: `10(√7 + √2) / 5 = 2(√7 + √2) = 2√7 + 2√2`.",
            ],
            answer: "`2√7 + 2√2`",
            shortcutNote:
              "Langsung hitung selisih angka di dalam akar (`7 - 2 = 5`), bagi angka pembilang `10 ÷ 5 = 2`, lalu kalikan dengan tanda kebalikan (`√7 + √2`).",
          },
        ],
        commonPitfall:
          "Lupa mengubah tanda minus menjadi plus (atau sebaliknya) saat mengalikan sekawan, serta lupa membagikan hasil penyederhanaan ke kedua suku di dalam kurung.",
      },
      {
        stepNumber: "03",
        title: "Taksiran Akar Kuadrat Tanpa Kalkulator",
        explanation:
          "Di soal CAT, kamu sering diminta menaksir akar non-bulat seperti `√53` atau `√115`. Kunci utamanya adalah hafal kuadrat sempurna minimal dari `1^2` sampai `25^2` (`11^2 = 121`, `12^2 = 144`, `13^2 = 169`, `14^2 = 196`, `15^2 = 225`, hingga `25^2 = 625`).\n\nApit bilangan `N` di antara dua kuadrat sempurna terdekat `n^2 < N < (n + 1)^2`, lalu gunakan rumus aproksimasi linear cepat `√N ≈ n + (N - n^2) / (2n)`. Untuk ketajaman ekstra di setengah rentang, manfaatkan trik kuadrat berakhiran `5` dari Modul 01 (misalnya `7,5^2 = 56,25` untuk melihat apakah `√53` di bawah atau di atas `7,5`).",
        formula:
          "Apit Kuadrat: `n^2 < N < (n+1)^2` | Aproksimasi: `√N ≈ n + (N - n^2)/(2n)` | Uji Tengah: pakai `(n,5)^2` (trik akhir 5) | Kuadrat Kunci: hafal `1^2` s.d. `25^2`",
        examples: [
          {
            problem: "Taksir nilai `√53` hingga satu angka di belakang koma tanpa kalkulator.",
            steps: [
              "Apit `53` dengan kuadrat sempurna terdekat: `7^2 = 49 < 53 < 64 = 8^2`, jadi ambil `n = 7`.",
              "Hitung selisih ke kuadrat bawah: `53 - 49 = 4`.",
              "Substitusi ke rumus: `7 + 4 / (2 × 7) = 7 + 4/14 = 7 + 2/7 ≈ 7,28`.",
              "Dibulatkan satu desimal menjadi `7,3` (nilai eksak kalkulator `7,280...`).",
            ],
            answer: "Sekitar `7,3` (`7,28`)",
            shortcutNote:
              "Cek batas tengah: `7,5^2 = 56,25`. Karena `53 < 56,25`, kamu langsung tahu `√53` pasti kurang dari `7,5`.",
          },
          {
            problem: "Tentukan bilangan bulat terdekat dari hasil `√200 + √85`.",
            steps: [
              "Untuk `√200`: `14^2 = 196`, jadi `√200 ≈ 14 + (200 - 196) / 28 = 14 + 4/28 ≈ 14,14`.",
              "Untuk `√85`: `9^2 = 81`, jadi `√85 ≈ 9 + (85 - 81) / 18 = 9 + 4/18 ≈ 9,22`.",
              "Jumlahkan keduanya: `14,14 + 9,22 = 23,36`.",
              "Bilangan bulat terdekat dari `23,36` adalah `23`.",
            ],
            answer: "`23`",
          },
        ],
        commonPitfall:
          "Memakai `n` yang terlalu jauh dari `N` sehingga galat aproksimasi membesar. Selalu pilih kuadrat sempurna yang paling dekat dengan `N` (boleh juga mendekati dari atas dengan `n - (n^2 - N)/(2n)`).",
      },
      {
        stepNumber: "04",
        title: "Membandingkan Bilangan Berpangkat Besar",
        explanation:
          "Saat diminta menentukan mana yang lebih besar antara `2^50` dan `3^30`, basisnya berbeda (`2` vs `3`) dan pangkatnya juga berbeda (`50` vs `30`). Solusinya adalah **menyamakan pangkat** menggunakan FPB dari semua eksponen yang ada.\n\nDengan hukum `(a^m)^k = a^(mk)`, kita pecah setiap eksponen menjadi kelipatan FPB-nya (`k`). Begitu pangkat luarnya sudah identik, cukup bandingkan bilangan basis di dalam kurung.",
        formula:
          "Basis Sama: `a^x vs a^y` -> bandingkan `x` vs `y` | Pangkat Sama: `a^k vs b^k` -> bandingkan `a` vs `b` | FPB Pangkat: bagi semua eksponen dengan FPB | Pangkat Pecahan: `a^(m/n) = (n√a)^m`",
        examples: [
          {
            problem: "Manakah yang lebih besar antara `2^50` dan `3^30`?",
            steps: [
              "Cari FPB dari eksponen `50` dan `30`, yaitu `10`.",
              "Ubah masing-masing ke pangkat luar `10`: `2^50 = (2^5)^10 = 32^10`.",
              "Ubah bilangan kedua: `3^30 = (3^3)^10 = 27^10`.",
              "Karena `32 > 27` dan pangkat luarnya sama positif (`10`), maka `2^50 > 3^30`.",
            ],
            answer: "`2^50` lebih besar dari `3^30`",
          },
          {
            problem: "Urutkan bilangan berikut dari terkecil ke terbesar: `2^60`, `3^45`, `5^30`.",
            steps: [
              "Cari FPB dari eksponen `60`, `45`, dan `30`, yaitu `15`.",
              "Tulis ulang ketiganya berpangkat `15`: `2^60 = (2^4)^15 = 16^15`, `3^45 = (3^3)^15 = 27^15`, dan `5^30 = (5^2)^15 = 25^15`.",
              "Bandingkan basis dalamnya: `16 < 25 < 27`.",
              "Urutan terkecil ke terbesar adalah `2^60 < 5^30 < 3^45`.",
            ],
            answer: "`2^60`, `5^30`, `3^45`",
            shortcutNote:
              "Jangan terkecoh oleh besarnya basis (`5`) atau besarnya pangkat (`60`) secara terpisah; hanya perbandingan setelah pangkat disamakan yang valid.",
          },
        ],
        commonPitfall:
          "Mengira bilangan dengan basis paling besar (`5^30`) atau pangkat paling besar (`2^60`) otomatis yang terbesar. Faktanya `3^45` mengalahkan keduanya.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Hitung Langsung (Gagal di CAT)",
      basic:
        "Soal: Urutkan `3^44`, `4^33`, dan `5^22` dari terbesar. Mencoba mengalikan `3 × 3 × 3...` hingga 44 kali mustahil selesai karena hasilnya mencapai 21 digit.",
      standardLabel: "Cara Aproksimasi Logaritma (40 detik)",
      standard:
        "Menaksir `44 × log 3 ≈ 44 × 0,477 = 20,99`, `33 × log 4 ≈ 33 × 0,602 = 19,87`, dan `22 × log 5 ≈ 22 × 0,699 = 15,38`. Akurat, tetapi bergantung pada hafalan logaritma dan perkalian desimal.",
      shortcutLabel: "Cara FPB Eksponen (8 detik)",
      shortcut:
        "Ambil FPB dari `44, 33, 22`, yaitu `11`. Ubah menjadi `(3^4)^11 = 81^11`, `(4^3)^11 = 64^11`, dan `(5^2)^11 = 25^11`. Karena `81 > 64 > 25`, urutannya langsung `3^44 > 4^33 > 5^22`.",
      analysis:
        "Trik FPB Eksponen membuang seluruh kerumitan angka 20 digit dan menguncinya menjadi tiga bilangan bulat kecil di bawah 100.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Kenali Jenis Masalah Eksponen atau Akar",
        question: "Apa yang diminta soal: menyederhanakan operasi, menaksir akar, atau membandingkan pangkat besar?",
        branches: [
          {
            condition: "Operasi perkalian/pembagian pangkat dengan basis `4, 8, 9, 16, 27`",
            outcome: "Konversi semua bilangan ke basis prima kecil (`2`, `3`, atau `5`).",
            rule: "Gabungkan eksponen dengan penjumlahan (kali) dan pengurangan (bagi).",
          },
          {
            condition: "Membandingkan dua atau tiga bilangan berpangkat besar",
            outcome: "Cari FPB eksponennya lalu samakan pangkat luarnya.",
            rule: "Bandingkan nilai basis di dalam kurung.",
          },
        ],
      },
      {
        step: "Langkah 2: Penanganan Bentuk Akar",
        question: "Apakah bentuk akar berada di penyebut pecahan atau berupa angka non-kuadrat sempurna?",
        branches: [
          {
            condition: "Akar ada di penyebut berbentuk `√a ± √b`",
            outcome: "Kalikan pembilang dan penyebut dengan bentuk sekawannya.",
            rule: "Gunakan `(√a - √b)(√a + √b) = a - b` untuk melenyapkan akar di penyebut.",
          },
          {
            condition: "Menaksir `√N` untuk angka non-kuadrat sempurna",
            outcome: "Apit dengan `n^2 < N < (n+1)^2` lalu hitung `n + (N - n^2)/(2n)`.",
            rule: "Validasi posisi di atas/bawah `n,5` menggunakan trik kuadrat berakhiran `5`.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Penyederhanaan eksponen, penjumlahan bentuk akar, dan perbandingan `X` vs `Y` dengan pangkat besar rutin menjadi soal pembeda di TIU CPNS.",
      bumnApplication:
        "Di TKD BUMN, taksiran akar kuadrat tanpa kalkulator sangat membantu mempercepat eliminasi opsi pada soal numerik berdurasi ketat.",
      lpdpScoringImpact:
        "TBS LPDP Penalaran Kuantitatif kerap menguji hukum pangkat negatif, pangkat nol, serta rasionalisasi sekawan dalam soal aljabar dan perbandingan kuantitas.",
    },
    questions: [
      {
        id: "m04-q1",
        difficulty: "Dasar",
        question: "Hasil dari `(2^5 × 8^2) ÷ 4^4` adalah ...",
        options: ["4", "8", "16", "32"],
        correctAnswer: "8",
        ruleReference: "Konversi Basis Prima & Hukum Eksponen",
        explanation:
          "Ubah ke basis `2`: `8^2 = (2^3)^2 = 2^6` dan `4^4 = (2^2)^4 = 2^8`. Maka `(2^5 × 2^6) ÷ 2^8 = 2^(5 + 6 - 8) = 2^3 = 8`.",
      },
      {
        id: "m04-q2",
        difficulty: "Dasar",
        question: "Bentuk paling sederhana dari `√50 + √32 - √18` adalah ...",
        options: ["4√2", "5√2", "6√2", "8√2"],
        correctAnswer: "6√2",
        ruleReference: "Penyederhanaan Akar Sejenis",
        explanation:
          "Pecah faktor kuadrat sempurna: `√50 = 5√2`, `√32 = 4√2`, dan `√18 = 3√2`. Gabungkan koefisien: `(5 + 4 - 3)√2 = 6√2`.",
      },
      {
        id: "m04-q3",
        difficulty: "Menengah",
        question: "Bentuk rasional dari `12 / (√10 - √6)` adalah ...",
        options: ["2√10 + 2√6", "3√10 - 3√6", "3√10 + 3√6", "4√10 + 4√6"],
        correctAnswer: "3√10 + 3√6",
        ruleReference: "Rasionalisasi Penyebut Sekawan",
        explanation:
          "Kalikan dengan sekawan `(√10 + √6) / (√10 + √6)`. Penyebut menjadi `10 - 6 = 4`. Lalu `12(√10 + √6) / 4 = 3(√10 + √6) = 3√10 + 3√6`.",
      },
      {
        id: "m04-q4",
        difficulty: "Menengah",
        question: "Nilai pendekatan terdekat dari `√115` adalah ...",
        options: ["10,3", "10,5", "10,7", "10,9"],
        correctAnswer: "10,7",
        ruleReference: "Aproksimasi Akar Kuadrat",
        explanation:
          "Karena `10^2 = 100` dan `11^2 = 121`, gunakan batas tengah `10,5^2 = 110,25` (trik akhir 5) sehingga `√115 > 10,5`. Dari atas, `11 - (121 - 115) / 22 = 11 - 6/22 ≈ 10,73` (verifikasi `10,7^2 = 114,49`), sehingga yang terdekat adalah `10,7`.",
      },
      {
        id: "m04-q5",
        difficulty: "Lanjutan",
        question: "Urutan bilangan `2^72`, `3^48`, dan `5^36` dari yang terbesar ke yang terkecil adalah ...",
        options: [
          "2^72, 3^48, 5^36",
          "3^48, 5^36, 2^72",
          "5^36, 2^72, 3^48",
          "5^36, 3^48, 2^72",
        ],
        correctAnswer: "5^36, 3^48, 2^72",
        ruleReference: "Komparasi Pangkat Besar via FPB Eksponen",
        explanation:
          "FPB dari `72`, `48`, dan `36` adalah `12`. Tulis ulang menjadi `2^72 = (2^6)^12 = 64^12`, `3^48 = (3^4)^12 = 81^12`, dan `5^36 = (5^3)^12 = 125^12`. Karena `125 > 81 > 64`, urutan terbesar ke terkecil adalah `5^36, 3^48, 2^72`.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m04-err1",
        flawLocation: "Menggabungkan akar pada operasi penjumlahan",
        flawedWork: "`√36 + √64 = √(36 + 64) = √100 = 10`",
        correctedWork: "`√36 + √64 = 6 + 8 = 14`",
        reason:
          "Akar harus dievaluasi masing-masing sebelum dijumlahkan; `√a + √b` tidak pernah sama dengan `√(a + b)` untuk `a, b > 0`.",
      },
      {
        id: "m04-err2",
        flawLocation: "Menjumlahkan eksponen pada penjumlahan bilangan berpangkat",
        flawedWork: "`2^3 + 2^3 = 2^(3 + 3) = 2^6 = 64`",
        correctedWork: "`2^3 + 2^3 = 2 × 2^3 = 2^4 = 16`",
        reason:
          "Eksponen hanya dijumlahkan saat dua bilangan berpangkat DIKALIKAN (`2^3 × 2^3 = 2^6`). Penjumlahan dua suku identik berarti mengalikannya dengan `2` (`8 + 8 = 16`).",
      },
    ],
  },
];
