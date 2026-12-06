import type { LearningModule } from "../../types/modules";

export const PHASE4_MODULES: LearningModule[] = [
  {
    id: "mod-13-silogisme-kuantor",
    moduleNumber: 13,
    phaseNumber: 4,
    phaseName: "Fase 4: Silogisme, Analitis & Figural",
    tone: "c-sapphire",
    title: "Silogisme Kategorik, Kuantor & Diagram Venn",
    subtitle:
      "Menguasai makna formal kuantor Semua/Sebagian/Tidak Ada, 4 hukum kesimpulan sah, aturan coret term tengah, dan anti-jebakan konversi ilegal.",
    levelBadge: "Fase 4 · Modul 13",
    estimatedMinutes: 20,
    linkedExerciseType: "Logical Reasoning",
    tags: [
      "Silogisme Kategorik",
      "Kuantor Logika",
      "Diagram Venn",
      "Term Tengah",
      "Konversi Ilegal",
    ],
    mentalModelIntro:
      "Soal silogisme sering mengecoh peserta bukan karena bahasanya rumit, melainkan karena kebiasaan percakapan sehari-hari bertabrakan dengan aturan logika formal. Dalam obrolan santai, jika seseorang berkata 'sebagian peserta hadir', kita otomatis menganggap sebagian lainnya absen. Dalam logika formal ujian CPNS TIU, BUMN, dan LPDP, kata **'sebagian'** hanya bermakna **'minimal satu'** dan sama sekali tidak menjamin adanya kelompok lain yang tidak hadir.\n\nAgar kebal terhadap opini pribadi maupun pengetahuan umum di luar teks, ubahlah setiap premis menjadi **gambar lingkaran himpunan (Diagram Venn)**. Ketika Anda melihat `Semua A adalah B` sebagai lingkaran `A` yang seluruhnya berada di dalam lingkaran `B`, seketika terlihat jelas mengapa `Semua B adalah A` salah dan mengapa dua premis 'Sebagian' gagal menyambungkan dua himpunan. Logika tidak lagi ditebak lewat perasaan kalimat, melainkan dibuktikan secara visual.",
    goldenRules: [
      "Pahami 3 kuantor secara ketat: `Semua A adalah B` berarti lingkaran `A` penuh di dalam `B`; `Sebagian A adalah B` berarti minimal `1` anggota `A` ada di `B` (tidak wajib ada `A` di luar `B`); `Tidak ada A yang B` berarti `A` dan `B` terpisah total.",
      "Hafalkan 4 hukum kombinasi premis: `Semua + Semua` sahkan `Semua`; `Semua + Sebagian` sahkan `Sebagian`; `Sebagian + Sebagian` TIDAK SAH; dan `Dua premis negatif` TIDAK SAH.",
      "Term tengah (middle term) hanya boleh dicoret jika minimal sekali terdistribusi (menjadi subjek kalimat `Semua` atau bagian kalimat `Tidak ada`). Dua premis `Semua A = M` dan `Semua C = M` tidak boleh dicoret!",
      "Dilarang keras membalik `Semua A adalah B` menjadi `Semua B adalah A`. Pernyataan yang boleh dibalik langsung hanyalah `Sebagian A adalah B` dan `Tidak ada A yang B`.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "3 Kuantor Inti & Pembacaan Presisi pada Diagram Venn",
        explanation:
          "Setiap premis silogisme kategorik menghubungkan dua himpunan (misal `A` dan `B`) menggunakan salah satu dari tiga kuantor baku:\n\n- **Universal Afirmatif (`Semua / Setiap / Seluruh A adalah B`)**: seluruh lingkaran `A` terkurung di dalam lingkaran `B` (`A ⊆ B`).\n- **Partikular Afirmatif (`Sebagian / Ada / Beberapa A adalah B`)**: lingkaran `A` dan `B` memiliki minimal satu titik irisan (`A ∩ B ≠ ∅`). Ingat kaidah emas: dalam logika formal, 'sebagian' berarti **sekurang-kurangnya satu**, sehingga secara logis masih membuka kemungkinan seluruh `A` adalah `B`.\n- **Universal Negatif (`Tidak ada A yang B` / `Semua A bukan B`)**: lingkaran `A` dan `B` terpisah sepenuhnya tanpa satu pun irisan (`A ∩ B = ∅`).",
        diagram: {
          kind: "venn-syllogism",
          title: "Peta Interaktif Diagram Venn 3 Kuantor & Silogisme Transitif",
          caption:
            "Klik setiap tab kuantor untuk melihat hubungan lingkaran himpunan, kesimpulan yang sah, serta jebakan balik yang terlarang.",
        },
        formula:
          "Semua A = B: Lingkaran `A` penuh di dalam `B` (`A ⊆ B`) | Sebagian A = B: Minimal `1` anggota `A` ada di `B` (`A ∩ B ≠ ∅`) | Tidak Ada A = B: Lingkaran `A` dan `B` saling lepas (`A ∩ B = ∅`) | Makna Sebagian: Tidak otomatis berarti 'sebagian lain tidak'",
        contrastive: {
          incorrectApproach:
            "Dari premis tunggal 'Sebagian peserta seminar membawa laptop', langsung menyimpulkan 'Sebagian peserta seminar tidak membawa laptop'.",
          correctApproach:
            "Dari 'Sebagian peserta seminar membawa laptop', yang pasti benar hanyalah 'Minimal satu peserta seminar membawa laptop' (atau 'Ada pembawa laptop yang merupakan peserta seminar').",
          reason:
            "Dalam logika formal, kuantor eksistensial (`∃`) hanya menjamin keberadaan minimal satu anggota, tidak pernah membatasi apakah sisanya di luar atau di dalam himpunan.",
        },
        examples: [
          {
            problem:
              "Diketahui premis tunggal: 'Sebagian peserta seminar membawa laptop.' Manakah di antara pernyataan (i) 'Minimal satu peserta seminar membawa laptop' dan (ii) 'Sebagian peserta seminar tidak membawa laptop' yang PASTI benar?",
            steps: [
              "Terjemahkan kuantor 'Sebagian' ke definisi logika formal: `∃x (Peserta(x) ∧ MembawaLaptop(x))`, yaitu minimal satu peserta membawa laptop.",
              "Uji (i): identik dengan definisi formal -> PASTI BENAR.",
              "Uji (ii): jika ternyata 100% peserta membawa laptop, premis awal tetap bernilai benar (karena 100% memenuhi 'minimal satu'), namun (ii) menjadi salah -> TIDAK PASTI BENAR.",
            ],
            answer: "`Hanya pernyataan (i) yang pasti benar`",
          },
        ],
        commonPitfall:
          "Mengira kata 'beberapa' atau 'sementara' berbeda makna dari 'sebagian'. Dalam soal TIU dan TPA, kata `ada`, `beberapa`, `sebagian`, dan `sementara` semuanya merujuk pada kuantor partikular yang sama.",
      },
      {
        stepNumber: "02",
        title: "4 Hukum Penarikan Kesimpulan Sah pada Silogisme Kategorik",
        explanation:
          "Ketika menggabungkan dua premis yang saling terhubung melalui term tengah, kuantor kesimpulan selalu mengikuti **hukum pihak terlemah** (partikular lebih lemah dari universal; negatif lebih lemah dari positif):\n\n1. **Semua + Semua ⇒ Semua** (`Semua A adalah B` dan `Semua B adalah C` menyimpulkan `Semua A adalah C`).\n2. **Semua + Sebagian ⇒ Sebagian** (`Semua B adalah C` dan `Sebagian A adalah B` menyimpulkan `Sebagian A adalah C`). Jika salah satu premis negatif (`Semua + Tidak Ada`), kesimpulan wajib negatif (`Tidak Ada`).\n3. **Sebagian + Sebagian ⇒ TIDAK SAH** (tidak dapat ditarik kesimpulan pasti, karena dua irisan bisa jatuh pada anggota yang berbeda sama sekali).\n4. **Negatif + Negatif ⇒ TIDAK SAH** (mengetahui `A` terpisah dari `B` dan `B` terpisah dari `C` tidak memberi petunjuk apa pun apakah `A` beririsan dengan `C` atau tidak).",
        formula:
          "Semua + Semua: Sah menyimpulkan kuantor `Semua` | Semua + Sebagian: Sah menyimpulkan kuantor `Sebagian` | Sebagian + Sebagian: Tidak dapat ditarik kesimpulan pasti | Dua Premis Negatif: Tidak dapat ditarik kesimpulan pasti",
        examples: [
          {
            problem:
              "Premis 1: Semua pegawai divisi audit menguasai akuntansi.\nPremis 2: Sebagian lulusan teknik adalah pegawai divisi audit.\nTarik kesimpulan yang sah.",
            steps: [
              "Identifikasi kuantor: Premis 1 adalah `Semua`, Premis 2 adalah `Sebagian` -> kuantor kesimpulan wajib `Sebagian`.",
              "Identifikasi term tengah: `pegawai divisi audit` (menjadi subjek `Semua` di Premis 1, sehingga terdistribusi penuh).",
              "Karena ada lulusan teknik di dalam lingkaran `pegawai audit` dan seluruh `pegawai audit` berada di dalam `menguasai akuntansi`, maka lulusan teknik tersebut pasti menguasai akuntansi.",
            ],
            answer: "`Sebagian lulusan teknik menguasai akuntansi.`",
          },
          {
            problem:
              "Premis 1: Sebagian karyawan perusahaan X bekerja lembur.\nPremis 2: Sebagian orang yang bekerja lembur mendapat bonus.\nApakah dapat disimpulkan 'Sebagian karyawan perusahaan X mendapat bonus'?",
            steps: [
              "Identifikasi kuantor: Premis 1 `Sebagian` dan Premis 2 `Sebagian`.",
              "Buat model penyangkal: misalkan karyawan perusahaan X yang lembur adalah Andi, sedangkan orang lembur yang mendapat bonus berasal dari perusahaan Y (Budi).",
              "Kedua premis tetap terpenuhi, tetapi nol karyawan perusahaan X mendapat bonus.",
            ],
            answer: "`Tidak sah; tidak dapat ditarik kesimpulan yang pasti.`",
          },
        ],
        commonPitfall:
          "Tergoda menarik kesimpulan dari dua premis negatif karena jawabannya 'terasa benar secara pengetahuan umum' (misal 'Tidak ada kucing adalah ikan' + 'Tidak ada burung adalah ikan' -> 'Tidak ada kucing adalah burung'). Dalam tes logika, kesimpulan harus lahir murni dari struktur premis, bukan dari ensiklopedia di kepala kita.",
      },
      {
        stepNumber: "03",
        title: "Hukum Coret Term Tengah (Middle Term) & Jebakan Predikat Bersama",
        explanation:
          "Teknik cepat yang populer di bimbel TIU adalah **mencoret istilah yang sama di kedua premis** (term tengah `M`). Teknik ini sangat cepat, tetapi memiliki satu syarat mutlak yang sering dilupakan: **term tengah `M` hanya boleh dicoret jika minimal pada satu premis ia terdistribusi** (berada di belakang kata `Semua` atau muncul dalam kalimat `Tidak ada`).\n\nJika `M` hanya menjadi predikat pada dua kalimat `Semua` (`Semua A adalah M` dan `Semua C adalah M`), lingkaran `A` dan lingkaran `C` sama-sama berada di dalam wadah besar `M`, tetapi keduanya bisa beririsan, terpisah, atau salah satunya di dalam yang lain. Kondisi ini disebut *Fallacy of the Undistributed Middle*: **term tengah tidak boleh dicoret dan tidak ada kesimpulan pasti antara `A` dan `C`**.",
        formula:
          "Syarat Coret: Term tengah `M` wajib terdistribusi minimal sekali | Pola Transitif: `Semua A adalah M` dan `Semua M adalah C` | Cacat Predikat: `Semua A = M` dan `Semua C = M` tidak bisa dicoret | Uji Cepat Venn: Gambarkan dua kemungkinan posisi `A` dan `C`",
        contrastive: {
          incorrectApproach:
            "Melihat 'Semua dosen adalah sarjana' dan 'Semua peneliti di lab ini adalah sarjana', lalu mencoret kata 'sarjana' dan menyimpulkan 'Semua dosen adalah peneliti di lab ini'.",
          correctApproach:
            "Kenali bahwa 'sarjana' menjadi predikat di kedua premis `Semua` (tidak terdistribusi). Lingkaran `Dosen` dan `Peneliti` sama-sama di dalam `Sarjana`, tetapi hubungannya tidak ditentukan.",
          reason:
            "Kesamaan kategori induk (`Sarjana`) tidak pernah membuktikan bahwa dua subkelompok di dalamnya saling sama atau saling beririsan.",
        },
        examples: [
          {
            problem:
              "Premis 1: Semua analis data menggunakan Python.\nPremis 2: Semua pengguna Python memahami logika pemrograman.\nTentukan kesimpulan sahnya.",
            steps: [
              "Term tengah adalah `pengguna Python` (muncul sebagai predikat di P1 dan subjek `Semua` di P2).",
              "Karena menjadi subjek `Semua` di P2, term tengah terdistribusi dan SAH dicoret.",
              "Rantai himpunan: `Analis Data ⊆ Pengguna Python ⊆ Memahami Logika Pemrograman`.",
            ],
            answer: "`Semua analis data memahami logika pemrograman.`",
          },
          {
            problem:
              "Premis 1: Semua dosen adalah sarjana.\nPremis 2: Semua peneliti di laboratorium ini adalah sarjana.\nApakah ada kesimpulan pasti tentang hubungan dosen dan peneliti?",
            steps: [
              "Gambarkan lingkaran besar `Sarjana`. Letakkan `Dosen` di dalamnya dan `Peneliti` juga di dalamnya.",
              "Kita bisa menggambar `Dosen` dan `Peneliti` terpisah total maupun tumpang tindih; kedua gambar mematuhi Premis 1 dan 2.",
              "Karena tidak ada satu konfigurasi tunggal yang dipaksa premis, tidak ada kesimpulan pasti.",
            ],
            answer: "`Tidak dapat ditarik kesimpulan pasti mengenai hubungan dosen dan peneliti.`",
          },
        ],
        commonPitfall:
          "Mencoret kata kembar secara mekanis tanpa melihat apakah posisinya subjek atau predikat. Selalu cek apakah rantai mengalir `A -> M -> C` (boleh dicoret) atau menabrak di ujung `A -> M <- C` (dilarang dicoret).",
      },
      {
        stepNumber: "04",
        title: "Jebakan Konversi Ilegal (`Semua A = B`) vs Konversi yang Sah",
        explanation:
          "Salah satu jebakan opsi terlaris di TIU adalah membalik posisi subjek dan predikat pada kalimat `Semua`. Ingat perbedaan sifat simetris ketiga kuantor berikut:\n\n- **`Semua A adalah B` TIDAK simetris**: dilarang dibalik menjadi `Semua B adalah A` (semua paus adalah mamalia, tetapi tidak semua mamalia adalah paus!). Pengubahan yang SAH adalah **kontraposisinya**: `Semua yang bukan B adalah bukan A` (atau `Tidak ada bukan-B yang merupakan A`), serta `Sebagian B adalah A` (dengan asumsi standar himpunan `A` tidak kosong).\n- **`Sebagian A adalah B` SIMETRIS**: sah dibalik menjadi `Sebagian B adalah A` karena irisan `A ∩ B` sama dengan `B ∩ A`.\n- **`Tidak ada A yang B` SIMETRIS**: sah dibalik menjadi `Tidak ada B yang A` karena dua lingkaran yang terpisah bersifat timbal balik.",
        formula:
          "Konversi Ilegal: `Semua A = B` tidak boleh dibalik jadi `Semua B = A` | Konversi Sah Sebagian: `Sebagian A = B` setara `Sebagian B = A` | Konversi Sah Negatif: `Tidak ada A yang B` setara `Tidak ada B yang A` | Ekuivalen Kontraposisi: `Semua A = B` setara `Semua bukan-B adalah bukan-A`",
        examples: [
          {
            problem:
              "Diketahui premis: 'Semua arsitek di firma ini adalah lulusan perguruan tinggi negeri.' Evaluasi validitas pernyataan: (a) Semua lulusan PTN adalah arsitek di firma ini; (b) Tidak ada arsitek di firma ini yang bukan lulusan PTN.",
            steps: [
              "Modelkan `Arsitek Firma ⊆ Lulusan PTN`.",
              "Cek (a): membalik menjadi `Lulusan PTN ⊆ Arsitek Firma` -> SALAH (konversi ilegal; mayoritas lulusan PTN bukan arsitek di firma itu).",
              "Cek (b): jika seluruh `Arsitek Firma` berada di dalam `Lulusan PTN`, maka mustahil ada arsitek firma di luar `Lulusan PTN` -> SAH dan ekuivalen 100%.",
            ],
            answer: "`(a) Tidak sah, (b) Sah`",
          },
        ],
        commonPitfall:
          "Tertipu saat premis memuat kata `Semua ... yang tidak ...`. Ubah kalimat `Semua A adalah B` menjadi kontraposisi `Semua bukan-B adalah bukan-A` saat bertemu premis kedua yang berbentuk negatif (`Sebagian X bukan B` -> `Sebagian X bukan A`).",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Dasar (Membaca Ulang Kalimat)",
      basic:
        "Membaca premis berulang kali dan memilih opsi yang terdengar paling masuk akal menurut kebiasaan bahasa sehari-hari.",
      standardLabel: "Cara Standar (4 Hukum Kuantor + Coret Aman)",
      standard:
        "Menentukan kuantor hasil berdasarkan hukum pihak terlemah (`Semua + Sebagian -> Sebagian`), lalu mengecek arah alur term tengah sebelum mencoret.",
      shortcutLabel: "Trik 30 Detik (Sketsa 3 Lingkaran Venn + Cek Penyangkal)",
      shortcut:
        "Coret langsung opsi berkuantor `Semua` jika ada premis `Sebagian`, sketsa kasar lingkaran `A ⊆ B`, lalu uji satu contoh penyangkal cepat untuk mematahkan opsi jebakan dalam 20 detik.",
      analysis:
        "Mengandalkan intuisi bahasa sehari-hari pada silogisme kategorik hampir selalu menjebak pada soal `Sebagian + Sebagian` dan `Undistributed Middle`. Mengombinasikan 4 hukum kuantor dengan uji cepat Diagram Venn mendongkrak akurasi mendekati 100%.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Audit Pasangan Kuantor Kedua Premis",
        question: "Kombinasi kuantor apa yang muncul pada Premis 1 dan Premis 2?",
        branches: [
          {
            condition: "Sebagian + Sebagian, atau Negatif + Negatif",
            outcome: "Langsung curigai 'Tidak dapat ditarik kesimpulan yang pasti'",
            rule: "Cek apakah kedua premis benar-benar terpisah; jika iya, mustahil lahir kesimpulan kategorik yang sah.",
          },
          {
            condition: "Semua + Sebagian (atau Semua + Semua / Semua + Tidak Ada)",
            outcome: "Lanjut ke Langkah 2 untuk mengecek keterhubungan term tengah",
            rule: "Jika ada satu premis `Sebagian`, langsung eliminasi semua opsi yang diawali kata `Semua`.",
          },
        ],
      },
      {
        step: "Langkah 2: Audit Arah Term Tengah & Konversi",
        question: "Apakah term tengah terdistribusi minimal di satu premis?",
        branches: [
          {
            condition: "Term tengah mengalir berantai (`A -> M` dan `M -> C`, atau `M` pada `Tidak ada`)",
            outcome: "Coret term tengah `M` dan baca hubungan ujung ke ujung (`A` ke `C`)",
            rule: "Jangan pernah membalik hasil `Semua A adalah C` menjadi `Semua C adalah A`.",
          },
          {
            condition: "Term tengah hanya menjadi predikat di kedua premis `Semua` (`A -> M` dan `C -> M`)",
            outcome: "Dilarang mencoret `M` -> hubungan `A` dan `C` tidak dapat ditentukan",
            rule: "Gunakan sketsa dua lingkaran kecil di dalam satu lingkaran besar `M` untuk memastikan.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Penalaran Logis (Silogisme Kategorik) adalah menu utama SKD CPNS TIU bagian Kemampuan Verbal (rata-rata 4 sampai 6 soal). Soal jenis `Semua + Sebagian` dengan negasi di premis kedua (`Baroco`) sering menjadi penentu kelulusan passing grade.",
      bumnApplication:
        "Subtes Logical Reasoning pada TKD BUMN sering menyajikan silogisme dalam konteks kebijakan perusahaan, standar K3, atau syarat karyawan untuk menguji objektivitas deduksi tanpa bias asumsi pribadi.",
      lpdpScoringImpact:
        "TBS LPDP Penalaran Verbal menuntut ketepatan mutlak dalam membedakan kesimpulan yang PASTI sah versus yang hanya MUNGKIN benar. Menguasai konversi ilegal dan aturan term tengah menghindari jebakan skor negatif atau kehilangan poin kritis.",
    },
    questions: [
      {
        id: "m13-q1",
        difficulty: "Dasar",
        question:
          "Premis 1: Semua anggota tim riset wajib mengikuti pelatihan etika.\nPremis 2: Sebagian mahasiswa pascasarjana adalah anggota tim riset.\nKesimpulan yang sah adalah...",
        options: [
          "Semua yang mengikuti pelatihan etika adalah mahasiswa pascasarjana.",
          "Sebagian anggota tim riset bukan mahasiswa pascasarjana.",
          "Semua mahasiswa pascasarjana wajib mengikuti pelatihan etika.",
          "Sebagian mahasiswa pascasarjana wajib mengikuti pelatihan etika.",
        ],
        correctAnswer:
          "Sebagian mahasiswa pascasarjana wajib mengikuti pelatihan etika.",
        ruleReference: "Hukum Semua + Sebagian -> Sebagian & Coret Term Tengah",
        explanation:
          "Kombinasi `Semua` + `Sebagian` menghasilkan kuantor `Sebagian`. Term tengah `anggota tim riset` menjadi subjek `Semua` di Premis 1 sehingga sah dicoret. Anggota mahasiswa pascasarjana yang masuk tim riset otomatis wajib mengikuti pelatihan etika.",
      },
      {
        id: "m13-q2",
        difficulty: "Dasar",
        question:
          "Premis 1: Semua kendaraan dinas berwarna hitam.\nPremis 2: Tidak ada kendaraan berwarna hitam yang boleh diparkir di halaman depan.\nKesimpulan yang sah adalah...",
        options: [
          "Tidak ada kendaraan dinas yang boleh diparkir di halaman depan.",
          "Semua kendaraan yang diparkir di halaman depan bukan milik kantor.",
          "Semua kendaraan berwarna hitam adalah kendaraan dinas.",
          "Sebagian kendaraan dinas boleh diparkir di halaman depan.",
        ],
        correctAnswer:
          "Tidak ada kendaraan dinas yang boleh diparkir di halaman depan.",
        ruleReference: "Silogisme Universal Negatif (Semua + Tidak Ada -> Tidak Ada)",
        explanation:
          "Lingkaran `Kendaraan Dinas` berada sepenuhnya di dalam `Kendaraan Hitam`, sedangkan `Kendaraan Hitam` terpisah total dari `Boleh Parkir di Halaman Depan`. Akibatnya, `Kendaraan Dinas` juga terpisah total dari `Boleh Parkir di Halaman Depan`.",
      },
      {
        id: "m13-q3",
        difficulty: "Menengah",
        question:
          "Premis 1: Sebagian pelamar beasiswa fasih berbahasa Jepang.\nPremis 2: Sebagian orang yang fasih berbahasa Jepang pernah tinggal di Tokyo.\nKesimpulan yang PASTI benar adalah...",
        options: [
          "Semua pelamar beasiswa pernah tinggal di Tokyo.",
          "Tidak ada pelamar beasiswa yang pernah tinggal di Tokyo.",
          "Tidak dapat ditarik kesimpulan yang pasti mengenai pelamar beasiswa dan Tokyo.",
          "Sebagian pelamar beasiswa pernah tinggal di Tokyo.",
        ],
        correctAnswer:
          "Tidak dapat ditarik kesimpulan yang pasti mengenai pelamar beasiswa dan Tokyo.",
        ruleReference: "Hukum 3 Silogisme: Sebagian + Sebagian Tidak Sah",
        explanation:
          "Kedua premis berkuantor `Sebagian`, sehingga term tengah `fasih berbahasa Jepang` tidak pernah terdistribusi penuh. Kelompok pelamar beasiswa yang fasih bahasa Jepang bisa saja berbeda total dari kelompok penutur bahasa Jepang yang pernah tinggal di Tokyo.",
      },
      {
        id: "m13-q4",
        difficulty: "Menengah",
        question:
          "Premis 1: Semua pengembang perangkat lunak bekerja dengan komputer.\nPremis 2: Semua desainer grafis bekerja dengan komputer.\nKesimpulan yang sah dari kedua premis tersebut adalah...",
        options: [
          "Tidak ada pengembang perangkat lunak yang merupakan desainer grafis.",
          "Tidak dapat disimpulkan hubungan antara pengembang perangkat lunak dan desainer grafis.",
          "Sebagian pengembang perangkat lunak adalah desainer grafis.",
          "Semua pengembang perangkat lunak adalah desainer grafis.",
        ],
        correctAnswer:
          "Tidak dapat disimpulkan hubungan antara pengembang perangkat lunak dan desainer grafis.",
        ruleReference: "Fallacy of the Undistributed Middle (Term Tengah Predikat Ganda)",
        explanation:
          "Baik `Pengembang` maupun `Desainer` berada di dalam lingkaran besar `Bekerja dengan Komputer`. Namun premis tidak menjelaskan apakah kedua lingkaran kecil itu beririsan atau saling terpisah, sehingga tidak ada kesimpulan pasti tentang hubungan keduanya.",
      },
      {
        id: "m13-q5",
        difficulty: "Lanjutan",
        question:
          "Premis 1: Semua peserta yang lulus tahap wawancara memiliki portofolio lengkap.\nPremis 2: Sebagian pelamar posisi analis tidak memiliki portofolio lengkap.\nKesimpulan yang sah adalah...",
        options: [
          "Sebagian pelamar posisi analis tidak lulus tahap wawancara.",
          "Tidak ada peserta yang lulus tahap wawancara berasal dari pelamar posisi analis.",
          "Semua pelamar posisi analis tidak lulus tahap wawancara.",
          "Sebagian pelamar posisi analis lulus tahap wawancara.",
        ],
        correctAnswer:
          "Sebagian pelamar posisi analis tidak lulus tahap wawancara.",
        ruleReference: "Kontraposisi Universal + Premis Partikular Negatif",
        explanation:
          "Ubah Premis 1 ke kontraposisinya: `Semua yang tidak memiliki portofolio lengkap pasti tidak lulus tahap wawancara`. Gabungkan dengan Premis 2 (`Sebagian pelamar posisi analis tidak memiliki portofolio lengkap`): maka sebagian pelamar analis tersebut pasti tidak lulus tahap wawancara. (Perhatikan: pilihan yang menyatakan sebagian pelamar lulus wawancara keliru karena 'sebagian tidak punya' tidak menjamin ada sebagian lain yang punya atau lulus).",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m13-e1",
        flawLocation: "Membalik kalimat universal (Konversi Ilegal)",
        flawedWork:
          "Premis: `Semua manajer memiliki sertifikasi kepemimpinan` dan `Rani memiliki sertifikasi kepemimpinan`. Kesimpulan: `Rani adalah manajer`.",
        correctedWork:
          "Tidak dapat disimpulkan bahwa Rani adalah manajer; Rani bisa saja merupakan staf atau konsultan yang juga memiliki sertifikasi kepemimpinan.",
        reason:
          "`Semua A adalah B` menempatkan `A` di dalam `B`, tetapi anggota `B` (seperti Rani) dapat berada di bagian luar lingkaran `A`.",
      },
      {
        id: "m13-e2",
        flawLocation: "Menarik kesimpulan dari dua premis negatif",
        flawedWork:
          "Premis: `Tidak ada reptil yang menyusui` dan `Tidak ada burung yang menyusui`. Kesimpulan logis formal: `Tidak ada reptil yang merupakan burung`.",
        correctedWork:
          "Secara struktur silogisme formal murni, dua premis negatif (`Tidak ada A yang B` dan `Tidak ada C yang B`) tidak menghasilkan kesimpulan sah mengenai hubungan `A` dan `C`.",
        reason:
          "Meskipun fakta biologi menyatakan reptil bukan burung, struktur logika premis tidak memuat informasi hubungan antara reptil dan burung (bandingkan jika 'burung' diganti 'kadal': kedua premis tetap benar, padahal semua kadal adalah reptil!).",
      },
    ],
  },
  {
    id: "mod-14-logika-proposisi",
    moduleNumber: 14,
    phaseNumber: 4,
    phaseName: "Fase 4: Silogisme, Analitis & Figural",
    tone: "c-sapphire",
    title: "Implikasi, Ekuivalensi, Modus Ponens & Tollens",
    subtitle:
      "Menguasai hukum ketat 'Jika p maka q', Modus Ponens-Tollens, ekuivalensi kontraposisi & disjungsi, Hukum De Morgan, serta anti-sesat pikir.",
    levelBadge: "Fase 4 · Modul 14",
    estimatedMinutes: 22,
    linkedExerciseType: "Logical Reasoning",
    tags: [
      "Implikasi",
      "Modus Ponens",
      "Modus Tollens",
      "Kontraposisi",
      "Hukum De Morgan",
    ],
    mentalModelIntro:
      "Kalimat bersyarat `Jika p, maka q` (`p → q`) adalah tulang punggung penalaran deduktif di seluruh ujian seleksi nasional. Secara intuitif, kalimat ini terasa sangat sederhana, namun justru di sinilah peserta paling sering tergelincir karena menganggap tanda panah `→` bekerja dua arah.\n\nAnggap implikasi `p → q` seperti **jalan satu arah**. Jika pintu masuk `p` terjadi, Anda WAJIB sampai di tujuan `q` (**Modus Ponens**). Jika tujuan `q` tidak tercapai (`~q`), Anda pasti tidak pernah melewati pintu masuk `p` (**Modus Tollens**). Namun, jika tujuan `q` terjadi, belum tentu Anda datang lewat pintu `p`, karena mungkin ada jalan masuk lain menuju `q`! Sekali Anda menghormati hukum jalan satu arah ini, seluruh soal ekuivalensi, negasi, dan penarikan kesimpulan majemuk menjadi sangat mekanis dan bebas ragu.",
    goldenRules: [
      "Tiga pola penarikan kesimpulan sah dari implikasi: **Modus Ponens** (`p → q`, `p` ⇒ `q`), **Modus Tollens** (`p → q`, `~q` ⇒ `~p`), dan **Silogisme Hipotetis** (`p → q`, `q → r` ⇒ `p → r`).",
      "Dua ekuivalensi wajib hafal luar kepala: `p → q ≡ ~q → ~p` (**Kontraposisi**: balik urutan lalu negasikan keduanya) dan `p → q ≡ ~p ∨ q` (**Disjungsi**: negasi `p` ATAU `q`).",
      "Hukum De Morgan membalik penghubung saat dinegasikan: `~(p ∧ q) ≡ ~p ∨ ~q` dan `~(p ∨ q) ≡ ~p ∧ ~q`. Ingkaran implikasi BUKAN implikasi lagi, melainkan **`~(p → q) ≡ p ∧ ~q`** (`p` terjadi TETAPI `q` gagal).",
      "Waspadai dua sesat pikir klasik: mengetahui `q` benar TIDAK menyimpulkan `p` benar (*affirming the consequent*), dan mengetahui `~p` benar TIDAK menyimpulkan `~q` benar (*denying the antecedent*).",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Makna Ketat `p → q` & 3 Pola Penarikan Kesimpulan Sah",
        explanation:
          "Dalam logika proposisi, implikasi `p → q` ('Jika `p`, maka `q`') disebut sebuah janji bersyarat: `p` adalah **anteseden** (syarat cukup) dan `q` adalah **konsekuen** (syarat perlu). Janji `p → q` hanya dianggap **dilanggar (bernilai SALAH)** apabila `p` benar tetapi `q` salah.\n\nDari sifat ketat tersebut lahir tiga aturan inferensi yang 100% sah:\n1. **Modus Ponens (Maju)**: diketahui `p → q` dan `p` benar, maka sah disimpulkan `q` benar.\n2. **Modus Tollens (Mundur dengan Negasi)**: diketahui `p → q` dan `~q` benar (`q` tidak terjadi), maka sah disimpulkan `~p` benar (`p` pasti tidak terjadi).\n3. **Silogisme Hipotetis (Rantai)**: diketahui `p → q` dan `q → r`, maka sah disimpulkan `p → r` (dan jika digabung dengan `~r`, langsung menyimpulkan `~p`).",
        diagram: {
          kind: "logic-implication",
          title: "Papan Alur Inferensi Implikasi, Kontraposisi & Jebakan Konvers",
          caption:
            "Amati perbedaan jalur panah sah (Modus Ponens, Modus Tollens, Kontraposisi) melawan jalur putus-putus terlarang (Konvers dan Invers).",
        },
        formula:
          "Modus Ponens: `p ⇒ q` dan `p` sah menyimpulkan `q` | Modus Tollens: `p ⇒ q` dan `~q` sah menyimpulkan `~p` | Silogisme Hipotetis: `p ⇒ q` dan `q ⇒ r` sah menyimpulkan `p ⇒ r` | Nilai Salah Implikasi: Hanya salah jika `p` benar dan `q` salah",
        examples: [
          {
            problem:
              "Premis 1: Jika hujan turun deras, maka jalan protokol tergenang.\nPremis 2: Jalan protokol tidak tergenang.\nTarik kesimpulan yang sah.",
            steps: [
              "Definisikan proposisi: `p` = hujan turun deras, `q` = jalan protokol tergenang.",
              "Tulis struktur premis: `p → q` dan `~q`.",
              "Terapkan Modus Tollens: dari `p → q` dan `~q`, sah disimpulkan `~p`.",
            ],
            answer: "`Hujan tidak turun deras.`",
          },
          {
            problem:
              "Premis 1: Jika anggaran disetujui, maka proyek jembatan dimulai.\nPremis 2: Jika proyek jembatan dimulai, maka jalur alternatif dibuka.\nPremis 3: Jalur alternatif tidak dibuka.\nTarik kesimpulan yang sah.",
            steps: [
              "Simbolkan: `p` = anggaran disetujui, `q` = proyek jembatan dimulai, `r` = jalur alternatif dibuka.",
              "Rangkai Premis 1 dan 2 dengan Silogisme Hipotetis: `p → q` dan `q → r` menghasilkan `p → r`.",
              "Gabungkan `p → r` dengan Premis 3 (`~r`) memakai Modus Tollens -> diperoleh `~p` (dan juga `~q`).",
            ],
            answer: "`Anggaran tidak disetujui.`",
          },
        ],
        commonPitfall:
          "Terkecoh variasi susunan kalimat bahasa Indonesia seperti '`q` apabila `p`' atau '`q` jika `p`'. Ingat bahwa klausa setelah kata **'jika' / 'apabila' / 'bila'** SELALU merupakan `p` (anteseden), meski ditulis di bagian belakang kalimat!",
      },
      {
        stepNumber: "02",
        title: "Ekuivalensi Wajib: Kontraposisi (`~q → ~p`) & Disjungsi (`~p ∨ q`)",
        explanation:
          "Dua pernyataan disebut **ekuivalen secara logis** (`≡`) jika keduanya selalu memiliki nilai kebenaran yang persis sama pada semua keadaan. Pada ujian TIU dan LPDP, opsi jawaban sering menyembunyikan kesimpulan `p → q` dalam salah satu dari dua wajah ekuivalennya:\n\n1. **Kontraposisi (`p → q ≡ ~q → ~p`)**: balik posisi `p` dan `q`, lalu negasikan keduanya sekaligus.\n2. **Ekuivalensi Disjungsi (`p → q ≡ ~p ∨ q`)**: negasikan bagian depan (`~p`), ganti 'jika... maka...' menjadi kata **`atau`**, lalu biarkan bagian belakang (`q`) tetap utuh.\n\nPerhatikan bahwa **Konvers (`q → p`)** dan **Invers (`~p → ~q`)** saling ekuivalen satu sama lain, tetapi **TIDAK ekuivalen** dengan pernyataan asal `p → q`.",
        formula:
          "Kontraposisi: `p ⇒ q` ekuivalen mutlak dengan `~q ⇒ ~p` | Bentuk Disjungsi: `p ⇒ q` ekuivalen dengan `~p ∨ q` | Bukan Ekuivalen: Konvers `q ⇒ p` dan Invers `~p ⇒ ~q` tidak setara | Uji Cepat: Balik urutan lalu negasikan kedua sisi untuk kontraposisi",
        contrastive: {
          incorrectApproach:
            "Mencari ekuivalensi 'Jika server terganggu, maka transaksi tertunda' lalu memilih 'Jika server tidak terganggu, maka transaksi tidak tertunda' (Invers).",
          correctApproach:
            "Balik urutan dan negasikan keduanya (Kontraposisi): 'Jika transaksi tidak tertunda, maka server tidak terganggu', atau bentuk disjungsi: 'Server tidak terganggu atau transaksi tertunda'.",
          reason:
            "Invers (`~p → ~q`) salah secara logis karena transaksi tetap bisa tertunda oleh penyebab lain (misal gangguan jaringan bank tujuan) meskipun server utama normal.",
        },
        examples: [
          {
            problem:
              "Tuliskan dua pernyataan yang secara logis EKUIVALEN dengan: 'Jika server mengalami gangguan, maka transaksi nasabah tertunda.'",
            steps: [
              "Tetapkan `p` = server mengalami gangguan, `q` = transaksi nasabah tertunda.",
              "Bentuk 1 (Kontraposisi `~q → ~p`): 'Jika transaksi nasabah tidak tertunda, maka server tidak mengalami gangguan.'",
              "Bentuk 2 (Disjungsi `~p ∨ q`): 'Server tidak mengalami gangguan atau transaksi nasabah tertunda.'",
            ],
            answer:
              "`(1) Jika transaksi nasabah tidak tertunda, maka server tidak mengalami gangguan` dan `(2) Server tidak mengalami gangguan atau transaksi nasabah tertunda`",
          },
        ],
        commonPitfall:
          "Salah mengubah implikasi menjadi disjungsi dengan menegasi bagian belakang (`p ∨ ~q`) alih-alih bagian depan (`~p ∨ q`). Hafalkan pola singkat: **Depan Negasi, Tengah Atau, Belakang Utuh (`~p ∨ q`)**.",
      },
      {
        stepNumber: "03",
        title: "Hukum De Morgan & Ingkaran (Negasi) Pernyataan Majemuk",
        explanation:
          "Menentukan **ingkaran (negasi)** dari pernyataan majemuk adalah soal langganan TIU dan TPA yang mudah meraih poin sempurna asalkan memakai tiga rumus baku:\n\n- **Hukum De Morgan Konjungsi (`DAN`)**: `~(p ∧ q) ≡ ~p ∨ ~q`. Agar pernyataan 'A dan B' menjadi salah, cukup salah satunya salah (`~p` ATAU `~q`).\n- **Hukum De Morgan Disjungsi (`ATAU`)**: `~(p ∨ q) ≡ ~p ∧ ~q`. Agar 'A atau B' menjadi salah, keduanya harus salah (`~p` DAN `~q`).\n- **Ingkaran Implikasi**: `~(p → q) ≡ p ∧ ~q`. Ingat definisi awal: janji `p → q` hanya terbantahkan jika syarat `p` terpenuhi **DAN** akibat `q` tidak terjadi (`p ∧ ~q`).\n- **Ingkaran Kuantor**: ingkaran `Semua x bersifat P` adalah `Ada / Sebagian x TIDAK bersifat P` (BUKAN `Semua x tidak bersifat P`!).",
        formula:
          "De Morgan DAN: `~(p ∧ q) ≡ ~p ∨ ~q` | De Morgan ATAU: `~(p ∨ q) ≡ ~p ∧ ~q` | Ingkaran Implikasi: `~(p ⇒ q) ≡ p ∧ ~q` (bukan implikasi lagi) | Ingkaran Kuantor: `~(Semua)` adalah `Ada/Sebagian ... tidak`",
        examples: [
          {
            problem:
              "Tentukan ingkaran (negasi) dari pernyataan: 'Jika hari ini libur nasional, maka semua loket layanan tutup.'",
            steps: [
              "Identifikasi `p` = hari ini libur nasional, `q` = semua loket layanan tutup.",
              "Tentukan ingkaran `q`: ingkaran dari `semua ... tutup` adalah `ada/sebagian loket layanan yang tidak tutup` (`~q`).",
              "Terapkan rumus ingkaran implikasi `~(p → q) ≡ p ∧ ~q`.",
              "Rangkai kalimat: 'Hari ini libur nasional dan ada (sebagian) loket layanan yang tidak tutup.'",
            ],
            answer:
              "`Hari ini libur nasional dan ada loket layanan yang tidak tutup.`",
            shortcutNote:
              "Setiap kali soal meminta INGKARAN dari kalimat 'Jika... maka...', langsung coret semua opsi yang masih mengandung kata 'Jika... maka...'!",
          },
          {
            problem:
              "Tentukan ingkaran dari pernyataan: 'Budi lulus tes tulis dan diterima di divisi keuangan.'",
            steps: [
              "Bentuk pernyataan adalah konjungsi `p ∧ q`.",
              "Terapkan Hukum De Morgan `~(p ∧ q) ≡ ~p ∨ ~q`: negasikan kedua klausa dan ubah `dan` menjadi `atau`.",
            ],
            answer: "`Budi tidak lulus tes tulis atau tidak diterima di divisi keuangan.`",
          },
        ],
        commonPitfall:
          "Menegasikan kata 'semua' menjadi 'semua ... tidak' (misal ingkaran 'semua loket tutup' ditulis 'semua loket tidak tutup'). Untuk membantah klaim 'semua loket tutup', cukup ditemukan SATU loket yang buka ('ada loket yang tidak tutup').",
      },
      {
        stepNumber: "04",
        title: "Jebakan Sesat Pikir: Affirming the Consequent & Denying the Antecedent",
        explanation:
          "Dua kesalahan deduksi paling populer pada tes logika proposisi muncul ketika peserta memperlakukan jalan satu arah `p → q` sebagai jalan dua arah:\n\n1. **Affirming the Consequent (Mengafirmasi Akibat)**: diketahui `p → q` dan `q` terjadi, lalu keliru menyimpulkan `p` terjadi. Mengapa cacat? Karena `q` dapat dipicu oleh faktor lain selain `p`.\n2. **Denying the Antecedent (Mengingkari Sebab)**: diketahui `p → q` dan `~p` terjadi, lalu keliru menyimpulkan `~q` terjadi. Mengapa cacat? Tidak terpenuhinya `p` tidak menutup kemungkinan faktor lain tetap menghasilkan `q`.\n\nAturan keselamatan tunggal: dari `p → q`, Anda HANYA boleh menarik kesimpulan pasti ketika diberi **`p` benar** (menuju `q`) atau **`~q` benar** (mundur menuju `~p`). Jika diberi `q` atau `~p`, status variabel satunya **tidak dapat dipastikan**.",
        formula:
          "Cacat Konsekuen: `p ⇒ q` dan `q` tidak menyimpulkan `p` | Cacat Anteseden: `p ⇒ q` dan `~p` tidak menyimpulkan `~q` | Cek Sebab Lain: `q` bisa terjadi karena penyebab di luar `p` | Aturan Aman: Hanya `p` (maju) dan `~q` (mundur) yang boleh ditarik",
        contrastive: {
          incorrectApproach:
            "Premis 1: 'Jika lampu menyala, maka aliran listrik aktif.' Premis 2: 'Aliran listrik aktif.' Lalu menyimpulkan 'Lampu pasti menyala'.",
          correctApproach:
            "Aliran listrik yang aktif (`q` benar) tidak memastikan lampu menyala (`p`), karena sakelar lampu bisa saja dalam posisi mati. Kesimpulan yang benar: status lampu tidak dapat dipastikan.",
          reason:
            "Membuktikan akibat (`q`) tidak pernah membuktikan sebab spesifik (`p`) pada implikasi satu arah.",
        },
        examples: [
          {
            problem:
              "Premis 1: Jika lampu ruang rapat menyala (`p`), maka aliran listrik gedung aktif (`q`).\nPremis 2: Saat ini aliran listrik gedung aktif (`q`).\nApakah dapat disimpulkan lampu ruang rapat menyala?",
            steps: [
              "Cek struktur premis: `p → q` dan `q`.",
              "Ini adalah pola *affirming the consequent*: jika `p` benar maka `p → q` benar; jika `p` salah (lampu mati walau listrik aktif) maka `p → q` (`F → T`) JUGA bernilai benar.",
              "Karena `p` bisa benar maupun salah tanpa melanggar premis, tidak ada kesimpulan pasti tentang status lampu.",
            ],
            answer: "`Tidak dapat disimpulkan apakah lampu ruang rapat menyala.`",
          },
        ],
        commonPitfall:
          "Menyamakan 'Jika `p` maka `q`' dengan 'Jika dan hanya jika `p` maka `q`' (`p ↔ q`). Hanya biimplikasi (`jika dan hanya jika`) yang bekerja dua arah; implikasi biasa selalu satu arah.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Dasar (Membaca Makna Intuitif)",
      basic:
        "Membaca kalimat panjang secara utuh tanpa mengubah ke simbol `p` dan `q`, sehingga sering tertukar antara negasi implikasi dan kontraposisi.",
      standardLabel: "Cara Standar (Simbolisasi `p, q, r` + Rumus Baku)",
      standard:
        "Meringkas klausa menjadi huruf `p, q, r`, lalu menerapkan tabel aturan Modus Ponens, Modus Tollens, Kontraposisi, atau De Morgan secara sistematis.",
      shortcutLabel: "Trik 30 Detik (Eliminasi Bentuk Penghubung)",
      shortcut:
        "Cek kata kunci pertanyaan dulu: jika ditanya INGKARAN dari `Jika... maka...`, buang semua opsi `Jika... maka...` dan cari pola `p DAN ~q`. Jika ditanya EKUIVALENSI, langsung cari `~q → ~p` atau `~p ATAU q`.",
      analysis:
        "Mengubah kalimat 25 kata menjadi tiga simbol `p → q`, `q → r`, `~r` membuang seluruh emosi dan distraktor konteks cerita. Otak hanya memproses bentuk murni dalam 15-25 detik dengan akurasi mendekati sempurna.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Cek Apa yang Diminta Soal Proposisi",
        question: "Apakah soal meminta kesimpulan deduktif, ekuivalensi, atau ingkaran (negasi)?",
        branches: [
          {
            condition: "Meminta EKUIVALENSI dari `p → q`",
            outcome: "Cari tepat satu dari dua bentuk sah: Kontraposisi (`~q → ~p`) atau Disjungsi (`~p ∨ q`)",
            rule: "Langsung coret opsi Konvers (`q → p`) dan Invers (`~p → ~q`).",
          },
          {
            condition: "Meminta INGKARAN (Negasi) dari `p → q` atau `p ∧ q`",
            outcome: "Pakai `~(p → q) ≡ p ∧ ~q` atau Hukum De Morgan (`∧` <-> `∨`)",
            rule: "Ingkaran implikasi tidak pernah berbentuk 'Jika... maka...'; dan ingkaran `Semua` adalah `Ada... tidak`.",
          },
        ],
      },
      {
        step: "Langkah 2: Evaluasi Fakta Premis Tambahan pada `p → q`",
        question: "Fakta mana yang diberikan pada premis kedua setelah rantai `p → q` terbentuk?",
        branches: [
          {
            condition: "Diberikan `p` benar atau `~q` benar",
            outcome: "Tarik kesimpulan pasti: `p` menghasilkan `q` (Ponens); `~q` menghasilkan `~p` (Tollens)",
            rule: "Jika ada rantai `p → q → r` dan `~r`, langsung simpulkan `~p` dan `~q`.",
          },
          {
            condition: "Diberikan `q` benar atau `~p` benar",
            outcome: "Hentikan deduksi! Status variabel pasangannya tidak dapat dipastikan",
            rule: "Jangan terjebak *affirming the consequent* atau *denying the antecedent*.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Modus Tollens, Silogisme Hipotetis 3 premis, dan ekuivalensi disjungsi (`~p ∨ q`) muncul hampir di setiap paket SKD CPNS TIU. Peserta yang hafal kontraposisi menyelesaikan soal 3 premis kurang dari 25 detik.",
      bumnApplication:
        "TKD BUMN Logical Reasoning sering menyajikan aturan kebijakan operasional berbentuk kalimat 'Jika... maka... dan...' lalu menguji apakah kandidat bisa menarik konsekuensi logis ketika salah satu syarat gagal.",
      lpdpScoringImpact:
        "TBS LPDP Penalaran Verbal dan Pemecahan Masalah secara rutin menyisipkan jebakan *affirming the consequent* dan negasi pernyataan berkuantor. Ketajaman simbolisasi `p → q` menjaga akurasi di soal berbobot tinggi.",
    },
    questions: [
      {
        id: "m14-q1",
        difficulty: "Dasar",
        question:
          "Pernyataan yang secara logis EKUIVALEN dengan 'Jika dokumen diverifikasi lengkap, maka berkas pelamar diproses' adalah...",
        options: [
          "Jika berkas pelamar diproses, maka dokumen diverifikasi lengkap.",
          "Jika dokumen tidak diverifikasi lengkap, maka berkas pelamar tidak diproses.",
          "Jika berkas pelamar tidak diproses, maka dokumen tidak diverifikasi lengkap.",
          "Dokumen diverifikasi lengkap atau berkas pelamar tidak diproses.",
        ],
        correctAnswer:
          "Jika berkas pelamar tidak diproses, maka dokumen tidak diverifikasi lengkap.",
        ruleReference: "Ekuivalensi Kontraposisi: p → q ≡ ~q → ~p",
        explanation:
          "Misalkan `p` = dokumen diverifikasi lengkap dan `q` = berkas pelamar diproses. Pernyataan yang ekuivalen dengan `p → q` adalah kontraposisinya `~q → ~p`, yaitu 'Jika berkas pelamar tidak diproses, maka dokumen tidak diverifikasi lengkap'. Bentuk 'jika berkas diproses maka diverifikasi' adalah konvers dan 'jika tidak diverifikasi maka tidak diproses' adalah invers (keduanya tidak ekuivalen).",
      },
      {
        id: "m14-q2",
        difficulty: "Dasar",
        question:
          "Premis 1: Jika suhu ruang server melebihi 30 derajat, maka alarm pendingin berbunyi.\nPremis 2: Alarm pendingin tidak berbunyi.\nKesimpulan yang sah adalah...",
        options: [
          "Suhu ruang server melebihi 30 derajat.",
          "Suhu ruang server tidak melebihi 30 derajat.",
          "Sistem pendingin ruang server sedang rusak.",
          "Tidak dapat ditarik kesimpulan.",
        ],
        correctAnswer: "Suhu ruang server tidak melebihi 30 derajat.",
        ruleReference: "Modus Tollens: (p → q) dan ~q menyimpulkan ~p",
        explanation:
          "Dengan `p` = suhu ruang server melebihi 30 derajat dan `q` = alarm pendingin berbunyi, kita memiliki `p → q` serta `~q`. Berdasarkan Modus Tollens, kesimpulan sahnya adalah `~p`: suhu ruang server tidak melebihi 30 derajat.",
      },
      {
        id: "m14-q3",
        difficulty: "Menengah",
        question:
          "Ingkaran (negasi) yang tepat dari pernyataan 'Jika proyek selesai tepat waktu, maka seluruh tim menerima bonus' adalah...",
        options: [
          "Proyek selesai tepat waktu dan ada anggota tim yang tidak menerima bonus.",
          "Proyek tidak selesai tepat waktu atau seluruh tim menerima bonus.",
          "Jika proyek tidak selesai tepat waktu, maka seluruh tim tidak menerima bonus.",
          "Proyek selesai tepat waktu dan seluruh tim tidak menerima bonus.",
        ],
        correctAnswer:
          "Proyek selesai tepat waktu dan ada anggota tim yang tidak menerima bonus.",
        ruleReference: "Ingkaran Implikasi ~(p → q) ≡ p ∧ ~q & Ingkaran Kuantor",
        explanation:
          "Ingkaran dari `p → q` adalah `p ∧ ~q`. Di sini `p` = proyek selesai tepat waktu, dan `q` = seluruh tim menerima bonus, sehingga ingkaran `~q` adalah 'ada anggota tim yang tidak menerima bonus' (bukan seluruh tim tidak menerima bonus). Jadi ingkarannya adalah `p ∧ ~q` pada opsi ketiga.",
      },
      {
        id: "m14-q4",
        difficulty: "Menengah",
        question:
          "Premis 1: Jika peserta lolos seleksi administrasi, maka ia berhak mengikuti tes CAT.\nPremis 2: Jika peserta berhak mengikuti tes CAT, maka ia memperoleh kartu ujian resmi.\nPremis 3: Arman tidak memperoleh kartu ujian resmi.\nKesimpulan yang sah adalah...",
        options: [
          "Arman berhak mengikuti tes CAT tanpa kartu ujian.",
          "Sebagian peserta yang lolos administrasi tidak mendapat kartu ujian.",
          "Arman lolos seleksi administrasi tetapi belum mencetak kartu.",
          "Arman tidak lolos seleksi administrasi.",
        ],
        correctAnswer: "Arman tidak lolos seleksi administrasi.",
        ruleReference: "Kombinasi Silogisme Hipotetis & Modus Tollens",
        explanation:
          "Rangkai Premis 1 (`p → q`) dan Premis 2 (`q → r`) menjadi `p → r` ('Jika lolos seleksi administrasi, maka memperoleh kartu ujian resmi'). Karena Arman tidak memperoleh kartu ujian resmi (`~r`), Modus Tollens menyimpulkan `~p`: Arman tidak lolos seleksi administrasi.",
      },
      {
        id: "m14-q5",
        difficulty: "Lanjutan",
        question:
          "Premis 1: Jika kereta komuter mengalami gangguan sinyal, maka jadwal keberangkatan tertunda.\nPremis 2: Hari ini jadwal keberangkatan tertunda.\nKesimpulan yang PASTI sah berdasarkan kedua premis di atas adalah...",
        options: [
          "Kereta komuter kemungkinan besar tidak berangkat hari ini.",
          "Tidak dapat dipastikan apakah kereta komuter mengalami gangguan sinyal.",
          "Kereta komuter pasti mengalami gangguan sinyal.",
          "Kereta komuter tidak mengalami gangguan sinyal.",
        ],
        correctAnswer:
          "Tidak dapat dipastikan apakah kereta komuter mengalami gangguan sinyal.",
        ruleReference: "Anti-Sesat Pikir Affirming the Consequent",
        explanation:
          "Struktur premis adalah `p → q` disertai fakta `q` benar (jadwal tertunda). Karena implikasi bersifat satu arah, penundaan jadwal bisa disebabkan oleh faktor lain di luar gangguan sinyal (misal cuaca atau antrean peron). Maka status `p` tidak dapat dipastikan.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m14-e1",
        flawLocation: "Gagal menerapkan Hukum De Morgan dan ingkaran kuantor",
        flawedWork:
          "Ingkaran dari 'Semua karyawan hadir dan laporan selesai' ditulis menjadi 'Semua karyawan tidak hadir dan laporan belum selesai'.",
        correctedWork:
          "Ingkaran yang tepat adalah 'Ada karyawan yang tidak hadir ATAU laporan belum selesai'.",
        reason:
          "Menurut Hukum De Morgan `~(p ∧ q) ≡ ~p ∨ ~q`, kata hubung `dan` wajib berubah menjadi `atau`, serta ingkaran dari `Semua` adalah `Ada ... tidak`.",
      },
      {
        id: "m14-e2",
        flawLocation: "Sesat pikir Affirming the Consequent",
        flawedWork:
          "Dari 'Jika belajar teratur maka skor TIU meningkat' dan 'Skor TIU Riko meningkat', disimpulkan 'Riko pasti belajar teratur'.",
        correctedWork:
          "Tidak dapat disimpulkan apakah Riko belajar teratur; skor TIU yang meningkat (`q`) tidak membuktikan sebab tunggal (`p`).",
        reason:
          "Pada `p → q`, kebenaran konsekuen `q` tetap konsisten baik ketika `p` benar maupun ketika `p` salah.",
      },
    ],
  },
  {
    id: "mod-15-penalaran-analitis",
    moduleNumber: 15,
    phaseNumber: 4,
    phaseName: "Fase 4: Silogisme, Analitis & Figural",
    tone: "c-sapphire",
    title: "Penalaran Analitis: Urutan, Jadwal & Meja Bundar",
    subtitle:
      "Menguasai teknik 3-langkah analitis, pemetaan urutan peringkat & jadwal bebas bentrok, orientasi meja bundar, dan eliminasi opsi cepat.",
    levelBadge: "Fase 4 · Modul 15",
    estimatedMinutes: 22,
    linkedExerciseType: "Penalaran Analitis & Data",
    tags: [
      "Penalaran Analitis",
      "Urutan Peringkat",
      "Jadwal Bebas Bentrok",
      "Meja Bundar",
      "Eliminasi Opsi",
    ],
    mentalModelIntro:
      "Soal Penalaran Analitis (urutan peringkat, jadwal rapat, hingga susunan duduk meja bundar) sering membuat peserta panik karena teksnya panjang dan syaratnya bertumpuk. Padahal, tidak ada rumus matematika rumit di sini; yang diuji adalah **manajemen memori kerja** melalui sketsa visual di kertas buram.\n\nKesalahan paling mahal adalah mencoba menyimpan lima sampai enam aturan di dalam kepala tanpa menggambar slot. Begitu Anda membiasakan **Teknik 3-Langkah Analitis** (meringkas simbol, mengunci jangkar kepastian dulu, lalu merangkai blok bersebelahan), teka-teki sepanjang satu paragraf akan runtuh menjadi diagram sederhana yang langsung terbaca dalam 40 detik.",
    goldenRules: [
      "Jalankan **Teknik 3-Langkah Analitis**: (1) singkat setiap tokoh menjadi `1` huruf dan tulis notasi syarat (`>`, `<`, `[A-B]`, `≠`); (2) kunci **jangkar kepastian** (posisi absolut) terlebih dahulu; (3) baru tempatkan **blok bersebelahan** dan syarat relatif ke sisa slot.",
      "Pada soal urutan dan jadwal, selalu bedakan syarat **berurutan bebas** (`A` sebelum `B`, boleh terpisah) dari syarat **tepat bersebelahan** (`A` tepat sebelum `B`, ikat sebagai blok rapat `[A-B]`).",
      "Pada meja bundar berjumlah kursi genap (`n = 6` atau `8`), kursi berhadapan berjarak tepat `n / 2` langkah. Karena semua peserta menghadap ke pusat meja, **sebelah kanan** seseorang adalah arah **berlawanan jarum jam (CCW)** dan **sebelah kiri** adalah **searah jarum jam (CW)**.",
      "Untuk soal 'manakah yang mungkin benar' atau 'pasti salah', jangan memaksa mencari satu urutan akhir jika syaratnya longgar; langsung eliminasi opsi yang melanggar syarat paling ketat.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Teknik 3-Langkah Analitis & Pemetaan Urutan Peringkat",
        explanation:
          "Saat membaca soal cerita analitis, jangan membaca dari kalimat pertama ke terakhir lalu langsung menebak. Gambar segera kerangka slot kosong (misal `1 - 2 - 3 - 4 - 5`) dan terapkan urutan kerja yang disiplin:\n\n1. **Simbolisasi Cepat**: ganti nama panjang (misal 'Rizky, Nadia, Fajar') dengan inisial tunggal (`R, N, F`). Gunakan simbol `A > B` untuk lebih tinggi/awal, `[A-B]` untuk menempel persis, dan `D ≠ 5` untuk larangan posisi.\n2. **Kunci Jangkar Kepastian Dulu**: masukkan syarat yang menyebut nomor slot pasti (misal `C = 3`) atau hanya menyisakan satu pilihan (misal `D < C` dan `D ≠ 5` langsung memaksa `D = 4`).\n3. **Rangkai Sisa dengan Syarat Relatif**: masukkan rantai urutan (`E > A > B`) ke slot-slot kosong yang tersisa.",
        diagram: {
          kind: "circular-seating",
          title: "Peta Interaktif Meja Bundar 6 Kursi & Slot Linear 1-5",
          caption:
            "Bandingkan pemetaan diameter kursi berhadapan serta orientasi kanan-kiri menghadap tengah pada meja bundar dengan pemetaan jangkar pada slot linear.",
        },
        formula:
          "Langkah 1: Singkat nama jadi `1` huruf dan tulis notasi `>` / `<` | Langkah 2: Kunci dulu syarat jangkar posisi absolut (misal `C = 3`) | Langkah 3: Pasang blok bersebelahan `[A-B]` ke slot tersisa | Cek Dua Arah: Frasa 'di antara' punya dua kemungkinan urutan",
        examples: [
          {
            problem:
              "Lima pelamar (`A, B, C, D, E`) meraih skor berbeda dari peringkat `1` (tertinggi) ke `5` (terendah):\n(1) `C` berada tepat di peringkat `3`.\n(2) Skor `A` lebih tinggi daripada `B`, tetapi lebih rendah daripada `E`.\n(3) `D` tidak berada di peringkat terakhir (`5`) dan skornya lebih rendah daripada `C`.\nTentukan urutan lengkap peringkat `1` sampai `5`.",
            steps: [
              "Siapkan 5 slot `1 - 2 - 3 - 4 - 5` lalu kunci jangkar (1): `3 = C`.",
              "Gunakan syarat (3): karena `D` lebih rendah dari `C` (slot `4` atau `5`) dan `D ≠ 5`, maka `4 = D` terkunci mutlak.",
              "Slot tersisa adalah `1, 2, 5` untuk `{E, A, B}`.",
              "Syarat (2) menetapkan rantai tunggal `E > A > B`. Masukkan berurutan ke slot tersisa: `1 = E`, `2 = A`, `5 = B`.",
            ],
            answer: "`1: E, 2: A, 3: C, 4: D, 5: B`",
            shortcutNote:
              "Mengunci `C = 3` dan `D = 4` di dua langkah pertama membuat 3 slot tersisa langsung terisi otomatis oleh rantai `E > A > B`.",
          },
        ],
        commonPitfall:
          "Salah menafsirkan 'A berada di atas B' sebagai 'A tepat berada satu tingkat di atas B'. Tanpa kata `tepat` atau `langsung`, `A` dan `B` boleh dipisahkan oleh satu atau beberapa posisi lain.",
      },
      {
        stepNumber: "02",
        title: "Soal Jadwal Rapat, Tugas & Bebas Bentrok",
        explanation:
          "Soal jadwal (hari Senin-Jumat, sesi pagi-sore, atau pembagian ruang) pada dasarnya sama dengan urutan linear, tetapi sering menambahkan **blok berpasangan** (`[P-Q]`) dan **larangan hari** (`S ≠ Senin`).\n\nTrik tercepatnya adalah langsung menempatkan hari yang sudah terkunci (misal Rabu = `R`), lalu menghitung **di mana saja blok berpasangan `[P-Q]` muat secara fisik**. Ketika sebuah jangkar berada di tengah (Rabu), deretan 5 hari langsung terbelah menjadi dua kantong kecil (`Sen-Sel` dan `Kam-Jum`), sehingga pengujian cabang selesai dalam hitungan detik.",
        formula:
          "Matriks Slot: Gambar kolom hari/sesi dan tandai larangan `×` | Blok Rapat: Gabungkan dua agenda berurutan jadi `1` paket | Eliminasi Cabang: Uji dua kemungkinan posisi blok lalu buang yang bentrok | Verifikasi Akhir: Cocokkan hasil final ke seluruh syarat dari awal",
        examples: [
          {
            problem:
              "Lima tim (`P, Q, R, S, T`) presentasi bergiliran dari Senin sampai Jumat (satu tim per hari):\n(1) `R` presentasi pada hari Rabu.\n(2) `P` presentasi tepat satu hari sebelum `Q`.\n(3) `S` presentasi lebih awal daripada `P`, tetapi bukan pada hari Senin.\nTentukan jadwal lengkap Senin hingga Jumat.",
            steps: [
              "Kunci jangkar (1): `Rabu = R`. Sisa slot terbelah menjadi dua kantong dua hari: `(Sen, Sel)` dan `(Kam, Jum)`.",
              "Blok `[P-Q]` butuh 2 hari berturutan, sehingga hanya mungkin di `(Sen, Sel)` atau `(Kam, Jum)`.",
              "Syarat (3) mewajibkan `S` hadir sebelum `P`, maka `P` mustahil di Senin. Akibatnya `[P-Q]` PASTI berada di `(Kam, Jum)` -> `Kamis = P` dan `Jumat = Q`.",
              "Slot tersisa `Senin` dan `Selasa` diisi `S` dan `T`. Karena `S ≠ Senin`, maka `Selasa = S` dan `Senin = T`.",
            ],
            answer: "`Senin: T, Selasa: S, Rabu: R, Kamis: P, Jumat: Q`",
          },
        ],
        commonPitfall:
          "Membaca syarat '`P` sebelum `Q`' dan '`S` sebelum `P`' secara terpisah tanpa menggabungkannya. Gabungkan segera menjadi syarat rantai `S < [P-Q]`, yang langsung menutup peluang `[P-Q]` di dua hari paling awal.",
      },
      {
        stepNumber: "03",
        title: "Strategi Meja Bundar: Kursi Berhadapan `n/2` & Arah Kiri-Kanan",
        explanation:
          "Soal meja bundar adalah momok terbesar bagi peserta yang tidak menggambar lingkaran. Ikuti tiga aturan geometri sederhana agar tidak pernah terbalik kiri-kanan:\n\n1. **Pasangan Berhadapan**: pada meja bundar dengan `n` kursi genap yang berjarak sama (misal `6` kursi di posisi jam `12, 2, 4, 6, 8, 10`), pasangan yang duduk tepat berhadapan selalu terpisah sejauh **`n / 2`** kursi (`12 <-> 6`, `2 <-> 8`, `4 <-> 10`).\n2. **Kunci Jangkar Pertama di Jam 6 (Bawah)**: selalu letakkan tokoh pertama (misal `A`) di posisi paling bawah menghadap ke atas (tengah meja). Posisi jam 6 paling ramah bagi otak karena arah kanan-kiri tokoh tersebut **sama persis dengan tangan kanan dan tangan kiri Anda sendiri** saat membaca kertas!\n3. **Aturan Universal Kanan-Kiri Menghadap Tengah**: untuk seluruh kursi di meja bundar, **sebelah kanan** seseorang adalah arah **berlawanan jarum jam (`CCW`)**, sedangkan **sebelah kiri** adalah **searah jarum jam (`CW`)**. Sebagai bonus simetri: jika `A` berhadapan dengan `D`, dan `B` di kanan `A`, maka orang yang berhadapan dengan `B` pasti berada di kanan `D`.",
        formula:
          "Kursi Berhadapan: Pada `n` genap, berjarak tepat `n / 2` langkah | Orientasi Menghadap: Semua peserta menghadap ke titik pusat meja | Arah Kanan: Berlawanan jarum jam (`CCW`) dari tampilan atas kertas | Arah Kiri: Searah jarum jam (`CW`) dari tampilan atas kertas",
        contrastive: {
          incorrectApproach:
            "Menempatkan `D` di posisi jam 12 (atas lingkaran, menghadap ke tengah/bawah) lalu menganggap sebelah kanan `D` adalah sisi kanan kertas (posisi jam 2).",
          correctApproach:
            "Bayangkan Anda duduk di kursi jam 12 menghadap ke bawah (pusat meja): tangan kanan Anda menunjuk ke sisi KIRI kertas, yaitu posisi jam 10 (`CCW`).",
          reason:
            "Arah kanan-kiri selalu dihitung dari sudut pandang orang yang duduk menghadap pusat meja, bukan dari sudut pandang layar pembaca.",
        },
        examples: [
          {
            problem:
              "Enam direktur (`A, B, C, D, E, F`) duduk mengelilingi meja bundar `6` kursi menghadap pusat meja:\n(1) `A` berhadapan dengan `D`.\n(2) `B` tepat di sebelah kanan `A`.\n(3) `E` berhadapan dengan `B`.\n(4) `C` duduk di antara `A` dan `E`.\nSiapakah yang duduk tepat di sebelah kanan `D`?",
            steps: [
              "Beri nomor 6 kursi searah jarum jam: `1` (jam 12), `2` (jam 2), `3` (jam 4), `4` (jam 6), `5` (jam 8), `6` (jam 10).",
              "Letakkan `A` di kursi `4` (jam 6, bawah). Dari (1), `D` berhadapan dengan `A` -> `D` di kursi `1` (jam 12).",
              "Dari (2), sebelah kanan `A` (jam 6 menghadap tengah) adalah timur/jam 4 -> `B` di kursi `3`.",
              "Dari (3), `E` berhadapan dengan `B(3)` -> `E` di kursi `6` (jam 10).",
              "Dari (4), `C` di antara `A(4)` dan `E(6)` -> `C` di kursi `5` (jam 8), sehingga kursi `2` otomatis diisi `F`.",
              "Cek sebelah kanan `D` (kursi `1`, jam 12 menghadap ke tengah/selatan): tangan kanan `D` menunjuk barat/jam 10, yaitu kursi `6` = `E`.",
            ],
            answer: "`E`",
            shortcutNote:
              "Trik simetri rotasi 180 derajat: `A <-> D` dan `B <-> E`. Karena `B` di sebelah kanan `A`, maka pasangan hadapnya (`E`) pasti di sebelah kanan `D` tanpa perlu memetakan `C` dan `F`!",
          },
        ],
        commonPitfall:
          "Menggambar kursi tidak simetris pada kertas buram sehingga pasangan berhadapan meleset. Selalu gambar garis diameter (`3` garis menyilang lewat pusat untuk `6` kursi, `4` garis untuk `8` kursi) terlebih dahulu sebelum menulis huruf.",
      },
      {
        stepNumber: "04",
        title: "Teknik Eliminasi Opsi untuk Soal 'Mungkin Benar' & 'Pasti Salah'",
        explanation:
          "Tidak semua soal analitis memiliki satu susunan final yang tunggal. Jika soal menanyakan **'Manakah urutan berikut yang MUNGKIN benar?'** atau **'Manakah pernyataan yang PASTI SALAH?'**, jangan membuang waktu menyusun seluruh permutasi yang mungkin!\n\nBekerjalah mundur langsung dari keempat opsi jawaban:\n- Untuk soal **'Mungkin Benar'**: ambil syarat paling ketat satu per satu (misal blok `[M-N]` menempel, lalu `K < L`) dan coret opsi yang melanggar. Opsi terakhir yang lolos seluruh syarat pasti jawabannya.\n- Untuk soal **'Pasti Salah'**: temukan satu opsi yang menabrak syarat langsung atau syarat gabungan.\n- Untuk soal **'Pasti Benar'**: sebuah pernyataan hanya 'pasti benar' jika tetap benar di SEMUA variasi susunan yang sah.",
        formula:
          "Pasti Benar: Wajib terpenuhi di seluruh konfigurasi sah | Mungkin Benar: Cukup terpenuhi di minimal satu konfigurasi sah | Pasti Salah: Melanggar syarat di semua konfigurasi yang mungkin | Strategi Cepat: Uji langsung tiap opsi terhadap syarat paling ketat",
        examples: [
          {
            problem:
              "Empat buku (`K, L, M, N`) disusun berderet dari kiri ke kanan dengan aturan: (1) `K` di sebelah kiri `L`; (2) `M` tepat bersebelahan dengan `N`. Manakah susunan yang PASTI SALAH: `K-M-N-L`, `M-N-K-L`, `K-L-N-M`, atau `M-K-N-L`?",
            steps: [
              "Cek syarat paling mudah dipindai mata, yaitu syarat (2): `M` dan `N` harus menempel (`MN` atau `NM`).",
              "`K-M-N-L`: `MN` menempel, `K` kiri `L` -> sah.",
              "`M-N-K-L`: `MN` menempel, `K` kiri `L` -> sah.",
              "`K-L-N-M`: `NM` menempel, `K` kiri `L` -> sah.",
              "`M-K-N-L`: `M` dan `N` dipisahkan oleh `K` -> langsung melanggar syarat (2) -> PASTI SALAH.",
            ],
            answer: "`M-K-N-L`",
          },
        ],
        commonPitfall:
          "Melihat satu susunan sah yang kebetulan menempatkan `X` di posisi 2, lalu langsung memilih pernyataan '`X` pasti di posisi 2' tanpa mengecek apakah ada susunan sah kedua di mana `X` berpindah posisi.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Dasar (Membaca Tanpa Sketsa)",
      basic:
        "Mengingat seluruh urutan tokoh dan syarat secara mental sambil membaca bolak-balik paragraf soal dan opsi jawaban.",
      standardLabel: "Cara Standar (Gambar Slot & Isi Bertahap)",
      standard:
        "Menggambar garis slot `1-2-3-4-5` atau lingkaran meja bundar, memasukkan jangkar kepastian dulu, lalu melengkapi semua tokoh sampai tuntas.",
      shortcutLabel: "Trik 30 Detik (Jangkar Jam 6 + Eliminasi Syarat Terketat)",
      shortcut:
        "Pada meja bundar, kunci tokoh pertama di jam 6 dan pakai simetri diameter `n/2`. Pada soal pilihan susunan ('mungkin/pasti salah'), langsung saring opsi menggunakan syarat blok menempel tanpa menyusun manual dari nol.",
      analysis:
        "Penalaran Analitis adalah soal dengan potensi akurasi hampir 100% asalkan dikerjakan dengan kertas buram yang rapi. Satu sketsa 10 detik bisa menjawab seluruh pertanyaan secara pasti tanpa pernah membaca ulang paragraf soal dua kali.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Pilih Templat Gambar di Kertas Buram",
        question: "Bentuk ruang atau tata letak apa yang diceritakan soal?",
        branches: [
          {
            condition: "Peringkat, antrean, gedung berderet, atau jadwal Senin-Jumat",
            outcome: "Gambar deret slot bernomor `1 - 2 - 3 - ...` lalu isi jangkar absolut terlebih dahulu",
            rule: "Tulis larangan posisi tepat di bawah nomor slot (misal `≠ S`) agar tidak terlewat.",
          },
          {
            condition: "Duduk mengelilingi meja bundar",
            outcome: "Gambar lingkaran dengan garis diameter (`n/2`) dan letakkan jangkar pertama di posisi jam 6",
            rule: "Ingat orientasi menghadap pusat: Kanan = CCW, Kiri = CW.",
          },
        ],
      },
      {
        step: "Langkah 2: Sesuaikan Kedalaman Penyelesaian dengan Jenis Pertanyaan",
        question: "Apakah soal meminta satu posisi pasti atau menguji opsi 'mungkin / pasti salah'?",
        branches: [
          {
            condition: "Meminta posisi pasti satu tokoh",
            outcome: "Selesaikan sketsa hingga posisi target terkunci (tidak wajib mengisi tokoh lain yang tidak memengaruhi target)",
            rule: "Cek apakah ada dua cabang konfigurasi sah; jika target tetap sama di kedua cabang, jawabannya sudah pasti.",
          },
          {
            condition: "Meminta opsi 'mungkin benar' atau 'pasti salah'",
            outcome: "Gunakan eliminasi opsi langsung memakai syarat blok bersebelahan dan larangan posisi",
            rule: "Jangan menghabiskan waktu mendata semua permutasi jika eliminasi langsung menyisakan 1 opsi.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Penalaran Analitis (urutan peringkat, jadwal kegiatan, dan posisi duduk meja bundar) hampir selalu muncul 3 hingga 5 butir di SKD CPNS TIU. Karena teksnya panjang, banyak peserta kehabisan waktu bila tidak memiliki notasi simbol baku.",
      bumnApplication:
        "Tes BUMN dan asesmen manajerial menggunakan soal penjadwalan bebas bentrok dan alokasi tugas untuk menilai kemampuan berpikir terstruktur di bawah tekanan waktu.",
      lpdpScoringImpact:
        "Pada TBS LPDP subtes Pemecahan Masalah dan Penalaran Verbal, satu wacana analitis sering diikuti 2 sampai 3 pertanyaan berantai. Satu sketsa rapi di awal langsung memanen seluruh poin dari paket pertanyaan tersebut.",
    },
    questions: [
      {
        id: "m15-q1",
        difficulty: "Dasar",
        question:
          "Lima kandidat (`F, G, H, I, J`) diwawancarai bergiliran dari urutan ke-1 hingga ke-5:\n- `H` diwawancarai pada urutan ke-3.\n- `F` diwawancarai lebih awal daripada `G`, tetapi lebih akhir daripada `J`.\n- `I` bukan urutan terakhir dan diwawancarai setelah `H`.\nSiapakah yang diwawancarai pada urutan ke-1?",
        options: ["I", "J", "F", "G"],
        correctAnswer: "J",
        ruleReference: "Teknik 3-Langkah: Kunci Jangkar Absolut Lalu Rangkai Rantai",
        explanation:
          "Kunci `3 = H`. Karena `I` setelah `H` (slot `4` atau `5`) dan `I ≠ 5`, maka `4 = I`. Sisa slot `1, 2, 5` diisi oleh rantai `J < F < G` (lebih awal = nomor lebih kecil), sehingga `1 = J`, `2 = F`, dan `5 = G`. Jadi urutan ke-1 adalah `J`.",
      },
      {
        id: "m15-q2",
        difficulty: "Dasar",
        question:
          "Empat rapat divisi (`Keuangan, SDM, IT, Pemasaran`) dijadwalkan Senin sampai Kamis (satu rapat per hari):\n- Rapat `IT` tidak boleh hari Senin atau Selasa.\n- Rapat `Keuangan` tepat sehari sebelum rapat `SDM`.\nJika rapat `Pemasaran` dijadwalkan pada hari Senin, maka rapat `IT` PASTI dijadwalkan pada hari...",
        options: ["Selasa", "Rabu", "Kamis", "Senin"],
        correctAnswer: "Kamis",
        ruleReference: "Penempatan Blok Bersebelahan & Larangan Slot pada Jadwal",
        explanation:
          "Kunci `Senin = Pemasaran`. Sisa hari adalah Selasa, Rabu, Kamis. Blok `[Keuangan-SDM]` hanya punya dua opsi: `(Selasa, Rabu)` sehingga `IT = Kamis`, atau `(Rabu, Kamis)` sehingga `IT = Selasa` (terlarang karena `IT` bukan Selasa). Maka susunan tunggalnya adalah `Sen: Pemasaran, Sel: Keuangan, Rab: SDM, Kam: IT`.",
      },
      {
        id: "m15-q3",
        difficulty: "Menengah",
        question:
          "Enam peserta (`P, Q, R, S, T, U`) duduk mengelilingi meja bundar dengan `6` kursi berjarak sama menghadap ke pusat meja:\n- `P` duduk berhadapan langsung dengan `S`.\n- `Q` duduk tepat di sebelah kiri `P`.\n- `R` duduk tepat di antara `P` dan `T`.\n- `U` duduk berhadapan langsung dengan `R`.\nSiapakah yang duduk tepat di sebelah kanan `S`?",
        options: ["U", "Q", "R", "T"],
        correctAnswer: "U",
        ruleReference: "Meja Bundar 6 Kursi: Orientasi Menghadap Tengah & Simetri Berhadapan",
        explanation:
          "Letakkan kursi `1-6` searah jarum jam (`1` di jam 12, `4` di jam 6). Kunci `P = 4` (jam 6) -> `S = 1` (jam 12). Sebelah kiri `P` (jam 6 menghadap utara) adalah barat = kursi `5` -> `Q = 5`. Karena kursi `5` terisi, `R` yang mengapit `P` dan `T` wajib di kursi `3`, dengan `T = 2`. Lawan hadap `R(3)` adalah kursi `6` -> `U = 6`. Duduk di `S(1)` menghadap selatan, tangan kanan menunjuk barat = kursi `6`, yaitu `U`.",
      },
      {
        id: "m15-q4",
        difficulty: "Menengah",
        question:
          "Lima kota (`A, B, C, D, E`) dikunjungi berurutan dari hari ke-1 sampai ke-5 dengan aturan:\n- `A` dikunjungi sebelum `B`.\n- `C` dikunjungi tepat setelah `D`.\n- `E` tidak dikunjungi pada hari ke-1.\nManakah urutan kunjungan yang PASTI SALAH?",
        options: [
          "A - D - C - E - B",
          "D - C - A - B - E",
          "A - E - B - D - C",
          "A - C - D - B - E",
        ],
        correctAnswer: "A - C - D - B - E",
        ruleReference: "Teknik Eliminasi Opsi Cepat pada Soal 'Pasti Salah'",
        explanation:
          "Syarat kedua mewajibkan blok berurutan `D - C` (`C` tepat setelah `D`). Pada opsi keempat (`A - C - D - B - E`), `C` justru muncul sebelum `D`, sehingga langsung melanggar aturan. Tiga opsi lainnya memenuhi seluruh syarat.",
      },
      {
        id: "m15-q5",
        difficulty: "Lanjutan",
        question:
          "Enam gedung (`K, L, M, N, O, P`) berdiri berderet dari kiri (posisi `1`) ke kanan (posisi `6`):\n- `M` berada di posisi ke-4.\n- `K` berada tepat di sebelah kiri `L`.\n- Terdapat tepat dua gedung di antara `K` dan `M`.\n- `O` berada di salah satu ujung deretan (posisi `1` atau `6`).\n- `N` berada di sebelah kiri `M`.\nGedung yang berada di posisi ke-5 adalah...",
        options: ["N", "O", "P", "L"],
        correctAnswer: "P",
        ruleReference: "Penguncian Jarak Slot & Eliminasi Posisi Ujung",
        explanation:
          "Kunci `4 = M`. Agar ada tepat dua gedung di antara `K` dan `M(4)`, posisi `K` harus berjarak `3` langkah dari `4`, yaitu `4 - 3 = 1` (karena `4 + 3 = 7` di luar batas), sehingga `1 = K`. Karena `K` tepat di kiri `L`, maka `2 = L`. Karena `O` di ujung (`1` atau `6`) dan posisi `1` sudah diisi `K`, maka `6 = O`. Tersisa slot `3` dan `5` untuk `N` dan `P`; karena `N` di kiri `M(4)`, maka `3 = N` dan `5 = P`. Urutan lengkap: `K - L - N - M - P - O`.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m15-e1",
        flawLocation: "Terbalik membaca arah kanan pada meja bundar",
        flawedWork:
          "Pada meja bundar 6 kursi menghadap ke tengah, `A` ditempatkan di jam 12 (atas) lalu 'sebelah kanan `A`' diletakkan di posisi jam 2.",
        correctedWork:
          "Karena `A` di jam 12 menghadap ke pusat meja (arah bawah/selatan), sebelah kanan `A` adalah posisi jam 10 (berlawanan arah jarum jam).",
        reason:
          "Selalu posisikan diri Anda duduk di kursi tokoh tersebut menghadap pusat meja; pada sisi atas lingkaran, arah kanan-kiri tokoh berlawanan dengan kanan-kiri layar pembaca.",
      },
      {
        id: "m15-e2",
        flawLocation: "Menganggap kata 'di antara' selalu memiliki satu arah tetap",
        flawedWork:
          "Membaca syarat '`B` duduk di antara `A` dan `C`' sebagai urutan kaku `A - B - C` dari kiri ke kanan saja.",
        correctedWork:
          "Syarat '`B` di antara `A` dan `C`' harus selalu dicek pada dua orientasi simetris: `A - B - C` ATAU `C - B - A`.",
        reason:
          "Mengabaikan orientasi cermin `C - B - A` sering membuat peserta membuang satu-satunya cabang konfigurasi yang sah.",
      },
    ],
  },
  {
    id: "mod-16-figural-spasial",
    moduleNumber: 16,
    phaseNumber: 4,
    phaseName: "Fase 4: Silogisme, Analitis & Figural",
    tone: "c-sapphire",
    title: "Figural: Rotasi 2D, Cermin, Matriks 3x3 & Jaring Kubus",
    subtitle:
      "Membedakan rotasi murni vs refleksi cermin, audit serial 4 atribut, strategi matriks 3x3 (Latin & XOR), dan aturan 1-lompatan jaring kubus 3D.",
    levelBadge: "Fase 4 · Modul 16",
    estimatedMinutes: 20,
    linkedExerciseType: "TIU Figural Spasial",
    tags: [
      "Rotasi 2D",
      "Pencerminan",
      "Serial Figural",
      "Matriks 3x3",
      "Jaring Kubus 3D",
    ],
    mentalModelIntro:
      "Banyak peserta mengira soal figural dan spasial hanya mengandalkan 'daya bayang bawaan lahir'. Faktanya, soal figural pada SKD CPNS TIU, TKD BUMN, maupun psikotes kognitif dibangun di atas **hukum geometri yang sangat terukur**: rotasi selalu menjaga orientasi arah belok, matriks `3 × 3` mengikuti aturan baris/kolom atau XOR, dan jaring-jaring kubus selalu tunduk pada aturan 1-lompatan.\n\nAlih-alih memutar seluruh gambar rumit di dalam kepala sampai pusing, Anda akan dilatih memecah gambar menjadi **atribut terpisah** dan melacak **satu titik jangkar asimetris** saja. Dengan pendekatan analitis ini, Anda bisa menyingkirkan tiga opsi salah secara pasti dalam 20-30 detik bahkan pada gambar yang tampak paling rumit sekalipun.",
    goldenRules: [
      "**Rotasi murni 2D** (`90°`, `180°`, `270°`) TIDAK PERNAH membalik orientasi kiri-kanan (kiralitas): jika dari batang ke cabang berbelok `90° CW`, hasil rotasinya selalu tetap `90° CW`. Sebaliknya, **pencerminan** membalik arah belok `CW` menjadi `CCW`.",
      "Saat membedah serial atau analogi figural, audit **4 atribut secara terpisah**: (1) bentuk/jumlah sisi, (2) jumlah elemen, (3) sudut rotasi/posisi pojok, dan (4) pola warna/arsiran.",
      "Pada matriks figural `3 × 3`, periksa empat pola utama secara berurutan: **Distribusi Latin** (3 bentuk/warna lengkap tiap baris), **Overlay/OR** (penggabungan), **XOR** (elemen kembar saling meniadakan), atau **aritmatika baris/kolom**.",
      "Pada jaring-jaring kubus 3D, gunakan **Aturan 1-Lompatan** (sisi terpisah 1 kotak pada garis lurus pasti berhadapan) dan **Aturan Z**. Dua sisi yang saling berhadapan **MUSTAHIL terlihat bersamaan** di satu sudut pandang kubus 3D.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Membedakan Rotasi Murni 2D vs Pencerminan (Refleksi)",
        explanation:
          "Pada soal ketidaksamaan gambar (cari 1 gambar yang berbeda) maupun rotasi bidang datar, pembuat soal menyisipkan tiga gambar hasil **rotasi murni** dan satu gambar hasil **pencerminan (refleksi)**.\n\nCara tercepat membedakannya tanpa memutar kepala adalah **Uji Arah Belok (Kiralitas)**: pilih satu bentuk asimetris di gambar (misalnya sudut huruf `L`, bendera, atau panah bercabang), lalu ukur arah putar dari **batang utama** menuju **cabang pendek** apakah searah jarum jam (`CW`) atau berlawanan (`CCW`). Rotasi bidang datar (`90°`, `180°`, `270°`) SELALU mempertahankan arah belok tersebut. Begitu arah belok berbalik (`CW` menjadi `CCW`), gambar itu 100% hasil pencerminan! Untuk rangkaian rotasi sudut, cukup jumlahkan sudut `CW` sebagai positif dan `CCW` sebagai negatif.",
        diagram: {
          kind: "spatial-cube-rot",
          title: "Simulator Rotasi 2D vs Cermin & Peta Berhadapan Jaring Kubus 3D",
          caption:
            "Bandingkan kiralitas bendera asimetris saat diputar vs dicerminkan, lalu uji aturan 1-lompatan pada jaring kubus 3D interaktif.",
        },
        formula:
          "Rotasi Murni: Menjaga arah belok `CW`/`CCW` (kiralitas tetap) | Pencerminan: Membalik orientasi kiri-kanan (tangan kanan jadi kiri) | Sudut Bersih: Jumlahkan rotasi `+CW` dan `-CCW` lalu cek `mod 360°` | Titik Jangkar: Lacak `1` ujung asimetris saja alih-alih seluruh gambar",
        contrastive: {
          incorrectApproach:
            "Memutar seluruh gambar secara kasar di imajinasi sehingga salah mengira huruf `L` dengan batang ke Utara dan kaki ke Barat sebagai hasil rotasi dari `L` normal.",
          correctApproach:
            "Cek sudut batang ke kaki: pada `L` normal (Utara ke Timur) arahnya `90° CW`, sedangkan pada batang Utara dengan kaki Barat arahnya `90° CCW`. Karena orientasi terbalik, bentuk tersebut pasti hasil cermin.",
          reason:
            "Uji arah belok `CW` vs `CCW` bersifat objektif dan mustahil meleset berapa pun sudut putar gambarnya.",
        },
        examples: [
          {
            problem:
              "Sebuah huruf `L` bersiku memiliki batang menunjuk ke Utara dan kaki menunjuk ke Timur dari sudut sikunya. Tentukan arah batang dan kaki setelah diputar `90°` searah jarum jam (`CW`), lalu jelaskan mengapa posisi (batang Utara, kaki Barat) mustahil dihasilkan dari rotasi 2D.",
            steps: [
              "Catat posisi awal dari sudut siku: batang ke `Utara (0°)` dan kaki ke `Timur (90°)`. Arah dari batang ke kaki adalah `+90° CW`.",
              "Putar keduanya `+90° CW`: Utara (`0°`) berpindah ke `Timur (90°)`; Timur (`90°`) berpindah ke `Selatan (180°)`.",
              "Uji bentuk (batang Utara `0°`, kaki Barat `270°`): arah dari batang ke kaki menjadi `-90° CCW` (terbalik dari `+90° CW`). Maka bentuk itu adalah hasil pencerminan vertikal, bukan rotasi 2D.",
            ],
            answer:
              "`Setelah 90° CW: batang ke Timur dan kaki ke Selatan; bentuk kaki-ke-Barat adalah hasil cermin karena membalik arah CW menjadi CCW.`",
          },
          {
            problem:
              "Sebuah panah menunjuk ke arah Barat Laut (`315°`). Panah tersebut diputar `135°` searah jarum jam (`CW`), lalu `90°` berlawanan arah jarum jam (`CCW`). Ke arah mana panah menunjuk sekarang?",
            steps: [
              "Hitung sudut rotasi bersih: `+135° - 90° = +45° CW`.",
              "Tambahkan ke sudut awal Barat Laut (`315°`): `315° + 45° = 360° = 0°`.",
              "Sudut `0°` pada kompas adalah arah `Utara` (tepat jam 12).",
            ],
            answer: "`Utara`",
          },
        ],
        commonPitfall:
          "Tertukar antara `90° searah jarum jam (CW)` dan `90° berlawanan jarum jam (CCW)`. Ingat patokan cepat jam dinding: dari jam 12 ke jam 3 adalah `CW`, sedangkan dari jam 12 ke jam 9 adalah `CCW`.",
      },
      {
        stepNumber: "02",
        title: "Audit Serial & Analogi Figural dengan 4 Atribut Independen",
        explanation:
          "Gambar serial CPNS TIU hampir selalu menyembunyikan 2 sampai 4 pola sekaligus agar tampak rumit. Jangan memproses gambar secara utuh! Gunakan metode **Audit 4 Atribut Independen**:\n\n1. **Bentuk / Jumlah Sisi**: apakah poligon bertambah sisi (`3 -> 4 -> 5 -> 6`) atau berubah urutan tetap?\n2. **Jumlah Elemen**: apakah jumlah titik, garis, atau bangun kecil naik (`+1`, `+2`), turun, atau bergantian?\n3. **Rotasi & Pergerakan Posisi**: apakah penanda berpindah sudut `90° CW`, melompat `1` sisi, atau maju-mundur?\n4. **Arsiran / Warna (Fill)**: apakah hitam dan putih berselang-seling atau terjadi inversi (luar-dalam bertukar warna)?\n\nKelebihan teknik ini adalah **efek eliminasi instan**: begitu Anda menemukan aturan 1 atribut saja (misal harus berwarna putih), Anda langsung mencoret separuh opsi sebelum memeriksa atribut kedua.",
        formula:
          "Atribut 1: Bentuk dasar dan pertambahan jumlah sisi (`3, 4, 5, 6`) | Atribut 2: Jumlah elemen kecil (titik, garis, atau bangun dalam) | Atribut 3: Rotasi sudut (`+45°`, `+90°`) dan perpindahan pojok | Atribut 4: Pola arsiran/warna (hitam, putih, atau inversi bergantian)",
        examples: [
          {
            problem:
              "Pada serial 4 kotak: Kotak 1 = segitiga (`3` sisi) hitam dengan `1` titik di pojok kiri-atas; Kotak 2 = persegi (`4` sisi) putih dengan `2` titik di pojok kanan-atas; Kotak 3 = segilima (`5` sisi) hitam dengan `3` titik di pojok kanan-bawah. Tentukan tepat isi Kotak 4.",
            steps: [
              "Audit Atribut 1 (sisi): `3 -> 4 -> 5` ⇒ Kotak 4 memiliki `6` sisi (`segienam`).",
              "Audit Atribut 2 (warna): `hitam -> putih -> hitam` ⇒ Kotak 4 berwarna `putih`.",
              "Audit Atribut 3 (jumlah titik): `1 -> 2 -> 3` ⇒ Kotak 4 berisi `4` titik.",
              "Audit Atribut 4 (posisi pojok): kiri-atas -> kanan-atas -> kanan-bawah (berputar `90° CW` tiap langkah) ⇒ Kotak 4 di `pojok kiri-bawah`.",
            ],
            answer: "`Segienam putih dengan 4 titik di pojok kiri-bawah`",
          },
        ],
        commonPitfall:
          "Hanya mengecek atribut bentuk yang paling besar lalu langsung memilih opsi, padahal ada dua opsi berbentuk segienam yang hanya berbeda di warna atau posisi titik.",
      },
      {
        stepNumber: "03",
        title: "Strategi Matriks Gambar & Angka 3x3 (Latin, Overlay & XOR)",
        explanation:
          "Soal matriks `3 × 3` meminta Anda mengisi sel pojok kanan-bawah berdasarkan pola konsisten pada Baris 1 dan Baris 2 (atau Kolom 1 dan Kolom 2). Empat mekanisme berikut mencakup mayoritas soal matriks ujian:\n\n1. **Distribusi Latin (Kelengkapan 3 Jenis)**: setiap baris harus memuat tiga bentuk berbeda (misal lingkaran, segitiga, persegi) dan tiga arsiran berbeda tanpa pengulangan. Cek elemen mana yang belum muncul di Baris 3.\n2. **Overlay Penjumlahan (`OR`)**: Kolom 3 adalah tumpukan gabungan seluruh garis dari Kolom 1 dan Kolom 2.\n3. **Penghapusan Elemen Sama (`XOR`)**: jika suatu garis/titik muncul di Kolom 1 DAN Kolom 2 sekaligus, unsur itu **lenyap** di Kolom 3; yang hanya muncul di salah satu dipertahankan.\n4. **Aritmatika Baris/Kolom** (matriks angka): uji hubungan sederhana `K1, K2 -> K3` pada Baris 1 dan pastikan pola yang sama persis berlaku di Baris 2 sebelum diterapkan ke Baris 3.",
        formula:
          "Distribusi Latin: Tiap baris dan kolom memuat `3` bentuk/warna lengkap | Overlay (OR): Kolom 3 menggabungkan seluruh garis Kolom 1 dan 2 | Penghapusan (XOR): Garis yang sama di K1 dan K2 saling meniadakan | Matriks Angka: Uji operasi baris `K1, K2 ⇒ K3` atau jumlah konstan",
        examples: [
          {
            problem:
              "Pada matriks figural `3 × 3` berpola `XOR` per baris: Kolom 1 berisi `{garis vertikal, garis horizontal}` (membentuk `+`), dan Kolom 2 berisi `{garis horizontal, garis diagonal}`. Unsur apa yang tersisa di Kolom 3?",
            steps: [
              "Bandingkan setiap garis pada Kolom 1 dan Kolom 2.",
              "`Garis vertikal` hanya muncul di Kolom 1 -> dipertahankan.",
              "`Garis horizontal` muncul di Kolom 1 DAN Kolom 2 -> saling meniadakan (dihapus).",
              "`Garis diagonal` hanya muncul di Kolom 2 -> dipertahankan.",
            ],
            answer: "`Garis vertikal dan garis diagonal saja (tanpa garis horizontal)`",
          },
          {
            problem:
              "Tentukan bilangan pengganti `?` pada matriks angka `3 × 3` berikut:\nBaris 1: `4 | 7 | 15`\nBaris 2: `6 | 5 | 17`\nBaris 3: `9 | 4 | ?`",
            steps: [
              "Uji pola Baris 1: `2 × 4 + 7 = 8 + 7 = 15` (pola `2 × K1 + K2 = K3`).",
              "Verifikasi pada Baris 2: `2 × 6 + 5 = 12 + 5 = 17` (cocok tepat!).",
              "Terapkan ke Baris 3: `2 × 9 + 4 = 18 + 4 = 22`.",
            ],
            answer: "`22`",
          },
        ],
        commonPitfall:
          "Hanya mengecek pola pada Baris 1 lalu langsung menerapkannya ke Baris 3 tanpa membuktikan kecocokannya pada Baris 2. Aturan matriks sah HANYA jika bekerja identik di Baris 1 dan Baris 2 (atau Kolom 1 dan Kolom 2).",
      },
      {
        stepNumber: "04",
        title: "Aturan 1-Lompatan & Hukum Eliminasi pada Jaring-Jaring Kubus 3D",
        explanation:
          "Melipat jaring-jaring kubus secara mental sering membuat pusing, terutama jika polanya berbentuk tangga. Anda tidak perlu melipat seluruh kubus untuk menjawab 85% soal jaring kubus! Cukup temukan **3 pasang sisi saling berhadapan** menggunakan dua aturan cepat:\n\n1. **Aturan 1-Lompatan (Skip-One)**: pada deret lurus persegi dalam jaring kubus, dua sisi yang dipisahkan oleh **tepat 1 kotak** PASTI saling berhadapan (misal pada deret `1 - 2 - 3 - 4`, maka `1 <-> 3` dan `2 <-> 4`).\n2. **Aturan Huruf Z**: jika ada pola huruf `Z` (dua sisi terpisah 1 baris dan bergeser 1 kolom seperti tangga), dua sisi di ujung `Z` juga saling berhadapan.\n\nSetelah menemukan 3 pasangan berhadapan, terapkan **Hukum Emas Kubus 3D**: dua sisi yang saling berhadapan **TIDAK PERNAH BISA TAMPAK BERSAMAAN** pada sudut pandang kubus 3D (yang menampilkan 3 sisi bertemu di 1 titik sudut). Setiap opsi 3D yang menampilkan sepasang sisi berhadapan berdampingan dapat langsung dicoret!",
        formula:
          "Aturan 1-Lompatan: Dua sisi terpisah `1` kotak lurus pasti berhadapan | Aturan Huruf Z: Dua sisi ujung pola tangga `Z` saling berhadapan | Hukum 3D: Sisi berhadapan tidak pernah terlihat bersama di `1` sudut | Cek Pasangan: Kubus 3D sah mengambil tepat `1` sisi per pasangan",
        contrastive: {
          incorrectApproach:
            "Mengira pada jaring kubus salib `1 - 2 - 3 - 4` (dengan `5` di atas `2` dan `6` di bawah `2`), sisi ujung `1` dan `4` saling berhadapan.",
          correctApproach:
            "Terapkan aturan 1-lompatan: `1 <-> 3`, `2 <-> 4`, dan `5 <-> 6`. Saat dilipat mengelilingi kubus, sisi ujung `1` dan `4` justru bertemu dan bersebelahan!",
          reason:
            "Keempat sisi `1-2-3-4` membentuk sabuk 4 sisi kubus (kiri, bawah, kanan, atas), sehingga ujung pertama (`1`) selalu menyambung dengan ujung keempat (`4`).",
        },
        examples: [
          {
            problem:
              "Pada jaring-jaring kubus berbentuk salib dengan deret mendatar `[1] - [2] - [3] - [4]`, sisi `[5]` di atas `[2]`, dan sisi `[6]` di bawah `[2]`, tentukan ketiga pasang sisi berhadapan dan uji apakah kubus 3D yang menampilkan sisi `{1, 3, 5}` mungkin dibentuk.",
            steps: [
              "Deret lurus mendatar `1 - 2 - 3 - 4` dengan aturan 1-lompatan menghasilkan pasangan `1 <-> 3` dan `2 <-> 4`.",
              "Deret lurus vertikal `5 - 2 - 6` dengan aturan 1-lompatan menghasilkan pasangan `5 <-> 6`.",
              "Uji kubus 3D `{1, 3, 5}`: karena `1` dan `3` adalah pasangan berhadapan, keduanya mustahil tampak bersamaan di satu sudut pandang 3D.",
            ],
            answer:
              "`Pasangan berhadapan: (1, 3), (2, 4), (5, 6); kubus {1, 3, 5} MUSTAHIL dibentuk.`",
            shortcutNote:
              "Kubus 3D yang sah harus mengambil tepat 1 sisi dari `{1, 3}`, 1 dari `{2, 4}`, dan 1 dari `{5, 6}`, misalnya `{1, 2, 5}` atau `{3, 4, 6}`.",
          },
        ],
        commonPitfall:
          "Berhenti memeriksa setelah lolos uji pasangan berhadapan jika masih tersisa dua opsi kandidat. Bila tersisa dua opsi yang keduanya lolos aturan 1-lompatan, barulah periksa **arah putar (CW/CCW)** ketiga sisi mengelilingi sudut temu serta orientasi simbol di dalam tiap sisi.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Dasar (Imajinasi Utuh)",
      basic:
        "Memutar keseluruhan gambar kompleks atau melipat keenam sisi kubus sekaligus di dalam pikiran hingga sering kehilangan fokus arah.",
      standardLabel: "Cara Standar (Audit 4 Atribut & Pasangan Berhadapan)",
      standard:
        "Memeriksa atribut bentuk, jumlah, rotasi, dan warna satu per satu pada serial, serta mendata 3 pasangan berhadapan pada soal jaring kubus.",
      shortcutLabel: "Trik 30 Detik (Eliminasi 1-Atribut + Uji Kiralitas CW/CCW)",
      shortcut:
        "Cari 1 atribut pembeda paling cepat (warna/jumlah) atau pasangan berhadapan jaring kubus untuk langsung mencoret 2-3 opsi salah dalam 15 detik pertama, lalu verifikasi sisanya lewat kiralitas `CW`/`CCW`.",
      analysis:
        "Soal figural dan spasial adalah sumber poin tercepat di CPNS TIU bila dikerjakan dengan eliminasi sistematis. Memecah gambar menjadi atribut kecil dan aturan 1-lompatan menghilangkan kelelahan visual di seperempat akhir durasi ujian.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Identifikasi Jenis Tantangan Figural-Spasial",
        question: "Tipe soal visual apa yang sedang Anda hadapi?",
        branches: [
          {
            condition: "Rotasi gambar tunggal atau mencari 1 gambar yang berbeda (ketidaksamaan)",
            outcome: "Lakukan Uji Kiralitas (`CW` vs `CCW`) pada 1 cabang asimetris untuk memisahkan rotasi dari cermin",
            rule: "Satu gambar yang arah beloknya terbalik dari tiga lainnya pasti merupakan hasil pencerminan.",
          },
          {
            condition: "Serial gambar berurutan atau matriks `3 × 3`",
            outcome: "Lacak 4 atribut terpisah (bentuk, jumlah, rotasi, warna) atau cek Distribusi Latin / XOR",
            rule: "Eliminasi opsi setelah tiap 1 atribut ditemukan agar tidak terbebani gambar penuh.",
          },
        ],
      },
      {
        step: "Langkah 2: Protokol Cepat Soal Jaring-Jaring Kubus 3D",
        question: "Sudahkah Anda mencatat 3 pasangan sisi berhadapan?",
        branches: [
          {
            condition: "Ada opsi yang menampilkan dua sisi berhadapan secara bersamaan",
            outcome: "Coret opsi tersebut seketika tanpa perlu membayangkan lipatan 3D",
            rule: "Dua sisi yang terpisah 1 kotak lurus atau berada di ujung pola `Z` tidak pernah bertemu di sudut yang sama.",
          },
          {
            condition: "Masih tersisa dua opsi setelah uji sisi berhadapan",
            outcome: "Cek urutan searah jarum jam (`CW`) ketiga sisi di sekitar titik sudut temunya",
            rule: "Lipatan 3D menjaga urutan siklik `CW` tiga sisi yang bertemu di satu sudut pada jaring-jaring aslinya.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Kemampuan Figural (analogi gambar, ketidaksamaan/rotasi vs cermin, serial 4 atribut, dan jaring kubus) menyumbang sekitar 8 hingga 10 soal dari 35 soal SKD CPNS TIU. Penguasaan aturan 1-lompatan dan uji kiralitas memberi keunggulan skor signifikan.",
      bumnApplication:
        "TKD BUMN dan psikotes korporasi besar (subtes Abstract Reasoning / Diagrammatic) menguji intensif matriks `3 × 3` (Distribusi Latin & XOR) serta rotasi spasial dengan batas waktu ketat sekitar 40 detik per butir.",
      lpdpScoringImpact:
        "Ketajaman abstraksi pola visual memperkuat kecepatan analisis grafik dan matriks kuantitatif pada TBS LPDP, sekaligus melatih ketelitian audit multi-atribut tanpa tergesa-gesa.",
    },
    questions: [
      {
        id: "m16-q1",
        difficulty: "Dasar",
        question:
          "Sebuah anak panah mula-mula menunjuk tepat ke arah Utara (`0°`). Anak panah tersebut diputar `90°` searah jarum jam (`CW`), kemudian diputar `180°`, lalu diputar `45°` berlawanan arah jarum jam (`CCW`). Ke arah mana anak panah menunjuk sekarang?",
        options: ["Barat Daya", "Barat Laut", "Timur Laut", "Tenggara"],
        correctAnswer: "Barat Daya",
        ruleReference: "Penjumlahan Sudut Rotasi Bersih (+CW dan -CCW)",
        explanation:
          "Hitung sudut bersih dari Utara (`0°`): `+90° + 180° - 45° = 225°`. Pada kompas, Utara = `0°`, Timur = `90°`, Selatan = `180°`, Barat = `270°`, sehingga `225°` berada tepat di antara Selatan dan Barat, yaitu `Barat Daya`. (Verifikasi bertahap: Utara -> Timur -> Barat -> mundur `45°` CCW ke Barat Daya).",
      },
      {
        id: "m16-q2",
        difficulty: "Dasar",
        question:
          "Suatu jaring-jaring kubus berbentuk salib memiliki deret mendatar `[A] - [B] - [C] - [D]`, dengan sisi `[E]` menempel di atas `[B]` dan sisi `[F]` menempel di bawah `[B]`. Kombinasi tiga sisi yang MUNGKIN tampak bersamaan pada satu sudut pandang kubus 3D adalah...",
        options: [
          "A, B, dan C",
          "B, D, dan E",
          "C, E, dan F",
          "A, D, dan F",
        ],
        correctAnswer: "A, D, dan F",
        ruleReference: "Aturan 1-Lompatan & Hukum Eliminasi Sisi Berhadapan Kubus 3D",
        explanation:
          "Dengan aturan 1-lompatan diperoleh 3 pasangan sisi berhadapan: `A <-> C`, `B <-> D`, dan `E <-> F`. Opsi 1 gagal karena `A` dan `C` berhadapan; opsi 2 gagal karena `B` dan `D` berhadapan; opsi 3 gagal karena `E` dan `F` berhadapan. Opsi 4 (`A, D, dan F`) mengambil tepat satu sisi dari tiap pasangan sehingga sah membentuk sudut 3D.",
      },
      {
        id: "m16-q3",
        difficulty: "Menengah",
        question:
          "Sebuah huruf `L` bersiku terletak pada bidang datar dengan batang menunjuk ke Utara dan kaki menunjuk ke Timur dari sudut sikunya (sudut dari batang ke kaki adalah `90°` searah jarum jam). Manakah posisi berikut yang BUKAN hasil rotasi murni 2D (melainkan hasil pencerminan)?",
        options: [
          "Batang menunjuk ke Selatan, kaki menunjuk ke Barat",
          "Batang menunjuk ke Barat, kaki menunjuk ke Utara",
          "Batang menunjuk ke Selatan, kaki menunjuk ke Timur",
          "Batang menunjuk ke Timur, kaki menunjuk ke Selatan",
        ],
        correctAnswer: "Batang menunjuk ke Selatan, kaki menunjuk ke Timur",
        ruleReference: "Uji Kiralitas Rotasi Murni (CW Tetap) vs Pencerminan (CW -> CCW)",
        explanation:
          "Rotasi murni 2D selalu mempertahankan arah `+90° CW` dari batang ke kaki: Timur ke Selatan (`+90° CW`, rotasi `90°`), Selatan ke Barat (`+90° CW`, rotasi `180°`), dan Barat ke Utara (`+90° CW`, rotasi `270°`). Sebaliknya, Selatan (`180°`) ke Timur (`90°`) berputar `-90° CCW`, yang membuktikan opsi keempat adalah hasil pencerminan.",
      },
      {
        id: "m16-q4",
        difficulty: "Menengah",
        question:
          "Pada matriks figural `3 × 3`, kolom ke-3 dibentuk lewat aturan `XOR` antara kolom ke-1 dan kolom ke-2 (elemen yang muncul di KEDUA kolom dihapus, sedangkan elemen yang hanya muncul di satu kolom dipertahankan). Jika Kolom 1 berisi `{garis atas, garis kiri, lingkaran tengah}` dan Kolom 2 berisi `{garis kiri, garis bawah, lingkaran tengah}`, maka isi Kolom 3 adalah...",
        options: [
          "Garis atas, garis bawah, dan lingkaran tengah",
          "Garis atas dan garis bawah saja",
          "Garis kiri dan lingkaran tengah saja",
          "Garis atas, garis kiri, dan garis bawah",
        ],
        correctAnswer: "Garis atas dan garis bawah saja",
        ruleReference: "Aturan Matriks 3x3 Penghapusan Elemen Sama (XOR)",
        explanation:
          "Elemen yang muncul di kedua kolom (`garis kiri` dan `lingkaran tengah`) saling meniadakan sehingga lenyap di Kolom 3. Yang hanya muncul di salah satu kolom adalah `garis atas` (Kolom 1 saja) dan `garis bawah` (Kolom 2 saja).",
      },
      {
        id: "m16-q5",
        difficulty: "Lanjutan",
        question:
          "Perhatikan pola 4 atribut pada serial berikut:\n- Kotak 1: Segitiga (`3` sisi), hitam, `2` titik, panah ke Utara (`0°`).\n- Kotak 2: Persegi (`4` sisi), putih, `4` titik, panah ke Timur (`90°`).\n- Kotak 3: Segilima (`5` sisi), hitam, `6` titik, panah ke Selatan (`180°`).\n- Kotak 4: Segienam (`6` sisi), putih, `8` titik, panah ke Barat (`270°`).\nJika pola berlanjut konsisten hingga Kotak 6, deskripsi yang tepat untuk Kotak 6 adalah...",
        options: [
          "Segidelapan hitam, 12 titik, panah ke Timur",
          "Segidelapan putih, 12 titik, panah ke Selatan",
          "Segitujuh hitam, 10 titik, panah ke Utara",
          "Segidelapan putih, 12 titik, panah ke Timur",
        ],
        correctAnswer: "Segidelapan putih, 12 titik, panah ke Timur",
        ruleReference: "Audit 4 Atribut Independen pada Serial Figural",
        explanation:
          "Lacak setiap atribut hingga Kotak 6 (bukan Kotak 5!). Jumlah sisi (`+1`): `3, 4, 5, 6, 7, 8` (`Segidelapan`). Warna (bergantian, genap = putih): Kotak 6 = `putih`. Jumlah titik (`+2`): `2, 4, 6, 8, 10, 12` (`12 titik`). Arah panah (`+90° CW`): K4 Barat -> K5 Utara -> K6 `Timur`. Maka Kotak 6 adalah `Segidelapan putih, 12 titik, panah ke Timur`.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m16-e1",
        flawLocation: "Salah menentukan pasangan berhadapan pada deret 4 sisi kubus",
        flawedWork:
          "Pada jaring-jaring kubus deret lurus `1 - 2 - 3 - 4`, peserta menyimpulkan sisi `1` berhadapan dengan sisi `4` karena berada di kedua ujung.",
        correctedWork:
          "Dengan aturan 1-lompatan, `1` berhadapan dengan `3` dan `2` berhadapan dengan `4`; sisi `1` dan sisi `4` justru bertemu dan bersebelahan saat dilipat.",
        reason:
          "Empat sisi berderet membentuk keliling sabuk kubus (4 sisi melingkar penuh), sehingga sisi ke-1 terpisah 2 langkah dari sisi ke-3 dan langsung menyambung dengan sisi ke-4.",
      },
      {
        id: "m16-e2",
        flawLocation: "Tertukar antara rotasi 180 derajat dan pencerminan vertikal",
        flawedWork:
          "Memilih huruf `F` tegak yang lengannya menghadap ke kiri sebagai hasil rotasi `180°` dari huruf `F` normal.",
        correctedWork:
          "Rotasi `180°` memutar huruf `F` sehingga batangnya di kanan dan kedua lengannya berada di **bagian bawah** menghadap ke kiri; huruf `F` tegak menghadap kiri adalah hasil pencerminan vertikal.",
        reason:
          "Rotasi `180°` membalik arah atas-bawah sekaligus kiri-kanan; membalik kiri-kanan saja tanpa membalik atas-bawah adalah refleksi cermin.",
      },
    ],
  },
];
