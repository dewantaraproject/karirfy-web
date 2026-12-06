import React, { useState } from "react";
import { Award, Play, TrendingUp } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { SkdTryoutTrendPoint, SkdTryoutTrendSummary, TrajectoryPoint } from "../../lib/statsAnalytics";
import { cn } from "../../lib/utils";

export interface SkdScoreTrendCardProps {
  skdTrend: SkdTryoutTrendSummary;
  trajectory: TrajectoryPoint[];
  careerGoal: string;
  isPrivacyMode?: boolean;
  compact?: boolean;
  onOpenDetail?: () => void;
  onStartSkdTryout: () => void;
  onStartExercise: () => void;
}

export const SkdScoreTrendCard: React.FC<SkdScoreTrendCardProps> = ({
  skdTrend,
  trajectory,
  careerGoal,
  isPrivacyMode = false,
  compact = false,
  onOpenDetail,
  onStartSkdTryout,
  onStartExercise,
}) => {
  const defaultSkd = /cpns|kedinasan/i.test(careerGoal || "");
  const [modeTab, setModeTab] = useState<"skd" | "all">(() => (defaultSkd ? "skd" : "all"));
  const [skdMetric, setSkdMetric] = useState<"total" | "subtests">("total");

  const { points, thresholds, latest, bestTotal, deltaTotal, passCount, passRate } = skdTrend;
  const masked = isPrivacyMode;
  const chartHeightClass = compact ? "h-[205px]" : "h-[245px]";
  const chartMinHeight = compact ? 185 : 220;

  return (
    <div className="apple-card p-5 min-w-0 flex flex-col h-full">
      <div className="flex flex-wrap items-start justify-between gap-2.5 mb-3">
        <div className="min-w-0">
          <h2 className="text-sm font-bold text-[var(--text-primary)] flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-[var(--text-tertiary)] shrink-0" aria-hidden="true" />
            <span>
              {modeTab === "skd" ? "Tren Skor Tryout SKD CPNS" : "Tren Skor Semua Sesi"}
            </span>
          </h2>
          <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">
            {modeTab === "skd"
              ? thresholds.total > 0
                ? `Skala resmi 550 · Passing Grade ${thresholds.total}`
                : "Skala resmi 550 · TWK + TIU + TKP"
              : "Perkembangan akurasi lintas simulasi dan latihan (%)"}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div
            role="tablist"
            aria-label="Mode grafik tren skor"
            className="inline-flex items-center rounded-full p-0.5 apple-sub-box border border-[var(--glass-border)]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={modeTab === "skd"}
              onClick={() => setModeTab("skd")}
              className={cn(
                "px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap",
                modeTab === "skd"
                  ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
              )}
            >
              Tryout SKD (550)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={modeTab === "all"}
              onClick={() => setModeTab("all")}
              className={cn(
                "px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap",
                modeTab === "all"
                  ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
              )}
            >
              Semua Sesi (%)
            </button>
          </div>

          {onOpenDetail && (
            <button
              type="button"
              onClick={onOpenDetail}
              className="inner-pseudo-glass px-3 py-1 rounded-full text-[11px] font-semibold text-[var(--text-secondary)] cursor-pointer"
            >
              Detail →
            </button>
          )}
        </div>
      </div>

      {modeTab === "skd" ? (
        points.length > 0 && latest ? (
          <div className="space-y-3 flex-1 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 flex-1 min-w-[260px]">
                <div className="apple-sub-box px-2.5 py-2 rounded-xl">
                  <span className="text-[10px] text-[var(--text-tertiary)] block">Terbaru</span>
                  <div className="flex items-baseline gap-1.5 mt-0.5">
                    <strong className="text-xs sm:text-sm font-bold amount text-[var(--text-primary)]">
                      {masked ? "••" : `${latest.total}/550`}
                    </strong>
                    {deltaTotal !== null && !masked && (
                      <span
                        className={cn(
                          "text-[10px] font-bold amount",
                          deltaTotal > 0
                            ? "text-emerald-600 dark:text-emerald-400"
                            : deltaTotal < 0
                              ? "text-red-500 dark:text-red-400"
                              : "text-[var(--text-tertiary)]",
                        )}
                      >
                        {deltaTotal > 0 ? `+${deltaTotal}` : `${deltaTotal}`}
                      </span>
                    )}
                  </div>
                </div>

                <div className="apple-sub-box px-2.5 py-2 rounded-xl">
                  <span className="text-[10px] text-[var(--text-tertiary)] block">Tertinggi</span>
                  <strong className="text-xs sm:text-sm font-bold amount text-[var(--text-primary)] block mt-0.5">
                    {masked ? "••" : bestTotal !== null ? `${bestTotal}/550` : "-"}
                  </strong>
                </div>

                <div className="apple-sub-box px-2.5 py-2 rounded-xl">
                  <span className="text-[10px] text-[var(--text-tertiary)] block">Lulus PG</span>
                  <strong className="text-xs sm:text-sm font-bold amount text-[var(--text-primary)] block mt-0.5">
                    {masked ? "••" : `${passCount}/${points.length} (${passRate}%)`}
                  </strong>
                </div>

                <div className="apple-sub-box px-2.5 py-2 rounded-xl">
                  <span className="text-[10px] text-[var(--text-tertiary)] block">
                    Subtes Terakhir
                  </span>
                  <div className="flex flex-wrap items-center gap-1 mt-0.5 text-[10.5px] font-bold amount">
                    <span
                      className={cn(
                        latest.twkPassed
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-amber-600 dark:text-amber-400",
                      )}
                    >
                      {masked ? "TWK ••" : `TWK ${latest.twk}`}
                    </span>
                    <span className="text-[var(--text-tertiary)]">·</span>
                    <span
                      className={cn(
                        latest.tiuPassed
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-amber-600 dark:text-amber-400",
                      )}
                    >
                      {masked ? "TIU ••" : `TIU ${latest.tiu}`}
                    </span>
                    <span className="text-[var(--text-tertiary)]">·</span>
                    <span
                      className={cn(
                        latest.tkpPassed
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-amber-600 dark:text-amber-400",
                      )}
                    >
                      {masked ? "TKP ••" : `TKP ${latest.tkp}`}
                    </span>
                  </div>
                </div>
              </div>

              <div
                role="group"
                aria-label="Metrik grafik SKD"
                className="inline-flex items-center gap-1 rounded-full p-0.5 apple-sub-box border border-[var(--glass-border)] shrink-0"
              >
                <button
                  type="button"
                  onClick={() => setSkdMetric("total")}
                  aria-pressed={skdMetric === "total"}
                  className={cn(
                    "px-2.5 py-1 rounded-full text-[10.5px] font-bold cursor-pointer transition-colors",
                    skdMetric === "total"
                      ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "text-[var(--text-secondary)]",
                  )}
                >
                  Total (550)
                </button>
                <button
                  type="button"
                  onClick={() => setSkdMetric("subtests")}
                  aria-pressed={skdMetric === "subtests"}
                  className={cn(
                    "px-2.5 py-1 rounded-full text-[10.5px] font-bold cursor-pointer transition-colors",
                    skdMetric === "subtests"
                      ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "text-[var(--text-secondary)]",
                  )}
                >
                  Subtes (TWK/TIU/TKP)
                </button>
              </div>
            </div>

            <div className={cn(chartHeightClass, "w-full min-w-0 flex-1")}>
              {skdMetric === "total" ? (
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={chartMinHeight}>
                  <AreaChart data={points} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="skdTotalAreaFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--chart-area-stroke)" stopOpacity={0.28} />
                        <stop offset="95%" stopColor="var(--chart-area-stroke)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--glass-border)" opacity={0.45} />
                    <XAxis
                      dataKey="label"
                      tick={{ fontSize: 10, fill: "var(--text-tertiary)" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[0, 550]}
                      ticks={[0, 150, 311, 450, 550]}
                      tick={{ fontSize: 10, fill: "var(--text-tertiary)" }}
                      axisLine={false}
                      tickLine={false}
                      width={34}
                    />
                    {thresholds.total > 0 && (
                      <ReferenceLine
                        y={thresholds.total}
                        stroke="#10b981"
                        strokeDasharray="4 4"
                        label={{
                          value: `PG ${thresholds.total}`,
                          position: "insideTopRight",
                          fill: "#10b981",
                          fontSize: 10,
                          fontWeight: 700,
                        }}
                      />
                    )}
                    <Tooltip
                      labelFormatter={(_label, payload) => {
                        const pt = payload?.[0]?.payload as SkdTryoutTrendPoint | undefined;
                        if (!pt) return String(_label);
                        const pgBadge = pt.passed ? "Lulus PG" : "Belum PG";
                        return `${pt.title} (${pt.dateLabel}) · ${pgBadge}`;
                      }}
                      formatter={(_val, _name, item) => {
                        const pt = item?.payload as SkdTryoutTrendPoint | undefined;
                        if (!pt || masked) return ["••", "Skor SKD"];
                        return [
                          `${pt.total}/550 (TWK ${pt.twk} · TIU ${pt.tiu} · TKP ${pt.tkp})`,
                          "Total SKD",
                        ];
                      }}
                      contentStyle={{
                        backgroundColor: "var(--bg-elevated)",
                        border: "1px solid var(--glass-border)",
                        borderRadius: "14px",
                        fontSize: "12px",
                        color: "var(--text-primary)",
                      }}
                      itemStyle={{ color: "var(--text-primary)" }}
                      labelStyle={{ color: "var(--text-secondary)", fontWeight: 700 }}
                    />
                    <Area
                      type="monotone"
                      dataKey="total"
                      name="Total SKD"
                      stroke="var(--chart-area-stroke)"
                      strokeWidth={2.2}
                      fillOpacity={1}
                      fill="url(#skdTotalAreaFill)"
                      dot={{ r: 3.5, fill: "var(--chart-area-stroke)" }}
                      activeDot={{ r: 5 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={chartMinHeight}>
                  <LineChart data={points} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--glass-border)" opacity={0.45} />
                    <XAxis
                      dataKey="label"
                      tick={{ fontSize: 10, fill: "var(--text-tertiary)" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[0, 230]}
                      ticks={[0, 65, 80, 166, 225]}
                      tick={{ fontSize: 10, fill: "var(--text-tertiary)" }}
                      axisLine={false}
                      tickLine={false}
                      width={34}
                    />
                    {thresholds.twk > 0 && (
                      <ReferenceLine y={thresholds.twk} stroke="#60a5fa" strokeDasharray="3 3" opacity={0.75} />
                    )}
                    {thresholds.tiu > 0 && (
                      <ReferenceLine y={thresholds.tiu} stroke="#a78bfa" strokeDasharray="3 3" opacity={0.75} />
                    )}
                    {thresholds.tkp > 0 && (
                      <ReferenceLine y={thresholds.tkp} stroke="#34d399" strokeDasharray="3 3" opacity={0.75} />
                    )}
                    <Tooltip
                      labelFormatter={(_label, payload) => {
                        const pt = payload?.[0]?.payload as SkdTryoutTrendPoint | undefined;
                        return pt ? `${pt.title} (${pt.dateLabel})` : String(_label);
                      }}
                      formatter={(val: unknown, name: unknown) => [
                        masked ? "••" : `${val}`,
                        String(name ?? ""),
                      ]}
                      contentStyle={{
                        backgroundColor: "var(--bg-elevated)",
                        border: "1px solid var(--glass-border)",
                        borderRadius: "14px",
                        fontSize: "12px",
                        color: "var(--text-primary)",
                      }}
                      itemStyle={{ color: "var(--text-primary)" }}
                      labelStyle={{ color: "var(--text-secondary)", fontWeight: 700 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="twk"
                      name="TWK (maks 150)"
                      stroke="#60a5fa"
                      strokeWidth={2}
                      dot={{ r: 3, fill: "#60a5fa" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="tiu"
                      name="TIU (maks 175)"
                      stroke="#a78bfa"
                      strokeWidth={2}
                      dot={{ r: 3, fill: "#a78bfa" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="tkp"
                      name="TKP (maks 225)"
                      stroke="#34d399"
                      strokeWidth={2}
                      dot={{ r: 3, fill: "#34d399" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        ) : (
          <div className="h-[195px] flex flex-col items-center justify-center text-center apple-sub-box p-4 rounded-2xl space-y-2.5 flex-1">
            <Award className="w-6 h-6 text-[var(--text-tertiary)]" aria-hidden="true" />
            <div className="space-y-1 max-w-md">
              <p className="text-xs font-bold text-[var(--text-primary)]">
                Belum ada riwayat Tryout SKD CPNS
              </p>
              <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                Selesaikan 1 paket Tryout SKD (110 soal) untuk memantau tren skor TWK, TIU, TKP (skala 550) terhadap ambang batas Passing Grade BKN ({thresholds.twk}/{thresholds.tiu}/{thresholds.tkp}).
              </p>
            </div>
            <button
              type="button"
              onClick={onStartSkdTryout}
              className="px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3 h-3" />
              <span>Mulai Tryout SKD Paket 1</span>
            </button>
          </div>
        )
      ) : (
        <div className={cn(chartHeightClass, "w-full min-w-0 flex-1")}>
          {trajectory.length > 0 ? (
            compact ? (
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={chartMinHeight}>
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
                    formatter={(val: unknown) => [masked ? "••" : `${val}%`, "Skor"]}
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
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={chartMinHeight}>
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
                    formatter={(val: unknown) => [masked ? "••" : `${val}%`, "Skor"]}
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
            )
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center apple-sub-box p-4 rounded-2xl">
              <p className="text-xs font-semibold text-[var(--text-secondary)]">
                Belum ada riwayat sesi di akun ini
              </p>
              <button
                type="button"
                onClick={onStartExercise}
                className="mt-2 px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] font-bold cursor-pointer"
              >
                Mulai Latihan Pertama
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
