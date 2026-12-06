import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowLeftRight,
  Award,
  Bookmark,
  BookOpen,
  Building2,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  Flag,
  GraduationCap,
  Pencil,
  RotateCcw,
  Share2,
  ShieldAlert,
  Smartphone,
  Timer,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useTheme } from "../../contexts/ThemeContext";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { gradeQuestionAnswer, isWeightedQuestion } from "../../lib/examTaxonomy";
import { parseQuestionStem } from "../../lib/questionVisualParser";
import { trackFunnelEvent } from "../../lib/funnelAnalytics";
import {
  deriveTryoutRankingTarget,
  fetchInstansiRanking,
  formatColdStartInstansiCta,
  submitTryoutPackageScore,
  type InstansiRankingResult,
} from "../../lib/growthFrameworkService";
import { MAX_QUESTION_NOTE_LENGTH } from "../../lib/mistakeBankService";
import { getSkdTopicDisplayLabel } from "../../lib/quizGrading";
import {
  computeAnswerSwitchForensics,
  computeForensicTimeSink,
  computeMistakeAutopsy,
  computeSessionStamina,
} from "../../lib/statsAnalytics";
import { buildChallengeUrl, evaluateChallengeOutcome } from "../../lib/challengeLink";
import { findRecommendedModulesForTopic } from "../../lib/moduleRemediation";
import { optionLabel } from "../../lib/questionOptions";
import {
  formatShareCardDate,
  formatShareCardDuration,
  shareScoreCardPng,
  type ScoreCardSubtestItem,
} from "../../lib/scoreCardExport";
import { KARIRFY_ANDROID_APK_URL, KARIRFY_APP_STORE_URL } from "../../lib/supabase";
import {
  formatWeekendPercentile,
  getWeekendPercentile,
  getWeekendReview,
  rankedSelections,
  saveWeekendAnswers,
} from "../../lib/weekendTryoutService";
import { SpatialPopupSheet } from "../layout/SpatialPopupSheet";
import { QuestionDiscussion } from "./QuestionDiscussion";
import { QuestionReportModal } from "./QuestionReportModal";
import { QuestionStructuredStem } from "./QuestionStructuredStem";
import { QuestionVisual } from "./QuestionVisual";
import { RichMathText } from "./RichMathText";
import { cn, formatDurationSeconds } from "../../lib/utils";
import type { QuestionItem, WeekendPercentile } from "../../types";

function formatOptionLetter(q: QuestionItem, answerId: string): string {
  const idx = q.options.findIndex((opt) => opt.id === answerId);
  return idx >= 0 ? optionLabel(idx) : answerId.toUpperCase();
}

function normalizeChallengeTopic(rawTopic: string): string {
  const trimmed = rawTopic.trim();
  if (/^digit\s*symbol$/i.test(trimmed)) return "Attention to Detail";
  return trimmed;
}

function deriveShareCardExamTag(
  examLabel: string | undefined,
  quizName: string,
  source: "exercise" | "assessment",
): string {
  const text = `${examLabel ?? ""} ${quizName}`.toLowerCase();
  if (text.includes("kedinasan")) return "SKD KEDINASAN";
  if (text.includes("skd") || text.includes("cpns") || text.includes("seleksi kompetensi dasar")) {
    return "SKD CPNS";
  }
  if (text.includes("bumn")) {
    return text.includes("tahap 2") || text.includes("learning agility")
      ? "BUMN TAHAP 2"
      : "BUMN TKD";
  }
  if (text.includes("pcpm") || text.includes("bank indonesia")) return "PCPM BI";
  if (text.includes("lpdp") || text.includes("tbs")) return "LPDP TBS";
  if (text.includes("pppk")) return "PPPK CAT";
  if (text.includes("toefl") || text.includes("ielts") || text.includes("english") || text.includes("inggris")) {
    return "ENGLISH";
  }
  return source === "assessment" ? "SIMULASI CAT" : "LATIHAN HOTS";
}

function deriveShareCardSubtitle(
  examTag: string,
  examLabel: string | undefined,
  source: "exercise" | "assessment",
  quotaTrack?: string,
): string {
  if (examTag === "SKD CPNS") {
    if (quotaTrack === "cumlaude_diaspora") return "Seleksi Kompetensi Dasar · Cum Laude";
    if (quotaTrack === "disabilitas_papua") return "Seleksi Kompetensi Dasar · Disabilitas/Papua";
    if (quotaTrack === "olahragawan") return "Seleksi Kompetensi Dasar · Olahragawan (Kemenpora)";
    return "Seleksi Kompetensi Dasar";
  }
  if (examTag === "SKD KEDINASAN") return "Seleksi Kompetensi Dasar Kedinasan";
  if (examTag === "BUMN TKD") return "Rekrutmen Bersama BUMN";
  if (examTag === "BUMN TAHAP 2") return "Bahasa Inggris & Learning Agility";
  if (examTag === "PCPM BI") return "Seleksi PCPM Bank Indonesia";
  if (examTag === "LPDP TBS") return "Tes Bakat Skolastik LPDP";
  if (examTag === "PPPK CAT") return "Simulasi Seleksi PPPK";
  if (examLabel?.trim()) return examLabel.trim();
  return source === "assessment" ? "Simulasi Evaluasi Terukur" : "Latihan Soal Terarah";
}

const COMPACT_SUBTEST_LABELS: Record<string, string> = {
  "penalaran verbal": "Verbal",
  "penalaran kuantitatif": "Kuantitatif",
  "pemecahan masalah": "Masalah",
  "akhlak core values": "AKHLAK",
  "wawasan kebangsaan": "Wawasan",
  "wawasan bisnis & ekonomi": "Ekonomi",
  "tkd kognitif": "TKD",
  "tes potensi dasar": "TPD",
  "kebanksentralan & ekonomi": "BI & Ekon",
  "bahasa inggris": "Inggris",
  "learning agility": "Agility",
};

function compactSubtestLabel(label: string): string {
  const key = label.trim().toLowerCase();
  return COMPACT_SUBTEST_LABELS[key] ?? label.trim();
}

const MAX_CHALLENGE_EXERCISE_QUESTIONS = 20;

type ReviewFilter =
  | "all"
  | "wrong"
  | "switched"
  | "rushed"
  | "time_sink"
  | "concept_gap"
  | "flagged"
  | "slow"
  | "empty"
  | "correct";

interface WebQuizResultsProps {
  onOpenCpnsCalculator?: (scores: { twk: number; tiu: number; tkp: number }) => void;
  onOpenArtifact?: (artifactId?: string | number) => void;
  onOpenModule?: (moduleId: string) => void;
}

export const WebQuizResults: React.FC<WebQuizResultsProps> = ({
  onOpenCpnsCalculator,
  onOpenArtifact,
  onOpenModule,
}) => {
  const { user, profile } = useAuth();
  const { theme } = useTheme();
  const {
    lastQuizResult,
    quotaStatus,
    openQuizResult,
    closeQuizSession,
    discardSavedQuizDraft,
    startQuizSession,
    savedQuestionsMap,
    toggleBookmark,
    updateQuestionNote,
  } = useKarirfyData();
  const [expandedIdx, setExpandedIdx] = useState<number | null>(0);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>("all");
  const [exporting, setExporting] = useState(false);
  const [challengeCopied, setChallengeCopied] = useState(false);
  const [actionNotice, setActionNotice] = useState<{ tone: "info" | "error"; text: string } | null>(
    null,
  );
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [reportingQuestion, setReportingQuestion] = useState<QuestionItem | null>(null);
  const [weekendPercentile, setWeekendPercentile] = useState<WeekendPercentile | null>(null);
  const [weekendActionBusy, setWeekendActionBusy] = useState(false);
  const [weekendNotice, setWeekendNotice] = useState<string | null>(null);
  const [instansiRanking, setInstansiRanking] = useState<InstansiRankingResult | null>(null);
  const [loadingInstansiRanking, setLoadingInstansiRanking] = useState(false);
  const reviewSectionRef = useRef<HTMLDivElement | null>(null);
  const noticeTimerRef = useRef<number | null>(null);

  const showActionNotice = (tone: "info" | "error", text: string) => {
    setActionNotice({ tone, text });
    if (noticeTimerRef.current !== null) {
      window.clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = window.setTimeout(() => {
      setActionNotice(null);
      noticeTimerRef.current = null;
    }, 3600);
  };

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!lastQuizResult?.weekendEventId || !user) {
      setWeekendPercentile(null);
      return;
    }
    let active = true;
    void getWeekendPercentile(lastQuizResult.weekendEventId).then((res) => {
      if (active) setWeekendPercentile(res);
    });
    return () => {
      active = false;
    };
  }, [lastQuizResult?.weekendEventId, user]);

  const rankingTarget = useMemo(
    () => (lastQuizResult ? deriveTryoutRankingTarget(lastQuizResult, profile.careerGoal) : null),
    [lastQuizResult, profile.careerGoal],
  );

  useEffect(() => {
    if (!lastQuizResult || !rankingTarget || !user?.id) {
      setInstansiRanking(null);
      return;
    }
    let active = true;
    setLoadingInstansiRanking(true);
    const officialPoints = lastQuizResult.officialSummary?.totalPoints ?? null;
    const passedPg =
      typeof lastQuizResult.officialSummary?.passed === "boolean"
        ? lastQuizResult.officialSummary.passed
        : null;
    void submitTryoutPackageScore({
      userId: user.id,
      track: rankingTarget.track,
      packageKey: rankingTarget.packageKey,
      targetInstansi: profile.target_instansi ?? null,
      targetFormasi: profile.target_formasi ?? null,
      score: lastQuizResult.score,
      officialPoints,
      passedPg,
    })
      .then(() =>
        fetchInstansiRanking(
          rankingTarget.track,
          rankingTarget.packageKey,
          profile.target_instansi ?? null,
          profile.target_formasi ?? null,
        ),
      )
      .then((res) => {
        if (active) setInstansiRanking(res);
      })
      .finally(() => {
        if (active) setLoadingInstansiRanking(false);
      });
    return () => {
      active = false;
    };
  }, [
    lastQuizResult,
    rankingTarget,
    user?.id,
    profile.target_instansi,
    profile.target_formasi,
  ]);

  const reviewEntries = useMemo(() => {
    if (!lastQuizResult) return [];
    const targetSec = lastQuizResult.targetSecondsPerQuestion || 60;
    return lastQuizResult.questions.map((q, idx) => {
      const userAns = lastQuizResult.userAnswers[idx] ?? null;
      const graded = gradeQuestionAnswer(q, userAns);
      const hasScores = graded.isWeighted;
      const earnedPoints = hasScores ? graded.earnedPoints : null;
      const maxOptionPoints = hasScores ? graded.maxPoints : null;
      const isCorrect = graded.isCorrect;
      const isMastered = graded.isMastered;
      const isEmpty = !graded.answered;
      const isWrong = Boolean(graded.answered && !isCorrect);
      const isFlagged = lastQuizResult.flaggedIndices.includes(idx);
      const rawDur = Array.isArray(lastQuizResult.questionDurationsSec)
        ? Number(lastQuizResult.questionDurationsSec[idx])
        : NaN;
      const durationSec = Number.isFinite(rawDur) && rawDur > 0 ? Math.round(rawDur) : null;
      const isSlow = durationSec !== null && durationSec > targetSec;
      const firstAns = Array.isArray(lastQuizResult.firstAnswers)
        ? lastQuizResult.firstAnswers[idx] ?? null
        : null;
      const isSwitched = Boolean(firstAns && userAns && firstAns !== userAns);
      const isRushed = Boolean(!isCorrect && graded.answered && durationSec !== null && durationSec < 20);
      return {
        q,
        idx,
        userAns,
        firstAns,
        hasScores,
        earnedPoints,
        maxOptionPoints,
        isCorrect,
        isMastered,
        isEmpty,
        isWrong,
        isFlagged,
        durationSec,
        isSlow,
        isSwitched,
        isRushed,
      };
    });
  }, [lastQuizResult]);

  useEffect(() => {
    if (!lastQuizResult) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (reportingQuestion) return;
        if (editingNoteId) {
          e.preventDefault();
          setEditingNoteId(null);
          return;
        }
        closeQuizSession();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lastQuizResult, reportingQuestion, editingNoteId, closeQuizSession]);

  if (!lastQuizResult) return null;

  const isWeekendPendingReceipt = Boolean(
    lastQuizResult.weekendEventId && lastQuizResult.isWeekendPending,
  );

  const handleRetryWeekendSubmit = async () => {
    if (!lastQuizResult.weekendEventId || weekendActionBusy) return;
    setWeekendActionBusy(true);
    setWeekendNotice(null);
    try {
      const status = await saveWeekendAnswers(
        lastQuizResult.weekendEventId,
        rankedSelections(lastQuizResult.questions, lastQuizResult.userAnswers),
        true,
      );
      if (status === "submitted") {
        discardSavedQuizDraft();
      }
      openQuizResult({
        ...lastQuizResult,
        weekendSubmissionStatus: status,
      });
      setWeekendNotice(
        status === "submitted"
          ? "Jawaban Tryout Akhir Pekan berhasil terkirim ke server."
          : status === "unavailable"
            ? "Pengiriman tidak diterima server (batas waktu habis atau sesi sudah ditutup)."
            : "Pengiriman belum berhasil. Periksa koneksi lalu coba kirim ulang.",
      );
    } finally {
      setWeekendActionBusy(false);
    }
  };

  const handleOpenWeekendReview = async () => {
    if (!lastQuizResult.weekendEventId || weekendActionBusy) return;
    setWeekendActionBusy(true);
    setWeekendNotice(null);
    try {
      const review = await getWeekendReview(lastQuizResult.weekendEventId);
      if (review) {
        openQuizResult(review);
      } else {
        setWeekendNotice("Pembahasan belum dibuka oleh server. Coba lagi setelah Senin pukul 00.00 WIB.");
      }
    } finally {
      setWeekendActionBusy(false);
    }
  };

  if (isWeekendPendingReceipt) {
    const answeredCount = lastQuizResult.userAnswers.filter(Boolean).length;
    const isSubmitted = lastQuizResult.weekendSubmissionStatus === "submitted";
    const needsRetry = lastQuizResult.weekendSubmissionStatus === "retry";
    const isUnavailable = lastQuizResult.weekendSubmissionStatus === "unavailable";
    return (
      <SpatialPopupSheet
        ariaLabel={`Tanda Terima ${lastQuizResult.quizName}`}
        header={
          <>
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={closeQuizSession}
                aria-label="Kembali"
                title="Kembali"
                className="spatial-popup-btn px-3 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Kembali</span>
              </button>
              <h2 className="text-sm sm:text-[15px] font-bold text-[var(--text-primary)] truncate">
                Tanda Terima · {lastQuizResult.quizName}
              </h2>
            </div>
            <button
              type="button"
              onClick={closeQuizSession}
              aria-label="Tutup tanda terima"
              title="Tutup tanda terima"
              className="spatial-popup-btn w-8 h-8 rounded-full flex items-center justify-center shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </>
        }
      >
        <div className="flex-1 min-h-0 slab-scroll scroll-gpu-layer p-5 sm:p-7 lg:p-8">
          <div className="max-w-3xl mx-auto space-y-5">
            <div className={cn(needsRetry || isUnavailable ? "c-red" : "c-navy", "p-6 space-y-4")}>
              <div
                className={cn(
                  "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                  isUnavailable ? "bg-amber-400/25 text-amber-100" : "bg-white/15",
                )}
              >
                {needsRetry || isUnavailable ? (
                  <ShieldAlert className="w-3 h-3" />
                ) : (
                  <Award className="w-3 h-3" />
                )}
                <span>
                  {isSubmitted
                    ? "Jawaban Tercatat di Server"
                    : needsRetry
                      ? "Menunggu Pengiriman Ulang"
                      : isUnavailable
                        ? "Pengiriman Tidak Diterima Server"
                        : "Sesi Selesai"}
                </span>
              </div>
              <h1 className="text-xl font-bold">{lastQuizResult.quizName}</h1>
              <p className="text-xs text-white/85 leading-relaxed">
                {isSubmitted
                  ? "Jawaban Anda sudah dikunci untuk penilaian serentak. Kunci jawaban, nilai akhir, persentil peserta, dan pembahasan lengkap dibuka pada Senin pukul 00.00 WIB."
                  : needsRetry
                    ? "Koneksi sempat terputus saat mengirim jawaban. Draf jawaban Anda masih disimpan aman di perangkat ini; klik Kirim Ulang saat koneksi stabil."
                    : isUnavailable
                      ? "Peringatan: server menolak atau tidak menerima pengiriman jawaban Anda (batas waktu tryout mungkin telah lewat, akses akun tidak valid, atau sesi telah ditutup). Jawaban sesi ini tidak tercatat untuk penilaian serentak."
                      : "Sesi Tryout Akhir Pekan Anda telah dicatat. Hasil dan pembahasan tersedia setelah jadwal pengumuman dibuka."}
              </p>

              <div className="grid grid-cols-3 gap-2.5 pt-1">
                <div className="rounded-2xl bg-black/25 border border-white/15 p-3">
                  <div className="text-[10px] text-white/70 uppercase font-bold">Terjawab</div>
                  <div className="text-lg font-bold amount mt-0.5">
                    {answeredCount}/{lastQuizResult.questions.length}
                  </div>
                </div>
                <div className="rounded-2xl bg-black/25 border border-white/15 p-3">
                  <div className="text-[10px] text-white/70 uppercase font-bold">Kosong</div>
                  <div className="text-lg font-bold amount mt-0.5">
                    {lastQuizResult.unanswered}
                  </div>
                </div>
                <div className="rounded-2xl bg-black/25 border border-white/15 p-3">
                  <div className="text-[10px] text-white/70 uppercase font-bold">Durasi</div>
                  <div className="text-lg font-bold amount mt-0.5">
                    {formatDurationSeconds(lastQuizResult.timeTaken)}
                  </div>
                </div>
              </div>
            </div>

            {weekendPercentile && (
              <div className="apple-card p-5 space-y-2">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Status Pengumuman · Jalur {lastQuizResult.weekendTrack || "Umum"}
                </div>
                <p className="text-xs font-semibold text-[var(--text-primary)]">
                  {formatWeekendPercentile(
                    weekendPercentile,
                    lastQuizResult.weekendTrack || "CPNS",
                  )}
                </p>
              </div>
            )}

            {weekendNotice && (
              <div className="apple-sub-box px-4 py-3 text-xs text-[var(--text-secondary)]">
                {weekendNotice}
              </div>
            )}

            <div className="flex items-center justify-end gap-2 flex-nowrap">
              {needsRetry && (
                <button
                  type="button"
                  disabled={weekendActionBusy}
                  onClick={() => void handleRetryWeekendSubmit()}
                  className="px-4 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 disabled:opacity-50"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{weekendActionBusy ? "Mengirim..." : "Kirim Ulang"}</span>
                </button>
              )}

              {weekendPercentile?.results_published && (
                <button
                  type="button"
                  disabled={weekendActionBusy}
                  onClick={() => void handleOpenWeekendReview()}
                  className="px-4 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 disabled:opacity-50"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{weekendActionBusy ? "Memuat..." : "Buka Hasil"}</span>
                </button>
              )}

              <button
                type="button"
                onClick={closeQuizSession}
                className="inner-pseudo-glass px-3.5 py-1.5 rounded-full text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap shrink-0"
              >
                Kembali
              </button>
            </div>
          </div>
        </div>
      </SpatialPopupSheet>
    );
  }

  const stamina = computeSessionStamina(lastQuizResult);
  const switchForensics = computeAnswerSwitchForensics(lastQuizResult);
  const autopsy = computeMistakeAutopsy(lastQuizResult, savedQuestionsMap);
  const challengeOutcome = lastQuizResult.challengeMeta
    ? evaluateChallengeOutcome(lastQuizResult.score, lastQuizResult.challengeMeta)
    : null;

  const wrongCount = reviewEntries.filter((e) => e.isWrong).length;
  const emptyCount = reviewEntries.filter((e) => e.isEmpty).length;
  const correctCount = reviewEntries.filter((e) => e.isCorrect).length;
  const slowCount = reviewEntries.filter((e) => e.isSlow).length;
  const switchedCount = reviewEntries.filter((e) => e.isSwitched).length;
  const rushedCount = reviewEntries.filter((e) => e.isRushed).length;

  const wrongOrEmptyQuestions = reviewEntries
    .filter((entry) => entry.isWrong || entry.isEmpty || !entry.isMastered)
    .map((entry) => entry.q);

  const rushedIndexSet = new Set(autopsy?.rushedIndices ?? []);
  const timeSinkIndexSet = new Set(autopsy?.timeSinkIndices ?? []);
  const conceptGapIndexSet = new Set(autopsy?.conceptGapIndices ?? []);

  const jumpToReviewFilter = (filter: ReviewFilter, firstIdx: number | null) => {
    setReviewFilter(filter);
    setExpandedIdx(firstIdx);
    window.requestAnimationFrame(() => {
      reviewSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const weakestCategory =
    lastQuizResult.categoryBreakdown.length > 0
      ? [...lastQuizResult.categoryBreakdown].sort(
          (a, b) => a.percentage - b.percentage || b.total - a.total,
        )[0]
      : null;

  const recommendedModules = (() => {
    const wrongPromptText = wrongOrEmptyQuestions
      .slice(0, 6)
      .map((q) => [q.category, q.question].filter(Boolean).join(" "))
      .join(" ");
    const samplePromptText =
      wrongPromptText ||
      lastQuizResult.questions
        .slice(0, 4)
        .map((q) => [q.category, q.question].filter(Boolean).join(" "))
        .join(" ");

    const merged = new Map<
      string,
      ReturnType<typeof findRecommendedModulesForTopic>[number]
    >();

    if (weakestCategory) {
      const weakestWrongPrompt = wrongOrEmptyQuestions
        .filter((q) => q.type === weakestCategory.type)
        .slice(0, 6)
        .map((q) => [q.category, q.question].filter(Boolean).join(" "))
        .join(" ");
      for (const mod of findRecommendedModulesForTopic(
        weakestCategory.type,
        weakestWrongPrompt || samplePromptText,
        2,
      )) {
        merged.set(mod.id, mod);
      }
    }

    if (merged.size < 2) {
      for (const mod of findRecommendedModulesForTopic(
        lastQuizResult.focusTopic || lastQuizResult.quizName,
        samplePromptText,
        2,
      )) {
        if (!merged.has(mod.id)) {
          merged.set(mod.id, mod);
        }
        if (merged.size >= 2) break;
      }
    }

    return Array.from(merged.values()).slice(0, 2);
  })();

  const filteredEntries = reviewEntries.filter((entry) => {
    if (reviewFilter === "wrong") return entry.isWrong;
    if (reviewFilter === "switched") return entry.isSwitched;
    if (reviewFilter === "rushed") {
      return autopsy ? rushedIndexSet.has(entry.idx) : entry.isRushed;
    }
    if (reviewFilter === "time_sink") return timeSinkIndexSet.has(entry.idx);
    if (reviewFilter === "concept_gap") return conceptGapIndexSet.has(entry.idx);
    if (reviewFilter === "flagged") return entry.isFlagged;
    if (reviewFilter === "slow") return entry.isSlow;
    if (reviewFilter === "empty") return entry.isEmpty;
    if (reviewFilter === "correct") return entry.isCorrect;
    return true;
  });

  const handleRetryWrongQuestions = () => {
    if (wrongOrEmptyQuestions.length === 0) return;
    const baseQuizName =
      lastQuizResult.quizName.replace(/^(Evaluasi Ulang\s*·\s*)+/i, "").trim() ||
      lastQuizResult.quizName;
    startQuizSession({
      category: baseQuizName,
      title: `Evaluasi Ulang · ${baseQuizName}`,
      totalQuestions: wrongOrEmptyQuestions.length,
      timeLimit: Math.max(5, Math.ceil(wrongOrEmptyQuestions.length * 1.2)),
      source: "exercise",
      customQuestions: wrongOrEmptyQuestions,
      isMistakeDrill: true,
    });
  };

  const forensic = computeForensicTimeSink(lastQuizResult);
  const official = lastQuizResult.officialSummary;
  const passed = official ? official.passed : lastQuizResult.score >= 70;
  const skdCalculatorPayload = (() => {
    if (lastQuizResult.isMistakeDrill) return null;
    const labelLower = `${lastQuizResult.quizName} ${official?.examLabel ?? ""}`.toLowerCase();
    if (labelLower.includes("kedinasan")) return null;
    const subs = official?.subtests;
    if (!subs || subs.length < 3) return null;
    const twk = subs.find((s) => s.label.toUpperCase() === "TWK");
    const tiu = subs.find((s) => s.label.toUpperCase() === "TIU");
    const tkp = subs.find((s) => s.label.toUpperCase() === "TKP");
    if (!twk || !tiu || !tkp) return null;
    if (twk.maxPoints <= 0 || tiu.maxPoints <= 0 || tkp.maxPoints <= 0) return null;
    const isFullScale =
      twk.maxPoints === 150 && tiu.maxPoints === 175 && tkp.maxPoints === 225;
    const scores = isFullScale
      ? { twk: twk.points, tiu: tiu.points, tkp: tkp.points }
      : {
          twk: Math.round((twk.points / twk.maxPoints) * 150),
          tiu: Math.round((tiu.points / tiu.maxPoints) * 175),
          tkp: Math.round((tkp.points / tkp.maxPoints) * 225),
        };
    return { scores, isProjected: !isFullScale };
  })();

  const handleCopyChallenge = async () => {
    const rawTopicTarget =
      lastQuizResult.challengeMeta?.topicType ||
      lastQuizResult.focusTopic ||
      weakestCategory?.type ||
      lastQuizResult.questions[0]?.type ||
      lastQuizResult.quizName;
    const topicTarget = normalizeChallengeTopic(rawTopicTarget);
    const isMultiTopic =
      !lastQuizResult.challengeMeta && lastQuizResult.categoryBreakdown.length > 1;
    const scopedCategory = isMultiTopic
      ? (lastQuizResult.categoryBreakdown.find(
          (c) => c.type.toLowerCase() === rawTopicTarget.toLowerCase(),
        ) ?? weakestCategory)
      : null;

    const rawTotal = Math.max(
      1,
      scopedCategory ? scopedCategory.total : lastQuizResult.questions.length,
    );
    const rawCorrect = scopedCategory ? scopedCategory.correct : lastQuizResult.correctAnswers;
    const maxPlayable = lastQuizResult.challengeMeta?.targetTotal
      ? Math.max(MAX_CHALLENGE_EXERCISE_QUESTIONS, lastQuizResult.challengeMeta.targetTotal)
      : MAX_CHALLENGE_EXERCISE_QUESTIONS;
    const challengeTotal = Math.min(maxPlayable, rawTotal);
    const challengeCorrect =
      rawTotal <= challengeTotal
        ? Math.min(challengeTotal, rawCorrect)
        : Math.min(challengeTotal, Math.round((rawCorrect / rawTotal) * challengeTotal));
    const challengeScorePct = scopedCategory
      ? Math.round(scopedCategory.percentage)
      : lastQuizResult.score;

    const origin =
      typeof window !== "undefined"
        ? window.location.origin
        : "https://karirfy-web.dewantaraproject-id.workers.dev";
    const challengerName =
      profile?.name && !/mode tamu/i.test(profile.name)
        ? profile.name.split(" ")[0]
        : "Peserta Karirfy";
    const challengeUrl = buildChallengeUrl(origin, {
      topic: topicTarget,
      scorePct: challengeScorePct,
      correct: challengeCorrect,
      total: challengeTotal,
      challengerName,
    });
    const subjectLabel = scopedCategory
      ? `topik ${getSkdTopicDisplayLabel(topicTarget)}`
      : lastQuizResult.quizName;
    const blurb = `Saya baru menyelesaikan ${subjectLabel} di Karirfy dengan skor ${challengeScorePct}% (${challengeCorrect}/${challengeTotal} benar). Coba kalahkan skor ini lewat tautan tantangan langsung: ${challengeUrl}`;

    let sharedOrCopied = false;
    let feedbackText = "Tautan tantangan tersalin ke clipboard.";
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(blurb);
        sharedOrCopied = true;
      } catch {
        // Fall through to textarea/share fallback
      }
    }
    if (!sharedOrCopied && typeof document !== "undefined") {
      try {
        const ta = document.createElement("textarea");
        ta.value = blurb;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        sharedOrCopied = document.execCommand("copy");
        ta.remove();
      } catch {
        sharedOrCopied = false;
      }
    }
    if (
      !sharedOrCopied &&
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function"
    ) {
      try {
        await navigator.share({
          title: `Tantangan Karirfy · ${getSkdTopicDisplayLabel(topicTarget)}`,
          text: blurb,
          url: challengeUrl,
        });
        sharedOrCopied = true;
        feedbackText = "Tautan tantangan dibagikan.";
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        sharedOrCopied = false;
      }
    }

    if (sharedOrCopied) {
      setChallengeCopied(true);
      showActionNotice("info", feedbackText);
      window.setTimeout(() => setChallengeCopied(false), 2400);
    } else {
      showActionNotice(
        "error",
        "Gagal menyalin tautan tantangan. Periksa izin clipboard pada browser Anda.",
      );
    }
  };

  const handleDownloadScoreCard = async (format: "portrait" | "story") => {
    setExporting(true);
    setActionNotice(null);
    const rawName = profile?.name?.trim() ?? "";
    const participantName = rawName && !/^mode tamu$/i.test(rawName) ? rawName : "Peserta Karirfy";
    const examTag = deriveShareCardExamTag(
      official?.examLabel,
      lastQuizResult.quizName,
      lastQuizResult.source,
    );
    const subtitle = deriveShareCardSubtitle(
      examTag,
      official?.examLabel,
      lastQuizResult.source,
      lastQuizResult.cpnsQuotaTrack,
    );
    const totalQuestions = Math.max(1, lastQuizResult.questions.length);

    let subtests: ScoreCardSubtestItem[];
    if (official?.subtests?.length) {
      subtests = official.subtests.slice(0, 4).map((s) => ({
        label: compactSubtestLabel(s.label),
        value: `${s.points}/${s.maxPoints}`,
        points: s.points,
        maxPoints: s.maxPoints,
        passingPoints: s.passingPoints > 0 ? s.passingPoints : undefined,
        passed: s.passingPoints > 0 ? s.passed : undefined,
      }));
    } else if (lastQuizResult.categoryBreakdown.length >= 2) {
      subtests = lastQuizResult.categoryBreakdown.slice(0, 4).map((cat) => {
        const display = getSkdTopicDisplayLabel(cat.type);
        const shortName = display.includes("·")
          ? display.split("·").pop()?.trim() || cat.type
          : display;
        const pct = Math.round(cat.percentage);
        return {
          label: compactSubtestLabel(shortName),
          value: `${cat.correct}/${cat.total}`,
          points: cat.correct,
          maxPoints: Math.max(1, cat.total),
          passed: pct >= 70,
          statusText: `${pct}%`,
        };
      });
    } else {
      const maxPts = Math.max(1, lastQuizResult.maxPoints);
      const ptsPct = Math.round((lastQuizResult.rawPoints / maxPts) * 100);
      subtests = [
        {
          label: "Benar",
          value: `${lastQuizResult.correctAnswers}/${totalQuestions}`,
          points: lastQuizResult.correctAnswers,
          maxPoints: totalQuestions,
          passed: lastQuizResult.score >= 70,
          statusText:
            lastQuizResult.incorrectAnswers === 0 && lastQuizResult.unanswered === 0
              ? "Sempurna"
              : `${lastQuizResult.incorrectAnswers} salah`,
        },
        {
          label: "Poin",
          value: `${lastQuizResult.rawPoints}/${maxPts}`,
          points: lastQuizResult.rawPoints,
          maxPoints: maxPts,
          passed: ptsPct >= 70,
          statusText: `${ptsPct}%`,
        },
        {
          label: "Akurasi",
          value: `${lastQuizResult.score}/100`,
          points: lastQuizResult.score,
          maxPoints: 100,
          passed: lastQuizResult.score >= 70,
          statusText: lastQuizResult.score >= 70 ? "Tercapai" : "Evaluasi",
        },
      ];
    }

    try {
      await shareScoreCardPng({
        eyebrow: lastQuizResult.source === "assessment" ? "HASIL TRYOUT" : "HASIL LATIHAN",
        examTag,
        title: lastQuizResult.quizName,
        subtitle,
        scoreLabel: official ? official.examLabel : "Skor Akurasi Akhir",
        scoreValue: official
          ? `${official.totalPoints}`
          : `${lastQuizResult.score}%`,
        scoreSuffix: official ? `/ ${official.maxPoints}` : undefined,
        statusBadge: official
          ? passed
            ? "Lolos PG"
            : "Belum lolos"
          : passed
            ? "Target tercapai"
            : "Perlu latihan",
        highlightTone: passed ? "navy" : "crimson",
        theme,
        participantName,
        dateLabel: formatShareCardDate(),
        durationLabel: formatShareCardDuration(lastQuizResult.timeTaken),
        metrics: official
          ? [
              {
                label: "Skor total",
                value: `${official.totalPoints}`,
                suffix: `/ ${official.maxPoints}`,
              },
            ]
          : [
              {
                label: "Jawaban benar",
                value: `${lastQuizResult.correctAnswers}`,
                suffix: `/ ${totalQuestions}`,
              },
            ],
        subtests,
        format,
        footerNote: "Ringkasan capaian terukur Karirfy",
        filename: `karirfy-${format}-${Date.now()}.png`,
      });
    } catch {
      showActionNotice(
        "error",
        "Gagal mengekspor kartu skor PNG. Coba lagi beberapa saat atau gunakan browser lain.",
      );
    } finally {
      setExporting(false);
    }
  };

  return (
    <SpatialPopupSheet
      ariaLabel={`Hasil ${lastQuizResult.quizName}`}
      header={
        <>
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={closeQuizSession}
              aria-label="Kembali"
              title="Kembali"
              className="spatial-popup-btn px-3 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Kembali</span>
            </button>
            <h2 className="text-sm sm:text-[15px] font-bold text-[var(--text-primary)] truncate">
              Hasil · {lastQuizResult.quizName}
            </h2>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {wrongOrEmptyQuestions.length > 0 && (
              <button
                type="button"
                onClick={handleRetryWrongQuestions}
                aria-label={`Latih ulang ${wrongOrEmptyQuestions.length} soal belum maksimal`}
                title={`Latih Ulang (${wrongOrEmptyQuestions.length})`}
                className="spatial-popup-btn px-3 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden md:inline">
                  Latih Ulang ({wrongOrEmptyQuestions.length})
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => void handleCopyChallenge()}
              aria-label={challengeCopied ? "Tautan tantangan tersalin" : "Salin tautan tantangan"}
              title={challengeCopied ? "Tautan tersalin" : "Salin tautan tantangan"}
              className="spatial-popup-btn px-3 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5"
            >
              {challengeCopied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
              <span className="hidden lg:inline">
                {challengeCopied ? "Tersalin" : "Tantangan"}
              </span>
            </button>

            <button
              type="button"
              disabled={exporting}
              onClick={() => void handleDownloadScoreCard("story")}
              aria-label="Unduh kartu skor Story 9:16"
              title="Unduh Kartu Skor Story 9:16 (PNG)"
              className="spatial-popup-btn px-3 py-1.5 rounded-full text-xs font-semibold hidden sm:inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">{exporting ? "Merender..." : "Story 9:16"}</span>
            </button>

            <button
              type="button"
              disabled={exporting}
              onClick={() => void handleDownloadScoreCard("portrait")}
              aria-label="Unduh Kartu Skor PNG"
              title="Unduh Kartu Skor Portrait (PNG)"
              className="px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 hover:opacity-90"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{exporting ? "Merender..." : "Kartu Skor"}</span>
            </button>

            <button
              type="button"
              onClick={closeQuizSession}
              aria-label="Tutup hasil"
              title="Tutup hasil"
              className="spatial-popup-btn w-8 h-8 rounded-full flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </>
      }
      overlayChildren={
        <QuestionReportModal
          question={reportingQuestion}
          eventId={lastQuizResult.weekendEventId ?? null}
          onClose={() => setReportingQuestion(null)}
        />
      }
    >
      {/* Scrollable Wide Results Content */}
      <div className="flex-1 min-h-0 slab-scroll scroll-gpu-layer p-5 sm:p-7 lg:p-8">
        <div className="max-w-6xl mx-auto space-y-5">
          {/* Hero Summary Card (Karirfy Semantic Content Card) */}
          <div className={cn(passed ? "c-navy" : "c-red", "p-6")}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-[10px] font-bold uppercase tracking-wider">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{passed ? "Lolos Ambang Acuan" : "Perlu Penguatan Materi"}</span>
                </div>
                <h1 className="text-xl font-bold mt-2">{lastQuizResult.quizName}</h1>
                <p className="text-xs text-white/80 mt-1">
                  {lastQuizResult.correctAnswers} benar · {lastQuizResult.incorrectAnswers} salah ·{" "}
                  {lastQuizResult.unanswered} kosong ·{" "}
                  {formatDurationSeconds(lastQuizResult.timeTaken)}
                </p>
              </div>

              <div className="text-left md:text-right">
                <div className="text-xs text-white/75">
                  {official ? official.examLabel : "Akurasi Total"}
                </div>
                <div className="text-4xl font-bold amount">
                  {official ? official.totalPoints : `${lastQuizResult.score}%`}
                  {official && (
                    <span className="text-sm font-medium text-white/75">
                      {" "}
                      / {official.maxPoints}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {official?.subtests?.length ? (
              <div className="space-y-3 mt-4">
                <div
                  className={cn(
                    "grid grid-cols-1 gap-3",
                    official.subtests.length === 1
                      ? "sm:grid-cols-1"
                      : official.subtests.length === 2
                        ? "sm:grid-cols-2"
                        : official.subtests.length === 4
                          ? "sm:grid-cols-2 lg:grid-cols-4"
                          : "sm:grid-cols-3",
                  )}
                >
                  {official.subtests.map((sub) => {
                    const isCumulativeOnly = sub.passingPoints <= 0;
                    const pct =
                      sub.maxPoints > 0
                        ? Math.min(100, Math.round((sub.points / sub.maxPoints) * 100))
                        : 0;
                    const pgPct =
                      sub.maxPoints > 0 && sub.passingPoints > 0
                        ? Math.min(100, Math.round((sub.passingPoints / sub.maxPoints) * 100))
                        : 0;
                    const deltaLabel =
                      sub.passingPoints > 0
                        ? `${sub.delta >= 0 ? "+" : ""}${sub.delta}`
                        : null;
                    return (
                      <div
                        key={sub.label}
                        className="rounded-2xl bg-black/25 border border-white/15 p-3.5 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold text-white/85">
                            {sub.label} ({sub.questionCount} soal)
                          </span>
                          <span
                            className={cn(
                              "px-2 py-0.5 rounded-full text-[10px] font-bold",
                              isCumulativeOnly
                                ? "bg-white/15 text-white/85"
                                : sub.passed
                                  ? "bg-emerald-400/20 text-emerald-200"
                                  : "bg-amber-400/20 text-amber-200",
                            )}
                          >
                            {isCumulativeOnly ? "Kumulatif" : sub.passed ? "Memenuhi" : "Belum"}
                          </span>
                        </div>

                        <div className="flex items-baseline justify-between gap-2">
                          <div className="text-lg font-bold amount text-white">
                            {sub.points}
                            <span className="text-xs font-medium text-white/65">
                              {" "}
                              / {sub.maxPoints}
                            </span>
                          </div>
                          {deltaLabel && (
                            <span
                              className={cn(
                                "text-[11px] font-bold amount",
                                sub.delta >= 0 ? "text-emerald-300" : "text-amber-300",
                              )}
                            >
                              {deltaLabel} dari PG {sub.passingPoints}
                            </span>
                          )}
                        </div>

                        <div className="relative h-1.5 rounded-full bg-white/15 overflow-hidden">
                          <div
                            className={cn(
                              "h-full rounded-full transition-all",
                              isCumulativeOnly
                                ? "bg-white/65"
                                : sub.passed
                                  ? "bg-emerald-300"
                                  : "bg-amber-300",
                            )}
                            style={{ width: `${pct}%` }}
                          />
                          {pgPct > 0 && (
                            <div
                              className="absolute top-0 bottom-0 w-0.5 bg-white/85"
                              style={{ left: `${pgPct}%` }}
                              title={`Ambang PG ${sub.passingPoints}`}
                            />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {(official.scaleNote || official.tierBenchmarks?.length) && (
                  <div className="rounded-2xl bg-black/20 border border-white/10 px-3.5 py-2.5 flex flex-col md:flex-row md:items-center justify-between gap-2 text-[11px] text-white/80">
                    {official.scaleNote && <span>{official.scaleNote}</span>}
                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      {official.tierBenchmarks?.map((tier) => {
                        const subtestFailed = !tier.reached && official.totalPoints >= tier.minPoints;
                        return (
                          <span
                            key={tier.label}
                            className={cn(
                              "px-2.5 py-0.5 rounded-full text-[10px] font-bold border",
                              tier.reached
                                ? "bg-emerald-400/20 border-emerald-300/35 text-emerald-100"
                                : subtestFailed
                                  ? "bg-amber-400/20 border-amber-300/35 text-amber-100"
                                  : "bg-white/5 border-white/15 text-white/65",
                            )}
                          >
                            {tier.label}:{" "}
                            {tier.reached
                              ? "Memenuhi"
                              : subtestFailed
                                ? "Subtes < PG"
                                : `Min ${tier.minPoints}`}
                          </span>
                        );
                      })}
                      {skdCalculatorPayload && onOpenCpnsCalculator && (
                        <button
                          type="button"
                          onClick={() => onOpenCpnsCalculator(skdCalculatorPayload.scores)}
                          title={
                            skdCalculatorPayload.isProjected
                              ? "Skor subtes diproyeksikan proporsional ke skala 110 soal (550 poin)"
                              : "Simulasikan integrasi 40% SKD + 60% SKB CPNS 2026"
                          }
                          className="px-3 py-1 rounded-full bg-white text-[#121212] hover:bg-white/90 text-[10px] font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                        >
                          <Calculator className="w-3 h-3" />
                          <span>
                            {skdCalculatorPayload.isProjected
                              ? "Proyeksi Peluang 40/60"
                              : "Simulasi Peluang 40/60"}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : null}

            {/* Mobile Responsive Action Strip (exposes Story 9:16 & Challenge with visible labels on < sm) */}
            <div className="flex sm:hidden flex-wrap items-center gap-2 pt-3.5 mt-4 border-t border-white/15">
              <button
                type="button"
                disabled={exporting}
                onClick={() => void handleDownloadScoreCard("story")}
                className="px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-[11px] font-semibold inline-flex items-center gap-1.5 disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{exporting ? "Merender..." : "Story 9:16"}</span>
              </button>
              <button
                type="button"
                disabled={exporting}
                onClick={() => void handleDownloadScoreCard("portrait")}
                className="px-3 py-1.5 rounded-full bg-white text-[#121212] text-[11px] font-bold inline-flex items-center gap-1.5 disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{exporting ? "Merender..." : "Kartu Skor"}</span>
              </button>
              <button
                type="button"
                onClick={() => void handleCopyChallenge()}
                className="px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-[11px] font-semibold inline-flex items-center gap-1.5"
              >
                {challengeCopied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{challengeCopied ? "Tersalin" : "Tantangan"}</span>
              </button>
              {wrongOrEmptyQuestions.length > 0 && (
                <button
                  type="button"
                  onClick={handleRetryWrongQuestions}
                  className="px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-[11px] font-semibold inline-flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Latih Ulang ({wrongOrEmptyQuestions.length})</span>
                </button>
              )}
            </div>
          </div>

          {actionNotice && (
            <div
              role="status"
              aria-live="polite"
              className={cn(
                "apple-card px-4 py-3 text-xs font-semibold flex items-center justify-between gap-2 border",
                actionNotice.tone === "error"
                  ? "border-rose-500/35 text-rose-700 dark:text-rose-300"
                  : "border-emerald-500/35 text-emerald-700 dark:text-emerald-300",
              )}
            >
              <span>{actionNotice.text}</span>
              <button
                type="button"
                onClick={() => setActionNotice(null)}
                aria-label="Tutup pemberitahuan"
                className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Peringkat Nasional & Instansi Card (Signed-in SKD/BUMN/BI/LPDP CAT) */}
          {rankingTarget && user && (instansiRanking || loadingInstansiRanking) && (
            <div className="apple-card p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  <Building2 className="w-3.5 h-3.5 text-[var(--text-primary)]" />
                  <span>Peringkat Nasional &amp; Instansi · {rankingTarget.track}</span>
                </div>
                {profile.target_instansi && (
                  <span className="apple-sub-box px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-[var(--text-secondary)]">
                    {profile.target_instansi}
                    {profile.target_formasi ? ` · ${profile.target_formasi}` : ""}
                  </span>
                )}
              </div>

              {loadingInstansiRanking && !instansiRanking ? (
                <p className="text-xs text-[var(--text-tertiary)]">
                  Menghitung posisi peringkat nasional &amp; instansi Anda...
                </p>
              ) : instansiRanking ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="apple-sub-box p-3.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                        Peringkat Nasional Paket Ini
                      </div>
                      <div className="text-lg font-bold amount text-[var(--text-primary)] mt-1">
                        {instansiRanking.national_rank !== null
                          ? `#${instansiRanking.national_rank} dari ${instansiRanking.national_total} peserta`
                          : `${instansiRanking.national_total} peserta tercatat`}
                      </div>
                      {instansiRanking.national_top_pct !== null && (
                        <div className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                          Top {Math.max(1, Math.round(instansiRanking.national_top_pct))}% nasional
                        </div>
                      )}
                    </div>

                    <div className="apple-sub-box p-3.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                        Peringkat Target Instansi
                      </div>
                      {profile.target_instansi ? (
                        instansiRanking.min_threshold_met &&
                        instansiRanking.instansi_total >= instansiRanking.min_threshold &&
                        instansiRanking.instansi_rank !== null ? (
                          <>
                            <div className="text-lg font-bold amount text-[var(--text-primary)] mt-1">
                              #{instansiRanking.instansi_rank} dari {instansiRanking.instansi_total} peserta
                            </div>
                            {instansiRanking.instansi_top_pct !== null && (
                              <div className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                                Top {Math.max(1, Math.round(instansiRanking.instansi_top_pct))}% di{" "}
                                {instansiRanking.instansi || profile.target_instansi}
                              </div>
                            )}
                          </>
                        ) : (
                          <div className="mt-1 space-y-2">
                            <p className="text-xs font-medium text-[var(--text-secondary)] leading-relaxed">
                              {formatColdStartInstansiCta(
                                instansiRanking.instansi || profile.target_instansi,
                                instansiRanking.instansi_total,
                                instansiRanking.min_threshold,
                              )}
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                trackFunnelEvent(
                                  "referral_share",
                                  "quiz_results_instansi_coldstart",
                                  { track: rankingTarget.track },
                                  { isAuthenticated: Boolean(user), isPro: quotaStatus.isPro },
                                );
                                void handleCopyChallenge();
                              }}
                              className="px-3 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] font-bold inline-flex items-center gap-1.5"
                            >
                              <Share2 className="w-3 h-3" />
                              <span>Bagikan Tantangan Rekan</span>
                            </button>
                          </div>
                        )
                      ) : (
                        <p className="text-xs text-[var(--text-tertiary)] mt-1 leading-relaxed">
                          Atur Target Instansi &amp; Formasi di Pengaturan atau Pengalih Jalur untuk
                          membandingkan posisi Anda dengan sesama pelamar instansi yang sama.
                        </p>
                      )}
                    </div>
                  </div>
                </>
              ) : null}
            </div>
          )}

          {/* Subtle Calm Soft App Store & Android APK Banner */}
          <div className="apple-card p-3.5 sm:px-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="apple-sub-box w-8 h-8 rounded-xl flex items-center justify-center shrink-0">
                <Smartphone className="w-4 h-4 text-[var(--text-primary)]" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[var(--text-primary)]">
                  Lanjutkan evaluasi di Aplikasi Karirfy
                </div>
                <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">
                  Tersedia widget iOS, paket belajar offline, dan pengingat jadwal ulang SRS otomatis.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={KARIRFY_APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackFunnelEvent(
                    "appstore_click",
                    "quiz_results_banner",
                    { source: lastQuizResult.source },
                    { isAuthenticated: Boolean(user), isPro: quotaStatus.isPro },
                  )
                }
                className="px-3 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] font-bold inline-flex items-center gap-1 hover:opacity-90"
              >
                <span>App Store</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={KARIRFY_ANDROID_APK_URL}
                target="_blank"
                rel="noopener noreferrer"
                download="karirfy-android.apk"
                onClick={() =>
                  trackFunnelEvent(
                    "apk_download_click",
                    "quiz_results_banner",
                    { source: lastQuizResult.source },
                    { isAuthenticated: Boolean(user), isPro: quotaStatus.isPro },
                  )
                }
                className="inner-pseudo-glass px-3 py-1.5 rounded-full text-[11px] font-semibold text-[var(--text-primary)] inline-flex items-center gap-1"
              >
                <Download className="w-3 h-3" />
                <span>APK Android</span>
              </a>
            </div>
          </div>

          {/* Head-to-Head 1-Link Challenge Result Banner */}
          {challengeOutcome && lastQuizResult.challengeMeta && (
            <div className="apple-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="apple-sub-box w-9 h-9 rounded-xl flex items-center justify-center shrink-0">
                  <Trophy
                    className={cn(
                      "w-4 h-4",
                      challengeOutcome.status === "win"
                        ? "text-emerald-500"
                        : challengeOutcome.status === "draw"
                          ? "text-amber-500"
                          : "text-[var(--text-primary)]",
                    )}
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-[var(--text-primary)]">
                      {challengeOutcome.headline}
                    </span>
                    <span className="apple-sub-box px-2 py-0.5 rounded-full text-[10px] font-bold amount text-[var(--text-secondary)]">
                      Kamu {lastQuizResult.score}% vs {lastQuizResult.challengeMeta.targetScorePct}%
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">
                    {challengeOutcome.detail}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => void handleCopyChallenge()}
                className="px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 self-end sm:self-center"
              >
                {challengeCopied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{challengeCopied ? "Tautan Tersalin" : "Balas Tantangan"}</span>
              </button>
            </div>
          )}

          {/* SRS Graduation, Advancement & Reset Summary Banner */}
          {lastQuizResult.isMistakeDrill && (() => {
            const graduatedCount = lastQuizResult.graduatedCount ?? 0;
            const advancedCount = lastQuizResult.advancedCount ?? 0;
            const resetCount = reviewEntries.filter((e) => !e.isMastered).length;
            const suboptimalCount = reviewEntries.filter(
              (e) => e.hasScores && !e.isEmpty && !e.isMastered,
            ).length;
            const onlyResets = resetCount > 0 && graduatedCount === 0 && advancedCount === 0;
            const summaryParts: string[] = [];
            if (graduatedCount > 0) {
              summaryParts.push(`${graduatedCount} soal lulus permanen dari Bank Evaluasi.`);
            }
            if (advancedCount > 0) {
              summaryParts.push(
                `${advancedCount} soal naik ke tahap pengulangan berikutnya (+1/+3/+7 hari).`,
              );
            }
            if (resetCount > 0) {
              if (suboptimalCount > 0 && suboptimalCount === resetCount) {
                summaryParts.push(
                  `${suboptimalCount} soal berbobot belum 5/5 sehingga direset ke tahap awal SRS hari ini.`,
                );
              } else if (suboptimalCount > 0) {
                summaryParts.push(
                  `${resetCount} soal direset ke tahap awal SRS hari ini (termasuk ${suboptimalCount} soal berbobot belum 5/5).`,
                );
              } else {
                summaryParts.push(
                  `${resetCount} soal masih keliru/kosong dan direset ke tahap awal SRS hari ini.`,
                );
              }
            }
            if (summaryParts.length === 0) {
              summaryParts.push(
                "Sesi evaluasi selesai ditinjau. Belum ada item jatuh tempo yang berpindah tahap SRS.",
              );
            }
            return (
              <div
                className={cn(
                  "apple-card p-4 flex flex-wrap items-center justify-between gap-3 border",
                  onlyResets ? "border-amber-500/35" : "border-emerald-500/30",
                )}
              >
                <div className="space-y-0.5">
                  <div
                    className={cn(
                      "text-[10px] font-bold uppercase tracking-wider",
                      onlyResets
                        ? "text-amber-700 dark:text-amber-300"
                        : "text-emerald-700 dark:text-emerald-400",
                    )}
                  >
                    Progres Bank Evaluasi SRS
                  </div>
                  <p className="text-xs font-semibold text-[var(--text-primary)]">
                    {summaryParts.join(" ")}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold amount shrink-0">
                  {graduatedCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                      Lulus: {graduatedCount}
                    </span>
                  )}
                  {advancedCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                      Naik Tahap: {advancedCount}
                    </span>
                  )}
                  {resetCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300">
                      Reset SRS: {resetCount}
                    </span>
                  )}
                  {suboptimalCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300">
                      Belum 5/5: {suboptimalCount}
                    </span>
                  )}
                </div>
              </div>
            );
          })()}

          {/* Weekend Tryout National Percentile Card */}
          {lastQuizResult.weekendEventId && (
            <div className="apple-card p-5 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] inline-flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-[var(--text-primary)]" />
                  <span>Tryout Akhir Pekan · {lastQuizResult.weekendTrack || "Umum"}</span>
                </div>
                <p className="text-xs font-semibold text-[var(--text-primary)]">
                  {weekendPercentile
                    ? formatWeekendPercentile(
                        weekendPercentile,
                        lastQuizResult.weekendTrack || "CPNS",
                      )
                    : lastQuizResult.weekendSubmissionStatus === "submitted"
                      ? "Jawaban Anda tersimpan di server. Perbandingan skor peserta dirilis Senin pukul 00.00 WIB."
                      : "Sesi selesai. Peringkat peserta sedang diproses di server."}
                </p>
              </div>
              {weekendPercentile?.avg_score != null && (
                <span className="apple-sub-box px-3 py-1.5 rounded-full text-xs font-bold amount text-[var(--text-primary)]">
                  Rata-rata Peserta: {weekendPercentile.avg_score}%
                </span>
              )}
            </div>
          )}

          {/* Category Breakdown + Forensic Time-Sink & Stamina */}
          {(() => {
            const weightedTopicSet = new Set<string>();
            lastQuizResult.questions.forEach((q) => {
              if (isWeightedQuestion(q)) {
                weightedTopicSet.add(q.type || q.category || "Umum");
              }
            });
            const useTwoColTopics = lastQuizResult.categoryBreakdown.length > 6;
            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                <div className="lg:col-span-7 apple-card p-5 space-y-3">
                  <h2 className="text-sm font-bold text-[var(--text-primary)]">Rincian per Topik</h2>
                  <div
                    className={cn(
                      useTwoColTopics ? "grid grid-cols-1 sm:grid-cols-2 gap-2" : "space-y-2",
                    )}
                  >
                    {lastQuizResult.categoryBreakdown.map((item) => {
                      const isWeightedTopic = weightedTopicSet.has(item.type);
                      const pctRounded = Math.round(item.percentage);
                      return (
                        <div
                          key={item.type}
                          className="apple-sub-box p-3 flex items-center justify-between gap-2 text-xs min-w-0"
                        >
                          <div className="min-w-0">
                            <div className="font-bold text-[var(--text-primary)] truncate">
                              {getSkdTopicDisplayLabel(item.type)}
                            </div>
                            <div className="text-[11px] text-[var(--text-tertiary)] amount">
                              {isWeightedTopic
                                ? `Skor ${item.score}/${item.maxScore} (${pctRounded}%)`
                                : `${item.correct}/${item.total} benar`}
                              {item.avgSeconds ? ` · ${item.avgSeconds} dtk/soal` : ""}
                            </div>
                          </div>
                          <div className="text-sm font-bold amount text-[var(--text-primary)] shrink-0">
                            {pctRounded}%
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-5 apple-card p-5 space-y-3">
              <h2 className="text-sm font-bold text-[var(--text-primary)] flex items-center gap-2">
                <Timer className="w-4 h-4" />
                <span>Waktu pada Soal Keliru</span>
              </h2>
              {forensic ? (
                <div className="apple-sub-box p-4 space-y-2 text-xs">
                  <div className="font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4" />
                    <span>
                      {forensic.slowestTopic
                        ? getSkdTopicDisplayLabel(forensic.slowestTopic)
                        : "Kecepatan Merata"}
                    </span>
                  </div>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    {forensic.wrongTimeSharePct}% total waktu (
                    {formatDurationSeconds(forensic.wrongSeconds)}) terserap pada{" "}
                    {forensic.wrongCount} soal yang kurang tepat
                    {forensic.slowestQuestionNumber
                      ? `, terlama pada No. ${forensic.slowestQuestionNumber} (${forensic.slowestSeconds} dtk)`
                      : "."}
                  </p>
                </div>
              ) : (
                <p className="text-xs text-[var(--text-tertiary)]">
                  Kecepatan pengerjaan per soal sudah merata.
                </p>
              )}

              {stamina && (
                <div className="apple-sub-box p-3.5 space-y-1 text-xs">
                  <div className="font-bold text-[var(--text-primary)] flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5" />
                      <span>Stamina Sesi: {stamina.label}</span>
                    </span>
                    <span className="text-[10px] font-semibold text-[var(--text-tertiary)] amount">
                      Paruh 1: {stamina.firstHalfAccuracy}% · Paruh 2: {stamina.secondHalfAccuracy}%
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                    {stamina.advice}
                  </p>
                </div>
              )}

              {switchForensics && (
                <div className="apple-sub-box p-3.5 space-y-1.5 text-xs">
                  <div className="font-bold text-[var(--text-primary)] flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 min-w-0">
                      <ArrowLeftRight className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{switchForensics.headline}</span>
                    </span>
                    {switchForensics.switchedCount > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          jumpToReviewFilter(
                            "switched",
                            switchForensics.switchedIndices[0] ?? null,
                          )
                        }
                        className="text-[10px] font-bold text-[var(--text-primary)] underline underline-offset-2 whitespace-nowrap shrink-0"
                      >
                        Lihat {switchForensics.switchedCount} Soal
                      </button>
                    )}
                  </div>
                  <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                    {switchForensics.advice}
                  </p>
                  {switchForensics.switchedCount > 0 && (
                    <div className="flex items-center gap-1.5 flex-wrap pt-0.5 text-[10px] font-bold amount">
                      <span className="px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-400">
                        Benar -&gt; Salah: {switchForensics.rightToWrong}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                        Salah -&gt; Benar: {switchForensics.wrongToRight}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {autopsy && (
                <div className="apple-sub-box p-3.5 space-y-2 text-xs">
                  <div className="font-bold text-[var(--text-primary)] flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 shrink-0" />
                      <span>Autopsi Pola Salah ({autopsy.totalMissed} Soal)</span>
                    </span>
                    {onOpenArtifact && autopsy.primaryCause === "concept_gap" && (
                      <button
                        type="button"
                        onClick={() => onOpenArtifact()}
                        className="text-[10px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1 underline underline-offset-2 whitespace-nowrap shrink-0"
                      >
                        <BookOpen className="w-3 h-3" />
                        <span>Pustaka</span>
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-center">
                    <button
                      type="button"
                      disabled={autopsy.rushedCount === 0}
                      onClick={() =>
                        jumpToReviewFilter("rushed", autopsy.rushedIndices[0] ?? null)
                      }
                      className="rounded-xl border border-[var(--glass-border)] px-2 py-1.5 text-center disabled:opacity-60 hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
                    >
                      <div className="text-xs font-bold amount text-amber-700 dark:text-amber-300">
                        {autopsy.rushedCount}
                      </div>
                      <div className="text-[10px] text-[var(--text-tertiary)] truncate">Tergesa</div>
                    </button>
                    <button
                      type="button"
                      disabled={autopsy.timeSinkCount === 0}
                      onClick={() =>
                        jumpToReviewFilter("time_sink", autopsy.timeSinkIndices[0] ?? null)
                      }
                      className="rounded-xl border border-[var(--glass-border)] px-2 py-1.5 text-center disabled:opacity-60 hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
                    >
                      <div className="text-xs font-bold amount text-rose-700 dark:text-rose-400">
                        {autopsy.timeSinkCount}
                      </div>
                      <div className="text-[10px] text-[var(--text-tertiary)] truncate">Jebakan Waktu</div>
                    </button>
                    <button
                      type="button"
                      disabled={autopsy.conceptGapCount === 0}
                      onClick={() =>
                        jumpToReviewFilter("concept_gap", autopsy.conceptGapIndices[0] ?? null)
                      }
                      className="rounded-xl border border-[var(--glass-border)] px-2 py-1.5 text-center disabled:opacity-60 hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
                    >
                      <div className="text-xs font-bold amount text-[var(--text-primary)]">
                        {autopsy.conceptGapCount}
                      </div>
                      <div className="text-[10px] text-[var(--text-tertiary)] truncate">Gap Konsep</div>
                    </button>
                    <button
                      type="button"
                      disabled={autopsy.unansweredCount === 0}
                      onClick={() =>
                        jumpToReviewFilter("empty", autopsy.unansweredIndices[0] ?? null)
                      }
                      className="rounded-xl border border-[var(--glass-border)] px-2 py-1.5 text-center disabled:opacity-60 hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
                    >
                      <div className="text-xs font-bold amount text-[var(--text-secondary)]">
                        {autopsy.unansweredCount}
                      </div>
                      <div className="text-[10px] text-[var(--text-tertiary)] truncate">Kosong</div>
                    </button>
                  </div>
                  <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                    {autopsy.recommendation}
                  </p>
                </div>
              )}
                </div>
              </div>
            );
          })()}

          {/* Smart Remediation: 1-Click Modul Belajar Terkait */}
          {onOpenModule && recommendedModules.length > 0 && (
            <div className="apple-card p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] inline-flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-[var(--text-primary)]" />
                  <span>Pelajari Modul Terkait</span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  {wrongOrEmptyQuestions.length > 0 && weakestCategory
                    ? `Perkuat pemahaman pada topik ${getSkdTopicDisplayLabel(weakestCategory.type)} lewat ringkasan rumus dan diagram interaktif.`
                    : "Tinjau kaidah inti dan strategi cepat untuk topik latihan ini di Modul Belajar."}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {recommendedModules.map((mod) => (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => onOpenModule(mod.id)}
                    className="inner-pseudo-glass px-3.5 py-2 rounded-full text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 hover:opacity-85 transition cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate max-w-[260px]">
                      Modul {String(mod.moduleNumber).padStart(2, "0")}: {mod.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Pembahasan Lengkap */}
          <div ref={reviewSectionRef} className="apple-card p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-sm font-bold text-[var(--text-primary)]">
                Pembahasan &amp; Review ({filteredEntries.length} dari {lastQuizResult.questions.length} Soal)
              </h2>

              <div
                role="tablist"
                aria-label="Filter daftar pembahasan soal"
                className="apple-segmented-track max-w-full overflow-x-auto no-scrollbar flex-nowrap"
              >
                {(
                  [
                    { id: "all", label: `Semua (${reviewEntries.length})` },
                    { id: "wrong", label: `Salah (${wrongCount})` },
                    ...(autopsy && autopsy.conceptGapCount > 0
                      ? ([
                          {
                            id: "concept_gap",
                            label: `Gap Konsep (${autopsy.conceptGapCount})`,
                          },
                        ] as const)
                      : []),
                    ...(autopsy && autopsy.timeSinkCount > 0
                      ? ([
                          {
                            id: "time_sink",
                            label: `Jebakan Waktu (${autopsy.timeSinkCount})`,
                          },
                        ] as const)
                      : []),
                    ...(switchedCount > 0
                      ? ([{ id: "switched", label: `Diganti (${switchedCount})` }] as const)
                      : []),
                    ...((autopsy?.rushedCount ?? rushedCount) > 0
                      ? ([
                          {
                            id: "rushed",
                            label: `Tergesa (${autopsy?.rushedCount ?? rushedCount})`,
                          },
                        ] as const)
                      : []),
                    { id: "flagged", label: `Ragu (${lastQuizResult.flaggedIndices.length})` },
                    { id: "slow", label: `Lambat (${slowCount})` },
                    { id: "empty", label: `Kosong (${emptyCount})` },
                    { id: "correct", label: `Benar (${correctCount})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={reviewFilter === tab.id}
                    onClick={() => {
                      setReviewFilter(tab.id);
                      setExpandedIdx(null);
                    }}
                    className={cn(
                      "apple-segmented-btn whitespace-nowrap shrink-0",
                      reviewFilter === tab.id && "apple-segmented-btn-active",
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredEntries.length === 0 ? (
              <div className="apple-sub-box p-6 text-center text-xs text-[var(--text-tertiary)]">
                Tidak ada soal pada kategori filter ini.
              </div>
            ) : (
              <div className="space-y-2.5">
                {filteredEntries.map(
                  ({
                    q,
                    idx,
                    userAns,
                    firstAns,
                    hasScores,
                    earnedPoints,
                    maxOptionPoints,
                    isCorrect,
                    isMastered,
                    isFlagged,
                    durationSec,
                    isSlow,
                    isSwitched,
                    isRushed,
                  }) => {
                    const open = expandedIdx === idx;
                    const panelId = `quiz-review-panel-${idx}`;
                    const hasRichStem = parseQuestionStem(q.question).hasRichVisual;
                    const savedEntry = savedQuestionsMap[q.id];
                    const isBookmarked = Boolean(savedEntry?.isBookmarked);
                    const existingNote = savedEntry?.userNote || "";
                    const isSuboptimalWeighted = Boolean(hasScores && userAns && !isMastered);
                    const statusBadgeTone = hasScores
                      ? !userAns
                        ? "bg-zinc-500/15 text-[var(--text-secondary)]"
                        : isMastered
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                          : (earnedPoints ?? 0) >= 3
                            ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                            : "bg-rose-500/15 text-rose-700 dark:text-rose-400"
                      : isCorrect
                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                        : userAns
                          ? "bg-rose-500/15 text-rose-700 dark:text-rose-400"
                          : "bg-zinc-500/15 text-[var(--text-secondary)]";
                    const statusBadgeLabel = hasScores
                      ? userAns
                        ? isSuboptimalWeighted
                          ? `${earnedPoints}/${maxOptionPoints} pt (Belum ${maxOptionPoints}/${maxOptionPoints} -> SRS)`
                          : `${earnedPoints}/${maxOptionPoints} pt`
                        : "Kosong (0 pt)"
                      : isCorrect
                        ? "Benar"
                        : userAns
                          ? "Salah"
                          : "Kosong";

                    return (
                      <div key={`${q.id}-${idx}`} className="apple-sub-box overflow-hidden cv-auto-feed">
                        <div className="p-4 flex items-start justify-between gap-3">
                          <button
                            type="button"
                            aria-expanded={open}
                            aria-controls={panelId}
                            onClick={() => setExpandedIdx(open ? null : idx)}
                            className="flex-1 min-w-0 text-left group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                          >
                            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                              <span className="text-[var(--text-tertiary)]">
                                No. {idx + 1} · {getSkdTopicDisplayLabel(q.type)}
                              </span>
                              <span className={cn("px-2 py-0.5 rounded-full text-[10px] amount", statusBadgeTone)}>
                                {statusBadgeLabel}
                              </span>
                              {isFlagged && (
                                <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-500/15 text-amber-700 dark:text-amber-300">
                                  Ragu
                                </span>
                              )}
                              {durationSec !== null && (
                                <span
                                  className={cn(
                                    "px-2 py-0.5 rounded-full text-[10px] amount",
                                    isSlow
                                      ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                                      : "bg-black/[0.05] dark:bg-white/[0.06] text-[var(--text-tertiary)]",
                                  )}
                                >
                                  {durationSec} dtk
                                </span>
                              )}
                              {isRushed && (
                                <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-500/15 text-amber-700 dark:text-amber-300">
                                  Tergesa &lt;20 dtk
                                </span>
                              )}
                              {isSwitched && firstAns && userAns && (
                                <span className="px-2 py-0.5 rounded-full text-[10px] border border-[var(--glass-border)] text-[var(--text-secondary)]">
                                  Diganti {formatOptionLetter(q, firstAns)} -&gt; {formatOptionLetter(q, userAns)}
                                </span>
                              )}
                              <span className="ml-auto inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
                                <span>{open ? "Tutup" : "Bahas"}</span>
                                {open ? (
                                  <ChevronUp className="w-3.5 h-3.5" />
                                ) : (
                                  <ChevronDown className="w-3.5 h-3.5" />
                                )}
                              </span>
                            </div>
                            <div
                              className={cn(
                                "text-xs font-medium text-[var(--text-primary)] mt-1",
                                open && !hasRichStem ? "whitespace-pre-line leading-relaxed" : "truncate",
                              )}
                            >
                              <RichMathText text={q.question} />
                            </div>
                          </button>

                          <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
                            <button
                              type="button"
                              onClick={() => toggleBookmark(q)}
                              aria-pressed={isBookmarked}
                              aria-label={
                                isBookmarked
                                  ? `Hapus bookmark soal nomor ${idx + 1}`
                                  : `Simpan soal nomor ${idx + 1} ke Bank Evaluasi`
                              }
                              title={isBookmarked ? "Hapus bookmark" : "Simpan ke Bank Evaluasi"}
                              className={cn(
                                "inner-pseudo-glass px-2.5 py-1 rounded-full text-[11px] font-semibold inline-flex items-center gap-1",
                                isBookmarked
                                  ? "text-[var(--text-primary)]"
                                  : "text-[var(--text-tertiary)]",
                              )}
                            >
                              <Bookmark className={cn("w-3 h-3", isBookmarked && "fill-current")} />
                              <span className="hidden sm:inline">
                                {isBookmarked ? "Tersimpan" : "Simpan"}
                              </span>
                            </button>

                            <button
                              type="button"
                              onClick={() => setReportingQuestion(q)}
                              aria-label={`Laporkan soal nomor ${idx + 1}`}
                              title="Laporkan soal bermasalah"
                              className="inner-pseudo-glass px-2.5 py-1 rounded-full text-[11px] font-semibold text-[var(--text-tertiary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1"
                            >
                              <Flag className="w-3 h-3" />
                              <span className="hidden md:inline">Laporkan</span>
                            </button>
                          </div>
                        </div>
                        {open && (
                          <div
                            id={panelId}
                            className="px-4 pb-4 pt-3 border-t border-[var(--glass-border)] text-xs text-[var(--text-secondary)] space-y-3"
                          >
                            {hasRichStem && <QuestionStructuredStem question={q} />}
                            {(q.imageUrl || q.matrixData || q.visual || q.digitSymbolData) && (
                              <QuestionVisual question={q} theme={theme} selected={userAns} />
                            )}
                            <QuestionDiscussion question={q} userAnswer={userAns} />

                            {/* Inline Evaluation Note */}
                            <div className="pt-2 border-t border-[var(--glass-border)]">
                              {editingNoteId === q.id ? (
                                <div className="space-y-1.5">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <input
                                      type="text"
                                      autoFocus
                                      maxLength={MAX_QUESTION_NOTE_LENGTH}
                                      value={noteDraft}
                                      onChange={(e) => setNoteDraft(e.target.value)}
                                      onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                          e.preventDefault();
                                          updateQuestionNote(q.id, noteDraft, q);
                                          setEditingNoteId(null);
                                        } else if (e.key === "Escape") {
                                          e.preventDefault();
                                          e.stopPropagation();
                                          setEditingNoteId(null);
                                        }
                                      }}
                                      placeholder="Tulis catatan evaluasi untuk pengulangan SRS..."
                                      aria-label={`Catatan evaluasi soal nomor ${idx + 1}`}
                                      className="flex-1 min-w-[200px] px-3 py-1.5 rounded-xl bg-transparent border border-[var(--glass-border)] text-xs text-[var(--text-primary)]"
                                    />
                                    <button
                                      type="button"
                                      onClick={() => {
                                        updateQuestionNote(q.id, noteDraft, q);
                                        setEditingNoteId(null);
                                      }}
                                      className="px-3 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] font-bold inline-flex items-center gap-1"
                                    >
                                      <Check className="w-3 h-3" />
                                      <span>Simpan Catatan</span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setEditingNoteId(null)}
                                      className="inner-pseudo-glass px-3 py-1.5 rounded-full text-[11px] font-semibold text-[var(--text-tertiary)]"
                                    >
                                      Batal
                                    </button>
                                  </div>
                                  <div className="flex items-center justify-between text-[10px] text-[var(--text-tertiary)]">
                                    <span>Enter untuk simpan, Esc untuk batal.</span>
                                    <span className="amount">
                                      {noteDraft.length}/{MAX_QUESTION_NOTE_LENGTH}
                                    </span>
                                  </div>
                                </div>
                              ) : (
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="text-[11px] text-[var(--text-tertiary)]">
                                    {existingNote
                                      ? `Catatan Evaluasi: ${existingNote}`
                                      : "Belum ada catatan pribadi pada soal ini."}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEditingNoteId(q.id);
                                      setNoteDraft(existingNote);
                                    }}
                                    className="inner-pseudo-glass px-2.5 py-1 rounded-full text-[11px] font-semibold text-[var(--text-secondary)] inline-flex items-center gap-1"
                                  >
                                    <Pencil className="w-3 h-3" />
                                    <span>{existingNote ? "Ubah Catatan" : "Tambah Catatan"}</span>
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  },
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </SpatialPopupSheet>
  );
};
