import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  RotateCcw,
  Timer,
  Trophy,
  Zap,
} from "lucide-react";
import { themeQuestionSvg } from "../../lib/questionSvg";
import { ModuleRichMarkdown, renderInlineMarkdown } from "./ModuleRichMarkdown";
import { cn } from "../../lib/utils";
import type {
  LearningModule,
  ModulePhaseTone,
  ModulePracticeQuestion,
} from "../../types/modules";

const OPTION_LETTERS = ["A", "B", "C", "D", "E"] as const;

export interface ModuleDrillArenaProps {
  module: LearningModule;
  heroTone: ModulePhaseTone;
  theme: "light" | "dark";
  onRecordMistake: (q: ModulePracticeQuestion, chosenText: string) => void;
  onCompleteMastery: (firstPassPct: number) => void;
  onExitDrill: () => void;
}

function buildCombinedDrillDeck(
  mod: LearningModule,
  includeDissectedExamples: boolean,
): ModulePracticeQuestion[] {
  const base: ModulePracticeQuestion[] = [...(mod.questions ?? [])];
  if (!includeDissectedExamples) return base;

  const extra: ModulePracticeQuestion[] = [];
  mod.sections.forEach((sec, sIdx) => {
    (sec.examples ?? []).forEach((ex, exIdx) => {
      if (!ex.options || ex.options.length < 4) return;
      const bestOpt =
        ex.options.find((o) => o.isCorrect) ??
        [...ex.options].sort((a, b) => (b.score ?? 0) - (a.score ?? 0))[0];
      if (!bestOpt) return;
      extra.push({
        id: `drill-ex-${sIdx}-${exIdx}`,
        difficulty: "Menengah",
        question: ex.problem,
        imageUrl: ex.imageUrl,
        options: ex.options.map((o) => o.text),
        correctAnswer: bestOpt.text,
        ruleReference: ex.sourceBadge || sec.title,
        explanation: `${ex.steps.join(" ")} ${ex.shortcutNote ? `Trik: ${ex.shortcutNote}` : ""}`.trim(),
      });
    });
  });
  return [...base, ...extra];
}

export const ModuleDrillArena: React.FC<ModuleDrillArenaProps> = ({
  module,
  heroTone,
  theme,
  onRecordMistake,
  onCompleteMastery,
  onExitDrill,
}) => {
  const hasExampleDecks = useMemo(
    () =>
      module.sections.some((sec) =>
        (sec.examples ?? []).some((ex) => (ex.options?.length ?? 0) >= 4),
      ),
    [module.sections],
  );

  const [mixExamples, setMixExamples] = useState(hasExampleDecks);
  const deck = useMemo(
    () => buildCombinedDrillDeck(module, mixExamples),
    [module, mixExamples],
  );

  const [queue, setQueue] = useState<ModulePracticeQuestion[]>(deck);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);
  const [firstWrongIds, setFirstWrongIds] = useState<Record<string, boolean>>({});
  const [attemptedIds, setAttemptedIds] = useState<Record<string, boolean>>({});
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [streak, setStreak] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [cardSeconds, setCardSeconds] = useState(0);
  const [cardViews, setCardViews] = useState<Record<string, number>>({});
  const [completionReported, setCompletionReported] = useState(false);

  const resetDrill = (nextDeck: ModulePracticeQuestion[]) => {
    setQueue(nextDeck);
    setMasteredIds([]);
    setFirstWrongIds({});
    setAttemptedIds({});
    setTotalAttempts(0);
    setStreak(0);
    setSelectedOpt(null);
    setChecked(false);
    setCardSeconds(0);
    setCardViews({});
    setCompletionReported(false);
  };

  useEffect(() => {
    resetDrill(deck);
  }, [deck]);

  const currentCard = queue[0] ?? null;

  useEffect(() => {
    if (!currentCard || checked) return;
    const timer = window.setInterval(() => {
      setCardSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [currentCard?.id, checked, queue.length]);

  const masteredCount = masteredIds.length;
  const totalDeck = deck.length;
  const pct = totalDeck ? Math.round((masteredCount / totalDeck) * 100) : 0;
  const firstPassPct = totalDeck
    ? Math.max(
        0,
        Math.round(((totalDeck - Object.keys(firstWrongIds).length) / totalDeck) * 100),
      )
    : 100;

  useEffect(() => {
    if (totalDeck > 0 && queue.length === 0 && !completionReported) {
      setCompletionReported(true);
      onCompleteMastery(firstPassPct);
    }
  }, [totalDeck, queue.length, completionReported, firstPassPct, onCompleteMastery]);

  const handleChooseOption = (opt: string) => {
    if (!currentCard || checked) return;
    setSelectedOpt(opt);
    setChecked(true);
    setTotalAttempts((n) => n + 1);
    const isFirstTry = !attemptedIds[currentCard.id];
    if (isFirstTry) {
      setAttemptedIds((prev) => ({ ...prev, [currentCard.id]: true }));
      if (opt !== currentCard.correctAnswer) {
        setFirstWrongIds((prev) => ({ ...prev, [currentCard.id]: true }));
      }
    }
    if (opt === currentCard.correctAnswer) {
      setStreak((s) => s + 1);
      setMasteredIds((prev) =>
        prev.includes(currentCard.id) ? prev : [...prev, currentCard.id],
      );
    } else {
      setStreak(0);
      onRecordMistake(currentCard, opt);
    }
  };

  const handleAdvance = () => {
    if (!currentCard || !checked) return;
    const isCorrect = selectedOpt === currentCard.correctAnswer;
    if (!isCorrect) {
      setCardViews((prev) => ({
        ...prev,
        [currentCard.id]: (prev[currentCard.id] ?? 0) + 1,
      }));
    }
    const rest = queue.slice(1);
    const nextQueue = isCorrect ? rest : [...rest, currentCard];
    setQueue(nextQueue);
    setSelectedOpt(null);
    setChecked(false);
    setCardSeconds(0);
  };

  const displayedOptions = useMemo(() => {
    if (!currentCard) return [];
    const opts = currentCard.options;
    const views = cardViews[currentCard.id] ?? 0;
    if (views <= 0 || opts.length < 2) return opts;
    let hash = 0;
    for (let i = 0; i < currentCard.id.length; i += 1) {
      hash = (hash * 31 + currentCard.id.charCodeAt(i)) >>> 0;
    }
    const rawShift = (views + (hash % (opts.length - 1))) % opts.length;
    const shift = rawShift === 0 ? 1 : rawShift;
    return opts.map((_, i) => opts[(i + shift) % opts.length]);
  }, [currentCard, cardViews]);

  if (totalDeck === 0) {
    return (
      <div className="p-5 rounded-[24px] gm-glass-card text-center space-y-2">
        <p className="text-xs font-semibold text-[var(--text-secondary)]">
          Belum ada kartu drilling tersedia di modul ini.
        </p>
      </div>
    );
  }

  if (!currentCard) {
    return (
      <div className={cn("p-6 rounded-[26px] space-y-4", heroTone)}>
        <div className="flex flex-wrap items-center gap-3">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 border"
            style={{
              background: "var(--card-pill-bg)",
              borderColor: "var(--card-pill-border)",
              color: "var(--card-ink)",
            }}
          >
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider opacity-85">
              Drilling Selesai · 100% Kartu Dikuasai
            </p>
            <h3 className="text-xl sm:text-2xl font-bold amount">
              {masteredCount}/{totalDeck} Mastered (Putaran 1: {firstPassPct}%)
            </h3>
            <p className="text-xs opacity-85 mt-0.5">
              Total {totalAttempts} percobaan cepat. Kartu yang sempat salah sudah diulang hingga tuntas agar pola melekat kuat.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => resetDrill(deck)}
            className="module-hero-cta px-4 py-2 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Drilling Ulang</span>
          </button>
          <button
            type="button"
            onClick={onExitDrill}
            className="px-4 py-2 rounded-full border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-85 transition"
            style={{
              background: "var(--card-pill-bg)",
              borderColor: "var(--card-pill-border)",
              color: "var(--card-ink)",
            }}
          >
            <span>Kembali ke Daftar Soal</span>
          </button>
        </div>
      </div>
    );
  }

  const isCorrectNow = checked && selectedOpt === currentCard.correctAnswer;
  const cardSvg = currentCard.imageUrl ? themeQuestionSvg(currentCard.imageUrl, theme) : null;

  return (
    <div className="space-y-4">
      {/* Jewel Liquid Glass Drilling Progress Header */}
      <div className={cn("p-4 sm:p-5 rounded-[24px] space-y-3", heroTone)}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
            <span
              className="px-2.5 py-1 rounded-full border inline-flex items-center gap-1"
              style={{
                background: "var(--card-pill-bg)",
                borderColor: "var(--card-pill-border)",
                color: "var(--card-ink)",
              }}
            >
              <Zap className="w-3 h-3" /> Rapid Drilling Active Recall
            </span>
            <span
              className="px-2.5 py-1 rounded-full border amount inline-flex items-center gap-1"
              style={{
                background: "var(--card-pill-bg)",
                borderColor: "var(--card-pill-border)",
                color: "var(--card-ink)",
              }}
            >
              <CheckCircle2 className="w-3 h-3" /> {masteredCount}/{totalDeck} Dikuasai · Sisa {queue.length}
            </span>
            <span
              className="px-2.5 py-1 rounded-full border amount inline-flex items-center gap-1"
              style={{
                background: "var(--card-pill-bg)",
                borderColor: "var(--card-pill-border)",
                color: "var(--card-ink)",
              }}
            >
              <Flame className="w-3 h-3" /> Streak {streak}x
            </span>
          </div>
          <div className="flex items-center gap-2">
            {hasExampleDecks && (
              <button
                type="button"
                onClick={() => setMixExamples((v) => !v)}
                className="px-3 py-1 rounded-full border text-[11px] font-bold cursor-pointer hover:opacity-85 transition"
                style={{
                  background: mixExamples ? "var(--card-sub-bg)" : "var(--card-pill-bg)",
                  borderColor: "var(--card-pill-border)",
                  color: "var(--card-ink)",
                }}
              >
                {mixExamples ? "Deck: Kuis + Soal Bedah" : "Deck: Kuis Modul Saja"}
              </button>
            )}
            <span
              className="px-2.5 py-1 rounded-full border text-[11px] font-bold amount inline-flex items-center gap-1"
              style={{
                background: "var(--card-pill-bg)",
                borderColor: "var(--card-pill-border)",
                color: "var(--card-ink)",
              }}
            >
              <Timer className="w-3 h-3" /> {cardSeconds}d / 45d
            </span>
          </div>
        </div>
        <div className="h-1.5 w-full rounded-full bg-black/25 overflow-hidden">
          <div
            className="h-full rounded-full bg-white transition-all duration-300"
            style={{ width: `${Math.max(4, pct)}%` }}
          />
        </div>
      </div>

      {/* Single Active-Recall Glass Drill Card */}
      <div className="p-5 sm:p-6 rounded-[26px] gm-glass-card space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full apple-sub-box text-[11px] font-bold text-[var(--text-primary)]">
            {currentCard.difficulty} · {renderInlineMarkdown(currentCard.ruleReference)}
          </span>
          {attemptedIds[currentCard.id] && !masteredIds.includes(currentCard.id) && (
            <span className="px-2.5 py-1 rounded-full apple-sub-box border border-[var(--line-strong)] text-[var(--text-secondary)] text-[10.5px] font-bold">
              Putaran Ulang Penguatan
            </span>
          )}
        </div>

        <p className="mr-lead font-semibold text-[var(--text-primary)] whitespace-pre-line">
          {renderInlineMarkdown(currentCard.question)}
        </p>

        {cardSvg && (
          <div className="p-3 rounded-2xl bg-[#f8fafc] border border-[var(--line)] max-w-2xl mx-auto">
            <img src={cardSvg} alt="Visual soal figural" className="w-full h-auto block rounded-lg" />
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {displayedOptions.map((opt, idx) => {
            const letter = OPTION_LETTERS[idx] ?? String(idx + 1);
            const isSel = selectedOpt === opt;
            const isCorr = opt === currentCard.correctAnswer;
            let cls = "apple-sub-box text-[var(--text-primary)] hover:opacity-90";
            if (checked) {
              if (isCorr) cls = "gm-option-correct font-bold";
              else if (isSel) cls = "gm-option-wrong opacity-80 line-through";
              else cls = "apple-sub-box opacity-45";
            }
            return (
              <button
                key={`${currentCard.id}-${idx}`}
                type="button"
                disabled={checked}
                onClick={() => handleChooseOption(opt)}
                className={cn(
                  "px-4 py-3 rounded-2xl border text-left mr-body transition-all cursor-pointer disabled:cursor-default flex items-baseline gap-2",
                  cls,
                )}
              >
                <span className="font-bold opacity-70 shrink-0">{letter}.</span>
                <span>{renderInlineMarkdown(opt)}</span>
              </button>
            );
          })}
        </div>

        {checked && (
          <div className="gm-glass-ribbon space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className={cn("mr-sub font-bold", isCorrectNow ? "gm-accent-text" : "text-[var(--text-secondary)]")}>
                {isCorrectNow
                  ? "Tepat! Kartu ini ditandai dikuasai."
                  : "Belum tepat. Kartu dimasukkan ke antrean akhir & Bank SRS."}
              </span>
              <button
                type="button"
                onClick={handleAdvance}
                className="px-4 py-1.5 rounded-full gm-cta-grad text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{queue.length <= 1 && isCorrectNow ? "Lihat Hasil Drilling" : "Kartu Berikutnya"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <ModuleRichMarkdown text={currentCard.explanation} className="mr-body text-[var(--text-secondary)]" />
          </div>
        )}
      </div>
    </div>
  );
};
