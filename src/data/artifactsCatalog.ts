import { supabase, withTimeout } from "../lib/supabase";
import { KIPRAH_STORAGE_KEYS } from "../lib/sessionCleanup";
import type { ArtifactItem } from "../types";

export const DEFAULT_ARTIFACTS: ArtifactItem[] = [
  {
    "id": 1,
    "title": "Animal Farm dan Pola Kekuasaan yang Terus Berulang",
    "summary": "Membaca ulang fabel George Orwell tentang revolusi yang berubah menjadi tirani, dan cara bahasa dipakai untuk menggeser ingatan bersama sedikit demi sedikit.",
    "categories": [
      "Indie"
    ],
    "readTime": 5,
    "depth": "reflektif",
    "contentBlocks": [
      {
        "type": "paragraph",
        "text": "Bayangkan sebuah papan kayu di dinding lumbung yang memuat tujuh janji sederhana. Semua penghuni peternakan pernah membacanya dengan dada penuh harap setelah mengusir pemilik lama yang semena-mena. Beberapa tahun kemudian, seseorang berdiri lagi di depan dinding yang sama, menyipitkan mata, lalu merasa ada yang berbeda dari kalimat yang dulu ia hafal. Temannya yang lewat berkata tidak ada yang berubah, mungkin ingatannya saja yang mulai kabur. Di momen kecil itulah kekuasaan sebenarnya bekerja: jauh sebelum penjara dibangun atau pentungan diangkat, kekuasaan lebih dulu merapikan ulang kata-kata."
      },
      {
        "type": "paragraph",
        "text": "George Orwell menulis Animal Farm pada 1945 ketika dunia masih lelah oleh perang dan banyak orang masih menyimpan harapan besar pada perubahan sistem. Namun buku tipis itu tetap terasa mengganggu hingga hari ini karena ia jarang bercerita tentang kejahatan yang datang dari luar pagar. Yang terjadi di Peternakan Manor adalah sesuatu yang lebih akrab: sekelompok pihak yang semula berdiri di barisan paling depan melawan penindasan, pelan-pelan belajar menikmati kenyamanan kursi yang dulu mereka kutuk."
      },
      {
        "type": "paragraph",
        "text": "Orang sering mengira tirani lahir dalam satu malam lewat kudeta yang berisik. Di dalam cerita Orwell, keruntuhan cita-cita justru berlangsung lewat serangkaian pengecualian kecil yang selalu terdengar masuk akal saat diucapkan. Awalnya hanya soal susu dan apel yang disisihkan untuk para babi. Alasannya rapi dan terdengar ilmiah: mereka bekerja dengan otak, dan bila otak itu melemah, Tuan Jones bisa kembali. Siapa yang berani membantah argumen yang disandarkan pada rasa takut akan kembalinya masa lalu yang buruk?"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Ketika bahasa bergeser lebih cepat daripada ingatan"
      },
      {
        "type": "paragraph",
        "text": "Tokoh yang paling menarik dalam fabel ini mungkin sebenarnya Squealer, si babi juru bicara, ketimbang Napoleon sendiri. Napoleon memegang kendali atas anjing-anjing penjaga, tetapi Squealer memegang kendali atas rasa ragu para hewan. Setiap kali ada kebijakan yang melanggar janji awal, ia muncul dengan angka-angka produksi yang selalu naik, senyum yang meyakinkan, dan nada suara yang membuat pendengarnya merasa bersalah jika bertanya terlalu jauh."
      },
      {
        "type": "paragraph",
        "text": "Di luar fiksi, pola seperti ini mudah sekali dikenali. Ketika sebuah lembaga atau kelompok mulai menyamakan kritik terhadap pemimpin dengan pengkhianatan terhadap tujuan bersama, bahasa sudah berhenti menjadi alat untuk mencari kejelasan. Bahasa berubah menjadi tirai. Kalimat seperti semua hewan setara tidak pernah dihapus begitu saja; ia hanya diberi tambahan kecil di belakangnya sehingga maknanya berbalik total, sementara permukaannya tetap terdengar akrab di telinga orang banyak."
      },
      {
        "type": "paragraph",
        "text": "Sejarawan dan filsuf politik Hannah Arendt pernah menulis tentang bagaimana kebohongan yang diulang secara konsisten tidak selalu bertujuan membuat orang percaya pada isi kebohongan itu. Sering kali tujuannya lebih sederhana dan lebih berbahaya: membuat orang kelelahan memilah mana yang benar dan mana yang dibuat-buat. Begitu publik lelah memeriksa catatan lama, siapa pun yang paling keras menguasai pengeras suara akan bebas menentukan versi kenyataan hari itu."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Kesetiaan yang tidak pernah bertanya"
      },
      {
        "type": "paragraph",
        "text": "Tragedi terbesar di peternakan itu justru tergambar paling sunyi pada sosok Boxer, kuda pekerja yang jujur, kuat, dan tulus. Boxer memiliki dua semboyan hidup yang sederhana: ia akan bekerja lebih keras, dan Napoleon selalu benar. Tidak ada sedikit pun niat buruk di kepalanya. Ia percaya bahwa jika hasil panen terasa berat dan jatah makanan menyusut, satu-satunya jawaban yang pantas adalah menambah jam kerja sendiri."
      },
      {
        "type": "paragraph",
        "text": "Banyak organisasi, kantor, bahkan negara bertahan lama di atas punggung orang-orang seperti Boxer. Mereka tidak korup, tidak licik, dan tidak mencari jabatan. Justru karena integritas pribadi mereka yang tinggi, sistem yang pincang bisa tetap terlihat berjalan lancar dari luar. Masalahnya, kesetiaan yang dilepaskan dari daya kritis mudah sekali berubah menjadi bahan bakar bagi kekuasaan yang tidak tahu batas. Ketika tenaga Boxer akhirnya habis, janji masa pensiun di padang rumput hijau berubah menjadi gerobak tukang jagal, sementara Squealer segera menyiapkan pidato penghormatan yang mengharukan untuk menutupi bunyi roda gerobak itu."
      },
      {
        "type": "paragraph",
        "text": "Di sisi lain, ada pula sosok Benjamin si keledai yang sejak awal melihat kejanggalan tetapi memilih diam. Ia tahu tulisan di dinding berubah, ia tahu nasib teman-temannya memburuk, namun ia berpegang pada sinisme bahwa keledai hidup lama dan dunia memang selalu begitu. Orwell seperti ingin menunjukkan dua sikap yang sama-sama mempermudah kekuasaan menyimpang: kepatuhan yang menutup mata, dan sinisme yang merasa cukup puas hanya karena berhasil menebak keburukan lebih awal tanpa berbuat apa-apa."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Batas antara kewaspadaan dan ketidakpercayaan total"
      },
      {
        "type": "paragraph",
        "text": "Membaca Animal Farm dengan jernih jangan sampai membuat kita berubah menjadi Benjamin yang mencurigai setiap aturan, setiap pemimpin, atau setiap upaya perbaikan bersama. Masyarakat tetap membutuhkan struktur, koordinasi, dan pembagian peran agar tidak jatuh ke dalam kekacauan. Tidak semua pengecualian kebijakan adalah awal tirani, dan tidak semua orang yang duduk di posisi pengambil keputusan otomatis sedang menyiapkan pengkhianatan."
      },
      {
        "type": "paragraph",
        "text": "Perbedaannya terletak pada satu hal yang sangat konkret: apakah mekanisme koreksi masih hidup dan aman digunakan. Sebuah organisasi atau pemerintahan tetap sehat selama catatan lama boleh dibuka kembali, orang yang bertanya tidak langsung dicap musuh, dan batas wewenang berlaku sama bagi siapa saja yang sedang memegang kunci gudang. Begitu rasa malu saat melanggar aturan hilang dan diganti dengan kepintaran merangkai alasan, di situlah lonceng peringatan seharusnya berbunyi."
      },
      {
        "type": "paragraph",
        "text": "Pada akhirnya, pelajaran paling membumi dari kisah di Peternakan Manor sangat sederhana. Dinding kayu bisa dicat ulang tengah malam saat semua orang tidur lelap, dan kalimat paling mulia pun bisa dipelintir tanpa menimbulkan suara gaduh. Yang menjaga sebuah ruang bersama tetap waras adalah kebiasaan warga biasa untuk mengingat apa yang pernah disepakati, mencatatnya dengan tenang, dan berani berkata pelan ketika satu kata di papan itu mulai diganti."
      }
    ]
  },
  {
    "id": 2,
    "title": "Penalaran Bayesian: Memperbarui Keyakinan dengan Bukti",
    "summary": "Cara mengubah dugaan awal secara terukur ketika data baru datang, lengkap dengan contoh medis, rekrutmen, dan jebakan intuisi yang sering menipu kepala kita.",
    "categories": [
      "Cognitive Tools",
      "Mindset"
    ],
    "readTime": 6,
    "depth": "analitis",
    "contentBlocks": [
      {
        "type": "paragraph",
        "text": "Bayangkan suatu pagi kamu menjalani pemeriksaan kesehatan rutin untuk sebuah penyakit langka yang hanya dialami 1 dari 1.000 orang. Alat tesnya sangat canggih: bila seseorang memang mengidap penyakit itu, alat hampir pasti menunjukkan hasil positif dengan ketepatan 99 persen. Bila seseorang sehat, alat tetap bisa keliru memberi hasil positif palsu sebesar 1 persen. Lalu amplop laboratorium dibuka dan hasilnya tertulis positif. Jika ditanya secara spontan, berapa persen kemungkinan kamu benar-benar mengidap penyakit tersebut? Sebagian besar orang, bahkan termasuk banyak dokter dalam sebuah penelitian klasik, langsung menjawab sekitar 90 sampai 99 persen."
      },
      {
        "type": "paragraph",
        "text": "Jawaban sebenarnya ternyata sangat jauh di bawah angka itu: hanya sekitar 9 persen. Mengapa intuisi kita bisa meleset begitu lebar? Karena otak manusia sangat mudah terpaku pada angka ketepatan alat tes yang dramatis, sambil melupakan seberapa jarang penyakit itu sejak awal. Dari 1.000 orang yang diperiksa, rata-rata hanya ada 1 orang yang benar-benar sakit dan hampir pasti terdeteksi positif. Sementara dari 999 orang yang sehat, 1 persen dari mereka, yakni sekitar 10 orang, juga akan mendapat hasil positif palsu. Artinya dari sekitar 11 hasil positif yang keluar hari itu, hanya 1 yang sungguh sakit. Satu dibagi sebelas kira-kira 9 persen."
      },
      {
        "type": "paragraph",
        "text": "Cara berpikir yang baru saja kita lakukan itulah inti dari penalaran Bayesian, yang dinamai dari pendeta sekaligus matematikawan abad kedelapan belas, Thomas Bayes. Gagasan utamanya sangat membumi: keyakinan yang rasional jarang bersifat hitam putih antara pasti benar dan pasti salah. Keyakinan adalah derajat kemungkinan yang perlu terus diperbarui setiap kali bukti baru datang, dengan tetap menghormati informasi dasar yang sudah ada sebelumnya."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Tiga komponen yang bekerja di balik pembaruan bukti"
      },
      {
        "type": "paragraph",
        "text": "Di dalam bentuk matematisnya, Teorema Bayes sering terlihat seperti rumus dingin di papan tulis statistika. Padahal setiap simbolnya mewakili pertanyaan yang sangat wajar dalam kehidupan sehari-hari."
      },
      {
        "type": "formula",
        "latex": "P(H | E) = [ P(E | H) × P(H) ] / P(E)"
      },
      {
        "type": "paragraph",
        "text": "Huruf H adalah hipotesis atau dugaan yang sedang kita uji, sedangkan E adalah bukti baru yang baru saja kita amati. Bagian P(H) disebut prior, yaitu seberapa besar kemungkinan dugaan itu benar sebelum bukti baru muncul. Dalam contoh medis tadi, prior adalah angka dasar 1 dari 1.000 orang. Bagian P(E | H) disebut likelihood, yaitu seberapa wajar bukti baru itu muncul bila dugaan kita memang benar. Pembaginya, P(E), menghitung seberapa sering bukti itu bisa muncul secara keseluruhan, baik ketika dugaan kita benar maupun ketika dugaan kita keliru. Hasil akhirnya, P(H | E), disebut posterior, yaitu keyakinan baru yang sudah disesuaikan."
      },
      {
        "type": "paragraph",
        "text": "Kebanyakan kesalahan bernalar di dunia nyata terjadi karena kita membuang satu dari dua sisi itu. Orang yang terlalu keras kepala memegang prior terlalu kuat: bukti sejelas apa pun di depan mata tetap ditolak karena bertentangan dengan keyakinan lama mereka. Sebaliknya, orang yang terlalu reaktif membuang prior sepenuhnya: satu kabar viral atau satu pengalaman buruk langsung mengubah seluruh penilaiannya terhadap sebuah institusi, profesi, atau rencana besar."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Mengapa kita sering lupa menanyakan sisi sebaliknya"
      },
      {
        "type": "paragraph",
        "text": "Salah satu kebiasaan berpikir paling berharga dari pendekatan Bayesian adalah pertanyaan sederhana: kalau dugaan saya salah, seberapa besar kemungkinan bukti yang sama tetap muncul? Pertanyaan ini jarang diajukan secara alami oleh otak kita. Kita biasanya hanya mencari bukti yang cocok dengan cerita di kepala."
      },
      {
        "type": "paragraph",
        "text": "Ambil contoh dalam proses wawancara kerja atau menilai kinerja tim. Seorang kandidat tampil sangat lancar berbicara dan menjawab semua pertanyaan dengan percaya diri. Pewawancara sering langsung menyimpulkan bahwa kandidat itu pasti sangat kompeten. Pemikir Bayesian akan berhenti sebentar dan bertanya: seberapa sering orang yang sebenarnya biasa-biasa saja dalam pekerjaan teknis tetap bisa tampil sangat lancar di wawancara berdurasi tiga puluh menit? Ternyata cukup sering, terutama bila ia hafal pola pertanyaan umum. Karena bukti berupa kelancaran bicara juga cukup sering muncul pada kandidat yang kurang teliti di lapangan, bobot bukti itu sebenarnya kecil. Jauh lebih informatif melihat contoh kerja nyatanya atau menguji cara ia memecahkan kasus singkat yang belum pernah ia siapkan."
      },
      {
        "type": "paragraph",
        "text": "Hal yang sama berlaku saat kita mengevaluasi hasil latihan soal ujian. Jika skor latihanmu hari ini turun drastis dari biasanya, jangan langsung panik dan menyimpulkan seluruh belajarmu gagal. Periksa dulu prior dari puluhan sesi sebelumnya, lalu lihat apakah penurunan hari ini punya penjelasan lain seperti kurang tidur, jenis topik baru yang memang belum disentuh, atau sekadar variasi acak dari 15 soal. Satu bukti lemah seharusnya hanya menggeser keyakinan kita sedikit, sementara pola yang berulang dalam lima sesi berturut-turut barulah bukti kuat yang menuntut perubahan strategi."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Batas pendekatan Bayesian di dunia nyata"
      },
      {
        "type": "paragraph",
        "text": "Dalam kehidupan sehari-hari, kita tentu hampir tidak pernah membawa kalkulator untuk menghitung angka desimal prior dan likelihood sebelum memutuskan apakah teman kita sedang marah atau sekadar sibuk. Bahkan di bidang sains dan kebijakan publik pun, menentukan angka prior awal kadang tetap melibatkan penilaian subjektif saat data historis belum tersedia."
      },
      {
        "type": "paragraph",
        "text": "Namun nilai terbesar penalaran Bayesian bagi orang biasa terletak pada sikap mentalnya, yang disebut penulis Julia Galef sebagai pola pikir pengintai. Pengintai tidak berusaha memenangkan perdebatan demi membela harga diri; ia hanya ingin melihat medan seakurat mungkin agar langkah berikutnya tidak salah pijak. Saat bukti baru melemahkan pendapat lama kita, pemikir Bayesian tidak menganggap itu sebagai kekalahan. Ia menganggapnya sebagai perbaikan peta."
      },
      {
        "type": "paragraph",
        "text": "Pada akhirnya, kita kembali pada amplop hasil tes kesehatan di awal tadi. Setelah mendapat satu hasil positif pertama dengan peluang 9 persen, langkah rasionalnya jelas: jangan langsung putus asa, dan jangan pula mengabaikannya. Lakukan tes kedua yang berbeda metode. Kini angka 9 persen itu menjadi prior baru untuk tes kedua. Bila tes kedua kembali positif, keyakinan kita melonjak jauh ke atas 90 persen dan kita segera mengambil tindakan medis yang tepat. Begitulah cara berpikir yang sehat bekerja: tenang di hadapan satu sinyal, jujur ketika bukti bertambah, dan selalu siap memperbarui pandangan seiring kenyataan menjadi lebih terang."
      }
    ]
  },
  {
    "id": 3,
    "title": "Ekonomi Perilaku dan Batas Rasionalitas Manusia",
    "summary": "Mengapa keputusan manusia soal uang, risiko, dan pilihan hidup jarang sesempurna model ekonomi klasik, serta bagaimana mengenali bias yang paling sering bekerja diam-diam.",
    "categories": [
      "Ekonomi",
      "Psikologi"
    ],
    "readTime": 6,
    "depth": "reflektif",
    "contentBlocks": [
      {
        "type": "paragraph",
        "text": "Coba bayangkan dua situasi yang nilai rupiahnya sama persis. Di toko pertama, sepasang sepatu dijual seharga Rp400.000, lalu kasir memberi tahu bahwa bila kamu mau berjalan kaki sepuluh menit ke cabang di blok sebelah, sepatu yang sama sedang dijual seharga Rp320.000. Banyak orang merasa sangat tergoda untuk berjalan sepuluh menit demi menghemat Rp80.000. Sekarang bayangkan toko kedua: kamu hendak membeli laptop seharga Rp12.000.000, dan kasir memberi tahu cabang di blok sebelah menjualnya Rp11.920.000. Anehnya, sebagian besar orang kali ini enggan berjalan kaki sepuluh menit. Padahal tenaga jalan kakinya sama, waktu yang dipakai sama, dan uang yang dihemat tetap persis Rp80.000."
      },
      {
        "type": "paragraph",
        "text": "Selama lebih dari satu abad, buku teks ekonomi klasik berdiri di atas sosok rekaan bernama homo economicus: manusia yang selalu menimbang manfaat dan biaya dengan dingin, konsisten, dan tidak pernah terpengaruh cara sebuah harga dituliskan. Jika manusia benar-benar seperti itu, kedua situasi di atas pasti menghasilkan keputusan yang sama. Kenyataannya, cara kita memperlakukan uang, waktu, dan risiko jauh lebih berlapis dan sering kali terasa ganjil begitu diperiksa lebih dekat."
      },
      {
        "type": "paragraph",
        "text": "Bidang ekonomi perilaku tumbuh dari keberanian para psikolog dan ekonom, terutama Daniel Kahneman, Amos Tversky, dan Richard Thaler, untuk mengamati bagaimana manusia sungguhan mengambil keputusan, bukan bagaimana seharusnya mereka memutuskan di atas papan tulis. Temuan mereka ternyata tidak menunjukkan bahwa manusia bodoh secara acak; justru sebaliknya, penyimpangan keputusan kita mengikuti pola yang sangat teratur dan bisa diprediksi."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Rasa sakit kehilangan yang lebih tajam daripada rasa senang mendapat"
      },
      {
        "type": "paragraph",
        "text": "Salah satu temuan paling kuat dari Kahneman dan Tversky dalam teori prospek adalah keengganan merugi atau loss aversion. Secara psikologis, rasa perih akibat kehilangan uang Rp500.000 biasanya terasa hampir dua kali lebih kuat daripada rasa senang ketika menemukan uang Rp500.000. Ketimpangan rasa ini menjelaskan banyak tingkah laku ekonomi yang semula tampak aneh."
      },
      {
        "type": "paragraph",
        "text": "Lihat saja investor pemula yang membeli saham lalu harganya turun 30 persen. Secara rasional, keputusan apakah saham itu layak dipertahankan seharusnya bergantung pada prospek perusahaan ke depan. Tetapi karena menjual dalam keadaan rugi terasa seperti meresmikan rasa sakit kehilangan, banyak orang memilih menahan saham yang merosot bertahun-tahun sambil berharap harganya kembali ke titik beli. Di sisi lain, saham yang baru naik 10 persen justru buru-buru dijual karena takut keuntungannya menguap. Pola yang sama juga membuat orang sulit meninggalkan jurusan, proyek, atau cicilan yang jelas tidak sehat hanya karena sudah telanjur menanam waktu dan biaya di awal, sebuah jebakan yang dikenal sebagai sunk cost fallacy."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Cara membungkus informasi dan angka jangkar"
      },
      {
        "type": "paragraph",
        "text": "Keputusan kita juga sangat peka terhadap cara pilihan dibingkai atau framing. Daging giling yang diberi label 85 persen bebas lemak jauh lebih laris daripada daging yang sama persis ketika dilabeli mengandung 15 persen lemak. Operasi medis dengan tingkat keberhasilan 90 persen terasa jauh lebih meyakinkan bagi pasien daripada penjelasan bahwa risiko kegagalannya 10 persen. Secara logika dua kalimat itu identik, tetapi reaksi emosional yang dipicunya bertolak belakang."
      },
      {
        "type": "paragraph",
        "text": "Di samping pembingkaian, ada pula efek jangkar atau anchoring. Angka pertama yang kita lihat, bahkan bila kita sadar angka itu sembarangan, diam-diam menjadi patokan bagi perkiraan kita selanjutnya. Itulah sebabnya di pasar belanja daring maupun restoran, penjual sengaja menaruh harga coret yang sangat tinggi di samping harga jual, atau menaruh satu menu super mahal di bagian atas daftar. Menu mahal itu mungkin jarang dipesan, tetapi ia membuat menu di bawahnya mendadak terasa wajar dan murah."
      },
      {
        "type": "paragraph",
        "text": "Hal serupa terjadi dalam urusan tabungan dan keputusan jangka panjang lewat bias masa kini. Manusia cenderung menilai sangat tinggi kenikmatan yang bisa dirasakan hari ini dan meremehkan manfaat besar yang baru datang lima tahun lagi. Kita sering sangat bersemangat berencana mulai menabung atau berolahraga bulan depan, lalu ketika bulan depan benar-benar menjadi hari ini, dorongan kenikmatan cepat kembali menang."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Mengubah lingkungan pilihan lebih efektif daripada mengandalkan tekad"
      },
      {
        "type": "paragraph",
        "text": "Karena mengetahui bahwa kesadaran saja jarang cukup untuk melawan kebiasaan otak yang otomatis, Richard Thaler dan Cass Sunstein mengembangkan gagasan arsitektur pilihan dan dorongan halus atau nudge. Daripada terus menceramahi orang agar rajin menabung dana pensiun, sistem yang lebih efektif adalah menetapkan potongan tabungan otomatis begitu gaji masuk, sambil tetap memberi kebebasan penuh bagi pekerja untuk mengubah atau menghentikannya kapan saja. Hasilnya di berbagai negara sangat mencolok: tingkat partisipasi tabungan melonjak drastis tanpa memaksa siapa pun."
      },
      {
        "type": "paragraph",
        "text": "Di tingkat pribadi, prinsip yang sama bisa langsung dipakai tanpa perlu menunggu kebijakan pemerintah. Jika kamu tahu dirimu mudah tergoda belanja impulsif larut malam, menghapus data kartu dari aplikasi belanja dan memberi jeda tunggu empat puluh delapan jam sebelum membeli barang non-pokok jauh lebih manjur daripada berjanji dalam hati untuk lebih hemat. Jika kamu ingin rutin berlatih soal setiap pagi, meletakkan buku catatan di atas meja sejak malam sebelumnya dan mematikan notifikasi media sosial memangkas gesekan kecil yang sering menggagalkan niat baik."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Menyadari batas bias tanpa merendahkan akal sehat"
      },
      {
        "type": "paragraph",
        "text": "Walau daftar bias psikologis itu panjang, penting untuk diingat bahwa pintasan mental atau heuristik tidak diciptakan alam untuk menjebak kita. Dalam sebagian besar keputusan cepat sehari-hari, pintasan otak justru sangat efisien dan menghemat energi. Kita tidak mungkin menghitung nilai guna marginal setiap kali memilih merek sabun atau menentukan rute pulang kerja."
      },
      {
        "type": "paragraph",
        "text": "Tujuan mempelajari ekonomi perilaku adalah mengetahui kapan pintasan cepat itu boleh dibiarkan bekerja, dan kapan kita wajib memperlambat langkah karena taruhannya besar: mengambil utang rumah, memilih jalur karier, menandatangani kontrak jangka panjang, atau menimbang kebijakan publik. Di momen-momen penting itulah kita perlu berhenti sejenak, menuliskan angkanya secara polos tanpa label promo atau harga coret, lalu bertanya dengan kepala dingin: apakah Rp80.000 tetap bernilai sama di kedua tangan saya hari ini?"
      }
    ]
  },
  {
    "id": 4,
    "title": "Mengelola Keuangan Pribadi agar Berkelanjutan",
    "summary": "Cara menata arus kas, dana darurat, perlindungan risiko, dan tujuan jangka panjang agar keputusan karier maupun hidup tidak terus disandera rasa cemas menjelang akhir bulan.",
    "categories": [
      "Fundamental",
      "Mindset",
      "Ekonomi"
    ],
    "readTime": 5,
    "depth": "analitis",
    "contentBlocks": [
      {
        "type": "paragraph",
        "text": "Banyak orang baru menyadari betapa rapuhnya susunan keuangan mereka justru setelah gaji naik dua kali lipat, jauh lebih sering daripada saat penghasilan sedang turun. Anehnya, rasa lega yang semula dibayangkan hampir tidak pernah bertahan lebih dari tiga bulan. Begitu penghasilan bertambah, tempat tinggal ikut naik kelas, cicilan kendaraan terasa mulai terjangkau, langganan kecil bertambah di sana-sini, dan tanpa terasa napas keuangan menjelang tanggal dua puluh lima tetap sama pendeknya seperti tiga tahun sebelumnya. Fenomena ini sering disebut inflasi gaya hidup, dan ia terjadi diam-diam hampir tanpa niat boros."
      },
      {
        "type": "paragraph",
        "text": "Sebagian besar kesulitan keuangan pribadi di usia produktif sebenarnya jarang berasal dari satu pembelian mewah yang besar. Ia lebih sering lahir dari ketiadaan sistem yang jelas. Ketika seluruh uang masuk dan keluar bercampur di dalam satu rekening yang sama, otak kita tidak pernah benar-benar tahu berapa bagian yang memang boleh dipakai hari ini dan berapa bagian yang sebenarnya adalah milik masa depan kita sendiri atau milik tagihan tahunan yang hanya muncul setahun sekali."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Memahami arus kas sebelum memikirkan instrumen investasi"
      },
      {
        "type": "paragraph",
        "text": "Kesalahan paling umum yang sering terjadi pada pekerja muda adalah melompat terlalu cepat ke topik investasi, sibuk membandingkan imbal hasil reksa dana, saham, atau aset berisiko tinggi, sementara arus kas bulanannya sendiri belum terpetakan. Padahal di atas kertas maupun di kehidupan nyata, seberapa besar sisa penghasilan yang sanggup kamu sisihkan secara konsisten setiap bulan jauh lebih menentukan nasib lima tahun ke depan daripada selisih imbal hasil dua atau tiga persen per tahun."
      },
      {
        "type": "paragraph",
        "text": "Langkah awal yang paling jujur dan membumi adalah mencatat pengeluaran nyata selama dua bulan penuh tanpa menghakimi diri sendiri. Jangan mulai dari anggaran ideal yang terlalu ketat hingga sulit dijalani. Lihat saja kenyataan: berapa persen habis untuk kebutuhan wajib seperti tempat tinggal, makan harian, transportasi, dan dukungan keluarga; berapa persen lari ke cicilan tetap; dan berapa persen menguap ke pengeluaran kecil yang sering tidak terasa. Dari potret nyata itu barulah kita bisa membagi aliran uang sejak hari pertama gaji masuk, idealnya ke rekening terpisah agar uang untuk kebutuhan harian tidak bercampur dengan simpanan."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Dana darurat sebagai ruang bernapas untuk keputusan hidup"
      },
      {
        "type": "paragraph",
        "text": "Sebelum mengejar pertumbuhan aset yang nilainya bisa naik turun, ada satu bantalan yang jauh lebih besar pengaruhnya bagi ketenangan hidup: dana darurat. Ukurannya tidak harus langsung sempurna dalam sekejap. Bagi yang masih lajang dan belum menanggung keluarga, target awal yang realistis adalah tiga hingga enam kali pengeluaran wajib bulanan. Bagi yang sudah berkeluarga atau penghasilannya tidak tetap, target enam hingga dua belas kali pengeluaran wajib memberi rasa aman yang jauh lebih kokoh."
      },
      {
        "type": "paragraph",
        "text": "Manfaat dana darurat jauh melampaui urusan mesin motor rusak atau biaya berobat mendadak. Dana darurat adalah alat yang menjaga kemerdekaan berpikir seseorang di dunia kerja. Orang yang tidak punya simpanan sama sekali terpaksa menerima lingkungan kerja yang merusak kesehatan mental, takut menegur pelanggaran etika, atau harus mengambil pinjaman berbunga tinggi saat jeda antarpekerjaan. Sebaliknya, memiliki bantalan kas likuid di tabungan terpisah atau instrumen pasar uang berisiko rendah memberi kamu waktu beberapa bulan untuk mengambil keputusan karier dengan kepala dingin, bukan dengan rasa panik."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Utang, perlindungan risiko, dan arah jangka panjang"
      },
      {
        "type": "paragraph",
        "text": "Dalam keuangan yang sehat, ada perbedaan tajam antara utang yang membantu membangun aset jangka panjang dengan syarat cicilan terukur, dan utang konsumtif berbunga tinggi yang memakan penghasilan bulan-bulan mendatang demi barang yang nilainya langsung susut. Patokan praktis yang banyak dipakai perencana keuangan adalah menjaga total seluruh cicilan bulanan tidak melewati 30 persen dari penghasilan bersih, dan sebisa mungkin menghindari skema beli sekarang bayar nanti untuk pengeluaran harian seperti makanan atau pakaian."
      },
      {
        "type": "paragraph",
        "text": "Perlindungan dasar seperti jaminan kesehatan aktif juga sering dianggap remeh saat usia masih dua puluhan dan tubuh terasa selalu bugar. Padahal satu peristiwa rawat inap tanpa perlindungan bisa menghapus hasil tabungan lima tahun dalam seminggu. Pastikan perlindungan kesehatan dasar beres lebih dulu, dan pertimbangkan asuransi jiwa murni hanya bila sudah ada anggota keluarga yang hidupnya bergantung langsung pada penghasilanmu."
      },
      {
        "type": "paragraph",
        "text": "Barulah setelah arus kas teratur, dana darurat mulai terisi, dan perlindungan dasar aman, investasi jangka panjang bisa bekerja tanpa sering diganggu. Di tahap ini, kesederhanaan biasanya mengalahkan kerumitan. Menetapkan tujuan jelas berdasarkan jangka waktu, seperti dana pendidikan tiga tahun lagi di instrumen stabil dan dana pensiun lima belas tahun lagi di instrumen pertumbuhan yang terdiversifikasi, membuat kita tidak mudah panik setiap kali berita pasar sedang bergejolak."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Keberlanjutan yang realistis bagi berbagai tingkat penghasilan"
      },
      {
        "type": "paragraph",
        "text": "Penting untuk jujur mengakui bahwa nasihat keuangan populer seperti aturan pembagian 50-30-20 tidak selalu bisa diterapkan mentah-mentah oleh semua orang. Seseorang yang baru mulai bekerja dengan upah minimum regional sambil membantu kebutuhan orang tua di kampung tentu tidak bisa langsung menyisihkan 20 persen setiap bulan tanpa menyiksa diri. Dalam kondisi sempit seperti itu, keberhasilan finansial tidak diukur dari persentase baku, melainkan dari dua hal yang jauh lebih nyata: tidak terjebak utang konsumtif berbunga mencekik, sambil terus menginvestasikan waktu dan energi untuk meningkatkan keterampilan agar penghasilan bisa tumbuh dalam dua atau tiga tahun ke depan."
      },
      {
        "type": "paragraph",
        "text": "Mengelola keuangan agar berkelanjutan pada akhirnya bertujuan membuat uang berhenti menjadi sumber kecemasan harian. Sistem yang baik tidak menuntut kamu menghitung setiap gelas es teh seumur hidup; sistem yang baik mengatur alur otomatis di awal bulan, menjaga jarak aman dari gaya hidup yang dipaksakan, dan menyisakan cukup ruang agar kamu bisa bekerja, belajar, dan membantu orang-orang terdekat dengan tenang."
      }
    ]
  },
  {
    "id": 5,
    "title": "Manajemen Beban Kognitif saat Menghadapi Ujian",
    "summary": "Memahami kapasitas memori kerja manusia di bawah tekanan waktu, mengapa peserta sering buntu pada soal yang sebenarnya ia kuasai, dan cara menjaga kejernihan hingga nomor terakhir.",
    "categories": [
      "Strategi Tes",
      "Cognitive Tools"
    ],
    "readTime": 6,
    "depth": "analitis",
    "contentBlocks": [
      {
        "type": "paragraph",
        "text": "Hampir setiap peserta seleksi panjang seperti SKD 110 soal atau TBS LPDP pernah mengalami kejadian yang sama. Pada dua puluh nomor pertama, pikiran masih sangat tajam dan hitungan berjalan mulus. Memasuki menit keenam puluh, ketika layar mulai menampilkan bacaan panjang atau tabel angka dengan lima opsi yang mirip, mata masih bergerak menyusuri huruf dari kiri ke kanan, tetapi otak seperti menolak memproses maknanya. Kamu membaca paragraf yang sama sampai tiga kali, waktu terus berkurang, dan soal yang seharusnya mudah dijawab di rumah mendadak terasa seperti dinding beton."
      },
      {
        "type": "paragraph",
        "text": "Kejadian itu jarang berarti kamu kurang pintar atau kurang hafal materi. Yang sebenarnya sedang terjadi di dalam kepalamu adalah penuhnya memori kerja. Di dalam psikologi pendidikan, John Sweller merumuskan fenomena ini lewat Teori Beban Kognitif. Memori jangka panjang manusia nyaris tidak terbatas kapasitasnya, tetapi memori kerja, yakni ruang meja kecil di otak tempat kita mengolah informasi baru secara sadar, kapasitasnya sangat sempit. Dalam satu saat, meja kerja mental kita rata-rata hanya sanggup menahan sekitar empat potong informasi baru sekaligus sebelum potongan lama mulai jatuh ke lantai."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Tiga jenis beban yang berebut ruang di kepala"
      },
      {
        "type": "paragraph",
        "text": "Agar kita bisa mengelola energi otak selama ujian, kita perlu membedakan tiga jenis beban yang mengisi memori kerja pada waktu bersamaan."
      },
      {
        "type": "formula",
        "latex": "Beban Total = Beban Intrinsik + Beban Ekstrinsik + Beban Konstruktif"
      },
      {
        "type": "paragraph",
        "text": "Beban intrinsik adalah tingkat kerumitan alami dari soal itu sendiri, misalnya menghitung perbandingan dua variabel atau menghubungkan tiga premis silogisme. Beban ini tidak bisa dihapus begitu saja, hanya bisa diperingan lewat latihan sebelumnya agar pola dasarnya sudah tersimpan rapi di memori jangka panjang. Beban konstruktif adalah tenaga sadar yang dipakai otak untuk menyusun hubungan makna dan menarik kesimpulan yang tepat. Inilah beban baik yang ingin kita beri ruang seluas mungkin."
      },
      {
        "type": "paragraph",
        "text": "Masalah besarnya adalah beban ekstrinsik: segala kebisingan mental yang memakan ruang meja kerja tanpa sedikit pun membantu menjawab soal. Di ruang ujian, beban ekstrinsik muncul dalam wujud yang sangat akrab: melirik hitungan mundur setiap sepuluh detik, masih menyesali soal nomor dua belas yang tadi meragukan, mencoba menghitung perkalian tiga digit sepenuhnya di dalam kepala tanpa menulisnya di kertas buram, atau membaca teks panjang tanpa lebih dulu mengetahui apa yang ditanyakan soal."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Kebiasaan kecil yang mengosongkan memori kerja"
      },
      {
        "type": "paragraph",
        "text": "Karena ukuran memori kerja hampir sama pada sebagian besar orang dewasa, perbedaan skor tinggi di ujian berbatas waktu sering kali ditentukan oleh seberapa rapi peserta membuang beban ekstrinsik. Beberapa kebiasaan operasional berikut bekerja langsung menurunkan kepenuhan otak selama pengerjaan berlangsung."
      },
      {
        "type": "list",
        "items": [
          "Pindahkan hitungan dan syarat logika ke kertas buram secepat mungkin. Menahan empat syarat posisi duduk atau tiga persamaan di kepala adalah pemborosan energi tercepat; begitu ditulis dengan simbol ringkas, meja kerja otak langsung kembali lega.",
          "Baca pertanyaan inti sebelum membaca wacana panjang. Pada soal bacaan verbal maupun studi kasus data, mengetahui apa yang dicari membuat otak menyaring kalimat relevan sejak baris pertama, tanpa perlu menghafal seluruh detail yang tidak ditanyakan.",
          "Terapkan batas berhenti sementara pada soal yang macet. Jika dalam 45 sampai 60 detik kamu belum menemukan jalur penyelesaian pada soal hitungan atau logika, pilih jawaban terbaik sementara, tandai ragu, lalu pindah. Mengotot tiga menit pada satu soal mencuri waktu sekaligus merusak ketenangan untuk lima soal berikutnya.",
          "Kelompokkan keputusan melalui eliminasi opsi. Mencoret dua atau tiga opsi yang jelas melanggar syarat soal memperkecil pilihan dari lima menjadi dua, sehingga beban pembandingan turun drastis.",
          "Gunakan jeda mikro lima detik setiap pergantian subtes atau setiap dua puluh lima soal. Menarik napas pelan dan mengendurkan bahu sebelum masuk ke kelompok soal baru membantu memutus sisa kecemasan dari soal sebelumnya."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Mengapa latihan dengan tempo nyata mengubah kapasitas otak"
      },
      {
        "type": "paragraph",
        "text": "Satu alasan mengapa peserta yang rajin berlatih jauh lebih tenang di hari ujian bukanlah karena mereka menghafal bocoran soal, melainkan karena proses yang disebut otomatisasi skema. Saat pertama kali belajar perbandingan berbalik nilai atau silogisme ekuivalensi, hampir seluruh memori kerjamu habis hanya untuk mengingat rumusnya. Setelah kamu mengerjakannya berkali-kali hingga polanya melekat otomatis, rumus itu turun ke memori jangka panjang dan hampir tidak lagi memakan ruang meja kerja. Akibatnya, seluruh ruang sadar di kepalamu bebas dipakai untuk membaca jebakan bahasa atau variasi baru pada soal."
      },
      {
        "type": "paragraph",
        "text": "Contoh paling nyata dari kepenuhan beban ekstrinsik bisa dilihat pada soal penalaran analitis yang berisi enam nama dan lima syarat urutan tempat duduk. Peserta yang memaksakan diri memutar seluruh enam nama itu di dalam kepala biasanya lupa syarat pertama begitu selesai membaca syarat keempat, lalu membaca ulang soal dari awal sampai tiga kali dan menghabiskan dua menit lebih. Peserta yang segera menggambar enam kotak kecil di kertas buram, menulis huruf inisial tiap nama, lalu mencoret posisi yang terlarang memindahkan separuh beban kerja dari kepalanya ke atas kertas. Soal yang sama mendadak terasa dua kali lebih ringan dan selesai dalam empat puluh detik."
      },
      {
        "type": "paragraph",
        "text": "Faktor fisik sebelum masuk ruang ujian juga punya dampak yang langsung terukur terhadap memori kerja. Kurang tidur satu malam penuh demi begadang menghafal rangkuman justru menyusutkan kapasitas memori kerja pada keesokan paginya jauh lebih parah daripada sedikit materi tambahan yang baru dibaca pukul dua dini hari. Demikian pula sarapan yang terlalu berat oleh gula sederhana bisa memicu rasa kantuk tajam tepat di pertengahan sesi ujian."
      },
      {
        "type": "paragraph",
        "text": "Ujian panjang pada dasarnya menguji ketahanan fokus sama besarnya dengan penguasaan konsep. Ketika kamu berhenti memaksa kepala menanggung hal-hal yang seharusnya dicatat di kertas, berhenti membawa penyesalan soal lama ke nomor berikutnya, dan menghormati batas kapasitas otakmu sendiri, soal nomor sembilan puluh akan terasa jauh lebih jernih daripada yang biasanya dialami peserta yang berlari tanpa ritme."
      }
    ]
  }
];

function normalizeSupabaseArtifact(row: any): ArtifactItem {
  return {
    id: row.id,
    title: String(row.title ?? "Bacaan Konseptual"),
    summary: String(row.summary ?? ""),
    image: row.image || undefined,
    categories: Array.isArray(row.categories) ? row.categories : [],
    readTime: Number(row.read_time ?? row.readTime) || 5,
    depth: String(row.depth ?? "analitis"),
    contentBlocks: Array.isArray(row.content_blocks ?? row.contentBlocks)
      ? (row.content_blocks ?? row.contentBlocks)
      : [],
  };
}

export function loadLocalReadArtifactIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KIPRAH_STORAGE_KEYS.readArtifacts);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export function saveLocalReadArtifactId(artifactId: string | number): string[] {
  const existing = new Set(loadLocalReadArtifactIds());
  existing.add(String(artifactId));
  const list = Array.from(existing);
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(KIPRAH_STORAGE_KEYS.readArtifacts, JSON.stringify(list));
    } catch {
      // ignore storage errors
    }
  }
  return list;
}

export async function fetchArtifactsCatalog(userId?: string | null): Promise<{
  artifacts: ArtifactItem[];
  readIds: string[];
}> {
  let artifacts = DEFAULT_ARTIFACTS;
  let readIds = loadLocalReadArtifactIds();
  if (typeof navigator !== "undefined" && navigator.onLine === false) return { artifacts, readIds };

  try {
    const artifactsQuery = withTimeout(
      supabase.from("artifacts").select("*").order("id", { ascending: true }),
      3000,
    ).catch(() => ({ data: null, error: true }));

    const readQuery =
      userId && userId !== "guest"
        ? withTimeout(
            supabase
              .from("user_read_artifacts")
              .select("artifact_id")
              .eq("user_id", userId),
            3000,
          ).catch(() => ({ data: null }))
        : Promise.resolve({ data: null });

    const [artifactsRes, readRes] = await Promise.all([artifactsQuery, readQuery]);

    if (!artifactsRes.error && artifactsRes.data && artifactsRes.data.length > 0) {
      artifacts = artifactsRes.data.map(normalizeSupabaseArtifact);
    }

    if (readRes.data && readRes.data.length > 0) {
      const merged = new Set([
        ...readIds,
        ...readRes.data.map((r: { artifact_id: string | number }) =>
          String(r.artifact_id),
        ),
      ]);
      readIds = Array.from(merged);
    }
  } catch {
    // fallback gracefully to local defaults
  }

  return { artifacts, readIds };
}

export async function markArtifactAsRead(
  artifactId: string | number,
  userId?: string | null,
): Promise<string[]> {
  const updated = saveLocalReadArtifactId(artifactId);
  if (userId && userId !== "guest") {
    try {
      await supabase
        .from("user_read_artifacts")
        .upsert(
          { user_id: userId, artifact_id: artifactId },
          { onConflict: "user_id,artifact_id" },
        );
    } catch {
      // ignore remote sync error when offline
    }
  }
  return updated;
}
