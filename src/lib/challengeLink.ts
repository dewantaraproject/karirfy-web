import type { QuizChallengeMeta } from "../types";

export interface ChallengeOutcome {
  status: "win" | "draw" | "loss";
  deltaPct: number;
  headline: string;
  detail: string;
}

export function sanitizeChallengerName(raw: string | null | undefined): string {
  const cleaned = (raw || "")
    .replace(/[\r\n\t]+/g, " ")
    .trim()
    .slice(0, 24);
  return cleaned || "Peserta Karirfy";
}

export function buildChallengeUrl(
  origin: string,
  params: {
    topic: string;
    scorePct: number;
    correct: number;
    total: number;
    challengerName: string;
  },
): string {
  const safeScore = Math.max(0, Math.min(100, Math.round(Number(params.scorePct) || 0)));
  const safeTotal = Math.max(1, Math.min(200, Math.round(Number(params.total) || 1)));
  const safeCorrect = Math.max(0, Math.min(safeTotal, Math.round(Number(params.correct) || 0)));
  const qs = new URLSearchParams({
    topic: params.topic,
    challenge: "1",
    cScore: String(safeScore),
    cCorrect: String(safeCorrect),
    cTotal: String(safeTotal),
    cBy: sanitizeChallengerName(params.challengerName),
  });
  return `${origin.replace(/\/$/, "")}/dashboard/exercises?${qs.toString()}`;
}

export function parseChallengeParams(searchParams: URLSearchParams): QuizChallengeMeta | null {
  const topic = (searchParams.get("topic") || "").trim();
  const isChallenge = searchParams.get("challenge") === "1";
  const rawScore = searchParams.get("cScore");
  if (!topic || !isChallenge || rawScore === null) return null;

  const parsedScore = Number(rawScore);
  if (!Number.isFinite(parsedScore)) return null;

  const rawCorrect = Number(searchParams.get("cCorrect"));
  const rawTotal = Number(searchParams.get("cTotal"));
  const targetTotal =
    Number.isFinite(rawTotal) && rawTotal >= 1 && rawTotal <= 200 ? Math.round(rawTotal) : undefined;
  const targetCorrect =
    targetTotal !== undefined && Number.isFinite(rawCorrect) && rawCorrect >= 0
      ? Math.min(targetTotal, Math.round(rawCorrect))
      : undefined;

  return {
    challengerName: sanitizeChallengerName(searchParams.get("cBy")),
    targetScorePct: Math.max(0, Math.min(100, Math.round(parsedScore))),
    targetCorrect,
    targetTotal,
    topicType: topic,
  };
}

export function evaluateChallengeOutcome(
  myScorePct: number,
  meta: QuizChallengeMeta,
): ChallengeOutcome {
  const myScore = Math.max(0, Math.min(100, Math.round(myScorePct)));
  const deltaPct = myScore - meta.targetScorePct;

  if (deltaPct > 0) {
    return {
      status: "win",
      deltaPct,
      headline: `Menang +${deltaPct}% atas ${meta.challengerName}`,
      detail: `Skormu ${myScore}% melampaui target tantangan ${meta.targetScorePct}%. Kirim balik tantanganmu sekarang.`,
    };
  }
  if (deltaPct === 0) {
    return {
      status: "draw",
      deltaPct: 0,
      headline: `Seri ${myScore}% vs ${meta.challengerName}`,
      detail: `Skormu menyamai target ${meta.targetScorePct}%. Coba ulang satu sesi lagi untuk unggul penuh.`,
    };
  }
  return {
    status: "loss",
    deltaPct,
    headline: `Selisih ${deltaPct}% dari ${meta.challengerName}`,
    detail: `Skormu ${myScore}% masih terpaut ${Math.abs(deltaPct)}% dari target ${meta.targetScorePct}%. Latih ulang soal keliru lalu balas tantangannya.`,
  };
}
