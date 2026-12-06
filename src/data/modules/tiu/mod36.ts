import type { LearningModule } from "../../../types/modules";

const PHASE8_NAME = "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)";

/**
 * Modul 36 ditulis ulang: tujuan, kamus mini, kamus pola, arah baca baris dan kolom,
 * Metode 4 Langkah, empat contoh dengan latihan terbimbing, lalu rangkuman kaidah.
 * Semua aturan, angka, dan kunci diverifikasi dengan skrip Node.
 */
export const MOD_36: LearningModule = {
  id: "mod-36-skd-tiu-matriks-tabel-angka",
  moduleNumber: 36,
  phaseNumber: 8,
  phaseName: PHASE8_NAME,
  track: "skd_walkthrough",
  sourceTryoutLabel: "Tryout SKD Paket 1 (#40) + Pola Tabel 2026",
  tone: "c-sapphire",
  title: "TIU · Matriks Deret 3x3 & Pola Bilangan Tabel",
  subtitle:
    "Fokus khusus pola numerik 2 dimensi: Matriks Angka 3x3 (#40 + variasi kolom) serta Pola Bilangan Tabel multi-kolom kisi-kisi TIU 2026.",
  levelBadge: "Fase 8 · TIU Numerik #3",
  estimatedMinutes: 20,
  linkedExerciseType: "Numerical Matrix",
  tags: ["skd", "tiu", "numerik", "matriks deret", "matriks 3x3", "pola bilangan tabel", "digit satuan"],
  mentalModelIntro: [
    "### Apa yang dibahas modul ini?",
    "Pada soal **matriks angka** dan **tabel angka**, bilangan tersusun dalam kotak berbaris dan berkolom, dengan satu sel kosong bertanda `?`. Angka dalam satu baris (atau satu kolom) dihubungkan oleh **satu aturan hitung yang sama**, dan tugas Anda menemukan aturan itu lalu mengisi `?`.",
    "Modul ini membahas **4 bentuk soal**: matriks 3x3 dengan aturan baris (#40), matriks dengan aturan kolom, tabel kolom `X, Y → Z` dengan kuadrat, dan tabel dengan `?` di kolom tengah.",
    "```steps",
    "title: Peta belajar modul ini (ikuti urutannya)",
    "Kamus mini | Kenali istilah sebelum dipakai",
    "Kamus pola | Bentuk aturan yang sering muncul",
    "Arah baca | Baris atau kolom",
    "Metode 4 Langkah | Satu cara untuk semua soal",
    "4 contoh | Baris, kolom, tabel kuadrat, target tengah",
    "Latihan terbimbing | Anda isi langkah terakhir",
    "Rangkuman | Kaidah utama di akhir",
    "```",
    "Setelah modul ini Anda bisa: **(1)** menerjemahkan baris menjadi bentuk `A, B → C`, **(2)** menguji aturan dari yang ringan ke yang berat, **(3)** memastikan aturan sah dengan mengujinya di semua baris atau kolom lengkap.",
  ].join("\n"),
  goldenRules: [
    "**Tulis dulu, hitung kemudian.** Tulis matriks atau tabel, tandai sel `?` dan arah baca (baris atau kolom) sebelum menebak aturan.",
    "**Uji operator dari yang ringan ke yang berat.** Jumlah dan selisih, lalu kali dan bagi, lalu `k(A ± B)`, lalu `A² ± B`, lalu gabungan `pA + qB`.",
    "**Aturan sah hanya bila cocok di semua baris (atau kolom) lengkap.** Cocok di satu baris saja belum cukup.",
    "**Bila arah baris gagal, putar baca kolom.** Uji kolom dengan alat yang sama pada dua kolom lengkap.",
    "**Bila `?` ada di kolom tengah, cari aturan dari baris lengkap lalu balikkan.** Masukkan nilai yang diketahui, lalu selesaikan persamaan satu variabel.",
    "**Cek paritas atau digit satuan sebagai pagar terakhir.** Cek ini menyingkirkan opsi yang tidak mungkin, tetapi bukan pengganti hitungan.",
  ],
  sections: [
    {
      stepNumber: "01",
      title: "Kamus Mini: Kenali Istilah Sebelum Dipakai",
      explanation: [
        "Setiap istilah di bawah dipakai persis seperti ini di seluruh modul. Satu konsep hanya punya satu nama.",
        "| Istilah | Artinya | Contoh |",
        "|---|---|---|",
        "| **Matriks 3x3** | Kotak angka 3 baris dan 3 kolom. | 9 sel, 1 sel kosong `?` |",
        "| **Sel** | Satu kotak berisi satu angka. | sel baris 2, kolom 3 |",
        "| **Baris** | Deretan sel mendatar, dibaca kiri ke kanan. | `8, 6, 19` |",
        "| **Kolom** | Deretan sel menurun, dibaca atas ke bawah. | `8, 6, 11` |",
        "| **Diagonal** | Deretan sel miring dari pojok ke pojok. | Jarang dipakai di soal SKD, modul ini fokus baris dan kolom. |",
        "| **Aturan baris** | Rumus yang menghubungkan sel-sel satu baris. | `C = 2A + B : 2` |",
        "| **Aturan kolom** | Rumus yang menghubungkan sel-sel satu kolom. | `(atas + tengah) × 2 = bawah` |",
        "| **Kolom hasil** | Kolom (atau sel ujung baris) yang berisi hasil aturan. | `Z` pada tabel `X, Y → Z` |",
        "| **Kolom input** | Kolom yang menjadi bahan aturan. | `X` dan `Y` |",
        "| **Operator** | Operasi hitung yang dipakai aturan: jumlah, selisih, hasil kali, hasil bagi. | `A + B`, `A × B` |",
        "| **Tabel** | Daftar baris pengamatan dengan kolom bernama. | kolom `X, Y, Z` |",
        "| **Paritas** | Genap atau ganjil. | 14 genap, 7 ganjil |",
        "| **Digit satuan** | Angka paling kanan sebuah bilangan. | digit satuan 63 adalah 3 |",
        "```board",
        "title: Matriks 3x3 dengan nama baris dan kolom",
        "head: Kolom 1 | Kolom 2 | Kolom 3",
        "Baris 1:: 8@a | 6@a | 19@b",
        "Baris 2:: 6@a | 20@a | 22@b",
        "Baris 3:: 11@a | 14@a | ?@g",
        "note: Kolom 1 dan 2 adalah input, kolom 3 adalah hasil. Sel kosong ada di baris 3, kolom 3.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Menyebut baris dan kolom bergantian. Baris mendatar, kolom menurun. Salah arah berarti menguji matriks yang berbeda dari yang dimaksud.",
    },
    {
      stepNumber: "02",
      title: "Kamus Pola: Bentuk Aturan yang Sering Muncul",
      explanation: [
        "Satu baris matriks ditulis sebagai `A, B → C` (A dan B bahan, C hasil). Pada tabel dengan tiga kolom input, baris ditulis `A, B, C → hasil`. Aturan yang muncul di SKD hampir selalu berasal dari daftar ini. Uji dari atas ke bawah.",
        "| Urutan uji | Bentuk aturan | Contoh baris | Hasil |",
        "|---|---|---|---|",
        "| 1 | `A + B` atau `A − B` | `5, 4 → 9` | `5 + 4 = 9` |",
        "| 2 | `A × B` atau `A : B` | `6, 4 → 24` | `6 × 4 = 24` |",
        "| 3 | `k(A ± B)` | `3, 5 → 16` | `2 × (3 + 5) = 16` |",
        "| 4 | `A² ± B` | `2, 9 → 13` | `2² + 9 = 13` |",
        "| 5 | `pA + qB` | `8, 6 → 19` | `2 × 8 + 6 : 2 = 19` |",
        "| 6 | `(A : B) × C` | `8, 2, 5 → 20` | `(8 : 2) × 5 = 20` |",
        "```board",
        "title: Tiga baris dibaca sebagai A, B menjadi C",
        "head: A | B | C | Aturan",
        "Contoh 1:: 5@a | 4@a | 9@b | A + B@c",
        "Contoh 2:: 3@a | 5@a | 16@b | 2(A + B)@c",
        "Contoh 3:: 2@a | 9@a | 13@b | A² + B@c",
        "note: Satu soal memakai satu aturan saja. Contoh di atas adalah tiga soal berbeda.",
        "```",
      ].join("\n"),
      formula:
        "Urutan uji: `A ± B` | `A × B, A : B` | `k(A ± B)` | `A² ± B` | `pA + qB`",
      commonPitfall:
        "Langsung menguji `pA + qB` yang rumit. Operator ringan (urutan 1 sampai 4) menyelesaikan sebagian besar soal dan jauh lebih cepat diuji.",
    },
    {
      stepNumber: "03",
      title: "Arah Baca: Baris atau Kolom",
      explanation: [
        "Aturan matriks bisa berlaku **mendatar** (tiap baris, kiri ke kanan) atau **menurun** (tiap kolom, atas ke bawah). Soal tidak memberi tahu arahnya, jadi Anda menguji keduanya, mulai dari baris.",
        "| Arah | Yang dibaca | Aturan sah bila |",
        "|---|---|---|",
        "| **Baris** | Dua sel kiri menghasilkan sel kanan. | Cocok di semua baris lengkap. |",
        "| **Kolom** | Dua sel atas menghasilkan sel bawah. | Cocok di semua kolom lengkap. |",
        "```board",
        "title: Matriks yang sama dibaca dua arah",
        "head: Kolom 1 | Kolom 2 | Kolom 3",
        "Baris 1:: 3@a | 7@a | 6@b",
        "Baris 2:: 5@a | 4@a | 9@b",
        "Baris 3:: 16@c | 22@c | ?@g",
        "note: Arah baris: dua sel kiri (biru tua) menghasilkan sel kanan (biru muda). Arah kolom: dua sel atas menghasilkan sel bawah (garis aksen).",
        "```",
        "**Aturan praktis:** uji arah baris pada Baris 1 dan Baris 2. Bila tidak ada operator yang cocok di keduanya, putar baca kolom dan uji pada Kolom 1 dan Kolom 2.",
      ].join("\n"),
      diagram: {
        kind: "numeric-matrix-3x3",
        title: "Simulator Matriks Angka 3x3: Uji Baris, Kolom & Digit Akhir",
        caption: "Matriks contoh lain (4, 7, 22 / 5, 6, 22 / 8, 9, ?): uji aturan baris 2(A + B), cek arah kolom, lalu uji digit satuan hasil 34.",
      },
      commonPitfall:
        "Terpaku di arah baris walaupun tidak ada operator yang cocok. Bila satu baris cocok tetapi baris lain gagal, itu tanda aturan palsu dan arahnya harus diganti.",
    },
    {
      stepNumber: "04",
      title: "Metode 4 Langkah: Satu Cara untuk Semua Soal",
      explanation: [
        "Empat contoh berikutnya memakai metode yang sama persis. Hafalkan empat langkahnya.",
        "```steps",
        "title: Metode 4 Langkah (target total 40 detik)",
        "Tulis | Tulis matriks atau tabel, tandai sel kosong dan arah",
        "Tebak | Uji operator dari ringan ke berat pada satu baris",
        "Uji semua | Aturan harus cocok di semua baris atau kolom lengkap",
        "Terapkan | Isi sel kosong, cek paritas atau digit satuan",
        "```",
        "| Langkah | Apa yang dilakukan | Pertanyaan pemandu |",
        "|---|---|---|",
        "| 1. Tulis | Sebut baris sebagai `A, B → C`. Tandai sel `?` dan arah baca. | Di mana `?`, dan baris mana yang lengkap? |",
        "| 2. Tebak | Uji operator urutan 1 sampai 5 pada baris lengkap pertama. | Operator mana yang menghasilkan C? |",
        "| 3. Uji semua | Cek tebakan pada baris atau kolom lengkap lainnya. | Cocok di semua yang lengkap? |",
        "| 4. Terapkan | Hitung `?`. Cek paritas atau digit satuan. | Hasil masuk akal? |",
        "```bars",
        "title: Anggaran waktu usulan (detik), total 40",
        "unit: dtk",
        "Tulis | 5 | b",
        "Tebak | 15 | a",
        "Uji semua | 10 | a",
        "Terapkan dan cek | 10 | h",
        "note: Usulan awal, sesuaikan dengan kecepatan Anda. Trik cepat boleh dipakai setelah metode dikuasai, bukan pengganti penjelasan.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Melewati langkah uji semua. Banyak rumus kebetulan cocok di satu baris, dan hanya uji di baris lain yang membongkarnya.",
    },
    {
      stepNumber: "05",
      title: "Contoh 1: Matriks 3x3 dengan Aturan Baris (#40)",
      explanation:
        "Soal resmi #40 memakai aturan baris yang tidak berupa operator tunggal. Jenis soal: **matriks 3x3 dengan sel kosong di baris 3**. Teknik yang dipakai: **uji operator ringan, cari aturan gabungan, uji di semua baris lengkap, cek paritas**.",
      formula:
        "Jenis soal: `Matriks aturan baris` | Teknik: `Ringan → gabungan pA + qB` | Cek akhir: `Semua baris lengkap + paritas`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #40",
          timeTargetSec: 40,
          problem:
            "Perhatikan susunan bilangan pada matriks 3x3 berikut. Tentukan bilangan yang paling tepat untuk menggantikan tanda tanya (?).\n\n[ 8 | 6 | 19 ]\n[ 6 | 20 | 22 ]\n[ 11 | 14 | ? ]",
          options: [
            { id: "A", text: "29", isCorrect: true },
            {
              id: "B",
              text: "25",
              isCorrect: false,
              trapReason:
                "Salah. 25 = 11 + 14 adalah jumlah sederhana. Aturan A + B gagal di Baris 1 karena 8 + 6 = 14, bukan 19.",
            },
            {
              id: "C",
              text: "27",
              isCorrect: false,
              trapReason:
                "Salah. 27 = 22 + 5 muncul bila 14 : 2 salah dihitung 5. Seharusnya 7.",
            },
            {
              id: "D",
              text: "31",
              isCorrect: false,
              trapReason:
                "Salah. 31 = 22 + 9 muncul bila 14 : 2 salah dihitung 9. Nilai ini ganjil sehingga lolos cek paritas, tetapi bukan hasil aturan.",
            },
            {
              id: "E",
              text: "32",
              isCorrect: false,
              trapReason:
                "Salah. 2A genap ditambah B : 2 ganjil menghasilkan bilangan ganjil, jadi hasil benar tidak mungkin genap. 32 = 11 + 14 + 7 menjumlahkan A, B, dan B : 2 sekaligus.",
            },
          ],
          steps: [
            [
              "**Tulis dan beri nama.** Baca tiap baris sebagai `A, B → C`. Sel kosong ada di Baris 3, kolom C. Baris 1 dan Baris 2 lengkap.",
              "```board",
              "head: A | B | C",
              "Baris 1:: 8@a | 6@a | 19@b",
              "Baris 2:: 6@a | 20@a | 22@b",
              "Baris 3:: 11@a | 14@a | ?@g",
              "```",
            ].join("\n"),
            [
              "**Tebak: uji operator ringan di Baris 1.** Karena tidak ada operator tunggal yang menghasilkan 19 dari `8, 6`, aturannya pasti gabungan `pA + qB`.",
              "```board",
              "title: Uji operator ringan pada Baris 1 (target 19)",
              "head: Hasil | Cocok dengan 19?",
              "A + B:: 14@n | ✗@x",
              "A − B:: 2@n | ✗@x",
              "A × B:: 48@n | ✗@x",
              "2(A + B):: 28@n | ✗@x",
              "```",
            ].join("\n"),
            [
              "**Cari p dan q dari dua baris lengkap.** Karena dua baris menghasilkan dua persamaan, nilai p dan q ditentukan tunggal. Coba `p = 2`: `2 × 8 = 16`, sisa `19 − 16 = 3`, dan `3 = 6 : 2`, jadi `q = 1/2`.",
              "```board",
              "title: Dua persamaan untuk p dan q",
              "head: Persamaan | p = 2, q = 1/2",
              "Baris 1:: 8p + 6q = 19@n | 16 + 3 = 19 ✓@b",
              "Baris 2:: 6p + 20q = 22@n | 12 + 10 = 22 ✓@b",
              "note: Hanya pasangan p = 2 dan q = 1/2 yang memenuhi kedua persamaan. Aturannya C = 2A + B : 2.",
              "```",
            ].join("\n"),
            [
              "**Uji semua: bedakan aturan sah dan aturan palsu.** Karena aturan sah harus cocok di semua baris lengkap, bandingkan dengan tebakan palsu `A + B + 5` yang kebetulan cocok di Baris 1.",
              "```board",
              "head: Baris 1 | Baris 2 | Status",
              "C = 2A + B : 2:: 19 ✓@b | 22 ✓@b | Sah@h",
              "C = A + B + 5:: 19 ✓@b | 31 ✗@x | Palsu@x",
              "note: Aturan palsu gagal di Baris 2 karena 6 + 20 + 5 = 31, bukan 22.",
              "```",
            ].join("\n"),
            [
              "**Terapkan di Baris 3.** Karena aturan sah, `C = 2 × 11 + 14 : 2 = 22 + 7 = 29`.",
              "```chain",
              "11@a | (× 2) | 22@b | (+ 14 : 2) | 29@h",
              "```",
            ].join("\n"),
            [
              "**Cek paritas.** Karena `2 × 11 = 22` genap dan `14 : 2 = 7` ganjil, jumlahnya ganjil. Opsi genap 32 gugur, tetapi opsi ganjil 25, 27, 29, dan 31 tetap harus dibedakan lewat hitungan di atas.",
            ].join("\n"),
          ],
          answer: "`Opsi A` (29)",
          shortcutNote:
            "Cek paritas hanya menyingkirkan satu opsi (32). Karena `A + B` gagal di Baris 1, jangan berhenti pada jumlah 25: gabungan `2A + B : 2` adalah satu-satunya yang cocok di kedua baris.",
        },
      ],
      commonPitfall:
        "Aturan palsu `A + B + 5` cocok di Baris 1 (`8 + 6 + 5 = 19`) tetapi gagal di Baris 2. Hanya uji di Baris 2 yang membongkarnya.",
      guided: {
        prompt: [
          "**Soal mini (jenis: aturan baris).** Matriks: Baris 1 `(4, 3 → 14)`, Baris 2 `(5, 2 → 12)`, Baris 3 `(6, 4 → ?)`.",
          "```board",
          "title: Sudah dikerjakan: uji Baris 1",
          "head: Hasil | Cocok dengan 14?",
          "A + B:: 7@n | ✗@x",
          "A × B:: 12@n | ✗ (kurang 2)@x",
          "```",
          "**Giliran Anda:** coba `A × B + 2`, uji di Baris 2, lalu terapkan ke Baris 3.",
        ].join("\n"),
        reveal: [
          "Baris 1: `4 × 3 + 2 = 14` ✓. Baris 2: `5 × 2 + 2 = 12` ✓. Aturan `C = A × B + 2` sah.",
          "```chain",
          "6@a | (× 4) | 24@b | (+ 2) | 26@h",
          "```",
          "**Jawaban: 26.**",
        ].join("\n"),
      },
    },
    {
      stepNumber: "06",
      title: "Contoh 2: Matriks 3x3 dengan Aturan Kolom",
      explanation:
        "Pada soal ini aturan baris gagal, dan aturannya ada di arah **kolom**. Jenis soal: **matriks 3x3 dengan sel kosong di baris 3**. Teknik yang dipakai: **uji baris, putar baca kolom, uji kolom, terapkan**.",
      formula:
        "Jenis soal: `Matriks aturan kolom` | Teknik: `Uji baris, lalu putar kolom` | Cek akhir: `Dua kolom lengkap`",
      examples: [
        {
          sourceBadge: "Latihan Pola Kolom · SKD 2026",
          timeTargetSec: 40,
          problem:
            "Perhatikan matriks angka 3x3 berikut dengan saksama. Tentukan bilangan paling tepat untuk menggantikan tanda tanya (?) menggunakan aturan kolom yang konsisten!\n\n[ 3 | 7 | 6 ]\n[ 5 | 4 | 9 ]\n[ 16 | 22 | ? ]",
          options: [
            {
              id: "A",
              text: "24",
              isCorrect: false,
              trapReason:
                "Salah. 24 = 12 × 2 muncul bila jumlah kolom 3 (6 + 9) salah dihitung 12. Seharusnya 15.",
            },
            {
              id: "B",
              text: "28",
              isCorrect: false,
              trapReason:
                "Salah. 28 = 22 + 6 meneruskan selisih mendatar 16 ke 22. Ini membaca baris 3 sebagai deret, padahal aturannya ada di kolom.",
            },
            { id: "C", text: "30", isCorrect: true },
            {
              id: "D",
              text: "32",
              isCorrect: false,
              trapReason:
                "Salah. 32 = 16 × 2 muncul bila jumlah kolom 3 (6 + 9) salah dihitung 16. Seharusnya 15.",
            },
            {
              id: "E",
              text: "36",
              isCorrect: false,
              trapReason:
                "Salah. 36 = 6 × 6 hanya memakai sel 6 dan melupakan sel 9 pada kolom yang sama.",
            },
          ],
          steps: [
            [
              "**Tulis dan beri nama.** Sel kosong ada di Baris 3, Kolom 3. Baris 1 dan 2 lengkap, dan Kolom 1 dan 2 lengkap.",
              "```board",
              "head: Kolom 1 | Kolom 2 | Kolom 3",
              "Baris 1:: 3@a | 7@a | 6@a",
              "Baris 2:: 5@a | 4@a | 9@a",
              "Baris 3:: 16@c | 22@c | ?@g",
              "```",
            ].join("\n"),
            [
              "**Uji arah baris.** Karena aturan sah harus cocok di Baris 1 dan Baris 2 sekaligus, operator ringan diuji di keduanya.",
              "```board",
              "title: Uji operator ringan (A, B menuju C)",
              "head: Baris 1 (3, 7 → 6) | Baris 2 (5, 4 → 9) | Status",
              "A + B:: 10 ✗@x | 9 ✓@b | Gagal@x",
              "A − B:: −4 ✗@x | 1 ✗@x | Gagal@x",
              "A × B:: 21 ✗@x | 20 ✗@x | Gagal@x",
              "B − A:: 4 ✗@x | −1 ✗@x | Gagal@x",
              "note: A + B cocok di Baris 2 tetapi gagal di Baris 1, jadi bukan aturan. Tidak ada operator yang cocok di kedua baris, maka putar baca kolom.",
              "```",
            ].join("\n"),
            [
              "**Putar baca kolom.** Karena kolom dibaca atas ke bawah, bentuknya `atas, tengah → bawah`. Pada Kolom 1, `3 + 5 = 8` dan `16 = 8 × 2`. Pada Kolom 2, `7 + 4 = 11` dan `22 = 11 × 2`. Aturannya cocok di kedua kolom lengkap: `bawah = (atas + tengah) × 2`.",
              "```board",
              "head: atas | tengah | jumlah | bawah",
              "Kolom 1:: 3@a | 5@a | 8@b | 16 = 8 × 2@h",
              "Kolom 2:: 7@a | 4@a | 11@b | 22 = 11 × 2@h",
              "```",
            ].join("\n"),
            [
              "**Terapkan di Kolom 3.** Karena aturan sah, `(6 + 9) × 2 = 15 × 2 = 30`.",
              "```chain",
              "6@a | (+ 9) | 15@b | (× 2) | 30@h",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi C` (30)",
          shortcutNote:
            "Baris paling bawah (16, 22) genap dan jauh lebih besar dari dua baris di atasnya. Itu isyarat kelipatan dari jumlah kolom: cukup hitung `6 + 9`, lalu kali 2.",
        },
      ],
      commonPitfall:
        "Aturan `A + B` cocok di Baris 2 (`5 + 4 = 9`) sehingga terasa benar, padahal gagal di Baris 1. Dan membaca baris 3 sebagai deret (`16, 22, 28`) adalah jebakan opsi B.",
      guided: {
        prompt: [
          "**Soal mini (jenis: aturan kolom).** Matriks: Baris 1 `(2, 3, 5)`, Baris 2 `(4, 1, 2)`, Baris 3 `(18, 12, ?)`.",
          "```board",
          "title: Sudah dikerjakan: uji arah baris",
          "head: Baris 1 (2, 3 → 5) | Baris 2 (4, 1 → 2) | Status",
          "A + B:: 5 ✓@b | 5 ✗@x | Gagal@x",
          "```",
          "**Giliran Anda:** putar baca kolom. Cari hubungan `atas, tengah → bawah` pada Kolom 1 dan Kolom 2, lalu isi Kolom 3.",
        ].join("\n"),
        reveal: [
          "Kolom 1: `2 + 4 = 6` dan `18 = 6 × 3`. Kolom 2: `3 + 1 = 4` dan `12 = 4 × 3`. Aturan `bawah = (atas + tengah) × 3`.",
          "```chain",
          "5@a | (+ 2) | 7@b | (× 3) | 21@h",
          "```",
          "**Jawaban: 21.**",
        ].join("\n"),
      },
    },
    {
      stepNumber: "07",
      title: "Contoh 3: Tabel X, Y menuju Z dengan Kuadrat",
      explanation:
        "Pada **tabel**, tiap baris adalah satu pengamatan dengan kolom input `X, Y` dan kolom hasil `Z`. Jenis soal: **tabel dengan hasil melonjak, sel kosong di kolom hasil**. Teknik yang dipakai: **kurangkan kuadrat, lihat sisanya, cocokkan dengan kolom lain**. Soal ini memberi tiga baris lengkap supaya aturannya terkunci tunggal.",
      formula:
        "Jenis soal: `Tabel X, Y menuju Z` | Teknik: `Kurangkan X² lalu lihat sisa` | Cek akhir: `Semua baris lengkap`",
      examples: [
        {
          sourceBadge: "Latihan SKD 2026 · Pola Bilangan Tabel 3-Kolom",
          timeTargetSec: 40,
          problem:
            "Perhatikan hubungan bilangan antar-kolom pada tabel berikut:\n- Baris 1: X = 4, Y = 3 → Z = 22\n- Baris 2: X = 5, Y = 6 → Z = 37\n- Baris 3: X = 3, Y = 5 → Z = 19\n- Baris 4: X = 6, Y = 2 → Z = ?\nBilangan yang paling tepat mengisi tanda tanya (?) pada Baris 4 adalah ...",
          options: [
            {
              id: "A",
              text: "36",
              isCorrect: false,
              trapReason:
                "Salah. 36 = 6² hanya memakai X dan mengabaikan Y. Pada Baris 1, aturan ini menghasilkan 16, bukan 22.",
            },
            {
              id: "B",
              text: "38",
              isCorrect: false,
              trapReason:
                "Salah. 38 = 6² + 2 memakai aturan X² + Y. Pada Baris 1, aturan ini menghasilkan 19, bukan 22.",
            },
            { id: "C", text: "40", isCorrect: true },
            {
              id: "D",
              text: "44",
              isCorrect: false,
              trapReason:
                "Salah. 44 = 6² + 4 × 2 memakai aturan X² + 4Y. Pada Baris 1, aturan ini menghasilkan 28, bukan 22.",
            },
            {
              id: "E",
              text: "48",
              isCorrect: false,
              trapReason:
                "Salah. 48 = 6² + 6 × 2 memakai aturan X² + X × Y. Pada Baris 1, aturan ini menghasilkan 28, bukan 22.",
            },
          ],
          steps: [
            [
              "**Tulis tabel.** Kolom input `X, Y`, kolom hasil `Z`. Tiga baris lengkap, `?` ada di kolom hasil Baris 4.",
              "```board",
              "head: X | Y | Z",
              "Baris 1:: 4@a | 3@a | 22@b",
              "Baris 2:: 5@a | 6@a | 37@b",
              "Baris 3:: 3@a | 5@a | 19@b",
              "Baris 4:: 6@a | 2@a | ?@g",
              "```",
            ].join("\n"),
            [
              "**Tebak: uji operator ringan.** Karena `X + Y` dan `X × Y` jauh dari Z di tiga baris, keduanya gagal. Z selalu sedikit di atas `X²`, jadi kurangkan `X²` dan lihat sisanya.",
              "```board",
              "title: Operator ringan dan sisa Z − X²",
              "head: Baris 1 | Baris 2 | Baris 3",
              "Z (diketahui):: 22@n | 37@n | 19@n",
              "X + Y:: 7 ✗@x | 11 ✗@x | 8 ✗@x",
              "X × Y:: 12 ✗@x | 30 ✗@x | 15 ✗@x",
              "X²:: 16@a | 25@a | 9@a",
              "Z − X² (sisa):: 6@h | 12@h | 10@h",
              "```",
            ].join("\n"),
            [
              "**Cocokkan sisa dengan kolom lain.** Karena sisa `6, 12, 10` selalu dua kali `Y` (`3, 6, 5`), aturannya `Z = X² + 2Y`.",
              "```board",
              "head: Y | 2Y | Sisa Z − X² | Cocok?",
              "Baris 1:: 3@a | 6@b | 6@b | ✓@h",
              "Baris 2:: 6@a | 12@b | 12@b | ✓@h",
              "Baris 3:: 5@a | 10@b | 10@b | ✓@h",
              "```",
            ].join("\n"),
            [
              "**Terapkan di Baris 4.** Karena aturan cocok di tiga baris lengkap, `Z = 6² + 2 × 2 = 36 + 4 = 40`.",
              "```chain",
              "6² = 36@a | (+ 2 × 2) | 40@h",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi C` (40)",
          shortcutNote:
            "Sisa `Z − X²` selalu genap (6, 12, 10), dan tepat sama dengan 2 kali Y. Begitu sisa pada satu baris terlihat kelipatan Y, langsung uji di baris lain.",
        },
      ],
      commonPitfall:
        "Menyambung selisih kolom Z secara vertikal (22, 37, 19) tanpa melihat hubungannya dengan X dan Y. Z bukan deret, tetapi hasil dari aturan yang memakai X dan Y.",
      guided: {
        prompt: [
          "**Soal mini (jenis: tabel kuadrat).** Tabel: `(X=2, Y=5 → Z=9)`, `(X=3, Y=1 → Z=10)`, `(X=4, Y=3 → Z=19)`, `(X=5, Y=4 → Z=?)`.",
          "```board",
          "title: Sudah dikerjakan: Baris 1",
          "head: X² | Sisa Z − X²",
          "Baris 1:: 4@a | 5@b",
          "```",
          "**Giliran Anda:** hitung sisa `Z − X²` untuk Baris 2 dan 3, bandingkan dengan Y, lalu isi Baris 4.",
        ].join("\n"),
        reveal: [
          "Sisa: Baris 2 `10 − 9 = 1`, Baris 3 `19 − 16 = 3`. Sisa selalu sama dengan Y (5, 1, 3), jadi `Z = X² + Y`.",
          "```chain",
          "5² = 25@a | (+ 4) | 29@h",
          "```",
          "**Jawaban: 29.**",
        ].join("\n"),
      },
    },
    {
      stepNumber: "08",
      title: "Contoh 4: Tabel dengan Tanda Tanya di Kolom Tengah",
      explanation:
        "Kadang `?` bukan di kolom hasil, melainkan di **kolom input tengah**. Jenis soal: **tabel tiga kolom input dan satu kolom hasil**. Teknik yang dipakai: **cari aturan dari baris lengkap, lalu balikkan jadi persamaan satu variabel**.",
      formula:
        "Jenis soal: `Target kolom tengah` | Teknik: `Aturan dari baris lengkap` | Cek akhir: `Balikkan persamaan`",
      examples: [
        {
          sourceBadge: "Latihan SKD 2026 · Pola Bilangan Tabel Multibaris",
          timeTargetSec: 40,
          problem:
            "Amati pola operasi bilangan pada keempat kolom tabel berikut:\n- Baris 1: P = 8, Q = 2, R = 5 → Hasil = 20\n- Baris 2: P = 12, Q = 4, R = 7 → Hasil = 21\n- Baris 3: P = 6, Q = 3, R = 4 → Hasil = 8\n- Baris 4: P = 18, Q = 3, R = ? → Hasil = 54\nNilai bilangan yang menggantikan (?) pada kolom R adalah ...",
          options: [
            {
              id: "A",
              text: "6",
              isCorrect: false,
              trapReason:
                "Salah. 6 = 18 : 3 adalah hasil langkah antara P : Q. Itu belum nilai R, karena masih harus dikalikan R.",
            },
            {
              id: "B",
              text: "7",
              isCorrect: false,
              trapReason:
                "Salah. 7 adalah nilai R pada Baris 2 yang disalin. R tidak berdiri sebagai deret sendiri.",
            },
            { id: "C", text: "9", isCorrect: true },
            {
              id: "D",
              text: "18",
              isCorrect: false,
              trapReason:
                "Salah. 18 adalah nilai P pada Baris 4 yang disalin ke kolom R.",
            },
            {
              id: "E",
              text: "51",
              isCorrect: false,
              trapReason:
                "Salah. 51 = 54 − 3 mengurangkan Q dari hasil. Aturannya memakai pembagian dan perkalian, bukan pengurangan.",
            },
          ],
          steps: [
            [
              "**Tulis tabel dan tandai target.** Karena `?` ada di kolom input R (bukan kolom hasil), aturan dicari dari tiga baris lengkap, lalu dibalikkan.",
              "```board",
              "head: P | Q | R | Hasil",
              "Baris 1:: 8@a | 2@a | 5@a | 20@b",
              "Baris 2:: 12@a | 4@a | 7@a | 21@b",
              "Baris 3:: 6@a | 3@a | 4@a | 8@b",
              "Baris 4:: 18@a | 3@a | ?@g | 54@b",
              "```",
            ].join("\n"),
            [
              "**Tebak dari isyarat.** Karena P selalu kelipatan bulat Q (`8 : 2`, `12 : 4`, `6 : 3`), uji `P : Q` lebih dulu, lalu hubungkan dengan R dan Hasil.",
              "```board",
              "title: P : Q dikali R dibanding Hasil",
              "head: P : Q | R | P : Q × R | Hasil",
              "Baris 1:: 4@a | 5@a | 20@b | 20 ✓@h",
              "Baris 2:: 3@a | 7@a | 21@b | 21 ✓@h",
              "Baris 3:: 2@a | 4@a | 8@b | 8 ✓@h",
              "```",
            ].join("\n"),
            [
              "**Balikkan di Baris 4.** Karena `(P : Q) × R` sama dengan Hasil di ketiga baris lengkap, aturan `Hasil = (P : Q) × R` sah. Karena `P : Q = 18 : 3 = 6`, persamaannya `6 × R = 54`. Karena kali 6 dibalik menjadi bagi 6, `R = 54 : 6 = 9`.",
              "```chain",
              "54@b | (: 6) | 9@h",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi C` (9)",
          shortcutNote:
            "Begitu P kelipatan bulat Q, langsung uji `P : Q`. Pada Baris 4, `18 : 3 = 6`, lalu `54 : 6 = 9`.",
        },
      ],
      commonPitfall:
        "Berhenti setelah `P : Q = 6` dan memilih 6 sebagai R (opsi A), padahal 6 baru langkah antara. Dan menyalin R dari baris lain (opsi B) tanpa memakai kolom Hasil.",
      guided: {
        prompt: [
          "**Soal mini (jenis: target tengah).** Tabel `(P, Q, R → Hasil)`: `(12, 3, 2 → 8)`, `(20, 5, 3 → 12)`, `(30, 6, ? → 25)`.",
          "```board",
          "title: Sudah dikerjakan: aturan dan uji Baris 1",
          "head: P : Q | R | P : Q × R | Hasil",
          "Baris 1:: 4@a | 2@a | 8@b | 8 ✓@h",
          "```",
          "**Giliran Anda:** uji `(P : Q) × R` di Baris 2, lalu balikkan persamaan di Baris 3 untuk mencari R.",
        ].join("\n"),
        reveal: [
          "Baris 2: `20 : 5 = 4` dan `4 × 3 = 12` ✓. Baris 3: `30 : 6 = 5`, jadi `5 × R = 25` dan `R = 25 : 5 = 5`.",
          "```chain",
          "25@b | (: 5) | 5@h",
          "```",
          "**Jawaban: R = 5.**",
        ].join("\n"),
      },
    },
  ],
  strategyLadder: {
    basicLabel: "Cara Uji Acak",
    basic: "Coba tambah, kurang, kali pada angka baris pertama tanpa urutan tetap.",
    standardLabel: "Metode 4 Langkah",
    standard:
      "Tulis, tebak dari operator ringan ke berat, uji di semua baris atau kolom lengkap, lalu terapkan. Cek paritas sebagai pagar terakhir.",
    shortcutLabel: "Trik 20 Detik",
    shortcut:
      "Kenali isyarat: kolom ujung genap dan jauh lebih besar menunjuk `k(A ± B)`, hasil melonjak menunjuk kuadrat, kolom kelipatan bulat menunjuk pembagian.",
    analysis:
      "Memisahkan matriks dan tabel ke modul fokus melatih mata menangkap isyarat pembagian atau kuadrat sejak detik kelima.",
  },
  decisionTree: [
    {
      step: "Baca Isyarat Angka",
      question: "Ciri numerik mana yang paling menonjol di baris lengkap?",
      branches: [
        {
          condition: "Satu angka selalu kelipatan bulat angka lain",
          outcome: "Uji pembagian `A : B`",
          rule: "Kalikan atau tambahkan hasil bagi dengan sel lain untuk mencocokkan hasil.",
        },
        {
          condition: "Hasil melonjak jauh lebih besar dari input",
          outcome: "Uji kuadrat atau kali",
          rule: "Kurangi hasil dengan `X²` atau `X × Y` pada baris lengkap, lihat sisanya.",
        },
        {
          condition: "Kolom ujung genap dan besar",
          outcome: "Uji `k(A ± B)`",
          rule: "Bagi hasil dengan jumlah atau selisih dua input, lihat apakah hasil bagi tetap.",
        },
      ],
    },
    {
      step: "Pilih Arah dan Lokasi Target",
      question: "Apakah arah baris berhasil, dan di mana `?` berada?",
      branches: [
        {
          condition: "Baris 1 dan 2 tidak punya aturan yang sama",
          outcome: "Putar baca kolom",
          rule: "Uji aturan pada dua kolom lengkap, lalu terapkan ke kolom yang berisi `?`.",
        },
        {
          condition: "`?` berada di kolom tengah (bukan hasil)",
          outcome: "Balikkan jadi persamaan satu variabel",
          rule: "Masukkan nilai yang diketahui pada baris target, lalu selesaikan variabel yang hilang.",
        },
      ],
    },
  ],
  examBridge: {
    cpnsApplication:
      "Menjawab tepat soal matriks deret dan pola bilangan tabel pada SKD TIU numerik 2026 dalam sekitar 40 detik per soal.",
    bumnApplication: "Muncul serupa pada numerical matrix dan table pattern di TKD BUMN.",
    lpdpScoringImpact: "Mengakselerasi penemuan relasi fungsi pada TBS kuantitatif LPDP.",
  },
  questions: [
    {
      id: "m36-q1",
      difficulty: "Dasar",
      question:
        "Matriks 3x3: Baris 1 `(3, 5 → 16)` dan Baris 2 `(4, 6 → 20)`. Jika Baris 3 adalah `(7, 8 → ?)`, bilangan pengganti `?` adalah ...",
      options: ["30", "28", "32", "26"],
      correctAnswer: "30",
      ruleReference: "Aturan baris: k(A + B)",
      explanation: [
        "Jumlah kedua sel: `3 + 5 = 8` dan `4 + 6 = 10`. Karena `16 = 8 × 2` dan `20 = 10 × 2`, aturannya `2(A + B)`, cocok di kedua baris lengkap.",
        "```chain",
        "7@a | (+ 8) | 15@b | (× 2) | 30@h",
        "```",
      ].join("\n"),
    },
    {
      id: "m36-q2",
      difficulty: "Dasar",
      question:
        "Tabel `(X, Y → Z)`: `(2, 9 → 13)`, `(3, 7 → 16)`, `(5, 1 → 26)`, `(4, 11 → ?)`. Nilai `?` adalah ...",
      options: ["27", "25", "29", "23"],
      correctAnswer: "27",
      ruleReference: "Tabel kuadrat: X² + Y",
      explanation: [
        "Kurangkan `X²`: `13 − 4 = 9`, `16 − 9 = 7`, `26 − 25 = 1`. Sisanya selalu sama dengan Y (9, 7, 1), jadi `Z = X² + Y`.",
        "```chain",
        "4² = 16@a | (+ 11) | 27@h",
        "```",
        "Opsi 25, 29, dan 23 muncul bila Y diganti nilai dari baris lain (9, 13, atau 7).",
      ].join("\n"),
    },
    {
      id: "m36-q3",
      difficulty: "Menengah",
      question:
        "Tabel `(P, Q, R → Hasil)`: `(20, 4, 3 → 15)`, `(24, 6, 4 → 16)`, `(36, 9, 5 → 20)`, `(35, 5, ? → 28)`. Nilai `?` adalah ...",
      options: ["4", "5", "7", "3"],
      correctAnswer: "4",
      ruleReference: "Target tengah: (P : Q) × R",
      explanation: [
        "Karena `20 : 4 = 5` dan `5 × 3 = 15`, `24 : 6 = 4` dan `4 × 4 = 16`, `36 : 9 = 4` dan `4 × 5 = 20`, aturannya `(P : Q) × R = Hasil`. Pada baris target, `35 : 5 = 7`, jadi `7 × R = 28`.",
        "```chain",
        "28@b | (: 7) | 4@h",
        "```",
        "Opsi 7 adalah hasil langkah antara `P : Q`, bukan R.",
      ].join("\n"),
    },
    {
      id: "m36-q4",
      difficulty: "Menengah",
      question:
        "Matriks 3x3: Baris 1 `(5, 6, 7)`, Baris 2 `(4, 10, 2)`, Baris 3 `(21, 26, ?)`. Dengan aturan kolom `bawah = atas² − tengah`, nilai `?` adalah ...",
      options: ["47", "51", "45", "25"],
      correctAnswer: "47",
      ruleReference: "Aturan kolom: kuadrat dikurangi sel tengah",
      explanation: [
        "Uji aturan pada kolom lengkap. Kolom 1: `5² − 4 = 21` ✓. Kolom 2: `6² − 10 = 26` ✓. Kolom 3 (`atas = 7`, `tengah = 2`): `7² − 2 = 47`.",
        "```board",
        "head: atas | tengah | bawah",
        "Kolom 1:: 5@a | 4@a | 25 − 4 = 21@b",
        "Kolom 2:: 6@a | 10@a | 36 − 10 = 26@b",
        "Kolom 3:: 7@a | 2@a | 49 − 2 = 47@h",
        "```",
        "Opsi 51 memakai `+` bukan `−`, opsi 45 memakai `7² − 2²`, opsi 25 memakai `(7 − 2)²`. Ketiganya gagal di Kolom 1.",
      ].join("\n"),
    },
    {
      id: "m36-q5",
      difficulty: "Lanjutan",
      question:
        "Tabel `(A, B, C → Hasil)`: `(6, 4, 5 → 19)`, `(7, 3, 8 → 13)`, `(9, 5, 12 → 33)`, `(8, ?, 10 → 30)`. Nilai `?` pada kolom B adalah ...",
      options: ["5", "4", "6", "3"],
      correctAnswer: "5",
      ruleReference: "Target tengah: A × B − C",
      explanation: [
        "Uji `A × B − C`: `6 × 4 − 5 = 19`, `7 × 3 − 8 = 13`, `9 × 5 − 12 = 33`, cocok di tiga baris lengkap. Pada baris target: `8 × B − 10 = 30`, jadi `8 × B = 40`.",
        "```chain",
        "30@b | (+ 10) | 40@a | (: 8) | 5@h",
        "```",
        "Cek paritas: `8 × 5 = 40` genap dan 10 genap, sehingga hasil 30 genap. Cocok.",
      ].join("\n"),
    },
  ],
  errorSpottingTasks: [
    {
      id: "m36-e1",
      flawLocation: "Hanya memverifikasi pola pada satu baris",
      flawedWork:
        "Melihat Baris 1 `(4, 7 → 22)` lalu mengira rumusnya `4 × 5 + 2 = 22`, tanpa mengecek Baris 2 `(5, 6 → 22)`.",
      correctedWork:
        "Uji ke Baris 2: `5 × 5 + 2 = 27`, bukan 22, jadi rumus gagal. Ganti ke `2(A + B)`: `2(4 + 7) = 22` dan `2(5 + 6) = 22`, cocok di kedua baris.",
      reason:
        "Banyak rumus kebetulan cocok di satu baris. Aturan sah wajib cocok di semua baris atau kolom lengkap.",
    },
    {
      id: "m36-e2",
      flawLocation: "Berhenti di langkah antara pada target kolom tengah",
      flawedWork:
        "Pada tabel dengan aturan `(P : Q) × R = Hasil`, baris target `(18, 3, ? → 54)` dihitung `18 : 3 = 6`, lalu 6 dipilih sebagai R.",
      correctedWork: "`18 : 3 = 6` baru langkah antara. Persamaannya `6 × R = 54`, jadi `R = 54 : 6 = 9`.",
      reason:
        "Nilai antara P : Q belum R. Setelah aturan ditemukan, masukkan nilai yang diketahui ke persamaan lalu selesaikan variabel yang hilang.",
    },
  ],
};
