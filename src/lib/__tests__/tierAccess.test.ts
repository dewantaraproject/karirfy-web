import { describe, expect, it } from "vitest";
import {
  APP_STARTER_DAILY_ASSESSMENT_LIMIT,
  APP_STARTER_DAILY_EXERCISE_LIMIT,
  computeDailyQuotaStatus,
  formatTierBadge,
  getLaunchOpenWeekStatus,
  GUEST_DAILY_ASSESSMENT_LIMIT,
  GUEST_DAILY_EXERCISE_LIMIT,
  hasEffectiveProAccess,
  isPostLaunchPromoTransition,
  LAUNCH_OPEN_WEEK_END_ISO,
  STARTER_DAILY_ASSESSMENT_LIMIT,
  STARTER_DAILY_EXERCISE_LIMIT,
} from "../tierAccess";

describe("Launch Open Week (s/d 31 Des 2026) & App/Web Starter tierAccess", () => {
  it("exports exact daily limits: Guest 5/3, Web Starter 5/3, App Starter 8/3", () => {
    expect(GUEST_DAILY_EXERCISE_LIMIT).toBe(5);
    expect(GUEST_DAILY_ASSESSMENT_LIMIT).toBe(3);
    expect(STARTER_DAILY_EXERCISE_LIMIT).toBe(5);
    expect(STARTER_DAILY_ASSESSMENT_LIMIT).toBe(3);
    expect(APP_STARTER_DAILY_EXERCISE_LIMIT).toBe(8);
    expect(APP_STARTER_DAILY_ASSESSMENT_LIMIT).toBe(3);
    expect(LAUNCH_OPEN_WEEK_END_ISO).toBe("2026-12-31T23:59:59+07:00");
  });

  it("activates unlimited Pro gratis for signed-in Starter accounts through 31 Des 2026 while keeping Guest at 5/3", () => {
    const insideMidDec = new Date("2026-12-15T12:00:00+07:00");
    const status = getLaunchOpenWeekStatus(insideMidDec);
    expect(status.active).toBe(true);
    expect(status.endDateLabel).toBe("31 Des 2026");
    expect(status.daysLeft).toBeGreaterThanOrEqual(16);

    expect(hasEffectiveProAccess("Starter", false, null, false, insideMidDec)).toBe(true);
    expect(hasEffectiveProAccess("Starter", false, null, true, insideMidDec)).toBe(false);
    expect(formatTierBadge("Starter", false, null, false, insideMidDec)).toContain("s/d 31 Des");

    const signedInQuota = computeDailyQuotaStatus({
      rawTier: "Starter",
      isPremium: false,
      isGuest: false,
      attempts: [],
      now: insideMidDec,
    });
    expect(signedInQuota.isPro).toBe(true);
    expect(signedInQuota.isLaunchPromo).toBe(true);
    expect(signedInQuota.exerciseLimit).toBeNull();
    expect(signedInQuota.assessmentLimit).toBeNull();
    expect(signedInQuota.resetLabel).toBe("Pekan Peluncuran Gratis · s/d 31 Des");

    const guestQuota = computeDailyQuotaStatus({
      rawTier: "Starter",
      isPremium: false,
      isGuest: true,
      attempts: [],
      now: insideMidDec,
    });
    expect(guestQuota.isPro).toBe(false);
    expect(guestQuota.exerciseLimit).toBe(5);
    expect(guestQuota.assessmentLimit).toBe(3);
  });

  it("reverts Web Starter accounts cleanly to 5/3 after 31 Des 2026", () => {
    const after = new Date("2027-01-01T00:05:00+07:00");
    expect(getLaunchOpenWeekStatus(after).active).toBe(false);
    expect(getLaunchOpenWeekStatus(after).endDateLabel).toBe("31 Des 2026");
    expect(hasEffectiveProAccess("Starter", false, null, false, after)).toBe(false);

    const quota = computeDailyQuotaStatus({
      rawTier: "Starter",
      isPremium: false,
      isGuest: false,
      attempts: [],
      now: after,
    });
    expect(quota.isPro).toBe(false);
    expect(quota.exerciseLimit).toBe(5);
    expect(quota.assessmentLimit).toBe(3);
  });

  it("detects post-Launch Open Week transition only for expired promo users after 31 Des 2026", () => {
    const inside = new Date("2026-12-20T12:00:00+07:00");
    const after = new Date("2027-01-01T08:00:00+07:00");

    expect(isPostLaunchPromoTransition(LAUNCH_OPEN_WEEK_END_ISO, false, inside)).toBe(false);
    expect(isPostLaunchPromoTransition(LAUNCH_OPEN_WEEK_END_ISO, false, after)).toBe(true);
    expect(isPostLaunchPromoTransition(LAUNCH_OPEN_WEEK_END_ISO, true, after)).toBe(false);
    expect(isPostLaunchPromoTransition("2027-02-15T00:00:00+07:00", false, after)).toBe(false);
    expect(isPostLaunchPromoTransition(null, false, after)).toBe(false);
  });
});
