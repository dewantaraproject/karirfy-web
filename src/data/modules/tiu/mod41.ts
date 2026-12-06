import type { LearningModule } from "../../../types/modules";
import { PAKET1_TIU_EXAMPLES } from "../phase8Paket1Items";

const PHASE8_NAME = "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)";

/**
 * Modul 41 ditulis ulang mengikuti Audit Modul 32 (6 Des 2026): tujuan, kamus mini,
 * kamus atribut, katalog transformasi, pengenalan jenis serial, Metode 4 Langkah,
 * empat contoh bergambar (SVG lama dipakai ulang), latihan terbimbing, rangkuman kaidah.
 * Semua deret, beda, dan kunci diverifikasi dengan skrip Node (parse SVG + enumerasi aturan).
 */
export const MOD_41: LearningModule = {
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
  mentalModelIntro: [
    "### Tujuan dan peta modul",
    "Soal **figural serial** menampilkan empat atau lima kotak berurutan dan satu kotak bertanda `?`. Anda memilih gambar yang melanjutkan deret. Kuncinya satu: **jangan menatap seluruh gambar**. Pecah gambar menjadi atribut, tulis nilai tiap atribut sebagai deret, lalu cari beda tiap deret sendiri-sendiri.",
    "Modul ini membahas **4 jenis serial** Paket 1: roda 8 sektor dengan beda bertingkat (#56), rotasi seluruh gambar dengan warna bergantian (#59), deret dua larik (#62), dan lintasan objek di kisi 3x3 (#65).",
    "```steps",
    "title: Peta belajar modul ini (ikuti urutannya)",
    "Kamus mini | Deret, langkah, beda, arah putar, larik",
    "Kamus atribut | Cara memberi nomor pada tiap atribut",
    "Katalog transformasi | Pola beda yang sering muncul",
    "Jenis serial | Mengenali jenis soal dalam 5 detik",
    "Metode 4 Langkah | Lacak satu atribut pada satu waktu",
    "4 contoh | #56, #59, #62, #65 dengan gambar asli",
    "Latihan terbimbing | Anda mengisi langkah terakhir",
    "Rangkuman | Kaidah utama di akhir",
    "```",
    "Setelah modul ini Anda bisa: **(1)** memberi nomor pada atribut yang bergerak, **(2)** menghitung beda dan sisa putaran, **(3)** menulis kotak tanya sebelum melihat opsi, **(4)** menolak tiap opsi dengan satu alasan atribut.",
  ].join("\n"),
  goldenRules: [
    "**Satu atribut, satu deret.** Pecah gambar menjadi atribut, tulis nilai tiap kotak sebagai deret angka atau kata, lalu cari beda tiap deret sendiri-sendiri.",
    "**Beri nomor sebelum menghitung.** Sektor 1 sampai 8, petak 1 sampai 9, arah kanan, atas, kiri, bawah. Tanpa nomor, beda tidak bisa dihitung.",
    "**Roda 8 sektor memakai sisa bagi 8.** Setelah sektor 8 kembali ke sektor 1, jadi `6 + 4 = 10` berarti sektor 2.",
    "**Cek beda tetap lebih dulu, dan percayai hanya atribut yang aturannya terbukti.** Beda tetap menyaring opsi paling cepat. Atribut yang perubahannya tidak bisa diturunkan dari kotak yang ada tidak dipakai sebagai penentu.",
    "**Dua keluarga bentuk berarti dua larik.** Bila kotak 1 dan kotak 2 tidak sekeluarga, bandingkan kotak 1, 3, 5 sendiri dan kotak 2, 4 sendiri.",
    "**Kotak tanya di tengah harus cocok dua sisi.** Jawaban harus cocok dengan kotak sebelum dan sesudahnya (#65).",
  ],
  sections: [
    {
      stepNumber: "01",
      title: "Kamus Mini: Deret, Langkah, Beda, dan Arah Putar",
      explanation: [
        "Setiap istilah di bawah dipakai persis seperti ini di seluruh modul. Satu konsep hanya punya satu nama.",
        "| Istilah | Artinya | Contoh |",
        "|---|---|---|",
        "| **Serial (deret)** | Gambar berurutan, tiap kotak lahir dari kotak sebelumnya. | Kotak 1, 2, 3, 4, lalu `?` |",
        "| **Kotak ke-n** | Bingkai ke-n dihitung dari kiri. | Kotak 5 = bingkai kelima |",
        "| **Langkah** | Perpindahan dari satu kotak ke kotak berikutnya. | Kotak 2 ke kotak 3 = satu langkah |",
        "| **Beda** | Perubahan nilai sebuah atribut per langkah. | `+3` berarti naik 3 tiap langkah |",
        "| **↻ searah jarum jam** | Arah putar jam: atas, kanan, bawah, kiri. | `↻90°`: atas menjadi kanan |",
        "| **↺ berlawanan jarum jam** | Kebalikannya: atas, kiri, bawah, kanan. | `↺90°`: atas menjadi kiri |",
        "| **Sektor** | Satu irisan roda. Roda 8 sektor dinomori 1 sampai 8 searah jarum jam. | Sektor 1 = irisan dari atas ke arah jam 1.30 |",
        "| **Penunjuk** | Tangkai berujung titik di luar roda. | Berada di tengah sebuah sektor |",
        "| **Sisa putaran (mod 8)** | Setelah sektor 8 kembali ke sektor 1. Kurangi 8 bila hasil melebihi 8. | `6 + 4 = 10`, `10 − 8 = 2` |",
        "| **Larik** | Deret bagian. Kotak ganjil (1, 3, 5) satu larik, kotak genap (2, 4) larik lain. | Deret 2-larik #62 |",
        "| **Kisi 3x3** | Papan 3 baris x 3 kolom petak, tempat objek berpindah. | Soal #65 |",
        "| **Petak dan cincin tepi** | Petak = sel kisi 3x3 bernomor 1 sampai 9. Cincin = delapan petak tepi tanpa petak 5. | Cincin: 1, 2, 3, 6, 9, 8, 7, 4 |",
        "| **Pantul** | Bergerak sampai ujung lalu berbalik arah. | 1, 5, 9, 5, 1 |",
        "| **Kotak tanya di tengah** | Kotak `?` berada di antara dua kotak yang diketahui. | #65 |",
        "```chain",
        "title: Dua arah putar, masing-masing seperempat putaran per langkah",
        "atas@a | (↻90°) | kanan@b | (↻90°) | bawah@b | (↻90°) | kiri@b",
        "atas@a | (↺90°) | kiri@b | (↺90°) | bawah@b | (↺90°) | kanan@b",
        "```",
        "```board",
        "title: Peta urutan sektor roda (mengelilingi pusat, searah jarum jam)",
        "8@c | 1@a | 2@c",
        "7@c | roda@n | 3@c",
        "6@c | 5@c | 4@c",
        "note: Ini peta urutan, bukan bentuk persis roda. Mulai dari sektor 1 lalu berputar searah jarum jam. Setelah 8 kembali ke 1.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Menghitung 6 + 4 = 10 lalu mencari 'sektor 10'. Roda hanya punya 8 sektor, jadi pada #56 penunjuk yang maju 3 dari sektor 7 tiba di sektor 2, bukan sektor 10.",
    },
    {
      stepNumber: "02",
      title: "Kamus Atribut: Cara Memberi Nomor pada Tiap Atribut",
      explanation: [
        "Sebelum menghitung beda, tiap atribut yang bergerak diberi nomor atau nama tetap. Berikut atribut yang muncul di empat soal Paket 1.",
        "| Atribut | Cara memberi nilai | Soal |",
        "|---|---|---|",
        "| **Penunjuk, sektor arsir, sektor hitam** pada roda | nomor sektor 1 sampai 8 | #56 |",
        "| **Arah batang** | kanan, atas, kiri, bawah | #59 |",
        "| **Letak bulatan kecil** | kanan-atas, kiri-atas, kiri-bawah, kanan-bawah | #59 |",
        "| **Warna bulatan** | putih, arsir, hitam | #59, #62 |",
        "| **Jumlah titik** di dasar kotak | bilangan | #62 |",
        "| **Letak persegi pada halter** | kiri, atas, kanan, bawah | #62 |",
        "| **Petak** objek di kisi | nomor petak 1 sampai 9, baris demi baris | #65 |",
        "**Halter** adalah figur di #62: sebuah persegi hitam di satu ujung garis, sebuah lingkaran di ujung lain, dan segitiga kecil di sisi garis. Arahnya dicatat lewat **letak persegi**.",
        "```chain",
        "title: Letak persegi pada halter berpindah searah jarum jam tiap seperempat putaran",
        "kanan@a | (↻90°) | bawah@b | (↻90°) | kiri@b | (↻90°) | atas@b | (↻90°) | kanan@h",
        "```",
        "Pada kisi #65 petak dinomori baris demi baris. Kedelapan petak tepi membentuk **cincin**, yaitu jalur yang dipakai objek bergerak.",
        "```board",
        "title: Peta petak kisi 3x3 dan cincin tepi (urutan searah jarum jam: 1, 2, 3, 6, 9, 8, 7, 4)",
        "1@a | 2@a | 3@a",
        "4@a | 5@c | 6@a",
        "7@a | 8@a | 9@a",
        "note: Petak 5 di tengah tidak termasuk cincin. Dari petak 4 satu langkah searah jarum jam kembali ke petak 1.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Menomori petak kisi menurut cincin (1, 2, 3, 4, ...) alih-alih baris demi baris. Pada #65, petak 6 ada di kanan tengah dan petak 8 di bawah tengah, sehingga salah nomor langsung menggeser jawaban.",
    },
    {
      stepNumber: "03",
      title: "Katalog Transformasi: Pola Beda yang Sering Muncul",
      explanation: [
        "Setiap deret atribut hampir selalu mengikuti salah satu pola berikut. Kenali polanya, lalu lanjutkan satu langkah.",
        "| Pola | Cara menulis | Contoh deret | Dari soal |",
        "|---|---|---|---|",
        "| **Beda tetap maju** | `+k` tiap langkah | 1, 4, 7, 2 (`+3`, lalu sisa putaran) | #56 penunjuk |",
        "| **Beda tetap mundur** | `−k` tiap langkah | 2, 1, 8, 7 (`−1`) | #56 sektor arsir |",
        "| **Beda bertingkat** | `+1, +2, +3, ...` | 5, 6, 8, 3 | #56 sektor hitam |",
        "| **Putar tetap** | `↺90°` atau `↻90°` tiap langkah | kanan, atas, kiri | #59, #62 |",
        "| **Bergantian** | dua nilai silih berganti | putih, hitam, putih | #59 warna bulatan |",
        "| **Naik tiap dua kotak** | nilai sama dua kali, lalu naik | 1, 1, 2, 2, 3 | #62 jumlah titik |",
        "| **Tiga keadaan naik** | putih, arsir, hitam | putih, arsir, hitam | #62 isi lingkaran |",
        "| **Keliling cincin** | satu petak searah jarum jam | 7, 4, 1, 2, 3 | #65 silang |",
        "| **Pantul** | berbalik di ujung jalur | 1, 5, 9, 5, 1 | #65 petak arsir |",
        "```chain",
        "title: Beda tetap dan beda bertingkat pada roda 8 sektor",
        "1@n | (+3) | 4@n | (+3) | 7@n | (+3) | 2@h",
        "5@n | (+1) | 6@n | (+2) | 8@n | (+3) | 3@n | (+4) | 7@h",
        "```",
        "```chain",
        "title: Pantul: bergerak di diagonal lalu berbalik di sudut",
        "1@n | (→) | 5@n | (→) | 9@n | (berbalik) | 5@n | (→) | 1@h",
        "```",
        "Tanda `(+3)` pada chain di atas berarti maju 3 sektor, dan sisa putaran dihitung terhadap 8: `7 + 3 = 10`, sisa `2`.",
      ].join("\n"),
      diagram: {
        kind: "figural-serial-analogy",
        title: "Simulator Audit 4 Atribut Figural: Sisi, Rotasi, Orbit & Fill",
        caption: "Ganti tab atribut untuk melacak satu komponen per tahap secara disiplin.",
      },
      formula:
        "Beda tetap: `+k` | Bertingkat: `+1, +2, +3` | Putar: `±90°` | Larik: `1, 3, 5`",
      commonPitfall:
        "Menganggap semua atribut berbeda sama. Pada #56 tiga atribut bergerak dengan tiga pola berbeda (`+3`, `−1`, dan bertingkat), jadi tiap atribut wajib diberi deretnya sendiri.",
    },
    {
      stepNumber: "04",
      title: "Mengenali Jenis Serial dan Jenis Pertanyaan",
      explanation: [
        "Tiga pertanyaan pertama menentukan jenis soal dalam lima detik.",
        "```steps",
        "title: Lima detik pertama: tiga pertanyaan",
        "Sekeluarga? | Apakah semua kotak berbentuk sama, atau ada dua keluarga bentuk bergantian?",
        "Apa yang bergerak? | Roda, batang, objek di kisi, atau jumlah titik",
        "Di mana kotak tanya? | Di ujung kanan atau di tengah deret",
        "```",
        "| Tanda di gambar | Jenis serial | Soal |",
        "|---|---|---|",
        "| Satu roda, beberapa penanda di sektor berbeda | Roda 8 sektor, beda per penanda | #56 |",
        "| Satu figur berputar sambil mengganti warna | Rotasi seluruh gambar dan warna bergantian | #59 |",
        "| Kotak 1 dan 2 tampak tidak berhubungan | Deret 2-larik | #62 |",
        "| Objek berpindah petak di kisi 3x3 | Lintasan kisi | #65 |",
        "**Jenis pertanyaan.** Tiga soal bertanya *kotak berikutnya di ujung deret* (#56, #59, #62). Satu soal bertanya *kotak di tengah deret* (#65), sehingga pilihan harus cocok dengan kotak sebelum dan sesudahnya.",
        "| Status opsi | Artinya | Contoh pada #59 |",
        "|---|---|---|",
        "| **Lolos** | Cocok di semua atribut. Itulah jawaban. | Opsi A |",
        "| **Pengecoh dekat** | Gagal di satu atribut. | Opsi B (warna) dan opsi C (arah batang) |",
        "| **Pengecoh jauh** | Gagal di dua atribut atau lebih. | Opsi D (arah batang dan warna) dan opsi E (arah batang dan letak bulatan) |",
      ].join("\n"),
      commonPitfall:
        "Pada #62 mencari satu aturan dari kotak 1 ke kotak 2. Kedua kotak itu dua keluarga bentuk berbeda, jadi hubungan yang dicari memang tidak ada.",
    },
    {
      stepNumber: "05",
      title: "Metode 4 Langkah: Lacak Satu Atribut pada Satu Waktu",
      explanation: [
        "Empat contoh berikutnya memakai metode yang sama persis. Hafalkan empat langkahnya.",
        "```steps",
        "title: Metode 4 Langkah (target total sekitar 40 detik)",
        "Daftar | Tulis atribut yang berubah, abaikan yang tetap",
        "Nomori | Beri nilai tiap kotak, tulis sebagai deret",
        "Hitung beda | Cari beda tiap deret, uji di semua pasangan kotak, lalu lanjutkan ke kotak tanya",
        "Cocokkan | Uji opsi, coret pada atribut pertama yang gagal",
        "```",
        "| Langkah | Apa yang dilakukan | Pertanyaan pemandu |",
        "|---|---|---|",
        "| 1. Daftar | Sebut atribut yang berubah dengan istilah kamus. Atribut yang selalu sama tidak dilacak. | Apa saja yang bergerak? |",
        "| 2. Nomori | Beri nomor sektor, petak, arah, atau warna, lalu tulis nilai kotak 1 sampai kotak terakhir. | Apa deret nilainya? |",
        "| 3. Hitung beda | Hitung beda antar pasangan kotak berurutan. Beda dipercaya bila cocok di semua pasangan. | Berlaku di semua langkah? |",
        "| 4. Cocokkan | Tulis nilai kotak tanya per atribut, lalu uji opsi menurut urutan yang dinyatakan di tiap contoh. | Atribut mana yang pertama gagal? |",
        "**Aturan alasan.** Setiap pengecoh diberi **satu** alasan: atribut pertama yang gagal menurut urutan uji soal itu. **Aturan percaya.** Hanya atribut yang bedanya terbukti di lebih dari satu pasangan kotak yang boleh menentukan jawaban.",
        "```bars",
        "title: Anggaran waktu usulan (detik), total 40",
        "unit: dtk",
        "Daftar atribut | 6 | b",
        "Nomori dan tulis deret | 12 | b",
        "Hitung beda dan lanjutkan | 12 | a",
        "Cocokkan opsi | 10 | h",
        "note: Usulan awal. Setelah metode dikuasai, Trik Cepat boleh dipakai sebagai jalan pintas, bukan pengganti pembahasan.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Melacak semua atribut sekaligus dengan mata. Pada #56 tiga atribut bergerak bersamaan, dan hanya deret yang ditulis per atribut yang membuat bedanya terlihat.",
    },
    {
      stepNumber: "06",
      title: "Contoh 1: Roda 8 Sektor dengan Beda Bertingkat (#56)",
      explanation:
        "Soal ini memakai **roda 8 sektor**. Jenis pertanyaan: kotak berikutnya di ujung deret. Teknik: **nomori sektor, tulis tiga deret (penunjuk, arsir, hitam), hitung beda tiap deret, lalu uji opsi**. Urutan uji opsi: penunjuk, sektor arsir, sektor hitam.",
      formula:
        "Jenis soal: `Roda 8 sektor` | Teknik: `Satu deret per atribut` | Cek akhir: `Penunjuk, arsir, hitam`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #56",
          timeTargetSec: 45,
          imageUrl: PAKET1_TIU_EXAMPLES["#56"].imageUrl,
          problem:
            "Amati urutan figur dari kotak pertama hingga terakhir. Pilihlah gambar yang paling sesuai untuk mengisi posisi (?):",
          options: [
            {
              id: "A",
              text: "Gambar A (penunjuk sektor 5, arsir sektor 6, hitam sektor 8)",
              isCorrect: false,
              trapReason:
                "Penunjuk dan arsir benar, tetapi sektor hitam di 8, seharusnya 7 karena `3 + 4 = 7`. Sektor 8 hanya tercapai bila langkah terakhir `+5`.",
            },
            { id: "B", text: "Gambar B (penunjuk sektor 5, arsir sektor 6, hitam sektor 7)", isCorrect: true },
            {
              id: "C",
              text: "Gambar C (penunjuk sektor 5, arsir sektor 7, hitam sektor 7)",
              isCorrect: false,
              trapReason:
                "Penunjuk benar, tetapi sektor arsir di 7, seharusnya 6 karena arsir mundur 1 tiap kotak (`7 − 1 = 6`). Sektor 7 berarti arsir tidak bergerak.",
            },
            {
              id: "D",
              text: "Gambar D (penunjuk sektor 6, arsir sektor 6, hitam sektor 7)",
              isCorrect: false,
              trapReason:
                "Penunjuk di sektor 6, seharusnya 5 karena penunjuk maju 3 tiap kotak (`2 + 3 = 5`). Sektor 6 berarti langkahnya `+4`.",
            },
            {
              id: "E",
              text: "Gambar E (penunjuk sektor 7, arsir sektor 6, hitam sektor 6)",
              isCorrect: false,
              trapReason:
                "Penunjuk di sektor 7, seharusnya 5 karena `2 + 3 = 5`. Sektor 7 berarti langkahnya `+5`.",
            },
          ],
          steps: [
            [
              "**Papan dan legenda.** Roda dinomori 1 sampai 8 searah jarum jam (kamus). Tiga atribut bergerak: penunjuk, sektor arsir, dan sektor hitam. Tiap atribut ditulis sebagai deret nomor sektor.",
              "```board",
              "title: Posisi tiap atribut (nomor sektor)",
              "head: Kotak 1 | Kotak 2 | Kotak 3 | Kotak 4 | Kotak 5",
              "Penunjuk:: 1@a | 4@a | 7@a | 2@a | ?@g",
              "Arsir:: 2@b | 1@b | 8@b | 7@b | ?@g",
              "Hitam:: 5@c | 6@c | 8@c | 3@c | ?@g",
              "note: Di kotak 3 sektor arsir dan sektor hitam sama-sama 8. Hitam menutupi arsir, sehingga hanya hitam yang tampak.",
              "```",
            ].join("\n"),
            [
              "**Deret penunjuk: beda tetap +3.** Karena `1 → 4 → 7 → 10` dan 10 melebihi 8, sisa putarannya `10 − 8 = 2`, sehingga deretnya 1, 4, 7, 2. Kotak 5: `2 + 3 = 5`.",
              "```chain",
              "title: Penunjuk: +3 di setiap langkah",
              "1@n | (+3) | 4@n | (+3) | 7@n | (+3) | 2@n | (+3) | 5@h",
              "```",
            ].join("\n"),
            [
              "**Deret sektor arsir: beda tetap −1.** Karena `2 → 1 → 0`, dan sektor 0 sama dengan sektor 8, deretnya 2, 1, 8, 7. Kotak 5: `7 − 1 = 6`.",
              "```chain",
              "title: Sektor arsir: −1 di setiap langkah (mundur)",
              "2@n | (−1) | 1@n | (−1) | 8@n | (−1) | 7@n | (−1) | 6@h",
              "```",
            ].join("\n"),
            [
              "**Deret sektor hitam: beda bertingkat +1, +2, +3.** Karena bedanya naik 1 tiap langkah, langkah berikutnya `+4`. Deret 5, 6, 8, 3 (`8 + 3 = 11`, sisa putaran `11 − 8 = 3`). Kotak 5: `3 + 4 = 7`.",
              "```chain",
              "title: Sektor hitam: beda naik 1 tiap langkah",
              "5@n | (+1) | 6@n | (+2) | 8@n | (+3) | 3@n | (+4) | 7@h",
              "```",
            ].join("\n"),
            [
              "**Uji opsi.** Kotak 5 harus: penunjuk 5, arsir 6, hitam 7. Urutan uji: penunjuk, arsir, hitam. Satu alasan per opsi, yaitu uji pertama yang gagal.",
              "```board",
              "title: Tabel uji opsi (nomor sektor)",
              "head: Penunjuk 5 | Arsir 6 | Hitam 7 | Status",
              "Opsi A:: ✓@b | ✓@b | ✗@x | Gugur@n",
              "Opsi B:: ✓@b | ✓@b | ✓@b | Lolos@h",
              "Opsi C:: ✓@b | ✗@x | ✓@b | Gugur@n",
              "Opsi D:: ✗@x | ✓@b | ✓@b | Gugur@n",
              "Opsi E:: ✗@x | ✓@b | ✗@x | Gugur@n",
              "note: E gagal di penunjuk dan hitam, tetapi hanya uji pertama (penunjuk) yang ditulis sebagai alasan.",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi B` (penunjuk sektor 5, arsir sektor 6, hitam sektor 7)",
          shortcutNote:
            "Dua atribut berbeda tetap menyaring paling cepat: penunjuk harus 5 (coret D dan E) dan arsir harus 6 (coret C). Tersisa A dan B, dibedakan oleh sektor hitam: harus 7, jadi B.",
        },
      ],
      commonPitfall:
        "Menganggap sektor hitam ikut beda tetap +3 menghasilkan sektor 6, persis sektor hitam pada opsi E. Beda hitam naik 1 tiap langkah, jadi langkah terakhir `+4`.",
      guided: {
        prompt: [
          "**Soal mini (roda 8 sektor).** Sektor arsir mundur 2 tiap kotak: kotak 1 di sektor 3, kotak 2 di sektor 1.",
          "```chain",
          "title: Sudah dikerjakan: beda −2",
          "3@a | (−2) | 1@a | (−2) | ?@g | (−2) | ?@g",
          "```",
          "**Giliran Anda:** tentukan sektor arsir di kotak 3 dan kotak 4. Ingat, sisa putaran dihitung terhadap 8.",
        ].join("\n"),
        reveal: [
          "Kotak 3: `1 − 2 = −1`, tambah 8 menjadi 7. Kotak 4: `7 − 2 = 5`.",
          "```chain",
          "3@a | (−2) | 1@a | (−2) | 7@h | (−2) | 5@h",
          "```",
          "**Jawaban: kotak 3 di sektor 7, kotak 4 di sektor 5.**",
        ].join("\n"),
      },
    },
    {
      stepNumber: "07",
      title: "Contoh 2: Rotasi Seluruh Gambar dan Warna Bergantian (#59)",
      explanation:
        "Soal ini memakai **rotasi seluruh gambar** dengan warna bergantian. Jenis pertanyaan: kotak berikutnya di ujung deret. Teknik: **tulis tiga deret (arah batang, letak bulatan, warna bulatan) dan lanjutkan satu langkah**. Urutan uji opsi: arah batang, letak bulatan, warna bulatan.",
      formula:
        "Jenis soal: `Rotasi dan warna bergantian` | Teknik: `Tiga deret` | Cek akhir: `Batang, letak, warna`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #59",
          timeTargetSec: 25,
          imageUrl: PAKET1_TIU_EXAMPLES["#59"].imageUrl,
          problem: "Tentukan gambar lanjutan yang tepat untuk urutan ke-4 berikut:",
          options: [
            { id: "A", text: "Gambar A (batang ke bawah, bulatan kecil kanan-bawah berwarna hitam)", isCorrect: true },
            {
              id: "B",
              text: "Gambar B (batang ke bawah, bulatan kecil kanan-bawah berwarna putih)",
              isCorrect: false,
              trapReason:
                "Batang dan letak bulatan benar, tetapi bulatannya putih. Warna bergantian putih, hitam, putih, jadi kotak 4 berwarna hitam.",
            },
            {
              id: "C",
              text: "Gambar C (batang ke kanan, bulatan kecil kanan-bawah berwarna hitam)",
              isCorrect: false,
              trapReason:
                "Batang menghadap kanan, seharusnya bawah. Arah kanan baru kembali di kotak 5, setelah kanan, atas, kiri, bawah.",
            },
            {
              id: "D",
              text: "Gambar D (batang ke kanan, bulatan kecil kanan-bawah berwarna putih)",
              isCorrect: false,
              trapReason:
                "Batang menghadap kanan seperti kotak 1, padahal sudah tiga langkah berlalu (kanan, atas, kiri), jadi kotak 4 menghadap bawah.",
            },
            {
              id: "E",
              text: "Gambar E (batang ke atas, bulatan kecil kiri-atas berwarna hitam)",
              isCorrect: false,
              trapReason:
                "Batang menghadap atas, seharusnya bawah. Gambar ini identik dengan kotak 2, yaitu mundur dua langkah.",
            },
          ],
          steps: [
            [
              "**Papan dan legenda.** Tiga atribut berubah di tiap kotak: arah batang, letak bulatan kecil, dan warna bulatan. Besar lingkaran hitam tidak berubah.",
              "```board",
              "title: Tiga deret pada kotak 1 sampai 3",
              "head: Kotak 1 | Kotak 2 | Kotak 3 | Kotak 4",
              "Arah batang:: kanan@a | atas@a | kiri@a | ?@g",
              "Letak bulatan:: kanan-atas@b | kiri-atas@b | kiri-bawah@b | ?@g",
              "Warna bulatan:: putih@c | hitam@c | putih@c | ?@g",
              "```",
            ].join("\n"),
            [
              "**Arah batang berputar ↺90° tiap kotak.** Karena kanan ke atas adalah seperempat putaran berlawanan jarum jam, dan atas ke kiri sama. Langkah berikutnya: kiri ke bawah.",
              "```chain",
              "title: Arah batang",
              "kanan@n | (↺90°) | atas@n | (↺90°) | kiri@n | (↺90°) | bawah@h",
              "```",
            ].join("\n"),
            [
              "**Letak bulatan juga berputar ↺90°.** Karena kanan-atas, kiri-atas, kiri-bawah mengikuti arah putar yang sama, kotak 4 di kanan-bawah. Jadi seluruh gambar berputar, bukan hanya batang.",
              "```chain",
              "title: Letak bulatan kecil",
              "kanan-atas@n | (↺90°) | kiri-atas@n | (↺90°) | kiri-bawah@n | (↺90°) | kanan-bawah@h",
              "```",
            ].join("\n"),
            [
              "**Warna bulatan bergantian putih dan hitam.** Karena kotak ganjil putih dan kotak genap hitam, kotak 4 berwarna hitam.",
            ].join("\n"),
            [
              "**Uji opsi.** Kotak 4 harus: batang bawah, bulatan kanan-bawah, warna hitam. Urutan uji: batang, letak, warna. Satu alasan per opsi.",
              "```board",
              "title: Tabel uji opsi",
              "head: Batang bawah | Bulatan kanan-bawah | Warna hitam | Status",
              "Opsi A:: ✓@b | ✓@b | ✓@b | Lolos@h",
              "Opsi B:: ✓@b | ✓@b | ✗@x | Gugur@n",
              "Opsi C:: ✗@x | ✓@b | ✓@b | Gugur@n",
              "Opsi D:: ✗@x | ✓@b | ✗@x | Gugur@n",
              "Opsi E:: ✗@x | ✗@x | ✓@b | Gugur@n",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi A` (batang ke bawah, bulatan kecil hitam di kanan-bawah)",
          shortcutNote:
            "Dua cek cukup: bulatan harus hitam (coret B dan D), batang harus ke bawah (coret C dan E).",
        },
      ],
      commonPitfall:
        "Opsi C dan D sudah benar di letak bulatan (kanan-bawah). Memeriksa bulatan saja tidak cukup, karena batangnya masih menghadap kanan.",
      guided: {
        prompt: [
          "**Soal mini (rotasi dan warna bergantian).** Sebuah panah berputar searah jarum jam. Warna bergantian hitam dan putih.",
          "```board",
          "title: Sudah dikerjakan: kotak 1 sampai 3",
          "head: Kotak 1 | Kotak 2 | Kotak 3 | Kotak 4",
          "Arah panah:: atas@a | kanan@a | bawah@a | ?@g",
          "Warna:: hitam@c | putih@c | hitam@c | ?@g",
          "note: Panah berputar ↻90° tiap kotak.",
          "```",
          "**Giliran Anda:** tentukan arah dan warna panah di kotak 4.",
        ].join("\n"),
        reveal: [
          "Searah jarum jam, bawah menjadi kiri. Warna bergantian hitam, putih, hitam, jadi kotak 4 putih.",
          "**Jawaban: panah menghadap kiri, berwarna putih.**",
        ].join("\n"),
      },
    },
    {
      stepNumber: "08",
      title: "Contoh 3: Deret Dua Larik Selang-Seling (#62)",
      explanation:
        "Soal ini memakai **deret 2-larik**. Jenis pertanyaan: kotak berikutnya di ujung deret, dan kotak 5 itu ganjil, sehingga yang dilacak hanya **larik ganjil** (kotak 1, 3, 5). Teknik: **kenali dua keluarga bentuk, abaikan larik genap, lacak larik ganjil per atribut**. Urutan uji opsi: keluarga bentuk, letak persegi, isi lingkaran.",
      formula:
        "Jenis soal: `Deret 2-larik` | Teknik: `Lacak kotak 1, 3, 5` | Cek akhir: `Keluarga, letak persegi, isi lingkaran`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #62",
          timeTargetSec: 40,
          imageUrl: PAKET1_TIU_EXAMPLES["#62"].imageUrl,
          problem:
            "Dari lima pilihan gambar A sampai E, manakah yang tepat melengkapi bagian bertanda tanya (?) pada deret figur di atas?",
          options: [
            {
              id: "A",
              text: "Gambar A (halter dengan persegi di kanan, lingkaran hitam di kiri, segitiga putih di atas, 3 titik)",
              isCorrect: true,
            },
            {
              id: "B",
              text: "Gambar B (halter dengan persegi di bawah, lingkaran hitam di atas, segitiga putih di kanan, 3 titik)",
              isCorrect: false,
              trapReason:
                "Persegi berada di bawah. Letak persegi pada kotak ganjil berpindah kiri, atas, kanan, jadi kotak 5 harus bersegi di kanan.",
            },
            {
              id: "C",
              text: "Gambar C (halter dengan persegi di kiri, lingkaran hitam di kanan, segitiga putih di bawah, 3 titik)",
              isCorrect: false,
              trapReason:
                "Persegi berada di kiri, sama seperti kotak 1. Dari kotak 3 (persegi di atas), letaknya harus bergeser ke kanan.",
            },
            {
              id: "D",
              text: "Gambar D (halter dengan persegi di kanan, lingkaran putih di kiri, segitiga hitam di atas, 3 titik)",
              isCorrect: false,
              trapReason:
                "Letak persegi benar, tetapi lingkarannya putih. Isi lingkaran naik putih, arsir, hitam, jadi kotak 5 harus hitam, bukan kembali putih.",
            },
            {
              id: "E",
              text: "Gambar E (persegi terbelah diagonal dengan separuh hitam dan belah ketupat kecil, 3 titik)",
              isCorrect: false,
              trapReason:
                "Ini keluarga persegi terbelah, yang menghuni kotak genap. Kotak 5 ganjil, jadi harus keluarga halter.",
            },
          ],
          steps: [
            [
              "**Papan dan legenda.** Kotak 1 dan 3 berbentuk halter. Kotak 2 dan 4 berbentuk persegi terbelah diagonal. Dua keluarga bentuk bergantian berarti **deret 2-larik**, dan kotak 5 yang ditanya ikut larik halter.",
              "```board",
              "title: Dua larik pada deret lima kotak",
              "head: Kotak 1 | Kotak 2 | Kotak 3 | Kotak 4 | Kotak 5",
              "Larik ganjil (halter):: halter@a | _ | halter@a | _ | ?@h",
              "Larik genap (terbelah):: _ | terbelah@b | _ | terbelah@b | _",
              "note: Larik genap berputar ↻90° dan separuh arsirnya menjadi hitam, tetapi tidak diperlukan untuk menjawab kotak 5.",
              "```",
            ].join("\n"),
            [
              "**Jumlah titik naik 1 tiap dua kotak.** Karena deretnya 1, 1, 2, 2, maka kotak 5 memuat 3 titik. Semua opsi memuat 3 titik, jadi atribut ini tidak membedakan opsi.",
              "```chain",
              "title: Jumlah titik per kotak",
              "1@n | (tetap) | 1@n | (+1) | 2@n | (tetap) | 2@n | (+1) | 3@h",
              "```",
            ].join("\n"),
            [
              "**Letak persegi berputar ↻90° tiap langkah larik.** Karena persegi di kiri (kotak 1) lalu di atas (kotak 3), langkah berikutnya di kanan (kotak 5). Halter ditaruh dengan lingkaran di kiri dan segitiga di atas.",
              "```chain",
              "title: Letak persegi pada larik ganjil",
              "kiri@a | (↻90°) | atas@a | (↻90°) | kanan@h",
              "```",
            ].join("\n"),
            [
              "**Isi lingkaran naik putih, arsir, hitam.** Karena kotak 1 putih dan kotak 3 arsir, tahap ketiga adalah hitam. Isi persegi selalu hitam.",
              "```chain",
              "title: Isi lingkaran pada larik ganjil",
              "putih@n | (+1 tahap) | arsir@n | (+1 tahap) | hitam@h",
              "```",
            ].join("\n"),
            [
              "**Cek kejanggalan: segitiga.** Segitiga hitam di kotak 1 dan kotak 3, tetapi opsi A memakai segitiga putih dan opsi D segitiga hitam. Perubahan itu tidak bisa diturunkan dari dua kotak ganjil, jadi segitiga tidak dipakai sebagai penentu. Penentu antara A dan D adalah lingkaran, yang aturannya terbukti.",
            ].join("\n"),
            [
              "**Uji opsi.** Kotak 5 harus: keluarga halter, persegi di kanan, lingkaran hitam. Urutan uji: keluarga, letak persegi, isi lingkaran. Satu alasan per opsi.",
              "```board",
              "title: Tabel uji opsi",
              "head: Halter | Persegi di kanan | Lingkaran hitam | Status",
              "Opsi A:: ✓@b | ✓@b | ✓@b | Lolos@h",
              "Opsi B:: ✓@b | ✗@x | ✓@b | Gugur@n",
              "Opsi C:: ✓@b | ✗@x | ✓@b | Gugur@n",
              "Opsi D:: ✓@b | ✓@b | ✗@x | Gugur@n",
              "Opsi E:: ✗@x | ✗@x | ✓@b | Gugur@n",
              "note: E bukan halter, jadi gugur di uji pertama.",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi A` (halter: persegi di kanan, lingkaran hitam di kiri, segitiga putih di atas)",
          shortcutNote:
            "Dua cek cukup: persegi harus di kanan pada halter (coret B, C, dan E), lalu lingkaran harus hitam (coret D).",
        },
      ],
      commonPitfall:
        "Mencari satu aturan dari kotak 1 ke kotak 2 membandingkan halter dengan persegi terbelah, dua keluarga yang tidak berhubungan. Larik ganjil dan larik genap harus dibaca sendiri-sendiri.",
      guided: {
        prompt: [
          "**Soal mini (deret 2-larik).** Kotak 1, 3, 5 berisi panah. Kotak 2 dan 4 berisi bintang. Panah berputar ↻90° tiap langkah larik dan jumlah titiknya naik 1.",
          "```board",
          "title: Sudah dikerjakan: larik ganjil",
          "head: Kotak 1 | Kotak 2 | Kotak 3 | Kotak 4 | Kotak 5",
          "Larik ganjil:: ↑ 1 titik@a | _ | → 2 titik@a | _ | ?@g",
          "Larik genap:: _ | bintang@n | _ | bintang@n | _",
          "```",
          "**Giliran Anda:** tentukan arah dan jumlah titik pada kotak 5. Larik genap boleh diabaikan.",
        ].join("\n"),
        reveal: [
          "Larik ganjil: atas menjadi kanan, lalu kanan menjadi bawah (searah jarum jam). Titik naik 1 dari 2 menjadi 3.",
          "```board",
          "Larik ganjil:: ↑ 1 titik@a | _ | → 2 titik@a | _ | ↓ 3 titik@h",
          "```",
          "**Jawaban: panah ke bawah dengan 3 titik.**",
        ].join("\n"),
      },
    },
    {
      stepNumber: "09",
      title: "Contoh 4: Lintasan Objek di Kisi 3x3 (#65)",
      explanation:
        "Soal ini memakai **lintasan kisi 3x3** dan kotak tanya berada **di tengah deret**. Jenis pertanyaan: kotak di tengah, jadi jawaban harus cocok dengan kotak sebelum dan sesudahnya. Teknik: **nomori petak, tulis satu deret per objek, tentukan gerak tiap objek, lalu uji opsi**. Urutan uji opsi: silang, titik, petak arsir.",
      formula:
        "Jenis soal: `Lintasan kisi` | Teknik: `Satu deret per objek` | Cek akhir: `Silang, titik, arsir`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #65",
          timeTargetSec: 40,
          imageUrl: PAKET1_TIU_EXAMPLES["#65"].imageUrl,
          problem:
            "Perhatikan kesinambungan susunan geometris pada deret gambar berikut. Tentukan gambar yang paling tepat di posisi (?):",
          options: [
            {
              id: "A",
              text: "Gambar A (silang di petak 2, arsir di petak 5, titik di petak 9)",
              isCorrect: false,
              trapReason:
                "Silang benar, tetapi titik di petak 9, seharusnya 8. Petak 9 adalah posisi titik di kotak 3, jadi titik belum bergerak.",
            },
            {
              id: "B",
              text: "Gambar B (silang di petak 2, arsir di petak 6, titik di petak 8)",
              isCorrect: false,
              trapReason:
                "Silang dan titik benar, tetapi arsir di petak 6, seharusnya 5. Arsir hanya melewati petak 1, 5, dan 9, tidak pernah petak 6.",
            },
            { id: "C", text: "Gambar C (silang di petak 2, arsir di petak 5, titik di petak 8)", isCorrect: true },
            {
              id: "D",
              text: "Gambar D (silang di petak 3, arsir di petak 5, titik di petak 8)",
              isCorrect: false,
              trapReason:
                "Silang di petak 3, seharusnya 2. Petak 3 adalah posisi silang di kotak 5, satu langkah setelah kotak 4.",
            },
            {
              id: "E",
              text: "Gambar E (silang di petak 2, titik di petak 5, arsir di petak 8)",
              isCorrect: false,
              trapReason:
                "Silang benar, tetapi titik di petak 5, seharusnya 8. Titik hanya berjalan di cincin tepi, tidak pernah di petak 5 yang berada di tengah.",
            },
          ],
          steps: [
            [
              "**Papan dan legenda.** Petak dinomori 1 sampai 9 baris demi baris (kamus). Tiga objek bergerak: silang (✕), titik hitam (●), dan petak arsir (▨). Kotak 4 yang ditanya diapit kotak 3 dan kotak 5, jadi deret tiap objek memuat dua ujung yang diketahui.",
              "```board",
              "title: Petak tiap objek di kotak 1 sampai 5",
              "head: Kotak 1 | Kotak 2 | Kotak 3 | Kotak 4 | Kotak 5",
              "Silang:: 7@a | 4@a | 1@a | ?@g | 3@a",
              "Titik:: 3@b | 6@b | 9@b | ?@g | 7@b",
              "Arsir:: 1@c | 5@c | 9@c | ?@g | 1@c",
              "note: Di kotak 3 titik dan petak arsir sama-sama di petak 9 (titik menimpa arsir).",
              "```",
            ].join("\n"),
            [
              "**Silang bergerak satu petak per kotak di cincin, searah jarum jam.** Karena cincin 1, 2, 3, 6, 9, 8, 7, 4 memuat 7, 4, 1 secara berurutan, dan dugaan itu menurunkan kotak 4 di petak 2 serta kotak 5 di petak 3, tepat seperti gambar kotak 5.",
              "```chain",
              "title: Silang di cincin",
              "7@n | (→) | 4@n | (→) | 1@n | (→) | 2@h | (→) | 3@n",
              "```",
            ].join("\n"),
            [
              "**Titik juga bergerak satu petak per kotak di cincin.** Karena 3, 6, 9 berurutan di cincin, kotak 4 di petak 8 dan kotak 5 di petak 7, cocok dengan gambar kotak 5.",
              "```chain",
              "title: Titik di cincin",
              "3@n | (→) | 6@n | (→) | 9@n | (→) | 8@h | (→) | 7@n",
              "```",
            ].join("\n"),
            [
              "**Petak arsir bergerak di diagonal lalu berbalik.** Karena 1, 5, 9 adalah diagonal, berbalik di sudut 9 menghasilkan kotak 4 di petak 5 dan kotak 5 di petak 1, cocok dengan gambar kotak 5.",
              "```chain",
              "title: Petak arsir: pantul di sudut",
              "1@n | (→) | 5@n | (→) | 9@n | (berbalik) | 5@h | (→) | 1@n",
              "```",
            ].join("\n"),
            [
              "**Uji opsi.** Kotak 4 harus: silang di petak 2, titik di petak 8, arsir di petak 5. Urutan uji: silang, titik, arsir. Satu alasan per opsi.",
              "```board",
              "title: Tabel uji opsi",
              "head: Silang 2 | Titik 8 | Arsir 5 | Status",
              "Opsi A:: ✓@b | ✗@x | ✓@b | Gugur@n",
              "Opsi B:: ✓@b | ✓@b | ✗@x | Gugur@n",
              "Opsi C:: ✓@b | ✓@b | ✓@b | Lolos@h",
              "Opsi D:: ✗@x | ✓@b | ✓@b | Gugur@n",
              "Opsi E:: ✓@b | ✗@x | ✗@x | Gugur@n",
              "note: E gagal di titik dan arsir (keduanya tertukar), tetapi hanya uji pertama (titik) yang ditulis sebagai alasan.",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi C` (silang di petak 2, arsir di petak 5, titik di petak 8)",
          shortcutNote:
            "Cek petak tengah dulu: arsir harus di petak 5 (coret B dan E). Lalu silang harus di petak 2 (coret D), lalu titik harus di petak 8 (coret A).",
        },
      ],
      commonPitfall:
        "Soal ini bertanya di tengah deret. Mencocokkan hanya dengan kotak 3 membuat opsi A tampak benar, sebab titiknya di petak 9 seperti di kotak 3. Dari petak 9 ke petak 7 di kotak 5 tidak bisa ditempuh dalam satu langkah, jadi kotak 5 harus ikut dicek.",
      guided: {
        prompt: [
          "**Soal mini (lintasan cincin).** Silang bergerak satu petak per kotak di cincin searah jarum jam (1, 2, 3, 6, 9, 8, 7, 4, lalu kembali ke 1).",
          "```chain",
          "title: Sudah dikerjakan: kotak 1 dan 2",
          "4@a | (→) | 1@a | (→) | ?@g | (→) | ?@g",
          "```",
          "**Giliran Anda:** tentukan petak silang di kotak 3 dan kotak 4.",
        ].join("\n"),
        reveal: [
          "Dari petak 1 satu langkah searah jarum jam adalah petak 2, lalu petak 3.",
          "```chain",
          "4@a | (→) | 1@a | (→) | 2@h | (→) | 3@h",
          "```",
          "**Jawaban: kotak 3 di petak 2, kotak 4 di petak 3.**",
        ].join("\n"),
      },
    },
  ],
  strategyLadder: {
    basicLabel: "Cara Menatap Semua Atribut",
    basic:
      "Pandangi seluruh deret dan gambar ulang kotak tanya di kepala. Pengecoh sengaja benar di sebagian atribut, jadi cara ini mudah salah.",
    standardLabel: "Metode 4 Langkah",
    standard:
      "Daftar atribut yang berubah, nomori nilainya, hitung beda tiap deret, lalu cocokkan opsi dengan satu alasan per pengecoh.",
    shortcutLabel: "Trik Beda Tetap",
    shortcut:
      "Cek atribut dengan beda tetap lebih dulu (mis. `+3` atau `−1`) karena menyaring opsi paling cepat. Dipakai setelah metode dikuasai, bukan sebelumnya.",
    analysis:
      "Menulis deret per atribut mengubah tebakan visual menjadi hitungan kecil yang bisa diulang, sehingga sisa putaran dan larik tidak lagi menyesatkan.",
  },
  decisionTree: [
    {
      step: "Kenali Jenis Serial",
      question: "Apa ciri paling jelas pada deret gambar ini?",
      branches: [
        {
          condition: "Kotak 1 dan 2 tidak sekeluarga",
          outcome: "Deret 2-larik",
          rule: "Bandingkan kotak 1, 3, 5 sendiri dan kotak 2, 4 sendiri; lacak larik yang memuat kotak tanya.",
        },
        {
          condition: "Satu roda dengan beberapa penanda",
          outcome: "Roda 8 sektor",
          rule: "Nomori sektor 1 sampai 8, tulis satu deret per penanda, hitung beda dan sisa putaran.",
        },
        {
          condition: "Seluruh gambar berputar dan berganti warna",
          outcome: "Rotasi dan warna bergantian",
          rule: "Tulis deret arah, letak, dan warna, lalu lanjutkan satu langkah.",
        },
        {
          condition: "Objek berpindah petak di kisi 3x3",
          outcome: "Lintasan kisi",
          rule: "Nomori petak baris demi baris, tentukan gerak tiap objek (cincin atau pantul), cocokkan dua sisi bila kotak tanya di tengah.",
        },
      ],
    },
    {
      step: "Uji Opsi",
      question: "Bagaimana menolak atau menerima sebuah opsi?",
      branches: [
        {
          condition: "Gagal di atribut pertama yang diuji",
          outcome: "Coret dan tulis satu alasan",
          rule: "Jangan lanjut menguji atribut lain pada opsi itu.",
        },
        {
          condition: "Dua opsi lolos pada atribut yang terbukti",
          outcome: "Bedakan dengan atribut berikutnya",
          rule: "Pakai hanya atribut yang bedanya terbukti di lebih dari satu pasangan kotak.",
        },
        {
          condition: "Tidak ada opsi yang lolos",
          outcome: "Deret yang dilacak keliru",
          rule: "Kembali ke langkah Nomori dan periksa sisa putaran atau salah larik.",
        },
      ],
    },
  ],
  examBridge: {
    cpnsApplication:
      "Mengamankan soal TIU Figural Serial SKD CPNS 2026 (roda sektor, rotasi bergantian, dua larik, kisi 3x3) dalam sekitar 40 detik per soal.",
    bumnApplication:
      "Dipakai pada subtes penalaran abstrak berbentuk deret gambar pada TKD BUMN.",
    lpdpScoringImpact:
      "Melatih menuliskan pola sebagai deret angka, kemampuan yang sama dipakai pada soal deret tes bakat.",
  },
  questions: [
    {
      id: "m41-q1",
      difficulty: "Dasar",
      question:
        "Penunjuk pada roda 8 sektor (dinomori 1 sampai 8 searah jarum jam) berada di sektor 2, 5, 8 pada tiga kotak pertama. Pada kotak keempat, penunjuk berada di ...",
      options: ["sektor 5", "sektor 3", "sektor 1", "sektor 4"],
      correctAnswer: "sektor 3",
      ruleReference: "Beda tetap dan sisa putaran mod 8",
      explanation: [
        "Beda tetap `+3`. Dari sektor 8, `8 + 3 = 11`, dan 11 melebihi 8, jadi sisa putarannya `11 − 8 = 3`.",
        "```chain",
        "2@n | (+3) | 5@n | (+3) | 8@n | (+3) | 3@h",
        "```",
        "Sektor 4 muncul bila putaran dihitung 7 sektor, sektor 1 bila 10 sektor, dan sektor 5 bila bergerak mundur 3.",
      ].join("\n"),
    },
    {
      id: "m41-q2",
      difficulty: "Dasar",
      question:
        "Pada deret lima kotak, kotak 1 adalah segitiga dengan 1 titik, kotak 2 persegi dengan 1 titik, kotak 3 segitiga dengan 2 titik, dan kotak 4 persegi dengan 2 titik. Kotak 5 adalah ...",
      options: [
        "segitiga dengan 2 titik",
        "persegi dengan 2 titik",
        "segitiga dengan 3 titik",
        "persegi dengan 3 titik",
      ],
      correctAnswer: "segitiga dengan 3 titik",
      ruleReference: "Deret 2-larik",
      explanation: [
        "Segitiga dan persegi bergantian, jadi ini dua larik. Kotak 5 ganjil, jadi ikut larik segitiga: 1 titik, 2 titik, lalu 3 titik.",
        "```board",
        "head: Kotak 1 | Kotak 2 | Kotak 3 | Kotak 4 | Kotak 5",
        "Larik ganjil:: △ 1@a | _ | △ 2@a | _ | △ 3@h",
        "Larik genap:: _ | □ 1@b | _ | □ 2@b | _",
        "```",
        "Persegi dengan 3 titik adalah kelanjutan larik genap (kotak 6), bukan kotak 5. Dua opsi dengan 2 titik hanya menyalin kotak 3 atau kotak 4.",
      ].join("\n"),
    },
    {
      id: "m41-q3",
      difficulty: "Menengah",
      question:
        "Silang berjalan di cincin tepi kisi 3x3 dengan urutan petak 1, 2, 3, 6, 9, 8, 7, 4, lalu kembali ke 1. Silang maju 2 petak tiap kotak, dan pada kotak 1 berada di petak 7. Pada kotak 3, silang berada di petak ...",
      options: ["petak 3", "petak 9", "petak 6", "petak 1"],
      correctAnswer: "petak 3",
      ruleReference: "Lintasan cincin kisi 3x3",
      explanation: [
        "Dari petak 7 maju 2 petak: petak 4 lalu petak 1, jadi kotak 2 di petak 1. Dari petak 1 maju 2 petak: petak 2 lalu petak 3, jadi kotak 3 di petak 3.",
        "```chain",
        "title: Dua petak per kotak di cincin",
        "7@n | (2 petak) | 1@n | (2 petak) | 3@h",
        "```",
        "Petak 1 adalah posisi kotak 2, bukan kotak 3. Petak 9 adalah posisi kotak 4, satu kotak terlalu jauh, dan petak 6 tidak pernah dicapai karena bukan kelipatan dua langkah dari petak 7.",
      ].join("\n"),
    },
    {
      id: "m41-q4",
      difficulty: "Menengah",
      question:
        "Pada roda 8 sektor, penunjuk maju 2 sektor tiap kotak dan sektor arsir mundur 2 sektor tiap kotak. Pada kotak 1, penunjuk di sektor 2 dan arsir di sektor 7. Pada kotak 5, penunjuk dan arsir berada di ...",
      options: [
        "penunjuk sektor 2, arsir sektor 1",
        "penunjuk sektor 1, arsir sektor 7",
        "penunjuk sektor 8, arsir sektor 1",
        "penunjuk sektor 2, arsir sektor 7",
      ],
      correctAnswer: "penunjuk sektor 2, arsir sektor 7",
      ruleReference: "Dua deret beda tetap dan putaran penuh",
      explanation: [
        "Empat langkah `±2` sama dengan 8 sektor, satu putaran penuh. Kotak 5 kembali ke posisi kotak 1.",
        "```board",
        "head: Kotak 1 | Kotak 2 | Kotak 3 | Kotak 4 | Kotak 5",
        "Penunjuk:: 2@a | 4@a | 6@a | 8@a | 2@h",
        "Arsir:: 7@b | 5@b | 3@b | 1@b | 7@h",
        "```",
        "Opsi `penunjuk sektor 8, arsir sektor 1` adalah posisi kotak 4, satu langkah terlalu awal.",
      ].join("\n"),
    },
    {
      id: "m41-q5",
      difficulty: "Lanjutan",
      question:
        "Sebuah batang berputar ↺90° tiap kotak: kotak 1 menghadap kanan, kotak 2 atas, kotak 3 kiri. Bulatan kecil bergantian putih (kotak 1), hitam (kotak 2), putih (kotak 3), dan seterusnya. Pada kotak 6 ...",
      options: [
        "batang ke bawah, bulatan hitam",
        "batang ke kiri, bulatan putih",
        "batang ke atas, bulatan hitam",
        "batang ke atas, bulatan putih",
      ],
      correctAnswer: "batang ke atas, bulatan hitam",
      ruleReference: "Deret berulang: siklus 4 arah dan 2 warna",
      explanation: [
        "Arah berulang tiap 4 kotak: kanan, atas, kiri, bawah, lalu kanan lagi. Kotak 5 = kotak 1 (kanan), kotak 6 = kotak 2 (atas). Warna: kotak genap hitam.",
        "```board",
        "head: Kotak 1 | Kotak 2 | Kotak 3 | Kotak 4 | Kotak 5 | Kotak 6",
        "Arah batang:: kanan@a | atas@a | kiri@a | bawah@a | kanan@b | atas@h",
        "Warna bulatan:: putih@n | hitam@a | putih@n | hitam@a | putih@n | hitam@h",
        "```",
        "Opsi `batang ke bawah` bergerak searah jarum jam, opsi `bulatan putih` salah paritas, dan `batang ke kiri` baru terjadi di kotak 3 dan 7.",
      ].join("\n"),
    },
  ],
  errorSpottingTasks: [
    {
      id: "m41-e1",
      flawLocation: "Beda sektor hitam dianggap tetap (#56)",
      flawedWork:
        "Melihat sektor hitam 5, 6, 8, 3, lalu memakai beda tetap `+3` sehingga kotak 5 di sektor 6, dan memilih opsi yang hitamnya di sektor 6.",
      correctedWork:
        "Hitung beda tiap pasangan: `+1`, `+2`, `+3`. Berikutnya `+4`, jadi hitam di sektor 7, yaitu opsi B.",
      reason:
        "Beda yang naik 1 tiap langkah bukan beda tetap. Selalu hitung beda dari semua pasangan kotak berurutan, bukan hanya satu pasangan.",
    },
    {
      id: "m41-e2",
      flawLocation: "Mencocokkan hanya dengan kotak tetangga (#65)",
      flawedWork:
        "Titik di kotak 3 berada di petak 9, lalu memilih opsi A karena titiknya juga di petak 9, tanpa memeriksa kotak 5.",
      correctedWork:
        "Titik bergerak satu petak per kotak di cincin: 9, 8, 7. Kotak 4 di petak 8 (opsi C), karena dari petak 9 ke petak 7 di kotak 5 tidak bisa dicapai dalam satu langkah.",
      reason:
        "Kotak tanya berada di tengah deret, jadi jawaban harus cocok dengan kotak sebelumnya dan kotak sesudahnya.",
    },
  ],
};
