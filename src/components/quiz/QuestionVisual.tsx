import { useEffect, useId, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { X, ZoomIn, ZoomOut } from "lucide-react";
import type { AlgebraShape, QuestionItem, QuestionVisual as VisualData, ThemeMode } from "../../types";
import { themeQuestionSvg } from "../../lib/questionSvg";
import { resolveQuestionPhaseTone } from "../../lib/questionVisualParser";
import { QuestionMatrix } from "./QuestionMatrix";
import { RichMathText } from "./RichMathText";
import { FiguralCubeNetVisual, FiguralOddOneVisual } from "./FiguralSpatialVisuals";
import "../../styles/questionVisual.css";

const shapeLabels: Record<AlgebraShape, string> = {
  circle: "lingkaran biru",
  triangle: "segitiga merah",
  square: "persegi pearl",
};

function Shape({
  shape,
  theme,
  size = "md",
}: {
  shape: AlgebraShape;
  theme: ThemeMode;
  size?: "sm" | "md" | "lg";
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `karirfy-shape-${shape}-${uid}`;

  // Maps directly to Karirfy's 3 signature content card gradients:
  // circle -> .c-navy (Royal Navy Blue)
  // triangle -> .c-red (Deep Crimson Red)
  // square -> .c-pearl (Graphite / Platinum Pearl, calibrated per theme)
  const palette =
    shape === "circle"
      ? {
          stops:
            theme === "dark"
              ? ["#4e8ad4", "#1d3a5c", "#0e223b"]
              : ["#386da8", "#1d3a5c", "#0c1a2b"],
          stroke: theme === "dark" ? "#9dc5f8" : "#13273f",
        }
      : shape === "triangle"
        ? {
            stops:
              theme === "dark"
                ? ["#d63a45", "#8a111a", "#4b0000"]
                : ["#b21f2a", "#68050c", "#360000"],
            stroke: theme === "dark" ? "#f8a0a6" : "#4b0000",
          }
        : {
            stops:
              theme === "dark"
                ? ["#e5e9f2", "#9ca4b4", "#525866"]
                : ["#525866", "#26282e", "#0e0f12"],
            stroke: theme === "dark" ? "#ffffff" : "#17181c",
          };

  return (
    <svg
      viewBox="0 0 24 24"
      className={`q-shape q-shape-${shape} q-shape-${size}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="12%" y1="8%" x2="88%" y2="92%">
          <stop offset="0%" stopColor={palette.stops[0]} />
          <stop offset="52%" stopColor={palette.stops[1]} />
          <stop offset="100%" stopColor={palette.stops[2]} />
        </linearGradient>
      </defs>
      {shape === "circle" ? (
        <>
          <circle cx="12" cy="12" r="8.5" fill={`url(#${gradId})`} stroke={palette.stroke} strokeWidth="1.4" />
          <ellipse cx="9.6" cy="8.4" rx="2.8" ry="1.4" fill="rgba(255,255,255,0.28)" transform="rotate(-24 9.6 8.4)" />
        </>
      ) : shape === "triangle" ? (
        <>
          <path
            d="M12 3.2 L20.8 19.6 Q21.2 20.4 20.3 20.4 L3.7 20.4 Q2.8 20.4 3.2 19.6 Z"
            fill={`url(#${gradId})`}
            stroke={palette.stroke}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M12 6.4 L14.4 11.2 L10.2 11.2 Z" fill="rgba(255,255,255,0.18)" />
        </>
      ) : (
        <>
          <rect
            x="3.6"
            y="3.6"
            width="16.8"
            height="16.8"
            rx="4.2"
            fill={`url(#${gradId})`}
            stroke={palette.stroke}
            strokeWidth="1.4"
          />
          <rect x="6" y="5.6" width="12" height="2.4" rx="1.2" fill="rgba(255,255,255,0.24)" />
        </>
      )}
    </svg>
  );
}

type ScheduleData = Extract<VisualData, { kind: "schedule" }>;

function ScheduleTable({
  schedule,
  options,
  selected,
  onSelect,
  start = 0,
  end = schedule.slots.length,
}: {
  schedule: ScheduleData;
  options: QuestionItem["options"];
  selected?: string | null;
  onSelect?: (id: string) => void;
  start?: number;
  end?: number;
}) {
  const slots = schedule.slots.slice(start, end);
  return (
    <table className="q-data-table q-schedule" aria-label={`Jadwal ${slots[0]} hingga ${slots[slots.length - 1]}`}>
      <thead>
        <tr>
          <th scope="col">Nama</th>
          {slots.map((slot) => {
            const option = options.find(({ text }) => text === slot);
            return (
              <th key={slot} scope="col">
                {onSelect && option ? (
                  <button
                    type="button"
                    className="q-slot"
                    aria-pressed={option.id === selected}
                    aria-label={`Pilih pukul ${slot}`}
                    onClick={() => onSelect(option.id)}
                  >
                    {slot}
                  </button>
                ) : (
                  slot
                )}
              </th>
            );
          })}
        </tr>
      </thead>
      <tbody>
        {schedule.rows.map(({ label, free }) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            {free.slice(start, end).map((available, i) => (
              <td key={slots[i]} aria-label={available ? "Tersedia" : "Sibuk"}>
                <span className={`quiz-status-dot quiz-status-glass${available ? " is-green" : ""}`} aria-hidden="true" />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function renderSignedEquationTerms(
  terms: number[],
  symbols: AlgebraShape[],
  theme: ThemeMode,
) {
  const parts: React.ReactNode[] = [];
  let hasPrior = false;
  terms.forEach((rawCount, idx) => {
    if (!rawCount) return;
    const isNeg = rawCount < 0;
    const count = Math.abs(rawCount);
    if (hasPrior) {
      parts.push(
        <span key={`op-${idx}`} className="q-alg-op">
          {isNeg ? "−" : "+"}
        </span>,
      );
    } else if (isNeg) {
      parts.push(
        <span key={`op-${idx}`} className="q-alg-op">
          −
        </span>,
      );
    }
    for (let j = 0; j < count; j += 1) {
      if (j > 0) {
        parts.push(
          <span key={`in-${idx}-${j}`} className="q-alg-op q-alg-op-soft">
            {isNeg ? "−" : "+"}
          </span>,
        );
      }
      parts.push(<Shape key={`sh-${idx}-${j}`} shape={symbols[idx]} theme={theme} />);
    }
    hasPrior = true;
  });
  return parts;
}

function describeSignedTerms(terms: number[], symbols: AlgebraShape[]): string {
  const segments: string[] = [];
  terms.forEach((rawCount, idx) => {
    if (!rawCount) return;
    const abs = Math.abs(rawCount);
    const piece = `${abs} ${shapeLabels[symbols[idx]]}`;
    if (segments.length === 0) {
      segments.push(rawCount < 0 ? `minus ${piece}` : piece);
    } else {
      segments.push(rawCount < 0 ? `dikurangi ${piece}` : `ditambah ${piece}`);
    }
  });
  return segments.join(" ");
}

export function QuestionVisual({
  question,
  theme,
  selected,
  onSelect,
}: {
  question: QuestionItem;
  theme: ThemeMode;
  selected?: string | null;
  onSelect?: (id: string) => void;
}) {
  const source = question.imageUrl;
  const image = useMemo(() => (source ? themeQuestionSvg(source, theme) : undefined), [source, theme]);
  const phaseTone = useMemo(() => resolveQuestionPhaseTone(question), [question]);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomScale, setZoomScale] = useState<1 | 1.5 | 2>(1);
  const visual = question.visual;

  useEffect(() => {
    setLightboxOpen(false);
    setZoomScale(1);
  }, [source]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        setLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [lightboxOpen]);

  const lightboxModal =
    lightboxOpen && image && typeof document !== "undefined"
      ? createPortal(
          <div
            className="q-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Pratinjau diperbesar ilustrasi soal"
            onClick={() => setLightboxOpen(false)}
          >
            <div className="q-lightbox-shell" onClick={(e) => e.stopPropagation()}>
              <div className="q-lightbox-bar">
                <span className="q-lightbox-title">Ilustrasi Soal (Perbesaran {zoomScale}x)</span>
                <div className="q-lightbox-actions">
                  <button
                    type="button"
                    onClick={() =>
                      setZoomScale((prev) => (prev === 1 ? 1.5 : prev === 1.5 ? 2 : 1))
                    }
                    className="q-lightbox-btn"
                    aria-label={zoomScale >= 2 ? "Kembalikan ukuran normal" : "Perbesar diagram"}
                  >
                    {zoomScale >= 2 ? (
                      <ZoomOut className="w-3.5 h-3.5" />
                    ) : (
                      <ZoomIn className="w-3.5 h-3.5" />
                    )}
                    <span>{zoomScale >= 2 ? "1x" : `${zoomScale === 1 ? "1.5x" : "2x"}`}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    className="q-lightbox-btn"
                    aria-label="Tutup pratinjau ilustrasi"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Tutup</span>
                  </button>
                </div>
              </div>
              <div className="q-lightbox-scroll">
                <div className="q-lightbox-paper">
                  <img
                    src={image}
                    alt="Ilustrasi soal diperbesar"
                    style={{ width: `${zoomScale * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  const illustration = image ? (
    <>
      <div className="q-visual q-illustration">
        <button
          type="button"
          className="q-illustration-trigger"
          onClick={() => setLightboxOpen(true)}
          aria-label="Perbesar ilustrasi soal"
          title="Ketuk untuk memperbesar diagram"
        >
          <img src={image} alt="Ilustrasi soal" loading="lazy" />
          <span className="q-illustration-zoom-hint" aria-hidden="true">
            <ZoomIn className="w-3 h-3" />
            <span>Perbesar</span>
          </span>
        </button>
      </div>
      {lightboxModal}
    </>
  ) : null;

  if (question.matrixData) {
    return (
      <>
        {illustration}
        <QuestionMatrix rows={question.matrixData} question={question} phaseTone={phaseTone} />
      </>
    );
  }

  if (question.digitSymbolData?.testSequence?.length) {
    const { symbolMap, testSequence } = question.digitSymbolData;
    return (
      <div className="glass q-visual q-symbols">
        <span>Kunci simbol</span>
        <ul aria-label="Kunci simbol">
          {Object.entries(symbolMap).map(([symbol, value]) => (
            <li key={symbol} className="matrix-cell">
              {symbol} = {String(value)}
            </li>
          ))}
        </ul>
        <span>Urutan soal</span>
        <ol aria-label="Urutan soal">
          {testSequence.map((symbol, index) => (
            <li key={index} className="matrix-cell">
              {symbol}
            </li>
          ))}
        </ol>
      </div>
    );
  }

  if (visual?.kind === "algebra") {
    return (
      <div className="glass q-visual q-algebra" role="group" aria-label="Persamaan aljabar visual">
        {[...visual.equations, { terms: visual.query, result: "?" as const }].map(
          ({ terms, result }, row) => {
            const description = describeSignedTerms(terms, visual.symbols);
            return (
              <div
                key={row}
                className={`matrix-cell q-equation${result === "?" ? " qmark" : ""}`}
                role="img"
                aria-label={`${description} sama dengan ${result === "?" ? "nilai yang dicari" : result}`}
              >
                <span className="q-terms" aria-hidden="true">
                  {renderSignedEquationTerms(terms, visual.symbols, theme)}
                </span>
                <span className="q-alg-eq" aria-hidden="true">
                  =
                </span>
                <strong aria-hidden="true">{result}</strong>
              </div>
            );
          },
        )}
      </div>
    );
  }

  if (visual?.kind === "algebra-grid") {
    return (
      <div className="glass q-visual q-algebra-grid-wrap" role="group" aria-label="Grid penjumlahan aljabar simbol">
        <div className="q-algebra-grid">
          {visual.cells.map((rowShapes, rIdx) => (
            <div key={`row-${rIdx}`} className="q-algebra-grid-row">
              {rowShapes.map((sh, cIdx) => (
                <div key={`c-${rIdx}-${cIdx}`} className="matrix-cell q-grid-shape-cell">
                  <Shape shape={sh} theme={theme} size="lg" />
                </div>
              ))}
              <div
                className={`matrix-cell q-grid-sum-cell${visual.rowSums[rIdx] === "?" ? " qmark" : ""}`}
                aria-label={`Jumlah baris ${rIdx + 1}: ${visual.rowSums[rIdx]}`}
              >
                {visual.rowSums[rIdx]}
              </div>
            </div>
          ))}
          <div className="q-algebra-grid-row q-algebra-grid-foot">
            {visual.colSums.map((sum, cIdx) => (
              <div
                key={`cs-${cIdx}`}
                className={`matrix-cell q-grid-sum-cell${sum === "?" ? " qmark" : ""}`}
                aria-label={`Jumlah kolom ${cIdx + 1}: ${sum}`}
              >
                {sum}
              </div>
            ))}
            <div className="q-grid-corner" aria-hidden="true">
              Σ
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visual?.kind === "balance-scale") {
    return (
      <div className="glass q-visual q-scales" role="group" aria-label="Timbangan aljabar seimbang">
        <div className="q-scales-grid">
          {visual.scales.map((sc, idx) => (
            <div key={idx} className="q-scale-card">
              <div className="q-scale-label">Timbangan {idx + 1} (Seimbang)</div>
              <div className="q-scale-pans">
                <div className="q-scale-pan">
                  {sc.left.map((item, j) =>
                    item.shape ? (
                      <Shape key={j} shape={item.shape} theme={theme} size="md" />
                    ) : (
                      <span key={j} className="q-weight-pill">
                        {item.weight}
                      </span>
                    ),
                  )}
                </div>
                <span className="q-scale-eq" aria-hidden="true">
                  =
                </span>
                <div className="q-scale-pan">
                  {sc.right.map((item, j) =>
                    item.shape ? (
                      <Shape key={j} shape={item.shape} theme={theme} size="md" />
                    ) : (
                      <span key={j} className="q-weight-pill">
                        {item.weight}
                      </span>
                    ),
                  )}
                </div>
              </div>
              <div className="q-scale-beam" aria-hidden="true">
                <span className="q-scale-bar" />
                <span className="q-scale-fulcrum" />
              </div>
            </div>
          ))}
        </div>
        <div className="matrix-cell q-equation qmark">
          <span className="q-terms">
            {visual.query.map((sh, i) => (
              <span key={i} className="inline-flex items-center gap-1.5">
                {i > 0 && <span className="q-alg-op">+</span>}
                <Shape shape={sh} theme={theme} size="md" />
              </span>
            ))}
          </span>
          <span className="q-alg-eq">=</span>
          <strong>?</strong>
        </div>
      </div>
    );
  }

  if (visual?.kind === "ratio-bars") {
    const maxSeg = Math.max(...visual.rows.map((r) => r.segments), 1);
    return (
      <figure className="glass q-visual q-ratio-bars" data-phase-tone={phaseTone}>
        <figcaption><RichMathText text={visual.caption} /></figcaption>
        <ul>
          {visual.rows.map((row) => (
            <li key={row.label}>
              <span className="q-ratio-label">{row.label}</span>
              <div
                className="q-ratio-segments"
                style={{ gridTemplateColumns: `repeat(${maxSeg}, minmax(0, 1fr))` }}
                aria-label={`${row.label}: ${row.segments} bagian`}
              >
                {Array.from({ length: row.segments }).map((_, idx) => (
                  <span key={idx} className={`q-ratio-unit q-tone-${row.tone}`} />
                ))}
              </div>
              {row.note && <strong className="q-ratio-note">{row.note}</strong>}
            </li>
          ))}
        </ul>
      </figure>
    );
  }

  if (visual?.kind === "schedule") {
    const middle = Math.ceil(visual.slots.length / 2);
    const table = { schedule: visual, options: question.options, selected, onSelect };
    return (
      <section className="glass q-visual q-schedule-card" aria-label="Jadwal ketersediaan tim">
        <p className="q-schedule-legend">
          <span>
            <i className="quiz-status-dot quiz-status-glass is-green" aria-hidden="true" />
            Tersedia
          </span>
          <span>
            <i className="quiz-status-dot quiz-status-glass" aria-hidden="true" />
            Sibuk
          </span>
          {onSelect && <span className="q-schedule-hint">Ketuk jam</span>}
        </p>
        <div className="q-schedule-frame">
          <div className="q-schedule-wide">
            <ScheduleTable {...table} />
          </div>
          <div className="q-schedule-compact">
            <ScheduleTable {...table} end={middle} />
            <ScheduleTable {...table} start={middle} />
          </div>
        </div>
      </section>
    );
  }

  if (visual?.kind === "table") {
    return (
      <div className="glass q-visual q-visual-scroll" data-phase-tone={phaseTone} role="region" tabIndex={0} aria-label={visual.caption}>
        <table className="q-data-table">
          <caption><RichMathText text={visual.caption} /></caption>
          <thead>
            <tr>
              {visual.headings.map((heading) => (
                <th key={heading} scope="col">
                  <RichMathText text={heading} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visual.rows.map(([header, ...data]) => (
              <tr key={String(header)}>
                <th scope="row"><RichMathText text={String(header)} /></th>
                {data.map((value, i) => (
                  <td className="matrix-cell" key={i}>
                    <RichMathText text={String(value)} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (visual?.kind === "bars") {
    const largest = Math.max(...visual.entries.map(({ value }) => value), 1);
    return (
      <figure className="glass q-visual q-bars" data-phase-tone={phaseTone}>
        <figcaption>
          <RichMathText text={visual.caption} /> · {visual.unit}
        </figcaption>
        <ul>
          {visual.entries.map(({ label, value }) => (
            <li key={label}>
              <span>{label}</span>
              <div className="q-bar-track" aria-hidden="true">
                <i style={{ width: `${(value / largest) * 100}%` }} />
              </div>
              <strong>{value}</strong>
            </li>
          ))}
        </ul>
      </figure>
    );
  }

  if (visual?.kind === "pie") {
    const total = visual.entries.reduce((sum, e) => sum + e.value, 0) || 1;
    const tones: ("navy" | "red" | "pearl" | "slate")[] = ["navy", "red", "pearl", "slate"];
    const fillColors = {
      navy: theme === "dark" ? "#3b76bd" : "#1d3a5c",
      red: theme === "dark" ? "#c9313d" : "#780b13",
      pearl: theme === "dark" ? "#c2c9d6" : "#3a3f4a",
      slate: theme === "dark" ? "#6d7890" : "#8b95a8",
    };
    const radius = 44;
    const circumference = 2 * Math.PI * radius;
    let accPct = 0;

    return (
      <figure className="glass q-visual q-pie-card">
        <figcaption>
          {visual.caption} · {visual.unit}
        </figcaption>
        <div className="q-pie-layout">
          <svg viewBox="0 0 120 120" className="q-pie-svg" role="img" aria-label={visual.caption}>
            <g transform="rotate(-90 60 60)">
              {visual.entries.map((entry, idx) => {
                const frac = entry.value / total;
                const dash = frac * circumference;
                const offset = -accPct * circumference;
                accPct += frac;
                const tone = entry.tone ?? tones[idx % tones.length];
                return (
                  <circle
                    key={entry.label}
                    cx="60"
                    cy="60"
                    r={radius}
                    fill="none"
                    stroke={fillColors[tone]}
                    strokeWidth="22"
                    strokeDasharray={`${dash} ${circumference}`}
                    strokeDashoffset={offset}
                  />
                );
              })}
            </g>
            <text x="60" y="57" textAnchor="middle" className="q-pie-center-val">
              {total}
            </text>
            <text x="60" y="70" textAnchor="middle" className="q-pie-center-sub">
              {visual.unit}
            </text>
          </svg>
          <ul className="q-pie-legend">
            {visual.entries.map((entry, idx) => {
              const tone = entry.tone ?? tones[idx % tones.length];
              return (
                <li key={entry.label}>
                  <span className="q-pie-dot" style={{ backgroundColor: fillColors[tone] }} />
                  <span className="q-pie-name">{entry.label}</span>
                  <strong>
                    {entry.value} {visual.unit}
                  </strong>
                </li>
              );
            })}
          </ul>
        </div>
      </figure>
    );
  }

  if (visual?.kind === "seating") {
    const count = visual.seats.length;
    const cx = 140;
    const cy = 105;
    const tableR = 46;
    const seatR = 78;
    return (
      <figure className="glass q-visual q-seating-card">
        <figcaption>{visual.caption}</figcaption>
        <svg viewBox="0 0 280 210" className="q-seating-svg" role="img" aria-label={visual.caption}>
          <circle
            cx={cx}
            cy={cy}
            r={tableR}
            className="q-seating-table"
          />
          <text x={cx} y={cy + 4} textAnchor="middle" className="q-seating-table-label">
            MEJA
          </text>
          {visual.seats.map((seat, idx) => {
            const angle = (-Math.PI / 2) + (idx * 2 * Math.PI) / count;
            const sx = cx + Math.cos(angle) * seatR;
            const sy = cy + Math.sin(angle) * seatR;
            return (
              <g key={seat.position}>
                <rect
                  x={sx - 28}
                  y={sy - 16}
                  width={56}
                  height={32}
                  rx={10}
                  className={seat.highlight ? "q-seat-box is-highlight" : "q-seat-box"}
                />
                <text x={sx} y={sy - 2} textAnchor="middle" className="q-seat-pos">
                  {seat.position}
                </text>
                <text x={sx} y={sy + 11} textAnchor="middle" className="q-seat-name">
                  {seat.label}
                </text>
              </g>
            );
          })}
        </svg>
      </figure>
    );
  }

  if (visual?.kind === "number-pyramid") {
    return (
      <figure className="glass q-visual q-pyramid-card">
        <figcaption>{visual.caption}</figcaption>
        <div className="q-pyramid" role="group" aria-label={visual.caption}>
          {visual.rows.map((row, rIdx) => (
            <div key={rIdx} className="q-pyramid-row">
              {row.map((cell, cIdx) => {
                const isQ = cell.value === "?";
                return (
                  <div
                    key={`${rIdx}-${cIdx}`}
                    className={`matrix-cell q-pyramid-brick${isQ ? " qmark" : ""}`}
                  >
                    {cell.shape ? (
                      <Shape shape={cell.shape} theme={theme} size="md" />
                    ) : (
                      <span>{cell.value}</span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </figure>
    );
  }

  if (visual?.kind === "function-machine") {
    return (
      <figure className="glass q-visual q-machine-card">
        <figcaption>{visual.caption}</figcaption>
        <div className="q-machine-rows" role="group" aria-label={visual.caption}>
          {visual.rows.map((row, idx) => {
            const isQuery = row.input === "?" || row.output === "?";
            return (
              <div key={idx} className={`q-machine-row${isQuery ? " is-query" : ""}`}>
                <span className={`matrix-cell q-machine-io${row.input === "?" ? " qmark" : ""}`}>
                  {row.input}
                </span>
                <span className="q-machine-arrow" aria-hidden="true">
                  →
                </span>
                <span className="q-machine-core">{visual.machineLabel}</span>
                <span className="q-machine-arrow" aria-hidden="true">
                  →
                </span>
                <span className={`matrix-cell q-machine-io${row.output === "?" ? " qmark" : ""}`}>
                  {row.output}
                </span>
              </div>
            );
          })}
        </div>
      </figure>
    );
  }

  if (visual?.kind === "step-pattern") {
    return (
      <figure className="glass q-visual q-steps-card">
        <figcaption>{visual.caption}</figcaption>
        <div className="q-steps-grid" role="group" aria-label={visual.caption}>
          {visual.steps.map((step) => (
            <div key={step.label} className={`q-step-col${step.query ? " is-query" : ""}`}>
              <div className="q-step-tiles" aria-hidden="true">
                {step.query ? (
                  <div className="q-step-qmark">?</div>
                ) : (
                  Array.from({ length: Math.min(step.count, 16) }, (_, k) => (
                    <span key={k} className={`q-step-tile q-tone-${visual.tone}`} />
                  ))
                )}
              </div>
              <div className="q-step-meta">
                <strong>{step.label}</strong>
                <span>{step.query ? `? ${visual.unit}` : `${step.count} ${visual.unit}`}</span>
              </div>
            </div>
          ))}
        </div>
      </figure>
    );
  }

  if (visual?.kind === "line-trend") {
    const allValues = visual.series.flatMap((s) => s.values);
    const maxVal = Math.max(...allValues, 1);
    const minVal = Math.min(...allValues, 0);
    const padTop = 26;
    const padBottom = 34;
    const padLeft = 42;
    const padRight = 24;
    const w = 440;
    const h = 190;
    const chartW = w - padLeft - padRight;
    const chartH = h - padTop - padBottom;
    const span = Math.max(1, maxVal - Math.min(0, minVal));
    const yBase = Math.min(0, minVal);
    const strokeColors: Record<"navy" | "red" | "pearl", string> =
      theme === "dark"
        ? { navy: "#60a5fa", red: "#f87171", pearl: "#d4d8e2" }
        : { navy: "#1d3a5c", red: "#991b1b", pearl: "#475569" };
    const xAt = (idx: number) =>
      visual.labels.length <= 1
        ? padLeft + chartW / 2
        : padLeft + (idx * chartW) / (visual.labels.length - 1);
    const yAt = (v: number) => padTop + chartH - ((v - yBase) / span) * chartH;

    return (
      <figure className="glass q-visual q-line-card">
        <figcaption>{visual.caption}</figcaption>
        <div className="q-line-legend">
          {visual.series.map((s) => (
            <span key={s.name}>
              <i style={{ backgroundColor: strokeColors[s.tone] }} />
              {s.name}
            </span>
          ))}
        </div>
        <svg viewBox={`0 0 ${w} ${h}`} className="q-line-svg" role="img" aria-label={visual.caption}>
          {[0, 0.5, 1].map((frac) => {
            const val = Math.round(yBase + frac * span);
            const y = yAt(val);
            return (
              <g key={frac}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={w - padRight}
                  y2={y}
                  className="q-line-grid"
                />
                <text x={padLeft - 8} y={y + 4} textAnchor="end" className="q-line-axis-text">
                  {val}
                </text>
              </g>
            );
          })}
          {visual.labels.map((lbl, idx) => (
            <text key={lbl} x={xAt(idx)} y={h - 10} textAnchor="middle" className="q-line-axis-text">
              {lbl}
            </text>
          ))}
          {visual.series.map((s, sIdx) => {
            const pts = s.values.map((v, idx) => `${xAt(idx).toFixed(1)},${yAt(v).toFixed(1)}`).join(" ");
            return (
              <g key={s.name}>
                <polyline
                  points={pts}
                  fill="none"
                  stroke={strokeColors[s.tone]}
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                {s.values.map((v, idx) => {
                  const cx = xAt(idx);
                  const cy = yAt(v);
                  const labelOffset = sIdx === 0 ? -9 : 14;
                  return (
                    <g key={idx}>
                      <circle cx={cx} cy={cy} r="4" fill={strokeColors[s.tone]} />
                      <text
                        x={cx}
                        y={Math.max(12, Math.min(h - 24, cy + labelOffset))}
                        textAnchor="middle"
                        className="q-line-point-val"
                        fill={strokeColors[s.tone]}
                      >
                        {v}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </figure>
    );
  }

  if (visual?.kind === "stacked-bars") {
    const maxTotal = Math.max(
      1,
      ...visual.rows.map((r) => r.values.reduce((acc, v) => acc + v, 0)),
    );
    return (
      <figure className="glass q-visual q-stacked-card">
        <figcaption>{visual.caption}</figcaption>
        <div className="q-stacked-legend">
          {visual.segments.map((seg) => (
            <span key={seg.name}>
              <i className={`q-tone-${seg.tone}`} />
              {seg.name}
            </span>
          ))}
        </div>
        <ul className="q-stacked-list">
          {visual.rows.map((row) => {
            const rowTotal = row.values.reduce((a, b) => a + b, 0);
            return (
              <li key={row.label}>
                <span className="q-stacked-label">{row.label}</span>
                <div className="q-stacked-track">
                  {row.values.map((val, idx) => {
                    const widthPct = (val / maxTotal) * 100;
                    const tone = visual.segments[idx]?.tone ?? "navy";
                    return (
                      <span
                        key={idx}
                        className={`q-stacked-seg q-tone-${tone}`}
                        style={{ width: `${widthPct}%` }}
                        title={`${visual.segments[idx]?.name ?? ""}: ${val} ${visual.unit}`}
                      >
                        {val}
                      </span>
                    );
                  })}
                </div>
                <strong className="q-stacked-total">
                  {rowTotal} {visual.unit}
                </strong>
              </li>
            );
          })}
        </ul>
      </figure>
    );
  }

  if (visual?.kind === "floor-plan") {
    return (
      <figure className="glass q-visual q-floor-card">
        <figcaption>{visual.caption}</figcaption>
        <div className="q-floor-stack" role="group" aria-label={visual.caption}>
          {visual.floors.map((fl) => (
            <div key={fl.level} className={`q-floor-row${fl.highlight ? " is-highlight" : ""}`}>
              <span className="q-floor-level">{fl.level}</span>
              <strong className="q-floor-occ">{fl.occupant}</strong>
              {fl.note && <span className="q-floor-note">{fl.note}</span>}
            </div>
          ))}
        </div>
      </figure>
    );
  }

  if (visual?.kind === "matrix-heatmap") {
    return (
      <figure className="glass q-visual q-heatmap-card">
        <figcaption>{visual.caption}</figcaption>
        <div className="q-visual-scroll" role="region" tabIndex={0} aria-label={visual.caption}>
          <table className="q-heatmap-table">
            <thead>
              <tr>
                <th>Kandidat</th>
                {visual.criteria.map((c) => (
                  <th key={c.name}>
                    {c.name}
                    <small>{c.weight}</small>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visual.candidates.map((cand) => (
                <tr key={cand.name}>
                  <td className="q-hm-name">{cand.name}</td>
                  {cand.scores.map((sc, idx) => {
                    const tier = sc >= 85 ? "high" : sc >= 70 ? "mid" : "low";
                    return (
                      <td key={idx}>
                        <span className={`q-hm-pill q-hm-${tier}`}>{sc}</span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </figure>
    );
  }

  if (visual?.kind === "figural-odd-one") {
    return (
      <FiguralOddOneVisual
        caption={visual.caption}
        panels={visual.panels}
        theme={theme}
        selected={selected}
        onSelect={onSelect}
      />
    );
  }

  if (visual?.kind === "figural-cube-net") {
    return (
      <FiguralCubeNetVisual
        caption={visual.caption}
        cells={visual.cells}
        highlightFace={visual.highlightFace}
        theme={theme}
      />
    );
  }

  return illustration;
}
