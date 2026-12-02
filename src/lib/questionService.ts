import { supabase, withTimeout } from "./supabase";
import { getOfflineQuestionsByTypes } from "./offlinePackService";
import { normalizeSupabaseQuestionRow, QUESTION_SELECT } from "./questionRows";
import { loadSeenQuestionIds, markQuestionsAsSeen } from "./seenQuestions";
import { shuffleQuestionOptions } from "./questionOptions";
import { applyReviewedQuestion } from "../data/questionBank/questionCorrections";
import { createQuestionRandom, hashQuestionSeed } from "../data/questionBank/questionRandom";
import type {
  QuestionItem,
  QuizSessionConfig,
} from "../types";

export { normalizeSupabaseQuestionRow } from "./questionRows";
export { loadSeenQuestionIds, markQuestionsAsSeen };

let numericalMatrixBankPromise:
  | Promise<typeof import("../data/questionBank/NumericalMatrix")["default"]>
  | undefined;
let digitSymbolBankPromise:
  | Promise<typeof import("../data/questionBank/Digitsymbol")["default"]>
  | undefined;
let speedAccuracyBankPromise:
  | Promise<typeof import("../data/questionBank/speedAccuracy")["speedAccuracyQuestions"]>
  | undefined;
let fallbackQuestionsBankPromise:
  | Promise<typeof import("../data/questionBank/fallbackQuestions")["getFallbackQuestions"]>
  | undefined;
let visualBankPromise:
  | Promise<typeof import("../data/questionBank/visualExercises")["visualExerciseBank"]>
  | undefined;
const verifiedTopicBankPromises = new Map<string, Promise<QuestionItem[]>>();

function loadNumericalMatrixBank() {
  if (!numericalMatrixBankPromise) {
    numericalMatrixBankPromise = import("../data/questionBank/NumericalMatrix")
      .then((m) => m.default)
      .catch((error) => {
        numericalMatrixBankPromise = undefined;
        throw error;
      });
  }
  return numericalMatrixBankPromise;
}

function loadDigitSymbolBank() {
  if (!digitSymbolBankPromise) {
    digitSymbolBankPromise = import("../data/questionBank/Digitsymbol")
      .then((m) => m.default)
      .catch((error) => {
        digitSymbolBankPromise = undefined;
        throw error;
      });
  }
  return digitSymbolBankPromise;
}

function loadSpeedAccuracyBank() {
  if (!speedAccuracyBankPromise) {
    speedAccuracyBankPromise = import("../data/questionBank/speedAccuracy")
      .then((m) => m.speedAccuracyQuestions)
      .catch((error) => {
        speedAccuracyBankPromise = undefined;
        throw error;
      });
  }
  return speedAccuracyBankPromise;
}

function loadFallbackQuestionsBank() {
  if (!fallbackQuestionsBankPromise) {
    fallbackQuestionsBankPromise = import("../data/questionBank/fallbackQuestions")
      .then((m) => m.getFallbackQuestions)
      .catch((error) => {
        fallbackQuestionsBankPromise = undefined;
        throw error;
      });
  }
  return fallbackQuestionsBankPromise;
}

function loadVisualExerciseBank() {
  if (!visualBankPromise) {
    visualBankPromise = import("../data/questionBank/visualExercises")
      .then((m) => m.visualExerciseBank)
      .catch((error) => {
        visualBankPromise = undefined;
        throw error;
      });
  }
  return visualBankPromise;
}

function loadVerifiedTopicBank(topicKey: string): Promise<QuestionItem[]> {
  const key = topicKey.trim().toLowerCase();
  const cached = verifiedTopicBankPromises.get(key);
  if (cached) return cached;

  let loader: Promise<QuestionItem[]>;
  switch (key) {
    case "twk integritas":
      loader = import("../data/questionBank/cpnsTwkIntegritas").then(
        (m) => m.CPNS_TWK_INTEGRITAS_QUESTIONS,
      );
      break;
    case "tkp anti-radikalisme":
      loader = import("../data/questionBank/cpnsTkpAntiRadikalisme").then(
        (m) => m.CPNS_TKP_ANTIRADIKALISME_QUESTIONS,
      );
      break;
    case "tkp tik & layanan digital":
      loader = import("../data/questionBank/cpnsTkpTikDigital").then(
        (m) => m.CPNS_TKP_TIK_DIGITAL_QUESTIONS,
      );
      break;
    case "core values akhlak":
      loader = import("../data/questionBank/bumnAkhlakQuestions").then(
        (m) => m.BUMN_AKHLAK_QUESTIONS,
      );
      break;
    case "tiu perbandingan kuantitatif":
      loader = import("../data/questionBank/tiuQuantitativeCompare").then(
        (m) => m.TIU_QUANTITATIVE_COMPARE_QUESTIONS,
      );
      break;
    case "tiu figural spasial":
      loader = import("../data/questionBank/tiuFiguralSpatial").then(
        (m) => m.TIU_FIGURAL_SPATIAL_QUESTIONS,
      );
      break;
    default:
      return Promise.resolve([]);
  }

  const tracked = loader.catch((error) => {
    verifiedTopicBankPromises.delete(key);
    throw error;
  });
  verifiedTopicBankPromises.set(key, tracked);
  return tracked;
}

const VERIFIED_LOCAL_TOPIC_KEYS = new Set([
  "twk integritas",
  "tkp anti-radikalisme",
  "tkp tik & layanan digital",
  "core values akhlak",
  "tiu perbandingan kuantitatif",
  "tiu figural spasial",
]);

function applySafeOptionOrder(
  questions: QuestionItem[],
  tryoutPackageIndex?: number,
): QuestionItem[] {
  return questions.map((question) =>
    tryoutPackageIndex && tryoutPackageIndex >= 1
      ? shuffleQuestionOptions(
          question,
          createQuestionRandom(hashQuestionSeed(`pkg:${tryoutPackageIndex}:${question.id}`)),
        )
      : shuffleQuestionOptions(question),
  );
}

export function prioritizeUnseenQuestions(
  pool: QuestionItem[],
  count: number,
  seenIds: Set<string>,
): QuestionItem[] {
  if (count <= 0 || pool.length === 0) return [];
  const uniqueMap = new Map<string, QuestionItem>();
  pool.forEach((q) => {
    if (!uniqueMap.has(q.id)) {
      uniqueMap.set(q.id, q);
    }
  });
  const deduped = Array.from(uniqueMap.values());
  const unseenVerified = shuffleArray(
    deduped.filter((q) => !seenIds.has(q.id) && Boolean(q.verifiedAt)),
  );
  const unseenUnverified = shuffleArray(
    deduped.filter((q) => !seenIds.has(q.id) && !q.verifiedAt),
  );
  const unseen = [...unseenVerified, ...unseenUnverified];
  if (unseen.length >= count) {
    return unseen.slice(0, count);
  }
  const seenVerified = shuffleArray(
    deduped.filter((q) => seenIds.has(q.id) && Boolean(q.verifiedAt)),
  );
  const seenUnverified = shuffleArray(
    deduped.filter((q) => seenIds.has(q.id) && !q.verifiedAt),
  );
  return [...unseen, ...seenVerified, ...seenUnverified].slice(0, count);
}

const GENERIC_CATEGORY_PREFIXES = new Set([
  "twk",
  "tiu",
  "tkp",
  "sjt",
  "verbal",
  "numerical",
  "numerik",
  "figural",
  "logika",
  "critical reasoning",
  "akhlak",
  "anti-radikalisme",
  "tik",
  "perbandingan kuantitatif",
]);

function isFiguralOddItem(q: QuestionItem): boolean {
  if (q.visual?.kind === "figural-odd-one") return true;
  return /ketidaksamaan|fig_odd/i.test(`${q.id} ${q.category ?? ""}`);
}

function isFiguralCubeItem(q: QuestionItem): boolean {
  if (q.visual?.kind === "figural-cube-net") return true;
  return /kubus|fig_cube|cube-net/i.test(`${q.id} ${q.category ?? ""}`);
}

export function getQuestionStratumKey(q: QuestionItem): string {
  const raw = (q.category ?? "").trim().toLowerCase().replace(/\s+/g, " ");
  if (isFiguralOddItem(q)) {
    const sub = raw.includes(" - ") ? raw.split(" - ").slice(1).join(" - ").trim() : raw;
    return `figural-odd:${sub || "general"}`;
  }
  if (isFiguralCubeItem(q)) {
    const sub = raw.includes(" - ") ? raw.split(" - ").slice(1).join(" - ").trim() : raw;
    return `figural-cube:${sub || "general"}`;
  }
  if (!raw) return "(default)";
  if (raw.includes(" - ")) {
    const [prefix, ...rest] = raw.split(" - ");
    const cleanPrefix = prefix.trim();
    const cleanRest = rest.join(" - ").trim();
    if (GENERIC_CATEGORY_PREFIXES.has(cleanPrefix)) {
      return cleanRest || cleanPrefix;
    }
    return cleanPrefix;
  }
  return raw;
}

function stratifyTier(items: QuestionItem[]): QuestionItem[] {
  if (items.length <= 1) return [...items];
  const buckets = new Map<string, QuestionItem[]>();
  for (const item of items) {
    const key = getQuestionStratumKey(item);
    const list = buckets.get(key);
    if (list) list.push(item);
    else buckets.set(key, [item]);
  }

  const orderedBuckets = Array.from(buckets.entries())
    .map(([key, list]) => ({
      key,
      hash: hashQuestionSeed(`stratum:${key}`),
      items: [...list].sort((a, b) => {
        const ha = hashQuestionSeed(`item:${a.id}`);
        const hb = hashQuestionSeed(`item:${b.id}`);
        return ha !== hb ? ha - hb : a.id.localeCompare(b.id);
      }),
    }))
    .sort((a, b) => {
      if (b.items.length !== a.items.length) return b.items.length - a.items.length;
      if (a.hash !== b.hash) return a.hash - b.hash;
      return a.key.localeCompare(b.key);
    });

  const interleaved: QuestionItem[] = [];
  let cursor = 0;
  let remaining = items.length;
  while (remaining > 0) {
    let progressed = false;
    for (const bucket of orderedBuckets) {
      if (cursor < bucket.items.length) {
        interleaved.push(bucket.items[cursor]);
        remaining -= 1;
        progressed = true;
      }
    }
    if (!progressed) break;
    cursor += 1;
  }
  return interleaved;
}

function stratifyVerifiedFirst(items: QuestionItem[]): QuestionItem[] {
  const verified = items.filter((q) => Boolean(q.verifiedAt));
  const unverified = items.filter((q) => !q.verifiedAt);
  return [...stratifyTier(verified), ...stratifyTier(unverified)];
}

function interleaveStratifiedPool(items: QuestionItem[]): QuestionItem[] {
  const oddItems: QuestionItem[] = [];
  const cubeItems: QuestionItem[] = [];
  const otherItems: QuestionItem[] = [];
  for (const q of items) {
    if (isFiguralOddItem(q)) oddItems.push(q);
    else if (isFiguralCubeItem(q)) cubeItems.push(q);
    else otherItems.push(q);
  }

  // Dedicated 3:2 interleaving (odd, cube, odd, cube, odd) for TIU Figural Spasial
  // so every 5-item Paket gets 3 Ketidaksamaan + 2 Jaring Kubus (never 5 consecutive cube nets).
  if (oddItems.length > 0 && cubeItems.length > 0) {
    const orderedOdd = stratifyVerifiedFirst(oddItems);
    const orderedCube = stratifyVerifiedFirst(cubeItems);
    const orderedOther = stratifyVerifiedFirst(otherItems);
    const pattern: Array<"odd" | "cube"> = ["odd", "cube", "odd", "cube", "odd"];
    const result: QuestionItem[] = [];
    let oi = 0;
    let ci = 0;
    while (oi < orderedOdd.length && ci < orderedCube.length) {
      for (const slot of pattern) {
        if (slot === "odd" && oi < orderedOdd.length) {
          result.push(orderedOdd[oi++]);
        } else if (slot === "cube" && ci < orderedCube.length) {
          result.push(orderedCube[ci++]);
        }
      }
    }
    while (oi < orderedOdd.length) result.push(orderedOdd[oi++]);
    while (ci < orderedCube.length) result.push(orderedCube[ci++]);
    if (orderedOther.length > 0) result.push(...orderedOther);
    return result;
  }

  return stratifyVerifiedFirst(items);
}

export function isCpnsSkdAssessmentConfig(
  config: Pick<QuizSessionConfig, "source" | "category" | "title">,
): boolean {
  if (config.source !== "assessment") return false;
  const label = `${config.category} ${config.title ?? ""}`.toLowerCase();
  if (
    label.includes("skd+") ||
    label.includes("bumn") ||
    label.includes("lpdp") ||
    label.includes("tbs") ||
    label.includes("pcpm")
  ) {
    return false;
  }
  return (
    label.includes("skd") ||
    label.includes("seleksi kompetensi dasar") ||
    label.includes("kedinasan") ||
    label.includes("wawasan kebangsaan") ||
    label.includes("intelegensia umum") ||
    label.includes("karakteristik pribadi")
  );
}

const BKN_LOGIC_PRIORITY_ID = /^(?:arch_logika_|v2_logic_|v3_logic_|cpns26_tiu_)/i;
const BKN_LOGIC_CATEGORY = /\b(?:silogisme|penalaran\s+analitis|deduksi|kuantor|implikasi|logika)\b/i;

export function filterSkdCategoryPool(
  categoryType: string,
  candidates: QuestionItem[],
): QuestionItem[] {
  if (candidates.length === 0) return candidates;
  const catLower = categoryType.trim().toLowerCase();

  if (catLower === "logical reasoning") {
    const eligible = candidates.filter((q) => {
      const cat = q.category ?? "";
      const isBknTagged = /\b(?:silogisme|penalaran\s+analitis)\b/i.test(cat);
      const isGmat =
        /^arch_criticalreasoning_/i.test(q.id) || /\bcritical\s+reasoning\b/i.test(cat);
      return !isGmat || isBknTagged;
    });
    if (eligible.length === 0) return candidates;
    const prioritized = eligible.filter(
      (q) =>
        BKN_LOGIC_PRIORITY_ID.test(q.id) ||
        q.type.trim().toLowerCase() === "penalaran analitis & data" ||
        BKN_LOGIC_CATEGORY.test(q.category ?? ""),
    );
    const residual = eligible.filter((q) => !prioritized.includes(q));
    return prioritized.length > 0 ? [...prioritized, ...residual] : eligible;
  }

  if (catLower === "verbal reasoning") {
    const eligible = candidates.filter(
      (q) => !/\b(?:sinonim|antonim)\b/i.test(q.category ?? ""),
    );
    return eligible.length > 0 ? eligible : candidates;
  }

  if (catLower === "work personality") {
    const eligible = candidates.filter((q) => {
      const cat = q.category ?? "";
      return (
        !/anti[\s-]*radikalisme|radikalisme/i.test(cat) &&
        !/\bakhlak\b/i.test(cat)
      );
    });
    return eligible.length > 0 ? eligible : candidates;
  }

  if (catLower === "behavioral competencies") {
    const eligible = candidates.filter((q) => {
      const cat = q.category ?? "";
      const isAkhlak =
        /\bakhlak\b/i.test(cat) ||
        /core\s+values\s+akhlak/i.test(q.question ?? "");
      const isTik = /\btik\b|teknologi\s+informasi|layanan\s+digital/i.test(cat);
      return !isAkhlak && !isTik;
    });
    return eligible.length > 0 ? eligible : candidates;
  }

  if (catLower === "situational judgement") {
    const eligible = candidates.filter((q) => {
      const cat = q.category ?? "";
      return !/\bakhlak\b|anti[\s-]*radikalisme|radikalisme|\btik\b|teknologi\s+informasi/i.test(cat);
    });
    return eligible.length > 0 ? eligible : candidates;
  }

  return candidates;
}

export function pickTryoutPackageSlice(
  pool: QuestionItem[],
  count: number,
  packageIndex: number,
  excludeIds?: Set<string>,
): QuestionItem[] {
  if (count <= 0 || pool.length === 0) return [];
  const uniqueMap = new Map<string, QuestionItem>();
  pool.forEach((q) => {
    if (excludeIds?.has(q.id)) return;
    if (!uniqueMap.has(q.id)) {
      uniqueMap.set(q.id, q);
    }
  });
  const ordered = interleaveStratifiedPool(Array.from(uniqueMap.values()));
  if (ordered.length === 0) return [];

  const pkgIdx = Math.max(0, Math.floor(packageIndex) - 1);
  const start = pkgIdx * count;
  if (start + count <= ordered.length) {
    return ordered.slice(start, start + count);
  }
  const result: QuestionItem[] = [];
  const pickedIds = new Set<string>();
  const take = Math.min(count, ordered.length);
  for (let i = 0; i < ordered.length && result.length < take; i += 1) {
    const candidate = ordered[(start + i) % ordered.length];
    if (!pickedIds.has(candidate.id)) {
      pickedIds.add(candidate.id);
      result.push(candidate);
    }
  }
  return result;
}

export function shuffleArray<T>(array: T[]): T[] {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pairDiagnosticQuestions(
  pool: QuestionItem[], count: number, seen: Set<string>, difficulty = new Map<string, number>(),
): QuestionItem[] {
  const groups = new Map<string, QuestionItem[]>();
  for (const question of prioritizeUnseenQuestions(pool, pool.length, seen).filter((q) => !seen.has(q.id))) {
    const key = JSON.stringify([
      question.question_format, Boolean(question.scores), Boolean(question.imageUrl),
      Boolean(question.matrixData), question.visual?.kind, question.options.length,
    ]);
    const items = groups.get(key) ?? [];
    items.push(question);
    groups.set(key, items);
  }
  const pairs: QuestionItem[] = [];
  for (const items of groups.values()) {
    const measured = items.filter((item) => difficulty.has(item.id))
      .sort((a, b) => difficulty.get(a.id)! - difficulty.get(b.id)!);
    const unknown = items.filter((item) => !difficulty.has(item.id));
    for (const group of [measured, unknown]) {
      for (let index = 0; index + 1 < group.length && pairs.length < count; index++) {
        const question = group[index];
        const partner = group[index + 1];
        if (group === measured && difficulty.get(partner.id)! - difficulty.get(question.id)! > 0.12) continue;
        pairs.push({ ...question, benchmarkPartnerId: partner.id });
        index++;
      }
    }
  }
  return pairs;
}

async function loadItemDifficulty(questions: QuestionItem[]): Promise<Map<string, number>> {
  if (!questions.length || (typeof navigator !== "undefined" && navigator.onLine === false)) return new Map();
  try {
    const ids = [...new Set(questions.map(({ id }) => id))].slice(0, 600);
    const { data, error } = await withTimeout(supabase.rpc("get_karirfy_item_difficulty", { p_question_ids: ids }), 2200);
    if (!error && Array.isArray(data)) return new Map(data.map(({ question_id, success_rate }) => [question_id, Number(success_rate)]));
  } catch {
    // Diagnostic pairing can still use shared structure without measured difficulty.
  }
  return new Map();
}

async function getLocalNumericalMatrixQuestions(count: number): Promise<QuestionItem[]> {
  const generatedNumerik = await loadNumericalMatrixBank();
  const picked = shuffleArray(generatedNumerik).slice(0, count);
  return picked.map((q) => normalizeSupabaseQuestionRow(q));
}

async function getLocalDigitSymbolQuestions(count: number): Promise<QuestionItem[]> {
  const generatedDigitSymbol = await loadDigitSymbolBank();
  const picked = shuffleArray(generatedDigitSymbol).slice(0, count);
  return picked.map((q) => normalizeSupabaseQuestionRow(q));
}

async function getLocalAttentionDetailQuestions(count: number): Promise<QuestionItem[]> {
  const [generatedDigitSymbol, speedAccuracyQuestions] = await Promise.all([
    loadDigitSymbolBank(),
    loadSpeedAccuracyBank(),
  ]);
  const combined = deduplicateQuestionContent([
    ...speedAccuracyQuestions,
    ...generatedDigitSymbol.map((q) => normalizeSupabaseQuestionRow(q)),
  ]);
  return shuffleArray(combined).slice(0, count);
}

async function normalizeFallbackList(category: string, count: number): Promise<QuestionItem[]> {
  const getFallbackQuestions = await loadFallbackQuestionsBank();
  const raw = getFallbackQuestions(category, count);
  return raw.map((q) => normalizeSupabaseQuestionRow(q));
}

interface QuestionFetchOptions {
  allowOfflinePack?: boolean;
  onOfflinePack?: () => void;
  excludeQuestionIds?: string[];
}

export function deduplicateQuestionContent(pool: QuestionItem[]): QuestionItem[] {
  const plain = (text: string) => text.trim().replace(/\s+/g, " ");
  const seenIds = new Set<string>();
  const signatures = new Set<string>();
  return pool.filter((question) => {
    if (question.id) {
      if (seenIds.has(question.id)) return false;
      seenIds.add(question.id);
    }
    if (question.options.length < 2) return true;
    const choices = question.options.map(({ id, text }) => JSON.stringify([
      plain(text), id === question.correct, question.scores?.[id],
    ])).sort();
    const signature = JSON.stringify([question.type, plain(question.question), question.imageUrl,
      question.matrixData, question.visual, question.digitSymbolData, choices]);
    if (signatures.has(signature)) return false;
    signatures.add(signature);
    return true;
  });
}

function createBatchFetchOptions(options?: QuestionFetchOptions): QuestionFetchOptions | undefined {
  if (!options) return undefined;
  let offlineNotified = false;
  return {
    ...options,
    onOfflinePack: options.onOfflinePack
      ? () => {
          if (offlineNotified) return;
          offlineNotified = true;
          options.onOfflinePack?.();
        }
      : undefined,
  };
}

async function loadQuestionPool(
  loadRemote: () => PromiseLike<{ data: unknown[] | null; error: unknown }>,
  types: string[],
  timeout: number,
  options?: QuestionFetchOptions,
): Promise<QuestionItem[]> {
  if (typeof navigator === "undefined" || navigator.onLine !== false) {
    try {
      const { data, error } = await withTimeout(loadRemote(), timeout);
      if (!error) return deduplicateQuestionContent((data ?? []).map(normalizeSupabaseQuestionRow));
    } catch {
      // Try the downloaded bank before using the built-in sample.
    }
  }
  if (!options?.allowOfflinePack) return [];
  const cached = await getOfflineQuestionsByTypes(types).catch(() => []);
  if (cached.length > 0) options.onOfflinePack?.();
  return deduplicateQuestionContent(cached.map(applyReviewedQuestion));
}

async function loadVisualTopicQuestions(catLower: string): Promise<QuestionItem[] | null> {
  const resolvedKey = catLower === "analisis visual" ? "penalaran analitis & data" : catLower;
  if (resolvedKey !== "aljabar" && resolvedKey !== "penalaran analitis & data") {
    return null;
  }
  const visualExerciseBank = await loadVisualExerciseBank();
  const builtInTopic = Object.entries(visualExerciseBank).find(
    ([type]) => type.toLowerCase() === resolvedKey,
  )?.[1];
  return builtInTopic ? deduplicateQuestionContent(builtInTopic) : [];
}

export async function fetchQuizQuestions(
  config: QuizSessionConfig,
  options?: QuestionFetchOptions,
): Promise<QuestionItem[]> {
  const cleanCategory = config.category.replace(/["\\]/g, "").trim();
  const catLower = cleanCategory.toLowerCase();
  const seenIds = loadSeenQuestionIds();
  const excluded = new Set([...(config.excludeQuestionIds ?? []), ...(options?.excludeQuestionIds ?? [])]);
  if (
    config.source === "exercise" &&
    (catLower === "aljabar" ||
      catLower === "analisis visual" ||
      catLower === "penalaran analitis & data")
  ) {
    const builtInTopic = await loadVisualTopicQuestions(catLower);
    if (builtInTopic && builtInTopic.length > 0) {
      return applySafeOptionOrder(
        prioritizeUnseenQuestions(
          builtInTopic.filter(
            ({ id }) => !excluded.has(id) && (!config.requireFreshQuestions || !seenIds.has(id)),
          ),
          config.totalQuestions,
          seenIds,
        ),
        config.tryoutPackageIndex,
      );
    }
  }

  if (
    config.source === "assessment" &&
    config.assessmentCategories &&
    config.assessmentCategories.length > 0
  ) {
    const categories = Array.from(new Set(config.assessmentCategories));
    const isSkdBlueprint = isCpnsSkdAssessmentConfig(config);
    const perCat = Math.floor(config.totalQuestions / categories.length);
    let remainder = config.totalQuestions % categories.length;
    const batchOptions = createBatchFetchOptions(options);

    const pool =
      config.sessionMode ||
      config.studySession?.kind === "diagnostic" ||
      config.benchmarkIds ||
      Boolean(config.categoryQuotas) ||
      Boolean(config.tryoutPackageIndex)
        ? (await Promise.all(categories
        .filter((type) => config.categoryQuotas?.[type] !== 0)
        .map((type) => loadQuestionPool(
          () => {
            const query = supabase.from("questions").select(QUESTION_SELECT).eq("type", type);
            return config.tryoutPackageIndex
              ? query.order("id", { ascending: true }).limit(300)
              : query.limit(300);
          },
          [type], 5500, batchOptions,
        )))).flat()
        : await loadQuestionPool(
        () => supabase.from("questions").select(QUESTION_SELECT)
          .in("type", categories).limit(Math.max(500, config.totalQuestions * 4)),
        categories, 5500, batchOptions,
      );

    const difficulty = config.studySession?.kind === "diagnostic" ? await loadItemDifficulty(pool) : undefined;
    const combined: QuestionItem[] = [];
    const combinedIds = new Set<string>();
    const combinedStemSigs = new Set<string>();
    const normStem = (q: QuestionItem) =>
      (q.question || "").trim().toLowerCase().replace(/\s+/g, " ");
    const hasVisualAsset = (q: QuestionItem) =>
      Boolean(q.imageUrl || q.visual || q.matrixData || q.digitSymbolData);
    const isNotTaken = (q: QuestionItem) => {
      if (excluded.has(q.id) || combinedIds.has(q.id)) return false;
      if (hasVisualAsset(q)) return true;
      const stem = normStem(q);
      return stem.length < 25 || !combinedStemSigs.has(stem);
    };
    const pushUnique = (items: QuestionItem[]) => {
      for (const q of items) {
        if (!isNotTaken(q)) continue;
        combinedIds.add(q.id);
        if (!hasVisualAsset(q)) {
          const stem = normStem(q);
          if (stem.length >= 25) combinedStemSigs.add(stem);
        }
        combined.push(q);
      }
    };
    const pickBalancedUnseen = (
      cat: string,
      items: QuestionItem[],
      targetCount: number,
    ): QuestionItem[] => {
      if (cat.trim().toLowerCase() === "tiu figural spasial") {
        const oddPool = items.filter(isFiguralOddItem);
        const cubePool = items.filter(isFiguralCubeItem);
        if (oddPool.length > 0 && cubePool.length > 0) {
          const oddTarget = Math.min(oddPool.length, Math.ceil(targetCount * 0.6));
          const pickedOdd = prioritizeUnseenQuestions(oddPool, oddTarget, seenIds);
          const pickedCube = prioritizeUnseenQuestions(
            cubePool,
            Math.max(0, targetCount - pickedOdd.length),
            seenIds,
          );
          const pickedSet = new Set([...pickedOdd, ...pickedCube].map((q) => q.id));
          const merged = [...pickedOdd, ...pickedCube];
          if (merged.length < targetCount) {
            merged.push(
              ...prioritizeUnseenQuestions(
                items.filter((q) => !pickedSet.has(q.id)),
                targetCount - merged.length,
                seenIds,
              ),
            );
          }
          return merged.slice(0, targetCount);
        }
      }
      return prioritizeUnseenQuestions(items, targetCount, seenIds);
    };

    for (const cat of categories) {
      let target = config.categoryQuotas?.[cat] ?? perCat;
      if (!config.categoryQuotas && remainder > 0) {
        target += 1;
        remainder -= 1;
      }
      if (target <= 0) continue;

      const rawMatching = pool.filter(
        (q) => isNotTaken(q) && (q.type === cat || q.category === cat),
      );
      const matching = isSkdBlueprint ? filterSkdCategoryPool(cat, rawMatching) : rawMatching;
      if (config.tryoutPackageIndex && config.tryoutPackageIndex >= 1) {
        let candidates = matching;
        const desiredCount = target * config.tryoutPackageIndex;
        if (candidates.length < desiredCount) {
          const localItems = await localTopicQuestions(cat, desiredCount + excluded.size);
          const filteredLocal = isSkdBlueprint
            ? filterSkdCategoryPool(cat, localItems)
            : localItems;
          candidates = deduplicateQuestionContent([
            ...candidates,
            ...filteredLocal.filter(isNotTaken),
          ]);
        }
        if (
          isSkdBlueprint &&
          cat.trim().toLowerCase() === "logical reasoning" &&
          candidates.length < desiredCount
        ) {
          const analyticalLocal = await localTopicQuestions(
            "Penalaran Analitis & Data",
            desiredCount + excluded.size,
          );
          candidates = deduplicateQuestionContent([
            ...candidates,
            ...analyticalLocal.filter(isNotTaken),
          ]);
        }
        const picked = pickTryoutPackageSlice(
          candidates,
          target,
          config.tryoutPackageIndex,
          combinedIds,
        );
        const beforeLen = combined.length;
        pushUnique(picked);
        const added = combined.length - beforeLen;
        if (added < target) {
          const extraRaw = await localTopicQuestions(cat, target + added + excluded.size);
          const extraFiltered = isSkdBlueprint
            ? filterSkdCategoryPool(cat, extraRaw)
            : extraRaw;
          pushUnique(extraFiltered.filter(isNotTaken).slice(0, target - added));
        }
        continue;
      }
      if (config.requireFreshQuestions || config.studySession?.kind === "diagnostic" || config.sessionMode) {
        const eligible = matching.filter((q) => q.type === cat && (!config.requireFreshQuestions || !seenIds.has(q.id)));
        const reserved = config.benchmarkIds?.[cat];
        const paired = config.studySession?.kind === "diagnostic" ? pairDiagnosticQuestions(eligible, target, seenIds, difficulty) : [];
        const picked = paired.length === target ? paired : pickBalancedUnseen(
          cat,
          reserved ? eligible.filter((q) => reserved.includes(q.id)) : eligible,
          target,
        );
        if (picked.length < target) {
          if (!config.sessionMode) return [];
          const pickedIds = new Set(picked.map((q) => q.id));
          const localRaw = await localTopicQuestions(cat, target + picked.length + excluded.size);
          const localFiltered = isSkdBlueprint ? filterSkdCategoryPool(cat, localRaw) : localRaw;
          const local = localFiltered.filter(
            (q) =>
              isNotTaken(q) &&
              !pickedIds.has(q.id) &&
              (!config.requireFreshQuestions || !seenIds.has(q.id)),
          );
          const full = pickBalancedUnseen(
            cat,
            deduplicateQuestionContent([...eligible, ...local]),
            target,
          );
          if (full.length < target) return [];
          pushUnique(full);
          continue;
        }
        pushUnique(picked);
        continue;
      }

      const picked = pickBalancedUnseen(cat, matching, target);
      const beforeLen = combined.length;
      pushUnique(picked);
      const added = combined.length - beforeLen;
      if (added < target) {
        const needed = target - added;
        const localRaw = await localTopicQuestions(cat, target + added + excluded.size);
        const localFiltered = isSkdBlueprint ? filterSkdCategoryPool(cat, localRaw) : localRaw;
        const local = localFiltered.filter(
          (q) =>
            isNotTaken(q) &&
            (!config.requireFreshQuestions || !seenIds.has(q.id)),
        );
        const extra = pickBalancedUnseen(
          cat,
          deduplicateQuestionContent(local),
          needed,
        );
        if (extra.length > 0) {
          pushUnique(extra);
        } else if (added === 0) {
          const fbRaw = await normalizeFallbackList(cat, target + excluded.size);
          const fbFiltered = isSkdBlueprint ? filterSkdCategoryPool(cat, fbRaw) : fbRaw;
          const fb = fbFiltered.filter(
            (q) =>
              isNotTaken(q) &&
              (!config.requireFreshQuestions || !seenIds.has(q.id)),
          );
          pushUnique(pickBalancedUnseen(cat, fb, needed));
        }
      }
    }

    if (combined.length > 0) {
      return applySafeOptionOrder(
        combined.slice(0, config.totalQuestions),
        config.tryoutPackageIndex,
      );
    }
    return applySafeOptionOrder(
      await normalizeFallbackList(cleanCategory, config.totalQuestions),
      config.tryoutPackageIndex,
    );
  }

  // Exercise / single-topic fetch (including Numerical Matrix & Attention to Detail via Supabase first)
  const pool = await loadQuestionPool(
    () => supabase.from("questions").select(QUESTION_SELECT)
      .eq("type", cleanCategory).limit(Math.max(200, config.totalQuestions * 4)),
    [cleanCategory], 4500, options,
  );
  if (pool.length > 0) {
    let enrichedPool = pool;
    if (catLower.includes("attention to detail")) {
      const speedAccuracyQuestions = await loadSpeedAccuracyBank();
      enrichedPool = deduplicateQuestionContent([...pool, ...speedAccuracyQuestions]);
    } else if (catLower.includes("numerical matrix")) {
      const generatedNumerik = await loadNumericalMatrixBank();
      enrichedPool = deduplicateQuestionContent([
        ...pool,
        ...generatedNumerik.map((q) => normalizeSupabaseQuestionRow(q)),
      ]);
    }
    const picked = prioritizeUnseenQuestions(
      enrichedPool.filter(
        (q) => !excluded.has(q.id) && (!config.requireFreshQuestions || !seenIds.has(q.id)),
      ),
      config.totalQuestions,
      seenIds,
    );
    const canSupplementLocally =
      Boolean(config.sessionMode) ||
      catLower === "bahasa indonesia" ||
      VERIFIED_LOCAL_TOPIC_KEYS.has(catLower) ||
      catLower.includes("digit symbol");
    if (picked.length === config.totalQuestions || !canSupplementLocally) {
      return applySafeOptionOrder(picked, config.tryoutPackageIndex);
    }
    const pickedIds = new Set(picked.map((q) => q.id));
    const local = (
      await localTopicQuestions(cleanCategory, config.totalQuestions + picked.length + excluded.size)
    ).filter(
      (q) =>
        !excluded.has(q.id) &&
        !pickedIds.has(q.id) &&
        (!config.requireFreshQuestions || !seenIds.has(q.id)),
    );
    const extra = prioritizeUnseenQuestions(
      deduplicateQuestionContent(local),
      config.totalQuestions - picked.length,
      seenIds,
    );
    return applySafeOptionOrder([...picked, ...extra], config.tryoutPackageIndex);
  }

  const local = (
    await localTopicQuestions(cleanCategory, config.totalQuestions + excluded.size)
  ).filter(
    (q) => !excluded.has(q.id) && (!config.requireFreshQuestions || !seenIds.has(q.id)),
  );
  return applySafeOptionOrder(
    prioritizeUnseenQuestions(local, config.totalQuestions, seenIds),
    config.tryoutPackageIndex,
  );
}

async function localTopicQuestions(category: string, count: number): Promise<QuestionItem[]> {
  const catLower = category.trim().toLowerCase();
  if (VERIFIED_LOCAL_TOPIC_KEYS.has(catLower)) {
    const items = await loadVerifiedTopicBank(catLower);
    return items.map((q) => ({ ...q, verifiedAt: q.verifiedAt ?? "local-verified" }));
  }
  const visualItems = await loadVisualTopicQuestions(catLower);
  if (visualItems !== null) {
    return visualItems;
  }
  if (catLower.includes("numerical matrix") || catLower === "numerik") {
    const generatedNumerik = await loadNumericalMatrixBank();
    return getLocalNumericalMatrixQuestions(generatedNumerik.length);
  }
  if (catLower.includes("attention to detail")) {
    const [generatedDigitSymbol, speedAccuracyQuestions] = await Promise.all([
      loadDigitSymbolBank(),
      loadSpeedAccuracyBank(),
    ]);
    return getLocalAttentionDetailQuestions(speedAccuracyQuestions.length + generatedDigitSymbol.length);
  }
  if (catLower.includes("digit symbol")) {
    const generatedDigitSymbol = await loadDigitSymbolBank();
    return getLocalDigitSymbolQuestions(generatedDigitSymbol.length);
  }
  return (await normalizeFallbackList(category, Number.MAX_SAFE_INTEGER))
    .filter((question) => question.type.toLowerCase() === catLower)
    .slice(0, count);
}

function getDailySprintTopicsForGoal(careerGoal?: string): string[] {
  const goal = (careerGoal || "CPNS").toLowerCase();
  if (goal.includes("lpdp") || goal.includes("beasiswa")) {
    return [
      "TBS Penalaran Verbal",
      "TBS Penalaran Kuantitatif",
      "TBS Pemecahan Masalah",
      "Reading Comprehension",
    ];
  }
  if (goal.includes("bi") || goal.includes("bank indonesia") || goal.includes("pcpm")) {
    return [
      "BI Essential",
      "Monetary Policy",
      "Quantitative Reasoning",
      "Logical Reasoning",
    ];
  }
  if (goal.includes("bumn")) {
    return [
      "Verbal Reasoning",
      "Quantitative Reasoning",
      "Core Values AKHLAK",
      "Attention to Detail",
    ];
  }
  if (goal.includes("pppk")) {
    return [
      "Situational Judgement",
      "Work Personality",
      "Behavioral Competencies",
      "Government & Public Administration",
    ];
  }
  return [
    "National Foundation",
    "Verbal Reasoning",
    "Quantitative Reasoning",
    "Situational Judgement",
  ];
}

export async function fetchDailySprintQuestions(
  careerGoal: string,
  todayISO: string,
  options?: QuestionFetchOptions,
): Promise<QuestionItem[]> {
  const seenIds = loadSeenQuestionIds();
  const excluded = new Set(options?.excludeQuestionIds);
  const batchOptions = createBatchFetchOptions(options);
  const sprintTypes = ["Abstract Reasoning", ...getDailySprintTopicsForGoal(careerGoal)];
  const perTopicPools = await Promise.all(
    sprintTypes.map((topicType) =>
      loadQuestionPool(
        () =>
          supabase
            .from("questions")
            .select(QUESTION_SELECT)
            .eq("type", topicType)
            .limit(60),
        [topicType],
        4500,
        batchOptions,
      ),
    ),
  );

  const picked: QuestionItem[] = [];
  const usedIds = new Set<string>();

  for (let idx = 0; idx < sprintTypes.length; idx += 1) {
    const topicType = sprintTypes[idx];
    let candidates = perTopicPools[idx]
      .filter((q) => q.type === topicType && !usedIds.has(q.id) && !excluded.has(q.id))
      .sort((a, b) => a.id.localeCompare(b.id));

    if (candidates.length === 0) {
      const localPool = await localTopicQuestions(topicType, 20);
      candidates = localPool
        .filter((q) => !usedIds.has(q.id) && !excluded.has(q.id))
        .sort((a, b) => a.id.localeCompare(b.id));
    }

    if (candidates.length > 0) {
      const unseen = candidates.filter((q) => !seenIds.has(q.id));
      const activePool = unseen.length > 0 ? unseen : candidates;
      const pickIndex =
        hashQuestionSeed(`${todayISO}:${careerGoal}:${topicType}:${idx}`) %
        activePool.length;
      const chosen = activePool[pickIndex];
      picked.push(
        shuffleQuestionOptions(
          chosen,
          createQuestionRandom(hashQuestionSeed(`sprint:${todayISO}:${chosen.id}`)),
        ),
      );
      usedIds.add(chosen.id);
    } else {
      const fb = (await normalizeFallbackList(topicType, 5)).find(
        (q) => !usedIds.has(q.id) && !excluded.has(q.id),
      );
      if (fb) {
        picked.push(
          shuffleQuestionOptions(
            fb,
            createQuestionRandom(hashQuestionSeed(`sprint:${todayISO}:${fb.id}`)),
          ),
        );
        usedIds.add(fb.id);
      }
    }
  }

  return picked.slice(0, 5);
}
