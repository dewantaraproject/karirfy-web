import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ExternalLink, Lock, QrCode, RefreshCw, Sparkles, X } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { KARIRFY_APP_STORE_URL } from "../../lib/supabase";
import { getLaunchOpenWeekStatus } from "../../lib/tierAccess";
import { useModalDialog } from "../../hooks/useModalDialog";

export const QuotaGateModal: React.FC = () => {
  const navigate = useNavigate();
  const { signOut, refreshProfile } = useAuth();
  const { quotaPrompt, dismissQuotaPrompt, refreshAllData } = useKarirfyData();
  const [syncing, setSyncing] = useState(false);
  const dialogRef = useModalDialog({
    open: Boolean(quotaPrompt),
    onClose: dismissQuotaPrompt,
  });

  if (!quotaPrompt) return null;

  const isGuestLock =
    quotaPrompt.reason === "guest_assessment" || quotaPrompt.reason === "guest_exercise_limit";
  const launchPromo = getLaunchOpenWeekStatus();

  const handleGoToLogin = async () => {
    dismissQuotaPrompt();
    await signOut();
    navigate("/login");
  };

  const handleSyncPro = async () => {
    setSyncing(true);
    try {
      await Promise.all([refreshProfile(), refreshAllData()]);
      dismissQuotaPrompt();
    } finally {
      setSyncing(false);
    }
  };

  const headline =
    quotaPrompt.reason === "guest_assessment"
      ? "Kuota Simulasi Mode Tamu Tercapai (3/3)"
      : quotaPrompt.reason === "guest_exercise_limit"
        ? "Kuota Latihan Mode Tamu Tercapai (5/5)"
        : quotaPrompt.reason === "starter_assessment_limit"
          ? "Kuota Simulasi CAT Harian Tercapai (3/3)"
          : quotaPrompt.reason === "weekend_review"
            ? "Pembahasan Tryout Akhir Pekan"
            : quotaPrompt.reason === "offline_pack"
              ? "Paket Soal Offline Karirfy Pro"
              : "Kuota Latihan Harian Tercapai (5/5)";

  const description = isGuestLock
    ? `Kuota harian Mode Tamu untuk ${quotaPrompt.targetTitle || "sesi ini"} terisi kembali otomatis pukul 00.00 WIB. Masuk akun Karirfy untuk sinkronisasi cloud lintas perangkat, Bank Evaluasi SRS tersimpan, Tryout Akhir Pekan, atau aktifkan Karirfy Pro untuk akses tanpa batas.`
    : quotaPrompt.reason === "weekend_review"
      ? "Masuk dengan akun Pro untuk membuka pembahasan lengkap dan arsip peringkat Tryout Akhir Pekan lintas perangkat."
      : quotaPrompt.reason === "offline_pack"
        ? "Unduh paket soal offline tersedia di aplikasi Karirfy iOS dengan langganan Karirfy Pro."
        : `Kuota akun Starter untuk ${quotaPrompt.targetTitle || "sesi ini"} terisi kembali otomatis pukul 00.00 WIB. Aktifkan Karirfy Pro di aplikasi iOS untuk akses tanpa batas di iPhone, iPad, dan Web Workstation.`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
      onClick={dismissQuotaPrompt}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quota-gate-title"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative max-w-md w-full p-6 space-y-4 rounded-[28px] bg-white/95 dark:bg-[#16161a]/95 backdrop-blur-2xl border border-[var(--glass-border)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="dynamic-island-specular-rim" />

        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-2xl apple-sub-box flex items-center justify-center shrink-0">
              <Lock className="w-4 h-4 text-[var(--text-primary)]" />
            </span>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                {isGuestLock ? "Akses Akun Karirfy" : "Batas Kuota Harian"}
              </div>
              <h3 id="quota-gate-title" className="text-base font-bold text-[var(--text-primary)]">
                {headline}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={dismissQuotaPrompt}
            aria-label="Tutup dialog batas akses"
            className="inner-pseudo-glass w-8 h-8 rounded-full flex items-center justify-center text-[var(--text-tertiary)] hover:text-[var(--text-primary)] shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{description}</p>

        {isGuestLock && launchPromo.active && (
          <div className="apple-sub-box p-3.5 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-[var(--text-primary)] shrink-0 mt-0.5" />
            <div className="text-xs text-[var(--text-primary)] leading-relaxed">
              <strong>Pekan Peluncuran Aktif:</strong> Daftar atau pindai QR sekarang untuk langsung
              mendapatkan akses <strong>Karirfy Pro Gratis</strong> hingga{" "}
              <strong>{launchPromo.endDateLabel}</strong> ({launchPromo.daysLeft} hari tersisa).
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={dismissQuotaPrompt}
            className="inner-pseudo-glass px-4 py-2 rounded-full text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            Nanti Saja
          </button>

          {isGuestLock ? (
            <button
              type="button"
              onClick={() => void handleGoToLogin()}
              className="px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 hover:opacity-90"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>Masuk / Scan QR iPhone</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                disabled={syncing}
                onClick={() => void handleSyncPro()}
                className="inner-pseudo-glass px-3.5 py-2 rounded-full text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${syncing ? "animate-spin" : ""}`} />
                <span>Sinkronkan Pro</span>
              </button>
              <a
                href={KARIRFY_APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 hover:opacity-90"
              >
                <span>Buka App Store</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
