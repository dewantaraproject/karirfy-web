import React from "react";
import type { MencongakVisualSpec } from "../../lib/mencongakEngine";
import { RichMathText } from "../quiz/RichMathText";

interface MencongakGuideVisualProps {
  visual: MencongakVisualSpec;
}

const ACCENT_SURFACE_STYLE: React.CSSProperties = {
  background: "var(--phase-tint-strong, var(--ctrl))",
  color: "var(--phase-ink, var(--text-primary))",
};

const SUBTLE_ACCENT_STYLE: React.CSSProperties = {
  background: "var(--phase-tint, var(--ctrl))",
  color: "var(--phase-ink, var(--text-primary))",
};

function StepArrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className="h-3.5 w-3.5 shrink-0 text-[var(--text-tertiary)]"
    >
      <path
        d="M3 8h9.5M9.5 4.5 13 8l-3.5 3.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MencongakGuideVisual({ visual }: MencongakGuideVisualProps) {
  return (
    <div className="rounded-2xl bg-[var(--bg-card)] px-3.5 py-3 shadow-sm">
      <div className="mb-2.5 text-[11px] font-semibold tracking-wide text-[var(--text-tertiary)]">
        <RichMathText text={visual.caption} />
      </div>

      {visual.kind === "digit-split" && (
        <div className="flex flex-wrap items-center gap-2">
          <div className="rounded-xl bg-[var(--ctrl)] px-3 py-2 text-xs sm:text-sm font-bold text-[var(--text-primary)]">
            <RichMathText text={visual.source} />
          </div>
          <StepArrow />
          {visual.blocks.map((block, index) => {
            const isAccent = block.tone === "accent";
            const toneClass = isAccent
              ? ""
              : block.tone === "primary"
                ? "bg-[var(--ctrl)] text-[var(--text-primary)]"
                : "bg-[var(--ctrl)] text-[var(--text-secondary)]";
            return (
              <React.Fragment key={`${block.value}-${index}`}>
                <div
                  className={`rounded-xl px-3 py-1.5 text-center ${toneClass}`}
                  style={isAccent ? ACCENT_SURFACE_STYLE : undefined}
                >
                  <div className="text-xs sm:text-sm font-bold leading-snug">
                    <RichMathText text={block.value} />
                  </div>
                  <div className="mt-0.5 text-[10px] font-medium opacity-80 leading-tight">
                    <RichMathText text={block.label} />
                  </div>
                </div>
                {index < visual.blocks.length - 1 && (
                  <span className="text-xs font-bold text-[var(--text-tertiary)]" aria-hidden="true">
                    |
                  </span>
                )}
              </React.Fragment>
            );
          })}
          <span className="text-xs font-bold text-[var(--text-tertiary)]" aria-hidden="true">
            =
          </span>
          <div
            className="rounded-xl px-3 py-2 text-xs sm:text-sm font-extrabold"
            style={ACCENT_SURFACE_STYLE}
          >
            <RichMathText text={visual.result} />
          </div>
        </div>
      )}

      {visual.kind === "flow-steps" && (
        <div className="flex flex-wrap items-center gap-2">
          {visual.nodes.map((node, index) => {
            const isAccent = node.tone === "accent";
            const toneClass = isAccent
              ? ""
              : node.tone === "primary"
                ? "bg-[var(--ctrl)] text-[var(--text-primary)]"
                : "bg-[var(--ctrl)] text-[var(--text-secondary)]";
            return (
              <React.Fragment key={`${node.expr}-${index}`}>
                <div
                  className={`rounded-xl px-3 py-2 ${toneClass}`}
                  style={isAccent ? ACCENT_SURFACE_STYLE : undefined}
                >
                  <div className="text-xs sm:text-sm font-bold leading-snug">
                    <RichMathText text={node.expr} />
                  </div>
                  <div className="mt-0.5 text-[10px] font-medium opacity-80 leading-tight">
                    <RichMathText text={node.label} />
                  </div>
                </div>
                {index < visual.nodes.length - 1 && <StepArrow />}
              </React.Fragment>
            );
          })}
        </div>
      )}

      {visual.kind === "cancel-fraction" && (
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex flex-col items-center rounded-xl bg-[var(--ctrl)] px-3.5 py-2">
            <div className="flex items-center gap-1.5 pb-1 text-xs sm:text-sm font-bold text-[var(--text-primary)] border-b border-[var(--line-strong)]">
              <RichMathText text={visual.numeratorKeep} />
              <span className="text-[var(--text-tertiary)]">x</span>
              <span className="rounded-md bg-[var(--bg-card)] px-1.5 py-0.5 text-[var(--text-tertiary)] line-through opacity-75">
                <RichMathText text={visual.cancelToken} />
              </span>
            </div>
            <div className="flex items-center gap-1.5 pt-1 text-xs sm:text-sm font-bold text-[var(--text-primary)]">
              <span className="rounded-md bg-[var(--bg-card)] px-1.5 py-0.5 text-[var(--text-tertiary)] line-through opacity-75">
                <RichMathText text={visual.cancelToken} />
              </span>
              {visual.denominatorKeep ? (
                <>
                  <span className="text-[var(--text-tertiary)]">x</span>
                  <RichMathText text={visual.denominatorKeep} />
                </>
              ) : null}
            </div>
          </div>
          <StepArrow />
          <div
            className="rounded-xl px-3.5 py-2 text-xs sm:text-sm font-extrabold"
            style={ACCENT_SURFACE_STYLE}
          >
            <RichMathText text={visual.result} />
          </div>
        </div>
      )}

      {visual.kind === "ending-why" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {visual.pairs.map((pair) => (
            <div
              key={pair.ending}
              className="rounded-xl bg-[var(--ctrl)] px-3 py-2"
            >
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-[var(--text-primary)]">
                <span>{pair.ending}</span>
                <span
                  className="rounded-lg px-2 py-0.5"
                  style={SUBTLE_ACCENT_STYLE}
                >
                  {pair.candidates}
                </span>
              </div>
              <div className="mt-1 text-[11px] text-[var(--text-tertiary)] leading-snug">
                <RichMathText text={pair.proof} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
