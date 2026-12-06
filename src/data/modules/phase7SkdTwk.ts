import type { LearningModule } from "../../types/modules";

export const PHASE7_MODULES: LearningModule[] = [
  {
    id: "mod-25-skd-twk-nasionalisme",
    moduleNumber: 25,
    phaseNumber: 7,
    phaseName: "Fase 7: Bedah Tryout SKD TWK (Paket 1 · 30 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 6 Soal TWK",
    tone: "c-crimson",
    title: "TWK · Nasionalisme & Pengamalan Pancasila",
    subtitle:
      "Bedah 6 soal Paket 1: Kompromi Piagam Jakarta, kedaulatan pulau terluar, batas pembubaran ormas, kemanusiaan lintas batas, fungsi sosial hak milik, dan rekonsiliasi pasca-pilkada.",
    levelBadge: "Fase 7 · Bedah TWK #1-6",
    estimatedMinutes: 20,
    linkedExerciseType: "National Foundation",
    tags: [
      "skd",
      "bedah paket 1",
      "twk",
      "nasionalisme",
      "pancasila",
      "sila 1-5",
      "piagam jakarta",
    ],
    mentalModelIntro:
      "Pada Tryout SKD Paket 1 (Soal #1 sampai #6), panel soal TWK Nasionalisme dan Pancasila tidak menguji hafalan tanggal atau bunyi pasal mentah. Seluruhnya hadir dalam studi kasus nyata: kompromi para perumus pada 18 Agustus 1945, pembangunan pulau terluar, batas pembubaran ormas oleh aparat daerah, bantuan medis ke negara bersengketa dagang, kewajiban pemilik lahan menjaga akses mata air desa, hingga sikap imparsial ASN seusai pilkada tipis.\n\nPola kunci agar tidak terkecoh antar-sila adalah mengunci **objek utama tindakan dan batas konstitusionalnya**. Begitu soal menyorot persatuan di atas golongan atau kesatuan ruang NKRI, jawabannya mengarah ke `Sila 3` dan `Wawasan Nusantara`. Saat yang dibela adalah nyawa dan martabat manusia tanpa batas negara, itu `Sila 2`. Ketika hak milik pribadi dibatasi kepentingan umum, itu fungsi sosial `Sila 5`. Dan saat aparat berhadapan dengan kebebasan berserikat warga, koridor negara hukum (`Pasal 28E jo. Pasal 28J`) melarang tindakan sepihak tanpa pembuktian hukum.",
    goldenRules: [
      "Kunci selalu **objek tindakan utama** di narasi: keutuhan bangsa dan ruang wilayah → `Sila 3` atau `Wawasan Nusantara`; martabat manusia lintas batas → `Sila 2`; keseimbangan hak pribadi dan kepentingan umum → `Sila 5`.",
      "Nasionalisme Indonesia berwatak **inklusif**: menjaga keutuhan negara dan memulihkan layanan setara tanpa membalas dendam politik, menolak `chauvinisme` maupun `primordialisme`.",
      "Dalam negara hukum demokratis (`Pasal 1 ayat 3 jo. Pasal 28E ayat 3 UUD 1945`), pembubaran organisasi tidak boleh lewat surat camat atau aparat lokal sepihak, melainkan proses hukum berjenjang.",
      "Hak milik sah bukan hak mutlak liberal: `Sila 5` dan `Pasal 33 UUD 1945` melekatkan **fungsi sosial hak milik** agar usaha pribadi tetap merawat ruang hidup warga sekitar.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Bedah Kompromi Kebangsaan & Wawasan Nusantara (#1 & #2)",
        explanation:
          "Dua soal pembuka Paket 1 memotret sisi historis dan sisi spasial dari `Persatuan Indonesia` (`Sila 3`). Soal `#1` menyorot keputusan kenegarawanan 18 Agustus 1945 yang mengubah tujuh kata Piagam Jakarta demi menjaga keutuhan negara dari ancaman perpecahan kawasan timur. Soal `#2` memindahkan prinsip keutuhan itu ke geografi kepulauan modern: pelabuhan perintis, pengawasan laut, dan sentra ikan di pulau terluar memaknai laut sebagai penghubung (bukan pemisah) dalam konsepsi **Wawasan Nusantara** (Deklarasi Djuanda 1957 jo. UNCLOS 1982).",
        diagram: {
          kind: "pancasila-pillars",
          title: "Peta Pengamalan Sila 1-5 & Nasionalisme Inklusif Paket 1",
          caption:
            "Gunakan pemetaan pilar Sila 1-5 untuk memisahkan ranah persatuan bangsa (Sila 3), kemanusiaan universal (Sila 2), dan keadilan distributif atau fungsi sosial hak milik (Sila 5).",
        },
        formula:
          "Kompromi 18 Agt 1945: `Keutuhan NKRI > Aspirasi Golongan` | Pulau Terluar & Laut Penghubung: `Wawasan Nusantara` (Deklarasi Djuanda 1957)",
        contrastive: {
          incorrectApproach:
            "Melihat kata 'wilayah timur' di Soal #1 lalu mengiranya soal pemerataan ekonomi (Sila 5), atau melihat 'nelayan' di Soal #2 lalu memilih otonomi darat atau swasembada beras.",
          correctApproach:
            "Tanyakan inti masalahnya: di Soal #1 tokoh merundingkan rumusan pembukaan agar negara tetap utuh (`Persatuan inklusif`), sedangkan di Soal #2 perairan antarpulau dijadikan jalur penghubung utama kesatuan bangsa (`Wawasan Nusantara`).",
          reason:
            "Pengecoh TWK sering meminjam istilah sah negara seperti bela negara, otonomi daerah, atau politik bebas aktif agar tampak benar secara umum meski meleset dari fokus spesifik skenario.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #1",
            timeTargetSec: 45,
            problem:
              "Pada pagi 18 Agustus 1945 menjelang sidang pengesahan hukum dasar negara, sejumlah tokoh perumus berunding cepat menanggapi aspirasi wakil kawasan timur atas tujuh kata dalam rancangan pembukaan. Mereka akhirnya menyepakati rumusan baru yang diterima seluruh unsur bangsa sehingga negara merdeka tetap utuh. Sikap kenegarawanan para perumus dalam peristiwa sejarah tersebut paling tepat mencerminkan prinsip ...",
            options: [
              {
                id: "A",
                text: "Semangat bela negara yang menuntut kesiapsiagaan warga mempertahankan kemerdekaan dari ancaman luar",
                isCorrect: false,
                trapReason: "Pengecoh konteks: tidak ada ancaman militer luar, melainkan konsensus politik internal 18 Agustus 1945.",
              },
              {
                id: "B",
                text: "Keadilan sosial distributif yang mengutamakan pemerataan hasil pembangunan bagi seluruh wilayah timur",
                isCorrect: false,
                trapReason: "Jebakan kata 'timur': konteksnya aspirasi konstitusional pembukaan UUD, bukan distribusi anggaran pembangunan.",
              },
              {
                id: "C",
                text: "Integritas keteladanan yang menegakkan konsistensi ucapan dengan tindakan dalam jabatan pemerintahan",
                isCorrect: false,
                trapReason: "Terlalu sempit pada etika individu pejabat publik, belum menangkap kompromi persatuan nasional.",
              },
              {
                id: "D",
                text: "Persatuan kebangsaan inklusif yang mengutamakan keutuhan negara di atas aspirasi kelompok tertentu",
                isCorrect: true,
              },
              {
                id: "E",
                text: "Kemanusiaan beradab yang menjamin pemulihan hak korban konflik sosial berdasarkan hukum internasional",
                isCorrect: false,
                trapReason: "Bukan peristiwa konflik kekerasan atau hukum internasional (Sila 2), melainkan musyawarah keutuhan NKRI.",
              },
            ],
            steps: [
              "Tangkap penanda waktu dan peristiwa: 18 Agustus 1945 + tujuh kata rancangan pembukaan (Piagam Jakarta menjadi Ketuhanan Yang Maha Esa).",
              "Amati akibat utama tindakan: rumusan baru diterima seluruh unsur bangsa sehingga negara merdeka tetap utuh.",
              "Cocokkan prinsipnya: menempatkan keutuhan NKRI di atas aspirasi golongan tertentu = persatuan kebangsaan inklusif (`Opsi D`).",
            ],
            answer: "`Opsi D` (Persatuan kebangsaan inklusif mengutamakan keutuhan negara)",
            shortcutNote:
              "Kata kunci '18 Agustus 1945 + tujuh kata + negara tetap utuh' selalu mengunci jawaban persatuan kebangsaan inklusif (`Sila 3`).",
          },
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #2",
            timeTargetSec: 45,
            problem:
              "Negara membangun pelabuhan perintis, stasiun pemantau laut, dan sentra pengolahan ikan di gugusan pulau terluar yang berbatasan langsung dengan negara tetangga. Langkah ini diarahkan agar warga pesisir tetap berdaya secara ekonomi sekaligus menjadikan perairan antarpulau sebagai jalur penghubung utama. Kebijakan pembangunan kawasan maritim tersebut paling tepat mengaktualisasikan gagasan strategis ...",
            options: [
              {
                id: "A",
                text: "Otonomi daerah asimetris yang memberi keleluasaan fiskal khusus bagi pemerintah kabupaten wilayah darat",
                isCorrect: false,
                trapReason: "Bertentangan dengan fokus pulau terluar dan perairan penghubung (malah menyebut wilayah darat).",
              },
              {
                id: "B",
                text: "Diplomasi bebas aktif yang membangun kemitraan perdagangan strategis bersama negara di kawasan regional",
                isCorrect: false,
                trapReason: "Fokus soal adalah pembangunan ruang maritim domestik di pulau terluar, bukan diplomasi dagang luar negeri.",
              },
              {
                id: "C",
                text: "Ketahanan pangan lokal yang memprioritaskan swasembada beras dan komoditas agraria di daerah pedalaman",
                isCorrect: false,
                trapReason: "Agraria pedalaman bertolak belakang dengan konteks pelabuhan dan gugusan pulau terluar.",
              },
              {
                id: "D",
                text: "Demokrasi ekonomi kerakyatan yang memperluas akses permodalan koperasi simpan pinjam bagi warga kota",
                isCorrect: false,
                trapReason: "Koperasi warga kota meleset dari sasaran pesisir perbatasan dan konektivitas laut.",
              },
              {
                id: "E",
                text: "Wawasan Nusantara yang memandang perairan antarpulau sebagai pemersatu ruang politik dan ekonomi nasional",
                isCorrect: true,
              },
            ],
            steps: [
              "Identifikasi kata kunci spasial: pulau terluar + perairan antarpulau sebagai jalur penghubung utama.",
              "Ingat doktrin Deklarasi Djuanda 1957 (diakui UNCLOS 1982): laut bukan pemisah antarpulau, melainkan perekat satu kesatuan wilayah.",
              "Coret opsi darat (A), regional (B), pedalaman (C), dan kota (D) → kunci `Opsi E` (Wawasan Nusantara).",
            ],
            answer: "`Opsi E` (Wawasan Nusantara memandang perairan antarpulau sebagai pemersatu)",
            shortcutNote:
              "Frasa 'pulau terluar + laut/perairan sebagai penghubung' langsung merujuk Wawasan Nusantara tanpa perlu membaca ulang seluruh opsi.",
          },
        ],
        commonPitfall:
          "Tertukar antara `Bela Negara` dan `Persatuan/Wawasan Nusantara`. Bela Negara menekankan kesiapsiagaan/pengabdian warga menjaga kedaulatan dari ancaman, sedangkan kompromi Piagam Jakarta (#1) dan doktrin laut penghubung (#2) menguji konsep persatuan serta kesatuan wilayah NKRI.",
      },
      {
        stepNumber: "02",
        title: "Koridor Negara Hukum & Kemanusiaan Lintas Batas (#3 & #4)",
        explanation:
          "Soal `#3` dan `#4` Paket 1 menguji ketegasan batas hak warga negara dan batas kemanusiaan universal. Pada Soal `#3`, kebebasan berserikat dilindungi `Pasal 28E ayat (3) UUD 1945`; pembatasannya hanya sah lewat **proses hukum objektif dan pembuktian pengadilan** (`Pasal 1 ayat 3` Negara Hukum), bukan surat sepihak camat atau pembekuan sebelum putusan hukum. Sementara pada Soal `#4`, pengiriman tim medis ke negara tetangga saat terjadi sengketa tarif dagang membuktikan `Sila 2` (martabat manusia universal di atas sekat bilateral).",
        formula:
          "Pembatasan Berserikat: `Teguran + Pembuktian Pengadilan` (Pasal 28E & 1(3)) | Solidaritas Bencana Lintas Negara: `Sila 2 Universal`",
        contrastive: {
          incorrectApproach:
            "Menganggap aparat kecamatan boleh langsung menyegel atau membekukan keuangan ormas demi ketertiban cepat, atau mengira bantuan medis ke negara tetangga termasuk Sila 4 karena membahas sengketa dagang.",
          correctApproach:
            "Dalam negara hukum, hak konstitusional hanya dapat dibatasi melalui mekanisme berjenjang dan pembuktian sah (`#3`). Adapun aksi kemanusiaan lintas negara menilai nyawa manusia setara meski kedua negara berselisih dagang (`#4`).",
          reason:
            "Opsi represif cepat sering dibungkus kata 'ketertiban umum' untuk menguji kesadaran peserta terhadap prinsip `due process of law`.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #3",
            timeTargetSec: 45,
            problem:
              "Sebuah organisasi kemasyarakatan dituding menyebarkan ajaran yang bertentangan dengan dasar negara dalam kegiatan internalnya. Sebagian aparatur daerah menuntut pembubaran seketika lewat surat camat demi menjaga ketertiban wilayah. Jika merujuk prinsip negara hukum demokratis dalam UUD NRI Tahun 1945, sikap aparat yang paling tepat terhadap kebebasan berserikat warga adalah ...",
            options: [
              {
                id: "A",
                text: "Membekukan aktivitas keuangan pimpinan perkumpulan daerah sebelum pemeriksaan pengadilan berjalan tuntas",
                isCorrect: false,
                trapReason: "Sanksi pembekuan sebelum putusan atau pemeriksaan sah melanggar asas praduga hukum.",
              },
              {
                id: "B",
                text: "Menempuh mekanisme teguran administratif dan pembuktian hukum yang adil sesuai ketentuan peraturan berlaku",
                isCorrect: true,
              },
              {
                id: "C",
                text: "Menetapkan pembubaran perkumpulan melalui keputusan aparat ketertiban umum guna mencegah gejolak warga",
                isCorrect: false,
                trapReason: "Aparat ketertiban lokal tidak berwenang membubarkan ormas secara sepihak tanpa proses hukum.",
              },
              {
                id: "D",
                text: "Membatasi pendirian organisasi kemasyarakatan baru di kecamatan selama masa persiapan pemilihan daerah",
                isCorrect: false,
                trapReason: "Pelarangan massal organisasi baru merampas hak konstitusional warga yang tidak bersalah.",
              },
              {
                id: "E",
                text: "Menyerahkan kewenangan penyegelan sekretariat organisasi kepada forum warga setempat secara terukur",
                isCorrect: false,
                trapReason: "Main hakim sendiri oleh forum warga dilarang dalam konsep negara hukum (`rechtstaat`).",
              },
            ],
            steps: [
              "Deteksi konflik nilai: tudingan pelanggaran dasar negara vs tuntutan pembubaran seketika lewat surat camat.",
              "Ingat `Pasal 1 ayat (3)` dan `Pasal 28E ayat (3) UUD 1945`: pembatasan kebebasan berserikat harus berbasis prosedur hukum resmi.",
              "Pilih satu-satunya opsi yang menjamin tahapan teguran administratif dan pembuktian hukum adil (`Opsi B`).",
            ],
            answer: "`Opsi B` (Teguran administratif & pembuktian hukum yang adil sesuai aturan)",
            shortcutNote:
              "Setiap skenario 'dituding → mau dibubarkan cepat aparat lokal' hampir selalu dimenangkan opsi yang memuat `prosedur hukum dan pembuktian adil`.",
          },
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #4",
            timeTargetSec: 45,
            problem:
              "Sekelompok relawan medis dan organisasi kemasyarakatan Indonesia mengirim bantuan obat-obatan serta dapur umum bagi korban gempa bumi di negara tetangga. Pengiriman itu tetap dilaksanakan secara tulus meskipun kedua negara saat itu sedang menghadapi perselisihan tarif dagang di forum perdagangan. Prinsip dasar negara yang paling spesifik mendasari solidaritas lintas batas tersebut adalah ...",
            options: [
              {
                id: "A",
                text: "Penghayatan nilai ketuhanan yang mendorong toleransi dan kerja sama kerukunan antarumat beragama",
                isCorrect: false,
                trapReason: "Merujuk Sila 1 (toleransi beragama), padahal pemicunya bencana gempa lintas negara.",
              },
              {
                id: "B",
                text: "Penghormatan derajat manusia universal yang melampaui batas negara dan perselisihan dagang bilateral",
                isCorrect: true,
              },
              {
                id: "C",
                text: "Penguatan semangat persatuan nasional dalam merawat keutuhan wilayah serta identitas kebudayaan bangsa",
                isCorrect: false,
                trapReason: "Merujuk Sila 3 ke dalam wilayah RI, bukan bantuan kemanusiaan lintas batas negara.",
              },
              {
                id: "D",
                text: "Penerapan etika permusyawaratan untuk menyelesaikan sengketa kebijakan dagang melalui dialog mufakat",
                isCorrect: false,
                trapReason: "Jebakan frasa 'perselisihan dagang' (mengarah Sila 4), padahal soal menanya bantuan korban gempa.",
              },
              {
                id: "E",
                text: "Perwujudan keadilan sosial distributif guna menjaga keseimbangan kesejahteraan ekonomi seluruh rakyat",
                isCorrect: false,
                trapReason: "Merujuk Sila 5 (distribusi ekonomi rakyat domestik), bukan darurat nyawa manusia.",
              },
            ],
            steps: [
              "Fokus pada tindakan utama: relawan mengirim bantuan obat-obatan dan dapur umum untuk korban gempa negara lain.",
              "Konteks 'tetap dilaksanakan meski ada perselisihan tarif dagang' menonjolkan kesetaraan martabat manusia tanpa batas politik.",
              "Padankan dengan butir `Sila 2` (Kemanusiaan yang Adil dan Beradab): `Opsi B`.",
            ],
            answer: "`Opsi B` (Penghormatan derajat manusia universal melampaui batas negara)",
            shortcutNote:
              "Bantuan medis/bencana ke luar negeri = sinyal langsung `Sila 2` (kemanusiaan universal), abaikan bumbu 'sengketa dagang'.",
          },
        ],
        commonPitfall:
          "Tertarik memilih kalimat tegas seperti 'bubarkan seketika demi ketertiban' atau salah mengira kata 'perselisihan tarif dagang' sebagai inti soal #4 (padahal inti tindakannya pengiriman bantuan gempa).",
      },
      {
        stepNumber: "03",
        title: "Fungsi Sosial Hak Milik dalam Keadilan Sosial (#5)",
        explanation:
          "Soal `#5` Paket 1 menguji pemahaman `Sila 5` (Keadilan Sosial bagi Seluruh Rakyat Indonesia) yang kerap tertukar dengan `Sila 2` atau `Sila 4`. Pengusaha perkebunan memegang izin sah atas tanahnya, tetapi tetap membuka jalur akses menuju mata air desa dan mengolah limbah agar sawah warga hilir tidak rusak. Dalam hukum agraria nasional (`Pasal 6 UU No. 5/1960 jo. Pasal 33 UUD 1945`), setiap hak milik memiliki **fungsi sosial**: penggunaan hak pribadi wajib selaras dengan kepentingan masyarakat sekitar.",
        formula:
          "Hak Milik Sah + Kepentingan Umum: `Fungsi Sosial Hak Milik` | Dasar Konstitusi: `Sila 5 & Pasal 33 UUD 1945`",
        contrastive: {
          incorrectApproach:
            "Melihat pengusaha berbuat baik kepada warga lalu langsung mengategorikannya sebagai `Sila 2` (solidaritas kemanusiaan).",
          correctApproach:
            "Bedakan pemicunya: bukan bantuan darurat korban bencana (`Sila 2`), melainkan penggunaan aset/izin usaha pribadi agar warga sekitar tetap memperoleh akses air bersih dan kesuburan lahan (`Fungsi Sosial / Sila 5`).",
          reason:
            "Pola klasik CPNS membedakan `Sila 2` vs `Sila 5`: bila fokusnya hak atas kepemilikan, izin usaha, akses sumber daya alam, dan pencegahan kerugian publik, itu `Sila 5`.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #5",
            timeTargetSec: 40,
            problem:
              "Seorang pengusaha perkebunan yang memegang izin sah atas lahannya tetap menyediakan jalur akses umum menuju mata air bersih bagi penduduk desa sekitar. Ia juga membangun instalasi pengolah limbah secara mandiri agar kesuburan sawah petani di wilayah hilir tidak menurun akibat kegiatan usahanya. Sikap pengusaha tersebut dalam memaknai kepemilikan usaha paling tepat menunjukkan prinsip ...",
            options: [
              {
                id: "A",
                text: "Semangat bela negara yang diwujudkan melalui kesiapsiagaan warga menjaga keamanan kawasan pedesaan",
                isCorrect: false,
                trapReason: "Tidak ada isu kesiapsiagaan ancaman keamanan desa dalam narasi.",
              },
              {
                id: "B",
                text: "Semangat permusyawaratan yang mengutamakan mufakat warga dalam penyusunan aturan pengelolaan irigasi",
                isCorrect: false,
                trapReason: "Tidak ada proses rapat atau pemungutan suara warga (bukan Sila 4).",
              },
              {
                id: "C",
                text: "Solidaritas kemanusiaan yang mendorong pengiriman bantuan darurat ketika masyarakat mengalami musibah",
                isCorrect: false,
                trapReason: "Tidak ada peristiwa bencana darurat (jebakan empati Sila 2).",
              },
              {
                id: "D",
                text: "Fungsi sosial hak milik yang menyeimbangkan hak usaha pribadi dengan kepentingan umum warga sekitar",
                isCorrect: true,
              },
              {
                id: "E",
                text: "Pelestarian kearifan budaya yang merawat tradisi gotong royong panen raya lintas generasi masyarakat",
                isCorrect: false,
                trapReason: "Tidak membahas tradisi adat panen raya atau warisan budaya (Sila 3).",
              },
            ],
            steps: [
              "Baca frase kunci awal dan tengah: 'memegang izin sah atas lahannya tetap menyediakan jalur akses umum... agar sawah petani tidak menurun'.",
              "Hubungkan dua kutubnya: hak milik sah pribadi vs kepentingan hidup bersama warga sekitar.",
              "Kunci doktrin agraria & Sila 5: `Fungsi sosial hak milik` (`Opsi D`).",
            ],
            answer: "`Opsi D` (Fungsi sosial hak milik menyeimbangkan hak usaha & kepentingan umum)",
            shortcutNote:
              "Setiap soal tentang pemilik tanah/usaha yang membuka akses umum atau menjaga lingkungan warga hilir pasti berujung pada `fungsi sosial hak milik` (`Sila 5`).",
          },
        ],
        commonPitfall:
          "Terkecoh memilih opsi permusyawaratan atau solidaritas bencana hanya karena ada kata 'penduduk desa sekitar' dan 'petani'. Audit selalu apakah ada forum rapat (Sila 4) atau musibah mendadak (Sila 2); bila tidak ada dan konteksnya aset lahan, pilih `Sila 5`.",
      },
      {
        stepNumber: "04",
        title: "Rekonsiliasi Sosial & Imparsialitas ASN Pasca-Pilkada (#6)",
        explanation:
          "Soal `#6` menutup klaster TWK Nasionalisme dengan menguji penerapan praktis persatuan bangsa (`Sila 3`) dan imparsialitas birokrasi (`UU No. 20/2023 tentang ASN`) di level kelurahan seusai pilkada dengan selisih suara tipis. Ketegangan pendukung tidak boleh memecah pelayanan dasar. ASN wajib bersikap adil, memberi layanan setara tanpa diskriminasi pilihan politik, sekaligus memfasilitasi ruang komunikasi warga agar kohesi sosial pulih.",
        formula:
          "Pasca-Kontestasi Elektoral: `Layanan Imparsial (Tanpa Cek Dukungan)` | Target Nasional: `Ruang Kohesi Warga → Integrasi Terjaga`",
        contrastive: {
          incorrectApproach:
            "Menutup loket pengaduan warga agar suasana 'dingin' atau mendahulukan pendukung kepala daerah terpilih demi kelancaran program.",
          correctApproach:
            "Pelayanan publik adalah hak konstitusional warga tanpa syarat dukungan politik; menghentikan layanan atau mendiskriminasi pemilih kalah justru memperdalam polarisasi.",
          reason:
            "Pada soal peran ASN menjaga persatuan, kunci jawaban selalu menggabungkan **layanan setara tanpa pilih kasih** dengan **jembatan dialog pemersatu warga**.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #6",
            timeTargetSec: 40,
            problem:
              "Setelah pemilihan kepala daerah berakhir dengan selisih suara sangat tipis, ketegangan antarpendukung masih terbawa ke ruang rapat warga dan layanan tingkat kelurahan. Sikap aparatur sipil negara yang mencerminkan kesadaran persatuan kebangsaan demi memulihkan pelayanan publik adalah ...",
            options: [
              {
                id: "A",
                text: "Memprioritaskan pengurusan izin warga pendukung kepala daerah terpilih agar agenda daerah lekas terasa",
                isCorrect: false,
                trapReason: "Pelayanan diskriminatif berbasis pilihan politik melanggar netralitas ASN dan memperuncing konflik.",
              },
              {
                id: "B",
                text: "Menutup loket pengaduan sosial kelurahan untuk sementara agar ketegangan politik warga berangsur mereda",
                isCorrect: false,
                trapReason: "Menghentikan layanan publik merugikan hak warga negara alih-alih menyelesaikan ketegangan.",
              },
              {
                id: "C",
                text: "Mensyaratkan surat dukungan kepada kepala daerah saat warga mengurus administrasi kependudukan wilayah",
                isCorrect: false,
                trapReason: "Politisasi administrasi kependudukan bertentangan langsung dengan prinsip kesetaraan warga negara.",
              },
              {
                id: "D",
                text: "Memberi layanan setara kepada tiap warga serta memfasilitasi forum bersama yang merawat kerukunan lokal",
                isCorrect: true,
              },
              {
                id: "E",
                text: "Menyampaikan ajakan keberpihakan kepada kubu pemenang agar masyarakat mendukung penuh program bupati",
                isCorrect: false,
                trapReason: "ASN dilarang mengampanyekan keberpihakan politik partisan di tengah warga.",
              },
            ],
            steps: [
              "Coret cepat opsi yang memihak pemenang (A, E), menutup loket (B), atau meminta syarat dukungan politik (C).",
              "Verifikasi `Opsi D`: layanan setara (imparsial) + memfasilitasi forum bersama (rekonsiliasi).",
              "Kunci jawaban `Opsi D` dalam waktu di bawah 30 detik.",
            ],
            answer: "`Opsi D` (Memberi layanan setara tiap warga & memfasilitasi forum kerukunan)",
            shortcutNote:
              "Cari kombinasi dua nilai pemenang TWK ASN: `imparsial (setara)` + `integratif (forum bersama)`.",
          },
        ],
        commonPitfall:
          "Terkadang peserta mengira 'menutup loket sementara' adalah opsi 'pendinginan situasi' yang netral. Padahal menghentikan layanan publik akibat konflik politik merupakan pengabaian tugas negara.",
      },
    ],
    strategyLadder: {
      basicLabel: "Basic (Baca Objek)",
      basic: "Temukan tindakan konkret tokoh/negara sebelum melihat opsi sehingga pilihan berdasar asas Pancasila.",
      standardLabel: "Standard (Uji Sila & Pasal)",
      standard: "Cocokkan objek tindakan dengan Sila 1-5 (`TAP MPR I/MPR/2003`) dan koridor negara hukum `UUD 1945`.",
      shortcutLabel: "Shortcut (< 30 Detik)",
      shortcut: "Tangkap kata pemicu cepat: 18 Agt 1945 → `Sila 3`; pulau terluar → `Wawasan Nusantara`; mata air/hak milik → `Sila 5`.",
      analysis: "Bila dua opsi tampak benar, bedakan antara empati nyawa universal (`Sila 2`) vs hak sosial/izin aset (`Sila 5`).",
    },
    decisionTree: [
      {
        step: "Tahap 1 · Audit Objek Tindakan",
        question: "Apa fokus paling utama yang digerakkan dalam narasi soal?",
        branches: [
          {
            condition: "Keutuhan wilayah, persatuan lintas golongan, atau layanan ASN non-partisan",
            outcome: "Kunci Sila 3 / Wawasan Nusantara",
            rule: "Nilai persatuan selalu menempatkan NKRI dan layanan setara warga di atas kepentingan kelompok.",
          },
          {
            condition: "Keseimbangan hak usaha/lahan pribadi dengan akses publik",
            outcome: "Kunci Fungsi Sosial (Sila 5)",
            rule: "Hak milik pribadi sah, tetapi pemanfaatannya wajib mencegah kerugian lingkungan/akses warga sekitar.",
          },
        ],
      },
      {
        step: "Tahap 2 · Uji Koridor Hukum",
        question: "Apakah kasus menyangkut pembatasan kebebasan berserikat warga?",
        branches: [
          {
            condition: "Ada desakan pembubaran seketika oleh aparat kecamatan/polsek",
            outcome: "Tolak! Wajib Mekanisme Hukum",
            rule: "Pasal 28E jo. Pasal 1 ayat (3) menuntut teguran administratif berjenjang dan pembuktian pengadilan.",
          },
          {
            condition: "Ada pengiriman bantuan kemanusiaan ke negara bersengketa dagang",
            outcome: "Kunci Sila 2 Universal",
            rule: "Martabat manusia dan penyelamatan korban bencana tidak gugur oleh perselisihan dagang.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Di SKD CPNS 2026, tema Nasionalisme dan Pancasila menyumbang 6-8 soal studi kasus berkalimat panjang dengan pengecoh antarsila.",
      bumnApplication:
        "Menguatkan nilai Harmonis dan Loyal dalam TKD BUMN saat menghadapi dilema layanan inklusif masyarakat multikultural.",
      lpdpScoringImpact:
        "Ketajaman membedakan integrasi nasional dan keadilan sosial mendukung konsistensi esai kontribusi daerah tertinggal dan 3T.",
    },
    questions: [
      {
        id: "m25-q1",
        difficulty: "Dasar",
        question:
          "Perbedaan prinsip antara `Sila 2` (Kemanusiaan) dan `Sila 5` (Keadilan Sosial) pada studi kasus TWK paling tajam diuji melalui ...",
        options: [
          "Kebanggaan memakai produk impor vs penyelenggaraan bazar kecamatan gratis",
          "Empati martabat manusia universal vs keseimbangan fungsi sosial hak milik & distribusi publik",
          "Jumlah peserta musyawarah desa vs tingkat pendidikan tokoh masyarakat setempat",
          "Kebebasan memilih rumah ibadah vs pembangunan pelabuhan di pulau terluar",
        ],
        correctAnswer:
          "Empati martabat manusia universal vs keseimbangan fungsi sosial hak milik & distribusi publik",
        ruleReference: "TAP MPR No. I/MPR/2003 (Sila 2 vs Sila 5)",
        explanation:
          "Sila 2 berfokus pada martabat, HAM, dan pertolongan kemanusiaan tanpa sekat, sedangkan Sila 5 berfokus pada distribusi kesejahteraan dan fungsi sosial hak milik.",
      },
      {
        id: "m25-q2",
        difficulty: "Menengah",
        question:
          "Gagasan bahwa laut antarpulau Indonesia berfungsi sebagai penghubung satu kesatuan politik dan ekonomi dikenal sebagai ...",
        options: [
          "Wawasan Nusantara berbasis Deklarasi Djuanda 1957",
          "Otonomi daerah asimetris khusus wilayah daratan",
          "Desentralisasi fiskal tingkat pemerintah kabupaten",
          "Chauvinisme maritim dalam perjanjian dagang regional",
        ],
        correctAnswer: "Wawasan Nusantara berbasis Deklarasi Djuanda 1957",
        ruleReference: "Deklarasi Djuanda 1957 & UNCLOS 1982",
        explanation:
          "Wawasan Nusantara memandang perairan di antara pulau-pulau sebagai pemersatu ruang wilayah NKRI, bukan pemisah.",
      },
      {
        id: "m25-q3",
        difficulty: "Menengah",
        question:
          "Sesuai prinsip negara hukum dalam `Pasal 1 ayat (3)` dan `Pasal 28E ayat (3) UUD 1945`, pembubaran organisasi yang dituding menyimpang harus ditempuh lewat ...",
        options: [
          "Surat edaran camat yang langsung membekukan rekening pimpinan",
          "Penyegelan kantor oleh forum warga sebelum pemeriksaan bukti",
          "Penangkapan pengurus tanpa pendampingan hukum resmi",
          "Teguran administratif dan pembuktian hukum yang adil di pengadilan",
        ],
        correctAnswer: "Teguran administratif dan pembuktian hukum yang adil di pengadilan",
        ruleReference: "Pasal 1(3) jo. Pasal 28E(3) & 28J(2) UUD 1945",
        explanation:
          "Negara hukum melarang pembatasan atau pembubaran hak berserikat secara sepihak tanpa proses hukum objektif dan berjenjang.",
      },
      {
        id: "m25-q4",
        difficulty: "Lanjutan",
        question:
          "Seorang pemilik pabrik bersertifikat resmi membangun instalasi olah limbah mandiri dan membuka jalan setapak ke sumber air desa. Prinsip konstitusional yang tecermin adalah ...",
        options: [
          "Primordialisme ekonomi daerah terhadap investor luar desa",
          "Kebebasan mutlak kepemilikan tanah tanpa batas kepentingan publik",
          "Fungsi sosial hak milik sesuai Sila Kelima dan Pasal 33 UUD 1945",
          "Hak monopoli usaha swasta atas sumber daya alam pedesaan",
        ],
        correctAnswer: "Fungsi sosial hak milik sesuai Sila Kelima dan Pasal 33 UUD 1945",
        ruleReference: "Pasal 33 UUD 1945 & UU Pokok Agraria",
        explanation:
          "Hak milik perseorangan diakui sah oleh hukum, tetapi penggunaannya selalu terikat fungsi sosial agar tidak merugikan warga sekitar.",
      },
      {
        id: "m25-q5",
        difficulty: "Dasar",
        question:
          "Setelah pilkada berlangsung ketat dengan selisih suara tipis, kewajiban ASN kelurahan untuk menjaga persatuan nasional adalah ...",
        options: [
          "Memberikan layanan administrasi setara bagi seluruh warga tanpa syarat dukungan politik",
          "Menutup loket pengaduan warga selama sebulan penuh sampai tensi mereda",
          "Mendahulukan berkas warga pendukung calon bupati petahana",
          "Meminta surat pernyataan kesetiaan kepada pemenang pilkada saat mengurus KTP",
        ],
        correctAnswer:
          "Memberikan layanan administrasi setara bagi seluruh warga tanpa syarat dukungan politik",
        ruleReference: "Imparsialitas Layanan Publik ASN (UU No. 20/2023)",
        explanation:
          "ASN berperan sebagai perekat bangsa melalui pelayanan publik yang adil dan bebas diskriminasi pilihan politik.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m25-err1",
        flawLocation: "Klasifikasi Soal Kemasyarakatan & Hak Milik",
        flawedWork:
          "Menyimpulkan pemilik perkebunan yang menyisakan jalur mata air desa sebagai pengamalan Sila 2 karena tampak berbaik hati.",
        correctedWork:
          "Klasifikasikan ke Sila 5 (fungsi sosial hak milik) karena objeknya keseimbangan izin usaha pribadi dengan kepentingan umum warga sekitar.",
        reason: "Bantuan kemanusiaan darurat masuk Sila 2, sedangkan fungsi sosial hak milik & akses sumber daya masuk Sila 5.",
      },
      {
        id: "m25-err2",
        flawLocation: "Penindakan Organisasi Bermasalah oleh Aparat Wilayah",
        flawedWork:
          "Memilih opsi camat segera membekukan rekening ormas dan menyegel kantor demi menjaga ketertiban umum secepatnya.",
        correctedWork:
          "Pilih mekanisme teguran administratif berjenjang dan pembuktian pengadilan sesuai prinsip negara hukum demokratis.",
        reason: "Efisiensi ketertiban tidak boleh melompati koridor due process of law dalam Pasal 1 ayat (3) & Pasal 28E UUD 1945.",
      },
    ],
  },
  {
    id: "mod-26-skd-twk-integritas",
    moduleNumber: 26,
    phaseNumber: 7,
    phaseName: "Fase 7: Bedah Tryout SKD TWK (Paket 1 · 30 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 6 Soal TWK",
    tone: "c-crimson",
    title: "TWK · Integritas ASN, Gratifikasi & Antikorupsi",
    subtitle:
      "Bedah 6 soal Paket 1: Voucer wisata mitra kerja, netralitas camat di pilkada, antrean izin & pungli, SPPD ganda, perlindungan pelapor (WBS), dan gaya hidup mewah pejabat pajak.",
    levelBadge: "Fase 7 · Bedah TWK #7-12",
    estimatedMinutes: 20,
    linkedExerciseType: "TWK Integritas",
    tags: [
      "skd",
      "bedah paket 1",
      "twk",
      "integritas",
      "gratifikasi",
      "netralitas asn",
      "wbs",
      "antikorupsi",
    ],
    mentalModelIntro:
      "Klaster TWK Integritas pada Tryout SKD Paket 1 (Soal `#7` hingga `#12`) menguji kemampuan peserta membedakan **delik hukum spesifik** dan **kode etik aparatur modern**. Enam soal Paket 1 mengupas tuntas batas pembuktian terbalik gratifikasi `Rp10.000.000,00` (`Pasal 12B`), larangan politisasi program/aset APBD oleh camat (`UU ASN 2023 & PP 94/2021`), pencegahan korupsi sistemik sektor perizinan lewat digitalisasi terukur (`Perpres 54/2018`), pemalsuan buku pemeriksaan klaim hotel (`Pasal 9`), retaliasi terhadap pelapor `Whistleblowing System (WBS)`, hingga isu sensitif ASN: gaya hidup mewah pejabat pajak meski harta berasal dari warisan sah.\n\nPeserta sering terpeleset karena menyamakan seluruh pelanggaran keuangan menjadi 'suap/gratifikasi' atau mengira harta warisan sah membebaskan pejabat dari kewajiban menjaga kepantasan publik (`9 Nilai Integritas KPK: Kesederhanaan`). Di modul ini, setiap kasus dibedah dengan matriks pasal dan garis tegas etik sehingga kamu mampu menembak delik dan solusi sistemik secara presisi dalam hitungan detik.",
    goldenRules: [
      "Batas nominal pembuktian gratifikasi (`Pasal 12B UU Tipikor`): `>= Rp10.000.000,00` beban pembuktian bukan suap pada **penerima** (terbalik); `< Rp10.000.000,00` beban pembuktian pada **penuntut umum**.",
      "Pemalsuan nomor folio atau catatan bukti pengeluaran pada buku kendali dinas untuk klaim SPPD ganda dijerat delik khusus **Pasal 9 UU Tipikor** (pemalsuan buku administrasi), bukan Pasal 12B.",
      "Asas netralitas ASN (`UU 20/2023 jo. PP 94/2021`) melarang keras pemanfaatan jadwal kegiatan, anggaran APBD, atau kemasan bantuan daerah untuk menguntungkan pasangan calon.",
      "Integritas tidak berhenti pada legalitas sumber harta: nilai **kesederhanaan KPK** dan kepantasan jabatan mewajibkan aparatur menjauhi pamer kemewahan di tengah masyarakat.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Bedah Delik Gratifikasi Rp10 Juta & Netralitas Aset Daerah (#7 & #8)",
        explanation:
          "Soal `#7` dan `#8` membedah garis tegas hukum pidana korupsi (`UU No. 20/2001 jo. UU 31/1999`) dan disiplin kepegawaian. Pada Soal `#7`, kedua pejabat menerima voucer wisata dari mitra kerja dan lalai melapor 30 hari kerja ke KPK; namun konsekuensi hukum acara pembuktiannya dibelah oleh angka keramat `Rp10.000.000,00` (`Pasal 12B ayat 1`). Sementara pada Soal `#8`, camat diminta menyandingkan bazar APBD dengan rapat akbar petahana beserta semboyan kampanye. Pelanggaran intinya bukan soal rangkap jabatan atau rahasia dinas, melainkan **asas netralitas ASN** yang mengharamkan pemanfaatan program/aset negara bagi kontestan pilkada.",
        diagram: {
          kind: "integrity-decision",
          title: "Alur Keputusan Gratifikasi, Benturan Kepentingan & Netralitas ASN",
          caption:
            "Telusuri cabang keputusan cepat untuk memisahkan ambang pembuktian terbalik Rp10 juta, pelaporan 30 hari kerja KPK, dan batas netralitas aset APBD.",
        },
        formula:
          "Gratifikasi `>= Rp10 Juta`: `Pembuktian Penerima` | `< Rp10 Juta`: `Pembuktian Jaksa` | Aset APBD + Kampanye: `Pelanggaran Netralitas ASN`",
        contrastive: {
          incorrectApproach:
            "Mengira pejabat penerima Rp7,5 juta bebas dari proses pidana atau menyangka batas pembuktian terbalik adalah Rp5 juta / Rp25 juta, serta mengira penolakan bazar di Soal #8 disebabkan larangan rangkap jabatan.",
          correctApproach:
            "Hafalkan angka sakti `Rp10.000.000,00` di `Pasal 12B ayat (1)`: keduanya tetap dapat diproses bila tak lapor 30 hari kerja, tetapi beban pembuktian berpindah tepat pada Rp10 juta. Untuk politisasi APBD, selalu kunci `asas netralitas`.",
          reason:
            "Soal integritas 2026 menguji penguasaan aturan normatif secara eksak (angka batas nominal dan asas kepegawaian), bukan sekadar tebakan moral.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #7",
            timeTargetSec: 45,
            problem:
              "Dua pejabat pengawas perizinan menerima voucer wisata yang berkaitan dengan jabatan mereka dari perusahaan mitra tanpa pernah melaporkannya kepada lembaga berwenang hingga tenggat hukum terlewati. Pejabat pertama menerima voucer senilai Rp12.500.000,00, sedangkan pejabat kedua menerima voucer senilai Rp7.500.000,00. Berdasarkan ketentuan pembuktian dalam UU Pemberantasan Tindak Pidana Korupsi, perbedaan konsekuensi hukum atas keduanya adalah ...",
            options: [
              {
                id: "A",
                text: "Kedua pejabat memikul pembuktian bukan suap karena kedua voucer melampaui batas wajar Rp5.000.000,00.",
                isCorrect: false,
                trapReason: "Salah batas nominal: undang-undang menetapkan Rp10.000.000,00, bukan Rp5.000.000,00.",
              },
              {
                id: "B",
                text: "Pejabat pertama memikul pembuktian bukan suap, sedangkan pejabat kedua dibuktikan oleh penuntut umum.",
                isCorrect: true,
              },
              {
                id: "C",
                text: "Penuntut umum memikul pembuktian keduanya karena batas pembuktian terbalik dimulai Rp25.000.000,00.",
                isCorrect: false,
                trapReason: "Salah ambang batas: angka Rp25.000.000,00 bukan batas Pasal 12B UU Tipikor.",
              },
              {
                id: "D",
                text: "Pejabat pertama diperiksa penuntut umum, sedangkan pejabat kedua diselesaikan inspektorat pembina.",
                isCorrect: false,
                trapReason: "Gratifikasi di bawah Rp10 juta tetap delik pidana bila terbukti penuntut umum, bukan sekadar urusan internal.",
              },
              {
                id: "E",
                text: "Pejabat kedua memikul pembuktian bukan suap, sedangkan pejabat pertama menyetor nilai ke kas daerah.",
                isCorrect: false,
                trapReason: "Terbalik! Justru penerima nilai lebih kecil (Rp7,5 juta) tidak memikul pembuktian terbalik.",
              },
            ],
            steps: [
              "Bandingkan kedua nominal terhadap ambang batas `Pasal 12B ayat (1) UU No. 20/2001` (`Rp10.000.000,00`).",
              "Pejabat 1 (`Rp12,5 juta >= Rp10 juta`) → pembuktian terbalik pada penerima (harus membuktikan bukan suap).",
              "Pejabat 2 (`Rp7,5 juta < Rp10 juta`) → beban pembuktian bahwa itu suap berada pada penuntut umum → `Opsi B`.",
            ],
            answer: "`Opsi B` (Pejabat 1 memikul pembuktian bukan suap; Pejabat 2 dibuktikan penuntut umum)",
            shortcutNote:
              "Pasang patokan `Rp10 juta`: atas = penerima membuktikan; bawah = jaksa membuktikan.",
          },
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #8",
            timeTargetSec: 40,
            problem:
              "Tiga bulan sebelum pemungutan suara pemilihan kepala daerah, seorang camat diminta menyesuaikan jadwal bazar pemberdayaan usaha mikro yang dibiayai APBD agar digelar bersebelahan dengan rapat akbar salah satu kandidat petahana, lengkap dengan kemasan bantuan bertuliskan semboyan kampanye kandidat tersebut. Alasan paling mendasar bagi camat untuk menolak penggabungan agenda itu sesuai ketentuan kepegawaian adalah ...",
            options: [
              {
                id: "A",
                text: "Larangan rangkap jabatan ASN karena camat tidak berwenang menjadi panitia kegiatan usaha mikro.",
                isCorrect: false,
                trapReason: "Pembinaan UMKM wilayah justru relevan dengan tugas wilayah; masalah intinya bukan rangkap jabatan.",
              },
              {
                id: "B",
                text: "Kewajiban uji kompetensi jabatan karena perubahan jadwal bazar wajib dikaji pejabat fungsional.",
                isCorrect: false,
                trapReason: "Tidak ada kaitan antara uji kompetensi jabatan fungsional dengan semboyan kampanye petahana.",
              },
              {
                id: "C",
                text: "Ketentuan rahasia jabatan pegawai karena rincian penerima bazar dilarang diumumkan secara terbuka.",
                isCorrect: false,
                trapReason: "Daftar penerima bantuan sosial daerah bukan objek pelanggaran utama dalam kampanye ini.",
              },
              {
                id: "D",
                text: "Aturan pembagian kewenangan dinas karena penyelenggaraan bazar mikro berada di luar tugas camat.",
                isCorrect: false,
                trapReason: "Menggeser fokus ke kewenangan dinas teknis mengaburkan larangan politisasi APBD.",
              },
              {
                id: "E",
                text: "Asas netralitas aparatur sipil karena program dan aset daerah dilarang dipakai menguntungkan calon.",
                isCorrect: true,
              },
            ],
            steps: [
              "Deteksi unsur pelanggaran pemilu/kepegawaian: 3 bulan sebelum pilkada + dana APBD + rapat akbar petahana + semboyan kampanye.",
              "Rujuk `UU ASN No. 20/2023` & `PP 94/2021` (Pasal 5 huruf n & Pasal 14 huruf i): ASN dilarang memanfaatkan program/aset negara untuk menguntungkan calon.",
              "Kunci satu-satunya opsi tentang netralitas aset & program daerah (`Opsi E`).",
            ],
            answer: "`Opsi E` (Asas netralitas ASN melarang program & aset daerah menguntungkan calon)",
            shortcutNote:
              "Begitu ada 'APBD/fasilitas dinas + calon pilkada/semboyan kampanye', kunci otomatis ada pada `Asas Netralitas ASN`.",
          },
        ],
        commonPitfall:
          "Melupakan syarat tenggat laporan `30 hari kerja` ke KPK atau menyangka di bawah Rp10 juta berarti gratifikasi boleh diterima asal tidak diminta.",
      },
      {
        stepNumber: "02",
        title: "Pencegahan Korupsi Perizinan & Delik Pemalsuan SPPD (#9 & #10)",
        explanation:
          "Soal `#9` dan `#10` berpindah ke ranah sistem layanan dan kecurangan dokumen keuangan. Soal `#9` membedah akar pungli di dinas penanaman modal akibat antrean tatap muka di loket. Solusi Strategi Nasional Pencegahan Korupsi (`Perpres 54/2018`) bukan memindahkan gedung atau menambah loket fisik, melainkan **digitalisasi perizinan terintegrasi (OSS) + transparansi biaya resmi & tenggat waktu (SLA)** untuk memotong kontak tertutup dengan perantara. Sementara Soal `#10` membedah kasus klasik perjalanan dinas ganda: kamar hotel sudah dibayar kementerian pusat, tetapi utusan daerah mengubah nomor folio buku kendali pengeluaran agar cair penuh. Delik spesifiknya adalah **Pasal 9 UU Tipikor** (pemalsuan buku atau daftar pemeriksaan administrasi).",
        formula:
          "Anti-Pungli Perizinan: `Sistem Daring + Tarif & SLA Terbuka` (Potong Tatap Muka) | Ubah Buku Folio Klaim: `Pasal 9 UU Tipikor`",
        contrastive: {
          incorrectApproach:
            "Memilih penambahan loket fisik atau insentif petugas cepat di #9 (yang tidak menutup ruang negosiasi tertutup), atau mengira klaim hotel ganda masuk Pasal 12B gratifikasi di #10.",
          correctApproach:
            "Di #9, pencegahan korupsi sistemik menargetkan **pangkas diskresi dan pertemuan tatap muka** lewat portal daring transparan. Di #10, fasilitas resmi panitia bukan gratifikasi, melainkan **pemalsuan catatan administrasi (`Pasal 9`)**.",
          reason:
            "Soal Tipikor modern memisahkan tepat antara **gratifikasi** (menerima pemberian terkait jabatan), **pemerasan** (memaksa pihak lain memberi), **benturan kepentingan** (ikut pengadaan), dan **pemalsuan catatan dinas (`Pasal 9`)**.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #9",
            timeTargetSec: 40,
            problem:
              "Di sebuah dinas penanaman modal daerah, proses penerbitan izin lingkungan kerap terhambat oleh antrean tatap muka di meja loket sehingga memicu praktik percaloan dan pungutan tidak resmi oleh oknum perantara. Rancangan pembenahan sistem paling mendasar sesuai arah pencegahan korupsi nasional di sektor perizinan adalah ...",
            options: [
              {
                id: "A",
                text: "Menambah jumlah loket penerimaan berkas fisik di ruang tunggu guna memperpendek antrean pemohon harian",
                isCorrect: false,
                trapReason: "Menambah loket fisik tetap mempertahankan interaksi tatap muka dan celah negosiasi informal.",
              },
              {
                id: "B",
                text: "Mewajibkan surat rekomendasi asosiasi pengusaha daerah sebelum permohonan izin diproses petugas teknis",
                isCorrect: false,
                trapReason: "Menambah syarat perantara baru justru menciptakan rantai rente dan potensi pungli tambahan.",
              },
              {
                id: "C",
                text: "Mengintegrasikan perizinan daring berbasis keterbukaan biaya resmi dan tenggat terukur yang bebas percaloan",
                isCorrect: true,
              },
              {
                id: "D",
                text: "Memberikan insentif khusus bagi petugas yang sanggup menyelesaikan berkas izin dalam waktu kurang sehari",
                isCorrect: false,
                trapReason: "Insentif percepatan tanpa sistem terbuka berisiko memicu prioritas berbayar (uang pelicin).",
              },
              {
                id: "E",
                text: "Memindahkan kantor pelayanan izin ke kawasan terpadu agar perantara usaha sulit mendekati loket utama",
                isCorrect: false,
                trapReason: "Memindahkan lokasi fisik gedung tidak mengubah mekanisme prosedur yang rawan calo.",
              },
            ],
            steps: [
              "Identifikasi sumber kerawanan: antrean tatap muka → percaloan → pungutan tidak resmi.",
              "Uji solusi berbasis `Stranas PK` (`Perpres 54/2018`): pangkas kontak langsung melalui portal daring + buka tarif resmi + tenggat waktu (SLA).",
              "Pilih satu-satunya opsi sistemik (`Opsi C`).",
            ],
            answer: "`Opsi C` (Integrasi perizinan daring berbasis keterbukaan biaya & tenggat terukur)",
            shortcutNote:
              "Setiap masalah calo/pungli loket selalu diselesaikan pasangan kata `daring terintegrasi + biaya & tenggat transparan`.",
          },
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #10",
            timeTargetSec: 45,
            problem:
              "Setelah mengikuti rapat koordinasi nasional selama dua hari yang seluruh akomodasi hotelnya telah dibiayai panitia kementerian pusat, seorang peserta utusan daerah mengubah nomor folio dan tanggal bukti penginapan pada buku kendali pengeluaran resmi satuan kerjanya agar dapat mencairkan klaim biaya penginapan penuh sesuai batas atas perjalanan dinas. Delik khusus dalam UU Pemberantasan Tindak Pidana Korupsi yang secara spesifik menjerat perbuatan mengubah catatan resmi tersebut adalah ...",
            options: [
              {
                id: "A",
                text: "Pemerasan jabatan Pasal 12 huruf e karena pegawai menuntut pencairan tinggi kepada bendahara pengeluaran.",
                isCorrect: false,
                trapReason: "Pasal 12e mensyaratkan paksaan menyalahgunakan kekuasaan terhadap pihak lain, bukan memalsu buku kendali.",
              },
              {
                id: "B",
                text: "Penerimaan gratifikasi Pasal 12B karena pegawai menikmati fasilitas kamar gratis dari panitia kementerian.",
                isCorrect: false,
                trapReason: "Akomodasi resmi panitia dinas bukan gratifikasi ilegal; yang dipidanakan adalah pemalsuan klaim ganda.",
              },
              {
                id: "C",
                text: "Perbuatan curang Pasal 7 karena perubahan faktur menurunkan ketepatan arsip keuangan di satuan kerjanya.",
                isCorrect: false,
                trapReason: "Pasal 7 mengatur kecurangan pemborong/rekanan bangunan atau barang keperluan TNI/keamanan.",
              },
              {
                id: "D",
                text: "Pemalsuan buku administrasi Pasal 9 karena pegawai sengaja mengubah daftar pemeriksaan dinas negara.",
                isCorrect: true,
              },
              {
                id: "E",
                text: "Benturan kepentingan Pasal 12 huruf i karena pegawai bersepakat dengan pengelola hotel penyedia kamar.",
                isCorrect: false,
                trapReason: "Pasal 12i mengatur keikutsertaan pejabat dalam pengadaan/pemborongan yang diawasinya.",
              },
            ],
            steps: [
              "Sorot aksi kriminal spesifik: 'mengubah nomor folio dan tanggal bukti penginapan pada buku kendali pengeluaran resmi'.",
              "Padankan dengan delik `Pasal 9 UU No. 20/2001`: pegawai negeri yang sengaja memalsu buku-buku atau daftar khusus pemeriksaan administrasi.",
              "Gugurkan Pasal 12e (pemaksaan), 12B (gratifikasi), 7 (pemborong), 12i (pengadaan) → kunci `Opsi D`.",
            ],
            answer: "`Opsi D` (Pemalsuan buku administrasi Pasal 9 UU Tipikor)",
            shortcutNote:
              "Kunci mati TWK Integritas: `mengubah/memalsu buku kendali atau daftar pemeriksaan` = **Pasal 9 UU Tipikor**.",
          },
        ],
        commonPitfall:
          "Tertukar antara `Pasal 9` (pemalsuan buku/daftar pemeriksaan oleh pegawai) dan `Pasal 7` (perbuatan curang pemborong/rekanan) atau `Pasal 12B` (gratifikasi). Periksa kata kerjanya: memalsu buku kendali dinas selalu mengunci Pasal 9.",
      },
      {
        stepNumber: "03",
        title: "Perlindungan Pelapor Whistleblowing System (#11)",
        explanation:
          "Soal `#11` menguji mekanisme tata kelola pengawasan internal (`WBS / Whistleblowing System`). Seorang staf melaporkan indikasi penyimpangan dana melalui kanal resmi, tetapi pimpinan unit malah membocorkan identitas pelapor dalam rapat dan memutasikannya ke gudang arsip. Dampak paling merusak bagi tata kelola bukan sekadar konflik pribadi, melainkan **lumpuhnya keberanian pegawai lain melapor** karena rasa takut akan retaliasi (balasan).",
        formula:
          "WBS Efektif: `Kerahasiaan Identitas` + `Proteksi Anti-Retaliasi` | Bocor Identitas + Mutasi Balasan: `Sistem Pelaporan Lumpuh`",
        contrastive: {
          incorrectApproach:
            "Memilih opsi bahwa membongkar identitas memudahkan konfrontasi langsung (transparansi terbuka) atau membuat staf lebih berhati-hati mengirim aduan.",
          correctApproach:
            "Dalam sistem pengawasan publik (`UU LPSK` & `SP4N-LAPOR` / `WBS`), yang dibuka untuk pembuktian adalah **substansi bukti objektif**, bukan nama pelapor. Retaliasi mutasi menghancurkan mekanisme kontrol internal instansi.",
          reason:
            "Pembuat soal memasang kata positif palsu ('transparansi', 'kehati-hatian', 'mempercepat klarifikasi') untuk menguji pemahaman prinsip perlindungan pelapor.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #11",
            timeTargetSec: 35,
            problem:
              "Melalui kanal pengaduan internal instansi, seorang staf melaporkan indikasi penyimpangan dana pemeliharaan kendaraan oleh kepala subbagiannya. Alih-alih memeriksa substansi bukti laporan, pimpinan unit justru mengungkap identitas pelapor dalam rapat bidang dan memutasikannya ke gudang arsip terpencil. Dampak kerusakan tata kelola dari sikap pimpinan tersebut adalah ...",
            options: [
              {
                id: "A",
                text: "Mempercepat penyelesaian konflik antarpegawai di unit kerja supaya koordinasi rutin kembali kondusif segera",
                isCorrect: false,
                trapReason: "Membuka identitas pelapor justru memperbesar intimidasi dan konflik kerja.",
              },
              {
                id: "B",
                text: "Mendorong transparansi terbuka antarpihak karena identitas pengadu dan terlapor dapat berdebat secara langsung",
                isCorrect: false,
                trapReason: "Menyalahgunakan makna transparansi: identitas pelapor wajib dirahasiakan, bukan dipertentangkan.",
              },
              {
                id: "C",
                text: "Membentuk budaya kewaspadaan kerja agar pegawai lebih berhati-hati sebelum mengirim aduan ke kanal resmi",
                isCorrect: false,
                trapReason: "Eufemisme dari efek takut (chilling effect) yang merugikan pengawasan bersih.",
              },
              {
                id: "D",
                text: "Melumpuhkan perlindungan sistem pelaporan pelanggaran sehingga pegawai unit kerja enggan mengadukan kasus",
                isCorrect: true,
              },
              {
                id: "E",
                text: "Menyederhanakan pembuktian kasus korupsi karena staf terlapor mudah mengklarifikasi langsung sumber pengaduan",
                isCorrect: false,
                trapReason: "Pemeriksaan bukti berada di auditor/inspektorat, bukan klarifikasi tekan-balik dari terlapor ke pelapor.",
              },
            ],
            steps: [
              "Baca kata tanya: 'Dampak kerusakan tata kelola' (berarti cari konsekuensi negatif terstruktur, bukan pembenaran palsu).",
              "Empat opsi lain (A, B, C, E) bernada seolah-olah positif/efisien padahal tindakan pimpinan melanggar kerahasiaan WBS.",
              "Pilih satu-satunya dampak kerusakan tata kelola WBS: melumpuhkan sistem pelaporan (`Opsi D`).",
            ],
            answer: "`Opsi D` (Melumpuhkan perlindungan WBS sehingga pegawai enggan mengadukan kasus)",
            shortcutNote:
              "Bila soal menanya 'dampak kerusakan tata kelola' dari pembocoran pelapor WBS, langsung buang semua opsi yang bernada positif!",
          },
        ],
        commonPitfall:
          "Terkecoh kata 'transparansi' pada Opsi B. Transparansi berlaku untuk prosedur layanan dan penggunaan anggaran publik, bukan membocorkan identitas whistleblower.",
      },
      {
        stepNumber: "04",
        title: "Etika Kesederhanaan & Legitimasi Publik Pejabat (#12)",
        explanation:
          "Soal `#12` menguji jebakan tingkat lanjut: harta pejabat pajak **benar-benar sah dari warisan keluarga** dan **lengkap di LHKPN**, tetapi rutin dipamerkan (`flexing`) di media sosial hingga menurunkan kepercayaan wajib pajak. Karena sumber hartanya sah dan sudah dilapor LHKPN, delik Pasal 12B gratifikasi maupun Pasal 3 korupsi TIDAK berlaku. Pelanggarannya ada pada **nilai kesederhanaan (kelompok etos kerja 9 Nilai Integritas KPK)** dan kepantasan jabatan publik.",
        formula:
          "Harta Sah + Lengkap LHKPN: `Gugur Delik Korupsi` | Pamer Kemewahan Pejabat: `Pelanggaran Nilai Kesederhanaan & Kepantasan Publik`",
        contrastive: {
          incorrectApproach:
            "Menghukum pejabat pajak tersebut memakai Pasal 12B gratifikasi atau menuduh LHKPN-nya palsu hanya karena barangnya mewah.",
          correctApproach:
            "Periksa fakta soal secara ketat: soal menyebut 'terbukti sah bersumber dari warisan' dan 'sudah dicantumkan lengkap dalam LHKPN'. Maka delik pidana gugur, dan fokus beralih ke **etika kesederhanaan** serta kepercayaan wajib pajak.",
          reason:
            "BKN 2026 sering menggugurkan opsi pasal pidana lewat satu kalimat penjelas fakta ('terbukti sah', 'sudah lapor LHKPN', 'bukan masa kampanye').",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #12",
            timeTargetSec: 45,
            problem:
              "Seorang pejabat eselon di instansi pemungut pajak secara rutin mengunggah koleksi jam tangan mewah dan perjalanan kelas utama di akun media sosial pribadinya. Seluruh harta tersebut terbukti sah bersumber dari warisan usaha keluarga serta sudah dicantumkan lengkap dalam laporan harta kekayaan tahunan, namun unggahan itu memicu penurunan kepercayaan wajib pajak. Aspek integritas dan kode perilaku aparatur yang paling tepat menjadi dasar penilaian atas unggahan pejabat tersebut adalah ...",
            options: [
              {
                id: "A",
                text: "Nilai kesederhanaan etos kerja karena gaya hidup mewah merusak kepantasan jabatan di mata publik.",
                isCorrect: true,
              },
              {
                id: "B",
                text: "Kewajiban pelaporan LHKPN karena unggahan barang mewah otomatis membuktikan laporan harta tidak sah.",
                isCorrect: false,
                trapReason: "Bertentangan dengan fakta soal bahwa harta sudah dicantumkan lengkap di LHKPN.",
              },
              {
                id: "C",
                text: "Larangan gratifikasi Pasal 12B karena koleksi jam tangan mewah dianggap berasal dari wajib pajak.",
                isCorrect: false,
                trapReason: "Sumber harta terbukti sah dari warisan usaha keluarga, bukan pemberian terkait jabatan.",
              },
              {
                id: "D",
                text: "Asas netralitas media sosial karena unggahan ruang pribadi pejabat mengarah pada dukungan politik.",
                isCorrect: false,
                trapReason: "Tidak ada konten kampanye atau dukungan kandidat politik dalam unggahan tersebut.",
              },
              {
                id: "E",
                text: "Penyalahgunaan wewenang Pasal 3 karena unggahan gaya hidup langsung menimbulkan kerugian kas negara.",
                isCorrect: false,
                trapReason: "Tidak terdapat unsur menguntungkan diri secara melawan hukum yang merugikan keuangan negara.",
              },
            ],
            steps: [
              "Saring fakta pembatas soal: (1) sah dari warisan, (2) sudah masuk LHKPN, (3) tidak ada unsur politik, (4) menurunkan kepercayaan wajib pajak.",
              "Gugurkan B (LHKPN lengkap), C (bukan gratifikasi), D (bukan politik), dan E (bukan kerugian kas negara Pasal 3).",
              "Padankan dengan `9 Nilai Integritas KPK` kelompok etos kerja (`Kerja Keras, Sederhana, Mandiri`): `Opsi A`.",
            ],
            answer: "`Opsi A` (Nilai kesederhanaan etos kerja menjaga kepantasan jabatan di mata publik)",
            shortcutNote:
              "Begitu soal menulis 'harta warisan sah + sudah lapor LHKPN', coret semua pasal korupsi dan pilih **Nilai Kesederhanaan**!",
          },
        ],
        commonPitfall:
          "Terburu-buru mengklik 'Gratifikasi Pasal 12B' saat melihat pejabat pajak memamerkan jam mewah tanpa membaca kalimat bahwa harta itu warisan sah dan sudah tercatat lengkap di LHKPN.",
      },
    ],
    strategyLadder: {
      basicLabel: "Basic (Klasifikasi Fakta)",
      basic: "Pisahkan kasus berunsur pidana keuangan (Tipikor), pelanggaran netralitas politik, atau pelanggaran etika gaya hidup.",
      standardLabel: "Standard (Pasal Kunci)",
      standard: "Cocokkan tepat pasal `12B` (>= Rp10 jt), `Pasal 9` (palsu buku dinas), `UU ASN 2023` (netralitas), dan `WBS`.",
      shortcutLabel: "Shortcut (< 30 Detik)",
      shortcut: "Cek cepat kata pembalik fakta: `Rp12,5 jt vs Rp7,5 jt` → pembuktian; `warisan sah + LHKPN` → Nilai Kesederhanaan.",
      analysis: "Pencegahan korupsi perizinan selalu menuntut digitalisasi + SLA terbuka, bukan memperbanyak loket atau syarat baru.",
    },
    decisionTree: [
      {
        step: "Tahap 1 · Filter Fakta Pembatas",
        question: "Apakah pemberian atau harta terbukti sah & tercatat di LHKPN?",
        branches: [
          {
            condition: "Ya, harta warisan sah + tercantum di LHKPN, tetapi dipamerkan",
            outcome: "Kunci Etos Kerja: Nilai Kesederhanaan",
            rule: "Gugurkan delik Pasal 12B / Pasal 3; fokus ke kepantasan jabatan dan kepercayaan publik.",
          },
          {
            condition: "Pemberian terkait jabatan tidak dilaporkan lewat 30 hari kerja ke KPK",
            outcome: "Uji Ambang Rp10.000.000,00 (Pasal 12B)",
            rule: ">= Rp10 juta dibuktikan terbalik oleh penerima; < Rp10 juta dibuktikan oleh penuntut umum.",
          },
        ],
      },
      {
        step: "Tahap 2 · Identifikasi Modus Birokrasi",
        question: "Jenis penyimpangan tata kelola apa yang muncul pada kasus?",
        branches: [
          {
            condition: "Mengubah nomor folio/tanggal hotel di buku kendali pengeluaran dinas",
            outcome: "Delik Pemalsuan Buku (Pasal 9 UU Tipikor)",
            rule: "Akomodasi resmi bukan gratifikasi, tetapi pemalsuan daftar pemeriksaan untuk klaim ganda dipidana Pasal 9.",
          },
          {
            condition: "Membuka identitas pelapor WBS & memutasi pelapor",
            outcome: "Melumpuhkan Sistem Pelaporan",
            rule: "Menghilangkan jaminan kerahasiaan memicu efek takut sehingga pengendalian internal berhenti.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Integritas adalah klaster wajib TWK dengan soal jebakan pasal UU Tipikor, WBS, dan kode perilaku ASN di era media sosial.",
      bumnApplication:
        "Beririsan langsung dengan nilai Amanah dan komitmen Good Corporate Governance (GCG) anti-fraud di BUMN.",
      lpdpScoringImpact:
        "Kematangan analisis sistemik anti-pungli dan transparansi SLAs mendukung kredibilitas kepemimpinan calon penerima beasiswa.",
    },
    questions: [
      {
        id: "m26-q1",
        difficulty: "Dasar",
        question:
          "Ambang nominal gratifikasi dalam `Pasal 12B ayat (1) UU Tipikor` yang memindahkan beban pembuktian bukan suap ke penerima adalah ...",
        options: [
          "Rp10.000.000,00 atau lebih",
          "Rp5.000.000,00 atau lebih",
          "Rp25.000.000,00 atau lebih",
          "Rp1.000.000,00 tanpa batas lapor",
        ],
        correctAnswer: "Rp10.000.000,00 atau lebih",
        ruleReference: "Pasal 12B ayat (1) UU No. 20 Tahun 2001",
        explanation:
          "Jika nilai gratifikasi Rp10 juta atau lebih, penerima wajib membuktikan bukan suap; jika kurang dari Rp10 juta, pembuktian berada di penuntut umum.",
      },
      {
        id: "m26-q2",
        difficulty: "Menengah",
        question:
          "Pegawai mengubah nomor folio bukti penginapan pada buku kendali pengeluaran satuan kerja demi mencairkan klaim hotel ganda. Delik khusus yang menjeratnya adalah ...",
        options: [
          "Pasal 7 UU Tipikor tentang kecurangan pemborong konstruksi negara",
          "Pasal 9 UU Tipikor tentang pemalsuan buku pemeriksaan administrasi",
          "Pasal 12 huruf e UU Tipikor tentang pemerasan jabatan terhadap bendahara",
          "Pasal 12B UU Tipikor karena menginap di hotel yang dibiayai panitia resmi",
        ],
        correctAnswer: "Pasal 9 UU Tipikor tentang pemalsuan buku pemeriksaan administrasi",
        ruleReference: "Pasal 9 UU No. 20 Tahun 2001",
        explanation:
          "Mengubah atau memalsukan buku atau daftar pemeriksaan administrasi negara secara khusus diancam pidana dalam Pasal 9 UU Tipikor.",
      },
      {
        id: "m26-q3",
        difficulty: "Menengah",
        question:
          "Pembenahan paling fundamental untuk memutus praktik percaloan antrean tatap muka di loket perizinan daerah sesuai Stranas PK adalah ...",
        options: [
          "Penambahan jumlah loket fisik dan ruang tunggu pemohon izin setiap awal bulan",
          "Kewajiban melampirkan surat rekomendasi asosiasi pengusaha sebelum input berkas",
          "Pemindahan gedung pelayanan ke luar kota agar perantara sulit datang",
          "Integrasi sistem perizinan daring dengan transparansi biaya resmi dan SLA waktu layanan",
        ],
        correctAnswer:
          "Integrasi sistem perizinan daring dengan transparansi biaya resmi dan SLA waktu layanan",
        ruleReference: "Perpres No. 54 Tahun 2018 (Stranas PK)",
        explanation:
          "Digitalisasi terpadu disertai kejelasan biaya resmi dan batas waktu layanan menghilangkan ruang temu tertutup penyebab pungli.",
      },
      {
        id: "m26-q4",
        difficulty: "Lanjutan",
        question:
          "Seorang pejabat pajak rutin memamerkan jam mewah hasil warisan keluarga yang sudah dicatat lengkap di LHKPN. Aspek integritas yang paling tepat menilai tindakan itu adalah ...",
        options: [
          "Delik gratifikasi Pasal 12B dari wajib pajak di lingkungan kerja",
          "Delik kerugian keuangan negara Pasal 3 karena unggahan media sosial",
          "Nilai kesederhanaan etos kerja dan kepantasan publik pejabat negara",
          "Pelanggaran kewajiban lapor LHKPN karena kepemilikan barang mewah",
        ],
        correctAnswer: "Nilai kesederhanaan etos kerja dan kepantasan publik pejabat negara",
        ruleReference: "9 Nilai Integritas KPK (Kesederhanaan) & Kode Perilaku ASN",
        explanation:
          "Keabsahan warisan dan kelengkapan LHKPN meniadakan delik pidana, tetapi gaya hidup mewah tetap melanggar etos kesederhanaan aparatur.",
      },
      {
        id: "m26-q5",
        difficulty: "Dasar",
        question:
          "Jika pimpinan membocorkan identitas pelapor pelanggaran di rapat terbuka lalu memutasinya ke gudang arsip, dampak tata kelola utamanya adalah ...",
        options: [
          "Membentuk kehati-hatian positif sebelum pegawai mengirim bukti audit",
          "Lumpuhnya efektivitas Whistleblowing System karena aparatur takut melapor",
          "Mempercepat klarifikasi terbuka langsung antara pelapor dan pejabat terlapor",
          "Meningkatkan kedisiplinan arsip kepegawaian di gudang dokumen instansi",
        ],
        correctAnswer: "Lumpuhnya efektivitas Whistleblowing System karena aparatur takut melapor",
        ruleReference: "Tata Kelola WBS & Perlindungan Pelapor",
        explanation:
          "Jaminan kerahasiaan dan anti-retaliasi merupakan syarat mutlak berjalannya sistem pengaduan internal instansi.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m26-err1",
        flawLocation: "Kualifikasi Delik Pemalsuan Klaim SPPD",
        flawedWork:
          "Mengelompokkan manipulasi nomor folio buku pengeluaran hotel ke Pasal 12B gratifikasi karena menyebut biaya hotel.",
        correctedWork:
          "Kualifikasikan ke Pasal 9 UU Tipikor (pemalsuan buku atau daftar pemeriksaan administrasi) atas pengubahan catatan resmi.",
        reason: "Akomodasi resmi panitia bukan gratifikasi ilegal; tindakan koruptifnya ialah memalsu buku kendali untuk klaim ganda.",
      },
      {
        id: "m26-err2",
        flawLocation: "Audit Fakta Harta Warisan Pejabat Publik",
        flawedWork:
          "Menyimpulkan unggahan jam mewah di media sosial otomatis membuktikan pejabat melanggar pelaporan LHKPN.",
        correctedWork:
          "Baca syarat soal: harta sah dari warisan & sudah dilapor LHKPN mengarahkan penilaian pada nilai kesederhanaan dan kepercayaan publik.",
        reason: "Jangan mengabaikan premis eksplisit di soal demi memaksakan opsi hukum pidana yang terbantahkan oleh fakta narasi.",
      },
    ],
  },
  {
    id: "mod-27-skd-twk-konsensus",
    moduleNumber: 27,
    phaseNumber: 7,
    phaseName: "Fase 7: Bedah Tryout SKD TWK (Paket 1 · 30 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 6 Soal TWK",
    tone: "c-crimson",
    title: "TWK · Pilar Negara, UUD 1945 & Tata Kelola",
    subtitle:
      "Bedah 6 soal Paket 1: Independensi Bank Sentral, uji publik regulasi, mekanisme pemakzulan Presiden, ratifikasi perjanjian internasional, kewenangan DPD, dan interoperabilitas SPBE.",
    levelBadge: "Fase 7 · Bedah TWK #13-18",
    estimatedMinutes: 22,
    linkedExerciseType: "Government & Public Administration",
    tags: [
      "skd",
      "bedah paket 1",
      "twk",
      "uud 1945",
      "pilar negara",
      "dpd",
      "pemakzulan",
      "tata kelola",
    ],
    mentalModelIntro:
      "Soal `#13` sampai `#18` pada Paket 1 membedah arsitektur kekuasaan konstitusional `UUD NRI 1945` dan tata kelola kebijakan publik modern. Kamu diuji di enam titik krusial: independensi Bank Sentral (`Pasal 23D`) dari intervensi cetak uang defisit daerah, instrumen *Regulatory Impact Analysis (RIA)* sebelum meneken peraturan logistik, syarat konstitusional pemberhentian Presiden di sistem presidensial (`Pasal 7A-7B`), pembedaan ratifikasi perjanjian berdampak luas via UU vs perjanjian teknis eksekutif (`Pasal 11 ayat 2 jo. Putusan MK 13/2018`), batas bikameral lunak kewenangan DPD (`Pasal 22D jo. Putusan MK 92/2012`), dan arsitektur SPBE *once-only* antarsilo aplikasi pemda (`Perpres 95/2018`).\n\nKunci menaklukkan klaster Pilar Negara dan Tata Kelola bukan menghafal seluruh pasal dari 1 sampai 37, melainkan menguasai **batas kewenangan antarlembaga (*checks and balances*)** serta membedakan keputusan politik vs keputusan konstitusional/hukum.",
    goldenRules: [
      "Bank Sentral (`Pasal 23D UUD 1945`) bersifat **independen** menjaga stabilitas nilai rupiah; menteri maupun rapat ekonomi tidak boleh menginstruksikan pencetakan uang membiayai defisit proyek daerah.",
      "Sistem presidensial (`Pasal 7A-7B`) melarang pemakzulan Presiden hanya karena ketidaksetujuan kebijakan: DPR wajib mengajukan dasar **pelanggaran hukum tertentu** dan wajib diputus hukumnya oleh **Mahkamah Konstitusi**.",
      "Perjanjian internasional (`Pasal 11 ayat 2`): berdampak luas, membebani APBN, atau mengubah UU → sah via **UU + persetujuan DPR**; MoU teknis operasional antarkementerian → cukup disahkan **eksekutif**.",
      "DPD (`Pasal 22D`) berhak **ikut membahas RUU terkait daerah sejak tingkat pertama**, tetapi hak **persetujuan bersama mengesahkan UU** tetap berada di tangan **DPR dan Presiden**.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Independensi Bank Sentral & Uji Dampak Regulasi (#13 & #14)",
        explanation:
          "Soal `#13` dan `#14` menyorot prinsip menjaga tata kelola ekonomi-kebijakan dari langkah pintas sepihak. Di Soal `#13`, instruksi rapat kementerian agar bank sentral wajib mencetak uang menutup defisit proyek daerah bertabrakan langsung dengan mandat **Pasal 23D UUD 1945** dan UU BI/P2SK: independensi moneter mutlak dibutuhkan untuk menjaga stabilitas nilai Rupiah. Di Soal `#14`, penerbitan larangan truk logistik tanpa simulasi pasokan berujung kelangkaan bahan pokok karena melewatkan **Regulatory Impact Analysis (RIA)** (penilaian dampak regulasi berbasis bukti empiris sebelum disahkan).",
        diagram: {
          kind: "uud-hierarchy",
          title: "Hierarki Peraturan, Checks & Balances, dan Kewenangan Lembaga Negara",
          caption:
            "Eksplorasi batas kewenangan lembaga negara menurut UUD 1945 pasca-amandemen beserta instrumen uji regulasi dan ratifikasi perjanjian.",
        },
        formula:
          "Bank Sentral (`Pasal 23D`): `Independen Jaga Rupiah` | Regulasi Logistik/Publik: `Uji RIA Berbasis Bukti` (Biaya vs Manfaat Sebelum Sah)",
        contrastive: {
          incorrectApproach:
            "Mengira Kementerian Keuangan mengatur penuh cetak uang atau suku bunga wajib disetujui asosiasi bank (#13), serta mengira mempercepat aturan dengan menghapus harmonisasi adalah solusi (#14).",
          correctApproach:
            "Independensi moneter melindungi Rupiah dari tekanan fiskal jangka pendek (`#13`), dan setiap regulasi berdampak luas wajib melewati kajian biaya manfaat empiris (`RIA`) sebelum diundangkan (`#14`).",
          reason:
            "Soal tata kelola modern menguji prinsip kehati-hatian kelembagaan (*institutional safeguards*), bukan solusi serba cepat yang memotong prosedur pengawasan.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #13",
            timeTargetSec: 40,
            problem:
              "Menjelang penutupan tahun anggaran, muncul usulan agar pimpinan bank sentral diwajibkan menyetujui pencetakan uang secara langsung guna membiayai defisit proyek daerah berdasarkan instruksi rapat koordinasi kementerian ekonomi. Dilihat dari kedudukan bank sentral menurut UUD NRI Tahun 1945, alasan penolakan atas usulan instruksi langsung tersebut adalah ...",
            options: [
              {
                id: "A",
                text: "Keputusan penetapan suku bunga acuan wajib mendapat persetujuan dari asosiasi bank komersial nasional",
                isCorrect: false,
                trapReason: "Salah total: BI tidak tunduk pada persetujuan asosiasi bank komersial swasta.",
              },
              {
                id: "B",
                text: "Bank sentral bersifat independen sehingga bebas dari campur tangan dalam menjaga stabilitas nilai rupiah",
                isCorrect: true,
              },
              {
                id: "C",
                text: "Kebijakan peredaran mata uang merupakan kewenangan parlemen yang diputuskan melalui rapat komisi",
                isCorrect: false,
                trapReason: "Keliru fungsi: DPR mengawasi dan membentuk UU, bukan menjalankan operasi moneter harian.",
              },
              {
                id: "D",
                text: "Kementerian keuangan memegang kendali moneter sedangkan bank sentral bertugas mencetak uang logam saja",
                isCorrect: false,
                trapReason: "Terbalik: kebijakan moneter milik bank sentral, sedangkan fiskal/anggaran milik Kemenkeu.",
              },
              {
                id: "E",
                text: "Pemerintah provinsi berhak menerbitkan surat utang daerah dan mewajibkan bank sentral menampungnya",
                isCorrect: false,
                trapReason: "Pemda tidak memiliki wewenang konstitusional memaksa BI menyerap surat utang defisit daerah.",
              },
            ],
            steps: [
              "Tangkap pertentangan utama: 'kementerian ekonomi memerintah bank sentral mencetak uang membiayai defisit daerah'.",
              "Ingat `Pasal 23D UUD 1945` + `UU Bank Indonesia jo. UU P2SK`: bank sentral bersifat independen dalam kebijakan moneter.",
              "Pilih `Opsi B` (independen & bebas campur tangan demi menjaga stabilitas nilai rupiah).",
            ],
            answer: "`Opsi B` (Bank sentral independen bebas campur tangan dalam menjaga stabilitas Rupiah)",
            shortcutNote:
              "Pasangan kunci `Pasal 23D UUD 1945`: **Bank Sentral = Independen = Stabilitas Rupiah**.",
          },
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #14",
            timeTargetSec: 40,
            problem:
              "Sebuah kementerian menerbitkan peraturan teknis pembatasan kendaraan logistik tanpa didahului kajian biaya manfaat maupun simulasi arus pasok pangan antarprovinsi, sehingga memicu kelangkaan bahan pokok dalam dua pekan. Instrumen tata kelola kebijakan modern yang semestinya ditempuh sebelum peraturan disahkan adalah ...",
            options: [
              {
                id: "A",
                text: "Penilaian dampak regulasi berbasis bukti empiris untuk menakar efektivitas tujuan dan beban ekonomi warga",
                isCorrect: true,
              },
              {
                id: "B",
                text: "Penyerahan penyusunan pasal teknis peraturan kepada perusahaan jasa angkutan swasta berkapasitas besar",
                isCorrect: false,
                trapReason: "Menyerahkan perumusan regulasi ke korporasi besar berisiko memicu regulatory capture/konflik kepentingan.",
              },
              {
                id: "C",
                text: "Pemberlakuan aturan secara tertutup sebelum diundangkan agar pelaku usaha logistik siap menyesuaikan tarif",
                isCorrect: false,
                trapReason: "Aturan publik wajib diundangkan terbuka, bukan diberlakukan diam-diam sebelum sah.",
              },
              {
                id: "D",
                text: "Penghapusan tahap harmonisasi antarkementerian supaya dinas teknis leluasa menerbitkan aturan operasional",
                isCorrect: false,
                trapReason: "Menghapus harmonisasi justru memicu benturan kebijakan pangan vs perhubungan.",
              },
              {
                id: "E",
                text: "Penerapan sanksi denda sejak hari pertama pengesahan guna memastikan kepatuhan pelaku transportasi",
                isCorrect: false,
                trapReason: "Denda keras tidak memperbaiki aturan yang sejak awal gagal memperhitungkan arus pasok pangan.",
              },
            ],
            steps: [
              "Cek celah di soal: aturan terbit 'tanpa didahului kajian biaya manfaat maupun simulasi arus pasok'.",
              "Cari padanan Indonesianya dari *Regulatory Impact Analysis (RIA)*.",
              "`Opsi A` menyebut langsung penilaian dampak regulasi berbasis bukti empiris → kunci tepat.",
            ],
            answer: "`Opsi A` (Penilaian dampak regulasi / RIA berbasis bukti empiris sebelum pengesahan)",
            shortcutNote:
              "Setiap aturan tanpa kajian biaya-manfaat selalu membutuhkan instrumen `penilaian dampak regulasi berbasis bukti` (RIA).",
          },
        ],
        commonPitfall:
          "Tertukar pembagian kewenangan fiskal (`Kementerian Keuangan`) dan moneter (`Bank Indonesia`), atau tergoda memilih 'harmonisasi dihapus supaya cepat' dalam kasus kebijakan darurat.",
      },
      {
        stepNumber: "02",
        title: "Checks & Balances Presidensial & Perjanjian Internasional (#15 & #16)",
        explanation:
          "Soal `#15` dan `#16` membedah kontrol konstitusional DPR terhadap Presiden (`Pasal 7A-7B` & `Pasal 11 UUD 1945`). Pada Soal `#15`, sebagian parlemen ingin memakzulkan Presiden semata karena kebijakan subsidi dianggap tidak populer. Dalam **sistem presidensial** (`Pasal 7A-7B`), Presiden memiliki masa jabatan tetap dan TIDAK bisa dijatuhkan lewat mosi tidak percaya politik; DPR wajib membuktikan alasan **pelanggaran hukum tertentu** yang diuji melalui putusan **Mahkamah Konstitusi (MK)** sebelum dibawa ke MPR. Pada Soal `#16`, `Pasal 11 ayat (2)` (dipertegas Putusan MK 13/PUU-XVI/2018) memisahkan perjanjian berdampak luas/mengubah UU (disahkan **UU atas persetujuan DPR**) dari MoU teknis pelatihan antarkementerian (disahkan **eksekutif**).",
        formula:
          "Pemakzulan (`Pasal 7A-7B`): `DPR (2/3) → Putusan Hukum MK → Paripurna MPR` | Ratifikasi `Pasal 11(2)`: `Ubah UU/APBN = DPR (UU)` vs `Teknis = Eksekutif`",
        contrastive: {
          incorrectApproach:
            "Mengira DPR dapat menjatuhkan Presiden karena perbedaan arah kebijakan (sistem parlementer) atau mengira semua nota kesepahaman teknis antarkementerian wajib diratifikasi dengan undang-undang DPR.",
          correctApproach:
            "Uji dua saringan konstitusional: (1) pemakzulan hanya sah bila berdasar 6 alasan hukum Pasal 7A serta diputus MK; (2) persetujuan DPR pada perjanjian luar negeri hanya wajib bila membawa dampak luas bagi rakyat, APBN, atau perubahan UU.",
          reason:
            "Soal UUD 1945 modern gemar menguji Putusan MK penafsir pasal (MK tentang DPD dan perjanjian internasional) di balik kerangka kasus harian kementerian.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #15",
            timeTargetSec: 45,
            problem:
              "Sekelompok anggota parlemen mendesak rapat paripurna segera memberhentikan seorang presiden karena perbedaan tajam arah kebijakan subsidi energi yang dinilai tidak populer secara politis. Jika menelaah tata cara konstitusional pemberhentian presiden dalam masa jabatan menurut UUD NRI Tahun 1945, alasan utama usulan pemberhentian berbasis ketidaksetujuan kebijakan semata tidak sah adalah ...",
            options: [
              {
                id: "A",
                text: "Pemberhentian kepala negara merupakan keputusan internal kabinet yang tidak dapat diusulkan parlemen",
                isCorrect: false,
                trapReason: "Keliru: DPR memang berhak mengusulkan pemberhentian ke MPR, asalkan berdasar pelanggaran hukum Pasal 7A.",
              },
              {
                id: "B",
                text: "Pengadilan tata usaha negara memegang mandat utama membatalkan masa jabatan presiden beserta jajaran menteri",
                isCorrect: false,
                trapReason: "PTUN menguji sengketa administrasi/KTUN, bukan pemberhentian konstitusional Presiden.",
              },
              {
                id: "C",
                text: "Dewan perwakilan rakyat berhak menyelidiki pelaksanaan anggaran agar kebijakan subsidi energi berjalan efektif",
                isCorrect: false,
                trapReason: "Menyebut hak pengawasan anggaran umum, tidak menjawab alasan ketidaksahan usulan pemakzulan politik.",
              },
              {
                id: "D",
                text: "Usulan pemberhentian parlemen wajib memperoleh rekomendasi dewan pertahanan sebelum dibawa ke rapat paripurna",
                isCorrect: false,
                trapReason: "Tidak ada peran Dewan Pertahanan dalam alur impeachment Pasal 7B UUD 1945.",
              },
              {
                id: "E",
                text: "Pemberhentian wajib berdasar pelanggaran hukum tertentu dan diputus melalui sidang mahkamah konstitusi",
                isCorrect: true,
              },
            ],
            steps: [
              "Deteksi inti sengketa: 'memberhentikan presiden karena perbedaan arah kebijakan tidak populer secara politis'.",
              "Rujuk `Pasal 7A dan 7B UUD 1945`: pemberhentian wajib beralasan pelanggaran hukum spesifik (korupsi, suap, pengkhianatan, tindak pidana berat, tercela, tidak penuhi syarat).",
              "Pendapat DPR wajib diperiksa dan diputus oleh **Mahkamah Konstitusi** → `Opsi E`.",
            ],
            answer: "`Opsi E` (Wajib berdasar pelanggaran hukum tertentu & diputus sidang Mahkamah Konstitusi)",
            shortcutNote:
              "Setiap usul makzul karena 'kebijakan tak populer' selalu gugur karena `Pasal 7A-7B`: harus **pelanggaran hukum + putusan MK**.",
          },
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #16",
            timeTargetSec: 45,
            problem:
              "Pemerintah menandatangani dua kesepakatan internasional pada bulan yang sama: pertama, perjanjian perdagangan bebas kawasan yang mengharuskan perubahan undang-undang kepabeanan serta berdampak luas pada penerimaan negara; kedua, nota kesepahaman teknis pertukaran modul pelatihan vokasi antarkementerian. Mekanisme pengesahan konstitusional yang tepat terhadap kedua kesepakatan internasional tersebut adalah ...",
            options: [
              {
                id: "A",
                text: "Perjanjian pertama disahkan melalui undang-undang atas persetujuan DPR sedangkan nota kedua disahkan eksekutif",
                isCorrect: true,
              },
              {
                id: "B",
                text: "Perjanjian pertama disahkan melalui peraturan presiden secara langsung sedangkan nota kedua disetujui oleh DPR",
                isCorrect: false,
                trapReason: "Terbalik total: kesepakatan yang mengubah UU wajib lewat DPR, bukan Perpres langsung.",
              },
              {
                id: "C",
                text: "Perjanjian pertama dan nota teknis kedua sama-sama disahkan melalui undang-undang atas persetujuan penuh DPR",
                isCorrect: false,
                trapReason: "Nota teknis pertukaran modul antarkementerian tidak membebani APBN mendasar sehingga tak perlu UU DPR.",
              },
              {
                id: "D",
                text: "Perjanjian pertama dan nota teknis kedua sama-sama disahkan melalui peraturan presiden sebagai hak prerogatif",
                isCorrect: false,
                trapReason: "Melanggar Pasal 11 ayat (2) karena mengabaikan DPR pada perjanjian yang mengubah UU kepabeanan.",
              },
              {
                id: "E",
                text: "Perjanjian pertama disahkan melalui ketetapan MPR secara resmi sedangkan nota kedua disahkan menteri terkait",
                isCorrect: false,
                trapReason: "MPR pasca-amandemen tidak lagi meratifikasi perjanjian perdagangan internasional.",
              },
            ],
            steps: [
              "Klasifikasi perjanjian 1 (perdagangan bebas, ubah UU kepabeanan, dampak luas penerimaan): syarat `Pasal 11 ayat (2)` terpenuhi → **UU persetujuan DPR**.",
              "Klasifikasi perjanjian 2 (MoU teknis pertukaran modul pelatihan antarkementerian): tidak mengubah UU & tak bebani negara → **eksekutif**.",
              "Gabungkan keduanya sesuai `Putusan MK No. 13/PUU-XVI/2018` jo. `UU No. 24/2000` → `Opsi A`.",
            ],
            answer: "`Opsi A` (Perjanjian 1 via UU persetujuan DPR; nota teknis 2 oleh eksekutif)",
            shortcutNote:
              "Rumus cepat Pasal 11 UUD 1945: `Ubah UU / Beban Rakyat = DPR (UU)`; `MoU Teknis = Eksekutif`.",
          },
        ],
        commonPitfall:
          "Mengira semua perjanjian internasional cukup diteken Presiden (Pasal 11 ayat 1 saja) atau sebaliknya semua harus dibahas di DPR padahal hanya MoU pelatihan teknis.",
      },
      {
        stepNumber: "03",
        title: "Batas Legislasi DPD dalam Sistem Bikameral Lunak (#17)",
        explanation:
          "Soal `#17` menguji garis halus kewenangan legislasi Dewan Perwakilan Daerah (`Pasal 22D jo. Pasal 20 ayat 2 UUD 1945` dan `Putusan MK No. 92/PUU-X/2012`). Untuk RUU tertentu seperti perimbangan keuangan pusat-daerah, DPD berhak **mengajukan RUU dan ikut membahasnya sejak pembicaraan tingkat pertama** secara tripartit bersama DPR dan Presiden. Namun pada fase pengesahan akhir (**persetujuan bersama** menjadi undang-undang), konstitusi tetap memegangkannya secara eksklusif kepada **DPR dan Presiden**.",
        formula:
          "Tingkat I RUU Daerah: `DPR + Presiden + DPD (Setara Bahas)` | Persetujuan Akhir UU: `DPR + Presiden` (DPD Tanpa Hak Veto)",
        contrastive: {
          incorrectApproach:
            "Memilih DPD memiliki hak veto atau hak persetujuan setara DPR, atau meremehkan DPD seolah hanya mengawasi pasca-UU disahkan.",
          correctApproach:
            "Kunci formula bikameral lunak Indonesia pasca-Putusan MK 92/2012: **ikut membahas di tingkat pertama, tidak memegang persetujuan akhir pengesahan UU**.",
          reason:
            "Pengecoh klasik memelintir posisi DPD menjadi terlalu kuat (seperti Senat AS berhak veto) atau terlalu lemah (tanpa hak ikut membahas tingkat I).",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #17",
            timeTargetSec: 45,
            problem:
              "Dalam pembahasan rancangan undang-undang tentang perimbangan keuangan pusat dan daerah, Dewan Perwakilan Daerah aktif menyampaikan daftar inventarisasi masalah sejak pembicaraan tingkat pertama. Menjelang pengambilan keputusan akhir, sebagian anggota DPD menuntut agar rancangan tidak dapat disahkan tanpa persetujuan bersama pimpinan DPD. Penilaian ketatanegaraan yang tepat mengenai batas peran DPD dalam proses tersebut adalah ...",
            options: [
              {
                id: "A",
                text: "DPD memiliki hak persetujuan bersama setara dengan DPR khusus untuk rancangan undang-undang keuangan daerah",
                isCorrect: false,
                trapReason: "Pasal 20 ayat (2) menetapkan persetujuan bersama tetap dipegang DPR dan Presiden saja.",
              },
              {
                id: "B",
                text: "DPD hanya berwenang melakukan pengawasan pascapengesahan tanpa hak terlibat pada pembicaraan tingkat pertama",
                isCorrect: false,
                trapReason: "Putusan MK 92/2012 justru menjamin hak DPD terlibat aktif sejak pembicaraan tingkat pertama.",
              },
              {
                id: "C",
                text: "DPD berhak ikut membahas pada tingkat pertama namun persetujuan akhir tetap dipegang oleh DPR dan Presiden",
                isCorrect: true,
              },
              {
                id: "D",
                text: "DPD memiliki hak veto suspensif untuk menunda pengesahan rancangan undang-undang selama satu masa persidangan",
                isCorrect: false,
                trapReason: "UUD NRI 1945 tidak menganut hak veto suspensif bagi DPD.",
              },
              {
                id: "E",
                text: "DPD berwenang membawa rancangan yang belum disetujui ke Mahkamah Konstitusi untuk disahkan sebagai undang-undang",
                isCorrect: false,
                trapReason: "MK menguji konstitusionalitas UU yang sudah ada, bukan mengesahkan RUU.",
              },
            ],
            steps: [
              "Baca inti tuntutan soal: anggota DPD menuntut persetujuan bersama sebelum RUU perimbangan keuangan disahkan.",
              "Uji dengan `Pasal 22D` & `Pasal 20(2)` jo. `Putusan MK 92/PUU-X/2012`: DPD kuat di pengajuan & pembahasan tingkat I, tetapi persetujuan akhir hanya DPR dan Presiden.",
              "Pilih satu-satunya opsi berimbang (`Opsi C`).",
            ],
            answer: "`Opsi C` (DPD ikut membahas tingkat I; persetujuan akhir tetap di DPR & Presiden)",
            shortcutNote:
              "Rumus DPD = `Soft Bicameral`: **Bahas bersama di Tingkat I (YA) | Ketok palu persetujuan bersama (Hanya DPR + Presiden)**.",
          },
        ],
        commonPitfall:
          "Membayangkan DPD punya hak setara Senat di negara federal, atau sebaliknya lupa bahwa MK sudah mengembalikan hak pembahasan Tingkat I bagi DPD.",
      },
      {
        stepNumber: "04",
        title: "Arsitektur Interoperabilitas SPBE & Once-Only Principle (#18)",
        explanation:
          "Soal `#18` menghubungkan prinsip tata kelola modern dengan **Perpres No. 95 Tahun 2018 tentang SPBE** jo. Satu Data Indonesia. Masalah di lapangan: 12 dinas membangun aplikasi terpisah (*silo*) sehingga warga harus mengunggah KTP dan dokumen berkali-kali. Perbaikannya bukanlah menambah aplikasi lagi, mencetak berkas, atau menyerahkan server kependudukan ke swasta, melainkan **interoperabilitas pertukaran data terstandar lintas unit** berbasis prinsip *once-only* (dokumen warga cukup disampaikan satu kali).",
        formula:
          "Silo 12 Aplikasi Dinas → `Interoperabilitas Pertukaran Data Terstandar (Once-Only Principle)` | Perpres 95/2018 SPBE",
        contrastive: {
          incorrectApproach:
            "Menyerahkan server basis data kependudukan ke swasta atau menyuruh warga mencetak berkas PDF untuk dicek ulang petugas.",
          correctApproach:
            "SPBE modern menyelesaikan fragmentasi portal lewat **integrasi proses bisnis & pertukaran data terstandar antarinstansi pemerintah**, sehingga keamanan data tetap dikelola negara dan beban warga terpangkas.",
          reason:
            "Setiap soal transformasi digital pemerintahan selalu menguji efisiensi prinsip *once-only* dan kedaulatan pengelolaan data negara.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #18",
            timeTargetSec: 35,
            problem:
              "Dua belas dinas di suatu pemerintah daerah masing-masing membangun aplikasi pelayanan sendiri yang tidak terhubung satu sama lain sehingga warga tetap wajib mengunggah ulang kartu identitas dan dokumen perizinan yang sama di setiap portal. Apabila ditinjau dari arah kebijakan sistem pemerintahan berbasis elektronik nasional, pembenahan arsitektur layanan yang paling tepat adalah ...",
            options: [
              {
                id: "A",
                text: "Mewajibkan warga mencetak berkas digital dari kedua belas aplikasi supaya petugas loket meneliti ulang",
                isCorrect: false,
                trapReason: "Mundur ke alur kertas yang justru menambah birokrasi.",
              },
              {
                id: "B",
                text: "Menambah tiga aplikasi baru di masing-masing kecamatan supaya warga memiliki pilihan menu tambahan",
                isCorrect: false,
                trapReason: "Memperparah proliferasi dan fragmentasi aplikasi dinas.",
              },
              {
                id: "C",
                text: "Menyerahkan server basis data kependudukan daerah kepada penyedia aplikasi swasta untuk pemeliharaan rutin",
                isCorrect: false,
                trapReason: "Melanggar tata kelola kedaulatan dan keamanan data pribadi kependudukan di server publik/PDN.",
              },
              {
                id: "D",
                text: "Mewujudkan pertukaran data terstandar lintas unit sehingga dokumen warga cukup disampaikan satu kali",
                isCorrect: true,
              },
              {
                id: "E",
                text: "Mengembalikan pengurusan perizinan ke sistem antrean berkas kertas untuk mencegah gangguan server daring",
                isCorrect: false,
                trapReason: "Menolak digitalisasi SPBE alih-alih membenahi arsitektur integrasi.",
              },
            ],
            steps: [
              "Identifikasi keluhan utama: 12 portal dinas terputus memaksa warga unggah dokumen berulang.",
              "Rujuk `Perpres No. 95/2018 (SPBE)` & `Perpres 39/2019 (Satu Data)`: kuncinya **interoperabilitas & sekali unggah (once-only)**.",
              "Pilih `Opsi D`.",
            ],
            answer: "`Opsi D` (Pertukaran data terstandar lintas unit agar dokumen cukup sekali unggah)",
            shortcutNote:
              "Masalah 'banyak aplikasi tidak terhubung + unggah ulang berkas' selalu berjawab `interoperabilitas / pertukaran data satu kali`.",
          },
        ],
        commonPitfall:
          "Keliru memilih opsi menyerahkan pengelolaan basis data kependudukan kepada vendor swasta karena tampak 'profesional', padahal data kependudukan wajib berada dalam pengendalian pemerintah.",
      },
    ],
    strategyLadder: {
      basicLabel: "Basic (Cari Lembaga)",
      basic: "Tandai lembaga atau instrumen kunci di soal: Bank Indonesia, DPR/MK/MPR, DPD, atau arsitektur SPBE.",
      standardLabel: "Standard (Kunci Pasal)",
      standard: "Pasangkan dengan `Pasal 23D` (independen), `Pasal 7A-7B` (pemakzulan hukum+MK), `Pasal 11(2)` (ratifikasi), `Pasal 22D` (DPD).",
      shortcutLabel: "Shortcut (< 30 Detik)",
      shortcut: "Makzul kebijakan → tolak; MoU teknis vs ubah UU → eksekutif vs DPR; DPD → bahas tingkat I tanpa persetujuan akhir.",
      analysis: "Pahami logika Putusan MK 13/2018 & 92/2012 agar tidak terjebak tafsir sempit atau kewenangan berlebih.",
    },
    decisionTree: [
      {
        step: "Tahap 1 · Cek Sifat Keputusan Negara",
        question: "Apakah kasus menyangkut hubungan DPR-Presiden atau Bank Sentral?",
        branches: [
          {
            condition: "Usul makzul Presiden karena kebijakan tidak populer",
            outcome: "Tidak Sah (Pasal 7A-7B)",
            rule: "Wajib beralasan pelanggaran hukum tertentu & diputus MK terlebih dahulu.",
          },
          {
            condition: "Instruksi kementerian memaksa Bank Sentral cetak uang defisit",
            outcome: "Ditolak (Pasal 23D Independen)",
            rule: "Kebijakan moneter menjaga Rupiah bebas dari campur tangan fiskal langsung.",
          },
        ],
      },
      {
        step: "Tahap 2 · Ratifikasi & Legislasi Daerah",
        question: "Apakah perjanjian mengubah UU / RUU terkait keuangan pusat-daerah?",
        branches: [
          {
            condition: "Perjanjian ubah UU vs MoU pelatihan teknis antarkementerian",
            outcome: "UU (DPR) vs Pengesahan Eksekutif",
            rule: "Hanya perjanjian berdampak luas/mengubah UU (Pasal 11 ayat 2) yang wajib disahkan lewat UU dengan DPR.",
          },
          {
            condition: "DPD ikut membahas RUU perimbangan keuangan pusat-daerah",
            outcome: "Hadir Tingkat I, Ketok Palu DPR+Presiden",
            rule: "DPD membahas sejajar sejak tingkat I, namun persetujuan bersama tetap hanya DPR dan Presiden.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Pilar Negara UUD 1945 + tata kelola regulasi (RIA, SPBE) adalah poros utama TWK hukum tata negara modern.",
      bumnApplication:
        "Memahami independensi otoritas moneter, perjanjian dagang, dan integrasi data mendukung analisis risiko regulasi korporasi.",
      lpdpScoringImpact:
        "Ketepatan merujuk sistem presidensial, MK, dan good governance memperkuat kualitas argumen kebijakan publik saat wawancara.",
    },
    questions: [
      {
        id: "m27-q1",
        difficulty: "Dasar",
        question:
          "Menurut `Pasal 23D UUD NRI 1945`, mengapa Bank Indonesia berhak menolak instruksi kementerian mencetak uang demi menutup proyek daerah?",
        options: [
          "Suku bunga acuan harus disetujui asosiasi bank swasta nasional dahulu",
          "Pencetakan uang kertas merupakan wewenang rapat paripurna DPR RI",
          "Bank sentral hanya boleh mengelola uang logam dan perizinan loket",
          "Bank sentral bersifat independen guna menjaga stabilitas nilai Rupiah",
        ],
        correctAnswer: "Bank sentral bersifat independen guna menjaga stabilitas nilai Rupiah",
        ruleReference: "Pasal 23D UUD NRI 1945 & UU P2SK",
        explanation:
          "Independensi bank sentral melindungi stabilitas nilai mata uang dari tekanan pembiayaan defisit fiskal.",
      },
      {
        id: "m27-q2",
        difficulty: "Menengah",
        question:
          "Dalam sistem presidensial `Pasal 7A-7B UUD 1945`, usulan pemberhentian Presiden oleh DPR sah apabila memenuhi dua syarat kunci yakni ...",
        options: [
          "Mendapat rekomendasi tertulis Dewan Pertahanan sebelum sidang paripurna MPR",
          "Diajukan oleh hakim Pengadilan Tata Usaha Negara sebagai sengketa kabinet",
          "Berdasar pelanggaran hukum tertentu serta diputus melalui sidang Mahkamah Konstitusi",
          "Mencapai mosi tidak percaya mayoritas atas kebijakan subsidi yang tidak populer",
        ],
        correctAnswer:
          "Berdasar pelanggaran hukum tertentu serta diputus melalui sidang Mahkamah Konstitusi",
        ruleReference: "Pasal 7A & 7B UUD NRI 1945",
        explanation:
          "Presiden tidak dapat diberhentikan sekadar karena perbedaan kebijakan politik; DPR harus membuktikan pelanggaran hukum ke MK.",
      },
      {
        id: "m27-q3",
        difficulty: "Menengah",
        question:
          "Sesuai `Pasal 11 ayat (2)` dan `Putusan MK No. 13/PUU-XVI/2018`, perjanjian dagang yang mengubah UU kepabeanan disahkan dengan ...",
        options: [
          "Undang-undang atas persetujuan DPR untuk semua MoU teknis termasuk modul diklat",
          "Undang-undang atas persetujuan DPR, sedangkan MoU teknis pelatihan disahkan eksekutif",
          "Peraturan Presiden langsung tanpa DPR untuk seluruh kesepakatan perdagangan bebas",
          "Ketetapan MPR setelah mendapat persetujuan bersama pimpinan DPD dan DPR",
        ],
        correctAnswer:
          "Undang-undang atas persetujuan DPR, sedangkan MoU teknis pelatihan disahkan eksekutif",
        ruleReference: "Pasal 11(2) UUD 1945 & Putusan MK 13/2018",
        explanation:
          "Perjanjian yang berdampak luas bagi rakyat atau mengubah UU wajib disahkan UU dengan persetujuan DPR; MoU teknis cukup oleh eksekutif.",
      },
      {
        id: "m27-q4",
        difficulty: "Lanjutan",
        question:
          "Pasca-Putusan MK No. 92/PUU-X/2012, kedudukan DPD dalam RUU perimbangan keuangan pusat-daerah adalah ...",
        options: [
          "Ikut membahas sejak tingkat pertama, namun persetujuan akhir tetap dipegang DPR dan Presiden",
          "Memiliki hak persetujuan bersama setara penuh dengan DPR dan hak veto suspensif",
          "Tidak berhak membahas di tingkat pertama karena hanya mengawasi pasca-undang-undang",
          "Berwenang mengajukan RUU yang mandek ke MK untuk langsung disahkan menjadi UU",
        ],
        correctAnswer:
          "Ikut membahas sejak tingkat pertama, namun persetujuan akhir tetap dipegang DPR dan Presiden",
        ruleReference: "Pasal 22D jo. Pasal 20(2) UUD 1945 & Putusan MK 92/2012",
        explanation:
          "Indonesia menganut bikameral lunak: DPD membahas tripartit hingga sebelum pengambilan persetujuan akhir oleh DPR dan Presiden.",
      },
      {
        id: "m27-q5",
        difficulty: "Dasar",
        question:
          "Solusi utama menurut `Perpres No. 95/2018 (SPBE)` untuk mengatasi 12 aplikasi dinas pemda yang membuat warga mengunggah KTP berulang adalah ...",
        options: [
          "Menambah aplikasi khusus kecamatan dan menyerahkan database kependudukan ke swasta",
          "Mengembalikan semua perizinan menjadi antrean kertas agar server tidak terganggu",
          "Interoperabilitas pertukaran data terstandar lintas unit dengan prinsip sekali unggah",
          "Mencetak berkas PDF dari 12 portal agar dicek manual oleh petugas loket",
        ],
        correctAnswer:
          "Interoperabilitas pertukaran data terstandar lintas unit dengan prinsip sekali unggah",
        ruleReference: "Perpres No. 95/2018 (SPBE) & Satu Data Indonesia",
        explanation:
          "Prinsip once-only dan interoperabilitas memutus silo portal dinas sehingga warga cukup menyerahkan data satu kali.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m27-err1",
        flawLocation: "Mekanisme Ratifikasi MoU Teknis vs Traktat Ekonomi",
        flawedWork:
          "Mengklasifikasikan MoU pertukaran modul diklat vokasi antarkementerian harus disahkan melalui UU bersama DPR supaya aman.",
        correctedWork:
          "Hanya perjanjian berdampak luas, membebani keuangan negara, atau mengubah UU yang wajib disahkan UU dengan persetujuan DPR; MoU teknis disahkan eksekutif.",
        reason: "Putusan MK 13/2018 menegaskan batas efektivitas diplomasi teknis agar DPR berfokus pada traktat berdampak mendasar.",
      },
      {
        id: "m27-err2",
        flawLocation: "Posisi DPD di Pengambilan Keputusan Tingkat II",
        flawedWork:
          "Menyatakan RUU otonomi/keuangan daerah batal sah apabila pimpinan DPD tidak ikut menandatangani persetujuan akhir.",
        correctedWork:
          "DPD ikut membahas RUU sejak tingkat pertama, namun persetujuan bersama mengesahkan UU secara konstitusional tetap DPR dan Presiden.",
        reason: "Jangan mencampur hak ikut membahas RUU (DPD hadir) dengan hak persetujuan pengesahan bersama (Pasal 20 ayat 2).",
      },
    ],
  },
  {
    id: "mod-28-skd-twk-belanegara",
    moduleNumber: 28,
    phaseNumber: 7,
    phaseName: "Fase 7: Bedah Tryout SKD TWK (Paket 1 · 30 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 6 Soal TWK",
    tone: "c-crimson",
    title: "TWK · Bela Negara, Sejarah & Ketahanan Bangsa",
    subtitle:
      "Bedah 6 soal Paket 1: Dekrit Presiden 1959, kedaulatan Rupiah di perbatasan, algoritma polarisasi digital, keteladanan HB IX, partisipasi warga perbatasan, dan pengabdian dokter pulau terluar.",
    levelBadge: "Fase 7 · Bedah TWK #19-24",
    estimatedMinutes: 20,
    linkedExerciseType: "Indonesian History",
    tags: [
      "skd",
      "bedah paket 1",
      "twk",
      "bela negara",
      "sejarah",
      "ketahanan bangsa",
      "pengabdian profesi",
    ],
    mentalModelIntro:
      "Pada Soal `#19` sampai `#24` Paket 1, konsep sejarah dan Bela Negara diuji bukan sebagai hafalan tahun perang, melainkan **penarikan prinsip ketahanan bangsa untuk situasi ASN abad ke-21**. Pelajaran dari kebuntuan Konstituante 1950-an (#19) diterjemahkan menjadi kesetiaan menjaga efektivitas konstitusi; penerbitan ORI diterjemahkan menjadi kedaulatan Rupiah & QRIS di kawasan perbatasan (#20); Sumpah Pemuda diterjemahkan menjadi literasi digital menjaga bahasa persatuan tanpa membunuh bahasa daerah (#21); pengorbanan Sri Sultan HB IX menjadi solidaritas fiskal antardaerah (#22); layanan bersih di perbatasan menjadi benteng kepercayaan publik (#23); dan dokter muda pulau terluar menjadi bukti pengabdian profesi ASN (#24).\n\nKunci menguasai tema ini merujuk pada `Pasal 7 ayat (3) UU No. 23 Tahun 2019` tentang **5 Nilai Dasar Bela Negara**: Cinta Tanah Air, Sadar Berbangsa & Bernegara, Setia pada Pancasila sebagai Ideologi Negara, Rela Berkorban untuk Bangsa & Negara, serta Kemampuan Awal Bela Negara melalui jalur **pengabdian sesuai profesi**.",
    goldenRules: [
      "Bela Negara ASN beroperasi lewat **ancaman nonmiliter**: penjagaan kedaulatan Rupiah & QRIS (ekonomi), literasi ruang digital (sosial budaya), serta layanan bebas pungli (kepercayaan publik).",
      "Dalam ketahanan sosial budaya, merawat bahasa Indonesia baku **tidak boleh menyeragamkan atau menghapus istilah lokal** (harus berprinsip Bhinneka Tunggal Ika).",
      "Pelajaran sejarah Konstituante-Dekrit 1959 dan keteladanan Sri Sultan HB IX selalu menekankan **kesetiaan konstitusi** serta **mendahulukan keutuhan NKRI di atas ego golongan atau fiskal daerah**.",
      "Wujud nilai **rela berkorban** aparatur di daerah 3T ialah menempatkan hak layanan warga perbatasan di atas kenyamanan pribadi dan kemewahan fasilitas kota.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Pelajaran Konstituante 1959 & Kedaulatan Rupiah (#19 & #20)",
        explanation:
          "Soal `#19` mengaitkan episode kebuntuan Konstituante menjelang Dekrit 5 Juli 1959 dengan tanggung jawab menjaga fungsi konstitusi: lembaga negara harus berjalan konstruktif menjaga tertib hukum dasar agar krisis nasional tidak terjadi. Sementara Soal `#20` membawa semangat kedaulatan moneter sejak Oeang Republik Indonesia (ORI) ke perbatasan modern: edukasi wajib Rupiah dan perluasan **QRIS nasional** (merujuk `UU No. 7/2011 tentang Mata Uang`) bukan sekadar pembaruan alat kasir, melainkan **Bela Negara nonmiliter bidang ekonomi moneter**.",
        diagram: {
          kind: "pancasila-pillars",
          title: "Pilar Ketahanan Bangsa & 5 Nilai Bela Negara dalam Kasus Paket 1",
          caption:
            "Hubungkan pilar persatuan ideologi Pancasila dengan 5 Nilai Dasar Bela Negara nonmiliter di bidang moneter, digital, fiskal, dan layanan 3T.",
        },
        formula:
          "Sejarah Konstituante 1959: `Jaga Tertib Konstitusi & Fungsi Lembaga` | QRIS & Rupiah Perbatasan: `Bela Negara Ekonomi Moneter (UU 7/2011)`",
        contrastive: {
          incorrectApproach:
            "Mereduksi perluasan QRIS dan edukasi Rupiah di daerah wisata perbatasan menjadi sekadar adaptasi kasir digital atau ketertiban pajak daerah (#20).",
          correctApproach:
            "Bila soal mempertemukan penggunaan mata uang asing dan dompet digital asing dengan edukasi Rupiah + QRIS otoritas moneter, skalanya adalah **kedaulatan negara bidang ekonomi moneter**.",
          reason:
            "Opsi pengecoh pada Bela Negara selalu memperkecil isu bernegara (kedaulatan mata uang, ketahanan budaya) menjadi sekadar isu teknis operasional toko atau arsip kantor.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #19",
            timeTargetSec: 40,
            problem:
              "Kebuntuan sidang dewan konstituante pada pengujung dasawarsa 1950-an memicu krisis kepercayaan yang berujung lahirnya dekrit kepala negara untuk kembali memberlakukan undang-undang dasar proklamasi. Pelajaran mendasar mengenai kesetiaan aparatur terhadap konstitusi negara dari episode ketatanegaraan tersebut adalah ...",
            options: [
              {
                id: "A",
                text: "Kebuntuan perbedaan partai politik dibiarkan berjalan lama hingga lembaga pemerintahan tidak berfungsi penuh",
                isCorrect: false,
                trapReason: "Membiarkan kebuntuan lembaga pemerintahan justru pemicu krisis ketatanegaraan.",
              },
              {
                id: "B",
                text: "Aturan konstitusi tertulis mudah diubah sewaktu-waktu melalui surat keputusan rapat koordinasi menteri",
                isCorrect: false,
                trapReason: "Menyalahi hierarki: konstitusi hanya diubah lewat mekanisme MPR Pasal 37 UUD 1945.",
              },
              {
                id: "C",
                text: "Penjagaan tertib hukum dasar dan efektivitas lembaga negara mencegah krisis nasional yang tidak diinginkan",
                isCorrect: true,
              },
              {
                id: "D",
                text: "Aparatur sipil berhak mengambil sikap netral pasif meski fungsi pelayanan dasar masyarakat terhenti lama",
                isCorrect: false,
                trapReason: "ASN tidak boleh pasif saat layanan dasar terhenti; kewajiban konstitusional menuntut pelayanan aktif.",
              },
              {
                id: "E",
                text: "Lembaga perwakilan rakyat cukup bersidang lima tahun sekali supaya biaya rapat legislasi dapat dihemat",
                isCorrect: false,
                trapReason: "Melumpuhkan fungsi pengawasan dan legislasi parlemen secara berkala.",
              },
            ],
            steps: [
              "Baca konteks sejarah: kebuntuan Konstituante 1950-an → krisis kepercayaan → Dekrit 5 Juli 1959 kembali ke UUD 1945.",
              "Cari pelajaran tata negara konstruktif bagi ketahanan bangsa.",
              "Kunci `Opsi C` (menjaga tertib hukum dasar dan efektivitas lembaga mencegah krisis nasional).",
            ],
            answer: "`Opsi C` (Penjagaan tertib hukum dasar & efektivitas lembaga negara mencegah krisis)",
            shortcutNote:
              "Episode Konstituante 1959 selalu menyorot bahaya kelumpuhan lembaga negara → pilih opsi menjaga `tertib konstitusi + efektivitas kerja`.",
          },
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #20",
            timeTargetSec: 45,
            problem:
              "Di kawasan wisata perbatasan yang ramai dikunjungi pelancong mancanegara, sejumlah pelaku usaha mulai terbiasa menerima pembayaran harian dengan mata uang asing serta dompet digital luar negeri yang belum terdaftar di dalam negeri. Aparatur daerah bersama otoritas moneter lalu memperluas kanal pembayaran QRIS nasional, mengedukasi kewajiban transaksi rupiah, serta memudahkan gerai penukaran valuta resmi. Dimensi pengabdian kenegaraan utama dalam langkah itu adalah ...",
            options: [
              {
                id: "A",
                text: "Integritas tata kelola kas daerah yang memastikan pencatatan pajak dan retribusi bebas selisih.",
                isCorrect: false,
                trapReason: "Memperkecil isu kedaulatan mata uang nasional seolah hanya soal pembukuan pajak daerah.",
              },
              {
                id: "B",
                text: "Nasionalisme simbolik yang menumbuhkan kebanggaan estetika gambar pahlawan serta budaya uang.",
                isCorrect: false,
                trapReason: "Menyorot gambar uang (estetika), bukan fungsi kedaulatan transaksi resmi nasional.",
              },
              {
                id: "C",
                text: "Bela negara bidang ekonomi moneter pada kedaulatan rupiah yang menopang transaksi resmi daerah.",
                isCorrect: true,
              },
              {
                id: "D",
                text: "Adaptasi teknologi layanan yang memfokuskan pembaruan perangkat kasir dan catatan dagang digital.",
                isCorrect: false,
                trapReason: "Mereduksi kebijakan BI + QRIS perbatasan menjadi sekadar ganti mesin kasir toko.",
              },
              {
                id: "E",
                text: "Ketahanan pariwisata perbatasan untuk mengatur pembatasan kunjungan serta transaksi pelancong.",
                isCorrect: false,
                trapReason: "Tujuan langkah itu bukan membatasi turis, melainkan memfasilitasi transaksi sah berbasis Rupiah.",
              },
            ],
            steps: [
              "Cermati kata masalah: 'pembayaran mata uang asing & dompet digital asing belum terdaftar' di kawasan perbatasan.",
              "Amati langkah gabungan otoritas moneter: perluas QRIS nasional + edukasi kewajiban Rupiah (`UU 7/2011`).",
              "Pilih dimensi Bela Negara nonmiliter paling tepat: kedaulatan rupiah bidang ekonomi moneter (`Opsi C`).",
            ],
            answer: "`Opsi C` (Bela negara ekonomi moneter menjaga kedaulatan Rupiah)",
            shortcutNote:
              "Setiap skenario 'mata uang asing/QRIS perbatasan + Rupiah wajib' kuncinya selalu **Kedaulatan Rupiah / Bela Negara Moneter**.",
          },
        ],
        commonPitfall:
          "Memilih opsi yang terdengar modern ('adaptasi teknologi mesin kasir digital') saat soal sebenarnya sedang menanya nilai kedaulatan mata uang di daerah perbatasan.",
      },
      {
        stepNumber: "02",
        title: "Ketahanan Sosial Budaya Digital & Solidaritas HB IX (#21 & #22)",
        explanation:
          "Soal `#21` dan `#22` menguji dua pilar ketahanan bangsa: ruang informasi budaya digital dan kesatuan fiskal antardaerah. Pada Soal `#21`, portal literasi lintas pulau menyajikan berita terverifikasi dalam bahasa Indonesia baku **tanpa menghilangkan kekayaan istilah lokal** untuk melawan sekat algoritma dan erosi bahasa daerah. Rumus Bhinneka Tunggal Ika selalu menyatukan penguatan bahasa persatuan dengan pelestarian keragaman lokal (anti-penyeragaman!). Pada Soal `#22`, keteladanan **Sri Sultan Hamengkubuwono IX** yang menopang kelangsungan Republik diterjemahkan dalam kesatuan fiskal modern: provinsi kaya sumber daya alam bersedia bersinergi lewat dana perimbangan demi pemerataan kabupaten perbatasan.",
        formula:
          "Ruang Digital: `Bahasa Baku + Istilah Lokal + Terverifikasi` = Ketahanan Sosbud | Keteladanan HB IX: `Solidaritas NKRI > Ego Fiskal Daerah`",
        contrastive: {
          incorrectApproach:
            "Memilih penyeragaman tuturan daerah agar seragam (#21), atau mengecilkan langkah solidaritas dana perimbangan sebagai sekadar digitalisasi pajak provinsi (#22).",
          correctApproach:
            "Jaga keseimbangan konstitusional: bahasa Indonesia memperkuat persatuan **sambil merawat istilah daerah** (`Pasal 32 ayat 2` & `Pasal 36`), sedangkan teladan HB IX melampaui ego otonomi daerah demi pemerataan nasional.",
          reason:
            "Pengecoh paling berbahaya di #21 menyematkan kata manis 'penguatan persatuan media' di ekor kalimat yang sebenarnya mengandung pelanggaran Bhinneka Tunggal Ika (`penyeragaman budaya`).",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #21",
            timeTargetSec: 45,
            problem:
              "Menghadapi algoritma media sosial yang memperlebar sekat percakapan antarwilayah sekaligus menggerus kosakata bahasa daerah dan ketertiban bahasa nasional, tim penyiaran publik membangun portal literasi lintas pulau yang menyajikan liputan daerah terverifikasi dalam bahasa Indonesia baku tanpa menghilangkan kekayaan istilah lokal. Kontribusi tersebut paling tepat dikategorikan sebagai penguatan ...",
            options: [
              {
                id: "A",
                text: "Ketahanan sosial budaya nonmiliter untuk memelihara bahasa persatuan serta kelestarian budaya daerah.",
                isCorrect: true,
              },
              {
                id: "B",
                text: "Penyeragaman ekspresi budaya daerah menuju ragam tuturan tunggal serta penguatan persatuan media.",
                isCorrect: false,
                trapReason: "Jebakan fatal: 'penyeragaman' bertentangan dengan kalimat 'tanpa menghilangkan istilah lokal' dan Bhinneka Tunggal Ika.",
              },
              {
                id: "C",
                text: "Kemandirian ekonomi industri penyiaran kreatif dan perluasan daya saing portal publik di kawasan.",
                isCorrect: false,
                trapReason: "Menyorot laba/daya saing industri penyiaran, bukan jati diri bahasa dan integrasi sosial budaya.",
              },
              {
                id: "D",
                text: "Ketertiban hukum penyiaran digital yang memfokuskan pendaftaran izin usaha serta redaksi berita.",
                isCorrect: false,
                trapReason: "Soal membahas literasi bahasa & budaya lintas pulau, bukan izin administrasi redaksi.",
              },
              {
                id: "E",
                text: "Kedaulatan infrastruktur pemancar siaran dan perluasan jangkauan frekuensi televisi di perbatasan.",
                isCorrect: false,
                trapReason: "Menyempitkan konten literasi menjadi hardware pemancar televisi.",
              },
            ],
            steps: [
              "Cek syarat ganda soal: bahasa Indonesia baku (persatuan) + tanpa menghapus istilah daerah (keragaman).",
              "Gugurkan langsung `Opsi B` karena kata 'penyeragaman menuju ragam tunggal' merusak Bhinneka Tunggal Ika.",
              "Pilih dimensi Bela Negara nonmiliter sosial budaya yang memelihara kedua sisi sekaligus (`Opsi A`).",
            ],
            answer: "`Opsi A` (Ketahanan sosial budaya nonmiliter pelihara bahasa persatuan & budaya daerah)",
            shortcutNote:
              "Coret seketika opsi mana pun yang mengandung kata `penyeragaman budaya` di soal TWK!",
          },
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #22",
            timeTargetSec: 45,
            problem:
              "Terinspirasi keteladanan Sri Sultan Hamengkubuwono IX yang menempatkan kedaulatan dan kelangsungan Republik di atas hak istimewa kekuasaan lokal, seorang pimpinan provinsi berpendapatan sumber daya alam tinggi secara sukarela mengintegrasikan data penerimaan daerahnya ke sistem dana perimbangan nasional agar pembangunan infrastruktur dasar di kabupaten perbatasan ikut terangkat. Prinsip kebangsaan yang paling kuat tercermin dari keputusan tersebut adalah ...",
            options: [
              {
                id: "A",
                text: "Menempatkan solidaritas negara kesatuan dan pemerataan wilayah di atas ego fiskal kedaerahan.",
                isCorrect: true,
              },
              {
                id: "B",
                text: "Mendorong digitalisasi tata kelola penerimaan daerah agar efisiensi pelaporan pajak meningkat.",
                isCorrect: false,
                trapReason: "Digitalisasi pelaporan hanyalah alat teknis, bukan semangat solidaritas nasional yang diangkat soal.",
              },
              {
                id: "C",
                text: "Memperkuat pengawasan anggaran pendapatan provinsi agar penggunaan dana komoditas bebas bocor.",
                isCorrect: false,
                trapReason: "Pengawasan internal positif, tetapi mengabaikan dimensi berbagi kemajuan ke kabupaten perbatasan.",
              },
              {
                id: "D",
                text: "Mengembangkan kemitraan ekonomi antarprovinsi guna memperluas jejaring perdagangan komoditas.",
                isCorrect: false,
                trapReason: "Konteksnya integrasi dana perimbangan nasional demi perbatasan, bukan perdagangan komoditas antargubernur.",
              },
              {
                id: "E",
                text: "Menjaga kearifan tradisi kepemimpinan lokal dalam menata hubungan budaya masyarakat provinsi.",
                isCorrect: false,
                trapReason: "Terlalu sempit pada budaya lokal, terbalik dengan semangat melepaskan ego hak istimewa demi Republik.",
              },
            ],
            steps: [
              "Tangkap analogi historis: pengorbanan hak istimewa lokal Sri Sultan HB IX demi Republik → integrasi data SDA provinsi kaya untuk perimbangan daerah perbatasan.",
              "Tanya intinya: apa nilai kebangsaan yang menonjol? Mendahulukan solidaritas negara kesatuan & pemerataan di atas ego kedaerahan.",
              "Kunci `Opsi A`.",
            ],
            answer: "`Opsi A` (Menempatkan solidaritas negara kesatuan & pemerataan di atas ego fiskal daerah)",
            shortcutNote:
              "Penyebutan tokoh `Sri Sultan HB IX` di TWK modern hampir selalu berkorelasi dengan pilihan **NKRI / Solidaritas Kesatuan > Kepentingan Lokal**.",
          },
        ],
        commonPitfall:
          "Tergiur memilih `Opsi B` (#21) karena melihat frasa akhir 'penguatan persatuan media', padahal awal kalimatnya menjebak lewat kata 'penyeragaman ekspresi budaya daerah'.",
      },
      {
        stepNumber: "03",
        title: "Kepercayaan Publik Perbatasan & Ketahanan Sosial (#23)",
        explanation:
          "Soal `#23` menguji relasi antara kualitas birokrasi harian dan ketahanan bangsa di daerah perbatasan. Ketika warga apatis akibat praktik pilih kasih pembagian bansos dan pungli di kantor layanan dasar, ketahanan sosial melemah dan warga rentan terpengaruh disinformasi perpecahan. Pemulihannya tidak bisa lewat papan pengumuman semata, kampanye iklan humas swasta, atau sanksi ke warga, melainkan dengan menghadirkan **layanan publik bersih tanpa pilih kasih** untuk memulihkan *public trust*.",
        formula:
          "Pilih Kasih & Pungli → Warga Apatis | Solusi Ketahanan Bangsa: `Layanan Bersih & Imparsial → Public Trust NKRI`",
        contrastive: {
          incorrectApproach:
            "Menyerahkan pemulihan kepercayaan warga perbatasan ke kampanye iklan humas swasta atau menghukum warga dengan denda keterlambatan administrasi.",
          correctApproach:
            "Kepercayaan publik di wilayah terdepan lahir dari kehadiran negara yang nyata dan adil melalui birokrasi bersih, bukan polesan iklan atau penindakan warga.",
          reason:
            "Dalam kacamata ketahanan nasional (`Lemhannas / UU Bela Negara`), kualitas layanan dasar aparatur di perbatasan merupakan garis depan menjaga kesetiaan warga pada NKRI.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #23",
            timeTargetSec: 35,
            problem:
              "Survei di sebuah daerah perbatasan menunjukkan sebagian masyarakat apatis mengikuti agenda pembangunan desa setelah kecewa berulang kali melihat praktik pilih kasih pembagian bantuan sosial dan pungutan liar di kantor layanan dasar. Dari perspektif ketahanan bernegara, implikasi penting yang perlu dipulihkan aparatur adalah ...",
            options: [
              {
                id: "A",
                text: "Layanan publik yang bersih dan tidak memihak menjaga kepercayaan warga sebagai fondasi keutuhan bangsa",
                isCorrect: true,
              },
              {
                id: "B",
                text: "Penyaluran bantuan sosial cukup diumumkan di papan kecamatan agar kritik warga terhadap petugas berkurang",
                isCorrect: false,
                trapReason: "Sekadar menempel pengumuman untuk membungkam kritik tidak menghapus pungli & pilih kasih.",
              },
              {
                id: "C",
                text: "Ketidakhadiran warga pada musyawarah desa tidak memengaruhi kewibawaan pemerintah dalam jangka panjang",
                isCorrect: false,
                trapReason: "Apatisme partisipasi warga justru merusak legitimasi dan ketahanan sosial di perbatasan.",
              },
              {
                id: "D",
                text: "Pemulihan kepercayaan warga sebaiknya diserahkan kepada konsultan kehumasan swasta melalui kampanye iklan",
                isCorrect: false,
                trapReason: "Pencitraan iklan swasta gagal bila perilaku pungli di loket layanan belum dibenahi.",
              },
              {
                id: "E",
                text: "Peningkatan sanksi keterlambatan bagi warga pengaju berkas agar ketertiban administrasi kelurahan pulih",
                isCorrect: false,
                trapReason: "Menyalahkan dan mendenda warga saat aparatur berbuat pungli memperburuk keterasingan publik.",
              },
            ],
            steps: [
              "Baca penyebab apatisme warga perbatasan: pilih kasih bansos + pungli layanan dasar.",
              "Tentukan antitesisnya dari kacamata ketahanan bernegara: layanan publik bersih dan non-diskriminatif membangun kembali kepercayaan sebagai fondasi NKRI.",
              "Pilih `Opsi A`.",
            ],
            answer: "`Opsi A` (Layanan publik bersih & tak memihak menjaga kepercayaan warga bagi keutuhan bangsa)",
            shortcutNote:
              "Bila ada keluhan 'pungli/pilih kasih → warga apatis', obat ketahanan nasionalnya selalu `layanan bersih & adil = public trust`.",
          },
        ],
        commonPitfall:
          "Mengabaikan kaitan antara integritas layanan kelurahan dan keamanan ketahanan nasional. Di daerah perbatasan, kekecewaan layanan dapat memicu kerentanan sosial.",
      },
      {
        stepNumber: "04",
        title: "Nilai Rela Berkorban lewat Pengabdian Profesi 3T (#24)",
        explanation:
          "Soal `#24` memotret pengamalan nilai ke-4 Bela Negara (**Rela Berkorban untuk Bangsa dan Negara**) oleh ASN fungsional: seorang dokter muda kepulauan terluar tetap melayani melampaui kontrak minimal dan melatih kader kesehatan kampung supaya warga mandiri. Pada opsi jawaban, prinsip pengabdian sesuai profesi selalu ditandai oleh **mendahulukan kepentingan layanan publik di atas kenyamanan pribadi** (kontras terhadap opsi menunggu fasilitas RS kota atau buru-buru mengajukan pindah).",
        formula:
          "Rela Berkorban ASN 3T (`Pasal 7(3) UU 23/2019`): `Hak Layanan Warga > Kenyamanan Pribadi` | Aksi Nyata: `Transfer Ilmu ke Kader Lokal`",
        contrastive: {
          incorrectApproach:
            "Memilih menunda penyuluhan sampai RS bertipe utama berdiri atau menjadikan tugas 3T hanya batu loncatan pindah ke kota.",
          correctApproach:
            "Esensi pengabdian profesi di pulau terluar adalah berinisiatif melayani dalam keterbatasan sekaligus memberdayakan kapasitas warga lokal agar pelayanan berlanjut.",
          reason:
            "Di TWK Bela Negara, 4 opsi distraktor sering memperlihatkan sikap transaksional pegawai ('tunggu fasilitas lengkap', 'buru-buru mutasi', 'kejar promosi').",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #24",
            timeTargetSec: 35,
            problem:
              "Setelah lulus seleksi pegawai negeri di posisi tenaga medis kecamatan kepulauan terluar, seorang dokter muda tetap bertahan melayani warga melampaui masa kontrak minimal dengan melatih kader kesehatan kampung agar layanan ibu dan anak mandiri meski berjauhan dari kota besar. Keteladanan sikap pengabdian tersebut mencerminkan prinsip kesediaan berkorban berupa ...",
            options: [
              {
                id: "A",
                text: "Menunggu ketersediaan fasilitas rumah sakit bertipe utama sebelum memulai penyuluhan kesehatan kampung",
                isCorrect: false,
                trapReason: "Sikap pasif menunggu sarana kota tidak mencerminkan inisiatif pengabdian daerah 3T.",
              },
              {
                id: "B",
                text: "Mengajukan surat permintaan pindah tugas ke pusat kota sesudah masa percobaan pegawai berakhir cepat",
                isCorrect: false,
                trapReason: "Bertentangan dengan keputusan bertahan melampaui kontrak minimal di pulau terluar.",
              },
              {
                id: "C",
                text: "Menjadikan penempatan daerah terluar sebagai syarat administratif singkat guna mengejar promosi jabatan",
                isCorrect: false,
                trapReason: "Motivasi transaksional mengejar jabatan bukanlah jiwa pengabdian bela negara.",
              },
              {
                id: "D",
                text: "Membatasi jam praktik pelayanan posyandu agar tenaga medis memiliki waktu istirahat cukup di luar pulau",
                isCorrect: false,
                trapReason: "Mengurangi akses layanan ibu dan anak demi kenyamanan pulang keluar pulau.",
              },
              {
                id: "E",
                text: "Mengutamakan hak layanan kesehatan masyarakat perbatasan di atas kenyamanan pribadi sebagai abdi negara",
                isCorrect: true,
              },
            ],
            steps: [
              "Identifikasi perilaku teladan: bertahan melebihi kontrak di pulau terluar + melatih kader ibu & anak kampung.",
              "Coret empat opsi transaksional/pasif (A menunggu, B pindah, C batu loncatan, D batasi praktik).",
              "Pilih satu-satunya definisi sah rela berkorban (`Opsi E`).",
            ],
            answer: "`Opsi E` (Mengutamakan hak layanan kesehatan masyarakat perbatasan di atas kenyamanan pribadi)",
            shortcutNote:
              "Opsi rela berkorban profesi 3T pasti kontras terhadap A-D: ia mendahulukan `hak warga > kenyamanan pribadi`.",
          },
        ],
        commonPitfall:
          "Menganggap opsi D ('memiliki waktu istirahat cukup') sebagai kewajaran beban kerja sehingga melupakan konteks soal yang menanya inti keteladanan kesediaan berkorban di atas kenyamanan pribadi.",
      },
    ],
    strategyLadder: {
      basicLabel: "Basic (Dimensi Ancaman)",
      basic: "Kenali dimensi ancaman nonmiliter di soal: ekonomi moneter (Rupiah/QRIS), sosbud (bahasa/polarisasi), atau layanan publik 3T.",
      standardLabel: "Standard (5 Nilai UU 23/2019)",
      standard: "Pasangkan kasus dengan pengabdian profesi (`Pasal 7 ayat 3`), solidaritas NKRI HB IX, dan kedaulatan mata uang (`UU 7/2011`).",
      shortcutLabel: "Shortcut (< 25 Detik)",
      shortcut: "Coret kata pemecah nilai: 'penyeragaman', 'iklan swasta', 'pindah cepat', 'mesin kasir saja', dan kunci kepentingan NKRI.",
      analysis: "Sejarah nasional tidak diuji sebagai hafalan tahun, melainkan analogi nilai bagi keputusan aparatur masa kini.",
    },
    decisionTree: [
      {
        step: "Tahap 1 · Audit Ranah Nonmiliter",
        question: "Apakah kasus menyorot isu mata uang, ruang digital, atau layanan perbatasan?",
        branches: [
          {
            condition: "Transaksi mata uang asing perbatasan ditangani QRIS & Rupiah",
            outcome: "Bela Negara Bidang Ekonomi Moneter",
            rule: "Rupiah adalah instrumen kedaulatan ekonomi (`UU No. 7/2011`), bukan sekadar urusan kasir atau retribusi.",
          },
          {
            condition: "Portal berita baku merawat istilah lokal lawan algoritma polarisasi",
            outcome: "Ketahanan Sosial Budaya Bhinneka",
            rule: "Wajib menjaga keseimbangan bahasa persatuan tanpa menyeragamkan ekspresi budaya daerah.",
          },
        ],
      },
      {
        step: "Tahap 2 · Uji Sikap Keteladanan",
        question: "Apa pengorbanan nyata tokoh dalam narasi sejarah maupun masa kini?",
        branches: [
          {
            condition: "Pemimpin daerah berkorban ego hak/fiskal demi pemerataan NKRI (teladan HB IX)",
            outcome: "Solidaritas Negara Kesatuan > Ego Daerah",
            rule: "Keunggulan lokal disinergikan untuk menjaga keutuhan republik dan pemerataan kabupaten tertinggal.",
          },
          {
            condition: "Dokter muda pulau terluar melatih kader melebihi kontrak minimal",
            outcome: "Rela Berkorban sesuai Profesi 3T",
            rule: "Mendahulukan hak warga perbatasan di atas kenyamanan pribadi serta mentransfer kemandirian lokal.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "TWK Sejarah & Bela Negara BKN 2026 menguji kemampuan menarik hikmah peristiwa 1945-1959 ke kebijakan digital, moneter, dan 3T.",
      bumnApplication:
        "Nilai Loyalitas dan pengabdian wilayah 3T relevan saat ditempatkan di unit operasional BUMN di perbatasan maupun terluar.",
      lpdpScoringImpact:
        "Rekomendasi kebijakan literasi digital dan kemandirian daerah 3T memperkuat komitmen kembali mengabdi untuk Indonesia.",
    },
    questions: [
      {
        id: "m28-q1",
        difficulty: "Dasar",
        question:
          "Dari episode sejarah kebuntuan Konstituante hingga Dekrit Presiden 5 Juli 1959, pelajaran utama bagi aparatur negara adalah ...",
        options: [
          "Mengubah UUD sewaktu-waktu lewat surat keputusan rapat koordinasi menteri",
          "Bersikap pasif ketika pelayanan dasar masyarakat berhenti akibat konflik partai",
          "Menjaga tertib hukum dasar & efektivitas lembaga negara mencegah krisis nasional",
          "Membekukan persidangan legislatif setiap lima tahun untuk efisiensi biaya negara",
        ],
        correctAnswer: "Menjaga tertib hukum dasar & efektivitas lembaga negara mencegah krisis nasional",
        ruleReference: "Dekrit 5 Juli 1959 & Kesetiaan Konstitusi",
        explanation:
          "Kebuntuan Konstituante mengajarkan bahwa lembaga negara wajib bekerja konstruktif menjaga tertib hukum dasar demi ketahanan nasional.",
      },
      {
        id: "m28-q2",
        difficulty: "Menengah",
        question:
          "Perluasan kanal pembayaran QRIS nasional dan edukasi kewajiban transaksi Rupiah di destinasi wisata perbatasan termasuk ...",
        options: [
          "Adaptasi kosmetik perangkat kasir toko untuk memperindah tampilan gambar uang",
          "Pembatasan kunjungan wisatawan mancanegara ke daerah wisata terluar",
          "Sekadar administrasi pencatatan pajak retribusi kas dinas pariwisata",
          "Bela negara bidang ekonomi moneter guna menjaga kedaulatan Rupiah",
        ],
        correctAnswer: "Bela negara bidang ekonomi moneter guna menjaga kedaulatan Rupiah",
        ruleReference: "UU No. 7/2011 tentang Mata Uang & Bela Negara Nonmiliter",
        explanation:
          "Menegakkan penggunaan Rupiah dan infrastruktur pembayaran resmi di perbatasan merupakan pertahanan ekonomi nonmiliter.",
      },
      {
        id: "m28-q3",
        difficulty: "Menengah",
        question:
          "Portal penyiaran publik menulis liputan terverifikasi dalam bahasa Indonesia baku tanpa menghapus istilah budaya lokal demi melawan polarisasi. Langkah ini menguatkan ...",
        options: [
          "Standar perangkat keras pemancar sinyal televisi digital perbatasan",
          "Ketahanan sosial budaya nonmiliter yang merawat bahasa persatuan serta budaya daerah",
          "Penyeragaman dialek seluruh daerah menuju satu tuturan tunggal tanpa istilah lokal",
          "Dominasi perizinan bisnis media penyiaran terhadap siaran radio swasta",
        ],
        correctAnswer:
          "Ketahanan sosial budaya nonmiliter yang merawat bahasa persatuan serta budaya daerah",
        ruleReference: "Pasal 32 & 36 UUD 1945 + UU No. 23/2019",
        explanation:
          "Ketahanan sosbud menguatkan persatuan nasional melalui bahasa baku sekaligus menjaga kekayaan kosa kata lokal (anti-penyeragaman).",
      },
      {
        id: "m28-q4",
        difficulty: "Lanjutan",
        question:
          "Pimpinan provinsi kaya sumber daya alam menyinergikan data penerimaannya untuk menopang dana perimbangan kabupaten perbatasan. Nilai keteladanan Sri Sultan HB IX di sini adalah ...",
        options: [
          "Menempatkan solidaritas negara kesatuan dan pemerataan di atas ego fiskal kedaerahan",
          "Mengubah sistem pemerintahan kesatuan menjadi negara serikat otonom penuh",
          "Memusatkan seluruh anggaran infrastruktur hanya di provinsi penghasil komoditas",
          "Menggantikan musyawarah daerah dengan kesepakatan dagang antarpengusaha tambang",
        ],
        correctAnswer:
          "Menempatkan solidaritas negara kesatuan dan pemerataan di atas ego fiskal kedaerahan",
        ruleReference: "Keteladanan Sri Sultan HB IX & NKRI Pasal 18A",
        explanation:
          "Keteladanan HB IX menaruh kelangsungan Republik dan pemerataan keutuhan wilayah di atas ego kekuasaan atau privilese lokal.",
      },
      {
        id: "m28-q5",
        difficulty: "Dasar",
        question:
          "Di daerah perbatasan yang warganya apatis karena pungli dan pilih kasih bansos, langkah paling mendasar untuk memulihkan ketahanan sosial adalah ...",
        options: [
          "Menyewa konsultan iklan humas swasta tanpa mengubah mekanisme antrean di loket",
          "Menjatuhkan denda harian kepada warga yang tidak hadir saat musyawarah desa",
          "Menempel jadwal pembagian bantuan di papan kantor lalu menutup ruang aduan",
          "Menghadirkan layanan publik bersih tanpa pilih kasih guna memulihkan kepercayaan warga",
        ],
        correctAnswer:
          "Menghadirkan layanan publik bersih tanpa pilih kasih guna memulihkan kepercayaan warga",
        ruleReference: "Public Trust sebagai Modal Ketahanan Sosial Bangsa",
        explanation:
          "Kehadiran layanan yang bersih dan adil membuktikan negara hadir sehingga kepercayaan publik serta integrasi tetap kokoh.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m28-err1",
        flawLocation: "Membedakan Pelestarian vs Penyeragaman Bahasa & Budaya",
        flawedWork:
          "Memilih opsi 'penyeragaman ekspresi budaya daerah menuju ragam tuturan tunggal demi persatuan media' pada soal penyiaran lintas pulau.",
        correctedWork:
          "Pilih ketahanan sosial budaya nonmiliter yang menggunakan bahasa Indonesia baku sekaligus mempertahankan istilah lokal.",
        reason: "Persatuan Indonesia berlandaskan Bhinneka Tunggal Ika; penyeragaman justru mematikan kekayaan budaya daerah.",
      },
      {
        id: "m28-err2",
        flawLocation: "Menangkap Skala Kenegaraan di Soal Mata Uang Perbatasan",
        flawedWork:
          "Menjawab perluasan QRIS dan edukasi Rupiah di wisata perbatasan sebagai sekadar pembaruan mesin kasir digital toko.",
        correctedWork:
          "Kunci dimensinya sebagai Bela Negara bidang ekonomi moneter demi menegakkan kedaulatan Rupiah di wilayah NKRI.",
        reason: "Selalu tarik ke nilai kenegaraan tertinggi ketika soal menghubungkan daerah perbatasan, mata uang asing, dan otoritas moneter.",
      },
    ],
  },
  {
    id: "mod-29-skd-twk-bahasa",
    moduleNumber: 29,
    phaseNumber: 7,
    phaseName: "Fase 7: Bedah Tryout SKD TWK (Paket 1 · 30 Soal)",
    track: "skd_walkthrough",
    sourceTryoutLabel: "Tryout SKD Paket 1 · 6 Soal TWK",
    tone: "c-crimson",
    title: "TWK · Bahasa Indonesia, EYD V & Wacana",
    subtitle:
      "Bedah 6 soal Paket 1: Gagasan utama paragraf, kesejajaran kalimat efektif, gabungan kata & imbuhan EYD V, huruf kapital geografi vs jenis, simpulan tersirat, dan koherensi kalimat sumbang.",
    levelBadge: "Fase 7 · Bedah TWK #25-30",
    estimatedMinutes: 20,
    linkedExerciseType: "Bahasa Indonesia",
    tags: [
      "skd",
      "bedah paket 1",
      "twk",
      "bahasa indonesia",
      "eyd v",
      "kalimat efektif",
      "gagasan utama",
    ],
    mentalModelIntro:
      "Enam soal penutup TWK Paket 1 (`#25` hingga `#30`) adalah ladang poin tercepat bila kamu memakai metode pemindaian struktur, bukan membaca dari nol berkali-kali. Soal `#25` menguji **gagasan utama paragraf panjang** (solusi inti mobil lab keliling), `#26` menguji **kesejajaran imbuhan kalimat efektif**, `#27` menguji **EYD V gabungan kata & unsur terikat** (`pasca-`, `antar-`, `kerja sama`), `#28` menguji **kapitalisasi nama geografi vs jabatan vs nama jenis** (`Selat Sunda`, `Bupati Sleman`, `gula jawa`), `#29` menguji **kohesi anaforis rujukan frasa**, dan `#30` menguji **kalimat sumbang** pemutus kepaduan wacana.\n\nDengan protokol pindai Sinar-X: jangan terpancing kata 'stasiun' atau 'obat' yang berulang di kalimat sumbang, cek paralelisme imbuhan (`peN-an` ketemu `peN-an`) dari belakang perincian, dan terapkan aturan sakti EYD V **unsur terikat serangkai vs nama jenis huruf kecil**.",
    goldenRules: [
      "Unsur terikat (`pasca-`, `antar-`, `tuna-`, `maha-`) selalu ditulis **serangkai** (`pascapenugasan`, `antarwilayah`); gabungan kata bebas (`kerja sama`, `tanggung jawab`, `tanda tangan`) **terpisah**, kecuali diberi **konfiks** (`menandatangani`, `menyebarluaskan`).",
      "EYD Edisi V Kapitalisasi: `nama geografi sejati` (`Selat Sunda`, `Danau Toba`, `Gunung Merapi`) KAPITAL; `nama jabatan + tempat` (`Bupati Sleman`) KAPITAL, tanpa tempat (`seorang bupati`) kecil; `nama jenis geografi` (`gula jawa`, `jeruk bali`, `kunci inggris`, `pisang ambon`) kecil.",
      "Syarat **keparalelan** kalimat efektif menuntut pola imbuhan setara pada daftar rincian: jika unsur ke-1 memakai `peN-an` (`pemetaan`), unsur ke-2 dan ke-3 wajib `peN-an` (`penyederhanaan`, `pemantauan`).",
      "Untuk soal wacana (gagasan utama, rujukan `'mekanisme tersebut'`, kalimat sumbang), baca **kalimat topik + kalimat terakhir + kalimat penyimpang fokus**, lalu coret kalimat yang bergeser subtopik meski masih memakai kata benda serupa.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Gagasan Utama & Keparalelan Kalimat Efektif (#25 & #26)",
        explanation:
          "Soal `#25` adalah paragraf naratif kebijakan pengawasan jamu berbahan kimia keras: kalimat awal memaparkan kendala waktu pengiriman ke laboratorium kota, lalu kalimat-kalimat inti menyoroti solusi mobil laboratorium keliling yang mempercepat uji cepat dan penarikan di pasar desa. Soal `#26` menguji efisiensi kalimat laporan dinas melalui **keparalelan bentuk kata** (`nomina peN-an` vs `verba meN-` vs `verba pasif di-`). Trik kilat #26: pindai koma perincian di akhir kalimat, cocokan imbuhan ketiga butir sekaligus tanpa membaca kata depan yang panjang.",
        diagram: {
          kind: "eyd-sentence-xray",
          title: "Bedah Sinar-X Kalimat Efektif, EYD V & Gagasan Utama Paket 1",
          caption:
            "Aktifkan sinar-X untuk mengaudit kesejajaran imbuhan perincian, gabungan kata/unsur terikat EYD V, dan batas huruf kapital geografi vs nama jenis.",
        },
        formula:
          "Gagasan Utama Paragraf Induktif/Solusi: `Kendala Awal → Solusi Inti (Mobil Lab) → Hasil` | Paralelisme: `peN-an, peN-an, dan peN-an`",
        contrastive: {
          incorrectApproach:
            "Memilih kalimat pertama paragraf secara otomatis sebagai gagasan utama (#25) atau menilai kelancaran bunyi kalimat secara perasaan alih-alih mengecek kesamaan imbuhan rincian (#26).",
          correctApproach:
            "Pada teks pemecahan masalah (`masalah → aksi → dampak`), gagasan utama merangkum solusi inti yang dijelaskan berulang (`mobil lab keliling efektif`). Pada keparalelan, audit imbuhan daftar butir 1-2-3 wajib satu kelas kata.",
          reason:
            "Pengecoh gagasan utama hampir selalu mengutip detail kalimat ke-1 (masalah pengiriman ke kota) atau rincian waktu ('tiga bulan').",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #25",
            timeTargetSec: 50,
            problem:
              "Cermati paragraf berikut dengan saksama! Peredaran jamu pegal linu yang dicampur bahan kimia obat keras secara ilegal kerap menjangkau warung kecil di pelosok kecamatan yang jauh dari pusat pemeriksaan kota. Karena pengiriman sampel secara konvensional ke laboratorium ibu kota memakan waktu berhari-hari, balai pengawas obat dan makanan mulai mengoperasikan mobil laboratorium keliling untuk uji cepat langsung di pasar desa. Dalam tiga bulan operasi pasar, petugas dapat menarik produk berbahaya pada hari yang sama sekaligus memberi edukasi langsung kepada pedagang tradisional. Pola pengawasan bergerak tersebut terbukti menutup celah peredaran produk berisiko tinggi di daerah terpencil. Gagasan utama paragraf tersebut adalah ...",
            options: [
              {
                id: "A",
                text: "Pengiriman sampel obat tradisional ke laboratorium pusat di ibu kota memakan waktu tunggu yang panjang",
                isCorrect: false,
                trapReason: "Hanya kalimat penjelas/latar masalah (klausa sebab di kalimat ke-2), bukan gagasan utama.",
              },
              {
                id: "B",
                text: "Warung kecil di pelosok kecamatan kerap menjadi sasaran distribusi jamu yang dicampur bahan kimia obat",
                isCorrect: false,
                trapReason: "Menyorot kalimat latar belakang awal saja, mengabaikan solusi mobil lab di kalimat 2-4.",
              },
              {
                id: "C",
                text: "Pedagang pasar tradisional memerlukan penyuluhan berkala guna mengenali kemasan jamu yang terjamin aman",
                isCorrect: false,
                trapReason: "Edukasi pedagang hanya dampak pendamping kalimat ke-3, terlalu sempit sebagai gagasan utama.",
              },
              {
                id: "D",
                text: "Operasi mobil laboratorium keliling efektif mempercepat pengawasan serta penarikan obat ilegal di desa",
                isCorrect: true,
              },
              {
                id: "E",
                text: "Pemeriksaan sampel obat di pasar desa hanya berlangsung selama tiga bulan awal pengoperasian armada uji",
                isCorrect: false,
                trapReason: "Memelintir data penjelas 'Dalam tiga bulan' menjadi batas 'hanya berlangsung tiga bulan' (salah fakta).",
              },
            ],
            steps: [
              "Baca kalimat penutup penegas: 'Pola pengawasan bergerak tersebut terbukti menutup celah peredaran produk berisiko tinggi'.",
              "Telusuri rujukan 'pola pengawasan bergerak': mobil laboratorium keliling (uji cepat, tarik hari yang sama).",
              "Pilih simpulan yang merangkum aksi utama dan dampaknya (`Opsi D`).",
            ],
            answer: "`Opsi D` (Operasi mobil lab keliling efektif percepat pengawasan & penarikan obat ilegal)",
            shortcutNote:
              "Pada paragraf 4 kalimat dengan frasa 'Pola/Hal tersebut terbukti...' di kalimat akhir, baca kalimat penutup untuk mengunci gagasan utama!",
          },
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #26",
            timeTargetSec: 35,
            problem:
              "Salah satu syarat kalimat efektif dalam laporan reformasi birokrasi adalah kesejajaran (keparalelan) bentuk kata dan jenis imbuhan pada unsur perincian yang setara. Kalimat laporan dinas berikut yang memenuhi syarat keparalelan secara tepat adalah ...",
            options: [
              {
                id: "A",
                text: "Tahapan pembenahan layanan publik meliputi pemetaan ulang prosedur, penyederhanaan syarat berkas, dan pemantauan berkala.",
                isCorrect: true,
              },
              {
                id: "B",
                text: "Agenda tata kelola arsip mencakup penertiban dokumen lama, pemutakhiran pangkalan data, serta mengawasi akses pegawai.",
                isCorrect: false,
                trapReason: "Tidak sejajar: 'penertiban' (peN-an), 'pemutakhiran' (peN-an), lalu loncat ke 'mengawasi' (meN-).",
              },
              {
                id: "C",
                text: "Tim transformasi digital bertugas merancang antarmuka aduan, menguji ketahanan peladen, lalu dievaluasi setiap triwulan.",
                isCorrect: false,
                trapReason: "Campur aktif-pasif: 'merancang' (meN-), 'menguji' (meN-), lalu 'dievaluasi' (di-).",
              },
              {
                id: "D",
                text: "Setiap rancangan peraturan daerah harus diverifikasi biro hukum, diselaraskan dengan aturan pusat, dan pengesahan gubernur.",
                isCorrect: false,
                trapReason: "Campur verba pasif 'diverifikasi', 'diselaraskan' (di-) dengan nomina 'pengesahan' (peN-an).",
              },
              {
                id: "E",
                text: "Kelompok kerja kebijakan fokus mengumpulkan data lapangan, menganalisis dampak fiskal, serta penyusunan rekomendasi akhir.",
                isCorrect: false,
                trapReason: "Campur verba 'mengumpulkan', 'menganalisis' (meN-) dengan nomina 'penyusunan' (peN-an).",
              },
            ],
            steps: [
              "Tandai 3 butir perincian tiap opsi: lihat awalan imbuhannya saja.",
              "`A`: `pemetaan` (`peN-an`) - `penyederhanaan` (`peN-an`) - `pemantauan` (`peN-an`) → SERAGAM 100%!",
              "Opsi B-E semuanya pecah pada item ke-3 (B: mengawasi; C: dievaluasi; D: pengesahan; E: penyusunan).",
            ],
            answer: "`Opsi A` (pemetaan, penyederhanaan, dan pemantauan seragam berpola nomina peN-an)",
            shortcutNote:
              "Trik 8 detik: langsung lompat ke **item ke-2 dan item ke-3** perincian! Biasanya jebakan selalu disembunyikan di butir ketiga.",
          },
        ],
        commonPitfall:
          "Membaca kalimat panjang Soal #26 dari depan kata demi kata sehingga habis waktu. Cukup tandai tiga kata inti setelah koma perincian.",
      },
      {
        stepNumber: "02",
        title: "Presisi EYD V: Gabungan Kata, Unsur Terikat & Kapitalisasi (#27 & #28)",
        explanation:
          "Soal `#27` dan `#28` menguji kaidah mekanik **EYD Edisi V** yang sering menjebak penulisan naskah dinas. Di `#27`, ingat kaidah emas gabungan kata: unsur terikat (`pasca-`, `antar-`, `sub-`, `non-`) ditulis **serangkai** (`pascapenugasan`, `antarwilayah`); gabungan kata bebas tanpa konfiks ditulis **terpisah** (`kerja sama`, `tanggung jawab`, `tanda tangan`); dan gabungan kata yang mendapat **awalan sekaligus akhiran (konfiks)** ditulis **serangkai** (`menandatangani`, `menyebarluaskan`). Di `#28`, kapitalisasi memilah tiga kelas: **nama diri geografi** (`Selat Sunda`, kapital), **nama jenis berunsur geografi** (`gula jawa`, `jeruk bali`, `kunci inggris`, huruf kecil), serta **jabatan + nama daerah** (`Bupati Sleman`, kapital) vs **jabatan umum** (`seorang bupati`, huruf kecil).",
        formula:
          "Unsur Terikat (`pasca-`, `antar-`): `Serangkai` | Gabungan Bebas: `Terpisah` (`kerja sama`) + `Konfiks = Serangkai` (`menandatangani`) | Nama Jenis: `Kecil` (`gula jawa`)",
        contrastive: {
          incorrectApproach:
            "Menulis 'paska pelatihan', 'kerjasama', 'tanggungjawab', atau mengapitalkan 'Gula Jawa' dan 'seorang Bupati' dalam kalimat umum.",
          correctApproach:
            "Gunakan uji 2 detik per opsi: temukan SATU saja bentuk salah di sebuah opsi (`paska`, `kerjasama`, `tanda-tangan`, `Selat bali`, `Pisang Ambon`), langsung coret opsi tersebut tanpa memverifikasi kata sisanya.",
          reason:
            "Soal EYD V disusun dengan pola '1 salah = gugur seluruh kalimat'. Eliminasi cepat memotong waktu pengerjaan menjadi kurang dari 25 detik.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #27",
            timeTargetSec: 35,
            problem:
              "Sekretaris daerah menelaah lima butir rancangan pedoman kepegawaian terkait penulisan gabungan kata, unsur terikat, serta bentukan imbuhan yang kerap salah ketik dalam naskah resmi. Kalimat yang seluruh penulisannya baku adalah ...",
            options: [
              {
                id: "A",
                text: "Kegiatan paska pelatihan aparatur difokuskan pada tanggungjawab penyusunan laporan kinerja triwulan",
                isCorrect: false,
                trapReason: "Dua kesalahan: seharusnya 'pascapelatihan' (bukan 'paska pelatihan') dan 'tanggung jawab' (dipisah).",
              },
              {
                id: "B",
                text: "Pemerintah provinsi menjalin kerjasama lintas wilayah untuk memperkuat transportasi antar kota terdekat",
                isCorrect: false,
                trapReason: "Dua kesalahan terbalik: 'kerja sama' harus terpisah, sedangkan 'antarkota' (unsur terikat) harus serangkai.",
              },
              {
                id: "C",
                text: "Setiap peserta diklat wajib menanda tangani pakta integritas serta mematuhi jadwal tata tertib asrama",
                isCorrect: false,
                trapReason: "'menanda tangani' mendapat konfiks meN-...-i sehingga wajib dirangkai menjadi 'menandatangani'.",
              },
              {
                id: "D",
                text: "Pelatihan lanjutan pascapenugasan itu memperkuat kerja sama dan tanggung jawab aparatur antarwilayah",
                isCorrect: true,
              },
              {
                id: "E",
                text: "Tim inspektorat menguji keabsahan tanda-tangan pimpinan sebelum menyebar luaskan surat edaran resmi",
                isCorrect: false,
                trapReason: "'tanda tangan' tanpa tanda hubung dan 'menyebarluaskan' (konfiks meN-...-kan) harus serangkai.",
              },
            ],
            steps: [
              "Eliminasi A (`paska` tidak baku + `tanggungjawab` harus dipisah).",
              "Eliminasi B (`kerjasama` harus dipisah + `antar kota` harus serangkai).",
              "Eliminasi C (`menanda tangani` konfiks wajib serangkai) & E (`tanda-tangan` salah hubung + `menyebar luaskan` konfiks serangkai).",
              "Verifikasi `Opsi D`: `pascapenugasan` (serangkai) + `kerja sama` (terpisah) + `tanggung jawab` (terpisah) + `antarwilayah` (serangkai) → 100% baku.",
            ],
            answer: "`Opsi D` (pascapenugasan, kerja sama, tanggung jawab, antarwilayah)",
            shortcutNote:
              "Ingat pasangan terbalik jebakan BKN: **kerja sama & tanggung jawab** (DIPISAH) vs **pasca- & antar-** (DIGABUNG).",
          },
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #28",
            timeTargetSec: 40,
            problem:
              "EYD Edisi V membedakan pemakaian huruf kapital antara nama diri geografi dengan nama jenis yang menggunakan unsur geografi, serta antara nama jabatan yang diikuti nama tempat/orang dengan jabatan umum. Kalimat berikut yang menerapkan seluruh kaidah huruf kapital secara benar adalah ...",
            options: [
              {
                id: "A",
                text: "Usai meninjau dermaga di Selat Sunda, seorang Bupati bersama rombongan membeli Gula Jawa, Jeruk Bali, dan kunci inggris.",
                isCorrect: false,
                trapReason: "'seorang Bupati' tak diikuti nama daerah harus kecil ('bupati'); 'Gula Jawa' dan 'Jeruk Bali' nama jenis (kecil).",
              },
              {
                id: "B",
                text: "Usai meninjau pelabuhan di selat Bali, bupati Banyuwangi bersama camat membeli gula jawa, jeruk bali, dan Kunci Inggris.",
                isCorrect: false,
                trapReason: "'Selat Bali' nama geografi (kapital), 'Bupati Banyuwangi' diikuti tempat (kapital), 'kunci inggris' nama jenis (kecil).",
              },
              {
                id: "C",
                text: "Usai meninjau dermaga di Selat Sunda, Bupati Sleman bersama seorang bupati membeli gula jawa, jeruk bali, dan kunci inggris.",
                isCorrect: true,
              },
              {
                id: "D",
                text: "Usai meninjau dermaga di Danau toba, seorang Gubernur bersama camat setempat membeli gula jawa, Pisang Ambon, dan kunci inggris.",
                isCorrect: false,
                trapReason: "'Danau Toba' harus kapital T, 'seorang gubernur' harus kecil, dan 'pisang ambon' nama jenis harus kecil.",
              },
              {
                id: "E",
                text: "Usai meninjau kawasan di Gunung merapi, para Bupati bersama kepala dinas membeli Kacang Bogor, jeruk bali, dan gula jawa.",
                isCorrect: false,
                trapReason: "'Gunung Merapi' harus kapital M, 'para bupati' harus kecil, dan 'kacang bogor' nama jenis harus kecil.",
              },
            ],
            steps: [
              "Cek target tiga blok kata di setiap kalimat: (1) geografi sejati, (2) jabatan, (3) daftar buah/barang di akhir.",
              "Daftar akhir wajib **huruf kecil semua** (`gula jawa, jeruk bali, kunci inggris`) → langsung mencoret A (`Gula Jawa`), B (`Kunci Inggris`), D (`Pisang Ambon`), dan E (`Kacang Bogor`)!",
              "Konfirmasi `Opsi C`: `Selat Sunda` (kapital), `Bupati Sleman` (kapital), `seorang bupati` (kecil) → sempurna!",
            ],
            answer: "`Opsi C` (Selat Sunda, Bupati Sleman, seorang bupati, gula jawa, jeruk bali, kunci inggris)",
            shortcutNote:
              "Pindai langsung bagian paling belakang kalimat: **nama jenis makanan/benda (`gula jawa`, `jeruk bali`, `kunci inggris`, `pisang ambon`, `kacang bogor`) WAJIB huruf kecil semua!**",
          },
        ],
        commonPitfall:
          "Tertipu mengkapitalkan `Gula Jawa`, `Jeruk Bali`, `Pisang Ambon`, atau `Kunci Inggris` karena melihat nama pulau/kota di dalamnya. Dalam EYD V, produk pangan/alat generik adalah **nama jenis**, bukan geografi.",
      },
      {
        stepNumber: "03",
        title: "Kohesi Anaforis & Rujukan Frasa Wacana Kebijakan (#29)",
        explanation:
          "Soal `#29` menguji presisi membaca hubungan antarkalimat melalui **penanda rujukan (*anafora*)** `'mekanisme tersebut'`. Polanya khas soal literasi BKN: paragraf menjelaskan mekanisme baru (kalimat 1 & 3) yang hendak **menggantikan** pola lama yang lamban (kalimat 2 & 4). Ketika kalimat penutup berkata *'Penerapan mekanisme tersebut diharapkan menggantikan pola pengawasan reaktif...'*, pembidik soal sengaja memasang pelaporan manual dan pola reaktif di opsi B dan D untuk menguji apakah kamu membedakan subjek baru vs objek lama yang digantikan.",
        formula:
          "Kata Rujuk (`mekanisme tersebut`): `Pengganti Pola Lama? Ya!` | Rujukan Kalimat 1 & 3: `Sistem Sensor Pemantau Waktu Nyata`",
        contrastive: {
          incorrectApproach:
            "Mencari kata benda tepat satu kalimat di atasnya secara mekanis ('pengaduan masyarakat' / 'alokasi biaya') tanpa membaca logika kalimat 'menggantikan ...'.",
          correctApproach:
            "Gunakan uji substitusi predikat: frasa mana yang masuk akal secara logis untuk *menggantikan* pengawasan reaktif? Hanya **pemasangan sensor pemantau mutu air limbah waktu nyata**.",
          reason:
            "Kata tunjuk `tersebut` dalam paragraf kebijakan merujuk pada konsep solusi inti paragraf, bukan rincian pelengkap atau kondisi lama yang ditolak.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #29",
            timeTargetSec: 45,
            problem:
              "Cermati paragraf naskah kebijakan berikut dengan saksama! Kementerian teknis mewajibkan pengelola kawasan industri memasang sensor pemantau mutu air limbah secara waktu nyata yang terhubung langsung ke peladen dinas lingkungan daerah. Pelaporan manual triwulanan yang sebelumnya hanya mengandalkan sampel berkala dinilai menyisakan celah keterlambatan deteksi saat terjadi kebocoran bahan kimia berbahaya. Meski biaya pemasangan perangkat awal memerlukan alokasi khusus dari pengelola kawasan, kepastian data harian justru mempercepat penanganan insiden sebelum pencemaran meluas ke sungai warga. Penerapan mekanisme tersebut diharapkan menggantikan pola pengawasan reaktif yang selama ini menunggu pengaduan masyarakat. Frasa 'mekanisme tersebut' pada kalimat terakhir paragraf di atas paling tepat merujuk pada ...",
            options: [
              {
                id: "A",
                text: "Pemasangan sensor pemantau mutu air limbah waktu nyata yang terhubung langsung ke peladen dinas lingkungan.",
                isCorrect: true,
              },
              {
                id: "B",
                text: "Pelaporan manual triwulanan berbasis sampel berkala yang dahulu digunakan oleh pengelola kawasan industri.",
                isCorrect: false,
                trapReason: "Pelaporan manual triwulanan adalah mekanisme lama yang hendak digantikan, bukan subjek penggantinya.",
              },
              {
                id: "C",
                text: "Alokasi pembiayaan khusus dari pengelola kawasan industri untuk menutup ganti rugi kebocoran bahan kimia.",
                isCorrect: false,
                trapReason: "Salah baca teks: alokasi khusus untuk pemasangan perangkat awal, bukan ganti rugi kebocoran.",
              },
              {
                id: "D",
                text: "Pola pengawasan reaktif yang berjalan setelah dinas lingkungan menerima laporan pengaduan warga sekitar.",
                isCorrect: false,
                trapReason: "Secara tata kalimat, 'mekanisme tersebut' menggantikan 'pola pengawasan reaktif' (tak mungkin menggantikan dirinya sendiri).",
              },
              {
                id: "E",
                text: "Prosedur penanganan darurat pencemaran bahan kimia setelah aliran limbah menjangkau sungai permukiman.",
                isCorrect: false,
                trapReason: "Teks bertujuan menangani insiden SEBELUM pencemaran meluas ke sungai warga.",
              },
            ],
            steps: [
              "Baca kalimat terakhir secara utuh: 'Penerapan [mekanisme tersebut] diharapkan menggantikan pola pengawasan reaktif...'.",
              "Coret opsi B dan D karena keduanya adalah pola lama yang digantikan.",
              "Substitusi [mekanisme tersebut] dengan kalimat 1 (`Opsi A`) → kalimat logis & koheren 100%.",
            ],
            answer: "`Opsi A` (Pemasangan sensor pemantau mutu air limbah waktu nyata terhubung ke dinas)",
            shortcutNote:
              "Pada soal rujukan `X tersebut ... menggantikan Y`, coret langsung semua rincian `Y` dan cek kalimat topik pertama!",
          },
        ],
        commonPitfall:
          "Tertipu memilih 'alokasi pembiayaan khusus' di kalimat ke-3 atau 'pelaporan triwulanan' di kalimat ke-2 karena letaknya berdekatan.",
      },
      {
        stepNumber: "04",
        title: "Deteksi Kalimat Sumbang & Kepaduan Paragraf (#30)",
        explanation:
          "Soal `#30` menutup TWK Paket 1 dengan teknik klasik namun menipu: seluruh 5 kalimat sama-sama menyebut angkutan umum atau stasiun! Kalimat `(1)` sampai `(4)` membahas **integrasi layanan tiket elektronik, tarif terpadu, sinkronisasi jadwal, dan perpindahan warga ke angkutan massal**. Namun kalimat `(5)` diam-diam berbelok ke **jendela lengkung tinggi, ubin teraso, dan status cagar budaya bangunan stasiun kolonial**. Meski masih menyebut kata 'stasiun', fokus ide pokoknya melenceng jauh dan harus dihilangkan.",
        formula:
          "Fokus Paragraf `(1)-(4)`: `Integrasi Layanan Angkutan` | Kalimat `(5)`: `Arsitektur Kolonial Cagar Budaya` → `Kalimat Sumbang`",
        contrastive: {
          incorrectApproach:
            "Mencoret kalimat `(3)` karena mengira pusat kendali jadwal berbeda topik dengan tiket elektronik, sambil meloloskan kalimat `(5)` hanya karena masih menyebut 'stasiun'.",
          correctApproach:
            "Kelompokkan kalimat ke **rantai gagasan besar** paragraf (integrasi sistem transportasi aglomerasi: tiket + tarif + jadwal + dampak penumpang), lalu singkirkan kalimat yang membelok ke dimensi arsitektur bangunan.",
          reason:
            "Kalimat sumbang BKN selalu menyamar memakai kata benda terkait topik (`stasiun`, `kereta`) namun beralih ke atribut yang tidak nyambung dengan predikat paragraf.",
        },
        examples: [
          {
            sourceBadge: "Tryout SKD Paket 1 · Soal #30",
            timeTargetSec: 45,
            problem:
              "Cermati paragraf berikut dengan saksama! (1) Penyatuan tiket elektronik antara kereta komuter, bus pengumpan, dan angkutan kota dirancang memangkas waktu tunggu penumpang saat pindah moda. (2) Melalui tarif terpadu berbatas waktu, warga kawasan penyangga tidak lagi dibebani pembayaran berlapis ketika berganti armada ke pusat kota. (3) Sinkronisasi jadwal kedatangan antarmoda lewat pusat kendali lalu lintas mencegah penumpukan penumpang pada jam sibuk pagi. (4) Kejelasan perpindahan peron dan tarif maksimal tersebut mendorong pengguna kendaraan pribadi beralih ke angkutan massal. (5) Beberapa bangunan stasiun warisan kolonial di pusat kota masih mempertahankan jendela lengkung tinggi dan ubin teraso sebagai cagar budaya. Kalimat yang paling tepat dihilangkan untuk menjaga kepaduan paragraf tersebut beserta alasannya adalah ...",
            options: [
              {
                id: "A",
                text: "Kalimat (1), karena hanya memperkenalkan tiga jenis moda angkutan tanpa menyebutkan besar potongan tarif penumpang.",
                isCorrect: false,
                trapReason: "Kalimat (1) adalah kalimat utama pengantar integrasi tiga moda.",
              },
              {
                id: "B",
                text: "Kalimat (2), karena memusatkan perhatian pada warga kawasan penyangga sehingga mempersempit cakupan layanan kota.",
                isCorrect: false,
                trapReason: "Justru kawasan penyangga ke pusat kota menjelaskan manfaat langsung tarif terpadu.",
              },
              {
                id: "C",
                text: "Kalimat (3), karena membahas pengaturan jadwal pusat kendali lalu lintas yang berbeda dari isu tiket elektronik.",
                isCorrect: false,
                trapReason: "Sinkronisasi jadwal adalah bagian sah integrasi layanan antarmoda bersama penyatuan tiket.",
              },
              {
                id: "D",
                text: "Kalimat (4), karena mengulas perpindahan pengguna kendaraan pribadi yang belum tentu terjadi di seluruh koridor.",
                isCorrect: false,
                trapReason: "Kalimat (4) menyimpulkan dampak kohesif dari kalimat (1)-(3).",
              },
              {
                id: "E",
                text: "Kalimat (5), karena beralih ke ciri arsitektur cagar budaya stasiun yang terputus dari fokus integrasi layanan.",
                isCorrect: true,
              },
            ],
            steps: [
              "Rangkai benang merah (1)-(4): tiket elektronik → tarif terpadu → sinkronisasi jadwal → pindah ke angkutan massal.",
              "Bandingkan dengan kalimat (5): jendela lengkung tinggi, ubin teraso, bangunan kolonial cagar budaya.",
              "Jelas terputus fokus topiknya meski menyertakan kata 'stasiun' → `Opsi E`.",
            ],
            answer: "`Opsi E` (Kalimat (5), beralih ke arsitektur cagar budaya stasiun)",
            shortcutNote:
              "Pindai tiap kalimat hanya 3 kata pertamanya dan 3 kata terakhirnya: `arsitektur kolonial / teraso / cagar budaya` langsung menonjol sebagai kalimat asing!",
          },
        ],
        commonPitfall:
          "Menyangka kalimat (3) tentang jadwal keluar dari topik tiket di kalimat (1). Jangan pernah mengecilkan gagasan utama menjadi satu detail kalimat pertama saja.",
      },
    ],
    strategyLadder: {
      basicLabel: "Basic (Pindai Penanda)",
      basic: "Jangan membaca paragraf dua kali; tandai kalimat pertama, kalimat terakhir, dan akhir rincian opsi.",
      standardLabel: "Standard (Kaidah EYD V)",
      standard: "Terapkan 3 rumus EYD V: keparalelan imbuhan setara, unsur terikat serangkai (`pasca-`, `antar-`), dan nama jenis geografi kecil.",
      shortcutLabel: "Shortcut (< 25 Detik)",
      shortcut: "Cek kata terakhir daftar (paralel & nama jenis `gula jawa`), lalu cek rujukan pengganti di kalimat akhir wacana.",
      analysis: "Ketelitian pada satu huruf kapital atau imbuhan di butir ketiga memotong 3-4 opsi pengecoh secara instan.",
    },
    decisionTree: [
      {
        step: "Tahap 1 · Soal Mekanik EYD V & Kalimat Efektif",
        question: "Apakah soal meminta kalimat baku, huruf kapital, atau keparalelan?",
        branches: [
          {
            condition: "Keparalelan unsur perincian koma",
            outcome: "Audit Kesamaan Imbuhan Item 1-2-3",
            rule: "Nomina `peN-an` harus ketemu `peN-an`; verba aktif `meN-` harus ketemu `meN-` hingga akhir.",
          },
          {
            condition: "Gabungan kata + unsur terikat + nama jenis geografi",
            outcome: "Terikat & Konfiks Rangkai; Nama Jenis Kecil",
            rule: "`pascapenugasan`, `antarwilayah`, `menandatangani` serangkai; `kerja sama` pisah; `gula jawa`, `kunci inggris` kecil.",
          },
        ],
      },
      {
        step: "Tahap 2 · Soal Wacana Kebijakan Panjang",
        question: "Apakah soal menanya gagasan utama, rujukan anaforis, atau kalimat sumbang?",
        branches: [
          {
            condition: "Frasa rujuk `mekanisme tersebut menggantikan Y`",
            outcome: "Kunci Sistem Baru di Kalimat Topik",
            rule: "Gugurkan objek lama (`Y`) dan alokasi pelengkap; cocokkan dengan subjek sistem pengubah di kalimat 1.",
          },
          {
            condition: "Memilih kalimat sumbang dalam paragraf 5 kalimat",
            outcome: "Cari Kalimat Berpindah Subtopik",
            rule: "Abaikan kemiripan 1 kata benda (`stasiun`); cari kalimat yang lari ke topik asing (arsitektur kolonial cagar budaya).",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Bahasa Indonesia EYD V & wacana menyumbang 6-7 soal cepat pada TWK SKD yang idealnya tuntas dalam rata-rata 35 detik.",
      bumnApplication:
        "Kemampuan menyaring ide pokok teks panjang mempercepat membaca wacana Verbal BUMN maupun surat edaran dinas.",
      lpdpScoringImpact:
        "Penguasaan tata tulis EYD V menjaga kebersihan bahasa esai kontribusi dan proposal studi berbahasa Indonesia.",
    },
    questions: [
      {
        id: "m29-q1",
        difficulty: "Dasar",
        question:
          "Penulisan gabungan kata dan unsur terikat berikut yang 100% sesuai kaidah `EYD Edisi V` adalah ...",
        options: [
          "paska penugasan, antarwilayah, menyebar luaskan, tanda-tangan",
          "pascapenugasan, antarwilayah, kerja sama, tanggung jawab",
          "paska penugasan, antar wilayah, kerjasama, tanggungjawab",
          "pascapenugasan, antar wilayah, menanda tangani, kerjasama",
        ],
        correctAnswer: "pascapenugasan, antarwilayah, kerja sama, tanggung jawab",
        ruleReference: "EYD V: Penulisan Gabungan Kata & Unsur Terikat",
        explanation:
          "Unsur terikat (pasca-, antar-) dirangkai, sedangkan gabungan kata tanpa konfiks (kerja sama, tanggung jawab) ditulis terpisah.",
      },
      {
        id: "m29-q2",
        difficulty: "Menengah",
        question:
          "Pemakaian huruf kapital nama diri geografi, jabatan, dan nama jenis berunsur geografi yang seluruhnya tepat menurut `EYD V` adalah ...",
        options: [
          "Usai meninjau Selat Sunda, Bupati Sleman bersama seorang bupati membeli gula jawa dan kunci inggris.",
          "Usai meninjau Selat Sunda, seorang Bupati bersama Bupati Sleman membeli Gula Jawa dan kunci inggris.",
          "Usai meninjau selat Bali, bupati Banyuwangi bersama seorang bupati membeli gula jawa dan Kunci Inggris.",
          "Usai meninjau Danau toba, Bupati Sleman bersama seorang Gubernur membeli Pisang Ambon dan jeruk bali.",
        ],
        correctAnswer:
          "Usai meninjau Selat Sunda, Bupati Sleman bersama seorang bupati membeli gula jawa dan kunci inggris.",
        ruleReference: "EYD V: Huruf Kapital Geografi, Jabatan & Nama Jenis",
        explanation:
          "Selat Sunda (nama diri geografi) & Bupati Sleman (jabatan + tempat) kapital; seorang bupati (jabatan umum), gula jawa, dan kunci inggris (nama jenis) kecil.",
      },
      {
        id: "m29-q3",
        difficulty: "Menengah",
        question:
          "Kalimat laporan dinas berikut yang memenuhi syarat **keparalelan** imbuhan secara tepat adalah ...",
        options: [
          "Agenda arsip mencakup penertiban dokumen lama, pemutakhiran pangkalan data, serta mengawasi akses pegawai.",
          "Tim digital bertugas merancang antarmuka aduan, menguji ketahanan peladen, lalu dievaluasi tiap triwulan.",
          "Setiap perda harus diverifikasi biro hukum, diselaraskan dengan aturan pusat, dan pengesahan gubernur.",
          "Tahapan pembenahan meliputi pemetaan ulang prosedur, penyederhanaan syarat berkas, dan pemantauan berkala.",
        ],
        correctAnswer:
          "Tahapan pembenahan meliputi pemetaan ulang prosedur, penyederhanaan syarat berkas, dan pemantauan berkala.",
        ruleReference: "Syarat Kalimat Efektif: Kesejajaran / Keparalelan",
        explanation:
          "Ketiga unsur rincian seragam memakai nomina peN-an (pemetaan, penyederhanaan, pemantauan), bukan mencampur nomina dengan verba.",
      },
      {
        id: "m29-q4",
        difficulty: "Lanjutan",
        question:
          "Dalam paragraf tentang kewajiban sensor air limbah waktu nyata guna menggantikan pelaporan manual triwulanan & pengawasan reaktif, frasa `mekanisme tersebut` di kalimat terakhir merujuk pada ...",
        options: [
          "Pelaporan manual triwulanan berbasis sampel berkala yang lamban mendeteksi kebocoran",
          "Alokasi ganti rugi kerusakan sungai sesudah limbah mencemari permukiman warga",
          "Pemasangan sensor pemantau mutu air limbah waktu nyata yang terhubung ke peladen dinas lingkungan",
          "Pola pengawasan reaktif menunggu aduan warga sekitar kawasan industri",
        ],
        correctAnswer:
          "Pemasangan sensor pemantau mutu air limbah waktu nyata yang terhubung ke peladen dinas lingkungan",
        ruleReference: "Kohesi Anaforis & Rujukan Frasa Wacana",
        explanation:
          "Secara logika kalimat penggantian ('menggantikan pengawasan reaktif'), mekanisme tersebut merujuk pada sistem baru berbasis sensor waktu nyata.",
      },
      {
        id: "m29-q5",
        difficulty: "Dasar",
        question:
          "Saat empat kalimat awal membahas penyatuan tiket elektronik, tarif terpadu, dan sinkronisasi jadwal antarmoda di stasiun, kalimat tentang jendela kolonial dan ubin teraso stasiun harus dihapus karena ...",
        options: [
          "Kalimat sumbang: beralih ke arsitektur bangunan yang terputus dari fokus integrasi layanan",
          "Mengandung kata tidak baku tentang moda transportasi komuter",
          "Menjelaskan manfaat penyatuan tarif terlalu panjang bagi pembaca kota",
          "Tidak mencantumkan persentase potongan harga tiket untuk penumpang harian",
        ],
        correctAnswer:
          "Kalimat sumbang: beralih ke arsitektur bangunan yang terputus dari fokus integrasi layanan",
        ruleReference: "Kepaduan Paragraf & Deteksi Kalimat Sumbang",
        explanation:
          "Kesamaan kata 'stasiun' tidak menjamin kepaduan bila gagasan kalimat melenceng ke arsitektur bangunan alih-alih integrasi angkutan.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m29-err1",
        flawLocation: "EYD V Unsur Geografi Menjadi Nama Jenis",
        flawedWork:
          "Menulis `Gula Jawa`, `Jeruk Bali`, `Pisang Ambon`, dan `Kunci Inggris` dengan huruf kapital karena mengandung nama wilayah.",
        correctedWork:
          "Gunakan huruf kecil seluruhnya (`gula jawa`, `jeruk bali`, `pisang ambon`, `kunci inggris`) karena menyatakan nama jenis produk, bukan lokasi geografis.",
        reason: "Kapitalisasi geografi hanya berlaku bagi nama tempat sejati seperti Selat Sunda, Danau Toba, atau Gunung Merapi.",
      },
      {
        id: "m29-err2",
        flawLocation: "Menentukan Gagasan Utama & Kalimat Sumbang",
        flawedWork:
          "Memilih kalimat pertama sebagai gagasan utama paragraf mobil lab keliling, serta mempertahankan kalimat arsitektur stasiun karena masih menyebut kata stasiun.",
        correctedWork:
          "Uji rantai solusi paragraf: gagasan utama terletak pada solusi mobil lab keliling, dan kalimat arsitektur kolonial dibuang karena memutus fokus integrasi layanan.",
        reason: "Kata benda serupa sering dipasang sebagai pengecoh koherensi maupun latar masalah awal.",
      },
    ],
  },
];
