import { afterEach, describe, expect, it, vi } from "vitest";
import {
  formatShareCardDate,
  formatShareCardDuration,
  renderScoreCardCanvas,
  resolveCardTheme,
  type ScoreCardSpec,
} from "../scoreCardExport";

interface RecordedContext {
  ctx: CanvasRenderingContext2D;
  texts: string[];
  fonts: string[];
  fillStyles: string[];
  gradientStops: string[];
  drawImageCalls: number;
  arcCalls: number;
  rectCalls: number;
}

function createMock2dContext(): RecordedContext {
  const texts: string[] = [];
  const fonts: string[] = [];
  const fillStyles: string[] = [];
  const gradientStops: string[] = [];
  let drawImageCalls = 0;
  let arcCalls = 0;
  let rectCalls = 0;

  let currentFont = "";
  let currentFillStyle: string | CanvasGradient | CanvasPattern = "#000000";
  let currentStrokeStyle: string | CanvasGradient | CanvasPattern = "#000000";

  const makeGradient = () => ({
    addColorStop: (_offset: number, color: string) => {
      gradientStops.push(color);
    },
  });

  const mock = {
    get font() {
      return currentFont;
    },
    set font(value: string) {
      currentFont = value;
      fonts.push(value);
    },
    get fillStyle() {
      return currentFillStyle;
    },
    set fillStyle(value: string | CanvasGradient | CanvasPattern) {
      currentFillStyle = value;
      if (typeof value === "string") fillStyles.push(value);
    },
    get strokeStyle() {
      return currentStrokeStyle;
    },
    set strokeStyle(value: string | CanvasGradient | CanvasPattern) {
      currentStrokeStyle = value;
    },
    lineWidth: 1,
    lineCap: "butt",
    lineJoin: "miter",
    globalAlpha: 1,
    textAlign: "left",
    textBaseline: "alphabetic",
    shadowColor: "transparent",
    shadowBlur: 0,
    shadowOffsetX: 0,
    shadowOffsetY: 0,
    save: vi.fn(),
    restore: vi.fn(),
    scale: vi.fn(),
    translate: vi.fn(),
    clip: vi.fn(),
    beginPath: vi.fn(),
    closePath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    arcTo: vi.fn(),
    arc: vi.fn(() => {
      arcCalls += 1;
    }),
    fill: vi.fn(),
    stroke: vi.fn(),
    setLineDash: vi.fn(),
    fillRect: vi.fn(() => {
      rectCalls += 1;
    }),
    drawImage: vi.fn(() => {
      drawImageCalls += 1;
    }),
    createLinearGradient: vi.fn(() => makeGradient()),
    createRadialGradient: vi.fn(() => makeGradient()),
    measureText: vi.fn((text: string) => ({
      width: text.length * 8,
    })),
    fillText: vi.fn((text: string) => {
      texts.push(text);
    }),
  };

  return {
    ctx: mock as unknown as CanvasRenderingContext2D,
    texts,
    fonts,
    fillStyles,
    gradientStops,
    get drawImageCalls() {
      return drawImageCalls;
    },
    get arcCalls() {
      return arcCalls;
    },
    get rectCalls() {
      return rectCalls;
    },
  };
}

function buildSampleSkdSpec(overrides?: Partial<ScoreCardSpec>): ScoreCardSpec {
  return {
    eyebrow: "HASIL TRYOUT",
    examTag: "SKD CPNS",
    title: "Tryout SKD Paket 1",
    subtitle: "Seleksi Kompetensi Dasar",
    scoreLabel: "Acuan Passing Grade SKD CPNS",
    scoreValue: "391",
    scoreSuffix: "/ 550",
    statusBadge: "Belum lolos",
    highlightTone: "crimson",
    theme: "light",
    participantName: "Budi Santoso",
    dateLabel: "2 Des 2026",
    durationLabel: "42m 15d",
    metrics: [{ label: "Skor total", value: "391", suffix: "/ 550" }],
    subtests: [
      { label: "TWK", value: "120/150", points: 120, maxPoints: 150, passingPoints: 65, passed: true },
      { label: "TIU", value: "65/175", points: 65, maxPoints: 175, passingPoints: 80, passed: false },
      { label: "TKP", value: "206/225", points: 206, maxPoints: 225, passingPoints: 166, passed: true },
    ],
    format: "story",
    footerNote: "Ringkasan capaian terukur Karirfy",
    filename: "karirfy-story-test.png",
    ...overrides,
  };
}

afterEach(() => {
  vi.restoreAllMocks();
  document.documentElement.removeAttribute("data-theme");
  document.documentElement.classList.remove("light", "dark");
});

describe("scoreCardExport helpers", () => {
  it("formats tryout durations across hours, minutes, and seconds", () => {
    expect(formatShareCardDuration(4440)).toBe("1j 14m");
    expect(formatShareCardDuration(3600)).toBe("1j 0m");
    expect(formatShareCardDuration(2535)).toBe("42m 15d");
    expect(formatShareCardDuration(60)).toBe("1m 0d");
    expect(formatShareCardDuration(45)).toBe("45 dtk");
    expect(formatShareCardDuration(0)).toBe("0 dtk");
    expect(formatShareCardDuration(-12)).toBe("0 dtk");
    expect(formatShareCardDuration(Number.NaN)).toBe("0 dtk");
  });

  it("formats Indonesian short dates deterministically", () => {
    expect(formatShareCardDate(new Date(2026, 11, 2))).toBe("2 Des 2026");
    expect(formatShareCardDate(new Date(2026, 0, 15))).toBe("15 Jan 2026");
    expect(formatShareCardDate(new Date(2026, 7, 9))).toBe("9 Agu 2026");
    expect(formatShareCardDate(new Date("invalid"))).not.toContain("NaN");
  });

  it("resolves active theme from explicit param or document root", () => {
    expect(resolveCardTheme("light")).toBe("light");
    expect(resolveCardTheme("dark")).toBe("dark");

    document.documentElement.setAttribute("data-theme", "light");
    expect(resolveCardTheme()).toBe("light");

    document.documentElement.setAttribute("data-theme", "dark");
    expect(resolveCardTheme()).toBe("dark");

    document.documentElement.removeAttribute("data-theme");
    document.documentElement.classList.add("light");
    expect(resolveCardTheme()).toBe("light");

    document.documentElement.classList.remove("light");
    expect(resolveCardTheme()).toBe("dark");
  });
});

describe("renderScoreCardCanvas Liquid Glass Ticket", () => {
  it("renders light story card (1080x1920) with Urbanist font, real data, PG statuses, and zero dummy strings", () => {
    const rec = createMock2dContext();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(rec.ctx);

    const fakeLogo = { naturalWidth: 192, naturalHeight: 192, width: 192, height: 192 } as HTMLImageElement;
    const canvas = renderScoreCardCanvas(buildSampleSkdSpec({ theme: "light", format: "story" }), fakeLogo);

    expect(canvas.width).toBe(1080);
    expect(canvas.height).toBe(1920);
    expect(rec.drawImageCalls).toBe(1);
    expect(rec.arcCalls).toBeGreaterThanOrEqual(8); // 4 cutouts traced twice (shadow + clip)
    expect(rec.fonts.every((f) => f.includes('"Urbanist"'))).toBe(true);
    expect(rec.fillStyles).toContain("#f4f4f6");
    expect(rec.gradientStops).toContain("#ffd6ec");
    expect(rec.gradientStops).toContain("#e98fbd");
    expect(rec.fillStyles).toContain("#c93c3c");

    const joined = rec.texts.join("");
    expect(joined).toContain("HASIL TRYOUT");
    expect(joined).toContain("SKD CPNS");
    expect(joined).toContain("Budi Santoso");
    expect(joined).toContain("2 Des 2026");
    expect(joined).toContain("Lama pengerjaan");
    expect(joined).toContain("42m 15d");
    expect(joined).toContain("Lolos");
    expect(joined).toContain("Kurang 15");
    expect(joined).toContain("Garis putih pada bar = passing grade");

    // Zero dummy template strings
    expect(joined).not.toContain("Bersaing dengan");
    expect(joined).not.toContain("5.100+");
    expect(joined).not.toContain("Cecillia");
  });

  it("renders dark portrait card (1080x1350) with dark palette, vector K fallback, and 4 subtest tiles", () => {
    const rec = createMock2dContext();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(rec.ctx);

    const spec = buildSampleSkdSpec({
      theme: "dark",
      format: "portrait",
      participantName: "Mode Tamu",
      durationLabel: undefined,
      metrics: [
        { label: "Total SKD", value: "400", suffix: "/ 550" },
        { label: "Instansi", value: "Pusat" },
      ],
      subtests: [
        { label: "TWK", value: "95/150", points: 95, maxPoints: 150, passingPoints: 65, passed: true },
        { label: "TIU", value: "75/175", points: 75, maxPoints: 175, passingPoints: 80, passed: false },
        { label: "TKP", value: "190/225", points: 190, maxPoints: 225, passingPoints: 166, passed: true },
        { label: "SKB", value: "76/100", points: 76, maxPoints: 100, passingPoints: 70, passed: true },
      ],
    });

    const canvas = renderScoreCardCanvas(spec, null);

    expect(canvas.width).toBe(1080);
    expect(canvas.height).toBe(1350);
    expect(rec.drawImageCalls).toBe(0);
    expect(rec.fillStyles).toContain("#09090b");
    expect(rec.gradientStops).toContain("#d9edff");
    expect(rec.gradientStops).toContain("#6fa9ec");
    expect(rec.fillStyles).toContain("#ff7b7b");

    const joined = rec.texts.join("");
    expect(joined).toContain("Peserta Karirfy");
    expect(joined).not.toContain("Mode Tamu");
    expect(joined).toContain("Instansi");
    expect(joined).toContain("Pusat");
    expect(joined).toContain("Kurang 5");
    expect(joined).toContain("SKB");
  });

  it("renders clean fallback caption when no subtest carries a passing grade", () => {
    const rec = createMock2dContext();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(rec.ctx);

    const spec = buildSampleSkdSpec({
      theme: "dark",
      format: "portrait",
      subtests: [
        { label: "Benar", value: "16/20", points: 16, maxPoints: 20, statusText: "4 salah" },
        { label: "Poin", value: "80/100", points: 80, maxPoints: 100, statusText: "80%" },
        { label: "Akurasi", value: "80/100", points: 80, maxPoints: 100, statusText: "Tercapai" },
      ],
      footerNote: "Ringkasan capaian terukur Karirfy",
    });

    renderScoreCardCanvas(spec, null);
    const joined = rec.texts.join("");
    expect(joined).toContain("Ringkasan capaian terukur Karirfy");
    expect(joined).not.toContain("Garis putih pada bar = passing grade");
  });
});
