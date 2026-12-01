import { KIPRAH_STORAGE_KEYS } from "./sessionCleanup";

const MAX_SEEN_IDS = 5000;

export function loadSeenQuestionIds(): Set<string> {
  if (typeof window === "undefined" || !window.localStorage) {
    return new Set();
  }
  try {
    const raw = localStorage.getItem(KIPRAH_STORAGE_KEYS.seenQuestions);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? new Set(parsed.map((x) => String(x)))
      : new Set();
  } catch {
    return new Set();
  }
}

export function markQuestionsAsSeen(ids: string[]): void {
  if (typeof window === "undefined" || !window.localStorage || ids.length === 0) {
    return;
  }
  try {
    const existing = Array.from(loadSeenQuestionIds());
    const mergedSet = new Set(existing);
    ids.forEach((raw) => {
      const clean = String(raw || "").trim();
      if (!clean) return;
      mergedSet.delete(clean);
      mergedSet.add(clean);
    });
    const list = Array.from(mergedSet);
    const trimmed =
      list.length > MAX_SEEN_IDS
        ? list.slice(list.length - MAX_SEEN_IDS)
        : list;
    localStorage.setItem(
      KIPRAH_STORAGE_KEYS.seenQuestions,
      JSON.stringify(trimmed),
    );
  } catch {
    // ignore storage quota errors
  }
}
