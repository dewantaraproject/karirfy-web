import { describe, expect, it } from "vitest";
import { CPNS_2026_QUESTIONS } from "../../data/questionBank/cpns2026Questions";
import { CPNS_2026_TIU_EXPANSION_QUESTIONS } from "../../data/questionBank/cpns2026TiuExpansion";
import { TIU_QUANTITATIVE_COMPARE_QUESTIONS } from "../../data/questionBank/tiuQuantitativeCompare";
import { formatInlineMathNotation } from "../formatMathText";
import {
  parseQuestionStem,
  parseRouteOptionChain,
  resolveQuestionPhaseTone,
  tokenizeInlineMath,
} from "../questionVisualParser";

describe("formatInlineMathNotation", () => {
  it("preserves ASCII exponents as Unicode superscripts and formats akar(...) and math-context pi", () => {
    expect(formatInlineMathNotation("Diketahui p^2 = 16 dan x^3 - 10^-2 = y^2.")).toBe(
      "Diketahui p² = 16 dan x³ - 10⁻² = y².",
    );
    expect(formatInlineMathNotation("Suku ke-n adalah 2^n + (a+b)^2")).toBe(
      "Suku ke-n adalah 2ⁿ + (a+b)²",
    );
    expect(formatInlineMathNotation("Teks biasa tanpa pangkat")).toBe("Teks biasa tanpa pangkat");

    expect(formatInlineMathNotation("P = akar(18) + akar(8) dan sqrt(13^2 - 12^2)")).toBe(
      "P = √(18) + √(8) dan √(13² - 12²)",
    );
    expect(formatInlineMathNotation("Luas lingkaran gunakan pi = 22/7, keliling = 2pi r")).toBe(
      "Luas lingkaran gunakan π = 22/7, keliling = 2π r",
    );
    expect(formatInlineMathNotation("Raspberry Pi, API, pipa air, dan KPI tidak berubah")).toBe(
      "Raspberry Pi, API, pipa air, dan KPI tidak berubah",
    );
  });
});

describe("tokenizeInlineMath", () => {
  it("parses radicals with balanced parentheses and optional coefficients", () => {
    expect(tokenizeInlineMath("12 akar(64 + 36) + sqrt((x + 1)^2 + 4)")).toEqual([
      { kind: "radical", body: "64 + 36", prefix: "12" },
      { kind: "text", value: " + " },
      { kind: "radical", body: "(x + 1)^2 + 4" },
    ]);

    expect(tokenizeInlineMath("Kuantitas Q = \u221aa dan \u221a0,81")).toEqual([
      { kind: "text", value: "Kuantitas Q = " },
      { kind: "radical", body: "a" },
      { kind: "text", value: " dan " },
      { kind: "radical", body: "0,81" },
    ]);

    expect(tokenizeInlineMath("\u221a1.296 + \u221b729")).toEqual([
      { kind: "radical", body: "1.296" },
      { kind: "text", value: " + " },
      { kind: "radical", body: "729", index: "3" },
    ]);
  });

  it("parses mixed and numeric fractions without false positives on dates, units, or 41/110", () => {
    expect(tokenizeInlineMath("4 1/3 + 33 1/3% - 37/43")).toEqual([
      { kind: "fraction", whole: "4", num: "1", den: "3" },
      { kind: "text", value: " + " },
      { kind: "fraction", whole: "33", num: "1", den: "3", suffix: "%" },
      { kind: "text", value: " - " },
      { kind: "fraction", num: "37", den: "43" },
    ]);

    const unsafeCases = [
      "Layanan 24/7 aktif",
      "Kemerdekaan 17/08/1945",
      "KepmenPANRB No. 674/2026 dan PP 94/2021",
      "Pasal 5/12 UU Tipikor",
      "Kecepatan 60 km/jam atau 15 m/detik dan tarif Rp/kg",
      "Progres soal 41/110 telah dikerjakan",
    ];
    for (const sample of unsafeCases) {
      const tokens = tokenizeInlineMath(sample);
      expect(tokens.some((t) => t.kind === "fraction"), `Unexpected fraction in: ${sample}`).toBe(
        false,
      );
    }
  });

  it("parses exponents, math-context pi, multiplication x, and division : safely", () => {
    expect(tokenizeInlineMath("27^(2/3) + (a+b)^2 + 10^-2")).toEqual([
      { kind: "sup", base: "27", exp: "2/3" },
      { kind: "text", value: " + " },
      { kind: "sup", base: "(a+b)", exp: "2" },
      { kind: "text", value: " + " },
      { kind: "sup", base: "10", exp: "-2" },
    ]);

    expect(tokenizeInlineMath("48 x 12,5 + pi * 1")).toEqual([
      { kind: "text", value: "48 " },
      { kind: "symbol", value: "\u00d7" },
      { kind: "text", value: " 12,5 + " },
      { kind: "symbol", value: "\u03c0" },
      { kind: "text", value: " * 1" },
    ]);

    expect(tokenizeInlineMath("8,75 : 0,25")).toEqual([
      { kind: "text", value: "8,75 " },
      { kind: "symbol", value: "\u00f7" },
      { kind: "text", value: " 0,25" },
    ]);

    // Clock times, variable x, and ratios must NOT be mangled; 1/2^2, tight 1x2, <=, >=, !=, -> stay accurate
    expect(tokenizeInlineMath("Pukul 07:30, skala 1 : 20.000, dan x^2 - 6x + 14")).toEqual([
      { kind: "text", value: "Pukul 07:30, skala 1 : 20.000, dan " },
      { kind: "sup", base: "x", exp: "2" },
      { kind: "text", value: " - 6x + 14" },
    ]);
    expect(tokenizeInlineMath("1 - 1/2^2 + 1/(1x2) dengan x <= 3, y >= 0, a != b, P -> Q")).toEqual([
      { kind: "text", value: "1 - 1/" },
      { kind: "sup", base: "2", exp: "2" },
      { kind: "text", value: " + 1/(1" },
      { kind: "symbol", value: "\u00d7" },
      { kind: "text", value: "2) dengan x " },
      { kind: "symbol", value: "\u2264" },
      { kind: "text", value: " 3, y " },
      { kind: "symbol", value: "\u2265" },
      { kind: "text", value: " 0, a " },
      { kind: "symbol", value: "\u2260" },
      { kind: "text", value: " b, P " },
      { kind: "symbol", value: "\u2192" },
      { kind: "text", value: " Q" },
    ]);
  });
});

describe("parseRouteOptionChain", () => {
  it("parses pure 2..6 uppercase node chains and ignores suffixed or non-chain options", () => {
    expect(parseRouteOptionChain("K \u2192 L \u2192 M \u2192 P")).toEqual(["K", "L", "M", "P"]);
    expect(parseRouteOptionChain("A -> B -> D -> E")).toEqual(["A", "B", "D", "E"]);
    expect(parseRouteOptionChain("A \u2192 E langsung")).toBeNull();
    expect(parseRouteOptionChain("K")).toBeNull();
    expect(parseRouteOptionChain("A \u2192 B \u2192 C \u2192 D \u2192 E \u2192 F \u2192 G")).toBeNull();
    expect(parseRouteOptionChain("P < Q < R")).toBeNull();
  });
});

describe("parseQuestionStem", () => {
  it("extracts pipe tables, numericCols, hasQuestionMark, and Roman statements while stripping pipes from prose", () => {
    const q = CPNS_2026_TIU_EXPANSION_QUESTIONS.find((item) => item.id === "cpns26_tiu_opt_01")!;
    const parsed = parseQuestionStem(q.question);

    expect(parsed.primaryVisualKind).toBe("table");
    expect(parsed.hasRichVisual).toBe(true);
    const tableBlock = parsed.blocks.find((b) => b.kind === "table");
    const stmtBlock = parsed.blocks.find((b) => b.kind === "statements");

    expect(tableBlock?.kind).toBe("table");
    if (tableBlock?.kind === "table") {
      expect(tableBlock.table.headers).toEqual([
        "Unit",
        "Pagu (Rp juta)",
        "Realisasi (Rp juta)",
        "Berkas Selesai",
      ]);
      expect(tableBlock.table.rows).toHaveLength(4);
      expect(tableBlock.table.numericCols).toEqual([false, true, true, true]);
      expect(tableBlock.table.hasQuestionMark).toBe(false);
    }

    expect(stmtBlock?.kind).toBe("statements");
    if (stmtBlock?.kind === "statements") {
      expect(stmtBlock.variant).toBe("roman");
      expect(stmtBlock.items).toHaveLength(4);
      expect(stmtBlock.items[0].marker).toBe("(I)");
    }

    const proseJoined = parsed.blocks
      .filter((b) => b.kind === "prose")
      .map((b) => b.text)
      .join("\n");
    expect(proseJoined).not.toContain("U1 | 200");
    expect(proseJoined).not.toContain("(I) Persentase");
  });

  it("ignores markdown divider rows and flags pattern tables with '?'", () => {
    const prompt = [
      "Perhatikan tabel berikut:",
      "| X | Y | Z |",
      "|---|---|---|",
      "| 4 | 5 | 23 |",
      "| 8 | 3 | ? |",
    ].join("\n");
    const parsed = parseQuestionStem(prompt);
    expect(parsed.primaryVisualKind).toBe("table");
    const tbl = parsed.blocks.find((b) => b.kind === "table");
    expect(tbl?.kind).toBe("table");
    if (tbl?.kind === "table") {
      expect(tbl.table.rows).toHaveLength(2);
      expect(tbl.table.hasQuestionMark).toBe(true);
      expect(tbl.table.numericCols).toEqual([true, true, true]);
    }
  });

  it("does not misparse absolute-value lines as pipe tables", () => {
    const prompt = "Diketahui x real.\n(1) |x - 3| = 5\n(2) |x + 1| = 7";
    const parsed = parseQuestionStem(prompt);
    expect(parsed.primaryVisualKind).toBe("statements");
    expect(parsed.blocks.some((b) => b.kind === "table")).toBe(false);
  });

  it("extracts directed route graphs across all 6 route questions and bends chords near intermediate nodes", () => {
    const rute2 = CPNS_2026_TIU_EXPANSION_QUESTIONS.find((item) => item.id === "cpns26_tiu_rute_02")!;
    const parsed = parseQuestionStem(rute2.question);
    expect(parsed.primaryVisualKind).toBe("route-graph");
    const graphBlock = parsed.blocks.find((b) => b.kind === "route-graph");
    expect(graphBlock?.kind).toBe("route-graph");

    if (graphBlock?.kind === "route-graph") {
      const { graph } = graphBlock;
      expect(graph.width).toBe(360);
      expect(graph.height).toBe(220);
      expect(graph.nodes).toHaveLength(5);
      expect(graph.edges).toHaveLength(7);
      expect(graph.constraints).toEqual(["Maks. 3 segmen", "Wajib M", "Dilarang N"]);

      const byId = new Map(graph.nodes.map((n) => [n.id, n]));
      expect(byId.get("K")?.role).toBe("start");
      expect(byId.get("P")?.role).toBe("goal");
      expect(byId.get("M")?.role).toBe("must");
      expect(byId.get("N")?.role).toBe("ban");
      expect(byId.get("K")!.x).toBeLessThan(byId.get("P")!.x);
    }

    // 7-node graph puts 3 nodes on top arc so a chord between outer top nodes passes within 22px of middle top node
    const collinearPrompt =
      "Jaringan layanan memiliki tujuh titik (A, B, C, D, E, F, G): satu arah A \u2192 B, B \u2192 C, C \u2192 D, B \u2192 D, D \u2192 G, E \u2192 F. Petugas berangkat dari Titik A menuju Titik G.";
    const collinearParsed = parseQuestionStem(collinearPrompt);
    const colBlock = collinearParsed.blocks.find((b) => b.kind === "route-graph");
    expect(colBlock?.kind).toBe("route-graph");
    if (colBlock?.kind === "route-graph") {
      const bdEdge = colBlock.graph.edges.find((e) => e.from === "B" && e.to === "D");
      expect(bdEdge).toBeDefined();
      expect(Math.abs(bdEdge!.curveOffset)).toBeGreaterThanOrEqual(22);
    }
  });

  it("extracts fraction sequences ending in '?' while keeping only intro prose cleanly", () => {
    const prompt =
      "Tentukan pecahan yang paling tepat untuk melanjutkan barisan berikut:\n2/3, 5/7, 10/13, 17/21, 26/31, ...";
    const parsed = parseQuestionStem(prompt);
    expect(parsed.primaryVisualKind).toBe("fraction-sequence");

    const seqBlock = parsed.blocks.find((b) => b.kind === "fraction-sequence");
    expect(seqBlock?.kind).toBe("fraction-sequence");
    if (seqBlock?.kind === "fraction-sequence") {
      expect(seqBlock.terms).toHaveLength(6);
      expect(seqBlock.terms[0]).toEqual({ raw: "2/3", num: "2", den: "3" });
      expect(seqBlock.terms[5]).toEqual({ raw: "?", isQuery: true });
    }

    const prose = parsed.blocks.filter((b) => b.kind === "prose").map((b) => b.text);
    expect(prose).toEqual(["Tentukan pecahan yang paling tepat untuk melanjutkan barisan berikut:"]);
  });

  it("extracts inline P/Q/R, X/Y, and multiline Kuantitas/Kolom quantity cards", () => {
    const pqr =
      "Diketahui tiga bilangan P = akar(18) + akar(8), Q = akar(50), dan R = akar(26) + 2. Manakah hubungan yang tepat di antara P, Q, dan R?";
    const parsedPqr = parseQuestionStem(pqr);
    expect(parsedPqr.primaryVisualKind).toBe("quantity-cards");
    const qBlock = parsedPqr.blocks.find((b) => b.kind === "quantity-cards");
    expect(qBlock?.kind).toBe("quantity-cards");
    if (qBlock?.kind === "quantity-cards") {
      expect(qBlock.items).toEqual([
        { label: "P", expression: "akar(18) + akar(8)" },
        { label: "Q", expression: "akar(50)" },
        { label: "R", expression: "akar(26) + 2" },
      ]);
    }

    const multilineKolom =
      "Diketahui x real.\n\nKolom A: |x - 3| + 2x\nKolom B: 3 + x";
    const parsedKolom = parseQuestionStem(multilineKolom);
    expect(parsedKolom.primaryVisualKind).toBe("quantity-cards");
    const kBlock = parsedKolom.blocks.find((b) => b.kind === "quantity-cards");
    if (kBlock?.kind === "quantity-cards") {
      expect(kBlock.items).toEqual([
        { label: "Kolom A", expression: "|x - 3| + 2x" },
        { label: "Kolom B", expression: "3 + x" },
      ]);
    }
  });

  it("extracts standalone math spotlight expressions without false positives on ratios or dimensions", () => {
    const spotlights = [
      {
        text: CPNS_2026_TIU_EXPANSION_QUESTIONS.find((q) => q.id === "cpns26_tiu_setara_01")!.question,
        expected: "48 x 12,5",
      },
      {
        text: CPNS_2026_TIU_EXPANSION_QUESTIONS.find((q) => q.id === "cpns26_tiu_setara_05")!.question,
        expected: "8,75 : 0,25",
      },
      {
        text: "Berapakah hasil operasi hitung pecahan campuran dan desimal berikut: ((4 1/3 - 2 3/4) : 19/24) + 1,5 = ...",
        expected: "((4 1/3 - 2 3/4) : 19/24) + 1,5",
      },
    ];

    for (const s of spotlights) {
      const parsed = parseQuestionStem(s.text);
      expect(parsed.primaryVisualKind).toBe("math-spotlight");
      const block = parsed.blocks.find((b) => b.kind === "math-spotlight");
      expect(block?.kind).toBe("math-spotlight");
      if (block?.kind === "math-spotlight") {
        expect(block.expression).toBe(s.expected);
      }
    }

    // Non-spotlight word problems (dimensions, scales, ratios, percentages)
    const qk53 = TIU_QUANTITATIVE_COMPARE_QUESTIONS.find((q) => q.id === "cpns26_tiu_qk_53")!;
    const qk72 = TIU_QUANTITATIVE_COMPARE_QUESTIONS.find((q) => q.id === "cpns26_tiu_qk_72")!;
    const qk20 = TIU_QUANTITATIVE_COMPARE_QUESTIONS.find((q) => q.id === "cpns26_tiu_qk_20")!;
    for (const q of [qk53, qk72, qk20]) {
      const parsed = parseQuestionStem(q.question);
      expect(parsed.primaryVisualKind, `Unexpected visual for ${q.id}`).toBe("none");
      expect(parsed.hasRichVisual).toBe(false);
    }

    // Regression checks for screenshot stems & multiline P/Q cards:
    // 1. Nested ellipsis + 4-level radical strips prose cleanly into math-spotlight without duplicating stem
    const hardQr06 =
      "Hitung hasil paling tepat dari [(1/(1x2) + 1/(2x3) + 1/(3x4) + ... + 1/(15x16)) x 64] + [((8,4^2 - 1,6^2) / 6,8) x (125^(2/3) / 5)] - akar(21 + akar(12 + akar(13 + akar(9)))) = ...";
    const parsedHard06 = parseQuestionStem(hardQr06);
    expect(parsedHard06.primaryVisualKind).toBe("math-spotlight");
    expect(parsedHard06.blocks).toEqual([
      { kind: "prose", text: "Hitung hasil paling tepat dari:" },
      {
        kind: "math-spotlight",
        expression:
          "[(1/(1x2) + 1/(2x3) + 1/(3x4) + ... + 1/(15x16)) x 64] + [((8,4^2 - 1,6^2) / 6,8) x (125^(2/3) / 5)] - akar(21 + akar(12 + akar(13 + akar(9))))",
      },
    ]);

    // 2. Two-sentence quadratic stem preserves Sentence 1 + extracts Sentence 2 full expression (never "2 - 4")
    const extQr05 =
      "Diketahui bilangan real a memenuhi persamaan kuadrat a^2 - 4a + 1 = 0. Nilai eksak dari (a^3 + 1/a^3) - 2(a^2 + 1/a^2) + [(68,75% dari 48) / (37,5% dari 8)] adalah ...";
    const parsedExt05 = parseQuestionStem(extQr05);
    expect(parsedExt05.primaryVisualKind).toBe("math-spotlight");
    expect(parsedExt05.blocks).toEqual([
      {
        kind: "prose",
        text: "Diketahui bilangan real a memenuhi persamaan kuadrat a^2 - 4a + 1 = 0. Nilai eksak dari:",
      },
      {
        kind: "math-spotlight",
        expression: "(a^3 + 1/a^3) - 2(a^2 + 1/a^2) + [(68,75% dari 48) / (37,5% dari 8)]",
      },
    ]);

    // 3. Division ':' inside formula is NOT split at division colon
    const p16Qr02 =
      "Tanpa memakai kalkulator, sederhanakan operasi pembagian campuran akar dan desimal di bawah ini:\n  (akar(3.844) x 2,75) : (0,6875 x 0,8) = ...\n  Pasangan bagi bilangan bulat manakah yang menghasilkan kuosien tepat sama?";
    const parsedP16Qr02 = parseQuestionStem(p16Qr02);
    expect(parsedP16Qr02.blocks).toEqual([
      {
        kind: "prose",
        text: "Tanpa memakai kalkulator, sederhanakan operasi pembagian campuran akar dan desimal di bawah ini:",
      },
      { kind: "math-spotlight", expression: "(akar(3.844) x 2,75) : (0,6875 x 0,8)" },
      {
        kind: "prose",
        text: "Pasangan bagi bilangan bulat manakah yang menghasilkan kuosien tepat sama?",
      },
    ]);

    // 4. Algebraic X/Y quadratic, discount percentage, and CPM sum never emit garbage math-spotlight
    const noSpotlightStems = [
      "Sebuah parameter real m dibatasi oleh syarat jarak mutlak |2m - 5| < 3. Bandingkan besar nilai fungsi kuadrat X = m^2 - 4m + 7 terhadap konstanta Y = 7 pada seluruh rentang m yang sah!",
      "Pada penjualan ritel, ia menetapkan diskon bertingkat 20% + 10% dari harga label.",
      "Jalur Atas (P -> Q) memakan waktu 6 + 4 = 10 hari sebelum penggabungan ke S.",
    ];
    for (const s of noSpotlightStems) {
      expect(parseQuestionStem(s).primaryVisualKind).toBe("none");
    }

    // 5. Multiline P = / Q = upgrades to quantity-cards cleanly
    const tbsQuant =
      "Untuk bilangan real x dengan x < \u22122, bandingkan P dan Q.\n\nP = \u221a(x\u00b2 + 4x + 4) \u2212 x\nQ = 2\n\nTentukan hubungan yang berlaku pada domain soal.";
    const parsedTbs = parseQuestionStem(tbsQuant);
    expect(parsedTbs.primaryVisualKind).toBe("quantity-cards");
    const tbsCards = parsedTbs.blocks.find((b) => b.kind === "quantity-cards");
    expect(tbsCards?.kind).toBe("quantity-cards");
    if (tbsCards?.kind === "quantity-cards") {
      expect(tbsCards.items).toEqual([
        { label: "P", expression: "\u221a(x\u00b2 + 4x + 4) \u2212 x" },
        { label: "Q", expression: "2" },
      ]);
    }
  });
});

describe("resolveQuestionPhaseTone", () => {
  it("maps every topic and visual kind to the approved module glass phase tone", () => {
    const rute = CPNS_2026_TIU_EXPANSION_QUESTIONS.find((q) => q.id === "cpns26_tiu_rute_01")!;
    const opt = CPNS_2026_TIU_EXPANSION_QUESTIONS.find((q) => q.id === "cpns26_tiu_opt_04")!;
    const tabel = CPNS_2026_TIU_EXPANSION_QUESTIONS.find((q) => q.id === "cpns26_tiu_tabel_01")!;
    const kd = CPNS_2026_TIU_EXPANSION_QUESTIONS.find((q) => q.id === "cpns26_tiu_kd_01")!;
    const setara = CPNS_2026_TIU_EXPANSION_QUESTIONS.find((q) => q.id === "cpns26_tiu_setara_01")!;
    const arg = CPNS_2026_TIU_EXPANSION_QUESTIONS.find((q) => q.id === "cpns26_tiu_arg_01")!;
    const pqr = TIU_QUANTITATIVE_COMPARE_QUESTIONS.find((q) => q.id === "cpns26_tiu_qk_29")!;
    const biStmt = CPNS_2026_QUESTIONS.find((q) => q.question.includes("(1)") && q.type === "Bahasa Indonesia")!;

    expect(resolveQuestionPhaseTone(rute)).toBe("c-sapphire");
    expect(resolveQuestionPhaseTone({ type: "Numerical Matrix", matrixData: [[1, 2, 3]] })).toBe(
      "c-sapphire",
    );
    expect(resolveQuestionPhaseTone(opt)).toBe("c-dune");
    expect(resolveQuestionPhaseTone(tabel)).toBe("c-sapphire");
    expect(resolveQuestionPhaseTone(kd)).toBe("c-mauve");
    expect(resolveQuestionPhaseTone(pqr)).toBe("c-mauve");
    expect(resolveQuestionPhaseTone(setara)).toBe("c-rose");
    expect(
      resolveQuestionPhaseTone({
        type: "Quantitative Reasoning",
        question: "2/3, 5/7, 10/13, 17/21, 26/31, ...",
      }),
    ).toBe("c-rose");
    expect(resolveQuestionPhaseTone(biStmt)).toBe("c-crimson");
    expect(resolveQuestionPhaseTone({ type: "Work Personality", question: "Pelayanan publik" })).toBe(
      "c-rose",
    );
    expect(resolveQuestionPhaseTone(arg)).toBe("c-sapphire");
    expect(resolveQuestionPhaseTone({ type: "Reading Comprehension", question: "The passage..." })).toBe(
      "c-graphite",
    );
  });

  it("parses all 36 CPNS 2026 TIU expansion questions into their expected structured visuals", () => {
    for (const q of CPNS_2026_TIU_EXPANSION_QUESTIONS) {
      const parsed = parseQuestionStem(q.question);
      if (q.id.startsWith("cpns26_tiu_rute_")) {
        expect(parsed.primaryVisualKind, q.id).toBe("route-graph");
      } else if (q.id.startsWith("cpns26_tiu_setara_")) {
        expect(parsed.primaryVisualKind, q.id).toBe("math-spotlight");
      } else if (q.id.startsWith("cpns26_tiu_tabel_") || q.id.startsWith("cpns26_tiu_opt_")) {
        expect(parsed.primaryVisualKind, q.id).toBe("table");
      } else if (q.id.startsWith("cpns26_tiu_kd_")) {
        expect(parsed.primaryVisualKind, q.id).toBe("statements");
      } else {
        expect(parsed.primaryVisualKind, q.id).toBe("none");
      }
    }
  });
});
