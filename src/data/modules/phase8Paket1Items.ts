import type { ModuleExample } from "../../types/modules";
import { PHASE8_FIGURAL_ASSETS } from "./phase8FiguralAssets";

export const PAKET1_TIU_EXAMPLES: Record<string, ModuleExample> = {
  "#32": {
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
  "#35": {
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
  "#31": {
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
  "#34": {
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
  "#33": {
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
  "#36": {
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
  "#37": {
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
  "#49": {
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
  "#52": {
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
  "#50": {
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
  "#53": {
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
  "#51": {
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
  "#54": {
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
  "#39": {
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
  "#42": {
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
  "#45": {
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
  "#47": {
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
  "#38": {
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
  "#40": {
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
  "#41": {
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
  "kolom_bonus": {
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
  "#43": {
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
  "#44": {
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
  "#46": {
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
  "#48": {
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
  "#61": {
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
  "#64": {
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
  "#62": {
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
  "#63": {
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
  "#65": {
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
  "#55": {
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
  "#58": {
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
  "#56": {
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
  "#59": {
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
  "#57": {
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
  "#60": {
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
};
