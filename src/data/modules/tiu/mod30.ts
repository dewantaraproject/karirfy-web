import type { LearningModule } from "../../../types/modules";

const PHASE8_NAME = "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)";

const md = (...lines: string[]) => lines.join("\n");

/**
 * Modul 30 ditulis ulang mengikuti Audit Modul 32 (6 Des 2026): tujuan, kamus mini,
 * kamus frasa, jenis pertanyaan, alat sah (kontraposisi, De Morgan), Metode 5 Langkah,
 * lima contoh dengan latihan terbimbing, lalu rangkuman kaidah.
 * Semua status opsi diverifikasi dengan enumerasi penuh (scratch/v30.js).
 */
export const MOD_30: LearningModule = {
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
  mentalModelIntro: md(
    "### Tujuan dan peta modul",
    "Soal **silogisme** (deduksi) memberi beberapa **premis**, yaitu pernyataan yang dianggap benar, lalu meminta **simpulan yang pasti benar**. Tidak ada tebakan dan tidak perlu pengetahuan di luar soal. Yang diuji hanya satu hal: apakah simpulan itu benar di **semua keadaan** yang cocok dengan premis.",
    "Modul ini membahas lima soal Paket 1 (#32, #35, #37, #49, #52) yang mewakili tiga bentuk: **implikasi** (jika-maka dan hanya jika), **kuantor** (semua, sebagian, tidak ada), dan **gabungan** keduanya dengan kata dan/atau.",
    "```steps",
    "title: Peta belajar modul ini (ikuti urutannya)",
    "Kamus mini | Kenali istilah sebelum dipakai",
    "Kamus frasa | Kalimat soal menjadi simbol dan gambar",
    "Jenis pertanyaan | Pasti, mungkin, mustahil, dan contoh tandingan",
    "Alat yang sah | Empat jalan aman, dua jalan jebakan, De Morgan",
    "Metode 5 Langkah | Legenda, terjemah, fakta, tarik, uji",
    "5 contoh | Hanya jika, kuantor, rantai, De Morgan, gabungan",
    "Latihan terbimbing | Anda isi langkah terakhir",
    "Rangkuman | Kaidah utama di akhir",
    "```",
    "Setelah modul ini Anda bisa: **(1)** menerjemahkan premis menjadi panah dan lingkaran, **(2)** menarik simpulan hanya lewat jalan yang sah, **(3)** menggugurkan opsi dengan satu contoh tandingan.",
  ),
  goldenRules: [
    "**Terjemahkan dulu ke simbol.** 'P hanya jika Q' dan 'jika P maka Q' sama-sama `P → Q`: syarat wajib Q ada di kanan panah. Kalimat 'P jika Q' tanpa kata 'hanya' justru `Q → P`.",
    "**Hanya dua cara membalik arah yang sah:** Ponens (P benar maka Q benar) dan Tollens atau kontraposisi (Q salah maka P salah). Konvers `Q → P` dan invers `¬P → ¬Q` tidak sah.",
    "**De Morgan membalik dan/atau.** `¬(A ∧ B)` setara `¬A ∨ ¬B` (cukup satu gagal, tidak ditunjuk yang mana), dan `¬(A ∨ B)` setara `¬A ∧ ¬B` (keduanya gagal).",
    "**Kuantor digambar sebagai lingkaran.** 'Semua A adalah B' menaruh A di dalam B. 'Sebagian' hanya menjamin minimal satu anggota: jangan menaikkannya jadi 'semua' dan jangan memindahkannya ke himpunan lain.",
    "**Simpulan sah = benar di semua keadaan yang cocok dengan premis.** Satu contoh tandingan sudah menggugurkan sebuah opsi.",
    "**'Tidak diketahui' bukan 'salah'.** Hal yang tidak disebut fakta (masa kerja di #49, kuorum di #52) tidak boleh dipakai sebagai alasan, dan opsi yang menebaknya bukan jawaban.",
  ],
  sections: [
    {
      stepNumber: "01",
      title: "Kamus Mini: Kenali Istilah Sebelum Dipakai",
      explanation: md(
        "Setiap istilah di bawah dipakai persis seperti ini di seluruh modul. Satu konsep hanya punya satu nama.",
        "| Istilah | Artinya | Contoh |",
        "|---|---|---|",
        "| **Premis** | Pernyataan dari soal yang dianggap benar. | 'Setiap ASN wajib apel pagi' |",
        "| **Fakta** | Premis khusus tentang satu orang atau satu benda. | 'Budi masa kerjanya 1 tahun' |",
        "| **Simpulan** | Pernyataan baru yang diturunkan dari premis. | 'Budi tidak ikut diklat' |",
        "| **Simpulan sah** | Pasti benar bila semua premis benar. Tidak ada keadaan yang membuatnya salah. | `P → Q` dan `P` memberi `Q` |",
        "| **Simpulan tidak sah** | Terdengar masuk akal tetapi bisa salah di sebagian keadaan. | Dari `P → Q` dan `Q`, menyimpulkan `P` |",
        "| **Implikasi** | Kalimat jika-maka, ditulis `P → Q`. P = pemicu, Q = akibat. | Jika hujan maka jalan basah: `hujan → basah` |",
        "| **Negasi** | Kebalikan nilai benar-salah, ditulis `¬P` dan dibaca 'bukan P'. | `¬basah` = jalan tidak basah |",
        "| **Dan (konjungsi)** | Dua hal harus benar bersamaan, ditulis `A ∧ B`. | Lulus administrasi `∧` lolos SKD |",
        "| **Atau (disjungsi)** | Cukup satu benar, keduanya boleh, ditulis `A ∨ B`. | Membawa KTP `∨` paspor |",
        "| **Kuantor** | Kata jumlah: semua, sebagian, tidak ada. | 'Semua pegawai tetap ...' |",
        "| **Himpunan dan anggota** | Himpunan = kumpulan benda sejenis, digambar sebagai lingkaran. Anggota = satu titik di dalamnya. | Himpunan pegawai tetap, anggotanya Budi |",
        "| **Irisan** | Bagian dua lingkaran yang tumpang tindih: anggota kedua himpunan sekaligus. | Pegawai tetap yang bertugas di daerah 3T |",
        "| **Kontraposisi** | Implikasi dibalik dan kedua sisinya diingkari: `P → Q` setara `¬Q → ¬P`. | `¬basah → ¬hujan` |",
        "| **Konvers dan invers** | Konvers `Q → P`. Invers `¬P → ¬Q`. Keduanya tidak setara dengan `P → Q`. | Jalan basah belum tentu karena hujan |",
        "| **Ponens dan Tollens** | Ponens: P benar maka Q benar. Tollens: Q salah maka P salah. | Jalan tidak basah, jadi tidak hujan |",
        "| **De Morgan** | Aturan mengingkari gabungan: dan berubah jadi atau, atau berubah jadi dan. | `¬(A ∧ B)` jadi `¬A ∨ ¬B` |",
        "```venn",
        "title: Satu gambar untuk empat istilah: lingkaran = himpunan, titik = anggota",
        "mode: nested",
        "sets: Pegawai tetap | Pegawai senior",
        "dot: Budi | 2",
        "dot: Rina | 1",
        "dot: Tono | 0",
        "note: Semua pegawai senior adalah pegawai tetap, jadi lingkaran senior ada di dalam lingkaran tetap. Budi senior, Rina tetap tetapi bukan senior, Tono bukan pegawai tetap.",
        "```",
      ),
      commonPitfall:
        "Menyamakan 'simpulan sah' dengan 'simpulan masuk akal'. Yang diuji hanya apakah simpulan pasti benar dari premis, bukan apakah ia terdengar benar.",
    },
    {
      stepNumber: "02",
      title: "Kamus Frasa: Dari Kalimat Soal ke Simbol dan Gambar",
      explanation: md(
        "Setiap kalimat premis punya satu bentuk simbol atau gambar. Hafalkan pasangannya, lalu setiap premis cukup ditulis sebagai **satu baris**.",
        "| Kalimat di soal | Simbol atau gambar | Catatan |",
        "|---|---|---|",
        "| P hanya jika Q | `P → Q` | 'Hanya' menaruh Q di kanan sebagai syarat wajib. |",
        "| P hanya dapat terjadi apabila Q | `P → Q` | Sama persis dengan baris di atas. |",
        "| Jika P maka Q | `P → Q` | Bentuk baku. |",
        "| P jika Q (tanpa 'hanya') | `Q → P` | Arah terbalik! Q cukup untuk P. |",
        "| Hanya jika A dan B | `... → (A ∧ B)` | Dua syarat wajib sekaligus. |",
        "| Hanya jika A atau B | `... → (A ∨ B)` | Cukup satu syarat. |",
        "| Semua A adalah B | A di dalam B | Gambar lingkaran bersarang. |",
        "| Sebagian A adalah B | Ada titik di irisan A dan B | Minimal satu, bisa juga semua. |",
        "| Tidak ada A yang B | A dan B terpisah | Dua lingkaran tidak bersentuhan. |",
        "| Sebagian A bukan B | Ada titik A di luar B | Minimal satu. |",
        "| tidak, belum, bukan | `¬` | Ingkaran pernyataan di depannya. |",
        "```venn",
        "title: Semua A adalah B",
        "mode: nested",
        "sets: B | A",
        "dot: x | 2",
        "note: Setiap titik di A pasti ada di B. Titik di B belum tentu di A.",
        "```",
        "```venn",
        "title: Sebagian A adalah B",
        "mode: overlap",
        "sets: A | B",
        "dot: x | 12",
        "note: Titik x di irisan membuktikan minimal satu A adalah B. A yang lain boleh di luar B, boleh juga di dalam.",
        "```",
        "```venn",
        "title: Tidak ada A yang B",
        "mode: disjoint",
        "sets: A | B",
        "dot: x | 1",
        "dot: y | 2",
        "note: Tidak ada titik yang berada di dua lingkaran sekaligus.",
        "```",
      ),
      commonPitfall:
        "Membaca 'sebagian' seperti bahasa sehari-hari ('sebagian, bukan semuanya'). Dalam logika, 'sebagian' hanya berarti minimal satu, jadi semuanya pun masih mungkin.",
    },
    {
      stepNumber: "03",
      title: "Tiga Jenis Pertanyaan dan Cara Mengujinya",
      explanation: md(
        "Setelah semua premis diterjemahkan, tersisa **beberapa keadaan yang cocok** dengan premis. Anggap tiap keadaan sebagai satu 'dunia'. Setiap opsi soal dinilai di semua dunia itu.",
        "| Status opsi | Artinya | Cara uji | Kata kunci soal |",
        "|---|---|---|---|",
        "| **Pasti benar (sah)** | Benar di semua dunia yang cocok dengan premis. | Cari contoh tandingan. Tidak ada berarti pasti. | 'pasti benar', 'simpulan yang sah' |",
        "| **Mungkin (tidak dijamin)** | Benar di sebagian dunia, salah di sebagian lain. | Cukup temukan satu dunia benar dan satu dunia salah. | 'mungkin', 'dapat terjadi' |",
        "| **Mustahil** | Salah di semua dunia karena bertentangan dengan premis atau fakta. | Tunjukkan premis yang dilanggar. | 'tidak mungkin', 'pasti salah' |",
        "**Contoh tandingan** adalah satu dunia yang cocok dengan semua premis tetapi membuat opsi salah. Bila Anda menemukannya, opsi itu **tidak sah**, seindah apa pun bunyinya.",
        "```board",
        "title: Premis 'jika hujan maka jalan basah' menyisakan tiga dunia",
        "head: Hujan | Jalan basah | Cocok premis?",
        "Dunia 1:: Ya@b | Ya@b | Ya@h",
        "Dunia 2:: Tidak@n | Ya@b | Ya@h",
        "Dunia 3:: Tidak@n | Tidak@n | Ya@h",
        "Dunia 4:: Ya@b | Tidak@x | Dilarang@x",
        "note: Dunia 4 dilarang premis. Pada Dunia 2 jalan basah tanpa hujan (misalnya disiram), jadi 'jalan basah, maka hujan' punya contoh tandingan dan tidak sah.",
        "```",
      ),
      commonPitfall:
        "Menganggap opsi 'mungkin' sebagai opsi yang salah lalu mencoret tanpa menguji. Opsi mungkin tidak salah, ia hanya tidak pasti. Kelima soal Paket 1 di modul ini memasang banyak pengecoh jenis tersebut.",
    },
    {
      stepNumber: "04",
      title: "Alat yang Sah: Empat Jalan Aman, Dua Jalan Jebakan, dan De Morgan",
      explanation: md(
        "Semua simpulan sah di modul ini hanya lahir dari enam alat di bawah. Jika sebuah simpulan tidak bisa dihasilkan lewat salah satunya, anggap tidak sah.",
        "| Alat | Premis | Simpulan | Status |",
        "|---|---|---|---|",
        "| Ponens | `P → Q` dan `P` | `Q` | Sah |",
        "| Tollens | `P → Q` dan `¬Q` | `¬P` | Sah |",
        "| Kontraposisi | `P → Q` | `¬Q → ¬P` | Sah |",
        "| Berantai | `P → Q` dan `Q → R` | `P → R` | Sah |",
        "| Konvers | `P → Q` dan `Q` | `P` | **Tidak sah** |",
        "| Invers | `P → Q` dan `¬P` | `¬Q` | **Tidak sah** |",
        "```chain",
        "title: Satu premis, dua arah baca: yang sah dan yang tidak",
        "¬Q@x | (Tollens) | ¬P@h",
        "Q@n | (konvers, tidak sah) | P@n",
        "```",
        "**De Morgan** dipakai saat sisi akibat atau sisi syarat berupa gabungan:",
        "| Ingkaran | Setara dengan | Maknanya |",
        "|---|---|---|",
        "| `¬(A ∧ B)` | `¬A ∨ ¬B` | Cukup salah satu gagal untuk menggagalkan gabungan, tetapi belum tahu yang mana. |",
        "| `¬(A ∨ B)` | `¬A ∧ ¬B` | Gabungan 'atau' gagal hanya bila kedua anggotanya gagal. |",
        "```board",
        "title: Bukti De Morgan untuk dan: ingkaran hanya salah di Dunia 1",
        "head: A | B | A dan B | Ingkaran | Bukan A atau bukan B",
        "Dunia 1:: Benar@b | Benar@b | Benar@b | Salah@x | Salah@x",
        "Dunia 2:: Benar@b | Salah@x | Salah@x | Benar@h | Benar@h",
        "Dunia 3:: Salah@x | Benar@b | Salah@x | Benar@h | Benar@h",
        "Dunia 4:: Salah@x | Salah@x | Salah@x | Benar@h | Benar@h",
        "note: Dua kolom terakhir identik di keempat dunia, itulah arti 'setara'.",
        "```",
      ),
      diagram: {
        kind: "logic-implication",
        title: "Papan Kaidah Implikasi: Ponens, Tollens, Kontraposisi dan Jebakan",
        caption: "Bandingkan jalur sah dengan jalur terlarang konvers dan invers.",
      },
      formula: "Sah: `Ponens` | `Tollens` | `Kontraposisi` | `Berantai`    Jebakan: `Konvers` | `Invers`",
      commonPitfall:
        "Membalik 'hanya jika' menjadi 'jika'. Dari 'diklat hanya jika masa kerja minimal 2 tahun', masa kerja 3 tahun belum menjamin diklat. Yang pasti: masa kerja 1 tahun berarti tidak ada diklat.",
    },
    {
      stepNumber: "05",
      title: "Metode 5 Langkah: Legenda, Terjemah, Fakta, Tarik, Uji",
      explanation: md(
        "Lima contoh berikutnya memakai metode yang sama persis. Inilah yang Anda lakukan di ujian.",
        "```steps",
        "title: Metode 5 Langkah (target 45 detik)",
        "Legenda | Beri kode 3 huruf pada tiap pernyataan dasar",
        "Terjemah | Satu premis menjadi satu baris panah atau lingkaran",
        "Fakta | Tulis fakta khusus (benar atau diingkari) sebagai simbol",
        "Tarik | Pakai alat sah: Ponens, Tollens, berantai, De Morgan, Venn",
        "Uji | Nilai tiap opsi, cari contoh tandingan",
        "```",
        "| Langkah | Apa yang dilakukan | Pertanyaan pemandu |",
        "|---|---|---|",
        "| 1. Legenda | Beri kode 3 huruf, misalnya `USL` = diusulkan. Kode berbeda tiap soal supaya tidak bentrok. | Apa saja pernyataan dasarnya? |",
        "| 2. Terjemah | Ubah tiap premis memakai Kamus Frasa. Tandai kata 'hanya', 'dan', 'atau', 'semua', 'sebagian'. | Arah panahnya ke mana? |",
        "| 3. Fakta | Tulis fakta yang diketahui, misalnya `UJI` benar dan `¬BKS`. | Fakta apa yang sudah pasti? |",
        "| 4. Tarik | Mulai dari fakta, jalankan Ponens atau Tollens satu langkah demi satu langkah. Setiap langkah punya satu alasan. | Alat sah mana yang cocok? |",
        "| 5. Uji | Beri status tiap opsi: pasti, mungkin, mustahil. Opsi mungkin dan mustahil dicoret. | Adakah contoh tandingan? |",
        "```bars",
        "title: Anggaran waktu usulan (detik), total 45",
        "unit: dtk",
        "Legenda dan terjemah | 15 | b",
        "Fakta | 5 | b",
        "Tarik | 15 | a",
        "Uji opsi | 10 | h",
        "note: Usulan awal, sesuaikan dengan kecepatan Anda. Trik Cepat di tiap contoh boleh dipakai setelah metodenya dikuasai, bukan sebagai pengganti penjelasan.",
        "```",
      ),
      commonPitfall:
        "Membaca opsi dulu lalu mencari premis yang 'mirip'. Tarik simpulan dari fakta lebih dulu, baru cocokkan dengan opsi.",
    },
    {
      stepNumber: "06",
      title: "Contoh 1: 'Hanya Jika' dan Tollens Berantai (#32)",
      explanation:
        "Soal klasik syarat wajib. Jenis pertanyaan: **simpulan yang pasti benar**. Fakta khusus: berkas Damar **tidak diteruskan** padahal uji kompetensinya selesai. Teknik: **Tollens pada premis (2), lalu Tollens pada premis (1)**.",
      formula:
        "Jenis soal: `Pasti benar` | Teknik: `Tollens berantai` | Kata kunci: `hanya jika = syarat wajib di kanan`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #32",
          timeTargetSec: 45,
          problem:
            "Cermati ketentuan pengusulan kenaikan pangkat pilihan aparatur berikut:\n(1) Seorang pegawai hanya dapat diusulkan naik pangkat pilihan jika ia meraih predikat kinerja sangat baik dua tahun berturut-turut.\n(2) Jika seorang pegawai meraih predikat kinerja sangat baik dua tahun berturut-turut dan menyelesaikan uji kompetensi jabatan, maka berkasnya diteruskan ke tim penilai pusat.\n(3) Damar telah menyelesaikan uji kompetensi jabatan, tetapi berkasnya tidak diteruskan ke tim penilai pusat.\nBerdasarkan ketiga pernyataan tersebut tanpa menambahkan asumsi di luar informasi, simpulan yang pasti benar adalah ...",
          options: [
            {
              id: "A",
              text: "Setiap pegawai berpredikat kinerja sangat baik dua tahun berturut-turut pasti diusulkan naik pangkat.",
              isCorrect: false,
              trapReason:
                "Tidak dijamin. Premis (1) memakai 'hanya jika', jadi kinerja sangat baik hanya syarat wajib, bukan jaminan diusulkan. Bisa ada pegawai berkinerja sangat baik yang tidak diusulkan.",
            },
            {
              id: "B",
              text: "Damar tidak dapat diusulkan naik pangkat pilihan pada periode evaluasi kepegawaian tersebut.",
              isCorrect: true,
            },
            {
              id: "C",
              text: "Damar belum menyelesaikan uji kompetensi jabatan sehingga berkasnya tidak diteruskan ke pusat.",
              isCorrect: false,
              trapReason:
                "Mustahil. Premis (3) menyatakan Damar sudah menyelesaikan uji kompetensi jabatan.",
            },
            {
              id: "D",
              text: "Setiap pegawai yang berkasnya diteruskan ke tim penilai pusat pasti langsung diusulkan naik pangkat.",
              isCorrect: false,
              trapReason:
                "Tidak dijamin. Tidak ada premis yang menyatakan berkas diteruskan membuat pegawai diusulkan. Premis (2) berarah dari syarat ke berkas, bukan sebaliknya.",
            },
            {
              id: "E",
              text: "Damar meraih predikat kinerja sangat baik dua tahun berturut-turut, tetapi gagal naik pangkat.",
              isCorrect: false,
              trapReason:
                "Mustahil. Jika Damar berkinerja sangat baik dan sudah lulus uji kompetensi, premis (2) memaksa berkasnya diteruskan, padahal premis (3) menyatakan tidak diteruskan.",
            },
          ],
          steps: [
            [
              "**Legenda dan jenis soal.** Karena soal meminta simpulan pasti benar, setiap opsi harus lolos uji contoh tandingan. Kode soal ini:",
              "```board",
              "title: Legenda soal #32",
              "head: USL | KIN | UJI | BKS",
              "Artinya:: Diusulkan naik pangkat@a | Kinerja sangat baik 2 tahun@b | Uji kompetensi selesai@b | Berkas diteruskan@b",
              "```",
            ].join("\n"),
            [
              "**Terjemahkan premis.** Satu premis satu baris. Karena 'hanya jika' menaruh syarat di kanan, premis (1) berbentuk `USL → KIN`.",
              "| Premis | Kata kunci | Bentuk |",
              "|---|---|---|",
              "| (1) hanya dapat diusulkan jika kinerja sangat baik | hanya jika | `USL → KIN` |",
              "| (2) jika kinerja sangat baik dan uji selesai, maka berkas diteruskan | jika-maka, dan | `(KIN ∧ UJI) → BKS` |",
              "| (3) Damar: uji selesai, berkas tidak diteruskan | fakta | `UJI` benar dan `¬BKS` |",
              "```venn",
              "title: Premis (1) digambar: yang diusulkan pasti ada di dalam kinerja sangat baik",
              "mode: nested",
              "sets: Kinerja sangat baik | Diusulkan",
              "dot: Pegawai X | 2",
              "```",
            ].join("\n"),
            [
              "**Tarik dari premis (2) dengan Tollens.** Karena `¬BKS` mengingkari akibat premis (2), syaratnya pun gugur: `¬(KIN ∧ UJI)`. Karena De Morgan, itu setara `¬KIN ∨ ¬UJI`, yaitu minimal satu dari keduanya salah.",
              "```chain",
              "¬BKS@x | (Tollens pada 2) | ¬(KIN ∧ UJI)@b | (De Morgan) | ¬KIN ∨ ¬UJI@b",
              "```",
            ].join("\n"),
            [
              "**Tentukan siapa yang gagal.** Karena fakta (3) menyatakan `UJI` benar, `¬UJI` salah, sehingga yang salah haruslah `KIN`. Maka `¬KIN`: Damar tidak punya kinerja sangat baik dua tahun berturut-turut.",
              "```chain",
              "¬KIN ∨ ¬UJI@b | (UJI benar, jadi ¬UJI salah) | ¬KIN@h",
              "```",
            ].join("\n"),
            [
              "**Tarik dari premis (1) dengan Tollens.** Karena `USL → KIN` dan `¬KIN`, maka `¬USL`: Damar tidak dapat diusulkan.",
              "```venn",
              "title: Damar di luar lingkaran kinerja sangat baik, jadi di luar lingkaran diusulkan",
              "mode: nested",
              "sets: Kinerja sangat baik | Diusulkan",
              "dot: Damar | 0",
              "```",
            ].join("\n"),
            [
              "**Uji tiap opsi** terhadap dunia yang tersisa (Damar tidak berkinerja sangat baik, tidak diusulkan).",
              "```board",
              "title: Status opsi soal #32",
              "head: Status | Alasan singkat",
              "Opsi A:: Tidak dijamin@c | Konvers: kinerja baik belum tentu diusulkan",
              "Opsi B:: Pasti@h | Hasil Tollens pada premis (1)",
              "Opsi C:: Mustahil@x | Uji kompetensi Damar sudah selesai",
              "Opsi D:: Tidak dijamin@c | Arah premis tidak boleh dibalik",
              "Opsi E:: Mustahil@x | Damar tidak berkinerja sangat baik",
              "note: Pertanyaannya 'pasti benar', jadi hanya opsi B yang lolos.",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi B` (Damar tidak dapat diusulkan naik pangkat pilihan)",
          shortcutNote:
            "Uji kompetensi sudah selesai tetapi berkas tetap tidak diteruskan, jadi bagian lain dari syaratnya yang gagal, yaitu kinerja sangat baik. Kinerja sangat baik adalah syarat wajib diusulkan, maka Damar pasti tidak diusulkan.",
        },
      ],
      commonPitfall:
        "Membaca 'hanya dapat diusulkan jika kinerja sangat baik' sebagai 'kinerja sangat baik pasti diusulkan' (jebakan opsi A dan D). Kata 'hanya' menaruh kinerja di sisi syarat, bukan di sisi akibat.",
      guided: {
        prompt: md(
          "**Soal mini (jenis: pasti benar).** Seorang karyawan hanya mendapat bonus jika target tercapai: `BON → TGT`. Jika target tercapai dan absensi penuh, sertifikat terbit: `(TGT ∧ ABS) → SRT`. Dina absensinya penuh, tetapi sertifikatnya tidak terbit.",
          "```chain",
          "title: Sudah dikerjakan: fakta dan langkah pertama",
          "¬SRT@x | (Tollens pada premis kedua) | ¬(TGT ∧ ABS)@b | (De Morgan) | ¬TGT ∨ ¬ABS@b",
          "```",
          "**Giliran Anda:** siapa yang gagal, TGT atau ABS? Lalu apakah Dina mendapat bonus?",
        ),
        reveal: md(
          "ABS benar (absensi penuh), jadi `¬ABS` salah. Karena itu `¬TGT` harus benar: target Dina tidak tercapai.",
          "Karena `BON → TGT` dan `¬TGT`, Tollens memberi `¬BON`.",
          "```chain",
          "¬TGT ∨ ¬ABS@b | (ABS benar) | ¬TGT@h | (Tollens pada BON → TGT) | ¬BON@h",
          "```",
          "**Jawaban: Dina tidak mendapat bonus.**",
        ),
      },
    },
    {
      stepNumber: "07",
      title: "Contoh 2: Kuantor 'Semua' dan 'Sebagian' dengan Diagram Venn (#35)",
      explanation:
        "Soal kuantor tidak memakai panah utama, tetapi **lingkaran**. Jenis pertanyaan: **simpulan yang pasti benar**. Fakta yang menentukan adalah premis (3) yang berbunyi 'Sebagian': ia hanya menjamin **satu titik**. Teknik: **letakkan titik itu di gambar, lalu ikuti ke mana titik itu harus berada**.",
      formula:
        "Jenis soal: `Pasti benar` | Teknik: `Titik di irisan + kontraposisi` | Kata kunci: `Sebagian = minimal satu`",
      diagram: {
        kind: "venn-syllogism",
        title: "Peta Venn Kuantor: Semua, Sebagian, Tidak Ada, Transitif",
        caption: "Periksa batas irisan 'Sebagian' agar tidak melompat ke kesimpulan 'Semua'.",
      },
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #35",
          timeTargetSec: 50,
          problem:
            "Telaah tiga ketentuan pengelolaan arsip digital pada kementerian berikut:\n(1) Semua berkas keputusan strategis pimpinan merupakan dokumen terenkripsi lapis ganda.\n(2) Setiap dokumen terenkripsi lapis ganda yang boleh diakses lintas unit tanpa izin khusus tidak memuat data rahasia negara.\n(3) Sebagian berkas keputusan strategis pimpinan memuat data rahasia negara.\nKesimpulan deduktif yang pasti benar berdasarkan ketiga informasi tersebut adalah ...",
          options: [
            {
              id: "A",
              text: "Tidak ada berkas keputusan strategis pimpinan yang boleh diakses lintas unit tanpa izin khusus.",
              isCorrect: false,
              trapReason:
                "Tidak dijamin. Premis (3) hanya menjamin SEBAGIAN berkas memuat rahasia negara. Berkas keputusan strategis lain yang tidak memuat rahasia bisa saja boleh diakses bebas.",
            },
            {
              id: "B",
              text: "Sebagian berkas keputusan strategis pimpinan boleh diakses lintas unit tanpa izin khusus.",
              isCorrect: false,
              trapReason:
                "Tidak dijamin. Premis hanya menjamin ada berkas yang tidak boleh diakses bebas. Tidak ada premis yang menjamin ada berkas yang boleh, sehingga semua berkas bisa saja dilarang.",
            },
            {
              id: "C",
              text: "Semua dokumen terenkripsi lapis ganda merupakan berkas keputusan strategis pimpinan kementerian.",
              isCorrect: false,
              trapReason:
                "Tidak dijamin. Premis (1) hanya berlaku searah: semua keputusan strategis terenkripsi ganda, bukan sebaliknya. Bisa ada dokumen terenkripsi ganda yang bukan keputusan strategis.",
            },
            {
              id: "D",
              text: "Tidak ada dokumen yang memuat data rahasia negara yang boleh diakses lintas unit tanpa izin khusus.",
              isCorrect: false,
              trapReason:
                "Tidak dijamin. Premis (2) hanya berlaku untuk dokumen terenkripsi lapis ganda. Dokumen rahasia yang tidak terenkripsi ganda bisa saja boleh diakses bebas.",
            },
            {
              id: "E",
              text: "Sebagian berkas keputusan strategis pimpinan tidak boleh diakses lintas unit tanpa izin khusus.",
              isCorrect: true,
            },
          ],
          steps: [
            [
              "**Legenda dan jenis soal.** Soal meminta simpulan pasti benar. Kode memakai nama himpunan:",
              "| Kode | Himpunan |",
              "|---|---|",
              "| `STR` | berkas keputusan strategis pimpinan |",
              "| `ENK` | dokumen terenkripsi lapis ganda |",
              "| `BEB` | dokumen yang boleh diakses lintas unit tanpa izin khusus |",
              "| `RHS` | dokumen yang memuat data rahasia negara |",
            ].join("\n"),
            [
              "**Terjemahkan premis.**",
              "| Premis | Bentuk |",
              "|---|---|",
              "| (1) Semua STR adalah ENK | STR di dalam ENK |",
              "| (2) ENK yang BEB tidak memuat RHS | `(ENK ∧ BEB) → ¬RHS` |",
              "| (3) Sebagian STR memuat RHS | ada satu titik `x` yang STR dan RHS |",
            ].join("\n"),
            [
              "**Letakkan titik x.** Karena `x` adalah STR dan STR berada di dalam ENK, `x` juga ENK.",
              "```venn",
              "title: Titik x (STR dan RHS) harus berada di dalam ENK",
              "mode: nested",
              "sets: ENK terenkripsi ganda | STR keputusan strategis",
              "dot: x | 2",
              "note: Premis (3) memberi x. Premis (1) menaruh seluruh STR di dalam ENK.",
              "```",
            ].join("\n"),
            [
              "**Balik premis (2) dengan kontraposisi.** Karena kontraposisi dari `(ENK ∧ BEB) → ¬RHS` adalah `RHS → ¬(ENK ∧ BEB)`, titik `x` yang memuat RHS tidak mungkin ENK dan BEB sekaligus. Karena De Morgan, itu setara `¬ENK ∨ ¬BEB`.",
              "```chain",
              "RHS@a | (kontraposisi premis 2) | ¬(ENK ∧ BEB)@b | (De Morgan) | ¬ENK ∨ ¬BEB@b",
              "```",
            ].join("\n"),
            [
              "**Tentukan yang gagal.** Karena `x` adalah ENK (langkah 3), `¬ENK` salah, sehingga `¬BEB` yang benar: titik `x` tidak boleh diakses bebas. Karena `x` juga STR, **ada STR yang tidak boleh diakses bebas**.",
              "```chain",
              "¬ENK ∨ ¬BEB@b | (x adalah ENK) | ¬BEB@h | (x adalah STR) | Sebagian STR tidak boleh diakses@h",
              "```",
            ].join("\n"),
            [
              "**Uji tiap opsi dengan contoh tandingan.** Premis hanya menjamin satu titik `x`, jadi dunia lain bisa diisi bebas.",
              "| Opsi | Contoh tandingan (cocok dengan semua premis, tetapi opsi salah) | Status |",
              "|---|---|---|",
              "| A | Selain `x`, ada berkas STR tanpa rahasia yang boleh diakses bebas | Tidak dijamin |",
              "| B | Semua STR memuat rahasia, tidak ada STR yang boleh diakses bebas | Tidak dijamin |",
              "| C | Ada dokumen ENK yang bukan STR (misalnya laporan keuangan terenkripsi ganda) | Tidak dijamin |",
              "| D | Ada dokumen rahasia yang tidak terenkripsi ganda dan boleh diakses bebas | Tidak dijamin |",
              "| E | Tidak ada, karena titik `x` sendiri adalah buktinya | **Pasti** |",
            ].join("\n"),
          ],
          answer: "`Opsi E` (Sebagian berkas keputusan strategis tidak boleh diakses lintas unit tanpa izin khusus)",
          shortcutNote:
            "Premis 'Sebagian' hanya menjamin satu berkas, jadi coret opsi 'Semua dokumen ...' (C) dan 'Tidak ada ...' (A dan D) yang menjangkau lebih luas dari satu berkas. Sisa B dan E: berkas rahasia itu pasti tidak boleh diakses bebas (kontraposisi), bukan boleh, jadi E.",
        },
      ],
      commonPitfall:
        "Dua jebakan nyata di soal ini: membalik 'Semua STR adalah ENK' menjadi 'Semua ENK adalah STR' (opsi C), dan memperluas 'sebagian' menjadi 'semua' atau 'tidak ada' (opsi A dan D).",
      guided: {
        prompt: md(
          "**Soal mini (jenis: pasti benar).** (1) Semua pelari maraton adalah atlet terlatih. (2) Tidak ada atlet terlatih yang absen latihan rutin.",
          "```venn",
          "title: Sudah dikerjakan: premis (1)",
          "mode: nested",
          "sets: Atlet terlatih | Pelari maraton",
          "dot: Sari | 2",
          "```",
          "**Giliran Anda:** Sari adalah pelari maraton. Dapatkah Sari absen latihan rutin? Apakah ada pelari maraton yang absen latihan rutin?",
        ),
        reveal: md(
          "Sari pelari maraton, jadi ia berada di dalam atlet terlatih. Premis (2) memisahkan atlet terlatih dari absen latihan, jadi Sari tidak mungkin absen latihan.",
          "Hal yang sama berlaku untuk setiap pelari maraton, karena seluruh lingkaran maraton ada di dalam atlet terlatih.",
          "**Jawaban: tidak ada pelari maraton yang absen latihan rutin** (Semua A di dalam B, dan B terpisah dari C, maka A terpisah dari C).",
        ),
      },
    },
    {
      stepNumber: "08",
      title: "Contoh 3: Rantai Tiga Premis dengan Syarat Gabungan 'Dan' (#49)",
      explanation:
        "Dua aturan berantai: tugas belajar disetujui hanya jika **dua syarat sekaligus** terpenuhi, dan beasiswa cair hanya jika tugas belajar disetujui. Jenis pertanyaan: **simpulan yang tepat (pasti benar)**. Fakta khusus: salah satu dari dua syarat itu **gagal**. Teknik: **Tollens berantai** dan **De Morgan untuk 'dan'**.",
      formula:
        "Jenis soal: `Pasti benar` | Teknik: `Tollens berantai` | Kata kunci: `Satu syarat dan gagal = semua gugur`",
      diagram: {
        kind: "logic-implication",
        title: "Papan Kaidah Implikasi: Ponens, Tollens, Kontraposisi dan Jebakan",
        caption: "Gunakan jalur Tollens dua kali berturut-turut.",
      },
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #49",
          timeTargetSec: 40,
          problem:
            "Cermati aturan pemberian tugas belajar dan beasiswa instansi ASN berikut:\n(1) Usulan tugas belajar hanya disetujui pejabat pembina jika masa kerja ASN minimal 2 tahun dan penilaian kinerja dua tahun terakhir bernilai baik.\n(2) Pembiayaan beasiswa instansi hanya dicairkan apabila usulan tugas belajar disetujui pejabat pembina.\nDiketahui penilaian kinerja dua tahun terakhir seorang ASN belum bernilai baik. Simpulan yang tepat adalah ...",
          options: [
            {
              id: "A",
              text: "Masa kerja ASN tersebut kurang dari dua tahun sehingga beasiswa tidak dicairkan.",
              isCorrect: false,
              trapReason:
                "Tidak dijamin. Beasiswa memang tidak dicairkan, tetapi masa kerja tidak disebut di fakta. Masa kerja ASN itu bisa kurang dari dua tahun, bisa juga lebih.",
            },
            {
              id: "B",
              text: "Usulan tugas belajar tidak disetujui pejabat pembina dan beasiswa tidak dicairkan.",
              isCorrect: true,
            },
            {
              id: "C",
              text: "Usulan tugas belajar tetap disetujui pejabat pembina dengan jalur biaya mandiri.",
              isCorrect: false,
              trapReason:
                "Mustahil. Premis (1) menjadikan penilaian kinerja baik sebagai syarat wajib persetujuan, dan syarat itu gagal. 'Jalur biaya mandiri' adalah informasi baru di luar soal.",
            },
            {
              id: "D",
              text: "Masa kerja ASN tersebut melampaui dua tahun namun usulan tugas belajarnya ditolak.",
              isCorrect: false,
              trapReason:
                "Tidak dijamin. Usulan memang ditolak, tetapi klaim masa kerja melampaui dua tahun tidak punya dasar di fakta. Masa kerja bisa juga kurang dari dua tahun.",
            },
            {
              id: "E",
              text: "Beasiswa instansi tetap dicairkan sementara surat tugas belajar menunggu revisi.",
              isCorrect: false,
              trapReason:
                "Mustahil. Premis (2) mensyaratkan usulan disetujui lebih dulu, padahal usulan tidak disetujui.",
            },
          ],
          steps: [
            [
              "**Legenda dan jenis soal.** Simpulan yang diminta harus pasti benar.",
              "```board",
              "title: Legenda soal #49",
              "head: MSK | KNJ | SET | CAI",
              "Artinya:: Masa kerja minimal 2 tahun@b | Kinerja dua tahun terakhir baik@b | Tugas belajar disetujui@a | Beasiswa dicairkan@a",
              "```",
            ].join("\n"),
            [
              "**Terjemahkan premis.** Karena 'hanya jika' menaruh syarat di kanan, dua premis berbentuk rantai panah. Fakta: `¬KNJ`.",
              "| Premis | Bentuk |",
              "|---|---|",
              "| (1) disetujui hanya jika masa kerja dan kinerja memenuhi | `SET → (MSK ∧ KNJ)` |",
              "| (2) beasiswa cair hanya jika disetujui | `CAI → SET` |",
              "| Fakta: kinerja belum baik | `¬KNJ` |",
              "```venn",
              "title: Tiga lingkaran bersarang: yang cair pasti disetujui, yang disetujui pasti memenuhi dua syarat",
              "mode: nested",
              "sets: MSK dan KNJ terpenuhi | Disetujui | Cair",
              "dot: ASN ini | 0",
              "note: Kinerja ASN ini belum baik, jadi ia di luar lingkaran terbesar dan otomatis di luar dua lingkaran di dalamnya.",
              "```",
            ].join("\n"),
            [
              "**Gugurkan konjungsi.** Karena `KNJ` salah, gabungan `MSK ∧ KNJ` ikut salah (konjungsi butuh keduanya benar).",
              "```chain",
              "¬KNJ@x | (satu anggota dan salah) | ¬(MSK ∧ KNJ)@b",
              "```",
            ].join("\n"),
            [
              "**Tollens dua kali.** Karena premis (1) berbentuk `SET → (MSK ∧ KNJ)` dan akibatnya salah, `¬SET`. Karena premis (2) berbentuk `CAI → SET` dan `SET` salah, `¬CAI`.",
              "```chain",
              "¬(MSK ∧ KNJ)@b | (Tollens pada 1) | ¬SET@h | (Tollens pada 2) | ¬CAI@h",
              "```",
            ].join("\n"),
            [
              "**Status masa kerja: tidak ditentukan.** Karena De Morgan, `¬(MSK ∧ KNJ)` setara `¬MSK ∨ ¬KNJ`, dan `¬KNJ` sudah benar. Maka `MSK` boleh benar maupun salah, dua-duanya cocok dengan semua premis.",
              "```board",
              "title: Dua dunia sama-sama cocok, jadi masa kerja tidak bisa dipastikan",
              "head: MSK | KNJ | MSK dan KNJ | Cocok premis?",
              "Dunia 1:: Benar@b | Salah@x | Salah@x | Ya@h",
              "Dunia 2:: Salah@x | Salah@x | Salah@x | Ya@h",
              "note: Di kedua dunia, SET dan CAI sama-sama salah. Hanya status MSK yang berbeda.",
              "```",
            ].join("\n"),
            [
              "**Uji tiap opsi.**",
              "```board",
              "title: Status opsi soal #49",
              "head: Status | Alasan singkat",
              "Opsi A:: Tidak dijamin@c | Masa kerja tidak disebut di fakta",
              "Opsi B:: Pasti@h | Hasil Tollens dua kali",
              "Opsi C:: Mustahil@x | Persetujuan butuh kinerja baik",
              "Opsi D:: Tidak dijamin@c | Masa kerja tidak disebut di fakta",
              "Opsi E:: Mustahil@x | Beasiswa butuh persetujuan",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi B` (Usulan tugas belajar tidak disetujui dan beasiswa tidak dicairkan)",
          shortcutNote:
            "Coret dulu opsi yang berbicara tentang 'masa kerja' (A dan D) karena fakta soal tidak menyebutnya, lalu pilih rantai efek: tidak disetujui, dan karena itu beasiswa tidak cair.",
        },
      ],
      commonPitfall:
        "Menganggap kinerja yang gagal ikut menggagalkan masa kerja. Konjungsi gagal karena salah satu anggotanya, sedangkan anggota lain tetap terbuka. Inilah isi pengecoh A dan D.",
      guided: {
        prompt: md(
          "**Soal mini (jenis: pasti benar).** (1) Karyawan hanya boleh lembur jika izin atasan ada dan kuota tersedia: `LMB → (IZN ∧ KUT)`. (2) Honor lembur hanya dibayar jika lembur dilakukan: `HON → LMB`. Fakta: kuota lembur Rina tidak tersedia, `¬KUT`.",
          "```chain",
          "title: Sudah dikerjakan: konjungsi digugurkan",
          "¬KUT@x | (satu anggota dan salah) | ¬(IZN ∧ KUT)@b",
          "```",
          "**Giliran Anda:** lanjutkan dengan Tollens. Apakah Rina boleh lembur? Apakah honor lembur dibayar? Apakah izin atasan ada?",
        ),
        reveal: md(
          "Karena `LMB → (IZN ∧ KUT)` dan akibatnya salah, `¬LMB`. Karena `HON → LMB` dan `LMB` salah, `¬HON`.",
          "```chain",
          "¬(IZN ∧ KUT)@b | (Tollens pada 1) | ¬LMB@h | (Tollens pada 2) | ¬HON@h",
          "```",
          "**Jawaban: Rina tidak boleh lembur dan honor tidak dibayar. Status izin atasan tidak ditentukan** (dua-duanya cocok dengan premis).",
        ),
      },
    },
    {
      stepNumber: "09",
      title: "Contoh 4: De Morgan pada Syarat Ganda dan Fakta Pengalih (#52)",
      explanation:
        "Strukturnya mirip contoh 3, tetapi soal ini menyelipkan **fakta pengalih**: satu syarat gabungan sudah terpenuhi (notulensi ditandatangani), padahal itu tidak menolong. Jenis pertanyaan: **simpulan yang sah**. Teknik: **De Morgan untuk 'dan'**, lalu domino Tollens.",
      formula:
        "Jenis soal: `Sah` | Teknik: `De Morgan + domino Tollens` | Kata kunci: `Fakta pengalih tidak mengubah hasil`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #52",
          timeTargetSec: 40,
          problem:
            "Perhatikan tata tertib pengesahan rancangan peraturan daerah (raperda) berikut:\n(1) Suatu raperda hanya dapat disahkan apabila sidang pengambilan keputusan digelar dan notulensi resmi ditandatangani pimpinan.\n(2) Sidang pengambilan keputusan hanya dapat digelar jika kuorum dua pertiga anggota hadir dan draf raperda sudah disetujui komisi.\nDiketahui draf raperda belum disetujui komisi, namun notulensi rapat tetap ditandatangani pimpinan. Simpulan yang sah adalah ...",
          options: [
            {
              id: "A",
              text: "Kuorum dua pertiga anggota tidak terpenuhi sehingga sidang keputusan dibatalkan.",
              isCorrect: false,
              trapReason:
                "Tidak dijamin. Sidang memang tidak digelar, tetapi sebabnya sudah ditemukan (draf belum disetujui). Status kuorum tidak disebut, jadi bisa terpenuhi, bisa tidak.",
            },
            {
              id: "B",
              text: "Raperda tetap dapat disahkan karena notulensi resmi sudah ditandatangani pimpinan.",
              isCorrect: false,
              trapReason:
                "Mustahil. Premis (1) menuntut sidang digelar DAN notulensi ditandatangani. Notulensi saja tidak cukup.",
            },
            {
              id: "C",
              text: "Sidang pengambilan keputusan tetap digelar namun pengesahan raperda ditunda dulu.",
              isCorrect: false,
              trapReason:
                "Mustahil. Tanpa persetujuan komisi, premis (2) melarang sidang pengambilan keputusan digelar.",
            },
            {
              id: "D",
              text: "Kuorum dua pertiga anggota terpenuhi tetapi raperda belum memenuhi syarat sah.",
              isCorrect: false,
              trapReason:
                "Tidak dijamin. Raperda memang belum sah, tetapi klaim kuorum terpenuhi tidak punya dasar karena jumlah kehadiran tidak disebut.",
            },
            {
              id: "E",
              text: "Sidang pengambilan keputusan tidak digelar dan raperda tersebut belum disahkan.",
              isCorrect: true,
            },
          ],
          steps: [
            [
              "**Legenda dan jenis soal.** Simpulan harus sah. Lima pernyataan dasar:",
              "```board",
              "title: Legenda soal #52",
              "head: KUO | KOM | SID | NOT | SAH",
              "Artinya:: Kuorum 2/3 hadir@b | Draf disetujui komisi@b | Sidang keputusan digelar@a | Notulensi diteken@b | Raperda disahkan@a",
              "```",
            ].join("\n"),
            [
              "**Terjemahkan premis dan fakta.** Karena 'hanya dapat ... apabila' menaruh syarat di kanan:",
              "| Premis | Bentuk |",
              "|---|---|",
              "| (1) disahkan hanya jika sidang digelar dan notulensi diteken | `SAH → (SID ∧ NOT)` |",
              "| (2) sidang hanya jika kuorum dan draf disetujui | `SID → (KUO ∧ KOM)` |",
              "| Fakta: draf belum disetujui, notulensi diteken | `¬KOM` dan `NOT` |",
              "```venn",
              "title: Yang disahkan pasti digelar sidangnya, yang digelar sidangnya pasti disetujui komisi",
              "mode: nested",
              "sets: Disetujui komisi | Sidang digelar | Raperda disahkan",
              "dot: Raperda ini | 0",
              "note: Draf belum disetujui komisi, jadi raperda ini di luar lingkaran terbesar dan otomatis di luar lingkaran sidang dan pengesahan.",
              "```",
            ].join("\n"),
            [
              "**Pahami De Morgan pada syarat gabungan.** Syarat pengesahan adalah `SID ∧ NOT`. Karena `¬(SID ∧ NOT)` setara `¬SID ∨ ¬NOT`, **cukup satu gagal** untuk menggagalkan pengesahan. Fakta bahwa `NOT` terpenuhi tidak menolong bila `SID` gagal.",
              "```board",
              "title: Empat keadaan syarat pengesahan",
              "head: SID | NOT | SID dan NOT | Boleh disahkan?",
              "Keadaan 1:: Ya@b | Ya@b | Ya@b | Boleh@h",
              "Keadaan 2:: Tidak@x | Ya@b | Tidak@x | Tidak@x",
              "Keadaan 3:: Ya@b | Tidak@x | Tidak@x | Tidak@x",
              "Keadaan 4:: Tidak@x | Tidak@x | Tidak@x | Tidak@x",
              "note: Soal ini berada di Keadaan 2: notulensi diteken, tetapi sidang gagal.",
              "```",
            ].join("\n"),
            [
              "**Domino Tollens.** Karena `¬KOM` membuat `KUO ∧ KOM` salah, premis (2) memberi `¬SID`. Karena `¬SID` membuat `SID ∧ NOT` salah, premis (1) memberi `¬SAH`. Status `KUO` tidak pernah disentuh.",
              "```chain",
              "¬KOM@x | (gabungan salah) | ¬(KUO ∧ KOM)@b | (Tollens pada 2) | ¬SID@h | (De Morgan, gabungan salah) | ¬SAH@h",
              "```",
            ].join("\n"),
            [
              "**Uji tiap opsi.**",
              "```board",
              "title: Status opsi soal #52",
              "head: Status | Alasan singkat",
              "Opsi A:: Tidak dijamin@c | Kuorum tidak disebut di fakta",
              "Opsi B:: Mustahil@x | Notulensi saja tidak cukup",
              "Opsi C:: Mustahil@x | Sidang butuh persetujuan komisi",
              "Opsi D:: Tidak dijamin@c | Kuorum tidak disebut di fakta",
              "Opsi E:: Pasti@h | Hasil domino Tollens",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi E` (Sidang pengambilan keputusan tidak digelar dan raperda belum disahkan)",
          shortcutNote:
            "Coret opsi yang menebak 'kuorum' (A dan D), lalu ikuti domino: draf belum disetujui, jadi sidang tidak digelar, jadi raperda tidak disahkan.",
        },
      ],
      commonPitfall:
        "Terpikat fakta 'notulensi sudah ditandatangani' (opsi B). Syaratnya memakai DAN: satu anggota terpenuhi tidak cukup, sedangkan satu anggota gagal sudah membatalkan seluruhnya.",
      guided: {
        prompt: md(
          "**Soal mini (jenis: sah, memakai De Morgan untuk 'atau').** Akses ruang server hanya diberikan jika pegawai membawa kartu akses atau didampingi petugas: `AKS → (KRT ∨ DMP)`. Dewi tidak membawa kartu dan tidak didampingi petugas.",
          "```board",
          "title: Sudah dikerjakan: fakta Dewi",
          "head: KRT | DMP | KRT atau DMP",
          "Dewi:: Salah@x | Salah@x | ?@c",
          "```",
          "**Giliran Anda:** berapa nilai `KRT ∨ DMP` untuk Dewi? Apakah Dewi mendapat akses?",
        ),
        reveal: md(
          "Karena `¬(KRT ∨ DMP)` setara `¬KRT ∧ ¬DMP` (De Morgan untuk 'atau'), dan keduanya salah, maka `KRT ∨ DMP` salah.",
          "Karena `AKS → (KRT ∨ DMP)` dan akibatnya salah, Tollens memberi `¬AKS`.",
          "**Jawaban: Dewi tidak mendapat akses ruang server.**",
        ),
      },
    },
    {
      stepNumber: "10",
      title: "Contoh 5: Gabungan Implikasi, 'Atau', dan Fakta Khusus (#37)",
      explanation:
        "Soal tersulit modul ini: **tiga aturan** dengan akibat berbentuk **'atau'**, plus **dua fakta** tentang satu kecamatan. Jenis pertanyaan: **simpulan yang sah**. Teknik: tarik dua fakta baru dari dua fakta lama, lalu **De Morgan untuk 'atau'** untuk menggugurkan akibat premis (1).",
      formula:
        "Jenis soal: `Sah` | Teknik: `Ponens + Tollens + De Morgan atau` | Kata kunci: `Akibat atau gagal = keduanya gagal`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #37",
          timeTargetSec: 45,
          problem:
            "Perhatikan empat fakta mengenai penetapan status cadangan air kecamatan berikut:\n(1) Jika suatu kecamatan ditetapkan berstatus aman cadangan air, maka debit embungnya tidak menyusut atau sumur bor cadangannya berfungsi penuh.\n(2) Setiap kecamatan yang menerima pengiriman truk tangki darurat mengalami penyusutan debit embung.\n(3) Setiap kecamatan yang sumur bor cadangannya berfungsi penuh mencatat pasokan irigasi harian di atas ambang minimal.\n(4) Kecamatan Sukamaju menerima pengiriman truk tangki darurat dan pasokan irigasi hariannya tidak mencapai ambang minimal.\nSimpulan yang sah secara deduktif dari keempat pernyataan tersebut adalah ...",
          options: [
            {
              id: "A",
              text: "Setiap kecamatan yang sumur bor cadangannya berfungsi penuh pasti berstatus aman cadangan air.",
              isCorrect: false,
              trapReason:
                "Tidak dijamin. Premis (1) berarah dari status aman ke dua kemungkinan akibat, bukan sebaliknya. Sumur bor penuh hanyalah salah satu akibat dan tidak cukup untuk menetapkan status aman.",
            },
            {
              id: "B",
              text: "Setiap kecamatan yang mengalami penyusutan debit embung pasti menerima truk tangki darurat.",
              isCorrect: false,
              trapReason:
                "Tidak dijamin. Premis (2) berarah dari truk tangki ke embung menyusut. Embung bisa menyusut karena sebab lain, jadi arahnya tidak boleh dibalik.",
            },
            {
              id: "C",
              text: "Setiap kecamatan yang tidak berstatus aman cadangan air pasti memiliki pasokan irigasi di bawah ambang.",
              isCorrect: false,
              trapReason:
                "Tidak dijamin. Kecamatan yang tidak aman boleh saja punya irigasi di atas ambang. Tidak ada premis yang menghubungkan tidak aman dengan irigasi rendah.",
            },
            {
              id: "D",
              text: "Kecamatan Sukamaju tidak ditetapkan berstatus aman cadangan air pada periode pemantauan tersebut.",
              isCorrect: true,
            },
            {
              id: "E",
              text: "Sumur bor cadangan Kecamatan Sukamaju berfungsi penuh, tetapi wilayahnya tidak berstatus aman air.",
              isCorrect: false,
              trapReason:
                "Mustahil. Irigasi Sukamaju di bawah ambang, padahal sumur bor yang berfungsi penuh selalu menghasilkan irigasi di atas ambang (premis 3). Jadi sumur bor Sukamaju tidak berfungsi penuh.",
            },
          ],
          steps: [
            [
              "**Legenda dan jenis soal.** Simpulan harus sah. Lima pernyataan dasar:",
              "```board",
              "title: Legenda soal #37",
              "head: AMN | EMB | SBR | TRK | IRG",
              "Artinya:: Status aman@a | Embung menyusut@b | Sumur bor penuh@b | Terima truk tangki@b | Irigasi di atas ambang@b",
              "```",
            ].join("\n"),
            [
              "**Terjemahkan premis dan fakta.** Karena akibat premis (1) berbentuk 'tidak menyusut atau berfungsi penuh', ia ditulis `¬EMB ∨ SBR`.",
              "| Premis | Bentuk |",
              "|---|---|",
              "| (1) aman, maka embung tidak menyusut atau sumur bor penuh | `AMN → (¬EMB ∨ SBR)` |",
              "| (2) terima truk tangki, maka embung menyusut | `TRK → EMB` |",
              "| (3) sumur bor penuh, maka irigasi di atas ambang | `SBR → IRG` |",
              "| (4) fakta Sukamaju | `TRK` benar dan `¬IRG` |",
            ].join("\n"),
            [
              "**Dua fakta baru dari fakta lama.** Karena `TRK` benar dan `TRK → EMB`, Ponens memberi `EMB`. Karena `¬IRG` dan `SBR → IRG`, Tollens memberi `¬SBR`.",
              "```chain",
              "TRK@b | (Ponens pada 2) | EMB@h",
              "¬IRG@x | (Tollens pada 3) | ¬SBR@h",
              "```",
              "```venn",
              "title: Premis (3) digambar: sumur bor penuh pasti ada di dalam irigasi di atas ambang",
              "mode: nested",
              "sets: Irigasi di atas ambang | Sumur bor penuh",
              "dot: Sukamaju | 0",
              "note: Irigasi Sukamaju di bawah ambang, jadi ia di luar lingkaran irigasi dan otomatis di luar lingkaran sumur bor penuh.",
              "```",
            ].join("\n"),
            [
              "**Gugurkan akibat premis (1) dengan De Morgan.** Karena `EMB` benar, `¬EMB` salah. Karena `¬SBR` benar, `SBR` salah. Maka kedua sisi `¬EMB ∨ SBR` salah, jadi akibat premis (1) salah. Ingkarannya, yaitu `EMB ∧ ¬SBR` (De Morgan untuk 'atau'), yang benar.",
              "```chain",
              "EMB@h | (dan) | ¬SBR@h | (setara) | ¬(¬EMB ∨ SBR)@b",
              "```",
            ].join("\n"),
            [
              "**Tollens pada premis (1).** Karena akibat `¬EMB ∨ SBR` salah, syaratnya `AMN` ikut salah: Sukamaju tidak berstatus aman.",
              "```chain",
              "¬(¬EMB ∨ SBR)@b | (Tollens pada 1) | ¬AMN@h",
              "```",
            ].join("\n"),
            [
              "**Uji tiap opsi.**",
              "```board",
              "title: Status opsi soal #37",
              "head: Status | Alasan singkat",
              "Opsi A:: Tidak dijamin@c | Arah premis (1) dibalik",
              "Opsi B:: Tidak dijamin@c | Arah premis (2) dibalik",
              "Opsi C:: Tidak dijamin@c | Tidak ada premis tentang itu",
              "Opsi D:: Pasti@h | Hasil Tollens langkah akhir",
              "Opsi E:: Mustahil@x | Sumur bor Sukamaju tidak penuh",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi D` (Kecamatan Sukamaju tidak ditetapkan berstatus aman cadangan air)",
          shortcutNote:
            "Fakta (4) menyebut Sukamaju, jadi coret opsi berawalan 'Setiap kecamatan ...' (A, B, C). Sisa D dan E: sumur bor penuh bertentangan dengan irigasi rendah, jadi E mustahil dan D yang sah.",
        },
      ],
      commonPitfall:
        "Berhenti setelah menurunkan 'embung menyusut' dari truk tangki. Akibat premis (1) berbentuk 'atau', sehingga butuh DUA fakta untuk menggugurkannya: embung menyusut DAN sumur bor tidak penuh. Fakta kedua datang dari kontraposisi premis (3).",
      guided: {
        prompt: md(
          "**Soal mini (jenis: sah).** (1) Jika proyek lanjut maka anggaran cair atau mitra menyetujui: `LJT → (ANG ∨ MIT)`. (2) Jika anggaran cair maka laporan lengkap: `ANG → LAP`. Fakta: laporan tidak lengkap dan mitra tidak menyetujui.",
          "```chain",
          "title: Sudah dikerjakan: fakta awal",
          "¬LAP@x | (Tollens pada 2) | ¬ANG@h",
          "```",
          "**Giliran Anda:** gabungkan `¬ANG` dan `¬MIT` memakai De Morgan, lalu tentukan apakah proyek lanjut.",
        ),
        reveal: md(
          "Karena `¬ANG` dan `¬MIT` benar, `¬(ANG ∨ MIT)` (De Morgan: `¬ANG ∧ ¬MIT`). Akibat premis (1) salah, jadi Tollens memberi `¬LJT`.",
          "```chain",
          "¬ANG@h | (dan) | ¬MIT@h | (De Morgan) | ¬(ANG ∨ MIT)@b | (Tollens pada 1) | ¬LJT@h",
          "```",
          "**Jawaban: proyek tidak lanjut.**",
        ),
      },
    },
  ],
  strategyLadder: {
    basicLabel: "Cara Mencoba Opsi",
    basic:
      "Baca opsi A sampai E satu per satu, lalu cari premis yang cocok. Hasilnya benar tetapi lambat, dan mudah terpikat konvers atau invers.",
    standardLabel: "Metode 5 Langkah",
    standard:
      "Legenda, terjemah, fakta, tarik, uji. Tarik simpulan dari fakta dengan Ponens atau Tollens, lalu beri status tiap opsi: pasti, tidak dijamin, atau mustahil.",
    shortcutLabel: "Trik 20 Detik",
    shortcut:
      "Coret opsi yang menyebut hal di luar fakta atau berawalan 'Setiap ...' bila fakta menyebut satu nama, lalu uji dua opsi sisanya dengan satu langkah Tollens. Dipakai setelah metode dikuasai, bukan sebelumnya.",
    analysis:
      "Menulis satu baris simbol per premis menghilangkan kebutuhan membaca ulang paragraf panjang. Soal narasi silogisme sebenarnya hanya tiga sampai lima baris simbol.",
  },
  decisionTree: [
    {
      step: "Kenali Bentuk Premis",
      question: "Kata kunci apa yang muncul di premis?",
      branches: [
        {
          condition: "'hanya jika', 'jika maka', 'hanya dapat apabila'",
          outcome: "Panah `P → Q`",
          rule: "Syarat wajib di kanan. Gunakan Ponens dan Tollens, jangan konvers atau invers.",
        },
        {
          condition: "'semua', 'sebagian', 'tidak ada'",
          outcome: "Lingkaran Venn",
          rule: "Gambar lingkaran bersarang atau beririsan. 'Sebagian' hanya menjamin satu titik.",
        },
        {
          condition: "'dan' atau 'atau' pada syarat atau akibat",
          outcome: "De Morgan",
          rule: "Dan gagal bila satu gagal. Atau gagal bila keduanya gagal.",
        },
      ],
    },
    {
      step: "Beri Status Tiap Opsi",
      question: "Apakah ada contoh tandingan yang cocok dengan semua premis?",
      branches: [
        {
          condition: "Opsi bertentangan dengan fakta atau premis",
          outcome: "Mustahil, coret",
          rule: "Sebutkan premis yang dilanggar.",
        },
        {
          condition: "Ada dunia yang cocok premis tetapi opsi salah",
          outcome: "Tidak dijamin, coret",
          rule: "Biasanya konvers, invers, atau 'sebagian' yang dinaikkan menjadi 'semua'.",
        },
        {
          condition: "Tidak ada contoh tandingan",
          outcome: "Pasti benar, pilih",
          rule: "Opsi harus lahir dari satu rantai alat yang sah.",
        },
      ],
    },
  ],
  examBridge: {
    cpnsApplication:
      "Menyelesaikan 4 sampai 6 soal silogisme dua sampai tiga premis dan narasi pada TIU SKD CPNS 2026 dalam sekitar 45 detik per soal.",
    bumnApplication:
      "Berlaku langsung pada subtes Logical Reasoning di TKD BUMN karena bentuk premis dan jenis pertanyaannya sama.",
    lpdpScoringImpact:
      "Mempercepat blok penalaran verbal dan analitis pada TBS LPDP karena menuntut penarikan simpulan yang sah.",
  },
  questions: [
    {
      id: "m30-q1",
      difficulty: "Dasar",
      question:
        "Seorang pegawai hanya dapat mengikuti diklat lanjutan jika masa kerjanya minimal 2 tahun. Budi masa kerjanya 1 tahun. Simpulan yang sah adalah ...",
      options: [
        "Budi tidak dapat mengikuti diklat lanjutan",
        "Pegawai bermasa kerja 3 tahun pasti dapat mengikuti diklat lanjutan",
        "Budi wajib mengulang orientasi pegawai",
        "Sebagian pegawai bermasa kerja 1 tahun dapat mengikuti diklat lanjutan",
      ],
      correctAnswer: "Budi tidak dapat mengikuti diklat lanjutan",
      ruleReference: "Tollens pada 'hanya jika'",
      explanation: md(
        "'Hanya jika' menaruh syarat di kanan: `DIK → MSK` (diklat → masa kerja minimal 2 tahun). Syarat Budi gagal (`¬MSK`), jadi Tollens memberi `¬DIK`.",
        "```chain",
        "¬MSK@x | (Tollens) | ¬DIK@h",
        "```",
        "Opsi 'pegawai bermasa kerja 3 tahun pasti dapat' memakai konvers (tidak dijamin). Opsi 'sebagian pegawai bermasa kerja 1 tahun dapat mengikuti diklat' mustahil karena melanggar syarat wajib. Opsi 'orientasi' tidak ada di premis.",
      ),
    },
    {
      id: "m30-q2",
      difficulty: "Dasar",
      question:
        "(1) Semua apoteker adalah lulusan farmasi. (2) Sebagian apoteker bekerja di puskesmas. Simpulan yang pasti benar adalah ...",
      options: [
        "Ada lulusan farmasi yang bekerja di puskesmas",
        "Semua lulusan farmasi bekerja di puskesmas",
        "Semua apoteker bekerja di puskesmas",
        "Sebagian lulusan farmasi bukan apoteker",
      ],
      correctAnswer: "Ada lulusan farmasi yang bekerja di puskesmas",
      ruleReference: "Kuantor 'Sebagian' naik ke himpunan yang lebih besar",
      explanation: md(
        "Titik `x` adalah apoteker yang bekerja di puskesmas. Karena apoteker berada di dalam lulusan farmasi, `x` juga lulusan farmasi, jadi 'ada lulusan farmasi yang bekerja di puskesmas' pasti benar.",
        "```venn",
        "mode: nested",
        "sets: Lulusan farmasi | Apoteker",
        "dot: x | 2",
        "note: Titik x membuktikan opsi pertama. Premis hanya menjamin satu titik, bukan semuanya.",
        "```",
        "```board",
        "head: Status | Alasan",
        "Ada lulusan farmasi di puskesmas:: Pasti@h | Titik x",
        "Semua lulusan farmasi di puskesmas:: Tidak dijamin@c | Premis hanya satu titik",
        "Semua apoteker di puskesmas:: Tidak dijamin@c | 'Sebagian' bukan 'semua'",
        "Lulusan farmasi bukan apoteker:: Tidak dijamin@c | Bisa saja keduanya sama",
        "```",
      ),
    },
    {
      id: "m30-q3",
      difficulty: "Menengah",
      question:
        "(1) Semua kendaraan dinas terdaftar di Biro Umum. (2) Tidak ada kendaraan terdaftar di Biro Umum yang dibawa pulang. Pernyataan yang MUSTAHIL benar adalah ...",
      options: [
        "Sebagian kendaraan dinas dibawa pulang",
        "Sebagian kendaraan yang dibawa pulang bukan kendaraan dinas",
        "Ada kendaraan terdaftar di Biro Umum yang bukan kendaraan dinas",
        "Tidak ada kendaraan dinas yang dibawa pulang",
      ],
      correctAnswer: "Sebagian kendaraan dinas dibawa pulang",
      ruleReference: "Status pasti, mungkin, mustahil pada kuantor",
      explanation: md(
        "Kendaraan dinas berada di dalam terdaftar, dan terdaftar terpisah dari dibawa pulang. Maka kendaraan dinas terpisah dari dibawa pulang.",
        "```venn",
        "mode: disjoint",
        "sets: Kendaraan dinas | Dibawa pulang",
        "dot: x | 1",
        "dot: y | 2",
        "```",
        "```board",
        "head: Status | Alasan",
        "Sebagian dinas dibawa pulang:: Mustahil@x | Dinas terpisah dari dibawa pulang",
        "Dibawa pulang bukan dinas:: Mungkin@c | Benar bila ada yang dibawa pulang",
        "Terdaftar yang bukan dinas:: Mungkin@c | Biro Umum bisa punya kendaraan lain",
        "Tidak ada dinas dibawa pulang:: Pasti@h | Hasil gambar",
        "```",
      ),
    },
    {
      id: "m30-q4",
      difficulty: "Menengah",
      question:
        "Kepala BKD menyatakan: 'Berkas Anda lengkap dan sudah diverifikasi.' Pernyataan itu ternyata SALAH. Simpulan yang pasti benar adalah ...",
      options: [
        "Berkas tidak lengkap atau belum diverifikasi",
        "Berkas tidak lengkap dan belum diverifikasi",
        "Berkas lengkap tetapi belum diverifikasi",
        "Berkas tidak lengkap",
      ],
      correctAnswer: "Berkas tidak lengkap atau belum diverifikasi",
      ruleReference: "De Morgan: ¬(A ∧ B) setara ¬A ∨ ¬B",
      explanation: md(
        "Pernyataan gabungan 'dan' salah bila minimal satu anggotanya salah. Itu persis `¬A ∨ ¬B`.",
        "```board",
        "head: Lengkap | Terverifikasi | Cocok fakta salah?",
        "Dunia 1:: Ya@b | Ya@b | Tidak@x",
        "Dunia 2:: Ya@b | Tidak@x | Ya@h",
        "Dunia 3:: Tidak@x | Ya@b | Ya@h",
        "Dunia 4:: Tidak@x | Tidak@x | Ya@h",
        "note: Opsi 'tidak lengkap dan belum diverifikasi' hanya benar di Dunia 4. Opsi 'lengkap tetapi belum diverifikasi' hanya di Dunia 2. Opsi 'tidak lengkap' hanya di Dunia 3 dan 4.",
        "```",
      ),
    },
    {
      id: "m30-q5",
      difficulty: "Lanjutan",
      question:
        "(1) Jika proposal disetujui maka anggaran tersedia atau dana hibah cair. (2) Jika anggaran tersedia maka audit dinyatakan lulus. Diketahui audit tidak lulus. Simpulan yang pasti benar adalah ...",
      options: [
        "Jika proposal disetujui, maka dana hibah cair",
        "Proposal tidak disetujui",
        "Dana hibah cair",
        "Anggaran tersedia",
      ],
      correctAnswer: "Jika proposal disetujui, maka dana hibah cair",
      ruleReference: "Tollens dilanjutkan De Morgan dan silogisme disjungtif",
      explanation: md(
        "Karena audit tidak lulus, Tollens pada (2) memberi anggaran tidak tersedia. Maka akibat premis (1) tinggal satu pilihan yang hidup: dana hibah cair. Jadi bila proposal disetujui, hibah harus cair.",
        "```chain",
        "Audit tidak lulus@x | (Tollens pada 2) | Anggaran tidak tersedia@b | (sisa satu pilihan pada 1) | Disetujui → hibah cair@h",
        "```",
        "```board",
        "head: Status | Alasan",
        "Disetujui maka hibah cair:: Pasti@h | Hasil langkah di atas",
        "Proposal tidak disetujui:: Mungkin@c | Benar bila hibah tidak cair",
        "Dana hibah cair:: Mungkin@c | Tidak ada fakta tentang hibah",
        "Anggaran tersedia:: Mustahil@x | Audit tidak lulus",
        "```",
      ),
    },
  ],
  errorSpottingTasks: [
    {
      id: "m30-e1",
      flawLocation: "Membalik kalimat 'hanya jika'",
      flawedWork:
        "Premis: 'Kendaraan dinas hanya boleh dipakai jika ada surat tugas.' Ani memiliki surat tugas, lalu menyimpulkan 'Ani pasti boleh memakai kendaraan dinas.'",
      correctedWork:
        "Tulis `PAKAI → SURAT`. Surat tugas hanya syarat wajib di sisi kanan. Dari `SURAT` benar tidak ada yang bisa ditarik. Yang pasti: tanpa surat tugas, tidak boleh.",
      reason:
        "Kesimpulan itu memakai konvers `SURAT → PAKAI`, yang tidak setara dengan premis. 'Hanya jika' mengunci syarat wajib, bukan syarat cukup.",
    },
    {
      id: "m30-e2",
      flawLocation: "Mengingkari gabungan 'dan'",
      flawedWork:
        "Pernyataan 'peserta lulus administrasi dan lolos SKD' salah, lalu disimpulkan 'peserta tidak lulus administrasi dan tidak lolos SKD'.",
      correctedWork:
        "Ingkaran 'A dan B' adalah 'bukan A atau bukan B': peserta tidak lulus administrasi atau tidak lolos SKD, minimal salah satu.",
      reason:
        "De Morgan: `¬(A ∧ B)` setara `¬A ∨ ¬B`. Gabungan 'dan' sudah salah bila satu anggotanya salah, tidak perlu keduanya.",
    },
  ],
};
