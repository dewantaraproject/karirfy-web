import React, { useEffect, useMemo, useState } from "react";
import { Calculator, Check, Copy, Download, RotateCcw, ShieldAlert, ShieldCheck, TrendingUp } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { useTheme } from "../../contexts/ThemeContext";
import {
  calculateCpns2026FinalScore,
  CPNS_2026_TIE_BREAKER_ORDER,
  evaluateCpnsCompetitiveZone,
  type CpnsAgencyType,
  type SkbCatQuestionCount,
} from "../../lib/cpns2026ScoreEstimator";
import { formatShareCardDate, shareScoreCardPng } from "../../lib/scoreCardExport";
import { cn } from "../../lib/utils";
import type { CpnsQuotaTrack } from "../../types";

function clampNum(raw: number, min: number, max: number): number {
  if (!Number.isFinite(raw)) return min;
  return Math.max(min, Math.min(max, raw));
}

interface Cpns2026ScoreSimulatorProps {
  compactHeading?: boolean;
  initialSkd?: { twk: number; tiu: number; tkp: number } | null;
}

export const Cpns2026ScoreSimulator: React.FC<Cpns2026ScoreSimulatorProps> = ({
  compactHeading = false,
  initialSkd = null,
}) => {
  const { profile } = useAuth();
  const { theme } = useTheme();
  const { cpnsQuotaTrack, setCpnsQuotaTrack, lastSkdSnapshot } = useKarirfyData();
  const [twk, setTwk] = useState(() => initialSkd?.twk ?? lastSkdSnapshot?.twk ?? 95);
  const [tiu, setTiu] = useState(() => initialSkd?.tiu ?? lastSkdSnapshot?.tiu ?? 115);
  const [tkp, setTkp] = useState(() => initialSkd?.tkp ?? lastSkdSnapshot?.tkp ?? 190);
  const [syncedFromLabel, setSyncedFromLabel] = useState<string | null>(() =>
    initialSkd ? "Hasil Simulasi SKD" : lastSkdSnapshot ? lastSkdSnapshot.quizName : null,
  );
  const [agencyType, setAgencyType] = useState<CpnsAgencyType>("pusat");
  const [skbCount, setSkbCount] = useState<SkbCatQuestionCount>(100);
  const [skbCorrect, setSkbCorrect] = useState(76);
  const [addWeight, setAddWeight] = useState(20);
  const [addScore, setAddScore] = useState(80);
  const [interviewWeight, setInterviewWeight] = useState(10);
  const [copied, setCopied] = useState(false);
  const [exportingPng, setExportingPng] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  useEffect(() => {
    if (!initialSkd) return;
    setTwk(clampNum(initialSkd.twk, 0, 150));
    setTiu(clampNum(initialSkd.tiu, 0, 175));
    setTkp(clampNum(initialSkd.tkp, 0, 225));
    setSyncedFromLabel("Hasil Simulasi SKD");
  }, [initialSkd]);

  const handlePullLastSkd = () => {
    if (!lastSkdSnapshot) return;
    setTwk(clampNum(lastSkdSnapshot.twk, 0, 150));
    setTiu(clampNum(lastSkdSnapshot.tiu, 0, 175));
    setTkp(clampNum(lastSkdSnapshot.tkp, 0, 225));
    setSyncedFromLabel(lastSkdSnapshot.quizName);
  };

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

  const competitiveZone = useMemo(() => evaluateCpnsCompetitiveZone(result), [result]);

  const trackLabel =
    cpnsQuotaTrack === "cumlaude_diaspora"
      ? "Cum Laude / Diaspora"
      : cpnsQuotaTrack === "disabilitas_papua"
        ? "Disabilitas / Papua"
        : cpnsQuotaTrack === "olahragawan"
          ? "Olahragawan Berprestasi (Kemenpora)"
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
    setExportError(null);
    const rawName = profile?.name?.trim() ?? "";
    const participantName = rawName && !/^mode tamu$/i.test(rawName) ? rawName : "Peserta Karirfy";
    const twkPassing = cpnsQuotaTrack === "umum" ? 65 : undefined;
    const tiuPassing =
      cpnsQuotaTrack === "cumlaude_diaspora"
        ? 85
        : cpnsQuotaTrack === "disabilitas_papua"
          ? 60
          : cpnsQuotaTrack === "olahragawan"
            ? undefined
            : 80;
    const tkpPassing = cpnsQuotaTrack === "umum" ? 166 : undefined;
    const twkPassed = twkPassing !== undefined ? result.skd.twk >= twkPassing : undefined;
    const tiuPassed = tiuPassing !== undefined ? result.skd.tiu >= tiuPassing : undefined;
    const tkpPassed = tkpPassing !== undefined ? result.skd.tkp >= tkpPassing : undefined;
    const skbScore = Math.round(result.skbCatScale100);
    const agencyLabel = agencyType === "pusat" ? "Pusat" : "Daerah";
    try {
      await shareScoreCardPng({
        eyebrow: "SIMULASI INTEGRASI",
        examTag: "CPNS 2026",
        title: "Kalkulator 40% SKD + 60% SKB",
        subtitle: `Jalur ${trackLabel} · Instansi ${agencyLabel}`,
        scoreLabel: "Estimasi Nilai Akhir Integrasi",
        scoreValue: result.finalScore100.toFixed(2),
        scoreSuffix: "/ 100",
        statusBadge: result.skd.passedPg ? "Lolos PG" : "Belum lolos",
        highlightTone: result.skd.passedPg ? "navy" : "crimson",
        theme,
        participantName,
        dateLabel: formatShareCardDate(),
        metrics: [
          { label: "Total SKD", value: `${result.skd.totalSkd}`, suffix: "/ 550" },
          { label: "Instansi", value: agencyLabel },
        ],
        subtests: [
          {
            label: "TWK",
            value: `${result.skd.twk}/150`,
            points: result.skd.twk,
            maxPoints: 150,
            passingPoints: twkPassing,
            passed: twkPassed,
          },
          {
            label: "TIU",
            value: `${result.skd.tiu}/175`,
            points: result.skd.tiu,
            maxPoints: 175,
            passingPoints: tiuPassing,
            passed: tiuPassed,
          },
          {
            label: "TKP",
            value: `${result.skd.tkp}/225`,
            points: result.skd.tkp,
            maxPoints: 225,
            passingPoints: tkpPassing,
            passed: tkpPassed,
          },
          {
            label: "SKB",
            value: `${skbScore}/100`,
            points: skbScore,
            maxPoints: 100,
            passingPoints: 70,
            passed: result.skbCatScale100 >= 70,
          },
        ],
        format: "portrait",
        footerNote: "Garis putih pada bar = passing grade",
        filename: `karirfy-cpns2026-${Date.now()}.png`,
      });
    } catch {
      setExportError("Gagal mengekspor kartu skor PNG. Coba lagi beberapa saat.");
    } finally {
      setExportingPng(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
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
              {syncedFromLabel
                ? `Terisi otomatis dari ${syncedFromLabel}. Kamu tetap bisa mengubah angka manual.`
                : "Simulasi bobot SKD, SKB CAT, dan SKB tambahan instansi pusat maupun daerah."}
            </p>
          </div>
          {lastSkdSnapshot && (
            <button
              type="button"
              onClick={handlePullLastSkd}
              className="inner-pseudo-glass px-3 py-1.5 rounded-full text-[11px] font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Tarik SKD Terakhir ({lastSkdSnapshot.total})</span>
            </button>
          )}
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
              <option value="olahragawan">Olahragawan Berprestasi (Kemenpora)</option>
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
            <p className="text-[10px] text-[var(--text-tertiary)] mt-1 leading-snug">
              {agencyType === "daerah"
                ? "Dilarang di Instansi Daerah (0%)."
                : "Sub-porsi terbatasi di dalam Bobot Tambahan."}
            </p>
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

      <div className="lg:col-span-5 flex flex-col">
        <div className={cn(result.skd.passedPg ? "c-navy" : "c-red", "p-6 space-y-3 flex-1 flex flex-col justify-between")}>
          <div className="space-y-3">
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
          {exportError && (
            <p className="text-[11px] text-amber-200 font-medium">{exportError}</p>
          )}
          </div>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
      <div className="lg:col-span-7 apple-card p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-tertiary)] inline-flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-[var(--text-primary)]" />
              <span>Realita 3x Formasi &amp; Daya Ungkit SKB</span>
            </h3>
            <span
              className={cn(
                "px-2.5 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap shrink-0",
                competitiveZone.zone === "kuat_pusat" ||
                  (competitiveZone.zone === "kompetitif_daerah" && agencyType === "daerah")
                  ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                  : competitiveZone.zone === "belum_pg"
                    ? "bg-red-500/15 text-red-600 dark:text-red-400"
                    : "bg-amber-500/15 text-amber-700 dark:text-amber-300",
              )}
            >
              {competitiveZone.zoneLabel}
            </span>
          </div>

          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            {competitiveZone.zoneNote}
          </p>

          <div className="grid grid-cols-3 gap-2 text-center">
            {[
              {
                label: "PG Minimal",
                val:
                  cpnsQuotaTrack === "disabilitas_papua"
                    ? 286
                    : cpnsQuotaTrack === "olahragawan"
                      ? 0
                      : 311,
                isPgMinimal: true,
              },
              { label: "Zona Daerah", val: 395, isPgMinimal: false },
              { label: "Zona Pusat", val: 430, isPgMinimal: false },
            ].map((bench) => {
              const reached = bench.isPgMinimal
                ? result.skd.passedPg
                : result.skd.totalSkd >= bench.val;
              const unmetLabel =
                bench.isPgMinimal && result.skd.totalSkd >= bench.val
                  ? "(Subtes < PG)"
                  : `(${result.skd.totalSkd - bench.val})`;
              return (
                <div key={bench.label} className="apple-sub-box px-2 py-2">
                  <div className="text-[10px] text-[var(--text-tertiary)]">{bench.label}</div>
                  <div
                    className={cn(
                      "text-xs font-bold amount mt-0.5",
                      reached
                        ? "text-emerald-600 dark:text-emerald-400"
                        : bench.isPgMinimal && result.skd.totalSkd >= bench.val
                          ? "text-amber-700 dark:text-amber-300"
                          : "text-[var(--text-primary)]",
                    )}
                  >
                    {bench.val} {reached ? "✓" : unmetLabel}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="apple-sub-box px-3 py-2.5 text-[11px] text-[var(--text-secondary)] leading-relaxed">
            <strong className="text-[var(--text-primary)]">Daya Ungkit SKB 60%:</strong> Selisih{" "}
            <strong className="amount">30 poin SKD</strong> hanya setara{" "}
            <strong className="amount">{competitiveZone.skd30GapFinalPoints.toFixed(2)}</strong>{" "}
            poin nilai akhir. Kamu cukup unggul{" "}
            <strong className="amount">+{competitiveZone.skbCorrectToCover30SkdGap} soal benar</strong>{" "}
            pada SKB CAT ({result.skbCatQuestionCount} soal, bobot {result.catWeightPct}%) untuk menyalipnya.
          </div>
        </div>

        <div className="lg:col-span-5 apple-card p-5 space-y-2.5 flex flex-col justify-between">
          <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
            Urutan Tie-Breaker Seri Nilai
          </h3>
          <ol className="text-xs text-[var(--text-secondary)] space-y-1.5 list-decimal pl-4">
            {CPNS_2026_TIE_BREAKER_ORDER.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          </div>
          <p className="text-[11px] text-[var(--text-tertiary)] pt-2 border-t border-[var(--glass-border)]">
            Acuan kelulusan mengikuti PermenPANRB 18/2026 bila total nilai akhir identik.
          </p>
        </div>
      </div>
    </div>
  );
};
