import React, { useState } from "react";
import type { ModuleDiagramKind } from "../../types/modules";

const SVG_FONT = '"Plus Jakarta Sans", "Inter", system-ui, -apple-system, sans-serif';
const TABULAR_STYLE: React.CSSProperties = { fontVariantNumeric: "tabular-nums" };

const C = {
  ink: "var(--text-primary)",
  sec: "var(--text-secondary)",
  mut: "var(--text-tertiary)",
  card: "var(--bg-card)",
  ctrl: "var(--ctrl)",
  line: "var(--line)",
  lineStrong: "var(--line-strong)",
  phase: "var(--phase-ink, var(--accent))",
  phaseBorder: "var(--phase-border, var(--line-strong))",
} as const;

export type SkdExtraDiagramKind =
  | "figural-matrix-3x3"
  | "figural-serial-analogy"
  | "numeric-matrix-3x3"
  | "inductive-pattern-map"
  | "quantitative-3var-scale"
  | "tkp-dilemma-matrix";

export const SKD_EXTRA_DIAGRAM_HINTS: Record<SkdExtraDiagramKind, string> = {
  "figural-matrix-3x3": "Uji pola baris, kolom & XOR 3x3",
  "figural-serial-analogy": "Audit 4 atribut serial & analogi",
  "numeric-matrix-3x3": "Uji aturan baris, kolom & digit akhir",
  "inductive-pattern-map": "Bandingkan induksi sah vs asumsi",
  "quantitative-3var-scale": "Uji 4 zona bilangan P, Q, R",
  "tkp-dilemma-matrix": "Bandingkan kuadran skor 5 vs 4..1",
};

export function isSkdExtraDiagramKind(kind: ModuleDiagramKind): kind is SkdExtraDiagramKind {
  return kind in SKD_EXTRA_DIAGRAM_HINTS;
}

function ExtraToggle<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: Array<{ value: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}) {
  return (
    <div role="tablist" aria-label={ariaLabel} className="apple-segmented-track flex-wrap max-w-full">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={`apple-segmented-btn ${active ? "apple-segmented-btn-active" : ""}`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

function ExtraInsight({ badge, tone = "phase", children }: { badge: string; tone?: "phase" | "ok" | "trap"; children: React.ReactNode }) {
  const badgeClasses =
    tone === "ok"
      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35"
      : tone === "trap"
        ? "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/35"
        : "border-[var(--phase-border,var(--line-strong))] text-[var(--phase-ink,var(--text-primary))]";

  return (
    <div className="mt-3 rounded-xl border border-[var(--line)] bg-[var(--bg-card)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10.5px] font-bold tracking-wide uppercase ${badgeClasses}`}
          style={tone === "phase" ? { background: "var(--phase-soft, var(--ctrl))" } : undefined}
        >
          {badge}
        </span>
        <span className="text-[var(--text-primary)] font-medium">{children}</span>
      </div>
    </div>
  );
}

function FiguralMatrix3x3Diagram({ title }: { title: string }) {
  const [rule, setRule] = useState<"rotasi" | "kolom" | "xor">("rotasi");
  const arrowAngles =
    rule === "rotasi"
      ? [0, 90, 180, 45, 135, 225, 90, 180, 270]
      : rule === "kolom"
        ? [0, 0, 0, 90, 90, 90, 180, 180, 180]
        : [0, 45, 90, 45, 90, 135, 90, 135, 270];

  return (
    <div className="space-y-3">
      <ExtraToggle
        ariaLabel="Mode bedah Matriks 3x3"
        value={rule}
        onChange={setRule}
        options={[
          { value: "rotasi", label: "Pola Baris (Rotasi +90 deg)" },
          { value: "kolom", label: "Pola Kolom (1 + 2 = 3)" },
          { value: "xor", label: "XOR (Coret Elemen Sama)" },
        ]}
      />
      <svg viewBox="0 0 560 220" className="w-full h-auto block" role="img" aria-label={title}>
        <rect x="4" y="4" width="552" height="212" rx="16" fill={C.card} stroke={C.line} />
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => {
            const idx = r * 3 + c;
            const x = 32 + c * 62;
            const y = 20 + r * 60;
            const isTarget = r === 2 && c === 2;
            const isHighlighted =
              (rule === "rotasi" && r === 2) || (rule === "kolom" && c === 2) || (rule === "xor" && r === 2);
            return (
              <g key={idx}>
                <rect
                  x={x}
                  y={y}
                  width="54"
                  height="52"
                  rx="10"
                  fill={isTarget ? "var(--phase-soft, rgba(56,189,248,0.16))" : isHighlighted ? C.ctrl : C.card}
                  stroke={isTarget ? C.phase : isHighlighted ? C.lineStrong : C.line}
                  strokeWidth={isTarget ? 2.2 : 1.2}
                />
                {isTarget ? (
                  <text x={x + 27} y={y + 32} textAnchor="middle" fill={C.phase} fontSize="18" fontWeight="800" fontFamily={SVG_FONT}>
                    ?
                  </text>
                ) : (
                  <g transform={`translate(${x + 27} ${y + 26}) rotate(${arrowAngles[idx]})`}>
                    <line x1="-12" y1="0" x2="10" y2="0" stroke={isHighlighted ? C.phase : C.ink} strokeWidth="2.6" strokeLinecap="round" />
                    <polyline points="4,-6 12,0 4,6" fill="none" stroke={isHighlighted ? C.phase : C.ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                    {rule === "kolom" && Array.from({ length: c + 1 }).map((_, k) => (
                      <circle key={k} cx={-10 + k * 9} cy="13" r="2.6" fill={C.phase} />
                    ))}
                  </g>
                )}
              </g>
            );
          }),
        )}
        <rect x="234" y="22" width="302" height="176" rx="14" fill={C.ctrl} stroke={C.line} />
        <text x="252" y="48" fill={C.ink} fontSize="13" fontWeight="800" fontFamily={SVG_FONT}>
          {rule === "rotasi" ? "1. Kunci Pola Baris 1 → 2 → 3" : rule === "kolom" ? "2. Kunci Hitung Kolom 1 + 2" : "3. Eliminasi XOR (Ganjil Bertahan)"}
        </text>
        <text x="252" y="74" fill={C.sec} fontSize="11.5" fontFamily={SVG_FONT}>
          {rule === "rotasi" ? "Baris 1: 0 → 90 → 180 deg searah jarum jam." : rule === "kolom" ? "Setiap baris: titik Kolom 1 + Kolom 2 = Kolom 3." : "Garis muncul di sel 1 & 2 saling meniadakan di sel 3."}
        </text>
        <text x="252" y="96" fill={C.sec} fontSize="11.5" fontFamily={SVG_FONT}>
          {rule === "rotasi" ? "Baris 3: mulai +90 → +180 → target +270 deg (ke atas)." : rule === "kolom" ? "Baris 3: 1 + 2 = 3 titik + orientasi sejajar." : "Elemen yang muncul tepat sekali tetap tampil pada target '?'."}
        </text>
        <rect x="252" y="118" width="266" height="62" rx="10" fill={C.card} stroke={C.phaseBorder} />
        <text x="266" y="142" fill={C.phase} fontSize="11.5" fontWeight="800" fontFamily={SVG_FONT}>
          Checklist Eliminasi Opsi A-E (Target 35 dtk):
        </text>
        <text x="266" y="162" fill={C.ink} fontSize="11.5" fontWeight="600" fontFamily={SVG_FONT}>
          {rule === "rotasi" ? "Coret semua opsi yang bukan arah atas (+270 deg) lebih dulu!" : rule === "kolom" ? "Hitung total elemen dulu untuk menggugurkan 3 pengecoh!" : "Pilih 1 ruas garis pembeda, cek apakah ganjil atau genap!"}
        </text>
      </svg>
      <ExtraInsight badge={rule === "rotasi" ? "Baris" : rule === "kolom" ? "Kolom" : "XOR"} tone="ok">
        {rule === "rotasi"
          ? "Selalu cek sudut rotasi konsisten pada Baris 1 dan Baris 2 sebelum menyimpulkan sel '?' di Baris 3."
          : rule === "kolom"
            ? "Jika arah tampak mirip antaropsi, pindah cek ke jumlah garis/titik (penjumlahan Kolom 1 + 2)."
            : "Aturan XOR paling cepat dikenali lewat posisi puncak/garis yang menghilang di kolom ketiga."}
      </ExtraInsight>
    </div>
  );
}

function FiguralSerialAnalogyDiagram({ title }: { title: string }) {
  const [attr, setAttr] = useState<"bentuk" | "rotasi" | "posisi" | "fill">("bentuk");
  const frames = [
    { step: "Frame 1", sides: 3, deg: 0, dotX: -14, dotY: -14, filled: true },
    { step: "Frame 2", sides: 4, deg: 45, dotX: 14, dotY: -14, filled: false },
    { step: "Frame 3", sides: 5, deg: 90, dotX: 14, dotY: 14, filled: true },
    { step: "Frame 4 (?)", sides: 6, deg: 135, dotX: -14, dotY: 14, filled: false },
  ];

  return (
    <div className="space-y-3">
      <ExtraToggle
        ariaLabel="Audit 4 atribut figural serial dan analogi"
        value={attr}
        onChange={setAttr}
        options={[
          { value: "bentuk", label: "1. Jumlah Sisi" },
          { value: "rotasi", label: "2. Sudut Rotasi" },
          { value: "posisi", label: "3. Orbit Titik" },
          { value: "fill", label: "4. Warna/Fill" },
        ]}
      />
      <svg viewBox="0 0 560 195" className="w-full h-auto block" role="img" aria-label={title}>
        <rect x="4" y="4" width="552" height="187" rx="16" fill={C.card} stroke={C.line} />
        {frames.map((f, i) => {
          const x = 22 + i * 134;
          const isTarget = i === 3;
          return (
            <g key={f.step}>
              <rect
                x={x}
                y="20"
                width="110"
                height="112"
                rx="14"
                fill={isTarget ? "var(--phase-soft, rgba(56,189,248,0.14))" : C.ctrl}
                stroke={isTarget ? C.phase : C.line}
                strokeWidth={isTarget ? 2 : 1.2}
              />
              <text x={x + 55} y="38" textAnchor="middle" fill={isTarget ? C.phase : C.sec} fontSize="11" fontWeight="700" fontFamily={SVG_FONT}>
                {f.step}
              </text>
              <g transform={`translate(${x + 55} 82) rotate(${attr === "rotasi" ? f.deg : 0})`}>
                <polygon
                  points={
                    f.sides === 3
                      ? "0,-20 18,14 -18,14"
                      : f.sides === 4
                        ? "-16,-16 16,-16 16,16 -16,16"
                        : f.sides === 5
                          ? "0,-20 19,-6 12,16 -12,16 -19,-6"
                          : "0,-20 18,-10 18,10 0,20 -18,10 -18,-10"
                  }
                  fill={attr === "fill" && f.filled ? C.phase : "none"}
                  fillOpacity={attr === "fill" && f.filled ? 0.35 : 0}
                  stroke={attr === "bentuk" || isTarget ? C.phase : C.ink}
                  strokeWidth="2.4"
                />
                <circle
                  cx={attr === "posisi" ? f.dotX : -14}
                  cy={attr === "posisi" ? f.dotY : -14}
                  r="4.5"
                  fill={attr === "posisi" ? C.phase : C.mut}
                />
              </g>
              {i < 3 && (
                <text x={x + 122} y="82" textAnchor="middle" fill={C.mut} fontSize="16" fontWeight="800" fontFamily={SVG_FONT}>
                  {i === 1 ? "::" : "→"}
                </text>
              )}
            </g>
          );
        })}
        <rect x="22" y="144" width="516" height="36" rx="10" fill={C.ctrl} stroke={C.phaseBorder} />
        <text x="38" y="166" fill={C.ink} fontSize="11.5" fontWeight="700" fontFamily={SVG_FONT}>
          {attr === "bentuk"
            ? "Sisi bertambah konsisten: Segitiga (3) → Segi-4 → Segi-5 → Target Segi-6."
            : attr === "rotasi"
              ? "Sudut berputar +45 deg tiap langkah: 0 → +45 → +90 → Target +135 deg."
              : attr === "posisi"
                ? "Titik mengorbit sudut searah jarum jam: Kiri-Atas → Kanan-Atas → Kanan-Bawah → Kiri-Bawah."
                : "Fill bergantian biner (Selang-seling): Solid → Kosong → Solid → Target Kosong."}
        </text>
      </svg>
      <ExtraInsight badge={`Atribut: ${attr}`} tone="phase">
        {attr === "bentuk"
          ? "Audit jumlah sisi atau jumlah garis terlebih dahulu: hampir selalu langsung membuang 2-3 opsi pengecoh."
          : attr === "rotasi"
            ? "Tentukan apakah rotasi searah jarum jam (+CW) atau berlawanan (-CCW) sejak Frame 1 ke Frame 2."
            : attr === "posisi"
              ? "Lacak hanya 1 penanda sudut (titik atau ekor) agar mata tidak lelah membaca gambar utuh."
              : "Periksa pergantian isi (hitam, bergaris, putih) terakhir sebagai penentu antara 2 opsi tersisa."}
      </ExtraInsight>
    </div>
  );
}

function NumericMatrix3x3Diagram({ title }: { title: string }) {
  const [mode, setMode] = useState<"baris" | "kolom" | "satuan">("baris");
  const rows = [
    [4, 7, 22],
    [5, 6, 22],
    [8, 9, "?"],
  ];

  return (
    <div className="space-y-3">
      <ExtraToggle
        ariaLabel="Mode bedah Matriks Angka 3x3"
        value={mode}
        onChange={setMode}
        options={[
          { value: "baris", label: "Aturan Baris 2(A + B)" },
          { value: "kolom", label: "Cek Kolom Vertikal" },
          { value: "satuan", label: "Uji Digit Satuan" },
        ]}
      />
      <svg viewBox="0 0 560 205" className="w-full h-auto block" role="img" aria-label={title} style={TABULAR_STYLE}>
        <rect x="4" y="4" width="552" height="197" rx="16" fill={C.card} stroke={C.line} />
        {rows.map((r, rIdx) =>
          r.map((val, cIdx) => {
            const x = 28 + cIdx * 62;
            const y = 20 + rIdx * 56;
            const isTarget = val === "?";
            const active =
              (mode === "baris" && rIdx === 2) ||
              (mode === "kolom" && cIdx === 2) ||
              (mode === "satuan" && cIdx === 2);
            return (
              <g key={`${rIdx}-${cIdx}`}>
                <rect
                  x={x}
                  y={y}
                  width="54"
                  height="48"
                  rx="10"
                  fill={isTarget ? "var(--phase-soft, rgba(56,189,248,0.16))" : active ? C.ctrl : C.card}
                  stroke={isTarget ? C.phase : active ? C.lineStrong : C.line}
                  strokeWidth={isTarget ? 2.2 : 1.2}
                />
                <text x={x + 27} y={y + 30} textAnchor="middle" fill={isTarget ? C.phase : C.ink} fontSize="16" fontWeight="800" fontFamily={SVG_FONT}>
                  {val}
                </text>
              </g>
            );
          }),
        )}
        <rect x="230" y="20" width="308" height="165" rx="14" fill={C.ctrl} stroke={C.line} />
        <text x="248" y="46" fill={C.ink} fontSize="12.5" fontWeight="800" fontFamily={SVG_FONT}>
          {mode === "baris" ? "Uji Hipotesis Baris 1 & 2 → Eksekusi Baris 3" : mode === "kolom" ? "Mengapa Cek Kolom Tetap Wajib?" : "Trik Cepat: Kunci Paritas & Digit Akhir"}
        </text>
        <text x="248" y="72" fill={C.sec} fontSize="11.5" fontFamily={SVG_FONT}>
          {mode === "baris" ? "Baris 1: 2 x (4 + 7) = 2 x 11 = 22 (Cocok)" : mode === "kolom" ? "Kolom 1: 4, 5, 8 (+1, +3) tidak seragam." : "2 x (8 + 9) = 2 x 17 → digit satuan 4 (Genap)."}
        </text>
        <text x="248" y="94" fill={C.sec} fontSize="11.5" fontFamily={SVG_FONT}>
          {mode === "baris" ? "Baris 2: 2 x (5 + 6) = 2 x 11 = 22 (Cocok)" : mode === "kolom" ? "Kolom 2: 7, 6, 9 (-1, +3) inkonsisten." : "Jika opsi hanya ada satu angka genap berakhiran 4,"}
        </text>
        <rect x="248" y="114" width="272" height="54" rx="10" fill={C.card} stroke={C.phaseBorder} />
        <text x="262" y="138" fill={C.phase} fontSize="12" fontWeight="800" fontFamily={SVG_FONT}>
          {mode === "baris" ? "Target '?' = 2 x (8 + 9) = 34" : mode === "kolom" ? "Kesimpulan: Matriks ini dikunci pola BARIS." : "langsung pilih 34 tanpa hitung panjang!"}
        </text>
        <text x="262" y="156" fill={C.mut} fontSize="11" fontFamily={SVG_FONT}>
          Protokol BKN: Uji A+B, AxB, A^2+-B lalu silang ke baris 2.
        </text>
      </svg>
      <ExtraInsight badge={mode === "baris" ? "Baris Terkunci" : mode === "kolom" ? "Audit Arah" : "Digit Cepat"} tone={mode === "kolom" ? "trap" : "ok"}>
        {mode === "baris"
          ? "Aturan sah hanya jika rumus identik bekerja konsisten pada minimal 2 baris (atau 2 kolom) sekaligus."
          : mode === "kolom"
            ? "Jika kolom 1 & 2 gagal membentuk aturan stabil dalam 10 detik, segera kunci pembacaan secara horizontal per baris."
            : "Untuk angka besar, cek genap-ganjil dan digit akhir sering menghemat 15 detik eliminasi opsi."}
      </ExtraInsight>
    </div>
  );
}

function InductivePatternMapDiagram({ title }: { title: string }) {
  const [mode, setMode] = useState<"sah" | "analogi" | "jebakan">("sah");

  return (
    <div className="space-y-3">
      <ExtraToggle
        ariaLabel="Mode penalaran induktif 2026"
        value={mode}
        onChange={setMode}
        options={[
          { value: "sah", label: "Generalisasi Induktif Sah" },
          { value: "analogi", label: "Analogi Sebab-Akibat" },
          { value: "jebakan", label: "Jebakan Lompatan Asumsi" },
        ]}
      />
      <svg viewBox="0 0 560 190" className="w-full h-auto block" role="img" aria-label={title}>
        <rect x="4" y="4" width="552" height="182" rx="16" fill={C.card} stroke={C.line} />
        <rect x="22" y="24" width="150" height="104" rx="12" fill={C.ctrl} stroke={C.lineStrong} />
        <text x="97" y="46" textAnchor="middle" fill={C.ink} fontSize="11.5" fontWeight="800" fontFamily={SVG_FONT}>
          Fakta Sampel Nyata
        </text>
        <text x="97" y="68" textAnchor="middle" fill={C.sec} fontSize="10.5" fontFamily={SVG_FONT}>
          {mode === "analogi" ? "Kota A: kanal + pompa →" : "4 dari 5 instansi dengan"}
        </text>
        <text x="97" y="84" textAnchor="middle" fill={C.sec} fontSize="10.5" fontFamily={SVG_FONT}>
          {mode === "analogi" ? "genangan surut 60%" : "layanan digital memangkas"}
        </text>
        <text x="97" y="100" textAnchor="middle" fill={C.sec} fontSize="10.5" fontFamily={SVG_FONT}>
          {mode === "analogi" ? "Kota B punya struktur sama" : "antrean warga 40%"}
        </text>

        <line x1="176" y1="76" x2="218" y2="76" stroke={C.phase} strokeWidth="2.4" />
        <polyline points="210,70 218,76 210,82" fill="none" stroke={C.phase} strokeWidth="2.4" />

        <rect x="222" y="24" width="142" height="104" rx="12" fill={C.ctrl} stroke={C.phaseBorder} />
        <text x="293" y="46" textAnchor="middle" fill={C.phase} fontSize="11.5" fontWeight="800" fontFamily={SVG_FONT}>
          Filter Kekuatan Bukti
        </text>
        <text x="293" y="70" textAnchor="middle" fill={C.ink} fontSize="10.5" fontWeight="600" fontFamily={SVG_FONT}>
          {mode === "jebakan" ? "TOLAK klaim 'pasti/selalu'" : "Cek kesesuaian konteks"}
        </text>
        <text x="293" y="88" textAnchor="middle" fill={C.sec} fontSize="10.5" fontFamily={SVG_FONT}>
          {mode === "jebakan" ? "tanpa pengecualian!" : "& hindari info di luar teks"}
        </text>

        <line x1="368" y1="76" x2="404" y2="76" stroke={C.phase} strokeWidth="2.4" />
        <polyline points="396,70 404,76 396,82" fill="none" stroke={C.phase} strokeWidth="2.4" />

        <rect
          x="408"
          y="24"
          width="130"
          height="104"
          rx="12"
          fill={mode === "jebakan" ? "rgba(244,63,94,0.12)" : "var(--phase-soft, rgba(56,189,248,0.14))"}
          stroke={mode === "jebakan" ? "#fb7185" : C.phase}
          strokeWidth="2"
        />
        <text x="473" y="48" textAnchor="middle" fill={mode === "jebakan" ? "#fb7185" : C.phase} fontSize="11.5" fontWeight="800" fontFamily={SVG_FONT}>
          {mode === "jebakan" ? "Simpulan Gugur" : "Simpulan Sah"}
        </text>
        <text x="473" y="72" textAnchor="middle" fill={C.ink} fontSize="10.5" fontWeight="700" fontFamily={SVG_FONT}>
          {mode === "sah" ? "Digitalisasi cenderung" : mode === "analogi" ? "Kota B berpeluang" : "'Semua instansi PASTI"}
        </text>
        <text x="473" y="89" textAnchor="middle" fill={C.ink} fontSize="10.5" fontWeight="700" fontFamily={SVG_FONT}>
          {mode === "sah" ? "mempercepat antrean" : mode === "analogi" ? "menurunkan genangan" : "bebas antrean 100%'"}
        </text>
        <rect x="22" y="140" width="516" height="34" rx="10" fill={C.ctrl} stroke={C.line} />
        <text x="36" y="161" fill={C.sec} fontSize="11" fontWeight="600" fontFamily={SVG_FONT}>
          Kaidah Induktif 2026: kesimpulan paling kuat selalu terukur ('cenderung / sebagian besar / berpotensi'), bukan mutlak.
        </text>
      </svg>
      <ExtraInsight badge={mode === "jebakan" ? "Jebakan Absolut" : "Induksi Sah"} tone={mode === "jebakan" ? "trap" : "ok"}>
        {mode === "sah"
          ? "Generalisasi sah tetap menjaga kata pembatas probabilistik tanpa melampaui data sampel yang tertulis."
          : mode === "analogi"
            ? "Analogi induktif hanya sah jika fitur penyebab utama pada kedua kasus sebanding secara langsung."
            : "Opsi yang mengandung 'selalu', 'semua pasti', atau angka tak disebut teks merupakan pengecoh utama Induktif."}
      </ExtraInsight>
    </div>
  );
}

function Quantitative3VarScaleDiagram({ title }: { title: string }) {
  const [zone, setZone] = useState<"neg" | "nol" | "pec" | "gt1">("pec");
  const cases = {
    neg: { xVal: -1.5, p: 2.25, q: -1.5, r: -3.0, order: "P (2,25) > Q (-1,5) > R (-3,0)", note: "Pada x negatif, kuadrat P berubah positif dan menyalip Q serta R!" },
    nol: { xVal: 0, p: 0, q: 0, r: 0, order: "P = Q = R = 0", note: "Pada x = 0, semua ekspresi tanpa konstanta runtuh ke nol." },
    pec: { xVal: 0.5, p: 0.25, q: 0.5, r: 1.0, order: "R (1,0) > Q (0,5) > P (0,25)", note: "Jebakan klasik: pada 0 < x < 1, hasil kuadrat justru LEBIH KECIL dari x!" },
    gt1: { xVal: 1.5, p: 2.25, q: 1.5, r: 3.0, order: "R (3,0) > P (2,25) > Q (1,5)", note: "Hanya pada x > 1 nilai kuadrat P menyalip x, dan pada x > 2 baru P > 2x." },
  }[zone];

  const toX = (v: number) => 280 + Math.max(-3.2, Math.min(3.2, v)) * 72;

  return (
    <div className="space-y-3">
      <ExtraToggle
        ariaLabel="Uji 4 zona bilangan P=x^2 Q=x R=2x"
        value={zone}
        onChange={setZone}
        options={[
          { value: "neg", label: "x = -1,5 (Negatif)" },
          { value: "nol", label: "x = 0 (Nol)" },
          { value: "pec", label: "x = 0,5 (Pecahan)" },
          { value: "gt1", label: "x = 1,5 (> 1)" },
        ]}
      />
      <svg viewBox="0 0 560 190" className="w-full h-auto block" role="img" aria-label={title} style={TABULAR_STYLE}>
        <rect x="4" y="4" width="552" height="182" rx="16" fill={C.card} stroke={C.line} />
        <text x="24" y="30" fill={C.ink} fontSize="12" fontWeight="800" fontFamily={SVG_FONT}>
          Uji 3 Variabel: P = x^2 | Q = x | R = 2x
        </text>
        <text x="536" y="30" textAnchor="end" fill={C.phase} fontSize="12" fontWeight="800" fontFamily={SVG_FONT}>
          {cases.order}
        </text>
        <line x1="40" y1="88" x2="520" y2="88" stroke={C.lineStrong} strokeWidth="2.4" />
        {[-3, -2, -1, 0, 1, 2, 3].map((tick) => {
          const tx = toX(tick);
          return (
            <g key={tick}>
              <line x1={tx} y1="82" x2={tx} y2="94" stroke={C.mut} strokeWidth="1.5" />
              <text x={tx} y="110" textAnchor="middle" fill={C.mut} fontSize="11" fontWeight="600" fontFamily={SVG_FONT}>
                {tick}
              </text>
            </g>
          );
        })}
        {[
          { label: `R=${cases.r}`, val: cases.r, dy: -36, fill: "#38bdf8" },
          { label: `Q=${cases.q}`, val: cases.q, dy: -16, fill: "#a78bfa" },
          { label: `P=${cases.p}`, val: cases.p, dy: 28, fill: "#fb7185" },
        ].map((pt) => {
          const cx = toX(pt.val);
          return (
            <g key={pt.label}>
              <circle cx={cx} cy="88" r="6" fill={pt.fill} stroke={C.card} strokeWidth="1.5" />
              <text x={cx} y={88 + pt.dy} textAnchor="middle" fill={pt.fill} fontSize="11" fontWeight="800" fontFamily={SVG_FONT}>
                {pt.label}
              </text>
            </g>
          );
        })}
        <rect x="24" y="136" width="512" height="36" rx="10" fill={C.ctrl} stroke={C.phaseBorder} />
        <text x="38" y="158" fill={C.ink} fontSize="11.5" fontWeight="600" fontFamily={SVG_FONT}>
          {cases.note}
        </text>
      </svg>
      <ExtraInsight badge={zone === "pec" ? "Jebakan Pecahan" : "Uji 4 Zona"} tone={zone === "pec" ? "trap" : "phase"}>
        Karena urutan `P, Q, R` berubah antar zona (-1,5 vs 0,5 vs 1,5), jika domain `x` tidak dibatasi pada soal, pilih `Hubungan tidak dapat ditentukan`.
      </ExtraInsight>
    </div>
  );
}

function TkpDilemmaMatrixDiagram({ title }: { title: string }) {
  const [tier, setTier] = useState<"s5" | "s4" | "s3" | "s12">("s5");
  const tiers = {
    s5: { label: "Skor 5: Solusi Aktif + Patuh Prosedur", cx: 430, cy: 52, desc: "Ambil langkah korektif langsung sambil tetap patuh SOP, transparan & berorientasi warga.", trap: false },
    s4: { label: "Skor 4: Niat Baik / Eskalasi Pasif", cx: 290, cy: 76, desc: "Kalimat terdengar manis & sopan ('berkoordinasi saja'), tetapi solusi lapangan masih menggantung.", trap: false },
    s3: { label: "Skor 3: Rutin Minimalis", cx: 270, cy: 130, desc: "Bekerja sebatas menggugurkan kewajiban administratif tanpa inisiatif perbaikan sistem.", trap: false },
    s12: { label: "Skor 1-2: Menunda / Defensif / Bypass SOP", cx: 120, cy: 152, desc: "Menyalahkan pihak lain, menutup akses layanan, atau melanggar akuntabilitas/kode etik.", trap: true },
  }[tier];

  return (
    <div className="space-y-3">
      <ExtraToggle
        ariaLabel="Bandingkan kuadran skor TKP 5 sampai 1"
        value={tier}
        onChange={setTier}
        options={[
          { value: "s5", label: "Skor 5 (Terbaik)" },
          { value: "s4", label: "Skor 4 (Pengecoh Halus)" },
          { value: "s3", label: "Skor 3 (Minimalis)" },
          { value: "s12", label: "Skor 1-2 (Rendah)" },
        ]}
      />
      <svg viewBox="0 0 560 205" className="w-full h-auto block" role="img" aria-label={title}>
        <rect x="4" y="4" width="552" height="197" rx="16" fill={C.card} stroke={C.line} />
        <rect x="52" y="20" width="484" height="145" rx="12" fill={C.ctrl} stroke={C.line} />
        <line x1="294" y1="20" x2="294" y2="165" stroke={C.line} strokeDasharray="4 4" />
        <line x1="52" y1="92" x2="536" y2="92" stroke={C.line} strokeDasharray="4 4" />
        <text x="64" y="36" fill={C.mut} fontSize="10" fontWeight="700" fontFamily={SVG_FONT}>
          Dampak Tinggi · Prosedur Lemah
        </text>
        <text x="524" y="36" textAnchor="end" fill="#34d399" fontSize="10" fontWeight="800" fontFamily={SVG_FONT}>
          ZONA SKOR 5 (Aktif + Patuh SOP)
        </text>
        <text x="64" y="156" fill="#fb7185" fontSize="10" fontWeight="700" fontFamily={SVG_FONT}>
          ZONA SKOR 1-2 (Pasif / Abai)
        </text>
        <text x="524" y="156" textAnchor="end" fill={C.mut} fontSize="10" fontWeight="700" fontFamily={SVG_FONT}>
          Dampak Rendah · Rutin SOP
        </text>
        <circle cx={tiers.cx} cy={tiers.cy} r="11" fill={tiers.trap ? "#fb7185" : C.phase} fillOpacity="0.22" stroke={tiers.trap ? "#fb7185" : C.phase} strokeWidth="2.5" />
        <circle cx={tiers.cx} cy={tiers.cy} r="4.5" fill={tiers.trap ? "#fb7185" : C.phase} />
        <text x="294" y="186" textAnchor="middle" fill={C.ink} fontSize="11.5" fontWeight="700" fontFamily={SVG_FONT}>
          {tiers.label}
        </text>
      </svg>
      <ExtraInsight badge={tier.toUpperCase()} tone={tiers.trap ? "trap" : tier === "s5" ? "ok" : "phase"}>
        {tiers.desc}
      </ExtraInsight>
    </div>
  );
}

export const SkdExtraDiagramCanvas: React.FC<{ kind: SkdExtraDiagramKind; title: string }> = ({ kind, title }) => {
  switch (kind) {
    case "figural-matrix-3x3":
      return <FiguralMatrix3x3Diagram title={title} />;
    case "figural-serial-analogy":
      return <FiguralSerialAnalogyDiagram title={title} />;
    case "numeric-matrix-3x3":
      return <NumericMatrix3x3Diagram title={title} />;
    case "inductive-pattern-map":
      return <InductivePatternMapDiagram title={title} />;
    case "quantitative-3var-scale":
      return <Quantitative3VarScaleDiagram title={title} />;
    case "tkp-dilemma-matrix":
      return <TkpDilemmaMatrixDiagram title={title} />;
    default: {
      const _exhaustive: never = kind;
      return _exhaustive;
    }
  }
};
