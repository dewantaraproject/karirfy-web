import React, { useEffect, useRef, useState } from "react";
import { CheckCircle2, Flag, LogIn, X } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useModalDialog } from "../../hooks/useModalDialog";
import {
  MAX_REPORT_NOTE_LENGTH,
  QUESTION_REPORT_REASONS,
  submitQuestionReport,
  type QuestionReportReason,
} from "../../lib/questionReportService";
import type { QuestionItem } from "../../types";

interface QuestionReportModalProps {
  question: QuestionItem | null;
  eventId?: string | null;
  onClose: () => void;
  onNavigateLogin?: () => void;
}

export const QuestionReportModal: React.FC<QuestionReportModalProps> = ({
  question,
  eventId,
  onClose,
  onNavigateLogin,
}) => {
  const { user, isGuest, exitGuestMode } = useAuth();
  const [reason, setReason] = useState<QuestionReportReason>("answer");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "sent" | "error">("idle");
  const activeQuestionIdRef = useRef<string | null>(question?.id ?? null);
  activeQuestionIdRef.current = question?.id ?? null;

  const open = Boolean(question);
  const signedIn = Boolean(user && !isGuest);
  const isSaving = status === "saving";
  const handleRequestClose = () => {
    if (status === "saving") return;
    onClose();
  };
  const dialogRef = useModalDialog({ open, onClose: handleRequestClose });

  useEffect(() => {
    return () => {
      activeQuestionIdRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!question?.id) return;
    setReason("answer");
    setNote("");
    setStatus("idle");
  }, [question?.id]);

  if (!question) return null;

  const handleGoToLogin = () => {
    if (isSaving) return;
    onClose();
    if (onNavigateLogin) {
      onNavigateLogin();
      return;
    }
    if (isGuest) {
      exitGuestMode();
    }
    if (typeof window !== "undefined") {
      window.location.assign("/login");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signedIn || status === "saving") return;
    const submittedQuestionId = question.id;
    setStatus("saving");
    try {
      const result = await submitQuestionReport({
        question,
        reason,
        note,
        eventId,
      });
      if (activeQuestionIdRef.current !== submittedQuestionId) return;
      setStatus(result.ok ? "sent" : "error");
    } catch {
      if (activeQuestionIdRef.current !== submittedQuestionId) return;
      setStatus("error");
    }
  };

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
      onClick={handleRequestClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="question-report-modal-title"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="dynamic-island-shell relative max-w-[440px] w-full p-4 sm:p-5 space-y-3.5 focus:outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="dynamic-island-specular-rim" />
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              <Flag className="w-3 h-3" />
              <span className="truncate">{question.type}</span>
            </div>
            <h3
              id="question-report-modal-title"
              className="text-sm font-bold text-[var(--text-primary)] mt-0.5"
            >
              Laporkan Soal Bermasalah
            </h3>
          </div>
          <button
            type="button"
            disabled={isSaving}
            onClick={handleRequestClose}
            aria-label="Tutup dialog laporan soal"
            className="inner-pseudo-glass w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-40"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {!signedIn ? (
          <div className="space-y-3.5">
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Pelaporan soal memerlukan akun Karirfy agar antrean audit tetap bersih dari spam dan tim editorial dapat menindaklanjuti masukan Anda.
            </p>
            <div className="flex items-center justify-end gap-2 flex-nowrap pt-0.5">
              <button
                type="button"
                onClick={onClose}
                className="inner-pseudo-glass px-3.5 py-1.5 rounded-full text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap shrink-0"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={handleGoToLogin}
                className="px-4 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 hover:opacity-90"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Masuk Akun</span>
              </button>
            </div>
          </div>
        ) : status === "sent" ? (
          <div className="space-y-3.5">
            <div
              role="status"
              className="apple-sub-box p-3 flex items-start gap-2.5 text-xs text-emerald-700 dark:text-emerald-400"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Laporan berhasil dikirim ke antrean audit soal. Terima kasih sudah membantu menjaga akurasi bank soal Karirfy.
              </span>
            </div>
            <div className="flex items-center justify-end flex-nowrap pt-0.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold whitespace-nowrap shrink-0"
              >
                Selesai
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <fieldset>
              <legend className="text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                Apa yang perlu diperiksa?
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {(
                  Object.entries(QUESTION_REPORT_REASONS) as [QuestionReportReason, string][]
                ).map(([value, label]) => (
                  <label
                    key={value}
                    className={`apple-sub-box px-3 py-2 flex items-center gap-2 text-xs text-[var(--text-primary)] cursor-pointer transition-colors ${
                      reason === value ? "ring-1 ring-[var(--accent)]/40" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="question-report-reason"
                      value={value}
                      checked={reason === value}
                      disabled={status === "saving"}
                      onChange={() => setReason(value)}
                      className="shrink-0"
                    />
                    <span className="leading-snug">{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <label
                  htmlFor="question-report-note"
                  className="font-semibold text-[var(--text-secondary)]"
                >
                  Catatan tambahan (opsional)
                </label>
                <span className="text-[var(--text-tertiary)] amount">
                  {note.length}/{MAX_REPORT_NOTE_LENGTH}
                </span>
              </div>
              <textarea
                id="question-report-note"
                rows={2}
                maxLength={MAX_REPORT_NOTE_LENGTH}
                value={note}
                disabled={status === "saving"}
                onChange={(e) => setNote(e.target.value.slice(0, MAX_REPORT_NOTE_LENGTH))}
                placeholder="Contoh: hasil hitungan seharusnya 48, atau opsi B dan D sama"
                className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--glass-border)] px-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none resize-none"
              />
            </div>

            {status === "error" && (
              <p role="alert" className="text-xs text-red-600 dark:text-red-400">
                Laporan belum terkirim. Periksa koneksi internet Anda lalu coba kirim ulang.
              </p>
            )}

            <div className="flex items-center justify-end gap-2 flex-nowrap pt-0.5">
              <button
                type="button"
                onClick={handleRequestClose}
                disabled={isSaving}
                className="inner-pseudo-glass px-3.5 py-1.5 rounded-full text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap shrink-0"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={status === "saving"}
                className="px-4 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold whitespace-nowrap shrink-0 hover:opacity-90 disabled:opacity-50"
              >
                {status === "saving" ? "Mengirim..." : "Kirim Laporan"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
