// @vitest-environment jsdom
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ModuleRichMarkdown } from "../ModuleRichMarkdown";
import { parseVisualCell, VISUAL_KINDS } from "../ModuleVisualBlock";
import { PHASE8_VERBAL_NUM_MODULES } from "../../../data/modules/phase8SkdTiuVerbalNum";
import { PHASE8_FIGURAL_MODULES } from "../../../data/modules/phase8SkdTiuFigural";

function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => collectStrings(v, out));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => collectStrings(v, out));
  return out;
}

describe("ModuleVisualBlock DSL", () => {
  it("parses cells with tones and gaps", () => {
    expect(parseVisualCell("B@a")).toEqual({ text: "B", tone: "a" });
    expect(parseVisualCell("_")).toEqual({ text: "", tone: "g" });
    expect(parseVisualCell("plain", "b")).toEqual({ text: "plain", tone: "b" });
  });

  it("renders every visual kind without falling back to raw text", () => {
    const md = [
      "```board\nhead: auto\nA@a | B@b | _\n```",
      "```chain\nX@a | (>) | Y@b\n```",
      "```steps\nSatu | Isi\n```",
      "```bars\nA | 3 | a\nB | 6 | b\n```",
      "```graph\nnode: P 0 0 start\nnode: Q 1 0 goal\nedge: P > Q\n```",
      "```venn\nmode: nested\nsets: A | B\ndot: x | 2\n```",
    ].join("\n");
    const html = renderToStaticMarkup(<ModuleRichMarkdown text={md} />);
    expect(html).not.toContain("<pre");
    for (const kind of VISUAL_KINDS) expect(html).toContain(`mv--${kind}`);
  });
});

describe("TIU Fase 8 visual blocks are well-formed", () => {
  const modules = [...PHASE8_VERBAL_NUM_MODULES, ...PHASE8_FIGURAL_MODULES];

  it("every fenced block is closed, known, and non-empty", () => {
    for (const mod of modules) {
      for (const str of collectStrings(mod)) {
        const fences = str.split("\n").filter((l) => l.trim().startsWith("```"));
        expect(fences.length % 2, `Unbalanced fence in ${mod.id}: ${str.slice(0, 80)}`).toBe(0);
        const re = /```([a-z]+)\n([\s\S]*?)\n```/g;
        let m: RegExpExecArray | null;
        while ((m = re.exec(str)) !== null) {
          expect(VISUAL_KINDS, `Unknown visual "${m[1]}" in ${mod.id}`).toContain(m[1]);
          expect(m[2].trim().length, `Empty ${m[1]} block in ${mod.id}`).toBeGreaterThan(0);
          if (m[1] === "graph") {
            expect(m[2], `Graph without nodes in ${mod.id}`).toMatch(/node:/);
          }
        }
      }
    }
  });

  it("renders all module copy through the markdown renderer without raw fallback", () => {
    for (const mod of modules) {
      for (const str of collectStrings(mod)) {
        if (!str.includes("```")) continue;
        const html = renderToStaticMarkup(<ModuleRichMarkdown text={str} />);
        expect(html, `Raw fallback <pre> in ${mod.id}`).not.toContain("<pre");
      }
    }
  });
});
