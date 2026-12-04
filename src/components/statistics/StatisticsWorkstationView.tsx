import React, { useMemo, useState } from "react";
import { Calculator, ChevronDown, ChevronUp, History, Play } from "lucide-react";
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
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
import { Cpns2026ScoreSimulator } from "../roadmap/Cpns2026ScoreSimulator";
import { cn, formatDurationSeconds, formatRelativeTime } from "../../lib/utils";

const PACING_QUADRANT_LABEL = {
  ready: "Siap",
  slow_accurate: "Akurat · Perlu Cepat",
  fast_error: "Cepat · Perlu Teliti",
  priority: "Prioritas Latih",
} as const;

export const StatisticsWorkstationView: React.FC = () => {
  const { profile } = useAuth();
  const { isPrivacyMode } = useTheme();
  const { attempts, trends, radar, trajectory, startQuizSession } = useKarirfyData();
  const [windowRange, setWindowRange] = useState<"7D" | "30D" | "6M">("7D");
  const isCpnsTrack =
    profile.careerGoal === "CPNS" || profile.careerGoal === "Kedinasan";
  const [showCpnsSim, setShowCpnsSim] = useState<boolean>(isCpnsTrack);

  const todayISO = toLocalISO(new Date());
  const buckets = useMemo(
    () =>
      buildActivityBuckets(
        attempts,
        windowRange === "7D" ? "daily" : windowRange === "30D" ? "weekly" : "monthly",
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

  const rangeTitle =
    windowRange === "7D" ? "7 Hari Terakhir" : windowRange === "30D" ? "30 Hari (4 Pekan)" : "6 Bulan";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">
            Analitik Kesiapan, Pacing &amp; Radar Kompetensi
          </h1>
          <p className="text-xs text-[var(--text-tertiary)] mt-1">
            Pantau perkembangan skor dan kecepatan menjawab per topik.
          </p>
        </div>

        <div className="apple-segmented-track">
          {(["7D", "30D", "6M"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setWindowRange(r)}
              className={cn(
                "apple-segmented-btn",
                windowRange === r && "apple-segmented-btn-active",
              )}
            >
              {r === "7D" ? "7 Hari" : r === "30D" ? "30 Hari" : "6 Bulan"}
            </button>
          ))}
        </div>
      </div>

      {/* 3-Color Jewel Glass Summary Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        <div className="c-emerald p-4 space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-white/75">
            Rata-rata &amp; Volume Sesi
          </div>
          <div className="text-2xl font-bold amount text-white">
            {isPrivacyMode
              ? "•••"
              : attempts.length > 0
                ? `${Math.round(attempts.reduce((s, a) => s + (Number(a.score) || 0), 0) / attempts.length)}%`
                : "-"}
          </div>
          <div className="text-xs text-white/80">{attempts.length} total sesi tersimpan</div>
        </div>
        <div className="c-plum p-4 space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-white/75">
            Pilar Kompetensi Terkuat
          </div>
          {(() => {
            const bestAxis = [...radar.axes]
              .filter((ax) => ax.accuracy !== null)
              .sort((a, b) => (b.accuracy ?? 0) - (a.accuracy ?? 0))[0];
            return (
              <>
                <div className="text-lg font-bold text-white truncate">
                  {bestAxis ? bestAxis.label : "Belum diuji"}
                </div>
                <div className="text-xs text-white/80">
                  {bestAxis ? `Akurasi ${isPrivacyMode ? "••" : `${bestAxis.accuracy}%`}` : "Kerjakan latihan untuk memetakan radar"}
                </div>
              </>
            );
          })()}
        </div>
        <div className="c-amber p-4 space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-white/75">
            Prioritas Pacing
          </div>
          {(() => {
            const priorityCount = pacing.filter((p) => p.quadrant !== "ready").length;
            return (
              <>
                <div className="text-2xl font-bold amount text-white">
                  {priorityCount > 0 ? `${priorityCount} Topik` : "Stabil"}
                </div>
                <div className="text-xs text-white/80">
                  {priorityCount > 0 ? "Perlu peningkatan kecepatan atau akurasi" : "Semua topik memenuhi target pacing"}
                </div>
              </>
            );
          })()}
        </div>
      </div>

      {/* Top Charts Bento */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-7 apple-card p-5 min-w-0 flex flex-col">
          <h2 className="text-sm font-bold text-[var(--text-primary)] mb-3">
            Lintasan Skor Sesi ({trajectory.length} Sesi)
          </h2>
          <div className="h-[240px] w-full min-w-0">
            {trajectory.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={220}>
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
                    formatter={(val: unknown) => [`${val}%`, "Skor"]}
                    labelFormatter={(_label, payload) => {
                      const pt = payload?.[0]?.payload as { title?: string; dateLabel?: string } | undefined;
                      return pt?.title ? `${pt.title} (${pt.dateLabel})` : String(_label);
                    }}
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
                  <Line
                    type="monotone"
                    dataKey="score"
                    name="Skor"
                    stroke="var(--chart-line)"
                    strokeWidth={2.2}
                    dot={{ r: 3, fill: "var(--chart-line)" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full apple-sub-box flex items-center justify-center p-4 text-center text-xs text-[var(--text-tertiary)]">
                Belum ada sesi tercatat. Selesaikan latihan atau simulasi pertama untuk memetakan lintasan skor.
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 apple-card p-5 min-w-0 flex flex-col">
          <h2 className="text-sm font-bold text-[var(--text-primary)] mb-3">
            Radar 6 Pilar Kompetensi
          </h2>
          <div className="h-[240px] w-full min-w-0">
            {radar.testedCount > 0 ? (
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={220}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="var(--glass-border)" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fontSize: 10, fill: "var(--text-secondary)" }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    tick={{ fontSize: 9, fill: "var(--text-tertiary)" }}
                  />
                  <Tooltip
                    formatter={(val: unknown) => [`${val}%`, "Akurasi"]}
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
                  <Radar
                    dataKey="score"
                    name="Akurasi"
                    stroke="var(--chart-line)"
                    fill="var(--chart-line)"
                    fillOpacity={0.22}
                  />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full apple-sub-box flex items-center justify-center p-4 text-center text-xs text-[var(--text-tertiary)]">
                Radar 6 pilar terisi otomatis setelah Anda menyelesaikan latihan pada salah satu domain kompetensi.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Activity Volume Chart */}
      <div className="apple-card p-5 min-w-0">
        <h2 className="text-sm font-bold text-[var(--text-primary)] mb-3">
          Volume Soal Dikerjakan ({rangeTitle})
        </h2>
        <div className="h-[200px] w-full min-w-0">
          {attempts.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={180}>
              <BarChart data={buckets}>
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 10, fill: "var(--text-tertiary)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fontSize: 10, fill: "var(--text-tertiary)" }}
                  axisLine={false}
                  tickLine={false}
                  width={28}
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
                <Bar dataKey="questions" name="Soal" fill="var(--chart-bar-high)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full apple-sub-box flex items-center justify-center p-4 text-center text-xs text-[var(--text-tertiary)]">
              Belum ada aktivitas soal pada periode ini.
            </div>
          )}
        </div>
      </div>

      {/* Pacing Quadrants & Topic Table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        <div className="apple-card p-5 space-y-3 flex flex-col">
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
                      {pt.seconds} dtk/soal · {PACING_QUADRANT_LABEL[pt.quadrant]}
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

        <div className="apple-card p-5 space-y-3 flex flex-col">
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

      {/* Unified CPNS 2026 40% SKD + 60% SKB Score Simulator (auto-expanded for CPNS/Kedinasan, collapsible for other tracks) */}
      <div className="space-y-3">
        {!isCpnsTrack && (
          <button
            type="button"
            onClick={() => setShowCpnsSim((prev) => !prev)}
            className="w-full apple-card p-4 flex items-center justify-between gap-3 text-left"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-primary)]">
              <Calculator className="w-4 h-4" />
              <span>Simulator Nilai Akhir CPNS 2026 (40% SKD + 60% SKB)</span>
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--text-tertiary)]">
              <span>{showCpnsSim ? "Sembunyikan" : "Buka Simulator"}</span>
              {showCpnsSim ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>
        )}
        {(isCpnsTrack || showCpnsSim) && <Cpns2026ScoreSimulator compactHeading />}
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
