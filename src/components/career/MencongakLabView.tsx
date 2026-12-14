import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Delete,
  Flame,
  Gauge,
  HelpCircle,
  Layers,
  Play,
  RotateCcw,
  SkipForward,
  Sparkles,
  Timer,
  XCircle,
  Zap,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import {
  evaluateMencongakSession,
  formatIdNumber,
  formatMencongakMasteryLabel,
  generateMencongakBatch,
  getMencongakProgressKey,
  loadMencongakProgress,
  MENCONGAK_ANCHOR_TABLES,
  MENCONGAK_BASE_OPERATIONS,
  MENCONGAK_LEVELS,
  MENCONGAK_MODES,
  MENCONGAK_OPERATION_GUIDES,
  MENCONGAK_OPERATIONS,
  saveMencongakSessionProgress,
  type MencongakAnswerLog,
  type MencongakBaseOperation,
  type MencongakEvaluation,
  type MencongakItem,
  type MencongakLevel,
  type MencongakMode,
  type MencongakOperation,
  type MencongakProgressMap,
} from "../../lib/mencongakEngine";
import { cn } from "../../lib/utils";
import { RichMathText } from "../quiz/RichMathText";

const KEYPAD_NUMS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const NEXT_LEVEL: Partial<Record<MencongakLevel, MencongakLevel>> = {
  dasar: "menengah",
  menengah: "lanjut",
};

export const MencongakLabView: React.FC = () => {
  const { userId } = useAuth();
  const { attempts, recordMencongakAttempt } = useKarirfyData();

  const [operation, setOperation] = useState<MencongakOperation>("perkalian");
  const [level, setLevel] = useState<MencongakLevel>("dasar");
  const [mode, setMode] = useState<MencongakMode>("belajar");
  const [sprintDuration, setSprintDuration] = useState<60 | 90>(60);
  const [includeOps, setIncludeOps] = useState<MencongakBaseOperation[]>([
    ...MENCONGAK_BASE_OPERATIONS,
  ]);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [guideOpen, setGuideOpen] = useState(true);
  const [guideTab, setGuideTab] = useState<"trik" | "jangkar">("trik");

  const [phase, setPhase] = useState<"setup" | "running" | "result">("setup");
  const [items, setItems] = useState<MencongakItem[]>([]);
  const [cursor, setCursor] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [hintVisible, setHintVisible] = useState(false);
  const [feedbackState, setFeedbackState] = useState<{
    kind: "correct" | "wrong";
    text: string;
    showTrick?: boolean;
  } | null>(null);
  const [streak, setStreak] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [isRemediationRound, setIsRemediationRound] = useState(false);
  const [evaluation, setEvaluation] = useState<MencongakEvaluation | null>(null);
  const [isNewBestRpm, setIsNewBestRpm] = useState(false);
  const [savedNotice, setSavedNotice] = useState<"none" | "cloud" | "local">("none");
  const [progressMap, setProgressMap] = useState<MencongakProgressMap>(() =>
    loadMencongakProgress(),
  );

  // Refs prevent stale closures inside keyboard & timer callbacks
  const phaseRef = useRef(phase);
  const itemsRef = useRef<MencongakItem[]>([]);
  const cursorRef = useRef(0);
  const inputRef = useRef("");
  const hintUsedRef = useRef(false);
  const logsRef = useRef<MencongakAnswerLog[]>([]);
  const retryQueueRef = useRef<MencongakItem[]>([]);
  const remediationIdsRef = useRef<Set<string>>(new Set());
  const sessionStartRef = useRef(0);
  const itemStartRef = useRef(0);
  const autoTimerRef = useRef<number | null>(null);
  const advancingRef = useRef(false);
  const finishedRef = useRef(false);

  phaseRef.current = phase;
  itemsRef.current = items;
  cursorRef.current = cursor;
  inputRef.current = inputValue;

  const activeOpMeta = useMemo(
    () => MENCONGAK_OPERATIONS.find((o) => o.key === operation) ?? MENCONGAK_OPERATIONS[0],
    [operation],
  );
  const activeLevelMeta = useMemo(
    () => MENCONGAK_LEVELS.find((l) => l.key === level) ?? MENCONGAK_LEVELS[0],
    [level],
  );
  const activeModeMeta = useMemo(
    () => MENCONGAK_MODES.find((m) => m.key === mode) ?? MENCONGAK_MODES[0],
    [mode],
  );

  const mencongakHistory = useMemo(
    () =>
      attempts
        .filter((a) => (a.subject_category || "").toLowerCase().includes("mencongak"))
        .slice(0, 5),
    [attempts],
  );

  const clearAutoTimer = useCallback(() => {
    if (autoTimerRef.current !== null) {
      window.clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
  }, []);

  const finishSession = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearAutoTimer();
    const durationSec = Math.max(
      1,
      mode === "sprint"
        ? sprintDuration - Math.max(0, secondsLeft)
        : Math.round((Date.now() - (sessionStartRef.current || Date.now())) / 1000),
    );
    const result = evaluateMencongakSession({
      operation,
      level,
      mode,
      logs: logsRef.current,
      durationSec,
    });
    const saved = saveMencongakSessionProgress(result);
    setProgressMap(saved.progress);
    setIsNewBestRpm(saved.isNewBestRpm);
    setEvaluation(result);
    setPhase("result");
    phaseRef.current = "result";

    if (result.totalAnswered > 0) {
      void recordMencongakAttempt(result, durationSec).then(() =>
        setSavedNotice(userId ? "cloud" : "local"),
      );
    }
  }, [clearAutoTimer, level, mode, operation, recordMencongakAttempt, secondsLeft, sprintDuration, userId]);

  const startSessionWith = useCallback(
    (opts: {
      op?: MencongakOperation;
      lvl?: MencongakLevel;
      m?: MencongakMode;
      customItems?: MencongakItem[];
    }) => {
      const chosenOp = opts.op ?? operation;
      const chosenLvl = opts.lvl ?? level;
      const chosenMode = opts.m ?? mode;
      const modeCfg = MENCONGAK_MODES.find((x) => x.key === chosenMode) ?? MENCONGAK_MODES[0];

      const batch =
        opts.customItems && opts.customItems.length > 0
          ? opts.customItems
          : generateMencongakBatch({
              operation: chosenOp,
              level: chosenLvl,
              count: modeCfg.defaultCount,
              seed: `web-${chosenOp}-${chosenLvl}-${chosenMode}-${Date.now()}`,
              includeOps: chosenOp === "campuran" ? includeOps : undefined,
            });

      clearAutoTimer();
      itemsRef.current = batch;
      cursorRef.current = 0;
      inputRef.current = "";
      hintUsedRef.current = false;
      logsRef.current = [];
      retryQueueRef.current = [];
      remediationIdsRef.current = new Set();
      advancingRef.current = false;
      finishedRef.current = false;
      sessionStartRef.current = Date.now();
      itemStartRef.current = Date.now();

      if (opts.op) setOperation(chosenOp);
      if (opts.lvl) setLevel(chosenLvl);
      if (opts.m) setMode(chosenMode);

      setItems(batch);
      setCursor(0);
      setInputValue("");
      setHintVisible(false);
      setFeedbackState(null);
      setStreak(0);
      setIsRemediationRound(false);
      setEvaluation(null);
      setIsNewBestRpm(false);
      setSavedNotice("none");
      setSecondsLeft(chosenMode === "sprint" ? sprintDuration : 0);
      setPhase("running");
      phaseRef.current = "running";
    },
    [clearAutoTimer, includeOps, level, mode, operation, sprintDuration],
  );

  const stepForward = useCallback(() => {
    const nextIdx = cursorRef.current + 1;
    if (nextIdx < itemsRef.current.length) {
      cursorRef.current = nextIdx;
      inputRef.current = "";
      hintUsedRef.current = false;
      itemStartRef.current = Date.now();
      advancingRef.current = false;
      setCursor(nextIdx);
      setInputValue("");
      setHintVisible(false);
      setFeedbackState(null);
      return;
    }

    // In Mode Belajar, repeat missed items once at the end until understood
    if (mode === "belajar" && retryQueueRef.current.length > 0) {
      const retryBatch = [...retryQueueRef.current];
      retryQueueRef.current = [];
      itemsRef.current = retryBatch;
      cursorRef.current = 0;
      inputRef.current = "";
      hintUsedRef.current = false;
      itemStartRef.current = Date.now();
      advancingRef.current = false;
      setItems(retryBatch);
      setCursor(0);
      setInputValue("");
      setHintVisible(false);
      setFeedbackState(null);
      setIsRemediationRound(true);
      return;
    }

    if (mode === "sprint") {
      // Replenish endless sprint batch without interruption until countdown ends
      const more = generateMencongakBatch({
        operation,
        level,
        count: 60,
        seed: `web-sprint-ext-${Date.now()}`,
        includeOps: operation === "campuran" ? includeOps : undefined,
      });
      itemsRef.current = more;
      cursorRef.current = 0;
      inputRef.current = "";
      hintUsedRef.current = false;
      itemStartRef.current = Date.now();
      advancingRef.current = false;
      setItems(more);
      setCursor(0);
      setInputValue("");
      setHintVisible(false);
      setFeedbackState(null);
      return;
    }

    finishSession();
  }, [finishSession, includeOps, level, mode, operation]);

  const recordAndAdvance = useCallback(
    (params: { userAnswer: number | null; correct: boolean; skipped: boolean }) => {
      const current = itemsRef.current[cursorRef.current];
      if (!current || advancingRef.current || finishedRef.current) return;
      advancingRef.current = true;
      clearAutoTimer();

      const elapsedMs = Math.max(120, Date.now() - (itemStartRef.current || Date.now()));
      const isRemediationItem = remediationIdsRef.current.has(current.id);
      if (!isRemediationItem) {
        logsRef.current.push({
          item: current,
          userAnswer: params.userAnswer,
          correct: params.correct,
          usedHint: hintUsedRef.current,
          skipped: params.skipped,
          timeMs: elapsedMs,
        });
      }

      if (params.correct) {
        setStreak((s) => s + 1);
        setFeedbackState({ kind: "correct", text: "Tepat!" });
        autoTimerRef.current = window.setTimeout(() => {
          stepForward();
        }, 160);
        return;
      }

      setStreak(0);
      if (mode === "belajar" && !isRemediationItem && !params.skipped) {
        remediationIdsRef.current.add(current.id);
        retryQueueRef.current.push(current);
      }

      if (mode === "belajar") {
        setFeedbackState({
          kind: "wrong",
          text: `Jawaban tepat: ${formatIdNumber(current.answer)}`,
          showTrick: true,
        });
        setHintVisible(true);
        advancingRef.current = false;
        return;
      }

      setFeedbackState({
        kind: "wrong",
        text: `Jawaban tepat: ${formatIdNumber(current.answer)}`,
      });
      autoTimerRef.current = window.setTimeout(() => {
        stepForward();
      }, 650);
    },
    [clearAutoTimer, mode, stepForward],
  );

  const appendDigit = useCallback(
    (digit: string) => {
      if (phaseRef.current !== "running" || advancingRef.current || feedbackState?.showTrick) return;
      const next = (inputRef.current + digit).slice(0, 7);
      inputRef.current = next;
      setInputValue(next);

      const current = itemsRef.current[cursorRef.current];
      if (autoAdvance && current && next.length > 0 && Number(next) === current.answer) {
        recordAndAdvance({ userAnswer: Number(next), correct: true, skipped: false });
      }
    },
    [autoAdvance, feedbackState?.showTrick, recordAndAdvance],
  );

  const backspaceDigit = useCallback(() => {
    if (phaseRef.current !== "running" || advancingRef.current || feedbackState?.showTrick) return;
    const next = inputRef.current.slice(0, -1);
    inputRef.current = next;
    setInputValue(next);
  }, [feedbackState?.showTrick]);

  const submitManual = useCallback(() => {
    if (phaseRef.current !== "running" || advancingRef.current) return;
    if (feedbackState?.showTrick) {
      stepForward();
      return;
    }
    const current = itemsRef.current[cursorRef.current];
    if (!current || inputRef.current.length === 0) return;
    const parsed = Number(inputRef.current);
    recordAndAdvance({
      userAnswer: parsed,
      correct: parsed === current.answer,
      skipped: false,
    });
  }, [feedbackState?.showTrick, recordAndAdvance, stepForward]);

  const toggleHint = useCallback(() => {
    if (phaseRef.current !== "running") return;
    hintUsedRef.current = true;
    setHintVisible((v) => !v);
  }, []);

  // Countdown timer strictly for Sprint mode
  useEffect(() => {
    if (phase !== "running" || mode !== "sprint") return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          finishSession();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [finishSession, mode, phase]);

  // Global physical keyboard listener when Arena is active
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (phaseRef.current !== "running" || e.repeat) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
      ) {
        return;
      }
      if (document.querySelector('[role="dialog"]')) return;

      if (e.key >= "0" && e.key <= "9") {
        e.preventDefault();
        appendDigit(e.key);
      } else if (e.key === "Backspace") {
        e.preventDefault();
        backspaceDigit();
      } else if (e.key === "Enter") {
        e.preventDefault();
        submitManual();
      } else if (e.key === "h" || e.key === "H") {
        e.preventDefault();
        toggleHint();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [appendDigit, backspaceDigit, submitManual, toggleHint]);

  useEffect(() => () => clearAutoTimer(), [clearAutoTimer]);

  const toggleIncludeOp = (op: MencongakBaseOperation) => {
    setIncludeOps((prev) => {
      if (prev.includes(op)) {
        return prev.length > 1 ? prev.filter((x) => x !== op) : prev;
      }
      return [...prev, op];
    });
  };

  const currentItem = items[cursor] ?? null;
  const activeGuides = MENCONGAK_OPERATION_GUIDES[operation];
  const progressPct =
    mode === "sprint"
      ? Math.round((secondsLeft / sprintDuration) * 100)
      : items.length > 0
        ? Math.round(((cursor + 1) / items.length) * 100)
        : 0;

  return (
    <div className="space-y-5">
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-bold text-[var(--text-primary)]">
              Lab Mencongak · Hitung Cepat Tanpa Buram
            </h1>
            <span className="px-2.5 py-0.5 rounded-full apple-sub-box text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              100% Gratis
            </span>
          </div>
          <p className="text-xs text-[var(--text-tertiary)] mt-1">
            Pahami pola mental perkalian, pembagian, kuadrat, faktorial, dan akar dari nol lalu ubah menjadi refleks CAT.
          </p>
        </div>

        {phase === "setup" && (
          <div className="apple-segmented-track w-fit">
            {MENCONGAK_LEVELS.map((lvl) => (
              <button
                key={lvl.key}
                type="button"
                onClick={() => {
                  setLevel(lvl.key);
                  if (lvl.key === "dasar") setGuideOpen(true);
                }}
                className={cn(
                  "apple-segmented-btn",
                  level === lvl.key && "apple-segmented-btn-active",
                )}
              >
                {lvl.shortLabel}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* PHASE 1: SETUP & BEGINNER PATTERN GUIDE */}
      {phase === "setup" && (
        <div className="space-y-4">
          {/* 6 Operation Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
            {MENCONGAK_OPERATIONS.map((op) => {
              const selected = operation === op.key;
              const entry = progressMap[getMencongakProgressKey(op.key, level)];
              return (
                <button
                  key={op.key}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setOperation(op.key)}
                  className={cn(
                    op.cardVariant,
                    "p-4 text-left flex flex-col justify-between gap-3 transition-all",
                    selected && "ring-2 ring-white/90 scale-[1.01]",
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-10 h-10 rounded-2xl bg-black/20 border border-white/15 flex items-center justify-center text-base font-extrabold text-white shrink-0">
                        {op.symbol}
                      </span>
                      <div>
                        <div className="text-sm font-bold text-white leading-tight">{op.label}</div>
                        <div className="text-[10px] font-semibold text-white/75 mt-0.5">
                          {formatMencongakMasteryLabel(entry?.masteryTier)}
                        </div>
                      </div>
                    </div>
                    {entry?.bestRpm ? (
                      <span className="px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-bold text-white amount">
                        {entry.bestRpm} rpm
                      </span>
                    ) : null}
                  </div>
                  <p className="text-[11.5px] text-white/85 leading-relaxed">{op.summary}</p>
                </button>
              );
            })}
          </div>

          {operation === "campuran" && (
            <div className="apple-card p-3.5 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mr-1">
                Filter Campuran:
              </span>
              {MENCONGAK_OPERATIONS.filter((o) => o.key !== "campuran").map((op) => {
                const active = includeOps.includes(op.key as MencongakBaseOperation);
                return (
                  <button
                    key={op.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleIncludeOp(op.key as MencongakBaseOperation)}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-xs font-semibold transition-all",
                      active
                        ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                        : "inner-pseudo-glass text-[var(--text-tertiary)]",
                    )}
                  >
                    {op.symbol} {op.label}
                  </button>
                );
              })}
            </div>
          )}

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
            {/* Left 7 Cols: Mode Selector & Launch Card */}
            <section className="xl:col-span-7 apple-card p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-bold text-[var(--text-primary)]">
                    Pilih Mode Latihan · {activeOpMeta.label} ({activeLevelMeta.shortLabel})
                  </h2>
                  <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">
                    {activeLevelMeta.subtitle}
                  </p>
                </div>
                {mode === "sprint" && (
                  <div className="apple-segmented-track">
                    {([60, 90] as const).map((sec) => (
                      <button
                        key={sec}
                        type="button"
                        onClick={() => setSprintDuration(sec)}
                        className={cn(
                          "apple-segmented-btn",
                          sprintDuration === sec && "apple-segmented-btn-active",
                        )}
                      >
                        {sec} dtk
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {MENCONGAK_MODES.map((m) => {
                  const selected = mode === m.key;
                  return (
                    <button
                      key={m.key}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setMode(m.key)}
                      className={cn(
                        "p-3.5 rounded-2xl text-left border transition-all flex flex-col justify-between gap-2",
                        selected
                          ? "bg-[var(--accent)] text-[var(--accent-ink)] border-transparent shadow-sm"
                          : "apple-sub-box border-[var(--glass-border)] text-[var(--text-primary)] hover:border-[var(--text-tertiary)]",
                      )}
                    >
                      <div>
                        <div className="text-xs font-bold">{m.label}</div>
                        <div
                          className={cn(
                            "text-[10px] font-semibold mt-0.5",
                            selected ? "opacity-80" : "text-[var(--text-tertiary)]",
                          )}
                        >
                          {m.badge}
                        </div>
                      </div>
                      <p
                        className={cn(
                          "text-[11px] leading-relaxed",
                          selected ? "opacity-90" : "text-[var(--text-secondary)]",
                        )}
                      >
                        {m.desc}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setAutoAdvance((v) => !v)}
                  aria-pressed={autoAdvance}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-all",
                    autoAdvance
                      ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "inner-pseudo-glass text-[var(--text-secondary)]",
                  )}
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Auto-Lanjut Saat Benar: {autoAdvance ? "Aktif" : "Manual"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => startSessionWith({})}
                  className="px-5 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 text-xs font-bold inline-flex items-center gap-2 shadow-sm transition-opacity"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>
                    Mulai {activeModeMeta.label} · {activeOpMeta.label}
                  </span>
                </button>
              </div>
            </section>

            {/* Right 5 Cols: Recent History */}
            <section className="xl:col-span-5 apple-card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Riwayat Mencongak Terakhir
                </h3>
                <Calculator className="w-4 h-4 text-[var(--text-tertiary)]" />
              </div>
              {mencongakHistory.length === 0 ? (
                <div className="apple-sub-box p-4 text-xs text-[var(--text-tertiary)] leading-relaxed">
                  Belum ada sesi tercatat. Mulai dari <b>Belajar Pola · Level Dasar</b> jika baru mengenal trik hitung cepat.
                </div>
              ) : (
                <div className="space-y-2">
                  {mencongakHistory.map((h) => (
                    <div
                      key={h.id}
                      className="apple-sub-box px-3.5 py-2.5 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[var(--text-primary)] truncate">
                          {(h.subject_category || "").replace("Lab Mencongak · ", "")}
                        </div>
                        <div className="text-[10px] text-[var(--text-tertiary)] mt-0.5">
                          {h.correct_answers_count}/{h.total_questions} benar · {h.time_taken_seconds}s
                        </div>
                      </div>
                      <span className="text-xs font-bold amount text-[var(--text-primary)] shrink-0">
                        {Math.round(Number(h.score) || 0)} pts
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Pattern Cheat Cards + Anchor Tables (Paham dari Nol) */}
          <section className="apple-card p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setGuideOpen((o) => !o)}
                className="flex items-center gap-2 text-left"
              >
                <BookOpen className="w-4 h-4 text-[var(--text-primary)]" />
                <span className="text-sm font-bold text-[var(--text-primary)]">
                  Pahami Polanya Dulu (Dari Nol): {activeOpMeta.label}
                </span>
                {guideOpen ? (
                  <ChevronUp className="w-4 h-4 text-[var(--text-tertiary)]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[var(--text-tertiary)]" />
                )}
              </button>

              {guideOpen && (
                <div className="apple-segmented-track">
                  <button
                    type="button"
                    onClick={() => setGuideTab("trik")}
                    className={cn(
                      "apple-segmented-btn",
                      guideTab === "trik" && "apple-segmented-btn-active",
                    )}
                  >
                    Trik Inti ({activeGuides.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setGuideTab("jangkar")}
                    className={cn(
                      "apple-segmented-btn",
                      guideTab === "jangkar" && "apple-segmented-btn-active",
                    )}
                  >
                    Tabel Jangkar Hafalan
                  </button>
                </div>
              )}
            </div>

            {guideOpen && guideTab === "trik" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {activeGuides.map((rule) => (
                  <div
                    key={rule.title}
                    className="apple-sub-box p-4 space-y-2 border border-[var(--glass-border)]"
                  >
                    <div className="text-xs font-bold text-[var(--text-primary)]">{rule.title}</div>
                    <div className="px-2.5 py-1.5 rounded-xl bg-[var(--glass-fill-strong)] text-xs font-semibold text-[var(--text-primary)]">
                      <RichMathText text={rule.formula} />
                    </div>
                    <div className="text-[11px] font-medium text-[var(--text-secondary)] leading-relaxed">
                      Contoh: <RichMathText text={rule.example} />
                    </div>
                    <p className="text-[11px] text-[var(--text-tertiary)] leading-relaxed">
                      Tips: {rule.tip}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {guideOpen && guideTab === "jangkar" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="apple-sub-box p-4 space-y-2">
                  <div className="text-xs font-bold text-[var(--text-primary)]">
                    Jangkar Kuadrat 1-20
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 text-[11px] amount">
                    {MENCONGAK_ANCHOR_TABLES.squares1to20.map((row) => (
                      <div
                        key={row.n}
                        className="px-2 py-1 rounded-lg bg-[var(--glass-fill-strong)] text-center text-[var(--text-primary)]"
                      >
                        {row.n}² = <b>{formatIdNumber(row.val)}</b>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="apple-sub-box p-4 space-y-2">
                  <div className="text-xs font-bold text-[var(--text-primary)]">
                    Jangkar Faktorial 0!-7!
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 text-[11px] amount">
                    {MENCONGAK_ANCHOR_TABLES.factorials0to7.map((row) => (
                      <div
                        key={row.n}
                        className="px-2.5 py-1.5 rounded-lg bg-[var(--glass-fill-strong)] flex items-center justify-between text-[var(--text-primary)]"
                      >
                        <span>{row.n}!</span>
                        <b>{formatIdNumber(row.val)}</b>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="apple-sub-box p-4 space-y-2">
                  <div className="text-xs font-bold text-[var(--text-primary)]">
                    Kunci Ekor Akar Kuadrat & Kubik
                  </div>
                  <div className="space-y-1 text-[11px] text-[var(--text-secondary)]">
                    {MENCONGAK_ANCHOR_TABLES.squareRootEndings.map((row) => (
                      <div
                        key={row.lastDigit}
                        className="flex items-center justify-between px-2 py-1 rounded-lg bg-[var(--glass-fill-strong)]"
                      >
                        <span>Ekor √ {row.lastDigit}</span>
                        <b className="text-[var(--text-primary)]">{row.candidates}</b>
                      </div>
                    ))}
                    <div className="pt-1 text-[10.5px] text-[var(--text-tertiary)]">
                      Akar pangkat 3 (∛): tukar hanya <b>2 ↔ 8</b> dan <b>3 ↔ 7</b>; ekor lain tetap.
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {/* PHASE 2: RUNNING ARENA */}
      {phase === "running" && currentItem && (
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="apple-card p-5 space-y-4">
            {/* Top Status Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    clearAutoTimer();
                    setPhase("setup");
                    phaseRef.current = "setup";
                  }}
                  className="px-3 py-1.5 rounded-full inner-pseudo-glass text-xs font-semibold text-[var(--text-secondary)] inline-flex items-center gap-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Keluar</span>
                </button>
                <span className="px-3 py-1 rounded-full apple-sub-box text-xs font-semibold text-[var(--text-primary)]">
                  {activeOpMeta.label} · {activeLevelMeta.shortLabel}
                  {isRemediationRound ? " · Ulang Salah" : ""}
                </span>
                {streak >= 2 && (
                  <span className="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300 text-xs font-bold inline-flex items-center gap-1 amount">
                    <Flame className="w-3.5 h-3.5" />
                    <span>{streak} streak</span>
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleHint}
                  aria-pressed={hintVisible}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-all",
                    hintVisible
                      ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "inner-pseudo-glass text-[var(--text-primary)]",
                  )}
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>Trik (H)</span>
                </button>

                {mode === "sprint" ? (
                  <span
                    className={cn(
                      "px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 amount",
                      secondsLeft <= 10
                        ? "bg-rose-500/20 text-rose-500"
                        : "apple-sub-box text-[var(--text-primary)]",
                    )}
                  >
                    <Timer className="w-3.5 h-3.5" />
                    <span>{secondsLeft} dtk</span>
                  </span>
                ) : (
                  <span className="px-3 py-1.5 rounded-full apple-sub-box text-xs font-bold text-[var(--text-primary)] amount">
                    Soal {cursor + 1} / {items.length}
                  </span>
                )}

                <button
                  type="button"
                  onClick={finishSession}
                  className="px-3 py-1.5 rounded-full inner-pseudo-glass text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  Selesai
                </button>
              </div>
            </div>

            <div className="h-1.5 rounded-full bg-[var(--glass-fill)] overflow-hidden">
              <div
                className="h-full bg-[var(--accent)] transition-all duration-200"
                style={{ width: `${Math.max(4, progressPct)}%` }}
              />
            </div>

            {/* Expression & Answer Readout Box */}
            <div
              className={cn(
                "rounded-3xl border p-6 sm:p-8 flex flex-col items-center justify-center gap-4 transition-colors",
                feedbackState?.kind === "correct"
                  ? "border-emerald-500/60 bg-emerald-500/10"
                  : feedbackState?.kind === "wrong"
                    ? "border-rose-500/60 bg-rose-500/10"
                    : "border-[var(--glass-border)] bg-[var(--glass-fill)]",
              )}
            >
              <div
                className="text-3xl sm:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight text-center amount select-none"
                data-testid="mencongak-prompt"
              >
                <RichMathText text={currentItem.promptExpr} />
              </div>

              <div className="flex items-center justify-center gap-3 w-full max-w-xs">
                <span className="text-2xl font-bold text-[var(--text-tertiary)]">=</span>
                <div
                  role="status"
                  aria-label="Jawaban saat ini"
                  data-testid="mencongak-input-display"
                  className="flex-1 min-h-[54px] px-4 rounded-2xl border-2 border-[var(--glass-border)] bg-[var(--glass-fill-strong)] flex items-center justify-center text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] amount tracking-wide"
                >
                  {inputValue ? formatIdNumber(Number(inputValue)) : <span className="opacity-30">?</span>}
                </div>
              </div>

              {feedbackState && (
                <div
                  className={cn(
                    "text-xs font-bold inline-flex items-center gap-1.5 px-3 py-1 rounded-full",
                    feedbackState.kind === "correct"
                      ? "bg-emerald-500/20 text-emerald-600 dark:text-emerald-300"
                      : "bg-rose-500/20 text-rose-600 dark:text-rose-300",
                  )}
                >
                  {feedbackState.kind === "correct" ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5" />
                  )}
                  <span>{feedbackState.text}</span>
                </div>
              )}
            </div>

            {/* Dynamic Per-Item Trick Card */}
            {(hintVisible || feedbackState?.showTrick) && (
              <div className="apple-sub-box p-4 rounded-2xl border border-[var(--glass-border)] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Trik Cepat: {currentItem.trickTitle}</span>
                  </div>
                  {feedbackState?.showTrick && (
                    <button
                      type="button"
                      onClick={stepForward}
                      className="px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1"
                    >
                      <span>Lanjut Soal</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <ol className="list-decimal list-inside space-y-1 text-xs text-[var(--text-secondary)] leading-relaxed">
                  {currentItem.trickSteps.map((step, sIdx) => (
                    <li key={sIdx}>
                      <RichMathText text={step} />
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Built-in Responsive Keypad */}
            <div className="max-w-sm mx-auto space-y-2 pt-1">
              <div className="grid grid-cols-3 gap-2">
                {KEYPAD_NUMS.map((digit) => (
                  <button
                    key={digit}
                    type="button"
                    onClick={() => appendDigit(String(digit))}
                    className="h-12 rounded-2xl inner-pseudo-glass text-base font-bold text-[var(--text-primary)] hover:bg-[var(--glass-fill-strong)] active:scale-95 transition-all amount"
                  >
                    {digit}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={backspaceDigit}
                  aria-label="Hapus digit"
                  className="h-12 rounded-2xl inner-pseudo-glass text-xs font-bold text-[var(--text-secondary)] flex items-center justify-center gap-1 active:scale-95 transition-all"
                >
                  <Delete className="w-4 h-4" />
                  <span>Hapus</span>
                </button>
                <button
                  type="button"
                  onClick={() => appendDigit("0")}
                  className="h-12 rounded-2xl inner-pseudo-glass text-base font-bold text-[var(--text-primary)] hover:bg-[var(--glass-fill-strong)] active:scale-95 transition-all amount"
                >
                  0
                </button>
                <button
                  type="button"
                  onClick={submitManual}
                  className="h-12 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold flex items-center justify-center gap-1 active:scale-95 transition-all shadow-sm"
                >
                  <span>{feedbackState?.showTrick ? "Lanjut" : "Cek"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center justify-between text-[11px] text-[var(--text-tertiary)] pt-1">
                <span>Keyboard: 0-9 ketik, Enter cek, H lihat trik</span>
                <button
                  type="button"
                  disabled={Boolean(feedbackState?.showTrick)}
                  onClick={() =>
                    recordAndAdvance({ userAnswer: null, correct: false, skipped: true })
                  }
                  className="inline-flex items-center gap-1 font-semibold hover:text-[var(--text-primary)] disabled:opacity-40"
                >
                  <SkipForward className="w-3 h-3" />
                  <span>Lewati</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PHASE 3: EVALUATION & MISTAKE REVIEW */}
      {phase === "result" && evaluation && (
        <div className="space-y-4">
          <section className={cn(activeOpMeta.cardVariant, "p-6 space-y-5")}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-[10px] font-bold uppercase tracking-wider text-white">
                    <Award className="w-3 h-3" />
                    <span>{formatMencongakMasteryLabel(evaluation.masteryTier)}</span>
                  </span>
                  {isNewBestRpm && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-300/25 text-amber-100 text-[10px] font-bold uppercase tracking-wider">
                      <Sparkles className="w-3 h-3" />
                      <span>Rekor RPM Baru</span>
                    </span>
                  )}
                  {savedNotice !== "none" && (
                    <span className="text-[11px] font-semibold text-white/80">
                      · {savedNotice === "cloud" ? "Tersimpan ke Cloud" : "Tersimpan Lokal"}
                    </span>
                  )}
                </div>
                <h2 className="text-xl font-bold text-white">
                  {activeOpMeta.label} · {activeLevelMeta.shortLabel} ({activeModeMeta.label})
                </h2>
                <p className="text-xs text-white/85 max-w-2xl leading-relaxed">
                  {evaluation.nextRecommendation}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {evaluation.mistakes.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      startSessionWith({
                        m: "belajar",
                        customItems: evaluation.mistakes.map((m) => m.item),
                      })
                    }
                    className="px-4 py-2 rounded-full bg-white text-[#121212] hover:bg-white/90 text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Ulangi {evaluation.mistakes.length} Soal Salah</span>
                  </button>
                )}
                {NEXT_LEVEL[level] && evaluation.accuracyPct >= 80 && (
                  <button
                    type="button"
                    onClick={() => startSessionWith({ lvl: NEXT_LEVEL[level] })}
                    className="px-4 py-2 rounded-full bg-white text-[#121212] hover:bg-white/90 text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Gauge className="w-3.5 h-3.5" />
                    <span>Naik ke Level {NEXT_LEVEL[level] === "menengah" ? "Menengah" : "Lanjut"}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => startSessionWith({})}
                  className="px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Main Lagi</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPhase("setup");
                    phaseRef.current = "setup";
                  }}
                  className="px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Ganti Operasi</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                {
                  label: "Akurasi",
                  value: `${evaluation.accuracyPct}%`,
                  sub: `${evaluation.totalCorrect} / ${evaluation.totalAnswered} benar`,
                },
                {
                  label: "Kecepatan",
                  value: `${evaluation.correctPerMinute} rpm`,
                  sub: `${evaluation.avgSecondsPerItem} detik / soal`,
                },
                {
                  label: "Streak Terbaik",
                  value: `${evaluation.maxStreak}`,
                  sub: `${evaluation.hintCount} kali buka trik`,
                },
                {
                  label: "Skor Komposit",
                  value: `${evaluation.compositeScore}`,
                  sub: formatMencongakMasteryLabel(evaluation.masteryTier),
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-black/20 border border-white/15 px-4 py-3"
                >
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-white/75">
                    {stat.label}
                  </div>
                  <div className="text-2xl font-extrabold amount text-white mt-0.5">
                    {stat.value}
                  </div>
                  <div className="text-[11px] text-white/80 mt-0.5">{stat.sub}</div>
                </div>
              ))}
            </div>
          </section>

          {evaluation.mistakes.length > 0 && (
            <section className="apple-card p-5 space-y-3">
              <h3 className="text-sm font-bold text-[var(--text-primary)]">
                Bedah Soal Keliru &amp; Trik Cepat ({evaluation.mistakes.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {evaluation.mistakes.map((m, idx) => (
                  <div
                    key={`${m.item.id}-${idx}`}
                    className="apple-sub-box p-4 rounded-2xl border border-[var(--glass-border)] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base font-extrabold text-[var(--text-primary)] amount">
                        <RichMathText text={m.item.promptExpr} /> = {formatIdNumber(m.item.answer)}
                      </span>
                      <span className="text-[11px] font-semibold text-rose-500">
                        {m.skipped
                          ? "Dilewati"
                          : `Jawabanmu: ${m.userAnswer !== null ? formatIdNumber(m.userAnswer) : "-"}`}
                      </span>
                    </div>
                    <div className="text-[11px] font-bold text-[var(--text-primary)]">
                      {m.item.trickTitle}
                    </div>
                    <ol className="list-decimal list-inside space-y-0.5 text-[11px] text-[var(--text-secondary)]">
                      {m.item.trickSteps.map((st, sIdx) => (
                        <li key={sIdx}>
                          <RichMathText text={st} />
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
