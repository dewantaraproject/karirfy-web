import React, { useId, useMemo } from "react";
import {
  parseQuestionStem,
  resolveQuestionPhaseTone,
  type ParsedRouteNode,
  type QuestionPhaseTone,
} from "../../lib/questionVisualParser";
import { cn } from "../../lib/utils";
import type { QuestionItem } from "../../types";
import { RichMathText } from "./RichMathText";

const NODE_R = 19;

const PHASE_GRAD_STOPS: Record<QuestionPhaseTone, [string, string, string]> = {
  "c-rose": ["#6b2446", "#45162d", "#240c18"],
  "c-dune": ["#3f4a24", "#283017", "#161b0d"],
  "c-mauve": ["#4f2d6e", "#331c49", "#1c1029"],
  "c-sapphire": ["#1e4273", "#132b4f", "#0b182c"],
  "c-crimson": ["#8b1a1a", "#5c1012", "#2b090b"],
  "c-graphite": ["#333640", "#22242c", "#15171c"],
};

function buildEdgePath(
  a: ParsedRouteNode,
  b: ParsedRouteNode,
  curveOffset: number,
): string {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const gap = NODE_R + 4;

  if (Math.abs(curveOffset) < 1) {
    const x1 = a.x + ux * gap;
    const y1 = a.y + uy * gap;
    const x2 = b.x - ux * gap;
    const y2 = b.y - uy * gap;
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }

  const cx = (a.x + b.x) / 2 + nx * curveOffset;
  const cy = (a.y + b.y) / 2 + ny * curveOffset;
  const sLen = Math.hypot(cx - a.x, cy - a.y) || 1;
  const eLen = Math.hypot(b.x - cx, b.y - cy) || 1;
  const x1 = a.x + ((cx - a.x) / sLen) * gap;
  const y1 = a.y + ((cy - a.y) / sLen) * gap;
  const x2 = b.x - ((b.x - cx) / eLen) * gap;
  const y2 = b.y - ((b.y - cy) / eLen) * gap;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

export interface QuestionStructuredStemProps {
  question: Pick<QuestionItem, "question" | "type" | "category" | "matrixData">;
  className?: string;
}

/**
 * Renders structured Jewel Liquid Glass visuals extracted from question stems
 * (pipe tables, directed route graphs, fraction sequences, P/Q/R quantity cards,
 * math expression spotlights, and roman/sufficiency statements) while preserving prose.
 */
export const QuestionStructuredStem: React.FC<QuestionStructuredStemProps> = ({
  question,
  className,
}) => {
  const uid = useId().replace(/:/g, "");
  const parsed = useMemo(() => parseQuestionStem(question.question || ""), [question.question]);
  const phaseTone = useMemo(
    () => resolveQuestionPhaseTone(question, parsed.primaryVisualKind),
    [question, parsed.primaryVisualKind],
  );
  const gradStops = PHASE_GRAD_STOPS[phaseTone];

  if (!parsed.blocks.length) return null;

  return (
    <div className={cn("qv-stem", className)} data-phase-tone={phaseTone}>
      {parsed.blocks.map((block, bIdx) => {
        const key = `qb-${bIdx}`;

        if (block.kind === "prose") {
          return (
            <div key={key} className="qv-prose">
              <RichMathText text={block.text} />
            </div>
          );
        }

        if (block.kind === "table") {
          const { headers, rows, numericCols } = block.table;
          return (
            <div key={key} className="qv-card qv-table-card">
              <div
                className="qv-table-scroll q-visual-scroll"
                role="region"
                tabIndex={0}
                aria-label="Tabel data soal"
              >
                <table className="qv-table">
                  <thead>
                    <tr>
                      {headers.map((head, cIdx) => (
                        <th
                          key={cIdx}
                          scope="col"
                          className={numericCols[cIdx] ? "is-num" : undefined}
                        >
                          <RichMathText text={head} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row, rIdx) => {
                      const hasQueryInRow = row.some((c) => c.trim() === "?");
                      return (
                        <tr key={rIdx} className={hasQueryInRow ? "is-query-row" : undefined}>
                          {headers.map((_, cIdx) => {
                            const cell = row[cIdx] ?? "";
                            const trimmedCell = cell.trim();
                            const isQ = trimmedCell === "?" || trimmedCell === "(?)";
                            return (
                              <td
                                key={cIdx}
                                className={cn(
                                  numericCols[cIdx] && "is-num",
                                  cIdx === 0 && !numericCols[cIdx] && "is-row-label",
                                  isQ && "is-qmark-cell",
                                )}
                              >
                                {isQ ? (
                                  <span className="qv-qmark-chip" aria-label="Nilai yang dicari">
                                    ?
                                  </span>
                                ) : (
                                  <RichMathText text={cell} />
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          );
        }

        if (block.kind === "route-graph") {
          const { graph } = block;
          const byId = new Map(graph.nodes.map((n) => [n.id, n]));
          const hasMust = graph.nodes.some((n) => n.role === "must");
          const hasBan = graph.nodes.some((n) => n.role === "ban");
          const arrowId = `qv-arr-${uid}-${bIdx}`;
          const startGradId = `qv-start-${uid}-${bIdx}`;

          return (
            <div key={key} className="qv-card qv-graph-card">
              <div className="qv-graph-head">
                <span className="qv-card-title">{graph.title || "Peta Jaringan Rute"}</span>
                {graph.constraints.length > 0 && (
                  <div className="qv-constraint-chips">
                    {graph.constraints.map((c, cIdx) => {
                      const lower = c.toLowerCase();
                      const isBan = lower.includes("dilarang") || lower.includes("hindari");
                      const isMust = lower.includes("wajib");
                      return (
                        <span
                          key={cIdx}
                          className={cn(
                            "qv-constraint-chip",
                            isBan && "is-ban",
                            isMust && "is-must",
                          )}
                        >
                          {c}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="qv-graph-frame">
                <svg
                  className="qv-graph-svg"
                  viewBox={`0 0 ${graph.width || 360} ${graph.height || 220}`}
                  role="img"
                  aria-label={graph.title || "Diagram jaringan rute"}
                >
                  <defs>
                    <marker
                      id={arrowId}
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="6.5"
                      markerHeight="6.5"
                      orient="auto-start-reverse"
                    >
                      <path d="M0 1 L10 5 L0 9 z" className="qv-graph-head-mark" />
                    </marker>
                    <linearGradient id={startGradId} x1="10%" y1="8%" x2="90%" y2="92%">
                      <stop offset="0%" stopColor={gradStops[0]} />
                      <stop offset="56%" stopColor={gradStops[1]} />
                      <stop offset="100%" stopColor={gradStops[2]} />
                    </linearGradient>
                  </defs>

                  {graph.edges.map((edge, eIdx) => {
                    const a = byId.get(edge.from);
                    const b = byId.get(edge.to);
                    if (!a || !b) return null;
                    const touchesBan = a.role === "ban" || b.role === "ban";
                    const d = buildEdgePath(a, b, edge.curveOffset);
                    return (
                      <path
                        key={eIdx}
                        d={d}
                        fill="none"
                        className={cn(
                          "qv-graph-edge",
                          edge.both && "qv-graph-edge--two",
                          touchesBan && "qv-graph-edge--ban",
                        )}
                        markerEnd={`url(#${arrowId})`}
                        markerStart={edge.both ? `url(#${arrowId})` : undefined}
                      />
                    );
                  })}

                  {graph.nodes.map((node) => (
                    <g
                      key={node.id}
                      className={`qv-graph-node qv-gn-${node.role}`}
                    >
                      {node.role === "goal" && (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={NODE_R + 4.5}
                          className="qv-graph-goal-halo"
                        />
                      )}
                      {node.role === "must" && (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={NODE_R + 4}
                          className="qv-graph-must-halo"
                        />
                      )}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={NODE_R}
                        style={node.role === "start" ? { fill: `url(#${startGradId})` } : undefined}
                      />
                      <text x={node.x} y={node.y + 5} textAnchor="middle">
                        {node.id}
                      </text>
                      {node.role === "ban" && (
                        <line
                          x1={node.x - 10}
                          y1={node.y + 9}
                          x2={node.x + 10}
                          y2={node.y - 9}
                          className="qv-graph-ban-strike"
                        />
                      )}
                    </g>
                  ))}
                </svg>
              </div>

              <div className="qv-graph-legend">
                <span className="qv-legend-item">
                  <i className="qv-dot qv-dot--start" /> Mulai
                </span>
                <span className="qv-legend-item">
                  <i className="qv-dot qv-dot--goal" /> Tujuan
                </span>
                {hasMust && (
                  <span className="qv-legend-item">
                    <i className="qv-dot qv-dot--must" /> Wajib
                  </span>
                )}
                {hasBan && (
                  <span className="qv-legend-item">
                    <i className="qv-dot qv-dot--ban" /> Dilarang
                  </span>
                )}
                <span className="qv-legend-item">→ satu arah</span>
                <span className="qv-legend-item">↔ dua arah</span>
              </div>
            </div>
          );
        }

        if (block.kind === "fraction-sequence") {
          return (
            <div key={key} className="qv-card qv-seq-card">
              <div className="qv-card-title">Pola Barisan Pecahan</div>
              <div className="qv-seq-track" role="list" aria-label="Barisan pecahan">
                {block.terms.map((term, tIdx) => (
                  <React.Fragment key={tIdx}>
                    {tIdx > 0 && (
                      <span className="qv-seq-arrow" aria-hidden="true">
                        →
                      </span>
                    )}
                    <div
                      role="listitem"
                      className={cn("qv-seq-tile", term.isQuery && "is-query")}
                    >
                      {term.isQuery ? (
                        <span aria-label="Suku yang dicari">?</span>
                      ) : term.num && term.den ? (
                        <span className="q-frac-wrap">
                          {term.whole ? <span className="q-frac-whole">{term.whole} </span> : null}
                          <span className="q-frac">
                            <span className="q-frac-num">{term.num}</span>
                            <span className="q-frac-sr">/</span>
                            <span className="q-frac-den">{term.den}</span>
                          </span>
                        </span>
                      ) : (
                        <RichMathText text={term.raw} />
                      )}
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          );
        }

        if (block.kind === "quantity-cards") {
          return (
            <div
              key={key}
              className={cn(
                "qv-quant-grid",
                block.items.length === 2 ? "is-two" : "is-three",
              )}
              role="group"
              aria-label="Perbandingan kuantitas"
            >
              {block.items.map((item, qIdx) => (
                <div key={`${item.label}-${qIdx}`} className="qv-card qv-quant-card">
                  <span className="qv-quant-badge">{item.label}</span>
                  <div className="qv-quant-val">
                    <RichMathText text={item.expression} />
                  </div>
                </div>
              ))}
            </div>
          );
        }

        if (block.kind === "math-spotlight") {
          return (
            <div key={key} className="qv-card qv-formula-card" role="group" aria-label="Operasi target">
              <span className="qv-formula-kicker">Operasi Target</span>
              <div className="qv-formula-expr">
                <RichMathText text={block.expression} />
              </div>
            </div>
          );
        }

        if (block.kind === "statements") {
          return (
            <div
              key={key}
              className={cn(
                "qv-card qv-stmt-card",
                block.variant === "sufficiency" && "is-sufficiency",
              )}
            >
              <ul
                className="qv-stmt-list"
                aria-label={
                  block.variant === "sufficiency"
                    ? "Pernyataan kecukupan data"
                    : "Daftar pernyataan"
                }
              >
                {block.items.map((item, sIdx) => (
                  <li key={`${item.marker}-${sIdx}`} className="qv-stmt-row">
                    <span className="qv-stmt-badge">{item.marker}</span>
                    <span className="qv-stmt-text">
                      <RichMathText text={item.text} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        }

        return null;
      })}
    </div>
  );
};
