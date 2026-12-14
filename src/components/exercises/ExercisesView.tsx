import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  BookOpen,
  BookOpenCheck,
  Calculator,
  Clock,
  Eye,
  Play,
  Search,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import {
  EXERCISE_DOMAINS,
  EXERCISE_DOMAIN_VARIANT,
  getOrderedExerciseDomains,
  getPrimaryDomainKeysForGoal,
} from "../../data/curriculum";
import { useAuth } from "../../contexts/AuthContext";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { SavedQuizDraftBanner } from "../quiz/SavedQuizDraftBanner";
import { parseChallengeParams } from "../../lib/challengeLink";
import { cn } from "../../lib/utils";
import type { ExerciseDomainKey, ExerciseTopic, QuizChallengeMeta } from "../../types";

const VISUAL_TOPIC_TYPES = new Set([
  "Abstract Reasoning",
  "TIU Figural Spasial",
  "Aljabar",
  "Penalaran Analitis & Data",
  "Numerical Matrix",
  "Attention to Detail",
  "Quantitative Reasoning",
  "Logical Reasoning",
  "TBS Penalaran Kuantitatif",
  "TBS Pemecahan Masalah",
  "Fundamental Economics",
  "Accounting Principles",
  "Monetary Policy",
  "Payment Systems",
  "Science & Technology Basics",
  "World Geography & Events",
]);

const TOPIC_SEARCH_ALIASES: Record<string, string> = {
  "Verbal Reasoning": "Penalaran Verbal Sinonim Antonim Analogi TIU CPNS",
  "Quantitative Reasoning": "Kemampuan Numerik Berhitung Deret Angka TIU CPNS",
  "TIU Perbandingan Kuantitatif": "Perbandingan Kuantitatif X vs Y Soal Cerita Produktivitas Peluang TIU CPNS",
  "Logical Reasoning": "Silogisme Penalaran Induktif Logis Deduktif Analitis TIU CPNS",
  "Abstract Reasoning": "Penalaran Figural Matriks 3x3 Pola Gambar Serial Analogi TIU CPNS",
  "TIU Figural Spasial": "Penalaran Matriks 3x3 Serial Analogi Ketidaksamaan Jaring Kubus Spasial 3D TIU CPNS",
  "Numerical Matrix": "Numerik Matriks Angka 3x3 TIU CPNS",
  "Aljabar": "Aljabar Visual Sistem Persamaan TIU CPNS",
  "Penalaran Analitis & Data": "Jadwal Rapat Meja Bundar Grafik Tabel TIU CPNS",
  "National Foundation": "Pancasila Empat Konsensus Kebangsaan Nasionalisme TWK CPNS",
  "TWK Integritas": "Integritas Anti Korupsi Gratifikasi KPK Tipikor Netralitas ASN BerAKHLAK TWK CPNS",
  "Government & Public Administration": "Empat Konsensus Kebangsaan UUD 1945 NKRI Bhinneka Tunggal Ika Administrasi Publik TWK CPNS",
  "Indonesian History": "Sejarah Indonesia Bela Negara TWK CPNS",
  "Bahasa Indonesia": "EYD V Kalimat Efektif Wacana TWK CPNS",
  "Work Personality": "Pelayanan Publik Sosial Budaya Kepribadian Kerja TKP CPNS",
  "Behavioral Competencies": "Profesionalisme Jejaring Kerja TKP CPNS",
  "Situational Judgement": "Dilema Situasi Kerja SJT TKP CPNS",
  "TKP Anti-Radikalisme": "Anti Radikalisme Toleransi Hoaks SARA Kebinekaan TKP CPNS",
  "TKP TIK & Layanan Digital": "Adaptasi Perkembangan TIK Layanan Digital SPBE UU PDP Phishing TTE Siber TKP CPNS",
  "Core Values AKHLAK": "Amanah Kompeten Harmonis Loyal Adaptif Kolaboratif RBB BUMN",
  "Attention to Detail": "Ketelitian Verifikasi Data TKD BUMN Digit Symbol",
  "Problem Solving": "Learning Agility Pemecahan Masalah BUMN",
  "Case Reasoning": "Studi Kasus Bisnis Manajerial BUMN",
};

const CHALLENGE_TOPIC_ALIASES: Record<string, string> = {
  "digit symbol": "Attention to Detail",
};

type ExerciseSmartFilter = "ALL" | "UNTESTED" | "NEEDS_WORK" | "VISUAL";
type DomainSelection = "ALL" | "MY_TRACK" | ExerciseDomainKey;

export const ExercisesView: React.FC<{ onOpenMencongak?: () => void }> = ({
  onOpenMencongak,
}) => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const topicParam = (searchParams.get("topic") || "").trim();
  const incomingChallenge = useMemo(
    () => parseChallengeParams(searchParams),
    [searchParams],
  );
  const { profile } = useAuth();
  const { trends, quotaStatus, startQuizSession } = useKarirfyData();
  const activeGoal = profile?.careerGoal || "CPNS";

  const orderedDomains = useMemo(
    () => getOrderedExerciseDomains(activeGoal),
    [activeGoal],
  );
  const primaryDomainKeys = useMemo(
    () => new Set(getPrimaryDomainKeysForGoal(activeGoal)),
    [activeGoal],
  );

  const [selectedDomain, setSelectedDomain] = useState<DomainSelection>("ALL");
  const [smartFilter, setSmartFilter] = useState<ExerciseSmartFilter>("ALL");
  const [search, setSearch] = useState(topicParam);
  const [customCount, setCustomCount] = useState<number | null>(null);
  const [untimed, setUntimed] = useState(false);
  const [studyMode, setStudyMode] = useState(false);

  useEffect(() => {
    if (topicParam) {
      setSelectedDomain("ALL");
      setSmartFilter("ALL");
      setSearch(topicParam);
    }
  }, [topicParam]);

  const challengedTopic = useMemo(() => {
    if (!topicParam) return null;
    const rawQuery = topicParam.toLowerCase();
    const q = (CHALLENGE_TOPIC_ALIASES[rawQuery] ?? topicParam).toLowerCase();
    for (const dom of orderedDomains) {
      const exact = dom.topics.find(
        (t) => t.type.toLowerCase() === q || t.title.toLowerCase() === q,
      );
      if (exact) return exact;
    }
    for (const dom of orderedDomains) {
      const partial = dom.topics.find(
        (t) => t.type.toLowerCase().includes(q) || t.title.toLowerCase().includes(q),
      );
      if (partial) return partial;
    }
    return null;
  }, [topicParam, orderedDomains]);

  const trendByType = useMemo(() => {
    const map = new Map<string, (typeof trends)[number]>();
    for (const tr of trends) map.set(tr.type.toLowerCase(), tr);
    return map;
  }, [trends]);

  const visibleDomains = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orderedDomains
      .filter((dom) => {
        if (selectedDomain === "ALL") return true;
        if (selectedDomain === "MY_TRACK") return primaryDomainKeys.has(dom.key);
        return dom.key === selectedDomain;
      })
      .map((dom) => ({
        ...dom,
        topics: dom.topics.filter((t) => {
          const aliasText = (TOPIC_SEARCH_ALIASES[t.type] ?? "").toLowerCase();
          const matchesQuery =
            !q ||
            t.title.toLowerCase().includes(q) ||
            t.desc.toLowerCase().includes(q) ||
            t.type.toLowerCase().includes(q) ||
            dom.label.toLowerCase().includes(q) ||
            aliasText.includes(q);
          if (!matchesQuery) return false;
          const tr = trendByType.get(t.type.toLowerCase());
          if (smartFilter === "UNTESTED") return !tr;
          if (smartFilter === "NEEDS_WORK") return Boolean(tr && tr.recent.accuracy < 75);
          if (smartFilter === "VISUAL") return VISUAL_TOPIC_TYPES.has(t.type);
          return true;
        }),
      }))
      .filter((dom) => dom.topics.length > 0);
  }, [orderedDomains, primaryDomainKeys, selectedDomain, smartFilter, search, trendByType]);

  const getScaledMinutes = (topic: ExerciseTopic) => {
    const totalQuestions = customCount ?? topic.defaultQuestions;
    return Math.max(5, Math.round((topic.defaultMinutes * totalQuestions) / topic.defaultQuestions));
  };

  const handleLaunchTopic = (topic: ExerciseTopic, challengeOverride?: QuizChallengeMeta | null) => {
    const totalQuestions =
      challengeOverride?.targetTotal ?? customCount ?? topic.defaultQuestions;
    const scaledMinutes = Math.max(
      5,
      Math.round((topic.defaultMinutes * totalQuestions) / Math.max(1, topic.defaultQuestions)),
    );
    const timeLimit = untimed ? 0 : scaledMinutes;
    startQuizSession({
      category: topic.type,
      title: topic.title,
      totalQuestions,
      timeLimit,
      source: "exercise",
      instantFeedback: challengeOverride ? false : studyMode,
      challengeMeta: challengeOverride ?? undefined,
    });
  };

  return (
    <div className="space-y-6">
      <SavedQuizDraftBanner />
      {challengedTopic && (
        <div
          className={cn(
            incomingChallenge ? "c-navy p-4" : "apple-card p-4",
            "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
          )}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={cn(
                "w-9 h-9 rounded-xl flex items-center justify-center shrink-0",
                incomingChallenge ? "bg-white/15 text-white" : "apple-sub-box",
              )}
            >
              <Sparkles
                className={cn(
                  "w-4 h-4",
                  incomingChallenge ? "text-white" : "text-[var(--text-primary)]",
                )}
              />
            </div>
            <div className="min-w-0">
              <div
                className={cn(
                  "text-xs font-bold",
                  incomingChallenge ? "text-white" : "text-[var(--text-primary)]",
                )}
              >
                {incomingChallenge
                  ? `Tantangan dari ${incomingChallenge.challengerName}: Kalahkan ${incomingChallenge.targetScorePct}% di ${challengedTopic.title}`
                  : `Tantangan Topik: ${challengedTopic.title}`}
              </div>
              <p
                className={cn(
                  "text-[11px] mt-0.5",
                  incomingChallenge ? "text-white/80" : "text-[var(--text-tertiary)]",
                )}
              >
                {incomingChallenge
                  ? `${
                      incomingChallenge.targetCorrect != null && incomingChallenge.targetTotal
                        ? `Skor penantang ${incomingChallenge.targetCorrect}/${incomingChallenge.targetTotal} benar · `
                        : ""
                    }Selesaikan ${incomingChallenge.targetTotal ?? challengedTopic.defaultQuestions} soal untuk adu skor langsung.`
                  : `Tautan belajar langsung terbuka pada topik ${challengedTopic.type} (${challengedTopic.defaultQuestions} soal).`}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2 shrink-0 flex-nowrap">
            <button
              type="button"
              onClick={() => handleLaunchTopic(challengedTopic, incomingChallenge)}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0",
                incomingChallenge
                  ? "bg-white text-[#121212] hover:bg-white/90"
                  : "bg-[var(--accent)] text-[var(--accent-ink)]",
              )}
            >
              <Play className="w-3.5 h-3.5" />
              <span>{incomingChallenge ? "Terima Tantangan" : "Mulai Latihan"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSearchParams({}, { replace: true });
              }}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0",
                incomingChallenge
                  ? "bg-white/15 text-white hover:bg-white/25"
                  : "inner-pseudo-glass text-[var(--text-tertiary)]",
              )}
            >
              Tutup
            </button>
          </div>
        </div>
      )}
      {/* Header + Monochrome Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">
            Latihan Soal · {EXERCISE_DOMAINS.length} Domain ·{" "}
            {EXERCISE_DOMAINS.reduce((sum, d) => sum + d.topics.length, 0)} Topik
          </h1>
          <p className="text-xs text-[var(--text-tertiary)] mt-1">
            Kartu latihan berwarna mengikuti domain kompetensi Karirfy. Kuota hari ini:{" "}
            {quotaStatus.isPro
              ? "Tanpa Batas (Pro)"
              : `${quotaStatus.exerciseRemaining ?? 0}/${quotaStatus.exerciseLimit ?? 5} tersisa`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[var(--text-tertiary)] absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari topik latihan..."
              className="pl-8 pr-3.5 py-2 rounded-full apple-sub-box text-xs text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] w-56 focus:outline-none"
            />
          </div>

          <div className="apple-segmented-track">
            {[
              { label: "Default", val: null },
              { label: "10 Soal", val: 10 },
              { label: "20 Soal", val: 20 },
            ].map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setCustomCount(opt.val)}
                className={cn(
                  "apple-segmented-btn",
                  customCount === opt.val && "apple-segmented-btn-active",
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setStudyMode((s) => !s)}
            aria-pressed={studyMode}
            title="Tampilkan pembahasan langsung setelah memilih jawaban di tiap soal"
            className={cn(
              "px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all",
              studyMode
                ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                : "inner-pseudo-glass text-[var(--text-tertiary)] hover:text-[var(--text-primary)]",
            )}
          >
            <BookOpenCheck className="w-3.5 h-3.5" />
            <span>{studyMode ? "Pembahasan Langsung: Aktif" : "Pembahasan Langsung"}</span>
          </button>

          <button
            type="button"
            onClick={() => setUntimed((u) => !u)}
            aria-pressed={untimed}
            title="Aktifkan untuk mengerjakan latihan tanpa batas waktu"
            className={cn(
              "px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all",
              untimed
                ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                : "inner-pseudo-glass text-[var(--text-tertiary)] hover:text-[var(--text-primary)]",
            )}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{untimed ? "Tanpa Timer" : "Dengan Timer"}</span>
          </button>
        </div>
      </div>

      {/* Quick-access banner for Lab Mencongak (100% Gratis, Dari Nol) */}
      <div className="c-rose p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-2xl bg-white/15 text-white flex items-center justify-center shrink-0">
            <Calculator className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-bold text-white">
                Lab Mencongak · Hitung Cepat Tanpa Kertas Buram
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-bold uppercase tracking-wider text-white">
                100% Gratis
              </span>
            </div>
            <p className="text-xs text-white/80 mt-0.5">
              Latih perkalian, pembagian, kuadrat, faktorial, dan akar dari pola dasar hingga Sprint CAT 60 detik.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => (onOpenMencongak ? onOpenMencongak() : navigate("/dashboard/mencongak"))}
          className="px-4 py-2 rounded-full bg-white text-[#121212] hover:bg-white/90 text-xs font-bold inline-flex items-center gap-1.5 shrink-0 self-start sm:self-center transition-opacity"
        >
          <Play className="w-3.5 h-3.5" />
          <span>Buka Lab Mencongak</span>
        </button>
      </div>

      {/* Monochrome Domain Pills + Smart Filter Row */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedDomain("ALL")}
            className={cn(
              "px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-all",
              selectedDomain === "ALL"
                ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                : "inner-pseudo-glass text-[var(--text-tertiary)]",
            )}
          >
            Semua Domain ({orderedDomains.length})
          </button>
          <button
            type="button"
            onClick={() => setSelectedDomain("MY_TRACK")}
            className={cn(
              "px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-all",
              selectedDomain === "MY_TRACK"
                ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                : "inner-pseudo-glass text-[var(--text-tertiary)]",
            )}
          >
            Fokus {activeGoal} ({primaryDomainKeys.size})
          </button>
          {orderedDomains.map((dom) => (
            <button
              key={dom.key}
              type="button"
              onClick={() => setSelectedDomain(dom.key)}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-all",
                selectedDomain === dom.key
                  ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                  : "inner-pseudo-glass text-[var(--text-tertiary)]",
              )}
            >
              {dom.shortLabel} ({dom.topics.length})
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "ALL", label: "Semua Status" },
              { id: "VISUAL", label: `Bergrafis (${VISUAL_TOPIC_TYPES.size})` },
              { id: "UNTESTED", label: "Belum Diuji" },
              { id: "NEEDS_WORK", label: "Akurasi < 75%" },
            ] as const
          ).map((flt) => (
            <button
              key={flt.id}
              type="button"
              onClick={() => setSmartFilter(flt.id)}
              className={cn(
                "px-3 py-1 rounded-full text-[11px] font-semibold border transition-colors",
                smartFilter === flt.id
                  ? "bg-black/10 dark:bg-white/15 border-transparent text-[var(--text-primary)]"
                  : "border-[var(--glass-border)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)]",
              )}
            >
              {flt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Domains & Semantic Karirfy Colored Exercise Cards */}
      <div className="space-y-6">
        {visibleDomains.length === 0 && (
          <div className="apple-card p-8 text-center space-y-2">
            <p className="text-sm font-bold text-[var(--text-primary)]">
              Belum ada topik yang cocok dengan filter ini.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedDomain("ALL");
                setSmartFilter("ALL");
                setSearch("");
              }}
              className="px-4 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold"
            >
              Tampilkan Semua Topik
            </button>
          </div>
        )}
        {visibleDomains.map((dom) => {
          const cardVariant = EXERCISE_DOMAIN_VARIANT[dom.key];
          const isMilk = cardVariant === "c-milk";
          return (
            <section key={dom.key} className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-[var(--text-primary)]">{dom.label}</h2>
                <span className="text-[11px] text-[var(--text-tertiary)]">
                  {dom.topics.length} topik aktif
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
                {dom.topics.map((topic) => {
                  const trend = trendByType.get(topic.type.toLowerCase());
                  const hasVisual = VISUAL_TOPIC_TYPES.has(topic.type);
                  const displayMinutes = getScaledMinutes(topic);
                  return (
                    <article
                      key={topic.type}
                      className={cn(cardVariant, "p-5 flex flex-col justify-between gap-4")}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider opacity-80">
                          <span className="inline-flex items-center gap-1.5">
                            <span>{topic.level}</span>
                            {hasVisual && (
                              <span
                                className={cn(
                                  "px-1.5 py-0.5 rounded-md inline-flex items-center gap-0.5 normal-case tracking-normal",
                                  isMilk ? "bg-black/10 dark:bg-white/10" : "bg-white/15",
                                )}
                              >
                                <Eye className="w-2.5 h-2.5" />
                                Visual
                              </span>
                            )}
                          </span>
                          {trend ? (
                            <span>Terakhir {Math.round(trend.recent.accuracy)}%</span>
                          ) : (
                            <span>Belum diuji</span>
                          )}
                        </div>
                        <h3 className="text-base font-bold mt-2 leading-snug">{topic.title}</h3>
                        <p className="text-xs opacity-80 mt-1.5 line-clamp-2">{topic.desc}</p>
                      </div>

                      <div
                        className={cn(
                          "flex items-center justify-between gap-2 pt-2.5 border-t",
                          isMilk ? "border-[var(--glass-border)]" : "border-white/15",
                        )}
                      >
                        <div className="flex items-center gap-3 text-[11px] opacity-80">
                          <span className="inline-flex items-center gap-1">
                            <BookOpen className="w-3.5 h-3.5" />
                            {customCount ?? topic.defaultQuestions} soal
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {untimed ? "Bebas" : `${displayMinutes}m`}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleLaunchTopic(topic)}
                          className={cn(
                            "px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 transition-opacity hover:opacity-90",
                            isMilk
                              ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                              : "bg-white text-black",
                          )}
                        >
                          <Play className="w-3 h-3" />
                          <span>Latih</span>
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
    </div>
  );
};
