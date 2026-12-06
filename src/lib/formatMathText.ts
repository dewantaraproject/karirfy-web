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

/**
 * Render inline ASCII math notation cleanly for plain-string UI fallback surfaces:
 * - Exponents: p^2, x^3, 10^-2, (a+b)^2, 2^n -> Unicode superscripts
 * - Radicals: akar(...) / sqrt(...) -> √(...)
 * - Constant: math-context lowercase `pi` -> π
 */
export function formatInlineMathNotation(text: string): string {
  if (!text) return text;

  let out = text;

  if (out.includes("^")) {
    out = out.replace(
      /([A-Za-z0-9)\]])\^(-?[0-9]+|n)\b/g,
      (_match, base: string, exp: string) => {
        const sup = exp
          .split("")
          .map((ch) => SUPERSCRIPT_MAP[ch] ?? ch)
          .join("");
        return `${base}${sup}`;
      },
    );
  }

  if (/\b(?:akar|sqrt)\s*\(/i.test(out)) {
    out = out.replace(/\b(?:akar|sqrt)\s*\(/gi, "\u221a(");
  }

  if (/\bpi\b/.test(out) || /\dpi\b/.test(out)) {
    // Convert lowercase `pi` only when adjacent to math operators, digits, or geometry cues.
    out = out.replace(
      /(?<=^|[\s(=+\-*/\u00d7\u00f7:^\[]|\d)pi(?=\s*(?:[=+\-*/\u00d7\u00f7:^)\],.<>]|x\s|\d|\b[rd]\b|cm|m\b|rad|derajat|kuadrat|$))/g,
      "\u03c0",
    );
    out = out.replace(
      /(?<=\b(?:gunakan|nilai|dengan|diketahui|luas|keliling|volume|sudut|radian)\s+)pi\b/gi,
      (match) => (match === "pi" ? "\u03c0" : match),
    );
  }

  return out;
}
