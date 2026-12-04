import type { LearningModule } from "../../types/modules";

export const PHASE5_MODULES: LearningModule[] = [
  {
    id: "mod-17-pancasila-nasionalisme",
    moduleNumber: 17,
    phaseNumber: 5,
    phaseName: "Fase 5: TWK Kebangsaan, Konstitusi & EYD V",
    tone: "c-crimson",
    title: "Pengamalan Pancasila, Nasionalisme & Bela Negara",
    subtitle:
      "Membedakan batas pengamalan Sila 1 hingga 5 pada kasus HOTS, nasionalisme inklusif vs chauvinisme, serta 5 nilai dasar Bela Negara.",
    levelBadge: "Fase 5 · Modul 17",
    estimatedMinutes: 18,
    linkedExerciseType: "National Foundation",
    tags: ["twk", "pancasila", "nasionalisme", "bela negara", "sila 2", "sila 5", "chauvinisme"],
    mentalModelIntro:
      "Soal TWK CPNS modern tidak lagi bertanya berapa jumlah bulu sayap Garuda atau tanggal lahir tokoh secara hafalan mentah. Hampir seluruh soal Pancasila, Nasionalisme, dan Bela Negara kini disajikan dalam format **studi kasus HOTS (*Higher Order Thinking Skills*)**: kamu diberi skenario sehari-hari ASN atau warga negara, lalu diminta menentukan sila yang paling tepat, sikap kebangsaan yang menyimpang, atau nilai dasar Bela Negara yang terwujud.\n\nKesalahan terbanyak peserta terjadi karena mengandalkan 'perasaan baik' tanpa menguji **objek tindakan** dalam narasi soal. Akibatnya, kasus penghormatan hak pejalan kaki (`Sila 5`) sering tertukar dengan empati kemanusiaan (`Sila 2`), dan kebanggaan berlebihan yang merendahkan negara lain (`chauvinisme`) terkadang dikira nasionalisme sejati.\n\nDi modul ini, kamu akan memetakan batas tegas pengamalan `Sila 1` sampai `Sila 5` merujuk `TAP MPR No. I/MPR/2003`, membedah teknik cepat memisahkan `Sila 2` vs `Sila 5`, membedakan nasionalisme inklusif dari penyimpangan primordialisme dan chauvinisme, serta menguasai `5 Nilai Dasar Bela Negara` menurut `UU No. 23 Tahun 2019`.",
    goldenRules: [
      "Uji selalu **objek utama tindakan** di soal kasus Pancasila: ibadah/keyakinan -> `Sila 1`; martabat & HAM individu -> `Sila 2`; keutuhan bangsa & cinta tanah air -> `Sila 3`; musyawarah & demokrasi -> `Sila 4`; pemerataan, hak publik, & hidup hemat -> `Sila 5`.",
      "Pembeda cepat `Sila 2` vs `Sila 5`: `Sila 2` berfokus pada **kemanusiaan universal dan empati korban** (menolong tanpa syarat, anti-diskriminasi, HAM), sedangkan `Sila 5` berfokus pada **keadilan distributif dan tata tertib sosial-ekonomi** (antre, HAKI, subsidi tepat sasaran, tidak boros).",
      "Nasionalisme Indonesia bersifat **inklusif dan berdasar Pancasila**: cinta tanah air yang tetap menghormati bangsa lain. Begitu muncul unsur merendahkan bangsa lain, itu `chauvinisme`; jika mengutamakan suku/daerah asal secara sempit, itu `primordialisme`.",
      "Lima nilai dasar Bela Negara dalam `Pasal 7 ayat (3) UU No. 23/2019` diwujudkan ASN terutama melalui jalur **pengabdian sesuai profesi**, bukan semata wajib militer.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Peta Nilai Inti Sila 1-5 dalam Kasus HOTS",
        explanation:
          "Pengamalan Pancasila dalam `TAP MPR No. I/MPR/2003` (45 butir Pancasila yang menggantikan `TAP MPR No. II/MPR/1978`) tidak cukup dihafal kalimat per kalimat. Cara paling tajam untuk soal HOTS adalah mengenali **kata kunci pemicu** dan **ranah interaksi sosial** yang sedang disorot dalam cerita soal.\n\n| Sila | Fokus Inti | Kata Kunci Kasus HOTS di Ujian |\n| :--- | :--- | :--- |\n| `Sila 1` (Ketuhanan) | Relasi manusia dengan Tuhan & kebebasan beragama | Toleransi hari besar agama, tidak memaksakan keyakinan, menjaga ketenangan tempat ibadah |\n| `Sila 2` (Kemanusiaan) | Martabat manusia, HAM, empati universal | Donor darah, bantuan korban bencana lintas negara, anti-perundungan, kesetaraan gender & difabel |\n| `Sila 3` (Persatuan) | Keutuhan NKRI, cinta tanah air, Bhinneka Tunggal Ika | Bangga produk UMKM lokal, melestarikan bahasa & budaya Nusantara, mendahulukan kepentingan bangsa di atas golongan |\n| `Sila 4` (Kerakyatan) | Musyawarah mufakat, demokrasi, legawa hasil rapat | Menerima keputusan rapat meski usul pribadi ditolak, tidak memaksakan kehendak, aktif menggunakan hak pilih |\n| `Sila 5` (Keadilan Sosial) | Pemerataan kesejahteraan, keseimbangan hak-kewajiban, kesederhanaan | Menjaga fasilitas umum, menghormati hak cipta (HAKI), menyalurkan bansos objektif, tidak bergaya hidup mewah |",
        diagram: {
          kind: "pancasila-pillars",
          title: "Peta 5 Sila Pancasila & Pembeda Sila 2 vs Sila 5",
          caption:
            "Klik setiap pilar Sila 1 hingga 5 untuk menelaah fokus nilai inti, penanda soal HOTS, serta garis pemisah tegas antara Sila 2 dan Sila 5.",
        },
        formula:
          "Sila 1: `Iman & Toleransi` (kebebasan beribadah) | Sila 2: `HAM & Empati` (martabat individu universal) | Sila 3 & 4: `NKRI & Musyawarah` (persatuan vs forum putusan) | Sila 5: `Distribusi Adil` (hak publik, HAKI, hemat)",
        contrastive: {
          incorrectApproach:
            "Melihat kata 'gotong royong' dalam soal langsung memilih `Sila 3` tanpa membaca konteks kalimat berikutnya.",
          correctApproach:
            "Baca tujuan gotong royongnya: jika untuk menjaga kerukunan lintas suku demi keutuhan bangsa -> `Sila 3`; jika untuk membangun pemerataan fasilitas publik dan kesejahteraan warga bersama -> `Sila 5`.",
          reason:
            "Soal TWK HOTS sering memasang satu kata umpan (seperti 'adil', 'gotong royong', atau 'hukum'). Penentu sila selalu **konteks tujuan tindakan**, bukan satu kata lepas.",
        },
        examples: [
          {
            problem:
              "Dalam rapat penyusunan program kerja dinas, usulan inovasi Rina tidak terpilih karena mayoritas peserta sepakat menjalankan skema pelayanan keliling dari tim lain. Meski kecewa, Rina tetap mendukung penuh dan ikut mengeksekusi keputusan rapat tersebut secara profesional. Pengamalan sila berapakah sikap Rina?",
            steps: [
              "Identifikasi arena interaksi: forum rapat pengambilan keputusan bersama.",
              "Amati sikap tokoh: menghargai hasil musyawarah mufakat dan melaksanakannya dengan iktikad baik serta tanggung jawab meski usulan pribadi kalah.",
              "Cocokkan dengan butir Pancasila: menerima dan melaksanakan hasil keputusan musyawarah adalah inti `Sila 4`.",
            ],
            answer: "`Sila 4` (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan)",
            shortcutNote:
              "Setiap kali kasus menyorot rapat, voting, perbedaan pendapat dalam forum, atau sikap legawa menjalankan keputusan bersama, fokus langsung ke `Sila 4`.",
          },
          {
            problem:
              "Seorang pengusaha muda menolak mengganti label produk tenun lokalnya dengan merek luar negeri agar terkesan mahal. Ia justru mempromosikan nama daerah perajin asli Indonesia hingga menembus pasar ekspor. Nilai Pancasila manakah yang paling menonjol?",
            steps: [
              "Identifikasi objek tindakan: kebanggaan terhadap karya budaya daerah dan identitas produk dalam negeri.",
              "Uji apakah ada unsur merendahkan bangsa lain: tidak ada (sehingga bukan chauvinisme).",
              "Bangga memakai serta memajukan produk dan budaya tanah air merupakan wujud cinta tanah air pada `Sila 3`.",
            ],
            answer: "`Sila 3` (Persatuan Indonesia)",
            shortcutNote:
              "Cinta produk dalam negeri, pelestarian bahasa daerah/nasional, dan menjaga kedaulatan budaya selalu berlabuh di `Sila 3`.",
          },
        ],
        commonPitfall:
          "Tertukar antara `Sila 3` dan `Sila 1` saat ada kasus kerukunan. Jika fokus utamanya penghormatan tata cara ibadah atau hari raya keagamaan, itu `Sila 1`; jika fokus utamanya persatuan lintas suku, bahasa, dan wilayah demi keutuhan NKRI, itu `Sila 3`.",
      },
      {
        stepNumber: "02",
        title: "Jebakan Paling Sering: Membedakan Sila 2 vs Sila 5",
        explanation:
          "Di antara seluruh soal pengamalan Pancasila, pasangan `Sila 2` (Kemanusiaan yang Adil dan Beradab) dan `Sila 5` (Keadilan Sosial bagi Seluruh Rakyat Indonesia) menyumbang kesalahan tertinggi karena keduanya sama-sama memuat kata **adil**.\n\nKunci pemisahnya terletak pada **skala dan jenis keadilan**:\n- **`Sila 2` berbicara tentang keadilan kemanusiaan (moral & HAM)**: mengakui kesetaraan harkat setiap manusia tanpa diskriminasi suku, agama, ras, kelas sosial, atau disabilitas; berani membela kebenaran ketika ada penindasan; serta menolong sesama manusia yang menderita (termasuk warga negara asing).\n- **`Sila 5` berbicara tentang keadilan sosial (distribusi, hak publik, & gaya hidup)**: menjaga keseimbangan hak dan kewajiban di tengah masyarakat, menghormati hak orang lain di fasilitas umum (antre, tidak parkir di trotoar), menghargai karya dan hak cipta (HAKI), menolak gaya hidup mewah atau pemborosan, serta memastikan pembagian sumber daya/pelayanan publik merata sesuai aturan.",
        formula:
          "Uji Sila 2: `Martabat & HAM` (setara sebagai manusia) | Uji Sila 5: `Distribusi & Hak Publik` (merata, tertib, hemat) | Kata Kunci Sila 2: `empati, anti-diskriminasi, bantuan bencana` | Kata Kunci Sila 5: `antre, HAKI, bansos merata, tidak mewah`",
        contrastive: {
          incorrectApproach:
            "Menganggap larangan membeli perangkat lunak bajakan atau tidak menyerobot antrean sebagai `Sila 2` karena terasa 'beradab'.",
          correctApproach:
            "Klasifikasikan pelanggaran hak cipta (pembajakan) dan menyerobot antrean/fasilitas publik sebagai pelanggaran `Sila 5`, karena menyangkut **penghormatan terhadap hasil karya dan hak sosial orang lain**.",
          reason:
            "Dalam butir resmi `Sila 5` (`TAP MPR I/MPR/2003`), menghormati hak orang lain, suka menghargai hasil karya orang lain yang bermanfaat bagi kemajuan bersama, dan tidak merugikan kepentingan umum adalah indikator baku keadilan sosial.",
        },
        examples: [
          {
            problem:
              "Bandingkan dua tindakan berikut: (A) Tim medis Indonesia dikirim membantu korban gempa di negara tetangga tanpa memandang perbedaan kewarganegaraan; (B) Kepala desa menyalurkan bantuan pangan sesuai basis data keluarga prasejahtera dan menolak mendahulukan kerabatnya yang mampu. Tentukan sila yang tepat untuk (A) dan (B).",
            steps: [
              "Telaah kasus (A): bantuan darurat kemanusiaan lintas negara berlandaskan empati universal dan kesetaraan derajat manusia -> `Sila 2`.",
              "Telaah kasus (B): pemerataan distribusi sumber daya/bantuan sosial kepada warga berhak tanpa nepotisme -> keadilan distributif `Sila 5`.",
              "Pastikan tidak tertukar: (A) menyelamatkan martabat/nyawa manusia lintas batas (`Sila 2`), sedangkan (B) membagi jatah kesejahteraan rakyat secara objektif (`Sila 5`).",
            ],
            answer: "(A) `Sila 2` dan (B) `Sila 5`",
            shortcutNote:
              "Tanyakan satu pertanyaan cepat: 'Apakah ini soal **nyawa/HAM/empati manusia** (`Sila 2`) atau soal **pembagian hak/fasilitas/harta/karya di masyarakat** (`Sila 5`)?'",
          },
          {
            problem:
              "Seorang pejabat daerah rutin memamerkan jam tangan mewah dan mobil sport di media sosial saat sebagian warga wilayahnya masih kesulitan akses air bersih. Dari sudut pandang butir Pancasila, perilaku tersebut paling tegas bertentangan dengan sila keberapa?",
            steps: [
              "Identifikasi perilaku: bergaya hidup mewah (*flexing*) dan bersifat pemborosan di tengah kesenjangan sosial.",
              "Cocokkan dengan butir pengamalan Pancasila: 'Tidak menggunakan hak milik untuk hal-hal yang bersifat pemborosan dan gaya hidup mewah' adalah butir eksplisit `Sila 5`.",
              "Tentukan jawaban akhir: pelanggaran `Sila 5`.",
            ],
            answer: "`Sila 5` (Keadilan Sosial bagi Seluruh Rakyat Indonesia)",
            shortcutNote:
              "Segala isu hidup hemat, anti-konsumtif, larangan pamer kekayaan, dan larangan pemerasan/pemborosan selalu merujuk pada `Sila 5`.",
          },
        ],
        commonPitfall:
          "Terkecoh kata 'adil' pada kalimat soal. Menegakkan keadilan bagi korban perundungan atau diskriminasi rasial adalah `Sila 2` (martabat manusia), sedangkan keadilan dalam pembagian upah, akses layanan, pajak, dan fasilitas publik adalah `Sila 5`.",
      },
      {
        stepNumber: "03",
        title: "Nasionalisme, Patriotisme, Chauvinisme & Primordialisme",
        explanation:
          "Nasionalisme Indonesia lahir bukan dari kesamaan ras, suku, atau agama, melainkan dari **kesamaan nasib, sejarah perjuangan, dan cita-cita hidup bersama** dalam wadah NKRI (sebagaimana ditegaskan konsep *civic nationalism* dan gagasan Ernest Renan tentang kehendak bersatu). Karena berpijak pada Pancasila, nasionalisme Indonesia bersifat **inklusif**: mencintai tanah air sekaligus menghargai martabat bangsa lain.\n\nDalam soal TWK, peserta diuji untuk membedakan nasionalisme sehat dari empat konsep pengganggu integrasi:\n- **Patriotisme**: wujud nyata nasionalisme berupa sikap berani, pantang menyerah, dan rela berkorban jiwa, raga, waktu, maupun tenaga demi kejayaan bangsa.\n- **Chauvinisme**: cinta tanah air yang sempit dan berlebihan sehingga menganggap bangsa sendiri paling unggul dan merendahkan bangsa lain (bertentangan dengan `Sila 2`).\n- **Primordialisme**: keterikatan berlebihan pada identitas bawaan sejak lahir (daerah asal, suku, kekerabatan) hingga mengalahkan objektivitas dan kepentingan nasional.\n- **Etnosentrisme**: menilai budaya kelompok lain menggunakan ukuran budayanya sendiri dan memandang budaya sendiri paling benar.",
        formula:
          "Nasionalisme: `Cinta NKRI inklusif` (setia pada negara-bangsa) | Patriotisme: `Aksi rela berkorban` (pembuktian nyata) | Chauvinisme: `Bangga berlebihan` (merendahkan bangsa lain) | Primordialisme: `Fanatisme asal-usul` (suku/daerah di atas NKRI)",
        examples: [
          {
            problem:
              "Seorang kepala bidang di instansi pusat selalu memprioritaskan pegawai yang berasal dari provinsi kelahirannya untuk mendapatkan promosi jabatan dan pelatihan luar negeri, meski penilaian kinerja kandidat dari daerah lain jauh lebih tinggi. Penyimpangan wawasan kebangsaan apakah yang terjadi?",
            steps: [
              "Identifikasi dasar keberpihakan: kesamaan daerah asal/ikatan bawaan lahir.",
              "Bandingkan konsep: bukan `chauvinisme` (tidak membandingkan antarnegara), bukan sekadar `etnosentrisme` (tidak menilai adat budaya), melainkan keberpihakan berdasar ikatan asal-usul yang menggerus persatuan.",
              "Kunci istilah paling tepat: `primordialisme` (sering bersinggungan dengan nepotisme daerah).",
            ],
            answer: "`Primordialisme`",
            shortcutNote:
              "Jika ada favoritisme berdasar suku, kampung halaman, atau garis kekerabatan di ruang publik/birokrasi, jawabannya hampir pasti `primordialisme`.",
          },
        ],
        commonPitfall:
          "Menyamakan **nasionalisme** dengan **patriotisme** secara mentah. Jika soal menekankan *kesadaran, rasa bangga, dan identitas berbangsa* (misal memakai bahasa Indonesia dengan bangga), pilih `nasionalisme`; jika menekankan *tindakan pengorbanan nyata* (misal rela ditempatkan di pulau terluar demi melayani warga), pilih `patriotisme`.",
      },
      {
        stepNumber: "04",
        title: "5 Nilai Dasar Bela Negara (UU 23/2019 PSDN) & Implementasi Profesi",
        explanation:
          "Landasan konstitusional Bela Negara tercantum jelas dalam `Pasal 27 ayat (3) UUD NRI 1945` ('Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara') dan `Pasal 30 ayat (1) UUD NRI 1945` terkait pertahanan dan keamanan negara. Secara operasional, `UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara (PSDN)` menegaskan bahwa Bela Negara tidak identik dengan angkat senjata semata.\n\nBerdasarkan `Pasal 6 ayat (2) UU 23/2019`, keikutsertaan warga negara dalam Bela Negara diselenggarakan melalui 4 jalur: (1) pendidikan kewarganegaraan, (2) pelatihan dasar kemiliteran secara wajib, (3) pengabdian sebagai prajurit TNI secara sukarela atau wajib, dan (4) **pengabdian sesuai dengan profesi**. Bagi ASN, dokter, guru, peneliti, dan analis siber, jalur keempat inilah medan utama Bela Negara.\n\nAdapun **`5 Nilai Dasar Bela Negara`** menurut `Pasal 7 ayat (3) UU No. 23 Tahun 2019` adalah:\n1. **Cinta tanah air**: menjaga kelestarian wilayah/lingkungan, bangga sejarah dan produk bangsa.\n2. **Sadar berbangsa dan bernegara**: patuh hukum, taat pajak, menjalankan hak dan kewajiban konstitusional, berpartisipasi aktif dalam pemilu.\n3. **Setia pada Pancasila sebagai ideologi negara**: mengamalkan nilai Pancasila dan menangkal paham radikalisme/intoleransi.\n4. **Rela berkorban untuk bangsa dan negara**: bersedia mendahulukan kepentingan publik di atas kenyamanan pribadi, siap bertugas di wilayah 3T.\n5. **Kemampuan awal Bela Negara**: kesiapan mental/psikis, kecerdasan, kesehatan jasmani, serta penguasaan kompetensi profesi dan disiplin kerja.",
        formula:
          "Cinta Tanah Air: `Lestarikan alam & produk lokal` | Sadar Berbangsa: `Taat hukum, pajak & pemilu` | Setia Pancasila: `Amalkan nilai & tolak radikalisme` | Rela Berkorban + Kemampuan Awal: `Pengabdian 3T + sehat & kompeten`",
        examples: [
          {
            problem:
              "Seorang ASN pranata komputer rutin memperbarui kompetensinya di bidang keamanan jaringan, menjaga kebugaran fisik, dan menambal celah keamanan server layanan publik agar data kependudukan tidak diretas. Nilai dasar Bela Negara manakah yang paling langsung tercermin?",
            steps: [
              "Identifikasi wujud kegiatan: peningkatan keterampilan profesi, kesiapan mental-fisik, dan pengamanan aset negara sesuai keahlian kerja.",
              "Cocokkan dengan 5 nilai `Pasal 7 ayat (3) UU 23/2019`: kesiapan fisik, psikis, kecerdasan, dan keterampilan untuk membela negara sesuai profesi adalah `Kemampuan awal Bela Negara`.",
              "Konfirmasi jalur keikutsertaan: `pengabdian sesuai dengan profesi` (`Pasal 6 ayat (2)`).",
            ],
            answer: "`Kemampuan awal Bela Negara` (melalui jalur pengabdian sesuai profesi)",
            shortcutNote:
              "Setiap kali soal menyorot peningkatan kompetensi kerja, literasi digital/keamanan siber, menjaga kesehatan jasmani, atau pelatihan kedisiplinan profesi, arahkan ke `Kemampuan awal Bela Negara`.",
          },
        ],
        commonPitfall:
          "Mengira Bela Negara hanya relevan ketika terjadi agresi militer asing. Pada era modern, ancaman nonmiliter (serangan siber, hoaks pemecah belah, narkoba, korupsi, dan kerusakan lingkungan) dihadapi setiap hari lewat pengabdian profesi dan kepatuhan hukum.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Hafalan Lepas (Rawan Terkecoh)",
      basic:
        "Menghafal teks 45 butir Pancasila secara mentah tanpa memahami kategori nilainya, lalu menebak jawaban berdasarkan satu kata yang terasa mirip di soal (misal melihat kata 'adil' langsung memilih Sila 5).",
      standardLabel: "Cara Analisis Objek & Tujuan (30 detik)",
      standard:
        "Membaca penuh skenario kasus, menandai pelaku, tindakan inti, dan dampak sosialnya, lalu mencocokkannya ke 5 pilar Pancasila, spektrum nasionalisme, atau 5 nilai dasar Bela Negara `UU 23/2019`.",
      shortcutLabel: "Cara Pindai Pembeda Cepat (15-20 detik)",
      shortcut:
        "Langsung ajukan filter berjenjang: Ibadah (`Sila 1`) -> Nyawa/HAM/Anti-diskriminasi (`Sila 2`) -> Cinta NKRI/Budaya/Persatuan (`Sila 3`) -> Rapat/Musyawarah (`Sila 4`) -> Distribusi/Fasilitas Umum/HAKI/Hemat (`Sila 5`). Untuk Bela Negara, pisahkan Taat Hukum (`Sadar Berbangsa`) vs Kesiapan Profesi (`Kemampuan Awal`).",
      analysis:
        "Filter berjenjang menutup celah jebakan sinonim yang sering dipasang pembuat soal TWK. Waktu baca menjadi terarah langsung pada inti perilaku tokoh, bukan teralihkan oleh cerita pengantar yang panjang.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Klasifikasi Skenario Pancasila (Sila 1 sampai 5)",
        question: "Apa objek dan dampak utama dari perilaku tokoh dalam cerita soal?",
        branches: [
          {
            condition: "Menyangkut kebebasan ibadah, iman, atau toleransi antaragama",
            outcome: "Kunci pada `Sila 1` (Ketuhanan Yang Maha Esa).",
            rule: "Pastikan konteksnya keyakinan/agama, bukan sekadar kerukunan adat suku.",
          },
          {
            condition: "Menyangkut martabat manusia, HAM, bantuan korban, atau anti-diskriminasi",
            outcome: "Kunci pada `Sila 2` (Kemanusiaan yang Adil dan Beradab).",
            rule: "Berlaku universal lintas suku, status sosial, bahkan lintas negara.",
          },
          {
            condition: "Menyangkut pemerataan layanan, HAKI, antrean, fasilitas publik, atau gaya hidup hemat",
            outcome: "Kunci pada `Sila 5` (Keadilan Sosial bagi Seluruh Rakyat Indonesia).",
            rule: "Fokus pada keseimbangan hak dan kewajiban sosial-ekonomi.",
          },
        ],
      },
      {
        step: "Langkah 2: Uji Sikap Kebangsaan & Nilai Bela Negara",
        question: "Apakah kasus menunjukkan pengabdian sehat atau penyimpangan eksklusif?",
        branches: [
          {
            condition: "Merendahkan negara/bangsa lain atas nama cinta tanah air",
            outcome: "Identifikasi sebagai `Chauvinisme` (menyimpang dari Sila 2 dan Sila 3).",
            rule: "Nasionalisme Indonesia selalu inklusif dan menghormati bangsa lain.",
          },
          {
            condition: "Memihak suku, daerah asal, atau keluarga dalam pelayanan/promosi publik",
            outcome: "Identifikasi sebagai `Primordialisme`.",
            rule: "Mengancam integrasi nasional dan sistem merit.",
          },
          {
            condition: "Taat pajak/hukum vs meningkatkan keahlian profesi & kebugaran",
            outcome: "Taat pajak/hukum -> `Sadar Berbangsa & Bernegara`; keahlian profesi/jasmani -> `Kemampuan Awal Bela Negara`.",
            rule: "Rujuk 5 nilai dasar `Pasal 7 ayat (3) UU No. 23 Tahun 2019`.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Dalam SKD CPNS TWK (30 soal), klaster Pancasila, Nasionalisme, dan Bela Negara menyumbang sekitar 10 hingga 14 soal berbentuk studi kasus HOTS. Menguasai pembeda `Sila 2` vs `Sila 5` dan 5 nilai `UU 23/2019` mengamankan separuh lebih ambang batas `PG TWK 65`.",
      bumnApplication:
        "Pada RBB BUMN tahap Wawasan Kebangsaan dan tes nilai kebangsaan instansi strategis, pembeda nasionalisme inklusif, anti-primordialisme di tempat kerja multikultural, serta kontribusi profesi menjadi tolok ukur utama.",
      lpdpScoringImpact:
        "Dalam esai kontribusi dan wawancara kebangsaan LPDP, kerangka pengabdian sesuai profesi (`UU 23/2019`) serta pemahaman keadilan sosial (`Sila 5`) memperkuat koherensi argumen komitmen kembali membangun Indonesia.",
    },
    questions: [
      {
        id: "m17-q1",
        difficulty: "Dasar",
        question:
          "Seorang analis data instansi pemerintah menolak menggunakan perangkat lunak desain bajakan meski anggarannya terbatas. Ia memilih memakai aplikasi sumber terbuka (*open-source*) berlisensi resmi agar tidak merugikan pencipta perangkat lunak. Sikap tersebut paling tepat mencerminkan pengamalan ...",
        options: [
          "Sila 2 karena menjunjung tinggi hak asasi manusia secara universal",
          "Sila 3 karena mendukung kemandirian teknologi dalam negeri",
          "Sila 4 karena mengambil keputusan sesuai kesepakatan tim kerja",
          "Sila 5 karena menghormati hak dan menghargai hasil karya orang lain",
        ],
        correctAnswer:
          "Sila 5 karena menghormati hak dan menghargai hasil karya orang lain",
        ruleReference: "Pembeda Sila 2 vs Sila 5 (Penghormatan HAKI & Hasil Karya)",
        explanation:
          "Menghormati hak orang lain dan menghargai hasil karya orang lain (termasuk hak kekayaan intelektual/lisensi perangkat lunak) merupakan butir pengamalan `Sila 5` (`TAP MPR No. I/MPR/2003`). Pilihan lain meleset dari objek utama tindakan, yakni perlindungan hak cipta.",
      },
      {
        id: "m17-q2",
        difficulty: "Menengah",
        question:
          "Ketika terjadi gempa besar di negara sahabat, relawan kesehatan dari Indonesia segera diberangkatkan untuk memberikan pertolongan medis kepada seluruh korban tanpa membedakan kewarganegaraan maupun latar belakang keyakinan. Tindakan ini terutama merupakan implementasi ...",
        options: [
          "Sila 1 karena menunjukkan kepedulian berdasarkan ajaran agama",
          "Sila 2 karena menjunjung martabat kemanusiaan dan solidaritas lintas bangsa",
          "Sila 3 karena mengharumkan nama Indonesia di tingkat internasional",
          "Sila 5 karena memeratakan distribusi layanan kesehatan di luar negeri",
        ],
        correctAnswer:
          "Sila 2 karena menjunjung martabat kemanusiaan dan solidaritas lintas bangsa",
        ruleReference: "Pengamalan Sila 2 (Kegiatan Kemanusiaan & Kerja Sama Bangsa)",
        explanation:
          "Gemar melakukan kegiatan kemanusiaan serta mengembangkan sikap hormat-menghormati dan bekerja sama dengan bangsa lain berdasarkan kesetaraan harkat manusia merupakan ciri khas `Sila 2`.",
      },
      {
        id: "m17-q3",
        difficulty: "Menengah",
        question:
          "Di sebuah forum diskusi daring, seorang warganet menyatakan bahwa budaya dan produk Indonesia jauh lebih bermartabat dibandingkan semua negara lain, lalu mengajak memboikot seluruh kerja sama akademik dengan peneliti asing karena dianggap pasti merusak jati diri bangsa. Sikap tersebut tergolong ...",
        options: [
          "Patriotisme progresif yang melindungi kedaulatan intelektual",
          "Nasionalisme sipil berbasis cinta tanah air",
          "Chauvinisme yang bertentangan dengan nilai kemanusiaan Pancasila",
          "Primordialisme kedaerahan dalam ruang digital",
        ],
        correctAnswer:
          "Chauvinisme yang bertentangan dengan nilai kemanusiaan Pancasila",
        ruleReference: "Nasionalisme Inklusif vs Chauvinisme",
        explanation:
          "Rasa cinta tanah air yang sempit dan berlebihan hingga merendahkan atau memusuhi bangsa lain disebut `chauvinisme`. Hal ini bertentangan dengan nasionalisme Indonesia yang inklusif dan menghormati kerja sama antarbangsa (`Sila 2`).",
      },
      {
        id: "m17-q4",
        difficulty: "Menengah",
        question:
          "Berdasarkan `Pasal 7 ayat (3) UU No. 23 Tahun 2019` tentang PSDN, tindakan warga negara yang secara tertib melaporkan SPT pajak tahunan tepat waktu, mematuhi rambu lalu lintas, dan menggunakan hak pilih dalam pemilu paling langsung mencerminkan nilai dasar Bela Negara berupa ...",
        options: [
          "Cinta tanah air",
          "Sadar berbangsa dan bernegara",
          "Setia pada Pancasila sebagai ideologi negara",
          "Kemampuan awal Bela Negara",
        ],
        correctAnswer: "Sadar berbangsa dan bernegara",
        ruleReference: "5 Nilai Dasar Bela Negara (UU No. 23 Tahun 2019)",
        explanation:
          "Kepatuhan terhadap hukum dan peraturan negara, tertib membayar pajak, serta partisipasi dalam demokrasi konstitusional (pemilu) adalah indikator utama nilai `Sadar berbangsa dan bernegara`.",
      },
      {
        id: "m17-q5",
        difficulty: "Lanjutan",
        question:
          "Seorang dokter ASN bersedia ditugaskan selama tiga tahun di puskesmas pulau terluar dengan akses transportasi terbatas. Untuk menunjang tugasnya, ia aktif mengikuti pelatihan kegawatdaruratan obstetri dan menjaga kebugaran fisiknya. Pasangan nilai dasar Bela Negara yang paling akurat menggambarkan kedua dimensi tersebut secara berurutan adalah ...",
        options: [
          "Cinta tanah air dan Setia pada Pancasila",
          "Sadar berbangsa dan Cinta tanah air",
          "Rela berkorban untuk bangsa dan negara serta Kemampuan awal Bela Negara",
          "Setia pada Pancasila serta Sadar berbangsa dan bernegara",
        ],
        correctAnswer:
          "Rela berkorban untuk bangsa dan negara serta Kemampuan awal Bela Negara",
        ruleReference: "Implementasi Profesi & 5 Nilai Dasar Bela Negara",
        explanation:
          "Kesediaan meninggalkan kenyamanan pribadi untuk mengabdi di pulau terluar mencerminkan `Rela berkorban untuk bangsa dan negara`, sedangkan penguatan kompetensi medis kegawatdaruratan dan kebugaran fisik mencerminkan `Kemampuan awal Bela Negara`.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m17-err1",
        flawLocation: "Klasifikasi butir Sila 2 vs Sila 5 pada kasus fasilitas publik",
        flawedWork:
          "Analisis peserta: 'Seorang pengendara tidak menyerobot jalur khusus pejalan kaki di trotoar merupakan pengamalan `Sila 2`, sebab menunjukkan sikap beradab terhadap sesama manusia.'",
        correctedWork:
          "Analisis tepat: 'Tidak menyerobot trotoar dan menghormati hak pengguna fasilitas umum merupakan pengamalan `Sila 5`, karena mencerminkan keseimbangan hak-kewajiban serta larangan merugikan kepentingan umum.'",
        reason:
          "Kata 'beradab' pada `Sila 2` merujuk pada martabat dan HAM universal, sedangkan ketertiban hak atas fasilitas umum dan tidak merugikan kepentingan publik secara spesifik berada di ranah `Sila 5`.",
      },
      {
        id: "m17-err2",
        flawLocation: "Pemahaman sempit mengenai ruang lingkup Bela Negara",
        flawedWork:
          "Analisis peserta: 'Warga sipil dan ASN baru dianggap melaksanakan kewajiban Bela Negara apabila mendaftar pelatihan militer atau bergabung dalam Komponen Cadangan.'",
        correctedWork:
          "Analisis tepat: 'Sesuai `Pasal 6 ayat (2) UU No. 23 Tahun 2019`, ASN melaksanakan Bela Negara secara sah melalui **pengabdian sesuai dengan profesi** (misalnya layanan publik bebas korupsi, keamanan siber, dan pendidikan) tanpa harus mengangkat senjata.'",
        reason:
          "Bela Negara mencakup empat jalur penyelenggaraan. Pengabdian sesuai profesi adalah instrumen utama menghadapi ancaman nonmiliter di era modern.",
      },
    ],
  },

  {
    id: "mod-18-uud-ketatanegaraan",
    moduleNumber: 18,
    phaseNumber: 5,
    phaseName: "Fase 5: TWK Kebangsaan, Konstitusi & EYD V",
    tone: "c-crimson",
    title: "UUD NRI 1945, Hierarki Hukum & Lembaga Negara",
    subtitle:
      "Makna 4 alinea Pembukaan UUD 1945, hierarki peraturan perundang-undangan UU 12/2011, serta kewenangan lembaga tinggi negara pasca-amandemen.",
    levelBadge: "Fase 5 · Modul 18",
    estimatedMinutes: 20,
    linkedExerciseType: "Government & Public Administration",
    tags: ["twk", "uud 1945", "hierarki hukum", "uu 12/2011", "mk", "ma", "lembaga negara"],
    mentalModelIntro:
      "Materi UUD NRI 1945 dan sistem ketatanegaraan sering terasa berat karena peserta mencoba menghafal ratusan ayat secara acak. Padahal, pembuat soal TWK CPNS selalu menguji **empat poros struktur konstitusi**: makna 4 alinea Pembukaan UUD 1945, hierarki peraturan perundang-undangan (`UU No. 12 Tahun 2011`), pembagian kewenangan lembaga negara pasca-amandemen (1999-2002), serta pembeda tegas antara `MK`, `MA`, dan `KY`.\n\nSalah satu jebakan klasik yang paling sering menjatuhkan peserta adalah memakai paradigma ketatanegaraan **sebelum amandemen**, misalnya mengira MPR masih menjadi 'Lembaga Tertinggi Negara' atau mencampuradukkan kewenangan uji materi `MK` dengan `MA`. Setelah 4 kali amandemen, Indonesia menganut kesetaraan lembaga negara dengan mekanisme *checks and balances* yang presisi.\n\nDi modul ini, kamu akan memetakan keempat alinea Pembukaan UUD 1945, mengunci 7 tingkat hierarki hukum beserta 3 asas konflik norma (`lex superior`, `lex specialis`, `lex posterior`), membedakan kewenangan `MPR`, `DPR`, `DPD`, `Presiden`, dan `BPK`, serta memisahkan ranah `MK`, `MA`, dan `KY` tanpa celah keraguan.",
    goldenRules: [
      "Pembukaan UUD NRI 1945 terdiri atas 4 alinea yang tidak boleh diubah; `Pasal 37 ayat (5)` juga mengunci bahwa **bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan**.",
      "Hafalkan urutan 7 tingkat hierarki `Pasal 7 ayat (1) UU No. 12/2011`: `UUD 1945 -> Tap MPR -> UU/Perppu -> PP -> Perpres -> Perda Provinsi -> Perda Kab/Kota` (`UU` dan `Perppu` berkedudukan **sejajar**).",
      "Kunci pembeda pertimbangan hak prerogatif Presiden (`Pasal 14`): **Grasi & Rehabilitasi** memperhatikan pertimbangan `MA` (`GR-MA`), sedangkan **Amnesti & Abolisi** memperhatikan pertimbangan `DPR` (`AA-DPR`).",
      "Kunci mutlak uji materi (*judicial review*): **`MK`** menguji `UU` terhadap `UUD 1945` (putusan final dan mengikat), sedangkan **`MA`** menguji peraturan **di bawah UU** (`PP`, `Perpres`, `Permen`, `Perda`) terhadap `UU`.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Makna 4 Alinea Pembukaan UUD 1945 & Batang Tubuh Kunci",
        explanation:
          "Pembukaan UUD NRI 1945 merupakan pokok kaidah negara yang fundamental (*staatsfundamentalnorm*) dan menjadi sumber motivasi sekaligus cita hukum bagi seluruh pasal di batang tubuh. Pemahaman tiap alinea sangat krusial untuk soal penalaran konstitusi:\n\n| Alinea | Kandungan Utama | Pokok Penalaran TWK |\n| :--- | :--- | :--- |\n| `Alinea 1` | Dalil objektif (penjajahan tidak sesuai perikemanusiaan & perikeadilan) + dalil subjektif (aspirasi merdeka) | Landasan politik luar negeri bebas aktif dan penolakan segala bentuk kolonialisme |\n| `Alinea 2` | Penghargaan perjuangan pergerakan & cita-cita negara: **merdeka, bersatu, berdaulat, adil, dan makmur** | Kemerdekaan bukan tujuan akhir, melainkan jembatan menuju masyarakat adil dan makmur |\n| `Alinea 3` | Motivasi spiritual ('Atas berkat rahmat Allah Yang Maha Kuasa') + pernyataan kemerdekaan | Pengakuan keseimbangan ikhtiar manusia dan rahmat Tuhan Yang Maha Esa |\n| `Alinea 4` | **4 hal fundamental**: 4 tujuan negara, ketentuan UUD, bentuk Republik berkedaulatan rakyat, dan rumusan **Pancasila** | Dasar hukum kebijakan publik: melindungi bangsa, menyejahterakan, mencerdaskan, dan ketertiban dunia |\n\nPada batang tubuh pasca-amandemen (4 kali: `1999`, `2000`, `2001`, `2002`), pasal yang paling sering hadir dalam studi kasus meliputi `Pasal 1 ayat (1)-(3)` (NKRI berbentuk Republik, kedaulatan rakyat dilaksanakan menurut UUD, negara hukum), `Pasal 7` (masa jabatan Presiden 5 tahun, maksimal dipilih kembali 1 kali masa jabatan), `Pasal 28A-28J` (HAM dan pembatasannya oleh UU), `Pasal 31 ayat (4)` (prioritas anggaran pendidikan minimal `20%` APBN dan APBD), serta `Pasal 33` dan `Pasal 34` (ekonomi kerakyatan dan jaminan sosial).",
        diagram: {
          kind: "uud-hierarchy",
          title: "Hierarki Peraturan UU 12/2011 & Uji Materi MK vs MA",
          caption:
            "Beralih antara tampilan 7 tingkat hierarki peraturan UU No. 12/2011 dan skema perbandingan uji materi Mahkamah Konstitusi vs Mahkamah Agung.",
        },
        formula:
          "Alinea 1: `Dalil Objektif & Subjektif` (anti-penjajahan) | Alinea 2: `Cita-Cita Negara` (merdeka-bersatu-berdaulat-adil-makmur) | Alinea 3: `Motivasi Spiritual` (rahmat Tuhan YME) | Alinea 4: `Tujuan Negara, UUD, Republik & Pancasila`",
        examples: [
          {
            problem:
              "Pemerintah Indonesia mengirimkan pasukan perdamaian Kontingen Garuda di bawah bendera PBB ke wilayah konflik serta aktif mendorong resolusi kemerdekaan negara terjajah. Kebijakan luar negeri tersebut terutama berlandaskan Pembukaan UUD NRI 1945 alinea keberapa?",
            steps: [
              "Identifikasi dua muatan kasus: menolak penjajahan di dunia dan ikut melaksanakan ketertiban dunia.",
              "Cocokkan dengan struktur Pembukaan: penolakan penjajahan karena tidak sesuai perikemanusiaan dan perikeadilan ada di `Alinea 1`, sedangkan tujuan negara 'ikut melaksanakan ketertiban dunia berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial' ada di `Alinea 4`.",
              "Jika opsi memfokuskan pada misi perdamaian dunia sebagai tujuan negara -> `Alinea 4`; jika menekankan hak segala bangsa bebas dari penjajahan -> `Alinea 1`.",
            ],
            answer: "`Alinea 4` (tujuan negara ikut melaksanakan ketertiban dunia) selaras dengan semangat anti-penjajahan `Alinea 1`",
            shortcutNote:
              "Hafalkan 4 tujuan negara di `Alinea 4`: **Melindungi** (pertahanan/hukum), **Menyejahterakan** (ekonomi/sosial), **Mencerdaskan** (pendidikan), dan **Ketertiban Dunia** (diplomasi/perdamaian).",
          },
          {
            problem:
              "Dalam pembahasan usulan amandemen kelima UUD NRI 1945 di sebuah simulasi sidang, muncul wacana mengubah bentuk negara kesatuan menjadi negara federal. Bagaimana kedudukan usulan tersebut menurut UUD NRI 1945?",
            steps: [
              "Rujuk aturan perubahan UUD pada `Pasal 37 UUD NRI 1945`.",
              "Cek `Pasal 37 ayat (5)`: secara tegas menyatakan bahwa khusus mengenai **bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan**.",
              "Simpulkan: usulan mengubah NKRI menjadi negara federal dilarang tegas oleh konstitusi.",
            ],
            answer: "`Inkonstitusional / tidak dapat diubah` berdasarkan `Pasal 37 ayat (5) UUD NRI 1945`",
            shortcutNote:
              "Dua hal yang dikunci tidak dapat diubah: Pembukaan UUD 1945 (kesepakatan dasar MPR) dan bentuk NKRI (`Pasal 37 ayat (5)`).",
          },
        ],
        commonPitfall:
          "Tertukar antara `Pasal 1 ayat (2)` sebelum dan sesudah amandemen. Pasca-amandemen, kedaulatan berada di tangan rakyat dan **dilaksanakan menurut Undang-Undang Dasar**, bukan lagi 'dilakukan sepenuhnya oleh MPR'.",
      },
      {
        stepNumber: "02",
        title: "Hierarki Peraturan Perundang-undangan (UU 12/2011) & Asas Lex Superior/Specialis/Posterior",
        explanation:
          "Tata urutan peraturan perundang-undangan Indonesia diatur dalam `Pasal 7 ayat (1) UU No. 12 Tahun 2011` (sebagaimana telah diubah dengan `UU No. 15 Tahun 2019` dan `UU No. 13 Tahun 2022`). Urutannya dari yang tertinggi hingga terendah adalah:\n\n1. `Undang-Undang Dasar Negara Republik Indonesia Tahun 1945` (`UUD NRI 1945`)\n2. `Ketetapan Majelis Permusyawaratan Rakyat` (`Tap MPR`)\n3. `Undang-Undang (UU)` / `Peraturan Pemerintah Pengganti Undang-Undang (Perppu)`\n4. `Peraturan Pemerintah (PP)`\n5. `Peraturan Presiden (Perpres)`\n6. `Peraturan Daerah Provinsi (Perda Provinsi)`\n7. `Peraturan Daerah Kabupaten/Kota (Perda Kab/Kota)`\n\nSementara itu, `Pasal 8 UU 12/2011` menegaskan bahwa **Peraturan Menteri (`Permen`)**, Peraturan Lembaga/Komisi, Peraturan Gubernur, Peraturan Bupati/Wali Kota, dan Peraturan Desa diakui keberadaannya dan mengikat sepanjang diperintahkan oleh peraturan lebih tinggi atau dibentuk berdasarkan kewenangan.\n\nApabila dua peraturan tampak saling bertentangan dalam sebuah kasus, terapkan **tiga asas penyelesaian konflik norma hukum**:\n- **`Lex superior derogat legi inferiori`**: peraturan yang lebih tinggi mengesampingkan peraturan yang lebih rendah (berlaku untuk tingkat hierarki berbeda).\n- **`Lex specialis derogat legi generali`**: peraturan yang bersifat khusus mengesampingkan peraturan yang bersifat umum (berlaku pada tingkat hierarki **sejajar**).\n- **`Lex posterior derogat legi priori`**: peraturan yang lebih baru mengesampingkan peraturan yang lebih lama pada materi yang sama (berlaku pada tingkat hierarki **sejajar**).",
        formula:
          "Hierarki Puncak: `UUD 1945 -> Tap MPR -> UU/Perppu` | Hierarki Bawah: `PP -> Perpres -> Perda Prov -> Perda Kab/Kota` | Beda Tingkat: `Lex superior` (tinggi kalahkan rendah) | Tingkat Sejajar: `Lex specialis` (khusus) & `Lex posterior` (baru)",
        contrastive: {
          incorrectApproach:
            "Menganggap `Perppu` berada di bawah `UU` atau sejajar dengan `PP` karena ada kata 'Peraturan Pemerintah' di dalamnya.",
          correctApproach:
            "Posisikan `Perppu` **sejajar dengan `UU`** di urutan ke-3 (`Pasal 7 ayat (1) huruf c UU 12/2011`), sebab `Perppu` ditetapkan Presiden dalam hal ihwal kegentingan memaksa (`Pasal 22 UUD 1945`) dan wajib diajukan ke DPR pada persidangan berikutnya untuk disetujui menjadi `UU` atau dicabut.",
          reason:
            "Jebakan nama 'Peraturan Pemerintah Pengganti Undang-Undang' sengaja dipakai di soal TWK untuk mengecoh peserta agar menempatkannya di level ke-4 (`PP`).",
        },
        examples: [
          {
            problem:
              "Dalam suatu perkara tindak pidana korupsi yang dilakukan pejabat pengadaan, jaksa menerapkan ancaman pidana dari `UU Tipikor`, bukan ketentuan umum dalam `KUHP`. Asas hukum manakah yang mendasari pilihan norma tersebut?",
            steps: [
              "Cek tingkat hierarki kedua peraturan: `UU Tipikor` dan `KUHP` (yang berbentuk Undang-Undang) berada pada tingkat hierarki yang **sejajar**.",
              "Amati sifat muatannya: `KUHP` mengatur pidana secara umum, sedangkan `UU Tipikor` mengatur secara khusus delik korupsi.",
              "Terapkan asas untuk norma sejajar khusus vs umum: `Lex specialis derogat legi generali`.",
            ],
            answer: "`Lex specialis derogat legi generali`",
            shortcutNote:
              "Cek dulu apakah hierarkinya beda atau sejajar. Beda tingkat -> pasti `Lex superior`. Sejajar -> cek apakah khusus vs umum (`Lex specialis`) atau baru vs lama (`Lex posterior`).",
          },
        ],
        commonPitfall:
          "Menggunakan asas `lex specialis` untuk memenangkan `Perda` atau `Permen` atas `UU`. Ingat: `lex specialis` dan `lex posterior` **hanya berlaku jika kedua peraturan berkedudukan sejajar**; peraturan lebih rendah tidak pernah boleh menyimpangi peraturan lebih tinggi.",
      },
      {
        stepNumber: "03",
        title: "Kewenangan Lembaga Negara Pasca-Amandemen (MPR, DPR, DPD, Presiden, BPK)",
        explanation:
          "Pasca-amandemen UUD NRI 1945, sistem ketatanegaraan Indonesia menerapkan prinsip pemisahan dan perimbangan kekuasaan (*checks and balances*) tanpa lagi mengenal 'Lembaga Tertinggi Negara'. Pahami pembagian kewenangan inti lima lembaga utama berikut:\n\n- **`MPR` (`Pasal 2-3`)**: Beranggotakan seluruh anggota `DPR` dan `DPD`. Berwenang mengubah dan menetapkan UUD (`Pasal 37`), melantik Presiden/Wapres, memberhentikan Presiden/Wapres dalam masa jabatannya menurut UUD (setelah putusan MK), serta memilih Wapres atau Presiden-Wapres bila terjadi kekosongan jabatan.\n- **`DPR` (`Pasal 20 & 20A`)**: Memegang kekuasaan membentuk UU bersama Presiden; menjalankan 3 fungsi (**Legislasi**, **Anggaran**, **Pengawasan**) serta memiliki 3 hak kelembagaan: **Hak Interpelasi** (meminta keterangan kebijakan penting/strategis), **Hak Angket** (penyelidikan atas pelaksanaan UU/kebijakan pemerintah yang diduga melanggar hukum), dan **Hak Menyatakan Pendapat**.\n- **`DPD` (`Pasal 22D`)**: Mengajukan dan ikut membahas RUU terkait otonomi daerah, hubungan pusat-daerah, pemekaran daerah, pengelolaan SDA, dan perimbangan keuangan; memberi pertimbangan atas RUU APBN, pajak, pendidikan, dan agama; serta mengawasi pelaksanaannya. Namun `DPD` **tidak memiliki hak memutus pengesahan UU**.\n- **`Presiden` (`Pasal 4-15`)**: Kepala Negara sekaligus Kepala Pemerintahan. Pada `Pasal 14`, pemberian **Grasi dan Rehabilitasi** memperhatikan pertimbangan `MA`, sedangkan **Amnesti dan Abolisi** memperhatikan pertimbangan `DPR`.\n- **`BPK` (`Pasal 23E-23G`)**: Lembaga bebas dan mandiri untuk memeriksa pengelolaan serta tanggung jawab keuangan negara, lalu menyerahkan hasil pemeriksaannya kepada **`DPR`, `DPD`, dan `DPRD`** sesuai kewenangannya.",
        formula:
          "MPR: `Ubah UUD & Lantik/Pecat Presiden` | DPR: `Legislasi, Anggaran, Pengawasan (Interpelasi-Angket)` | Presiden Ps. 14: `GR-MA (Grasi/Rehab) vs AA-DPR (Amnesti/Abolisi)` | BPK: `Audit Keuangan -> Lapor DPR, DPD, DPRD`",
        examples: [
          {
            problem:
              "Presiden berencana memberikan pengampunan hukum berupa penghapusan akibat hukum pidana secara massal (`amnesti`) kepada sejumlah narapidana politik, sekaligus memberikan pengurangan hukuman (`grasi`) kepada seorang terpidana tertentu. Pertimbangan lembaga manakah yang wajib diperhatikan Presiden untuk masing-masing keputusan tersebut?",
            steps: [
              "Rujuk `Pasal 14 UUD NRI 1945` yang membagi 4 hak prerogatif pengampunan Presiden menjadi 2 pasangan.",
              "`Amnesti` (pengampunan/penghapusan akibat pidana bagi kelompok) dan `Abolisi` (penghentian penuntutan) -> memperhatikan pertimbangan `DPR` (`Pasal 14 ayat (2)`).",
              "`Grasi` (pengurangan/perubahan hukuman atas putusan inkrah) dan `Rehabilitasi` (pemulihan nama baik) -> memperhatikan pertimbangan `MA` (`Pasal 14 ayat (1)`).",
            ],
            answer: "Amnesti memperhatikan pertimbangan `DPR`, sedangkan Grasi memperhatikan pertimbangan `MA`",
            shortcutNote:
              "Gunakan sandi cepat **`GR-MA`** (Grasi-Rehabilitasi ke Mahkamah Agung) dan **`AA-DPR`** (Amnesti-Abolisi ke DPR).",
          },
        ],
        commonPitfall:
          "Mengira `BPK` hanya melaporkan hasil pemeriksaan keuangan negara kepada Presiden atau DPR saja. Berdasarkan `Pasal 23E ayat (2) UUD NRI 1945`, hasil pemeriksaan `BPK` diserahkan kepada **`DPR`, `DPD`, dan `DPRD`** sesuai kewenangannya.",
      },
      {
        stepNumber: "04",
        title: "Kekuasaan Kehakiman: Membedakan MK, MA & KY secara Presisi",
        explanation:
          "Menurut `Pasal 24 ayat (2) UUD NRI 1945`, kekuasaan kehakiman dilakukan oleh sebuah **Mahkamah Agung (`MA`)** dan badan peradilan di bawahnya (Peradilan Umum, Agama, Militer, dan Tata Usaha Negara) serta oleh sebuah **Mahkamah Konstitusi (`MK`)**. Sementara itu, **Komisi Yudisial (`KY`)** adalah lembaga mandiri pengawas etik dan pengusul hakim agung, **bukan badan peradilan yang memutus perkara**.\n\n| Aspek | Mahkamah Konstitusi (`MK` - `Pasal 24C`) | Mahkamah Agung (`MA` - `Pasal 24A`) | Komisi Yudisial (`KY` - `Pasal 24B`) |\n| :--- | :--- | :--- | :--- |\n| Objek Uji Materi | Menguji **`UU` terhadap `UUD NRI 1945`** | Menguji **peraturan di bawah `UU`** (`PP`, `Perpres`, `Permen`, `Perda`) terhadap `UU` | Tidak berwenang melakukan uji materi peraturan |\n| Kewenangan Utama Lain | Sengketa kewenangan lembaga negara berdasar UUD; pembubaran parpol; sengketa hasil pemilu (`PHPU`) | Mengadili tingkat **kasasi** (dan PK); membina 4 lingkungan peradilan; pertimbangan Grasi & Rehabilitasi | Mengusulkan pengangkatan **hakim agung**; menjaga & menegakkan kode etik/perilaku hakim |\n| Sifat Putusan / Kewajiban Khusus | **Final dan mengikat**; **wajib** memutus pendapat DPR terkait dugaan pelanggaran Presiden/Wapres | Putusan kasasi berkekuatan hukum tetap (masih terbuka upaya luar biasa PK) | Memberikan rekomendasi sanksi etik hakim, bukan membatalkan putusan hakim |",
        formula:
          "MK Uji Materi: `UU vs UUD 1945` (final & mengikat) | MA Uji Materi: `PP/Perpres/Perda vs UU` + Kasasi | Kewajiban MK: `Putus pemakzulan Presiden dari DPR` | KY: `Usul Hakim Agung & Jaga Etik Hakim`",
        contrastive: {
          incorrectApproach:
            "Mengajukan permohonan uji materi sebuah Peraturan Daerah (`Perda`) atau Peraturan Menteri (`Permen`) ke Mahkamah Konstitusi (`MK`) karena dianggap melanggar hak warga negara.",
          correctApproach:
            "Ajukan uji materi peraturan di bawah undang-undang (`PP`, `Perpres`, `Permen`, `Perda`) ke **Mahkamah Agung (`MA`)** untuk diuji terhadap `UU`. `MK` hanya berwenang menguji `Undang-Undang` (dan `Perppu`) terhadap `UUD NRI 1945`.",
          reason:
            "Batas yurisdiksi uji materi antara `MK` dan `MA` ditetapkan tegas oleh `Pasal 24C ayat (1)` dan `Pasal 24A ayat (1) UUD NRI 1945`. Salah pintu lembaga membuat permohonan tidak dapat diterima.",
        },
        examples: [
          {
            problem:
              "Sebuah asosiasi UMKM menilai pasal dalam sebuah Peraturan Pemerintah (`PP`) tentang perizinan usaha bertentangan dengan ketentuan Undang-Undang Cipta Kerja. Ke lembaga manakah permohonan uji materi (`judicial review`) tersebut harus diajukan?",
            steps: [
              "Identifikasi objek peraturan yang diuji: `Peraturan Pemerintah (PP)`, yang posisinya berada **di bawah Undang-Undang** (tingkat ke-4 pada `UU 12/2011`).",
              "Identifikasi batu ujinya: `Undang-Undang`.",
              "Sesuai `Pasal 24A ayat (1) UUD NRI 1945`, pengujian peraturan perundang-undangan di bawah UU terhadap UU merupakan kewenangan `Mahkamah Agung (MA)`.",
            ],
            answer: "`Mahkamah Agung (MA)`",
            shortcutNote:
              "Ingat rumus dua baris: `UU -> UUD` = **`MK`**; `Bawah UU -> UU` = **`MA`**.",
          },
          {
            problem:
              "Komisi Yudisial (`KY`) menerima laporan masyarakat tentang dugaan pelanggaran kode etik seorang hakim pengadilan negeri saat menyidangkan perkara perdata. Apa batas kewenangan konstitusional `KY` dalam kasus ini?",
            steps: [
              "Rujuk `Pasal 24B ayat (1) UUD NRI 1945`: `KY` berwenang menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.",
              "Pisahkan aspek etik vs substansi hukum: `KY` berwenang memeriksa dugaan pelanggaran perilaku/kode etik hakim dan merekomendasikan sanksi, tetapi **tidak boleh mengubah atau membatalkan putusan perkara**.",
              "Kunci jawaban: pengawasan kode etik hakim, bukan memutus/membatalkan perkara.",
            ],
            answer: "Memeriksa dugaan pelanggaran perilaku/kode etik hakim dan memberi rekomendasi sanksi tanpa mencampuri kemerdekaan memutus perkara",
            shortcutNote:
              "`KY` adalah penjaga **etik dan seleksi hakim agung**, bukan pengadilan tingkat banding atau kasasi.",
          },
        ],
        commonPitfall:
          "Tertukar antara `kewenangan` dan `kewajiban` Mahkamah Konstitusi. MK memiliki **4 kewenangan** (uji UU, sengketa lembaga negara, pembubaran parpol, PHPU) dan **1 kewajiban** (wajib memutus pendapat DPR soal dugaan pelanggaran Presiden/Wapres). Selain itu, `KY` hanya mengusulkan calon **hakim agung** (`MA`), bukan hakim konstitusi (`MK` diajukan oleh 3 unsur: 3 `MA`, 3 `DPR`, 3 `Presiden`).",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Hafalan Pasal Acak (Lambat & Rawan Tertukar)",
      basic:
        "Mencoba mengingat nomor pasal satu per satu tanpa memahami peta struktur kelembagaan sehingga sering bingung apakah `Perda` diuji `MK` atau `MA`, dan apakah `Amnesti` meminta pertimbangan `MA` atau `DPR`.",
      standardLabel: "Cara Pemetaan Fungsi Lembaga (25-30 detik)",
      standard:
        "Menentukan terlebih dahulu ranah kasus (Pembukaan UUD, hierarki norma, eksekutif-legislatif, atau yudikatif), lalu mengonfirmasi kewenangan resmi pasca-amandemen UUD NRI 1945.",
      shortcutLabel: "Cara Sandi Konstitusi Cepat (12-18 detik)",
      shortcut:
        "Terapkan 4 sandi refleks: `UU vs UUD = MK`, `Bawah UU vs UU = MA`, `GR-MA / AA-DPR` untuk `Pasal 14`, dan `Beda tingkat = Lex Superior | Sejajar = Specialis/Posterior`.",
      analysis:
        "Empat sandi konstitusi ini menuntaskan hampir 80% variasi soal HOTS ketatanegaraan dalam hitungan belasan detik dengan akurasi yuridis penuh.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Identifikasi Jenis Konflik atau Pengujian Peraturan",
        question: "Apakah kasus menanyakan asas konflik dua norma atau lembaga uji materi?",
        branches: [
          {
            condition: "Konflik norma antarperaturan di tingkat hierarki berbeda (misal Perda vs UU)",
            outcome: "Terapkan `Lex superior derogat legi inferiori` (aturan lebih tinggi menang).",
            rule: "Cek 7 tingkat `Pasal 7 ayat (1) UU No. 12/2011`; `UU` dan `Perppu` sejajar.",
          },
          {
            condition: "Konflik norma pada tingkat sejajar (UU vs UU)",
            outcome: "Pilih `Lex specialis` jika khusus vs umum, atau `Lex posterior` jika baru vs lama.",
            rule: "Dua asas ini tidak berlaku untuk norma yang berbeda tingkat hierarkinya.",
          },
          {
            condition: "Permohonan uji materi (*judicial review*)",
            outcome: "`UU` terhadap `UUD 1945` -> **`MK`**; `PP/Perpres/Permen/Perda` terhadap `UU` -> **`MA`**.",
            rule: "Putusan `MK` bersifat final dan mengikat pada tingkat pertama dan terakhir.",
          },
        ],
      },
      {
        step: "Langkah 2: Verifikasi Kewenangan Lembaga Negara Pasca-Amandemen",
        question: "Lembaga mana yang paling presisi menjalankan fungsi dalam skenario?",
        branches: [
          {
            condition: "Hak prerogatif Presiden `Pasal 14` (pengampunan pidana)",
            outcome: "Grasi & Rehabilitasi -> pertimbangan `MA`; Amnesti & Abolisi -> pertimbangan `DPR`.",
            rule: "Ingat sandi `GR-MA` dan `AA-DPR`.",
          },
          {
            condition: "Pengawasan kode etik hakim atau seleksi calon hakim agung",
            outcome: "Kewenangan **`Komisi Yudisial (KY)`** (`Pasal 24B`).",
            rule: "`KY` tidak memutus perkara dan tidak mengusulkan hakim konstitusi `MK`.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Klaster Empat Konsensus Kebangsaan (Pancasila, UUD NRI 1945, NKRI, dan Bhinneka Tunggal Ika) rutin muncul 6 hingga 9 soal di TWK SKD CPNS. Pertanyaan tentang uji materi `MK` vs `MA`, urutan `UU 12/2011`, dan `Pasal 14` adalah langganan tetap lintas periode seleksi.",
      bumnApplication:
        "Di seleksi BUMN dan instansi regulator (seperti OJK atau Bank Indonesia), pemahaman hierarki hukum (`UU`, `PP`, `Perpres`, peraturan lembaga) dan asas konflik norma langsung terpakai saat membaca regulasi tata kelola.",
      lpdpScoringImpact:
        "Pemahaman tujuan negara pada `Alinea 4 Pembukaan UUD 1945` dan kewenangan lembaga negara membantu pelamar LPDP menyusun argumen kebijakan publik yang akurat dan konstitusional.",
    },
    questions: [
      {
        id: "m18-q1",
        difficulty: "Dasar",
        question:
          "Menurut `Pasal 7 ayat (1) UU No. 12 Tahun 2011` tentang Pembentukan Peraturan Perundang-undangan, urutan hierarki yang tepat di bawah Ketetapan MPR (`Tap MPR`) dan di atas Peraturan Presiden (`Perpres`) secara berurutan adalah ...",
        options: [
          "Peraturan Pemerintah (PP), lalu Undang-Undang/Perppu",
          "Undang-Undang/Perppu, lalu Peraturan Pemerintah (PP)",
          "Undang-Undang, lalu Perppu, lalu Peraturan Menteri",
          "Peraturan Pemerintah (PP), lalu Peraturan Menteri",
        ],
        correctAnswer: "Undang-Undang/Perppu, lalu Peraturan Pemerintah (PP)",
        ruleReference: "Hierarki Peraturan Perundang-undangan (Pasal 7 UU 12/2011)",
        explanation:
          "Urutan 7 tingkat `Pasal 7 ayat (1) UU 12/2011` adalah: (1) `UUD NRI 1945`, (2) `Tap MPR`, (3) `UU/Perppu` (sejajar), (4) `PP`, (5) `Perpres`, (6) `Perda Provinsi`, dan (7) `Perda Kab/Kota`. Jadi antara `Tap MPR` dan `Perpres` adalah `UU/Perppu`, lalu `PP`.",
      },
      {
        id: "m18-q2",
        difficulty: "Dasar",
        question:
          "Sebuah kelompok masyarakat sipil mengajukan permohonan pengujian materiil terhadap sebuah Peraturan Daerah (`Perda`) Provinsi karena substansinya dinilai bertentangan dengan Undang-Undang tentang Pemerintahan Daerah. Lembaga yang berwenang memutus permohonan tersebut adalah ...",
        options: [
          "Mahkamah Konstitusi (MK)",
          "Mahkamah Agung (MA)",
          "Komisi Yudisial (KY)",
          "Dewan Perwakilan Daerah (DPD)",
        ],
        correctAnswer: "Mahkamah Agung (MA)",
        ruleReference: "Pembeda Uji Materi MK vs MA (Pasal 24A & 24C UUD 1945)",
        explanation:
          "Berdasarkan `Pasal 24A ayat (1) UUD NRI 1945`, `Mahkamah Agung (MA)` berwenang menguji peraturan perundang-undangan di bawah undang-undang (termasuk `Perda`) terhadap undang-undang. `MK` hanya menguji `UU` terhadap `UUD NRI 1945`.",
      },
      {
        id: "m18-q3",
        difficulty: "Menengah",
        question:
          "Pemerintah menerbitkan `UU No. 20 Tahun 2023` tentang Aparatur Sipil Negara yang secara resmi menggantikan ketentuan `UU No. 5 Tahun 2014` tentang ASN pada materi pengaturan kepegawaian yang sama. Asas hukum yang menjelaskan berlakunya undang-undang terbaru tersebut adalah ...",
        options: [
          "Lex superior derogat legi inferiori",
          "Lex specialis derogat legi generali",
          "Lex posterior derogat legi priori",
          "Presumption of innocence",
        ],
        correctAnswer: "Lex posterior derogat legi priori",
        ruleReference: "3 Asas Penyelesaian Konflik Norma Hukum",
        explanation:
          "Kedua aturan berkedudukan sejajar (`UU` vs `UU`) dan mengatur materi pokok yang sama, sehingga aturan yang lebih baru (`UU 20/2023`) mengesampingkan aturan yang lebih lama (`UU 5/2014`) berdasarkan asas `Lex posterior derogat legi priori`.",
      },
      {
        id: "m18-q4",
        difficulty: "Menengah",
        question:
          "Manakah pernyataan berikut yang **paling akurat** mengenai kewenangan lembaga negara pasca-amandemen UUD NRI 1945?",
        options: [
          "MPR berkedudukan sebagai lembaga tertinggi negara yang membawahi Presiden dan DPR",
          "DPD ikut membahas sekaligus mengetok pengesahan akhir RUU otonomi daerah menjadi UU",
          "Presiden memberikan amnesti dan abolisi dengan memperhatikan pertimbangan DPR",
          "Komisi Yudisial berwenang mengusulkan pengangkatan hakim agung dan hakim konstitusi",
        ],
        correctAnswer:
          "Presiden memberikan amnesti dan abolisi dengan memperhatikan pertimbangan DPR",
        ruleReference: "Kewenangan Lembaga Negara Pasca-Amandemen & Pasal 14 UUD 1945",
        explanation:
          "Sesuai `Pasal 14 ayat (2) UUD NRI 1945`, Presiden memberi amnesti dan abolisi dengan memperhatikan pertimbangan `DPR` (`AA-DPR`). Opsi lain keliru: pasca-amandemen tidak ada lembaga tertinggi negara; `DPD` ikut membahas tetapi tidak memutus pengesahan UU; dan `KY` hanya mengusulkan calon hakim agung, bukan hakim konstitusi.",
      },
      {
        id: "m18-q5",
        difficulty: "Lanjutan",
        question:
          "Apabila DPR berpendapat bahwa Presiden telah melakukan pelanggaran hukum berupa penyuapan atau tindak pidana berat lainnya, alur konstitusional yang benar menurut `Pasal 7A`, `Pasal 7B`, dan `Pasal 24C ayat (2) UUD NRI 1945` adalah ...",
        options: [
          "DPR langsung menggelar sidang pemakzulan bersama DPD untuk memberhentikan Presiden",
          "DPR mengajukan pendapatnya ke Mahkamah Agung untuk diputus kasasi, lalu dilaporkan ke MPR",
          "DPR mengajukan pendapatnya ke Mahkamah Konstitusi yang wajib memeriksa dan memutus secara hukum, lalu jika terbukti, MPR menggelar sidang untuk memutuskan pemberhentian",
          "MPR langsung mencabut mandat Presiden berdasarkan hasil hak angket DPR tanpa proses peradilan",
        ],
        correctAnswer:
          "DPR mengajukan pendapatnya ke Mahkamah Konstitusi yang wajib memeriksa dan memutus secara hukum, lalu jika terbukti, MPR menggelar sidang untuk memutuskan pemberhentian",
        ruleReference: "Mekanisme Pemakzulan & Kewajiban Konstitusional MK (Pasal 7B & 24C)",
        explanation:
          "Dalam sistem presidensial Indonesia pasca-amandemen, pemakzulan wajib melewati jalur hukum di `MK`: DPR mengajukan usul dengan dukungan kuorum ke `MK`, `MK` **wajib** memeriksa, mengadili, dan memutus pendapat DPR paling lama 90 hari, dan hanya jika `MK` memutus terbukti maka `DPR` meneruskan usul pemberhentian ke sidang paripurna `MPR`.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m18-err1",
        flawLocation: "Kekeliruan memilih lembaga uji materi peraturan di bawah UU",
        flawedWork:
          "Analisis peserta: 'Karena Peraturan Presiden (`Perpres`) dibuat langsung oleh Presiden di tingkat pusat, maka permohonan uji materinya diajukan ke `Mahkamah Konstitusi (MK)`.'",
        correctedWork:
          "Analisis tepat: 'Karena `Perpres` berada di bawah `UU` dalam hierarki `UU No. 12/2011`, maka pengujian materiil `Perpres` terhadap `UU` menjadi kewenangan mutlak `Mahkamah Agung (MA)` (`Pasal 24A ayat (1)`).'",
        reason:
          "Pembeda yurisdiksi `MK` vs `MA` tidak ditentukan oleh siapa pembuat peraturannya (pusat atau daerah), melainkan oleh **tingkat hierarkinya**: `UU` ke `MK`, segala peraturan di bawah `UU` ke `MA`.",
      },
      {
        id: "m18-err2",
        flawLocation: "Penerapan asas lex specialis pada dua peraturan beda tingkat",
        flawedWork:
          "Analisis peserta: 'Peraturan Daerah (`Perda`) tentang retribusi tambang mengatur wilayah setempat secara lebih khusus dibandingkan `UU`, sehingga `Perda` tetap berlaku mengesampingkan `UU` berdasarkan asas `lex specialis`.'",
        correctedWork:
          "Analisis tepat: '`Perda` berada di bawah `UU`, sehingga jika bertentangan dengan `UU`, maka `UU` yang menang berdasarkan asas `lex superior derogat legi inferiori`.'",
        reason:
          "Asas `lex specialis derogat legi generali` hanya bekerja pada dua peraturan yang berkedudukan **sejajar** (misal `UU` khusus vs `UU` umum), tidak pernah untuk menabrak aturan di atasnya.",
      },
    ],
  },

  {
    id: "mod-19-integritas-antikorupsi",
    moduleNumber: 19,
    phaseNumber: 5,
    phaseName: "Fase 5: TWK Kebangsaan, Konstitusi & EYD V",
    tone: "c-crimson",
    title: "Integritas ASN, Anti-Korupsi & Pelaporan Gratifikasi",
    subtitle:
      "9 nilai integritas KPK, pembeda suap vs gratifikasi vs pemerasan, aturan lapor 30 hari kerja KPK, benturan kepentingan, dan netralitas ASN.",
    levelBadge: "Fase 5 · Modul 19",
    estimatedMinutes: 18,
    linkedExerciseType: "TWK Integritas",
    tags: ["twk", "integritas", "anti-korupsi", "gratifikasi", "kpk", "uu tipikor", "netralitas asn"],
    mentalModelIntro:
      "Integritas bukan sekadar slogan 'jujur dalam hati', melainkan **keselarasan utuh antara pikiran, ucapan, dan tindakan nyata** meskipun tidak ada atasan atau kamera yang mengawasi. Dalam kisi-kisi resmi TWK CPNS, subtes Integritas kini hampir seluruhnya berbentuk dilema nyata birokrasi: hadiah dari vendor, permintaan titipan keluarga, tekanan atasan, hingga unggahan politik di media sosial.\n\nPeserta yang belum terlatih sering menjawab secara normatif yang terlalu lunak (misalnya 'menerima hadiah agar tidak menyinggung lalu disumbangkan sendiri ke panti asuhan') padahal tindakan itu **tetap melanggar `Pasal 12B UU Tipikor`** karena tidak dilaporkan ke KPK. Demikian pula, mengklik tombol *like* atau *repost* kampanye paslon dari akun pribadi sering dikira aman padahal melanggar netralitas ASN.\n\nDi modul ini, kamu akan menguasai `9 Nilai Integritas KPK` beserta 3 klasternya, membedakan **Suap**, **Pemerasan**, dan **Gratifikasi** secara hukum beserta aturan emas **`30 hari kerja`** lapor KPK, menerapkan protokol **Benturan Kepentingan** & *Whistleblowing System*, serta menjaga **Netralitas ASN** secara presisi.",
    goldenRules: [
      "Kelompokkan `9 Nilai Integritas KPK` ke 3 klaster agar mudah dipilih pada kasus HOTS: **Inti** (`Jujur`, `Disiplin`, `Tanggung Jawab`), **Sikap** (`Adil`, `Berani`, `Peduli`), dan **Etos Kerja** (`Kerja Keras`, `Mandiri`, `Sederhana`).",
      "Bedakan 3 delik utama korupsi: **Suap** = ada kesepakatan transaksional dua arah; **Pemerasan** = pejabat memaksa korban dengan kekuasaan; **Gratifikasi** = pemberian terkait jabatan tanpa kesepakatan di muka.",
      "Kunci emas `Pasal 12B` dan `Pasal 12C UU Tipikor`: gratifikasi yang berhubungan dengan jabatan **dianggap suap** kecuali penerima melaporkannya ke **KPK paling lambat `30 hari kerja`** sejak diterima (jangan dibagi-bagikan sendiri atau disumbangkan tanpa lapor!).",
      "Jika terjadi **benturan kepentingan** (misal anggota keluarga ikut lelang/seleksi yang kamu nilai), wajib **deklarasi tertulis** dan **mengundurkan diri (*recusal*)** dari proses keputusan; di tahun politik, ASN dilarang memberi *like*, komentar dukungan, atau *share* konten kampanye di media sosial.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "9 Nilai Integritas KPK (Inti, Sikap, Etos Kerja)",
        explanation:
          "Komisi Pemberantasan Korupsi (`KPK`) merumuskan **9 Nilai Integritas Anti-Korupsi** yang sering disingkat `JuPe ManDi TangKer SeBeAd` dan dikelompokkan resmi ke dalam 3 dimensi perilaku. Dalam soal studi kasus TWK, beberapa nilai sering tampak berdekatan, sehingga kamu harus membaca **inti dilema** dalam cerita:\n\n| Klaster | Nilai Integritas | Penanda Spesifik pada Kasus HOTS |\n| :--- | :--- | :--- |\n| **Nilai Inti** | `Jujur` | Tidak memanipulasi nota dinas, data laporan, kuitansi perjalanan, atau absensi |\n| **Nilai Inti** | `Disiplin` | Patuh jam kerja, tenggat waktu, dan tahapan SOP meski tidak diawasi atasan |\n| **Nilai Inti** | `Tanggung Jawab` | Menyelesaikan amanah sampai tuntas dan berani menanggung konsekuensi kesalahan sendiri |\n| **Nilai Sikap** | `Adil` | Memberikan layanan/penilaian objektif tanpa memihak kerabat, golongan, atau pemberi imbalan |\n| **Nilai Sikap** | `Berani` | Tegas menolak suap/intervensi tidak etis dan melapor lewat saluran resmi meski berisiko tidak populer |\n| **Nilai Sikap** | `Peduli` | Peka terhadap kesulitan warga rentan, kondisi rekan kerja, serta dampak sosial layanan |\n| **Etos Kerja** | `Kerja Keras` | Tekun mengupayakan hasil kerja bermutu melampaui sekadar menggugurkan kewajiban |\n| **Etos Kerja** | `Mandiri` | Menyelesaikan tugas pokok secara swadaya tanpa bergantung tidak sehat pada fasilitas pihak luar |\n| **Etos Kerja** | `Sederhana` | Hidup bersahaja sesuai penghasilan sah, anti-pamer kemewahan (*flexing*), dan hemat anggaran negara |",
        diagram: {
          kind: "integrity-decision",
          title: "Alur Audit Gratifikasi 30 Hari Kerja & 9 Nilai Integritas KPK",
          caption:
            "Gunakan tombol tab untuk melihat alur keputusan pelaporan gratifikasi Pasal 12B UU Tipikor (30 hari kerja KPK) atau matriks 9 Nilai Integritas KPK.",
        },
        formula:
          "Klaster Inti: `Jujur, Disiplin, Tanggung Jawab` | Klaster Sikap: `Adil, Berani, Peduli` | Klaster Etos: `Kerja Keras, Mandiri, Sederhana` | Rumus Integritas: `Pikiran = Ucapan = Tindakan`",
        examples: [
          {
            problem:
              "Bima adalah pejabat pembuat komitmen yang menolak permintaan rekanan untuk menaikkan harga satuan pada rancangan anggaran meskipun atasannya secara tersirat meminta Bima 'membantu agar lancar'. Bima tetap mempertahankan harga sesuai survei pasar dan siap menanggung risiko mutasi. Nilai integritas KPK manakah yang paling menonjol?",
            steps: [
              "Identifikasi inti dilema: ada tekanan dari rekanan sekaligus isyarat dari atasan yang memiliki kuasa.",
              "Amati respons tokoh: tetap teguh menegakkan kebenaran dan bersedia menghadapi risiko tidak nyaman (mutasi).",
              "Cocokkan dengan 9 nilai KPK: keteguhan menolak penyimpangan di bawah tekanan adalah inti nilai **`Berani`** (bersanding erat dengan `Jujur`).",
            ],
            answer: "`Berani` (dimensi Sikap pada 9 Nilai Integritas KPK)",
            shortcutNote:
              "Bila ada unsur **tekanan, ancaman, atau risiko jabatan** namun tokoh tetap berkata 'tidak' atau melapor, pilih **`Berani`**.",
          },
          {
            problem:
              "Setelah dinas luar kota selesai satu hari lebih cepat dari jadwal, Sinta mengembalikan sisa uang harian perjalanan dinas ke kas negara sesuai realisasi hari riil dan menyertakan bukti tiket asli. Nilai integritas manakah yang paling tepat?",
            steps: [
              "Identifikasi perilaku: melaporkan penggunaan dana negara sesuai kenyataan tanpa merekayasa bukti pengeluaran.",
              "Cocokkan dengan klaster Nilai Inti KPK: lurus hati dan tidak memanipulasi laporan/uang negara adalah wujud **`Jujur`**.",
            ],
            answer: "`Jujur` (dimensi Inti pada 9 Nilai Integritas KPK)",
            shortcutNote:
              "Anti-mark up, kuitansi asli, dan pengembalian sisa dana dinas selalu menjadi penanda klasik nilai **`Jujur`**.",
          },
        ],
        commonPitfall:
          "Tertukar antara `Disiplin` dan `Tanggung Jawab`. `Disiplin` menekankan kepatuhan terhadap aturan, jadwal, dan SOP; `Tanggung Jawab` menekankan kesanggupan menuntaskan amanah dan siap memikul akibat apabila terjadi kesalahan.",
      },
      {
        stepNumber: "02",
        title: "Suap, Pemerasan vs Gratifikasi & Aturan 30 Hari Kerja KPK (Pasal 12B UU Tipikor)",
        explanation:
          "Dalam `UU No. 31 Tahun 1999` jo. `UU No. 20 Tahun 2001` tentang Pemberantasan Tindak Pidana Korupsi (`UU Tipikor`), tiga delik yang paling sering diuji dalam skenario TWK adalah **Suap**, **Pemerasan**, dan **Gratifikasi**. Perbedaan hukumnya sangat tegas:\n\n| Jenis Delik | Arah Inisiatif & Kesepakatan | Konsekuensi Hukum Utama |\n| :--- | :--- | :--- |\n| **Suap** (`Pasal 5, 6, 11, 12 a-b`) | **Transaksional dua arah** (*meeting of minds*): ada janji/kesepakatan agar pejabat berbuat atau tidak berbuat sesuatu melanggar kewajiban | **Pemberi dan penerima sama-sama dipidana** |\n| **Pemerasan** (`Pasal 12 huruf e`) | **Paksaan dari pejabat**: pejabat menyalahgunakan jabatan memaksa warga/rekanan membayar atau menyerahkan sesuatu | Pejabat dipidana berat; pihak yang dipaksa berstatus korban tekanan |\n| **Gratifikasi** (`Pasal 12B` & `12C`) | **Pemberian sepihak di luar transaksi di muka** (uang, barang, diskon, komisi, tiket, fasilitas penginapan/wisata) yang berhubungan dengan jabatan | **Dianggap suap** jika tidak dilaporkan ke KPK; **bebas pidana** jika dilaporkan maksimal **`30 hari kerja`** |\n\nDua angka hukum wajib ingat dari `Pasal 12B` dan `Pasal 12C UU Tipikor`:\n1. **Batas pelaporan `30 hari kerja`**: ancaman pidana `Pasal 12B` **hapus** apabila penerima melaporkan gratifikasi ke KPK (langsung via aplikasi GOL KPK atau melalui Unit Pengendalian Gratifikasi / `UPG` instansi) paling lambat **`30 hari kerja`** sejak tanggal diterima. KPK lalu menetapkan status kepemilikan (milik negara atau milik penerima) maksimal `30 hari kerja` sejak laporan diterima.\n2. **Beban pembuktian terbalik `Rp10.000.000`**: jika nilai gratifikasi **`>= Rp10 juta`**, penerima wajib membuktikan bahwa pemberian itu bukan suap; jika **`< Rp10 juta`**, jaksa penuntut umum yang membuktikan.",
        formula:
          "Suap: `Transaksional 2 arah` (pemberi & penerima kena) | Pemerasan: `Pejabat memaksa` (korban ditekan) | Gratifikasi Ps. 12B: `Terkait jabatan, tanpa deal awal` | Kunci Bebas Pidana: `Lapor KPK maks 30 hari kerja`",
        contrastive: {
          incorrectApproach:
            "Menerima parsel mewah senilai Rp4 juta dari vendor proyek yang dikirim ke rumah saat hari raya, lalu membagikannya ke panti asuhan atau petugas keamanan kantor agar tidak dinikmati sendiri.",
          correctApproach:
            "Jika memungkinkan, **tolak secara santun sejak awal**. Jika barang sudah terlanjur dikirim via kurir tanpa sepengetahuan, jangan digunakan maupun disumbangkan sendiri: **laporkan ke `UPG` atau `KPK` maksimal `30 hari kerja`** sejak diterima (untuk makanan mudah busuk, tetap wajib dilaporkan disertai dokumentasi agar status penyalurannya tercatat sah sesuai ketentuan KPK).",
          reason:
            "Menyumbangkan sendiri barang gratifikasi tanpa melapor ke KPK tetap tidak menghapus status gratifikasi yang dianggap suap menurut `Pasal 12B`, karena kewenangan menentukan kepemilikan ada di tangan `KPK`.",
        },
        examples: [
          {
            problem:
              "Setelah proses verifikasi izin operasional sebuah pabrik selesai sesuai prosedur tanpa penyimpangan apa pun, pemilik pabrik diam-diam mengirimkan dua voucer menginap di hotel bintang lima ke rumah staf perizinan sebagai 'tanda terima kasih'. Masuk kategori apakah pemberian ini dan apa langkah hukum yang wajib diambil staf tersebut?",
            steps: [
              "Uji unsur kesepakatan di muka: tidak ada transaksi atau paksaan sebelumnya -> bukan suap transaksional di muka dan bukan pemerasan.",
              "Uji kaitan jabatan: voucer fasilitas penginapan diberikan karena jabatan staf dalam layanan perizinan -> termasuk **`Gratifikasi`** yang dilarang (`Pasal 12B UU Tipikor`).",
              "Terapkan protokol `Pasal 12C`: jika tidak dapat dikembalikan langsung kepada pemberi dengan bukti jelas, wajib **dilaporkan ke `KPK` (atau via `UPG` instansi) paling lambat `30 hari kerja`** sejak tanggal penerimaan.",
            ],
            answer: "`Gratifikasi`; wajib ditolak atau dilaporkan ke `KPK`/`UPG` paling lambat `30 hari kerja`",
            shortcutNote:
              "Ingat: meskipun pelayanan sudah sesuai SOP tanpa pelanggaran, hadiah 'terima kasih' dari pemohon layanan atau vendor tetap berstatus **gratifikasi terkait jabatan**.",
          },
        ],
        commonPitfall:
          "Tertukar antara `30 hari kalender` dan **`30 hari kerja`**. Undang-Undang Tipikor (`Pasal 12C ayat (2)`) secara eksplisit menetapkan batas pelaporan **`30 hari kerja`** terhitung sejak tanggal gratifikasi diterima.",
      },
      {
        stepNumber: "03",
        title: "Manajemen Benturan Kepentingan & Whistleblowing System",
        explanation:
          "**Benturan kepentingan (*conflict of interest*)** terjadi ketika seorang ASN atau pejabat memiliki, atau patut diduga memiliki, kepentingan pribadi (keluarga, kepemilikan usaha, utang piutang, atau afiliasi kelompok) yang berpotensi memengaruhi objektivitas keputusan dinas. Pengaturannya ditegaskan dalam `Pasal 42-45 UU No. 30 Tahun 2014` tentang Administrasi Pemerintahan serta `PermenPANRB No. 37 Tahun 2012`.\n\nProtokol standar menghadapi benturan kepentingan terdiri atas tiga langkah berurutan:\n1. **Identifikasi & Deklarasi Tertulis (*Disclosure*)**: segera melaporkan potensi benturan kepentingan secara tertulis kepada atasan langsung.\n2. **Penarikan Diri (*Recusal*)**: mengundurkan diri dari tim penilai, panitia seleksi, pokja pengadaan, atau proses pengambilan keputusan terkait.\n3. **Pengalihan Keputusan**: menyerahkan keputusan kepada atasan atau pejabat setingkat yang independen.\n\nSementara itu, ketika menemukan indikasi korupsi atau kecurangan sistematis di unit kerja, ASN menggunakan **`Whistleblowing System (WBS)`**, yaitu saluran pelaporan pelanggaran resmi (Inspektorat/APIP internal, kanal WBS kementerian/lembaga, atau `KPK`) yang dilengkapi bukti awal kredibel dan menjamin kerahasiaan identitas pelapor.",
        formula:
          "Langkah 1 CoI: `Deklarasi tertulis` (lapor atasan) | Langkah 2 CoI: `Recusal / mundur` (keluar dari tim penilai) | Syarat WBS: `Bukti awal kredibel` (bukan gosip) | Kanal WBS: `Saluran resmi / APIP / KPK` (bukan viral medsos)",
        examples: [
          {
            problem:
              "Dina ditunjuk menjadi ketua panitia wawancara seleksi pegawai non-ASN di instansinya. Saat daftar peserta keluar, ia melihat nama adik kandungnya lolos ke tahap wawancara. Dina yakin dirinya mampu bersikap profesional dan objektif. Apa tindakan berintegritas yang seharusnya ia lakukan?",
            steps: [
              "Identifikasi situasi: hubungan kekerabatan langsung dengan peserta menciptakan **benturan kepentingan nyata** (sekalipun Dina merasa sanggup objektif, persepsi publik dan aturan administrasi tetap menilai ada potensi konflik).",
              "Cek `Pasal 42 UU No. 30/2014`: pejabat pemerintahan yang berpotensi memiliki konflik kepentingan dilarang menetapkan dan/atau melakukan keputusan dan/atau tindakan.",
              "Pilih langkah baku: membuat deklarasi tertulis kepada atasan dan **mengundurkan diri (*recusal*)** dari keanggotaan panitia wawancara agar digantikan pejabat lain yang bebas konflik.",
            ],
            answer: "Melaporkan benturan kepentingan secara tertulis kepada atasan dan mengundurkan diri (*recusal*) dari panitia wawancara",
            shortcutNote:
              "Pada soal benturan kepentingan, opsi 'tetap menilai secara objektif dan adil' adalah **jebakan utama**. Standar integritas menuntut deklarasi + mundur dari pengambilan keputusan.",
          },
          {
            problem:
              "Seorang staf keuangan menemukan bukti kuitansi pengadaan fiktif yang melibatkan kepala seksi dan dua vendor langganan. Rekan kerjanya menyarankan agar foto kuitansi langsung diunggah anonim ke media sosial supaya cepat viral. Apa tindakan berintegritas yang seharusnya ditempuh staf tersebut?",
            steps: [
              "Uji risiko memviralkan dokumen internal secara sepihak: berpotensi membocorkan bukti sebelum penyelidikan, merusak proses hukum, dan membuka celah pelanggaran kerahasiaan dokumen negara.",
              "Identifikasi jalur resmi yang dilindungi hukum: dokumentasikan bukti awal yang kredibel lalu laporkan melalui **`Whistleblowing System (WBS)`** resmi instansi, Inspektorat/APIP, atau saluran pengaduan `KPK`.",
              "Kunci jawaban: melaporkan lewat `WBS`/APIP/KPK dengan bukti awal terverifikasi agar identitas pelapor terlindungi dan penindakan berjalan sah.",
            ],
            answer: "Menghimpun bukti awal yang sah lalu melaporkan dugaan penyimpangan melalui saluran resmi `Whistleblowing System (WBS)`, Inspektorat/APIP, atau `KPK`",
            shortcutNote:
              "Jalur pelaporan integritas selalu **bukti awal kredibel + kanal resmi (`WBS`/APIP/KPK)**, bukan diam saja dan bukan pula memviralkan mentah di media sosial.",
          },
        ],
        commonPitfall:
          "Langsung menyebarkan dokumen dugaan penyimpangan anggaran ke media sosial tanpa verifikasi dan tanpa menempuh saluran resmi (`WBS`/APIP/KPK). Langkah yang tepat adalah mengumpulkan bukti awal yang sah lalu melaporkannya lewat `Whistleblowing System` resmi agar proses hukum tidak bocor dan pelapor terlindungi.",
      },
      {
        stepNumber: "04",
        title: "Netralitas ASN di Ruang Publik, Media Sosial & Tahun Politik",
        explanation:
          "Dalam `UU No. 20 Tahun 2023` tentang Aparatur Sipil Negara (`UU ASN`) dan `PP No. 94 Tahun 2021` tentang Disiplin PNS, **Asas Netralitas** mewajibkan setiap pegawai ASN untuk tidak berpihak dari segala bentuk pengaruh mana pun serta tidak memihak kepada kepentingan lain di luar kepentingan bangsa dan negara.\n\nAturan konkret netralitas ASN yang paling sering diuji dalam soal kasus:\n- **Hak Politik yang Tetap Dimiliki**: ASN tetap memiliki **hak pilih** pada pemilu dan pilkada (diberikan secara rahasia di bilik suara), serta boleh hadir secara pasif semata-mata untuk mendengarkan penyampaian visi-misi peserta pemilu **tanpa atribut, tanpa yel-yel, dan tanpa pose dukungan**.\n- **Larangan Tegas di Ruang Publik**: Dilarang menjadi anggota/pengurus partai politik, menjadi tim sukses, memfasilitasi kampanye menggunakan aset dinas, memasang baliho/stiker paslon, atau berfoto bersama calon dengan simbol/gestur jari tertentu.\n- **Larangan Tegas di Media Sosial**: Dilarang membuat unggahan, membagikan (*share/repost*), mengomentari secara mendukung, atau sekadar menekan tombol **suka (*like*)** pada konten kampanye pasangan calon maupun partai politik tertentu, termasuk dari akun media sosial pribadi di luar jam kerja.",
        formula:
          "Hak Tetap Ada: `Hak pilih rahasia` di bilik suara | Larangan Fisik: `Dilarang jadi timses, atribut, pose jari` | Larangan Medsos: `Dilarang like, komen dukung, share/repost` | Pengawasan: `UU 20/2023 ASN & PP 94/2021 Disiplin PNS`",
        contrastive: {
          incorrectApproach:
            "Berpendapat bahwa menekan tombol *like* atau membagikan poster kampanye kerabat pada hari Minggu dari akun media sosial pribadi diperbolehkan karena dilakukan di luar jam kantor.",
          correctApproach:
            "Menahan diri sepenuhnya dari segala bentuk interaksi digital yang menunjukkan keberpihakan politik (*like*, *comment*, *share*, *repost*, memasang twibbon dukungan) kapan pun dan dari akun mana pun selama berstatus ASN.",
          reason:
            "Status dan kode etik netralitas ASN melekat 24 jam penuh, bukan hanya pada jam kerja dinas. Interaksi digital publik mudah direkam dan langsung dikualifikasikan sebagai pelanggaran disiplin netralitas.",
        },
        examples: [
          {
            problem:
              "Menjelang Pilkada, kakak kandung seorang ASN mencalonkan diri sebagai bupati. Di grup WhatsApp keluarga besar sekaligus akun Instagram pribadinya, sang kakak meminta bantuan agar sang ASN ikut memasang twibbon kampanye dan mengajak rekan kantornya hadir di acara deklarasi. Sikap netral yang paling tepat adalah ...",
            steps: [
              "Identifikasi konflik: hubungan keluarga vs kewajiban hukum netralitas ASN (`UU 20/2023` & `PP 94/2021`).",
              "Pisahkan ranah pribadi rahasia dan ruang publik: ASN tetap boleh mendoakan secara pribadi dan memakai hak pilih rahasia di TPS, tetapi **wajib menolak** memasang twibbon, ikut deklarasi, maupun memobilisasi rekan kerja.",
              "Pilih komunikasi yang santun dan tegas menjelaskan larangan aturan netralitas ASN.",
            ],
            answer: "Menolak secara santun permintaan memasang twibbon dan mengajak rekan kantor karena terikat aturan netralitas ASN, sambil tetap menjaga hubungan keluarga di luar aktivitas politik praktis",
            shortcutNote:
              "Bila ada keluarga ASN mencalonkan diri, ASN wajib menjaga jarak dari seluruh atribut, deklarasi, dan ajakan kampanye, serta tetap bebas menggunakan hak pilih rahasia di TPS.",
          },
        ],
        commonPitfall:
          "Mengira ASN tidak boleh ikut mencoblos di pemilu seperti anggota TNI/Polri aktif. Berbeda dengan TNI/Polri yang tidak menggunakan hak pilih, **ASN tetap memiliki hak pilih** secara rahasia, namun dilarang keras berpolitik praktis atau menunjukkan keberpihakan di ruang publik maupun digital.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Intuisi Sopan Santun (Berbahaya di TWK)",
      basic:
        "Memilih jawaban yang terdengar ramah secara budaya sehari-hari (misal menerima bingkisan vendor lalu disumbangkan sendiri, atau tetap menilai keluarga sendiri dengan niat adil) tanpa mengecek norma hukum.",
      standardLabel: "Cara Audit Norma UU Tipikor & ASN (25 detik)",
      standard:
        "Mengidentifikasi jenis pelanggaran (gratifikasi, suap, benturan kepentingan, atau netralitas), lalu mengecek kewajiban prosedural (`lapor 30 hari kerja`, `deklarasi & recusal`, `WBS resmi`, `nol interaksi kampanye`).",
      shortcutLabel: "Cara 4 Garis Merah Integritas (12-15 detik)",
      shortcut:
        "Gunakan 4 garis merah instan: (1) Hadiah jabatan -> **Tolak / Lapor KPK maks `30 hari kerja`**; (2) Kerabat dalam seleksi/proyek -> **Deklarasi + Mundur (`Recusal`)**; (3) Temuan korupsi -> **Bukti awal + `WBS`/KPK**; (4) Politik medsos -> **Nol *like/share/pose***.",
      analysis:
        "Empat garis merah ini langsung menggugurkan opsi-opsi 'baik secara perasaan tetapi keliru secara hukum' yang paling sering menjadi jebakan skor rendah di TWK Integritas.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Audit Penerimaan Pemberian dari Pihak Luar",
        question: "Apakah pemberian tersebut berhubungan dengan jabatan atau layanan yang kamu tangani?",
        branches: [
          {
            condition: "Ada kesepakatan imbalan agar melanggar/mempercepat SOP di muka",
            outcome: "Klasifikasikan sebagai **`Suap`** (wajib ditolak total; kedua pihak dapat dipidana).",
            rule: "Tidak bisa 'dibersihkan' dengan sekadar niat baik.",
          },
          {
            condition: "Pemberian sepihak ('terima kasih', parsel, voucer) terkait jabatan tanpa kesepakatan awal",
            outcome: "Klasifikasikan sebagai **`Gratifikasi`**: tolak langsung, atau jika terlanjur diterima, lapor ke **`UPG`/`KPK` maksimal `30 hari kerja`**.",
            rule: "Jangan dibagi ke rekan atau disumbangkan sendiri tanpa pelaporan resmi (`Pasal 12B & 12C UU Tipikor`).",
          },
        ],
      },
      {
        step: "Langkah 2: Audit Dilema Kepentingan & Ruang Politik",
        question: "Apakah kasus menyangkut kerabat/bisnis pribadi atau kontestasi pemilu/pilkada?",
        branches: [
          {
            condition: "Kerabat, sahabat dekat, atau usaha sendiri masuk objek penilaian/pengadaan",
            outcome: "Lakukan **deklarasi tertulis** kepada atasan dan **mundur (`recusal`)** dari tim penilai.",
            rule: "Mencegah benturan kepentingan (`Pasal 42 UU 30/2014`).",
          },
          {
            condition: "Ajakan dukungan paslon/parpol di kantor atau media sosial pribadi",
            outcome: "Tolak tegas segala interaksi dukungan (*like*, komentar, *share*, twibbon, pose jari); gunakan hak pilih secara rahasia di TPS.",
            rule: "Netralitas ASN berlaku 24 jam (`UU 20/2023` & `PP 94/2021`).",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Integritas merupakan pilar dengan porsi kasus HOTS terpadat di TWK SKD CPNS (6 hingga 8 soal). Penguasaan aturan `30 hari kerja` KPK, `9 Nilai KPK`, *recusal* benturan kepentingan, dan netralitas medsos membuat akurasi klaster ini mendekati 100%.",
      bumnApplication:
        "Nilai `Amanah` dalam Core Values AKHLAK BUMN dan prinsip *Good Corporate Governance (GCG)* memakai prinsip pelaporan gratifikasi (`UPG`/KPK) dan manajemen benturan kepentingan yang identik dengan modul ini.",
      lpdpScoringImpact:
        "Ketegasan prinsip anti-korupsi dan rekam jejak keputusan berintegritas menjadi salah satu indikator penilaian karakter utama pada wawancara substansi LPDP maupun seleksi pejabat publik.",
    },
    questions: [
      {
        id: "m19-q1",
        difficulty: "Dasar",
        question:
          "Menurut `Pasal 12C UU Tipikor`, ancaman pidana gratifikasi yang dianggap suap pada `Pasal 12B` tidak berlaku apabila pegawai negeri atau penyelenggara negara melaporkan penerimaan gratifikasi tersebut kepada KPK paling lambat ...",
        options: [
          "7 hari kalender sejak tanggal gratifikasi diterima",
          "14 hari kerja sejak tanggal gratifikasi diterima",
          "30 hari kalender sejak tanggal gratifikasi diterima",
          "30 hari kerja sejak tanggal gratifikasi diterima",
        ],
        correctAnswer: "30 hari kerja sejak tanggal gratifikasi diterima",
        ruleReference: "Batas Pelaporan Gratifikasi (Pasal 12C ayat (2) UU Tipikor)",
        explanation:
          "`Pasal 12C ayat (2) UU No. 20 Tahun 2001` secara eksplisit menetapkan laporan wajib disampaikan penerima gratifikasi kepada `KPK` paling lambat **`30 hari kerja`** terhitung sejak tanggal gratifikasi tersebut diterima.",
      },
      {
        id: "m19-q2",
        difficulty: "Menengah",
        question:
          "Seorang rekanan proyek pembangunan mengirim bingkisan jam tangan senilai Rp6 juta ke alamat rumah seorang Pejabat Pembuat Komitmen (PPK) melalui kurir tanpa pemberitahuan sebelumnya. Langkah paling tepat sesuai ketentuan anti-korupsi adalah ...",
        options: [
          "Menyumbangkan jam tangan tersebut ke panti asuhan agar tidak dinikmati secara pribadi",
          "Menyimpannya di laci kantor sebagai inventaris bersama unit kerja tanpa perlu melapor",
          "Melaporkan penerimaan tersebut ke Unit Pengendalian Gratifikasi (UPG) atau KPK paling lambat 30 hari kerja sejak diterima",
          "Memakainya karena proses lelang proyek sudah selesai dan tidak ada kesepakatan suap di awal",
        ],
        correctAnswer:
          "Melaporkan penerimaan tersebut ke Unit Pengendalian Gratifikasi (UPG) atau KPK paling lambat 30 hari kerja sejak diterima",
        ruleReference: "Protokol Audit Gratifikasi Terkait Jabatan (Pasal 12B-12C)",
        explanation:
          "Pemberian dari vendor yang memiliki hubungan kerja dengan jabatan PPK termasuk gratifikasi yang dilarang. Menyumbangkan sendiri atau menjadikannya barang kantor tanpa melapor tetap berisiko melanggar hukum; penerima wajib melaporkannya ke `UPG`/`KPK` dalam batas `30 hari kerja` agar status kepemilikannya ditetapkan resmi oleh KPK.",
      },
      {
        id: "m19-q3",
        difficulty: "Menengah",
        question:
          "Seorang oknum petugas loket perizinan sengaja menahan berkas permohonan warga yang sebenarnya sudah lengkap, lalu mensyaratkan 'biaya percepatan' sebesar Rp500.000 agar surat izin mau diterbitkan. Perbuatan oknum tersebut paling tepat dikualifikasikan sebagai ...",
        options: [
          "Gratifikasi yang wajib dilaporkan dalam 30 hari kerja",
          "Pemerasan dalam jabatan karena ada paksaan dan penyalahgunaan wewenang",
          "Benturan kepentingan administratif tanpa unsur pidana",
          "Pelanggaran etika kesederhanaan semata",
        ],
        correctAnswer:
          "Pemerasan dalam jabatan karena ada paksaan dan penyalahgunaan wewenang",
        ruleReference: "Pembeda Suap vs Pemerasan vs Gratifikasi (Pasal 12 huruf e)",
        explanation:
          "Ketika inisiatif dan tekanan datang dari pejabat dengan menyalahgunakan kekuasaannya untuk memaksa pemohon membayar di luar ketentuan resmi, perbuatan tersebut adalah **`Pemerasan dalam jabatan`** (`Pasal 12 huruf e UU Tipikor`).",
      },
      {
        id: "m19-q4",
        difficulty: "Menengah",
        question:
          "Arif ditunjuk menjadi anggota tim evaluasi tender pengadaan alat kesehatan. Saat membuka dokumen penawaran, ia mendapati salah satu perusahaan peserta dimiliki oleh iparnya. Tindakan paling berintegritas yang wajib dilakukan Arif adalah ...",
        options: [
          "Tetap mengikuti evaluasi sambil memberi nilai rendah pada perusahaan iparnya agar terlihat netral",
          "Tetap berada di tim evaluasi karena merasa mampu menilai semua dokumen secara objektif",
          "Membuat deklarasi benturan kepentingan tertulis kepada atasan dan mengundurkan diri dari tim evaluasi tender tersebut",
          "Meminta iparnya menarik diri secara diam-diam tanpa memberi tahu atasan maupun panitia lain",
        ],
        correctAnswer:
          "Membuat deklarasi benturan kepentingan tertulis kepada atasan dan mengundurkan diri dari tim evaluasi tender tersebut",
        ruleReference: "Manajemen Benturan Kepentingan (Deklarasi & Recusal)",
        explanation:
          "Kehadiran perusahaan milik kerabat dalam tender yang dievaluasi menimbulkan benturan kepentingan nyata (`Pasal 42 UU No. 30/2014`). Standar integritas mewajibkan deklarasi tertulis kepada atasan dan pengunduran diri (`recusal`) dari tim evaluasi agar keputusan tetap bersih dan akuntabel.",
      },
      {
        id: "m19-q5",
        difficulty: "Lanjutan",
        question:
          "Manakah tindakan ASN pada masa kampanye pemilu berikut yang **masih diperbolehkan** menurut prinsip Netralitas ASN (`UU No. 20 Tahun 2023` dan `PP No. 94 Tahun 2021`)?",
        options: [
          "Menekan tombol like pada unggahan visi-misi pasangan calon dari akun media sosial pribadi di akhir pekan",
          "Hadir secara pasif tanpa atribut partai pada acara debat terbuka untuk mengetahui visi-misi calon, lalu menggunakan hak pilih secara rahasia di TPS",
          "Membagikan poster dukungan calon kepala daerah di grup WhatsApp alumni sekolah asal tidak membawa nama instansi",
          "Berfoto bersama pasangan calon sambil mengacungkan simbol jari nomor urut di luar jam dinas",
        ],
        correctAnswer:
          "Hadir secara pasif tanpa atribut partai pada acara debat terbuka untuk mengetahui visi-misi calon, lalu menggunakan hak pilih secara rahasia di TPS",
        ruleReference: "Batas Hak Pilih & Larangan Netralitas ASN",
        explanation:
          "ASN tetap memiliki hak pilih rahasia di TPS dan diperbolehkan mengetahui visi-misi calon secara pasif tanpa atribut serta tanpa ekspresi keberpihakan. Sebaliknya, memberi *like*, membagikan poster kampanye, atau berfoto dengan simbol jari dukungan melanggar netralitas ASN kapan pun dilakukan.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m19-err1",
        flawLocation: "Salah kaprah penyelesaian gratifikasi dengan menyumbangkan sendiri",
        flawedWork:
          "Analisis peserta: 'Karena parsel lebaran dari vendor proyek tidak dinikmati sendiri melainkan langsung dibagikan ke petugas kebersihan kantor, maka ASN tersebut sudah bebas dari pelanggaran gratifikasi.'",
        correctedWork:
          "Analisis tepat: 'Gratifikasi terkait jabatan tetap wajib **dilaporkan ke `UPG`/`KPK` maksimal `30 hari kerja`**; penerima tidak berwenang mengalihkan atau menyumbangkan sendiri tanpa mekanisme pelaporan resmi KPK.'",
        reason:
          "Menurut `Pasal 12C UU Tipikor`, penghapus pidana gratifikasi adalah pelaporan resmi ke KPK dalam `30 hari kerja`, sehingga penentuan status barang menjadi milik negara atau penerima ditetapkan oleh KPK.",
      },
      {
        id: "m19-err2",
        flawLocation: "Salah persepsi batas netralitas ASN di media sosial pribadi",
        flawedWork:
          "Analisis peserta: 'Memberi *like* dan komentar semangat pada unggahan kampanye calon kepala daerah diperbolehkan selama memakai akun pribadi pada hari libur tanpa seragam dinas.'",
        correctedWork:
          "Analisis tepat: 'Kewajiban netralitas ASN melekat penuh termasuk di luar jam dinas; memberi *like*, komentar dukungan, *share*, atau pose simbol calon di media sosial pribadi tetap merupakan pelanggaran netralitas ASN.'",
        reason:
          "Aturan disiplin PNS (`PP No. 94/2021`) dan SKB Netralitas ASN melarang segala bentuk dukungan terbuka di ruang digital demi menjaga imparsialitas pelayanan publik.",
      },
    ],
  },

  {
    id: "mod-20-bahasa-eyd-wacana",
    moduleNumber: 20,
    phaseNumber: 5,
    phaseName: "Fase 5: TWK Kebangsaan, Konstitusi & EYD V",
    tone: "c-crimson",
    title: "Bahasa Indonesia EYD V, Kalimat Efektif & Gagasan Utama",
    subtitle:
      "Kaidah EYD Edisi V (kata baku, imbuhan di-, tanda baca, huruf kapital), 5 syarat kalimat efektif, dan teknik bedah gagasan utama teks.",
    levelBadge: "Fase 5 · Modul 20",
    estimatedMinutes: 20,
    linkedExerciseType: "Bahasa Indonesia",
    tags: ["twk", "bahasa indonesia", "eyd v", "kalimat efektif", "kata baku", "gagasan utama"],
    mentalModelIntro:
      "Banyak peserta meremehkan subtes Bahasa Indonesia di TWK CPNS maupun Literasi Teks LPDP karena merasa sudah berbahasa Indonesia setiap hari. Padahal, justru kebiasaan percakapan harian itulah jebakan terbesarnya: kita terbiasa membaca kalimat seperti `'Bagi para peserta ujian diwajibkan hadir'` atau kata `'analisa'`, `'resiko'`, dan `'dirubah'` sehingga kalimat cacat terasa 'normal di telinga'.\n\nDi ujian resmi, setiap soal Bahasa Indonesia dibangun di atas kaidah objektif yang terukur: **`EYD Edisi V` (Kemendikbudristek 2022)**, **KBBI Daring**, **5 syarat kalimat efektif**, serta **struktur paragraf deduktif-induktif**. Begitu kamu beralih dari 'tebak lewat rasa bahasa' menjadi 'audit struktur `S + P` dan kaidah ejaan', soal Bahasa Indonesia berubah menjadi lumbung poin paling cepat dan stabil.\n\nDi modul penutup Fase 5 ini, kamu akan menguasai kaidah `EYD V` langganan ujian (pemisahan `di` kata depan vs awalan, huruf kapital, dan tanda koma), tabel kata baku vs tidak baku paling sering mengecoh, pembedahan `5 syarat kalimat efektif`, serta teknik menemukan gagasan utama dan simpulan teks tanpa terjebak asumsi luar.",
    goldenRules: [
      "Uji cepat `di`: jika dapat diubah menjadi kata kerja aktif `me-` -> **serangkai** (`ditulis -> menulis`, `diubah -> mengubah`); jika menyatakan tempat/arah/waktu -> **dipisah** (`di kantor`, `di atas`, `di mana`).",
      "Huruf kapital pada nama geografis: **kapital** bila menunjukkan lokasi atau asal daerah (`Sungai Musi`, `kopi Gayo`, `batik Pekalongan`), tetapi **huruf kecil** bila menjadi nama jenis umum (`jeruk bali`, `gula jawa`, `kunci inggris`, `kacang bogor`).",
      "Audit kalimat efektif dalam 5 detik: coret kata depan (`bagi`, `untuk`, `dalam`, `kepada`, `pada`) yang menempel di depan Subjek agar pola inti **`S + P`** tidak cacat, lalu buang pleonasme (`para hadirin`, `agar supaya`, `sangat ... sekali`).",
      "Untuk soal gagasan utama dan simpulan, jangan pernah memilih opsi yang **terlalu sempit** (cuma 1 contoh), **ekstrapolasi** (menambah opini di luar teks), atau memasang **kata ekstrem** (`selalu`, `semua`, `satu-satunya`) yang tidak ada dalam bacaan.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Kaidah EYD V Langganan Ujian (di- Kata Depan vs Awalan, Kapital, Koma)",
        explanation:
          "Pedoman **`Ejaan Bahasa Indonesia yang Disempurnakan (EYD) Edisi V`** (Keputusan Kepala Badan Pengembangan dan Pembinaan Bahasa No. `0424/I/BS.00.01/2022`) membawa empat area kaidah yang paling sering diuji pada soal TWK:\n\n1. **Kata Depan `di` vs Awalan `di-`**: Kata depan `di` (penunjuk tempat/posisi/waktu) **ditulis terpisah** (`di atas`, `di samping`, `di sini`, `di antara`, `di luar`), sedangkan awalan pasif `di-` **ditulis serangkai** (`dikesampingkan`, `diubah`, `diperhatikan`, `dikeluarkan`).\n2. **Bentuk Terikat (`non-`, `pasca-`, `antar-`, `sub-`, `pra-`, `swa-`)**: Ditulis **serangkai** dengan kata dasar huruf kecil (`pascasarjana`, `antarkota`, `nonformal`, `subbagian`, `swadaya`), tetapi diberi **tanda hubung (`-`)** bila diikuti huruf kapital atau singkatan kapital (`non-ASN`, `pasca-Pemilu`, `pro-Indonesia`, `se-Jawa Barat`).\n3. **Huruf Kapital**:\n   - Jabatan/gelar **kapital** jika diikuti nama orang, instansi, atau wilayah (`Presiden Republik Indonesia`, `Gubernur Jawa Tengah`), tetapi **kecil** bila berdiri sendiri (`Para gubernur menghadiri rapat`).\n   - Nama bahasa, suku, bangsa -> nama sukunya kapital, kata *bahasa/suku/bangsa* kecil (`bahasa Indonesia`, `suku Minangkabau`).\n   - Nama geografis sebagai **nama jenis** ditulis kecil (`jeruk bali`, `gula jawa`, `pisang ambon`, `kunci inggris`), sedangkan yang merujuk **asal khas daerah** tetap kapital pada nama daerahnya (`kopi Gayo`, `batik Pekalongan`, `ukiran Jepara`).\n4. **Tanda Koma (`,`)**:\n   - **Wajib** sebelum konjungsi intrakalimat pertentangan: `, tetapi`, `, melainkan`, `, sedangkan`.\n   - **Tidak dipakai** sebelum `karena`, `bahwa`, `agar`, `sehingga`, `jika` ketika anak kalimat berada di belakang induk kalimat; **wajib dipakai** bila anak kalimat mendahului induk kalimat (`Jika berkas lengkap, peserta mencetak kartu.`).\n   - **Wajib** sesudah konjungsi antarkalimat di awal kalimat (`Oleh karena itu,`, `Namun,`, `Selain itu,`, `Meskipun demikian,`) dan sebelum `dan`/`atau` pada perincian 3 unsur atau lebih (`buku, pena, dan kartu ujian`).",
        diagram: {
          kind: "eyd-sentence-xray",
          title: "Pembedah Kalimat Efektif & Peta Gagasan Utama Paragraf",
          caption:
            "Beralih antara mode bedah cacat kalimat efektif (S-P-K & pleonasme) dan peta 3 pola letak gagasan utama paragraf (Deduktif, Induktif, Campuran).",
        },
        formula:
          "Kata Depan di: `Tempat/arah = pisah` (`di atas`, `di kantor`) | Awalan di-: `Verba pasif me- = gabung` (`diubah`, `ditulis`) | Bentuk Terikat: `nonformal` vs `non-ASN` (hubung sebelum kapital) | Tanda Koma: `Wajib: , tetapi / Oleh karena itu,` (hindari `, karena`)",
        contrastive: {
          incorrectApproach:
            "Menulis `'Peserta tetap tenang, karena waktu masih panjang'` dan `'Program non formal ini berlangsung di luar negri pasca pemilu'`.",
          correctApproach:
            "Tulis `'Peserta tetap tenang karena waktu masih panjang'` (tanpa koma sebelum `karena`) dan `'Program nonformal ini berlangsung di luar negeri pasca-Pemilu'` (`nonformal` serangkai, `negeri` baku, `pasca-Pemilu` bertanda hubung sebelum kapital).",
          reason:
            "Anak kalimat yang berada di belakang induk kalimat (`... karena ...`) tidak dipisahkan koma, sedangkan bentuk terikat seperti `non-` dan `pasca-` mengikuti kaidah serangkai vs tanda hubung `EYD V`.",
        },
        examples: [
          {
            problem:
              "Perbaiki penulisan ejaan berikut sesuai `EYD V`: 'Ibu membeli jeruk Bali, gula Jawa, dan batik pekalongan di pasar tradisional.'",
            steps: [
              "Uji `jeruk Bali` dan `gula Jawa`: keduanya merupakan nama **jenis** buah/bahan (bukan semata lokasi), sehingga ditulis huruf kecil -> `jeruk bali`, `gula jawa`.",
              "Uji `batik pekalongan`: merujuk ciri khas asal geografis daerah Pekalongan -> nama daerah ditulis kapital -> `batik Pekalongan`.",
              "Cek koma perincian 3 unsur: koma sebelum `dan` sudah tepat (`jeruk bali, gula jawa, dan batik Pekalongan`).",
            ],
            answer: "`Ibu membeli jeruk bali, gula jawa, dan batik Pekalongan di pasar tradisional.`",
            shortcutNote:
              "Pisahkan nama **jenis** (`gula jawa`, `jeruk bali`, `kacang bogor`, `kunci inggris` -> kecil semua) dari produk **asal daerah khas** (`kopi Gayo`, `soto Banjar`, `batik Pekalongan` -> daerahnya kapital).",
          },
          {
            problem:
              "Tentukan bentuk penulisan yang benar untuk kalimat berikut: 'Berkas pengaduan yang sudah `di ubah` harap diletakkan `dimeja` pelayanan bagi pegawai `non ASN`.'",
            steps: [
              "Uji `di ubah`: bisa diubah menjadi verba aktif `mengubah` -> awalan pasif `di-` ditulis serangkai menjadi `diubah`.",
              "Uji `dimeja`: menyatakan lokasi/tempat (tidak ada bentuk aktif `memeja`) -> kata depan `di` ditulis terpisah menjadi `di meja`.",
              "Uji `non ASN`: bentuk terikat `non-` diikuti singkatan berhuruf kapital `ASN` -> wajib memakai tanda hubung menjadi `non-ASN`.",
            ],
            answer: "`Berkas pengaduan yang sudah diubah harap diletakkan di meja pelayanan bagi pegawai non-ASN.`",
            shortcutNote:
              "Cukup uji apakah bisa diganti `me-`: bisa -> gabung (`diubah`); tidak bisa dan menunjuk tempat -> pisah (`di meja`).",
          },
        ],
        commonPitfall:
          "Meletakkan tanda koma sebelum `bahwa`, `karena`, atau `sehingga` hanya karena kalimatnya terasa panjang dan butuh jeda napas saat dibaca keras. Dalam `EYD V`, tanda koma tunduk pada struktur klausa, bukan jeda napas pembaca.",
      },
      {
        stepNumber: "02",
        title: "Daftar Kata Baku vs Tidak Baku Paling Sering Mengecoh",
        explanation:
          "Soal kata baku TWK hampir selalu berputar pada pola serapan asing yang tergelincir di bahasa sehari-hari, peluluhan konsonan awal `K-T-S-P` saat bertemu awalan `meN-`, serta penggabungan kata majemuk saat mendapat awalan dan akhiran sekaligus (konfiks).\n\n| Baku (KBBI & EYD V) | Tidak Baku (Jebakan) | Pola Kaidah Pengingat |\n| :--- | :--- | :--- |\n| `aktivitas`, `efektivitas`, `produktivitas` | `aktifitas`, `efektifitas`, `produktifitas` | Adjektiva berakhir `-if`, nomina serapan `-itas` berubah menjadi `v` |\n| `analisis`, `diagnosis`, `hipotesis` | `analisa`, `diagnosa`, `hipotesa` | Serapan Yunani/Inggris `-sis` tetap berakhiran `-sis` |\n| `apotek`, `atlet`, `ekstrem`, `metode`, `sistem` | `apotik`, `atlit`, `ekstrim`, `metoda`, `sistim` | Pertahankan vokal ejaan baku serapan asli |\n| `antre`, `antrean`, `risiko`, `sekadar`, `nasihat` | `antri`, `antrian`, `resiko`, `sekedar`, `nasehat` | Enam kata paling sering salah tulis di dokumen kantor |\n| `asas`, `hakikat`, `hierarki`, `ijazah`, `izin`, `zaman` | `azas`, `hakekat`, `hirarki`, `ijasah`, `ijin`, `jaman` | Konsonan `s`, `z`, dan gugus `ie` pada `hierarki` |\n| `karier`, `kuitansi`, `kualitas`, `praktik`, `standardisasi` | `karir`, `kwitansi`, `kwalitas`, `praktek`, `standarisasi` | `ku-` (bukan `kw-`); `standard` -> `standardisasi` |\n| `ubah` / `mengubah`, `andal`, `utang`, `napas` | `rubah` / `merubah`, `handal`, `hutang`, `nafas` | `rubah` adalah hewan; tanpa `h` di depan `andal`/`utang` |\n| `memengaruhi`, `menerapkan`, `menyukseskan`, `memesona` | `mempengaruhi`, `menterapkan`, `mensukseskan`, `mempesona` | **Hukum `K-T-S-P` + vokal -> LULUH**; gugus konsonan (`memproduksi`, `mentransfer`, `mengkristal`) **tidak luluh** |\n| `tanggung jawab` -> `mempertanggungjawabkan` | `bertanggungjawab` / `mempertanggung jawabkan` | Kata majemuk **pisah** jika hanya 1 imbuhan (`bertanggung jawab`, `bekerja sama`), **gabung** jika mendapat awalan + akhiran sekaligus (`dikerjasamakan`, `menandatangani`) |",
        formula:
          "Akhiran Serapan: `-vitas` (`aktivitas`) & `-sis` (`analisis`) | Peluluhan KTSP: `KTSP + vokal = luluh` (`memengaruhi`, `memesona`) | Gugus Konsonan: `KTSP + konsonan = utuh` (`memproduksi`, `mentransfer`) | Gabungan Kata: `1 imbuhan = pisah`; `awalan+akhiran = gabung`",
        examples: [
          {
            problem:
              "Manakah deretan kata berikut yang seluruhnya **baku** menurut KBBI dan `EYD V`?\n(A) `analisa`, `mempengaruhi`, `bertanggungjawab`, `risiko`\n(B) `analisis`, `memengaruhi`, `bertanggung jawab`, `risiko`\n(C) `analisis`, `mempengaruhi`, `bertanggung jawab`, `resiko`",
            steps: [
              "Uji `analisis` vs `analisa` -> baku `analisis` (coret A).",
              "Uji peluluhan `meN-` + `pengaruh`: huruf awal `p` diikuti vokal `e` -> luluh menjadi `memengaruhi` (coret C).",
              "Uji `bertanggung jawab`: hanya mendapat awalan `ber-` (bukan awalan + akhiran) -> tetap dipisah `bertanggung jawab`.",
              "Uji `risiko` vs `resiko` -> baku `risiko`.",
            ],
            answer: "Deretan `(B)`: `analisis`, `memengaruhi`, `bertanggung jawab`, `risiko`",
            shortcutNote:
              "Pindai cukup 1 kata penguji cepat (`mempengaruhi`, `resiko`, `aktifitas`, `praktek`) untuk langsung mencoret 2 hingga 3 opsi salah.",
          },
        ],
        commonPitfall:
          "Meluluhkan kata yang diawali gugus konsonan (misalnya menulis `memroduksi` atau `menstabilkan` secara ragu). Ingat pengecualian jelas: `pr`, `tr`, `kr`, `kl`, `sp`, `st` **tidak luluh** (`memproduksi`, `mempraktikkan`, `mentransfer`, `mengklasifikasikan`, `mensponsori`, `menstabilkan`), serta kata `kaji` menjadi `mengkaji` (pembeda dari `mengaji`).",
      },
      {
        stepNumber: "03",
        title: "5 Syarat Kalimat Efektif (Kesepadanan S-P, Kehematan, Kesejajaran, Kecermatan, Kepaduan)",
        explanation:
          "Kalimat efektif adalah kalimat yang mampu menyampaikan gagasan secara tepat, ringkas, dan tidak menimbulkan salah tafsir. Saat membedah soal kalimat efektif, jalankan audit cepat terhadap **5 syarat utama**:\n\n1. **Kesepadanan Struktur (`S + P` tegas)**: Kalimat wajib memiliki Subjek dan Predikat yang jelas. Kesalahan paling umum adalah menempelkan **kata depan** (`bagi`, `untuk`, `dalam`, `di`, `kepada`, `pada`, `mengenai`) di depan Subjek sehingga Subjek berubah menjadi Keterangan (`Bagi seluruh peserta diwajibkan hadir` -> hilang Subjek!).\n2. **Kehematan Kata (Anti-Pleonasme)**: Hindari pemborosan sinonim atau jamak ganda (`para hadirin` -> `hadirin`, `agar supaya` -> `agar`, `sangat penting sekali` -> `sangat penting`, `sejak dari` -> `sejak`, `saling bantu-membantu` -> `saling membantu` atau `bantu-membantu`, `hanya ... saja` -> `hanya ...`).\n3. **Kesejajaran Bentuk (Paralelisme)**: Unsur yang dirinci harus setara bentuk gramatikalnya. Contoh cacat: `Tahap seleksi meliputi pendaftaran berkas, memverifikasi data, dan pengumuman hasil` -> perbaiki semua menjadi nomina `pe-...-an`: `pendaftaran berkas, pemverifikasian data, dan pengumuman hasil`.\n4. **Kecermatan Penalaran (Anti-Ambiguitas & Logis)**: Bebas makna ganda dan masuk akal. Contoh tidak logis: `Waktu dan tempat kami persilakan` (waktu tidak bisa dipersilakan) -> `Bapak Kepala Badan kami persilakan menyampaikan sambutan`.\n5. **Kepaduan Makna (Koherensi)**: Tidak menyisipkan kata depan yang memutus hubungan verba transitif dan objeknya (`Rapat itu membahas tentang anggaran` -> `Rapat itu membahas anggaran`, karena `membahas` langsung bertemu Objek).",
        formula:
          "Kesepadanan: `S + P utuh` (tanpa preposisi depan S) | Kehematan: `Anti-pleonasme` (`hadirin`, bukan `para hadirin`) | Kesejajaran: `Rincian paralel` (`pe-...-an` semua) | Kecermatan + Kepaduan: `Logis & tanpa 'membahas tentang'`",
        contrastive: {
          incorrectApproach:
            "`Bagi para peserta seleksi CPNS tahun ini diwajibkan untuk membawa kartu ujian asli.` (cacat Subjek hilang karena `Bagi`, jamak ganda `para peserta`, dan pemborosan `untuk`).",
          correctApproach:
            "`Peserta seleksi CPNS tahun ini wajib membawa kartu ujian asli.` (Subjek `Peserta seleksi CPNS tahun ini` + Predikat `wajib membawa` + Objek `kartu ujian asli`).",
          reason:
            "Membuang preposisi `Bagi` mengembalikan Subjek yang utuh, sedangkan menghilangkan `para` dan `untuk` membuat kalimat ringkas tanpa mengurangi sedikit pun maknanya.",
        },
        examples: [
          {
            problem:
              "Identifikasi seluruh cacat keefektifan kalimat berikut lalu perbaiki: 'Dalam rapat koordinasi kemarin membahas mengenai tentang upaya meningkatkan pelayanan, transparansi, dan menertibkan arsip digital.'",
            steps: [
              "Cek Kesepadanan `S + P`: kata depan `Dalam` membuat tidak ada Subjek; hapus `Dalam` agar `Rapat koordinasi kemarin` menjadi Subjek.",
              "Cek Kepaduan & Kehematan: `membahas` adalah verba transitif yang langsung butuh Objek, sedangkan `mengenai tentang` adalah pleonasme ganda -> hapus keduanya menjadi `membahas upaya...`.",
              "Cek Kesejajaran (Paralelisme): rincian `meningkatkan pelayanan` (verba), `transparansi` (nomina), dan `menertibkan arsip` (verba) tidak sejajar -> samakan menjadi nomina: `peningkatan pelayanan, transparansi, dan penertiban arsip digital`.",
            ],
            answer: "`Rapat koordinasi kemarin membahas upaya peningkatan pelayanan, transparansi, dan penertiban arsip digital.`",
            shortcutNote:
              "Pindai 3 kata 'bendera merah' dulu: preposisi di awal kalimat (`Bagi/Dalam/Untuk ... me-/di-`), pleonasme (`para ...-an`, `agar supaya`, `membahas tentang`), dan rincian yang belang imbuhannya.",
          },
        ],
        commonPitfall:
          "Menyalahkan kalimat efektif hanya karena kalimatnya panjang, padahal kalimat panjang tetap efektif selama pola `S + P` utuh, paralel, dan tidak pleonastis; sebaliknya kalimat pendek seperti `'Rapat itu membicarakan tentang anggaran'` justru tidak efektif.",
      },
      {
        stepNumber: "04",
        title: "Strategi Gagasan Utama, Simpulan & Refleksi Teks Tanpa Jebakan Asumsi",
        explanation:
          "Pada soal wacana panjang TWK CPNS dan Penalaran Verbal LPDP, membaca dari awal hingga akhir tanpa strategi menghabiskan waktu berharga. Gunakan teknik **Pindai Struktur Paragraf**:\n\n- **Paragraf Deduktif**: kalimat utama berada di **kalimat pertama** (pernyataan umum), lalu diikuti kalimat penjelas berisi data, alasan, atau contoh (`misalnya`, `hal ini`, `tercatat`).\n- **Paragraf Induktif**: rincian fakta berada di awal, lalu ditutup kalimat utama berupa **simpulan di kalimat terakhir** (sering ditandai `oleh karena itu`, `jadi`, `dengan demikian`, `akibatnya`).\n- **Paragraf Campuran**: gagasan utama dinyatakan di kalimat pertama lalu ditegaskan ulang dengan redaksi berbeda di kalimat terakhir.\n\nSaat memilih opsi jawaban untuk gagasan utama, simpulan, atau pernyataan yang sesuai teks, langsung eliminasi **3 jenis opsi jebakan**:\n1. **Terlalu Sempit**: hanya mengutip satu contoh, angka, atau kalimat penjelas sampingan.\n2. **Ekstrapolasi (Asumsi Luar)**: benar secara pengetahuan umum di dunia nyata, tetapi **tidak dinyatakan atau tidak didukung teks**.\n3. **Distorsi Kuantor Ekstrem**: mengubah nada hati-hati penulis (`sebagian`, `cenderung`, `dapat meningkatkan`) menjadi klaim mutlak (`selalu`, `semua`, `pasti`, `satu-satunya`).",
        formula:
          "Deduktif: `Kalimat 1 = Umum` (diikuti data/contoh) | Induktif: `Kalimat Akhir = Simpulan` (`oleh karena itu`, `jadi`) | Campuran: `Awal + Penegasan Akhir` | Filter Eliminasi: `Buang Sempit, Asumsi Luar & Kata Ekstrem`",
        examples: [
          {
            problem:
              "Bacalah paragraf berikut: 'Digitalisasi arsip kependudukan di tingkat kecamatan memangkas waktu pencarian dokumen warga dari rata-rata dua puluh menit menjadi kurang dari dua menit. Selain mengurangi penumpukan kertas di gudang, sistem pindai terintegrasi juga memudahkan verifikasi data lintas instansi saat terjadi bencana alam. Oleh karena itu, transformasi arsip digital menjadi fondasi penting dalam peningkatan mutu layanan publik daerah.' Tentukan jenis paragraf dan gagasan utamanya.",
            steps: [
              "Pindai kalimat pertama dan kalimat terakhir: kalimat 1 dan 2 menyajikan contoh manfaat konkret (waktu 20 menit -> 2 menit, hemat kertas, verifikasi bencana).",
              "Amati penanda simpulan di kalimat terakhir: `Oleh karena itu, transformasi arsip digital menjadi fondasi penting...` -> pernyataan paling umum merangkum seluruh rincian sebelumnya.",
              "Klasifikasikan pola: **Paragraf Induktif** dengan gagasan utama `peran penting transformasi arsip digital bagi peningkatan mutu layanan publik daerah`.",
            ],
            answer: "Paragraf `Induktif`; gagasan utama: `Transformasi arsip digital menjadi fondasi penting peningkatan mutu layanan publik daerah`",
            shortcutNote:
              "Baca **pertanyaan dulu**, lalu langsung lompat cek **kalimat pertama dan kalimat terakhir** paragraf sebelum membaca tengahnya.",
          },
          {
            problem:
              "Bacalah kutipan berikut: 'Literasi keuangan digital kian mendesak diperluas ke pelaku usaha mikro agar mereka terlindungi dari jeratan pinjaman daring ilegal. Survei tahun ini mencatat sebagian besar pedagang pasar tradisional belum mengenali ciri izin resmi OJK maupun skema bunga harian tersembunyi. Akibatnya, kelompok usaha mikro rentan menanggung beban utang berlipat saat membutuhkan modal cepat.' Mengapa opsi 'Seluruh pedagang pasar tradisional di Indonesia pernah terjerat pinjaman ilegal' salah?",
            steps: [
              "Pindai kalimat pertama sebagai kalimat utama (paragraf **Deduktif**): gagasan utama adalah urgensi perluasan literasi keuangan digital bagi pelaku usaha mikro.",
              "Bandingkan kuantor teks vs opsi jebakan: teks menulis `sebagian besar pedagang ... belum mengenali` dan `rentan`, bukan `seluruh pedagang pernah terjerat`.",
              "Simpulkan jenis jebakan: opsi tersebut melakukan **distorsi kuantor ekstrem (`seluruh`)** sekaligus menyimpulkan hal yang melampaui data bacaan.",
            ],
            answer: "Paragraf `Deduktif`; opsi salah karena melakukan `distorsi kuantor ekstrem` (`seluruh`) dan ekstrapolasi di luar fakta teks",
            shortcutNote:
              "Waspadai kata mutlak (`selalu`, `semua`, `seluruh`, `pasti`, `tidak pernah`) pada opsi wacana; jika teks hanya menyebut `sebagian` atau `rentan`, langsung coret opsi ekstrem tersebut.",
          },
        ],
        commonPitfall:
          "Memilih opsi simpulan yang terdengar paling heroik atau normatif (misal 'Semua kecamatan di Indonesia pasti bebas antrean dengan arsip digital'), padahal kata `semua` dan `pasti` tidak pernah diklaim penulis dalam paragraf.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara 'Terasa Enak Dibaca' (Sering Terjebak)",
      basic:
        "Mengandalkan kebiasaan membaca berita santai atau chat harian untuk menilai kalimat efektif dan kata baku, lalu membaca seluruh teks wacana perlahan dari kata pertama tanpa membaca pertanyaannya dulu.",
      standardLabel: "Cara Audit Kaidah EYD V & Struktur Paragraf (30 detik)",
      standard:
        "Memeriksa ejaan baku, koma, pola `S + P`, dan paralelisme pada soal kebahasaan, serta memetakan kalimat utama vs kalimat penjelas pada soal wacana.",
      shortcutLabel: "Cara Pindai Bendera Merah (15-20 detik)",
      shortcut:
        "Soal EYD/Kalimat Efektif: cari cepat preposisi depan Subjek (`Bagi/Dalam`), pleonasme (`para hadirin`), `membahas tentang`, `, karena`, atau kata tidak baku (`analisa/resiko/mempengaruhi`). Soal Wacana: baca pertanyaan -> cek Kalimat 1 & Kalimat Akhir -> eliminasi opsi sempit dan kata ekstrem (`selalu`/`semua`).",
      analysis:
        "Pemindaian bendera merah memangkas waktu soal Bahasa Indonesia menjadi di bawah 20 detik per nomor sekaligus menghemat energi baca sebelum masuk subtes TKP atau TIU.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Audit Soal Kebahasaan (EYD V & Kalimat Efektif)",
        question: "Jenis kesalahan apa yang paling cepat terdeteksi pada opsi jawaban?",
        branches: [
          {
            condition: "Ada kata `di`, bentuk terikat (`non-`/`pasca-`), kapital, atau tanda koma",
            outcome: "Uji `di` pasif (gabung) vs tempat (pisah); cek koma terlarang sebelum `karena`/`bahwa`.",
            rule: "Pastikan serapan baku `-vitas` (`aktivitas`), `-sis` (`analisis`), dan peluluhan `K-T-S-P + vokal`.",
          },
          {
            condition: "Soal meminta memilih kalimat paling efektif",
            outcome: "Eliminasi opsi dengan preposisi depan Subjek (`Bagi...`, `Dalam...`), pleonasme, `membahas tentang`, atau rincian tidak paralel.",
            rule: "Kalimat efektif wajib berpola `S + P` tegas, hemat, sejajar, logis, dan padu.",
          },
        ],
      },
      {
        step: "Langkah 2: Audit Soal Wacana (Gagasan Utama & Simpulan)",
        question: "Di mana letak pernyataan paling umum yang memayungi seluruh kalimat penjelas?",
        branches: [
          {
            condition: "Kalimat 1 bersifat umum dan kalimat 2-dst berisi rincian/data/contoh",
            outcome: "Paragraf **Deduktif**: kunci gagasan utama pada inti `Kalimat 1`.",
            rule: "Abaikan opsi yang hanya menyalin satu contoh dari kalimat tengah.",
          },
          {
            condition: "Kalimat terakhir diawali penanda simpulan (`oleh karena itu`, `jadi`, `dengan demikian`)",
            outcome: "Paragraf **Induktif**: kunci gagasan utama pada inti `Kalimat Terakhir`.",
            rule: "Eliminasi opsi yang mengandung ekstrapolasi luar teks atau kata ekstrem (`semua`/`pasti`).",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Subtes Bahasa Indonesia di TWK SKD CPNS menyumbang 5 hingga 7 soal (EYD V, kalimat efektif, gagasan utama, dan refleksi teks kebangsaan). Karena sifatnya objektif berbasis kaidah, subtes ini merupakan sumber poin aman untuk mendorong skor TWK melampaui ambang batas `65` hingga di atas `100`.",
      bumnApplication:
        "Keterampilan membedah gagasan utama, kalimat efektif, dan eliminasi opsi berkuantor ekstrem langsung terpakai pada subtes Verbal/Reading Comprehension RBB BUMN maupun seleksi PCPM Bank Indonesia.",
      lpdpScoringImpact:
        "Di TBS LPDP Penalaran Verbal serta penulisan esai komitmen Indonesia, ketepatan struktur paragraf deduktif-induktif dan bebas salah ejaan `EYD V` meningkatkan skor pemahaman bacaan sekaligus kesan profesionalitas esai.",
    },
    questions: [
      {
        id: "m20-q1",
        difficulty: "Dasar",
        question:
          "Manakah kalimat berikut yang seluruh ejaan dan kata bakunya **tepat** sesuai `EYD Edisi V` dan KBBI?",
        options: [
          "Aktifitas verifikasi berkas pasca seleksi dilakukan di ruang pelayanan.",
          "Aktivitas verifikasi berkas pascaseleksi dilakukan di ruang pelayanan.",
          "Aktivitas verifikasi berkas pasca-seleksi dilakukan diruang pelayanan.",
          "Aktifitas verifikasi berkas pascaseleksi dilakukan di ruang pelayanan.",
        ],
        correctAnswer:
          "Aktivitas verifikasi berkas pascaseleksi dilakukan di ruang pelayanan.",
        ruleReference: "Kata Baku (-vitas), Bentuk Terikat (pasca-), dan Kata Depan di",
        explanation:
          "Kata bakunya adalah `aktivitas` (bukan `aktifitas`), bentuk terikat `pasca-` diikuti kata dasar huruf kecil ditulis serangkai menjadi `pascaseleksi`, dan kata depan tempat `di ruang` ditulis terpisah.",
      },
      {
        id: "m20-q2",
        difficulty: "Dasar",
        question:
          "Manakah penulisan huruf kapital dan tanda koma yang **paling tepat** menurut `EYD Edisi V`?",
        options: [
          "Oleh karena itu peserta harus datang tepat waktu, karena ujian dimulai pukul 08.00.",
          "Oleh karena itu, peserta harus datang tepat waktu karena ujian dimulai pukul 08.00.",
          "Oleh karena itu, peserta harus datang tepat waktu, karena ujian dimulai pukul 08.00.",
          "Oleh karena itu peserta harus datang tepat waktu karena ujian dimulai pukul 08.00.",
        ],
        correctAnswer:
          "Oleh karena itu, peserta harus datang tepat waktu karena ujian dimulai pukul 08.00.",
        ruleReference: "Tanda Koma Antarkalimat & Klausa Sebab-Akibat (EYD V)",
        explanation:
          "Konjungsi antarkalimat di awal kalimat (`Oleh karena itu,`) **wajib diikuti tanda koma**, sedangkan konjungsi intrakalimat `karena` yang berada di belakang induk kalimat **tidak didahului tanda koma**.",
      },
      {
        id: "m20-q3",
        difficulty: "Menengah",
        question:
          "Perhatikan kalimat tidak efektif berikut: *'Bagi para calon peserta seleksi yang belum melengkapi dokumen diwajibkan untuk segera mengunggah berkasnya.'* Perbaikan kalimat yang paling efektif adalah ...",
        options: [
          "Bagi calon peserta seleksi yang belum melengkapi dokumen diwajibkan segera mengunggah berkasnya.",
          "Calon peserta seleksi yang belum melengkapi dokumen wajib segera mengunggah berkasnya.",
          "Untuk para calon peserta seleksi yang belum melengkapi dokumen wajib segera mengunggah berkasnya.",
          "Calon peserta seleksi yang belum melengkapi dokumen diwajibkan agar supaya segera mengunggah berkasnya.",
        ],
        correctAnswer:
          "Calon peserta seleksi yang belum melengkapi dokumen wajib segera mengunggah berkasnya.",
        ruleReference: "Syarat Kalimat Efektif: Kesepadanan S-P & Kehematan",
        explanation:
          "Menghilangkan kata depan `Bagi` di depan Subjek mengembalikan struktur `S + P` yang utuh (`Calon peserta seleksi ...` sebagai Subjek, `wajib segera mengunggah` sebagai Predikat), sekaligus membuang pleonasme `para` dan pemborosan `untuk`.",
      },
      {
        id: "m20-q4",
        difficulty: "Menengah",
        question:
          "Manakah kalimat berikut yang memenuhi syarat **kesejajaran bentuk (paralelisme)** dan **kepaduan makna** sekaligus?",
        options: [
          "Program reformasi birokrasi membahas tentang penyederhanaan prosedur, memodernisasi layanan, dan pengawasan anggaran.",
          "Program reformasi birokrasi membahas penyederhanaan prosedur, memodernisasi layanan, dan pengawasan anggaran.",
          "Program reformasi birokrasi membahas penyederhanaan prosedur, pemodernisasian layanan, dan pengawasan anggaran.",
          "Dalam program reformasi birokrasi membahas penyederhanaan prosedur, pemodernisasian layanan, dan pengawasan anggaran.",
        ],
        correctAnswer:
          "Program reformasi birokrasi membahas penyederhanaan prosedur, pemodernisasian layanan, dan pengawasan anggaran.",
        ruleReference: "Kesejajaran Bentuk (Paralelisme) & Verba Transitif",
        explanation:
          "Kalimat tersebut memiliki Subjek-Predikat tegas tanpa kata depan `Dalam`, tidak menyisipkan kata `tentang` sesudah verba transitif `membahas`, serta seluruh unsur perinciannya sejajar berbentuk nomina (`penyederhanaan`, `pemodernisasian`, `pengawasan`).",
      },
      {
        id: "m20-q5",
        difficulty: "Lanjutan",
        question:
          "Bacalah paragraf singkat berikut: *'Pemanfaatan panel surya di sekolah wilayah kepulauan mampu menekan biaya listrik bulanan hingga 40 persen sekaligus mengurangi gangguan belajar akibat pemadaman bergilir. Selain itu, siswa dapat mengamati langsung prinsip energi terbarukan di lingkungan sekolahnya. Dengan demikian, pemasangan energi surya di sekolah terpencil tidak hanya efisien secara anggaran, tetapi juga memperkuat mutu pembelajaran.'* Pernyataan manakah yang paling tepat sebagai gagasan utama paragraf tersebut?",
        options: [
          "Semua sekolah di Indonesia wajib mengganti sumber listriknya menjadi panel surya dalam waktu dekat",
          "Biaya listrik bulanan sekolah wilayah kepulauan turun sebesar 40 persen setelah memasang panel surya",
          "Pemasangan panel surya di sekolah terpencil memberikan efisiensi anggaran sekaligus memperkuat mutu pembelajaran",
          "Siswa di wilayah kepulauan lebih cepat memahami fisika dibandingkan siswa di perkotaan",
        ],
        correctAnswer:
          "Pemasangan panel surya di sekolah terpencil memberikan efisiensi anggaran sekaligus memperkuat mutu pembelajaran",
        ruleReference: "Pola Paragraf Induktif & Eliminasi Opsi Sempit/Ekstrem",
        explanation:
          "Paragraf berpola **induktif** yang ditandai konjungsi simpulan `Dengan demikian,` di kalimat akhir. Opsi lain keliru: opsi pertama memakai kuantor ekstrem (`Semua ... wajib`) di luar teks, opsi kedua terlalu sempit (hanya mengutip satu data rincian), dan opsi keempat merupakan asumsi luar teks.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m20-err1",
        flawLocation: "Peluluhan konsonan K-T-S-P dan penulisan kata majemuk",
        flawedWork:
          "Kalimat awal: 'Perubahan kebijakan itu sangat `mempengaruhi` kinerja tim yang `bertanggungjawab` untuk `merubah` sistem pelaporan.'",
        correctedWork:
          "Perbaikan `EYD V`: 'Perubahan kebijakan itu sangat `memengaruhi` kinerja tim yang `bertanggung jawab` untuk `mengubah` sistem pelaporan.'",
        reason:
          "Huruf `p` pada `pengaruh` diikuti vokal `e` sehingga luluh (`memengaruhi`); `bertanggung jawab` hanya mendapat awalan `ber-` sehingga tetap dipisah; dan kata dasar yang baku adalah `ubah` -> `mengubah` (bukan `rubah`/`merubah`).",
      },
      {
        id: "m20-err2",
        flawLocation: "Hilangnya Subjek akibat preposisi dan pelanggaran kepaduan objek",
        flawedWork:
          "Kalimat awal: '`Dalam` seminar kebangsaan tersebut `membicarakan tentang` `kwalitas` literasi dan `analisa` data publik.'",
        correctedWork:
          "Perbaikan `EYD V`: 'Seminar kebangsaan tersebut `membicarakan` `kualitas` literasi dan `analisis` data publik.'",
        reason:
          "Preposisi `Dalam` di depan Subjek melenyapkan Subjek kalimat, verba transitif `membicarakan` langsung diikuti Objek tanpa `tentang`, serta kata bakunya adalah `kualitas` dan `analisis`.",
      },
    ],
  },
];
