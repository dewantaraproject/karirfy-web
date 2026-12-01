export type ModuleReaderFontSize = "sm" | "md" | "lg";

export interface ModuleCompletionRecord {
  done: boolean;
  updatedAt: string;
}

export interface ModuleBookmarkRecord {
  saved: boolean;
  updatedAt: string;
}

export interface ModuleProgressState {
  completedModuleIds: string[];
  completedMeta?: Record<string, ModuleCompletionRecord>;
  bookmarkedModuleIds?: string[];
  bookmarkedMeta?: Record<string, ModuleBookmarkRecord>;
  lastViewedModuleId: string | null;
  bestScores: Record<string, number>;
  readerFontSize: ModuleReaderFontSize;
  updatedAt?: string;
}

export const MODULE_PROGRESS_STORAGE_KEY = "karirfy_module_progress_v1";
export const MODULE_PROGRESS_EVENT = "karirfy-module-progress-updated";
const VAULT_DIRTY_EVENT_NAME = "karirfy:vault-dirty";

export const DEFAULT_MODULE_PROGRESS: ModuleProgressState = {
  completedModuleIds: [],
  bookmarkedModuleIds: [],
  lastViewedModuleId: null,
  bestScores: {},
  readerFontSize: "md",
};

function toEpochMs(iso?: string | null): number {
  if (!iso || typeof iso !== "string") return 0;
  const parsed = Date.parse(iso);
  return Number.isFinite(parsed) ? parsed : 0;
}

function sanitizeIso(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  return Number.isFinite(Date.parse(trimmed)) ? trimmed : undefined;
}

function sanitizeFontSize(raw: unknown): ModuleReaderFontSize {
  if (raw === "sm" || raw === "md" || raw === "lg") return raw;
  return "md";
}

function isUntouchedDefault(state: ModuleProgressState): boolean {
  return (
    !state.updatedAt &&
    state.completedModuleIds.length === 0 &&
    (!state.completedMeta || Object.keys(state.completedMeta).length === 0) &&
    (state.bookmarkedModuleIds?.length ?? 0) === 0 &&
    (!state.bookmarkedMeta || Object.keys(state.bookmarkedMeta).length === 0) &&
    state.lastViewedModuleId === null &&
    Object.keys(state.bestScores).length === 0 &&
    state.readerFontSize === "md"
  );
}

function sanitizeProgress(raw: unknown): ModuleProgressState {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {
      completedModuleIds: [],
      bookmarkedModuleIds: [],
      lastViewedModuleId: null,
      bestScores: {},
      readerFontSize: "md",
    };
  }
  const obj = raw as Partial<ModuleProgressState>;
  const completedModuleIds = Array.isArray(obj.completedModuleIds)
    ? Array.from(
        new Set(
          obj.completedModuleIds
            .map((id) => String(id).trim())
            .filter(Boolean),
        ),
      )
    : [];

  const completedMeta: Record<string, ModuleCompletionRecord> = {};
  if (obj.completedMeta && typeof obj.completedMeta === "object" && !Array.isArray(obj.completedMeta)) {
    for (const [key, rec] of Object.entries(obj.completedMeta)) {
      const cleanKey = key.trim();
      if (!cleanKey || !rec || typeof rec !== "object" || Array.isArray(rec)) continue;
      const done = (rec as Partial<ModuleCompletionRecord>).done;
      const ts = sanitizeIso((rec as Partial<ModuleCompletionRecord>).updatedAt);
      if (typeof done === "boolean" && ts) {
        completedMeta[cleanKey] = { done, updatedAt: ts };
      }
    }
  }

  const bookmarkedModuleIds = Array.isArray(obj.bookmarkedModuleIds)
    ? Array.from(
        new Set(
          obj.bookmarkedModuleIds
            .map((id) => String(id).trim())
            .filter(Boolean),
        ),
      )
    : [];

  const bookmarkedMeta: Record<string, ModuleBookmarkRecord> = {};
  if (obj.bookmarkedMeta && typeof obj.bookmarkedMeta === "object" && !Array.isArray(obj.bookmarkedMeta)) {
    for (const [key, rec] of Object.entries(obj.bookmarkedMeta)) {
      const cleanKey = key.trim();
      if (!cleanKey || !rec || typeof rec !== "object" || Array.isArray(rec)) continue;
      const saved = (rec as Partial<ModuleBookmarkRecord>).saved;
      const ts = sanitizeIso((rec as Partial<ModuleBookmarkRecord>).updatedAt);
      if (typeof saved === "boolean" && ts) {
        bookmarkedMeta[cleanKey] = { saved, updatedAt: ts };
      }
    }
  }

  const lastViewedModuleId =
    typeof obj.lastViewedModuleId === "string" && obj.lastViewedModuleId.trim()
      ? obj.lastViewedModuleId.trim()
      : null;

  const bestScores: Record<string, number> = {};
  if (obj.bestScores && typeof obj.bestScores === "object" && !Array.isArray(obj.bestScores)) {
    for (const [key, val] of Object.entries(obj.bestScores)) {
      const num = Number(val);
      if (key.trim() && Number.isFinite(num)) {
        bestScores[key.trim()] = Math.max(0, Math.min(100, Math.round(num)));
      }
    }
  }

  const updatedAt = sanitizeIso(obj.updatedAt);

  return {
    completedModuleIds,
    ...(Object.keys(completedMeta).length > 0 ? { completedMeta } : {}),
    bookmarkedModuleIds,
    ...(Object.keys(bookmarkedMeta).length > 0 ? { bookmarkedMeta } : {}),
    lastViewedModuleId,
    bestScores,
    readerFontSize: sanitizeFontSize(obj.readerFontSize),
    ...(updatedAt ? { updatedAt } : {}),
  };
}

export function mergeModuleProgressStates(
  local: ModuleProgressState,
  remote?: Partial<ModuleProgressState> | null,
): ModuleProgressState {
  const cleanLocal = sanitizeProgress(local);
  if (!remote || typeof remote !== "object" || Array.isArray(remote)) {
    return cleanLocal;
  }
  const cleanRemote = sanitizeProgress(remote);

  const scoreKeys = Array.from(
    new Set([
      ...Object.keys(cleanLocal.bestScores),
      ...Object.keys(cleanRemote.bestScores),
    ]),
  ).sort();
  const bestScores: Record<string, number> = {};
  for (const id of scoreKeys) {
    const ls = cleanLocal.bestScores[id];
    const rs = cleanRemote.bestScores[id];
    if (ls !== undefined && rs !== undefined) {
      bestScores[id] = Math.max(ls, rs);
    } else if (ls !== undefined) {
      bestScores[id] = ls;
    } else if (rs !== undefined) {
      bestScores[id] = rs;
    }
  }

  const localMeta = cleanLocal.completedMeta ?? {};
  const remoteMeta = cleanRemote.completedMeta ?? {};
  const localDoneSet = new Set(cleanLocal.completedModuleIds);
  const remoteDoneSet = new Set(cleanRemote.completedModuleIds);
  const localStateTs = toEpochMs(cleanLocal.updatedAt);
  const remoteStateTs = toEpochMs(cleanRemote.updatedAt);

  const allIds = Array.from(
    new Set([
      ...cleanLocal.completedModuleIds,
      ...cleanRemote.completedModuleIds,
      ...Object.keys(localMeta),
      ...Object.keys(remoteMeta),
    ]),
  ).sort();

  const mergedMeta: Record<string, ModuleCompletionRecord> = {};
  const completedModuleIds: string[] = [];

  for (const id of allIds) {
    const lm = localMeta[id];
    const rm = remoteMeta[id];
    let isDone = false;

    if (lm && rm) {
      const chosen = toEpochMs(lm.updatedAt) >= toEpochMs(rm.updatedAt) ? lm : rm;
      mergedMeta[id] = chosen;
      isDone = chosen.done;
    } else if (lm) {
      if (toEpochMs(lm.updatedAt) >= remoteStateTs) {
        mergedMeta[id] = lm;
        isDone = lm.done;
      } else if (remoteDoneSet.has(id) && cleanRemote.updatedAt) {
        mergedMeta[id] = { done: true, updatedAt: cleanRemote.updatedAt };
        isDone = true;
      } else {
        mergedMeta[id] = lm;
        isDone = lm.done;
      }
    } else if (rm) {
      if (toEpochMs(rm.updatedAt) >= localStateTs) {
        mergedMeta[id] = rm;
        isDone = rm.done;
      } else if (localDoneSet.has(id) && cleanLocal.updatedAt) {
        mergedMeta[id] = { done: true, updatedAt: cleanLocal.updatedAt };
        isDone = true;
      } else {
        mergedMeta[id] = rm;
        isDone = rm.done;
      }
    } else {
      isDone = localDoneSet.has(id) || remoteDoneSet.has(id);
    }

    if (isDone) {
      completedModuleIds.push(id);
    }
  }

  const localBookmarkMeta = cleanLocal.bookmarkedMeta ?? {};
  const remoteBookmarkMeta = cleanRemote.bookmarkedMeta ?? {};
  const localBookmarkSet = new Set(cleanLocal.bookmarkedModuleIds ?? []);
  const remoteBookmarkSet = new Set(cleanRemote.bookmarkedModuleIds ?? []);

  const allBookmarkIds = Array.from(
    new Set([
      ...(cleanLocal.bookmarkedModuleIds ?? []),
      ...(cleanRemote.bookmarkedModuleIds ?? []),
      ...Object.keys(localBookmarkMeta),
      ...Object.keys(remoteBookmarkMeta),
    ]),
  ).sort();

  const mergedBookmarkMeta: Record<string, ModuleBookmarkRecord> = {};
  const bookmarkedModuleIds: string[] = [];

  for (const id of allBookmarkIds) {
    const lm = localBookmarkMeta[id];
    const rm = remoteBookmarkMeta[id];
    let isSaved = false;

    if (lm && rm) {
      const chosen = toEpochMs(lm.updatedAt) >= toEpochMs(rm.updatedAt) ? lm : rm;
      mergedBookmarkMeta[id] = chosen;
      isSaved = chosen.saved;
    } else if (lm) {
      if (toEpochMs(lm.updatedAt) >= remoteStateTs) {
        mergedBookmarkMeta[id] = lm;
        isSaved = lm.saved;
      } else if (remoteBookmarkSet.has(id) && cleanRemote.updatedAt) {
        mergedBookmarkMeta[id] = { saved: true, updatedAt: cleanRemote.updatedAt };
        isSaved = true;
      } else {
        mergedBookmarkMeta[id] = lm;
        isSaved = lm.saved;
      }
    } else if (rm) {
      if (toEpochMs(rm.updatedAt) >= localStateTs) {
        mergedBookmarkMeta[id] = rm;
        isSaved = rm.saved;
      } else if (localBookmarkSet.has(id) && cleanLocal.updatedAt) {
        mergedBookmarkMeta[id] = { saved: true, updatedAt: cleanLocal.updatedAt };
        isSaved = true;
      } else {
        mergedBookmarkMeta[id] = rm;
        isSaved = rm.saved;
      }
    } else {
      isSaved = localBookmarkSet.has(id) || remoteBookmarkSet.has(id);
    }

    if (isSaved) {
      bookmarkedModuleIds.push(id);
    }
  }

  const remoteNewer =
    remoteStateTs > localStateTs || (localStateTs === 0 && isUntouchedDefault(cleanLocal));

  const lastViewedModuleId = remoteNewer
    ? (cleanRemote.lastViewedModuleId ?? cleanLocal.lastViewedModuleId)
    : (cleanLocal.lastViewedModuleId ?? cleanRemote.lastViewedModuleId);

  const hasExplicitRemoteFont =
    remote.readerFontSize === "sm" ||
    remote.readerFontSize === "md" ||
    remote.readerFontSize === "lg";
  const readerFontSize =
    remoteNewer && hasExplicitRemoteFont
      ? remote.readerFontSize!
      : cleanLocal.readerFontSize;

  let updatedAt: string | undefined;
  if (remoteStateTs > localStateTs) {
    updatedAt = cleanRemote.updatedAt;
  } else if (localStateTs > 0) {
    updatedAt = cleanLocal.updatedAt;
  } else if (remoteStateTs > 0) {
    updatedAt = cleanRemote.updatedAt;
  }

  return {
    completedModuleIds,
    ...(Object.keys(mergedMeta).length > 0 ? { completedMeta: mergedMeta } : {}),
    bookmarkedModuleIds,
    ...(Object.keys(mergedBookmarkMeta).length > 0
      ? { bookmarkedMeta: mergedBookmarkMeta }
      : {}),
    lastViewedModuleId,
    bestScores,
    readerFontSize,
    ...(updatedAt ? { updatedAt } : {}),
  };
}

export function loadModuleProgress(): ModuleProgressState {
  if (typeof window === "undefined" || !window.localStorage) {
    return {
      completedModuleIds: [],
      bookmarkedModuleIds: [],
      lastViewedModuleId: null,
      bestScores: {},
      readerFontSize: "md",
    };
  }

  try {
    const raw = window.localStorage.getItem(MODULE_PROGRESS_STORAGE_KEY);
    if (!raw) {
      return {
        completedModuleIds: [],
        bookmarkedModuleIds: [],
        lastViewedModuleId: null,
        bestScores: {},
        readerFontSize: "md",
      };
    }
    return sanitizeProgress(JSON.parse(raw));
  } catch {
    return {
      completedModuleIds: [],
      bookmarkedModuleIds: [],
      lastViewedModuleId: null,
      bestScores: {},
      readerFontSize: "md",
    };
  }
}

export function saveModuleProgress(
  state: ModuleProgressState,
  options?: { silent?: boolean },
): void {
  const payload = options?.silent
    ? state
    : {
        ...state,
        updatedAt: state.updatedAt || new Date().toISOString(),
      };
  const clean = sanitizeProgress(payload);
  if (typeof window === "undefined" || !window.localStorage) return;
  try {
    window.localStorage.setItem(MODULE_PROGRESS_STORAGE_KEY, JSON.stringify(clean));
    if (typeof window.dispatchEvent === "function" && typeof CustomEvent === "function") {
      window.dispatchEvent(new CustomEvent(MODULE_PROGRESS_EVENT, { detail: clean }));
      if (!options?.silent) {
        window.dispatchEvent(new CustomEvent(VAULT_DIRTY_EVENT_NAME));
      }
    }
  } catch {
    // ignore storage quota errors
  }
}

export function toggleModuleCompleted(moduleId: string): ModuleProgressState {
  const cleanId = moduleId.trim();
  const current = loadModuleProgress();
  if (!cleanId) return current;

  const exists = current.completedModuleIds.includes(cleanId);
  const nextDone = !exists;
  const now = new Date().toISOString();
  const completedModuleIds = nextDone
    ? [...current.completedModuleIds, cleanId]
    : current.completedModuleIds.filter((id) => id !== cleanId);

  const next: ModuleProgressState = {
    ...current,
    completedModuleIds,
    completedMeta: {
      ...(current.completedMeta ?? {}),
      [cleanId]: { done: nextDone, updatedAt: now },
    },
    updatedAt: now,
  };
  saveModuleProgress(next);
  return next;
}

export function toggleModuleBookmark(moduleId: string): ModuleProgressState {
  const cleanId = moduleId.trim();
  const current = loadModuleProgress();
  if (!cleanId) return current;

  const currentBookmarks = current.bookmarkedModuleIds ?? [];
  const exists = currentBookmarks.includes(cleanId);
  const nextSaved = !exists;
  const now = new Date().toISOString();
  const bookmarkedModuleIds = nextSaved
    ? [...currentBookmarks, cleanId]
    : currentBookmarks.filter((id) => id !== cleanId);

  const next: ModuleProgressState = {
    ...current,
    bookmarkedModuleIds,
    bookmarkedMeta: {
      ...(current.bookmarkedMeta ?? {}),
      [cleanId]: { saved: nextSaved, updatedAt: now },
    },
    updatedAt: now,
  };
  saveModuleProgress(next);
  return next;
}

export function markModuleCompleted(moduleId: string): ModuleProgressState {
  const cleanId = moduleId.trim();
  const current = loadModuleProgress();
  if (!cleanId) return current;

  if (current.completedModuleIds.includes(cleanId)) {
    return current;
  }

  const now = new Date().toISOString();
  const next: ModuleProgressState = {
    ...current,
    completedModuleIds: [...current.completedModuleIds, cleanId],
    completedMeta: {
      ...(current.completedMeta ?? {}),
      [cleanId]: { done: true, updatedAt: now },
    },
    updatedAt: now,
  };
  saveModuleProgress(next);
  return next;
}

export function recordModuleQuizScore(
  moduleId: string,
  scorePct: number,
): ModuleProgressState {
  const cleanId = moduleId.trim();
  const current = loadModuleProgress();
  if (!cleanId) return current;

  const normalized = Number.isFinite(scorePct)
    ? Math.max(0, Math.min(100, Math.round(scorePct)))
    : 0;
  const prevBest = current.bestScores[cleanId] ?? -1;

  const next: ModuleProgressState = {
    ...current,
    bestScores: {
      ...current.bestScores,
      [cleanId]: Math.max(prevBest, normalized),
    },
    updatedAt: new Date().toISOString(),
  };
  saveModuleProgress(next);
  return next;
}

export function setModuleLastViewed(
  moduleId: string | null,
): ModuleProgressState {
  const current = loadModuleProgress();
  const cleanId = moduleId && moduleId.trim() ? moduleId.trim() : null;
  if (current.lastViewedModuleId === cleanId) return current;

  const next: ModuleProgressState = {
    ...current,
    lastViewedModuleId: cleanId,
    updatedAt: new Date().toISOString(),
  };
  saveModuleProgress(next);
  return next;
}

export function setModuleReaderFontSize(
  size: ModuleReaderFontSize,
): ModuleProgressState {
  const current = loadModuleProgress();
  const cleanSize = sanitizeFontSize(size);
  if (current.readerFontSize === cleanSize) return current;

  const next: ModuleProgressState = {
    ...current,
    readerFontSize: cleanSize,
    updatedAt: new Date().toISOString(),
  };
  saveModuleProgress(next);
  return next;
}
