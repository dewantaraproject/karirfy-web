import type { LearningModule } from "../../../types/modules";

const PHASE8_NAME = "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)";

const md = (...lines: string[]) => lines.join("\n");

/**
 * Modul 33 ditulis ulang mengikuti Audit Modul 32 (6 Des 2026): tujuan, kamus mini,
 * kamus frasa, jenis pertanyaan (termasuk cermin), Metode 5 Langkah, empat contoh dengan
 * latihan terbimbing, lalu rangkuman kaidah. Semua susunan diverifikasi dengan
 * enumerasi penuh (scratch/v33.js). Nomor kursi searah jarum jam 1..N, sama dengan
 * diagram interaktif circular-seating (6 kursi).
 */
export const MOD_33: LearningModule = {
  id: "mod-33-skd-tiu-analitis-bundar-kategori",
  moduleNumber: 33,
  phaseNumber: 8,
  phaseName: PHASE8_NAME,
  track: "skd_walkthrough",
  sourceTryoutLabel: "Tryout SKD Paket 1 (#36,#51) + Distribusi & Kategori 2026",
  tone: "c-sapphire",
  title: "TIU · Analitis: Meja Bundar & Distribusi Kategori",
  subtitle:
    "Fokus khusus susunan melingkar (Meja Bundar #36 & #51), pengelompokan tim, serta pemetaan tabel distribusi kategori bersyarat.",
  levelBadge: "Fase 8 · TIU Verbal #4",
  estimatedMinutes: 20,
  linkedExerciseType: "Penalaran Analitis & Data",
  tags: ["skd", "tiu", "analitis", "meja bundar", "distribusi", "kategori", "susunan posisi"],
  mentalModelIntro: md(
    "### Tujuan dan peta modul",
    "Soal analitis kali ini punya dua bentuk. **Meja bundar** (#36, #51) menempatkan orang di kursi melingkar yang **tidak punya ujung kiri atau kanan**. **Distribusi kategori** membagi orang ke kelompok berkuota dengan syarat pasangan, larangan, dan jika-maka.",
    "Dua bentuk itu diselesaikan dengan **satu metode yang sama**: gambar papannya, kunci yang pasti lebih dulu, tandai larangan, isi tempat yang terjepit, lalu uji tiap opsi.",
    "```steps",
    "title: Peta belajar modul ini (ikuti urutannya)",
    "Kamus mini | Kenali istilah sebelum dipakai",
    "Kamus frasa | Kalimat soal menjadi gambar kursi dan kolom",
    "Jenis pertanyaan | Pasti, mungkin, mustahil, dan cermin",
    "Metode 5 Langkah | Satu cara untuk semua soal",
    "4 contoh | Dua meja bundar, dua distribusi kategori",
    "Latihan terbimbing | Anda isi langkah terakhir",
    "Rangkuman | Kaidah utama di akhir",
    "```",
    "Setelah modul ini Anda bisa: **(1)** membaca arah kanan, kiri, dan berhadapan di meja bundar tanpa tertukar, **(2)** membagi orang ke kelompok tanpa melanggar kuota, **(3)** menguji opsi pada semua susunan sah.",
  ),
  goldenRules: [
    "**Gambar papannya dulu.** Meja bundar = kursi 1 sampai N yang melingkar (kursi N menempel kursi 1). Distribusi = kolom kelompok dengan jumlah slot sesuai kuota.",
    "**Berhadapan berarti selisih N dibagi 2.** Meja 6 kursi punya 3 diameter (1 dan 4, 2 dan 5, 3 dan 6). Bila dua diameter sudah terisi dua pasangan, dua orang sisa pasti berhadapan.",
    "**Semua orang menghadap pusat.** Kanan = kursi bernomor satu lebih kecil (berlawanan jarum jam), kiri = satu lebih besar (searah jarum jam).",
    "**Hormati cermin.** Jika soal hanya menyebut berhadapan atau bersebelahan, taruh jangkar di kursi 1 dan pilih satu cermin saja. Jika soal menyebut kiri atau kanan, uji kedua cermin.",
    "**Tandai larangan dengan silang, lalu cari tempat yang tinggal satu kandidat.** Syarat tambahan dalam kalimat tanya dipakai seperti petunjuk biasa.",
    "**Pada kategori, aktifkan pemicu jika-maka lebih dulu dan cek sisa kuota sebelum menaruh pasangan wajib.** Pada `P → Q` dengan sisa satu slot, hanya P yang gugur, Q tetap boleh masuk sendirian.",
  ],
  sections: [
    {
      stepNumber: "01",
      title: "Kamus Mini: Kenali Istilah Sebelum Dipakai",
      explanation: md(
        "Setiap istilah di bawah dipakai persis seperti ini di seluruh modul. Satu konsep hanya punya satu nama.",
        "| Istilah | Artinya | Contoh |",
        "|---|---|---|",
        "| **Meja bundar** | Kursi tersusun melingkar dengan jarak sama. Tidak ada ujung kiri atau kanan. | Meja 6 kursi |",
        "| **Nomor kursi** | Penanda kursi 1 sampai N, naik searah jarum jam. Kursi N menempel kursi 1. | Kursi 6 menempel kursi 1 |",
        "| **Searah dan berlawanan jarum jam** | Arah putaran nomor naik (searah) atau turun (berlawanan). | 1, 2, 3 adalah searah |",
        "| **Menghadap pusat** | Semua orang duduk menghadap tengah meja, jadi kanan dan kiri dihitung dari sudut pandang orang yang duduk. | Kursi 1 menghadap ke bawah, kursi 4 menghadap ke atas |",
        "| **Kanan dan kiri** | Kanan = kursi bernomor satu lebih kecil (berlawanan jarum jam). Kiri = satu lebih besar (searah). | Orang di kursi 1: kanan kursi 6, kiri kursi 2 |",
        "| **Bersebelahan** | Selisih nomor 1, termasuk pasangan kursi N dan kursi 1. | Kursi 6 dan kursi 1 |",
        "| **Berhadapan** | Selisih nomor N dibagi 2 (meja berkursi genap). | Meja 6 kursi: 2 dan 5. Meja 8 kursi: 3 dan 7 |",
        "| **Diameter** | Garis yang menghubungkan dua kursi berhadapan. Meja 6 kursi punya 3 diameter. | 1 dan 4, 2 dan 5, 3 dan 6 |",
        "| **Jangkar** | Orang yang ditaruh lebih dulu di kursi 1 untuk mengunci putaran meja. | Hana di kursi 1 |",
        "| **Cermin** | Susunan yang sama tetapi kiri dan kanan bertukar. Pernyataan berhadapan dan bersebelahan tetap benar di cermin, pernyataan kiri dan kanan tidak. | Kursi 1 sampai 6 diisi A B C D E F, cermin A F E D C B |",
        "| **Kategori dan kuota** | Kategori = kelompok tujuan (Unit A, Tim 1). Kuota = jumlah anggota yang harus ada di kelompok itu. | Unit A kuota 3 |",
        "| **Pasangan wajib dan larangan** | Pasangan wajib = dua orang harus satu kelompok. Larangan = dua orang tidak boleh satu kelompok atau tidak boleh bersebelahan. | Fajar dan Gita wajib satu unit |",
        "| **Syarat jika-maka dan pemicu** | `P → Q`: bila P benar maka Q benar, tetapi Q boleh benar tanpa P. Pemicu = fakta yang menyatakan P benar. | Jika Intan di Unit A maka Jaka di Unit B |",
        "| **Kandidat** | Orang yang masih boleh mengisi sebuah kursi atau slot. | Kandidat kursi 3: Putri atau Malik |",
        "| **Susunan sah** | Penempatan lengkap yang memenuhi semua petunjuk. | Urutan 1 sampai 6 yang tidak melanggar apa pun |",
        "```chain",
        "title: Nomor kursi meja 6 kursi melingkar: setelah 6 kembali ke 1",
        "1@a | (searah) | 2@b | (searah) | 3@b | (searah) | 4@b | (searah) | 5@b | (searah) | 6@b | (kembali ke) | 1@a",
        "```",
        "```board",
        "title: Tiga diameter meja 6 kursi: pasangan yang berhadapan",
        "head: Diameter 1 | Diameter 2 | Diameter 3",
        "Pasangan kursi:: 1 dan 4@a | 2 dan 5@b | 3 dan 6@c",
        "note: Selisih tiap pasangan 3, sama dengan 6 dibagi 2. Pada meja 8 kursi selisihnya 4.",
        "```",
      ),
      commonPitfall:
        "Menyamakan 'bersebelahan' dengan 'selisih nomor 1' saja. Kursi 6 dan kursi 1 juga bersebelahan karena meja melingkar.",
    },
    {
      stepNumber: "02",
      title: "Kamus Frasa: Dari Kalimat Soal ke Gambar Kursi dan Kolom",
      explanation: md(
        "Setiap kalimat petunjuk punya satu bentuk gambar. Hafalkan pasangannya, lalu tiap petunjuk cukup ditulis sebagai **satu baris**. Klik kursi pada diagram di bawah tabel untuk melihat siapa di kanan, kiri, dan berhadapan.",
        "| Kalimat di soal | Gambar | Catatan |",
        "|---|---|---|",
        "| X berhadapan dengan Y | Kursi X dan Y selisih N/2 | Satu diameter |",
        "| X bersebelahan dengan Y | Selisih 1 | Boleh di kiri atau kanan |",
        "| X di sebelah kanan Y | Kursi X = kursi Y dikurangi 1 | Dihitung menghadap pusat |",
        "| X di sebelah kiri Y | Kursi X = kursi Y ditambah 1 | Dihitung menghadap pusat |",
        "| X tidak bersebelahan dengan Y | Selisih bukan 1 | Larangan, periksa belakangan |",
        "| Di antara X dan Y ada tepat satu orang | Selisih 2 | Satu kursi di antara |",
        "| X dan Y satu kelompok | Pasangan wajib | Gambar sebagai blok `[X Y]` |",
        "| X dan Y tidak satu kelompok | Larangan | Tandai silang di kolom yang sama |",
        "| Jika X di Kelompok 1 maka Y di Kelompok 2 | `X → Y` | Aktif hanya bila pemicunya ada |",
        "| X hanya dipilih apabila Y dipilih | `X → Y` | Syarat wajib di kanan |",
        "| Dipilih tepat k dari n orang | Kuota k | Hitung sisa slot terus-menerus |",
        "```board",
        "title: Kanan dan kiri di meja 6 kursi (menghadap pusat)",
        "head: Kanan | Orang | Kiri",
        "Orang di kursi 1:: Kursi 6@b | Kursi 1@a | Kursi 2@b",
        "Orang di kursi 4:: Kursi 3@b | Kursi 4@a | Kursi 5@b",
        "Orang di kursi 6:: Kursi 5@b | Kursi 6@a | Kursi 1@b",
        "note: Kanan selalu kursi dengan nomor satu lebih kecil (kursi 1 melingkar ke kursi 6). Kiri selalu satu lebih besar.",
        "```",
      ),
      diagram: {
        kind: "circular-seating",
        title: "Simulator Meja Bundar 6 Kursi dan Arah Kiri-Kanan",
        caption: "Klik kursi 1 sampai 6 untuk melihat siapa di kanan, kiri, dan tepat berhadapan.",
      },
      commonPitfall:
        "Menentukan kanan dan kiri dari sudut pandang pembaca kertas. Bayangkan Anda duduk di kursi itu menghadap pusat: tangan kanan mengarah ke kursi bernomor lebih kecil.",
    },
    {
      stepNumber: "03",
      title: "Jenis Pertanyaan dan Cermin: Pasti, Mungkin, Mustahil",
      explanation: md(
        "Setelah semua petunjuk dipasang, tersisa satu atau beberapa **susunan sah**. Bayangkan tiap susunan sah sebagai satu 'dunia'. Opsi soal dinilai di semua dunia itu.",
        "| Status | Artinya | Cara uji | Kata kunci soal |",
        "|---|---|---|---|",
        "| **Pasti benar** | Benar di semua susunan sah. | Cek opsi di setiap susunan. Satu saja gagal berarti bukan pasti. | 'pasti benar', 'selalu' |",
        "| **Mungkin benar** | Benar di sebagian susunan. | Cukup temukan satu susunan yang cocok dan satu yang tidak. | 'mungkin', 'dapat terjadi' |",
        "| **Mustahil** | Salah di semua susunan. | Tunjukkan petunjuk yang dilanggar. | 'tidak mungkin', 'pasti salah' |",
        "**Cermin pada meja bundar.** Memutar meja tidak mengubah apa pun, jadi jangkar boleh ditaruh di kursi 1. Memutar arah (cermin) menukar kiri dan kanan. Karena itu soal yang hanya bertanya berhadapan atau bersebelahan **tidak terpengaruh cermin**, sedangkan soal yang menyebut kiri atau kanan harus diuji di **kedua cermin**.",
        "```board",
        "title: Satu susunan dan cerminnya (kursi 1 sampai 6)",
        "head: auto",
        "Susunan:: Hana@a | Irfan@b | Lina@b | Kevin@a | Jeni@b | Mario@b",
        "Cermin:: Hana@a | Mario@b | Jeni@b | Kevin@a | Lina@b | Irfan@b",
        "note: Di kedua baris Irfan berhadapan dengan Jeni. Tetapi Irfan di kiri Hana pada baris pertama dan di kanan Hana pada baris kedua.",
        "```",
        "Pada distribusi kategori, status yang sering ditanya adalah **'pasti terbentuk'**: anggota sebuah kelompok yang sama pada semua pembagian sah.",
      ),
      commonPitfall:
        "Menggambar satu susunan lalu menyimpulkan pernyataan kiri atau kanan 'pasti benar'. Pernyataan kiri dan kanan harus lolos di kedua cermin.",
    },
    {
      stepNumber: "04",
      title: "Metode 5 Langkah: Papan, Jangkar, Tandai, Isi, Uji",
      explanation: md(
        "Empat contoh berikutnya memakai metode yang sama persis, baik untuk meja bundar maupun distribusi kategori. Inilah yang Anda lakukan di ujian.",
        "```steps",
        "title: Metode 5 Langkah (target 45 detik)",
        "Papan | Gambar kursi 1 sampai N melingkar, atau kolom kelompok dengan kuota",
        "Jangkar | Kunci pasangan berhadapan atau pasangan wajib satu kelompok",
        "Tandai | Silang larangan, aktifkan jika-maka bila pemicunya sudah ada",
        "Isi | Cari kursi atau slot yang tinggal satu kandidat, hitung sisa kuota",
        "Uji | Tulis semua susunan sah lalu nilai tiap opsi",
        "```",
        "| Langkah | Apa yang dilakukan | Pertanyaan pemandu |",
        "|---|---|---|",
        "| 1. Papan | Tulis legenda 3 huruf. Meja bundar: gambar kursi 1 sampai N. Kategori: kolom kelompok berisi slot sesuai kuota. | Berapa kursi atau slot? |",
        "| 2. Jangkar | Meja: pasangan berhadapan mengisi diameter, taruh satu orang di kursi 1. Kategori: pasangan wajib dianggap satu blok. | Mana petunjuk yang paling mengunci? |",
        "| 3. Tandai | Beri silang pada kursi atau slot yang dilarang. Aktifkan syarat jika-maka bila pemicunya sudah ada di soal. | Siapa dilarang di mana? |",
        "| 4. Isi | Cari tempat yang tinggal satu kandidat. Hitung sisa kuota sebelum menaruh pasangan wajib. | Siapa yang terpaksa mengisi tempat ini? |",
        "| 5. Uji | Tulis semua susunan sah (dan cerminnya bila perlu), lalu beri status tiap opsi. | Opsi mana yang lolos di semua susunan? |",
        "```bars",
        "title: Anggaran waktu usulan (detik), total 45",
        "unit: dtk",
        "Papan dan baca soal | 10 | b",
        "Jangkar dan tandai | 15 | b",
        "Isi dan hitung | 12 | a",
        "Uji opsi | 8 | h",
        "note: Usulan awal, sesuaikan dengan kecepatan Anda. Trik Cepat di tiap contoh boleh dipakai setelah metodenya dikuasai, bukan sebagai pengganti penjelasan.",
        "```",
      ),
      commonPitfall:
        "Langsung mencoba menaruh nama satu per satu tanpa menandai larangan. Papan kemungkinan dengan silang menghemat waktu karena kursi atau slot yang tinggal satu kandidat langsung terlihat.",
    },
    {
      stepNumber: "05",
      title: "Contoh 1: Meja Bundar dan Tiga Diameter (#36)",
      explanation:
        "Enam dokter di meja 6 kursi. Jenis pertanyaan: **pasti benar, terlepas dari arah putaran kursi**. Karena semua opsi hanya membicarakan berhadapan dan bersebelahan, cermin tidak berpengaruh. Teknik: **isi diameter dengan pasangan berhadapan**, lalu sisanya terbaca sendiri.",
      formula:
        "Jenis soal: `Pasti benar` | Teknik: `Isi diameter` | Cek akhir: `Susunan dan cermin`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #36",
          timeTargetSec: 45,
          problem:
            "Enam dokter jaga, yakni Hana, Irfan, Jeni, Kevin, Lina, dan Mario, duduk mengelilingi sebuah meja bundar berkapasitas 6 kursi berjarak sama dengan ketentuan:\n(1) Hana duduk berhadapan langsung dengan Kevin.\n(2) Irfan duduk tepat di sebelah Hana.\n(3) Lina duduk berhadapan langsung dengan Mario.\n(4) Jeni tidak duduk di sebelah Lina maupun di sebelah Hana.\nPernyataan yang pasti benar (terlepas dari arah putaran kursi) adalah ...",
          options: [
            {
              id: "A",
              text: "Jeni duduk berhadapan langsung dengan Lina di meja bundar.",
              isCorrect: false,
              trapReason:
                "Mustahil. Berhadapan dengan Lina adalah Mario (petunjuk 3), sedangkan Jeni berhadapan dengan Irfan pada semua susunan sah.",
            },
            {
              id: "B",
              text: "Irfan duduk berhadapan langsung dengan Mario di meja itu.",
              isCorrect: false,
              trapReason:
                "Mustahil. Mario sudah berhadapan dengan Lina, jadi satu kursi hanya punya satu lawan hadap. Lawan hadap Irfan adalah Jeni.",
            },
            {
              id: "C",
              text: "Kevin duduk tepat di sebelah Irfan dan berhadapan Mario.",
              isCorrect: false,
              trapReason:
                "Mustahil. Kevin berhadapan dengan Hana dan bertetangga dengan Lina dan Jeni, bukan dengan Irfan. Opsi ini memuat dua klaim, dan klaim pertama sudah salah.",
            },
            {
              id: "D",
              text: "Irfan duduk berhadapan langsung dengan Jeni di meja itu.",
              isCorrect: true,
            },
            {
              id: "E",
              text: "Hana duduk tepat di sebelah Lina dan berhadapan Jeni.",
              isCorrect: false,
              trapReason:
                "Mustahil. Hana bertetangga dengan Irfan dan Mario, bukan dengan Lina, dan lawan hadapnya Kevin. Opsi ini memuat dua klaim yang sama-sama salah.",
            },
          ],
          steps: [
            [
              "**Papan, legenda, dan jenis soal.** Soal meminta pernyataan pasti benar dan menyebut 'terlepas dari arah putaran', jadi cermin tidak perlu diuji. Kode: `HAN` Hana, `IRF` Irfan, `JEN` Jeni, `KEV` Kevin, `LIN` Lina, `MAR` Mario.",
              "```board",
              "title: Papan kosong meja 6 kursi (nomor searah jarum jam)",
              "head: auto",
              "_ | _ | _ | _ | _ | _",
              "note: Pasangan berhadapan: kursi 1 dan 4, 2 dan 5, 3 dan 6.",
              "```",
            ].join("\n"),
            [
              "**Terjemahkan tiap petunjuk.** Satu petunjuk satu baris. Petunjuk (4) memuat dua larangan, jadi dipecah (4a) dan (4b).",
              "| Petunjuk | Bentuk di meja | Jenis |",
              "|---|---|---|",
              "| (1) Hana berhadapan dengan Kevin | `HAN ↔ KEV` | Mengisi satu diameter |",
              "| (2) Irfan tepat di sebelah Hana | `IRF` bersebelahan `HAN` | Selisih 1 |",
              "| (3) Lina berhadapan dengan Mario | `LIN ↔ MAR` | Mengisi satu diameter |",
              "| (4a) Jeni tidak di sebelah Lina | `JEN` bukan tetangga `LIN` | Larangan |",
              "| (4b) Jeni tidak di sebelah Hana | `JEN` bukan tetangga `HAN` | Larangan |",
            ].join("\n"),
            [
              "**Isi diameter.** Karena meja 6 kursi hanya punya 3 diameter dan petunjuk (1) dan (3) sudah mengisi dua di antaranya, diameter ketiga tersisa untuk dua orang yang belum duduk, yaitu Irfan dan Jeni. Maka `IRF ↔ JEN`: Irfan pasti berhadapan dengan Jeni, tanpa menggambar kursi.",
              "```board",
              "title: Tiga diameter dan penghuninya",
              "head: Diameter 1 | Diameter 2 | Diameter 3",
              "Pasangan:: HAN ↔ KEV@a | LIN ↔ MAR@b | IRF ↔ JEN@h",
              "```",
            ].join("\n"),
            [
              "**Verifikasi dengan kursi.** Taruh `HAN` di kursi 1, jadi `KEV` di kursi 4. Karena `IRF` bersebelahan `HAN`, `IRF` di kursi 2 (atau kursi 6 pada cermin). Maka `JEN` di kursi 5. Kursi 3 dan 6 sisa untuk `LIN` dan `MAR`. Karena kursi 6 bertetangga dengan `JEN` (kursi 5) dan petunjuk (4a) melarang, `LIN` di kursi 3 dan `MAR` di kursi 6.",
              "```board",
              "title: Susunan sah dan cerminnya",
              "head: auto",
              "Susunan:: HAN@a | IRF@h | LIN@b | KEV@a | JEN@h | MAR@b",
              "Cermin:: HAN@a | MAR@b | JEN@h | KEV@a | LIN@b | IRF@h",
              "note: Hanya dua susunan sah, saling cermin. Di keduanya IRF dan JEN berhadapan (kotak tebal).",
              "```",
            ].join("\n"),
            [
              "**Uji tiap opsi** di kedua susunan.",
              "```board",
              "title: Status opsi soal #36",
              "head: Susunan | Cermin | Status",
              "Opsi A:: ✗@x | ✗@x | Mustahil@n",
              "Opsi B:: ✗@x | ✗@x | Mustahil@n",
              "Opsi C:: ✗@x | ✗@x | Mustahil@n",
              "Opsi D:: ✓@b | ✓@b | Pasti@h",
              "Opsi E:: ✗@x | ✗@x | Mustahil@n",
              "note: Pertanyaannya 'pasti benar', jadi hanya opsi D yang lolos di kedua susunan.",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi D` (Irfan duduk berhadapan langsung dengan Jeni)",
          shortcutNote:
            "Dua diameter sudah terisi (Hana dan Kevin, Lina dan Mario), sehingga dua orang tersisa, Irfan dan Jeni, otomatis mengisi diameter ketiga dan berhadapan.",
        },
      ],
      commonPitfall:
        "Opsi C dan E memuat dua klaim sekaligus (bersebelahan dan berhadapan). Satu klaim salah sudah menggugurkan seluruh opsi, jadi periksa klaim pertamanya lebih dulu.",
      guided: {
        prompt: md(
          "**Soal mini (jenis: pasti benar).** Meja bundar 6 kursi, enam orang: Ani, Budi, Cici, Dedi, Eka, Fani. (1) Ani berhadapan dengan Budi. (2) Cici berhadapan dengan Dedi. (3) Eka duduk di sebelah Ani.",
          "```board",
          "title: Sudah dikerjakan: dua diameter terisi",
          "head: Diameter 1 | Diameter 2 | Diameter 3",
          "Pasangan:: ANI ↔ BUD@a | CIC ↔ DED@b | ? ↔ ?@c",
          "```",
          "**Giliran Anda:** siapa dua orang yang mengisi diameter ketiga, dan siapa yang berhadapan dengan Eka?",
        ),
        reveal: md(
          "Orang yang belum duduk adalah Eka dan Fani, jadi diameter ketiga berisi `EKA ↔ FAN`.",
          "```board",
          "head: Diameter 1 | Diameter 2 | Diameter 3",
          "Pasangan:: ANI ↔ BUD@a | CIC ↔ DED@b | EKA ↔ FAN@h",
          "```",
          "**Jawaban: Fani berhadapan dengan Eka.** Petunjuk (3) tidak diperlukan untuk jawaban ini.",
        ),
      },
    },
    {
      stepNumber: "06",
      title: "Contoh 2: Meja Bundar dengan Larangan dan Syarat Tambahan (#51)",
      explanation:
        "Enam delegasi di meja 6 kursi dengan empat petunjuk **dan satu syarat tambahan dari kalimat tanya** ('Apabila Omar bersebelahan dengan Malik'). Jenis pertanyaan: **pasti benar**. Teknik: **jangkar, papan larangan dengan silang, lalu syarat tambahan sebagai penentu akhir**.",
      formula:
        "Jenis soal: `Pasti benar` | Teknik: `Jangkar + papan larangan` | Cek akhir: `Syarat tambahan dipakai`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #51",
          timeTargetSec: 50,
          problem:
            "Enam delegasi rapat daerah, yakni Kamil, Laila, Malik, Nisa, Omar, dan Putri, duduk melingkar pada enam kursi berjarak sama saling berhadapan.\n(1) Kamil duduk tepat berhadapan dengan Nisa.\n(2) Laila duduk bersebelahan dengan Kamil, tetapi tidak bersebelahan dengan Malik.\n(3) Putri duduk bersebelahan dengan Nisa.\n(4) Omar tidak duduk berhadapan dengan Laila.\nApabila Omar duduk bersebelahan dengan Malik, pernyataan manakah yang PASTI BENAR?",
          options: [
            {
              id: "A",
              text: "Malik duduk berhadapan dengan Putri dan bersebelahan dengan Nisa.",
              isCorrect: false,
              trapReason:
                "Mustahil. Pada susunan akhir Malik berhadapan dengan Laila, bukan Putri. Klaim kedua (bersebelahan dengan Nisa) benar, tetapi klaim pertama salah.",
            },
            {
              id: "B",
              text: "Omar duduk berhadapan dengan Putri dan bersebelahan dengan Kamil.",
              isCorrect: true,
            },
            {
              id: "C",
              text: "Laila duduk berhadapan dengan Omar dan bersebelahan dengan Putri.",
              isCorrect: false,
              trapReason: "Mustahil. Petunjuk (4) melarang Omar berhadapan dengan Laila.",
            },
            {
              id: "D",
              text: "Malik duduk berhadapan dengan Laila dan bersebelahan dengan Kamil.",
              isCorrect: false,
              trapReason:
                "Mustahil. Malik memang berhadapan dengan Laila, tetapi pada susunan akhir ia bersebelahan dengan Nisa dan Omar, bukan dengan Kamil.",
            },
            {
              id: "E",
              text: "Putri duduk berhadapan dengan Malik dan bersebelahan dengan Laila.",
              isCorrect: false,
              trapReason:
                "Mustahil. Pada susunan akhir Putri berhadapan dengan Omar, bukan Malik. Klaim kedua (bersebelahan dengan Laila) benar, tetapi klaim pertama salah.",
            },
          ],
          steps: [
            [
              "**Papan, legenda, dan jenis soal.** Soal meminta pernyataan pasti benar dan hanya menyangkut berhadapan dan bersebelahan, jadi cermin tidak berpengaruh. Kode: `KAM` Kamil, `LAI` Laila, `MAL` Malik, `NIS` Nisa, `OMA` Omar, `PUT` Putri.",
              "| Petunjuk | Bentuk |",
              "|---|---|",
              "| (1) Kamil berhadapan dengan Nisa | `KAM ↔ NIS` |",
              "| (2a) Laila bersebelahan dengan Kamil | `LAI` tetangga `KAM` |",
              "| (2b) Laila tidak bersebelahan dengan Malik | `MAL` bukan tetangga `LAI` |",
              "| (3) Putri bersebelahan dengan Nisa | `PUT` tetangga `NIS` |",
              "| (4) Omar tidak berhadapan dengan Laila | `OMA` bukan lawan hadap `LAI` |",
              "| (5) Syarat tambahan soal: Omar bersebelahan dengan Malik | `OMA` tetangga `MAL` |",
            ].join("\n"),
            [
              "**Pasang jangkar.** Taruh `KAM` di kursi 1, jadi `NIS` di kursi 4. Karena `LAI` bersebelahan dengan `KAM`, `LAI` di kursi 2 (atau kursi 6 pada cermin, dan semua pernyataan soal sama di kedua cermin). Kursi kosong: 3, 5, 6.",
              "```board",
              "title: Setelah jangkar",
              "head: auto",
              "KAM@a | LAI@b | _ | NIS@a | _ | _",
              "note: Tiga nama tersisa (MAL, OMA, PUT) untuk kursi 3, 5, dan 6.",
              "```",
            ].join("\n"),
            [
              "**Tandai larangan.** Karena kursi 3 bertetangga dengan `LAI` (kursi 2), `MAL` dilarang di kursi 3 (petunjuk 2b). Karena kursi 5 berhadapan dengan `LAI`, `OMA` dilarang di kursi 5 (petunjuk 4). Karena `PUT` harus bertetangga dengan `NIS` (kursi 4), `PUT` hanya boleh di kursi 3 atau 5, bukan kursi 6 (petunjuk 3).",
              "```board",
              "title: Papan larangan: siapa boleh di kursi mana",
              "head: Kursi 3 | Kursi 5 | Kursi 6",
              "MAL:: Dilarang@x | Boleh@b | Boleh@b",
              "OMA:: Boleh@b | Dilarang@x | Boleh@b",
              "PUT:: Boleh@b | Boleh@b | Dilarang@x",
              "```",
            ].join("\n"),
            [
              "**Pakai syarat tambahan (5).** Karena `OMA` harus bertetangga dengan `MAL`, keduanya harus menempati dua kursi berdekatan di antara kursi 3, 5, 6. Satu-satunya pasangan kursi berdekatan di antara tiga kursi itu adalah kursi 5 dan 6 (kursi 3 bertetangga dengan kursi 2 dan 4). Karena `OMA` dilarang di kursi 5, `OMA` di kursi 6 dan `MAL` di kursi 5. Maka `PUT` di kursi 3.",
              "```board",
              "title: Susunan akhir (hanya satu, dan cerminnya)",
              "head: auto",
              "Susunan:: KAM@a | LAI@b | PUT@b | NIS@a | MAL@b | OMA@h",
              "note: Omar (kursi 6) berhadapan dengan Putri (kursi 3) dan bersebelahan dengan Kamil (kursi 1).",
              "```",
            ].join("\n"),
            [
              "**Uji tiap opsi** pada susunan akhir.",
              "```board",
              "title: Status opsi soal #51",
              "head: Klaim 1 | Klaim 2 | Status",
              "Opsi A:: Salah@x | Benar@b | Mustahil@n",
              "Opsi B:: Benar@b | Benar@b | Pasti@h",
              "Opsi C:: Salah@x | Benar@b | Mustahil@n",
              "Opsi D:: Benar@b | Salah@x | Mustahil@n",
              "Opsi E:: Salah@x | Benar@b | Mustahil@n",
              "note: Opsi hanya benar bila kedua klaimnya benar. Hanya opsi B yang lolos.",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi B` (Omar berhadapan dengan Putri dan bersebelahan dengan Kamil)",
          shortcutNote:
            "Cari dua kursi berdekatan untuk Malik dan Omar di antara kursi sisa 3, 5, 6. Hanya kursi 5 dan 6 yang berdekatan, dan Omar tidak boleh di kursi 5, sehingga Malik di 5 dan Omar di 6.",
        },
      ],
      commonPitfall:
        "Melupakan syarat tambahan 'Omar bersebelahan dengan Malik'. Tanpa syarat itu ada dua susunan sah beserta cerminnya (empat seluruhnya), dan opsi B hanya 'mungkin', bukan 'pasti'.",
      guided: {
        prompt: md(
          "**Soal mini (jenis: pasti benar).** Meja bundar 6 kursi, enam orang: Ayu, Bimo, Cika, Dani, Elsa, Farid. (1) Ayu berhadapan dengan Dani. (2) Bimo bersebelahan dengan Ayu. (3) Cika tidak bersebelahan dengan Bimo. (4) Cika bersebelahan dengan Dani.",
          "```board",
          "title: Sudah dikerjakan: jangkar dan papan larangan",
          "head: Kursi 3 | Kursi 5 | Kursi 6",
          "Cika:: Dilarang (dekat Bimo)@x | ?@c | ?@c",
          "```",
          "(Ayu di kursi 1, Dani di kursi 4, Bimo di kursi 2.)",
          "**Giliran Anda:** di kursi mana Cika boleh duduk setelah petunjuk (3) dan (4) dipakai?",
        ),
        reveal: md(
          "Kursi kosong: 3, 5, 6. Petunjuk (3) mencoret kursi 3 (bertetangga dengan Bimo di kursi 2). Petunjuk (4): Cika bertetangga dengan Dani di kursi 4, jadi kursi 3 atau 5. Setelah kursi 3 dicoret, tersisa kursi 5.",
          "```board",
          "head: auto",
          "AYU@a | BIM@b | _ | DAN@a | CIK@h | _",
          "```",
          "**Jawaban: Cika duduk di kursi 5.**",
        ),
      },
    },
    {
      stepNumber: "07",
      title: "Contoh 3: Distribusi ke Dua Unit Berkuota dengan Pemicu Jika-Maka",
      explanation:
        "Enam orang dibagi ke dua unit yang masing-masing berkuota 3. Jenis pertanyaan: **anggota unit yang pasti terbentuk**, setelah sebuah pemicu diberikan. Teknik: **aktifkan jika-maka dari pemicu, lalu cek sisa kuota sebelum menaruh pasangan wajib**.",
      formula:
        "Jenis soal: `Pasti terbentuk` | Teknik: `Pemicu + sisa kuota` | Cek akhir: `Semua pembagian sah`",
      examples: [
        {
          sourceBadge: "Latihan HOTS 2026 · Distribusi Tim dan Divisi",
          timeTargetSec: 45,
          problem:
            "Enam analis kebijakan (Fajar, Gita, Hadi, Intan, Jaka, Kartika) ditugaskan ke tepat dua unit kerja: Unit A (kapasitas 3 orang) dan Unit B (kapasitas 3 orang) dengan syarat:\n(1) Fajar dan Gita wajib berada di unit yang sama.\n(2) Hadi dan Jaka tidak boleh berada dalam satu unit yang sama.\n(3) Jika Intan masuk Unit A, maka Jaka wajib masuk Unit B.\nApabila Intan ditempatkan di Unit A, siapa sajakah seluruh anggota Unit B yang pasti terbentuk?",
          options: [
            {
              id: "A",
              text: "Fajar, Gita, dan Jaka",
              isCorrect: true,
            },
            {
              id: "B",
              text: "Jaka, Kartika, dan Fajar",
              isCorrect: false,
              trapReason:
                "Melanggar petunjuk (1). Fajar di Unit B tetapi Gita tidak, padahal keduanya wajib satu unit.",
            },
            {
              id: "C",
              text: "Fajar, Gita, dan Hadi",
              isCorrect: false,
              trapReason:
                "Melanggar petunjuk (3). Bila Hadi di Unit B bersama Fajar dan Gita, Jaka berada di Unit A bersama Intan, padahal pemicu Intan di Unit A mewajibkan Jaka di Unit B.",
            },
            {
              id: "D",
              text: "Intan, Hadi, dan Jaka",
              isCorrect: false,
              trapReason:
                "Melanggar fakta dan petunjuk (2). Intan sudah ditetapkan di Unit A, dan Hadi tidak boleh sekelompok dengan Jaka.",
            },
            {
              id: "E",
              text: "Hadi, Kartika, dan Gita",
              isCorrect: false,
              trapReason:
                "Melanggar petunjuk (1) dan (3). Gita di Unit B tetapi Fajar di Unit A, dan Jaka berada di Unit A bersama Intan.",
            },
          ],
          steps: [
            [
              "**Papan, legenda, dan jenis soal.** Soal meminta anggota Unit B yang pasti terbentuk setelah Intan di Unit A. Kode: `FAJ` Fajar, `GIT` Gita, `HAD` Hadi, `INT` Intan, `JAK` Jaka, `KAR` Kartika. Tiap unit punya 3 slot.",
              "```board",
              "title: Papan kosong dua unit berkuota 3",
              "head: Unit A | Unit B",
              "Slot 1:: _ | _",
              "Slot 2:: _ | _",
              "Slot 3:: _ | _",
              "```",
              "| Petunjuk | Bentuk |",
              "|---|---|",
              "| (1) Fajar dan Gita satu unit | pasangan wajib `[FAJ GIT]` |",
              "| (2) Hadi dan Jaka tidak satu unit | larangan `HAD` dan `JAK` |",
              "| (3) Jika Intan di A maka Jaka di B | `INT di A → JAK di B` |",
              "| Pemicu soal | `INT` di Unit A |",
            ].join("\n"),
            [
              "**Aktifkan pemicu.** Karena `INT` di Unit A dan petunjuk (3) berbentuk `INT di A → JAK di B`, Ponens memberi `JAK` di Unit B.",
              "```board",
              "title: Setelah pemicu",
              "head: Unit A | Unit B",
              "Slot 1:: INT@a | JAK@a",
              "Slot 2:: _ | _",
              "Slot 3:: _ | _",
              "```",
            ].join("\n"),
            [
              "**Terapkan larangan.** Karena `HAD` tidak boleh sekelompok dengan `JAK` (petunjuk 2) dan `JAK` di Unit B, `HAD` di Unit A.",
              "```board",
              "title: Setelah larangan Hadi dan Jaka",
              "head: Unit A | Unit B",
              "Slot 1:: INT@a | JAK@a",
              "Slot 2:: HAD@b | _",
              "Slot 3:: _ | _",
              "```",
            ].join("\n"),
            [
              "**Cek sisa kuota untuk pasangan wajib.** Karena pasangan `[FAJ GIT]` butuh 2 slot di unit yang sama, sedangkan Unit A hanya punya 1 slot sisa dan Unit B punya 2, pasangan itu harus masuk Unit B. Maka `KAR` mengisi slot terakhir Unit A.",
              "```board",
              "title: Pembagian akhir",
              "head: Unit A | Unit B",
              "Slot 1:: INT@a | JAK@h",
              "Slot 2:: HAD@b | FAJ@h",
              "Slot 3:: KAR@b | GIT@h",
              "note: Kotak tebal = anggota Unit B yang pasti terbentuk: Jaka, Fajar, Gita.",
              "```",
            ].join("\n"),
            [
              "**Uji semua pembagian sah.** Tanpa pemicu ada tiga pembagian yang memenuhi petunjuk (1) sampai (3). Dengan pemicu 'Intan di Unit A' hanya satu yang tersisa, sehingga unit B-nya pasti.",
              "```board",
              "title: Tiga pembagian sah tanpa pemicu",
              "head: Unit A | Unit B | Intan di A?",
              "Pembagian 1:: HAD INT KAR@b | FAJ GIT JAK@h | Ya@h",
              "Pembagian 2:: FAJ GIT JAK@b | HAD INT KAR@n | Tidak@x",
              "Pembagian 3:: FAJ GIT HAD@b | INT JAK KAR@n | Tidak@x",
              "note: Hanya Pembagian 1 yang memenuhi pemicu. Opsi A sama dengan Unit B di Pembagian 1.",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi A` (Fajar, Gita, dan Jaka)",
          shortcutNote:
            "Pemicu Intan di A menaruh Jaka di B, lalu Hadi terpaksa di A. Unit A tinggal satu slot, sehingga pasangan wajib Fajar dan Gita pasti masuk Unit B.",
        },
      ],
      commonPitfall:
        "Menaruh pasangan wajib (dua orang) di unit yang hanya punya satu slot sisa. Hitung sisa kuota lebih dulu sebelum menempatkan pasangan itu.",
      guided: {
        prompt: md(
          "**Soal mini (jenis: pasti terbentuk).** Enam siswa (Ana, Budi, Cinta, Dodi, Eka, Fitri) dibagi ke Kelompok 1 (3 orang) dan Kelompok 2 (3 orang). (1) Ana dan Budi satu kelompok. (2) Cinta dan Dodi tidak satu kelompok. (3) Jika Eka di Kelompok 1 maka Cinta di Kelompok 2. Diketahui Eka di Kelompok 1.",
          "```board",
          "title: Sudah dikerjakan: pemicu dan larangan",
          "head: Kelompok 1 | Kelompok 2",
          "Slot 1:: EKA@a | CIN@a",
          "Slot 2:: DOD@b | _",
          "Slot 3:: _ | _",
          "```",
          "**Giliran Anda:** pasangan wajib `[ANA BUD]` masuk kelompok mana, dan siapa yang mengisi slot terakhir Kelompok 1?",
        ),
        reveal: md(
          "Kelompok 1 hanya punya 1 slot sisa, sedangkan pasangan `[ANA BUD]` butuh 2 slot, jadi pasangan itu masuk Kelompok 2. Slot terakhir Kelompok 1 diisi Fitri.",
          "```board",
          "head: Kelompok 1 | Kelompok 2",
          "Slot 1:: EKA@a | CIN@a",
          "Slot 2:: DOD@b | ANA@b",
          "Slot 3:: FIT@h | BUD@b",
          "```",
          "**Jawaban: Kelompok 1 berisi Eka, Dodi, Fitri. Kelompok 2 berisi Cinta, Ana, Budi.**",
        ),
      },
    },
    {
      stepNumber: "08",
      title: "Contoh 4: Memilih Tepat 3 dari 5 dengan Dua Syarat Jika-Maka dan Satu Larangan",
      explanation:
        "Panitia berisi tepat 3 dari 5 narasumber dengan dua syarat jika-maka dan satu larangan berpasangan. Jenis pertanyaan: **kombinasi yang pasti terbentuk**, setelah pemicu 'T hadir'. Teknik: **aktifkan jika-maka dari pemicu, hitung sisa slot, lalu uji siapa yang masih boleh masuk**.",
      formula:
        "Jenis soal: `Pasti terbentuk` | Teknik: `Pemicu + sisa slot` | Cek akhir: `Semua panel sah`",
      examples: [
        {
          sourceBadge: "Latihan HOTS 2026 · Kombinasi Kategori Multi-Syarat",
          timeTargetSec: 45,
          problem:
            "Dari 5 calon narasumber (P, Q, R, S, T), akan dipilih tepat 3 orang untuk menjadi panelis dalam satu sesi:\n(1) Jika P dipilih, maka Q harus dipilih.\n(2) R dan S tidak dapat dipilih bersama-sama dalam sesi yang sama.\n(3) T hanya bersedia dipilih apabila S juga ikut dipilih.\nJika panitia memastikan T hadir sebagai salah satu dari 3 panelis, siapakah kombinasi 3 panelis yang PASTI terbentuk?",
          options: [
            {
              id: "A",
              text: "P, Q, dan T",
              isCorrect: false,
              trapReason:
                "Melanggar petunjuk (3). T dipilih tanpa S, padahal T hanya bersedia bila S ikut dipilih.",
            },
            {
              id: "B",
              text: "S, T, dan P",
              isCorrect: false,
              trapReason:
                "Melanggar petunjuk (1). P dipilih tetapi Q tidak, padahal P menarik Q.",
            },
            {
              id: "C",
              text: "S, T, dan Q",
              isCorrect: true,
            },
            {
              id: "D",
              text: "S, T, dan R",
              isCorrect: false,
              trapReason:
                "Melanggar petunjuk (2). R dan S tidak boleh dipilih bersamaan.",
            },
            {
              id: "E",
              text: "Q, R, dan T",
              isCorrect: false,
              trapReason:
                "Melanggar petunjuk (3). T dipilih tanpa S.",
            },
          ],
          steps: [
            [
              "**Papan, legenda, dan jenis soal.** Panel berisi tepat 3 orang dari P, Q, R, S, T. Pemicu soal: `T` terpilih.",
              "| Petunjuk | Bentuk |",
              "|---|---|",
              "| (1) Jika P dipilih maka Q dipilih | `P → Q` |",
              "| (2) R dan S tidak bersama | `R` dan `S` tidak boleh keduanya |",
              "| (3) T hanya jika S dipilih | `T → S` |",
              "```board",
              "title: Papan panel: 3 slot",
              "head: Slot 1 | Slot 2 | Slot 3",
              "Panel:: _ | _ | _",
              "```",
            ].join("\n"),
            [
              "**Aktifkan pemicu.** Karena `T` terpilih dan `T → S`, Ponens memberi `S` terpilih. Dua slot terisi, tersisa 1 slot.",
              "```board",
              "title: Setelah pemicu",
              "head: Slot 1 | Slot 2 | Slot 3",
              "Panel:: T@a | S@a | _",
              "```",
            ].join("\n"),
            [
              "**Terapkan larangan.** Karena `S` terpilih dan R dan S tidak boleh bersama, `R` tidak boleh dipilih. Kandidat slot ketiga tinggal `P` dan `Q`.",
            ].join("\n"),
            [
              "**Cek sisa slot untuk syarat jika-maka.** Karena `P → Q` menarik `Q` bersama `P`, memilih `P` butuh 2 slot, sedangkan sisa slot hanya 1. Maka `P` gugur. `Q` tidak menarik siapa pun, jadi `Q` boleh masuk sendirian dan mengisi slot terakhir.",
              "```board",
              "title: Panel akhir",
              "head: Slot 1 | Slot 2 | Slot 3",
              "Panel:: T@a | S@a | Q@h",
              "```",
            ].join("\n"),
            [
              "**Uji semua panel sah.** Dari 10 kemungkinan panel, hanya tiga yang memenuhi petunjuk (1) sampai (3). Hanya satu yang memuat T.",
              "```board",
              "title: Tiga panel sah dan status pemicunya",
              "head: Isi panel | Memuat T?",
              "Panel 1:: P Q R@b | Tidak@x",
              "Panel 2:: P Q S@b | Tidak@x",
              "Panel 3:: Q S T@h | Ya@h",
              "note: Dengan pemicu T hadir, hanya Panel 3 yang tersisa, sama dengan opsi C.",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi C` (S, T, dan Q)",
          shortcutNote:
            "Jika kuota tinggal satu slot, syarat berantai `P → Q` menutup pintu bagi P (butuh dua slot), sedangkan Q boleh masuk sendirian.",
        },
      ],
      commonPitfall:
        "Mengira `P → Q` berarti Q juga tidak bisa masuk tanpa P. Aturan itu satu arah: P menarik Q, tetapi Q boleh dipilih sendirian, dan itulah satu-satunya jawaban yang sah di soal ini.",
      guided: {
        prompt: md(
          "**Soal mini (jenis: pasti terbentuk).** Dipilih tepat 2 dari 4 orang (Wati, Xena, Yoga, Zaki). (1) Jika Wati dipilih maka Xena dipilih. (2) Yoga dan Zaki tidak boleh dipilih bersamaan. Diketahui Yoga dipilih.",
          "```board",
          "title: Sudah dikerjakan: pemicu dan larangan",
          "head: Slot 1 | Slot 2",
          "Panel:: YOG@a | _",
          "note: Zaki dilarang karena Yoga dipilih. Kandidat slot kedua: Wati atau Xena.",
          "```",
          "**Giliran Anda:** bolehkah Wati mengisi slot kedua? Siapa pasangan Yoga?",
        ),
        reveal: md(
          "Wati menarik Xena sehingga butuh 2 slot, sedangkan sisa slot hanya 1. Wati gugur. Xena tidak menarik siapa pun dan boleh masuk sendirian.",
          "```board",
          "head: Slot 1 | Slot 2",
          "Panel:: YOG@a | XEN@h",
          "```",
          "**Jawaban: panel berisi Yoga dan Xena.**",
        ),
      },
    },
  ],
  strategyLadder: {
    basicLabel: "Cara Mencoba Opsi",
    basic:
      "Cek lima opsi satu per satu terhadap semua petunjuk. Benar tetapi lambat, dan rawan salah kiri-kanan di meja bundar.",
    standardLabel: "Metode 5 Langkah",
    standard:
      "Papan, jangkar, tandai, isi, uji. Meja bundar: isi diameter dan taruh jangkar di kursi 1. Kategori: aktifkan pemicu, cek sisa kuota, lalu uji tiap opsi pada semua susunan sah.",
    shortcutLabel: "Trik 20 Detik",
    shortcut:
      "Meja 6 kursi: dua pasangan berhadapan yang sudah ada membuat dua orang sisa otomatis berhadapan. Kategori: bila sisa slot tinggal satu, pasangan wajib dan pemicu `P → Q` langsung mencoret P. Dipakai setelah metode dikuasai.",
    analysis:
      "Papan dengan silang mengubah soal 'siapa di mana' menjadi daftar kandidat yang menyusut sendiri. Waktu 10 detik untuk papan menghemat membaca ulang petunjuk pada tiap opsi.",
  },
  decisionTree: [
    {
      step: "Pilih Bentuk Papan",
      question: "Apa bentuk masalah pada soal analitis ini?",
      branches: [
        {
          condition: "Meja bundar atau susunan melingkar",
          outcome: "Kursi 1 sampai N melingkar",
          rule: "Berhadapan = selisih N/2. Menghadap pusat: kanan = nomor lebih kecil, kiri = nomor lebih besar.",
        },
        {
          condition: "Pembagian ke kelompok berkuota",
          outcome: "Kolom kelompok dengan slot",
          rule: "Aktifkan pemicu jika-maka, lalu cek sisa kuota sebelum menaruh pasangan wajib.",
        },
        {
          condition: "Urutan lurus atau peringkat",
          outcome: "Pindah ke Modul 32",
          rule: "Papan slot linear dan rantai peringkat dibahas di Modul 32.",
        },
      ],
    },
    {
      step: "Pilih Cara Uji Opsi",
      question: "Apakah pernyataan menyebut kiri atau kanan, dan apa kata kunci pertanyaannya?",
      branches: [
        {
          condition: "Menyebut kiri atau kanan",
          outcome: "Uji di kedua cermin",
          rule: "Kiri dan kanan bertukar di cermin, berhadapan dan bersebelahan tidak.",
        },
        {
          condition: "'Pasti benar' atau 'pasti terbentuk'",
          outcome: "Uji di semua susunan sah",
          rule: "Satu susunan yang gagal berarti bukan pasti.",
        },
        {
          condition: "'Mungkin' atau 'tidak mungkin'",
          outcome: "Cari satu susunan yang cocok, atau tunjukkan petunjuk yang dilanggar",
          rule: "Satu susunan cocok cukup untuk 'mungkin'. Mustahil harus gagal di semua susunan.",
        },
      ],
    },
  ],
  examBridge: {
    cpnsApplication:
      "Menyelesaikan soal meja bundar dan distribusi kategori pada TIU analitis SKD CPNS 2026 dalam sekitar 45 detik per soal.",
    bumnApplication:
      "Dipakai pada subtes penalaran analitis dan alokasi kelompok di TKD BUMN karena bentuk papan dan jenis pertanyaannya sama.",
    lpdpScoringImpact:
      "Mempercepat soal multi-kondisi pada blok analytical reasoning TBS LPDP.",
  },
  questions: [
    {
      id: "m33-q1",
      difficulty: "Dasar",
      question:
        "Pada meja bundar 6 kursi bernomor 1 sampai 6 searah jarum jam dan semua orang menghadap pusat meja, kursi tepat di sebelah kanan orang yang duduk di kursi 1 adalah ...",
      options: ["kursi 4", "kursi 3", "kursi 6", "kursi 2"],
      correctAnswer: "kursi 6",
      ruleReference: "Kanan dan kiri menghadap pusat",
      explanation: md(
        "Menghadap pusat, kanan = kursi bernomor satu lebih kecil. Kursi di bawah nomor 1 adalah kursi 6, karena meja melingkar. Kursi 2 adalah sebelah kirinya.",
        "```board",
        "title: Kanan dan kiri orang di kursi 1",
        "head: Kanan | Orang | Kiri",
        "Orang di kursi 1:: Kursi 6@h | Kursi 1@a | Kursi 2@b",
        "```",
        "Kursi 3 dan kursi 4 bukan tetangga kursi 1.",
      ),
    },
    {
      id: "m33-q2",
      difficulty: "Dasar",
      question:
        "Delapan orang duduk melingkar pada kursi 1 sampai 8 searah jarum jam. Orang di kursi 6 berhadapan langsung dengan orang di kursi ...",
      options: ["kursi 1", "kursi 3", "kursi 4", "kursi 2"],
      correctAnswer: "kursi 2",
      ruleReference: "Berhadapan = selisih N/2",
      explanation: md(
        "Untuk 8 kursi, selisih berhadapan 8 dibagi 2 = 4. Dari kursi 6: 6 + 4 = 10, dikurangi 8 menjadi kursi 2 (melingkar).",
        "```board",
        "title: Empat diameter meja 8 kursi",
        "head: Diameter 1 | Diameter 2 | Diameter 3 | Diameter 4",
        "Pasangan:: 1 dan 5@n | 2 dan 6@h | 3 dan 7@n | 4 dan 8@n",
        "```",
      ),
    },
    {
      id: "m33-q3",
      difficulty: "Menengah",
      question:
        "Enam orang (U, V, W, X, Y, Z) duduk di meja bundar 6 kursi. (1) U berhadapan dengan V. (2) W bersebelahan dengan U. (3) X berhadapan dengan W. Pernyataan yang MUSTAHIL benar adalah ...",
      options: [
        "X bersebelahan dengan V",
        "Z berhadapan dengan V",
        "Y berhadapan dengan Z",
        "Y bersebelahan dengan W",
      ],
      correctAnswer: "Z berhadapan dengan V",
      ruleReference: "Diameter dan status pasti, mungkin, mustahil",
      explanation: md(
        "Dua diameter sudah terisi: U dan V, serta W dan X. Diameter ketiga diisi Y dan Z, jadi Y dan Z pasti berhadapan. Lawan hadap V adalah U, sehingga Z tidak mungkin berhadapan dengan V.",
        "```board",
        "head: Diameter 1 | Diameter 2 | Diameter 3",
        "Pasangan:: U ↔ V@a | W ↔ X@b | Y ↔ Z@h",
        "```",
        "```board",
        "head: Status | Alasan",
        "Z berhadapan V:: Mustahil@x | Lawan hadap V adalah U",
        "Y berhadapan Z:: Pasti@h | Diameter ketiga",
        "Y bersebelahan W:: Mungkin@c | Bergantung tempat Y dan Z di kursi sisa",
        "X bersebelahan V:: Pasti@h | X berhadapan W, W menempel U, V berhadapan U",
        "```",
      ),
    },
    {
      id: "m33-q4",
      difficulty: "Menengah",
      question:
        "Enam peserta (K, L, M, N, O, P) dibagi ke Kelompok 1 (3 orang) dan Kelompok 2 (3 orang). (1) K dan L tidak satu kelompok. (2) M dan N satu kelompok. (3) O satu kelompok dengan K. Jika M berada di Kelompok 1, anggota Kelompok 2 adalah ...",
      options: ["K, O, dan P", "L, O, dan P", "K, L, dan P", "K, O, dan N"],
      correctAnswer: "K, O, dan P",
      ruleReference: "Pemicu, pasangan wajib, dan sisa kuota",
      explanation: md(
        "M di Kelompok 1 membawa N (pasangan wajib), sehingga Kelompok 1 tinggal 1 slot. K dan O sekelompok (pasangan wajib kedua) butuh 2 slot, jadi mereka masuk Kelompok 2. Karena K dan L harus berpisah, L masuk Kelompok 1. Slot terakhir Kelompok 2 diisi P.",
        "```board",
        "head: Kelompok 1 | Kelompok 2",
        "Slot 1:: M@a | K@a",
        "Slot 2:: N@a | O@a",
        "Slot 3:: L@b | P@h",
        "```",
        "Opsi 'L, O, dan P' memisahkan O dari K. Opsi 'K, L, dan P' menyatukan K dan L. Opsi 'K, O, dan N' memisahkan N dari M.",
      ),
    },
    {
      id: "m33-q5",
      difficulty: "Lanjutan",
      question:
        "Dari 5 calon (A, B, C, D, E) dipilih tepat 3 orang menjadi panitia. (1) Jika A dipilih maka B dipilih. (2) C dan D tidak dipilih bersamaan. (3) E dipilih hanya jika D dipilih. Pernyataan yang pasti benar adalah ...",
      options: [
        "D terpilih",
        "A terpilih",
        "E tidak terpilih",
        "B terpilih",
      ],
      correctAnswer: "B terpilih",
      ruleReference: "Semua panel sah dan status pasti",
      explanation: md(
        "Dari 10 panel yang mungkin, hanya tiga yang memenuhi ketiga syarat. B hadir di ketiganya.",
        "```board",
        "title: Tiga panel sah",
        "head: Isi panel | B ada? | D ada? | A ada? | E ada?",
        "Panel 1:: A B C@b | Ya@h | Tidak@x | Ya@b | Tidak@x",
        "Panel 2:: A B D@b | Ya@h | Ya@b | Ya@b | Tidak@x",
        "Panel 3:: B D E@b | Ya@h | Ya@b | Tidak@x | Ya@b",
        "```",
        "B pasti. D tidak ada di Panel 1, A tidak ada di Panel 3, dan E ada di Panel 3, sehingga ketiganya hanya mungkin.",
      ),
    },
  ],
  errorSpottingTasks: [
    {
      id: "m33-e1",
      flawLocation: "Arah kanan di meja bundar",
      flawedWork:
        "Mencari sebelah kanan orang di kursi 6 pada meja 6 kursi dengan bergerak searah jarum jam ke kursi 1.",
      correctedWork:
        "Orang di kursi 6 menghadap pusat, sehingga tangan kanannya mengarah ke kursi bernomor satu lebih kecil, yaitu kursi 5. Kursi 1 adalah sebelah kirinya.",
      reason:
        "Menghadap pusat, kanan = berlawanan jarum jam dan kiri = searah jarum jam. Kursi 1 hanya menjadi tetangga kursi 6 di sisi kiri.",
    },
    {
      id: "m33-e2",
      flawLocation: "Syarat jika-maka dan sisa kuota",
      flawedWork:
        "Sisa 1 slot dan ada syarat `P → Q`, lalu disimpulkan bahwa P dan Q sama-sama tidak bisa dipilih.",
      correctedWork:
        "Hanya P yang gugur karena memilih P menarik Q dan butuh 2 slot. Q tidak menarik siapa pun, jadi Q boleh mengisi 1 slot itu sendirian.",
      reason:
        "Syarat `P → Q` berarah satu: Q boleh benar tanpa P. Menganggap Q juga gugur adalah konvers yang tidak sah.",
    },
  ],
};
