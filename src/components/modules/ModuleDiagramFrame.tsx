import React, { useId, useState } from "react";
import type { ModuleDiagramKind, ModuleDiagramSpec } from "../../types/modules";
import {
  isSkdExtraDiagramKind,
  SKD_EXTRA_DIAGRAM_HINTS,
  SkdExtraDiagramCanvas,
} from "./SkdDiagramExtras";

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

const HINT_BY_KIND: Record<ModuleDiagramKind, string> = {
  "order-of-ops": "Klik lapisan prioritas",
  "fraction-bar": "Klik pecahan untuk bandingkan",
  "percent-chain": "Pilih skenario persen",
  "exponent-rules": "Klik hukum & uji akar",
  "ratio-scale": "Bandingkan pola panah",
  "jkw-triangle": "Klik J, K, W & pilih lintasan",
  "work-rate-bar": "Pilih mode kerja / pipa",
  "weighted-mean": "Uji posisi titik tumpu",
  "balance-scale": "Klik langkah aljabar",
  "number-series": "Pilih pola 1-larik / 2-larik",
  "xy-compare": "Klik zona garis bilangan",
  "prob-tree": "Bandingkan permutasi & peluang",
  "venn-syllogism": "Pilih 4 pola silogisme",
  "logic-implication": "Klik kaidah implikasi",
  "circular-seating": "Klik kursi atau slot linear",
  "spatial-cube-rot": "Uji rotasi 2D & jaring kubus",
  "pancasila-pillars": "Klik Sila 1 sampai 5",
  "uud-hierarchy": "Bandingkan hierarki & MK/MA",
  "integrity-decision": "Pilih alur gratifikasi / 9 nilai",
  "eyd-sentence-xray": "Bedah kalimat & pola paragraf",
  "tkp-score-ladder": "Klik tangga skor 1 ke 5",
  "tkp-digital-shield": "Pilih protokol digital & SARA",
  "akhlak-hex": "Klik 6 pilar AKHLAK BUMN",
  "cat-pacing-timeline": "Klik blok subtes 100 menit",
  ...SKD_EXTRA_DIAGRAM_HINTS,
};

interface ToggleOption<T extends string> {
  value: T;
  label: string;
}

function DiagramToggle<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: ToggleOption<T>[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="apple-segmented-track flex-wrap max-w-full"
    >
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

function InsightBox({
  badge,
  tone = "phase",
  children,
}: {
  badge: string;
  tone?: "phase" | "ok" | "trap";
  children: React.ReactNode;
}) {
  const badgeClasses =
    tone === "ok"
      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35"
      : tone === "trap"
        ? "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/35"
        : "border-[var(--phase-border,var(--line-strong))] text-[var(--phase-ink,var(--text-primary))]";

  return (
    <div
      className="mt-3 rounded-xl border border-[var(--line)] bg-[var(--bg-card)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]"
    >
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

/* ============================================================================
   1. ORDER OF OPERATIONS (KABATAKU PYRAMID)
   ============================================================================ */
interface KabatakuTier {
  rank: number;
  id: string;
  label: string;
  symbols: string;
  rule: string;
  problem: string;
  correctStep: string;
  correctResult: string;
  correctTag: string;
  wrongResult: string;
  wrongTag: string;
  example: string;
  trap: string;
  topW: number;
  botW: number;
  y: number;
}

const KABATAKU_TIERS: KabatakuTier[] = [
  {
    rank: 1,
    id: "kurung",
    label: "Kurung",
    symbols: "( ... )",
    rule: "Selesaikan ekspresi di dalam kurung terdalam paling awal sebelum operasi luar.",
    problem: "(12 + 8) : 2 x 3 = ?",
    correctStep: "1) (12 + 8) = 20, lalu 20 : 2 = 10",
    correctResult: "2) 10 x 3 = 30",
    correctTag: "Isi kurung dikerjakan paling awal",
    wrongResult: "12 + (8 : 2 x 3) = 24",
    wrongTag: "Mengabaikan tanda kurung",
    example: "(12 + 8) : 2 x 3 = 30",
    trap: "Tanda kurung mengubah prioritas sehingga penjumlahan wajib didahulukan.",
    topW: 118,
    botW: 174,
    y: 26,
  },
  {
    rank: 2,
    id: "pangkat",
    label: "Pangkat & Akar",
    symbols: "a^n , akar(a)",
    rule: "Hitung eksponen dan bentuk akar tepat setelah kurung, sebelum perkalian atau pembagian.",
    problem: "3 x 2^3 + 4 = ?",
    correctStep: "1) 2^3 = 8, lalu 3 x 8 = 24",
    correctResult: "2) 24 + 4 = 28",
    correctTag: "Pangkat diselesaikan sebelum kali",
    wrongResult: "(3 x 2)^3 + 4 = 220",
    wrongTag: "Mengalikan 3 x 2 sebelum dipangkat",
    example: "3 x 2^3 + 4 = 28",
    trap: "Bukan (3 x 2)^3 = 216! Pangkat hanya melekat pada angka 2.",
    topW: 180,
    botW: 236,
    y: 80,
  },
  {
    rank: 3,
    id: "kalibagi",
    label: "Kali & Bagi",
    symbols: "x  dan  :",
    rule: "Setara derajatnya: kerjakan berurutan dari KIRI ke KANAN, selalu mendahului tambah/kurang.",
    problem: "12 + 8 : 2 x 3 = ?",
    correctStep: "1) 8 : 2 = 4, lalu 4 x 3 = 12",
    correctResult: "2) 12 + 12 = 24",
    correctTag: "Kali & bagi didahulukan kiri ke kanan",
    wrongResult: "(12 + 8) : 2 x 3 = 30",
    wrongTag: "Melanggar urutan KABATAKU",
    example: "12 + 8 : 2 x 3 = 12 + 4 x 3 = 24",
    trap: "Bukan (12 + 8) : 2 x 3 = 30 dan bukan 12 + 8 : 6!",
    topW: 242,
    botW: 298,
    y: 134,
  },
  {
    rank: 4,
    id: "tambahkurang",
    label: "Tambah & Kurang",
    symbols: "+  dan  -",
    rule: "Prioritas terakhir, setara derajatnya: selesaikan berurutan dari KIRI ke KANAN.",
    problem: "25 - 9 + 4 = ?",
    correctStep: "1) 25 - 9 = 16 (kiri ke kanan)",
    correctResult: "2) 16 + 4 = 20",
    correctTag: "Setara: jangan kerjakan 9 + 4 dulu",
    wrongResult: "25 - (9 + 4) = 12",
    wrongTag: "Keliru mengelompokkan 9 + 4",
    example: "25 - 9 + 4 = 16 + 4 = 20",
    trap: "Bukan 25 - (9 + 4) = 12! Tanda minus hanya milik angka 9.",
    topW: 304,
    botW: 356,
    y: 188,
  },
];

function OrderOfOpsDiagram({ title }: { title: string }) {
  const [selectedRank, setSelectedRank] = useState<number>(3);
  const active = KABATAKU_TIERS.find((t) => t.rank === selectedRank) ?? KABATAKU_TIERS[2];
  const cx = 205;
  const h = 46;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Pilih tingkat prioritas KABATAKU"
          value={String(selectedRank)}
          onChange={(v) => setSelectedRank(Number(v))}
          options={KABATAKU_TIERS.map((t) => ({
            value: String(t.rank),
            label: `${t.rank}. ${t.label}`,
          }))}
        />
      </div>

      <svg
        viewBox="0 0 640 256"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        {/* Left vertical priority axis */}
        <line x1={22} y1={32} x2={22} y2={228} stroke={C.lineStrong} strokeWidth={2} />
        <polygon points="22,235 17,225 27,225" fill={C.mut} />
        <text
          x={14}
          y={134}
          fill={C.mut}
          fontSize={9.5}
          fontWeight={700}
          textAnchor="middle"
          transform="rotate(-90 14 134)"
          letterSpacing="0.08em"
        >
          PRIORITAS 1 KE 4
        </text>

        {/* Pyramid tiers */}
        {KABATAKU_TIERS.map((tier) => {
          const isActive = tier.rank === selectedRank;
          const x1 = cx - tier.topW / 2;
          const x2 = cx + tier.topW / 2;
          const x3 = cx + tier.botW / 2;
          const x4 = cx - tier.botW / 2;
          const pts = `${x1},${tier.y} ${x2},${tier.y} ${x3},${tier.y + h} ${x4},${tier.y + h}`;

          return (
            <g
              key={tier.id}
              role="button"
              tabIndex={0}
              aria-label={`Prioritas ${tier.rank}: ${tier.label}`}
              onClick={() => setSelectedRank(tier.rank)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedRank(tier.rank);
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <polygon
                points={pts}
                fill={isActive ? C.phase : C.ctrl}
                stroke={isActive ? C.phase : C.lineStrong}
                strokeWidth={isActive ? 2 : 1.2}
              />
              <circle
                cx={cx - tier.topW / 2 + 12}
                cy={tier.y + h / 2}
                r={10}
                fill={isActive ? C.card : C.phase}
                fillOpacity={isActive ? 0.95 : 0.2}
              />
              <text
                x={cx - tier.topW / 2 + 12}
                y={tier.y + h / 2 + 3.5}
                fill={isActive ? C.ink : C.phase}
                fontSize={11}
                fontWeight={800}
                textAnchor="middle"
                style={TABULAR_STYLE}
              >
                {tier.rank}
              </text>
              <text
                x={cx + 10}
                y={tier.y + 19}
                fill={isActive ? C.card : C.ink}
                fontSize={12}
                fontWeight={800}
                textAnchor="middle"
              >
                {tier.label}
              </text>
              <text
                x={cx + 10}
                y={tier.y + 36}
                fill={isActive ? C.card : C.sec}
                fillOpacity={isActive ? 0.88 : 1}
                fontSize={10.5}
                fontWeight={600}
                textAnchor="middle"
                style={TABULAR_STYLE}
              >
                {tier.symbols}
              </text>
            </g>
          );
        })}

        {/* Right Worked Example Panel */}
        <rect
          x={402}
          y={20}
          width={224}
          height={216}
          rx={14}
          fill={C.card}
          stroke={C.phaseBorder}
          strokeWidth={1.3}
        />
        <text x={418} y={42} fill={C.phase} fontSize={10.5} fontWeight={800} letterSpacing="0.06em">
          CONTOH PRIORITAS {active.rank}
        </text>
        <text
          x={418}
          y={66}
          fill={C.ink}
          fontSize={15.5}
          fontWeight={800}
          style={TABULAR_STYLE}
        >
          {active.problem}
        </text>

        {/* Correct path box */}
        <rect
          x={416}
          y={80}
          width={196}
          height={76}
          rx={10}
          fill="currentColor"
          fillOpacity={0.1}
          stroke="currentColor"
          strokeOpacity={0.45}
          strokeWidth={1.2}
          className="text-emerald-600 dark:text-emerald-400"
        />
        <text
          x={426}
          y={97}
          fontSize={10}
          fontWeight={800}
          className="fill-emerald-700 dark:fill-emerald-300"
        >
          BENAR (Prioritas {active.rank}: {active.label})
        </text>
        <text x={426} y={115} fill={C.sec} fontSize={10.5} fontWeight={600} style={TABULAR_STYLE}>
          {active.correctStep}
        </text>
        <text x={426} y={134} fill={C.ink} fontSize={12.5} fontWeight={800} style={TABULAR_STYLE}>
          {active.correctResult}
        </text>
        <text
          x={426}
          y={149}
          fontSize={9.5}
          fontWeight={700}
          className="fill-emerald-700 dark:fill-emerald-300"
        >
          {active.correctTag}
        </text>

        {/* Wrong trap box */}
        <rect
          x={416}
          y={166}
          width={196}
          height={58}
          rx={10}
          fill="currentColor"
          fillOpacity={0.1}
          stroke="currentColor"
          strokeOpacity={0.45}
          strokeWidth={1.2}
          className="text-rose-600 dark:text-rose-400"
        />
        <text
          x={426}
          y={183}
          fontSize={10}
          fontWeight={800}
          className="fill-rose-700 dark:fill-rose-300"
        >
          SALAH (Jebakan Umum)
        </text>
        <text x={426} y={201} fill={C.sec} fontSize={11} fontWeight={600} style={TABULAR_STYLE}>
          {active.wrongResult}
        </text>
        <text
          x={426}
          y={216}
          fontSize={9.5}
          fontWeight={700}
          className="fill-rose-700 dark:fill-rose-300"
        >
          {active.wrongTag}
        </text>
      </svg>

      <InsightBox badge={`Prioritas ${active.rank}: ${active.label}`}>
        {active.rule} Contoh: <strong className="text-[var(--text-primary)]">{active.example}</strong>.{" "}
        <span className="text-rose-700 dark:text-rose-300 font-semibold">{active.trap}</span>
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   2. FRACTION-DECIMAL-PERCENT EQUIVALENCE BAR
   ============================================================================ */
interface FractionItem {
  id: string;
  label: string;
  num: number;
  den: number;
  decimal: string;
  percent: string;
  tip: string;
}

const FRACTION_ITEMS: FractionItem[] = [
  {
    id: "1/2",
    label: "1/2",
    num: 1,
    den: 2,
    decimal: "0,50",
    percent: "50%",
    tip: "Patokan utama setengah bagian: membagi bilangan dengan 2.",
  },
  {
    id: "1/3",
    label: "1/3",
    num: 1,
    den: 3,
    decimal: "0,333...",
    percent: "33,3%",
    tip: "Nilai eksak 33 1/3%. Ubah 33,3% langsung menjadi pecahan 1/3 agar hitung lebih cepat.",
  },
  {
    id: "1/4",
    label: "1/4",
    num: 1,
    den: 4,
    decimal: "0,25",
    percent: "25%",
    tip: "Setengah dari 1/2: bagi dua dua kali untuk menghitung 25% secara mental.",
  },
  {
    id: "1/5",
    label: "1/5",
    num: 1,
    den: 5,
    decimal: "0,20",
    percent: "20%",
    tip: "Sangat sering muncul pada soal diskon dan kelipatan 5 (2/5 = 40%, 3/5 = 60%, 4/5 = 80%).",
  },
  {
    id: "1/8",
    label: "1/8",
    num: 1,
    den: 8,
    decimal: "0,125",
    percent: "12,5%",
    tip: "Setengah dari 1/4 (25% : 2). Menghafal 1/8 = 12,5% membuka semua kelipatan perdelapan.",
  },
  {
    id: "1/6",
    label: "1/6",
    num: 1,
    den: 6,
    decimal: "0,167...",
    percent: "16,7%",
    tip: "Setengah dari 1/3 (33,3% : 2 = 16,67%). Sangat membantu pada soal persentase berulang.",
  },
  {
    id: "3/8",
    label: "3/8",
    num: 3,
    den: 8,
    decimal: "0,375",
    percent: "37,5%",
    tip: "Tiga kali 1/8 (3 x 12,5% = 37,5%). Jika melihat 37,5% di soal TIU, ganti jadi 3/8!",
  },
];

function FractionBarDiagram({ title }: { title: string }) {
  const [selectedId, setSelectedId] = useState<string>("3/8");
  const active = FRACTION_ITEMS.find((f) => f.id === selectedId) ?? FRACTION_ITEMS[0];

  const barX = 76;
  const barW = 424;
  const ticks = [0, 25, 50, 75, 100];

  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Pilih pecahan ekuivalen">
        {FRACTION_ITEMS.map((item) => {
          const isActive = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedId(item.id)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-all cursor-pointer border ${
                isActive
                  ? "border-transparent shadow-sm"
                  : "bg-[var(--ctrl)] border-[var(--line)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
              style={
                isActive
                  ? { background: "var(--phase-grad, #27272a)", color: "#ffffff", ...TABULAR_STYLE }
                  : TABULAR_STYLE
              }
            >
              {item.label} ({item.percent})
            </button>
          );
        })}
      </div>

      <svg
        viewBox="0 0 640 288"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        {/* Top percentage ruler */}
        {ticks.map((pct) => {
          const tx = barX + (pct / 100) * barW;
          return (
            <g key={pct}>
              <line
                x1={tx}
                y1={22}
                x2={tx}
                y2={278}
                stroke={C.line}
                strokeWidth={1}
                strokeDasharray="3 3"
              />
              <text
                x={tx}
                y={15}
                fill={C.mut}
                fontSize={10}
                fontWeight={700}
                textAnchor="middle"
                style={TABULAR_STYLE}
              >
                {pct}%
              </text>
            </g>
          );
        })}

        {/* Focused Hero Bar */}
        <text
          x={14}
          y={45}
          fill={C.phase}
          fontSize={12}
          fontWeight={800}
          style={TABULAR_STYLE}
        >
          FOKUS
        </text>
        <text
          x={14}
          y={62}
          fill={C.ink}
          fontSize={16}
          fontWeight={800}
          style={TABULAR_STYLE}
        >
          {active.label}
        </text>

        <rect
          x={barX}
          y={28}
          width={barW}
          height={44}
          rx={8}
          fill={C.ctrl}
          stroke={C.lineStrong}
          strokeWidth={1.3}
        />

        {Array.from({ length: active.den }).map((_, idx) => {
          const segW = barW / active.den;
          const sx = barX + idx * segW;
          const filled = idx < active.num;
          return (
            <g key={idx}>
              <rect
                x={sx + 1}
                y={29}
                width={Math.max(1, segW - 2)}
                height={42}
                rx={idx === 0 || idx === active.den - 1 ? 6 : 2}
                fill={filled ? C.phase : "transparent"}
                fillOpacity={filled ? 0.92 : 0}
                stroke={C.card}
                strokeWidth={1.5}
              />
              <text
                x={sx + segW / 2}
                y={54}
                fill={filled ? C.card : C.mut}
                fontSize={active.den >= 8 ? 10 : 11}
                fontWeight={800}
                textAnchor="middle"
                style={TABULAR_STYLE}
              >
                1/{active.den}
              </text>
            </g>
          );
        })}

        {/* Right equivalence readout */}
        <rect
          x={512}
          y={28}
          width={116}
          height={44}
          rx={8}
          fill={C.card}
          stroke={C.phaseBorder}
          strokeWidth={1.3}
        />
        <text
          x={570}
          y={47}
          fill={C.phase}
          fontSize={13.5}
          fontWeight={800}
          textAnchor="middle"
          style={TABULAR_STYLE}
        >
          {active.percent}
        </text>
        <text
          x={570}
          y={63}
          fill={C.sec}
          fontSize={10.5}
          fontWeight={700}
          textAnchor="middle"
          style={TABULAR_STYLE}
        >
          desimal {active.decimal}
        </text>

        {/* All 7 clickable comparison rows */}
        <line x1={14} y1={86} x2={628} y2={86} stroke={C.line} strokeWidth={1} />
        {FRACTION_ITEMS.map((item, rowIdx) => {
          const ry = 98 + rowIdx * 26;
          const isRowActive = item.id === selectedId;
          const segW = barW / item.den;
          return (
            <g
              key={item.id}
              role="button"
              tabIndex={0}
              aria-label={`Pecahan ${item.label} sama dengan ${item.percent}`}
              onClick={() => setSelectedId(item.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedId(item.id);
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x={10}
                y={ry - 3}
                width={620}
                height={22}
                rx={6}
                fill={isRowActive ? C.phase : "transparent"}
                fillOpacity={isRowActive ? 0.14 : 0}
              />
              <text
                x={20}
                y={ry + 12}
                fill={isRowActive ? C.phase : C.ink}
                fontSize={11.5}
                fontWeight={isRowActive ? 800 : 700}
                style={TABULAR_STYLE}
              >
                {item.label}
              </text>

              <rect
                x={barX}
                y={ry + 1}
                width={barW}
                height={14}
                rx={4}
                fill={C.ctrl}
                stroke={isRowActive ? C.phase : C.line}
                strokeWidth={isRowActive ? 1.2 : 0.8}
              />
              {Array.from({ length: item.den }).map((_, cIdx) => {
                const filled = cIdx < item.num;
                return (
                  <rect
                    key={cIdx}
                    x={barX + cIdx * segW + 0.75}
                    y={ry + 1.75}
                    width={Math.max(1, segW - 1.5)}
                    height={12.5}
                    rx={2}
                    fill={filled ? C.phase : "transparent"}
                    fillOpacity={filled ? (isRowActive ? 0.95 : 0.55) : 0}
                    stroke={C.card}
                    strokeWidth={0.9}
                  />
                );
              })}

              <text
                x={514}
                y={ry + 12}
                fill={isRowActive ? C.ink : C.sec}
                fontSize={11}
                fontWeight={isRowActive ? 800 : 600}
                style={TABULAR_STYLE}
              >
                {item.percent} ({item.decimal})
              </text>
            </g>
          );
        })}
      </svg>

      <InsightBox badge={`${active.label} = ${active.decimal} = ${active.percent}`}>
        {active.tip}
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   3. PERCENT CHAIN (SUCCESSIVE DISCOUNT VS UP-DOWN PERCENT)
   ============================================================================ */
function PercentChainDiagram({ title }: { title: string }) {
  const uid = useId();
  const [mode, setMode] = useState<"discount" | "updown">("discount");

  const isDiscount = mode === "discount";
  const arrowOkId = `pc-ok-${uid}`;
  const arrowTrapId = `pc-trap-${uid}`;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Pilih mode rantai persentase"
          value={mode}
          onChange={setMode}
          options={[
            { value: "discount", label: "Diskon Bertingkat (20% + 10%)" },
            { value: "updown", label: "Naik-Turun Persen (+10%, -10%)" },
          ]}
        />
      </div>

      <svg
        viewBox="0 0 640 264"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        <defs>
          <marker id={arrowOkId} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={6} markerHeight={6} orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" className="fill-emerald-600 dark:fill-emerald-400" />
          </marker>
          <marker id={arrowTrapId} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={6} markerHeight={6} orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" className="fill-rose-600 dark:fill-rose-400" />
          </marker>
        </defs>

        {/* TOP TRACK: CORRECT STEP-BY-STEP CHAIN */}
        <rect
          x={14}
          y={12}
          width={612}
          height={130}
          rx={14}
          fill="currentColor"
          fillOpacity={0.07}
          stroke="currentColor"
          strokeOpacity={0.35}
          strokeWidth={1.2}
          className="text-emerald-600 dark:text-emerald-400"
        />
        <text
          x={28}
          y={33}
          fontSize={10.5}
          fontWeight={800}
          letterSpacing="0.06em"
          className="fill-emerald-700 dark:fill-emerald-300"
        >
          {isDiscount
            ? "CARA BENAR: HITUNG BERANTAI (BASIS BARU)"
            : "CARA BENAR: BASIS TURUN LEBIH BESAR DARI BASIS NAIK"}
        </text>

        {/* Node 1 */}
        <rect x={28} y={52} width={124} height={64} rx={12} fill={C.card} stroke={C.lineStrong} strokeWidth={1.3} />
        <text x={90} y={74} fill={C.mut} fontSize={10} fontWeight={700} textAnchor="middle">
          {isDiscount ? "Harga Awal" : "Nilai Awal"}
        </text>
        <text x={90} y={98} fill={C.ink} fontSize={15} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
          {isDiscount ? "Rp200.000" : "100% (100)"}
        </text>

        {/* Arrow 1 -> 2 */}
        <line
          x1={156}
          y1={84}
          x2={232}
          y2={84}
          strokeWidth={2.4}
          markerEnd={`url(#${arrowOkId})`}
          className="stroke-emerald-600 dark:stroke-emerald-400"
        />
        <rect x={164} y={54} width={62} height={22} rx={11} fill={C.card} stroke={C.phaseBorder} strokeWidth={1.2} />
        <text x={195} y={69} fill={C.phase} fontSize={11} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
          {isDiscount ? "-20%" : "+10%"}
        </text>
        <text x={195} y={102} fill={C.mut} fontSize={9.5} fontWeight={700} textAnchor="middle" style={TABULAR_STYLE}>
          {isDiscount ? "-Rp40.000" : "+10 poin"}
        </text>

        {/* Node 2 */}
        <rect x={240} y={52} width={126} height={64} rx={12} fill={C.card} stroke={C.phaseBorder} strokeWidth={1.4} />
        <text x={303} y={74} fill={C.mut} fontSize={10} fontWeight={700} textAnchor="middle">
          {isDiscount ? "Basis Tahap 2" : "Basis Tahap 2"}
        </text>
        <text x={303} y={98} fill={C.ink} fontSize={15} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
          {isDiscount ? "Rp160.000" : "110% (110)"}
        </text>

        {/* Arrow 2 -> 3 */}
        <line
          x1={370}
          y1={84}
          x2={448}
          y2={84}
          strokeWidth={2.4}
          markerEnd={`url(#${arrowOkId})`}
          className="stroke-emerald-600 dark:stroke-emerald-400"
        />
        <rect x={378} y={54} width={64} height={22} rx={11} fill={C.card} stroke={C.phaseBorder} strokeWidth={1.2} />
        <text x={410} y={69} fill={C.phase} fontSize={11} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
          -10%
        </text>
        <text x={410} y={102} fill={C.mut} fontSize={9.5} fontWeight={700} textAnchor="middle" style={TABULAR_STYLE}>
          {isDiscount ? "-Rp16.000" : "-11 poin"}
        </text>

        {/* Node 3 (Result) */}
        <rect
          x={456}
          y={46}
          width={156}
          height={76}
          rx={12}
          fill="currentColor"
          fillOpacity={0.14}
          stroke="currentColor"
          strokeWidth={1.8}
          className="text-emerald-600 dark:text-emerald-400"
        />
        <text
          x={534}
          y={66}
          fontSize={10}
          fontWeight={800}
          textAnchor="middle"
          className="fill-emerald-700 dark:fill-emerald-300"
        >
          {isDiscount ? "HARGA AKHIR BENAR" : "NILAI AKHIR BENAR"}
        </text>
        <text x={534} y={90} fill={C.ink} fontSize={16} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
          {isDiscount ? "Rp144.000" : "99% (99)"}
        </text>
        <text
          x={534}
          y={110}
          fontSize={10.5}
          fontWeight={800}
          textAnchor="middle"
          className="fill-emerald-700 dark:fill-emerald-300"
          style={TABULAR_STYLE}
        >
          {isDiscount ? "Total Diskon = 28%" : "Perubahan Bersih = -1%"}
        </text>

        {/* BOTTOM TRACK: COMMON TRAP */}
        <rect
          x={14}
          y={156}
          width={612}
          height={94}
          rx={14}
          fill="currentColor"
          fillOpacity={0.07}
          stroke="currentColor"
          strokeOpacity={0.4}
          strokeWidth={1.2}
          className="text-rose-600 dark:text-rose-400"
        />
        <text
          x={28}
          y={177}
          fontSize={10.5}
          fontWeight={800}
          letterSpacing="0.06em"
          className="fill-rose-700 dark:fill-rose-300"
        >
          JEBAKAN UMUM (SALAH!)
        </text>

        <rect x={28} y={188} width={124} height={48} rx={10} fill={C.card} stroke={C.line} strokeWidth={1.2} />
        <text x={90} y={217} fill={C.sec} fontSize={14} fontWeight={700} textAnchor="middle" style={TABULAR_STYLE}>
          {isDiscount ? "Rp200.000" : "100% (100)"}
        </text>

        <line
          x1={158}
          y1={212}
          x2={446}
          y2={212}
          strokeWidth={2}
          strokeDasharray="6 5"
          markerEnd={`url(#${arrowTrapId})`}
          className="stroke-rose-600 dark:stroke-rose-400"
        />
        <rect x={222} y={196} width={164} height={30} rx={15} fill={C.card} stroke="currentColor" strokeWidth={1.3} className="text-rose-600 dark:text-rose-400" />
        <text
          x={304}
          y={215}
          fontSize={11}
          fontWeight={800}
          textAnchor="middle"
          className="fill-rose-700 dark:fill-rose-300"
          style={TABULAR_STYLE}
        >
          {isDiscount ? "-30% langsung? (SALAH)" : "+10% - 10% = 0%? (SALAH)"}
        </text>

        <rect
          x={456}
          y={186}
          width={156}
          height={52}
          rx={10}
          fill="currentColor"
          fillOpacity={0.14}
          stroke="currentColor"
          strokeWidth={1.5}
          className="text-rose-600 dark:text-rose-400"
        />
        <text x={534} y={208} fill={C.ink} fontSize={14} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
          {isDiscount ? "Rp140.000" : "100% (100)"}
        </text>
        <text
          x={534}
          y={227}
          fontSize={10}
          fontWeight={800}
          textAnchor="middle"
          className="fill-rose-700 dark:fill-rose-300"
        >
          {isDiscount ? "X Meleset Rp4.000" : "X Mengabaikan basis 110"}
        </text>
      </svg>

      <InsightBox badge={isDiscount ? "Rumus Diskon Ganda" : "Rumus Naik-Turun Simetris"} tone="ok">
        {isDiscount
          ? "Diskon d1 lalu d2 setara faktor (1 - d1)(1 - d2): 0,80 x 0,90 = 0,72 (bayar 72%, diskon efektif 28%)."
          : "Naik p% lalu turun p% selalu berakhir lebih kecil dari awal sebesar (p^2 / 100)%: 1,10 x 0,90 = 0,99 (-1%)."}
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   4. EXPONENT RULES & ROOT APPROXIMATION RULER
   ============================================================================ */
interface ExpLaw {
  id: string;
  formula: string;
  title: string;
  example: string;
  note: string;
}

const EXP_LAWS: ExpLaw[] = [
  {
    id: "mul",
    formula: "a^m x a^n = a^(m+n)",
    title: "Perkalian Basis Sama",
    example: "2^3 x 2^2 = 2^5 = 32",
    note: "Jika basis sama dan dikali, pangkat cukup dijumlahkan.",
  },
  {
    id: "pow",
    formula: "(a^m)^n = a^(m x n)",
    title: "Pangkat Dipangkatkan",
    example: "(2^3)^2 = 2^6 = 64",
    note: "Tanda kurung berarti eksponen dikalikan, bukan ditambah.",
  },
  {
    id: "neg",
    formula: "a^(-n) = 1 / a^n",
    title: "Pangkat Negatif",
    example: "5^(-2) = 1 / 25 = 0,04",
    note: "Pangkat negatif membalik posisi ke penyebut (bukan bilangan negatif!).",
  },
  {
    id: "root",
    formula: "akar(a x b) = akar(a) x akar(b)",
    title: "Pecah Bentuk Akar",
    example: "akar(72) = akar(36 x 2) = 6 akar(2)",
    note: "Tarik keluar faktor kuadrat sempurna terbesar (4, 9, 16, 25, 36, 49).",
  },
];

interface RootPreset {
  id: string;
  n: number;
  lowRoot: number;
  lowSq: number;
  highRoot: number;
  highSq: number;
  approx: string;
  ratio: number;
}

const ROOT_PRESETS: RootPreset[] = [
  { id: "50", n: 50, lowRoot: 7, lowSq: 49, highRoot: 8, highSq: 64, approx: "7,07", ratio: 1 / 15 },
  { id: "30", n: 30, lowRoot: 5, lowSq: 25, highRoot: 6, highSq: 36, approx: "5,48", ratio: 5 / 11 },
  { id: "75", n: 75, lowRoot: 8, lowSq: 64, highRoot: 9, highSq: 81, approx: "8,66", ratio: 11 / 17 },
];

function ExponentRulesDiagram({ title }: { title: string }) {
  const [selectedLaw, setSelectedLaw] = useState<string>("mul");
  const [selectedRoot, setSelectedRoot] = useState<string>("50");

  const activeLaw = EXP_LAWS.find((l) => l.id === selectedLaw) ?? EXP_LAWS[0];
  const activeRoot = ROOT_PRESETS.find((r) => r.id === selectedRoot) ?? ROOT_PRESETS[0];

  const rulerLeft = 96;
  const rulerRight = 544;
  const rulerW = rulerRight - rulerLeft;
  const markerX = rulerLeft + activeRoot.ratio * rulerW;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Pilih contoh aproksimasi akar"
          value={selectedRoot}
          onChange={setSelectedRoot}
          options={ROOT_PRESETS.map((r) => ({
            value: r.id,
            label: `Uji akar(${r.n})`,
          }))}
        />
      </div>

      <svg
        viewBox="0 0 640 318"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        {/* Top Hub */}
        <rect x={218} y={10} width={204} height={32} rx={16} fill={C.phase} />
        <text x={320} y={30} fill={C.card} fontSize={11.5} fontWeight={800} textAnchor="middle">
          4 Hukum Inti Pangkat &amp; Akar
        </text>

        {/* Connector branches from Hub to 4 Law Blocks */}
        {[86, 242, 398, 554].map((bx, i) => (
          <path
            key={i}
            d={`M 320 42 L 320 56 L ${bx} 56 L ${bx} 72`}
            fill="none"
            stroke={EXP_LAWS[i].id === selectedLaw ? C.phase : C.lineStrong}
            strokeWidth={EXP_LAWS[i].id === selectedLaw ? 2 : 1.2}
          />
        ))}

        {/* 4 Law Blocks */}
        {EXP_LAWS.map((law, idx) => {
          const x = 14 + idx * 156;
          const isActive = law.id === selectedLaw;
          return (
            <g
              key={law.id}
              role="button"
              tabIndex={0}
              aria-label={`Hukum ${law.title}: ${law.formula}`}
              onClick={() => setSelectedLaw(law.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedLaw(law.id);
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x={x}
                y={72}
                width={144}
                height={84}
                rx={12}
                fill={isActive ? C.phase : C.card}
                fillOpacity={isActive ? 0.16 : 1}
                stroke={isActive ? C.phase : C.lineStrong}
                strokeWidth={isActive ? 2 : 1.1}
              />
              <text
                x={x + 72}
                y={92}
                fill={isActive ? C.phase : C.mut}
                fontSize={9.5}
                fontWeight={800}
                textAnchor="middle"
              >
                {law.title}
              </text>
              <text
                x={x + 72}
                y={116}
                fill={C.ink}
                fontSize={idx === 3 ? 9.5 : 11.5}
                fontWeight={800}
                textAnchor="middle"
                style={TABULAR_STYLE}
              >
                {law.formula}
              </text>
              <text
                x={x + 72}
                y={140}
                fill={C.sec}
                fontSize={9.5}
                fontWeight={600}
                textAnchor="middle"
                style={TABULAR_STYLE}
              >
                {law.example}
              </text>
            </g>
          );
        })}

        {/* Lower Section: Root Approximation Ruler */}
        <rect
          x={14}
          y={172}
          width={612}
          height={134}
          rx={14}
          fill={C.card}
          stroke={C.lineStrong}
          strokeWidth={1.2}
        />
        <text x={30} y={194} fill={C.phase} fontSize={10.5} fontWeight={800} letterSpacing="0.06em">
          PENGGARIS APROKSIMASI AKAR KUADRAT
        </text>
        <text
          x={610}
          y={194}
          fill={C.sec}
          fontSize={11}
          fontWeight={700}
          textAnchor="end"
          style={TABULAR_STYLE}
        >
          akar({activeRoot.n}) ~ {activeRoot.approx}
        </text>

        {/* Main ruler track */}
        <line x1={rulerLeft} y1={250} x2={rulerRight} y2={250} stroke={C.lineStrong} strokeWidth={4} strokeLinecap="round" />
        {/* Highlighted distance segment */}
        <line x1={rulerLeft} y1={250} x2={markerX} y2={250} stroke={C.phase} strokeWidth={5} strokeLinecap="round" />

        {/* Sub-ticks */}
        {Array.from({ length: 11 }).map((_, t) => {
          const tx = rulerLeft + (t / 10) * rulerW;
          const major = t === 0 || t === 5 || t === 10;
          return (
            <line
              key={t}
              x1={tx}
              y1={major ? 242 : 246}
              x2={tx}
              y2={major ? 258 : 254}
              stroke={major ? C.ink : C.mut}
              strokeWidth={major ? 1.8 : 1}
            />
          );
        })}

        {/* Left & Right anchor labels */}
        <text x={rulerLeft} y={276} fill={C.ink} fontSize={12.5} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
          akar({activeRoot.lowSq}) = {activeRoot.lowRoot}
        </text>
        <text x={rulerLeft + rulerW / 2} y={276} fill={C.mut} fontSize={10.5} fontWeight={700} textAnchor="middle" style={TABULAR_STYLE}>
          {activeRoot.lowRoot},5
        </text>
        <text x={rulerRight} y={276} fill={C.ink} fontSize={12.5} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
          akar({activeRoot.highSq}) = {activeRoot.highRoot}
        </text>

        {/* Marker Pin */}
        <circle cx={markerX} cy={250} r={7} fill={C.phase} stroke={C.card} strokeWidth={2.5} />
        <line x1={markerX} y1={232} x2={markerX} y2={243} stroke={C.phase} strokeWidth={2} />
        <rect
          x={Math.min(Math.max(markerX - 58, 28), 494)}
          y={204}
          width={116}
          height={28}
          rx={8}
          fill={C.phase}
        />
        <text
          x={Math.min(Math.max(markerX, 86), 552)}
          y={222}
          fill={C.card}
          fontSize={11.5}
          fontWeight={800}
          textAnchor="middle"
          style={TABULAR_STYLE}
        >
          akar({activeRoot.n}) ~ {activeRoot.approx}
        </text>

        {/* Distance note */}
        <text x={320} y={296} fill={C.sec} fontSize={10.5} fontWeight={600} textAnchor="middle" style={TABULAR_STYLE}>
          Jarak ke {activeRoot.lowSq} = +{activeRoot.n - activeRoot.lowSq} dari bentang {activeRoot.highSq - activeRoot.lowSq} (estimasi: {activeRoot.lowRoot} + {activeRoot.n - activeRoot.lowSq}/{activeRoot.highSq - activeRoot.lowSq})
        </text>
      </svg>

      <InsightBox badge={activeLaw.title}>
        <strong className="text-[var(--text-primary)]">{activeLaw.formula}</strong>: {activeLaw.note} Contoh: {activeLaw.example}.
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   5. RATIO SCALE (SENILAI VS BERBALIK NILAI)
   ============================================================================ */
function RatioScaleDiagram({ title }: { title: string }) {
  const [focus, setFocus] = useState<"both" | "senilai" | "berbalik">("both");

  const senilaiDim = focus === "berbalik";
  const berbalikDim = focus === "senilai";

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Pilih fokus perbandingan"
          value={focus}
          onChange={setFocus}
          options={[
            { value: "both", label: "Bandingkan Keduanya" },
            { value: "senilai", label: "Fokus Senilai" },
            { value: "berbalik", label: "Fokus Berbalik Nilai" },
          ]}
        />
      </div>

      <svg
        viewBox="0 0 640 278"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        {/* LEFT CARD: PERBANDINGAN SENILAI */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Fokus Perbandingan Senilai"
          onClick={() => setFocus(focus === "senilai" ? "both" : "senilai")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setFocus(focus === "senilai" ? "both" : "senilai");
            }
          }}
          opacity={senilaiDim ? 0.38 : 1}
          className="cursor-pointer focus:outline-none"
        >
          <rect
            x={14}
            y={12}
            width={298}
            height={254}
            rx={16}
            fill={C.card}
            stroke={!senilaiDim ? C.phaseBorder : C.line}
            strokeWidth={focus === "senilai" ? 2 : 1.3}
          />
          <rect
            x={26}
            y={24}
            width={274}
            height={30}
            rx={9}
            fill="currentColor"
            fillOpacity={0.13}
            className="text-emerald-600 dark:text-emerald-400"
          />
          <text
            x={163}
            y={43}
            fontSize={12}
            fontWeight={800}
            textAnchor="middle"
            className="fill-emerald-700 dark:fill-emerald-300"
          >
            PERBANDINGAN SENILAI (Searah)
          </text>

          {/* Column headers + UP/UP arrows */}
          <text x={82} y={78} fill={C.sec} fontSize={11} fontWeight={700} textAnchor="middle">
            Bensin (NAIK)
          </text>
          <text x={242} y={78} fill={C.sec} fontSize={11} fontWeight={700} textAnchor="middle">
            Jarak (NAIK)
          </text>

          {/* Two UP arrows */}
          <path d="M 38 158 L 38 96" strokeWidth={2.5} className="stroke-emerald-600 dark:stroke-emerald-400" />
          <polygon points="38,88 32,99 44,99" className="fill-emerald-600 dark:fill-emerald-400" />
          <path d="M 288 158 L 288 96" strokeWidth={2.5} className="stroke-emerald-600 dark:stroke-emerald-400" />
          <polygon points="288,88 282,99 294,99" className="fill-emerald-600 dark:fill-emerald-400" />

          {/* Value pills */}
          <rect x={54} y={92} width={66} height={30} rx={8} fill={C.ctrl} stroke={C.lineStrong} />
          <text x={87} y={111} fill={C.ink} fontSize={12.5} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>4 L</text>

          <rect x={206} y={92} width={68} height={30} rx={8} fill={C.ctrl} stroke={C.lineStrong} />
          <text x={240} y={111} fill={C.ink} fontSize={12.5} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>48 km</text>

          <rect x={54} y={142} width={66} height={30} rx={8} fill={C.ctrl} stroke={C.lineStrong} />
          <text x={87} y={161} fill={C.ink} fontSize={12.5} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>7 L</text>

          <rect x={206} y={142} width={68} height={30} rx={8} fill={C.phase} />
          <text x={240} y={161} fill={C.card} fontSize={12.5} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>84 km</text>

          {/* KALI SILANG crossing lines */}
          <line x1={124} y1={108} x2={202} y2={156} stroke={C.phase} strokeWidth={2.2} />
          <line x1={124} y1={156} x2={202} y2={108} stroke={C.phase} strokeWidth={2.2} strokeDasharray="4 3" />
          <circle cx={163} cy={132} r={12} fill={C.card} stroke={C.phase} strokeWidth={1.6} />
          <text x={163} y={136} fill={C.phase} fontSize={11} fontWeight={800} textAnchor="middle">X</text>

          {/* Formula footer */}
          <rect x={28} y={188} width={270} height={62} rx={10} fill={C.ctrl} stroke={C.line} />
          <text x={163} y={208} fill={C.phase} fontSize={11.5} fontWeight={800} textAnchor="middle">
            KALI SILANG: a1 / b1 = a2 / b2
          </text>
          <text x={163} y={227} fill={C.ink} fontSize={11.5} fontWeight={700} textAnchor="middle" style={TABULAR_STYLE}>
            4 x 84 = 7 x 48 = 336
          </text>
          <text x={163} y={243} fill={C.mut} fontSize={10} fontWeight={600} textAnchor="middle">
            Rasio tetap: 12 km per liter
          </text>
        </g>

        {/* RIGHT CARD: PERBANDINGAN BERBALIK NILAI */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Fokus Perbandingan Berbalik Nilai"
          onClick={() => setFocus(focus === "berbalik" ? "both" : "berbalik")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setFocus(focus === "berbalik" ? "both" : "berbalik");
            }
          }}
          opacity={berbalikDim ? 0.38 : 1}
          className="cursor-pointer focus:outline-none"
        >
          <rect
            x={328}
            y={12}
            width={298}
            height={254}
            rx={16}
            fill={C.card}
            stroke={!berbalikDim ? C.phaseBorder : C.line}
            strokeWidth={focus === "berbalik" ? 2 : 1.3}
          />
          <rect
            x={340}
            y={24}
            width={274}
            height={30}
            rx={9}
            fill="currentColor"
            fillOpacity={0.13}
            className="text-amber-600 dark:text-amber-400"
          />
          <text
            x={477}
            y={43}
            fontSize={12}
            fontWeight={800}
            textAnchor="middle"
            className="fill-amber-700 dark:fill-amber-300"
          >
            BERBALIK NILAI (Berlawanan)
          </text>

          <text x={398} y={78} fill={C.sec} fontSize={11} fontWeight={700} textAnchor="middle">
            Pekerja (NAIK)
          </text>
          <text x={556} y={78} fill={C.sec} fontSize={11} fontWeight={700} textAnchor="middle">
            Hari (TURUN)
          </text>

          {/* Left UP arrow, Right DOWN arrow */}
          <path d="M 352 158 L 352 96" strokeWidth={2.5} className="stroke-emerald-600 dark:stroke-emerald-400" />
          <polygon points="352,88 346,99 358,99" className="fill-emerald-600 dark:fill-emerald-400" />
          <path d="M 602 92 L 602 154" strokeWidth={2.5} className="stroke-amber-600 dark:stroke-amber-400" />
          <polygon points="602,162 596,151 608,151" className="fill-amber-600 dark:fill-amber-400" />

          {/* Value pills */}
          <rect x={368} y={92} width={68} height={30} rx={8} fill={C.ctrl} stroke={C.lineStrong} />
          <text x={402} y={111} fill={C.ink} fontSize={12} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>6 org</text>

          <rect x={518} y={92} width={70} height={30} rx={8} fill={C.ctrl} stroke={C.lineStrong} />
          <text x={553} y={111} fill={C.ink} fontSize={12} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>12 hari</text>

          <rect x={368} y={142} width={68} height={30} rx={8} fill={C.ctrl} stroke={C.lineStrong} />
          <text x={402} y={161} fill={C.ink} fontSize={12} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>9 org</text>

          <rect x={518} y={142} width={70} height={30} rx={8} fill={C.phase} />
          <text x={553} y={161} fill={C.card} fontSize={12} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>8 hari</text>

          {/* KALI SEJAJAR parallel lines */}
          <line x1={440} y1={107} x2={514} y2={107} strokeWidth={2.4} className="stroke-amber-600 dark:stroke-amber-400" />
          <line x1={440} y1={157} x2={514} y2={157} strokeWidth={2.4} className="stroke-amber-600 dark:stroke-amber-400" />
          <text x={477} y={102} fontSize={10} fontWeight={800} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300" style={TABULAR_STYLE}>
            x = 72
          </text>
          <text x={477} y={152} fontSize={10} fontWeight={800} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300" style={TABULAR_STYLE}>
            x = 72
          </text>

          {/* Formula footer */}
          <rect x={342} y={188} width={270} height={62} rx={10} fill={C.ctrl} stroke={C.line} />
          <text x={477} y={208} fontSize={11.5} fontWeight={800} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300">
            KALI SEJAJAR: a1 x b1 = a2 x b2
          </text>
          <text x={477} y={227} fill={C.ink} fontSize={11.5} fontWeight={700} textAnchor="middle" style={TABULAR_STYLE}>
            6 org x 12 hari = 9 org x 8 hari
          </text>
          <text x={477} y={243} fill={C.mut} fontSize={10} fontWeight={600} textAnchor="middle">
            Total beban kerja tetap: 72 orang-hari
          </text>
        </g>
      </svg>

      <InsightBox badge={focus === "senilai" ? "Senilai (Kali Silang)" : focus === "berbalik" ? "Berbalik Nilai (Kali Sejajar)" : "Uji Arah Perubahan"}>
        {focus === "senilai"
          ? "Bila besaran pertama naik dan besaran kedua ikut naik (bensin-jarak, harga-unit), pakai KALI SILANG."
          : focus === "berbalik"
            ? "Bila pekerja bertambah sehingga durasi turun (pekerja-hari, kecepatan-waktu, ternak-pakan), pakai KALI SEJAJAR."
            : "Tentukan arah panah dulu sebelum menghitung: panah SEARAH → Kali Silang; panah BERLAWANAN → Kali Sejajar."}
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   6. JKW TRIANGLE + VECTOR TRACK (BERPAPASAN VS MENYUSUL)
   ============================================================================ */
type JkwVar = "J" | "K" | "W";

const JKW_INFO: Record<JkwVar, { name: string; formula: string; desc: string; unit: string }> = {
  J: {
    name: "Jarak (J)",
    formula: "J = K x W",
    desc: "Tutup J di puncak → tersisa K dan W sejajar di bawah, artinya dikalikan.",
    unit: "Satuan umum: km atau meter",
  },
  K: {
    name: "Kecepatan (K)",
    formula: "K = J : W",
    desc: "Tutup K di kiri bawah → tersisa J di atas W, artinya J dibagi W.",
    unit: "Satuan umum: km/jam atau m/detik",
  },
  W: {
    name: "Waktu (W)",
    formula: "W = J : K",
    desc: "Tutup W di kanan bawah → tersisa J di atas K, artinya J dibagi K.",
    unit: "Satuan umum: jam, menit, atau detik",
  },
};

function JkwTriangleDiagram({ title }: { title: string }) {
  const uid = useId();
  const [selectedVar, setSelectedVar] = useState<JkwVar>("W");
  const [trackMode, setTrackMode] = useState<"papasan" | "susul">("papasan");

  const activeVar = JKW_INFO[selectedVar];
  const arrBlue = `jkw-b-${uid}`;
  const arrAmber = `jkw-a-${uid}`;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Pilih variabel yang dicari pada Segitiga JKW"
          value={selectedVar}
          onChange={setSelectedVar}
          options={[
            { value: "J", label: "Cari J (Jarak)" },
            { value: "K", label: "Cari K (Kecepatan)" },
            { value: "W", label: "Cari W (Waktu)" },
          ]}
        />
        <DiagramToggle
          ariaLabel="Pilih skenario lintasan"
          value={trackMode}
          onChange={setTrackMode}
          options={[
            { value: "papasan", label: "Berpapasan (v1 + v2)" },
            { value: "susul", label: "Menyusul (v2 - v1)" },
          ]}
        />
      </div>

      <svg
        viewBox="0 0 640 326"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        <defs>
          <marker id={arrBlue} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={6} markerHeight={6} orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" className="fill-sky-600 dark:fill-sky-400" />
          </marker>
          <marker id={arrAmber} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={6} markerHeight={6} orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" className="fill-amber-600 dark:fill-amber-400" />
          </marker>
        </defs>

        {/* TOP LEFT: JKW TRIANGLE */}
        {/* Region J (top triangle): apex (156,14), left (101,100), right (211,100) */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Pilih variabel J (Jarak)"
          onClick={() => setSelectedVar("J")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setSelectedVar("J");
            }
          }}
          className="cursor-pointer focus:outline-none"
        >
          <polygon
            points="156,14 101,100 211,100"
            fill={selectedVar === "J" ? C.phase : C.ctrl}
            stroke={selectedVar === "J" ? C.phase : C.lineStrong}
            strokeWidth={selectedVar === "J" ? 2.2 : 1.3}
          />
          <text
            x={156}
            y={72}
            fill={selectedVar === "J" ? C.card : C.ink}
            fontSize={24}
            fontWeight={800}
            textAnchor="middle"
          >
            J
          </text>
          <text
            x={156}
            y={90}
            fill={selectedVar === "J" ? C.card : C.mut}
            fontSize={9.5}
            fontWeight={700}
            textAnchor="middle"
          >
            Jarak
          </text>
        </g>

        {/* Region K (bottom-left): (101,100), (156,100), (156,176), (52,176) */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Pilih variabel K (Kecepatan)"
          onClick={() => setSelectedVar("K")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setSelectedVar("K");
            }
          }}
          className="cursor-pointer focus:outline-none"
        >
          <polygon
            points="101,100 156,100 156,176 52,176"
            fill={selectedVar === "K" ? C.phase : C.ctrl}
            stroke={selectedVar === "K" ? C.phase : C.lineStrong}
            strokeWidth={selectedVar === "K" ? 2.2 : 1.3}
          />
          <text
            x={116}
            y={144}
            fill={selectedVar === "K" ? C.card : C.ink}
            fontSize={22}
            fontWeight={800}
            textAnchor="middle"
          >
            K
          </text>
          <text
            x={116}
            y={162}
            fill={selectedVar === "K" ? C.card : C.mut}
            fontSize={9.5}
            fontWeight={700}
            textAnchor="middle"
          >
            Kecepatan
          </text>
        </g>

        {/* Region W (bottom-right): (156,100), (211,100), (260,176), (156,176) */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Pilih variabel W (Waktu)"
          onClick={() => setSelectedVar("W")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setSelectedVar("W");
            }
          }}
          className="cursor-pointer focus:outline-none"
        >
          <polygon
            points="156,100 211,100 260,176 156,176"
            fill={selectedVar === "W" ? C.phase : C.ctrl}
            stroke={selectedVar === "W" ? C.phase : C.lineStrong}
            strokeWidth={selectedVar === "W" ? 2.2 : 1.3}
          />
          <text
            x={196}
            y={144}
            fill={selectedVar === "W" ? C.card : C.ink}
            fontSize={22}
            fontWeight={800}
            textAnchor="middle"
          >
            W
          </text>
          <text
            x={196}
            y={162}
            fill={selectedVar === "W" ? C.card : C.mut}
            fontSize={9.5}
            fontWeight={700}
            textAnchor="middle"
          >
            Waktu
          </text>
        </g>

        {/* Operation badges on triangle dividers */}
        <circle cx={156} cy={100} r={10} fill={C.card} stroke={C.phase} strokeWidth={1.5} />
        <text x={156} y={104} fill={C.phase} fontSize={12} fontWeight={800} textAnchor="middle">:</text>
        <circle cx={156} cy={142} r={10} fill={C.card} stroke={C.phase} strokeWidth={1.5} />
        <text x={156} y={146} fill={C.phase} fontSize={11} fontWeight={800} textAnchor="middle">x</text>

        {/* TOP RIGHT: FORMULA READOUT CARD */}
        <rect x={294} y={20} width={332} height={154} rx={14} fill={C.card} stroke={C.phaseBorder} strokeWidth={1.3} />
        <text x={314} y={44} fill={C.phase} fontSize={10.5} fontWeight={800} letterSpacing="0.06em">
          VARIABEL DITUTUP: {activeVar.name.toUpperCase()}
        </text>
        <rect x={314} y={56} width={292} height={46} rx={10} fill={C.phase} fillOpacity={0.14} stroke={C.phaseBorder} />
        <text x={460} y={87} fill={C.ink} fontSize={23} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
          {activeVar.formula}
        </text>
        <text x={314} y={124} fill={C.sec} fontSize={11.2} fontWeight={600}>
          {selectedVar === "J"
            ? "K dan W berdampingan di bawah → dikalikan."
            : selectedVar === "K"
              ? "J berada tepat di atas W → J dibagi W."
              : "J berada tepat di atas K → J dibagi K."}
        </text>
        <text x={314} y={144} fill={C.mut} fontSize={10} fontWeight={600}>
          {activeVar.unit} (wajib seragam)
        </text>
        <text x={314} y={162} fill={C.mut} fontSize={9.5} fontWeight={700} style={TABULAR_STYLE}>
          15 mnt = 1/4 jam | 30 mnt = 1/2 jam | 45 mnt = 3/4 jam
        </text>

        {/* BOTTOM VECTOR TRACK DIAGRAM */}
        <rect x={14} y={192} width={612} height={122} rx={14} fill={C.card} stroke={C.lineStrong} strokeWidth={1.2} />
        <text x={30} y={214} fill={C.phase} fontSize={10.5} fontWeight={800} letterSpacing="0.06em">
          {trackMode === "papasan"
            ? "LINTASAN BERPAPASAN (ARAH SALING MENDEKAT: v1 + v2)"
            : "LINTASAN MENYUSUL (SEARAH DARI START BERBEDA: v2 - v1)"}
        </text>

        {/* Base road line */}
        <line x1={54} y1={262} x2={586} y2={262} stroke={C.lineStrong} strokeWidth={4} strokeLinecap="round" />

        {trackMode === "papasan" ? (
          <>
            {/* Kota A & Kota B nodes */}
            <circle cx={54} cy={262} r={7} className="fill-sky-600 dark:fill-sky-400" />
            <text x={54} y={282} fill={C.ink} fontSize={11} fontWeight={800} textAnchor="middle">Kota A</text>

            <circle cx={586} cy={262} r={7} className="fill-amber-600 dark:fill-amber-400" />
            <text x={586} y={282} fill={C.ink} fontSize={11} fontWeight={800} textAnchor="middle">Kota B</text>

            {/* Velocity vectors toward each other */}
            <line x1={68} y1={244} x2={212} y2={244} strokeWidth={3} markerEnd={`url(#${arrBlue})`} className="stroke-sky-600 dark:stroke-sky-400" />
            <text x={140} y={235} fontSize={11} fontWeight={800} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300" style={TABULAR_STYLE}>
              v1 = 50 km/jam
            </text>

            <line x1={572} y1={244} x2={346} y2={244} strokeWidth={3} markerEnd={`url(#${arrAmber})`} className="stroke-amber-600 dark:stroke-amber-400" />
            <text x={458} y={235} fontSize={11} fontWeight={800} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300" style={TABULAR_STYLE}>
              v2 = 70 km/jam
            </text>

            {/* Meeting point (100/240 = 41.67% across 532px -> x = 276) */}
            <line x1={276} y1={226} x2={276} y2={270} stroke={C.phase} strokeWidth={2} strokeDasharray="3 3" />
            <circle cx={276} cy={262} r={8} fill={C.phase} stroke={C.card} strokeWidth={2} />
            <text x={276} y={284} fill={C.phase} fontSize={10.5} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
              Temu (100 km dr A)
            </text>

            <text x={320} y={304} fill={C.sec} fontSize={11} fontWeight={700} textAnchor="middle" style={TABULAR_STYLE}>
              Jarak = 240 km  |  t = 240 / (50 + 70) = 240 / 120 = 2 jam
            </text>
          </>
        ) : (
          <>
            {/* Start B (x=54), Headstart A (x=214, +40 km), Catchup point (x=534, 120 km) */}
            <circle cx={54} cy={262} r={7} className="fill-amber-600 dark:fill-amber-400" />
            <text x={54} y={282} fill={C.ink} fontSize={10.5} fontWeight={800} textAnchor="middle">Start B (0 km)</text>

            <circle cx={214} cy={262} r={7} className="fill-sky-600 dark:fill-sky-400" />
            <text x={214} y={282} fill={C.ink} fontSize={10.5} fontWeight={800} textAnchor="middle">Posisi A (+40 km)</text>

            {/* Gap bracket 40 km */}
            <line x1={62} y1={262} x2={206} y2={262} stroke={C.phase} strokeWidth={5} />
            <text x={134} y={254} fill={C.phase} fontSize={10} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
              Selisih = 40 km
            </text>

            {/* Vectors both going right */}
            <line x1={68} y1={234} x2={288} y2={234} strokeWidth={3} markerEnd={`url(#${arrAmber})`} className="stroke-amber-600 dark:stroke-amber-400" />
            <text x={178} y={226} fontSize={10.5} fontWeight={800} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300" style={TABULAR_STYLE}>
              B menyusul: v2 = 60 km/jam
            </text>

            <line x1={226} y1={246} x2={380} y2={246} strokeWidth={2.6} markerEnd={`url(#${arrBlue})`} className="stroke-sky-600 dark:stroke-sky-400" />
            <text x={338} y={238} fontSize={10.5} fontWeight={800} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300" style={TABULAR_STYLE}>
              A di depan: v1 = 40 km/jam
            </text>

            {/* Catch-up point */}
            <circle cx={534} cy={262} r={8} fill={C.phase} stroke={C.card} strokeWidth={2} />
            <text x={534} y={282} fill={C.phase} fontSize={10.5} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
              Tersusul (120 km)
            </text>

            <text x={320} y={304} fill={C.sec} fontSize={11} fontWeight={700} textAnchor="middle" style={TABULAR_STYLE}>
              t_susul = Selisih Jarak / (v2 - v1) = 40 / (60 - 40) = 2 jam
            </text>
          </>
        )}
      </svg>

      <InsightBox badge={trackMode === "papasan" ? "Kunci Berpapasan" : "Kunci Menyusul"}>
        {trackMode === "papasan"
          ? "Saling mendekat mempercepat penutupan jarak → kecepatan DIJUMLAHKAN (v1 + v2). Jika jam berangkat beda, kurangi dulu jarak yang sudah ditempuh pihak pertama."
          : "Searah mengejar → kecepatan DIKURANGKAN (v_pengejar - v_dikejar). Pengejar hanya menutup selisih jarak sebesar selisih kecepatannya per jam."}
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   7. WORK RATE BAR (KERJA BERSAMA VS PIPA MASUK-KURAS)
   ============================================================================ */
function WorkRateBarDiagram({ title }: { title: string }) {
  const [mode, setMode] = useState<"coop" | "pipe">("coop");
  const isCoop = mode === "coop";

  const barX = 160;
  const barW = 360;
  const den = isCoop ? 6 : 12;
  const cellW = barW / den;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Pilih mode laju kerja"
          value={mode}
          onChange={setMode}
          options={[
            { value: "coop", label: "Kerja Bersama (1/A + 1/B)" },
            { value: "pipe", label: "Pipa Masuk - Kuras (1/A - 1/B)" },
          ]}
        />
      </div>

      <svg
        viewBox="0 0 640 278"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        <text x={barX} y={20} fill={C.mut} fontSize={10} fontWeight={700} style={TABULAR_STYLE}>
          0 tugas
        </text>
        <text x={barX + barW / 2} y={20} fill={C.mut} fontSize={10} fontWeight={700} textAnchor="middle" style={TABULAR_STYLE}>
          1/2 tugas
        </text>
        <text x={barX + barW} y={20} fill={C.mut} fontSize={10} fontWeight={700} textAnchor="end" style={TABULAR_STYLE}>
          1 tugas penuh ({den}/{den})
        </text>

        {/* Row 1: Pekerja A / Pipa Masuk */}
        <text x={16} y={48} fill={C.ink} fontSize={12} fontWeight={800}>
          {isCoop ? "Pekerja A (6 jam)" : "Pipa Masuk (4 jam)"}
        </text>
        <text x={16} y={63} fill={C.mut} fontSize={10} fontWeight={600} style={TABULAR_STYLE}>
          {isCoop ? "Laju = 1/6 per jam" : "Laju = +1/4 = +3/12"}
        </text>
        <rect x={barX} y={32} width={barW} height={34} rx={7} fill={C.ctrl} stroke={C.lineStrong} />
        {Array.from({ length: den }).map((_, i) => {
          const filled = i < (isCoop ? 1 : 3);
          return (
            <rect
              key={i}
              x={barX + i * cellW + 1}
              y={33}
              width={cellW - 2}
              height={32}
              rx={3}
              fill={filled ? "currentColor" : "transparent"}
              fillOpacity={filled ? 0.78 : 0}
              stroke={C.card}
              strokeWidth={1.2}
              className="text-sky-600 dark:text-sky-400"
            />
          );
        })}
        <text x={534} y={53} fontSize={12.5} fontWeight={800} className="fill-sky-700 dark:fill-sky-300" style={TABULAR_STYLE}>
          {isCoop ? "+ 1/6" : "+ 3/12"}
        </text>

        {/* Row 2: Pekerja B / Pipa Kuras */}
        <text x={16} y={100} fill={C.ink} fontSize={12} fontWeight={800}>
          {isCoop ? "Pekerja B (3 jam)" : "Pipa Kuras (6 jam)"}
        </text>
        <text x={16} y={115} fill={C.mut} fontSize={10} fontWeight={600} style={TABULAR_STYLE}>
          {isCoop ? "Laju = 1/3 = 2/6" : "Laju = -1/6 = -2/12"}
        </text>
        <rect x={barX} y={84} width={barW} height={34} rx={7} fill={C.ctrl} stroke={C.lineStrong} />
        {Array.from({ length: den }).map((_, i) => {
          const filled = isCoop ? i < 2 : i >= 1 && i < 3;
          return (
            <rect
              key={i}
              x={barX + i * cellW + 1}
              y={85}
              width={cellW - 2}
              height={32}
              rx={3}
              fill={filled ? "currentColor" : "transparent"}
              fillOpacity={filled ? 0.78 : 0}
              stroke={C.card}
              strokeWidth={1.2}
              className={isCoop ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}
            />
          );
        })}
        <text
          x={534}
          y={105}
          fontSize={12.5}
          fontWeight={800}
          className={isCoop ? "fill-emerald-700 dark:fill-emerald-300" : "fill-rose-700 dark:fill-rose-300"}
          style={TABULAR_STYLE}
        >
          {isCoop ? "+ 2/6" : "- 2/12"}
        </text>

        {/* Divider line */}
        <line x1={16} y1={134} x2={624} y2={134} stroke={C.lineStrong} strokeWidth={1.2} />

        {/* Row 3: Combined Output per 1 Hour */}
        <text x={16} y={162} fill={C.phase} fontSize={12} fontWeight={800}>
          {isCoop ? "Gabungan (1 Jam)" : "Laju Bersih (1 Jam)"}
        </text>
        <text x={16} y={177} fill={C.sec} fontSize={10} fontWeight={700} style={TABULAR_STYLE}>
          {isCoop ? "1/6 + 2/6 = 3/6 = 1/2" : "3/12 - 2/12 = 1/12"}
        </text>
        <rect x={barX} y={146} width={barW} height={38} rx={8} fill={C.ctrl} stroke={C.phase} strokeWidth={1.6} />
        {Array.from({ length: den }).map((_, i) => {
          const isPartA = isCoop ? i === 0 : i === 0;
          const isPartB = isCoop ? i === 1 || i === 2 : false;
          const isCancelled = !isCoop && (i === 1 || i === 2);
          return (
            <g key={i}>
              <rect
                x={barX + i * cellW + 1}
                y={147}
                width={cellW - 2}
                height={36}
                rx={3}
                fill={isPartA ? "currentColor" : isPartB ? "currentColor" : "transparent"}
                fillOpacity={isPartA || isPartB ? 0.85 : 0}
                stroke={C.card}
                strokeWidth={1.2}
                className={
                  isPartA
                    ? "text-sky-600 dark:text-sky-400"
                    : "text-emerald-600 dark:text-emerald-400"
                }
              />
              {isCancelled && (
                <line
                  x1={barX + i * cellW + 4}
                  y1={152}
                  x2={barX + (i + 1) * cellW - 4}
                  y2={178}
                  strokeWidth={2}
                  className="stroke-rose-600 dark:stroke-rose-400"
                />
              )}
            </g>
          );
        })}
        <text x={534} y={170} fill={C.phase} fontSize={13.5} fontWeight={800} style={TABULAR_STYLE}>
          {isCoop ? "= 1/2 /jam" : "= 1/12 /jam"}
        </text>

        {/* Bottom Verdict vs Trap Cards */}
        <rect
          x={16}
          y={202}
          width={296}
          height={64}
          rx={12}
          fill="currentColor"
          fillOpacity={0.11}
          stroke="currentColor"
          strokeOpacity={0.45}
          strokeWidth={1.4}
          className="text-emerald-600 dark:text-emerald-400"
        />
        <text x={32} y={222} fontSize={10.5} fontWeight={800} className="fill-emerald-700 dark:fill-emerald-300">
          WAKTU SELESAI BENAR (BALIK PECAHAN)
        </text>
        <text x={32} y={244} fill={C.ink} fontSize={15} fontWeight={800} style={TABULAR_STYLE}>
          {isCoop ? "T = 1 : (1/2) = 2 jam" : "T = 1 : (1/12) = 12 jam"}
        </text>
        <text x={32} y={259} fill={C.sec} fontSize={10} fontWeight={600}>
          {isCoop ? "Cepat: (6 x 3) / (6 + 3) = 18 / 9 = 2 jam" : "Cepat: (4 x 6) / (6 - 4) = 24 / 2 = 12 jam"}
        </text>

        <rect
          x={328}
          y={202}
          width={296}
          height={64}
          rx={12}
          fill="currentColor"
          fillOpacity={0.1}
          stroke="currentColor"
          strokeOpacity={0.45}
          strokeWidth={1.4}
          className="text-rose-600 dark:text-rose-400"
        />
        <text x={344} y={222} fontSize={10.5} fontWeight={800} className="fill-rose-700 dark:fill-rose-300">
          JEBAKAN SALAH (JANGAN DILAKUKAN!)
        </text>
        <text x={344} y={244} fill={C.ink} fontSize={14} fontWeight={800} style={TABULAR_STYLE}>
          {isCoop ? "Rata-rata (6 + 3)/2 = 4,5 jam" : "Selisih langsung 6 - 4 = 2 jam"}
        </text>
        <text x={344} y={259} fill={C.sec} fontSize={9.5} fontWeight={600}>
          {isCoop
            ? "Pasti lebih cepat dari pekerja tercepat (3 jam)!"
            : "Pipa kuras memperlambat pengisian tangki!"}
        </text>
      </svg>

      <InsightBox badge={isCoop ? "Prinsip Laju Kerja" : "Prinsip Debit Bersih"} tone="ok">
        {isCoop
          ? "Selalu jumlahkan LAJU per jam (1/A + 1/B), bukan waktunya! Lalu balik hasil pecahan untuk memperoleh waktu total."
          : "Jika ada keran/pipa penguras, kurangkan laju masuk dengan laju keluar (1/A - 1/B). Tangki hanya bisa penuh jika laju masuk > laju keluar."}
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   8. WEIGHTED MEAN SEESAW (JUNGKAT-JUNGKIT RATA-RATA GABUNGAN)
   ============================================================================ */
interface SeesawPreset {
  id: string;
  label: string;
  mean: number;
  dA: string;
  dB: string;
  nA: number;
  nB: number;
  ratioLabel: string;
}

const SEESAW_PRESETS: SeesawPreset[] = [
  { id: "75", label: "Gabungan = 75", mean: 75, dA: "5", dB: "10", nA: 2, nB: 1, ratioLabel: "10 : 5 = 2 : 1" },
  { id: "77.5", label: "Gabungan = 77,5", mean: 77.5, dA: "7,5", dB: "7,5", nA: 1, nB: 1, ratioLabel: "7,5 : 7,5 = 1 : 1" },
  { id: "80", label: "Gabungan = 80", mean: 80, dA: "10", dB: "5", nA: 1, nB: 2, ratioLabel: "5 : 10 = 1 : 2" },
];

function WeightedMeanDiagram({ title }: { title: string }) {
  const [presetId, setPresetId] = useState<string>("75");
  const p = SEESAW_PRESETS.find((s) => s.id === presetId) ?? SEESAW_PRESETS[0];

  const leftX = 96;
  const rightX = 544;
  const beamY = 148;
  const fulcrumX = leftX + ((p.mean - 70) / 15) * (rightX - leftX);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Pilih posisi rata-rata gabungan"
          value={presetId}
          onChange={setPresetId}
          options={SEESAW_PRESETS.map((s) => ({ value: s.id, label: s.label }))}
        />
      </div>

      <svg
        viewBox="0 0 640 266"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        {/* Distance brackets above beam */}
        <line x1={leftX} y1={52} x2={fulcrumX - 4} y2={52} strokeWidth={2} className="stroke-sky-600 dark:stroke-sky-400" />
        <line x1={leftX} y1={46} x2={leftX} y2={58} strokeWidth={2} className="stroke-sky-600 dark:stroke-sky-400" />
        <line x1={fulcrumX - 4} y1={46} x2={fulcrumX - 4} y2={58} strokeWidth={2} className="stroke-sky-600 dark:stroke-sky-400" />
        <rect
          x={(leftX + fulcrumX) / 2 - 54}
          y={22}
          width={108}
          height={24}
          rx={8}
          fill={C.card}
          stroke="currentColor"
          strokeWidth={1.3}
          className="text-sky-600 dark:text-sky-400"
        />
        <text
          x={(leftX + fulcrumX) / 2}
          y={38}
          fontSize={10.5}
          fontWeight={800}
          textAnchor="middle"
          className="fill-sky-700 dark:fill-sky-300"
          style={TABULAR_STYLE}
        >
          Lengan A = {p.dA}
        </text>

        <line x1={fulcrumX + 4} y1={52} x2={rightX} y2={52} strokeWidth={2} className="stroke-amber-600 dark:stroke-amber-400" />
        <line x1={fulcrumX + 4} y1={46} x2={fulcrumX + 4} y2={58} strokeWidth={2} className="stroke-amber-600 dark:stroke-amber-400" />
        <line x1={rightX} y1={46} x2={rightX} y2={58} strokeWidth={2} className="stroke-amber-600 dark:stroke-amber-400" />
        <rect
          x={(fulcrumX + rightX) / 2 - 54}
          y={22}
          width={108}
          height={24}
          rx={8}
          fill={C.card}
          stroke="currentColor"
          strokeWidth={1.3}
          className="text-amber-600 dark:text-amber-400"
        />
        <text
          x={(fulcrumX + rightX) / 2}
          y={38}
          fontSize={10.5}
          fontWeight={800}
          textAnchor="middle"
          className="fill-amber-700 dark:fill-amber-300"
          style={TABULAR_STYLE}
        >
          Lengan B = {p.dB}
        </text>

        {/* Stacked proportional weight boxes on Left (Group A) */}
        {Array.from({ length: p.nA }).map((_, i) => (
          <g key={`a-${i}`}>
            <rect
              x={leftX - 36}
              y={beamY - 34 - i * 32}
              width={72}
              height={28}
              rx={7}
              fill="currentColor"
              fillOpacity={0.2}
              stroke="currentColor"
              strokeWidth={1.6}
              className="text-sky-600 dark:text-sky-400"
            />
            <text
              x={leftX}
              y={beamY - 16 - i * 32}
              fill={C.ink}
              fontSize={11}
              fontWeight={800}
              textAnchor="middle"
            >
              Kel. A
            </text>
          </g>
        ))}

        {/* Stacked proportional weight boxes on Right (Group B) */}
        {Array.from({ length: p.nB }).map((_, i) => (
          <g key={`b-${i}`}>
            <rect
              x={rightX - 36}
              y={beamY - 34 - i * 32}
              width={72}
              height={28}
              rx={7}
              fill="currentColor"
              fillOpacity={0.2}
              stroke="currentColor"
              strokeWidth={1.6}
              className="text-amber-600 dark:text-amber-400"
            />
            <text
              x={rightX}
              y={beamY - 16 - i * 32}
              fill={C.ink}
              fontSize={11}
              fontWeight={800}
              textAnchor="middle"
            >
              Kel. B
            </text>
          </g>
        ))}

        {/* Seesaw beam */}
        <rect x={leftX - 36} y={beamY} width={rightX - leftX + 72} height={10} rx={5} fill={C.phase} />

        {/* Group A & B average markers underneath ends */}
        <text x={leftX} y={beamY + 30} fill={C.ink} fontSize={13.5} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
          Rata A = 70
        </text>
        <text x={leftX} y={beamY + 46} fill={C.mut} fontSize={10.5} fontWeight={700} textAnchor="middle" style={TABULAR_STYLE}>
          Proporsi nA = {p.nA} bag.
        </text>

        <text x={rightX} y={beamY + 30} fill={C.ink} fontSize={13.5} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
          Rata B = 85
        </text>
        <text x={rightX} y={beamY + 46} fill={C.mut} fontSize={10.5} fontWeight={700} textAnchor="middle" style={TABULAR_STYLE}>
          Proporsi nB = {p.nB} bag.
        </text>

        {/* Fulcrum Triangle */}
        <polygon
          points={`${fulcrumX},${beamY + 10} ${fulcrumX - 20},${beamY + 44} ${fulcrumX + 20},${beamY + 44}`}
          fill={C.phase}
          fillOpacity={0.22}
          stroke={C.phase}
          strokeWidth={2}
        />
        <line x1={fulcrumX} y1={58} x2={fulcrumX} y2={beamY} stroke={C.phase} strokeWidth={1.5} strokeDasharray="4 3" />
        <text x={fulcrumX} y={beamY + 62} fill={C.phase} fontSize={12.5} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
          Tumpu = {String(p.mean).replace(".", ",")}
        </text>

        {/* Bottom Inverse Ratio Proof Banner */}
        <rect x={54} y={222} width={532} height={34} rx={10} fill={C.ctrl} stroke={C.phaseBorder} strokeWidth={1.2} />
        <text x={320} y={243} fill={C.ink} fontSize={12} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
          Rasio Terbalik Lengan:  nA : nB  =  Lengan B : Lengan A  =  {p.ratioLabel}
        </text>
      </svg>

      <InsightBox badge="Hukum Jungkat-Jungkit">
        Kelompok yang jumlah anggotanya lebih besar selalu menarik titik tumpu lebih dekat ke arahnya (lengan lebih pendek). Jadi{" "}
        <strong className="text-[var(--text-primary)]">nA : nB = |85 - {String(p.mean).replace(".", ",")}| : |{String(p.mean).replace(".", ",")} - 70| = {p.ratioLabel}</strong>.
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   9. BALANCE SCALE (TIMBANGAN PERSAMAAN ALJABAR 2x + 4 = 10)
   ============================================================================ */
interface BalanceStep {
  id: string;
  label: string;
  equation: string;
  note: string;
}

const BALANCE_STEPS: BalanceStep[] = [
  {
    id: "0",
    label: "1. Awal",
    equation: "2x + 4 = 10",
    note: "Ruas kiri berisi 2 kotak x dan 4 satuan; ruas kanan berisi 10 satuan. Timbangan seimbang sempurna.",
  },
  {
    id: "1",
    label: "2. Kurangi 4",
    equation: "2x + 4 - 4 = 10 - 4  →  2x = 6",
    note: "Ambil 4 beban satuan dari KEDUA piringan sekaligus agar neraca tetap horizontal.",
  },
  {
    id: "2",
    label: "3. Bagi 2",
    equation: "2x / 2 = 6 / 2",
    note: "Bagi isi kedua piringan menjadi 2 kelompok sama rata: setiap 1 kotak x berpasangan dengan 3 satuan.",
  },
  {
    id: "3",
    label: "4. x = 3",
    equation: "x = 3  (Uji: 2(3) + 4 = 10)",
    note: "Nilai x berhasil diisolasi tanpa menebak. Substitusi balik 2(3) + 4 = 10 memastikan hasil 100% akurat.",
  },
];

function BalanceScaleDiagram({ title }: { title: string }) {
  const [step, setStep] = useState<number>(0);
  const current = BALANCE_STEPS[step] ?? BALANCE_STEPS[0];

  const leftPanCx = 176;
  const rightPanCx = 464;
  const panY = 188;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Langkah penyelesaian timbangan aljabar"
          value={String(step)}
          onChange={(v) => setStep(Number(v))}
          options={BALANCE_STEPS.map((s) => ({ value: s.id, label: s.label }))}
        />
      </div>

      <svg
        viewBox="0 0 640 272"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        {/* Top Equation Ribbon */}
        <rect x={110} y={10} width={420} height={36} rx={12} fill={C.card} stroke={C.phaseBorder} strokeWidth={1.4} />
        <text x={320} y={33} fill={C.ink} fontSize={14.5} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
          {current.equation}
        </text>

        {/* Scale Stand & Pivot */}
        <rect x={256} y={248} width={128} height={14} rx={7} fill={C.ctrl} stroke={C.lineStrong} />
        <rect x={312} y={120} width={16} height={128} rx={6} fill={C.ctrl} stroke={C.lineStrong} />

        {/* Horizontal Balance Beam (strictly level) */}
        <rect x={116} y={114} width={408} height={10} rx={5} fill={C.phase} />
        <circle cx={320} cy={119} r={16} fill={C.card} stroke={C.phase} strokeWidth={2.4} />
        <text x={320} y={125} fill={C.phase} fontSize={17} fontWeight={800} textAnchor="middle">=</text>

        {/* Pan Strings */}
        <line x1={leftPanCx} y1={124} x2={leftPanCx - 72} y2={panY} stroke={C.lineStrong} strokeWidth={1.5} />
        <line x1={leftPanCx} y1={124} x2={leftPanCx + 72} y2={panY} stroke={C.lineStrong} strokeWidth={1.5} />
        <line x1={rightPanCx} y1={124} x2={rightPanCx - 72} y2={panY} stroke={C.lineStrong} strokeWidth={1.5} />
        <line x1={rightPanCx} y1={124} x2={rightPanCx + 72} y2={panY} stroke={C.lineStrong} strokeWidth={1.5} />

        {/* Pans */}
        <path d={`M ${leftPanCx - 96} ${panY} Q ${leftPanCx} ${panY + 22} ${leftPanCx + 96} ${panY} Z`} fill={C.ctrl} stroke={C.lineStrong} strokeWidth={1.5} />
        <path d={`M ${rightPanCx - 96} ${panY} Q ${rightPanCx} ${panY + 22} ${rightPanCx + 96} ${panY} Z`} fill={C.ctrl} stroke={C.lineStrong} strokeWidth={1.5} />

        {/* LEFT PAN ITEMS */}
        {step === 3 ? (
          <g>
            <rect x={leftPanCx - 24} y={panY - 46} width={48} height={44} rx={10} fill={C.phase} />
            <text x={leftPanCx} y={panY - 18} fill={C.card} fontSize={18} fontWeight={800} textAnchor="middle">x</text>
          </g>
        ) : (
          <g>
            {/* 2 x-boxes */}
            {[0, 1].map((i) => {
              const bx = step === 0 || step === 1 ? leftPanCx - 80 + i * 44 : leftPanCx - 54 + i * 64;
              return (
                <g key={i}>
                  <rect x={bx} y={panY - 40} width={38} height={38} rx={8} fill={C.phase} />
                  <text x={bx + 19} y={panY - 16} fill={C.card} fontSize={16} fontWeight={800} textAnchor="middle">x</text>
                </g>
              );
            })}
            {/* Split divider on step 2 */}
            {step === 2 && (
              <line x1={leftPanCx} y1={panY - 54} x2={leftPanCx} y2={panY - 2} stroke={C.phase} strokeWidth={2} strokeDasharray="4 3" />
            )}
            {/* 4 unit weights on steps 0 & 1 */}
            {(step === 0 || step === 1) &&
              [0, 1, 2, 3].map((i) => {
                const col = i % 2;
                const row = Math.floor(i / 2);
                const ux = leftPanCx + 20 + col * 26;
                const uy = panY - 24 - row * 24;
                const removed = step === 1;
                return (
                  <g key={i} opacity={removed ? 0.32 : 1}>
                    <rect
                      x={ux}
                      y={uy}
                      width={22}
                      height={20}
                      rx={5}
                      fill={C.card}
                      stroke={removed ? "currentColor" : C.lineStrong}
                      strokeWidth={1.3}
                      className={removed ? "text-rose-600 dark:text-rose-400" : ""}
                    />
                    <text x={ux + 11} y={uy + 14} fill={C.ink} fontSize={11} fontWeight={800} textAnchor="middle">1</text>
                    {removed && (
                      <line x1={ux + 2} y1={uy + 2} x2={ux + 20} y2={uy + 18} strokeWidth={2} className="stroke-rose-600 dark:stroke-rose-400" />
                    )}
                  </g>
                );
              })}
          </g>
        )}

        {/* RIGHT PAN ITEMS */}
        {step === 3 ? (
          <g>
            {[0, 1, 2].map((i) => {
              const ux = rightPanCx - 44 + i * 32;
              return (
                <g key={i}>
                  <rect x={ux} y={panY - 30} width={26} height={26} rx={6} fill="currentColor" fillOpacity={0.18} stroke="currentColor" strokeWidth={1.5} className="text-emerald-600 dark:text-emerald-400" />
                  <text x={ux + 13} y={panY - 12} fill={C.ink} fontSize={12.5} fontWeight={800} textAnchor="middle">1</text>
                </g>
              );
            })}
          </g>
        ) : step === 2 ? (
          <g>
            {/* 6 units split into 3 + 3 */}
            {[0, 1, 2].map((i) => {
              const ux = rightPanCx - 82 + i * 24;
              return (
                <g key={`l-${i}`}>
                  <rect x={ux} y={panY - 28} width={20} height={24} rx={5} fill={C.card} stroke={C.phase} strokeWidth={1.4} />
                  <text x={ux + 10} y={panY - 12} fill={C.ink} fontSize={11} fontWeight={800} textAnchor="middle">1</text>
                </g>
              );
            })}
            <line x1={rightPanCx} y1={panY - 54} x2={rightPanCx} y2={panY - 2} stroke={C.phase} strokeWidth={2} strokeDasharray="4 3" />
            {[0, 1, 2].map((i) => {
              const ux = rightPanCx + 14 + i * 24;
              return (
                <g key={`r-${i}`}>
                  <rect x={ux} y={panY - 28} width={20} height={24} rx={5} fill={C.card} stroke={C.phase} strokeWidth={1.4} />
                  <text x={ux + 10} y={panY - 12} fill={C.ink} fontSize={11} fontWeight={800} textAnchor="middle">1</text>
                </g>
              );
            })}
          </g>
        ) : (
          <g>
            {/* 10 unit weights in 2 rows of 5; last 4 crossed out on step 1 */}
            {Array.from({ length: 10 }).map((_, i) => {
              const col = i % 5;
              const row = Math.floor(i / 5);
              const ux = rightPanCx - 66 + col * 27;
              const uy = panY - 24 - row * 24;
              const removed = step === 1 && i >= 6;
              return (
                <g key={i} opacity={removed ? 0.32 : 1}>
                  <rect
                    x={ux}
                    y={uy}
                    width={23}
                    height={20}
                    rx={5}
                    fill={C.card}
                    stroke={removed ? "currentColor" : C.lineStrong}
                    strokeWidth={1.3}
                    className={removed ? "text-rose-600 dark:text-rose-400" : ""}
                  />
                  <text x={ux + 11.5} y={uy + 14} fill={C.ink} fontSize={11} fontWeight={800} textAnchor="middle">1</text>
                  {removed && (
                    <line x1={ux + 2} y1={uy + 2} x2={ux + 21} y2={uy + 18} strokeWidth={2} className="stroke-rose-600 dark:stroke-rose-400" />
                  )}
                </g>
              );
            })}
          </g>
        )}

        {/* Pan Labels */}
        <text x={leftPanCx} y={228} fill={C.sec} fontSize={11.5} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
          Ruas Kiri: {step === 0 ? "2x + 4" : step === 1 ? "2x" : step === 2 ? "2x / 2" : "x"}
        </text>
        <text x={rightPanCx} y={228} fill={C.sec} fontSize={11.5} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
          Ruas Kanan: {step === 0 ? "10" : step === 1 ? "6" : step === 2 ? "6 / 2" : "3"}
        </text>
      </svg>

      <InsightBox badge={current.label} tone={step === 3 ? "ok" : "phase"}>
        {current.note}
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   10. NUMBER SERIES (1-LARIK BERTINGKAT VS 2-LARIK SELANG-SELING)
   ============================================================================ */
function NumberSeriesDiagram({ title }: { title: string }) {
  const uid = useId();
  const [mode, setMode] = useState<"tiered" | "interleaved">("tiered");

  const arrPhase = `ns-p-${uid}`;
  const arrSky = `ns-s-${uid}`;

  const tieredNodes = [2, 5, 10, 17, 26, 37];
  const tieredDiffs = ["+3", "+5", "+7", "+9", "+11"];

  const interNodes = [4, 20, 7, 18, 10, 16, 13];

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Pilih pola deret angka"
          value={mode}
          onChange={setMode}
          options={[
            { value: "tiered", label: "1-Larik Bertingkat" },
            { value: "interleaved", label: "2-Larik Selang-Seling" },
          ]}
        />
      </div>

      <svg
        viewBox="0 0 640 250"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        <defs>
          <marker id={arrPhase} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={5.5} markerHeight={5.5} orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" fill={C.phase} />
          </marker>
          <marker id={arrSky} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={5.5} markerHeight={5.5} orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" className="fill-sky-600 dark:fill-sky-400" />
          </marker>
        </defs>

        {mode === "tiered" ? (
          <>
            <text x={24} y={24} fill={C.phase} fontSize={10.5} fontWeight={800} letterSpacing="0.06em">
              POLA 1-LARIK BERTINGKAT (SELISIH NAIK KONSTAN +2)
            </text>

            {/* Level 2 arcs (+2) between level 1 midpoints */}
            {[0, 1, 2, 3].map((i) => {
              const x1 = 115 + i * 102;
              const x2 = x1 + 102;
              const mx = (x1 + x2) / 2;
              return (
                <g key={`l2-${i}`}>
                  <path
                    d={`M ${x1} 78 Q ${mx} 24 ${x2 - 4} 78`}
                    fill="none"
                    strokeWidth={1.8}
                    strokeDasharray={i === 3 ? "4 3" : undefined}
                    markerEnd={`url(#${arrSky})`}
                    className="stroke-sky-600 dark:stroke-sky-400"
                  />
                  <rect x={mx - 18} y={41} width={36} height={20} rx={10} fill={C.card} stroke="currentColor" strokeWidth={1.2} className="text-sky-600 dark:text-sky-400" />
                  <text x={mx} y={55} fontSize={10.5} fontWeight={800} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300" style={TABULAR_STYLE}>
                    +2
                  </text>
                </g>
              );
            })}

            {/* Level 1 arcs (+3, +5, +7, +9, +11) */}
            {tieredDiffs.map((diff, i) => {
              const x1 = 64 + i * 102;
              const x2 = x1 + 102;
              const mx = (x1 + x2) / 2;
              const isPred = i === 4;
              return (
                <g key={`l1-${i}`}>
                  <path
                    d={`M ${x1 + 14} 142 Q ${mx} 40 ${x2 - 16} 142`}
                    fill="none"
                    stroke={C.phase}
                    strokeWidth={2}
                    strokeDasharray={isPred ? "5 4" : undefined}
                    markerEnd={`url(#${arrPhase})`}
                  />
                  <rect x={mx - 22} y={80} width={44} height={22} rx={11} fill={C.card} stroke={C.phaseBorder} strokeWidth={1.3} />
                  <text x={mx} y={95} fill={C.phase} fontSize={11.5} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
                    {diff}
                  </text>
                </g>
              );
            })}

            {/* Nodes */}
            {tieredNodes.map((val, i) => {
              const cx = 64 + i * 102;
              const isTarget = i === tieredNodes.length - 1;
              return (
                <g key={`n-${i}`}>
                  <circle
                    cx={cx}
                    cy={168}
                    r={25}
                    fill={isTarget ? C.phase : C.card}
                    stroke={isTarget ? C.phase : C.lineStrong}
                    strokeWidth={isTarget ? 2.4 : 1.6}
                  />
                  <text
                    x={cx}
                    y={174}
                    fill={isTarget ? C.card : C.ink}
                    fontSize={16}
                    fontWeight={800}
                    textAnchor="middle"
                    style={TABULAR_STYLE}
                  >
                    {val}
                  </text>
                  <text x={cx} y={210} fill={C.mut} fontSize={10} fontWeight={700} textAnchor="middle" style={TABULAR_STYLE}>
                    {isTarget ? "Target (U6)" : `U${i + 1}`}
                  </text>
                </g>
              );
            })}

            <text x={320} y={236} fill={C.sec} fontSize={11} fontWeight={700} textAnchor="middle" style={TABULAR_STYLE}>
              Tingkat-1: +3, +5, +7, +9, +11 (beda tingkat-2 selalu +2)  →  26 + 11 = 37
            </text>
          </>
        ) : (
          <>
            <text x={24} y={22} fill={C.phase} fontSize={10.5} fontWeight={800} letterSpacing="0.06em">
              POLA 2-LARIK SELANG-SELING (LOMPAT 1 SUKU: GANJIL DI ATAS, GENAP DI BAWAH)
            </text>

            {/* Upper arcs: Odd indices 0->2->4->6 (4 -> 7 -> 10 -> 13, +3) */}
            {[0, 2, 4].map((idx) => {
              const x1 = 62 + idx * 86;
              const x2 = 62 + (idx + 2) * 86;
              const mx = (x1 + x2) / 2;
              const isPred = idx === 4;
              return (
                <g key={`odd-${idx}`}>
                  <path
                    d={`M ${x1 + 10} 98 Q ${mx} 26 ${x2 - 12} 98`}
                    fill="none"
                    stroke={C.phase}
                    strokeWidth={2.2}
                    strokeDasharray={isPred ? "5 4" : undefined}
                    markerEnd={`url(#${arrPhase})`}
                  />
                  <rect x={mx - 20} y={51} width={40} height={22} rx={11} fill={C.card} stroke={C.phaseBorder} strokeWidth={1.3} />
                  <text x={mx} y={66} fill={C.phase} fontSize={11.5} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
                    +3
                  </text>
                </g>
              );
            })}

            {/* Lower arcs: Even indices 1->3->5 (20 -> 18 -> 16, -2) */}
            {[1, 3].map((idx) => {
              const x1 = 62 + idx * 86;
              const x2 = 62 + (idx + 2) * 86;
              const mx = (x1 + x2) / 2;
              return (
                <g key={`even-${idx}`}>
                  <path
                    d={`M ${x1 + 10} 150 Q ${mx} 222 ${x2 - 12} 150`}
                    fill="none"
                    strokeWidth={2.2}
                    markerEnd={`url(#${arrSky})`}
                    className="stroke-sky-600 dark:stroke-sky-400"
                  />
                  <rect x={mx - 20} y={175} width={40} height={22} rx={11} fill={C.card} stroke="currentColor" strokeWidth={1.3} className="text-sky-600 dark:text-sky-400" />
                  <text x={mx} y={190} fontSize={11.5} fontWeight={800} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300" style={TABULAR_STYLE}>
                    -2
                  </text>
                </g>
              );
            })}

            {/* 7 Nodes */}
            {interNodes.map((val, i) => {
              const cx = 62 + i * 86;
              const isOdd = i % 2 === 0;
              const isTarget = i === interNodes.length - 1;
              return (
                <g key={`in-${i}`}>
                  <circle
                    cx={cx}
                    cy={124}
                    r={23}
                    fill={isTarget ? C.phase : C.card}
                    stroke={isTarget ? C.phase : isOdd ? C.phaseBorder : "currentColor"}
                    strokeWidth={isTarget ? 2.4 : 1.7}
                    className={!isOdd && !isTarget ? "text-sky-600 dark:text-sky-400" : ""}
                  />
                  <text
                    x={cx}
                    y={130}
                    fill={isTarget ? C.card : C.ink}
                    fontSize={15}
                    fontWeight={800}
                    textAnchor="middle"
                    style={TABULAR_STYLE}
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            <text x={320} y={234} fill={C.sec} fontSize={11} fontWeight={700} textAnchor="middle" style={TABULAR_STYLE}>
              Larik Ganjil (atas): 4, 7, 10, 13 (+3)  |  Larik Genap (bawah): 20, 18, 16 (-2)
            </text>
          </>
        )}
      </svg>

      <InsightBox badge={mode === "tiered" ? "Deteksi Deret Bertingkat" : "Deteksi Deret 2-Larik"}>
        {mode === "tiered"
          ? "Jika selisih pertama belum konstan tetapi terus membesar teratur, tulis baris selisih tingkat kedua hingga ketemu angka konstan (+2)."
          : "Ciri khas 2-larik: angka naik-turun bergantian! Pisahkan posisi ganjil (U1, U3, U5, U7) dan posisi genap (U2, U4, U6)."}
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   11. XY COMPARE (4-ZONE NUMBER LINE FOR x^2 VS x)
   ============================================================================ */
interface XyZone {
  id: string;
  label: string;
  sampleLabel: string;
  xVal: number;
  x2Val: number;
  xStr: string;
  x2Str: string;
  verdict: "X > Y" | "X < Y";
  isTrap?: boolean;
  startX: number;
  endX: number;
  dotX: number;
  dotX2: number;
  note: string;
}

const XY_ZONES: XyZone[] = [
  {
    id: "z1",
    label: "x < -1",
    sampleLabel: "Uji x = -2",
    xVal: -2,
    x2Val: 4,
    xStr: "-2",
    x2Str: "4",
    verdict: "X > Y",
    startX: 40,
    endX: 180,
    dotX: 98,
    dotX2: 575,
    note: "Bilangan negatif dikuadratkan menjadi positif besar: (-2)^2 = 4 > -2.",
  },
  {
    id: "z2",
    label: "-1 < x < 0",
    sampleLabel: "Uji x = -0,5",
    xVal: -0.5,
    x2Val: 0.25,
    xStr: "-0,5",
    x2Str: "0,25",
    verdict: "X > Y",
    startX: 180,
    endX: 320,
    dotX: 250,
    dotX2: 355,
    note: "Pecahan negatif dikuadratkan tetap menjadi positif: (-0,5)^2 = +0,25 > -0,5.",
  },
  {
    id: "z3",
    label: "0 < x < 1",
    sampleLabel: "Uji x = 0,5",
    xVal: 0.5,
    x2Val: 0.25,
    xStr: "0,5",
    x2Str: "0,25",
    verdict: "X < Y",
    isTrap: true,
    startX: 320,
    endX: 460,
    dotX: 390,
    dotX2: 355,
    note: "ZONA JEBAKAN! Pecahan positif di antara 0 dan 1 justru MENGECIL saat dikuadratkan: 0,5^2 = 0,25 < 0,5!",
  },
  {
    id: "z4",
    label: "x > 1",
    sampleLabel: "Uji x = 2",
    xVal: 2,
    x2Val: 4,
    xStr: "2",
    x2Str: "4",
    verdict: "X > Y",
    startX: 460,
    endX: 600,
    dotX: 520,
    dotX2: 575,
    note: "Bilangan di atas 1 membesar saat dikuadratkan: 2^2 = 4 > 2.",
  },
];

function XyCompareDiagram({ title }: { title: string }) {
  const [zoneId, setZoneId] = useState<string>("z3");
  const active = XY_ZONES.find((z) => z.id === zoneId) ?? XY_ZONES[2];

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Pilih zona uji garis bilangan"
          value={zoneId}
          onChange={setZoneId}
          options={XY_ZONES.map((z) => ({
            value: z.id,
            label: z.isTrap ? `${z.label} (Jebakan!)` : z.label,
          }))}
        />
      </div>

      <svg
        viewBox="0 0 640 262"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        <text x={24} y={24} fill={C.sec} fontSize={11} fontWeight={800}>
          Bandingkan Kuantitas:  X = x^2   vs   Y = x
        </text>
        <rect
          x={448}
          y={8}
          width={174}
          height={26}
          rx={13}
          fill="currentColor"
          fillOpacity={0.14}
          stroke="currentColor"
          strokeWidth={1.3}
          className={active.isTrap ? "text-rose-600 dark:text-rose-400" : "text-emerald-600 dark:text-emerald-400"}
        />
        <text
          x={535}
          y={25}
          fontSize={11.5}
          fontWeight={800}
          textAnchor="middle"
          className={active.isTrap ? "fill-rose-700 dark:fill-rose-300" : "fill-emerald-700 dark:fill-emerald-300"}
          style={TABULAR_STYLE}
        >
          {active.isTrap ? "BERBALIK! X < Y" : "NORMAL: X > Y"}
        </text>

        {/* 4 Clickable Zone Bands */}
        {XY_ZONES.map((z) => {
          const isSelected = z.id === zoneId;
          return (
            <g
              key={z.id}
              role="button"
              tabIndex={0}
              aria-label={`Zona ${z.label}: ${z.verdict}`}
              onClick={() => setZoneId(z.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setZoneId(z.id);
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x={z.startX + 2}
                y={46}
                width={z.endX - z.startX - 4}
                height={118}
                rx={10}
                fill={z.isTrap ? "currentColor" : C.phase}
                fillOpacity={isSelected ? 0.18 : 0.05}
                stroke={isSelected ? (z.isTrap ? "currentColor" : C.phase) : C.line}
                strokeWidth={isSelected ? 2 : 1}
                className={z.isTrap ? "text-rose-600 dark:text-rose-400" : ""}
              />
              <text
                x={(z.startX + z.endX) / 2}
                y={66}
                fill={isSelected ? (z.isTrap ? undefined : C.phase) : C.mut}
                fontSize={11}
                fontWeight={800}
                textAnchor="middle"
                className={z.isTrap && isSelected ? "fill-rose-700 dark:fill-rose-300" : ""}
                style={TABULAR_STYLE}
              >
                {z.label}
              </text>
              <text
                x={(z.startX + z.endX) / 2}
                y={152}
                fontSize={11}
                fontWeight={800}
                textAnchor="middle"
                className={z.isTrap ? "fill-rose-700 dark:fill-rose-300" : "fill-emerald-700 dark:fill-emerald-300"}
                style={TABULAR_STYLE}
              >
                {z.verdict}
              </text>
            </g>
          );
        })}

        {/* Main Number Line Axis */}
        <line x1={32} y1={116} x2={608} y2={116} stroke={C.ink} strokeWidth={2.2} />
        <polygon points="26,116 36,111 36,121" fill={C.ink} />
        <polygon points="614,116 604,111 604,121" fill={C.ink} />

        {/* Boundary Ticks: -1, 0, +1 */}
        {[
          { x: 180, lbl: "-1" },
          { x: 320, lbl: "0" },
          { x: 460, lbl: "1" },
        ].map((b) => (
          <g key={b.lbl}>
            <line x1={b.x} y1={108} x2={b.x} y2={124} stroke={C.ink} strokeWidth={2.2} />
            <circle cx={b.x} cy={116} r={4} fill={C.card} stroke={C.ink} strokeWidth={1.8} />
            <text x={b.x} y={138} fill={C.ink} fontSize={12} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
              {b.lbl}
            </text>
          </g>
        ))}

        {/* Plotted Active Test Dots (x vs x^2) */}
        <path
          d={`M ${active.dotX} 116 Q ${(active.dotX + active.dotX2) / 2} 76 ${active.dotX2} 116`}
          fill="none"
          stroke={active.isTrap ? "currentColor" : C.phase}
          strokeWidth={2}
          strokeDasharray="4 3"
          className={active.isTrap ? "text-rose-600 dark:text-rose-400" : ""}
        />
        <circle cx={active.dotX} cy={116} r={6.5} className="fill-sky-600 dark:fill-sky-400" stroke={C.card} strokeWidth={2} />
        <text
          x={active.isTrap ? active.dotX + 8 : active.dotX}
          y={102}
          fontSize={10.5}
          fontWeight={800}
          textAnchor="middle"
          className="fill-sky-700 dark:fill-sky-300"
        >
          x
        </text>
        <circle
          cx={active.dotX2}
          cy={116}
          r={6.5}
          className={active.isTrap ? "fill-rose-600 dark:fill-rose-400" : "fill-emerald-600 dark:fill-emerald-400"}
          stroke={C.card}
          strokeWidth={2}
        />
        <text
          x={active.isTrap ? active.dotX2 - 8 : active.dotX2}
          y={102}
          fontSize={10.5}
          fontWeight={800}
          textAnchor="middle"
          className={active.isTrap ? "fill-rose-700 dark:fill-rose-300" : "fill-emerald-700 dark:fill-emerald-300"}
        >
          x^2
        </text>

        {/* Active Comparison Readout Strip */}
        <rect x={24} y={180} width={592} height={70} rx={12} fill={C.card} stroke={C.lineStrong} strokeWidth={1.2} />
        <text x={44} y={204} fill={C.mut} fontSize={10.5} fontWeight={800}>
          TITIK UJI AKTIF ({active.sampleLabel})
        </text>
        <text x={44} y={230} fontSize={14.5} fontWeight={800} className="fill-sky-700 dark:fill-sky-300" style={TABULAR_STYLE}>
          Y = x = {active.xStr}
        </text>
        <text x={244} y={230} fill={C.mut} fontSize={13} fontWeight={800}>
          vs
        </text>
        <text
          x={280}
          y={230}
          fontSize={14.5}
          fontWeight={800}
          className={active.isTrap ? "fill-rose-700 dark:fill-rose-300" : "fill-emerald-700 dark:fill-emerald-300"}
          style={TABULAR_STYLE}
        >
          X = x^2 = {active.x2Str}
        </text>
        <text x={598} y={216} fill={C.ink} fontSize={13} fontWeight={800} textAnchor="end" style={TABULAR_STYLE}>
          Kesimpulan zona: {active.verdict}
        </text>
        <text x={598} y={236} fill={C.mut} fontSize={10} fontWeight={700} textAnchor="end">
          Tanpa batas x → Hubungan tidak dapat ditentukan!
        </text>
      </svg>

      <InsightBox badge={`${active.label}: ${active.verdict}`} tone={active.isTrap ? "trap" : "ok"}>
        {active.note}
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   12. PROBABILITY TREE & COMBINATORICS FORK
   ============================================================================ */
function ProbTreeDiagram({ title }: { title: string }) {
  const [combMode, setCombMode] = useState<"perm" | "comb">("perm");
  const [coinEvent, setCoinEvent] = useState<"exact1G" | "min1A">("exact1G");

  const isPerm = combMode === "perm";

  const pairs = [
    { a: "A", b: "B", dup: false, y: 58 },
    { a: "A", b: "C", dup: false, y: 90 },
    { a: "B", b: "A", dup: true, y: 122 },
    { a: "B", b: "C", dup: false, y: 154 },
    { a: "C", b: "A", dup: true, y: 186 },
    { a: "C", b: "B", dup: true, y: 218 },
  ];

  const coinSpace = [
    { code: "AA", matchExact1G: false, matchMin1A: true, r: 0, c: 0 },
    { code: "AG", matchExact1G: true, matchMin1A: true, r: 0, c: 1 },
    { code: "GA", matchExact1G: true, matchMin1A: true, r: 1, c: 0 },
    { code: "GG", matchExact1G: false, matchMin1A: false, r: 1, c: 1 },
  ];

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Pilih Permutasi atau Kombinasi"
          value={combMode}
          onChange={setCombMode}
          options={[
            { value: "perm", label: "Permutasi (AB != BA)" },
            { value: "comb", label: "Kombinasi (AB = BA)" },
          ]}
        />
        <DiagramToggle
          ariaLabel="Pilih kejadian ruang sampel 2 koin"
          value={coinEvent}
          onChange={setCoinEvent}
          options={[
            { value: "exact1G", label: "2 Koin: Tepat 1G" },
            { value: "min1A", label: "2 Koin: Min 1A" },
          ]}
        />
      </div>

      <svg
        viewBox="0 0 640 274"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        {/* LEFT PANEL: COMBINATORICS FORK FROM {A, B, C} */}
        <rect x={14} y={12} width={368} height={250} rx={14} fill={C.card} stroke={C.phaseBorder} strokeWidth={1.3} />
        <text x={30} y={34} fill={C.phase} fontSize={10.5} fontWeight={800} letterSpacing="0.05em">
          {isPerm ? "PERMUTASI P(3,2) = 6 (URUTAN PENTING)" : "KOMBINASI C(3,2) = 3 (URUTAN TIDAK PENTING)"}
        </text>

        {/* First pick nodes A, B, C */}
        {[
          { lbl: "A", y: 74 },
          { lbl: "B", y: 138 },
          { lbl: "C", y: 202 },
        ].map((node, i) => (
          <g key={node.lbl}>
            <line x1={58} y1={138} x2={112} y2={node.y} stroke={C.lineStrong} strokeWidth={1.6} />
            <circle cx={124} cy={node.y} r={14} fill={C.ctrl} stroke={C.phaseBorder} strokeWidth={1.5} />
            <text x={124} y={node.y + 4.5} fill={C.ink} fontSize={12.5} fontWeight={800} textAnchor="middle">
              {node.lbl}
            </text>
            {/* Branches to second pick */}
            <line x1={138} y1={node.y} x2={198} y2={pairs[i * 2].y} stroke={C.lineStrong} strokeWidth={1.4} />
            <line x1={138} y1={node.y} x2={198} y2={pairs[i * 2 + 1].y} stroke={C.lineStrong} strokeWidth={1.4} />
          </g>
        ))}

        {/* Root node */}
        <circle cx={46} cy={138} r={18} fill={C.phase} />
        <text x={46} y={142} fill={C.card} fontSize={10} fontWeight={800} textAnchor="middle">
          A,B,C
        </text>

        {/* Outcome pairs */}
        {pairs.map((pair) => {
          const dimmed = !isPerm && pair.dup;
          const code = `${pair.a}${pair.b}`;
          const eqRef = `${pair.b}${pair.a}`;
          return (
            <g key={code} opacity={dimmed ? 0.36 : 1}>
              <rect
                x={200}
                y={pair.y - 12}
                width={52}
                height={24}
                rx={8}
                fill={dimmed ? C.ctrl : C.phase}
                fillOpacity={dimmed ? 1 : 0.16}
                stroke={dimmed ? C.line : C.phase}
                strokeWidth={1.4}
              />
              <text
                x={226}
                y={pair.y + 4}
                fill={dimmed ? C.mut : C.ink}
                fontSize={12}
                fontWeight={800}
                textAnchor="middle"
                style={TABULAR_STYLE}
              >
                {code}
              </text>
              <text
                x={262}
                y={pair.y + 4}
                fontSize={10}
                fontWeight={700}
                className={dimmed ? "fill-rose-700 dark:fill-rose-300" : "fill-emerald-700 dark:fill-emerald-300"}
              >
                {isPerm
                  ? pair.dup
                    ? `beda dari ${eqRef}`
                    : "dihitung unik"
                  : dimmed
                    ? `sama dengan ${eqRef}`
                    : "unik (dipilih)"}
              </text>
            </g>
          );
        })}

        <text x={198} y={248} fill={C.sec} fontSize={11} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
          {isPerm ? "Total = 3! / (3 - 2)! = 6 susunan" : "Total = 3! / (2! x 1!) = 3 pasangan"}
        </text>

        {/* RIGHT PANEL: 2-COIN SAMPLE SPACE GRID */}
        <rect x={396} y={12} width={230} height={250} rx={14} fill={C.card} stroke={C.lineStrong} strokeWidth={1.2} />
        <text x={412} y={34} fill={C.phase} fontSize={10.5} fontWeight={800} letterSpacing="0.05em">
          RUANG SAMPEL 2 KOIN (n(S) = 4)
        </text>

        {/* Column & Row headers */}
        <text x={492} y={62} fill={C.mut} fontSize={10.5} fontWeight={800} textAnchor="middle">Koin 2: A</text>
        <text x={568} y={62} fill={C.mut} fontSize={10.5} fontWeight={800} textAnchor="middle">Koin 2: G</text>
        <text x={426} y={102} fill={C.mut} fontSize={10.5} fontWeight={800} textAnchor="middle">K1: A</text>
        <text x={426} y={162} fill={C.mut} fontSize={10.5} fontWeight={800} textAnchor="middle">K1: G</text>

        {coinSpace.map((cell) => {
          const hit = coinEvent === "exact1G" ? cell.matchExact1G : cell.matchMin1A;
          const x = 458 + cell.c * 76;
          const y = 72 + cell.r * 60;
          return (
            <g key={cell.code}>
              <rect
                x={x}
                y={y}
                width={66}
                height={50}
                rx={10}
                fill={hit ? "currentColor" : C.ctrl}
                fillOpacity={hit ? 0.18 : 1}
                stroke={hit ? "currentColor" : C.line}
                strokeWidth={hit ? 1.8 : 1.1}
                className={hit ? "text-emerald-600 dark:text-emerald-400" : ""}
              />
              <text x={x + 33} y={y + 26} fill={C.ink} fontSize={14} fontWeight={800} textAnchor="middle">
                {cell.code}
              </text>
              <text
                x={x + 33}
                y={y + 42}
                fontSize={9.5}
                fontWeight={800}
                textAnchor="middle"
                className={hit ? "fill-emerald-700 dark:fill-emerald-300" : ""}
                fill={hit ? undefined : C.mut}
              >
                {hit ? "Memenuhi" : "Bukan"}
              </text>
            </g>
          );
        })}

        <rect x={412} y={200} width={198} height={48} rx={10} fill={C.ctrl} stroke={C.phaseBorder} />
        <text x={511} y={220} fill={C.ink} fontSize={12.5} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
          {coinEvent === "exact1G" ? "P(tepat 1G) = 2/4 = 1/2" : "P(min 1A) = 3/4 = 0,75"}
        </text>
        <text x={511} y={238} fill={C.mut} fontSize={10} fontWeight={700} textAnchor="middle">
          {coinEvent === "exact1G" ? "AG & GA dihitung berbeda!" : "Komplemen: 1 - P(GG) = 1 - 1/4"}
        </text>
      </svg>

      <InsightBox badge={isPerm ? "Permutasi (Jabatan / Urutan)" : "Kombinasi (Tim / Jabat Tangan)"}>
        {isPerm
          ? "Pakai Permutasi saat urutan membedakan hasil (Ketua-Wakil, Juara 1-2-3, PIN): AB dan BA dihitung 2 cara berbeda."
          : "Pakai Kombinasi saat urutan tidak berpengaruh (panitia, jabat tangan, memilih 2 bola sekaligus): AB dan BA dianggap 1 pasangan sama."}
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   13. VENN SYLLOGISM (4 CLICKABLE SILOGISME TABS)
   ============================================================================ */
type VennTab = "all" | "some" | "none" | "transitive";

const VENN_CONFIG: Record<
  VennTab,
  {
    tabLabel: string;
    premise: string;
    valid: string;
    validDetail: string;
    trap: string;
    trapDetail: string;
  }
> = {
  all: {
    tabLabel: "Semua A adalah B",
    premise: "Lingkaran A berada utuh di dalam lingkaran B (A himpunan bagian B).",
    valid: "Sebagian B adalah A",
    validDetail: "Karena seluruh A ada di dalam B, pasti ada anggota B yang merupakan A.",
    trap: "Semua B adalah A",
    trapDetail: "SALAH! Wilayah luar di dalam B masih bisa berisi anggota B yang bukan A.",
  },
  some: {
    tabLabel: "Sebagian A adalah B",
    premise: "Lingkaran A dan B beririsan; minimal ada satu elemen di irisan (titik hitam).",
    valid: "Sebagian B adalah A",
    validDetail: "Irisan A dan B bersifat simetris: jika ada x di A dan B, maka x di B dan A.",
    trap: "Sebagian A bukan B",
    trapDetail: "BELUM TENTU! Dalam logika formal, 'sebagian' berarti 'minimal satu', bisa saja semua.",
  },
  none: {
    tabLabel: "Tidak Ada A yang B",
    premise: "Lingkaran A dan B terpisah total tanpa irisan sedikit pun (disjoin).",
    valid: "Tidak ada B yang A",
    validDetail: "Hubungan saling lepas berlaku timbal-balik secara mutlak.",
    trap: "Semua bukan-A adalah B",
    trapDetail: "SALAH! Di luar A dan B masih ada wilayah semesta S yang bukan keduanya.",
  },
  transitive: {
    tabLabel: "Transitif (A ⊂ B ⊂ C)",
    premise: "Semua A adalah B, dan semua B adalah C → lingkaran bersarang 3 lapis.",
    valid: "Semua A adalah C",
    validDetail: "Sifat transitif otomatis berlaku searah dari dalam ke luar (juga: sebagian C adalah A).",
    trap: "Semua C adalah A",
    trapDetail: "SALAH! C adalah himpunan terluar, tidak boleh dibalik menjadi bagian dari A.",
  },
};

function VennSyllogismDiagram({ title }: { title: string }) {
  const [tab, setTab] = useState<VennTab>("all");
  const info = VENN_CONFIG[tab];

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Pilih pola Diagram Venn Silogisme"
          value={tab}
          onChange={setTab}
          options={[
            { value: "all", label: "Semua A = B" },
            { value: "some", label: "Sebagian A = B" },
            { value: "none", label: "Tidak Ada A = B" },
            { value: "transitive", label: "Transitif A ⊂ B ⊂ C" },
          ]}
        />
      </div>

      <svg
        viewBox="0 0 640 258"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        {/* Left Universe S Box */}
        <rect x={14} y={14} width={316} height={230} rx={14} fill={C.card} stroke={C.lineStrong} strokeWidth={1.3} />
        <text x={28} y={35} fill={C.mut} fontSize={11} fontWeight={800}>Semesta S</text>

        {tab === "all" && (
          <g>
            <circle cx={176} cy={134} r={86} fill="currentColor" fillOpacity={0.11} stroke="currentColor" strokeWidth={2} className="text-sky-600 dark:text-sky-400" />
            <text x={232} y={76} fontSize={14} fontWeight={800} className="fill-sky-700 dark:fill-sky-300">B</text>
            <text x={176} y={204} fill={C.mut} fontSize={9.5} fontWeight={700} textAnchor="middle">
              Area B di luar A (boleh ada)
            </text>
            <circle cx={162} cy={134} r={46} fill={C.phase} fillOpacity={0.22} stroke={C.phase} strokeWidth={2.2} />
            <text x={162} y={139} fill={C.ink} fontSize={16} fontWeight={800} textAnchor="middle">A</text>
          </g>
        )}

        {tab === "some" && (
          <g>
            <circle cx={136} cy={132} r={66} fill={C.phase} fillOpacity={0.15} stroke={C.phase} strokeWidth={2.2} />
            <circle cx={212} cy={132} r={66} fill="currentColor" fillOpacity={0.14} stroke="currentColor" strokeWidth={2} className="text-sky-600 dark:text-sky-400" />
            {/* Shaded lens intersection approximation via clip or dot highlight */}
            <ellipse cx={174} cy={132} rx={24} ry={50} fill="currentColor" fillOpacity={0.22} className="text-emerald-600 dark:text-emerald-400" />
            <circle cx={174} cy={132} r={6} className="fill-emerald-600 dark:fill-emerald-400" stroke={C.card} strokeWidth={2} />
            <text x={106} y={137} fill={C.ink} fontSize={16} fontWeight={800} textAnchor="middle">A</text>
            <text x={242} y={137} fill={C.ink} fontSize={16} fontWeight={800} textAnchor="middle">B</text>
            <text x={174} y={224} fontSize={10.5} fontWeight={800} textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300">
              Titik irisan pasti ada (minimal 1)
            </text>
          </g>
        )}

        {tab === "none" && (
          <g>
            <circle cx={100} cy={134} r={54} fill={C.phase} fillOpacity={0.18} stroke={C.phase} strokeWidth={2.2} />
            <text x={100} y={139} fill={C.ink} fontSize={16} fontWeight={800} textAnchor="middle">A</text>

            <line x1={172} y1={58} x2={172} y2={210} strokeWidth={2} strokeDasharray="5 4" className="stroke-rose-600 dark:stroke-rose-400" />
            <rect x={144} y={121} width={56} height={24} rx={12} fill={C.card} stroke="currentColor" strokeWidth={1.3} className="text-rose-600 dark:text-rose-400" />
            <text x={172} y={137} fontSize={10.5} fontWeight={800} textAnchor="middle" className="fill-rose-700 dark:fill-rose-300">
              Kosong
            </text>

            <circle cx={244} cy={134} r={54} fill="currentColor" fillOpacity={0.14} stroke="currentColor" strokeWidth={2} className="text-sky-600 dark:text-sky-400" />
            <text x={244} y={139} fill={C.ink} fontSize={16} fontWeight={800} textAnchor="middle">B</text>
          </g>
        )}

        {tab === "transitive" && (
          <g>
            <circle cx={176} cy={134} r={92} fill="currentColor" fillOpacity={0.09} stroke="currentColor" strokeWidth={2} className="text-emerald-600 dark:text-emerald-400" />
            <text x={246} y={76} fontSize={14} fontWeight={800} className="fill-emerald-700 dark:fill-emerald-300">C</text>

            <circle cx={166} cy={138} r={62} fill="currentColor" fillOpacity={0.13} stroke="currentColor" strokeWidth={2} className="text-sky-600 dark:text-sky-400" />
            <text x={208} y={102} fontSize={13.5} fontWeight={800} className="fill-sky-700 dark:fill-sky-300">B</text>

            <circle cx={154} cy={142} r={32} fill={C.phase} fillOpacity={0.26} stroke={C.phase} strokeWidth={2.2} />
            <text x={154} y={147} fill={C.ink} fontSize={15} fontWeight={800} textAnchor="middle">A</text>
          </g>
        )}

        {/* Right Side: Valid vs Forbidden Trap Cards */}
        <rect
          x={346}
          y={14}
          width={280}
          height={108}
          rx={14}
          fill="currentColor"
          fillOpacity={0.1}
          stroke="currentColor"
          strokeOpacity={0.45}
          strokeWidth={1.4}
          className="text-emerald-600 dark:text-emerald-400"
        />
        <text x={364} y={38} fontSize={10.5} fontWeight={800} letterSpacing="0.06em" className="fill-emerald-700 dark:fill-emerald-300">
          SIMPULAN VALID (PASTI BENAR)
        </text>
        <text x={364} y={66} fill={C.ink} fontSize={16} fontWeight={800}>
          {info.valid}
        </text>
        <text x={364} y={88} fill={C.sec} fontSize={10.5} fontWeight={600}>
          {tab === "all"
            ? "Seluruh A berada di dalam wilayah B."
            : tab === "some"
              ? "Irisan A dan B berlaku bolak-balik."
              : tab === "none"
                ? "Saling lepas selalu berlaku simetris."
                : "A di dalam B, B di dalam C → A di dalam C."}
        </text>
        <text x={364} y={106} fill={C.mut} fontSize={10} fontWeight={700}>
          Gunakan gambar himpunan untuk uji cepat!
        </text>

        <rect
          x={346}
          y={136}
          width={280}
          height={108}
          rx={14}
          fill="currentColor"
          fillOpacity={0.1}
          stroke="currentColor"
          strokeOpacity={0.45}
          strokeWidth={1.4}
          className="text-rose-600 dark:text-rose-400"
        />
        <text x={364} y={160} fontSize={10.5} fontWeight={800} letterSpacing="0.06em" className="fill-rose-700 dark:fill-rose-300">
          JEBAKAN TERLARANG (JANGAN DIPILIH!)
        </text>
        <text x={364} y={188} fill={C.ink} fontSize={16} fontWeight={800}>
          X  {info.trap}
        </text>
        <text x={364} y={210} fill={C.sec} fontSize={10.5} fontWeight={600}>
          {tab === "all"
            ? "Himpunan luar (B) belum tentu seluruhnya A."
            : tab === "some"
              ? "'Sebagian' tidak otomatis berarti 'ada yg tidak'."
              : tab === "none"
                ? "Semesta di luar A tidak otomatis masuk B."
                : "Arah inklusi tidak boleh dibalik keluar-dalam."}
        </text>
        <text x={364} y={228} fontSize={10} fontWeight={700} className="fill-rose-700 dark:fill-rose-300">
          Sering dipakai sebagai pengecoh opsi CPNS/BUMN
        </text>
      </svg>

      <InsightBox badge={info.tabLabel}>
        {info.premise} Simpulan sah: <strong className="text-[var(--text-primary)]">{info.valid}</strong>. Hindari jebakan:{" "}
        <span className="text-rose-700 dark:text-rose-300 font-semibold">{info.trap}</span> ({info.trapDetail})
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   14. LOGIC IMPLICATION BOARD (p -> q)
   ============================================================================ */
type LogicRuleKey = "ponens" | "tollens" | "kontra" | "trap";

const LOGIC_RULES: Record<
  LogicRuleKey,
  {
    title: string;
    badge: string;
    formula: string;
    example: string;
    tone: "ok" | "phase" | "trap";
  }
> = {
  ponens: {
    title: "Modus Ponens",
    badge: "VALID",
    formula: "p → q,  p benar  ⇒  q benar",
    example: "Jika hujan maka jalan basah. Hari ini hujan → Maka jalan pasti basah.",
    tone: "ok",
  },
  tollens: {
    title: "Modus Tollens",
    badge: "VALID",
    formula: "p → q,  ~q benar  ⇒  ~p benar",
    example: "Jika hujan maka jalan basah. Jalan tidak basah → Maka pasti tidak hujan.",
    tone: "ok",
  },
  kontra: {
    title: "Kontraposisi",
    badge: "EKUIVALEN (≡)",
    formula: "p → q  ≡  ~q → ~p",
    example: "Pernyataan 'Jika hujan maka jalan basah' 100% setara dengan 'Jika jalan tidak basah maka tidak hujan'.",
    tone: "phase",
  },
  trap: {
    title: "Jebakan Konvers & Invers",
    badge: "TIDAK VALID (X)",
    formula: "q benar !=> p benar  |  ~p benar !=> ~q benar",
    example: "Jalan basah BELUM TENTU karena hujan (bisa disiram). Tidak hujan BELUM TENTU jalan kering!",
    tone: "trap",
  },
};

function LogicImplicationDiagram({ title }: { title: string }) {
  const [selected, setSelected] = useState<LogicRuleKey>("ponens");
  const info = LOGIC_RULES[selected];

  const cards: Array<{ key: LogicRuleKey; x: number; y: number; sub1: string; sub2: string }> = [
    { key: "ponens", x: 18, y: 84, sub1: "Premis 2: p benar", sub2: "Simpulan: q benar" },
    { key: "tollens", x: 330, y: 84, sub1: "Premis 2: ~q benar", sub2: "Simpulan: ~p benar" },
    { key: "kontra", x: 18, y: 184, sub1: "Balik + Negasikan keduanya", sub2: "p → q  ≡  ~q → ~p" },
    { key: "trap", x: 330, y: 184, sub1: "Konvers: q !=> p (SALAH)", sub2: "Invers: ~p !=> ~q (SALAH)" },
  ];

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Pilih kaidah implikasi"
          value={selected}
          onChange={setSelected}
          options={[
            { value: "ponens", label: "Modus Ponens" },
            { value: "tollens", label: "Modus Tollens" },
            { value: "kontra", label: "Kontraposisi" },
            { value: "trap", label: "Jebakan Konvers/Invers" },
          ]}
        />
      </div>

      <svg
        viewBox="0 0 640 278"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        {/* Master Premise Node */}
        <rect x={136} y={10} width={368} height={46} rx={14} fill={C.phase} />
        <text x={320} y={30} fill={C.card} fontSize={13.5} fontWeight={800} textAnchor="middle">
          Premis Utama:  p  →  q  (Jika p, maka q)
        </text>
        <text x={320} y={46} fill={C.card} fillOpacity={0.85} fontSize={10} fontWeight={700} textAnchor="middle">
          Contoh: Jika hujan (p), maka jalan basah (q)
        </text>

        {/* Connector lines */}
        <path d="M 320 56 L 320 70 L 164 70 L 164 84" fill="none" stroke={C.lineStrong} strokeWidth={1.5} />
        <path d="M 320 56 L 320 70 L 476 70 L 476 84" fill="none" stroke={C.lineStrong} strokeWidth={1.5} />

        {/* 2x2 Logic Board */}
        {cards.map((card) => {
          const r = LOGIC_RULES[card.key];
          const isSelected = selected === card.key;
          const isTrap = card.key === "trap";
          const isOk = card.key === "ponens" || card.key === "tollens";
          const colorClass = isTrap
            ? "text-rose-600 dark:text-rose-400"
            : isOk
              ? "text-emerald-600 dark:text-emerald-400"
              : "";

          return (
            <g
              key={card.key}
              role="button"
              tabIndex={0}
              aria-label={`${r.title}: ${r.badge}`}
              onClick={() => setSelected(card.key)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelected(card.key);
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x={card.x}
                y={card.y}
                width={292}
                height={84}
                rx={13}
                fill={colorClass ? "currentColor" : C.phase}
                fillOpacity={isSelected ? 0.16 : 0.06}
                stroke={colorClass ? "currentColor" : C.phase}
                strokeOpacity={isSelected ? 0.9 : 0.4}
                strokeWidth={isSelected ? 2 : 1.2}
                className={colorClass}
              />

              {/* Red Cross overlay badge on Trap card */}
              {isTrap && (
                <g className="stroke-rose-600 dark:stroke-rose-400" strokeWidth={2.6} strokeLinecap="round">
                  <circle cx={card.x + 266} cy={card.y + 24} r={12} fill="none" strokeOpacity={0.7} strokeWidth={1.6} />
                  <line x1={card.x + 261} y1={card.y + 19} x2={card.x + 271} y2={card.y + 29} />
                  <line x1={card.x + 271} y1={card.y + 19} x2={card.x + 261} y2={card.y + 29} />
                </g>
              )}

              <text x={card.x + 16} y={card.y + 24} fill={C.ink} fontSize={13} fontWeight={800}>
                {r.title}
              </text>
              <text
                x={isTrap ? card.x + 246 : card.x + 276}
                y={card.y + 24}
                fontSize={9.5}
                fontWeight={800}
                textAnchor="end"
                fill={colorClass ? undefined : C.phase}
                className={
                  isTrap
                    ? "fill-rose-700 dark:fill-rose-300"
                    : isOk
                      ? "fill-emerald-700 dark:fill-emerald-300"
                      : ""
                }
              >
                {r.badge}
              </text>

              <text x={card.x + 16} y={card.y + 49} fill={C.sec} fontSize={11.5} fontWeight={700} style={TABULAR_STYLE}>
                {card.sub1}
              </text>
              <text
                x={card.x + 16}
                y={card.y + 69}
                fill={isTrap ? undefined : C.ink}
                fontSize={12}
                fontWeight={800}
                className={isTrap ? "fill-rose-700 dark:fill-rose-300" : ""}
                style={TABULAR_STYLE}
              >
                {card.sub2}
              </text>
            </g>
          );
        })}
      </svg>

      <InsightBox badge={`${info.title} (${info.badge})`} tone={info.tone}>
        <strong className="text-[var(--text-primary)]">{info.formula}</strong>. {info.example}
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   15. CIRCULAR SEATING (6 KURSI) + LINEAR SLOT BOARD (1-5)
   ============================================================================ */
function CircularSeatingDiagram({ title }: { title: string }) {
  const [mode, setMode] = useState<"circle" | "linear">("circle");
  const [seat, setSeat] = useState<number>(1);
  const [linearStep, setLinearStep] = useState<number>(2);

  // 6 seats clockwise starting from 12 o'clock (angle -90 deg)
  const cx = 196;
  const cy = 136;
  const tableR = 64;
  const seatR = 100;

  const getSeatPos = (s: number) => {
    const deg = -90 + (s - 1) * 60;
    const rad = (deg * Math.PI) / 180;
    return {
      x: cx + seatR * Math.cos(rad),
      y: cy + seatR * Math.sin(rad),
      inX: cx + (seatR - 30) * Math.cos(rad),
      inY: cy + (seatR - 30) * Math.sin(rad),
    };
  };

  // Facing center of table:
  // Right hand = Counter-Clockwise (seat - 1); Left hand = Clockwise (seat + 1)
  const oppositeSeat = ((seat + 2) % 6) + 1;
  const rightSeat = seat === 1 ? 6 : seat - 1;
  const leftSeat = seat === 6 ? 1 : seat + 1;

  const linearSlots = [
    { pos: 1, occupant: linearStep >= 2 ? "E" : "?", role: "Sisa slot" },
    { pos: 2, occupant: linearStep >= 1 ? "A" : "?", role: "Tepat kiri B" },
    { pos: 3, occupant: "B", role: "Jangkar Tetap" },
    { pos: 4, occupant: linearStep >= 1 ? "D" : "?", role: "Antara B & C" },
    { pos: 5, occupant: linearStep >= 1 ? "C" : "?", role: "Kanan D" },
  ];

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Pilih peta meja bundar atau slot linear"
          value={mode}
          onChange={setMode}
          options={[
            { value: "circle", label: "Meja Bundar (6 Kursi)" },
            { value: "linear", label: "Peta Slot Linear (1-5)" },
          ]}
        />
        {mode === "linear" && (
          <DiagramToggle
            ariaLabel="Tahap pengisian slot linear"
            value={String(linearStep)}
            onChange={(v) => setLinearStep(Number(v))}
            options={[
              { value: "0", label: "1. Jangkar" },
              { value: "1", label: "2. Relatif" },
              { value: "2", label: "3. Final" },
            ]}
          />
        )}
      </div>

      <svg
        viewBox="0 0 640 272"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        {mode === "circle" ? (
          <>
            {/* Opposite-seat dashed diameters (1-4, 2-5, 3-6) */}
            {[
              [1, 4],
              [2, 5],
              [3, 6],
            ].map(([a, b]) => {
              const pA = getSeatPos(a);
              const pB = getSeatPos(b);
              const isHighlighted = seat === a || seat === b;
              return (
                <line
                  key={`${a}-${b}`}
                  x1={pA.x}
                  y1={pA.y}
                  x2={pB.x}
                  y2={pB.y}
                  stroke={isHighlighted ? C.phase : C.line}
                  strokeWidth={isHighlighted ? 2.2 : 1.1}
                  strokeDasharray="5 4"
                />
              );
            })}

            {/* Round Table */}
            <circle cx={cx} cy={cy} r={tableR} fill={C.card} stroke={C.lineStrong} strokeWidth={2} />
            <text x={cx} y={cy - 4} fill={C.mut} fontSize={10} fontWeight={800} textAnchor="middle">
              MEJA BUNDAR
            </text>
            <text x={cx} y={cy + 12} fill={C.sec} fontSize={9.5} fontWeight={700} textAnchor="middle">
              Semua menghadap
            </text>
            <text x={cx} y={cy + 24} fill={C.sec} fontSize={9.5} fontWeight={700} textAnchor="middle">
              ke pusat meja
            </text>

            {/* Facing-center indicator arrow from active seat */}
            {(() => {
              const p = getSeatPos(seat);
              return (
                <line
                  x1={p.x}
                  y1={p.y}
                  x2={p.inX}
                  y2={p.inY}
                  stroke={C.phase}
                  strokeWidth={3}
                  strokeLinecap="round"
                />
              );
            })()}

            {/* 6 Clickable Seats */}
            {[1, 2, 3, 4, 5, 6].map((s) => {
              const p = getSeatPos(s);
              const isSelf = s === seat;
              const isOpp = s === oppositeSeat;
              const isRight = s === rightSeat;
              const isLeft = s === leftSeat;

              return (
                <g
                  key={s}
                  role="button"
                  tabIndex={0}
                  aria-label={`Pilih Kursi ${s}`}
                  onClick={() => setSeat(s)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSeat(s);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={21}
                    fill={
                      isSelf
                        ? C.phase
                        : isOpp
                          ? "currentColor"
                          : isRight
                            ? "currentColor"
                            : isLeft
                              ? "currentColor"
                              : C.card
                    }
                    fillOpacity={isSelf ? 1 : isOpp || isRight || isLeft ? 0.18 : 1}
                    stroke={
                      isSelf
                        ? C.phase
                        : isOpp || isRight || isLeft
                          ? "currentColor"
                          : C.lineStrong
                    }
                    strokeWidth={isSelf ? 2.4 : 1.7}
                    className={
                      isOpp
                        ? "text-rose-600 dark:text-rose-400"
                        : isRight
                          ? "text-emerald-600 dark:text-emerald-400"
                          : isLeft
                            ? "text-sky-600 dark:text-sky-400"
                            : ""
                    }
                  />
                  <text
                    x={p.x}
                    y={p.y + 5}
                    fill={isSelf ? C.card : C.ink}
                    fontSize={14}
                    fontWeight={800}
                    textAnchor="middle"
                    style={TABULAR_STYLE}
                  >
                    {s}
                  </text>
                </g>
              );
            })}

            {/* Right Info Panel */}
            <rect x={350} y={18} width={274} height={236} rx={14} fill={C.card} stroke={C.phaseBorder} strokeWidth={1.3} />
            <text x={368} y={42} fill={C.phase} fontSize={10.5} fontWeight={800} letterSpacing="0.06em">
              ORIENTASI DARI KURSI {seat}
            </text>

            <rect x={366} y={56} width={242} height={44} rx={10} fill="currentColor" fillOpacity={0.11} stroke="currentColor" strokeOpacity={0.4} className="text-rose-600 dark:text-rose-400" />
            <text x={378} y={74} fontSize={10} fontWeight={800} className="fill-rose-700 dark:fill-rose-300">
              BERHADAPAN (+3 LANGKAH)
            </text>
            <text x={378} y={91} fill={C.ink} fontSize={12.5} fontWeight={800} style={TABULAR_STYLE}>
              Kursi {seat} ↔ Kursi {oppositeSeat}
            </text>

            <rect x={366} y={110} width={242} height={44} rx={10} fill="currentColor" fillOpacity={0.11} stroke="currentColor" strokeOpacity={0.4} className="text-emerald-600 dark:text-emerald-400" />
            <text x={378} y={128} fontSize={9.5} fontWeight={800} className="fill-emerald-700 dark:fill-emerald-300">
              SEBELAH KANAN (BERLAWANAN JARUM JAM)
            </text>
            <text x={378} y={145} fill={C.ink} fontSize={12} fontWeight={800} style={TABULAR_STYLE}>
              Kursi {rightSeat} (tangan kanan hadap pusat)
            </text>

            <rect x={366} y={164} width={242} height={44} rx={10} fill="currentColor" fillOpacity={0.11} stroke="currentColor" strokeOpacity={0.4} className="text-sky-600 dark:text-sky-400" />
            <text x={378} y={182} fontSize={9.5} fontWeight={800} className="fill-sky-700 dark:fill-sky-300">
              SEBELAH KIRI (SEARAH JARUM JAM)
            </text>
            <text x={378} y={199} fill={C.ink} fontSize={12} fontWeight={800} style={TABULAR_STYLE}>
              Kursi {leftSeat} (tangan kiri hadap pusat)
            </text>

            <text x={368} y={232} fill={C.mut} fontSize={10} fontWeight={700}>
              Pasangan diameter tetap: 1-4, 2-5, 3-6
            </text>
          </>
        ) : (
          <>
            <text x={24} y={26} fill={C.phase} fontSize={10.5} fontWeight={800} letterSpacing="0.06em">
              STRATEGI PETA SLOT LINEAR (KIRI KE KANAN: KURSI 1 HINGGA 5)
            </text>
            <text x={24} y={44} fill={C.sec} fontSize={11} fontWeight={600}>
              Syarat: (1) B di kursi 3  |  (2) A tepat di kiri B  |  (3) D di antara B &amp; C  |  (4) E di kursi tersisa
            </text>

            {/* Constraint arrows above slots */}
            {linearStep >= 1 && (
              <g>
                {/* A <- B */}
                <path d="M 320 96 Q 262 66 208 96" fill="none" strokeWidth={2} className="stroke-sky-600 dark:stroke-sky-400" />
                <text x={262} y={76} fontSize={10} fontWeight={800} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300">
                  A tepat kiri B
                </text>
                {/* B -> D -> C */}
                <path d="M 320 96 Q 434 58 548 96" fill="none" strokeWidth={2} className="stroke-emerald-600 dark:stroke-emerald-400" />
                <text x={434} y={72} fontSize={10} fontWeight={800} textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300">
                  D di antara B dan C
                </text>
              </g>
            )}

            {/* 5 Linear Slots */}
            {linearSlots.map((slot, idx) => {
              const sx = 42 + idx * 114;
              const isAnchor = slot.pos === 3;
              const filled = slot.occupant !== "?";
              return (
                <g key={slot.pos}>
                  <rect
                    x={sx}
                    y={104}
                    width={96}
                    height={92}
                    rx={14}
                    fill={isAnchor ? C.phase : filled ? C.card : C.ctrl}
                    stroke={isAnchor ? C.phase : filled ? C.phaseBorder : C.lineStrong}
                    strokeWidth={isAnchor ? 2.4 : 1.5}
                    strokeDasharray={filled ? undefined : "5 4"}
                  />
                  <text
                    x={sx + 48}
                    y={124}
                    fill={isAnchor ? C.card : C.mut}
                    fontSize={10}
                    fontWeight={800}
                    textAnchor="middle"
                    style={TABULAR_STYLE}
                  >
                    KURSI {slot.pos}
                  </text>
                  <text
                    x={sx + 48}
                    y={162}
                    fill={isAnchor ? C.card : filled ? C.ink : C.mut}
                    fontSize={28}
                    fontWeight={800}
                    textAnchor="middle"
                  >
                    {slot.occupant}
                  </text>
                  <text
                    x={sx + 48}
                    y={184}
                    fill={isAnchor ? C.card : C.sec}
                    fillOpacity={isAnchor ? 0.9 : 1}
                    fontSize={9.5}
                    fontWeight={700}
                    textAnchor="middle"
                  >
                    {filled ? slot.role : "Kosong"}
                  </text>
                </g>
              );
            })}

            {/* Bottom Summary Bar */}
            <rect x={42} y={214} width={552} height={42} rx={11} fill={C.ctrl} stroke={C.phaseBorder} />
            <text x={318} y={239} fill={C.ink} fontSize={12} fontWeight={800} textAnchor="middle">
              {linearStep === 0
                ? "Langkah 1: Kunci JANGKAR TETAP (B = 3) terlebih dahulu!"
                : linearStep === 1
                  ? "Langkah 2: Pasang blok kendala relatif (A = 2, D = 4, C = 5)."
                  : "Urutan Final Unik: E (1) - A (2) - B (3) - D (4) - C (5)."}
            </text>
          </>
        )}
      </svg>

      <InsightBox badge={mode === "circle" ? "Aturan Meja Bundar Genap" : "Aturan Slot Linear"}>
        {mode === "circle"
          ? `Untuk n = 6 kursi genap, kursi berhadapan selalu berjarak n/2 = 3 langkah (Kursi ${seat} berhadapan Kursi ${oppositeSeat}). Karena menghadap pusat, sisi kanan = berlawanan jarum jam (Kursi ${rightSeat}).`
          : "Selalu mulai dari syarat yang mematok posisi absolut (jangkar tetap), lanjutkan ke blok berdampingan, lalu isi sisa slot dengan eliminasi."}
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   16. SPATIAL 2D ROTATION VS MIRROR + 3D CUBE NET (1-JUMP RULE)
   ============================================================================ */
interface CubeFace {
  id: number;
  name: string;
  row: number;
  col: number;
  opposite: number;
  jumpLabel: string;
}

const CUBE_FACES: CubeFace[] = [
  { id: 1, name: "Atas", row: 0, col: 1, opposite: 6, jumpLabel: "Lompat 1 vertikal (lewati sisi 3)" },
  { id: 2, name: "Kiri", row: 1, col: 0, opposite: 4, jumpLabel: "Lompat 1 horizontal (lewati sisi 3)" },
  { id: 3, name: "Depan", row: 1, col: 1, opposite: 5, jumpLabel: "Lompat 1 horizontal (lewati sisi 4)" },
  { id: 4, name: "Kanan", row: 1, col: 2, opposite: 2, jumpLabel: "Lompat 1 horizontal (lewati sisi 3)" },
  { id: 5, name: "Belakang", row: 1, col: 3, opposite: 3, jumpLabel: "Lompat 1 horizontal (lewati sisi 4)" },
  { id: 6, name: "Bawah", row: 2, col: 1, opposite: 1, jumpLabel: "Lompat 1 vertikal (lewati sisi 3)" },
];

function FlagMotif({
  cx,
  cy,
  rotation,
  mirrored = false,
}: {
  cx: number;
  cy: number;
  rotation: number;
  mirrored?: boolean;
}) {
  const transform = mirrored
    ? `translate(${cx} ${cy}) scale(-1 1) rotate(${rotation})`
    : `translate(${cx} ${cy}) rotate(${rotation})`;

  return (
    <g transform={transform}>
      {/* Asymmetric F-flag stem */}
      <line x1={-10} y1={28} x2={-10} y2={-28} stroke={C.ink} strokeWidth={5.5} strokeLinecap="round" />
      {/* Top main flag arm (points right from stem) */}
      <polygon points="-8,-28 24,-18 -8,-6" fill={C.phase} />
      {/* Middle shorter bar (points right) */}
      <line x1={-8} y1={6} x2={12} y2={6} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
      {/* Bottom reference dot on LEFT side of stem to show chirality clearly */}
      <circle cx={-22} cy={18} r={5.5} className="fill-amber-600 dark:fill-amber-400" />
    </g>
  );
}

function SpatialCubeRotDiagram({ title }: { title: string }) {
  const [mode, setMode] = useState<"rot2d" | "cube3d">("rot2d");
  const [angle, setAngle] = useState<number>(90);
  const [selectedFace, setSelectedFace] = useState<number>(1);

  const faceObj = CUBE_FACES.find((f) => f.id === selectedFace) ?? CUBE_FACES[0];
  const oppObj = CUBE_FACES.find((f) => f.id === faceObj.opposite) ?? CUBE_FACES[5];

  const cellSize = 62;
  const gridLeft = 72;
  const gridTop = 34;

  const faceCenter = (f: CubeFace) => ({
    x: gridLeft + f.col * cellSize + cellSize / 2,
    y: gridTop + f.row * cellSize + cellSize / 2,
  });

  const c1 = faceCenter(faceObj);
  const c2 = faceCenter(oppObj);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Pilih mode figural spasial"
          value={mode}
          onChange={setMode}
          options={[
            { value: "rot2d", label: "Rotasi 2D vs Cermin" },
            { value: "cube3d", label: "Jaring Kubus 3D (1-Lompatan)" },
          ]}
        />
        {mode === "rot2d" && (
          <DiagramToggle
            ariaLabel="Pilih sudut rotasi searah jarum jam"
            value={String(angle)}
            onChange={(v) => setAngle(Number(v))}
            options={[
              { value: "90", label: "90 deg CW" },
              { value: "180", label: "180 deg" },
              { value: "270", label: "270 deg CW" },
            ]}
          />
        )}
      </div>

      <svg
        viewBox="0 0 640 264"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        {mode === "rot2d" ? (
          <>
            {/* LEFT PANEL: PURE 2D ROTATION (VALID) */}
            <rect
              x={14}
              y={14}
              width={366}
              height={236}
              rx={14}
              fill="currentColor"
              fillOpacity={0.07}
              stroke="currentColor"
              strokeOpacity={0.4}
              strokeWidth={1.3}
              className="text-emerald-600 dark:text-emerald-400"
            />
            <text x={30} y={36} fontSize={10.5} fontWeight={800} letterSpacing="0.05em" className="fill-emerald-700 dark:fill-emerald-300">
              ROTASI MURNI (ORIENTASI KIRI-KANAN TETAP!)
            </text>

            {/* Original box */}
            <rect x={34} y={54} width={132} height={132} rx={14} fill={C.card} stroke={C.lineStrong} strokeWidth={1.3} />
            <FlagMotif cx={100} cy={120} rotation={0} />
            <text x={100} y={206} fill={C.ink} fontSize={12} fontWeight={800} textAnchor="middle">
              Asli (0 deg)
            </text>
            <text x={100} y={224} fill={C.mut} fontSize={10} fontWeight={700} textAnchor="middle">
              Bendera kanan, titik kiri
            </text>

            {/* Rotation arrow */}
            <text x={198} y={114} fill={C.phase} fontSize={11.5} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
              +{angle} deg
            </text>
            <path d="M 174 126 L 222 126" stroke={C.phase} strokeWidth={2.4} />
            <polygon points="228,126 218,120 218,132" fill={C.phase} />

            {/* Rotated box */}
            <rect x={232} y={54} width={132} height={132} rx={14} fill={C.card} stroke="currentColor" strokeWidth={1.8} className="text-emerald-600 dark:text-emerald-400" />
            <FlagMotif cx={298} cy={120} rotation={angle} />
            <text x={298} y={206} fontSize={12} fontWeight={800} textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300" style={TABULAR_STYLE}>
              Hasil Rotasi {angle} deg
            </text>
            <text x={298} y={224} fill={C.sec} fontSize={10} fontWeight={700} textAnchor="middle">
              Sama persis saat diputar balik
            </text>

            {/* RIGHT PANEL: MIRROR REFLECTION (TRAP / NOT A ROTATION) */}
            <rect
              x={396}
              y={14}
              width={230}
              height={236}
              rx={14}
              fill="currentColor"
              fillOpacity={0.07}
              stroke="currentColor"
              strokeOpacity={0.45}
              strokeWidth={1.3}
              className="text-rose-600 dark:text-rose-400"
            />
            <text x={511} y={36} fontSize={10.5} fontWeight={800} textAnchor="middle" letterSpacing="0.05em" className="fill-rose-700 dark:fill-rose-300">
              CERMIN / REFLEKSI (X BUKAN ROTASI)
            </text>

            {/* Mirror axis indicator */}
            <line x1={430} y1={56} x2={430} y2={184} strokeWidth={2} strokeDasharray="4 4" className="stroke-rose-600 dark:stroke-rose-400" />
            <text x={422} y={120} fontSize={9.5} fontWeight={800} textAnchor="middle" transform="rotate(-90 422 120)" className="fill-rose-700 dark:fill-rose-300">
              SUMBU CERMIN
            </text>

            <rect x={446} y={54} width={154} height={132} rx={14} fill={C.card} stroke="currentColor" strokeWidth={1.8} className="text-rose-600 dark:text-rose-400" />
            <FlagMotif cx={523} cy={120} rotation={0} mirrored />

            <text x={523} y={206} fontSize={12} fontWeight={800} textAnchor="middle" className="fill-rose-700 dark:fill-rose-300">
              Terbalik (Mirror)
            </text>
            <text x={523} y={224} fill={C.sec} fontSize={10} fontWeight={700} textAnchor="middle">
              Bendera kiri, titik kanan!
            </text>
          </>
        ) : (
          <>
            {/* LEFT: CLICKABLE 3D CUBE NET (4x3 CROSS) */}
            <rect x={14} y={14} width={350} height={236} rx={14} fill={C.card} stroke={C.lineStrong} strokeWidth={1.2} />
            <text x={30} y={30} fill={C.mut} fontSize={10} fontWeight={800} letterSpacing="0.05em">
              KLIK SALAH SATU SISI JARING KUBUS (1-6)
            </text>

            {CUBE_FACES.map((f) => {
              const fx = gridLeft + f.col * cellSize;
              const fy = gridTop + f.row * cellSize;
              const isSelf = f.id === selectedFace;
              const isOpp = f.id === faceObj.opposite;

              return (
                <g
                  key={f.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Sisi kubus ${f.id} (${f.name})`}
                  onClick={() => setSelectedFace(f.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedFace(f.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <rect
                    x={fx + 2}
                    y={fy + 2}
                    width={cellSize - 4}
                    height={cellSize - 4}
                    rx={8}
                    fill={isSelf ? C.phase : isOpp ? "currentColor" : C.ctrl}
                    fillOpacity={isSelf ? 1 : isOpp ? 0.22 : 1}
                    stroke={isSelf ? C.phase : isOpp ? "currentColor" : C.lineStrong}
                    strokeWidth={isSelf || isOpp ? 2.2 : 1.3}
                    className={isOpp ? "text-rose-600 dark:text-rose-400" : ""}
                  />
                  <text
                    x={fx + cellSize / 2}
                    y={fy + 30}
                    fill={isSelf ? C.card : C.ink}
                    fontSize={18}
                    fontWeight={800}
                    textAnchor="middle"
                    style={TABULAR_STYLE}
                  >
                    {f.id}
                  </text>
                  <text
                    x={fx + cellSize / 2}
                    y={fy + 46}
                    fill={isSelf ? C.card : isOpp ? undefined : C.mut}
                    fillOpacity={isSelf ? 0.9 : 1}
                    fontSize={9.5}
                    fontWeight={700}
                    textAnchor="middle"
                    className={isOpp ? "fill-rose-700 dark:fill-rose-300" : ""}
                  >
                    {isOpp ? "Lawan!" : f.name}
                  </text>
                </g>
              );
            })}

            {/* 1-Jump curved arc connecting selectedFace and oppositeFace */}
            {(() => {
              const isVertical = faceObj.col === oppObj.col;
              const ctrlX = isVertical ? c1.x - 52 : (c1.x + c2.x) / 2;
              const ctrlY = isVertical ? (c1.y + c2.y) / 2 : c1.y - 52;
              return (
                <path
                  d={`M ${c1.x} ${c1.y} Q ${ctrlX} ${ctrlY} ${c2.x} ${c2.y}`}
                  fill="none"
                  strokeWidth={2.5}
                  strokeDasharray="5 4"
                  className="stroke-rose-600 dark:stroke-rose-400"
                  pointerEvents="none"
                />
              );
            })()}

            {/* RIGHT PANEL: OPPOSITE-FACE EXPLANATION */}
            <rect x={378} y={14} width={248} height={236} rx={14} fill={C.card} stroke={C.phaseBorder} strokeWidth={1.3} />
            <text x={396} y={38} fill={C.phase} fontSize={10.5} fontWeight={800} letterSpacing="0.05em">
              ATURAN 1-LOMPATAN KUBUS
            </text>

            <rect x={394} y={52} width={216} height={58} rx={11} fill="currentColor" fillOpacity={0.11} stroke="currentColor" strokeOpacity={0.45} className="text-rose-600 dark:text-rose-400" />
            <text x={502} y={74} fill={C.ink} fontSize={16} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
              Sisi {faceObj.id} ↔ Sisi {oppObj.id}
            </text>
            <text x={502} y={96} fontSize={10} fontWeight={800} textAnchor="middle" className="fill-rose-700 dark:fill-rose-300">
              BERHADAPAN (TIDAK BISA BERSEBELAHAN)
            </text>

            <text x={396} y={134} fill={C.sec} fontSize={10.5} fontWeight={700}>
              {faceObj.jumpLabel}
            </text>

            <line x1={394} y1={150} x2={610} y2={150} stroke={C.line} />
            <text x={396} y={170} fill={C.mut} fontSize={10} fontWeight={800}>
              3 PASANGAN LAWAN WAJIB HAPAL:
            </text>
            <text x={396} y={190} fill={C.ink} fontSize={11.5} fontWeight={800} style={TABULAR_STYLE}>
              - Sisi 1 (Atas)  ↔  Sisi 6 (Bawah)
            </text>
            <text x={396} y={208} fill={C.ink} fontSize={11.5} fontWeight={800} style={TABULAR_STYLE}>
              - Sisi 2 (Kiri)  ↔  Sisi 4 (Kanan)
            </text>
            <text x={396} y={226} fill={C.ink} fontSize={11.5} fontWeight={800} style={TABULAR_STYLE}>
              - Sisi 3 (Depan) ↔  Sisi 5 (Belakang)
            </text>
          </>
        )}
      </svg>

      <InsightBox
        badge={mode === "rot2d" ? "Trik Anti-Jebakan Figural" : `Sisi ${faceObj.id} vs Sisi ${oppObj.id}`}
        tone={mode === "rot2d" ? "ok" : "trap"}
      >
        {mode === "rot2d"
          ? "Cek arah sisi bendera terhadap tiang searah jarum jam! Pada rotasi 2D murni (90/180/270 deg), bendera dan titik kuning tidak pernah bertukar sisi. Jika bertukar, itu cermin (bukan rotasi)."
          : `Dalam kubus 3D utuh, Sisi ${faceObj.id} (${faceObj.name}) dan Sisi ${oppObj.id} (${oppObj.name}) saling membelakangi. Opsi gambar kubus 3D yang menampilkan keduanya tampak bersamaan PASTI SALAH!`}
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   17. PANCASILA 5-SILA MATRIX & SILA 2 VS SILA 5 DISTINCTION
   ============================================================================ */
interface PancasilaPillarItem {
  num: number;
  short: string;
  shortUpper: string;
  symbol: string;
  chip: string;
  fullTitle: string;
  hotsLine1: string;
  hotsLine2: string;
  exampleShort: string;
  insight: string;
}

const PANCASILA_PILLARS: PancasilaPillarItem[] = [
  {
    num: 1,
    short: "Ketuhanan",
    shortUpper: "KETUHANAN",
    symbol: "Bintang",
    chip: "Toleransi iman",
    fullTitle: "Ketuhanan Yang Maha Esa",
    hotsLine1: "Fokus: bebas beribadah, toleransi umat,",
    hotsLine2: "dan tidak memaksakan keyakinan agama.",
    exampleShort: "Jaga ketenangan saat umat lain beribadah.",
    insight:
      "Sila 1 menekankan sikap hormat dan kerja sama lintas pemeluk agama tanpa mencampuradukkan akidah atau memaksakan keyakinan.",
  },
  {
    num: 2,
    short: "Kemanusiaan",
    shortUpper: "KEMANUSIAAN",
    symbol: "Rantai",
    chip: "HAM & martabat",
    fullTitle: "Kemanusiaan yang Adil dan Beradab",
    hotsLine1: "Fokus: derajat setara, HAM & empati,",
    hotsLine2: "sikap tenggang rasa, bela kebenaran.",
    exampleShort: "Donor darah & bantu korban tanpa bedakan.",
    insight:
      "Beda utama Sila 2 vs Sila 5: Sila 2 berpusat pada martabat manusia, HAM, dan empati personal antarindividu (tidak diskriminatif).",
  },
  {
    num: 3,
    short: "Persatuan",
    shortUpper: "PERSATUAN",
    symbol: "Pohon Beringin",
    chip: "Bela negara",
    fullTitle: "Persatuan Indonesia",
    hotsLine1: "Fokus: cinta tanah air, produk lokal,",
    hotsLine2: "rela berkorban, dan jaga keutuhan NKRI.",
    exampleShort: "Utamakan kepentingan bangsa di atas grup.",
    insight:
      "Sila 3 mencakup nasionalisme, Bhinneka Tunggal Ika, bela negara, serta menolak sentimen SARA yang memecah belah bangsa.",
  },
  {
    num: 4,
    short: "Kerakyatan",
    shortUpper: "KERAKYATAN",
    symbol: "Kepala Banteng",
    chip: "Musyawarah",
    fullTitle: "Kerakyatan & Permusyawaratan",
    hotsLine1: "Fokus: musyawarah mufakat, hormati",
    hotsLine2: "pendapat, & taat hasil rapat bersama.",
    exampleShort: "Jalankan hasil musyawarah dengan lapang.",
    insight:
      "Sila 4 adalah ruh demokrasi Pancasila: mengutamakan musyawarah mufakat sebelum voting serta menghormati pendapat minoritas.",
  },
  {
    num: 5,
    short: "Keadilan",
    shortUpper: "KEADILAN SOSIAL",
    symbol: "Padi & Kapas",
    chip: "Distribusi adil",
    fullTitle: "Keadilan Sosial bagi Seluruh Rakyat",
    hotsLine1: "Fokus: hak-kewajiban seimbang, adil,",
    hotsLine2: "gotong royong, hemat, & jaga fasum.",
    exampleShort: "Antre tertib, bayar pajak & dukung UMKM.",
    insight:
      "Beda utama Sila 5 vs Sila 2: Sila 5 berorientasi pada kesejahteraan kolektif, akses publik yang adil, gaya hidup hemat, dan gotong royong.",
  },
];

function PancasilaPillarsDiagram({ title }: { title: string }) {
  const [selectedSila, setSelectedSila] = useState<number>(2);
  const active = PANCASILA_PILLARS.find((p) => p.num === selectedSila) ?? PANCASILA_PILLARS[1];

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Pilih Sila Pancasila 1 sampai 5"
          value={String(selectedSila)}
          onChange={(v) => setSelectedSila(Number(v))}
          options={PANCASILA_PILLARS.map((p) => ({
            value: String(p.num),
            label: `Sila ${p.num}: ${p.short}`,
          }))}
        />
      </div>

      <svg
        viewBox="0 0 640 278"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        {/* Top Row: 5 Clickable Pillar Cards */}
        {PANCASILA_PILLARS.map((p, idx) => {
          const x = 17 + idx * 123;
          const mx = x + 57;
          const isActive = p.num === selectedSila;
          return (
            <g
              key={p.num}
              role="button"
              tabIndex={0}
              aria-label={`Sila ${p.num}: ${p.fullTitle}`}
              onClick={() => setSelectedSila(p.num)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedSila(p.num);
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x={x}
                y={14}
                width={114}
                height={92}
                rx={12}
                fill={isActive ? C.phase : C.ctrl}
                stroke={isActive ? C.phase : C.lineStrong}
                strokeWidth={isActive ? 2.2 : 1.2}
              />
              <rect
                x={x + 28}
                y={22}
                width={58}
                height={18}
                rx={9}
                fill={isActive ? C.card : C.card}
                fillOpacity={isActive ? 0.92 : 0.85}
              />
              <text
                x={mx}
                y={34}
                fill={isActive ? C.ink : C.phase}
                fontSize={9.5}
                fontWeight={800}
                textAnchor="middle"
                style={TABULAR_STYLE}
              >
                SILA {p.num}
              </text>
              <text
                x={mx}
                y={56}
                fill={isActive ? C.card : C.ink}
                fontSize={11.5}
                fontWeight={800}
                textAnchor="middle"
              >
                {p.short}
              </text>
              <text
                x={mx}
                y={72}
                fill={isActive ? C.card : C.sec}
                fillOpacity={isActive ? 0.9 : 1}
                fontSize={9}
                fontWeight={700}
                textAnchor="middle"
              >
                {p.symbol}
              </text>
              <text
                x={mx}
                y={92}
                fill={isActive ? C.card : C.mut}
                fillOpacity={isActive ? 0.92 : 1}
                fontSize={8.8}
                fontWeight={700}
                textAnchor="middle"
              >
                {p.chip}
              </text>
            </g>
          );
        })}

        {/* Bottom Left: Active Sila Spotlight */}
        <rect
          x={17}
          y={118}
          width={336}
          height={148}
          rx={14}
          fill={C.card}
          stroke={C.phaseBorder}
          strokeWidth={1.4}
        />
        <text x={31} y={138} fill={C.phase} fontSize={10} fontWeight={800} letterSpacing="0.05em">
          FOKUS SILA {active.num}: {active.shortUpper}
        </text>
        <text x={31} y={158} fill={C.ink} fontSize={12} fontWeight={800}>
          {active.fullTitle}
        </text>
        <text x={31} y={176} fill={C.sec} fontSize={10} fontWeight={600}>
          {active.hotsLine1}
        </text>
        <text x={31} y={191} fill={C.sec} fontSize={10} fontWeight={600}>
          {active.hotsLine2}
        </text>

        <rect
          x={31}
          y={204}
          width={308}
          height={48}
          rx={10}
          fill="currentColor"
          fillOpacity={0.1}
          stroke="currentColor"
          strokeOpacity={0.4}
          strokeWidth={1.2}
          className="text-emerald-600 dark:text-emerald-400"
        />
        <text
          x={41}
          y={221}
          fontSize={9.5}
          fontWeight={800}
          className="fill-emerald-700 dark:fill-emerald-300"
        >
          CONTOH PENGAMALAN SOAL TWK
        </text>
        <text x={41} y={239} fill={C.ink} fontSize={10} fontWeight={700}>
          {active.exampleShort}
        </text>

        {/* Bottom Right: Permanent HOTS Callout (Sila 2 vs Sila 5) */}
        <rect
          x={365}
          y={118}
          width={258}
          height={148}
          rx={14}
          fill={C.card}
          stroke={C.lineStrong}
          strokeWidth={1.3}
        />
        <text
          x={377}
          y={138}
          fontSize={9.8}
          fontWeight={800}
          letterSpacing="0.04em"
          className="fill-rose-700 dark:fill-rose-300"
        >
          JEBAKAN HOTS: SILA 2 VS SILA 5
        </text>

        {/* Sila 2 Mini Box */}
        <rect
          x={377}
          y={148}
          width={234}
          height={50}
          rx={9}
          fill="currentColor"
          fillOpacity={selectedSila === 2 ? 0.16 : 0.08}
          stroke="currentColor"
          strokeOpacity={selectedSila === 2 ? 0.75 : 0.35}
          strokeWidth={selectedSila === 2 ? 1.8 : 1.1}
          className="text-sky-600 dark:text-sky-400"
        />
        <text
          x={387}
          y={164}
          fontSize={9.5}
          fontWeight={800}
          className="fill-sky-700 dark:fill-sky-300"
        >
          SILA 2 (KEMANUSIAAN)
        </text>
        <text x={387} y={179} fill={C.ink} fontSize={9.8} fontWeight={700}>
          Fokus: HAM, martabat &amp; empati
        </text>
        <text x={387} y={192} fill={C.sec} fontSize={9.2} fontWeight={600}>
          individu (donor, bantu korban).
        </text>

        {/* Sila 5 Mini Box */}
        <rect
          x={377}
          y={204}
          width={234}
          height={50}
          rx={9}
          fill="currentColor"
          fillOpacity={selectedSila === 5 ? 0.16 : 0.08}
          stroke="currentColor"
          strokeOpacity={selectedSila === 5 ? 0.75 : 0.35}
          strokeWidth={selectedSila === 5 ? 1.8 : 1.1}
          className="text-amber-600 dark:text-amber-400"
        />
        <text
          x={387}
          y={220}
          fontSize={9.5}
          fontWeight={800}
          className="fill-amber-700 dark:fill-amber-300"
        >
          SILA 5 (KEADILAN SOSIAL)
        </text>
        <text x={387} y={235} fill={C.ink} fontSize={9.8} fontWeight={700}>
          Fokus: akses adil &amp; fasilitas
        </text>
        <text x={387} y={248} fill={C.sec} fontSize={9.2} fontWeight={600}>
          umum, gotong royong &amp; hemat.
        </text>
      </svg>

      <InsightBox
        badge={`Kunci Sila ${active.num}: ${active.short}`}
        tone={selectedSila === 2 || selectedSila === 5 ? "ok" : "phase"}
      >
        {active.insight}
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   18. UUD 1945 HIERARCHY (UU NO. 12/2011) & JUDICIAL REVIEW (MK VS MA)
   ============================================================================ */
interface LawHierarchyTier {
  rank: number;
  label: string;
  shortName: string;
  width: number;
  makerLine1: string;
  makerLine2: string;
  note: string;
}

const LAW_HIERARCHY_TIERS: LawHierarchyTier[] = [
  {
    rank: 1,
    label: "1. UUD NRI 1945",
    shortName: "Hukum Dasar Tertinggi",
    width: 188,
    makerLine1: "MPR (Pasal 3 & 37 UUD)",
    makerLine2: "Batu uji seluruh peraturan.",
    note: "UUD NRI 1945 berada di puncak hierarki Pasal 7 ayat (1) UU No. 12/2011. Semua peraturan di bawahnya wajib selaras dengannya.",
  },
  {
    rank: 2,
    label: "2. Ketetapan MPR",
    shortName: "Tap MPR yang Masih Berlaku",
    width: 214,
    makerLine1: "MPR RI",
    makerLine2: "Tap MPR/MPRS tertentu.",
    note: "Ketetapan MPR merujuk pada Tap MPRS/MPR yang masih berlaku sesuai Pasal 2 dan Pasal 4 Tap MPR No. I/MPR/2003.",
  },
  {
    rank: 3,
    label: "3. UU / Perppu",
    shortName: "Undang-Undang & Perppu",
    width: 240,
    makerLine1: "DPR + Presiden (UU)",
    makerLine2: "Presiden (Perppu genting).",
    note: "UU dan Perppu setara kedudukannya. Perppu diterbitkan Presiden dalam ihwal kegentingan memaksa dan wajib disetujui DPR.",
  },
  {
    rank: 4,
    label: "4. Peraturan Pemerintah (PP)",
    shortName: "Aturan Pelaksana UU",
    width: 266,
    makerLine1: "Presiden RI",
    makerLine2: "Menjalankan amanat UU.",
    note: "PP ditetapkan Presiden untuk menjalankan Undang-Undang (Pasal 5 ayat 2 UUD NRI 1945); uji materinya berada di Mahkamah Agung.",
  },
  {
    rank: 5,
    label: "5. Peraturan Presiden (Perpres)",
    shortName: "Perintah UU / PP / Eksekutif",
    width: 292,
    makerLine1: "Presiden RI",
    makerLine2: "Pelaksana PP / eksekutif.",
    note: "Perpres berisi materi yang diperintahkan oleh UU, materi untuk melaksanakan PP, atau menyelenggarakan kekuasaan pemerintahan.",
  },
  {
    rank: 6,
    label: "6. Perda Provinsi",
    shortName: "Peraturan Daerah Provinsi",
    width: 318,
    makerLine1: "DPRD Provinsi + Gubernur",
    makerLine2: "Otonomi tingkat provinsi.",
    note: "Perda Provinsi berlaku di wilayah provinsi dan tidak boleh bertentangan dengan peraturan pusat yang lebih tinggi.",
  },
  {
    rank: 7,
    label: "7. Perda Kabupaten / Kota",
    shortName: "Peraturan Daerah Kab/Kota",
    width: 344,
    makerLine1: "DPRD + Bupati / Wali Kota",
    makerLine2: "Berlaku di tingkat Kab/Kota.",
    note: "Perda Kabupaten/Kota menempati tingkat ketujuh dan tidak boleh bertentangan dengan Perda Provinsi maupun peraturan pusat.",
  },
];

function UudHierarchyDiagram({ title }: { title: string }) {
  const uid = useId();
  const [mode, setMode] = useState<"hierarchy" | "review">("hierarchy");
  const [selectedRank, setSelectedRank] = useState<number>(1);
  const activeTier =
    LAW_HIERARCHY_TIERS.find((t) => t.rank === selectedRank) ?? LAW_HIERARCHY_TIERS[0];

  const arrPhase = `uud-p-${uid}`;
  const arrEmerald = `uud-e-${uid}`;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Pilih mode diagram konstitusi"
          value={mode}
          onChange={setMode}
          options={[
            { value: "hierarchy", label: "Hierarki UU 12/2011" },
            { value: "review", label: "Uji Materi MK vs MA" },
          ]}
        />
      </div>

      <svg
        viewBox="0 0 640 286"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        <defs>
          <marker id={arrPhase} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={6} markerHeight={6} orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" fill={C.phase} />
          </marker>
          <marker id={arrEmerald} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={6} markerHeight={6} orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" className="fill-emerald-600 dark:fill-emerald-400" />
          </marker>
        </defs>

        {mode === "hierarchy" ? (
          <>
            {/* Left Vertical Lex Superior Axis */}
            <line x1={22} y1={24} x2={22} y2={256} stroke={C.lineStrong} strokeWidth={2} />
            <polygon points="22,18 17,28 27,28" fill={C.phase} />
            <text
              x={13}
              y={142}
              fill={C.mut}
              fontSize={9}
              fontWeight={800}
              textAnchor="middle"
              transform="rotate(-90 13 142)"
              letterSpacing="0.08em"
            >
              LEX SUPERIOR (1 KE 7)
            </text>

            {/* 7-Tier Clickable Pyramid Stack */}
            {LAW_HIERARCHY_TIERS.map((tier, idx) => {
              const cx = 212;
              const y = 20 + idx * 35;
              const x = cx - tier.width / 2;
              const isActive = tier.rank === selectedRank;
              return (
                <g
                  key={tier.rank}
                  role="button"
                  tabIndex={0}
                  aria-label={`Tingkat ${tier.rank}: ${tier.label}`}
                  onClick={() => setSelectedRank(tier.rank)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedRank(tier.rank);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <rect
                    x={x}
                    y={y}
                    width={tier.width}
                    height={30}
                    rx={8}
                    fill={isActive ? C.phase : C.ctrl}
                    stroke={isActive ? C.phase : C.lineStrong}
                    strokeWidth={isActive ? 2 : 1.15}
                  />
                  <text
                    x={cx}
                    y={y + 19}
                    fill={isActive ? C.card : C.ink}
                    fontSize={10.5}
                    fontWeight={800}
                    textAnchor="middle"
                    style={TABULAR_STYLE}
                  >
                    {tier.label}
                  </text>
                </g>
              );
            })}

            {/* Right Detail Panel */}
            <rect
              x={398}
              y={20}
              width={228}
              height={240}
              rx={14}
              fill={C.card}
              stroke={C.phaseBorder}
              strokeWidth={1.3}
            />
            <text x={412} y={42} fill={C.phase} fontSize={9.5} fontWeight={800} letterSpacing="0.05em">
              PASAL 7 UU NO. 12/2011
            </text>
            <text x={412} y={63} fill={C.ink} fontSize={14} fontWeight={800} style={TABULAR_STYLE}>
              Tingkat {activeTier.rank} dari 7
            </text>
            <text x={412} y={80} fill={C.sec} fontSize={10.5} fontWeight={700}>
              {activeTier.shortName}
            </text>

            {/* Maker Box */}
            <rect x={410} y={92} width={204} height={58} rx={10} fill={C.ctrl} stroke={C.line} />
            <text x={420} y={109} fill={C.mut} fontSize={9} fontWeight={800}>
              LEMBAGA PEMBENTUK
            </text>
            <text x={420} y={126} fill={C.ink} fontSize={10.2} fontWeight={800}>
              {activeTier.makerLine1}
            </text>
            <text x={420} y={141} fill={C.sec} fontSize={9.2} fontWeight={600}>
              {activeTier.makerLine2}
            </text>

            {/* Lex Superior Box */}
            <rect
              x={410}
              y={160}
              width={204}
              height={88}
              rx={10}
              fill="currentColor"
              fillOpacity={0.1}
              stroke="currentColor"
              strokeOpacity={0.42}
              strokeWidth={1.2}
              className="text-emerald-600 dark:text-emerald-400"
            />
            <text
              x={420}
              y={177}
              fontSize={9.2}
              fontWeight={800}
              className="fill-emerald-700 dark:fill-emerald-300"
            >
              ASAS HUKUM UTAMA
            </text>
            <text x={420} y={194} fill={C.ink} fontSize={10.5} fontWeight={800}>
              Lex superior derogat
            </text>
            <text x={420} y={208} fill={C.ink} fontSize={10.5} fontWeight={800}>
              legi inferiori
            </text>
            <text x={420} y={225} fill={C.sec} fontSize={9.2} fontWeight={600}>
              Aturan bawah tidak boleh
            </text>
            <text x={420} y={238} fill={C.sec} fontSize={9.2} fontWeight={600}>
              bertentangan aturan atas.
            </text>
          </>
        ) : (
          <>
            {/* LEFT CARD: MAHKAMAH KONSTITUSI (MK) */}
            <rect
              x={16}
              y={16}
              width={296}
              height={252}
              rx={14}
              fill={C.card}
              stroke={C.phaseBorder}
              strokeWidth={1.5}
            />
            <text x={164} y={39} fill={C.phase} fontSize={11.5} fontWeight={800} textAnchor="middle">
              MAHKAMAH KONSTITUSI (MK)
            </text>
            <text x={164} y={55} fill={C.mut} fontSize={9.5} fontWeight={700} textAnchor="middle">
              Pasal 24C ayat (1) UUD NRI 1945
            </text>

            {/* Object tested by MK */}
            <rect x={44} y={68} width={240} height={36} rx={10} fill={C.ctrl} stroke={C.phaseBorder} strokeWidth={1.3} />
            <text x={164} y={90} fill={C.ink} fontSize={11.5} fontWeight={800} textAnchor="middle">
              Undang-Undang (UU)
            </text>

            {/* Down Arrow + Pill */}
            <line x1={164} y1={104} x2={164} y2={136} stroke={C.phase} strokeWidth={2.2} markerEnd={`url(#${arrPhase})`} />
            <rect x={112} y={110} width={104} height={19} rx={9.5} fill={C.card} stroke={C.phaseBorder} strokeWidth={1.1} />
            <text x={164} y={123} fill={C.phase} fontSize={9.5} fontWeight={800} textAnchor="middle">
              diuji terhadap
            </text>

            {/* Benchmark of MK */}
            <rect x={44} y={142} width={240} height={38} rx={10} fill={C.phase} />
            <text x={164} y={165} fill={C.card} fontSize={12} fontWeight={800} textAnchor="middle">
              UUD NRI 1945 (Batu Uji)
            </text>

            {/* MK Summary Box */}
            <rect x={32} y={192} width={264} height={64} rx={10} fill={C.ctrl} stroke={C.line} />
            <text x={164} y={210} fill={C.phase} fontSize={10} fontWeight={800} textAnchor="middle">
              Putusan: Tingkat Pertama &amp; Final
            </text>
            <text x={164} y={227} fill={C.sec} fontSize={9.5} fontWeight={600} textAnchor="middle">
              Juga berwenang: sengketa hasil pemilu,
            </text>
            <text x={164} y={242} fill={C.sec} fontSize={9.5} fontWeight={600} textAnchor="middle">
              sengketa lembaga negara &amp; bubar parpol.
            </text>

            {/* RIGHT CARD: MAHKAMAH AGUNG (MA) */}
            <rect
              x={328}
              y={16}
              width={296}
              height={252}
              rx={14}
              fill="currentColor"
              fillOpacity={0.05}
              stroke="currentColor"
              strokeOpacity={0.45}
              strokeWidth={1.5}
              className="text-emerald-600 dark:text-emerald-400"
            />
            <text
              x={476}
              y={39}
              fontSize={11.5}
              fontWeight={800}
              textAnchor="middle"
              className="fill-emerald-700 dark:fill-emerald-300"
            >
              MAHKAMAH AGUNG (MA)
            </text>
            <text x={476} y={55} fill={C.mut} fontSize={9.5} fontWeight={700} textAnchor="middle">
              Pasal 24A ayat (1) UUD NRI 1945
            </text>

            {/* Object tested by MA */}
            <rect
              x={356}
              y={68}
              width={240}
              height={36}
              rx={10}
              fill={C.card}
              stroke="currentColor"
              strokeOpacity={0.5}
              strokeWidth={1.3}
              className="text-emerald-600 dark:text-emerald-400"
            />
            <text x={476} y={90} fill={C.ink} fontSize={11} fontWeight={800} textAnchor="middle">
              PP, Perpres, Perda (Di Bawah UU)
            </text>

            {/* Down Arrow + Pill */}
            <line
              x1={476}
              y1={104}
              x2={476}
              y2={136}
              strokeWidth={2.2}
              markerEnd={`url(#${arrEmerald})`}
              className="stroke-emerald-600 dark:stroke-emerald-400"
            />
            <rect
              x={424}
              y={110}
              width={104}
              height={19}
              rx={9.5}
              fill={C.card}
              stroke="currentColor"
              strokeOpacity={0.5}
              strokeWidth={1.1}
              className="text-emerald-600 dark:text-emerald-400"
            />
            <text
              x={476}
              y={123}
              fontSize={9.5}
              fontWeight={800}
              textAnchor="middle"
              className="fill-emerald-700 dark:fill-emerald-300"
            >
              diuji terhadap
            </text>

            {/* Benchmark of MA */}
            <rect
              x={356}
              y={142}
              width={240}
              height={38}
              rx={10}
              fill="currentColor"
              fillOpacity={0.18}
              stroke="currentColor"
              strokeWidth={1.8}
              className="text-emerald-600 dark:text-emerald-400"
            />
            <text x={476} y={165} fill={C.ink} fontSize={12} fontWeight={800} textAnchor="middle">
              Undang-Undang (Batu Uji)
            </text>

            {/* MA Summary Box */}
            <rect x={344} y={192} width={264} height={64} rx={10} fill={C.card} stroke={C.line} />
            <text
              x={476}
              y={210}
              fontSize={10}
              fontWeight={800}
              textAnchor="middle"
              className="fill-emerald-700 dark:fill-emerald-300"
            >
              Fokus: Kasasi &amp; Uji Peraturan Bawah
            </text>
            <text x={476} y={227} fill={C.sec} fontSize={9.5} fontWeight={600} textAnchor="middle">
              Membawahi 4 lingkungan peradilan:
            </text>
            <text x={476} y={242} fill={C.sec} fontSize={9.5} fontWeight={600} textAnchor="middle">
              Umum, Agama, Militer, dan PTUN.
            </text>
          </>
        )}
      </svg>

      <InsightBox
        badge={mode === "hierarchy" ? `Tingkat ${activeTier.rank}: ${activeTier.shortName}` : "Pembeda Cepat MK vs MA"}
        tone={mode === "review" ? "ok" : "phase"}
      >
        {mode === "hierarchy"
          ? activeTier.note
          : "Ingat pasangan batu ujinya: MK menguji UU terhadap UUD NRI 1945 (putusannya final & mengikat), sedangkan MA menguji peraturan di bawah UU (PP, Perpres, Perda) terhadap UU."}
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   19. INTEGRITY DECISION (GRATIFIKASI 30 HARI KERJA & 9 NILAI INTEGRITAS KPK)
   ============================================================================ */
interface IntegrityValueItem {
  id: string;
  group: "INTI" | "SIKAP" | "ETOS";
  code: string;
  name: string;
  cue: string;
  example: string;
}

const INTEGRITY_VALUES_9: IntegrityValueItem[] = [
  {
    id: "jujur",
    group: "INTI",
    code: "JU",
    name: "Jujur",
    cue: "Lurus, anti manipulatif",
    example: "Menyusun laporan realisasi anggaran sesuai bukti riil tanpa mark-up kuitansi.",
  },
  {
    id: "disiplin",
    group: "INTI",
    code: "DI",
    name: "Disiplin",
    cue: "Taat waktu & prosedur",
    example: "Hadir tepat waktu dan memproses berkas publik sesuai urutan SOP.",
  },
  {
    id: "tanggung-jawab",
    group: "INTI",
    code: "TANG",
    name: "Tanggung Jawab",
    cue: "Tuntaskan amanah tugas",
    example: "Menuntaskan layanan tepat tenggat dan berani mengakui serta memperbaiki kesalahan.",
  },
  {
    id: "adil",
    group: "SIKAP",
    code: "AD",
    name: "Adil",
    cue: "Objektif & proporsional",
    example: "Melayani semua warga dengan standar sama tanpa mengistimewakan kerabat.",
  },
  {
    id: "berani",
    group: "SIKAP",
    code: "BE",
    name: "Berani",
    cue: "Tolak suap & gratifikasi",
    example: "Menolak tegas amplop percepatan izin dan melaporkannya melalui kanal resmi.",
  },
  {
    id: "peduli",
    group: "SIKAP",
    code: "PE",
    name: "Peduli",
    cue: "Peka kebutuhan publik",
    example: "Mengingatkan rekan yang keliru prosedur dan membantu pemohon disabilitas.",
  },
  {
    id: "kerja-keras",
    group: "ETOS",
    code: "KER",
    name: "Kerja Keras",
    cue: "Gigih & tuntas optimal",
    example: "Tetap teliti menyelesaikan verifikasi data padat tanpa mengorbankan akurasi.",
  },
  {
    id: "mandiri",
    group: "ETOS",
    code: "MAN",
    name: "Mandiri",
    cue: "Inisiatif tanpa bergantung",
    example: "Menyelesaikan pekerjaan inti secara tuntas tanpa membebani pihak berkepentingan.",
  },
  {
    id: "sederhana",
    group: "ETOS",
    code: "SE",
    name: "Sederhana",
    cue: "Wajar & anti pamer mewah",
    example: "Menjaga gaya hidup proporsional sesuai penghasilan sah dan tidak memamerkan kemewahan.",
  },
];

function IntegrityDecisionDiagram({ title }: { title: string }) {
  const uid = useId();
  const [mode, setMode] = useState<"gratifikasi" | "values9">("gratifikasi");
  const [selectedBranch, setSelectedBranch] = useState<"lapor" | "diam">("lapor");
  const [selectedValId, setSelectedValId] = useState<string>("berani");

  const activeVal = INTEGRITY_VALUES_9.find((v) => v.id === selectedValId) ?? INTEGRITY_VALUES_9[0];

  const arrPhase = `int-p-${uid}`;
  const arrOk = `int-ok-${uid}`;
  const arrTrap = `int-tr-${uid}`;

  const cols: Array<{ group: "INTI" | "SIKAP" | "ETOS"; title: string; x: number; toneClass: string }> = [
    { group: "INTI", title: "NILAI INTI (3)", x: 16, toneClass: "text-emerald-600 dark:text-emerald-400" },
    { group: "SIKAP", title: "NILAI SIKAP (3)", x: 223, toneClass: "text-sky-600 dark:text-sky-400" },
    { group: "ETOS", title: "ETOS KERJA (3)", x: 430, toneClass: "text-amber-600 dark:text-amber-400" },
  ];

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Pilih mode diagram integritas"
          value={mode}
          onChange={setMode}
          options={[
            { value: "gratifikasi", label: "Alur Gratifikasi (30 Hari Kerja)" },
            { value: "values9", label: "9 Nilai JuPe ManDi TangKer SeBeAd" },
          ]}
        />
      </div>

      <svg
        viewBox="0 0 640 278"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        <defs>
          <marker id={arrPhase} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={6} markerHeight={6} orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" fill={C.phase} />
          </marker>
          <marker id={arrOk} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={6} markerHeight={6} orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" className="fill-emerald-600 dark:fill-emerald-400" />
          </marker>
          <marker id={arrTrap} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={6} markerHeight={6} orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" className="fill-rose-600 dark:fill-rose-400" />
          </marker>
        </defs>

        {mode === "gratifikasi" ? (
          <>
            {/* Node 1: Trigger */}
            <rect x={14} y={84} width={146} height={88} rx={12} fill={C.card} stroke={C.phaseBorder} strokeWidth={1.5} />
            <text x={87} y={104} fill={C.phase} fontSize={9} fontWeight={800} textAnchor="middle">
              TERIMA PEMBERIAN
            </text>
            <text x={87} y={122} fill={C.ink} fontSize={10.5} fontWeight={800} textAnchor="middle">
              Terkait jabatan &amp;
            </text>
            <text x={87} y={138} fill={C.ink} fontSize={10.5} fontWeight={800} textAnchor="middle">
              berlawanan dengan
            </text>
            <text x={87} y={154} fill={C.ink} fontSize={10.5} fontWeight={800} textAnchor="middle">
              kewajiban tugas?
            </text>

            {/* Arrow 1 -> 2 */}
            <line x1={160} y1={128} x2={186} y2={128} stroke={C.phase} strokeWidth={2.2} markerEnd={`url(#${arrPhase})`} />
            <text x={173} y={118} fill={C.phase} fontSize={9} fontWeight={800} textAnchor="middle">
              YA
            </text>

            {/* Node 2: 30 Hari Kerja Gate */}
            <rect x={192} y={84} width={112} height={88} rx={14} fill={C.phase} />
            <text x={248} y={106} fill={C.card} fontSize={9.5} fontWeight={800} textAnchor="middle">
              PASAL 12B / 12C
            </text>
            <text x={248} y={125} fill={C.card} fontSize={11.5} fontWeight={800} textAnchor="middle">
              Lapor ke KPK
            </text>
            <text x={248} y={142} fill={C.card} fontSize={10.5} fontWeight={700} textAnchor="middle">
              maks 30 hari
            </text>
            <text x={248} y={157} fill={C.card} fontSize={10.5} fontWeight={700} textAnchor="middle">
              kerja?
            </text>

            {/* Upper Path (YA -> Lapor) */}
            <path
              d="M 304 108 L 338 66 L 380 66"
              fill="none"
              strokeWidth={selectedBranch === "lapor" ? 2.6 : 1.8}
              markerEnd={`url(#${arrOk})`}
              className="stroke-emerald-600 dark:stroke-emerald-400"
            />
            <rect
              x={319}
              y={54}
              width={36}
              height={18}
              rx={9}
              fill={C.card}
              stroke="currentColor"
              strokeWidth={1.2}
              className="text-emerald-600 dark:text-emerald-400"
            />
            <text
              x={337}
              y={66}
              fontSize={9.5}
              fontWeight={800}
              textAnchor="middle"
              className="fill-emerald-700 dark:fill-emerald-300"
            >
              YA
            </text>

            {/* Lower Path (TIDAK -> Suap) */}
            <path
              d="M 304 148 L 338 192 L 380 192"
              fill="none"
              strokeWidth={selectedBranch === "diam" ? 2.6 : 1.8}
              markerEnd={`url(#${arrTrap})`}
              className="stroke-rose-600 dark:stroke-rose-400"
            />
            <rect
              x={312}
              y={182}
              width={50}
              height={18}
              rx={9}
              fill={C.card}
              stroke="currentColor"
              strokeWidth={1.2}
              className="text-rose-600 dark:text-rose-400"
            />
            <text
              x={337}
              y={194}
              fontSize={9}
              fontWeight={800}
              textAnchor="middle"
              className="fill-rose-700 dark:fill-rose-300"
            >
              TIDAK
            </text>

            {/* Top Outcome Card (Lapor) */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Jalur aman: Lapor gratifikasi maksimal 30 hari kerja ke KPK"
              onClick={() => setSelectedBranch("lapor")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedBranch("lapor");
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x={386}
                y={16}
                width={238}
                height={106}
                rx={14}
                fill="currentColor"
                fillOpacity={selectedBranch === "lapor" ? 0.15 : 0.07}
                stroke="currentColor"
                strokeOpacity={selectedBranch === "lapor" ? 0.8 : 0.4}
                strokeWidth={selectedBranch === "lapor" ? 2.2 : 1.2}
                className="text-emerald-600 dark:text-emerald-400"
              />
              <text
                x={398}
                y={36}
                fontSize={9.5}
                fontWeight={800}
                className="fill-emerald-700 dark:fill-emerald-300"
              >
                AMAN: BEBAS PIDANA (PASAL 12C)
              </text>
              <text x={398} y={55} fill={C.ink} fontSize={11} fontWeight={800}>
                Lapor KPK &lt;= 30 hari kerja
              </text>
              <text x={398} y={73} fill={C.sec} fontSize={9.5} fontWeight={600}>
                KPK tetapkan status kepemilikan
              </text>
              <text x={398} y={88} fill={C.sec} fontSize={9.5} fontWeight={600}>
                dalam maks 30 hari kerja berikutnya
              </text>
              <text x={398} y={105} fill={C.mut} fontSize={9} fontWeight={700}>
                (milik negara atau penerima sah).
              </text>
            </g>

            {/* Bottom Outcome Card (Tidak Lapor) */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Jalur bahaya: Tidak lapor gratifikasi dianggap suap"
              onClick={() => setSelectedBranch("diam")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedBranch("diam");
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x={386}
                y={136}
                width={238}
                height={108}
                rx={14}
                fill="currentColor"
                fillOpacity={selectedBranch === "diam" ? 0.15 : 0.07}
                stroke="currentColor"
                strokeOpacity={selectedBranch === "diam" ? 0.8 : 0.4}
                strokeWidth={selectedBranch === "diam" ? 2.2 : 1.2}
                className="text-rose-600 dark:text-rose-400"
              />
              <text
                x={398}
                y={156}
                fontSize={9.5}
                fontWeight={800}
                className="fill-rose-700 dark:fill-rose-300"
              >
                BAHAYA: DIANGGAP SUAP!
              </text>
              <text x={398} y={175} fill={C.ink} fontSize={11} fontWeight={800}>
                Lewat 30 hari / tidak melapor
              </text>
              <text x={398} y={193} fill={C.sec} fontSize={9.5} fontWeight={600}>
                Nilai &gt;= Rp10 juta: pembuktian
              </text>
              <text
                x={398}
                y={208}
                fontSize={9.5}
                fontWeight={700}
                className="fill-rose-700 dark:fill-rose-300"
              >
                terbalik ada pada penerima!
              </text>
              <text x={398} y={226} fill={C.sec} fontSize={9.2} fontWeight={600}>
                Nilai &lt; Rp10 juta: dibuktikan JPU.
              </text>
            </g>

            {/* Footer Reminder */}
            <text x={320} y={266} fill={C.mut} fontSize={9.8} fontWeight={700} textAnchor="middle">
              Hitung hari KERJA (bukan kalender): batas lapor 30 hari kerja sejak gratifikasi diterima.
            </text>
          </>
        ) : (
          <>
            {cols.map((col) => {
              const items = INTEGRITY_VALUES_9.filter((v) => v.group === col.group);
              return (
                <g key={col.group}>
                  {/* Column Header */}
                  <rect
                    x={col.x}
                    y={14}
                    width={194}
                    height={26}
                    rx={8}
                    fill="currentColor"
                    fillOpacity={0.12}
                    stroke="currentColor"
                    strokeOpacity={0.45}
                    strokeWidth={1.1}
                    className={col.toneClass}
                  />
                  <text
                    x={col.x + 97}
                    y={31}
                    fontSize={10}
                    fontWeight={800}
                    textAnchor="middle"
                    fill={C.ink}
                  >
                    {col.title}
                  </text>

                  {/* 3 Value Cards */}
                  {items.map((item, rowIdx) => {
                    const ry = 48 + rowIdx * 69;
                    const isActive = item.id === selectedValId;
                    return (
                      <g
                        key={item.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`Nilai integritas ${item.name}: ${item.cue}`}
                        onClick={() => setSelectedValId(item.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedValId(item.id);
                          }
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        <rect
                          x={col.x}
                          y={ry}
                          width={194}
                          height={60}
                          rx={11}
                          fill={isActive ? C.phase : C.card}
                          stroke={isActive ? C.phase : C.lineStrong}
                          strokeWidth={isActive ? 2.1 : 1.15}
                        />
                        <text
                          x={col.x + 97}
                          y={ry + 17}
                          fill={isActive ? C.card : C.phase}
                          fillOpacity={isActive ? 0.88 : 1}
                          fontSize={9}
                          fontWeight={800}
                          textAnchor="middle"
                        >
                          KODE: {item.code}
                        </text>
                        <text
                          x={col.x + 97}
                          y={ry + 35}
                          fill={isActive ? C.card : C.ink}
                          fontSize={12.5}
                          fontWeight={800}
                          textAnchor="middle"
                        >
                          {item.name}
                        </text>
                        <text
                          x={col.x + 97}
                          y={ry + 51}
                          fill={isActive ? C.card : C.sec}
                          fillOpacity={isActive ? 0.92 : 1}
                          fontSize={9.2}
                          fontWeight={600}
                          textAnchor="middle"
                        >
                          {item.cue}
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })}

            <text x={320} y={268} fill={C.mut} fontSize={9.8} fontWeight={700} textAnchor="middle">
              Jembatan Keledai KPK: JuPe ManDi TangKer SeBeAd (3 Inti + 3 Sikap + 3 Etos Kerja)
            </text>
          </>
        )}
      </svg>

      <InsightBox
        badge={
          mode === "gratifikasi"
            ? selectedBranch === "lapor"
              ? "Pasal 12C UU Tipikor (Aman)"
              : "Pasal 12B UU Tipikor (Risiko Suap)"
            : `${activeVal.group}: ${activeVal.name}`
        }
        tone={mode === "gratifikasi" ? (selectedBranch === "lapor" ? "ok" : "trap") : "phase"}
      >
        {mode === "gratifikasi"
          ? selectedBranch === "lapor"
            ? "Jika penerima tidak sempat menolak di tempat, segera laporkan ke KPK atau UPG instansi paling lambat 30 hari kerja agar ancaman pidana Pasal 12B gugur."
            : "Gratifikasi terkait jabatan yang tidak dilaporkan melewati 30 hari kerja dianggap suap. Khusus nilai >= Rp10 juta, beban pembuktian terbalik ada di tangan penerima."
          : `${activeVal.name} (${activeVal.cue}): ${activeVal.example}`}
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   20. EYD V SENTENCE X-RAY & PARAGRAPH MAIN IDEA PATTERNS
   ============================================================================ */
interface ParagraphPatternItem {
  id: "deduktif" | "induktif" | "campuran";
  title: string;
  subtitle: string;
  bars: Array<{ label: string; isMain: boolean }>;
  cue1: string;
  cue2: string;
  insight: string;
}

const PARAGRAPH_PATTERNS: ParagraphPatternItem[] = [
  {
    id: "deduktif",
    title: "DEDUKTIF",
    subtitle: "Gagasan di Awal",
    bars: [
      { label: "Kalimat Utama", isMain: true },
      { label: "Kalimat Penjelas 1", isMain: false },
      { label: "Kalimat Penjelas 2", isMain: false },
      { label: "Kalimat Penjelas 3", isMain: false },
    ],
    cue1: "Pola: Umum → Khusus",
    cue2: "(Paling sering di TWK)",
    insight:
      "Paragraf deduktif meletakkan pernyataan umum di kalimat pertama, lalu diikuti bukti, rincian, atau contoh pada kalimat berikutnya.",
  },
  {
    id: "induktif",
    title: "INDUKTIF",
    subtitle: "Gagasan di Akhir",
    bars: [
      { label: "Fakta / Penjelas 1", isMain: false },
      { label: "Fakta / Penjelas 2", isMain: false },
      { label: "Fakta / Penjelas 3", isMain: false },
      { label: "Simpulan Utama", isMain: true },
    ],
    cue1: "Jadi, Oleh karena itu,",
    cue2: "Dengan demikian...",
    insight:
      "Paragraf induktif memaparkan rincian khusus dulu lalu menutupnya dengan simpulan di kalimat terakhir (sering ditandai konjungsi penyimpul).",
  },
  {
    id: "campuran",
    title: "CAMPURAN",
    subtitle: "Awal + Akhir",
    bars: [
      { label: "Kalimat Utama", isMain: true },
      { label: "Penjelas / Contoh 1", isMain: false },
      { label: "Penjelas / Contoh 2", isMain: false },
      { label: "Penegasan Ulang", isMain: true },
    ],
    cue1: "Umum → Khusus → Umum",
    cue2: "(Akhir menegaskan awal)",
    insight:
      "Paragraf campuran membuka dengan kalimat utama dan menegaskan kembali inti yang sama dengan redaksi berbeda di kalimat penutup.",
  },
];

function EydSentenceXrayDiagram({ title }: { title: string }) {
  const [mode, setMode] = useState<"kalimat" | "paragraf">("kalimat");
  const [activePara, setActivePara] = useState<"deduktif" | "induktif" | "campuran">("deduktif");

  const selectedPara =
    PARAGRAPH_PATTERNS.find((p) => p.id === activePara) ?? PARAGRAPH_PATTERNS[0];

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Pilih mode diagram EYD V"
          value={mode}
          onChange={setMode}
          options={[
            { value: "kalimat", label: "Kalimat Efektif (X-Ray)" },
            { value: "paragraf", label: "Letak Gagasan Utama" },
          ]}
        />
      </div>

      <svg
        viewBox="0 0 640 274"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        {mode === "kalimat" ? (
          <>
            {/* TOP: FLAWED SENTENCE */}
            <rect
              x={16}
              y={14}
              width={608}
              height={114}
              rx={14}
              fill="currentColor"
              fillOpacity={0.07}
              stroke="currentColor"
              strokeOpacity={0.42}
              strokeWidth={1.3}
              className="text-rose-600 dark:text-rose-400"
            />
            <text
              x={30}
              y={34}
              fontSize={10}
              fontWeight={800}
              letterSpacing="0.05em"
              className="fill-rose-700 dark:fill-rose-300"
            >
              KALIMAT TIDAK EFEKTIF (X SALAH STRUKTUR &amp; BOROS KATA)
            </text>

            {/* Token 1: Bagi */}
            <rect
              x={30}
              y={45}
              width={72}
              height={34}
              rx={8}
              fill="currentColor"
              fillOpacity={0.18}
              stroke="currentColor"
              strokeWidth={1.6}
              className="text-rose-600 dark:text-rose-400"
            />
            <text x={66} y={67} fill={C.ink} fontSize={13} fontWeight={800} textAnchor="middle">
              Bagi
            </text>
            <line x1={36} y1={83} x2={96} y2={83} strokeWidth={2.5} className="stroke-rose-600 dark:stroke-rose-400" />
            <text x={66} y={98} fontSize={9.5} fontWeight={800} textAnchor="middle" className="fill-rose-700 dark:fill-rose-300">
              Preposisi!
            </text>
            <text x={66} y={112} fontSize={9.2} fontWeight={700} textAnchor="middle" className="fill-rose-700 dark:fill-rose-300">
              Subjek hilang
            </text>

            {/* Token 2: para */}
            <rect
              x={112}
              y={45}
              width={72}
              height={34}
              rx={8}
              fill="currentColor"
              fillOpacity={0.18}
              stroke="currentColor"
              strokeWidth={1.6}
              className="text-rose-600 dark:text-rose-400"
            />
            <text x={148} y={67} fill={C.ink} fontSize={13} fontWeight={800} textAnchor="middle">
              para
            </text>
            <line x1={118} y1={83} x2={178} y2={83} strokeWidth={2.5} className="stroke-rose-600 dark:stroke-rose-400" />
            <text x={148} y={98} fontSize={9.5} fontWeight={800} textAnchor="middle" className="fill-rose-700 dark:fill-rose-300">
              Boros kata
            </text>
            <text x={148} y={112} fontSize={9.2} fontWeight={700} textAnchor="middle" className="fill-rose-700 dark:fill-rose-300">
              Pleonasme
            </text>

            {/* Token 3: peserta ujian */}
            <rect x={194} y={45} width={158} height={34} rx={8} fill={C.card} stroke={C.lineStrong} strokeWidth={1.2} />
            <text x={273} y={67} fill={C.ink} fontSize={13} fontWeight={700} textAnchor="middle">
              peserta ujian
            </text>
            <text x={273} y={98} fill={C.sec} fontSize={9.2} fontWeight={700} textAnchor="middle">
              Tertutup kata &quot;Bagi&quot;
            </text>
            <text x={273} y={112} fill={C.mut} fontSize={9} fontWeight={600} textAnchor="middle">
              (gagal jadi Subjek)
            </text>

            {/* Token 4: diwajibkan hadir */}
            <rect x={362} y={45} width={246} height={34} rx={8} fill={C.card} stroke={C.lineStrong} strokeWidth={1.2} />
            <text x={485} y={67} fill={C.ink} fontSize={13} fontWeight={700} textAnchor="middle">
              diwajibkan hadir tepat waktu.
            </text>
            <text x={485} y={98} fill={C.sec} fontSize={9.2} fontWeight={700} textAnchor="middle">
              Pasif bertele-tele
            </text>
            <text x={485} y={112} fill={C.mut} fontSize={9} fontWeight={600} textAnchor="middle">
              (ringkas jadi &quot;wajib hadir&quot;)
            </text>

            {/* Center Fix Pill */}
            <rect x={176} y={133} width={288} height={22} rx={11} fill={C.card} stroke={C.phaseBorder} strokeWidth={1.3} />
            <text x={320} y={147} fill={C.phase} fontSize={9.8} fontWeight={800} textAnchor="middle">
              Perbaikan: Hapus &quot;Bagi&quot; &amp; &quot;para&quot; + ringkas predikat
            </text>

            {/* BOTTOM: CORRECTED EFFECTIVE SENTENCE */}
            <rect
              x={16}
              y={162}
              width={608}
              height={100}
              rx={14}
              fill="currentColor"
              fillOpacity={0.07}
              stroke="currentColor"
              strokeOpacity={0.42}
              strokeWidth={1.3}
              className="text-emerald-600 dark:text-emerald-400"
            />
            <text
              x={30}
              y={182}
              fontSize={10}
              fontWeight={800}
              letterSpacing="0.05em"
              className="fill-emerald-700 dark:fill-emerald-300"
            >
              KALIMAT EFEKTIF (BENAR: STRUKTUR S-P-K JELAS &amp; HEMAT)
            </text>

            {/* S Card */}
            <rect
              x={32}
              y={193}
              width={194}
              height={54}
              rx={10}
              fill={C.card}
              stroke="currentColor"
              strokeWidth={1.6}
              className="text-emerald-600 dark:text-emerald-400"
            />
            <text x={129} y={211} fontSize={9.5} fontWeight={800} textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300">
              S (SUBJEK)
            </text>
            <text x={129} y={234} fill={C.ink} fontSize={13.5} fontWeight={800} textAnchor="middle">
              Peserta ujian
            </text>

            {/* P Card */}
            <rect
              x={240}
              y={193}
              width={172}
              height={54}
              rx={10}
              fill={C.card}
              stroke="currentColor"
              strokeWidth={1.6}
              className="text-sky-600 dark:text-sky-400"
            />
            <text x={326} y={211} fontSize={9.5} fontWeight={800} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300">
              P (PREDIKAT)
            </text>
            <text x={326} y={234} fill={C.ink} fontSize={13.5} fontWeight={800} textAnchor="middle">
              wajib hadir
            </text>

            {/* K Card */}
            <rect
              x={426}
              y={193}
              width={182}
              height={54}
              rx={10}
              fill={C.card}
              stroke="currentColor"
              strokeWidth={1.6}
              className="text-amber-600 dark:text-amber-400"
            />
            <text x={517} y={211} fontSize={9.5} fontWeight={800} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300">
              K (KETERANGAN)
            </text>
            <text x={517} y={234} fill={C.ink} fontSize={13.5} fontWeight={800} textAnchor="middle">
              tepat waktu.
            </text>
          </>
        ) : (
          <>
            {PARAGRAPH_PATTERNS.map((pat, idx) => {
              const x = 16 + idx * 207;
              const cx = x + 97;
              const isActive = pat.id === activePara;
              return (
                <g
                  key={pat.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Pola paragraf ${pat.title}: ${pat.subtitle}`}
                  onClick={() => setActivePara(pat.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActivePara(pat.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <rect
                    x={x}
                    y={14}
                    width={194}
                    height={246}
                    rx={14}
                    fill={C.card}
                    stroke={isActive ? C.phase : C.lineStrong}
                    strokeWidth={isActive ? 2.2 : 1.2}
                  />
                  <text
                    x={cx}
                    y={38}
                    fill={isActive ? C.phase : C.ink}
                    fontSize={12.5}
                    fontWeight={800}
                    textAnchor="middle"
                  >
                    {pat.title}
                  </text>
                  <text x={cx} y={54} fill={C.sec} fontSize={10} fontWeight={700} textAnchor="middle">
                    {pat.subtitle}
                  </text>

                  {/* 4 Sentence Bars */}
                  {pat.bars.map((bar, bIdx) => {
                    const by = 68 + bIdx * 30;
                    return (
                      <g key={bIdx}>
                        <rect
                          x={x + 16}
                          y={by}
                          width={162}
                          height={22}
                          rx={6}
                          fill={bar.isMain ? C.phase : C.ctrl}
                          stroke={bar.isMain ? C.phase : C.line}
                          strokeWidth={1}
                        />
                        <text
                          x={cx}
                          y={by + 14.5}
                          fill={bar.isMain ? C.card : C.sec}
                          fontSize={9.5}
                          fontWeight={bar.isMain ? 800 : 600}
                          textAnchor="middle"
                        >
                          {bar.label}
                        </text>
                      </g>
                    );
                  })}

                  {/* Bottom Signal Box */}
                  <rect x={x + 14} y={196} width={166} height={50} rx={9} fill={C.ctrl} stroke={C.line} />
                  <text x={cx} y={212} fill={C.mut} fontSize={8.8} fontWeight={800} textAnchor="middle">
                    PENANDA CEPAT
                  </text>
                  <text x={cx} y={226} fill={C.ink} fontSize={9.5} fontWeight={800} textAnchor="middle">
                    {pat.cue1}
                  </text>
                  <text x={cx} y={240} fill={C.sec} fontSize={9} fontWeight={600} textAnchor="middle">
                    {pat.cue2}
                  </text>
                </g>
              );
            })}
          </>
        )}
      </svg>

      <InsightBox
        badge={mode === "kalimat" ? "Aturan Emas Kalimat Efektif" : `Pola ${selectedPara.title}`}
        tone={mode === "kalimat" ? "ok" : "phase"}
      >
        {mode === "kalimat"
          ? "Jangan pernah meletakkan preposisi (bagi, untuk, kepada, di, dalam) tepat sebelum Subjek karena mengubah Subjek menjadi Keterangan! Hindari pula jamak ganda seperti 'para peserta-peserta'."
          : selectedPara.insight}
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   21. TKP SCORE LADDER (SKOR 1 KE 5)
   ============================================================================ */
interface TkpRungItem {
  score: number;
  barTopLabel: string;
  barBotLabel: string;
  title: string;
  descLine1: string;
  descLine2: string;
  exLine1: string;
  exLine2: string;
  exLine3: string;
  verdictShort: string;
  insight: string;
  height: number;
  toneClass: string;
  fillClass: string;
}

const TKP_RUNGS: TkpRungItem[] = [
  {
    score: 1,
    barTopLabel: "Pasif /",
    barBotLabel: "Hindar",
    title: "Pasif / Langgar SOP",
    descLine1: "Menghindar dari masalah, apatis,",
    descLine2: "atau melanggar prosedur kerja.",
    exLine1: "Membiarkan antrean menumpuk",
    exLine2: "dan tetap menutup loket tepat",
    exLine3: "jam istirahat tanpa penjelasan.",
    verdictShort: "Merugikan publik & etika ASN.",
    insight:
      "Opsi Skor 1 selalu berciri apatis, egois, menyalahgunakan wewenang, atau memutus layanan tanpa solusi.",
    height: 68,
    toneClass: "text-rose-600 dark:text-rose-400",
    fillClass: "fill-rose-700 dark:fill-rose-300",
  },
  {
    score: 2,
    barTopLabel: "Emosi /",
    barBotLabel: "Lempar",
    title: "Emosional / Lempar",
    descLine1: "Bereaksi defensif, menyalahkan",
    descLine2: "warga, atau melempar ke rekan.",
    exLine1: "Menegur warga agar tidak ribut",
    exLine2: "dan meminta mereka pindah ke",
    exLine3: "loket petugas lain saja.",
    verdictShort: "Tidak empatik & lepas tanggung.",
    insight:
      "Opsi Skor 2 tampak seperti merespons, tetapi bernada defensif, menyalahkan pemohon, atau melempar tugas begitu saja.",
    height: 102,
    toneClass: "text-orange-600 dark:text-orange-400",
    fillClass: "fill-orange-700 dark:fill-orange-300",
  },
  {
    score: 3,
    barTopLabel: "Formal /",
    barBotLabel: "Minimal",
    title: "Formalistik Minimal",
    descLine1: "Patuh aturan sebatas kewajiban",
    descLine2: "minimal tanpa inisiatif solusi.",
    exLine1: "Tetap melayani sesuai urutan",
    exLine2: "biasa tanpa memberi informasi",
    exLine3: "estimasi atau koordinasi tim.",
    verdictShort: "Aman SOP, tetapi kaku & lambat.",
    insight:
      "Opsi Skor 3 sering mengecoh karena terdengar 'patuh aturan', namun tidak menawarkan solusi tambahan maupun perbaikan layanan.",
    height: 136,
    toneClass: "text-amber-600 dark:text-amber-400",
    fillClass: "fill-amber-700 dark:fill-amber-300",
  },
  {
    score: 4,
    barTopLabel: "Tanggap",
    barBotLabel: "Reaktif",
    title: "Responsif Individu",
    descLine1: "Ramah dan membantu langsung,",
    descLine2: "tetapi masih bersifat reaktif.",
    exLine1: "Meminta maaf dengan ramah",
    exLine2: "dan bekerja lebih cepat sendiri",
    exLine3: "agar antrean segera berkurang.",
    verdictShort: "Baik, tetapi belum sistemik.",
    insight:
      "Pembeda Skor 4 vs Skor 5: Skor 4 hanya menyelesaikan masalah secara reaktif dan sendirian tanpa koordinasi sistem/tim.",
    height: 170,
    toneClass: "text-sky-600 dark:text-sky-400",
    fillClass: "fill-sky-700 dark:fill-sky-300",
  },
  {
    score: 5,
    barTopLabel: "Proaktif",
    barBotLabel: "Solutif",
    title: "Proaktif & Sistemik",
    descLine1: "Solutif, empatik, kolaboratif,",
    descLine2: "dan perbaiki sistem layanan.",
    exLine1: "Sampaikan estimasi ramah, atur",
    exLine2: "prioritas rentan & koordinasi",
    exLine3: "loket bantu bersama tim.",
    verdictShort: "Layanan prima + kolaborasi tim!",
    insight:
      "Rumus Skor 5 TKP: Pilih opsi yang PROAKTIF + SOLUTIF + PATUH ETIKA/SOP + berorientasi dampak luas (layanan publik & kolaborasi tim).",
    height: 204,
    toneClass: "text-emerald-600 dark:text-emerald-400",
    fillClass: "fill-emerald-700 dark:fill-emerald-300",
  },
];

function TkpScoreLadderDiagram({ title }: { title: string }) {
  const [selectedScore, setSelectedScore] = useState<number>(5);
  const active = TKP_RUNGS.find((r) => r.score === selectedScore) ?? TKP_RUNGS[4];
  const baseY = 248;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Pilih tingkat skor TKP 1 sampai 5"
          value={String(selectedScore)}
          onChange={(v) => setSelectedScore(Number(v))}
          options={TKP_RUNGS.map((r) => ({
            value: String(r.score),
            label: `Skor ${r.score}`,
          }))}
        />
      </div>

      <svg
        viewBox="0 0 640 278"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        {/* Dashed Target Line at Score 5 */}
        <line x1={18} y1={44} x2={370} y2={44} stroke={C.line} strokeWidth={1.2} strokeDasharray="4 4" />
        <text x={22} y={36} fill={C.mut} fontSize={9.5} fontWeight={800} letterSpacing="0.05em">
          GRADASI PERILAKU TKP (SKOR 1 KE 5)
        </text>
        <text
          x={337}
          y={36}
          fontSize={9.2}
          fontWeight={800}
          textAnchor="middle"
          className="fill-emerald-700 dark:fill-emerald-300"
        >
          TARGET 5
        </text>

        {/* Base Floor Line */}
        <line x1={16} y1={baseY} x2={372} y2={baseY} stroke={C.lineStrong} strokeWidth={1.5} />

        {/* 5 Ascending Clickable Steps */}
        {TKP_RUNGS.map((rung, idx) => {
          const bx = 18 + idx * 72;
          const by = baseY - rung.height;
          const cx = bx + 31;
          const isActive = rung.score === selectedScore;
          return (
            <g
              key={rung.score}
              role="button"
              tabIndex={0}
              aria-label={`Skor ${rung.score}: ${rung.title}`}
              onClick={() => setSelectedScore(rung.score)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedScore(rung.score);
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x={bx}
                y={by}
                width={62}
                height={rung.height}
                rx={10}
                fill={isActive ? C.phase : "currentColor"}
                fillOpacity={isActive ? 1 : 0.12}
                stroke={isActive ? C.phase : "currentColor"}
                strokeOpacity={isActive ? 1 : 0.5}
                strokeWidth={isActive ? 2.2 : 1.3}
                className={isActive ? "" : rung.toneClass}
              />
              <text
                x={cx}
                y={by + 25}
                fill={isActive ? C.card : C.ink}
                fontSize={17}
                fontWeight={800}
                textAnchor="middle"
                style={TABULAR_STYLE}
              >
                {rung.score}
              </text>
              <text
                x={cx}
                y={by + 42}
                fill={isActive ? C.card : C.sec}
                fillOpacity={isActive ? 0.92 : 1}
                fontSize={8.8}
                fontWeight={700}
                textAnchor="middle"
              >
                {rung.barTopLabel}
              </text>
              <text
                x={cx}
                y={by + 54}
                fill={isActive ? C.card : C.sec}
                fillOpacity={isActive ? 0.92 : 1}
                fontSize={8.8}
                fontWeight={700}
                textAnchor="middle"
              >
                {rung.barBotLabel}
              </text>
              <text
                x={cx}
                y={266}
                fill={isActive ? C.phase : C.mut}
                fontSize={9.5}
                fontWeight={isActive ? 800 : 700}
                textAnchor="middle"
                style={TABULAR_STYLE}
              >
                Skor {rung.score}
              </text>
            </g>
          );
        })}

        {/* Right Detail Panel */}
        <rect
          x={384}
          y={18}
          width={240}
          height={248}
          rx={14}
          fill={C.card}
          stroke={C.phaseBorder}
          strokeWidth={1.4}
        />
        <text x={398} y={39} fill={C.phase} fontSize={9.8} fontWeight={800} style={TABULAR_STYLE}>
          PROFIL OPSI SKOR {active.score} / 5
        </text>
        <text x={398} y={60} fill={C.ink} fontSize={13.5} fontWeight={800}>
          {active.title}
        </text>
        <text x={398} y={78} fill={C.sec} fontSize={9.8} fontWeight={600}>
          {active.descLine1}
        </text>
        <text x={398} y={93} fill={C.sec} fontSize={9.8} fontWeight={600}>
          {active.descLine2}
        </text>

        {/* Concrete Option Example Box */}
        <rect
          x={396}
          y={106}
          width={216}
          height={86}
          rx={10}
          fill="currentColor"
          fillOpacity={0.1}
          stroke="currentColor"
          strokeOpacity={0.45}
          strokeWidth={1.2}
          className={active.toneClass}
        />
        <text x={406} y={123} fontSize={9} fontWeight={800} className={active.fillClass}>
          CONTOH OPSI (ANTREAN LOKET)
        </text>
        <text x={406} y={141} fill={C.ink} fontSize={9.6} fontWeight={700}>
          {active.exLine1}
        </text>
        <text x={406} y={156} fill={C.ink} fontSize={9.6} fontWeight={700}>
          {active.exLine2}
        </text>
        <text x={406} y={171} fill={C.ink} fontSize={9.6} fontWeight={700}>
          {active.exLine3}
        </text>

        {/* Bottom Verdict Box */}
        <rect x={396} y={202} width={216} height={50} rx={10} fill={C.ctrl} stroke={C.line} />
        <text x={406} y={219} fill={C.mut} fontSize={8.8} fontWeight={800}>
          KUNCI PEMBEDA SKOR
        </text>
        <text x={406} y={237} fill={C.ink} fontSize={9.8} fontWeight={800}>
          {active.verdictShort}
        </text>
      </svg>

      <InsightBox
        badge={`Skor ${active.score}: ${active.title}`}
        tone={active.score === 5 ? "ok" : active.score <= 2 ? "trap" : "phase"}
      >
        {active.insight}
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   22. TKP DIGITAL SHIELD & ANTI-RADIKALISME RESPONSE PROTOCOL
   ============================================================================ */
interface ShieldStepItem {
  num: number;
  title1: string;
  title2: string;
  sub1: string;
  sub2: string;
  doLine1: string;
  doLine2: string;
  avoidLine1: string;
  avoidLine2: string;
  insight: string;
}

const SHIELD_RADIKALISME_STEPS: ShieldStepItem[] = [
  {
    num: 1,
    title1: "Tahan Emosi",
    title2: "& Cek Fakta",
    sub1: "Saring sebelum",
    sub2: "bereaksi / share",
    doLine1: "Verifikasi sumber berita ke kanal resmi",
    doLine2: "sebelum merespons pesan bermuatan SARA.",
    avoidLine1: "Langsung terpancing debat panas",
    avoidLine2: "atau membalas dengan hinaan.",
    insight:
      "Langkah 1 Anti-Radikalisme: ASN wajib tenang, objektif, dan memverifikasi kebenaran informasi sebelum bertindak.",
  },
  {
    num: 2,
    title1: "Klarifikasi",
    title2: "Santun",
    sub1: "Berbasis Pancasila",
    sub2: "& aturan ASN",
    doLine1: "Luruskan informasi secara santun dengan",
    doLine2: "data valid serta nilai persatuan Pancasila.",
    avoidLine1: "Diam acuh membiarkan fitnah",
    avoidLine2: "atau mempermalukan rekan di publik.",
    insight:
      "Langkah 2: Klarifikasi persuasif berbasis data dan Pancasila mencegah polarisasi tanpa memicu konflik horizontal baru.",
  },
  {
    num: 3,
    title1: "Cegah Sebar",
    title2: "di Grup",
    sub1: "Putus rantai",
    sub2: "konten provokatif",
    doLine1: "Imbau anggota grup tidak meneruskan",
    doLine2: "konten intoleran & jaga netralitas ASN.",
    avoidLine1: "Ikut meneruskan pesan berantai",
    avoidLine2: "demi 'sekadar info' tanpa cek fakta.",
    insight:
      "Langkah 3: Memutus distribusi hoaks SARA di grup kerja merupakan wujud nyata peran ASN sebagai perekat dan pemersatu bangsa.",
  },
  {
    num: 4,
    title1: "Eskalasi",
    title2: "Jalur Resmi",
    sub1: "Lapor pimpinan /",
    sub2: "PPID / kanal resmi",
    doLine1: "Laporkan indikasi paham radikal terstruktur",
    doLine2: "ke atasan berwenang, PPID, atau kanal resmi.",
    avoidLine1: "Main hakim sendiri, menyebar",
    avoidLine2: "identitas pribadi, atau menutupi.",
    insight:
      "Langkah 4: Jika konten mengarah pada radikalisme atau ujaran kebencian terorganisasi, eskalasikan sesuai prosedur formal instansi.",
  },
];

const SHIELD_DIGITAL_STEPS: ShieldStepItem[] = [
  {
    num: 1,
    title1: "Verifikasi",
    title2: "Tautan & TTE",
    sub1: "Cek domain .go.id",
    sub2: "& anti-phishing",
    doLine1: "Pastikan alamat resmi .go.id, cek TTE,",
    doLine2: "dan hindari tautan mencurigakan/file .apk.",
    avoidLine1: "Mengklik tautan hadiah atau",
    avoidLine2: "mengisi OTP di formulir tak resmi.",
    insight:
      "Langkah 1 Keamanan Siber: Verifikasi tautan, lampiran, dan Tanda Tangan Elektronik (TTE) mencegah kebocoran akses sistem SPBE.",
  },
  {
    num: 2,
    title1: "Lindungi Data",
    title2: "UU PDP",
    sub1: "Jaga NIK, sandi",
    sub2: "& dokumen dinas",
    doLine1: "Lindungi NIK, data pemohon, & akun kerja",
    doLine2: "sesuai UU Pelindungan Data Pribadi (UU PDP).",
    avoidLine1: "Berbagi kata sandi akun dinas",
    avoidLine2: "atau unggah KTP warga ke grup publik.",
    insight:
      "Langkah 2 UU PDP: Data pribadi warga dan kredensial ASN bersifat rahasia; dilarang dibagikan melalui kanal tidak terenkripsi.",
  },
  {
    num: 3,
    title1: "Bantu Rekan",
    title2: "Adaptasi TIK",
    sub1: "Dampingi kolega",
    sub2: "tanpa mencela",
    doLine1: "Ajari rekan senior menggunakan aplikasi",
    doLine2: "SPBE secara sabar & buat panduan ringkas.",
    avoidLine1: "Mengerjakan semua tugas rekan",
    avoidLine2: "terus-menerus atau meremehkannya.",
    insight:
      "Langkah 3 Adaptasi TIK: Skor 5 selalu menggabungkan kemauan belajar mandiri dengan kesediaan mendampingi tim agar sama-sama mahir.",
  },
  {
    num: 4,
    title1: "Layanan",
    title2: "Inklusif",
    sub1: "Bantu lansia &",
    sub2: "warga non-digital",
    doLine1: "Sediakan meja pendampingan / opsi bantu",
    doLine2: "bagi warga lansia dan disabilitas di loket.",
    avoidLine1: "Menolak warga tanpa ponsel pintar",
    avoidLine2: "secara kaku atas nama digitalisasi.",
    insight:
      "Langkah 4 SPBE Inklusif: Transformasi digital tidak boleh menyingkirkan kelompok rentan; ASN tetap wajib memberi akses bantu yang ramah.",
  },
];

function TkpDigitalShieldDiagram({ title }: { title: string }) {
  const uid = useId();
  const [mode, setMode] = useState<"radikalisme" | "digital">("radikalisme");
  const [stepIdx, setStepIdx] = useState<number>(0);

  const steps = mode === "radikalisme" ? SHIELD_RADIKALISME_STEPS : SHIELD_DIGITAL_STEPS;
  const activeStep = steps[stepIdx] ?? steps[0];
  const arrPhase = `sh-p-${uid}`;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Pilih protokol TKP"
          value={mode}
          onChange={(next) => {
            setMode(next);
            setStepIdx(0);
          }}
          options={[
            { value: "radikalisme", label: "Anti-Radikalisme & Hoaks SARA" },
            { value: "digital", label: "TIK, SPBE & UU PDP" },
          ]}
        />
      </div>

      <svg
        viewBox="0 0 640 264"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        <defs>
          <marker id={arrPhase} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={6} markerHeight={6} orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" fill={C.phase} />
          </marker>
        </defs>

        <text x={18} y={26} fill={C.phase} fontSize={10.2} fontWeight={800} letterSpacing="0.04em">
          {mode === "radikalisme"
            ? "PROTOKOL SKOR 5: HADAPI HOAKS SARA & PAHAM INTOLERAN (KLIK LANGKAH 1-4)"
            : "PROTOKOL SKOR 5: KEAMANAN SIBER, UU PDP & SPBE INKLUSIF (KLIK LANGKAH 1-4)"}
        </text>

        {/* 4 Connected Step Cards */}
        {steps.map((st, idx) => {
          const x = 16 + idx * 157;
          const cx = x + 68;
          const isActive = idx === stepIdx;
          return (
            <g key={st.num}>
              <g
                role="button"
                tabIndex={0}
                aria-label={`Langkah ${st.num}: ${st.title1} ${st.title2}`}
                onClick={() => setStepIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setStepIdx(idx);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  x={x}
                  y={40}
                  width={136}
                  height={122}
                  rx={12}
                  fill={isActive ? C.phase : C.ctrl}
                  stroke={isActive ? C.phase : C.lineStrong}
                  strokeWidth={isActive ? 2.2 : 1.2}
                />
                <circle
                  cx={cx}
                  cy={62}
                  r={12}
                  fill={isActive ? C.card : C.card}
                  fillOpacity={isActive ? 0.94 : 0.9}
                />
                <text
                  x={cx}
                  y={66}
                  fill={isActive ? C.ink : C.phase}
                  fontSize={11.5}
                  fontWeight={800}
                  textAnchor="middle"
                  style={TABULAR_STYLE}
                >
                  {st.num}
                </text>
                <text
                  x={cx}
                  y={92}
                  fill={isActive ? C.card : C.ink}
                  fontSize={10.8}
                  fontWeight={800}
                  textAnchor="middle"
                >
                  {st.title1}
                </text>
                <text
                  x={cx}
                  y={107}
                  fill={isActive ? C.card : C.ink}
                  fontSize={10.8}
                  fontWeight={800}
                  textAnchor="middle"
                >
                  {st.title2}
                </text>
                <text
                  x={cx}
                  y={128}
                  fill={isActive ? C.card : C.sec}
                  fillOpacity={isActive ? 0.9 : 1}
                  fontSize={9}
                  fontWeight={600}
                  textAnchor="middle"
                >
                  {st.sub1}
                </text>
                <text
                  x={cx}
                  y={142}
                  fill={isActive ? C.card : C.sec}
                  fillOpacity={isActive ? 0.9 : 1}
                  fontSize={9}
                  fontWeight={600}
                  textAnchor="middle"
                >
                  {st.sub2}
                </text>
              </g>

              {idx < steps.length - 1 && (
                <line
                  x1={x + 139}
                  y1={101}
                  x2={x + 153}
                  y2={101}
                  stroke={C.phase}
                  strokeWidth={2}
                  markerEnd={`url(#${arrPhase})`}
                />
              )}
            </g>
          );
        })}

        {/* Bottom Left: Skor 5 Do-Box */}
        <rect
          x={16}
          y={176}
          width={328}
          height={74}
          rx={12}
          fill="currentColor"
          fillOpacity={0.1}
          stroke="currentColor"
          strokeOpacity={0.42}
          strokeWidth={1.2}
          className="text-emerald-600 dark:text-emerald-400"
        />
        <text
          x={30}
          y={195}
          fontSize={9.5}
          fontWeight={800}
          className="fill-emerald-700 dark:fill-emerald-300"
        >
          TINDAKAN SKOR 5 (LANGKAH {activeStep.num})
        </text>
        <text x={30} y={214} fill={C.ink} fontSize={10.2} fontWeight={700}>
          {activeStep.doLine1}
        </text>
        <text x={30} y={231} fill={C.sec} fontSize={9.8} fontWeight={600}>
          {activeStep.doLine2}
        </text>

        {/* Bottom Right: Avoid Box */}
        <rect
          x={356}
          y={176}
          width={267}
          height={74}
          rx={12}
          fill="currentColor"
          fillOpacity={0.1}
          stroke="currentColor"
          strokeOpacity={0.42}
          strokeWidth={1.2}
          className="text-rose-600 dark:text-rose-400"
        />
        <text
          x={370}
          y={195}
          fontSize={9.5}
          fontWeight={800}
          className="fill-rose-700 dark:fill-rose-300"
        >
          HINDARI (JEBAKAN SKOR 1-2)
        </text>
        <text x={370} y={214} fill={C.ink} fontSize={9.8} fontWeight={700}>
          {activeStep.avoidLine1}
        </text>
        <text x={370} y={231} fill={C.sec} fontSize={9.5} fontWeight={600}>
          {activeStep.avoidLine2}
        </text>
      </svg>

      <InsightBox badge={`Langkah ${activeStep.num}: ${activeStep.title1} ${activeStep.title2}`} tone="ok">
        {activeStep.insight}
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   23. AKHLAK BUMN 6-PILLAR HEXAGON HONEYCOMB
   ============================================================================ */
interface AkhlakPillarItem {
  id: string;
  index: number;
  letter: string;
  name: string;
  nameUpper: string;
  cx: number;
  cy: number;
  commitmentLine1: string;
  commitmentLine2: string;
  cue1: string;
  cue2: string;
  cue3: string;
  contrastPair: string;
  contrastLine1: string;
  contrastLine2: string;
  insight: string;
}

const AKHLAK_PILLARS: AkhlakPillarItem[] = [
  {
    id: "amanah",
    index: 1,
    letter: "A",
    name: "Amanah",
    nameUpper: "AMANAH",
    cx: 74,
    cy: 76,
    commitmentLine1: "Memegang teguh kepercayaan",
    commitmentLine2: "yang diberikan perusahaan.",
    cue1: "Penuhi janji & komitmen kerja",
    cue2: "Bertanggung jawab atas hasil",
    cue3: "Pegang teguh etika & moral",
    contrastPair: "AMANAH VS LOYAL",
    contrastLine1: "Amanah = jujur, integritas & etika.",
    contrastLine2: "Loyal = jaga nama baik & rahasia.",
    insight:
      "Amanah adalah pondasi integritas di BUMN: menepati janji, transparan atas risiko/kesalahan, dan menolak kompromi etika meski ditekan target.",
  },
  {
    id: "kompeten",
    index: 2,
    letter: "K",
    name: "Kompeten",
    nameUpper: "KOMPETEN",
    cx: 168,
    cy: 76,
    commitmentLine1: "Terus belajar dan",
    commitmentLine2: "mengembangkan kapabilitas.",
    cue1: "Tingkatkan keahlian diri terus",
    cue2: "Membantu rekan lain belajar",
    cue3: "Tuntaskan tugas mutu terbaik",
    contrastPair: "KOMPETEN VS ADAPTIF",
    contrastLine1: "Kompeten = keahlian & mutu kerja.",
    contrastLine2: "Adaptif = sigap berubah & inovasi.",
    insight:
      "Kompeten mencakup upgrade skill mandiri, berbagi ilmu kepada rekan kerja, serta menuntaskan pekerjaan dengan standar kualitas tertinggi.",
  },
  {
    id: "harmonis",
    index: 3,
    letter: "H",
    name: "Harmonis",
    nameUpper: "HARMONIS",
    cx: 262,
    cy: 76,
    commitmentLine1: "Saling peduli dan",
    commitmentLine2: "menghargai perbedaan.",
    cue1: "Hargai setiap latar belakang",
    cue2: "Suka menolong orang lain",
    cue3: "Bangun iklim kerja kondusif",
    contrastPair: "HARMONIS VS KOLABORATIF",
    contrastLine1: "Harmonis = iklim nyaman & empati.",
    contrastLine2: "Kolaboratif = sinergi lintas unit.",
    insight:
      "Harmonis berfokus pada rasa saling menghargai, empati terhadap keberagaman, dan meredam gesekan agar suasana kerja tetap kondusif.",
  },
  {
    id: "loyal",
    index: 4,
    letter: "L",
    name: "Loyal",
    nameUpper: "LOYAL",
    cx: 121,
    cy: 162,
    commitmentLine1: "Berdedikasi dan mengutamakan",
    commitmentLine2: "kepentingan bangsa & negara.",
    cue1: "Jaga nama baik BUMN & negara",
    cue2: "Rela berkorban untuk target tim",
    cue3: "Patuh pimpinan sesuai hukum",
    contrastPair: "LOYAL VS AMANAH",
    contrastLine1: "Loyal bukan tutup pelanggaran!",
    contrastLine2: "Taat aturan & rahasia korporasi.",
    insight:
      "Jebakan RBB BUMN: Loyalitas berarti menjaga rahasia dan reputasi korporasi/NKRI, BUKAN membela atasan yang melanggar hukum atau GCG.",
  },
  {
    id: "adaptif",
    index: 5,
    letter: "A",
    name: "Adaptif",
    nameUpper: "ADAPTIF",
    cx: 215,
    cy: 162,
    commitmentLine1: "Terus berinovasi dan antusias",
    commitmentLine2: "menghadapi perubahan.",
    cue1: "Cepat sesuaikan diri berubah",
    cue2: "Perbaikan terus ikut teknologi",
    cue3: "Bertindak proaktif cari peluang",
    contrastPair: "ADAPTIF VS KOMPETEN",
    contrastLine1: "Adaptif = respons perubahan baru.",
    contrastLine2: "Kompeten = kedalaman mutu kerja.",
    insight:
      "Adaptif diuji lewat skenario perubahan sistem, regulasi, atau target mendadak: pilih opsi yang proaktif bereksperimen dan mencari inovasi.",
  },
  {
    id: "kolaboratif",
    index: 6,
    letter: "K",
    name: "Kolaboratif",
    nameUpper: "KOLABORATIF",
    cx: 309,
    cy: 162,
    commitmentLine1: "Membangun kerja sama",
    commitmentLine2: "yang sinergis lintas pihak.",
    cue1: "Beri ruang pihak berkontribusi",
    cue2: "Terbuka sinergi nilai tambah",
    cue3: "Gerakkan sumber daya bersama",
    contrastPair: "KOLABORATIF VS HARMONIS",
    contrastLine1: "Kolaboratif = sinergi & bagi peran.",
    contrastLine2: "Harmonis = peduli & hargai beda.",
    insight:
      "Kolaboratif menekankan sinergi lintas divisi atau mitra eksternal untuk menghasilkan nilai tambah bersama dan menghapus ego sektoral.",
  },
];

function hexPoints(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const deg = 60 * i - 30;
    const rad = (Math.PI / 180) * deg;
    const px = cx + r * Math.cos(rad);
    const py = cy + r * Math.sin(rad);
    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }
  return pts.join(" ");
}

function AkhlakHexDiagram({ title }: { title: string }) {
  const [selectedId, setSelectedId] = useState<string>("amanah");
  const active = AKHLAK_PILLARS.find((p) => p.id === selectedId) ?? AKHLAK_PILLARS[0];

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Pilih pilar AKHLAK BUMN"
          value={selectedId}
          onChange={setSelectedId}
          options={AKHLAK_PILLARS.map((p) => ({
            value: p.id,
            label: `${p.letter}: ${p.name}`,
          }))}
        />
      </div>

      <svg
        viewBox="0 0 640 278"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        {/* Subtle Background Container for Honeycomb */}
        <rect x={14} y={18} width={342} height={246} rx={14} fill={C.ctrl} stroke={C.line} strokeWidth={1.1} />

        {/* Connecting Network Lines */}
        <g stroke={C.lineStrong} strokeWidth={1.2} strokeDasharray="3 3" opacity={0.6}>
          <line x1={74} y1={76} x2={262} y2={76} />
          <line x1={121} y1={162} x2={309} y2={162} />
          <line x1={74} y1={76} x2={121} y2={162} />
          <line x1={168} y1={76} x2={121} y2={162} />
          <line x1={168} y1={76} x2={215} y2={162} />
          <line x1={262} y1={76} x2={215} y2={162} />
          <line x1={262} y1={76} x2={309} y2={162} />
        </g>

        {/* 6 Clickable Hexagons */}
        {AKHLAK_PILLARS.map((p) => {
          const isActive = p.id === selectedId;
          return (
            <g
              key={p.id}
              role="button"
              tabIndex={0}
              aria-label={`Pilar ${p.name}: ${p.commitmentLine1} ${p.commitmentLine2}`}
              onClick={() => setSelectedId(p.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedId(p.id);
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <polygon
                points={hexPoints(p.cx, p.cy, 44)}
                fill={isActive ? C.phase : C.card}
                stroke={isActive ? C.phase : C.lineStrong}
                strokeWidth={isActive ? 2.4 : 1.4}
              />
              <text
                x={p.cx}
                y={p.cy - 2}
                fill={isActive ? C.card : C.phase}
                fontSize={21}
                fontWeight={800}
                textAnchor="middle"
              >
                {p.letter}
              </text>
              <text
                x={p.cx}
                y={p.cy + 16}
                fill={isActive ? C.card : C.ink}
                fontSize={9.5}
                fontWeight={800}
                textAnchor="middle"
              >
                {p.name}
              </text>
            </g>
          );
        })}

        <text x={185} y={236} fill={C.mut} fontSize={9.5} fontWeight={800} textAnchor="middle">
          SE Menteri BUMN No. SE-7/MBU/07/2020
        </text>
        <text x={185} y={251} fill={C.sec} fontSize={9} fontWeight={600} textAnchor="middle">
          Klik heksagon untuk bedah perilaku &amp; pembedanya
        </text>

        {/* Right Detail Panel */}
        <rect
          x={368}
          y={18}
          width={256}
          height={246}
          rx={14}
          fill={C.card}
          stroke={C.phaseBorder}
          strokeWidth={1.4}
        />
        <text x={382} y={39} fill={C.phase} fontSize={9.8} fontWeight={800} style={TABULAR_STYLE}>
          PILAR {active.index}/6: {active.letter} - {active.nameUpper}
        </text>
        <text x={382} y={59} fill={C.ink} fontSize={11.5} fontWeight={800}>
          {active.commitmentLine1}
        </text>
        <text x={382} y={74} fill={C.ink} fontSize={11.5} fontWeight={800}>
          {active.commitmentLine2}
        </text>

        {/* Behavioral Cues Box */}
        <rect
          x={380}
          y={88}
          width={232}
          height={84}
          rx={10}
          fill="currentColor"
          fillOpacity={0.1}
          stroke="currentColor"
          strokeOpacity={0.42}
          strokeWidth={1.2}
          className="text-emerald-600 dark:text-emerald-400"
        />
        <text
          x={390}
          y={105}
          fontSize={9}
          fontWeight={800}
          className="fill-emerald-700 dark:fill-emerald-300"
        >
          PANDUAN PERILAKU (SOAL RBB)
        </text>
        <text x={390} y={123} fill={C.ink} fontSize={9.4} fontWeight={700}>
          - {active.cue1}
        </text>
        <text x={390} y={139} fill={C.ink} fontSize={9.4} fontWeight={700}>
          - {active.cue2}
        </text>
        <text x={390} y={155} fill={C.ink} fontSize={9.4} fontWeight={700}>
          - {active.cue3}
        </text>

        {/* Jangan Tertukar Box */}
        <rect
          x={380}
          y={182}
          width={232}
          height={68}
          rx={10}
          fill="currentColor"
          fillOpacity={0.1}
          stroke="currentColor"
          strokeOpacity={0.42}
          strokeWidth={1.2}
          className="text-rose-600 dark:text-rose-400"
        />
        <text
          x={390}
          y={199}
          fontSize={9}
          fontWeight={800}
          className="fill-rose-700 dark:fill-rose-300"
        >
          JANGAN TERTUKAR: {active.contrastPair}
        </text>
        <text x={390} y={217} fill={C.ink} fontSize={9.5} fontWeight={700}>
          {active.contrastLine1}
        </text>
        <text x={390} y={233} fill={C.sec} fontSize={9.4} fontWeight={600}>
          {active.contrastLine2}
        </text>
      </svg>

      <InsightBox badge={`Core Value: ${active.name}`} tone="ok">
        {active.insight}
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   24. CAT 100-MINUTE PACING TIMELINE (110 SOAL & 45-SECOND HARD-SKIP RULE)
   ============================================================================ */
interface CatBlockItem {
  id: "tkp" | "twk" | "tiu" | "review";
  code: string;
  headerLabel: string;
  x: number;
  w: number;
  shortMeta: string;
  pgShort: string;
  minutesLabel: string;
  paceLabel: string;
  pgLabel: string;
  tipLine1: string;
  tipLine2: string;
  insight: string;
}

const CAT_TIMELINE_BLOCKS: CatBlockItem[] = [
  {
    id: "tkp",
    code: "TKP",
    headerLabel: "1. TKP (45 SOAL | MENIT 0-33)",
    x: 20,
    w: 194,
    shortMeta: "45 soal | 33 mnt",
    pgShort: "PG 166",
    minutesLabel: "33 menit",
    paceLabel: "~44 dtk",
    pgLabel: "166 / 225",
    tipLine1: "Kerjakan TKP di awal saat pikiran masih segar",
    tipLine2: "agar akurasi baca opsi skor 5 tetap tajam.",
    insight:
      "TKP menyumbang bobot poin terbesar (maks 225, PG Umum 166) dan tanpa nilai 0. Pacing cepat ~44 detik/soal (33 menit) menjaga ritme 100 menit tetap aman.",
  },
  {
    id: "twk",
    code: "TWK",
    headerLabel: "2. TWK (30 SOAL | MENIT 33-57)",
    x: 218,
    w: 140,
    shortMeta: "30 soal | 24 mnt",
    pgShort: "PG 65",
    minutesLabel: "24 menit",
    paceLabel: "~48 dtk",
    pgLabel: "65 / 150",
    tipLine1: "Baca kalimat pertanyaan terakhir lebih dulu,",
    tipLine2: "lalu eliminasi 2 opsi pengecoh secara cepat.",
    insight:
      "TWK butuh minimal 13 jawaban benar (13 x 5 = 65) untuk aman PG Umum. Alokasi 24 menit (~48 detik/soal): jangan terpaku wacana panjang, tandai Ragu-Ragu lalu lanjut!",
  },
  {
    id: "tiu",
    code: "TIU",
    headerLabel: "3. TIU (35 SOAL | MENIT 57-92)",
    x: 362,
    w: 206,
    shortMeta: "35 soal | 35 mnt",
    pgShort: "PG 80",
    minutesLabel: "35 menit",
    paceLabel: "~60 dtk",
    pgLabel: "80 / 175",
    tipLine1: "Sapu analogi, deret mudah & figural dulu;",
    tipLine2: "tunda soal cerita panjang ke menit review.",
    insight:
      "TIU mendapat porsi waktu terpanjang (35 menit, ~60 detik/soal) untuk hitungan numerik dan penalaran analitis. Minimal 16 soal benar (80 poin) menembus PG Umum.",
  },
  {
    id: "review",
    code: "REV",
    headerLabel: "4. REVIEW RAGU-RAGU (MENIT 92-100)",
    x: 572,
    w: 48,
    shortMeta: "8 mnt",
    pgShort: "Cek",
    minutesLabel: "8 menit",
    paceLabel: "Buffer",
    pgLabel: "110 / 110",
    tipLine1: "Fokus cek panel nomor kuning (Ragu-Ragu) &",
    tipLine2: "pastikan 0 soal kosong sebelum waktu habis.",
    insight:
      "Buffer 8 menit terakhir adalah sabuk pengaman SKD CAT: selesaikan soal hitungan tertunda dan pastikan seluruh 110 nomor berwarna hijau/terisi.",
  },
];

function CatPacingTimelineDiagram({ title }: { title: string }) {
  const [selectedId, setSelectedId] = useState<"tkp" | "twk" | "tiu" | "review">("tkp");
  const active =
    CAT_TIMELINE_BLOCKS.find((b) => b.id === selectedId) ?? CAT_TIMELINE_BLOCKS[0];
  const activeCenter = active.x + active.w / 2;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <DiagramToggle
          ariaLabel="Pilih blok linimasa SKD CAT 100 menit"
          value={selectedId}
          onChange={setSelectedId}
          options={[
            { value: "tkp", label: "1. TKP (33m)" },
            { value: "twk", label: "2. TWK (24m)" },
            { value: "tiu", label: "3. TIU (35m)" },
            { value: "review", label: "4. Review (8m)" },
          ]}
        />
      </div>

      <svg
        viewBox="0 0 640 278"
        className="w-full h-auto max-w-[680px] mx-auto block select-none"
        role="img"
        aria-label={title}
        style={{ fontFamily: SVG_FONT }}
      >
        {/* Top Ruler Labels */}
        <text x={20} y={22} fill={C.mut} fontSize={9.5} fontWeight={800} textAnchor="start" style={TABULAR_STYLE}>
          0m
        </text>
        <text x={216} y={22} fill={C.mut} fontSize={9.5} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
          33m
        </text>
        <text x={360} y={22} fill={C.mut} fontSize={9.5} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
          57m
        </text>
        <text x={570} y={22} fill={C.mut} fontSize={9.5} fontWeight={800} textAnchor="middle" style={TABULAR_STYLE}>
          92m
        </text>
        <text x={620} y={22} fill={C.phase} fontSize={9.5} fontWeight={800} textAnchor="end" style={TABULAR_STYLE}>
          100m
        </text>

        {/* Horizontal Stacked Timebar */}
        {CAT_TIMELINE_BLOCKS.map((blk) => {
          const isActive = blk.id === selectedId;
          const cx = blk.x + blk.w / 2;
          const isNarrow = blk.id === "review";
          return (
            <g
              key={blk.id}
              role="button"
              tabIndex={0}
              aria-label={`Blok ${blk.headerLabel}`}
              onClick={() => setSelectedId(blk.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedId(blk.id);
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x={blk.x}
                y={32}
                width={blk.w}
                height={68}
                rx={10}
                fill={isActive ? C.phase : C.ctrl}
                stroke={isActive ? C.phase : C.lineStrong}
                strokeWidth={isActive ? 2.2 : 1.25}
              />
              <text
                x={cx}
                y={isNarrow ? 58 : 54}
                fill={isActive ? C.card : C.ink}
                fontSize={isNarrow ? 10.5 : 13}
                fontWeight={800}
                textAnchor="middle"
              >
                {blk.code}
              </text>
              <text
                x={cx}
                y={isNarrow ? 74 : 71}
                fill={isActive ? C.card : C.sec}
                fillOpacity={isActive ? 0.92 : 1}
                fontSize={isNarrow ? 9 : 9.8}
                fontWeight={700}
                textAnchor="middle"
                style={TABULAR_STYLE}
              >
                {blk.shortMeta}
              </text>
              {!isNarrow && (
                <text
                  x={cx}
                  y={88}
                  fill={isActive ? C.card : C.phase}
                  fillOpacity={isActive ? 0.9 : 1}
                  fontSize={9.5}
                  fontWeight={800}
                  textAnchor="middle"
                  style={TABULAR_STYLE}
                >
                  {blk.pgShort}
                </text>
              )}
            </g>
          );
        })}

        {/* Active Pointer Triangle */}
        <polygon
          points={`${activeCenter - 7},103 ${activeCenter + 7},103 ${activeCenter},112`}
          fill={C.phase}
        />

        {/* Bottom Left: Active Block Metrics Card */}
        <rect
          x={18}
          y={118}
          width={338}
          height={146}
          rx={14}
          fill={C.card}
          stroke={C.phaseBorder}
          strokeWidth={1.4}
        />
        <text x={30} y={139} fill={C.phase} fontSize={9.8} fontWeight={800} style={TABULAR_STYLE}>
          {active.headerLabel}
        </text>

        {/* 3 KPI Mini Boxes */}
        {[
          { label: "ALOKASI", val: active.minutesLabel, x: 30 },
          { label: "PACE / SOAL", val: active.paceLabel, x: 136 },
          { label: "PG UMUM", val: active.pgLabel, x: 242 },
        ].map((kpi) => (
          <g key={kpi.label}>
            <rect x={kpi.x} y={150} width={98} height={52} rx={10} fill={C.ctrl} stroke={C.line} />
            <text x={kpi.x + 49} y={168} fill={C.mut} fontSize={8.5} fontWeight={800} textAnchor="middle">
              {kpi.label}
            </text>
            <text
              x={kpi.x + 49}
              y={189}
              fill={C.ink}
              fontSize={12.5}
              fontWeight={800}
              textAnchor="middle"
              style={TABULAR_STYLE}
            >
              {kpi.val}
            </text>
          </g>
        ))}

        <text x={30} y={224} fill={C.ink} fontSize={10.2} fontWeight={700}>
          {active.tipLine1}
        </text>
        <text x={30} y={241} fill={C.sec} fontSize={9.8} fontWeight={600}>
          {active.tipLine2}
        </text>

        {/* Bottom Right: Permanent 45-Second Hard-Skip Rule Card */}
        <rect
          x={368}
          y={118}
          width={254}
          height={146}
          rx={14}
          fill="currentColor"
          fillOpacity={0.07}
          stroke="currentColor"
          strokeOpacity={0.45}
          strokeWidth={1.3}
          className="text-rose-600 dark:text-rose-400"
        />
        <text
          x={380}
          y={139}
          fontSize={9.8}
          fontWeight={800}
          className="fill-rose-700 dark:fill-rose-300"
        >
          ATURAN KERAS 45 DETIK (SKIP!)
        </text>
        <text x={380} y={158} fill={C.ink} fontSize={9.8} fontWeight={700} style={TABULAR_STYLE}>
          Rata-rata SKD: 100 mnt / 110 soal
        </text>
        <text x={380} y={174} fill={C.phase} fontSize={10.5} fontWeight={800} style={TABULAR_STYLE}>
          = 54,5 detik per soal (batas atas)
        </text>

        {/* 0-45s vs SKIP Gauge */}
        <rect
          x={380}
          y={185}
          width={166}
          height={18}
          rx={5}
          fill="currentColor"
          fillOpacity={0.18}
          stroke="currentColor"
          strokeOpacity={0.5}
          strokeWidth={1}
          className="text-emerald-600 dark:text-emerald-400"
        />
        <text
          x={463}
          y={197.5}
          fontSize={8.8}
          fontWeight={800}
          textAnchor="middle"
          className="fill-emerald-700 dark:fill-emerald-300"
          style={TABULAR_STYLE}
        >
          0-45 dtk: Selesaikan
        </text>
        <rect
          x={550}
          y={185}
          width={60}
          height={18}
          rx={5}
          fill="currentColor"
          fillOpacity={0.22}
          stroke="currentColor"
          strokeOpacity={0.6}
          strokeWidth={1}
          className="text-rose-600 dark:text-rose-400"
        />
        <text
          x={580}
          y={197.5}
          fontSize={8.8}
          fontWeight={800}
          textAnchor="middle"
          className="fill-rose-700 dark:fill-rose-300"
        >
          SKIP!
        </text>

        <text x={380} y={221} fill={C.ink} fontSize={9.4} fontWeight={700}>
          Detik ke-45 masih buntu? Pilih opsi
        </text>
        <text
          x={380}
          y={236}
          fontSize={9.4}
          fontWeight={800}
          className="fill-rose-700 dark:fill-rose-300"
        >
          terkuat + klik Ragu-Ragu + LANJUT!
        </text>
        <text x={380} y={252} fill={C.sec} fontSize={9.2} fontWeight={600}>
          SKD tanpa minus: wajib isi 110/110.
        </text>
      </svg>

      <InsightBox
        badge={`Strategi Blok ${active.code}`}
        tone={active.id === "review" ? "ok" : "phase"}
      >
        {active.insight}
      </InsightBox>
    </div>
  );
}

/* ============================================================================
   DISPATCHER & EXPORTED FRAME COMPONENT
   ============================================================================ */
function DiagramCanvas({ diagram }: { diagram: ModuleDiagramSpec }) {
  if (isSkdExtraDiagramKind(diagram.kind)) {
    return <SkdExtraDiagramCanvas kind={diagram.kind} title={diagram.title} />;
  }
  switch (diagram.kind) {
    case "order-of-ops":
      return <OrderOfOpsDiagram title={diagram.title} />;
    case "fraction-bar":
      return <FractionBarDiagram title={diagram.title} />;
    case "percent-chain":
      return <PercentChainDiagram title={diagram.title} />;
    case "exponent-rules":
      return <ExponentRulesDiagram title={diagram.title} />;
    case "ratio-scale":
      return <RatioScaleDiagram title={diagram.title} />;
    case "jkw-triangle":
      return <JkwTriangleDiagram title={diagram.title} />;
    case "work-rate-bar":
      return <WorkRateBarDiagram title={diagram.title} />;
    case "weighted-mean":
      return <WeightedMeanDiagram title={diagram.title} />;
    case "balance-scale":
      return <BalanceScaleDiagram title={diagram.title} />;
    case "number-series":
      return <NumberSeriesDiagram title={diagram.title} />;
    case "xy-compare":
      return <XyCompareDiagram title={diagram.title} />;
    case "prob-tree":
      return <ProbTreeDiagram title={diagram.title} />;
    case "venn-syllogism":
      return <VennSyllogismDiagram title={diagram.title} />;
    case "logic-implication":
      return <LogicImplicationDiagram title={diagram.title} />;
    case "circular-seating":
      return <CircularSeatingDiagram title={diagram.title} />;
    case "spatial-cube-rot":
      return <SpatialCubeRotDiagram title={diagram.title} />;
    case "pancasila-pillars":
      return <PancasilaPillarsDiagram title={diagram.title} />;
    case "uud-hierarchy":
      return <UudHierarchyDiagram title={diagram.title} />;
    case "integrity-decision":
      return <IntegrityDecisionDiagram title={diagram.title} />;
    case "eyd-sentence-xray":
      return <EydSentenceXrayDiagram title={diagram.title} />;
    case "tkp-score-ladder":
      return <TkpScoreLadderDiagram title={diagram.title} />;
    case "tkp-digital-shield":
      return <TkpDigitalShieldDiagram title={diagram.title} />;
    case "akhlak-hex":
      return <AkhlakHexDiagram title={diagram.title} />;
    case "cat-pacing-timeline":
      return <CatPacingTimelineDiagram title={diagram.title} />;
    default: {
      const _exhaustive: never = diagram.kind;
      return _exhaustive;
    }
  }
}

export const ModuleDiagramFrame: React.FC<{ diagram: ModuleDiagramSpec }> = ({ diagram }) => {
  const hint = HINT_BY_KIND[diagram.kind];

  return (
    <figure
      className="apple-sub-box overflow-hidden rounded-[20px] my-3"
      style={{ borderColor: "var(--phase-border, var(--line))" }}
      data-diagram-kind={diagram.kind}
    >
      {/* Phase-tinted Frame Header */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5"
        style={{
          background: "var(--phase-soft, var(--ctrl))",
          borderBottom: "1px solid var(--phase-border, var(--line))",
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="inline-block w-2 h-2 rounded-full shrink-0"
            style={{ background: "var(--phase-ink, var(--accent))" }}
            aria-hidden="true"
          />
          <span className="text-xs sm:text-[13px] font-bold text-[var(--text-primary)] leading-snug">
            {diagram.title}
          </span>
        </div>
        <span
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10.5px] font-bold shrink-0 border"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--phase-border, var(--line))",
            color: "var(--phase-ink, var(--text-secondary))",
          }}
        >
          {hint}
        </span>
      </div>

      {/* Interactive SVG Stage */}
      <div className="p-3.5 sm:p-5">
        <DiagramCanvas key={diagram.kind} diagram={diagram} />
      </div>

      {/* Optional Caption */}
      {diagram.caption && (
        <figcaption
          className="px-4 py-2.5 text-[11.5px] leading-relaxed text-[var(--text-tertiary)]"
          style={{ borderTop: "1px solid var(--line)" }}
        >
          {diagram.caption}
        </figcaption>
      )}
    </figure>
  );
};
