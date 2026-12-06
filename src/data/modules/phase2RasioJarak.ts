import type { LearningModule } from "../../types/modules";

export const PHASE2_MODULES: LearningModule[] = [
  {
    id: "mod-05-perbandingan",
    moduleNumber: 5,
    phaseNumber: 2,
    phaseName: "Fase 2: Perbandingan, Jarak & Produktivitas",
    tone: "c-dune",
    title: "Perbandingan Senilai, Berbalik Nilai & Skala",
    subtitle:
      "Identifikasi cepat senilai vs berbalik nilai, rasio bertingkat tiga variabel, kasus proyek terhenti, dan konversi skala jarak maupun luas.",
    levelBadge: "Fase 2 · Modul 05",
    estimatedMinutes: 20,
    linkedExerciseType: "TIU Perbandingan Kuantitatif",
    tags: ["perbandingan", "senilai", "berbalik nilai", "rasio", "skala peta", "proyek"],
    mentalModelIntro:
      "Perbandingan adalah tulang punggung soal cerita di TIU CPNS, TKD BUMN, maupun TBS LPDP. Kesalahan paling mahal di topik ini sebenarnya bukan kesalahan hitung, melainkan **salah memilih arah hubungan**: memakai kali silang pada kasus pekerja-hari, sehingga hasilnya justru makin banyak pekerja makin lama selesai.\n\nSebelum menulis satu angka pun di kertas buram, biasakan melakukan **tes akal sehat 2 detik**: 'Kalau besaran pertama naik, apakah besaran kedua ikut naik atau justru turun?' Jawaban pertanyaan tunggal ini langsung menentukan apakah kamu memakai **kali silang (senilai)** atau **kali sejajar (berbalik nilai)**.\n\nDi modul ini kamu akan membedah empat pola wajib ujian: membedakan senilai vs berbalik nilai tanpa ragu, menyambung rasio bertingkat tiga variabel (`A : B` dan `B : C`), menyelesaikan soal proyek terhenti di tengah jalan lewat pintasan satu baris, serta menghindari jebakan skala luas (`1 : n^2`).",
    goldenRules: [
      "Uji arah dulu: jika variabel A naik membuat B ikut naik, itu **senilai** (kali silang `A1/B1 = A2/B2`); jika B justru turun, itu **berbalik nilai** (kali sejajar `A1 × B1 = A2 × B2`).",
      "Untuk menggabungkan `A : B` dan `B : C`, samakan angka pada variabel jembatan (`B`) memakai KPK sebelum menghitung total atau selisih bagian.",
      "Pada soal proyek terhenti, coret hari yang sudah tuntas: terapkan `Sisa Hari Normal × Pekerja Awal = Sisa Hari Baru × Pekerja Total`, atau langsung `P_tambah = (H_henti / H_sisa_baru) × P_awal`.",
      "Skala panjang adalah `1 : n`, tetapi skala LUAS selalu kuadratnya (`1 : n^2`), dan ingat `1 km = 100.000 cm` serta `1 m^2 = 10.000 cm^2`.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Ciri Cepat Senilai (Kali Silang) vs Berbalik Nilai (Kali Sejajar)",
        explanation:
          "Pada **perbandingan senilai**, rasio kedua besaran selalu konstan (`A1 / B1 = A2 / B2`). Contoh klasik: jarak tempuh vs konsumsi BBM, jumlah barang vs total harga, serta waktu kerja mesin vs jumlah produk yang dicetak.\n\nPada **perbandingan berbalik nilai**, hasil kali kedua besaran yang selalu konstan (`A1 × B1 = A2 × B2`). Contoh klasik: jumlah pekerja vs lama hari pengerjaan, jumlah ternak vs lama habisnya pakan, serta kecepatan kendaraan vs waktu tempuh untuk jarak tetap.",
        diagram: {
          kind: "ratio-scale",
          title: "Matriks Perbandingan Senilai (Kali Silang) vs Berbalik Nilai (Kali Sejajar)",
          caption:
            "Periksa arah panah kedua variabel sebelum memilih rumus agar tidak pernah menghasilkan angka yang melawan logika.",
        },
        formula:
          "Senilai: `A1/B1 = A2/B2` (kali silang) | Berbalik Nilai: `A1×B1 = A2×B2` (kali sejajar) | Contoh Senilai: BBM-jarak, barang-harga | Contoh Berbalik: pekerja-hari, pakan-ternak",
        contrastive: {
          incorrectApproach:
            "`12` pekerja menyelesaikan proyek dalam `20` hari; untuk `15` pekerja dihitung `(15 / 12) × 20 = 25` hari.",
          correctApproach:
            "Karena pekerja dan hari berbalik nilai, kalikan sejajar: `12 × 20 = 15 × t` -> `t = 240 ÷ 15 = 16` hari.",
          reason:
            "Menambah jumlah pekerja mustahil membuat proyek lebih lambat; jawaban `25` hari langsung ketahuan salah lewat tes akal sehat.",
        },
        examples: [
          {
            problem:
              "Sebuah mobil menempuh `180 km` dengan `15 liter` bensin. Berapa liter bensin dibutuhkan untuk menempuh `300 km` pada kondisi jalan sama?",
            steps: [
              "Cek arah hubungan: jarak makin jauh -> bensin makin banyak (Perbandingan Senilai).",
              "Tulis persamaan senilai: `180 / 15 = 300 / x`.",
              "Sederhanakan ruas kiri: `180 ÷ 15 = 12 km/liter`.",
              "Hitung `x = 300 ÷ 12 = 25 liter`.",
            ],
            answer: "`25 liter`",
            shortcutNote:
              "Menghitung satuan dasar (`12 km/liter`) sering lebih cepat dan lebih kebal kesalahan daripada kali silang angka besar.",
          },
          {
            problem:
              "Persediaan pakan cukup untuk `40` ekor ayam selama `18` hari. Jika peternak membeli `8` ekor ayam lagi, berapa hari pakan tersebut akan habis?",
            steps: [
              "Hitung jumlah ayam terbaru: `40 + 8 = 48` ekor.",
              "Cek arah hubungan: ayam makin banyak -> pakan habis lebih cepat (Berbalik Nilai).",
              "Kalikan sejajar: `40 × 18 = 48 × h` -> `720 = 48h`.",
              "Hitung `h = 720 ÷ 48 = 15 hari`.",
            ],
            answer: "`15 hari`",
            shortcutNote:
              "Bisa juga coret dulu sebelum mengalikan: `(40 × 18) / 48` -> bagi `8` menjadi `(5 × 18) / 6 = 5 × 3 = 15`.",
          },
        ],
        commonPitfall:
          "Lupa menambahkan angka awal ketika soal berbunyi 'membeli `8` ekor lagi' atau 'menambah `5` pekerja lagi', sehingga langsung memasukkan angka `8` alih-alih `40 + 8 = 48`.",
      },
      {
        stepNumber: "02",
        title: "Rasio Bertingkat Tiga Variabel (`A : B` dan `B : C`)",
        explanation:
          "Ketika soal memberikan dua perbandingan terpisah seperti `A : B = 2 : 3` dan `B : C = 4 : 5`, kamu belum boleh langsung menjumlahkan `2 + 3 + 5` karena skala angka `B` pada perbandingan pertama (`3`) berbeda dengan skala `B` pada perbandingan kedua (`4`).\n\nSolusinya adalah **menyamakan variabel jembatan (`B`)** ke KPK dari `3` dan `4`, yaitu `12`. Kalikan baris pertama dengan `4` dan baris kedua dengan `3` sehingga terbentuk rasio seragam `A : B : C = 8 : 12 : 15`. Setelah seragam, gunakan rumus universal: `Nilai Ditanya = (Rasio Ditanya / Rasio Diketahui) × Nilai Diketahui`.",
        formula:
          "Samakan Jembatan: setarakan angka variabel `B` | Pola Huruf N: `(A×B2) : (B1×B2) : (B1×C)` | Rumus Nilai: `(Rasio Tanya / Rasio Tahu) × Nilai` | Total/Selisih: jumlah atau kurangi bagian rasio",
        examples: [
          {
            problem:
              "Perbandingan uang Ani dan Budi adalah `2 : 3`, sedangkan Budi dan Citra `4 : 5`. Jika jumlah uang ketiganya `Rp140.000`, berapa uang Citra?",
            steps: [
              "Variabel jembatan adalah Budi (`3` dan `4`), KPK-nya adalah `12`.",
              "Skalakan `A : B = (2 × 4) : (3 × 4) = 8 : 12` dan `B : C = (4 × 3) : (5 × 3) = 12 : 15`.",
              "Diperoleh rasio gabungan `A : B : C = 8 : 12 : 15` dengan total bagian `8 + 12 + 15 = 35`.",
              "Hitung nilai `1` bagian: `Rp140.000 ÷ 35 = Rp4.000`, sehingga uang Citra = `15 × Rp4.000 = Rp60.000`.",
            ],
            answer: "`Rp60.000`",
            shortcutNote:
              "Verifikasi cepat: Ani `Rp32.000`, Budi `Rp48.000`, Citra `Rp60.000`. Jumlahnya tepat `Rp140.000`.",
          },
          {
            problem:
              "Rasio umur Dedi dan Eka `3 : 5`, sedangkan Eka dan Fajar `2 : 3`. Jika selisih umur Fajar dan Dedi adalah `18` tahun, berapakah umur Eka?",
            steps: [
              "Samakan variabel jembatan Eka (`5` dan `2`, KPK = `10`).",
              "Diperoleh `D : E = 6 : 10` dan `E : F = 10 : 15`, sehingga `D : E : F = 6 : 10 : 15`.",
              "Selisih bagian Fajar dan Dedi: `15 - 6 = 9` bagian yang bernilai `18` tahun (`1` bagian = `2` tahun).",
              "Umur Eka = `10 × 2 = 20 tahun`.",
            ],
            answer: "`20 tahun`",
          },
        ],
        commonPitfall:
          "Mengira variabel jembatan selalu ditulis di tengah. Terkadang soal memberi `A : B` dan `A : C`; pastikan kamu menyamakan huruf yang muncul dua kali (`A`), bukan selalu angka kedua.",
      },
      {
        stepNumber: "03",
        title: "Soal Proyek Terhenti di Tengah Jalan",
        explanation:
          "Ini adalah salah satu soal paling ikonik di TIU CPNS: sebuah proyek direncanakan selesai `H` hari oleh `P` pekerja, sudah berjalan `H_jalan` hari, lalu terhenti `H_henti` hari, dan diminta selesai **tepat waktu**. Berapa tambahan pekerja yang dibutuhkan?\n\nPrinsipnya sangat jernih: **pekerjaan yang sudah diselesaikan selama `H_jalan` hari sudah beres, jadi langsung buang dari hitungan!** Yang tersisa hanyalah beban kerja `H_sisa_normal × P_awal`, yang sekarang harus dituntaskan dalam sisa hari efektif `H_sisa_baru = H_sisa_normal - H_henti`. Dari persamaan `H_sisa_normal × P_awal = H_sisa_baru × P_total`, lahir pula rumus pintas super cepat: `P_tambah = (H_henti / H_sisa_baru) × P_awal`.",
        formula:
          "Sisa Normal: `H_sisa = H_total - H_jalan` | Sisa Efektif: `H_baru = H_sisa - H_henti` | Persamaan Inti: `H_sisa × P_awal = H_baru × P_total` | Pintasan Tambah: `P_tambah = (H_henti / H_baru) × P_awal`",
        contrastive: {
          incorrectApproach:
            "Proyek `30` hari (`20` pekerja) sudah jalan `10` hari lalu libur `4` hari; langsung menghitung `30 × 20 = 16 × P_total`.",
          correctApproach:
            "Kurangi dulu `10` hari yang sudah tuntas: sisa normal `20` hari, sisa baru `16` hari -> `20 × 20 = 16 × P_total` -> `P_total = 25` (tambahan `5` pekerja).",
          reason:
            "Menggunakan `30` hari berarti menghitung ulang `10` hari pekerjaan yang sebenarnya sudah rampung.",
        },
        examples: [
          {
            problem:
              "Sebuah proyek direncanakan selesai dalam `40` hari oleh `18` pekerja. Setelah bekerja `12` hari, proyek terhenti `4` hari. Berapa tambahan pekerja agar proyek selesai tepat waktu?",
            steps: [
              "Hitung sisa hari normal (tanpa gangguan): `40 - 12 = 28` hari.",
              "Hitung sisa hari efektif setelah libur: `28 - 4 = 24` hari.",
              "Terapkan kali sejajar: `28 × 18 = 24 × P_total` -> `P_total = (28 × 18) / 24 = 21` pekerja.",
              "Hitung tambahan pekerja: `21 - 18 = 3 orang`.",
            ],
            answer: "`3 orang`",
            shortcutNote:
              "Uji pintasan: `P_tambah = (H_henti / H_baru) × P_awal = (4 / 24) × 18 = (1/6) × 18 = 3 orang` dalam 5 detik!",
          },
          {
            problem:
              "Renovasi gedung ditargetkan rampung dalam `25` hari oleh `16` pekerja. Setelah `7` hari kerja, proyek berhenti `2` hari. Berapa **total** pekerja yang harus dipekerjakan pada sisa hari agar tidak terlambat?",
            steps: [
              "Sisa hari normal: `25 - 7 = 18` hari.",
              "Sisa hari efektif: `18 - 2 = 16` hari.",
              "Persamaan sisa beban: `18 × 16 = 16 × P_total`.",
              "Coret angka `16` di kedua ruas, langsung diperoleh `P_total = 18 orang`.",
            ],
            answer: "`18 orang`",
            shortcutNote:
              "Perhatikan kata kunci soal: pertanyaan ini meminta **total pekerja** (`18`), bukan tambahan pekerja (`2`).",
          },
        ],
        commonPitfall:
          "Tertukar antara **tambahan pekerja** (`P_total - P_awal`) dan **total pekerja** (`P_total`). Opsi jebakan di soal CAT hampir selalu mencantumkan kedua angka tersebut sekaligus!",
      },
      {
        stepNumber: "04",
        title: "Skala Peta, Denah & Jebakan Skala Luas (`1 : n^2`)",
        explanation:
          "Skala `1 : n` berarti setiap `1 cm` pada peta atau denah mewakili `n cm` di dunia nyata (`Jarak Nyata = Jarak Peta × n`). Untuk peta jarak kota, hafalkan patokan konversi emas: **`1 km = 100.000 cm`** (coret `5` angka nol saat mengubah `cm` ke `km`).\n\nJebakan terbesar muncul pada soal **skala luas denah**. Karena luas adalah perkalian panjang × lebar (dua dimensi), kedua sisinya sama-sama membesar `n` kali. Akibatnya, `Luas Nyata = Luas Peta × n^2`. Saat mengubah `cm^2` ke `m^2`, bagi dengan **`10.000`** (coret `4` angka nol).",
        formula:
          "Skala Jarak: `Skala = Jarak Peta / Jarak Nyata` | Jarak Nyata: `JP × n` (`1 km = 100.000 cm`) | Skala Luas: `Luas Nyata = Luas Peta × n^2` | Konversi Luas: `1 m^2 = 10.000 cm^2`",
        contrastive: {
          incorrectApproach:
            "Taman pada denah skala `1 : 200` memiliki luas `15 cm^2`, lalu luas nyatanya dihitung `15 × 200 = 3.000 cm^2 = 0,3 m^2`.",
          correctApproach:
            "Kuadratkan faktor skalanya: `15 × 200^2 = 15 × 40.000 = 600.000 cm^2`. Bagi `10.000` menjadi `60 m^2`.",
          reason:
            "Panjang dikali `200` dan lebar juga dikali `200`, sehingga luasnya membesar `200 × 200 = 40.000` kali.",
        },
        examples: [
          {
            problem:
              "Jarak kota A dan B pada peta berskala `1 : 500.000` adalah `8 cm`. Berapakah jarak sebenarnya dalam kilometer?",
            steps: [
              "Ubah skala ke kilometer dulu: `500.000 cm = 5 km` (coret 5 nol), artinya `1 cm` mewakili `5 km`.",
              "Kalikan dengan jarak pada peta: `8 × 5 km = 40 km`.",
            ],
            answer: "`40 km`",
            shortcutNote:
              "Mengubah `n` ke km atau meter terlebih dahulu sebelum mengalikan jauh lebih aman daripada bergulat dengan jutaan sentimeter.",
          },
          {
            problem:
              "Pada denah berskala `1 : 300`, ruang rapat berbentuk persegi panjang berukuran `4 cm × 5 cm`. Berapa luas sebenarnya dalam `m^2`?",
            steps: [
              "Ubah skala ke meter: `300 cm = 3 m`, artinya `1 cm` pada denah setara `3 m` asli.",
              "Konversi masing-masing sisi: panjang `4 × 3 = 12 m`, lebar `5 × 3 = 15 m`.",
              "Hitung luas sebenarnya: `12 m × 15 m = 180 m^2`.",
            ],
            answer: "`180 m^2`",
            shortcutNote:
              "Cek lewat rumus luas: `Luas peta = 20 cm^2`, dikali `3^2 = 9` (karena `1 cm^2 = 9 m^2`) -> `20 × 9 = 180 m^2`.",
          },
        ],
        commonPitfall:
          "Membagi `cm^2` dengan `100` (bukan `10.000`) saat mengonversi ke `m^2`. Ingat bahwa `1 m = 100 cm`, maka `1 m^2 = 100 × 100 = 10.000 cm^2`.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Beban Total Manual (40 detik)",
      basic:
        "Soal: Proyek `36` hari dikerjakan `15` pekerja; setelah `12` hari berjalan, berhenti `4` hari. Berapa tambahan pekerja? Total beban = `36 × 15 = 540` hari-orang; sudah selesai `12 × 15 = 180` -> sisa `360`. Sisa hari `36 - 12 - 4 = 20` -> pekerja total `360 ÷ 20 = 18`, tambahan `18 - 15 = 3` orang.",
      standardLabel: "Cara Sisa Beban Langsung (18 detik)",
      standard:
        "Sisa hari normal `36 - 12 = 24`, sisa hari baru `24 - 4 = 20`. Persamaan `24 × 15 = 20 × P_total` -> `P_total = 360 ÷ 20 = 18`, tambahan `3` orang.",
      shortcutLabel: "Cara Rumus Tambahan Kilat (5 detik)",
      shortcut:
        "Langsung masukkan ke `P_tambah = (H_henti / H_sisa_baru) × P_awal = (4 / 20) × 15 = (1/5) × 15 = 3` orang.",
      analysis:
        "Rumus `P_tambah = (H_henti / H_sisa_baru) × P_awal` langsung menargetkan selisih pekerja yang ditanyakan tanpa perlu menghitung ratusan hari-orang maupun mengurangkan `P_awal` di akhir.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Klasifikasi Arah Perbandingan",
        question: "Ketika kuantitas pertama dinaikkan, ke arah mana kuantitas kedua bergerak?",
        branches: [
          {
            condition: "Ikut naik (BBM-jarak, mesin-output, harga-unit)",
            outcome: "Terapkan perbandingan senilai (`A1/B1 = A2/B2`).",
            rule: "Sederhanakan nilai satuan dulu bila habis dibagi.",
          },
          {
            condition: "Justru turun (pekerja-hari, pakan-ternak, kecepatan-waktu)",
            outcome: "Terapkan perbandingan berbalik nilai (`A1 × B1 = A2 × B2`).",
            rule: "Jika proyek sempat berhenti di tengah, kurangi dulu hari yang sudah dikerjakan.",
          },
        ],
      },
      {
        step: "Langkah 2: Tangani Rasio 3 Variabel atau Skala",
        question: "Apakah soal memuat dua rasio terpisah atau ukuran pada peta/denah?",
        branches: [
          {
            condition: "Dua rasio terpisah (`A:B` dan `B:C`)",
            outcome: "Samakan variabel yang muncul dua kali menggunakan KPK.",
            rule: "Hitung nilai `1` bagian dari total atau selisih yang diketahui.",
          },
          {
            condition: "Skala denah yang menanyakan LUAS",
            outcome: "Ubah faktor skala ke meter dulu (`1 cm = k m`), lalu kalikan `Luas Peta × k^2`.",
            rule: "Jangan pernah mengalikan luas hanya dengan faktor skala pangkat satu (`n`).",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Soal proyek terhenti, pakan ternak, rasio 3 variabel, dan skala peta/luas adalah materi inti TIU CPNS Perbandingan Kuantitatif yang hampir pasti keluar 2 sampai 4 nomor.",
      bumnApplication:
        "Dalam TKD BUMN dan tes analitik operasional, perbandingan senilai-berbalik nilai dipakai untuk menghitung kebutuhan tenaga kerja, kapasitas produksi, dan alokasi anggaran.",
      lpdpScoringImpact:
        "TBS LPDP kerap menyamarkan skala luas dan perbandingan berbalik nilai ke dalam soal perbandingan kuantitatif `P` vs `Q`, di mana ketelitian satuan `cm^2` ke `m^2` sangat krusial.",
    },
    questions: [
      {
        id: "m05-q1",
        difficulty: "Dasar",
        question:
          "Sebuah mesin mencetak `240` lembar brosur dalam `8` menit. Berapa lembar brosur yang dapat dicetak mesin tersebut dalam `15` menit?",
        options: ["420 lembar", "450 lembar", "480 lembar", "400 lembar"],
        correctAnswer: "450 lembar",
        ruleReference: "Perbandingan Senilai",
        explanation:
          "Waktu dan hasil cetak berbanding senilai. Laju cetak = `240 ÷ 8 = 30` lembar/menit. Dalam `15` menit: `30 × 15 = 450` lembar.",
      },
      {
        id: "m05-q2",
        difficulty: "Dasar",
        question:
          "Persediaan makanan di asrama cukup untuk `30` siswa selama `24` hari. Jika jumlah penghuni bertambah menjadi `36` siswa, persediaan makanan akan habis dalam ...",
        options: ["20 hari", "21 hari", "22 hari", "18 hari"],
        correctAnswer: "20 hari",
        ruleReference: "Perbandingan Berbalik Nilai",
        explanation:
          "Penghuni dan lama pakan berbalik nilai (kali sejajar): `30 × 24 = 36 × h` -> `720 = 36h` -> `h = 20` hari.",
      },
      {
        id: "m05-q3",
        difficulty: "Menengah",
        question:
          "Perbandingan kelereng Rian dan Sena adalah `3 : 4`, sedangkan Sena dan Tio adalah `6 : 7`. Jika jumlah kelereng Rian dan Tio `46` butir, berapa jumlah kelereng Sena?",
        options: ["28 butir", "18 butir", "22 butir", "24 butir"],
        correctAnswer: "24 butir",
        ruleReference: "Rasio Bertingkat Tiga Variabel",
        explanation:
          "Samakan variabel jembatan Sena (`4` dan `6`, KPK = `12`): `R : S = 9 : 12` dan `S : T = 12 : 14`, sehingga `R : S : T = 9 : 12 : 14`. Jumlah bagian `R + T = 9 + 14 = 23` bagian = `46` butir (`1` bagian = `2` butir). Maka kelereng Sena = `12 × 2 = 24` butir.",
      },
      {
        id: "m05-q4",
        difficulty: "Menengah",
        question:
          "Pembangunan jembatan ditargetkan rampung dalam `50` hari oleh `25` pekerja. Setelah bekerja `14` hari, proyek terhenti `6` hari akibat cuaca buruk. Berapa tambahan pekerja yang diperlukan agar selesai tepat waktu?",
        options: ["8 orang", "4 orang", "5 orang", "6 orang"],
        correctAnswer: "5 orang",
        ruleReference: "Proyek Terhenti di Tengah Jalan",
        explanation:
          "Sisa hari normal = `50 - 14 = 36` hari. Sisa hari efektif = `36 - 6 = 30` hari. Gunakan pintasan `P_tambah = (H_henti / H_sisa_baru) × P_awal = (6 / 30) × 25 = (1/5) × 25 = 5` orang.",
      },
      {
        id: "m05-q5",
        difficulty: "Lanjutan",
        question:
          "Sebuah lahan pada denah berskala `1 : 400` digambarkan dengan luas `25 cm^2`. Luas lahan sebenarnya dalam satuan meter persegi adalah ...",
        options: ["400 m^2", "1.600 m^2", "100 m^2", "200 m^2"],
        correctAnswer: "400 m^2",
        ruleReference: "Konversi Skala Luas (1 : n^2)",
        explanation:
          "Skala `1 : 400` berarti `1 cm = 4 m`, sehingga `1 cm^2 = 4^2 = 16 m^2`. Maka luas sebenarnya = `25 × 16 m^2 = 400 m^2` (atau `25 × 400^2 = 4.000.000 cm^2 = 400 m^2`).",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m05-err1",
        flawLocation: "Tidak mengurangi hari yang sudah dikerjakan pada proyek terhenti",
        flawedWork:
          "Proyek `30` hari (`12` pekerja) sudah berjalan `10` hari lalu berhenti `5` hari, dihitung `30 × 12 = 15 × P_total` -> `P_total = 24`.",
        correctedWork:
          "Sisa hari normal `30 - 10 = 20` hari, sisa baru `20 - 5 = 15` hari -> `20 × 12 = 15 × P_total` -> `P_total = 16` (tambahan `4` orang).",
        reason:
          "Sepuluh hari yang sudah dikerjakan telah mengurangi beban proyek, sehingga kali sejajar hanya berlaku atas `20` hari sisa normal.",
      },
      {
        id: "m05-err2",
        flawLocation: "Mengalikan luas denah dengan skala pangkat satu",
        flawedWork:
          "Denah skala `1 : 500` dengan luas `12 cm^2` -> luas nyata `12 × 500 = 6.000 cm^2 = 0,6 m^2`.",
        correctedWork:
          "Skala luas adalah `1 : 500^2` -> `12 × 250.000 = 3.000.000 cm^2 = 300 m^2`.",
        reason:
          "Luas melibatkan dua dimensi (panjang dan lebar), sehingga faktor skala `500` wajib dikuadratkan menjadi `250.000`.",
      },
    ],
  },

  {
    id: "mod-06-jarak-kecepatan-waktu",
    moduleNumber: 6,
    phaseNumber: 2,
    phaseName: "Fase 2: Perbandingan, Jarak & Produktivitas",
    tone: "c-dune",
    title: "Jarak, Kecepatan, Waktu, Berpapasan & Menyusul",
    subtitle:
      "Segitiga JKW, konversi satuan km/jam ke m/detik, strategi berpapasan beda jam berangkat, rumus menyusul, dan kecepatan rata-rata harmonik.",
    levelBadge: "Fase 2 · Modul 06",
    estimatedMinutes: 22,
    linkedExerciseType: "TIU Perbandingan Kuantitatif",
    tags: ["jkw", "jarak", "kecepatan", "waktu", "berpapasan", "menyusul"],
    mentalModelIntro:
      "Soal Jarak-Kecepatan-Waktu (JKW) selalu tampak ramah di permukaan, tetapi menyimpan tiga jebakan klasik yang memakan korban setiap musim ujian: satuan waktu yang tidak sejalan (menit dicampur langsung dengan `km/jam`), selisih waktu berangkat pada soal berpapasan yang lupa dihitung dulu, serta menjawab kecepatan rata-rata pulang-pergi dengan `(v1 + v2) / 2`.\n\nRahasia menaklukkan seluruh variasi JKW adalah berpikir melalui **kecepatan relatif**. Ketika dua kendaraan bergerak saling mendekat (berpapasan), jarak di antara keduanya menyusut sebesar **jumlah** kecepatan (`v1 + v2`). Ketika satu kendaraan mengejar yang lain (menyusul), jarak di antara keduanya menyusut sebesar **selisih** kecepatan (`v_cepat - v_lambat`).\n\nDi modul ini kamu akan mengunci konversi satuan `km/jam` <-> `m/detik` via faktor `5/18`, prosedur ketat berpapasan beda waktu, rumus menyusul, serta alasan matematis mengapa kecepatan rata-rata pulang-pergi selalu lebih kecil dari rata-rata biasa.",
    goldenRules: [
      "Selalu selaraskan satuan dulu: `km/jam` ke `m/detik` dikali `5/18` (atau dibagi `3,6`), dan ubah menit ke jam dengan membagi `60` (`40 menit = 2/3 jam`).",
      "Berpapasan saling mendekat menjumlahkan kecepatan (`v1 + v2`); jika jam berangkat berbeda, kurangi dulu jarak yang sudah ditempuh pihak pertama sebelum membagi.",
      "Menyusul searah mengurangkan kecepatan (`W_susul = Selisih Jarak / (v_cepat - v_lambat)`), dan jam menyusul selalu dihitung dari jam berangkat si pengejar.",
      "Kecepatan rata-rata untuk jarak pergi dan pulang yang sama memakai rata-rata harmonik `v_rata = (2 × v1 × v2) / (v1 + v2)`, bukan `(v1 + v2) / 2`.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Segitiga JKW & Konversi Satuan Kilat",
        explanation:
          "Hubungan inti kinematika sederhana dirangkum dalam Segitiga JKW: `J = K × W` (Jarak = Kecepatan × Waktu), sehingga `K = J / W` dan `W = J / K`. Syarat mutlak sebelum memasukkan angka adalah **keselarasan satuan**.\n\nUntuk berpindah antara `km/jam` dan `m/detik`, ingat bahwa `1 km / 1 jam = 1.000 m / 3.600 detik = 5/18 m/detik`. Artinya, ubah `km/jam` ke `m/detik` cukup dikali `5/18` (atau dibagi `3,6`), dan sebaliknya ubah `m/detik` ke `km/jam` dikali `18/5` (atau dikali `3,6`). Pasangan populer yang enak dihafal: `36 km/jam = 10 m/s`, `72 km/jam = 20 m/s`, `90 km/jam = 25 m/s`, `108 km/jam = 30 m/s`.",
        diagram: {
          kind: "jkw-triangle",
          title: "Segitiga JKW dan Arah Kecepatan Relatif (Berpapasan vs Menyusul)",
          caption:
            "Tutup besaran yang dicari pada segitiga JKW; perhatikan apakah kedua objek saling mendekat (+v) atau searah mengejar (-v).",
        },
        formula:
          "Segitiga JKW: `J = K × W`, `K = J/W`, `W = J/K` | km/jam ke m/s: `× 5/18` (atau `÷ 3,6`) | m/s ke km/jam: `× 18/5` (atau `× 3,6`) | Menit ke Jam: bagi `60` (`45 mnt = 3/4 jam`)",
        examples: [
          {
            problem:
              "Sebuah kereta melaju dengan kecepatan tetap `90 km/jam`. Berapa meter jarak yang ditempuh kereta tersebut dalam `20` detik?",
            steps: [
              "Ubah kecepatan ke `m/detik`: `90 × (5/18) = 5 × 5 = 25 m/detik`.",
              "Kalikan dengan waktu dalam detik: `J = 25 m/detik × 20 detik = 500 meter`.",
            ],
            answer: "`500 meter`",
            shortcutNote:
              "Karena `90` habis dibagi `18` (`90 ÷ 18 = 5`), faktor `5/18` jauh lebih rapi daripada membagi dengan desimal `3,6`.",
          },
          {
            problem:
              "Pengendara menempuh jarak `105 km` dalam waktu `1` jam `45` menit. Berapa kecepatan rata-ratanya dalam `km/jam`?",
            steps: [
              "Ubah waktu seluruhnya ke pecahan jam: `1 jam 45 menit = 1 + 45/60 = 1 + 3/4 = 7/4 jam`.",
              "Hitung `K = J ÷ W = 105 ÷ (7/4) = 105 × (4/7)`.",
              "Coret `105 ÷ 7 = 15`, lalu `15 × 4 = 60 km/jam`.",
            ],
            answer: "`60 km/jam`",
            shortcutNote:
              "Jangan pernah menulis `1 jam 45 menit` sebagai `1,45 jam`! Dalam sistem jam, `45` menit adalah `0,75` jam (`3/4` jam).",
          },
        ],
        commonPitfall:
          "Menulis `1 jam 30 menit` sebagai `1,3` jam atau `1 jam 45 menit` sebagai `1,45` jam. Satu jam berisi `60` menit, bukan `100` menit.",
      },
      {
        stepNumber: "02",
        title: "Soal Berpapasan (Waktu Berangkat Sama & Berbeda)",
        explanation:
          "Jika dua pihak berangkat **pada jam yang sama** dari dua titik berjarak `J_total` dan saling mendekat, waktu bertemu adalah `W_papas = J_total / (v1 + v2)`.\n\nJika salah satu pihak berangkat **lebih dulu**, jangan langsung membagi `J_total`! Bekukan dulu waktu pada jam berangkat pihak kedua: hitung seberapa jauh pihak pertama sudah melaju (`J_duluan = v1 × Δt`), lalu kurangkan dari jarak total (`J_sisa = J_total - J_duluan`). Barulah hitung `W_papas = J_sisa / (v1 + v2)` dan tambahkan ke **jam berangkat pihak kedua**.",
        formula:
          "Waktu Sama: `W_papas = J_total / (v1 + v2)` | Beda Jam: `J_sisa = J_total - (v1 × Δt)` | Waktu Beda: `W_papas = J_sisa / (v1 + v2)` | Jam Ketemu: `Jam Berangkat Ke-2 + W_papas`",
        contrastive: {
          incorrectApproach:
            "Kota A-B berjarak `225 km`. Ali berangkat `07.00` (`60 km/jam`), Budi `07.30` (`70 km/jam`). Langsung menghitung `225 / (60 + 70)` tanpa memotong jarak duluan Ali.",
          correctApproach:
            "Ali duluan `0,5` jam = `30 km`, sehingga sisa jarak pukul `07.30` adalah `225 - 30 = 195 km`. Maka `W_papas = 195 / 130 = 1,5` jam setelah `07.30` = pukul `09.00`.",
          reason:
            "Kecepatan gabungan `v1 + v2` baru aktif saat KEDUA kendaraan sama-sama sedang bergerak di jalan, yakni mulai pukul `07.30`.",
        },
        examples: [
          {
            problem:
              "Dua mobil berangkat bersamaan pukul `08.00` dari kota P dan Q yang berjarak `270 km` saling mendekat dengan kecepatan `50 km/jam` dan `40 km/jam`. Pukul berapa keduanya berpapasan?",
            steps: [
              "Karena berangkat bersamaan, langsung jumlahkan kecepatan: `50 + 40 = 90 km/jam`.",
              "Hitung waktu berpapasan: `W_papas = 270 ÷ 90 = 3 jam`.",
              "Tambahkan ke jam berangkat: `08.00 + 3 jam = pukul 11.00`.",
            ],
            answer: "`Pukul 11.00`",
          },
          {
            problem:
              "Jarak kota A ke B adalah `225 km`. Ali berangkat dari A pukul `07.00` (`60 km/jam`), sedangkan Budi berangkat dari B pukul `07.30` (`70 km/jam`). Pukul berapa keduanya berpapasan?",
            steps: [
              "Hitung jarak yang ditempuh Ali selama `30` menit (`0,5` jam) sebelum Budi berangkat: `0,5 × 60 = 30 km`.",
              "Hitung sisa jarak antar keduanya tepat pukul `07.30`: `225 - 30 = 195 km`.",
              "Hitung waktu berpapasan sejak `07.30`: `195 ÷ (60 + 70) = 195 ÷ 130 = 1,5 jam` (`1` jam `30` menit).",
              "Tambahkan ke jam berangkat Budi: `07.30 + 1 jam 30 menit = pukul 09.00`.",
            ],
            answer: "`Pukul 09.00`",
            shortcutNote:
              "Cek silang: Ali jalan `2` jam (`120 km`) dan Budi jalan `1,5` jam (`105 km`); `120 + 105 = 225 km`, klop!",
          },
        ],
        commonPitfall:
          "Menambahkan `W_papas` ke jam berangkat orang PERTAMA (`07.00 + 1,5 jam = 08.30`). Selalu tambahkan ke jam berangkat orang KEDUA karena `J_sisa` diukur pada saat orang kedua mulai melaju.",
      },
      {
        stepNumber: "03",
        title: "Soal Menyusul (Satu Arah)",
        explanation:
          "Pada skenario menyusul, kendaraan yang lebih lambat berangkat lebih dulu (atau start di depan), lalu kendaraan yang lebih cepat mengejar dari belakang pada rute searah. Agar bisa menyusul, kecepatan pengejar wajib lebih besar (`v_cepat > v_lambat`).\n\nSetiap jam, pengejar memangkas ketertinggalan jarak sebesar selisih kecepatan `(v_cepat - v_lambat)`. Jadi, langkahnya hanya dua: hitung dulu jarak ketertinggalan awal (`ΔJ = v_lambat × Δt`), lalu bagi dengan selisih kecepatan: `W_susul = ΔJ / (v_cepat - v_lambat)`.",
        formula:
          "Jarak Duluan: `ΔJ = v_lambat × Δt` | Waktu Susul: `W_susul = ΔJ / (v_cepat - v_lambat)` | Syarat Mutlak: `v_cepat > v_lambat` | Jam Susul: `Jam Pengejar + W_susul`",
        examples: [
          {
            problem:
              "Sebuah truk berangkat pukul `06.00` dengan kecepatan `45 km/jam`. Minibus berangkat dari titik yang sama pukul `06.40` dengan kecepatan `75 km/jam`. Pukul berapa minibus menyusul truk?",
            steps: [
              "Hitung selisih waktu berangkat: `40 menit = 40/60 = 2/3 jam`.",
              "Hitung jarak duluan truk pada pukul `06.40`: `ΔJ = 45 × (2/3) = 30 km`.",
              "Hitung selisih kecepatan: `75 - 45 = 30 km/jam`.",
              "Hitung waktu susul: `W_susul = 30 ÷ 30 = 1 jam` setelah minibus berangkat -> `06.40 + 1 jam = pukul 07.40`.",
            ],
            answer: "`Pukul 07.40`",
            shortcutNote:
              "Verifikasi jarak: pukul `07.40`, minibus sudah `1` jam (`75 km`) dan truk sudah `1 2/3` jam (`5/3 × 45 = 75 km`). Sama persis!",
          },
        ],
        commonPitfall:
          "Tertukar tanda kecepatan: menjumlahkan `v_cepat + v_lambat` saat menyusul, padahal kedua kendaraan bergerak searah sehingga yang bekerja adalah selisihnya (`v_cepat - v_lambat`).",
      },
      {
        stepNumber: "04",
        title: "Jebakan Kecepatan Rata-Rata Pulang-Pergi (Harmonik)",
        explanation:
          "Kecepatan rata-rata tidak pernah didefinisikan sebagai rata-rata angka kecepatan, melainkan **`v_rata = Jarak Total / Waktu Total`**. Ketika seseorang pergi dari A ke B dengan kecepatan `v1` lalu pulang dari B ke A melalui jarak sama dengan kecepatan `v2`, waktu yang dihabiskan saat melaju lebih lambat pasti lebih lama.\n\nKarena bobot waktu di kecepatan rendah lebih besar, kecepatan rata-ratanya selalu **lebih kecil** dari `(v1 + v2) / 2` dan mengikuti rumus rata-rata harmonik: `v_rata = (2 × v1 × v2) / (v1 + v2)`.",
        formula:
          "Definisi Baku: `v_rata = Jarak Total / Waktu Total` | Jarak Sama (PP): `v_rata = (2 × v1 × v2)/(v1 + v2)` | Batas Wajib: hasil selalu `< (v1 + v2)/2` | Jarak Berbeda: hitung `W1 + W2` terpisah",
        contrastive: {
          incorrectApproach:
            "Pergi ke kantor `40 km/jam` dan pulang melewati rute sama `60 km/jam`, lalu menjawab rata-rata `(40 + 60) / 2 = 50 km/jam`.",
          correctApproach:
            "Gunakan rata-rata harmonik: `(2 × 40 × 60) / (40 + 60) = 4.800 / 100 = 48 km/jam`.",
          reason:
            "Jika jarak rumah-kantor `120 km`, pergi butuh `3` jam dan pulang `2` jam. Total `240 km ÷ 5 jam = 48 km/jam`, bukan `50 km/jam`.",
        },
        examples: [
          {
            problem:
              "Nadia bersepeda pergi ke danau dengan kecepatan `20 km/jam` dan pulang melewati rute yang sama dengan kecepatan `30 km/jam`. Berapa kecepatan rata-rata pulang-pergi Nadia?",
            steps: [
              "Karena jarak pergi dan pulang identik, gunakan rumus harmonik `v_rata = (2 × v1 × v2) / (v1 + v2)`.",
              "Substitusi `v1 = 20` dan `v2 = 30`: `(2 × 20 × 30) / (20 + 30) = 1.200 / 50`.",
              "Hitung hasilnya: `1.200 ÷ 50 = 24 km/jam`.",
            ],
            answer: "`24 km/jam`",
            shortcutNote:
              "Di pilihan ganda, langsung coret opsi jebakan rata-rata aritmatika (`25 km/jam`) dan segala opsi di atasnya!",
          },
        ],
        commonPitfall:
          "Memakai rumus `(2 × v1 × v2) / (v1 + v2)` ketika **waktu** perjalanan sama padahal jarak berbeda. Jika WAKTU sama (misal 2 jam di `40 km/jam` dan 2 jam di `60 km/jam`), barulah rata-ratanya `(40 + 60)/2 = 50 km/jam`.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Misalkan Jarak Manual (35 detik)",
      basic:
        "Soal: Budi pergi dari A ke B dengan kecepatan `60 km/jam` lalu pulang dari B ke A dengan kecepatan `90 km/jam`. Misalkan jarak `180 km` -> waktu pergi `3` jam, waktu pulang `2` jam -> `v_rata = (180 + 180) / (3 + 2) = 360 / 5 = 72 km/jam`.",
      standardLabel: "Cara Rumus Harmonik (15 detik)",
      standard:
        "Substitusi langsung: `v_rata = (2 × 60 × 90) / (60 + 90) = 10.800 / 150 = 72 km/jam`.",
      shortcutLabel: "Cara Eliminasi + Coret Cepat (7 detik)",
      shortcut:
        "Coret dulu opsi jebakan `(60 + 90)/2 = 75 km/jam` dan yang lebih besar. Sederhanakan `(2 × 60 × 90) / 150`: coret `150` dengan `30` -> `(2 × 2 × 90) / 5 = 4 × 18 = 72 km/jam`.",
      analysis:
        "Menggabungkan rumus harmonik dengan penyederhanaan faktor sebelum mengalikan menghindarkan kamu dari ribuan digit sekaligus menyingkirkan opsi jebakan `75 km/jam` sejak detik pertama.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Cek Skenario Gerak Dua Objek",
        question: "Apakah kedua objek bergerak saling mendekat, searah mengejar, atau satu objek pulang-pergi?",
        branches: [
          {
            condition: "Saling mendekat (berpapasan)",
            outcome: "Jumlahkan kecepatan (`v1 + v2`).",
            rule: "Jika jam berangkat berbeda, kurangi dulu jarak yang sudah ditempuh pihak pertama.",
          },
          {
            condition: "Searah mengejar (menyusul)",
            outcome: "Kurangkan kecepatan (`v_cepat - v_lambat`).",
            rule: "Hitung jarak duluan pihak lambat (`v_lambat × Δt`), lalu bagi dengan selisih kecepatan.",
          },
          {
            condition: "Satu objek menempuh rute pergi dan pulang (jarak sama)",
            outcome: "Gunakan rata-rata harmonik `(2 × v1 × v2) / (v1 + v2)`.",
            rule: "Pastikan hasil akhirnya lebih kecil daripada `(v1 + v2) / 2`.",
          },
        ],
      },
      {
        step: "Langkah 2: Verifikasi Satuan dan Titik Waktu",
        question: "Apakah semua satuan kecepatan, jarak, dan waktu sudah selaras?",
        branches: [
          {
            condition: "Ada campuran `km/jam` dengan `meter` atau `detik`",
            outcome: "Konversi kecepatan memakai `× 5/18` (`km/jam -> m/s`) atau `× 18/5` (`m/s -> km/jam`).",
            rule: "Jangan pernah mencampur menit ke dalam desimal langsung (ubah menit menjadi `menit/60` jam).",
          },
          {
            condition: "Soal menanyakan jam bertemu atau menyusul",
            outcome: "Tambahkan durasi hasil bagi ke jam berangkat pihak KEDUA.",
            rule: "Jika soal juga menanyakan jarak dari titik A, kalikan total waktu jalan pihak A dengan `v_A`.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Soal berpapasan beda jam, menyusul, dan kecepatan rata-rata pulang-pergi adalah menu tetap TIU CPNS (biasanya 1 sampai 2 soal per sesi) karena menguji literasi soal cerita sekaligus ketelitian konversi menit-jam.",
      bumnApplication:
        "Di TKD BUMN dan tes logistik/transportasi (KAI, Pelindo, Jasa Marga), konversi `km/jam` ke `m/detik` serta kecepatan relatif sering muncul dalam studi kasus operasional.",
      lpdpScoringImpact:
        "Pada TBS LPDP, soal JKW kerap hadir dalam format Kecukupan Data atau Perbandingan Kuantitatif di mana jebakan rata-rata harmonik menjadi pembeda skor atas.",
    },
    questions: [
      {
        id: "m06-q1",
        difficulty: "Dasar",
        question: "Kecepatan `72 km/jam` jika dinyatakan dalam satuan `m/detik` adalah ...",
        options: ["20 m/detik", "24 m/detik", "15 m/detik", "18 m/detik"],
        correctAnswer: "20 m/detik",
        ruleReference: "Konversi Satuan Kecepatan (5/18)",
        explanation:
          "Kalikan dengan `5/18`: `72 × (5/18) = 4 × 5 = 20 m/detik`.",
      },
      {
        id: "m06-q2",
        difficulty: "Dasar",
        question:
          "Dua bus berangkat bersamaan pukul `09.00` dari dua kota berjarak `300 km` dan melaju saling mendekat dengan kecepatan `65 km/jam` dan `55 km/jam`. Keduanya akan berpapasan pukul ...",
        options: ["11.15", "11.30", "12.00", "11.00"],
        correctAnswer: "11.30",
        ruleReference: "Berpapasan Waktu Berangkat Sama",
        explanation:
          "Kecepatan gabungan = `65 + 55 = 120 km/jam`. Waktu berpapasan = `300 ÷ 120 = 2,5` jam (`2` jam `30` menit). Maka keduanya bertemu pukul `09.00 + 2 jam 30 menit = 11.30`.",
      },
      {
        id: "m06-q3",
        difficulty: "Menengah",
        question:
          "Sepeda motor berangkat pukul `07.00` dengan kecepatan `40 km/jam`. Sebuah mobil menyusul dari titik yang sama pukul `07.30` dengan kecepatan `60 km/jam`. Mobil akan menyusul sepeda motor pada pukul ...",
        options: ["08.45", "09.00", "08.15", "08.30"],
        correctAnswer: "08.30",
        ruleReference: "Rumus Menyusul Satu Arah",
        explanation:
          "Motor berangkat `30` menit (`0,5` jam) lebih dulu sehingga unggul jarak `0,5 × 40 = 20 km`. Selisih kecepatan = `60 - 40 = 20 km/jam`. Waktu susul = `20 ÷ 20 = 1` jam setelah mobil berangkat (`07.30 + 1 jam = 08.30`).",
      },
      {
        id: "m06-q4",
        difficulty: "Menengah",
        question:
          "Sebuah mobil pergi ke luar kota dengan kecepatan `45 km/jam` dan pulang melewati rute yang sama dengan kecepatan `90 km/jam`. Kecepatan rata-rata seluruh perjalanan mobil tersebut adalah ...",
        options: ["67,5 km/jam", "55 km/jam", "60 km/jam", "65 km/jam"],
        correctAnswer: "60 km/jam",
        ruleReference: "Kecepatan Rata-Rata Harmonik Pulang-Pergi",
        explanation:
          "Karena jarak pergi dan pulang sama, gunakan `v_rata = (2 × 45 × 90) / (45 + 90) = 8.100 / 135 = 60 km/jam`. Jangan terjebak opsi `67,5 km/jam` yang merupakan rata-rata biasa.",
      },
      {
        id: "m06-q5",
        difficulty: "Lanjutan",
        question:
          "Jarak kota X dan Y adalah `245 km`. Andi berangkat dari X pukul `08.00` (`50 km/jam`), sedangkan Bima berangkat dari Y pukul `08.30` (`60 km/jam`). Pada pukul berapa dan di jarak berapa km dari kota X mereka berpapasan?",
        options: [
          "Pukul 10.30, jarak 120 km dari X",
          "Pukul 10.30, jarak 125 km dari X",
          "Pukul 11.00, jarak 150 km dari X",
          "Pukul 10.00, jarak 100 km dari X",
        ],
        correctAnswer: "Pukul 10.30, jarak 125 km dari X",
        ruleReference: "Berpapasan Beda Jam Berangkat + Posisi Pertemuan",
        explanation:
          "Andi melaju duluan `0,5` jam sejauh `0,5 × 50 = 25 km`, menyisakan jarak `245 - 25 = 220 km` pada pukul `08.30`. Waktu bertemu = `220 ÷ (50 + 60) = 2` jam setelah `08.30` = pukul `10.30`. Total waktu perjalanan Andi = `2,5` jam, sehingga jarak dari X = `2,5 × 50 = 125 km`.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m06-err1",
        flawLocation: "Menggunakan rata-rata aritmatika untuk kecepatan pulang-pergi",
        flawedWork:
          "Pergi `30 km/jam` dan pulang rute sama `60 km/jam`, maka kecepatan rata-rata `(30 + 60) / 2 = 45 km/jam`.",
        correctedWork:
          "Gunakan rata-rata harmonik: `v_rata = (2 × 30 × 60) / (30 + 60) = 3.600 / 90 = 40 km/jam`.",
        reason:
          "Waktu yang dihabiskan pada kecepatan `30 km/jam` dua kali lebih lama daripada saat `60 km/jam`, sehingga kecepatan rata-rata tertarik turun ke `40 km/jam`.",
      },
      {
        id: "m06-err2",
        flawLocation: "Menjumlahkan kecepatan pada skenario menyusul searah",
        flawedWork:
          "Mobil A (`40 km/jam`) duluan `20 km`, dikejar mobil B (`60 km/jam`), dihitung `W_susul = 20 / (60 + 40) = 0,2 jam`.",
        correctedWork:
          "Karena bergerak searah, pakai selisih kecepatan: `W_susul = 20 / (60 - 40) = 20 / 20 = 1 jam`.",
        reason:
          "Penjumlahan kecepatan hanya berlaku saat dua objek saling mendekat (berpapasan), sedangkan objek yang mengejar searah hanya memotong jarak sebesar selisih kecepatannya.",
      },
    ],
  },

  {
    id: "mod-07-laju-kerja-pipa",
    moduleNumber: 7,
    phaseNumber: 2,
    phaseName: "Fase 2: Perbandingan, Jarak & Produktivitas",
    tone: "c-dune",
    title: "Laju Kerja Bersama, Pekerja & Debit Pengisian",
    subtitle:
      "Kombinasi laju kerja bersama, metode KPK beban kerja bebas pecahan, skenario pekerja masuk-keluar, dan debit pipa pengisian vs pengurasan.",
    levelBadge: "Fase 2 · Modul 07",
    estimatedMinutes: 20,
    linkedExerciseType: "TIU Perbandingan Kuantitatif",
    tags: ["laju kerja", "pekerja bersama", "pipa", "debit", "kpk beban kerja"],
    mentalModelIntro:
      "Soal kerja bersama dan pipa pengisian tangki sering membuat peserta stres karena dipenuhi penjumlahan pecahan seperti `1/12 + 1/15 + 1/20 - 1/30`. Apalagi jika di tengah jalan salah satu pekerja izin keluar atau kran pembuangan ditutup, pecahan bertumpuk dengan cepat dan sangat rentan salah hitung.\n\nAda satu teknik elegan yang membuat seluruh pecahan itu lenyap seketika: **Metode KPK Beban Kerja**. Alih-alih menganggap satu proyek bernilai `1` pekerjaan utuh, kita misalkan total pekerjaan sama dengan KPK seluruh durasi (misalnya `60` unit batu bata atau `36` liter air). Begitu total beban berbentuk bilangan bulat, laju setiap pekerja atau pipa langsung menjadi bilangan bulat sederhana yang tinggal dijumlah dan dikurangkan!\n\nModul ini membahas rumus baku dan pintasan dua pekerja `(A × B)/(A + B)`, transformasi nol-pecahan via Metode KPK, kasus pekerja keluar/masuk di tengah proyek, hingga debit bersih pipa isi melawan pipa kuras.",
    goldenRules: [
      "Jangan pernah merata-ratakan waktu kerja bersama; jika A dan B bekerja bersama, waktunya PASTI lebih singkat dari pekerja tercepat (`T < min(A, B)`).",
      "Untuk tepat dua pekerja, gunakan pintasan kilat `T = (A × B) / (A + B)`, dan untuk mencari salah satu pekerja pakai `B = (A × T) / (A - T)`.",
      "Untuk 3 pekerja, pekerja masuk-keluar, atau pipa bocor, terapkan **Metode KPK Beban Kerja**: tetapkan total beban = `KPK` durasi agar semua laju menjadi bilangan bulat.",
      "Pipa pengisian bertanda positif (`+`), sedangkan pipa pengurasan atau kebocoran bertanda negatif (`-`): `1/T = 1/A + 1/B - 1/C`.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Rumus Laju Bersama & Pintasan Dua Pekerja",
        explanation:
          "Jika pekerja A menyelesaikan sebuah tugas sendirian dalam `A` jam, maka dalam `1` jam ia menuntaskan `1/A` bagian tugas (inilah **laju kerja**). Saat A dan B bekerja bersamaan, yang dijumlahkan adalah laju per jamnya: `1/T = 1/A + 1/B`.\n\nDengan menyamakan penyebut menjadi `(A + B) / (A × B)` lalu membaliknya, lahirlah pintasan andalan untuk dua pekerja: **`T = (A × B) / (A + B)`** (kali dibagi jumlah). Sebaliknya, jika waktu bersama `T` dan waktu `A` diketahui lalu kamu mencari waktu `B` sendirian, cukup pakai **`B = (A × T) / (A - T)`** (kali dibagi selisih).",
        diagram: {
          kind: "work-rate-bar",
          title: "Kombinasi Laju Kerja Bersama dan Skala Beban KPK",
          caption:
            "Setiap pekerja menyumbang blok laju per jam; menggabungkan dua pekerja selalu mempercepat waktu selesai di bawah pekerja tercepat.",
        },
        formula:
          "Rumus Baku: `1/T = 1/A + 1/B` | Pintasan 2 Orang: `T = (A × B)/(A + B)` | Cari 1 Pekerja: `B = (A × T)/(A - T)` | Tes Logika: `T` selalu `< min(A, B)`",
        contrastive: {
          incorrectApproach:
            "A menyelesaikan proyek dalam `6` hari dan B dalam `12` hari; jika bekerja bersama, dihitung `(6 + 12) / 2 = 9` hari.",
          correctApproach:
            "Gunakan pintasan kali dibagi jumlah: `T = (6 × 12) / (6 + 12) = 72 / 18 = 4` hari.",
          reason:
            "A sendirian saja sudah selesai `6` hari; mustahil dibantu B justru mundur menjadi `9` hari!",
        },
        examples: [
          {
            problem:
              "Mesin A dapat mencetak satu pesanan brosur dalam `10` jam dan Mesin B dalam `15` jam. Berapa jam pesanan selesai jika kedua mesin dijalankan bersama?",
            steps: [
              "Gunakan pintasan dua objek: `T = (A × B) / (A + B)`.",
              "Substitusi `A = 10` dan `B = 15`: `T = (10 × 15) / (10 + 15) = 150 / 25`.",
              "Diperoleh `T = 6 jam`.",
            ],
            answer: "`6 jam`",
            shortcutNote:
              "Cek kewajaran: `6` jam lebih cepat dari Mesin A (`10` jam), valid!",
          },
          {
            problem:
              "Jika Rina dan Sinta bekerja bersama, satu modul desain tuntas dalam `4` jam. Jika Rina bekerja sendiri butuh `12` jam, berapa jam waktu yang dibutuhkan Sinta sendirian?",
            steps: [
              "Gunakan pintasan mencari satu pekerja: `B = (A × T) / (A - T)`.",
              "Substitusi `A = 12` dan `T = 4`: `B = (12 × 4) / (12 - 4) = 48 / 8`.",
              "Diperoleh `B = 6 jam`.",
            ],
            answer: "`6 jam`",
          },
        ],
        commonPitfall:
          "Lupa membalik hasil penjumlahan pecahan `1/10 + 1/15 = 5/30 = 1/6`, lalu menjawab `1/6` jam alih-alih `6` jam.",
      },
      {
        stepNumber: "02",
        title: "Metode KPK Beban Kerja (Nol Pecahan!)",
        explanation:
          "Begitu soal melibatkan tiga pekerja atau lebih, rumus `1/T = 1/A + 1/B + 1/C` mulai terasa lambat. Beralihlah ke **Metode KPK Beban Kerja** dalam empat langkah kilat:\n\n1. Ambil `Total Beban = KPK` dari semua waktu yang disebut di soal.\n2. Hitung laju tiap pekerja dengan pembagian bulat: `Laju = Total Beban ÷ Waktu`.\n3. Jumlahkan seluruh laju pekerja yang aktif.\n4. Hitung waktu selesai: `Waktu = Total Beban ÷ Laju Total`.",
        formula:
          "Langkah 1: `Total Beban = KPK(A, B, C)` | Langkah 2: `Laju = Total Beban ÷ Waktu` | Langkah 3: `Laju Total = Σ Laju Aktif` | Langkah 4: `Waktu = Total Beban ÷ Laju Total`",
        examples: [
          {
            problem:
              "Ani, Budi, dan Cici masing-masing dapat menyelesaikan sebuah proyek dalam `12`, `15`, dan `20` hari. Jika ketiganya bekerja bersama, berapa hari proyek rampung?",
            steps: [
              "Tetapkan Total Beban = `KPK(12, 15, 20) = 60` unit tugas.",
              "Hitung laju bulat tiap orang: Ani `60 ÷ 12 = 5` unit/hari, Budi `60 ÷ 15 = 4` unit/hari, Cici `60 ÷ 20 = 3` unit/hari.",
              "Jumlahkan laju gabungan: `5 + 4 + 3 = 12` unit/hari.",
              "Hitung waktu bersama: `60 ÷ 12 = 5 hari`.",
            ],
            answer: "`5 hari`",
            shortcutNote:
              "Tidak ada satu pun pecahan yang ditulis; seluruh soal tuntas hanya dengan aritmatika bilangan bulat kecil.",
          },
        ],
        commonPitfall:
          "Salah memilih KPK sehingga muncul laju desimal. Jika ragu KPK terkecil, kelipatan persekutuan apa pun (misalnya `120`) tetap memberikan jawaban akhir yang sama persis.",
      },
      {
        stepNumber: "03",
        title: "Pekerja Masuk atau Keluar di Tengah Pekerjaan",
        explanation:
          "Metode KPK bersinar paling terang saat kondisi tim berubah di tengah jalan, misalnya dua orang bekerja bersama dulu selama `k` hari, lalu satu orang keluar dan sisanya dilanjutkan sendiri.\n\nCukup bagi alur kerja menjadi dua babak: hitung berapa unit tugas yang selesai pada babak pertama (`Laju Awal × Waktu Awal`), kurangkan dari `Total Beban` untuk mendapat **Sisa Beban**, lalu bagi `Sisa Beban` dengan laju pekerja yang tersisa di babak kedua.",
        formula:
          "Babak 1: `Selesai = Laju Awal × Waktu Awal` | Sisa Beban: `Sisa = Total Beban - Selesai` | Babak 2: `Waktu Sisa = Sisa ÷ Laju Baru` | Durasi Total: `Waktu Awal + Waktu Sisa`",
        examples: [
          {
            problem:
              "Dani dapat mengecat rumah dalam `12` hari dan Eko dalam `18` hari. Mereka bekerja bersama selama `4` hari, lalu Dani berhenti dan sisanya dilanjutkan Eko sendiri. Berapa hari lagi Eko menyelesaikan sisa pengecatan?",
            steps: [
              "Tetapkan Total Beban = `KPK(12, 18) = 36` unit.",
              "Laju Dani = `36 ÷ 12 = 3` unit/hari; Laju Eko = `36 ÷ 18 = 2` unit/hari.",
              "Babak 1 (bersama `4` hari): `(3 + 2) × 4 = 20` unit selesai.",
              "Sisa beban = `36 - 20 = 16` unit. Dilanjutkan Eko sendiri (`2` unit/hari): `16 ÷ 2 = 8 hari lagi`.",
            ],
            answer: "`8 hari lagi` (total durasi proyek `12` hari)",
            shortcutNote:
              "Cermati redaksi akhir soal: 'berapa hari LAGI' (`8` hari) berbeda dengan 'berapa TOTAL hari dari awal' (`4 + 8 = 12` hari).",
          },
        ],
        commonPitfall:
          "Lupa mengecek apakah pertanyaan meminta **tambahan waktu sisa** atau **total waktu sejak hari pertama**.",
      },
      {
        stepNumber: "04",
        title: "Pipa Pengisian vs Pipa Pengurasan (Debit Bersih)",
        explanation:
          "Soal tangki air dengan kran pengisi dan saluran penguras (atau kebocoran) secara matematis 100% identik dengan soal laju kerja. Bedanya hanya pada tanda: setiap pipa **pengisi** memberi laju positif (`+`), sedangkan pipa **penguras/bocor** memberi laju negatif (`-`).\n\nDengan Metode KPK, tetapkan kapasitas tangki = `KPK` seluruh durasi pipa dalam satuan 'liter fiktif'. Tangki hanya bisa penuh apabila **laju bersih (`Isi - Kuras`) bernilai positif**.",
        formula:
          "Rumus Pipa: `1/T = 1/A + 1/B - 1/C` | Laju Bersih: `Debit Isi - Debit Kuras` | Syarat Penuh: `Debit Isi > Debit Kuras` | Waktu Penuh: `Kapasitas KPK ÷ Laju Bersih`",
        contrastive: {
          incorrectApproach:
            "Pipa isi penuh dalam `6` jam, pipa kuras mengosongkan dalam `10` jam; dibuka bersama dihitung `1/6 + 1/10 = 8/30`.",
          correctApproach:
            "Karena pipa kuras membuang air, lajunya negatif: `1/T = 1/6 - 1/10 = (5 - 3)/30 = 2/30 = 1/15` -> penuh dalam `15` jam.",
          reason:
            "Pipa penguras memperlambat pengisian, sehingga waktu penuh harus lebih lama dari `6` jam, bukan lebih cepat.",
        },
        examples: [
          {
            problem:
              "Pipa A mengisi bak dalam `6` jam, Pipa B mengisi dalam `12` jam, sedangkan Pipa C menguras bak penuh hingga kosong dalam `8` jam. Jika ketiga kran dibuka bersamaan dari kondisi kosong, berapa jam bak terisi penuh?",
            steps: [
              "Tetapkan Kapasitas Bak = `KPK(6, 12, 8) = 24` unit.",
              "Hitung laju bertanda: Pipa A = `+4`, Pipa B = `+2`, Pipa C (kuras) = `-3` unit/jam.",
              "Hitung laju bersih: `4 + 2 - 3 = +3` unit/jam.",
              "Waktu terisi penuh: `24 ÷ 3 = 8 jam`.",
            ],
            answer: "`8 jam`",
            shortcutNote:
              "Jika ada soal 'bak sudah terisi setengah', cukup ubah target sisa kapasitas menjadi `1/2 × 24 = 12` unit, lalu bagi dengan laju bersih (`12 ÷ 3 = 4` jam).",
          },
        ],
        commonPitfall:
          "Lupa memberi tanda negatif pada pipa pembuangan atau kebocoran, terutama ketika kalimat soal menyamarkannya sebagai 'lubang di dasar tangki'.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Pecahan Standar (35 detik)",
      basic:
        "Soal: Pipa A mengisi tangki `10` jam, Pipa B `15` jam, dan lubang bocor menguras `30` jam. Hitung `1/10 + 1/15 - 1/30 = 3/30 + 2/30 - 1/30 = 4/30`, lalu balik menjadi `30/4 = 7,5` jam.",
      standardLabel: "Cara Pintasan Bertahap (22 detik)",
      standard:
        "Gabung A dan B dulu: `(10 × 15)/(10 + 15) = 6` jam. Lalu lawan bocor: `(6 × 30)/(30 - 6) = 180 / 24 = 7,5` jam.",
      shortcutLabel: "Cara KPK Beban Kerja (8 detik)",
      shortcut:
        "Tetapkan kapasitas `30` unit -> laju A `+3`, B `+2`, bocor `-1` -> bersih `3 + 2 - 1 = 4` unit/jam -> waktu = `30 ÷ 4 = 7,5` jam tanpa menyentuh pecahan.",
      analysis:
        "Metode KPK menang telak terutama begitu jumlah pipa atau tahap kejadian lebih dari dua, karena semua angka tetap bulat kecil dan mudah dilacak di kepala.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Pilih Rumus Pintas atau Metode KPK",
        question: "Berapa banyak aktor (pekerja/mesin/pipa) dan apakah ada perubahan tim di tengah jalan?",
        branches: [
          {
            condition: "Hanya 2 pekerja/pipa aktif dari awal hingga selesai",
            outcome: "Langsung pakai pintasan `(A × B) / (A + B)` (atau `(A × B) / (B - A)` jika satu isi satu kuras).",
            rule: "Pastikan hasil `T` lebih kecil dari keduanya jika saling membantu.",
          },
          {
            condition: "3+ pekerja/pipa, atau ada yang keluar/masuk/ditutup di tengah jalan",
            outcome: "Gunakan Metode KPK Beban Kerja.",
            rule: "Tetapkan `Total Beban = KPK` semua durasi, lalu lacak unit selesai per babak.",
          },
        ],
      },
      {
        step: "Langkah 2: Cek Pertanyaan Akhir Soal",
        question: "Apakah soal menanyakan waktu sisa atau total waktu dari awal?",
        branches: [
          {
            condition: "Redaksi 'berapa lama LAGI' atau 'sisa pekerjaan diselesaikan dalam'",
            outcome: "Jawab hanya durasi Babak 2 (`Sisa Beban ÷ Laju Baru`).",
            rule: "Jangan tambahkan durasi Babak 1.",
          },
          {
            condition: "Redaksi 'berapa TOTAL waktu hingga selesai/penuh dari awal'",
            outcome: "Jumlahkan durasi Babak 1 + Babak 2.",
            rule: "Verifikasi silang dengan mengecek total fraksi kerja = `1`.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Soal kerja bersama dan pipa pengisian masuk klaster TIU Perbandingan Kuantitatif yang sering dianggap 'soal horor' oleh peserta; menguasai Metode KPK membuatmu menyelesaikan soal ini dalam 20 detik saja.",
      bumnApplication:
        "Dalam TKD BUMN bidang manufaktur, energi, dan utilitas, konsep laju kerja gabungan serta debit bersih mencerminkan analisis kapasitas produksi harian.",
      lpdpScoringImpact:
        "TBS LPDP gemar mengombinasikan pekerja keluar di tengah jalan dengan perbandingan kuantitatif `P` vs `Q`; metode KPK menjaga akurasi penuh saat tekanan waktu memuncak.",
    },
    questions: [
      {
        id: "m07-q1",
        difficulty: "Dasar",
        question:
          "Pekerja A dapat menyelesaikan laporan dalam `12` jam dan pekerja B dalam `24` jam. Jika keduanya bekerja bersama, laporan tersebut selesai dalam ...",
        options: ["9 jam", "10 jam", "6 jam", "8 jam"],
        correctAnswer: "8 jam",
        ruleReference: "Pintasan Dua Pekerja Bersama",
        explanation:
          "Gunakan `(A × B) / (A + B) = (12 × 24) / (12 + 24) = 288 / 36 = 8` jam.",
      },
      {
        id: "m07-q2",
        difficulty: "Dasar",
        question:
          "Tiga mesin X, Y, dan Z masing-masing mampu menuntaskan satu batch pesanan dalam `6`, `12`, dan `12` jam. Jika ketiga mesin dijalankan bersamaan, pesanan rampung dalam ...",
        options: ["5 jam", "2 jam", "3 jam", "4 jam"],
        correctAnswer: "3 jam",
        ruleReference: "Metode KPK Beban Kerja",
        explanation:
          "Ambil Total Beban = `KPK(6, 12, 12) = 12` unit. Laju masing-masing: X = `2`, Y = `1`, Z = `1` unit/jam. Laju total = `2 + 1 + 1 = 4` unit/jam, sehingga waktu selesai = `12 ÷ 4 = 3` jam.",
      },
      {
        id: "m07-q3",
        difficulty: "Menengah",
        question:
          "Kran A dapat mengisi kolam dari kosong hingga penuh dalam `8` jam, sedangkan kran pembuangan B mengosongkan kolam penuh dalam `24` jam. Jika keduanya dibuka bersamaan saat kolam kosong, kolam akan penuh dalam ...",
        options: ["10 jam", "12 jam", "14 jam", "16 jam"],
        correctAnswer: "12 jam",
        ruleReference: "Debit Bersih Pipa Isi vs Kuras",
        explanation:
          "Tetapkan kapasitas `KPK(8, 24) = 24` unit. Laju kran A = `+3` unit/jam, kran B = `-1` unit/jam. Laju bersih = `3 - 1 = 2` unit/jam. Waktu penuh = `24 ÷ 2 = 12` jam.",
      },
      {
        id: "m07-q4",
        difficulty: "Menengah",
        question:
          "Bagas dapat mengetik sebuah naskah dalam `10` jam dan Citra dalam `15` jam. Mereka mengetik bersama selama `3` jam, lalu Bagas keluar. Berapa jam lagi Citra menyelesaikan sisa naskah tersebut sendirian?",
        options: ["7,5 jam", "8,5 jam", "6 jam", "7 jam"],
        correctAnswer: "7,5 jam",
        ruleReference: "Pekerja Keluar di Tengah Pekerjaan",
        explanation:
          "Tetapkan Total Beban = `KPK(10, 15) = 30` unit. Laju Bagas = `3`, Citra = `2` unit/jam. Selama `3` jam bersama terselesaikan `(3 + 2) × 3 = 15` unit. Sisa beban = `30 - 15 = 15` unit, diselesaikan Citra sendiri dalam `15 ÷ 2 = 7,5` jam.",
      },
      {
        id: "m07-q5",
        difficulty: "Lanjutan",
        question:
          "Sebuah tangki kosong diisi Pipa P (`12` jam) dan Pipa Q (`18` jam), sementara Pipa R mengurasnya (`36` jam). Setelah `4` jam ketiga pipa terbuka bersama, Pipa R ditutup. Berapa **total** waktu dari awal hingga tangki penuh?",
        options: ["6 jam", "7 jam", "8 jam", "9 jam"],
        correctAnswer: "8 jam",
        ruleReference: "Metode KPK Multi-Babak Pipa Isi-Kuras",
        explanation:
          "Tetapkan kapasitas = `KPK(12, 18, 36) = 36` unit. Laju P = `+3`, Q = `+2`, R = `-1`. Babak 1 (`4` jam bersama): laju bersih `3 + 2 - 1 = 4` unit/jam -> terisi `4 × 4 = 16` unit. Sisa = `36 - 16 = 20` unit. Setelah R ditutup, laju P + Q = `5` unit/jam -> butuh `20 ÷ 5 = 4` jam lagi. Total waktu = `4 + 4 = 8` jam.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m07-err1",
        flawLocation: "Merata-ratakan waktu pengerjaan dua orang",
        flawedWork:
          "A menyelesaikan pekerjaan `8` jam dan B `12` jam, maka bersama-sama selesai `(8 + 12) / 2 = 10` jam.",
        correctedWork:
          "Gunakan `(8 × 12) / (8 + 12) = 96 / 20 = 4,8` jam.",
        reason:
          "Bekerja bersama selalu lebih cepat daripada pekerja tercepat (`< 8` jam), bukan di antara kedua durasi.",
      },
      {
        id: "m07-err2",
        flawLocation: "Menjumlahkan laju pipa kuras alih-alih mengurangkannya",
        flawedWork:
          "Pipa isi `4` jam dan pipa kuras `12` jam dibuka bersamaan, dihitung `1/T = 1/4 + 1/12 = 4/12 = 1/3` -> `3` jam.",
        correctedWork:
          "Pipa kuras bertanda negatif: `1/T = 1/4 - 1/12 = 2/12 = 1/6` -> penuh dalam `6` jam.",
        reason:
          "Pipa penguras membuang air keluar tangki sehingga mengurangi laju pengisian bersih.",
      },
    ],
  },

  {
    id: "mod-08-statistika-rata-rata",
    moduleNumber: 8,
    phaseNumber: 2,
    phaseName: "Fase 2: Perbandingan, Jarak & Produktivitas",
    tone: "c-dune",
    title: "Rata-Rata Gabungan, Median & Analisis Tabel/Grafik",
    subtitle:
      "Mean-median-modus, metode jungkat-jungkit untuk rata-rata gabungan, dampak penambahan data baru, dan pembacaan cepat tabel serta grafik.",
    levelBadge: "Fase 2 · Modul 08",
    estimatedMinutes: 20,
    linkedExerciseType: "Penalaran Analitis & Data",
    tags: ["statistika", "rata-rata gabungan", "median", "modus", "tabel", "grafik"],
    mentalModelIntro:
      "Statistika dasar dalam seleksi CPNS, BUMN, dan LPDP bukan menguji rumus simpangan baku universitas, melainkan **intuisi keseimbangan data**. Setiap kali kamu diminta mencari rata-rata gabungan `12` staf lama dan `8` staf baru, atau mencari nilai satu peserta susulan yang menaikkan rata-rata kelas, mengalikan angka jutaan secara langsung hanya membuang energi.\n\nBayangkan rata-rata sebagai **titik tumpu jungkat-jungkit**. Kelompok dengan jumlah anggota lebih banyak akan menarik titik tumpu lebih dekat ke nilainya, dan total kelebihan nilai di sisi kanan selalu persis menyeimbangkan total kekurangan nilai di sisi kiri. Cara pandang ini melenyapkan perkalian besar dan mempercepat perhitungan hingga lima kali lipat.\n\nDi modul penutup Fase 2 ini, kamu akan menguasai metode jungkat-jungkit untuk rata-rata gabungan, trik cepat efek masuk-keluar satu data, perbedaan respons mean vs median terhadap nilai ekstrem (outlier), serta strategi membaca persentase pertumbuhan dan pangsa dari tabel maupun grafik batang.",
    goldenRules: [
      "Pada rata-rata gabungan, perbandingan jumlah anggota selalu berbanding terbalik dengan jaraknya ke titik rata-rata gabungan: `n1 : n2 = |x2 - x_gab| : |x_gab - x1|`.",
      "Saat `1` data baru masuk dan menaikkan rata-rata dari `x_lama` ke `x_gab`, nilainya langsung `x_baru = x_gab + n_awal × (x_gab - x_lama)` tanpa mengalikan total awal dan akhir.",
      "Median WAJIB dicari setelah data diurutkan dari kecil ke besar; median kebal terhadap nilai ekstrem (outlier), sedangkan mean sangat peka terhadap outlier.",
      "Pada analisis tabel/grafik, kenaikan nominal terbesar belum tentu persentase pertumbuhan terbesar; selalu cek rasio `Selisih / Nilai Awal`.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Metode Jungkat-Jungkit (Simpangan) untuk Rata-Rata Gabungan",
        explanation:
          "Rumus baku rata-rata gabungan adalah `x_gab = (n1·x1 + n2·x2) / (n1 + n2)`. Namun di soal ujian, angkanya sering berupa jutaan rupiah atau puluhan siswa. Ada dua cara cerdas menghindarinya:\n\n1. **Saat mencari rasio `n1 : n2`**: gunakan **Metode Jungkat-Jungkit** (aturan silang jarak). Hitung jarak `x1` ke `x_gab` dan jarak `x2` ke `x_gab`, lalu silangkan angkanya: `n1 : n2 = |x2 - x_gab| : |x_gab - x1|`.\n2. **Saat mencari `x_gab`**: sederhanakan dulu `n1 : n2` ke rasio terkecil, jadikan rata-rata lebih kecil sebagai patokan dasar, lalu bagikan surplus kelompok satunya ke seluruh bagian rasio.",
        diagram: {
          kind: "weighted-mean",
          title: "Keseimbangan Jungkat-Jungkit pada Rata-Rata Gabungan",
          caption:
            "Kelompok dengan anggota lebih banyak menarik titik rata-rata gabungan lebih dekat kepadanya (rasio n1 : n2 berbanding terbalik dengan jarak).",
        },
        formula:
          "Rumus Baku: `x_gab = (n1·x1 + n2·x2)/(n1 + n2)` | Jungkat-Jungkit: `n1 : n2 = |x2 - x_gab| : |x_gab - x1|` | Keseimbangan: `n1(x_gab - x1) = n2(x2 - x_gab)` | Batas Nilai: `x_gab` selalu di antara `x1` dan `x2`",
        contrastive: {
          incorrectApproach:
            "Kelas A (`20` siswa, rata-rata `70`) dan Kelas B (`30` siswa, rata-rata `80`) digabung lalu dihitung rata-ratanya `(70 + 80) / 2 = 75`.",
          correctApproach:
            "Sederhanakan jumlah `20 : 30 = 2 : 3`. Maka `x_gab = (2 × 70 + 3 × 80) / (2 + 3) = 380 / 5 = 76`.",
          reason:
            "Karena Kelas B memiliki lebih banyak siswa (`30` vs `20`), bobotnya lebih kuat dan menarik rata-rata gabungan melewati tengah (`75`) ke arah `80`.",
        },
        examples: [
          {
            problem:
              "Rata-rata nilai siswa putra adalah `72`, rata-rata nilai siswa putri adalah `80`, dan rata-rata gabungan satu kelas adalah `77`. Berapakah perbandingan jumlah siswa putra terhadap siswa putri?",
            steps: [
              "Hitung jarak rata-rata putra ke gabungan: `77 - 72 = 5`.",
              "Hitung jarak rata-rata putri ke gabungan: `80 - 77 = 3`.",
              "Silangkan kedua jarak (prinsip jungkat-jungkit): `n_putra : n_putri = 3 : 5`.",
            ],
            answer: "`3 : 5`",
            shortcutNote:
              "Cek intuisi: karena `77` lebih dekat ke `80` (putri) daripada ke `72` (putra), jumlah putri PASTI lebih banyak (`5` vs `3`).",
          },
          {
            problem:
              "Rata-rata gaji `12` staf lama adalah `Rp5.000.000` dan `8` staf baru adalah `Rp4.500.000`. Hitung rata-rata gaji gabungan seluruh staf tanpa perkalian besar.",
            steps: [
              "Sederhanakan rasio jumlah staf: `12 : 8 = 3 : 2` (total `5` bagian).",
              "Ambil patokan `Rp4.500.000`. Staf lama memiliki selisih lebih `+Rp500.000` per bagian.",
              "Total surplus staf lama: `3 × (+Rp500.000) = +Rp1.500.000`.",
              "Bagi rata surplus ke `5` bagian: `+Rp1.500.000 ÷ 5 = +Rp300.000`, sehingga `x_gab = Rp4.500.000 + Rp300.000 = Rp4.800.000`.",
            ],
            answer: "`Rp4.800.000`",
          },
        ],
        commonPitfall:
          "Lupa menyilangkan jarak pada metode jungkat-jungkit sehingga menjawab `5 : 3` padahal seharusnya `3 : 5`. Ingat aturan emas: kelompok yang rata-ratanya LEBIH DEKAT ke `x_gab` selalu memiliki anggota LEBIH BANYAK.",
      },
      {
        stepNumber: "02",
        title: "Efek Penambahan & Penghapusan Satu Data",
        explanation:
          "Ketika `1` peserta susulan bergabung dengan `n` peserta lama dan mengubah rata-rata dari `x_lama` menjadi `x_gab`, kamu tidak perlu mengalikan `n × x_lama` dan `(n + 1) × x_gab`!\n\nPahami mekanismenya: peserta baru harus membawa nilai setara rata-rata baru (`x_gab`), **ditambah** kontribusi untuk mengangkat (atau menurunkan) nilai `n` anggota lama sebesar `Δx = x_gab - x_lama`. Jadi, `x_baru = x_gab + n_awal × (x_gab - x_lama)`. Sebaliknya, jika `1` anggota keluar dan rata-rata `n_sisa` anggota turun sebesar `d`, maka nilai anggota yang keluar adalah `x_lama + n_sisa × d`.",
        formula:
          "Masuk 1 Data: `x_baru = x_gab + n_awal × Δx` | Keluar 1 Data: `x_keluar = x_lama - n_sisa × Δx` | Definisi Delta: `Δx = x_akhir - x_awal` | Verifikasi Baku: `Σx_akhir - Σx_awal`",
        examples: [
          {
            problem:
              "Rata-rata nilai `9` peserta tes adalah `76`. Setelah `1` peserta susulan ikut bergabung, rata-rata naik menjadi `78`. Berapakah nilai peserta susulan tersebut?",
            steps: [
              "Identifikasi kenaikan rata-rata: `Δx = 78 - 76 = +2` poin.",
              "Peserta baru harus membawa nilai `78` PLUS menyumbang `+2` ke masing-masing `9` peserta lama (`9 × 2 = 18`).",
              "Hitung nilai peserta baru: `78 + 18 = 96`.",
            ],
            answer: "`96`",
            shortcutNote:
              "Verifikasi manual: `10 × 78 - 9 × 76 = 780 - 684 = 96`. Metode simpangan tidak perlu mengalikan tiga digit!",
          },
          {
            problem:
              "Rata-rata berat badan `10` atlet adalah `65 kg`. Setelah `1` atlet keluar, rata-rata `9` atlet tersisa turun menjadi `64 kg`. Berapakah berat atlet yang keluar?",
            steps: [
              "Kepergian atlet tersebut membuat `9` atlet tersisa kehilangan rata-rata `1 kg` per orang (total `9 × 1 = 9 kg`).",
              "Artinya, atlet yang keluar membawa berat rata-rata awal (`65 kg`) ditambah `9 kg` beban yang selama ini ia topang.",
              "Hitung berat atlet keluar: `65 + 9 = 74 kg`.",
            ],
            answer: "`74 kg`",
          },
        ],
        commonPitfall:
          "Mengalikan `Δx` dengan jumlah anggota yang salah (`n_akhir` alih-alih `n_awal` saat masuk, atau `n_awal` alih-alih `n_sisa` saat keluar). Jika ragu, cocokkan cepat dengan patokan `x_gab + n_awal × Δx`.",
      },
      {
        stepNumber: "03",
        title: "Mean, Median, Modus & Efek Nilai Ekstrem (Outlier)",
        explanation:
          "Tiga ukuran pemusatan data memiliki karakter berbeda:\n\n- **Mean (rata-rata)**: jumlah seluruh data dibagi banyak data. Sangat **peka terhadap nilai ekstrem (outlier)**.\n- **Median (nilai tengah)**: nilai di posisi tengah setelah data **diurutkan**. Untuk `n` ganjil, ambil data ke-`(n + 1) / 2`; untuk `n` genap, ambil rata-rata data ke-`n/2` dan ke-`(n/2 + 1)`. Sangat **tahan terhadap outlier**.\n- **Modus**: nilai yang paling sering muncul (frekuensi tertinggi).",
        formula:
          "Mean: `Σx / n` (peka outlier) | Median Ganjil: data ke `(n+1)/2` terurut | Median Genap: rata-rata data `n/2` & `n/2 + 1` | Modus: nilai berfrekuensi terbanyak",
        contrastive: {
          incorrectApproach:
            "Mencari median dari data acak `7, 4, 9, 5, 10` dengan langsung mengambil angka urutan ketiga yaitu `9`.",
          correctApproach:
            "Urutkan data terlebih dahulu menjadi `4, 5, 7, 9, 10`, lalu ambil nilai tengahnya yaitu `7`.",
          reason:
            "Median mengukur titik tengah distribusi terurut; tanpa pengurutan, posisi tengah tidak bermakna statistik.",
        },
        examples: [
          {
            problem:
              "Diketahui kumpulan nilai: `6, 8, 7, 9, 7, 10, 8, 7`. Tentukan modus, median, dan mean dari data tersebut.",
            steps: [
              "Urutkan data dari kecil ke besar (`n = 8` genap): `6, 7, 7, 7, 8, 8, 9, 10`.",
              "Modus = `7` karena muncul paling sering (`3` kali).",
              "Median = rata-rata data ke-4 (`7`) dan data ke-5 (`8`) = `(7 + 8) / 2 = 7,5`.",
              "Mean = `(6 + 7 + 7 + 7 + 8 + 8 + 9 + 10) / 8 = 62 / 8 = 7,75`.",
            ],
            answer: "Modus = `7`, Median = `7,5`, Mean = `7,75`",
          },
          {
            problem:
              "Gaji bulanan lima karyawan (dalam juta rupiah) adalah `4, 5, 5, 6, 30`. Manakah yang lebih mewakili kondisi umum karyawan, mean atau median?",
            steps: [
              "Data sudah terurut (`n = 5` ganjil), sehingga Median = data ke-3 = `5 juta`.",
              "Hitung Mean = `(4 + 5 + 5 + 6 + 30) / 5 = 50 / 5 = 10 juta`.",
              "Terlihat Mean melonjak ke `10` juta (melebihi gaji 4 dari 5 orang!) akibat outlier `30` juta, sedangkan Median tetap stabil di `5` juta.",
            ],
            answer: "Median (`5 juta`) lebih representatif dibanding Mean (`10 juta`)",
          },
        ],
        commonPitfall:
          "Lupa membagi dua jumlah dua data tengah saat banyaknya data genap, atau keliru menganggap data tunggal terbesar selalu menjadi modus.",
      },
      {
        stepNumber: "04",
        title: "Membaca Cepat Rasio & Pertumbuhan dari Tabel/Grafik",
        explanation:
          "Soal interpretasi tabel dan grafik batang di CPNS, BUMN, serta LPDP jarang membutuhkan hitungan hingga tiga angka di belakang koma. Fokuskan perhatian pada dua metrik utama: **persentase pertumbuhan** (`(Periode Baru - Periode Lama) / Periode Lama × 100%`) dan **pangsa/proporsi** (`Bagian / Total × 100%`).\n\nPerhatikan contoh tabel produksi berikut:\n\n| Bulan | Produksi (Unit) | Kenaikan Nominal | Pertumbuhan (%) |\n| :--- | :--- | :--- | :--- |\n| Januari | `400` | `-` | `-` |\n| Februari | `500` | `+100` | `100/400 = 25%` |\n| Maret | `600` | `+100` | `100/500 = 20%` |\n| April | `720` | `+120` | `120/600 = 20%` |\n\nPerhatikan pelajaran pentingnya: kenaikan nominal terbesar (`+120` di April) TIDAK menghasilkan persentase pertumbuhan tertinggi karena pembaginya (basis bulan sebelumnya) sudah membesar.",
        formula:
          "Pertumbuhan: `((Baru - Lama)/Lama) × 100%` | Pangsa (Share): `(Bagian / Total) × 100%` | Rasio Batang: bandingkan tinggi dua kategori | Taksir Cepat: bulatkan ke `2` digit saat opsi jauh",
        examples: [
          {
            problem:
              "Berdasarkan tabel produksi di atas (Januari `400`, Februari `500`, Maret `600`, April `720`), bulan manakah yang mencatat persentase pertumbuhan tertinggi dibanding bulan sebelumnya?",
            steps: [
              "Februari vs Januari: `(500 - 400) / 400 = 100 / 400 = 25%`.",
              "Maret vs Februari: `(600 - 500) / 500 = 100 / 500 = 20%`.",
              "April vs Maret: `(720 - 600) / 600 = 120 / 600 = 20%`.",
              "Persentase pertumbuhan tertinggi terjadi pada bulan Februari (`25%`).",
            ],
            answer: "`Februari (25%)`",
            shortcutNote:
              "Pada grafik batang, sudut kemiringan tajam dari batang pendek selalu memberi persentase pertumbuhan lebih tinggi dibanding kenaikan sama dari batang tinggi.",
          },
          {
            problem:
              "Dari total `800` pelamar pada sebuah grafik batang, pendaftar divisi IT berjumlah `280` orang dan divisi Keuangan `160` orang. Berapa persen pangsa gabungan kedua divisi tersebut?",
            steps: [
              "Jumlahkan peserta kedua divisi terlebih dahulu: `280 + 160 = 440` orang.",
              "Bagi dengan total pelamar (`800`): `440 / 800 = 44 / 80 = 11 / 20`.",
              "Ubah ke persentase: `(11 / 20) × 100% = 55%`.",
            ],
            answer: "`55%`",
            shortcutNote:
              "Selalu jumlahkan dulu pembilangnya (`280 + 160 = 440`) baru dibagi `800` sekali saja, jangan menghitung dua persentase terpisah lalu menjumlahkannya.",
          },
        ],
        commonPitfall:
          "Salah membaca satuan di judul tabel/grafik (misalnya 'dalam ribuan' atau 'dalam jutaan'), atau tertukar antara pertanyaan 'kenaikan nominal terbesar' dengan 'persentase pertumbuhan tertinggi'.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Perkalian Total Manual (30 detik)",
      basic:
        "Soal: Rata-rata nilai `15` mahasiswa adalah `82`. Jika `1` mahasiswa keluar, rata-rata turun menjadi `81`. Berapa nilai mahasiswa yang keluar? Total awal = `15 × 82 = 1.230`; total baru = `14 × 81 = 1.134`; nilai keluar = `1.230 - 1.134 = 96`.",
      standardLabel: "Cara Faktor Pengelompokan (15 detik)",
      standard:
        "Tulis `15 × 82 - 14 × 81 = 14(82 - 81) + 82 = 14(1) + 82 = 96`.",
      shortcutLabel: "Cara Simpangan Langsung (4 detik)",
      shortcut:
        "Kepergiannya membuat `14` mahasiswa tersisa kehilangan masing-masing `1` poin (`14 × 1 = 14`), jadi nilainya pasti `82 + 14 = 96`.",
      analysis:
        "Cara Simpangan Langsung memangkas dua perkalian dua digit sekaligus dan mengubah soal menjadi penjumlahan sederhana `82 + 14 = 96`.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Identifikasi Jenis Soal Statistika",
        question: "Apakah soal menggabungkan dua kelompok, menambah/menghapus satu data, atau meminta ukuran pemusatan?",
        branches: [
          {
            condition: "Mencari rasio `n1 : n2` dari rata-rata gabungan",
            outcome: "Terapkan metode jungkat-jungkit (`n1 : n2 = |x2 - x_gab| : |x_gab - x1|`).",
            rule: "Cek logika: kelompok yang lebih dekat ke `x_gab` harus punya rasio lebih besar.",
          },
          {
            condition: "Menambah atau menghapus `1` data dari kelompok",
            outcome: "Gunakan metode simpangan (`x_baru = x_gab + n_awal × Δx`).",
            rule: "Hindari perkalian manual `n × x_rata` bila angkanya besar.",
          },
          {
            condition: "Mencari median atau membandingkan dengan mean",
            outcome: "Urutkan seluruh data terlebih dahulu, lalu cek keberadaan outlier.",
            rule: "Mean tertarik ke arah outlier, sedangkan median tetap stabil di tengah.",
          },
        ],
      },
      {
        step: "Langkah 2: Evaluasi Pertanyaan Tabel & Grafik",
        question: "Apakah pertanyaan meminta selisih nominal, persentase pertumbuhan, atau pangsa?",
        branches: [
          {
            condition: "Persentase pertumbuhan antar periode",
            outcome: "Hitung `(Periode Baru - Periode Lama) / Periode Lama × 100%`.",
            rule: "Jangan terkecoh batang dengan kenaikan nominal terbesar jika basis awalnya juga sangat besar.",
          },
          {
            condition: "Pangsa (share) gabungan beberapa kategori",
            outcome: "Jumlahkan dulu nilai kategori-kategorinya, lalu bagi satu kali dengan total keseluruhan.",
            rule: "Periksa satuan pada legenda dan sumbu grafik sebelum mengambil angka.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Rata-rata gabungan dan efek penambahan satu siswa adalah soal wajib di TIU CPNS Numerik, sementara analisis tabel dan grafik muncul di Penalaran Analitis & Data.",
      bumnApplication:
        "Pada TKD BUMN dan tes manajerial, interpretasi tabel pertumbuhan kuartalan, pangsa pasar, dan rata-rata tertimbang menjadi simulasi langsung pekerjaan analis korporasi.",
      lpdpScoringImpact:
        "TBS LPDP Penalaran Kuantitatif dan Pemecahan Masalah memuat banyak soal berbasis tabel/grafik serta dampak outlier pada mean vs median yang bernilai bobot tinggi.",
    },
    questions: [
      {
        id: "m08-q1",
        difficulty: "Dasar",
        question: "Median dari data `12, 8, 15, 10, 14, 9, 18, 11` adalah ...",
        options: ["12,5", "11", "11,5", "12"],
        correctAnswer: "11,5",
        ruleReference: "Median Data Genap Terurut",
        explanation:
          "Urutkan 8 data terlebih dahulu: `8, 9, 10, 11, 12, 14, 15, 18`. Karena jumlah data genap (`8`), median adalah rata-rata data ke-4 (`11`) dan ke-5 (`12`): `(11 + 12) / 2 = 11,5`.",
      },
      {
        id: "m08-q2",
        difficulty: "Dasar",
        question:
          "Rata-rata tinggi `10` siswa kelas A adalah `160 cm`, sedangkan rata-rata tinggi `15` siswa kelas B adalah `165 cm`. Rata-rata tinggi gabungan kedua kelas adalah ...",
        options: ["163,5 cm", "162 cm", "162,5 cm", "163 cm"],
        correctAnswer: "163 cm",
        ruleReference: "Rata-Rata Gabungan via Rasio Simpangan",
        explanation:
          "Sederhanakan rasio jumlah siswa: `10 : 15 = 2 : 3` (total `5` bagian). Dengan patokan `160 cm`, surplus kelas B adalah `3 × (+5) = +15`, dibagi `5` bagian = `+3 cm`. Jadi rata-rata gabungan = `160 + 3 = 163 cm`.",
      },
      {
        id: "m08-q3",
        difficulty: "Menengah",
        question:
          "Rata-rata skor TIU kelompok peserta wanita adalah `84` dan kelompok pria adalah `76`. Jika rata-rata gabungan seluruh peserta `81`, berapakah perbandingan jumlah peserta wanita terhadap pria?",
        options: ["3 : 5", "5 : 3", "4 : 3", "3 : 4"],
        correctAnswer: "5 : 3",
        ruleReference: "Metode Jungkat-Jungkit Rata-Rata Gabungan",
        explanation:
          "Jarak wanita ke gabungan = `84 - 81 = 3`, sedangkan jarak pria ke gabungan = `81 - 76 = 5`. Silangkan kedua jarak: `n_wanita : n_pria = 5 : 3` (wanita lebih banyak karena `81` lebih dekat ke `84`).",
      },
      {
        id: "m08-q4",
        difficulty: "Menengah",
        question:
          "Rata-rata nilai `7` ulangan Fajar adalah `78`. Agar rata-rata setelah ulangan ke-8 naik menjadi `80`, berapakah nilai yang harus diraih Fajar pada ulangan ke-8?",
        options: ["94", "96", "90", "92"],
        correctAnswer: "94",
        ruleReference: "Efek Penambahan Satu Data (Metode Simpangan)",
        explanation:
          "Rata-rata naik `80 - 78 = +2` poin. Nilai ke-8 harus sebesar `80` ditambah sumbangan `+2` untuk `7` ulangan sebelumnya (`7 × 2 = 14`), sehingga `80 + 14 = 94` (verifikasi: `8 × 80 - 7 × 78 = 640 - 546 = 94`).",
      },
      {
        id: "m08-q5",
        difficulty: "Lanjutan",
        question:
          "Penjualan cabang A naik dari `200` menjadi `260` unit, cabang B dari `400` menjadi `500` unit, dan cabang C dari `500` menjadi `620` unit. Cabang manakah yang mencatat persentase pertumbuhan tertinggi dan berapa besarnya?",
        options: [
          "Cabang B sebesar 25%",
          "Cabang C sebesar 24%",
          "Cabang C sebesar 30%",
          "Cabang A sebesar 30%",
        ],
        correctAnswer: "Cabang A sebesar 30%",
        ruleReference: "Analisis Persentase Pertumbuhan Data Tabel",
        explanation:
          "Hitung rasio kenaikan terhadap basis awal masing-masing: Cabang A = `60 / 200 = 30%`, Cabang B = `100 / 400 = 25%`, Cabang C = `120 / 500 = 24%`. Meski nominal kenaikan Cabang A paling kecil (`+60`), persentase pertumbuhannya tertinggi (`30%`).",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m08-err1",
        flawLocation: "Mengabaikan bobot jumlah anggota saat mencari rata-rata gabungan",
        flawedWork:
          "Rata-rata `10` siswa (`70`) digabung dengan `30` siswa (`90`) -> rata-rata gabungan `(70 + 90) / 2 = 80`.",
        correctedWork:
          "Rasio jumlah `10 : 30 = 1 : 3`, maka `x_gab = (1 × 70 + 3 × 90) / (1 + 3) = 340 / 4 = 85`.",
        reason:
          "Rata-rata gabungan tidak boleh diambil nilai tengahnya jika jumlah anggota kedua kelompok tidak sama; kelompok `30` siswa memiliki bobot tiga kali lipat.",
      },
      {
        id: "m08-err2",
        flawLocation: "Mengambil elemen tengah sebelum mengurutkan data",
        flawedWork:
          "Dari data `14, 10, 22, 12, 16`, nilai yang berada di tengah adalah `22`, jadi mediannya `22`.",
        correctedWork:
          "Urutkan dulu menjadi `10, 12, 14, 16, 22`, maka data ke-3 (median) adalah `14`.",
        reason:
          "Median didefinisikan sebagai nilai tengah dari barisan data yang sudah terurut dari terkecil hingga terbesar.",
      },
    ],
  },
];
