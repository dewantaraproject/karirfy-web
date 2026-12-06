import type { LearningModule } from "../../types/modules";

export const PHASE3_MODULES: LearningModule[] = [
  {
    id: "mod-09-aljabar-linear",
    moduleNumber: 9,
    phaseNumber: 3,
    phaseName: "Fase 3: Aljabar, Deret & Peluang",
    tone: "c-mauve",
    title: "Aljabar Dasar, Persamaan Linear & SPLDV",
    subtitle:
      "Menguasai pindah ruas bebas salah tanda, eliminasi SPLDV secepat kilat, identitas kuadrat untuk hitung angka besar, dan translasi soal cerita.",
    levelBadge: "Fase 3 · Modul 09",
    estimatedMinutes: 22,
    linkedExerciseType: "Aljabar",
    tags: [
      "Aljabar Linear",
      "Pertidaksamaan",
      "SPLDV",
      "Identitas Kuadrat",
      "Soal Cerita Umur",
    ],
    mentalModelIntro:
      "Aljabar bukan sekadar menebak huruf `x` dan `y`, melainkan cara berpikir tentang kesetimbangan. Bayangkan setiap persamaan seperti neraca dua lengan: apa pun yang Anda tambahkan, kurangkan, kalikan, atau bagikan di sisi kiri wajib dilakukan secara identik di sisi kanan agar neraca tetap datar. Ketika pola pikir kesetimbangan ini sudah tertanam, istilah 'pindah ruas' tidak lagi terasa seperti sulap hafalan, melainkan konsekuensi logis yang kebal dari salah tanda.\n\nDalam tes CPNS TIU, TKD BUMN, maupun TBS LPDP, soal aljabar jarang menguji perhitungan panjang yang melelahkan. Pembuat soal justru menguji kecerdikan melihat struktur: apakah Anda sadar tanda pertidaksamaan harus berbalik saat dibagi bilangan negatif, apakah Anda bisa langsung menjumlahkan dua persamaan SPLDV untuk menemukan `x + y` dalam 10 detik, dan apakah Anda mengenali pola `a^2 - b^2` saat melihat kuadrat angka besar. Modul ini melatih ketajaman struktur tersebut secara bertahap.",
    goldenRules: [
      "Persamaan adalah neraca seimbang: setiap operasi di ruas kiri wajib diterapkan identik di ruas kanan. Pada pertidaksamaan, mengalikan atau membagi dengan bilangan negatif WAJIB membalik arah tanda (`<` menjadi `>`, `<=` menjadi `>=`).",
      "Sebelum mengeliminasi SPLDV satu per satu, cek target soal terlebih dahulu: jika yang ditanyakan adalah `x + y` atau `x - y`, sering kali cukup menjumlahkan atau mengurangkan kedua persamaan secara langsung.",
      "Hafalkan tiga identitas wajib: `(a + b)^2 = a^2 + 2ab + b^2`, `(a - b)^2 = a^2 - 2ab + b^2`, dan `a^2 - b^2 = (a - b)(a + b)`. Identitas selisih kuadrat mengubah kuadrat angka besar menjadi perkalian dua angka bulat sederhana.",
      "Dalam soal cerita umur, pergeseran waktu (`t` tahun lalu atau `t` tahun lagi) berlaku serentak bagi SEMUA tokoh, sedangkan selisih umur dua orang selalu tetap sepanjang waktu.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Konsep Kesetimbangan, Pindah Ruas & Pembalikan Tanda Pertidaksamaan",
        explanation:
          "Saat menyelesaikan persamaan linear satu variabel seperti `ax + b = cx + d`, tujuan utama kita adalah mengumpulkan seluruh suku bervariabel di satu ruas dan konstanta di ruas lainnya. Kaidah 'pindah ruas ganti tanda' sebenarnya adalah singkatan dari menambah atau mengurangkan bilangan yang sama pada kedua sisi neraca.\n\nPerhatian khusus wajib diberikan pada **pertidaksamaan linear** (`<`, `>`, `<=`, `>=`). Menambah atau mengurangkan kedua ruas dengan bilangan apa pun TIDAK mengubah arah tanda. Mengalikan atau membagi dengan bilangan positif juga menjaga arah tanda. Namun, begitu kedua ruas dikalikan atau dibagi dengan **bilangan negatif**, urutan bilangan pada garis bilangan ikut terbalik (contoh: `2 < 5`, tetapi saat dikali `-1` menjadi `-2 > -5`). Oleh karena itu, arah tanda pertidaksamaan wajib dibalik seketika.",
        diagram: {
          kind: "balance-scale",
          title: "Visualisasi Neraca Kesetimbangan Aljabar",
          caption:
            "Telusuri tiap tahap penyederhanaan `2x + 4 = 10` untuk melihat mengapa kedua lengan timbangan tetap setara hingga `x = 3`.",
        },
        formula:
          "Kesetimbangan: `A = B` ⇒ `A ± c = B ± c` | Kali Positif: `a < b` dan `c > 0` ⇒ `ac < bc` | Kali Negatif: `a < b` dan `c < 0` ⇒ `ac > bc` | Pembagi Negatif: Tanda `<` dan `>` wajib berbalik",
        contrastive: {
          incorrectApproach:
            "`7 - 4x >= 23` -> `-4x >= 16` -> langsung dibagi `-4` tanpa membalik tanda menjadi `x >= -4`.",
          correctApproach:
            "`7 - 4x >= 23` -> `-4x >= 16` -> bagi kedua ruas dengan `-4` sekaligus balik tanda menjadi `x <= -4`.",
          reason:
            "Uji dengan `x = 0` (yang memenuhi `x >= -4`): `7 - 4(0) = 7`, padahal `7 >= 23` salah. Sebaliknya, uji `x = -5` (memenuhi `x <= -4`): `7 - 4(-5) = 27 >= 23` benar.",
        },
        examples: [
          {
            problem: "Tentukan nilai `x` yang memenuhi persamaan `3(2x - 5) = 4x + 7`.",
            steps: [
              "Buka tanda kurung dengan sifat distributif: `6x - 15 = 4x + 7`.",
              "Kurangkan `4x` pada kedua ruas agar variabel terkumpul di kiri: `6x - 4x - 15 = 7` -> `2x - 15 = 7`.",
              "Tambahkan `15` pada kedua ruas: `2x = 7 + 15` -> `2x = 22`.",
              "Bagi kedua ruas dengan `2`: `x = 11`.",
            ],
            answer: "`x = 11`",
            shortcutNote:
              "Selalu periksa balik ke soal awal dalam 3 detik: ruas kiri `3(22 - 5) = 51`, ruas kanan `4(11) + 7 = 51`. Cocok mutlak.",
          },
          {
            problem: "Tentukan himpunan penyelesaian pertidaksamaan `7 - 4x >= 23`.",
            steps: [
              "Kurangkan `7` di kedua ruas: `-4x >= 23 - 7` -> `-4x >= 16`.",
              "Bagi kedua ruas dengan `-4`. Karena pembagi negatif, balik tanda `>=` menjadi `<=`.",
              "Diperoleh `x <= 16 / (-4)` -> `x <= -4`.",
            ],
            answer: "`x <= -4`",
            shortcutNote:
              "Ingin bebas dari risiko lupa balik tanda? Pindahkan `-4x` ke kanan agar positif: `7 - 23 >= 4x` -> `-16 >= 4x` -> `-4 >= x`, yaitu `x <= -4`.",
          },
        ],
        commonPitfall:
          "Kesalahan paling sering saat membuka kurung bertanda negatif, misalnya `10 - 2(x - 3)`, adalah hanya mengalikan `-2` ke `x` lalu lupa mengalikan `-2` ke `-3`. Hasil yang benar adalah `10 - 2x + 6 = 16 - 2x`, bukan `10 - 2x - 6`.",
      },
      {
        stepNumber: "02",
        title: "SPLDV Cepat: Eliminasi, Substitusi & Pintasan Jumlah Langsung",
        explanation:
          "Sistem Persamaan Linear Dua Variabel (SPLDV) berbentuk `a1x + b1y = c1` dan `a2x + b2y = c2`. Secara standar, Anda memiliki dua senjata utama: **substitusi** (efektif saat ada variabel berkoefisien `1` atau `-1`) dan **eliminasi** (efektif dengan menyamakan salah satu koefisien lalu menjumlahkan atau mengurangkan kedua persamaan).\n\nNamun, pada ujian berbasis waktu seperti TIU dan TBS LPDP, perhatikan terlebih dahulu **apa yang ditanyakan soal**. Sering kali soal tidak meminta nilai `x` dan `y` secara terpisah, melainkan menanyakan `x + y`, `x - y`, atau `2x + 2y`. Jika koefisien `x` dan `y` saling bertukar (simetris), misalnya `5x + 3y` dan `3x + 5y`, menjumlahkan atau mengurangkan kedua persamaan langsung memberi jawabannya tanpa perlu mencari `x` dan `y` satu per satu.",
        formula:
          "Substitusi: Isolasi variabel berkoefisien `1` | Eliminasi: Samakan koefisien lalu kurangi/jumlahkan | Pintasan Jumlah: Koefisien simetris `ax + by` dan `bx + ay` | Target Langsung: Cari `x + y` atau `x - y` tanpa pisah",
        contrastive: {
          incorrectApproach:
            "Untuk mencari `x + y` dari `5x + 3y = 31` dan `3x + 5y = 25`, langsung mengalikan silang dengan `3` dan `5` (`15x + 9y = 93` dan `15x + 25y = 125`) sehingga membuang 45 detik.",
          correctApproach:
            "Jumlahkan kedua persamaan secara langsung: `(5x + 3x) + (3y + 5y) = 31 + 25` -> `8x + 8y = 56` -> bagi `8` diperoleh `x + y = 7` dalam 8 detik.",
          reason:
            "Koefisien yang bersilangan menghasilkan koefisien seragam saat dijumlahkan (`5 + 3 = 8`) maupun dikurangkan (`5 - 3 = 2`), sehingga jauh lebih ringkas dan minim risiko salah hitung.",
        },
        examples: [
          {
            problem:
              "Diketahui `5x + 3y = 31` dan `3x + 5y = 25`. Berapakah nilai `x + y`?",
            steps: [
              "Amati koefisien `x` dan `y` yang saling tertukar (`5, 3` dan `3, 5`).",
              "Jumlahkan kedua persamaan langsung: `(5x + 3y) + (3x + 5y) = 31 + 25`.",
              "Sederhanakan: `8x + 8y = 56`, atau `8(x + y) = 56`.",
              "Bagi kedua ruas dengan `8`: `x + y = 7`.",
            ],
            answer: "`7`",
            shortcutNote:
              "Jika soal menanyakan `x - y`, cukup kurangkan persamaan pertama dengan kedua: `2x - 2y = 6` -> `x - y = 3`.",
          },
          {
            problem:
              "Tentukan nilai `x` dan `y` dari sistem `2x + 3y = 19` dan `4x - y = 17`.",
            steps: [
              "Pilih eliminasi `y` karena tanda koefisiennya sudah berlawanan (`+3y` dan `-y`).",
              "Kalikan persamaan kedua dengan `3`: `12x - 3y = 51`.",
              "Jumlahkan dengan persamaan pertama: `(2x + 12x) + (3y - 3y) = 19 + 51` -> `14x = 70` -> `x = 5`.",
              "Substitusi `x = 5` ke `4x - y = 17`: `20 - y = 17` -> `y = 3`.",
            ],
            answer: "`x = 5` dan `y = 3`",
          },
        ],
        commonPitfall:
          "Saat mengurangkan dua persamaan yang mengandung tanda minus, misalnya `(3x - 2y) - (x - 5y)`, banyak peserta menulis `-2y - 5y = -7y`. Padahal `-2y - (-5y) = -2y + 5y = +3y`. Beri tanda kurung mental pada pengurangan suku negatif.",
      },
      {
        stepNumber: "03",
        title: "Identitas Aljabar Wajib & Hitung Cepat Bilangan Besar",
        explanation:
          "Tiga identitas kuadrat klasik adalah mesin pemotong waktu terkuat pada soal numerik ujian negara. Identitas tersebut bukan hanya dipakai untuk variabel `a` dan `b`, melainkan juga untuk mengubah operasi kuadrat angka ratusan atau ribuan menjadi perkalian ringan yang bisa dihitung di kepala.\n\nPerhatikan khusus identitas **selisih dua kuadrat** `a^2 - b^2 = (a - b)(a + b)`. Setiap kali melihat pengurangan dua bilangan kuadrat yang jaraknya dekat (seperti `103^2 - 97^2` atau `502^2 - 498^2`), jangan pernah menghitung kuadratnya satu per satu! Selain itu, identitas turunan `a^2 + b^2 = (a + b)^2 - 2ab` dan `a^2 + b^2 = (a - b)^2 + 2ab` sangat sering muncul saat soal hanya memberi nilai `a + b` (atau `a - b`) beserta `ab`.",
        formula:
          "Kuadrat Jumlah: `(a + b)^2 = a^2 + 2ab + b^2` | Kuadrat Selisih: `(a - b)^2 = a^2 - 2ab + b^2` | Selisih Kuadrat: `a^2 - b^2 = (a - b)(a + b)` | Jumlah Kuadrat: `a^2 + b^2 = (a + b)^2 - 2ab`",
        contrastive: {
          incorrectApproach:
            "Menganggap `(a + b)^2 = a^2 + b^2` atau menghitung `103 × 103` dan `97 × 97` secara bersusun panjang.",
          correctApproach:
            "Selalu sertakan suku tengah `2ab` pada `(a + b)^2`, dan faktorkan `103^2 - 97^2` langsung menjadi `(103 - 97)(103 + 97) = 6 × 200 = 1.200`.",
          reason:
            "Hilangnya suku tengah `2ab` adalah galat aljabar fatal, sedangkan pemfaktoran selisih kuadrat memangkas proses hitung dari 40 detik menjadi 5 detik.",
        },
        examples: [
          {
            problem: "Hitung nilai dari `103^2 - 97^2` tanpa mengkuadratkan secara manual.",
            steps: [
              "Identifikasi pola selisih dua kuadrat `a^2 - b^2 = (a - b)(a + b)` dengan `a = 103` dan `b = 97`.",
              "Hitung selisihnya: `103 - 97 = 6`.",
              "Hitung jumlahnya: `103 + 97 = 200`.",
              "Kalikan keduanya: `6 × 200 = 1.200`.",
            ],
            answer: "`1.200`",
            shortcutNote:
              "Pola ini juga bekerja mundur untuk perkalian simetris: `98 × 102 = (100 - 2)(100 + 2) = 100^2 - 2^2 = 10.000 - 4 = 9.996`.",
          },
          {
            problem:
              "Jika `a + b = 12` dan `ab = 32`, berapakah nilai `a^2 + b^2`?",
            steps: [
              "Gunakan identitas `(a + b)^2 = a^2 + 2ab + b^2`.",
              "Ubah susunannya menjadi `a^2 + b^2 = (a + b)^2 - 2ab`.",
              "Substitusi nilai yang diketahui: `12^2 - 2(32) = 144 - 64 = 80`.",
            ],
            answer: "`80`",
            shortcutNote:
              "Anda tidak perlu mencari nilai `a` dan `b` masing-masing (meski kebetulan di sini `8` dan `4`), karena rumus tetap bekerja bahkan saat akar-akarnya bilangan irasional.",
          },
        ],
        commonPitfall:
          "Tertukar tanda pada dua rumus turunan `a^2 + b^2`: jika yang diketahui `a + b`, maka dikurangi `2ab`; sebaliknya jika yang diketahui `a - b`, maka DITAMBAH `2ab` (`a^2 + b^2 = (a - b)^2 + 2ab`).",
      },
      {
        stepNumber: "04",
        title: "Menerjemahkan Soal Cerita Umur, Harga & Selisih ke Persamaan",
        explanation:
          "Kesulitan utama pada soal cerita aljabar biasanya bukan pada perhitungannya, melainkan saat mengubah kalimat bahasa Indonesia menjadi model matematika yang presisi. Gunakan tiga disiplin penerjemahan berikut:\n\n1. **Tetapkan variabel pada kondisi SEKARANG atau satuan terkecil** (misal `b` = umur Bima sekarang, `p` = harga 1 pulpen).\n2. **Terjemahkan frasa waktu secara serentak**: jika soal menyebut 'enam tahun lagi', maka umur Bima menjadi `b + 6` dan umur Raka menjadi `r + 6`. Jangan lupa menambahkan `+ 6` pada kedua tokoh.\n3. **Cek target pertanyaan di kalimat terakhir**: pastikan Anda tidak berhenti saat menemukan `x` apabila soal ternyata menanyakan `x + y`, umur tokoh lain, atau umur 5 tahun mendatang.",
        formula:
          "Lebih Dari: `A` lebih tua `5` tahun dari `B` ⇒ `A = B + 5` | Kelipatan: Umur `A` tiga kali `B` ⇒ `A = 3B` | Pergeseran Waktu: `t` tahun lalu ⇒ kurangi `t` semua pihak | Cek Kewajaran: Nilai umur dan jumlah barang wajib positif",
        examples: [
          {
            problem:
              "Umur Raka saat ini `3` kali umur Bima. Enam tahun yang akan datang, jumlah umur mereka `60` tahun. Berapakah umur Bima saat ini?",
            steps: [
              "Misalkan umur Bima saat ini = `b`, maka umur Raka saat ini = `3b`.",
              "Enam tahun yang akan datang: umur Bima = `b + 6`, umur Raka = `3b + 6`.",
              "Susun persamaan jumlah umur: `(b + 6) + (3b + 6) = 60`.",
              "Sederhanakan: `4b + 12 = 60` -> `4b = 48` -> `b = 12` tahun.",
            ],
            answer: "`12 tahun`",
            shortcutNote:
              "Cara cepat: jumlah umur `6` tahun lagi adalah `60`, berarti jumlah umur SEKARANG berkurang `2 × 6 = 12` tahun -> `60 - 12 = 48`. Karena rasio `3 : 1` (total `4` bagian), maka umur Bima = `48 / 4 = 12` tahun.",
          },
          {
            problem:
              "Harga `2` buku tulis dan `3` pulpen adalah Rp23.000, sedangkan harga `4` buku tulis dan `1` pulpen adalah Rp26.000. Berapakah harga `1` buku tulis dan `1` pulpen?",
            steps: [
              "Misalkan harga buku = `b` dan harga pulpen = `p`. Diperoleh `2b + 3p = 23.000` dan `4b + p = 26.000`.",
              "Dari persamaan kedua, isolasi `p`: `p = 26.000 - 4b`.",
              "Substitusi ke persamaan pertama: `2b + 3(26.000 - 4b) = 23.000` -> `2b + 78.000 - 12b = 23.000`.",
              "Sederhanakan: `-10b = -55.000` -> `b = 5.500`. Lalu `p = 26.000 - 4(5.500) = 4.000`.",
              "Jumlah harga `1` buku dan `1` pulpen: `5.500 + 4.000 = Rp9.500`.",
            ],
            answer: "`Rp9.500`",
          },
        ],
        commonPitfall:
          "Pada kalimat 'jumlah umur dua orang `6` tahun lagi adalah `60`', kesalahan klasik adalah hanya mengurangi `6` satu kali (`60 - 6 = 54`) untuk mencari jumlah umur sekarang. Padahal ada dua orang, sehingga pengurangannya `2 × 6 = 12` tahun.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Dasar (Substitusi Penuh)",
      basic:
        "Cari nilai `x` secara eksplisit dari persamaan pertama, masukkan pecahan ke persamaan kedua, lalu hitung satu per satu hingga seluruh variabel ditemukan sebelum menjawab target soal.",
      standardLabel: "Cara Standar (Eliminasi Terarah)",
      standard:
        "Samakan koefisien variabel yang tidak ditanyakan agar sekali eliminasi langsung menyisakan variabel target. Untuk soal kuadrat, uraikan dengan identitas baku tanpa mengalikan manual.",
      shortcutLabel: "Trik 30 Detik (Struktur & Simetri)",
      shortcut:
        "Periksa simetri SPLDV (`ax + by` dan `bx + ay`) agar cukup dijumlahkan/dikurangkan sekali jalan. Untuk `a^2 - b^2`, langsung faktorkan `(a - b)(a + b)`. Untuk soal umur, geser total umur sekaligus (`n × t`).",
      analysis:
        "Pada tes berdurasi ketat (rata-rata 50-60 detik per soal TIU), cara dasar sering menjebak peserta ke perhitungan pecahan yang memakan 90 detik lebih. Membaca target soal terlebih dahulu dan memakai pintasan simetri memangkas waktu penyelesaian hingga 60% sekaligus menurunkan peluang salah hitung tanda.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Identifikasi Jenis Soal Aljabar",
        question: "Bentuk persamaan atau ekspresi apa yang muncul di hadapan Anda?",
        branches: [
          {
            condition: "Pertidaksamaan dengan koefisien variabel negatif (misal `5 - 3x > 20`)",
            outcome: "Pindahkan suku negatif ke sisi lain agar positif, atau balik tanda saat membagi bilangan negatif",
            rule: "Hindari pembagian dengan bilangan negatif bila bisa dipindah ruas; jika tetap membagi negatif, segera balik `<` menjadi `>`.",
          },
          {
            condition: "SPLDV yang menanyakan `x + y`, `x - y`, atau kelipatannya",
            outcome: "Coba jumlahkan atau kurangkan kedua persamaan sebelum melakukan eliminasi penuh",
            rule: "Jika koefisien `x` dan `y` simetris atau selisihnya konstan, Anda mendapat jawaban dalam dua baris.",
          },
          {
            condition: "Pengurangan dua kuadrat angka besar (`a^2 - b^2`) atau ekspresi `a^2 + b^2`",
            outcome: "Aktifkan identitas kuadrat (`(a - b)(a + b)` atau `(a ± b)^2 ∓ 2ab`)",
            rule: "Jangan pernah mengkuadratkan bilangan tiga digit secara bersusun jika selisih atau jumlahnya membentuk angka bulat bersih.",
          },
        ],
      },
      {
        step: "Langkah 2: Verifikasi Cepat Sebelum Mengunci Jawaban",
        question: "Apakah hasil aljabar sudah melewati uji kewajaran dan substitusi balik?",
        branches: [
          {
            condition: "Soal berupa persamaan/SPLDV angka konkret",
            outcome: "Substitusi hasil ke persamaan yang BELUM dipakai di langkah terakhir",
            rule: "Jika nilai `x` dan `y` memenuhi kedua persamaan sekaligus, akurasi jawaban 100% terjamin.",
          },
          {
            condition: "Soal cerita umur, jumlah barang, atau harga",
            outcome: "Baca ulang kalimat pertanyaan terakhir (sekarang vs `t` tahun lagi, satu barang vs paket)",
            rule: "Pastikan variabel yang Anda temukan benar-benar sama dengan yang ditanyakan, bukan nilai perantara.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Dalam SKD CPNS TIU (subtes Kemampuan Numerik - Berhitung & Soal Cerita), aljabar linear, identitas kuadrat cepat, dan soal cerita umur/harga muncul konsisten 3 hingga 5 butir per paket CAT. Kesalahan tanda minus dan lupa membalik pertidaksamaan adalah dua penyumbang kehilangan poin terbesar.",
      bumnApplication:
        "Tes Kemampuan Dasar (TKD) BUMN sering mengemas SPLDV ke dalam studi kasus biaya proyek, alokasi anggaran, serta paket produk. Penguasaan pintasan `x + y` dan eliminasi bersih membantu menjaga tempo agar tidak kehabisan waktu pada soal cerita panjang.",
      lpdpScoringImpact:
        "Pada TBS LPDP subtes Penalaran Kuantitatif, identitas aljabar (`a^2 - b^2`, `(a ± b)^2`) kerap digabungkan dengan aljabar abstrak dan perbandingan kuantitatif. Penguasaan manipulasi simbol menghemat waktu berharga untuk soal analisis data berbobot tinggi.",
    },
    questions: [
      {
        id: "m09-q1",
        difficulty: "Dasar",
        question: "Penyelesaian dari pertidaksamaan `5 - 3x > 20` adalah...",
        options: ["x > -5", "x < -5", "x > 5", "x < -8"],
        correctAnswer: "x < -5",
        ruleReference: "Pembalikan Tanda Pertidaksamaan saat Dibagi Negatif",
        explanation:
          "Kurangkan `5` di kedua ruas: `-3x > 20 - 5`, sehingga `-3x > 15`. Saat membagi kedua ruas dengan `-3` (bilangan negatif), tanda `>` wajib berbalik menjadi `<`. Diperoleh `x < 15 / (-3)`, yaitu `x < -5`. Uji balik dengan `x = -6`: `5 - 3(-6) = 5 + 18 = 23 > 20` (benar).",
      },
      {
        id: "m09-q2",
        difficulty: "Dasar",
        question: "Nilai dari `(205^2 - 195^2) / 40` adalah...",
        options: ["100", "400", "10", "40"],
        correctAnswer: "100",
        ruleReference: "Identitas Selisih Dua Kuadrat: a^2 - b^2 = (a - b)(a + b)",
        explanation:
          "Faktorkan pembilang dengan `a^2 - b^2 = (a - b)(a + b)`: `205^2 - 195^2 = (205 - 195)(205 + 195) = 10 × 400 = 4.000`. Selanjutnya bagi dengan `40`: `4.000 / 40 = 100`.",
      },
      {
        id: "m09-q3",
        difficulty: "Menengah",
        question:
          "Jika `7x + 4y = 43` dan `4x + 7y = 34`, maka nilai `x + y` adalah...",
        options: ["9", "11", "5", "7"],
        correctAnswer: "7",
        ruleReference: "Pintasan Penjumlahan Langsung SPLDV Simetris",
        explanation:
          "Jumlahkan kedua persamaan secara langsung tanpa mencari `x` dan `y` terpisah: `(7x + 4x) + (4y + 7y) = 43 + 34`, sehingga `11x + 11y = 77`. Bagi kedua ruas dengan `11`, diperoleh `x + y = 7`. (Sebagai verifikasi, nilai eksaknya `x = 5` dan `y = 2`, yang memenuhi `7(5) + 4(2) = 43` dan `4(5) + 7(2) = 34`).",
      },
      {
        id: "m09-q4",
        difficulty: "Menengah",
        question:
          "Diketahui `p - q = 6` dan `pq = 16`. Berapakah nilai dari `p^2 + q^2`?",
        options: ["100", "52", "68", "84"],
        correctAnswer: "68",
        ruleReference: "Identitas Turunan Kuadrat Selisih: a^2 + b^2 = (a - b)^2 + 2ab",
        explanation:
          "Dari identitas `(p - q)^2 = p^2 - 2pq + q^2`, pindahkan `-2pq` ke ruas kiri sehingga `p^2 + q^2 = (p - q)^2 + 2pq`. Substitusi nilai diketahui: `6^2 + 2(16) = 36 + 32 = 68`.",
      },
      {
        id: "m09-q5",
        difficulty: "Lanjutan",
        question:
          "Lima tahun yang lalu, umur Ibu `4` kali umur Dina. Saat ini, jumlah umur mereka `60` tahun. Berapakah umur Dina saat ini?",
        options: ["15 tahun", "18 tahun", "20 tahun", "12 tahun"],
        correctAnswer: "15 tahun",
        ruleReference: "Translasi Soal Cerita Umur & Pergeseran Waktu Serentak",
        explanation:
          "Misalkan umur sekarang Dina = `d` dan Ibu = `i`, maka `d + i = 60` (`i = 60 - d`). Lima tahun lalu berlaku `i - 5 = 4(d - 5)`. Substitusi `i`: `(60 - d) - 5 = 4d - 20` -> `55 - d = 4d - 20` -> `75 = 5d` -> `d = 15` tahun. Verifikasi: sekarang Dina `15` dan Ibu `45`; lima tahun lalu Dina `10` dan Ibu `40` (`4 × 10`).",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m09-e1",
        flawLocation: "Langkah pembagian bilangan negatif pada pertidaksamaan",
        flawedWork: "`9 - 2x < 15` -> `-2x < 6` -> `x < -3`.",
        correctedWork: "`9 - 2x < 15` -> `-2x < 6` -> `x > -3`.",
        reason:
          "Saat membagi kedua ruas pertidaksamaan dengan `-2`, tanda `<` wajib berbalik menjadi `>`. Jika `x = 0` (yang memenuhi `x > -3`), `9 - 2(0) = 9 < 15` bernilai benar.",
      },
      {
        id: "m09-e2",
        flawLocation: "Penjabaran bentuk kuadrat suku dua",
        flawedWork: "`(x + 5)^2 = x^2 + 25`.",
        correctedWork: "`(x + 5)^2 = x^2 + 10x + 25`.",
        reason:
          "Pangkat dua tidak terdistribusi langsung pada penjumlahan. Jabarkan `(x + 5)(x + 5)` sehingga suku tengah `2ab = 2 × x × 5 = 10x` tetap muncul.",
      },
    ],
  },
  {
    id: "mod-10-deret-pola",
    moduleNumber: 10,
    phaseNumber: 3,
    phaseName: "Fase 3: Aljabar, Deret & Peluang",
    tone: "c-mauve",
    title: "Deret Angka, Deret Huruf & Pola Berlompat",
    subtitle:
      "Mengenali 5 pola inti deret, protokol 15 detik membongkar deret multi-larik, konversi huruf cepat via jangkar EJOTY, dan deteksi angka menyimpang.",
    levelBadge: "Fase 3 · Modul 10",
    estimatedMinutes: 20,
    linkedExerciseType: "Quantitative Reasoning",
    tags: [
      "Deret Angka",
      "Deret Huruf",
      "Pola Berlompat",
      "EJOTY",
      "Angka Menyimpang",
    ],
    mentalModelIntro:
      "Banyak peserta menganggap soal deret angka dan deret huruf bergantung pada 'bakat menebak' atau keberuntungan inspirasi. Padahal, lebih dari 90% soal deret pada CPNS TIU, TKD BUMN, dan psikotes perusahaan dibangun dari lima arsitektur pola baku yang bisa didiagnosis secara sistematis dalam hitungan detik.\n\nKunci menguasai deret adalah mengganti kebiasaan menatap angka secara pasif dengan **protokol pemindaian aktif**: cek arah perubahan (stabil, melonjak tajam, atau naik-turun), tulis selisih tingkat pertama dan kedua, lalu segera uji pemisahan 2-larik atau 3-larik begitu pola 1-larik terlihat buntu. Untuk deret huruf, ubah huruf menjadi angka menggunakan lima titik jangkar `EJOTY` sehingga otak Anda bekerja dengan aritmatika murni, bukan menghafal abjad bolak-balik di jari.",
    goldenRules: [
      "Lima pola inti wajib cek berurutan: Aritmatika tetap (`+d`/`-d`), Geometri (`×r`/`÷r`), Bertingkat dua (beda tingkat ke-2 konstan), Fibonacci (jumlah dua suku sebelumnya), dan Multi-larik (2-larik atau 3-larik selang-seling).",
      "Begitu deret terlihat naik-turun tidak beraturan atau punya angka kembar di tengah, 80% kemungkinan itu adalah deret **2-larik** (posisi ganjil terpisah dari genap) atau **3-larik** (lompat tiga posisi).",
      "Gunakan jangkar `EJOTY` (`E=5, J=10, O=15, T=20, Y=25`) untuk mengonversi huruf apa pun ke posisi angka dalam 1 detik tanpa mengulang dari huruf `A`.",
      "Pada soal deteksi angka menyimpang, satu angka yang keliru akan merusak **dua** selisih sekaligus (sebelum dan sesudahnya). Perbaiki angka itu lalu pastikan selisih ke suku berikutnya langsung pulih.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "5 Pola Inti Deret Angka yang Wajib Dikenali Sekejap",
        explanation:
          "Sebelum masuk ke pola berlompat, pastikan mata Anda peka terhadap ritme pertumbuhan deret satu larik:\n\n- **Aritmatika tetap**: perubahan antar suku lambat dan selisihnya konstan (misal `+7` atau `-4`).\n- **Geometri (kali/bagi)**: angka melonjak cepat atau menyusut drastis (misal `×3`, `×2 + 1`, atau `÷2`).\n- **Bertingkat dua**: selisih pertama belum sama, tetapi selisih dari selisih (tingkat kedua) bernilai tetap (misal beda `+3, +5, +7, +9` dengan tingkat kedua `+2`).\n- **Fibonacci / Akumulasi**: setiap suku merupakan jumlah dua suku tepat sebelumnya (`U_n = U_(n-1) + U_(n-2)`).\n- **Multi-larik**: dua atau tiga barisan independen yang disisipkan secara bergantian.",
        diagram: {
          kind: "number-series",
          title: "Peta Lengkungan Pola 1-Larik Bertingkat vs 2-Larik",
          caption:
            "Bandingkan pembacaan lengkungan beda tingkat kedua pada deret 1-larik dengan pemisahan lengkungan atas-bawah pada deret 2-larik.",
        },
        formula:
          "Aritmatika: Beda konstan `+d` atau `-d` | Geometri: Rasio tetap `×r` atau `÷r` | Bertingkat Dua: Beda pertama naik/turun teratur | Fibonacci: Suku baru adalah jumlah dua suku sebelumnya",
        examples: [
          {
            problem: "Tentukan suku berikutnya dari deret `4, 7, 12, 19, 28, ...`",
            steps: [
              "Hitung selisih tingkat pertama antar suku: `7 - 4 = +3`, `12 - 7 = +5`, `19 - 12 = +7`, `28 - 19 = +9`.",
              "Amati pola selisih tersebut (`+3, +5, +7, +9`): selisih tingkat keduanya konstan `+2`.",
              "Maka selisih berikutnya adalah `+9 + 2 = +11`.",
              "Tambahkan ke suku terakhir: `28 + 11 = 39`.",
            ],
            answer: "`39`",
            shortcutNote:
              "Deret ini juga bisa dibaca sebagai `n^2 + 3` (`1^2 + 3 = 4`, `2^2 + 3 = 7`, ..., `6^2 + 3 = 39`). Mengenal kuadrat sempurna mempercepat deteksi.",
          },
          {
            problem:
              "Tentukan dua suku berikutnya dari deret `2, 3, 5, 8, 13, 21, ...`",
            steps: [
              "Cek pola jumlah dua suku sebelumnya: `2 + 3 = 5`, `3 + 5 = 8`, `5 + 8 = 13`, `8 + 13 = 21`.",
              "Suku ke-7 adalah `13 + 21 = 34`.",
              "Suku ke-8 adalah `21 + 34 = 55`.",
            ],
            answer: "`34 dan 55`",
          },
        ],
        commonPitfall:
          "Berhenti terlalu cepat setelah melihat dua selisih pertama. Contohnya pada `2, 4, 8, ...`, jangan langsung mengunci `16` sebelum mengecek suku ke-4; bisa saja polanya bertingkat `+2, +4, +6` sehingga suku ke-4 adalah `14`.",
      },
      {
        stepNumber: "02",
        title: "Protokol 15 Detik Membedah Deret Berlompat (2-Larik & 3-Larik)",
        explanation:
          "Saat menghadapi deret yang panjang (7 suku atau lebih) dengan pola naik-turun, jalankan **Protokol 15 Detik**:\n\n1. **Detik 1-5**: Cek arah umum. Jika deret berayun naik-turun (misal `3, 18, 6, 15, 12, 12, 24`), JANGAN buang waktu mencari selisih bersebelahan; langsung tandai posisi ganjil (`1, 3, 5, 7`) dan genap (`2, 4, 6, 8`).\n2. **Detik 6-10**: Uji hubungan 2-larik. Jika posisi ganjil dan genap masing-masing membentuk pola bersih, kunci jawabannya.\n3. **Detik 11-15**: Jika 2-larik masih acak dan jumlah suku minimal 8-9, langsung uji **3-larik** (kelompok `1-4-7-10`, `2-5-8`, dan `3-6-9`).",
        formula:
          "1-Larik: Selisih stabil atau naik konsisten | 2-Larik: Posisi ganjil `1, 3, 5` dan genap `2, 4, 6` terpisah | 3-Larik: Lompat tiga langkah `1, 4, 7` atau `2, 5, 8` | Sinyal Berlompat: Angka naik-turun atau loncatan tak wajar",
        contrastive: {
          incorrectApproach:
            "Menghitung selisih berurutan pada `3, 18, 6, 15, 12, 12, 24` menjadi `+15, -12, +9, -3, 0, +12` lalu kebingungan melihat angka selisih yang kacau.",
          correctApproach:
            "Pisahkan larik ganjil `3, 6, 12, 24` (pola `×2`) dan larik genap `18, 15, 12` (pola `-3`), sehingga suku ke-8 = `9` dan suku ke-9 = `48`.",
          reason:
            "Angka yang turun lalu naik secara ritmis adalah tanda khas dua barisan terpisah yang disisipkan bergantian.",
        },
        examples: [
          {
            problem:
              "Tentukan dua suku berikutnya dari deret `3, 18, 6, 15, 12, 12, 24, ...`",
            steps: [
              "Pisahkan posisi ganjil (1, 3, 5, 7): `3, 6, 12, 24` -> polanya dikali `2`, maka posisi ke-9 = `24 × 2 = 48`.",
              "Pisahkan posisi genap (2, 4, 6): `18, 15, 12` -> polanya dikurangi `3`, maka posisi ke-8 = `12 - 3 = 9`.",
              "Urutkan sesuai nomor posisi (ke-8 lalu ke-9): `9` dan `48`.",
            ],
            answer: "`9 dan 48`",
            shortcutNote:
              "Beri nomor urut kecil atau lingkari larik ganjil di kertas buram agar Anda tidak tertukar meletakkan suku ke-8 dan ke-9.",
          },
          {
            problem:
              "Tentukan suku ke-10 dari deret `2, 10, 5, 4, 13, 10, 6, 16, 15, ...`",
            steps: [
              "Karena ada 9 suku yang berulang ritmenya tiap 3 langkah, uji 3-larik.",
              "Larik 1 (posisi 1, 4, 7, 10): `2, 4, 6, ...` -> pola `+2`, maka posisi ke-10 = `6 + 2 = 8`.",
              "Verifikasi dua larik lainnya agar yakin: Larik 2 (`10, 13, 16`, pola `+3`) dan Larik 3 (`5, 10, 15`, pola `+5`). Semua konsisten.",
            ],
            answer: "`8`",
          },
        ],
        commonPitfall:
          "Menukar urutan jawaban pada soal yang menanyakan dua suku sekaligus (`..., ...`). Selalu cek apakah titik kosong pertama berada di posisi genap atau ganjil.",
      },
      {
        stepNumber: "03",
        title: "Deret Huruf dengan Jangkar Cepat `EJOTY`",
        explanation:
          "Menghitung lompatan huruf di kepala sering menyebabkan kesalahan geser satu huruf (*off-by-one*), terutama saat deret mundur dari belakang abjad. Solusi paling akurat adalah menerjemahkan huruf menjadi angka 1 sampai 26 memakai lima huruf jangkar kelipatan lima: **`E = 5`, `J = 10`, `O = 15`, `T = 20`, `Y = 25`** (plus `A = 1`, `M = 13`, `Z = 26`).\n\nDengan jangkar ini, Anda tidak pernah menghitung lebih dari dua langkah dari titik patokan. Misalnya `R` cukup dihitung mundur dua langkah dari `T = 20` menjadi `18`, dan `L` cukup maju dua langkah dari `J = 10` menjadi `12`. Setelah berubah menjadi deret angka, terapkan semua teknik aritmatika dan multi-larik seperti biasa.",
        formula:
          "Jangkar 5: `E = 5` dan `J = 10` | Jangkar Tengah: `O = 15` dan `T = 20` | Jangkar Akhir: `Y = 25` dan `Z = 26` | Siklus Melingkar: Setelah `Z (26)` kembali ke `A (1)`",
        examples: [
          {
            problem: "Tentukan huruf berikutnya dari deret `C, F, J, O, ...`",
            steps: [
              "Ubah ke angka dengan jangkar EJOTY: `C = 3`, `F = 6`, `J = 10`, `O = 15`.",
              "Hitung selisih antar suku: `6 - 3 = +3`, `10 - 6 = +4`, `15 - 10 = +5`.",
              "Maka selisih berikutnya adalah `+6`: `15 + 6 = 21`.",
              "Konversi balik ke huruf: karena `T = 20`, maka posisi `21` adalah `U`.",
            ],
            answer: "`U`",
          },
          {
            problem:
              "Tentukan dua huruf berikutnya dari deret `B, Z, D, X, G, U, K, ...`",
            steps: [
              "Terlihat gerak maju-mundur; pisahkan menjadi 2-larik lalu ubah ke angka.",
              "Larik ganjil (1, 3, 5, 7): `B(2), D(4), G(7), K(11)` -> beda `+2, +3, +4`. Beda berikutnya `+5`: `11 + 5 = 16` -> `P` (1 langkah setelah `O = 15`).",
              "Larik genap (2, 4, 6): `Z(26), X(24), U(21)` -> beda `-2, -3`. Beda berikutnya `-4`: `21 - 4 = 17` -> `Q` (2 langkah setelah `O = 15`).",
              "Urutkan posisi ke-8 (genap) lalu posisi ke-9 (ganjil): `Q` dan `P`.",
            ],
            answer: "`Q, P`",
            shortcutNote:
              "Perhatikan posisi ke-8 adalah milik larik genap (`Q`), sedangkan ke-9 milik larik ganjil (`P`). Menulis nomor posisi menghindari opsi pengecoh `P, Q`.",
          },
        ],
        commonPitfall:
          "Salah menghitung jarak mundur dari `T = 20` atau `O = 15` karena ikut menghitung huruf jangkarnya sebagai langkah pertama. Ingat: mundur 1 dari `T (20)` adalah `S (19)`, mundur 2 adalah `R (18)`.",
      },
      {
        stepNumber: "04",
        title: "Deteksi Angka Menyimpang (Odd Number in Series)",
        explanation:
          "Varian soal deret tingkat menengah-lanjut meminta Anda menemukan **satu bilangan yang tidak mengikuti pola** (angka menyimpang). Strategi kuncinya adalah menguji **mayoritas selisih** dan memahami efek domino dari satu angka yang salah.\n\nJika suku di tengah deret salah (misalnya suku ke-5 seharusnya `27` tetapi ditulis `28`), maka selisih dari suku ke-4 ke ke-5 akan kelebihan `+1`, DAN selisih dari suku ke-5 ke ke-6 akan kekurangan `-1`. Namun, suku ke-6 ke ke-7 kembali normal! Titik pertemuan dua selisih rusak inilah yang pasti merupakan tersangka utamanya. Jika angka rusak berada di ujung pertama atau terakhir, hanya satu selisih ujung yang menyimpang.",
        formula:
          "Audit Selisih: Tulis semua beda antar suku bersebelahan | Cari Mayoritas: Temukan pola yang diikuti sebagian besar suku | Uji Perbaikan: Ganti `1` angka lalu cek kecocokan kiri dan kanan | Jebakan Berantai: `1` angka salah merusak `2` selisih di sebelahnya",
        contrastive: {
          incorrectApproach:
            "Melihat `3, 6, 11, 18, 28, 38, 51`, melihat selisih `+10` muncul dua kali (`18 -> 28` dan `28 -> 38`) lalu mengira `38` atau `51` yang salah.",
          correctApproach:
            "Tulis semua selisih: `+3, +5, +7, +10, +10, +13`. Pola ganjil murni seharusnya `+3, +5, +7, +9, +11, +13`. Ganti `28` menjadi `27`, maka `18 + 9 = 27` dan `27 + 11 = 38` langsung pulih serentak.",
          reason:
            "Satu perbaikan pada `28 -> 27` sekaligus memulihkan dua selisih yang rusak (`+10, +10` menjadi `+9, +11`) tanpa mengganggu suku mana pun yang lain.",
        },
        examples: [
          {
            problem:
              "Temukan satu angka yang menyimpang pada deret: `3, 6, 11, 18, 28, 38, 51`.",
            steps: [
              "Hitung semua selisih berurutan: `+3, +5, +7, +10, +10, +13`.",
              "Amati pola mayoritas: bilangan ganjil naik `+2` (`+3, +5, +7, ..., +13`).",
              "Seharusnya setelah `+7` adalah `+9` lalu `+11`.",
              "Uji suku ke-5: `18 + 9 = 27`, lalu cek ke suku ke-6: `27 + 11 = 38` (cocok), dan `38 + 13 = 51` (cocok).",
              "Maka angka yang menyimpang adalah `28`.",
            ],
            answer: "`28` (seharusnya `27`)",
          },
        ],
        commonPitfall:
          "Hanya mengecek pola dari kiri ke kanan tanpa memverifikasi ke suku setelah angka tersangka. Selalu pastikan angka pengganti menyambung mulus ke suku di sebelah kanannya.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Dasar (Coba-Coba Beda Berurutan)",
      basic:
        "Menghitung selisih antar suku satu per satu dari kiri ke kanan, lalu menebak pola huruf dengan mengeja abjad dari `A` memakai jari.",
      standardLabel: "Cara Standar (Klasifikasi Pola + EJOTY)",
      standard:
        "Menguji cepat aritmatika/geometri/bertingkat, langsung memisahkan 2-larik bila angka naik-turun, dan mengubah deret huruf menjadi bilangan lewat jangkar `EJOTY`.",
      shortcutLabel: "Trik 30 Detik (Protokol 15 Detik & Audit Ujung)",
      shortcut:
        "Pindai bentuk deret dalam 5 detik pertama (panjang >= 7 dan naik-turun langsung loncat 2-larik/3-larik), kunci posisi target (`ganjil` vs `genap`), dan gunakan opsi jawaban untuk mengeliminasi angka yang mustahil.",
      analysis:
        "Soal deret adalah ladang skor cepat di CAT: jika pola langsung terdiagnosis dengan protokol 15 detik, Anda bisa menyelesaikan satu soal dalam 20-35 detik dan menabung sisa waktu untuk soal cerita panjang atau penalaran analitis.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Pindai Gerak Angka dalam 5 Detik Pertama",
        question: "Bagaimana tren naik-turun deret dari kiri ke kanan?",
        branches: [
          {
            condition: "Naik atau turun konsisten secara perlahan",
            outcome: "Uji aritmatika tetap atau bertingkat dua (tulis beda tingkat 1 dan 2)",
            rule: "Jika beda tingkat 1 belum konstan, hampir pasti beda tingkat 2 konstan atau berupa bilangan prima/kuadrat.",
          },
          {
            condition: "Melonjak tajam atau menyusut drastis",
            outcome: "Uji rasio geometri (`×r`, `÷r`), campuran (`×2 + 1`), atau pangkat/Fibonacci",
            rule: "Bandingkan dua suku terbesar di bagian kanan terlebih dahulu agar rasio langsung terbaca jelas.",
          },
          {
            condition: "Naik-turun bergantian atau terdapat angka kembar di tengah",
            outcome: "Segera pecah menjadi 2-larik (ganjil/genap) atau 3-larik",
            rule: "Beri tanda posisi target terlebih dahulu agar tidak tertukar saat menuliskan dua suku kosong.",
          },
        ],
      },
      {
        step: "Langkah 2: Penanganan Deret Huruf & Angka Menyimpang",
        question: "Apakah soal berupa huruf atau mencari angka yang salah?",
        branches: [
          {
            condition: "Deret huruf atau kombinasi huruf-angka",
            outcome: "Konversi setiap huruf ke angka dengan jangkar `E=5, J=10, O=15, T=20, Y=25`",
            rule: "Jangan menghitung abjad secara verbal untuk lompatan mundur; angka mengurangi salah geser hingga hampir nol.",
          },
          {
            condition: "Mencari satu angka menyimpang (odd number out)",
            outcome: "Cari dua selisih rusak yang saling bersebelahan dan perbaiki angka di tengahnya",
            rule: "Angka pengganti dinyatakan benar hanya jika memulihkan pola ke kiri sekaligus ke kanan.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Deret angka dan huruf merupakan soal wajib pada SKD CPNS TIU (umumnya 4 sampai 5 soal per paket). Pola yang paling sering keluar meliputi deret bertingkat dua, 2-larik campuran, deret pecahan sederhana, dan 1 soal deret huruf.",
      bumnApplication:
        "Pada TKD BUMN (subtes Number Sequence), tingkat kompleksitas sering melibatkan pola `×2 ± k`, 3-larik, dan deret yang menanyakan dua suku sekaligus atau suku yang hilang di tengah deret.",
      lpdpScoringImpact:
        "TBS LPDP Penalaran Kuantitatif menguji pola barisan angka dan deteksi suku menyimpang sebagai pengukur kecepatan pengenalan pola abstrak. Ketepatan di bagian ini menjaga ritme skor sejak menit-menit awal ujian.",
    },
    questions: [
      {
        id: "m10-q1",
        difficulty: "Dasar",
        question: "Tentukan suku berikutnya dari deret `5, 9, 15, 23, 33, ...`",
        options: ["45", "47", "49", "43"],
        correctAnswer: "45",
        ruleReference: "Deret Bertingkat Dua (Beda Tingkat Kedua Konstan)",
        explanation:
          "Hitung selisih antar suku: `9 - 5 = +4`, `15 - 9 = +6`, `23 - 15 = +8`, `33 - 23 = +10`. Selisih bertambah `+2` secara teratur, sehingga selisih berikutnya adalah `+12`. Suku selanjutnya: `33 + 12 = 45`.",
      },
      {
        id: "m10-q2",
        difficulty: "Dasar",
        question: "Huruf selanjutnya pada deret `A, D, H, M, ...` adalah...",
        options: ["R", "S", "T", "U"],
        correctAnswer: "S",
        ruleReference: "Konversi Deret Huruf dengan Jangkar EJOTY",
        explanation:
          "Konversi ke posisi angka: `A = 1`, `D = 4`, `H = 8`, `M = 13`. Selisihnya adalah `+3, +4, +5`, maka selisih berikutnya `+6`. Posisi selanjutnya `13 + 6 = 19`. Karena `T = 20`, huruf ke-19 adalah `S`.",
      },
      {
        id: "m10-q3",
        difficulty: "Menengah",
        question:
          "Tentukan dua bilangan berikutnya dari deret `4, 20, 8, 17, 16, 14, 32, ...`",
        options: ["11 dan 48", "10 dan 64", "12 dan 64", "11 dan 64"],
        correctAnswer: "11 dan 64",
        ruleReference: "Deret 2-Larik Selang-Seling (Geometri + Aritmatika)",
        explanation:
          "Pisahkan menjadi 2 larik. Larik ganjil (posisi 1, 3, 5, 7, 9): `4, 8, 16, 32` mengikuti pola `×2`, sehingga posisi ke-9 = `64`. Larik genap (posisi 2, 4, 6, 8): `20, 17, 14` mengikuti pola `-3`, sehingga posisi ke-8 = `11`. Urutan posisi ke-8 dan ke-9 adalah `11 dan 64`.",
      },
      {
        id: "m10-q4",
        difficulty: "Menengah",
        question:
          "Tentukan satu bilangan yang menyimpang pada deret: `2, 5, 11, 23, 46, 95`.",
        options: ["11", "23", "46", "95"],
        correctAnswer: "46",
        ruleReference: "Deteksi Angka Menyimpang dengan Pola Campuran ×2 + 1",
        explanation:
          "Uji pola `×2 + 1` dari kiri: `2 × 2 + 1 = 5`, `5 × 2 + 1 = 11`, `11 × 2 + 1 = 23`. Seharusnya suku ke-5 adalah `23 × 2 + 1 = 47`, bukan `46`. Cek ke suku terakhir: `47 × 2 + 1 = 95` (cocok tepat). Jadi bilangan yang menyimpang adalah `46`.",
      },
      {
        id: "m10-q5",
        difficulty: "Lanjutan",
        question:
          "Bilangan yang tepat untuk mengisi suku ke-9 pada deret `1, 5, 2, 10, 4, 15, 8, 20, ...` adalah...",
        options: ["12", "16", "24", "25"],
        correctAnswer: "16",
        ruleReference: "Audit Posisi Ganjil-Genap pada Deret 2-Larik",
        explanation:
          "Posisi yang ditanyakan adalah suku ke-9 (posisi ganjil). Larik ganjil (posisi 1, 3, 5, 7, 9): `1, 2, 4, 8, ...` mengikuti pola `×2`, sehingga suku ke-9 adalah `8 × 2 = 16`. (Sementara larik genap `5, 10, 15, 20` adalah pola `+5` untuk suku ke-10 = `25`).",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m10-e1",
        flawLocation: "Salah membaca giliran operasi pada deret 2-larik",
        flawedWork:
          "Pada deret `10, 4, 14, 8, 18, 12, ...`, siswa menghitung selisih `-6, +10, -6, +10, -6` lalu melanjutkan `12 - 6 = 6` untuk suku ke-7.",
        correctedWork:
          "Suku ke-7 adalah bagian larik ganjil (`10, 14, 18, ...` dengan pola `+4`), atau setelah `-6` (`18 -> 12`) gilirannya adalah `+10`, sehingga suku ke-7 = `12 + 10 = 22`.",
        reason:
          "Setelah langkah `-6` yang membawa `18` ke `12`, operasi berikutnya harus `+10` (bukan mengulang `-6`), yang konsisten dengan larik ganjil `18 + 4 = 22`.",
      },
      {
        id: "m10-e2",
        flawLocation: "Kesalahan geser satu angka saat konversi huruf mundur",
        flawedWork:
          "Menganggap huruf `R` bernilai `19` karena dihitung mundur satu langkah dari `T = 20`.",
        correctedWork:
          "Huruf `R` bernilai `18` karena urutannya adalah `R = 18`, `S = 19`, `T = 20` (mundur dua langkah dari `T`).",
        reason:
          "Kesalahan menggeser satu angka (`off-by-one`) pada konversi huruf membuat seluruh pola beda deret meleset satu huruf di jawaban akhir.",
      },
    ],
  },
  {
    id: "mod-11-perbandingan-xy",
    moduleNumber: 11,
    phaseNumber: 3,
    phaseName: "Fase 3: Aljabar, Deret & Peluang",
    tone: "c-mauve",
    title: "Perbandingan Kuantitatif X vs Y & Kecukupan Data",
    subtitle:
      "Menguasai uji 4 zona bilangan, membongkar jebakan kuadrat dan koefisien negatif, serta protokol isolasi pada soal Kecukupan Data.",
    levelBadge: "Fase 3 · Modul 11",
    estimatedMinutes: 22,
    linkedExerciseType: "TIU Perbandingan Kuantitatif",
    tags: [
      "Perbandingan Kuantitatif",
      "X vs Y",
      "4 Zona Bilangan",
      "Kecukupan Data",
      "Data Sufficiency",
    ],
    mentalModelIntro:
      "Soal Perbandingan Kuantitatif (`X` vs `Y`) dan Kecukupan Data adalah jenis soal yang paling sering memakan korban dari kalangan peserta yang sebenarnya jago berhitung. Penyebabnya sederhana: soal ini tidak menguji seberapa cepat Anda menghitung satu angka, melainkan apakah Anda cukup disiplin mengecek **seluruh kemungkinan bilangan** sebelum menarik kesimpulan.\n\nSebagian besar peserta hanya menguji bilangan bulat positif seperti `2` atau `3`. Begitu hasilnya `X > Y`, mereka langsung mengunci jawaban tanpa sadar bahwa di zona pecahan `0 < x < 1` atau bilangan negatif, arah pertidaksamaannya bisa berbalik total. Melalui teknik **Uji 4 Zona Bilangan** dan **Protokol Isolasi Kecukupan Data**, Anda akan belajar mematahkan jebakan tersebut secara sistematis.",
    goldenRules: [
      "Lima kategori standar perbandingan `X` vs `Y`: `X > Y`, `X < Y`, `X = Y`, hubungan linear (`aX = bY`), dan `Tidak dapat ditentukan`. Jika satu kasus uji memberi `X > Y` dan kasus lain memberi `X < Y` atau `X = Y`, langsung kunci `Tidak dapat ditentukan`.",
      "Sebelum menghitung panjang, coret komponen identik di kedua sisi `X` dan `Y` (penjumlahan suku sama atau pengali positif yang sama) agar tersisa inti pembandingnya saja.",
      "Untuk variabel bebas tanpa batas ketat, selalu uji **4 zona bilangan**: negatif besar (`<-1`), pecahan negatif (`-1..0`), pecahan positif (`0..1`), dan positif besar (`>1`), ditambah titik kritis `0` dan `±1` bila diizinkan syarat soal.",
      "Pada soal Kecukupan Data, cek pernyataan `(1)` murni, lalu LUPAKAN `(1)` untuk mengecek pernyataan `(2)` murni. Ingat: jawaban pasti 'Tidak' sama sahnya dengan jawaban pasti 'Ya' sebagai pernyataan yang CUKUP.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "5 Kategori Hubungan X vs Y & Teknik Coret Komponen Identik",
        explanation:
          "Pada soal Perbandingan Kuantitatif CPNS TIU maupun TBS LPDP, Anda diminta menentukan hubungan tetap antara kuantitas `X` dan `Y` dari lima kemungkinan: `X > Y`, `X < Y`, `X = Y`, hubungan linear spesifik (seperti `3X = 2Y`), atau `Hubungan X dan Y tidak dapat ditentukan`.\n\nKesalahan pertama yang menghabiskan waktu adalah menghitung nilai `X` dan `Y` secara penuh hingga tuntas. Padahal, karena kita hanya perlu **membandingkan**, setiap suku penjumlahan yang sama di kedua sisi dapat dicoret langsung, dan kedua sisi boleh dikalikan bilangan positif yang sama tanpa mengubah arah hubungan. Cara lain yang sangat rapi adalah mengecek tanda dari selisih `X - Y`: jika `X - Y > 0` maka `X > Y`, jika `X - Y < 0` maka `X < Y`, dan jika `X - Y = 0` maka `X = Y`.",
        diagram: {
          kind: "xy-compare",
          title: "Garis Bilangan 4 Zona Uji Perbandingan X vs Y",
          caption:
            "Perhatikan bagaimana urutan `x^2` dan `x` berbalik khusus di zona pecahan `0 < x < 1`, yang menjadi jebakan favorit soal TIU.",
        },
        formula:
          "Coret Identik: Hapus suku sama di `X` dan `Y` dulu | Uji Selisih: `X - Y > 0` berarti `X > Y` | Hubungan Linear: Cek rasio `X : Y` misal `3X = 2Y` | Tak Tentu: Muncul lebih dari satu hasil berbeda",
        examples: [
          {
            problem:
              "Diketahui `X = 3/7 + 5/11` dan `Y = 3/7 + 4/9`. Tentukan hubungan antara `X` dan `Y`.",
            steps: [
              "Coret komponen identik `3/7` dari kedua sisi tanpa menghitung penyebut persekutuan penuh.",
              "Kini cukup bandingkan `5/11` melawan `4/9`.",
              "Gunakan kali silang ke atas: sisi kiri `5 × 9 = 45`, sisi kanan `4 × 11 = 44`.",
              "Karena `45 > 44`, maka `5/11 > 4/9`, sehingga `X > Y`.",
            ],
            answer: "`X > Y`",
            shortcutNote:
              "Anda menghemat waktu menyamakan penyebut `7 × 11 × 9 = 693` hanya dengan mencoret `3/7` di detik pertama.",
          },
          {
            problem:
              "Jika `X` adalah `30%` dari `40` dan `Y` adalah `40%` dari `45`, tentukan hubungan linear paling sederhana antara `X` dan `Y`.",
            steps: [
              "Hitung cepat `X = 0,3 × 40 = 12`.",
              "Hitung cepat `Y = 0,4 × 45 = 18`.",
              "Sederhanakan rasio `X / Y = 12 / 18 = 2 / 3`.",
              "Kali silang menghasilkan hubungan linear `3X = 2Y` (sekaligus `X < Y`).",
            ],
            answer: "`3X = 2Y` (dan `X < Y`)",
          },
        ],
        commonPitfall:
          "Mencoret pengali variabel `k` di kedua sisi (`kX` vs `kY`) tanpa memastikan apakah `k` bernilai positif, nol, atau negatif. Jika `k < 0`, mencoret `k` membalik arah pertidaksamaan; jika `k = 0`, kedua sisi menjadi sama (`0 = 0`).",
      },
      {
        stepNumber: "02",
        title: "Teknik Uji 4 Zona Bilangan (Antiranjau Pecahan & Negatif)",
        explanation:
          "Ketika `X` dan `Y` masih mengandung variabel (misal `a`, `p`, atau `x`), naluri manusia cenderung hanya mencoba angka bulat positif seperti `2` atau `3`. Di sinilah jebakan dibuat. Garis bilangan riil memiliki **4 zona perilaku berbeda** yang wajib Anda waspadai:\n\n| Zona | Rentang | Contoh Uji | Perilaku Khas |\n| --- | --- | --- | --- |\n| Zona 1 | `x < -1` | `-2` | Pangkat genap besar & positif, pangkat ganjil negatif besar |\n| Zona 2 | `-1 < x < 0` | `-0,5` | Pangkat ganjil lebih BESAR dari `x` (`(-0,5)^3 = -0,125 > -0,5`) |\n| Zona 3 | `0 < x < 1` | `0,5` | Mengkuadratkan justru MEMPERKECIL nilai (`0,5^2 = 0,25 < 0,5`) |\n| Zona 4 | `x > 1` | `2` | Pangkat makin tinggi makin besar (`2^3 > 2^2 > 2`) |\n\nCukup pilih contoh uji dari zona yang diperbolehkan syarat soal. Begitu dua contoh menghasilkan arah hubungan berbeda, berhenti uji dan pilih `Tidak dapat ditentukan`.",
        formula:
          "Zona 1: Bilangan negatif besar `x < -1` (uji `-2`) | Zona 2: Pecahan negatif `-1 < x < 0` (uji `-0,5`) | Zona 3: Pecahan positif `0 < x < 1` (uji `0,5`) | Zona 4: Bilangan positif besar `x > 1` (uji `2`)",
        contrastive: {
          incorrectApproach:
            "Melihat soal `0 < a < 1`, `X = a^2` dan `Y = a`, lalu refleks mengira 'bilangan dikuadratkan pasti lebih besar' sehingga menjawab `X > Y`.",
          correctApproach:
            "Ambil uji valid dari Zona 3, yaitu `a = 0,5`: `X = (0,5)^2 = 0,25` sedangkan `Y = 0,5`. Karena `0,25 < 0,5`, maka pasti `X < Y`.",
          reason:
            "Secara aljabar `a^2 - a = a(a - 1)`. Karena `a > 0` dan `a - 1 < 0`, hasil kalinya selalu negatif, membuktikan `a^2 < a` untuk seluruh `0 < a < 1`.",
        },
        examples: [
          {
            problem:
              "Diketahui `0 < a < 1`. Bandingkan kuantitas `X = a^2` dan `Y = a`.",
            steps: [
              "Syarat `0 < a < 1` membatasi variabel khusus di Zona 3 (pecahan positif).",
              "Ambil contoh uji `a = 1/2 = 0,5`.",
              "Hitung `X = (0,5)^2 = 0,25` dan `Y = 0,5`.",
              "Verifikasi aljabar: `X - Y = a^2 - a = a(a - 1) < 0`, berlaku tanpa pengecualian di rentang `0 < a < 1`.",
            ],
            answer: "`X < Y`",
          },
          {
            problem:
              "Diketahui `p < 0`. Bandingkan kuantitas `X = p^3` dan `Y = p^2`.",
            steps: [
              "Syarat `p < 0` mencakup Zona 1 (`p < -1`) dan Zona 2 (`-1 < p < 0`).",
              "Uji Zona 1 (`p = -2`): `X = (-2)^3 = -8`, `Y = (-2)^2 = 4` -> `X < Y`.",
              "Uji Zona 2 (`p = -0,5`): `X = (-0,5)^3 = -0,125`, `Y = (-0,5)^2 = 0,25` -> `X < Y`.",
              "Bukti pasti: untuk semua `p < 0`, `p^3` selalu negatif sementara `p^2` selalu positif, sehingga `X < Y` mutlak.",
            ],
            answer: "`X < Y`",
          },
        ],
        commonPitfall:
          "Lupa membaca syarat domain di kalimat awal soal (misal 'bilangan bulat positif', '`x` tidak sama dengan `0`', atau '`0 < x < 1`'). Satu kata 'bulat' langsung menyingkirkan Zona 2 dan Zona 3!",
      },
      {
        stepNumber: "03",
        title: "Jebakan Klasik Kuadrat (`x^2 = k`), Nilai Mutlak & Koefisien Negatif",
        explanation:
          "Ada tiga ranjau aljabar yang rutin dipasang pembuat soal untuk menjatuhkan peserta yang terburu-buru:\n\n1. **Persamaan kuadrat punya dua akar**: `x^2 = 16` menghasilkan `x = +4` ATAU `x = -4`. Berbeda dengan simbol akar pokok `sqrt(16)` yang nilainya tunggal `+4`, persamaan `x^2 = 16` membuka dua cabang tanda sekaligus.\n2. **Nilai mutlak**: `|x| = 5` berarti `x = 5` atau `x = -5`.\n3. **Koefisien negatif pada ketaksamaan**: jika diketahui `a > b` dan `c < 0`, mengalikan dengan `c` membalik urutan menjadi `ac < bc`. Demikian pula pada dua bilangan negatif `a < b < 0`, mengkuadratkan justru membalik urutan menjadi `a^2 > b^2` (contoh: `-5 < -2`, tetapi `25 > 4`).",
        formula:
          "Akar Kuadrat: `x^2 = 16` menghasilkan `x = 4` atau `x = -4` | Nilai Mutlak: `|x| = 5` memiliki dua cabang `+5` dan `-5` | Pengali Negatif: Mengali ketaksamaan dengan `c < 0` membalik arah | Pangkat Genap: `x^2 >= 0` selalu non-negatif untuk semua riil",
        examples: [
          {
            problem:
              "Diketahui `x^2 = 16` dan `y = 4`. Tentukan hubungan antara `X = x` dan `Y = y`.",
            steps: [
              "Selesaikan `x^2 = 16`: terdapat dua solusi, yaitu `x = 4` dan `x = -4`.",
              "Kasus 1: jika `x = 4`, maka `X = 4` dan `Y = 4` (`X = Y`).",
              "Kasus 2: jika `x = -4`, maka `X = -4` dan `Y = 4` (`X < Y`).",
              "Karena muncul dua hubungan yang berbeda (`X = Y` dan `X < Y`), hubungan tidak dapat ditentukan secara tunggal.",
            ],
            answer: "`Hubungan X dan Y tidak dapat ditentukan`",
            shortcutNote:
              "Bandingkan dengan soal jika ditulis `x = sqrt(16)`: akar pokok selalu non-negatif (`x = 4`), barulah saat itu `X = Y`.",
          },
          {
            problem:
              "Diketahui `a > b` dan `c < 0`. Bandingkan `X = ac` dan `Y = bc`.",
            steps: [
              "Mulai dari ketaksamaan `a > b`.",
              "Kalikan kedua ruas dengan `c`. Karena `c < 0` (negatif), tanda `>` berbalik menjadi `<`.",
              "Diperoleh `ac < bc`, artinya `X < Y`.",
              "Verifikasi angka: ambil `a = 5, b = 2, c = -3` -> `X = -15`, `Y = -6`, benar bahwa `-15 < -6`.",
            ],
            answer: "`X < Y`",
          },
        ],
        commonPitfall:
          "Menyamakan persamaan `x^2 = 16` dengan `x = sqrt(16)`. Ingat pembeda mutlak: `x^2 = 16` memiliki dua solusi (`±4`), sedangkan nilai `sqrt(16)` tunggal (`+4`).",
      },
      {
        stepNumber: "04",
        title: "Strategi Cek Kecukupan Data (Data Sufficiency) Anti-Kontaminasi",
        explanation:
          "Soal **Kecukupan Data** (sangat dominan pada TBS LPDP dan TPA Bappenas/BUMN) menanyakan apakah informasi pada pernyataan `(1)` dan `(2)` cukup untuk mendapatkan **satu jawaban tunggal** atas pertanyaan. Anda tidak selalu harus menghitung sampai angka final jika sudah terbukti bahwa solusinya tunggal!\n\nGunakan **Protokol Isolasi 3 Langkah** agar otak Anda tidak 'bocor' mencampur informasi:\n1. **Tutup pernyataan `(2)` sepenuhnya**: uji apakah `(1)` saja menghasilkan tepat satu jawaban (angka tunggal atau 'Ya' pasti / 'Tidak' pasti).\n2. **Lupakan `(1)` sejenak, tutup `(1)`**: uji apakah `(2)` saja cukup secara mandiri.\n3. **Gabungkan `(1) + (2)`** HANYA jika baik `(1)` maupun `(2)` gagal sendirian.",
        formula:
          "Langkah 1: Uji pernyataan `(1)` sendirian tanpa melihat `(2)` | Langkah 2: Lupakan `(1)` lalu uji pernyataan `(2)` sendirian | Langkah 3: Gabung `(1) + (2)` hanya jika keduanya gagal sendiri | Jawaban Pasti: Jawaban tunggal 'Tidak' tetap dihitung CUKUP",
        contrastive: {
          incorrectApproach:
            "Setelah membaca `(1) n^2 = 25`, langsung membawa `n = 5` saat mengecek `(2) n > 0` sehingga salah menyimpulkan `(2)` saja sudah cukup.",
          correctApproach:
            "Uji `(1)` sendiri (`n = ±5`, dua nilai -> tidak cukup). Lupakan `(1)`, uji `(2)` sendiri (`n = 1, 2, 3, ...` -> tidak cukup). Baru gabungkan `(1) + (2)` -> tunggal `n = 5` (bersama-sama cukup).",
          reason:
            "Kontaminasi memori dari `(1)` ke `(2)` adalah penyebab nomor satu kesalahan pada soal Data Sufficiency.",
        },
        examples: [
          {
            problem:
              "Berapakah nilai bilangan bulat `n`?\n(1) `n^2 = 25`\n(2) `n > 0`",
            steps: [
              "Cek `(1)` SAJA: `n^2 = 25` memberi dua kemungkinan, `n = 5` atau `n = -5`. Karena tidak tunggal, `(1)` SAJA tidak cukup.",
              "Lupakan `(1)`, cek `(2)` SAJA: `n > 0` dipenuhi banyak bilangan bulat (`1, 2, 3, ...`). Maka `(2)` SAJA tidak cukup.",
              "Gabungkan `(1)` dan `(2)`: dari himpunan `{-5, 5}` yang memenuhi `n > 0` hanyalah `n = 5` (tunggal!).",
            ],
            answer: "`Dua pernyataan BERSAMA-SAMA cukup, tetapi SATU saja tidak cukup`",
          },
        ],
        commonPitfall:
          "Pada pertanyaan tipe Ya/Tidak (seperti 'Apakah `x > 0`?'), banyak peserta keliru menganggap pernyataan yang membuktikan `x = -2` (jawaban pasti: Tidak) sebagai 'tidak cukup'. Padahal pernyataan itu SUDAH CUKUP karena menjawab pertanyaan secara pasti dan tunggal.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Dasar (Hitung Penuh & Coba Satu Angka)",
      basic:
        "Menghitung nilai desimal penuh `X` dan `Y` hingga tuntas, atau hanya mencoba satu angka bulat positif seperti `x = 2` untuk menebak hubungan variabel.",
      standardLabel: "Cara Standar (Penyederhanaan + Uji 2 Kasus)",
      standard:
        "Menyederhanakan suku yang sama, mengecek `X - Y`, dan menguji bilangan positif serta negatif sebelum menarik kesimpulan.",
      shortcutLabel: "Trik 30 Detik (4 Zona + Isolasi Ketat)",
      shortcut:
        "Coret bagian identik di detik awal, langsung hantam titik rawan (Zona 3 `0,5`, tanda negatif, akar `±`), dan pada Kecukupan Data langsung evaluasi apakah persamaan memiliki solusi tunggal tanpa menghitung hingga desimal akhir.",
      analysis:
        "Di soal Perbandingan Kuantitatif dan Kecukupan Data, ketelitian konseptual jauh lebih menentukan daripada kecepatan berhitung. Satu kali uji Zona 3 (`0,5`) dan satu kali cek akar `±` menyelamatkan Anda dari 80% jebakan utama pembuat soal.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Klasifikasi Tipe Perbandingan X vs Y",
        question: "Apakah X dan Y berupa angka murni atau mengandung variabel bebas?",
        branches: [
          {
            condition: "Berupa ekspresi angka / pecahan / persen murni",
            outcome: "Coret suku identik di kedua sisi, lalu bandingkan sisanya dengan kali silang atau `X - Y`",
            rule: "Hindari menghitung angka penuh bila cukup membandingkan selisih atau rasio sederhana.",
          },
          {
            condition: "Mengandung variabel dengan syarat longgar (misal `x` bilangan riil)",
            outcome: "Jalankan Uji 4 Zona (`-2`, `-0,5`, `0,5`, `2`) dan cek apakah pangkat genap memicu `±`",
            rule: "Begitu ditemukan dua nilai uji yang memberi hasil berbeda, berhenti dan kunci `Tidak dapat ditentukan`.",
          },
        ],
      },
      {
        step: "Langkah 2: Pohon Keputusan Kecukupan Data",
        question: "Setelah menguji pernyataan (1) dan (2) secara terpisah, mana yang menghasilkan jawaban tunggal?",
        branches: [
          {
            condition: "Hanya (1) cukup, atau hanya (2) cukup, atau keduanya masing-masing cukup",
            outcome: "Jangan gabungkan! Pilih opsi (1) saja, (2) saja, atau (1) saja ATAU (2) saja",
            rule: "Opsi 'bersama-sama cukup' HANYA boleh dipilih jika baik (1) maupun (2) gagal saat diuji sendirian.",
          },
          {
            condition: "Baik (1) maupun (2) gagal sendirian",
            outcome: "Gabungkan (1) + (2); cek apakah masih ada lebih dari satu kemungkinan jawaban",
            rule: "Jika masih tersisa minimal 2 kemungkinan jawaban berbeda, kunci 'Tidak cukup'.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Subtes Perbandingan Kuantitatif (`P` vs `Q` atau `X` vs `Y`) rutin menyumbang 4 sampai 6 soal pada SKD CPNS TIU. Format opsinya hampir selalu menyertakan jebakan 'tidak dapat ditentukan' dan hubungan linear seperti `2X = 3Y`.",
      bumnApplication:
        "Tes BUMN dan asesmen masuk bank kerap menggabungkan perbandingan kuantitatif dengan persentase serta pecahan untuk menyaring peserta yang mampu mengambil keputusan cepat tanpa kalkulator.",
      lpdpScoringImpact:
        "TBS LPDP Penalaran Kuantitatif secara khusus menguji soal Kecukupan Data (Data Sufficiency) dan perbandingan kuantitas `P` vs `Q`. Menguasai protokol isolasi langsung menaikkan akurasi pada kelompok soal dengan tingkat kesulitan tertinggi.",
    },
    questions: [
      {
        id: "m11-q1",
        difficulty: "Dasar",
        question:
          "Jika `x^2 = 49` dan `y = 7`, maka hubungan antara `x` dan `y` adalah...",
        options: [
          "x > y",
          "x < y",
          "x = y",
          "Hubungan x dan y tidak dapat ditentukan",
        ],
        correctAnswer: "Hubungan x dan y tidak dapat ditentukan",
        ruleReference: "Dua Akar pada Persamaan Kuadrat x^2 = k",
        explanation:
          "Persamaan `x^2 = 49` memiliki dua penyelesaian, yaitu `x = 7` atau `x = -7`. Jika `x = 7`, maka `x = y`; namun jika `x = -7`, maka `x < y`. Karena ada dua kemungkinan hubungan yang berbeda, hubungan `x` dan `y` tidak dapat ditentukan.",
      },
      {
        id: "m11-q2",
        difficulty: "Dasar",
        question:
          "Diketahui `0 < m < 1`. Jika `P = 1/m` dan `Q = m^2`, maka hubungan antara `P` dan `Q` adalah...",
        options: [
          "P = Q",
          "Hubungan P dan Q tidak dapat ditentukan",
          "P > Q",
          "P < Q",
        ],
        correctAnswer: "P > Q",
        ruleReference: "Uji Zona 3 (Pecahan Positif 0 < m < 1)",
        explanation:
          "Pada rentang `0 < m < 1`, kebalikan pecahan selalu lebih besar dari `1` (`1/m > 1`), sedangkan kuadratnya selalu lebih kecil dari `1` (`m^2 < 1`). Uji dengan `m = 1/2`: `P = 1/(1/2) = 2` dan `Q = (1/2)^2 = 0,25`. Jadi pasti `P > Q`.",
      },
      {
        id: "m11-q3",
        difficulty: "Menengah",
        question:
          "Diketahui `X = 12,5%` dari `64` dan `Y = 2/5` dari `20`. Hubungan yang tepat antara `X` dan `Y` adalah...",
        options: ["X < Y", "X = Y", "2X = Y", "X > Y"],
        correctAnswer: "X = Y",
        ruleReference: "Konversi Pecahan Istimewa dalam Perbandingan Kuantitatif",
        explanation:
          "Gunakan konversi pecahan istimewa `12,5% = 1/8`, sehingga `X = (1/8) × 64 = 8`. Sementara itu, `Y = (2/5) × 20 = 2 × 4 = 8`. Maka tepat `X = Y`.",
      },
      {
        id: "m11-q4",
        difficulty: "Menengah",
        question:
          "Jika `a < b < 0`, maka hubungan yang PASTI benar untuk `X = a^2` dan `Y = b^2` adalah...",
        options: [
          "X > Y",
          "X < Y",
          "X = Y",
          "Hubungan X dan Y tidak dapat ditentukan",
        ],
        correctAnswer: "X > Y",
        ruleReference: "Kuadrat Bilangan Negatif Membalik Urutan Ketaksamaan",
        explanation:
          "Karena `a < b < 0`, maka jarak `a` dari nol lebih besar daripada `b`, sehingga saat dikuadratkan hasilnya lebih besar. Bukti aljabar: `X - Y = a^2 - b^2 = (a - b)(a + b)`. Karena `a < b` maka `a - b < 0`, dan karena keduanya negatif maka `a + b < 0`. Hasil kali dua bilangan negatif adalah positif (`> 0`), sehingga pasti `X > Y`. Uji contoh: `a = -5, b = -2` menghasilkan `25 > 4`.",
      },
      {
        id: "m11-q5",
        difficulty: "Lanjutan",
        question:
          "Apakah bilangan bulat `k` merupakan bilangan genap?\n(1) `3k + 1` adalah bilangan ganjil.\n(2) `k^2` habis dibagi `4`.\nPutuskan kecukupan pernyataan (1) dan (2) untuk menjawab pertanyaan tersebut.",
        options: [
          "Pernyataan (2) SAJA cukup, tetapi (1) SAJA tidak cukup",
          "Dua pernyataan BERSAMA-SAMA cukup, tetapi SATU saja tidak cukup",
          "Pernyataan (1) SAJA cukup atau pernyataan (2) SAJA cukup",
          "Pernyataan (1) SAJA cukup, tetapi (2) SAJA tidak cukup",
        ],
        correctAnswer: "Pernyataan (1) SAJA cukup atau pernyataan (2) SAJA cukup",
        ruleReference: "Protokol Isolasi Kecukupan Data & Sifat Paritas Bilangan",
        explanation:
          "Cek `(1)` saja: agar `3k + 1` ganjil, maka `3k` harus genap; karena `3` ganjil, `k` PASTI genap (jawaban pasti 'Ya', jadi `(1)` saja cukup). Lupakan `(1)`, cek `(2)` saja: jika `k` ganjil (`2t + 1`), maka `k^2 = 4t^2 + 4t + 1` tidak pernah habis dibagi `4`. Karena `k^2` habis dibagi `4`, bilangan bulat `k` PASTI genap (jawaban pasti 'Ya', jadi `(2)` saja juga cukup). Maka masing-masing pernyataan saja sudah cukup.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m11-e1",
        flawLocation: "Melewatkan Zona 3 (`0 < a < 1`) saat menguji variabel",
        flawedWork:
          "Diketahui `a` bilangan riil tak nol. Untuk membandingkan `X = a^2` dan `Y = a`, peserta menguji `a = 2` (`4 > 2`) dan `a = -3` (`9 > -3`) lalu menyimpulkan `X > Y`.",
        correctedWork:
          "Uji pula Zona 3 dengan `a = 0,5`: `X = 0,25` dan `Y = 0,5` sehingga `X < Y`. Karena muncul dua arah berbeda, hubungan `X` dan `Y` tidak dapat ditentukan.",
        reason:
          "Bilangan bulat positif dan negatif memang memberi `a^2 > a`, tetapi pecahan positif `0 < a < 1` membalik urutan menjadi `a^2 < a` (dan `a = 1` memberi `a^2 = a`).",
      },
      {
        id: "m11-e2",
        flawLocation: "Salah menafsirkan jawaban pasti 'Tidak' pada Kecukupan Data",
        flawedWork:
          "Pada pertanyaan 'Apakah `x > 0`?' dengan pernyataan `(2) x = -2`, peserta menganggap `(2)` tidak cukup karena hasilnya 'Tidak'.",
        correctedWork:
          "Pernyataan `(2)` SAJA SUDAH CUKUP untuk menjawab pertanyaan 'Apakah `x > 0`?' dengan jawaban tunggal dan pasti: 'Tidak'.",
        reason:
          "Kecukupan Data menilai apakah pertanyaan bisa dijawab secara pasti dan tidak ambigu, bukan apakah jawabannya harus 'Ya'.",
      },
    ],
  },
  {
    id: "mod-12-peluang-kombinatorika",
    moduleNumber: 12,
    phaseNumber: 3,
    phaseName: "Fase 3: Aljabar, Deret & Peluang",
    tone: "c-mauve",
    title: "Himpunan, Permutasi, Kombinasi & Peluang",
    subtitle:
      "Menguasai Diagram Venn 2 himpunan, aturan perkalian, pembeda mutlak Permutasi vs Kombinasi, permutasi siklis, dan trik komplemen peluang.",
    levelBadge: "Fase 3 · Modul 12",
    estimatedMinutes: 22,
    linkedExerciseType: "TIU Perbandingan Kuantitatif",
    tags: [
      "Diagram Venn",
      "Aturan Perkalian",
      "Permutasi",
      "Kombinasi",
      "Peluang Komplemen",
    ],
    mentalModelIntro:
      "Kombinatorika dan peluang sering dianggap bab tersulit di tes numerik bukan karena rumusnya rumit, melainkan karena peserta ragu memilih alat yang tepat: kapan harus memakai **Permutasi**, kapan harus memakai **Kombinasi**, dan kapan cukup memakai **kotak isian (filling slots)**.\n\nUntungnya, pemisah antara Permutasi dan Kombinasi hanya bertumpu pada satu pertanyaan sederhana: **'Jika dua objek saya tukar tempatnya, apakah artinya berubah?'** Jika memilih Andi sebagai Ketua dan Budi sebagai Sekretaris berbeda makna dengan Budi Ketua dan Andi Sekretaris, maka urutan PENTING (Permutasi). Jika keduanya hanya duduk bersama dalam satu tim tanpa jabatan, menukar nama tidak mengubah tim, maka urutan BEBAS (Kombinasi). Pegang uji tukar-posisi ini, maka seluruh bab peluang akan terasa jernih dan terukur.",
    goldenRules: [
      "Diagram Venn 2 himpunan selalu patuh pada satu persamaan pokok: `Total = A + B - Irisan + Luar`. Nilai `Irisan` dikurangkan sekali agar anggota yang suka keduanya tidak terhitung ganda.",
      "Uji Tukar-Posisi: jika menukar urutan (`AB` vs `BA`) menghasilkan susunan berbeda (jabatan, PIN, peringkat), pakai **Permutasi** `P(n, r) = n! / (n - r)!`; jika tetap dianggap sama (tim, delegasi, jabat tangan), pakai **Kombinasi** `C(n, r) = n! / (r!(n - r)!)`.",
      "Permutasi siklis (melingkar) untuk `n` objek berbeda adalah `(n - 1)!`. Jika ada `k` objek yang wajib selalu berdampingan, ikat mereka menjadi `1` blok lalu kalikan hasil akhirnya dengan `k!`.",
      "Saat melihat kata **'minimal satu'** dalam soal peluang, jangan hitung satu per satu kasusnya; langsung balik menggunakan trik komplemen: `P(minimal 1) = 1 - P(tidak ada sama sekali)`.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Diagram Venn 2 Himpunan & Penghitungan Irisan Anti-Ganda",
        explanation:
          "Soal himpunan dua kelompok (misalnya peserta yang lulus TWK dan TIU, atau peminat kopi dan teh) bekerja dengan prinsip inklusi-eksklusi. Jika Anda menjumlahkan seluruh anggota himpunan `A` dan seluruh anggota himpunan `B`, maka kelompok yang berada di tengah (**irisan** atau keduanya) otomatis terhitung dua kali.\n\nAgar kembali setara dengan jumlah populasi sebenarnya, kurangkan irisan tepat satu kali lalu tambahkan kelompok di luar keduanya (`Luar`): **`Total = A + B - Irisan + Luar`**. Rumus satu baris ini langsung menyelesaikan keempat varian pertanyaan himpunan: mencari irisan, mencari yang tidak suka keduanya, mencari 'hanya A' (`A - Irisan`), atau mencari total populasi.",
        diagram: {
          kind: "prob-tree",
          title: "Peta Permutasi vs Kombinasi & Ruang Sampel Peluang",
          caption:
            "Bandingkan secara visual mengapa pasangan `{A, B}` terhitung dua cabang pada Permutasi (`AB != BA`) namun satu cabang pada Kombinasi (`AB = BA`).",
        },
        formula:
          "Rumus Total: `Total = A + B - Irisan + Luar` | Hanya A: `n(A saja) = n(A) - Irisan` | Hanya B: `n(B saja) = n(B) - Irisan` | Irisan Cepat: `Irisan = (A + B + Luar) - Total`",
        examples: [
          {
            problem:
              "Dari `40` peserta pelatihan CPNS, `25` orang lulus simulasi TWK, `22` orang lulus simulasi TIU, dan `5` orang belum lulus keduanya. Berapa orang yang lulus keduanya sekaligus?",
            steps: [
              "Masukkan semua data ke rumus `Total = A + B - Irisan + Luar`.",
              "`40 = 25 + 22 - x + 5`.",
              "Sederhanakan ruas kanan: `40 = 52 - x`.",
              "Diperoleh `x = 52 - 40 = 12` orang.",
            ],
            answer: "`12 orang`",
            shortcutNote:
              "Cek cepat 4 wilayah terpisah: hanya TWK (`25 - 12 = 13`), hanya TIU (`22 - 12 = 10`), keduanya (`12`), luar (`5`). Total `13 + 10 + 12 + 5 = 40`.",
          },
        ],
        commonPitfall:
          "Tertukar antara 'peserta yang lulus TWK' (`25`, termasuk yang juga lulus TIU) dengan 'peserta yang HANYA lulus TWK' (`25 - 12 = 13`). Baca apakah soal mencantumkan kata 'hanya' atau 'saja'.",
      },
      {
        stepNumber: "02",
        title: "Aturan Perkalian (Filling Slots) & Pembeda Permutasi vs Kombinasi",
        explanation:
          "Jika suatu proses terdiri atas beberapa tahapan berurutan dengan banyak pilihan masing-masing `n1, n2, n3`, maka total cara keseluruhannya adalah hasil kali `n1 × n2 × n3`. Metode **kotak isian (filling slots)** ini sangat ampuh untuk menyusun angka digit atau kode sandi bersyarat (misal digit tidak boleh berulang, bilangan genap, atau lebih besar dari `400`). Selalu isi **kotak yang memiliki syarat paling ketat terlebih dahulu**!\n\nSelanjutnya, bedakan secara tajam dua alat pencacahan utama:\n- **Permutasi `P(n, r)`**: dipakai ketika **urutan berpengaruh** (posisi juara 1-2-3, ketua-sekretaris-bendahara, susunan huruf).\n- **Kombinasi `C(n, r)`**: dipakai ketika **urutan diabaikan** (memilih tim kerja, mengambil bola sekaligus dari kantong, soal jabat tangan).",
        formula:
          "Aturan Perkalian: Tahap berurutan `n1 × n2 × n3` | Permutasi: Urutan PENTING, rumus `P(n, r) = n! / (n - r)!` | Kombinasi: Urutan BEBAS, rumus `C(n, r) = n! / (r!(n - r)!)` | Hubungan Kunci: `P(n, r) = C(n, r) × r!`",
        contrastive: {
          incorrectApproach:
            "Menghitung banyaknya cara memilih `2` orang perwakilan tanpa jabatan dari `6` kandidat memakai `6 × 5 = 30` cara.",
          correctApproach:
            "Karena tidak ada jabatan yang membedakan urutan, bagi dengan `2!`: `C(6, 2) = (6 × 5) / 2 = 15` cara.",
          reason:
            "Pada `6 × 5 = 30`, pasangan `(Andi, Budi)` dan `(Budi, Andi)` dihitung dua kali padahal keduanya membentuk tim yang sama persis.",
        },
        examples: [
          {
            problem:
              "Berapa banyak bilangan `3` digit berbeda yang lebih besar dari `400` yang dapat disusun dari angka `{2, 3, 4, 5, 6}`?",
            steps: [
              "Siapkan 3 kotak: `[Ratusan] × [Puluhan] × [Satuan]`. Isi kotak bersyarat paling ketat (Ratusan) terlebih dahulu.",
              "Agar `> 400`, digit ratusan hanya boleh `{4, 5, 6}` -> `3` pilihan.",
              "Karena digit harus berbeda, sisa angka untuk kotak puluhan = `5 - 1 = 4` pilihan.",
              "Sisa angka untuk kotak satuan = `5 - 2 = 3` pilihan.",
              "Total bilangan = `3 × 4 × 3 = 36` bilangan.",
            ],
            answer: "`36 bilangan`",
          },
          {
            problem:
              "Dari `6` kandidat, bandingkan banyaknya cara memilih: (a) Ketua dan Wakil Ketua, dengan (b) `2` anggota tim tanpa jabatan.",
            steps: [
              "(a) Jabatan membedakan urutan -> Permutasi: `P(6, 2) = 6 × 5 = 30` cara.",
              "(b) Tanpa jabatan -> Kombinasi: `C(6, 2) = (6 × 5) / (2 × 1) = 15` cara.",
            ],
            answer: "`(a) 30 cara, (b) 15 cara`",
          },
        ],
        commonPitfall:
          "Mengisi kotak dari kiri ke kanan secara kaku padahal syarat berada di digit satuan (misalnya 'bilangan genap'). Untuk syarat bilangan genap, isi kotak **satuan** lebih dulu sebelum ratusan!",
      },
      {
        stepNumber: "03",
        title: "Permutasi Siklis `(n - 1)!`, Unsur Sama & Jabat Tangan",
        explanation:
          "Tiga pola kombinatorika khusus yang rutin keluar di TIU dan TBS:\n\n1. **Permutasi Siklis (Melingkar)**: Saat `n` orang duduk mengelilingi meja bundar tanpa nomor kursi, memutar semua orang searah jarum jam tidak menciptakan susunan baru. Satu orang dijadikan patokan tetap, sehingga sisanya disusun dalam `(n - 1)!` cara. Jika `k` orang harus selalu duduk berdampingan, ikat mereka sebagai `1` blok (sehingga jumlah objek menyusut), hitung permutasi siklisnya, lalu kalikan dengan `k!` untuk pertukaran posisi di dalam blok.\n2. **Permutasi Unsur Sama**: Banyaknya susunan berbeda dari `n` huruf dengan elemen identik berjumlah `k1, k2, ...` adalah `n! / (k1! × k2! × ...)`.\n3. **Jabat Tangan / Pertandingan Liga Tunggal**: Setiap jabat tangan melibatkan tepat `2` orang tanpa memedulikan urutan, sehingga totalnya selalu `C(n, 2) = n(n - 1) / 2`.",
        formula:
          "Permutasi Siklis: Duduk melingkar `(n - 1)!` cara | Blok Berdampingan: Ikat `k` objek jadi `1` unit lalu kali `k!` | Unsur Sama: `n! / (k1! × k2! × ...)` | Jabat Tangan: `C(n, 2) = n(n - 1) / 2`",
        examples: [
          {
            problem:
              "Lima orang duduk mengelilingi meja bundar, tetapi `2` orang tertentu harus selalu duduk bersebelahan. Berapa banyak susunan duduk yang mungkin?",
            steps: [
              "Ikat `2` orang yang harus bersebelahan menjadi `1` blok. Kini ada `3` orang lain + `1` blok = `4` objek.",
              "Susun `4` objek secara melingkar: `(4 - 1)! = 3! = 6` cara.",
              "Di dalam blok, `2` orang tersebut dapat bertukar kiri-kanan sebanyak `2! = 2` cara.",
              "Total susunan = `6 × 2 = 12` susunan.",
            ],
            answer: "`12 susunan`",
          },
          {
            problem:
              "Berapa banyak susunan huruf berbeda yang dapat dibentuk dari kata `KATAK`?",
            steps: [
              "Hitung total huruf `n = 5`.",
              "Identifikasi huruf berulang: `K` muncul `2` kali, `A` muncul `2` kali, `T` muncul `1` kali.",
              "Hitung permutasi unsur sama: `5! / (2! × 2!) = 120 / (2 × 2) = 120 / 4 = 30` susunan.",
            ],
            answer: "`30 susunan`",
          },
        ],
        commonPitfall:
          "Lupa mengalikan dengan `k!` (permutasi internal di dalam blok) pada soal duduk berdampingan. Blok `(A, B)` selalu bisa ditulis `(A, B)` maupun `(B, A)` sehingga ada faktor `2!`.",
      },
      {
        stepNumber: "04",
        title: "Peluang Kejadian & Trik Komplemen `P(minimal 1)`",
        explanation:
          "Peluang kejadian `A` didefinisikan sebagai perbandingan banyak hasil yang diinginkan terhadap seluruh ruang sampel yang mungkin: `P(A) = n(A) / n(S)`, dengan nilai selalu berada antara `0` (mustahil) sampai `1` (pasti). Saat mengambil beberapa objek sekaligus dari sebuah kotak (misal mengambil `2` bola sekaligus), gunakan **Kombinasi** baik pada pembilang `n(A)` maupun penyebut `n(S)`.\n\nSalah satu pintasan terbaik di bab peluang adalah **Trik Komplemen**. Ketika soal meminta peluang 'muncul minimal 1 gambar', 'minimal 1 siswa lulus', atau 'setidaknya 1 bola merah', menghitung setiap kemungkinan (1 sukses, 2 sukses, 3 sukses, ...) sangat rawan terlewat. Cukup hitung satu kejadian kebalikannya (tidak ada satu pun yang sukses), lalu kurangkan dari `1`: **`P(minimal 1) = 1 - P(tidak ada)`**.",
        formula:
          "Peluang Dasar: `P(A) = n(A) / n(S)` dengan nilai `0` sampai `1` | Komplemen: `P(minimal 1) = 1 - P(tidak ada)` | Kata 'ATAU': Saling lepas dijumlahkan `P(A) + P(B)` | Kata 'DAN': Kejadian saling bebas dikalikan `P(A) × P(B)`",
        contrastive: {
          incorrectApproach:
            "Untuk peluang minimal 1 Gambar dari lemparan 3 koin, mendaftar manual seluruh 7 susunan (`GAA, AGA, AAG, GGA, GAG, AGG, GGG`) sehingga rawan terlewat satu kombinasi.",
          correctApproach:
            "Hitung peluang komplemennya (0 Gambar = `AAA`, hanya `1` dari `2^3 = 8` hasil), lalu kurangkan: `1 - 1/8 = 7/8`.",
          reason:
            "Metode komplemen selalu hanya menghitung satu kejadian ekstrem (`tidak ada`), jauh lebih cepat dan kebal dari kesalahan daftar yang kurang lengkap.",
        },
        examples: [
          {
            problem:
              "Sebuah kotak berisi `4` bola merah dan `6` bola biru. Jika diambil `2` bola sekaligus secara acak, berapakah peluang terambil `1` bola merah dan `1` bola biru?",
            steps: [
              "Total bola = `4 + 6 = 10`. Hitung ruang sampel pengambilan 2 bola: `n(S) = C(10, 2) = (10 × 9) / 2 = 45`.",
              "Hitung banyak cara mengambil 1 merah dari 4 dan 1 biru dari 6: `n(A) = C(4, 1) × C(6, 1) = 4 × 6 = 24`.",
              "Hitung peluang: `P(A) = 24 / 45`, sederhanakan dengan membagi `3` menjadi `8 / 15`.",
            ],
            answer: "`8/15`",
          },
          {
            problem:
              "Tiga koin setimbang dilempar bersamaan satu kali. Berapakah peluang muncul minimal satu sisi Gambar (`G`)?",
            steps: [
              "Total ruang sampel 3 koin = `2^3 = 8` kemungkinan.",
              "Tentukan kejadian komplemen dari 'minimal 1 Gambar', yaitu 'tidak ada Gambar sama sekali' (`AAA`), hanya ada `1` kemungkinan.",
              "Terapkan rumus komplemen: `P(minimal 1 G) = 1 - P(AAA) = 1 - 1/8 = 7/8`.",
            ],
            answer: "`7/8`",
          },
        ],
        commonPitfall:
          "Menghitung peluang pengambilan 2 bola warna berbeda secara bertahap `(4/10) × (6/9) = 4/15` lalu lupa mengalikan `2` untuk urutan sebaliknya (Biru dulu lalu Merah). Memakai Kombinasi `C(4,1) × C(6,1) / C(10,2) = 8/15` otomatis menghindarkan kesalahan urutan ini.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Dasar (Mendaftar Manual)",
      basic:
        "Menuliskan satu per satu seluruh pasangan, susunan huruf, atau anggota ruang sampel hingga habis, lalu menghitung jumlahnya secara manual.",
      standardLabel: "Cara Standar (Rumus Baku P, C & Venn)",
      standard:
        "Memilih rumus `Total = A + B - Irisan + Luar`, `P(n, r)`, `C(n, r)`, atau `(n - 1)!` sesuai jenis soal, lalu menyederhanakan faktorial dengan pembatalan (cancelation).",
      shortcutLabel: "Trik 30 Detik (Uji Tukar-Posisi & Komplemen)",
      shortcut:
        "Pakai uji tukar-posisi (`AB` vs `BA`) di 3 detik pertama, isi kotak bersyarat ketat paling awal, dan balik setiap soal peluang 'minimal 1' dengan `1 - P(nol)`.",
      analysis:
        "Di ruang ujian, mendaftar manual hanya aman bila ruang sampel <= 12. Begitu jumlah objek mencapai 6 atau lebih, struktur Kombinasi, Filling Slots, dan Komplemen adalah satu-satunya cara untuk menjaga akurasi sempurna di bawah 45 detik.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Memilih Alat Pencacahan yang Tepat",
        question: "Jika dua objek terpilih saling bertukar tempat, apakah maknanya berubah?",
        branches: [
          {
            condition: "Ya, maknanya berubah (jabatan, juara, PIN, susunan baris)",
            outcome: "Gunakan Filling Slots atau Permutasi `P(n, r)` (atau `(n - 1)!` jika melingkar)",
            rule: "Jika ada huruf/objek identik, bagi hasil faktorial dengan faktorial jumlah tiap unsur yang sama.",
          },
          {
            condition: "Tidak, maknanya tetap sama (tim, delegasi, jabat tangan, ambil bola sekaligus)",
            outcome: "Gunakan Kombinasi `C(n, r) = n! / (r!(n - r)!)`",
            rule: "Untuk `C(n, 2)` gunakan hafalan cepat `n(n - 1) / 2`.",
          },
        ],
      },
      {
        step: "Langkah 2: Strategi Cepat Menghitung Peluang",
        question: "Apakah soal meminta peluang 'minimal 1' atau kombinasi beberapa warna sekaligus?",
        branches: [
          {
            condition: "Memuat kata 'minimal satu' / 'paling sedikit satu'",
            outcome: "Hitung `1 - P(tidak ada sama sekali)`",
            rule: "Jauh lebih singkat daripada menjumlahkan peluang 1, 2, hingga `n` kejadian sukses.",
          },
          {
            condition: "Mengambil beberapa benda sekaligus dari dua atau lebih kategori",
            outcome: "Gunakan rasio Kombinasi: `[C(k1, r1) × C(k2, r2)] / C(Total, rTotal)`",
            rule: "Pastikan jumlah atas di pembilang sama dengan `Total` dan jumlah bawah sama dengan `rTotal`.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Diagram Venn 2 himpunan, jabat tangan, pemilihan panitia/pengurus, dan peluang dadu/bola muncul reguler 2 hingga 3 soal pada SKD CPNS TIU. Pembeda Permutasi vs Kombinasi adalah konsep yang paling sering diuji.",
      bumnApplication:
        "TKD BUMN menyisipkan soal aturan perkalian dan himpunan ke dalam konteks operasional (misalnya komposisi peserta pelatihan, kombinasi jadwal shift, atau peluang cacat produk).",
      lpdpScoringImpact:
        "TBS LPDP Penalaran Kuantitatif sangat menyukai soal kombinatorika bersyarat (permutasi siklis dengan blok berdampingan dan peluang komplemen). Menguasai satu trik komplemen bisa memangkas waktu kerja dari 2 menit menjadi 25 detik.",
    },
    questions: [
      {
        id: "m12-q1",
        difficulty: "Dasar",
        question:
          "Dari `50` pelamar kerja, `32` orang mahir Excel, `28` orang mahir SQL, dan `6` orang tidak mahir keduanya. Berapa banyak pelamar yang mahir keduanya?",
        options: ["10 orang", "14 orang", "16 orang", "18 orang"],
        correctAnswer: "16 orang",
        ruleReference: "Persamaan Diagram Venn 2 Himpunan",
        explanation:
          "Gunakan `Total = A + B - Irisan + Luar`. Substitusi data: `50 = 32 + 28 - x + 6` -> `50 = 66 - x` -> `x = 16` orang. Verifikasi: hanya Excel `16`, hanya SQL `12`, keduanya `16`, tidak keduanya `6`; total `16 + 12 + 16 + 6 = 50`.",
      },
      {
        id: "m12-q2",
        difficulty: "Dasar",
        question:
          "Dalam sebuah rapat yang dihadiri `9` kepala divisi, setiap peserta berjabat tangan tepat satu kali dengan setiap peserta lainnya. Berapa total jabat tangan yang terjadi?",
        options: ["45", "72", "18", "36"],
        correctAnswer: "36",
        ruleReference: "Kombinasi Pasangan / Rumus Jabat Tangan C(n, 2)",
        explanation:
          "Jabat tangan antara A dan B sama dengan B dan A (urutan tidak penting), sehingga digunakan Kombinasi: `C(9, 2) = (9 × 8) / 2 = 36` jabat tangan.",
      },
      {
        id: "m12-q3",
        difficulty: "Menengah",
        question:
          "Dari `7` calon pengurus akan dipilih `1` Ketua, `1` Sekretaris, dan `1` Bendahara dengan syarat tidak ada rangkap jabatan. Banyaknya susunan pengurus berbeda yang dapat dibentuk adalah...",
        options: ["105", "210", "343", "35"],
        correctAnswer: "210",
        ruleReference: "Permutasi P(n, r) karena Urutan Jabatan Berpengaruh",
        explanation:
          "Karena jabatan Ketua, Sekretaris, dan Bendahara berbeda peran (urutan penting), gunakan Permutasi: `P(7, 3) = 7 × 6 × 5 = 210` susunan berbeda.",
      },
      {
        id: "m12-q4",
        difficulty: "Menengah",
        question:
          "Sebuah kantong berisi `5` bola hijau dan `3` bola kuning. Jika diambil `2` bola sekaligus secara acak, peluang terambilnya kedua bola berwarna hijau adalah...",
        options: ["5/14", "5/16", "10/21", "15/28"],
        correctAnswer: "5/14",
        ruleReference: "Peluang Pengambilan Sekaligus dengan Kombinasi",
        explanation:
          "Total bola = `8`. Ruang sampel `n(S) = C(8, 2) = (8 × 7) / 2 = 28`. Banyak cara mengambil `2` bola hijau dari `5`: `n(A) = C(5, 2) = (5 × 4) / 2 = 10`. Peluangnya `P(A) = 10 / 28 = 5 / 14`.",
      },
      {
        id: "m12-q5",
        difficulty: "Lanjutan",
        question:
          "Dua buah dadu bermata enam dilempar bersamaan satu kali. Peluang munculnya jumlah mata dadu minimal `10` adalah...",
        options: ["5/36", "1/4", "1/9", "1/6"],
        correctAnswer: "1/6",
        ruleReference: "Ruang Sampel Dua Dadu & Pencacahan Kejadian Terarah",
        explanation:
          "Ruang sampel dua dadu `n(S) = 6 × 6 = 36`. Pasangan berjumlah minimal `10` terdiri atas: jumlah `10` = `(4,6), (5,5), (6,4)` (`3` cara); jumlah `11` = `(5,6), (6,5)` (`2` cara); jumlah `12` = `(6,6)` (`1` cara). Total `n(A) = 3 + 2 + 1 = 6`. Peluangnya `6 / 36 = 1 / 6`.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m12-e1",
        flawLocation: "Salah memakai Permutasi untuk pemilihan tim tanpa jabatan",
        flawedWork:
          "Memilih `3` orang delegasi dari `8` kandidat dihitung dengan `P(8, 3) = 8 × 7 × 6 = 336` cara.",
        correctedWork:
          "Karena semua delegasi setara tanpa jabatan, gunakan Kombinasi: `C(8, 3) = (8 × 7 × 6) / (3 × 2 × 1) = 56` cara.",
        reason:
          "Permutasi menghitung `3! = 6` urutan berbeda untuk setiap kelompok 3 orang yang sama, padahal komposisi timnya identik.",
      },
      {
        id: "m12-e2",
        flawLocation: "Memakai permutasi linear pada susunan meja bundar",
        flawedWork:
          "Banyaknya cara `6` orang duduk mengelilingi meja bundar dihitung sebagai `6! = 720` susunan.",
        correctedWork:
          "Pada meja bundar digunakan permutasi siklis `(6 - 1)! = 5! = 120` susunan.",
        reason:
          "Setiap rotasi penuh di sekitar meja bundar menghasilkan posisi relatif tetangga yang sama, sehingga hasil permutasi linear harus dibagi `6`.",
      },
    ],
  },
];
