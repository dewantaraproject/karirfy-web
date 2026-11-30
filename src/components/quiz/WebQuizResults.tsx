import React, { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowLeft,
  Award,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  Flag,
  Pencil,
  RotateCcw,
  Share2,
  ShieldAlert,
  Timer,
  X,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useTheme } from "../../contexts/ThemeContext";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { gradeQuestionAnswer } from "../../lib/examTaxonomy";
import { computeForensicTimeSink, computeSessionStamina } from "../../lib/statsAnalytics";
import { shareScoreCardPng } from "../../lib/scoreCardExport";
import {
  formatWeekendPercentile,
  getWeekendPercentile,
  getWeekendReview,
  rankedSelections,
  saveWeekendAnswers,
} from "../../lib/weekendTryoutService";
import { supabase, withTimeout } from "../../lib/supabase";
import { SpatialPopupSheet } from "../layout/SpatialPopupSheet";
import { QuestionDiscussion } from "./QuestionDiscussion";
import { QuestionVisual } from "./QuestionVisual";
import { cn, formatDurationSeconds } from "../../lib/utils";
import type { WeekendPercentile } from "../../types";

type ReviewFilter = "all" | "wrong" | "flagged" | "slow" | "empty" | "correct";

const REPORT_REASONS = {
  answer: "Kunci jawaban keliru",
  explanation: "Pembahasan kurang jelas",
  display: "Gambar atau diagram bermasalah",
  wording: "Teks soal atau opsi ambigu",
} as const;

export const WebQuizResults: React.FC = () => {
  const { user } = useAuth();
  const { theme } = useTheme();
  const {
    lastQuizResult,
    openQuizResult,
    closeQuizSession,
    startQuizSession,
    savedQuestionsMap,
    toggleBookmark,
    updateQuestionNote,
  } = useKarirfyData();
  const [expandedIdx, setExpandedIdx] = useState<number | null>(0);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>("all");
  const [exporting, setExporting] = useState(false);
  const [challengeCopied, setChallengeCopied] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [reportingQuestionId, setReportingQuestionId] = useState<string | null>(null);
  const [reportReason, setReportReason] = useState<keyof typeof REPORT_REASONS>("answer");
  const [reportStatus, setReportStatus] = useState<"idle" | "saving" | "sent" | "error">("idle");
  const [weekendPercentile, setWeekendPercentile] = useState<WeekendPercentile | null>(null);
  const [weekendActionBusy, setWeekendActionBusy] = useState(false);
  const [weekendNotice, setWeekendNotice] = useState<string | null>(null);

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
      const isEmpty = !graded.answered;
      const isWrong = Boolean(graded.answered && !isCorrect);
      const isFlagged = lastQuizResult.flaggedIndices.includes(idx);
      const rawDur = Array.isArray(lastQuizResult.questionDurationsSec)
        ? Number(lastQuizResult.questionDurationsSec[idx])
        : NaN;
      const durationSec = Number.isFinite(rawDur) && rawDur > 0 ? Math.round(rawDur) : null;
      const isSlow = durationSec !== null && durationSec > targetSec;
      return {
        q,
        idx,
        userAns,
        hasScores,
        earnedPoints,
        maxOptionPoints,
        isCorrect,
        isEmpty,
        isWrong,
        isFlagged,
        durationSec,
        isSlow,
      };
    });
  }, [lastQuizResult]);

  useEffect(() => {
    if (!lastQuizResult) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (reportingQuestionId) setReportingQuestionId(null);
        else closeQuizSession();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lastQuizResult, reportingQuestionId, closeQuizSession]);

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
      openQuizResult({
        ...lastQuizResult,
        weekendSubmissionStatus: status,
      });
      setWeekendNotice(
        status === "submitted"
          ? "Jawaban Tryout Akhir Pekan berhasil terkirim ke server."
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
    return (
      <SpatialPopupSheet
        ariaLabel={`Tanda Terima ${lastQuizResult.quizName}`}
        header={
          <>
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={closeQuizSession}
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
              className="spatial-popup-btn w-8 h-8 rounded-full flex items-center justify-center shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </>
        }
      >
        <div className="flex-1 min-h-0 slab-scroll scroll-gpu-layer p-5 sm:p-7 lg:p-8">
          <div className="max-w-3xl mx-auto space-y-5">
            <div className={cn(needsRetry ? "c-red" : "c-navy", "p-6 space-y-4")}>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-[10px] font-bold uppercase tracking-wider">
                <Award className="w-3 h-3" />
                <span>
                  {isSubmitted
                    ? "Jawaban Tercatat di Server"
                    : needsRetry
                      ? "Menunggu Pengiriman Ulang"
                      : "Sesi Selesai"}
                </span>
              </div>
              <h1 className="text-xl font-bold">{lastQuizResult.quizName}</h1>
              <p className="text-xs text-white/85 leading-relaxed">
                {isSubmitted
                  ? "Jawaban Anda sudah dikunci untuk penilaian serentak. Kunci jawaban, nilai akhir, persentil peserta, dan pembahasan lengkap dibuka pada Senin pukul 00.00 WIB."
                  : needsRetry
                    ? "Koneksi sempat terputus saat mengirim jawaban. Draf jawaban Anda masih disimpan aman di perangkat ini; klik Kirim Ulang saat koneksi stabil."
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

            <div className="flex flex-wrap items-center justify-end gap-2.5">
              {needsRetry && (
                <button
                  type="button"
                  disabled={weekendActionBusy}
                  onClick={() => void handleRetryWeekendSubmit()}
                  className="px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-50"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{weekendActionBusy ? "Mengirim..." : "Kirim Ulang ke Server"}</span>
                </button>
              )}

              {weekendPercentile?.results_published && (
                <button
                  type="button"
                  disabled={weekendActionBusy}
                  onClick={() => void handleOpenWeekendReview()}
                  className="px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-50"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{weekendActionBusy ? "Memuat..." : "Buka Hasil & Pembahasan"}</span>
                </button>
              )}

              <button
                type="button"
                onClick={closeQuizSession}
                className="inner-pseudo-glass px-4 py-2 rounded-full text-xs font-semibold text-[var(--text-primary)]"
              >
                Kembali ke Simulasi
              </button>
            </div>
          </div>
        </div>
      </SpatialPopupSheet>
    );
  }

  const stamina = computeSessionStamina(lastQuizResult);
  const wrongCount = reviewEntries.filter((e) => e.isWrong).length;
  const emptyCount = reviewEntries.filter((e) => e.isEmpty).length;
  const correctCount = reviewEntries.filter((e) => e.isCorrect).length;
  const slowCount = reviewEntries.filter((e) => e.isSlow).length;

  const wrongOrEmptyQuestions = reviewEntries
    .filter((entry) => entry.isWrong || entry.isEmpty)
    .map((entry) => entry.q);

  const filteredEntries = reviewEntries.filter((entry) => {
    if (reviewFilter === "wrong") return entry.isWrong;
    if (reviewFilter === "flagged") return entry.isFlagged;
    if (reviewFilter === "slow") return entry.isSlow;
    if (reviewFilter === "empty") return entry.isEmpty;
    if (reviewFilter === "correct") return entry.isCorrect;
    return true;
  });

  const handleSubmitReport = async () => {
    if (!reportingQuestionId || reportStatus === "saving") return;
    setReportStatus("saving");
    try {
      const { data, error } = await withTimeout(
        supabase.rpc("report_karirfy_question", {
          p_question_id: reportingQuestionId,
          p_reason: reportReason,
          p_event_id: lastQuizResult.weekendEventId ?? null,
        }),
        6000,
      );
      setReportStatus(!error && data === true ? "sent" : "error");
    } catch {
      setReportStatus("error");
    }
  };

  const handleRetryWrongQuestions = () => {
    if (wrongOrEmptyQuestions.length === 0) return;
    startQuizSession({
      category: lastQuizResult.quizName,
      title: `Evaluasi Ulang · ${lastQuizResult.quizName}`,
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

  const handleCopyChallenge = async () => {
    const topicTarget =
      lastQuizResult.focusTopic ||
      lastQuizResult.questions[0]?.type ||
      lastQuizResult.quizName;
    const origin =
      typeof window !== "undefined"
        ? window.location.origin
        : "https://karirfy-web.dewantaraproject-id.workers.dev";
    const challengeUrl = `${origin}/dashboard/exercises?topic=${encodeURIComponent(topicTarget)}`;
    const blurb = `Saya baru menyelesaikan ${lastQuizResult.quizName} di Karirfy dengan skor ${lastQuizResult.score}% (${lastQuizResult.correctAnswers}/${lastQuizResult.questions.length} benar). Coba kalahkan skor ini di topik ${topicTarget}: ${challengeUrl}`;
    try {
      await navigator.clipboard.writeText(blurb);
      setChallengeCopied(true);
      window.setTimeout(() => setChallengeCopied(false), 2400);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleDownloadScoreCard = async (format: "portrait" | "story") => {
    setExporting(true);
    try {
      await shareScoreCardPng({
        eyebrow: lastQuizResult.source === "assessment" ? "SIMULASI CAT CBT" : "LATIHAN KARIRFY",
        title: lastQuizResult.quizName,
        scoreLabel: official ? official.examLabel : "Skor Akurasi Akhir",
        scoreValue: official
          ? `${official.totalPoints}`
          : `${lastQuizResult.score}%`,
        statusBadge: passed ? "MEMENUHI AMBANG" : "PERLU PENGUATAN",
        highlightTone: passed ? "navy" : "crimson",
        metrics: [
          {
            label: "Jawaban Benar",
            value: `${lastQuizResult.correctAnswers}/${lastQuizResult.questions.length}`,
          },
          { label: "Durasi Sesi", value: formatDurationSeconds(lastQuizResult.timeTaken) },
          { label: "Skor Poin", value: `${lastQuizResult.rawPoints}/${lastQuizResult.maxPoints}` },
          { label: "Status", value: passed ? "Lolos Target" : "Evaluasi" },
        ],
        subtests: official?.subtests?.slice(0, 4).map((s) => ({
          label: s.label,
          value: `${s.points}/${s.maxPoints}`,
          passed: s.passed,
        })),
        format,
        footerNote: "karirfy-web.dewantaraproject-id.workers.dev",
        filename: `karirfy-${format}-${Date.now()}.png`,
      });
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
              className="spatial-popup-btn px-3 py-1.5 rounded-full text-xs font-semibold hidden sm:inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">{exporting ? "Merender..." : "Story 9:16"}</span>
            </button>

            <button
              type="button"
              disabled={exporting}
              onClick={() => void handleDownloadScoreCard("portrait")}
              className="px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 hover:opacity-90"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{exporting ? "Merender..." : "Kartu Skor"}</span>
            </button>

            <button
              type="button"
              onClick={closeQuizSession}
              aria-label="Tutup hasil"
              className="spatial-popup-btn w-8 h-8 rounded-full flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </>
      }
      overlayChildren={
        reportingQuestionId ? (
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
            onClick={() => setReportingQuestionId(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="web-report-question-title"
          >
            <div
              className="relative max-w-md w-full p-6 space-y-4 rounded-[28px] bg-white/95 dark:bg-[#16161a]/95 backdrop-blur-2xl border border-[var(--glass-border)] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="dynamic-island-specular-rim" />
              <div className="flex items-center justify-between">
                <h3 id="web-report-question-title" className="text-base font-bold text-[var(--text-primary)]">
                  Laporkan Soal Bermasalah
                </h3>
                <button
                  type="button"
                  onClick={() => setReportingQuestionId(null)}
                  className="inner-pseudo-glass w-8 h-8 rounded-full flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {!user ? (
                <p className="text-xs text-[var(--text-secondary)]">
                  Masuk dengan akun Karirfy terlebih dahulu untuk mengirim laporan perbaikan soal ke tim editorial.
                </p>
              ) : reportStatus === "sent" ? (
                <div className="space-y-3">
                  <p className="text-xs text-emerald-500 font-semibold">
                    Laporan berhasil dikirim ke antrean audit soal. Terima kasih atas masukan Anda.
                  </p>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => setReportingQuestionId(null)}
                      className="px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold"
                    >
                      Selesai
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="space-y-2">
                    {(Object.entries(REPORT_REASONS) as [keyof typeof REPORT_REASONS, string][]).map(
                      ([val, label]) => (
                        <label
                          key={val}
                          className="apple-sub-box p-3 flex items-center gap-2.5 text-xs text-[var(--text-primary)] cursor-pointer"
                        >
                          <input
                            type="radio"
                            name="web-report-reason"
                            checked={reportReason === val}
                            onChange={() => setReportReason(val)}
                          />
                          <span>{label}</span>
                        </label>
                      ),
                    )}
                  </div>
                  {reportStatus === "error" && (
                    <p className="text-xs text-red-600 dark:text-red-400">
                      Laporan belum terkirim. Pastikan soal berasal dari bank online dan koneksi stabil.
                    </p>
                  )}
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setReportingQuestionId(null)}
                      className="inner-pseudo-glass px-4 py-2 rounded-full text-xs font-semibold text-[var(--text-primary)]"
                    >
                      Batal
                    </button>
                    <button
                      type="button"
                      disabled={reportStatus === "saving"}
                      onClick={() => void handleSubmitReport()}
                      className="px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold"
                    >
                      {reportStatus === "saving" ? "Mengirim..." : "Kirim Laporan"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : null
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

              <div className="text-right">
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
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {official.subtests.map((sub) => {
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
                              sub.passed
                                ? "bg-emerald-400/20 text-emerald-200"
                                : "bg-amber-400/20 text-amber-200",
                            )}
                          >
                            {sub.passed ? "Memenuhi" : "Belum"}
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
                              sub.passed ? "bg-emerald-300" : "bg-amber-300",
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
                    {official.tierBenchmarks?.length ? (
                      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                        {official.tierBenchmarks.map((tier) => (
                          <span
                            key={tier.label}
                            className={cn(
                              "px-2.5 py-0.5 rounded-full text-[10px] font-bold border",
                              tier.reached
                                ? "bg-emerald-400/20 border-emerald-300/35 text-emerald-100"
                                : "bg-white/5 border-white/15 text-white/65",
                            )}
                          >
                            {tier.label}: {tier.reached ? "Memenuhi" : `Min ${tier.minPoints}`}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                )}
              </div>
            ) : null}
          </div>

          {/* SRS Graduation & Stage Advancement Banner */}
          {lastQuizResult.isMistakeDrill &&
            ((lastQuizResult.graduatedCount ?? 0) > 0 || (lastQuizResult.advancedCount ?? 0) > 0) && (
              <div className="apple-card p-4 flex flex-wrap items-center justify-between gap-3 border border-emerald-500/30">
                <div className="space-y-0.5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    Progres Bank Evaluasi SRS
                  </div>
                  <p className="text-xs font-semibold text-[var(--text-primary)]">
                    {(lastQuizResult.graduatedCount ?? 0) > 0 &&
                      `${lastQuizResult.graduatedCount} soal lulus permanen dari Bank Evaluasi. `}
                    {(lastQuizResult.advancedCount ?? 0) > 0 &&
                      `${lastQuizResult.advancedCount} soal naik ke tahap pengulangan berikutnya (+1/+3/+7 hari).`}
                  </p>
                </div>
              </div>
            )}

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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7 apple-card p-5 space-y-3">
              <h2 className="text-sm font-bold text-[var(--text-primary)]">Rincian per Topik</h2>
              <div className="space-y-2">
                {lastQuizResult.categoryBreakdown.map((item) => (
                  <div
                    key={item.type}
                    className="apple-sub-box p-3 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-bold text-[var(--text-primary)]">{item.type}</div>
                      <div className="text-[11px] text-[var(--text-tertiary)]">
                        {item.correct}/{item.total} benar
                        {item.avgSeconds ? ` · ${item.avgSeconds} dtk/soal` : ""}
                      </div>
                    </div>
                    <div className="text-sm font-bold amount text-[var(--text-primary)]">
                      {Math.round(item.percentage)}%
                    </div>
                  </div>
                ))}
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
                    <span>{forensic.slowestTopic ?? "Kecepatan Merata"}</span>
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
            </div>
          </div>

          {/* Pembahasan Lengkap */}
          <div className="apple-card p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-sm font-bold text-[var(--text-primary)]">
                Pembahasan &amp; Review ({filteredEntries.length} dari {lastQuizResult.questions.length} Soal)
              </h2>

              <div className="apple-segmented-track flex-wrap">
                {(
                  [
                    { id: "all", label: `Semua (${reviewEntries.length})` },
                    { id: "wrong", label: `Salah (${wrongCount})` },
                    { id: "flagged", label: `Ragu (${lastQuizResult.flaggedIndices.length})` },
                    { id: "slow", label: `Lambat (${slowCount})` },
                    { id: "empty", label: `Kosong (${emptyCount})` },
                    { id: "correct", label: `Benar (${correctCount})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setReviewFilter(tab.id);
                      setExpandedIdx(null);
                    }}
                    className={cn(
                      "apple-segmented-btn",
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
                    hasScores,
                    earnedPoints,
                    maxOptionPoints,
                    isCorrect,
                    isFlagged,
                    durationSec,
                    isSlow,
                  }) => {
                  const open = expandedIdx === idx;
                  const savedEntry = savedQuestionsMap[q.id];
                  const isBookmarked = Boolean(savedEntry?.isBookmarked);
                  const existingNote = savedEntry?.userNote || "";
                  return (
                    <div key={`${q.id}-${idx}`} className="apple-sub-box overflow-hidden">
                      <div className="p-4 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setExpandedIdx(open ? null : idx)}
                          className="flex-1 min-w-0 text-left"
                        >
                          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                            <span className="text-[var(--text-tertiary)]">
                              No. {idx + 1} · {q.type}
                            </span>
                            <span
                              className={cn(
                                "px-2 py-0.5 rounded-full text-[10px] amount",
                                isCorrect
                                  ? "bg-emerald-500/15 text-emerald-500 dark:text-emerald-400"
                                  : userAns
                                    ? hasScores && (earnedPoints ?? 0) >= 3
                                      ? "bg-amber-500/15 text-amber-500 dark:text-amber-300"
                                      : "bg-red-500/15 text-red-500 dark:text-red-400"
                                    : "bg-zinc-500/15 text-[var(--text-tertiary)]",
                              )}
                            >
                              {hasScores
                                ? userAns
                                  ? `${earnedPoints}/${maxOptionPoints} pt`
                                  : "Kosong (0 pt)"
                                : isCorrect
                                  ? "Benar"
                                  : userAns
                                    ? "Salah"
                                    : "Kosong"}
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
                          </div>
                          <div className="text-xs font-medium text-[var(--text-primary)] truncate mt-1">
                            {q.question}
                          </div>
                        </button>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleBookmark(q)}
                            title={isBookmarked ? "Hapus bookmark" : "Simpan ke Bank Evaluasi"}
                            className={cn(
                              "inner-pseudo-glass px-2.5 py-1 rounded-full text-[11px] font-semibold inline-flex items-center gap-1",
                              isBookmarked
                                ? "text-[var(--text-primary)]"
                                : "text-[var(--text-tertiary)]",
                            )}
                          >
                            <Bookmark className="w-3 h-3" />
                            <span className="hidden sm:inline">
                              {isBookmarked ? "Tersimpan" : "Simpan"}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setReportingQuestionId(q.id);
                              setReportReason("answer");
                              setReportStatus("idle");
                            }}
                            title="Laporkan soal bermasalah"
                            className="inner-pseudo-glass px-2.5 py-1 rounded-full text-[11px] font-semibold text-[var(--text-tertiary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1"
                          >
                            <Flag className="w-3 h-3" />
                            <span className="hidden md:inline">Laporkan</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setExpandedIdx(open ? null : idx)}
                            className="text-[11px] font-semibold text-[var(--text-secondary)] inline-flex items-center gap-1 pl-1"
                          >
                            <span>{open ? "Tutup" : "Bahas"}</span>
                            {open ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </div>
                      {open && (
                        <div className="px-4 pb-4 pt-3 border-t border-[var(--glass-border)] text-xs text-[var(--text-secondary)] space-y-3">
                          {(q.imageUrl || q.matrixData || q.visual) && (
                            <QuestionVisual question={q} theme={theme} />
                          )}
                          <QuestionDiscussion question={q} userAnswer={userAns} />

                          {/* Inline Evaluation Note */}
                          <div className="pt-2 border-t border-[var(--glass-border)]">
                            {editingNoteId === q.id ? (
                              <div className="flex flex-wrap items-center gap-2">
                                <input
                                  type="text"
                                  value={noteDraft}
                                  onChange={(e) => setNoteDraft(e.target.value)}
                                  placeholder="Tulis catatan evaluasi untuk pengulangan SRS..."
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
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </SpatialPopupSheet>
  );
};
