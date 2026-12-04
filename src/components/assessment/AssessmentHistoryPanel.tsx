import React, { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Clock, History, Play, RotateCcw, Target } from "lucide-react";
import { ASSESSMENT_CATEGORIES } from "../../data/curriculum";
import { useAuth } from "../../contexts/AuthContext";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { studyTopicName } from "../../lib/studyPreparation";
import { cn, formatDurationSeconds, formatRelativeTime, formatShortDate } from "../../lib/utils";
import { MistakeBankView } from "../mistakes/MistakeBankView";
import type { AssessmentBattery } from "../../types";

export interface AssessmentHistoryPanelProps {
  onLaunchBattery?: (battery: AssessmentBattery) => void;
  onLaunchBatteryByType?: (batteryType: string) => void;
  onOpenModule?: (moduleId: string) => void;
}

type HistoryFilter = "all" | "needs_work" | "passed";

function normalizeBatteryKey(raw: string): string {
  const lower = raw.replace(/\s*·\s*kustom$/i, "").trim().toLowerCase();
  if (
    lower === "skd cpns resmi (110 soal)" ||
    lower === "simulasi penuh skd cpns acak (110 soal)"
  ) {
    return "simulasi penuh skd cpns (110 soal)";
  }
  return lower;
}

export const AssessmentHistoryPanel: React.FC<AssessmentHistoryPanelProps> = ({
  onLaunchBattery,
  onLaunchBatteryByType,
  onOpenModule,
}) => {
  const { profile } = useAuth();
  const { attempts, trends, savedQuestionsMap, dueMistakeCount, startQuizSession } = useKarirfyData();
  const [filter, setFilter] = useState<HistoryFilter>("all");
  const targetAccuracy = profile?.target_accuracy || 80;

  const batteryByKey = useMemo(() => {
    const map = new Map<string, AssessmentBattery>();
    for (const cat of ASSESSMENT_CATEGORIES) {
      for (const bat of cat.batteries) {
        map.set(normalizeBatteryKey(bat.type), bat);
        map.set(normalizeBatteryKey(bat.title), bat);
      }
    }
    return map;
  }, []);

  const totalSkdPakets = useMemo(() => {
    const nums = new Set<number>();
    for (const cat of ASSESSMENT_CATEGORIES) {
      for (const bat of cat.batteries) {
        if (bat.tryoutPackageIndex) nums.add(bat.tryoutPackageIndex);
      }
    }
    return nums.size || 8;
  }, []);

  const assessmentRows = useMemo(() => {
    return attempts
      .filter((a) => a.attempt_type === "assessment")
      .sort((a, b) => (Date.parse(b.created_at) || 0) - (Date.parse(a.created_at) || 0))
      .map((attempt) => {
        const battery = batteryByKey.get(normalizeBatteryKey(attempt.subject_category || ""));
        const passingTarget = battery?.passingScore ?? 65;
        const score = Math.round(Number(attempt.score) || 0);
        return { attempt, battery, passingTarget, score, passed: score >= passingTarget };
      });
  }, [attempts, batteryByKey]);

  const stats = useMemo(() => {
    const total = assessmentRows.length;
    const avgScore = total ? Math.round(assessmentRows.reduce((s, r) => s + r.score, 0) / total) : 0;
    const bestScore = total ? Math.max(...assessmentRows.map((r) => r.score)) : 0;
    const passedCount = assessmentRows.filter((r) => r.passed).length;
    const skdPakets = new Set(
      assessmentRows.map((r) => r.battery?.tryoutPackageIndex).filter((n): n is number => Boolean(n)),
    );
    const totalMistakes = Object.values(savedQuestionsMap).filter((e) => e.isMistake).length;
    return { total, avgScore, bestScore, passedCount, needsWorkCount: total - passedCount, skdCount: skdPakets.size, totalMistakes };
  }, [assessmentRows, savedQuestionsMap]);

  const weakTopics = useMemo(() => {
    const byKey = new Map<string, { topic: string; accuracy: number | null; mistakeCount: number }>();
    for (const t of trends) {
      byKey.set(t.key, { topic: t.type, accuracy: Math.round(t.recent.accuracy), mistakeCount: 0 });
    }
    for (const entry of Object.values(savedQuestionsMap)) {
      if (!entry.isMistake) continue;
      const rawTopic = entry.question.type || entry.question.category || "";
      if (!rawTopic) continue;
      const key = rawTopic.trim().toLowerCase();
      const existing = byKey.get(key) ?? { topic: rawTopic, accuracy: null, mistakeCount: 0 };
      existing.mistakeCount += 1;
      byKey.set(key, existing);
    }
    return Array.from(byKey.values())
      .filter((w) => w.mistakeCount > 0 || (w.accuracy !== null && w.accuracy < targetAccuracy))
      .sort((a, b) => {
        const scoreA = (a.accuracy !== null ? 100 - a.accuracy : 35) + a.mistakeCount * 12;
        const scoreB = (b.accuracy !== null ? 100 - b.accuracy : 35) + b.mistakeCount * 12;
        return scoreB - scoreA;
      })
      .slice(0, 6);
  }, [trends, savedQuestionsMap, targetAccuracy]);

  const filteredRows = useMemo(() => {
    if (filter === "passed") return assessmentRows.filter((r) => r.passed);
    if (filter === "needs_work") return assessmentRows.filter((r) => !r.passed);
    return assessmentRows;
  }, [assessmentRows, filter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-[var(--text-primary)]">
          Riwayat Assessment &amp; Evaluasi SRS
        </h1>
        <p className="text-xs text-[var(--text-tertiary)] mt-1">
          Rekap simulasi yang pernah dikerjakan, status Passing Grade, area yang masih kurang, dan antrian ulang SRS.
        </p>
      </div>

      {/* 4 Ringkasan Statistik */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
        <div className="c-emerald p-4 space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider opacity-80">Total Assessment</div>
          <div className="text-2xl font-bold amount">{stats.total} Sesi</div>
          <div className="text-xs opacity-80">
            {stats.skdCount > 0 ? `${stats.skdCount}/${totalSkdPakets} Paket SKD unik dikerjakan` : "Lintas jalur CPNS, BUMN & LPDP"}
          </div>
        </div>
        <div className="c-plum p-4 space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider opacity-80">Rata-rata &amp; Terbaik</div>
          <div className="text-2xl font-bold amount">{stats.avgScore}%</div>
          <div className="text-xs opacity-80">Skor puncak tercatat: {stats.bestScore}%</div>
        </div>
        <div className="c-amber p-4 space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider opacity-80">Kelulusan Passing Grade</div>
          <div className="text-2xl font-bold amount">{stats.passedCount} Lulus</div>
          <div className="text-xs opacity-80">{stats.needsWorkCount} sesi masih di bawah target PG</div>
        </div>
        <button
          type="button"
          onClick={() => document.getElementById("assessment-srs-bank")?.scrollIntoView({ behavior: "smooth" })}
          className="c-wine p-4 space-y-1.5 text-left"
        >
          <div className="text-[11px] font-bold uppercase tracking-wider opacity-80">Bank Evaluasi SRS</div>
          <div className="text-2xl font-bold amount">{dueMistakeCount} Jatuh Tempo</div>
          <div className="text-xs opacity-80">{stats.totalMistakes} total soal perlu dikuasai ulang</div>
        </button>
      </div>

      {/* Diagnosis Kekurangan */}
      <section className="apple-card p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-[var(--text-primary)] flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <span>Area yang Masih Kurang</span>
            </h2>
            <p className="text-xs text-[var(--text-tertiary)] mt-0.5">
              Topik dengan akurasi di bawah {targetAccuracy}% atau memiliki soal salah di Bank Evaluasi.
            </p>
          </div>
          <span className="text-[11px] text-[var(--text-tertiary)] inline-flex items-center gap-1">
            <Target className="w-3.5 h-3.5" />
            Prioritas Latihan
          </span>
        </div>

        {weakTopics.length === 0 ? (
          <p className="text-xs text-[var(--text-tertiary)] apple-sub-box p-3.5">
            Belum ada topik lemah terdeteksi. Kerjakan simulasi atau latihan agar sistem memetakan kelemahanmu.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {weakTopics.map((item) => (
              <div key={item.topic} className="apple-sub-box p-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[var(--text-primary)] truncate">
                    {studyTopicName(item.topic)}
                  </div>
                  <div className="text-[11px] text-[var(--text-tertiary)] mt-0.5">
                    {item.accuracy !== null ? `Akurasi ${item.accuracy}%` : "Dari Bank Evaluasi"}
                    {item.mistakeCount > 0 ? ` · ${item.mistakeCount} soal salah/lewat` : ""}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    startQuizSession({
                      category: item.topic,
                      title: studyTopicName(item.topic),
                      totalQuestions: 15,
                      timeLimit: 15,
                      source: "exercise",
                    })
                  }
                  className="px-3 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] font-bold inline-flex items-center gap-1 shrink-0"
                >
                  <Play className="w-3 h-3" />
                  <span>Latih</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Riwayat Sesi Assessment */}
      <section className="apple-card p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-[var(--text-primary)] flex items-center gap-2">
              <History className="w-4 h-4" />
              <span>Riwayat Assessment ({assessmentRows.length})</span>
            </h2>
            <p className="text-xs text-[var(--text-tertiary)] mt-0.5">
              Rekap simulasi yang pernah dikerjakan beserta status terhadap Passing Grade.
            </p>
          </div>
          <div className="apple-segmented-track">
            {([
              { id: "all" as const, label: `Semua (${stats.total})` },
              { id: "needs_work" as const, label: `Perlu Perbaikan (${stats.needsWorkCount})` },
              { id: "passed" as const, label: `Lulus PG (${stats.passedCount})` },
            ]).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={cn("apple-segmented-btn text-[11px]", filter === tab.id && "apple-segmented-btn-active")}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredRows.length === 0 ? (
          <p className="text-xs text-[var(--text-tertiary)] apple-sub-box p-3.5">
            {assessmentRows.length === 0
              ? "Belum ada riwayat assessment. Mulai simulasi pertama di tab Simulasi CAT."
              : "Tidak ada assessment pada filter ini."}
          </p>
        ) : (
          <div className="space-y-2 max-h-[340px] slab-scroll pr-1">
            {filteredRows.map(({ attempt, battery, passingTarget, score, passed }) => (
              <div
                key={attempt.id}
                className="apple-sub-box p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-[var(--text-primary)] truncate">
                      {attempt.subject_category}
                    </span>
                    <span
                      className={cn(
                        "px-2 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 border",
                        passed
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
                          : "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
                      )}
                    >
                      {passed && <CheckCircle2 className="w-3 h-3" />}
                      <span>{passed ? "Lulus PG" : `Di Bawah PG (${passingTarget}%)`}</span>
                    </span>
                  </div>
                  <div className="text-[11px] text-[var(--text-tertiary)] flex flex-wrap items-center gap-2">
                    <span>{formatRelativeTime(attempt.created_at)}</span>
                    <span>({formatShortDate(attempt.created_at)})</span>
                    <span>· {attempt.correct_answers_count}/{attempt.total_questions} benar</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatDurationSeconds(attempt.time_taken_seconds || 0)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-base font-bold amount text-[var(--text-primary)]">{score}%</span>
                  {battery && (
                    <button
                      type="button"
                      onClick={() => {
                        if (onLaunchBattery) onLaunchBattery(battery);
                        else if (onLaunchBatteryByType) onLaunchBatteryByType(battery.type);
                        else {
                          startQuizSession({
                            category: battery.type,
                            title: battery.title,
                            totalQuestions: battery.defaultQuestions,
                            timeLimit: battery.defaultMinutes,
                            source: "assessment",
                            assessmentCategories: battery.exerciseCategories,
                            categoryQuotas: battery.categoryQuotas,
                            tryoutPackageIndex: battery.tryoutPackageIndex,
                          });
                        }
                      }}
                      className="inner-pseudo-glass px-3 py-1.5 rounded-full text-[11px] font-semibold text-[var(--text-primary)] inline-flex items-center gap-1"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Ulangi</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Bank Evaluasi SRS Terintegrasi */}
      <div id="assessment-srs-bank" className="pt-2 border-t border-[var(--glass-border)]">
        <MistakeBankView embedded onOpenModule={onOpenModule} />
      </div>
    </div>
  );
};
