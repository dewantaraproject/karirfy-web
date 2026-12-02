import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ExternalLink, Lock, QrCode, RefreshCw, Sparkles, X } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { KARIRFY_APP_STORE_URL } from "../../lib/supabase";
import { getLaunchOpenWeekStatus } from "../../lib/tierAccess";
import { trackFunnelEvent } from "../../lib/funnelAnalytics";
import { useModalDialog } from "../../hooks/useModalDialog";

export const QuotaGateModal: React.FC = () => {
  const navigate = useNavigate();
  const { user, isGuest, signOut, refreshProfile } = useAuth();
  const { quotaPrompt, quotaStatus, dismissQuotaPrompt, refreshAllData } = useKarirfyData();
  const [syncing, setSyncing] = useState(false);
  const dialogRef = useModalDialog({
    open: Boolean(quotaPrompt),
    onClose: dismissQuotaPrompt,
  });

  useEffect(() => {
    if (!quotaPrompt) return;
    trackFunnelEvent(
      "quota_gate_shown",
      "quota_gate_modal",
      {
        reason: quotaPrompt.reason,
        is_guest_lock:
          quotaPrompt.reason === "guest_assessment" ||
          quotaPrompt.reason === "guest_exercise_limit",
      },
      { isAuthenticated: Boolean(user), isPro: quotaStatus.isPro },
    );
  }, [quotaPrompt, user, quotaStatus.isPro]);

  if (!quotaPrompt) return null;

  const isGuestLock =
    quotaPrompt.reason === "guest_assessment" || quotaPrompt.reason === "guest_exercise_limit";
  const launchPromo = getLaunchOpenWeekStatus();

  const handleGoToLogin = async () => {
    dismissQuotaPrompt();
    if (isGuest) {
      navigate("/login?from=guest");
      return;
    }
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
        className="dynamic-island-shell relative max-w-[440px] w-full p-4 sm:p-5 space-y-3.5 focus:outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="dynamic-island-specular-rim" />

        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-xl apple-sub-box flex items-center justify-center shrink-0">
              <Lock className="w-3.5 h-3.5 text-[var(--text-primary)]" />
            </span>
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                {isGuestLock ? "Akses Akun Karirfy" : "Batas Kuota Harian"}
              </div>
              <h3 id="quota-gate-title" className="text-sm font-bold text-[var(--text-primary)] leading-snug">
                {headline}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={dismissQuotaPrompt}
            aria-label="Tutup dialog batas akses"
            className="inner-pseudo-glass w-7 h-7 rounded-full flex items-center justify-center text-[var(--text-tertiary)] hover:text-[var(--text-primary)] shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{description}</p>

        {isGuestLock && launchPromo.active && (
          <div className="apple-sub-box p-3 flex items-start gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[var(--text-primary)] shrink-0 mt-0.5" />
            <div className="text-xs text-[var(--text-primary)] leading-relaxed">
              <strong>Pekan Peluncuran Aktif:</strong> Daftar atau pindai QR sekarang untuk langsung
              mendapatkan akses <strong>Karirfy Pro Gratis</strong> hingga{" "}
              <strong>{launchPromo.endDateLabel}</strong> ({launchPromo.daysLeft} hari tersisa).
            </div>
          </div>
        )}

        <div
          className={`flex items-center ${isGuestLock ? "justify-end" : "justify-between"} gap-2 flex-nowrap pt-0.5`}
        >
          <button
            type="button"
            onClick={dismissQuotaPrompt}
            className="inner-pseudo-glass px-3.5 py-1.5 rounded-full text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] whitespace-nowrap shrink-0"
          >
            Nanti
          </button>

          {isGuestLock ? (
            <button
              type="button"
              onClick={() => void handleGoToLogin()}
              className="px-4 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 hover:opacity-90"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>Masuk / Scan QR</span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 flex-nowrap">
              <button
                type="button"
                disabled={syncing}
                onClick={() => void handleSyncPro()}
                className="inner-pseudo-glass px-3 py-1.5 rounded-full text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${syncing ? "animate-spin" : ""}`} />
                <span>Sinkron Pro</span>
              </button>
              <a
                href={KARIRFY_APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackFunnelEvent(
                    "appstore_click",
                    "quota_gate_modal",
                    { reason: quotaPrompt.reason },
                    { isAuthenticated: Boolean(user), isPro: quotaStatus.isPro },
                  )
                }
                className="px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 hover:opacity-90"
              >
                <span>App Store</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
