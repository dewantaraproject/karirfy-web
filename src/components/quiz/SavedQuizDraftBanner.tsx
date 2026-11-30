import React from "react";
import { Clock, Play, Trash2 } from "lucide-react";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { formatDurationSeconds } from "../../lib/utils";

export const SavedQuizDraftBanner: React.FC = () => {
  const { savedQuizDraft, activeQuiz, resumeSavedQuizDraft, discardSavedQuizDraft } =
    useKarirfyData();

  if (!savedQuizDraft || activeQuiz || savedQuizDraft.questions.length === 0) return null;

  const answeredCount = savedQuizDraft.answers.filter(Boolean).length;
  const total = savedQuizDraft.questions.length;
  const hasTimer =
    savedQuizDraft.config.timeLimit > 0 &&
    typeof savedQuizDraft.remainingSeconds === "number" &&
    savedQuizDraft.remainingSeconds > 0;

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
              <span className="apple-sub-box px-2 py-0.5 rounded-full text-[10px] font-bold amount text-[var(--text-secondary)]">
                Sisa {formatDurationSeconds(savedQuizDraft.remainingSeconds ?? 0)}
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
        <button
          type="button"
          onClick={discardSavedQuizDraft}
          className="inner-pseudo-glass px-3 py-1.5 rounded-full text-[11px] font-semibold text-[var(--text-tertiary)] hover:text-red-600 dark:hover:text-red-400 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Hapus Draf</span>
        </button>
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
