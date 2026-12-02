import type { QuizResultPayload } from "../types";
import { trackFunnelEvent } from "./funnelAnalytics";
import { KARIRFY_WEB_URL, supabase, withTimeout } from "./supabase";

export const PENDING_REF_CODE_KEY = "karirfy_pending_ref_code";
export const PROMO_CODE_RE = /^[A-Z0-9_-]{4,24}$/;

export const INSTANSI_PRESETS: Record<string, string[]> = {
  CPNS: [
    "Kementerian Keuangan",
    "Kementerian Kesehatan",
    "Kementerian Hukum & HAM",
    "Kemendikbudristek",
    "Kejaksaan Agung",
    "Mahkamah Agung",
    "Pemprov DKI Jakarta",
    "Kementerian PUPR",
    "Kementerian ESDM",
    "BKN / LAN",
  ],
  Kedinasan: [
    "PKN STAN",
    "IPDN",
    "Polstat STIS",
    "STIN",
    "STMKG",
    "Poltek SSN",
    "STTD / Kemenhub",
    "Poltekip / Poltekim",
  ],
  BUMN: [
    "PT Bank Mandiri (Persero) Tbk",
    "PT Bank Rakyat Indonesia (BRI)",
    "PT Pertamina (Persero)",
    "PT PLN (Persero)",
    "PT Telkom Indonesia (Persero)",
    "PT Kereta Api Indonesia (KAI)",
    "PT Bank Negara Indonesia (BNI)",
    "PT Pegadaian / Ultra Mikro",
  ],
  "Bank Indonesia": [
    "PCPM Bank Indonesia (Umum)",
    "BI - Kebijakan Moneter",
    "BI - Sistem Pembayaran",
    "BI - Stabilitas Sistem Keuangan",
    "BI - Digital & Teknologi Informasi",
  ],
  "Beasiswa LPDP": [
    "LPDP Reguler Dalam Negeri",
    "LPDP Reguler Luar Negeri",
    "LPDP Targeted PNS/TNI/Polri",
    "LPDP Afirmasi / Daerah 3T",
    "LPDP Parsial / Co-Funding",
  ],
};

export interface InstansiRankingResult {
  national_rank: number | null;
  national_total: number;
  national_top_pct: number | null;
  instansi: string | null;
  instansi_rank: number | null;
  instansi_total: number;
  instansi_top_pct: number | null;
  min_threshold: number;
  min_threshold_met: boolean;
}

export interface MyReferralCodeInfo {
  code: string;
  uses_count: number;
  max_uses: number;
  bonus_pro_days: number;
  inviter_bonus_days: number;
}

export interface RedeemPromoResult {
  ok: boolean;
  code?: string;
  kind?: string;
  bonus_days?: number;
  new_expiry?: string | null;
  error?: string;
}

export function getInstansiPresetsForTrack(careerGoal?: string | null): string[] {
  const clean = (careerGoal || "").trim();
  if (clean && INSTANSI_PRESETS[clean]) {
    return INSTANSI_PRESETS[clean];
  }
  const lower = clean.toLowerCase();
  if (lower.includes("kedinasan")) return INSTANSI_PRESETS.Kedinasan;
  if (lower.includes("bumn")) return INSTANSI_PRESETS.BUMN;
  if (lower.includes("bank") || lower.includes("pcpm")) return INSTANSI_PRESETS["Bank Indonesia"];
  if (lower.includes("lpdp")) return INSTANSI_PRESETS["Beasiswa LPDP"];
  return INSTANSI_PRESETS.CPNS;
}

export function normalizePromoCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, "");
}

export function isValidPromoCodeFormat(code: string): boolean {
  return PROMO_CODE_RE.test(normalizePromoCode(code));
}

export function readPendingRefCode(): string | null {
  if (typeof window === "undefined" || !window.localStorage) return null;
  try {
    const stored = window.localStorage.getItem(PENDING_REF_CODE_KEY);
    if (!stored) return null;
    const normalized = normalizePromoCode(stored);
    return PROMO_CODE_RE.test(normalized) ? normalized : null;
  } catch {
    return null;
  }
}

export function clearPendingRefCode(): void {
  if (typeof window === "undefined" || !window.localStorage) return;
  try {
    window.localStorage.removeItem(PENDING_REF_CODE_KEY);
  } catch {
    // ignore restricted storage
  }
}

export function capturePendingRefFromSearch(search: string | URLSearchParams): string | null {
  try {
    const params = typeof search === "string" ? new URLSearchParams(search) : search;
    const raw = params.get("ref");
    if (!raw) return null;
    const normalized = normalizePromoCode(raw);
    if (!PROMO_CODE_RE.test(normalized)) return null;
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(PENDING_REF_CODE_KEY, normalized);
    }
    return normalized;
  } catch {
    return null;
  }
}

export function buildReferralShareUrl(code: string, origin?: string): string {
  const base = (origin || KARIRFY_WEB_URL).replace(/\/+$/, "");
  const cleanCode = normalizePromoCode(code);
  return `${base}/?ref=${encodeURIComponent(cleanCode)}`;
}

export function sanitizeTargetLabel(raw?: string | null): string | null {
  if (!raw) return null;
  const clean = raw.trim().replace(/\s+/g, " ").slice(0, 80);
  return clean.length > 0 ? clean : null;
}

export async function saveTargetInstansiFormasi(
  userId: string | null,
  instansi: string | null,
  formasi: string | null,
  options?: { track?: string; skipAnalytics?: boolean },
): Promise<{ ok: boolean; error?: string }> {
  const cleanInstansi = sanitizeTargetLabel(instansi);
  const cleanFormasi = sanitizeTargetLabel(formasi);

  if (!options?.skipAnalytics && (cleanInstansi || cleanFormasi)) {
    trackFunnelEvent(
      "instansi_selected",
      "target_instansi_selector",
      {
        track: options?.track || "CPNS",
        has_instansi: Boolean(cleanInstansi),
        has_formasi: Boolean(cleanFormasi),
      },
      { isAuthenticated: Boolean(userId) },
    );
  }

  if (!userId) {
    return { ok: true };
  }

  try {
    const { error } = await withTimeout(
      supabase
        .from("profiles")
        .update({
          target_instansi: cleanInstansi,
          target_formasi: cleanFormasi,
          updated_at: new Date().toISOString(),
        })
        .eq("id", userId),
      6000,
    );
    if (error) {
      return {
        ok: false,
        error: error.message || "Gagal menyimpan target instansi ke server.",
      };
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal menyimpan target instansi.",
    };
  }
}

export function slugifyPackageKey(raw: string): string {
  const slug = raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
  return slug || "cat-package";
}

export function deriveTryoutRankingTarget(
  result: Pick<QuizResultPayload, "source" | "quizName" | "isMistakeDrill" | "isWeekendPending" | "officialSummary" | "studySession">,
  fallbackGoal?: string | null,
): { track: string; packageKey: string } | null {
  if (result.source !== "assessment" || result.isMistakeDrill || result.isWeekendPending) {
    return null;
  }
  const combined = `${result.quizName} ${result.officialSummary?.examLabel ?? ""}`.toLowerCase();
  const goalLower = (fallbackGoal || "").toLowerCase();
  let track: string | null = null;

  if (result.studySession?.track === "Kedinasan" || combined.includes("kedinasan")) {
    track = "Kedinasan";
  } else if (
    combined.includes("skd") ||
    combined.includes("cpns") ||
    combined.includes("seleksi kompetensi dasar")
  ) {
    track = "CPNS";
  } else if (combined.includes("bumn") || combined.includes("akhlak") || combined.includes("rbb")) {
    track = "BUMN";
  } else if (combined.includes("pcpm") || combined.includes("bank indonesia")) {
    track = "Bank Indonesia";
  } else if (combined.includes("lpdp") || combined.includes("tbs") || combined.includes("skolastik")) {
    track = "Beasiswa LPDP";
  } else if (goalLower.includes("cpns")) {
    track = "CPNS";
  } else if (goalLower.includes("kedinasan")) {
    track = "Kedinasan";
  } else if (goalLower.includes("bumn")) {
    track = "BUMN";
  } else if (goalLower.includes("bank") || goalLower.includes("bi")) {
    track = "Bank Indonesia";
  } else if (goalLower.includes("lpdp")) {
    track = "Beasiswa LPDP";
  }

  if (!track) return null;
  return {
    track,
    packageKey: slugifyPackageKey(result.quizName),
  };
}

export async function submitTryoutPackageScore(params: {
  userId: string;
  track: string;
  packageKey: string;
  targetInstansi?: string | null;
  targetFormasi?: string | null;
  score: number;
  officialPoints?: number | null;
  passedPg?: boolean | null;
}): Promise<boolean> {
  if (!params.userId || !params.track || !params.packageKey) return false;
  const clampedScore = Math.max(0, Math.min(100, Number(params.score) || 0));
  const clampedOfficial =
    typeof params.officialPoints === "number" && Number.isFinite(params.officialPoints)
      ? Math.max(0, Math.min(550, Math.round(params.officialPoints)))
      : null;

  try {
    const { error } = await withTimeout(
      supabase.from("tryout_package_scores").upsert(
        {
          user_id: params.userId,
          track: params.track,
          package_key: params.packageKey,
          target_instansi: sanitizeTargetLabel(params.targetInstansi),
          target_formasi: sanitizeTargetLabel(params.targetFormasi),
          score: clampedScore,
          official_points: clampedOfficial,
          passed_pg: typeof params.passedPg === "boolean" ? params.passedPg : null,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id,track,package_key" },
      ),
      6000,
    );
    return !error;
  } catch {
    return false;
  }
}

export async function fetchInstansiRanking(
  track: string,
  packageKey: string,
  instansi?: string | null,
  formasi?: string | null,
): Promise<InstansiRankingResult | null> {
  if (!track || !packageKey) return null;
  try {
    const { data, error } = await withTimeout(
      supabase.rpc("get_instansi_ranking", {
        p_track: track,
        p_package_key: packageKey,
        p_instansi: sanitizeTargetLabel(instansi),
        p_formasi: sanitizeTargetLabel(formasi),
      }),
      6000,
    );
    if (error || !data || typeof data !== "object") return null;
    const raw = data as Record<string, unknown>;
    const minThreshold = Math.max(1, Number(raw.min_threshold) || 5);
    const instansiTotal = Math.max(0, Number(raw.instansi_total) || 0);
    return {
      national_rank: typeof raw.national_rank === "number" ? raw.national_rank : null,
      national_total: Math.max(0, Number(raw.national_total) || 0),
      national_top_pct:
        typeof raw.national_top_pct === "number" && Number.isFinite(raw.national_top_pct)
          ? raw.national_top_pct
          : null,
      instansi: typeof raw.instansi === "string" && raw.instansi.trim() ? raw.instansi.trim() : null,
      instansi_rank: typeof raw.instansi_rank === "number" ? raw.instansi_rank : null,
      instansi_total: instansiTotal,
      instansi_top_pct:
        typeof raw.instansi_top_pct === "number" && Number.isFinite(raw.instansi_top_pct)
          ? raw.instansi_top_pct
          : null,
      min_threshold: minThreshold,
      min_threshold_met:
        typeof raw.min_threshold_met === "boolean"
          ? raw.min_threshold_met
          : instansiTotal >= minThreshold,
    };
  } catch {
    return null;
  }
}

export function formatColdStartInstansiCta(
  instansi: string,
  instansiTotal: number,
  minThreshold = 5,
): string {
  const safeCount = Math.max(0, Math.round(instansiTotal));
  const safeMin = Math.max(1, Math.round(minThreshold));
  return `Baru ${safeCount}/${safeMin} peserta di ${instansi} - bagikan tautan tantangan ke rekan formasimu!`;
}

export async function getOrCreateMyReferralCode(): Promise<MyReferralCodeInfo | null> {
  try {
    const { data, error } = await withTimeout(
      supabase.rpc("get_or_create_my_referral_code"),
      6000,
    );
    if (error || !data || typeof data !== "object") return null;
    const raw = data as Record<string, unknown>;
    const code = typeof raw.code === "string" ? normalizePromoCode(raw.code) : "";
    if (!code) return null;
    return {
      code,
      uses_count: Math.max(0, Number(raw.uses_count) || 0),
      max_uses: Math.max(1, Number(raw.max_uses) || 50),
      bonus_pro_days: Math.max(0, Number(raw.bonus_pro_days) || 7),
      inviter_bonus_days: Math.max(0, Number(raw.inviter_bonus_days) || 7),
    };
  } catch {
    return null;
  }
}

export async function redeemPromoCode(
  rawCode: string,
  meta?: { isPro?: boolean },
): Promise<RedeemPromoResult> {
  const code = normalizePromoCode(rawCode);
  if (!PROMO_CODE_RE.test(code)) {
    return {
      ok: false,
      error: "Format kode promo tidak valid. Gunakan 4-24 karakter huruf, angka, tanda hubung, atau garis bawah.",
    };
  }

  try {
    const { data, error } = await withTimeout(
      supabase.rpc("redeem_karirfy_promo_code", { p_code: code }),
      8000,
    );
    if (error) {
      trackFunnelEvent(
        "promo_code_apply",
        "settings_promo",
        { ok: false },
        { isAuthenticated: true, isPro: Boolean(meta?.isPro) },
      );
      return {
        ok: false,
        error: error.message || "Gagal menukarkan kode promo. Coba lagi beberapa saat.",
      };
    }

    const raw = (data && typeof data === "object" ? data : {}) as Record<string, unknown>;
    const ok = raw.ok === true;
    const kind = typeof raw.kind === "string" ? raw.kind : undefined;
    trackFunnelEvent(
      "promo_code_apply",
      "settings_promo",
      { ok, ...(kind ? { kind } : {}) },
      { isAuthenticated: true, isPro: ok || Boolean(meta?.isPro) },
    );

    if (!ok) {
      return {
        ok: false,
        error: typeof raw.error === "string" && raw.error ? raw.error : "Kode promo tidak dapat digunakan.",
      };
    }

    if (readPendingRefCode() === code) {
      clearPendingRefCode();
    }

    return {
      ok: true,
      code: typeof raw.code === "string" ? raw.code : code,
      kind,
      bonus_days: typeof raw.bonus_days === "number" ? raw.bonus_days : undefined,
      new_expiry: typeof raw.new_expiry === "string" ? raw.new_expiry : null,
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Koneksi terputus saat menukarkan kode promo.",
    };
  }
}
