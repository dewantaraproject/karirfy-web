import React, { useCallback, useEffect, useRef, useState } from "react";
import { Activity, CheckCircle2, Play, RotateCcw, Square } from "lucide-react";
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

export const KraepelinLabView: React.FC = () => {
  const { userId } = useAuth();
  const { checkSessionAllowed, recordKraepelinAttempt } = useKarirfyData();
  const [presetKey, setPresetKey] = useState<KraepelinPresetKey>("sprint");
  const preset = KRAEPELIN_PRESETS[presetKey];

  const [running, setRunning] = useState(false);
  const [columns, setColumns] = useState<KraepelinColumn[]>([]);
  const [colIndex, setColIndex] = useState(0);
  const [rowIndex, setRowIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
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
  const columnCompleted = Boolean(currentCol && rowIndex >= currentCol.expectedSums.length);

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">
            Lab Ketahanan Kraepelin / Pauli
          </h1>
          <p className="text-xs text-[var(--text-tertiary)] mt-1">
            Jumlahkan dua angka berurutan dan ketik digit terakhir (satuan) via keyboard 0-9 atau numpad.
          </p>
        </div>

        <div className="apple-segmented-track">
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

      {!running && !evaluation && (
        <div className="apple-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="text-sm font-bold text-[var(--text-primary)]">{preset.title}</div>
            <div className="text-xs text-[var(--text-tertiary)] mt-1">{preset.subtitle}</div>
          </div>
          <button
            type="button"
            onClick={startSession}
            className="px-5 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-2"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Mulai Uji Kecepatan</span>
          </button>
        </div>
      )}

      {running && currentCol && (
        <div className="apple-card p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-tertiary)]">
              <span>
                Lajur {colIndex + 1} / {columns.length}
              </span>
              <div className="flex items-center gap-2">
                <span className="font-bold amount text-[var(--text-primary)]">
                  {secondsLeft} detik
                </span>
                <button
                  type="button"
                  onClick={stopAndResetSession}
                  className="inner-pseudo-glass px-2.5 py-1 rounded-full text-[11px] font-semibold text-red-600 dark:text-red-400 inline-flex items-center gap-1"
                >
                  <Square className="w-3 h-3" />
                  <span>Hentikan</span>
                </button>
              </div>
            </div>

            {columnCompleted ? (
              <div className="apple-sub-box p-6 text-center space-y-2">
                <div className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                  Lajur {colIndex + 1} Tuntas!
                </div>
                <p className="text-xs text-[var(--text-tertiary)]">
                  Menunggu perpindahan otomatis ke lajur berikutnya dalam {secondsLeft} detik...
                </p>
              </div>
            ) : (
              <div className="apple-sub-box p-5 flex flex-col items-center justify-center gap-2">
                {/* Active pair highlighted + upcoming 2 digits strip */}
                <div className="text-4xl font-bold amount text-[var(--text-primary)]">
                  {currentCol.digits[rowIndex]}
                </div>
                <div className="text-xs font-bold text-[var(--text-tertiary)]">+</div>
                <div className="text-4xl font-bold amount text-[var(--text-primary)]">
                  {currentCol.digits[rowIndex + 1]}
                </div>
                <div className="flex flex-col items-center gap-1 pt-2 border-t border-[var(--glass-border)] w-24 opacity-55">
                  {currentCol.digits[rowIndex + 2] !== undefined && (
                    <span className="text-lg font-semibold amount text-[var(--text-secondary)]">
                      {currentCol.digits[rowIndex + 2]}
                    </span>
                  )}
                  {currentCol.digits[rowIndex + 3] !== undefined && (
                    <span className="text-sm font-medium amount text-[var(--text-tertiary)]">
                      {currentCol.digits[rowIndex + 3]}
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-[var(--text-tertiary)] mt-1">
                  Pasangan ke-{rowIndex + 1} dari {currentCol.expectedSums.length}
                </div>
              </div>
            )}
          </div>

          <div className="md:col-span-6 space-y-3">
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                <button
                  key={num}
                  type="button"
                  disabled={columnCompleted}
                  onClick={() => inputDigit(num)}
                  className="touch-manipulation inner-pseudo-glass min-h-[52px] py-3.5 rounded-2xl text-lg font-bold amount text-[var(--text-primary)] disabled:opacity-40"
                >
                  {num}
                </button>
              ))}
              <button
                type="button"
                disabled={columnCompleted}
                onClick={() => inputDigit(0)}
                className="touch-manipulation col-span-3 inner-pseudo-glass min-h-[52px] py-3.5 rounded-2xl text-lg font-bold amount text-[var(--text-primary)] disabled:opacity-40"
              >
                0
              </button>
            </div>
          </div>
        </div>
      )}

      {evaluation && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
                <Activity className="w-4 h-4" />
                <span>Hasil Profil Kraepelin</span>
              </h2>
              {savedNotice !== "none" && (
                <span className="apple-sub-box px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>
                    {savedNotice === "cloud"
                      ? "Tersimpan ke Riwayat & Cloud"
                      : "Tersimpan Lokal (Mode Tamu)"}
                  </span>
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={startSession}
              className="inner-pseudo-glass px-3.5 py-1.5 rounded-full text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Ulangi</span>
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { title: "Panker (Kecepatan)", val: evaluation.panker.rawText, sub: evaluation.panker.label },
              { title: "Tianker (Ketelitian)", val: evaluation.tianker.rawText, sub: evaluation.tianker.label },
              { title: "Janker (Stabilitas)", val: evaluation.janker.rawText, sub: evaluation.janker.label },
              { title: "Hanker (Ketahanan)", val: evaluation.hanker.rawText, sub: evaluation.hanker.label },
            ].map((item) => (
              <div key={item.title} className="apple-card p-4">
                <div className="text-[11px] text-[var(--text-tertiary)]">{item.title}</div>
                <div className="text-xl font-bold amount text-[var(--text-primary)] mt-1">
                  {item.val}
                </div>
                <div className="text-[11px] text-[var(--text-secondary)] mt-0.5">{item.sub}</div>
              </div>
            ))}
          </div>

          <div className="apple-card p-5 min-w-0">
            <div className="text-xs font-bold text-[var(--text-primary)] mb-3">
              Kurva Kecepatan &amp; Ketelitian per Lajur
            </div>
            <div className="h-[230px] w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={200}>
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
