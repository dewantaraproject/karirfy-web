import type { LearningModule } from "../../../types/modules";

const PHASE8_NAME = "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)";

const md = (...lines: string[]) => lines.join("\n");

/**
 * Modul 31 ditulis ulang mengikuti Audit Modul 32 (6 Des 2026): tujuan, kamus mini,
 * kamus frasa, jenis pertanyaan, Metode 5 Langkah, enam contoh dengan latihan
 * terbimbing, lalu rangkuman kaidah. Semua angka dan status opsi diverifikasi
 * (scratch/v31.js).
 */
export const MOD_31: LearningModule = {
  id: "mod-31-skd-tiu-induktif-argumen",
  moduleNumber: 31,
  phaseNumber: 8,
  phaseName: PHASE8_NAME,
  track: "skd_walkthrough",
  sourceTryoutLabel: "Tryout SKD Paket 1 (#31,#34,#50,#53) + Evaluasi Argumen 2026",
  tone: "c-sapphire",
  title: "TIU · Penalaran Induktif & Evaluasi Argumen",
  subtitle:
    "Kupas tuntas subtes baru 2026: Generalisasi induktif, isolasi variabel 4 kasus (#31, #34, #50, #53), serta soal Memperkuat dan Memperlemah Argumen.",
  levelBadge: "Fase 8 · TIU Verbal #2",
  estimatedMinutes: 24,
  linkedExerciseType: "Verbal Reasoning",
  tags: ["skd", "tiu", "verbal", "induktif", "memperkuat argumen", "memperlemah argumen", "analogi"],
  mentalModelIntro: md(
    "### Tujuan dan peta modul",
    "Soal **penalaran induktif** dan **evaluasi argumen** tidak punya jawaban 'pasti' seperti silogisme. Yang dicari adalah jawaban yang **paling didukung** oleh data, atau fakta baru yang **paling menguatkan atau melemahkan** sebuah klaim. Karena itu kata kunci jawaban benar biasanya terukur ('cenderung', 'berpeluang'), bukan mutlak ('pasti', 'selalu').",
    "Modul ini membahas **dua keluarga soal**: (1) empat soal data Paket 1 (#31, #34, #50, #53) yang menuntut Anda membaca pola dari kasus, dan (2) dua soal argumen (memperkuat dan memperlemah).",
    "```steps",
    "title: Peta belajar modul ini (ikuti urutannya)",
    "Kamus mini | Kenali istilah sebelum dipakai",
    "Kamus frasa | Kalimat soal menjadi tugas yang jelas",
    "Jenis pertanyaan | Pola, prediksi, memperkuat, memperlemah",
    "Metode 5 Langkah | Satu cara untuk semua soal",
    "6 contoh | Empat soal data, satu penguat, satu pelemah",
    "Latihan terbimbing | Anda isi langkah terakhir",
    "Rangkuman | Kaidah utama di akhir",
    "```",
    "Setelah modul ini Anda bisa: **(1)** membandingkan kasus tanpa tertipu angka yang mencolok, **(2)** menuliskan pola dalam satu kalimat terukur, **(3)** menilai apakah sebuah fakta baru menguatkan, melemahkan, atau tidak relevan.",
  ),
  goldenRules: [
    "**Pilih yang terukur, tolak yang mutlak.** Simpulan induktif memakai kata pembatas ('cenderung', 'berpeluang'). Opsi berkata 'pasti', 'selalu', 'semua', '100%', atau memuat hal di luar data (harga, jumlah pasien) hampir selalu pengecoh.",
    "**Bandingkan pasangan yang hanya beda satu faktor.** Hitung selisih berarah (dari berapa ke berapa). Bila tidak ada pasangan seperti itu, kelompokkan hasil tinggi dan rendah lalu cari faktor yang membedakan kedua kelompok.",
    "**Prediksi dibaca dari sel kembaran.** Ubah satu faktor di kasus yang ditanyakan, lalu cari kasus lain yang punya kombinasi faktor yang sama dengan kondisi barunya.",
    "**Tulis argumen sebagai Premis, Jembatan, Klaim.** Penguat menutup celah jembatan (pembanding identik, menyingkirkan penyebab lain). Pelemah memutus jembatan (penyebab lain, sampel bias, arah sebab-akibat terbalik).",
    "**Terima fakta soal apa adanya.** Pelemah tidak membantah angka di premis. Ia menyerang lompatan dari premis ke klaim.",
    "**Fakta sedap dibaca belum tentu relevan.** Reputasi, kenyamanan, sejarah lama, dan biaya yang tidak berhubungan dengan sebab-akibat bukan penguat dan bukan pelemah.",
  ],
  sections: [
    {
      stepNumber: "01",
      title: "Kamus Mini: Kenali Istilah Sebelum Dipakai",
      explanation: md(
        "Setiap istilah di bawah dipakai persis seperti ini di seluruh modul. Satu konsep hanya punya satu nama.",
        "| Istilah | Artinya | Contoh |",
        "|---|---|---|",
        "| **Penalaran induktif** | Menarik simpulan umum dari pengamatan khusus. Hasilnya kecenderungan, bukan kepastian. | 54 dari 60 UKM membaik, maka 'cenderung membaik' |",
        "| **Penalaran deduktif** | Pembanding: dari aturan umum ke kasus khusus dengan hasil pasti (Modul 30). | Semua A adalah B, x adalah A, maka x adalah B |",
        "| **Premis** | Fakta atau data yang diberikan soal. | 'Skor literasi naik 14 persen' |",
        "| **Klaim (simpulan)** | Pernyataan yang ditarik penulis dari premis. | 'Pembatasan gawai penyebab kenaikan' |",
        "| **Sampel dan populasi** | Sampel = bagian yang diamati. Populasi = seluruh kelompok yang ingin disimpulkan. | 60 UKM binaan (sampel) dan UKM serupa (populasi) |",
        "| **Generalisasi** | Simpulan tentang populasi yang diambil dari sampel. | 'UKM serupa cenderung membaik' |",
        "| **Bias sampel** | Sampel tidak mewakili populasi karena cara pemilihannya condong ke hasil tertentu. | Survei hanya menjangkau orang yang berhasil transaksi |",
        "| **Faktor** | Hal yang bisa berubah dan diduga memengaruhi hasil. | Jenis armada, luas gudang |",
        "| **Hasil** | Angka yang diukur. | Hari kosong stok, persen evakuasi |",
        "| **Pembanding (kontrol)** | Kasus yang sama persis kecuali satu faktor, dipakai untuk mengukur dampak faktor itu. | Dua gudang sama, beda hanya sistem FIFO atau LIFO |",
        "| **Selisih berarah** | Beda dua angka dengan arahnya dinyatakan: dari berapa ke berapa. | Waktu tunggu turun dari 39 ke 22 jam, selisih 17 jam |",
        "| **Korelasi** | Dua hal muncul bersamaan. Belum tentu satu menyebabkan yang lain. | Es krim dan tenggelam sama-sama naik di bulan Juli |",
        "| **Sebab-akibat (kausal)** | Satu hal benar-benar menghasilkan hal lain. Butuh lebih dari sekadar muncul bersamaan. | Pembatasan gawai, lalu skor naik |",
        "| **Faktor perancu (Z)** | Faktor lain yang juga bisa menjelaskan hasil. | Cuaca panas menaikkan penjualan es krim dan jumlah perenang |",
        "| **Asumsi jembatan** | Hal yang tidak tertulis tetapi harus benar agar premis cukup untuk klaim. | 'Tidak ada faktor lain yang menaikkan skor' |",
        "| **Memperkuat dan memperlemah** | Fakta baru yang membuat klaim lebih mungkin benar (memperkuat) atau kurang mungkin benar (memperlemah). | Asrama pembanding tidak naik skornya: memperkuat |",
        "| **Kata pembatas dan kata mutlak** | Pembatas: 'cenderung', 'berpeluang', 'berpotensi'. Mutlak: 'pasti', 'selalu', 'semua', '100%'. | 'Cenderung membantu' lawan 'pasti membantu' |",
        "| **Di luar data** | Hal yang tidak tercatat di soal. | Harga obat, jumlah pasien, volume kapal |",
        "```chain",
        "title: Generalisasi: dari sampel ke populasi",
        "60 UKM diamati@b | (dilihat) | 54 membaik@a | (generalisasi) | UKM serupa cenderung membaik@h",
        "```",
        "```chain",
        "title: Kerangka argumen: tiga kotak yang akan dipakai di setiap soal argumen",
        "Premis (data)@a | (asumsi jembatan) | Klaim@h",
        "```",
      ),
      commonPitfall:
        "Menyamakan 'muncul bersamaan' dengan 'menyebabkan'. Dua hal bisa naik bersamaan karena faktor ketiga (perancu), dan inilah celah yang dicari soal pelemah.",
    },
    {
      stepNumber: "02",
      title: "Kamus Frasa: Kalimat Soal Menjadi Tugas yang Jelas",
      explanation: md(
        "Setiap kalimat tanya soal punya satu tugas. Kenali dulu tugasnya, baru kerjakan.",
        "| Kalimat di soal | Jenis | Tugas Anda |",
        "|---|---|---|",
        "| 'penjelasan induktif yang paling kuat didukung' | Pola data | Cari pola yang cocok dengan semua baris data |",
        "| 'generalisasi induktif yang paling berpeluang benar' | Pola data | Sama seperti di atas |",
        "| 'simpulan induktif yang paling tepat' | Pola data | Sama seperti di atas |",
        "| 'prediksi induktif yang paling kuat jika ...' | Prediksi | Ubah satu faktor lalu cari sel data yang kembar |",
        "| 'pernyataan yang paling memperkuat simpulan' | Penguat | Cari fakta yang menutup celah jembatan |",
        "| 'pernyataan yang paling memperlemah simpulan' | Pelemah | Cari fakta yang memutus jembatan |",
        "| 'berpeluang', 'cenderung', 'berpotensi' | Kata pembatas | Aman, pertahankan |",
        "| 'pasti', 'selalu', 'semua', 'tanpa kecuali', '100%' | Kata mutlak | Curigai, uji dengan data |",
        "Tiap opsi pada soal data dinilai dengan tiga status:",
        "```board",
        "title: Tiga status opsi pada soal data (contoh dari soal #31)",
        "head: Artinya | Contoh",
        "Didukung:: Cocok dengan data@h | Armada andal menekan hari kosong",
        "Dibantah:: Bertentangan dengan data@x | Gudang besar paling andal",
        "Di luar data:: Tidak tercatat di soal@n | Lonjakan kunjungan pasien",
        "note: Jawaban benar selalu berstatus Didukung. Dibantah dan Di luar data dicoret.",
        "```",
      ),
      commonPitfall:
        "Menganggap opsi 'di luar data' mungkin benar di dunia nyata. Soal induktif hanya menilai apa yang didukung data yang tertulis, bukan pengetahuan umum.",
    },
    {
      stepNumber: "03",
      title: "Empat Jenis Pertanyaan dan Cara Mengujinya",
      explanation: md(
        "Semua soal modul ini jatuh ke empat jenis. Cara ujinya berbeda, jadi tandai jenisnya dulu.",
        "| Jenis | Pertanyaan pemandu | Cara uji |",
        "|---|---|---|",
        "| **Pola data** | Faktor mana yang selalu menyertai hasil baik? | Bandingkan pasangan yang hanya beda satu faktor. Bila tidak ada, kelompokkan hasil tinggi dan rendah. |",
        "| **Prediksi** | Bila faktor diubah, hasilnya mendekati kasus mana? | Cari kasus lain yang punya kombinasi faktor sama dengan kondisi baru. |",
        "| **Memperkuat** | Fakta mana yang membuat jembatan lebih kokoh? | Tutup penjelasan lain (pembanding identik) atau konfirmasi mekanisme. |",
        "| **Memperlemah** | Fakta mana yang memutus jembatan? | Munculkan penyebab lain, sampel bias, atau arah sebab-akibat terbalik. |",
        "Untuk soal argumen, nilai sebuah fakta baru memakai tabel ini (klaim yang diuji: 'X menyebabkan Y'):",
        "```board",
        "title: Tabel uji: efek sebuah fakta baru terhadap klaim 'X menyebabkan Y'",
        "head: Efek | Contoh",
        "Pembanding identik tanpa X hasilnya tidak berubah:: Memperkuat@h | Asrama tanpa pembatasan gawai skornya tetap",
        "Ada penyebab lain Z yang muncul bersamaan:: Memperlemah@x | Perpustakaan menambah buku di periode sama",
        "Sampel hanya mencakup yang sudah berhasil:: Memperlemah@x | Survei hanya muncul setelah transaksi sukses",
        "Y ternyata terjadi lebih dulu dari X:: Memperlemah@x | Sekolah bernilai tinggi lebih mampu membuat kantin",
        "Hal yang tidak berhubungan sebab-akibat:: Tidak relevan@n | Penghargaan, kenyamanan, harga",
        "Mengulang data premis:: Tidak relevan@n | 'Skor memang naik 14 persen'",
        "```",
      ),
      diagram: {
        kind: "inductive-pattern-map",
        title: "Peta Penalaran Induktif: Sampel Nyata vs Lompatan Asumsi",
        caption: "Bandingkan generalisasi yang terukur dengan jebakan klaim mutlak.",
      },
      commonPitfall:
        "Memilih fakta yang 'mendukung ide umum' (memuji kebijakan) padahal tidak menguji sebab-akibat. Penguat dan pelemah harus menyentuh jembatan antara data dan klaim.",
    },
    {
      stepNumber: "04",
      title: "Metode 5 Langkah: Jenis, Petakan, Banding, Tulis Pola, Saring",
      explanation: md(
        "Enam contoh berikutnya memakai metode yang sama persis. Inilah yang Anda lakukan di ujian.",
        "```steps",
        "title: Metode 5 Langkah (target 45 detik)",
        "Jenis | Tandai: pola data, prediksi, penguat, atau pelemah",
        "Petakan | Tabel faktor dan hasil, atau rantai Premis, Jembatan, Klaim",
        "Banding | Pasangan beda satu faktor, atau cari celah jembatan",
        "Tulis pola | Satu kalimat dengan kata pembatas",
        "Saring | Beri status tiap opsi lalu pilih yang tersisa",
        "```",
        "| Langkah | Apa yang dilakukan | Pertanyaan pemandu |",
        "|---|---|---|",
        "| 1. Jenis | Baca kalimat tanya (Kamus Frasa) dan tentukan jenisnya. | Soal ini meminta apa? |",
        "| 2. Petakan | Soal data: tabel kolom faktor dan kolom hasil. Soal argumen: tiga kotak Premis, Jembatan, Klaim. | Apa faktor dan hasilnya? Apa jembatannya? |",
        "| 3. Banding | Soal data: hitung selisih berarah pada pasangan yang beda satu faktor. Soal argumen: cari titik lemah jembatan. | Adakah pasangan satu faktor? Di mana celahnya? |",
        "| 4. Tulis pola | Rangkum dalam satu kalimat berkata pembatas ('cenderung', 'berpeluang'). | Apa kalimat polanya? |",
        "| 5. Saring | Soal data: beri status Didukung, Dibantah, atau Di luar data. Soal argumen: Memperkuat, Memperlemah, atau Tidak relevan. | Opsi mana yang cocok dengan pola? |",
        "```bars",
        "title: Anggaran waktu usulan (detik), total 45",
        "unit: dtk",
        "Jenis dan petakan | 12 | b",
        "Banding dan tulis pola | 18 | a",
        "Saring opsi | 15 | h",
        "note: Usulan awal, sesuaikan dengan kecepatan Anda. Trik Cepat di tiap contoh boleh dipakai setelah metodenya dikuasai, bukan sebagai pengganti penjelasan.",
        "```",
      ),
      commonPitfall:
        "Menilai opsi sebelum punya kalimat pola. Tanpa pola tertulis, setiap opsi terdengar masuk akal dan waktu habis untuk membaca ulang.",
    },
    {
      stepNumber: "05",
      title: "Contoh 1: Pola Data Tiga Faktor, Hari Kosong Stok Obat (#31)",
      explanation:
        "Empat kelompok puskesmas, tiga faktor (gudang, frekuensi pasok, armada), satu hasil (hari kosong stok, makin kecil makin baik). Jenis pertanyaan: **pola data**. Tantangannya: hampir tidak ada pasangan yang beda satu faktor, jadi Anda akan memakai **pengelompokan hasil tinggi dan rendah**.",
      formula:
        "Jenis soal: `Pola data` | Teknik: `Pasangan satu faktor, lalu kelompokkan hasil` | Cek akhir: `Didukung, Dibantah, Di luar data`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #31",
          timeTargetSec: 45,
          problem:
            "Dinas kesehatan memantau ketersediaan obat esensial di empat kelompok puskesmas kepulauan selama enam bulan:\n(1) Puskesmas dengan gudang besar namun pengiriman sebulan sekali melalui kapal umum mengalami kekosongan stok 19 hari.\n(2) Puskesmas dengan gudang kecil namun jadwal pasok dua pekan sekali memakai perahu dinas hanya kosong stok 2 hari.\n(3) Puskesmas dengan gudang sedang dan jadwal pasok dua pekan sekali memakai kapal umum mengalami kosong stok 11 hari saat cuaca buruk menunda kapal.\n(4) Puskesmas dengan gudang besar dan jadwal pasok dua pekan sekali memakai perahu dinas mencatat 0 hari kosong stok.\nPenjelasan induktif yang paling kuat didukung oleh seluruh pengamatan tersebut adalah ...",
          options: [
            {
              id: "A",
              text: "Keandalan armada dan frekuensi distribusi cenderung lebih menentukan stok obat daripada luas gudang.",
              isCorrect: true,
            },
            {
              id: "B",
              text: "Perluasan gudang dan penambahan pasokan bulanan berpotensi lebih menekan hari kosong dibanding perahu.",
              isCorrect: false,
              trapReason:
                "Dibantah data. Puskesmas bergudang besar dengan pasokan bulanan justru kosong 19 hari (terburuk), sedangkan puskesmas bergudang kecil dengan perahu dinas hanya kosong 2 hari.",
            },
            {
              id: "C",
              text: "Jadwal pasok dua pekan sekali dan pemakaian kapal umum berpeluang menjaga stok lebih stabil dari gudang.",
              isCorrect: false,
              trapReason:
                "Dibantah data. Puskesmas berjadwal dua pekan yang memakai kapal umum tetap kosong 11 hari, jauh di atas dua puskesmas berperahu dinas (2 dan 0 hari).",
            },
            {
              id: "D",
              text: "Lonjakan kunjungan pasien musiman dan jauhnya pulau lebih memicu kekosongan obat di tiap puskesmas.",
              isCorrect: false,
              trapReason: "Di luar data. Teks tidak mencatat kunjungan pasien musiman maupun jarak pulau.",
            },
            {
              id: "E",
              text: "Pengadaan perahu dinas baru serta kontrak grosir provinsi lebih menekan harga beli obat di kepulauan.",
              isCorrect: false,
              trapReason: "Di luar data. Tidak ada angka harga beli obat di keempat pengamatan.",
            },
          ],
          steps: [
            [
              "**Jenis dan peta data.** Karena soal meminta penjelasan yang paling didukung, ini soal pola data. Hasil = hari kosong stok, makin kecil makin baik. P1 sampai P4 adalah empat puskesmas pada soal.",
              "```board",
              "title: Peta data soal #31",
              "head: Gudang | Frekuensi pasok | Armada | Hari kosong",
              "P1:: Besar@n | Sebulan sekali@n | Kapal umum@n | 19@x",
              "P2:: Kecil@n | Dua pekan sekali@n | Perahu dinas@n | 2@b",
              "P3:: Sedang@n | Dua pekan sekali@n | Kapal umum@n | 11@c",
              "P4:: Besar@n | Dua pekan sekali@n | Perahu dinas@n | 0@h",
              "```",
            ].join("\n"),
            [
              "**Cari pasangan yang hanya beda satu faktor.** Dari enam pasangan, hanya P2 dan P4 yang beda satu faktor (gudang kecil lawan besar). Karena selisih hasilnya cuma 2 hari (2 lawan 0), luas gudang berpengaruh kecil.",
              "| Pasangan | Faktor yang berbeda | Hasil |",
              "|---|---|---|",
              "| P1 dan P2 | gudang, frekuensi, armada (tiga) | 19 lawan 2 |",
              "| P1 dan P3 | gudang, frekuensi (dua) | 19 lawan 11 |",
              "| P1 dan P4 | frekuensi, armada (dua) | 19 lawan 0 |",
              "| P2 dan P3 | gudang, armada (dua) | 2 lawan 11 |",
              "| **P2 dan P4** | **gudang (satu)** | **2 lawan 0** |",
              "| P3 dan P4 | gudang, armada (dua) | 11 lawan 0 |",
            ].join("\n"),
            [
              "**Kelompokkan hasil.** Karena tidak ada pasangan satu faktor untuk armada, kelompokkan hasil menurut armada. Dua kelompok itu tidak tumpang tindih: perahu dinas paling banyak 2 hari, kapal umum paling sedikit 11 hari. Maka armada adalah pembeda terkuat.",
              "```bars",
              "title: Hari kosong stok, dikelompokkan menurut armada",
              "unit: hari",
              "P1 kapal umum | 19 | x",
              "P3 kapal umum | 11 | c",
              "P2 perahu dinas | 2 | b",
              "P4 perahu dinas | 0 | h",
              "```",
            ].join("\n"),
            [
              "**Periksa frekuensi pasok.** Karena P1 dan P3 sama-sama memakai kapal umum, perbedaan hasilnya (19 lawan 11) berasal dari frekuensi dan gudang. Karena P1 bergudang lebih besar namun hasilnya lebih buruk, bukan gudang yang menolong. Maka pasokan sebulan sekali tampak lebih buruk daripada dua pekan sekali.",
              "```bars",
              "title: Dua puskesmas berkapal umum: hari kosong stok",
              "unit: hari",
              "P1 gudang besar, sebulan sekali | 19 | x",
              "P3 gudang sedang, dua pekan sekali | 11 | c",
              "```",
            ].join("\n"),
            [
              "**Tulis kalimat pola.** 'Armada yang andal dan pasokan yang lebih sering cenderung menekan hari kosong stok, sedangkan luas gudang berpengaruh kecil.' Kalimat ini cocok dengan keempat baris data.",
            ].join("\n"),
            [
              "**Saring opsi.**",
              "```board",
              "title: Status opsi soal #31",
              "head: Status | Alasan singkat",
              "Opsi A:: Didukung@h | Cocok dengan pola armada dan frekuensi",
              "Opsi B:: Dibantah@x | P1 bergudang besar, bulanan: 19 hari",
              "Opsi C:: Dibantah@x | P3 kapal umum dua pekan: 11 hari",
              "Opsi D:: Di luar data@n | Kunjungan pasien tidak tercatat",
              "Opsi E:: Di luar data@n | Harga beli tidak tercatat",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi A` (Keandalan armada dan frekuensi distribusi cenderung lebih menentukan stok obat daripada luas gudang)",
          shortcutNote:
            "Pisahkan hasil buruk (19 dan 11) dari hasil baik (2 dan 0), lalu lihat faktor yang hanya dimiliki kelompok baik: perahu dinas. Coret opsi yang menyebut hal di luar teks (kunjungan pasien, harga).",
        },
      ],
      commonPitfall:
        "Membandingkan P1 dan P2 secara langsung lalu menyimpulkan satu faktor. Keduanya berbeda di tiga faktor sekaligus, jadi tidak ada faktor yang bisa dipastikan sebagai penyebab dari pasangan itu.",
      guided: {
        prompt: md(
          "**Soal mini (jenis: pola data).** Empat toko dengan hasil jumlah pembeli per hari: Toko A (diskon dan iklan) 72, Toko B (diskon saja) 50, Toko C (iklan saja) 62, Toko D (tanpa keduanya) 40.",
          "```board",
          "title: Sudah dikerjakan: peta data dan satu pasangan",
          "head: Diskon | Iklan | Pembeli",
          "Toko D:: Tidak@n | Tidak@n | 40@n",
          "Toko B:: Ya@b | Tidak@n | 50@b",
          "note: D dan B beda satu faktor (diskon): 40 naik ke 50, selisih +10.",
          "```",
          "**Giliran Anda:** pasangan mana yang beda satu faktor untuk iklan, berapa selisihnya, dan faktor mana yang cenderung lebih berpengaruh?",
        ),
        reveal: md(
          "Toko D dan Toko C beda satu faktor (iklan): 40 naik ke 62, selisih +22. Diskon hanya +10.",
          "**Jawaban: iklan cenderung lebih berpengaruh daripada diskon** (+22 lawan +10).",
        ),
      },
    },
    {
      stepNumber: "06",
      title: "Contoh 2: Selisih Penurunan pada Tiga Perubahan, Waktu Tunggu Dermaga (#34)",
      explanation:
        "Angka awal tiap dermaga berbeda (37 sampai 40 jam), jadi angka akhir saja menyesatkan. Jenis pertanyaan: **pola data**. Teknik: **hitung selisih berarah per dermaga**, lalu baca dermaga yang hanya mengubah satu hal.",
      formula:
        "Jenis soal: `Pola data` | Teknik: `Selisih berarah per baris` | Cek akhir: `Didukung, Dibantah, Di luar data`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #34",
          timeTargetSec: 45,
          problem:
            "Otoritas pelabuhan meninjau waktu tunggu bongkar muat peti kemas di empat dermaga sepanjang dua triwulan:\n(1) Dermaga 1 menambah dua derek dermaga baru, tetapi pemeriksaan dokumen bea cukai masih menunggu kapal bersandar; waktu tunggu turun dari 38 jam menjadi 33 jam.\n(2) Dermaga 2 mempertahankan jumlah derek lama, tetapi mewajibkan verifikasi dokumen manifest 24 jam sebelum kapal tiba; waktu tunggu turun dari 39 jam menjadi 22 jam.\n(3) Dermaga 3 menerapkan verifikasi prakedatangan sekaligus memperluas lapangan penumpukan; waktu tunggu turun dari 40 jam menjadi 17 jam.\n(4) Dermaga 4 memperluas lapangan penumpukan tanpa verifikasi prakedatangan; waktu tunggu turun dari 37 jam menjadi 31 jam.\nGeneralisasi induktif yang paling berpeluang benar berdasarkan catatan keempat dermaga tersebut adalah ...",
          options: [
            {
              id: "A",
              text: "Penambahan derek dermaga baru lebih besar menekan waktu tunggu kapal dibanding verifikasi dokumen.",
              isCorrect: false,
              trapReason:
                "Dibantah data. Dermaga yang hanya menambah derek turun 5 jam, sedangkan dermaga yang hanya menambah verifikasi turun 17 jam. Arahnya terbalik.",
            },
            {
              id: "B",
              text: "Verifikasi dokumen sebelum kapal tiba berpotensi lebih memangkas waktu tunggu daripada tambah alat.",
              isCorrect: true,
            },
            {
              id: "C",
              text: "Perluasan lapangan penumpukan tanpa ubah alur dokumen berpeluang memangkas antrean lebih dari derek.",
              isCorrect: false,
              trapReason:
                "Searah data tetapi lemah. Lapangan turun 6 jam dan derek 5 jam, selisih hanya 1 jam pada awal yang berbeda. Soal meminta yang paling didukung, yaitu verifikasi dengan penurunan 17 jam.",
            },
            {
              id: "D",
              text: "Menurunnya volume kapal di Dermaga 3 cenderung menjadi penyebab utama waktu tunggu paling singkat.",
              isCorrect: false,
              trapReason: "Di luar data. Volume kapal tidak tercatat di keempat dermaga.",
            },
            {
              id: "E",
              text: "Pengurangan jumlah derek lama di dermaga utama berperan besar mempercepat pemeriksaan bea cukai.",
              isCorrect: false,
              trapReason:
                "Dibantah dan di luar data. Tidak ada dermaga yang mengurangi derek (Dermaga 2 mempertahankannya), dan tidak ada angka tentang kecepatan pemeriksaan bea cukai.",
            },
          ],
          steps: [
            [
              "**Jenis dan peta data.** Soal pola data. Hasil = waktu tunggu (jam). Perubahan yang diterapkan tiap dermaga dipetakan di bawah. D3 tidak menyebut derek baru, jadi dianggap tidak menambah.",
              "```board",
              "title: Peta perubahan dan hasil",
              "head: Derek baru | Verifikasi | Lapangan | Awal | Akhir",
              "Dermaga 1:: Ya@b | Tidak@n | Tidak@n | 38@n | 33@n",
              "Dermaga 2:: Tidak@n | Ya@b | Tidak@n | 39@n | 22@n",
              "Dermaga 3:: Tidak@n | Ya@b | Ya@b | 40@n | 17@n",
              "Dermaga 4:: Tidak@n | Tidak@n | Ya@b | 37@n | 31@n",
              "```",
            ].join("\n"),
            [
              "**Hitung selisih berarah.** Karena angka awal berbeda, bandingkan penurunan (awal dikurangi akhir), bukan angka akhir.",
              "```bars",
              "title: Penurunan waktu tunggu per dermaga",
              "unit: jam",
              "Dermaga 1 (derek) | 5 | n",
              "Dermaga 2 (verifikasi) | 17 | a",
              "Dermaga 3 (verifikasi + lapangan) | 23 | h",
              "Dermaga 4 (lapangan) | 6 | n",
              "```",
            ].join("\n"),
            [
              "**Baca dampak tunggal.** Karena Dermaga 1, 2, dan 4 masing-masing hanya mengubah satu hal, dampak tunggalnya terbaca langsung dari tabel berikut.",
              "```board",
              "title: Dampak tunggal: dermaga yang hanya mengubah satu hal",
              "head: Dermaga | Penurunan",
              "Derek baru:: Dermaga 1@n | 5 jam@n",
              "Verifikasi prakedatangan:: Dermaga 2@a | 17 jam@a",
              "Perluasan lapangan:: Dermaga 4@n | 6 jam@n",
              "```",
            ].join("\n"),
            [
              "**Periksa dengan penjumlahan.** Karena Dermaga 3 menggabungkan verifikasi dan lapangan, penurunannya seharusnya sekitar 17 + 6 = 23 jam. Angka sebenarnya tepat 23 jam, jadi dampak keduanya bertambah dan pembacaan dampak tunggal di atas bisa dipercaya.",
              "```chain",
              "17@a | (+) | 6@n | (=) | 23@h",
              "```",
            ].join("\n"),
            [
              "**Tulis kalimat pola, lalu saring opsi.** 'Verifikasi dokumen sebelum kapal tiba berpotensi paling banyak memangkas waktu tunggu (17 jam), jauh di atas derek (5 jam) dan lapangan (6 jam).'",
              "```board",
              "title: Status opsi soal #34",
              "head: Status | Alasan singkat",
              "Opsi A:: Dibantah@x | Derek 5 jam, verifikasi 17 jam",
              "Opsi B:: Didukung@h | Penurunan terbesar pada satu perubahan",
              "Opsi C:: Lemah@c | Searah tetapi selisihnya hanya 1 jam",
              "Opsi D:: Di luar data@n | Volume kapal tidak tercatat",
              "Opsi E:: Dibantah@x | Tidak ada pengurangan derek",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi B` (Verifikasi dokumen sebelum kapal tiba berpotensi lebih memangkas waktu tunggu daripada tambah alat)",
          shortcutNote:
            "Tulis penurunan tiap dermaga saja: 5, 17, 23, 6. Angka 17 dan 23 menonjol, dan keduanya milik dermaga yang menerapkan verifikasi.",
        },
      ],
      commonPitfall:
        "Membandingkan angka akhir (33, 22, 17, 31) saja. Angka awal tiap dermaga berbeda, jadi yang dibandingkan adalah selisih penurunannya.",
      guided: {
        prompt: md(
          "**Soal mini (jenis: pola data).** Gerbang X menambah 2 loket: antrean turun dari 20 menit ke 14 menit. Gerbang Y mewajibkan pembayaran nontunai: antrean turun dari 22 menit ke 8 menit.",
          "```bars",
          "title: Sudah dikerjakan: penurunan Gerbang X",
          "unit: menit",
          "Gerbang X (loket) | 6 | n",
          "```",
          "**Giliran Anda:** hitung penurunan Gerbang Y, lalu tentukan perubahan mana yang cenderung lebih berpengaruh.",
        ),
        reveal: md(
          "Gerbang Y: 22 turun ke 8, penurunan 14 menit. Gerbang X hanya 6 menit.",
          "```bars",
          "unit: menit",
          "Gerbang X (loket) | 6 | n",
          "Gerbang Y (nontunai) | 14 | h",
          "```",
          "**Jawaban: pembayaran nontunai cenderung lebih berpengaruh daripada tambahan loket** (14 lawan 6 menit).",
        ),
      },
    },
    {
      stepNumber: "07",
      title: "Contoh 3: Dua Penentu Sekaligus, Sistem Peringatan Banjir (#50)",
      explanation:
        "Empat DAS, dua hal yang berbeda-beda (kanal peringatan dan latihan evakuasi), satu hasil (persen evakuasi tepat waktu, makin besar makin baik). Jenis pertanyaan: **pola data**. Teknik: **pasangan satu faktor** untuk mengukur pengaruh terbesar, lalu **pengelompokan tinggi dan rendah** untuk menguji kesimpulan.",
      formula:
        "Jenis soal: `Pola data` | Teknik: `Pasangan satu faktor + kelompok tinggi lawan rendah` | Cek akhir: `Didukung, Dibantah, Di luar data`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #50",
          timeTargetSec: 45,
          problem:
            "Badan penanggulangan bencana mengkaji efektivitas sistem peringatan dini banjir bandang pada empat daerah aliran sungai (DAS):\n(1) DAS A memasang sirine otomatis di tepi sungai tetapi warga tidak pernah mengikuti simulasi jalur evakuasi; tingkat evakuasi tepat waktu hanya 42%.\n(2) DAS B memasang sirine otomatis disertai latihan evakuasi rutin dua kali setahun bersama relawan desa; evakuasi tepat waktu mencapai 91%.\n(3) DAS C mengirim peringatan lewat aplikasi ponsel tanpa sirine lapangan; saat malam hari banyak ponsel senyap sehingga evakuasi tepat waktu 51%.\n(4) DAS D mengandalkan pos pemantau manual dengan latihan evakuasi rutin dan grup radio warga; evakuasi tepat waktu mencapai 82%.\nSimpulan induktif yang paling tepat berdasarkan hasil kajian keempat DAS tersebut adalah ...",
          options: [
            {
              id: "A",
              text: "Pemasangan sirine tepi sungai disertai aplikasi ponsel berpeluang lebih menentukan daripada latihan.",
              isCorrect: false,
              trapReason:
                "Dibantah data. DAS A punya sirine tetapi tanpa latihan hanya 42%, sedangkan DAS B yang berlatih mencapai 91% dengan sirine yang sama.",
            },
            {
              id: "B",
              text: "Pengiriman notifikasi ponsel disertai pemantauan manual cenderung lebih efektif dari radio malam hari.",
              isCorrect: false,
              trapReason:
                "Dibantah data. DAS C yang mengandalkan ponsel (senyap di malam hari) hanya 51%, jauh di bawah DAS D yang memakai grup radio warga (82%).",
            },
            {
              id: "C",
              text: "Paduan grup radio warga dan pos manual di DAS D menunjukkan sirine tidak memberi tambahan hasil.",
              isCorrect: false,
              trapReason:
                "Dibantah data. DAS B (dengan sirine) mencapai 91%, lebih tinggi 9 poin daripada DAS D (82%) yang tanpa sirine. Jadi klaim 'sirine tidak memberi tambahan' tidak cocok dengan data.",
            },
            {
              id: "D",
              text: "Kecepatan luapan air serta kemiringan lereng di DAS A berpotensi memicu rendahnya angka evakuasi.",
              isCorrect: false,
              trapReason: "Di luar data. Kecepatan luapan air dan kemiringan lereng tidak tercatat di keempat DAS.",
            },
            {
              id: "E",
              text: "Latihan evakuasi rutin dan kanal peringatan yang menjangkau warga berpeluang paling menentukan.",
              isCorrect: true,
            },
          ],
          steps: [
            [
              "**Jenis dan peta data.** Soal pola data. Hasil = persen evakuasi tepat waktu. Kolom latihan hanya memuat apa yang dinyatakan soal: DAS C tidak menyebut latihan sama sekali.",
              "```board",
              "title: Peta data soal #50",
              "head: Kanal peringatan | Latihan rutin | Evakuasi tepat waktu",
              "DAS A:: Sirine@n | Tidak pernah@x | 42%@x",
              "DAS B:: Sirine@n | Rutin (dengan relawan)@b | 91%@h",
              "DAS C:: Aplikasi ponsel, senyap malam@n | Tidak disebut@n | 51%@c",
              "DAS D:: Pos manual dan grup radio@n | Rutin@b | 82%@b",
              "```",
            ].join("\n"),
            [
              "**Pasangan satu faktor untuk latihan.** DAS A dan DAS B sama-sama memakai sirine, jadi bedanya latihan. Karena kanalnya sama, kenaikan dari 42% ke 91% (49 poin) berasal dari latihan rutin dan relawan yang menyertainya.",
              "```bars",
              "title: Kanal sama (sirine), latihan berbeda",
              "unit: persen",
              "DAS A tanpa latihan | 42 | x",
              "DAS B latihan rutin | 91 | h",
              "```",
            ].join("\n"),
            [
              "**Seberapa besar pengaruh kanal?** DAS B dan DAS D sama-sama berlatih rutin, bedanya kanal (sirine lawan pos manual dan radio warga). Selisihnya hanya 9 poin (91% lawan 82%), jadi kanal berpengaruh tetapi jauh lebih kecil daripada latihan.",
              "```bars",
              "title: Latihan sama (rutin), kanal berbeda",
              "unit: persen",
              "DAS B sirine | 91 | h",
              "DAS D pos manual dan radio warga | 82 | b",
              "```",
            ].join("\n"),
            [
              "**Uji dengan kelompok tinggi dan rendah.** Karena DAS B (91%) dan DAS D (82%) sama-sama berlatih rutin dan kanalnya sampai ke warga, sedangkan DAS A (tanpa latihan) dan DAS C (ponsel senyap malam) tidak memenuhi salah satunya, kedua penentu itu konsisten dengan hasil. Pengaruh latihan jauh lebih besar.",
              "```board",
              "title: Dua kelompok hasil",
              "head: Hasil | Latihan rutin | Kanal sampai ke warga",
              "Kelompok tinggi (B, D):: 82% sampai 91%@h | Ya@b | Ya@b",
              "Kelompok rendah (A):: 42%@x | Tidak@x | Ya@b",
              "Kelompok rendah (C):: 51%@c | Tidak disebut@n | Sering gagal malam hari@x",
              "```",
            ].join("\n"),
            [
              "**Tulis kalimat pola, lalu saring opsi.** 'Latihan evakuasi rutin dan kanal peringatan yang sampai ke warga berpeluang paling menentukan, dengan latihan berpengaruh paling besar.'",
              "```board",
              "title: Status opsi soal #50",
              "head: Status | Alasan singkat",
              "Opsi A:: Dibantah@x | DAS A bersirine tetapi tanpa latihan: 42%",
              "Opsi B:: Dibantah@x | Ponsel 51% lawan radio 82%",
              "Opsi C:: Dibantah@x | Sirine tampak menambah 9 poin",
              "Opsi D:: Di luar data@n | Luapan dan lereng tidak tercatat",
              "Opsi E:: Didukung@h | Cocok dengan dua pembanding",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi E` (Latihan evakuasi rutin dan kanal peringatan terjangkau berpeluang paling menentukan)",
          shortcutNote:
            "Bandingkan kelompok tinggi (91% dan 82%) dengan kelompok rendah (42% dan 51%). Hal yang dimiliki dua DAS teratas dan tidak dimiliki dua DAS terbawah, yaitu latihan rutin dan kanal yang sampai ke warga, adalah isi jawaban.",
        },
      ],
      commonPitfall:
        "Menganggap DAS C 'tidak berlatih'. Soal hanya tidak menyebut latihan di DAS C, jadi DAS C dipakai untuk membaca kanal (ponsel senyap malam), bukan untuk menyimpulkan apa pun tentang latihan.",
      guided: {
        prompt: md(
          "**Soal mini (jenis: pola data).** Penurunan jumlah pelanggaran di tiga sekolah: Sekolah P (kamera dan pengawas) turun 70%, Sekolah Q (kamera saja) turun 20%, Sekolah R (pengawas saja) turun 55%.",
          "```board",
          "title: Sudah dikerjakan: peta data",
          "head: Kamera | Pengawas | Penurunan",
          "Sekolah P:: Ya@b | Ya@b | 70%@h",
          "Sekolah Q:: Ya@b | Tidak@n | 20%@n",
          "Sekolah R:: Tidak@n | Ya@b | 55%@b",
          "```",
          "**Giliran Anda:** pasangan mana yang hanya beda pengawas, pasangan mana yang hanya beda kamera, lalu faktor mana yang cenderung lebih berpengaruh?",
        ),
        reveal: md(
          "P dan Q hanya beda pengawas: 20% naik ke 70% (+50 poin). P dan R hanya beda kamera: 55% naik ke 70% (+15 poin).",
          "**Jawaban: pengawas cenderung lebih berpengaruh daripada kamera** (+50 lawan +15 poin).",
        ),
      },
    },
    {
      stepNumber: "08",
      title: "Contoh 4: Prediksi dari Tabel 2 x 2, Susut Mutu Beras (#53)",
      explanation:
        "Dua faktor yang masing-masing 'ya atau tidak' membentuk **tabel 2 x 2**. Jenis pertanyaan: **prediksi**. Teknik: **cari sel kembaran**. Gudang 1 mengganti satu faktor (sistem pengeluaran), jadi hasil barunya dibaca dari sel yang kombinasinya sama.",
      formula:
        "Jenis soal: `Prediksi` | Teknik: `Tabel 2 x 2 + sel kembaran` | Cek akhir: `Didukung, Dibantah, Di luar data`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #53",
          timeTargetSec: 45,
          problem:
            "Pengelola gudang cadangan pangan daerah memantau tingkat penyusutan kualitas beras di empat gudang penyimpanan selama sembilan bulan:\n(1) Gudang 1 memakai sistem pengeluaran masuk-terakhir keluar-pertama (LIFO) dengan pengendali kelembapan otomatis; beras turun mutu 14%.\n(2) Gudang 2 memakai sistem masuk-pertama keluar-pertama (FIFO) tanpa pengendali kelembapan otomatis; beras turun mutu 9%.\n(3) Gudang 3 memakai sistem FIFO disertai pengendali kelembapan otomatis dan palet berongga; beras turun mutu hanya 2%.\n(4) Gudang 4 memakai sistem LIFO tanpa pengendali kelembapan otomatis; beras turun mutu 23%.\nPrediksi induktif yang paling kuat jika Gudang 1 beralih dari LIFO ke FIFO sambil mempertahankan pengendali kelembapan otomatis adalah ...",
          options: [
            {
              id: "A",
              text: "Tingkat penyusutan mutu beras di Gudang 1 bertahan tinggi selama kapasitas karung tidak dikurangi.",
              isCorrect: false,
              trapReason:
                "Dibantah data. Peralihan dari LIFO ke FIFO menurunkan susut 14 poin tanpa pengendali (23% ke 9%) dan 12 poin dengan pengendali (14% ke 2%). Kapasitas karung tidak tercatat.",
            },
            {
              id: "B",
              text: "Peralihan ke FIFO di Gudang 1 cenderung menambah kerusakan karung akibat frekuensi bongkar muat.",
              isCorrect: false,
              trapReason: "Di luar data. Tidak ada data kerusakan karung di keempat gudang.",
            },
            {
              id: "C",
              text: "Tingkat penyusutan mutu beras di Gudang 1 berpeluang menyusut tajam mendekati angka Gudang 3.",
              isCorrect: true,
            },
            {
              id: "D",
              text: "Pengendali kelembapan otomatis di Gudang 1 berpotensi kehilangan manfaat setelah rotasi FIFO aktif.",
              isCorrect: false,
              trapReason:
                "Dibantah data. Pada sistem FIFO, gudang yang memakai pengendali (2%) jauh lebih baik daripada yang tidak (9%), jadi pengendali tetap bermanfaat di bawah FIFO.",
            },
            {
              id: "E",
              text: "Mutu hasil panen gabah petani pemasok Gudang 1 ikut membaik pada siklus pengiriman bulan berikutnya.",
              isCorrect: false,
              trapReason: "Di luar data. Perubahan yang ditanyakan ada pada sistem gudang, bukan mutu gabah petani.",
            },
          ],
          steps: [
            [
              "**Jenis dan tabel 2 x 2.** Soal meminta prediksi, jadi susun dulu tabel dua faktor (sistem LIFO atau FIFO, pengendali ada atau tidak). Tiap sel diisi hasil gudang yang kombinasinya cocok. Hasil = persen turun mutu, makin kecil makin baik.",
              "```board",
              "title: Tabel 2 x 2 turun mutu beras (persen)",
              "head: Tanpa pengendali | Dengan pengendali",
              "LIFO:: 23% (Gudang 4)@x | 14% (Gudang 1)@c",
              "FIFO:: 9% (Gudang 2)@b | 2% (Gudang 3)@h",
              "note: Gudang 3 juga punya palet berongga yang tidak disebut pada gudang lain.",
              "```",
            ].join("\n"),
            [
              "**Hitung efek tiap faktor.** Karena sistem FIFO menurunkan susut di kedua kolom, pengaruhnya konsisten: tanpa pengendali 23% ke 9% (turun 14 poin), dengan pengendali 14% ke 2% (turun 12 poin). Pengendali juga konsisten: pada LIFO 23% ke 14% (turun 9 poin), pada FIFO 9% ke 2% (turun 7 poin).",
              "```bars",
              "title: Penurunan susut mutu (poin persen)",
              "unit: poin",
              "FIFO pada kolom tanpa pengendali | 14 | a",
              "FIFO pada kolom dengan pengendali | 12 | a",
              "Pengendali pada baris LIFO | 9 | b",
              "Pengendali pada baris FIFO | 7 | b",
              "```",
            ].join("\n"),
            [
              "**Cari sel kembaran.** Gudang 1 berada di sel (LIFO, dengan pengendali). Bila beralih ke FIFO dan tetap memakai pengendali, ia pindah ke sel (FIFO, dengan pengendali), tempat Gudang 3 berada dengan 2%.",
              "```chain",
              "Gudang 1 sekarang: LIFO + pengendali = 14%@c | (beralih ke FIFO) | Sel kembaran: FIFO + pengendali = 2%@h",
              "```",
            ].join("\n"),
            [
              "**Perhatikan batas kepastian.** Karena Gudang 3 punya palet berongga yang tidak dimiliki Gudang 1, hasilnya tidak dijamin sama persis. Sebagai bukti tambahan, 14% dikurangi efek FIFO 12 sampai 14 poin juga menghasilkan 0 sampai 2%. Maka kata 'mendekati angka Gudang 3' tepat, sedangkan 'sama dengan' tidak.",
            ].join("\n"),
            [
              "**Tulis kalimat pola, lalu saring opsi.** 'Beralih ke FIFO dengan pengendali tetap cenderung menurunkan susut Gudang 1 hingga mendekati 2%.'",
              "```board",
              "title: Status opsi soal #53",
              "head: Status | Alasan singkat",
              "Opsi A:: Dibantah@x | FIFO memotong 12 sampai 14 poin",
              "Opsi B:: Di luar data@n | Kerusakan karung tidak tercatat",
              "Opsi C:: Didukung@h | Sel kembaran: Gudang 3 (2%)",
              "Opsi D:: Dibantah@x | Pengendali tetap berguna pada FIFO",
              "Opsi E:: Di luar data@n | Mutu gabah tidak tercatat",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi C` (Susut mutu beras Gudang 1 berpeluang menyusut tajam mendekati Gudang 3)",
          shortcutNote:
            "Tulis di kertas buram: Gudang 1 = LIFO + pengendali (14%). Ganti LIFO menjadi FIFO, jadi kembarannya FIFO + pengendali, yaitu Gudang 3 (2%).",
        },
      ],
      commonPitfall:
        "Menyimpulkan dari satu sel saja. Soal ini baru terjawab bila Anda membaca dua arah tabel (FIFO lawan LIFO pada kolom yang sama) dan ingat bahwa palet berongga hanya ada di Gudang 3, sehingga kata yang aman adalah 'mendekati', bukan 'sama dengan'.",
      guided: {
        prompt: md(
          "**Soal mini (jenis: prediksi).** Hasil panen (kg per petak): tanpa pupuk dan tanpa irigasi tetes 40, pupuk saja 52, irigasi tetes saja 58, keduanya 71. Petak Anda memakai irigasi tetes saja, lalu menambah pupuk.",
          "```board",
          "title: Sudah dikerjakan: tabel 2 x 2",
          "head: Tanpa pupuk | Dengan pupuk",
          "Tanpa tetes:: 40@n | 52@b",
          "Dengan tetes:: 58@c | ?@h",
          "```",
          "**Giliran Anda:** petak Anda berada di sel mana sekarang dan sel mana setelah menambah pupuk? Berapa prediksi hasil panennya?",
        ),
        reveal: md(
          "Sekarang di sel (dengan tetes, tanpa pupuk) = 58. Setelah menambah pupuk, pindah ke sel (dengan tetes, dengan pupuk), yang pada data bernilai 71.",
          "**Jawaban: prediksi hasil panen mendekati 71 kg per petak.**",
        ),
      },
    },
    {
      stepNumber: "09",
      title: "Contoh 5: Memperkuat Argumen, Menutup Celah Jembatan",
      explanation:
        "Soal **memperkuat** memberi data dan klaim, lalu menanyakan fakta baru yang membuat klaim lebih mungkin benar. Jenis pertanyaan: **penguat**. Teknik: tulis **Premis, Jembatan, Klaim**, lalu pilih fakta yang **menutup celah jembatan**, biasanya dengan pembanding identik atau menyingkirkan penyebab lain.",
      formula:
        "Jenis soal: `Penguat` | Teknik: `Premis, Jembatan, Klaim` | Cek akhir: `Memperkuat, Memperlemah, Tidak relevan`",
      diagram: {
        kind: "argument-strength-map",
        title: "Peta Evaluasi Argumen: Jembatan Penguat dan Pelemah",
        caption: "Uji apakah sebuah fakta memperkuat jembatan, memutusnya, atau tidak menyentuhnya.",
      },
      examples: [
        {
          sourceBadge: "Latihan HOTS 2026 · Memperkuat Argumen",
          timeTargetSec: 45,
          problem:
            "Pemerintah daerah mewajibkan jam belajar malam tanpa gawai di 12 asrama pelajar mulai semester ini. Tiga bulan berselang, nilai rata-rata literasi pelajar asrama naik 14 persen. Pihak pengelola menyimpulkan bahwa pembatasan gawai pada malam hari adalah penyebab langsung lonjakan skor literasi tersebut.\nManakah pernyataan berikut yang PALING MEMPERKUAT simpulan pihak pengelola?",
          options: [
            {
              id: "A",
              text: "Sebagian besar pelajar asrama menyukai suasana belajar malam yang lebih tenang.",
              isCorrect: false,
              trapReason:
                "Tidak relevan. Rasa suka adalah soal kenyamanan, bukan bukti bahwa pembatasan gawai yang menaikkan skor.",
            },
            {
              id: "B",
              text: "Pada periode yang sama, 12 asrama pembanding dengan kurikulum dan tutor identik yang tidak membatasi gawai tidak mengalami kenaikan skor literasi.",
              isCorrect: true,
            },
            {
              id: "C",
              text: "Perpustakaan asrama menambah koleksi buku cetak selama tiga bulan terakhir.",
              isCorrect: false,
              trapReason:
                "Memperlemah. Penambahan buku adalah penyebab lain yang bisa menjelaskan kenaikan skor, sehingga klaim 'penyebab langsung' menjadi kurang pasti.",
            },
            {
              id: "D",
              text: "Angka kelulusan pelajar asrama lima tahun lalu pernah mencapai titik tertinggi nasional.",
              isCorrect: false,
              trapReason:
                "Tidak relevan. Fakta lima tahun lalu berada di luar periode pengukuran dan tidak menguji kebijakan semester ini.",
            },
            {
              id: "E",
              text: "Seluruh pengasuh asrama telah menandatangani pakta integritas pengawasan jam malam.",
              isCorrect: false,
              trapReason:
                "Tidak relevan. Pakta integritas hanya menunjukkan kepatuhan administratif pengasuh, tidak menyingkirkan penyebab lain kenaikan skor.",
            },
          ],
          steps: [
            [
              "**Jenis dan kerangka argumen.** Soal meminta penguat. Tulis tiga kotak: premis (data), jembatan (asumsi), klaim.",
              "```chain",
              "title: Kerangka argumen soal ini",
              "Kebijakan gawai dibatasi, lalu skor naik 14%@a | (jembatan: tidak ada faktor lain) | Pembatasan gawai penyebab langsung@h",
              "```",
            ].join("\n"),
            [
              "**Cari titik lemah jembatan.** Karena data hanya memperlihatkan 'sesudah kebijakan skor naik', kenaikan bisa saja berasal dari faktor lain (kurikulum, tutor, buku, atau waktu itu sendiri). Penguat terbaik adalah fakta yang **menyingkirkan faktor lain tersebut**.",
            ].join("\n"),
            [
              "**Uji tiap opsi** dengan tabel efek.",
              "```board",
              "title: Efek tiap opsi terhadap klaim 'pembatasan gawai penyebab kenaikan'",
              "head: Efek | Alasan singkat",
              "Opsi A:: Tidak relevan@n | Kenyamanan, bukan sebab",
              "Opsi B:: Memperkuat@h | Pembanding identik tanpa pembatasan tidak naik",
              "Opsi C:: Memperlemah@x | Penyebab lain: buku baru",
              "Opsi D:: Tidak relevan@n | Di luar periode pengukuran",
              "Opsi E:: Tidak relevan@n | Kepatuhan administratif",
              "```",
            ].join("\n"),
            [
              "**Mengapa B yang terkuat.** Karena asrama pembanding sama dalam kurikulum dan tutor, tidak membatasi gawai, dan skornya tidak naik, hanya pembatasan gawai yang berbeda di antara kedua kelompok. Itu menutup jembatan 'tidak ada faktor lain'.",
              "```board",
              "title: Dua kelompok yang hanya beda satu hal",
              "head: Kurikulum dan tutor | Pembatasan gawai | Skor literasi",
              "12 asrama kebijakan:: Sama@n | Ya@b | Naik 14%@h",
              "12 asrama pembanding:: Sama@n | Tidak@n | Tidak naik@x",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi B` (Asrama pembanding identik tanpa pembatasan gawai tidak naik skornya)",
          shortcutNote:
            "Pembanding yang identik kecuali satu faktor adalah penguat sebab-akibat nomor satu. Cari opsi yang menyebut 'sama' dan 'tidak berubah'.",
        },
      ],
      commonPitfall:
        "Memilih opsi yang bernada positif terhadap kebijakan (opsi A dan E) padahal tidak menyentuh pertanyaan sebab-akibat.",
      guided: {
        prompt: md(
          "**Soal mini (jenis: penguat).** Klaim: 'Kampanye hemat listrik menurunkan tagihan kantor sebesar 12 persen.' Tiga fakta baru: (a) kantor pembanding yang sama persis tetapi tanpa kampanye tagihannya tidak turun; (b) karyawan merasa kampanye menyenangkan; (c) pada bulan yang sama tarif listrik turun 12 persen.",
          "```chain",
          "title: Sudah dikerjakan: kerangka argumen",
          "Kampanye, lalu tagihan turun 12%@a | (jembatan: tidak ada faktor lain) | Kampanye penyebabnya@h",
          "```",
          "**Giliran Anda:** nilai ketiga fakta itu: memperkuat, memperlemah, atau tidak relevan?",
        ),
        reveal: md(
          "```board",
          "head: Efek | Alasan singkat",
          "Fakta (a):: Memperkuat@h | Pembanding identik tidak turun",
          "Fakta (b):: Tidak relevan@n | Perasaan, bukan sebab tagihan",
          "Fakta (c):: Memperlemah@x | Tarif turun adalah penyebab lain",
          "```",
          "**Jawaban: (a) memperkuat, (b) tidak relevan, (c) memperlemah.**",
        ),
      },
    },
    {
      stepNumber: "10",
      title: "Contoh 6: Memperlemah Argumen, Memutus Jembatan",
      explanation:
        "Soal **memperlemah** memakai kerangka yang sama, tetapi tugasnya terbalik: temukan fakta yang **memutus jembatan**. Jenis pertanyaan: **pelemah**. Teknik: terima data apa adanya, lalu cari celah paling mudah diserang: **sampel bias**, **penyebab lain**, atau **arah sebab-akibat terbalik**.",
      formula:
        "Jenis soal: `Pelemah` | Teknik: `Serang jembatan, bukan angka` | Cek akhir: `Memperkuat, Memperlemah, Tidak relevan`",
      examples: [
        {
          sourceBadge: "Latihan HOTS 2026 · Memperlemah Argumen",
          timeTargetSec: 45,
          problem:
            "Survei kepuasan daring yang disebarkan melalui tautan aplikasi pajak daerah mencatat 88 persen responden menyatakan puas atas kecepatan layanan digital. Kepala dinas menyimpulkan bahwa mayoritas seluruh wajib pajak di wilayah tersebut tidak mengalami hambatan teknis dalam melapor pajak secara daring.\nPernyataan manakah yang PALING MEMPERLEMAH simpulan kepala dinas?",
          options: [
            {
              id: "A",
              text: "Aplikasi pajak daerah telah meraih penghargaan inovasi pelayanan publik tingkat provinsi.",
              isCorrect: false,
              trapReason:
                "Tidak melemahkan. Penghargaan searah dengan klaim 'layanan baik' dan tidak menguji apakah responden mewakili seluruh wajib pajak.",
            },
            {
              id: "B",
              text: "Tautan survei hanya muncul otomatis setelah pengguna berhasil menuntaskan transaksi daring tanpa error, sehingga warga yang gagal login atau terhambat jaringan tidak tercakup.",
              isCorrect: true,
            },
            {
              id: "C",
              text: "Sekitar 12 persen responden aplikasi menyampaikan saran penambahan fitur cetak ulang bukti bayar.",
              isCorrect: false,
              trapReason:
                "Tidak relevan. Saran fitur dari responden tidak menunjukkan bahwa responden tidak mewakili seluruh wajib pajak.",
            },
            {
              id: "D",
              text: "Petugas loket fisik tetap melayani wajib pajak lansia setiap hari kerja hingga pukul 15.00.",
              isCorrect: false,
              trapReason:
                "Tidak relevan. Layanan loket fisik tidak menyentuh pertanyaan apakah wajib pajak mengalami hambatan saat melapor daring.",
            },
            {
              id: "E",
              text: "Anggaran pemeliharaan server aplikasi pajak tahun ini naik sebesar 10 persen.",
              isCorrect: false,
              trapReason:
                "Tidak relevan. Anggaran server tidak menunjukkan bias responden maupun ada atau tidaknya hambatan teknis.",
            },
          ],
          steps: [
            [
              "**Jenis dan kerangka argumen.** Soal meminta pelemah. Perhatikan lompatan dari 'pengisi survei' ke 'seluruh wajib pajak'.",
              "```chain",
              "title: Kerangka argumen soal ini",
              "88% pengisi survei daring puas@a | (jembatan: pengisi mewakili semua wajib pajak) | Mayoritas semua wajib pajak bebas hambatan@h",
              "```",
            ].join("\n"),
            [
              "**Cari titik lemah jembatan.** Karena survei hanya sampai ke orang yang berhasil memakai aplikasi, ada kemungkinan sampel bias. Pelemah terbaik adalah fakta yang **menunjukkan responden bukan cerminan seluruh wajib pajak**. Fakta soal (88%) tidak dibantah.",
              "```chain",
              "Wajib pajak yang gagal login@x | (tidak pernah melihat survei) | Tidak tercatat di 88%@n",
              "```",
            ].join("\n"),
            [
              "**Uji tiap opsi** dengan tabel efek.",
              "```board",
              "title: Efek tiap opsi terhadap klaim 'mayoritas seluruh wajib pajak bebas hambatan'",
              "head: Efek | Alasan singkat",
              "Opsi A:: Tidak relevan@n | Reputasi, bukan keterwakilan sampel",
              "Opsi B:: Memperlemah@h | Sampel hanya yang sukses transaksi",
              "Opsi C:: Tidak relevan@n | Saran fitur tidak menyangkut sampel",
              "Opsi D:: Tidak relevan@n | Layanan loket, bukan hambatan daring",
              "Opsi E:: Tidak relevan@n | Anggaran, bukan keterwakilan",
              "```",
            ].join("\n"),
            [
              "**Mengapa B memutus jembatan.** Karena yang melihat survei hanya mereka yang sukses bertransaksi, jawaban 'puas' sudah hampir pasti. Angka 88% tidak lagi bisa dibaca sebagai gambaran seluruh wajib pajak, termasuk yang terhambat.",
            ].join("\n"),
          ],
          answer: "`Opsi B` (Survei hanya menjangkau pengguna yang sukses transaksi tanpa kendala teknis)",
          shortcutNote:
            "Pelemah paling telak menyerang jembatan 'sampel mewakili populasi'. Cari opsi yang menjelaskan siapa saja yang tidak tercakup dalam sampel.",
        },
      ],
      commonPitfall:
        "Mencari opsi yang membantah angka 88%. Fakta soal dianggap benar, yang diuji adalah sah tidaknya lompatan dari sampel ke seluruh wajib pajak.",
      guided: {
        prompt: md(
          "**Soal mini (jenis: pelemah).** Klaim: 'Kota Y aman karena jumlah laporan kejahatan di kantor polisi sangat rendah.' Fakta baru: 'Sebagian besar warga Kota Y tidak melapor karena hanya ada satu kantor polisi dan letaknya jauh.'",
          "```chain",
          "title: Sudah dikerjakan: kerangka argumen",
          "Laporan kejahatan rendah@a | (jembatan: laporan mencerminkan kejadian) | Kota Y aman@h",
          "```",
          "**Giliran Anda:** apakah fakta baru memperkuat, memperlemah, atau tidak relevan? Bagian jembatan mana yang terkena?",
        ),
        reveal: md(
          "Fakta baru menunjukkan bahwa jumlah laporan rendah bisa karena warga enggan melapor, bukan karena kejahatannya sedikit. Jembatan 'laporan mencerminkan kejadian' terputus.",
          "```chain",
          "Warga enggan melapor@x | (memutus jembatan) | Laporan rendah belum berarti aman@h",
          "```",
          "**Jawaban: memperlemah.**",
        ),
      },
    },
  ],
  strategyLadder: {
    basicLabel: "Cara Membaca Linear",
    basic:
      "Baca paragraf atau tabel berkali-kali, lalu pilih opsi yang terasa paling nyambung. Lambat dan mudah terpikat opsi yang sedap dibaca.",
    standardLabel: "Metode 5 Langkah",
    standard:
      "Jenis, petakan, banding, tulis pola, saring. Soal data: bandingkan pasangan satu faktor atau kelompok tinggi lawan rendah. Soal argumen: uraikan Premis, Jembatan, Klaim.",
    shortcutLabel: "Trik 25 Detik",
    shortcut:
      "Soal data: coret kata mutlak dan hal di luar data, lalu cocokkan sisanya dengan selisih terbesar. Soal argumen: cari pembanding identik (penguat) atau penjelasan siapa yang tidak tercakup atau penyebab lain (pelemah). Dipakai setelah metode dikuasai.",
    analysis:
      "Menulis kalimat pola lebih dulu mengubah lima opsi yang terdengar sama menjadi lima pernyataan yang tinggal dicocokkan. Inilah yang menghemat waktu.",
  },
  decisionTree: [
    {
      step: "Klasifikasikan Soal",
      question: "Apa kalimat tanya soal ini?",
      branches: [
        {
          condition: "Tabel atau daftar kasus, minta simpulan atau penjelasan",
          outcome: "Pola data",
          rule: "Bandingkan pasangan satu faktor atau kelompok tinggi lawan rendah, lalu tulis kalimat pola.",
        },
        {
          condition: "Kasus ditambah 'jika ... beralih', minta prediksi",
          outcome: "Prediksi",
          rule: "Ubah satu faktor dan cari sel data yang kombinasinya sama.",
        },
        {
          condition: "'Paling memperkuat' atau 'paling memperlemah'",
          outcome: "Evaluasi argumen",
          rule: "Tulis Premis, Jembatan, Klaim. Penguat menutup celah, pelemah memutus jembatan.",
        },
      ],
    },
    {
      step: "Saring Opsi",
      question: "Apakah opsi memuat kata mutlak, hal di luar data, atau bertentangan dengan data?",
      branches: [
        {
          condition: "Memuat 'pasti', 'selalu', '100%' atau hal yang tidak tercatat",
          outcome: "Coret (di luar data atau mutlak)",
          rule: "Sampel hanya mendukung pernyataan terukur seperti 'cenderung'.",
        },
        {
          condition: "Bertentangan dengan salah satu baris data",
          outcome: "Coret (dibantah)",
          rule: "Tunjukkan baris yang membantahnya.",
        },
        {
          condition: "Menyentuh jembatan antara data dan klaim",
          outcome: "Kandidat terkuat",
          rule: "Uji apakah opsi menutup celah (memperkuat) atau memutusnya (memperlemah).",
        },
      ],
    },
  ],
  examBridge: {
    cpnsApplication:
      "Menyiapkan soal penalaran induktif dan evaluasi argumen pada TIU verbal SKD CPNS 2026 dengan satu kerangka kerja yang sama.",
    bumnApplication:
      "Mirip subtes Verbal Critical Reasoning pada TKD dan tes perusahaan BUMN, terutama soal memperkuat dan memperlemah.",
    lpdpScoringImpact:
      "Mendukung subtes critical dan analytical verbal pada TBS LPDP karena menuntut pembacaan data dan penilaian argumen.",
  },
  questions: [
    {
      id: "m31-q1",
      difficulty: "Dasar",
      question:
        "Dari 60 UKM binaan yang menerapkan pembukuan digital, 54 UKM mengalami peningkatan ketepatan waktu laporan keuangan. Simpulan induktif yang paling kuat adalah ...",
      options: [
        "Penerapan pembukuan digital cenderung diikuti peningkatan ketepatan waktu laporan keuangan UKM binaan",
        "Setiap UKM di Indonesia pasti tepat waktu melaporkan keuangan jika memakai pembukuan digital",
        "UKM yang tidak memakai pembukuan digital selalu bangkrut dalam setahun",
        "Omzet seluruh UKM binaan meningkat dua kali lipat setelah memakai pembukuan digital",
      ],
      correctAnswer:
        "Penerapan pembukuan digital cenderung diikuti peningkatan ketepatan waktu laporan keuangan UKM binaan",
      ruleReference: "Generalisasi terukur dan status Didukung",
      explanation: md(
        "54 dari 60 (90 persen) mendukung kecenderungan, tanpa klaim mutlak dan tanpa hal di luar data.",
        "```board",
        "head: Status | Alasan",
        "Opsi 1:: Didukung@h | Kata 'cenderung', cakupan sebatas UKM binaan",
        "Opsi 2:: Dibantah@x | 'Pasti' dan 'setiap UKM di Indonesia' melampaui sampel",
        "Opsi 3:: Di luar data@n | UKM tanpa pembukuan digital tidak diamati",
        "Opsi 4:: Di luar data@n | Omzet tidak tercatat",
        "```",
      ),
    },
    {
      id: "m31-q2",
      difficulty: "Dasar",
      question:
        "Rata-rata nilai tes empat kelas: Kelas 1 tanpa modul dan tanpa tutor 55, Kelas 2 memakai modul saja 62, Kelas 3 memakai tutor saja 70, Kelas 4 memakai modul dan tutor 77. Simpulan induktif yang paling tepat adalah ...",
      options: [
        "Nilai kelas tanpa modul dan tanpa tutor akan turun pada semester depan",
        "Tutor cenderung memberi kenaikan nilai lebih besar daripada modul",
        "Modul cenderung memberi kenaikan nilai lebih besar daripada tutor",
        "Kombinasi modul dan tutor pasti membuat setiap siswa mencapai nilai 77",
      ],
      correctAnswer: "Tutor cenderung memberi kenaikan nilai lebih besar daripada modul",
      ruleReference: "Pasangan satu faktor dan selisih berarah",
      explanation: md(
        "Kelas 1 lawan Kelas 2 beda satu faktor (modul): 55 naik ke 62, +7. Kelas 1 lawan Kelas 3 beda satu faktor (tutor): 55 naik ke 70, +15. Pola yang sama muncul di sisi lain: Kelas 3 ke Kelas 4 (+7 modul) dan Kelas 2 ke Kelas 4 (+15 tutor).",
        "```bars",
        "title: Kenaikan nilai dari kelas dasar (poin)",
        "unit: poin",
        "Modul saja | 7 | n",
        "Tutor saja | 15 | h",
        "```",
        "Opsi 'pasti 77 untuk setiap siswa' memakai kata mutlak atas rata-rata kelas. Opsi 'turun semester depan' di luar data.",
      ),
    },
    {
      id: "m31-q3",
      difficulty: "Menengah",
      question:
        "Puskesmas Mawar menambah 2 loket farmasi sehingga rata-rata waktu tunggu obat turun dari 35 menit menjadi 18 menit. Petugas menyimpulkan bahwa penambahan loket adalah penyebab utama penurunan itu. Fakta yang PALING MEMPERKUAT simpulan tersebut adalah ...",
      options: [
        "Gedung Puskesmas Mawar baru dicat ulang agar pasien merasa lebih nyaman",
        "Sebagian besar pasien Puskesmas Mawar datang antara pukul 08.00 dan 10.00",
        "Pada periode yang sama, Puskesmas Mawar mengganti sistem antrean menjadi nomor digital",
        "Puskesmas Melati dengan jumlah pasien yang sama dan tidak menambah loket tetap memiliki waktu tunggu sekitar 35 menit",
      ],
      correctAnswer:
        "Puskesmas Melati dengan jumlah pasien yang sama dan tidak menambah loket tetap memiliki waktu tunggu sekitar 35 menit",
      ruleReference: "Penguat: pembanding identik",
      explanation: md(
        "Jembatan argumen: 'tidak ada faktor lain yang menurunkan waktu tunggu'. Pembanding identik tanpa penambahan loket yang waktunya tetap menutup jembatan itu.",
        "```board",
        "head: Efek | Alasan",
        "Puskesmas Melati tetap 35 menit:: Memperkuat@h | Pembanding identik tidak berubah",
        "Gedung dicat ulang:: Tidak relevan@n | Kenyamanan, bukan waktu tunggu",
        "Pasien datang pagi:: Tidak relevan@n | Tidak menguji penyebab penurunan",
        "Sistem antrean digital:: Memperlemah@x | Penyebab lain di periode sama",
        "```",
      ),
    },
    {
      id: "m31-q4",
      difficulty: "Menengah",
      question:
        "Kota K menaikkan tarif parkir pusat kota sebesar 50 persen, lalu kunjungan ke mal pusat kota turun 20 persen pada bulan berikutnya. Pemerintah menyimpulkan bahwa kenaikan tarif parkir menyebabkan penurunan kunjungan. Fakta yang PALING MEMPERLEMAH simpulan tersebut adalah ...",
      options: [
        "Tarif parkir di Kota L lebih murah daripada di Kota K",
        "Sebagian besar pengunjung menilai harga makanan di mal tergolong wajar",
        "Pada bulan yang sama, jalan utama menuju pusat kota ditutup karena perbaikan sehingga banyak warga menghindari area itu",
        "Sebagian pengunjung mal datang menggunakan transportasi daring",
      ],
      correctAnswer:
        "Pada bulan yang sama, jalan utama menuju pusat kota ditutup karena perbaikan sehingga banyak warga menghindari area itu",
      ruleReference: "Pelemah: penyebab lain",
      explanation: md(
        "Penutupan jalan adalah penyebab lain yang terjadi bersamaan dan bisa menjelaskan turunnya kunjungan tanpa melibatkan tarif parkir. Jembatan 'tidak ada faktor lain' terputus.",
        "```board",
        "head: Efek | Alasan",
        "Jalan utama ditutup:: Memperlemah@h | Penyebab lain yang bersamaan",
        "Pengunjung memakai daring:: Tidak relevan@n | Tidak menjelaskan penurunan",
        "Tarif Kota L lebih murah:: Tidak relevan@n | Kota lain tidak diamati",
        "Harga makanan wajar:: Tidak relevan@n | Tidak berhubungan dengan parkir",
        "```",
      ),
    },
    {
      id: "m31-q5",
      difficulty: "Lanjutan",
      question:
        "Studi pada 40 SMA menemukan bahwa sekolah yang memiliki kantin sehat rata-rata punya nilai ujian lebih tinggi. Peneliti menyimpulkan bahwa kantin sehat meningkatkan nilai ujian siswa. Pernyataan yang PALING MEMPERLEMAH simpulan itu adalah ...",
      options: [
        "Kantin sehat di 40 sekolah itu pernah mendapat penghargaan dinas kesehatan",
        "Sekolah yang nilainya sudah tinggi lebih mudah mendapat dana komite sehingga sanggup membangun kantin sehat",
        "Harga makanan di kantin sehat sedikit lebih mahal daripada kantin biasa",
        "Sebagian siswa membawa bekal dari rumah",
      ],
      correctAnswer:
        "Sekolah yang nilainya sudah tinggi lebih mudah mendapat dana komite sehingga sanggup membangun kantin sehat",
      ruleReference: "Pelemah: arah sebab-akibat terbalik",
      explanation: md(
        "Klaim: kantin sehat menyebabkan nilai tinggi. Opsi pertama membalik arahnya: nilai tinggi (lewat dana komite) memungkinkan kantin sehat. Bila benar, data yang sama muncul tanpa kantin sehat berpengaruh pada nilai.",
        "```chain",
        "title: Dua arah yang sama-sama cocok dengan data",
        "Kantin sehat@a | (klaim peneliti) | Nilai tinggi@b",
        "Nilai tinggi@b | (arah terbalik) | Dana komite@n | (membangun) | Kantin sehat@a",
        "```",
        "Tiga opsi lain tidak menyentuh arah atau penyebab: harga, bekal, dan penghargaan tidak menjelaskan mengapa kantin sehat dan nilai tinggi muncul bersamaan.",
      ),
    },
  ],
  errorSpottingTasks: [
    {
      id: "m31-e1",
      flawLocation: "Menyimpulkan sebab dari dua hal yang muncul bersamaan",
      flawedWork:
        "Penjualan es krim dan jumlah kasus tenggelam sama-sama naik setiap Juli, lalu disimpulkan bahwa makan es krim menyebabkan tenggelam.",
      correctedWork:
        "Cari faktor perancu Z: cuaca panas dan liburan membuat orang membeli es krim sekaligus berenang. Keduanya muncul bersamaan karena Z, bukan karena yang satu menyebabkan yang lain.",
      reason:
        "Muncul bersamaan (korelasi) belum membuktikan sebab-akibat. Fakta tentang Z adalah cara melemahkan klaim seperti ini.",
    },
    {
      id: "m31-e2",
      flawLocation: "Melemahkan argumen dengan membantah angka premis",
      flawedWork:
        "Soal: 88 persen pengisi survei puas, klaim: seluruh wajib pajak bebas hambatan. Untuk memperlemah, memilih opsi 'sebenarnya hanya 70 persen responden yang puas'.",
      correctedWork:
        "Terima 88 persen apa adanya. Pilih opsi yang menyerang lompatan: misalnya survei hanya menjangkau orang yang berhasil bertransaksi, sehingga tidak mewakili seluruh wajib pajak.",
      reason:
        "Pada soal argumen, fakta di soal dianggap benar. Pelemah menyerang jembatan dari data ke klaim, bukan data itu sendiri.",
    },
  ],
};
