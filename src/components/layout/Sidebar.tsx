import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Activity,
  BarChart3,
  BookOpen,
  Calculator,
  CalendarClock,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  History,
  Home,
  Layers,
  QrCode,
  Settings,
} from "lucide-react";
import { cn } from "../../lib/utils";
import { useAuth } from "../../contexts/AuthContext";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { trackFunnelEvent } from "../../lib/funnelAnalytics";
import { KARIRFY_ANDROID_APK_URL, KARIRFY_APP_STORE_URL } from "../../lib/supabase";
import { formatTierBadge } from "../../lib/tierAccess";
import { TOTAL_EXERCISE_TOPICS } from "../../data/curriculum";
import { LEARNING_MODULE_COUNT } from "../../data/modules";

export type NavTabId =
  | "dashboard"
  | "roadmap"
  | "modules"
  | "exercises"
  | "assessment"
  | "statistics"
  | "mistakes"
  | "cv-studio"
  | "kraepelin"
  | "mencongak"
  | "artifacts"
  | "settings";

interface SidebarProps {
  activeTab: NavTabId;
  onSelectTab: (tab: NavTabId) => void;
  onOpenTrackSwitcher: () => void;
}

interface NavGroup {
  label: string;
  items: {
    id: NavTabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
  }[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  onOpenTrackSwitcher,
}) => {
  const navigate = useNavigate();
  const { profile, user, isGuest, signOut } = useAuth();
  const { dueMistakeCount, quotaStatus } = useKarirfyData();

  const handleGuestLogin = async () => {
    if (isGuest) {
      navigate("/login?from=guest");
      return;
    }
    await signOut();
    navigate("/login");
  };

  const groups: NavGroup[] = [
    {
      label: "Workstation",
      items: [
        { id: "dashboard", label: "Ringkasan", icon: Home },
        { id: "modules", label: `Modul Belajar (${LEARNING_MODULE_COUNT})`, icon: GraduationCap },
        { id: "roadmap", label: "Rencana & Agenda", icon: CalendarClock },
        { id: "statistics", label: "Analitik Kesiapan", icon: BarChart3 },
      ],
    },
    {
      label: "Latihan & Ujian",
      items: [
        { id: "exercises", label: `Exercises (${TOTAL_EXERCISE_TOPICS} Topik)`, icon: BookOpen },
        { id: "assessment", label: "Assessment", icon: Clock },
        {
          id: "mistakes",
          label: "Riwayat & Evaluasi",
          icon: History,
          badge: dueMistakeCount > 0 ? String(dueMistakeCount) : undefined,
        },
      ],
    },
    {
      label: "Karier & Lab",
      items: [
        { id: "cv-studio", label: "Studio CV ATS", icon: FileText },
        { id: "kraepelin", label: "Lab Kraepelin", icon: Activity },
        { id: "mencongak", label: "Lab Mencongak", icon: Calculator },
      ],
    },
    {
      label: "Pustaka",
      items: [
        { id: "artifacts", label: "Pustaka Artifact", icon: Layers },
      ],
    },
  ];

  const tierLabel = formatTierBadge(
    profile.tier,
    profile.is_premium,
    profile.premium_expiry_date,
    isGuest,
  );

  return (
    <aside className="hidden lg:flex flex-col w-[264px] shrink-0 floating-slab p-4 justify-between h-full overflow-hidden">
      {/* Brand Header */}
      <div className="flex-1 min-h-0 space-y-4 overflow-y-auto no-scrollbar pr-0.5">
        <div className="flex items-center justify-between px-2 pt-1">
          <div className="flex items-center gap-2.5">
            <img
              src="/assets/karirfy-logo.png"
              alt="Karirfy"
              className="w-8 h-8 rounded-xl object-cover border border-[var(--glass-border)]"
            />
            <div>
              <div className="text-sm font-bold tracking-tight text-[var(--text-primary)] leading-none">
                Karirfy
              </div>
              <div className="text-[10px] font-medium text-[var(--text-tertiary)] mt-1">
                Web Workstation
              </div>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full apple-sub-box text-[10px] font-semibold text-[var(--text-tertiary)]">
            Web
          </span>
        </div>

        {/* Grouped Navigation (Strictly Monochrome Liquid Glass Hover & Active Pill) */}
        <nav className="space-y-4 pt-1" aria-label="Menu Workstation">
          {groups.map((group) => (
            <div key={group.label}>
              <div className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                {group.label}
              </div>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-active={active ? "true" : "false"}
                      onClick={() => onSelectTab(item.id)}
                      className={cn(
                        "sidebar-nav-btn w-full flex items-center justify-between px-3 py-2 rounded-2xl text-[13px]",
                        active
                          ? "nav-active-item"
                          : "font-medium text-[var(--text-tertiary)]",
                      )}
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.badge && (
                        <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[var(--accent)] text-[var(--accent-ink)]">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* Compact Bottom Settings, Quick Access & Profile Capsule */}
      <div className="pt-2.5 mt-2 border-t border-[var(--glass-border)] space-y-1.5 shrink-0">
        <button
          type="button"
          data-active={activeTab === "settings" ? "true" : "false"}
          onClick={() => onSelectTab("settings")}
          className={cn(
            "sidebar-nav-btn w-full flex items-center gap-2.5 px-3 py-2 rounded-2xl text-[13px]",
            activeTab === "settings"
              ? "nav-active-item"
              : "font-medium text-[var(--text-tertiary)]",
          )}
        >
          <Settings className="w-4 h-4 shrink-0" />
          <span className="truncate">Pengaturan &amp; QR Sync</span>
        </button>

        <div className="flex items-center gap-1.5">
          {isGuest && (
            <button
              type="button"
              onClick={() => void handleGuestLogin()}
              title="Masuk atau Scan QR dari iPhone"
              className="flex-1 py-1.5 px-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] font-bold inline-flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <QrCode className="w-3.5 h-3.5 shrink-0" />
              <span>Masuk</span>
            </button>
          )}
          <a
            href={KARIRFY_APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackFunnelEvent(
                "appstore_click",
                "sidebar_footer",
                { placement: "sidebar_footer" },
                { isAuthenticated: Boolean(user), isPro: quotaStatus.isPro },
              )
            }
            className={cn(
              "inner-pseudo-glass py-1.5 px-2.5 rounded-xl text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center justify-center gap-1",
              !isGuest && "flex-1",
            )}
          >
            <span>{isGuest ? "iOS" : "App Store"}</span>
            <ExternalLink className="w-2.5 h-2.5 shrink-0" />
          </a>
          <a
            href={KARIRFY_ANDROID_APK_URL}
            target="_blank"
            rel="noopener noreferrer"
            download="karirfy-android.apk"
            onClick={() =>
              trackFunnelEvent(
                "apk_download_click",
                "sidebar_footer",
                { placement: "sidebar_footer" },
                { isAuthenticated: Boolean(user), isPro: quotaStatus.isPro },
              )
            }
            className={cn(
              "inner-pseudo-glass py-1.5 px-2.5 rounded-xl text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center justify-center gap-1",
              !isGuest && "flex-1",
            )}
          >
            <Download className="w-2.5 h-2.5 shrink-0" />
            <span>APK</span>
          </a>
        </div>

        <button
          type="button"
          onClick={onOpenTrackSwitcher}
          className="w-full apple-card p-2.5 flex items-center justify-between gap-2 text-left group hover:opacity-95"
        >
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-full apple-sub-box flex items-center justify-center text-[11px] font-bold text-[var(--text-primary)] shrink-0 overflow-hidden">
              {profile.avatar ? (
                <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" />
              ) : (
                profile.name.slice(0, 2).toUpperCase()
              )}
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-[var(--text-primary)] truncate leading-tight">
                {profile.name}
              </div>
              <div className="text-[10px] text-[var(--text-tertiary)] truncate mt-0.5">
                {profile.careerGoal} · {tierLabel}
              </div>
            </div>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-[var(--text-tertiary)] group-hover:translate-x-0.5 transition-transform shrink-0" />
        </button>
      </div>
    </aside>
  );
};
