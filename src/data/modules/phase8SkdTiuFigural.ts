import type { LearningModule } from "../../types/modules";
import { PHASE8_FIGURAL_ASSETS } from "./phase8FiguralAssets";

export const PHASE8_FIGURAL_MODULES: LearningModule[] = [
  {
    id: "mod-35-skd-tiu-matriks-spasial",
    moduleNumber: 35,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Visual & Logika (Paket 1 · 35 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 5 Soal TIU Figural",
    tone: "c-graphite",
    title: "TIU · Penalaran Matriks 3x3 & Spasial",
    subtitle:
      "Bedah 5 soal Figural Spasial Paket 1 (#61-#65): Matriks 3x3 Latin Square 3 atribut, deret 2-larik selang-seling, analogi rotasi-inversi, matriks hitung titik hitam/putih, dan lintasan 3 objek kisi 3x3.",
    levelBadge: "Fase 8 · Bedah Figural #61-65",
    estimatedMinutes: 22,
    linkedExerciseType: "TIU Figural Spasial",
    tags: [
      "skd",
      "bedah paket 1",
      "tiu",
      "figural",
      "matriks 3x3",
      "spasial",
      "latin square",
      "rotasi",
    ],
    mentalModelIntro:
      "Lima soal akhir subtes TIU Paket 1 (`#61` sampai `#65`) berfokus pada **Figural Spasial** tingkat lanjut: kisi **Matriks 3x3 multi-atribut** (`#61` & `#64`), **Deret Serial 2-Larik** (`#62`), **Analogi Transformasi Jam & Warna** (`#63`), serta **Lintasan 3 Objek Kisi 3x3** (`#65`). Banyak peserta kehilangan 3-4 menit karena mencoba mencerna seluruh gambar secara menyeluruh sekaligus alih-alih memilah atributnya.\n\nDengan protokol visual **Audit 1 Atribut pada Satu Waktu**: isolasi bangun luar lebih dulu untuk menggugurkan 2-3 opsi (`A-E`), lalu uji atribut kedua (arsiran / warna pusat / jumlah titik), dan verifikasi posisi akhir di kisi 1-9 untuk soal lintasan. Setiap soal di bawah menyajikan **gambar SVG asli Tryout Paket 1** lengkap dengan pembedahan visual opsi pengecoh `A` sampai `E`!",
    goldenRules: [
      "Terapkan aturan **Audit Bertahap 1 Atribut Sekaligus**: isolasi bentuk luar dahulu (coret 2-3 opsi), baru audit jumlah titik/arsir, terakhir cek rotasi atau simbol tengah.",
      "Pada **Matriks Latin Square 3x3** (`#61`), setiap baris dan kolom wajib memuat tepat satu kali setiap varian bentuk, pola isi, dan simbol tengah; cari atribut yang absen di baris 3 & kolom 3.",
      "Pada **Matriks Hitung Elemen** (`#64`), jangan gabungkan simbol berbeda: pisahkan hitungan elemen hitam (`c1 + c2 = c3`) dari elemen putih (`c1 - c2 = c3`).",
      "Jika kotak ke-1 dan kotak ke-2 pada deret figur berasal dari keluarga bentuk berbeda (`#62`), langsung aktifkan mode **Serial 2-Larik Ganjil-Genap** (`1 → 3 → 5`)!",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Matriks 3x3 Latin Square & Hitung Titik Terpisah (#61 & #64)",
        explanation:
          "Dua soal Matriks 3x3 ini mengajarkan dua mesin logika yang berbeda total pada kisi 3x3. Pada `#61` (`Latin Square`), ketiga kolom dan baris wajib berisi tiga jenis bangun luar, tiga pola isi, dan tiga simbol tengah masing-masing satu kali: di Baris 3 & Kolom 3, yang belum muncul adalah **bangun persegi + isi arsir diagonal + simbol tengah titik hitam** (`Gambar B`). Sebaliknya pada `#64`, polanya bersifat **aritmetika visual terpisah per baris**: jumlah titik hitam `Kolom 1 + Kolom 2 = Kolom 3`, sedangkan jumlah lingkaran putih `Kolom 1 - Kolom 2 = Kolom 3` (`4 titik hitam` + `3 lingkaran putih` → `Gambar D`).",
        diagram: {
          kind: "figural-matrix-3x3",
          title: "Simulator Matriks Figural 3x3: Rotasi, Hitung Kolom & Eliminasi XOR",
          caption:
            "Eksplorasi aturan baris, kolom, dan XOR pada kisi 3x3 beserta checklist eliminasi cepat opsi A-E di bawah 35 detik.",
        },
        formula:
          "Latin Square (#61): `Tepat 1x per Baris & Kolom` (`Persegi + Arsir Diagonal + Titik`) | Hitung Simbol (#64): `Hitam (c1+c2) & Putih (c1-c2)`",
        contrastive: {
          incorrectApproach:
            "Menganggap seluruh matriks 3x3 selalu memakai aturan penjumlahan atau langsung memilih gambar mirip tanpa memeriksa ketiganya (bangun luar, arsir, simbol tengah).",
          correctApproach:
            "Pindai baris 1 terlebih dulu: bila 3 sel berisi tiga bangun berbeda → **Latin Square**; bila berisi banyak titik hitam & putih berbeda jumlah → **Aritmetika Kolom 1 +- Kolom 2**.",
          reason:
            "Dua pola ini adalah pengisi mayoritas Matriks 3x3 TIU BKN; pembedaan awal 3 detik mencegah kekeliruan arah pemeriksaan.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #61",
            timeTargetSec: 40,
            imageUrl: PHASE8_FIGURAL_ASSETS["cpns26_fig_odd_04"],
            problem:
              "Tentukan satu gambar dari pilihan A sampai E yang paling tepat mengisi kotak bertanda tanya (?) pada matriks 3x3 berikut:",
            options: [
              {
                id: "A",
                text: "Gambar A",
                isCorrect: false,
                trapReason: "Keliru pada salah satu atribut pola isi atau simbol tengah yang sudah terpakai di Baris 3.",
              },
              {
                id: "B",
                text: "Gambar B",
                isCorrect: true,
              },
              {
                id: "C",
                text: "Gambar C",
                isCorrect: false,
                trapReason: "Tidak melengkapi set bangun persegi + arsir diagonal + titik hitam tengah sekaligus.",
              },
              {
                id: "D",
                text: "Gambar D",
                isCorrect: false,
                trapReason: "Salah bentuk luar atau duplikasi simbol tengah di Kolom 3.",
              },
              {
                id: "E",
                text: "Gambar E",
                isCorrect: false,
                trapReason: "Minimal satu atribut (isi atau inti) berulang dalam Baris 3.",
              },
            ],
            steps: [
              "Cek **bentuk bangun luar** yang hilang di Baris 3 & Kolom 3: **persegi** (gugurkan opsi non-persegi).",
              "Cek **pola isi** yang belum muncul di Baris 3 & Kolom 3: **arsir diagonal**.",
              "Cek **simbol tengah** yang tersisa: **titik hitam**. Hanya `Gambar B` yang memenuhi ketiga syarat bersamaan!",
            ],
            answer: "`Opsi B` (Gambar B: persegi + arsir diagonal + simbol tengah titik hitam)",
            shortcutNote:
              "Kunci cepat Latin Square: daftar apa yang **hilang** di Baris 3 sebelum menoleh ke A-E!",
          },
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #64",
            timeTargetSec: 40,
            imageUrl: PHASE8_FIGURAL_ASSETS["cpns26_fig_odd_05"],
            problem:
              "Berdasarkan pola perubahan gambar dalam matriks 3x3 di atas, pilihlah figur yang paling tepat menggantikan tanda tanya (?):",
            options: [
              {
                id: "A",
                text: "Gambar A",
                isCorrect: false,
                trapReason: "Jumlah titik hitam atau lingkaran putih melenceng dari pasangan target (4 hitam, 3 putih).",
              },
              {
                id: "B",
                text: "Gambar B",
                isCorrect: false,
                trapReason: "Tidak sesuai selisih lingkaran putih Kolom 1 dikurangi Kolom 2 = 3.",
              },
              {
                id: "C",
                text: "Gambar C",
                isCorrect: false,
                trapReason: "Jumlah elemen hitam tidak memenuhi penjumlahan c1 + c2 = 4.",
              },
              {
                id: "D",
                text: "Gambar D",
                isCorrect: true,
              },
              {
                id: "E",
                text: "Gambar E",
                isCorrect: false,
                trapReason: "Salah kombinasi hitam (4) vs putih (3) pada target baris ketiga.",
              },
            ],
            steps: [
              "Pecah penghitungan per warna: lacak **titik hitam** di Baris 1 & 2 (`c1 + c2 = c3`) → di Baris 3 jumlahnya = `4 titik hitam`.",
              "Lacak **lingkaran putih** terpisah di Baris 1 & 2 (`c1 - c2 = c3`) → di Baris 3 jumlahnya = `3 lingkaran putih`.",
              "Audit A-E berdasar pasangan `(4 hitam, 3 putih)` → tepat pada `Gambar D` (`Opsi D`).",
            ],
            answer: "`Opsi D` (Gambar D: 4 titik hitam dan 3 lingkaran putih)",
            shortcutNote:
              "Hitung **hitamnya dulu saja** di A-E (`target 4 hitam`), lalu hitung putih (`target 3 putih`) untuk verifikasi!",
          },
        ],
        commonPitfall:
          "Menjumlahkan seluruh bulatan di #64 tanpa membedakan titik hitam (`operasi +`) dengan lingkaran putih (`operasi -`).",
      },
      {
        stepNumber: "02",
        title: "Deret Serial 2-Larik Berselang-Seling (1 → 3 → 5) (#62)",
        explanation:
          "Saat membuka Soal `#62`, banyak peserta bingung melihat kotak 1 sangat berbeda keluarga bentuknya dengan kotak 2, lalu kotak 3 kembali mirip kotak 1! Itu penanda mutlak **Serial 2-Larik Berselang-Seling**: abaikan total kotak `2` dan `4`! Karena tanda tanya berada pada **kotak ke-5 (posisi ganjil)**, lacak murni lompatan `Kotak 1 → Kotak 3 → Kotak 5`: figur berputar **+90 derajat searah jarum jam**, jumlah titik bawah naik `+1` tiap loncatan larik (`menjadi 3 titik`), dan isian figur berganti menjadi **hitam penuh**.",
        diagram: {
          kind: "figural-serial-analogy",
          title: "Simulator 4 Atribut Serial & Analogi (Bentuk, Rotasi, Orbit Titik, Fill)",
          caption:
            "Aktifkan mode rotasi dan orbit titik untuk melihat perubahan bertingkat per langkah tanpa terganggu oleh elemen pengalih.",
        },
        formula:
          "Kotak `1, 3, 5` (Larik Ganjil) | Rotasi: `+90 deg CW` per lompatan + Titik Bawah: `+1 → 3 Titik` + Fill: `Hitam Penuh`",
        contrastive: {
          incorrectApproach:
            "Memaksa mencari aturan transformasi langsung dari `Kotak 1 → Kotak 2` atau `Kotak 4 → Kotak 5` padahal keduanya berasal dari dua keluarga gambar berlainan.",
          correctApproach:
            "Begitu keluarga gambar `Kotak 1` terulang di `Kotak 3`, langsung lingkari hanya `(1, 3, 5)` dan baca perubahan 3 atributnya (`arah rotasi`, `jumlah titik`, `fill hitam`).",
          reason:
            "Serial 2-larik menaruh `Kotak 2 & 4` semata-mata sebagai pemutus fokus; target ke-5 selalu dikendalikan `Kotak 1 & 3`.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #62",
            timeTargetSec: 40,
            imageUrl: PHASE8_FIGURAL_ASSETS["cpns26_fig_cube_28"],
            problem:
              "Dari lima pilihan gambar A sampai E, manakah yang tepat melengkapi bagian bertanda tanya (?) pada deret figur di atas?",
            options: [
              {
                id: "A",
                text: "Gambar A",
                isCorrect: true,
              },
              {
                id: "B",
                text: "Gambar B",
                isCorrect: false,
                trapReason: "Arah rotasi +90 deg atau status isian hitam penuh gagal mengikuti pola larik ganjil.",
              },
              {
                id: "C",
                text: "Gambar C",
                isCorrect: false,
                trapReason: "Jumlah titik bawah meleset (bukan 3 titik sesuai progresi larik 1 → 3 → 5).",
              },
              {
                id: "D",
                text: "Gambar D",
                isCorrect: false,
                trapReason: "Orientasi figur masih mengikuti arah larik genap atau terbalik jarum jam.",
              },
              {
                id: "E",
                text: "Gambar E",
                isCorrect: false,
                trapReason: "Isian belum berganti hitam penuh sesuai aturan biner ganjil-ketiga.",
              },
            ],
            steps: [
              "Deteksi seri 2-larik: `Kotak 1, 3, 5` satu keluarga; `Kotak 2, 4` keluarga lain (boleh diabaikan saat menebak #5!).",
              "Lacak `1 → 3 → 5`: putar **+90 derajat searah jarum jam**, isi menjadi **hitam penuh**, dan tambah **+1 titik bawah** menjadi **3 titik**.",
              "Cocokkan seluruh 3 atribut pada `Gambar A` (`Opsi A`).",
            ],
            answer: "`Opsi A` (Gambar A)",
            shortcutNote:
              "Jika `Kotak 5 (?)` ganjil, abaikan `Kotak 4` dan langsung baca aturan lompatan dari `Kotak 1 → Kotak 3 → Kotak 5`!",
          },
        ],
        commonPitfall:
          "Menghitung rotasi dari Kotak 4 yang bertipe lain, sehingga orientasi figur ke-5 meleset 90 derajat.",
      },
      {
        stepNumber: "03",
        title: "Analogi Spasial: Rotasi Jari-Jari, Inversi Pusat & Orbit Sudut (#63)",
        explanation:
          "Soal `#63` menyajikan format **Analogi Pasangan (`Kiri 1 → Kiri 2 :: Kanan 1 → ?`)** berunsur majemuk. Kuncinya menyalin tepat **tiga aturan serempak** dari ruas kiri ke ruas kanan: (1) seluruh jari-jari beserta ujung titiknya **berputar 90 derajat searah jarum jam**, (2) lingkaran pusat **berbalik warna** (`hitam ↔ putih`), dan (3) kotak sudut tepi **berpindah +1 sudut searah jarum jam**.",
        diagram: {
          kind: "spatial-cube-rot",
          title: "Panduan Audit Rotasi Spasial, Inversi & Pergeseran Sudut",
          caption:
            "Pecah transformasi figur kompleks menjadi rotasi kerangka + inversi warna + orbit tepi secara terpisah.",
        },
        formula:
          "Ruas Kiri = Ruas Kanan | Jari-Jari: `+90 deg CW` + Pusat: `Hitam ↔ Putih` + Kotak Tepi: `+1 Sudut CW`",
        contrastive: {
          incorrectApproach:
            "Hanya mengecek arah jari-jari lalu memilih opsi pertama tanpa mengecek apakah lingkaran pusat sudah berubah warna menjadi putih kosong.",
          correctApproach:
            "Periksa unsur paling mencolok dulu (**warna lingkaran pusat** → wajib putih kosong, langsung coret opsi berpusat hitam!), baru konfirmasi arah rotasi jari-jari +90 deg dan sudut kotak tepi.",
          reason:
            "Pada soal analogi kompleks, **inversi biner (`hitam ↔ putih`)** langsung menggugurkan separuh pengecoh hanya dalam 3 detik.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #63",
            timeTargetSec: 40,
            imageUrl: PHASE8_FIGURAL_ASSETS["cpns26_fig_cube_35"],
            problem:
              "Analisis hubungan antara dua gambar di ruas kiri, lalu terapkan pola yang identik pada ruas kanan untuk mengisi kotak (?):",
            options: [
              {
                id: "A",
                text: "Gambar A",
                isCorrect: true,
              },
              {
                id: "B",
                text: "Gambar B",
                isCorrect: false,
                trapReason: "Lingkaran pusat gagal terinversi warna atau arah sudut kotak tepi keliru.",
              },
              {
                id: "C",
                text: "Gambar C",
                isCorrect: false,
                trapReason: "Rotasi jari-jari terbalik 90 deg berlawanan jarum jam.",
              },
              {
                id: "D",
                text: "Gambar D",
                isCorrect: false,
                trapReason: "Kotak sudut tepi tetap diam atau bergeser 2 sudut alih-alih +1 sudut CW.",
              },
              {
                id: "E",
                text: "Gambar E",
                isCorrect: false,
                trapReason: "Salah satu komponen ujung jari-jari hilang atau tak berputar sinkron.",
              },
            ],
            steps: [
              "Ekstrak 3 aturan dari pasangan kiri: rotasi jari-jari `+90 deg CW`, pusat `hitam ↔ putih`, kotak tepi maju `+1 sudut CW`.",
              "Terapkan ke ruas kanan: cek dulu opsi berpusat **putih kosong**.",
              "Verifikasi arah jari-jari `+90 deg CW` serta sudut baru kotak tepi → `Gambar A` (`Opsi A`).",
            ],
            answer: "`Opsi A` (Gambar A)",
            shortcutNote:
              "Audit tercepat: cek `warna pusat` + `posisi kotak tepi` (2 detik) → bila sisa 1-2 opsi, baru verifikasi arah jari-jari!",
          },
        ],
        commonPitfall:
          "Tertipu orientasi cermin vertikal/horizontal padahal transformasi sesungguhnya adalah **rotasi +90 deg searah jarum jam**.",
      },
      {
        stepNumber: "04",
        title: "Lintasan Multi-Objek dalam Kisi Spasial 3x3 (#65)",
        explanation:
          "Soal `#65` menutup cluster Figural Spasial Paket 1 dengan sebuah **grid 3x3 bergerak (9 petak)** berisi tiga elemen sekaligus: **lingkaran hitam**, **petak arsir diagonal**, dan **tanda silang (X)**. Rahasia kecepatan pada grid bergerak bukan menebak wujud gambar ke-5 sekaligus, melainkan menomori petak `1..9` (kiri ke kanan, atas ke bawah) lalu melacak jalur **satu objek dulu**. Saat lingkaran hitam mendarat di **petak 8**, arsir diagonal di **petak 5 (tengah)**, dan tanda silang (`X`) di **petak 2**, kamu hanya perlu mengecek satu titik jangkar untuk mencoret empat opsi!",
        formula:
          "Grid `1..9` (Kiri→Kanan, Atas→Bawah) | Target Kotak 5: `Lingkaran Hitam = Petak 8` + `Arsir = Petak 5` + `Silang (X) = Petak 2`",
        contrastive: {
          incorrectApproach:
            "Mengikuti perpindahan ketiga simbol sekaligus dari kotak 1 ke 4 sehingga mata bingung mencampur posisi silang (`X`) dengan lingkaran hitam.",
          correctApproach:
            "Tunjuk pakai ujung jari/kursor jalur **lingkaran hitam saja** (`1 → 2 → 3 → 4 → target petak 8`), langsung gugurkan opsi di A-E yang lingkaran hitamnya bukan di `8`! Baru cek `petak 5` (`arsir`) dan `petak 2` (`X`).",
          reason:
            "Setiap simbol berjalan pada rel vektor independen di dalam kisi 3x3; melacak satu simbol per sapuan memotong kesalahan persepsi visual.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #65",
            timeTargetSec: 40,
            imageUrl: PHASE8_FIGURAL_ASSETS["cpns26_fig_cube_29"],
            problem:
              "Perhatikan kesinambungan susunan geometris pada deret gambar berikut. Tentukan gambar yang paling tepat di posisi (?):",
            options: [
              {
                id: "A",
                text: "Gambar A",
                isCorrect: false,
                trapReason: "Salah posisi minimal satu elemen pada petak target (8, 5, 2) di kisi 3x3.",
              },
              {
                id: "B",
                text: "Gambar B",
                isCorrect: false,
                trapReason: "Petak arsir diagonal tidak mendarat tepat di petak pusat (5) atau silang bergeser.",
              },
              {
                id: "C",
                text: "Gambar C",
                isCorrect: true,
              },
              {
                id: "D",
                text: "Gambar D",
                isCorrect: false,
                trapReason: "Lingkaran hitam meleset dari petak 8 (baris bawah tengah).",
              },
              {
                id: "E",
                text: "Gambar E",
                isCorrect: false,
                trapReason: "Tanda silang (X) tidak berada di petak 2 (baris atas tengah).",
              },
            ],
            steps: [
              "Beri indeks kisi `1-3` (atas), `4-6` (tengah), `7-9` (bawah). Telusuri **lingkaran hitam** saja → mendarat di **petak 8** (bawah tengah).",
              "Telusuri **petak arsir diagonal** dari kotak 1..4 → mendarat di **petak 5** (pusat grid).",
              "Telusuri **tanda silang (X)** → mendarat di **petak 2** (atas tengah). Kombinasi `(8, 5, 2)` terwujud sempurna di `Gambar C` (`Opsi C`).",
            ],
            answer: "`Opsi C` (Gambar C: lingkaran petak 8, arsir petak 5, silang X petak 2)",
            shortcutNote:
              "Cek posisi **tengah (petak 5)** dulu di A-E! Gambar yang petak tengahnya bukan arsir diagonal langsung dicoret dalam 2 detik!",
          },
        ],
        commonPitfall:
          "Tertukar arah langkah vertikal (`turun ke baris berikut`) vs gerak mundur (`wrap-around`) pada lintasan grid ketika melewati tepi kisi.",
      },
    ],
    strategyLadder: {
      basicLabel: "Basic (Pilah Atribut)",
      basic: "Jangan membaca gambar secara keseluruhan; bagi menjadi bangun luar, arsiran isi, warna inti, dan posisi sudut.",
      standardLabel: "Standard (Eliminasi Beruntun)",
      standard: "Gugurkan 2-3 opsi di A-E hanya berbekal 1 atribut paling menonjol (warna pusat / bentuk luar) sebelum cek detail lain.",
      shortcutLabel: "Shortcut (< 30 Detik)",
      shortcut: "Serial loncat `#62` → langsung lihat Kotak `1 → 3 → 5`; Kisi `#65` → kunci dulu simbol di petak pusat `5`!",
      analysis: "Pada Matriks Hitung 3x3 (#64), elemen hitam (+) dan elemen putih (-) kerap menggunakan dua operasi berlawanan secara bersamaan.",
    },
    decisionTree: [
      {
        step: "Tahap 1 · Diagnosa Format Spasial",
        question: "Bentuk figur apa yang sedang dihadapi?",
        branches: [
          {
            condition: "Matriks 3x3 (Latin Square vs Hitung Elemen)",
            outcome: "Cari Aturan Hilang Baris 3 atau Operasi `c1 +- c2`",
            rule: "Jika bentuk luar beragam 3 jenis, pakai Latin Square; jika dominan hitung jumlah titik/lingkaran, pisahkan hitam vs putih.",
          },
          {
            condition: "Deret Serial dengan Kotak 1 berbeda tipe dari Kotak 2",
            outcome: "Aktifkan Mode 2-Larik (`1 → 3 → 5`)",
            rule: "Abaikan kotak genap (2 & 4) saat menentukan target posisi ganjil ke-5.",
          },
        ],
      },
      {
        step: "Tahap 2 · Saring A-E di Bawah 20 Detik",
        question: "Atribut apa yang paling cepat mencoret pengecoh?",
        branches: [
          {
            condition: "Analogi transformasi majemuk (`#63`)",
            outcome: "Cek Warna Inversi Pusat (`Hitam ↔ Putih`) Dulu",
            rule: "Atribut biner membelah opsi separuh sebelum Anda perlu mengukur sudut rotasi jari-jari 90 derajat.",
          },
          {
            condition: "Grid bergerak multi-simbol (`#65`)",
            outcome: "Indeks `1..9`, Lacak 1 Simbol Pusat Dahulu",
            rule: "Jangan pernah melacak 3 objek serentak; telusuri petak arsir → petak lingkaran → petak X berurutan.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Soal #61-#65 adalah klaster khusus `TIU Figural Spasial` KepmenPANRB 2026 yang memberi poin cepat bila dikerjakan memakai eliminasi 1-atribut.",
      bumnApplication:
        "Melatih kecepatan pola abstrak matriks & rotasi spasial yang sangat umum muncul pada TKD Logical/Abstract BUMN & SHL.",
      lpdpScoringImpact:
        "Kemampuan memisahkan variabel warna hitam/putih dan orbit lintasan melatih fokus visual untuk kecepatan tes skolastik.",
    },
    questions: [
      {
        id: "m35-q1",
        difficulty: "Dasar",
        question:
          "Pada Matriks 3x3 berpola **Latin Square 3 atribut**, syarat utama pengisian kotak target `?` di Baris 3 & Kolom 3 adalah ...",
        options: [
          "Memilih kombinasi bentuk luar, pola isi, dan simbol tengah yang tepat sekali belum muncul di Baris 3 & Kolom 3",
          "Menjumlahkan seluruh sudut poligon Kolom 1 dan Kolom 2 menjadi poligon terbesar",
          "Menyalin persis simbol tengah dari sel pojok kiri atas tanpa melihat baris kedua",
          "Mengubah seluruh bentuk menjadi lingkaran berarsir gelap sebagai penutup kolom",
        ],
        correctAnswer:
          "Memilih kombinasi bentuk luar, pola isi, dan simbol tengah yang tepat sekali belum muncul di Baris 3 & Kolom 3",
        ruleReference: "Prinsip Latin Square 3x3 (#61)",
        explanation:
          "Dalam Latin Square, tiap varian atribut muncul tepat satu kali di setiap baris maupun kolom; target ? pasti mengisi atribut yang absen.",
      },
      {
        id: "m35-q2",
        difficulty: "Menengah",
        question:
          "Di matriks hitung elemen (`#64`), titik hitam memakai aturan `c1 + c2 = c3`, sedangkan lingkaran putih memakai `c1 - c2 = c3`. Bila Baris 3 memiliki `(2 hitam, 5 putih)` di Kolom 1 dan `(2 hitam, 2 putih)` di Kolom 2, targetnya memuat ...",
        options: [
          "4 titik hitam dan 3 lingkaran putih",
          "4 titik hitam dan 7 lingkaran putih",
          "0 titik hitam dan 3 lingkaran putih",
          "7 titik hitam total tanpa memisahkan warna",
        ],
        correctAnswer: "4 titik hitam dan 3 lingkaran putih",
        ruleReference: "Operasi Terpisah Elemen Hitam (+) vs Putih (-)",
        explanation:
          "Hitam: 2 + 2 = 4 titik hitam; Putih: 5 - 2 = 3 lingkaran putih.",
      },
      {
        id: "m35-q3",
        difficulty: "Menengah",
        question:
          "Ketika melihat deret 5 kotak di mana Kotak 1 & 3 seragam namun Kotak 2 & 4 bergambar figur lain (`#62`), langkah tercepat menentukan Kotak 5 (?) adalah ...",
        options: [
          "Melacak perubahan hanya pada larik ganjil `Kotak 1 → Kotak 3 → Kotak 5` dan mengabaikan 2 & 4",
          "Mengukur sudut putar dari Kotak 4 menuju Kotak 5 sebesar 45 derajat",
          "Menggabungkan bentuk Kotak 1 dan Kotak 2 menjadi figur hibrida pada Kotak 5",
          "Mencari jumlah sisi terbesar di antara kelima kotak secara acak",
        ],
        correctAnswer:
          "Melacak perubahan hanya pada larik ganjil `Kotak 1 → Kotak 3 → Kotak 5` dan mengabaikan 2 & 4",
        ruleReference: "Deteksi Deret Serial 2-Larik Berselang",
        explanation:
          "Pada seri 2-larik, sub-deret ganjil (1, 3, 5) berdiri sendiri secara independen dari sub-deret genap (2, 4).",
      },
      {
        id: "m35-q4",
        difficulty: "Dasar",
        question:
          "Pada soal Analogi Figural `#63`, ruas kiri memutar jari-jari `+90 deg CW`, membalik pusat `hitam ↔ putih`, dan memajukan kotak tepi `+1 sudut CW`. Bila ruas kanan berpusat hitam, target `?` wajib memiliki ...",
        options: [
          "Pusat berwarna putih kosong dengan kotak tepi maju +1 sudut searah jarum jam",
          "Pusat tetap berwarna hitam pekat demi simetri dengan figur awal kanan",
          "Jari-jari berputar 180 derajat berlawanan jarum jam dengan pusat hilang",
          "Kotak tepi bergerak mundur 2 sudut sambil mempertahankan arsir pusat",
        ],
        correctAnswer: "Pusat berwarna putih kosong dengan kotak tepi maju +1 sudut searah jarum jam",
        ruleReference: "Aturan Inversi Warna & Orbit Sudut",
        explanation:
          "Inversi pusat membalik warna hitam menjadi putih, disertai pergeseran +1 sudut kotak tepi dan rotasi +90 deg jari-jari.",
      },
      {
        id: "m35-q5",
        difficulty: "Lanjutan",
        question:
          "Pada deret kisi 3x3 (`#65`) dengan indeks petak 1..9 berisi lingkaran hitam, arsir diagonal, dan tanda silang `X`, strategi meminimalisasi salah lihat paling efektif adalah ...",
        options: [
          "Melacak perpindahan satu elemen per waktu hingga mendapat target `(petak 8, petak 5, petak 2)`",
          "Memotret hafalan seluruh kotak 1 sampai 4 sekaligus sebelum membaca A-E",
          "Menghitung jumlah garis hitam total pada semua petak kisi",
          "Hanya mengecek sudut kiri atas petak 1 di setiap pilihan A-E",
        ],
        correctAnswer:
          "Melacak perpindahan satu elemen per waktu hingga mendapat target `(petak 8, petak 5, petak 2)`",
        ruleReference: "Pelacakan Multi-Objek Terpisah di Grid 3x3",
        explanation:
          "Memisahkan rel masing-masing objek pada indeks 1..9 langsung memotong kekeliruan saat 3 simbol bergerak bersamaan.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m35-err1",
        flawLocation: "Membaca Serial 2-Larik Secara Berurutan (#62)",
        flawedWork:
          "Mencoba mencari rotasi dari Kotak 4 menuju Kotak 5 sehingga bingung kenapa bentuknya berubah drastis.",
        correctedWork:
          "Identifikasi Kotak 1, 3, 5 sebagai satu larik ganjil, lalu baca rotasi +90 deg CW, +1 titik bawah, dan fill hitam penuh dari 1 → 3 → 5.",
        reason: "Seri 2-larik memisahkan pola ganjil dan pola genap secara independen.",
      },
      {
        id: "m35-err2",
        flawLocation: "Menggabungkan Titik Hitam & Lingkaran Putih di Matriks (#64)",
        flawedWork:
          "Menjumlahkan total bulatan hitam dan putih (`c1 + c2 = c3`) padahal simbol putih berkurang.",
        correctedWork:
          "Hitung terpisah titik hitam (`c1 + c2 = 4`) dan lingkaran putih (`c1 - c2 = 3`) pada Baris 3.",
        reason: "Elemen berlainan warna di matriks TIU sering memakai operator kebalikan (+ vs -).",
      },
    ],
  },
  {
    id: "mod-36-skd-tiu-serial-analogi",
    moduleNumber: 36,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Visual & Logika (Paket 1 · 35 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 6 Soal TIU Figural",
    tone: "c-graphite",
    title: "TIU · Figural Serial, Analogi & Operasi XOR",
    subtitle:
      "Bedah 6 soal Figural Abstrak Paket 1 (#55-#60): Matriks tumpang-tindih XOR, deret 8-sektor bertingkat (+1,+2,+3,+4), analogi +2 kuadran & tukar warna, matriks penjumlahan lingkaran, rotasi -90 derajat, dan duplikasi elemen.",
    levelBadge: "Fase 8 · Bedah Figural #55-60",
    estimatedMinutes: 22,
    linkedExerciseType: "Abstract Reasoning",
    tags: [
      "skd",
      "bedah paket 1",
      "tiu",
      "figural",
      "serial",
      "analogi",
      "xor",
      "abstract reasoning",
    ],
    mentalModelIntro:
      "Enam soal pembuka subtes Figural Paket 1 (`#55` hingga `#60`) merupakan kombinasi **Matriks Operator Logika (`XOR` & Penjumlahan)**, **Serial Roda 8-Sektor**, dan **Analogi Kuadran/Elemen**. Soal paling krusial untuk dikuasai cepat di klaster ini ialah **Operasi Matriks XOR (#55)** serta **Roda 8-Sektor Akselerasi (#56)**: pada matriks `XOR`, ruas yang sama pada Kolom 1 & 2 saling meniadakan (lenyap) di Kolom 3; sedangkan pada deret 8-sektor, sektor hitam melompat tidak konstan melainkan bertingkat **`+1 → +2 → +3 → +4` sektor**!\n\nDengan memindai segmen tunggal pembeda pada XOR (#55), menghitung warna yang seragam per baris (#58), mengaudit atribut termudah sebelum detail sudut (#59-#60), dan memanfaatkan aturan pertukaran diagonal kuadran (+2 kuadran = seberang silang di #57), kamu bisa membidik kunci dari keenam SVG asli ini secara akurat tanpa terkejar stopwatch.",
    goldenRules: [
      "Aturan **Matriks XOR (Tumpang-Tindih Hapus)** di `#55`: elemen yang sama-sama muncul di Kolom 1 & 2 **MENGHILANG** di Kolom 3; elemen yang muncul di **SATU kotak saja** tetap bertahan!",
      "Waspadai loncatan bertingkat (**akselerasi +1, +2, +3, +4**) pada serial 8-sektor/lingkaran `#56`: jangan kira ia selalu tetap `+1` atau `+2`!",
      "Pada **Analogi Kuadran `#57`**, perpindahan `+2 kuadran` (setara `180 derajat` / diagonal berseberangan) selalu diiringi hukum seleksi warna: cek mana elemen yang berubah (`hitam ↔ putih`) dan mana yang tetap (`arsir`).",
      "Untuk soal **Analogi Penggandaan (`#60`)** dan **Rotasi Tangkai (`#59`)**, pisahkan figur atas vs figur bawah: pastikan figur atas yang tidak ikut berubah langsung mencoret opsi bermutasi di A-E!",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Matriks Operator XOR & Penjumlahan Lingkaran Sewarna (#55 & #58)",
        explanation:
          "Dua matriks di modul ini memakai cara kerja yang jauh berbeda dari Latin Square: `#55` menerapkan **Logika Boolean XOR** (`Kolom 1 XOR Kolom 2 = Kolom 3`) di mana garis atau petak yang bertumbukan identik di kolom 1 dan 2 langsung lenyap (`genap → hilang`, `ganjil → tampil`). Untuk cepat memeriksa A-E di `#55`, pilih **1 garis atau petak kecil paling unik** saja! Sementara `#58` jauh lebih ringan namun menyisipkan jebakan warna: tiap baris menjumlahkan jumlah lingkaran `Kolom 1 + Kolom 2 = Kolom 3` **mengikuti warna pada baris itu** (`Baris 1: 2+3=5 hitam`, `Baris 2: 1+4=5 putih`, maka `Baris 3: 3+4 = 7 lingkaran hitam` → `Gambar E`).",
        diagram: {
          kind: "figural-matrix-3x3",
          title: "Panduan Matriks XOR (Ganjil Bertahan) & Penjumlahan Elemen Sewarna",
          caption:
            "Aktifkan mode '3. Eliminasi XOR' untuk berlatih mendeteksi segmen yang muncul tepat sekali sebelum melihat A-E.",
        },
        formula:
          "XOR (#55): `Muncul 2x (Kol 1 & 2) → Hilang` | `Muncul 1x → Bertahan` || Jumlah Sewarna (#58): `Baris 3: 3 + 4 = 7 Lingkaran Hitam`",
        contrastive: {
          incorrectApproach:
            "Pada #55, menggambar ulang seluruh 9 ruas di kertas buram; pada #58, menghitung jumlah `7` lingkaran saja tanpa memastikan warnanya wajib hitam penuh.",
          correctApproach:
            "Di `#55`, lacak 2 segmen pembeda (mis. pojok kiri-atas dan diagonal tengah) untuk mencoret A-E tanpa menggambar ulang! Di `#58`, kunci sekaligus `(7 buah + warna hitam)`.",
          reason:
            "Distraktor #58 kerap menyajikan jumlah lingkaran `7` tetapi berwarna putih atau bervariasi, sementara distraktor XOR #55 hanya berbeda 1 ruas garis.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #55",
            timeTargetSec: 45,
            imageUrl: PHASE8_FIGURAL_ASSETS["w3_tiu_abs_06"],
            problem:
              "Cermati pola visual sembilan kotak berikut. Tentukan gambar yang paling akurat untuk melengkapi posisi bertanda tanya (?):",
            options: [
              {
                id: "A",
                text: "Gambar A",
                isCorrect: true,
              },
              {
                id: "B",
                text: "Gambar B",
                isCorrect: false,
                trapReason: "Masih mempertahankan elemen tumpang-tindih yang muncul di Kolom 1 dan Kolom 2.",
              },
              {
                id: "C",
                text: "Gambar C",
                isCorrect: false,
                trapReason: "Menghilangkan segmen unik yang seharusnya bertahan di hasil XOR.",
              },
              {
                id: "D",
                text: "Gambar D",
                isCorrect: false,
                trapReason: "Kelebihan atau kekurangan satu segmen di posisi baris tanda tanya.",
              },
              {
                id: "E",
                text: "Gambar E",
                isCorrect: false,
                trapReason: "Tertukar fungsi menjadi operasi OR (gabungan seluruh elemen) bukan XOR.",
              },
            ],
            steps: [
              "Validasi aturan **XOR** pada salah satu baris penuh di kiri-kanan: ruas yang ada di kedua petak awal menghilang di petak ke-3.",
              "Pilih 2 elemen penguji pada baris yang memuat tanda tanya (`?`), tentukan mana yang muncul **tepat 1x** (wajib ada) dan **2x** (wajib hilang).",
              "Saring `A..E` lewat elemen penguji → hanya `Gambar A` cocok 100% tanpa selisih 1 ruas pun.",
            ],
            answer: "`Opsi A` (Gambar A)",
            shortcutNote:
              "Jangan cek semua garis XOR! Cek 1 elemen yang tampil di KEDUANYA (harus hilang) dan 1 elemen yang cuma di SATU petak (harus muncul)!",
          },
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #58",
            timeTargetSec: 25,
            imageUrl: PHASE8_FIGURAL_ASSETS["arch_figural_031"],
            problem:
              "Tentukan figur yang tepat untuk melengkapi matriks 3x3 berikut:",
            options: [
              {
                id: "A",
                text: "Gambar A",
                isCorrect: false,
                trapReason: "Jumlah lingkaran tidak sama dengan 7 buah pada warna hitam.",
              },
              {
                id: "B",
                text: "Gambar B",
                isCorrect: false,
                trapReason: "Menampilkan jumlah atau warna lingkaran yang menyalahi aturan baris.",
              },
              {
                id: "C",
                text: "Gambar C",
                isCorrect: false,
                trapReason: "Jumlah lingkaran di bawah atau di atas 7 buah.",
              },
              {
                id: "D",
                text: "Gambar D",
                isCorrect: false,
                trapReason: "Salah warna atau tidak berjumlah tepat 7 lingkaran hitam.",
              },
              {
                id: "E",
                text: "Gambar E",
                isCorrect: true,
              },
            ],
            steps: [
              "Audit Baris 1: `2 hitam + 3 hitam = 5 hitam`. Audit Baris 2: `1 putih + 4 putih = 5 putih`.",
              "Eksekusi Baris 3 (seluruhnya lingkaran hitam): `3 + 4 = 7 lingkaran hitam`.",
              "Pilih figur dengan tepat 7 lingkaran hitam penuh (`Gambar E`, `Opsi E`).",
            ],
            answer: "`Opsi E` (Gambar E: tepat 7 lingkaran hitam)",
            shortcutNote:
              "Hitung `3 + 4 = 7` + pastikan **hitam penuh** → selesai dalam 15 detik!",
          },
        ],
        commonPitfall:
          "Tertukar antara operasi **OR** (menggabungkan semua garis) dan **XOR** (yang kembar saling menghapus!) pada Soal `#55`.",
      },
      {
        stepNumber: "02",
        title: "Serial Roda 8-Sektor Bertingkat & Rotasi Biner (-90 deg CCW) (#56 & #59)",
        explanation:
          "Dua deret serial di klaster Abstrak (`#56` & `#59`) menuntut ketepatan arah gerak jarum jam (`CW` vs `CCW`) dan deteksi akselerasi lompatan. Pada `#56`, roda 8-sektor memiliki **tiga gerak simultan**: (1) sektor hitam melompat searah jarum jam dengan akselerasi **`+1, +2, +3, +4` sektor**; (2) sektor arsir diagonal mundur konstan **`-1` sektor CCW**; dan (3) tangkai titik luar maju **`+3` sektor CW**. Pada `#59`, lingkaran besar berbatang menempel berputar **`90 deg berlawanan jarum jam (CCW)`** (`kanan → atas → kiri → bawah`), sembari lingkaran kecil berganti warna selang-seling **`putih → hitam → putih → hitam`**.",
        diagram: {
          kind: "figural-serial-analogy",
          title: "Simulator Deret Berputaran Sudut + Warna Biner Bergantian",
          caption:
            "Latih memisahkan gerakan rotasi batang utama dari ritme warna selang-seling agar pilihan jawaban terkunci lewat 2 langkah eliminasi.",
        },
        formula:
          "8-Sektor (#56): `Hitam (+1,+2,+3,+4 CW)` | `Arsir (-1 CCW)` | `Tangkai (+3 CW)` || Serial (#59): `Batang ke Bawah (90 CCW)` + `Titik Hitam`",
        contrastive: {
          incorrectApproach:
            "Menganggap sektor hitam #56 berputar tetap +2 setiap kotak, atau lupa mengubah arah rotasi #59 dari searah jarum jam (kanan→bawah) menjadi berlawanan jarum jam (kanan→atas→kiri→bawah).",
          correctApproach:
            "Ukur minimal 2 lompatan berurutan (`Kotak 1 → 2` dan `2 → 3 → 4`) untuk mendeteksi akselerasi `+1, +2, +3, +4`, lalu cek posisi tangkai luar + arsir diagonal untuk mengunci satu-satunya opsi sah (`Gambar B`). Di `#59`, ikuti jam arah terbalik `kanan → atas → kiri → bawah`!",
          reason:
            "Kekeliruan arah `CW vs CCW` tepat menghasilkan arah sebaliknya (`atas vs bawah`), yang hampir selalu dipajang oleh pembuat soal pada salah satu distraktor.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #56",
            timeTargetSec: 45,
            imageUrl: PHASE8_FIGURAL_ASSETS["ext_abstract_reasoning_102"],
            problem:
              "Amati urutan figur dari kotak pertama hingga terakhir. Pilihlah gambar yang paling sesuai untuk mengisi posisi (?):",
            options: [
              {
                id: "A",
                text: "Gambar A",
                isCorrect: false,
                trapReason: "Sektor hitam hanya bergeser konstan, bukan akselerasi +4 sektor di langkah terakhir.",
              },
              {
                id: "B",
                text: "Gambar B",
                isCorrect: true,
              },
              {
                id: "C",
                text: "Gambar C",
                isCorrect: false,
                trapReason: "Sektor arsir diagonal berputar searah jarum jam alih-alih -1 berlawanan jarum jam.",
              },
              {
                id: "D",
                text: "Gambar D",
                isCorrect: false,
                trapReason: "Posisi tangkai titik luar meleset dari lompatan +3 sektor searah jarum jam.",
              },
              {
                id: "E",
                text: "Gambar E",
                isCorrect: false,
                trapReason: "Kombinasi sektor hitam dan arsir menumpuk atau keluar dari aturan masing-masing.",
              },
            ],
            steps: [
              "Beri indeks 8 sektor melingkar (`1..8` CW). Lacak **tangkai titik luar** terlebih dulu: lompatan konstan **`+3` CW** (`4 langkah = +12 mod 8 = +4 posisi awal`).",
              "Lacak **sektor arsir diagonal**: gerak konstan **`-1` CCW** (`4 langkah`). Coret opsi yang salah arsir/tangkai.",
              "Lacak **sektor hitam penuh**: maju `+1` (1→2), `+2` (2→3), `+3` (3→4), maka ke kotak 5 maju **`+4` CW** → tepat cocok di `Gambar B` (`Opsi B`).",
            ],
            answer: "`Opsi B` (Gambar B)",
            shortcutNote:
              "Cari selalu komponen yang lompatannya **konstan paling mudah** (tangkai `+3` atau arsir `-1`) untuk mencoret 3 opsi sebelum menghitung `+1,+2,+3,+4`!",
          },
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #59",
            timeTargetSec: 25,
            imageUrl: PHASE8_FIGURAL_ASSETS["arch_figural_009"],
            problem:
              "Tentukan gambar lanjutan yang tepat untuk urutan ke-4 berikut:",
            options: [
              {
                id: "A",
                text: "Gambar A",
                isCorrect: true,
              },
              {
                id: "B",
                text: "Gambar B",
                isCorrect: false,
                trapReason: "Lingkaran kecil di samping masih berwarna putih alih-alih berganti hitam.",
              },
              {
                id: "C",
                text: "Gambar C",
                isCorrect: false,
                trapReason: "Batang menempel menghadap ke atas atau samping, bukan ke bawah (-90 deg CCW dari kiri).",
              },
              {
                id: "D",
                text: "Gambar D",
                isCorrect: false,
                trapReason: "Orientasi rotasi batang terbalik searah jarum jam.",
              },
              {
                id: "E",
                text: "Gambar E",
                isCorrect: false,
                trapReason: "Elemen utama dan warna lingkaran kecil tertukar aturan langkah ke-4.",
              },
            ],
            steps: [
              "Lacak arah batang menempel pada lingkaran hitam besar: `kanan (1) → atas (2) → kiri (3) → bawah (4)` (`-90 deg CCW`).",
              "Lacak ritme biner lingkaran kecil samping: `putih (1) → hitam (2) → putih (3) → hitam (4)`.",
              "Pilih opsi dengan batang menghadap **bawah** dan lingkaran kecil **hitam** → `Gambar A` (`Opsi A`).",
            ],
            answer: "`Opsi A` (Gambar A: batang ke bawah + lingkaran kecil hitam)",
            shortcutNote:
              "`Putih - Hitam - Putih → wajib Hitam` + batang ke `Bawah`: tes cepat 10 detik langsung mengunci `Gambar A`!",
          },
        ],
        commonPitfall:
          "Tertukar antara sudut +90 derajat searah jarum jam dan -90 derajat berlawanan jarum jam pada tangkai `#59`, serta lupa memeriksa lompatan ke-3 (`+3`) pada `#56`.",
      },
      {
        stepNumber: "03",
        title: "Analogi 4 Kuadran: Rotasi +2 Kuadran & Tukar Warna Selektif (#57)",
        explanation:
          "Soal `#57` menghadirkan figur persegi empat kuadran (`Kiri-Atas, Kanan-Atas, Kanan-Bawah, Kiri-Bawah`). Menggeser seluruh isi sebanyak **`+2 kuadran searah jarum jam`** secara geometris setara dengan **pertukaran diagonal seberang** (`Kiri-Atas ↔ Kanan-Bawah` dan `Kanan-Atas ↔ Kiri-Bawah`)! Yang membuat soal ini tajam ialah aturan kedua: elemen **hitam penuh ↔ putih kosong** bertukar warna, sedangkan elemen **arsir diagonal TETAP** bertahan sebagai arsir!",
        formula:
          "`+2 Kuadran CW` ≡ `Tukar Diagonal 180 deg` | Hukum Warna Selektif: `Hitam ↔ Putih` & `Arsir Diagonal = Tetap`",
        contrastive: {
          incorrectApproach:
            "Membalik seluruh warna termasuk bidang **arsir diagonal** menjadi putih atau hitam, atau hanya memindahkan kuadran sebesar +1 langkah (90 derajat).",
          correctApproach:
            "Ukur perubahan warna pada kuadran diagonal seberang ruas kiri dulu: kenali bahwa **arsir diagonal tidak terinversi** (tetap arsir diagonal di posisi seberang), lalu pindahkan semua ke kuadran diagonal + tukar hitam ↔ putih!",
          reason:
            "Pengecoh klasik analogi warna selalu membalik atribut netral (`arsir`) yang seharusnya kebal terhadap aturan inversi biner.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #57",
            timeTargetSec: 40,
            imageUrl: PHASE8_FIGURAL_ASSETS["v3_abs_clk_04"],
            problem:
              "Analisis hubungan antara dua gambar di ruas kiri, lalu terapkan pola yang identik pada ruas kanan untuk mengisi kotak (?):",
            options: [
              {
                id: "A",
                text: "Gambar A",
                isCorrect: true,
              },
              {
                id: "B",
                text: "Gambar B",
                isCorrect: false,
                trapReason: "Gagal mempertahankan elemen arsir diagonal yang seharusnya kebal terhadap pembalikan warna.",
              },
              {
                id: "C",
                text: "Gambar C",
                isCorrect: false,
                trapReason: "Pergeseran hanya +1 kuadran (90 deg) alih-alih +2 kuadran (berseberangan diagonal).",
              },
              {
                id: "D",
                text: "Gambar D",
                isCorrect: false,
                trapReason: "Warna hitam penuh dan putih kosong gagal bertukar sesudah berpindah kuadran.",
              },
              {
                id: "E",
                text: "Gambar E",
                isCorrect: false,
                trapReason: "Posisi diagonal salah satu kuadran tertukar dengan pencerminan horizontal biasa.",
              },
            ],
            steps: [
              "Baca pasangan kiri: setiap kuadran pindah **`+2 kuadran CW`** (menyilang ke kuadran diagonalnya).",
              "Cek warna sesudah pindah: **hitam ↔ putih** bertukar, tetapi **arsir diagonal tetap arsir diagonal**.",
              "Terapkan tepat pada figur kanan → hanya `Gambar A` cocok di keempat kuadran (`Opsi A`).",
            ],
            answer: "`Opsi A` (Gambar A)",
            shortcutNote:
              "Cari di posisi mana **arsir diagonal** berakhir (`seberang diagonal posisi awal`) → langsung gugurkan opsi yang arsiran pindahannya hilang atau salah kuadran!",
          },
        ],
        commonPitfall:
          "Tertipu pencerminan kiri-kanan (`refleksi horizontal`) dengan rotasi `+2 kuadran` (`rotasi 180 derajat`). Pada refleksi, kuadran berpindah ke samping kiri/kanan, sedangkan pada `+2 kuadran`, setiap kuadran melompat menyilang ke sudut diagonal seberang!",
      },
      {
        stepNumber: "04",
        title: "Analogi Dekomposisi Elemen Atas Tetap vs Bawah Duplikasi (#60)",
        explanation:
          "Soal `#60` menutup klaster Figural Paket 1 dengan bentuk **Analogi Pasangan Berstruktur Vertikal (`Atas / Bawah`)**. Pada pasangan kiri → kanan, elemen bagian **atas** sama sekali **tidak berubah** bentuk maupun warnanya, sementara elemen kecil di bagian **bawah** bertambah dari **`1 buah → 2 buah sejajar`**. Terapkan tepat pada figur kedua: **segitiga siku-siku hitam di atas wajib tetap 1 dan utuh**, sedangkan **oval vertikal hitam di bawah mengganda menjadi 2 buah sejajar** (`Gambar A`).",
        formula:
          "Dekomposisi Atas-Bawah (#60): `Elemen Atas = Tetap (1x Segitiga Siku-Siku Hitam)` | `Elemen Bawah = Duplikasi 1 → 2x Oval Hitam Sejajar`",
        contrastive: {
          incorrectApproach:
            "Menduplikasi elemen atas ikut menjadi dua buah atau mengubah orientasi segitiga siku-siku di kanan karena terbiasa mencari rotasi.",
          correctApproach:
            "Cek bagian **ATAS** dahulu untuk langsung mencoret opsi yang segitiga siku-sikunya berubah/berlipat, baru pastikan bagian **BAWAH** berisi tepat `2 oval hitam vertikal sejajar`.",
          reason:
            "Soal analogi sederhana seperti #60 memberi poin tercepat (15 detik!) asalkan kamu tidak berlebihan menduga adanya transformasi rotasi.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #60",
            timeTargetSec: 20,
            imageUrl: PHASE8_FIGURAL_ASSETS["arch_figural_004"],
            problem:
              "Tentukan gambar yang tepat berdasarkan analogi pola pasangan berikut:",
            options: [
              {
                id: "A",
                text: "Gambar A",
                isCorrect: true,
              },
              {
                id: "B",
                text: "Gambar B",
                isCorrect: false,
                trapReason: "Jumlah elemen oval hitam di bawah belum berganda menjadi dua sejajar.",
              },
              {
                id: "C",
                text: "Gambar C",
                isCorrect: false,
                trapReason: "Elemen segitiga siku-siku atas ikut berubah warna, orientasi, atau ukuran.",
              },
              {
                id: "D",
                text: "Gambar D",
                isCorrect: false,
                trapReason: "Susunan elemen bawah bertumpuk vertikal atau berbeda bentuk oval.",
              },
              {
                id: "E",
                text: "Gambar E",
                isCorrect: false,
                trapReason: "Terbalik: menggandakan segitiga atas alih-alih menggandakan oval bawah.",
              },
            ],
            steps: [
              "Bandingkan pasangan kiri: elemen atas **konstan (tidak berubah)**, elemen kecil bawah menjadi **2 buah sejajar**.",
              "Pada pasangan kanan, kunci **segitiga siku-siku hitam di atas** tetap 1 buah identik.",
              "Ubah **oval vertikal hitam di bawah** menjadi **2 buah sejajar** → `Gambar A` (`Opsi A`).",
            ],
            answer: "`Opsi A` (Gambar A: segitiga siku-siku hitam atas + 2 oval hitam sejajar di bawah)",
            shortcutNote:
              "Atas **TETAP** + Bawah **x2 Sejajar** = bonus 15 detik wajib benar 100%!",
          },
        ],
        commonPitfall:
          "Membuang waktu memeriksa sudut rotasi segitiga di A-E pada soal #60 padahal elemen atas murni statis (invarian).",
      },
    ],
    strategyLadder: {
      basicLabel: "Basic (Tandai Operasi Utama)",
      basic: "Kenali segera jenis mesin pola: Boolean XOR (#55), Jumlah Sewarna (#58), 8-Sektor (#56), atau Diagonal Kuadran (#57).",
      standardLabel: "Standard (Uji 1 Segmen & Arsir Kebal)",
      standard: "Untuk XOR gunakan tes 2 segmen kritis; untuk kuadran periksa elemen arsir yang kebal tukar warna.",
      shortcutLabel: "Shortcut (< 25 Detik)",
      shortcut: "Cek bagian konstan dulu (#60 atas tetap) atau elemen bergerak terbersih (#56 tangkai +3) sebelum komponen kompleks.",
      analysis: "Pada 8-sektor multi-komponen, setiap elemen bergerak bebas dengan kecepatan sudut sendiri (+1/+2/+3/+4 vs -1 vs +3).",
    },
    decisionTree: [
      {
        step: "Tahap 1 · Diagnosa Matriks Abstrak vs Roda Sektor",
        question: "Jenis visual apa yang muncul di soal?",
        branches: [
          {
            condition: "Matriks 3x3 garis/petak bertumpuk atau kumpulan lingkaran",
            outcome: "Uji Baris 1-2: `XOR (Hilang Kembar)` atau `Jumlah Sewarna`",
            rule: "Pastikan warna ikut terkunci (`Baris 3 hitam semua`) dan XOR tidak tertukar dengan gabungan OR.",
          },
          {
            condition: "Lingkaran bersektor / persegi 4 kuadran",
            outcome: "Lacak Setiap Lapisan Secara Terpisah",
            rule: "Cek akselerasi `+1, +2, +3, +4` atau cek pindah diagonal `+2 kuadran` + warna tetap arsir.",
          },
        ],
      },
      {
        step: "Tahap 2 · Validasi Arah & Pengecoh Cepat",
        question: "Komponen mana yang paling cepat menggugurkan 3-4 opsi?",
        branches: [
          {
            condition: "Ada warna selang-seling (`putih → hitam`) atau bagian invarian (`atas tetap`)",
            outcome: "Coret Opsi Salah Warna / Salah Invarian Dahulu",
            rule: "Di #59 & #60 atribut warna dan elemen invarian memangkas 60% kandidat sebelum mengecek detail akhir.",
          },
          {
            condition: "Analogi kuadran (`#57`)",
            outcome: "Tukar Diagonal (`+2 Kuadran`) Berbeda dengan Refleksi Samping",
            rule: "Selalu uji apakah kuadran kiri-atas berakhir di kanan-bawah (diagonal), bukan di kanan-atas (refleksi).",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Soal #55-#60 mengisi paruh pertama Abstract & Figural Reasoning SKD Paket 1, memberi cadangan waktu berharga bagi TKP jika tuntas <= 35 detik/soal.",
      bumnApplication:
        "Sangat identik dengan soal Abstract Reasoning matrix XOR dan multi-layer dial tests di rekrutmen RBB BUMN & PCPM BI.",
      lpdpScoringImpact:
        "Kelincahan melihat transformasi diagonal +2 kuadran dan operasi XOR melatih pengenalan pola logis cepat.",
    },
    questions: [
      {
        id: "m36-q1",
        difficulty: "Dasar",
        question:
          "Pada Matriks 3x3 beraturan **XOR** (`Kolom 1 XOR Kolom 2 = Kolom 3` seperti Soal `#55`), jika sebuah ruas garis muncul di Kolom 1 DAN juga muncul di posisi sama pada Kolom 2, status ruas itu di Kolom 3 adalah ...",
        options: [
          "Menghilang (tidak tampil karena tumpang-tindih saling meniadakan)",
          "Menebal dua kali lipat dan berubah warna menjadi arsir diagonal",
          "Tetap tampil utuh seperti operasi gabungan himpunan OR",
          "Berpindah turun ke baris di bawahnya sambil berputar 90 derajat",
        ],
        correctAnswer: "Menghilang (tidak tampil karena tumpang-tindih saling meniadakan)",
        ruleReference: "Logika Boolean XOR Figural (#55)",
        explanation:
          "Operasi XOR mempertahankan elemen yang muncul ganjil (hanya di Kolom 1 ATAU Kolom 2 saja), sedangkan elemen yang kembar di keduanya lenyap.",
      },
      {
        id: "m36-q2",
        difficulty: "Menengah",
        question:
          "Dalam serial 8-sektor (`#56`), sektor hitam penuh bergerak maju searah jarum jam sebesar `+1`, lalu `+2`, lalu `+3` sektor. Untuk mengisi Kotak ke-5, loncatan sektor hitam berikutnya adalah ...",
        options: ["+4 sektor searah jarum jam", "+3 sektor berlawanan jarum jam", "+5 sektor melompati pusat", "+1 sektor konstan"],
        correctAnswer: "+4 sektor searah jarum jam",
        ruleReference: "Pola Akselerasi Sektor Bertingkat (#56)",
        explanation:
          "Deret loncatan +1, +2, +3 mengikuti progresi aritmetika +1 per langkah, sehingga langkah keempat ke Kotak ke-5 wajib +4 sektor CW.",
      },
      {
        id: "m36-q3",
        difficulty: "Menengah",
        question:
          "Pada Analogi Kuadran `#57`, isi keempat kuadran berpindah **`+2 kuadran searah jarum jam`** sambil membalik hitam ↔ putih (arsir tetap). Posisi tujuan elemen dari kuadran Kiri-Atas adalah ...",
        options: [
          "Kanan-Bawah (menyilang diagonal) dengan hitam-putih terbalik dan arsir tetap",
          "Kanan-Atas (bergeser satu langkah kanan) tanpa mengubah warna",
          "Kiri-Bawah (pencerminan vertikal) sambil membalik arsir menjadi hitam",
          "Tetap di Kiri-Atas tetapi ukurannya diperbesar dua kali lipat",
        ],
        correctAnswer: "Kanan-Bawah (menyilang diagonal) dengan hitam-putih terbalik dan arsir tetap",
        ruleReference: "Geometri +2 Kuadran = Pertukaran Diagonal (#57)",
        explanation:
          "Geser +2 kuadran CW dari Kiri-Atas (Kiri-Atas → Kanan-Atas → Kanan-Bawah) setara persis dengan menyilang 180 derajat ke diagonal seberang.",
      },
      {
        id: "m36-q4",
        difficulty: "Dasar",
        question:
          "Di matriks penjumlahan lingkaran (`#58`), Baris 1 memuat `2+3 = 5` hitam, Baris 2 memuat `1+4 = 5` putih, dan Baris 3 diawali `3` hitam serta `4` hitam. Target Baris 3 Kolom 3 wajib berisi ...",
        options: ["7 lingkaran hitam penuh", "7 lingkaran putih kosong", "1 lingkaran hitam penuh", "7 persegi arsir diagonal"],
        correctAnswer: "7 lingkaran hitam penuh",
        ruleReference: "Penjumlahan Jumlah & Kunci Warna Baris (#58)",
        explanation:
          "Baris 3 menjumlahkan 3 + 4 = 7 buah dan mempertahankan warna asli baris ketiga yaitu lingkaran hitam penuh.",
      },
      {
        id: "m36-q5",
        difficulty: "Lanjutan",
        question:
          "Pada serial 4 kotak `#59`: batang menempel di kanan (1), atas (2), kiri (3), sementara titik pendamping berwarna putih (1), hitam (2), putih (3). Kondisi kotak ke-4 yang tepat adalah ...",
        options: [
          "Batang menghadap ke bawah (-90 deg CCW) dan titik pendamping berwarna hitam",
          "Batang menghadap ke bawah (-90 deg CCW) dan titik pendamping tetap putih",
          "Batang kembali ke kanan (+90 deg CW) dan titik berwarna hitam",
          "Batang menghadap ke atas sambil menghilangkan titik pendamping",
        ],
        correctAnswer: "Batang menghadap ke bawah (-90 deg CCW) dan titik pendamping berwarna hitam",
        ruleReference: "Kombinasi Rotasi -90 CCW + Biner Bergantian (#59)",
        explanation:
          "Arah batang berputar 90 deg CCW (kanan → atas → kiri → bawah), dan warna lingkaran kecil bergantian menjadi hitam.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m36-err1",
        flawLocation: "Membaca Pindah +2 Kuadran sebagai Refleksi Samping (#57)",
        flawedWork:
          "Memilih Gambar yang memindahkan elemen Kiri-Atas ke Kanan-Atas serta ikut mengubah petak arsir diagonal menjadi putih kosong.",
        correctedWork:
          "Pindah +2 kuadran CW membawa Kiri-Atas menyilang diagonal ke Kanan-Bawah, membalik hanya hitam ↔ putih dan membiarkan arsir diagonal tetap utuh.",
        reason: "Banyak pengecoh memadukan rotasi separuh (+1) dan mutasi warna netral agar terlihat rapi namun salah hukum soal.",
      },
      {
        id: "m36-err2",
        flawLocation: "Mengabaikan Akselerasi Loncatan di Serial 8-Sektor (#56)",
        flawedWork:
          "Mengira sektor hitam melompat tetap +2 sektor hingga kotak ke-5 sehingga memilih sektor yang keliru posisi.",
        correctedWork:
          "Catat besar loncatan antarkotak berurutan (`+1`, lalu `+2`, lalu `+3`) agar loncatan ke kotak 5 terbaca tepat `+4` sektor CW.",
        reason: "Selalu ukur minimal 3 transisi awal sebelum menyimpulkan loncatan rotasi sektor bersifat konstan.",
      },
    ],
  },
];
