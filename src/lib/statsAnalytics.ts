import { resolveTrackKey, toLocalISO } from "./curriculumRoadmap";
import { studyTopicName } from "./studyPreparation";
import { gradeQuestionAnswer, isWeightedQuestion } from "./examTaxonomy";
import { getSkdSubtestKey, getSkdTopicDisplayLabel } from "./quizGrading";
import type { TopicSession } from "./topicTrends";

function studyMinutes(seconds: number, sessions: number): number {
  return seconds > 0 ? Math.max(1, Math.round(seconds / 60)) : sessions * 8;
}
import type {
  AttemptRecord,
  CpnsQuotaTrack,
  QuizResultPayload,
  SavedQuestionEntry,
  SkdTryoutHistoryEntry,
} from "../types";
import { buildTopicTrends } from "./topicTrends";

export type TopicTrendEntry = ReturnType<typeof buildTopicTrends>[number];

export interface StreakHabitsSummary {
  currentStreak: number;
  longestStreak: number;
  totalMinutes: number;
  totalQuestions: number;
  sessionsCount: number;
  bestWindow: { label: string; avgScore: number; sessions: number } | null;
}

export interface TrajectoryPoint {
  id: string;
  label: string;
  title: string;
  dateLabel: string;
  score: number;
  correct: number;
  total: number;
  secPerQuestion: number | null;
  attemptType: string;
}

export interface ActivityBucket {
  key: string;
  label: string;
  fullLabel: string;
  questions: number;
  minutes: number;
  sessions: number;
  avgAccuracy: number | null;
}

export interface RadarAxis {
  id: string;
  label: string;
  accuracy: number | null;
  sessions: number;
  recommendedTopic: string;
}

export interface CompetencyRadarSummary {
  axes: RadarAxis[];
  testedCount: number;
  strongest: RadarAxis | null;
  weakest: RadarAxis | null;
}

export type PacingQuadrantKind = "ready" | "slow_accurate" | "fast_error" | "priority";

export interface PacingPoint {
  key: string;
  type: string;
  label: string;
  accuracy: number;
  seconds: number;
  sessions: number;
  quadrant: PacingQuadrantKind;
}

export interface PassingSubtestProjection {
  label: string;
  currentAccuracy: number | null;
  thresholdPct: number;
  status: "ready" | "close" | "below" | "untested";
  drillTopic: string;
}

export interface TrackPassingReadiness {
  trackLabel: string;
  note: string;
  projectedTotalScore: number | null;
  scaleMax: number | null;
  targetPassingScore: number | null;
  subtests: PassingSubtestProjection[];
}

export interface ForensicTimeSink {
  totalTimedSeconds: number;
  wrongSeconds: number;
  wrongCount: number;
  wrongTimeSharePct: number;
  slowestQuestionNumber: number | null;
  slowestSeconds: number;
  slowestTopic: string | null;
}

export interface CalibratedReadinessSummary {
  calibratedScore: number | null;
  band: "siap" | "mendekati" | "fondasi" | "belum";
  bandLabel: string;
  targetSecPerQuestion: number;
  avgSecPerQuestion: number | null;
  hardestMastered: string | null;
  heaviestGap: { type: string; label: string; accuracy: number; weight: number } | null;
  note: string;
}

export interface TimeBenchmarkEntry {
  key: string;
  type: string;
  label: string;
  actualSec: number;
  targetSec: number;
  deltaSec: number;
  status: "hemat" | "pas" | "boros";
  accuracy: number;
}

export const TRACK_TARGET_SECONDS: Record<string, number> = {
  CPNS: 54,
  BUMN: 53,
  "Bank Indonesia": 50,
  PPPK: 55,
  Kedinasan: 54,
  "Beasiswa LPDP": 90,
};

export const TOPIC_DIFFICULTY_WEIGHT: Record<string, number> = {
  "tbs pemecahan masalah": 1.24,
  "tbs penalaran kuantitatif": 1.2,
  "quantitative reasoning": 1.18,
  "numerical matrix": 1.18,
  "monetary policy": 1.16,
  "macroprudential policy": 1.15,
  "abstract reasoning": 1.15,
  "logical reasoning": 1.12,
  "analisis visual": 1.12,
  "penalaran analitis & data": 1.12,
  aljabar: 1.1,
  "bi essential": 1.09,
  "payment systems": 1.09,
  "tbs penalaran verbal": 1.08,
  "reading comprehension": 1.08,
  "case reasoning": 1.08,
  "situational judgement": 1.06,
  "national foundation": 1.04,
  "government & public administration": 1.04,
  "bahasa indonesia": 1.04,
};

const shortDateFormatter = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short" });

function shiftISO(iso: string, deltaDays: number): string {
  const dt = new Date(`${iso}T12:00:00`);
  dt.setDate(dt.getDate() + deltaDays);
  return toLocalISO(dt);
}

export function computeStudyStreakAndHabits(
  attempts: AttemptRecord[],
  todayISO: string,
): StreakHabitsSummary {
  const activeDays = new Set<string>();
  let totalMinutes = 0;
  let totalQuestions = 0;

  const windows: Array<{ id: string; label: string; scores: number[] }> = [
    { id: "morning", label: "Pagi (05.00 - 10.59)", scores: [] },
    { id: "noon", label: "Siang (11.00 - 14.59)", scores: [] },
    { id: "afternoon", label: "Sore (15.00 - 18.59)", scores: [] },
    { id: "night", label: "Malam (19.00 - 04.59)", scores: [] },
  ];

  for (const a of attempts) {
    const dt = new Date(a.created_at);
    if (Number.isNaN(dt.getTime())) continue;
    activeDays.add(toLocalISO(dt));
    const total = Math.max(0, Number(a.total_questions) || 0);
    const secs = Math.max(0, Number(a.time_taken_seconds) || 0);
    totalQuestions += total;
    totalMinutes += studyMinutes(secs, 1);

    const hr = dt.getHours();
    const score = Math.round(Number(a.score) || 0);
    if (hr >= 5 && hr < 11) windows[0].scores.push(score);
    else if (hr >= 11 && hr < 15) windows[1].scores.push(score);
    else if (hr >= 15 && hr < 19) windows[2].scores.push(score);
    else windows[3].scores.push(score);
  }

  let currentStreak = 0;
  let cursor = activeDays.has(todayISO)
    ? todayISO
    : activeDays.has(shiftISO(todayISO, -1))
      ? shiftISO(todayISO, -1)
      : "";
  while (cursor && activeDays.has(cursor)) {
    currentStreak += 1;
    cursor = shiftISO(cursor, -1);
  }

  const sortedDays = [...activeDays].sort();
  let longestStreak = 0;
  let running = 0;
  for (let i = 0; i < sortedDays.length; i += 1) {
    if (i === 0 || shiftISO(sortedDays[i - 1], 1) === sortedDays[i]) {
      running += 1;
    } else {
      running = 1;
    }
    if (running > longestStreak) longestStreak = running;
  }

  let bestWindow: StreakHabitsSummary["bestWindow"] = null;
  if (attempts.length >= 3) {
    const populated = windows
      .filter((w) => w.scores.length > 0)
      .map((w) => ({
        label: w.label,
        sessions: w.scores.length,
        avgScore: Math.round(w.scores.reduce((s, v) => s + v, 0) / w.scores.length),
      }))
      .sort((a, b) => (b.sessions >= 2 ? 1 : 0) - (a.sessions >= 2 ? 1 : 0) || b.avgScore - a.avgScore || b.sessions - a.sessions);
    if (populated[0]) bestWindow = populated[0];
  }

  return {
    currentStreak,
    longestStreak,
    totalMinutes,
    totalQuestions,
    sessionsCount: attempts.length,
    bestWindow,
  };
}

export function buildScoreTrajectory(
  attempts: AttemptRecord[],
  filter: "all" | "assessment" | "exercise",
  limit = 12,
): TrajectoryPoint[] {
  const filtered = attempts
    .filter((a) => {
      if (filter === "all") return true;
      return a.attempt_type === filter;
    })
    .filter((a) => !Number.isNaN(new Date(a.created_at).getTime()))
    .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
    .slice(-limit);

  return filtered.map((a, idx) => {
    const dt = new Date(a.created_at);
    const total = Math.max(0, Number(a.total_questions) || 0);
    const secs = Number(a.time_taken_seconds);
    return {
      id: a.id,
      label: `S${idx + 1}`,
      title: a.subject_category || "Sesi Latihan",
      dateLabel: shortDateFormatter.format(dt),
      score: Math.min(100, Math.max(0, Math.round(Number(a.score) || 0))),
      correct: Math.max(0, Number(a.correct_answers_count) || 0),
      total,
      secPerQuestion: total > 0 && Number.isFinite(secs) && secs > 0 ? Math.round(secs / total) : null,
      attemptType: a.attempt_type,
    };
  });
}

function summarizeAttemptBucket(items: AttemptRecord[]): Omit<ActivityBucket, "key" | "label" | "fullLabel"> {
  let questions = 0;
  let minutes = 0;
  let gradedQuestions = 0;
  let gradedCorrect = 0;
  for (const a of items) {
    const total = Math.max(0, Number(a.total_questions) || 0);
    const secs = Math.max(0, Number(a.time_taken_seconds) || 0);
    questions += total;
    minutes += studyMinutes(secs, 1);
    if (total > 0 && a.correct_answers_count != null && Number.isFinite(Number(a.correct_answers_count))) {
      gradedQuestions += total;
      gradedCorrect += Math.max(0, Math.min(total, Number(a.correct_answers_count)));
    }
  }
  return {
    questions,
    minutes,
    sessions: items.length,
    avgAccuracy: gradedQuestions > 0 ? Math.round((gradedCorrect / gradedQuestions) * 100) : null,
  };
}

export function buildActivityBuckets(
  attempts: AttemptRecord[],
  period: "daily" | "weekly" | "monthly",
  todayISO: string,
): ActivityBucket[] {
  const today = new Date(`${todayISO}T12:00:00`);
  if (period === "daily") {
    const dayNames = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
    const buckets: ActivityBucket[] = [];
    for (let i = 6; i >= 0; i -= 1) {
      const dt = new Date(today);
      dt.setDate(today.getDate() - i);
      const iso = toLocalISO(dt);
      const items = attempts.filter((a) => {
        const ad = new Date(a.created_at);
        return !Number.isNaN(ad.getTime()) && toLocalISO(ad) === iso;
      });
      buckets.push({
        key: iso,
        label: dayNames[dt.getDay()],
        fullLabel: `${dayNames[dt.getDay()]}, ${shortDateFormatter.format(dt)}`,
        ...summarizeAttemptBucket(items),
      });
    }
    return buckets;
  }

  if (period === "weekly") {
    const buckets: ActivityBucket[] = [];
    for (let w = 3; w >= 0; w -= 1) {
      const start = new Date(today);
      start.setDate(today.getDate() - (w + 1) * 7 + 1);
      start.setHours(0, 0, 0, 0);
      const end = new Date(today);
      end.setDate(today.getDate() - w * 7);
      end.setHours(23, 59, 59, 999);
      const items = attempts.filter((a) => {
        const t = new Date(a.created_at).getTime();
        return Number.isFinite(t) && t >= start.getTime() && t <= end.getTime();
      });
      buckets.push({
        key: `w-${w}`,
        label: `Mg${4 - w}`,
        fullLabel: `${shortDateFormatter.format(start)} - ${shortDateFormatter.format(end)}`,
        ...summarizeAttemptBucket(items),
      });
    }
    return buckets;
  }

  const monthShort = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const buckets: ActivityBucket[] = [];
  for (let m = 5; m >= 0; m -= 1) {
    const dt = new Date(today.getFullYear(), today.getMonth() - m, 1);
    const yr = dt.getFullYear();
    const mo = dt.getMonth();
    const items = attempts.filter((a) => {
      const ad = new Date(a.created_at);
      return !Number.isNaN(ad.getTime()) && ad.getFullYear() === yr && ad.getMonth() === mo;
    });
    buckets.push({
      key: `${yr}-${mo}`,
      label: monthShort[mo],
      fullLabel: `${monthShort[mo]} ${yr}`,
      ...summarizeAttemptBucket(items),
    });
  }
  return buckets;
}

const RADAR_AXIS_DEFS: Array<{ id: string; label: string; defaultTopic: string; topics: Set<string> }> = [
  {
    id: "verbal",
    label: "Verbal",
    defaultTopic: "Verbal Reasoning",
    topics: new Set(["verbal reasoning", "tbs penalaran verbal"]),
  },
  {
    id: "quant",
    label: "Kuantitatif",
    defaultTopic: "Quantitative Reasoning",
    topics: new Set(["quantitative reasoning", "tbs penalaran kuantitatif", "aljabar", "numerical matrix"]),
  },
  {
    id: "logic",
    label: "Logika",
    defaultTopic: "Logical Reasoning",
    topics: new Set(["logical reasoning", "abstract reasoning", "analisis visual", "penalaran analitis & data", "tbs pemecahan masalah", "problem solving", "case reasoning"]),
  },
  {
    id: "civic",
    label: "Wawasan",
    defaultTopic: "National Foundation",
    topics: new Set(["national foundation", "government & public administration", "indonesian history", "bahasa indonesia", "world geography & events", "science & technology basics"]),
  },
  {
    id: "psycho",
    label: "Psikometri",
    defaultTopic: "Situational Judgement",
    topics: new Set(["work personality", "situational judgement", "behavioral competencies", "attention to detail"]),
  },
  {
    id: "lang_econ",
    label: "Inggris & Ekonomi",
    defaultTopic: "Reading Comprehension",
    topics: new Set([
      "grammar & structure", "vocabulary & usage", "reading comprehension", "writing & expression", "business english",
      "bi essential", "bi institutional framework", "monetary policy", "macroprudential policy", "payment systems",
      "bi strategic role", "fundamental economics", "accounting principles", "corporate governance", "business law", "contemporary issues",
    ]),
  },
];

export function buildCompetencyRadar(trends: TopicTrendEntry[]): CompetencyRadarSummary {
  const axes: RadarAxis[] = RADAR_AXIS_DEFS.map((def) => {
    const matched = trends.filter((t) => def.topics.has(t.key));
    if (!matched.length) {
      return { id: def.id, label: def.label, accuracy: null, sessions: 0, recommendedTopic: def.defaultTopic };
    }
    const totalSessions = matched.reduce((s, m) => s + m.sessions, 0);
    const weighted = matched.reduce((s, m) => s + m.recent.accuracy * m.sessions, 0);
    const weakestMatch = [...matched].sort((a, b) => a.recent.accuracy - b.recent.accuracy)[0];
    return {
      id: def.id,
      label: def.label,
      accuracy: Math.round(weighted / Math.max(1, totalSessions)),
      sessions: totalSessions,
      recommendedTopic: weakestMatch?.type || def.defaultTopic,
    };
  });

  const tested = axes.filter((a): a is RadarAxis & { accuracy: number } => a.accuracy !== null);
  const sorted = [...tested].sort((a, b) => b.accuracy - a.accuracy);
  return {
    axes,
    testedCount: tested.length,
    strongest: sorted[0] ?? null,
    weakest: sorted.length > 1 ? sorted[sorted.length - 1] : (sorted[0] ?? null),
  };
}

export function buildPacingQuadrants(
  trends: TopicTrendEntry[],
  targetAccuracy: number,
  targetSec = 60,
): PacingPoint[] {
  const points: PacingPoint[] = [];
  for (const t of trends) {
    if (t.recent.seconds == null || !Number.isFinite(t.recent.seconds)) continue;
    const accOk = t.recent.accuracy >= targetAccuracy;
    const speedOk = t.recent.seconds <= targetSec;
    const quadrant: PacingQuadrantKind = accOk && speedOk
      ? "ready"
      : accOk && !speedOk
        ? "slow_accurate"
        : !accOk && speedOk
          ? "fast_error"
          : "priority";
    points.push({
      key: t.key,
      type: t.type,
      label: studyTopicName(t.type),
      accuracy: t.recent.accuracy,
      seconds: t.recent.seconds,
      sessions: t.sessions,
      quadrant,
    });
  }
  return points;
}

function avgGroupAccuracy(trends: TopicTrendEntry[], keys: string[]): number | null {
  const keySet = new Set(keys.map((k) => k.toLowerCase()));
  const matched = trends.filter((t) => keySet.has(t.key));
  if (!matched.length) return null;
  const totalSessions = matched.reduce((s, m) => s + m.sessions, 0);
  const weighted = matched.reduce((s, m) => s + m.recent.accuracy * m.sessions, 0);
  return Math.round(weighted / Math.max(1, totalSessions));
}

function subtestStatus(acc: number | null, thresholdPct: number): PassingSubtestProjection["status"] {
  if (acc === null) return "untested";
  if (acc >= thresholdPct) return "ready";
  if (acc >= thresholdPct - 10) return "close";
  return "below";
}

export function buildTrackPassingReadiness(
  careerGoal: string,
  trends: TopicTrendEntry[],
  cpnsQuotaTrack: CpnsQuotaTrack = "umum",
): TrackPassingReadiness {
  const track = resolveTrackKey(careerGoal);

  if (track === "Beasiswa LPDP") {
    const defs = [
      { label: "Penalaran Verbal", keys: ["tbs penalaran verbal", "verbal reasoning"], thresholdPct: 55, weight: 23, drillTopic: "TBS Penalaran Verbal" },
      { label: "Penalaran Kuantitatif", keys: ["tbs penalaran kuantitatif", "quantitative reasoning"], thresholdPct: 55, weight: 25, drillTopic: "TBS Penalaran Kuantitatif" },
      { label: "Pemecahan Masalah", keys: ["tbs pemecahan masalah", "case reasoning"], thresholdPct: 55, weight: 12, drillTopic: "TBS Pemecahan Masalah" },
    ];
    const subtests = defs.map((d) => {
      const currentAccuracy = avgGroupAccuracy(trends, d.keys);
      return {
        label: d.label,
        currentAccuracy,
        thresholdPct: d.thresholdPct,
        status: subtestStatus(currentAccuracy, d.thresholdPct),
        drillTopic: d.drillTopic,
      };
    });
    const weightedTested = defs
      .map((d, idx) => ({ weight: d.weight, acc: subtests[idx].currentAccuracy }))
      .filter((x): x is { weight: number; acc: number } => x.acc !== null);
    const totalWeightTested = weightedTested.reduce((sum, x) => sum + x.weight, 0);
    const projectedTotalScore =
      totalWeightTested > 0
        ? Math.round(
            (weightedTested.reduce((sum, x) => sum + x.acc * x.weight, 0) / totalWeightTested) * 3,
          )
        : null;
    return {
      trackLabel: "Proyeksi TBS LPDP (Skala 0-300)",
      note: "Estimasi berbobot (Verbal 23 · Kuantitatif 25 · Pemecahan Masalah 12) dibanding ambang Reguler 165/300.",
      projectedTotalScore,
      scaleMax: 300,
      targetPassingScore: 165,
      subtests,
    };
  }

  if (track === "BUMN") {
    const defs = [
      { label: "TKD Kognitif", keys: ["verbal reasoning", "quantitative reasoning", "logical reasoning"], thresholdPct: 70, drillTopic: "Quantitative Reasoning" },
      { label: "AKHLAK Core Values", keys: ["core values akhlak"], thresholdPct: 70, drillTopic: "Core Values AKHLAK" },
      { label: "Ketelitian & Inggris", keys: ["attention to detail", "reading comprehension", "national foundation"], thresholdPct: 70, drillTopic: "Attention to Detail" },
    ];
    return {
      trackLabel: "Proyeksi Passing Grade BUMN",
      note: "Estimasi kesiapan komponen TKD, AKHLAK, dan Ketelitian terhadap target 70%.",
      projectedTotalScore: null,
      scaleMax: null,
      targetPassingScore: null,
      subtests: defs.map((d) => {
        const currentAccuracy = avgGroupAccuracy(trends, d.keys);
        return {
          label: d.label,
          currentAccuracy,
          thresholdPct: d.thresholdPct,
          status: subtestStatus(currentAccuracy, d.thresholdPct),
          drillTopic: d.drillTopic,
        };
      }),
    };
  }

  if (track === "Bank Indonesia") {
    const defs = [
      { label: "Tes Potensi Dasar", keys: ["verbal reasoning", "quantitative reasoning", "logical reasoning", "abstract reasoning"], thresholdPct: 72, drillTopic: "Quantitative Reasoning" },
      { label: "Kebanksentralan & Ekonomi", keys: ["bi essential", "bi institutional framework", "monetary policy", "macroprudential policy", "payment systems", "bi strategic role", "fundamental economics"], thresholdPct: 72, drillTopic: "BI Essential" },
      { label: "Bahasa Inggris Bisnis", keys: ["business english", "reading comprehension", "grammar & structure"], thresholdPct: 72, drillTopic: "Business English" },
    ];
    return {
      trackLabel: "Proyeksi Ambang Batas PCPM BI",
      note: "Estimasi kesiapan TPD, Kebanksentralan, dan Bahasa Inggris terhadap target 72%.",
      projectedTotalScore: null,
      scaleMax: null,
      targetPassingScore: null,
      subtests: defs.map((d) => {
        const currentAccuracy = avgGroupAccuracy(trends, d.keys);
        return {
          label: d.label,
          currentAccuracy,
          thresholdPct: d.thresholdPct,
          status: subtestStatus(currentAccuracy, d.thresholdPct),
          drillTopic: d.drillTopic,
        };
      }),
    };
  }

  if (track === "PPPK") {
    const defs = [
      { label: "Manajerial & Sosio Kultural", keys: ["work personality", "behavioral competencies"], thresholdPct: 70, drillTopic: "Work Personality" },
      { label: "Penilaian Situasi (SJT)", keys: ["situational judgement", "problem solving"], thresholdPct: 70, drillTopic: "Situational Judgement" },
      { label: "Tata Kelola Publik", keys: ["government & public administration", "national foundation"], thresholdPct: 70, drillTopic: "Government & Public Administration" },
    ];
    return {
      trackLabel: "Proyeksi Kompetensi PPPK",
      note: "Estimasi kesiapan komponen teknis, manajerial, dan SJT terhadap target 70%.",
      projectedTotalScore: null,
      scaleMax: null,
      targetPassingScore: null,
      subtests: defs.map((d) => {
        const currentAccuracy = avgGroupAccuracy(trends, d.keys);
        return {
          label: d.label,
          currentAccuracy,
          thresholdPct: d.thresholdPct,
          status: subtestStatus(currentAccuracy, d.thresholdPct),
          drillTopic: d.drillTopic,
        };
      }),
    };
  }

  // CPNS & Kedinasan (SKD CAT BKN - KepmenPANRB 674/2026)
  const twkAcc = avgGroupAccuracy(trends, ["national foundation", "twk integritas", "government & public administration", "indonesian history", "bahasa indonesia"]);
  const tiuAcc = avgGroupAccuracy(trends, ["verbal reasoning", "quantitative reasoning", "tiu perbandingan kuantitatif", "logical reasoning", "abstract reasoning", "tiu figural spasial", "numerical matrix", "aljabar", "analisis visual", "penalaran analitis & data"]);
  const tkpAcc = avgGroupAccuracy(trends, ["work personality", "behavioral competencies", "situational judgement", "tkp anti-radikalisme", "tkp tik & layanan digital"]);

  const projectedTotalScore =
    twkAcc !== null && tiuAcc !== null && tkpAcc !== null
      ? Math.round((twkAcc / 100) * 150 + (tiuAcc / 100) * 175 + (tkpAcc / 100) * 225)
      : null;

  const isCumLaude = track === "CPNS" && cpnsQuotaTrack === "cumlaude_diaspora";
  const isDisabilitas = track === "CPNS" && cpnsQuotaTrack === "disabilitas_papua";
  const isOlahragawan = track === "CPNS" && cpnsQuotaTrack === "olahragawan";
  const tiuThreshold = isCumLaude ? 49 : isDisabilitas ? 34 : isOlahragawan ? 0 : 46;
  const targetPassingScore = isDisabilitas ? 286 : isOlahragawan ? 0 : 311;
  const note = isCumLaude
    ? "KepmenPANRB 674/2026 Cum Laude & Diaspora: Kumulatif >= 311/550 dan TIU >= 85/175 (49%)."
    : isDisabilitas
      ? "KepmenPANRB 674/2026 Disabilitas & Papua: Kumulatif >= 286/550 dan TIU >= 60/175 (34%)."
      : isOlahragawan
        ? "KepmenPANRB 674/2026 Olahragawan Berprestasi (Kemenpora): ambang batas adalah nilai terendah pelamar kebutuhan khusus tersebut (seri TKP -> TIU -> TWK)."
        : "Ambang SKD BKN: TWK >= 65/150 (43%), TIU >= 80/175 (46%), TKP >= 166/225 (74%).";

  return {
    trackLabel: `Proyeksi Passing Grade SKD ${track}`,
    note,
    projectedTotalScore,
    scaleMax: 550,
    targetPassingScore,
    subtests: [
      { label: "TWK", currentAccuracy: twkAcc, thresholdPct: 43, status: subtestStatus(twkAcc, 43), drillTopic: "National Foundation" },
      { label: "TIU", currentAccuracy: tiuAcc, thresholdPct: tiuThreshold, status: subtestStatus(tiuAcc, tiuThreshold), drillTopic: "Quantitative Reasoning" },
      { label: "TKP", currentAccuracy: tkpAcc, thresholdPct: 74, status: subtestStatus(tkpAcc, 74), drillTopic: "Situational Judgement" },
    ],
  };
}

export function computeForensicTimeSink(result: QuizResultPayload): ForensicTimeSink | null {
  const durations = result.questionDurationsSec;
  if (!Array.isArray(durations) || durations.length !== result.questions.length) return null;
  const totalTimedSeconds = durations.reduce((sum, sec) => sum + Math.max(0, Number(sec) || 0), 0);
  if (totalTimedSeconds <= 0) return null;

  let wrongSeconds = 0;
  let wrongCount = 0;
  let slowestQuestionNumber: number | null = null;
  let slowestSeconds = 0;
  let slowestTopic: string | null = null;

  result.questions.forEach((q, idx) => {
    const sec = Math.max(0, Math.round(Number(durations[idx]) || 0));
    const ans = result.userAnswers[idx];
    const { isCorrect } = gradeQuestionAnswer(q, ans);
    if (!isCorrect) {
      wrongCount += 1;
      wrongSeconds += sec;
      if (sec > slowestSeconds) {
        slowestSeconds = sec;
        slowestQuestionNumber = idx + 1;
        slowestTopic = q.type || null;
      }
    }
  });

  return {
    totalTimedSeconds,
    wrongSeconds,
    wrongCount,
    wrongTimeSharePct: Math.round((wrongSeconds / totalTimedSeconds) * 100),
    slowestQuestionNumber,
    slowestSeconds,
    slowestTopic,
  };
}

export function summarizeMistakeBank(entries: SavedQuestionEntry[]) {
  const mistakes = entries.filter((e) => e.isMistake);
  return {
    total: mistakes.length,
    wrong: mistakes.filter((e) => e.failureReason === "wrong" || !e.failureReason).length,
    skipped: mistakes.filter((e) => e.failureReason === "skipped").length,
    suboptimalSjt: mistakes.filter((e) => e.failureReason === "suboptimal_sjt").length,
    bookmarks: entries.filter((e) => e.isBookmarked).length,
  };
}

export function buildTopicTrendBundle(attempts: AttemptRecord[], topicSessions: TopicSession[]) {
  return buildTopicTrends(attempts, topicSessions);
}

export function computeDifficultyCalibratedReadiness(
  trends: TopicTrendEntry[],
  careerGoal: string,
  targetAccuracy: number,
): CalibratedReadinessSummary {
  const track = resolveTrackKey(careerGoal);
  const targetSecPerQuestion = TRACK_TARGET_SECONDS[track] ?? 54;
  if (!trends.length) {
    return {
      calibratedScore: null,
      band: "belum",
      bandLabel: "Belum Diuji",
      targetSecPerQuestion,
      avgSecPerQuestion: null,
      hardestMastered: null,
      heaviestGap: null,
      note: "Estimasi kesiapan berbobot kesulitan soal & tempo latihan dibanding target jalur.",
    };
  }

  let totalWeight = 0;
  let weightedAccSum = 0;
  let timedSessions = 0;
  let weightedSecSum = 0;
  let hardestMasteredEntry: { label: string; weight: number } | null = null;
  let gapCandidate: { type: string; label: string; accuracy: number; weight: number; priority: number } | null = null;

  for (const t of trends) {
    const w = TOPIC_DIFFICULTY_WEIGHT[t.key] ?? 1.0;
    const sess = Math.max(1, t.sessions);
    totalWeight += w * sess;
    weightedAccSum += t.recent.accuracy * w * sess;
    if (t.recent.seconds != null && Number.isFinite(t.recent.seconds)) {
      timedSessions += sess;
      weightedSecSum += t.recent.seconds * sess;
    }
    const label = studyTopicName(t.type);
    if (t.recent.accuracy >= targetAccuracy) {
      if (!hardestMasteredEntry || w > hardestMasteredEntry.weight) {
        hardestMasteredEntry = { label, weight: w };
      }
    } else {
      const priority = (targetAccuracy - t.recent.accuracy) * w;
      if (!gapCandidate || priority > gapCandidate.priority) {
        gapCandidate = { type: t.type, label, accuracy: t.recent.accuracy, weight: w, priority };
      }
    }
  }

  const baseWeightedScore = weightedAccSum / Math.max(1, totalWeight);
  const avgSecPerQuestion = timedSessions > 0 ? Math.round(weightedSecSum / timedSessions) : null;
  let pacingAdjustment = 0;
  if (avgSecPerQuestion !== null) {
    if (avgSecPerQuestion <= targetSecPerQuestion) {
      pacingAdjustment = Math.min(4, Math.round(((targetSecPerQuestion - avgSecPerQuestion) / targetSecPerQuestion) * 10));
    } else {
      pacingAdjustment = -Math.min(8, Math.round(((avgSecPerQuestion - targetSecPerQuestion) / targetSecPerQuestion) * 14));
    }
  }

  const calibratedScore = Math.max(0, Math.min(100, Math.round(baseWeightedScore + pacingAdjustment)));
  const band: CalibratedReadinessSummary["band"] =
    calibratedScore >= targetAccuracy
      ? "siap"
      : calibratedScore >= targetAccuracy - 12
        ? "mendekati"
        : "fondasi";
  const bandLabel = band === "siap" ? "Kompetitif" : band === "mendekati" ? "Mendekati Siap" : "Bangun Fondasi";

  return {
    calibratedScore,
    band,
    bandLabel,
    targetSecPerQuestion,
    avgSecPerQuestion,
    hardestMastered: hardestMasteredEntry?.label ?? null,
    heaviestGap: gapCandidate
      ? { type: gapCandidate.type, label: gapCandidate.label, accuracy: gapCandidate.accuracy, weight: gapCandidate.weight }
      : null,
    note: `Kalibrasi berbobot kesulitan topik terhadap target tempo ${track} (${targetSecPerQuestion} dtk/soal), berbasis data latihan.`,
  };
}

export function buildTimeAllocationBenchmark(
  trends: TopicTrendEntry[],
  careerGoal: string,
  limit = 6,
): TimeBenchmarkEntry[] {
  const track = resolveTrackKey(careerGoal);
  const targetSec = TRACK_TARGET_SECONDS[track] ?? 54;
  return trends
    .filter((t) => t.recent.seconds != null && Number.isFinite(t.recent.seconds))
    .map((t) => {
      const actualSec = Math.round(t.recent.seconds as number);
      const deltaSec = actualSec - targetSec;
      const status: TimeBenchmarkEntry["status"] =
        deltaSec <= -4 ? "hemat" : deltaSec <= 5 ? "pas" : "boros";
      return {
        key: t.key,
        type: t.type,
        label: studyTopicName(t.type),
        actualSec,
        targetSec,
        deltaSec,
        status,
        accuracy: t.recent.accuracy,
      };
    })
    .sort((a, b) => b.deltaSec - a.deltaSec || a.accuracy - b.accuracy)
    .slice(0, limit);
}

export type SessionStaminaStatus = "stabil" | "meningkat" | "turun_stamina" | "terburu_buru";

export interface SessionStaminaInsight {
  status: SessionStaminaStatus;
  label: string;
  firstHalfAccuracy: number;
  secondHalfAccuracy: number;
  accuracyDeltaPct: number;
  firstHalfAvgSec: number | null;
  secondHalfAvgSec: number | null;
  paceDeltaSec: number | null;
  firstHalfCount: number;
  secondHalfCount: number;
  advice: string;
}

export function computeSessionStamina(result: QuizResultPayload): SessionStaminaInsight | null {
  const total = result.questions.length;
  if (total < 6) return null;

  const mid = Math.floor(total / 2);
  let firstCorrect = 0;
  let secondCorrect = 0;

  result.questions.forEach((q, idx) => {
    const ans = result.userAnswers[idx];
    const { isCorrect } = gradeQuestionAnswer(q, ans);
    if (idx < mid) {
      if (isCorrect) firstCorrect += 1;
    } else if (isCorrect) {
      secondCorrect += 1;
    }
  });

  const firstHalfCount = mid;
  const secondHalfCount = total - mid;
  const firstHalfAccuracy = Math.round((firstCorrect / Math.max(1, firstHalfCount)) * 100);
  const secondHalfAccuracy = Math.round((secondCorrect / Math.max(1, secondHalfCount)) * 100);
  const accuracyDeltaPct = secondHalfAccuracy - firstHalfAccuracy;

  const durations = result.questionDurationsSec;
  const hasDurations =
    Array.isArray(durations) &&
    durations.length === total &&
    durations.some((sec) => Number(sec) > 0);

  let firstHalfAvgSec: number | null = null;
  let secondHalfAvgSec: number | null = null;
  let paceDeltaSec: number | null = null;

  if (hasDurations && durations) {
    const firstSum = durations.slice(0, mid).reduce((sum, sec) => sum + Math.max(0, Number(sec) || 0), 0);
    const secondSum = durations.slice(mid).reduce((sum, sec) => sum + Math.max(0, Number(sec) || 0), 0);
    firstHalfAvgSec = Math.round(firstSum / Math.max(1, firstHalfCount));
    secondHalfAvgSec = Math.round(secondSum / Math.max(1, secondHalfCount));
    paceDeltaSec = secondHalfAvgSec - firstHalfAvgSec;
  }

  let status: SessionStaminaStatus = "stabil";
  let label = "Stamina & Fokus Stabil";
  let advice = "Ritme fokusmu terjaga konsisten dari paruh awal hingga soal terakhir.";

  if (accuracyDeltaPct <= -15 && paceDeltaSec !== null && paceDeltaSec <= -8) {
    status = "terburu_buru";
    label = "Terburu-buru di Paruh Akhir";
    advice = "Tempo akhir lebih cepat tetapi akurasi turun tajam. Sisakan jeda 5 detik untuk cek ulang pilihan pada 50% soal terakhir.";
  } else if (accuracyDeltaPct <= -12) {
    status = "turun_stamina";
    label = "Fokus Menurun di Akhir";
    advice = "Ketelitian melemah pada paruh akhir. Biasakan menandai soal panjang untuk dilewati dulu agar energi otak tidak habis di tengah.";
  } else if (accuracyDeltaPct >= 10) {
    status = "meningkat";
    label = "Pemanasan Kuat · Makin Tajam";
    advice = "Akurasi meningkat di paruh akhir. Gunakan 2 soal pertama untuk membaca pola sebelum menaikkan kecepatan.";
  }

  return {
    status,
    label,
    firstHalfAccuracy,
    secondHalfAccuracy,
    accuracyDeltaPct,
    firstHalfAvgSec,
    secondHalfAvgSec,
    paceDeltaSec,
    firstHalfCount,
    secondHalfCount,
    advice,
  };
}

export type AnswerSwitchVerdict = "overthinking" | "helpful" | "neutral" | "steady";

export interface AnswerSwitchForensics {
  switchedCount: number;
  totalEdits: number;
  rightToWrong: number;
  wrongToRight: number;
  wrongToWrong: number;
  netPointDelta: number;
  pointUnit: "poin" | "soal";
  switchedIndices: number[];
  verdict: AnswerSwitchVerdict;
  headline: string;
  advice: string;
}

export function computeAnswerSwitchForensics(
  result: QuizResultPayload,
): AnswerSwitchForensics | null {
  const firstAnswers = result.firstAnswers;
  if (!Array.isArray(firstAnswers) || firstAnswers.length !== result.questions.length) {
    return null;
  }

  const hasWeighted = result.questions.some((q) => isWeightedQuestion(q));
  const hasBinary = result.questions.some((q) => !isWeightedQuestion(q));
  const binaryStep = result.officialSummary || (hasWeighted && hasBinary) ? 5 : 1;
  const usesWeightedPoints = Boolean(result.officialSummary) || hasWeighted;
  const pointUnit: "poin" | "soal" = usesWeightedPoints ? "poin" : "soal";

  let switchedCount = 0;
  let totalEdits = 0;
  let rightToWrong = 0;
  let wrongToRight = 0;
  let wrongToWrong = 0;
  let netPointDelta = 0;
  const switchedIndices: number[] = [];

  result.questions.forEach((q, idx) => {
    const first = firstAnswers[idx] ?? null;
    const final = result.userAnswers[idx] ?? null;
    const editCount = Math.max(0, Number(result.answerSwitchCounts?.[idx]) || 0);
    totalEdits += editCount;

    if (!first || !final || first === final) return;

    switchedCount += 1;
    switchedIndices.push(idx);

    const firstGrade = gradeQuestionAnswer(q, first);
    const finalGrade = gradeQuestionAnswer(q, final);

    if (firstGrade.isWeighted) {
      const delta = finalGrade.earnedPoints - firstGrade.earnedPoints;
      netPointDelta += delta;
      if (delta < 0) rightToWrong += 1;
      else if (delta > 0) wrongToRight += 1;
      else wrongToWrong += 1;
    } else {
      const step = binaryStep;
      if (firstGrade.isCorrect && !finalGrade.isCorrect) {
        rightToWrong += 1;
        netPointDelta -= step;
      } else if (!firstGrade.isCorrect && finalGrade.isCorrect) {
        wrongToRight += 1;
        netPointDelta += step;
      } else {
        wrongToWrong += 1;
      }
    }
  });

  if (switchedCount === 0) {
    return {
      switchedCount: 0,
      totalEdits,
      rightToWrong: 0,
      wrongToRight: 0,
      wrongToWrong: 0,
      netPointDelta: 0,
      pointUnit,
      switchedIndices: [],
      verdict: "steady",
      headline: "Insting Stabil (0 Ganti Jawaban)",
      advice: "Kamu mempertahankan pilihan pertama di seluruh soal tanpa ragu berlebihan.",
    };
  }

  const deltaSigned = `${netPointDelta > 0 ? "+" : ""}${netPointDelta} ${pointUnit}`;

  if (netPointDelta < 0 || (netPointDelta === 0 && rightToWrong > wrongToRight)) {
    return {
      switchedCount,
      totalEdits,
      rightToWrong,
      wrongToRight,
      wrongToWrong,
      netPointDelta,
      pointUnit,
      switchedIndices,
      verdict: "overthinking",
      headline: `Overthinking di ${switchedCount} Soal (${deltaSigned})`,
      advice: `${rightToWrong} jawaban tepat justru berubah menjadi keliru, sedangkan ${wrongToRight} revisi tepat. Pertahankan insting awal kecuali kamu menemukan bukti hitungan yang pasti.`,
    };
  }

  if (netPointDelta > 0 || wrongToRight > rightToWrong) {
    return {
      switchedCount,
      totalEdits,
      rightToWrong,
      wrongToRight,
      wrongToWrong,
      netPointDelta,
      pointUnit,
      switchedIndices,
      verdict: "helpful",
      headline: `Revisi Efektif di ${switchedCount} Soal (${deltaSigned})`,
      advice: `${wrongToRight} perubahan menyelamatkan jawabanmu dan hanya ${rightToWrong} yang meleset. Kebiasaan cek ulangmu bekerja baik.`,
    };
  }

  return {
    switchedCount,
    totalEdits,
    rightToWrong,
    wrongToRight,
    wrongToWrong,
    netPointDelta,
    pointUnit,
    switchedIndices,
    verdict: "neutral",
    headline: `${switchedCount} Jawaban Diganti (Dampak Imbang)`,
    advice: `${wrongToRight} revisi tepat dan ${rightToWrong} meleset. Fokuskan koreksi hanya pada soal yang kamu tandai ragu.`,
  };
}

export type MistakeAutopsyKind = "rushed" | "time_sink" | "concept_gap" | "unanswered";

export interface MistakeAutopsySummary {
  totalMissed: number;
  rushedCount: number;
  timeSinkCount: number;
  conceptGapCount: number;
  unansweredCount: number;
  repeatedCount: number;
  rushedIndices: number[];
  rushErrorIndices: number[];
  timeSinkIndices: number[];
  conceptGapIndices: number[];
  unansweredIndices: number[];
  topGapTopic: string | null;
  topGapTopicLabel: string | null;
  topGapTopicCount: number;
  primaryCause: MistakeAutopsyKind;
  recommendation: string;
}

function humanizeAutopsyTopic(topicKey: string | null): string | null {
  if (!topicKey) return null;
  const skdLabel = getSkdTopicDisplayLabel(topicKey);
  if (skdLabel !== topicKey) return skdLabel;
  return studyTopicName(topicKey);
}

export function computeMistakeAutopsy(
  result: QuizResultPayload,
  savedQuestionsMap?: Record<string, SavedQuestionEntry>,
): MistakeAutopsySummary | null {
  const durations = Array.isArray(result.questionDurationsSec)
    ? result.questionDurationsSec
    : [];
  const targetSec = Math.max(25, Number(result.targetSecondsPerQuestion) || 60);
  const timeSinkThreshold = Math.round(targetSec * 1.5);

  const rushedIndices: number[] = [];
  const timeSinkIndices: number[] = [];
  const conceptGapIndices: number[] = [];
  const unansweredIndices: number[] = [];
  const topicGapCounts = new Map<string, number>();
  let repeatedCount = 0;

  result.questions.forEach((q, idx) => {
    const ans = result.userAnswers[idx] ?? null;
    const graded = gradeQuestionAnswer(q, ans);
    if (graded.isCorrect) return;

    const priorWrong = savedQuestionsMap?.[q.id]?.wrongCount ?? 0;
    if (priorWrong >= 1) repeatedCount += 1;

    if (!graded.answered) {
      unansweredIndices.push(idx);
      return;
    }

    const sec = Math.max(0, Math.round(Number(durations[idx]) || 0));
    if (sec > 0 && sec < 20) {
      rushedIndices.push(idx);
    } else if (sec > timeSinkThreshold) {
      timeSinkIndices.push(idx);
    } else {
      conceptGapIndices.push(idx);
      const topicKey = (q.type || "Umum").trim();
      topicGapCounts.set(topicKey, (topicGapCounts.get(topicKey) ?? 0) + 1);
    }
  });

  const answeredMissed =
    rushedIndices.length + timeSinkIndices.length + conceptGapIndices.length;
  const totalMissed = answeredMissed + unansweredIndices.length;
  if (totalMissed === 0) return null;

  const topGapEntry = [...topicGapCounts.entries()].sort((a, b) => b[1] - a[1])[0];
  const topGapTopic = topGapEntry?.[0] ?? null;
  const topGapTopicCount = topGapEntry?.[1] ?? 0;
  const topGapTopicLabel = humanizeAutopsyTopic(topGapTopic);

  let primaryCause: MistakeAutopsyKind = "concept_gap";
  if (unansweredIndices.length > 0 && unansweredIndices.length >= answeredMissed) {
    primaryCause = "unanswered";
  } else if (
    rushedIndices.length >= timeSinkIndices.length &&
    rushedIndices.length >= conceptGapIndices.length &&
    rushedIndices.length > 0
  ) {
    primaryCause = "rushed";
  } else if (timeSinkIndices.length >= conceptGapIndices.length && timeSinkIndices.length > 0) {
    primaryCause = "time_sink";
  }

  const recommendation =
    primaryCause === "unanswered"
      ? topGapTopicLabel && conceptGapIndices.length > 0
        ? `Dominan soal kosong (${unansweredIndices.length} soal belum dijawab). Pada ujian CAT tanpa nilai minus, isi seluruh soal sebelum waktu habis; untuk soal keliru, tinjau ${topGapTopicLabel} (${topGapTopicCount} soal).`
        : `Dominan soal kosong (${unansweredIndices.length} soal belum dijawab). Pada ujian CAT tanpa nilai minus, pastikan seluruh soal (terutama TKP) terisi sebelum waktu berakhir.`
      : primaryCause === "rushed"
        ? `Dominan tergesa-gesa (${rushedIndices.length} soal keliru dijawab < 20 dtk). Baca ulang kata kunci pengecoh (kecuali/bukan/paling tepat) sebelum klik.`
        : primaryCause === "time_sink"
          ? `Dominan jebakan waktu (${timeSinkIndices.length} soal melewati ${timeSinkThreshold} dtk tetap meleset). Terapkan aturan skip 45 detik lalu kembali di akhir.`
          : topGapTopicLabel
            ? `Dominan gap konsep (${conceptGapIndices.length} soal keliru, terbanyak pada ${topGapTopicLabel}: ${topGapTopicCount} soal). Ulang pembahasan dan pahami pola dasarnya lewat Bank Evaluasi SRS.`
            : `Fokus perkuat konsep pada ${conceptGapIndices.length} soal yang meleset lewat Bank Evaluasi SRS.`;

  return {
    totalMissed,
    rushedCount: rushedIndices.length,
    timeSinkCount: timeSinkIndices.length,
    conceptGapCount: conceptGapIndices.length,
    unansweredCount: unansweredIndices.length,
    repeatedCount,
    rushedIndices,
    rushErrorIndices: rushedIndices,
    timeSinkIndices,
    conceptGapIndices,
    unansweredIndices,
    topGapTopic,
    topGapTopicLabel,
    topGapTopicCount,
    primaryCause,
    recommendation,
  };
}

export interface SkdQuotaThresholds {
  twk: number;
  tiu: number;
  tkp: number;
  total: number;
}

export interface SkdTryoutTrendPoint {
  id: string;
  index: number;
  label: string;
  dateISO: string;
  dateLabel: string;
  title: string;
  twk: number;
  tiu: number;
  tkp: number;
  total: number;
  passed: boolean;
  twkPassed: boolean;
  tiuPassed: boolean;
  tkpPassed: boolean;
  totalPassed: boolean;
  source: "official" | "weekend" | "estimated" | "backfill";
}

export interface SkdTryoutTrendSummary {
  points: SkdTryoutTrendPoint[];
  quotaTrack: CpnsQuotaTrack;
  thresholds: SkdQuotaThresholds;
  latest: SkdTryoutTrendPoint | null;
  bestTotal: number | null;
  avgTotal: number | null;
  deltaTotal: number | null;
  passCount: number;
  passRate: number;
}

export function getSkdQuotaThresholds(quotaTrack: CpnsQuotaTrack = "umum"): SkdQuotaThresholds {
  if (quotaTrack === "cumlaude_diaspora") {
    return { twk: 0, tiu: 85, tkp: 0, total: 311 };
  }
  if (quotaTrack === "disabilitas_papua") {
    return { twk: 0, tiu: 60, tkp: 0, total: 286 };
  }
  if (quotaTrack === "olahragawan") {
    return { twk: 0, tiu: 0, tkp: 0, total: 0 };
  }
  return { twk: 65, tiu: 80, tkp: 166, total: 311 };
}

function clampSkdInt(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.max(min, Math.min(max, Math.round(val)));
}

function parseSkdEpochMs(raw: string | undefined | null): number | null {
  if (!raw || typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const dt = /^\d{4}-\d{2}-\d{2}$/.test(trimmed)
    ? new Date(`${trimmed}T12:00:00`)
    : new Date(trimmed);
  const ms = dt.getTime();
  return Number.isNaN(ms) ? null : ms;
}

export function buildSkdTryoutTrend(params: {
  skdHistory?: SkdTryoutHistoryEntry[];
  topicSessions?: TopicSession[];
  attempts?: AttemptRecord[];
  quotaTrack?: CpnsQuotaTrack;
  maxPoints?: number;
}): SkdTryoutTrendSummary {
  const quotaTrack = params.quotaTrack ?? "umum";
  const maxPoints = Math.max(1, params.maxPoints ?? 12);
  const thresholds = getSkdQuotaThresholds(quotaTrack);

  interface RawSkdEntry {
    id: string;
    epochMs: number;
    dateISO: string;
    dayISO: string;
    title: string;
    twk: number;
    tiu: number;
    tkp: number;
    total: number;
    source: SkdTryoutTrendPoint["source"];
  }

  const rawEntries: RawSkdEntry[] = [];
  const attemptsById = new Map<string, AttemptRecord>();
  for (const a of params.attempts ?? []) {
    if (a?.id) attemptsById.set(a.id, a);
  }

  const hasCloseMatch = (id: string, epochMs: number, dayISO: string, total: number): boolean =>
    rawEntries.some(
      (item) =>
        item.id === id ||
        Math.abs(item.epochMs - epochMs) <= 120_000 ||
        (item.dayISO === dayISO && Math.abs(item.total - total) <= 2),
    );

  for (const entry of params.skdHistory ?? []) {
    if (!entry || typeof entry.id !== "string") continue;
    const epochMs = parseSkdEpochMs(entry.dateISO) ?? parseSkdEpochMs(entry.updatedAt);
    if (epochMs === null) continue;
    const dt = new Date(epochMs);
    const twk = clampSkdInt(entry.twk, 0, 150);
    const tiu = clampSkdInt(entry.tiu, 0, 175);
    const tkp = clampSkdInt(entry.tkp, 0, 225);
    const total = clampSkdInt(twk + tiu + tkp, 0, 550);
    const dayISO = toLocalISO(dt);
    if (hasCloseMatch(entry.id, epochMs, dayISO, total)) continue;
    rawEntries.push({
      id: entry.id,
      epochMs,
      dateISO: entry.dateISO,
      dayISO,
      title: entry.title || "Tryout SKD CPNS",
      twk,
      tiu,
      tkp,
      total,
      source: entry.source ?? "official",
    });
  }

  for (const session of params.topicSessions ?? []) {
    if (!session || typeof session.id !== "string") continue;
    const linkedAttempt = attemptsById.get(session.id);
    const epochMs = parseSkdEpochMs(linkedAttempt?.created_at) ?? parseSkdEpochMs(session.date);
    if (epochMs === null) continue;

    let twkPts = 0;
    let twkMax = 0;
    let tiuPts = 0;
    let tiuMax = 0;
    let tkpPts = 0;
    let tkpMax = 0;
    let totalQuestions = 0;

    for (const topic of session.topics ?? []) {
      const subtest = getSkdSubtestKey(topic.type);
      if (!subtest) continue;
      const tot = Math.max(0, Number(topic.total) || 0);
      if (tot <= 0) continue;
      totalQuestions += tot;
      const cor = Math.max(0, Math.min(tot, Number(topic.correct) || 0));
      const pts =
        typeof topic.earnedPoints === "number" && Number.isFinite(topic.earnedPoints)
          ? Math.max(0, topic.earnedPoints)
          : cor * 5;
      const max =
        typeof topic.maxPoints === "number" &&
        Number.isFinite(topic.maxPoints) &&
        topic.maxPoints > 0
          ? topic.maxPoints
          : tot * 5;

      if (subtest === "TWK") {
        twkPts += pts;
        twkMax += max;
      } else if (subtest === "TIU") {
        tiuPts += pts;
        tiuMax += max;
      } else {
        tkpPts += pts;
        tkpMax += max;
      }
    }

    const presentSubtests =
      (twkMax > 0 ? 1 : 0) + (tiuMax > 0 ? 1 : 0) + (tkpMax > 0 ? 1 : 0);
    const isFullOfficialScale = twkMax >= 140 && tiuMax >= 165 && tkpMax >= 205;
    const isTryoutTitle = /tryout|skd|simulasi/i.test(linkedAttempt?.subject_category || "");
    if (presentSubtests < 2) continue;
    if (!isFullOfficialScale && totalQuestions < 40 && !isTryoutTitle) continue;
    if (/kedinasan/i.test(linkedAttempt?.subject_category || "")) continue;

    const ratios: number[] = [];
    if (twkMax > 0) ratios.push(twkPts / twkMax);
    if (tiuMax > 0) ratios.push(tiuPts / tiuMax);
    if (tkpMax > 0) ratios.push(tkpPts / tkpMax);
    const avgRatio = ratios.reduce((s, v) => s + v, 0) / Math.max(1, ratios.length);

    const twk =
      twkMax >= 140
        ? clampSkdInt(twkPts, 0, 150)
        : twkMax > 0
          ? clampSkdInt((twkPts / twkMax) * 150, 0, 150)
          : clampSkdInt(avgRatio * 150, 0, 150);
    const tiu =
      tiuMax >= 165
        ? clampSkdInt(tiuPts, 0, 175)
        : tiuMax > 0
          ? clampSkdInt((tiuPts / tiuMax) * 175, 0, 175)
          : clampSkdInt(avgRatio * 175, 0, 175);
    const tkp =
      tkpMax >= 205
        ? clampSkdInt(tkpPts, 0, 225)
        : tkpMax > 0
          ? clampSkdInt((tkpPts / tkpMax) * 225, 0, 225)
          : clampSkdInt(avgRatio * 225, 0, 225);

    const total = clampSkdInt(twk + tiu + tkp, 0, 550);
    const dt = new Date(epochMs);
    const dayISO = toLocalISO(dt);
    if (hasCloseMatch(session.id, epochMs, dayISO, total)) continue;

    rawEntries.push({
      id: session.id,
      epochMs,
      dateISO: linkedAttempt?.created_at || session.date,
      dayISO,
      title: linkedAttempt?.subject_category || "Simulasi SKD CPNS",
      twk,
      tiu,
      tkp,
      total,
      source: "backfill",
    });
  }

  for (const a of params.attempts ?? []) {
    if (!a || typeof a.id !== "string") continue;
    if (a.attempt_type !== "assessment" || (Number(a.total_questions) || 0) < 60) continue;
    const title = a.subject_category || "";
    if (!/(cpns|skd|twk|tiu|tkp)/i.test(title) || /kedinasan/i.test(title)) continue;
    const epochMs = parseSkdEpochMs(a.created_at);
    if (epochMs === null) continue;
    const dt = new Date(epochMs);
    const dayISO = toLocalISO(dt);
    const pct = Math.max(0, Math.min(100, Number(a.score) || 0));
    const total = clampSkdInt(Math.round((pct / 100) * 550), 0, 550);
    if (hasCloseMatch(a.id, epochMs, dayISO, total)) continue;
    const twk = clampSkdInt(Math.round(total * (150 / 550)), 0, 150);
    const tiu = clampSkdInt(Math.round(total * (175 / 550)), 0, 175);
    const tkp = clampSkdInt(total - twk - tiu, 0, 225);
    rawEntries.push({
      id: a.id,
      epochMs,
      dateISO: a.created_at,
      dayISO,
      title: title || "Simulasi SKD CPNS",
      twk,
      tiu,
      tkp,
      total,
      source: "estimated",
    });
  }

  const ordered = rawEntries
    .sort((a, b) => a.epochMs - b.epochMs)
    .slice(-maxPoints);

  const points: SkdTryoutTrendPoint[] = ordered.map((item, idx) => {
    const dt = new Date(item.epochMs);
    const twkPassed = thresholds.twk <= 0 || item.twk >= thresholds.twk;
    const tiuPassed = thresholds.tiu <= 0 || item.tiu >= thresholds.tiu;
    const tkpPassed = thresholds.tkp <= 0 || item.tkp >= thresholds.tkp;
    const totalPassed = thresholds.total <= 0 || item.total >= thresholds.total;
    return {
      id: item.id,
      index: idx + 1,
      label: `TO ${idx + 1}`,
      dateISO: item.dateISO,
      dateLabel: shortDateFormatter.format(dt),
      title: item.title,
      twk: item.twk,
      tiu: item.tiu,
      tkp: item.tkp,
      total: item.total,
      passed: twkPassed && tiuPassed && tkpPassed && totalPassed,
      twkPassed,
      tiuPassed,
      tkpPassed,
      totalPassed,
      source: item.source,
    };
  });

  const latest = points.length > 0 ? points[points.length - 1] : null;
  const bestTotal =
    points.length > 0 ? Math.max(...points.map((pt) => pt.total)) : null;
  const avgTotal =
    points.length > 0
      ? Math.round(points.reduce((sum, pt) => sum + pt.total, 0) / points.length)
      : null;
  const deltaTotal =
    points.length >= 2
      ? points[points.length - 1].total - points[points.length - 2].total
      : null;
  const passCount = points.filter((pt) => pt.passed).length;
  const passRate =
    points.length > 0 ? Math.round((passCount / points.length) * 100) : 0;

  return {
    points,
    quotaTrack,
    thresholds,
    latest,
    bestTotal,
    avgTotal,
    deltaTotal,
    passCount,
    passRate,
  };
}
