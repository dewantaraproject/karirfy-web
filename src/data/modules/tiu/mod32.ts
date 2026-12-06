import type { LearningModule } from "../../../types/modules";

const PHASE8_NAME = "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)";

/**
 * Modul 32 ditulis ulang mengikuti Audit Modul 32 (6 Des 2026): tujuan, kamus mini,
 * kamus frasa, tiga jenis pertanyaan, Metode 5 Langkah, empat contoh, latihan
 * terbimbing, lalu rangkuman kaidah. Semua kunci diverifikasi dengan enumerasi penuh.
 */
export const MOD_32: LearningModule = {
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
  mentalModelIntro: [
    "### Apa yang dibahas modul ini?",
    "Soal **analitis** memberi sekumpulan aturan (petunjuk), lalu meminta Anda menyimpulkan sesuatu. Tidak ada rumus. Yang diuji adalah kemampuan **mengubah kalimat aturan menjadi gambar** supaya penalaran tidak berjalan di kepala.",
    "Modul ini membahas **4 jenis soal**: urutan (#33), jadwal (#54), peringkat, dan rute. Susunan melingkar (meja bundar) dibahas terpisah di Modul 33.",
    "```steps",
    "title: Peta belajar modul ini (ikuti urutannya)",
    "Kamus mini | Kenali istilah sebelum dipakai",
    "Kamus frasa | Kalimat soal menjadi gambar",
    "3 jenis pertanyaan | Pasti, mungkin, mustahil",
    "Metode 5 Langkah | Satu cara untuk semua soal",
    "4 contoh | Urutan, jadwal, peringkat, rute",
    "Latihan terbimbing | Anda isi langkah terakhir",
    "Rangkuman | Kaidah utama di akhir",
    "```",
    "Setelah modul ini Anda bisa: **(1)** menerjemahkan aturan jadi gambar, **(2)** menyusun semua susunan yang sah, **(3)** menguji tiap opsi sesuai jenis pertanyaannya.",
  ].join("\n"),
  goldenRules: [
    "**Gambar dulu, baru berpikir.** Tulis papan slot `[1] [2] ... [N]` atau titik dan panah sebelum membaca opsi.",
    "**Satu petunjuk, satu baris simbol.** Pecah petunjuk gabungan dan tandai petunjuk pelengkap yang otomatis benar.",
    "**Kemas jadi blok, lalu hitung muat.** Jumlahkan slot blok dan kapal sisa, cari celah, tanyakan siapa kandidat pengisinya.",
    "**Kenali jenis pertanyaan.** Pasti benar harus benar di semua susunan sah, mungkin benar cukup di satu, mustahil gagal di semua.",
    "**Tulis semua susunan sah** (biasanya hanya 2 sampai 4), lalu uji opsi satu per satu dengan tabel ✓ dan ✗.",
    "**Pada rute, baca baris \"dari → ke\"** milik simpul awal. Panah satu arah tidak boleh dilewati terbalik.",
  ],
  sections: [
    {
      stepNumber: "01",
      title: "Kamus Mini: Kenali Istilah Sebelum Dipakai",
      explanation: [
        "Setiap istilah di bawah dipakai persis seperti ini di seluruh modul. Satu konsep hanya punya satu nama, jadi jika Anda bertemu kata \"dermaga\", \"kursi\", atau \"jadwal ke-3\", semuanya sama dengan **slot**.",
        "| Istilah | Artinya | Contoh |",
        "|---|---|---|",
        "| **Slot** | Satu tempat bernomor. Dermaga, kursi, dan jadwal hanya kemasan soal. | Dermaga 3 = slot 3 |",
        "| **Barat / timur** | Barat = kiri = nomor kecil. Timur = kanan = nomor besar. | Slot 1 paling barat |",
        "| **Tepat di sebelah timur X** | Menempel di kanan X. Posisi Y = posisi X + 1. | X di 2, Y di 3 |",
        "| **Tepat dua dermaga di timur X** | Posisi Y = posisi X + 2. Ada 1 slot di antara X dan Y. | X di 2, Y di 4 |",
        "| **Lebih timur dari X** | Hanya soal urutan: di kanan X, tidak harus menempel. | X di 2, Y bisa di 3, 4, 5, atau 6 |",
        "| **Bersebelahan** | Selisih nomor tepat 1, di kiri atau kanan. | Slot 3 dan slot 4 |",
        "| **Blok** | Dua atau lebih kapal yang posisinya saling terkunci, dianggap satu paket. | `B C` |",
        "| **Celah** | Slot kosong di dalam blok yang wajib diisi kapal lain. | `D _ E`: tanda `_` adalah celah |",
        "| **Muat (kapasitas)** | Jumlah slot semua blok dan kapal dibandingkan jumlah slot yang ada. | 2 + 3 + 1 = 6 |",
        "| **Kandidat** | Kapal yang masih boleh mengisi sebuah slot. | Kandidat celah: F atau G |",
        "| **Susunan sah** | Urutan lengkap yang memenuhi semua petunjuk. | `G B C D F E` |",
        "| **Petunjuk pelengkap** | Petunjuk yang otomatis benar setelah petunjuk lain dipenuhi. | \"F tidak menempel B\" di #33 |",
        "| **Rantai** | Urutan perbandingan satu arah. | Sinta > Rani > Wawan |",
        "| **Kontradiksi** | Dua kesimpulan yang saling bertentangan. Asumsi yang melahirkannya gugur. | C ≤ 3 dan C ≥ 4 |",
        "| **Simpul, segmen, transit** | Simpul = halte. Segmen = satu panah antara dua halte. Transit = halte perantara (segmen dikurangi 1). | S → P → Q → T: 3 segmen, 2 transit |",
        "```board",
        "title: Peta arah di papan: barat di kiri, timur di kanan",
        "head: 1 | 2 | 3 | 4 | 5 | 6",
        "Barat@c | _ | X@a | _ | Y@b | Timur@c",
        "note: Contoh \"Y tepat dua dermaga di timur X\": X di slot 3, ada 1 slot di antara, Y di slot 5.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Menganggap \"tepat dua dermaga\" berarti ada dua kapal di antara. Yang benar: selisih nomor 2, jadi hanya ada 1 slot di antara.",
    },
    {
      stepNumber: "02",
      title: "Kamus Frasa: Dari Kalimat Soal ke Gambar di Papan",
      explanation: [
        "Setiap kalimat petunjuk punya satu bentuk gambar. Hafalkan pasangannya, lalu setiap petunjuk di soal cukup Anda tulis sebagai **satu baris simbol**.",
        "| Kalimat di soal | Gambar di papan | Catatan |",
        "|---|---|---|",
        "| X tepat di sebelah timur Y | `Y X` | Menempel. Y di kiri. |",
        "| X tepat dua dermaga di timur Y | `Y _ X` | Ada 1 slot di antara. X = Y + 2. |",
        "| X lebih timur dari Y | `Y ... X` | Hanya urutan, tidak harus menempel. |",
        "| X dan Y tidak bersebelahan | selisih nomor bukan 1 | Larangan. Periksa terakhir. |",
        "| X di salah satu ujung | X di slot 1 atau slot N | Dua pilihan, bukan posisi pasti. |",
        "| Di antara X dan Y ada tepat k kapal | selisih nomor = k + 1 | Arah (X kiri atau kanan) belum tentu ditentukan. |",
        "| X lebih tinggi dari Y (peringkat) | `X > Y` | Seragamkan semua kalimat ke arah `>`. |",
        "| X bukan yang tertinggi | ada orang di atas X | Cari siapa yang mungkin ada di atas X. |",
        "| Jalur dua arah P dan Q / satu arah P ke Q | `P ↔ Q` / `P → Q` | Satu arah tidak boleh dilewati terbalik. |",
        "```board",
        "title: Tiga frasa paling sering muncul, digambar",
        "head: 1 | 2 | 3 | 4",
        "tepat di timur Y:: Y@a | X@b | _ | _",
        "tepat dua di timur Y:: Y@a | _ | X@b | _",
        "lebih timur dari Y:: Y@a | _ | X@b | ... ",
        "note: Baris ketiga hanya satu kemungkinan. X boleh juga di slot 2 atau slot 4.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Menulis kalimat soal apa adanya lalu mencongak. Terjemahkan dulu ke satu baris simbol, baru dipakai.",
    },
    {
      stepNumber: "03",
      title: "Tiga Jenis Pertanyaan dan Cara Mengujinya",
      explanation: [
        "Setelah semua petunjuk dipenuhi biasanya tersisa **beberapa susunan sah**. Bayangkan tiap susunan sah sebagai satu \"dunia\". Pertanyaan soal menanyakan status sebuah pernyataan di semua dunia itu.",
        "| Status | Artinya | Cara uji | Kata kunci soal |",
        "|---|---|---|---|",
        "| **Pasti benar** | Benar di semua susunan sah. | Cek opsi di setiap susunan sah. Satu saja gagal berarti bukan pasti. | \"pasti benar\", \"selalu\" |",
        "| **Mungkin benar** | Benar di sebagian susunan sah, gagal di sebagian lain. | Cukup temukan satu susunan sah yang cocok. | \"mungkin\", \"dapat terjadi\" |",
        "| **Mustahil** | Gagal di semua susunan sah. | Cek di semua susunan, atau cari kontradiksi langsung. | \"tidak mungkin\", \"pasti salah\" |",
        "```board",
        "title: Contoh: dua susunan sah (dua dunia), lalu tiga pernyataan",
        "head: Dunia 1 | Dunia 2 | Status",
        "Pernyataan 1:: ✓@b | ✓@b | Pasti@h",
        "Pernyataan 2:: ✓@b | ✗@x | Mungkin@c",
        "Pernyataan 3:: ✗@x | ✗@x | Mustahil@n",
        "note: Opsi yang \"mungkin\" bukan opsi yang salah. Ia hanya tidak pasti. Inilah sumber kebingungan terbesar pada soal #33.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Menandai opsi \"mungkin\" sebagai keliru lalu memilih opsi lain tanpa mengujinya di semua susunan sah.",
    },
    {
      stepNumber: "04",
      title: "Metode 5 Langkah: Satu Cara untuk Semua Soal",
      explanation: [
        "Empat contoh berikutnya memakai metode yang sama persis. Hafalkan lima langkahnya, karena inilah yang Anda lakukan di ujian.",
        "```steps",
        "title: Metode 5 Langkah (target total 45 detik)",
        "Papan | Tulis legenda huruf, gambar papan, tandai arah",
        "Terjemah | Satu petunjuk jadi satu baris simbol",
        "Blok | Kemas petunjuk yang saling mengunci",
        "Hitung | Jumlahkan slot, cari celah, coret kandidat",
        "Uji | Tulis semua susunan sah, uji tiap opsi",
        "```",
        "| Langkah | Apa yang dilakukan | Pertanyaan pemandu |",
        "|---|---|---|",
        "| 1. Papan | Tulis legenda huruf, gambar papan `[1]...[N]`, tandai arah (barat = kiri). | Siapa saja, dan ada berapa slot? |",
        "| 2. Terjemah | Ubah tiap petunjuk jadi satu baris simbol. Pecah petunjuk gabungan. Tandai pelengkap. | Satu petunjuk satu baris? |",
        "| 3. Blok | Kemas petunjuk yang saling mengunci. Urutan prioritas: posisi pasti, blok menempel, blok berjarak, larangan ujung, urutan relatif, larangan bersebelahan. | Mana petunjuk yang paling mengunci? |",
        "| 4. Hitung | Jumlahkan slot blok dan kapal sisa. Cari celah. Tanyakan siapa kandidat tiap celah dan coret yang tidak boleh. | Muat? Siapa yang terpaksa mengisi celah? |",
        "| 5. Uji | Tulis semua susunan sah, lalu uji opsi sesuai jenis pertanyaan (pasti, mungkin, mustahil). | Opsi mana yang lolos di semua susunan? |",
        "```bars",
        "title: Anggaran waktu usulan (detik), total 45",
        "unit: dtk",
        "Papan & baca soal | 10 | b",
        "Terjemah | 10 | b",
        "Blok & hitung | 15 | a",
        "Uji opsi | 10 | h",
        "note: Usulan awal, sesuaikan dengan kecepatan Anda. Setelah metode dikuasai, Trik Cepat boleh dipakai sebagai jalan pintas, bukan pengganti penjelasan.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Langsung memakai Trik Cepat sebelum paham metodenya. Trik hanya aman bila Anda sudah bisa menurunkan jawaban lewat lima langkah.",
    },
    {
      stepNumber: "05",
      title: "Contoh 1: Urutan Enam Kapal (#33, Pasti Benar)",
      explanation:
        "Soal urutan klasik: enam kapal, enam dermaga, enam petunjuk. Jenis pertanyaan: **pasti benar**, jadi jawabannya harus benar di semua susunan sah. Kerjakan di kertas dulu, lalu cocokkan dengan langkah di bawah. Tidak ada petunjuk yang memberi posisi pasti (jangkar), jadi teknik yang dipakai adalah **blok, hitung muat, isi celah**.",
      formula:
        "Jenis soal: `Pasti benar` | Teknik: `Blok → Hitung muat → Isi celah` | Cek akhir: `Semua susunan sah`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #33",
          timeTargetSec: 45,
          problem:
            "Enam kapal patroli, yaitu Bima, Cakra, Dewa, Elang, Fajar, dan Garuda, bersandar berurutan pada dermaga 1 hingga 6 dari barat ke timur dengan aturan berikut:\n(1) Cakra tepat di sebelah timur Bima.\n(2) Elang berada tepat dua dermaga di sebelah timur Dewa.\n(3) Garuda bersandar di salah satu dermaga ujung (1 atau 6).\n(4) Fajar tidak bersebelahan dengan Bima, bersandar lebih timur dari Cakra, sedangkan Bima lebih barat dari Dewa.\nPernyataan yang pasti benar mengenai susunan kapal tersebut adalah ...",
          options: [
            {
              id: "A",
              text: "Garuda bersandar di dermaga 1 dan Bima berada di dermaga 2.",
              isCorrect: false,
              trapReason:
                "Mungkin, bukan pasti. Benar di Susunan 1 (Garuda di 1, Bima di 2), salah di Susunan 2 (Bima di 1).",
            },
            {
              id: "B",
              text: "Fajar bersandar tepat di antara Dewa dan Elang di dermaga.",
              isCorrect: true,
            },
            {
              id: "C",
              text: "Bima bersandar di dermaga 1 dan Cakra berada di dermaga 2.",
              isCorrect: false,
              trapReason:
                "Mungkin, bukan pasti. Benar di Susunan 2 (Bima di 1, Cakra di 2), salah di Susunan 1 (Bima di 2).",
            },
            {
              id: "D",
              text: "Dewa bersandar di dermaga 4 dan Elang berada di dermaga 6.",
              isCorrect: false,
              trapReason:
                "Mungkin, bukan pasti. Benar di Susunan 1 (Dewa di 4, Elang di 6), salah di Susunan 2 (Dewa di 3, Elang di 5).",
            },
            {
              id: "E",
              text: "Elang bersandar tepat di sebelah timur Cakra tanpa selang.",
              isCorrect: false,
              trapReason:
                "Mustahil. Karena E = D + 2 dan blok B C berada di kiri D, di antara Cakra dan Elang selalu ada Dewa.",
            },
          ],
          steps: [
            [
              "**Papan dan legenda.** Ada 6 kapal dan 6 slot. Barat = kiri = nomor kecil. Jenis pertanyaan: pasti benar.",
              "```board",
              "title: Papan kosong (barat di kiri, timur di kanan)",
              "head: auto",
              "_ | _ | _ | _ | _ | _",
              "note: B Bima, C Cakra, D Dewa, E Elang, F Fajar, G Garuda.",
              "```",
            ].join("\n"),
            [
              "**Terjemahkan tiap petunjuk.** Satu petunjuk satu baris. Petunjuk (4) memuat tiga syarat, jadi dipecah menjadi (4a), (4b), (4c).",
              "| Petunjuk | Artinya | Bentuk di papan | Dipakai di langkah |",
              "|---|---|---|---|",
              "| (1) Cakra tepat di timur Bima | Menempel, Bima di kiri | `B C` (blok 2 slot) | 3 |",
              "| (2) Elang tepat dua dermaga di timur Dewa | E = D + 2, ada 1 slot di antara | `D _ E` (blok 3 slot) | 3 dan 4 |",
              "| (3) Garuda di ujung | G di slot 1 atau slot 6 | `G ∈ {1, 6}` | 4 dan 5 |",
              "| (4a) Fajar lebih timur dari Cakra | F di kanan C | `C ... F` | 4 |",
              "| (4b) Bima lebih barat dari Dewa | Karena C menempel B, seluruh blok `B C` ada di kiri D | `B C ... D _ E` | 4 dan 5 |",
              "| (4c) Fajar tidak bersebelahan dengan Bima | **Pelengkap**: otomatis benar (F di kanan C, B di kiri C) | tidak dipakai | tidak ada |",
              "**Cek tafsir (2).** Jika \"dua dermaga\" dibaca sebagai dua kapal di antara (`D _ _ E`), blok memakai 4 slot, ditambah `B C` 2 slot sama dengan 6 slot. Dua celah harus diisi F dan G, sehingga G berada di tengah dan melanggar petunjuk (3). Tafsir itu gugur, jadi E = D + 2 adalah yang benar.",
            ].join("\n"),
            [
              "**Hitung muat.** Blok `B C` memakai 2 slot, blok `D _ E` memakai 3 slot (D, celah, E). Total 5 dari 6 slot, jadi sisa 1 slot. Kapal yang belum punya tempat: F dan G, yaitu 2 kapal. Tempat yang tersedia juga 2: 1 celah di dalam `D _ E` dan 1 slot sisa. Maka tiap tempat diisi tepat satu kapal.",
              "```board",
              "title: Ukuran dua blok dan satu slot sisa (ilustrasi ukuran, bukan posisi)",
              "B@a | C@a | D@b | _ | E@b | ?@c",
              "note: Biru tua = blok B C. Biru muda = blok D _ E dengan satu celah. Kotak bertanda ? = slot sisa.",
              "```",
            ].join("\n"),
            [
              "**Siapa yang mengisi celah?** Uji tiap kandidat.",
              "| Kandidat | Boleh? | Alasan |",
              "|---|---|---|",
              "| B | ✗ | Karena Bima ada di blok `B C` yang berada di kiri D (petunjuk 4b), sedangkan celah ada di kanan D. |",
              "| C | ✗ | Karena Cakra ada di blok `B C` di kiri D. |",
              "| G | ✗ | Karena celah diapit D dan E sehingga bukan slot ujung, melanggar petunjuk (3). |",
              "| F | ✓ | Satu-satunya yang tersisa. Cocok juga dengan petunjuk (4a): blok `D F E` ada di kanan `B C`. |",
              "**Kesimpulan sementara:** Fajar pasti berada tepat di antara Dewa dan Elang. Jawaban sudah terlihat sebelum menyusun apa pun.",
            ].join("\n"),
            [
              "**Susun semua kemungkinan.** Sekarang ada tiga unit: `B C` (2 slot), `D F E` (3 slot), dan G (1 slot). Karena B C harus sebelum D F E (petunjuk 4b) dan G harus di ujung (petunjuk 3), G hanya punya dua tempat: paling kiri atau paling kanan. Di antara kedua blok bukan ujung.",
              "```board",
              "title: Dua susunan sah (hanya ini)",
              "head: auto",
              "Susunan 1:: G@c | B@a | C@a | D@b | F@h | E@b",
              "Susunan 2:: B@a | C@a | D@b | F@h | E@b | G@c",
              "note: Biru tua = blok B C. Biru muda = blok D F E. Kotak tebal = Fajar, yang selalu di antara Dewa dan Elang.",
              "```",
              "```bars",
              "title: Corong jumlah urutan yang masih mungkin",
              "Semua urutan 6 kapal | 720 | n",
              "Setelah petunjuk (1) | 120 | b",
              "Ditambah (2) | 12 | b",
              "Ditambah (3) | 4 | a",
              "Ditambah (4) | 2 | h",
              "```",
            ].join("\n"),
            [
              "**Uji tiap opsi** di kedua susunan.",
              "```board",
              "title: Tabel uji opsi",
              "head: Susunan 1 | Susunan 2 | Status",
              "Opsi A:: ✓@b | ✗@x | Mungkin@c",
              "Opsi B:: ✓@b | ✓@b | Pasti@h",
              "Opsi C:: ✗@x | ✓@b | Mungkin@c",
              "Opsi D:: ✓@b | ✗@x | Mungkin@c",
              "Opsi E:: ✗@x | ✗@x | Mustahil@n",
              "note: Pertanyaannya \"pasti benar\", jadi hanya opsi B yang lolos di kedua susunan.",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi B` (Fajar bersandar tepat di antara Dewa dan Elang)",
          shortcutNote:
            "Blok `D _ E` punya 1 celah dan celah itu bukan ujung. B dan C terkunci di kiri D, G wajib di ujung, jadi celah itu pasti Fajar.",
        },
      ],
      commonPitfall:
        "Dua jebakan nyata di soal ini: (1) petunjuk pelengkap (4c) tidak perlu dicek sama sekali, dan (2) \"tepat dua dermaga\" berarti selisih 2, bukan dua kapal di antara.",
      guided: {
        prompt: [
          "**Soal mini (jenis: pasti benar).** Lima buku K, L, M, N, O disusun di rak slot 1 sampai 5 (barat ke timur).",
          "(1) L tepat di sebelah timur K. (2) N tepat dua slot di sebelah timur M. (3) O tidak berada di slot ujung. (4) K lebih barat dari M.",
          "```board",
          "title: Sudah dikerjakan: papan dan dua blok",
          "head: auto",
          "K@a | L@a | _ | _ | _",
          "M@b | _ | N@b | _ | _",
          "note: Blok [K L] memakai 2 slot. Blok [M _ N] memakai 3 slot. Keduanya belum ditempatkan.",
          "```",
          "**Giliran Anda:** hitung muat (2 + 3 = ? dari 5 slot), tentukan siapa yang mengisi celah di `M _ N`, lalu tulis susunan akhir. Siapa yang berada di slot 4?",
        ].join("\n"),
        reveal: [
          "Muat: 2 + 3 = 5 slot, tidak ada sisa. Satu-satunya buku tanpa tempat adalah O, dan celah tepat satu. Jadi O pasti mengisi celah `M _ N`, dan ini cocok dengan petunjuk (3) karena celah bukan ujung.",
          "Petunjuk (4) menaruh blok `K L` di kiri blok `M O N`. Susunan satu-satunya:",
          "```board",
          "head: auto",
          "K@a | L@a | M@b | O@h | N@b",
          "```",
          "**Jawaban: O berada di slot 4.**",
        ].join("\n"),
      },
    },
    {
      stepNumber: "06",
      title: "Contoh 2: Enam Jadwal Kereta (#54, Tidak Mungkin)",
      explanation:
        "Soal jadwal memakai papan yang sama: slot adalah **jadwal ke-1 sampai ke-6** (ke-1 paling awal). Jenis pertanyaan: **mustahil**, jadi cari opsi yang gagal di semua jadwal sah. Strategi: bangun dulu semua jadwal sah (biasanya sedikit), lalu lihat opsi mana yang tidak pernah muncul. Pembuktian lewat kontradiksi dijadikan Trik 45 detik, bukan satu-satunya cara.",
      formula:
        "Jenis soal: `Mustahil` | Teknik: `Tanya siapa yang boleh di ujung` | Cek akhir: `Semua jadwal sah`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #54",
          timeTargetSec: 45,
          problem:
            "Enam kereta tujuan Bandung, Cirebon, Garut, Purwokerto, Semarang, dan Yogyakarta diberangkatkan berurutan pada jadwal ke-1 sampai ke-6.\n(1) Kereta Bandung berangkat lebih awal daripada Semarang, tetapi lebih akhir daripada Cirebon.\n(2) Kereta Garut berangkat tepat satu jadwal setelah Yogyakarta.\n(3) Kereta Purwokerto berangkat pada jadwal ke-2, ke-3, atau ke-4.\n(4) Kereta Semarang tidak berangkat pada jadwal ke-6.\n(5) Kereta Cirebon dan Purwokerto tidak berangkat pada dua jadwal yang berurutan.\nBerdasarkan seluruh aturan tersebut, pernyataan manakah yang TIDAK MUNGKIN terjadi?",
          options: [
            {
              id: "A",
              text: "Kereta tujuan Purwokerto diberangkatkan pada jadwal ke-2.",
              isCorrect: true,
            },
            {
              id: "B",
              text: "Kereta tujuan Semarang diberangkatkan pada jadwal ke-3.",
              isCorrect: false,
              trapReason:
                "Mungkin. Benar di Jadwal sah 2 (Semarang di ke-3), salah di Jadwal sah 1 (Semarang di ke-4).",
            },
            {
              id: "C",
              text: "Kereta tujuan Semarang diberangkatkan pada jadwal ke-4.",
              isCorrect: false,
              trapReason:
                "Mungkin. Benar di Jadwal sah 1 (Semarang di ke-4), salah di Jadwal sah 2 (Semarang di ke-3).",
            },
            {
              id: "D",
              text: "Kereta tujuan Garut diberangkatkan pada jadwal ke-6.",
              isCorrect: false,
              trapReason: "Pasti benar, bukan mustahil. Garut di ke-6 pada kedua jadwal sah.",
            },
            {
              id: "E",
              text: "Kereta tujuan Bandung diberangkatkan pada jadwal ke-2.",
              isCorrect: false,
              trapReason: "Pasti benar, bukan mustahil. Bandung di ke-2 pada kedua jadwal sah.",
            },
          ],
          steps: [
            [
              "**Legenda dan terjemahan.** Huruf B, C, G, P, S bentrok dengan contoh lain, jadi dipakai kode tiga huruf: BDG Bandung, CRB Cirebon, GRT Garut, PWT Purwokerto, SMG Semarang, YGY Yogyakarta. Ada 6 jadwal (ke-1 paling awal). Jenis pertanyaan: mustahil.",
              "| Petunjuk | Artinya | Bentuk |",
              "|---|---|---|",
              "| (1) Bandung lebih awal dari Semarang, lebih akhir dari Cirebon | Hanya urutan, tidak harus menempel | `CRB ... BDG ... SMG` |",
              "| (2) Garut tepat satu jadwal setelah Yogyakarta | Menempel, Yogyakarta lebih dulu | `YGY GRT` (blok) |",
              "| (3) Purwokerto di jadwal 2, 3, atau 4 | Tiga pilihan | `PWT ∈ {2, 3, 4}` |",
              "| (4) Semarang tidak di jadwal ke-6 | Larangan posisi | `SMG ≠ 6` |",
              "| (5) Cirebon dan Purwokerto tidak berurutan | Larangan bersebelahan | selisih jadwal bukan 1 |",
            ].join("\n"),
            [
              "**Siapa yang boleh di jadwal ke-6?** Tanya kandidat satu per satu.",
              "| Kandidat | Boleh? | Alasan |",
              "|---|---|---|",
              "| CRB, BDG | ✗ | Karena keduanya harus lebih awal dari Semarang (petunjuk 1), tidak mungkin yang paling akhir. |",
              "| SMG | ✗ | Karena dilarang di jadwal ke-6 (petunjuk 4). |",
              "| PWT | ✗ | Karena hanya boleh di 2, 3, atau 4 (petunjuk 3). |",
              "| YGY | ✗ | Karena Garut harus tepat setelahnya dan tidak ada jadwal ke-7. |",
              "| GRT | ✓ | Satu-satunya yang tersisa. Maka GRT di jadwal ke-6 dan YGY di jadwal ke-5. |",
            ].join("\n"),
            "**Siapa di jadwal ke-1?** Sisa jadwal 1 sampai 4 untuk CRB, BDG, SMG, PWT. Karena Purwokerto hanya boleh di 2 sampai 4, ia bukan di jadwal ke-1. Karena Cirebon harus lebih awal dari Bandung dan Semarang, keduanya juga bukan di jadwal ke-1. Maka CRB di jadwal ke-1.",
            [
              "**Posisi Purwokerto, lalu dua jadwal sah.** Karena Cirebon di jadwal ke-1, Purwokerto tidak boleh di jadwal ke-2 (menempel, petunjuk 5). Sisanya: PWT di jadwal ke-3 atau ke-4. Bandung dan Semarang mengisi dua slot sisa dengan urutan BDG sebelum SMG.",
              "```board",
              "title: Dua jadwal sah (hanya ini)",
              "head: auto",
              "Jadwal 1:: CRB@a | BDG@b | PWT@h | SMG@b | YGY@c | GRT@c",
              "Jadwal 2:: CRB@a | BDG@b | SMG@b | PWT@h | YGY@c | GRT@c",
              "note: Purwokerto (kotak tebal) di ke-3 atau ke-4. Yogyakarta dan Garut selalu di ke-5 dan ke-6.",
              "```",
            ].join("\n"),
            [
              "**Uji tiap opsi** di kedua jadwal.",
              "```board",
              "title: Tabel uji opsi",
              "head: Jadwal 1 | Jadwal 2 | Status",
              "Opsi A:: ✗@x | ✗@x | Mustahil@h",
              "Opsi B:: ✗@x | ✓@b | Mungkin@c",
              "Opsi C:: ✓@b | ✗@x | Mungkin@c",
              "Opsi D:: ✓@b | ✓@b | Pasti@n",
              "Opsi E:: ✓@b | ✓@b | Pasti@n",
              "note: Pertanyaannya \"tidak mungkin\", jadi jawabannya opsi yang gagal di semua jadwal: opsi A.",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi A` (Kereta tujuan Purwokerto berangkat pada jadwal ke-2)",
          shortcutNote:
            "Kontradiksi: dari rantai CRB sebelum BDG sebelum SMG dan SMG paling lambat di ke-5, Cirebon paling lambat di ke-3. Jika PWT di jadwal 2, Cirebon dilarang di 1 dan 3 (menempel) dan di 2 (dipakai PWT), jadi Cirebon harus di ke-4 atau lebih. Dua kesimpulan itu bertabrakan, maka mustahil.",
        },
      ],
      commonPitfall:
        "\"Lebih awal dari\" boleh berselisih berapa pun, sedangkan \"tepat satu jadwal setelah\" harus menempel. Tertukar keduanya membuat blok `YGY GRT` salah dibangun.",
      guided: {
        prompt: [
          "**Soal mini (jenis: pasti benar).** Lima kereta A, B, C, D, E berangkat pada jadwal ke-1 sampai ke-5.",
          "(1) A lebih awal dari B. (2) C tepat satu jadwal setelah D. (3) B tidak di jadwal ke-5. (4) E di jadwal ke-1 atau ke-2.",
          "```board",
          "title: Sudah dikerjakan: terjemahan petunjuk",
          "head: auto",
          "A@b | ... | B@b | _ | _",
          "D@a | C@a | _ | _ | _",
          "E@c | _ | _ | _ | _",
          "note: Baris 1 = urutan (1). Baris 2 = blok D C (2). Baris 3 = E di slot 1 atau 2 (4).",
          "```",
          "**Giliran Anda:** pakai pertanyaan \"siapa yang boleh di jadwal ke-5?\" untuk A, B, C, D, E. Siapa di jadwal ke-5 dan di jadwal berapa D?",
        ].join("\n"),
        reveal: [
          "A tidak boleh di ke-5 (harus lebih awal dari B). B tidak boleh di ke-5 (petunjuk 3). D tidak boleh di ke-5 (C harus tepat setelahnya, tidak ada ke-6). E tidak boleh di ke-5 (petunjuk 4). Satu-satunya yang boleh: C. Maka C di ke-5 dan D di ke-4.",
          "```board",
          "head: auto",
          "Jadwal 1:: A@b | E@c | B@b | D@a | C@a",
          "Jadwal 2:: E@c | A@b | B@b | D@a | C@a",
          "```",
          "**Jawaban: C di jadwal ke-5 dan D di jadwal ke-4, pada kedua jadwal sah.**",
        ].join("\n"),
      },
    },
    {
      stepNumber: "07",
      title: "Contoh 3: Peringkat Lima Peserta",
      explanation:
        "Pada soal **peringkat**, papannya bukan slot kosong melainkan **rantai** perbandingan. Jenis pertanyaan: tentukan peringkat ke-2 dan peringkat terendah. Kuncinya satu: seragamkan semua kalimat ke arah `>` (lebih tinggi di kiri), lalu gabungkan rantai yang punya anggota sama.",
      formula:
        "Seragamkan: `Lebih rendah → balik jadi >` | Gabung rantai: `Anggota sama jadi penyambung` | Syarat negatif: `Bukan tertinggi = ada yang di atas`",
      examples: [
        {
          sourceBadge: "Latihan HOTS 2026 · Peringkat dan Skor",
          timeTargetSec: 45,
          problem:
            "Lima peserta seleksi jabatan (Rani, Sinta, Tari, Umar, Wawan) memperoleh skor total berbeda tanpa ada nilai seri:\n(1) Skor Tari lebih tinggi daripada Umar, tetapi lebih rendah daripada Wawan.\n(2) Skor Rani lebih tinggi daripada Wawan, tetapi bukan yang tertinggi.\n(3) Di antara Rani dan Umar terdapat tepat dua peserta lain.\nSiapakah peserta dengan skor tertinggi kedua dan peserta dengan skor paling rendah berturut-turut?",
          options: [
            { id: "A", text: "Rani dan Umar", isCorrect: true },
            {
              id: "B",
              text: "Wawan dan Umar",
              isCorrect: false,
              trapReason:
                "Wawan tidak mungkin peringkat 2: di atasnya ada Rani dan Sinta (Sinta > Rani > Wawan).",
            },
            {
              id: "C",
              text: "Sinta dan Tari",
              isCorrect: false,
              trapReason: "Sinta peringkat 1, bukan 2. Tari peringkat 4, bukan terendah (Umar di bawahnya).",
            },
            {
              id: "D",
              text: "Rani dan Tari",
              isCorrect: false,
              trapReason: "Tari peringkat 4, bukan terendah, karena Tari lebih tinggi dari Umar (premis 1).",
            },
            {
              id: "E",
              text: "Wawan dan Sinta",
              isCorrect: false,
              trapReason: "Wawan peringkat 3 dan Sinta peringkat 1, keduanya salah posisi.",
            },
          ],
          steps: [
            [
              "**Legenda dan terjemahan.** Peringkat 1 = skor tertinggi, tanpa nilai seri. Kode: RAN Rani, SIN Sinta, TAR Tari, UMR Umar, WAW Wawan. Tanda `>` berarti \"skor lebih tinggi dari\".",
              "| Premis | Dalam bentuk rantai | Catatan |",
              "|---|---|---|",
              "| (1) Tari lebih tinggi dari Umar, lebih rendah dari Wawan | `WAW > TAR > UMR` | Dibalik jadi arah `>`. |",
              "| (2a) Rani lebih tinggi dari Wawan | `RAN > WAW` | Menyambung ke rantai (1). |",
              "| (2b) Rani bukan yang tertinggi | ada yang di atas Rani | Cari siapa yang bisa. |",
              "| (3) Di antara Rani dan Umar ada tepat dua peserta | selisih peringkat = 3 | **Pengecek**: tidak menurunkan apa pun. |",
            ].join("\n"),
            [
              "**Gabungkan premis (1) dan (2a).** Karena Rani > Wawan dan Wawan memimpin rantai (1), empat orang sudah berurutan.",
              "```chain",
              "title: Rantai gabungan",
              "RAN@a | (>) | WAW@b | (>) | TAR@b | (>) | UMR@b",
              "```",
            ].join("\n"),
            "**Satu orang tersisa: Sinta.** Premis (2b) menuntut ada yang di atas Rani. Karena Wawan, Tari, dan Umar semuanya di bawah Rani, satu-satunya yang bisa di atas Rani adalah Sinta, sehingga `SIN > RAN`.",
            [
              "**Rantai lengkap, lalu cek premis (3).** Antara Rani (peringkat 2) dan Umar (peringkat 5) ada Wawan dan Tari, tepat dua orang. Premis (3) terpenuhi.",
              "```board",
              "title: Peringkat 1 sampai 5 (kiri = tertinggi)",
              "head: 1 | 2 | 3 | 4 | 5",
              "SIN@c | RAN@h | WAW@b | TAR@b | UMR@h",
              "note: Kotak tebal = jawaban: peringkat ke-2 (Rani) dan peringkat terendah (Umar).",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi A` (Rani dan Umar)",
          shortcutNote:
            "\"Rani bukan #1\" ditambah semua orang lain berada di bawah Rani kecuali Sinta, jadi Sinta otomatis #1.",
        },
      ],
      commonPitfall:
        "Kalimat \"bukan yang tertinggi\" tampak sepele padahal justru mengunci peringkat 1. Premis (3) hanya pengecek: jangan buang waktu mencoba menurunkan sesuatu darinya.",
      guided: {
        prompt: [
          "**Soal mini (jenis: peringkat).** Empat peserta Dina, Edo, Fani, Gita. (1) Dina lebih tinggi dari Edo, dan Edo lebih tinggi dari Fani. (2) Gita lebih tinggi dari Edo, tetapi bukan yang tertinggi.",
          "```chain",
          "title: Sudah dikerjakan: rantai dari premis (1)",
          "Dina@a | (>) | Edo@b | (>) | Fani@b",
          "```",
          "**Giliran Anda:** di mana Gita harus diletakkan pada rantai? Siapa peringkat ke-2?",
        ].join("\n"),
        reveal: [
          "Gita > Edo, jadi Gita di atas Edo. Gita bukan tertinggi, jadi ada yang di atasnya. Satu-satunya yang bisa adalah Dina. Gita masuk di antara Dina dan Edo.",
          "```chain",
          "Dina@a | (>) | Gita@h | (>) | Edo@b | (>) | Fani@b",
          "```",
          "**Jawaban: Gita peringkat ke-2.**",
        ].join("\n"),
      },
    },
    {
      stepNumber: "08",
      title: "Contoh 4: Rute Bus dan Arah Panah",
      explanation:
        "Soal **rute** memakai graf, bukan papan slot. Setiap halte adalah titik (simpul), setiap hubungan adalah panah. Panah satu arah **tidak boleh dilewati terbalik**. Kuncinya membuat tabel **\"dari → ke\"** untuk setiap halte, lalu menelusuri dari halte awal.",
      formula:
        "Gambar: `Titik = halte, panah = jalur` | Tabel: `Dari → ke tiap halte` | Telusur: `Mulai dari simpul awal`",
      examples: [
        {
          sourceBadge: "Latihan HOTS 2026 · Jaringan Rute dan Jalur",
          timeTargetSec: 45,
          problem:
            "Jaringan bus pengumpan melayani 5 halte (P, Q, R, S, T) dengan rute berikut:\n- Jalur dua arah: P ↔ Q dan R ↔ T.\n- Jalur satu arah saja: Q → R, R → S, S → P, dan Q → T.\nSeorang penumpang berangkat dari Halte S menuju Halte T dengan syarat maksimal 3 segmen (satu segmen = satu panah antar halte) dan tidak boleh melewati Halte R. Rute manakah yang memenuhi seluruh syarat?",
          options: [
            { id: "A", text: "S → P → Q → T", isCorrect: true },
            {
              id: "B",
              text: "S → P → Q → R → T",
              isCorrect: false,
              trapReason: "Melanggar dua syarat sekaligus: melewati Halte R dan memakai 4 segmen (lebih dari 3).",
            },
            {
              id: "C",
              text: "S → R → T",
              isCorrect: false,
              trapReason:
                "Melewati Halte R yang dilarang, dan tidak ada panah S → R (yang ada R → S, satu arah).",
            },
            {
              id: "D",
              text: "S → Q → T",
              isCorrect: false,
              trapReason: "Tidak ada panah S → Q. Dari S hanya ada panah ke P.",
            },
            {
              id: "E",
              text: "S → P → T",
              isCorrect: false,
              trapReason: "Tidak ada panah P → T. Dari P hanya ada panah ke Q.",
            },
          ],
          steps: [
            [
              "**Gambar grafnya.** Satu titik per halte, panah satu arah dan dua arah dibedakan. S adalah awal, T tujuan, R dilarang.",
              "```graph",
              "title: Jaringan lima halte",
              "node: P 0 0",
              "node: Q 1 0",
              "node: R 2 0 ban",
              "node: S 0 1 start",
              "node: T 2 1 goal",
              "edge: P = Q",
              "edge: R = T",
              "edge: Q > R",
              "edge: R > S",
              "edge: S > P",
              "edge: Q > T",
              "```",
            ].join("\n"),
            [
              "**Tabel \"dari → ke\".** Dari gambar, tulis ke halte mana saja tiap halte bisa menuju.",
              "| Dari | Bisa menuju |",
              "|---|---|",
              "| P | Q |",
              "| Q | P, R, T |",
              "| R | S, T |",
              "| S | P |",
              "| T | R |",
            ].join("\n"),
            "**Telusuri dari S.** Baris S hanya berisi P, karena hanya ada satu panah yang berpangkal di S. Maka langkah pertama pasti `S → P`. Baris P hanya berisi Q, jadi `P → Q`. Dari Q ada tiga pilihan: P (kembali, tidak berguna), R (dilarang), dan T. Maka `Q → T`.",
            "**Cek syarat.** Rute `S → P → Q → T` memakai 3 segmen (maksimal 3, lolos) dan tidak melewati R (lolos). Transit hanya 2 halte: P dan Q.",
          ],
          answer: "`Opsi A` (S → P → Q → T)",
          shortcutNote:
            "Mulai dari S dan baca baris \"dari → ke\" milik S. Hanya ada satu pilihan, jadi rutenya hampir otomatis.",
        },
      ],
      commonPitfall:
        "Menganggap panah R → S berarti S → R juga ada. Panah satu arah hanya boleh dilewati searah.",
      guided: {
        prompt: [
          "**Soal mini (jenis: rute).** Halte W, X, Y, Z. Jalur satu arah: W → X, W → Y, X → Z, Y → X, Y → Z. Dari W ke Z, maksimal 3 segmen, tidak boleh melewati X.",
          "| Dari | Bisa menuju |",
          "|---|---|",
          "| W | X, Y |",
          "| X | Z |",
          "| Y | X, Z |",
          "**Giliran Anda:** telusuri dari W tanpa menyentuh X. Rute apa yang memenuhi syarat?",
        ].join("\n"),
        reveal: [
          "Dari W ada dua pilihan: X (dilarang) dan Y. Maka `W → Y`. Dari Y ada X (dilarang) dan Z. Maka `Y → Z`.",
          "```chain",
          "W@a | (→) | Y@b | (→) | Z@h",
          "```",
          "**Jawaban: W → Y → Z** (2 segmen, 1 transit, tidak melewati X).",
        ].join("\n"),
      },
    },
  ],
  strategyLadder: {
    basicLabel: "Cara Mencoba Opsi",
    basic:
      "Ambil opsi A sampai E satu per satu, lalu uji terhadap semua petunjuk. Pasti benar tetapi lambat.",
    standardLabel: "Metode 5 Langkah",
    standard:
      "Papan, terjemah, blok, hitung, uji. Tulis semua susunan sah, lalu uji opsi dengan tabel ✓ dan ✗ sesuai jenis pertanyaannya.",
    shortcutLabel: "Trik 45 Detik",
    shortcut:
      "Cari kandidat yang terpaksa mengisi celah, atau cari kontradiksi langsung. Dipakai setelah metode dikuasai, bukan sebelumnya.",
    analysis:
      "Papan 10 detik di awal menghemat waktu: Anda tidak perlu membaca ulang paragraf petunjuk setiap kali menguji satu opsi dari lima.",
  },
  decisionTree: [
    {
      step: "Pilih Bentuk Gambar",
      question: "Apa bentuk masalah pada soal analitis ini?",
      branches: [
        {
          condition: "Urutan atau jadwal",
          outcome: "Papan slot 1 sampai N",
          rule: "Kemas petunjuk jadi blok, hitung muat, cari celah.",
        },
        {
          condition: "Peringkat atau skor",
          outcome: "Rantai dengan tanda >",
          rule: "Seragamkan arah, lalu gabungkan rantai yang punya anggota sama.",
        },
        {
          condition: "Rute atau jalur",
          outcome: "Graf titik dan panah",
          rule: "Buat tabel dari → ke, lalu telusuri dari simpul awal.",
        },
        {
          condition: "Susunan melingkar",
          outcome: "Pindah ke Modul 33",
          rule: "Meja bundar punya teknik sendiri (berhadapan, apit).",
        },
      ],
    },
    {
      step: "Pilih Cara Uji Opsi",
      question: "Apa kata kunci pertanyaannya?",
      branches: [
        {
          condition: "\"Pasti benar\" atau \"selalu\"",
          outcome: "Uji di semua susunan sah",
          rule: "Satu susunan gagal berarti bukan pasti.",
        },
        {
          condition: "\"Mungkin\" atau \"dapat terjadi\"",
          outcome: "Cari satu susunan sah yang cocok",
          rule: "Satu cocok sudah cukup.",
        },
        {
          condition: "\"Tidak mungkin\" atau \"pasti salah\"",
          outcome: "Cari opsi yang gagal di semua susunan",
          rule: "Atau cari kontradiksi langsung dari petunjuk.",
        },
      ],
    },
  ],
  examBridge: {
    cpnsApplication:
      "Mengamankan soal TIU analitis berbentuk urutan, jadwal, peringkat, dan rute pada SKD CPNS 2026 dalam sekitar 45 detik per soal.",
    bumnApplication:
      "Dipakai pada subtes penalaran diagram dan penjadwalan dalam TKD BUMN.",
    lpdpScoringImpact:
      "Mempercepat blok analytical reasoning pada TBS LPDP karena jenis pertanyaannya sama.",
  },
  questions: [
    {
      id: "m32-q1",
      difficulty: "Dasar",
      question:
        "Pada soal urutan dermaga 1 sampai 6 (barat ke timur), tertulis \"Elang berada tepat dua dermaga di sebelah timur Dewa\". Jika Dewa berada di dermaga 2, Elang berada di dermaga ...",
      options: ["dermaga 3", "dermaga 4", "dermaga 5", "dermaga 1"],
      correctAnswer: "dermaga 4",
      ruleReference: "Kamus frasa: tepat dua di timur",
      explanation: [
        "\"Tepat dua dermaga di timur\" berarti posisi Elang = posisi Dewa + 2 = 4. Ada 1 slot (dermaga 3) di antara keduanya.",
        "```board",
        "head: auto",
        "_ | D@a | _ | E@b | _ | _",
        "note: Dermaga 3 adalah slot di antara. Dermaga 1 ada di barat, jadi tidak mungkin (timur = nomor besar).",
        "```",
      ].join("\n"),
    },
    {
      id: "m32-q2",
      difficulty: "Dasar",
      question:
        "Sebuah soal urutan 4 slot menghasilkan tepat dua susunan sah: Susunan 1 = A B C D dan Susunan 2 = B A C D. Pernyataan yang mungkin benar tetapi tidak pasti adalah ...",
      options: [
        "A berada di slot 1",
        "C berada di slot 3",
        "D berada di slot 1",
        "B berada di slot 1 atau slot 2",
      ],
      correctAnswer: "A berada di slot 1",
      ruleReference: "Tiga jenis pertanyaan",
      explanation: [
        "Uji tiap pernyataan di kedua susunan.",
        "```board",
        "head: Susunan 1 | Susunan 2 | Status",
        "A di slot 1:: ✓@b | ✗@x | Mungkin@h",
        "C di slot 3:: ✓@b | ✓@b | Pasti@n",
        "D di slot 1:: ✗@x | ✗@x | Mustahil@n",
        "B di slot 1 atau 2:: ✓@b | ✓@b | Pasti@n",
        "```",
        "Hanya \"A di slot 1\" yang benar di sebagian susunan, jadi mungkin tetapi tidak pasti.",
      ].join("\n"),
    },
    {
      id: "m32-q3",
      difficulty: "Menengah",
      question:
        "Lima jadwal wawancara (P, Q, R, S, T) berlangsung Senin sampai Jumat. Q lebih dulu dari T. R tepat sesudah S. Jika P pada Rabu dan R pada Selasa, siapakah yang bertugas hari Jumat?",
      options: ["T", "S", "Q", "R"],
      correctAnswer: "T",
      ruleReference: "Jadwal berantai dan blok rapat",
      explanation: [
        "R pada Selasa dan R tepat sesudah S, jadi S pada Senin. P pada Rabu. Sisa Kamis dan Jumat untuk Q dan T dengan Q lebih dulu dari T.",
        "```board",
        "head: Senin | Selasa | Rabu | Kamis | Jumat",
        "S@a | R@a | P@c | Q@b | T@h",
        "```",
      ].join("\n"),
    },
    {
      id: "m32-q4",
      difficulty: "Menengah",
      question:
        "Empat peserta Ayu, Budi, Citra, dan Dedi memiliki skor berbeda. (1) Ayu lebih tinggi dari Budi. (2) Citra lebih rendah dari Budi. (3) Dedi lebih rendah dari Ayu, tetapi bukan yang terendah. Pernyataan yang pasti benar adalah ...",
      options: [
        "Citra berada di peringkat terendah",
        "Budi berada di peringkat kedua",
        "Dedi berada di peringkat ketiga",
        "Ayu berada di peringkat kedua",
      ],
      correctAnswer: "Citra berada di peringkat terendah",
      ruleReference: "Peringkat dan status pernyataan",
      explanation: [
        "Ayu paling atas (lebih tinggi dari Budi dan Dedi). Dedi bukan terendah, jadi ada yang lebih rendah dari Dedi: hanya Citra yang bisa. Budi dan Dedi saling bebas, jadi ada dua susunan sah.",
        "```chain",
        "title: Susunan sah 1 dan 2",
        "Ayu@a | (>) | Budi@b | (>) | Dedi@b | (>) | Citra@h",
        "Ayu@a | (>) | Dedi@b | (>) | Budi@b | (>) | Citra@h",
        "```",
        "Citra terendah di kedua susunan (pasti). Budi kedua dan Dedi ketiga masing-masing hanya benar di satu susunan (mungkin). Ayu kedua mustahil.",
      ].join("\n"),
    },
    {
      id: "m32-q5",
      difficulty: "Lanjutan",
      question:
        "Rute searah tersedia: A → B, B → C, C → A, dan B → D. Dari simpul C ke simpul D tanpa mengulang halte, lintasan sah adalah ...",
      options: ["C → A → B → D", "C → B → D", "C → D langsung", "C → A → D"],
      correctAnswer: "C → A → B → D",
      ruleReference: "Graf jalur searah",
      explanation: [
        "Baca baris \"dari → ke\" milik C: hanya ada C → A. Dari A hanya ada A → B. Dari B ada B → C (kembali, tidak boleh mengulang) dan B → D.",
        "```graph",
        "node: A 0 0",
        "node: B 1 0",
        "node: C 0 1 start",
        "node: D 2 0 goal",
        "edge: A > B",
        "edge: B > D",
        "edge: B > C",
        "edge: C > A",
        "```",
        "Tidak ada panah C → B, C → D, atau A → D, jadi tiga opsi lain mustahil.",
      ].join("\n"),
    },
  ],
  errorSpottingTasks: [
    {
      id: "m32-e1",
      flawLocation: "Menguji pernyataan \"pasti benar\"",
      flawedWork:
        "Menemukan satu susunan sah di mana Opsi D benar, lalu menyimpulkan Opsi D pasti benar.",
      correctedWork:
        "Uji Opsi D di semua susunan sah. Bila gagal di satu saja, Opsi D hanya mungkin benar, bukan pasti.",
      reason:
        "Satu susunan yang cocok hanya membuktikan status **mungkin**. Status **pasti** menuntut kecocokan di semua susunan sah.",
    },
    {
      id: "m32-e2",
      flawLocation: "Jalur satu arah pada rute",
      flawedWork: "Diketahui `Q → R` (satu arah), lalu memilih lintasan `R → Q → T`.",
      correctedWork:
        "Cek tanda panah di graf. Jalur `Q → R` tidak boleh dilewati mundur sebagai `R → Q`.",
      reason: "Hanya jalur dua arah (`↔`) yang sah dilewati bolak-balik.",
    },
  ],
};
