import type { LearningModule } from "../../../types/modules";

const PHASE8_NAME = "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)";

/**
 * Modul 37 ditulis ulang mengikuti Audit Modul 32 (6 Des 2026): tujuan, kamus mini,
 * kamus frasa, zona bilangan, Metode 4 Langkah, empat contoh, latihan terbimbing,
 * lalu rangkuman kaidah. Semua angka dan kunci diverifikasi dengan skrip Node.
 */
export const MOD_37: LearningModule = {
  id: "mod-37-skd-tiu-perbandingan-kuantitatif",
  moduleNumber: 37,
  phaseNumber: 8,
  phaseName: PHASE8_NAME,
  track: "skd_walkthrough",
  sourceTryoutLabel: "Tryout SKD Paket 1 (#43,#44,#46) + 3 Variabel 2026",
  tone: "c-sapphire",
  title: "TIU · Perbandingan Kuantitatif (X-Y & 3 Variabel)",
  subtitle:
    "Fokus khusus membandingkan 2 variabel (X vs Y) & mengurutkan 3 variabel (P, Q, R) lewat uji 4 zona bilangan (#43, #44, #46).",
  levelBadge: "Fase 8 · TIU Numerik #4",
  estimatedMinutes: 20,
  linkedExerciseType: "TIU Perbandingan Kuantitatif",
  tags: ["skd", "tiu", "numerik", "perbandingan kuantitatif", "x vs y", "3 variabel", "zona bilangan"],
  mentalModelIntro: [
    "### Apa yang dibahas modul ini?",
    "Soal **perbandingan kuantitatif** memberi dua besaran, **X** dan **Y** (atau tiga besaran **P, Q, R**), lalu bertanya bagaimana hubungannya: lebih besar, lebih kecil, sama, atau tidak dapat ditentukan. Anda tidak diminta menghitung sampai tuntas. Yang diuji adalah kemampuan **memutuskan hubungan** dengan cara paling singkat yang tetap aman.",
    "Modul ini membahas **3 bentuk soal**: semua angka tetap (#43), ada huruf `n` yang bebas (#44), dan tiga besaran P, Q, R (#46 serta satu soal bersyarat selang).",
    "```steps",
    "title: Peta belajar modul ini (ikuti urutannya)",
    "Kamus mini | Kenali istilah sebelum dipakai",
    "Kamus frasa | Bentuk soal dan lima pilihan jawaban",
    "Zona bilangan | Kapan boleh memilih tidak dapat ditentukan",
    "Metode 4 Langkah | Satu cara untuk semua soal",
    "4 contoh | Angka tetap, parameter n, tiga akar, tiga besaran",
    "Latihan terbimbing | Anda isi langkah terakhir",
    "Rangkuman | Kaidah utama di akhir",
    "```",
    "Setelah modul ini Anda bisa: **(1)** mengenali bentuk soal, **(2)** menyederhanakan lalu membandingkan lewat selisih, **(3)** menguji zona bilangan sebelum memilih tidak dapat ditentukan.",
  ].join("\n"),
  goldenRules: [
    "**Kenali bentuk soal dulu.** Jika hanya ada angka tetap, hitung dan putuskan; jawaban tidak dapat ditentukan mustahil benar.",
    "**Sederhanakan sebelum menghitung.** Ubah persen istimewa jadi pecahan, akar jadi `k√m`, rata-rata jadi jumlah (pembagi sama dicoret).",
    "**Bandingkan lewat selisih.** Hitung `X - Y`; jika suku berhuruf saling hapus, selisih menjadi angka tetap dan hubungan terkunci.",
    "**Kuadratkan hanya bila kedua sisi positif**, dan jangan lupa suku silang `2ab` pada `(a + b)²`.",
    "**Pilih tidak dapat ditentukan hanya dengan bukti:** dua nilai uji sah yang memberi hubungan berbeda. Uji zona negatif, nol, pecahan antara 0 dan 1, dan lebih dari 1.",
    "**Pada selang terkunci** (mis. `0 < a < 1`), uji dua titik di dalam selang, lalu cocokkan dengan alasan umumnya.",
  ],
  sections: [
    {
      stepNumber: "01",
      title: "Kamus Mini: Kenali Istilah Sebelum Dipakai",
      explanation: [
        "Setiap istilah di bawah dipakai persis seperti ini di seluruh modul. Satu konsep hanya punya satu nama.",
        "| Istilah | Artinya | Contoh |",
        "|---|---|---|",
        "| **Kuantitas** | Besaran yang dibandingkan, diberi nama X dan Y (atau P, Q, R). | `X = 3 + 4` |",
        "| **Konstan** | Besaran tanpa huruf bebas; nilainya satu angka tetap. | `X = 3/8 × 480 = 180` |",
        "| **Parameter** | Huruf lain (`n`, `x`, `a`) yang nilainya bebas atau dibatasi syarat soal. | `n` bilangan real sembarang |",
        "| **Selisih** | Hasil `X - Y`. Tandanya menentukan hubungan. | `X - Y = -10` |",
        "| **Pecahan istimewa** | Persen yang setara dengan pecahan sederhana. | `12,5% = 1/8` |",
        "| **Kali silang** | Membandingkan `a/b` dan `c/d` (b, d positif) lewat `a×d` dan `b×c`. | `3/7` vs `5/11`: 33 vs 35 |",
        "| **Akar sederhana** | `√(k²×m)` ditulis `k√m`. | `√18 = 3√2` |",
        "| **Kuadrat serentak** | Mengkuadratkan kedua sisi yang positif untuk membuang akar; urutan tidak berubah. | `√50` dan `7` → 50 dan 49 |",
        "| **Zona bilangan** | Empat daerah uji: negatif, nol, pecahan antara 0 dan 1, lebih dari 1. | -1,5 / 0 / 0,5 / 1,5 |",
        "| **Nilai uji** | Satu angka yang dimasukkan ke X dan Y untuk melihat hubungannya. | `x = 0,5` |",
        "| **Tidak dapat ditentukan** | Ada dua nilai uji sah dengan hubungan berbeda. | `x = 1` memberi X < Y, `x = 3` memberi X > Y |",
        "| **Selang terkunci** | Syarat soal membatasi huruf pada satu daerah. | `0 < a < 1` |",
        "```board",
        "title: Tanda selisih menentukan hubungan",
        "head: Selisih X - Y | Artinya | Jawaban",
        "Positif@b | X lebih besar dari Y@n | X > Y@h",
        "Nol@b | X sama dengan Y@n | X = Y@h",
        "Negatif@b | X lebih kecil dari Y@n | X < Y@h",
        "note: Contoh: X - Y = 4 berarti X > Y. X - Y = -3 berarti X < Y.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Menganggap tidak dapat ditentukan sebagai jawaban aman. Pilihan itu hanya benar bila ada bukti dua nilai uji yang berbeda hasilnya.",
    },
    {
      stepNumber: "02",
      title: "Kamus Frasa: Bentuk Soal dan Lima Pilihan Jawaban",
      explanation: [
        "Ada empat bentuk soal. Mengenali bentuknya di awal menentukan alat pertama yang dipakai dan pilihan jawaban yang masih mungkin.",
        "| Bentuk di soal | Jenis | Alat pertama | Jawaban yang mungkin |",
        "|---|---|---|---|",
        "| X dan Y hanya memuat angka (#43) | Konstan | Persen jadi pecahan, hitung | `>`, `<`, `=` saja |",
        "| `n` bilangan real sembarang (#44) | Parameter bebas | Hitung `X - Y`, lihat apakah `n` hilang | Semua, termasuk tak dapat ditentukan |",
        "| P, Q, R berbentuk akar (#46) | Tiga besaran konstan | Sederhanakan, lalu kuadratkan | Urutan pasti |",
        "| `0 < a < 1`, lalu b, c bergantung pada a | Tiga besaran, selang terkunci | Dua nilai uji dalam selang | Urutan pasti bila konsisten |",
        "Kalimat soal yang sering muncul diterjemahkan sebagai berikut.",
        "| Kalimat di soal | Terjemahan | Catatan |",
        "|---|---|---|",
        "| X adalah rata-rata dari 5n, 3n, dan 14 | `X = (5n + 3n + 14) / 3` | Pembagi 3 dicoret bila Y juga rata-rata tiga bilangan |",
        "| 37,5% dari 480 | `3/8 × 480` | Persen istimewa jadi pecahan |",
        "| n bilangan real sembarang | n boleh negatif, nol, pecahan, atau lebih dari 1 | Wajib uji zona bila selisih belum konstan |",
        "| x bilangan positif | `x > 0` | Pecahan antara 0 dan 1 tetap sah |",
        "| `2X = Y` atau `X + Y = 31` | Pilihan khusus | Benar hanya untuk nilai tertentu, bukan hubungan umum |",
        "```board",
        "title: Lima pilihan standar dan artinya",
        "head: Pilihan | Dipilih bila",
        "X > Y@a | Selisih positif untuk semua nilai uji sah@n",
        "X < Y@a | Selisih negatif untuk semua nilai uji sah@n",
        "X = Y@a | Selisih nol untuk semua nilai uji sah@n",
        "Relasi khusus (mis. 2X = Y)@b | Hanya benar bila diuji dan cocok pada semua nilai sah@n",
        "Tidak dapat ditentukan@h | Ada dua nilai uji sah dengan hubungan berbeda@n",
        "note: Pada soal konstan, baris terakhir tidak pernah menjadi jawaban.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Langsung memilih tidak dapat ditentukan begitu melihat huruf n atau a. Huruf yang saling hapus pada selisih tidak membuat hubungan menjadi tidak pasti.",
    },
    {
      stepNumber: "03",
      title: "Zona Bilangan: Kapan Boleh Memilih Tidak Dapat Ditentukan",
      explanation: [
        "Jika X atau Y masih memuat huruf bebas, hubungannya bisa berubah bila hurufnya diganti angka lain. Cara membuktikannya adalah **nilai uji**: masukkan satu angka dari tiap zona, lalu catat hubungannya. Contoh di bawah membandingkan `X = x²` dengan `Y = x`.",
        "```board",
        "title: Uji empat zona untuk X = x² dan Y = x",
        "head: Nilai x | X = x² | Y = x | Hubungan",
        "Negatif:: -1,5 | 2,25 | -1,5 | X > Y",
        "Nol:: 0@c | 0@c | 0@c | X = Y@c",
        "Pecahan 0 sampai 1:: 0,5@h | 0,25@h | 0,5@h | X < Y@h",
        "Lebih dari 1:: 1,5 | 2,25 | 1,5 | X > Y",
        "note: Hubungan berubah dari zona ke zona. Karena itu x² vs x tidak dapat ditentukan bila x sembarang.",
        "```",
        "Mengapa zona pecahan membalik hubungan? Karena mengalikan bilangan dengan pecahan kurang dari 1 justru **mengecilkan**-nya: `0,5 × 0,5 = 0,25`, lebih kecil dari `0,5`. Pada x lebih dari 1 yang terjadi sebaliknya.",
        "```bars",
        "title: Contoh x = 3: kuadrat membesarkan",
        "X = x² | 9 | b",
        "Y = x | 3 | a",
        "note: Pada x = 3 hubungannya X > Y. Pada x = 0,5 hubungannya X < Y.",
        "```",
        "**Aturan bukti.** Satu nilai uji hanya membuktikan satu kemungkinan. Untuk memilih tidak dapat ditentukan, Anda butuh **dua nilai uji sah** dengan hubungan berbeda. Untuk memilih `>`, `<`, atau `=`, hubungan itu harus bertahan di semua zona yang diizinkan soal.",
      ].join("\n"),
      diagram: {
        kind: "xy-compare",
        title: "Garis Zona Bilangan X = x² vs Y = x",
        caption:
          "Klik empat zona di garis bilangan untuk melihat kapan x² berbalik lebih kecil daripada x.",
      },
      formula:
        "Aturan bukti: `Dua nilai uji berbeda hasil` | `Tidak dapat ditentukan`; `Semua zona sah sama hasil` | `Hubungan pasti`",
      commonPitfall:
        "Menguji hanya x = 2 dan x = 5 lalu menyimpulkan x² lebih besar dari x. Zona pecahan antara 0 dan 1 dan zona negatif tidak ikut diuji.",
    },
    {
      stepNumber: "04",
      title: "Metode 4 Langkah: Jenis, Sederhanakan, Selisih, Uji",
      explanation: [
        "Empat contoh berikutnya memakai metode yang sama persis. Hafalkan empat langkahnya, karena inilah yang Anda lakukan di ujian.",
        "```steps",
        "title: Metode 4 Langkah (target total 30 detik)",
        "Jenis | Konstan, berparameter, atau tiga besaran?",
        "Sederhanakan | Persen jadi pecahan, akar jadi k√m, rata-rata jadi jumlah",
        "Selisih | Hitung X - Y atau bandingkan langsung, lihat tandanya",
        "Uji | Bila huruf bebas masih ada, uji empat zona lalu putuskan",
        "```",
        "| Langkah | Apa yang dilakukan | Pertanyaan pemandu |",
        "|---|---|---|",
        "| 1. Jenis | Tentukan apakah soal konstan, berparameter, atau tiga besaran. | Adakah huruf selain X dan Y? |",
        "| 2. Sederhanakan | Ubah ke bentuk paling ringkas dan coret pembagi atau suku yang sama di kedua sisi. | Bisakah persen dan akar dibuat lebih sederhana? |",
        "| 3. Selisih | Hitung `X - Y`, atau bandingkan angka hasilnya langsung. | Apa tanda selisihnya? |",
        "| 4. Uji | Jika selisih masih memuat huruf, coba nilai dari empat zona. | Apakah dua nilai uji memberi hubungan berbeda? |",
        "Urutan keputusan yang konkret: **(a)** soal konstan: hitung lalu pilih `>`, `<`, atau `=`. **(b)** Pembagi sama: coret. **(c)** Suku berhuruf sama di kedua sisi: biarkan saling hapus lewat selisih. **(d)** Selisih tetap bergantung huruf: uji zona.",
        "```bars",
        "title: Anggaran waktu usulan (detik), total 30",
        "unit: dtk",
        "Jenis | 5 | b",
        "Sederhanakan | 10 | a",
        "Selisih | 10 | a",
        "Uji dan putuskan | 5 | h",
        "note: Usulan awal. Soal konstan biasanya selesai di langkah 3, sehingga langkah 4 tidak dipakai.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Melompat ke menghitung nilai eksak tanpa menyederhanakan. Dua kuantitas yang memuat faktor atau suku sama biasanya cukup dibandingkan lewat selisihnya.",
    },
    {
      stepNumber: "05",
      title: "Contoh 1: Angka Tetap dengan Persen Istimewa (#43)",
      explanation:
        "Soal konstan: X dan Y hanya berisi angka. Jenis ini tidak menyisakan ketidakpastian, jadi tugas Anda adalah menghitung dengan cepat dan bersih. Persen istimewa diubah ke pecahan agar semua hitungan menjadi pembagian bilangan bulat. Bila hasilnya berupa pecahan, bandingkan dengan **kali silang**: `3/7` vs `5/11` menjadi `3×11 = 33` melawan `5×7 = 35`, jadi `3/7 < 5/11`.",
      formula:
        "Jenis soal: `Konstan` | Teknik: `Persen istimewa → pecahan` | Cek akhir: `Bandingkan dua angka tetap`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #43",
          timeTargetSec: 30,
          problem:
            "Diketahui X = (37,5% dari 480) + (16 2/3% dari 360) dan Y = (62,5% dari 320) + (12,5% dari 400). Manakah hubungan yang tepat antara kuantitas X dan Y?",
          options: [
            {
              id: "A",
              text: "X > Y",
              isCorrect: false,
              trapReason: "Salah. X = 240 dan Y = 250, jadi X lebih kecil dari Y, bukan lebih besar.",
            },
            { id: "B", text: "X < Y", isCorrect: true },
            {
              id: "C",
              text: "X = Y",
              isCorrect: false,
              trapReason: "Salah. X = 240 dan Y = 250 berselisih 10, jadi tidak sama.",
            },
            {
              id: "D",
              text: "2X = Y",
              isCorrect: false,
              trapReason: "Salah. 2X = 480, sedangkan Y = 250.",
            },
            {
              id: "E",
              text: "Hubungan X dan Y tidak dapat ditentukan",
              isCorrect: false,
              trapReason:
                "Salah. Tidak ada huruf bebas: X dan Y masing-masing angka tetap (240 dan 250), sehingga hubungannya pasti.",
            },
          ],
          steps: [
            [
              "**Jenis soal dan pilihan yang tersisa.** Karena X dan Y hanya memuat angka tetap, soal ini konstan. Maka pilihan tidak dapat ditentukan mustahil benar, dan jawabannya ditentukan oleh dua angka hasil hitung.",
              "```steps",
              "title: Metode 4 Langkah untuk soal ini",
              "Jenis | Konstan, tidak ada huruf bebas",
              "Sederhanakan | Persen jadi pecahan",
              "Selisih | Hitung X dan Y, bandingkan angkanya",
              "Uji | Tidak dipakai pada soal konstan",
              "```",
            ].join("\n"),
            [
              "**Ubah persen ke pecahan.** Karena tiap pecahan membagi habis bilangan di soalnya (480 dan 320 oleh 8, 360 oleh 6, 400 oleh 8), hitungan bebas koma.",
              "| Persen | Pecahan | Alasan |",
              "|---|---|---|",
              "| 37,5% | `3/8` | 12,5% = 1/8, dan 37,5 = 3 × 12,5 |",
              "| 16 2/3% | `1/6` | 100 : 6 = 16 2/3 |",
              "| 62,5% | `5/8` | 62,5 = 5 × 12,5 |",
              "| 12,5% | `1/8` | 100 : 8 = 12,5 |",
            ].join("\n"),
            [
              "**Hitung X.** Karena `480 : 8 = 60` dan `360 : 6 = 60`, maka `3/8 × 480 = 180` dan `1/6 × 360 = 60`, sehingga X = 240.",
              "```chain",
              "3/8 × 480@a | (=) | 180@b | (+) | 1/6 × 360 = 60@b | (=) | X = 240@h",
              "```",
            ].join("\n"),
            [
              "**Hitung Y.** Karena `320 : 8 = 40` dan `400 : 8 = 50`, maka `5/8 × 320 = 200` dan `1/8 × 400 = 50`, sehingga Y = 250.",
              "```chain",
              "5/8 × 320@a | (=) | 200@b | (+) | 1/8 × 400 = 50@b | (=) | Y = 250@h",
              "```",
            ].join("\n"),
            [
              "**Bandingkan kedua angka.** Karena 240 lebih kecil dari 250 (selisih X - Y = -10), hubungannya X < Y.",
              "```bars",
              "title: X dan Y",
              "max: 250",
              "X | 240 | b",
              "Y | 250 | h",
              "note: X - Y = -10, bertanda negatif, jadi X < Y.",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi B` (X < Y, karena 240 < 250)",
          shortcutNote:
            "Hafal pasangan 12,5% = 1/8, 37,5% = 3/8, 62,5% = 5/8, dan 16 2/3% = 1/6. Seluruh hitungan menjadi pembagian bilangan bulat tanpa koma.",
        },
      ],
      commonPitfall:
        "Menulis persen sebagai desimal panjang (0,375 dan 0,1666...) lalu mengalikan. Pecahan istimewa membuat soal ini selesai tanpa satu pun koma.",
      guided: {
        prompt: [
          "**Soal mini (jenis: konstan).** X = 62,5% dari 80 + 16 2/3% dari 180, dan Y = 37,5% dari 160 + 25% dari 100. Bagaimana hubungan X dan Y?",
          "```chain",
          "5/8 × 80 = 50@b | (+) | 1/6 × 180 = 30@b | (=) | X = 80@h",
          "```",
          "Sudah dikerjakan: X = 80. Persen yang dipakai untuk Y: 37,5% = `3/8` dan 25% = `1/4`.",
          "**Giliran Anda:** hitung Y, lalu bandingkan dengan X.",
        ].join("\n"),
        reveal: [
          "`3/8 × 160 = 60` dan `1/4 × 100 = 25`, jadi Y = 85.",
          "```bars",
          "X | 80 | b",
          "Y | 85 | h",
          "```",
          "**Jawaban: X < Y**, karena 80 lebih kecil dari 85 (selisih X - Y = -5).",
        ].join("\n"),
      },
    },
    {
      stepNumber: "06",
      title: "Contoh 2: Rata-Rata Berparameter n (#44)",
      explanation:
        "Soal berparameter: ada huruf `n` yang boleh bernilai apa saja. Pertanyaannya: apakah hubungan X dan Y sama untuk **setiap** n? Alat utamanya selisih. Jika suku `n` di kedua sisi saling hapus, selisihnya menjadi angka tetap dan hubungannya terkunci, walau X dan Y sendiri berubah-ubah.",
      formula:
        "Jenis soal: `Berparameter` | Teknik: `Selisih, suku n saling hapus` | Cek akhir: `Tiga nilai n uji`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #44",
          timeTargetSec: 25,
          problem:
            "Diketahui n adalah sembarang bilangan real. X adalah rata-rata dari 5n, 3n, dan 14, sedangkan Y adalah rata-rata dari 2n, 6n, dan 17. Manakah hubungan yang tepat antara kuantitas X dan Y?",
          options: [
            {
              id: "A",
              text: "X > Y",
              isCorrect: false,
              trapReason:
                "Salah. Selisih Y - X bernilai 1, positif untuk n berapa pun, jadi Y yang lebih besar.",
            },
            { id: "B", text: "X < Y", isCorrect: true },
            {
              id: "C",
              text: "X = Y",
              isCorrect: false,
              trapReason: "Salah. Y - X = 1, bukan 0, untuk n berapa pun.",
            },
            {
              id: "D",
              text: "X + Y = 31",
              isCorrect: false,
              trapReason:
                "Salah. X + Y = (16n + 31) / 3, yang bernilai 31 hanya saat n = 3,875. Soal menanyakan hubungan untuk n sembarang, jadi pilihan ini tidak berlaku umum.",
            },
            {
              id: "E",
              text: "Hubungan X dan Y tidak dapat ditentukan",
              isCorrect: false,
              trapReason:
                "Salah. Huruf n memang bebas, tetapi suku 8n saling hapus pada selisih, sehingga Y - X = 1 untuk setiap n.",
            },
          ],
          steps: [
            [
              "**Jenis soal dan alat.** Karena ada huruf n yang bebas, soal ini berparameter. Pilihan tidak dapat ditentukan baru boleh dipilih bila selisih masih bergantung pada n, jadi alat pertamanya adalah selisih.",
            ].join("\n"),
            [
              "**Tulis X dan Y sebagai jumlah dibagi 3.** Karena rata-rata tiga bilangan sama dengan jumlah dibagi 3, dan 5n + 3n = 8n serta 2n + 6n = 8n:",
              "| Kuantitas | Jumlah tiga bilangan | Disederhanakan | Dibagi |",
              "|---|---|---|---|",
              "| X | `5n + 3n + 14` | `8n + 14` | 3 |",
              "| Y | `2n + 6n + 17` | `8n + 17` | 3 |",
            ].join("\n"),
            [
              "**Hitung selisih Y - X.** Karena pembaginya sama (3) dan suku `8n` muncul di kedua sisi, suku itu saling hapus: `(8n + 17) - (8n + 14) = 3`, lalu `3 : 3 = 1`.",
              "```chain",
              "Y - X@a | (=) | (8n + 17 - 8n - 14) : 3@b | (=) | 3 : 3@b | (=) | 1@h",
              "```",
            ].join("\n"),
            [
              "**Cek dengan tiga nilai n.** Karena selisih konstan harus terlihat di zona negatif, nol, dan positif:",
              "```board",
              "title: Nilai uji n (selisih tetap 1)",
              "head: n | X | Y | Y - X",
              "Negatif:: -2 | -2/3 | 1/3 | 1@h",
              "Nol:: 0 | 14/3 | 17/3 | 1@h",
              "Positif:: 5 | 18 | 19 | 1@h",
              "note: X dan Y berubah-ubah mengikuti n, tetapi selisihnya selalu 1.",
              "```",
            ].join("\n"),
            [
              "**Putuskan.** Karena Y - X = 1 lebih besar dari 0 untuk semua n, maka X < Y pasti, dan pilihan tidak dapat ditentukan gugur.",
              "```bars",
              "title: Contoh n = 5",
              "max: 19",
              "X | 18 | b",
              "Y | 19 | h",
              "note: Pada n berapa pun, Y selalu lebih besar 1 dari X.",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi B` (X < Y, karena Y - X = 1)",
          shortcutNote:
            "Dua rata-rata dari tiga bilangan: coret pembagi 3, jumlahkan suku n (sama-sama 8n), lalu bandingkan sisanya: 14 lawan 17.",
        },
      ],
      commonPitfall:
        "Menebak tidak dapat ditentukan hanya karena melihat huruf n. Di soal ini 5n + 3n dan 2n + 6n sama-sama 8n, sehingga n hilang dari selisih.",
      guided: {
        prompt: [
          "**Soal mini (jenis: berparameter).** n bilangan real sembarang. X adalah rata-rata dari 4n, 2n, dan 11. Y adalah rata-rata dari n, 5n, dan 8.",
          "| Kuantitas | Jumlah tiga bilangan | Disederhanakan |",
          "|---|---|---|",
          "| X | `4n + 2n + 11` | `6n + 11` |",
          "| Y | `n + 5n + 8` | `6n + 8` |",
          "**Giliran Anda:** hitung selisih X - Y (jangan lupa dibagi 3), lalu tentukan hubungan X dan Y.",
        ].join("\n"),
        reveal: [
          "`(6n + 11) - (6n + 8) = 3`, lalu `3 : 3 = 1`. Suku `6n` saling hapus.",
          "```chain",
          "X - Y@a | (=) | 3 : 3@b | (=) | 1@h",
          "```",
          "**Jawaban: X > Y**, karena selisih X - Y = 1 positif untuk n berapa pun.",
        ].join("\n"),
      },
    },
    {
      stepNumber: "07",
      title: "Contoh 3: Tiga Bentuk Akar P, Q, R (#46)",
      explanation:
        "Soal tiga besaran konstan berbentuk akar. Dua alat bekerja berurutan: **akar sederhana** untuk menyamakan bentuk, lalu **kuadrat serentak** untuk membandingkan akar dengan jumlah akar. Kuadrat boleh dipakai karena ketiga besaran positif, sehingga urutannya tidak berubah. Ingat `(a + b)² = a² + 2ab + b²`, bukan `a² + b²`.",
      formula:
        "Jenis soal: `Tiga besaran konstan` | Teknik: `Akar sederhana lalu kuadrat serentak` | Cek akhir: `Batas dengan √26 > 5`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #46",
          timeTargetSec: 40,
          problem:
            "Diketahui tiga bilangan P = akar(18) + akar(8), Q = akar(50), dan R = akar(26) + 2. Manakah hubungan yang tepat di antara P, Q, dan R?",
          options: [
            {
              id: "A",
              text: "R < P = Q",
              isCorrect: false,
              trapReason:
                "Salah. P = Q benar, tetapi R justru lebih besar dari Q. Hasil R < Q muncul bila √26 dibulatkan menjadi 5, yang membuat R = 7 dan seolah lebih kecil dari 7,07. Padahal √26 sedikit lebih besar dari 5.",
            },
            {
              id: "B",
              text: "P < Q < R",
              isCorrect: false,
              trapReason: "Salah. P tidak lebih kecil dari Q: P = 5√2 = √50, sama persis dengan Q.",
            },
            {
              id: "C",
              text: "P = Q = R",
              isCorrect: false,
              trapReason: "Salah. P = Q benar, tetapi R² = 30 + 4√26 lebih besar dari 50, jadi R lebih besar dari Q.",
            },
            {
              id: "D",
              text: "Q < P < R",
              isCorrect: false,
              trapReason: "Salah. P tidak lebih besar dari Q; keduanya sama dengan √50.",
            },
            { id: "E", text: "P = Q < R", isCorrect: true },
          ],
          steps: [
            [
              "**Jenis soal dan alat.** Karena P, Q, R hanya memuat angka tetap dan semuanya positif, soal ini konstan dan boleh memakai kuadrat serentak. Langkah pertama: seragamkan bentuk akar.",
              "| Akar | Pecah | Bentuk sederhana |",
              "|---|---|---|",
              "| `√18` | `√(9 × 2)` | `3√2` |",
              "| `√8` | `√(4 × 2)` | `2√2` |",
              "| `√50` | `√(25 × 2)` | `5√2` |",
            ].join("\n"),
            [
              "**Samakan P dan Q.** Karena `3√2 + 2√2 = 5√2` dan `5√2 = √(25 × 2) = √50`, maka P = Q.",
              "```chain",
              "P@a | (=) | 3√2 + 2√2@b | (=) | 5√2@b | (=) | √50@h | (=) | Q@a",
              "```",
            ].join("\n"),
            [
              "**Siapkan perbandingan Q dan R.** Karena keduanya positif, kuadrat tidak mengubah urutan. Q² = 50, dan R² = (√26 + 2)² = 26 + 4√26 + 4 = 30 + 4√26 (suku silang `2 × √26 × 2 = 4√26`).",
              "```board",
              "title: Kuadrat kedua besaran",
              "head: Besaran | Dikuadratkan | Hasil",
              "Q:: Q² | (√50)² | 50",
              "R:: R² | (√26 + 2)² | 30 + 4√26@h",
              "note: Tinggal membandingkan 50 dengan 30 + 4√26, yaitu 20 dengan 4√26.",
              "```",
            ].join("\n"),
            [
              "**Batasi 4√26.** Karena 26 lebih besar dari 25, maka √26 lebih besar dari 5, sehingga 4√26 lebih besar dari 20 dan R² lebih besar dari 30 + 20 = 50.",
              "```chain",
              "26 > 25@b | (→) | √26 > 5@b | (→) | 4√26 > 20@b | (→) | R² > 50 = Q²@h",
              "note: Nilai sebenarnya R sekitar 7,10 dan Q sekitar 7,07. Selisihnya tipis, sehingga taksiran kasar menyesatkan.",
              "```",
            ].join("\n"),
            [
              "**Susun urutan akhir.** Karena P = Q dan R > Q, maka P = Q < R.",
              "```chain",
              "P@a | (=) | Q@a | (<) | R@h",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi E` (P = Q < R)",
          shortcutNote:
            "√18 + √8 langsung menjadi 5√2 = √50. Untuk R lawan Q, cukup tahu √26 lebih besar dari 5: R² = 30 + 4√26 lebih besar dari 30 + 4×5 = 50.",
        },
      ],
      commonPitfall:
        "Dua jebakan nyata di soal ini: membulatkan √26 menjadi 5 (selisih R dan Q hanya sekitar 0,03), dan menguadratkan (√26 + 2) tanpa suku silang 4√26.",
      guided: {
        prompt: [
          "**Soal mini (jenis: tiga besaran konstan).** P = √12 + √27, Q = √75, dan R = √35 + 2. Bagaimana urutan ketiganya?",
          "```chain",
          "√12 = 2√3@b | (+) | √27 = 3√3@b | (=) | 5√3 = √75@b | (=) | P = Q@h",
          "```",
          "Sudah dikerjakan: P = Q. Tinggal membandingkan Q dan R.",
          "**Giliran Anda:** kuadratkan Q dan R, lalu batasi √35 (petunjuk: 35 dekat dengan 36).",
        ].join("\n"),
        reveal: [
          "Q² = 75. R² = 35 + 4√35 + 4 = 39 + 4√35. Karena 35 lebih kecil dari 36, √35 lebih kecil dari 6, sehingga 4√35 lebih kecil dari 24.",
          "```chain",
          "35 < 36@b | (→) | √35 < 6@b | (→) | 4√35 < 24@b | (→) | R² < 63 < 75 = Q²@h",
          "```",
          "**Jawaban: R < P = Q.**",
        ].join("\n"),
      },
    },
    {
      stepNumber: "08",
      title: "Contoh 4: Tiga Besaran dengan Huruf, Bebas Lawan Terkunci",
      explanation: [
        "Bila P, Q, R bergantung pada satu huruf, urutannya bergantung pada daerah huruf itu. Ada dua keadaan yang harus dibedakan: huruf **bebas** (urutan bisa berubah) dan huruf **terkunci selang** (urutan bisa pasti).",
        "```board",
        "title: Huruf bebas: P = x², Q = x, R = 2x diuji di empat zona",
        "head: x | P = x² | Q = x | R = 2x | Urutan (kecil ke besar)",
        "Negatif:: -1,5 | 2,25 | -1,5 | -3 | R < Q < P",
        "Nol:: 0 | 0 | 0 | 0 | sama semua",
        "Pecahan:: 0,5 | 0,25 | 0,5 | 1 | P < Q < R",
        "Lebih dari 1:: 1,5 | 2,25 | 1,5 | 3 | Q < P < R@h",
        "note: Empat zona memberi empat urutan berbeda, jadi urutan P, Q, R tidak dapat ditentukan bila x bebas.",
        "```",
        "Sebaliknya, jika syarat soal mengunci huruf pada satu selang, semua zona lain tidak berlaku. Contoh di bawah mengunci `0 < a < 1`.",
      ].join("\n"),
      diagram: {
        kind: "quantitative-3var-scale",
        title: "Simulator Tiga Besaran P = x², Q = x, R = 2x",
        caption:
          "Pilih salah satu dari empat nilai x, lalu lihat urutan P, Q, R berubah. Ini contoh huruf bebas.",
      },
      formula:
        "Jenis soal: `Tiga besaran, selang terkunci` | Teknik: `Dua nilai uji + alasan umum` | Cek akhir: `Urutan sama di semua titik`",
      examples: [
        {
          sourceBadge: "Latihan HOTS 2026 · 3 Variabel Selang Terkunci",
          timeTargetSec: 35,
          problem:
            "Diketahui 0 < a < 1, b = a², dan c = akar(a). Manakah hubungan urutan tiga variabel (a, b, c) yang PASTI benar untuk seluruh nilai a pada selang tersebut?",
          options: [
            { id: "A", text: "b < a < c", isCorrect: true },
            {
              id: "B",
              text: "c < a < b",
              isCorrect: false,
              trapReason:
                "Salah. Urutan ini berlaku untuk a lebih dari 1 (a = 4 memberi c = 2, a = 4, b = 16). Pada 0 < a < 1 arahnya terbalik.",
            },
            {
              id: "C",
              text: "a < b < c",
              isCorrect: false,
              trapReason: "Salah di a = 1/4: b = 0,0625 lebih kecil dari a = 0,25, bukan lebih besar.",
            },
            {
              id: "D",
              text: "a = b = c",
              isCorrect: false,
              trapReason: "Salah. Kesamaan hanya terjadi di a = 0 atau a = 1, dua titik di luar selang 0 < a < 1.",
            },
            {
              id: "E",
              text: "Hubungan antara a, b, dan c tidak dapat ditentukan",
              isCorrect: false,
              trapReason:
                "Salah. Syarat 0 < a < 1 mengunci satu urutan yang sama untuk setiap a dalam selang, seperti terlihat pada dua nilai uji.",
            },
          ],
          steps: [
            [
              "**Jenis soal dan kunci selang.** Karena a dikunci pada 0 < a < 1 (bukan bebas), urutannya bisa pasti bila sama untuk semua a dalam selang. Alatnya: dua nilai uji di dalam selang, lalu alasan umum.",
            ].join("\n"),
            [
              "**Uji titik pertama a = 1/4.** Karena 1/4 berada di antara 0 dan 1, nilainya sah.",
              "```board",
              "title: Uji a = 1/4 (= 0,25)",
              "head: a | b = a² | c = √a | Urutan",
              "Titik 1:: 0,25 | 0,0625 | 0,5 | b < a < c@h",
              "```",
            ].join("\n"),
            [
              "**Uji titik kedua a = 0,81.** Karena satu titik hanya membuktikan satu kemungkinan, titik kedua harus berada jauh dari yang pertama.",
              "```board",
              "title: Uji a = 0,81",
              "head: a | b = a² | c = √a | Urutan",
              "Titik 2:: 0,81 | 0,6561 | 0,9 | b < a < c@h",
              "```",
            ].join("\n"),
            [
              "**Alasan umum.** Karena a kurang dari 1 dan positif, `a × a < a × 1`, jadi b < a. Karena `a = √a × √a < √a × 1`, jadi a < c. Maka urutannya sama untuk semua a dalam selang.",
              "```chain",
              "b = a²@b | (<) | a@a | (<) | c = √a@h",
              "note: Pangkat dua memperkecil, akar memperbesar, selama bilangannya antara 0 dan 1.",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi A` (b < a < c)",
          shortcutNote:
            "Pada selang 0 < a < 1: a² < a < √a. Uji cepat dengan a = 1/4 memberi 0,0625 < 0,25 < 0,5.",
        },
      ],
      commonPitfall:
        "Tertukar arah antara aturan bilangan lebih dari 1 (a² > a > √a) dan aturan pecahan antara 0 dan 1 (a² < a < √a). Uji satu titik untuk memastikan arahnya.",
      guided: {
        prompt: [
          "**Soal mini (jenis: tiga besaran, selang terkunci).** Diketahui a lebih dari 1, d = a², dan e = √a. Tentukan urutan a, d, e dari terkecil ke terbesar.",
          "```board",
          "head: a | d = a² | e = √a",
          "Titik 1:: 4 | 16 | 2",
          "```",
          "Sudah dikerjakan: nilai d dan e untuk a = 4.",
          "**Giliran Anda:** tulis urutan di titik itu, uji titik kedua a = 9, lalu tulis alasan umum.",
        ].join("\n"),
        reveal: [
          "Titik 1: 2 < 4 < 16, jadi e < a < d. Titik 2 (a = 9): d = 81 dan e = 3, jadi 3 < 9 < 81, urutan sama.",
          "```chain",
          "e = √a@h | (<) | a@a | (<) | d = a²@b",
          "```",
          "**Jawaban: e < a < d.** Alasannya: untuk a lebih dari 1, `a × a > a × 1` (jadi a < d) dan `√a × √a > √a × 1` (jadi e < a). Arahnya berlawanan dengan selang 0 sampai 1.",
        ].join("\n"),
      },
    },
  ],
  strategyLadder: {
    basicLabel: "Cara Substitusi Satu Angka",
    basic:
      "Masukkan satu angka (mis. x = 2) lalu langsung memilih hubungannya. Cepat, tetapi satu angka tidak membuktikan hubungan berlaku di semua zona.",
    standardLabel: "Metode 4 Langkah",
    standard:
      "Jenis, sederhanakan, selisih, uji. Uji empat zona hanya bila selisih masih memuat huruf bebas.",
    shortcutLabel: "Trik 15 Detik",
    shortcut:
      "Persen istimewa jadi pecahan, coret pembagi dan suku yang sama, dan pakai a = 1/4 untuk selang 0 sampai 1. Dipakai setelah metode dikuasai, bukan sebelumnya.",
    analysis:
      "Memisahkan bentuk soal di langkah pertama menghemat waktu: soal konstan tidak perlu uji zona, soal berparameter tidak perlu menghitung nilai eksak.",
  },
  decisionTree: [
    {
      step: "Kenali Bentuk Soal",
      question: "Adakah huruf bebas pada X dan Y (atau P, Q, R)?",
      branches: [
        {
          condition: "Hanya angka tetap",
          outcome: "Hitung lalu bandingkan",
          rule: "Persen jadi pecahan, akar jadi k√m, kuadratkan bila positif. Tidak dapat ditentukan tidak mungkin benar.",
        },
        {
          condition: "Ada huruf yang saling hapus di selisih",
          outcome: "Selisih menjadi angka tetap",
          rule: "Hitung `X - Y`. Tanda angka itu menentukan hubungan untuk semua nilai huruf.",
        },
        {
          condition: "Huruf tetap ada di selisih",
          outcome: "Lanjut uji zona",
          rule: "Masukkan nilai dari zona negatif, nol, pecahan antara 0 dan 1, dan lebih dari 1.",
        },
      ],
    },
    {
      step: "Putuskan Setelah Uji Zona",
      question: "Apakah hubungan sama di semua nilai uji yang sah?",
      branches: [
        {
          condition: "Sama di semua nilai uji sah",
          outcome: "Pilih hubungan itu",
          rule: "Pada selang terkunci, ulangi dengan dua titik lalu cocokkan dengan alasan umum.",
        },
        {
          condition: "Dua nilai uji sah memberi hubungan berbeda",
          outcome: "Tidak dapat ditentukan",
          rule: "Dua bukti berbeda sudah cukup. Pastikan kedua nilai memenuhi syarat soal.",
        },
      ],
    },
  ],
  examBridge: {
    cpnsApplication:
      "Menyelesaikan soal perbandingan kuantitatif 2 variabel dan 3 variabel pada SKD CPNS 2026 dalam sekitar 30 detik per soal.",
    bumnApplication: "Muncul rutin sebagai Quantitative Comparison pada TKD BUMN.",
    lpdpScoringImpact:
      "Meningkatkan ketepatan bagian Perbandingan Kuantitatif pada TBS LPDP karena format pilihannya sama.",
  },
  questions: [
    {
      id: "m37-q1",
      difficulty: "Dasar",
      question: "Jika `P = 4/7` dan `Q = 7/12`, hubungan yang benar adalah ...",
      options: ["P = Q", "Hubungan P dan Q tidak dapat ditentukan", "P < Q", "P > Q"],
      correctAnswer: "P < Q",
      ruleReference: "Soal konstan: kali silang",
      explanation: [
        "Soal konstan, jadi tidak dapat ditentukan gugur. Bandingkan dengan kali silang (penyebut 7 dan 12 positif).",
        "```board",
        "head: Hitungan | Hasil",
        "P:: 4 × 12 | 48@b",
        "Q:: 7 × 7 | 49@h",
        "note: 48 lebih kecil dari 49, jadi P < Q.",
        "```",
      ].join("\n"),
    },
    {
      id: "m37-q2",
      difficulty: "Dasar",
      question:
        "Diketahui `X = 2n + 9` dan `Y = 2n + 5`, dengan n bilangan real sembarang. Hubungan X dan Y adalah ...",
      options: ["X < Y", "X = Y", "Hubungan X dan Y tidak dapat ditentukan", "X > Y"],
      correctAnswer: "X > Y",
      ruleReference: "Berparameter: selisih",
      explanation: [
        "`X - Y = (2n + 9) - (2n + 5) = 4`. Suku `2n` saling hapus, jadi selisih tetap 4 untuk n apa pun.",
        "```board",
        "title: Cek tiga nilai n",
        "head: n | X | Y | X - Y",
        "Negatif:: -3 | 3 | -1 | 4@h",
        "Nol:: 0 | 9 | 5 | 4@h",
        "Positif:: 4 | 17 | 13 | 4@h",
        "```",
      ].join("\n"),
    },
    {
      id: "m37-q3",
      difficulty: "Menengah",
      question:
        "Diketahui `-1 < x < 0`. Urutan `P = x`, `Q = x²`, dan `R = x³` dari terkecil ke terbesar yang pasti benar adalah ...",
      options: ["Urutan tidak dapat ditentukan", "P < R < Q", "R < P < Q", "P < Q < R"],
      correctAnswer: "P < R < Q",
      ruleReference: "Selang terkunci: uji dua titik",
      explanation: [
        "Selang -1 sampai 0 terkunci, jadi uji dua titik di dalamnya.",
        "```board",
        "head: x | P = x | Q = x² | R = x³ | Urutan",
        "Titik 1:: -0,5 | -0,5 | 0,25 | -0,125 | P < R < Q@h",
        "Titik 2:: -0,9 | -0,9 | 0,81 | -0,729 | P < R < Q@h",
        "```",
        "Alasan umum: Q positif, sedangkan P dan R negatif. Karena |x| kurang dari 1, `|x³| < |x|`, jadi R (negatif yang lebih kecil besarnya) lebih besar dari P.",
      ].join("\n"),
    },
    {
      id: "m37-q4",
      difficulty: "Menengah",
      question: "Urutan terkecil ke terbesar untuk `A = 2√5`, `B = 3√2`, dan `C = √19` adalah ...",
      options: ["B < C < A", "A < B < C", "C < B < A", "B < A < C"],
      correctAnswer: "B < C < A",
      ruleReference: "Tiga besaran konstan: kuadrat serentak",
      explanation: [
        "Ketiganya positif, jadi kuadratkan serentak: `A² = 4 × 5 = 20`, `B² = 9 × 2 = 18`, `C² = 19`.",
        "```bars",
        "title: Kuadrat masing-masing",
        "B² | 18 | b",
        "C² | 19 | a",
        "A² | 20 | h",
        "note: 18 < 19 < 20, jadi B < C < A.",
        "```",
      ].join("\n"),
    },
    {
      id: "m37-q5",
      difficulty: "Lanjutan",
      question:
        "Untuk x bilangan real sembarang, hubungan antara `P = 2x²` dan `Q = 4x` adalah ...",
      options: ["P < Q", "P > Q", "P = Q", "Hubungan P dan Q tidak dapat ditentukan"],
      correctAnswer: "Hubungan P dan Q tidak dapat ditentukan",
      ruleReference: "Zona bilangan: dua nilai uji berbeda",
      explanation: [
        "Huruf x bebas, jadi uji beberapa nilai.",
        "```board",
        "head: x | P = 2x² | Q = 4x | Hubungan",
        "Uji 1:: 1 | 2 | 4 | P < Q@b",
        "Uji 2:: 2 | 8 | 8 | P = Q@b",
        "Uji 3:: 3 | 18 | 12 | P > Q@b",
        "```",
        "Tiga nilai uji sah memberi tiga hubungan berbeda, jadi hubungannya tidak dapat ditentukan. Selisihnya `P - Q = 2x(x - 2)` berubah tanda di x = 0 dan x = 2.",
      ].join("\n"),
    },
  ],
  errorSpottingTasks: [
    {
      id: "m37-e1",
      flawLocation: "Menguadratkan jumlah akar",
      flawedWork:
        "Membandingkan `√5 + √7` dengan `√12` dan mengira `(√5 + √7)² = 5 + 7 = 12`, lalu menyimpulkan keduanya sama.",
      correctedWork:
        "`(√5 + √7)² = 5 + 7 + 2√35 = 12 + 2√35`, yang lebih besar dari 12. Jadi `√5 + √7 > √12`.",
      reason:
        "Menguadratkan jumlah selalu menghasilkan suku silang `2ab`. Tanpa suku itu, hasilnya keliru.",
    },
    {
      id: "m37-e2",
      flawLocation: "Menguji hanya zona lebih dari 1",
      flawedWork:
        "Menguji `x = 2` dan `x = 5` untuk syarat `x > 0`, lalu menyimpulkan `x² > x`.",
      correctedWork:
        "Syarat `x > 0` tetap mengizinkan `x = 1/2`, yang memberi `x² = 1/4`, lebih kecil dari `1/2`. Dua hubungan berbeda berarti tidak dapat ditentukan.",
      reason:
        "Syarat x positif masih mencakup seluruh pecahan antara 0 dan 1. Zona itu wajib ikut diuji.",
    },
  ],
};
