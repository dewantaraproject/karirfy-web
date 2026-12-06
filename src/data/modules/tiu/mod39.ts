import type { LearningModule } from "../../../types/modules";

const PHASE8_NAME = "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)";

/**
 * Modul 39 ditulis ulang mengikuti Audit Modul 32 (6 Des 2026): tujuan, kamus mini,
 * kamus frasa, persen berantai, Metode 5 Langkah, lima contoh (tiga soal cerita,
 * tabel pernyataan, kombinasi optimal), latihan terbimbing, lalu rangkuman kaidah.
 * Semua angka dan kunci diverifikasi dengan skrip Node, termasuk enumerasi penuh
 * kombinasi armada.
 */
export const MOD_39: LearningModule = {
  id: "mod-39-skd-tiu-soal-cerita-tabel-optimal",
  moduleNumber: 39,
  phaseNumber: 8,
  phaseName: PHASE8_NAME,
  track: "skd_walkthrough",
  sourceTryoutLabel: "Tryout SKD Paket 1 (#42,#45,#47) + Tabel Optimal 2026",
  tone: "c-sapphire",
  title: "TIU · Soal Cerita, Tabel Pernyataan & Kombinasi Optimal",
  subtitle:
    "Fokus khusus pemodelan aljabar soal cerita (#42, #45, #47), plus dua format HOTS 2026: Tabel Kombinasi Pernyataan dan Kombinasi Optimal.",
  levelBadge: "Fase 8 · TIU Numerik #6",
  estimatedMinutes: 24,
  linkedExerciseType: "Aljabar",
  tags: ["skd", "tiu", "numerik", "soal cerita", "tabel pernyataan", "kombinasi optimal", "tarif progresif"],
  mentalModelIntro: [
    "### Apa yang dibahas modul ini?",
    "Soal cerita bertabel mengubah cerita tentang uang, luas, atau jumlah menjadi **hitungan bertahap**. Anda tidak perlu rumus baru. Yang diuji adalah kemampuan **menamai yang dicari, menerjemahkan tiap kalimat, lalu menghitung satu langkah dalam satu waktu**.",
    "Modul ini membahas **tiga jenis soal**: persentase dan tarif (#42, #45, #47), tabel pernyataan (menilai klaim dari tabel), dan kombinasi optimal (memilih kombinasi termurah yang memenuhi syarat).",
    "```steps",
    "title: Peta belajar modul ini (ikuti urutannya)",
    "Kamus mini | Variabel, kendala, tujuan, faktor pengali",
    "Kamus frasa | Kalimat soal menjadi rumus",
    "Persen berantai | Kalikan, jangan jumlahkan",
    "Metode 5 Langkah | Satu cara untuk semua soal",
    "5 contoh | Luas, tarif, diskon, tabel, kombinasi",
    "Latihan terbimbing | Anda isi langkah terakhir",
    "Rangkuman | Kaidah utama di akhir",
    "```",
    "Setelah modul ini Anda bisa: **(1)** mengubah perubahan persen beruntun menjadi satu faktor, **(2)** memecah tarif bertingkat per blok, **(3)** membandingkan semua kombinasi yang memenuhi syarat tanpa terjebak unit termurah.",
  ].join("\n"),
  goldenRules: [
    "**Ubah persen beruntun menjadi faktor lalu kalikan:** naik 20% lalu naik 25% adalah `1,20 × 1,25 = 1,50`, bukan 45%.",
    "**Pada tarif bertingkat**, keluarkan biaya tetap dulu, hitung blok yang penuh, lalu bagi sisanya dengan tarif blok terakhir.",
    "**Laba persen dihitung dari total biaya perolehan** (modal ditambah biaya langsung). Diskon bertingkat dikalikan: `0,80 × 0,90 = 0,72`.",
    "**Uji balik jawaban ke soal.** Jawaban yang benar harus mengembalikan angka yang diketahui di soal.",
    "**Pada tabel pernyataan**, hitung kolom turunan (total dan biaya per unit, termasuk ongkir) satu kali, lalu nilai tiap pernyataan benar atau salah.",
    "**Pada kombinasi optimal**, saring syarat, lalu bandingkan total biaya semua kombinasi yang lolos. Unit termurah per kotak dan kapasitas pas bukan jaminan termurah.",
  ],
  sections: [
    {
      stepNumber: "01",
      title: "Kamus Mini: Kenali Istilah Sebelum Dipakai",
      explanation: [
        "Setiap istilah di bawah dipakai persis seperti ini di seluruh modul. Satu konsep hanya punya satu nama.",
        "| Istilah | Artinya | Contoh |",
        "|---|---|---|",
        "| **Variabel** | Besaran yang dicari atau berubah. Beri huruf dan satuan. | `n` = jumlah lembar |",
        "| **Kendala** | Batas yang wajib dipenuhi. | Minimal 220 kotak; tersedia 3 unit |",
        "| **Fungsi tujuan** | Hal yang ingin dibuat paling kecil atau paling besar. | Total biaya paling hemat |",
        "| **Faktor pengali** | Angka pengali yang mewakili perubahan persen. | Naik 20% menjadi `× 1,20` |",
        "| **Persen berantai** | Dua perubahan beruntun; perubahan kedua dihitung dari hasil yang pertama. | `× 1,20` lalu `× 1,25` |",
        "| **Tarif bertingkat** | Tarif berbeda untuk tiap blok jumlah. Disebut juga tarif progresif. | 200 lembar pertama Rp400 |",
        "| **Biaya tetap** | Biaya yang dibayar sekali, tidak bergantung jumlah. | Administrasi Rp12.500 |",
        "| **Harga perolehan** | Modal beli ditambah biaya langsung seperti ongkir. | 1.200.000 + 60.000 |",
        "| **Harga label** | Harga sebelum diskon. | Rp2.187.500 |",
        "| **Diskon bertingkat** | Dua diskon beruntun; diskon kedua dihitung dari harga setelah diskon pertama. | 20% lalu 10% |",
        "| **Kapasitas** | Jumlah yang dapat dimuat atau dilayani satu unit. | Truk 80 kotak |",
        "| **Biaya per unit** | Total biaya dibagi jumlah yang diperoleh, termasuk biaya tambahan. | `2.900.000 : 100 = 29.000` |",
        "| **Memenuhi syarat** | Kombinasi yang lolos semua kendala. | Kapasitas 220 atau lebih |",
        "| **Dikalahkan** | Kombinasi yang lebih mahal tanpa keuntungan yang berarti dibanding kombinasi lain. | Biaya lebih tinggi, kapasitas sama-sama cukup |",
        "```board",
        "title: Tiga hal yang selalu ada pada soal ini",
        "head: Variabel | Kendala | Tujuan",
        "Jumlah lembar n@b | Tagihan Rp247.500@n | Cari n@h",
        "Jumlah truk, van, box@b | Minimal 220 kotak@n | Total biaya terkecil@h",
        "note: Menamai ketiganya di awal membuat langkah berikutnya mekanis.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Menghitung persentase laba dari harga jual, atau menghitung biaya per unit tanpa menambahkan ongkir dan biaya tetap lainnya.",
    },
    {
      stepNumber: "02",
      title: "Kamus Frasa: Dari Kalimat Soal ke Rumus",
      explanation: [
        "Setiap kalimat soal punya satu bentuk rumus. Terjemahkan dulu, baru hitung.",
        "| Kalimat di soal | Terjemahan | Catatan |",
        "|---|---|---|",
        "| Panjang bertambah 20% | `× 1,20` | Naik r% menjadi `1 + r` |",
        "| Harga turun 10% | `× 0,90` | Turun r% menjadi `1 - r` |",
        "| Diskon 20% lalu 10% | `× 0,80 × 0,90 = × 0,72` | Bukan 30% |",
        "| Laba 25% dari total biaya perolehan | harga bersih = `perolehan × 1,25` | Dasarnya modal ditambah ongkir |",
        "| 200 lembar pertama Rp400, 300 berikutnya Rp350, di atas 500 Rp250 | tiga blok: 200, 300, sisa | Tiap tarif hanya untuk blok masing-masing |",
        "| Sudah termasuk biaya administrasi | Kurangi biaya tetap dulu | Biaya tetap tidak ikut tarif blok |",
        "| Minimal 220 kotak | kapasitas total `≥ 220` | Kelebihan boleh, kekurangan tidak |",
        "| Tersedia 3 unit | jumlah unit `≤ 3` | Batas atas jumlah unit |",
        "| Paling hemat | total biaya terkecil | Fungsi tujuan |",
        "| Kombinasi pernyataan yang benar | nilai tiap pernyataan, lalu cocokkan ke opsi | Satu pernyataan salah mencoret semua opsi yang memuatnya |",
        "```board",
        "title: Tarif bertingkat digambar sebagai blok (contoh #45)",
        "head: Blok 1 | Blok 2 | Blok 3",
        "Lembar:: 200 | 300 | sisa",
        "Tarif:: Rp400 | Rp350 | Rp250",
        "note: Blok 1 berlaku untuk lembar 1 sampai 200, blok 2 untuk lembar 201 sampai 500, blok 3 untuk lembar di atas 500.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Membaca diskon 20% lalu 10% sebagai diskon 30%. Diskon kedua dihitung dari harga yang sudah turun, sehingga sisa bayarnya 0,72, bukan 0,70.",
    },
    {
      stepNumber: "03",
      title: "Persen Berantai: Kalikan, Jangan Jumlahkan",
      explanation: [
        "Bila dua perubahan persen terjadi beruntun, perubahan kedua bekerja pada hasil yang pertama, bukan pada angka awal. Karena itu faktor pengalinya **dikalikan**.",
        "```board",
        "title: Empat skenario persen berantai",
        "head: Jika dijumlah (salah) | Dikalikan (benar) | Hasil",
        "Naik 20% lalu naik 25%:: +45% | 1,20 × 1,25 = 1,50 | naik 50%@h",
        "Naik 10% lalu turun 10%:: 0% | 1,10 × 0,90 = 0,99 | turun 1%@h",
        "Naik 20% lalu turun 20%:: 0% | 1,20 × 0,80 = 0,96 | turun 4%@h",
        "Diskon 20% lalu diskon 10%:: 30% | 0,80 × 0,90 = 0,72 | diskon efektif 28%@h",
        "note: Menjumlahkan persen selalu keliru karena dasar perubahan kedua sudah berubah.",
        "```",
        "```bars",
        "title: Sisa bayar dari harga label 100 pada diskon 20% lalu 10%",
        "Dijumlah 30% (salah) | 70 | x",
        "Dikalikan 0,80 × 0,90 (benar) | 72 | h",
        "note: Selisih 2 poin inilah yang membedakan jawaban benar dari jebakan pada soal diskon bertingkat.",
        "```",
        "**Luas dan persen.** Bila panjang naik 20% dan lebar naik 25%, luas naik `1,20 × 1,25 = 1,50`, yaitu 50%. Bukan 45%.",
      ].join("\n"),
      diagram: {
        kind: "percent-chain",
        title: "Rantai Faktor Pengali Persen",
        caption:
          "Diagram interaktif: pilih skenario diskon bertingkat 20% lalu 10%, atau naik 10% lalu turun 10%, dan lihat mengapa hasilnya tidak kembali ke 100%.",
      },
      formula:
        "Faktor gabungan: `F = (1 ± r1) × (1 ± r2)` | `Perubahan akhir = F - 1`",
      contrastive: {
        incorrectApproach: "Menjumlahkan persentase: 20% + 25% = 45%.",
        correctApproach: "Mengalikan faktor: 1,20 × 1,25 = 1,50, yaitu naik 50%.",
        reason: "Perubahan kedua dihitung dari hasil perubahan pertama, jadi faktor-faktornya dikalikan.",
      },
      commonPitfall:
        "Menghitung perubahan persen kedua terhadap angka awal sebelum perubahan pertama.",
    },
    {
      stepNumber: "04",
      title: "Metode 5 Langkah: Namai, Terjemah, Susun, Hitung, Cek",
      explanation: [
        "Lima contoh berikutnya memakai metode yang sama persis. Hafalkan lima langkahnya, karena inilah yang Anda lakukan di ujian.",
        "```steps",
        "title: Metode 5 Langkah (target total 45 detik)",
        "Namai | Beri huruf dan satuan pada yang dicari",
        "Terjemah | Tiap kalimat jadi faktor, blok tarif, atau syarat",
        "Susun | Tentukan urutan: biaya tetap dulu, blok penuh, sisa",
        "Hitung | Satu operasi satu baris",
        "Cek | Uji balik jawaban ke angka di soal",
        "```",
        "| Langkah | Apa yang dilakukan | Pertanyaan pemandu |",
        "|---|---|---|",
        "| 1. Namai | Tulis variabel, kendala, dan tujuan. | Apa yang dicari dan dalam satuan apa? |",
        "| 2. Terjemah | Ubah tiap kalimat memakai kamus frasa. | Satu kalimat satu rumus? |",
        "| 3. Susun | Urutkan: keluarkan biaya tetap, hitung blok penuh, sisakan yang dicari. Pada tabel: saring syarat dulu. | Mana yang harus dihitung lebih dulu? |",
        "| 4. Hitung | Selesaikan, satu operasi per baris. | Apakah faktor persen sudah dikalikan? |",
        "| 5. Cek | Masukkan jawaban ke soal. | Apakah angka yang diketahui kembali muncul? |",
        "```bars",
        "title: Anggaran waktu usulan (detik), total 45",
        "unit: dtk",
        "Namai | 5 | b",
        "Terjemah | 10 | b",
        "Susun | 10 | a",
        "Hitung | 15 | a",
        "Cek | 5 | h",
        "note: Usulan awal. Langkah Cek sering menyelamatkan soal bertarif bertingkat karena hasilnya mudah diuji balik.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Melewatkan langkah Cek. Pada soal tarif dan diskon, jawaban salah biasanya langsung ketahuan ketika dimasukkan kembali ke soal.",
    },
    {
      stepNumber: "05",
      title: "Contoh 1: Perluasan Halaman dengan Persen Berantai (#42)",
      explanation:
        "Soal luas dan biaya. Dua jebakan nyata menunggu: menjumlahkan persen (20% + 25%) dan memakai keliling halaman lama. Alatnya faktor pengali untuk dimensi baru, lalu luas tambahan untuk conblock dan keliling baru untuk kanstin.",
      formula:
        "Jenis soal: `Persen berantai` | Teknik: `Dimensi baru, luas tambahan, keliling baru` | Cek akhir: `Faktor luas 1,5`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #42",
          timeTargetSec: 45,
          problem:
            "Halaman parkir kantor berbentuk persegi panjang berukuran 30 m x 20 m akan diperluas dengan menambah panjang sebesar 20% dan lebar sebesar 25%. Seluruh area tambahan di luar halaman lama dipasang conblock seharga Rp120.000 per m^2, ditambah pemasangan kanstin di sepanjang seluruh keliling luar halaman baru seharga Rp50.000 per meter. Berapakah total biaya pengerjaan tersebut?",
          options: [
            {
              id: "A",
              text: "Rp38.500.000",
              isCorrect: false,
              trapReason:
                "Salah. Muncul bila persen dijumlahkan: 20% + 25% = 45% dari 600 m² = 270 m² (Rp32.400.000), lalu ditambah kanstin Rp6.100.000. Padahal luas naik 50%, yaitu 300 m².",
            },
            {
              id: "B",
              text: "Rp41.000.000",
              isCorrect: false,
              trapReason:
                "Salah. Muncul bila kanstin memakai keliling halaman lama 100 m (Rp5.000.000), bukan keliling halaman baru 122 m.",
            },
            {
              id: "C",
              text: "Rp41.500.000",
              isCorrect: false,
              trapReason:
                "Salah. Muncul bila keliling terhitung 110 m (panjang lama 30 dan lebar baru 25), sehingga kanstin Rp5.500.000, bukan 122 m.",
            },
            { id: "D", text: "Rp42.100.000", isCorrect: true },
            {
              id: "E",
              text: "Rp45.100.000",
              isCorrect: false,
              trapReason:
                "Salah. Rp3.000.000 lebih mahal dari yang benar. Salah satu jalan menuju angka ini: luas tambahan 330 m² (sudut 6 m × 5 m terhitung dua kali) dan keliling 110 m.",
            },
          ],
          steps: [
            [
              "**Namai dan terjemahkan.** Karena yang dicari total biaya, pisahkan dua komponen: conblock untuk **luas tambahan** dan kanstin untuk **keliling halaman baru**.",
              "| Frasa | Terjemahan |",
              "|---|---|",
              "| Panjang bertambah 20% | `p' = 30 × 1,20` |",
              "| Lebar bertambah 25% | `l' = 20 × 1,25` |",
              "| Area tambahan di luar halaman lama | luas baru dikurangi luas lama |",
              "| Kanstin seluruh keliling halaman baru | `2 × (p' + l')` |",
            ].join("\n"),
            [
              "**Hitung dimensi baru.** Karena kenaikan 20% memberi faktor 1,20 dan 25% memberi 1,25, maka panjang baru 36 m dan lebar baru 25 m.",
              "```chain",
              "30 × 1,20@b | (=) | 36 m@h | (dan) | 20 × 1,25@b | (=) | 25 m@h",
              "```",
            ].join("\n"),
            [
              "**Hitung luas tambahan.** Karena area tambahan adalah luas baru dikurangi luas lama, `36 × 25 = 900` dikurangi `30 × 20 = 600` memberi 300 m².",
              "```bars",
              "title: Luas halaman (m²)",
              "unit: m²",
              "Luas lama | 600 | b",
              "Luas baru | 900 | a",
              "Tambahan | 300 | h",
              "note: Faktor luas 1,20 × 1,25 = 1,50, jadi naik 50% dari 600 = 300. Bukan 45%.",
              "```",
            ].join("\n"),
            [
              "**Hitung biaya conblock.** Karena conblock hanya untuk area tambahan, `300 × Rp120.000 = Rp36.000.000`.",
            ].join("\n"),
            [
              "**Hitung biaya kanstin.** Karena kanstin mengelilingi halaman **baru**, keliling = `2 × (36 + 25) = 122 m`, sehingga `122 × Rp50.000 = Rp6.100.000`.",
            ].join("\n"),
            [
              "**Jumlahkan dan cek.** Karena total adalah conblock ditambah kanstin, `36.000.000 + 6.100.000 = Rp42.100.000`.",
              "```bars",
              "title: Komponen biaya (ribu rupiah)",
              "unit: rb",
              "Conblock | 36000 | a",
              "Kanstin | 6100 | b",
              "Total | 42100 | h",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi D` (Rp42.100.000)",
          shortcutNote:
            "`1,2 × 1,25 = 1,5`, jadi luas naik 50% dari 600 = 300 m² (Rp36 juta). Kanstin `122 × 50 rb = Rp6,1 juta`. Total Rp42,1 juta.",
        },
      ],
      commonPitfall:
        "Dua jebakan yang benar-benar muncul sebagai opsi: menjumlahkan persen (45%, jadi opsi A) dan memakai keliling halaman lama (100 m, jadi opsi B).",
      guided: {
        prompt: [
          "**Soal mini (jenis: persen berantai).** Halaman 20 m × 10 m diperluas: panjang bertambah 50% dan lebar bertambah 20%. Area tambahan dipasang paving Rp100.000 per m². Berapa biaya paving?",
          "```chain",
          "20 × 1,50@b | (=) | 30 m@h | (dan) | 10 × 1,20@b | (=) | 12 m@h",
          "```",
          "Sudah dikerjakan: panjang baru 30 m dan lebar baru 12 m. Luas lama `20 × 10 = 200 m²`.",
          "**Giliran Anda:** hitung luas tambahan, lalu biaya paving.",
        ].join("\n"),
        reveal: [
          "Luas baru `30 × 12 = 360`. Luas tambahan `360 - 200 = 160 m²`. Biaya `160 × 100.000 = Rp16.000.000`.",
          "```bars",
          "Luas lama | 200 | b",
          "Luas baru | 360 | a",
          "Tambahan | 160 | h",
          "```",
          "**Jawaban: Rp16.000.000.** Cek faktor luas: `1,5 × 1,2 = 1,8`, naik 80% dari 200 = 160 m².",
        ].join("\n"),
      },
    },
    {
      stepNumber: "06",
      title: "Contoh 2: Tarif Cetak Bertingkat (#45)",
      explanation:
        "Soal tarif bertingkat dengan biaya tetap. Alurnya selalu sama: **keluarkan biaya tetap**, hitung blok yang penuh, lalu bagi sisa uang dengan tarif blok terakhir. Karena hasilnya berupa jumlah lembar, jawaban mudah **diuji balik** dengan menghitung tagihan dari awal.",
      formula:
        "Jenis soal: `Tarif bertingkat` | Teknik: `Biaya tetap dulu, blok penuh, sisa : tarif` | Cek akhir: `Uji balik tagihan`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #45",
          timeTargetSec: 40,
          problem:
            "Suatu unit layanan menerapkan tarif cetak dokumen progresif: 200 lembar pertama dikenai Rp400 per lembar, 300 lembar berikutnya dikenai Rp350 per lembar, dan setiap lembar di atas 500 lembar dikenai Rp250 per lembar. Jika total tagihan seorang pemohon adalah Rp247.500 (sudah termasuk biaya administrasi tetap Rp12.500), berapakah total lembar dokumen yang dicetak pemohon tersebut?",
          options: [
            {
              id: "A",
              text: "650 lembar",
              isCorrect: false,
              trapReason:
                "Salah. Tagihan 650 lembar = 185.000 + 150 × 250 + 12.500 = Rp235.000, kurang Rp12.500 dari Rp247.500.",
            },
            {
              id: "B",
              text: "680 lembar",
              isCorrect: false,
              trapReason:
                "Salah. Tagihan 680 lembar = 185.000 + 180 × 250 + 12.500 = Rp242.500, kurang Rp5.000 dari Rp247.500.",
            },
            {
              id: "C",
              text: "720 lembar",
              isCorrect: false,
              trapReason:
                "Salah. Tagihan 720 lembar = 185.000 + 220 × 250 + 12.500 = Rp252.500, lebih Rp5.000 dari Rp247.500.",
            },
            { id: "D", text: "700 lembar", isCorrect: true },
            {
              id: "E",
              text: "750 lembar",
              isCorrect: false,
              trapReason:
                "Salah. Muncul bila biaya administrasi lupa dikurangkan: (247.500 - 185.000) : 250 = 250 lembar, jadi 750. Padahal tagihan 750 lembar = 185.000 + 62.500 + 12.500 = Rp260.000.",
            },
          ],
          steps: [
            [
              "**Namai dan terjemahkan.** Karena yang dicari total lembar, tarif dipecah menjadi tiga blok dan biaya administrasi dipisahkan.",
              "```board",
              "title: Tiga blok tarif dan satu biaya tetap",
              "head: Blok 1 | Blok 2 | Blok 3 | Administrasi",
              "Lembar:: 200 | 300 | sisa | tetap",
              "Tarif:: Rp400 | Rp350 | Rp250 | Rp12.500",
              "```",
            ].join("\n"),
            [
              "**Keluarkan biaya tetap.** Karena administrasi dibayar sekali di luar tarif lembar, `247.500 - 12.500 = Rp235.000` adalah biaya untuk lembar saja.",
            ].join("\n"),
            [
              "**Hitung dua blok penuh.** Karena 500 lembar pertama menghabiskan Rp185.000, lebih kecil dari Rp235.000, pencetakan sudah melewati 500 lembar.",
              "```board",
              "head: Lembar | Tarif | Biaya",
              "Blok 1:: 200 | 400 | 80.000",
              "Blok 2:: 300 | 350 | 105.000",
              "Jumlah:: 500 | tidak berlaku@g | 185.000@h",
              "```",
            ].join("\n"),
            [
              "**Hitung blok ketiga.** Karena sisa uang `235.000 - 185.000 = 50.000` dibayar dengan tarif Rp250, jumlahnya `50.000 : 250 = 200` lembar.",
            ].join("\n"),
            [
              "**Jumlahkan lembar dan uji balik.** Karena `500 + 200 = 700` lembar, tagihan seharusnya `185.000 + 50.000 + 12.500 = Rp247.500`, sama dengan soal.",
              "```bars",
              "title: Komposisi tagihan Rp247.500 (rupiah)",
              "unit: Rp",
              "Blok 1 | 80000 | b",
              "Blok 2 | 105000 | b",
              "Blok 3 | 50000 | a",
              "Administrasi | 12500 | c",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi D` (700 lembar)",
          shortcutNote:
            "Kurangi administrasi dulu (247,5 rb - 12,5 rb = 235 rb), lalu 500 lembar pertama = 185 rb, sisa 50 rb dibagi 250 = 200 lembar.",
        },
      ],
      commonPitfall:
        "Lupa mengurangi biaya administrasi sebelum membagi dengan tarif blok ketiga. Kesalahan itu menghasilkan 750 lembar, yaitu opsi E.",
      guided: {
        prompt: [
          "**Soal mini (jenis: tarif bertingkat).** Tarif: 100 lembar pertama Rp500 per lembar, lembar berikutnya Rp400 per lembar. Tagihan Rp100.000 sudah termasuk administrasi Rp10.000. Berapa lembar yang dicetak?",
          "```board",
          "head: Hasil",
          "Tanpa administrasi:: 100.000 - 10.000 = 90.000",
          "Blok 1 (100 lembar):: 100 × 500 = 50.000",
          "```",
          "**Giliran Anda:** hitung sisa uang untuk blok 2, jumlah lembar blok 2, lalu total lembar.",
        ].join("\n"),
        reveal: [
          "Sisa `90.000 - 50.000 = 40.000`, dibagi tarif 400 menjadi 100 lembar di blok 2. Total `100 + 100 = 200` lembar.",
          "**Jawaban: 200 lembar.** Uji balik: `50.000 + 40.000 + 10.000 = Rp100.000`, sama dengan tagihan.",
        ].join("\n"),
      },
    },
    {
      stepNumber: "07",
      title: "Contoh 3: Harga Label, Laba, dan Diskon Bertingkat (#47)",
      explanation:
        "Soal harga jual. Urutannya dibalik dari yang tampak: kita tahu **laba yang diinginkan**, lalu mundur melewati diskon sampai ke harga label. Dua dasar harus tepat: laba 25% dihitung dari **total biaya perolehan**, dan diskon bertingkat **dikalikan** (0,80 × 0,90).",
      formula:
        "Jenis soal: `Laba dan diskon bertingkat` | Teknik: `Harga bersih = perolehan × 1,25; label = bersih : 0,72` | Cek akhir: `Uji balik ke laba 25%`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #47",
          timeTargetSec: 45,
          problem:
            "Seorang distributor membeli perangkat pemindai dengan harga modal Rp1.200.000 per unit dan menanggung biaya pengiriman Rp60.000 per unit. Pada penjualan ritel, ia menetapkan diskon bertingkat 20% + 10% dari harga label (diskon 10% dihitung dari harga setelah diskon 20%). Jika distributor menginginkan laba bersih tepat 25% dari total biaya perolehan (modal ditambah pengiriman), berapakah harga label yang harus dipasang?",
          options: [
            {
              id: "A",
              text: "Rp2.085.000",
              isCorrect: false,
              trapReason:
                "Salah. Dengan label Rp2.085.000, harga setelah diskon = Rp1.501.200, laba Rp241.200 atau sekitar 19,1% dari Rp1.260.000, bukan 25%.",
            },
            {
              id: "B",
              text: "Rp2.125.000",
              isCorrect: false,
              trapReason:
                "Salah. Dengan label Rp2.125.000, harga setelah diskon = Rp1.530.000, laba Rp270.000 atau sekitar 21,4% dari Rp1.260.000, bukan 25%.",
            },
            {
              id: "C",
              text: "Rp2.250.000",
              isCorrect: false,
              trapReason:
                "Salah. Muncul bila diskon dijumlah menjadi 30% (1.575.000 : 0,70). Padahal sisa bayar 0,72, jadi harga setelah diskon Rp1.620.000, laba Rp360.000 atau sekitar 28,6%.",
            },
            { id: "D", text: "Rp2.187.500", isCorrect: true },
            {
              id: "E",
              text: "Rp2.312.500",
              isCorrect: false,
              trapReason:
                "Salah. Dengan label Rp2.312.500, harga setelah diskon = Rp1.665.000, laba Rp405.000 atau sekitar 32,1% dari Rp1.260.000, bukan 25%.",
            },
          ],
          steps: [
            [
              "**Namai dan terjemahkan.** Karena yang dicari harga label, kita bekerja mundur dari laba yang diinginkan.",
              "| Frasa | Terjemahan |",
              "|---|---|",
              "| Modal ditambah pengiriman | harga perolehan |",
              "| Laba 25% dari total biaya perolehan | harga bersih = perolehan `× 1,25` |",
              "| Diskon 20% lalu 10% | harga bersih = label `× 0,80 × 0,90` |",
            ].join("\n"),
            [
              "**Hitung harga perolehan.** Karena laba dihitung dari modal ditambah pengiriman, `1.200.000 + 60.000 = Rp1.260.000`.",
            ].join("\n"),
            [
              "**Hitung harga bersih yang diinginkan.** Karena laba 25% sama dengan faktor 1,25 atau 5/4, `1.260.000 × 1,25 = Rp1.575.000`.",
            ].join("\n"),
            [
              "**Hitung faktor diskon.** Karena diskon 10% dihitung dari harga setelah diskon 20%, sisa bayar `0,80 × 0,90 = 0,72` dari harga label (bukan 0,70).",
              "```chain",
              "Harga label@a | (× 0,80) | Setelah diskon 20%@b | (× 0,90) | Harga bersih = 0,72 × label@h",
              "```",
            ].join("\n"),
            [
              "**Hitung harga label.** Karena `label × 0,72 = 1.575.000`, label = `1.575.000 : 0,72`. Karena `0,72 = 9 × 0,08` dan membagi 0,08 sama dengan mengalikan 12,5, label = `(1.575.000 : 9) × 12,5 = 175.000 × 12,5 = Rp2.187.500`.",
              "```chain",
              "1.575.000 : 9@b | (=) | 175.000@b | (× 12,5) | 2.187.500@h",
              "```",
            ].join("\n"),
            [
              "**Uji balik.** Karena `2.187.500 × 0,80 = 1.750.000` dan `1.750.000 × 0,90 = 1.575.000`, harga bersih cocok. Labanya `1.575.000 - 1.260.000 = 315.000`, tepat 25% dari 1.260.000.",
              "```bars",
              "title: Dari harga label ke harga bersih (rupiah)",
              "unit: Rp",
              "Label | 2187500 | a",
              "Setelah diskon 20% | 1750000 | b",
              "Setelah diskon 10% | 1575000 | b",
              "Perolehan | 1260000 | c",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi D` (Rp2.187.500)",
          shortcutNote:
            "Pembagi `0,72 = 9 × 0,08`. Bagi 1.575.000 dengan 9 (175.000), lalu kalikan 12,5 untuk mendapat 2.187.500.",
        },
      ],
      commonPitfall:
        "Menjumlahkan diskon 20% + 10% menjadi 30% (jebakan opsi C). Selisih faktor hanya 0,70 lawan 0,72, tetapi cukup untuk menggeser jawaban Rp62.500.",
      guided: {
        prompt: [
          "**Soal mini (jenis: laba dan diskon bertingkat).** Modal Rp800.000 ditambah ongkir Rp40.000. Laba yang diinginkan 20% dari total biaya perolehan. Diskon 20% lalu 10% dari harga label. Berapa harga label?",
          "```chain",
          "800.000 + 40.000@b | (=) | 840.000@b | (× 1,20) | 1.008.000@b",
          "```",
          "Sudah dikerjakan: perolehan Rp840.000 dan harga bersih target Rp1.008.000. Faktor diskon 0,72.",
          "**Giliran Anda:** hitung harga label, lalu uji balik.",
        ].join("\n"),
        reveal: [
          "Label = `1.008.000 : 0,72`. Dengan `0,72 = 9 × 0,08`: `1.008.000 : 9 = 112.000`, lalu `× 12,5 = Rp1.400.000`.",
          "**Jawaban: Rp1.400.000.** Uji balik: `1.400.000 × 0,72 = 1.008.000`, dan `1.008.000 - 840.000 = 168.000`, tepat 20% dari 840.000.",
        ].join("\n"),
      },
    },
    {
      stepNumber: "08",
      title: "Membaca Tabel: Saring, Coret, Kunci",
      explanation: [
        "Dua format soal memakai tabel. **Tabel pernyataan** meminta Anda menilai klaim benar atau salah. **Kombinasi optimal** meminta kombinasi termurah yang memenuhi syarat. Keduanya mulai dengan cara yang sama: hitung dulu kolom turunan, yaitu total dan biaya per unit **termasuk ongkir atau biaya tambahan**.",
        "```board",
        "title: Dua format dan alat masing-masing",
        "head: Tabel pernyataan | Kombinasi optimal",
        "Hitung total dan biaya per unit@b | Saring kendala (kapasitas, jumlah tersedia)@b",
        "Nilai tiap pernyataan benar atau salah@a | Hitung total biaya tiap kombinasi yang lolos@a",
        "Cocokkan ke opsi, coret opsi yang memuat pernyataan salah@h | Pilih total terkecil, coret yang dikalahkan@h",
        "```",
        "**Satu pernyataan salah mencoret semua opsi yang memuatnya.** Karena itu periksa pernyataan yang paling cepat dinilai lebih dulu. **Kombinasi dikalahkan** bila ada kombinasi lain yang lebih murah dan tetap memenuhi syarat.",
        "**Bahaya unit termurah.** Unit dengan biaya per unit terendah belum tentu menghasilkan total termurah, karena jumlahnya terbatas dan sisa kebutuhan masih harus ditutup. Satu-satunya jalan aman adalah membandingkan total biaya semua kombinasi yang memenuhi syarat.",
      ].join("\n"),
      diagram: {
        kind: "table-optimization-grid",
        title: "Urutan Saring, Coret, Kunci pada Tabel Pilihan",
        caption:
          "Diagram interaktif: saring syarat wajib, coret yang dikalahkan, lalu kunci yang optimal. Angka tabel di diagram adalah contoh lain, bukan soal modul ini.",
      },
      formula:
        "Biaya per unit: `Total termasuk tambahan : jumlah unit` | `Bandingkan total semua kombinasi yang lolos`",
      commonPitfall:
        "Membandingkan biaya per unit tanpa ongkir, atau mengambil unit paling murah per unit sebanyak mungkin lalu berhenti.",
    },
    {
      stepNumber: "09",
      title: "Contoh 4: Tabel Pernyataan Paket Katering",
      explanation:
        "Soal tabel pernyataan. Alatnya kolom turunan: **total** (biaya ditambah ongkir) dan **biaya per porsi**. Setelah dua kolom itu dihitung sekali, empat pernyataan dinilai satu per satu, lalu dicocokkan ke opsi. Perhatikan bahwa satu pernyataan salah muncul di beberapa opsi sekaligus.",
      formula:
        "Jenis soal: `Tabel pernyataan` | Teknik: `Kolom turunan lalu nilai tiap klaim` | Cek akhir: `Cocokkan ke opsi`",
      examples: [
        {
          sourceBadge: "Latihan SKD 2026 · Tabel Kombinasi Pernyataan",
          timeTargetSec: 45,
          problem:
            "Seorang panitia membandingkan 4 paket katering dari tabel penawaran berikut:\n- Paket I: Kapasitas 80 porsi | Biaya Rp2.400.000 | Ongkir Gratis\n- Paket II: Kapasitas 100 porsi | Biaya Rp2.800.000 | Ongkir Rp100.000\n- Paket III: Kapasitas 120 porsi | Biaya Rp3.300.000 | Ongkir Gratis\n- Paket IV: Kapasitas 150 porsi | Biaya Rp4.200.000 | Ongkir Gratis\nPerhatikan empat pernyataan berikut:\n(1) Biaya rata-rata per porsi Paket III (termasuk ongkir) paling murah di antara keempat paket.\n(2) Selisih total pengeluaran akhir Paket II dan Paket I sebesar Rp500.000.\n(3) Biaya per porsi Paket IV lebih murah dibandingkan Paket II.\n(4) Jika dibutuhkan tepat 100 porsi dan anggaran maks Rp3.000.000, Paket I memenuhi seluruh syarat.\nKombinasi pernyataan yang BENAR sesuai tabel tersebut adalah ...",
          options: [
            { id: "A", text: "(1), (2), dan (3)", isCorrect: true },
            {
              id: "B",
              text: "(1), (2), dan (4)",
              isCorrect: false,
              trapReason:
                "Salah. Memuat (4) yang salah (Paket I hanya 80 porsi, kurang dari 100) dan melewatkan (3) yang benar.",
            },
            {
              id: "C",
              text: "(1), (3), dan (4)",
              isCorrect: false,
              trapReason:
                "Salah. Memuat (4) yang salah (kapasitas 80 kurang dari 100 porsi) dan melewatkan (2) yang benar.",
            },
            {
              id: "D",
              text: "(2), (3), dan (4)",
              isCorrect: false,
              trapReason:
                "Salah. Memuat (4) yang salah (kapasitas 80 kurang dari 100 porsi) dan melewatkan (1) yang benar.",
            },
            {
              id: "E",
              text: "Hanya (1) dan (2)",
              isCorrect: false,
              trapReason:
                "Salah. (1) dan (2) memang benar, tetapi (3) juga benar (28.000 lebih murah dari 29.000), sehingga kombinasinya kurang satu.",
            },
          ],
          steps: [
            [
              "**Namai dan terjemahkan.** Karena empat pernyataan membandingkan biaya dan kapasitas, hitung dua kolom turunan: `total = biaya + ongkir` dan `per porsi = total : porsi`.",
              "```board",
              "title: Tabel dari soal",
              "head: Porsi | Biaya | Ongkir",
              "Paket I:: 80 | 2.400.000 | 0",
              "Paket II:: 100 | 2.800.000 | 100.000@h",
              "Paket III:: 120 | 3.300.000 | 0",
              "Paket IV:: 150 | 4.200.000 | 0",
              "note: Ongkir Paket II (kotak tebal) wajib ikut dihitung.",
              "```",
            ].join("\n"),
            [
              "**Hitung total dan biaya per porsi.** Karena ongkir bagian dari pengeluaran, total Paket II = `2.800.000 + 100.000 = 2.900.000`.",
              "```board",
              "head: Total | Per porsi",
              "Paket I:: 2.400.000 | 30.000",
              "Paket II:: 2.900.000 | 29.000",
              "Paket III:: 3.300.000 | 27.500@h",
              "Paket IV:: 4.200.000 | 28.000",
              "```",
              "```bars",
              "title: Biaya per porsi (rupiah)",
              "unit: Rp",
              "Paket I | 30000 | n",
              "Paket II | 29000 | b",
              "Paket IV | 28000 | b",
              "Paket III | 27500 | h",
              "```",
            ].join("\n"),
            [
              "**Nilai (1).** Karena 27.500 lebih kecil dari 30.000, 29.000, dan 28.000, Paket III memang paling murah per porsi: **(1) benar**.",
            ].join("\n"),
            [
              "**Nilai (2).** Karena `2.900.000 - 2.400.000 = 500.000`, selisih total Paket II dan Paket I memang Rp500.000: **(2) benar**.",
            ].join("\n"),
            [
              "**Nilai (3).** Karena 28.000 (Paket IV) lebih kecil dari 29.000 (Paket II), **(3) benar**.",
            ].join("\n"),
            [
              "**Nilai (4).** Karena kebutuhan tepat 100 porsi sedangkan Paket I hanya memuat 80 porsi, **(4) salah**, walau anggarannya Rp2.400.000 di bawah Rp3.000.000.",
            ].join("\n"),
            [
              "**Cocokkan ke opsi.** Karena yang benar adalah (1), (2), (3), hanya opsi A yang sama persis.",
              "```board",
              "title: Pernyataan yang benar dan opsi",
              "head: (1) | (2) | (3) | (4)",
              "Status:: benar@h | benar@h | benar@h | salah@x",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi A` ((1), (2), dan (3))",
          shortcutNote:
            "Nilai (4) lebih dulu: ia salah karena 80 kurang dari 100 dan muncul di opsi B, C, dan D. Tinggal A atau E, dan (3) yang benar menentukan A.",
        },
      ],
      commonPitfall:
        "Lupa ongkir Paket II. Tanpa ongkir, Paket II terlihat Rp28.000 per porsi: (2) tampak salah (selisih 400.000) dan (3) tampak salah (28.000 tidak lebih murah dari 28.000).",
      guided: {
        prompt: [
          "**Soal mini (jenis: tabel pernyataan).** Paket X: 50 porsi, Rp1.500.000, ongkir gratis. Paket Y: 60 porsi, Rp1.680.000, ongkir Rp60.000. Paket Z: 80 porsi, Rp2.200.000, ongkir gratis.",
          "(1) Biaya per porsi Paket Y (termasuk ongkir) lebih murah dari Paket X. (2) Paket Z paling murah per porsi. (3) Selisih total Paket Y dan Paket X sebesar Rp180.000.",
          "```board",
          "head: Total | Per porsi",
          "Paket X:: 1.500.000 | 30.000",
          "Paket Y:: 1.740.000 | 29.000",
          "Paket Z:: 2.200.000 | 27.500",
          "```",
          "**Giliran Anda:** nilai (1), (2), dan (3). Pernyataan mana yang benar?",
        ].join("\n"),
        reveal: [
          "(1) Benar: 29.000 lebih kecil dari 30.000. (2) Benar: 27.500 paling kecil. (3) Salah: `1.740.000 - 1.500.000 = 240.000`, bukan 180.000.",
          "**Jawaban: hanya (1) dan (2) yang benar.**",
        ].join("\n"),
      },
    },
    {
      stepNumber: "10",
      title: "Contoh 5: Kombinasi Armada Termurah",
      explanation:
        "Soal kombinasi optimal. Namai dulu variabel, kendala, dan tujuannya. Lalu susun **tabel per jumlah unit terbesar** (0, 1, 2 truk): untuk tiap baris, kebutuhan sisa ditutup dengan kombinasi termurah. Dengan cara ini tidak ada kombinasi yang terlewat, dan Anda tidak terjebak unit termurah per kotak.",
      formula:
        "Jenis soal: `Kombinasi optimal` | Teknik: `Tabel per jumlah truk, sisa ditutup termurah` | Cek akhir: `Coret yang dikalahkan`",
      examples: [
        {
          sourceBadge: "Latihan SKD 2026 · Tabel Kombinasi Optimal",
          timeTargetSec: 45,
          problem:
            "Sebuah instansi wajib mengirim minimal 220 kotak arsip dalam satu kloter dengan menyewa kombinasi armada berikut:\n- Mobil Box: kapasitas 40 kotak/unit | Tarif Rp450.000/unit | Tersedia 3 unit\n- Van Logistik: kapasitas 50 kotak/unit | Tarif Rp500.000/unit | Tersedia 2 unit\n- Truk Sedang: kapasitas 80 kotak/unit | Tarif Rp720.000/unit | Tersedia 2 unit\nKombinasi sewa manakah yang memenuhi kapasitas minimal 220 kotak dengan TOTAL BIAYA PALING HEMAT?",
          options: [
            { id: "A", text: "1 Truk Sedang + 2 Van Logistik + 1 Mobil Box", isCorrect: true },
            {
              id: "B",
              text: "2 Truk Sedang + 2 Mobil Box",
              isCorrect: false,
              trapReason:
                "Salah. Kapasitas 240 dan biaya Rp2.340.000, lebih mahal Rp170.000 dari kombinasi 1 Truk + 2 Van + 1 Box (Rp2.170.000).",
            },
            {
              id: "C",
              text: "2 Truk Sedang + 1 Van Logistik + 1 Mobil Box",
              isCorrect: false,
              trapReason:
                "Salah. Kapasitas 250 dan biaya Rp2.390.000, lebih mahal Rp220.000 dari kombinasi yang benar, dan juga lebih mahal dari 2 Truk + 2 Box.",
            },
            {
              id: "D",
              text: "2 Truk Sedang + 2 Van Logistik",
              isCorrect: false,
              trapReason:
                "Salah. Kapasitas 260 dan biaya Rp2.440.000, lebih mahal Rp270.000 dari kombinasi yang benar, dan juga lebih mahal dari 2 Truk + 2 Box.",
            },
            {
              id: "E",
              text: "2 Van Logistik + 3 Mobil Box",
              isCorrect: false,
              trapReason:
                "Salah. Kapasitas tepat 220, tetapi biayanya Rp2.350.000, lebih mahal Rp180.000 dari kombinasi yang benar. Kapasitas pas tidak menjamin termurah.",
            },
          ],
          steps: [
            [
              "**Namai dan terjemahkan.** Karena yang dicari kombinasi termurah, tulis variabel, kendala, dan tujuan dulu.",
              "| Bagian | Isi |",
              "|---|---|",
              "| Variabel | jumlah Box `b`, Van `v`, Truk `t` |",
              "| Kendala kapasitas | `40b + 50v + 80t ≥ 220` |",
              "| Kendala jumlah tersedia | `b ≤ 3`, `v ≤ 2`, `t ≤ 2` |",
              "| Tujuan | total `450b + 500v + 720t` (ribu rupiah) sekecil mungkin |",
            ].join("\n"),
            [
              "**Periksa jebakan unit termurah.** Karena truk paling murah per kotak, godaannya memakai 2 truk. Namun truk hanya 2 unit, jadi sisa kebutuhan tetap harus ditutup unit lain.",
              "```bars",
              "title: Biaya per kotak (rupiah)",
              "Truk 720.000 : 80 | 9000 | h",
              "Van 500.000 : 50 | 10000 | b",
              "Box 450.000 : 40 | 11250 | a",
              "note: Truk paling murah per kotak, tetapi belum tentu menghasilkan total termurah.",
              "```",
            ].join("\n"),
            [
              "**Susun tabel per jumlah truk.** Karena jumlah truk hanya 0, 1, atau 2, tiga baris sudah menutup semua kemungkinan. Tiap baris menutup kebutuhan sisa `220 - 80 × t` dengan Van dan Box termurah.",
              "```board",
              "title: Sisa kebutuhan ditutup dengan Van dan Box termurah",
              "head: Sisa kotak | Pengisi termurah | Biaya pengisi | Total (ribu)",
              "0 truk:: 220 | 2 Van + 3 Box | 2.350 | 2.350",
              "1 truk:: 140 | 2 Van + 1 Box | 1.450 | 2.170@h",
              "2 truk:: 60 | 2 Box | 900 | 2.340",
              "note: Tiap pengisi dipilih sebagai yang termurah dari semua yang cukup menutup sisa. Rinciannya di langkah berikut.",
              "```",
            ].join("\n"),
            [
              "**Buktikan pengisi termurah tiap baris.** Karena hanya kombinasi yang menutup sisa yang boleh dipakai:",
              "| Sisa | Kombinasi yang menutup sisa | Biaya |",
              "|---|---|---|",
              "| 220 (0 truk) | hanya 2 Van + 3 Box (kapasitas 220) | 2.350 |",
              "| 140 (1 truk) | 2 Van + 1 Box (140) | 1.450 |",
              "| 140 (1 truk) | 1 Van + 3 Box (170) | 1.850 |",
              "| 140 (1 truk) | 2 Van + 2 Box (180) | 1.900 |",
              "| 60 (2 truk) | 2 Box (80) | 900 |",
              "| 60 (2 truk) | 1 Van + 1 Box (90) | 950 |",
              "| 60 (2 truk) | 2 Van (100) | 1.000 |",
            ].join("\n"),
            [
              "**Pilih total terkecil.** Karena 2.170 lebih kecil dari 2.340 dan 2.350, kombinasi termurah adalah 1 Truk + 2 Van + 1 Box dengan kapasitas tepat 220.",
              "```bars",
              "title: Total biaya terbaik tiap jumlah truk (ribu rupiah)",
              "unit: rb",
              "0 truk | 2350 | b",
              "1 truk | 2170 | h",
              "2 truk | 2340 | b",
              "```",
            ].join("\n"),
            [
              "**Cocokkan dan coret yang dikalahkan.** Karena opsi C dan D memakai 2 truk dan melewati 220 tetapi lebih mahal daripada opsi B (2 Truk + 2 Box, Rp2.340.000), keduanya dikalahkan.",
              "```board",
              "title: Audit lima opsi",
              "head: Kapasitas | Biaya (ribu) | Lebih mahal dari A",
              "A: 1 Truk + 2 Van + 1 Box:: 220 | 2.170@h | 0@h",
              "B: 2 Truk + 2 Box:: 240 | 2.340 | 170",
              "C: 2 Truk + 1 Van + 1 Box:: 250 | 2.390 | 220",
              "D: 2 Truk + 2 Van:: 260 | 2.440 | 270",
              "E: 2 Van + 3 Box:: 220 | 2.350 | 180",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi A` (1 Truk Sedang + 2 Van Logistik + 1 Mobil Box = Rp2.170.000)",
          shortcutNote:
            "Susun baris per jumlah truk (0, 1, 2). Tiga baris sudah menutup semua kemungkinan dan menunjukkan total termurah.",
        },
      ],
      commonPitfall:
        "Dua jebakan nyata: memakai unit termurah per kotak sebanyak mungkin (2 truk, opsi B sampai D) dan mengira kapasitas pas pasti termurah (opsi E pas 220 kotak tetapi lebih mahal).",
      guided: {
        prompt: [
          "**Soal mini (jenis: kombinasi optimal).** Perlu minimal 90 kursi. Bus kecil: 30 kursi, Rp450.000, tersedia 4 unit. Bus besar: 50 kursi, Rp600.000, tersedia 2 unit. Kombinasi termurah?",
          "```board",
          "title: Tabel per jumlah bus besar (ribu rupiah)",
          "head: Sisa kursi | Pengisi termurah | Total",
          "0 besar:: 90 | ? | ?",
          "1 besar:: 40 | 2 kecil (60 kursi) | 600 + 900 = 1.500",
          "2 besar:: 0 | tidak perlu | ?",
          "```",
          "Sudah dikerjakan: baris 1 besar. **Giliran Anda:** isi baris 0 besar dan 2 besar, lalu pilih termurah.",
        ].join("\n"),
        reveal: [
          "Baris 0 besar: sisa 90, ditutup 3 kecil (90 kursi): `3 × 450 = 1.350`. Baris 2 besar: kapasitas 100 sudah cukup, total `2 × 600 = 1.200`.",
          "```bars",
          "unit: rb",
          "0 besar | 1350 | b",
          "1 besar | 1500 | b",
          "2 besar | 1200 | h",
          "```",
          "**Jawaban: 2 bus besar (Rp1.200.000).** Kapasitasnya 100, ada kelebihan 10 kursi, tetapi lebih murah dari kombinasi yang pas 90 kursi (Rp1.350.000). Yang menentukan adalah total biaya.",
        ].join("\n"),
      },
    },
  ],
  strategyLadder: {
    basicLabel: "Cara Hitung Manual Penuh",
    basic:
      "Hitung satu per satu semua kemungkinan tanpa meringkas faktor atau blok. Pasti, tetapi lambat dan rawan salah hitung.",
    standardLabel: "Metode 5 Langkah",
    standard:
      "Namai, terjemah, susun, hitung, cek. Pakai faktor pengali untuk persen, blok untuk tarif, kolom turunan untuk tabel, dan tabel per jumlah unit terbesar untuk kombinasi.",
    shortcutLabel: "Trik 25 Detik",
    shortcut:
      "Cari pernyataan yang paling cepat dinilai untuk mencoret opsi, dan uji balik jawaban ke angka di soal. Dipakai setelah metode dikuasai, bukan sebelumnya.",
    analysis:
      "Tiga alat (faktor, blok, tabel turunan) mencakup hampir semua soal cerita bertabel. Langkah Cek menangkap kesalahan yang paling sering terjadi.",
  },
  decisionTree: [
    {
      step: "Kenali Struktur Soal",
      question: "Format apa yang muncul?",
      branches: [
        {
          condition: "Persen beruntun atau diskon bertingkat",
          outcome: "Faktor pengali",
          rule: "Kalikan faktor `1 ± r`. Diskon 20% lalu 10% menjadi 0,72.",
        },
        {
          condition: "Tarif per blok",
          outcome: "Blok tarif",
          rule: "Keluarkan biaya tetap, hitung blok penuh, bagi sisa dengan tarif blok terakhir.",
        },
        {
          condition: "Tabel dengan empat pernyataan",
          outcome: "Kolom turunan lalu nilai klaim",
          rule: "Hitung total dan biaya per unit termasuk ongkir, nilai tiap pernyataan, coret opsi yang memuat pernyataan salah.",
        },
        {
          condition: "Pilih kombinasi termurah",
          outcome: "Tabel per jumlah unit terbesar",
          rule: "Saring kendala, tutup sisa kebutuhan dengan yang termurah, bandingkan total semua baris.",
        },
      ],
    },
    {
      step: "Hindari Jebakan Umum",
      question: "Jebakan apa yang paling sering menjatuhkan jawaban?",
      branches: [
        {
          condition: "Ada ongkir atau biaya tetap",
          outcome: "Masukkan ke total sebelum membagi",
          rule: "Biaya per unit dan persen laba selalu memakai total termasuk tambahan.",
        },
        {
          condition: "Kapasitas melebihi target",
          outcome: "Bandingkan total biaya, bukan kecocokan kapasitas",
          rule: "Kapasitas pas bukan jaminan termurah; unit termurah per unit bukan jaminan total termurah.",
        },
      ],
    },
  ],
  examBridge: {
    cpnsApplication:
      "Menyelesaikan soal cerita aljabar dan dua format baru TIU 2026 (tabel kombinasi pernyataan dan kombinasi optimal) dalam sekitar 45 detik per soal.",
    bumnApplication: "Muncul pada Problem Solving dan Resource Allocation di TKD BUMN.",
    lpdpScoringImpact:
      "Menguatkan subtes pemecahan masalah berbasis tabel pada TBS LPDP.",
  },
  questions: [
    {
      id: "m39-q1",
      difficulty: "Dasar",
      question:
        "Harga barang dinaikkan 20% lalu didiskon 20%. Dibandingkan harga awal, harga akhirnya menjadi ...",
      options: [
        "Turun 4% (96% dari harga awal)",
        "Tetap sama 100%",
        "Naik 4% (104% dari harga awal)",
        "Turun 2% (98% dari harga awal)",
      ],
      correctAnswer: "Turun 4% (96% dari harga awal)",
      ruleReference: "Persen berantai: kalikan faktor",
      explanation: [
        "Kalikan faktornya: `1,20 × 0,80 = 0,96`. Diskon 20% dihitung dari harga yang sudah naik, bukan dari harga awal.",
        "```bars",
        "title: Contoh harga awal 100",
        "Harga awal | 100 | b",
        "Setelah naik 20% | 120 | a",
        "Setelah diskon 20% | 96 | h",
        "note: 96 berarti turun 4% dari harga awal.",
        "```",
      ].join("\n"),
    },
    {
      id: "m39-q2",
      difficulty: "Dasar",
      question:
        "Tarif parkir progresif: Rp5.000 untuk 2 jam pertama, lalu Rp2.000 setiap jam berikutnya. Biaya parkir selama 6 jam adalah ...",
      options: ["Rp13.000", "Rp17.000", "Rp11.000", "Rp12.000"],
      correctAnswer: "Rp13.000",
      ruleReference: "Tarif bertingkat: pisahkan blok",
      explanation: [
        "Pisahkan dua blok: 2 jam pertama `Rp5.000`, sisa `6 - 2 = 4` jam kali Rp2.000 = `Rp8.000`. Total Rp13.000.",
        "| Jawaban keliru | Kesalahannya |",
        "|---|---|",
        "| Rp17.000 | `5.000 + 6 × 2.000`: seluruh 6 jam dihitung lagi sebagai jam lanjutan |",
        "| Rp11.000 | `5.000 + 3 × 2.000`: hanya 3 jam lanjutan yang terhitung |",
        "| Rp12.000 | `6 × 2.000`: blok awal Rp5.000 diabaikan |",
      ].join("\n"),
    },
    {
      id: "m39-q3",
      difficulty: "Menengah",
      question:
        "Modal beli produk Rp200.000 dan biaya kirim Rp20.000. Jika dijual seharga Rp264.000, persentase keuntungan terhadap total modal (termasuk ongkir) adalah ...",
      options: ["20%", "22%", "32%", "16,7%"],
      correctAnswer: "20%",
      ruleReference: "Dasar laba: total biaya perolehan",
      explanation: [
        "Total modal `200.000 + 20.000 = 220.000`. Laba `264.000 - 220.000 = 44.000`. Persen `44.000 : 220.000 = 20%`.",
        "| Jawaban keliru | Kesalahannya |",
        "|---|---|",
        "| 22% | `44.000 : 200.000`: dasar hanya modal beli tanpa ongkir |",
        "| 32% | `(264.000 - 200.000) : 200.000`: ongkir tidak dihitung sebagai biaya |",
        "| 16,7% | `44.000 : 264.000`: dasarnya harga jual, bukan biaya perolehan |",
      ].join("\n"),
    },
    {
      id: "m39-q4",
      difficulty: "Menengah",
      question:
        "Vendor X mematok Rp300.000 untuk 50 buku (+ongkir Rp50.000). Vendor Y mematok Rp420.000 untuk 60 buku (bebas ongkir). Pernyataan yang BENAR adalah ...",
      options: [
        "Harga total per buku di Vendor X dan Vendor Y sama persis (Rp7.000 per buku)",
        "Vendor X jauh lebih murah daripada Vendor Y",
        "Vendor Y lebih murah Rp1.000 per buku daripada Vendor X",
        "Selisih total tagihan kedua vendor lebih dari Rp100.000",
      ],
      correctAnswer: "Harga total per buku di Vendor X dan Vendor Y sama persis (Rp7.000 per buku)",
      ruleReference: "Kolom turunan: total dan biaya per unit",
      explanation: [
        "Hitung kolom turunan, termasuk ongkir.",
        "```board",
        "head: Total | Per buku",
        "Vendor X:: 350.000 | 7.000@h",
        "Vendor Y:: 420.000 | 7.000@h",
        "note: Selisih total hanya 70.000, dan biaya per buku sama.",
        "```",
      ].join("\n"),
    },
    {
      id: "m39-q5",
      difficulty: "Lanjutan",
      question:
        "Sebuah rombongan wajib memuat minimal 100 penumpang. Bus kecil: 20 kursi, Rp350.000 per unit, tersedia 6 unit. Bus besar: 45 kursi, Rp600.000 per unit, tersedia 3 unit. Kombinasi termurah yang memenuhi kapasitas adalah ...",
      options: [
        "3 bus besar",
        "2 bus besar + 1 bus kecil",
        "1 bus besar + 3 bus kecil",
        "5 bus kecil",
      ],
      correctAnswer: "2 bus besar + 1 bus kecil",
      ruleReference: "Kombinasi optimal: tabel per jumlah unit terbesar",
      explanation: [
        "Susun tabel per jumlah bus besar, lalu tutup sisa kursi dengan bus kecil.",
        "```board",
        "title: Total biaya (ribu rupiah)",
        "head: Sisa kursi | Bus kecil | Total",
        "0 besar:: 100 | 5 kecil | 1.750",
        "1 besar:: 55 | 3 kecil | 1.650",
        "2 besar:: 10 | 1 kecil | 1.550@h",
        "3 besar:: 0 | tidak perlu | 1.800",
        "```",
        "Termurah 2 bus besar + 1 bus kecil (kapasitas 110, Rp1.550.000). Memakai bus besar sebanyak mungkin (3 unit) justru lebih mahal.",
      ].join("\n"),
    },
  ],
  errorSpottingTasks: [
    {
      id: "m39-e1",
      flawLocation: "Tarif bertingkat dikalikan rata",
      flawedWork:
        "Tarif air Rp1.000 per m³ untuk 10 m³ pertama dan Rp1.500 per m³ setelahnya. Untuk 14 m³ dihitung `14 × Rp1.500 = Rp21.000`.",
      correctedWork:
        "Pisahkan blok: `10 × 1.000 + 4 × 1.500 = 10.000 + 6.000 = Rp16.000`.",
      reason:
        "Tarif blok kedua hanya berlaku untuk kelebihan di atas batas blok pertama.",
    },
    {
      id: "m39-e2",
      flawLocation: "Lupa ongkir pada tabel pernyataan",
      flawedWork:
        "Membaca kolom biaya Paket II Rp2.800.000 untuk 100 porsi lalu menyimpulkan Rp28.000 per porsi tanpa menambah ongkir Rp100.000.",
      correctedWork:
        "Jumlahkan semua komponen: `2.800.000 + 100.000 = 2.900.000`, lalu `2.900.000 : 100 = Rp29.000` per porsi.",
      reason:
        "Kolom tambahan di ujung tabel sengaja dipasang untuk menjebak pembaca yang terburu-buru.",
    },
  ],
};
