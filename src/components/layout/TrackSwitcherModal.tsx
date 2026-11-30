import React, { useEffect, useState } from "react";
import { Check, Compass, X } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { useModalDialog } from "../../hooks/useModalDialog";
import type { CareerGoal, CpnsQuotaTrack } from "../../types";
import { cn } from "../../lib/utils";

const TRACK_OPTIONS: { id: CareerGoal; desc: string }[] = [
  { id: "CPNS", desc: "SKD 110 Soal (TWK, TIU, TKP) & Integrasi SKB 40/60" },
  { id: "BUMN", desc: "TKD Kognitif, AKHLAK Core Values & English RBB" },
  { id: "Bank Indonesia", desc: "PCPM BI, Ekonomi Moneter & Tes Logika Ketat" },
  { id: "PPPK", desc: "Manajerial, Sosial Kultural & Teknis Kompetensi" },
  { id: "Kedinasan", desc: "Sekolah Kedinasan SKD + Ketahanan Psikotes" },
  { id: "Beasiswa LPDP", desc: "TBS Verbal, Kuantitatif, Pemecahan Masalah & Esai" },
];

const CPNS_QUOTA_OPTIONS: { id: CpnsQuotaTrack; title: string; sub: string }[] = [
  { id: "umum", title: "Umum", sub: "65 / 80 / 166" },
  { id: "cumlaude_diaspora", title: "Cumlaude", sub: "TIU 85 · 311" },
  { id: "disabilitas_papua", title: "Disabilitas / Papua", sub: "TIU 60 · 286" },
];

interface TrackSwitcherModalProps {
  open: boolean;
  onClose: () => void;
}

export const TrackSwitcherModal: React.FC<TrackSwitcherModalProps> = ({ open, onClose }) => {
  const { profile, updateProfilePatch } = useAuth();
  const { cpnsQuotaTrack, setCpnsQuotaTrack, examPlan, updateExamPlan } = useKarirfyData();

  const [selectedGoal, setSelectedGoal] = useState<CareerGoal>(profile.careerGoal);
  const [selectedQuotaTrack, setSelectedQuotaTrack] = useState<CpnsQuotaTrack>(cpnsQuotaTrack);
  const [targetAcc, setTargetAcc] = useState<number>(profile.target_accuracy || 80);
  const [examDate, setExamDate] = useState<string>(examPlan.examDate);

  const dialogRef = useModalDialog({ open, onClose });

  useEffect(() => {
    if (!open) return;
    setSelectedGoal(profile.careerGoal);
    setSelectedQuotaTrack(cpnsQuotaTrack);
    setTargetAcc(profile.target_accuracy || 80);
    setExamDate(examPlan.examDate);
  }, [open, profile.careerGoal, profile.target_accuracy, examPlan.examDate, cpnsQuotaTrack]);

  if (!open) return null;

  const handleSave = async () => {
    await updateProfilePatch({
      careerGoal: selectedGoal,
      target_accuracy: Math.min(95, Math.max(60, Number(targetAcc) || 80)),
    });
    if (selectedGoal === "CPNS" && selectedQuotaTrack !== cpnsQuotaTrack) {
      setCpnsQuotaTrack(selectedQuotaTrack);
    }
    if (examDate) {
      updateExamPlan({ examDate });
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="track-switcher-title"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="dynamic-island-shell relative w-full max-w-[540px] p-4 sm:p-5 space-y-3.5 shadow-2xl focus:outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="dynamic-island-specular-rim" />
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl apple-sub-box flex items-center justify-center shrink-0">
              <Compass className="w-4 h-4 text-[var(--text-primary)]" />
            </div>
            <div className="min-w-0">
              <h3 id="track-switcher-title" className="text-sm font-bold text-[var(--text-primary)] truncate">
                Jalur Seleksi &amp; Target Kesiapan
              </h3>
              <p className="text-[11px] text-[var(--text-tertiary)] truncate">
                Menyesuaikan kurikulum 4 fase dan kalkulator ambang batas
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pengaturan jalur seleksi"
            className="inner-pseudo-glass w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-[38vh] overflow-y-auto pr-0.5">
          {TRACK_OPTIONS.map((t) => {
            const active = selectedGoal === t.id;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedGoal(t.id)}
                className={cn(
                  "w-full p-2.5 rounded-xl text-left flex items-start justify-between gap-2 border transition-all",
                  active
                    ? "nav-active-item border-[var(--glass-border)]"
                    : "apple-sub-box hover:opacity-90",
                )}
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold leading-snug">{t.id}</div>
                  <div className="text-[10.5px] opacity-75 mt-0.5 leading-snug">{t.desc}</div>
                </div>
                {active && <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" />}
              </button>
            );
          })}
        </div>

        {selectedGoal === "CPNS" && (
          <div>
            <div className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
              Jalur Formasi CPNS 2026
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {CPNS_QUOTA_OPTIONS.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  aria-pressed={selectedQuotaTrack === q.id}
                  onClick={() => setSelectedQuotaTrack(q.id)}
                  className={cn(
                    "px-2.5 py-2 rounded-xl text-left border transition-all min-w-0",
                    selectedQuotaTrack === q.id
                      ? "bg-[var(--accent)] text-[var(--accent-ink)] font-semibold border-transparent"
                      : "apple-sub-box text-[var(--text-secondary)]",
                  )}
                >
                  <div className="text-[11px] font-bold truncate">{q.title}</div>
                  <div className="text-[10px] opacity-80 truncate mt-0.5 amount">{q.sub}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label
              htmlFor="track-target-accuracy"
              className="block text-[11px] font-semibold text-[var(--text-tertiary)] mb-1"
            >
              Target Akurasi ({targetAcc}%)
            </label>
            <input
              id="track-target-accuracy"
              type="range"
              min={60}
              max={95}
              value={targetAcc}
              onChange={(e) => setTargetAcc(Number(e.target.value))}
              className="w-full accent-[var(--accent)]"
            />
          </div>
          <div>
            <label
              htmlFor="track-exam-date"
              className="block text-[11px] font-semibold text-[var(--text-tertiary)] mb-1"
            >
              Tanggal Target Ujian
            </label>
            <input
              id="track-exam-date"
              type="date"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              className="w-full px-3 py-1.5 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 flex-nowrap pt-0.5">
          <button
            type="button"
            onClick={onClose}
            className="inner-pseudo-glass px-3.5 py-1.5 rounded-full text-xs font-semibold text-[var(--text-secondary)] whitespace-nowrap shrink-0"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => void handleSave()}
            className="px-4 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold whitespace-nowrap shrink-0 hover:opacity-90"
          >
            Simpan
          </button>
        </div>
      </div>
    </div>
  );
};
