import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type {
  ArtifactItem,
  AttemptRecord,
  CpnsQuotaTrack,
  DailyProgressState,
  EvaluatedCurriculumRoadmap,
  ExamPlan,
  QuestionItem,
  QuizResultPayload,
  QuizSessionConfig,
  SavedQuestionEntry,
  SkdScoreSnapshot,
  SkdTryoutHistoryEntry,
  SmartDailyMission,
} from "../types";
import { useAuth } from "./AuthContext";
import { KIPRAH_STORAGE_KEYS } from "../lib/sessionCleanup";
import { supabase, withTimeout } from "../lib/supabase";
import { DEFAULT_ARTIFACTS, fetchArtifactsCatalog, markArtifactAsRead } from "../data/artifactsCatalog";
import {
  buildSmartDailyMissions,
  DEFAULT_DAILY_PROGRESS_STATE,
  evaluateCurriculumRoadmap,
  loadDailyProgressState,
  saveDailyProgressState,
  toLocalISO,
} from "../lib/curriculumRoadmap";
import {
  getDueMistakes,
  getSavedQuestionId,
  loadSavedQuestions,
  loadSavedQuestionTombstones,
  reconcileQuizResultWithMistakeBank,
  removeMistakeInMap,
  saveSavedQuestions,
  saveSavedQuestionTombstones,
  toggleBookmarkInMap,
  updateQuestionNoteInMap,
} from "../lib/mistakeBankService";
import {
  enqueueOfflineAttempt,
  flushPendingOfflineAttempts,
  getPendingOfflineAttempts,
  newOfflineAttemptId,
  uploadOfflineAttempt,
} from "../lib/offlineSyncService";
import {
  pullStudyVault,
  pushStudyVault,
  scheduleStudyVaultPush,
  VAULT_DIRTY_EVENT,
} from "../lib/studyVaultSyncService";
import {
  applyStudyResult,
  EMPTY_PREPARATION,
  loadPreparation,
  recordSkdTryoutHistoryEntry,
  savePreparation,
  type PreparationState,
} from "../lib/studyPreparation";
import {
  captureTopicSession,
  loadTopicSessions,
  saveTopicSessions,
  type TopicSession,
} from "../lib/topicTrends";
import {
  buildActivityBuckets,
  buildCompetencyRadar,
  buildScoreTrajectory,
  buildSkdTryoutTrend,
  buildTopicTrendBundle,
  buildTrackPassingReadiness,
  computeStudyStreakAndHabits,
  getSkdQuotaThresholds,
  summarizeMistakeBank,
} from "../lib/statsAnalytics";
import {
  canStartMeteredSession,
  computeDailyQuotaStatus,
  type DailyQuotaStatus,
  type QuotaLockReason,
} from "../lib/tierAccess";
import { gradeQuestionAnswer } from "../lib/examTaxonomy";
import { markQuestionsAsSeen } from "../lib/seenQuestions";
import {
  deleteQuizDraft,
  readQuizDraft,
  writeQuizDraft,
  type QuizDraft,
} from "../lib/quizDraft";
import type { KraepelinEvaluation } from "../lib/kraepelinEngine";
import { MENCONGAK_MODES, MENCONGAK_OPERATIONS, type MencongakEvaluation } from "../lib/mencongakEngine";

export interface QuotaPromptState {
  reason: QuotaLockReason;
  targetTitle?: string;
}

export interface SessionQuotaCheckParams {
  source: "exercise" | "assessment";
  title?: string;
  isDailySprint?: boolean;
  isMistakeDrill?: boolean;
  isDiagnostic?: boolean;
  isWeekendTryout?: boolean;
}

const ACTIVE_QUIZ_SESSION_FLAG = "karirfy_active_quiz_session";
const LAST_SKD_SNAPSHOT_KEY = "karirfy_last_skd_snapshot_v1";

function readStoredSkdSnapshot(): SkdScoreSnapshot | null {
  try {
    const raw = localStorage.getItem(LAST_SKD_SNAPSHOT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SkdScoreSnapshot>;
    if (
      typeof parsed?.twk === "number" &&
      typeof parsed?.tiu === "number" &&
      typeof parsed?.tkp === "number"
    ) {
      return {
        twk: Math.max(0, Math.min(150, Math.round(parsed.twk))),
        tiu: Math.max(0, Math.min(175, Math.round(parsed.tiu))),
        tkp: Math.max(0, Math.min(225, Math.round(parsed.tkp))),
        total: Math.round(parsed.total ?? parsed.twk + parsed.tiu + parsed.tkp),
        passedPg: Boolean(parsed.passedPg),
        quizName: String(parsed.quizName || "Simulasi SKD CPNS"),
        savedAt: String(parsed.savedAt || new Date().toISOString()),
      };
    }
  } catch {
    // ignore storage restriction
  }
  return null;
}

function extractSkdSnapshot(result: QuizResultPayload): SkdScoreSnapshot | null {
  if (result.isMistakeDrill) return null;
  if (
    result.studySession?.track === "Kedinasan" ||
    /kedinasan/i.test(result.quizName || "") ||
    /kedinasan/i.test(result.officialSummary?.examLabel || "")
  ) {
    return null;
  }
  const subs = result.officialSummary?.subtests;
  if (!subs || subs.length < 3) return null;
  const twk = subs.find((s) => s.label.toUpperCase() === "TWK");
  const tiu = subs.find((s) => s.label.toUpperCase() === "TIU");
  const tkp = subs.find((s) => s.label.toUpperCase() === "TKP");
  if (!twk || !tiu || !tkp) return null;
  if (twk.maxPoints !== 150 || tiu.maxPoints !== 175 || tkp.maxPoints !== 225) {
    return null;
  }
  return {
    twk: Math.max(0, Math.min(150, Math.round(twk.points))),
    tiu: Math.max(0, Math.min(175, Math.round(tiu.points))),
    tkp: Math.max(0, Math.min(225, Math.round(tkp.points))),
    total: Math.round(result.officialSummary?.totalPoints ?? twk.points + tiu.points + tkp.points),
    passedPg: Boolean(result.officialSummary?.passed),
    quizName: result.quizName,
    savedAt: new Date().toISOString(),
  };
}

function addDaysIso(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return toLocalISO(d);
}

export const DEFAULT_EXAM_PLAN: ExamPlan = {
  examDate: addDaysIso(120),
  examStartDate: toLocalISO(new Date()),
  dailyMinutesGoal: 30,
  weeklyGoal: 7,
  reminderTime: "19:30",
  reminderEnabled: false,
};

function mergeAttempts(
  current: AttemptRecord[],
  pending: AttemptRecord[],
  remote: AttemptRecord[],
): AttemptRecord[] {
  const byId = new Map<string, AttemptRecord>();
  for (const row of [...current, ...pending, ...remote]) {
    if (row?.id) byId.set(row.id, row);
  }
  return Array.from(byId.values()).sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  );
}

interface KarirfyDataContextValue {
  syncing: boolean;
  lastSyncedAt: string | null;
  attempts: AttemptRecord[];
  artifacts: ArtifactItem[];
  readArtifactIds: string[];
  savedQuestionsMap: Record<string, SavedQuestionEntry>;
  preparation: PreparationState;
  topicSessions: TopicSession[];
  examPlan: ExamPlan;
  todayISO: string;
  dailyProgress: DailyProgressState;
  cpnsQuotaTrack: CpnsQuotaTrack;
  setCpnsQuotaTrack: (track: CpnsQuotaTrack) => void;
  cpnsSensoryNetra: boolean;
  setCpnsSensoryNetra: (v: boolean) => void;
  quotaStatus: DailyQuotaStatus;
  roadmap: EvaluatedCurriculumRoadmap;
  missions: SmartDailyMission[];
  trends: ReturnType<typeof buildTopicTrendBundle>;
  radar: ReturnType<typeof buildCompetencyRadar>;
  streak: ReturnType<typeof computeStudyStreakAndHabits>;
  trajectory: ReturnType<typeof buildScoreTrajectory>;
  weeklyBuckets: ReturnType<typeof buildActivityBuckets>;
  trackReadiness: ReturnType<typeof buildTrackPassingReadiness>;
  skdTryoutTrend: ReturnType<typeof buildSkdTryoutTrend>;
  mistakeSummary: ReturnType<typeof summarizeMistakeBank>;
  dueMistakeCount: number;
  activeQuiz: QuizSessionConfig | null;
  lastQuizResult: QuizResultPayload | null;
  lastSkdSnapshot: SkdScoreSnapshot | null;
  savedQuizDraft: QuizDraft | null;
  resumedDraftSnapshot: QuizDraft | null;
  quotaPrompt: QuotaPromptState | null;
  dismissQuotaPrompt: () => void;
  checkSessionAllowed: (params: SessionQuotaCheckParams) => boolean;
  startQuizSession: (config: QuizSessionConfig) => void;
  openQuizResult: (result: QuizResultPayload) => void;
  resumeSavedQuizDraft: () => void;
  discardSavedQuizDraft: () => void;
  persistQuizDraftProgress: (draft: QuizDraft) => void;
  pauseAndSaveQuizSession: (draft?: QuizDraft | null) => void;
  dismissUnstartedQuizSession: () => void;
  closeQuizSession: () => void;
  completeQuizSession: (result: QuizResultPayload) => Promise<void>;
  recordKraepelinAttempt: (
    evaluation: KraepelinEvaluation,
    presetTitle: string,
    durationSec: number,
  ) => Promise<void>;
  recordMencongakAttempt: (
    evaluation: MencongakEvaluation,
    durationSec: number,
  ) => Promise<void>;
  markArtifactRead: (id: number | string) => Promise<void>;
  toggleBookmark: (q: QuestionItem) => void;
  updateQuestionNote: (id: string, note: string, question?: QuestionItem) => void;
  removeMistake: (id: string) => void;
  recordModuleQuizMistakes: (
    items: Array<{ question: QuestionItem; userAnswer: string }>,
  ) => void;
  toggleMissionDone: (id: string) => void;
  updatePreparation: (next: PreparationState) => void;
  updateExamPlan: (patch: Partial<ExamPlan>) => void;
  refreshAllData: () => Promise<void>;
}

const KarirfyDataContext = createContext<KarirfyDataContextValue | null>(null);

const CPNS_QUOTA_KEY = "karirfy_cpns_quota_track";
const CPNS_SENSORY_NETRA_KEY = "karirfy_cpns_sensory_netra";

export const KarirfyDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { userId, isGuest, profile } = useAuth();
  const [syncing, setSyncing] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  const [attempts, setAttempts] = useState<AttemptRecord[]>(() => {
    try {
      const raw = localStorage.getItem(KIPRAH_STORAGE_KEYS.guestAttempts);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as AttemptRecord[]) : [];
    } catch {
      return [];
    }
  });
  const [artifacts, setArtifacts] = useState<ArtifactItem[]>(DEFAULT_ARTIFACTS);
  const [readArtifactIds, setReadArtifactIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(KIPRAH_STORAGE_KEYS.readArtifacts);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch {
      return [];
    }
  });
  const [savedQuestionsMap, setSavedQuestionsMap] = useState<Record<string, SavedQuestionEntry>>(
    () => loadSavedQuestions(),
  );
  const [preparation, setPreparation] = useState<PreparationState>(() => loadPreparation());
  const [topicSessions, setTopicSessions] = useState<TopicSession[]>(() => loadTopicSessions());
  const [examPlan, setExamPlan] = useState<ExamPlan>(() => {
    try {
      const raw = localStorage.getItem(KIPRAH_STORAGE_KEYS.examPlan);
      return raw ? { ...DEFAULT_EXAM_PLAN, ...JSON.parse(raw) } : DEFAULT_EXAM_PLAN;
    } catch {
      return DEFAULT_EXAM_PLAN;
    }
  });
  const [todayISO, setTodayISO] = useState<string>(() => toLocalISO(new Date()));
  const [dailyProgress, setDailyProgress] = useState<DailyProgressState>(() =>
    loadDailyProgressState(toLocalISO(new Date())),
  );
  const [cpnsQuotaTrack, setCpnsQuotaTrackState] = useState<CpnsQuotaTrack>(() => {
    try {
      const val = localStorage.getItem(CPNS_QUOTA_KEY);
      if (val === "cumlaude_diaspora" || val === "disabilitas_papua" || val === "olahragawan") {
        return val;
      }
    } catch {
      // ignore
    }
    return "umum";
  });
  const [cpnsSensoryNetra, setCpnsSensoryNetraState] = useState<boolean>(() => {
    try {
      return localStorage.getItem(CPNS_SENSORY_NETRA_KEY) === "true";
    } catch {
      return false;
    }
  });

  const [activeQuiz, setActiveQuiz] = useState<QuizSessionConfig | null>(null);
  const [lastQuizResult, setLastQuizResult] = useState<QuizResultPayload | null>(null);
  const [lastSkdSnapshot, setLastSkdSnapshot] = useState<SkdScoreSnapshot | null>(() =>
    readStoredSkdSnapshot(),
  );
  const [savedQuizDraft, setSavedQuizDraft] = useState<QuizDraft | null>(null);
  const [resumedDraftSnapshot, setResumedDraftSnapshot] = useState<QuizDraft | null>(null);
  const [quotaPrompt, setQuotaPrompt] = useState<QuotaPromptState | null>(null);

  const draftOwner = userId ?? "guest";
  const sessionOwnerKey = userId ?? (isGuest ? "guest" : "anon");
  const prevSessionOwnerRef = useRef(sessionOwnerKey);
  const refreshSeqRef = useRef(0);
  const readArtifactIdsRef = useRef<string[]>(readArtifactIds);
  const savedQuestionsMapRef = useRef<Record<string, SavedQuestionEntry>>(savedQuestionsMap);
  const activeSessionIdRef = useRef<string | null>(null);
  const draftRevisionRef = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let timerId: number | undefined;
    const syncToday = () => {
      const current = toLocalISO(new Date());
      setTodayISO((prev) => {
        if (prev === current) return prev;
        setDailyProgress(loadDailyProgressState(current));
        return current;
      });
    };
    const scheduleMidnight = () => {
      const now = new Date();
      const nextMidnight = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1,
        0,
        0,
        1,
        0,
      );
      const delay = Math.max(1000, nextMidnight.getTime() - now.getTime());
      timerId = window.setTimeout(() => {
        syncToday();
        scheduleMidnight();
      }, delay);
    };
    scheduleMidnight();
    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        syncToday();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      if (timerId !== undefined) window.clearTimeout(timerId);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    if (prevSessionOwnerRef.current === sessionOwnerKey) return;
    prevSessionOwnerRef.current = sessionOwnerKey;
    const freshSaved = loadSavedQuestions();
    savedQuestionsMapRef.current = freshSaved;
    setSavedQuestionsMap(freshSaved);
    setPreparation(loadPreparation());
    setTopicSessions(loadTopicSessions());
    setLastSkdSnapshot(readStoredSkdSnapshot());
    setDailyProgress(loadDailyProgressState(todayISO));
    try {
      const rawAttempts = localStorage.getItem(KIPRAH_STORAGE_KEYS.guestAttempts);
      const parsedAttempts = rawAttempts ? JSON.parse(rawAttempts) : [];
      setAttempts(Array.isArray(parsedAttempts) ? (parsedAttempts as AttemptRecord[]) : []);
    } catch {
      setAttempts([]);
    }
  }, [sessionOwnerKey, todayISO]);

  useEffect(() => {
    readArtifactIdsRef.current = readArtifactIds;
  }, [readArtifactIds]);

  useEffect(() => {
    savedQuestionsMapRef.current = savedQuestionsMap;
  }, [savedQuestionsMap]);

  useEffect(() => {
    let active = true;
    void readQuizDraft(draftOwner).then((draft) => {
      if (!active) return;
      setSavedQuizDraft(draft ?? null);
      if (draft && draft.questions.length > 0) {
        try {
          if (sessionStorage.getItem(ACTIVE_QUIZ_SESSION_FLAG) === "1") {
            activeSessionIdRef.current = draft.sessionId || `session-${Date.now()}`;
            draftRevisionRef.current = draft.revision ?? 0;
            setResumedDraftSnapshot(draft);
            setLastQuizResult(null);
            setActiveQuiz(draft.config);
          }
        } catch {
          // ignore sessionStorage restriction
        }
      }
    });
    return () => {
      active = false;
    };
  }, [draftOwner]);

  const quotaStatus = useMemo(
    () =>
      computeDailyQuotaStatus({
        rawTier: profile.tier,
        isPremium: profile.is_premium,
        premiumExpiryDate: profile.premium_expiry_date,
        isGuest,
        attempts,
      }),
    [profile.tier, profile.is_premium, profile.premium_expiry_date, isGuest, attempts],
  );

  const dismissQuotaPrompt = useCallback(() => {
    setQuotaPrompt(null);
  }, []);

  const checkSessionAllowed = useCallback(
    (params: SessionQuotaCheckParams): boolean => {
      const check = canStartMeteredSession(quotaStatus, params.source, {
        isDailySprint: params.isDailySprint,
        isMistakeDrill: params.isMistakeDrill,
        isDiagnostic: params.isDiagnostic,
        isWeekendTryout: params.isWeekendTryout,
      });
      if (!check.allowed && check.reason) {
        setQuotaPrompt({
          reason: check.reason,
          targetTitle: params.title,
        });
        return false;
      }
      return true;
    },
    [quotaStatus],
  );

  const setCpnsQuotaTrack = useCallback((track: CpnsQuotaTrack) => {
    setCpnsQuotaTrackState(track);
    try {
      localStorage.setItem(CPNS_QUOTA_KEY, track);
    } catch {
      // ignore
    }
  }, []);

  const setCpnsSensoryNetra = useCallback((v: boolean) => {
    const next = Boolean(v);
    setCpnsSensoryNetraState(next);
    try {
      localStorage.setItem(CPNS_SENSORY_NETRA_KEY, next ? "true" : "false");
    } catch {
      // ignore
    }
  }, []);

  const refreshAllData = useCallback(async () => {
    const seq = ++refreshSeqRef.current;
    if (!userId) {
      const artBundle = await fetchArtifactsCatalog(undefined).catch(() => ({
        artifacts: DEFAULT_ARTIFACTS,
        readIds: readArtifactIdsRef.current,
      }));
      if (seq !== refreshSeqRef.current) return;
      setArtifacts(artBundle.artifacts);
      setLastSyncedAt(new Date().toISOString());
      return;
    }

    setSyncing(true);
    try {
      const [attRes, artBundle, queued] = await Promise.all([
        withTimeout(
          supabase
            .from("user_attempts")
            .select(
              "id, user_id, created_at, attempt_type, subject_category, score, total_questions, correct_answers_count, time_taken_seconds",
            )
            .eq("user_id", userId)
            .order("created_at", { ascending: false })
            .limit(150),
          6000,
        ).catch(() => ({ data: [] as AttemptRecord[] })),
        fetchArtifactsCatalog(userId).catch(() => ({
          artifacts: DEFAULT_ARTIFACTS,
          readIds: readArtifactIdsRef.current,
        })),
        getPendingOfflineAttempts(userId).catch(() => []),
        pullStudyVault(userId, {
          onPreparationMerged: (next) => {
            if (seq === refreshSeqRef.current) setPreparation(next);
          },
          onSavedQuestionsMerged: (next) => {
            if (seq === refreshSeqRef.current) {
              savedQuestionsMapRef.current = next;
              setSavedQuestionsMap(next);
            }
          },
        }),
      ]);

      if (seq !== refreshSeqRef.current) return;

      setAttempts((prev) =>
        mergeAttempts(
          prev,
          queued.map((q) => q.attempt),
          (attRes.data ?? []) as AttemptRecord[],
        ),
      );
      setArtifacts(artBundle.artifacts);
      setReadArtifactIds(artBundle.readIds);

      await flushPendingOfflineAttempts(userId);
      if (seq !== refreshSeqRef.current) return;
      setLastSyncedAt(new Date().toISOString());
    } finally {
      if (seq === refreshSeqRef.current) {
        setSyncing(false);
      }
    }
  }, [userId]);

  useEffect(() => {
    void refreshAllData();
  }, [refreshAllData]);

  // Auto-flush pending offline attempts & Study Vault when browser regains connectivity
  useEffect(() => {
    if (!userId || typeof window === "undefined") return;
    const onOnline = () => {
      void flushPendingOfflineAttempts(userId);
      void pushStudyVault(userId);
    };
    window.addEventListener("online", onOnline);
    return () => window.removeEventListener("online", onOnline);
  }, [userId]);

  // Real-time bidirectional sync with Karirfy Mobile via Supabase Realtime
  useEffect(() => {
    if (!userId) return;

    const onDirty = () => {
      scheduleStudyVaultPush(userId, 1200);
    };
    window.addEventListener(VAULT_DIRTY_EVENT, onDirty);

    const vaultChannel = supabase
      .channel(`karirfy-vault-${userId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "user_study_vault",
          filter: `user_id=eq.${userId}`,
        },
        () => {
          void pullStudyVault(userId, {
            onPreparationMerged: (next) => setPreparation(next),
            onSavedQuestionsMerged: (next) => {
              savedQuestionsMapRef.current = next;
              setSavedQuestionsMap(next);
            },
          });
        },
      )
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "user_attempts",
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          const row = payload.new as AttemptRecord | undefined;
          if (row?.id) {
            setAttempts((prev) => mergeAttempts(prev, [], [row]));
          }
        },
      )
      .subscribe();

    return () => {
      window.removeEventListener(VAULT_DIRTY_EVENT, onDirty);
      void supabase.removeChannel(vaultChannel);
    };
  }, [userId]);

  const startQuizSession = useCallback(
    (config: QuizSessionConfig) => {
      const allowed = checkSessionAllowed({
        source: config.source,
        title: config.title || config.category,
        isDailySprint: config.isDailySprint,
        isMistakeDrill: config.isMistakeDrill,
        isDiagnostic: config.studySession?.kind === "diagnostic",
        isWeekendTryout: Boolean(config.weekendEventId),
      });
      if (!allowed) return;
      activeSessionIdRef.current = `session-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      draftRevisionRef.current = 0;
      setResumedDraftSnapshot(null);
      setLastQuizResult(null);
      setActiveQuiz(config);
      try {
        sessionStorage.setItem(ACTIVE_QUIZ_SESSION_FLAG, "1");
      } catch {
        // ignore
      }
    },
    [checkSessionAllowed],
  );

  const openQuizResult = useCallback((result: QuizResultPayload) => {
    activeSessionIdRef.current = null;
    setActiveQuiz(null);
    setResumedDraftSnapshot(null);
    setLastQuizResult(result);
  }, []);

  const resumeSavedQuizDraft = useCallback(() => {
    if (!savedQuizDraft || !savedQuizDraft.questions.length) return;
    activeSessionIdRef.current =
      savedQuizDraft.sessionId || `session-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    draftRevisionRef.current = savedQuizDraft.revision ?? 0;
    setResumedDraftSnapshot(savedQuizDraft);
    setLastQuizResult(null);
    setActiveQuiz(savedQuizDraft.config);
    try {
      sessionStorage.setItem(ACTIVE_QUIZ_SESSION_FLAG, "1");
    } catch {
      // ignore
    }
  }, [savedQuizDraft]);

  const discardSavedQuizDraft = useCallback(() => {
    activeSessionIdRef.current = null;
    setSavedQuizDraft(null);
    setResumedDraftSnapshot(null);
    try {
      sessionStorage.removeItem(ACTIVE_QUIZ_SESSION_FLAG);
    } catch {
      // ignore
    }
    void deleteQuizDraft(draftOwner);
  }, [draftOwner]);

  const persistQuizDraftProgress = useCallback(
    (draft: QuizDraft) => {
      const sid = activeSessionIdRef.current;
      if (!sid) return;
      const nextRev = ++draftRevisionRef.current;
      const stamped: QuizDraft = {
        ...draft,
        sessionId: sid,
        revision: nextRev,
        updatedAt: Date.now(),
      };
      void writeQuizDraft(
        draftOwner,
        stamped,
        () => activeSessionIdRef.current === sid && draftRevisionRef.current === nextRev,
      );
    },
    [draftOwner],
  );

  const pauseAndSaveQuizSession = useCallback(
    (draft?: QuizDraft | null) => {
      if (draft) {
        const sid = activeSessionIdRef.current ?? `session-${Date.now()}`;
        const nextRev = ++draftRevisionRef.current;
        const stamped: QuizDraft = {
          ...draft,
          sessionId: sid,
          revision: nextRev,
          updatedAt: Date.now(),
        };
        setSavedQuizDraft(stamped);
        void writeQuizDraft(draftOwner, stamped, () => draftRevisionRef.current === nextRev);
      }
      activeSessionIdRef.current = null;
      try {
        sessionStorage.removeItem(ACTIVE_QUIZ_SESSION_FLAG);
      } catch {
        // ignore
      }
      setResumedDraftSnapshot(null);
      setActiveQuiz(null);
    },
    [draftOwner],
  );

  const dismissUnstartedQuizSession = useCallback(() => {
    activeSessionIdRef.current = null;
    setActiveQuiz(null);
    setResumedDraftSnapshot(null);
    try {
      sessionStorage.removeItem(ACTIVE_QUIZ_SESSION_FLAG);
    } catch {
      // ignore
    }
  }, []);

  const closeQuizSession = useCallback(() => {
    const wasActive = Boolean(activeQuiz);
    activeSessionIdRef.current = null;
    setActiveQuiz(null);
    setLastQuizResult(null);
    setResumedDraftSnapshot(null);
    try {
      sessionStorage.removeItem(ACTIVE_QUIZ_SESSION_FLAG);
    } catch {
      // ignore
    }
    if (wasActive) {
      setSavedQuizDraft(null);
      void deleteQuizDraft(draftOwner);
    }
  }, [activeQuiz, draftOwner]);

  const commitSavedQuestions = useCallback(
    (prev: Record<string, SavedQuestionEntry>, next: Record<string, SavedQuestionEntry>) => {
      if (next === prev) return;
      const nowISO = new Date().toISOString();
      const tombstones = loadSavedQuestionTombstones();
      let tombstonesChanged = false;
      for (const id of Object.keys(prev)) {
        if (!(id in next)) {
          tombstones[id] = nowISO;
          tombstonesChanged = true;
        }
      }
      for (const id of Object.keys(next)) {
        if (id in tombstones) {
          delete tombstones[id];
          tombstonesChanged = true;
        }
      }
      if (tombstonesChanged) {
        saveSavedQuestionTombstones(tombstones);
      }
      savedQuestionsMapRef.current = next;
      saveSavedQuestions(next);
      setSavedQuestionsMap(next);
    },
    [],
  );

  const completeQuizSession = useCallback(
    async (result: QuizResultPayload) => {
      activeSessionIdRef.current = null;
      setActiveQuiz(null);
      setResumedDraftSnapshot(null);
      try {
        sessionStorage.removeItem(ACTIVE_QUIZ_SESSION_FLAG);
      } catch {
        // ignore
      }

      // Weekend Tryout submissions are graded server-side once official window publishes.
      // Never poison local attempts or Mistake Bank SRS with local 0% grading.
      if (result.weekendEventId && result.isWeekendPending) {
        if (result.weekendSubmissionStatus !== "retry") {
          setSavedQuizDraft(null);
          void deleteQuizDraft(draftOwner);
        } else {
          void readQuizDraft(draftOwner).then((draft) => {
            setSavedQuizDraft(draft ?? null);
          });
        }
        setLastQuizResult(result);
        markQuestionsAsSeen(result.questions.map((q) => q.id));
        return;
      }

      setSavedQuizDraft(null);
      void deleteQuizDraft(draftOwner);

      const prevSaved = savedQuestionsMapRef.current;
      const { nextMap, graduatedCount, advancedCount, dueReviewedCount } =
        reconcileQuizResultWithMistakeBank(
          prevSaved,
          result,
          Boolean(result.isMistakeDrill),
          todayISO,
        );
      commitSavedQuestions(prevSaved, nextMap);

      const enrichedResult: QuizResultPayload = {
        ...result,
        graduatedCount,
        advancedCount,
      };
      setLastQuizResult(enrichedResult);

      const skdSnap = extractSkdSnapshot(enrichedResult);
      if (skdSnap) {
        setLastSkdSnapshot(skdSnap);
        try {
          localStorage.setItem(LAST_SKD_SNAPSHOT_KEY, JSON.stringify(skdSnap));
        } catch {
          // ignore storage restriction
        }
      }

      const nowISO = new Date().toISOString();
      const attemptId = newOfflineAttemptId();
      const attemptRecord: AttemptRecord = {
        id: attemptId,
        user_id: userId ?? "guest",
        created_at: nowISO,
        attempt_type: result.source,
        subject_category: result.quizName,
        score: result.score,
        total_questions: result.questions.length,
        correct_answers_count: result.correctAnswers,
        time_taken_seconds: result.timeTaken,
      };

      const skdEntry: SkdTryoutHistoryEntry | null = skdSnap
        ? (() => {
            const activeQuotaTrack = result.cpnsQuotaTrack ?? cpnsQuotaTrack;
            const thresholds = getSkdQuotaThresholds(activeQuotaTrack);
            return {
              id: attemptId,
              dateISO: nowISO,
              title: result.quizName || "Tryout SKD CPNS",
              twk: skdSnap.twk,
              tiu: skdSnap.tiu,
              tkp: skdSnap.tkp,
              total: skdSnap.total,
              quotaTrack: activeQuotaTrack,
              passed: Boolean(
                result.officialSummary?.passed ??
                  ((thresholds.twk <= 0 || skdSnap.twk >= thresholds.twk) &&
                    (thresholds.tiu <= 0 || skdSnap.tiu >= thresholds.tiu) &&
                    (thresholds.tkp <= 0 || skdSnap.tkp >= thresholds.tkp) &&
                    (thresholds.total <= 0 || skdSnap.total >= thresholds.total)),
              ),
              source: result.weekendEventId
                ? "weekend"
                : result.officialSummary
                  ? "official"
                  : "estimated",
              updatedAt: nowISO,
            };
          })()
        : null;

      setAttempts((prev) => {
        const next = [attemptRecord, ...prev];
        if (!userId) {
          try {
            localStorage.setItem(KIPRAH_STORAGE_KEYS.guestAttempts, JSON.stringify(next.slice(0, 80)));
          } catch {
            // ignore
          }
        }
        return next;
      });

      const session = captureTopicSession(attemptRecord, result);
      setTopicSessions((prev) => {
        const next = [session, ...prev].slice(0, 200);
        saveTopicSessions(next);
        return next;
      });

      if (result.isMistakeDrill && dueReviewedCount > 0) {
        setDailyProgress((prev) => {
          const next = { ...prev, mistakeEvaluatedToday: true };
          saveDailyProgressState(todayISO, next);
          return next;
        });
      }

      if (result.studySession || skdEntry) {
        const studySession = result.studySession;
        const secPerQ = result.questions.length
          ? Math.max(1, Math.round(result.timeTaken / result.questions.length))
          : 45;
        setPreparation((prev) => {
          const plans = studySession
            ? applyStudyResult(
                prev.plans,
                studySession,
                result.categoryBreakdown,
                secPerQ,
                todayISO,
                result.questions,
              )
            : prev.plans;
          const skdHistory = skdEntry
            ? recordSkdTryoutHistoryEntry(prev.skdHistory, skdEntry)
            : prev.skdHistory;
          const next = { ...prev, plans, ...(skdHistory ? { skdHistory } : {}) };
          savePreparation(next);
          return next;
        });
      }

      markQuestionsAsSeen(result.questions.map((q) => q.id));

      if (userId) {
        const answers = result.questions.map((q, idx) => {
          const chosen = result.userAnswers[idx] ?? null;
          const { isCorrect } = gradeQuestionAnswer(q, chosen);
          return { question_id: q.id, user_answer: chosen, is_correct: isCorrect };
        });

        const queued = {
          localAttemptId: attemptId,
          userId,
          attempt: attemptRecord,
          answers,
        };
        const uploaded = await uploadOfflineAttempt(queued);
        if (!uploaded) {
          await enqueueOfflineAttempt(queued);
        }
        scheduleStudyVaultPush(userId, 600);
      }
    },
    [userId, todayISO, draftOwner, commitSavedQuestions, cpnsQuotaTrack],
  );

  const recordKraepelinAttempt = useCallback(
    async (evaluation: KraepelinEvaluation, presetTitle: string, durationSec: number) => {
      const attemptId = newOfflineAttemptId();
      const attemptRecord: AttemptRecord = {
        id: attemptId,
        user_id: userId ?? "guest",
        created_at: new Date().toISOString(),
        attempt_type: "assessment",
        subject_category: `Ketahanan Fokus Kraepelin · ${presetTitle}`,
        score: evaluation.compositeScore,
        total_questions: Math.max(1, evaluation.totalAnswered),
        correct_answers_count: evaluation.totalCorrect,
        time_taken_seconds: Math.max(1, Math.round(durationSec)),
      };

      setAttempts((prev) => {
        const next = [attemptRecord, ...prev];
        if (!userId) {
          try {
            localStorage.setItem(
              KIPRAH_STORAGE_KEYS.guestAttempts,
              JSON.stringify(next.slice(0, 80)),
            );
          } catch {
            // ignore
          }
        }
        return next;
      });

      if (userId) {
        const queued = {
          localAttemptId: attemptId,
          userId,
          attempt: attemptRecord,
          answers: [],
        };
        const uploaded = await uploadOfflineAttempt(queued);
        if (!uploaded) {
          await enqueueOfflineAttempt(queued);
        }
        scheduleStudyVaultPush(userId, 600);
      }
    },
    [userId],
  );

  const recordMencongakAttempt = useCallback(
    async (evaluation: MencongakEvaluation, durationSec: number) => {
      const opLabel =
        MENCONGAK_OPERATIONS.find((o) => o.key === evaluation.operation)?.label ??
        evaluation.operation;
      const modeLabel =
        MENCONGAK_MODES.find((m) => m.key === evaluation.mode)?.label ?? evaluation.mode;
      const attemptId = newOfflineAttemptId();
      const attemptRecord: AttemptRecord = {
        id: attemptId,
        user_id: userId ?? "guest",
        created_at: new Date().toISOString(),
        attempt_type: "exercise",
        subject_category: `Lab Mencongak · ${opLabel} (${modeLabel})`,
        score: evaluation.compositeScore,
        total_questions: Math.max(1, evaluation.totalAnswered),
        correct_answers_count: evaluation.totalCorrect,
        time_taken_seconds: Math.max(1, Math.round(durationSec)),
      };

      setAttempts((prev) => {
        const next = [attemptRecord, ...prev];
        if (!userId) {
          try {
            localStorage.setItem(
              KIPRAH_STORAGE_KEYS.guestAttempts,
              JSON.stringify(next.slice(0, 80)),
            );
          } catch {
            // ignore
          }
        }
        return next;
      });

      if (userId) {
        const queued = {
          localAttemptId: attemptId,
          userId,
          attempt: attemptRecord,
          answers: [],
        };
        const uploaded = await uploadOfflineAttempt(queued);
        if (!uploaded) {
          await enqueueOfflineAttempt(queued);
        }
        scheduleStudyVaultPush(userId, 600);
      }
    },
    [userId],
  );

  const markArtifactReadHandler = useCallback(
    async (id: number | string) => {
      const strId = String(id);
      const updated = await markArtifactAsRead(id, userId ?? undefined);
      setReadArtifactIds(updated.length ? updated : Array.from(new Set([...readArtifactIds, strId])));
      setDailyProgress((prev) => {
        const next = { ...prev, artifactReadToday: true };
        saveDailyProgressState(todayISO, next);
        return next;
      });
    },
    [userId, readArtifactIds, todayISO],
  );

  const toggleBookmark = useCallback(
    (q: QuestionItem) => {
      const prev = savedQuestionsMapRef.current;
      const next = toggleBookmarkInMap(prev, q);
      commitSavedQuestions(prev, next);
      if (userId) scheduleStudyVaultPush(userId, 800);
    },
    [commitSavedQuestions, userId],
  );

  const updateQuestionNote = useCallback(
    (id: string, note: string, question?: QuestionItem) => {
      const prev = savedQuestionsMapRef.current;
      const target = prev[id]?.question ?? question;
      if (!target) return;
      const next = updateQuestionNoteInMap(prev, target, note);
      commitSavedQuestions(prev, next);
      if (userId) scheduleStudyVaultPush(userId, 800);
    },
    [commitSavedQuestions, userId],
  );

  const removeMistake = useCallback(
    (id: string) => {
      const prev = savedQuestionsMapRef.current;
      const next = removeMistakeInMap(prev, id);
      commitSavedQuestions(prev, next);
      if (userId) scheduleStudyVaultPush(userId, 800);
    },
    [commitSavedQuestions, userId],
  );

  const recordModuleQuizMistakes = useCallback(
    (items: Array<{ question: QuestionItem; userAnswer: string }>) => {
      if (!items.length) return;
      const nowISO = new Date().toISOString();
      const prev = savedQuestionsMapRef.current;
      const next = { ...prev };
      for (const { question, userAnswer } of items) {
        const id = getSavedQuestionId(question);
        const existing = next[id];
        next[id] = {
          id,
          question,
          isMistake: true,
          isBookmarked: existing?.isBookmarked ?? false,
          lastUserAnswer: userAnswer,
          failureReason: "wrong",
          wrongCount: (existing?.wrongCount ?? 0) + 1,
          userNote: existing?.userNote,
          graduatedAt: undefined,
          updatedAt: nowISO,
          srsStage: 0,
          nextReviewAt: todayISO,
          lastReviewedAt: todayISO,
        };
      }
      commitSavedQuestions(prev, next);
      if (userId) scheduleStudyVaultPush(userId, 800);
    },
    [commitSavedQuestions, todayISO, userId],
  );

  const toggleMissionDone = useCallback(
    (id: string) => {
      setDailyProgress((prev) => {
        const has = prev.manualDoneIds.includes(id);
        const manualDoneIds = has
          ? prev.manualDoneIds.filter((x) => x !== id)
          : [...prev.manualDoneIds, id];
        const next = { ...prev, manualDoneIds };
        saveDailyProgressState(todayISO, next);
        return next;
      });
    },
    [todayISO],
  );

  const updatePreparation = useCallback(
    (next: PreparationState) => {
      setPreparation(next);
      savePreparation(next);
      if (userId) scheduleStudyVaultPush(userId, 800);
    },
    [userId],
  );

  const updateExamPlan = useCallback((patch: Partial<ExamPlan>) => {
    setExamPlan((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(KIPRAH_STORAGE_KEYS.examPlan, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const roadmap = useMemo(
    () =>
      evaluateCurriculumRoadmap({
        careerGoal: profile.careerGoal,
        targetAccuracy: profile.target_accuracy,
        attempts,
        readArtifactIds,
      }),
    [profile.careerGoal, profile.target_accuracy, attempts, readArtifactIds],
  );

  const savedEntries = useMemo(() => Object.values(savedQuestionsMap), [savedQuestionsMap]);
  const dueMistakeCount = useMemo(() => getDueMistakes(savedEntries, todayISO).length, [
    savedEntries,
    todayISO,
  ]);
  const mistakeSummary = useMemo(() => summarizeMistakeBank(savedEntries), [savedEntries]);

  const missions = useMemo(
    () =>
      buildSmartDailyMissions({
        roadmap,
        attempts,
        todayISO,
        artifacts,
        readArtifactIds,
        mistakeCount: dueMistakeCount,
        artifactReadToday: dailyProgress.artifactReadToday,
        mistakeEvaluatedToday: dailyProgress.mistakeEvaluatedToday,
        manualDoneIds: dailyProgress.manualDoneIds,
      }),
    [roadmap, attempts, todayISO, artifacts, readArtifactIds, dueMistakeCount, dailyProgress],
  );

  const trends = useMemo(
    () => buildTopicTrendBundle(attempts, topicSessions),
    [attempts, topicSessions],
  );
  const radar = useMemo(() => buildCompetencyRadar(trends), [trends]);
  const streak = useMemo(
    () => computeStudyStreakAndHabits(attempts, todayISO),
    [attempts, todayISO],
  );
  const trajectory = useMemo(
    () => buildScoreTrajectory(attempts, "all", 20),
    [attempts],
  );
  const weeklyBuckets = useMemo(
    () => buildActivityBuckets(attempts, "daily", todayISO),
    [attempts, todayISO],
  );
  const trackReadiness = useMemo(
    () => buildTrackPassingReadiness(profile.careerGoal, trends, cpnsQuotaTrack),
    [profile.careerGoal, trends, cpnsQuotaTrack],
  );
  const skdTryoutTrend = useMemo(
    () =>
      buildSkdTryoutTrend({
        skdHistory: preparation?.skdHistory,
        topicSessions,
        attempts,
        quotaTrack: cpnsQuotaTrack,
      }),
    [preparation?.skdHistory, topicSessions, attempts, cpnsQuotaTrack],
  );

  return (
    <KarirfyDataContext.Provider
      value={{
        syncing,
        lastSyncedAt,
        attempts,
        artifacts,
        readArtifactIds,
        savedQuestionsMap,
        preparation: preparation ?? EMPTY_PREPARATION,
        topicSessions,
        examPlan,
        todayISO,
        dailyProgress,
        cpnsQuotaTrack,
        setCpnsQuotaTrack,
        cpnsSensoryNetra,
        setCpnsSensoryNetra,
        quotaStatus,
        roadmap,
        missions,
        trends,
        radar,
        streak,
        trajectory,
        weeklyBuckets,
        trackReadiness,
        skdTryoutTrend,
        mistakeSummary,
        dueMistakeCount,
        activeQuiz,
        lastQuizResult,
        lastSkdSnapshot,
        savedQuizDraft,
        resumedDraftSnapshot,
        quotaPrompt,
        dismissQuotaPrompt,
        checkSessionAllowed,
        startQuizSession,
        openQuizResult,
        resumeSavedQuizDraft,
        discardSavedQuizDraft,
        persistQuizDraftProgress,
        pauseAndSaveQuizSession,
        dismissUnstartedQuizSession,
        closeQuizSession,
        completeQuizSession,
        recordKraepelinAttempt,
        recordMencongakAttempt,
        markArtifactRead: markArtifactReadHandler,
        toggleBookmark,
        updateQuestionNote,
        removeMistake,
        recordModuleQuizMistakes,
        toggleMissionDone,
        updatePreparation,
        updateExamPlan,
        refreshAllData,
      }}
    >
      {children}
    </KarirfyDataContext.Provider>
  );
};

export function useKarirfyData() {
  const ctx = useContext(KarirfyDataContext);
  if (!ctx) throw new Error("useKarirfyData must be used inside KarirfyDataProvider");
  return ctx;
}
