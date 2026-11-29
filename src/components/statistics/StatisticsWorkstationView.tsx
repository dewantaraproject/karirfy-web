import React, { useMemo, useState } from "react";
import { Calculator, History, Play, ShieldAlert, ShieldCheck } from "lucide-react";
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useAuth } from "../../contexts/AuthContext";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { useTheme } from "../../contexts/ThemeContext";
import { toLocalISO } from "../../lib/curriculumRoadmap";
import { buildActivityBuckets, buildPacingQuadrants } from "../../lib/statsAnalytics";
import {
  calculateCpns2026FinalScore,
  type CpnsAgencyType,
} from "../../lib/cpns2026ScoreEstimator";
import { cn, formatDurationSeconds, formatRelativeTime } from "../../lib/utils";
import type { CpnsQuotaTrack } from "../../types";

export const StatisticsWorkstationView: React.FC = () => {
  const { profile } = useAuth();
  const { isPrivacyMode } = useTheme();
  const {
    attempts,
    trends,
    radar,
    trajectory,
    cpnsQuotaTrack,
    setCpnsQuotaTrack,
    startQuizSession,
  } = useKarirfyData();
  const [windowRange, setWindowRange] = useState<"7D" | "30D">("7D");

  // Interactive CPNS 2026 40% SKD + 60% SKB Simulator State
  const [agencyType, setAgencyType] = useState<CpnsAgencyType>("pusat");
  const [simTwk, setSimTwk] = useState(95);
  const [simTiu, setSimTiu] = useState(115);
  const [simTkp, setSimTkp] = useState(185);
  const [simSkbCorrect, setSimSkbCorrect] = useState(76);
  const [simAddWeight, setSimAddWeight] = useState(0);
  const [simAddScore, setSimAddScore] = useState(80);

  const cpnsSimResult = useMemo(
    () =>
      calculateCpns2026FinalScore({
        twk: simTwk,
        tiu: simTiu,
        tkp: simTkp,
        quotaTrack: cpnsQuotaTrack,
        agencyType,
        skbCatQuestionCount: 100,
        skbCatCorrect: simSkbCorrect,
        additionalSkbWeightPct: simAddWeight,
        additionalSkbScore100: simAddScore,
      }),
    [simTwk, simTiu, simTkp, cpnsQuotaTrack, agencyType, simSkbCorrect, simAddWeight, simAddScore],
  );

  const todayISO = toLocalISO(new Date());
  const buckets = useMemo(
    () =>
      buildActivityBuckets(
        attempts,
        windowRange === "7D" ? "daily" : "monthly",
        todayISO,
      ),
    [attempts, windowRange, todayISO],
  );
  const pacing = useMemo(
    () => buildPacingQuadrants(trends, profile.target_accuracy || 80),
    [trends, profile.target_accuracy],
  );

  const radarData = radar.axes.map((ax) => ({
    subject: ax.label,
    score: ax.accuracy ?? 0,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">
            Analitik Kesiapan, Pacing &amp; Radar Kompetensi
          </h1>
          <p className="text-xs text-[var(--text-tertiary)] mt-1">
            Grafik monokrom presisi untuk memantau tren skor dan kecepatan menjawab per topik
          </p>
        </div>

        <div className="apple-segmented-track">
          {(["7D", "30D"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setWindowRange(r)}
              className={cn(
                "apple-segmented-btn",
                windowRange === r && "apple-segmented-btn-active",
              )}
            >
              {r === "7D" ? "7 Hari" : "30 Hari"}
            </button>
          ))}
        </div>
      </div>

      {/* Top Charts Bento */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 apple-card p-5">
          <h2 className="text-sm font-bold text-[var(--text-primary)] mb-3">
            Lintasan Skor Sesi ({trajectory.length} Sesi)
          </h2>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trajectory.slice(-20)}>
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
                  contentStyle={{
                    backgroundColor: "var(--bg-elevated)",
                    border: "1px solid var(--glass-border)",
                    borderRadius: "14px",
                    fontSize: "12px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="var(--chart-line)"
                  strokeWidth={2.2}
                  dot={{ r: 3, fill: "var(--chart-line)" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 apple-card p-5">
          <h2 className="text-sm font-bold text-[var(--text-primary)] mb-3">
            Radar 5 Pilar Kompetensi
          </h2>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="var(--glass-border)" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fontSize: 10, fill: "var(--text-secondary)" }}
                />
                <Radar
                  dataKey="score"
                  stroke="var(--chart-line)"
                  fill="var(--chart-line)"
                  fillOpacity={0.22}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Activity Volume Chart */}
      <div className="apple-card p-5">
        <h2 className="text-sm font-bold text-[var(--text-primary)] mb-3">
          Volume Soal Dikerjakan ({windowRange})
        </h2>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={buckets}>
              <XAxis
                dataKey="label"
                tick={{ fontSize: 10, fill: "var(--text-tertiary)" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--bg-elevated)",
                  border: "1px solid var(--glass-border)",
                  borderRadius: "14px",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="questions" fill="var(--chart-bar-high)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Pacing Quadrants & Topic Table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="apple-card p-5 space-y-3">
          <h2 className="text-sm font-bold text-[var(--text-primary)]">
            Kuadran Kecepatan &amp; Akurasi
          </h2>
          {pacing.length === 0 ? (
            <p className="text-xs text-[var(--text-tertiary)]">
              Kerjakan minimal satu latihan untuk memetakan pacing per topik.
            </p>
          ) : (
            <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
              {pacing.map((pt) => (
                <div
                  key={pt.key}
                  className="apple-sub-box p-3 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-bold text-[var(--text-primary)]">{pt.type}</div>
                    <div className="text-[11px] text-[var(--text-tertiary)]">
                      {pt.seconds} dtk/soal · {pt.quadrant}
                    </div>
                  </div>
                  <div className="font-bold amount text-[var(--text-primary)]">
                    {isPrivacyMode ? "••" : `${pt.accuracy}%`}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="apple-card p-5 space-y-3">
          <h2 className="text-sm font-bold text-[var(--text-primary)]">
            Rekapitulasi Per Topik ({trends.length})
          </h2>
          {trends.length === 0 ? (
            <p className="text-xs text-[var(--text-tertiary)]">
              Belum ada rekap topik. Selesaikan minimal satu latihan untuk melihat tren per topik.
            </p>
          ) : (
            <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
              {trends.map((t) => {
                const prevAcc = t.previous ? Math.round(t.previous.accuracy) : null;
                const recentAcc = Math.round(t.recent.accuracy);
                const delta = prevAcc !== null ? recentAcc - prevAcc : null;
                return (
                  <div
                    key={t.key}
                    className="apple-sub-box p-3 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-bold text-[var(--text-primary)]">{t.type}</div>
                      <div className="text-[11px] text-[var(--text-tertiary)]">
                        {prevAcc !== null
                          ? `${t.sessions} sesi · sebelumnya ${prevAcc}%`
                          : `${t.sessions} sesi · sesi perdana`}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold amount text-[var(--text-primary)]">
                        {isPrivacyMode ? "••" : `${recentAcc}%`}
                      </div>
                      <div className="text-[10px] text-[var(--text-tertiary)]">
                        {delta !== null ? (delta >= 0 ? `+${delta}%` : `${delta}%`) : "Baru"}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Interactive CPNS 2026 40% SKD + 60% SKB Score Simulator */}
      <div className="apple-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-[var(--text-primary)] flex items-center gap-2">
              <Calculator className="w-4 h-4" />
              <span>Simulator Nilai Akhir CPNS 2026 · 40% SKD + 60% SKB</span>
            </h2>
            <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">
              Simulasikan ambang batas formasi, bobot CAT BKN, dan nilai integrasi akhir secara langsung
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="apple-segmented-track">
              {(
                [
                  { id: "umum" as CpnsQuotaTrack, label: "Umum" },
                  { id: "cumlaude_diaspora" as CpnsQuotaTrack, label: "Cumlaude" },
                  { id: "disabilitas_papua" as CpnsQuotaTrack, label: "Disabilitas/Papua" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCpnsQuotaTrack(item.id)}
                  className={cn(
                    "apple-segmented-btn",
                    cpnsQuotaTrack === item.id && "apple-segmented-btn-active",
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="apple-segmented-track">
              {(
                [
                  { id: "pusat" as CpnsAgencyType, label: "Pusat" },
                  { id: "daerah" as CpnsAgencyType, label: "Daerah" },
                ] as const
              ).map((ag) => (
                <button
                  key={ag.id}
                  type="button"
                  onClick={() => setAgencyType(ag.id)}
                  className={cn(
                    "apple-segmented-btn",
                    agencyType === ag.id && "apple-segmented-btn-active",
                  )}
                >
                  {ag.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: "TWK (0-150)", value: simTwk, max: 150, step: 5, set: setSimTwk },
              { label: "TIU (0-175)", value: simTiu, max: 175, step: 5, set: setSimTiu },
              { label: "TKP (0-225)", value: simTkp, max: 225, step: 1, set: setSimTkp },
              {
                label: "SKB CAT Benar (0-100 soal)",
                value: simSkbCorrect,
                max: 100,
                step: 1,
                set: setSimSkbCorrect,
              },
              {
                label: `Bobot SKB Tambahan (0-${agencyType === "daerah" ? 40 : 50}%)`,
                value: simAddWeight,
                max: agencyType === "daerah" ? 40 : 50,
                step: 5,
                set: setSimAddWeight,
              },
              {
                label: "Skor SKB Tambahan (0-100)",
                value: simAddScore,
                max: 100,
                step: 1,
                set: setSimAddScore,
              },
            ].map((field) => (
              <div key={field.label} className="apple-sub-box p-3 space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[var(--text-secondary)]">{field.label}</span>
                  <span className="font-bold amount text-[var(--text-primary)]">{field.value}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={field.max}
                  step={field.step}
                  value={Math.min(field.value, field.max)}
                  onChange={(e) => field.set(Number(e.target.value))}
                  className="w-full accent-[var(--accent)] cursor-pointer"
                />
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="apple-sub-box p-3.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Total SKD
                </div>
                <div className="text-xl font-bold amount text-[var(--text-primary)] mt-1">
                  {cpnsSimResult.skd.totalSkd}
                  <span className="text-xs font-normal text-[var(--text-tertiary)]"> / 550</span>
                </div>
                <div className="text-[10px] font-semibold mt-1 inline-flex items-center gap-1 text-[var(--text-secondary)]">
                  {cpnsSimResult.skd.passedPg ? (
                    <ShieldCheck className="w-3 h-3 text-emerald-500" />
                  ) : (
                    <ShieldAlert className="w-3 h-3 text-amber-400" />
                  )}
                  <span>{cpnsSimResult.skd.passedPg ? "Lulus Ambang PG" : "Belum PG"}</span>
                </div>
              </div>

              <div className="apple-sub-box p-3.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Nilai Akhir Integrasi
                </div>
                <div className="text-2xl font-bold amount text-[var(--text-primary)] mt-1">
                  {cpnsSimResult.finalScore100.toFixed(2)}
                </div>
                <div className="text-[10px] text-[var(--text-tertiary)] mt-1">
                  SKD {cpnsSimResult.skd.weightedSkd40.toFixed(2)} + SKB{" "}
                  {cpnsSimResult.weightedSkb60.toFixed(2)}
                </div>
              </div>
            </div>

            <div className="apple-sub-box p-3 text-[11px] text-[var(--text-secondary)] leading-relaxed space-y-1">
              <p>{cpnsSimResult.skd.reason}</p>
              {cpnsSimResult.warnings.map((w, idx) => (
                <p key={idx} className="text-amber-500 font-medium">
                  • {w}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Riwayat Sesi Terakhir */}
      <div className="apple-card p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-[var(--text-primary)] flex items-center gap-2">
            <History className="w-4 h-4" />
            <span>Riwayat Sesi Terakhir ({attempts.length})</span>
          </h2>
          <span className="text-[11px] text-[var(--text-tertiary)]">
            Sinkron otomatis lintas iOS &amp; Web
          </span>
        </div>

        {attempts.length === 0 ? (
          <p className="text-xs text-[var(--text-tertiary)]">
            Belum ada sesi tersimpan. Mulai latihan atau simulasi untuk merekam riwayat skor Anda.
          </p>
        ) : (
          <div className="space-y-2 max-h-[300px] slab-scroll pr-1">
            {attempts.slice(0, 12).map((att) => (
              <div
                key={att.id}
                className="apple-sub-box p-3 flex flex-wrap items-center justify-between gap-3 text-xs"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[var(--text-primary)] truncate">
                      {att.subject_category}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-black/[0.06] dark:bg-white/[0.08] text-[10px] font-semibold text-[var(--text-secondary)] shrink-0">
                      {att.attempt_type === "assessment" ? "Simulasi" : "Latihan"}
                    </span>
                  </div>
                  <div className="text-[11px] text-[var(--text-tertiary)] mt-0.5">
                    {formatRelativeTime(att.created_at)} · {att.correct_answers_count}/
                    {att.total_questions} benar ·{" "}
                    {formatDurationSeconds(att.time_taken_seconds || 0)}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-sm font-bold amount text-[var(--text-primary)]">
                    {isPrivacyMode ? "••" : `${Math.round(att.score)}%`}
                  </span>
                  {att.attempt_type === "exercise" && (
                    <button
                      type="button"
                      onClick={() =>
                        startQuizSession({
                          category: att.subject_category,
                          title: att.subject_category,
                          totalQuestions: Math.max(5, Math.min(25, att.total_questions || 15)),
                          timeLimit: 15,
                          source: "exercise",
                        })
                      }
                      className="inner-pseudo-glass px-3 py-1 rounded-full text-[11px] font-semibold text-[var(--text-primary)] inline-flex items-center gap-1"
                    >
                      <Play className="w-3 h-3" />
                      <span>Latih Lagi</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
