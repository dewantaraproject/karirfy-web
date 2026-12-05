import type { ModuleExample } from "../../types/modules";

// Auto-extracted 45 TKP items (#66-#110) from Tryout SKD CPNS Paket 1 with full 5->1 rubrics.
export const PHASE9_TKP_CASES: Record<string, ModuleExample[]> = {
  "mod-37-skd-tkp-pelayanan": [
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #68",
      "timeTargetSec": 45,
      "problem": "Seorang pemilik usaha kuliner telah mengantongi surat keterangan domisili dan rekomendasinya dari kelurahan sesuai daftar cek di situs dinas, namun saat menyerahkan berkas ke meja Anda, ternyata ada aturan baru pekan ini yang mensyaratkan denah lokasi berstempel kecamatan. Pemohon kecewa karena sudah mengambil cuti kerja demi mengurus izin hari itu. Tindakan Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Memverifikasi seluruh dokumen yang sudah lengkap sementara surat kecamatan cukup disusulkan melalui kanal unggah daring terverifikasi.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "B",
          "text": "Menjelaskan adanya pembaruan aturan minggu ini secara sopan dan memeriksa dokumen lainnya sebelum pemohon ke unit kecamatan.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Empatik dan memeriksa sebagian berkas, namun tetap memaksa pemohon pulang-pergi di tengah hari kerja."
        },
        {
          "id": "C",
          "text": "Menunjukkan salinan surat edaran syarat terbaru di papan informasi, lalu membantu mengecek kesiapan lampiran kelurahannya.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Memberi dasar aturan secara formal, tetapi kurang solutif atas keterlambatan pembaruan informasi situs dinas."
        },
        {
          "id": "D",
          "text": "Menyampaikan bahwa pemeriksaan berkas hanya berjalan setelah pemohon membawa lampiran lengkap dalam satu map fisik baru.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Kaku berpegang pada map lengkap tanpa melihat kekosongan pembaruan informasi di portal resmi."
        },
        {
          "id": "E",
          "text": "Meminta pemohon mendaftar ulang nomor antrean daring apabila berkas denah berstempel kecamatan sudah diperoleh nantinya.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Meminta pemohon mengulang proses antrean dari awal karena perubahan aturan internal."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi A): Menerima berkas utama yang sudah sah agar pemohon tidak dirugikan akibat informasi situs yang belum sinkron sekaligus memberi jalur susulan tertib.",
        "Pembeda Skor 5 vs Skor 4 (Opsi B): Empatik dan memeriksa sebagian berkas, namun tetap memaksa pemohon pulang-pergi di tengah hari kerja.",
        "Hindari Skor Terendah (Opsi E): Meminta pemohon mengulang proses antrean dari awal karena perubahan aturan internal."
      ],
      "answer": "`Opsi A` (Skor 5 · Pelayanan Publik: Penyelarasan Syarat Antar-Unit Perizinan)",
      "shortcutNote": "Bandingkan Opsi A (Skor 5: proaktif & sistemik) vs Opsi B (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #69",
      "timeTargetSec": 45,
      "problem": "Mesin pemindai berkas berkecepatan tinggi di loket legalisasi sertifikat tiba-tiba rusak mengalami selip kertas berulang ketika puluhan mahasiswa dan pelamar kerja mengantre untuk legalisasi batas akhir sore ini. Teknisi vendor baru dapat hadir paling cepat dua jam lagi. Langkah paling tepat Anda lakukan adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menyampaikan pengumuman kerusakan alat di papan info aula sambil menawari pemohon menjadwalkan ulang pengambilan cap besok.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Meminta warga menunda keesokan hari padahal batas lamaran jatuh sore itu."
        },
        {
          "id": "B",
          "text": "Mengarahkan pemohon mengunggah mandiri berkas terfoto di laman resmi sambil menonaktifkan sementara layanan cetak loket.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Menghentikan layanan loket dan membebani pemohon di luar SOP pengesahan fisik."
        },
        {
          "id": "C",
          "text": "Menerima seluruh map berkas fisik lebih awal guna diperiksa kelengkapannya supaya langsung dipindai begitu teknisi tiba.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Tertib menerima map lebih awal, namun tetap membuat pemohon menunggu dua jam tanpa kepastian kelancaran perbaikan."
        },
        {
          "id": "D",
          "text": "Memindahkan sebagian berkas ke perangkat pemindai unit arsip belakang, sekaligus mengonfirmasi izin resmi kepala seksi.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Sigap mencari mesin cadangan lintas unit, tetapi berisiko menambah waktu tunggu izin pinjam dan perpindahan berkas."
        },
        {
          "id": "E",
          "text": "Mengaktifkan alat pindai cadangan berbasis aplikasi foto tablet kerja sehingga seluruh berkas legalisasi selesai tepat waktu.",
          "score": 5,
          "isCorrect": true
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi E): Langsung menggerakkan perangkat cadangan terstandar di tempat tanpa memindah tumpukan antrean atau menunggu teknisi vendor sehingga tenggat sore pelamar terselamatkan.",
        "Pembeda Skor 5 vs Skor 4 (Opsi D): Sigap mencari mesin cadangan lintas unit, tetapi berisiko menambah waktu tunggu izin pinjam dan perpindahan berkas.",
        "Hindari Skor Terendah (Opsi A): Meminta warga menunda keesokan hari padahal batas lamaran jatuh sore itu."
      ],
      "answer": "`Opsi E` (Skor 5 · Pelayanan Publik: Kontinuitas Verifikasi Saat Alat Pindai Rusak)",
      "shortcutNote": "Bandingkan Opsi E (Skor 5: proaktif & sistemik) vs Opsi D (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #72",
      "timeTargetSec": 45,
      "problem": "Seorang mantan buruh tani berusia lanjut gagal lolos tahap pemindaian sidik jari elektronik sebanyak empat kali untuk aktivasi buku pensiun daerah karena permukaan jarinya sangat kering dan menipis akibat kerja kasar puluhan tahun. Petugas loket sebelah menyarankan agar ia mencoba ulang besok pagi. Tindakan paling tepat Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Mengajak pemohon membasuh tangan dulu sebelum menempuh proses verifikasi manual terukur berpedoman ketentuan kantor dinas.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Empatik dan berinisiatif prosedur manual, namun kurang menegaskan dasar autentikasi resmi pengganti biometrik sidik jari."
        },
        {
          "id": "B",
          "text": "Mengulangi pemindaian sidik jari dengan menekan tangan pemohon lebih kuat ke alat baca agar pola garis kulit bisa tertangkap.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Memaksakan cara mekanis berisiko tidak nyaman dan tetap gagal terbaca."
        },
        {
          "id": "C",
          "text": "Meminta lansia tersebut datang kembali awal pekan depan sesudah memakai pelembap kulit tangan secara rutin beberapa hari.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Menyuruh lansia bolak-balik minggu depan tanpa solusi hari itu."
        },
        {
          "id": "D",
          "text": "Menggunakan metode autentikasi cadangan sah seperti pindai iris atau berita acara foto wajah agar aktivasi selesai hari ini.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "E",
          "text": "Menjelaskan kendala teknis sensitivitas mesin pindai kepada pemohon dan membantunya menjadwalkan pemeriksaan di cabang lain.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Ramah mengkomunikasikan masalah mesin, tetapi membebani lansia berpindah cabang."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi D): Memanfaatkan kanal verifikasi alternatif resmi yang sah sehingga keterbatasan fisik warga lanjut usia terakomodasi tuntas dalam satu kali kunjungan.",
        "Pembeda Skor 5 vs Skor 4 (Opsi A): Empatik dan berinisiatif prosedur manual, namun kurang menegaskan dasar autentikasi resmi pengganti biometrik sidik jari.",
        "Hindari Skor Terendah (Opsi C): Menyuruh lansia bolak-balik minggu depan tanpa solusi hari itu."
      ],
      "answer": "`Opsi D` (Skor 5 · Pelayanan Publik: Solusi Gagal Pindai Sidik Jari Lansia)",
      "shortcutNote": "Bandingkan Opsi D (Skor 5: proaktif & sistemik) vs Opsi A (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #73",
      "timeTargetSec": 45,
      "problem": "Beberapa pekerja bongkar muat kapal malam hari meminta agar kartu tanda kelayakan kerja mereka dapat diambil pukul tujuh pagi sebelum loket resmi buka atau dititipkan lewat perwakilan regu karena mereka harus kembali tidur sebelum jadwal bongkar malam berikutnya. Di sisi lain, prosedur mensyaratkan verifikasi tanda terima asli pemiliknya. Sikap tepat Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Meminta pekerja bersangkutan mengatur waktu pengambilan dokumen secara langsung antara pukul delapan pagi hingga sore hari.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Memaksakan jam reguler tanpa adaptasi kondisi pekerja shift."
        },
        {
          "id": "B",
          "text": "Membuka jendela pengambilan pagi terukur berbasis surat kuasa resmi bermeterai dengan pengecekan KTP asli pekerja shift.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "C",
          "text": "Menerima penitipan berkas lewat rekan kerja satu regu agar pengurusan kartu selesai meski tanpa pemeriksaan ulang penerima.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Melonggarkan serah terima dokumen tanpa dasar kuasa dan verifikasi sah."
        },
        {
          "id": "D",
          "text": "Menampung usulan pembukaan jam layanan pagi pada catatan aduan, lalu melaporkannya pada rapat pimpinan akhir bulan ini.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Menyalurkan aspirasi ke rapat pimpinan, namun lambat menyelesaikan jadwal kerja malam minggu ini."
        },
        {
          "id": "E",
          "text": "Menyediakan layanan pengambilan lewat loker mandiri berkode rahasia setelah disetujui kepala unit pelayanan dokumen kantor.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Mencari inovasi loker mandiri yang baik, tetapi baru berjalan setelah persetujuan pengadaan dan belum menjawab kebutuhan besok pagi."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi B): Memberikan kepastian akses lewat mekanisme resmi berjaminan identitas (surat kuasa sah + KTP) atau jendela loket terukur sesuai aturan keamanan dokumen.",
        "Pembeda Skor 5 vs Skor 4 (Opsi E): Mencari inovasi loker mandiri yang baik, tetapi baru berjalan setelah persetujuan pengadaan dan belum menjawab kebutuhan besok pagi.",
        "Hindari Skor Terendah (Opsi C): Melonggarkan serah terima dokumen tanpa dasar kuasa dan verifikasi sah."
      ],
      "answer": "`Opsi B` (Skor 5 · Pelayanan Publik: Fleksibilitas Pengambilan Dokumen Pekerja Shift)",
      "shortcutNote": "Bandingkan Opsi B (Skor 5: proaktif & sistemik) vs Opsi E (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #75",
      "timeTargetSec": 45,
      "problem": "Menjelang pembukaan tahun ajaran, berkas permohonan rekomendasi beasiswa daerah yang masuk ke unit Anda melonjak hingga tiga kali lipat dari biasanya. Standar pelayanan menetapkan waktu selesai maksimal lima hari kerja. Jika dikerjakan dengan ritme normal, berkas baru tuntas delapan hari, sedangkan kerja tergesa rawan meloloskan dokumen tidak valid. Respons paling tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menyederhanakan tahap cek hanya pada kartu identitas utama serta surat keterangan tidak mampu demi memenuhi target lima hari.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Memangkas syarat verifikasi substansial demi mengejar tenggat berisiko meloloskan berkas tidak sah dan merugikan penerima yang berhak."
        },
        {
          "id": "B",
          "text": "Memprioritaskan pemeriksaan berkas yang lebih awal masuk saat ini, lalu memproses berkas gelombang berikutnya pekan depan.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Tertib mengikuti urutan masuk, namun kurang inisiatif mengatasi lonjakan musiman yang sudah terlihat jelas di depan mata."
        },
        {
          "id": "C",
          "text": "Menambah jam pemeriksaan bersama rekan seksi selama pekan pendaftaran dan membagi berkas harian untuk mengejar batas waktu.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Menunjukkan dedikasi kerja tinggi mengejar standar waktu, namun penambahan jam tanpa pembenahan alur dan daftar cek rawan kelelahan staf."
        },
        {
          "id": "D",
          "text": "Mengumumkan pembaruan estimasi waktu layanan menjadi delapan hari kerja pada papan kantor supaya pemohon mendapat kepastian.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Transparan memberi kepastian estimasi, tetapi langsung menurunkan standar waktu tanpa berupaya mengoptimalkan kapasitas tim terlebih dahulu."
        },
        {
          "id": "E",
          "text": "Mengusulkan pembagian klaster pemeriksa memakai daftar cek baku agar verifikasi akurat dengan progres berkas jelas bagi warga.",
          "score": 5,
          "isCorrect": true
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi E): Memadukan penataan alur kerja sistematis dengan alat kontrol mutu yang konsisten serta keterbukaan status layanan kepada masyarakat.",
        "Pembeda Skor 5 vs Skor 4 (Opsi C): Menunjukkan dedikasi kerja tinggi mengejar standar waktu, namun penambahan jam tanpa pembenahan alur dan daftar cek rawan kelelahan staf.",
        "Hindari Skor Terendah (Opsi A): Memangkas syarat verifikasi substansial demi mengejar tenggat berisiko meloloskan berkas tidak sah dan merugikan penerima yang berhak."
      ],
      "answer": "`Opsi E` (Skor 5 · Pelayanan Publik: Ketepatan Standar Waktu Verifikasi)",
      "shortcutNote": "Bandingkan Opsi E (Skor 5: proaktif & sistemik) vs Opsi C (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #76",
      "timeTargetSec": 45,
      "problem": "Di posko pengaduan penerimaan peserta didik baru, seorang orang tua berbicara dengan nada tinggi karena anaknya tidak lolos jalur zonasi meski rumah mereka merasa dekat dengan sekolah. Antrean pengunjung lain mulai menoleh dan suasana ruang layanan menjadi tegang. Anda sedang bertugas sebagai petugas informasi utama. Langkah paling tepat yang Anda ambil adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Meminta petugas pengamanan mendampingi di dekat meja layanan dan membacakan petunjuk teknis penetapan jalur zonasi sekolah.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Menjaga ketertiban ruang tunggu, namun menghadirkan pengamanan terlalu dini dapat membuat pemohon merasa dihakimi alih-alih didengar."
        },
        {
          "id": "B",
          "text": "Mengajak pemohon ke ruang konsultasi tenang guna mendengar keluhan dahulu, lalu memeriksa koordinat hak sanggah.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "C",
          "text": "Menjelaskan bahwa hasil zonasi dihitung otomatis sistem pusat dengan batas wewenang posko daerah menyampaikan hasil tertera.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Bersifat defensif pada sistem otomatis tanpa membantu orang tua memahami data koordinat maupun mekanisme keberatan yang sah."
        },
        {
          "id": "D",
          "text": "Menyerahkan brosur alur pengaduan daring, lalu mempersilakan pemohon mengajukan keberatan lewat kanal web supaya lancar.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Menjaga kelancaran antrean, tetapi mengalihkan warga yang sedang emosional ke kanal daring tanpa klarifikasi awal kurang menenangkan."
        },
        {
          "id": "E",
          "text": "Menyapa secara terbuka di meja layanan untuk mengecek ulang jarak pada peta zonasi bersama pemohon serta hak sanggahnya resmi.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Tetap tenang dan informatif memeriksa data, tetapi pembahasan di meja terbuka masih berpotensi memicu ketegangan di depan pengunjung lain."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi B): Menjaga martabat pemohon dan kenyamanan antrean lewat ruang konsultasi tenang, memverifikasi fakta secara terbuka, dan memberi jalur sanggah sah.",
        "Pembeda Skor 5 vs Skor 4 (Opsi E): Tetap tenang dan informatif memeriksa data, tetapi pembahasan di meja terbuka masih berpotensi memicu ketegangan di depan pengunjung lain.",
        "Hindari Skor Terendah (Opsi C): Bersifat defensif pada sistem otomatis tanpa membantu orang tua memahami data koordinat maupun mekanisme keberatan yang sah."
      ],
      "answer": "`Opsi B` (Skor 5 · Pelayanan Publik: Penanganan Keluhan Emosional Orang Tua)",
      "shortcutNote": "Bandingkan Opsi B (Skor 5: proaktif & sistemik) vs Opsi E (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #88",
      "timeTargetSec": 45,
      "problem": "Lajur antrean uji kelayakan kendaraan angkutan barang di unit pelaksana teknis perhubungan terhenti hampir satu jam akibat gangguan kalibrasi alat ukur rem otomatis, sedangkan sopir truk di belakang mengeluh karena dikejar jadwal bongkar muat pelabuhan dan mulai menduga ada permainan prioritas di jalur dalam. Keputusan paling tepat Anda ambil adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Mengarahkan tim teknisi bekerja tenang di dalam ruang mesin sembari menjaga pintu gerbang antrean tertutup sampai uji pulih.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Menutup akses informasi ketika keresahan publik sedang meningkat."
        },
        {
          "id": "B",
          "text": "Meminta petugas loket pembantu memberi tahu urutan nomor antrean agar pengemudi di barisan depan bersiap masuk ke jalur.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Sekadar memanggil nomor tanpa menjelaskan akar penundaan satu jam."
        },
        {
          "id": "C",
          "text": "Menjelaskan gangguan kalibrasi terbuka ke pengemudi berikut estimasi waktu pulih agar urutan nomor terpotong terlayani awal.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "D",
          "text": "Membuka diskusi singkat di aula pendaftar guna membagikan jadwal estimasi perbaikan sembari meredam kekecewaan pengemudi.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Empatik berdialog dengan pengemudi, namun kurang memberi transparansi jadwal pemulihan alat dan kejelasan urutan uji."
        },
        {
          "id": "E",
          "text": "Mencatat nomor polisi truk yang terburu jadwal kapal untuk mendapat surat izin melintas sementara ke petugas gerbang.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Membantu pengemudi terburu tanpa menjaga batas kewenangan surat izin uji layak jalan."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi C): Menghapus kecurigaan pungutan atau pilih kasih lewat transparansi gangguan teknis langsung di ruang tunggu, perkiraan waktu pemulihan jujur, serta jaminan keadilan urutan antrean yang terpotong.",
        "Pembeda Skor 5 vs Skor 4 (Opsi D): Empatik berdialog dengan pengemudi, namun kurang memberi transparansi jadwal pemulihan alat dan kejelasan urutan uji.",
        "Hindari Skor Terendah (Opsi A): Menutup akses informasi ketika keresahan publik sedang meningkat."
      ],
      "answer": "`Opsi C` (Skor 5 · Pelayanan Publik: Keterbukaan Alasan Antrean Pemeriksaan Kendaraan)",
      "shortcutNote": "Bandingkan Opsi C (Skor 5: proaktif & sistemik) vs Opsi D (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #89",
      "timeTargetSec": 45,
      "problem": "Seorang warga pemilik nomor urut antrean delapan belas terlewat panggilannya selama lima menit karena harus menemani anaknya ke ruang laktasi di lantai samping. Saat ia kembali ke loket pada giliran nomor dua puluh dua, beberapa pengantre di belakang keberatan jika ia langsung masuk menyelip sebelum giliran mereka selesai diproses. Tindakan paling adil Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Meminta warga tersebut mengambil nomor antrean baru di mesin cetak pintu masuk supaya urutan pemohon lain tetap terjaga.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Menghukum warga kembali dari awal karena kebutuhan laktasi."
        },
        {
          "id": "B",
          "text": "Mempersilakan warga langsung duduk di depan loket segera, lalu memanggilnya sebelum nomor dua puluh tiga tanpa alasan.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Mendahulukan tanpa penjelasan memicu protes antrean lain."
        },
        {
          "id": "C",
          "text": "Memvalidasi alasan laktasi di loket agar nomor delapan belas masuk di jeda satu urutan berikutnya dengan keterangan terbuka.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "D",
          "text": "Menyediakan kursi tunggu samping secara santun sebelum memanggilnya kembali sesudah seluruh lima nomor berikutnya selesai.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Menjaga ketertiban antrean, tetapi menahan ibu menyusui selama lima antrean penuh padahal nomornya baru saja terlewat."
        },
        {
          "id": "E",
          "text": "Menanyakan kesepakatan bersama pengunjung di ruang tunggu apakah nomor delapan belas boleh diprioritaskan sesudah berkas ini.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Menyerahkan putusan ke ruang tunggu memicu ketegangan antarpemohon."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi C): Mempertimbangkan kebutuhan laktasi secara proporsional serta menjaga keadilan antrean lewat komunikasi terbuka dan jeda satu nomor terukur agar semua pihak merasa dihargai.",
        "Pembeda Skor 5 vs Skor 4 (Opsi D): Menjaga ketertiban antrean, tetapi menahan ibu menyusui selama lima antrean penuh padahal nomornya baru saja terlewat.",
        "Hindari Skor Terendah (Opsi A): Menghukum warga kembali dari awal karena kebutuhan laktasi."
      ],
      "answer": "`Opsi C` (Skor 5 · Pelayanan Publik: Kebijakan Antrean Nomor Terlewat Berhalangan)",
      "shortcutNote": "Bandingkan Opsi C (Skor 5: proaktif & sistemik) vs Opsi D (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #91",
      "timeTargetSec": 45,
      "problem": "Banjir bandang merendam dua kelurahan semalam dan menghanyutkan dokumen kependudukan puluhan warga yang pagi ini mengungsi ke aula kecamatan tanpa membawa kartu identitas maupun berkas fotokopi apa pun. Sebagian pengungsi membutuhkan bukti identitas darurat segera untuk mencairkan layanan obat kronis dan logistik keluarga. Langkah tepat Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Mengimbau pengungsi mengurus surat kehilangan massal ke kantor polisi terdekat lebih dahulu sebelum mendaftar cetak ulang.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Menuntut pengungsi mengurus surat kehilangan di luar posko menambah beban psikologis dan waktu."
        },
        {
          "id": "B",
          "text": "Membuka pos layanan biometrik terhubung server kependudukan di aula guna menerbitkan bukti identitas darurat sah cepat.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "C",
          "text": "Menunggu surutnya banjir di dua kelurahan terdampak agar pencocokan data kependudukan desa dilakukan lewat arsip warga.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Bersikap pasif menunggu banjir surut."
        },
        {
          "id": "D",
          "text": "Mencatat nama lengkap berikut alamat kepala keluarga di buku log posko untuk diteruskan langsung kepada dinas kependudukan.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Sigap mendata pengungsi di buku log untuk diteruskan ke dinas, namun lambat menyelesaikan kebutuhan bukti identitas mendesak hari ini."
        },
        {
          "id": "E",
          "text": "Membagikan formulir permohonan cetak ulang dokumen kependudukan secara gratis, lalu membimbing pengisiannya setelah tenang.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Membagikan formulir standar tidak membantu kondisi darurat pengungsian."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi B): Menghadirkan negara langsung di titik bencana lewat verifikasi server biometrik dan penerbitan identitas darurat sah di tempat sehingga akses obat dan logistik warga tidak terputus birokrasi dokumen hilang.",
        "Pembeda Skor 5 vs Skor 4 (Opsi D): Sigap mendata pengungsi di buku log untuk diteruskan ke dinas, namun lambat menyelesaikan kebutuhan bukti identitas mendesak hari ini.",
        "Hindari Skor Terendah (Opsi C): Bersikap pasif menunggu banjir surut."
      ],
      "answer": "`Opsi B` (Skor 5 · Pelayanan Publik: Pemulihan Dokumen Warga Terdampak Bencana Banjir)",
      "shortcutNote": "Bandingkan Opsi B (Skor 5: proaktif & sistemik) vs Opsi D (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #95",
      "timeTargetSec": 45,
      "problem": "Dinas ketenagakerjaan membuka pendaftaran bursa kerja dan pelatihan bersertifikat melalui situs web serta spanduk di alun-alun kota. Setelah pendaftaran ditutup pekan lalu, Anda menerima keluhan dari beberapa pemuda desa pinggiran bahwa mereka baru mengetahui informasi tersebut setelah kuota penuh karena sinyal internet wilayahnya sering tidak stabil. Langkah paling tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menyusun daftar kontak resmi seluruh perangkat desa, lalu mengirim pengumuman bursa kerja lebih awal ke papan informasi balai desa.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Membangun jejaring sebar informasi lewat perangkat desa, namun belum melengkapi dengan opsi pendaftaran luring bagi wilayah yang sulit mengakses situs web."
        },
        {
          "id": "B",
          "text": "Menyampaikan jadwal pelatihan gelombang berikutnya kepada pemuda desa yang melapor, lalu mencatat nomor telepon mereka untuk pengingat.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Responsif terhadap pelapor yang hadir, namun tidak membenahi sistem penyebaran informasi bagi ratusan warga desa lain yang mengalami kendala sama."
        },
        {
          "id": "C",
          "text": "Memperpanjang masa pengumuman pendaftaran di situs web dinas menjadi dua pekan supaya warga pinggiran punya waktu akses lebih lama.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Memberi kelonggaran waktu tayang di situs, tetapi belum mengatasi hambatan utama berupa keterbatasan konektivitas internet warga pinggiran."
        },
        {
          "id": "D",
          "text": "Mencatat masukan kendala sinyal internet tersebut pada laporan pelaksanaan acara dan meneruskannya ke dinas komunikasi terkait.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Sekadar meneruskan catatan jaringan ke dinas lain tanpa memperbaiki strategi publikasi layanan yang berada dalam kendali unit sendiri."
        },
        {
          "id": "E",
          "text": "Menggandeng kantor desa lewat siaran radio lokal pada gelombang depan, lalu membuka pendaftaran luring terbatas di tiap kecamatan.",
          "score": 5,
          "isCorrect": true
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi E): Menjawab kesenjangan akses secara menyeluruh lewat saluran informasi multisaluran yang menjangkau wilayah minim sinyal sekaligus membuka akses pendaftaran luring.",
        "Pembeda Skor 5 vs Skor 4 (Opsi A): Membangun jejaring sebar informasi lewat perangkat desa, namun belum melengkapi dengan opsi pendaftaran luring bagi wilayah yang sulit mengakses situs web.",
        "Hindari Skor Terendah (Opsi D): Sekadar meneruskan catatan jaringan ke dinas lain tanpa memperbaiki strategi publikasi layanan yang berada dalam kendali unit sendiri."
      ],
      "answer": "`Opsi E` (Skor 5 · Pelayanan Publik: Pemerataan Akses Informasi Desa Terpencil)",
      "shortcutNote": "Bandingkan Opsi E (Skor 5: proaktif & sistemik) vs Opsi A (Skor 4: baik namun masih parsial)."
    }
  ],
  "mod-38-skd-tkp-jejaring": [
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #81",
      "timeTargetSec": 45,
      "problem": "Tiga kontainer kopi rakyat milik koperasi binaan dinas Anda sempat tertahan pemeriksaan di pelabuhan karena kadar air biji melebihi ambang ekspor negara tujuan, padahal petugas pembina dinas pertanian merasa sudah melatih teknik penjemuran. Pihak balai karantina dan koperasi petani tampak saling melempar tanggung jawab atas selisih standar alat ukur kadar air tersebut. Sikap Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menunjuk pengawas internal dinas pertanian menilai alat ukur kadar air mana yang paling akurat dipakai sebagai patokan resmi.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Menilai sepihak tanpa melibatkan otoritas karantina."
        },
        {
          "id": "B",
          "text": "Mengajak pengurus koperasi menandatangani surat teguran kelalaian supaya mutu pengeringan panen berikutnya lebih diperhatikan.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Menyalahkan koperasi tanpa solusi alat ukur."
        },
        {
          "id": "C",
          "text": "Meminta balai karantina meloloskan ketiga kontainer tersebut dengan catatan perbaikan khusus pada pengiriman musim panen depan.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Meminta kompromi standar ekspor melanggar aturan perdagangan internasional."
        },
        {
          "id": "D",
          "text": "Mengadakan pertemuan tiga pihak mengkalibrasi alat ukur koperasi sehingga standar ekspor karantina seragam sebelum kirim.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "E",
          "text": "Menyusun daftar rincian keluhan pengurus koperasi mengenai selisih alat ukur sebelum diteruskan ke pihak karantina resmi.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Sigap meneruskan keluhan koperasi ke karantina, namun komunikasi satu arah tidak menyelesaikan kalibrasi alat bersama."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi D): Memulihkan kepercayaan dan kelancaran ekspor lewat mediasi tiga pihak yang menyentuh akar masalah teknis (kalibrasi bersama alat ukur sebelum pengiriman) bukan mencari pihak bersalah.",
        "Pembeda Skor 5 vs Skor 4 (Opsi E): Sigap meneruskan keluhan koperasi ke karantina, namun komunikasi satu arah tidak menyelesaikan kalibrasi alat bersama.",
        "Hindari Skor Terendah (Opsi B): Menyalahkan koperasi tanpa solusi alat ukur."
      ],
      "answer": "`Opsi D` (Skor 5 · Jejaring Kerja: Penyamaan Standar Mutu Ekspor Pertanian)",
      "shortcutNote": "Bandingkan Opsi D (Skor 5: proaktif & sistemik) vs Opsi E (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #83",
      "timeTargetSec": 45,
      "problem": "Dalam dengar pendapat publik, sebuah organisasi lingkungan mengkritik tajam data pemulihan daerah aliran sungai milik dinas kehutanan tempat Anda bekerja. Meski penyampaiannya keras, relawan organisasi itu memegang peta sebaran mata air hulu yang belum terjangkau survei dinas. Sebagian rekan kantor menilai sebaiknya dinas menjaga jarak agar tidak terus disorot. Keputusan yang paling sesuai dalam kondisi tersebut adalah...",
      "options": [
        {
          "id": "A",
          "text": "Mencatat seluruh masukan kritik dari forum publik, lalu memasukkannya sebagai bahan telaah survei lapangan periode berikut.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Menghargai suara masyarakat dalam forum, tetapi membatasi tindak lanjut secara internal tanpa memanfaatkan data berharga mitra."
        },
        {
          "id": "B",
          "text": "Memusatkan perhatian tim pada survei lanjutan dinas sendiri agar perbaikan data tercapai tanpa polemik pihak luar kantor.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Bekerja tekun memperbaiki data sendiri, tetapi memilih sikap tertutup terhadap peluang kolaborasi eksternal yang saling melengkapi."
        },
        {
          "id": "C",
          "text": "Mengirim tanggapan tertulis berisi metode survei dinas untuk membuka peluang kunjungan lapangan gabungan di beberapa titik hulu.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Menanggapi kritik dengan elegan dan membuka opsi peninjauan bersama, namun belum langsung menyatukan pemetaan data teknis."
        },
        {
          "id": "D",
          "text": "Meminta bantuan akademisi netral meninjau ulang data kedua pihak sambil menjaga jarak interaksi langsung dengan pengkritik.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Berusaha mencari jalan tengah netral, namun menghindari komunikasi langsung dengan pemangku kepentingan yang memegang informasi lapangan."
        },
        {
          "id": "E",
          "text": "Mengundang tim teknis organisasi tersebut mencocokkan peta mata air secara terbuka agar rencana pemulihan sungai lebih akurat.",
          "score": 5,
          "isCorrect": true
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi E): Mengubah kritik eksternal menjadi kemitraan konstruktif berbasis data lapangan demi hasil pemulihan lingkungan yang lebih kuat.",
        "Pembeda Skor 5 vs Skor 4 (Opsi C): Menanggapi kritik dengan elegan dan membuka opsi peninjauan bersama, namun belum langsung menyatukan pemetaan data teknis.",
        "Hindari Skor Terendah (Opsi B): Bekerja tekun memperbaiki data sendiri, tetapi memilih sikap tertutup terhadap peluang kolaborasi eksternal yang saling melengkapi."
      ],
      "answer": "`Opsi E` (Skor 5 · Jejaring Kerja: Kemitraan Lembaga Masyarakat Sipil)",
      "shortcutNote": "Bandingkan Opsi E (Skor 5: proaktif & sistemik) vs Opsi C (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #86",
      "timeTargetSec": 45,
      "problem": "Tiga dinas pariwisata kabupaten di kawasan pegunungan sepakat membentuk paket wisata terpadu, tetapi setiap daerah bersikukuh menempatkan objek wisata unggulannya pada urutan utama pameran nasional sehingga desain stan gabungan dan materi promosi bersama selalu tertahan tanpa keputusan final sebulan menjelang pameran. Langkah mediasi tepat Anda lakukan adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Membagi luas area stan pameran secara sama rata sepertiga bagian bagi tiap kabupaten, lalu merancang bilik resmi terpisah.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Memecah stan menjadi tiga bilik sendiri menggugurkan konsep paket wisata terpadu."
        },
        {
          "id": "B",
          "text": "Mengusulkan pengundian urutan tampil kabupaten pada acara pembukaan pameran supaya proses keputusan dianggap adil oleh semua.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Pengundian mengabaikan logika rute wisata."
        },
        {
          "id": "C",
          "text": "Memfasilitasi penyusunan alur paket wisata tematik saling melengkapi berbasis durasi kunjungan agar seluruh wilayah terangkat.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "D",
          "text": "Meminta pimpinan dinas pariwisata provinsi memutuskan lokasi unggulan mana yang paling layak menghiasi bagian depan stan bersama.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Prosedur arbitrase lewat provinsi cukup netral, namun keputusan top-down tidak menumbuhkan sinergi konten antar kabupaten."
        },
        {
          "id": "E",
          "text": "Menayangkan rekaman video promosi tiap kabupaten secara bergantian di layar utama stan pameran tanpa brosur gabungan wisata.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Tayangan terpisah tanpa penyatuan konsep paket."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi C): Mengubah persaingan antarwilayah menjadi kolaborasi bernilai tambah lewat narasi rute terpadu berbasis pengalaman wisatawan sehingga seluruh destinasi kabupaten saling mengangkat daya tarik.",
        "Pembeda Skor 5 vs Skor 4 (Opsi D): Prosedur arbitrase lewat provinsi cukup netral, namun keputusan top-down tidak menumbuhkan sinergi konten antar kabupaten.",
        "Hindari Skor Terendah (Opsi E): Tayangan terpisah tanpa penyatuan konsep paket."
      ],
      "answer": "`Opsi C` (Skor 5 · Jejaring Kerja: Penyelarasan Promosi Pariwisata Tiga Daerah)",
      "shortcutNote": "Bandingkan Opsi C (Skor 5: proaktif & sistemik) vs Opsi D (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #90",
      "timeTargetSec": 45,
      "problem": "Peningkatan status aktivitas gunung api memaksa evakuasi tiga desa lereng selatan, namun penyelamatan ratusan sapi perah milik peternak tersendat karena dinas peternakan kekurangan truk angkut sementara sukarelawan pecinta hewan dan organisasi peternak swasta di kota kabupaten bingung harus berkoordinasi ke posko sektor mana agar bantuan armada tidak bertumpuk di satu titik. Sikap Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menyalurkan seluruh armada bantuan sukarelawan ke titik posko utama kecamatan guna menunggu penugasan bergiliran setiap sore.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Penjadwalan bergilir setiap sore terlambat bagi situasi gunung api."
        },
        {
          "id": "B",
          "text": "Mengarahkan tim dinas peternakan mengevakuasi ternak di desa terdekat dahulu tanpa menunggu bergabungnya truk sukarelawan.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Bekerja sendiri tanpa dukungan armada mitra."
        },
        {
          "id": "C",
          "text": "Membentuk pos kendali terpadu bersama dinas peternakan berikut relawan untuk membagi rute armada ke zona kandang aman.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "D",
          "text": "Menyebarkan daftar nomor telepon koordinator desa terdampak ke grup media sosial dalam pembagian titik layanan relawan.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Cepat menyebar kontak lapangan kepada relawan, namun membiarkan mereka membagi titik sendiri berisiko tumpang tindih jalur darurat."
        },
        {
          "id": "E",
          "text": "Menyarankan pemilik ternak menambatkan sementara hewan peliharaannya di pekarangan balai dusun zona aman sambil menanti bantuan.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Membiarkan ternak di pekarangan tanpa kepastian pakan dan keselamatan."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi C): Menghadirkan koordinasi tanggap darurat terpusat yang menyatukan kekuatan pemerintah, relawan komunitas, dan asosiasi peternak lewat pembagian peta rute dan kandang penampungan aman guna mencegah penumpukan armada.",
        "Pembeda Skor 5 vs Skor 4 (Opsi D): Cepat menyebar kontak lapangan kepada relawan, namun membiarkan mereka membagi titik sendiri berisiko tumpang tindih jalur darurat.",
        "Hindari Skor Terendah (Opsi E): Membiarkan ternak di pekarangan tanpa kepastian pakan dan keselamatan."
      ],
      "answer": "`Opsi C` (Skor 5 · Jejaring Kerja: Koordinasi Penyelamatan Ternak Warga Saat Erupsi)",
      "shortcutNote": "Bandingkan Opsi C (Skor 5: proaktif & sistemik) vs Opsi D (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #93",
      "timeTargetSec": 45,
      "problem": "Pada pekan yang sama, biro keuangan dan inspektorat daerah sama-sama meminta laporan realisasi belanja dari seluruh bendahara kecamatan menggunakan dua format formulir yang isinya banyak tumpang tindih. Para bendahara mengeluhkan kelelahan mengulang input angka yang sama, sementara kedua unit merasa jadwalnya sama-sama penting. Langkah paling tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Mengusulkan rapat singkat antara biro keuangan bersama inspektorat supaya kolom data yang sama disatukan dalam jadwal selaras.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "B",
          "text": "Tetap menjalankan jadwal pengumpulan laporan unit Anda sesuai rencana tahunan untuk menjaga indikator kedua unit tetap terpisah.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Bekerja terpisah berdasar ego indikator unit masing-masing tanpa memperhatikan dampak beban kerja berlipat pada instansi pelaksana di bawah."
        },
        {
          "id": "C",
          "text": "Menyepakati jadwal pelaporan berselang satu pekan bersama unit terkait agar bendahara kecamatan tidak menanggung dua tenggat serentak.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Menyelaraskan tenggat waktu secara kolaboratif, namun bendahara kecamatan tetap harus mengulang input data identik pada dua formulir berbeda."
        },
        {
          "id": "D",
          "text": "Membagikan salinan laporan yang masuk ke unit Anda secara resmi kepada unit sebelah tiap bulan, lalu mencatat perubahan angkanya.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Inisiatif berbagi hasil data antarunit sudah baik, tetapi belum menyelaraskan format kolom sejak awal sehingga masih butuh penyesuaian ulang."
        },
        {
          "id": "E",
          "text": "Menyertakan panduan cara menyalin cepat angka antarformat formulir bagi para bendahara kecamatan supaya dua laporan tepat waktu.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Membantu efisiensi teknis bendahara secara ramah, namun tetap mempertahankan duplikasi permintaan laporan dari dua unit internal."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi A): Mengatasi tumpang tindih antarunit sejak sumbernya lewat integrasi data bersama sehingga beban kerja pelaksana daerah berkurang drastis.",
        "Pembeda Skor 5 vs Skor 4 (Opsi C): Menyelaraskan tenggat waktu secara kolaboratif, namun bendahara kecamatan tetap harus mengulang input data identik pada dua formulir berbeda.",
        "Hindari Skor Terendah (Opsi B): Bekerja terpisah berdasar ego indikator unit masing-masing tanpa memperhatikan dampak beban kerja berlipat pada instansi pelaksana di bawah."
      ],
      "answer": "`Opsi A` (Skor 5 · Jejaring Kerja: Sinkronisasi Permintaan Laporan Antarunit)",
      "shortcutNote": "Bandingkan Opsi A (Skor 5: proaktif & sistemik) vs Opsi C (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #94",
      "timeTargetSec": 45,
      "problem": "Pohon tumbang akibat angin kencang memutus jalan penghubung utama di garis batas wilayah antara kecamatan Anda dan kecamatan kabupaten sebelah sehingga pasokan bahan pangan terhenti dua arah. Petugas teknis di masing-masing perbatasan tampak ragu mengerahkan alat berat terlebih dahulu karena belum ada kepastian siapa penanggung biaya operasional bahan bakar di zona batas. Tindakan Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menunggu surat penegasan kewenangan batas wilayah dari dinas pekerjaan umum provinsi sebelum mengirim alat berat pemotong.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Terpaku pada birokrasi wilayah di saat jalan utama lumpuh."
        },
        {
          "id": "B",
          "text": "Mengirimkan tim pemotong pohon kecamatan Anda sampai titik tugu batas tepat lalu menyerahkan sisanya kepada daerah sebelah.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Berhenti tepat di tugu batas mengorbankan akses warga."
        },
        {
          "id": "C",
          "text": "Menghubungi camat sebelah untuk bekerja sama membagi peran alat berat di lokasi dengan pencatatan biaya guna kliring daerah.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "D",
          "text": "Mengerahkan seluruh peralatan dari kecamatan Anda untuk membersihkan jalan sambil mengunggah dokumentasi ke pihak provinsi.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Berinisiatif tinggi membersihkan jalan sendiri, tetapi kurang menggalang kerja sama setara lintas wilayah untuk kecepatan dan pembagian risiko operasional."
        },
        {
          "id": "E",
          "text": "Melaporkan sumbatan jalur perbatasan kepada badan penanggulangan bencana agar ditangani penuh tim gabungan tingkat kabupaten.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Menyerahkan ke level kabupaten memperlambat respons darurat lokal."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi C): Menembus sekat administratif wilayah lewat kolaborasi langsung antarperbatasan untuk memulihkan urat nadi ekonomi warga segera sementara administrasi biaya dibereskan akuntabel di belakang.",
        "Pembeda Skor 5 vs Skor 4 (Opsi D): Berinisiatif tinggi membersihkan jalan sendiri, tetapi kurang menggalang kerja sama setara lintas wilayah untuk kecepatan dan pembagian risiko operasional.",
        "Hindari Skor Terendah (Opsi A): Terpaku pada birokrasi wilayah di saat jalan utama lumpuh."
      ],
      "answer": "`Opsi C` (Skor 5 · Jejaring Kerja: Koordinasi Bantuan Cepat Antar-Wilayah Perbatasan)",
      "shortcutNote": "Bandingkan Opsi C (Skor 5: proaktif & sistemik) vs Opsi D (Skor 4: baik namun masih parsial)."
    }
  ],
  "mod-39-skd-tkp-sosbud": [
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #80",
      "timeTargetSec": 45,
      "problem": "Pembangunan jaringan pipa air bersih untuk tiga dusun kekeringan terhambat karena jalur terpendek melewati kawasan hutan larangan yang disakralkan warga hukum adat setempat, sementara warga dusun hilir mendesak agar pekerjaan penggalian segera dimulai pekan ini supaya krisis air cepat berakhir. Keputusan paling tepat Anda ambil adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Mengajak pemangku adat bermusyawarah memetakan batas larangan agar jalur alternatif berkesepakatan bersama segera terwujud.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "B",
          "text": "Meminta kepala dusun hilir menyurati lembaga adat desa, sekaligus mengajukan jadwal upacara penggantian secara resmi.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Membebankan negosiasi adat hanya lewat surat dusun hilir."
        },
        {
          "id": "C",
          "text": "Meneruskan penggalian lewat pinggir batas hutan larangan setelah mendapat izin camat agar pasokan air warga segera mengalir.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Menerobos wilayah sakral bermodal izin administratif sepihak memicu konflik horizontal."
        },
        {
          "id": "D",
          "text": "Menunda seluruh pengerjaan proyek air bersih selama satu musim sampai peta kawasan adat disahkan dalam peraturan daerah baru.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Menghentikan kebutuhan mendesak air bersih terlalu lama."
        },
        {
          "id": "E",
          "text": "Menggali keterangan tetua desa lebih dahulu, lalu mengkaji ulang biaya pengalihan rute pipa ke tepi jalan raya antar-desa.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Berhati-hati menggali informasi tetua dan mengkaji jalur jalan raya, namun belum membangun kesepakatan bersama antara tokoh adat dan masyarakat hilir."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi A): Memadukan penghormatan hukum adat dengan urgensi kebutuhan dasar warga melalui musyawarah setara pemetaan batas sakral serta kesepakatan rute alternatif.",
        "Pembeda Skor 5 vs Skor 4 (Opsi E): Berhati-hati menggali informasi tetua dan mengkaji jalur jalan raya, namun belum membangun kesepakatan bersama antara tokoh adat dan masyarakat hilir.",
        "Hindari Skor Terendah (Opsi C): Menerobos wilayah sakral bermodal izin administratif sepihak memicu konflik horizontal."
      ],
      "answer": "`Opsi A` (Skor 5 · Sosial Budaya: Mediasi Jalur Pipa Melalui Lahan Adat Desa)",
      "shortcutNote": "Bandingkan Opsi A (Skor 5: proaktif & sistemik) vs Opsi E (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #85",
      "timeTargetSec": 45,
      "problem": "Anda baru ditempatkan di puskesmas kecamatan wilayah terpencil untuk memimpin pendataan imunisasi balita. Setiap hari Selasa pagi, warga setempat rutin mengadakan upacara adat panen hingga pukul sepuluh sehingga loket pagi nyaris kosong. Atasan dinas di kabupaten menilai capaian berdasarkan jadwal kunjungan tetap yang sudah diumumkan. Keputusan yang paling sesuai dalam kondisi tersebut adalah...",
      "options": [
        {
          "id": "A",
          "text": "Mengusulkan kepada kepala desa agar warga pemilik balita diberi izin meninggalkan upacara adat lebih awal menuju loket.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Berniat mengejar target layanan cepat, namun meminta warga mengubah tradisi adat demi kenyamanan jadwal operasional kantor."
        },
        {
          "id": "B",
          "text": "Mengikuti jadwal layanan kabupaten secara tertib untuk menjaga aturan dengan mengirim edaran tertulis lewat perangkat desa.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Tertib mengikuti ketentuan jadwal resmi, tetapi kurang menyesuaikan pola layanan dengan realitas budaya wilayah 3T."
        },
        {
          "id": "C",
          "text": "Membuka loket puskesmas sejak pagi sesuai jadwal umum sekaligus menambah kunjungan sore sesudah upacara warga selesai.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Memberi alternatif waktu layanan tambahan bagi warga, namun belum membangun kesepakatan bersama tokoh masyarakat lokal."
        },
        {
          "id": "D",
          "text": "Menjalankan tugas pencatatan di ruang puskesmas sesuai jam kerja baku, lalu melaporkan angka kehadiran warga apa adanya.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Patuh pada jam kerja administratif secara kaku tanpa mencari pendekatan sosial yang ramah terhadap kebiasaan warga sekitar."
        },
        {
          "id": "E",
          "text": "Menemui tetua kampung guna menyusun ulang jam buka posyandu, lalu melaporkannya kepada kepala dinas secara tertulis.",
          "score": 5,
          "isCorrect": true
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi E): Memadukan penghormatan terhadap tradisi warga setempat dengan pelaporan tertib ke dinas demi capaian layanan merata.",
        "Pembeda Skor 5 vs Skor 4 (Opsi C): Memberi alternatif waktu layanan tambahan bagi warga, namun belum membangun kesepakatan bersama tokoh masyarakat lokal.",
        "Hindari Skor Terendah (Opsi D): Patuh pada jam kerja administratif secara kaku tanpa mencari pendekatan sosial yang ramah terhadap kebiasaan warga sekitar."
      ],
      "answer": "`Opsi E` (Skor 5 · Sosial Budaya: Penugasan Wilayah 3T dan Adat)",
      "shortcutNote": "Bandingkan Opsi E (Skor 5: proaktif & sistemik) vs Opsi C (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #87",
      "timeTargetSec": 45,
      "problem": "Poster kampanye gizi seimbang dari kementerian pusat memakai istilah perkotaan dan contoh menu yang jarang ada di desa nelayan wilayah tugas Anda. Akibatnya, kunjungan ibu muda ke sesi penyuluhan posyandu rendah karena merasa materi itu jauh dari keseharian mereka. Anda bertugas mengoordinasikan penyuluhan lapangan di kecamatan pesisir tersebut. Pilihan kerja yang paling sesuai untuk situasi tersebut adalah...",
      "options": [
        {
          "id": "A",
          "text": "Menjalankan sesi penyuluhan memakai materi standar kementerian, lalu menjelaskan kosakata sulit saat warga bertanya.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Menjaga keseragaman administratif materi pusat secara kaku sehingga tujuan utama peningkatan kesadaran gizi warga belum tercapai."
        },
        {
          "id": "B",
          "text": "Mengirim masukan tertulis ke dinas kabupaten agar bahan cetak penyuluhan tahun lanjutan menyertakan pangan khas pesisir.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Memberi umpan balik konstruktif ke dinas atas, tetapi warga di periode berjalan masih menghadapi materi yang kurang kontekstual."
        },
        {
          "id": "C",
          "text": "Menempelkan poster pusat di tempat strategis dermaga sambil membagikan brosur resep sehat tambahan dari buku kesehatan.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Menambah jangkauan distribusi poster dan brosur, namun tetap belum menyesuaikan isi pesan dengan kebiasaan dapur keluarga nelayan."
        },
        {
          "id": "D",
          "text": "Mengadakan sesi bincang santai di balai nelayan untuk menerjemahkan isi poster pusat menjadi contoh menu harian akrab.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Menerjemahkan materi secara hangat di forum kampung, namun belum menghasilkan media rujukan lokal yang bisa terus dipakai kader."
        },
        {
          "id": "E",
          "text": "Mengolah ulang pesan gizi memakai contoh ikan lokal bersama kader posyandu agar mudah dipahami tanpa mengubah inti medis.",
          "score": 5,
          "isCorrect": true
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi E): Mengadaptasi media penyuluhan dengan kearifan pangan dan bahasa lokal bersama kader sehingga pesan program mudah dipahami warga pesisir.",
        "Pembeda Skor 5 vs Skor 4 (Opsi D): Menerjemahkan materi secara hangat di forum kampung, namun belum menghasilkan media rujukan lokal yang bisa terus dipakai kader.",
        "Hindari Skor Terendah (Opsi A): Menjaga keseragaman administratif materi pusat secara kaku sehingga tujuan utama peningkatan kesadaran gizi warga belum tercapai."
      ],
      "answer": "`Opsi E` (Skor 5 · Sosial Budaya: Penyesuaian Media Penyuluhan Pesisir)",
      "shortcutNote": "Bandingkan Opsi E (Skor 5: proaktif & sistemik) vs Opsi D (Skor 4: baik namun masih parsial)."
    }
  ],
  "mod-40-skd-tkp-profesionalisme": [
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #66",
      "timeTargetSec": 45,
      "problem": "Anda ditunjuk menjadi ketua tim penilai teknis proposal hibah riset daerah. Salah satu pejabat senior di instansi lain yang dikenal dekat dengan pimpinan kantor menelepon menanyakan apakah proposal lembaga binaannya yang kurang memenuhi syarat metodologi masih dapat dibantu lolos nilai ambang batas demi kuota serapan daerah. Sikap paling tepat Anda ambil adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menyesuaikan bobot penilaian aspek administratif lembaga agar nilainya dapat menyentuh ambang batas minimum penerimaan.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Memanipulasi bobot penilaian atas permintaan relasi."
        },
        {
          "id": "B",
          "text": "Mengalihkan tugas penilaian proposal lembaga tersebut kepada anggota tim lain guna menjaga netralitas putusan pribadi.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Sekadar memindah berkas tanpa memastikan perlindungan prinsip di tim penilai."
        },
        {
          "id": "C",
          "text": "Menyampaikan komponen metodologi yang belum terpenuhi ke penelepon sambil berjanji meninjau ulang skor akhirnya nanti.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Memberi harapan peninjauan ulang membuka celah kompromi mutu."
        },
        {
          "id": "D",
          "text": "Menjelaskan standar rubrik objektif secara santun guna menyarankan revisi proposal lembaganya pada siklus seleksi mendatang.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Santun menjaga standar rubrik dan memberi saran konstruktif ke siklus depan, tetapi tidak mendokumentasikan kejadian lobi pejabat senior secara internal."
        },
        {
          "id": "E",
          "text": "Menilai proposal berdasarkan rubrik baku tanpa pengecualian, lalu mencatat kontak intervensi di log pengawasan tim penilai.",
          "score": 5,
          "isCorrect": true
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi E): Menegakkan objektivitas penilaian publik tanpa kompromi intervensi relasi sekaligus membangun perlindungan kelembagaan dengan mendokumentasikan upaya lobi secara resmi.",
        "Pembeda Skor 5 vs Skor 4 (Opsi D): Santun menjaga standar rubrik dan memberi saran konstruktif ke siklus depan, tetapi tidak mendokumentasikan kejadian lobi pejabat senior secara internal.",
        "Hindari Skor Terendah (Opsi A): Memanipulasi bobot penilaian atas permintaan relasi."
      ],
      "answer": "`Opsi E` (Skor 5 · Profesionalisme: Kemandirian Keputusan Teknis dari Intervensi Senior)",
      "shortcutNote": "Bandingkan Opsi E (Skor 5: proaktif & sistemik) vs Opsi D (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #67",
      "timeTargetSec": 45,
      "problem": "Peluncuran fitur baru pendaftaran beasiswa daerah dijadwalkan besok pagi pukul delapan, tetapi saat melakukan uji coba mandiri menjelang magrib Anda menemukan satu galat aneh ketika pengguna mengunggah dokumen ukuran kecil bertipe tertentu. Tim pengembang mengusulkan rilis tetap berjalan dulu sambil menyiapkan tambalan besok siang. Keputusan Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menyetujui peluncuran tetap berlangsung besok pagi lalu menyiagakan petugas penerima telepon untuk mencatat kendala pengguna.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Memilih rilis cacat dan membebani layanan pengaduan."
        },
        {
          "id": "B",
          "text": "Meminta tim pengembang memastikan ukuran file berkas bermasalah itu jarang digunakan pemohon umum sebelum menyetujui rilis.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Mengabaikan temuan bug nyata berdasarkan asumsi frekuensi pengguna."
        },
        {
          "id": "C",
          "text": "Mengumpulkan daftar tangkapan layar galat sistem sore itu guna evaluasi teknis lanjutan bersama tim pengembang.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Mendokumentasikan galat tanpa tindakan koreksi pra-rilis."
        },
        {
          "id": "D",
          "text": "Mengisolasi penyebab galat bersama tim pengembang malam itu sehingga peluncuran besok pagi teruji bebas gagal unggah.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "E",
          "text": "Menunda pengumuman resmi peluncuran ke pekan depan hingga seluruh skenario uji coba aplikasi terverifikasi tuntas oleh tim.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Berhati-hati mencegah cacat tayang, namun langsung memundurkan jadwal sepekan tanpa berupaya memperbaiki celah spesifik malam itu juga."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi D): Bertanggung jawab tuntas atas mutu layanan publik dengan langsung mengawal perbaikan bersama pengembang sebelum fitur dibuka agar pendaftar tidak dirugikan saat hari peluncuran.",
        "Pembeda Skor 5 vs Skor 4 (Opsi E): Berhati-hati mencegah cacat tayang, namun langsung memundurkan jadwal sepekan tanpa berupaya memperbaiki celah spesifik malam itu juga.",
        "Hindari Skor Terendah (Opsi B): Mengabaikan temuan bug nyata berdasarkan asumsi frekuensi pengguna."
      ],
      "answer": "`Opsi D` (Skor 5 · Profesionalisme: Ketekunan Uji Ulang Modul Layanan Sebelum Rilis)",
      "shortcutNote": "Bandingkan Opsi D (Skor 5: proaktif & sistemik) vs Opsi E (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #70",
      "timeTargetSec": 45,
      "problem": "Tim tata ruang Anda sedang mengkaji permohonan izin pembangunan gudang logistik besar di dekat kawasan resapan air daerah. Investor menekankan bahwa proyek ini akan menyerap ratusan tenaga kerja lokal dan meminta rekomendasi teknis diterbitkan pekan ini sebelum kajian hidrologi selesai dilakukan tim ahli. Keputusan paling tepat yang sebaiknya Anda ambil adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Mengusulkan rapat dengar pendapat antara investor bersama tim ahli hidrologi, lalu menyepakati jadwal penyelesaian kajian lapangan.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Membangun komunikasi para pihak, tetapi mengadakan rapat penentuan jadwal saat syarat kajian sudah jelas dapat memperpanjang birokrasi."
        },
        {
          "id": "B",
          "text": "Menyampaikan linimasa verifikasi terukur kepada pemohon dan mempertahankan rekomendasi teknis menunggu hasil resmi kajian hidrologi.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "C",
          "text": "Mempercepat pembahasan internal memakai data curah hujan umum kabupaten untuk menerbitkan rekomendasi teknis bersyarat pada pekan ini.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Mengganti kajian hidrologi spesifik dengan data umum demi mengejar kecepatan berpotensi menimbulkan kerusakan kawasan resapan air publik."
        },
        {
          "id": "D",
          "text": "Menjelaskan dengan terbuka bahwa persetujuan tata ruang baru terbit setelah kelayakan resapan air terbukti aman dari kajian lengkap.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Teguh memegang standar kelayakan kajian hidrologi, namun belum melengkapi dengan kejelasan linimasa penyelesaian yang membantu kepastian usaha."
        },
        {
          "id": "E",
          "text": "Menerbitkan surat dukungan prinsip awal tanpa izin fisik agar investor mulai mengurus persiapan administrasi lain selama masa kajian.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Penerbitan dukungan prinsip sebelum kajian lingkungan selesai berisiko menciptakan ekspektasi hukum keliru jika lokasi ternyata tidak layak."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi B): Menjaga integritas keputusan teknis dan keselamatan lingkungan secara konsisten sekaligus memberikan kepastian jadwal yang profesional kepada investor.",
        "Pembeda Skor 5 vs Skor 4 (Opsi D): Teguh memegang standar kelayakan kajian hidrologi, namun belum melengkapi dengan kejelasan linimasa penyelesaian yang membantu kepastian usaha.",
        "Hindari Skor Terendah (Opsi C): Mengganti kajian hidrologi spesifik dengan data umum demi mengejar kecepatan berpotensi menimbulkan kerusakan kawasan resapan air publik."
      ],
      "answer": "`Opsi B` (Skor 5 · Profesionalisme: Integritas Rekomendasi Tata Ruang)",
      "shortcutNote": "Bandingkan Opsi B (Skor 5: proaktif & sistemik) vs Opsi D (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #71",
      "timeTargetSec": 45,
      "problem": "Tim inspektorat baru saja menyampaikan hasil pemeriksaan rutin yang menemukan beberapa ketidakteraturan penomoran arsip persediaan alat tulis pada unit Anda. Sebagian rekan merasa keberatan karena barangnya lengkap secara fisik dan temuan dinilai sekadar masalah administratif. Anda menjadi penanggung jawab penataan gudang unit. Tindakan yang paling sesuai adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Melengkapi nomor register arsip yang masih kosong pada periode berjalan sambil mempertahankan metode pencatatan lama di ruang gudang.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Memperbaiki celah sementara pada dokumen berjalan, namun tetap mempertahankan pola pencatatan lama yang rentan memicu temuan serupa."
        },
        {
          "id": "B",
          "text": "Menyusun jadwal perbaikan pencatatan kode barang sesuai rekomendasi pemeriksa agar bukti pembenahan dilaporkan sebelum tenggat.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Patuh menindaklanjuti rekomendasi audit tepat waktu, namun fokusnya masih terbatas pada pemenuhan laporan dibanding pembenahan kesadaran tim."
        },
        {
          "id": "C",
          "text": "Menerima catatan pemeriksaan secara jujur untuk menata ulang sistem penomoran arsip bersama tim agar kendali stok lebih tertib.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "D",
          "text": "Menyampaikan nota penjelasan tertulis bahwa seluruh stok barang sesuai jumlah fisik sehingga tidak muncul kerugian keuangan unit kerja.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Bersikap defensif terhadap temuan administratif padahal ketertiban dokumentasi merupakan pilar penting akuntabilitas pengelolaan aset negara."
        },
        {
          "id": "E",
          "text": "Mengadakan rapat klarifikasi bersama inspektorat untuk menunjukkan kelengkapan fisik, lalu memastikan format penomoran yang diminta.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Menjaga komunikasi klarifikasi dengan auditor, tetapi cenderung fokus membela kelengkapan fisik daripada segera membenahi tata administrasi."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi C): Melihat masukan audit secara terbuka sebagai peluang memperkuat tata kelola dan membangun perbaikan sistem kendali bersama tim.",
        "Pembeda Skor 5 vs Skor 4 (Opsi B): Patuh menindaklanjuti rekomendasi audit tepat waktu, namun fokusnya masih terbatas pada pemenuhan laporan dibanding pembenahan kesadaran tim.",
        "Hindari Skor Terendah (Opsi D): Bersikap defensif terhadap temuan administratif padahal ketertiban dokumentasi merupakan pilar penting akuntabilitas pengelolaan aset negara."
      ],
      "answer": "`Opsi C` (Skor 5 · Profesionalisme: Respons Konstruktif atas Temuan Audit)",
      "shortcutNote": "Bandingkan Opsi C (Skor 5: proaktif & sistemik) vs Opsi B (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #74",
      "timeTargetSec": 45,
      "problem": "Anda dan satu orang staf ditugaskan lima hari kerja mendata kondisi irigasi pertanian di empat kecamatan pegunungan yang sulit dijangkau sinyal seluler maupun pengawasan langsung kepala bidang. Pada hari ketiga, hujan deras terus turun sejak pagi sehingga rekan Anda mengusulkan cukup menyalin data survei tahun lalu dengan penyesuaian kecil dari penginapan saja. Keputusan Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menunggu hujan reda sebentar, lalu tetap mendatangi lokasi titik irigasi kritis bersama perangkat tani setempat sesuai rencana.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "B",
          "text": "Mengajak rekan survei mendiskusikan jadwal kunjungan sisa kecamatan pada rapat koordinasi sepulang dari tugas lapangan.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Menunda kerja lapangan yang sudah dianggarkan hingga kepulangan."
        },
        {
          "id": "C",
          "text": "Melakukan wawancara telepon bersama penyuluh pertanian terdekat di penginapan guna memperbarui sebagian angka kondisi air.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Memperbarui sebagian data dari penginapan tetap tidak menggantikan inspeksi fisik saluran."
        },
        {
          "id": "D",
          "text": "Berangkat sendiri mengecek saluran utama terdekat di kecamatan ketiga demi kelengkapan foto kondisi terkini jaringan irigasi.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Tetap berkomitmen verifikasi lapangan, namun membiarkan rekan melanggar standar ketelitian pada cakupan lokasi tersisa."
        },
        {
          "id": "E",
          "text": "Mengikuti pertimbangan keselamatan rekan tim sembari memperbaiki proyeksi data lama memakai info curah hujan terbaru.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Memalsukan kunjungan survei berbasis perkiraan data tahun lalu."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi A): Memegang teguh integritas pelaporan faktual di tengah keterbatasan pengawasan dan cuaca dengan tetap menyusun strategi turun lapangan aman bersama pemangku wilayah tani.",
        "Pembeda Skor 5 vs Skor 4 (Opsi D): Tetap berkomitmen verifikasi lapangan, namun membiarkan rekan melanggar standar ketelitian pada cakupan lokasi tersisa.",
        "Hindari Skor Terendah (Opsi E): Memalsukan kunjungan survei berbasis perkiraan data tahun lalu."
      ],
      "answer": "`Opsi A` (Skor 5 · Profesionalisme: Akuntabilitas Tugas Mandiri di Lokasi Terpencil)",
      "shortcutNote": "Bandingkan Opsi A (Skor 5: proaktif & sistemik) vs Opsi D (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #77",
      "timeTargetSec": 45,
      "problem": "Hari Jumat pukul empat sore menjelang libur panjang akhir pekan, masuk delapan belas dokumen pencairan hibah kelompok tani yang harus diperiksa kelengkapan tanda tangan dan rincian nota belanjanya agar anggaran tidak hangus di kas daerah. Rekan seksi sebelah menyarankan cukup mengecek halaman depan lembar pengesahan saja supaya semua pegawai bisa pulang tepat waktu. Sikap Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Memeriksa sampul pengesahan depan seluruh berkas supaya seluruh tim dapat beristirahat tepat pukul lima sore ini.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Memeriksa sampul saja melanggar ketelitian verifikasi."
        },
        {
          "id": "B",
          "text": "Memproses verifikasi penuh enam berkas pertama dulu lalu menyimpan dua belas berkas sisanya di laci meja untuk pekan depan.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Meninggalkan dua pertiga berkas tanpa penyelesaian tenggat."
        },
        {
          "id": "C",
          "text": "Memeriksa komponen rincian belanja berisiko tinggi pada delapan belas dokumen tersebut, sekaligus menandai catatan koreksi cepat.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "D",
          "text": "Mengajak seluruh tim pemeriksa bersepakat memilih sampel acak separuh berkas kelompok tani guna dicek nota rinciannya cepat.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Uji petik acak melewatkan sebagian berkas bermasalah yang bernilai besar."
        },
        {
          "id": "E",
          "text": "Mengajukan permohonan lembur terdata dua jam kepada kepala bidang, sambil memeriksa seluruh berkas sisa sebelum kas tutup.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Berdedikasi memeriksa seluruh halaman lewat lembur, namun berpotensi melewatkan tenggat sistem kas daerah yang tutup sore itu juga."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi C): Menerapkan manajemen risiko audit secara cerdas dan bertanggung jawab di bawah tekanan tenggat akhir pekan dengan memeriksa pos belanja berisiko tinggi seluruh delapan belas berkas.",
        "Pembeda Skor 5 vs Skor 4 (Opsi E): Berdedikasi memeriksa seluruh halaman lewat lembur, namun berpotensi melewatkan tenggat sistem kas daerah yang tutup sore itu juga.",
        "Hindari Skor Terendah (Opsi A): Memeriksa sampul saja melanggar ketelitian verifikasi."
      ],
      "answer": "`Opsi C` (Skor 5 · Profesionalisme: Ketelitian Pemeriksaan Berkas Menjelang Libur Panjang)",
      "shortcutNote": "Bandingkan Opsi C (Skor 5: proaktif & sistemik) vs Opsi E (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #78",
      "timeTargetSec": 45,
      "problem": "Anda diminta menjadi penyunting akhir laporan kebijakan ketahanan pangan lintas unit yang memuat tabel statistik pertumbuhan produksi milik bidang lain. Ketika mengecek sumber tabel tersebut, Anda menyadari angka tahun berjalan ternyata menggunakan data proyeksi kasar yang disajikan seolah hasil sensus lapangan nyata sehingga kesimpulan laporan tampak terlalu optimistis. Langkah tepat Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Memasukkan catatan kecil di bagian daftar pustaka bahwa sumber data masih bersifat estimasi awal dari bidang terkait.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Catatan kaki daftar pustaka mudah terlewat oleh pengambil kebijakan."
        },
        {
          "id": "B",
          "text": "Mengikuti angka tabel yang sudah disepakati pimpinan rapat sebelumnya supaya proses pencetakan buku kajian berjalan tepat jadwal.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Meloloskan klaim data palsu demi jadwal cetak."
        },
        {
          "id": "C",
          "text": "Mempertanyakan perbedaan status angka tersebut secara informal melalui pesan pribadi sesudah naskah dikirim ke percetakan.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Klarifikasi setelah dicetak terlambat memperbaiki kesalahan publik."
        },
        {
          "id": "D",
          "text": "Mengganti langsung kesimpulan narasi bab terkait memakai kalimat hati-hati sebagai upaya merawat akurasi seluruh tabel.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Berusaha menetralkan nada kesimpulan, namun membiarkan label tabel sensus palsu tetap menyesatkan pembaca laporan."
        },
        {
          "id": "E",
          "text": "Mengonfirmasi pemilik data bidang terkait sehingga pelabelan angka proyeksi diganti serta dicocokkan data sensus faktual.",
          "score": 5,
          "isCorrect": true
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi E): Memastikan akurasi ilmiah dan integritas informasi kebijakan publik lewat konfirmasi langsung kepada produsen data agar pelabelan proyeksi atau pemakaian data faktual tidak menyesatkan pengambil keputusan.",
        "Pembeda Skor 5 vs Skor 4 (Opsi D): Berusaha menetralkan nada kesimpulan, namun membiarkan label tabel sensus palsu tetap menyesatkan pembaca laporan.",
        "Hindari Skor Terendah (Opsi B): Meloloskan klaim data palsu demi jadwal cetak."
      ],
      "answer": "`Opsi E` (Skor 5 · Profesionalisme: Kejujuran Kontribusi Data Dalam Kajian Bersama)",
      "shortcutNote": "Bandingkan Opsi E (Skor 5: proaktif & sistemik) vs Opsi D (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #79",
      "timeTargetSec": 45,
      "problem": "Anda tergabung dalam tim penyusun harga perkiraan sendiri (HPS) pengadaan peralatan jaringan sekolah daerah. Seorang kenalan yang bekerja di perusahaan peserta tender menanyakan rincian spesifikasi teknis khusus beserta kisaran patokan anggaran dengan alasan agar penawaran teknis perusahaannya lebih sesuai dengan kebutuhan nyata dinas pendidikan. Tindakan tepat Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Memberikan kisaran angka umum batas atas anggaran saja tanpa membuka rincian tabel harga satuan milik tim pengadaan.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Membocorkan rentang patokan harga melanggar kerahasiaan HPS."
        },
        {
          "id": "B",
          "text": "Mengarahkan kenalan tersebut mengunduh dokumen pengumuman daring, sambil berkoordinasi jadwal tanya jawab umum minggu depan.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Menjanjikan diskusi lanjutan di luar forum resmi membuka peluang konflik kepentingan."
        },
        {
          "id": "C",
          "text": "Menyatakan bahwa seluruh rincian spesifikasi teknis maupun nilai perkiraan baru sah diakses serentak lewat portal lelang.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "D",
          "text": "Meminta kenalan tersebut bersabar menunggu pembukaan jadwal sanggah resmi sesudah seluruh dokumen penawaran diunggah peserta.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Merujuk masa sanggah yang justru berlangsung pasca-evaluasi."
        },
        {
          "id": "E",
          "text": "Melaporkan permintaan informasi dari pihak luar ke ketua tim pengadaan tanpa merespons pesan pribadi kenalan itu sama sekali.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Tertib melapor ke ketua tim, namun diam seratus persen tanpa jawaban tegas berisiko disalahartikan atau menyisakan ajakan lanjutan."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi C): Menjaga integritas tata kelola pengadaan barang dan jasa dengan menegaskan prinsip transparansi setara melalui saluran resmi pengumuman lelang serentak tanpa memberi keistimewaan informasi pra-tender.",
        "Pembeda Skor 5 vs Skor 4 (Opsi E): Tertib melapor ke ketua tim, namun diam seratus persen tanpa jawaban tegas berisiko disalahartikan atau menyisakan ajakan lanjutan.",
        "Hindari Skor Terendah (Opsi D): Merujuk masa sanggah yang justru berlangsung pasca-evaluasi."
      ],
      "answer": "`Opsi C` (Skor 5 · Profesionalisme: Kerahasiaan Dokumen Perkiraan Harga Pengadaan)",
      "shortcutNote": "Bandingkan Opsi C (Skor 5: proaktif & sistemik) vs Opsi E (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #82",
      "timeTargetSec": 45,
      "problem": "Penugasan pemeriksaan lapangan lintas pulau yang Anda ikuti selesai satu hari lebih cepat karena seluruh objek pemeriksaan kooperatif. Dana akomodasi dan transportasi yang sudah dicairkan secara biaya riil menyisakan saldo cukup besar di tangan Anda. Di kantor, tim Anda kebetulan kehabisan tinta cetak untuk laporan publik pekan depan yang pengadaannya baru cair bulan depan. Opsi penyelesaian yang paling tepat Anda tempuh adalah...",
      "options": [
        {
          "id": "A",
          "text": "Menyetorkan seluruh sisa dana dinas melalui bendahara sesuai bukti riil, lalu mengajukan tinta cetak lewat pos belanja sah.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "B",
          "text": "Menyimpan bukti pengeluaran asli secara rapi di map khusus, lalu berkonsultasi ke pengelola keuangan soal cara penyetoran.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Berhati-hati menjaga dokumen pengeluaran, namun langkah konsultasi masih tertunda dibanding penyetoran langsung sesuai aturan."
        },
        {
          "id": "C",
          "text": "Mengusulkan kepada bendahara agar sisa uang perjalanan dipakai membeli tinta cetak sementara disertai kuitansi toko asli.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Berniat menyelesaikan hambatan kerja unit dengan kuitansi jelas, tetapi pengalihan lintas mata anggaran menyalahi tertib keuangan."
        },
        {
          "id": "D",
          "text": "Mengembalikan saldo sisa biaya perjalanan ke bendahara kantor lebih awal untuk mengusulkan kebutuhan tinta di rapat tim.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Patuh mengembalikan sisa dana dinas sesuai bukti asli, tetapi tindak lanjut kebutuhan tinta masih menunggu forum rapat mingguan."
        },
        {
          "id": "E",
          "text": "Menitipkan sisa anggaran kepada koordinator kegiatan kantor sambil mencatat bukti terima bagi keperluan mendesak unit.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Mempercayakan pengelolaan sisa uang kepada koordinator tanpa melalui mekanisme penyetoran kas yang sah dan dapat diaudit."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi A): Menegakkan tertib anggaran biaya riil melalui penyetoran resmi sekaligus menyelesaikan kendala operasional lewat saluran belanja sah.",
        "Pembeda Skor 5 vs Skor 4 (Opsi D): Patuh mengembalikan sisa dana dinas sesuai bukti asli, tetapi tindak lanjut kebutuhan tinta masih menunggu forum rapat mingguan.",
        "Hindari Skor Terendah (Opsi E): Mempercayakan pengelolaan sisa uang kepada koordinator tanpa melalui mekanisme penyetoran kas yang sah dan dapat diaudit."
      ],
      "answer": "`Opsi A` (Skor 5 · Profesionalisme: Pengembalian Sisa Dana Dinas)",
      "shortcutNote": "Bandingkan Opsi A (Skor 5: proaktif & sistemik) vs Opsi D (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #84",
      "timeTargetSec": 45,
      "problem": "Sebagai auditor inspektorat yang memeriksa tiga proyek jalan kabupaten jelang tutup tahun, Anda menemukan ketebalan aspal di satu ruas di bawah spesifikasi kontrak. Pengujian laboratorium lengkap perlu empat hari tambahan yang melewati jadwal rilis serentak pimpinan. Merilis laporan tanpa uji laboratorium membuat temuan lemah saat diklarifikasi penyedia. Langkah paling tepat yang Anda pilih adalah...",
      "options": [
        {
          "id": "A",
          "text": "Melaporkan indikasi awal tertulis kepada pimpinan sambil mengajukan uji laboratorium cepat dan merilis dua ruas yang klir.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "B",
          "text": "Merilis laporan berdasarkan dokumen pengawasan konsultan lapangan yang ada, lalu menyisipkan rencana pengecekan bulan berikut.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Mengutamakan ketepatan waktu administratif dengan mengandalkan dokumen pihak lain meski sudah menemukan indikasi penyimpangan."
        },
        {
          "id": "C",
          "text": "Mencantumkan hasil pengukuran lapangan sementara pada laporan tepat tanggal, lalu menambah catatan bahwa uji lab berproses.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Menjaga ketepatan tanggal rilis disertai catatan transparan, tetapi temuan sementara rawan diperdebatkan sebelum bukti lab keluar."
        },
        {
          "id": "D",
          "text": "Meminta penyedia proyek menandatangani surat kesanggupan perbaikan ruas terkait agar laporan akhir terbit sesuai jadwal awal.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Mencoba mempercepat penyelesaian lewat janji perbaikan penyedia, namun melewatkan pembuktian teknis objektif sebagai dasar audit."
        },
        {
          "id": "E",
          "text": "Mengajukan perpanjangan waktu rilis laporan keseluruhan selama empat hari agar ketiga ruas terverifikasi bukti laboratorium.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Menjunjung tinggi ketelitian bukti ilmiah, namun menahan laporan dua ruas lain yang sudah siap kurang optimal bagi jadwal pimpinan."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi A): Menjaga akurasi bukti audit tanpa menahan pelaporan proyek lain melalui komunikasi terbuka dan langkah verifikasi teknis yang tegas.",
        "Pembeda Skor 5 vs Skor 4 (Opsi E): Menjunjung tinggi ketelitian bukti ilmiah, namun menahan laporan dua ruas lain yang sudah siap kurang optimal bagi jadwal pimpinan.",
        "Hindari Skor Terendah (Opsi B): Mengutamakan ketepatan waktu administratif dengan mengandalkan dokumen pihak lain meski sudah menemukan indikasi penyimpangan."
      ],
      "answer": "`Opsi A` (Skor 5 · Profesionalisme: Ketelitian Audit di Bawah Tenggat)",
      "shortcutNote": "Bandingkan Opsi A (Skor 5: proaktif & sistemik) vs Opsi E (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #92",
      "timeTargetSec": 45,
      "problem": "Direktur Anda mendadak menugaskan Anda menyusun naskah kajian risiko aktuaria penataan dana pensiun daerah dalam empat hari karena pejabat aktuaris utama sedang cuti sakit. Latar belakang keahlian Anda adalah akuntansi sektor publik umum, bukan pemodelan aktuaria. Menyusun angka perkiraan tanpa penguasaan metode berisiko menyesatkan rapat anggaran provinsi, sementara atasan sedang membutuhkan dukungan cepat. Keputusan yang paling sesuai dalam kondisi tersebut adalah...",
      "options": [
        {
          "id": "A",
          "text": "Menyusun seluruh naskah memakai asumsi perhitungan akuntansi sederhana, lalu melampirkan catatan risiko metode di halaman akhir.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Berusaha menuntaskan tugas sesuai tenggat, namun metode akuntansi sederhana tidak memadai untuk proyeksi aktuaria dana pensiun."
        },
        {
          "id": "B",
          "text": "Mempelajari panduan rumus aktuaria dari naskah tahun lalu agar kerangka awal tersusun sambil menanti kepulangan aktuaris.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Berinisiatif belajar mandiri menyiapkan draf awal, tetapi menunggu kepulangan aktuaris berisiko tidak menjawab tenggat rapat anggaran."
        },
        {
          "id": "C",
          "text": "Menyampaikan batas keahlian secara jujur ke direktur, serta langsung menyiapkan data akuntansi awal bagi aktuaris mitra.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "D",
          "text": "Menjelaskan ruang lingkup kompetensi Anda kepada direktur, lalu mengusulkan permintaan bantuan telaah aktuaris instansi mitra.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Terbuka soal batas kompetensi dan mengusulkan dukungan mitra, namun belum langsung menawarkan penyiapan data akuntansi awal yang dikuasai."
        },
        {
          "id": "E",
          "text": "Menerima penugasan penuh demi menjaga kepercayaan direktur agar naskah kajian risiko diserahkan tepat pada hari keempat.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Mengutamakan kepatuhan formal terhadap penugasan tanpa mempertimbangkan risiko kekeliruan teknis besar bagi kebijakan anggaran."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi C): Menunjukkan kejujuran atas batas keahlian teknis sekaligus langsung menyiapkan data akuntansi awal yang sesuai kompetensi untuk ditelaah aktuaris instansi mitra.",
        "Pembeda Skor 5 vs Skor 4 (Opsi D): Terbuka soal batas kompetensi dan mengusulkan dukungan mitra, namun belum langsung menawarkan penyiapan data akuntansi awal yang dikuasai.",
        "Hindari Skor Terendah (Opsi E): Mengutamakan kepatuhan formal terhadap penugasan tanpa mempertimbangkan risiko kekeliruan teknis besar bagi kebijakan anggaran."
      ],
      "answer": "`Opsi C` (Skor 5 · Profesionalisme: Keterbukaan Batas Kompetensi Teknis)",
      "shortcutNote": "Bandingkan Opsi C (Skor 5: proaktif & sistemik) vs Opsi D (Skor 4: baik namun masih parsial)."
    }
  ],
  "mod-41-skd-tkp-tik": [
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #103",
      "timeTargetSec": 45,
      "problem": "Pada ruang loket pelayanan yang beroperasi dua giliran kerja, petugas giliran pagi terbiasa membiarkan akun portal layanan tetap terbuka di komputer meja agar petugas giliran siang bisa langsung memproses berkas warga tanpa perlu masuk ulang. Kebiasaan itu dianggap mempercepat pergantian layanan. Sikap paling tepat Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Mengikuti kebiasaan membiarkan sesi portal terbuka saat antrean padat sampai keluar akun bersama ketika loket tutup sore.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Memproses berkas memakai akun petugas giliran lain mengaburkan akuntabilitas apabila terjadi kekeliruan data atau penyimpangan layanan."
        },
        {
          "id": "B",
          "text": "Selalu menutup sesi akun pribadi Anda saat pergantian giliran kerja, lalu menyarankan rekan memakai akun sendiri.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Disiplin menjaga keamanan sesi akun sendiri, tetapi belum mendorong kesepakatan prosedur serah terima akun yang konsisten di seluruh tim."
        },
        {
          "id": "C",
          "text": "Membiasakan keluar akun setiap selesai giliran tugas demi jejak audit jelas seraya menyepakati serah terima di rapat.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "D",
          "text": "Mengusulkan penambahan satu komputer cadangan khusus giliran siang kepada kepala supaya sesi tetap aktif saat loket buka.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Membiarkan sesi akun aktif tanpa pengawasan berisiko penyalahgunaan akses dan tidak efisien secara pengadaan perangkat."
        },
        {
          "id": "E",
          "text": "Mencatat jam pergantian petugas pada buku log meja loket tiap hari sebagai bukti rekam siapa petugas yang melayani.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Catatan buku log manual tidak menggantikan keabsahan log identitas pengguna di dalam sistem elektronik saat terjadi audit insiden."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi C): Menjaga integritas jejak audit setiap transaksi atas nama petugas sesungguhnya sekaligus membangun budaya keamanan akses bersama di loket.",
        "Pembeda Skor 5 vs Skor 4 (Opsi B): Disiplin menjaga keamanan sesi akun sendiri, tetapi belum mendorong kesepakatan prosedur serah terima akun yang konsisten di seluruh tim.",
        "Hindari Skor Terendah (Opsi A): Memproses berkas memakai akun petugas giliran lain mengaburkan akuntabilitas apabila terjadi kekeliruan data atau penyimpangan layanan."
      ],
      "answer": "`Opsi C` (Skor 5 · Adaptasi TIK: Tata Kelola Akun & Jejak Audit)",
      "shortcutNote": "Bandingkan Opsi C (Skor 5: proaktif & sistemik) vs Opsi B (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #104",
      "timeTargetSec": 45,
      "problem": "Setelah pengajuan surat keterangan dialihkan penuh ke portal daring, seorang warga lanjut usia datang ke loket layanan karena tidak memiliki ponsel pintar dan kesulitan memahami alur formulir elektronik. Antrean pemohon lain sedang berjalan lancar di loket sebelah. Langkah paling tepat Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Mengarahkan warga mendatangi gerai pengetikan daring di seberang kantor lalu mengunggah formulir elektroniknya siang ini.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Mengarahkan warga ke jasa pihak ketiga menambah beban biaya masyarakat dan memaparkan data pribadi ke pihak tidak berwenang."
        },
        {
          "id": "B",
          "text": "Memandu pengisian formulir lewat perangkat loket sampai berkas tuntas sebelum mengusulkan meja asistensi kepada kepala.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "C",
          "text": "Menjelaskan dengan sopan bahwa ketentuan baru mewajibkan tiap pemohon mendaftar mandiri daring sebelum pemeriksaan loket.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Menerapkan prosedur digital secara kaku tanpa pendampingan justru mengecualikan hak kelompok rentan atas layanan publik."
        },
        {
          "id": "D",
          "text": "Membantu mengisikan permohonan warga tersebut lewat komputer loket hari ini agar dokumennya cepat terproses sebelum sore.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Responsif membantu pemohon pada hari kejadian, tetapi belum mengusulkan pembenahan berkelanjutan bagi warga non-digital berikutnya."
        },
        {
          "id": "E",
          "text": "Memberikan selebaran panduan bergambar tata cara pendaftaran daring agar pemohon dapat meminta bantuan keluarga di rumah.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Panduan cetak belum menjawab kendala nyata pemohon yang tidak memiliki perangkat pintar maupun pendamping di lokasi."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi B): Menjamin hak pelayanan warga lanjut usia secara langsung lewat fasilitas kantor dan mendorong solusi sistemik berupa meja asistensi.",
        "Pembeda Skor 5 vs Skor 4 (Opsi D): Responsif membantu pemohon pada hari kejadian, tetapi belum mengusulkan pembenahan berkelanjutan bagi warga non-digital berikutnya.",
        "Hindari Skor Terendah (Opsi C): Menerapkan prosedur digital secara kaku tanpa pendampingan justru mengecualikan hak kelompok rentan atas layanan publik."
      ],
      "answer": "`Opsi B` (Skor 5 · Adaptasi TIK: Inklusi Digital & Aksesibilitas Warga)",
      "shortcutNote": "Bandingkan Opsi B (Skor 5: proaktif & sistemik) vs Opsi D (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #105",
      "timeTargetSec": 45,
      "problem": "Pada Senin pagi yang padat, aplikasi antrean daring di ruang pelayanan mendadak mengalami gangguan server sehingga layar nomor panggil kosong. Puluhan warga mulai resah karena khawatir waktu kerja mereka terbuang, sementara teknisi pusat masih menelusuri penyebab kendala. Tindakan paling tepat Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menyampaikan pengumuman penundaan pemanggilan loket sementara waktu sembari menunggu pulihnya server demi tertib urutan.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Menghentikan jalannya pemanggilan loket saat tersedia prosedur kontingensi menurunkan mutu dan kepercayaan layanan publik."
        },
        {
          "id": "B",
          "text": "Memeriksa kelengkapan fisik berkas warga lebih awal di meja depan supaya pemanggilan didasarkan pada kelengkapan berkas.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Berupaya proaktif, tetapi menggeser urutan panggilan berdasar kelengkapan berkas merugikan warga yang sudah mengantre lebih awal."
        },
        {
          "id": "C",
          "text": "Membagikan formulir penjadwalan ulang layanan daring bagi warga yang berkenan kembali besok guna mengurai ruang tunggu.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Meminta warga pulang dan kembali besok membebani biaya dan waktu masyarakat padahal mekanisme layanan luring darurat tersedia."
        },
        {
          "id": "D",
          "text": "Segera membuka tiket laporan gangguan pada portal bantuan pengelola TI, lalu menenangkan warga di ruang tunggu hingga pulih.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Sigap berkoordinasi ke tim TI dan ramah menenangkan warga, namun layanan tetap macet karena antrean cadangan luring belum dibuka."
        },
        {
          "id": "E",
          "text": "Mengaktifkan buku antrean luring darurat sesuai prosedur cadangan serta menyampaikan kabar estimasi pemulihan teknisi.",
          "score": 5,
          "isCorrect": true
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi E): Menjaga keberlanjutan layanan publik lewat protokol luring darurat yang adil sekaligus memberi kepastian informasi pemulihan ke warga.",
        "Pembeda Skor 5 vs Skor 4 (Opsi D): Sigap berkoordinasi ke tim TI dan ramah menenangkan warga, namun layanan tetap macet karena antrean cadangan luring belum dibuka.",
        "Hindari Skor Terendah (Opsi A): Menghentikan jalannya pemanggilan loket saat tersedia prosedur kontingensi menurunkan mutu dan kepercayaan layanan publik."
      ],
      "answer": "`Opsi E` (Skor 5 · Adaptasi TIK: Kontinuitas Layanan & Perbaikan Aplikasi)",
      "shortcutNote": "Bandingkan Opsi E (Skor 5: proaktif & sistemik) vs Opsi D (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #106",
      "timeTargetSec": 45,
      "problem": "Anda memimpin rapat koordinasi hibrida lintas empat puluh kecamatan untuk pertama kalinya. Pada sepuluh menit awal, sejumlah peserta di wilayah terpencil kesulitan membagikan layar paparan dan lupa mematikan mikrofon hingga timbul kebisingan, sementara jadwal rapat cukup padat. Langkah paling tepat Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menertibkan audio ruang rapat dari panel pengelola secara sigap, lalu meminta peserta daerah mengirim bahan lewat pesan.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Efektif meredam gangguan audio agar rapat berjalan, tetapi belum melatih kemampuan teknis peserta daerah memakai fitur berbagi layar."
        },
        {
          "id": "B",
          "text": "Menutup sesi rapat daring hari ini guna menjadwalkan pertemuan ulang pekan depan agar peserta sempat berlatih perangkat.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Membatalkan rapat lintas empat puluh kecamatan secara mendadak memboroskan waktu koordinasi padahal kendala teknis bisa dipandu cepat."
        },
        {
          "id": "C",
          "text": "Mengingatkan peserta satu per satu melalui kolom obrolan dengan sopan sebelum melanjutkan pembacaan materi sesuai alur.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Mengingatkan satu per satu di kolom obrolan lambat meredam kebisingan dan kurang membantu peserta yang terkendala teknis."
        },
        {
          "id": "D",
          "text": "Membiarkan ruang rapat berjalan apa adanya tanpa mengatur mikrofon peserta supaya sesi tanya jawab tidak perlu dipangkas.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Membiarkan gangguan suara berlangsung lalu memangkas ruang dialog menurunkan mutu komunikasi koordinasi lintas wilayah."
        },
        {
          "id": "E",
          "text": "Mengatur kendali mikrofon peserta dengan rapi untuk memandu berbagi layar dan menyiapkan panduan rapat berikutnya.",
          "score": 5,
          "isCorrect": true
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi E): Cekatan mengelola ruang rapat daring secara santun, memberdayakan peserta kecamatan berbagi layar, dan membangun kesiapan untuk sesi berikut.",
        "Pembeda Skor 5 vs Skor 4 (Opsi A): Efektif meredam gangguan audio agar rapat berjalan, tetapi belum melatih kemampuan teknis peserta daerah memakai fitur berbagi layar.",
        "Hindari Skor Terendah (Opsi D): Membiarkan gangguan suara berlangsung lalu memangkas ruang dialog menurunkan mutu komunikasi koordinasi lintas wilayah."
      ],
      "answer": "`Opsi E` (Skor 5 · Adaptasi TIK: Pendampingan Literasi Digital Tim)",
      "shortcutNote": "Bandingkan Opsi E (Skor 5: proaktif & sistemik) vs Opsi A (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #107",
      "timeTargetSec": 45,
      "problem": "Menjelang rapat pembahasan kebijakan daerah, seorang staf muda menyerahkan draf naskah akademik yang seluruhnya disusun menggunakan perangkat kecerdasan buatan publik lengkap dengan kutipan nomor peraturan dan angka statistik yang belum diperiksa keabsahannya. Waktu rapat tinggal dua jam. Tindakan paling tepat Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Meminta staf menyusun ulang seluruh naskah dari awal tanpa alat bantu digital dengan penjadwalan ulang rapat pekan depan.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Penolakan total terhadap alat bantu dan penundaan rapat kurang proporsional padahal verifikasi sumber resmi dapat dilakukan bersama."
        },
        {
          "id": "B",
          "text": "Memeriksa ulang kutipan aturan maupun angka statistik pada sumber asli bersama staf sekaligus membimbing batas bantu AI.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "C",
          "text": "Mengoreksi sendiri seluruh rujukan pasal maupun angka statistik pada draf, lalu menyerahkan revisi tepat sebelum rapat.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Berhasil menyelamatkan keakuratan dokumen rapat tepat waktu, tetapi melewatkan momen pembinaan agar staf memverifikasi sumber sendiri."
        },
        {
          "id": "D",
          "text": "Menambahkan catatan bahwa sebagian ringkasan memakai perangkat daring sehingga peserta rapat memeriksa ulang angkanya.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Transparan soal penggunaan alat bantu, namun menyerahkan dokumen belum terverifikasi ke forum pimpinan menurunkan kualitas tata kelola."
        },
        {
          "id": "E",
          "text": "Memakai alur gagasan utama beserta sebagian kutipan aturan dari draf tersebut sambil memperbarui angka usai rapat.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Membawa kutipan peraturan dan angka yang belum dicek keabsahannya ke rapat pimpinan berisiko melahirkan keputusan keliru."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi B): Menjaga akurasi fakta dan integritas kebijakan publik dari risiko halusinasi AI sekaligus mendampingi staf memakai teknologi secara bertanggung jawab.",
        "Pembeda Skor 5 vs Skor 4 (Opsi C): Berhasil menyelamatkan keakuratan dokumen rapat tepat waktu, tetapi melewatkan momen pembinaan agar staf memverifikasi sumber sendiri.",
        "Hindari Skor Terendah (Opsi E): Membawa kutipan peraturan dan angka yang belum dicek keabsahannya ke rapat pimpinan berisiko melahirkan keputusan keliru."
      ],
      "answer": "`Opsi B` (Skor 5 · Adaptasi TIK: Etika AI Generatif & Otomasi)",
      "shortcutNote": "Bandingkan Opsi B (Skor 5: proaktif & sistemik) vs Opsi C (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #108",
      "timeTargetSec": 45,
      "problem": "Seorang peneliti perguruan tinggi mengajukan permohonan data mentah kunjungan pasien puskesmas lengkap dengan nama, NIK, dan riwayat diagnosis selama dua tahun guna publikasi jurnal kebijakan kesehatan daerah. Riset tersebut berpotensi memberi masukan perbaikan layanan puskesmas. Sikap paling tepat Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menyampaikan keberatan menyerahkan catatan kunjungan berisi nama dan NIK pasien kepada peneliti demi menjaga privasi warga.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Tegas melindungi rahasia medis pasien, tetapi belum menawarkan format data agregat anonim agar manfaat riset kebijakan tetap tercapai."
        },
        {
          "id": "B",
          "text": "Menyediakan salinan data kunjungan pasien utuh dengan syarat peneliti menandatangani surat janji menjaga kerahasiaan isi.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Menyerahkan data medis utuh berisi NIK walau dengan janji kerahasiaan melanggar asas minimisasi dan perlindungan data spesifik UU PDP."
        },
        {
          "id": "C",
          "text": "Menyerahkan data diagnosis lengkap dengan inisial nama beserta tanggal lahir pasien agar peneliti bisa melacak kunjungan.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Kombinasi inisial, tanggal lahir, dan riwayat diagnosis di wilayah kecil tetap mudah diidentifikasi ulang sehingga melanggar privasi pasien."
        },
        {
          "id": "D",
          "text": "Meminta peneliti melengkapi surat pengantar tertulis dari kampus dahulu sebelum menelaah kolom identitas yang boleh dibuka.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Surat pengantar kampus tidak otomatis memberi hak membuka NIK dan identitas medis spesifik pasien tanpa dasar hukum dan persetujuan."
        },
        {
          "id": "E",
          "text": "Menawarkan format agregat anonim kepada peneliti atas izin kepala dinas agar batasan medis spesifik UU PDP tetap terjaga.",
          "score": 5,
          "isCorrect": true
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi E): Menegakkan perlindungan data kesehatan bersifat spesifik dalam UU PDP sambil tetap mendukung riset publik lewat data teranonimisasi sah.",
        "Pembeda Skor 5 vs Skor 4 (Opsi A): Tegas melindungi rahasia medis pasien, tetapi belum menawarkan format data agregat anonim agar manfaat riset kebijakan tetap tercapai.",
        "Hindari Skor Terendah (Opsi B): Menyerahkan data medis utuh berisi NIK walau dengan janji kerahasiaan melanggar asas minimisasi dan perlindungan data spesifik UU PDP."
      ],
      "answer": "`Opsi E` (Skor 5 · Adaptasi TIK: Privasi Data & Kepatuhan Etis)",
      "shortcutNote": "Bandingkan Opsi E (Skor 5: proaktif & sistemik) vs Opsi A (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #109",
      "timeTargetSec": 45,
      "problem": "Selama mengikuti kegiatan evaluasi anggaran di luar kota, tiga pegawai subbagian Anda terbiasa membuka portal dokumen rahasia instansi memakai jaringan Wi-Fi gratis terbuka di kedai kopi umum tanpa mengaktifkan terowongan jaringan privat aman (VPN) resmi kantor dengan alasan koneksi langsung terasa lebih cepat. Tindakan paling tepat Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menyarankan ketiga pegawai cukup memposisikan layar laptop agar tidak diintip pengunjung sebelah selama bertugas di luar.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Hanya menjaga sudut pandang fisik."
        },
        {
          "id": "B",
          "text": "Mengajak ketiganya beralih memakai jaringan seluler pribadi sambil tetap menunggu jadwal pembinaan penggunaan VPN oleh TI.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Beralih ke hotspot pribadi tanpa panduan VPN standar instansi kurang membangun tata kelola baku."
        },
        {
          "id": "C",
          "text": "Meminta ketiganya mengaktifkan jalur VPN kantor seketika dan menyegarkan panduan koneksi jaringan aman saat tugas luar kota.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "D",
          "text": "Mengumpulkan berkas dokumen penting agar dikerjakan khusus di kantor pusat sepulangnya dari perjalanan dinas luar kota nanti.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Menghentikan produktivitas dinas luar."
        },
        {
          "id": "E",
          "text": "Mengirimkan tautan artikel berita bahaya peretasan Wi-Fi publik ke grup percakapan subbagian seusai jam rapat evaluasi malam.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Informatif berbagi artikel edukasi di malam hari, namun membiarkan koneksi dokumen rahasia terbuka berlangsung sepanjang jam kerja di kedai kopi tanpa penindakan segera."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi C): Langsung memutus risiko penyadapan trafik data rahasia negara di jaringan terbuka dengan mewajibkan koneksi VPN instansi saat itu juga dan memperkuat pembiasaan literasi keamanan siber bagi tim perjalanan dinas.",
        "Pembeda Skor 5 vs Skor 4 (Opsi E): Informatif berbagi artikel edukasi di malam hari, namun membiarkan koneksi dokumen rahasia terbuka berlangsung sepanjang jam kerja di kedai kopi tanpa penindakan segera.",
        "Hindari Skor Terendah (Opsi A): Hanya menjaga sudut pandang fisik."
      ],
      "answer": "`Opsi C` (Skor 5 · Adaptasi TIK: Keamanan Siber & Proteksi Akses)",
      "shortcutNote": "Bandingkan Opsi C (Skor 5: proaktif & sistemik) vs Opsi E (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #110",
      "timeTargetSec": 45,
      "problem": "Instansi Anda mulai menerapkan Tanda Tangan Elektronik tersertifikasi BSrE guna mempercepat pengesahan surat keputusan layanan. Seorang pejabat senior mengusulkan tetap menempel gambar pindaian tanda tangan basah pada berkas PDF dengan pertimbangan lebih ringkas saat jadwal sedang padat. Sikap paling tepat Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menerapkan TTE tersertifikasi pada seluruh naskah bagian tugas Anda sambil menunggu arahan penyesuaian dari kepala unit.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Patuh secara individu, namun membiarkan standar ganda keabsahan dokumen elektronik di dalam satu unit pelayanan."
        },
        {
          "id": "B",
          "text": "Menyampaikan kekuatan hukum TTE BSrE dibanding gambar pindaian secara ramah sebelum mendampingi aktivasi sertifikat beliau.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "C",
          "text": "Mengirimkan salinan pedoman ketentuan kekuatan hukum TTE lewat surel kantor supaya pejabat menelaah dasar aturannya utuh.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Formal dan akurat menyampaikan rujukan aturan, tetapi belum membantu mengatasi kendala teknis aktivasi yang dialami pejabat senior."
        },
        {
          "id": "D",
          "text": "Mengikuti usulan pemakaian gambar pindaian tanda tangan basah pada berkas mendesak supaya penerbitan surat tidak tertunda.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Gambar pindaian tanda tangan basah mudah disalin atau dipalsukan serta tidak memiliki verifikasi keutuhan dokumen secara elektronik."
        },
        {
          "id": "E",
          "text": "Menyampaikan keberatan atas usulan pemakaian gambar pindaian di tengah rapat agar penerapan aturan elektronik berjalan tegas.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Penolakan langsung di hadapan forum rapat tanpa tawaran pendampingan praktis berpotensi menimbulkan resistensi terhadap sistem baru."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi B): Mengedukasi kepastian hukum dan keamanan anti-pemalsuan TTE BSrE secara persuasif sambil mendampingi aktivasi agar hambatan teknis tuntas.",
        "Pembeda Skor 5 vs Skor 4 (Opsi C): Formal dan akurat menyampaikan rujukan aturan, tetapi belum membantu mengatasi kendala teknis aktivasi yang dialami pejabat senior.",
        "Hindari Skor Terendah (Opsi D): Gambar pindaian tanda tangan basah mudah disalin atau dipalsukan serta tidak memiliki verifikasi keutuhan dokumen secara elektronik."
      ],
      "answer": "`Opsi B` (Skor 5 · Adaptasi TIK: Interoperabilitas & Satu Data)",
      "shortcutNote": "Bandingkan Opsi B (Skor 5: proaktif & sistemik) vs Opsi C (Skor 4: baik namun masih parsial)."
    }
  ],
  "mod-42-skd-tkp-antiradikalisme": [
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #96",
      "timeTargetSec": 45,
      "problem": "Pengelola buletin elektronik pada portal kepegawaian internal menerbitkan ulasan artikel eksternal yang secara sepihak melabeli sesat salah satu komunitas penghayat kepercayaan warga lokal dan mengajak pegawai tidak memproses permohonan surat keterangan mereka sampai ada kejelasan fatwa resmi daerah. Langkah paling tepat Anda lakukan adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menambahkan kolom komentar pembaca di bawah artikel portal pegawai agar beragam sudut pandang aparatur dapat beradu argumen.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Membiarkan polemik keyakinan di kanal resmi kantor."
        },
        {
          "id": "B",
          "text": "Meminta tim redaksi menyunting bagian ajakan penahanan layanan berkas saja dengan tetap menayangkan ulasan opini keyakinannya.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Sekadar memotong ajakan boikot tetapi membiarkan pelabelan sesat warga lokal tetap bertengger di portal negara."
        },
        {
          "id": "C",
          "text": "Menyampaikan keberatan isi artikel di ruang kerja admin buletin pada jam istirahat agar berhati-hati memilih topik.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Berani menegur secara personal di waktu istirahat, namun membiarkan artikel hasutan tetap tayang di portal resmi pegawai."
        },
        {
          "id": "D",
          "text": "Menurunkan artikel intoleran itu seketika dari beranda portal pegawai dalam pembenahan alur kurasi materi pra-publikasi admin.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "E",
          "text": "Menyarankan staf layanan tetap memproses berkas warga seperti biasa tanpa menanggapi isi tulisan opini buletin internal.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Membiarkan admin menyebar hasutan diskriminasi."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi D): Langsung memulihkan netralitas ruang digital internal negara dari provokasi intoleran yang mengancam pelayanan publik sekaligus memperbaiki prosedur kurasi pra-publikasi admin portal.",
        "Pembeda Skor 5 vs Skor 4 (Opsi C): Berani menegur secara personal di waktu istirahat, namun membiarkan artikel hasutan tetap tayang di portal resmi pegawai.",
        "Hindari Skor Terendah (Opsi E): Membiarkan admin menyebar hasutan diskriminasi."
      ],
      "answer": "`Opsi D` (Skor 5 · Anti-Radikalisme: Moderasi Ruang Digital Kerja)",
      "shortcutNote": "Bandingkan Opsi D (Skor 5: proaktif & sistemik) vs Opsi C (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #97",
      "timeTargetSec": 45,
      "problem": "Sejumlah orang tua murid disertai anggota organisasi masyarakat berkumpul di halaman kantor dinas pendidikan menuntut penghentian kegiatan pertukaran seni daerah antar-sekolah minggu depan dengan ancaman akan menyegel pintu gerbang sekolah pelaksana apabila tuntutan mereka tidak disetujui hari ini juga. Sebagai koordinator kegiatan dinas, sikap Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menyatakan pembatalan program pertukaran seni sekolah pekan depan di hadapan pengunjuk rasa agar situasi cepat kondusif.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Menyerah pada intimidasi."
        },
        {
          "id": "B",
          "text": "Meminta petugas keamanan mengunci gerbang utama dinas pendidikan dan menolak menemui perwakilan penuntut yang mengancam fisik.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Memutus komunikasi total memicu eskalasi halaman."
        },
        {
          "id": "C",
          "text": "Menampung tuntutan pengunjuk rasa dalam notulensi resmi, serta menjanjikan peninjauan jadwal acara sampai situasi reda.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Membekukan acara berarti tunduk sementara pada ancaman."
        },
        {
          "id": "D",
          "text": "Menerima perwakilan penuntut bermusyawarah tenang bersama aparat berwajib untuk menjamin program seni tetap aman terlaksana.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "E",
          "text": "Mengundang kepala sekolah pelaksana berdiskusi internal menentukan apakah acara seni perlu dipindah ke gedung tertutup kabupaten.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Mencoba mencari opsi lokasi tertutup agar acara berlanjut, namun menghindari dialog langsung dan membiarkan ruang publik sekolah mundur oleh ancaman kekerasan."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi D): Menolak tekanan pemaksaan ancaman penyegelan secara bermartabat dengan memfasilitasi dialog terbuka bersama perwakilan serta aparat pengamanan demi menjamin program pendidikan kebhinekaan tetap aman terselenggara.",
        "Pembeda Skor 5 vs Skor 4 (Opsi E): Mencoba mencari opsi lokasi tertutup agar acara berlanjut, namun menghindari dialog langsung dan membiarkan ruang publik sekolah mundur oleh ancaman kekerasan.",
        "Hindari Skor Terendah (Opsi A): Menyerah pada intimidasi."
      ],
      "answer": "`Opsi D` (Skor 5 · Anti-Radikalisme: Mediasi Konflik & Penolakan Kekerasan)",
      "shortcutNote": "Bandingkan Opsi D (Skor 5: proaktif & sistemik) vs Opsi E (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #98",
      "timeTargetSec": 45,
      "problem": "Sebagai juri lomba karya tulis ilmiah pelajar tingkat kota bertema tata kelola kota masa depan, Anda membaca satu naskah berargumen rapi secara bahasa namun di bagian kesimpulan mengusulkan pembatasan hak suara warga berlatar agama minoritas dalam pemilihan ketua wilayah demi keseragaman nilai lokal. Ketua panitia bertanya apakah esai tersebut perlu diloloskan ke babak final karena nilainya tinggi. Sikap Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Meloloskan esai itu ke babak final supaya juri lain dapat mengkritik langsung kesimpulannya saat forum terbuka.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Mengakomodasi panggung gagasan diskriminatif."
        },
        {
          "id": "B",
          "text": "Memberi tahu guru pembimbing penulis agar menyunting paragraf kesimpulan sebelum karya dinilai di rapat penjurian.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Membuka celah revisi diam-diam demi nilai tinggi."
        },
        {
          "id": "C",
          "text": "Menggunakan hak nilai tidak meloloskan esai karena melanggar kesetaraan konstitusi serta memberi catatan edukatif tertulis.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Tegas menjaga batas konstitusi melalui skor dan ulasan edukatif, namun kurang mengikat mekanisme putusan kolektif standar rubrik penyelenggara lomba."
        },
        {
          "id": "D",
          "text": "Mengumpulkan dewan juri memeriksa aturan lomba supaya peserta pemula yang keliru diberi teguran tanpa pengurangan skor.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Memaklumi penyangkalan hak dasar warga."
        },
        {
          "id": "E",
          "text": "Mendiskualifikasi karya pengikis hak konstitusional warga berdasar rubrik dewan juri dengan mengirim ulasan tertulisnya ke tim.",
          "score": 5,
          "isCorrect": true
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi E): Menegakkan batas jelas antara kebebasan berpikir ilmiah dan gagasan yang meruntuhkan hak konstitusional kesetaraan warga melalui putusan rubrik juri yang objektif disertai pembinaan edukatif tertulis.",
        "Pembeda Skor 5 vs Skor 4 (Opsi C): Tegas menjaga batas konstitusi melalui skor dan ulasan edukatif, namun kurang mengikat mekanisme putusan kolektif standar rubrik penyelenggara lomba.",
        "Hindari Skor Terendah (Opsi D): Memaklumi penyangkalan hak dasar warga."
      ],
      "answer": "`Opsi E` (Skor 5 · Anti-Radikalisme: Batas Ideologi & Kebebasan Berpendapat)",
      "shortcutNote": "Bandingkan Opsi E (Skor 5: proaktif & sistemik) vs Opsi C (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #99",
      "timeTargetSec": 45,
      "problem": "Menjelang masa pemungutan suara pemilihan umum, dua kelompok staf di ruang kerja Anda mulai saling menyindir mengenai pilihan calon kepala daerah hingga menghambat koordinasi penyusunan laporan layanan bulanan. Masing-masing pihak merasa sekadar menyampaikan hak berpendapat. Langkah paling tepat Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Mengingatkan kedua pihak bahwa pilihan politik dihormati secara pribadi supaya ruang kerja Anda kembali melayani warga.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "B",
          "text": "Memindahkan pembagian tugas penyusunan laporan lewat surel kantor agar kedua kelompok jarang bertatap muka di ruangan.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Solusi teknis menghindari gesekan sementara, namun tidak meluruskan ketegangan polarisasi politik yang mengganggu iklim tim."
        },
        {
          "id": "C",
          "text": "Menyampaikan peringatan keras di depan seluruh pegawai unit serta melaporkan kedua kelompok ke bagian kepegawaian hari itu.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Ancaman pelaporan terbuka secara langsung memicu ketegangan baru padahal mediasi tenang di tingkat unit dapat meredam situasi."
        },
        {
          "id": "D",
          "text": "Memfokuskan diri menuntaskan bagian data laporan Anda sendiri sambil menunggu kepala subbagian menenangkan perdebatan staf.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Terlalu pasif menghadapi polarisasi politik di ruang kerja yang mulai menghambat mutu koordinasi layanan masyarakat."
        },
        {
          "id": "E",
          "text": "Mengajak kedua kelompok menunda obrolan politik sampai jam pulang kantor agar penyusunan laporan layanan bulanan lancar.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Meredam perdebatan dan menyelamatkan tenggat laporan, tetapi belum menegaskan prinsip ruang kerja aparatur yang bebas tekanan politik."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi A): Menjaga keseimbangan hak pilih pribadi pegawai dengan kewajiban netralitas ruang kerja secara persuasif agar layanan publik tetap utama.",
        "Pembeda Skor 5 vs Skor 4 (Opsi E): Meredam perdebatan dan menyelamatkan tenggat laporan, tetapi belum menegaskan prinsip ruang kerja aparatur yang bebas tekanan politik.",
        "Hindari Skor Terendah (Opsi D): Terlalu pasif menghadapi polarisasi politik di ruang kerja yang mulai menghambat mutu koordinasi layanan masyarakat."
      ],
      "answer": "`Opsi A` (Skor 5 · Anti-Radikalisme: Netralitas & Polarisasi Politik)",
      "shortcutNote": "Bandingkan Opsi A (Skor 5: proaktif & sistemik) vs Opsi E (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #100",
      "timeTargetSec": 45,
      "problem": "Dalam proses kurasi papan informasi pameran sejarah kemerdekaan daerah untuk pelajar SMP se-kabupaten, seorang desainer mitra lepas menyelipkan foto dan kutipan tokoh gerakan separatis bersenjata masa lalu dengan judul pahlawan lokal alternatif yang memperjuangkan kedaulatan rakyat tanpa persetujuan kurator sejarah resmi. Tindakan tepat Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menarik panel pemuja gerakan separatis itu sambil menyusun ulang narasi keutuhan negara yang terverifikasi sejarawan.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "B",
          "text": "Menutup kutipan tokoh separatis memakai stiker catatan kaki netral supaya diskusi kritis pelajar di kelas tetap hidup.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Catatan kaki tidak menetralkan pemujaan separatisme."
        },
        {
          "id": "C",
          "text": "Mengirim pesan pribadi ke desainer mitra agar menyunting ulang warna desain panel pameran tanpa mengganti nama tokoh lokalnya.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Kompromi substansi demi estetika."
        },
        {
          "id": "D",
          "text": "Mengajak guru sejarah daerah mendampingi siswa berkeliling ruang pameran guna memberi penjelasan kontekstual lisan.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Baik menghadirkan pendampingan guru sejarah secara lisan, namun membiarkan panel glorifikasi separatisme tetap terpampang resmi berisiko terekam dan disebarluaskan siswa."
        },
        {
          "id": "E",
          "text": "Menghentikan seluruh agenda pembukaan pameran sejarah kabupaten pekan ini, lalu meninjau ulang kontrak kerja desainer mitra.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Membatalkan seluruh pameran tanpa mengganti satu panel bermasalah kurang efektif."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi A): Mengoreksi penyusupan glorifikasi separatisme sebelum mengedukasi pelajar secara keliru melalui penggantian konten berbasis otoritas sejarawan resmi guna menjaga ketepatan fakta dan wawasan kebangsaan.",
        "Pembeda Skor 5 vs Skor 4 (Opsi D): Baik menghadirkan pendampingan guru sejarah secara lisan, namun membiarkan panel glorifikasi separatisme tetap terpampang resmi berisiko terekam dan disebarluaskan siswa.",
        "Hindari Skor Terendah (Opsi C): Kompromi substansi demi estetika."
      ],
      "answer": "`Opsi A` (Skor 5 · Anti-Radikalisme: Kurasi Program & Narasi Publik)",
      "shortcutNote": "Bandingkan Opsi A (Skor 5: proaktif & sistemik) vs Opsi D (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #101",
      "timeTargetSec": 45,
      "problem": "Seorang pegawai senior yang kerap membantu pekerjaan Anda mengajak Anda dan beberapa staf muda menghadiri pertemuan tertutup berbiaya gratis di luar kota pada akhir pekan. Ia berpesan agar acara dirahasiakan dari pimpinan dan menyebut kelompok di luar lingkarannya patut dijauhi. Sikap paling tepat Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Meminta rincian susunan acara beserta daftar pembicara tertulis terlebih dahulu sebelum menimbang kehadiran pada pekan depan.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Berusaha memverifikasi dahulu, padahal syarat kerahasiaan dari pimpinan dan ajakan menjauhi kelompok lain sudah menjadi indikator kuat."
        },
        {
          "id": "B",
          "text": "Menyampaikan penolakan halus berdasar komitmen kebangsaan pegawai sebelum mengabarkan temuan itu secara tertutup ke atasan.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "C",
          "text": "Menyampaikan alasan sopan tidak ikut pertemuan tertutup itu, lalu mengingatkan rekan muda menjauhi agenda eksklusif.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Melindungi diri dan mengingatkan rekan muda, tetapi belum melaporkan indikasi perekrutan eksklusif ke saluran pembinaan resmi."
        },
        {
          "id": "D",
          "text": "Memilih menyatakan sibuk dengan urusan keluarga secara singkat sambil membiarkan rekan muda menentukan keputusannya sendiri.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Sekadar menghindar pribadi tanpa melindungi rekan muda maupun melapor deteksi dini membiarkan potensi paparan berlanjut."
        },
        {
          "id": "E",
          "text": "Menceritakan kecurigaan atas ajakan pegawai senior itu di ruang santai kantor agar seluruh staf mewaspadai pertemuan tersebut.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Menyebarkan kecurigaan lewat gosip ruang kantor merusak proses verifikasi objektif dan berisiko menimbulkan fitnah internal."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi B): Tegas menolak ajakan pertemuan eksklusif tertutup dengan santun sekaligus mengaktifkan kewaspadaan kelembagaan untuk melindungi staf muda.",
        "Pembeda Skor 5 vs Skor 4 (Opsi C): Melindungi diri dan mengingatkan rekan muda, tetapi belum melaporkan indikasi perekrutan eksklusif ke saluran pembinaan resmi.",
        "Hindari Skor Terendah (Opsi D): Sekadar menghindar pribadi tanpa melindungi rekan muda maupun melapor deteksi dini membiarkan potensi paparan berlanjut."
      ],
      "answer": "`Opsi B` (Skor 5 · Anti-Radikalisme: Deteksi Dini & Pembinaan Berjenjang)",
      "shortcutNote": "Bandingkan Opsi B (Skor 5: proaktif & sistemik) vs Opsi C (Skor 4: baik namun masih parsial)."
    },
    {
      "sourceBadge": "Tryout SKD Paket 1 · Soal #102",
      "timeTargetSec": 45,
      "problem": "Pada pelaksanaan bimbingan teknis pegawai se-provinsi yang berlangsung padat dari pagi hingga malam selama tiga hari, panitia jadwal menolak izin keluar sementara bagi tiga staf berkeyakinan tertentu yang meminta jeda satu jam sore hari untuk mengikuti ritual peribadatan hari besar agamanya karena khawatir susunan acara tertinggal. Sikap tepat Anda adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menjelaskan kepada ketiga staf bahwa kehadiran penuh seluruh sesi pleno menjadi syarat mutlak penerbitan sertifikat kelulusan.",
          "score": 1,
          "isCorrect": false,
          "trapReason": "Skor 1: Menjadikan sertifikat alat tekan hak berkeyakinan."
        },
        {
          "id": "B",
          "text": "Mengizinkan ketiga staf beribadah sore hari sambil menugasi panitia mengirimkan ringkasan materi yang sempat terlewat.",
          "score": 5,
          "isCorrect": true
        },
        {
          "id": "C",
          "text": "Menawarkan penyediaan sudut ruang pertemuan hotel yang sunyi sebagai tempat doa pribadi singkat di waktu jeda minum kopi sore.",
          "score": 3,
          "isCorrect": false,
          "trapReason": "Skor 3: Memaksa mengganti ritual hari besar di sudut lobi minum kopi tidak sepadan."
        },
        {
          "id": "D",
          "text": "Meminta ketiganya menuntaskan semua materi wajib dulu sebelum mengikuti ibadah keluarga pada malam hari sesudah acara.",
          "score": 2,
          "isCorrect": false,
          "trapReason": "Skor 2: Memaksakan penjadwalan ibadah ke malam hari."
        },
        {
          "id": "E",
          "text": "Membantu mengajukan dispensasi lisan ke narasumber untuk memastikan absensi sesi sore tetap sah dalam daftar hadir resmi.",
          "score": 4,
          "isCorrect": false,
          "trapReason": "Skor 4: Berempati memperjuangkan absensi lisan ke pemateri, namun belum menjamin pemulihan materi teknis bagi peserta serta perbaikan izin di panitia resmi."
        }
      ],
      "steps": [
        "Kunci Skor 5 (Opsi B): Menerapkan kepemimpinan inklusif dengan memfasilitasi hak ibadah bermartabat di hari besar tanpa menghukum kompetensi profesional peserta lewat penyediaan ringkasan materi terlewat.",
        "Pembeda Skor 5 vs Skor 4 (Opsi E): Berempati memperjuangkan absensi lisan ke pemateri, namun belum menjamin pemulihan materi teknis bagi peserta serta perbaikan izin di panitia resmi.",
        "Hindari Skor Terendah (Opsi A): Menjadikan sertifikat alat tekan hak berkeyakinan."
      ],
      "answer": "`Opsi B` (Skor 5 · Anti-Radikalisme: Kebebasan Keyakinan & Kepemimpinan Inklusif)",
      "shortcutNote": "Bandingkan Opsi B (Skor 5: proaktif & sistemik) vs Opsi E (Skor 4: baik namun masih parsial)."
    }
  ]
};
