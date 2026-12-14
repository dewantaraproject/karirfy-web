import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Delete,
  Eye,
  EyeOff,
  Flame,
  Gauge,
  HelpCircle,
  Layers,
  Play,
  RotateCcw,
  SkipForward,
  Sparkles,
  Target,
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
  generateDiagnosticBatch,
  generateMencongakBatch,
  getMencongakProgressKey,
  loadMencongakProgress,
  loadMencongakWeakItems,
  MENCONGAK_ANCHOR_TABLES,
  MENCONGAK_BASE_OPERATIONS,
  MENCONGAK_LEVELS,
  MENCONGAK_MODES,
  MENCONGAK_OPERATION_GUIDES,
  MENCONGAK_OPERATIONS,
  recordMencongakMistakes,
  resolveMencongakWeakItem,
  saveMencongakSessionProgress,
  weakItemToMencongakItem,
  type MencongakAnswerLog,
  type MencongakBaseOperation,
  type MencongakEvaluation,
  type MencongakItem,
  type MencongakLevel,
  type MencongakMode,
  type MencongakOperation,
  type MencongakProgressMap,
  type MencongakWeakItem,
} from "../../lib/mencongakEngine";
import { cn } from "../../lib/utils";
import { RichMathText } from "../quiz/RichMathText";
import { MencongakGuideVisual } from "./MencongakGuideVisual";

const KEYPAD_NUMS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const CARD_VARIANT_TO_PHASE_TONE: Record<string, string> = {
  "c-wine": "c-mauve",
  "c-navy": "c-sapphire",
  "c-plum": "c-mauve",
  "c-amber": "c-dune",
  "c-red": "c-sapphire",
  "c-emerald": "c-sapphire",
  "c-pearl": "c-graphite",
};

const NEXT_LEVEL: Partial<Record<MencongakLevel, MencongakLevel>> = {
  dasar: "menengah",
  menengah: "lanjut",
};

type AnchorTabKey = "kuadrat" | "kubik" | "faktorial" | "pangkat" | "pecahan" | "ekor";
type SessionKind = "standard" | "diagnostic" | "weakbank";

const ANCHOR_TABS: Array<{ key: AnchorTabKey; label: string }> = [
  { key: "kuadrat", label: "Kuadrat 1-20" },
  { key: "kubik", label: "Kubik 1-10" },
  { key: "faktorial", label: "Faktorial 0!-7!" },
  { key: "pangkat", label: "Pangkat 2/3/5" },
  { key: "pecahan", label: "Pecahan Istimewa" },
  { key: "ekor", label: "Kunci Ekor" },
];

const DEFAULT_ANCHOR_BY_OP: Partial<Record<MencongakOperation, AnchorTabKey>> = {
  kuadrat: "kuadrat",
  faktorial: "faktorial",
  akar: "ekor",
  persen: "pecahan",
  eksponen: "pangkat",
  aljabar: "kuadrat",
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
  const [anchorTab, setAnchorTab] = useState<AnchorTabKey>("kuadrat");
  const [flashcardMode, setFlashcardMode] = useState(false);
  const [revealedCells, setRevealedCells] = useState<Set<string>>(() => new Set());
  const [sessionKind, setSessionKind] = useState<SessionKind>("standard");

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
  const [weakItems, setWeakItems] = useState<MencongakWeakItem[]>(() =>
    loadMencongakWeakItems(),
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
  const sessionKindRef = useRef<SessionKind>("standard");
  const sessionStartRef = useRef(0);
  const itemStartRef = useRef(0);
  const autoTimerRef = useRef<number | null>(null);
  const advancingRef = useRef(false);
  const finishedRef = useRef(false);

  phaseRef.current = phase;
  itemsRef.current = items;
  cursorRef.current = cursor;
  inputRef.current = inputValue;
  sessionKindRef.current = sessionKind;

  const activeOpMeta = useMemo(
    () => MENCONGAK_OPERATIONS.find((o) => o.key === operation) ?? MENCONGAK_OPERATIONS[0],
    [operation],
  );
  const activePhaseTone = CARD_VARIANT_TO_PHASE_TONE[activeOpMeta.cardVariant] ?? "c-graphite";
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
    if (result.mistakes.length > 0) {
      setWeakItems(recordMencongakMistakes(result.mistakes));
    }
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
      kind?: SessionKind;
      customItems?: MencongakItem[];
    }) => {
      const chosenOp = opts.op ?? operation;
      const chosenLvl = opts.lvl ?? level;
      const chosenMode = opts.m ?? mode;
      const nextKind = opts.kind ?? "standard";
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
      sessionKindRef.current = nextKind;
      advancingRef.current = false;
      finishedRef.current = false;
      sessionStartRef.current = Date.now();
      itemStartRef.current = Date.now();

      if (opts.op) setOperation(chosenOp);
      if (opts.lvl) setLevel(chosenLvl);
      if (opts.m) setMode(chosenMode);
      setSessionKind(nextKind);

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

  const startDiagnosticSession = useCallback(() => {
    const diagItems = generateDiagnosticBatch(`web-diag-${Date.now()}`);
    startSessionWith({
      op: "campuran",
      lvl: "menengah",
      m: "latihan",
      kind: "diagnostic",
      customItems: diagItems,
    });
  }, [startSessionWith]);

  const startWeakBankSession = useCallback(() => {
    const currentWeak = loadMencongakWeakItems();
    if (currentWeak.length === 0) return;
    startSessionWith({
      op: "campuran",
      lvl: "menengah",
      m: "belajar",
      kind: "weakbank",
      customItems: currentWeak.map((w, idx) => weakItemToMencongakItem(w, idx)),
    });
  }, [startSessionWith]);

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
        if (sessionKindRef.current === "weakbank" && !isRemediationItem) {
          setWeakItems(resolveMencongakWeakItem(current.promptExpr));
        }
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
      const next = (inputRef.current === "0" ? digit : inputRef.current + digit).slice(0, 7);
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

  const toggleRevealCell = (cellKey: string) => {
    setRevealedCells((prev) => {
      const next = new Set(prev);
      if (next.has(cellKey)) next.delete(cellKey);
      else next.add(cellKey);
      return next;
    });
  };

  const renderAnchorCell = (
    cellKey: string,
    prompt: React.ReactNode,
    answerText: string,
    elevated = false,
  ) => {
    const isHidden = flashcardMode && !revealedCells.has(cellKey);
    const cardSurface = elevated ? "bg-[var(--bg-card)] shadow-sm" : "bg-[var(--ctrl)]";
    if (!flashcardMode) {
      return (
        <div
          key={cellKey}
          className={cn(
            "px-3 py-2 rounded-xl flex items-center justify-between gap-2 whitespace-nowrap text-xs amount",
            cardSurface,
          )}
        >
          <span className="text-[var(--text-secondary)] font-semibold">{prompt}</span>
          <b className="text-[var(--text-primary)]">{answerText}</b>
        </div>
      );
    }
    return (
      <button
        key={cellKey}
        type="button"
        onClick={() => toggleRevealCell(cellKey)}
        aria-pressed={!isHidden}
        className={cn(
          "px-3 py-2 rounded-xl flex items-center justify-between gap-2 whitespace-nowrap text-xs amount transition-all text-left outline-none focus-visible:ring-2 focus-visible:ring-zinc-400/25",
          cardSurface,
          isHidden ? "opacity-75 hover:opacity-100" : "",
        )}
      >
        <span className="text-[var(--text-secondary)] font-semibold">{prompt}</span>
        <b className={isHidden ? "px-2 py-0.5 rounded-md bg-[var(--bg-card)] shadow-sm text-[var(--text-tertiary)]" : "text-[var(--text-primary)]"}>
          {isHidden ? "?" : answerText}
        </b>
      </button>
    );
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
    <div className="space-y-5" data-phase-tone={activePhaseTone}>
      {/* Header Row */}
      <div
        className={cn(
          "flex flex-col lg:flex-row lg:items-center justify-between gap-3",
          phase === "running" && "hidden lg:flex",
        )}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-bold text-[var(--text-primary)]">
              Lab Mencongak · Hitung Cepat Tanpa Buram
            </h1>
            <span className="px-2.5 py-0.5 rounded-full apple-sub-box text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              100% Gratis
            </span>
          </div>
          {phase === "setup" && (
            <p className="text-xs text-[var(--text-tertiary)] mt-1">
              Pahami pola mental kali, bagi, kuadrat, faktorial, akar, persen, eksponen, dan aljabar kilat lalu ubah menjadi refleks CAT.
            </p>
          )}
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
          {/* Quick Diagnostic & Personal Weak-Item Bank Strip */}
          <div className="apple-card p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-9 h-9 rounded-2xl bg-[var(--glass-fill-strong)] border border-[var(--glass-border)] flex items-center justify-center text-[var(--text-primary)] shrink-0">
                <Target className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[var(--text-primary)]">
                  Cek Refleks Awal &amp; Bank Soal Rawan Salah
                </div>
                <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">
                  Uji 16 soal lintas 8 topik untuk menemukan operasi paling lambat atau ulangi soal yang sering meleset.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {weakItems.length > 0 && (
                <button
                  type="button"
                  onClick={startWeakBankSession}
                  className="px-3.5 py-2 rounded-full inner-pseudo-glass text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Latih Bank Salah ({weakItems.length})</span>
                </button>
              )}
              <button
                type="button"
                onClick={startDiagnosticSession}
                className="px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition-opacity"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Cek Refleks Awal (16 Soal)</span>
              </button>
            </div>
          </div>

          {/* 9 Operation Cards (Apple Liquid Glass Neutral + Active Jewel Card) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
            {MENCONGAK_OPERATIONS.map((op) => {
              const selected = operation === op.key;
              const entry = progressMap[getMencongakProgressKey(op.key, level)];
              return (
                <button
                  key={op.key}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setOperation(op.key);
                    const nextAnchor = DEFAULT_ANCHOR_BY_OP[op.key];
                    if (nextAnchor) setAnchorTab(nextAnchor);
                  }}
                  className={cn(
                    selected
                      ? cn(op.cardVariant, "p-4 text-left flex flex-col justify-between gap-2.5 transition-all shadow-md outline-none focus-visible:ring-2 focus-visible:ring-zinc-400/25")
                      : "p-4 rounded-[22px] bg-[var(--ctrl)] text-left flex flex-col justify-between gap-2.5 transition-all hover:opacity-90 outline-none focus-visible:ring-2 focus-visible:ring-zinc-400/25",
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center text-sm font-extrabold text-white shrink-0",
                          selected
                            ? "bg-white/15"
                            : cn(op.cardVariant, "!rounded-xl"),
                        )}
                      >
                        {op.symbol}
                      </span>
                      <div className="min-w-0">
                        <div
                          className={cn(
                            "text-sm font-bold leading-tight truncate",
                            selected ? "text-white" : "text-[var(--text-primary)]",
                          )}
                        >
                          {op.label}
                        </div>
                        <div
                          className={cn(
                            "text-[10.5px] font-semibold mt-0.5",
                            selected ? "text-white/80" : "text-[var(--text-tertiary)]",
                          )}
                        >
                          {formatMencongakMasteryLabel(entry?.masteryTier)}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {entry?.bestRpm ? (
                        <span
                          className={cn(
                            "px-2 py-0.5 rounded-full text-[10px] font-bold amount",
                            selected
                              ? "bg-white/15 text-white"
                              : "bg-[var(--glass-fill-strong)] text-[var(--text-secondary)]",
                          )}
                        >
                          {entry.bestRpm} rpm
                        </span>
                      ) : null}
                      {selected && (
                        <span className="px-2 py-0.5 rounded-full bg-white text-[#121212] text-[10px] font-extrabold inline-flex items-center gap-1">
                          <Check className="w-2.5 h-2.5" />
                          <span>Aktif</span>
                        </span>
                      )}
                    </div>
                  </div>
                  <p
                    className={cn(
                      "text-[11.5px] leading-relaxed",
                      selected ? "text-white/85" : "text-[var(--text-secondary)]",
                    )}
                  >
                    {op.summary}
                  </p>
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
                        "p-3.5 rounded-2xl text-left transition-all flex flex-col justify-between gap-2 outline-none focus-visible:ring-2 focus-visible:ring-zinc-400/25",
                        selected
                          ? "bg-[var(--accent)] text-[var(--accent-ink)] shadow-sm"
                          : "bg-[var(--ctrl)] text-[var(--text-primary)] hover:opacity-90",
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
                className="flex items-center gap-2 text-left rounded-xl px-1.5 py-1 -mx-1.5 outline-none focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400/25 hover:bg-[var(--ctrl)] transition-colors"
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
                      "apple-segmented-btn outline-none",
                      guideTab === "trik" && "apple-segmented-btn-active",
                    )}
                  >
                    Trik Inti ({activeGuides.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setGuideTab("jangkar")}
                    className={cn(
                      "apple-segmented-btn outline-none",
                      guideTab === "jangkar" && "apple-segmented-btn-active",
                    )}
                  >
                    Tabel Jangkar Hafalan
                  </button>
                </div>
              )}
            </div>

            {guideOpen && guideTab === "trik" && (
              <div className="space-y-3.5">
                {activeGuides.map((rule) => (
                  <article
                    key={rule.title}
                    className="rounded-2xl bg-[var(--ctrl)] p-4 sm:p-5 space-y-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-xs sm:text-sm font-extrabold text-[var(--text-primary)]">
                        <RichMathText text={rule.title} />
                      </h4>
                      <span className="px-2.5 py-1 rounded-xl bg-[var(--bg-card)] shadow-sm text-[11px] font-bold text-[var(--text-primary)] amount">
                        <RichMathText text={`${rule.exampleProblem} = ${rule.exampleAnswer}`} />
                      </span>
                    </div>

                    <div className="rounded-xl bg-[var(--bg-card)] shadow-sm px-3.5 py-2.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                      <span className="font-bold text-[var(--text-primary)]">Kenapa polanya bekerja: </span>
                      <RichMathText text={rule.whyItWorks} />
                    </div>

                    <MencongakGuideVisual visual={rule.visual} />

                    <ol className="space-y-2">
                      {rule.steps.map((step, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                          <span className="w-5 h-5 rounded-full bg-[var(--bg-card)] shadow-sm text-[11px] font-extrabold text-[var(--text-primary)] flex items-center justify-center shrink-0 mt-0.5">
                            {sIdx + 1}
                          </span>
                          <div className="flex-1">
                            <RichMathText text={step.detail} />
                            {step.highlight ? (
                              <span
                                className="ml-1.5 inline-flex items-center rounded-lg px-2 py-0.5 text-[11px] font-bold"
                                style={{ background: "var(--phase-tint)", color: "var(--phase-ink)" }}
                              >
                                <RichMathText text={step.highlight} />
                              </span>
                            ) : null}
                          </div>
                        </li>
                      ))}
                    </ol>

                    <p className="text-[11px] text-[var(--text-tertiary)] leading-relaxed">
                      Tips: <RichMathText text={rule.tip} />
                    </p>
                  </article>
                ))}
              </div>
            )}

            {guideOpen && guideTab === "jangkar" && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {ANCHOR_TABS.map((tab) => (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setAnchorTab(tab.key)}
                        className={cn(
                          "px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all",
                          anchorTab === tab.key
                            ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                            : "inner-pseudo-glass text-[var(--text-secondary)]",
                        )}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-pressed={flashcardMode}
                      onClick={() => {
                        setFlashcardMode((v) => !v);
                        setRevealedCells(new Set());
                      }}
                      className={cn(
                        "px-3 py-1.5 rounded-full text-[11px] font-bold inline-flex items-center gap-1.5 transition-all",
                        flashcardMode
                          ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                          : "inner-pseudo-glass text-[var(--text-primary)]",
                      )}
                    >
                      {flashcardMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>Mode Uji Hafalan</span>
                    </button>
                    {flashcardMode && revealedCells.size > 0 && (
                      <button
                        type="button"
                        onClick={() => setRevealedCells(new Set())}
                        className="px-2.5 py-1.5 rounded-full inner-pseudo-glass text-[11px] font-semibold text-[var(--text-secondary)]"
                      >
                        Tutup Semua
                      </button>
                    )}
                  </div>
                </div>

                {flashcardMode && (
                  <p className="text-[11px] text-[var(--text-tertiary)]">
                    Ketuk kartu mana saja untuk mengecek hafalanmu sebelum mulai latihan.
                  </p>
                )}

                {anchorTab === "kuadrat" && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2">
                    {MENCONGAK_ANCHOR_TABLES.squares1to20.map((row) =>
                      renderAnchorCell(`sq-${row.n}`, `${row.n}\u00b2 =`, formatIdNumber(row.val)),
                    )}
                  </div>
                )}

                {anchorTab === "kubik" && (
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {MENCONGAK_ANCHOR_TABLES.cubes1to10.map((row) =>
                      renderAnchorCell(`cb-${row.n}`, `${row.n}\u00b3 =`, formatIdNumber(row.val)),
                    )}
                  </div>
                )}

                {anchorTab === "faktorial" && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {MENCONGAK_ANCHOR_TABLES.factorials0to7.map((row) =>
                      renderAnchorCell(`fac-${row.n}`, `${row.n}! =`, formatIdNumber(row.val)),
                    )}
                  </div>
                )}

                {anchorTab === "pangkat" && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {MENCONGAK_ANCHOR_TABLES.powersQuick.map((row) =>
                      renderAnchorCell(
                        `pw-${row.expr}`,
                        <>
                          <RichMathText text={row.expr} /> =
                        </>,
                        formatIdNumber(row.val),
                      ),
                    )}
                  </div>
                )}

                {anchorTab === "pecahan" && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2">
                    {MENCONGAK_ANCHOR_TABLES.specialFractions.map((row) =>
                      renderAnchorCell(`fr-${row.frac}`, row.pct, row.frac),
                    )}
                  </div>
                )}

                {anchorTab === "ekor" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-[var(--ctrl)] p-4 space-y-2">
                      <div className="text-xs font-bold text-[var(--text-primary)]">
                        Kunci Ekor Akar Kuadrat ({"\u221a"})
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
                        {MENCONGAK_ANCHOR_TABLES.squareRootEndings.map((row) =>
                          renderAnchorCell(`sr-${row.lastDigit}`, `Ekor \u221a${row.lastDigit}`, row.candidates, true),
                        )}
                      </div>
                    </div>
                    <div className="rounded-2xl bg-[var(--ctrl)] p-4 space-y-2">
                      <div className="text-xs font-bold text-[var(--text-primary)]">
                        Kunci Ekor Akar Pangkat Tiga ({"\u221b"})
                      </div>
                      <div className="space-y-1.5 text-[11px]">
                        {MENCONGAK_ANCHOR_TABLES.cubeRootEndings.map((row) =>
                          renderAnchorCell(`cr-${row.lastDigit}`, `Ekor ${row.lastDigit}`, row.rootDigit, true),
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      )}

      {/* PHASE 2: RUNNING ARENA (2-Column Desktop Focus Stage) */}
      {phase === "running" && currentItem && (
        <div className="max-w-5xl mx-auto">
          <div className="apple-card p-4 sm:p-5 space-y-3.5">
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
                  {sessionKind === "diagnostic"
                    ? "Cek Refleks Awal"
                    : sessionKind === "weakbank"
                      ? "Latih Bank Salah"
                      : `${activeOpMeta.label} · ${activeLevelMeta.shortLabel}`}
                  {isRemediationRound ? " · Ulang Salah" : ""}
                </span>
                {streak >= 2 && (
                  <span
                    className="px-2.5 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1 amount"
                    style={{ background: "var(--phase-tint)", color: "var(--phase-ink)" }}
                  >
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
                        ? "bg-[var(--accent)] text-[var(--accent-ink)]"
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

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              {/* Left 7 Cols: Prompt Stage & Inline Dynamic Trick */}
              <div className="lg:col-span-7 space-y-3">
                <div
                  className="rounded-3xl p-5 sm:p-7 min-h-[168px] flex flex-col items-center justify-center gap-3.5 transition-colors bg-[var(--ctrl)]"
                  style={feedbackState?.kind === "correct" ? { background: "var(--phase-soft)" } : undefined}
                >
                  <div
                    className="font-extrabold text-[var(--text-primary)] tracking-tight text-center amount select-none max-w-full flex flex-wrap items-center justify-center leading-snug"
                    style={{ fontSize: "clamp(1.65rem, 3.6vw, 2.75rem)" }}
                    data-testid="mencongak-prompt"
                  >
                    <RichMathText text={currentItem.promptExpr} />
                  </div>

                  <div className="flex items-center justify-center gap-3 w-full max-w-xs">
                    <span className="text-xl sm:text-2xl font-bold text-[var(--text-tertiary)]">=</span>
                    <div
                      role="status"
                      aria-label="Jawaban saat ini"
                      data-testid="mencongak-input-display"
                      className="flex-1 min-h-[48px] sm:min-h-[52px] px-4 rounded-2xl bg-[var(--bg-card)] shadow-sm flex items-center justify-center text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] amount tracking-wide"
                    >
                      {inputValue ? formatIdNumber(Number(inputValue)) : <span className="opacity-30">?</span>}
                    </div>
                  </div>

                  {feedbackState && (
                    <div
                      className={cn(
                        "text-xs font-bold inline-flex items-center gap-1.5 px-3 py-1 rounded-full",
                        feedbackState.kind === "wrong" && "bg-[var(--bg-card)] text-[var(--text-secondary)] shadow-sm",
                      )}
                      style={
                        feedbackState.kind === "correct"
                          ? { background: "var(--phase-tint-strong)", color: "var(--phase-ink)" }
                          : undefined
                      }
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
                  <div className="rounded-2xl bg-[var(--ctrl)] p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>
                          Trik Cepat: <RichMathText text={currentItem.trickTitle} />
                        </span>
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
                    <ol className="space-y-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                      {currentItem.trickSteps.map((step, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2.5">
                          <span className="w-5 h-5 rounded-full bg-[var(--bg-card)] shadow-sm text-[11px] font-extrabold text-[var(--text-primary)] flex items-center justify-center shrink-0 mt-0.5">
                            {sIdx + 1}
                          </span>
                          <span className="flex-1">
                            <RichMathText text={step} />
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>

              {/* Right 5 Cols: Tactile Keypad Always Above the Fold */}
              <div className="lg:col-span-5 rounded-2xl bg-[var(--ctrl)] p-3.5 sm:p-4 space-y-3">
                <div className="flex items-center justify-between text-[11px] text-[var(--text-tertiary)] px-1">
                  <span className="font-semibold text-[var(--text-secondary)]">
                    {sessionKind === "diagnostic" ? "Diagnostic 8 Topik" : activeModeMeta.label}
                  </span>
                  <span className="amount">
                    {logsRef.current.filter((l) => l.correct).length}/{logsRef.current.length} benar
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {KEYPAD_NUMS.map((digit) => (
                    <button
                      key={digit}
                      type="button"
                      onClick={() => appendDigit(String(digit))}
                      className="h-11 sm:h-12 rounded-2xl inner-pseudo-glass text-base font-bold text-[var(--text-primary)] hover:bg-[var(--glass-fill-strong)] active:scale-95 transition-all amount"
                    >
                      {digit}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={backspaceDigit}
                    aria-label="Hapus digit"
                    className="h-11 sm:h-12 rounded-2xl inner-pseudo-glass text-xs font-bold text-[var(--text-secondary)] flex items-center justify-center gap-1 active:scale-95 transition-all"
                  >
                    <Delete className="w-4 h-4" />
                    <span>Hapus</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => appendDigit("0")}
                    className="h-11 sm:h-12 rounded-2xl inner-pseudo-glass text-base font-bold text-[var(--text-primary)] hover:bg-[var(--glass-fill-strong)] active:scale-95 transition-all amount"
                  >
                    0
                  </button>
                  <button
                    type="button"
                    onClick={submitManual}
                    className="h-11 sm:h-12 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold flex items-center justify-center gap-1 active:scale-95 transition-all shadow-sm"
                  >
                    <span>{feedbackState?.showTrick ? "Lanjut" : "Cek"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--text-tertiary)] pt-0.5">
                  <span className="hidden sm:inline">Keyboard: 0-9 ketik, Enter cek, H trik</span>
                  <button
                    type="button"
                    disabled={Boolean(feedbackState?.showTrick)}
                    onClick={() =>
                      recordAndAdvance({ userAnswer: null, correct: false, skipped: true })
                    }
                    className="flex-1 sm:flex-none justify-center px-3 py-1.5 rounded-full inner-pseudo-glass inline-flex items-center gap-1 font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-40"
                  >
                    <SkipForward className="w-3 h-3" />
                    <span>Lewati</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PHASE 3: EVALUATION & MISTAKE REVIEW */}
      {phase === "result" && evaluation && (
        <div className="space-y-4">
          <section className={cn(sessionKind === "diagnostic" ? "c-navy" : activeOpMeta.cardVariant, "p-6 space-y-5")}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-[10px] font-bold uppercase tracking-wider text-white">
                    <Award className="w-3 h-3" />
                    <span>{formatMencongakMasteryLabel(evaluation.masteryTier)}</span>
                  </span>
                  {isNewBestRpm && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/20 text-white text-[10px] font-bold uppercase tracking-wider">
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
                  {sessionKind === "diagnostic"
                    ? "Hasil Cek Refleks Awal (16 Soal)"
                    : sessionKind === "weakbank"
                      ? "Hasil Latihan Bank Salah"
                      : `${activeOpMeta.label} · ${activeLevelMeta.shortLabel} (${activeModeMeta.label})`}
                </h2>
                <p className="text-xs text-white/85 max-w-2xl leading-relaxed">
                  {evaluation.nextRecommendation}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {evaluation.weakestOperation && (
                  <button
                    type="button"
                    onClick={() =>
                      startSessionWith({
                        op: evaluation.weakestOperation!,
                        lvl: "dasar",
                        m: "belajar",
                        kind: "standard",
                      })
                    }
                    className="px-4 py-2 rounded-full bg-white text-[#121212] hover:bg-white/90 text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Target className="w-3.5 h-3.5" />
                    <span>
                      Latih Titik Terlemah:{" "}
                      {MENCONGAK_OPERATIONS.find((o) => o.key === evaluation.weakestOperation)?.label ??
                        evaluation.weakestOperation}
                    </span>
                  </button>
                )}
                {evaluation.mistakes.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      startSessionWith({
                        m: "belajar",
                        kind: sessionKind,
                        customItems: evaluation.mistakes.map((m) => m.item),
                      })
                    }
                    className="px-4 py-2 rounded-full bg-white text-[#121212] hover:bg-white/90 text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Ulangi {evaluation.mistakes.length} Soal Salah</span>
                  </button>
                )}
                {sessionKind === "standard" && NEXT_LEVEL[level] && evaluation.accuracyPct >= 80 && (
                  <button
                    type="button"
                    onClick={() => startSessionWith({ lvl: NEXT_LEVEL[level], kind: "standard" })}
                    className="px-4 py-2 rounded-full bg-white text-[#121212] hover:bg-white/90 text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Gauge className="w-3.5 h-3.5" />
                    <span>Naik ke Level {NEXT_LEVEL[level] === "menengah" ? "Menengah" : "Lanjut"}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    sessionKind === "diagnostic"
                      ? startDiagnosticSession()
                      : startSessionWith({ kind: sessionKind })
                  }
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

          {(sessionKind === "diagnostic" || operation === "campuran") && (
            <section className="apple-card p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  Peta Akurasi Per Operasi
                </h3>
                {evaluation.weakestOperation && (
                  <span className="text-xs font-semibold text-[var(--text-tertiary)]">
                    Prioritas utama:{" "}
                    <b className="text-[var(--text-primary)]">
                      {MENCONGAK_OPERATIONS.find((o) => o.key === evaluation.weakestOperation)?.label}
                    </b>
                  </span>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {MENCONGAK_BASE_OPERATIONS.filter((op) => evaluation.byOperation[op].answered > 0).map(
                  (opKey) => {
                    const meta = MENCONGAK_OPERATIONS.find((o) => o.key === opKey);
                    const stat = evaluation.byOperation[opKey];
                    const isWeak = evaluation.weakestOperation === opKey;
                    return (
                      <button
                        key={opKey}
                        type="button"
                        onClick={() =>
                          startSessionWith({ op: opKey, lvl: "dasar", m: "belajar", kind: "standard" })
                        }
                        className="rounded-2xl bg-[var(--ctrl)] p-3 text-left space-y-1.5 transition-all hover:opacity-90 outline-none focus-visible:ring-2 focus-visible:ring-zinc-400/25"
                        style={isWeak ? { background: "var(--phase-tint)" } : undefined}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[var(--text-primary)]">
                            {meta?.symbol} {meta?.label ?? opKey}
                          </span>
                          <span className="text-xs font-extrabold amount text-[var(--text-primary)]">
                            {stat.accuracyPct}%
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[var(--bg-card)] overflow-hidden">
                          <div
                            className="h-full bg-[var(--accent)]"
                            style={{ width: `${Math.max(4, stat.accuracyPct)}%` }}
                          />
                        </div>
                        <div className="text-[10.5px] text-[var(--text-tertiary)]">
                          {stat.correct}/{stat.answered} benar {isWeak ? "(Klik untuk latih)" : ""}
                        </div>
                      </button>
                    );
                  },
                )}
              </div>
            </section>
          )}

          {evaluation.mistakes.length > 0 && (
            <section className="apple-card p-5 space-y-3">
              <h3 className="text-sm font-bold text-[var(--text-primary)]">
                Bedah Soal Keliru &amp; Trik Cepat ({evaluation.mistakes.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {evaluation.mistakes.map((m, idx) => (
                  <div
                    key={`${m.item.id}-${idx}`}
                    className="rounded-2xl bg-[var(--ctrl)] p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base font-extrabold text-[var(--text-primary)] amount">
                        <RichMathText text={m.item.promptExpr} /> = {formatIdNumber(m.item.answer)}
                      </span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-[var(--bg-card)] text-[var(--text-secondary)] shadow-sm">
                        {m.skipped
                          ? "Dilewati"
                          : `Jawabanmu: ${m.userAnswer !== null ? formatIdNumber(m.userAnswer) : "-"}`}
                      </span>
                    </div>
                    <div className="text-[11px] font-bold text-[var(--text-primary)]">
                      <RichMathText text={m.item.trickTitle} />
                    </div>
                    <ol className="space-y-1.5 text-[11px] text-[var(--text-secondary)]">
                      {m.item.trickSteps.map((st, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2">
                          <span className="w-4 h-4 rounded-full bg-[var(--bg-card)] shadow-sm text-[10px] font-extrabold text-[var(--text-primary)] flex items-center justify-center shrink-0 mt-0.5">
                            {sIdx + 1}
                          </span>
                          <span className="flex-1">
                            <RichMathText text={st} />
                          </span>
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
