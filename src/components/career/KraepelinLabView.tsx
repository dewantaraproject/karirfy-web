import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  CheckCircle2,
  Clock,
  Flame,
  Gauge,
  Keyboard,
  Layers,
  Play,
  RotateCcw,
  ShieldCheck,
  Square,
  TrendingUp,
} from "lucide-react";
import { Bar, BarChart, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useAuth } from "../../contexts/AuthContext";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import {
  evaluateKraepelinSession,
  generateKraepelinColumns,
  KRAEPELIN_PRESETS,
  type KraepelinColumn,
  type KraepelinEvaluation,
  type KraepelinPresetKey,
} from "../../lib/kraepelinEngine";
import { cn } from "../../lib/utils";

const PRESET_META: Record<
  KraepelinPresetKey,
  {
    badge: string;
    variant: "c-navy" | "c-red" | "c-pearl" | "c-emerald" | "c-amber" | "c-plum";
    note: string;
    durationLabel: string;
  }
> = {
  sprint: {
    badge: "Gratis · Tanpa Kuota",
    variant: "c-emerald",
    note: "Ideal untuk pemanasan jari dan ritme hitung sebelum sesi ujian utama.",
    durationLabel: "3 menit",
  },
  standard: {
    badge: "Standar Rekrutmen",
    variant: "c-amber",
    note: "Mengukur kestabilan ritme (Janker) dan akurasi (Tianker) setara tes BUMN & perbankan.",
    durationLabel: "6 menit",
  },
  endurance: {
    badge: "Ketahanan Penuh",
    variant: "c-plum",
    note: "Simulasi tekanan penuh 16 lajur untuk menguji daya tahan konsentrasi (Hanker).",
    durationLabel: "12 menit",
  },
};

const FACTOR_GUIDE = [
  {
    code: "Panker",
    title: "Kecepatan Kerja",
    desc: "Rata-rata jumlah penjumlahan yang berhasil Anda selesaikan di setiap lajur.",
    icon: Gauge,
  },
  {
    code: "Tianker",
    title: "Ketelitian",
    desc: "Persentase jawaban satuan yang tepat dibanding total pasangan yang dikerjakan.",
    icon: ShieldCheck,
  },
  {
    code: "Janker",
    title: "Stabilitas Ritme",
    desc: "Seberapa konsisten tempo kerja Anda antar lajur tanpa lonjakan atau penurunan tajam.",
    icon: Activity,
  },
  {
    code: "Hanker",
    title: "Ketahanan Fokus",
    desc: "Arah kurva performa dari paruh awal ke paruh akhir saat beban kelelahan meningkat.",
    icon: TrendingUp,
  },
];

export const KraepelinLabView: React.FC = () => {
  const { userId } = useAuth();
  const { attempts, checkSessionAllowed, recordKraepelinAttempt } = useKarirfyData();
  const [presetKey, setPresetKey] = useState<KraepelinPresetKey>("sprint");
  const preset = KRAEPELIN_PRESETS[presetKey];
  const activeMeta = PRESET_META[presetKey];

  const [running, setRunning] = useState(false);
  const [columns, setColumns] = useState<KraepelinColumn[]>([]);
  const [colIndex, setColIndex] = useState(0);
  const [rowIndex, setRowIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [totalAnsweredLive, setTotalAnsweredLive] = useState(0);
  const [evaluation, setEvaluation] = useState<KraepelinEvaluation | null>(null);
  const [savedNotice, setSavedNotice] = useState<"none" | "cloud" | "local">("none");

  const runningRef = useRef(false);
  const columnsRef = useRef<KraepelinColumn[]>([]);
  const colIndexRef = useRef(0);
  const rowIndexRef = useRef(0);
  const answersRef = useRef<number[][]>([]);
  const completedRef = useRef(false);

  runningRef.current = running;
  columnsRef.current = columns;
  colIndexRef.current = colIndex;
  rowIndexRef.current = rowIndex;

  const kraepelinHistory = useMemo(() => {
    return attempts
      .filter((a) => (a.subject_category || "").toLowerCase().includes("kraepelin"))
      .slice(0, 5);
  }, [attempts]);

  const bestHistoryScore = useMemo(() => {
    if (kraepelinHistory.length === 0) return null;
    return Math.max(...kraepelinHistory.map((a) => Math.round(Number(a.score) || 0)));
  }, [kraepelinHistory]);

  const startSession = () => {
    const allowed = checkSessionAllowed({
      source: "assessment",
      title: `Ketahanan Fokus Kraepelin · ${preset.title}`,
      isDailySprint: presetKey === "sprint",
    });
    if (!allowed) return;

    const generated = generateKraepelinColumns(
      `web-${Date.now()}`,
      preset.columns,
      preset.digitsPerColumn,
    );
    const initialAnswers = generated.map(() => []);
    answersRef.current = initialAnswers;
    columnsRef.current = generated;
    colIndexRef.current = 0;
    rowIndexRef.current = 0;
    completedRef.current = false;
    setColumns(generated);
    setColIndex(0);
    setRowIndex(0);
    setTotalAnsweredLive(0);
    setSecondsLeft(preset.secondsPerColumn);
    setEvaluation(null);
    setSavedNotice("none");
    setRunning(true);
  };

  const stopAndResetSession = () => {
    completedRef.current = true;
    runningRef.current = false;
    setRunning(false);
    setColumns([]);
    setColIndex(0);
    setRowIndex(0);
    setTotalAnsweredLive(0);
    setSecondsLeft(0);
    setEvaluation(null);
    setSavedNotice("none");
  };

  const handleSelectPreset = (key: KraepelinPresetKey) => {
    if (running) return;
    setPresetKey(key);
    setEvaluation(null);
    setSavedNotice("none");
  };

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  useEffect(() => {
    if (!running || secondsLeft > 0) return;
    if (colIndex + 1 >= columns.length) {
      if (completedRef.current) return;
      completedRef.current = true;
      setRunning(false);
      const result = evaluateKraepelinSession(
        columns,
        answersRef.current,
        preset.secondsPerColumn,
      );
      setEvaluation(result);
      void recordKraepelinAttempt(
        result,
        preset.title,
        columns.length * preset.secondsPerColumn,
      ).then(() => setSavedNotice(userId ? "cloud" : "local"));
      return;
    }
    const nextCol = colIndex + 1;
    colIndexRef.current = nextCol;
    rowIndexRef.current = 0;
    setColIndex(nextCol);
    setRowIndex(0);
    setSecondsLeft(preset.secondsPerColumn);
  }, [
    running,
    secondsLeft,
    colIndex,
    columns,
    preset.secondsPerColumn,
    preset.title,
    recordKraepelinAttempt,
    userId,
  ]);

  const inputDigit = useCallback((digit: number) => {
    if (!runningRef.current) return;
    const cIdx = colIndexRef.current;
    const rIdx = rowIndexRef.current;
    const col = columnsRef.current[cIdx];
    if (!col || rIdx >= col.expectedSums.length) return;
    const colAnswers = answersRef.current[cIdx] ? [...answersRef.current[cIdx]] : [];
    colAnswers[rIdx] = digit;
    answersRef.current[cIdx] = colAnswers;
    const nextRow = rIdx + 1;
    rowIndexRef.current = nextRow;
    setRowIndex(nextRow);
    setTotalAnsweredLive((prev) => prev + 1);
  }, []);

  // Stable keydown listener using refs (ignores key-repeat, modifiers, inputs, and open dialogs)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!runningRef.current || e.repeat) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
      ) {
        return;
      }
      if (document.querySelector('[role="dialog"]')) return;
      if (e.key >= "0" && e.key <= "9") {
        e.preventDefault();
        inputDigit(Number(e.key));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [inputDigit]);

  const currentCol = columns[colIndex];
  const prevCol = colIndex > 0 ? columns[colIndex - 1] : null;
  const nextCol = colIndex + 1 < columns.length ? columns[colIndex + 1] : null;
  const columnCompleted = Boolean(currentCol && rowIndex >= currentCol.expectedSums.length);
  const timeProgressPct =
    preset.secondsPerColumn > 0
      ? Math.round((secondsLeft / preset.secondsPerColumn) * 100)
      : 0;

  return (
    <div className="space-y-5">
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">
            Lab Ketahanan Kraepelin / Pauli
          </h1>
          <p className="text-xs text-[var(--text-tertiary)] mt-1">
            Jumlahkan dua angka berurutan dan ketik digit terakhir (satuan) via keyboard 0-9 atau numpad.
          </p>
        </div>

        <div className="apple-segmented-track w-fit">
          {(Object.keys(KRAEPELIN_PRESETS) as KraepelinPresetKey[]).map((key) => (
            <button
              key={key}
              type="button"
              disabled={running}
              onClick={() => handleSelectPreset(key)}
              className={cn(
                "apple-segmented-btn",
                presetKey === key && "apple-segmented-btn-active",
              )}
            >
              {key === "sprint" ? "Sprint" : key === "standard" ? "Standar" : "Endurance"}
            </button>
          ))}
        </div>
      </div>

      {/* IDLE / READY WORKSPACE (Balanced 2-row Bento) */}
      {!running && !evaluation && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
            {/* Left 7 Cols: Active Preset Hero Card + 3 Preset Deck */}
            <div className="xl:col-span-7 flex flex-col gap-3.5">
              <section className={cn(activeMeta.variant, "p-6 space-y-5 flex-1 flex flex-col justify-between")}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-[10px] font-bold uppercase tracking-wider text-white">
                    <Flame className="w-3 h-3" />
                    <span>{activeMeta.badge}</span>
                  </span>
                  <h2 className="text-xl font-bold text-white leading-tight">{preset.title}</h2>
                  <p className="text-xs text-white/80 max-w-xl leading-relaxed">
                    {activeMeta.note}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={startSession}
                  className="px-5 py-2.5 rounded-full bg-white text-[#121212] hover:bg-white/90 text-xs font-bold inline-flex items-center gap-2 shadow-sm shrink-0 transition-opacity"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Mulai Uji Kecepatan</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { label: "Total Lajur", val: `${preset.columns} lajur` },
                  { label: "Durasi / Lajur", val: `${preset.secondsPerColumn} detik` },
                  { label: "Total Durasi", val: activeMeta.durationLabel },
                  { label: "Angka / Lajur", val: `${preset.digitsPerColumn} digit` },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-black/20 border border-white/15 px-3.5 py-2.5"
                  >
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-white/70">
                      {stat.label}
                    </div>
                    <div className="text-sm font-bold amount text-white mt-0.5">{stat.val}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* 3 Clickable Preset Mode Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {(Object.keys(KRAEPELIN_PRESETS) as KraepelinPresetKey[]).map((key) => {
                const item = KRAEPELIN_PRESETS[key];
                const meta = PRESET_META[key];
                const selected = presetKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleSelectPreset(key)}
                    className={cn(
                      meta.variant,
                      "p-4 text-left flex flex-col justify-between gap-2.5 transition-all",
                      selected && "ring-2 ring-white/85",
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-white/75">
                        <span>{meta.durationLabel}</span>
                        <span>{item.columns} lajur</span>
                      </div>
                      <div className="text-sm font-bold text-white mt-1">
                        {item.title}
                      </div>
                      <p className="text-[11px] text-white/80 mt-1 leading-relaxed">
                        {item.secondsPerColumn} detik/lajur · {item.digitsPerColumn} angka
                      </p>
                    </div>
                    <div className="text-[10px] font-semibold text-white/90">
                      {selected ? "Mode Terpilih" : "Klik untuk pilih"}
                    </div>
                  </button>
                );
              })}
            </div>
            </div>

            {/* Right 5 Cols: Visual Example Strip + Keyboard Guide + Personal History */}
            <div className="xl:col-span-5 flex flex-col gap-3.5">
            <section className="apple-card p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Simulasi Cara Pengerjaan
                </h3>
                <span className="apple-sub-box px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-[var(--text-secondary)] inline-flex items-center gap-1">
                  <Keyboard className="w-3 h-3" />
                  <span>Numpad 0-9</span>
                </span>
              </div>

              <div className="apple-sub-box p-4 flex items-center justify-between gap-4">
                <div className="flex flex-col items-center justify-center w-20 py-2 rounded-2xl bg-black/5 dark:bg-white/[0.06] border border-[var(--glass-border)]">
                  <span className="text-2xl font-bold amount text-[var(--text-primary)]">7</span>
                  <span className="text-[10px] font-bold text-[var(--text-tertiary)] my-0.5">+</span>
                  <span className="text-2xl font-bold amount text-[var(--text-primary)]">6</span>
                  <span className="text-xs font-semibold amount text-[var(--text-tertiary)] opacity-50 mt-1.5">
                    4
                  </span>
                </div>
                <div className="flex-1 space-y-1.5">
                  <div className="text-xs font-bold text-[var(--text-primary)]">
                    7 + 6 = 13 → ketik <span className="px-2 py-0.5 rounded-md bg-[var(--accent)] text-[var(--accent-ink)] amount">3</span>
                  </div>
                  <p className="text-[11px] text-[var(--text-tertiary)] leading-relaxed">
                    Ambil hanya angka satuan (digit terakhir). Begitu tombol ditekan, kursor langsung bergeser ke pasangan berikutnya (6 + 4 → ketik 0).
                  </p>
                </div>
              </div>

              <ul className="space-y-1.5 text-[11px] text-[var(--text-secondary)]">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                  <span>Perpindahan lajur otomatis saat timer per lajur habis.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                  <span>Gunakan baris angka keyboard laptop atau numpad eksternal untuk ritme tercepat.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                  <span>Fokus pada tempo stabil sejak lajur 1 agar skor Janker dan Hanker tetap tinggi.</span>
                </li>
              </ul>
            </section>

            <section className="apple-card p-5 space-y-3 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Riwayat Latihan Kraepelin
                </h3>
                {bestHistoryScore !== null && (
                  <span className="apple-sub-box px-2.5 py-0.5 rounded-full text-[10px] font-bold text-[var(--text-primary)]">
                    Terbaik {bestHistoryScore}%
                  </span>
                )}
              </div>

              {kraepelinHistory.length === 0 ? (
                <div className="apple-sub-box p-4 text-xs text-[var(--text-tertiary)] leading-relaxed">
                  Belum ada riwayat sesi Kraepelin. Mulai dari <strong>Sprint Pemanasan</strong> (3 menit, gratis tanpa kuota) untuk memetakan kecepatan dan ketelitian awal Anda.
                </div>
              ) : (
                <div className="space-y-2">
                  {kraepelinHistory.map((att) => (
                    <div
                      key={att.id}
                      className="apple-sub-box px-3.5 py-2.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[var(--text-primary)] truncate">
                          {att.subject_category.replace(/^Ketahanan Fokus Kraepelin\s*·\s*/i, "")}
                        </div>
                        <div className="text-[10px] text-[var(--text-tertiary)]">
                          {att.correct_answers_count}/{att.total_questions} benar ·{" "}
                          {new Date(att.created_at).toLocaleDateString("id-ID", {
                            day: "2-digit",
                            month: "short",
                          })}
                        </div>
                      </div>
                      <span className="text-sm font-bold amount text-[var(--text-primary)] shrink-0">
                        {Math.round(Number(att.score) || 0)}%
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>

        {/* Full-width Row 2: 4 Psychometric Factors */}
        <div className="apple-card p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              4 Indikator Psikometri yang Dinilai
            </h3>
            <span className="text-[11px] text-[var(--text-tertiary)]">Skala 0-100</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
            {FACTOR_GUIDE.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.code} className="apple-sub-box p-3.5 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-black/5 dark:bg-white/10 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[var(--text-primary)]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[var(--text-primary)]">
                      {f.code} · {f.title}
                    </div>
                    <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5 leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      )}

      {/* ACTIVE RUNNING COCKPIT */}
      {running && currentCol && (
        <div className="space-y-4">
          {/* Live Telemetry Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="apple-card p-3.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                <span>Lajur Aktif</span>
              </div>
              <div className="text-lg font-bold amount text-[var(--text-primary)] mt-1">
                {colIndex + 1} / {columns.length}
              </div>
            </div>

            <div className="apple-card p-3.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>Sisa Waktu Lajur</span>
              </div>
              <div className="flex items-center justify-between gap-2 mt-1">
                <span className="text-lg font-bold amount text-[var(--text-primary)]">
                  {secondsLeft} dtk
                </span>
                <div className="flex-1 h-1.5 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
                    style={{ width: `${timeProgressPct}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="apple-card p-3.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                Lajur Ini
              </div>
              <div className="text-lg font-bold amount text-[var(--text-primary)] mt-1">
                {rowIndex} / {currentCol.expectedSums.length}
              </div>
            </div>

            <div className="apple-card p-3.5 flex items-center justify-between gap-2">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Total Terjawab
                </div>
                <div className="text-lg font-bold amount text-[var(--text-primary)] mt-1">
                  {totalAnsweredLive}
                </div>
              </div>
              <button
                type="button"
                onClick={stopAndResetSession}
                className="inner-pseudo-glass px-3 py-1.5 rounded-full text-[11px] font-semibold text-red-600 dark:text-red-400 inline-flex items-center gap-1 shrink-0"
              >
                <Square className="w-3 h-3" />
                <span>Hentikan</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Multi-column Kraepelin Tape */}
            <div className="lg:col-span-7 apple-card p-6 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between text-xs text-[var(--text-tertiary)]">
                <span>Lembar Angka Kraepelin · {preset.title}</span>
                <span className="font-semibold text-[var(--text-secondary)]">
                  Keyboard 0-9 / Numpad Aktif
                </span>
              </div>

              {columnCompleted ? (
                <div className="apple-sub-box p-10 text-center space-y-2 my-auto">
                  <div className="text-base font-bold text-emerald-700 dark:text-emerald-400">
                    Lajur {colIndex + 1} Tuntas!
                  </div>
                  <p className="text-xs text-[var(--text-tertiary)]">
                    Menunggu perpindahan otomatis ke lajur berikutnya dalam {secondsLeft} detik...
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-3 items-center py-2">
                  {/* Previous Column (Dimmed Reference) */}
                  <div className="hidden sm:flex flex-col items-center gap-1.5 opacity-30 select-none">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      {prevCol ? `Lajur ${colIndex}` : "Awal"}
                    </span>
                    {prevCol ? (
                      [0, 1, 2, 3].map((offset) => (
                        <span key={offset} className="text-xl font-semibold amount text-[var(--text-secondary)]">
                          {prevCol.digits[Math.min(prevCol.digits.length - 1, offset)]}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-[var(--text-tertiary)]">-</span>
                    )}
                  </div>

                  {/* Active Column */}
                  <div className="col-span-3 sm:col-span-1 c-navy p-6 flex flex-col items-center justify-center gap-1.5 shadow-lg">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-white/70 mb-1">
                      Lajur {colIndex + 1} · Pasangan {rowIndex + 1}
                    </span>
                    <div className="text-5xl font-bold amount text-white leading-none">
                      {currentCol.digits[rowIndex]}
                    </div>
                    <div className="text-xs font-bold text-white/70 my-0.5">+</div>
                    <div className="text-5xl font-bold amount text-white leading-none">
                      {currentCol.digits[rowIndex + 1]}
                    </div>
                    <div className="flex flex-col items-center gap-1 pt-3 mt-2 border-t border-white/15 w-24 opacity-60">
                      {currentCol.digits[rowIndex + 2] !== undefined && (
                        <span className="text-xl font-semibold amount text-white">
                          {currentCol.digits[rowIndex + 2]}
                        </span>
                      )}
                      {currentCol.digits[rowIndex + 3] !== undefined && (
                        <span className="text-sm font-medium amount text-white/80">
                          {currentCol.digits[rowIndex + 3]}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Next Column Preview */}
                  <div className="hidden sm:flex flex-col items-center gap-1.5 opacity-35 select-none">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      {nextCol ? `Lajur ${colIndex + 2}` : "Akhir"}
                    </span>
                    {nextCol ? (
                      [0, 1, 2, 3].map((offset) => (
                        <span key={offset} className="text-xl font-semibold amount text-[var(--text-secondary)]">
                          {nextCol.digits[offset]}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-[var(--text-tertiary)]">Selesai</span>
                    )}
                  </div>
                </div>
              )}

              {/* Column Progress Dots */}
              <div className="flex items-center gap-1 pt-2 border-t border-[var(--glass-border)]">
                {columns.map((c, idx) => (
                  <div
                    key={c.index}
                    className={cn(
                      "h-1.5 flex-1 rounded-full transition-all",
                      idx < colIndex
                        ? "bg-emerald-500/80"
                        : idx === colIndex
                          ? "bg-[var(--accent)]"
                          : "bg-black/10 dark:bg-white/10",
                    )}
                  />
                ))}
              </div>
            </div>

            {/* Tactile Numpad */}
            <div className="lg:col-span-5 apple-card p-6 flex flex-col justify-between gap-3">
              <div className="text-xs font-bold text-[var(--text-tertiary)] uppercase tracking-wider">
                Papan Input Satuan (0-9)
              </div>
              <div className="grid grid-cols-3 gap-2.5 flex-1">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                  <button
                    key={num}
                    type="button"
                    disabled={columnCompleted}
                    onClick={() => inputDigit(num)}
                    className="touch-manipulation inner-pseudo-glass min-h-[58px] py-3.5 rounded-2xl text-xl font-bold amount text-[var(--text-primary)] disabled:opacity-40 active:scale-[0.98]"
                  >
                    {num}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={columnCompleted}
                  onClick={() => inputDigit(0)}
                  className="touch-manipulation col-span-3 inner-pseudo-glass min-h-[56px] py-3.5 rounded-2xl text-xl font-bold amount text-[var(--text-primary)] disabled:opacity-40 active:scale-[0.98]"
                >
                  0
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* EVALUATION RESULTS */}
      {evaluation && (
        <div className="space-y-4">
          <div className="c-navy p-5 lg:p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  <span>Hasil Profil Kraepelin · {preset.title}</span>
                </h2>
                {savedNotice !== "none" && (
                  <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-[10px] font-semibold text-white inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>
                      {savedNotice === "cloud"
                        ? "Tersimpan ke Riwayat & Cloud"
                        : "Tersimpan Lokal (Mode Tamu)"}
                    </span>
                  </span>
                )}
              </div>
              <p className="text-xs text-white/80">
                Total {evaluation.totalAnswered} penjumlahan dikerjakan · {evaluation.totalCorrect} benar ({evaluation.accuracyPct}%) · Rata-rata {evaluation.avgPerColumn} soal/lajur
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-[10px] uppercase tracking-wider text-white/70">Skor Komposit</div>
                <div className="text-2xl font-bold amount text-white">{evaluation.compositeScore}/100</div>
              </div>
              <button
                type="button"
                onClick={startSession}
                className="px-4 py-2 rounded-full bg-white text-[#121212] text-xs font-bold inline-flex items-center gap-1.5 hover:bg-white/90"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Ulangi</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { title: "Panker (Kecepatan)", val: evaluation.panker.rawText, sub: evaluation.panker.label, score: evaluation.panker.score },
              { title: "Tianker (Ketelitian)", val: evaluation.tianker.rawText, sub: evaluation.tianker.label, score: evaluation.tianker.score },
              { title: "Janker (Stabilitas)", val: evaluation.janker.rawText, sub: evaluation.janker.label, score: evaluation.janker.score },
              { title: "Hanker (Ketahanan)", val: evaluation.hanker.rawText, sub: evaluation.hanker.label, score: evaluation.hanker.score },
            ].map((item) => (
              <div key={item.title} className="apple-card p-4 space-y-2">
                <div className="text-[11px] text-[var(--text-tertiary)]">{item.title}</div>
                <div className="text-xl font-bold amount text-[var(--text-primary)]">
                  {item.val}
                </div>
                <div className="w-full h-1.5 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[var(--accent)]"
                    style={{ width: `${Math.min(100, Math.max(0, item.score))}%` }}
                  />
                </div>
                <div className="text-[11px] text-[var(--text-secondary)]">{item.sub}</div>
              </div>
            ))}
          </div>

          <div className="apple-card p-5 min-w-0">
            <div className="text-xs font-bold text-[var(--text-primary)] mb-3">
              Kurva Kecepatan &amp; Ketelitian per Lajur
            </div>
            <div className="h-[250px] w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={210}>
                <BarChart data={evaluation.columnStats}>
                  <XAxis
                    dataKey="columnIndex"
                    tickFormatter={(v) => `L${Number(v) + 1}`}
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
                    labelFormatter={(v) => `Lajur ${Number(v) + 1}`}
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
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                  <Bar
                    dataKey="answered"
                    name="Dijawab"
                    fill="var(--chart-bar-mid)"
                    radius={[6, 6, 0, 0]}
                    barSize={14}
                  />
                  <Bar
                    dataKey="correct"
                    name="Benar"
                    fill="var(--chart-bar-high)"
                    radius={[6, 6, 0, 0]}
                    barSize={14}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
