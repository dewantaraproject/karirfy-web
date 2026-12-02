import { supabase } from "./supabase";

export type FunnelEventName =
  | "landing_view"
  | "landing_cta_click"
  | "mini_cat_complete"
  | "guest_start"
  | "login_complete"
  | "quiz_start"
  | "quiz_complete"
  | "module_open"
  | "quota_gate_shown"
  | "paywall_view"
  | "appstore_click"
  | "apk_download_click"
  | "promo_code_apply"
  | "referral_share"
  | "instansi_selected";

export interface FunnelEventMeta {
  isAuthenticated?: boolean;
  isPro?: boolean;
}

const SESSION_KEY_STORAGE = "karirfy_funnel_session_key_v1";
const MAX_PROPS_BYTES = 512;
const PII_KEY_RE =
  /(email|e-mail|phone|telp|mobile|hp|name|nama|token|password|secret|user_?id|uid|avatar|address|alamat)/i;
const EMAIL_VALUE_RE = /[^\s@]+@[^\s@]+\.[^\s@]+/;
const JWT_VALUE_RE = /^eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/;

let memorySessionKey: string | null = null;
const utf8Encoder = typeof TextEncoder !== "undefined" ? new TextEncoder() : null;

function utf8ByteLength(text: string): number {
  return utf8Encoder ? utf8Encoder.encode(text).length : text.length;
}

function generateSessionKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID().replace(/-/g, "").slice(0, 24);
  }
  const raw = `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}${Math.random().toString(36).slice(2)}`;
  return raw.slice(0, 24).padEnd(16, "0");
}

export function getFunnelSessionKey(): string {
  if (memorySessionKey && memorySessionKey.length >= 8 && memorySessionKey.length <= 64) {
    return memorySessionKey;
  }
  try {
    const stored = typeof sessionStorage !== "undefined" ? sessionStorage.getItem(SESSION_KEY_STORAGE) : null;
    if (stored && stored.length >= 8 && stored.length <= 64) {
      memorySessionKey = stored;
      return stored;
    }
  } catch {
    // ignore restricted storage
  }
  const fresh = generateSessionKey();
  memorySessionKey = fresh;
  try {
    if (typeof sessionStorage !== "undefined") sessionStorage.setItem(SESSION_KEY_STORAGE, fresh);
  } catch {
    // ignore restricted storage
  }
  return fresh;
}

export function resetFunnelSessionKey(): void {
  memorySessionKey = null;
  try {
    if (typeof sessionStorage !== "undefined") sessionStorage.removeItem(SESSION_KEY_STORAGE);
  } catch {
    // ignore restricted storage
  }
}

export function sanitizeFunnelProps(
  raw?: Record<string, unknown>,
): Record<string, string | number | boolean> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const clean: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(raw)) {
    const cleanKey = key.trim().slice(0, 32);
    if (!cleanKey || PII_KEY_RE.test(cleanKey)) continue;
    let cleanVal: string | number | boolean | null = null;
    if (typeof value === "boolean") {
      cleanVal = value;
    } else if (typeof value === "number" && Number.isFinite(value)) {
      cleanVal = value;
    } else if (typeof value === "string") {
      const trimmed = value.trim().slice(0, 80);
      if (trimmed && !EMAIL_VALUE_RE.test(trimmed) && !JWT_VALUE_RE.test(trimmed)) {
        cleanVal = trimmed;
      }
    }
    if (cleanVal === null) continue;
    const candidate = { ...clean, [cleanKey]: cleanVal };
    if (utf8ByteLength(JSON.stringify(candidate)) <= MAX_PROPS_BYTES) {
      clean[cleanKey] = cleanVal;
    }
  }
  return clean;
}

export function trackFunnelEvent(
  eventName: FunnelEventName,
  surface: string,
  props?: Record<string, unknown>,
  meta?: FunnelEventMeta,
): void {
  try {
    if (!supabase || typeof supabase.from !== "function") return;
    const isMocked = Boolean((supabase.from as unknown as { mock?: unknown }).mock);
    if (import.meta.env.MODE === "test" && !isMocked) return;

    const cleanSurface = surface.trim().replace(/[\r\n\t]+/g, " ").slice(0, 64) || "unknown";
    const row = {
      event_name: eventName,
      platform: "web" as const,
      surface: cleanSurface,
      session_key: getFunnelSessionKey(),
      is_authenticated: Boolean(meta?.isAuthenticated),
      is_pro: Boolean(meta?.isPro),
      props: sanitizeFunnelProps(props),
    };

    const req = supabase.from("product_events").insert(row);
    void Promise.resolve(req).catch(() => {});
  } catch {
    // silent fire-and-forget
  }
}
