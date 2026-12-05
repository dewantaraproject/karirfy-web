import type { LearningModule } from "../../types/modules";

export const PHASE8_VERBAL_NUM_MODULES: LearningModule[] = [
  {
    id: "mod-30-skd-tiu-silogisme-analitis",
    moduleNumber: 30,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Visual & Logika (Paket 1 · 35 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 7 Soal TIU",
    tone: "c-graphite",
    title: "TIU · Silogisme, Induktif & Analitis",
    subtitle:
      "Bedah 7 soal Paket 1: Generalisasi obat puskesmas & waktu bongkar muat, syarat mutlak kenaikan pangkat, arsip digital, cadangan air, dermaga 6 kapal, dan meja bundar 6 dokter.",
    levelBadge: "Fase 8 · Bedah TIU #31-37",
    estimatedMinutes: 24,
    linkedExerciseType: "Verbal Reasoning",
    tags: [
      "skd",
      "bedah paket 1",
      "tiu",
      "silogisme",
      "induktif",
      "analitis",
      "meja bundar",
    ],
    mentalModelIntro:
      "Tujuh soal pembuka TIU Paket 1 (`#31` sampai `#37`) menguji tiga pilar penalaran logis-analitis secara beruntun: **Penalaran Induktif berbasis tabel kasus** (`#31`, `#34`), **Silogisme Kondisional, Kuantor & De Morgan** (`#32`, `#35`, `#37`), serta **Penalaran Analitis Linier & Meja Bundar 6 Posisi** (`#33`, `#36`). Bila dikerjakan dengan membaca berulang-ulang tanpa simbolisasi, ketujuh soal ini menyedot lebih dari 9 menit!\n\nDengan protokol visual di modul ini, setiap bentuk soal diubah menjadi diagram kerja kilat: ubah kalimat *'hanya jika'* menjadi arah implikasi `P → Q` agar `modus tollens` terbaca dalam 5 detik, pecah data induktif ke pasangan baris kontrol (A vs B) sehingga variabel kunci langsung menonjol, serta kunci elemen jangkar paling kaku pada posisi 1 hingga 6 atau meja bundar berhadapan sebelum menggambar slot.",
    goldenRules: [
      "Terjemahkan kalimat **'P hanya jika Q'** sebagai implikasi `P → Q` (BUKAN `Q → P`!). Jika diketahui `~Q` (syarat perlu gagal), maka otomatis `~P` (`Modus Tollens`).",
      "Pada **Penalaran Induktif 4 kasus**, jangan rata-ratakan semua teks: cari sepasang kasus yang **hanya berbeda pada 1 variabel** untuk mengisolasi faktor terkuat (mis. Gudang 1 vs 2, Dermaga 1 vs 2).",
      "Pada kuantor campuran (`Semua A adalah B`, `Sebagian A adalah D`), tarik kesimpulan beriris di **lingkaran dalam `Sebagian`** saja; jangan pernah melompat ke kesimpulan universal `Tidak ada D yang C` di luar himpunan `B`.",
      "Untuk **Analitis Linier & Meja Bundar 6 kursi**, selalu gambar skema slot 1..6 dan tanam dulu aturan terkuat (**berhadapan 1-4** di lingkaran atau blok berjarak tetap seperti **Dewa-_-Elang**).",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Silogisme 'Hanya Jika', Konjungsi & Kuantor Sebagian (#32 & #35)",
        explanation:
          "Soal `#32` dan `#35` membedah jebakan klasik silogisme CPNS: membalik arti kata **'hanya jika'** (`P hanya jika Q` bermakna `P → Q`, artinya `Q` adalah syarat wajib agar `P` terjadi, bukan sebaliknya `Q` otomatis menghasilkan `P`!) serta membenturkan kuantor **'Semua'** dan **'Sebagian'** pada kasus arsip digital (`#35`). Di Soal `#35`, ada `x` yang termasuk berkas pimpinan (`A → B`) sekaligus rahasia negara (`D`). Kontraposisi `(B dan C) → ~D` berarti `D → ~(B dan C)`. Karena `x` sudah di `B`, `x` tidak mungkin di `C` → **Sebagian A bukan C**.",
        diagram: {
          kind: "venn-syllogism",
          title: "Diagram Venn & Arah Panah Silogisme 'Hanya Jika' serta Kuantor Sebagian",
          caption:
            "Periksa hubungan himpunan B (Terpenuhi Syarat Wajib) dan irisan Sebagian A agar tidak terjebak membalik implikasi maupun menyamaratakan kuantor.",
        },
        formula:
          "`P hanya jika Q` ≡ `P → Q` (Kontraposisi: `~Q → ~P`) | Kuantor Irisan: `(x ∈ A ∩ D) ∧ (A ⊂ B)` ⇒ `x ∈ B ∩ D ⇒ x ∉ C`",
        contrastive: {
          incorrectApproach:
            "Mengira `'diusulkan hanya jika kinerja sangat baik'` berarti `'kinerja sangat baik → pasti diusulkan'` (#32), atau menyimpulkan `'tidak ada dokumen rahasia negara yang boleh diakses lintas unit'` secara umum di luar himpunan arsip terenkripsi (#35).",
          correctApproach:
            "Ubah frasa `'hanya jika'` ke bentuk panah standar `Akibat → Syarat Perlu`, lalu uji negasi fakta Damar (`~S → ~(Q ∧ R)` + `R` ⇒ `~Q` ⇒ `~P`). Pada #35, kunci batas Premis (2) yang hanya membatasi dokumen yang sekaligus terenkripsi lapis ganda.",
          reason:
            "Pengecoh silogisme BKN dirancang menguji kesalahan formal paling sering: **konvers `Q → P`** dan **over-generalisasi di luar batas himpunan premis**.",
        },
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
                trapReason: "Kesalahan konvers Q → P: Premis (1) adalah 'hanya jika' (P → Q), bukan jaminan setiap Q pasti P.",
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
                trapReason: "Bertentangan langsung dengan fakta Premis (3): Damar TELAH menyelesaikan uji kompetensi.",
              },
              {
                id: "D",
                text: "Setiap pegawai yang berkasnya diteruskan ke tim penilai pusat pasti langsung diusulkan naik pangkat.",
                isCorrect: false,
                trapReason: "Membalik rantai syarat tanpa dasar sah dari Premis (1) maupun (2).",
              },
              {
                id: "E",
                text: "Damar meraih predikat kinerja sangat baik dua tahun berturut-turut, tetapi gagal naik pangkat.",
                isCorrect: false,
                trapReason: "Jika Damar punya Q dan R sekaligus, Premis (2) memaksa berkasnya diteruskan (kontradiksi fakta).",
              },
            ],
            steps: [
              "Simbolkan: `P` = diusulkan, `Q` = kinerja sangat baik 2 tahun, `R` = uji kompetensi selesai, `S` = berkas diteruskan.",
              "Premis (1): `P → Q`. Premis (2): `(Q ∧ R) → S`. Fakta Damar (3): `R` benar dan `~S`.",
              "Modus Tollens pada (2): `~S` memaksa `~(Q ∧ R)`. Karena `R` benar, wajib `~Q`. Lanjut Modus Tollens (1): `~Q → ~P` (`Opsi B`).",
            ],
            answer: "`Opsi B` (Damar tidak dapat diusulkan naik pangkat pilihan pada periode tersebut)",
            shortcutNote:
              "Berkas gagal diteruskan padahal syarat `R` beres = pasti `Q` gagal → syarat mutlak usul `P` ikut gugur!",
          },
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
                trapReason: "Over-generalisasi: Premis (3) hanya menyebut SEBAGIAN yang memuat rahasia negara, bukan semuanya.",
              },
              {
                id: "B",
                text: "Sebagian berkas keputusan strategis pimpinan boleh diakses lintas unit tanpa izin khusus.",
                isCorrect: false,
                trapReason: "Kekeliruan kuantor: dari 'sebagian bukan C', tidak otomatis berlaku 'sebagian pasti C'.",
              },
              {
                id: "C",
                text: "Semua dokumen terenkripsi lapis ganda merupakan berkas keputusan strategis pimpinan kementerian.",
                isCorrect: false,
                trapReason: "Kesalahan konvers Premis (1): 'Semua A adalah B' tidak berarti 'Semua B adalah A'.",
              },
              {
                id: "D",
                text: "Tidak ada dokumen yang memuat data rahasia negara yang boleh diakses lintas unit tanpa izin khusus.",
                isCorrect: false,
                trapReason: "Jebakan tajam: Premis (2) hanya berlaku pada dokumen TERENKRIPSI LAPIS GANDA, tidak menjangkau dokumen di luar B.",
              },
              {
                id: "E",
                text: "Sebagian berkas keputusan strategis pimpinan tidak boleh diakses lintas unit tanpa izin khusus.",
                isCorrect: true,
              },
            ],
            steps: [
              "Labeli himpunan: `A` = keputusan strategis, `B` = terenkripsi ganda (`A ⊂ B`), `C` = boleh diakses bebas, `D` = rahasia negara.",
              "Premis (3): ada berkas `x` di `A ∩ D`. Karena `A ⊂ B`, maka `x` juga berada di `B`.",
              "Kontraposisi (2): `(B ∧ C) → ~D` menjadi `D → ~(B ∧ C)`. Karena `x` punya `D` dan `B`, maka `x` wajib `~C` → sebagian `A` bukan `C` (`Opsi E`).",
            ],
            answer: "`Opsi E` (Sebagian berkas keputusan strategis tidak boleh diakses lintas unit tanpa izin khusus)",
            shortcutNote:
              "Bila ada kata `'Sebagian'` di Premis (3), buang semua opsi `'Semua/Tidak ada'` yang melebihi cakupan irisannya!",
          },
        ],
        commonPitfall:
          "Terpancing `Opsi D` pada Soal #35 yang terdengar aman secara akal sehat ('dokumen rahasia tak boleh diakses bebas'), padahal logika formal hanya mengizinkan kesimpulan di dalam lingkup `dokumen terenkripsi lapis ganda` (`Opsi E`).",
      },
      {
        stepNumber: "02",
        title: "Penalaran Induktif 4 Kasus: Isolasi Variabel Dominan (#31 & #34)",
        explanation:
          "Dua soal Penalaran Induktif Paket 1 (`#31` stok obat puskesmas & `#34` waktu tunggu dermaga) dirancang agar peserta tidak membaca dari atas ke bawah dengan hafalan. Trik tercepat adalah **mengisolasi dua baris kontras**: pada `#31`, bandingkan `(1)` gudang besar kapal umum bulanan (kosong 19 hari) melawan `(2)` gudang kecil perahu dinas 2 minggu sekali (kosong 2 hari) dan `(3)` kapal umum 2 minggu sekali (kosong 11 hari). Terlihat jelas **keandalan armada dan frekuensi pasok mengalahkan luas gudang**. Pada `#34`, bandingkan Dermaga 2 (hanya verifikasi dokumen prakedatangan → pangkas 17 jam!) vs Dermaga 1 tambah derek (-5 jam) & Dermaga 4 perluas lapangan (-6 jam).",
        diagram: {
          kind: "inductive-pattern-map",
          title: "Peta Isolasi Variabel Induktif 4 Baris Data",
          caption:
            "Eksplorasi aturan membandingkan dua kelompok pengamatan berpasangan untuk menentukan faktor sebab-akibat terkuat.",
        },
        formula:
          "Uji Pasangan Kontrol: `Gudang Kecil + Perahu Dinas 2 Mgg = 2 H` vs `Gudang Besar + Kapal Umum 1 Bln = 19 H` | Dermaga 2 (`-17 Jam`) vs Dermaga 1 (`-5 Jam`)",
        contrastive: {
          incorrectApproach:
            "Memilih variabel di luar data (seperti lonjakan pasien musiman, harga grosir provinsi, atau turunnya volume kapal) atau memilih perluasan gudang/lapangan padahal selisihnya kecil.",
          correctApproach:
            "Kunci 1 pasang pengamatan dengan perbedaan terbesar (misalnya `39→22 jam` = `-17 jam` pada verifikasi prakedatangan saja), lalu pilih kesimpulan berpredikat probabilistik (`cenderung`, `berpeluang`).",
          reason:
            "Di soal induktif BKN, opsi pengacau sering membawa faktor luar yang masuk akal secara dunia nyata namun **nol bukti** di dalam empat poin teks.",
        },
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
                trapReason: "Terbantah oleh kelompok (1) vs (2): gudang besar + bulanan tetap kosong 19 hari!",
              },
              {
                id: "C",
                text: "Jadwal pasok dua pekan sekali dan pemakaian kapal umum berpeluang menjaga stok lebih stabil dari gudang.",
                isCorrect: false,
                trapReason: "Terbantah oleh kelompok (3): kapal umum dua pekan tetap kosong 11 hari.",
              },
              {
                id: "D",
                text: "Lonjakan kunjungan pasien musiman dan jauhnya pulau lebih memicu kekosongan obat di tiap puskesmas.",
                isCorrect: false,
                trapReason: "Faktor di luar data: teks sama sekali tidak mencatat kunjungan pasien musiman atau jarak pulau.",
              },
              {
                id: "E",
                text: "Pengadaan perahu dinas baru serta kontrak grosir provinsi lebih menekan harga beli obat di kepulauan.",
                isCorrect: false,
                trapReason: "Tidak ada data harga beli obat di seluruh poin (1)-(4).",
              },
            ],
            steps: [
              "Ekstrak metrik tiap poin: `(1) Besar+Umum+1Bln = 19`, `(2) Kecil+Dinas+2Pkn = 2`, `(3) Sedang+Umum+2Pkn = 11`, `(4) Besar+Dinas+2Pkn = 0`.",
              "Bandingkan `(1)` vs `(2)`: gudang kecil jauh lebih unggul saat frekuensi `2 pekan` + armada `perahu dinas`.",
              "Bandingkan `(2)` vs `(3)`: frekuensi sama (2 pekan), tetapi perahu dinas (2 hari) jauh lebih andal daripada kapal umum (11 hari) → `Opsi A`.",
            ],
            answer: "`Opsi A` (Keandalan armada & frekuensi distribusi lebih menentukan stok daripada luas gudang)",
            shortcutNote:
              "Cari selalu data terburuk (19 hari) vs terbaik (0 & 2 hari), lalu buang opsi yang menyebut variabel di luar teks (harga beli / jumlah pasien).",
          },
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
                trapReason: "Terbalik: Dermaga 1 (tambah derek) hanya turun 5 jam, kalah jauh dari Dermaga 2 (-17 jam).",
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
                trapReason: "Lapangan (-6 jam di D4) vs derek (-5 jam di D1) bukan pola utama; D2 + D3 membuktikan dokumen prakedatangan jauh dominan.",
              },
              {
                id: "D",
                text: "Menurunnya volume kapal di Dermaga 3 cenderung menjadi penyebab utama waktu tunggu paling singkat.",
                isCorrect: false,
                trapReason: "Volume kunjungan kapal tidak tercatat di keempat poin data.",
              },
              {
                id: "E",
                text: "Pengurangan jumlah derek lama di dermaga utama berperan besar mempercepat pemeriksaan bea cukai.",
                isCorrect: false,
                trapReason: "Dermaga 2 tidak mengurangi derek (hanya mempertahankan), dan alat derek tak mengurus bea cukai.",
              },
            ],
            steps: [
              "Hitung selisih penurunan waktu tunggu per dermaga: D1 `+derek` = `-5 jam`; D2 `+verifikasi awal` = `-17 jam`; D3 `+verifikasi + lapangan` = `-23 jam`; D4 `+lapangan` = `-6 jam`.",
              "Bandingkan variabel tunggal D2 (`-17 jam`) vs D1 (`-5 jam`) & D4 (`-6 jam`).",
              "Verifikasi dokumen prakedatangan jelas lebih berdampak besar daripada tambah derek (`Opsi B`).",
            ],
            answer: "`Opsi B` (Verifikasi dokumen sebelum kapal tiba berpotensi lebih memangkas waktu tunggu daripada tambah alat)",
            shortcutNote:
              "Catat cukup selisih angkanya saja di kertas buram: `D1: -5 | D2: -17 | D3: -23 | D4: -6` → pemenangnya langsung menonjol!",
          },
        ],
        commonPitfall:
          "Tertipu memilih opsi C pada #34 karena melihat `6 jam > 5 jam`. Meski angka 6 > 5 benar secara mentah, perhatikan Dermaga 3 & 2 membuktikan faktor dominan yang dicari soal adalah selisih ekstrem `-17 jam` dan `-23 jam`.",
      },
      {
        stepNumber: "03",
        title: "Analitis Linier 6 Slot & Meja Bundar 6 Dokter (#33 & #36)",
        explanation:
          "Soal `#33` (6 kapal di dermaga 1-6) dan `#36` (6 dokter di meja bundar) tampak rumit bila dicoba secara acak, padahal selesai dalam 30 detik memakai **diagram blok & garis berhadapan**. Pada `#33`, ikat pasangan mutlak `[BC]` dan selang tetap `[D _ E]` dengan `B < D`, lalu Garuda di ujung 1 atau 6, sehingga hanya tersisa **dua konfigurasi sah**: `B-C-D-F-E-G` dan `G-B-C-D-F-E`. Uniknya, pernyataan yang **PASTI BENAR** tidak bergantung pada lokasi Garuda (`1` vs `6`): di keduanya, `F` wajib mengisi celah `[D F E]`! Di `#36`, tanam jangkar `Hana(1) - Kevin(4)`, lalu Jeni tidak dekat Hana/Lina sehingga hanya tersisa susunan melingkar unik `H-I-L-K-J-M`.",
        diagram: {
          kind: "circular-seating",
          title: "Diagram Meja Bundar 6 Kursi & Slot Linier Jangkar Terkunci",
          caption:
            "Simulasikan penempatan jangkar berhadapan (kursi 1 ↔ 4) dan blok terikat (BC, D_E) untuk menemukan posisi yang pasti invarian terhadap pencerminan.",
        },
        formula:
          "Analitis Linier: `Garuda(1/6)` + `[BC]` + `[D_E]` ⇒ `F pasti di antara D & E` | Meja Bundar: `Kursi 1 ↔ 4` (`Hana ↔ Kevin`) ⇒ `Irfan ↔ Jeni`",
        contrastive: {
          incorrectApproach:
            "Langsung memilih satu kemungkinan posisi tetap seperti `'Garuda di dermaga 1'` (#33) tanpa mengecek apakah kasus Garuda di dermaga 6 masih sah.",
          correctApproach:
            "Jika pertanyaan berbunyi `'pernyataan yang PASTI BENAR (berlaku pada semua kemungkinan)'`, selalu bangun dua cabang valid (`G=1` vs `G=6`) lalu cari fakta **invarian** yang benar di kedua cabang (`F antara D dan E`).",
          reason:
            "Soal analitis modern hampir selalu punya **dua permutasi sah** agar peserta yang hanya menguji satu sketsa terjebak memilih kondisi parsial.",
        },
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
                trapReason: "Hanya terjadi pada skenario G di 1; gagal saat susunan sah B-C-D-F-E-G.",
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
                trapReason: "Hanya terjadi pada skenario B-C-D-F-E-G; gagal bila G bersandar di dermaga 1.",
              },
              {
                id: "D",
                text: "Dewa bersandar di dermaga 4 dan Elang berada di dermaga 6.",
                isCorrect: false,
                trapReason: "Hanya berlaku bila G di 1 (G-B-C-D-F-E); saat G di 6, Dewa di 3 dan Elang di 5.",
              },
              {
                id: "E",
                text: "Elang bersandar tepat di sebelah timur Cakra tanpa selang.",
                isCorrect: false,
                trapReason: "Mustahil: karena B < D dan E = D + 2, antara Cakra dan Elang minimal disela Dewa.",
              },
            ],
            steps: [
              "Bentuk dua blok wajib: blok `[B C]` dan blok berjarak 2 `[D _ E]`, dengan `[B C]` di sebelah kiri `D`.",
              "Fajar harus di timur Cakra dan mengisi 1 kursi kosong tersisa bersama Garuda (ujung `1` atau `6`). Jika Fajar di ujung lain, blok `[B C D _ E]` menyisakan lubang di tengah `D _ E` yang tak mungkin diisi kapal lain!",
              "Maka dua susunan sah hanyalah `B-C-D-F-E-G` dan `G-B-C-D-F-E`. Di keduanya, `Fajar` tepat di antara `Dewa` & `Elang` (`Opsi B`).",
            ],
            answer: "`Opsi B` (Fajar bersandar tepat di antara Dewa dan Elang)",
            shortcutNote:
              "Blok `[D _ E]` butuh tepat 1 pengisi celah tengah. Karena `[BC]` lebih barat dari `D` dan `G` di ujung, satu-satunya pengisi celah pasti `F`!",
          },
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
                trapReason: "Syarat (3) jelas mengunci Lina berhadapan langsung dengan Mario, bukan Jeni.",
              },
              {
                id: "B",
                text: "Irfan duduk berhadapan langsung dengan Mario di meja itu.",
                isCorrect: false,
                trapReason: "Lina dan Mario saling berhadapan (pasangan berhadapan tertutup).",
              },
              {
                id: "C",
                text: "Kevin duduk tepat di sebelah Irfan dan berhadapan Mario.",
                isCorrect: false,
                trapReason: "Kevin berhadapan dengan Hana (Syarat 1) dan tidak bersebelahan dengan Irfan.",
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
                trapReason: "Hana berhadapan langsung dengan Kevin, serta diapit oleh Irfan dan Mario.",
              },
            ],
            steps: [
              "Kunci jangkar diagonal meja 6 kursi: `Hana ↔ Kevin`, `Lina ↔ Mario` → otomatis 2 orang tersisa `Irfan` dan `Jeni` PASTI saling berhadapan (`Opsi D`)!",
              "Verifikasi urutan melingkar untuk kepastian penuh: letakkan `Hana(1)`, `Kevin(4)`, `Irfan(2)`. Syarat `Jeni` tak dekat `Hana(2,6)` & berhadapan `Irfan(2)` mengunci `Jeni(5)`.",
              "Agar `Jeni(5)` tidak bersebelahan `Lina`, maka `Mario(6)` & `Lina(3)` → urutan unik `H-I-L-K-J-M`.",
            ],
            answer: "`Opsi D` (Irfan duduk berhadapan langsung dengan Jeni)",
            shortcutNote:
              "Trik 5 detik meja 6 kursi: `H↔K` (2 orang) + `L↔M` (2 orang) → sisa 2 orang (`I` & `J`) OTOMATIS berhadapan tanpa menggambar lingkaran!",
          },
        ],
        commonPitfall:
          "Menghabiskan 1,5 menit menggambar kursi searah vs berlawanan jarum jam di #36 padahal 2 pasang berhadapan (`H↔K` dan `L↔M`) langsung menyisakan pasangan diagonal ke-3 (`I↔J`).",
      },
      {
        stepNumber: "04",
        title: "Hukum De Morgan & Silogisme Multi-Premis (#37)",
        explanation:
          "Soal `#37` menggabungkan implikasi disjungsi (`P → (~Q ∨ R)`) dengan rantai fakta dua arah (`S → Q` dan `R → T`) untuk sebuah kecamatan spesifik (**Kecamatan Sukamaju**). Untuk mematahkan konsekuen berbentuk `'A atau B'` dalam `Modus Tollens`, **kedua komponen harus salah sekaligus** melalui Hukum De Morgan: `~(~Q ∨ R) ≡ (Q ∧ ~R)`. Begitu Sukamaju terbukti mengalami penyusutan embung (`Q`) sekaligus gagal pasokan irigasi (`~R` karena `~T`), maka syarat aman cadangan air (`P`) runtuh seketika.",
        formula:
          "De Morgan Disjungsi: `~(~Q ∨ R)` ≡ `Q ∧ ~R` | Rantai Sukamaju: `S → Q` dan `~T → ~R` ⇒ `Q ∧ ~R` ⇒ `~P` (Modus Tollens)",
        contrastive: {
          incorrectApproach:
            "Mencari simpulan umum berkuantor `'Setiap kecamatan...'` (opsi A, B, C) saat Premis (4) jelas memberikan kasus individual **Kecamatan Sukamaju**.",
          correctApproach:
            "Apabila premis penutup menyebut **nama spesifik** (`Damar`, `Kecamatan Sukamaju`, `Andi`), 90% simpulan sah pasti menyebut objek spesifik itu lewat eliminasi `modus tollens` / `modus ponens`.",
          reason:
            "Opsi berkuantor universal yang dibuat dari membalik premis (`R → P`, `Q → S`, `~P → ~T`) semuanya cacat secara logika (kesesatan konvers/invers).",
        },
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
                trapReason: "Kesalahan konvers Premis (1): R hanyalah salah satu unsur akibat, bukan sebab mutlak P.",
              },
              {
                id: "B",
                text: "Setiap kecamatan yang mengalami penyusutan debit embung pasti menerima truk tangki darurat.",
                isCorrect: false,
                trapReason: "Kesalahan konvers Premis (2): tangki darurat → embung susut, bukan sebaliknya.",
              },
              {
                id: "C",
                text: "Setiap kecamatan yang tidak berstatus aman cadangan air pasti memiliki pasokan irigasi di bawah ambang.",
                isCorrect: false,
                trapReason: "Invers tak sah: ~P menurunkan ~R (sumur bor tidak penuh), yang tak otomatis memaksa ~T.",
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
                trapReason: "Salah: irigasi di bawah ambang (~T) memaksa sumur bor TIDAK berfungsi penuh (~R).",
              },
            ],
            steps: [
              "Ubah fakta Sukamaju di Premis (4): terima truk tangki (`S`) & irigasi gagal ambang (`~T`).",
              "Turunkan `S` via (2) → embung menyusut (`Q`). Turunkan `~T` via kontraposisi (3) (`R → T`) → sumur bor tak penuh (`~R`).",
              "Gabungan `(Q ∧ ~R)` adalah negasi penuh dari akibat Premis (1) `(~Q ∨ R)` → wajib `~P`: Sukamaju tidak berstatus aman (`Opsi D`).",
            ],
            answer: "`Opsi D` (Kecamatan Sukamaju tidak ditetapkan berstatus aman cadangan air)",
            shortcutNote:
              "Premis (4) mengunci subjek `Sukamaju` → coret opsi 'Setiap kecamatan...' (A, B, C), lalu uji antara D vs E lewat Modus Tollens!",
          },
        ],
        commonPitfall:
          "Tertipu memilih negasi parsial jika hanya satu syarat gagal; selalu cek apakah kedua sisi disjungsi `'A atau B'` berhasil dipatahkan oleh Premis (2)-(4).",
      },
    ],
    strategyLadder: {
      basicLabel: "Basic (Ubah ke Simbol)",
      basic: "Ganti kalimat panjang menjadi simbol panah `P → Q`, tabel selisih `-5 vs -17`, dan slot 1..6.",
      standardLabel: "Standard (Tollens & De Morgan)",
      standard: "Terapkan `P hanya jika Q = P → Q`, `~(A ∨ B) = ~A ∧ ~B`, dan aturan invarian analitis dua skenario.",
      shortcutLabel: "Shortcut (< 30 Detik)",
      shortcut: "Meja bundar 2 pasang jangkar → pasangan ke-3 otomatis berhadapan; soal `'Subjek Khusus'` gugurkan opsi `'Setiap...'`.",
      analysis: "Untuk silogisme `'Sebagian'`, batasi kesimpulan hanya pada himpunan yang diiriskan oleh premis universal.",
    },
    decisionTree: [
      {
        step: "Tahap 1 · Klasifikasi Format TIU #31-37",
        question: "Jenis logika apa yang muncul pada soal?",
        branches: [
          {
            condition: "4 kasus angka penurunan/kekosongan (Induktif)",
            outcome: "Bandingkan 2 Baris Kontrol Paling Kontras",
            rule: "Abaikan opsi bervariabel di luar data teks dan pilih simpulan probabilistik dengan bukti terkuat.",
          },
          {
            condition: "Aturan 'hanya jika' / 'Semua + Sebagian' / Meja 6 Kursi",
            outcome: "Panah Implikasi + Gambar Slot Jangkar",
            rule: "P hanya jika Q bermakna P → Q; untuk analitis, cari kondisi yang benar di seluruh kemungkinan sah.",
          },
        ],
      },
      {
        step: "Tahap 2 · Eliminasi Cacat Logika",
        question: "Mengapa 3-4 opsi pengecoh sering tampak masuk akal?",
        branches: [
          {
            condition: "Membalik Q → P atau menyamaratakan irisan 'Sebagian'",
            outcome: "Coret Seketika sebagai Konvers / Over-generalisasi",
            rule: "Pastikan cakupan subhimpunan B (mis. dokumen terenkripsi ganda) tidak hilang pada kesimpulan.",
          },
          {
            condition: "Menjawab salah satu posisi pada permutasi bercabang dua",
            outcome: "Uji Alternatif Cabang Kedua (Mis. G=1 vs G=6)",
            rule: "Pernyataan PASTI BENAR harus bertahan pada semua susunan valid.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Tujuh soal #31-37 membuktikan TIU Verbal modern tidak lagi sekadar sinonim-antonim hafalan, melainkan penalaran induktif-deduktif-analitis berpola ketat.",
      bumnApplication:
        "Sangat menentukan skor subtes Logical & Verbal Reasoning Rekrutmen Bersama BUMN serta Tes Kemampuan Umum PCPM BI.",
      lpdpScoringImpact:
        "Pola De Morgan, isolasi variabel induktif, dan analitis slot terpakai langsung di TBS Penalaran Verbal LPDP.",
    },
    questions: [
      {
        id: "m30-q1",
        difficulty: "Dasar",
        question:
          "Bentuk logika implikasi paling tepat dari kalimat `Pegawai hanya dapat diusulkan naik pangkat pilihan jika meraih kinerja sangat baik` (`P` = diusulkan, `Q` = kinerja sangat baik) adalah ...",
        options: [
          "P → Q (jika diusulkan, pasti meraih kinerja sangat baik)",
          "Q → P (jika meraih kinerja sangat baik, pasti diusulkan)",
          "~Q → P (jika kinerja tidak sangat baik, tetap bisa diusulkan)",
          "P ↔ ~Q (diusulkan setara dengan tidak sangat baik)",
        ],
        correctAnswer: "P → Q (jika diusulkan, pasti meraih kinerja sangat baik)",
        ruleReference: "Terjemahan 'P hanya jika Q'",
        explanation:
          "Kata 'hanya jika Q' menandai Q sebagai syarat perlu, bukan syarat cukup. Jika P terjadi maka Q pasti terjadi (P → Q), ekuivalen dengan ~Q → ~P.",
      },
      {
        id: "m30-q2",
        difficulty: "Menengah",
        question:
          "Diketahui `Semua berkas A adalah dokumen B`, `Dokumen B yang bebas akses C tidak memuat rahasia D`, dan `Sebagian A memuat rahasia D`. Simpulan deduktif sah adalah ...",
        options: [
          "Sebagian berkas A tidak termasuk dokumen yang bebas akses C",
          "Tidak ada berkas apa pun yang memuat rahasia D boleh bebas akses C",
          "Semua berkas A dilarang keras diakses oleh siapa pun di unit lain",
          "Semua dokumen B merupakan berkas keputusan strategis pimpinan A",
        ],
        correctAnswer: "Sebagian berkas A tidak termasuk dokumen yang bebas akses C",
        ruleReference: "Silogisme Kuantor Campuran (Semua + Sebagian)",
        explanation:
          "Unsur x yang berada di (A ∩ D) otomatis masuk ke B karena A ⊂ B. Akibatnya kontraposisi melarang x masuk ke C, hanya berlaku bagi irisan sebagian A.",
      },
      {
        id: "m30-q3",
        difficulty: "Menengah",
        question:
          "Dalam 4 data dermaga: D1 tambah derek (`-5 jam`), D2 verifikasi prakedatangan (`-17 jam`), D3 keduanya (`-23 jam`), D4 perluas lapangan (`-6 jam`). Generalisasi paling kuat ialah ...",
        options: [
          "Verifikasi prakedatangan berpeluang memangkas waktu tunggu lebih besar daripada tambah alat",
          "Penambahan derek dermaga selalu mengalahkan efisiensi verifikasi dokumen sebelum bersandar",
          "Berhentinya volume kapal di Dermaga 3 adalah faktor tunggal penurunan 23 jam",
          "Perluasan lapangan tanpa dokumen berpeluang mengalahkan D2 dalam memangkas antrean",
        ],
        correctAnswer:
          "Verifikasi prakedatangan berpeluang memangkas waktu tunggu lebih besar daripada tambah alat",
        ruleReference: "Penalaran Induktif: Isolasi Variabel Dominan",
        explanation:
          "D2 (-17 jam) membuktikan satu perubahan verifikasi prakedatangan memotong lebih dari tiga kali lipat efek tambah derek di D1 (-5 jam).",
      },
      {
        id: "m30-q4",
        difficulty: "Lanjutan",
        question:
          "Pada meja bundar 6 kursi: `H` berhadapan `K`, `L` berhadapan `M`, `I` di sebelah `H`, dan `J` bukan tetangga `L` atau `H`. Pernyataan yang PASTI benar tanpa arah putar adalah ...",
        options: [
          "I duduk berhadapan langsung dengan J",
          "J duduk berhadapan langsung dengan L",
          "K duduk di sebelah I dan berhadapan M",
          "H duduk di sebelah L dan berhadapan J",
        ],
        correctAnswer: "I duduk berhadapan langsung dengan J",
        ruleReference: "Analitis Meja Bundar 6 Kursi: Pasangan Berhadapan",
        explanation:
          "Dari 6 kursi terdapat 3 pasang hadap-hadapan. Karena H-K dan L-M sudah berpasangan tetap, dua kursi tersisa (I dan J) wajib saling berhadapan.",
      },
      {
        id: "m30-q5",
        difficulty: "Lanjutan",
        question:
          "Dengan Hukum De Morgan, negasi yang sah dari `debit embung tidak menyusut atau sumur bor berfungsi penuh` (`~Q ∨ R`) adalah ...",
        options: [
          "Debit embung menyusut dan sumur bor tidak berfungsi penuh (`Q ∧ ~R`)",
          "Debit embung tidak menyusut dan sumur bor tidak berfungsi penuh (`~Q ∧ ~R`)",
          "Debit embung menyusut atau sumur bor tidak berfungsi penuh (`Q ∨ ~R`)",
          "Jika embung menyusut, maka sumur bor berfungsi penuh (`Q → R`)",
        ],
        correctAnswer: "Debit embung menyusut dan sumur bor tidak berfungsi penuh (`Q ∧ ~R`)",
        ruleReference: "Hukum De Morgan: ~(A ∨ B) ≡ ~A ∧ ~B",
        explanation:
          "Menyanggah kalimat 'atau' mewajibkan kedua cabangnya salah bersamaan (~Q salah → Q; R salah → ~R) dihubungkan dengan kata 'dan'.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m30-err1",
        flawLocation: "Penerapan Pola 'P hanya jika Q' di Soal #32",
        flawedWork:
          "Menyimpulkan setiap pegawai berkinerja sangat baik dua tahun berturut-turut pasti diusulkan naik pangkat pilihan.",
        correctedWork:
          "Gunakan arah panah benar `P → Q`: kinerja sangat baik adalah syarat perlu, sehingga belum cukup menjamin pengusulan bila tak ada bukti lain.",
        reason: "Kesalahan membalik implikasi (konvers) merupakan jebakan paling sering muncul pada silogisme bersyarat.",
      },
      {
        id: "m30-err2",
        flawLocation: "Melewatkan Permutasi Kedua di Soal Dermaga 6 Kapal (#33)",
        flawedWork:
          "Langsung memilih 'Garuda di dermaga 1' karena berhasil menyusun urutan valid G-B-C-D-F-E di percobaan pertama.",
        correctedWork:
          "Uji penempatan alternatif Garuda di dermaga 6 (`B-C-D-F-E-G`), lalu pilih pernyataan invarian yang benar di kedua kasus: Fajar di antara Dewa dan Elang.",
        reason: "Pertanyaan 'PASTI BENAR' menolak opsi yang hanya terjadi di sebagian konfigurasi valid.",
      },
    ],
  },
  {
    id: "mod-31-skd-tiu-logika-deduksi",
    moduleNumber: 31,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Visual & Logika (Paket 1 · 35 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 6 Soal TIU",
    tone: "c-graphite",
    title: "TIU · Logika Deduksi, Induktif & Jadwal",
    subtitle:
      "Bedah 6 soal Paket 1: Kontraposisi tugas belajar ASN & raperda, uji klaim induktif banjir bandang & gudang beras, meja bundar 6 delegasi, dan antrean jadwal 6 kereta.",
    levelBadge: "Fase 8 · Bedah TIU #49-54",
    estimatedMinutes: 22,
    linkedExerciseType: "Logical Reasoning",
    tags: [
      "skd",
      "bedah paket 1",
      "tiu",
      "logika",
      "kontraposisi",
      "induktif",
      "jadwal",
    ],
    mentalModelIntro:
      "Enam soal penutup bagian logika Paket 1 (`#49` sampai `#54`) membawa tantangan spesifik pada **rantai kontraposisi berkonjungsi (`R → (P ∧ Q)` lalu salah satu gagal)**, **induktif desain eksperimen 2x2**, serta **teka-teki eliminasi kontradiksi (`mana yang TIDAK MUNGKIN`)**.\n\nKhusus di `#49` dan `#52`, peserta sering terjebak menebak nasib syarat lain yang statusnya tidak diketahui (`masa kerja >= 2 tahun` di `#49` dan `kuorum 2/3` di `#52`). Aturan emas logika deduktif: apabila `S → R` dan `R → (P ∧ Q)`, lalu diketahui `~Q`, kita WAJIB menyimpulkan `~R` dan `~S`, sementara nilai kebenaran `P` tetap **tak dapat dipastikan**! Adapun untuk soal meja bundar `#51` dan jadwal kereta `#54`, teknik menggambar blok berhadapan dan bukti kontradiksi cepat akan memotong setengah waktu pengerjaan.",
    goldenRules: [
      "Pada rantai konjungsi syarat wajib (`R → (P ∧ Q)`), gagalnya **satu syarat saja** (`~Q`) sudah cukup menggugurkan `R` dan akibat hilirnya (`~S`) lewat `Modus Tollens`.",
      "Jangan pernah menghakimi nilai kebenaran syarat pendamping (`P` atau `kuorum A`) ketika ia tidak disebut di fakta premis; coret opsi yang memaksa `P` benar atau salah!",
      "Pada tabel induktif **2x2** (contoh Gudang `FIFO/LIFO x Kelembapan`), ubah data menjadi matriks 2x2 untuk melihat konsistensi penurunan angka saat berpindah satu kolom saja.",
      "Untuk pertanyaan `'mana yang TIDAK MUNGKIN'` (`#54` jadwal kereta), uji langsung opsi `A..E` dengan meletakkan syarat opsi tersebut pada slot hingga muncul tabrakan aturan!",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Rantai Kontraposisi Berkonjungsi Tanpa Menebak Syarat Asing (#49 & #52)",
        explanation:
          "Kedua soal silogisme di klaster ini (`#49` Tugas Belajar & `#52` Raperda) memakai struktur kembar beruntun: `E → (C ∧ D)` lalu `C → (A ∧ B)`. Saat fakta hanya membatalkan **satu bagian** dari pasangan `DAN` (misal kinerja belum baik `~Q` di `#49`, atau raperda belum disetujui komisi `~B` di `#52`), keseluruhan syarat `(P ∧ Q)` bernilai salah sehingga `Modus Tollens` meruntuhkan seluruh rantai ke hilir! Namun **jangan terkecoh** menebak status `masa kerja P` atau `kuorum A`, meski ada fakta pengalih perhatian seperti `'notulensi sudah ditandatangani pimpinan'`.",
        diagram: {
          kind: "logic-implication",
          title: "Diagram Alur Kontraposisi Berantai (Modus Tollens pada Konjungsi DAN)",
          caption:
            "Amati efek domino ketika satu syarat perlu pada blok (A ∧ B) gagal terpenuhi dan mengapa syarat pasangannya tetap berstatus tidak pasti.",
        },
        formula:
          "Rantai Konjungsi: `(S → R) ∧ (R → (P ∧ Q))` + Fakta `~Q` ⇒ `~R ∧ ~S` | Status `P` (Tak Diketahui): `P Bisa Benar atau Salah`",
        contrastive: {
          incorrectApproach:
            "Mengira `'notulensi sudah ditandatangani'` di #52 membuat raperda sah atau membuat kuorum terpenuhi, atau menyangka kinerja tidak baik di #49 otomatis menandakan masa kerja kurang dari 2 tahun.",
          correctApproach:
            "Pecah konjungsi `A ∧ B` sebagai gerbang seri: kalau satu pintu `B` tertutup (`~B`), gerbang utama `C` pasti gagal (`~C`), dan persetujuan akhir `E` pasti gagal (`~E`) tanpa memedulikan apakah `notulensi D` atau `kuorum A` terpenuhi!",
          reason:
            "Dalam logika `A ∧ B`, kesalahan `B` sudah menjamin `(A ∧ B)` salah walau `A` maupun `D` bernilai benar.",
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
                trapReason: "Tidak ada informasi tentang masa kerja (P bisa >= 2 tahun maupun < 2 tahun).",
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
                trapReason: "Asumsi jalur biaya mandiri berada di luar premis dan menyalahi syarat wajib (1).",
              },
              {
                id: "D",
                text: "Masa kerja ASN tersebut melampaui dua tahun namun usulan tugas belajarnya ditolak.",
                isCorrect: false,
                trapReason: "Klaim masa kerja melampaui dua tahun adalah tebakan tanpa bukti fakta.",
              },
              {
                id: "E",
                text: "Beasiswa instansi tetap dicairkan sementara surat tugas belajar menunggu revisi.",
                isCorrect: false,
                trapReason: "Bertentangan langsung dengan Aturan (2): beasiswa hanya cair bila tugas belajar disetujui.",
              },
            ],
            steps: [
              "Simbolkan: `P` = masa kerja >= 2 thn, `Q` = kinerja baik, `R` = tugas belajar disetujui, `S` = beasiswa cair.",
              "Aturan: `R → (P ∧ Q)` dan `S → R`. Fakta: `~Q`.",
              "Karena `~Q` membuat `(P ∧ Q)` salah, maka `~R` dan `~S` pasti terjadi, sementara `P` tidak disebut (`Opsi B`).",
            ],
            answer: "`Opsi B` (Usulan tugas belajar tidak disetujui & beasiswa tidak dicairkan)",
            shortcutNote:
              "Coret langsung semua opsi yang menebak angka `'masa kerja'` (A & D), lalu pilih rantai efek `~R ∧ ~S`!",
          },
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
                trapReason: "Status kuorum (A) sama sekali tidak disebut di dalam fakta.",
              },
              {
                id: "B",
                text: "Raperda tetap dapat disahkan karena notulensi resmi sudah ditandatangani pimpinan.",
                isCorrect: false,
                trapReason: "Melanggar Aturan (1): syarat sah harus KEDUANYA (sidang digelar DAN notulensi diteken).",
              },
              {
                id: "C",
                text: "Sidang pengambilan keputusan tetap digelar namun pengesahan raperda ditunda dulu.",
                isCorrect: false,
                trapReason: "Bertentangan dengan Aturan (2): tanpa persetujuan komisi, sidang keputusan pun tak bisa digelar.",
              },
              {
                id: "D",
                text: "Kuorum dua pertiga anggota terpenuhi tetapi raperda belum memenuhi syarat sah.",
                isCorrect: false,
                trapReason: "Salah mengklaim kuorum terpenuhi padahal tidak ada informasi tentang jumlah kehadiran.",
              },
              {
                id: "E",
                text: "Sidang pengambilan keputusan tidak digelar dan raperda tersebut belum disahkan.",
                isCorrect: true,
              },
            ],
            steps: [
              "Simbolkan: `A` = kuorum 2/3, `B` = disetujui komisi, `C` = sidang digelar, `D` = notulensi diteken, `E` = raperda disahkan.",
              "Aturan: `E → (C ∧ D)` dan `C → (A ∧ B)`. Fakta: `~B` dan `D`.",
              "`~B` menggugurkan `C` (`~C`), dan `~C` menggugurkan `E` (`~E`) walau `D` diteken; `A` tak diketahui (`Opsi E`).",
            ],
            answer: "`Opsi E` (Sidang pengambilan keputusan tidak digelar dan raperda belum disahkan)",
            shortcutNote:
              "Taktik identik dengan #49: buang opsi yang menyebut `'kuorum'` (A & D), lalu ikuti domino `~B → ~C → ~E`!",
          },
        ],
        commonPitfall:
          "Terkecoh fakta pengalih `'notulensi rapat tetap ditandatangani pimpinan'` (#52) lalu mengira rapatnya sempat digelar. Dalam logika syarat perlu, jika `~C`, maka rapat pengesahan resminya tidak digelar!",
      },
      {
        stepNumber: "02",
        title: "Matriks 2x2 Induktif & Prediksi Intervensi (#50 & #53)",
        explanation:
          "Dua soal Induktif lanjutan Paket 1 (`#50` Peringatan Dini Banjir Bandang & `#53` Gudang Beras FIFO vs LIFO) berbentuk eksperimen komparatif **2x2 faktor**. Pada `#50`, jangan terpesona oleh kata 'sirine otomatis': DAS A memakai sirine otomatis tanpa latihan hanya mencapai `42%`, sedangkan DAS D tanpa sirine namun rutin latihan + grup radio warga mencapai `82%`, dan puncak `91%` dicapai bila keduanya digabung (DAS B). Pada `#53`, buat tabel `2x2` (`LIFO vs FIFO` x `Tanpa vs Dengan Kelembapan`): `LIFO → FIFO` memotong susut `23% → 9%` tanpa pengendali dan `14% → 2%` dengan pengendali!",
        diagram: {
          kind: "inductive-pattern-map",
          title: "Peta Analisis Matriks 2x2 Intervensi Induktif",
          caption:
            "Uji pengaruh masing-masing variabel secara terpisah pada tabel 2x2 sebelum memprediksi hasil intervensi Gudang 1.",
        },
        formula:
          "Evakuasi DAS: `Latihan + Kanal Menjangkau` (`82%` & `91%`) vs `Alat Tanpa Latihan` (`42%`) | Susut Beras: `LIFO (23%/14%) → FIFO (9%/2%)`",
        contrastive: {
          incorrectApproach:
            "Menyimpulkan sirine tidak berguna di #50 karena DAS D mencapai 82%, atau menduga pengendali kelembapan kehilangan manfaat di #53 setelah FIFO diaktifkan.",
          correctApproach:
            "Periksa kolom demi kolom secara terpisah: sirine di B (`91%`) tetap mengangkat skor di atas D (`82%`), sedangkan di Gudang beras pengendali kelembapan konsisten menurunkan angka di kedua metode (`23→14%` dan `9→2%`).",
          reason:
            "Dalam desain eksperimen induktif 2x2, kedua faktor saling menguatkan (`aditif/komplementer`), tidak meniadakan.",
        },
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
                trapReason: "Terbantah oleh rendahnya DAS A (42%) dan DAS C (51%) ketika latihan rutin tidak berjalan.",
              },
              {
                id: "B",
                text: "Pengiriman notifikasi ponsel disertai pemantauan manual cenderung lebih efektif dari radio malam hari.",
                isCorrect: false,
                trapReason: "Bertentangan dengan bukti: DAS C ponsel senyap malam (51%) jauh di bawah DAS D radio warga (82%).",
              },
              {
                id: "C",
                text: "Paduan grup radio warga dan pos manual di DAS D menunjukkan sirine tidak memberi tambahan hasil.",
                isCorrect: false,
                trapReason: "Terbantah oleh selisih DAS B (pakai sirine, 91%) yang unggul 9% dibanding DAS D (tanpa sirine, 82%).",
              },
              {
                id: "D",
                text: "Kecepatan luapan air serta kemiringan lereng di DAS A berpotensi memicu rendahnya angka evakuasi.",
                isCorrect: false,
                trapReason: "Variabel luar: lereng dan kecepatan luapan air sama sekali tidak dicatat pada kasus (1)-(4).",
              },
              {
                id: "E",
                text: "Latihan evakuasi rutin dan kanal peringatan yang menjangkau warga berpeluang paling menentukan.",
                isCorrect: true,
              },
            ],
            steps: [
              "Kelompokkan skor evakuasi: Kelompok Tinggi (`B: 91%`, `D: 82%`) vs Kelompok Rendah (`A: 42%`, `C: 51%`).",
              "Cari pembeda mutlak kelompok tinggi vs rendah: KEDUANYA di kelompok tinggi rutin **latihan evakuasi** + punya **kanal terjangkau warga** (sirine / radio).",
              "Pilih simpulan yang merangkum dua penentu bersama tersebut (`Opsi E`).",
            ],
            answer: "`Opsi E` (Latihan evakuasi rutin & kanal peringatan terjangkau berpeluang paling menentukan)",
            shortcutNote:
              "Bandingkan kelompok tinggi (`91% & 82%`) vs rendah (`42% & 51%`): kesamaan mutlak dua skor atas selalu menunjuk kunci jawaban!",
          },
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
                trapReason: "Menyalahi data Gudang 2 & 3 bahwa penggantian LIFO menjadi FIFO selalu memotong susut mutu secara tajam.",
              },
              {
                id: "B",
                text: "Peralihan ke FIFO di Gudang 1 cenderung menambah kerusakan karung akibat frekuensi bongkar muat.",
                isCorrect: false,
                trapReason: "Tidak ada data kerusakan karung; bukti justru menunjukkan FIFO menekan kerusakan beras.",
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
                trapReason: "Terbantah oleh Gudang 2 (FIFO tanpa pengendali = 9%) vs Gudang 3 (FIFO + pengendali = 2%).",
              },
              {
                id: "E",
                text: "Mutu hasil panen gabah petani pemasok Gudang 1 ikut membaik pada siklus pengiriman bulan berikutnya.",
                isCorrect: false,
                trapReason: "Variabel luar: intervensi terjadi pada sistem penyimpanan gudang, bukan kualitas gabah petani.",
              },
            ],
            steps: [
              "Susun matriks 2x2: `LIFO tanpa alat` = `23%`; `LIFO + alat` = `14%`; `FIFO tanpa alat` = `9%`; `FIFO + alat` = `2%`.",
              "Jika Gudang 1 (`LIFO + alat = 14%`) berpindah ke `FIFO + alat`, kondisinya menjadi sel Gudang 3 (`2%`).",
              "Maka susut mutu Gudang 1 berpeluang menyusut tajam mendekati angka Gudang 3 (`Opsi C`).",
            ],
            answer: "`Opsi C` (Susut mutu beras Gudang 1 berpeluang menyusut tajam mendekati Gudang 3)",
            shortcutNote:
              "Tulis di kertas cukup: `G1 (L+) = 14% → ubah jadi F+ = seperti G3 (2%)` → langsung ketemu jawabannya!",
          },
        ],
        commonPitfall:
          "Bingung oleh detail tambahan palet berongga pada Gudang 3 atau mengira variabel alat kehilangan guna saat FIFO aktif; padahal efek dua arah antar sel 2x2 konsisten menurunkan susut.",
      },
      {
        stepNumber: "03",
        title: "Meja Bundar 6 Kursi dengan Syarat Tambahan (#51)",
        explanation:
          "Soal `#51` berbeda satu tingkat dari soal meja bundar biasa karena memadukan **dua jangkar berhadapan dengan syarat larangan duduk bertetangga/berhadapan**: `Kamil ↔ Nisa` (`1` vs `4`), `Laila(2)` bertetangga Kamil, `Putri` bertetangga Nisa (`3` atau `5`), `Omar` tidak berhadapan Laila (`bukan 5`), dan syarat tambahan di kalimat tanya **`Omar bersebelahan dengan Malik`**. Begitu mengetahui Omar dilarang di kursi `5` padahal Malik tidak boleh dekat Laila (`bukan 3`), posisi `Malik(5) - Omar(6)` terkunci seketika!",
        diagram: {
          kind: "circular-seating",
          title: "Diagram Eliminasi Kursi Meja Bundar 6 Delegasi (Kamil-Laila-Putri-Nisa-Malik-Omar)",
          caption:
            "Latih membaca simetri pencerminan kursi 2 vs 6 sehingga posisi terlarang Omar (kursi 5) langsung mengunci slot seluruh 6 delegasi.",
        },
        formula:
          "Jangkar: `K(1) ↔ N(4)` + `L(2)` | Larangan: `M ≠ 3` & `O ≠ 5` + `M tetangga O` ⇒ `M(5) - O(6)` (Tunggal hingga cermin)",
        contrastive: {
          incorrectApproach:
            "Meletakkan Malik di kursi 6 terlebih dahulu lalu menyimpulkan tidak ada tempat bagi Omar karena lupa menguji kasus `Malik di kursi 5`.",
          correctApproach:
            "Pasangan bertetangga `[Malik - Omar]` yang tidak boleh menyentuh Laila (`3` terlarang untuk Malik) dan tak boleh berhadapan Laila (`5` terlarang untuk Omar) hanya bisa diisi secara berurutan pada slot `5 - 6`: **Malik(5) dan Omar(6)**!",
          reason:
            "Memetakan larangan terlebih dulu pada slot {3, 5, 6} langsung memangkas percabangan posisi dari enam menjadi satu susunan tunggal.",
        },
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
                trapReason: "Malik di kursi 5 berhadapan dengan Laila (2), sedangkan Putri di 3 berhadapan Omar (6).",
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
                trapReason: "Syarat (4) eksplisit melarang Omar berhadapan dengan Laila.",
              },
              {
                id: "D",
                text: "Malik duduk berhadapan dengan Laila dan bersebelahan dengan Kamil.",
                isCorrect: false,
                trapReason: "Yang bersebelahan dengan Kamil di kursi 1 adalah Laila (2) dan Omar (6), bukan Malik (5).",
              },
              {
                id: "E",
                text: "Putri duduk berhadapan dengan Malik dan bersebelahan dengan Laila.",
                isCorrect: false,
                trapReason: "Putri di kursi 3 bersebelahan dengan Laila (2) dan Nisa (4), berhadapan dengan Omar (6).",
              },
            ],
            steps: [
              "Tempatkan `Kamil(1)`, `Nisa(4)`, dan tanpa hilang keumuman letakkan `Laila(2)` di sebelah Kamil.",
              "Kursi kosong = `{3, 5, 6}`. Malik tak dekat Laila → `M ∈ {5, 6}`. Omar tak berhadapan Laila(2) → `O ≠ 5`. Padahal Putri harus dekat Nisa(4) → `P ∈ {3, 5}`.",
              "Agar Malik dan Omar bertetangga di `{3, 5, 6}`: mustahil `M(6)-O(5)` karena `O ≠ 5`! Maka wajib **`M(5)-O(6)`** dan `P(3)`. Urutan mutlak: `K-L-P-N-M-O` → `Omar(6)` berhadapan `Putri(3)` & di sebelah `Kamil(1)` (`Opsi B`).",
            ],
            answer: "`Opsi B` (Omar berhadapan dengan Putri dan bersebelahan dengan Kamil)",
            shortcutNote:
              "Cari 2 kursi bertetangga untuk `(M, O)` di slot `{3, 5, 6}`: mustahil pakai `3` karena `M` tak boleh dekat `L(2)`, dan di `{5, 6}` Omar tak boleh duduk di `5` → `M=5, O=6`!",
          },
        ],
        commonPitfall:
          "Lupa memperhitungkan kursi 6 bersebelahan kembali dengan kursi 1 (`lingkaran tertutup`) sehingga melewatkan hubungan `Omar(6)` duduk tepat di samping `Kamil(1)`.",
      },
      {
        stepNumber: "04",
        title: "Jadwal Berurutan 6 Kereta: Teknik Uji Kontradiksi (#54)",
        explanation:
          "Soal `#54` meminta pernyataan yang **TIDAK MUNGKIN** terjadi (`mustahil`) pada urutan jadwal kereta 1 hingga 6. Untuk soal `TIDAK MUNGKIN`, jangan menyusun semua kemungkinan dari nol! Tarik batas ketidaksamaan rantai utama: `Cirebon < Bandung < Semarang <= 5`, yang berarti **Cirebon paling lambat wajib di slot #3**. Setelah itu uji satu per satu opsi (mulai Opsi A): andaikan `Purwokerto = #2`, karena `Cirebon` dilarang berdekatan dengan `Purwokerto`, slot `#1` dan `#3` tertutup untuk Cirebon → Cirebon terdorong ke `#4`, mendorong Semarang ke `#6` (TABRAKAN dengan Syarat 4)!",
        formula:
          "Rantai Ketat: `C < B < S <= 5` ⇒ `C <= 3` | Uji `P = #2`: `C ≠ 1, 3` (`Tetangga P`) ⇒ `C >= 4` ⇒ `S >= 6` (`Kontradiksi S ≠ 6`)",
        contrastive: {
          incorrectApproach:
            "Mendaftar seluruh permutasi `6!` kereta secara membabi buta sehingga kehabisan lebih dari 2 menit sebelum menyentuh opsi jawaban.",
          correctApproach:
            "Gabungkan ketidaksamaan berantai menjadi batas atas posisi terjauh (`C <= 3`), lalu masukkan angka kandidat Opsi A (`P = 2`) untuk mendeteksi tabrakan instan dengan aturan larangan berurutan.",
          reason:
            "Hampir semua soal `'mana yang TIDAK MUNGKIN'` mengandalkan efek domino 2 langkah ketika syarat berdekatan menyumbat slot ujung.",
        },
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
                trapReason: "Mungkin terjadi pada jadwal sah: 1.Cirebon, 2.Bandung, 3.Semarang, 4.Purwokerto, 5.Yogya, 6.Garut.",
              },
              {
                id: "C",
                text: "Kereta tujuan Semarang diberangkatkan pada jadwal ke-4.",
                isCorrect: false,
                trapReason: "Mungkin terjadi pada jadwal sah: 1.Cirebon, 2.Bandung, 3.Purwokerto, 4.Semarang, 5.Yogya, 6.Garut.",
              },
              {
                id: "D",
                text: "Kereta tujuan Garut diberangkatkan pada jadwal ke-6.",
                isCorrect: false,
                trapReason: "Mungkin dan justru sah pada kedua contoh konfigurasi (Yogya=5, Garut=6).",
              },
              {
                id: "E",
                text: "Kereta tujuan Bandung diberangkatkan pada jadwal ke-2.",
                isCorrect: false,
                trapReason: "Mungkin pada kedua susunan (Cirebon=1, Bandung=2).",
              },
            ],
            steps: [
              "Susun urutan wajib (1) + (4): `C < B < S` dengan `S <= 5`, maka `C` maksimal di `#3` (`1`, `2`, atau `3`).",
              "Uji `Opsi A` (`P = 2`): syarat (5) melarang `C` bersebelahan `P`, artinya `C` dilarang di `#1`, `#2`, dan `#3`!",
              "Terjadi kontradiksi langsung (`C <= 3` vs `C >= 4`) → `Purwokerto = #2` MUSTAHIL (`Opsi A`)!",
            ],
            answer: "`Opsi A` (Kereta tujuan Purwokerto berangkat pada jadwal ke-2)",
            shortcutNote:
              "Rantai `C < B < S <= 5` menutup `#4-6` bagi Cirebon; menaruh `Purwokerto = #2` langsung menutup `#1-3` bagi Cirebon → buntu total!",
          },
        ],
        commonPitfall:
          "Tertukar arah aturan `'lebih awal vs lebih akhir'` pada kereta Bandung-Cirebon-Semarang; selalu baca dua kali dan tulis `C < B < S` dari kiri ke kanan.",
      },
    ],
    strategyLadder: {
      basicLabel: "Basic (Petakan Batas)",
      basic: "Gambarkan panah `A ∧ B` untuk konjungsi, matriks 2x2 untuk data induktif, dan batas `C <= 3` untuk antrean jadwal.",
      standardLabel: "Standard (Modus Tollens & Kontradiksi)",
      standard: "Patahkan rantai konjungsi bila 1 komponen gagal; uji pernyataan `'TIDAK MUNGKIN'` langsung memakai opsi.",
      shortcutLabel: "Shortcut (< 30 Detik)",
      shortcut: "Coret opsi menebak syarat tak disebut (`masa kerja`/`kuorum`); pada meja bundar kunci larangan kursi #5/#3 lebih dahulu.",
      analysis: "Pada tabel 2x2, isolasi perubahan tepat satu kolom agar terlihat apakah dua intervensi saling menguatkan atau bertolak belakang.",
    },
    decisionTree: [
      {
        step: "Tahap 1 · Cek Konjungsi Syarat Perlu",
        question: "Apakah aturan memakai `'hanya jika A dan B'` lalu salah satunya gagal (`~B`)?",
        branches: [
          {
            condition: "Ya, ada `~B` (walau syarat tambahan seperti notulensi bernilai benar)",
            outcome: "Simpulkan `~R` dan Akibat Hilirnya (`~S`)",
            rule: "Abaikan spekulasi tentang nilai `A` (`masa kerja` / `kuorum`); pilih opsi yang hanya menegasi `R` dan `S`.",
          },
          {
            condition: "Semua syarat terpenuhi tanpa pengingkaran",
            outcome: "Terapkan Modus Ponens Maju",
            rule: "Hanya jika kedua sisi konjungsi `A ∧ B` terbukti benar maka simpulan berantai ke kanan sah.",
          },
        ],
      },
      {
        step: "Tahap 2 · Soal Jadwal & Lingkaran",
        question: "Apakah pertanyaan mencari jadwal mustahil (`TIDAK MUNGKIN`) atau posisi tunggal lingkaran?",
        branches: [
          {
            condition: "Cari yang TIDAK MUNGKIN dari 6 slot berurutan",
            outcome: "Uji Opsi yang Membentur Batas Rantai",
            rule: "Gabungkan `C < B < S <= 5` menjadi `C <= 3`, lalu cek posisi yang menutup seluruh ruang sah `C` (`P = 2`).",
          },
          {
            condition: "Lingkaran 6 kursi dengan 1 jangkar berhadapan + larangan tetangga",
            outcome: "Kunci Slot Terlarang bagi Tetangga Berpasangan",
            rule: "Jangan lupa kursi ke-6 bertetangga kembali dengan kursi ke-1 pada susunan melingkar.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Soal #49-54 adalah paruh kedua TIU Verbal-Logis Paket 1 yang menguji ketahanan konsentrasi di seperempat akhir ujian.",
      bumnApplication:
        "Sangat terpakai pada subtes Deductive Logic, Inductive Matrices, dan Scheduling Puzzles di assessment BUMN & bank BUMN.",
      lpdpScoringImpact:
        "Pola kontraposisi rantai dan matriks 2x2 sangat persis dengan pola soal TPA Bappenas / TBS LPDP.",
    },
    questions: [
      {
        id: "m31-q1",
        difficulty: "Dasar",
        question:
          "Diketahui `R → (P ∧ Q)` dan `S → R`. Bila fakta memastikan `~Q`, simpulan yang PASTI sah adalah ...",
        options: [
          "~R dan ~S, sedangkan nilai kebenaran P tidak dapat dipastikan",
          "~P dan ~S, sehingga masa kerja pasti kurang dari batas syarat",
          "~R saja, sedangkan S tetap berjalan dengan syarat tambahan lain",
          "P dan ~R, karena hanya Q yang terbukti salah di dalam fakta",
        ],
        correctAnswer: "~R dan ~S, sedangkan nilai kebenaran P tidak dapat dipastikan",
        ruleReference: "Kontraposisi Rantai Konjungsi: R → (P ∧ Q)",
        explanation:
          "Kegagalan satu unsur konjungsi (~Q) sudah menggugurkan (P ∧ Q), yang via Modus Tollens memastikan ~R dan ~S tanpa bisa memastikan nilai P.",
      },
      {
        id: "m31-q2",
        difficulty: "Menengah",
        question:
          "Pada raperda (`E → (C ∧ D)`, `C → (A ∧ B)`), komisi belum menyetujui draf (`~B`), tetapi notulensi sudah ditandatangani (`D`). Simpulan tepat adalah ...",
        options: [
          "Sidang keputusan tidak digelar (`~C`) dan raperda belum disahkan (`~E`)",
          "Sidang tetap digelar karena notulensi telah diteken pimpinan (`C ∧ ~E`)",
          "Kuorum dua pertiga (`A`) pasti hadir karena notulensi rapat sudah dibuat",
          "Raperda langsung disahkan (`E`) sesudah draf dikirim ulang ke sekretariat",
        ],
        correctAnswer: "Sidang keputusan tidak digelar (`~C`) dan raperda belum disahkan (`~E`)",
        ruleReference: "Rantai Syarat Perlu Bertingkat",
        explanation:
          "Fakta ~B langsung menutup C (~C). Karena E menuntut C sekaligus D, kegagalan C membuat E tetap tidak dapat disahkan (~E).",
      },
      {
        id: "m31-q3",
        difficulty: "Menengah",
        question:
          "Dalam kajian gudang beras: `LIFO + kontrol lembab (14%)`, `FIFO tanpa alat (9%)`, `FIFO + kontrol lembab (2%)`, `LIFO tanpa alat (23%)`. Jika Gudang 1 ganti LIFO → FIFO sambil mempertahankan kontrol lembab, prediksinya ...",
        options: [
          "Penyusutan mutu Gudang 1 berpeluang menyusut tajam mendekati Gudang 3 (`2%`)",
          "Pengendali kelembapan otomatis kehilangan fungsi begitu rotasi FIFO diterapkan",
          "Tingkat susut mutu tetap stagnan di atas 14% karena kapasitas karung tetap",
          "Mutu gabah di sawah petani pemasok ikut meningkat otomatis bulan depan",
        ],
        correctAnswer: "Penyusutan mutu Gudang 1 berpeluang menyusut tajam mendekati Gudang 3 (`2%`)",
        ruleReference: "Matriks Eksperimen Induktif 2x2",
        explanation:
          "Mengubah Gudang 1 ke FIFO + kontrol kelembapan menyamakan perlakuan utamanya dengan Gudang 3 yang mencatat susut terendah (2%).",
      },
      {
        id: "m31-q4",
        difficulty: "Lanjutan",
        question:
          "Lingkaran 6 kursi berurutan `K(1)-L(2)-P(3)-N(4)-M(5)-O(6)`. Mengapa pernyataan `'Omar berhadapan dengan Putri dan bersebelahan dengan Kamil'` benar?",
        options: [
          "Jarak 3 kursi dari O(6) adalah P(3), dan di lingkaran tertutup kursi 6 bertetangga kursi 1 (K)",
          "Jarak 2 kursi dari O(6) adalah P(3) karena L dan M tidak bersebelahan",
          "Kursi 6 hanya bersebelahan dengan kursi 5 saja di meja konferensi",
          "Putri selalu berpindah menempati kursi 1 setelah Kamil bergeser",
        ],
        correctAnswer:
          "Jarak 3 kursi dari O(6) adalah P(3), dan di lingkaran tertutup kursi 6 bertetangga kursi 1 (K)",
        ruleReference: "Geometri Meja Bundar 6 Kursi",
        explanation:
          "Pada N = 6 kursi, posisi berhadapan berjarak +-3 (1↔4, 2↔5, 3↔6), serta kursi 6 kembali bersisian dengan kursi 1.",
      },
      {
        id: "m31-q5",
        difficulty: "Lanjutan",
        question:
          "Dari aturan jadwal 1..6: `C < B < S`, `S <= 5`, dan `C` tak boleh bersebelahan `P`, mengapa `P = #2` mustahil?",
        options: [
          "Slot #1 dan #3 tertutup bagi C sehingga C minimal di #4 dan memaksa S minimal ke #6",
          "Garut harus selalu berangkat di jadwal #2 mendahului Yogyakarta dan Bandung",
          "Bandung tidak diizinkan berangkat di jadwal ke-3 menurut ketentuan rantai utama",
          "Yogyakarta wajib berangkat tepat sebelum Purwokerto di jadwal #1",
        ],
        correctAnswer:
          "Slot #1 dan #3 tertutup bagi C sehingga C minimal di #4 dan memaksa S minimal ke #6",
        ruleReference: "Uji Kontradiksi Batas Atas-Bawah Slot",
        explanation:
          "Karena C butuh minimal dua jadwal di belakangnya (B dan S) dan S <= 5, maka C <= 3; tetapi P = 2 mengunci #1 & #3 hingga tak tersisa tempat bagi C.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m31-err1",
        flawLocation: "Menyimpulkan Status Syarat Tak Diketahui (#49 & #52)",
        flawedWork:
          "Memilih opsi `'Masa kerja ASN kurang dari 2 tahun'` (#49) atau `'Kuorum dua pertiga tidak hadir'` (#52) saat hanya kinerja/komisi yang gagal.",
        correctedWork:
          "Coret semua opsi yang menentukan nilai variabel P/kuorum yang tak disebut; batasi kesimpulan pada `~R ∧ ~S` (`~C ∧ ~E`).",
        reason: "Dalam logika A ∧ B, kegagalan B tidak memberitahu apa pun tentang kebenaran A.",
      },
      {
        id: "m31-err2",
        flawLocation: "Melewatkan Efek Tambahan Sirine vs Latihan di #50",
        flawedWork:
          "Mengklaim sirine otomatis tidak memberi tambahan hasil karena DAS D (radio warga + latihan = 82%) sudah cukup tinggi tanpa sirine.",
        correctedWork:
          "Bandingkan DAS B (91%: pakai sirine + latihan) vs DAS D (82%: tanpa sirine + latihan): sirine tetap menambah 9% saat dipadukan dengan latihan rutin.",
        reason: "Isolasi 1 variabel antarbaris kontrol selalu memastikan apakah suatu komponen memberi nilai tambah atau tidak.",
      },
    ],
  },
  {
    id: "mod-32-skd-tiu-aljabar-cerita",
    moduleNumber: 32,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Visual & Logika (Paket 1 · 35 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 4 Soal TIU",
    tone: "c-graphite",
    title: "TIU · Hitung Cepat, Aljabar & Soal Cerita",
    subtitle:
      "Bedah 4 soal Paket 1: Identitas selisih kuadrat & pangkat pecahan, ekspansi luas parkir persen, tarif cetak progresif bertingkat, dan margin laba + ongkir distributor.",
    levelBadge: "Fase 8 · Bedah TIU Aljabar",
    estimatedMinutes: 20,
    linkedExerciseType: "Aljabar",
    tags: [
      "skd",
      "bedah paket 1",
      "tiu",
      "aljabar",
      "hitung cepat",
      "tarif progresif",
      "aritmatika sosial",
    ],
    mentalModelIntro:
      "Keempat soal Aljabar dan Aritmatika Sosial Paket 1 (`#39`, `#42`, `#45`, `#47`) sengaja dirancang menipu peserta yang menghitung secara kasar tanpa identitas aljabar atau melewatkan satu komponen biaya tambahan (`kanstin keliling`, `admin Rp12.500`, `ongkir Rp60.000`, `diskon berantai 0,8 x 0,9`). Jika dihitung manual, mengkuadratkan `7,6^2 - 2,4^2` memakan 40 detik; padahal identitas `a^2 - b^2 = (a + b)(a - b)` menyelesaikannya dalam **3 detik** karena `7,6 - 2,4 = 5,2` langsung mencoret penyebut!\n\nDengan memvisualkan pangkat eksponen ke pohon basis prima (`81 = 3^4`), merantai persentase ke faktor pengali (`1,20 x 1,25 = 1,50` untuk luas & `0,80 x 0,90 = 0,72` untuk diskon bertingkat), serta menyeimbangkan biaya tetap pada timbangan persamaan, kamu akan memotong peluang salah hitung jebakan opsi C/E di semua soal cerita TIU.",
    goldenRules: [
      "Selalu cari identitas aljabar sebelum mengkuadratkan desimal: `(a^2 - b^2) / (a - b)` langsung runtuh menjadi `a + b`!",
      "Pangkat pecahan `N^(m/k)` dikerjakan dari **akar dahulu** `(N^(1/k))^m`: `81^(3/4) = (3^4)^(3/4) = 3^3 = 27`.",
      "Diskon bertingkat `20% + 10%` BUKAN diskon `30%`, melainkan faktor bayar `0,80 x 0,90 = 0,72` (diskon efektif `28%`).",
      "Untuk soal cerita berlapis (`parkir + kanstin`, `tarif cetak + admin`, `modal + ongkir`), **lingkari semua biaya tetap/tambahan** sejak baca pertama agar tidak terperangkap opsi jebakan!",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Hitung Cepat Selisih Kuadrat, Pangkat Pecahan & Akar Desimal (#39)",
        explanation:
          "Soal `#39` Paket 1 menggabungkan tiga jebakan hitung cepat sekaligus dalam satu ekspresi: `((7,6^2 - 2,4^2) / 5,2) x (81^(3/4) / 3) - (akar(1,96) / 0,1)`. Jangan pernah menghitung `7,6 x 7,6`! Amati bahwa `7,6 - 2,4 = 5,2` persis sama dengan penyebut `5,2`, sehingga faktor `(7,6 - 2,4)` habis dicoret meninggalkan `7,6 + 2,4 = 10`. Selanjutnya ubah `81 = 3^4`, sehingga `81^(3/4) / 3 = 3^3 / 3 = 9`, memberi suku kiri `10 x 9 = 90`. Terakhir `akar(1,96) = 1,4` dibagi `0,1` = `14` → `90 - 14 = 76`.",
        diagram: {
          kind: "exponent-rules",
          title: "Pohon Basis Pangkat Pecahan, Selisih Kuadrat & Akar Desimal",
          caption:
            "Eksplorasi penyederhanaan pangkat pecahan n^(m/k) dan identitas aljabar (a^2 - b^2) tanpa perkalian panjang.",
        },
        formula:
          "`(a^2 - b^2)/(a - b) = a + b` (`7,6 + 2,4 = 10`) | `81^(3/4) / 3 = 3^(3-1) = 9` | `akar(1,96) / 0,1 = 14` → `90 - 14 = 76`",
        contrastive: {
          incorrectApproach:
            "Menghitung manual `57,76 - 5,76 = 52`, lalu `52 / 5,2 = 10`, atau keliru menaksir `81^(3/4)` sebagai `81 x 3 / 4` atau `akar(1,96) = 0,14`.",
          correctApproach:
            "Cek apakah penyebut `5,2` sama dengan `7,6 - 2,4` → langsung dapat `10`; ubah `81 = 3^4` dan `1,96 = 196 x 10^(-2) = (14 x 10^(-1))^2 = 1,4^2`.",
          reason:
            "Kesalahan koma desimal pada `akar(1,96) = 0,14` (seharusnya `1,4`) dan pembagian `0,1` (= kali `10`) memicu selisih hasil `12,6` poin.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #39",
            timeTargetSec: 35,
            problem:
              "Tentukan hasil paling tepat dari operasi hitung berikut: ((7,6^2 - 2,4^2) / 5,2) x (81^(3/4) / 3) - (akar(1,96) / 0,1) = ...",
            options: [
              {
                id: "A",
                text: "62",
                isCorrect: false,
                trapReason: "Terjadi bila keliru menghitung suku eksponen atau pembagian desimal.",
              },
              {
                id: "B",
                text: "68",
                isCorrect: false,
                trapReason: "Keliru jika `akar(1,96) / 0,1` dianggap 22 atau suku pertama kurang dari 90.",
              },
              {
                id: "C",
                text: "72",
                isCorrect: false,
                trapReason: "Salah bila suku akhir dikurangi 18 alih-alih 14.",
              },
              {
                id: "D",
                text: "76",
                isCorrect: true,
              },
              {
                id: "E",
                text: "84",
                isCorrect: false,
                trapReason: "Mendekati hasil jika salah membaca `akar(1,96) / 0,1` hanya sebesar 6.",
              },
            ],
            steps: [
              "Selisih kuadrat: `(7,6 + 2,4)(7,6 - 2,4) / 5,2 = 10 x 5,2 / 5,2 = 10`.",
              "Pangkat pecahan: `81^(3/4) / 3 = (3^4)^(3/4) / 3 = 27 / 3 = 9`, sehingga suku kiri = `10 x 9 = 90`.",
              "Akar desimal: `akar(1,96) / 0,1 = 1,4 / 0,1 = 14`. Hasil akhir: `90 - 14 = 76` (`Opsi D`).",
            ],
            answer: "`Opsi D` (76)",
            shortcutNote:
              "`(7,6^2 - 2,4^2) / 5,2` langsung `10`, `81^(3/4) / 3` langsung `9` → tinggal `90 - 14 = 76` dalam 20 detik!",
          },
        ],
        commonPitfall:
          "Terkecoh koma pada `akar(1,96)` (dua angka di belakang koma → hasil akar punya SATU angka di belakang koma = `1,4`), bukan `0,14`!",
      },
      {
        stepNumber: "02",
        title: "Ekspansi Geometri Persentase, Luas Tambahan & Keliling (#42)",
        explanation:
          "Soal `#42` menguji ketelitian dua dimensi sekaligus: **luas area tambahan saja** vs **keliling luar halaman baru**. Panjang `30 m` naik `20%` → `36 m`; lebar `20 m` naik `25%` → `25 m`. Perhatikan baik-baik: conblock hanya dipasang di **area tambahan di luar halaman lama**, yaitu `(36 x 25) - (30 x 20) = 900 - 600 = 300 m^2` (atau trik faktor luas berantai: `1,20 x 1,25 = 1,50`, jadi tambahan = `+50%` dari `600 = 300 m^2`!). Sedangkan kanstin dipasang mengelilingi **halaman baru** (`2 x (36 + 25) = 122 m`), menghasilkan `Rp36.000.000 + Rp6.100.000 = Rp42.100.000`.",
        diagram: {
          kind: "percent-chain",
          title: "Rantai Persentase Luas Gabungan (1,20 x 1,25 = +50%) & Kanstin Keliling",
          caption:
            "Pahami cara faktor berantai menghitung kenaikan persentase luas persegi panjang tanpa menghitung dua perkalian besar.",
        },
        formula:
          "Faktor Luas: `1,20 x 1,25 = 1,50` (`Tambahan = 50% x 600 = 300 m^2`) | Kanstin Keliling Baru: `2 x (36 + 25) = 122 m` → `Total Rp42,1 jt`",
        contrastive: {
          incorrectApproach:
            "Menjumlahkan persentase `20% + 25% = 45%` luas tambahan (`270 m^2`), atau lupa menambah biaya kanstin keliling, atau menghitung kanstin pada luas lama (`100 m`).",
          correctApproach:
            "Pakai perkalian faktor `(1 + 0,20)(1 + 0,25) = 1,50` untuk kenaikan luas (selisih `50% x 600 = 300 m^2`), lalu hitung ukuran baru `36 m` dan `25 m` khusus untuk keliling kanstin `2(p' + l') = 122 m`.",
          reason:
            "Luas adalah besaran berdimensi kuadrat (perkalian panjang x lebar), sedangkan kanstin tepi berdimensi linear keliling baru.",
        },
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
                trapReason: "Jebakan penjumlahan persentase (20% + 25% = 45% → 270 m^2) atau salah keliling.",
              },
              {
                id: "B",
                text: "Rp41.000.000",
                isCorrect: false,
                trapReason: "Salah jika kanstin dihitung memakai keliling halaman lama 2(30+20) = 100 m (Rp5 juta).",
              },
              {
                id: "C",
                text: "Rp41.500.000",
                isCorrect: false,
                trapReason: "Keliru pengali biaya kanstin atau pembulatan keliling baru.",
              },
              {
                id: "D",
                text: "Rp42.100.000",
                isCorrect: true,
              },
              {
                id: "E",
                text: "Rp45.100.000",
                isCorrect: false,
                trapReason: "Terjadi bila lupa mengurangkan komponen luas lama dengan proporsi salah.",
              },
            ],
            steps: [
              "Dimensi baru: `p' = 30 x 1,20 = 36 m` dan `l' = 20 x 1,25 = 25 m`.",
              "Luas tambahan = `(36 x 25) - (30 x 20) = 900 - 600 = 300 m^2` → biaya conblock = `300 x 120.000 = Rp36.000.000`.",
              "Keliling halaman baru = `2 x (36 + 25) = 122 m` → biaya kanstin = `122 x 50.000 = Rp6.100.000`. Total = `Rp42.100.000` (`Opsi D`).",
            ],
            answer: "`Opsi D` (Rp42.100.000)",
            shortcutNote:
              "`1,2 x 1,25 = 1,5` → luas naik `50% x 600 = 300` (`Rp36 jt`). Tambah kanstin `122 x 50rb = Rp6,1 jt` → `Rp42,1 jt`!",
          },
        ],
        commonPitfall:
          "Terkecoh `Opsi B` (`Rp41.000.000`) apabila memakai keliling halaman lama (`100 m x Rp50.000 = Rp5.000.000`) alih-alih keliling halaman baru (`122 m`).",
      },
      {
        stepNumber: "03",
        title: "Persamaan Bertingkat: Tarif Progresif & Biaya Admin (#45)",
        explanation:
          "Soal `#45` menaruh jebakan klasik pada **biaya administrasi tetap `Rp12.500`** yang menyelip di dalam kurung kalimat tagihan total `Rp247.500`. Sebelum membagi tagihan per tier tarif cetak (`200 lbr x Rp400`, `300 lbr x Rp350`, sisanya `Rp250`), kamu WAJIB mengurangkan `Rp12.500` terlebih dahulu! Bila lupa dikurangi, sisa `Rp62.500 / 250 = 250 lembar` akan menjerumuskanmu memilih `750 lembar` (jebakan Opsi E!).",
        diagram: {
          kind: "balance-scale",
          title: "Timbangan Persamaan Tarif Progresif 3 Tier + Biaya Admin Tetap",
          caption:
            "Visualkan pengurangan biaya tetap dari total tagihan sebelum membagi sisa rupiah pada blok tarif ketiga.",
        },
        formula:
          "Total Tagihan (`Rp247,5 rb`) - Admin (`Rp12,5 rb`) = Cetak Murni (`Rp235 rb`) | Tier 1 (`Rp80 rb`) + Tier 2 (`Rp105 rb`) = `Rp185 rb` → Sisa `Rp50 rb / 250 = 200 lbr`",
        contrastive: {
          incorrectApproach:
            "Langsung membagi `Rp247.500 - Rp185.000 = Rp62.500` dengan `Rp250` dan memperoleh `750 lembar`.",
          correctApproach:
            "Langkah PERTAMA soal tarif berbiaya tetap selalu: **`Biaya Murni = Total - Biaya Tetap`** (`Rp247.500 - Rp12.500 = Rp235.000`), baru kurangkan subtotal 500 lembar (`Rp185.000`).",
          reason:
            "Pembuat soal selalu menghitung terlebih dahulu berapa jawaban salah bila siswa melupakan biaya admin lalu meletakkannya di opsi (E: 750 lembar).",
        },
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
                trapReason: "Salah pembagian sisa tier ke-3 atau keliru menghitung tier kedua.",
              },
              {
                id: "B",
                text: "680 lembar",
                isCorrect: false,
                trapReason: "Terjadi jika salah mengurangkan biaya administrasi.",
              },
              {
                id: "C",
                text: "720 lembar",
                isCorrect: false,
                trapReason: "Keliru membaca batas tier kedua seolah 200 lembar alih-alih 300 lembar.",
              },
              {
                id: "D",
                text: "700 lembar",
                isCorrect: true,
              },
              {
                id: "E",
                text: "750 lembar",
                isCorrect: false,
                trapReason: "Jebakan klasik bila lupa mengurangkan biaya administrasi Rp12.500 di awal.",
              },
            ],
            steps: [
              "Kurangkan biaya admin tetap dulu: `Rp247.500 - Rp12.500 = Rp235.000`.",
              "Hitung 500 lembar awal: `(200 x Rp400) + (300 x Rp350) = Rp80.000 + Rp105.000 = Rp185.000`.",
              "Sisa tier 3: `Rp235.000 - Rp185.000 = Rp50.000` → `50.000 / 250 = 200 lembar`. Total = `500 + 200 = 700 lembar` (`Opsi D`).",
            ],
            answer: "`Opsi D` (700 lembar)",
            shortcutNote:
              "Jangan pernah sentuh tarif sebelum mengurangi biaya admin (`247,5 - 12,5 = 235 rb`)!",
          },
        ],
        commonPitfall:
          "Tertipu memilih `Opsi E (750 lembar)` karena melewatkan kalimat di dalam kurung: *(sudah termasuk biaya administrasi tetap Rp12.500)*.",
      },
      {
        stepNumber: "04",
        title: "Margin Laba + Ongkir & Jebakan Diskon Bertingkat 20%+10% (#47)",
        explanation:
          "Soal `#47` memasang **dua pengalih beruntun**: (1) basis laba bersih 25% dihitung dari **total biaya perolehan (`modal Rp1.200.000 + ongkir Rp60.000 = Rp1.260.000`)**, bukan dari modal Rp1,2 juta saja; dan (2) diskon bertingkat **20% + 10%** berarti pelanggan membayar `0,80 x 0,90 = 0,72` dari harga label (`diskon efektif 28%`, bukan `30%`). Trik pembagian cepat tanpa kalkulator: `Rp1.575.000 / 0,72 = 1.575.000 x (100 / 72)` → sederhanakan pembilang & penyebut bagi `9`: `175.000 x 100 / 8 = 175.000 x 12,5 = Rp2.187.500`!",
        formula:
          "HPP Total = `Modal + Ongkir` (`Rp1,26 jt`) | Target Jual = `1,25 x 1,26 jt = Rp1,575 jt` | Faktor Diskon `20%+10%`: `0,80 x 0,90 = 0,72`",
        contrastive: {
          incorrectApproach:
            "Membagi target jual dengan `0,70` (menganggap diskon `20% + 10% = 30%`, sehingga memperoleh `Rp2.250.000` di Opsi C) atau menghitung laba 25% hanya dari `Rp1.200.000`.",
          correctApproach:
            "Ubah diskon bertingkat ke faktor pengali `0,8 x 0,9 = 0,72`, sertakan ongkir pada total biaya perolehan (`Rp1.260.000`), lalu gunakan trik coret angka `9` (`1575 / 9 = 175`, `72 / 9 = 8`) sehingga pembagian menjadi `175 / 8 = 21,875`!",
          reason:
            "Semua angka di TIU BKN dirancang habis disederhanakan jika faktor kelipatan `9`, `8`, atau `25` dikenali lebih dulu.",
        },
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
                trapReason: "Terjadi jika biaya pengiriman Rp60.000 terlupakan (modal 1,2 jt x 1,25 / 0,72).",
              },
              {
                id: "B",
                text: "Rp2.125.000",
                isCorrect: false,
                trapReason: "Hasil pembulatan atau kesalahan faktor pengali laba dan diskon.",
              },
              {
                id: "C",
                text: "Rp2.250.000",
                isCorrect: false,
                trapReason: "Jebakan paling populer: menjumlahkan diskon 20% + 10% = 30% lalu membagi 0,70!",
              },
              {
                id: "D",
                text: "Rp2.187.500",
                isCorrect: true,
              },
              {
                id: "E",
                text: "Rp2.312.500",
                isCorrect: false,
                trapReason: "Salah mengaplikasikan persentase laba atau pajak ganda di luar instruksi.",
              },
            ],
            steps: [
              "Total biaya perolehan (HPP) = `Rp1.200.000 + Rp60.000 = Rp1.260.000`.",
              "Target harga bersih (laba `25%` = `5/4`) = `(5/4) x 1.260.000 = Rp1.575.000`.",
              "Diskon bertingkat `20% + 10%` → sisa bayar `0,80 x 0,90 = 0,72`. Harga Label = `1.575.000 / 0,72` = `(175.000 / 8) x 100 = Rp2.187.500` (`Opsi D`).",
            ],
            answer: "`Opsi D` (Rp2.187.500)",
            shortcutNote:
              "Trik pembagi kilat `0,72 = 9 x 0,08`: bagi `1.575.000` dengan `9` (`= 175.000`), lalu kali `12,5` (`100/8`) → `2.187.500`!",
          },
        ],
        commonPitfall:
          "Terperosok ke `Opsi C` (`Rp2.250.000`) akibat langsung menulis `1,575 jt / 0,70` padahal diskon berantai `20% + 10%` selalu lebih kecil dari 30% (`28%`).",
      },
    ],
    strategyLadder: {
      basicLabel: "Basic (Urai Komponen Biaya)",
      basic: "Catat semua biaya tambahan (kanstin, admin tetap, ongkir) agar tidak ada komponen pembagi yang tertinggal.",
      standardLabel: "Standard (Faktor Pengali & Identitas)",
      standard: "Gunakan `a^2 - b^2`, `1,20 x 1,25 = 1,50`, dan faktor diskon `0,80 x 0,90 = 0,72`.",
      shortcutLabel: "Shortcut (< 30 Detik)",
      shortcut: "Cek penyebut selisih (`7,6 - 2,4 = 5,2`), lalu faktorkan pembilang dengan `9` sebelum membagi `8`.",
      analysis: "Pengecoh TIU Numerik selalu menggunakan jawaban dari kesalahan umum (diskon 30%, lupa biaya admin Rp12.500).",
    },
    decisionTree: [
      {
        step: "Tahap 1 · Audit Ekspresi Pangkat & Desimal",
        question: "Adakah selisih kuadrat atau akar desimal pada soal?",
        branches: [
          {
            condition: "Pecahan `(a^2 - b^2) / c` dengan `c = a - b`",
            outcome: "Langsung Coret Jadi `a + b`",
            rule: "Hindari perkalian desimal; cek penyebut sebagai selisih atau jumlahnya lebih dulu.",
          },
          {
            condition: "Diskon bertingkat `p% + q%` atau ekspansi luas `p% x q%`",
            outcome: "Kalikan Faktor (`0,8 x 0,9` atau `1,2 x 1,25`)",
            rule: "Persen beruntun TIDAK pernah dijumlahkan langsung karena basis pengalinya bergeser sesudah langkah ke-1.",
          },
        ],
      },
      {
        step: "Tahap 2 · Saring Biaya Tetap & Tambahan",
        question: "Adakah komponen tetap sebelum masuk tarif bertingkat?",
        branches: [
          {
            condition: "Total tagihan termasuk admin tetap (`Rp12.500`)",
            outcome: "Kurangkan Biaya Tetap Dulu",
            rule: "Tier tarif progresif hanya membagi uang cetak murni sesudah admin dikurangkan.",
          },
          {
            condition: "Modal unit ditambah ongkos kirim (`Rp60.000`)",
            outcome: "Gabung Jadi HPP Baru Sebelum Kali Laba 25%",
            rule: "Baca teliti frasa 'total biaya perolehan' sebagai basis perkalian margin.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Empat tipe soal #39, #42, #45, #47 adalah inti TIU Numerik Hitung Cepat & Aritmatika Sosial dengan nilai ambang batas minimal 80.",
      bumnApplication:
        "Kompetensi hitung faktor diskon efektif, margin, dan tarif bertingkat sangat dominan di TKD Numerik BUMN.",
      lpdpScoringImpact:
        "Identitas selisih kuadrat & soal cerita persentase membantu mengamankan durasi pada TBS Penalaran Kuantitatif.",
    },
    questions: [
      {
        id: "m32-q1",
        difficulty: "Dasar",
        question:
          "Dengan identitas selisih kuadrat & eksponen pecahan, nilai dari `((8,4^2 - 1,6^2) / 6,8) x (16^(3/4) / 2)` adalah ...",
        options: ["40", "32", "48", "80"],
        correctAnswer: "40",
        ruleReference: "Identitas (a^2 - b^2)/(a - b) & Pangkat Pecahan",
        explanation:
          "Perhatikan 8,4 - 1,6 = 6,8 sehingga suku pertama = 8,4 + 1,6 = 10. Lalu 16^(3/4) = (2^4)^(3/4) = 8, dibagi 2 = 4. Jadi 10 x 4 = 40.",
      },
      {
        id: "m32-q2",
        difficulty: "Menengah",
        question:
          "Sebuah lahan parkir berukuran `40 m x 25 m` diperpanjang `10%` dan diperlebar `20%`. Persentase serta besar tambahan luasnya di luar halaman lama adalah ...",
        options: [
          "Naik 32% (tambahan 320 m^2)",
          "Naik 30% (tambahan 300 m^2)",
          "Naik 22% (tambahan 220 m^2)",
          "Naik 132% (tambahan 1.320 m^2)",
        ],
        correctAnswer: "Naik 32% (tambahan 320 m^2)",
        ruleReference: "Faktor Pengali Luas Persegi Panjang (p' x l')",
        explanation:
          "Faktor pengali gabungan = 1,10 x 1,20 = 1,32 (+32% dari 1.000 m^2 = +320 m^2), bukan dijumlahkan 10% + 20% = 30%.",
      },
      {
        id: "m32-q3",
        difficulty: "Menengah",
        question:
          "Tarif fotokopi mengenakan `Rp500/lbr` untuk 100 lembar pertama, lalu `Rp250/lbr` untuk sisanya, ditambah biaya jilid tetap `Rp10.000`. Jika tagihan total `Rp160.000`, total lembar yang dicetak adalah ...",
        options: ["500 lembar", "540 lembar", "460 lembar", "600 lembar"],
        correctAnswer: "500 lembar",
        ruleReference: "Urutan Operasi Tarif Progresif + Biaya Tetap",
        explanation:
          "Kurangkan biaya tetap lebih dulu: 160.000 - 10.000 = 150.000. 100 lembar awal = 50.000. Sisa 100.000 / 250 = 400 lembar → total = 500 lembar.",
      },
      {
        id: "m32-q4",
        difficulty: "Dasar",
        question:
          "Diskon bertingkat `20% + 10%` dari harga label setara dengan potongan harga efektif sebesar ...",
        options: ["28% (faktor bayar 0,72)", "30% (faktor bayar 0,70)", "25% (faktor bayar 0,75)", "18% (faktor bayar 0,82)"],
        correctAnswer: "28% (faktor bayar 0,72)",
        ruleReference: "Faktor Diskon Berantai",
        explanation:
          "Harga bayar berturutan adalah 0,80 x 0,90 = 0,72 dari harga label, sehingga diskon efektif = 1 - 0,72 = 28%.",
      },
      {
        id: "m32-q5",
        difficulty: "Lanjutan",
        question:
          "Agar distributor (modal Rp1.200.000 + ongkir Rp60.000) memperoleh laba bersih `25%` dari total biaya perolehan setelah memberi diskon berantai `20% + 10%`, harga label harus dipasang ...",
        options: ["Rp2.187.500", "Rp2.250.000", "Rp2.085.000", "Rp1.950.000"],
        correctAnswer: "Rp2.187.500",
        ruleReference: "Basis HPP Gabungan & Pembagi 0,72",
        explanation:
          "Total HPP = Rp1.260.000; target bersih = 1,25 x 1.260.000 = Rp1.575.000; harga label = 1.575.000 / 0,72 = Rp2.187.500.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m32-err1",
        flawLocation: "Mengabaikan Biaya Tetap Admin pada Tarif Progresif (#45)",
        flawedWork:
          "Menghitung (Rp247.500 - Rp185.000) / Rp250 = 250 lembar sehingga menjawab 750 lembar (Opsi E).",
        correctedWork:
          "Selalu keluarkan biaya administrasi tetap Rp12.500 terlebih dahulu (Rp247.500 - Rp12.500 = Rp235.000) sehingga sisa tier ke-3 hanya Rp50.000 (200 lembar → total 700 lembar).",
        reason: "Biaya administrasi bersifat konstan per transaksi, bukan tarif per lembar.",
      },
      {
        id: "m32-err2",
        flawLocation: "Menjumlahkan Persentase Diskon Bertingkat 20% + 10% (#47)",
        flawedWork:
          "Membagi target penjualan Rp1.575.000 dengan 0,70 (= 1 - 30%) sehingga memperoleh Rp2.250.000.",
        correctedWork:
          "Diskon berantai 20% lalu 10% mengalikan sisa harga (0,80 x 0,90 = 0,72), sehingga Rp1.575.000 / 0,72 = Rp2.187.500.",
        reason: "Diskon 10% kedua dihitung dari 80% harga awal, bukan dari 100% harga label.",
      },
    ],
  },
  {
    id: "mod-33-skd-tiu-deret-matriks-angka",
    moduleNumber: 33,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Visual & Logika (Paket 1 · 35 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 3 Soal TIU + 1 Bonus",
    tone: "c-graphite",
    title: "TIU · Deret Angka, Pecahan & Matriks 3x3",
    subtitle:
      "Bedah 3 soal Paket 1 + 1 latihan pola kolom: Barisan 3 larik loncat, matriks angka 3x3 pola baris (2c1 + c2/2), deret pecahan kuadrat bertingkat, dan matriks pola kolom.",
    levelBadge: "Fase 8 · Bedah Deret & Matriks",
    estimatedMinutes: 20,
    linkedExerciseType: "Numerical Matrix",
    tags: [
      "skd",
      "bedah paket 1",
      "tiu",
      "deret angka",
      "deret pecahan",
      "matriks angka 3x3",
    ],
    mentalModelIntro:
      "Soal `#38`, `#40`, dan `#41` dalam Paket 1 menguji kecepatan mata membaca struktur bilangan dua dimensi maupun satu dimensi tanpa tersesat menebak selisih bersebelahan. Pada `#38`, barisan panjang 12 suku melompat acak naik-turun (`5, 48, 2, 9, 42, 6, ...`) yang menjadi ciri mutlak **deret 3 larik loncat**. Pada `#40`, kisi **Matriks Angka 3x3** BKN modern mengunci aturan baris `2c1 + (c2 / 2) = c3`. Dan pada `#41`, **deret pecahan** wajib dibelah memanjang antara deret pembilang dan deret penyebut secara terpisah!\n\nSelain membedah tuntas ketiga soal asli Paket 1, modul ini melengkapi latihan dengan **1 Matriks Angka 3x3 berpola kolom** agar kamu terbiasa mengganti arah baca secara refleks apabila tes baris mentok dalam 10 detik.",
    goldenRules: [
      "Saat deret berisi `>= 9 suku` dengan pola naik-turun drastis, berhenti menghitung beda bersebelahan dan **pecah langsung ke 2 larik atau 3 larik selang-seling**.",
      "Pada **Matriks Angka 3x3**, kunci pola **baris 1 & 2** dengan rumus identik (seperti `2c1 + c2/2 = c3`), cek konsistensinya, lalu eksekusi di baris 3; jika baris gagal dalam 10 detik, pindah vertikal ke **pola kolom**.",
      "Jangan pernah menyamakan penyebut pada **deret pecahan TIU**: selesaikan barisan pembilang dan barisan penyebut secara independen sebagai dua deret tingkat-2 terpisah!",
      "Selalu lakukan **cek ujung kanan** pada suku jangkar setelah tanda tanya (contoh di #38: pastikan `x - 6 = 30` dan `y x 3 = 54` cocok!).",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Memecah Barisan Panjang menjadi 3 Larik Berulang (#38)",
        explanation:
          "Soal `#38` menampilkan 12 suku: `5, 48, 2, 9, 42, 6, 13, x, y, 17, 30, 54`. Bila kamu mengurangkan suku yang bersebelahan (`+43, -46, +7, +33...`), polanya tampak kacau total. Trik diagnostik instan: perhatikan pola nilai kecil-besar-kecil yang berulang tiap **3 posisi** (`5..9..13..17`, `48..42..x..30`, `2..6..y..54`). Setiap sub-barisan memiliki operasi sangat sederhana: `+4`, `-6`, dan `x3`!",
        diagram: {
          kind: "number-series",
          title: "Diagram Lompatan Sub-Barisan 3 Larik & Cek Jangkar Kanan",
          caption:
            "Pecah barisan menjadi jalur posisi (1,4,7,10), (2,5,8,11), dan (3,6,9,12) agar pola tersembunyi langsung terbaca.",
        },
        formula:
          "Larik 1 (1,4,7,10): `+4` (`5→9→13→17`) | Larik 2 (2,5,8,11): `-6` (`48→42→36→30`) | Larik 3 (3,6,9,12): `x 3` (`2→6→18→54`)",
        contrastive: {
          incorrectApproach:
            "Mencari selisih antarsuku bertetangga `(48 - 5)`, `(2 - 48)`, `(9 - 2)` hingga habis waktu sebelum menyadari ada tiga sub-deret paralel.",
          correctApproach:
            "Hitung jumlah suku (`12 suku` = kelipatan `3`) dan lacak angka paling mencolok (`5, 9, 13, 17` meloncat 3 posisi). Langsung tarik dua lengkungan lain berjarak 3 untuk `x` dan `y` serta validasi pakai suku ke-11 (`30`) & ke-12 (`54`).",
          reason:
            "BKN sengaja meletakkan suku ke-10, 11, dan 12 di belakang `x, y` agar peserta dapat memverifikasi hipotesis operasi `(-6)` dan `(x 3)` dengan pasti 100%.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #38",
            timeTargetSec: 35,
            problem:
              "Tentukan nilai x dan y secara berurutan yang tepat untuk melengkapi barisan berikut:\n5, 48, 2, 9, 42, 6, 13, x, y, 17, 30, 54",
            options: [
              {
                id: "A",
                text: "36 dan 12",
                isCorrect: false,
                trapReason: "Salah membaca Larik 3 seolah +4/+6 (mengabaikan cek jangkar 12 x 3 != 54).",
              },
              {
                id: "B",
                text: "38 dan 18",
                isCorrect: false,
                trapReason: "Nilai x salah hitung (42 - 6 = 36, bukan 38).",
              },
              {
                id: "C",
                text: "34 dan 18",
                isCorrect: false,
                trapReason: "Jika x = 34 maka 34 - 6 = 28 != 30 (gagal cek suku ke-11).",
              },
              {
                id: "D",
                text: "36 dan 24",
                isCorrect: false,
                trapReason: "Jika y = 24, tak cocok menjadi rasio konstan menuju suku ke-12 (54).",
              },
              {
                id: "E",
                text: "36 dan 18",
                isCorrect: true,
              },
            ],
            steps: [
              "Bagi deret menjadi 3 larik setiap lompatan 3 posisi: `(5, 9, 13, 17)`, `(48, 42, x, 30)`, `(2, 6, y, 54)`.",
              "Larik 2: `48 - 6 = 42`, maka `x = 42 - 6 = 36` (cek: `36 - 6 = 30`, cocok!).",
              "Larik 3: `2 x 3 = 6`, maka `y = 6 x 3 = 18` (cek: `18 x 3 = 54`, cocok!). Pasangan `(x, y)` = `36 dan 18` (`Opsi E`).",
            ],
            answer: "`Opsi E` (36 dan 18)",
            shortcutNote:
              "Cek selalu suku pengunci di kanan: hanya `x = 36` dan `y = 18` yang menuju ke `30` (-6) dan `54` (x3) secara presisi!",
          },
        ],
        commonPitfall:
          "Menebak Larik 3 sebagai `+4` sehingga mengisi `y = 10` atau `y = 12` tanpa menguji lompatan ke suku terakhir `54`.",
      },
      {
        stepNumber: "02",
        title: "Matriks Angka 3x3 Pola Baris Kombinasi 2c1 + c2/2 (#40)",
        explanation:
          "Soal `#40` merupakan varian wajib TIU Numerik 2026 sesuai kerangka terbaru BKN: sebuah kisi 3x3 berisi angka `8 | 6 | 19`, `6 | 20 | 22`, dan `11 | 14 | ?`. Perhatikan kolom tengah semuanya **bilangan genap** (`6, 20, 14`), sedangkan sel target di kolom ke-3 (`19, 22`) bukan jumlah langsung `c1 + c2`. Petunjuk `c2` genap menuntun pembagian `c2 / 2`: `2(8) + (6/2) = 16 + 3 = 19` dan `2(6) + (20/2) = 12 + 10 = 22`! Maka Baris 3 langsung menghasilkan `2(11) + (14/2) = 22 + 7 = 29`.",
        diagram: {
          kind: "numeric-matrix-3x3",
          title: "Simulator Matriks Angka 3x3: Audit Baris vs Kolom & Trik Paritas",
          caption:
            "Uji bagaimana aturan identik wajib konsisten pada Baris 1 dan Baris 2 terlebih dahulu sebelum diterapkan ke Baris 3.",
        },
        formula:
          "Aturan Terkunci Baris 1-2: `2c1 + (c2 / 2) = c3` | Eksekusi Baris 3: `2(11) + (14 / 2) = 22 + 7 = 29`",
        contrastive: {
          incorrectApproach:
            "Mencoba menyamakan pola penjumlahan sederhana antarbaris (`8 + 6 = 14 → +5`, `6 + 20 = 26 → -4`) sehingga aturan tidak konsisten di dua baris awal.",
          correctApproach:
            "Begitu melihat kolom tengah kelipatan 2 (`6, 20, 14`) sementara sel target lebih kecil atau sedikit lebih besar dari jumlahnya, uji operasi kombinasi linier sederhana seperti `2c1 + c2/2` secara seragam di Baris 1 DAN Baris 2.",
          reason:
            "Syarat mutlak kisi matriks 3x3: rumus baru dianggap sah apabila bekerja persis tanpa perkecualian di **minimal dua baris** lengkap.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #40",
            timeTargetSec: 40,
            problem:
              "Perhatikan susunan bilangan pada matriks 3x3 berikut. Tentukan bilangan yang paling tepat untuk menggantikan tanda tanya (?).\n\n[ 8 | 6 | 19 ]\n[ 6 | 20 | 22 ]\n[ 11 | 14 | ? ]",
            options: [
              {
                id: "A",
                text: "29",
                isCorrect: true,
              },
              {
                id: "B",
                text: "25",
                isCorrect: false,
                trapReason: "Terjadi bila memakai jumlah sederhana 11 + 14 (yang gagal pada baris 1 dan 2).",
              },
              {
                id: "C",
                text: "27",
                isCorrect: false,
                trapReason: "Salah mengalikan kolom 1 atau mengurangi pembagi kolom 2.",
              },
              {
                id: "D",
                text: "31",
                isCorrect: false,
                trapReason: "Mendekati 11 + 20 tetapi tak mengikuti aturan Baris 1 & 2.",
              },
              {
                id: "E",
                text: "32",
                isCorrect: false,
                trapReason: "Keliru jika mengira selisih kanan meningkat berurutan tanpa formula matriks.",
              },
            ],
            steps: [
              "Uji pola Baris 1 (`8, 6 → 19`): `2(8) + (6 / 2) = 16 + 3 = 19`.",
              "Verifikasi silang Baris 2 (`6, 20 → 22`): `2(6) + (20 / 2) = 12 + 10 = 22` (Cocok!).",
              "Terapkan di Baris 3 (`11, 14 → ?`): `2(11) + (14 / 2) = 22 + 7 = 29` (`Opsi A`).",
            ],
            answer: "`Opsi A` (29)",
            shortcutNote:
              "Cek paritas c3 bila `c2 / 2`: `14 / 2 = 7` (ganjil) ditambah `2 x 11` (genap) → target wajib **ganjil**, menggugurkan opsi genap 32 sekaligus memberi kunci `29`!",
          },
        ],
        commonPitfall:
          "Tertarik menjawab `25` (`11 + 14`) pada soal matriks 3x3 hanya karena `11 + 14` tampak dekat dengan baris atas, padahal `8 + 6 = 14` jauh dari `19`.",
      },
      {
        stepNumber: "03",
        title: "Deret Pecahan Bertingkat Tingkat-2 Secara Terpisah (#41)",
        explanation:
          "Soal `#41` menampilkan barisan pecahan `2/3, 5/7, 10/13, 17/21, 26/31, ...`. Kesalahan terlama peserta adalah mengubahnya menjadi desimal atau menyamakan KPK penyebut. Aturan baku deret pecahan TIU: **perlakukan pembilang dan penyebut sebagai dua barisan terpisah**! Pembilang `2, 5, 10, 17, 26` memiliki beda bertingkat ganjil `+3, +5, +7, +9`, maka langkah ke-6 pasti `+11` (`26 + 11 = 37`, atau pola `n^2 + 1`). Penyebut `3, 7, 13, 21, 31` memiliki beda genap `+4, +6, +8, +10`, maka langkah ke-6 pasti `+12` (`31 + 12 = 43`, atau pola `n^2 + n + 1`).",
        formula:
          "Pembilang (`n^2 + 1`): `2, 5, 10, 17, 26 → +11 = 37` | Penyebut (`n^2 + n + 1`): `3, 7, 13, 21, 31 → +12 = 43` | Hasil: `37/43`",
        contrastive: {
          incorrectApproach:
            "Mencoba mengonversi `2/3` dan `5/7` menjadi `0,667` dan `0,714` sehingga pola tingkat duanya lenyap tak terlihat.",
          correctApproach:
            "Pisahkan baris atas dan baris bawah: tulis beda tiap lompatan di atas pembilang (`+3, +5, +7, +9 → +11`) dan di bawah penyebut (`+4, +6, +8, +10 → +12`).",
          reason:
            "Hampir seluruh deret pecahan SKD dibangun dari dua deret polinomial sederhana (`kuadrat/tingkat-2` atau `Fibonacci`) yang disandingkan atas-bawah.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #41",
            timeTargetSec: 30,
            problem:
              "Tentukan pecahan yang paling tepat untuk melanjutkan barisan berikut:\n2/3, 5/7, 10/13, 17/21, 26/31, ...",
            options: [
              {
                id: "A",
                text: "35/41",
                isCorrect: false,
                trapReason: "Salah jika mengulang beda +9 pada pembilang (26+9) dan +10 pada penyebut (31+10).",
              },
              {
                id: "B",
                text: "36/43",
                isCorrect: false,
                trapReason: "Pembilang salah menambah +10 alih-alih +11 (beda bilangan ganjil naik).",
              },
              {
                id: "C",
                text: "37/41",
                isCorrect: false,
                trapReason: "Pembilang 37 tepat, tetapi penyebut gagal menambah +12 (31+10 alih-alih 31+12).",
              },
              {
                id: "D",
                text: "39/43",
                isCorrect: false,
                trapReason: "Penyebut 43 tepat, tetapi pembilang salah loncat +13 alih-alih +11.",
              },
              {
                id: "E",
                text: "37/43",
                isCorrect: true,
              },
            ],
            steps: [
              "Cek pembilang saja: `2 →(+3)→ 5 →(+5)→ 10 →(+7)→ 17 →(+9)→ 26`. Beda naik `+2`, sehingga lanjutannya `26 + 11 = 37`.",
              "Tutup sementara penyebut, langsung coret opsi A, B, D (`sisa hanya 37/41 dan 37/43`).",
              "Cek penyebut: `3 →(+4)→ 7 →(+6)→ 13 →(+8)→ 21 →(+10)→ 31 →(+12)→ 43` → kunci `37/43` (`Opsi E`).",
            ],
            answer: "`Opsi E` (37/43)",
            shortcutNote:
              "Trik tambahan `n=6`: pembilang selisih `n^2 + 1 = 37`; dan penyebut selalu = `pembilang + n = 37 + 6 = 43`!",
          },
        ],
        commonPitfall:
          "Tertipu menghentikan peningkatan selisih di suku ke-6 (mengira +9 kembali diulang atau keliru +10 menjadi +11/+13).",
      },
      {
        stepNumber: "04",
        title: "Latihan Pola Kolom Matriks 3x3 & Switch Vertikal Cepat",
        explanation:
          "Walaupun kisi matriks `#40` di Paket 1 memakai aturan baris (`2c1 + c2/2`), variasi BKN lain membalik pola ke arah vertikal **pola kolom (`r1` dan `r2` menghasilkan `r3`)**. Jika dalam 10 detik pembacaan horizontal antarkolom terasa mentok atau menghasilkan pecahan, segera tukar arah pemindaian ke vertikal **Baris 1 + Baris 2 → Baris 3** untuk menguji jumlah, selisih, atau pengali konstan di Kolom 1 dan Kolom 2 sebelum menembak target Kolom 3.",
        formula:
          "Switch Arah Detik ke-10: `Baris Gagal? → Uji Kolom 1 & 2` | Pola Kolom Latihan: `(Baris 1 + Baris 2) x 2 = Baris 3`",
        contrastive: {
          incorrectApproach:
            "Terpaku lebih dari 30 detik memaksa kombinasi `c1` dan `c2` ke arah horizontal meskipun Baris 1 dan Baris 2 sudah jelas inkonsisten secara horizontal.",
          correctApproach:
            "Gunakan batas waktu `10 detik per arah`: uji operasi horizontal cepat pada Baris 1 & 2 → jika tak tembus, putar fokus 90 derajat ke **Kolom 1 (`r1, r2 → r3`) dan Kolom 2**.",
          reason:
            "Pembuat kisi matriks BKN selalu memastikan aturan berpola kolom tampak aneh bila dibaca mendatar, dan sebaliknya.",
        },
        examples: [
          {
            sourceBadge: "Latihan Pola Kolom · SKD 2026",
            timeTargetSec: 40,
            problem:
              "Perhatikan matriks angka 3x3 berikut dengan saksama. Tentukan bilangan paling tepat untuk menggantikan tanda tanya (?) menggunakan aturan kolom yang konsisten!\n\n[ 3 | 7 | 6 ]\n[ 5 | 4 | 9 ]\n[ 16 | 22 | ? ]",
            options: [
              {
                id: "A",
                text: "24",
                isCorrect: false,
                trapReason: "Terjadi bila memakai selisih +6 secara horizontal (16 + 6 + 2).",
              },
              {
                id: "B",
                text: "28",
                isCorrect: false,
                trapReason: "Hasil selisih berpola +6 dari angka 22 pada baris bawah (22 + 6).",
              },
              {
                id: "C",
                text: "30",
                isCorrect: true,
              },
              {
                id: "D",
                text: "32",
                isCorrect: false,
                trapReason: "Kesalahan penjumlahan saat mengalikan faktor baris pertama.",
              },
              {
                id: "E",
                text: "36",
                isCorrect: false,
                trapReason: "Mengalikan 6 x 6 pada kolom terakhir tanpa memeriksa Kolom 1 & 2.",
              },
            ],
            steps: [
              "Cek horizontal dulu: Baris 1 `(3, 7 → 6)` & Baris 2 `(5, 4 → 9)` tidak membentuk pola operasi seragam cepat → switch ke **Kolom**!",
              "Uji Kolom 1 (`3, 5 → 16`): `(3 + 5) x 2 = 16`. Verifikasi Kolom 2 (`7, 4 → 22`): `(7 + 4) x 2 = 22` (Cocok!).",
              "Terapkan pada Kolom 3 (`6, 9 → ?`): `(6 + 9) x 2 = 15 x 2 = 30` (`Opsi C`).",
            ],
            answer: "`Opsi C` (30)",
            shortcutNote:
              "Angka di baris paling bawah (`16, 22, ?`) berbilangan genap dan jauh lebih besar dari dua baris atas → tanda khas **pola kolom kelipatan 2**!",
          },
        ],
        commonPitfall:
          "Tergiur menebak pola barisan bawah `16 → 22 → 28` (`+6`) secara terpisah padahal matriks mewajibkan relasi dua baris/kolom terhadap target.",
      },
    ],
    strategyLadder: {
      basicLabel: "Basic (Arah & Pecah)",
      basic: "Pecah barisan panjang ke 3 larik; pecah pecahan ke atas-bawah; uji baris 1 & 2 pada matriks 3x3.",
      standardLabel: "Standard (Validasi Dua Arah)",
      standard: "Verifikasi aturan pada baris 2 atau suku jangkar kanan (`30`, `54`) sebelum mengunci pilihan akhir.",
      shortcutLabel: "Shortcut (< 30 Detik)",
      shortcut: "Gunakan cek paritas ganjil-genap pada sel `?`, dan ubah ke kolom bila 10 detik horizontal gagal.",
      analysis: "Kombinasi kuadrat tingkat-2 dan pembagian faktor (`c2/2`) merupakan pola pembeda TIU Numerik 2026.",
    },
    decisionTree: [
      {
        step: "Tahap 1 · Diagnosa Format Bilangan",
        question: "Apakah soal berbentuk barisan lurus panjang, pecahan, atau kisi 3x3?",
        branches: [
          {
            condition: "Barisan >= 9 suku berayun / pecahan berderet",
            outcome: "Pecah Sub-Barisan (Larik 1-2-3 atau Pembilang/Penyebut)",
            rule: "Validasi selalu memakai suku jangkar sesudah `x, y` agar tak salah menebak rasio.",
          },
          {
            condition: "Kisi 3x3 Matriks Angka",
            outcome: "Uji Horizontal (Baris 1-2) ↔ Switch Vertikal (Kolom 1-2)",
            rule: "Aturan hanya sah bila bekerja eksak tanpa kecuali pada dua baris/kolom lengkap.",
          },
        ],
      },
      {
        step: "Tahap 2 · Taktik Jika Matriks Terasa Buntu",
        question: "Apa pemicu tercepat bila penjumlahan biasa tak cocok?",
        branches: [
          {
            condition: "Satu baris/kolom berisi semua bilangan genap atau kelipatan 3",
            outcome: "Uji Operasi Pembagian (`c2/2` atau `c2/3`)",
            rule: "Kolom genap `{6, 20, 14}` menandai pembagi `2` untuk digabung ke pengali kolom lain.",
          },
          {
            condition: "Sel target baris bawah/kanan berparitas khusus (semua genap / ganjil)",
            outcome: "Eliminasi Opsi Berdasarkan Genap-Ganjil",
            rule: "Operasi paritas memangkas 2-3 pengecoh sebelum perhitungan tuntas.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Matriks Angka 3x3 dan Deret 3 Larik (#38, #40, #41) adalah penyumbang poin cepat TIU Numerik 2026 di bawah 40 detik per nomor.",
      bumnApplication:
        "Mengasah kepekaan terhadap Numerical Reasoning Matrices dan Number Sequences standar SHL/PPM di RBB BUMN.",
      lpdpScoringImpact:
        "Teknik analisis beda bertingkat dan pecahan tingkat-2 memotong waktu pada bagian deret TBS Kuantitatif LPDP.",
    },
    questions: [
      {
        id: "m33-q1",
        difficulty: "Dasar",
        question:
          "Pada deret 12 suku `5, 48, 2, 9, 42, 6, 13, x, y, 17, 30, 54`, fungsi suku ke-11 (`30`) dan ke-12 (`54`) paling penting untuk ...",
        options: [
          "Memverifikasi aturan `-6` dan `x 3` setelah nilai `x` dan `y` agar tidak salah tebak `+4`",
          "Menggantikan rumus sub-barisan pertama agar deret berubah menjadi barisan Fibonacci",
          "Menjumlahkan seluruh suku genap menjadi konstanta tunggal di akhir barisan",
          "Membuktikan bahwa seluruh barisan memiliki satu rasio konstan saja",
        ],
        correctAnswer:
          "Memverifikasi aturan `-6` dan `x 3` setelah nilai `x` dan `y` agar tidak salah tebak `+4`",
        ruleReference: "Verifikasi Suku Jangkar Kanan pada Deret 3 Larik",
        explanation:
          "Tanpa mengecek ke kanan (6 x 3 = 18 lalu 18 x 3 = 54), peserta rawan mengira pola (2, 6, ...) adalah +4 menjadi 10.",
      },
      {
        id: "m33-q2",
        difficulty: "Menengah",
        question:
          "Pada matriks 3x3: Baris 1 `[ 8 | 6 | 19 ]`, Baris 2 `[ 6 | 20 | 22 ]`, Baris 3 `[ 11 | 14 | ? ]`, mengapa `2(11) + (14 / 2) = 29` adalah jawaban sah?",
        options: [
          "Karena rumus `2c1 + (c2 / 2)` terbukti konsisten baik di Baris 1 (`19`) maupun Baris 2 (`22`)",
          "Karena `11 + 14 + 4` cukup ditaksir selisihnya memakai kolom tengah saja",
          "Karena angka 29 merupakan kelipatan 3 setelah 22 dan 19 pada kolom kanan",
          "Karena seluruh angka baris ketiga selalu dijumlahkan lalu ditambah lima",
        ],
        correctAnswer:
          "Karena rumus `2c1 + (c2 / 2)` terbukti konsisten baik di Baris 1 (`19`) maupun Baris 2 (`22`)",
        ruleReference: "Syarat Konsistensi Dua Baris Matriks 3x3",
        explanation:
          "Suatu formula matriks baru sah dieksekusi di Baris 3 jika bekerja tepat pada Baris 1 dan Baris 2 sekaligus.",
      },
      {
        id: "m33-q3",
        difficulty: "Menengah",
        question:
          "Diberikan deret pecahan `2/3, 5/7, 10/13, 17/21, 26/31, ...`. Dua suku lanjutan berturut-turut untuk pembilang saja setelah `26` adalah ...",
        options: ["37 lalu 50 (+11, +13)", "35 lalu 44 (+9, +9)", "36 lalu 48 (+10, +12)", "39 lalu 52 (+13, +13)"],
        correctAnswer: "37 lalu 50 (+11, +13)",
        ruleReference: "Deret Pembilang Tingkat-2 (n^2 + 1)",
        explanation:
          "Beda pembilang berturut-turut +3, +5, +7, +9, sehingga lanjutan bedanya +11 (26+11 = 37) lalu +13 (37+13 = 50).",
      },
      {
        id: "m33-q4",
        difficulty: "Lanjutan",
        question:
          "Pada matriks pola kolom `[ 3 | 7 | 6 ]`, `[ 5 | 4 | 9 ]`, `[ 16 | 22 | ? ]` dengan aturan `(Baris 1 + Baris 2) x 2 = Baris 3`, nilai pengganti `?` adalah ...",
        options: ["30", "28", "32", "24"],
        correctAnswer: "30",
        ruleReference: "Matriks 3x3 Pola Kolom Vertikal",
        explanation:
          "Kolom 1: (3+5)x2 = 16; Kolom 2: (7+4)x2 = 22; Kolom 3: (6+9)x2 = 15 x 2 = 30.",
      },
      {
        id: "m33-q5",
        difficulty: "Dasar",
        question:
          "Langkah darurat terbaik jika pengujian pola baris horizontal pada matriks 3x3 mentok melewati 10 detik adalah ...",
        options: [
          "Segera beralih menguji hubungan vertikal per kolom (`r1, r2 → r3`) di Kolom 1 dan 2",
          "Mengubah angka matriks menjadi bilangan desimal pecahan lalu mengalikan diagonal",
          "Mengambil rata-rata tiga angka terbesar sebagai taksiran sel tanda tanya",
          "Menjumlahkan angka pojok kiri atas dan kanan atas lalu memilih angka paling dekat",
        ],
        correctAnswer:
          "Segera beralih menguji hubungan vertikal per kolom (`r1, r2 → r3`) di Kolom 1 dan 2",
        ruleReference: "Protokol Switch Baris ke Kolom Matriks",
        explanation:
          "Matriks 3x3 SKD selalu berorientasi baris atau kolom; berpindah arah setelah 10 detik mencegah terjebak di arah yang salah.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m33-err1",
        flawLocation: "Menyimpulkan Pola Matriks Hanya dari Satu Baris (#40)",
        flawedWork:
          "Memakai `8 + 6 + 5 = 19` di Baris 1 lalu langsung menerapkannya ke Baris 3 menjadi `11 + 14 + 5 = 30`.",
        correctedWork:
          "Uji selalu di Baris 2 (`6 + 20 + 5 = 31 != 22`, GAGAL). Temukan rumus sah di kedua baris yakni `2c1 + c2/2` hingga mendapat 29.",
        reason: "Konstanta penambah acak yang gagal di Baris 2 tidak boleh digunakan pada Baris 3.",
      },
      {
        id: "m33-err2",
        flawLocation: "Menghentikan Kenaikan Beda Tingkat-2 pada Deret Pecahan (#41)",
        flawedWork:
          "Dari `2, 5, 10, 17, 26` (+3, +5, +7, +9), mengulang beda `+9` sehingga menulis `35/41` atau `+11` atas lalu lupa naik `+12` bawah.",
        correctedWork:
          "Tulis tingkat kedua di atas & di bawah pecahan sekaligus (`+11` di pembilang → 37, `+12` di penyebut → 43).",
        reason: "Keduanya sama-sama barisan kuadrat dengan beda tingkat-1 yang terus bertambah +2.",
      },
    ],
  },
  {
    id: "mod-34-skd-tiu-jarak-perbandingan",
    moduleNumber: 34,
    phaseNumber: 8,
    phaseName: "Fase 8: Bedah Tryout SKD TIU Visual & Logika (Paket 1 · 35 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 4 Soal TIU",
    tone: "c-graphite",
    title: "TIU · Perbandingan X-Y, 3 Variabel & Kecukupan Data",
    subtitle:
      "Bedah 4 soal Paket 1: Pecahan istimewa X vs Y, rata-rata aljabar berparameter n, urutan tiga bentuk akar (P, Q, R), dan uji kecukupan pernyataan (1) & (2).",
    levelBadge: "Fase 8 · Bedah Kuantitatif",
    estimatedMinutes: 20,
    linkedExerciseType: "TIU Perbandingan Kuantitatif",
    tags: [
      "skd",
      "bedah paket 1",
      "tiu",
      "perbandingan kuantitatif",
      "3 variabel",
      "kecukupan data",
    ],
    mentalModelIntro:
      "Empat soal Perbandingan Kuantitatif Paket 1 (`#43`, `#44`, `#46`, `#48`) menguji empat kecakapan paling bernilai di TIU Numerik 2026: konversi kilat persen pecahan istimewa `perdelapan` dan `perenam` (`#43`), eliminasi variabel aljabar via pengurangan `Y - X` pada rata-rata (`#44`), pembandingan **3 variabel bentuk akar (`P, Q, R`)** lewat kuadrat tanpa aproksimasi desimal (`#46`), dan audit jebakan identik-selalu-benar pada **Kecukupan Data** (`#48`).\n\nKesalahan paling fatal peserta adalah langsung menebak `Hubungan tidak dapat ditentukan` begitu melihat huruf `n` (`#44`), atau menganggap pernyataan `(2) n^2 + n genap` cukup membantu menentukan genap-ganjil `n` padahal `n(n + 1)` **selalu genap untuk semua bilangan bulat**, baik ganjil maupun genap! Dengan timbangan visual dan diagram pecahan di modul ini, kamu bisa menyapu bersih klaster ini rata-rata di bawah 30 detik per nomor.",
    goldenRules: [
      "Hafalkan keluarga pecahan istimewa perdelapan & perenam: `12,5% = 1/8`, `37,5% = 3/8`, `62,5% = 5/8`, `16 2/3% = 1/6` → soal persen aneh langsung menjadi pembagian bulat!",
      "Ketika `X` dan `Y` sama-sama memuat variabel real bebas `n` (`#44`), cek koefisien `n` terlebih dahulu via **`Y - X`**! Jika koefisien `n` sama (`8n/3`), `n` saling menghapus!",
      "Untuk **3 variabel bentuk akar (`P, Q, R`)**, ubah akar ke kelipatan akar sejenis (`akar(18) + akar(8) = 5 akar(2) = akar(50)`) atau kuadratkan bilangan positif (`R^2 vs Q^2`), jangan menebak desimal!",
      "Pada soal **Kecukupan Data** tentang paritas genap-ganjil (`#48`), selalu tes **kedua angka kecil `n = 2` (genap) DAN `n = 3` (ganjil)**: jika pernyataan lolos untuk keduanya, pernyataan itu **TIDAK CUKUP**!",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Pecahan Istimewa Perdelapan & Perenam pada X vs Y (#43)",
        explanation:
          "Soal `#43` menguji refleks mengonversi persentase desimal ke pecahan sederhana tanpa perkalian bersusun: `X = (37,5% dari 480) + (16 2/3% dari 360)` dan `Y = (62,5% dari 320) + (12,5% dari 400)`. Begitu tahu `37,5% = 3/8`, `16 2/3% = 1/6`, `62,5% = 5/8`, dan `12,5% = 1/8`, seluruh angka pengalinya (`480`, `360`, `320`, `400`) ternyata habis dibagi `8` atau `6`: `X = 180 + 60 = 240`, sedangkan `Y = 200 + 50 = 250` → `X < Y` dalam 20 detik!",
        diagram: {
          kind: "fraction-bar",
          title: "Peta Konversi Persen Istimewa (1/8, 3/8, 5/8 & 1/6)",
          caption:
            "Lihat padanan blok pecahan istimewa untuk mengubah persentase desimal rumit menjadi pembagian bulat sekali coret.",
        },
        formula:
          "`37,5% = 3/8` (`x 480 = 180`) + `16 2/3% = 1/6` (`x 360 = 60`) = `240` | `62,5% = 5/8` (`x 320 = 200`) + `12,5% = 1/8` (`x 400 = 50`) = `250`",
        contrastive: {
          incorrectApproach:
            "Mengalikan `0,375 x 480` secara manual dari kanan lalu membulatkan `16 2/3%` menjadi `16%` atau `17%` sehingga selisih `10` poin antara 240 dan 250 ikut kabur.",
          correctApproach:
            "Ubah seketika: `37,5% → 3/8`, `16 2/3% → 1/6`, `62,5% → 5/8`, `12,5% → 1/8`. Coret pembaginya (`480/8 = 60`, `360/6 = 60`, `320/8 = 40`, `400/8 = 50`) → operasi mental 100% eksak!",
          reason:
            "Seluruh angka `480, 360, 320, 400` di BKN sengaja dipilih berkelipatan penyebut `8` dan `6`; pembulatan `16,67%` malah memakan waktu dan berisiko salah.",
        },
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
                trapReason: "Terjadi jika keliru menganggap 3/8 x 480 + 60 lebih besar dari 250.",
              },
              {
                id: "B",
                text: "X < Y",
                isCorrect: true,
              },
              {
                id: "C",
                text: "X = Y",
                isCorrect: false,
                trapReason: "Keliru jika membulatkan 16 2/3% ke atas sehingga mendapat 250.",
              },
              {
                id: "D",
                text: "2X = Y",
                isCorrect: false,
                trapReason: "Nilai 2X = 480, jauh berbeda dari Y = 250.",
              },
              {
                id: "E",
                text: "Hubungan X dan Y tidak dapat ditentukan",
                isCorrect: false,
                trapReason: "Kedua kuantitas bernilai konstanta pasti (240 dan 250).",
              },
            ],
            steps: [
              "Ubah ke pecahan: `37,5% = 3/8`, `16 2/3% = 1/6`, `62,5% = 5/8`, `12,5% = 1/8`.",
              "Hitung `X = (3/8 x 480) + (1/6 x 360) = (3 x 60) + 60 = 240`.",
              "Hitung `Y = (5/8 x 320) + (1/8 x 400) = (5 x 40) + 50 = 250`. Karena `240 < 250` → `X < Y` (`Opsi B`).",
            ],
            answer: "`Opsi B` (X < Y, karena 240 < 250)",
            shortcutNote:
              "Begitu lihat `37,5%`, `62,5%`, `12,5%`, `16 2/3%`, ubah jadi `/8` & `/6` tanpa menulis angka desimal koma sama sekali!",
          },
        ],
        commonPitfall:
          "Tertukar konversi `37,5%` (`3/8`) dengan `33,3%` (`1/3`) atau membulatkan `16 2/3%` menjadi `0,17`.",
      },
      {
        stepNumber: "02",
        title: "Eliminasi Parameter Bebas pada Rata-Rata Berparameter (#44)",
        explanation:
          "Soal `#44` memasang jebakan psikologis klasik: **`n` adalah sembarang bilangan real** (bisa positif, nol, negatif, atau pecahan), lalu membandingkan rata-rata `(5n, 3n, 14)` dengan `(2n, 6n, 17)`. Banyak peserta langsung terkecoh memilih Opsi E (*tidak dapat ditentukan*) hanya karena `n` boleh negatif! Padahal bila dihitung selisihnya, koefisien `n` pada `X` (`5n + 3n = 8n`) dan `Y` (`2n + 6n = 8n`) **sama persis**, sehingga `Y - X = (8n + 17 - 8n - 14) / 3 = +1 > 0` untuk **SETIAP** nilai `n` real!",
        diagram: {
          kind: "weighted-mean",
          title: "Keseimbangan Rata-Rata: Mencoret Variabel Sama pada X & Y",
          caption:
            "Bandingkan jumlah elemen pembilang saat penyebut sama (sama-sama 3 data): karena 8n pada X dan Y identik, cukup bandingkan 14 vs 17.",
        },
        formula:
          "`X = (8n + 14) / 3` vs `Y = (8n + 17) / 3` | Selisih Invarian: `Y - X = 3 / 3 = +1 > 0` (Berlaku untuk semua `n ∈ ℝ`)",
        contrastive: {
          incorrectApproach:
            "Langsung memilih `Hubungan tidak dapat ditentukan` setiap kali soal menyebut `n sembarang bilangan real` atau menaksir hanya dari perbandingan koefisien awal `5n vs 2n`.",
          correctApproach:
            "Selalu jumlahkan suku bervariabel di setiap kelompok rata-rata: `(5n + 3n) = 8n` vs `(2n + 6n) = 8n`. Begitu total koefisien variabel identik, selisihnya murni konstanta (`17 > 14`) sehingga `X < Y` mutlak!",
          reason:
            "Soal perbandingan X-Y baru `'tidak dapat ditentukan'` bila koefisien `n` di `Y - X` **tidak nol** (misal `2n + 3 > 0`, tanda bergantung pada `n`).",
        },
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
                trapReason: "Terbalik: pembilang 8n+14 selalu lebih kecil 3 satuan dibanding 8n+17.",
              },
              {
                id: "B",
                text: "X < Y",
                isCorrect: true,
              },
              {
                id: "C",
                text: "X = Y",
                isCorrect: false,
                trapReason: "Tidak pernah sama karena Y - X = 1 selalu berlaku bagi seluruh bilangan real n.",
              },
              {
                id: "D",
                text: "X + Y = 31",
                isCorrect: false,
                trapReason: "Hanya terjadi pada satu nilai khusus n; soal menanya hubungan umum untuk sembarang real n.",
              },
              {
                id: "E",
                text: "Hubungan X dan Y tidak dapat ditentukan",
                isCorrect: false,
                trapReason: "Jebakan umum bila lupa menyederhanakan 5n + 3n = 8n = 2n + 6n.",
              },
            ],
            steps: [
              "Hitung jumlah masing-masing 3 angka (penyebut rata-rata sama-sama `3`, boleh diabaikan saat membandingkan!): `5n + 3n + 14 = 8n + 14` dan `2n + 6n + 17 = 8n + 17`.",
              "Coret `8n` dari kedua sisi (berlaku untuk `n` positif, nol, maupun negatif!).",
              "Tersisa `14` vs `17` → `14 < 17`, sehingga pasti `X < Y` (`Opsi B`).",
            ],
            answer: "`Opsi B` (X < Y)",
            shortcutNote:
              "Sama-sama rata-rata 3 bilangan? Coret pembagi `3`, coret `8n` sama rata di kanan-kiri → tinggal bandingkan `14 < 17` dalam 10 detik!",
          },
        ],
        commonPitfall:
          "Tergoda memilih `Opsi E` atau mencoba-coba angka `n = -10` lalu salah mengurangkan bilangan negatif (`-80 + 14 = -66 < -63 = -80 + 17`, tetap `-66 < -63`!).",
      },
      {
        stepNumber: "03",
        title: "Membandingkan 3 Variabel Bentuk Akar Tanpa Desimal (#46)",
        explanation:
          "Soal `#46` menguji format **Perbandingan Kuantitatif 3 Variabel (`P, Q, R`)**: `P = akar(18) + akar(8)`, `Q = akar(50)`, `R = akar(26) + 2`. Kesalahan lamban adalah menaksir `akar(18) ≈ 4,2`, `akar(8) ≈ 2,8`, `akar(26) ≈ 5,1`. Cara aljabar eksak hanya butuh dua trik: (1) samakan ke akar sejenis (`akar(18) = 3 akar(2)`, `akar(8) = 2 akar(2)`, sehingga `P = 5 akar(2) = akar(50) = Q`!), dan (2) kuadratkan dua bilangan positif `Q^2 = 50` vs `R^2 = (akar(26) + 2)^2 = 30 + 4 akar(26)`. Karena `akar(26) > akar(25) = 5`, maka `4 akar(26) > 20`, akibatnya `R^2 > 50 = Q^2` (`P = Q < R`)!",
        diagram: {
          kind: "quantitative-3var-scale",
          title: "Timbangan 3 Variabel (P, Q, R): Akar Sejenis & Uji Kuadrat",
          caption:
            "Pindahkan mode untuk melihat kesetaraan eksak P = Q (5 akar 2) dan bukti ketaksamaan mutlak R > Q melalui uji batas kuadrat.",
        },
        formula:
          "Akar Sejenis: `P = 3 akar(2) + 2 akar(2) = 5 akar(2) = akar(50) = Q` | Uji Kuadrat Positif: `R = akar(26) + 2 > 5 + 2 = 7` (`Q = akar(50) < 7,08` vs `R > 7,09`) → `R^2 > 50 = Q^2`",
        contrastive: {
          incorrectApproach:
            "Menjumlahkan isi di dalam akar (`akar(18) + akar(8) = akar(26)`) sehingga keliru mengira `P < Q`, atau menaksir `akar(26) + 2 ≈ 5 + 2 = 7` lalu menyangka `Q = akar(50) ≈ 7,07 > R`!",
          correctApproach:
            "Ingat hukum emas aljabar: **`akar(a) + akar(b) != akar(a + b)`**! Sederhanakan faktor kuadrat (`9x2`, `4x2`, `25x2`) dan gunakan **uji kuadrat `R^2` vs `Q^2`** untuk menghindari galat pembulatan.",
          reason:
            "Perbedaan antara `Q = akar(50) ≈ 7,071` dan `R = akar(26) + 2 ≈ 7,099` sangat tipis (`0,028`) sehingga taksiran satu desimal berisiko menyesatkan!",
        },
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
                trapReason: "Keliru jika menaksir akar(26) menjadi tepat 5 sehingga R seolah = 7 < 7,07.",
              },
              {
                id: "B",
                text: "P < Q < R",
                isCorrect: false,
                trapReason: "Terjadi jika lupa bahwa 3 akar(2) + 2 akar(2) tepat bernilai akar(50).",
              },
              {
                id: "C",
                text: "P = Q = R",
                isCorrect: false,
                trapReason: "P dan Q sama persis akar(50), tetapi R^2 = 30 + 4 akar(26) > 50.",
              },
              {
                id: "D",
                text: "Q < P < R",
                isCorrect: false,
                trapReason: "Salah mereduksi P menjadi lebih besar daripada 5 akar(2).",
              },
              {
                id: "E",
                text: "P = Q < R",
                isCorrect: true,
              },
            ],
            steps: [
              "Sederhanakan `P`: `akar(18) + akar(8) = 3 akar(2) + 2 akar(2) = 5 akar(2) = akar(25 x 2) = akar(50) = Q` → **`P = Q`** (coret B & D).",
              "Bandingkan `Q` vs `R` dengan menguadratkan kedua nilai positif: `Q^2 = 50` vs `R^2 = 26 + 4 + 4 akar(26) = 30 + 4 akar(26)`.",
              "Karena `akar(26) > 5`, pasti `4 akar(26) > 20`, sehingga `R^2 > 30 + 20 = 50 = Q^2` → `R > Q`, maka `P = Q < R` (`Opsi E`).",
            ],
            answer: "`Opsi E` (P = Q < R)",
            shortcutNote:
              "`akar(18) + akar(8)` langsung `5 akar(2) = akar(50) = Q`. Untuk `R vs Q`, uji kuadrat `30 + 4 akar(26) > 30 + 4(5) = 50` → anti-salah desimal!",
          },
        ],
        commonPitfall:
          "Menaksir `akar(26) ≈ 5` sehingga mengira `R ≈ 7 < akar(50) ≈ 7,07` dan memilih `Opsi A`. Selisih `7,099` vs `7,071` hanya aman dibuktikan lewat kuadrat eksak.",
      },
      {
        stepNumber: "04",
        title: "Uji Kecukupan Data 2 Pernyataan & Jebakan Identitas (#48)",
        explanation:
          "Soal `#48` membawa format klasik SKD terbaru: menilai apakah pernyataan `(1)` dan `(2)` cukup untuk menjawab `'Apakah bilangan bulat n merupakan bilangan genap?'`. Pada `(1)`: `3n + 5 = ganjil` → karena `5` ganjil, `3n` wajib genap, dan karena `3` ganjil, **`n` PASTI genap** (`Pernyataan 1 CUKUP` → jawab pasti 'Ya'). Sebaliknya pada `(2)`: **`n^2 + n = n(n + 1)`** adalah hasil kali dua bilangan bulat berurutan yang **SELALU GENAP untuk SETIAP `n`**, baik `n = 2` (genap) maupun `n = 3` (ganjil)! Karena tidak bisa memastikan genap atau ganjil, `(2) TIDAK CUKUP`.",
        formula:
          "Pernyataan `(1)`: `3n + 5 = ganjil ⇒ n = genap (CUKUP)` | Pernyataan `(2)`: `n^2 + n = n(n + 1)` Selalu Genap (`n=2` & `n=3` Lolos → `TIDAK CUKUP`)",
        contrastive: {
          incorrectApproach:
            "Melihat `'n^2 + n adalah bilangan genap'` lalu terburu-buru mengira `n` pasti genap (`genap^2 + genap = genap`) tanpa mencoba contoh penyangkal bilangan ganjil `n = 3` (`9 + 3 = 12`, juga genap!).",
          correctApproach:
            "Untuk setiap soal **Kecukupan Data Ya/Tidak**, wajib menguji **satu nilai Ya (`n=2`) dan satu nilai Tidak (`n=3`)** ke dalam masing-masing pernyataan secara terpisah!",
          reason:
            "Identitas aljabar seperti `n^2 + n = n(n + 1)` atau `(ganjil)^2 + ganjil = genap` adalah jebakan universal yang selalu lolos untuk dua paritas sekaligus.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #48",
            timeTargetSec: 35,
            problem:
              "Apakah bilangan bulat n merupakan bilangan genap?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) 3n + 5 adalah bilangan ganjil.\n(2) n^2 + n adalah bilangan genap.",
            options: [
              {
                id: "A",
                text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
                isCorrect: true,
              },
              {
                id: "B",
                text: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
                isCorrect: false,
                trapReason: "Terbalik total: (2) berlaku bagi ganjil maupun genap, sedangkan (1) memastikan n genap.",
              },
              {
                id: "C",
                text: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
                isCorrect: false,
                trapReason: "Tidak perlu digabung karena (1) SAJA sudah cukup memastikan n genap.",
              },
              {
                id: "D",
                text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA juga sudah cukup.",
                isCorrect: false,
                trapReason: "Jebakan umum bila lupa mencoba n = 3 (ganjil) pada n^2 + n → 9 + 3 = 12 (genap!).",
              },
              {
                id: "E",
                text: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan yang diberikan.",
                isCorrect: false,
                trapReason: "Pernyataan (1) jelas cukup memberi kepastian tunggal: Ya, n bilangan genap.",
              },
            ],
            steps: [
              "Uji `(1)` saja: `3n + 5 = ganjil` → karena `5` ganjil, `3n` harus `genap` → karena `3` ganjil, `n` wajib `genap` → `(1) SAJA CUKUP`!",
              "Uji `(2)` saja lewat dua angka uji: coba `n = 2` (`2^2 + 2 = 6` genap) dan coba `n = 3` (`3^2 + 3 = 12` genap juga!).",
              "Karena `(2)` gagal membedakan genap vs ganjil → `(2) SAJA TIDAK CUKUP` → kunci `Opsi A`.",
            ],
            answer: "`Opsi A` (Pernyataan 1 SAJA cukup, pernyataan 2 SAJA tidak cukup)",
            shortcutNote:
              "`n^2 + n = n(n + 1)` selalu genap untuk semua bulat `n` → tidak memberi informasi apa pun tentang paritas `n`!",
          },
        ],
        commonPitfall:
          "Berhenti menguji pernyataan `(2)` setelah mencoba `n = 2` dan melihat hasilnya benar `6`. Dalam Kecukupan Data, tujuan pengujian adalah mencari **contoh penyangkal (`n = 3`)** yang membuktikan jawabannya masih bisa Ya maupun Tidak.",
      },
    ],
    strategyLadder: {
      basicLabel: "Basic (Konversi Pecahan & Rata-Rata)",
      basic: "Ganti persen perdelapan/perenam ke pecahan biasa dan tulis jumlah pembilang bervariabel sebelum menilai X vs Y.",
      standardLabel: "Standard (Kuadrat & Angka Penyangkal)",
      standard: "Bandingkan akar dengan kuadrat nilai positif, dan tes `n = 2` (genap) serta `n = 3` (ganjil) di Kecukupan Data.",
      shortcutLabel: "Shortcut (< 25 Detik)",
      shortcut: "Coret koefisien `8n` sama rata; `akar(18)+akar(8) = 5 akar(2)`; dan `n^2 + n = n(n + 1)` langsung coret sebagai identitas selalu genap!",
      analysis: "Ketajaman mendeteksi konstanta penjelas & kuadrat eksak menghilangkan ketergantungan pada taksiran desimal tipis.",
    },
    decisionTree: [
      {
        step: "Tahap 1 · Audit Variabel & Akar",
        question: "Apakah soal X vs Y memuat parameter n atau bentuk akar?",
        branches: [
          {
            condition: "Terdapat parameter bebas n pada X dan Y",
            outcome: "Hitung `Y - X` Terlebih Dahulu",
            rule: "Jika koefisien n saling meniadakan (`8n - 8n = 0`), hubungannya PASTI ditentukan oleh sisa konstanta!",
          },
          {
            condition: "Terdapat bentuk akar berjumlah (`P, Q, R`)",
            outcome: "Sederhanakan Akar Sejenis + Uji Kuadrat",
            rule: "Hindari taksiran satu desimal ketika dua akar positif hanya berjarak kurang dari 0,05.",
          },
        ],
      },
      {
        step: "Tahap 2 · Uji Kecukupan Data",
        question: "Kapan pernyataan (1) atau (2) dinyatakan CUKUP pada pertanyaan Ya/Tidak?",
        branches: [
          {
            condition: "Memberi jawaban tunggal pasti ('Selalu Ya' atau 'Selalu Tidak')",
            outcome: "CUKUP",
            rule: "Contoh: `3n + 5 ganjil` hanya mungkin bila `n` genap ('Selalu Ya' → CUKUP).",
          },
          {
            condition: "Berlaku untuk contoh Ya (n=2) sekaligus contoh Tidak (n=3)",
            outcome: "TIDAK CUKUP",
            rule: "Contoh: `n(n + 1)` genap untuk setiap bilangan bulat sehingga tidak menentukan paritas n.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Pecahan perdelapan, X vs Y, 3 variabel P-Q-R, dan Kecukupan Data (#43-#48) merupakan inti pemisah nilai TIU di atas 120.",
      bumnApplication:
        "Format Kecukupan Data (`Pernyataan 1 & 2`) dan X vs Y langsung dipakai di TKD BUMN serta TPA Bank Indonesia.",
      lpdpScoringImpact:
        "Penguasaan cepat soal Kecukupan Data dan akar kuadrat menghemat 3-4 menit di TBS Penalaran Kuantitatif.",
    },
    questions: [
      {
        id: "m34-q1",
        difficulty: "Dasar",
        question:
          "Dengan konversi pecahan istimewa, nilai eksak dari `(37,5% dari 160) + (16 2/3% dari 120)` adalah ...",
        options: ["80", "72", "84", "60"],
        correctAnswer: "80",
        ruleReference: "Pecahan Istimewa: 37,5% = 3/8 & 16 2/3% = 1/6",
        explanation:
          "(3/8 x 160) + (1/6 x 120) = 60 + 20 = 80, dihitung bulat tanpa perkalian desimal.",
      },
      {
        id: "m34-q2",
        difficulty: "Menengah",
        question:
          "Untuk sembarang bilangan real `a`, jika `X` adalah rata-rata dari `4a, 2a, 10` dan `Y` adalah rata-rata dari `a, 5a, 16`, hubungan pasti keduanya adalah ...",
        options: ["X < Y", "X > Y", "X = Y", "Hubungan tidak dapat ditentukan"],
        correctAnswer: "X < Y",
        ruleReference: "Eliminasi Koefisien Identik pada Perbandingan X vs Y",
        explanation:
          "X = (6a + 10)/3 dan Y = (6a + 16)/3. Karena koefisien 6a identik, selisih Y - X = (16 - 10)/3 = 2 > 0 untuk seluruh real a.",
      },
      {
        id: "m34-q3",
        difficulty: "Menengah",
        question:
          "Dengan uji kuadrat bilangan positif `A = akar(29) + 1` dan `B = akar(40)`, manakah hubungan yang tepat?",
        options: ["A > B (A^2 = 30 + 2 akar(29) > 40)", "A < B (karena 5 + 1 = 6 < 6,3)", "A = B", "Tidak dapat ditentukan"],
        correctAnswer: "A > B (A^2 = 30 + 2 akar(29) > 40)",
        ruleReference: "Uji Kuadrat Bilangan Positif (Anti-Galat Taksiran)",
        explanation:
          "A^2 = 29 + 1 + 2 akar(29) = 30 + 2 akar(29). Karena akar(29) > 5, maka 2 akar(29) > 10 sehingga A^2 > 40 = B^2 (A > B).",
      },
      {
        id: "m34-q4",
        difficulty: "Lanjutan",
        question:
          "Pertanyaan: Apakah bulat `n` genap? `(1) 3n + 5 ganjil`, `(2) n^2 + n genap`. Kesimpulan Kecukupan Data yang sah adalah ...",
        options: [
          "Pernyataan (1) SAJA cukup, tetapi (2) SAJA tidak cukup",
          "Pernyataan (2) SAJA cukup, tetapi (1) SAJA tidak cukup",
          "Keduanya bersama-sama cukup, tetapi satu saja tidak cukup",
          "Pernyataan (1) dan (2) masing-masing sudah cukup",
        ],
        correctAnswer: "Pernyataan (1) SAJA cukup, tetapi (2) SAJA tidak cukup",
        ruleReference: "Audit Identitas & Contoh Penyangkal Kecukupan Data",
        explanation:
          "Dari (1), 3n harus genap sehingga n pasti genap (CUKUP). Sebaliknya n(n+1) genap bagi n = 2 dan n = 3 sehingga (2) TIDAK CUKUP.",
      },
      {
        id: "m34-q5",
        difficulty: "Dasar",
        question:
          "Hasil penyederhanaan bentuk akar `akar(18) + akar(8)` yang tepat menjadi satu suku akar adalah ...",
        options: ["akar(50) (atau 5 akar(2))", "akar(26)", "2 akar(10)", "6 akar(2)"],
        correctAnswer: "akar(50) (atau 5 akar(2))",
        ruleReference: "Penjumlahan Bentuk Akar Sejenis",
        explanation:
          "akar(18) + akar(8) = 3 akar(2) + 2 akar(2) = 5 akar(2) = akar(25 x 2) = akar(50).",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m34-err1",
        flawLocation: "Menjumlahkan Isi di Dalam Tanda Akar (#46)",
        flawedWork:
          "Menulis `akar(18) + akar(8) = akar(26)` lalu menyimpulkan P < R hanya dari selisih +2.",
        correctedWork:
          "Ubah masing-masing ke akar sejenis: `3 akar(2) + 2 akar(2) = 5 akar(2) = akar(50) = Q`, lalu buktikan R^2 > Q^2 lewat kuadrat.",
        reason: "Penjumlahan dua akar berbeda tidak pernah boleh menggabungkan angka di dalam tanda akar.",
      },
      {
        id: "m34-err2",
        flawLocation: "Lupa Menguji Contoh Ganjil di Pernyataan (2) (#48)",
        flawedWork:
          "Menyimpulkan `n^2 + n genap` membuktikan n genap setelah menguji `n = 2` (2^2 + 2 = 6).",
        correctedWork:
          "Selalu uji contoh penyangkal paritas berlawanan `n = 3`: `3^2 + 3 = 12` (genap juga!), sehingga pernyataan (2) TIDAK CUKUP.",
        reason: "Perkalian dua bilangan bulat berurutan `n(n+1)` selalu mengandung satu faktor genap untuk semua n bulat.",
      },
    ],
  },
];
