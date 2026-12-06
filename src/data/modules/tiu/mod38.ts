import type { LearningModule, ModuleExampleOption } from "../../../types/modules";

const PHASE8_NAME = "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)";

type DsKey = "A" | "B" | "C" | "D" | "E";

/** Lima pilihan baku soal Kecukupan Data, dipakai sama persis di semua contoh. */
const DS_TEXT: Record<DsKey, string> = {
  A: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
  B: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
  C: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
  D: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA juga sudah cukup.",
  E: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan yang diberikan.",
};

/** Versi singkat kelima pilihan baku, dipakai pada soal latihan. */
const SHORT: Record<DsKey, string> = {
  A: "Pernyataan (1) SAJA cukup, pernyataan (2) SAJA tidak cukup",
  B: "Pernyataan (2) SAJA cukup, pernyataan (1) SAJA tidak cukup",
  C: "DUA pernyataan BERSAMA-SAMA cukup, satu pernyataan saja tidak cukup",
  D: "Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA juga cukup",
  E: "Pernyataan (1) dan (2) tidak cukup",
};

/** Menyusun lima opsi A sampai E; `why` berisi alasan penuh untuk tiap pengecoh. */
const dsOptions = (
  correct: DsKey,
  why: Partial<Record<DsKey, string>>,
): ModuleExampleOption[] =>
  (Object.keys(DS_TEXT) as DsKey[]).map((id) => ({
    id,
    text: DS_TEXT[id],
    isCorrect: id === correct,
    ...(id === correct ? {} : { trapReason: why[id] as string }),
  }));

/**
 * Modul 38 ditulis ulang mengikuti Audit Modul 32 (6 Des 2026): tujuan, kamus mini,
 * kamus frasa, dua jenis pertanyaan, Metode 5 Langkah dengan tabel kunci A sampai E,
 * empat contoh, latihan terbimbing, lalu rangkuman kaidah. Semua kunci diverifikasi
 * dengan skrip Node.
 */
export const MOD_38: LearningModule = {
  id: "mod-38-skd-tiu-kecukupan-data",
  moduleNumber: 38,
  phaseNumber: 8,
  phaseName: PHASE8_NAME,
  track: "skd_walkthrough",
  sourceTryoutLabel: "Tryout SKD Paket 1 (#48) + Kecukupan Data 3 Ranah 2026",
  tone: "c-sapphire",
  title: "TIU · Kecukupan Data (Aljabar, Bilangan & Cerita)",
  subtitle:
    "Fokus subtes primadona SKD 2026 (#48 + 3 ranah lengkap): alur eliminasi A-E untuk Kecukupan Data Aljabar, Teori Bilangan, dan Soal Cerita.",
  levelBadge: "Fase 8 · TIU Numerik #5",
  estimatedMinutes: 22,
  linkedExerciseType: "TIU Perbandingan Kuantitatif",
  tags: ["skd", "tiu", "numerik", "kecukupan data", "data sufficiency", "aljabar", "bilangan"],
  mentalModelIntro: [
    "### Apa yang dibahas modul ini?",
    "Soal **kecukupan data** tidak meminta jawaban akhir. Soal ini meminta Anda memutuskan **apakah informasi yang diberikan cukup** untuk menjawab sebuah pertanyaan. Ada satu pertanyaan, dua pernyataan **(1)** dan **(2)**, dan lima pilihan baku A sampai E.",
    "Modul ini membahas **dua jenis pertanyaan** (mencari nilai dan Ya/Tidak) pada **tiga ranah**: bilangan dan paritas (#48 serta kelipatan), aljabar, dan soal cerita.",
    "```steps",
    "title: Peta belajar modul ini (ikuti urutannya)",
    "Kamus mini | Kenali istilah sebelum dipakai",
    "Kamus frasa | Dua jenis pertanyaan dan lima pilihan baku",
    "Arti cukup | Satu jawaban pasti, termasuk pasti Tidak",
    "Metode 5 Langkah | Tabel kunci A sampai E",
    "4 contoh | Paritas, aljabar, kelipatan, soal cerita",
    "Latihan terbimbing | Anda isi langkah terakhir",
    "Rangkuman | Kaidah utama di akhir",
    "```",
    "Setelah modul ini Anda bisa: **(1)** menentukan jenis pertanyaan, **(2)** menguji tiap pernyataan sendirian tanpa kebocoran ingatan, **(3)** memilih A sampai E dari tabel kunci.",
  ].join("\n"),
  goldenRules: [
    "**Tulis pertanyaan inti dulu:** mencari nilai tunggal, atau Ya/Tidak. Dari sinilah ukuran cukup ditentukan.",
    "**Uji (1) sendirian dengan (2) ditutup, lalu reset total** dan uji (2) sendirian. Menggabungkan sejak awal membuat C terpilih padahal A atau B cukup.",
    "**Cukup berarti satu jawaban pasti:** satu nilai, atau pasti Ya, atau pasti Tidak. Pasti Tidak tetap cukup.",
    "**Cari penyangkal.** Satu contoh Ya dan satu contoh Tidak yang sama-sama memenuhi pernyataan membuktikan pernyataan itu tidak cukup.",
    "**Gabungkan hanya bila keduanya gagal sendiri.** Jika setelah digabung jawabannya masih ganda, kuncinya E.",
    "**Pada soal cerita, tulis rumus target dulu**, lalu cek apakah pernyataan menyediakan bagian yang dibutuhkan (mis. jumlah kecepatan), bukan nilai tiap besaran.",
  ],
  sections: [
    {
      stepNumber: "01",
      title: "Kamus Mini: Kenali Istilah Sebelum Dipakai",
      explanation: [
        "Setiap istilah di bawah dipakai persis seperti ini di seluruh modul. Satu konsep hanya punya satu nama.",
        "| Istilah | Artinya | Contoh |",
        "|---|---|---|",
        "| **Pertanyaan inti** | Hal yang harus dijawab, ditulis ulang dalam satu kalimat pendek. | Apakah n genap? |",
        "| **Pernyataan (1) dan (2)** | Dua keterangan tambahan. Masing-masing diuji sendiri lebih dulu. | (1) `3n + 5` ganjil |",
        "| **Cukup** | Informasi menghasilkan satu jawaban pasti. | `x = 5` saja |",
        "| **Tidak cukup** | Informasi masih menyisakan dua jawaban atau lebih. | `x = 2` atau `x = 5` |",
        "| **Jawaban tunggal** | Satu nilai pasti, atau pasti Ya, atau pasti Tidak. | n selalu genap: pasti Ya |",
        "| **Uji sendirian** | Menilai satu pernyataan dengan pernyataan lain ditutup. | Tutup (2), nilai (1) |",
        "| **Reset** | Membuang semua hasil dari pernyataan sebelumnya sebelum menguji yang berikutnya. | Lupakan `n = 4` dari (1) |",
        "| **Gabung** | Memakai (1) dan (2) sekaligus. Hanya dipakai bila keduanya gagal sendiri. | `x` dari {2, 5} dan `x > 3` |",
        "| **Penyangkal** | Contoh yang memenuhi pernyataan tetapi memberi jawaban berlawanan dari contoh lain. | n = 12 Ya, n = 14 Tidak |",
        "| **Paritas** | Sifat genap atau ganjil sebuah bilangan bulat. | 8 genap, 11 ganjil |",
        "| **Habis dibagi / kelipatan** | `n` habis dibagi k bila sisa baginya 0; n disebut kelipatan k. | 12 kelipatan 6 |",
        "| **Koprima** | Dua bilangan yang tidak punya faktor persekutuan selain 1. | 2 dan 3 koprima; 4 dan 6 tidak |",
        "| **Rumus target** | Rumus yang menghubungkan yang ditanya dengan data. | `waktu = jarak : jumlah kecepatan` |",
        "```board",
        "title: Cukup dan tidak cukup, digambar",
        "head: Hasil uji | Banyak jawaban | Status",
        "Hanya x = 5@b | 1 nilai@n | Cukup@h",
        "x = 2 atau x = 5@b | 2 nilai@n | Tidak cukup@x",
        "Selalu Tidak@b | 1 jawaban@n | Cukup@h",
        "Bisa Ya, bisa Tidak@b | 2 jawaban@n | Tidak cukup@x",
        "```",
      ].join("\n"),
      commonPitfall:
        "Menganggap cukup berarti kita bisa menghitung angka. Jawaban pasti Tidak juga cukup, walau tidak ada angka yang dihitung.",
    },
    {
      stepNumber: "02",
      title: "Kamus Frasa: Dua Jenis Pertanyaan dan Lima Pilihan Baku",
      explanation: [
        "Kata pertama pertanyaan menentukan jenisnya, dan jenisnya menentukan arti cukup.",
        "| Kalimat di soal | Jenis | Cukup bila | Tidak cukup bila |",
        "|---|---|---|---|",
        "| Berapakah nilai x? | Mencari nilai | Tepat satu nilai | Dua nilai atau lebih |",
        "| Apakah n genap? | Ya/Tidak | Pasti Ya, atau pasti Tidak | Bisa Ya dan bisa Tidak |",
        "| Pukul berapa kereta berpapasan? | Mencari nilai | Satu waktu pasti | Waktu bergantung pada besaran yang bebas |",
        "Lima pilihan jawaban selalu sama. Kuncinya ditentukan oleh hasil uji (1) sendiri, (2) sendiri, dan gabungan.",
        "```board",
        "title: Lima pilihan baku dan artinya",
        "head: Kunci | Arti singkat",
        "A@a | (1) saja cukup, (2) saja tidak@n",
        "B@a | (2) saja cukup, (1) saja tidak@n",
        "C@a | Hanya bersama-sama cukup@n",
        "D@a | Masing-masing sendiri sudah cukup@n",
        "E@a | Bersama pun tidak cukup@n",
        "note: Teks lengkap pilihan ada di setiap contoh. Hafalkan artinya, bukan hurufnya.",
        "```",
        "Kata kunci kalimat soal lain: **(1) SAJA** artinya diuji sendirian, **BERSAMA-SAMA** artinya digabung, dan **tidak cukup** artinya masih ada lebih dari satu jawaban.",
      ].join("\n"),
      commonPitfall:
        "Membaca pilihan D sebagai kedua pernyataan harus digabung. D berarti masing-masing pernyataan, sendirian, sudah cukup.",
    },
    {
      stepNumber: "03",
      title: "Arti Cukup dan Teknik Penyangkal",
      explanation: [
        "Cukup selalu dinilai terhadap **pertanyaan inti**, bukan terhadap kemampuan kita menghitung. Pertanyaan yang sama dengan pernyataan yang sama bisa berubah status bila syarat soal berubah.",
        "```board",
        "title: Pertanyaan sama, syarat beda, status beda",
        "head: Pertanyaan | Pernyataan | Hasil | Status",
        "Berapa x?@b | x² = 9, x bulat@n | 3 atau -3@n | Tidak cukup@x",
        "Berapa x?@b | x² = 9, x bulat positif@n | hanya 3@n | Cukup@h",
        "Apakah n > 10?@b | n = 5@n | pasti Tidak@n | Cukup@h",
        "Apakah n > 10?@b | n = 5 atau n = 20@n | Tidak atau Ya@n | Tidak cukup@x",
        "```",
        "**Teknik penyangkal.** Untuk membuktikan sebuah pernyataan tidak cukup pada pertanyaan Ya/Tidak, cari **dua bilangan yang sama-sama memenuhi pernyataan itu**, satu memberi Ya dan satu memberi Tidak. Dua contoh sudah cukup sebagai bukti; satu contoh yang cocok tidak membuktikan apa pun.",
        "```board",
        "title: Contoh penyangkal: apakah n kelipatan 6? Pernyataan: n genap dan lebih dari 10",
        "head: n | Memenuhi pernyataan? | Kelipatan 6?",
        "Contoh 1:: 12 | Ya@b | Ya@h",
        "Contoh 2:: 14 | Ya@b | Tidak@x",
        "note: Keduanya memenuhi pernyataan tetapi jawabannya berbeda, jadi pernyataan itu tidak cukup.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Menguji satu bilangan yang memenuhi pernyataan lalu menganggap jawabannya selalu sama. Satu contoh hanya membuktikan satu kemungkinan.",
    },
    {
      stepNumber: "04",
      title: "Metode 5 Langkah: Tanya, Uji 1, Reset, Uji 2, Gabung",
      explanation: [
        "Empat contoh berikutnya memakai metode yang sama persis. Hafalkan lima langkahnya, karena inilah yang Anda lakukan di ujian.",
        "```steps",
        "title: Metode 5 Langkah (target total 35 detik)",
        "Tanya | Tulis pertanyaan inti: nilai tunggal atau Ya/Tidak?",
        "Uji 1 | Tutup (2), nilai (1) sendirian: cukup atau tidak",
        "Reset | Buang semua hasil (1), nilai (2) sendirian",
        "Gabung | Hanya bila (1) dan (2) sama-sama gagal sendiri",
        "Kunci | Cocokkan hasil ke tabel A sampai E",
        "```",
        "| Langkah | Apa yang dilakukan | Pertanyaan pemandu |",
        "|---|---|---|",
        "| 1. Tanya | Tulis pertanyaan inti dan jenisnya. Untuk soal cerita, tulis rumus target. | Mencari nilai atau Ya/Tidak? |",
        "| 2. Uji 1 | Nilai (1) saja. Cari penyangkal bila Ya/Tidak. | Apakah jawabannya tunggal? |",
        "| 3. Reset | Lupakan semua nilai dari (1), lalu nilai (2) saja. | Apakah ada angka dari (1) yang terbawa? |",
        "| 4. Gabung | Jika keduanya gagal, pakai keduanya sekaligus. | Setelah digabung, tunggal atau masih ganda? |",
        "| 5. Kunci | Baca tabel di bawah. | Baris mana yang cocok? |",
        "```board",
        "title: Tabel kunci A sampai E",
        "head: Uji (1) sendiri | Uji (2) sendiri | Digabung | Kunci",
        "Cukup@b | Tidak cukup@n | tidak dipakai@g | A@h",
        "Tidak cukup@n | Cukup@b | tidak dipakai@g | B@h",
        "Tidak cukup@n | Tidak cukup@n | Cukup@b | C@h",
        "Cukup@b | Cukup@b | tidak dipakai@g | D@h",
        "Tidak cukup@n | Tidak cukup@n | Tidak cukup@n | E@h",
        "note: Jika (1) sendiri cukup, kuncinya hanya A atau D. Jika (1) sendiri tidak cukup, kuncinya B, C, atau E.",
        "```",
        "```bars",
        "title: Anggaran waktu usulan (detik), total 35",
        "unit: dtk",
        "Tanya | 8 | b",
        "Uji 1 | 10 | a",
        "Reset dan uji 2 | 10 | a",
        "Gabung dan kunci | 7 | h",
        "note: Usulan awal. Soal yang selesai di langkah 2 atau 3 tidak memakai langkah gabung.",
        "```",
      ].join("\n"),
      diagram: {
        kind: "data-sufficiency-tree",
        title: "Pohon Keputusan Kecukupan Data (A sampai E)",
        caption:
          "Diagram interaktif: lacak uji (1) saja, reset dan uji (2) saja, gabung, serta jebakan dua nilai. Angka di diagram adalah contoh lain, bukan soal modul ini.",
      },
      formula:
        "Uji (1) cukup | `Kunci A atau D`; Uji (1) tidak cukup | `Kunci B, C, atau E`; Wajib | `1 nilai atau 1 kepastian Ya/Tidak`",
      commonPitfall:
        "Tidak mereset. Setelah tahu `x = 4` dari (1), lalu menghitung `y = 6` dari `(2) x + y = 10`, padahal saat menguji (2) sendirian nilai x belum diketahui.",
    },
    {
      stepNumber: "05",
      title: "Contoh 1: Paritas, Apakah n Genap? (#48)",
      explanation:
        "Soal Ya/Tidak pada ranah bilangan. Alat utamanya **paritas**: genap tambah genap atau ganjil tambah ganjil menghasilkan genap, genap tambah ganjil menghasilkan ganjil, dan ganjil kali ganjil menghasilkan ganjil. Perhatikan bahwa satu pernyataan terlihat sederhana tetapi tidak membedakan genap dari ganjil.",
      formula:
        "Jenis soal: `Ya/Tidak` | Teknik: `Paritas dan tabel nilai uji` | Cek akhir: `Tabel kunci A sampai E`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #48",
          timeTargetSec: 35,
          problem:
            "Apakah bilangan bulat n merupakan bilangan genap?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) 3n + 5 adalah bilangan ganjil.\n(2) n^2 + n adalah bilangan genap.",
          options: dsOptions("A", {
            B: "Terbalik. (2) saja tidak cukup: n² + n genap baik untuk n = 2 maupun n = 3, padahal n = 2 genap dan n = 3 ganjil. Justru (1) yang cukup.",
            C: "Tidak perlu digabung. (1) saja sudah memastikan n genap, jadi kuncinya bukan C.",
            D: "(2) saja tidak cukup: n = 2 dan n = 3 sama-sama memenuhi (2), tetapi n = 2 genap dan n = 3 ganjil.",
            E: "(1) cukup: bila 3n + 5 ganjil, maka n pasti genap, sehingga jawabannya selalu Ya.",
          }),
          steps: [
            [
              "**Pertanyaan inti dan jenis.** Karena soal menanyakan apakah n genap, jenisnya Ya/Tidak, sehingga cukup berarti pasti Ya atau pasti Tidak.",
              "| Bagian | Isi |",
              "|---|---|",
              "| Pertanyaan inti | Apakah n genap? |",
              "| Pernyataan (1) | `3n + 5` ganjil |",
              "| Pernyataan (2) | `n² + n` genap |",
              "| Cukup bila | Pasti Ya, atau pasti Tidak |",
            ].join("\n"),
            [
              "**Uji (1), cari 3n.** Karena 5 ganjil dan `3n + 5` ganjil, maka `3n` genap (ganjil dikurangi ganjil menghasilkan genap).",
              "```chain",
              "3n + 5 = ganjil@a | (5 ganjil) | 3n = genap@b",
              "```",
            ].join("\n"),
            [
              "**Uji (1), cari n.** Karena 3 ganjil dan `3n` genap, n harus genap (ganjil kali ganjil menghasilkan ganjil, jadi n tidak mungkin ganjil). Maka (1) selalu menjawab Ya, sehingga **(1) cukup**.",
              "```board",
              "title: Cek empat nilai n untuk pernyataan (1)",
              "head: n | 3n + 5 | (1) benar? | n genap?",
              "n = 1:: 1 | 8 | tidak@x | tidak@x",
              "n = 2:: 2 | 11 | ya@b | ya@h",
              "n = 3:: 3 | 14 | tidak@x | tidak@x",
              "n = 4:: 4 | 17 | ya@b | ya@h",
              "note: Pernyataan (1) benar tepat ketika n genap.",
              "```",
            ].join("\n"),
            [
              "**Reset, uji (2) sendirian.** Karena `n² + n = n(n + 1)` adalah hasil kali dua bilangan bulat berurutan, salah satunya genap, sehingga hasil kali selalu genap. Pernyataan (2) benar untuk n genap maupun ganjil, jadi **(2) tidak cukup**.",
              "```board",
              "title: Cek empat nilai n untuk pernyataan (2)",
              "head: n | n² + n | (2) benar? | n genap?",
              "n = 1:: 1 | 2 | ya@b | tidak@x",
              "n = 2:: 2 | 6 | ya@b | ya@h",
              "n = 3:: 3 | 12 | ya@b | tidak@x",
              "n = 4:: 4 | 20 | ya@b | ya@h",
              "note: n = 2 dan n = 3 sama-sama memenuhi (2), tetapi jawabannya Ya dan Tidak.",
              "```",
            ].join("\n"),
            [
              "**Kunci.** Karena (1) sendiri cukup dan (2) sendiri tidak cukup, baris tabel kunci yang cocok adalah A. Langkah gabung tidak diperlukan.",
              "```board",
              "head: Uji (1) sendiri | Uji (2) sendiri | Kunci",
              "Cukup@b | Tidak cukup@n | A@h",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi A` (Pernyataan (1) SAJA cukup, pernyataan (2) SAJA tidak cukup)",
          shortcutNote:
            "`n² + n = n(n + 1)` selalu genap untuk semua bulat n, jadi pernyataan seperti (2) tidak pernah memberi informasi tentang paritas n.",
        },
      ],
      commonPitfall:
        "Memilih D karena (2) terlihat benar. Di soal ini (2) memang benar untuk setiap n, dan justru itu yang membuatnya tidak membedakan n genap dari n ganjil.",
      guided: {
        prompt: [
          "**Soal mini (jenis: Ya/Tidak).** Apakah bilangan bulat m ganjil? (1) `m² + m` genap. (2) `5m` ganjil.",
          "```board",
          "title: Sudah dikerjakan: uji (1) sendirian",
          "head: m | m² + m | (1) benar? | m ganjil?",
          "m = 1:: 1 | 2 | ya@b | ya@b",
          "m = 2:: 2 | 6 | ya@b | tidak@x",
          "```",
          "Karena m = 1 dan m = 2 sama-sama memenuhi (1) tetapi jawabannya Ya dan Tidak, (1) tidak cukup.",
          "**Giliran Anda:** reset, lalu uji (2) sendirian. Apa kuncinya?",
        ].join("\n"),
        reveal: [
          "Karena 5 ganjil dan `5m` ganjil, m harus ganjil (genap kali 5 menghasilkan genap). Jadi (2) pasti menjawab Ya: **(2) cukup**.",
          "```board",
          "head: Uji (1) sendiri | Uji (2) sendiri | Kunci",
          "Tidak cukup@n | Cukup@b | B@h",
          "```",
          "**Jawaban: B** (pernyataan (2) saja cukup, pernyataan (1) saja tidak).",
        ].join("\n"),
      },
    },
    {
      stepNumber: "06",
      title: "Contoh 2: Aljabar, Berapakah Nilai x?",
      explanation:
        "Soal mencari nilai pada ranah aljabar. Cukup berarti **tepat satu nilai**. Persamaan kuadrat sering memberi dua akar dan pertidaksamaan memberi tak hingga nilai, sehingga masing-masing gagal sendirian. Pasangan keduanya dapat memilih satu akar, tetapi hanya bila salah satu akar tereliminasi.",
      formula:
        "Jenis soal: `Mencari nilai` | Teknik: `Daftar kandidat lalu saring` | Cek akhir: `Tepat satu nilai`",
      examples: [
        {
          sourceBadge: "Latihan SKD 2026 · Kecukupan Data Aljabar",
          timeTargetSec: 40,
          problem:
            "Berapakah nilai pasti dari bilangan real x?\n(1) x^2 - 7x + 10 = 0\n(2) 3x + 2 > 11\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.",
          options: dsOptions("C", {
            A: "(1) saja tidak cukup: (x - 2)(x - 5) = 0 memberi dua nilai, x = 2 atau x = 5.",
            B: "(2) saja tidak cukup: 3x + 2 > 11 berarti x > 3, dan x = 4, 5, 6 semuanya lolos.",
            D: "Tidak ada yang cukup sendirian: (1) memberi dua nilai dan (2) memberi tak hingga nilai.",
            E: "Gabungannya cukup: dari kandidat {2, 5} hanya x = 5 yang memenuhi x > 3.",
          }),
          steps: [
            [
              "**Pertanyaan inti dan jenis.** Karena soal menanyakan berapa nilai x, jenisnya mencari nilai, sehingga cukup berarti tepat satu nilai.",
            ].join("\n"),
            [
              "**Uji (1) sendirian.** Karena `2 + 5 = 7` dan `2 × 5 = 10`, `x² - 7x + 10 = (x - 2)(x - 5)`, dan hasil kali nol bila salah satu faktor nol. Maka x = 2 atau x = 5: dua nilai, **(1) tidak cukup**.",
              "```chain",
              "x² - 7x + 10 = 0@a | (=) | (x - 2)(x - 5) = 0@b | (→) | x = 2 atau x = 5@h",
              "```",
            ].join("\n"),
            [
              "**Reset, uji (2) sendirian.** Karena `3x + 2 > 11` berarti `3x > 9`, maka x > 3, dan x = 4, 5, 6 semuanya memenuhi: tak hingga nilai, **(2) tidak cukup**.",
              "```board",
              "title: Beberapa nilai yang lolos (2)",
              "head: x | 3x + 2 | lebih dari 11?",
              "Uji 1:: 4 | 14 | ya@b",
              "Uji 2:: 5 | 17 | ya@b",
              "Uji 3:: 6 | 20 | ya@b",
              "```",
            ].join("\n"),
            [
              "**Gabung.** Karena (1) dan (2) sama-sama gagal sendirian, ujikan kandidat dari (1) ke (2). x = 2 gagal (`3×2 + 2 = 8` tidak lebih dari 11) dan x = 5 lolos (`17` lebih dari 11).",
              "```board",
              "title: Saring kandidat dari (1) dengan (2)",
              "head: Kandidat | 3x + 2 | lebih dari 11? | Lolos?",
              "x = 2:: 2 | 8 | tidak@x | gugur@x",
              "x = 5:: 5 | 17 | ya@b | lolos@h",
              "note: Tersisa satu nilai: x = 5.",
              "```",
            ].join("\n"),
            [
              "**Kunci.** Karena (1) sendiri tidak cukup, (2) sendiri tidak cukup, dan gabungan tepat satu nilai, kuncinya C.",
              "```board",
              "head: Uji (1) sendiri | Uji (2) sendiri | Digabung | Kunci",
              "Tidak cukup@n | Tidak cukup@n | Cukup@b | C@h",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi C` (Dua pernyataan bersama-sama cukup, satu saja tidak cukup)",
          shortcutNote:
            "Persamaan kuadrat berakar dua dan pertidaksamaan penyaring adalah pasangan klasik kunci C. Periksa apakah salah satu akar benar-benar gugur.",
        },
      ],
      commonPitfall:
        "Lupa menyaring kedua akar. Jika kedua akar lolos pertidaksamaan, jawabannya tetap dua nilai dan kuncinya E, bukan C.",
      guided: {
        prompt: [
          "**Soal mini (jenis: mencari nilai).** Berapakah nilai z? (1) `z² - 5z + 6 = 0`. (2) `z > 1`.",
          "Sudah dikerjakan: `z² - 5z + 6 = (z - 2)(z - 3)`, jadi (1) memberi z = 2 atau z = 3. Pernyataan (2) memberi tak hingga nilai. Keduanya tidak cukup sendirian.",
          "**Giliran Anda:** saring kandidat {2, 3} dengan `z > 1`. Berapa nilai yang tersisa, dan apa kuncinya?",
        ].join("\n"),
        reveal: [
          "```board",
          "head: Kandidat | z > 1? | Lolos?",
          "z = 2:: 2 | ya@b | lolos@h",
          "z = 3:: 3 | ya@b | lolos@h",
          "note: Kedua kandidat lolos.",
          "```",
          "Karena dua nilai tersisa, gabungan pun tidak cukup. **Jawaban: E.**",
        ].join("\n"),
      },
    },
    {
      stepNumber: "07",
      title: "Contoh 3: Bilangan, Apakah n Kelipatan 6?",
      explanation:
        "Soal Ya/Tidak pada ranah teori bilangan. Dua alat dipakai: **koprima** (dua bilangan tanpa faktor persekutuan selain 1) dan **teknik penyangkal**. Bila n habis dibagi dua bilangan koprima, n pasti habis dibagi hasil kalinya. Aturan ini tidak berlaku untuk dua bilangan yang tidak koprima.",
      formula:
        "Jenis soal: `Ya/Tidak` | Teknik: `Koprima dan penyangkal` | Cek akhir: `Tabel kunci A sampai E`",
      examples: [
        {
          sourceBadge: "Latihan SKD 2026 · Kecukupan Data Bilangan",
          timeTargetSec: 40,
          problem:
            "Jika n adalah bilangan bulat positif, apakah n merupakan bilangan kelipatan 6?\n(1) n habis dibagi 2 dan juga habis dibagi 3.\n(2) n adalah bilangan genap yang lebih besar daripada 10.\nTentukan kecukupan pernyataan (1) dan (2).",
          options: dsOptions("A", {
            B: "Terbalik. (2) saja tidak cukup: n = 12 memenuhi (2) dan kelipatan 6, tetapi n = 14 memenuhi (2) dan bukan kelipatan 6. Justru (1) yang cukup.",
            C: "Tidak perlu digabung. (1) saja sudah menjamin kelipatan 6 tanpa syarat n > 10.",
            D: "(2) saja tidak cukup: n = 12 memberi Ya dan n = 14 memberi Tidak, keduanya memenuhi (2).",
            E: "(1) cukup: 2 dan 3 koprima, jadi bilangan yang habis dibagi keduanya habis dibagi 6, sehingga jawabannya selalu Ya.",
          }),
          steps: [
            [
              "**Pertanyaan inti dan jenis.** Karena soal menanyakan apakah n kelipatan 6, jenisnya Ya/Tidak, sehingga cukup berarti pasti Ya atau pasti Tidak.",
            ].join("\n"),
            [
              "**Uji (1) sendirian.** Karena 2 dan 3 koprima (tidak punya faktor persekutuan selain 1), bilangan yang habis dibagi 2 dan juga 3 habis dibagi `2 × 3 = 6`. Maka jawabannya selalu Ya, sehingga **(1) cukup**.",
              "```board",
              "title: Beberapa n yang memenuhi (1)",
              "head: n | Habis dibagi 2? | Habis dibagi 3? | Kelipatan 6?",
              "Contoh 1:: 6 | ya@b | ya@b | ya@h",
              "Contoh 2:: 12 | ya@b | ya@b | ya@h",
              "Contoh 3:: 18 | ya@b | ya@b | ya@h",
              "note: Tidak ada contoh yang memenuhi (1) tetapi bukan kelipatan 6.",
              "```",
            ].join("\n"),
            [
              "**Reset, uji (2) sendirian dengan penyangkal.** Karena n = 12 dan n = 14 sama-sama genap dan lebih dari 10, tetapi 12 kelipatan 6 sedangkan 14 bukan, jawabannya Ya dan Tidak, sehingga **(2) tidak cukup**.",
              "```board",
              "title: Penyangkal untuk (2)",
              "head: n | Genap dan lebih dari 10? | Kelipatan 6?",
              "Contoh 1:: 12 | ya@b | ya@h",
              "Contoh 2:: 14 | ya@b | tidak@x",
              "```",
            ].join("\n"),
            [
              "**Kunci.** Karena (1) sendiri cukup dan (2) sendiri tidak cukup, kuncinya A.",
              "```board",
              "head: Uji (1) sendiri | Uji (2) sendiri | Kunci",
              "Cukup@b | Tidak cukup@n | A@h",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi A` (Pernyataan (1) saja cukup)",
          shortcutNote:
            "Habis dibagi dua bilangan koprima berarti habis dibagi hasil kalinya: 2 dan 3 menghasilkan 6. Untuk (2), cari dua bilangan genap lebih dari 10 yang jawabannya berbeda.",
        },
      ],
      commonPitfall:
        "Menerapkan aturan koprima pada bilangan yang tidak koprima. Habis dibagi 4 dan 6 tidak menjamin habis dibagi 24, karena 12 habis dibagi keduanya tetapi 12 bukan kelipatan 24.",
      guided: {
        prompt: [
          "**Soal mini (jenis: Ya/Tidak).** Apakah bilangan bulat positif n kelipatan 24? (1) n habis dibagi 4 dan habis dibagi 6. (2) n = 48.",
          "Catatan: 4 dan 6 **tidak** koprima (faktor persekutuan 2), jadi aturan hasil kali tidak berlaku.",
          "**Giliran Anda:** uji (1) sendirian dengan n = 12 dan n = 24, lalu uji (2). Apa kuncinya?",
        ].join("\n"),
        reveal: [
          "```board",
          "title: Uji (1) sendirian",
          "head: n | Habis dibagi 4? | Habis dibagi 6? | Kelipatan 24?",
          "Contoh 1:: 12 | ya@b | ya@b | tidak@x",
          "Contoh 2:: 24 | ya@b | ya@b | ya@h",
          "```",
          "Dua nilai memenuhi (1) dengan jawaban berbeda: **(1) tidak cukup**. Untuk (2), `48 : 24 = 2` jadi n = 48 pasti kelipatan 24: **(2) cukup**.",
          "**Jawaban: B.**",
        ].join("\n"),
      },
    },
    {
      stepNumber: "08",
      title: "Contoh 4: Soal Cerita, Kapan Kereta Berpapasan?",
      explanation:
        "Soal cerita pada ranah kecepatan. Kuncinya **rumus target**: tulis dulu rumus untuk yang ditanyakan, lalu tanyakan bagian mana yang disediakan pernyataan. Pada dua kereta yang saling mendekat, yang dibutuhkan hanya **jumlah kecepatan**, bukan kecepatan masing-masing.",
      formula:
        "Jenis soal: `Mencari nilai` | Teknik: `Rumus target dulu` | Cek akhir: `Bagian rumus yang disediakan`",
      examples: [
        {
          sourceBadge: "Latihan SKD 2026 · Kecukupan Data Soal Cerita",
          timeTargetSec: 40,
          problem:
            "Dua kereta api berangkat bersamaan pukul 08.00 WIB dari Stasiun M dan Stasiun N yang berjarak 300 km dengan arah saling mendekati pada jalur paralel. Pukul berapakah kedua kereta tersebut berpapasan?\n(1) Kecepatan kereta dari Stasiun M adalah 60 km/jam.\n(2) Jumlah kecepatan kedua kereta tersebut adalah 150 km/jam.",
          options: dsOptions("B", {
            A: "(1) saja tidak cukup: kecepatan kereta dari N belum diketahui, dan waktu berpapasan berubah mengikutinya (mis. 40 km/jam memberi pukul 11.00, 90 km/jam memberi pukul 10.00).",
            C: "Tidak perlu digabung. (2) saja sudah memberi jumlah kecepatan 150 km/jam, sehingga waktu berpapasan 300 : 150 = 2 jam, yaitu pukul 10.00.",
            D: "(1) saja tidak cukup karena kecepatan kereta dari N masih bebas, sehingga D tidak terpenuhi.",
            E: "(2) cukup: 300 : 150 = 2 jam, jadi kedua kereta berpapasan pukul 10.00 WIB.",
          }),
          steps: [
            [
              "**Pertanyaan inti dan rumus target.** Karena kedua kereta saling mendekat, jarak 300 km habis dengan laju gabungan. Maka waktu berpapasan = jarak dibagi jumlah kecepatan, dan yang dibutuhkan hanya jumlah itu.",
              "```chain",
              "waktu@a | (=) | 300 : (kecepatan M + kecepatan N)@b",
              "```",
            ].join("\n"),
            [
              "**Uji (1) sendirian.** Karena kecepatan M diketahui (60) tetapi kecepatan N masih bebas, jumlah kecepatan berubah mengikuti N, sehingga waktu berpapasan juga berubah. **(1) tidak cukup**.",
              "```board",
              "title: Kecepatan M tetap 60, kecepatan N dicoba tiga nilai",
              "head: Kecepatan N | Jumlah | Waktu | Pukul",
              "Uji 1:: 40 | 100 | 3 jam | 11.00",
              "Uji 2:: 90 | 150 | 2 jam | 10.00",
              "Uji 3:: 140 | 200 | 1,5 jam | 09.30",
              "note: Tiga nilai N memberi tiga waktu berbeda.",
              "```",
              "```bars",
              "title: Waktu berpapasan (menit) bergantung pada kecepatan N",
              "unit: mnt",
              "N = 40 | 180 | b",
              "N = 90 | 120 | b",
              "N = 140 | 90 | b",
              "```",
            ].join("\n"),
            [
              "**Reset, uji (2) sendirian.** Karena (2) langsung memberi jumlah kecepatan 150 km/jam, `300 : 150 = 2` jam. Berangkat pukul 08.00, kedua kereta berpapasan pukul 10.00. **(2) cukup**.",
              "```chain",
              "300 : 150@a | (=) | 2 jam@b | (+ 08.00) | 10.00@h",
              "```",
            ].join("\n"),
            [
              "**Kunci.** Karena (1) sendiri tidak cukup dan (2) sendiri cukup, kuncinya B.",
              "```board",
              "head: Uji (1) sendiri | Uji (2) sendiri | Kunci",
              "Tidak cukup@n | Cukup@b | B@h",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi B` (Pernyataan (2) saja cukup)",
          shortcutNote:
            "Tulis rumus target di awal. Anda tidak perlu kecepatan masing-masing kereta bila jumlahnya tersedia.",
        },
      ],
      commonPitfall:
        "Menganggap dua besaran harus diketahui satu per satu. Di soal ini hanya jumlah kecepatan yang masuk ke rumus waktu berpapasan.",
      guided: {
        prompt: [
          "**Soal mini (jenis: mencari nilai).** Berapa liter per menit laju pipa B? (1) Pipa A mengalirkan 5 liter per menit. (2) Pipa A dan B bersama-sama mengalirkan 8 liter per menit.",
          "Rumus target: `laju B = laju bersama - laju A`. Rumus ini butuh **dua** bagian.",
          "**Giliran Anda:** apakah (1) sendirian menyediakan kedua bagian? (2) sendirian? Lalu gabungkan. Apa kuncinya?",
        ].join("\n"),
        reveal: [
          "(1) saja hanya memberi laju A, belum ada laju bersama: **tidak cukup**. (2) saja hanya memberi laju bersama, laju A belum diketahui: **tidak cukup**.",
          "```chain",
          "8@a | (-) | 5@a | (=) | 3 liter per menit@h",
          "```",
          "Digabung, kedua bagian rumus tersedia, jadi laju B = 3. **Jawaban: C.**",
        ].join("\n"),
      },
    },
  ],
  strategyLadder: {
    basicLabel: "Cara Hitung Total",
    basic:
      "Selesaikan semua nilai dari kedua pernyataan sekaligus, lalu memilih opsi. Lambat dan rawan terbawa angka dari pernyataan lain.",
    standardLabel: "Metode 5 Langkah",
    standard:
      "Tanya, uji (1) sendirian, reset dan uji (2) sendirian, gabung hanya bila keduanya gagal, lalu baca tabel kunci A sampai E.",
    shortcutLabel: "Trik 20 Detik",
    shortcut:
      "Tulis pertanyaan inti dan rumus target, lalu cari satu penyangkal untuk tiap pernyataan. Dipakai setelah metode dikuasai, bukan sebelumnya.",
    analysis:
      "Disiplin mereset di antara (1) dan (2) menghapus kesalahan paling mahal pada kecukupan data, yaitu kebocoran ingatan yang membuat C dipilih menggantikan A atau B.",
  },
  decisionTree: [
    {
      step: "Hasil Uji (1) Sendirian",
      question: "Dengan (2) ditutup, apakah (1) memberi jawaban tunggal?",
      branches: [
        {
          condition: "(1) cukup",
          outcome: "Kunci tinggal A atau D",
          rule: "Reset, uji (2) sendirian: cukup berarti D, tidak cukup berarti A.",
        },
        {
          condition: "(1) tidak cukup",
          outcome: "Kunci tinggal B, C, atau E",
          rule: "Reset, uji (2) sendirian: cukup berarti B; tidak cukup berarti uji gabungan, cukup C dan masih ganda E.",
        },
      ],
    },
    {
      step: "Arti Cukup per Jenis Pertanyaan",
      question: "Apa yang ditanyakan soal?",
      branches: [
        {
          condition: "Berapa nilainya?",
          outcome: "Tepat satu nilai",
          rule: "Dua akar berbeda tanpa syarat tanda berarti tidak cukup.",
        },
        {
          condition: "Apakah ... ? (Ya/Tidak)",
          outcome: "Pasti Ya atau pasti Tidak",
          rule: "Pasti Tidak tetap cukup. Yang gagal adalah bila bisa Ya dan bisa Tidak; buktikan dengan penyangkal.",
        },
      ],
    },
  ],
  examBridge: {
    cpnsApplication:
      "Menyelesaikan soal kecukupan data ranah aljabar, bilangan, dan soal cerita pada kisi-kisi TIU SKD CPNS 2026 dalam sekitar 35 detik per soal.",
    bumnApplication: "Muncul rutin sebagai Data Sufficiency pada TKD BUMN.",
    lpdpScoringImpact:
      "Meningkatkan ketepatan soal Data Sufficiency pada Penalaran Kuantitatif TBS LPDP karena lima pilihannya identik.",
  },
  questions: [
    {
      id: "m38-q1",
      difficulty: "Dasar",
      question:
        "Berapakah nilai bilangan bulat positif k? (1) `k² = 36`. (2) k adalah bilangan genap. Kesimpulan kecukupan data yang tepat adalah ...",
      options: [SHORT.A, SHORT.B, SHORT.C, SHORT.E],
      correctAnswer: SHORT.A,
      ruleReference: "Mencari nilai: syarat soal membatasi nilai",
      explanation: [
        "Jenis: mencari nilai, jadi cukup berarti tepat satu nilai.",
        "```board",
        "head: Nilai k yang mungkin | Status",
        "(1) k² = 36:: 6 saja, karena -6 bukan bulat positif@b | Cukup@h",
        "(2) k genap:: 2, 4, 6, 8, dan seterusnya@n | Tidak cukup@x",
        "```",
        "Kunci A. Syarat bulat positif menggugurkan k = -6 sehingga (1) tunggal.",
      ].join("\n"),
    },
    {
      id: "m38-q2",
      difficulty: "Dasar",
      question:
        "Apakah bilangan bulat m genap? (1) m habis dibagi 6. (2) `m + 3` adalah bilangan ganjil. Kesimpulan kecukupan data yang tepat adalah ...",
      options: [SHORT.A, SHORT.C, SHORT.D, SHORT.E],
      correctAnswer: SHORT.D,
      ruleReference: "Ya/Tidak: masing-masing pernyataan pasti Ya",
      explanation: [
        "Jenis: Ya/Tidak. Uji tiap pernyataan sendirian.",
        "```board",
        "head: Alasan | Jawaban",
        "(1) m habis dibagi 6:: 6 genap, jadi kelipatannya genap | Pasti Ya@h",
        "(2) m + 3 ganjil:: 3 ganjil, ganjil dikurangi ganjil genap | Pasti Ya@h",
        "```",
        "Masing-masing cukup sendirian, kunci D.",
      ].join("\n"),
    },
    {
      id: "m38-q3",
      difficulty: "Menengah",
      question:
        "Apakah bilangan bulat y ganjil? (1) y > 0. (2) y adalah kelipatan 4. Kesimpulan kecukupan data yang tepat adalah ...",
      options: [SHORT.A, SHORT.B, SHORT.C, SHORT.E],
      correctAnswer: SHORT.B,
      ruleReference: "Pasti Tidak tetap cukup",
      explanation: [
        "Jenis: Ya/Tidak.",
        "```board",
        "head: Contoh | Jawaban",
        "(1) y > 0:: y = 1 ganjil, y = 2 genap | Ya dan Tidak@x",
        "(2) kelipatan 4:: 4, 8, 12 semuanya genap | Pasti Tidak@h",
        "```",
        "(1) tidak cukup. (2) selalu menjawab Tidak, dan jawaban tunggal itu cukup. Kunci B.",
      ].join("\n"),
    },
    {
      id: "m38-q4",
      difficulty: "Menengah",
      question:
        "Berapakah rata-rata nilai ujian 5 siswa (A, B, C, D, E)? (1) Rata-rata nilai A, B, dan C adalah 80. (2) Jumlah nilai D dan E adalah 170. Kesimpulan kecukupan data yang tepat adalah ...",
      options: [SHORT.A, SHORT.B, SHORT.C, SHORT.E],
      correctAnswer: SHORT.C,
      ruleReference: "Rumus target: butuh jumlah semua nilai",
      explanation: [
        "Rumus target: `rata-rata = jumlah kelima nilai : 5`.",
        "```board",
        "head: Jumlah yang diperoleh",
        "(1) saja:: A + B + C = 3 × 80 = 240, D + E belum ada@n",
        "(2) saja:: D + E = 170, A + B + C belum ada@n",
        "Digabung:: 240 + 170 = 410@h",
        "```",
        "Digabung, rata-rata = 410 : 5 = 82. Masing-masing sendirian tidak cukup, kunci C.",
      ].join("\n"),
    },
    {
      id: "m38-q5",
      difficulty: "Lanjutan",
      question:
        "Berapakah nilai pasti `a - b`? (1) `a + b = 12`. (2) `2a + 2b = 24`. Kesimpulan kecukupan data yang tepat adalah ...",
      options: [SHORT.A, SHORT.B, SHORT.C, SHORT.E],
      correctAnswer: SHORT.E,
      ruleReference: "Dua persamaan yang sama tidak menambah informasi",
      explanation: [
        "Jika (2) dibagi 2, hasilnya `a + b = 12`, persis sama dengan (1). Tidak ada informasi baru, jadi gabungan tidak lebih kuat dari (1) sendirian.",
        "```board",
        "title: Pasangan a dan b yang memenuhi a + b = 12",
        "head: a | b | a - b",
        "Uji 1:: 7 | 5 | 2",
        "Uji 2:: 8 | 4 | 4",
        "Uji 3:: 10 | 2 | 8",
        "note: Nilai a - b berbeda-beda, jadi tidak tunggal. Kunci E.",
        "```",
      ].join("\n"),
    },
  ],
  errorSpottingTasks: [
    {
      id: "m38-e1",
      flawLocation: "Tidak mereset pernyataan (1) saat menguji (2)",
      flawedWork:
        "Sudah tahu dari (1) bahwa `x = 4`, lalu saat membaca `(2) x + y = 10` langsung menghitung `y = 6` dan memilih D.",
      correctedWork:
        "Lupakan semua informasi (1) saat menguji (2) sendirian: tanpa (1), `x + y = 10` punya banyak pasangan nilai, jadi (2) tidak cukup. Jawabannya A atau C, bukan D.",
      reason:
        "Kebocoran ingatan antara (1) dan (2) adalah kesalahan paling mahal pada kecukupan data.",
    },
    {
      id: "m38-e2",
      flawLocation: "Menganggap pasti Tidak berarti tidak cukup",
      flawedWork:
        "Soal bertanya `Apakah n > 10?` dan dari (1) didapat `n = 5`. Mengira (1) tidak cukup karena tidak menjawab Ya.",
      correctedWork:
        "`n = 5` memastikan jawabannya selalu Tidak (tunggal dan konsisten), jadi pernyataan (1) cukup.",
      reason:
        "Pertanyaan Ya/Tidak cukup bila jawabannya tunggal: pasti Ya atau pasti Tidak.",
    },
  ],
};
