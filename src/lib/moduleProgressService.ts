export type ModuleReaderFontSize = "sm" | "md" | "lg";

export interface ModuleProgressState {
  completedModuleIds: string[];
  lastViewedModuleId: string | null;
  bestScores: Record<string, number>;
  readerFontSize: ModuleReaderFontSize;
}

export const MODULE_PROGRESS_STORAGE_KEY = "karirfy_module_progress_v1";
export const MODULE_PROGRESS_EVENT = "karirfy-module-progress-updated";

export const DEFAULT_MODULE_PROGRESS: ModuleProgressState = {
  completedModuleIds: [],
  lastViewedModuleId: null,
  bestScores: {},
  readerFontSize: "md",
};

function sanitizeFontSize(raw: unknown): ModuleReaderFontSize {
  if (raw === "sm" || raw === "md" || raw === "lg") return raw;
  return "md";
}

function sanitizeProgress(raw: unknown): ModuleProgressState {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {
      completedModuleIds: [],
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

  return {
    completedModuleIds,
    lastViewedModuleId,
    bestScores,
    readerFontSize: sanitizeFontSize(obj.readerFontSize),
  };
}

export function loadModuleProgress(): ModuleProgressState {
  if (typeof window === "undefined" || !window.localStorage) {
    return {
      completedModuleIds: [],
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
        lastViewedModuleId: null,
        bestScores: {},
        readerFontSize: "md",
      };
    }
    return sanitizeProgress(JSON.parse(raw));
  } catch {
    return {
      completedModuleIds: [],
      lastViewedModuleId: null,
      bestScores: {},
      readerFontSize: "md",
    };
  }
}

export function saveModuleProgress(state: ModuleProgressState): void {
  const clean = sanitizeProgress(state);
  if (typeof window === "undefined" || !window.localStorage) return;
  try {
    window.localStorage.setItem(MODULE_PROGRESS_STORAGE_KEY, JSON.stringify(clean));
    window.dispatchEvent(new CustomEvent(MODULE_PROGRESS_EVENT, { detail: clean }));
  } catch {
    // ignore storage quota errors
  }
}

export function toggleModuleCompleted(moduleId: string): ModuleProgressState {
  const cleanId = moduleId.trim();
  const current = loadModuleProgress();
  if (!cleanId) return current;

  const exists = current.completedModuleIds.includes(cleanId);
  const completedModuleIds = exists
    ? current.completedModuleIds.filter((id) => id !== cleanId)
    : [...current.completedModuleIds, cleanId];

  const next: ModuleProgressState = {
    ...current,
    completedModuleIds,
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

  const next: ModuleProgressState = {
    ...current,
    completedModuleIds: [...current.completedModuleIds, cleanId],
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
  };
  saveModuleProgress(next);
  return next;
}
