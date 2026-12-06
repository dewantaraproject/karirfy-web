import type { LearningModule } from "../../../types/modules";

const PHASE8_NAME = "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)";

/**
 * Modul 34 ditulis ulang: tujuan, kamus mini, kamus bentuk soal, urutan operasi,
 * pangkat dan akar, Metode 4 Langkah, empat contoh dengan latihan terbimbing,
 * lalu rangkuman kaidah. Semua angka dan kunci diverifikasi dengan skrip Node.
 */
export const MOD_34: LearningModule = {
  id: "mod-34-skd-tiu-berhitung-setara",
  moduleNumber: 34,
  phaseNumber: 8,
  phaseName: PHASE8_NAME,
  track: "skd_walkthrough",
  sourceTryoutLabel: "Tryout SKD Paket 1 (#39) + Operasi Setara 2026",
  tone: "c-sapphire",
  title: "TIU · Berhitung Cepat, Pecahan & Operasi Setara",
  subtitle:
    "Fokus berhitung tanpa kalkulator: aljabar selisih kuadrat (#39), pecahan istimewa, serta trik Perkalian Setara & Pembagian Setara di kisi-kisi 2026.",
  levelBadge: "Fase 8 · TIU Numerik #1",
  estimatedMinutes: 20,
  linkedExerciseType: "Quantitative Reasoning",
  tags: ["skd", "tiu", "numerik", "berhitung cepat", "perkalian setara", "pembagian setara", "pecahan"],
  mentalModelIntro: [
    "### Apa yang dibahas modul ini?",
    "Soal **berhitung cepat** meminta hasil sebuah ekspresi tanpa kalkulator, dalam sekitar 30 detik. Angkanya sengaja dibuat tidak ramah (desimal, persen, pangkat pecahan), tetapi hampir selalu bisa diubah menjadi bentuk **setara** yang jauh lebih mudah dihitung di kepala.",
    "Modul ini membahas **4 bentuk soal**: selisih kuadrat dan pangkat (#39), perkalian setara, pembagian setara, serta persen dan pecahan istimewa. Semuanya dikerjakan dengan satu metode yang sama.",
    "```steps",
    "title: Peta belajar modul ini (ikuti urutannya)",
    "Kamus mini | Kenali istilah sebelum dipakai",
    "Kamus bentuk soal | Bentuk sulit menjadi bentuk setara",
    "Urutan operasi | Siapa dikerjakan lebih dulu",
    "Pangkat dan akar | Hukum yang dipakai di soal",
    "Metode 4 Langkah | Satu cara untuk semua soal",
    "4 contoh | Selisih kuadrat, kali, bagi, persen",
    "Latihan terbimbing | Anda isi langkah terakhir",
    "Rangkuman | Kaidah utama di akhir",
    "```",
    "Setelah modul ini Anda bisa: **(1)** menentukan urutan hitung dengan benar, **(2)** mengganti desimal dan persen dengan pecahan istimewa, **(3)** mengecek hasil dengan taksiran sebelum memilih opsi.",
  ].join("\n"),
  goldenRules: [
    "**Tentukan urutan dulu, baru hitung.** Kurung, lalu pangkat dan akar, lalu kali dan bagi dari kiri ke kanan, terakhir tambah dan kurang.",
    "**Ganti pengali dan pembagi desimal dengan pecahan istimewa.** `0,125 = 1/8`, `0,375 = 3/8`, `25% = 1/4`, `33 1/3% = 1/3`, `16 2/3% = 1/6`.",
    "**Membagi dengan pecahan sama dengan mengalikan kebalikannya.** `: 0,125` menjadi `× 8`, `: 0,375` menjadi `× 8/3`.",
    "**Cari bentuk selisih kuadrat.** `a² − b² = (a + b)(a − b)`: sering salah satu faktor mencoret penyebut.",
    "**Cek taksiran sebelum menandai opsi.** Batasi hasil dengan bilangan bulat terdekat, lalu coret opsi di luar batas.",
  ],
  sections: [
    {
      stepNumber: "01",
      title: "Kamus Mini: Kenali Istilah Sebelum Dipakai",
      explanation: [
        "Setiap istilah di bawah dipakai persis seperti ini di seluruh modul. Satu konsep hanya punya satu nama.",
        "| Istilah | Artinya | Contoh |",
        "|---|---|---|",
        "| **Operasi** | Perintah hitung: tambah, kurang, kali, bagi, pangkat, akar. | `+`, `−`, `×`, `:` |",
        "| **Urutan operasi** | Aturan siapa dikerjakan lebih dulu. | `2 + 3 × 4 = 14`, bukan 20 |",
        "| **Pecahan** | Bilangan berbentuk pembilang per penyebut. | `3/8` = 3 bagian dari 8 |",
        "| **Pecahan senilai** | Pecahan berbeda tulisan, sama nilai. | `3/8 = 0,375 = 37,5%` |",
        "| **Pecahan istimewa** | Pecahan yang nilai desimal dan persennya perlu dihafal. | `1/8 = 0,125 = 12,5%` |",
        "| **Kebalikan** | Pecahan dibalik, pembilang dan penyebut bertukar. | kebalikan `3/8` adalah `8/3` |",
        "| **Eksponen (pangkat)** | Berapa kali basis dikalikan dirinya sendiri. | `3⁴ = 3×3×3×3 = 81` |",
        "| **Akar** | Kebalikan pangkat dua: bilangan yang dikuadratkan menghasilkan isi akar. | `√1,96 = 1,4` karena `1,4 × 1,4 = 1,96` |",
        "| **Selisih kuadrat** | Dua kuadrat yang dikurangkan, bisa difaktorkan. | `a² − b² = (a + b)(a − b)` |",
        "| **Operasi setara** | Dua operasi berbeda yang hasilnya sama persis. | `× 0,5` setara `: 2` |",
        "| **Taksiran** | Perkiraan hasil memakai bilangan yang dibulatkan, untuk mengecek opsi. | `0,33 × 75 ≈ 25` |",
        "```board",
        "title: Satu nilai, tiga tulisan: pecahan, desimal, persen",
        "head: Pecahan | Desimal | Persen",
        "Seperdelapan:: 1/8@a | 0,125@b | 12,5%@b",
        "Tiga perdelapan:: 3/8@a | 0,375@b | 37,5%@b",
        "note: Baris ini sama nilainya. Soal memilih tulisan yang paling sulit, Anda memilih yang paling mudah.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Menganggap `0,375` berarti `3/10`. Yang benar `0,375 = 375/1000 = 3/8`, karena pembilang dan penyebut sama-sama dibagi 125.",
    },
    {
      stepNumber: "02",
      title: "Kamus Bentuk Soal: Dari Bentuk Sulit ke Bentuk Setara",
      explanation: [
        "Setiap bentuk sulit punya pasangan setara yang mudah. Hafalkan pasangannya, lalu di soal cukup tulis satu baris pengganti.",
        "| Bentuk di soal | Bentuk setara | Alasan |",
        "|---|---|---|",
        "| `× 0,5` | `: 2` | Karena `0,5 = 1/2`. |",
        "| `× 0,25` | `: 4` | Karena `0,25 = 1/4`. |",
        "| `× 0,125` | `: 8` | Karena `0,125 = 1/8`. |",
        "| `× 0,375` | `: 8 lalu × 3` | Karena `0,375 = 3/8`. |",
        "| `: 0,25` | `× 4` | Karena bagi pecahan = kali kebalikannya. |",
        "| `: 0,125` | `× 8` | Karena kebalikan `1/8` adalah `8`. |",
        "| `: 1,5` | `× 2/3` | Karena `1,5 = 3/2`, kebalikannya `2/3`. |",
        "| `33 1/3%` | `1/3` | Karena `100% : 3`. |",
        "| `16 2/3%` | `1/6` | Karena `100% : 6`. |",
        "| `a² − b²` | `(a + b)(a − b)` | Karena sifat selisih kuadrat. |",
        "```chain",
        "title: Kebalikan: bagi pecahan menjadi kali",
        "36@n | (: 0,125) | 36 : 1/8@b | (jadi) | 36 × 8@a | (=) | 288@h",
        "```",
      ].join("\n"),
      diagram: {
        kind: "fraction-bar",
        title: "Konversi Cepat Pecahan Istimewa, Persen & Desimal",
        caption: "Klik pecahan 1/8 hingga 7/8 untuk membandingkan padanan desimal dan persennya.",
      },
      formula:
        "Pecahan senilai: `0,125=1/8, 0,375=3/8, 0,625=5/8, 0,875=7/8` | Bagi pecahan: `N : (p/q) = N × (q/p)`",
      commonPitfall:
        "Tertukar pasangan seperdelapan: `0,375 = 3/8`, sedangkan `0,625 = 5/8`. Tulis dulu `0,125 = 1/8`, lalu kelipatannya.",
    },
    {
      stepNumber: "03",
      title: "Urutan Operasi: Siapa Dikerjakan Lebih Dulu",
      explanation: [
        "Ekspresi dengan banyak operasi punya **satu** hasil yang benar, ditentukan oleh urutan. Urutannya dari paling dulu ke paling akhir:",
        "```steps",
        "title: Urutan operasi (KABATAKU)",
        "Kurung | Isi kurung dihitung lebih dulu",
        "Pangkat dan akar | Berikutnya, termasuk pangkat pecahan",
        "Kali dan bagi | Sederajat, dikerjakan dari kiri ke kanan",
        "Tambah dan kurang | Sederajat, dari kiri ke kanan",
        "```",
        "**Sederajat** artinya dua operasi tidak punya prioritas berbeda, sehingga yang muncul lebih kiri dikerjakan lebih dulu. Kesalahan paling umum ada di sini.",
        "```chain",
        "title: Contoh 24 : 3 × 2 dikerjakan dari kiri ke kanan",
        "24@n | (: 3) | 8@b | (× 2) | 16@h",
        "```",
        "```chain",
        "title: Kesalahan: mengerjakan × 2 lebih dulu",
        "3 × 2@x | (jadi) | 6@x | (24 : 6) | 4@x",
        "note: Hasil 4 salah. Pembagian dan perkalian sederajat, jadi 24 : 3 dikerjakan lebih dulu.",
        "```",
      ].join("\n"),
      diagram: {
        kind: "order-of-ops",
        title: "Piramida Prioritas KABATAKU & Jebakan Operasi Sejajar",
        caption: "Klik tiap lapisan prioritas untuk menghindari urutan hitung keliru pada campuran operasi.",
      },
      commonPitfall:
        "Mengerjakan tambah dan kurang lebih dulu karena angkanya lebih mudah. Kali dan bagi selalu didahulukan, kecuali ada kurung.",
    },
    {
      stepNumber: "04",
      title: "Pangkat dan Akar: Hukum yang Dipakai di Soal",
      explanation: [
        "Soal #39 memuat pangkat pecahan dan akar desimal. Hanya tiga hukum yang dibutuhkan.",
        "| Hukum | Bunyinya | Contoh |",
        "|---|---|---|",
        "| **Pangkat bertingkat** | `(aᵐ)ⁿ = aᵐ·ⁿ` | `(3⁴)^(3/4) = 3^(4 × 3/4) = 3³ = 27` |",
        "| **Akar dari kuadrat** | `√x = y` bila `y × y = x` | `√1,96 = 1,4` karena `1,4 × 1,4 = 1,96` |",
        "| **Bagi 0,1 = kali 10** | `N : 0,1 = N × 10` | `1,4 : 0,1 = 14` |",
        "```chain",
        "title: Pangkat pecahan 81 pangkat 3/4: tulis 81 sebagai pangkat 3",
        "81^(3/4)@n | (tulis 81 = 3⁴) | 3^(4 × 3/4)@b | (kalikan pangkat) | 3³@b | (=) | 27@h",
        "note: Pangkat 4 dikali 3/4 menghasilkan 3. Karena itu hasilnya 3³ = 27.",
        "```",
        "**Tabel kuadrat yang sering muncul** (untuk mengenali akar):",
        "| Bilangan | `1,4` | `1,5` | `1,2` | `1,3` | `0,9` |",
        "|---|---|---|---|---|---|",
        "| Kuadratnya | `1,96` | `2,25` | `1,44` | `1,69` | `0,81` |",
      ].join("\n"),
      diagram: {
        kind: "exponent-rules",
        title: "7 Hukum Pangkat & Penyederhanaan Akar/Pecahan",
        caption: "Klik hukum eksponen untuk memperkuat fondasi operasi hitung campuran.",
      },
      commonPitfall:
        "Membaca `81^(3/4)` sebagai `81 × 3/4`. Pangkat pecahan bukan perkalian: ubah 81 menjadi `3⁴` lebih dulu.",
    },
    {
      stepNumber: "05",
      title: "Metode 4 Langkah: Satu Cara untuk Semua Soal",
      explanation: [
        "Empat contoh berikutnya memakai metode yang sama persis. Hafalkan empat langkahnya.",
        "```steps",
        "title: Metode 4 Langkah (target total 30 detik)",
        "Urutan | Tandai operasi mana yang dikerjakan lebih dulu",
        "Setarakan | Ubah desimal, persen, dan bagi desimal ke bentuk mudah",
        "Hitung | Satu suku, satu baris, satu kesimpulan",
        "Cek | Taksiran batas atas dan bawah, lalu pilih opsi",
        "```",
        "| Langkah | Apa yang dilakukan | Pertanyaan pemandu |",
        "|---|---|---|",
        "| 1. Urutan | Pisahkan ekspresi menjadi suku dan blok. Beri tanda siapa dulu. | Mana yang kali atau bagi, mana yang tambah atau kurang? |",
        "| 2. Setarakan | Ganti `0,375`, `25%`, `: 0,125` dengan pecahan istimewa. Cari selisih kuadrat. | Adakah bentuk setara yang lebih mudah? |",
        "| 3. Hitung | Hitung tiap suku dalam satu baris rantai. | Hasil tiap suku berapa? |",
        "| 4. Cek | Batasi hasil dengan taksiran, coret opsi di luar batas. | Hasil masuk akal? |",
        "```bars",
        "title: Anggaran waktu usulan (detik), total 30",
        "unit: dtk",
        "Urutan | 5 | b",
        "Setarakan | 8 | b",
        "Hitung | 12 | a",
        "Cek | 5 | h",
        "note: Usulan awal, sesuaikan dengan kecepatan Anda. Trik cepat boleh dipakai setelah metode dikuasai, bukan pengganti penjelasan.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Langsung menghitung dari kiri tanpa mengamati bentuk. Tiga detik mengamati selisih kuadrat atau desimal istimewa menghemat belasan detik.",
    },
    {
      stepNumber: "06",
      title: "Contoh 1: Selisih Kuadrat, Pangkat Pecahan & Akar (#39)",
      explanation:
        "Soal resmi #39 tampak menakutkan, tetapi terdiri dari **tiga blok** yang masing-masing selesai dalam satu rumus: selisih kuadrat, pangkat bertingkat, dan akar. Jenis soal: **berhitung campuran**. Teknik yang dipakai: **faktorkan, samakan basis, lalu kali dan kurang**.",
      formula:
        "Blok A: `a² − b² = (a+b)(a−b)` | Blok B: `(aᵐ)ⁿ = aᵐ·ⁿ` | Blok C: `N : 0,1 = N × 10`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #39",
          timeTargetSec: 35,
          problem:
            "Tentukan hasil paling tepat dari operasi hitung berikut: ((7,6^2 - 2,4^2) / 5,2) x (81^(3/4) / 3) - (akar(1,96) / 0,1) = ...",
          options: [
            {
              id: "A",
              text: "62",
              isCorrect: false,
              trapReason:
                "Salah. Hasil 90 − 28 muncul bila suku terakhir (14) dikurangkan dua kali. Suku itu hanya dikurangkan sekali.",
            },
            {
              id: "B",
              text: "68",
              isCorrect: false,
              trapReason:
                "Salah. Hasil 90 − 22 muncul bila √1,96 dianggap 2,2. Padahal 2,2 × 2,2 = 4,84, sedangkan √1,96 = 1,4.",
            },
            {
              id: "C",
              text: "72",
              isCorrect: false,
              trapReason:
                "Salah. Hasil 90 − 18 muncul bila √1,96 dianggap 1,8. Padahal 1,8 × 1,8 = 3,24.",
            },
            { id: "D", text: "76", isCorrect: true },
            {
              id: "E",
              text: "84",
              isCorrect: false,
              trapReason:
                "Salah. Hasil 90 − 6 muncul bila √1,96 dianggap 0,6. Padahal 0,6 × 0,6 = 0,36.",
            },
          ],
          steps: [
            [
              "**Pisahkan menjadi tiga blok.** Ada tanda kali dan kurang di antara kurung besar, jadi ekspresi terdiri dari blok A, blok B, dan blok C. Karena kali dikerjakan lebih dulu daripada kurang, `A × B` dihitung dulu, baru dikurangi C.",
              "```board",
              "title: Tiga blok dalam ekspresi",
              "head: Blok | Isi | Bentuknya",
              "A:: (7,6² − 2,4²) : 5,2@a | selisih kuadrat@b | a² − b²@c",
              "B:: 81^(3/4) : 3@a | pangkat pecahan@b | (aᵐ)ⁿ@c",
              "C:: √1,96 : 0,1@a | akar dan bagi 0,1@b | √x dan × 10@c",
              "note: Lalu A × B, terakhir hasilnya dikurangi C.",
              "```",
            ].join("\n"),
            [
              "**Hitung blok A.** Pembilangnya berbentuk selisih kuadrat, jadi difaktorkan: `a = 7,6` dan `b = 2,4`. Karena `7,6 − 2,4 = 5,2` sama dengan penyebut, faktor itu mencoret dan tersisa `7,6 + 2,4 = 10`.",
              "```chain",
              "title: Blok A",
              "7,6² − 2,4²@n | (faktorkan) | 10 × 5,2@b | (: 5,2) | 10@h",
              "```",
            ].join("\n"),
            [
              "**Hitung blok B.** Karena `81 = 3⁴`, pangkatnya bertingkat: `3^(4 × 3/4) = 3³ = 27`. Lalu `27 : 3 = 9`.",
              "```chain",
              "title: Blok B",
              "81^(3/4)@n | (81 = 3⁴) | 3^(4 × 3/4)@b | (= 3³) | 27@b | (: 3) | 9@h",
              "```",
            ].join("\n"),
            [
              "**Hitung blok C.** Karena `1,4 × 1,4 = 1,96`, maka `√1,96 = 1,4`. Karena bagi 0,1 sama dengan kali 10, `1,4 : 0,1 = 14`.",
              "```chain",
              "title: Blok C",
              "√1,96@n | (= 1,4) | 1,4@b | (: 0,1) | 14@h",
              "```",
            ].join("\n"),
            [
              "**Gabungkan.** Karena kali lebih dulu daripada kurang: `10 × 9 = 90`, lalu `90 − 14 = 76`.",
              "```chain",
              "title: Gabungan tiga blok",
              "10@b | (× 9) | 90@a | (− 14) | 76@h",
              "```",
              "Taksiran: blok C hanya sekitar 14 (mendekati `√2 ≈ 1,4`), sehingga hasil sedikit di bawah 90. Hanya opsi D yang sama persis dengan hitungan di atas.",
            ].join("\n"),
          ],
          answer: "`Opsi D` (76)",
          shortcutNote:
            "Penyebut `5,2` sama dengan `7,6 − 2,4`, jadi blok A langsung `7,6 + 2,4 = 10`. Lalu `81^(3/4) = 27`, dibagi 3 menjadi 9, dan `√1,96 : 0,1 = 14`. Tinggal `10 × 9 − 14`.",
        },
      ],
      commonPitfall:
        "Dua jebakan nyata di soal ini: (1) `81^(3/4)` dibaca `81 × 3/4` padahal harus diubah ke `3⁴` lebih dulu, dan (2) `√1,96` ditebak 1,8 atau 2,2 tanpa mengecek kuadratnya.",
      guided: {
        prompt: [
          "**Soal mini (jenis: berhitung campuran).** Hitung `((6,5² − 3,5²) : 3) × (16^(3/4) : 2) − (√2,25 : 0,1)`.",
          "```chain",
          "title: Sudah dikerjakan: blok A",
          "6,5² − 3,5²@n | (faktorkan) | 10 × 3@b | (: 3) | 10@h",
          "```",
          "**Giliran Anda:** hitung blok B (`16 = 2⁴`), blok C (`1,5 × 1,5 = 2,25`), lalu gabungkan `A × B − C`.",
        ].join("\n"),
        reveal: [
          "Blok B: `16^(3/4) = 2^(4 × 3/4) = 2³ = 8`, lalu `8 : 2 = 4`. Blok C: `√2,25 = 1,5`, lalu `1,5 : 0,1 = 15`.",
          "```chain",
          "10@b | (× 4) | 40@a | (− 15) | 25@h",
          "```",
          "**Jawaban: 25.**",
        ].join("\n"),
      },
    },
    {
      stepNumber: "07",
      title: "Contoh 2: Perkalian Setara dengan Pecahan Istimewa",
      explanation:
        "**Perkalian setara** mengganti pengali desimal atau persen dengan pecahan istimewa, sehingga perkalian menjadi bagi lalu kali bilangan bulat. Jenis soal: **berhitung campuran dengan pengali desimal**. Teknik yang dipakai: **desimal menjadi pecahan, bagi penyebut, kali pembilang**.",
      formula:
        "Jenis soal: `Perkalian desimal` | Teknik: `Desimal → pecahan → bagi penyebut → kali pembilang` | Cek akhir: `Taksiran batas`",
      examples: [
        {
          sourceBadge: "Latihan SKD 2026 · Perkalian Setara",
          timeTargetSec: 30,
          problem: "Hasil hitung cepat dari `0,375 x 640 + 0,125 x 320 - 25% x 160` adalah ...",
          options: [
            {
              id: "A",
              text: "220",
              isCorrect: false,
              trapReason:
                "Salah. Hasil 240 + 20 − 40 muncul bila `0,125` dianggap `1/16`, sehingga suku kedua menjadi 20, bukan 40.",
            },
            { id: "B", text: "240", isCorrect: true },
            {
              id: "C",
              text: "260",
              isCorrect: false,
              trapReason:
                "Salah. Hasil 240 + 40 − 20 muncul bila `25%` dianggap `1/8`, sehingga suku ketiga menjadi 20, bukan 40.",
            },
            {
              id: "D",
              text: "280",
              isCorrect: false,
              trapReason: "Salah. Hasil 240 + 40 muncul bila suku ketiga (− 40) terlupa dikurangkan.",
            },
            {
              id: "E",
              text: "320",
              isCorrect: false,
              trapReason:
                "Salah. Hasil 320 + 40 − 40 muncul bila `0,375` dianggap `1/2`, sehingga suku pertama menjadi 320, bukan 240.",
            },
          ],
          steps: [
            [
              "**Tandai tiga suku.** Ada tiga suku yang dipisah tanda tambah dan kurang. Karena kali dikerjakan lebih dulu daripada tambah dan kurang, tiap suku dihitung sendiri, baru digabung dari kiri ke kanan.",
              "```board",
              "title: Tiga suku",
              "head: Suku 1 | Suku 2 | Suku 3",
              "0,375 × 640@a | + 0,125 × 320@b | − 25% × 160@c",
              "```",
            ].join("\n"),
            [
              "**Setarakan tiap pengali.** Karena `0,375 = 375/1000 = 3/8`, `0,125 = 1/8`, dan `25% = 25/100 = 1/4`, ketiga pengali menjadi pecahan istimewa.",
              "| Pengali | Pecahan | Artinya |",
              "|---|---|---|",
              "| `0,375` | `3/8` | bagi 8, kali 3 |",
              "| `0,125` | `1/8` | bagi 8 |",
              "| `25%` | `1/4` | bagi 4 |",
            ].join("\n"),
            [
              "**Hitung suku 1.** Karena kali pecahan berarti bagi penyebut lalu kali pembilang: `640 : 8 = 80`, lalu `80 × 3 = 240`.",
              "```chain",
              "640@n | (: 8) | 80@b | (× 3) | 240@h",
              "```",
            ].join("\n"),
            [
              "**Hitung suku 2 dan 3.** Karena `1/8` berarti bagi 8, `320 : 8 = 40`. Karena `1/4` berarti bagi 4, `160 : 4 = 40`.",
              "```board",
              "head: Suku | Perhitungan | Hasil",
              "Suku 2:: 320 : 8@b | bagi 8@n | 40@h",
              "Suku 3:: 160 : 4@b | bagi 4@n | 40@h",
              "```",
            ].join("\n"),
            [
              "**Gabungkan dari kiri ke kanan.** Karena suku 2 ditambah dan suku 3 dikurangi dengan nilai yang sama, keduanya saling menghapus.",
              "```chain",
              "240@a | (+ 40) | 280@b | (− 40) | 240@h",
              "```",
              "Taksiran: `0,375` ada di antara `0,25` dan `0,5`, jadi suku 1 ada di antara 160 dan 320. Hasil akhir sama dengan suku 1, yaitu 240, dan hanya opsi B yang cocok.",
            ].join("\n"),
          ],
          answer: "`Opsi B` (240)",
          shortcutNote:
            "Suku kedua dan ketiga sama-sama 40 dengan tanda berlawanan, jadi hasil akhir sama dengan suku pertama: `3/8 × 640 = 240`.",
        },
      ],
      commonPitfall:
        "Di soal ini pecahan seperdelapan mudah tertukar: `0,375 = 3/8` (bukan `3/10`), dan `0,125 = 1/8` (bukan `1/16`).",
      guided: {
        prompt: [
          "**Soal mini (jenis: perkalian setara).** Hitung `0,625 × 48 + 12,5% × 64 − 0,75 × 16`.",
          "| Pengali | Pecahan | Hasil suku |",
          "|---|---|---|",
          "| `0,625` | `5/8` | `48 : 8 = 6`, lalu `6 × 5 = 30` |",
          "| `12,5%` | ? | ? |",
          "| `0,75` | ? | ? |",
          "**Giliran Anda:** isi dua baris terakhir (`12,5% = 1/8`, `0,75 = 3/4`), lalu gabungkan dari kiri ke kanan.",
        ].join("\n"),
        reveal: [
          "`12,5% = 1/8`, jadi `64 : 8 = 8`. `0,75 = 3/4`, jadi `16 : 4 = 4`, lalu `4 × 3 = 12`.",
          "```chain",
          "30@b | (+ 8) | 38@a | (− 12) | 26@h",
          "```",
          "**Jawaban: 26.**",
        ].join("\n"),
      },
    },
    {
      stepNumber: "08",
      title: "Contoh 3: Pembagian Setara dengan Kebalikan",
      explanation:
        "**Pembagian setara** mengganti `: pecahan` dengan `× kebalikannya`. Jenis soal: **berhitung campuran dengan pembagi desimal**. Teknik yang dipakai: **desimal menjadi pecahan, balik, kali, lalu taksiran batas**. Di soal ini taksiran benar-benar menyingkirkan opsi.",
      formula:
        "Jenis soal: `Pembagian desimal` | Teknik: `Desimal → pecahan → balik → kali` | Cek akhir: `Taksiran batas atas dan bawah`",
      examples: [
        {
          sourceBadge: "Latihan SKD 2026 · Pembagian Setara",
          timeTargetSec: 30,
          problem: "Nilai dari `(45 : 0,375) + (18 : 0,125) - (36 : 1,5)` sama dengan ...",
          options: [
            {
              id: "A",
              text: "196",
              isCorrect: false,
              trapReason:
                "Salah. Berada di bawah batas taksiran 232,5 sehingga langsung gugur. Tidak berasal dari satu kesalahan tunggal.",
            },
            {
              id: "B",
              text: "220",
              isCorrect: false,
              trapReason:
                "Salah. Hasil 100 + 144 − 24 muncul bila `45 × 8/3` dihitung 100, bukan 120. Nilai 220 juga di bawah batas 232,5.",
            },
            { id: "C", text: "240", isCorrect: true },
            {
              id: "D",
              text: "264",
              isCorrect: false,
              trapReason:
                "Salah. Hasil 120 + 144 muncul bila suku ketiga (− 24) terlupa dikurangkan. Nilai 264 juga di atas batas 255.",
            },
            {
              id: "E",
              text: "288",
              isCorrect: false,
              trapReason:
                "Salah. Hasil 120 + 144 + 24 muncul bila suku ketiga ditambahkan, padahal tandanya kurang.",
            },
          ],
          steps: [
            [
              "**Tandai tiga suku.** Tiga bagian dikelompokkan kurung, jadi tiap bagian dihitung sendiri, lalu digabung dari kiri ke kanan karena tambah dan kurang sederajat.",
              "```board",
              "head: Suku 1 | Suku 2 | Suku 3",
              "45 : 0,375@a | + 18 : 0,125@b | − 36 : 1,5@c",
              "```",
            ].join("\n"),
            [
              "**Setarakan: pembagi menjadi kali kebalikan.** Karena bagi pecahan sama dengan kali kebalikannya, tiap pembagi diubah ke pecahan lalu dibalik.",
              "| Pembagi | Pecahan | Kebalikan | Jadi |",
              "|---|---|---|---|",
              "| `0,375` | `3/8` | `8/3` | `× 8/3` |",
              "| `0,125` | `1/8` | `8` | `× 8` |",
              "| `1,5` | `3/2` | `2/3` | `× 2/3` |",
            ].join("\n"),
            [
              "**Hitung tiap suku.** Karena `× 8/3` berarti bagi 3 lalu kali 8, dan `× 2/3` berarti bagi 3 lalu kali 2:",
              "```chain",
              "title: Suku 1: 45 × 8/3",
              "45@n | (: 3) | 15@b | (× 8) | 120@h",
              "```",
              "```board",
              "head: Suku | Perhitungan | Hasil",
              "Suku 2:: 18 × 8@b | kali 8@n | 144@h",
              "Suku 3:: 36 × 2/3@b | bagi 3, kali 2@n | 24@h",
              "```",
            ].join("\n"),
            [
              "**Cek dengan taksiran batas.** Karena `0,375` ada di antara `1/3` dan `0,4`, suku 1 ada di antara `45 : 0,4 = 112,5` dan `45 : (1/3) = 135`. Suku 2 dan 3 pasti (144 dan 24), sehingga total ada di antara 232,5 dan 255.",
              "```board",
              "title: Uji opsi dengan batas 232,5 sampai 255",
              "head: Di dalam batas? | Status",
              "Opsi A 196:: ✗@x | Gugur@n",
              "Opsi B 220:: ✗@x | Gugur@n",
              "Opsi C 240:: ✓@b | Tersisa@h",
              "Opsi D 264:: ✗@x | Gugur@n",
              "Opsi E 288:: ✗@x | Gugur@n",
              "```",
            ].join("\n"),
            [
              "**Gabungkan dari kiri ke kanan.** Karena tambah dan kurang sederajat: `120 + 144 = 264`, lalu `264 − 24 = 240`.",
              "```chain",
              "120@b | (+ 144) | 264@a | (− 24) | 240@h",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi C` (240)",
          shortcutNote:
            "Ganti `: 0,125` langsung menjadi `× 8` dan `: 1,5` menjadi `× 2/3`. Untuk suku pertama, `45 × 8/3 = 15 × 8 = 120`.",
        },
      ],
      commonPitfall:
        "Menjumlahkan semua suku tanpa melihat tanda. Di soal ini suku ketiga bertanda kurang, sehingga opsi 264 dan 288 muncul sebagai jebakan.",
      guided: {
        prompt: [
          "**Soal mini (jenis: pembagian setara).** Hitung `(30 : 0,75) + (14 : 0,25) − (27 : 1,5)`.",
          "| Pembagi | Pecahan | Jadi | Hasil suku |",
          "|---|---|---|---|",
          "| `0,75` | `3/4` | `× 4/3` | `30 : 3 = 10`, lalu `10 × 4 = 40` |",
          "| `0,25` | ? | ? | ? |",
          "| `1,5` | ? | ? | ? |",
          "**Giliran Anda:** isi dua baris terakhir, lalu gabungkan.",
        ].join("\n"),
        reveal: [
          "`0,25 = 1/4`, kebalikan 4, jadi `14 × 4 = 56`. `1,5 = 3/2`, kebalikan `2/3`, jadi `27 : 3 = 9`, lalu `9 × 2 = 18`.",
          "```chain",
          "40@b | (+ 56) | 96@a | (− 18) | 78@h",
          "```",
          "**Jawaban: 78.**",
        ].join("\n"),
      },
    },
    {
      stepNumber: "09",
      title: "Contoh 4: Persen Istimewa & Taksiran",
      explanation:
        "Persen yang berbentuk pecahan campuran (`33 1/3%`, `16 2/3%`) sengaja dipilih agar hasilnya bilangan bulat bila diubah ke pecahan. Jenis soal: **persen istimewa dan pecahan**. Teknik yang dipakai: **persen menjadi pecahan, bagi, kali, lalu taksiran pembulatan**.",
      formula:
        "Jenis soal: `Persen istimewa` | Teknik: `Persen → pecahan → bagi → kali` | Cek akhir: `Taksiran pembulatan`",
      examples: [
        {
          sourceBadge: "Latihan SKD 2026 · Operasi Pecahan & Persen Cepat",
          timeTargetSec: 30,
          problem: "Tentukan nilai eksak dari `(33 1/3% x 75) + (16 2/3% x 54) + (5/6 x 24)`:",
          options: [
            {
              id: "A",
              text: "50",
              isCorrect: false,
              trapReason: "Salah. Hasil 25 + 9 + 16 muncul bila `5/6 × 24` dihitung dengan `2/3`, sehingga 16, bukan 20.",
            },
            {
              id: "B",
              text: "52",
              isCorrect: false,
              trapReason: "Salah. Hasil 25 + 9 + 18 muncul bila `5/6 × 24` dihitung dengan `3/4`, sehingga 18, bukan 20.",
            },
            { id: "C", text: "54", isCorrect: true },
            {
              id: "D",
              text: "56",
              isCorrect: false,
              trapReason:
                "Salah. Hasil 25 + 11 + 20 muncul bila `16 2/3%` dianggap `20%`: 10,8 dibulatkan 11. Nilai tepat suku itu 9.",
            },
            {
              id: "E",
              text: "58",
              isCorrect: false,
              trapReason: "Salah. Hasil 25 + 9 + 24 muncul bila `5/6` dianggap 1 penuh, sehingga suku ketiga 24, bukan 20.",
            },
          ],
          steps: [
            [
              "**Tandai tiga suku.** Ketiganya dijumlahkan, dan tiap suku berisi satu perkalian. Karena kali dikerjakan lebih dulu, tiap suku dihitung sendiri.",
              "```board",
              "head: Suku 1 | Suku 2 | Suku 3",
              "33 1/3% × 75@a | + 16 2/3% × 54@b | + 5/6 × 24@c",
              "```",
            ].join("\n"),
            [
              "**Setarakan persen menjadi pecahan.** Karena `100% : 3 = 33 1/3%` dan `100% : 6 = 16 2/3%`, maka `33 1/3% = 1/3` dan `16 2/3% = 1/6`.",
              "```board",
              "title: Persen istimewa",
              "head: Persen | Pecahan | Artinya",
              "Sepertiga:: 33 1/3%@a | 1/3@b | bagi 3@n",
              "Seperenam:: 16 2/3%@a | 1/6@b | bagi 6@n",
              "```",
            ].join("\n"),
            [
              "**Hitung tiap suku.** Karena `1/3` berarti bagi 3, `75 : 3 = 25`. Karena `1/6` berarti bagi 6, `54 : 6 = 9`. Karena `5/6` berarti bagi 6 lalu kali 5, `24 : 6 = 4`, lalu `4 × 5 = 20`.",
              "```chain",
              "title: Tiga suku",
              "25@b | (+) | 9@b | (+) | 20@b",
              "```",
            ].join("\n"),
            [
              "**Jumlahkan.** Karena ketiganya bertanda tambah: `25 + 9 + 20 = 54`.",
              "```chain",
              "25@b | (+ 9) | 34@a | (+ 20) | 54@h",
              "```",
            ].join("\n"),
            [
              "**Cek dengan taksiran pembulatan.** Pembulatan `33 1/3%` menjadi `33%` dan `16 2/3%` menjadi `17%` memberi `24,75 + 9,18 + 20 = 53,93`, paling dekat dengan 54.",
              "```board",
              "title: Jarak tiap opsi dari taksiran 53,93",
              "head: Selisih dari taksiran | Status",
              "Opsi A 50:: 3,93@n | Jauh@n",
              "Opsi B 52:: 1,93@n | Cukup dekat@n",
              "Opsi C 54:: 0,07@h | Terdekat@h",
              "Opsi D 56:: 2,07@n | Cukup dekat@n",
              "Opsi E 58:: 4,07@n | Jauh@n",
              "note: Taksiran hanya cek. Opsi B dan D cukup dekat, jadi keputusan tetap dari hitungan eksak.",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi C` (54)",
          shortcutNote:
            "Begitu melihat `33 1/3%` dan `16 2/3%`, langsung baca sebagai `bagi 3` dan `bagi 6`. Tiga suku selesai di kepala: 25, 9, 20.",
        },
      ],
      commonPitfall:
        "Memakai `33,33%` atau `16,67%` sebagai desimal. Hasilnya meleset beberapa desimal dari opsi bulat, sedangkan pecahan `1/3` dan `1/6` menghasilkan bilangan bulat tepat.",
      guided: {
        prompt: [
          "**Soal mini (jenis: persen istimewa).** Hitung `(16 2/3% × 72) + (12,5% × 64) − (2/3 × 21)`.",
          "| Suku | Pecahan | Hasil |",
          "|---|---|---|",
          "| `16 2/3% × 72` | `1/6` | `72 : 6 = 12` |",
          "| `12,5% × 64` | ? | ? |",
          "| `2/3 × 21` | ? | ? |",
          "**Giliran Anda:** isi dua baris terakhir, lalu gabungkan dengan urutan tambah, kurang dari kiri ke kanan.",
        ].join("\n"),
        reveal: [
          "`12,5% = 1/8`, jadi `64 : 8 = 8`. `2/3 × 21`: `21 : 3 = 7`, lalu `7 × 2 = 14`.",
          "```chain",
          "12@b | (+ 8) | 20@a | (− 14) | 6@h",
          "```",
          "**Jawaban: 6.**",
        ].join("\n"),
      },
    },
  ],
  strategyLadder: {
    basicLabel: "Cara Bersusun",
    basic: "Kalikan atau bagi semua desimal secara bersusun. Pasti benar, tetapi lambat dan rawan salah letak koma.",
    standardLabel: "Metode 4 Langkah",
    standard:
      "Urutan, setarakan, hitung, cek. Ubah desimal dan persen ke pecahan istimewa, hitung satu suku per baris, lalu cek dengan taksiran.",
    shortcutLabel: "Trik 15 Detik",
    shortcut:
      "Langsung ganti `: 0,125` menjadi `× 8` dan `× 0,125` menjadi `: 8`, cari faktor kembar pada selisih kuadrat. Dipakai setelah metode dikuasai.",
    analysis:
      "Operasi setara mengubah hitungan panjang menjadi beberapa hitungan satu langkah yang bisa dilakukan di kepala.",
  },
  decisionTree: [
    {
      step: "Pilih Jurus Hitung",
      question: "Bentuk angka apa yang mendominasi ekspresi?",
      branches: [
        {
          condition: "Desimal atau persen kelipatan 0,125, 0,25, 1/3, 1/6",
          outcome: "Ubah ke pecahan istimewa",
          rule: "Ganti `:` pecahan menjadi `×` kebalikannya.",
        },
        {
          condition: "Dua kuadrat dikurangkan",
          outcome: "Faktorkan selisih kuadrat",
          rule: "`a² − b² = (a + b)(a − b)`, lalu coret faktor yang sama.",
        },
        {
          condition: "Pangkat pecahan atau akar desimal",
          outcome: "Samakan basis atau cari bilangan yang dikuadratkan",
          rule: "`(aᵐ)ⁿ = aᵐ·ⁿ` dan `√(x) = y` bila `y × y = x`.",
        },
      ],
    },
    {
      step: "Cek Hasil",
      question: "Apakah hasil perlu dikonfirmasi terhadap opsi A sampai E?",
      branches: [
        {
          condition: "Opsi berjarak jauh",
          outcome: "Cek taksiran batas",
          rule: "Hitung batas bawah dan batas atas dari bilangan bulat terdekat, coret opsi di luar batas.",
        },
        {
          condition: "Opsi berdekatan",
          outcome: "Hitung eksak ulang",
          rule: "Taksiran tidak cukup. Ulangi tiap suku dalam bentuk pecahan.",
        },
      ],
    },
  ],
  examBridge: {
    cpnsApplication:
      "Mengejar 3 sampai 4 soal berhitung cepat (pecahan, perkalian setara, pembagian setara) dalam sekitar 90 detik total pada SKD CPNS 2026.",
    bumnApplication: "Fondasi kecepatan TKD numerik BUMN.",
    lpdpScoringImpact: "Menghemat waktu untuk soal kuantitatif dan pemecahan masalah pada TBS LPDP.",
  },
  questions: [
    {
      id: "m34-q1",
      difficulty: "Dasar",
      question: "Operasi yang nilainya SAMA PERSIS dengan `72 : 0,125` adalah ...",
      options: ["72 : 8", "72 x 0,8", "72 : 4", "72 x 8"],
      correctAnswer: "72 x 8",
      ruleReference: "Kamus bentuk soal: bagi pecahan = kali kebalikan",
      explanation: [
        "Karena `0,125 = 1/8`, membagi dengan `1/8` sama dengan mengalikan kebalikannya, yaitu 8.",
        "```chain",
        "72@n | (: 0,125) | 72 : 1/8@b | (jadi) | 72 × 8@a | (=) | 576@h",
        "```",
        "Opsi `72 : 8` adalah kesalahan arah: membagi dengan pecahan kurang dari 1 menghasilkan bilangan lebih besar, bukan lebih kecil.",
      ].join("\n"),
    },
    {
      id: "m34-q2",
      difficulty: "Dasar",
      question: "Nilai dari `27^(2/3) + (√0,81 x 10)` adalah ...",
      options: ["18", "27", "9", "81"],
      correctAnswer: "18",
      ruleReference: "Pangkat dan akar: pangkat bertingkat dan akar desimal",
      explanation: [
        "Karena `27 = 3³`, `27^(2/3) = 3^(3 × 2/3) = 3² = 9`. Karena `0,9 × 0,9 = 0,81`, `√0,81 = 0,9`, lalu `0,9 × 10 = 9`.",
        "```chain",
        "9@b | (+ 9) | 18@h",
        "```",
        "Opsi 27 muncul bila `27^(2/3)` dibaca `27 × 2/3 = 18`, lalu ditambah 9. Pangkat pecahan bukan perkalian.",
      ].join("\n"),
    },
    {
      id: "m34-q3",
      difficulty: "Menengah",
      question: "Nilai dari `(56^2 - 44^2) / 24` adalah ...",
      options: ["60", "100", "50", "48"],
      correctAnswer: "50",
      ruleReference: "Identitas selisih kuadrat",
      explanation: [
        "Karena `a² − b² = (a + b)(a − b)`, pembilangnya menjadi `(56 + 44)(56 − 44) = 100 × 12 = 1.200`. Lalu `1.200 : 24 = 50`.",
        "```chain",
        "56² − 44²@n | (faktorkan) | 100 × 12@b | (: 24) | 50@h",
        "```",
      ].join("\n"),
    },
    {
      id: "m34-q4",
      difficulty: "Menengah",
      question: "Hasil dari `0,625 x 40 + 87,5% x 16` adalah ...",
      options: ["35", "39", "37", "41"],
      correctAnswer: "39",
      ruleReference: "Perkalian setara: pecahan seperdelapan",
      explanation: [
        "Karena `0,625 = 5/8` dan `87,5% = 7/8`: `40 : 8 = 5`, lalu `5 × 5 = 25`. Dan `16 : 8 = 2`, lalu `2 × 7 = 14`.",
        "```chain",
        "25@b | (+ 14) | 39@h",
        "```",
        "Taksiran: `0,6 × 40 + 0,9 × 16 = 24 + 14,4 = 38,4`. Pembulatan ke bawah, jadi hasil eksak sedikit di atas 38,4. Opsi 39 cocok dan opsi 37 terlalu rendah.",
      ].join("\n"),
    },
    {
      id: "m34-q5",
      difficulty: "Lanjutan",
      question: "Nilai eksak dari `24 : (3/4) + 18 x 0,5 - 66 2/3% x 15` adalah ...",
      options: ["31", "29", "33", "27"],
      correctAnswer: "31",
      ruleReference: "Urutan operasi dan operasi setara campuran",
      explanation: [
        "Bagi dan kali dikerjakan lebih dulu, lalu tambah dan kurang dari kiri ke kanan. Karena bagi `3/4` sama dengan kali `4/3`, `24 × 4/3 = 32`. Karena `0,5 = 1/2`, `18 × 1/2 = 9`. Karena `66 2/3% = 2/3`, `15 × 2/3 = 10`.",
        "```chain",
        "32@b | (+ 9) | 41@a | (− 10) | 31@h",
        "```",
      ].join("\n"),
    },
  ],
  errorSpottingTasks: [
    {
      id: "m34-e1",
      flawLocation: "Arah konversi pembagian setara",
      flawedWork: "`64 : 0,25` dihitung cepat menjadi `64 : 4 = 16`.",
      correctedWork: "`0,25 = 1/4`, jadi `64 : (1/4) = 64 × 4 = 256`.",
      reason: "Membagi dengan pecahan kurang dari 1 menghasilkan bilangan lebih besar. Pecahan harus dibalik, bukan hanya diganti.",
    },
    {
      id: "m34-e2",
      flawLocation: "Urutan operasi sederajat tanpa kurung",
      flawedWork: "`24 : 3 x 2` dikerjakan kanan dulu: `24 : (3 x 2) = 4`.",
      correctedWork: "Kali dan bagi sederajat, jadi dari kiri ke kanan: `(24 : 3) x 2 = 8 x 2 = 16`.",
      reason: "Operasi yang sederajat dikerjakan dari kiri ke kanan. Tanpa kurung, tidak boleh mengelompokkan yang di kanan lebih dulu.",
    },
  ],
};
