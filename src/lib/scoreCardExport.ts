import { deliverCvFile } from "./cvFiles";

export interface ScoreCardMetric {
  label: string;
  value: string;
}

export interface ScoreCardSubtestItem {
  label: string;
  value: string;
  passed?: boolean;
}

export interface ScoreCardSpec {
  eyebrow: string;
  title: string;
  scoreLabel: string;
  scoreValue: string;
  scoreSuffix?: string;
  statusBadge: string;
  highlightTone: "crimson" | "navy";
  metrics: ScoreCardMetric[];
  subtests?: ScoreCardSubtestItem[];
  format?: "portrait" | "story";
  footerNote: string;
  filename: string;
}

const CARD_FONT_FAMILY =
  '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

function cardFont(weight: number, sizePx: number): string {
  return `${weight} ${sizePx}px ${CARD_FONT_FAMILY}`;
}

export function fillTruncatedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
): void {
  const raw = String(text ?? "").trim();
  if (!raw || maxWidth <= 0) return;
  if (ctx.measureText(raw).width <= maxWidth) {
    ctx.fillText(raw, x, y);
    return;
  }

  const ellipsis = "...";
  if (ctx.measureText(ellipsis).width >= maxWidth) {
    ctx.fillText(ellipsis, x, y, maxWidth);
    return;
  }

  let low = 0;
  let high = raw.length;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    const candidate = `${raw.slice(0, mid).trimEnd()}${ellipsis}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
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

  ctx.fillText(`${cut}${ellipsis}`, x, y);
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.closePath();
}

export function renderScoreCardCanvas(spec: ScoreCardSpec): HTMLCanvasElement {
  const isStory = spec.format === "story";
  const subs = (spec.subtests ?? []).slice(0, 4);
  const compactPortrait = !isStory && subs.length > 0;
  const W = 1080;
  const H = isStory ? 1920 : 1350;
  const padX = isStory ? 72 : 108;
  const contentW = W - padX * 2;
  const panelInset = isStory ? 44 : 56;
  const topOffset = isStory ? 140 : 0;

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context unavailable");

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#0A0C12");
  bg.addColorStop(0.55, "#111622");
  bg.addColorStop(1, "#090B10");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const glowColor =
    spec.highlightTone === "crimson" ? "rgba(211, 24, 24, 0.30)" : "rgba(44, 71, 134, 0.34)";
  const glow = ctx.createRadialGradient(W * 0.78, H * 0.18, 20, W * 0.78, H * 0.18, 660);
  glow.addColorStop(0, glowColor);
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  drawRoundedRect(ctx, panelInset, panelInset, W - panelInset * 2, H - panelInset * 2, 48);
  ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
  ctx.stroke();

  if (isStory) {
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    ctx.font = cardFont(700, 28);
    fillTruncatedText(ctx, "KARIRFY BY DEWANTARA PROJECT", padX, 132, contentW);
  }

  const eyebrowY = compactPortrait ? 122 : 138 + topOffset;
  ctx.fillStyle = "rgba(243, 245, 248, 0.72)";
  ctx.font = cardFont(600, 22);
  fillTruncatedText(ctx, spec.eyebrow.toUpperCase(), padX, eyebrowY, contentW);

  const heroY = compactPortrait ? 152 : 176 + topOffset;
  const heroH = isStory ? 500 : compactPortrait ? 398 : 470;
  const heroInnerW = contentW - 84;
  const heroGrad = ctx.createLinearGradient(padX, heroY, W - padX, heroY + heroH);
  if (spec.highlightTone === "crimson") {
    heroGrad.addColorStop(0, "#D31818");
    heroGrad.addColorStop(1, "#8D0D0D");
  } else {
    heroGrad.addColorStop(0, "#2C4786");
    heroGrad.addColorStop(1, "#16264B");
  }
  drawRoundedRect(ctx, padX, heroY, contentW, heroH, 38);
  ctx.fillStyle = heroGrad;
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.24)";
  ctx.stroke();

  const badgeY = heroY + (compactPortrait ? 32 : 44);
  const badgeH = compactPortrait ? 48 : 52;
  ctx.font = cardFont(600, compactPortrait ? 22 : 24);
  const badgeW = Math.min(heroInnerW, ctx.measureText(spec.statusBadge).width + 64);
  drawRoundedRect(ctx, padX + 42, badgeY, badgeW, badgeH, badgeH / 2);
  ctx.fillStyle = "rgba(0, 0, 0, 0.26)";
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  fillTruncatedText(
    ctx,
    spec.statusBadge,
    padX + 74,
    badgeY + (compactPortrait ? 32 : 35),
    Math.max(40, badgeW - 64),
  );

  ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
  ctx.font = cardFont(600, compactPortrait ? 36 : 38);
  fillTruncatedText(
    ctx,
    spec.title,
    padX + 42,
    heroY + (compactPortrait ? 136 : 160),
    heroInnerW,
  );

  ctx.fillStyle = "rgba(255, 255, 255, 0.74)";
  ctx.font = cardFont(500, compactPortrait ? 23 : 24);
  fillTruncatedText(
    ctx,
    spec.scoreLabel,
    padX + 42,
    heroY + (compactPortrait ? 194 : 230),
    heroInnerW,
  );

  const scoreY = heroY + (compactPortrait ? 328 : 372);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = cardFont(700, compactPortrait ? 124 : 138);
  const valueText = String(spec.scoreValue ?? "").trim();
  const suffixText = spec.scoreSuffix ? String(spec.scoreSuffix).trim() : "";
  const suffixGap = 18;
  let valueMaxW = heroInnerW;
  let suffixW = 0;
  if (suffixText) {
    ctx.font = cardFont(600, compactPortrait ? 40 : 44);
    suffixW = Math.min(260, ctx.measureText(suffixText).width);
    valueMaxW = Math.max(220, heroInnerW - suffixW - suffixGap);
    ctx.font = cardFont(700, compactPortrait ? 124 : 138);
  }
  fillTruncatedText(ctx, valueText, padX + 38, scoreY, valueMaxW);
  if (suffixText) {
    const renderedValW = Math.min(valueMaxW, ctx.measureText(valueText).width);
    ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
    ctx.font = cardFont(600, compactPortrait ? 40 : 44);
    fillTruncatedText(
      ctx,
      suffixText,
      padX + 38 + renderedValW + suffixGap,
      scoreY - 4,
      Math.max(60, heroInnerW - renderedValW - suffixGap),
    );
  }

  let nextSectionY = heroY + heroH + (compactPortrait ? 24 : 40);

  if (subs.length > 0) {
    const isFour = subs.length >= 4;
    const gap = isStory ? (isFour ? 14 : 18) : isFour ? 14 : 16;
    const subH = isStory ? 152 : 132;
    const subPadX = isFour ? 18 : 22;
    const subW = (contentW - gap * (subs.length - 1)) / subs.length;
    const subTextMaxW = Math.max(40, subW - subPadX * 2);

    subs.forEach((sub, idx) => {
      const sx = padX + idx * (subW + gap);
      drawRoundedRect(ctx, sx, nextSectionY, subW, subH, 26);
      ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle =
        sub.passed === false
          ? "rgba(248, 113, 113, 0.45)"
          : sub.passed === true
            ? "rgba(52, 211, 153, 0.35)"
            : "rgba(255, 255, 255, 0.16)";
      ctx.stroke();

      ctx.fillStyle = "rgba(243, 245, 248, 0.68)";
      ctx.font = cardFont(600, isFour ? 19 : 21);
      fillTruncatedText(
        ctx,
        sub.label,
        sx + subPadX,
        nextSectionY + (isStory ? 50 : 46),
        subTextMaxW,
      );

      ctx.fillStyle = "#FFFFFF";
      ctx.font = cardFont(700, isStory ? (isFour ? 32 : 36) : isFour ? 28 : 34);
      fillTruncatedText(
        ctx,
        sub.value,
        sx + subPadX,
        nextSectionY + (isStory ? 108 : 98),
        subTextMaxW,
      );
    });
    nextSectionY += subH + (compactPortrait ? 24 : 36);
  }

  const items = spec.metrics.slice(0, 4);
  const colW = (contentW - 24) / 2;
  const metricH = compactPortrait ? 158 : 170;
  const metricRowStep = compactPortrait ? 180 : 196;
  const metricTextMaxW = colW - 60;
  items.forEach((m, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = padX + col * (colW + 24);
    const y = nextSectionY + row * metricRowStep;

    drawRoundedRect(ctx, x, y, colW, metricH, 28);
    ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
    ctx.stroke();

    ctx.fillStyle = "rgba(243, 245, 248, 0.65)";
    ctx.font = cardFont(500, 23);
    fillTruncatedText(ctx, m.label, x + 30, y + (compactPortrait ? 52 : 58), metricTextMaxW);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = cardFont(600, compactPortrait ? 40 : 44);
    fillTruncatedText(ctx, m.value, x + 30, y + (compactPortrait ? 114 : 124), metricTextMaxW);
  });

  if (isStory) {
    const ctaY = nextSectionY + metricRowStep * 2 + 20;
    drawRoundedRect(ctx, padX, ctaY, contentW, 118, 32);
    ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
    ctx.stroke();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = cardFont(700, 28);
    fillTruncatedText(
      ctx,
      "Siapkan CPNS 2026, BUMN & LPDP di Karirfy",
      padX + 34,
      ctaY + 54,
      contentW - 68,
    );

    ctx.fillStyle = "rgba(243, 245, 248, 0.72)";
    ctx.font = cardFont(500, 22);
    fillTruncatedText(
      ctx,
      "Simulasi CAT CBT, Bank Evaluasi SRS & Kalkulator 40/60",
      padX + 34,
      ctaY + 92,
      contentW - 68,
    );
  }

  const footerLineY = H - (isStory ? 210 : compactPortrait ? 178 : 196);
  ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
  ctx.fillRect(padX, footerLineY, contentW, 1.5);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = cardFont(600, 30);
  fillTruncatedText(
    ctx,
    "Karirfy · Persiapan Seleksi Karier",
    padX,
    footerLineY + (compactPortrait ? 56 : 62),
    contentW,
  );

  ctx.fillStyle = "rgba(243, 245, 248, 0.64)";
  ctx.font = cardFont(500, 22);
  fillTruncatedText(
    ctx,
    spec.footerNote,
    padX,
    footerLineY + (compactPortrait ? 92 : 100),
    contentW,
  );

  return canvas;
}

export async function shareScoreCardPng(
  spec: ScoreCardSpec,
  isCurrent: () => boolean = () => true,
): Promise<void> {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise<void>((resolve) => {
          if (typeof window !== "undefined") {
            window.setTimeout(resolve, 600);
          } else {
            resolve();
          }
        }),
      ]);
    } catch {
      // Proceed with fallback system font
    }
  }
  if (!isCurrent()) return;

  const canvas = renderScoreCardCanvas(spec);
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
