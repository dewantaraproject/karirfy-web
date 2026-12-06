import React, { useId } from "react";

/**
 * Declarative mini-visuals for module copy. Authors write a fenced block inside any
 * markdown field (explanation, steps, question explanation):
 *
 *   ```board | chain | steps | bars | graph | venn
 *   key: value lines + content lines
 *   ```
 *
 * Tones (suffix "@x" on a cell/node): a strong accent, b soft accent, c alt tint,
 * n neutral, g empty gap (dashed), h highlight/answer, x struck/forbidden.
 * Only phase accent variables are used, so colors stay on theme in light and dark.
 */

export type VisualTone = "a" | "b" | "c" | "n" | "g" | "h" | "x";
const TONES = "abcngxh";

export interface VisualCell {
  text: string;
  tone: VisualTone;
}

export function parseVisualCell(raw: string, fallback: VisualTone = "n"): VisualCell {
  const m = raw.trim().match(new RegExp(`^(.*?)@([${TONES}])$`));
  const text = (m ? m[1] : raw).trim();
  const tone = (m ? m[2] : fallback) as VisualTone;
  if (text === "_") return { text: "", tone: "g" };
  return { text, tone };
}

interface ParsedLines {
  meta: Record<string, string>;
  rows: string[];
}

export function splitVisualLines(spec: string): ParsedLines {
  const meta: Record<string, string> = {};
  const rows: string[] = [];
  for (const raw of spec.replace(/\r\n/g, "\n").split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    const m = line.match(/^(title|note|head|mode|sets|dot|unit|max|node|edge):\s*(.*)$/i);
    if (m) {
      const key = m[1].toLowerCase();
      if (key === "node" || key === "edge" || key === "dot") {
        meta[key] = meta[key] ? `${meta[key]}\n${m[2]}` : m[2];
      } else {
        meta[key] = m[2];
      }
    } else {
      rows.push(line);
    }
  }
  return { meta, rows };
}

const Frame: React.FC<{
  title?: string;
  note?: string;
  kind: string;
  children: React.ReactNode;
}> = ({ title, note, kind, children }) => (
  <figure className={`mv mv--${kind}`}>
    {title && <figcaption className="mv__title">{title}</figcaption>}
    {children}
    {note && <p className="mv__note">{note}</p>}
  </figure>
);

const BoardVisual: React.FC<{ spec: string }> = ({ spec }) => {
  const { meta, rows } = splitVisualLines(spec);
  const parsed = rows.map((line) => {
    const idx = line.indexOf("::");
    const label = idx >= 0 ? line.slice(0, idx).trim() : "";
    const body = idx >= 0 ? line.slice(idx + 2) : line;
    return { label, cells: body.split("|").map((c) => parseVisualCell(c)) };
  });
  const cols = Math.max(1, ...parsed.map((r) => r.cells.length));
  const hasLabel = parsed.some((r) => r.label);
  const head =
    meta.head === "auto"
      ? Array.from({ length: cols }, (_, i) => String(i + 1))
      : meta.head
        ? meta.head.split("|").map((h) => h.trim())
        : null;

  return (
    <Frame kind="board" title={meta.title} note={meta.note}>
      <div className="mv-scroll">
        <div
          className="mv-board"
          style={{
            gridTemplateColumns: `${hasLabel ? "max-content " : ""}repeat(${cols}, minmax(var(--mv-cell, 46px), 1fr))`,
          }}
        >
          {head && (
            <>
              {hasLabel && <span />}
              {Array.from({ length: cols }, (_, i) => (
                <span key={`h${i}`} className="mv-head">
                  {head[i] ?? ""}
                </span>
              ))}
            </>
          )}
          {parsed.map((row, rIdx) => (
            <React.Fragment key={rIdx}>
              {hasLabel && <span className="mv-rowlabel">{row.label}</span>}
              {Array.from({ length: cols }, (_, cIdx) => {
                const cell = row.cells[cIdx];
                return cell ? (
                  <span key={cIdx} className={`mv-cell mv-t-${cell.tone}`}>
                    {cell.text}
                  </span>
                ) : (
                  <span key={cIdx} />
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
    </Frame>
  );
};

const ChainVisual: React.FC<{ spec: string }> = ({ spec }) => {
  const { meta, rows } = splitVisualLines(spec);
  return (
    <Frame kind="chain" title={meta.title} note={meta.note}>
      <div className="mv-chains">
        {rows.map((line, rIdx) => {
          const tokens = line.split("|").map((t) => t.trim()).filter(Boolean);
          return (
            <div key={rIdx} className="mv-chain">
              {tokens.map((tok, tIdx) => {
                const conn = tok.match(/^\((.*)\)$/);
                if (conn) {
                  return (
                    <span key={tIdx} className="mv-conn">
                      {conn[1]}
                    </span>
                  );
                }
                const cell = parseVisualCell(tok, "b");
                return (
                  <span key={tIdx} className={`mv-node mv-t-${cell.tone}`}>
                    {cell.text}
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>
    </Frame>
  );
};

const StepsVisual: React.FC<{ spec: string }> = ({ spec }) => {
  const { meta, rows } = splitVisualLines(spec);
  return (
    <Frame kind="steps" title={meta.title} note={meta.note}>
      <ol className="mv-steps">
        {rows.map((line, idx) => {
          const [head, ...rest] = line.split("|");
          return (
            <li key={idx} className="mv-step">
              <span className="mv-step__num">{idx + 1}</span>
              <span className="mv-step__head">{head.trim()}</span>
              {rest.length > 0 && <span className="mv-step__body">{rest.join("|").trim()}</span>}
            </li>
          );
        })}
      </ol>
    </Frame>
  );
};

const BarsVisual: React.FC<{ spec: string }> = ({ spec }) => {
  const { meta, rows } = splitVisualLines(spec);
  const items = rows.map((line) => {
    const [label, value = "0", tone = "a"] = line.split("|").map((t) => t.trim());
    return { label, value, tone: (TONES.includes(tone) ? tone : "a") as VisualTone };
  });
  const max = Number(meta.max) || Math.max(1, ...items.map((i) => Number(i.value) || 0));
  return (
    <Frame kind="bars" title={meta.title} note={meta.note}>
      <div className="mv-bars">
        {items.map((it, idx) => {
          const pct = Math.max(3, Math.min(100, ((Number(it.value) || 0) / max) * 100));
          return (
            <div key={idx} className="mv-bar">
              <span className="mv-bar__label">{it.label}</span>
              <span className="mv-bar__track">
                <span className={`mv-bar__fill mv-t-${it.tone}`} style={{ width: `${pct}%` }} />
              </span>
              <span className="mv-bar__value">
                {it.value}
                {meta.unit ? ` ${meta.unit}` : ""}
              </span>
            </div>
          );
        })}
      </div>
    </Frame>
  );
};

const GRAPH_DX = 150;
const GRAPH_DY = 100;
const GRAPH_PAD = 44;
const GRAPH_R = 22;

const GraphVisual: React.FC<{ spec: string }> = ({ spec }) => {
  const uid = useId().replace(/:/g, "");
  const { meta } = splitVisualLines(spec);
  const nodes = (meta.node ?? "")
    .split("\n")
    .map((l) => l.trim().split(/\s+/))
    .filter((p) => p.length >= 3)
    .map(([id, c, r, kind = "plain"]) => ({ id, col: Number(c), row: Number(r), kind }));
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const edges = (meta.edge ?? "")
    .split("\n")
    .map((l) => l.trim().match(/^(\S+)\s*(>|=)\s*(\S+)$/))
    .filter((m): m is RegExpMatchArray => Boolean(m))
    .map((m) => ({ from: m[1], to: m[3], both: m[2] === "=" }))
    .filter((e) => byId.has(e.from) && byId.has(e.to));

  const maxCol = Math.max(0, ...nodes.map((n) => n.col));
  const maxRow = Math.max(0, ...nodes.map((n) => n.row));
  const width = GRAPH_PAD * 2 + maxCol * GRAPH_DX;
  const height = GRAPH_PAD * 2 + maxRow * GRAPH_DY;
  const pos = (n: { col: number; row: number }) => ({
    x: GRAPH_PAD + n.col * GRAPH_DX,
    y: GRAPH_PAD + n.row * GRAPH_DY,
  });

  return (
    <Frame kind="graph" title={meta.title} note={meta.note}>
      <div className="mv-scroll">
        <svg
          className="mv-graph"
          viewBox={`0 0 ${width} ${height}`}
          style={{ maxWidth: width }}
          role="img"
          aria-label={meta.title ?? "Graf rute"}
        >
          <defs>
            <marker
              id={`mv-arr-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0 0 L10 5 L0 10 z" className="mv-graph__head" />
            </marker>
          </defs>
          {edges.map((e, idx) => {
            const a = pos(byId.get(e.from)!);
            const b = pos(byId.get(e.to)!);
            const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
            const ux = (b.x - a.x) / len;
            const uy = (b.y - a.y) / len;
            const gap = GRAPH_R + 3;
            return (
              <line
                key={idx}
                className={e.both ? "mv-graph__edge mv-graph__edge--two" : "mv-graph__edge"}
                x1={a.x + ux * gap}
                y1={a.y + uy * gap}
                x2={b.x - ux * gap}
                y2={b.y - uy * gap}
                markerEnd={`url(#mv-arr-${uid})`}
                markerStart={e.both ? `url(#mv-arr-${uid})` : undefined}
              />
            );
          })}
          {nodes.map((n) => {
            const p = pos(n);
            const cls =
              n.kind === "start" ? "a" : n.kind === "goal" ? "h" : n.kind === "ban" ? "x" : "n";
            return (
              <g key={n.id} className={`mv-graph__node mv-gt-${cls}`}>
                <circle cx={p.x} cy={p.y} r={GRAPH_R} />
                <text x={p.x} y={p.y + 5} textAnchor="middle">
                  {n.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="mv-legend">
        <span className="mv-legend__item">
          <i className="mv-dot mv-dot--start" /> Mulai
        </span>
        <span className="mv-legend__item">
          <i className="mv-dot mv-dot--goal" /> Tujuan
        </span>
        <span className="mv-legend__item">
          <i className="mv-dot mv-dot--ban" /> Dilarang
        </span>
        <span className="mv-legend__item">→ satu arah</span>
        <span className="mv-legend__item">↔ dua arah</span>
      </div>
    </Frame>
  );
};

const VennVisual: React.FC<{ spec: string }> = ({ spec }) => {
  const { meta } = splitVisualLines(spec);
  const mode = (meta.mode ?? "nested").trim();
  const sets = (meta.sets ?? "").split("|").map((s) => s.trim()).filter(Boolean);
  const dots = (meta.dot ?? "")
    .split("\n")
    .map((l) => l.split("|").map((t) => t.trim()))
    .filter((p) => p[0]);

  const W = 360;
  const H = 210;
  const cy = 108;
  const shapes: React.ReactNode[] = [];
  const marks: React.ReactNode[] = [];

  if (mode === "nested") {
    const n = Math.min(sets.length, 3);
    const radii = [96, 68, 40].slice(0, n);
    const cx = W / 2;
    radii.forEach((r, i) => {
      shapes.push(<circle key={`c${i}`} cx={cx} cy={cy} r={r} className={`mv-venn__set mv-venn__set--${i}`} />);
      const labelY = cy - r + (i === n - 1 ? 22 : 17);
      shapes.push(
        <text key={`t${i}`} x={cx} y={labelY} textAnchor="middle" className="mv-venn__label">
          {sets[i]}
        </text>,
      );
    });
    dots.forEach(([name, where], i) => {
      const k = Math.min(Math.max(Number(where) || 0, 0), n);
      const inner = radii[k - 1] ?? 0;
      const next = radii[k] ?? 0;
      const x = k === 0 ? 24 : k === n ? cx : cx - (inner + next) / 2;
      const y = k === 0 ? H - 16 : k === n ? cy + 14 : cy + 6;
      marks.push(
        <g key={`d${i}`}>
          <circle cx={x} cy={y} r={5} className="mv-venn__dot" />
          <text x={x} y={y + 18} textAnchor="middle" className="mv-venn__dotlabel">
            {name}
          </text>
        </g>,
      );
    });
  } else {
    const two = mode === "overlap" ? 46 : 92;
    const r = mode === "overlap" ? 74 : 62;
    const xs = [W / 2 - two, W / 2 + two];
    sets.slice(0, 2).forEach((label, i) => {
      shapes.push(<circle key={`c${i}`} cx={xs[i]} cy={cy} r={r} className={`mv-venn__set mv-venn__set--${i}`} />);
      shapes.push(
        <text key={`t${i}`} x={xs[i]} y={cy - r - 6} textAnchor="middle" className="mv-venn__label">
          {label}
        </text>,
      );
    });
    dots.forEach(([name, where], i) => {
      const w = where ?? "0";
      const x =
        w === "12" ? W / 2 : w === "1" ? xs[0] - (mode === "overlap" ? 34 : 0) : w === "2" ? xs[1] + (mode === "overlap" ? 34 : 0) : 28;
      const y = w === "0" ? H - 16 : cy;
      marks.push(
        <g key={`d${i}`}>
          <circle cx={x} cy={y} r={5} className="mv-venn__dot" />
          <text x={x} y={y + 18} textAnchor="middle" className="mv-venn__dotlabel">
            {name}
          </text>
        </g>,
      );
    });
  }

  return (
    <Frame kind="venn" title={meta.title} note={meta.note}>
      <svg className="mv-venn" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={meta.title ?? "Diagram Venn"}>
        {shapes}
        {marks}
      </svg>
    </Frame>
  );
};

const RENDERERS: Record<string, React.FC<{ spec: string }>> = {
  board: BoardVisual,
  chain: ChainVisual,
  steps: StepsVisual,
  bars: BarsVisual,
  graph: GraphVisual,
  venn: VennVisual,
};

export const VISUAL_KINDS = Object.keys(RENDERERS);

export const ModuleVisualBlock: React.FC<{ kind: string; spec: string }> = ({ kind, spec }) => {
  const Renderer = RENDERERS[kind];
  if (!Renderer) return <pre className="md-code">{spec}</pre>;
  return <Renderer spec={spec} />;
};
