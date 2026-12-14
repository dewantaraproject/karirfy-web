import React from "react";
import {
  parseRouteOptionChain,
  tokenizeInlineMath,
  type InlineMathToken,
} from "../../lib/questionVisualParser";
import { cn } from "../../lib/utils";

const SUPERSCRIPT_MAP: Record<string, string> = {
  "0": "⁰",
  "1": "¹",
  "2": "²",
  "3": "³",
  "4": "⁴",
  "5": "⁵",
  "6": "⁶",
  "7": "⁷",
  "8": "⁸",
  "9": "⁹",
  "+": "⁺",
  "-": "⁻",
  n: "ⁿ",
};

function mapSuperscriptGlyphs(exp: string): string | null {
  if (!exp) return null;
  let out = "";
  for (const ch of exp) {
    const mapped = SUPERSCRIPT_MAP[ch];
    if (!mapped) return null;
    out += mapped;
  }
  return out;
}

function renderTokens(
  tokens: InlineMathToken[],
  keyPrefix: string,
  depth = 0,
): React.ReactNode {
  return tokens.map((token, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (token.kind === "text") {
      return <React.Fragment key={key}>{token.value}</React.Fragment>;
    }
    if (token.kind === "symbol") {
      return (
        <span key={key} className="q-math-sym">
          {token.value}
        </span>
      );
    }
    if (token.kind === "sup") {
      const unicodeGlyphs = mapSuperscriptGlyphs(token.exp);
      const baseNode =
        depth < 3 && token.base.length > 1
          ? renderTokens(tokenizeInlineMath(token.base), `${key}-b`, depth + 1)
          : token.base;
      return (
        <span key={key} className="q-sup-wrap">
          {baseNode}
          {unicodeGlyphs ? (
            <sup className="q-sup q-sup-glyph">{unicodeGlyphs}</sup>
          ) : (
            <sup className="q-sup">{token.exp}</sup>
          )}
        </span>
      );
    }
    if (token.kind === "fraction") {
      return (
        <span key={key} className="q-frac-wrap">
          {token.whole ? <span className="q-frac-whole">{token.whole} </span> : null}
          <span className="q-frac">
            <span className="q-frac-num">{token.num}</span>
            <span className="q-frac-sr">/</span>
            <span className="q-frac-den">{token.den}</span>
          </span>
          {token.suffix ? <span className="q-frac-suffix">{token.suffix}</span> : null}
        </span>
      );
    }
    const bodyText = token.body.trim();
    const needsSrParens = /[+\-*/:x×÷\s]/.test(bodyText);
    const bodyNode =
      depth < 4 ? renderTokens(tokenizeInlineMath(token.body), `${key}-r`, depth + 1) : token.body;
    return (
      <span key={key} className="q-radical">
        {token.prefix ? (
          <span className="q-radical-prefix">{token.prefix.trim()}</span>
        ) : null}
        <span className="q-radical-box">
          <span className="q-frac-sr">
            {token.index === "3" ? (needsSrParens ? "∛(" : "∛") : needsSrParens ? "√(" : "√"}
          </span>
          {token.index ? (
            <span className="q-radical-index" aria-hidden="true">
              {token.index}
            </span>
          ) : null}
          <svg
            className="q-radical-hook"
            viewBox="0 0 12 20"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M1 11.5 L3.2 11.5 L5.6 18.6 L10.6 0.75 L12 0.75"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <span className="q-radicand">{bodyNode}</span>
          {needsSrParens ? <span className="q-frac-sr">)</span> : null}
        </span>
      </span>
    );
  });
}

export interface RichMathTextProps {
  text: string;
  className?: string;
  allowRoutePills?: boolean;
}

/**
 * Renders inline math expressions (stacked fractions, radicals with vinculum,
 * exponents, math symbols) and optional route pill chains cleanly.
 */
export const RichMathText: React.FC<RichMathTextProps> = ({
  text,
  className,
  allowRoutePills = false,
}) => {
  if (!text) return null;

  if (allowRoutePills) {
    const chain = parseRouteOptionChain(text);
    if (chain && chain.length >= 2) {
      return (
        <span className={cn("q-route-chain", className)}>
          {chain.map((node, idx) => (
            <React.Fragment key={`${node}-${idx}`}>
              {idx > 0 && (
                <span className="q-route-arrow" aria-hidden="true">
                  {" → "}
                </span>
              )}
              <span className="q-route-pill">{node}</span>
            </React.Fragment>
          ))}
        </span>
      );
    }
  }

  const content = renderTokens(tokenizeInlineMath(text), "rm");
  if (className) {
    return <span className={className}>{content}</span>;
  }
  return <>{content}</>;
};
