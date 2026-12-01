import React, { useEffect, useState } from "react";
import { Clock, Play, Trash2 } from "lucide-react";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { formatDurationSeconds } from "../../lib/utils";

export const SavedQuizDraftBanner: React.FC = () => {
  const { savedQuizDraft, activeQuiz, resumeSavedQuizDraft, discardSavedQuizDraft } =
    useKarirfyData();
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());

  const weekendDeadlineMs = savedQuizDraft?.config.weekendDeadline
    ? Date.parse(savedQuizDraft.config.weekendDeadline)
    : Number.NaN;
  const hasWeekendDeadline = Number.isFinite(weekendDeadlineMs);

  useEffect(() => {
    setConfirmDiscard(false);
  }, [savedQuizDraft?.sessionId, savedQuizDraft?.updatedAt]);

  useEffect(() => {
    if (!savedQuizDraft || activeQuiz || !hasWeekendDeadline) return;
    const syncNow = () => setNowMs(Date.now());
    syncNow();
    const timer = window.setInterval(syncNow, 1000);
    const onVisibility = () => {
      if (document.visibilityState === "visible") syncNow();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [savedQuizDraft, activeQuiz, hasWeekendDeadline]);

  if (!savedQuizDraft || activeQuiz || savedQuizDraft.questions.length === 0) return null;

  const answeredCount = savedQuizDraft.answers.filter(Boolean).length;
  const total = savedQuizDraft.questions.length;
  const liveRemainingSeconds = hasWeekendDeadline
    ? (() => {
        const untilDeadline = Math.max(0, Math.floor((weekendDeadlineMs - nowMs) / 1000));
        const storedRemaining =
          typeof savedQuizDraft.remainingSeconds === "number" && savedQuizDraft.remainingSeconds > 0
            ? savedQuizDraft.remainingSeconds
            : untilDeadline;
        return Math.min(storedRemaining, untilDeadline);
      })()
    : (savedQuizDraft.remainingSeconds ?? 0);
  const hasTimer =
    hasWeekendDeadline ||
    (savedQuizDraft.config.timeLimit > 0 &&
      typeof savedQuizDraft.remainingSeconds === "number" &&
      savedQuizDraft.remainingSeconds > 0);
  const weekendExpired = hasWeekendDeadline && liveRemainingSeconds <= 0;

  return (
    <div className="apple-card p-4 lg:px-5 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <div className="apple-sub-box w-9 h-9 rounded-xl flex items-center justify-center shrink-0">
          <Clock className="w-4 h-4 text-[var(--text-primary)]" />
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[var(--text-primary)] truncate">
              Sesi Tertunda: {savedQuizDraft.config.title || savedQuizDraft.config.category}
            </span>
            <span className="apple-sub-box px-2 py-0.5 rounded-full text-[10px] font-bold amount text-[var(--text-secondary)]">
              {answeredCount}/{total} terjawab
            </span>
            {hasTimer && (
              <span
                className={
                  weekendExpired
                    ? "px-2 py-0.5 rounded-full text-[10px] font-bold amount bg-red-500/15 border border-red-500/40 text-red-600 dark:text-red-300"
                    : "apple-sub-box px-2 py-0.5 rounded-full text-[10px] font-bold amount text-[var(--text-secondary)]"
                }
              >
                {weekendExpired
                  ? "Batas waktu habis"
                  : `Sisa ${formatDurationSeconds(liveRemainingSeconds)}`}
              </span>
            )}
          </div>
          <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">
            Progres jawaban tersimpan otomatis. Lanjutkan dari soal nomor{" "}
            {Math.min(savedQuizDraft.position + 1, total)} tanpa mengulang dari awal.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0 flex-nowrap">
        {confirmDiscard ? (
          <>
            <button
              type="button"
              onClick={() => setConfirmDiscard(false)}
              className="inner-pseudo-glass px-3 py-1.5 rounded-full text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] whitespace-nowrap shrink-0"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmDiscard(false);
                discardSavedQuizDraft();
              }}
              className="px-3 py-1.5 rounded-full border border-red-500/40 bg-red-500/15 text-red-600 dark:text-red-300 text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 hover:bg-red-500/20"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Yakin hapus?</span>
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmDiscard(true)}
            className="inner-pseudo-glass px-3 py-1.5 rounded-full text-[11px] font-semibold text-[var(--text-tertiary)] hover:text-red-600 dark:hover:text-red-400 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Hapus Draf</span>
          </button>
        )}
        <button
          type="button"
          onClick={resumeSavedQuizDraft}
          className="px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 hover:opacity-90"
        >
          <Play className="w-3.5 h-3.5" />
          <span>Lanjutkan Sesi</span>
        </button>
      </div>
    </div>
  );
};
