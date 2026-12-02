import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  buildReferralShareUrl,
  capturePendingRefFromSearch,
  clearPendingRefCode,
  deriveTryoutRankingTarget,
  fetchInstansiRanking,
  formatColdStartInstansiCta,
  getInstansiPresetsForTrack,
  getOrCreateMyReferralCode,
  PENDING_REF_CODE_KEY,
  readPendingRefCode,
  redeemPromoCode,
  submitTryoutPackageScore,
} from "../growthFrameworkService";
import { supabase } from "../supabase";

describe("Growth Frameworks: ?ref=CODE capture, Instansi Ranking & Promo/Referral RPCs", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it("captures, normalizes, reads, and clears ?ref=CODE safely in localStorage", () => {
    const captured = capturePendingRefFromSearch("?ref=krf-ab12cd&utm=ig");
    expect(captured).toBe("KRF-AB12CD");
    expect(localStorage.getItem(PENDING_REF_CODE_KEY)).toBe("KRF-AB12CD");
    expect(readPendingRefCode()).toBe("KRF-AB12CD");

    // Rejects invalid / overly short / unsafe codes without overwriting
    expect(capturePendingRefFromSearch("?ref=x")).toBeNull();
    expect(capturePendingRefFromSearch("?ref=bad<script>")).toBeNull();
    expect(readPendingRefCode()).toBe("KRF-AB12CD");

    expect(buildReferralShareUrl("krf-ab12cd", "https://karirfy-web.dewantaraproject-id.workers.dev")).toBe(
      "https://karirfy-web.dewantaraproject-id.workers.dev/?ref=KRF-AB12CD",
    );

    clearPendingRefCode();
    expect(readPendingRefCode()).toBeNull();
  });

  it("returns track-specific Instansi presets and handles cold-start (< 5 peserta) ranking CTA with zero em/en dashes", async () => {
    expect(getInstansiPresetsForTrack("CPNS")).toContain("Kementerian Keuangan");
    expect(getInstansiPresetsForTrack("BUMN")).toContain("PT Pertamina (Persero)");
    expect(getInstansiPresetsForTrack("Kedinasan")).toContain("PKN STAN");

    const target = deriveTryoutRankingTarget(
      {
        source: "assessment",
        quizName: "Tryout SKD CPNS 2026 Paket 1",
        isMistakeDrill: false,
        isWeekendPending: false,
      },
      "CPNS",
    );
    expect(target).toEqual({
      track: "CPNS",
      packageKey: "tryout-skd-cpns-2026-paket-1",
    });

    const rpcSpy = vi.spyOn(supabase, "rpc").mockImplementation((fnName: string, args?: unknown) => {
      expect(fnName).toBe("get_instansi_ranking");
      expect(args).toEqual({
        p_track: "CPNS",
        p_package_key: "tryout-skd-cpns-2026-paket-1",
        p_instansi: "Kementerian Keuangan",
        p_formasi: "Analis Kebijakan",
      });
      return Promise.resolve({
        data: {
          national_rank: 14,
          national_total: 120,
          national_top_pct: 12,
          instansi: "Kementerian Keuangan",
          instansi_rank: 2,
          instansi_total: 3,
          instansi_top_pct: 67,
          min_threshold: 5,
          min_threshold_met: false,
        },
        error: null,
      }) as unknown as ReturnType<typeof supabase.rpc>;
    });

    const ranking = await fetchInstansiRanking(
      "CPNS",
      "tryout-skd-cpns-2026-paket-1",
      "Kementerian Keuangan",
      "Analis Kebijakan",
    );
    expect(rpcSpy).toHaveBeenCalledTimes(1);
    expect(ranking?.national_rank).toBe(14);
    expect(ranking?.instansi_total).toBe(3);
    expect(ranking?.min_threshold_met).toBe(false);

    const cta = formatColdStartInstansiCta(
      ranking!.instansi!,
      ranking!.instansi_total,
      ranking!.min_threshold,
    );
    expect(cta).toBe(
      "Baru 3/5 peserta di Kementerian Keuangan - bagikan tautan tantangan ke rekan formasimu!",
    );
    expect(cta).not.toMatch(/[\u2013\u2014]/);
  });

  it("submits tryout package score with bounded values to tryout_package_scores", async () => {
    let savedRow: Record<string, unknown> | null = null;
    vi.spyOn(supabase, "from").mockImplementation((table: string) => {
      expect(table).toBe("tryout_package_scores");
      return {
        upsert: (row: Record<string, unknown>) => {
          savedRow = row;
          return Promise.resolve({ error: null });
        },
      } as unknown as ReturnType<typeof supabase.from>;
    });

    const ok = await submitTryoutPackageScore({
      userId: "user-1",
      track: "CPNS",
      packageKey: "tryout-skd-cpns-2026-paket-1",
      targetInstansi: "Kementerian Keuangan",
      targetFormasi: "Analis Anggaran",
      score: 88,
      officialPoints: 412,
      passedPg: true,
    });
    expect(ok).toBe(true);
    expect(savedRow).toMatchObject({
      user_id: "user-1",
      track: "CPNS",
      package_key: "tryout-skd-cpns-2026-paket-1",
      target_instansi: "Kementerian Keuangan",
      target_formasi: "Analis Anggaran",
      score: 88,
      official_points: 412,
      passed_pg: true,
    });
  });

  it("redeems valid promo code, clears matching pending ref code, rejects malformed codes, and fetches personal referral code", async () => {
    localStorage.setItem(PENDING_REF_CODE_KEY, "KARIRFY2026");

    const invalidRes = await redeemPromoCode("ab");
    expect(invalidRes.ok).toBe(false);
    expect(invalidRes.error).toContain("Format kode promo");

    vi.spyOn(supabase, "rpc").mockImplementation((fnName: string, args?: unknown) => {
      if (fnName === "redeem_karirfy_promo_code") {
        expect(args).toEqual({ p_code: "KARIRFY2026" });
        return Promise.resolve({
          data: {
            ok: true,
            code: "KARIRFY2026",
            kind: "campaign",
            bonus_days: 7,
            new_expiry: "2027-01-07T23:59:59+07:00",
          },
          error: null,
        }) as unknown as ReturnType<typeof supabase.rpc>;
      }
      if (fnName === "get_or_create_my_referral_code") {
        return Promise.resolve({
          data: {
            code: "KRF-99XYZA",
            uses_count: 2,
            max_uses: 50,
            bonus_pro_days: 7,
            inviter_bonus_days: 7,
          },
          error: null,
        }) as unknown as ReturnType<typeof supabase.rpc>;
      }
      return Promise.resolve({ data: null, error: null }) as unknown as ReturnType<typeof supabase.rpc>;
    });

    const redeemed = await redeemPromoCode(" karirfy2026 ");
    expect(redeemed.ok).toBe(true);
    expect(redeemed.bonus_days).toBe(7);
    expect(readPendingRefCode()).toBeNull();

    const myCode = await getOrCreateMyReferralCode();
    expect(myCode).toEqual({
      code: "KRF-99XYZA",
      uses_count: 2,
      max_uses: 50,
      bonus_pro_days: 7,
      inviter_bonus_days: 7,
    });
  });
});
