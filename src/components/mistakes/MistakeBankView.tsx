import React, { memo, useCallback, useDeferredValue, useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Flag,
  Play,
  Search,
  StickyNote,
  Trash2,
  X,
} from "lucide-react";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { useTheme } from "../../contexts/ThemeContext";
import { getDueMistakes, MAX_QUESTION_NOTE_LENGTH } from "../../lib/mistakeBankService";
import { findPrimaryModuleForMistake } from "../../lib/moduleRemediation";
import { studyTopicName } from "../../lib/studyPreparation";
import { cn } from "../../lib/utils";
import { QuestionDiscussion } from "../quiz/QuestionDiscussion";
import { QuestionReportModal } from "../quiz/QuestionReportModal";
import { QuestionStructuredStem } from "../quiz/QuestionStructuredStem";
import { QuestionVisual } from "../quiz/QuestionVisual";
import { RichMathText } from "../quiz/RichMathText";
import type { MistakeFailureReason, QuestionItem, SavedQuestionEntry, ThemeMode } from "../../types";

export interface MistakeBankViewProps {
  onOpenModule?: (moduleId: string) => void;
  embedded?: boolean;
}

type MistakeFilter = "due" | "all" | "bookmarked";
type SubFilter = "all" | "upcoming" | MistakeFailureReason;

const PAGE_SIZE = 24;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const FAILURE_REASON_LABEL: Record<MistakeFailureReason, string> = {
  wrong: "Jawaban Keliru",
  skipped: "Kosong",
  suboptimal_sjt: "Skor TKP/SJT < 5",
};

const FAILURE_REASON_TONE: Record<MistakeFailureReason, string> = {
  wrong: "bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/25",
  skipped: "bg-zinc-500/12 text-zinc-700 dark:text-zinc-300 border-zinc-500/25",
  suboptimal_sjt: "bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/25",
};

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--bg-card)]";

function formatShortDate(iso: string): string {
  const datePart = iso.slice(0, 10);
  const dt = new Date(`${datePart}T12:00:00`);
  if (Number.isNaN(dt.getTime())) return datePart;
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short" }).format(dt);
}

function getOverdueDays(nextReviewAt: string | undefined, todayISO: string): number {
  if (!nextReviewAt) return 0;
  const datePart = nextReviewAt.slice(0, 10);
  if (!ISO_DATE_RE.test(datePart) || datePart >= todayISO) return 0;
  const dueMs = Date.parse(`${datePart}T12:00:00Z`);
  const todayMs = Date.parse(`${todayISO}T12:00:00Z`);
  if (!Number.isFinite(dueMs) || !Number.isFinite(todayMs)) return 0;
  return Math.max(1, Math.round((todayMs - dueMs) / 86_400_000));
}

function compareDueEntries(a: SavedQuestionEntry, b: SavedQuestionEntry): number {
  const dateA = a.nextReviewAt ? a.nextReviewAt.slice(0, 10) : "";
  const dateB = b.nextReviewAt ? b.nextReviewAt.slice(0, 10) : "";
  if (dateA !== dateB) return dateA.localeCompare(dateB);
  const stageA = Math.max(0, Math.min(3, Math.floor(Number(a.srsStage) || 0)));
  const stageB = Math.max(0, Math.min(3, Math.floor(Number(b.srsStage) || 0)));
  if (stageA !== stageB) return stageA - stageB;
  return (b.wrongCount || 0) - (a.wrongCount || 0);
}

interface MistakeCardProps {
  entry: SavedQuestionEntry;
  isDueNow: boolean;
  todayISO: string;
  theme: ThemeMode;
  onToggleBookmark: (q: QuestionItem) => void;
  onSaveNote: (id: string, note: string, question: QuestionItem) => void;
  onRemoveEntry: (entry: SavedQuestionEntry) => void;
  onReport: (q: QuestionItem) => void;
  onStartSingle: (entry: SavedQuestionEntry, isDueReview: boolean) => void;
  onOpenModule?: (moduleId: string) => void;
}

const MistakeCard = memo(function MistakeCard({
  entry,
  isDueNow,
  todayISO,
  theme,
  onToggleBookmark,
  onSaveNote,
  onRemoveEntry,
  onReport,
  onStartSingle,
  onOpenModule,
}: MistakeCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [editingNote, setEditingNote] = useState(false);
  const [noteDraft, setNoteDraft] = useState("");
  const [noteSaved, setNoteSaved] = useState(false);
  const [confirmRemove, setConfirmRemove] = useState(false);

  useEffect(() => {
    if (!noteSaved) return;
    const t = window.setTimeout(() => setNoteSaved(false), 2200);
    return () => window.clearTimeout(t);
  }, [noteSaved]);

  useEffect(() => {
    if (!confirmRemove) return;
    const t = window.setTimeout(() => setConfirmRemove(false), 4000);
    return () => window.clearTimeout(t);
  }, [confirmRemove]);

  const topicLabel = useMemo(() => studyTopicName(entry.question.type || "Umum"), [entry.question.type]);
  const primaryModule = useMemo(
    () =>
      findPrimaryModuleForMistake(
        [entry.question.type, entry.question.category].filter(Boolean).join(" "),
        entry.question.question,
      ),
    [entry.question.type, entry.question.category, entry.question.question],
  );

  const overdueDays = isDueNow ? getOverdueDays(entry.nextReviewAt, todayISO) : 0;
  const safeStage = Math.max(0, Math.min(3, Math.floor(Number(entry.srsStage) || 0)));
  const failureReasonKey: MistakeFailureReason = entry.failureReason ?? "wrong";
  const hasVisual = Boolean(
    entry.question.imageUrl ||
      entry.question.matrixData ||
      entry.question.visual ||
      entry.question.digitSymbolData,
  );
  const shortStem = (entry.question.question || topicLabel).slice(0, 48).trim();
  const removeLabel = entry.isMistake
    ? "Hapus"
    : entry.isBookmarked
      ? "Hapus Bookmark"
      : "Hapus Catatan";

  const handleOpenNoteEditor = () => {
    setNoteDraft(entry.userNote || "");
    setEditingNote(true);
    setConfirmRemove(false);
  };

  const handleCommitNote = () => {
    onSaveNote(entry.id, noteDraft, entry.question);
    setEditingNote(false);
    setNoteSaved(true);
  };

  return (
    <article className="apple-card cv-auto p-4 sm:p-5 flex flex-col justify-between gap-3.5 min-w-0">
      <div className="min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] truncate">
            {topicLabel}
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            {entry.isMistake && (
              <span className="px-2 py-0.5 rounded-full bg-[var(--ctrl)] border border-[var(--glass-border)] text-[10px] font-bold text-[var(--text-secondary)] amount">
                Tahap SRS {safeStage}/3
              </span>
            )}
            <button
              type="button"
              onClick={() => onToggleBookmark(entry.question)}
              aria-pressed={entry.isBookmarked}
              aria-label={
                entry.isBookmarked
                  ? `Hapus bookmark soal ${shortStem}`
                  : `Simpan bookmark soal ${shortStem}`
              }
              title={entry.isBookmarked ? "Hapus bookmark" : "Bookmark soal"}
              className={cn(
                "min-w-[40px] min-h-[40px] sm:min-w-[30px] sm:min-h-[30px] rounded-full border inline-flex items-center justify-center transition-colors",
                FOCUS_RING,
                entry.isBookmarked
                  ? "bg-[var(--accent)] text-[var(--accent-ink)] border-transparent"
                  : "bg-[var(--ctrl)] text-[var(--text-tertiary)] border-[var(--glass-border)] hover:text-[var(--text-primary)]",
              )}
            >
              <Bookmark className={cn("w-3.5 h-3.5", entry.isBookmarked && "fill-current")} />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 mt-2">
          {entry.isMistake && (
            <span
              className={cn(
                "px-2.5 py-0.5 rounded-full border text-[10px] font-semibold",
                FAILURE_REASON_TONE[failureReasonKey],
              )}
            >
              {FAILURE_REASON_LABEL[failureReasonKey]}
            </span>
          )}
          {entry.isMistake && entry.wrongCount > 0 && (
            <span className="px-2.5 py-0.5 rounded-full bg-[var(--ctrl)] border border-[var(--glass-border)] text-[10px] font-semibold text-[var(--text-secondary)] amount">
              Salah {entry.wrongCount}x
            </span>
          )}
          {entry.isMistake && (
            <span
              className={cn(
                "px-2.5 py-0.5 rounded-full border text-[10px] font-semibold inline-flex items-center gap-1",
                overdueDays > 0
                  ? "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30"
                  : isDueNow
                    ? "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30"
                    : "bg-[var(--ctrl)] text-[var(--text-secondary)] border-[var(--glass-border)]",
              )}
            >
              <Clock className="w-2.5 h-2.5 shrink-0" />
              <span>
                {overdueDays > 0
                  ? `Terlambat ${overdueDays} hari`
                  : isDueNow
                    ? "Jatuh tempo hari ini"
                    : entry.nextReviewAt
                      ? `Ulangi ${formatShortDate(entry.nextReviewAt)}`
                      : "Terjadwal"}
              </span>
            </span>
          )}
          {!entry.isMistake && entry.graduatedAt && (
            <span className="px-2.5 py-0.5 rounded-full border bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30 text-[10px] font-semibold inline-flex items-center gap-1">
              <CheckCircle2 className="w-2.5 h-2.5 shrink-0" />
              <span>Lulus SRS</span>
            </span>
          )}
          {!entry.isMistake && !entry.isBookmarked && entry.userNote && (
            <span className="px-2.5 py-0.5 rounded-full bg-[var(--ctrl)] border border-[var(--glass-border)] text-[10px] font-semibold text-[var(--text-secondary)]">
              Catatan Tersimpan
            </span>
          )}
        </div>

        {expanded ? (
          <QuestionStructuredStem
            question={entry.question}
            className="text-sm font-medium text-[var(--text-primary)] mt-2.5 leading-relaxed"
          />
        ) : (
          <div className="text-sm font-semibold text-[var(--text-primary)] mt-2.5 leading-relaxed break-words line-clamp-3">
            <RichMathText text={entry.question.question} />
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 mt-3">
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            className={cn(
              "min-h-[40px] sm:min-h-[30px] px-3 py-1 rounded-full bg-[var(--ctrl)] border border-[var(--glass-border)] hover:border-[var(--line-strong)] text-[11px] font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors",
              FOCUS_RING,
            )}
          >
            {expanded ? (
              <ChevronUp className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 shrink-0" />
            )}
            <span>{expanded ? "Tutup Pembahasan" : "Lihat Soal & Pembahasan"}</span>
          </button>

          {primaryModule && onOpenModule && (
            <button
              type="button"
              onClick={() => onOpenModule(primaryModule.id)}
              title={`Buka ${primaryModule.title}`}
              className={cn(
                "min-h-[40px] sm:min-h-[30px] px-3 py-1 rounded-full bg-[var(--ctrl)] border border-[var(--glass-border)] hover:border-[var(--line-strong)] text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors",
                FOCUS_RING,
              )}
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>Pelajari Modul {String(primaryModule.moduleNumber).padStart(2, "0")}</span>
            </button>
          )}
        </div>

        {expanded && (
          <div className="mt-3 p-3.5 rounded-2xl apple-sub-box space-y-3 overflow-x-auto">
            {hasVisual && (
              <QuestionVisual
                question={entry.question}
                theme={theme}
                selected={entry.lastUserAnswer}
              />
            )}
            <QuestionDiscussion
              question={entry.question}
              userAnswer={entry.lastUserAnswer}
            />
          </div>
        )}

        {editingNote ? (
          <div className="mt-3 space-y-1.5">
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                autoFocus
                maxLength={MAX_QUESTION_NOTE_LENGTH}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setEditingNote(false);
                  } else if (e.key === "Enter") {
                    e.preventDefault();
                    handleCommitNote();
                  }
                }}
                aria-label={`Catatan pribadi untuk soal ${shortStem}`}
                placeholder="Tulis catatan kesalahan atau trik cepat..."
                className={cn(
                  "flex-1 min-w-0 min-h-[40px] sm:min-h-[32px] px-3 py-1.5 rounded-xl apple-sub-box text-xs text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none",
                  FOCUS_RING,
                )}
              />
              <button
                type="button"
                aria-label={`Simpan catatan soal ${shortStem}`}
                onClick={handleCommitNote}
                className={cn(
                  "min-w-[40px] min-h-[40px] sm:min-w-[32px] sm:min-h-[32px] px-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center justify-center shrink-0",
                  FOCUS_RING,
                )}
              >
                <Check className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label={`Batal ubah catatan soal ${shortStem}`}
                onClick={() => setEditingNote(false)}
                className={cn(
                  "min-w-[40px] min-h-[40px] sm:min-w-[32px] sm:min-h-[32px] px-2.5 rounded-xl bg-[var(--ctrl)] border border-[var(--glass-border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs font-bold inline-flex items-center justify-center shrink-0",
                  FOCUS_RING,
                )}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="flex items-center justify-between text-[10px] text-[var(--text-tertiary)] px-1">
              <span>Tekan Enter untuk simpan, Esc untuk batal</span>
              <span className="amount">
                {noteDraft.length}/{MAX_QUESTION_NOTE_LENGTH}
              </span>
            </div>
          </div>
        ) : (
          (entry.userNote || noteSaved) && (
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-secondary)]">
              {entry.userNote ? (
                <span className="break-words">
                  <strong className="text-[var(--text-primary)]">Catatan:</strong> {entry.userNote}
                </span>
              ) : (
                <span className="text-[var(--text-tertiary)]">Catatan dihapus</span>
              )}
              {noteSaved && (
                <span
                  role="status"
                  className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 shrink-0"
                >
                  Tersimpan
                </span>
              )}
            </div>
          )
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--glass-border)]">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleOpenNoteEditor}
            aria-label={`Ubah catatan untuk soal ${shortStem}`}
            className={cn(
              "min-h-[40px] sm:min-h-[30px] px-2.5 py-1 rounded-full bg-[var(--ctrl)] border border-[var(--glass-border)] hover:border-[var(--line-strong)] text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 transition-colors",
              FOCUS_RING,
            )}
          >
            <StickyNote className="w-3 h-3 shrink-0" />
            <span>Catatan</span>
          </button>

          <button
            type="button"
            onClick={() => onReport(entry.question)}
            aria-label={`Laporkan soal ${shortStem}`}
            className={cn(
              "min-h-[40px] sm:min-h-[30px] px-2.5 py-1 rounded-full bg-[var(--ctrl)] border border-[var(--glass-border)] hover:border-[var(--line-strong)] text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 transition-colors",
              FOCUS_RING,
            )}
          >
            <Flag className="w-3 h-3 shrink-0" />
            <span>Laporkan</span>
          </button>

          {confirmRemove ? (
            <div className="inline-flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setConfirmRemove(false);
                  onRemoveEntry(entry);
                }}
                aria-label={`Konfirmasi ${removeLabel.toLowerCase()} soal ${shortStem}`}
                className={cn(
                  "min-h-[40px] sm:min-h-[30px] px-2.5 py-1 rounded-full bg-rose-600 text-white text-[11px] font-bold inline-flex items-center gap-1",
                  FOCUS_RING,
                )}
              >
                <Trash2 className="w-3 h-3 shrink-0" />
                <span>Yakin hapus?</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmRemove(false)}
                aria-label={`Batal hapus soal ${shortStem}`}
                className={cn(
                  "min-h-[40px] sm:min-h-[30px] px-2.5 py-1 rounded-full bg-[var(--ctrl)] border border-[var(--glass-border)] text-[11px] font-semibold text-[var(--text-secondary)]",
                  FOCUS_RING,
                )}
              >
                Batal
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmRemove(true)}
              aria-label={`${removeLabel} untuk soal ${shortStem}`}
              className={cn(
                "min-h-[40px] sm:min-h-[30px] px-2.5 py-1 rounded-full bg-[var(--ctrl)] border border-[var(--glass-border)] hover:border-rose-500/40 text-[11px] font-semibold text-[var(--text-secondary)] hover:text-rose-700 dark:hover:text-rose-300 inline-flex items-center gap-1 transition-colors",
                FOCUS_RING,
              )}
            >
              <Trash2 className="w-3 h-3 shrink-0" />
              <span>{removeLabel}</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => onStartSingle(entry, isDueNow)}
          className={cn(
            "min-h-[40px] sm:min-h-[30px] px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] font-bold inline-flex items-center justify-center gap-1.5 shrink-0",
            FOCUS_RING,
          )}
        >
          <Play className="w-3 h-3 shrink-0" />
          <span>{isDueNow ? "Review Jatuh Tempo" : "Latihan Bebas"}</span>
        </button>
      </div>
    </article>
  );
});

export const MistakeBankView: React.FC<MistakeBankViewProps> = ({
  onOpenModule,
  embedded = false,
}) => {
  const {
    savedQuestionsMap,
    todayISO,
    toggleBookmark,
    updateQuestionNote,
    removeMistake,
    startQuizSession,
  } = useKarirfyData();
  const { theme } = useTheme();

  const [filter, setFilter] = useState<MistakeFilter>("due");
  const [subFilter, setSubFilter] = useState<SubFilter>("all");
  const [topicFilter, setTopicFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [reportingQuestion, setReportingQuestion] = useState<QuestionItem | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filter, subFilter, topicFilter, deferredSearch]);

  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(null), 5000);
    return () => window.clearTimeout(t);
  }, [notice]);

  const allEntries = useMemo(
    () =>
      Object.values(savedQuestionsMap || {}).filter(
        (e): e is SavedQuestionEntry => Boolean(e && e.question),
      ),
    [savedQuestionsMap],
  );

  const dueEntries = useMemo(
    () => getDueMistakes(allEntries, todayISO).sort(compareDueEntries),
    [allEntries, todayISO],
  );
  const dueIdSet = useMemo(() => new Set(dueEntries.map((e) => e.id)), [dueEntries]);

  const { allMistakes, bookmarkedEntries, upcomingEntries, nextScheduledDate } = useMemo(() => {
    const mistakes: SavedQuestionEntry[] = [];
    const bookmarked: SavedQuestionEntry[] = [];
    const upcoming: SavedQuestionEntry[] = [];
    let earliestUpcoming: string | null = null;

    for (const entry of allEntries) {
      if (entry.isMistake) {
        mistakes.push(entry);
        if (!dueIdSet.has(entry.id)) {
          upcoming.push(entry);
          const datePart = entry.nextReviewAt?.slice(0, 10);
          if (datePart && ISO_DATE_RE.test(datePart)) {
            if (!earliestUpcoming || datePart < earliestUpcoming) {
              earliestUpcoming = datePart;
            }
          }
        }
      }
      if (entry.isBookmarked || (!entry.isMistake && Boolean(entry.userNote))) {
        bookmarked.push(entry);
      }
    }

    mistakes.sort((a, b) => {
      const aDue = dueIdSet.has(a.id);
      const bDue = dueIdSet.has(b.id);
      if (aDue !== bDue) return aDue ? -1 : 1;
      return compareDueEntries(a, b);
    });
    bookmarked.sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));

    return {
      allMistakes: mistakes,
      bookmarkedEntries: bookmarked,
      upcomingEntries: upcoming,
      nextScheduledDate: earliestUpcoming,
    };
  }, [allEntries, dueIdSet]);

  const tabBaseEntries = useMemo(() => {
    if (filter === "due") return dueEntries;
    if (filter === "bookmarked") return bookmarkedEntries;
    return allMistakes;
  }, [filter, dueEntries, bookmarkedEntries, allMistakes]);

  const availableTopics = useMemo(() => {
    const set = new Set<string>();
    for (const entry of tabBaseEntries) {
      if (entry.question.type) set.add(entry.question.type);
    }
    return Array.from(set).sort((a, b) => studyTopicName(a).localeCompare(studyTopicName(b)));
  }, [tabBaseEntries]);

  useEffect(() => {
    if (topicFilter !== "all" && !availableTopics.includes(topicFilter)) {
      setTopicFilter("all");
    }
  }, [availableTopics, topicFilter]);

  const handleSelectTab = (nextTab: MistakeFilter) => {
    setFilter(nextTab);
    if (nextTab !== "all" && subFilter === "upcoming") {
      setSubFilter("all");
    }
    if (nextTab === "bookmarked") {
      setSubFilter("all");
    }
  };

  const visibleEntries = useMemo(() => {
    const q = deferredSearch.trim().toLowerCase();
    return tabBaseEntries.filter((entry) => {
      if (topicFilter !== "all" && entry.question.type !== topicFilter) return false;
      if (filter !== "bookmarked" && subFilter !== "all") {
        if (subFilter === "upcoming") {
          if (dueIdSet.has(entry.id)) return false;
        } else {
          const reason = entry.failureReason ?? "wrong";
          if (reason !== subFilter) return false;
        }
      }
      if (!q) return true;
      const typeDisplay = studyTopicName(entry.question.type || "").toLowerCase();
      return (
        (entry.question.question || "").toLowerCase().includes(q) ||
        (entry.question.type || "").toLowerCase().includes(q) ||
        (entry.question.category || "").toLowerCase().includes(q) ||
        typeDisplay.includes(q) ||
        (entry.userNote || "").toLowerCase().includes(q)
      );
    });
  }, [tabBaseEntries, topicFilter, filter, subFilter, dueIdSet, deferredSearch]);

  const paginatedEntries = useMemo(
    () => visibleEntries.slice(0, visibleCount),
    [visibleEntries, visibleCount],
  );

  const startDrill = useCallback(
    (entries: SavedQuestionEntry[], isDueReview: boolean) => {
      const batch = entries.slice(0, 25);
      if (!batch.length) return;
      const shouldAdvanceSrs = isDueReview && batch.some((e) => e.isMistake && dueIdSet.has(e.id));
      startQuizSession({
        category: "Evaluasi SRS",
        title: shouldAdvanceSrs
          ? `Review Jatuh Tempo SRS (${batch.length} Soal)`
          : `Latihan Ulang Bank Evaluasi (${batch.length} Soal)`,
        totalQuestions: batch.length,
        timeLimit: Math.max(10, Math.round(batch.length * 1.2)),
        source: "exercise",
        customQuestions: batch.map((e) => e.question),
        isMistakeDrill: shouldAdvanceSrs,
      });
    },
    [dueIdSet, startQuizSession],
  );

  const handleStartSingle = useCallback(
    (entry: SavedQuestionEntry, isDueReview: boolean) => {
      startDrill([entry], isDueReview);
    },
    [startDrill],
  );

  const handleSaveNote = useCallback(
    (id: string, note: string, question: QuestionItem) => {
      updateQuestionNote(id, note, question);
    },
    [updateQuestionNote],
  );

  const handleRemoveEntry = useCallback(
    (entry: SavedQuestionEntry) => {
      if (entry.isMistake) {
        const retainedInBookmarks = entry.isBookmarked || Boolean(entry.userNote);
        removeMistake(entry.id);
        setNotice(
          retainedInBookmarks
            ? "Butir dihapus dari antrean SRS dan tetap tersimpan di tab Bookmark & Catatan."
            : "Butir evaluasi dihapus dari Bank Kesalahan.",
        );
        return;
      }
      if (entry.isBookmarked) {
        const hasNote = Boolean(entry.userNote);
        toggleBookmark(entry.question);
        setNotice(
          hasNote
            ? "Bookmark dihapus. Soal tetap tampil di Bookmark & Catatan karena masih memiliki catatan."
            : "Bookmark dihapus dari daftar tersimpan.",
        );
        return;
      }
      if (entry.userNote) {
        updateQuestionNote(entry.id, "", entry.question);
        setNotice("Catatan dihapus dari daftar tersimpan.");
      }
    },
    [removeMistake, toggleBookmark, updateQuestionNote],
  );

  const hasActiveNarrowing =
    deferredSearch.trim().length > 0 || topicFilter !== "all" || subFilter !== "all";

  const resetFilters = () => {
    setSearch("");
    setTopicFilter("all");
    setSubFilter("all");
  };

  return (
    <div className="space-y-4 sm:space-y-5 min-w-0">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
        <div className="min-w-0">
          {embedded ? (
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              Bank Evaluasi &amp; Spaced Repetition (SRS)
            </h2>
          ) : (
            <h1 className="text-xl font-bold text-[var(--text-primary)]">
              Bank Evaluasi &amp; Spaced Repetition (SRS)
            </h1>
          )}
          <p className="text-xs text-[var(--text-tertiary)] mt-1">
            {dueEntries.length} soal jatuh tempo · {bookmarkedEntries.length} bookmark &amp; catatan · Jadwal SRS 4 tahap (+1 hr, +3 hr, +7 hr, lalu lulus)
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
          <div className="relative w-full sm:w-56">
            <Search className="w-3.5 h-3.5 text-[var(--text-tertiary)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Cari soal, topik, atau catatan di Bank Evaluasi"
              placeholder="Cari soal atau catatan..."
              className={cn(
                "w-full min-h-[40px] sm:min-h-[36px] pl-8 pr-9 py-2 rounded-full apple-sub-box text-xs text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none",
                FOCUS_RING,
              )}
            />
            {search.length > 0 && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Hapus kata kunci pencarian"
                className={cn(
                  "absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full inline-flex items-center justify-center text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--ctrl)]",
                  FOCUS_RING,
                )}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            disabled={visibleEntries.length === 0}
            onClick={() => startDrill(visibleEntries, filter === "due")}
            className={cn(
              "min-h-[40px] sm:min-h-[36px] px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-40 shrink-0",
              FOCUS_RING,
            )}
          >
            <Play className="w-3.5 h-3.5 shrink-0" />
            <span>
              {filter === "due"
                ? `Review Jatuh Tempo (${Math.min(25, visibleEntries.length)})`
                : `Latihan Bebas (${Math.min(25, visibleEntries.length)})`}
            </span>
          </button>
        </div>
      </div>

      {/* Primary Segmented Filter + Topic Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 min-w-0">
        <div
          role="tablist"
          aria-label="Kategori Bank Evaluasi"
          className="apple-segmented-track max-w-full overflow-x-auto no-scrollbar"
        >
          {[
            { id: "due" as const, label: `Jatuh Tempo (${dueEntries.length})` },
            { id: "all" as const, label: `Semua Evaluasi (${allMistakes.length})` },
            { id: "bookmarked" as const, label: `Bookmark & Catatan (${bookmarkedEntries.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => handleSelectTab(tab.id)}
              className={cn(
                "apple-segmented-btn min-h-[40px] sm:min-h-[30px]",
                FOCUS_RING,
                filter === tab.id && "apple-segmented-btn-active",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {availableTopics.length > 1 && (
          <select
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
            aria-label="Filter berdasarkan topik"
            className={cn(
              "w-full sm:w-auto sm:max-w-[240px] min-h-[40px] sm:min-h-[34px] px-3 py-1.5 rounded-full apple-sub-box text-xs text-[var(--text-primary)] focus:outline-none",
              FOCUS_RING,
            )}
          >
            <option value="all">Semua Topik ({availableTopics.length})</option>
            {availableTopics.map((topic) => (
              <option key={topic} value={topic}>
                {studyTopicName(topic)}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Reason / Schedule Chips */}
      {filter !== "bookmarked" && tabBaseEntries.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter alasan atau jadwal">
          {(
            [
              { id: "all" as const, label: "Semua" },
              ...(filter === "all"
                ? [{ id: "upcoming" as const, label: `Terjadwal (${upcomingEntries.length})` }]
                : []),
              { id: "wrong" as const, label: "Jawaban Keliru" },
              { id: "skipped" as const, label: "Kosong" },
              { id: "suboptimal_sjt" as const, label: "TKP/SJT < 5" },
            ] as Array<{ id: SubFilter; label: string }>
          ).map((chip) => (
            <button
              key={chip.id}
              type="button"
              aria-pressed={subFilter === chip.id}
              onClick={() => setSubFilter(chip.id)}
              className={cn(
                "min-h-[36px] sm:min-h-[28px] px-3 py-1 rounded-full text-[11px] font-semibold border transition-colors",
                FOCUS_RING,
                subFilter === chip.id
                  ? "bg-[var(--accent)] text-[var(--accent-ink)] border-transparent"
                  : "bg-[var(--ctrl)] text-[var(--text-secondary)] border-[var(--glass-border)] hover:text-[var(--text-primary)]",
              )}
            >
              {chip.label}
            </button>
          ))}
        </div>
      )}

      {notice && (
        <div
          role="status"
          className="apple-sub-box px-4 py-2.5 flex items-center justify-between gap-3 text-xs text-[var(--text-primary)]"
        >
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Tutup pemberitahuan"
            className={cn(
              "w-7 h-7 rounded-full inline-flex items-center justify-center text-[var(--text-tertiary)] hover:text-[var(--text-primary)] shrink-0",
              FOCUS_RING,
            )}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {visibleEntries.length === 0 ? (
        <div className="apple-card p-7 sm:p-8 text-center space-y-2.5">
          {hasActiveNarrowing && tabBaseEntries.length > 0 ? (
            <>
              <p className="text-sm font-bold text-[var(--text-primary)]">
                Tidak ada soal yang cocok dengan filter aktif
              </p>
              <p className="text-xs text-[var(--text-tertiary)] max-w-md mx-auto">
                Coba ubah kata kunci pencarian, pilihan topik, atau chip filter untuk melihat {tabBaseEntries.length} butir yang tersedia pada tab ini.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={resetFilters}
                  className={cn(
                    "min-h-[40px] sm:min-h-[34px] px-4 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold",
                    FOCUS_RING,
                  )}
                >
                  Reset Filter
                </button>
              </div>
            </>
          ) : filter === "due" && allMistakes.length > 0 ? (
            <>
              <p className="text-sm font-bold text-[var(--text-primary)]">
                Semua review jatuh tempo hari ini sudah tuntas
              </p>
              <p className="text-xs text-[var(--text-tertiary)] max-w-md mx-auto">
                Masih ada {upcomingEntries.length} soal terjadwal pada tahap SRS berikutnya
                {nextScheduledDate ? ` (jadwal terdekat ${formatShortDate(nextScheduledDate)})` : ""}.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => handleSelectTab("all")}
                  className={cn(
                    "min-h-[40px] sm:min-h-[34px] px-4 py-1.5 rounded-full bg-[var(--ctrl)] border border-[var(--glass-border)] text-xs font-bold text-[var(--text-primary)]",
                    FOCUS_RING,
                  )}
                >
                  Lihat Semua Evaluasi ({allMistakes.length})
                </button>
              </div>
            </>
          ) : filter === "bookmarked" ? (
            <>
              <p className="text-sm font-bold text-[var(--text-primary)]">
                Belum ada bookmark atau catatan pribadi
              </p>
              <p className="text-xs text-[var(--text-tertiary)] max-w-md mx-auto">
                Tandai soal penting dengan ikon bookmark atau tambahkan catatan saat pembahasan agar mudah dibuka ulang di sini.
              </p>
            </>
          ) : (
            <>
              <p className="text-sm font-bold text-[var(--text-primary)]">
                Bank Evaluasi masih bersih
              </p>
              <p className="text-xs text-[var(--text-tertiary)] max-w-md mx-auto">
                Setiap jawaban salah, kosong, atau TKP/SJT di bawah poin maksimal otomatis masuk ke sini dan naik tahap saat dijawab tepat pada jadwal jatuh tempo.
              </p>
            </>
          )}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
            {paginatedEntries.map((entry) => (
              <MistakeCard
                key={entry.id}
                entry={entry}
                isDueNow={entry.isMistake && dueIdSet.has(entry.id)}
                todayISO={todayISO}
                theme={theme}
                onToggleBookmark={toggleBookmark}
                onSaveNote={handleSaveNote}
                onRemoveEntry={handleRemoveEntry}
                onReport={setReportingQuestion}
                onStartSingle={handleStartSingle}
                onOpenModule={onOpenModule}
              />
            ))}
          </div>

          {visibleEntries.length > visibleCount && (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className={cn(
                  "min-h-[40px] sm:min-h-[36px] px-5 py-2 rounded-full bg-[var(--ctrl)] border border-[var(--glass-border)] hover:border-[var(--line-strong)] text-xs font-bold text-[var(--text-primary)] transition-colors",
                  FOCUS_RING,
                )}
              >
                Tampilkan lebih banyak ({visibleEntries.length - visibleCount} tersisa)
              </button>
            </div>
          )}
        </>
      )}

      <QuestionReportModal
        question={reportingQuestion}
        onClose={() => setReportingQuestion(null)}
      />
    </div>
  );
};
