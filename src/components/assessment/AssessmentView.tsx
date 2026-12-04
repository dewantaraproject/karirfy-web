import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Award, Calendar, Clock, Lock, Play, QrCode, Search, Sparkles, X } from "lucide-react";
import { ASSESSMENT_CATEGORIES, ASSESSMENT_CATEGORY_VARIANT } from "../../data/curriculum";
import { useAuth } from "../../contexts/AuthContext";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { useModalDialog } from "../../hooks/useModalDialog";
import { SavedQuizDraftBanner } from "../quiz/SavedQuizDraftBanner";
import { AssessmentHistoryPanel } from "./AssessmentHistoryPanel";
import {
  getWeekendReview,
  getWeekendTryout,
  getWeekendWindow,
  loadWeekendQuiz,
  WEEKEND_TRACKS,
} from "../../lib/weekendTryoutService";
import { cn } from "../../lib/utils";
import type {
  AssessmentBattery,
  AssessmentCategoryKey,
  CpnsQuotaTrack,
  WeekendTrack,
  WeekendTryoutEvent,
} from "../../types";

const CPNS_TRACK_OPTIONS: { id: CpnsQuotaTrack; label: string; hint: string }[] = [
  { id: "umum", label: "Umum", hint: "TWK 65 · TIU 80 · TKP 166" },
  { id: "cumlaude_diaspora", label: "Cum Laude / Diaspora", hint: "Total 311 · TIU 85" },
  { id: "disabilitas_papua", label: "Disabilitas / Papua", hint: "Total 286 · TIU 60" },
  { id: "olahragawan", label: "Olahragawan Berprestasi", hint: "Kemenpora · Nilai Terendah Pelamar" },
];

export interface AssessmentViewProps {
  initialTab?: "catalog" | "history";
  onOpenModule?: (moduleId: string) => void;
}

export const AssessmentView: React.FC<AssessmentViewProps> = ({
  initialTab = "catalog",
  onOpenModule,
}) => {
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const {
    attempts,
    dueMistakeCount,
    quotaStatus,
    cpnsQuotaTrack,
    setCpnsQuotaTrack,
    cpnsSensoryNetra,
    setCpnsSensoryNetra,
    startQuizSession,
    openQuizResult,
  } = useKarirfyData();
  const [activeSection, setActiveSection] = useState<"catalog" | "history">(initialTab);
  const [selectedCat, setSelectedCat] = useState<"ALL" | AssessmentCategoryKey>("ALL");
  const [search, setSearch] = useState("");
  const [weekendTrack, setWeekendTrack] = useState<WeekendTrack>("CPNS");
  const [weekendEvent, setWeekendEvent] = useState<WeekendTryoutEvent | null>(null);
  const [weekendLoading, setWeekendLoading] = useState(false);
  const [weekendFeedback, setWeekendFeedback] = useState<string | null>(null);
  const [guestWeekendPromptOpen, setGuestWeekendPromptOpen] = useState(false);
  const guestPromptRef = useModalDialog({
    open: guestWeekendPromptOpen,
    onClose: () => setGuestWeekendPromptOpen(false),
  });
  const weekendWindow = useMemo(() => getWeekendWindow(), []);
  const assessmentCount = useMemo(
    () => attempts.filter((a) => a.attempt_type === "assessment").length,
    [attempts],
  );

  useEffect(() => {
    setActiveSection(initialTab);
  }, [initialTab]);

  const handleGoToLogin = async () => {
    setGuestWeekendPromptOpen(false);
    if (quotaStatus.isGuest) {
      navigate("/login?from=guest");
      return;
    }
    await signOut();
    navigate("/login");
  };

  useEffect(() => {
    setWeekendFeedback(null);
    if (quotaStatus.isGuest) {
      setWeekendEvent(null);
      return;
    }
    let active = true;
    void getWeekendTryout(weekendTrack, weekendWindow.weekKey).then((res) => {
      if (active) setWeekendEvent(res.event);
    });
    return () => {
      active = false;
    };
  }, [weekendTrack, weekendWindow.weekKey, quotaStatus.isGuest]);

  const handleWeekendAction = async () => {
    setWeekendFeedback(null);
    if (quotaStatus.isGuest) {
      setGuestWeekendPromptOpen(true);
      return;
    }
    if (!weekendEvent) return;
    setWeekendLoading(true);
    try {
      if (weekendWindow.status === "published") {
        const review = await getWeekendReview(weekendEvent.id);
        if (review) {
          openQuizResult(review);
        } else {
          setWeekendFeedback("Belum ada rekaman jawaban Anda untuk Tryout Akhir Pekan pekan lalu.");
        }
        return;
      }
      const cfg = await loadWeekendQuiz(weekendEvent);
      if (cfg) {
        startQuizSession(cfg);
      } else {
        setWeekendFeedback("Paket Tryout Akhir Pekan belum tersedia saat ini. Coba beberapa saat lagi.");
      }
    } finally {
      setWeekendLoading(false);
    }
  };

  const isSkdBattery = (battery: AssessmentBattery) => {
    const key = battery.type.toLowerCase();
    if (key.includes("skd+")) return false;
    return (
      key.includes("skd") ||
      key.includes("seleksi kompetensi dasar") ||
      key.includes("kedinasan")
    );
  };

  const isKedinasanBattery = (battery: AssessmentBattery) => {
    const label = `${battery.type} ${battery.title}`.toLowerCase();
    return label.includes("kedinasan");
  };

  const getAdjustedMinutes = (battery: AssessmentBattery) => {
    if (!cpnsSensoryNetra || !isSkdBattery(battery)) return battery.defaultMinutes;
    return battery.defaultQuestions >= 100
      ? battery.defaultMinutes + 30
      : Math.round(battery.defaultMinutes * 1.3);
  };

  const bestByBattery = useMemo(() => {
    const map: Record<string, { best: number; count: number }> = {};
    const normalizeAttemptKey = (raw: string) => {
      const lower = raw.trim().toLowerCase();
      if (
        lower === "skd cpns resmi (110 soal)" ||
        lower === "simulasi penuh skd cpns acak (110 soal)"
      ) {
        return "simulasi penuh skd cpns (110 soal)";
      }
      return lower;
    };
    attempts.forEach((a) => {
      if (a.attempt_type !== "assessment") return;
      const key = normalizeAttemptKey(a.subject_category || "");
      if (!key) return;
      const score = Math.round(Number(a.score) || 0);
      if (!map[key]) {
        map[key] = { best: score, count: 1 };
      } else {
        map[key].best = Math.max(map[key].best, score);
        map[key].count += 1;
      }
    });
    return map;
  }, [attempts]);

  const getPassingBadgeLabel = (battery: AssessmentBattery): string | null => {
    const key = battery.type.toLowerCase();
    if (isSkdBattery(battery)) {
      if (isKedinasanBattery(battery)) return "PG 65 · 80 · 166";
      if (cpnsQuotaTrack === "cumlaude_diaspora") return "PG 311 · TIU 85";
      if (cpnsQuotaTrack === "disabilitas_papua") return "PG 286 · TIU 60";
      if (cpnsQuotaTrack === "olahragawan") return "PG Kemenpora · Dinamis";
      return "PG 65 · 80 · 166";
    }
    if (key.includes("wawasan kebangsaan")) return "PG 65 / 150";
    if (key.includes("intelegensia umum")) {
      if (cpnsQuotaTrack === "olahragawan") return "PG Dinamis (Kemenpora)";
      const tiuPg = cpnsQuotaTrack === "cumlaude_diaspora" ? 85 : cpnsQuotaTrack === "disabilitas_papua" ? 60 : 80;
      return `PG ${tiuPg} / 175`;
    }
    if (key.includes("karakteristik pribadi")) return "PG 166 / 225";
    return battery.passingScore ? `PG ${battery.passingScore}%` : null;
  };

  const handleLaunchBattery = (battery: AssessmentBattery) => {
    const skd = isSkdBattery(battery);
    const effectiveTrack: CpnsQuotaTrack = isKedinasanBattery(battery) ? "umum" : cpnsQuotaTrack;
    startQuizSession({
      category: battery.type,
      title: battery.title,
      totalQuestions: battery.defaultQuestions,
      timeLimit: getAdjustedMinutes(battery),
      source: "assessment",
      assessmentCategories: battery.exerciseCategories,
      categoryQuotas: battery.categoryQuotas,
      cpnsQuotaTrack: effectiveTrack,
      cpnsSensoryNetra: skd ? cpnsSensoryNetra : undefined,
      tryoutPackageIndex: battery.tryoutPackageIndex,
    });
  };

  const visibleCategories = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ASSESSMENT_CATEGORIES.filter(
      (cat) => selectedCat === "ALL" || cat.key === selectedCat,
    )
      .map((cat) => ({
        ...cat,
        batteries: cat.batteries.filter(
          (b) =>
            !q ||
            b.title.toLowerCase().includes(q) ||
            b.desc.toLowerCase().includes(q) ||
            b.type.toLowerCase().includes(q),
        ),
      }))
      .filter((cat) => cat.batteries.length > 0);
  }, [selectedCat, search]);

  return (
    <div className="space-y-6">
      <SavedQuizDraftBanner />
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">
            Simulasi CAT CBT &amp; Tryout Akhir Pekan
          </h1>
          <p className="text-xs text-[var(--text-tertiary)] mt-1">
            Paket simulasi berbatas waktu untuk CPNS, BUMN, PCPM BI, dan LPDP. Kuota harian:{" "}
            {quotaStatus.isPro
              ? "Tanpa Batas (Pro)"
              : `${quotaStatus.assessmentRemaining ?? 0}/${quotaStatus.assessmentLimit ?? 3} tersisa hari ini${quotaStatus.isGuest ? " (Mode Tamu)" : ""}`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="apple-segmented-track" role="tablist" aria-label="Bagian Assessment">
            <button
              type="button"
              role="tab"
              aria-selected={activeSection === "catalog"}
              onClick={() => setActiveSection("catalog")}
              className={cn(
                "apple-segmented-btn text-xs",
                activeSection === "catalog" && "apple-segmented-btn-active",
              )}
            >
              Simulasi CAT
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeSection === "history"}
              onClick={() => setActiveSection("history")}
              className={cn(
                "apple-segmented-btn text-xs inline-flex items-center gap-1.5",
                activeSection === "history" && "apple-segmented-btn-active",
              )}
            >
              <span>Riwayat &amp; Evaluasi</span>
              {(dueMistakeCount > 0 || assessmentCount > 0) && (
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[var(--ctrl)] text-[var(--text-primary)] amount">
                  {dueMistakeCount > 0 ? dueMistakeCount : assessmentCount}
                </span>
              )}
            </button>
          </div>

          {activeSection === "catalog" && (
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[var(--text-tertiary)] absolute left-3 top-2.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari paket SKD, AKHLAK, TBS..."
                className="pl-8 pr-3.5 py-2 rounded-full apple-sub-box text-xs text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] w-64 focus:outline-none"
              />
            </div>
          )}
        </div>
      </div>

      {activeSection === "history" ? (
        <AssessmentHistoryPanel
          onLaunchBattery={handleLaunchBattery}
          onOpenModule={onOpenModule}
        />
      ) : (
      <>
      {/* Weekend Tryout Serentak Banner Card (.c-navy highlight content card) */}
      <div className="c-navy p-5 lg:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-[10px] font-bold uppercase tracking-wider">
              <Sparkles className="w-3 h-3" />
              <span>Tryout Serentak Akhir Pekan · {weekendWindow.weekKey}</span>
            </div>
            <h2 className="text-lg font-bold mt-2">
              {weekendEvent?.title ?? `Tryout Akhir Pekan Jalur ${weekendTrack}`}
            </h2>
            <p className="text-xs text-white/80 mt-1">
              {weekendWindow.status === "active"
                ? "Sesi akhir pekan sedang berlangsung. Kerjakan untuk melihat perbandingan skor Anda dengan peserta lain."
                : weekendWindow.status === "published"
                  ? "Hasil dan pembahasan Tryout Akhir Pekan pekan lalu sudah dibuka."
                  : "Dibuka setiap Sabtu pukul 00.00 WIB hingga Minggu 23.59 WIB."}
            </p>
            {weekendFeedback && (
              <p className="text-[11px] text-amber-200 mt-1.5 font-medium">{weekendFeedback}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-black/25 p-1 rounded-full border border-white/15">
              {WEEKEND_TRACKS.map((trk) => (
                <button
                  key={trk}
                  type="button"
                  onClick={() => setWeekendTrack(trk)}
                  className={cn(
                    "px-3 py-1 rounded-full text-[11px] font-semibold transition-all",
                    weekendTrack === trk ? "bg-white text-black" : "text-white/80 hover:text-white",
                  )}
                >
                  {trk}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={
                (weekendWindow.status !== "active" && weekendWindow.status !== "published") ||
                weekendLoading ||
                (!quotaStatus.isGuest && !weekendEvent)
              }
              onClick={() => void handleWeekendAction()}
              className="px-4 py-2 rounded-full bg-white text-black text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-50"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>
                {weekendLoading
                  ? "Memuat..."
                  : weekendWindow.status === "active"
                    ? "Ikuti Tryout"
                    : weekendWindow.status === "published"
                      ? "Lihat Hasil & Pembahasan"
                      : "Menunggu Jadwal"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Monochrome Category Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedCat("ALL")}
          className={cn(
            "px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-all",
            selectedCat === "ALL"
              ? "bg-[var(--accent)] text-[var(--accent-ink)]"
              : "inner-pseudo-glass text-[var(--text-tertiary)]",
          )}
        >
          Semua Kategori ({ASSESSMENT_CATEGORIES.length})
        </button>
        {ASSESSMENT_CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            type="button"
            onClick={() => setSelectedCat(cat.key)}
            className={cn(
              "px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-all",
              selectedCat === cat.key
                ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                : "inner-pseudo-glass text-[var(--text-tertiary)]",
            )}
          >
            {cat.shortLabel} ({cat.batteries.length})
          </button>
        ))}
      </div>

      {/* Semantic Colored Battery Cards */}
      <div className="space-y-6">
        {visibleCategories.map((cat) => {
          const cardVariant = ASSESSMENT_CATEGORY_VARIANT[cat.key];
          const isMilk = cardVariant === "c-milk";
          return (
            <section key={cat.key} className="space-y-3">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
                <div>
                  <h2 className="text-sm font-bold text-[var(--text-primary)]">{cat.label}</h2>
                  <p className="text-[11px] text-[var(--text-tertiary)]">{cat.description}</p>
                </div>

                {cat.key === "Government_BUMN" && (
                  <div className="apple-sub-box px-3 py-2 flex flex-wrap items-center gap-2 max-w-full">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      Jalur SKD
                    </span>
                    <div className="apple-segmented-track flex-wrap max-w-full rounded-2xl sm:rounded-full">
                      {CPNS_TRACK_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setCpnsQuotaTrack(opt.id)}
                          title={opt.hint}
                          className={cn(
                            "apple-segmented-btn text-[11px] px-2.5 sm:px-3 whitespace-nowrap",
                            cpnsQuotaTrack === opt.id && "apple-segmented-btn-active",
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setCpnsSensoryNetra(!cpnsSensoryNetra)}
                      aria-pressed={cpnsSensoryNetra}
                      className={cn(
                        "px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors",
                        cpnsSensoryNetra
                          ? "bg-[var(--accent)] text-[var(--accent-ink)] border-transparent"
                          : "border-[var(--glass-border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                      )}
                      title="Tambahan waktu 30 menit pada simulasi penuh 110 soal bagi peserta disabilitas sensorik netra"
                    >
                      Akomodasi Netra (+30 mnt)
                    </button>
                  </div>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
                {cat.batteries.map((bat) => {
                  const displayMinutes = getAdjustedMinutes(bat);
                  const pgLabel = getPassingBadgeLabel(bat);
                  const stat =
                    bestByBattery[bat.type.toLowerCase()] ||
                    bestByBattery[bat.title.toLowerCase()];
                  const topLeftLabel = bat.tryoutPackageIndex
                    ? stat
                      ? `Paket ${bat.tryoutPackageIndex} · Terbaik ${stat.best}%`
                      : `Paket ${bat.tryoutPackageIndex} · Soal Unik`
                    : stat
                      ? `${cat.shortLabel} · Terbaik ${stat.best}%`
                      : cat.shortLabel;
                  return (
                  <article
                    key={bat.type}
                    className={cn(cardVariant, "p-5 flex flex-col justify-between gap-4")}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider opacity-85">
                        <span className="truncate">{topLeftLabel}</span>
                        {pgLabel && (
                          <span className="inline-flex items-center gap-1 shrink-0 tabular-nums">
                            <Award className="w-3 h-3" />
                            {pgLabel}
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-bold mt-2 leading-snug">{bat.title}</h3>
                      <p className="text-xs opacity-80 mt-1.5 line-clamp-2">{bat.desc}</p>
                    </div>

                    <div
                      className={cn(
                        "flex items-center justify-between pt-2.5 border-t",
                        isMilk ? "border-[var(--glass-border)]" : "border-white/15",
                      )}
                    >
                      <div className="flex items-center gap-3 text-[11px] opacity-80">
                        <span>{bat.defaultQuestions} soal</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {displayMinutes} menit
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleLaunchBattery(bat)}
                        className={cn(
                          "px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 hover:opacity-90",
                          isMilk
                            ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                            : "bg-white text-black",
                        )}
                      >
                        <Play className="w-3 h-3" />
                        <span>Mulai CBT</span>
                      </button>
                    </div>
                  </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
      </>
      )}

      {guestWeekendPromptOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
          onClick={() => setGuestWeekendPromptOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="guest-weekend-prompt-title"
        >
          <div
            ref={guestPromptRef}
            tabIndex={-1}
            className="dynamic-island-shell relative max-w-[440px] w-full p-4 sm:p-5 space-y-3.5 focus:outline-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="dynamic-island-specular-rim" />
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-xl apple-sub-box flex items-center justify-center shrink-0">
                  <Lock className="w-3.5 h-3.5 text-[var(--text-primary)]" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                    Akses Akun Karirfy
                  </div>
                  <h3
                    id="guest-weekend-prompt-title"
                    className="text-sm font-bold text-[var(--text-primary)] leading-snug"
                  >
                    Tryout Akhir Pekan Memerlukan Akun
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setGuestWeekendPromptOpen(false)}
                aria-label="Tutup dialog akun Tryout Akhir Pekan"
                className="inner-pseudo-glass w-7 h-7 rounded-full flex items-center justify-center text-[var(--text-tertiary)] hover:text-[var(--text-primary)] shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Masuk atau daftar akun Karirfy untuk mengikuti{" "}
              <strong>Tryout Akhir Pekan ({weekendTrack})</strong>, menyimpan jawaban ke server, dan melihat peringkat persentil serta pembahasan resminya.
            </p>
            <div className="flex items-center justify-end gap-2 flex-nowrap pt-0.5">
              <button
                type="button"
                onClick={() => setGuestWeekendPromptOpen(false)}
                className="inner-pseudo-glass px-3.5 py-1.5 rounded-full text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] whitespace-nowrap shrink-0"
              >
                Nanti
              </button>
              <button
                type="button"
                onClick={() => void handleGoToLogin()}
                className="px-4 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 hover:opacity-90"
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>Masuk / Scan QR</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
