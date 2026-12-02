import { deliverCvFile } from "./cvFiles";

export type ScoreCardTheme = "light" | "dark";

export interface ScoreCardMetric {
  label: string;
  value: string;
  suffix?: string;
}

export interface ScoreCardSubtestItem {
  label: string;
  value: string;
  points?: number;
  maxPoints?: number;
  passingPoints?: number;
  passed?: boolean;
  statusText?: string;
}

export interface ScoreCardSpec {
  eyebrow: string;
  examTag?: string;
  title: string;
  subtitle?: string;
  scoreLabel: string;
  scoreValue: string;
  scoreSuffix?: string;
  statusBadge: string;
  highlightTone: "crimson" | "navy";
  theme?: ScoreCardTheme;
  participantName?: string;
  dateLabel?: string;
  durationLabel?: string;
  logoUrl?: string;
  metrics: ScoreCardMetric[];
  subtests?: ScoreCardSubtestItem[];
  format?: "portrait" | "story";
  footerNote: string;
  filename: string;
}

const CARD_FONT_FAMILY =
  '"Urbanist", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif';

const DEFAULT_LOGO_URL = "/assets/karirfy-logo.png";

const ID_SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
] as const;

interface CardPalette {
  outerBg: string;
  ink: string;
  muted: string;
  logoBorder: string;
  logoFallbackBg: string;
  logoFallbackInk: string;
  ticketShadowColor: string;
  ticketShadowBlur: number;
  ticketShadowOffsetY: number;
  ticketStops: Array<[number, string]>;
  ticketGlowTop: string;
  ticketGlowBottom: string;
  ticketBorder: string;
  ticketInsetTop: string;
  heroStops: Array<[number, string]>;
  heroInk: string;
  heroMuted: string;
  heroDivider: string;
  heroShadow: string;
  heroOuterBorder: string;
  heroInnerBorder: string;
  heroPillBg: string;
  heroPillBorder: string;
  perfDash: string;
  tileBg: string;
  tileBorder: string;
  tileTopHighlight: string;
  barTrack: string;
  barFill: string;
  tickStroke: string;
  statusPass: string;
  statusFail: string;
  barcodeColor: string;
}

const LIGHT_PALETTE: CardPalette = {
  outerBg: "#f4f4f6",
  ink: "#0f172a",
  muted: "#52525b",
  logoBorder: "rgba(15, 23, 42, 0.1)",
  logoFallbackBg: "#0f172a",
  logoFallbackInk: "#ffffff",
  ticketShadowColor: "rgba(15, 23, 42, 0.14)",
  ticketShadowBlur: 28,
  ticketShadowOffsetY: 22,
  ticketStops: [
    [0, "#ffffff"],
    [1, "#eceef2"],
  ],
  ticketGlowTop: "rgba(255, 255, 255, 0.95)",
  ticketGlowBottom: "rgba(255, 255, 255, 0.7)",
  ticketBorder: "rgba(15, 23, 42, 0.1)",
  ticketInsetTop: "#ffffff",
  heroStops: [
    [0, "#ffd6ec"],
    [0.52, "#f9b4d7"],
    [1, "#e98fbd"],
  ],
  heroInk: "#2b0a18",
  heroMuted: "rgba(43, 10, 24, 0.74)",
  heroDivider: "rgba(43, 10, 24, 0.16)",
  heroShadow: "rgba(160, 50, 100, 0.28)",
  heroOuterBorder: "rgba(255, 255, 255, 0.75)",
  heroInnerBorder: "rgba(255, 255, 255, 0.6)",
  heroPillBg: "rgba(255, 255, 255, 0.6)",
  heroPillBorder: "rgba(255, 255, 255, 0.85)",
  perfDash: "rgba(15, 23, 42, 0.2)",
  tileBg: "rgba(245, 160, 203, 0.13)",
  tileBorder: "rgba(190, 90, 140, 0.22)",
  tileTopHighlight: "rgba(255, 255, 255, 0.9)",
  barTrack: "rgba(15, 23, 42, 0.1)",
  barFill: "#0f172a",
  tickStroke: "rgba(15, 23, 42, 0.55)",
  statusPass: "#0f172a",
  statusFail: "#c93c3c",
  barcodeColor: "#0f172a",
};

const DARK_PALETTE: CardPalette = {
  outerBg: "#09090b",
  ink: "#fafafa",
  muted: "#a1a1aa",
  logoBorder: "rgba(255, 255, 255, 0.22)",
  logoFallbackBg: "#fafafa",
  logoFallbackInk: "#09090b",
  ticketShadowColor: "rgba(0, 0, 0, 0.6)",
  ticketShadowBlur: 30,
  ticketShadowOffsetY: 24,
  ticketStops: [
    [0, "#333640"],
    [0.58, "#22242c"],
    [1, "#15171c"],
  ],
  ticketGlowTop: "rgba(255, 255, 255, 0.18)",
  ticketGlowBottom: "rgba(255, 255, 255, 0.08)",
  ticketBorder: "rgba(255, 255, 255, 0.14)",
  ticketInsetTop: "rgba(255, 255, 255, 0.28)",
  heroStops: [
    [0, "#d9edff"],
    [0.5, "#a9d2fb"],
    [1, "#6fa9ec"],
  ],
  heroInk: "#0a1f3d",
  heroMuted: "rgba(10, 31, 61, 0.76)",
  heroDivider: "rgba(10, 31, 61, 0.16)",
  heroShadow: "rgba(40, 100, 200, 0.32)",
  heroOuterBorder: "rgba(255, 255, 255, 0.75)",
  heroInnerBorder: "rgba(255, 255, 255, 0.6)",
  heroPillBg: "rgba(255, 255, 255, 0.6)",
  heroPillBorder: "rgba(255, 255, 255, 0.85)",
  perfDash: "rgba(255, 255, 255, 0.22)",
  tileBg: "rgba(140, 195, 255, 0.16)",
  tileBorder: "rgba(170, 210, 255, 0.34)",
  tileTopHighlight: "rgba(255, 255, 255, 0.22)",
  barTrack: "rgba(255, 255, 255, 0.22)",
  barFill: "#cfe6ff",
  tickStroke: "rgba(0, 0, 0, 0.6)",
  statusPass: "#fafafa",
  statusFail: "#ff7b7b",
  barcodeColor: "#e4e4e7",
};

function cardFont(weight: number, sizePx: number): string {
  return `${weight} ${sizePx}px ${CARD_FONT_FAMILY}`;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function formatShareCardDuration(seconds: number): string {
  const safe = Number.isFinite(seconds) ? Math.max(0, Math.round(seconds)) : 0;
  if (safe >= 3600) {
    const h = Math.floor(safe / 3600);
    const m = Math.floor((safe % 3600) / 60);
    return `${h}j ${m}m`;
  }
  if (safe >= 60) {
    const m = Math.floor(safe / 60);
    const s = safe % 60;
    return `${m}m ${s}d`;
  }
  return `${safe} dtk`;
}

export function formatShareCardDate(date: Date = new Date()): string {
  const safe = Number.isNaN(date.getTime()) ? new Date() : date;
  return `${safe.getDate()} ${ID_SHORT_MONTHS[safe.getMonth()]} ${safe.getFullYear()}`;
}

export function resolveCardTheme(explicit?: ScoreCardTheme): ScoreCardTheme {
  if (explicit === "light" || explicit === "dark") return explicit;
  if (typeof document !== "undefined" && document.documentElement) {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") return attr;
    if (document.documentElement.classList.contains("light")) return "light";
    if (document.documentElement.classList.contains("dark")) return "dark";
  }
  return "dark";
}

export function loadShareCardLogo(url: string = DEFAULT_LOGO_URL): Promise<HTMLImageElement | null> {
  if (!url || typeof Image === "undefined") {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    let settled = false;
    const finish = (img: HTMLImageElement | null) => {
      if (settled) return;
      settled = true;
      if (timer !== null && typeof window !== "undefined") {
        window.clearTimeout(timer);
      }
      resolve(img);
    };

    const timer =
      typeof window !== "undefined"
        ? window.setTimeout(() => finish(null), 1200)
        : null;

    try {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        const valid = img.naturalWidth > 0 || img.width > 0;
        finish(valid ? img : null);
      };
      img.onerror = () => finish(null);
      img.src = url;
      if (img.complete && (img.naturalWidth > 0 || img.width > 0)) {
        finish(img);
      }
    } catch {
      finish(null);
    }
  });
}

function measureTrackedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  tracking: number,
): number {
  if (!text) return 0;
  if (tracking === 0) return ctx.measureText(text).width;
  const chars = Array.from(text);
  let total = 0;
  for (let i = 0; i < chars.length; i += 1) {
    total += ctx.measureText(chars[i]).width;
    if (i < chars.length - 1) total += tracking;
  }
  return Math.max(0, total);
}

function fillTrackedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  tracking: number,
  align: "left" | "center" | "right" = "left",
): number {
  if (!text) return 0;
  const totalWidth = measureTrackedText(ctx, text, tracking);
  let cursorX = x;
  if (align === "center") cursorX = x - totalWidth / 2;
  else if (align === "right") cursorX = x - totalWidth;

  const prevAlign = ctx.textAlign;
  ctx.textAlign = "left";
  if (tracking === 0) {
    ctx.fillText(text, cursorX, y);
  } else {
    const chars = Array.from(text);
    for (let i = 0; i < chars.length; i += 1) {
      const ch = chars[i];
      ctx.fillText(ch, cursorX, y);
      cursorX += ctx.measureText(ch).width + tracking;
    }
  }
  ctx.textAlign = prevAlign;
  return totalWidth;
}

function truncateTextForWidth(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  tracking: number = 0,
): string {
  const raw = String(text ?? "").trim();
  if (!raw || maxWidth <= 0) return "";
  if (measureTrackedText(ctx, raw, tracking) <= maxWidth) return raw;

  const ellipsis = "...";
  if (measureTrackedText(ctx, ellipsis, tracking) >= maxWidth) {
    return ellipsis;
  }

  let low = 0;
  let high = raw.length;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    const candidate = `${raw.slice(0, mid).trimEnd()}${ellipsis}`;
    if (measureTrackedText(ctx, candidate, tracking) <= maxWidth) {
      low = mid;
    } else {
      high = mid - 1;
    }
  }

  let cut = raw.slice(0, low).trimEnd();
  const isMidWord = low < raw.length && !/\s/.test(raw[low]);
  if (isMidWord) {
    const lastSpace = cut.lastIndexOf(" ");
    if (lastSpace >= Math.floor(cut.length * 0.55) && lastSpace > 0) {
      const wholeWord = cut.slice(0, lastSpace).trimEnd();
      if (wholeWord.length >= 3) {
        cut = wholeWord;
      }
    }
  }

  return `${cut}${ellipsis}`;
}

export function fillTruncatedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
): void {
  const truncated = truncateTextForWidth(ctx, text, maxWidth, 0);
  if (!truncated) return;
  ctx.fillText(truncated, x, y);
}

function fitTrackedFontSize(
  ctx: CanvasRenderingContext2D,
  weight: number,
  startSize: number,
  minSize: number,
  text: string,
  maxWidth: number,
  tracking: number,
): number {
  let size = startSize;
  while (size > minSize) {
    ctx.font = cardFont(weight, size);
    const scaledTracking = tracking * (size / startSize);
    if (measureTrackedText(ctx, text, scaledTracking) <= maxWidth) {
      return size;
    }
    size -= 1;
  }
  ctx.font = cardFont(weight, minSize);
  return minSize;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.arcTo(x + w, y, x + w, y + rr, rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.arcTo(x + w, y + h, x + w - rr, y + h, rr);
  ctx.lineTo(x + rr, y + h);
  ctx.arcTo(x, y + h, x, y + h - rr, rr);
  ctx.lineTo(x, y + rr);
  ctx.arcTo(x, y, x + rr, y, rr);
  ctx.closePath();
}

function traceNotchedTicketPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  notch1Y: number,
  notch2Y: number,
  notchR: number,
): void {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.arcTo(x + w, y, x + w, y + rr, rr);
  ctx.lineTo(x + w, notch1Y - notchR);
  ctx.arc(x + w, notch1Y, notchR, -Math.PI / 2, Math.PI / 2, true);
  ctx.lineTo(x + w, notch2Y - notchR);
  ctx.arc(x + w, notch2Y, notchR, -Math.PI / 2, Math.PI / 2, true);
  ctx.lineTo(x + w, y + h - rr);
  ctx.arcTo(x + w, y + h, x + w - rr, y + h, rr);
  ctx.lineTo(x + rr, y + h);
  ctx.arcTo(x, y + h, x, y + h - rr, rr);
  ctx.lineTo(x, notch2Y + notchR);
  ctx.arc(x, notch2Y, notchR, Math.PI / 2, -Math.PI / 2, true);
  ctx.lineTo(x, notch1Y + notchR);
  ctx.arc(x, notch1Y, notchR, Math.PI / 2, -Math.PI / 2, true);
  ctx.lineTo(x, y + rr);
  ctx.arcTo(x, y, x + rr, y, rr);
  ctx.closePath();
}

function createAngleGradient(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  angleDeg: number,
  stops: Array<[number, string]>,
): CanvasGradient {
  const rad = (angleDeg * Math.PI) / 180;
  const dx = Math.sin(rad);
  const dy = -Math.cos(rad);
  const halfLen = (Math.abs(w * dx) + Math.abs(h * dy)) / 2;
  const cx = x + w / 2;
  const cy = y + h / 2;
  const grad = ctx.createLinearGradient(
    cx - dx * halfLen,
    cy - dy * halfLen,
    cx + dx * halfLen,
    cy + dy * halfLen,
  );
  for (const [offset, color] of stops) {
    grad.addColorStop(offset, color);
  }
  return grad;
}

function fillEllipticalGlow(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  color: string,
  fadeStop: number,
): void {
  if (rx <= 0 || ry <= 0) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(rx, ry);
  const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  grad.addColorStop(0, color);
  grad.addColorStop(fadeStop, "rgba(255, 255, 255, 0)");
  grad.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(-1.2, -1.2, 2.4, 2.4);
  ctx.restore();
}

function drawVectorKLogo(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  bg: string,
  ink: string,
): void {
  drawRoundedRectPath(ctx, x, y, size, size, 9);
  ctx.fillStyle = bg;
  ctx.fill();

  const u = size / 28;
  ctx.save();
  ctx.fillStyle = ink;
  ctx.strokeStyle = ink;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = 3 * u;
  ctx.beginPath();
  ctx.moveTo(x + 9.5 * u, y + 7 * u);
  ctx.lineTo(x + 9.5 * u, y + 21 * u);
  ctx.moveTo(x + 10.5 * u, y + 14.5 * u);
  ctx.lineTo(x + 19 * u, y + 7.5 * u);
  ctx.moveTo(x + 13 * u, y + 13.5 * u);
  ctx.lineTo(x + 19.5 * u, y + 21 * u);
  ctx.stroke();
  ctx.restore();
}

function drawTopBrandHeader(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  topY: number,
  palette: CardPalette,
  logoImage: HTMLImageElement | null | undefined,
): void {
  const logoSize = 28;
  const gap = 9;
  const brandLabel = "Karirfy";

  ctx.save();
  ctx.font = cardFont(800, 16);
  const textW = measureTrackedText(ctx, brandLabel, 0.2);
  const totalW = logoSize + gap + textW;
  const startX = centerX - totalW / 2;

  const hasValidLogo =
    Boolean(logoImage) &&
    ((logoImage?.naturalWidth ?? 0) > 0 || (logoImage?.width ?? 0) > 0);

  if (hasValidLogo && logoImage) {
    ctx.save();
    drawRoundedRectPath(ctx, startX, topY, logoSize, logoSize, 9);
    ctx.clip();
    ctx.drawImage(logoImage, startX, topY, logoSize, logoSize);
    ctx.restore();
  } else {
    drawVectorKLogo(
      ctx,
      startX,
      topY,
      logoSize,
      palette.logoFallbackBg,
      palette.logoFallbackInk,
    );
  }

  drawRoundedRectPath(ctx, startX + 0.5, topY + 0.5, logoSize - 1, logoSize - 1, 8.5);
  ctx.lineWidth = 1;
  ctx.strokeStyle = palette.logoBorder;
  ctx.stroke();

  ctx.fillStyle = palette.ink;
  ctx.font = cardFont(800, 16);
  ctx.textBaseline = "middle";
  fillTrackedText(ctx, brandLabel, startX + logoSize + gap, topY + logoSize / 2 + 0.5, 0.2, "left");
  ctx.restore();
}

function drawBarcode(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
): void {
  const totalPx = Math.max(0, Math.floor(w));
  if (totalPx <= 0 || h <= 0) return;

  ctx.save();
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.9;

  let runStart = -1;
  for (let px = 0; px <= totalPx; px += 1) {
    const filled =
      px < totalPx &&
      (px % 5 < 2 ||
        (px % 17 >= 9 && px % 17 < 12) ||
        (px % 31 >= 21 && px % 31 < 25));

    if (filled && runStart === -1) {
      runStart = px;
    } else if (!filled && runStart !== -1) {
      ctx.fillRect(x + runStart, y, px - runStart, h);
      runStart = -1;
    }
  }
  ctx.restore();
}

function cleanParticipantName(raw?: string): string {
  const trimmed = String(raw ?? "").trim();
  if (!trimmed || /^mode tamu$/i.test(trimmed)) return "Peserta Karirfy";
  return trimmed;
}

function resolveMetadataCells(spec: ScoreCardSpec): ScoreCardMetric[] {
  const hasTryoutFields = Boolean(
    spec.participantName?.trim() ||
      spec.durationLabel?.trim() ||
      spec.dateLabel?.trim(),
  );

  if (!hasTryoutFields && spec.metrics.length > 0) {
    return spec.metrics.slice(0, 4);
  }

  const pesertaCell: ScoreCardMetric = {
    label: "Peserta",
    value: cleanParticipantName(spec.participantName),
  };
  const tanggalCell: ScoreCardMetric = {
    label: "Tanggal",
    value: spec.dateLabel?.trim() || formatShareCardDate(),
  };

  const firstCustom = spec.metrics[0];
  const thirdCell: ScoreCardMetric =
    firstCustom && firstCustom.label.trim()
      ? firstCustom
      : {
          label: "Skor total",
          value: String(spec.scoreValue ?? "").trim() || "-",
          suffix: spec.scoreSuffix?.trim() || undefined,
        };

  let fourthCell: ScoreCardMetric;
  if (spec.durationLabel?.trim()) {
    fourthCell = {
      label: "Lama pengerjaan",
      value: spec.durationLabel.trim(),
    };
  } else if (spec.metrics[1] && spec.metrics[1].label.trim()) {
    fourthCell = spec.metrics[1];
  } else if (spec.metrics[3] && spec.metrics[3].label.trim()) {
    fourthCell = spec.metrics[3];
  } else {
    fourthCell = {
      label: "Status",
      value: spec.statusBadge?.trim() || "-",
    };
  }

  return [pesertaCell, tanggalCell, thirdCell, fourthCell];
}

interface ParsedSubtestTile {
  label: string;
  scoreMain: string;
  scoreMaxSuffix: string;
  ratio: number;
  pgRatio: number | null;
  statusText: string;
  isFail: boolean;
  hasPg: boolean;
}

function parseSubtestTile(sub: ScoreCardSubtestItem): ParsedSubtestTile {
  const label = String(sub.label ?? "").trim().toUpperCase();
  let points = typeof sub.points === "number" && Number.isFinite(sub.points) ? sub.points : undefined;
  let maxPoints =
    typeof sub.maxPoints === "number" && Number.isFinite(sub.maxPoints) && sub.maxPoints > 0
      ? sub.maxPoints
      : undefined;
  const passingPoints =
    typeof sub.passingPoints === "number" && Number.isFinite(sub.passingPoints) && sub.passingPoints > 0
      ? sub.passingPoints
      : undefined;

  const rawValue = String(sub.value ?? "").trim();
  if (points === undefined || maxPoints === undefined) {
    const slashMatch = rawValue.match(/^(\d+(?:[.,]\d+)?)\s*\/\s*(\d+(?:[.,]\d+)?)$/);
    if (slashMatch) {
      const parsedPts = Number(slashMatch[1].replace(",", "."));
      const parsedMax = Number(slashMatch[2].replace(",", "."));
      if (Number.isFinite(parsedPts) && Number.isFinite(parsedMax) && parsedMax > 0) {
        points = points ?? parsedPts;
        maxPoints = maxPoints ?? parsedMax;
      }
    } else {
      const pctMatch = rawValue.match(/^(\d+(?:[.,]\d+)?)%$/);
      if (pctMatch) {
        const parsedPct = Number(pctMatch[1].replace(",", "."));
        if (Number.isFinite(parsedPct)) {
          points = points ?? parsedPct;
          maxPoints = maxPoints ?? 100;
        }
      }
    }
  }

  const scoreMain =
    points !== undefined
      ? String(Number.isInteger(points) ? points : Number(points.toFixed(1)))
      : rawValue || "-";
  const scoreMaxSuffix =
    maxPoints !== undefined
      ? `/${Number.isInteger(maxPoints) ? maxPoints : Number(maxPoints.toFixed(1))}`
      : "";

  const ratio =
    points !== undefined && maxPoints !== undefined && maxPoints > 0
      ? clamp(points / maxPoints, 0, 1)
      : 0;

  const hasPg = Boolean(passingPoints !== undefined && maxPoints !== undefined && maxPoints > 0);
  const pgRatio =
    hasPg && passingPoints !== undefined && maxPoints !== undefined
      ? clamp(passingPoints / maxPoints, 0.04, 0.96)
      : null;

  let statusText = "";
  let isFail = false;

  if (sub.statusText?.trim()) {
    statusText = sub.statusText.trim();
    isFail = sub.passed === false;
  } else if (hasPg && passingPoints !== undefined && points !== undefined) {
    const passed = sub.passed ?? points >= passingPoints;
    if (passed) {
      statusText = "Lolos";
      isFail = false;
    } else {
      const deficit = Math.max(1, Math.round(passingPoints - points));
      statusText = `Kurang ${deficit}`;
      isFail = true;
    }
  } else if (sub.passed === true) {
    statusText = "Lolos";
    isFail = false;
  } else if (sub.passed === false) {
    statusText = "Perlu naik";
    isFail = true;
  } else if (points !== undefined && maxPoints !== undefined && maxPoints > 0) {
    statusText = `${Math.round((points / maxPoints) * 100)}%`;
    isFail = false;
  }

  return {
    label,
    scoreMain,
    scoreMaxSuffix,
    ratio,
    pgRatio,
    statusText,
    isFail,
    hasPg,
  };
}

export function renderScoreCardCanvas(
  spec: ScoreCardSpec,
  logoImage?: HTMLImageElement | null,
): HTMLCanvasElement {
  const isStory = spec.format === "story";
  const theme = resolveCardTheme(spec.theme);
  const palette = theme === "light" ? LIGHT_PALETTE : DARK_PALETTE;

  const LW = 540;
  const LH = isStory ? 960 : 675;
  const SCALE = 2;

  const canvas = document.createElement("canvas");
  canvas.width = LW * SCALE;
  canvas.height = LH * SCALE;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context unavailable");

  ctx.scale(SCALE, SCALE);

  // 1. Outer background
  ctx.fillStyle = palette.outerBg;
  ctx.fillRect(0, 0, LW, LH);

  // 2. Top Brand Header
  drawTopBrandHeader(ctx, LW / 2, isStory ? 38 : 14, palette, logoImage);

  // 3. Ticket Card geometry
  const tx = isStory ? 36 : 26;
  const ty = isStory ? 100 : 56;
  const tw = isStory ? 468 : 488;
  const th = isStory ? 800 : 598;
  const tr = isStory ? 38 : 34;
  const nr = isStory ? 14 : 12;
  const notch1Y = ty + (isStory ? 354 : 266);
  const notch2Y = ty + (isStory ? 524 : 384);

  // Ticket drop shadow + base surface
  ctx.save();
  traceNotchedTicketPath(ctx, tx, ty, tw, th, tr, notch1Y, notch2Y, nr);
  ctx.shadowColor = palette.ticketShadowColor;
  ctx.shadowBlur = palette.ticketShadowBlur;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = palette.ticketShadowOffsetY;
  ctx.fillStyle = createAngleGradient(ctx, tx, ty, tw, th, 155, palette.ticketStops);
  ctx.fill();
  ctx.restore();

  // Clipped Ticket interior
  ctx.save();
  traceNotchedTicketPath(ctx, tx, ty, tw, th, tr, notch1Y, notch2Y, nr);
  ctx.clip();

  // Ticket specular elliptical glows
  fillEllipticalGlow(ctx, tx + tw * 0.14, ty, tw * 0.85, th * 0.48, palette.ticketGlowTop, 0.62);
  fillEllipticalGlow(
    ctx,
    tx + tw * 0.92,
    ty + th,
    tw * 0.65,
    th * 0.42,
    palette.ticketGlowBottom,
    0.58,
  );

  // Ticket outer border + top specular rim inside clip
  drawRoundedRectPath(ctx, tx + 0.5, ty + 0.5, tw - 1, th - 1, tr - 0.5);
  ctx.lineWidth = 1;
  ctx.strokeStyle = palette.ticketBorder;
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(tx + tr, ty + 1.25);
  ctx.lineTo(tx + tw - tr, ty + 1.25);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = palette.ticketInsetTop;
  ctx.stroke();
  ctx.restore();

  // 4. Hero Liquid Glass Banner
  const heroPad = isStory ? 14 : 12;
  const hx = tx + heroPad;
  const hy = ty + heroPad;
  const hw = tw - heroPad * 2;
  const hh = isStory ? 250 : 188;
  const hr = isStory ? 26 : 24;

  ctx.save();
  drawRoundedRectPath(ctx, hx, hy, hw, hh, hr);
  ctx.shadowColor = palette.heroShadow;
  ctx.shadowBlur = 24;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = createAngleGradient(ctx, hx, hy, hw, hh, 155, palette.heroStops);
  ctx.fill();
  ctx.restore();

  ctx.save();
  drawRoundedRectPath(ctx, hx, hy, hw, hh, hr);
  ctx.clip();

  // 135deg diagonal sheen stripes (1px every 10px perpendicular)
  ctx.save();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
  ctx.lineWidth = 1;
  const stripeStep = 10 * Math.SQRT2;
  ctx.beginPath();
  for (let d = 0; d < hw + hh; d += stripeStep) {
    ctx.moveTo(hx + d, hy);
    ctx.lineTo(hx + d - hh, hy + hh);
  }
  ctx.stroke();
  ctx.restore();

  // Hero dual radial specular glows
  fillEllipticalGlow(ctx, hx + hw * 0.14, hy, hw * 0.85, hh * 0.48, "rgba(255, 255, 255, 0.6)", 0.62);
  fillEllipticalGlow(
    ctx,
    hx + hw * 0.92,
    hy + hh,
    hw * 0.65,
    hh * 0.42,
    "rgba(255, 255, 255, 0.25)",
    0.58,
  );

  // Hero top inset specular rim
  ctx.beginPath();
  ctx.moveTo(hx + hr, hy + 1.25);
  ctx.lineTo(hx + hw - hr, hy + 1.25);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
  ctx.stroke();

  // Hero inner 10px rounded frame border
  drawRoundedRectPath(ctx, hx + 10.5, hy + 10.5, hw - 21, hh - 21, Math.max(12, hr - 8));
  ctx.lineWidth = 1;
  ctx.strokeStyle = palette.heroInnerBorder;
  ctx.stroke();

  // Hero top row: eyebrow left, examTag right
  const heroInnerPadX = isStory ? 30 : 26;
  const heroTopRowY = hy + (isStory ? 28 : 22);
  const heroDividerY = hy + (isStory ? 56 : 46);
  const eyebrowText = String(spec.eyebrow || "HASIL TRYOUT").trim().toUpperCase();
  const examTagText = String(spec.examTag || "").trim().toUpperCase();

  ctx.fillStyle = palette.heroMuted;
  ctx.font = cardFont(700, 11);
  ctx.textBaseline = "top";
  const rightTagW = examTagText ? measureTrackedText(ctx, examTagText, 2.4) : 0;
  const maxEyebrowW = Math.max(80, hw - heroInnerPadX * 2 - (rightTagW > 0 ? rightTagW + 16 : 0));
  const safeEyebrow = truncateTextForWidth(ctx, eyebrowText, maxEyebrowW, 2.4);
  fillTrackedText(ctx, safeEyebrow, hx + heroInnerPadX, heroTopRowY, 2.4, "left");
  if (examTagText) {
    const safeExamTag = truncateTextForWidth(ctx, examTagText, hw * 0.46, 2.4);
    fillTrackedText(ctx, safeExamTag, hx + hw - heroInnerPadX, heroTopRowY, 2.4, "right");
  }

  // Hero divider line
  ctx.beginPath();
  ctx.moveTo(hx + heroInnerPadX, heroDividerY);
  ctx.lineTo(hx + hw - heroInnerPadX, heroDividerY);
  ctx.lineWidth = 1;
  ctx.strokeStyle = palette.heroDivider;
  ctx.stroke();

  // Hero frosted glass status pill (bottom right)
  const pillH = isStory ? 36 : 32;
  const pillR = pillH / 2;
  const pillPadX = isStory ? 16 : 14;
  const pillFontSize = isStory ? 13 : 12;
  const pillBottomOffset = isStory ? 34 : 24;
  const pillY = hy + hh - pillBottomOffset - pillH;
  const badgeTextRaw = String(spec.statusBadge || "").trim();

  let pillX = hx + hw - heroInnerPadX;
  if (badgeTextRaw) {
    ctx.font = cardFont(800, pillFontSize);
    const maxPillTextW = isStory ? 148 : 144;
    const badgeText = truncateTextForWidth(ctx, badgeTextRaw, maxPillTextW, 0);
    const pillW = Math.min(maxPillTextW + pillPadX * 2, ctx.measureText(badgeText).width + pillPadX * 2);
    pillX = hx + hw - heroInnerPadX - pillW;

    drawRoundedRectPath(ctx, pillX, pillY, pillW, pillH, pillR);
    ctx.fillStyle = palette.heroPillBg;
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = palette.heroPillBorder;
    ctx.stroke();

    ctx.fillStyle = palette.heroInk;
    ctx.font = cardFont(800, pillFontSize);
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    ctx.fillText(badgeText, pillX + pillW / 2, pillY + pillH / 2 + 0.5);
    ctx.textAlign = "left";
  }

  // Hero giant score + muted suffix (bottom left, auto-scaled against pill collision)
  const scoreValueText = String(spec.scoreValue ?? "").trim() || "0";
  const scoreSuffixText = spec.scoreSuffix ? String(spec.scoreSuffix).trim() : "";
  const scoreStartX = hx + heroInnerPadX;
  const scoreBaseY = hy + hh - (isStory ? 42 : 32);
  const scoreAvailableW = Math.max(120, pillX - 14 - scoreStartX);

  const initialScoreSize = isStory ? 108 : 84;
  const initialScoreTracking = isStory ? -5 : -4;
  const suffixFontSize = isStory ? 22 : 18;
  const suffixGap = isStory ? 8 : 7;

  ctx.font = cardFont(600, suffixFontSize);
  const suffixW = scoreSuffixText ? ctx.measureText(scoreSuffixText).width : 0;

  let scoreFontSize = initialScoreSize;
  let scoreTracking = initialScoreTracking;
  let scoreRenderedW = 0;

  while (scoreFontSize >= 42) {
    scoreTracking = initialScoreTracking * (scoreFontSize / initialScoreSize);
    ctx.font = cardFont(800, scoreFontSize);
    scoreRenderedW = measureTrackedText(ctx, scoreValueText, scoreTracking);
    const totalW = scoreRenderedW + (scoreSuffixText ? suffixGap + suffixW : 0);
    if (totalW <= scoreAvailableW || scoreFontSize === 42) {
      break;
    }
    scoreFontSize -= 4;
  }

  ctx.fillStyle = palette.heroInk;
  ctx.font = cardFont(800, scoreFontSize);
  ctx.textBaseline = "alphabetic";
  fillTrackedText(ctx, scoreValueText, scoreStartX, scoreBaseY, scoreTracking, "left");

  if (scoreSuffixText) {
    ctx.fillStyle = palette.heroMuted;
    ctx.font = cardFont(600, suffixFontSize);
    ctx.textBaseline = "alphabetic";
    const suffixMaxW = Math.max(40, scoreAvailableW - scoreRenderedW - suffixGap);
    fillTruncatedText(ctx, scoreSuffixText, scoreStartX + scoreRenderedW + suffixGap, scoreBaseY, suffixMaxW);
  }

  ctx.restore();

  // Hero outer 1px border
  drawRoundedRectPath(ctx, hx + 0.5, hy + 0.5, hw - 1, hh - 1, hr - 0.5);
  ctx.lineWidth = 1;
  ctx.strokeStyle = palette.heroOuterBorder;
  ctx.stroke();

  // 5. Title Band (centered between hero and perforation #1)
  const titleBandTop = hy + hh;
  const titleBandH = notch1Y - titleBandTop;
  const titleCenterY = titleBandTop + titleBandH / 2;
  const titleMaxW = tw - 56;
  const titleRaw = String(spec.title ?? "").trim();
  const subtitleRaw = String(spec.subtitle ?? "").trim();

  const titleStartSize = isStory ? 28 : 23;
  const titleMinSize = isStory ? 20 : 18;
  const titleBaseTracking = isStory ? -0.6 : -0.5;
  const titleSize = fitTrackedFontSize(
    ctx,
    800,
    titleStartSize,
    titleMinSize,
    titleRaw,
    titleMaxW,
    titleBaseTracking,
  );
  const titleTracking = titleBaseTracking * (titleSize / titleStartSize);
  const titleSafe = truncateTextForWidth(ctx, titleRaw, titleMaxW, titleTracking);

  ctx.fillStyle = palette.ink;
  ctx.font = cardFont(800, titleSize);
  ctx.textBaseline = "middle";
  if (subtitleRaw) {
    const titleY = titleCenterY - (isStory ? 10 : 8);
    const subtitleY = titleCenterY + (isStory ? 14 : 12);
    fillTrackedText(ctx, titleSafe, tx + tw / 2, titleY, titleTracking, "center");

    ctx.fillStyle = palette.muted;
    ctx.font = cardFont(500, isStory ? 13 : 12);
    ctx.textAlign = "center";
    fillTruncatedText(ctx, subtitleRaw, tx + tw / 2, subtitleY, titleMaxW);
    ctx.textAlign = "left";
  } else {
    fillTrackedText(ctx, titleSafe, tx + tw / 2, titleCenterY, titleTracking, "center");
  }

  // 6. Perforation #1 aligned with top notches
  const perfInsetX = isStory ? 30 : 26;
  ctx.save();
  ctx.setLineDash([5, 5]);
  ctx.lineWidth = 2;
  ctx.strokeStyle = palette.perfDash;
  ctx.beginPath();
  ctx.moveTo(tx + perfInsetX, notch1Y);
  ctx.lineTo(tx + tw - perfInsetX, notch1Y);
  ctx.stroke();
  ctx.restore();

  // 7. 2x2 Real Metadata Grid
  const metaCells = resolveMetadataCells(spec);
  const metaPadX = isStory ? 34 : 30;
  const metaLabelSize = isStory ? 13 : 12;
  const metaValueStartSize = isStory ? 21 : 18;
  const metaSuffixSize = isStory ? 14 : 12;
  const metaColMaxW = (tw - metaPadX * 2 - 18) / 2;

  const row1LabelY = notch1Y + (isStory ? 31 : 17);
  const row1ValY = row1LabelY + (isStory ? 17 : 15);
  const row2LabelY = notch1Y + (isStory ? 98 : 66);
  const row2ValY = row2LabelY + (isStory ? 17 : 15);

  metaCells.slice(0, 4).forEach((cell, idx) => {
    const isRight = idx % 2 === 1;
    const isRow2 = idx >= 2;
    const labelY = isRow2 ? row2LabelY : row1LabelY;
    const valY = isRow2 ? row2ValY : row1ValY;
    const anchorX = isRight ? tx + tw - metaPadX : tx + metaPadX;

    ctx.fillStyle = palette.muted;
    ctx.font = cardFont(500, metaLabelSize);
    ctx.textBaseline = "top";
    ctx.textAlign = isRight ? "right" : "left";
    fillTruncatedText(ctx, cell.label, anchorX, labelY, metaColMaxW);

    const valText = String(cell.value ?? "").trim() || "-";
    const sufText = cell.suffix ? String(cell.suffix).trim() : "";

    ctx.font = cardFont(600, metaSuffixSize);
    const sufW = sufText ? ctx.measureText(` ${sufText}`).width : 0;
    const valMaxW = Math.max(40, metaColMaxW - sufW);

    const valSize = fitTrackedFontSize(ctx, 800, metaValueStartSize, 14, valText, valMaxW, 0);
    ctx.font = cardFont(800, valSize);
    const safeVal = truncateTextForWidth(ctx, valText, valMaxW, 0);
    const valW = ctx.measureText(safeVal).width;

    ctx.textBaseline = "top";
    if (!isRight) {
      ctx.textAlign = "left";
      ctx.fillStyle = palette.ink;
      ctx.font = cardFont(800, valSize);
      ctx.fillText(safeVal, anchorX, valY);
      if (sufText) {
        ctx.fillStyle = palette.muted;
        ctx.font = cardFont(600, metaSuffixSize);
        ctx.fillText(` ${sufText}`, anchorX + valW, valY + (valSize - metaSuffixSize) * 0.65);
      }
    } else {
      ctx.textAlign = "right";
      if (sufText) {
        ctx.fillStyle = palette.muted;
        ctx.font = cardFont(600, metaSuffixSize);
        ctx.fillText(` ${sufText}`, anchorX, valY + (valSize - metaSuffixSize) * 0.65);
        ctx.fillStyle = palette.ink;
        ctx.font = cardFont(800, valSize);
        ctx.fillText(safeVal, anchorX - sufW, valY);
      } else {
        ctx.fillStyle = palette.ink;
        ctx.font = cardFont(800, valSize);
        ctx.fillText(safeVal, anchorX, valY);
      }
    }
    ctx.textAlign = "left";
  });

  // 8. Perforation #2 aligned with bottom notches
  ctx.save();
  ctx.setLineDash([5, 5]);
  ctx.lineWidth = 2;
  ctx.strokeStyle = palette.perfDash;
  ctx.beginPath();
  ctx.moveTo(tx + perfInsetX, notch2Y);
  ctx.lineTo(tx + tw - perfInsetX, notch2Y);
  ctx.stroke();
  ctx.restore();

  // 9. Per-Domain Liquid Glass Tiles (1..4 tiles)
  const rawSubtests = (spec.subtests ?? []).slice(0, 4);
  const parsedTiles = rawSubtests.map(parseSubtestTile);
  const hasAnyPg = parsedTiles.some((t) => t.hasPg);

  const tilesTop = notch2Y + (isStory ? 14 : 12);
  const tileH = isStory ? 112 : 102;
  const tileOuterPadX = 24;
  const tileGap = 10;

  if (parsedTiles.length > 0) {
    const isFour = parsedTiles.length >= 4;
    const tileW = (tw - tileOuterPadX * 2 - tileGap * (parsedTiles.length - 1)) / parsedTiles.length;
    const tilePadX = isFour ? 9 : 12;
    const tileInnerW = Math.max(24, tileW - tilePadX * 2);

    parsedTiles.forEach((tile, idx) => {
      const sx = tx + tileOuterPadX + idx * (tileW + tileGap);
      const sy = tilesTop;

      // Tile surface + border
      drawRoundedRectPath(ctx, sx, sy, tileW, tileH, 18);
      ctx.fillStyle = palette.tileBg;
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = palette.tileBorder;
      ctx.stroke();

      // Inner top highlight rim
      ctx.save();
      drawRoundedRectPath(ctx, sx, sy, tileW, tileH, 18);
      ctx.clip();
      ctx.beginPath();
      ctx.moveTo(sx + 14, sy + 1);
      ctx.lineTo(sx + tileW - 14, sy + 1);
      ctx.lineWidth = 1;
      ctx.strokeStyle = palette.tileTopHighlight;
      ctx.stroke();
      ctx.restore();

      // Label
      const labelFontSize = isFour ? 10 : isStory ? 12 : 11;
      const labelTracking = isFour ? 0.6 : 1;
      ctx.fillStyle = palette.muted;
      ctx.font = cardFont(800, labelFontSize);
      ctx.textBaseline = "top";
      const safeLabel = truncateTextForWidth(ctx, tile.label, tileInnerW, labelTracking);
      fillTrackedText(ctx, safeLabel, sx + tilePadX, sy + (isStory ? 12 : 10), labelTracking, "left");

      // Achieved score + muted /max
      const scoreStart = isFour ? (isStory ? 23 : 21) : isStory ? 30 : 27;
      const maxSuffixSize = isFour ? 10 : isStory ? 12 : 11;
      ctx.font = cardFont(500, maxSuffixSize);
      const maxSuffixW = tile.scoreMaxSuffix ? ctx.measureText(tile.scoreMaxSuffix).width : 0;
      const mainMaxW = Math.max(24, tileInnerW - maxSuffixW);
      const mainSize = fitTrackedFontSize(ctx, 800, scoreStart, 16, tile.scoreMain, mainMaxW, -0.8);
      const mainTracking = -0.8 * (mainSize / scoreStart);

      const scoreY = sy + (isStory ? 30 : 26);
      ctx.fillStyle = palette.ink;
      ctx.font = cardFont(800, mainSize);
      ctx.textBaseline = "top";
      const safeMain = truncateTextForWidth(ctx, tile.scoreMain, mainMaxW, mainTracking);
      const mainRenderedW = fillTrackedText(ctx, safeMain, sx + tilePadX, scoreY, mainTracking, "left");

      if (tile.scoreMaxSuffix) {
        ctx.fillStyle = palette.muted;
        ctx.font = cardFont(500, maxSuffixSize);
        ctx.fillText(
          tile.scoreMaxSuffix,
          sx + tilePadX + mainRenderedW + 1,
          scoreY + (mainSize - maxSuffixSize) * 0.72,
        );
      }

      // Rounded progress bar
      const barX = sx + tilePadX;
      const barY = sy + (isStory ? 72 : 64);
      const barW = tileInnerW;
      const barH = 7;

      drawRoundedRectPath(ctx, barX, barY, barW, barH, barH / 2);
      ctx.fillStyle = palette.barTrack;
      ctx.fill();

      if (tile.ratio > 0) {
        const fillW = Math.min(barW, Math.max(barH, barW * tile.ratio));
        drawRoundedRectPath(ctx, barX, barY, fillW, barH, barH / 2);
        ctx.fillStyle = palette.barFill;
        ctx.fill();
      }

      // White vertical passing grade tick marker
      if (tile.pgRatio !== null) {
        const tickW = 3;
        const tickH = 15;
        const tickX = barX + barW * tile.pgRatio - tickW / 2;
        const tickY = barY - 4;
        drawRoundedRectPath(ctx, tickX, tickY, tickW, tickH, 1.5);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = palette.tickStroke;
        ctx.stroke();
      }

      // Status line
      if (tile.statusText) {
        const statusFontSize = isFour ? 11 : isStory ? 13 : 12;
        ctx.fillStyle = tile.isFail ? palette.statusFail : palette.statusPass;
        ctx.font = cardFont(700, statusFontSize);
        ctx.textBaseline = "top";
        fillTruncatedText(ctx, tile.statusText, sx + tilePadX, sy + (isStory ? 88 : 79), tileInnerW);
      }
    });
  }

  // Caption below tiles
  const captionText = hasAnyPg
    ? "Garis putih pada bar = passing grade"
    : spec.footerNote?.trim() || "Ringkasan capaian terukur Karirfy";
  const captionY = isStory ? ty + 658 : ty + 505;
  ctx.fillStyle = palette.muted;
  ctx.font = cardFont(500, 11);
  ctx.textBaseline = "top";
  fillTruncatedText(ctx, captionText, tx + metaPadX, captionY, tw - metaPadX * 2);

  // 10. Barcode + Tracked Footer Wordmark
  const barcodeX = tx + metaPadX;
  const barcodeW = tw - metaPadX * 2;
  const barcodeH = isStory ? 54 : 38;
  const barcodeY = isStory ? ty + 704 : ty + 530;
  drawBarcode(ctx, barcodeX, barcodeY, barcodeW, barcodeH, palette.barcodeColor);

  const footerWordmarkY = barcodeY + barcodeH + (isStory ? 12 : 8);
  ctx.fillStyle = palette.muted;
  ctx.font = cardFont(700, 12);
  ctx.textBaseline = "top";
  fillTrackedText(ctx, "Karirfy", tx + tw / 2, footerWordmarkY, 3.5, "center");

  ctx.restore(); // end ticket clip

  return canvas;
}

async function waitForShareCardFonts(): Promise<void> {
  if (typeof document === "undefined" || !document.fonts) return;
  const loads: Promise<unknown>[] = [];
  if (typeof document.fonts.load === "function") {
    loads.push(
      document.fonts.load('800 48px "Urbanist"').catch(() => []),
      document.fonts.load('700 24px "Urbanist"').catch(() => []),
      document.fonts.load('500 20px "Urbanist"').catch(() => []),
    );
  }
  if (document.fonts.ready) {
    loads.push(document.fonts.ready.catch(() => undefined));
  }
  if (loads.length === 0) return;

  try {
    await Promise.race([
      Promise.all(loads),
      new Promise<void>((resolve) => {
        if (typeof window !== "undefined") {
          window.setTimeout(resolve, 700);
        } else {
          resolve();
        }
      }),
    ]);
  } catch {
    // Proceed with fallback system font
  }
}

export async function shareScoreCardPng(
  spec: ScoreCardSpec,
  isCurrent: () => boolean = () => true,
): Promise<void> {
  const [, logoImage] = await Promise.all([
    waitForShareCardFonts(),
    loadShareCardLogo(spec.logoUrl || DEFAULT_LOGO_URL),
  ]);
  if (!isCurrent()) return;

  const canvas = renderScoreCardCanvas(spec, logoImage);
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("Gagal merender gambar skor."))),
      "image/png",
      0.96,
    );
  });
  if (!isCurrent()) return;

  const isMobileLike =
    typeof navigator !== "undefined" &&
    ((typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)")?.matches) ||
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || ""));

  if (
    isMobileLike &&
    typeof navigator !== "undefined" &&
    typeof navigator.share === "function" &&
    typeof File !== "undefined"
  ) {
    const file = new File([blob], spec.filename, { type: "image/png" });
    const shareData: ShareData = {
      files: [file],
      title: spec.title,
    };
    const canShareFiles =
      typeof navigator.canShare !== "function" || navigator.canShare(shareData);
    if (canShareFiles) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        // Fall back to direct file download
      }
    }
  }

  await deliverCvFile(blob, spec.filename, isCurrent);
}
