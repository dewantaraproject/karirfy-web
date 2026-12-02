import type { ThemeMode } from "../types";

/**
 * Normalize inline SVG data URIs while preserving true black and white shape fills.
 * Figural questions carry test semantics on black vs white fills (for example,
 * "segitiga hitam" and "persegi putih"), so we never invert dark/light fills and
 * render SVG frames on a neutral light-paper surface (#f8fafc) in both themes.
 */
export function themeQuestionSvg(source: string, _theme: ThemeMode): string {
  const inline = source.match(/^data:image\/svg\+xml(?:;utf8|;charset=utf-8)?,(.*)$/is);
  if (!inline) return source;
  try {
    let svg = decodeURIComponent(inline[1].replace(/%(?![0-9a-f]{2})/gi, "%25"));
    if (!/^\s*<svg\b/i.test(svg)) return source;
    svg = svg
      .replace(/^(\s*<svg\b[^>]*>)\s*(<rect\b[^>]*\/>)/i, (match, root: string, rect: string) => {
        const attr = (tag: string, name: string) =>
          tag.match(new RegExp(`\\s${name}=['"]([^'"]+)['"]`, "i"))?.[1];
        const white = ["#ffffff", "#fff", "white"].includes(
          attr(rect, "fill")?.toLowerCase() ?? "",
        );
        const viewBox = attr(root, "viewBox")?.split(/[\s,]+/);
        const full =
          attr(rect, "width") === (viewBox?.[2] ?? attr(root, "width")) &&
          attr(rect, "height") === (viewBox?.[3] ?? attr(root, "height"));
        return white &&
          full &&
          Number(attr(rect, "x") ?? 0) === 0 &&
          Number(attr(rect, "y") ?? 0) === 0
          ? root
          : match;
      })
      .replace(/\bbackground(?:-color)?\s*:\s*(?:#ffffff|#fff|white)\s*;?/gi, "");
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  } catch {
    return source;
  }
}
