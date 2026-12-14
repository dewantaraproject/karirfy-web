import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Menu,
  Moon,
  Plus,
  QrCode,
  RefreshCw,
  Search,
  Sparkles,
  Sun,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useTheme } from "../../contexts/ThemeContext";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import {
  TOTAL_ASSESSMENT_BATTERIES,
  TOTAL_EXERCISE_TOPICS,
} from "../../data/curriculum";
import { LEARNING_MODULE_COUNT } from "../../data/modules";
import { cn } from "../../lib/utils";
import type { NavTabId } from "./Sidebar";

interface TopNavProps {
  activeTab: NavTabId;
  onOpenCommandPalette: () => void;
  onOpenTrackSwitcher: () => void;
  onQuickStartPractice: () => void;
  onSelectTab: (tab: NavTabId) => void;
  onOpenMobileMenu?: () => void;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 11) return "Selamat Pagi";
  if (hour < 15) return "Selamat Siang";
  if (hour < 18) return "Selamat Sore";
  return "Selamat Malam";
}

export const TopNav: React.FC<TopNavProps> = ({
  onOpenCommandPalette,
  onOpenTrackSwitcher,
  onQuickStartPractice,
  onOpenMobileMenu,
}) => {
  const navigate = useNavigate();
  const { profile, isGuest, signOut, refreshProfile } = useAuth();
  const { theme, toggleTheme, isPrivacyMode, togglePrivacyMode, textScale, cycleTextScale } =
    useTheme();
  const { syncing, refreshAllData } = useKarirfyData();

  const handleSyncAll = async () => {
    await Promise.all([refreshProfile(), refreshAllData()]);
  };

  const handleGuestConnect = async () => {
    if (isGuest) {
      navigate("/login?from=guest");
      return;
    }
    await signOut();
    navigate("/login");
  };

  const firstName = isGuest ? "Mode Tamu" : profile.name.split(" ")[0] || "Pembelajar";

  return (
    <header className="floating-slab h-16 px-3 sm:px-4 lg:px-6 flex items-center justify-between gap-2.5 sm:gap-4 shrink-0 overflow-hidden">
      {/* Left: Mobile Menu + Dynamic Greeting & Active Target Track */}
      <div className="flex-1 md:flex-initial md:max-w-[210px] xl:max-w-[250px] min-w-0 overflow-hidden flex items-center gap-2 sm:gap-3">
        {onOpenMobileMenu && (
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Buka semua menu modul"
            title="Semua Modul & Pengaturan"
            className="lg:hidden inner-pseudo-glass w-10 h-10 rounded-full flex items-center justify-center text-[var(--text-primary)] shrink-0"
          >
            <Menu className="w-4 h-4" />
          </button>
        )}
        <div className="hidden sm:block lg:hidden shrink-0">
          <img
            src="/assets/karirfy-logo.png"
            alt="Karirfy"
            className="w-8 h-8 rounded-xl object-cover border border-[var(--glass-border)]"
          />
        </div>
        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="text-[13px] sm:text-sm font-bold text-[var(--text-primary)] truncate">
            {getGreeting()}, {isPrivacyMode ? "••••••" : firstName}
          </div>
          <button
            type="button"
            onClick={onOpenTrackSwitcher}
            className="max-w-full text-[11px] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors flex items-center gap-1 truncate"
          >
            <span className="truncate">Jalur {profile.careerGoal}</span>
            <span className="shrink-0">·</span>
            <span className="shrink-0">Target {profile.target_accuracy}%</span>
          </button>
        </div>
      </div>

      {/* Center: Spotlight Search Capsule (Cmd+K) - Strictly Monochrome */}
      <button
        type="button"
        onClick={onOpenCommandPalette}
        className="hidden md:flex items-center justify-between gap-3 flex-1 min-w-[140px] max-w-[340px] h-10 px-3.5 rounded-full apple-sub-box hover:opacity-95 transition-all text-xs text-[var(--text-tertiary)]"
      >
        <span className="flex items-center gap-2 truncate">
          <Search className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">
            Cari {LEARNING_MODULE_COUNT} modul, {TOTAL_EXERCISE_TOPICS} topik, {TOTAL_ASSESSMENT_BATTERIES} simulasi CAT, atau Artifact...
          </span>
        </span>
        <kbd className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[var(--glass-fill-strong)] text-[var(--text-secondary)] border border-[var(--glass-border)] shrink-0">
          ⌘K
        </kbd>
      </button>

      {/* Right: Monochrome Controls */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          title="Cari modul, topik, simulasi, atau Artifact"
          aria-label="Cari modul, topik, atau simulasi"
          className="md:hidden inner-pseudo-glass w-10 h-10 rounded-full flex items-center justify-center text-[var(--text-secondary)]"
        >
          <Search className="w-4 h-4" />
        </button>
        {isGuest && (
          <button
            type="button"
            onClick={() => void handleGuestConnect()}
            title="Masuk atau pindai QR dari iPhone"
            className="hidden sm:flex inner-pseudo-glass h-9 px-3 rounded-full items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>Masuk / QR</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => void handleSyncAll()}
          title="Sinkronkan Cloud"
          aria-label="Sinkronkan Cloud"
          className="hidden sm:flex inner-pseudo-glass w-9 h-9 rounded-full items-center justify-center text-[var(--text-secondary)]"
        >
          <RefreshCw className={cn("w-4 h-4", syncing && "animate-spin")} />
        </button>

        <button
          type="button"
          onClick={togglePrivacyMode}
          title={isPrivacyMode ? "Tampilkan Skor" : "Sembunyikan Skor"}
          aria-label={isPrivacyMode ? "Tampilkan Skor" : "Sembunyikan Skor"}
          className="hidden sm:flex inner-pseudo-glass w-9 h-9 rounded-full items-center justify-center text-[var(--text-secondary)]"
        >
          {isPrivacyMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>

        <button
          type="button"
          onClick={cycleTextScale}
          title={`Ukuran Teks Global (${textScale === "sm" ? "Kecil" : textScale === "lg" ? "Besar" : "Normal"}) - klik untuk ubah`}
          aria-label={`Ubah ukuran teks global (saat ini ${textScale.toUpperCase()})`}
          className="inner-pseudo-glass h-10 sm:h-9 px-2.5 sm:px-3 rounded-full flex items-center justify-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <span className="text-xs font-bold leading-none">Aa</span>
          <span className="hidden md:inline text-[10px] font-bold uppercase opacity-75">
            {textScale}
          </span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          title={theme === "dark" ? "Aktifkan Mode Terang" : "Aktifkan Mode Gelap"}
          aria-label="Ganti Tema"
          className="inner-pseudo-glass w-10 h-10 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-[var(--text-secondary)]"
        >
          {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        <button
          type="button"
          onClick={onQuickStartPractice}
          aria-label="Mulai Sesi Latihan"
          className="h-10 sm:h-9 px-3 sm:px-3.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold flex items-center gap-1.5 hover:opacity-90 transition-opacity shadow-sm"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Mulai Sesi</span>
          <Sparkles className="w-3 h-3 sm:hidden" />
        </button>
      </div>
    </header>
  );
};
