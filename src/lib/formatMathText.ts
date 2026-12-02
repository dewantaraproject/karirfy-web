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
 * Render simple inline ASCII exponents (e.g. p^2, x^3, 10^-2, (a+b)^2, 2^n)
 * as readable Unicode superscripts without altering unrelated text.
 */
export function formatInlineMathNotation(text: string): string {
  if (!text || !text.includes("^")) return text;
  return text.replace(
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
