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
  phaseTint: "var(--phase-tint, var(--ctrl))",
  phaseTintStrong: "var(--phase-tint-strong, var(--ctrl))",
  phaseStroke: "var(--phase-stroke, var(--phase-ink, var(--line-strong)))",
  phaseBorder: "var(--phase-border, var(--line-strong))",
} as const;

export type SkdExtraDiagramKind =
  | "figural-matrix-3x3"
  | "figural-serial-analogy"
  | "numeric-matrix-3x3"
  | "inductive-pattern-map"
  | "quantitative-3var-scale"
  | "tkp-dilemma-matrix"
  | "argument-strength-map"
  | "data-sufficiency-tree"
  | "table-optimization-grid";

export const SKD_EXTRA_DIAGRAM_HINTS: Record<SkdExtraDiagramKind, string> = {
  "figural-matrix-3x3": "Uji pola baris, kolom & XOR 3x3",
  "figural-serial-analogy": "Audit 4 atribut serial & analogi",
  "numeric-matrix-3x3": "Uji aturan baris, kolom & digit akhir",
  "inductive-pattern-map": "Bandingkan induksi sah vs asumsi",
  "quantitative-3var-scale": "Uji 4 zona bilangan P, Q, R",
  "tkp-dilemma-matrix": "Bandingkan kuadran skor 5 vs 4..1",
  "argument-strength-map": "Uji penguat vs pelemah argumen",
  "data-sufficiency-tree": "Alur eliminasi Kecukupan Data",
  "table-optimization-grid": "Audit baris tabel & kombinasi optimal",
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

function ExtraInsight({
  badge,
  tone = "phase",
  children,
}: {
  badge: string;
  tone?: "phase" | "ok" | "trap";
  children: React.ReactNode;
}) {
  const isTrap = tone === "trap";
  const badgeClasses = isTrap
    ? "border-dashed border-[var(--line-strong)] bg-[var(--ctrl)] text-[var(--text-secondary)]"
    : "border-[var(--phase-border,var(--line-strong))] text-[var(--phase-ink,var(--text-primary))]";

  return (
    <div className="mt-3 rounded-xl border border-[var(--line)] bg-[var(--bg-card)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10.5px] font-bold tracking-wide uppercase ${badgeClasses}`}
          style={isTrap ? undefined : { background: "var(--phase-soft, var(--ctrl))" }}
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
      <svg
        viewBox="0 0 640 232"
        className="w-full h-auto max-w-[920px] mx-auto block select-none"
        role="img"
        aria-label={title}
      >
        <rect x="4" y="4" width="632" height="224" rx="16" fill={C.card} stroke={C.line} />
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => {
            const idx = r * 3 + c;
            const x = 28 + c * 64;
            const y = 22 + r * 62;
            const isTarget = r === 2 && c === 2;
            const isHighlighted =
              (rule === "rotasi" && r === 2) || (rule === "kolom" && c === 2) || (rule === "xor" && r === 2);
            return (
              <g key={idx}>
                <rect
                  x={x}
                  y={y}
                  width="56"
                  height="54"
                  rx="10"
                  fill={isTarget ? C.phaseTintStrong : isHighlighted ? C.ctrl : C.card}
                  stroke={isTarget ? C.phase : isHighlighted ? C.lineStrong : C.line}
                  strokeWidth={isTarget ? 2.2 : 1.2}
                />
                {isTarget ? (
                  <text x={x + 28} y={y + 33} textAnchor="middle" fill={C.phase} fontSize="18" fontWeight="800" fontFamily={SVG_FONT}>
                    ?
                  </text>
                ) : (
                  <g transform={`translate(${x + 28} ${y + 27}) rotate(${arrowAngles[idx]})`}>
                    <line x1="-12" y1="0" x2="10" y2="0" stroke={isHighlighted ? C.phase : C.ink} strokeWidth="2.6" strokeLinecap="round" />
                    <polyline points="4,-6 12,0 4,6" fill="none" stroke={isHighlighted ? C.phase : C.ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                    {rule === "kolom" &&
                      Array.from({ length: c + 1 }).map((_, k) => (
                        <circle key={k} cx={-10 + k * 9} cy="13" r="2.6" fill={C.phase} />
                      ))}
                  </g>
                )}
              </g>
            );
          }),
        )}
        <rect x="234" y="22" width="382" height="186" rx="14" fill={C.ctrl} stroke={C.line} />
        <text x="254" y="48" fill={C.ink} fontSize="13" fontWeight="800" fontFamily={SVG_FONT}>
          {rule === "rotasi" ? "1. Kunci Pola Baris 1 → 2 → 3" : rule === "kolom" ? "2. Kunci Hitung Kolom 1 + 2" : "3. Eliminasi XOR (Ganjil Bertahan)"}
        </text>
        <text x="254" y="74" fill={C.sec} fontSize="11.5" fontFamily={SVG_FONT}>
          {rule === "rotasi"
            ? "Baris 1: 0 → 90 → 180 deg searah jarum jam."
            : rule === "kolom"
              ? "Setiap baris: titik Kolom 1 + Kolom 2 = Kolom 3."
              : "Garis di sel 1 & 2 saling meniadakan di sel 3."}
        </text>
        <text x="254" y="96" fill={C.sec} fontSize="11.5" fontFamily={SVG_FONT}>
          {rule === "rotasi"
            ? "Baris 3: +90 → +180 → target +270 deg (ke atas)."
            : rule === "kolom"
              ? "Baris 3: 1 + 2 = 3 titik dengan arah sejajar."
              : "Elemen muncul ganjil (1x) bertahan di sel '?'."}
        </text>
        <rect x="254" y="116" width="344" height="74" rx="10" fill={C.card} stroke={C.phaseStroke} />
        <text x="270" y="138" fill={C.phase} fontSize="11.5" fontWeight="800" fontFamily={SVG_FONT}>
          Checklist Eliminasi Opsi A-E (Target 35 dtk):
        </text>
        <text x="270" y="158" fill={C.ink} fontSize="11.5" fontWeight="600" fontFamily={SVG_FONT}>
          {rule === "rotasi"
            ? "Coret opsi bukan arah atas (+270 deg) lebih dulu,"
            : rule === "kolom"
              ? "Hitung total elemen untuk coret 3 pengecoh,"
              : "Pilih 1 ruas pembeda, cek frekuensi ganjil/genap,"}
        </text>
        <text x="270" y="175" fill={C.sec} fontSize="11" fontFamily={SVG_FONT}>
          {rule === "rotasi"
            ? "lalu uji jumlah titik atau atribut kedua."
            : rule === "kolom"
              ? "lalu cek keselarasan sudut dan posisi simbol."
              : "untuk eliminasi instan tanpa menggambar ulang."}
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

  const footerLines: [string, string] =
    attr === "bentuk"
      ? [
          "Sisi bertambah konsisten: Segitiga (3) → Segi-4 → Segi-5.",
          "Target Frame 4 (?): Segi-6 teratur.",
        ]
      : attr === "rotasi"
        ? [
            "Sudut berputar +45 deg tiap langkah: 0 → +45 → +90 deg.",
            "Target Frame 4 (?): orientasi +135 deg.",
          ]
        : attr === "posisi"
          ? [
              "Titik mengorbit searah jarum jam: Kiri-Atas → Kanan-Atas",
              "→ Kanan-Bawah → Target Kiri-Bawah.",
            ]
          : [
              "Fill bergantian biner (selang-seling): Solid → Kosong → Solid.",
              "Target Frame 4 (?): Kosong (tanpa arsiran).",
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
      <svg
        viewBox="0 0 640 214"
        className="w-full h-auto max-w-[920px] mx-auto block select-none"
        role="img"
        aria-label={title}
      >
        <rect x="4" y="4" width="632" height="206" rx="16" fill={C.card} stroke={C.line} />
        {frames.map((f, i) => {
          const x = 24 + i * 154;
          const isTarget = i === 3;
          return (
            <g key={f.step}>
              <rect
                x={x}
                y="20"
                width="130"
                height="112"
                rx="14"
                fill={isTarget ? C.phaseTintStrong : C.ctrl}
                stroke={isTarget ? C.phase : C.line}
                strokeWidth={isTarget ? 2 : 1.2}
              />
              <text x={x + 65} y="38" textAnchor="middle" fill={isTarget ? C.phase : C.sec} fontSize="11" fontWeight="700" fontFamily={SVG_FONT}>
                {f.step}
              </text>
              <g transform={`translate(${x + 65} 82) rotate(${attr === "rotasi" ? f.deg : 0})`}>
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
                <text x={x + 142} y="82" textAnchor="middle" fill={C.mut} fontSize="16" fontWeight="800" fontFamily={SVG_FONT}>
                  {i === 1 ? "::" : "→"}
                </text>
              )}
            </g>
          );
        })}
        <rect x="24" y="146" width="592" height="50" rx="12" fill={C.ctrl} stroke={C.phaseStroke} />
        <text x="320" y="166" textAnchor="middle" fill={C.ink} fontSize="11.5" fontWeight="700" fontFamily={SVG_FONT}>
          {footerLines[0]}
        </text>
        <text x="320" y="184" textAnchor="middle" fill={C.phase} fontSize="11.5" fontWeight="700" fontFamily={SVG_FONT}>
          {footerLines[1]}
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
      <svg
        viewBox="0 0 640 218"
        className="w-full h-auto max-w-[920px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={TABULAR_STYLE}
      >
        <rect x="4" y="4" width="632" height="210" rx="16" fill={C.card} stroke={C.line} />
        {rows.map((r, rIdx) =>
          r.map((val, cIdx) => {
            const x = 28 + cIdx * 64;
            const y = 22 + rIdx * 58;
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
                  width="56"
                  height="50"
                  rx="10"
                  fill={isTarget ? C.phaseTintStrong : active ? C.ctrl : C.card}
                  stroke={isTarget ? C.phase : active ? C.lineStrong : C.line}
                  strokeWidth={isTarget ? 2.2 : 1.2}
                />
                <text x={x + 28} y={y + 31} textAnchor="middle" fill={isTarget ? C.phase : C.ink} fontSize="16" fontWeight="800" fontFamily={SVG_FONT}>
                  {val}
                </text>
              </g>
            );
          }),
        )}
        <rect x="234" y="22" width="382" height="174" rx="14" fill={C.ctrl} stroke={C.line} />
        <text x="252" y="48" fill={C.ink} fontSize="12.5" fontWeight="800" fontFamily={SVG_FONT}>
          {mode === "baris"
            ? "Uji Baris 1 & 2 → Eksekusi Baris 3"
            : mode === "kolom"
              ? "Mengapa Cek Kolom Tetap Wajib?"
              : "Trik Cepat: Kunci Paritas & Digit Akhir"}
        </text>
        <text x="252" y="74" fill={C.sec} fontSize="11.5" fontFamily={SVG_FONT}>
          {mode === "baris"
            ? "Baris 1: 2 x (4 + 7) = 2 x 11 = 22 (Cocok)."
            : mode === "kolom"
              ? "Kolom 1: 4, 5, 8 (+1, +3) tidak seragam."
              : "2 x (8 + 9) = 2 x 17 → digit satuan 4 (Genap)."}
        </text>
        <text x="252" y="96" fill={C.sec} fontSize="11.5" fontFamily={SVG_FONT}>
          {mode === "baris"
            ? "Baris 2: 2 x (5 + 6) = 2 x 11 = 22 (Cocok)."
            : mode === "kolom"
              ? "Kolom 2: 7, 6, 9 (-1, +3) inkonsisten."
              : "Jika opsi hanya punya satu angka berakhiran 4,"}
        </text>
        <rect x="252" y="116" width="346" height="60" rx="10" fill={C.card} stroke={C.phaseStroke} />
        <text x="268" y="140" fill={C.phase} fontSize="12" fontWeight="800" fontFamily={SVG_FONT}>
          {mode === "baris"
            ? "Target '?' = 2 x (8 + 9) = 34"
            : mode === "kolom"
              ? "Kesimpulan: Matriks ini dikunci pola BARIS."
              : "langsung pilih 34 tanpa hitung panjang!"}
        </text>
        <text x="268" y="159" fill={C.mut} fontSize="11" fontFamily={SVG_FONT}>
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
      <svg
        viewBox="0 0 640 212"
        className="w-full h-auto max-w-[920px] mx-auto block select-none"
        role="img"
        aria-label={title}
      >
        <rect x="4" y="4" width="632" height="204" rx="16" fill={C.card} stroke={C.line} />
        <rect x="24" y="22" width="170" height="106" rx="12" fill={C.ctrl} stroke={C.lineStrong} />
        <text x="109" y="46" textAnchor="middle" fill={C.ink} fontSize="12" fontWeight="800" fontFamily={SVG_FONT}>
          Fakta Sampel Nyata
        </text>
        <text x="109" y="68" textAnchor="middle" fill={C.sec} fontSize="10.8" fontFamily={SVG_FONT}>
          {mode === "analogi" ? "Kota A: kanal + pompa →" : "4 dari 5 instansi dengan"}
        </text>
        <text x="109" y="85" textAnchor="middle" fill={C.sec} fontSize="10.8" fontFamily={SVG_FONT}>
          {mode === "analogi" ? "genangan surut 60%" : "layanan digital memangkas"}
        </text>
        <text x="109" y="102" textAnchor="middle" fill={C.sec} fontSize="10.8" fontFamily={SVG_FONT}>
          {mode === "analogi" ? "Kota B punya struktur sama" : "antrean warga 40%"}
        </text>

        <line x1="198" y1="75" x2="232" y2="75" stroke={C.phase} strokeWidth="2.4" />
        <polyline points="224,69 232,75 224,81" fill="none" stroke={C.phase} strokeWidth="2.4" />

        <rect x="236" y="22" width="168" height="106" rx="12" fill={C.ctrl} stroke={C.phaseStroke} />
        <text x="320" y="46" textAnchor="middle" fill={C.phase} fontSize="12" fontWeight="800" fontFamily={SVG_FONT}>
          Filter Kekuatan Bukti
        </text>
        <text x="320" y="71" textAnchor="middle" fill={C.ink} fontSize="10.8" fontWeight="600" fontFamily={SVG_FONT}>
          {mode === "jebakan" ? "TOLAK klaim 'pasti/selalu'" : "Cek kesesuaian konteks"}
        </text>
        <text x="320" y="89" textAnchor="middle" fill={C.sec} fontSize="10.8" fontFamily={SVG_FONT}>
          {mode === "jebakan" ? "tanpa pengecualian!" : "& hindari info di luar teks"}
        </text>

        <line x1="408" y1="75" x2="442" y2="75" stroke={C.phase} strokeWidth="2.4" />
        <polyline points="434,69 442,75 434,81" fill="none" stroke={C.phase} strokeWidth="2.4" />

        <rect
          x="446"
          y="22"
          width="170"
          height="106"
          rx="12"
          fill={mode === "jebakan" ? C.ctrl : C.phaseTintStrong}
          stroke={mode === "jebakan" ? C.lineStrong : C.phase}
          strokeDasharray={mode === "jebakan" ? "5 4" : undefined}
          strokeWidth="2"
        />
        <text
          x="531"
          y="46"
          textAnchor="middle"
          fill={mode === "jebakan" ? C.sec : C.phase}
          fontSize="12"
          fontWeight="800"
          fontFamily={SVG_FONT}
        >
          {mode === "jebakan" ? "Simpulan Gugur (X)" : "Simpulan Sah"}
        </text>
        <text x="531" y="72" textAnchor="middle" fill={C.ink} fontSize="10.8" fontWeight="700" fontFamily={SVG_FONT}>
          {mode === "sah"
            ? "Digitalisasi cenderung"
            : mode === "analogi"
              ? "Kota B berpeluang"
              : "'Semua instansi PASTI"}
        </text>
        <text x="531" y="90" textAnchor="middle" fill={C.ink} fontSize="10.8" fontWeight="700" fontFamily={SVG_FONT}>
          {mode === "sah"
            ? "mempercepat antrean"
            : mode === "analogi"
              ? "menurunkan genangan"
              : "bebas antrean 100%'"}
        </text>

        <rect x="24" y="142" width="592" height="50" rx="12" fill={C.ctrl} stroke={C.line} />
        <text x="320" y="163" textAnchor="middle" fill={C.sec} fontSize="11.5" fontWeight="600" fontFamily={SVG_FONT}>
          Kaidah Induktif 2026: kesimpulan paling kuat selalu terukur
        </text>
        <text x="320" y="181" textAnchor="middle" fill={C.phase} fontSize="11.5" fontWeight="700" fontFamily={SVG_FONT}>
          (&quot;cenderung / sebagian besar / berpotensi&quot;), bukan klaim mutlak 100%.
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
    neg: {
      xVal: -1.5,
      p: 2.25,
      q: -1.5,
      r: -3.0,
      order: "P (2,25) > Q (-1,5) > R (-3,0)",
      note1: "Pada x negatif, nilai kuadrat P berbalik menjadi positif",
      note2: "sehingga otomatis menyalip Q maupun R!",
    },
    nol: {
      xVal: 0,
      p: 0,
      q: 0,
      r: 0,
      order: "P = Q = R = 0",
      note1: "Pada x = 0, seluruh ekspresi tanpa konstanta runtuh",
      note2: "ke titik nol yang identik.",
    },
    pec: {
      xVal: 0.5,
      p: 0.25,
      q: 0.5,
      r: 1.0,
      order: "R (1,0) > Q (0,5) > P (0,25)",
      note1: "Jebakan klasik pecahan (0 < x < 1): hasil kuadrat P",
      note2: "justru LEBIH KECIL daripada nilai x sendiri!",
    },
    gt1: {
      xVal: 1.5,
      p: 2.25,
      q: 1.5,
      r: 3.0,
      order: "R (3,0) > P (2,25) > Q (1,5)",
      note1: "Pada x = 1,5 nilai P menyalip Q, tetapi P > R baru",
      note2: "terjadi apabila x melampaui angka 2.",
    },
  }[zone];

  const toX = (v: number) => 320 + Math.max(-3.2, Math.min(3.2, v)) * 82;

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
      <svg
        viewBox="0 0 640 208"
        className="w-full h-auto max-w-[920px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={TABULAR_STYLE}
      >
        <rect x="4" y="4" width="632" height="200" rx="16" fill={C.card} stroke={C.line} />
        <text x="24" y="30" fill={C.ink} fontSize="12" fontWeight="800" fontFamily={SVG_FONT}>
          Uji 3 Variabel: P = x^2 | Q = x | R = 2x
        </text>
        <text x="616" y="30" textAnchor="end" fill={C.phase} fontSize="12" fontWeight="800" fontFamily={SVG_FONT}>
          {cases.order}
        </text>
        <line x1="48" y1="88" x2="592" y2="88" stroke={C.lineStrong} strokeWidth="2.4" />
        {[-3, -2, -1, 0, 1, 2, 3].map((tick) => {
          const tx = toX(tick);
          return (
            <g key={tick}>
              <line x1={tx} y1="82" x2={tx} y2="94" stroke={C.mut} strokeWidth="1.5" />
              <text x={tx} y="109" textAnchor="middle" fill={C.mut} fontSize="11" fontWeight="600" fontFamily={SVG_FONT}>
                {tick}
              </text>
            </g>
          );
        })}
        {[
          { label: `R=${cases.r}`, val: cases.r, dy: -36, fill: C.phase, ring: false },
          { label: `Q=${cases.q}`, val: cases.q, dy: -16, fill: C.ink, ring: false },
          { label: `P=${cases.p}`, val: cases.p, dy: 28, fill: C.sec, ring: true },
        ].map((pt) => {
          const cx = toX(pt.val);
          return (
            <g key={pt.label}>
              {pt.ring ? (
                <>
                  <circle cx={cx} cy="88" r="7.5" fill={C.card} stroke={pt.fill} strokeWidth="2" />
                  <circle cx={cx} cy="88" r="3" fill={pt.fill} />
                </>
              ) : (
                <circle cx={cx} cy="88" r="6" fill={pt.fill} stroke={C.card} strokeWidth="1.6" />
              )}
              <text x={cx} y={88 + pt.dy} textAnchor="middle" fill={pt.fill} fontSize="11" fontWeight="800" fontFamily={SVG_FONT}>
                {pt.label}
              </text>
            </g>
          );
        })}
        <rect x="24" y="138" width="592" height="50" rx="12" fill={C.ctrl} stroke={C.phaseStroke} />
        <text x="320" y="159" textAnchor="middle" fill={C.ink} fontSize="11.5" fontWeight="600" fontFamily={SVG_FONT}>
          {cases.note1}
        </text>
        <text x="320" y="177" textAnchor="middle" fill={C.phase} fontSize="11.5" fontWeight="700" fontFamily={SVG_FONT}>
          {cases.note2}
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
    s5: { label: "Skor 5: Solusi Aktif + Patuh Prosedur", cx: 470, cy: 52, desc: "Ambil langkah korektif langsung sambil tetap patuh SOP, transparan & berorientasi warga.", trap: false },
    s4: { label: "Skor 4: Niat Baik / Eskalasi Pasif", cx: 320, cy: 76, desc: "Kalimat terdengar manis & sopan ('berkoordinasi saja'), tetapi solusi lapangan masih menggantung.", trap: false },
    s3: { label: "Skor 3: Rutin Minimalis", cx: 300, cy: 132, desc: "Bekerja sebatas menggugurkan kewajiban administratif tanpa inisiatif perbaikan sistem.", trap: false },
    s12: { label: "Skor 1-2: Menunda / Defensif / Bypass SOP", cx: 140, cy: 152, desc: "Menyalahkan pihak lain, menutup akses layanan, atau melanggar akuntabilitas/kode etik.", trap: true },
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
      <svg
        viewBox="0 0 640 214"
        className="w-full h-auto max-w-[920px] mx-auto block select-none"
        role="img"
        aria-label={title}
      >
        <rect x="4" y="4" width="632" height="206" rx="16" fill={C.card} stroke={C.line} />
        <rect x="48" y="20" width="544" height="148" rx="12" fill={C.ctrl} stroke={C.line} />
        <line x1="320" y1="20" x2="320" y2="168" stroke={C.line} strokeDasharray="4 4" />
        <line x1="48" y1="94" x2="592" y2="94" stroke={C.line} strokeDasharray="4 4" />
        <text x="64" y="38" fill={C.mut} fontSize="10.5" fontWeight="700" fontFamily={SVG_FONT}>
          Dampak Tinggi · Prosedur Lemah
        </text>
        <text x="576" y="38" textAnchor="end" fill={C.phase} fontSize="10.5" fontWeight="800" fontFamily={SVG_FONT}>
          ZONA SKOR 5 (Aktif + Patuh SOP)
        </text>
        <text x="64" y="156" fill={C.sec} fontSize="10.5" fontWeight="700" fontFamily={SVG_FONT}>
          ZONA SKOR 1-2 (Pasif / Abai)
        </text>
        <text x="576" y="156" textAnchor="end" fill={C.mut} fontSize="10.5" fontWeight="700" fontFamily={SVG_FONT}>
          Dampak Rendah · Rutin SOP
        </text>
        <circle
          cx={tiers.cx}
          cy={tiers.cy}
          r="12"
          fill={tiers.trap ? C.ctrl : C.phaseTintStrong}
          stroke={tiers.trap ? C.lineStrong : C.phase}
          strokeDasharray={tiers.trap ? "4 3" : undefined}
          strokeWidth="2.4"
        />
        <circle cx={tiers.cx} cy={tiers.cy} r="4.5" fill={tiers.trap ? C.sec : C.phase} />
        <text x="320" y="190" textAnchor="middle" fill={C.ink} fontSize="12" fontWeight="700" fontFamily={SVG_FONT}>
          {tiers.label}
        </text>
      </svg>
      <ExtraInsight badge={tier.toUpperCase()} tone={tiers.trap ? "trap" : tier === "s5" ? "ok" : "phase"}>
        {tiers.desc}
      </ExtraInsight>
    </div>
  );
}

function ArgumentStrengthMapDiagram({ title }: { title: string }) {
  const [mode, setMode] = useState<"strengthen" | "weaken" | "irrelevant">("strengthen");

  const cardState =
    mode === "strengthen"
      ? {
          badge: "Penguat (+)",
          midTitle: "Jembatan Diperkuat",
          midLine1: "Mengonfirmasi asumsi utama",
          midLine2: "& menutup faktor tandingan.",
          endTitle: "Klaim Makin Kokoh",
          endLine1: "Dampak X terbukti paling",
          endLine2: "konsisten memicu hasil Y.",
          foot1: "Opsi PENGUAT paling jitu selalu memberi bukti nyata bahwa mekanisme X → Y",
          foot2: "bekerja langsung dan membantah penjelasan alternatif dari pihak luar.",
          trap: false,
        }
      : mode === "weaken"
        ? {
            badge: "Pelemah (-)",
            midTitle: "Jembatan Diputus",
            midLine1: "Memunculkan penyebab lain",
            midLine2: "atau anomali sampel tandingan.",
            endTitle: "Klaim Meragukan",
            endLine1: "Korelasi X dan Y tidak",
            endLine2: "otomatis membuktikan sebab.",
            foot1: "Opsi PELEMAH paling telak mematahkan asumsi tersembunyi antara premis & klaim,",
            foot2: "misalnya lewat variabel pengganggu Z atau arah sebab-akibat terbalik.",
            trap: false,
          }
        : {
            badge: "Pengalih (Out of Scope)",
            midTitle: "Jembatan Tidak Tersentuh",
            midLine1: "Membahas topik serupa tetapi",
            midLine2: "tidak menguji sebab X → Y.",
            endTitle: "Abai / Gugurkan",
            endLine1: "Tidak menambah maupun",
            endLine2: "mengurangi bobot argumen.",
            foot1: "Pengecoh klasik TIU Analitis/Argumen memakai kata kunci sama persis dengan soal,",
            foot2: "tetapi isinya membahas biaya, waktu, atau kelompok lain di luar jembatan logika.",
            trap: true,
          };

  return (
    <div className="space-y-3">
      <ExtraToggle
        ariaLabel="Uji dampak pernyataan penguat dan pelemah argumen"
        value={mode}
        onChange={setMode}
        options={[
          { value: "strengthen", label: "Memperkuat (+)" },
          { value: "weaken", label: "Memperlemah (-)" },
          { value: "irrelevant", label: "Pengecoh (Tidak Relevan)" },
        ]}
      />
      <svg
        viewBox="0 0 640 218"
        className="w-full h-auto max-w-[920px] mx-auto block select-none"
        role="img"
        aria-label={title}
      >
        <rect x="4" y="4" width="632" height="210" rx="16" fill={C.card} stroke={C.line} />
        <rect x="24" y="22" width="170" height="106" rx="12" fill={C.ctrl} stroke={C.lineStrong} />
        <text x="109" y="46" textAnchor="middle" fill={C.ink} fontSize="12" fontWeight="800" fontFamily={SVG_FONT}>
          Premis / Fakta Soal
        </text>
        <text x="109" y="70" textAnchor="middle" fill={C.sec} fontSize="10.8" fontFamily={SVG_FONT}>
          Data awal yang ditulis
        </text>
        <text x="109" y="88" textAnchor="middle" fill={C.sec} fontSize="10.8" fontFamily={SVG_FONT}>
          secara eksplisit di teks
        </text>

        <line x1="198" y1="75" x2="232" y2="75" stroke={cardState.trap ? C.mut : C.phase} strokeWidth="2.4" />
        <polyline points="224,69 232,75 224,81" fill="none" stroke={cardState.trap ? C.mut : C.phase} strokeWidth="2.4" />

        <rect
          x="236"
          y="22"
          width="168"
          height="106"
          rx="12"
          fill={cardState.trap ? C.ctrl : C.phaseTint}
          stroke={cardState.trap ? C.lineStrong : C.phaseStroke}
          strokeDasharray={cardState.trap ? "5 4" : undefined}
        />
        <text x="320" y="46" textAnchor="middle" fill={cardState.trap ? C.sec : C.phase} fontSize="12" fontWeight="800" fontFamily={SVG_FONT}>
          {cardState.midTitle}
        </text>
        <text x="320" y="70" textAnchor="middle" fill={C.ink} fontSize="10.8" fontWeight="600" fontFamily={SVG_FONT}>
          {cardState.midLine1}
        </text>
        <text x="320" y="88" textAnchor="middle" fill={C.sec} fontSize="10.8" fontFamily={SVG_FONT}>
          {cardState.midLine2}
        </text>

        <line
          x1="408"
          y1="75"
          x2="442"
          y2="75"
          stroke={cardState.trap ? C.mut : C.phase}
          strokeDasharray={mode === "weaken" || cardState.trap ? "4 4" : undefined}
          strokeWidth="2.4"
        />
        <polyline points="434,69 442,75 434,81" fill="none" stroke={cardState.trap ? C.mut : C.phase} strokeWidth="2.4" />

        <rect
          x="446"
          y="22"
          width="170"
          height="106"
          rx="12"
          fill={cardState.trap ? C.ctrl : C.phaseTintStrong}
          stroke={cardState.trap ? C.lineStrong : C.phase}
          strokeDasharray={cardState.trap ? "5 4" : undefined}
          strokeWidth="2"
        />
        <text x="531" y="46" textAnchor="middle" fill={cardState.trap ? C.sec : C.phase} fontSize="12" fontWeight="800" fontFamily={SVG_FONT}>
          {cardState.endTitle}
        </text>
        <text x="531" y="70" textAnchor="middle" fill={C.ink} fontSize="10.8" fontWeight="700" fontFamily={SVG_FONT}>
          {cardState.endLine1}
        </text>
        <text x="531" y="88" textAnchor="middle" fill={C.sec} fontSize="10.8" fontFamily={SVG_FONT}>
          {cardState.endLine2}
        </text>

        <rect x="24" y="144" width="592" height="52" rx="12" fill={C.ctrl} stroke={cardState.trap ? C.lineStrong : C.phaseStroke} />
        <text x="320" y="165" textAnchor="middle" fill={C.ink} fontSize="11.2" fontWeight="600" fontFamily={SVG_FONT}>
          {cardState.foot1}
        </text>
        <text x="320" y="183" textAnchor="middle" fill={cardState.trap ? C.sec : C.phase} fontSize="11.2" fontWeight="700" fontFamily={SVG_FONT}>
          {cardState.foot2}
        </text>
      </svg>
      <ExtraInsight badge={cardState.badge} tone={cardState.trap ? "trap" : "ok"}>
        {mode === "strengthen"
          ? "Cari asumsi jembatan paling rapuh di antara Premis dan Klaim, lalu pilih opsi yang mengamankan jembatan itu."
          : mode === "weaken"
            ? "Opsi pelemah terbaik jarang menyerang angka premis; ia memunculkan variabel tandingan Z atau kebalikan arah."
            : "Jika opsi tidak mengubah kemungkinan benar/salahnya simpulan sama sekali, segera coret!"}
      </ExtraInsight>
    </div>
  );
}

function DataSufficiencyTreeDiagram({ title }: { title: string }) {
  const [step, setStep] = useState<"only1" | "only2" | "both" | "twoVals">("only1");

  const meta =
    step === "only1"
      ? {
          badge: "Langkah 1: Cek (1) Saja",
          qLine1: "Pertanyaan: Berapa nilai pasti bilangan bulat positif x?",
          p1Line1: "(1) x^2 = 16 → x = +4 (positif)",
          p1Line2: "Hasil: TUNGGAL / UNIK (CUKUP)",
          p2Line1: "Pernyataan (2) belum dilihat",
          p2Line2: "saat menguji (1) sendirian.",
          verdict: "Jika (1) CUKUP → pilihan tinggal (A) atau (D). Coret B, C, E!",
          trap: false,
        }
      : step === "only2"
        ? {
            badge: "Langkah 2: RESET! Cek (2) Saja",
            qLine1: "ATURAN EMAS: LUPAKAN isi (1) sejenak saat memeriksa (2)!",
            p1Line1: "Tutup data (1) agar memori",
            p1Line2: "nilai x tidak bocor ke uji (2).",
            p2Line1: "Hanya baca (2): x + y = 10",
            p2Line2: "Tanpa y → x bebas (TIDAK CUKUP).",
            verdict: "(1) Cukup, (2) Tidak Cukup → Kunci Opsi (A).",
            trap: false,
          }
        : step === "both"
          ? {
              badge: "Langkah 3: Gabung (1) + (2) jika Keduanya Kurang",
              qLine1: "Gunakan gabung HANYA jika (1) saja & (2) saja sama-sama GAGAL.",
              p1Line1: "Dari (1): a > 0 (banyak nilai)",
              p1Line2: "Dari (2): a^2 = 25 → -5 atau +5",
              p2Line1: "Irisan (1) + (2) memaksa:",
              p2Line2: "a = +5 (UNIK! CUKUP BERSAMA)",
              verdict: "Jika unik setelah digabung → Kunci (C); masih ganda → (E).",
              trap: false,
            }
          : {
              badge: "Jebakan 2 Nilai & Nilai x < 0",
              qLine1: "HATI-HATI: Jawaban 'Ya/Tidak' konsisten = CUKUP, bukan harus angka!",
              p1Line1: "x^2 = 9 tanpa syarat x > 0",
              p1Line2: "→ x = +3 ATAU -3 (GANDA = GAGAL).",
              p2Line1: "'Apakah x^2 > 0?' (x != 0)",
              p2Line2: "→ selalu YA (CUKUP TUNGGAL).",
              verdict: "Wajib 1 nilai pasti atau 1 jawaban Ya/Tidak yang tunggal.",
              trap: true,
            };

  return (
    <div className="space-y-3">
      <ExtraToggle
        ariaLabel="Alur eliminasi resmi Kecukupan Data BKN"
        value={step}
        onChange={setStep}
        options={[
          { value: "only1", label: "1. Uji (1) Saja" },
          { value: "only2", label: "2. Reset & Uji (2)" },
          { value: "both", label: "3. Gabung (1)+(2)" },
          { value: "twoVals", label: "Jebakan 2 Nilai" },
        ]}
      />
      <svg
        viewBox="0 0 640 242"
        className="w-full h-auto max-w-[920px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={TABULAR_STYLE}
      >
        <rect x="4" y="4" width="632" height="234" rx="16" fill={C.card} stroke={C.line} />
        <rect x="24" y="18" width="592" height="44" rx="12" fill={C.ctrl} stroke={C.phaseStroke} />
        <text x="320" y="44" textAnchor="middle" fill={C.ink} fontSize="11.5" fontWeight="800" fontFamily={SVG_FONT}>
          {meta.qLine1}
        </text>

        <rect
          x="24"
          y="74"
          width="284"
          height="84"
          rx="12"
          fill={step === "only1" ? C.phaseTint : C.ctrl}
          stroke={step === "only1" ? C.phase : C.lineStrong}
        />
        <text x="166" y="96" textAnchor="middle" fill={step === "only1" ? C.phase : C.ink} fontSize="11" fontWeight="800" fontFamily={SVG_FONT}>
          Uji Pernyataan (1)
        </text>
        <text x="166" y="118" textAnchor="middle" fill={C.ink} fontSize="10.5" fontWeight="600" fontFamily={SVG_FONT}>
          {meta.p1Line1}
        </text>
        <text x="166" y="136" textAnchor="middle" fill={C.sec} fontSize="10.5" fontFamily={SVG_FONT}>
          {meta.p1Line2}
        </text>

        <rect
          x="332"
          y="74"
          width="284"
          height="84"
          rx="12"
          fill={step === "only2" || step === "both" ? C.phaseTint : C.ctrl}
          stroke={step === "only2" || step === "both" ? C.phase : C.lineStrong}
          strokeDasharray={meta.trap ? "5 4" : undefined}
        />
        <text x="474" y="96" textAnchor="middle" fill={step === "only2" || step === "both" ? C.phase : C.ink} fontSize="11" fontWeight="800" fontFamily={SVG_FONT}>
          {step === "both" ? "Gabungan (1) + (2)" : "Uji Pernyataan (2)"}
        </text>
        <text x="474" y="118" textAnchor="middle" fill={C.ink} fontSize="10.5" fontWeight="600" fontFamily={SVG_FONT}>
          {meta.p2Line1}
        </text>
        <text x="474" y="136" textAnchor="middle" fill={C.sec} fontSize="10.5" fontFamily={SVG_FONT}>
          {meta.p2Line2}
        </text>

        <rect
          x="24"
          y="172"
          width="592"
          height="46"
          rx="12"
          fill={meta.trap ? C.ctrl : C.phaseTintStrong}
          stroke={meta.trap ? C.lineStrong : C.phase}
          strokeDasharray={meta.trap ? "5 4" : undefined}
        />
        <text x="320" y="199" textAnchor="middle" fill={meta.trap ? C.ink : C.phase} fontSize="11.5" fontWeight="800" fontFamily={SVG_FONT}>
          {meta.verdict}
        </text>
      </svg>
      <ExtraInsight badge={meta.badge} tone={meta.trap ? "trap" : "ok"}>
        Jangan pernah membawa ingatan angka dari pernyataan (1) saat menguji pernyataan (2) sendirian: itu penyebab salah pilih (D) padahal seharusnya (A)!
      </ExtraInsight>
    </div>
  );
}

function TableOptimizationGridDiagram({ title }: { title: string }) {
  const [phase, setPhase] = useState<"filter" | "ratio" | "optimal">("filter");
  const rows = [
    { name: "Paket A", cost: "400 rb", cap: "120 unit", cond: "Minimal 2 hari", ratio: "3.33 rb/unit", keep: true, win: false },
    { name: "Paket B", cost: "540 rb", cap: "180 unit", cond: "Minimal 1 hari", ratio: "3.00 rb/unit", keep: true, win: true },
    { name: "Paket C", cost: "650 rb", cap: "160 unit", cond: "DP > 70% (X)", ratio: "4.06 rb/unit", keep: false, win: false },
    { name: "Paket D", cost: "480 rb", cap: "120 unit", cond: "Minimal 2 hari", ratio: "4.00 rb/unit", keep: false, win: false },
  ];

  return (
    <div className="space-y-3">
      <ExtraToggle
        ariaLabel="Protokol baca cepat Tabel Pernyataan dan Kombinasi Optimal"
        value={phase}
        onChange={setPhase}
        options={[
          { value: "filter", label: "1. Saring Syarat Wajib" },
          { value: "ratio", label: "2. Coret Paket Dominated" },
          { value: "optimal", label: "3. Kunci Kombinasi Optimal" },
        ]}
      />
      <svg
        viewBox="0 0 640 226"
        className="w-full h-auto max-w-[920px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={TABULAR_STYLE}
      >
        <rect x="4" y="4" width="632" height="218" rx="16" fill={C.card} stroke={C.line} />
        <rect x="24" y="18" width="592" height="30" rx="8" fill={C.ctrl} stroke={C.lineStrong} />
        <text x="42" y="37" fill={C.ink} fontSize="11" fontWeight="800" fontFamily={SVG_FONT}>Opsi</text>
        <text x="148" y="37" fill={C.ink} fontSize="11" fontWeight="800" fontFamily={SVG_FONT}>Biaya</text>
        <text x="252" y="37" fill={C.ink} fontSize="11" fontWeight="800" fontFamily={SVG_FONT}>Kapasitas</text>
        <text x="378" y="37" fill={C.ink} fontSize="11" fontWeight="800" fontFamily={SVG_FONT}>Syarat Kontrak</text>
        <text x="530" y="37" fill={C.phase} fontSize="11" fontWeight="800" fontFamily={SVG_FONT}>Biaya/Unit</text>

        {rows.map((r, i) => {
          const y = 54 + i * 31;
          const eliminated =
            (phase === "filter" && r.name === "Paket C") ||
            ((phase === "ratio" || phase === "optimal") && !r.keep);
          const highlighted = phase === "optimal" && r.win;
          return (
            <g key={r.name} opacity={eliminated ? 0.45 : 1}>
              <rect
                x="24"
                y={y}
                width="592"
                height="27"
                rx="7"
                fill={highlighted ? C.phaseTintStrong : C.card}
                stroke={highlighted ? C.phase : C.line}
                strokeDasharray={eliminated ? "4 3" : undefined}
              />
              <text x="42" y={y + 18} fill={highlighted ? C.phase : C.ink} fontSize="11" fontWeight="800" fontFamily={SVG_FONT}>{r.name}</text>
              <text x="148" y={y + 18} fill={C.sec} fontSize="11" fontFamily={SVG_FONT}>{r.cost}</text>
              <text x="252" y={y + 18} fill={C.sec} fontSize="11" fontFamily={SVG_FONT}>{r.cap}</text>
              <text x="378" y={y + 18} fill={eliminated ? C.mut : C.sec} fontSize="10.8" fontFamily={SVG_FONT}>{r.cond}</text>
              <text x="530" y={y + 18} fill={highlighted ? C.phase : C.ink} fontSize="11" fontWeight="700" fontFamily={SVG_FONT}>
                {eliminated ? "Coret (X)" : r.ratio}
              </text>
            </g>
          );
        })}

        <rect x="24" y="182" width="592" height="28" rx="9" fill={C.ctrl} stroke={C.phaseStroke} />
        <text x="320" y="200" textAnchor="middle" fill={C.ink} fontSize="11" fontWeight="700" fontFamily={SVG_FONT}>
          {phase === "filter"
            ? "Langkah 1: Coret Paket C dulu karena melanggar syarat DP maksimal."
            : phase === "ratio"
              ? "Langkah 2: Coret Paket D (kapasitas sama A, biaya jauh lebih mahal)."
              : "Langkah 3: Uji kandidat ke target kuota → Paket B paling hemat/unit."}
        </text>
      </svg>
      <ExtraInsight badge={phase === "optimal" ? "Optimal Terkunci" : "Pruning Cepat"} tone={phase === "optimal" ? "ok" : "phase"}>
        Pada soal Tabel Pernyataan & Kombinasi Optimal 2026, jangan hitung kelima opsi secara acak: coret baris yang melanggar syarat batas atau kalah efisien (`dominated`) terlebih dulu.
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
    case "argument-strength-map":
      return <ArgumentStrengthMapDiagram title={title} />;
    case "data-sufficiency-tree":
      return <DataSufficiencyTreeDiagram title={title} />;
    case "table-optimization-grid":
      return <TableOptimizationGridDiagram title={title} />;
    default: {
      const _exhaustive: never = kind;
      return _exhaustive;
    }
  }
};
