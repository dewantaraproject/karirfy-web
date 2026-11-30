import React, { useMemo, useState } from "react";
import { Calculator, Check, Copy, Download, ShieldAlert, ShieldCheck } from "lucide-react";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import {
  calculateCpns2026FinalScore,
  CPNS_2026_TIE_BREAKER_ORDER,
  type CpnsAgencyType,
  type SkbCatQuestionCount,
} from "../../lib/cpns2026ScoreEstimator";
import { shareScoreCardPng } from "../../lib/scoreCardExport";
import { cn } from "../../lib/utils";
import type { CpnsQuotaTrack } from "../../types";

function clampNum(raw: number, min: number, max: number): number {
  if (!Number.isFinite(raw)) return min;
  return Math.max(min, Math.min(max, raw));
}

interface Cpns2026ScoreSimulatorProps {
  compactHeading?: boolean;
}

export const Cpns2026ScoreSimulator: React.FC<Cpns2026ScoreSimulatorProps> = ({
  compactHeading = false,
}) => {
  const { cpnsQuotaTrack, setCpnsQuotaTrack } = useKarirfyData();
  const [twk, setTwk] = useState(95);
  const [tiu, setTiu] = useState(115);
  const [tkp, setTkp] = useState(190);
  const [agencyType, setAgencyType] = useState<CpnsAgencyType>("pusat");
  const [skbCount, setSkbCount] = useState<SkbCatQuestionCount>(100);
  const [skbCorrect, setSkbCorrect] = useState(76);
  const [addWeight, setAddWeight] = useState(20);
  const [addScore, setAddScore] = useState(80);
  const [interviewWeight, setInterviewWeight] = useState(10);
  const [copied, setCopied] = useState(false);
  const [exportingPng, setExportingPng] = useState(false);

  const maxAddWeight = agencyType === "daerah" ? 40 : 50;
  const maxInterviewWeight = agencyType === "daerah" ? 0 : Math.min(10, addWeight);

  const handleAgencyChange = (nextAgency: CpnsAgencyType) => {
    setAgencyType(nextAgency);
    if (nextAgency === "daerah") {
      setAddWeight((w) => Math.min(w, 40));
      setInterviewWeight(0);
    }
  };

  const handleSkbCountChange = (nextCount: SkbCatQuestionCount) => {
    setSkbCount(nextCount);
    setSkbCorrect((c) => Math.min(c, nextCount));
  };

  const result = useMemo(
    () =>
      calculateCpns2026FinalScore({
        twk,
        tiu,
        tkp,
        quotaTrack: cpnsQuotaTrack,
        agencyType,
        skbCatQuestionCount: skbCount,
        skbCatCorrect: Math.min(skbCorrect, skbCount),
        additionalSkbWeightPct: Math.min(addWeight, maxAddWeight),
        additionalSkbScore100: addScore,
        interviewWeightPct: Math.min(interviewWeight, maxInterviewWeight),
      }),
    [
      twk,
      tiu,
      tkp,
      cpnsQuotaTrack,
      agencyType,
      skbCount,
      skbCorrect,
      addWeight,
      maxAddWeight,
      addScore,
      interviewWeight,
      maxInterviewWeight,
    ],
  );

  const trackLabel =
    cpnsQuotaTrack === "cumlaude_diaspora"
      ? "Cum Laude / Diaspora"
      : cpnsQuotaTrack === "disabilitas_papua"
        ? "Disabilitas / Papua"
        : "Umum";

  const handleCopySummary = async () => {
    const text = [
      `Simulasi Skor Akhir CPNS 2026 (${trackLabel} · Instansi ${agencyType === "pusat" ? "Pusat" : "Daerah"})`,
      `SKD: TWK ${result.skd.twk}/150 · TIU ${result.skd.tiu}/175 · TKP ${result.skd.tkp}/225 = Total ${result.skd.totalSkd}/550 (${result.skd.passedPg ? "Memenuhi PG" : "Belum PG"})`,
      `Kontribusi SKD (40%): ${result.skd.weightedSkd40.toFixed(3)}`,
      `SKB CAT (${result.skbCatQuestionCount} soal / ${result.skbCatDurationMinutes} mnt): ${result.skbCatPoints}/${result.skbCatMaxPoints} · Bobot CAT ${result.catWeightPct}% + Tambahan ${result.additionalWeightPct}%`,
      `Kontribusi SKB (60%): ${result.weightedSkb60.toFixed(3)}`,
      `Estimasi Nilai Akhir Integrasi: ${result.finalScore100.toFixed(3)} / 100`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleExportPng = async () => {
    setExportingPng(true);
    try {
      await shareScoreCardPng({
        eyebrow: "SIMULASI INTEGRASI CPNS 2026",
        title: `Kalkulator 40% SKD + 60% SKB (${trackLabel})`,
        scoreLabel: "Estimasi Nilai Akhir Integrasi",
        scoreValue: result.finalScore100.toFixed(2),
        statusBadge: result.skd.passedPg ? "MEMENUHI AMBANG PG" : "BELUM MEMENUHI PG",
        highlightTone: result.skd.passedPg ? "navy" : "crimson",
        metrics: [
          { label: "Total SKD", value: `${result.skd.totalSkd}/550` },
          { label: "SKD (40%)", value: result.skd.weightedSkd40.toFixed(2) },
          { label: "SKB (60%)", value: result.weightedSkb60.toFixed(2) },
          {
            label: "Instansi",
            value: agencyType === "pusat" ? "Pusat" : "Daerah",
          },
        ],
        subtests: [
          { label: "TWK", value: `${result.skd.twk}/150`, passed: result.skd.twk >= 65 },
          { label: "TIU", value: `${result.skd.tiu}/175`, passed: result.skd.tiu >= 80 },
          { label: "TKP", value: `${result.skd.tkp}/225`, passed: result.skd.tkp >= 166 },
          {
            label: `SKB CAT (${result.skbCatQuestionCount})`,
            value: `${result.skbCatScale100.toFixed(1)}`,
            passed: result.skbCatScale100 >= 70,
          },
        ],
        format: "portrait",
        footerNote: "karirfy-web.dewantaraproject-id.workers.dev",
        filename: `karirfy-cpns2026-${Date.now()}.png`,
      });
    } finally {
      setExportingPng(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      <div className="lg:col-span-7 apple-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2
              className={cn(
                "font-bold text-[var(--text-primary)] flex items-center gap-2",
                compactHeading ? "text-sm" : "text-sm",
              )}
            >
              <Calculator className="w-4 h-4 shrink-0" />
              <span>Parameter SKD 40% &amp; SKB 60% (KepmenPANRB 674 &amp; PermenPANRB 18/2026)</span>
            </h2>
            <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">
              Simulasi bobot SKD, SKB CAT, dan SKB tambahan instansi pusat maupun daerah.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label
              htmlFor="cpns-twk"
              className="block text-[11px] font-semibold text-[var(--text-tertiary)] mb-1"
            >
              TWK (0-150)
            </label>
            <input
              id="cpns-twk"
              type="number"
              min={0}
              max={150}
              value={twk}
              onChange={(e) => setTwk(clampNum(Number(e.target.value), 0, 150))}
              className="w-full px-3 py-2 rounded-xl apple-sub-box text-sm font-bold amount text-[var(--text-primary)]"
            />
          </div>
          <div>
            <label
              htmlFor="cpns-tiu"
              className="block text-[11px] font-semibold text-[var(--text-tertiary)] mb-1"
            >
              TIU (0-175)
            </label>
            <input
              id="cpns-tiu"
              type="number"
              min={0}
              max={175}
              value={tiu}
              onChange={(e) => setTiu(clampNum(Number(e.target.value), 0, 175))}
              className="w-full px-3 py-2 rounded-xl apple-sub-box text-sm font-bold amount text-[var(--text-primary)]"
            />
          </div>
          <div>
            <label
              htmlFor="cpns-tkp"
              className="block text-[11px] font-semibold text-[var(--text-tertiary)] mb-1"
            >
              TKP (0-225)
            </label>
            <input
              id="cpns-tkp"
              type="number"
              min={0}
              max={225}
              value={tkp}
              onChange={(e) => setTkp(clampNum(Number(e.target.value), 0, 225))}
              className="w-full px-3 py-2 rounded-xl apple-sub-box text-sm font-bold amount text-[var(--text-primary)]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label
              htmlFor="cpns-track"
              className="block text-[11px] font-semibold text-[var(--text-tertiary)] mb-1"
            >
              Jalur Formasi
            </label>
            <select
              id="cpns-track"
              value={cpnsQuotaTrack}
              onChange={(e) => setCpnsQuotaTrack(e.target.value as CpnsQuotaTrack)}
              className="w-full px-3 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
            >
              <option value="umum">Umum</option>
              <option value="cumlaude_diaspora">Cum Laude / Diaspora</option>
              <option value="disabilitas_papua">Disabilitas / Papua</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="cpns-agency"
              className="block text-[11px] font-semibold text-[var(--text-tertiary)] mb-1"
            >
              Jenis Instansi
            </label>
            <select
              id="cpns-agency"
              value={agencyType}
              onChange={(e) => handleAgencyChange(e.target.value as CpnsAgencyType)}
              className="w-full px-3 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
            >
              <option value="pusat">Instansi Pusat</option>
              <option value="daerah">Instansi Daerah</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="cpns-skb-count"
              className="block text-[11px] font-semibold text-[var(--text-tertiary)] mb-1"
            >
              Soal SKB CAT
            </label>
            <select
              id="cpns-skb-count"
              value={skbCount}
              onChange={(e) => handleSkbCountChange(Number(e.target.value) as SkbCatQuestionCount)}
              className="w-full px-3 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
            >
              <option value={100}>100 Soal (90 mnt)</option>
              <option value={80}>80 Soal (60 mnt)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <label
              htmlFor="cpns-skb-correct"
              className="block text-[11px] font-semibold text-[var(--text-tertiary)] mb-1"
            >
              Benar SKB (0-{skbCount})
            </label>
            <input
              id="cpns-skb-correct"
              type="number"
              min={0}
              max={skbCount}
              value={Math.min(skbCorrect, skbCount)}
              onChange={(e) => setSkbCorrect(clampNum(Number(e.target.value), 0, skbCount))}
              className="w-full px-3 py-2 rounded-xl apple-sub-box text-xs font-bold amount text-[var(--text-primary)]"
            />
          </div>
          <div>
            <label
              htmlFor="cpns-add-weight"
              className="block text-[11px] font-semibold text-[var(--text-tertiary)] mb-1"
            >
              Bobot Tambahan (0-{maxAddWeight}%)
            </label>
            <input
              id="cpns-add-weight"
              type="number"
              min={0}
              max={maxAddWeight}
              value={Math.min(addWeight, maxAddWeight)}
              onChange={(e) => {
                const next = clampNum(Number(e.target.value), 0, maxAddWeight);
                setAddWeight(next);
                if (interviewWeight > next) setInterviewWeight(Math.min(10, next));
              }}
              className="w-full px-3 py-2 rounded-xl apple-sub-box text-xs font-bold amount text-[var(--text-primary)]"
            />
          </div>
          <div>
            <label
              htmlFor="cpns-add-score"
              className="block text-[11px] font-semibold text-[var(--text-tertiary)] mb-1"
            >
              Skor Tambahan (0-100)
            </label>
            <input
              id="cpns-add-score"
              type="number"
              min={0}
              max={100}
              value={addScore}
              onChange={(e) => setAddScore(clampNum(Number(e.target.value), 0, 100))}
              className="w-full px-3 py-2 rounded-xl apple-sub-box text-xs font-bold amount text-[var(--text-primary)]"
            />
          </div>
          <div>
            <label
              htmlFor="cpns-interview-weight"
              className="block text-[11px] font-semibold text-[var(--text-tertiary)] mb-1"
            >
              Wawancara (0-{maxInterviewWeight}%)
            </label>
            <input
              id="cpns-interview-weight"
              type="number"
              min={0}
              max={maxInterviewWeight}
              disabled={agencyType === "daerah"}
              value={Math.min(interviewWeight, maxInterviewWeight)}
              onChange={(e) =>
                setInterviewWeight(clampNum(Number(e.target.value), 0, maxInterviewWeight))
              }
              className="w-full px-3 py-2 rounded-xl apple-sub-box text-xs font-bold amount text-[var(--text-primary)] disabled:opacity-50"
            />
          </div>
        </div>

        {result.warnings.length > 0 && (
          <div className="apple-sub-box p-3 text-xs text-amber-700 dark:text-amber-300 space-y-1">
            {result.warnings.map((w) => (
              <div key={w}>• {w}</div>
            ))}
          </div>
        )}
      </div>

      <div className="lg:col-span-5 space-y-4">
        <div className={cn(result.skd.passedPg ? "c-navy" : "c-red", "p-6 space-y-3")}>
          <div className="flex items-center justify-between gap-2">
            <div className="text-[11px] font-bold uppercase tracking-wider opacity-85">
              Estimasi Skor Akhir Integrasi CPNS
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/15 text-[10px] font-bold">
              {result.skd.passedPg ? (
                <ShieldCheck className="w-3 h-3" />
              ) : (
                <ShieldAlert className="w-3 h-3" />
              )}
              <span>{result.skd.passedPg ? "Lulus PG" : "Belum PG"}</span>
            </span>
          </div>
          <div className="text-4xl font-bold amount">{result.finalScore100.toFixed(3)}</div>
          <p className="text-xs text-white/85 leading-relaxed">{result.skd.reason}</p>
          <div className="grid grid-cols-3 gap-2 pt-2 text-xs">
            <div className="rounded-xl bg-black/25 p-2.5">
              <div className="text-white/70 text-[10px]">Total SKD</div>
              <div className="font-bold amount">{result.skd.totalSkd}/550</div>
            </div>
            <div className="rounded-xl bg-black/25 p-2.5">
              <div className="text-white/70 text-[10px]">SKD (40%)</div>
              <div className="font-bold amount">{result.skd.weightedSkd40.toFixed(2)}</div>
            </div>
            <div className="rounded-xl bg-black/25 p-2.5">
              <div className="text-white/70 text-[10px]">SKB (60%)</div>
              <div className="font-bold amount">{result.weightedSkb60.toFixed(2)}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/15">
            <button
              type="button"
              onClick={() => void handleCopySummary()}
              className="px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-[11px] font-semibold inline-flex items-center gap-1.5"
            >
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? "Ringkasan Tersalin" : "Salin Ringkasan"}</span>
            </button>
            <button
              type="button"
              disabled={exportingPng}
              onClick={() => void handleExportPng()}
              className="px-3.5 py-1.5 rounded-full bg-white text-black text-[11px] font-bold inline-flex items-center gap-1.5 hover:opacity-90 disabled:opacity-50"
            >
              <Download className="w-3 h-3" />
              <span>{exportingPng ? "Merender..." : "Unduh PNG"}</span>
            </button>
          </div>
        </div>

        <div className="apple-card p-5 space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
            Urutan Tie-Breaker Seri Nilai
          </h3>
          <ol className="text-xs text-[var(--text-secondary)] space-y-1 list-decimal pl-4">
            {CPNS_2026_TIE_BREAKER_ORDER.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};
