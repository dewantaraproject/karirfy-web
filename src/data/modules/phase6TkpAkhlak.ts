import type { LearningModule } from "../../types/modules";

export const PHASE6_MODULES: LearningModule[] = [
  {
    id: "mod-21-tkp-pelayanan-jejaring",
    moduleNumber: 21,
    phaseNumber: 6,
    phaseName: "Fase 6: TKP 1-5, AKHLAK BUMN & Strategi CAT",
    tone: "c-rose",
    title: "Kerangka Skor 5 TKP: Pelayanan Publik, Sosial Budaya & Jejaring",
    subtitle:
      "Anatomi skala berbobot 1-5, pembeda opsi skor 5 vs skor 4 pada pelayanan publik, sosial budaya, profesionalisme, dan jejaring kerja.",
    levelBadge: "Fase 6 · Modul 21",
    estimatedMinutes: 18,
    linkedExerciseType: "Work Personality",
    tags: [
      "tkp",
      "skor 5",
      "pelayanan publik",
      "sosial budaya",
      "jejaring kerja",
      "profesionalisme",
    ],
    mentalModelIntro:
      "Tes Karakteristik Pribadi (TKP) sering diremehkan karena tidak memiliki jawaban salah bernilai nol selama opsi dipilih. Padahal, jebakan terbesar SKD CPNS justru bersembunyi di situ. Dengan `45 soal` dan ambang batas umum `PG TKP 166`, kamu wajib meraih rata-rata minimal `3,69` poin per soal. Jika kamu bermain aman dengan memilih opsi sopan yang pasif (`Skor 3`), total skormu hanya `45 × 3 = 135` dan langsung gugur ambang batas.\n\nPerbedaan antara peserta yang tertahan di kisaran `160` dan peserta yang melesat ke `195+` terletak pada ketajaman membedakan `Skor 4` dari `Skor 5`. Opsi `Skor 4` biasanya sudah terdengar baik, ramah, dan patuh aturan, tetapi masih berhenti di niat atau lempar koordinasi tanpa tindakan konkret. Sebaliknya, `Skor 5` selalu memadukan empat elemen: proaktif, berempati, memberi solusi tuntas yang terukur, dan tetap tegak pada `SOP`.\n\nDi modul ini, kamu akan membedah anatomi skala berbobot `1-5` secara sistematis, mengunci pola `Skor 5` untuk aspek Pelayanan Publik, Sosial Budaya, Jejaring Kerja, serta Profesionalisme, lalu melatih protokol eliminasi cepat 20 detik agar waktu pengerjaan TKP tetap ramping.",
    goldenRules: [
      "Untuk menembus `PG TKP 166` dari `45 soal`, rata-rata minimalmu adalah `3,69` per soal: dominasi opsi `Skor 4` dan `Skor 5` adalah syarat mutlak, bukan sekadar memilih jawaban yang terdengar sopan.",
      "Pembeda utama `Skor 5` atas `Skor 4` adalah inisiatif solusi konkret yang langsung menuntaskan akar masalah tanpa melanggar `SOP` atau menyimpang dari kewenangan.",
      "Pada Pelayanan Publik, mendahulukan kelompok rentan (lansia, ibu hamil, disabilitas) sesuai regulasi adalah afirmasi layanan (`Skor 5`), sedangkan mendahulukan kenalan atau warga yang marah agar cepat selesai adalah pelanggaran keadilan (`Skor 1-2`).",
      "Pada dilema urusan pribadi vs tugas dinas, prioritaskan tanggung jawab kerja untuk urusan non-darurat; jika darurat keluarga/medis, ajukan izin resmi sekaligus pastikan serah terima tugas aman.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Anatomi Skala Berbobot 1-5 & Mengapa Opsi 'Benar' Bisa Cuma Skor 4",
        explanation:
          "Berbeda dari TWK dan TIU yang bersifat benar-salah (`+5` atau `0`), seluruh `45 soal` TKP memakai skala perilaku berbobot `1` sampai `5` (dan `0` bila dikosongkan). Pembuat soal menyusun lima opsi untuk mewakili lima tingkat kematangan perilaku ASN, sehingga nyaris selalu ada dua opsi yang sama-sama terlihat positif di permukaan.\n\n| Bobot | Profil Perilaku | Ciri Khas Redaksi Opsi |\n| :--- | :--- | :--- |\n| `Skor 1` | Defensif / Melanggar Etika | Menolak tugas, marah ke pemohon, pilih kasih, atau melanggar `SOP`/hukum |\n| `Skor 2` | Pasif / Menghindar | Diam saja, menunda tanpa kepastian, atau melempar penuh ke unit lain |\n| `Skor 3` | Normatif Minimalis | Sopan dan tahu aturan, tetapi berhenti pada penjelasan prosedural tanpa membantu |\n| `Skor 4` | Kooperatif Parsial | Ramah dan mau membantu, namun solusinya belum tuntas atau masih menunggu arahan |\n| `Skor 5` | Proaktif-Solutif Taat SOP | Inisiatif nyata, empatik, menuntaskan akar masalah secara adil dan tetap sesuai `SOP` |\n\nKunci membaca skala ini adalah menguji **dampak akhir tindakan**. Jika dua opsi sama-sama ramah, cek opsi mana yang paling cepat membawa pemohon atau tim keluar dari kebuntuan tanpa melanggar prosedur.",
        diagram: {
          kind: "tkp-score-ladder",
          title: "Tangga Skor TKP 1 ke 5: Dari Pasif ke Proaktif-Solutif",
          caption:
            "Bandingkan karakter respons dari Skor 1 (defensif/langgar SOP) hingga Skor 5 (proaktif, adil, solutif, dan tetap taat prosedur).",
        },
        formula:
          "Skor 1-2: Defensif, pasif, atau langgar SOP | Skor 3: Sopan tapi berhenti di aturan | Skor 4: Kooperatif tapi belum tuntas | Skor 5: Proaktif + solutif + taat SOP",
        contrastive: {
          incorrectApproach:
            "Memilih opsi: 'Meminta maaf dengan ramah lalu meminta pemohon kembali besok setelah melengkapi syarat yang kurang.' (Terdengar sopan, namun hanya `Skor 3` atau `Skor 4`.)",
          correctApproach:
            "Memilih opsi: 'Menjelaskan kekurangan berkas dengan ramah, memeriksa dokumen pengganti yang sah sesuai `SOP`, dan membantu pemohon menjadwalkan pengajuan ulang agar tidak bolak-balik.' (`Skor 5`.)",
          reason:
            "Opsi pertama memutus masalah hanya dengan keramahan pasif. Opsi kedua menggabungkan empati, kepastian informasi, dan pendampingan konkret dalam koridor prosedur.",
        },
        examples: [
          {
            problem:
              "Seorang warga datang ke loket layanan kependudukan dengan berkas yang kurang satu dokumen pendukung. Ia tampak bingung karena baru pertama kali mengurus administrasi dan rumahnya jauh. Dua opsi tersisa: (A) Menjelaskan dengan sopan bahwa berkas belum lengkap sehingga belum bisa diproses dan memintanya datang kembali setelah lengkap; (B) Menjelaskan kekurangan dokumen dengan bahasa mudah dipahami, menuliskan daftar persyaratan lengkap beserta kanal pengajuan daring resmi agar ia tidak perlu menempuh jarak jauh lagi.",
            steps: [
              "Identifikasi aspek yang diuji: `Pelayanan Publik` dengan fokus empati dan kejelasan akses.",
              "Evaluasi Opsi (A): sopan dan patuh `SOP`, tetapi tidak memberi bantuan konkret atas kendala jarak dan kebingungan warga (`Skor 4`).",
              "Evaluasi Opsi (B): tetap menjaga kelengkapan `SOP`, sekaligus aktif memudahkan pemohon dengan panduan tertulis dan kanal resmi (`Skor 5`).",
            ],
            answer: "`Opsi (B)` meraih `Skor 5`",
            shortcutNote:
              "Bandingkan nilai tambah nyata yang diterima warga: opsi yang mengurangi kebingungan dan menghemat tenaga warga tanpa melanggar syarat selalu mengungguli opsi sopan standar.",
          },
          {
            problem:
              "Hitung konsekuensi skor jika peserta memilih rata-rata `Skor 3` pada 25 soal TKP dan `Skor 4` pada 20 soal TKP terhadap `PG TKP 166`.",
            steps: [
              "Hitung kontribusi 25 soal `Skor 3`: `25 × 3 = 75`.",
              "Hitung kontribusi 20 soal `Skor 4`: `20 × 4 = 80`.",
              "Jumlahkan total skor TKP: `75 + 80 = 155`.",
              "Bandingkan dengan `PG TKP 166`: selisih `-11 poin` -> GUGUR ambang batas.",
            ],
            answer: "Total `155` (tidak lulus `PG TKP 166`)",
            shortcutNote:
              "Untuk aman di atas `190`, targetkan minimal 20 soal `Skor 5` dan 25 soal `Skor 4` (`100 + 100 = 200`), dengan nol soal kosong.",
          },
        ],
        commonPitfall:
          "Memilih opsi yang terdengar paling ekstrem 'baik hati' hingga melanggar prosedur (misalnya langsung meloloskan berkas kurang syarat karena kasihan). Kebaikan hati yang menabrak `SOP` justru dihukum rendah di TKP.",
      },
      {
        stepNumber: "02",
        title: "Pola Skor 5 Pelayanan Publik (Responsif, Adil, Solusi Tanpa Langgar SOP)",
        explanation:
          "Aspek **Pelayanan Publik** berakar pada asas penyelenggaraan pelayanan publik dalam `UU No. 25 Tahun 2009`: kepentingan umum, kepastian hukum, kesamaan hak, keterbukaan, kecepatan, kemudahan, dan keterjangkauan. Dalam soal CAT, pembuat soal kerap menguji ketenanganmu di bawah tiga tekanan khas: pemohon marah, antrean menumpuk, dan permintaan perlakuan khusus.\n\nBedakan secara tajam antara **afirmasi kelompok rentan** dan **diskriminasi/nepotisme**:\n- Memberikan loket prioritas atau bantuan pendampingan bagi lansia, ibu hamil, dan penyandang disabilitas yang diatur dalam standar layanan adalah kewajiban keadilan akses (`Skor 5`).\n- Mendahulukan kerabat, atasan yang datang secara pribadi, atau pemohon yang berteriak kencang agar suasana cepat reda adalah pelanggaran asas kesamaan hak (`Skor 1-2`).\n\nKetika menghadapi pemohon yang marah karena gangguan sistem, urutan perilaku `Skor 5` selalu: **tenangkan emosi dan dengarkan utuh -> sampaikan permohonan maaf plus informasi transparan -> berikan alternatif solusi resmi atau estimasi waktu pasti**.",
        formula:
          "Warga Marah: Tenang + dengar + info transparan | Antrean Penuh: Jaga urutan + optimalkan loket | Kerabat Minta Cepat: Tolak halus + ikut antrean | Kelompok Rentan: Beri jalur prioritas resmi",
        contrastive: {
          incorrectApproach:
            "Segera mendahulukan pemohon yang marah-marah di loket agar keributan tidak mengganggu warga lain yang sedang mengantre.",
          correctApproach:
            "Menghampiri pemohon dengan tenang, mengajak berbicara di area layanan pengaduan agar antrean tetap kondusif, mendengarkan keluhannya, lalu memproses sesuai nomor urut dan `SOP`.",
          reason:
            "Mendahulukan orang yang berteriak menciptakan ketidakadilan bagi warga yang tertib mengantre dan justru melatih perilaku pemaksaan.",
        },
        examples: [
          {
            problem:
              "Saat antrean layanan perizinan sedang padat, pamanmu datang dan berbisik meminta berkasnya langsung diproses lebih dulu karena ia sedang terburu-buru. Sikap yang bernilai `Skor 5` adalah...",
            steps: [
              "Cek prinsip utama: asas kesamaan hak dan non-diskriminasi layanan publik.",
              "Eliminasi opsi memproses diam-diam atau menitipkan ke rekan loket sebelah (nepotisme = `Skor 1`).",
              "Eliminasi opsi menegur keras di depan umum hingga mempermalukannya (kurang santun = `Skor 3`).",
              "Pilih opsi menolak secara santun dan tegas, menjelaskan bahwa semua pemohon diperlakukan setara sesuai nomor antrean, serta tetap mengarahkan prosedur pengambilan nomor antrean dengan ramah.",
            ],
            answer:
              "`Menolak dengan santun dan tetap mengarahkan paman mengikuti nomor antrean sesuai prosedur yang berlaku bagi seluruh warga`",
            shortcutNote:
              "Rumus anti-nepotisme TKP: tegas pada aturan, hangat pada cara penyampaian.",
          },
          {
            problem:
              "Sistem antrean elektronik di kantor pelayanan tiba-tiba mengalami gangguan jaringan selama 30 menit sehingga warga mulai gelisah. Apa respons `Skor 5`?",
            steps: [
              "Kenali akar kegelisahan warga: ketidakpastian informasi dan ketakutan antrean kacau.",
              "Tindakan pasif seperti menunggu tim IT tanpa mengumumkan apa pun bernilai `Skor 2`.",
              "Tindakan terbaik: segera berkoordinasi dengan tim IT untuk estimasi pemulihan, mengumumkan secara terbuka penyebab gangguan kepada warga, dan menyiapkan pencatatan urutan manual sementara sesuai `SOP` darurat agar pelayanan tidak berhenti total.",
            ],
            answer:
              "`Koordinasi cepat dengan tim IT, sampaikan informasi transparan kepada pemohon, dan aktifkan prosedur pencatatan manual sementara sesuai SOP`",
          },
        ],
        commonPitfall:
          "Mengira kepatuhan `SOP` berarti bersikap kaku dan menyuruh warga pulang saat sistem bermasalah. Jika tersedia prosedur kontingensi atau kanal alternatif yang sah, mengaktifkannya selalu menjadi pembeda `Skor 5`.",
      },
      {
        stepNumber: "03",
        title: "Pola Skor 5 Sosial Budaya & Jejaring Kerja Lintas Unit",
        explanation:
          "Dua aspek ini mengukur kecerdasan relasional ASN sebagai perekat bangsa dan penggerak kolaborasi pemerintahan:\n\n1. **Sosial Budaya**: Menguji kemampuan beradaptasi dan bekerja efektif di tengah masyarakat majemuk (suku, agama, bahasa, adat, serta generasi yang berbeda). Skenario klasik berupa penempatan dinas di daerah baru dengan kebiasaan lokal berbeda atau rekan kerja yang memiliki cara komunikasi berlainan. `Skor 5` menuntut **keterbukaan aktif**: menghargai adat setempat, mempelajari norma komunikasi warga lokal, dan memosisikan keberagaman sebagai kekuatan layanan, bukan sekadar 'tidak ikut campur'.\n2. **Jejaring Kerja**: Menguji kemampuan membangun, membina, dan memanfaatkan hubungan kerja lintas unit maupun lintas instansi. `Skor 5` menuntut **inisiatif sinergi terukur**: aktif membuka jalur komunikasi saat muncul ego sektoral, menyepakati standar pertukaran data yang jelas, menghargai peran unit lain, dan menjaga kepercayaan jangka panjang secara profesional.",
        formula:
          "Mutasi Daerah Baru: Pelajari adat + berbaur santun | Beda Pendapat Tim: Dengar utuh + cari titik temu | Ego Sektoral Unit: Buka dialog + fokus target bersama | Batas Jejaring: Sinergi sah tanpa KKN",
        contrastive: {
          incorrectApproach:
            "Saat ditempatkan di daerah baru dengan adat berbeda, memilih membatasi pergaulan hanya pada urusan formal kantor supaya tidak pernah salah berucap.",
          correctApproach:
            "Aktif menyapa warga dan rekan setempat, bertanya mengenai tata krama lokal yang perlu dihormati, serta menyesuaikan gaya komunikasi layanan agar masyarakat merasa dihargai.",
          reason:
            "Menarik diri memang menghindari konflik jangka pendek (`Skor 2-3`), tetapi gagal menjalankan fungsi ASN sebagai perekat sosial dan menghambat kepercayaan publik.",
        },
        examples: [
          {
            problem:
              "Kamu ditugaskan memimpin program sosialisasi kesehatan di kabupaten baru yang mayoritas warganya menggunakan bahasa daerah dalam percakapan sehari-hari. Langkah `Skor 5` adalah...",
            steps: [
              "Identifikasi aspek: `Sosial Budaya` dalam pelayanan masyarakat.",
              "Opsi yang memaksakan bahasa birokrasi kaku atau menyalahkan warga bernilai `Skor 1-2`.",
              "Opsi yang hanya pasrah menyerahkan semua presentasi ke staf lokal tanpa ikut belajar bernilai `Skor 3-4`.",
              "Opsi `Skor 5`: mempelajari salam dan kosakata dasar bahasa setempat sebagai bentuk penghormatan, menggandeng tokoh masyarakat atau kader lokal sebagai mitra komunikasi, dan menyusun materi visual yang mudah dipahami warga.",
            ],
            answer:
              "`Mempelajari ungkapan dasar setempat, bermitra dengan tokoh/kader lokal, dan menyesuaikan penyampaian materi agar inklusif`",
          },
          {
            problem:
              "Proyek integrasi data antara bidangmu dan bidang lain tersendat karena unit mitra merasa permintaan datamu menambah beban kerja mereka. Respons `Skor 5` untuk aspek Jejaring Kerja adalah...",
            steps: [
              "Identifikasi hambatan: persepsi beban sepihak (ego sektoral).",
              "Langsung melapor untuk menyalahkan unit mitra ke pimpinan tertinggi merusak relasi kerja (`Skor 2`).",
              "Respons `Skor 5`: mengajak perwakilan unit mitra berdiskusi secara terbuka, menjelaskan manfaat integrasi bagi efisiensi kedua belah pihak, lalu menyusun jadwal dan format data yang meringankan proses input bersama.",
            ],
            answer:
              "`Mengajak diskusi terbuka tentang manfaat bersama dan menyepakati skema pertukaran data yang saling meringankan kedua unit`",
            shortcutNote:
              "Pada Jejaring Kerja, selalu cari frasa yang menunjukkan komunikasi dua arah, empati beban mitra, dan orientasi tujuan bersama.",
          },
        ],
        commonPitfall:
          "Menyamakan Jejaring Kerja dengan kedekatan personal yang melanggar independensi (misalnya memakai koneksi kenalan di dinas lain untuk memotong jalur disposisi resmi). Jejaring kerja ASN wajib profesional dan akuntabel.",
      },
      {
        stepNumber: "04",
        title: "Profesionalisme & Dilema Target vs Integritas (Eliminasi Cepat 20 Detik)",
        explanation:
          "Aspek **Profesionalisme** menguji ketangguhanmu menuntaskan pekerjaan sesuai standar mutu dan tenggat, meskipun muncul gangguan tak terduga, perubahan prioritas dari atasan, kelelahan, atau benturan agenda pribadi.\n\nUntuk menyapu soal Profesionalisme dan tiga aspek sebelumnya dalam rata-rata `20-40 detik`, terapkan **Protokol Eliminasi 3 Lapis**:\n1. **Kunci Konteks Pertanyaan (5 detik)**: Baca kalimat penutup soal lebih dulu untuk melihat peranmu (petugas loket, ketua tim, staf baru) dan inti konfliknya.\n2. **Buang Opsi Cacat Instan (8 detik)**: Langsung coret opsi yang memuat kata atau sikap pasif (*membiarkan*, *menunda tanpa batas*), emosional (*memarahi*, *menyindir*), menyalahkan orang lain, atau menabrak `SOP`.\n3. **Adu 2 Opsi Teratas (7 detik)**: Pada dua opsi positif yang tersisa (`Skor 4` vs `Skor 5`), ajukan satu pertanyaan penentu: **opsi mana yang mengambil tanggung jawab langsung, menyelesaikan akar persoalan secara tuntas, dan tetap menjaga prosedur?**",
        formula:
          "Tugas Mendadak: Atur ulang prioritas + tuntaskan | Darurat Pribadi: Izin resmi + serah terima aman | Rekan Lalai: Ingatkan santun + bantu koreksi | Adu Skor 4 vs 5: Pilih proaktif-tuntas-taat SOP",
        examples: [
          {
            problem:
              "Lima belas menit menjelang jam pulang kantor, atasan meminta revisi laporan kinerja yang harus dikirim ke kementerian pukul 08.00 esok pagi, sementara kamu sudah berjanji makan malam santai bersama teman kuliah. Pilihan `Skor 5` adalah...",
            steps: [
              "Cek sifat urusan pribadi: makan malam santai bersifat non-darurat dan dapat dijadwal ulang.",
              "Coret opsi menolak revisi karena jam kerja hampir habis (`Skor 1-2`) dan opsi mengerjakan asal selesai tanpa cek data (`Skor 2`).",
              "Bandingkan dua opsi positif: lembur sendiri sambil menggerutu (`Skor 3-4`) vs menghubungi teman untuk menjadwal ulang dengan sopan, lalu fokus menuntaskan revisi laporan dengan teliti sesuai standar mutu (`Skor 5`).",
            ],
            answer:
              "`Menghubungi teman untuk menjadwal ulang janji secara sopan dan memprioritaskan penyelesaian revisi laporan secara teliti tepat waktu`",
            shortcutNote:
              "Bedakan agenda pribadi santai (kalah dari dinas mendesak) dengan keadaan darurat keluarga/medis (wajib izin resmi plus serah terima tugas).",
          },
          {
            problem:
              "Dalam penyusunan laporan tim, kamu menemukan satu rekan melewatkan verifikasi data penting sehingga berpotensi membuat kesimpulan laporan keliru padahal tenggat tinggal 3 jam. Apa tindakan `Skor 5`?",
            steps: [
              "Identifikasi dilema: tenggat ketat vs mutu laporan dan relasi tim.",
              "Diam saja karena bukan bagian tugasmu merusak hasil tim (`Skor 1`). Mempermalukan rekan di grup besar merusak iklim kerja (`Skor 2`).",
              "Tindakan `Skor 5`: segera menemui rekan secara langsung dan santun untuk menunjukkan temuan kekeliruan data, lalu menawarkan kolaborasi cepat memverifikasi bagian tersebut agar laporan tuntas akurat sebelum tenggat.",
            ],
            answer:
              "`Menghubungi rekan secara santun untuk menunjukkan data keliru dan bersama-sama memperbaikinya segera sebelum tenggat`",
          },
        ],
        commonPitfall:
          "Terlalu lama membaca ulang narasi latar belakang soal TKP yang panjang hingga 70 detik. Biasakan memindai siapa aktornya, apa konfliknya, lalu langsung mengeliminasi tiga opsi lemah dari bawah ke atas.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Awal (Membaca Semua Opsi dari Atas ke Bawah)",
      basic:
        "Membaca seluruh narasi panjang dan lima opsi kalimat demi kalimat tanpa kerangka, lalu memilih jawaban yang terasa paling sopan menurut kebiasaan sehari-hari. Risiko besar terjebak di `Skor 3` atau `Skor 4`.",
      standardLabel: "Cara Terstruktur (Identifikasi Aspek + Cek 4 Syarat)",
      standard:
        "Menentukan aspek TKP yang diuji (Pelayanan Publik, Sosial Budaya, Jejaring, atau Profesionalisme), lalu memverifikasi apakah opsi memenuhi unsur ramah, adil, solutif, dan sesuai `SOP`.",
      shortcutLabel: "Cara Kilat CAT 25 Detik (Eliminasi 3 Opsi -> Adu Skor 4 vs 5)",
      shortcut:
        "Baca kalimat terakhir soal untuk mengunci peran dan konflik -> coret seketika 3 opsi pasif/emosional/melanggar `SOP` -> adu 2 opsi teratas berdasarkan siapa yang langsung menuntaskan akar masalah secara mandiri dan proaktif.",
      analysis:
        "Pendekatan eliminasi dari bawah memotong beban membaca hampir separuh sekaligus mencegah bias 'terdengar sopan'. Konsistensi memilih solusi proaktif-taat-SOP mendorong skor TKP stabil di rentang `185-205`.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Identifikasi Inti Konflik & Cek Batas SOP",
        question: "Apakah skenario melibatkan permintaan menyimpang dari prosedur atau keadilan layanan?",
        branches: [
          {
            condition: "Ada tekanan melanggar aturan (menyelak antrean, gratifikasi, manipulasi data)",
            outcome: "Coret semua opsi yang berkompromi terhadap `SOP` meski alasannya kasihan atau cepat selesai.",
            rule: "`Skor 5` menolak secara santun dan tegas, lalu menawarkan jalur resmi yang sah.",
          },
          {
            condition: "Tidak ada pelanggaran aturan, fokus pada kendala layanan, tim, atau adaptasi budaya",
            outcome: "Lanjut ke Langkah 2 untuk membedakan tingkat keaktifan solusi.",
            rule: "Pastikan tidak ada sikap pasif, menyalahkan, atau menunda tanpa kepastian.",
          },
        ],
      },
      {
        step: "Langkah 2: Adu Dua Opsi Positif Teratas (Skor 4 vs Skor 5)",
        question: "Dari dua opsi yang sama-sama sopan dan sesuai aturan, mana yang memberi dampak tuntas?",
        branches: [
          {
            condition: "Opsi hanya menjelaskan aturan, mendengarkan saja, atau menyerahkan penuh ke orang lain",
            outcome: "Kategorikan sebagai `Skor 3` atau `Skor 4`.",
            rule: "Sopan saja belum cukup mencapai puncak skala TKP.",
          },
          {
            condition: "Opsi aktif memandu, menuntaskan akar masalah, atau menggerakkan kolaborasi terukur",
            outcome: "Kunci sebagai `Skor 5`.",
            rule: "Verifikasi sekali lagi bahwa tindakan masih dalam koridor kewenangan dan tidak merugikan pihak lain.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Empat aspek ini (Pelayanan Publik, Sosial Budaya, Jejaring Kerja, dan Profesionalisme) menyumbang sekitar `28-30 soal` dari total `45 soal` TKP SKD CPNS. Menguasai pembeda `Skor 5` vs `Skor 4` pada blok ini mengamankan fondasi utama menuju `PG TKP 166` dan peringkat teratas.",
      bumnApplication:
        "Pola respons proaktif, kolaboratif lintas unit, dan teguh pada standar layanan yang sama persis muncul dalam Situational Judgement Test (SJT) serta asesmen perilaku RBB BUMN, terutama pada pilar `Harmonis`, `Kolaboratif`, dan `Kompeten`.",
      lpdpScoringImpact:
        "Pada tahap wawancara substansi dan penilaian kepribadian LPDP, kerangka berpikir yang memadukan empati budaya, jejaring kolaboratif, dan integritas prosedural memperkuat bukti kepemimpinan serta kontribusi publik kandidat.",
    },
    questions: [
      {
        id: "m21-q1",
        difficulty: "Dasar",
        question:
          "Dalam SKD CPNS formasi umum dengan `45 soal` TKP dan `PG TKP 166`, manakah pernyataan paling tepat terkait strategi pengumpulan skor?",
        options: [
          "Memilih opsi `Skor 3` secara konsisten di seluruh soal sudah cukup aman melampaui `PG TKP 166`.",
          "Rata-rata skor minimal per soal adalah `3,69`, sehingga peserta wajib mendominasi opsi `Skor 4` dan `Skor 5` tanpa mengosongkan soal.",
          "Mengosongkan 5 soal yang sulit lebih aman daripada memilih jawaban cepat karena tidak mengurangi nilai.",
          "Opsi yang paling cepat memuaskan warga selalu mendapat `Skor 5` meskipun harus sedikit melewati `SOP`.",
        ],
        correctAnswer:
          "Rata-rata skor minimal per soal adalah `3,69`, sehingga peserta wajib mendominasi opsi `Skor 4` dan `Skor 5` tanpa mengosongkan soal.",
        ruleReference: "Anatomi Skala 1-5 & Ambang Batas PG TKP 166",
        explanation:
          "Perhitungan `166 ÷ 45 = 3,69`. Jika hanya meraih `Skor 3` di 45 soal, total skor hanya `135` (gugur PG). Soal kosong bernilai `0` (rugi minimal 1-5 poin), dan melanggar `SOP` justru menurunkan bobot ke `Skor 1-2`.",
      },
      {
        id: "m21-q2",
        difficulty: "Dasar",
        question:
          "Seorang pemohon layanan publik marah di depan loket karena pengajuan izinnya tertunda akibat dokumen lampiran belum memenuhi syarat. Respons yang mencerminkan `Skor 5` Pelayanan Publik adalah...",
        options: [
          "Langsung menyetujui permohonannya sementara agar antrean di belakangnya tidak ikut resah.",
          "Menjelaskan dengan nada tinggi bahwa kesalahan ada pada pemohon sendiri karena tidak membaca pengumuman.",
          "Mendengarkan keluhan dengan tenang, menjelaskan bagian dokumen yang kurang secara jelas, serta memandu langkah pemenuhan syarat sesuai `SOP` agar segera diproses.",
          "Meminta maaf dengan ramah lalu menyuruhnya menghubungi bagian informasi di lantai dasar tanpa menjelaskan kekurangannya.",
        ],
        correctAnswer:
          "Mendengarkan keluhan dengan tenang, menjelaskan bagian dokumen yang kurang secara jelas, serta memandu langkah pemenuhan syarat sesuai `SOP` agar segera diproses.",
        ruleReference: "Pola Skor 5 Pelayanan Publik: Empati + Solusi + Taat SOP",
        explanation:
          "Opsi ketiga menyatukan ketenangan menghadapi emosi, kejelasan informasi, dan pendampingan konkret tanpa melanggar syarat `SOP`. Opsi keempat hanya sopan-pasif (`Skor 3`), sedangkan opsi pertama melanggar prosedur.",
      },
      {
        id: "m21-q3",
        difficulty: "Menengah",
        question:
          "Kamu baru dimutasi ke unit pelayanan di daerah yang memiliki adat sopan santun dan tata bahasa pergaulan berbeda dari daerah asalmu. Tindakan terbaik pada aspek Sosial Budaya adalah...",
        options: [
          "Tetap memakai gaya komunikasi daerah asal karena seluruh ASN menggunakan standar bahasa nasional yang seragam.",
          "Membatasi interaksi hanya pada percakapan singkat terkait berkas agar tidak pernah menyinggung adat lokal.",
          "Aktif mempelajari norma sopan santun setempat dari rekan lokal dan menerapkannya dalam interaksi sehari-hari sambil menjaga profesionalisme layanan.",
          "Meminta pindah penempatan kembali ke daerah asal sebelum terjadi kesalahpahaman budaya.",
        ],
        correctAnswer:
          "Aktif mempelajari norma sopan santun setempat dari rekan lokal dan menerapkannya dalam interaksi sehari-hari sambil menjaga profesionalisme layanan.",
        ruleReference: "Pola Skor 5 Sosial Budaya: Adaptasi Inklusif Aktif",
        explanation:
          "Aspek Sosial Budaya menghargai inisiatif belajar dan berbaur secara santun tanpa mengorbankan standar profesionalisme. Menjaga jarak atau meminta pindah mencerminkan ketertutupan terhadap kemajemukan.",
      },
      {
        id: "m21-q4",
        difficulty: "Menengah",
        question:
          "Program lintas bidang di instansimu berjalan lambat karena dua unit kerja saling menunggu inisiatif dan merasa tugas koordinasi bukan tanggung jawab masing-masing. Respons `Skor 5` Jejaring Kerja adalah...",
        options: [
          "Fokus menyelesaikan bagian bidang sendiri saja agar tidak dianggap mencampuri kewenangan unit lain.",
          "Mengambil inisiatif mengundang perwakilan kedua unit untuk menyepakati alur kerja, pembagian peran yang jelas, dan jadwal evaluasi bersama.",
          "Mengirim surat teguran resmi kepada kepala unit mitra karena menghambat target bidangmu.",
          "Menunggu arahan tertulis dari pimpinan puncak baru mulai menjalin komunikasi antar-unit.",
        ],
        correctAnswer:
          "Mengambil inisiatif mengundang perwakilan kedua unit untuk menyepakati alur kerja, pembagian peran yang jelas, dan jadwal evaluasi bersama.",
        ruleReference: "Pola Skor 5 Jejaring Kerja: Inisiatif Sinergi Lintas Unit",
        explanation:
          "Jejaring Kerja tingkat tertinggi diukur dari keberanian membuka komunikasi konstruktif lintas sekat untuk menyepakati pembagian peran yang terukur, bukan menunggu pasif atau membangun konflik formal di awal.",
      },
      {
        id: "m21-q5",
        difficulty: "Lanjutan",
        question:
          "Saat kamu sedang menangani penyusunan dokumen penting yang jatuh tempo pukul 16.00, pihak rumah sakit mengabarkan bahwa orang tuamu mendadak masuk IGD dan membutuhkan pendampingan keluarga segera. Manakah langkah yang mencerminkan `Skor 5` Profesionalisme?",
        options: [
          "Langsung meninggalkan kantor tanpa memberi tahu siapa pun karena keselamatan keluarga adalah prioritas mutlak.",
          "Tetap bekerja hingga pukul 16.00 dan tidak mengangkat telepon rumah sakit demi menunjukkan loyalitas penuh pada kantor.",
          "Segera melapor dan meminta izin resmi kepada atasan, menyerahkan berkas progres beserta catatan detail kepada rekan yang ditunjuk agar tenggat tetap aman, lalu segera menuju rumah sakit.",
          "Membawa pulang dokumen rahasia kantor ke rumah sakit untuk dikerjakan sambil menunggu di ruang IGD tanpa izin atasan.",
        ],
        correctAnswer:
          "Segera melapor dan meminta izin resmi kepada atasan, menyerahkan berkas progres beserta catatan detail kepada rekan yang ditunjuk agar tenggat tetap aman, lalu segera menuju rumah sakit.",
        ruleReference: "Profesionalisme pada Dilema Darurat Keluarga vs Tenggat Dinas",
        explanation:
          "Untuk keadaan darurat medis keluarga inti, profesionalisme bukan berarti abai pada kemanusiaan, melainkan menjaga keberlangsungan tugas melalui izin resmi dan serah terima yang rapi sebelum meninggalkan tempat kerja.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m21-err1",
        flawLocation: "Memilih opsi ramah-pasif sebagai jawaban terbaik TKP",
        flawedWork:
          "Peserta memilih: 'Tersenyum ramah dan memberi tahu pemohon bahwa loket sedang penuh sehingga sebaiknya kembali minggu depan.'",
        correctedWork:
          "Pilih opsi: 'Menyambut ramah, menginformasikan perkiraan waktu tunggu secara transparan, serta membantu mengarahkan pemohon ke loket/kanal daring resmi yang masih tersedia.'",
        reason:
          "Keramahan tanpa solusi konkret hanya menempati `Skor 3`. `Skor 5` wajib menggabungkan sikap ramah dengan upaya aktif memecahkan hambatan warga sesuai prosedur.",
      },
      {
        id: "m21-err2",
        flawLocation: "Mengorbankan keadilan antrean demi meredam keributan",
        flawedWork:
          "Peserta memilih: 'Segera mendahulukan warga yang berteriak marah di ruang tunggu agar suasana pelayanan cepat tenang kembali.'",
        correctedWork:
          "Pilih opsi: 'Menenangkan warga di ruang konsultasi pengaduan, mendengarkan keluhannya dengan empati, lalu tetap memproses layanan sesuai urutan antrean yang adil.'",
        reason:
          "Mendahulukan pihak yang marah melanggar asas kesamaan hak pelayanan publik dan merugikan warga yang tertib mengantre.",
      },
    ],
  },

  {
    id: "mod-22-tkp-tik-antiradikalisme",
    moduleNumber: 22,
    phaseNumber: 6,
    phaseName: "Fase 6: TKP 1-5, AKHLAK BUMN & Strategi CAT",
    tone: "c-rose",
    title: "TKP Era Digital: SPBE, Keamanan Siber & Anti-Radikalisme",
    subtitle:
      "Protokol respons skenario hoaks SARA, deteksi dini intoleransi kerja, keamanan data UU PDP, verifikasi TTE, dan layanan digital inklusif.",
    levelBadge: "Fase 6 · Modul 22",
    estimatedMinutes: 18,
    linkedExerciseType: "TKP Anti-Radikalisme",
    tags: [
      "tkp",
      "anti-radikalisme",
      "tik",
      "spbe",
      "uu pdp",
      "keamanan siber",
      "hoaks sara",
    ],
    mentalModelIntro:
      "Dua aspek TKP paling modern di SKD CPNS adalah **Teknologi Informasi dan Komunikasi (TIK)** serta **Anti-Radikalisme**. Keduanya menyumbang sekitar sepertiga dari total `45 soal` TKP dan memiliki pola jebakan yang sangat spesifik: peserta yang terlalu pasif dianggap membiarkan ancaman, sedangkan peserta yang terlalu reaktif dianggap melanggar prosedur atau main hakim sendiri.\n\nDi sisi Anti-Radikalisme, penguji menilai kepekaanmu melakukan deteksi dini terhadap benih intoleransi, penyebaran hoaks bermuatan SARA, dan eksklusivisme di lingkungan kerja, lalu meresponsnya secara proporsional melalui verifikasi fakta, dialog santun, dan eskalasi jalur resmi. Sementara di sisi TIK, soal tidak menguji kemampuan pemrograman, melainkan budaya kerja digital ASN: mendukung implementasi `SPBE`, mendampingi rekan maupun warga rentan agar melek layanan digital, menjaga data pribadi sesuai `UU PDP`, serta mengamankan `TTE` dari penyalahgunaan.\n\nModul ini membekalimu dengan protokol empat lapis untuk menghadapi skenario radikalisme, hoaks SARA, transformasi `SPBE`, phishing, dan pelindungan data sehingga kamu selalu mendarat tepat di `Skor 5`.",
    goldenRules: [
      "Pada skenario Anti-Radikalisme, sesuaikan respons dengan tingkat ancaman: dialog santun dan edukasi untuk indikasi awal, lalu eskalasi berjenjang ke atasan/kanal resmi disertai bukti faktual bila ada indikasi nyata penyebaran paham radikal atau perekrutan.",
      "Hadapi hoaks SARA dengan urutan `Tahan -> Cek -> Klarifikasi -> Lapor`: jangan meneruskan pesan, verifikasi ke kanal resmi, beri klarifikasi data secara santun, dan laporkan jika pengirim terus memprovokasi.",
      "Dalam adaptasi `SPBE`, membantu rekan senior yang kesulitan aplikasi bukan berarti mengambil alih seluruh tugasnya (`Skor 3-4`), melainkan mendampingi bertahap hingga ia mampu mengoperasikan sistem secara mandiri (`Skor 5`).",
      "Patuhi prinsip keamanan siber dan `UU PDP` (`UU No. 27 Tahun 2022`): jangan pernah meminjamkan `passphrase` `TTE` atau akun `SSO`, lindungi data pribadi warga dari grup tidak resmi, dan segera laporkan insiden kebocoran data.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Peta Soal TKP Anti-Radikalisme: Deteksi Dini & Respons Proporsional",
        explanation:
          "Aspek **Anti-Radikalisme** mengukur kesetiaan ASN terhadap Pancasila, UUD NRI 1945, NKRI, dan `Bhinneka Tunggal Ika` melalui respons nyata atas bibit intoleransi maupun paham ekstrem di tempat kerja. Jebakan tersering adalah memilih sikap apatis (*bukan urusan saya* -> `Skor 1`) atau sebaliknya bertindak gegabah di luar kewenangan (*menggerebek sendiri / menyebarkan tuduhan tanpa bukti* -> `Skor 2`).\n\nGunakan matriks eskalasi proporsional berikut untuk memetakan `Skor 5` secara cepat:\n\n| Tingkat Skenario | Contoh Kasus di Soal CAT | Respons Proporsional (`Skor 5`) |\n| :--- | :--- | :--- |\n| `Level 1` (Indikasi Awal / Eksklusif) | Rekan enggan satu tim dengan pegawai berbeda agama/suku atau menolak hormat bendera saat upacara | Ajak dialog personal dengan santun, ingatkan kode etik netralitas dan kebersamaan ASN, tetap rangkul dalam kerja tim |\n| `Level 2` (Propaganda / Intoleransi Aktif) | Rekan menyebarkan pamflet atau pesan provokatif menolak dasar negara di lingkungan kantor | Hentikan sebaran secara tegas namun santun, dokumentasikan bukti objektif, dan laporkan ke atasan langsung atau unit kepatuhan |\n| `Level 3` (Perekrutan / Ancaman Kekerasan) | Terdeteksi pertemuan tertutup yang mengarah pada perekrutan jaringan radikal atau ajakan aksi kekerasan | Tidak melakukan penindakan sepihak yang membahayakan; segera eskalasi dengan bukti ke pimpinan/Inspektorat/kanal resmi aparat berwenang |",
        diagram: {
          kind: "tkp-digital-shield",
          title: "Protokol Respons TKP Anti-Radikalisme & Keamanan Digital",
          caption:
            "Empat lapis pertahanan ASN: Deteksi Dini, Verifikasi Fakta, Edukasi Persuasif, dan Eskalasi Resmi sesuai tingkat ancaman.",
        },
        formula:
          "Level 1 (Eksklusif): Dialog santun + ajak kolaborasi | Level 2 (Propaganda): Tegur santun + catat bukti + lapor | Level 3 (Perekrutan): Eskalasi resmi pimpinan/aparat | Zona Merah: Diam saja atau main hakim sendiri",
        contrastive: {
          incorrectApproach:
            "Membiarkan rekan sekantor yang terang-terangan menolak bekerja sama dengan rekan berbeda keyakinan dengan alasan kebebasan pribadi, atau langsung memviralkan wajahnya di media sosial.",
          correctApproach:
            "Mengajak rekan berdiskusi empat mata dengan kepala dingin mengenai tugas ASN melayani seluruh rakyat tanpa diskriminasi; jika sikap intoleran berlanjut hingga mengganggu tugas, melaporkannya berjenjang kepada atasan langsung.",
          reason:
            "Membiarkan intoleransi menumbuhkan eksklusivisme di birokrasi, sedangkan memviralkan tanpa jalur resmi justru memicu konflik sosial baru dan melanggar kode etik.",
        },
        examples: [
          {
            problem:
              "Seorang rekan kerja baru terlihat sering mengucilkan pegawai lain yang berbeda latar belakang agama dan mulai mengajak staf magang mengikuti forum tertutup yang merendahkan Pancasila. Langkah `Skor 5` adalah...",
            steps: [
              "Identifikasi tingkat ancaman: sudah melampaui salah paham ringan karena ada ajakan terstruktur merendahkan dasar negara (`Level 2-3`).",
              "Coret opsi diam saja (`Skor 1`) dan opsi melabrak di depan umum (`Skor 2`).",
              "Pilih opsi mengingatkan staf magang secara tenang agar berhati-hati dan tetap berpegang pada nilai kebangsaan, mendokumentasikan informasi faktual, serta segera melaporkannya melalui jalur resmi kepada atasan langsung atau unit pengawas internal.",
            ],
            answer:
              "`Melindungi staf magang secara persuasif, mencatat fakta objektif, dan melaporkan indikasi tersebut berjenjang ke atasan/unit pengawas resmi`",
            shortcutNote:
              "Perhatikan keseimbangan `Skor 5`: melindungi pihak rentan (staf magang/rekan) + laporan berjenjang berbasis fakta.",
          },
          {
            problem:
              "Di kantin kantor, seorang rekan melontarkan candaan yang merendahkan suku tertentu hingga membuat pegawai baru dari daerah tersebut terdiam tidak nyaman. Apa respons `Skor 5`?",
            steps: [
              "Identifikasi tingkat ancaman: intoleransi verbal tahap awal (`Level 1`).",
              "Ikut tertawa agar suasana cair bernilai `Skor 1`; diam saja membiarkan perundungan bernilai `Skor 2`.",
              "Respons `Skor 5`: mengalihkan dan meluruskan secara santun namun tegas bahwa kantor menghormati semua latar belakang suku, serta memastikan pegawai baru tersebut merasa diterima dalam lingkungan kerja.",
            ],
            answer:
              "`Meluruskan candaan secara santun dan tegas di tempat bahwa keberagaman wajib dihormati, serta merangkul pegawai baru agar tetap nyaman`",
          },
        ],
        commonPitfall:
          "Mengira semua soal Anti-Radikalisme harus dijawab 'langsung lapor polisi'. Jika kasusnya masih berupa salah paham atau candaan intoleran ringan, dialog edukatif dan pengingat etika lebih proporsional sebelum eskalasi formal.",
      },
      {
        stepNumber: "02",
        title: "Penanganan Hoaks SARA & Ujaran Kebencian di Lingkungan Kerja",
        explanation:
          "Ruang digital kantor (seperti grup pesan instan unit kerja atau forum alumni) menjadi jalur tercepat penyebaran hoaks bermuatan SARA dan ujaran kebencian yang dilarang dalam `UU ITE` (`UU No. 11 Tahun 2008` beserta perubahannya hingga `UU No. 1 Tahun 2024`).\n\nKetika sebuah pesan provokatif masuk ke grup kerja, hindari dua kutub salah: keluar grup secara emosional tanpa meluruskan (masalah tetap menyebar -> `Skor 2`) atau membalas dengan makian personal (`Skor 1-2`). Terapkan protokol `4 Langkah Cek-Redam-Edukasi-Lapor`:\n1. **Tahan Sebaran**: Jangan pernah meneruskan pesan yang belum terverifikasi meski dikirim oleh senior atau atasan.\n2. **Verifikasi Sumber Kredibel**: Cek ke portal resmi pemerintah, situs lembaga terkait, atau kanal cek fakta independen.\n3. **Klarifikasi Santun Berbasis Fakta**: Bagikan tautan klarifikasi resmi di grup yang sama dengan bahasa netral agar anggota lain tidak ikut tersulut.\n4. **Eskalasi jika Berulang**: Bila pengirim tetap memaksa menyebarkan provokasi SARA secara sadar, koordinasikan dengan admin grup atau pimpinan unit untuk penanganan sesuai disiplin ASN.",
        formula:
          "Langkah 1 (Tahan): Stop teruskan pesan mentah | Langkah 2 (Cek): Verifikasi ke kanal resmi | Langkah 3 (Edukasi): Balas data resmi secara santun | Langkah 4 (Lapor): Eskalasi admin/atasan bila berulang",
        contrastive: {
          incorrectApproach:
            "Langsung menghapus pesan dari ponsel sendiri dan diam saja saat melihat rekan membagikan hoaks SARA di grup kantor karena takut dianggap menggurui senior.",
          correctApproach:
            "Memeriksa kebenaran informasi lewat sumber resmi terlebih dahulu, lalu membagikan tautan klarifikasi secara sopan di grup agar tidak ada rekan lain yang meneruskan kabar bohong tersebut.",
          reason:
            "Diam membiarkan hoaks menyebar ke grup keluarga dan masyarakat luas. Klarifikasi sopan berbasis data memutus rantai disinformasi tanpa menciptakan permusuhan pribadi.",
        },
        examples: [
          {
            problem:
              "Seorang rekan senior membagikan tautan artikel provokatif bernada kebencian terhadap kelompok agama tertentu di grup pesan resmi bidangmu dan mengajak anggota menyebarkannya. Tindakan `Skor 5` adalah...",
            steps: [
              "Pastikan tidak meneruskan tautan dan tidak membalas dengan kata kasar.",
              "Verifikasi fakta melalui kanal resmi terkait.",
              "Sampaikan tanggapan sopan namun tegas di grup bahwa informasi tersebut tidak terverifikasi dan bertentangan dengan etika ASN serta semangat persatuan, sertakan rujukan fakta resmi, dan ingatkan agar grup difokuskan untuk koordinasi kerja.",
            ],
            answer:
              "`Memverifikasi fakta, menyampaikan klarifikasi santun berbasis data resmi di grup, serta mengingatkan etika netralitas dan larangan sebaran SARA`",
            shortcutNote:
              "Klarifikasi dilakukan di kanal yang sama tempat hoaks muncul agar seluruh pembaca awal turut menerima koreksi.",
          },
          {
            problem:
              "Setelah diingatkan dua kali secara sopan, seorang pegawai tetap rutin mengirim konten ujaran kebencian berbasis suku dan berita bohong ke grup dinas resmi. Apa langkah lanjutan yang bernilai `Skor 5`?",
            steps: [
              "Identifikasi eskalasi: edukasi persuasif sudah dilakukan namun pelanggaran tetap berulang secara sadar.",
              "Menyimpan tangkapan layar sebagai bukti objektif.",
              "Berkoordinasi dengan admin grup dan melaporkan perilaku tersebut secara berjenjang kepada atasan langsung untuk pembinaan sesuai peraturan disiplin ASN.",
            ],
            answer:
              "`Mendokumentasikan bukti pesan secara objektif lalu melaporkannya kepada admin grup dan atasan langsung untuk pembinaan resmi`",
          },
        ],
        commonPitfall:
          "Langsung membantah pesan di grup hanya berbekal emosi atau opini pribadi tanpa menyertakan verifikasi sumber kredibel. Kekuatan klarifikasi ASN selalu bertumpu pada fakta resmi.",
      },
      {
        stepNumber: "03",
        title: "Transformasi TIK, SPBE & Pendampingan Adaptasi Digital Rekan Kerja",
        explanation:
          "Sistem Pemerintahan Berbasis Elektronik (`SPBE`) yang diatur dalam `Perpres No. 95 Tahun 2018` mewajibkan instansi pemerintah beralih ke tata kelola dan layanan digital yang terpadu, efisien, serta transparan. Di soal TKP TIK, kemampuanmu diuji melalui dua skenario utama:\n\n1. **Adaptasi Internal (Rekan Senior Kesulitan Sistem Baru)**: Saat kantor meluncurkan aplikasi persuratan atau pelaporan baru, rekan yang lebih senior kerap kebingungan. Opsi jebakan terkuat (`Skor 3-4`) adalah *mengambil alih seluruh input data milik rekan tersebut*. Mengapa bukan `Skor 5`? Karena mengambil alih menciptakan ketergantungan permanen dan mengacaukan akuntabilitas akun. `Skor 5` adalah **mengajarkan langkah demi langkah dengan sabar, membuat panduan ringkas, lalu mendampingi rekan mempraktikkannya sendiri** hingga mandiri.\n2. **Layanan Eksternal Inklusif**: Digitalisasi `SPBE` tidak boleh menyingkirkan masyarakat yang belum memiliki ponsel pintar, lansia, atau warga di daerah terkendala sinyal. `Skor 5` selalu mempertahankan penggunaan sistem digital instansi sekaligus menyediakan **loket bantu/pendampingan pengisian oleh petugas** agar tidak ada warga yang kehilangan hak layanan.",
        formula:
          "Rekan Gaptek: Dampingi praktik sampai mandiri | Jebakan Tiket Skor 4: Ambil alih tugas rekan | Layanan SPBE: Digital terpadu + loket bantu inklusif | Sistem Baru: Pelajari proaktif + usulkan perbaikan",
        contrastive: {
          incorrectApproach:
            "Karena merasa lebih cepat, kamu mengambil alih dan mengerjakan seluruh input aplikasi `SPBE` milik rekan seniormu setiap bulan agar target unit cepat selesai.",
          correctApproach:
            "Meluangkan waktu membuat panduan singkat bergambar, memandu rekan senior mengoperasikan fitur inti secara langsung, dan mendampingi saat ia mencoba sendiri hingga lancar.",
          reason:
            "Mengambil alih pekerjaan rekan hanya menyelesaikan target hari ini tetapi gagal membangun kapabilitas tim. Pemberdayaan adalah standar tertinggi TKP TIK.",
        },
        examples: [
          {
            problem:
              "Instansimu mewajibkan pendaftaran layanan melalui aplikasi daring baru berbasis `SPBE`. Seorang warga lansia datang ke kantor karena tidak memiliki ponsel pintar dan kebingungan mendaftar. Respons `Skor 5` adalah...",
            steps: [
              "Cek dua prinsip yang harus berjalan beriringan: kepatuhan pencatatan digital `SPBE` dan inklusivitas layanan publik.",
              "Menolak warga karena tidak punya ponsel adalah diskriminasi akses (`Skor 1`). Mencatat di buku biasa tanpa memasukkan ke sistem merusak integrasi data (`Skor 2-3`).",
              "Respons `Skor 5`: menyambut warga dengan ramah, membantu menginputkan pendaftaran melalui perangkat loket bantu instansi atas persetujuan dan kehadiran warga tersebut, lalu memberikan bukti nomor antrean cetak.",
            ],
            answer:
              "`Membantu pendaftaran warga lansia melalui perangkat loket bantu resmi instansi agar tetap tercatat di SPBE tanpa menghambat hak layanannya`",
            shortcutNote:
              "Kata kunci layanan digital inklusif: `tetap masuk sistem SPBE` + `petugas aktif mendampingi warga rentan`.",
          },
          {
            problem:
              "Kantor menerapkan aplikasi pelaporan kinerja baru yang masih membingungkan banyak pegawai. Kamu termasuk yang paling cepat menguasainya. Apa inisiatif `Skor 5`?",
            steps: [
              "Menunggu diminta baru membantu bernilai `Skor 3`.",
              "Mengeluh bahwa aplikasi belum siap pakai bernilai `Skor 1-2`.",
              "Inisiatif `Skor 5`: menyusun panduan praktis alur penggunaan fitur utama, membagikannya atas persetujuan atasan, dan membuka sesi pendampingan singkat bagi rekan yang membutuhkan.",
            ],
            answer:
              "`Menyusun panduan ringkas langkah penggunaan atas izin atasan dan mengadakan sesi pendampingan praktik bagi rekan kerja`",
          },
        ],
        commonPitfall:
          "Mengira `Skor 5` TIK berarti memaksakan seluruh masyarakat memakai aplikasi pribadi tanpa kompromi. Transformasi digital pelayanan publik wajib inklusif dan ramah kelompok rentan.",
      },
      {
        stepNumber: "04",
        title: "Keamanan Siber, Phishing, Tanda Tangan Elektronik (TTE) & UU PDP",
        explanation:
          "Pemanfaatan TIK tidak boleh mengorbankan keamanan informasi. Soal TKP modern menguji tiga regulasi dan praktik keamanan digital yang wajib menjadi refleks setiap ASN:\n\n1. **Pelindungan Data Pribadi (`UU PDP` / `UU No. 27 Tahun 2022`)**: Data pribadi terbagi menjadi data umum (nama lengkap, jenis kelamin, kewarganegaraan, agama, status perkawinan) dan data spesifik (kesehatan, biometrik, genetika, catatan kejahatan, data anak, keuangan pribadi). ASN dilarang memotret `KTP`/`NIK` warga lalu mengirimnya ke grup non-resmi atau memberikan salinan data ke pihak tanpa dasar hukum sah. Jika terjadi kegagalan pelindungan data, pengendali data wajib menyampaikan pemberitahuan tertulis paling lambat `3 x 24 jam` (`Pasal 46 UU PDP`).\n2. **Keabsahan & Kerahasiaan `TTE`**: Tanda Tangan Elektronik tersertifikasi (di lingkungan pemerintahan umum diterbitkan melalui `BSrE BSSN` sesuai `PP No. 71 Tahun 2019`) berkekuatan hukum setara tanda tangan basah bila sertifikat elektroniknya terverifikasi, bukan sekadar tempelan gambar pindaian. `Passphrase`, `PIN`, dan kode `OTP` `TTE` melekat pada identitas hukum penanda tangan sehingga **haram dipinjamkan** kepada staf atau rekan.\n3. **Anti-Phishing & Rekayasa Sosial**: Selalu periksa keaslian domain resmi (`.go.id`), tolak tautan atau berkas `.apk` mencurigakan yang mengatasnamakan instansi/atasan, dan segera laporkan insiden siber ke tim IT/`CSIRT` instansi.",
        formula:
          "UU PDP (UU 27/2022): Lindungi data umum & spesifik | Notifikasi Insiden: Wajib tertulis maks 3 x 24 jam | TTE Tersertifikasi: Haram pinjamkan passphrase/OTP | Phishing / .apk: Jangan klik + lapor tim IT/CSIRT",
        contrastive: {
          incorrectApproach:
            "Saat sedang dinas luar kota dan ada surat mendesak, kamu mengirim `passphrase` `TTE` milikmu lewat pesan singkat kepada staf agar ia bisa menandatangani surat atas namamu.",
          correctApproach:
            "Menandatangani dokumen sendiri melalui aplikasi resmi terenkripsi di perangkat pribadimu setelah memverifikasi isi surat, atau memproses pendelegasian resmi melalui Pelaksana Harian (Plh) sesuai prosedur.",
          reason:
            "Meminjamkan `passphrase` `TTE` menghilangkan integritas pembuktian hukum dokumen negara dan membuka celah penyalahgunaan wewenang yang berujung sanksi berat.",
        },
        examples: [
          {
            problem:
              "Kamu menerima pesan dari nomor baru yang memakai foto profil kepala dinasmu, meminta segera mengirim rekap `NIK` dan nomor rekening seluruh pegawai dalam format Excel serta mengklik berkas lampiran `undangan_rapat.apk`. Apa langkah `Skor 5`?",
            steps: [
              "Deteksi dua tanda bahaya sekaligus: permintaan data pribadi spesifik/keuangan lewat jalur tidak resmi (`UU PDP`) dan berkas berbahaya `.apk` (indikasi *phishing/malware*).",
              "Jangan klik berkas dan jangan kirim data apa pun.",
              "Verifikasi langsung ke nomor resmi kepala dinas atau sekretariat melalui panggilan terpisah, laporkan percobaan penipuan ke tim IT/keamanan informasi instansi, dan bantu menginformasikan peringatan di grup internal agar rekan lain tidak tertipu.",
            ],
            answer:
              "`Tidak mengklik berkas maupun mengirim data, memverifikasi ke jalur resmi pimpinan, melapor ke tim IT, dan mengingatkan rekan kerja`",
            shortcutNote:
              "Pola `Skor 5` keamanan siber: Cegah (`stop`) -> Verifikasi jalur terpisah -> Lapor tim IT -> Edukasi tim.",
          },
          {
            problem:
              "Seorang kenalan dari perusahaan swasta memintamu mengirimkan daftar alamat dan nomor telepon pemohon layanan di kantormu untuk keperluan promosi produk mereka, dengan imbalan bingkisan. Sikap `Skor 5` adalah...",
            steps: [
              "Identifikasi pelanggaran ganda: pembocoran data pribadi warga tanpa dasar hukum (`UU PDP`) dan indikasi gratifikasi.",
              "Menolak permintaan secara tegas namun sopan, menjelaskan bahwa data warga dilindungi oleh ketentuan `UU PDP` dan kode etik instansi, serta memastikan akses basis data kantor tetap terkunci sesuai otorisasi.",
            ],
            answer:
              "`Menolak tegas secara sopan dengan menegaskan perlindungan data pribadi warga sesuai UU PDP serta menolak segala bentuk imbalan`",
          },
        ],
        commonPitfall:
          "Menganggap berbagi `passphrase` atau akun `SSO` dengan sesama rekan satu ruangan adalah bentuk kekompakan tim. Dalam keamanan informasi dan TKP TIK, kerahasiaan kredensial adalah tanggung jawab personal yang tidak boleh dinegosiasikan.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Awal (Mengandalkan Reaksi Emosional)",
      basic:
        "Langsung memilih sikap paling keras untuk soal radikalisme atau sikap paling 'membantu' dengan mengambil alih pekerjaan rekan pada soal TIK tanpa mengecek asas proporsionalitas dan keamanan.",
      standardLabel: "Cara Terstruktur (Cek Matriks Ancaman & Prinsip Regulasi)",
      standard:
        "Menentukan level insiden terlebih dahulu (indikasi awal vs pelanggaran aktif) dan mencocokkan opsi terhadap rujukan `SPBE`, `UU PDP`, `TTE`, dan etika klarifikasi hoaks.",
      shortcutLabel: "Cara Kilat CAT (Filter 3 Larangan Mutlak -> Kunci Skor 5)",
      shortcut:
        "Coret instan semua opsi yang (1) apatis/membiarkan, (2) main hakim sendiri/mempermalukan, atau (3) berbagi kredensial/data pribadi/mengambil alih penuh tugas rekan. Dari dua sisa teratas, pilih yang memberdayakan dan bereskalasi lewat jalur resmi.",
      analysis:
        "Tiga larangan mutlak tersebut langsung mengeliminasi `60-80%` opsi pengecoh pada soal TKP TIK dan Anti-Radikalisme sehingga akurasi meningkat tanpa menyita waktu baca.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Klasifikasikan Jenis Skenario Digital / Kebangsaan",
        question: "Apakah inti kasus menyangkut intoleransi/hoaks SARA atau tata kelola sistem digital/data?",
        branches: [
          {
            condition: "Intoleransi, paham eksklusif, atau hoaks SARA",
            outcome: "Terapkan skala respons proporsional: `Tahan -> Cek -> Dialog/Klarifikasi -> Eskalasi Resmi`.",
            rule: "Hindari sikap diam maupun tindakan main hakim sendiri di luar jalur organisasi.",
          },
          {
            condition: "Aplikasi `SPBE`, rekan gagap teknologi, `TTE`, phishing, atau data warga",
            outcome: "Lanjut ke Langkah 2 untuk mengecek keseimbangan pemberdayaan dan keamanan.",
            rule: "Pastikan tidak ada kebocoran data pribadi maupun peminjaman kredensial.",
          },
        ],
      },
      {
        step: "Langkah 2: Uji Prinsip Pemberdayaan vs Keamanan Informasi",
        question: "Apakah opsi menjaga keamanan data sekaligus mendorong kemandirian pengguna?",
        branches: [
          {
            condition: "Skenario adaptasi sistem `SPBE` oleh rekan atau warga rentan",
            outcome: "Pilih opsi pendampingan aktif agar rekan mandiri atau warga terbantu melalui loket resmi.",
            rule: "Jangan mengambil alih permanen tugas rekan dan jangan menolak warga yang belum punya gawai.",
          },
          {
            condition: "Skenario permintaan data, tautan mencurigakan, atau `passphrase` `TTE`",
            outcome: "Pilih opsi menolak tegas, verifikasi jalur terpisah, dan lapor ke tim IT/`CSIRT`.",
            rule: "Keamanan data (`UU PDP`) dan integritas `TTE` selalu menang di atas dalih kecepatan instan.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "TIK dan Anti-Radikalisme adalah dua aspek pembeda skor tertinggi pada `45 soal` TKP SKD CPNS (sekitar `15-17 soal`). Kesalahan konsep pada `TTE`, `UU PDP`, atau respons hoaks SARA sering menjatuhkan nilai dari `5` langsung ke `1` atau `2`.",
      bumnApplication:
        "Pada asesmen RBB BUMN, tema adaptasi teknologi dan keamanan siber menguji pilar `Adaptif` dan `Amanah` (kepatuhan `GCG` serta kerahasiaan data nasabah/korporasi), sedangkan tema keberagaman menguji pilar `Harmonis`.",
      lpdpScoringImpact:
        "Literasi digital, etika pelindungan data, dan sikap moderat kebangsaan menjadi indikator penting integritas calon penerima beasiswa negara saat menghadapi wawancara substansi LPDP.",
    },
    questions: [
      {
        id: "m22-q1",
        difficulty: "Dasar",
        question:
          "Saat grup pesan kerja kantormu menerima pesan berantai bernada provokasi SARA tentang kebijakan publik yang belum jelas sumbernya, urutan tindakan yang bernilai `Skor 5` adalah...",
        options: [
          "Segera meneruskan ke grup keluarga sambil menuliskan 'mohon cek kebenarannya ya' agar orang lain ikut waspada.",
          "Keluar dari grup kerja tersebut supaya tidak terlibat dalam perdebatan sensitif.",
          "Tidak meneruskan pesan, memverifikasi informasi melalui kanal resmi, lalu membagikan klarifikasi berbasis data secara santun di grup yang sama.",
          "Membalas dengan menyindir pengirim di depan seluruh anggota grup agar ia merasa jera.",
        ],
        correctAnswer:
          "Tidak meneruskan pesan, memverifikasi informasi melalui kanal resmi, lalu membagikan klarifikasi berbasis data secara santun di grup yang sama.",
        ruleReference: "Protokol Penanganan Hoaks SARA (Tahan-Cek-Klarifikasi)",
        explanation:
          "Meneruskan pesan dengan tambahan 'mohon cek' tetap memperluas sebaran hoaks. Memutus rantai sebaran, mengecek kanal resmi, lalu meluruskan dengan data secara santun di grup yang sama adalah standar `Skor 5`.",
      },
      {
        id: "m22-q2",
        difficulty: "Dasar",
        question:
          "Rekan seniormu kesulitan mengoperasikan aplikasi persuratan `SPBE` yang baru diterapkan sehingga pekerjaannya tertunda. Respons `Skor 5` pada aspek TIK adalah...",
        options: [
          "Mengambil alih seluruh pekerjaan input surat milik rekan tersebut setiap hari agar target unit tidak terhambat.",
          "Meminta rekan senior belajar sendiri dari buku panduan tebal karena setiap pegawai wajib mandiri.",
          "Meluangkan waktu mendampingi rekan senior mempraktikkan langkah utama aplikasi serta membuatkan catatan ringkas agar ia segera bisa bekerja mandiri.",
          "Melaporkan kepada atasan bahwa rekan senior menghambat transformasi digital dan perlu dimutasi.",
        ],
        correctAnswer:
          "Meluangkan waktu mendampingi rekan senior mempraktikkan langkah utama aplikasi serta membuatkan catatan ringkas agar ia segera bisa bekerja mandiri.",
        ruleReference: "Transformasi SPBE & Pemberdayaan Rekan Kerja",
        explanation:
          "Pendampingan praktik bertahap membangun kemandirian sekaligus menjaga akuntabilitas akun pribadi. Mengambil alih pekerjaan rekan justru menciptakan ketergantungan (`Skor 3-4`).",
      },
      {
        id: "m22-q3",
        difficulty: "Menengah",
        question:
          "Berdasarkan `UU PDP` (`UU No. 27 Tahun 2022`), apabila terjadi kegagalan pelindungan data pribadi (kebocoran data), batas waktu maksimal bagi pengendali data pribadi untuk menyampaikan pemberitahuan tertulis adalah...",
        options: [
          "Paling lambat `1 x 24 jam` sejak insiden terjadi.",
          "Paling lambat `3 x 24 jam` sejak diketahui terjadinya kegagalan pelindungan data.",
          "Paling lambat `7 hari kerja` setelah audit internal selesai dilakukan.",
          "Paling lambat `14 hari kalender` kepada subjek data saja tanpa perlu melapor ke lembaga terkait.",
        ],
        correctAnswer:
          "Paling lambat `3 x 24 jam` sejak diketahui terjadinya kegagalan pelindungan data.",
        ruleReference: "Pasal 46 UU No. 27 Tahun 2022 (UU PDP)",
        explanation:
          "Pasal 46 `UU PDP` mewajibkan pengendali data pribadi menyampaikan pemberitahuan secara tertulis paling lambat `3 x 24 jam` kepada subjek data pribadi dan lembaga penyelenggara pelindungan data pribadi.",
      },
      {
        id: "m22-q4",
        difficulty: "Menengah",
        question:
          "Kamu sedang menghadiri rapat koordinasi di luar kota ketika stafmu menghubungi dan meminta `passphrase` `TTE` milikmu agar ia bisa segera membubuhkan tanda tangan elektronik pada surat tugas yang mendesak. Sikap `Skor 5` adalah...",
        options: [
          "Memberikan `passphrase` lewat pesan yang langsung dihapus setelah dipakai demi kelancaran layanan.",
          "Menolak memberikan `passphrase` secara tegas, lalu memeriksa isi surat dan menandatanganinya sendiri melalui perangkat terotorisasi atau memproses delegasi resmi (Plh).",
          "Meminta staf menempelkan gambar tanda tangan basah hasil pindaian sebagai pengganti `TTE` sementara.",
          "Mematikan ponsel hingga rapat selesai agar tidak terganggu urusan administrasi kantor.",
        ],
        correctAnswer:
          "Menolak memberikan `passphrase` secara tegas, lalu memeriksa isi surat dan menandatanganinya sendiri melalui perangkat terotorisasi atau memproses delegasi resmi (Plh).",
        ruleReference: "Keamanan Kredensial TTE Tersertifikasi",
        explanation:
          "`Passphrase` `TTE` adalah kunci identitas hukum yang tidak boleh dipinjamkan dalam kondisi apa pun, dan tempelan gambar pindaian tidak memiliki keabsahan `TTE` tersertifikasi. Menandatangani sendiri secara aman atau memakai mekanisme Plh sah meraih `Skor 5`.",
      },
      {
        id: "m22-q5",
        difficulty: "Lanjutan",
        question:
          "Kamu mengetahui secara tidak sengaja bahwa seorang rekan di instansimu aktif menyebarkan materi yang mengajak menolak Pancasila dan mulai merekrut pegawai baru melalui pertemuan tertutup. Langkah paling tepat dan proporsional (`Skor 5`) adalah...",
        options: [
          "Menyebarkan identitas dan tangkapan layar percakapannya di media sosial agar masyarakat ikut mengawasi.",
          "Diam saja selama pekerjaan hariannya di kantor masih selesai tepat waktu.",
          "Mengumpulkan bukti objektif yang kamu ketahui, menjaga kerahasiaan pelaporan, lalu segera melaporkannya melalui jalur resmi kepada atasan langsung atau unit pengawas internal/aparat berwenang.",
          "Mengikuti pertemuan tertutup tersebut sendirian tanpa sepengetahuan atasan untuk melakukan investigasi pribadi.",
        ],
        correctAnswer:
          "Mengumpulkan bukti objektif yang kamu ketahui, menjaga kerahasiaan pelaporan, lalu segera melaporkannya melalui jalur resmi kepada atasan langsung atau unit pengawas internal/aparat berwenang.",
        ruleReference: "Eskalasi Level 3 TKP Anti-Radikalisme",
        explanation:
          "Pada indikasi nyata perekrutan dan penyebaran paham anti-Pancasila (`Level 3`), ASN wajib melaporkan melalui saluran resmi disertai fakta objektif tanpa main hakim sendiri, tanpa memviralkan liar, dan tanpa investigasi sepihak yang berisiko.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m22-err1",
        flawLocation: "Mengambil alih tugas rekan senior pada soal adaptasi SPBE",
        flawedWork:
          "Peserta memilih: 'Mengerjakan sendiri seluruh penginputan laporan aplikasi SPBE milik rekan senior setiap minggu agar laporan unit cepat beres.'",
        correctedWork:
          "Pilih opsi: 'Membimbing rekan senior mengoperasikan fitur utama aplikasi secara bertahap dengan panduan ringkas agar ia mampu menginput sendiri secara mandiri.'",
        reason:
          "Mengambil alih pekerjaan tidak menyelesaikan kesenjangan literasi digital dan berisiko melanggar prinsip akuntabilitas pengguna akun sistem.",
      },
      {
        id: "m22-err2",
        flawLocation: "Meminjamkan kredensial TTE atas nama kecepatan pelayanan",
        flawedWork:
          "Peserta memilih: 'Meminjamkan passphrase TTE kepada staf kepercayaan hanya untuk satu surat mendesak, lalu mengganti password setelahnya.'",
        correctedWork:
          "Pilih opsi: 'Menolak peminjaman passphrase TTE, lalu memverifikasi dan menandatangani surat secara langsung lewat perangkat resmi atau memakai mekanisme Plh.'",
        reason:
          "Kredensial `TTE` bersifat personal secara hukum; meminjamkannya meski sementara tetap merupakan pelanggaran keamanan informasi berat (`Skor 1`).",
      },
    ],
  },

  {
    id: "mod-23-bumn-akhlak",
    moduleNumber: 23,
    phaseNumber: 6,
    phaseName: "Fase 6: TKP 1-5, AKHLAK BUMN & Strategi CAT",
    tone: "c-rose",
    title: "Core Values AKHLAK BUMN & Dilema Korporasi",
    subtitle:
      "Memetakan 6 nilai inti AKHLAK beserta 18 panduan perilaku resmi Kementerian BUMN dan teknik memilih jawaban terbaik pada skenario RBB.",
    levelBadge: "Fase 6 · Modul 23",
    estimatedMinutes: 18,
    linkedExerciseType: "Core Values AKHLAK",
    tags: [
      "bumn",
      "akhlak",
      "amanah",
      "kompeten",
      "harmonis",
      "loyal",
      "adaptif",
      "kolaboratif",
      "rbb",
    ],
    mentalModelIntro:
      "Dalam Rekrutmen Bersama BUMN (RBB), tes `Core Values AKHLAK` bukan sekadar hafalan kepanjangan enam huruf. Surat Edaran Menteri BUMN `SE-7/MBU/07/2020` menetapkan **6 nilai inti** dan **18 panduan perilaku resmi** yang menjadi kompas budaya seluruh perusahaan pelat merah. Banyak peserta yang hafal akronimnya, tetapi keliru menebak saat soal menuntut pemetaan perilaku nyata ke nilai yang paling presisi.\n\nSumber kesalahan terbesar terjadi pada pasangan nilai yang sekilas mirip: `Amanah` vs `Loyal`, `Harmonis` vs `Kolaboratif`, serta `Kompeten` vs `Adaptif`. Selain itu, asesmen RBB modern juga menyertakan dilema tata kelola korporasi (`GCG`) dan pernyataan berulang untuk mengukur konsistensi profil perilaku serta `Learning Agility`.\n\nModul ini menyusun seluruh 18 panduan perilaku resmi ke dalam peta pembeda yang tajam, membedah cara menjawab dilema antara target bisnis dan etika korporasi, serta melatih disiplin konsistensi profil agar skor `AKHLAK` dan `Learning Agility` menembus ambang seleksi dengan nyaman.",
    goldenRules: [
      "Kuasai persis **6 nilai inti + 18 panduan perilaku resmi** `SE-7/MBU/07/2020`: setiap pilihan jawaban RBB nyaris selalu merupakan parafrasa langsung dari salah satu dari 18 panduan tersebut.",
      "Bedakan poros pasangan yang sering tertukar: `Amanah` (komitmen & etika diri) vs `Loyal` (nama baik & pengorbanan untuk institusi/negara); `Harmonis` (empati & iklim relasi) vs `Kolaboratif` (sinergi sumber daya untuk nilai tambah).",
      "Patuh pada pimpinan dalam nilai `Loyal` memiliki syarat mutlak: **sepanjang tidak bertentangan dengan hukum dan etika**. Menolak instruksi manipulatif dengan cara profesional adalah wujud `Amanah` sekaligus `Loyal` sejati.",
      "Pada pernyataan perilaku berulang (Tes AKHLAK & `Learning Agility`), jaga **konsistensi sikap** di seluruh nomor soal; jawaban yang berubah-ubah demi pencitraan justru menjatuhkan validitas profil.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Peta 6 Pilar AKHLAK & 18 Panduan Perilaku Resmi BUMN",
        explanation:
          "Kementerian BUMN melalui `SE-7/MBU/07/2020` tanggal 1 Juli 2020 menyeragamkan budaya kerja seluruh BUMN dalam enam nilai inti (`AKHLAK`) dengan masing-masing tiga panduan perilaku resmi (total `18 panduan perilaku`). Hafalkan **definisi inti** dan **kata kerja kunci** pada tabel resmi berikut:\n\n| Nilai Inti | Definisi Resmi | 3 Panduan Perilaku Resmi (`SE-7/MBU/07/2020`) |\n| :--- | :--- | :--- |\n| **Amanah** | Memegang teguh kepercayaan yang diberikan | 1. Memenuhi janji dan komitmen; 2. Bertanggung jawab atas tugas, keputusan, dan tindakan; 3. Berpegang teguh kepada nilai moral dan etika |\n| **Kompeten** | Terus belajar dan mengembangkan kapabilitas | 1. Meningkatkan kompetensi diri untuk menjawab tantangan yang selalu berubah; 2. Membantu orang lain belajar; 3. Menyelesaikan tugas dengan kualitas terbaik |\n| **Harmonis** | Saling peduli dan menghargai perbedaan | 1. Menghargai setiap orang apa pun latar belakangnya; 2. Suka menolong orang lain; 3. Membangun lingkungan kerja yang kondusif |\n| **Loyal** | Berdedikasi dan mengutamakan kepentingan Bangsa dan Negara | 1. Menjaga nama baik sesama karyawan, pimpinan, BUMN, dan Negara; 2. Rela berkorban untuk mencapai tujuan yang lebih besar; 3. Patuh kepada pimpinan sepanjang tidak bertentangan dengan hukum dan etika |\n| **Adaptif** | Terus berinovasi dan antusias menggerakkan/menghadapi perubahan | 1. Cepat menyesuaikan diri untuk menjadi lebih baik; 2. Terus-menerus melakukan perbaikan mengikuti perkembangan teknologi; 3. Bertindak proaktif |\n| **Kolaboratif** | Membangun kerja sama yang sinergis | 1. Memberi kesempatan kepada berbagai pihak untuk berkontribusi; 2. Terbuka dalam bekerja sama untuk menghasilkan nilai tambah; 3. Menggerakkan pemanfaatan berbagai sumber daya untuk tujuan bersama |",
        diagram: {
          kind: "akhlak-hex",
          title: "Peta 6 Pilar Core Values AKHLAK BUMN & Batas Pembedanya",
          caption:
            "Enam nilai inti resmi AKHLAK BUMN (SE-7/MBU/07/2020) lengkap dengan 18 panduan perilaku dan kata kunci pembedanya.",
        },
        formula:
          "Amanah & Loyal: Integritas janji vs dedikasi institusi | Kompeten & Adaptif: Mutu & belajar vs inovasi teknologi | Harmonis & Kolaboratif: Peduli relasi vs sinergi nilai tambah | Total Resmi: 6 Pilar & 18 Panduan Perilaku",
        examples: [
          {
            problem:
              "Setelah mengikuti pelatihan analisis data, Rina merangkum materi penting dan mengadakan sesi berbagi ilmu selama satu jam kepada rekan-rekan satu divisinya agar kinerja tim ikut meningkat. Panduan perilaku dan nilai inti manakah yang paling tepat?",
            steps: [
              "Cek inti tindakan: bukan sekadar membantu pekerjaan fisik (`Harmonis`), melainkan secara spesifik **membantu orang lain belajar** meningkatkan kapabilitas.",
              "Cocokkan dengan 18 panduan perilaku `SE-7/MBU/07/2020`: 'Membantu orang lain belajar' adalah Panduan Perilaku ke-2 dari nilai `Kompeten`.",
            ],
            answer: "`Kompeten` (Panduan Perilaku: Membantu orang lain belajar)",
            shortcutNote:
              "Banyak peserta mengira berbagi ilmu masuk `Kolaboratif` atau `Harmonis`. Ingat frasa resmi `Kompeten` poin 2: 'Membantu orang lain belajar'.",
          },
          {
            problem:
              "Sebuah cabang BUMN membuka peluang integrasi sistem pembayaran bersama koperasi daerah dan UMKM lokal agar layanan lebih efisien serta menguntungkan kedua belah pihak. Nilai inti yang paling dominan adalah...",
            steps: [
              "Identifikasi kata kunci perilaku: membuka kesempatan berbagai pihak berkontribusi + kerja sama menghasilkan nilai tambah + memanfaatkan sumber daya untuk tujuan bersama.",
              "Ketiga indikator tersebut merujuk langsung pada tiga panduan perilaku resmi nilai `Kolaboratif`.",
            ],
            answer: "`Kolaboratif` (Membangun kerja sama yang sinergis)",
          },
        ],
        commonPitfall:
          "Menebak nilai AKHLAK secara kira-kira berdasarkan makna bahasa populer tanpa menghafal pembagian 18 panduan perilaku resmi. Misalnya, 'membantu rekan belajar' adalah `Kompeten`, sedangkan 'suka menolong orang lain' secara umum adalah `Harmonis`.",
      },
      {
        stepNumber: "02",
        title: "Membedakan Pasangan Nilai yang Sering Tertukar (Amanah vs Loyal, Harmonis vs Kolaboratif)",
        explanation:
          "Soal RBB BUMN yang bernilai tinggi sengaja menyusun skenario abu-abu di batas dua pilar berdekatan. Kunci akurasi adalah melihat **objek dan tujuan utama tindakan** dalam narasi soal:\n\n- **`Amanah` vs `Loyal`**:\n  - Pilih `Amanah` jika poros soal adalah **tanggung jawab pribadi atas amanat tugas, menepati komitmen/janji, dan kejujuran moral/etika** (contoh: mengakui kesalahan hitung dalam laporan sendiri dan segera memperbaikinya, menolak suap pribadi).\n  - Pilih `Loyal` jika poros soal adalah **melindungi reputasi/nama baik perusahaan/BUMN/negara, berkorban demi kepentingan organisasi lebih besar, atau patuh pada arahan sah pimpinan** (contoh: menjaga kerahasiaan strategi bisnis dari kompetitor, rela lembur saat gangguan nasional demi menjaga nama baik layanan BUMN).\n- **`Harmonis` vs `Kolaboratif`**:\n  - Pilih `Harmonis` jika poros soal adalah **suasana kerja kondusif, empati, menolong sesama, dan menghargai perbedaan latar belakang**.\n  - Pilih `Kolaboratif` jika poros soal adalah **sinergi terstruktur lintas unit/mitra yang menyatukan sumber daya untuk menciptakan nilai tambah dan target bersama**.\n- **`Kompeten` vs `Adaptif`**:\n  - Pilih `Kompeten` jika porosnya **kualitas kerja terbaik, peningkatan keahlian, atau mentoring belajar**.\n  - Pilih `Adaptif` jika porosnya **kecepatan merespons perubahan, proaktif berinovasi, atau perbaikan proses mengikuti teknologi baru**.",
        formula:
          "Amanah vs Loyal: Tanggung jawab diri vs nama baik BUMN | Harmonis vs Kolaboratif: Suasana relasi vs sinergi nilai tambah | Kompeten vs Adaptif: Kualitas & belajar vs inovasi perubahan | Cek Kunci: Fokus pada tujuan utama tindakan",
        contrastive: {
          incorrectApproach:
            "Mengklasifikasikan tindakan 'melibatkan tim pemasaran, TI, dan mitra logistik untuk merancang fitur pengiriman baru' sebagai `Harmonis` hanya karena mereka bekerja dengan rukun.",
          correctApproach:
            "Mengklasifikasikannya sebagai `Kolaboratif`, karena tujuan utamanya adalah memadukan sumber daya lintas pihak untuk menghasilkan nilai tambah produk.",
          reason:
            "`Harmonis` berfokus pada kedamaian relasi dan rasa saling menghargai; `Kolaboratif` berfokus pada sinergi sumber daya untuk output atau nilai tambah bersama.",
        },
        examples: [
          {
            problem:
              "Bandingkan dua skenario: (1) Dimas tidak menyebarkan keluhan internal perusahaan ke media sosial dan memilih menyampaikannya lewat forum resmi demi menjaga reputasi BUMN; (2) Dimas menolak mengubah tanggal penerimaan barang pada berita acara agar tetap sesuai fakta lapangan. Petakan nilai masing-masing!",
            steps: [
              "Skenario (1) berporos pada menjaga nama baik sesama karyawan, pimpinan, dan BUMN -> Panduan Perilaku ke-1 `Loyal`.",
              "Skenario (2) berporos pada tanggung jawab atas tindakan serta keteguhan pada nilai moral dan etika kejujuran -> Panduan Perilaku ke-2 dan ke-3 `Amanah`.",
            ],
            answer: "`Skenario (1) = Loyal`, `Skenario (2) = Amanah`",
            shortcutNote:
              "Tanya cepat: 'Apakah fokusnya reputasi/pengorbanan untuk institusi (`Loyal`) atau integritas/janji tugas pribadi (`Amanah`)?'",
          },
          {
            problem:
              "Ketika regulasi industri berubah mendadak, Nadia langsung mengusulkan alur verifikasi digital baru berbasis otomasi sebelum diminta atasannya agar layanan cabang tetap cepat. Apakah ini lebih tepat `Kompeten` atau `Adaptif`?",
            steps: [
              "Identifikasi pemicu: perubahan regulasi mendadak.",
              "Identifikasi perilaku: bertindak proaktif + melakukan perbaikan mengikuti perkembangan teknologi.",
              "Kedua frasa tersebut adalah Panduan Perilaku ke-2 dan ke-3 dari `Adaptif`.",
            ],
            answer: "`Adaptif` (Proaktif berinovasi menghadapi perubahan)",
          },
        ],
        commonPitfall:
          "Terkecoh satu kata permukaan tanpa membaca tujuan kalimat. Kata 'membantu' bisa masuk `Harmonis` (menolong rekan yang kesulitan umum), `Kompeten` (membantu orang lain belajar), atau `Kolaboratif` (sinergi antar-unit mencapai nilai tambah).",
      },
      {
        stepNumber: "03",
        title: "Menjawab Dilema Korporasi: Target Bisnis, Inovasi Adaptif & Tata Kelola",
        explanation:
          "Di dunia BUMN, pegawai berdiri di persimpangan dua mandat besar: menjadi **korporasi berdaya saing tinggi** (target KPI, efisiensi, inovasi) sekaligus menjunjung **Good Corporate Governance (`GCG`)** serta kepentingan publik. Soal skenario RBB gemar mempertemukan kedua sisi ini dalam bentuk dilema tajam.\n\nPegang tiga prinsip emas pemecahan dilema korporasi:\n1. **Kepatuhan `GCG` Mengalahkan Jalan Pintas KPI**: Target omzet atau percepatan proyek tidak pernah membenarkan manipulasi laporan, pengabaian keselamatan kerja (`K3`), atau penerimaan gratifikasi vendor.\n2. **Batas Kepatuhan pada Atasan**: Panduan Perilaku ke-3 `Loyal` secara tegas menulis *'Patuh kepada pimpinan sepanjang tidak bertentangan dengan hukum dan etika.'* Jika atasan memberi perintah yang melanggar aturan, jawaban terbaik adalah **menolak secara profesional dengan menyajikan risiko hukum/reputasi dan menawarkan alternatif solusi sah** (bukan tunduk buta, dan bukan membangkang kasar).\n3. **Inovasi Terukur, Bukan Melanggar Kontrol**: Nilai `Adaptif` mendorong terobosan proses, namun tetap melalui uji coba terkendali, koordinasi pemangku kepentingan, dan manajemen risiko.",
        formula:
          "Target vs GCG: Pilih kepatuhan + cari jalur sah | Perintah Menyimpang: Tolak profesional + tawarkan opsi sah | Gratifikasi Vendor: Tolak tegas + lapor unit kepatuhan | Inovasi Cepat: Uji terukur + jaga standar risiko",
        contrastive: {
          incorrectApproach:
            "Mematuhi permintaan atasan untuk memindahkan pencatatan biaya proyek ke kuartal berikutnya secara fiktif agar laporan kinerja unit tampak mencapai target, dengan alasan menerapkan nilai `Loyal`.",
          correctApproach:
            "Menyampaikan secara santun dan berbasis data kepada atasan bahwa manipulasi pencatatan melanggar prinsip akuntansi serta `GCG`, lalu mengusulkan percepatan efisiensi operasional yang sah untuk memperbaiki kinerja kuartal berjalan.",
          reason:
            "Kepatuhan buta terhadap perintah ilegal bukan `Loyal`, melainkan pelanggaran serius atas `Amanah` dan batas kepatuhan resmi nilai `Loyal` itu sendiri.",
        },
        examples: [
          {
            problem:
              "Setelah proyek pengadaan selesai tepat waktu, pihak vendor mengirimkan parsel mewah ke alamat rumahmu sebagai 'tanda terima kasih'. Apa respons korporasi berbasis `AKHLAK` dan `GCG`?",
            steps: [
              "Identifikasi risiko: benturan kepentingan dan gratifikasi yang berhubungan dengan jabatan.",
              "Menerima lalu menyumbangkannya diam-diam tanpa melapor tetap keliru secara tata kelola.",
              "Respons terbaik: menolak atau mengembalikan pemberian tersebut secara sopan dengan menjelaskan kebijakan anti-gratifikasi perusahaan, serta mencatat/melaporkannya melalui unit kepatuhan (`GCG`/WBS) sesuai aturan BUMN.",
            ],
            answer:
              "`Menolak/mengembalikan secara sopan sesuai kebijakan anti-gratifikasi dan melaporkannya ke unit kepatuhan perusahaan`",
            shortcutNote:
              "Prinsip `Amanah` + `GCG`: tolak hadiah terkait jabatan, jaga hubungan bisnis tetap objektif, dan patuhi mekanisme pelaporan internal.",
          },
          {
            problem:
              "Tim pemasaran mendesak peluncuran fitur aplikasi baru malam ini demi mengejar target bulanan, padahal hasil uji keamanan datamu menunjukkan celah kebocoran informasi pelanggan. Sikap terbaik adalah...",
            steps: [
              "Timbang dampak: keterlambatan peluncuran beberapa hari vs kebocoran data pelanggan yang melanggar `UU PDP` dan merusak reputasi BUMN (`Loyal` + `Amanah`).",
              "Sikap terbaik: merekomendasikan penundaan peluncuran secara objektif dengan bukti celah keamanan, sekaligus mengajak tim teknis dan pemasaran berkolaborasi menambal celah tercepat agar fitur rilis aman.",
            ],
            answer:
              "`Menunda rilis berdasarkan bukti risiko keamanan data dan langsung berkolaborasi mempercepat perbaikan celah sebelum peluncuran`",
          },
        ],
        commonPitfall:
          "Mengira jawaban paling 'berorientasi hasil bisnis' selalu menang di tes BUMN. Bila opsi tersebut mengorbankan integritas laporan, keselamatan kerja (`K3`), atau kepatuhan `GCG`, opsi tersebut adalah jebakan.",
      },
      {
        stepNumber: "04",
        title: "Konsistensi Profil Jawaban pada Tes AKHLAK & Learning Agility RBB BUMN",
        explanation:
          "Selain soal skenario pilihan ganda, asesmen RBB BUMN menguji pernyataan sikap (skala persetujuan atau pilihan berpasangan) pada Tes `AKHLAK` dan **`Learning Agility`**. Alat ukur psikometrik ini dirancang dengan **item cermin** (pernyataan yang sama diulang dengan kalimat berbeda, termasuk kalimat negatif/terbalik) untuk mendeteksi dua hal:\n- **Inkonsistensi Profil**: Jika di nomor 12 kamu menjawab 'Sangat Setuju' senang menerima kritik rekan, tetapi di nomor 68 menjawab 'Sangat Setuju' merasa terganggu saat pekerjaan dikoreksi, skor validitas profilmu langsung merosot.\n- **Pencitraan Tidak Realistis (*Faking Good*)**: Memilih klaim ekstrem sempurna pada pernyataan yang secara manusiawi mustahil (misalnya 'Saya tidak pernah sekali pun merasa kesal sepanjang hidup') menjadi penanda manipulasi jawaban.\n\nPada subtes **`Learning Agility`**, pahami lima dimensi perilaku kandidat unggul:\n1. **Mental Agility**: Rasa ingin tahu tinggi, nyaman membedah masalah kompleks dari banyak sudut pandang.\n2. **People Agility**: Terbuka bekerja dengan karakter beragam dan cepat membaca dinamika tim.\n3. **Change Agility**: Antusias menguji pendekatan baru tanpa takut keluar dari zona nyaman.\n4. **Results Agility**: Tetap fokus menghasilkan kinerja terbaik dalam situasi penuh ketidakpastian.\n5. **Self-Awareness**: Objektif mengenali kekuatan serta titik lemah diri, dan aktif meminta umpan balik untuk bertumbuh.",
        formula:
          "Item Cermin: Jaga konsistensi sikap positif & terbalik | Mental & Change Agility: Kritis + terbuka eksperimen baru | People & Results Agility: Luwes berkolaborasi + tahan ambigu | Self-Awareness: Cari umpan balik + refleksi jujur",
        examples: [
          {
            problem:
              "Perhatikan sepasang item cermin: Pernyataan A (no. 14): 'Saya terbuka mendengarkan masukan ketika metode kerja saya dinilai kurang efisien.' Pernyataan B (no. 71): 'Saya lebih memilih mempertahankan cara kerja lama yang sudah saya kuasai daripada mencoba saran baru dari rekan.' Bagaimana pola jawaban yang konsisten dan menunjukkan `Learning Agility` tinggi?",
            steps: [
              "Identifikasi arah kedua pernyataan: Pernyataan A bersifat positif (terbuka pada masukan), sedangkan Pernyataan B bersifat terbalik/negatif (kaku pada cara lama).",
              "Agar profil konsisten dan mencerminkan `Change Agility` serta `Self-Awareness` tinggi, pilih persetujuan tinggi pada Pernyataan A dan ketidaksetujuan pada Pernyataan B.",
            ],
            answer: "`Setuju/Sangat Setuju pada A` dan `Tidak Setuju/Sangat Tidak Setuju pada B`",
            shortcutNote:
              "Selalu baca apakah pernyataan mengandung negasi atau preferensi kaku ('lebih suka diam', 'enggan berubah') sebelum mengklik skala persetujuan.",
          },
          {
            problem:
              "Inisiatif perbaikan proses yang kamu usulkan gagal mencapai target pada uji coba bulan pertama. Respons manakah yang menunjukkan `Learning Agility` paling tinggi?",
            steps: [
              "Menyalahkan tim lain atau langsung menyerah kembali ke cara lama menunjukkan agility rendah.",
              "Memaksakan metode yang sama tanpa evaluasi juga bukan `Mental Agility`.",
              "Respons terbaik: mengumpulkan data faktor penyebab kegagalan uji coba, meminta masukan jujur dari pengguna di lapangan, lalu menyempurnakan rancangan pada iterasi berikutnya.",
            ],
            answer:
              "`Mengevaluasi akar kegagalan berbasis data, meminta umpan balik pengguna lapangan, dan menyempurnakan rancangan uji coba berikutnya`",
          },
        ],
        commonPitfall:
          "Menjawab terlalu cepat dengan pola klik satu kolom yang sama (misal semua 'Sangat Setuju') tanpa menyadari ada pernyataan terbalik (*reverse item*). Satu blok klik seragam langsung terbaca inkonsisten oleh sistem skoring.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Awal (Menebak Berdasarkan Akronim Saja)",
      basic:
        "Hanya mengingat enam kata A-K-H-L-A-K tanpa memahami 18 panduan perilaku resmi, sehingga sering tertukar saat menghadapi soal batas `Amanah` vs `Loyal` atau `Harmonis` vs `Kolaboratif`.",
      standardLabel: "Cara Terstruktur (Cocokkan Kata Kerja ke 18 Panduan Resmi)",
      standard:
        "Memindai kata kerja inti dalam skenario lalu mencocokkannya langsung dengan satu dari 18 panduan perilaku resmi `SE-7/MBU/07/2020` serta prinsip `GCG`.",
      shortcutLabel: "Cara Kilat RBB (Pindai Poros Tujuan + Cek Item Terbalik)",
      shortcut:
        "Tentukan poros utama tindakan dalam 5 detik (`etika diri -> Amanah`, `nama baik/negara -> Loyal`, `belajar/mutu -> Kompeten`, `inovasi/ubah -> Adaptif`, `empati/kondusif -> Harmonis`, `sinergi nilai tambah -> Kolaboratif`), dan selalu tandai kata negasi pada item cermin.",
      analysis:
        "Menguasai 18 panduan perilaku resmi plus filter batas pasangan menghilangkan keraguan di soal abu-abu RBB, sementara kewaspadaan terhadap item cermin menjaga konsistensi profil psikometrik tetap tinggi.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Identifikasi Jenis Soal RBB (Pemetaan Nilai vs Dilema/Sikap)",
        question: "Apakah soal meminta mengidentifikasi salah satu pilar AKHLAK atau memilih tindakan/skala sikap?",
        branches: [
          {
            condition: "Soal meminta menebak nama nilai inti dari suatu perilaku",
            outcome: "Cocokkan kata kerja tindakan ke 18 panduan perilaku resmi `SE-7/MBU/07/2020`.",
            rule: "Cek ketat pasangan rawan tertukar: `Amanah/Loyal`, `Harmonis/Kolaboratif`, dan `Kompeten/Adaptif`.",
          },
          {
            condition: "Soal berupa dilema korporasi atau skala pernyataan sikap `AKHLAK` / `Learning Agility`",
            outcome: "Lanjut ke Langkah 2 untuk menguji keselarasan `GCG` dan konsistensi profil.",
            rule: "Tolak jalan pintas yang melanggar etika/hukum dan periksa apakah item bersifat terbalik.",
          },
        ],
      },
      {
        step: "Langkah 2: Uji Batas GCG & Arah Item Cermin",
        question: "Apakah opsi menyentuh kepatuhan etika korporasi atau pernyataan berulang?",
        branches: [
          {
            condition: "Ada benturan target bisnis/perintah atasan dengan hukum, data, atau `GCG`",
            outcome: "Pilih opsi yang menegakkan integritas secara profesional sambil menawarkan alternatif sah.",
            rule: "Ingat syarat resmi nilai `Loyal`: patuh pimpinan sepanjang tidak bertentangan dengan hukum dan etika.",
          },
          {
            condition: "Item pernyataan sikap berulang (`AKHLAK` / `Learning Agility`)",
            outcome: "Pastikan pilihan konsisten dengan profil terbuka pada belajar, kolaboratif, dan reflektif.",
            rule: "Jangan asal klik ekstrem pada pernyataan terbalik atau klaim kesempurnaan tidak realistis.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Nilai `AKHLAK` BUMN memiliki irisan sangat erat dengan Core Values ASN `BerAKHLAK` (`Berorientasi Pelayanan`, `Akuntabel`, `Kompeten`, `Harmonis`, `Loyal`, `Adaptif`, `Kolaboratif`), sehingga penguasaan modul ini turut mempertajam insting TKP CPNS.",
      bumnApplication:
        "Subtes `Core Values AKHLAK` dan `Learning Agility` merupakan gerbang kelulusan wajib di Tes Online Tahap 1 dan Tahap 2 RBB BUMN. Penguasaan 18 panduan perilaku resmi dan konsistensi jawaban menentukan lolos tidaknya ambang batas psikometrik.",
      lpdpScoringImpact:
        "Dimensi `Learning Agility` (terbuka terhadap kritik, reflektif atas kegagalan, dan adaptif pada perubahan) menjadi indikator kuat kematangan studi pascasarjana di mata pewawancara LPDP.",
    },
    questions: [
      {
        id: "m23-q1",
        difficulty: "Dasar",
        question:
          "Menurut `SE-7/MBU/07/2020` Kementerian BUMN, perilaku 'membantu orang lain belajar' termasuk panduan perilaku resmi dari nilai inti...",
        options: ["Harmonis", "Kolaboratif", "Kompeten", "Adaptif"],
        correctAnswer: "Kompeten",
        ruleReference: "18 Panduan Perilaku Resmi AKHLAK BUMN (Kompeten Poin 2)",
        explanation:
          "Nilai `Kompeten` memiliki 3 panduan perilaku resmi: (1) meningkatkan kompetensi diri untuk menjawab tantangan yang selalu berubah, (2) membantu orang lain belajar, dan (3) menyelesaikan tugas dengan kualitas terbaik.",
      },
      {
        id: "m23-q2",
        difficulty: "Dasar",
        question:
          "Manakah pernyataan yang paling akurat membedakan nilai `Harmonis` dan `Kolaboratif` dalam kerangka `AKHLAK` BUMN?",
        options: [
          "`Harmonis` berlaku hanya untuk hubungan dengan atasan, sedangkan `Kolaboratif` khusus untuk mitra eksternal.",
          "`Harmonis` berfokus pada saling peduli, menghargai perbedaan, dan suasana kerja kondusif; `Kolaboratif` berfokus pada sinergi kontribusi serta sumber daya untuk nilai tambah bersama.",
          "`Harmonis` mengutamakan kecepatan teknologi, sedangkan `Kolaboratif` mengutamakan kepatuhan pada pimpinan.",
          "Keduanya bermakna sama persis sehingga selalu bisa dipertukarkan pada seluruh skenario RBB.",
        ],
        correctAnswer:
          "`Harmonis` berfokus pada saling peduli, menghargai perbedaan, dan suasana kerja kondusif; `Kolaboratif` berfokus pada sinergi kontribusi serta sumber daya untuk nilai tambah bersama.",
        ruleReference: "Batas Pembeda Harmonis vs Kolaboratif",
        explanation:
          "`Harmonis` bertumpu pada empati, penghargaan keberagaman, dan iklim kondusif. `Kolaboratif` bertumpu pada membuka kontribusi lintas pihak dan menggerakkan sumber daya bersama untuk menciptakan nilai tambah.",
      },
      {
        id: "m23-q3",
        difficulty: "Menengah",
        question:
          "Seorang pegawai BUMN menolak keras menandatangani laporan realisasi anggaran yang telah digelembungkan atas perintah manajernya, lalu menyampaikan analisis risiko hukum secara santun dan menawarkan opsi pelaporan sesuai fakta. Tindakan tersebut paling tepat mencerminkan...",
        options: [
          "Sikap tidak `Loyal` karena berani membantah perintah langsung pimpinan.",
          "Penerapan nilai `Amanah` sekaligus `Loyal` sejati karena kepatuhan kepada pimpinan dibatasi sepanjang tidak bertentangan dengan hukum dan etika.",
          "Hanya nilai `Adaptif` karena berani membuat cara pelaporan berbeda.",
          "Pelanggaran nilai `Harmonis` karena menimbulkan perbedaan pendapat dengan atasan.",
        ],
        correctAnswer:
          "Penerapan nilai `Amanah` sekaligus `Loyal` sejati karena kepatuhan kepada pimpinan dibatasi sepanjang tidak bertentangan dengan hukum dan etika.",
        ruleReference: "Batas Kepatuhan Nilai Loyal & Integritas Amanah (GCG)",
        explanation:
          "Panduan perilaku ke-3 `Loyal` secara eksplisit menegaskan: 'Patuh kepada pimpinan sepanjang tidak bertentangan dengan hukum dan etika.' Melindungi perusahaan dari manipulasi adalah wujud `Amanah` sekaligus menjaga nama baik BUMN (`Loyal`).",
      },
      {
        id: "m23-q4",
        difficulty: "Menengah",
        question:
          "Ketika sistem layanan cabang mulai tertinggal dari kebutuhan pelanggan digital, Dita tanpa menunggu perintah langsung merancang purwarupa alur pemrosesan otomatis dan mengajukannya untuk uji coba terbatas. Nilai inti `AKHLAK` yang paling menonjol adalah...",
        options: ["Adaptif", "Loyal", "Harmonis", "Amanah"],
        correctAnswer: "Adaptif",
        ruleReference: "Panduan Perilaku Adaptif (Proaktif & Perbaikan Teknologi)",
        explanation:
          "Bertindak proaktif serta terus-menerus melakukan perbaikan mengikuti perkembangan teknologi merupakan panduan perilaku langsung dari nilai `Adaptif`.",
      },
      {
        id: "m23-q5",
        difficulty: "Lanjutan",
        question:
          "Dalam asesmen `AKHLAK` dan `Learning Agility` RBB BUMN, mengapa peserta disarankan waspada terhadap item cermin (*reverse-scored items*) saat mengisi skala persetujuan?",
        options: [
          "Karena item cermin memiliki bobot poin sepuluh kali lipat dibanding soal skenario.",
          "Karena memilih jawaban yang saling bertentangan antara pernyataan positif dan pernyataan terbaliknya menurunkan skor konsistensi dan validitas profil kandidat.",
          "Karena semua pernyataan dalam tes psikometrik wajib dijawab 'Sangat Setuju' agar terlihat percaya diri.",
          "Karena item cermin selalu berisi jebakan matematika yang harus dihitung dengan rumus.",
        ],
        correctAnswer:
          "Karena memilih jawaban yang saling bertentangan antara pernyataan positif dan pernyataan terbaliknya menurunkan skor konsistensi dan validitas profil kandidat.",
        ruleReference: "Konsistensi Profil Psikometrik AKHLAK & Learning Agility",
        explanation:
          "Item cermin menguji apakah respons kandidat benar-benar konsisten dan jujur. Menjawab seragam tanpa membaca arah kalimat negatif memicu kontradiksi yang menjatuhkan skor validitas profil.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m23-err1",
        flawLocation: "Menyalahartikan kepatuhan buta sebagai nilai Loyal",
        flawedWork:
          "Peserta memilih: 'Tetap menyetujui perintah atasan memanipulasi data pencapaian cabang demi menunjukkan nilai Loyal kepada pimpinan.'",
        correctedWork:
          "Pilih opsi: 'Menolak secara profesional dengan menjelaskan risiko hukum dan GCG, serta mengusulkan langkah perbaikan kinerja yang sah sesuai aturan.'",
        reason:
          "Panduan perilaku resmi `Loyal` secara tegas membatasi kepatuhan kepada pimpinan hanya sepanjang tidak bertentangan dengan hukum dan etika.",
      },
      {
        id: "m23-err2",
        flawLocation: "Tertukar antara Harmonis dan Kolaboratif",
        flawedWork:
          "Peserta mengklasifikasikan 'mengintegrasikan data antar-divisi dan mitra startup untuk melahirkan layanan baru bernilai tambah' sebagai nilai `Harmonis`.",
        correctedWork:
          "Klasifikasikan sebagai nilai `Kolaboratif` (terbuka bekerja sama untuk menghasilkan nilai tambah dan menggerakkan sumber daya bersama).",
        reason:
          "`Harmonis` berporos pada empati, toleransi perbedaan, dan suasana rukun; sedangkan penciptaan nilai tambah lewat sinergi lintas pihak adalah ciri khas `Kolaboratif`.",
      },
    ],
  },

  {
    id: "mod-24-strategi-cat-pacing",
    moduleNumber: 24,
    phaseNumber: 6,
    phaseName: "Fase 6: TKP 1-5, AKHLAK BUMN & Strategi CAT",
    tone: "c-rose",
    title: "Manajemen Waktu CAT, Pacing 54 Detik & Strategi Lulus PG",
    subtitle:
      "Alokasi 100 menit untuk 110 soal SKD, aturan skip detik ke-45, urutan subtes hemat energi kognitif, dan strategi aman melampaui PG.",
    levelBadge: "Fase 6 · Modul 24",
    estimatedMinutes: 16,
    linkedExerciseType: "Situational Judgement",
    tags: [
      "cat",
      "manajemen waktu",
      "pacing",
      "passing grade",
      "skd",
      "strategi ujian",
    ],
    mentalModelIntro:
      "Penguasaan materi yang kuat sering kali runtuh di ruang ujian CAT bukan karena soal terlalu asing, melainkan karena manajemen waktu yang berantakan. Pada SKD CPNS, kamu berhadapan dengan `110 soal` dalam `100 menit`, artinya jatah rata-rata hanya `54,5 detik/soal` (praktis `54 detik/soal`). Cukup tiga soal sulit yang menyedot masing-masing empat menit, seluruh ritme ujian langsung panik dan puluhan soal mudah di bagian akhir terpaksa ditembak asal.\n\nManajemen waktu CAT adalah permainan disiplin angka, bukan intuisi. Kamu harus memahami matematika ambang batas (`TWK 65`, `TIU 80`, `TKP 166`), bobot integrasi nilai akhir (`SKD 40%` dan `SKB 60%`), urutan pengerjaan subtes yang menjaga kesegaran otak, serta aturan keras batas `45 detik` agar tidak pernah terjebak *sunk cost fallacy*.\n\nSebagai modul penutup seluruh rangkaian 24 modul Karirfy, kamu akan merancang strategi operasional 100 menit lengkap dengan titik cek waktu (*checkpoint*), teknik pengisian jawaban pengaman (*placeholder*), nilai harapan eliminasi opsi, serta protokol audit waktu pasca-tryout.",
    goldenRules: [
      "Pahami dua gerbang SKD CPNS: wajib lulus ketiga ambang batas umum (`TWK 65`, `TIU 80`, `TKP 166`) DAN masuk peringkat `3× kebutuhan formasi` karena integrasi nilai akhir memakai bobot `40% SKD` + `60% SKB`.",
      "Terapkan pembagian blok waktu ideal dari `100 menit`: `TKP ~33 menit`, `TWK ~24 menit`, `TIU ~35 menit`, plus `8 menit` buffer review akhir agar selalu `0 soal kosong`.",
      "Patuhi **Aturan Keras 45 Detik**: jika di detik ke-45 alur pengerjaan masih buntu, segera klik satu jawaban pengaman (*placeholder*), catat nomor di buram, lalu pindah ke soal berikutnya tanpa ragu.",
      "Karena SKD CPNS tidak menerapkan sistem minus (`Salah = 0`, dan di TKP minimal `+1`), mengosongkan soal adalah kerugian pasti; memangkas 3 dari 5 opsi menggandakan peluang benar dari `20%` menjadi `50%`.",
    ],
    sections: [
      {
        stepNumber: "01",
        title: "Matematika Ambang Batas PG (TWK 65, TIU 80, TKP 166) & Bobot 40/60",
        explanation:
          "Strategi ujian yang tenang dimulai dari kejelasan angka. Berdasarkan standar SKD CPNS formasi umum (`KepmenPANRB No. 674 Tahun 2026` dan `PermenPANRB No. 18 Tahun 2026`), total `110 soal` dikerjakan dalam `100 menit` (khusus penyandang disabilitas sensorik netra mendapat `130 menit`) dengan struktur skor berikut:\n\n| Subtes | Jumlah Soal | Sistem Skor | Skor Maks | `PG Umum` | Minimal Benar / Rata-Rata | Target Aman Peringkat |\n| :--- | :--- | :--- | :--- | :--- | :--- | :--- |\n| `TWK` | `30 soal` | Benar `+5`, Salah/Kosong `0` | `150` | `65` | Min `13` benar (`43%`) | `>= 100` (`20+` benar) |\n| `TIU` | `35 soal` | Benar `+5`, Salah/Kosong `0` | `175` | `80` | Min `16` benar (`46%`) | `>= 130` (`26+` benar) |\n| `TKP` | `45 soal` | Skala `1-5`, Kosong `0` | `225` | `166` | Rata-rata min `3,69/soal` | `>= 190` (rata-rata `4,22`) |\n| **Total SKD** | **`110 soal`** | **Tanpa sistem minus** | **`550`** | **`311` (syarat terpisah)** | **Wajib lulus ketiganya** | **`>= 420`** |\n\nIngat dua fakta krusial: pertama, kegagalan `1 poin` saja pada satu subtes (misalnya TWK `110`, TIU `145`, tetapi TKP `165`) langsung menggugurkan kelulusan PG. Kedua, hanya maksimal **`3 × jumlah kebutuhan formasi`** per jabatan yang melaju ke SKB, dan nilai akhir diintegrasikan dengan bobot **`40% SKD + 60% SKB`**. Artinya, setiap tambahan `+30 poin` di SKD memberimu tabungan awal `(30 ÷ 550) × 40 = +2,18 poin` pada skala `100` nilai akhir!",
        diagram: {
          kind: "cat-pacing-timeline",
          title: "Linimasa 100 Menit SKD CAT & Aturan Pacing 54 Detik",
          caption:
            "Peta alokasi waktu 100 menit untuk 110 soal SKD, checkpoint menit ke-33/57/92, zona skip 45 detik, dan buffer review 8 menit.",
        },
        formula:
          "PG Umum SKD: `TWK 65`, `TIU 80`, `TKP 166` | Durasi & Pacing: `110 soal` / `100 menit` (`54,5 dtk/soal`) | Kuota ke SKB: Maksimal `3× formasi` setelah lulus semua PG | Integrasi Akhir: Bobot `40% SKD` + `60% SKB`",
        examples: [
          {
            problem:
              "Bandingkan status kelulusan PG dua peserta formasi umum: Peserta A meraih `TWK 115`, `TIU 150`, `TKP 164` (Total `429`); Peserta B meraih `TWK 85`, `TIU 105`, `TKP 182` (Total `372`). Siapa yang memenuhi syarat ambang batas?",
            steps: [
              "Audit Peserta A terhadap PG (`65 / 80 / 166`): TWK `115 >= 65` (lulus), TIU `150 >= 80` (lulus), tetapi TKP `164 < 166` (GUGUR selisih 2 poin).",
              "Audit Peserta B terhadap PG (`65 / 80 / 166`): TWK `85 >= 65` (lulus), TIU `105 >= 80` (lulus), TKP `182 >= 166` (lulus).",
              "Meski total skor Peserta A lebih tinggi `57 poin`, hanya Peserta B yang dinyatakan lulus ambang batas SKD.",
            ],
            answer: "`Hanya Peserta B yang lulus PG`",
            shortcutNote:
              "Jangan pernah memuja satu subtes unggulan sampai mengorbankan waktu subtes lain di batas rawan PG.",
          },
          {
            problem:
              "Dalam integrasi nilai akhir CPNS (`40% SKD` dari maks `550` + `60% SKB` skala `100`), berapakah kontribusi nilai akhir dari skor SKD `440`?",
            steps: [
              "Ubah skor SKD ke skala 100: `(440 ÷ 550) × 100 = 80,0`.",
              "Kalikan dengan bobot SKD `40%`: `80,0 × 0,40 = 32,0`.",
              "Artinya, peserta tersebut membawa modal nilai terintegrasi `32,0` dari maksimal `40,0` sebelum masuk SKB.",
            ],
            answer: "`32,0` poin pada skala integrasi `100`",
          },
        ],
        commonPitfall:
          "Mengira total skor `311` (`65 + 80 + 166`) otomatis lulus PG. Syarat ambang batas bersifat individual per subtes dan tidak bisa saling menambal.",
      },
      {
        stepNumber: "02",
        title: "Alokasi 100 Menit & Urutan Pengerjaan Subtes Paling Stabil",
        explanation:
          "Meski rata-rata umum adalah `54,5 detik/soal`, kebutuhan energi kognitif ketiga subtes tidak sama. Soal `TIU` (hitung cerita, analitis, figural) memerlukan ruang bernapas lebih panjang dibanding `TWK` atau `TKP`. Oleh karena itu, jangan bagi waktu secara pukul rata, melainkan gunakan **Anggaran Blok 4 Tahap**:\n\n- **Blok TKP (`45 soal`)**: `33 menit` (rata-rata `44 detik/soal`). Fokus menjaga konsistensi `Skor 4-5` dan menuntaskan semua 45 nomor.\n- **Blok TWK (`30 soal`)**: `24 menit` (rata-rata `48 detik/soal`). Teks HOTS dibaca fokus; soal hafalan yang lupa tidak boleh menyita waktu.\n- **Blok TIU (`35 soal`)**: `35 menit` (rata-rata `60 detik/soal`). Alokasi ekstra untuk numerik cerita, silogisme, dan analitis.\n- **Blok Buffer Review**: `8 menit` terakhir khusus kembali ke daftar soal ragu-ragu dan verifikasi `0 soal kosong`.\n\n**Urutan Subtes Terbaik**: Sistem CAT BKN membebaskan peserta melompat nomor soal. Uji dua pola ini saat simulasi dan pilih yang paling stabil bagi profil otakmu:\n1. **Pola Stabil-Aman (`TKP -> TWK -> TIU`)**: Mengamankan `45 soal` teks panjang TKP saat mata masih segar agar `PG TKP 166` terkunci dulu, lalu TWK, baru mengeksekusi TIU dengan mental tenang.\n2. **Pola Numerik-Dulu (`TIU -> TKP -> TWK`)**: Efektif bagi peserta yang daya hitungnya paling tajam di 35 menit pertama, dengan syarat disiplin besi berhenti di menit ke-35 agar tidak memakan waktu TKP.",
        formula:
          "Blok TKP (45 soal): `33 menit` (~44 dtk/soal) | Blok TWK (30 soal): `24 menit` (~48 dtk/soal) | Blok TIU (35 soal): `35 menit` (~60 dtk/soal) | Buffer Review: `8 menit` sapu ragu-ragu & cek 0 kosong",
        contrastive: {
          incorrectApproach:
            "Mengerjakan soal urut nomor 1 sampai 110 tanpa target jam checkpoint, sehingga baru sadar di menit ke-80 bahwa 45 soal TKP belum tersentuh sama sekali.",
          correctApproach:
            "Menuliskan tiga angka `checkpoint` di sudut kertas buram sebelum mulai (`Sisa 67 menit`, `Sisa 43 menit`, `Sisa 8 menit`), lalu langsung pindah subtes begitu waktu blok habis.",
          reason:
            "Batas blok mencegah satu subtes memakan jatah subtes lain. Membaca `45 soal` TKP dalam sisa `20 menit` hampir pasti meruntuhkan akurasi ke `Skor 2-3`.",
        },
        examples: [
          {
            problem:
              "Kamu memilih urutan `TKP -> TWK -> TIU` dengan anggaran `33 / 24 / 35 / 8 menit`. Berapakah angka waktu mundur (*countdown timer*) layar CAT di setiap batas perpindahan blok?",
            steps: [
              "Timer CAT BKN berjalan mundur dari `100:00` menuju `00:00`.",
              "Akhir Blok 1 (`TKP`, 33 menit): `100 - 33 = 67:00` (wajib sudah selesai nomor 110 / seluruh TKP).",
              "Akhir Blok 2 (`TWK`, 24 menit): `67 - 24 = 43:00` (wajib sudah selesai 30 soal TWK).",
              "Akhir Blok 3 (`TIU`, 35 menit): `43 - 35 = 08:00` (masuk fase Buffer Review `8 menit` terakhir).",
            ],
            answer: "`Checkpoint timer mundur: 67:00 -> 43:00 -> 08:00`",
            shortcutNote:
              "Tulis tiga angka `67 - 43 - 08` di pojok atas kertas buram sebelum mengklik 'Mulai Ujian' agar tidak perlu menghitung waktu di tengah tekanan.",
          },
          {
            problem:
              "Jika saat timer menunjukkan `50:00` kamu berada di Pola `TKP -> TWK -> TIU` dan baru menyelesaikan 15 dari 30 soal TWK, penyesuaian pacing apa yang harus segera diambil?",
            steps: [
              "Hitung sisa waktu Blok TWK menuju checkpoint `43:00`: tinggal `7 menit` untuk `15 soal` (rata-rata `28 detik/soal`).",
              "Evaluasi kondisi: laju TWK terlalu lambat di 15 soal awal (memakan `17 menit` atau `68 detik/soal`).",
              "Penyesuaian segera: potong waktu baca teks panjang dengan membaca pertanyaan terakhir dulu, aktifkan aturan skip cepat di detik ke-30 untuk soal buntu, dan maksimal ambil `2 menit` dari buffer (bukan dari TIU) agar tetap masuk TIU paling lambat di `41:00`.",
            ],
            answer:
              "`Percepat pemindaian pertanyaan dulu, aktifkan skip cepat 30 detik, dan jaga batas masuk TIU maksimal di timer 41:00`",
          },
        ],
        commonPitfall:
          "Mengubah urutan pengerjaan subtes secara mendadak di hari H ujian karena mendengar saran orang lain di ruang tunggu. Urutan subtes wajib diuji minimal 3 kali dalam tryout penuh sebelum hari H.",
      },
      {
        stepNumber: "03",
        title: "Aturan Keras 45 Detik: Kapan Menandai Ragu-Ragu vs Lanjut",
        explanation:
          "Musuh senyap yang paling sering menggagalkan peserta cerdas di CAT adalah **jebakan biaya tertanam (*sunk cost fallacy*)**: merasa 'tanggung, sebentar lagi ketemu' pada satu soal deret aneh atau analitis rumit hingga menghabiskan `3-4 menit`. Padahal, bobot soal paling sulit di TIU sama persis (`+5 poin`) dengan soal operasi hitung mudah yang selesai dalam `20 detik`!\n\nPasang rem otomatis bernama **Aturan Keras 45 Detik** dalam **Sistem 2 Gelombang (*Two-Pass Sweep*)**:\n1. **Detik 0-15 (Pindai Pola)**: Baca inti pertanyaan dan kenali jenis soal.\n2. **Detik 15-45 (Eksekusi Terarah)**: Jika langkah solusi jelas, lanjutkan hingga tuntas (untuk soal cerita analitis yang jalurnya sudah ketemu di detik ke-35, kamu boleh menambah toleransi hingga `60 detik`).\n3. **Batas Detik 45 (Buntu -> Pengaman + Lanjut!)**: Jika di detik ke-45 kamu masih bingung mau mulai dari mana atau hitungan macet, **jangan dibiarkan kosong!** Klik satu opsi terbaik hasil eliminasi singkat sebagai **jawaban pengaman (*placeholder*)**, tulis nomor soal di kertas buram, lalu langsung pindah nomor.\n4. **Gelombang 2 (Menit 92-100)**: Buka kembali daftar nomor di buram mulai dari soal yang paling dekat ketemu jawabannya (misal hitungan yang tinggal satu langkah), bukan soal hafalan yang memang tidak diketahui.",
        formula:
          "Detik 0-15: Pindai pertanyaan & jenis pola | Detik 15-45: Eksekusi bila jalur solusi jelas | Detik 45 Buntu: Klik placeholder + catat + lanjut | Gelombang 2 (8 mnt): Sapu soal buram yang paling dekat",
        contrastive: {
          incorrectApproach:
            "Membiarkan 8 soal sulit tetap kosong (belum diklik) dengan niat kembali mengerjakannya di akhir, lalu kehabisan waktu saat masih sibuk di soal ke-2.",
          correctApproach:
            "Selalu mengklik satu opsi pengaman (*placeholder*) hasil eliminasi cepat sebelum melewati soal sulit, sambil mencatat nomornya di kertas buram untuk ditinjau pada 8 menit terakhir.",
          reason:
            "Jika waktu habis di tengah review, soal yang sudah diisi jawaban pengaman tetap memberi peluang `+5 poin` (atau `+1` hingga `+5` di TKP), sedangkan soal kosong pasti menghasilkan `0`.",
        },
        examples: [
          {
            problem:
              "Kamu menemui soal deret angka TIU yang setelah 45 detik dicoba selisih 1 tingkat dan 2 larik tetap belum menampakkan pola jelas, sementara masih ada 18 soal TIU di depanmu. Apa tindakan terbaik?",
            steps: [
              "Cek batas aturan: sudah menyentuh `45 detik` dan arah pola masih buntu.",
              "Lakukan cek kilat `5 detik` (misal tren naik/turun atau ganjil/genap) untuk mengeliminasi opsi yang jelas tidak mungkin, lalu klik satu jawaban pengaman.",
              "Catat nomor soal di daftar review buram dan langsung pindah ke soal berikutnya untuk memanen soal yang bernilai `+5` sama besar namun jauh lebih cepat diselesaikan.",
            ],
            answer:
              "`Klik satu opsi pengaman hasil eliminasi cepat, catat nomor di buram, lalu segera lanjut ke soal berikutnya`",
            shortcutNote:
              "Mengorbankan 1 soal buntu menyelamatkan 4-5 soal mudah di belakangnya (`+20` sampai `+25` poin!).",
          },
          {
            problem:
              "Pada Gelombang 2 (sisa waktu `6 menit`), di kertas burammu tercatat tiga nomor: (a) 1 soal TWK hafalan tanggal perjanjian yang sama sekali tidak kamu ingat; (b) 1 soal TIU perbandingan kuantitatif yang tinggal menguji 1 angka lagi; (c) 1 soal TIU analitis meja bundar dengan sketsa sudah 80% selesai. Tentukan urutan review paling optimal!",
            steps: [
              "Evaluasi tingkat imbal hasil per menit (*ROI waktu*): soal (b) hanya butuh ~45 detik untuk mengunci `+5` pasti -> Prioritas 1.",
              "Soal (c) sudah punya sketsa 80% dan butuh ~90 detik untuk mengunci `+5` pasti -> Prioritas 2.",
              "Soal (a) adalah hafalan murni yang sudah diisi jawaban pengaman; menatapnya selama 3 menit jarang memunculkan ingatan baru -> Prioritas terakhir (cukup cek eliminasi opsi 20 detik bila ada waktu sisa).",
            ],
            answer: "`Urutan optimal: (b) -> (c) -> (a)`",
          },
        ],
        commonPitfall:
          "Mengira tombol 'Lewati' tanpa memilih opsi adalah strategi profesional. Di ujian CAT berbatas waktu ketat, melewati soal tanpa jawaban pengaman membuka risiko fatal panik di menit terakhir.",
      },
      {
        stepNumber: "04",
        title: "Teknik Tebakan Teredukasi (Eliminasi Opsi) & Evaluasi Audit Waktu Pasca-Tryout",
        explanation:
          "Ketika kamu benar-benar terpaksa menebak di bawah tekanan waktu, jangan pernah memilih huruf secara acak mutlak. Gunakan logika **Nilai Harapan (*Expected Value*) dari Eliminasi Opsi** pada soal pilihan ganda 5 opsi (`+5` jika benar, `0` jika salah):\n\n| Kondisi Opsi Tersisa | Peluang Benar | Nilai Harapan per Soal | Nilai Harapan per 10 Soal |\n| :--- | :--- | :--- | :--- |\n| Tebak acak (`5 opsi`) | `20,0%` (`1/5`) | `1,00 poin` | `10,0 poin` |\n| Coret 2 opsi salah (`3 opsi`) | `33,3%` (`1/3`) | `1,67 poin` | `16,7 poin` |\n| Coret 3 opsi salah (`2 opsi`) | `50,0%` (`1/2`) | `2,50 poin` | `25,0 poin` |\n\nTerapkan **4 Filter Eliminasi Cepat**: (1) di numerik, coret opsi yang salah angka satuan atau terlalu jauh dari taksiran skala; (2) di verbal/TWK, waspadai opsi dengan kata absolut ekstrem (*selalu*, *mustahil*, *sama sekali tidak*) bila teks tidak menyatakannya mutlak; (3) di TKP, buang opsi pasif atau melanggar `SOP`; (4) periksa kesesuaian subjek yang ditanyakan soal.\n\nTerakhir, setiap kali selesai latihan tryout di Karirfy, lakukan **Audit Waktu 3 Metrik** selama 10 menit:\n- **Metrik 1 (Subtes Boros)**: Subtes mana yang melewati anggaran `33 / 24 / 35 menit`?\n- **Metrik 2 (Soal Jebakan Waktu)**: Berapa soal yang menyedot `> 75 detik` namun tetap salah?\n- **Metrik 3 (Kerusakan Menit Akhir)**: Berapa kesalahan ceroboh terjadi di 10 menit terakhir akibat kelelahan atau terburu-buru?",
        formula:
          "Tebak 5 Opsi: Peluang `20%` (`1,00` poin/soal) | Coret 3 Opsi (Sisa 2): Peluang `50%` (`2,50` poin/soal) | 4 Filter Cepat: Satuan, kata absolut, SOP, subjek | Audit Tryout: Cek subtes boros, soal >75 dtk, galat akhir",
        examples: [
          {
            problem:
              "Dalam sebuah tryout, dari 10 soal sulit yang terpaksa ditebak, Dina langsung memilih huruf C tanpa membaca opsi (`5 opsi`), sedangkan Bayu menyisihkan 10 detik per soal untuk mencoret 3 opsi yang jelas mustahil sehingga tinggal `2 opsi`. Hitung selisih nilai harapan (*expected score*) keduanya!",
            steps: [
              "Nilai harapan Dina (tebak acak 5 opsi): `10 × (1/5) × 5 = 10 poin`.",
              "Nilai harapan Bayu (eliminasi hingga sisa 2 opsi): `10 × (1/2) × 5 = 25 poin`.",
              "Hitung selisih: `25 - 10 = +15 poin` keunggulan murni dari teknik eliminasi cepat.",
            ],
            answer: "`Bayu unggul +15 poin nilai harapan (25 poin vs 10 poin)`",
            shortcutNote:
              "Selisih `15 poin` sering kali menjadi pemisah tipis antara lolos peringkat `3× formasi` dan gagal masuk SKB.",
          },
          {
            problem:
              "Hasil audit tryout pertama Rafi menunjukkan: `TWK 95` (selesai 22 menit), `TIU 125` (selesai 52 menit!), `TKP 158` (dikerjakan tergesa dalam 26 menit, 3 soal kosong). Apa akar masalah utama dan perbaikan terbaik sebelum tryout berikutnya?",
            steps: [
              "Diagnosa data: kapasitas materi TWK dan TIU Rafi sudah sangat kuat, tetapi ia gagal `PG TKP 166` karena `TIU` membengkak hingga `52 menit` (`+17 menit` melewati batas blok `35 menit`) sehingga mengorbankan TKP dan menyisakan 3 soal kosong.",
              "Perbaikan utama BUKAN menambah hafalan TKP semata, melainkan: (1) kunci urutan `TKP -> TWK -> TIU` atau pasang batas keras `35 menit` di TIU, (2) terapkan Aturan 45 Detik + placeholder pada soal TIU buntu, dan (3) nolkan soal kosong di TKP (mengisi 3 soal kosong dengan skor 4 saja langsung menaikkan TKP dari `158` ke `170` -> LULUS PG!).",
            ],
            answer:
              "`Akar masalah adalah over-time TIU (+17 menit) yang memangkas TKP; perbaiki dengan batas blok 35 menit, Aturan 45 Detik, dan nol soal kosong`",
          },
        ],
        commonPitfall:
          "Hanya mengevaluasi 'berapa skor akhir tryout saya' tanpa mengaudit di subtes mana waktu bocor. Skor rendah akibat kehabisan waktu harus disembuhkan dengan latihan pacing, bukan hanya membaca ulang buku teori.",
      },
    ],
    strategyLadder: {
      basicLabel: "Cara Awal (Mengerjakan Linear Tanpa Batas Waktu)",
      basic:
        "Mengerjakan dari nomor 1 hingga 110 tanpa anggaran blok dan ngotot menuntaskan setiap soal sulit sampai ketemu, berujung panik dan soal kosong di 15 menit terakhir.",
      standardLabel: "Cara Terstruktur (Anggaran Blok 4 Tahap + Checkpoint)",
      standard:
        "Membagi 100 menit ke dalam blok `33 / 24 / 35 / 8 menit`, menuliskan checkpoint waktu mundur di kertas buram, dan disiplin berpindah subtes tepat waktu.",
      shortcutLabel: "Cara Kilat CAT (Two-Pass 45 Detik + Placeholder + Eliminasi)",
      shortcut:
        "Jalankan Gelombang 1 dengan Aturan Keras 45 Detik plus klik jawaban pengaman hasil eliminasi cepat, lalu gunakan 8 menit Buffer Review khusus memanen soal buram dengan ROI waktu tertinggi hingga `0 soal kosong`.",
      analysis:
        "Kombinasi checkpoint blok, aturan skip 45 detik, dan jawaban pengaman memutus risiko fatal kehabisan waktu, mengubah potensi panik di menit akhir menjadi tambahan `+15` hingga `+35` poin bersih.",
    },
    decisionTree: [
      {
        step: "Langkah 1: Cek Jam Checkpoint & Status Soal pada Detik ke-45",
        question: "Di detik ke-45 sebuah soal, apakah alur penyelesaian sudah terlihat jelas?",
        branches: [
          {
            condition: "Alur solusi jelas dan tinggal 1-2 langkah eksekusi",
            outcome: "Selesaikan maksimal hingga detik ke-60 lalu kunci jawaban.",
            rule: "Tetap pantau jam checkpoint blok agar subtes berikutnya tidak tergerus.",
          },
          {
            condition: "Masih buntu mencari pola atau hitungan macet di detik ke-45",
            outcome: "Eliminasi opsi mustahil dalam 5 detik, klik jawaban pengaman, catat nomor di buram, lalu lanjut.",
            rule: "Jangan pernah meninggalkan soal dalam keadaan kosong.",
          },
        ],
      },
      {
        step: "Langkah 2: Prioritaskan Gelombang 2 (Buffer 8 Menit Terakhir)",
        question: "Jenis soal mana yang tersisa di daftar buram saat waktu tinggal 8 menit?",
        branches: [
          {
            condition: "Soal TIU/analitis yang sketsa atau hitungannya hampir tuntas",
            outcome: "Kerjakan lebih dulu untuk mengunci `+5 poin` pasti per soal.",
            rule: "Pastikan di menit ke-2 terakhir seluruh 110 nomor berstatus terjawab hijau di panel CAT.",
          },
          {
            condition: "Soal hafalan murni yang benar-benar lupa",
            outcome: "Taruh di urutan paling akhir dan andalkan eliminasi 2-3 opsi lemah saja.",
            rule: "Jangan habiskan waktu berharga menatap soal hafalan yang sudah diisi pengaman.",
          },
        ],
      },
    ],
    examBridge: {
      cpnsApplication:
        "Kerangka `100 menit / 110 soal`, checkpoint timer mundur (`67 - 43 - 08`), aturan `45 detik`, dan target melampaui `PG Umum (65 / 80 / 166)` dirancang persis mengikuti antarmuka serta mekanisme skoring CAT BKN resmi.",
      bumnApplication:
        "Pada Tes Online RBB BUMN (TKD, AKHLAK, Bahasa Inggris, dan Learning Agility) yang memiliki timer ketat per subtes, prinsip Two-Pass, aturan batas detik per soal, dan eliminasi opsi mencegah kehabisan waktu di subtes kecepatan.",
      lpdpScoringImpact:
        "TBS LPDP memisahkan timer secara ketat per subtes (Verbal, Kuantitatif, Pemecahan Masalah). Disiplin melewati soal buntu dengan jawaban pengaman menjaga ritme konstan dan mencegah kelelahan mental sebelum masuk subtes pemecahan masalah.",
    },
    questions: [
      {
        id: "m24-q1",
        difficulty: "Dasar",
        question:
          "Pada SKD CPNS formasi umum, berapakah ambang batas (`passing grade`) resmi berturut-turut untuk `TWK`, `TIU`, dan `TKP`, serta total jumlah soal dan durasinya?",
        options: [
          "`TWK 65`, `TIU 80`, `TKP 166` untuk `110 soal` dalam `100 menit`.",
          "`TWK 75`, `TIU 80`, `TKP 156` untuk `100 soal` dalam `90 menit`.",
          "`TWK 65`, `TIU 85`, `TKP 160` untuk `110 soal` dalam `120 menit`.",
          "`TWK 60`, `TIU 75`, `TKP 166` untuk `100 soal` dalam `100 menit`.",
        ],
        correctAnswer:
          "`TWK 65`, `TIU 80`, `TKP 166` untuk `110 soal` dalam `100 menit`.",
        ruleReference: "Struktur & Ambang Batas Resmi SKD CPNS Umum",
        explanation:
          "Standar SKD CPNS umum terdiri atas `110 soal` (`30 TWK`, `35 TIU`, `45 TKP`) dalam `100 menit` dengan ambang batas `TWK 65`, `TIU 80`, dan `TKP 166`.",
      },
      {
        id: "m24-q2",
        difficulty: "Dasar",
        question:
          "Jika pada detik ke-45 kamu masih buntu menemukan pola sebuah soal deret TIU, tindakan manakah yang paling sesuai dengan protokol manajemen waktu CAT?",
        options: [
          "Terus memikirkan soal tersebut hingga 3 menit karena merasa sebentar lagi ketemu.",
          "Melewati soal dalam keadaan kosong agar cepat dan berharap sempat kembali di menit terakhir.",
          "Melakukan eliminasi singkat, mengklik satu opsi sebagai jawaban pengaman (*placeholder*), mencatat nomornya di kertas buram, lalu segera berpindah ke soal berikutnya.",
          "Langsung menekan tombol selesai ujian agar sisa waktu tidak terbuang.",
        ],
        correctAnswer:
          "Melakukan eliminasi singkat, mengklik satu opsi sebagai jawaban pengaman (*placeholder*), mencatat nomornya di kertas buram, lalu segera berpindah ke soal berikutnya.",
        ruleReference: "Aturan Keras 45 Detik & Jawaban Pengaman (Placeholder)",
        explanation:
          "Mengisi jawaban pengaman memastikan tidak ada soal kosong bernilai `0` jika waktu review tidak cukup, sementara berpindah tepat di detik ke-45 menyelamatkan waktu untuk soal mudah di belakangnya.",
      },
      {
        id: "m24-q3",
        difficulty: "Menengah",
        question:
          "Peserta A meraih skor SKD `440` dan Peserta B meraih `385` (skor maksimal SKD `550`). Dengan bobot integrasi nilai akhir CPNS `40% SKD + 60% SKB`, berapa selisih keunggulan modal nilai akhir Peserta A atas Peserta B sebelum SKB?",
        options: ["`2,0` poin", "`4,0` poin", "`5,5` poin", "`8,0` poin"],
        correctAnswer: "`4,0` poin",
        ruleReference: "Matematika Bobot Integrasi SKD 40% & SKB 60%",
        explanation:
          "Selisih skor SKD adalah `440 - 385 = 55` poin. Konversi ke skala bobot 40%: `(55 ÷ 550) × 40 = 0,10 × 40 = 4,0` poin pada skala nilai akhir `100`.",
      },
      {
        id: "m24-q4",
        difficulty: "Menengah",
        question:
          "Kamu menerapkan urutan `TKP -> TWK -> TIU` dengan alokasi `33 menit TKP`, `24 menit TWK`, `35 menit TIU`, dan `8 menit Buffer Review`. Saat menyelesaikan seluruh soal `TWK`, angka hitung mundur (*countdown timer*) layar CAT seharusnya menunjukkan sekitar...",
        options: ["`67:00`", "`57:00`", "`43:00`", "`35:00`"],
        correctAnswer: "`43:00`",
        ruleReference: "Checkpoint Timer Mundur 100 Menit CAT",
        explanation:
          "Dari `100:00`, kurangi `33 menit` TKP menjadi `67:00`, lalu kurangi `24 menit` TWK menjadi `43:00`. Sisa `43 menit` digunakan untuk `35 menit` TIU dan `8 menit` buffer review.",
      },
      {
        id: "m24-q5",
        difficulty: "Lanjutan",
        question:
          "Pada 12 soal pilihan ganda 5 opsi (benar `+5`, salah `0`) yang harus ditebak karena waktu tipis, kamu berhasil mengeliminasi 3 opsi mustahil di setiap soal sehingga tinggal 2 opsi tersisa. Berapakah kenaikan nilai harapan (*expected score*) dibanding menebak acak dari 5 opsi?",
        options: [
          "Naik `+12` poin (dari `12` menjadi `24` poin).",
          "Naik `+18` poin (dari `12` menjadi `30` poin).",
          "Naik `+24` poin (dari `12` menjadi `36` poin).",
          "Tidak ada kenaikan karena peluang menebak tetap sama.",
        ],
        correctAnswer: "Naik `+18` poin (dari `12` menjadi `30` poin).",
        ruleReference: "Nilai Harapan (Expected Value) Eliminasi Opsi",
        explanation:
          "Tebak acak 5 opsi: `12 × (1/5) × 5 = 12` poin. Setelah coret 3 opsi (sisa 2 opsi, peluang `1/2`): `12 × (1/2) × 5 = 30` poin. Selisih kenaikannya `30 - 12 = +18` poin.",
      },
    ],
    errorSpottingTasks: [
      {
        id: "m24-err1",
        flawLocation: "Melewati soal sulit dalam kondisi kosong tanpa jawaban pengaman",
        flawedWork:
          "Peserta mengosongkan 7 soal TIU dan 4 soal TKP yang dianggap panjang agar cepat, lalu kehabisan waktu saat baru meninjau 2 nomor.",
        correctedWork:
          "Isi setiap soal yang dilewati dengan satu opsi pengaman (*placeholder*) hasil eliminasi 5 detik sebelum klik Lanjut, sehingga 100% nomor sudah terisi sebelum masuk fase review.",
        reason:
          "Pada CAT tanpa sistem minus, soal kosong bernilai `0` mutlak (terutama fatal di TKP yang nilai terendahnya `+1`). Jawaban pengaman mengamankan nilai harapan saat waktu habis.",
      },
      {
        id: "m24-err2",
        flawLocation: "Terjebak sunk cost fallacy pada satu soal TIU sulit",
        flawedWork:
          "Peserta bersikeras menghitung 1 soal analitis rumit selama 4 menit penuh demi meraih `+5` poin, sehingga mengorbankan waktu 5 soal TKP di akhir ujian.",
        correctedWork:
          "Hentikan pengerjaan di detik ke-45 saat alur buntu, pasang jawaban pengaman, lalu panen 5 soal mudah yang nilainya jauh lebih besar (`+20` sampai `+25` poin).",
        reason:
          "Semua soal TIU berbobot sama (`+5`). Mempertahankan satu soal sulit dengan mengorbankan banyak soal mudah merugikan total skor secara drastis.",
      },
    ],
  },
];
