import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import {
  Award,
  Camera,
  Check,
  ExternalLink,
  Eye,
  LogOut,
  Moon,
  QrCode,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  Trash2,
  User,
  X,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useTheme } from "../../contexts/ThemeContext";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { KARIRFY_APP_STORE_URL, supabase, withTimeout } from "../../lib/supabase";
import { formatTierBadge } from "../../lib/tierAccess";
import { prepareCvPhoto } from "../../lib/cvFiles";
import { useModalDialog } from "../../hooks/useModalDialog";
import { cn } from "../../lib/utils";
import type { CareerGoal } from "../../types";

const CAREER_GOALS: CareerGoal[] = [
  "CPNS",
  "BUMN",
  "Bank Indonesia",
  "PPPK",
  "Kedinasan",
  "Beasiswa LPDP",
];

const DAILY_MINUTES_OPTIONS = [15, 30, 45, 60, 90] as const;

export const SettingsView: React.FC = () => {
  const navigate = useNavigate();
  const { profile, user, isGuest, refreshProfile, updateProfilePatch, signOut, deleteAccount } = useAuth();
  const { theme, toggleTheme, isPrivacyMode, togglePrivacyMode } = useTheme();
  const { lastSyncedAt, refreshAllData, examPlan, updateExamPlan } = useKarirfyData();

  const [name, setName] = useState(profile.name);
  const [institution, setInstitution] = useState(profile.institution || "");
  const [major, setMajor] = useState(profile.major || "");
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [syncingAll, setSyncingAll] = useState(false);

  useEffect(() => {
    setName(profile.name);
    setInstitution(profile.institution || "");
    setMajor(profile.major || "");
  }, [profile.id, profile.name, profile.institution, profile.major]);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [avatarNotice, setAvatarNotice] = useState<string | null>(null);
  const [showProModal, setShowProModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const avatarInputRef = useRef<HTMLInputElement | null>(null);
  const deleteDialogRef = useModalDialog({
    open: showDeleteModal,
    onClose: deleting ? undefined : () => setShowDeleteModal(false),
  });
  const proDialogRef = useModalDialog({
    open: showProModal,
    onClose: () => setShowProModal(false),
  });

  const tierLabel = formatTierBadge(
    profile.tier,
    profile.is_premium,
    profile.premium_expiry_date,
    isGuest,
  );

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveError(null);
    setSavedNotice(null);
    try {
      await updateProfilePatch({ name, institution, major });
      setSavedNotice("Perubahan profil berhasil disimpan.");
      window.setTimeout(() => setSavedNotice(null), 2500);
    } catch (err) {
      setSaveError(
        err instanceof Error ? err.message : "Gagal menyimpan perubahan profil. Coba lagi.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleSyncNow = async () => {
    setSyncingAll(true);
    try {
      await Promise.all([refreshProfile(), refreshAllData()]);
    } finally {
      setSyncingAll(false);
    }
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploadingAvatar(true);
    setAvatarNotice(null);
    try {
      const compressedDataUrl = await prepareCvPhoto(file);
      let finalAvatarUrl = compressedDataUrl;
      if (user?.id) {
        try {
          const blobRes = await fetch(compressedDataUrl);
          const blob = await blobRes.blob();
          const path = `${user.id}/avatar_${Date.now()}.jpg`;
          const { error: upErr } = await withTimeout(
            supabase.storage.from("profiles").upload(path, blob, {
              upsert: true,
              contentType: "image/jpeg",
            }),
            9000,
          );
          if (!upErr) {
            const { data: pub } = supabase.storage.from("profiles").getPublicUrl(path);
            if (pub?.publicUrl) finalAvatarUrl = `${pub.publicUrl}?t=${Date.now()}`;
          }
        } catch {
          // fallback cleanly to compressed data URL
        }
      }
      await updateProfilePatch({ avatar: finalAvatarUrl });
      setAvatarNotice("Foto profil berhasil diperbarui.");
      window.setTimeout(() => setAvatarNotice(null), 2500);
    } catch (err) {
      setAvatarNotice(err instanceof Error ? err.message : "Gagal memproses foto profil.");
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (deleteConfirmText.trim().toUpperCase() !== "HAPUS" || deleting) return;
    setDeleting(true);
    setDeleteError(null);
    try {
      await deleteAccount();
      setShowDeleteModal(false);
      navigate("/login", { replace: true });
    } catch (err) {
      setDeleteError(
        err instanceof Error ? err.message : "Gagal menghapus akun. Coba lagi nanti.",
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-xl font-bold text-[var(--text-primary)]">
          Pengaturan Akun, Tampilan &amp; Continuity
        </h1>
        <p className="text-xs text-[var(--text-tertiary)] mt-1">
          Sinkronisasi iOS/iPadOS via QR Code, tema tampilan, dan profil belajar.
        </p>
      </div>

      {/* Status Akun & Paket Pro Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="apple-card p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
            <QrCode className="w-4 h-4" />
            <span>Status Sesi &amp; QR Continuity</span>
          </div>
          <div className="text-base font-bold text-[var(--text-primary)]">
            {user ? `Terhubung (${user.email || "Akun Apple/Google"})` : "Mode Tamu Lokal"}
          </div>
          <p className="text-xs text-[var(--text-tertiary)]">
            {lastSyncedAt
              ? `Terakhir sinkron cloud: ${new Date(lastSyncedAt).toLocaleTimeString("id-ID")}`
              : "Data tersimpan lokal di peramban ini."}
          </p>
          <button
            type="button"
            disabled={syncingAll}
            onClick={() => void handleSyncNow()}
            className="inner-pseudo-glass px-3.5 py-1.5 rounded-full text-xs font-semibold text-[var(--text-primary)] disabled:opacity-50"
          >
            {syncingAll ? "Menyinkronkan..." : "Sinkronkan Ulang Sekarang"}
          </button>
        </div>

        <div className="apple-card p-5 space-y-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              <Award className="w-4 h-4" />
              <span>Status Langganan Karirfy</span>
            </div>
            <div className="text-base font-bold text-[var(--text-primary)] mt-1">{tierLabel}</div>
            <p className="text-xs text-[var(--text-tertiary)] mt-1">
              Langganan Karirfy Pro pada aplikasi iOS otomatis berlaku penuh di Web Workstation ini.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowProModal(true)}
            className="w-fit px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Bandingkan Starter vs Pro</span>
          </button>
        </div>
      </div>

      {/* Profil Belajar Form */}
      <form onSubmit={handleSaveProfile} className="apple-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
            <User className="w-4 h-4" />
            <span>Identitas &amp; Latar Pendidikan</span>
          </div>

          <div className="flex items-center gap-2.5">
            <input
              ref={avatarInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => void handleAvatarChange(e)}
              className="hidden"
            />
            <div className="w-9 h-9 rounded-full apple-sub-box flex items-center justify-center text-xs font-bold text-[var(--text-primary)] overflow-hidden shrink-0">
              {profile.avatar ? (
                <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" />
              ) : (
                profile.name.slice(0, 2).toUpperCase()
              )}
            </div>
            <button
              type="button"
              disabled={uploadingAvatar}
              onClick={() => avatarInputRef.current?.click()}
              className="inner-pseudo-glass px-3 py-1.5 rounded-full text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>{uploadingAvatar ? "Mengunggah..." : "Unggah Foto Profil"}</span>
            </button>
          </div>
        </div>
        {avatarNotice && (
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">{avatarNotice}</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-[var(--text-tertiary)] mb-1">
              Nama Tampilan
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[var(--text-tertiary)] mb-1">
              Asal Universitas / Instansi
            </label>
            <input
              type="text"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              placeholder="Contoh: UI, ITB, UGM"
              className="w-full px-3.5 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[var(--text-tertiary)] mb-1">
              Jurusan / Formasi Sasaran
            </label>
            <input
              type="text"
              value={major}
              onChange={(e) => setMajor(e.target.value)}
              placeholder="Contoh: Ilmu Ekonomi / Analis Kebijakan"
              className="w-full px-3.5 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 gap-3">
          {saveError ? (
            <span role="alert" className="text-xs text-red-600 dark:text-red-400 font-semibold">
              {saveError}
            </span>
          ) : (
            <span className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
              {savedNotice || ""}
            </span>
          )}
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold"
          >
            {saving ? "Menyimpan..." : "Simpan Profil"}
          </button>
        </div>
      </form>

      {/* Target Ujian & Rencana Belajar Harian */}
      <div className="apple-card p-5 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
          <Target className="w-4 h-4" />
          <span>Target Ujian &amp; Rencana Belajar Harian</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <div>
            <label className="block text-[11px] font-semibold text-[var(--text-tertiary)] mb-1">
              Jalur Seleksi Utama
            </label>
            <select
              value={profile.careerGoal}
              onChange={(e) => void updateProfilePatch({ careerGoal: e.target.value as CareerGoal })}
              className="w-full px-3.5 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-primary)] bg-transparent"
            >
              {CAREER_GOALS.map((goal) => (
                <option key={goal} value={goal}>
                  {goal}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[var(--text-tertiary)] mb-1">
              Tanggal Target Ujian
            </label>
            <input
              type="date"
              value={examPlan.examDate}
              onChange={(e) => {
                if (e.target.value) updateExamPlan({ examDate: e.target.value });
              }}
              className="w-full px-3.5 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--text-tertiary)] mb-1">
              <span>Target Akurasi</span>
              <span className="font-bold amount text-[var(--text-primary)]">
                {profile.target_accuracy}%
              </span>
            </div>
            <input
              type="range"
              min={50}
              max={95}
              step={5}
              value={profile.target_accuracy}
              onChange={(e) =>
                void updateProfilePatch({ target_accuracy: Number(e.target.value) })
              }
              className="w-full accent-[var(--accent)] mt-1.5 cursor-pointer"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 apple-sub-box p-3.5">
          <span className="text-xs font-medium text-[var(--text-secondary)]">
            Target Durasi Belajar Harian
          </span>
          <div className="apple-segmented-track">
            {DAILY_MINUTES_OPTIONS.map((mins) => (
              <button
                key={mins}
                type="button"
                onClick={() => updateExamPlan({ dailyMinutesGoal: mins })}
                className={cn(
                  "apple-segmented-btn",
                  examPlan.dailyMinutesGoal === mins && "apple-segmented-btn-active",
                )}
              >
                {mins} mnt
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Preferensi Workspace & Logout */}
      <div className="apple-card p-5 space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
          Preferensi Workstation
        </h2>
        <div className="flex flex-wrap items-center justify-between gap-3 apple-sub-box p-3.5">
          <div className="flex items-center gap-2.5 text-xs">
            {theme === "dark" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            <span>Tema Tampilan: {theme === "dark" ? "Gelap" : "Terang"}</span>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            className="inner-pseudo-glass px-3.5 py-1.5 rounded-full text-xs font-semibold text-[var(--text-primary)]"
          >
            Ubah Tema
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 apple-sub-box p-3.5">
          <div className="flex items-center gap-2.5 text-xs">
            <Eye className="w-4 h-4" />
            <span>Mode Privasi Layar ({isPrivacyMode ? "Aktif: skor disamarkan" : "Nonaktif"})</span>
          </div>
          <button
            type="button"
            onClick={togglePrivacyMode}
            className="inner-pseudo-glass px-3.5 py-1.5 rounded-full text-xs font-semibold text-[var(--text-primary)]"
          >
            {isPrivacyMode ? "Tampilkan Skor" : "Sembunyikan Skor"}
          </button>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
          {!isGuest && user ? (
            <button
              type="button"
              onClick={() => {
                setDeleteConfirmText("");
                setDeleteError(null);
                setShowDeleteModal(true);
              }}
              className="px-4 py-2 rounded-full border border-red-500/30 text-red-600 dark:text-red-400 hover:bg-red-500/10 text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Hapus Akun Permanen</span>
            </button>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={() => void signOut()}
            className="px-4 py-2 rounded-full border border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar dari Sesi Web</span>
          </button>
        </div>
      </div>

      {/* Delete Account Confirmation Modal (portaled to cover full viewport) */}
      {showDeleteModal &&
        (typeof document !== "undefined"
          ? createPortal(
              <div
                className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
                onClick={() => !deleting && setShowDeleteModal(false)}
                role="dialog"
                aria-modal="true"
                aria-labelledby="delete-account-title"
              >
                <div
                  ref={deleteDialogRef}
                  tabIndex={-1}
                  className="dynamic-island-shell relative max-w-[420px] w-full p-4 sm:p-5 space-y-3.5 focus:outline-none"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="dynamic-island-specular-rim" />
                  <div className="flex items-center justify-between gap-3">
                    <h3 id="delete-account-title" className="text-sm font-bold text-red-600 dark:text-red-400">
                      Hapus Akun Secara Permanen
                    </h3>
                    <button
                      type="button"
                      disabled={deleting}
                      onClick={() => setShowDeleteModal(false)}
                      aria-label="Tutup dialog hapus akun"
                      className="inner-pseudo-glass w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    Seluruh profil, riwayat skor CAT, Bank Evaluasi SRS, draf CV, dan catatan STAR akan
                    dihapus permanen dari server. Ketik <strong>HAPUS</strong> untuk mengonfirmasi.
                  </p>
                  <input
                    type="text"
                    value={deleteConfirmText}
                    onChange={(e) => setDeleteConfirmText(e.target.value)}
                    placeholder="Ketik HAPUS"
                    className="w-full px-3 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
                  />
                  {deleteError && <p className="text-xs text-red-600 dark:text-red-400">{deleteError}</p>}
                  <div className="flex items-center justify-end gap-2 flex-nowrap pt-0.5">
                    <button
                      type="button"
                      disabled={deleting}
                      onClick={() => setShowDeleteModal(false)}
                      className="inner-pseudo-glass px-3.5 py-1.5 rounded-full text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap shrink-0"
                    >
                      Batal
                    </button>
                    <button
                      type="button"
                      disabled={deleting || deleteConfirmText.trim().toUpperCase() !== "HAPUS"}
                      onClick={() => void handleDeleteAccount()}
                      className="px-4 py-1.5 rounded-full bg-red-600 text-white text-xs font-bold whitespace-nowrap shrink-0 disabled:opacity-40"
                    >
                      {deleting ? "Menghapus..." : "Hapus Permanen"}
                    </button>
                  </div>
                </div>
              </div>,
              document.body,
            )
          : null)}

      {/* Liquid Glass Pro Comparison Card Modal (portaled to cover full viewport) */}
      {showProModal &&
        (typeof document !== "undefined"
          ? createPortal(
              <div
                className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
                onClick={() => setShowProModal(false)}
                role="dialog"
                aria-modal="true"
                aria-labelledby="pro-compare-title"
              >
                <div
                  ref={proDialogRef}
                  tabIndex={-1}
                  className="dynamic-island-shell relative w-full max-w-lg p-4 sm:p-5 space-y-3.5 focus:outline-none"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="dynamic-island-specular-rim" />
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <ShieldCheck className="w-4 h-4 text-[var(--text-primary)] shrink-0" />
                      <h3 id="pro-compare-title" className="text-sm font-bold text-[var(--text-primary)] truncate">
                        Perbandingan Karirfy Starter vs Pro
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowProModal(false)}
                      aria-label="Tutup perbandingan paket"
                      className="inner-pseudo-glass w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="apple-sub-box overflow-hidden text-xs">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="border-b border-[var(--glass-border)] text-[var(--text-tertiary)]">
                          <th className="px-3 py-2">Fitur</th>
                          <th className="px-3 py-2">Starter</th>
                          <th className="px-3 py-2">Karirfy Pro</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--glass-border)]">
                        {[
                          ["Latihan Harian", "5 sesi / hari", "Tanpa Batas"],
                          ["Simulasi CAT CBT", "3 sesi / hari", "Tanpa Batas"],
                          ["CV Studio 16 Template ATS", "Gratis Penuh", "Gratis Penuh"],
                          ["Kalkulator CPNS 2026 (40/60)", "Tersedia", "Tersedia + Export"],
                          ["Bank Evaluasi SRS & Offline", "Standar", "Sinkronisasi Penuh"],
                        ].map(([feat, starter, pro]) => (
                          <tr key={feat}>
                            <td className="px-3 py-2 font-medium text-[var(--text-primary)]">{feat}</td>
                            <td className="px-3 py-2 text-[var(--text-tertiary)]">{starter}</td>
                            <td className="px-3 py-2 font-bold text-[var(--text-primary)]">
                              <span className="inline-flex items-center gap-1 whitespace-nowrap">
                                <Check className="w-3 h-3 shrink-0" />
                                <span>{pro}</span>
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="flex items-center justify-between gap-3 flex-nowrap pt-0.5">
                    <span className="text-[11px] text-[var(--text-tertiary)] truncate">
                      Dikelola aman melalui App Store iOS.
                    </span>
                    <a
                      href={KARIRFY_APP_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 hover:opacity-90"
                    >
                      <span>Buka App Store</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>,
              document.body,
            )
          : null)}
    </div>
  );
};
