import fs from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  getFunnelSessionKey,
  resetFunnelSessionKey,
  sanitizeFunnelProps,
  trackFunnelEvent,
} from "../funnelAnalytics";
import { supabase } from "../supabase";

const WEB_ROOT = path.resolve(__dirname, "../../..");
const INDEX_HTML_PATH = path.join(WEB_ROOT, "index.html");
const APP_HTML_PATH = path.join(WEB_ROOT, "app.html");
const STYLES_CSS_PATH = path.join(WEB_ROOT, "public", "styles.css");
const SCRIPT_JS_PATH = path.join(WEB_ROOT, "public", "script.js");

const EM_EN_DASH_RE = /[\u2013\u2014]/;
const CARICATURE_PHRASES = [
  "diam-diam",
  "tanpa laporan",
  "tanpa melapor",
  "secara keseluruhan",
  "mengabaikan",
  "tidak peduli",
  "menolak mentah",
  "pura-pura",
  "menghapus semua",
];

interface MiniQuestion {
  badge: string;
  weightLabel: string;
  weighted: boolean;
  prompt: string;
  options: Array<{ id: string; text: string; score: number }>;
  correctId: string;
  discussion: string;
}

function parseMiniQuestionsFromScript(scriptSource: string): MiniQuestion[] {
  const match = scriptSource.match(/const\s+MINI_QUESTIONS\s*=\s*(\[[\s\S]*?\n\s*\]);/);
  if (!match) {
    throw new Error("Could not locate MINI_QUESTIONS in public/script.js");
  }
  const fn = new Function(`return (${match[1]});`) as () => MiniQuestion[];
  return fn();
}

describe("First-party zero-PII funnelAnalytics helper", () => {
  beforeEach(() => {
    sessionStorage.clear();
    resetFunnelSessionKey();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    sessionStorage.clear();
    resetFunnelSessionKey();
  });

  it("strips PII keys, email/JWT values, nested objects, and enforces <= 512 UTF-8 byte props cap", () => {
    const sanitized = sanitizeFunnelProps({
      source: "assessment",
      score: 88,
      resumed: false,
      email: "user@example.com",
      user_id: "12345",
      fullName: "Budi Santoso",
      phoneNumber: "08123456789",
      accessToken: "secret-abc",
      leakedEmail: "kontak@instansi.go.id",
      leakedJwt: "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjMifQ.sig",
      nested: { a: 1 },
      list: [1, 2, 3],
      badNum: Number.NaN,
    });

    expect(sanitized).toEqual({
      source: "assessment",
      score: 88,
      resumed: false,
    });

    const oversized: Record<string, unknown> = {};
    for (let i = 0; i < 30; i += 1) {
      oversized[`field_${String(i).padStart(2, "0")}`] = "Evaluasi HOTS " + "x".repeat(60);
    }
    const capped = sanitizeFunnelProps(oversized);
    const bytes = new TextEncoder().encode(JSON.stringify(capped)).length;
    expect(bytes).toBeLessThanOrEqual(512);
    expect(Object.keys(capped).length).toBeGreaterThan(0);
    expect(Object.keys(capped).length).toBeLessThan(30);
  });

  it("maintains an ephemeral session key and rotates cleanly on resetFunnelSessionKey()", () => {
    const first = getFunnelSessionKey();
    expect(first.length).toBeGreaterThanOrEqual(8);
    expect(first.length).toBeLessThanOrEqual(64);
    expect(getFunnelSessionKey()).toBe(first);

    resetFunnelSessionKey();
    expect(sessionStorage.getItem("karirfy_funnel_session_key_v1")).toBeNull();

    const second = getFunnelSessionKey();
    expect(second.length).toBeGreaterThanOrEqual(8);
    expect(second.length).toBeLessThanOrEqual(64);
    expect(second).not.toBe(first);
  });

  it("inserts sanitized zero-PII payloads when mocked and swallows sync/async errors without throwing", async () => {
    const insertedRows: Array<Record<string, unknown>> = [];
    const fromSpy = vi.spyOn(supabase, "from").mockImplementation((table: string) => {
      expect(table).toBe("product_events");
      return {
        insert: (row: Record<string, unknown>) => {
          insertedRows.push(row);
          return Promise.resolve({ error: null });
        },
      } as unknown as ReturnType<typeof supabase.from>;
    });

    trackFunnelEvent(
      "quiz_complete",
      "cat_assessment\n\t" + "x".repeat(80),
      {
        source: "assessment",
        score: 92,
        email: "hidden@example.com",
      },
      { isAuthenticated: true, isPro: true },
    );

    expect(fromSpy).toHaveBeenCalledTimes(1);
    expect(insertedRows).toHaveLength(1);
    const row = insertedRows[0];
    expect(row.event_name).toBe("quiz_complete");
    expect(row.platform).toBe("web");
    expect(String(row.surface).length).toBeLessThanOrEqual(64);
    expect(String(row.session_key).length).toBeGreaterThanOrEqual(8);
    expect(row.is_authenticated).toBe(true);
    expect(row.is_pro).toBe(true);
    expect(row.props).toEqual({ source: "assessment", score: 92 });

    // Synchronous throw must never escape
    fromSpy.mockImplementation(() => {
      throw new Error("sync network boom");
    });
    expect(() => trackFunnelEvent("module_open", "module_reader", { phase: 1 })).not.toThrow();

    // Asynchronous rejection must never escape or trigger unhandled rejection
    fromSpy.mockImplementation(
      () =>
        ({
          insert: () => Promise.reject(new Error("async network boom")),
        }) as unknown as ReturnType<typeof supabase.from>,
    );
    expect(() => trackFunnelEvent("quota_gate_shown", "quota_gate_modal")).not.toThrow();
    await new Promise((resolve) => setTimeout(resolve, 10));
  });
});

describe("Landing page refresh & Mini-CAT HOTS psychometric gates", () => {
  it("passes all psychometric balance, TKP length, citation sync, zero-caricature, and zero-dash checks on MINI_QUESTIONS", () => {
    const scriptSource = fs.readFileSync(SCRIPT_JS_PATH, "utf8");
    expect(scriptSource).not.toMatch(EM_EN_DASH_RE);
    expect(scriptSource).not.toMatch(/3\.260|39 topik|Kurikulum 4 Fase|47\+/i);

    // Verify landing funnel beacons target public.product_events with return=minimal and omit credentials
    expect(scriptSource).toContain("https://bgcwktmkrhvwygwmruce.supabase.co/rest/v1/product_events");
    expect(scriptSource).toContain('"landing_view"');
    expect(scriptSource).toContain('"landing_cta_click"');
    expect(scriptSource).toContain('"appstore_click"');
    expect(scriptSource).toContain('"mini_cat_complete"');
    expect(scriptSource).toContain('Prefer: "return=minimal"');
    expect(scriptSource).toContain('credentials: "omit"');

    const questions = parseMiniQuestionsFromScript(scriptSource);
    expect(questions).toHaveLength(3);

    for (const q of questions) {
      expect(q.options).toHaveLength(5);
      expect(q.options.map((o) => o.id)).toEqual(["a", "b", "c", "d", "e"]);
      expect(new Set(q.options.map((o) => o.text.trim())).size).toBe(5);
      expect(q.options.some((o) => o.id === q.correctId)).toBe(true);

      const allTexts = [q.badge, q.weightLabel, q.prompt, q.discussion, ...q.options.map((o) => o.text)];
      for (const text of allTexts) {
        expect(text).not.toMatch(EM_EN_DASH_RE);
      }

      for (const opt of q.options) {
        const lower = opt.text.toLowerCase();
        for (const phrase of CARICATURE_PHRASES) {
          expect(lower, `Banned caricature phrase "${phrase}" found in ${q.badge} (${opt.id})`).not.toContain(
            phrase,
          );
        }
      }
    }

    // Soal 1: TWK Penalaran Konstitusi
    const twk = questions[0];
    expect(twk.weighted).toBe(false);
    const twkCorrect = twk.options.find((o) => o.id === twk.correctId)!;
    const twkDistractors = twk.options.filter((o) => o.id !== twk.correctId);
    const twkAvgDist = twkDistractors.reduce((sum, o) => sum + o.text.length, 0) / twkDistractors.length;
    const twkMaxDist = Math.max(...twkDistractors.map((o) => o.text.length));
    expect(twkCorrect.text.length / twkAvgDist).toBeLessThanOrEqual(1.15);
    expect(twkCorrect.text.length / twkAvgDist).toBeGreaterThanOrEqual(0.85);
    expect(twkCorrect.text.length / twkMaxDist).toBeLessThanOrEqual(1.05);
    expect(twkCorrect.text.length).toBeLessThan(twkMaxDist);

    // Soal 2: TIU Penalaran Kuantitatif
    const tiu = questions[1];
    expect(tiu.weighted).toBe(false);
    const tiuCorrect = tiu.options.find((o) => o.id === tiu.correctId)!;
    expect(tiuCorrect.text).toContain("4 jam");
    const tiuDistractors = tiu.options.filter((o) => o.id !== tiu.correctId);
    const tiuAvgDist = tiuDistractors.reduce((sum, o) => sum + o.text.length, 0) / tiuDistractors.length;
    const tiuMaxDist = Math.max(...tiuDistractors.map((o) => o.text.length));
    expect(tiuCorrect.text.length / tiuAvgDist).toBeLessThanOrEqual(1.15);
    expect(tiuCorrect.text.length / tiuMaxDist).toBeLessThanOrEqual(1.05);

    // Soal 3: TKP Pelayanan Publik (Skor 1-5)
    const tkp = questions[2];
    expect(tkp.weighted).toBe(true);
    expect(tkp.options.map((o) => o.score).sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5]);
    const tkp5 = tkp.options.find((o) => o.score === 5)!;
    const tkp4 = tkp.options.find((o) => o.score === 4)!;
    expect(tkp5.id).toBe(tkp.correctId);

    const tkpDistractors = tkp.options.filter((o) => o.score < 5);
    const tkpAvgDist = tkpDistractors.reduce((sum, o) => sum + o.text.length, 0) / tkpDistractors.length;
    const tkpMaxDist = Math.max(...tkpDistractors.map((o) => o.text.length));
    expect(tkp5.text.length / tkpAvgDist).toBeLessThanOrEqual(1.15);
    expect(tkp5.text.length / tkpMaxDist).toBeLessThanOrEqual(1.05);
    expect(tkp5.text.length).toBeLessThanOrEqual(tkp4.text.length);
    expect(tkp5.text.length / tkp4.text.length).toBeLessThanOrEqual(1.1);

    for (const opt of tkp.options) {
      expect(tkp.discussion).toContain(`Poin ${opt.score} (${opt.id.toUpperCase()})`);
    }
  });

  it("keeps index.html, app.html, and public/styles.css free of stale stats and em/en dashes while showcasing App Store, Android APK, and honest PPPK", () => {
    const html = fs.readFileSync(INDEX_HTML_PATH, "utf8");
    const appHtml = fs.readFileSync(APP_HTML_PATH, "utf8");
    const css = fs.readFileSync(STYLES_CSS_PATH, "utf8");

    expect(html).not.toMatch(EM_EN_DASH_RE);
    expect(appHtml).not.toMatch(EM_EN_DASH_RE);
    expect(css).not.toMatch(EM_EN_DASH_RE);

    expect(html).not.toMatch(/3\.260|38 topik|kurikulum 4 fase|4 fase|47 paket|47 simulasi|s\/d 5 Des/i);
    expect(appHtml).not.toMatch(/38 topik|4 Fase/i);

    expect(html).toContain('<meta name="apple-itunes-app" content="app-id=6837918250"');
    expect(appHtml).toContain('<meta name="apple-itunes-app" content="app-id=6837918250"');
    expect(appHtml).toContain("42 topik");
    expect(appHtml).toContain("6 Fase");

    expect(html).toContain("4.400+");
    expect(html).toContain("42 topik");
    expect(html).toContain("24 Modul");
    expect(html).toContain("24 diagram");
    expect(html).toContain("6 fase");
    expect(html).toContain("8 Paket Tryout SKD CPNS 2026");
    expect(html).toContain("KepmenPANRB 674/2026");
    expect(html).toContain("Bank Evaluasi SRS");
    expect(html).toContain("16 template ATS");
    expect(html).toContain("Lab Kraepelin");
    expect(html).toContain("Interview STAR");
    expect(html).toContain("Tryout Serentak Akhir Pekan");
    expect(html).toContain('id="modul-interaktif"');
    expect(html).toContain('id="launchPromoStrip" hidden');
    expect(html).toContain("31 Des 2026");
    expect(html).toContain("Install APK (Android)");
    expect(html).toContain('id="apkInstallModal"');
    expect(html).toContain(
      "https://github.com/dewantaraproject/karirfy-web/releases/latest/download/karirfy-android.apk",
    );
    expect(html).toContain("v1.0.6 · Tanpa Play Store");
    expect(html).not.toContain("<span>PPPK</span>");
    expect(html).not.toMatch(/PCPM Bank Indonesia, PPPK,/);

    // Brand hygiene: website displays Karirfy only (no Dewantara Project label)
    const brandCheckedFiles = [
      INDEX_HTML_PATH,
      APP_HTML_PATH,
      path.join(WEB_ROOT, "public", "privacy.html"),
      path.join(WEB_ROOT, "public", "support.html"),
      path.join(WEB_ROOT, "public", "terms.html"),
      path.join(WEB_ROOT, "src", "components", "auth", "LoginPage.tsx"),
    ];
    for (const filePath of brandCheckedFiles) {
      const content = fs.readFileSync(filePath, "utf8");
      expect(content, `Unexpected Dewantara Project label in ${path.basename(filePath)}`).not.toMatch(
        /by\s+dewantara\s+project|dewantara\s+project/i,
      );
    }
  });

  it("hides #launchPromoStrip cleanly after 2026-12-31T23:59:59+07:00, captures ?ref=CODE, and reveals target section on anchor click", () => {
    const scriptSource = fs.readFileSync(SCRIPT_JS_PATH, "utf8");
    expect(scriptSource).toContain('"apk_download_click"');
    expect(scriptSource).toContain("karirfy_pending_ref_code");

    document.body.innerHTML = `
      <a id="jumpFaq" href="#faq">FAQ</a>
      <div id="launchPromoStrip">
        <strong id="launchPromoCountdown">aktif</strong>
      </div>
      <section id="faq">
        <div class="reveal" id="faqInner"></div>
      </section>
    `;
    const postPromoMs = Date.parse("2027-01-01T00:00:01+07:00");
    vi.spyOn(Date, "now").mockReturnValue(postPromoMs);
    vi.stubGlobal("fetch", vi.fn(() => Promise.resolve(new Response(null, { status: 201 }))));
    const intervalSpy = vi
      .spyOn(window, "setInterval")
      .mockReturnValue(1 as unknown as ReturnType<typeof setInterval>);
    window.history.replaceState({}, "", "/?ref=krf-test99");

    try {
      new Function(scriptSource)();
      const strip = document.getElementById("launchPromoStrip");
      expect(strip?.hidden).toBe(true);
      expect(localStorage.getItem("karirfy_pending_ref_code")).toBe("KRF-TEST99");

      const jumpFaq = document.getElementById("jumpFaq");
      jumpFaq?.addEventListener("click", (ev) => ev.preventDefault());
      jumpFaq?.click();
      const faqInner = document.getElementById("faqInner");
      expect(faqInner?.classList.contains("is-visible")).toBe(true);
      expect(faqInner?.classList.contains("visible")).toBe(true);
    } finally {
      window.history.replaceState({}, "", "/");
      localStorage.removeItem("karirfy_pending_ref_code");
      intervalSpy.mockRestore();
      vi.unstubAllGlobals();
      vi.restoreAllMocks();
      document.body.innerHTML = "";
    }
  });
});
