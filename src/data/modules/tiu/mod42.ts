import type { LearningModule } from "../../../types/modules";
import { PAKET1_TIU_EXAMPLES } from "../phase8Paket1Items";

const PHASE8_NAME = "Fase 8: Bedah Tryout SKD TIU Fokus Per Topik (13 Modul)";

/**
 * Gambar contoh anti-cermin (Latihan HOTS 2026). SVG yang sama dengan modul lama,
 * tidak digambar ulang.
 */
const ANTI_MIRROR_SVG =
  "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%20640%20220'%20width%3D'640'%20height%3D'220'%20style%3D'font-family%3Asystem-ui%2Csans-serif'%3E%3Crect%20x%3D'8'%20y%3D'8'%20width%3D'624'%20height%3D'92'%20rx%3D'10'%20fill%3D'%23f8fafc'%20stroke%3D'%23cbd5e1'%2F%3E%3Crect%20x%3D'46'%20y%3D'18'%20width%3D'72'%20height%3D'72'%20rx%3D'8'%20fill%3D'%23ffffff'%20stroke%3D'%2318181b'%20stroke-width%3D'2'%2F%3E%3Cg%20transform%3D'translate(82%2054)'%3E%3Cline%20x1%3D'-8'%20y1%3D'20'%20x2%3D'-8'%20y2%3D'-20'%20stroke%3D'%2318181b'%20stroke-width%3D'4'%2F%3E%3Cpolygon%20points%3D'-6%2C-20%2018%2C-12%20-6%2C-2'%20fill%3D'%2318181b'%2F%3E%3Ccircle%20cx%3D'-18'%20cy%3D'12'%20r%3D'4.5'%20fill%3D'%2318181b'%2F%3E%3C%2Fg%3E%3Ctext%20x%3D'140'%20y%3D'60'%20font-size%3D'18'%20font-weight%3D'800'%20fill%3D'%2318181b'%3E%E2%86%92%3C%2Ftext%3E%3Crect%20x%3D'168'%20y%3D'18'%20width%3D'72'%20height%3D'72'%20rx%3D'8'%20fill%3D'%23ffffff'%20stroke%3D'%2318181b'%20stroke-width%3D'2'%2F%3E%3Cg%20transform%3D'translate(204%2054)%20rotate(90)'%3E%3Cline%20x1%3D'-8'%20y1%3D'20'%20x2%3D'-8'%20y2%3D'-20'%20stroke%3D'%2318181b'%20stroke-width%3D'4'%2F%3E%3Cpolygon%20points%3D'-6%2C-20%2018%2C-12%20-6%2C-2'%20fill%3D'%23ffffff'%20stroke%3D'%2318181b'%20stroke-width%3D'2'%2F%3E%3Ccircle%20cx%3D'-18'%20cy%3D'12'%20r%3D'4.5'%20fill%3D'%2318181b'%2F%3E%3C%2Fg%3E%3Ctext%20x%3D'320'%20y%3D'60'%20text-anchor%3D'middle'%20font-size%3D'18'%20font-weight%3D'800'%20fill%3D'%2318181b'%3E%3A%3A%3C%2Ftext%3E%3Crect%20x%3D'396'%20y%3D'18'%20width%3D'72'%20height%3D'72'%20rx%3D'8'%20fill%3D'%23ffffff'%20stroke%3D'%2318181b'%20stroke-width%3D'2'%2F%3E%3Cg%20transform%3D'translate(432%2054)%20rotate(180)'%3E%3Cline%20x1%3D'-8'%20y1%3D'20'%20x2%3D'-8'%20y2%3D'-20'%20stroke%3D'%2318181b'%20stroke-width%3D'4'%2F%3E%3Cpolygon%20points%3D'-6%2C-20%2018%2C-12%20-6%2C-2'%20fill%3D'%23ffffff'%20stroke%3D'%2318181b'%20stroke-width%3D'2'%2F%3E%3Ccircle%20cx%3D'-18'%20cy%3D'12'%20r%3D'4.5'%20fill%3D'%2318181b'%2F%3E%3C%2Fg%3E%3Ctext%20x%3D'490'%20y%3D'60'%20font-size%3D'18'%20font-weight%3D'800'%20fill%3D'%2318181b'%3E%E2%86%92%3C%2Ftext%3E%3Crect%20x%3D'518'%20y%3D'18'%20width%3D'72'%20height%3D'72'%20rx%3D'8'%20fill%3D'%23e4e4e7'%20stroke%3D'%2318181b'%20stroke-width%3D'2'%20stroke-dasharray%3D'4%203'%2F%3E%3Ctext%20x%3D'554'%20y%3D'62'%20text-anchor%3D'middle'%20font-size%3D'24'%20font-weight%3D'800'%20fill%3D'%2318181b'%3E%3F%3C%2Ftext%3E%3Crect%20x%3D'24'%20y%3D'114'%20width%3D'108'%20height%3D'94'%20rx%3D'8'%20fill%3D'%23f8fafc'%20stroke%3D'%23cbd5e1'%2F%3E%3Ctext%20x%3D'78'%20y%3D'130'%20text-anchor%3D'middle'%20font-size%3D'12'%20font-weight%3D'700'%20fill%3D'%2318181b'%3E(A)%3C%2Ftext%3E%3Cg%20transform%3D'translate(78%20172)%20scale(-1%201)%20rotate(270)'%3E%3Cline%20x1%3D'-8'%20y1%3D'20'%20x2%3D'-8'%20y2%3D'-20'%20stroke%3D'%2318181b'%20stroke-width%3D'4'%2F%3E%3Cpolygon%20points%3D'-6%2C-20%2018%2C-12%20-6%2C-2'%20fill%3D'%2318181b'%2F%3E%3Ccircle%20cx%3D'-18'%20cy%3D'12'%20r%3D'4.5'%20fill%3D'%2318181b'%2F%3E%3C%2Fg%3E%3Crect%20x%3D'144'%20y%3D'114'%20width%3D'108'%20height%3D'94'%20rx%3D'8'%20fill%3D'%23f8fafc'%20stroke%3D'%23cbd5e1'%2F%3E%3Ctext%20x%3D'198'%20y%3D'130'%20text-anchor%3D'middle'%20font-size%3D'12'%20font-weight%3D'700'%20fill%3D'%2318181b'%3E(B)%3C%2Ftext%3E%3Cg%20transform%3D'translate(198%20172)%20rotate(270)'%3E%3Cline%20x1%3D'-8'%20y1%3D'20'%20x2%3D'-8'%20y2%3D'-20'%20stroke%3D'%2318181b'%20stroke-width%3D'4'%2F%3E%3Cpolygon%20points%3D'-6%2C-20%2018%2C-12%20-6%2C-2'%20fill%3D'%2318181b'%2F%3E%3Ccircle%20cx%3D'-18'%20cy%3D'12'%20r%3D'4.5'%20fill%3D'%2318181b'%2F%3E%3C%2Fg%3E%3Crect%20x%3D'264'%20y%3D'114'%20width%3D'108'%20height%3D'94'%20rx%3D'8'%20fill%3D'%23f8fafc'%20stroke%3D'%23cbd5e1'%2F%3E%3Ctext%20x%3D'318'%20y%3D'130'%20text-anchor%3D'middle'%20font-size%3D'12'%20font-weight%3D'700'%20fill%3D'%2318181b'%3E(C)%3C%2Ftext%3E%3Cg%20transform%3D'translate(318%20172)%20rotate(270)'%3E%3Cline%20x1%3D'-8'%20y1%3D'20'%20x2%3D'-8'%20y2%3D'-20'%20stroke%3D'%2318181b'%20stroke-width%3D'4'%2F%3E%3Cpolygon%20points%3D'-6%2C-20%2018%2C-12%20-6%2C-2'%20fill%3D'%23ffffff'%20stroke%3D'%2318181b'%20stroke-width%3D'2'%2F%3E%3Ccircle%20cx%3D'-18'%20cy%3D'12'%20r%3D'4.5'%20fill%3D'%2318181b'%2F%3E%3C%2Fg%3E%3Crect%20x%3D'384'%20y%3D'114'%20width%3D'108'%20height%3D'94'%20rx%3D'8'%20fill%3D'%23f8fafc'%20stroke%3D'%23cbd5e1'%2F%3E%3Ctext%20x%3D'438'%20y%3D'130'%20text-anchor%3D'middle'%20font-size%3D'12'%20font-weight%3D'700'%20fill%3D'%2318181b'%3E(D)%3C%2Ftext%3E%3Cg%20transform%3D'translate(438%20172)%20rotate(90)'%3E%3Cline%20x1%3D'-8'%20y1%3D'20'%20x2%3D'-8'%20y2%3D'-20'%20stroke%3D'%2318181b'%20stroke-width%3D'4'%2F%3E%3Cpolygon%20points%3D'-6%2C-20%2018%2C-12%20-6%2C-2'%20fill%3D'%2318181b'%2F%3E%3Ccircle%20cx%3D'-18'%20cy%3D'12'%20r%3D'4.5'%20fill%3D'%2318181b'%2F%3E%3C%2Fg%3E%3Crect%20x%3D'504'%20y%3D'114'%20width%3D'108'%20height%3D'94'%20rx%3D'8'%20fill%3D'%23f8fafc'%20stroke%3D'%23cbd5e1'%2F%3E%3Ctext%20x%3D'558'%20y%3D'130'%20text-anchor%3D'middle'%20font-size%3D'12'%20font-weight%3D'700'%20fill%3D'%2318181b'%3E(E)%3C%2Ftext%3E%3Cg%20transform%3D'translate(558%20172)%20scale(-1%201)%20rotate(90)'%3E%3Cline%20x1%3D'-8'%20y1%3D'20'%20x2%3D'-8'%20y2%3D'-20'%20stroke%3D'%2318181b'%20stroke-width%3D'4'%2F%3E%3Cpolygon%20points%3D'-6%2C-20%2018%2C-12%20-6%2C-2'%20fill%3D'%2318181b'%2F%3E%3Ccircle%20cx%3D'-18'%20cy%3D'12'%20r%3D'4.5'%20fill%3D'%2318181b'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E";

/**
 * Modul 42 ditulis ulang mengikuti Audit Modul 32 (6 Des 2026): tujuan, kamus mini,
 * kamus atribut, katalog transformasi, uji rotasi atau cermin, pengenalan jenis analogi,
 * Metode 4 Langkah, empat contoh bergambar (SVG lama dipakai ulang), latihan terbimbing,
 * rangkuman kaidah. Semua operator dan kunci diverifikasi dengan skrip Node.
 */
export const MOD_42: LearningModule = {
  id: "mod-42-skd-tiu-figural-analogi",
  moduleNumber: 42,
  phaseNumber: 8,
  phaseName: PHASE8_NAME,
  track: "skd_walkthrough",
  sourceTryoutLabel: "Tryout SKD Paket 1 · 3 SVG Figural Analogi",
  tone: "c-sapphire",
  title: "TIU · Figural Analogi Transformasi",
  subtitle:
    "Fokus memetakan hukum transformasi A → B untuk C → ? (#57, #60, #63): pergeseran kuadran, tukar warna/ukuran, rotasi -90 derajat, serta anti-jebakan pencerminan.",
  levelBadge: "Fase 8 · TIU Figural #3",
  estimatedMinutes: 18,
  linkedExerciseType: "Abstract Reasoning",
  tags: ["skd", "tiu", "figural", "analogi", "rotasi", "inversi warna", "pencerminan"],
  mentalModelIntro: [
    "### Tujuan dan peta modul",
    "Soal **figural analogi** menampilkan dua pasangan gambar: `Kotak 1 → Kotak 2` sudah lengkap, sedangkan `Kotak 3 → ?` harus Anda isi. Hubungan Kotak 1 ke Kotak 2 disebut **operator**. Tugas Anda menuliskan operator itu per atribut, lalu menerapkannya pada Kotak 3 tanpa melewatkan satu perubahan pun.",
    "Modul ini membahas **4 jenis analogi**: perubahan jumlah (#60), letak dan warna (#57), rotasi dengan beberapa perubahan sekaligus (#63), dan jebakan cermin (contoh 4). Intinya satu: pengecoh selalu dibuat benar di sebagian atribut, jadi operator harus ditulis lengkap.",
    "```steps",
    "title: Peta belajar modul ini (ikuti urutannya)",
    "Kamus mini | Operator, rotasi, cermin, geser",
    "Kamus atribut | Bentuk, isi, letak, arah, jumlah",
    "Katalog transformasi | Delapan transformasi dan simbolnya",
    "Rotasi atau cermin | Uji Jalan Tiang",
    "Jenis analogi | Mengenali jenis soal dalam 5 detik",
    "Metode 4 Langkah | Pecah, rumuskan, terapkan, saring",
    "4 contoh | #60, #57, #63, dan anti-cermin",
    "Latihan terbimbing | Anda mengisi langkah terakhir",
    "Rangkuman | Kaidah utama di akhir",
    "```",
    "Setelah modul ini Anda bisa: **(1)** menuliskan operator per atribut, **(2)** membedakan rotasi dari cermin, **(3)** menulis hasil Kotak 3 sebelum melihat opsi, **(4)** menolak tiap opsi dengan satu alasan atribut.",
  ].join("\n"),
  goldenRules: [
    "**Tulis operator per atribut sebelum melihat opsi.** Pecah Kotak 1 dan Kotak 2 menjadi atribut, tulis satu baris operator untuk tiap atribut, baru terapkan ke Kotak 3.",
    "**Terapkan semua operator, bukan sebagian.** Pengecoh dibuat benar di sebagian atribut. Pada #57 ada dua perubahan (letak dan isi), dan opsi B hanya memenuhi satu.",
    "**Rotasi bukan cermin: pakai Uji Jalan Tiang.** Pada rotasi murni sisi kiri dan kanan tidak tertukar. Pada cermin keduanya tertukar.",
    "**Sebut arah dan besar putaran.** Tulis `↻` atau `↺` beserta `90°` atau `180°`. Kata 'berputar' saja tidak cukup untuk menolak pengecoh.",
    "**Tambahkan putaran pada orientasi Kotak 3.** Bila Kotak 3 sudah berorientasi 180° dan operatornya `↻90°`, hasilnya 270°, bukan 90°.",
    "**Audit opsi dengan urutan tetap.** Setiap pengecoh dicoret pada atribut pertama yang gagal, dengan satu alasan.",
  ],
  sections: [
    {
      stepNumber: "01",
      title: "Kamus Mini: Operator, Rotasi, Cermin, dan Geser",
      explanation: [
        "Setiap istilah di bawah dipakai persis seperti ini di seluruh modul. Satu konsep hanya punya satu nama.",
        "| Istilah | Artinya | Contoh |",
        "|---|---|---|",
        "| **Analogi** | Hubungan `Kotak 1 → Kotak 2` sama dengan `Kotak 3 → ?`. | Seperti `panas : api :: dingin : es` |",
        "| **Kotak 1, 2, 3, ?** | Kotak 1 dan 2 pasangan kiri (lengkap). Kotak 3 dan `?` pasangan kanan. | Opsi A sampai E mengisi `?` |",
        "| **Operator** | Seluruh perubahan yang mengubah Kotak 1 menjadi Kotak 2. | `putar ↻90°` dan `tukar warna` |",
        "| **Transformasi** | Satu perubahan tertentu di dalam operator. | `putar ↻90°` |",
        "| **Elemen** | Bagian gambar yang diperlakukan sendiri. | Tiang, bendera, titik |",
        "| **Atribut** | Sifat sebuah elemen yang bisa berubah. | Bentuk, isi, letak, arah, jumlah |",
        "| **↻ dan ↺** | ↻ searah jarum jam. ↺ berlawanan jarum jam. | `↻90°`: atas menjadi kanan |",
        "| **Rotasi** | Memutar figur utuh tanpa membaliknya. | Panah atas menjadi panah kanan |",
        "| **Cermin (refleksi)** | Membalik figur seperti bayangan di cermin: ⇄ kiri-kanan, ⇅ atas-bawah. | Huruf F menjadi bayangan F |",
        "| **Kiralitas** | Sifat figur asimetris yang tidak sama dengan bayangan cerminnya. | Tangan kiri dan tangan kanan |",
        "| **Geser** | Memindahkan elemen ke letak lain. | Kiri-atas menjadi kanan-bawah |",
        "| **Tukar warna (inversi)** | Hitam menjadi putih dan putih menjadi hitam. Arsir tetap arsir. | Persegi hitam menjadi persegi putih |",
        "| **Pengecoh** | Opsi yang sengaja benar di sebagian atribut. | Opsi B pada #57 |",
        "```chain",
        "title: Bentuk umum analogi: operator yang sama dipakai dua kali",
        "Kotak 1@a | (operator) | Kotak 2@b",
        "Kotak 3@a | (operator yang sama) | ?@h",
        "```",
        "```board",
        "title: Nama empat sudut yang dipakai di modul",
        "head: Kiri | Kanan",
        "Atas:: kiri-atas@a | kanan-atas@a",
        "Bawah:: kiri-bawah@a | kanan-bawah@a",
        "note: Putar ↻90° memindahkan kiri-atas ke kanan-atas, kanan-atas ke kanan-bawah, kanan-bawah ke kiri-bawah, dan kiri-bawah ke kiri-atas.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Menyebut perubahan sebagai 'diputar' tanpa arah. Pada contoh 4, putaran ↺90° dan ↻90° dari orientasi 180° sama-sama tampak 'diputar', tetapi hanya satu yang benar.",
    },
    {
      stepNumber: "02",
      title: "Kamus Atribut: Apa Saja yang Bisa Berubah",
      explanation: [
        "Sebelum menulis operator, sebutkan atribut tiap elemen dengan istilah tetap. Berikut atribut yang muncul di empat soal modul ini.",
        "| Atribut | Nilai yang mungkin | Soal |",
        "|---|---|---|",
        "| **Bentuk** | lingkaran, persegi, segitiga, belah ketupat, oval, persegi panjang | #57, #60 |",
        "| **Isi** | putih, arsir, hitam | #57, #63 |",
        "| **Letak** | kiri-atas, kanan-atas, kiri-bawah, kanan-bawah | #57, #63 (kotak kecil) |",
        "| **Arah** | delapan arah mata angin: N atas, NE kanan-atas, E kanan, SE kanan-bawah, S bawah, SW kiri-bawah, W kiri, NW kiri-atas | #63 (jari-jari) |",
        "| **Jumlah** | bilangan elemen sejenis | #60 |",
        "| **Elemen roda** | pusat (lingkaran di tengah), jari-jari (garis dari pusat ke salah satu dari delapan arah), kotak kecil (persegi mungil di salah satu sudut bingkai) | #63 |",
        "| **Sisi kiri-kanan** | titik berada di kiri atau kanan jalan tiang | contoh 4 |",
        "Simbol bentuk di papan: ◯ lingkaran, □ persegi, △ segitiga, ◆ belah ketupat.",
        "```board",
        "title: Delapan arah pada roda #63. Putar ↻90° menggeser tiap arah 2 tempat ke kanan",
        "head: N | NE | E | SE | S | SW | W | NW",
        "Nama arah:: atas@n | kanan-atas@n | kanan@n | kanan-bawah@n | bawah@n | kiri-bawah@n | kiri@n | kiri-atas@n",
        "Jari-jari Kotak 1 #63:: ✓@a | ✓@a | ·@n | ✓@a | ·@n | ✓@a | ·@n | ·@n",
        "```",
        "Contoh membaca: jari-jari roda Kotak 1 pada #63 ditulis `{N, NE, SE, SW}`. Tanda ✓ berarti jari-jari ada di arah itu.",
      ].join("\n"),
      commonPitfall:
        "Menyamakan 'bergeser satu arah' dengan 'berputar 90°'. Pada roda #63 satu arah hanya 45°, jadi putar ↻90° menggeser setiap jari-jari dua arah.",
    },
    {
      stepNumber: "03",
      title: "Katalog Transformasi: Delapan Perubahan dan Simbolnya",
      explanation: [
        "Hampir semua operator di Paket 1 tersusun dari transformasi berikut. Hafalkan simbolnya, karena operator ditulis dengan simbol yang sama di seluruh modul.",
        "| Transformasi | Simbol | Efek | Dari soal |",
        "|---|---|---|---|",
        "| **Putar searah** | `↻90°` | atas, kanan, bawah, kiri. Jari-jari roda bergeser 2 arah | #63, contoh 4 |",
        "| **Putar berlawanan** | `↺90°` | atas, kiri, bawah, kanan | pengecoh D contoh 4 |",
        "| **Putar balik** | `↻180°` | tiap elemen pindah ke sudut seberang | #57 |",
        "| **Cermin kiri-kanan** | `⇄` | sisi kiri dan kanan tertukar | pengecoh A contoh 4 |",
        "| **Cermin atas-bawah** | `⇅` | sisi atas dan bawah tertukar | pengecoh E contoh 4 |",
        "| **Geser sudut** | `+1 sudut ↻` | elemen pindah satu sudut searah jarum jam | #63 kotak kecil |",
        "| **Tukar warna** | `hitam ⇄ putih` | hitam dan putih bertukar, arsir tetap | #57, #63 |",
        "| **Ubah jumlah** | `1 → 2` | banyak elemen sejenis berubah | #60 |",
        "Satu transformasi lagi adalah **tetap** (`=`): elemen tidak berubah sama sekali, seperti elips di atas pada #60.",
        "```chain",
        "title: Tiga transformasi dari soal Paket 1",
        "◆ hitam@a | (tukar warna) | ◆ putih@b",
        "1 oval@a | (jumlah 1 → 2) | 2 oval@b",
        "kiri-atas@a | (↻180°) | kanan-bawah@b",
        "```",
        "```board",
        "title: ↻180° memindahkan tiap bentuk ke sudut seberang (contoh #57, tanpa warna)",
        "head: Kiri-atas | Kanan-atas | Kiri-bawah | Kanan-bawah",
        "Kotak 1:: ◆@a | △@a | ◯@a | □@a",
        "Kotak 2:: □@b | ◯@b | △@b | ◆@b",
        "note: ◆ pergi dari kiri-atas ke kanan-bawah, △ dari kanan-atas ke kiri-bawah, ◯ dari kiri-bawah ke kanan-atas, □ dari kanan-bawah ke kiri-atas.",
        "```",
      ].join("\n"),
      diagram: {
        kind: "figural-serial-analogy",
        title: "Simulator Ekstraksi Transformasi 4 Atribut (Kotak 1 → Kotak 2 :: Kotak 3 → ?)",
        caption: "Pelajari urutan pembacaan jumlah sisi, sudut rotasi, orbit kuadran, dan pertukaran fill.",
      },
      formula:
        "Putar: `↻90° atau ↺90°` | Cermin: `⇄ atau ⇅` | Warna: `hitam ⇄ putih` | Jumlah: `1 → 2`",
      commonPitfall:
        "Mengira ↻180° hanya membuat dua bentuk bertukar tempat. Pada #57 keempat bentuk berpindah sekaligus ke sudut seberang.",
    },
    {
      stepNumber: "04",
      title: "Rotasi atau Cermin? Uji Jalan Tiang",
      explanation: [
        "Cermin membuat gambar yang tampak seperti rotasi bila hanya arah satu elemen yang dilihat. Karena itu dipakai **Uji Jalan Tiang** pada figur asimetris. Figur contoh 4 punya tiang lurus, bendera segitiga di salah satu ujung tiang, dan satu titik kecil di dekat tiang.",
        "```steps",
        "title: Uji Jalan Tiang (empat langkah)",
        "Pangkal dan ujung | Pangkal = ujung tiang tanpa bendera. Ujung = ujung tiang yang berbendera",
        "Berdiri | Berdirilah di pangkal dan hadapkan wajah ke ujung",
        "Lihat sisi | Titik berada di tangan kiri atau tangan kanan, bendera di sisi mana",
        "Bandingkan | Sama seperti figur asli berarti rotasi, tertukar berarti cermin",
        "```",
        "| Figur | Tiang | Ujung berbendera | Bendera menunjuk | Titik di | Bendera di |",
        "|---|---|---|---|---|---|",
        "| Asli (0°) | tegak | atas | kanan | kiri | kanan |",
        "| ↻90° | mendatar | kanan | bawah | kiri | kanan |",
        "| ↻180° | tegak | bawah | kiri | kiri | kanan |",
        "| ↻270° | mendatar | kiri | atas | kiri | kanan |",
        "| ⇄ dari ↻270° | mendatar | kanan | atas | kanan | kiri |",
        "| ⇅ dari ↻270° | mendatar | kiri | bawah | kanan | kiri |",
        "```board",
        "title: Hasil Uji Jalan Tiang: sisi titik dan sisi bendera",
        "head: Titik di | Bendera di | Kesimpulan",
        "Figur asli:: kiri@a | kanan@a | acuan@n",
        "Rotasi mana pun:: kiri@b | kanan@b | tetap, berarti rotasi@h",
        "Cermin mana pun:: kanan@x | kiri@x | tertukar, berarti cermin@x",
        "```",
      ].join("\n"),
      commonPitfall:
        "Pada contoh 4, opsi A menunjuk bendera ke atas seperti jawaban. Hanya uji sisi titik yang menyatakan A sebagai cermin tanpa harus membayangkan putaran.",
    },
    {
      stepNumber: "05",
      title: "Mengenali Jenis Analogi dan Jenis Pertanyaan",
      explanation: [
        "Tiga pertanyaan pertama menentukan jenis analogi dalam lima detik.",
        "```steps",
        "title: Lima detik pertama: tiga pertanyaan",
        "Elemen apa saja? | Sebut bentuk, jumlah, dan penanda kecil di tiap kotak",
        "Apa yang berubah dari Kotak 1 ke Kotak 2? | Jumlah, letak, warna, atau arah",
        "Adakah figur asimetris? | Bila ada, cermin mungkin menjadi pengecoh",
        "```",
        "| Tanda di gambar | Jenis analogi | Soal |",
        "|---|---|---|",
        "| Satu elemen tetap, elemen lain berubah jumlah | Perubahan jumlah | #60 |",
        "| Bentuk berpindah sudut dan warna berganti | Letak dan warna | #57 |",
        "| Roda berputar, pusat berganti warna, kotak kecil berpindah | Rotasi dengan tiga perubahan | #63 |",
        "| Figur asimetris diputar dan ada opsi berbentuk bayangan | Rotasi atau cermin | contoh 4 |",
        "**Jenis pertanyaan.** Keempat soal bertanya hal yang sama: *pilih gambar hasil operator pada Kotak 3*. Yang membedakan opsi adalah status ujinya.",
        "| Status opsi | Artinya | Contoh pada contoh 4 |",
        "|---|---|---|",
        "| **Lolos** | Cocok di semua atribut. Itulah jawaban. | Opsi B |",
        "| **Pengecoh dekat** | Gagal di satu atribut. | Opsi C (warna), opsi D (arah putar) |",
        "| **Pengecoh jauh** | Gagal di dua atribut atau lebih. | Opsi A dan E (cermin dan arah) |",
      ].join("\n"),
      commonPitfall:
        "Menganggap #60 sebagai soal rotasi. Gambarnya tidak berputar: elemen atas tetap sama dan hanya jumlah elemen bawah yang berubah.",
    },
    {
      stepNumber: "06",
      title: "Metode 4 Langkah: Pecah, Rumuskan, Terapkan, Saring",
      explanation: [
        "Empat contoh berikutnya memakai metode yang sama persis. Hafalkan empat langkahnya.",
        "```steps",
        "title: Metode 4 Langkah (target total sekitar 40 detik)",
        "Pecah | Sebut elemen dan atribut Kotak 1 dan Kotak 2",
        "Rumuskan | Tulis satu baris operator per atribut, lalu uji balik pada Kotak 1",
        "Terapkan | Pakai operator persis satu kali pada Kotak 3 dan tulis hasilnya",
        "Saring | Uji opsi, coret pada atribut pertama yang gagal",
        "```",
        "| Langkah | Apa yang dilakukan | Pertanyaan pemandu |",
        "|---|---|---|",
        "| 1. Pecah | Sebut elemen dan atributnya dengan istilah kamus. | Elemen mana yang ada di kedua kotak? |",
        "| 2. Rumuskan | Tulis operator per atribut: tetap, atau berubah menjadi apa. Terapkan operator pada Kotak 1 dan pastikan hasilnya sama dengan Kotak 2. | Operator ini mereproduksi Kotak 2? |",
        "| 3. Terapkan | Pakai operator yang sama pada Kotak 3, satu kali saja, dan tulis hasilnya sebelum melihat opsi. | Seperti apa isi kotak tanya? |",
        "| 4. Saring | Uji opsi menurut urutan atribut yang dinyatakan di tiap contoh. | Atribut mana yang pertama gagal? |",
        "**Aturan alasan.** Setiap pengecoh diberi **satu** alasan: atribut pertama yang gagal menurut urutan uji soal itu. Pengecoh yang gagal di dua atribut tetap hanya ditulis satu alasan.",
        "```bars",
        "title: Anggaran waktu usulan (detik), total 40",
        "unit: dtk",
        "Pecah | 10 | b",
        "Rumuskan dan uji balik | 12 | a",
        "Terapkan ke Kotak 3 | 8 | b",
        "Saring opsi | 10 | h",
        "note: Usulan awal. Setelah metode dikuasai, Trik Cepat boleh dipakai sebagai jalan pintas, bukan pengganti pembahasan.",
        "```",
      ].join("\n"),
      commonPitfall:
        "Melewati uji balik pada Kotak 1. Pada #57 operator yang hanya memindahkan bentuk tampak masuk akal sampai diterapkan pada Kotak 1 dan warna hasilnya ternyata berbeda dari Kotak 2.",
    },
    {
      stepNumber: "07",
      title: "Contoh 1: Perubahan Jumlah Elemen (#60)",
      explanation:
        "Soal ini memakai **analogi perubahan jumlah**. Jenis pertanyaan: pilih gambar hasil operator pada Kotak 3. Teknik: **pisahkan elemen atas dan elemen bawah, tulis operator tiap elemen, terapkan pada Kotak 3**. Urutan uji opsi: elemen atas, jumlah elemen bawah.",
      formula:
        "Jenis soal: `Perubahan jumlah` | Teknik: `Operator per elemen` | Cek akhir: `Elemen atas, jumlah bawah`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #60",
          timeTargetSec: 20,
          imageUrl: PAKET1_TIU_EXAMPLES["#60"].imageUrl,
          problem: "Tentukan gambar yang tepat berdasarkan analogi pola pasangan berikut:",
          options: [
            {
              id: "A",
              text: "Gambar A (segitiga siku-siku hitam di atas, 2 oval hitam berdampingan di bawah)",
              isCorrect: true,
            },
            {
              id: "B",
              text: "Gambar B (segitiga siku-siku hitam di atas, 3 oval hitam di bawah)",
              isCorrect: false,
              trapReason:
                "Elemen atas benar, tetapi oval berjumlah 3. Kotak 1 ke Kotak 2 mengubah jumlah dari 1 menjadi 2, dan Kotak 3 hanya punya 1 oval, jadi hasilnya 2 oval.",
            },
            {
              id: "C",
              text: "Gambar C (segitiga siku-siku hitam di atas, 1 oval hitam di bawah-kiri)",
              isCorrect: false,
              trapReason:
                "Elemen atas benar, tetapi oval berjumlah 1, seharusnya 2. Oval hanya pindah ke kiri tanpa bertambah.",
            },
            {
              id: "D",
              text: "Gambar D (segitiga siku-siku hitam di atas, 1 oval hitam di bawah-kanan)",
              isCorrect: false,
              trapReason:
                "Elemen atas benar, tetapi oval berjumlah 1, seharusnya 2. Gambar ini sama persis dengan Kotak 3, yaitu belum diubah sama sekali.",
            },
            {
              id: "E",
              text: "Gambar E (segitiga siku-siku hitam di atas, tanpa oval)",
              isCorrect: false,
              trapReason: "Elemen atas benar, tetapi oval hilang (0), seharusnya 2.",
            },
          ],
          steps: [
            [
              "**Pecah.** Tiap kotak punya dua elemen: elemen atas dan elemen bawah. Kotak 1 dan Kotak 2 berbagi elips hitam di atas. Kotak 3 punya segitiga siku-siku hitam di atas dan satu oval hitam di bawah.",
              "```board",
              "title: Elemen tiap kotak",
              "head: Elemen atas | Elemen bawah",
              "Kotak 1:: elips hitam besar@a | 1 persegi panjang putih@b",
              "Kotak 2:: elips hitam besar@a | 2 persegi panjang putih@b",
              "Kotak 3:: segitiga siku-siku hitam@a | 1 oval hitam@b",
              "Kotak tanya:: ?@g | ?@g",
              "```",
            ].join("\n"),
            [
              "**Rumuskan operator.** Elemen atas tetap, karena elips yang sama muncul di Kotak 1 dan Kotak 2. Elemen bawah berubah jumlah dari 1 menjadi 2, sedangkan bentuk dan warnanya tidak berubah (persegi panjang putih tetap persegi panjang putih).",
              "```chain",
              "title: Operator per elemen",
              "elemen atas@a | (tetap) | elemen atas@a",
              "1 elemen bawah@b | (jumlah 1 → 2) | 2 elemen bawah@h",
              "```",
              "Kotak 3 hanya memuat 1 oval, jadi aturan 'tambah satu' dan 'gandakan' sama-sama menghasilkan 2 oval. Keduanya tidak perlu dibedakan di soal ini.",
            ].join("\n"),
            [
              "**Terapkan pada Kotak 3.** Segitiga siku-siku hitam di atas tetap, dan 1 oval hitam di bawah menjadi 2 oval hitam.",
              "```board",
              "title: Hasil penerapan operator",
              "head: Elemen atas | Elemen bawah",
              "Kotak tanya:: segitiga siku-siku hitam@h | 2 oval hitam@h",
              "```",
            ].join("\n"),
            [
              "**Saring opsi.** Urutan uji: elemen atas tetap, lalu jumlah oval 2. Satu alasan per opsi.",
              "```board",
              "title: Tabel uji opsi",
              "head: Elemen atas tetap | 2 oval | Status",
              "Opsi A:: ✓@b | ✓@b | Lolos@h",
              "Opsi B:: ✓@b | ✗@x | Gugur@n",
              "Opsi C:: ✓@b | ✗@x | Gugur@n",
              "Opsi D:: ✓@b | ✗@x | Gugur@n",
              "Opsi E:: ✓@b | ✗@x | Gugur@n",
              "note: Elemen atas sama di semua opsi, jadi jumlah oval adalah penentu satu-satunya.",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi A` (segitiga siku-siku hitam di atas, 2 oval hitam di bawah)",
          shortcutNote:
            "Elemen atas sama di semua opsi, jadi hitung saja jumlah oval: hanya opsi A yang memuat 2.",
        },
      ],
      commonPitfall:
        "Opsi D sama persis dengan Kotak 3. Bagi yang lupa menerapkan operator, kotak yang sudah ada tampak seperti jawaban.",
      guided: {
        prompt: [
          "**Soal mini (perubahan jumlah).** Kotak 1: lingkaran dengan 1 titik hitam di dalam. Kotak 2: lingkaran yang sama dengan 2 titik hitam di dalam. Kotak 3: persegi dengan 1 titik hitam di dalam.",
          "```board",
          "title: Sudah dikerjakan: operator",
          "head: Bentuk luar | Jumlah titik",
          "Kotak 1 ke Kotak 2:: tetap@a | 1 menjadi 2@h",
          "Kotak 3:: persegi@b | 1 titik@b",
          "```",
          "**Giliran Anda:** tulis isi kotak tanya.",
        ].join("\n"),
        reveal: [
          "Bentuk luar tetap persegi, dan jumlah titik berubah dari 1 menjadi 2.",
          "**Jawaban: persegi dengan 2 titik hitam di dalam.**",
        ].join("\n"),
      },
    },
    {
      stepNumber: "08",
      title: "Contoh 2: Letak Menyilang dan Warna Bertukar (#57)",
      explanation:
        "Soal ini memakai **analogi letak dan warna**. Jenis pertanyaan: pilih gambar hasil operator pada Kotak 3. Teknik: **tulis kotak sebagai empat sudut, rumuskan operator letak dan operator isi secara terpisah, uji balik, terapkan**. Urutan uji opsi: susunan letak, lalu isi.",
      formula:
        "Jenis soal: `Letak dan warna` | Teknik: `Operator letak, operator isi` | Cek akhir: `Susunan, lalu isi`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #57",
          timeTargetSec: 40,
          imageUrl: PAKET1_TIU_EXAMPLES["#57"].imageUrl,
          problem:
            "Analisis hubungan antara dua gambar di ruas kiri, lalu terapkan pola yang identik pada ruas kanan untuk mengisi kotak (?):",
          options: [
            {
              id: "A",
              text: "Gambar A (kiri-atas belah ketupat putih, kanan-atas segitiga hitam, kiri-bawah lingkaran arsir, kanan-bawah persegi putih)",
              isCorrect: true,
            },
            {
              id: "B",
              text: "Gambar B (kiri-atas belah ketupat hitam, kanan-atas segitiga putih, kiri-bawah lingkaran arsir, kanan-bawah persegi hitam)",
              isCorrect: false,
              trapReason:
                "Susunan sudah benar, tetapi warna belum bertukar. Belah ketupat dan persegi seharusnya putih, dan segitiga seharusnya hitam.",
            },
            {
              id: "C",
              text: "Gambar C (kiri-atas lingkaran arsir, kanan-atas belah ketupat putih, kiri-bawah persegi putih, kanan-bawah segitiga hitam)",
              isCorrect: false,
              trapReason:
                "Susunan berputar ↺90° (satu sudut berlawanan jarum jam), bukan menyilang ke sudut seberang (↻180°).",
            },
            {
              id: "D",
              text: "Gambar D (kiri-atas segitiga hitam, kanan-atas persegi putih, kiri-bawah belah ketupat putih, kanan-bawah lingkaran arsir)",
              isCorrect: false,
              trapReason:
                "Susunan berputar ↻90° (satu sudut searah jarum jam), bukan menyilang ke sudut seberang (↻180°).",
            },
            {
              id: "E",
              text: "Gambar E (kiri-atas belah ketupat hitam, kanan-atas segitiga hitam, kiri-bawah lingkaran arsir, kanan-bawah persegi putih)",
              isCorrect: false,
              trapReason:
                "Susunan benar, tetapi belah ketupat di kiri-atas masih hitam. Belah ketupat hitam di Kotak 3 harus bertukar menjadi putih.",
            },
          ],
          steps: [
            [
              "**Pecah.** Tiap kotak terbagi empat sudut dengan empat bentuk berbeda: belah ketupat (◆), segitiga (△), lingkaran (◯), persegi (□). Atribut yang tampak: letak dan isi.",
              "```board",
              "title: Empat sudut tiap kotak (nada sel = isi)",
              "head: Kiri-atas | Kanan-atas | Kiri-bawah | Kanan-bawah",
              "Kotak 1:: ◆ hitam@a | △ arsir@b | ◯ putih@n | □ hitam@a",
              "Kotak 2:: □ putih@n | ◯ hitam@a | △ arsir@b | ◆ putih@n",
              "Kotak 3:: □ hitam@a | ◯ arsir@b | △ putih@n | ◆ hitam@a",
              "```",
            ].join("\n"),
            [
              "**Rumuskan operator letak.** Setiap bentuk pindah ke sudut seberang: ◆ dari kiri-atas ke kanan-bawah, △ dari kanan-atas ke kiri-bawah, ◯ dari kiri-bawah ke kanan-atas, □ dari kanan-bawah ke kiri-atas. Keempat bentuk berpindah sekaligus, jadi operatornya `↻180°`, bukan dua bentuk saling tukar.",
            ].join("\n"),
            [
              "**Rumuskan operator isi.** Hitam dan putih bertukar, arsir tetap. Uji balik pada Kotak 1: ◆ hitam menjadi putih di kanan-bawah, △ arsir tetap arsir, ◯ putih menjadi hitam, □ hitam menjadi putih. Hasilnya sama persis dengan Kotak 2, jadi operator terbukti.",
              "| Bentuk | Kotak 1 | Kotak 2 | Isi |",
              "|---|---|---|---|",
              "| ◆ | kiri-atas, hitam | kanan-bawah, putih | bertukar |",
              "| △ | kanan-atas, arsir | kiri-bawah, arsir | tetap |",
              "| ◯ | kiri-bawah, putih | kanan-atas, hitam | bertukar |",
              "| □ | kanan-bawah, hitam | kiri-atas, putih | bertukar |",
            ].join("\n"),
            [
              "**Terapkan pada Kotak 3.** Kotak 3: □ hitam di kiri-atas, ◯ arsir di kanan-atas, △ putih di kiri-bawah, ◆ hitam di kanan-bawah. Setelah ↻180° dan tukar warna, □ menjadi putih di kanan-bawah, ◯ tetap arsir di kiri-bawah, △ menjadi hitam di kanan-atas, ◆ menjadi putih di kiri-atas.",
              "```board",
              "title: Hasil penerapan operator pada Kotak 3",
              "head: Kiri-atas | Kanan-atas | Kiri-bawah | Kanan-bawah",
              "Kotak tanya:: ◆ putih@n | △ hitam@a | ◯ arsir@b | □ putih@n",
              "```",
            ].join("\n"),
            [
              "**Saring opsi.** Urutan uji: susunan letak (↻180°), lalu isi yang bertukar. Satu alasan per opsi.",
              "```board",
              "title: Tabel uji opsi",
              "head: Susunan ↻180° | Isi bertukar | Status",
              "Opsi A:: ✓@b | ✓@b | Lolos@h",
              "Opsi B:: ✓@b | ✗@x | Gugur@n",
              "Opsi C:: ✗@x | ✓@b | Gugur@n",
              "Opsi D:: ✗@x | ✓@b | Gugur@n",
              "Opsi E:: ✓@b | ✗@x | Gugur@n",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi A` (kiri-atas belah ketupat putih, kanan-atas segitiga hitam, kiri-bawah lingkaran arsir, kanan-bawah persegi putih)",
          shortcutNote:
            "Satu cek cukup: belah ketupat harus berada di kiri-atas dan berwarna putih. Opsi B, E (belah ketupat hitam), C, dan D (belah ketupat di sudut lain) gugur semua.",
        },
      ],
      commonPitfall:
        "Opsi B dan E sudah benar di susunan. B belum menukar satu pun warna, E hanya melewatkan satu bentuk (belah ketupat). Menukar warna sebagian adalah jebakan nyata di soal ini.",
      guided: {
        prompt: [
          "**Soal mini (letak dan warna).** Operator: tiap bentuk pindah ke sudut seberang (↻180°) dan hitam bertukar putih (arsir tetap).",
          "```board",
          "title: Sudah dikerjakan: Kotak 1, Kotak 2, Kotak 3, dan letak hasil",
          "head: Kiri-atas | Kanan-atas | Kiri-bawah | Kanan-bawah",
          "Kotak 1:: ◯ hitam@a | □ putih@n | △ arsir@b | ◆ hitam@a",
          "Kotak 2:: ◆ putih@n | △ arsir@b | □ hitam@a | ◯ putih@n",
          "Kotak 3:: △ hitam@a | ◯ arsir@b | ◆ putih@n | □ hitam@a",
          "Letak hasil:: □@g | ◆@g | ◯@g | △@g",
          "note: Letak hasil sudah dikerjakan: □ di kiri-atas, ◆ di kanan-atas, ◯ di kiri-bawah, △ di kanan-bawah.",
          "```",
          "**Giliran Anda:** tentukan isi (warna) tiap bentuk pada hasil.",
        ].join("\n"),
        reveal: [
          "Hitam dan putih bertukar, arsir tetap. □ hitam menjadi putih. ◆ putih menjadi hitam. ◯ arsir tetap arsir. △ hitam menjadi putih.",
          "```board",
          "head: Kiri-atas | Kanan-atas | Kiri-bawah | Kanan-bawah",
          "Hasil:: □ putih@h | ◆ hitam@h | ◯ arsir@h | △ putih@h",
          "```",
          "**Jawaban: kiri-atas persegi putih, kanan-atas belah ketupat hitam, kiri-bawah lingkaran arsir, kanan-bawah segitiga putih.**",
        ].join("\n"),
      },
    },
    {
      stepNumber: "09",
      title: "Contoh 3: Roda dengan Tiga Perubahan Sekaligus (#63)",
      explanation:
        "Soal ini memakai **rotasi dengan tiga perubahan sekaligus**. Jenis pertanyaan: pilih gambar hasil operator pada Kotak 3. Teknik: **tulis roda sebagai (jari-jari, pusat, kotak kecil), rumuskan tiga operator, uji balik, terapkan**. Urutan uji opsi: warna pusat, letak kotak kecil, jari-jari.",
      formula:
        "Jenis soal: `Rotasi tiga perubahan` | Teknik: `Tiga operator, uji balik` | Cek akhir: `Pusat, kotak kecil, jari-jari`",
      examples: [
        {
          sourceBadge: "Tryout SKD Paket 1 · Soal #63",
          timeTargetSec: 40,
          imageUrl: PAKET1_TIU_EXAMPLES["#63"].imageUrl,
          problem:
            "Analisis hubungan antara dua gambar di ruas kiri, lalu terapkan pola yang identik pada ruas kanan untuk mengisi kotak (?):",
          options: [
            {
              id: "A",
              text: "Gambar A (pusat putih, jari-jari N, SE, S, W, kotak kecil di kiri-bawah)",
              isCorrect: true,
            },
            {
              id: "B",
              text: "Gambar B (pusat putih, jari-jari N, E, S, NW, kotak kecil di kiri-bawah)",
              isCorrect: false,
              trapReason:
                "Pusat dan kotak kecil benar, tetapi jari-jarinya salah: memuat E dan NW, padahal seharusnya SE dan W.",
            },
            {
              id: "C",
              text: "Gambar C (pusat hitam, jari-jari N, SE, S, W, kotak kecil di kiri-bawah)",
              isCorrect: false,
              trapReason:
                "Pusatnya hitam, seharusnya putih. Pusat bertukar warna, jadi pusat hitam di Kotak 3 menjadi putih.",
            },
            {
              id: "D",
              text: "Gambar D (pusat putih, jari-jari N, SE, S, W, kotak kecil di kanan-atas)",
              isCorrect: false,
              trapReason:
                "Pusat benar, tetapi kotak kecil di kanan-atas, seharusnya kiri-bawah. Kotak kecil maju satu sudut searah jarum jam: kanan-bawah menjadi kiri-bawah.",
            },
            {
              id: "E",
              text: "Gambar E (pusat putih, jari-jari NE, S, SW, NW, kotak kecil di kiri-bawah)",
              isCorrect: false,
              trapReason:
                "Pusat dan kotak kecil benar, tetapi jari-jarinya salah: memuat NE, SW, dan NW, serta kehilangan N, SE, dan W.",
            },
          ],
          steps: [
            [
              "**Pecah.** Tiap roda punya tiga atribut: jari-jari (4 dari 8 arah), warna pusat, dan letak kotak kecil di sudut bingkai. Arah dibaca dengan kamus N, NE, E, SE, S, SW, W, NW.",
              "```board",
              "title: Roda pada Kotak 1, Kotak 2, dan Kotak 3",
              "head: Jari-jari | Pusat | Kotak kecil",
              "Kotak 1:: N NE SE SW@a | putih@n | kiri-atas@b",
              "Kotak 2:: E SE SW NW@a | hitam@a | kanan-atas@b",
              "Kotak 3:: NE E S W@a | hitam@a | kanan-bawah@b",
              "Kotak tanya:: ?@g | ?@g | ?@g",
              "```",
            ].join("\n"),
            [
              "**Rumuskan operator jari-jari.** Tiap jari-jari bergeser dua arah searah jarum jam, yaitu `↻90°`, karena N menjadi E, NE menjadi SE, SE menjadi SW, dan SW menjadi NW.",
              "```chain",
              "title: Jari-jari Kotak 1 menjadi Kotak 2 (+2 arah tiap jari-jari)",
              "N@a | (↻90°) | E@b",
              "NE@a | (↻90°) | SE@b",
              "SE@a | (↻90°) | SW@b",
              "SW@a | (↻90°) | NW@b",
              "```",
            ].join("\n"),
            [
              "**Rumuskan operator pusat dan kotak kecil.** Pusat putih menjadi hitam (tukar warna). Kotak kecil pindah dari kiri-atas ke kanan-atas, yaitu satu sudut searah jarum jam. Ketiga operator cocok dengan Kotak 2 sehingga terbukti.",
            ].join("\n"),
            [
              "**Terapkan pada Kotak 3.** Jari-jari NE, E, S, W menjadi SE, S, W, N. Pusat hitam menjadi putih. Kotak kecil kanan-bawah maju satu sudut menjadi kiri-bawah.",
              "```board",
              "title: Hasil penerapan operator pada Kotak 3",
              "head: Jari-jari | Pusat | Kotak kecil",
              "Kotak tanya:: N SE S W@h | putih@h | kiri-bawah@h",
              "```",
            ].join("\n"),
            [
              "**Saring opsi.** Urutan uji: pusat putih, kotak kecil di kiri-bawah, jari-jari {N, SE, S, W}. Satu alasan per opsi.",
              "```board",
              "title: Tabel uji opsi",
              "head: Pusat putih | Kotak kiri-bawah | Jari-jari N SE S W | Status",
              "Opsi A:: ✓@b | ✓@b | ✓@b | Lolos@h",
              "Opsi B:: ✓@b | ✓@b | ✗@x | Gugur@n",
              "Opsi C:: ✗@x | ✓@b | ✓@b | Gugur@n",
              "Opsi D:: ✓@b | ✗@x | ✓@b | Gugur@n",
              "Opsi E:: ✓@b | ✓@b | ✗@x | Gugur@n",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi A` (pusat putih, jari-jari N, SE, S, W, kotak kecil di kiri-bawah)",
          shortcutNote:
            "Empat cek, masing-masing mencoret satu opsi: pusat harus putih (coret C), kotak kecil di kiri-bawah (coret D), jari-jari SE harus ada (coret B), jari-jari W harus ada (coret E).",
        },
      ],
      commonPitfall:
        "Opsi A, C, dan D memuat jari-jari yang sama persis. Memeriksa jari-jari saja, yang paling sulit dibaca, tidak cukup: hanya pusat dan kotak kecil yang membedakan ketiganya.",
      guided: {
        prompt: [
          "**Soal mini (roda dengan tiga perubahan).** Roda hanya punya dua jari-jari.",
          "```board",
          "title: Sudah dikerjakan: operator jari-jari adalah ↻90°",
          "head: Jari-jari | Pusat | Kotak kecil",
          "Kotak 1:: N E@a | putih@n | kiri-atas@b",
          "Kotak 2:: E S@a | hitam@a | kanan-atas@b",
          "Kotak 3:: S W@a | hitam@a | kanan-bawah@b",
          "Kotak tanya:: W N@h | ?@g | ?@g",
          "```",
          "**Giliran Anda:** tentukan warna pusat dan letak kotak kecil pada kotak tanya.",
        ].join("\n"),
        reveal: [
          "Pusat putih menjadi hitam di Kotak 2, jadi pusat hitam di Kotak 3 menjadi putih. Kotak kecil maju satu sudut searah jarum jam, jadi kanan-bawah menjadi kiri-bawah.",
          "**Jawaban: pusat putih, kotak kecil di kiri-bawah (jari-jari W dan N).**",
        ].join("\n"),
      },
    },
    {
      stepNumber: "10",
      title: "Contoh 4: Rotasi atau Cermin (Anti-Cermin)",
      explanation:
        "Soal ini memakai **analogi rotasi dengan jebakan cermin**. Jenis pertanyaan: pilih gambar hasil operator pada Kotak 3. Teknik: **rumuskan rotasi dan warna, lalu pakai Uji Jalan Tiang untuk membuang cermin**. Urutan uji opsi: Uji Jalan Tiang (cermin), putaran 270°, warna bendera.",
      formula:
        "Jenis soal: `Rotasi atau cermin` | Teknik: `Uji Jalan Tiang` | Cek akhir: `Cermin, putaran, warna`",
      examples: [
        {
          sourceBadge: "Latihan HOTS 2026 · SVG Analogi Anti-Cermin",
          timeTargetSec: 35,
          imageUrl: ANTI_MIRROR_SVG,
          problem:
            "Perhatikan hubungan transformasi Kotak 1 ke Kotak 2 pada panel SVG di atas, lalu tentukan figur yang tepat mengisi (?) sebagai hasil transformasi Kotak 3:",
          options: [
            {
              id: "A",
              text: "Gambar A (tiang mendatar, bendera hitam di ujung kanan menunjuk atas, titik di kanan jalan)",
              isCorrect: false,
              trapReason:
                "Cermin kiri-kanan dari jawaban benar. Titik berada di kanan jalan, padahal pada rotasi murni titik selalu di kiri jalan.",
            },
            {
              id: "B",
              text: "Gambar B (tiang mendatar, bendera hitam di ujung kiri menunjuk atas, titik di kiri jalan)",
              isCorrect: true,
            },
            {
              id: "C",
              text: "Gambar C (tiang mendatar, bendera putih di ujung kiri menunjuk atas, titik di kiri jalan)",
              isCorrect: false,
              trapReason:
                "Bukan cermin dan putarannya benar, tetapi bendera masih putih. Kotak 1 ke Kotak 2 menukar warna bendera, jadi bendera putih di Kotak 3 menjadi hitam.",
            },
            {
              id: "D",
              text: "Gambar D (tiang mendatar, bendera hitam di ujung kanan menunjuk bawah, titik di kiri jalan)",
              isCorrect: false,
              trapReason:
                "Bukan cermin, tetapi arah putarnya salah. Dari Kotak 3 (180°) diputar ↺90° menjadi 90°, padahal Kotak 1 ke Kotak 2 memutar ↻90°, yang menuntut 270°.",
            },
            {
              id: "E",
              text: "Gambar E (tiang mendatar, bendera hitam di ujung kiri menunjuk bawah, titik di kanan jalan)",
              isCorrect: false,
              trapReason:
                "Cermin atas-bawah dari jawaban benar. Titik berada di kanan jalan, padahal pada rotasi murni titik selalu di kiri jalan.",
            },
          ],
          steps: [
            [
              "**Pecah.** Figur terdiri atas tiang, bendera segitiga di ujung tiang, dan titik kecil. Tiga kotak yang diketahui dicatat dengan istilah Uji Jalan Tiang (kamus bagian 04).",
              "| Kotak | Tiang | Ujung berbendera | Bendera menunjuk | Warna bendera |",
              "|---|---|---|---|---|",
              "| Kotak 1 (0°) | tegak | atas | kanan | hitam |",
              "| Kotak 2 (90°) | mendatar | kanan | bawah | putih |",
              "| Kotak 3 (180°) | tegak | bawah | kiri | putih |",
            ].join("\n"),
            [
              "**Rumuskan operator.** Dari Kotak 1 ke Kotak 2, tiang tegak menjadi mendatar dan bendera di ujung atas pindah ke ujung kanan menunjuk bawah, yaitu `↻90°`. Warna bendera hitam menjadi putih. Uji Jalan Tiang menyatakan titik tetap di kiri jalan pada kedua kotak, jadi ini rotasi murni, bukan cermin.",
              "```chain",
              "title: Operator Kotak 1 ke Kotak 2",
              "Kotak 1@a | (↻90°) | (bendera hitam ⇄ putih) | Kotak 2@b",
              "```",
            ].join("\n"),
            [
              "**Terapkan pada Kotak 3.** Orientasi Kotak 3 sudah 180°, jadi tambahkan `↻90°` menjadi 270°. Warna bendera putih menjadi hitam. Hasil: tiang mendatar, bendera di ujung kiri menunjuk atas, bendera hitam, titik di kiri jalan.",
              "```chain",
              "title: Hasil penerapan operator",
              "Kotak 3 (180°)@a | (↻90°) | 270°@h | (bendera putih ⇄ hitam) | bendera hitam@h",
              "```",
            ].join("\n"),
            [
              "**Saring opsi.** Urutan uji: Uji Jalan Tiang (titik di kiri jalan), putaran 270° (ujung kiri menunjuk atas), warna bendera hitam. Satu alasan per opsi.",
              "```board",
              "title: Tabel uji opsi",
              "head: Titik di kiri jalan | Putaran 270° | Bendera hitam | Status",
              "Opsi A:: ✗@x | ✗@x | ✓@b | Gugur@n",
              "Opsi B:: ✓@b | ✓@b | ✓@b | Lolos@h",
              "Opsi C:: ✓@b | ✓@b | ✗@x | Gugur@n",
              "Opsi D:: ✓@b | ✗@x | ✓@b | Gugur@n",
              "Opsi E:: ✗@x | ✗@x | ✓@b | Gugur@n",
              "note: A dan E gagal di dua uji, tetapi hanya uji pertama (Uji Jalan Tiang) yang ditulis sebagai alasan.",
              "```",
            ].join("\n"),
          ],
          answer: "`Opsi B` (tiang mendatar, bendera hitam di ujung kiri menunjuk atas, titik di kiri jalan)",
          shortcutNote:
            "Uji Jalan Tiang pada semua opsi dulu: titik harus di kiri jalan (coret A dan E). Lalu bendera harus hitam (coret C). D tersingkir karena bendera di ujung kanan, sedangkan B di ujung kiri.",
        },
      ],
      commonPitfall:
        "Dua pengecoh (A dan E) adalah cermin dari jawaban yang benar, dan satu pengecoh (D) memutar ke arah yang salah. Memilih berdasarkan 'bendera sudah menunjuk atas' menjebak ke opsi A.",
      guided: {
        prompt: [
          "**Soal mini (rotasi atau cermin).** Figur asli: tiang tegak, bendera di ujung atas menunjuk kanan, titik di kiri jalan. Figur itu diputar `↻180°`.",
          "```board",
          "title: Sudah dikerjakan: figur asli dan dua kandidat",
          "head: Tiang | Ujung berbendera | Bendera menunjuk | Titik di",
          "Figur asli:: tegak@a | atas@a | kanan@a | kiri@a",
          "Kandidat 1:: tegak@b | bawah@b | kanan@b | kanan@b",
          "Kandidat 2:: tegak@b | bawah@b | kiri@b | kiri@b",
          "```",
          "**Giliran Anda:** pilih kandidat yang merupakan rotasi murni ↻180°, lalu jelaskan dengan Uji Jalan Tiang.",
        ].join("\n"),
        reveal: [
          "Kandidat 2. Pada rotasi murni titik tetap di kiri jalan, sama seperti figur asli. Kandidat 1 menaruh titik di kanan jalan, jadi itu cermin (kiri-kanan tertukar).",
          "**Jawaban: Kandidat 2.**",
        ].join("\n"),
      },
    },
  ],
  strategyLadder: {
    basicLabel: "Cara Menebak Kemiripan",
    basic:
      "Lihat sekilas pasangan Kotak 1 dan Kotak 2, lalu pilih opsi yang terasa paling mirip dengan hubungan itu. Cepat, tetapi pengecoh sengaja dibuat mirip.",
    standardLabel: "Metode 4 Langkah",
    standard:
      "Pecah, rumuskan operator per atribut (uji balik pada Kotak 1), terapkan pada Kotak 3, lalu saring opsi dengan satu alasan per pengecoh.",
    shortcutLabel: "Trik Satu Elemen Penguji",
    shortcut:
      "Pilih satu elemen penguji yang membedakan paling banyak opsi: belah ketupat pada #57, pusat roda pada #63, sisi titik pada contoh 4. Dipakai setelah metode dikuasai, bukan sebelumnya.",
    analysis:
      "Menulis operator per atribut dan mengujinya balik pada Kotak 1 memastikan operator lengkap, sehingga pengecoh yang hanya benar sebagian langsung gugur.",
  },
  decisionTree: [
    {
      step: "Ekstrak Operator",
      question: "Perubahan apa yang tampak dari Kotak 1 ke Kotak 2?",
      branches: [
        {
          condition: "Jumlah elemen berubah",
          outcome: "Operator jumlah",
          rule: "Tulis jumlah awal dan akhir, lalu terapkan pada jumlah di Kotak 3.",
        },
        {
          condition: "Elemen berpindah sudut",
          outcome: "Operator letak",
          rule: "Tulis tujuan tiap elemen. Bila semua pindah ke sudut seberang, itu `↻180°`.",
        },
        {
          condition: "Figur miring atau berbalik",
          outcome: "Rotasi atau cermin",
          rule: "Pakai Uji Jalan Tiang sebelum menghitung derajat putaran.",
        },
        {
          condition: "Warna berganti",
          outcome: "Tukar warna",
          rule: "Hitam dan putih bertukar, arsir tetap. Periksa tiap elemen satu per satu.",
        },
      ],
    },
    {
      step: "Saring Opsi",
      question: "Bagaimana menolak atau menerima sebuah opsi?",
      branches: [
        {
          condition: "Gagal di atribut pertama yang diuji",
          outcome: "Coret dan tulis satu alasan",
          rule: "Jangan lanjut menguji atribut lain pada opsi itu.",
        },
        {
          condition: "Dua opsi lolos semua uji",
          outcome: "Cari elemen penguji",
          rule: "Operator mungkin belum lengkap. Uji ulang pada Kotak 1 untuk menemukan perubahan yang terlewat.",
        },
        {
          condition: "Tidak ada opsi yang lolos",
          outcome: "Operator keliru",
          rule: "Kembali ke langkah Rumuskan dan periksa arah putar atau perubahan tersembunyi.",
        },
      ],
    },
  ],
  examBridge: {
    cpnsApplication:
      "Mengamankan soal TIU Figural Analogi SKD CPNS 2026 (jumlah, letak, rotasi, dan jebakan cermin) dalam sekitar 40 detik per soal.",
    bumnApplication:
      "Dipakai pada subtes penalaran abstrak berbentuk analogi gambar pada TKD BUMN.",
    lpdpScoringImpact:
      "Melatih merumuskan hubungan Kotak 1 ke Kotak 2 lalu memakainya pada kasus baru, kemampuan analogi yang sama pada tes bakat.",
  },
  questions: [
    {
      id: "m42-q1",
      difficulty: "Dasar",
      question:
        "Kotak 1 berisi 1 persegi putih. Kotak 2 berisi 2 persegi putih. Kotak 3 berisi 1 lingkaran hitam. Isi kotak tanya adalah ...",
      options: ["3 lingkaran hitam", "2 persegi putih", "2 lingkaran hitam", "1 lingkaran hitam"],
      correctAnswer: "2 lingkaran hitam",
      ruleReference: "Operator jumlah",
      explanation: [
        "Operatornya hanya mengubah jumlah, dari 1 menjadi 2. Bentuk dan warna tidak berubah, jadi lingkaran hitam menjadi 2 lingkaran hitam.",
        "```chain",
        "1 persegi putih@n | (jumlah 1 → 2) | 2 persegi putih@n",
        "1 lingkaran hitam@a | (jumlah 1 → 2) | 2 lingkaran hitam@h",
        "```",
        "Opsi `1 lingkaran hitam` belum diubah, `3 lingkaran hitam` kelebihan satu, dan `2 persegi putih` menyalin bentuk Kotak 2.",
      ].join("\n"),
    },
    {
      id: "m42-q2",
      difficulty: "Dasar",
      question:
        "Kotak 1 berisi panah hitam menunjuk atas. Kotak 2 berisi panah hitam menunjuk kanan (hanya diputar, tanpa pencerminan). Kotak 3 berisi panah hitam menunjuk bawah. Panah pada kotak tanya menunjuk ke ...",
      options: ["kanan", "atas", "bawah", "kiri"],
      correctAnswer: "kiri",
      ruleReference: "Operator rotasi ↻90°",
      explanation: [
        "Atas menjadi kanan adalah `↻90°`. Terapkan pada Kotak 3: bawah menjadi kiri.",
        "```chain",
        "atas@a | (↻90°) | kanan@b",
        "bawah@a | (↻90°) | kiri@h",
        "```",
        "Opsi `kanan` memutar ke arah yang salah (↺90°), opsi `atas` memutar 180°, dan opsi `bawah` tidak berubah.",
      ].join("\n"),
    },
    {
      id: "m42-q3",
      difficulty: "Menengah",
      question:
        "Kotak 1: kiri-atas lingkaran, kanan-atas segitiga, kiri-bawah persegi, kanan-bawah belah ketupat. Kotak 2: kiri-atas belah ketupat, kanan-atas persegi, kiri-bawah segitiga, kanan-bawah lingkaran. Kotak 3: kiri-atas segitiga, kanan-atas lingkaran, kiri-bawah belah ketupat, kanan-bawah persegi. Susunan pada kotak tanya adalah ...",
      options: [
        "kiri-atas segitiga, kanan-atas lingkaran, kiri-bawah belah ketupat, kanan-bawah persegi",
        "kiri-atas persegi, kanan-atas belah ketupat, kiri-bawah lingkaran, kanan-bawah segitiga",
        "kiri-atas belah ketupat, kanan-atas segitiga, kiri-bawah persegi, kanan-bawah lingkaran",
        "kiri-atas lingkaran, kanan-atas persegi, kiri-bawah segitiga, kanan-bawah belah ketupat",
      ],
      correctAnswer:
        "kiri-atas persegi, kanan-atas belah ketupat, kiri-bawah lingkaran, kanan-bawah segitiga",
      ruleReference: "Operator letak ↻180°",
      explanation: [
        "Dari Kotak 1 ke Kotak 2 keempat bentuk pindah ke sudut seberang (`↻180°`): lingkaran dari kiri-atas ke kanan-bawah, segitiga dari kanan-atas ke kiri-bawah, persegi dari kiri-bawah ke kanan-atas, belah ketupat dari kanan-bawah ke kiri-atas. Terapkan pada Kotak 3.",
        "```board",
        "head: Kiri-atas | Kanan-atas | Kiri-bawah | Kanan-bawah",
        "Kotak 3:: △@a | ◯@a | ◆@a | □@a",
        "Hasil:: □@h | ◆@h | ◯@h | △@h",
        "```",
        "Opsi kedua berputar ↻90°, opsi ketiga berputar ↺90°, dan opsi keempat menyalin Kotak 3 tanpa mengubahnya.",
      ].join("\n"),
    },
    {
      id: "m42-q4",
      difficulty: "Menengah",
      question:
        "Figur asli: tiang tegak, bendera di ujung atas menunjuk ke kanan, titik di kiri jalan (berjalan dari pangkal tiang ke ujung berbendera). Figur itu diputar ↻90° tanpa pencerminan. Pernyataan yang benar tentang hasilnya adalah ...",
      options: [
        "tiang mendatar, bendera di ujung kanan menunjuk bawah, titik di kiri jalan",
        "tiang mendatar, bendera di ujung kiri menunjuk atas, titik di kiri jalan",
        "tiang mendatar, bendera di ujung kiri menunjuk bawah, titik di kanan jalan",
        "tiang mendatar, bendera di ujung kanan menunjuk atas, titik di kanan jalan",
      ],
      correctAnswer: "tiang mendatar, bendera di ujung kanan menunjuk bawah, titik di kiri jalan",
      ruleReference: "Rotasi atau cermin: Uji Jalan Tiang",
      explanation: [
        "Pada `↻90°`, tiang tegak menjadi mendatar, ujung atas pindah ke kanan, dan bendera yang menunjuk kanan kini menunjuk bawah. Rotasi murni tidak menukar sisi, jadi titik tetap di kiri jalan.",
        "```board",
        "head: Tiang | Ujung berbendera | Bendera menunjuk | Titik di | Jenis",
        "Opsi 1:: mendatar@b | kanan@b | bawah@b | kiri@b | ↻90°@h",
        "Opsi 2:: mendatar@b | kiri@b | atas@b | kiri@b | ↻270°@n",
        "Opsi 3:: mendatar@b | kiri@b | bawah@b | kanan@x | cermin@x",
        "Opsi 4:: mendatar@b | kanan@b | atas@b | kanan@x | cermin@x",
        "```",
        "Opsi 3 dan 4 menaruh titik di kanan jalan, jadi keduanya cermin. Opsi 2 adalah rotasi, tetapi ke arah ↻270°, bukan ↻90°.",
      ].join("\n"),
    },
    {
      id: "m42-q5",
      difficulty: "Lanjutan",
      question:
        "Kotak 1: figur asli dengan bendera hitam. Kotak 2: figur itu diputar ↻180° dan benderanya putih. Kotak 3: figur asli diputar ↻90° dengan bendera putih. Figur pada kotak tanya adalah ... (figur asli: tiang tegak, bendera di ujung atas menunjuk kanan, titik di kiri jalan)",
      options: [
        "tiang mendatar, bendera hitam di ujung kanan menunjuk atas, titik di kanan jalan",
        "tiang mendatar, bendera putih di ujung kiri menunjuk atas, titik di kiri jalan",
        "tiang mendatar, bendera hitam di ujung kanan menunjuk bawah, titik di kiri jalan",
        "tiang mendatar, bendera hitam di ujung kiri menunjuk atas, titik di kiri jalan",
      ],
      correctAnswer: "tiang mendatar, bendera hitam di ujung kiri menunjuk atas, titik di kiri jalan",
      ruleReference: "Operator ganda: rotasi, tukar warna, dan uji cermin",
      explanation: [
        "Operator: `↻180°` dan bendera hitam menjadi putih. Pada Kotak 3, orientasi 90° ditambah 180° menjadi 270°, dan bendera putih menjadi hitam.",
        "```chain",
        "Kotak 3 (90°)@a | (↻180°) | 270°@h | (bendera putih ⇄ hitam) | bendera hitam@h",
        "```",
        "Pada 270°, tiang mendatar, bendera di ujung kiri menunjuk atas, dan titik di kiri jalan. Opsi kedua cermin (titik di kanan jalan), opsi ketiga lupa menukar warna, dan opsi keempat tidak diputar (itu orientasi 90° Kotak 3).",
      ].join("\n"),
    },
  ],
  errorSpottingTasks: [
    {
      id: "m42-e1",
      flawLocation: "Memilih opsi cermin karena arah bendera tampak benar (contoh 4)",
      flawedWork:
        "Melihat bendera menunjuk atas seperti jawaban, lalu memilih Gambar A tanpa memeriksa sisi titik.",
      correctedWork:
        "Berdiri di pangkal tiang menghadap ujung berbendera. Titik harus di kiri jalan seperti pada ketiga kotak. Pada Gambar A titik di kanan jalan, jadi A cermin dan jawabannya Gambar B.",
      reason:
        "Rotasi murni tidak pernah menukar sisi kiri dan kanan. Hanya cermin yang menukarnya, jadi Uji Jalan Tiang menggugurkan pengecoh cermin tanpa perlu membayangkan putaran.",
    },
    {
      id: "m42-e2",
      flawLocation: "Hanya satu dari dua perubahan diterapkan (#57)",
      flawedWork:
        "Memindahkan keempat bentuk ke sudut seberang, lalu memilih opsi B tanpa menukar warna hitam dan putih.",
      correctedWork:
        "Setelah bentuk menyilang, tukar hitam dan putih (arsir tetap). Belah ketupat di kiri-atas harus putih, jadi jawabannya opsi A.",
      reason:
        "Pasangan Kotak 1 dan Kotak 2 memuat dua perubahan sekaligus, yaitu letak dan isi. Operator harus ditulis lengkap per atribut sebelum diterapkan pada Kotak 3.",
    },
  ],
};
