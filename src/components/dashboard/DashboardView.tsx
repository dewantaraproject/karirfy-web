import React, { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Flame,
  Layers,
  Pencil,
  Play,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  X,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useAuth } from "../../contexts/AuthContext";
import { useTheme } from "../../contexts/ThemeContext";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { trackFunnelEvent } from "../../lib/funnelAnalytics";
import { KARIRFY_ANDROID_APK_URL, KARIRFY_APP_STORE_URL } from "../../lib/supabase";
import {
  getLaunchOpenWeekStatus,
  isPostLaunchPromoTransition,
} from "../../lib/tierAccess";
import { SavedQuizDraftBanner } from "../quiz/SavedQuizDraftBanner";
import { formatRelativeTime, cn } from "../../lib/utils";
import type { NavTabId } from "../layout/Sidebar";

interface DashboardViewProps {
  onNavigateTab: (tab: NavTabId) => void;
  onLaunchExercise: (topicType: string) => void;
  onLaunchAssessment: (batteryType: string) => void;
  onOpenArtifact?: (artifactId?: string | number) => void;
  onOpenTrackSwitcher?: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onNavigateTab,
  onLaunchExercise,
  onLaunchAssessment,
  onOpenArtifact,
  onOpenTrackSwitcher,
}) => {
  const { user, profile } = useAuth();
  const { isPrivacyMode } = useTheme();
  const {
    attempts,
    roadmap,
    missions,
    streak,
    weeklyBuckets,
    trajectory,
    trackReadiness,
    dueMistakeCount,
    examPlan,
    quotaStatus,
    toggleMissionDone,
  } = useKarirfyData();

  const avgScore = attempts.length
    ? Math.round(attempts.reduce((sum, a) => sum + (Number(a.score) || 0), 0) / attempts.length)
    : null;

  const rawExamEpoch = new Date(`${examPlan.examDate}T00:00:00`).getTime();
  const daysUntilExam = Number.isFinite(rawExamEpoch)
    ? Math.max(0, Math.ceil((rawExamEpoch - Date.now()) / 86_400_000))
    : null;

  const openArtifact = (id?: string | number) => {
    if (onOpenArtifact) onOpenArtifact(id);
    else onNavigateTab("artifacts");
  };

  const highlightCardClass =
    profile.careerGoal === "CPNS" || profile.careerGoal === "Kedinasan" ? "c-red" : "c-navy";
  const launchPromo = getLaunchOpenWeekStatus();
  const [postPromoDismissed, setPostPromoDismissed] = useState(() => {
    try {
      return window.localStorage.getItem("karirfy_dismiss_post_launch_promo_v1") === "1";
    } catch {
      return false;
    }
  });
  const [appNudgeDismissed, setAppNudgeDismissed] = useState(() => {
    try {
      const until = Number(window.localStorage.getItem("karirfy_dismiss_app_nudge_until_v1") || 0);
      return Number.isFinite(until) && until > Date.now();
    } catch {
      return false;
    }
  });
  const devicePlatform: "ios" | "android" | "desktop" = (() => {
    if (typeof navigator === "undefined") return "desktop";
    const ua = navigator.userAgent || "";
    if (/iphone|ipad|ipod/i.test(ua)) return "ios";
    if (/android/i.test(ua)) return "android";
    return "desktop";
  })();
  const showAppSoftNudge =
    !appNudgeDismissed && (devicePlatform !== "desktop" || quotaStatus.isGuest);

  const dismissAppSoftNudge = () => {
    setAppNudgeDismissed(true);
    try {
      window.localStorage.setItem(
        "karirfy_dismiss_app_nudge_until_v1",
        String(Date.now() + 7 * 86_400_000),
      );
    } catch {
      // ignore storage restriction
    }
  };

  const showPostPromoBanner =
    !launchPromo.active &&
    !postPromoDismissed &&
    isPostLaunchPromoTransition(profile.premium_expiry_date, quotaStatus.isGuest);

  const dismissPostPromo = () => {
    setPostPromoDismissed(true);
    try {
      window.localStorage.setItem("karirfy_dismiss_post_launch_promo_v1", "1");
    } catch {
      // ignore storage restriction
    }
  };

  return (
    <div className="flex-1 min-h-0 h-full flex flex-col xl:flex-row gap-3.5 overflow-y-auto xl:overflow-hidden">
      {/* CENTER HERO SLAB (Accrual 2-slab Bento Architecture) */}
      <section className="floating-slab flex-none xl:flex-1 xl:min-h-0 xl:h-full xl:overflow-hidden flex flex-col">
        <div className="flex-none xl:flex-1 xl:min-h-0 xl:overflow-y-auto xl:overflow-x-hidden overscroll-contain p-4 sm:p-5 lg:p-6 space-y-5">
        <SavedQuizDraftBanner />
        {launchPromo.active && !quotaStatus.isGuest && (
          <div className="apple-card p-3.5 lg:px-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="apple-sub-box w-9 h-9 rounded-xl flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-[var(--text-primary)]" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-[var(--text-primary)]">
                    Pekan Peluncuran: Akses Pro Terbuka Penuh
                  </span>
                  <span className="apple-sub-box px-2 py-0.5 rounded-full text-[10px] font-bold text-[var(--text-secondary)]">
                    s/d {launchPromo.endDateLabel}
                  </span>
                </div>
                <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">
                  Seluruh CAT, Bank Evaluasi, CV Studio ATS, dan ekspor Pro aktif tanpa batas ({launchPromo.daysLeft} hari tersisa).
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab("assessment")}
              className="apple-sub-box px-3 py-1.5 rounded-full text-[11px] font-semibold text-[var(--text-primary)] hover:bg-[var(--glass-bg-hover)] transition-colors inline-flex items-center gap-1.5 shrink-0"
            >
              <span>Mulai Simulasi</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
        {launchPromo.active && quotaStatus.isGuest && (
          <div className="apple-card p-3.5 lg:px-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="apple-sub-box w-9 h-9 rounded-xl flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-[var(--text-primary)]" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[var(--text-primary)]">
                  Pekan Peluncuran: Masuk Akun untuk Pro Gratis s/d {launchPromo.endDateLabel}
                </div>
                <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">
                  Mode Tamu mendapat 5 latihan + 3 simulasi CAT/hari. Masuk akun untuk sinkronisasi cloud otomatis dan akses Pro gratis tanpa batas.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab("settings")}
              className="apple-sub-box px-3 py-1.5 rounded-full text-[11px] font-semibold text-[var(--text-primary)] hover:bg-[var(--glass-bg-hover)] transition-colors inline-flex items-center gap-1.5 shrink-0"
            >
              <span>Lihat Pengaturan</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
        {showAppSoftNudge && (
          <div className="apple-card p-3.5 lg:px-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="apple-sub-box w-9 h-9 rounded-xl flex items-center justify-center shrink-0">
                <Smartphone className="w-4 h-4 text-[var(--text-primary)]" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[var(--text-primary)]">
                  {devicePlatform === "ios"
                    ? "Belajar Lebih Nyaman di Aplikasi Karirfy iOS"
                    : devicePlatform === "android"
                      ? "Pasang Karirfy APK (Android · Tanpa Play Store)"
                      : "Sinkronkan Latihan di Aplikasi Karirfy"}
                </div>
                <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">
                  {devicePlatform === "ios"
                    ? "Dukung widget iOS, paket soal offline, dan pengingat jadwal ulang SRS otomatis."
                    : devicePlatform === "android"
                      ? "Unduh APK resmi v1.0.6 langsung dengan sinkronisasi cloud penuh dan akses Open Week Pro."
                      : "Tersedia di App Store iOS dan APK Android resmi agar latihan harian tetap tersinkron di mana saja."}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {(devicePlatform === "ios" || devicePlatform === "desktop") && (
                <a
                  href={KARIRFY_APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackFunnelEvent(
                      "appstore_click",
                      "dashboard_soft_nudge",
                      { device: devicePlatform },
                      { isAuthenticated: Boolean(user), isPro: quotaStatus.isPro },
                    )
                  }
                  className="px-3 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] font-bold inline-flex items-center gap-1 hover:opacity-90"
                >
                  <span>App Store</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
              {(devicePlatform === "android" || devicePlatform === "desktop") && (
                <a
                  href={KARIRFY_ANDROID_APK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="karirfy-android.apk"
                  onClick={() =>
                    trackFunnelEvent(
                      "apk_download_click",
                      "dashboard_soft_nudge",
                      { device: devicePlatform },
                      { isAuthenticated: Boolean(user), isPro: quotaStatus.isPro },
                    )
                  }
                  className={cn(
                    "px-3 py-1.5 rounded-full text-[11px] font-bold inline-flex items-center gap-1 hover:opacity-90",
                    devicePlatform === "android"
                      ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "inner-pseudo-glass text-[var(--text-primary)]",
                  )}
                >
                  <Download className="w-3 h-3" />
                  <span>APK Android</span>
                </a>
              )}
              <button
                type="button"
                aria-label="Tutup saran aplikasi selama 7 hari"
                onClick={dismissAppSoftNudge}
                className="inner-pseudo-glass w-7 h-7 rounded-full flex items-center justify-center text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
        {showPostPromoBanner && (
          <div className="apple-card p-3.5 lg:px-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="apple-sub-box w-9 h-9 rounded-xl flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 text-[var(--text-primary)]" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[var(--text-primary)]">
                  Masa Launch Pass Pekan Peluncuran Telah Selesai
                </div>
                <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">
                  Seluruh progres belajar, CV ATS, dan Bank Evaluasi Anda tetap aman di Starter Gratis (5 latihan + 3 simulasi CAT/hari).
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onNavigateTab("settings")}
                className="apple-sub-box px-3 py-1.5 rounded-full text-[11px] font-semibold text-[var(--text-primary)] hover:bg-[var(--glass-bg-hover)] transition-colors inline-flex items-center gap-1.5"
              >
                <span>Lihat Paket Pro</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="Tutup pemberitahuan pasca promo"
                onClick={dismissPostPromo}
                className="inner-pseudo-glass w-7 h-7 rounded-full flex items-center justify-center text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* First-Run Onboarding Card for brand-new users (0 attempts) */}
        {attempts.length === 0 && (
          <div className="apple-card p-5 space-y-3.5 border border-[var(--glass-border)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Langkah Awal Persiapan
                </div>
                <h2 className="text-sm font-bold text-[var(--text-primary)] mt-0.5">
                  Mulai Peta Kesiapan Jalur {profile.careerGoal} dalam 3 Langkah
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => (onOpenTrackSwitcher ? onOpenTrackSwitcher() : onNavigateTab("settings"))}
                className="apple-sub-box p-3.5 text-left hover:opacity-90 transition-opacity"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  1 · Jalur Sasaran
                </div>
                <div className="text-xs font-bold text-[var(--text-primary)] mt-1">
                  Pilih Jalur ({profile.careerGoal})
                </div>
                <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">
                  Sesuaikan target akurasi dan kurva ambang batas.
                </p>
              </button>
              <button
                type="button"
                onClick={() =>
                  quotaStatus.isGuest
                    ? onLaunchExercise(trackReadiness.subtests[0]?.drillTopic || "Verbal Reasoning")
                    : onLaunchAssessment("Diagnostic Placement Test")
                }
                className="apple-sub-box p-3.5 text-left hover:opacity-90 transition-opacity"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  2 · Pemetaan Awal
                </div>
                <div className="text-xs font-bold text-[var(--text-primary)] mt-1">
                  {quotaStatus.isGuest ? "Mulai Latihan Diagnostik" : "Tes Diagnostik Awal (30 Soal)"}
                </div>
                <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">
                  Petakan kekuatan dan celah materi paling prioritas.
                </p>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab("settings")}
                className="apple-sub-box p-3.5 text-left hover:opacity-90 transition-opacity"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  3 · Jadwal Ujian
                </div>
                <div className="text-xs font-bold text-[var(--text-primary)] mt-1">
                  Atur Tanggal &amp; Target Harian
                </div>
                <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">
                  Sinkronkan hitung mundur dan target {examPlan.dailyMinutesGoal} mnt/hari.
                </p>
              </button>
            </div>
          </div>
        )}

        {/* Top Hero & 3 Monochrome KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <div className="apple-card p-5">
            <div className="flex items-center justify-between text-xs text-[var(--text-tertiary)]">
              <span>Rata-rata Skor</span>
              <TrendingUp className="w-4 h-4" />
            </div>
            <div className="text-3xl font-bold amount mt-2 text-[var(--text-primary)]">
              {isPrivacyMode ? "•••" : avgScore !== null ? `${avgScore}%` : "Belum diuji"}
            </div>
            <div className="text-[11px] text-[var(--text-tertiary)] mt-1">
              Target {profile.target_accuracy}% · {attempts.length} sesi tersimpan
            </div>
          </div>

          <div className="apple-card p-5">
            <div className="flex items-center justify-between text-xs text-[var(--text-tertiary)]">
              <span>Konsistensi Belajar</span>
              <Flame className="w-4 h-4" />
            </div>
            <div className="text-3xl font-bold amount mt-2 text-[var(--text-primary)]">
              {streak.currentStreak} hari
            </div>
            <div className="text-[11px] text-[var(--text-tertiary)] mt-1">
              Total {streak.totalMinutes} mnt · {streak.totalQuestions} soal diselesaikan
            </div>
          </div>

          <div className="apple-card p-5">
            <div className="flex items-center justify-between text-xs text-[var(--text-tertiary)]">
              <span>Bank Evaluasi SRS</span>
              <Target className="w-4 h-4" />
            </div>
            <div className="text-3xl font-bold amount mt-2 text-[var(--text-primary)]">
              {dueMistakeCount} soal
            </div>
            <div className="mt-1 flex items-center justify-between text-[11px] text-[var(--text-tertiary)]">
              <span>Siap diulang hari ini</span>
              <button
                type="button"
                onClick={() => onNavigateTab("mistakes")}
                className="font-semibold text-[var(--text-primary)] hover:underline"
              >
                Buka Drill →
              </button>
            </div>
          </div>
        </div>

        {/* Multi-Track Official Passing Grade Card (Karirfy Semantic Content Card) */}
        <div className={cn(highlightCardClass, "p-5 lg:p-6")}>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-[10px] font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3 h-3" />
                <span>Acuan Ambang Batas · {profile.careerGoal}</span>
              </div>
              <h2 className="text-lg font-bold mt-2">{trackReadiness.trackLabel}</h2>
              <p className="text-xs text-white/80 mt-0.5 max-w-2xl">{trackReadiness.note}</p>
            </div>

            <div className="text-right">
              <div className="text-[11px] text-white/75">
                {trackReadiness.scaleMax !== null ? "Proyeksi Nilai" : "Rata-rata Subtes"}
              </div>
              <div className="text-3xl font-bold amount">
                {isPrivacyMode
                  ? "•••"
                  : trackReadiness.projectedTotalScore !== null
                    ? `${trackReadiness.projectedTotalScore}`
                    : (() => {
                        const tested = trackReadiness.subtests.filter(
                          (s) => s.currentAccuracy !== null,
                        );
                        if (trackReadiness.scaleMax === null && tested.length > 0) {
                          const avg = Math.round(
                            tested.reduce((sum, s) => sum + (s.currentAccuracy ?? 0), 0) /
                              tested.length,
                          );
                          return `${avg}%`;
                        }
                        return "-";
                      })()}
                {trackReadiness.scaleMax !== null && (
                  <span className="text-sm font-medium text-white/75">
                    {" "}
                    / {trackReadiness.scaleMax}
                  </span>
                )}
              </div>
              <div className="text-[11px] text-white/80">
                {trackReadiness.targetPassingScore !== null
                  ? `Ambang acuan: ${trackReadiness.targetPassingScore}`
                  : `Target subtes >= ${trackReadiness.subtests[0]?.thresholdPct ?? 70}%`}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-4">
            {trackReadiness.subtests.map((sub) => (
              <div
                key={sub.label}
                className="rounded-2xl bg-black/25 border border-white/15 p-3 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-white/80 truncate">
                    {sub.label}
                  </div>
                  <div className="text-base font-bold amount text-white mt-0.5">
                    {sub.currentAccuracy !== null ? `${sub.currentAccuracy}%` : "Belum diuji"}
                  </div>
                  <div className="text-[10px] text-white/70">Target {sub.thresholdPct}%</div>
                </div>
                <button
                  type="button"
                  onClick={() => onLaunchExercise(sub.drillTopic)}
                  className="px-2.5 py-1.5 rounded-full bg-white text-black text-[11px] font-bold hover:opacity-90 shrink-0"
                >
                  Latih
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Monochrome Bento Charts Row (Accrual High-Contrast Monochrome Charts) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 apple-card p-5 min-w-0">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  Tren Skor Terakhir
                </h3>
                <p className="text-[11px] text-[var(--text-tertiary)]">
                  Perkembangan akurasi lintas simulasi dan latihan
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab("statistics")}
                className="inner-pseudo-glass px-3 py-1 rounded-full text-[11px] font-semibold text-[var(--text-secondary)]"
              >
                Detail →
              </button>
            </div>
            <div className="h-[190px] w-full min-w-0">
              {trajectory.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={180}>
                  <AreaChart data={trajectory.slice(-12)}>
                    <defs>
                      <linearGradient id="karirfyAreaFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--chart-area-stroke)" stopOpacity={0.28} />
                        <stop offset="95%" stopColor="var(--chart-area-stroke)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="label"
                      tick={{ fontSize: 10, fill: "var(--text-tertiary)" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[0, 100]}
                      tick={{ fontSize: 10, fill: "var(--text-tertiary)" }}
                      axisLine={false}
                      tickLine={false}
                      width={28}
                    />
                    <Tooltip
                      formatter={(val: unknown) => [`${val}%`, "Skor"]}
                      contentStyle={{
                        backgroundColor: "var(--bg-elevated)",
                        border: "1px solid var(--glass-border)",
                        borderRadius: "14px",
                        fontSize: "12px",
                        color: "var(--text-primary)",
                      }}
                      itemStyle={{ color: "var(--text-primary)" }}
                      labelStyle={{ color: "var(--text-secondary)" }}
                    />
                    <Area
                      type="monotone"
                      dataKey="score"
                      name="Skor"
                      stroke="var(--chart-area-stroke)"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#karirfyAreaFill)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center apple-sub-box p-4">
                  <p className="text-xs font-semibold text-[var(--text-secondary)]">
                    Belum ada riwayat sesi di akun ini
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigateTab("exercises")}
                    className="mt-2 px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] font-bold"
                  >
                    Mulai Latihan Pertama
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 apple-card p-5 min-w-0">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  Aktivitas 7 Hari
                </h3>
                <p className="text-[11px] text-[var(--text-tertiary)]">
                  Volume soal yang dikerjakan
                </p>
              </div>
              <span className="text-[11px] font-semibold text-[var(--text-tertiary)]">
                {quotaStatus.resetLabel}
              </span>
            </div>
            <div className="h-[190px] w-full min-w-0">
              {attempts.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={180}>
                  <BarChart data={weeklyBuckets}>
                    <XAxis
                      dataKey="label"
                      tick={{ fontSize: 10, fill: "var(--text-tertiary)" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      formatter={(val: unknown) => [`${val} soal`, "Volume"]}
                      labelFormatter={(_label, payload) =>
                        String(payload?.[0]?.payload?.fullLabel || _label)
                      }
                      contentStyle={{
                        backgroundColor: "var(--bg-elevated)",
                        border: "1px solid var(--glass-border)",
                        borderRadius: "14px",
                        fontSize: "12px",
                        color: "var(--text-primary)",
                      }}
                      itemStyle={{ color: "var(--text-primary)" }}
                      labelStyle={{ color: "var(--text-secondary)" }}
                    />
                    <Bar
                      dataKey="questions"
                      name="Soal"
                      fill="var(--chart-bar-high)"
                      radius={[6, 6, 0, 0]}
                      barSize={18}
                    />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center apple-sub-box p-4">
                  <p className="text-xs font-semibold text-[var(--text-secondary)]">
                    Aktivitas 7 hari masih kosong
                  </p>
                  <p className="text-[11px] text-[var(--text-tertiary)] mt-1">
                    Grafik batang otomatis terisi setelah latihan pertama selesai.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 4-Phase Curriculum Summary Strip */}
        <div className="apple-card p-5">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-sm font-bold text-[var(--text-primary)]">
                Peta Kurikulum 4 Fase · {profile.careerGoal}
              </h3>
              <p className="text-[11px] text-[var(--text-tertiary)]">
                {roadmap.masteredModulesCount} dari {roadmap.totalModulesCount} modul dikuasai
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab("roadmap")}
              className="inner-pseudo-glass px-3 py-1.5 rounded-full text-xs font-semibold text-[var(--text-secondary)] flex items-center gap-1"
            >
              <span>Kelola Rencana</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {roadmap.phases.map((phase) => {
              const mastered = phase.modules.filter((m) => m.status === "mastered").length;
              const pct = phase.modules.length
                ? Math.round((mastered / phase.modules.length) * 100)
                : 0;
              return (
                <button
                  key={phase.phaseNumber}
                  type="button"
                  onClick={() => onNavigateTab("roadmap")}
                  className="apple-sub-box p-3.5 text-left hover:opacity-90 transition-opacity"
                >
                  <div className="flex items-center justify-between text-[10px] font-bold text-[var(--text-tertiary)]">
                    <span>FASE 0{phase.phaseNumber}</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="text-xs font-bold text-[var(--text-primary)] mt-1 truncate">
                    {phase.title}
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-black/10 dark:bg-white/10 mt-2.5 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[var(--accent)]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        </div>
      </section>

      {/* RIGHT INSPECTOR SLAB (Accrual 370px Right Panel) */}
      <aside className="floating-slab w-full xl:w-[370px] 2xl:w-[385px] shrink-0 xl:min-h-0 xl:h-full xl:overflow-hidden flex flex-col">
        <div className="flex-none xl:flex-1 xl:min-h-0 xl:overflow-y-auto xl:overflow-x-hidden overscroll-contain p-4 sm:p-5 space-y-4">
        {/* Countdown Card */}
        <div className="apple-card p-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[11px] font-semibold text-[var(--text-tertiary)] flex items-center gap-1.5">
              <CalendarClock className="w-3.5 h-3.5" />
              <span>Hitung Mundur Ujian</span>
              <button
                type="button"
                onClick={() => onNavigateTab("settings")}
                aria-label="Ubah tanggal target ujian"
                title="Ubah tanggal target ujian"
                className="ml-1 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] inline-flex items-center"
              >
                <Pencil className="w-3 h-3" />
              </button>
            </div>
            <div className="text-2xl font-bold amount text-[var(--text-primary)] mt-1">
              {daysUntilExam !== null ? `${daysUntilExam} Hari Lagi` : "Atur Tanggal"}
            </div>
            <div className="text-[11px] text-[var(--text-tertiary)]">
              Target {examPlan.examDate || "-"} · {examPlan.dailyMinutesGoal} mnt/hari
            </div>
          </div>
          {roadmap.nextModule && (
            <button
              type="button"
              onClick={() => {
                const mod = roadmap.nextModule;
                if (mod.kind === "artifact") openArtifact(mod.artifactId);
                else if (mod.kind === "assessment")
                  onLaunchAssessment(mod.targetCategory);
                else onLaunchExercise(mod.targetCategory);
              }}
              className="px-3.5 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold flex items-center gap-1.5 shrink-0 hover:opacity-90"
            >
              <Play className="w-3 h-3" />
              <span>Lanjut</span>
            </button>
          )}
        </div>

        {/* Daily Missions Checklist */}
        <div className="apple-card p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              Misi Hari Ini
            </h3>
            <span className="text-[11px] font-semibold text-[var(--text-secondary)]">
              {missions.filter((m) => m.done).length}/{missions.length} Selesai
            </span>
          </div>
          <div className="space-y-2">
            {missions.map((m) => (
              <div
                key={m.id}
                className="apple-sub-box p-3 flex items-start justify-between gap-2.5"
              >
                <button
                  type="button"
                  onClick={() => toggleMissionDone(m.id)}
                  className="flex items-start gap-2.5 text-left min-w-0 flex-1"
                >
                  <CheckCircle2
                    className={cn(
                      "w-4 h-4 mt-0.5 shrink-0 transition-colors",
                      m.done ? "text-[var(--text-primary)]" : "text-[var(--text-tertiary)]",
                    )}
                  />
                  <div className="min-w-0">
                    <div
                      className={cn(
                        "text-xs font-semibold truncate",
                        m.done
                          ? "line-through text-[var(--text-tertiary)]"
                          : "text-[var(--text-primary)]",
                      )}
                    >
                      {m.label}
                    </div>
                    <div className="text-[10px] text-[var(--text-tertiary)] truncate">{m.meta}</div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (m.kind === "artifact_read") openArtifact(m.artifactId);
                    else if (m.kind === "mistake_review") onNavigateTab("mistakes");
                    else if (m.roadmapModule?.kind === "assessment")
                      onLaunchAssessment(m.roadmapModule.targetCategory);
                    else if (m.roadmapModule?.targetCategory)
                      onLaunchExercise(m.roadmapModule.targetCategory);
                    else onNavigateTab("exercises");
                  }}
                  className="px-2 py-1 rounded-full inner-pseudo-glass text-[10px] font-semibold text-[var(--text-secondary)] shrink-0"
                >
                  Buka
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Attempts Feed */}
        <div className="apple-card p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              Riwayat Aktivitas Terbaru
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab("statistics")}
              className="text-[11px] font-semibold text-[var(--text-secondary)] hover:underline"
            >
              Semua
            </button>
          </div>
          {attempts.length === 0 ? (
            <div className="apple-sub-box p-4 text-center text-xs text-[var(--text-tertiary)]">
              Belum ada riwayat simulasi atau latihan.
            </div>
          ) : (
            <div className="space-y-2">
              {attempts.slice(0, 6).map((att) => (
                <div
                  key={att.id}
                  className="cv-auto-feed apple-sub-box px-3 py-2.5 flex items-center justify-between gap-2.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-7 h-7 rounded-full apple-card flex items-center justify-center shrink-0">
                      {att.attempt_type === "assessment" ? (
                        <Clock className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
                      ) : (
                        <BookOpen className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[var(--text-primary)] truncate">
                        {att.subject_category}
                      </div>
                      <div className="text-[10px] text-[var(--text-tertiary)]">
                        {formatRelativeTime(att.created_at)} · {att.correct_answers_count}/
                        {att.total_questions} benar
                      </div>
                    </div>
                  </div>
                  <div className="text-sm font-bold amount text-[var(--text-primary)] shrink-0">
                    {isPrivacyMode ? "••" : `${att.score}%`}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Shortcut Modules Pill Row */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onNavigateTab("cv-studio")}
            className="inner-pseudo-glass p-3 rounded-2xl text-left"
          >
            <Layers className="w-4 h-4 text-[var(--text-secondary)] mb-1" />
            <div className="text-xs font-bold text-[var(--text-primary)]">Studio CV ATS</div>
            <div className="text-[10px] text-[var(--text-tertiary)]">16 Template Gratis</div>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab("kraepelin")}
            className="inner-pseudo-glass p-3 rounded-2xl text-left"
          >
            <Target className="w-4 h-4 text-[var(--text-secondary)] mb-1" />
            <div className="text-xs font-bold text-[var(--text-primary)]">Lab Kraepelin</div>
            <div className="text-[10px] text-[var(--text-tertiary)]">Keyboard Numpad</div>
          </button>
        </div>
        </div>
      </aside>
    </div>
  );
};
