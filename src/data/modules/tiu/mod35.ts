import type { LearningModule } from "../../../types/modules";

const PHASE8_NAME = "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)";

/**
 * Modul 35 ditulis ulang: tujuan, kamus mini, kamus jenis deret, empat alat uji,
 * Metode 4 Langkah, empat contoh dengan latihan terbimbing, lalu rangkuman kaidah.
 * Semua suku dan kunci diverifikasi dengan skrip Node.
 */
export const MOD_35: LearningModule = {
  id: "mod-35-skd-tiu-deret-angka",
  moduleNumber: 35,
  phaseNumber: 8,
  phaseName: PHASE8_NAME,
  track: "skd_walkthrough",
  sourceTryoutLabel: "Tryout SKD Paket 1 (#38,#41) + Fibonacci & Campuran 2026",
  tone: "c-sapphire",
  title: "TIU · Deret Angka, Pecahan & Fibonacci",
  subtitle:
    "Fokus khusus barisan 1-D: deret 1 sampai 3 larik lompat (#38), deret pecahan kuadrat (#41), barisan Fibonacci modifikasi, serta operasi campuran.",
  levelBadge: "Fase 8 · TIU Numerik #2",
  estimatedMinutes: 20,
  linkedExerciseType: "Numerical Matrix",
  tags: ["skd", "tiu", "numerik", "deret angka", "3 larik", "pecahan", "fibonacci", "campuran"],
  mentalModelIntro: [
    "### Apa yang dibahas modul ini?",
    "Soal **deret angka** menampilkan barisan bilangan dengan satu atau dua tempat kosong. Anda diminta menemukan **aturan yang menghasilkan barisan itu**, lalu memakainya untuk mengisi tempat kosong. Tidak ada rumus hafalan, yang diuji adalah cara menguji tebakan aturan.",
    "Modul ini membahas **4 jenis deret**: deret satu larik (selisih dan rasio), deret bertingkat dan pecahan (#41), deret Fibonacci modifikasi, serta deret selang-seling dengan 2 atau 3 larik (#38).",
    "```steps",
    "title: Peta belajar modul ini (ikuti urutannya)",
    "Kamus mini | Kenali istilah sebelum dipakai",
    "Kamus jenis deret | Ciri deret menjadi nama jenisnya",
    "Empat alat uji | Selisih, rasio, jumlah, pisah larik",
    "Metode 4 Langkah | Satu cara untuk semua soal",
    "4 contoh | 3 larik, pecahan, Fibonacci, 2 larik",
    "Latihan terbimbing | Anda isi langkah terakhir",
    "Rangkuman | Kaidah utama di akhir",
    "```",
    "Setelah modul ini Anda bisa: **(1)** mengenali jenis deret dari ciri angkanya, **(2)** menguji aturan di semua suku, **(3)** mengisi tempat kosong dan mengeceknya dengan suku di kanan.",
  ].join("\n"),
  goldenRules: [
    "**Lihat dulu, hitung kemudian.** Tulis posisi suku, lalu perhatikan arah naik atau turun dan banyak suku sebelum memilih alat.",
    "**Pilih alat sesuai ciri.** Selisih untuk kenaikan stabil, rasio untuk kenaikan berlipat, jumlah dua suku untuk kenaikan yang makin cepat, pisah larik untuk angka yang bergantian.",
    "**Aturan sah hanya bila cocok di semua suku yang diketahui.** Cocok di tiga suku pertama belum cukup.",
    "**Pada deret pecahan, pembilang dan penyebut adalah dua barisan terpisah.** Jangan menyamakan penyebut atau mengubahnya ke desimal.",
    "**Cek dengan suku pengunci di kanan.** Tempat kosong harus nyambung ke suku yang sudah diketahui di sebelah kanannya.",
  ],
  sections: [
    {
      stepNumber: "01",
      title: "Kamus Mini: Kenali Istilah Sebelum Dipakai",
      explanation: [
        "Setiap istilah di bawah dipakai persis seperti ini di seluruh modul. Satu konsep hanya punya satu nama.",
        "| Istilah | Artinya | Contoh |",
        "|---|---|---|",
        "| **Suku** | Satu bilangan dalam deret, diberi nomor posisi `U1`, `U2`, dan seterusnya. | Pada `2, 5, 8`: `U2 = 5` |",
        "| **Selisih (beda)** | Suku berikutnya dikurangi suku sebelumnya. | `5 − 2 = 3` |",
        "| **Beda bertingkat** | Selisih dari selisih. Dipakai bila selisih tidak tetap. | selisih `3, 5, 7` naik 2 tiap langkah |",
        "| **Rasio (pengali)** | Suku berikutnya dibagi suku sebelumnya. | `6 : 3 = 2` |",
        "| **Larik** | Satu barisan yang terselip di dalam deret, diambil dengan melompati suku. | suku `1, 3, 5` adalah satu larik |",
        "| **Deret selang-seling (2 larik)** | Dua larik berjalan bergantian, aturan masing-masing berbeda. | `3, 100, 7, 94, ...` |",
        "| **Deret 3 larik** | Tiga larik bergantian, diambil dengan melompat 3 posisi. | `U1, U4, U7, U10` |",
        "| **Pola campuran** | Satu aturan yang memakai kali lalu tambah atau kurang. | `× 2 + 1` |",
        "| **Fibonacci** | Suku berikutnya adalah jumlah dua suku sebelumnya. | `3, 4, 7, 11` karena `3 + 4 = 7` |",
        "| **Konstanta koreksi** | Angka tetap yang ditambah pada aturan, misal `+ 1`. | `Un = Un-1 + Un-2 + 1` |",
        "| **Suku pengunci** | Suku diketahui di sebelah kanan tempat kosong, dipakai untuk mengecek jawaban. | `x` harus nyambung ke `30` |",
        "```chain",
        "title: Satu deret dibaca lewat selisih (angka kecil di atas penghubung)",
        "2@n | (+3) | 5@n | (+3) | 8@n | (+3) | 11@n | (+3) | 14@h",
        "note: Selisih tetap 3, jadi suku berikutnya 14.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Menyebut selisih dan rasio dengan istilah bergantian. Selisih memakai kurang (hasilnya ditambahkan), rasio memakai bagi (hasilnya dikalikan).",
    },
    {
      stepNumber: "02",
      title: "Kamus Jenis Deret: Dari Ciri Angka ke Nama Jenis",
      explanation: [
        "Setiap jenis deret punya ciri yang terlihat dalam 5 detik. Hafalkan pasangannya, lalu tulis nama jenisnya sebelum menghitung.",
        "| Ciri angka | Jenis deret | Contoh |",
        "|---|---|---|",
        "| Selisih sama terus | Aritmetika | `2, 5, 8, 11` |",
        "| Perbandingan sama terus | Geometri | `3, 6, 12, 24` |",
        "| Selisih naik atau turun teratur | Bertingkat | `2, 5, 10, 17` |",
        "| Kali lalu tambah atau kurang | Campuran | `5, 11, 23, 47` |",
        "| Selisih tidak teratur, tetapi dekat jumlah dua suku | Fibonacci atau Fibonacci modifikasi | `2, 5, 8, 14, 23` |",
        "| Angka kecil dan besar bergantian | Selang-seling (2 larik) | `3, 100, 7, 94` |",
        "| Pola kembali tiap 3 posisi | 3 larik | `5, 48, 2, 9, 42, 6` |",
        "| Pecahan | Pembilang dan penyebut terpisah | `2/3, 5/7, 10/13` |",
        "```chain",
        "title: Tiga rantai sederhana",
        "3@n | (×2) | 6@n | (×2) | 12@n | (×2) | 24@h",
        "2@n | (+3) | 5@n | (+5) | 10@n | (+7) | 17@h",
        "5@n | (×2 + 1) | 11@n | (×2 + 1) | 23@n | (×2 + 1) | 47@h",
        "note: Baris 1 geometri, baris 2 bertingkat, baris 3 campuran.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Menyimpulkan jenis dari dua suku pertama saja. `2, 5` bisa aritmetika (`+3`) maupun bertingkat (`+3, +5`). Jenis baru pasti setelah semua suku diuji.",
    },
    {
      stepNumber: "03",
      title: "Empat Alat Uji dan Kapan Memakainya",
      explanation: [
        "Setiap tebakan aturan harus **diuji**. Aturan dinyatakan **sah** bila cocok di **semua** suku yang diketahui, bukan hanya di awal. Ada empat alat uji:",
        "| Alat | Pertanyaan yang diajukan | Tanda berhasil |",
        "|---|---|---|",
        "| **Selisih** | Berapa suku berikutnya dikurangi suku sebelumnya? | selisih tetap, atau selisih naik teratur |",
        "| **Rasio** | Berapa suku berikutnya dibagi suku sebelumnya? | rasio tetap, atau rasio tetap dengan koreksi `± c` |",
        "| **Jumlah dua suku** | Apakah suku berikutnya sama dengan jumlah dua suku sebelumnya (mungkin ditambah konstanta)? | selisih antara jumlah dan suku berikutnya selalu sama |",
        "| **Pisah larik** | Apakah angka bergantian? Ambil suku melompat 2 atau 3 posisi. | tiap larik membentuk pola sederhana |",
        "```board",
        "title: Uji satu aturan di semua suku (contoh deret 2, 5, 10, 17, 26)",
        "head: U2 | U3 | U4 | U5 | Status",
        "Aturan selisih tetap:: +3@x | +5@x | +7@x | +9@x | Gagal@x",
        "Aturan selisih naik 2:: +3@b | +5@b | +7@b | +9@b | Sah@h",
        "note: Selisih tetap gagal karena angkanya berubah. Selisih naik 2 cocok di keempat langkah.",
        "```",
      ].join("\n"),
      diagram: {
        kind: "number-series",
        title: "Simulator Protokol 3-Langkah Membedah Deret Angka",
        caption: "Bandingkan pola selisih bertingkat dua vs pola 2-larik selang-seling.",
      },
      formula:
        "Alat uji: `Selisih` | `Rasio` | `Jumlah dua suku` | `Pisah larik (lompat 2 atau 3)`",
      commonPitfall:
        "Berhenti saat aturan cocok di dua atau tiga suku pertama. Satu suku yang meleset sudah cukup membuktikan aturan itu keliru.",
    },
    {
      stepNumber: "04",
      title: "Metode 4 Langkah: Satu Cara untuk Semua Soal",
      explanation: [
        "Empat contoh berikutnya memakai metode yang sama persis. Hafalkan empat langkahnya.",
        "```steps",
        "title: Metode 4 Langkah (target total 35 detik)",
        "Lihat | Tulis posisi suku, amati arah dan banyak suku",
        "Pilih alat | Selisih, rasio, jumlah dua suku, atau pisah larik",
        "Uji semua | Aturan harus cocok di semua suku yang diketahui",
        "Terapkan | Isi tempat kosong, cek dengan suku pengunci",
        "```",
        "| Langkah | Apa yang dilakukan | Pertanyaan pemandu |",
        "|---|---|---|",
        "| 1. Lihat | Beri nomor posisi. Amati naik, turun, atau bergantian. | Ada berapa suku, dan ke mana arahnya? |",
        "| 2. Pilih alat | Pasangkan ciri dengan alat dari tabel jenis deret. | Alat mana yang cocok dengan cirinya? |",
        "| 3. Uji semua | Tulis hasil alat pada setiap pasang suku. | Cocok di semua suku? |",
        "| 4. Terapkan | Hitung suku kosong, lalu cek ke suku di kanan. | Nyambung ke suku pengunci? |",
        "```bars",
        "title: Anggaran waktu usulan (detik), total 35",
        "unit: dtk",
        "Lihat | 5 | b",
        "Pilih alat | 5 | b",
        "Uji semua | 15 | a",
        "Terapkan dan cek | 10 | h",
        "note: Usulan awal, sesuaikan dengan kecepatan Anda. Trik cepat boleh dipakai setelah metode dikuasai, bukan pengganti penjelasan.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Melewati langkah uji dan langsung menghitung suku kosong. Satu tebakan yang belum diuji di semua suku adalah sumber salah terbesar pada soal deret.",
    },
    {
      stepNumber: "05",
      title: "Contoh 1: Deret 3 Larik (#38)",
      explanation:
        "Soal resmi #38 punya 12 suku yang naik dan turun bergantian, sehingga selisih berurutan tidak berguna. Jenis soal: **deret 3 larik dengan dua tempat kosong**. Teknik yang dipakai: **pisah larik lompat 3, uji tiap larik, cek dengan suku pengunci**.",
      formula:
        "Jenis soal: `3 larik` | Teknik: `Pisah larik lompat 3` | Cek akhir: `Suku pengunci di kanan`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #38",
          timeTargetSec: 35,
          problem:
            "Tentukan nilai x dan y secara berurutan yang tepat untuk melengkapi barisan berikut:\n5, 48, 2, 9, 42, 6, 13, x, y, 17, 30, 54",
          options: [
            {
              id: "A",
              text: "36 dan 12",
              isCorrect: false,
              trapReason:
                "Salah. x = 36 benar, tetapi y = 12 membuat larik 2, 6, 12, 54 dengan pengali 3, 2, lalu 4,5. Pengalinya tidak tetap.",
            },
            {
              id: "B",
              text: "38 dan 18",
              isCorrect: false,
              trapReason:
                "Salah. y = 18 benar, tetapi x = 38 membuat larik 48, 42, 38, 30 dengan selisih −6, −4, lalu −8. Selisihnya tidak tetap.",
            },
            {
              id: "C",
              text: "34 dan 18",
              isCorrect: false,
              trapReason:
                "Salah. y = 18 benar, tetapi x = 34 membuat larik 48, 42, 34, 30 dengan selisih −6, −8, lalu −4. Selisihnya tidak tetap.",
            },
            {
              id: "D",
              text: "36 dan 24",
              isCorrect: false,
              trapReason:
                "Salah. x = 36 benar, tetapi y = 24 membuat larik 2, 6, 24, 54 dengan pengali 3, 4, lalu 2,25. Pengalinya tidak tetap.",
            },
            { id: "E", text: "36 dan 18", isCorrect: true },
          ],
          steps: [
            [
              "**Beri nomor posisi dan amati.** Ada 12 suku. Selisih berurutan `+43, −46, +7, ...` tidak beraturan, jadi satu larik saja tidak mungkin. Karena itu angka perlu dipisah menjadi beberapa larik.",
              "```board",
              "title: Posisi U1 sampai U6",
              "head: U1 | U2 | U3 | U4 | U5 | U6",
              "5@n | 48@n | 2@n | 9@n | 42@n | 6@n",
              "```",
              "```board",
              "title: Posisi U7 sampai U12 (x di U8, y di U9)",
              "head: U7 | U8 | U9 | U10 | U11 | U12",
              "13@n | x@g | y@g | 17@n | 30@n | 54@n",
              "```",
            ].join("\n"),
            [
              "**Pisah menjadi 3 larik.** Karena 12 suku terbagi rata menjadi 3 larik berisi 4 suku, dan lompat 2 posisi hanya menghasilkan `5, 2, 42, 13, ...` yang tidak berpola, ambil suku dengan lompatan 3 posisi: `U1, U4, U7, U10`, lalu `U2, U5, U8, U11`, lalu `U3, U6, U9, U12`.",
              "```board",
              "title: Tiga larik hasil lompat 3 posisi",
              "head: Suku ke-1 | Suku ke-2 | Suku ke-3 | Suku ke-4",
              "Larik 1 (U1,U4,U7,U10):: 5@a | 9@a | 13@a | 17@a",
              "Larik 2 (U2,U5,U8,U11):: 48@b | 42@b | x@g | 30@b",
              "Larik 3 (U3,U6,U9,U12):: 2@c | 6@c | y@g | 54@c",
              "```",
            ].join("\n"),
            [
              "**Uji larik 1 (alat selisih).** Karena `9 − 5 = 4`, `13 − 9 = 4`, `17 − 13 = 4`, selisih tetap `+4`. Larik 1 tidak punya tempat kosong, tetapi ia membuktikan bahwa pemisahan menjadi 3 larik benar.",
              "```chain",
              "5@a | (+4) | 9@a | (+4) | 13@a | (+4) | 17@a",
              "```",
            ].join("\n"),
            [
              "**Isi x di larik 2.** Karena `48 − 42 = 6` (turun 6), dan dua langkah dari 42 menuju 30 turun total 12, tiap langkah turun 6. Maka `x = 42 − 6 = 36`, dan `36 − 6 = 30` cocok dengan suku pengunci.",
              "```chain",
              "48@b | (−6) | 42@b | (−6) | 36@h | (−6) | 30@b",
              "```",
            ].join("\n"),
            [
              "**Isi y di larik 3.** Karena `2 × 3 = 6`, pengalinya 3. Maka `y = 6 × 3 = 18`, dan `18 × 3 = 54` cocok dengan suku pengunci.",
              "```chain",
              "2@c | (×3) | 6@c | (×3) | 18@h | (×3) | 54@c",
              "```",
            ].join("\n"),
            [
              "**Uji opsi.** Karena pasangan jawaban harus memenuhi dua larik sekaligus:",
              "```board",
              "title: Uji opsi pada larik 2 dan larik 3",
              "head: x cocok? | y cocok? | Status",
              "Opsi A 36 dan 12:: ✓@b | ✗@x | Gugur@n",
              "Opsi B 38 dan 18:: ✗@x | ✓@b | Gugur@n",
              "Opsi C 34 dan 18:: ✗@x | ✓@b | Gugur@n",
              "Opsi D 36 dan 24:: ✓@b | ✗@x | Gugur@n",
              "Opsi E 36 dan 18:: ✓@b | ✓@b | Sah@h",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi E` (36 dan 18)",
          shortcutNote:
            "Tempat kosong di antara dua suku diketahui sering langsung ketemu: x adalah rata-rata 42 dan 30, yaitu 36. Dan y × y = 6 × 54 = 324, sehingga y = 18.",
        },
      ],
      commonPitfall:
        "Tertukar kelompok larik saat menyusun jawaban: x berada di U8 (larik 2) dan y di U9 (larik 3), bukan sebaliknya. Dan memakai selisih berurutan pada deret naik-turun hanya menghasilkan angka acak.",
      guided: {
        prompt: [
          "**Soal mini (jenis: 3 larik).** Isi p dan q: `1, 30, 4, 3, 24, 8, 5, p, q`.",
          "```board",
          "title: Sudah dikerjakan: larik 1 dan penempatan larik",
          "head: Suku ke-1 | Suku ke-2 | Suku ke-3",
          "Larik 1 (U1,U4,U7):: 1@a | 3@a | 5@a",
          "Larik 2 (U2,U5,U8):: 30@b | 24@b | p@g",
          "Larik 3 (U3,U6,U9):: 4@c | 8@c | q@g",
          "note: Larik 1 naik 2 tiap langkah, membuktikan pemisahan 3 larik benar.",
          "```",
          "**Giliran Anda:** tentukan aturan larik 2 dan larik 3, lalu isi p dan q.",
        ].join("\n"),
        reveal: [
          "Larik 2: `30 − 24 = 6`, turun 6, jadi `p = 24 − 6 = 18`. Larik 3: `4 × 2 = 8`, pengali 2, jadi `q = 8 × 2 = 16`.",
          "```chain",
          "30@b | (−6) | 24@b | (−6) | 18@h",
          "4@c | (×2) | 8@c | (×2) | 16@h",
          "```",
          "**Jawaban: p = 18 dan q = 16.**",
        ].join("\n"),
      },
    },
    {
      stepNumber: "06",
      title: "Contoh 2: Deret Pecahan, Pembilang dan Penyebut Terpisah (#41)",
      explanation:
        "Pada deret pecahan, **pembilang** (angka atas) dan **penyebut** (angka bawah) membentuk dua barisan terpisah, masing-masing dengan polanya sendiri. Jenis soal: **deret pecahan bertingkat**. Teknik yang dipakai: **pisah dua baris, uji beda bertingkat, cek kedua baris di opsi**.",
      formula:
        "Jenis soal: `Deret pecahan` | Teknik: `Pisah pembilang dan penyebut` | Cek akhir: `Kedua baris cocok di opsi`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #41",
          timeTargetSec: 30,
          problem: "Tentukan pecahan yang paling tepat untuk melanjutkan barisan berikut:\n2/3, 5/7, 10/13, 17/21, 26/31, ...",
          options: [
            {
              id: "A",
              text: "35/41",
              isCorrect: false,
              trapReason:
                "Salah. Pembilang 35 = 26 + 9 dan penyebut 41 = 31 + 10 mengulang selisih terakhir. Padahal selisihnya naik 2 tiap langkah.",
            },
            {
              id: "B",
              text: "36/43",
              isCorrect: false,
              trapReason:
                "Salah. Penyebut 43 benar, tetapi pembilang 36 = 26 + 10. Selisih pembilang seharusnya 11, bukan 10.",
            },
            {
              id: "C",
              text: "37/41",
              isCorrect: false,
              trapReason:
                "Salah. Pembilang 37 benar, tetapi penyebut 41 = 31 + 10. Selisih penyebut seharusnya 12, bukan 10.",
            },
            {
              id: "D",
              text: "39/43",
              isCorrect: false,
              trapReason:
                "Salah. Penyebut 43 benar, tetapi pembilang 39 = 26 + 13. Selisih pembilang seharusnya 11, bukan 13.",
            },
            { id: "E", text: "37/43", isCorrect: true },
          ],
          steps: [
            [
              "**Pisah menjadi dua baris.** Karena tiap pecahan memuat dua angka yang polanya bisa berbeda, tulis semua pembilang di satu baris dan semua penyebut di baris lain. Jangan disamakan penyebutnya, dan jangan diubah ke desimal.",
              "```board",
              "title: Dua barisan dari satu deret pecahan",
              "head: U1 | U2 | U3 | U4 | U5 | U6",
              "Pembilang:: 2@a | 5@a | 10@a | 17@a | 26@a | ?@g",
              "Penyebut:: 3@b | 7@b | 13@b | 21@b | 31@b | ?@g",
              "```",
            ].join("\n"),
            [
              "**Uji pembilang (alat selisih).** Karena selisihnya `+3, +5, +7, +9` naik 2 tiap langkah (beda bertingkat), selisih berikutnya `+11`. Maka pembilang berikutnya `26 + 11 = 37`.",
              "```chain",
              "title: Pembilang",
              "2@a | (+3) | 5@a | (+5) | 10@a | (+7) | 17@a | (+9) | 26@a | (+11) | 37@h",
              "```",
            ].join("\n"),
            [
              "**Uji penyebut (alat selisih).** Karena selisihnya `+4, +6, +8, +10` juga naik 2 tiap langkah, selisih berikutnya `+12`. Maka penyebut berikutnya `31 + 12 = 43`.",
              "```chain",
              "title: Penyebut",
              "3@b | (+4) | 7@b | (+6) | 13@b | (+8) | 21@b | (+10) | 31@b | (+12) | 43@h",
              "```",
            ].join("\n"),
            [
              "**Gabung dan uji opsi.** Pasangan yang benar adalah `37/43`. Opsi harus lolos di pembilang dan penyebut sekaligus.",
              "```board",
              "title: Uji opsi pada kedua baris",
              "head: Pembilang 37? | Penyebut 43? | Status",
              "Opsi A 35/41:: ✗@x | ✗@x | Gugur@n",
              "Opsi B 36/43:: ✗@x | ✓@b | Gugur@n",
              "Opsi C 37/41:: ✓@b | ✗@x | Gugur@n",
              "Opsi D 39/43:: ✗@x | ✓@b | Gugur@n",
              "Opsi E 37/43:: ✓@b | ✓@b | Sah@h",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi E` (37/43)",
          shortcutNote:
            "Pembilang suku ke-n adalah `n² + 1` dan penyebutnya `n² + n + 1`. Untuk n = 6: `36 + 1 = 37` dan `36 + 6 + 1 = 43`. Rumus ini cocok di kelima suku.",
        },
      ],
      commonPitfall:
        "Setelah pembilang ketemu 37, opsi C dan E sama-sama berpembilang 37. Berhenti di sini membuat Anda memilih salah satu secara acak. Penyebut wajib dicek juga.",
      guided: {
        prompt: [
          "**Soal mini (jenis: deret pecahan).** Lanjutkan `1/2, 4/5, 9/10, 16/17, ...`.",
          "```chain",
          "title: Sudah dikerjakan: pembilang",
          "1@a | (+3) | 4@a | (+5) | 9@a | (+7) | 16@a | (+9) | 25@h",
          "```",
          "**Giliran Anda:** uji baris penyebut `2, 5, 10, 17`, lalu tulis pecahan berikutnya.",
        ].join("\n"),
        reveal: [
          "Penyebut: selisih `+3, +5, +7`, naik 2 tiap langkah, jadi selisih berikutnya `+9`: `17 + 9 = 26`.",
          "```chain",
          "2@b | (+3) | 5@b | (+5) | 10@b | (+7) | 17@b | (+9) | 26@h",
          "```",
          "**Jawaban: 25/26.**",
        ].join("\n"),
      },
    },
    {
      stepNumber: "07",
      title: "Contoh 3: Fibonacci Modifikasi dengan Konstanta",
      explanation:
        "Pada Fibonacci murni, tiap suku adalah jumlah dua suku sebelumnya. **Fibonacci modifikasi** menambahkan konstanta tetap. Jenis soal: **selisih tidak teratur, dua tempat kosong di ujung**. Teknik yang dipakai: **uji selisih, lalu jumlah dua suku, lalu tentukan konstanta**.",
      formula:
        "Jenis soal: `Fibonacci modifikasi` | Teknik: `Jumlah dua suku + konstanta` | Cek akhir: `Cek silang lewat selisih`",
      examples: [
        {
          sourceBadge: "Latihan SKD 2026 · Deret Fibonacci Modifikasi",
          timeTargetSec: 35,
          problem: "Tentukan dua suku berikutnya dari barisan bilangan: `2, 5, 8, 14, 23, 38, ..., ...`",
          options: [
            {
              id: "A",
              text: "61 dan 99",
              isCorrect: false,
              trapReason:
                "Salah. Muncul bila konstanta + 1 dilupakan sama sekali: 23 + 38 = 61, lalu 38 + 61 = 99.",
            },
            { id: "B", text: "62 dan 101", isCorrect: true },
            {
              id: "C",
              text: "60 dan 97",
              isCorrect: false,
              trapReason:
                "Salah. Muncul bila konstanta dianggap − 1: 23 + 38 − 1 = 60, lalu 38 + 60 − 1 = 97.",
            },
            {
              id: "D",
              text: "62 dan 100",
              isCorrect: false,
              trapReason:
                "Salah. Suku pertama benar, tetapi konstanta + 1 dilupakan pada suku kedua: 38 + 62 = 100.",
            },
            {
              id: "E",
              text: "63 dan 103",
              isCorrect: false,
              trapReason:
                "Salah. Muncul bila konstanta dianggap + 2: 23 + 38 + 2 = 63, lalu 38 + 63 + 2 = 103.",
            },
          ],
          steps: [
            [
              "**Uji selisih.** Karena selisih `+3, +3, +6, +9, +15` tidak tetap, dan selisih dari selisihnya `0, +3, +3, +6` juga tidak tetap, alat selisih dan beda bertingkat gagal. Selisihnya bergerak seperti Fibonacci, jadi coba alat jumlah dua suku.",
              "```chain",
              "title: Selisih berurutan",
              "2@n | (+3) | 5@n | (+3) | 8@n | (+6) | 14@n | (+9) | 23@n | (+15) | 38@n",
              "```",
            ].join("\n"),
            [
              "**Uji jumlah dua suku.** Karena tiap suku dibandingkan dengan jumlah dua suku sebelumnya, selalu ada selisih tetap `+1` di keempat suku mulai U3.",
              "```board",
              "title: Jumlah dua suku sebelumnya dibanding suku berikutnya",
              "head: Jumlah | Suku berikutnya | Selisih",
              "U1 + U2:: 2 + 5 = 7@b | U3 = 8@n | +1@h",
              "U2 + U3:: 5 + 8 = 13@b | U4 = 14@n | +1@h",
              "U3 + U4:: 8 + 14 = 22@b | U5 = 23@n | +1@h",
              "U4 + U5:: 14 + 23 = 37@b | U6 = 38@n | +1@h",
              "note: Aturannya Un = Un-1 + Un-2 + 1, cocok di keempat suku.",
              "```",
            ].join("\n"),
            [
              "**Terapkan.** Karena aturannya sah di semua suku, `U7 = 23 + 38 + 1 = 62`, lalu `U8 = 38 + 62 + 1 = 101`.",
              "```chain",
              "23@n | (+ 38 + 1) | 62@h",
              "38@n | (+ 62 + 1) | 101@h",
              "```",
            ].join("\n"),
            [
              "**Cek silang lewat selisih.** Karena selisih `3, 3, 6, 9, 15` juga mengikuti jumlah dua selisih sebelumnya (`3 + 3 = 6`, `3 + 6 = 9`, `6 + 9 = 15`), selisih berikutnya `9 + 15 = 24`, lalu `15 + 24 = 39`. Maka `38 + 24 = 62` dan `62 + 39 = 101`, sama dengan hasil di atas.",
            ].join("\n"),
          ],
          answer: "`Opsi B` (62 dan 101)",
          shortcutNote:
            "Begitu jumlah dua suku selalu meleset tepat 1 dari suku berikutnya, konstanta + 1 terkunci. Tidak perlu mengecek lagi selain satu suku terakhir.",
        },
      ],
      commonPitfall:
        "Menghentikan uji di `2 + 5 = 7 ≠ 8` lalu menyimpulkan bukan Fibonacci. Selisih tetap +1 justru menandakan Fibonacci dengan konstanta.",
      guided: {
        prompt: [
          "**Soal mini (jenis: Fibonacci modifikasi).** Lanjutkan `1, 3, 5, 9, 15, 25, ..., ...`.",
          "```board",
          "title: Sudah dikerjakan: dua uji pertama",
          "head: Jumlah | Suku berikutnya | Selisih",
          "U1 + U2:: 1 + 3 = 4@b | U3 = 5@n | +1@h",
          "U2 + U3:: 3 + 5 = 8@b | U4 = 9@n | +1@h",
          "```",
          "**Giliran Anda:** uji dua pasang berikutnya, lalu tentukan dua suku berikutnya.",
        ].join("\n"),
        reveal: [
          "`5 + 9 = 14`, suku berikutnya 15, selisih `+1`. `9 + 15 = 24`, suku berikutnya 25, selisih `+1`. Aturan `Un = Un-1 + Un-2 + 1` sah.",
          "```chain",
          "15@n | (+ 25 + 1) | 41@h",
          "25@n | (+ 41 + 1) | 67@h",
          "```",
          "**Jawaban: 41 dan 67.**",
        ].join("\n"),
      },
    },
    {
      stepNumber: "08",
      title: "Contoh 4: Deret Campuran Selang-Seling (2 Larik)",
      explanation:
        "Pada deret **selang-seling**, angka kecil dan besar bergantian karena ada dua larik dengan aturan berbeda. Jenis soal: **2 larik dengan pola campuran dan dua tempat kosong**. Teknik yang dipakai: **pisah larik lompat 2, uji tiap larik, tulis jawaban sesuai posisi**.",
      formula:
        "Jenis soal: `2 larik campuran` | Teknik: `Pisah larik lompat 2` | Cek akhir: `Urutan jawaban sesuai posisi`",
      examples: [
        {
          sourceBadge: "Latihan SKD 2026 · Deret Campuran 2-Larik",
          timeTargetSec: 35,
          problem:
            "Isilah dua nilai yang tepat untuk melengkapi deret berikut: `3, 100, 7, 94, 15, 86, 31, 76, ..., ...`",
          options: [
            { id: "A", text: "63 dan 64", isCorrect: true },
            {
              id: "B",
              text: "61 dan 66",
              isCorrect: false,
              trapReason:
                "Salah. 61 = 31 × 2 − 1 memakai koreksi − 1 padahal koreksinya + 1, dan 66 = 76 − 10 mengulang selisih terakhir padahal selisih larik genap turun 2 lebih banyak tiap langkah.",
            },
            {
              id: "C",
              text: "63 dan 66",
              isCorrect: false,
              trapReason:
                "Salah. 63 benar, tetapi 66 = 76 − 10 mengulang selisih −10. Padahal selisih larik genap berikutnya −12.",
            },
            {
              id: "D",
              text: "62 dan 64",
              isCorrect: false,
              trapReason:
                "Salah. 64 benar, tetapi 62 = 31 × 2 melupakan koreksi + 1.",
            },
            {
              id: "E",
              text: "64 dan 63",
              isCorrect: false,
              trapReason:
                "Salah. Kedua angka benar tetapi urutannya tertukar. U9 (larik ganjil) = 63 dan U10 (larik genap) = 64.",
            },
          ],
          steps: [
            [
              "**Beri nomor posisi dan amati.** Karena selisih berurutan `+97, −93, +87, ...` sangat besar dan berganti tanda, satu larik tidak mungkin. Angka kecil (3, 7, 15, 31) dan besar (100, 94, 86, 76) bergantian, jadi pisahkan menjadi 2 larik.",
              "```board",
              "title: Dua larik hasil lompat 2 posisi",
              "head: U1/U2 | U3/U4 | U5/U6 | U7/U8 | U9/U10",
              "Larik ganjil (U1,U3,U5,U7,U9):: 3@a | 7@a | 15@a | 31@a | ?@g",
              "Larik genap (U2,U4,U6,U8,U10):: 100@b | 94@b | 86@b | 76@b | ?@g",
              "```",
            ].join("\n"),
            [
              "**Uji larik ganjil.** Karena selisihnya `+4, +8, +16` dikalikan 2 tiap langkah, selisih berikutnya `+32`. Maka `31 + 32 = 63`. Cek silang dengan aturan campuran: `3 × 2 + 1 = 7`, `7 × 2 + 1 = 15`, `15 × 2 + 1 = 31`, `31 × 2 + 1 = 63`, cocok.",
              "```chain",
              "3@a | (+4) | 7@a | (+8) | 15@a | (+16) | 31@a | (+32) | 63@h",
              "```",
            ].join("\n"),
            [
              "**Uji larik genap.** Karena selisihnya `−6, −8, −10` bertambah turun 2 tiap langkah, selisih berikutnya `−12`. Maka `76 − 12 = 64`.",
              "```chain",
              "100@b | (−6) | 94@b | (−8) | 86@b | (−10) | 76@b | (−12) | 64@h",
              "```",
            ].join("\n"),
            [
              "**Tulis jawaban sesuai posisi.** Karena tempat kosong pertama berada di U9 (ganjil) dan kedua di U10 (genap), jawabannya `63` lalu `64`.",
              "```board",
              "head: U9 | U10",
              "Jawaban:: 63@h | 64@h",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi A` (63 dan 64)",
          shortcutNote:
            "Selisih larik ganjil berlipat dua (4, 8, 16, 32), selisih larik genap turun dua lebih banyak (−6, −8, −10, −12). Tinggal teruskan polanya satu langkah.",
        },
      ],
      commonPitfall:
        "Menukar urutan jawaban. Larik ganjil mengisi U9 dan larik genap mengisi U10. Opsi E adalah jebakan nyata dengan dua angka benar tetapi urutannya terbalik.",
      guided: {
        prompt: [
          "**Soal mini (jenis: 2 larik campuran).** Isi dua tempat kosong: `50, 2, 44, 5, 38, 11, 32, 23, ..., ...`.",
          "```board",
          "title: Sudah dikerjakan: pemisahan larik",
          "head: U1/U2 | U3/U4 | U5/U6 | U7/U8 | U9/U10",
          "Larik ganjil:: 50@a | 44@a | 38@a | 32@a | ?@g",
          "Larik genap:: 2@b | 5@b | 11@b | 23@b | ?@g",
          "```",
          "**Giliran Anda:** tentukan aturan larik ganjil (turun) dan larik genap (kali lalu tambah), lalu isi U9 dan U10.",
        ].join("\n"),
        reveal: [
          "Larik ganjil turun 6 tiap langkah: `32 − 6 = 26`. Larik genap `× 2 + 1`: `2 × 2 + 1 = 5`, `5 × 2 + 1 = 11`, `11 × 2 + 1 = 23`, jadi `23 × 2 + 1 = 47`.",
          "```chain",
          "32@a | (−6) | 26@h",
          "23@b | (×2 + 1) | 47@h",
          "```",
          "**Jawaban: 26 lalu 47** (U9 = 26 di larik ganjil, U10 = 47 di larik genap).",
        ].join("\n"),
      },
    },
  ],
  strategyLadder: {
    basicLabel: "Cara Selisih Berurutan",
    basic: "Hitung selisih suku berdekatan dari kiri sampai habis, lalu coba tebak kelanjutannya.",
    standardLabel: "Metode 4 Langkah",
    standard:
      "Lihat, pilih alat, uji semua, terapkan. Aturan harus cocok di semua suku sebelum dipakai untuk suku kosong.",
    shortcutLabel: "Trik 15 Detik",
    shortcut:
      "Gunakan suku pengunci di kanan: tempat kosong di tengah dua suku diketahui sering langsung ketemu dari rata-rata atau perkalian.",
    analysis:
      "Klasifikasi dalam 5 detik pertama mencegah Anda menghitung selisih linear yang tidak berguna pada deret multi-larik.",
  },
  decisionTree: [
    {
      step: "Diagnosis Pola Barisan",
      question: "Bagaimana perilaku angka dari kiri ke kanan?",
      branches: [
        {
          condition: "Naik atau turun stabil",
          outcome: "Uji selisih, rasio, atau jumlah dua suku",
          rule: "Tulis hasil alat pada setiap pasang suku dan cari yang tetap atau berpola.",
        },
        {
          condition: "Angka kecil dan besar bergantian",
          outcome: "Pisah larik",
          rule: "Ambil suku melompat 2 posisi untuk 2 larik, melompat 3 posisi untuk 3 larik.",
        },
        {
          condition: "Berupa pecahan",
          outcome: "Pisah pembilang dan penyebut",
          rule: "Tulis dua baris terpisah, lalu uji tiap baris dengan alat yang sama.",
        },
      ],
    },
    {
      step: "Validasi Aturan",
      question: "Bagaimana memastikan tebakan aturan tidak salah?",
      branches: [
        {
          condition: "Cocok di semua suku yang diketahui",
          outcome: "Hitung suku kosong",
          rule: "Terapkan aturan, lalu cek ke suku pengunci di kanan.",
        },
        {
          condition: "Meleset di satu suku",
          outcome: "Ganti alat atau tambah konstanta koreksi",
          rule: "Coba jumlah dua suku, atau tambahkan `± c`, lalu uji ulang dari awal.",
        },
      ],
    },
  ],
  examBridge: {
    cpnsApplication:
      "Mengamankan soal deret angka (1 sampai 3 larik, Fibonacci, campuran, pecahan) pada TIU numerik SKD CPNS 2026 dalam sekitar 35 detik per soal.",
    bumnApplication: "Langsung teruji pada subtes number series di TKD BUMN.",
    lpdpScoringImpact: "Menunjang soal pengenalan pola dan penalaran aljabar pada TBS LPDP.",
  },
  questions: [
    {
      id: "m35-q1",
      difficulty: "Dasar",
      question: "Suku berikutnya dari deret `4, 6, 10, 16, 24, ...` adalah ...",
      options: ["34", "32", "36", "30"],
      correctAnswer: "34",
      ruleReference: "Alat uji selisih: beda bertingkat",
      explanation: [
        "Selisih `+2, +4, +6, +8` naik 2 tiap langkah (beda bertingkat), jadi selisih berikutnya `+10` dan `24 + 10 = 34`.",
        "```chain",
        "4@n | (+2) | 6@n | (+4) | 10@n | (+6) | 16@n | (+8) | 24@n | (+10) | 34@h",
        "```",
        "Opsi 32 mengulang selisih +8, opsi 30 memakai +6, opsi 36 memakai +12.",
      ].join("\n"),
    },
    {
      id: "m35-q2",
      difficulty: "Dasar",
      question: "Angka berikutnya dari deret `3, 4, 7, 11, 18, 29, ...` adalah ...",
      options: ["47", "40", "58", "43"],
      correctAnswer: "47",
      ruleReference: "Alat uji jumlah dua suku: Fibonacci",
      explanation: [
        "Setiap suku adalah jumlah dua suku sebelumnya: `3 + 4 = 7`, `4 + 7 = 11`, `7 + 11 = 18`, `11 + 18 = 29`. Maka suku berikutnya `18 + 29 = 47`.",
        "```chain",
        "18@n | (+ 29) | 47@h",
        "```",
        "Opsi 40 menambah 11 (suku yang salah), opsi 58 mengalikan 29 × 2.",
      ].join("\n"),
    },
    {
      id: "m35-q3",
      difficulty: "Menengah",
      question: "Dua suku berikutnya dari deret `4, 90, 9, 80, 19, 70, 39, 60, ..., ...` adalah ...",
      options: ["79 dan 50", "78 dan 50", "79 dan 40", "50 dan 79"],
      correctAnswer: "79 dan 50",
      ruleReference: "Pisah larik: 2 larik dengan pola campuran",
      explanation: [
        "Angka kecil dan besar bergantian, jadi pisah 2 larik. Larik ganjil `4, 9, 19, 39` memakai `× 2 + 1`: `39 × 2 + 1 = 79`. Larik genap `90, 80, 70, 60` turun 10: `60 − 10 = 50`.",
        "```chain",
        "4@a | (×2 + 1) | 9@a | (×2 + 1) | 19@a | (×2 + 1) | 39@a | (×2 + 1) | 79@h",
        "90@b | (−10) | 80@b | (−10) | 70@b | (−10) | 60@b | (−10) | 50@h",
        "```",
        "Opsi 78 melupakan koreksi + 1, opsi `50 dan 79` menukar urutan jawaban.",
      ].join("\n"),
    },
    {
      id: "m35-q4",
      difficulty: "Menengah",
      question: "Suku berikutnya dari deret pecahan `1/2, 3/4, 5/8, 7/16, ...` adalah ...",
      options: ["9/32", "9/24", "11/32", "9/20"],
      correctAnswer: "9/32",
      ruleReference: "Pembilang dan penyebut terpisah",
      explanation: [
        "Pisah dua baris. Pembilang `1, 3, 5, 7` naik 2 tiap langkah, jadi berikutnya 9. Penyebut `2, 4, 8, 16` dikali 2 tiap langkah, jadi berikutnya 32.",
        "```board",
        "head: U1 | U2 | U3 | U4 | U5",
        "Pembilang:: 1@a | 3@a | 5@a | 7@a | 9@h",
        "Penyebut:: 2@b | 4@b | 8@b | 16@b | 32@h",
        "```",
        "Opsi 9/24 menambah 8 pada penyebut, opsi 11/32 menambah 4 pada pembilang.",
      ].join("\n"),
    },
    {
      id: "m35-q5",
      difficulty: "Lanjutan",
      question: "Lengkapilah barisan 3 larik berikut: `10, 4, 100, 13, 8, 90, 16, 16, 80, ..., ..., ...`",
      options: ["19, 32, 70", "19, 24, 70", "18, 32, 70", "19, 32, 60"],
      correctAnswer: "19, 32, 70",
      ruleReference: "Pisah larik: 3 larik",
      explanation: [
        "Ada 12 suku dengan pola kembali tiap 3 posisi, jadi pisah 3 larik. Larik 1 `10, 13, 16, 19` naik 3. Larik 2 `4, 8, 16, 32` dikali 2. Larik 3 `100, 90, 80, 70` turun 10.",
        "```board",
        "head: Suku 1 | Suku 2 | Suku 3 | Suku 4",
        "Larik 1:: 10@a | 13@a | 16@a | 19@h",
        "Larik 2:: 4@b | 8@b | 16@b | 32@h",
        "Larik 3:: 100@c | 90@c | 80@c | 70@h",
        "```",
        "Jawaban ditulis sesuai posisi: U10 dari larik 1, U11 dari larik 2, U12 dari larik 3.",
      ].join("\n"),
    },
  ],
  errorSpottingTasks: [
    {
      id: "m35-e1",
      flawLocation: "Menyamakan penyebut pada deret pecahan",
      flawedWork: "Mengubah `1/2, 3/4, 5/8, 7/16` menjadi `8/16, 12/16, 10/16, 7/16`.",
      correctedWork:
        "Biarkan penyebut apa adanya. Baca pembilang `+2` (`1, 3, 5, 7, 9`) dan penyebut `×2` (`2, 4, 8, 16, 32`).",
      reason: "Menyamakan penyebut mengubah pembilang dan menghancurkan pola asli kedua barisan.",
    },
    {
      id: "m35-e2",
      flawLocation: "Menguji aturan hanya pada sebagian suku",
      flawedWork:
        "Melihat `2, 5, 8` lalu menyimpulkan `+3`, sehingga pada `2, 5, 8, 14, 23` suku setelah 23 dijawab `26`.",
      correctedWork:
        "Uji `+3` di semua suku: `8 → 14` selisih `+6`, jadi `+3` gagal. Pakai alat jumlah dua suku (`Un = Un-1 + Un-2 + 1`) dan suku berikutnya `14 + 23 + 1 = 38`.",
      reason: "Aturan sah hanya bila cocok di semua suku yang diketahui, bukan hanya tiga suku pertama.",
    },
  ],
};
