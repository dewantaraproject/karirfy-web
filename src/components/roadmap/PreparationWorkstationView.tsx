import React, { useEffect, useState } from "react";
import {
  Briefcase,
  Calculator,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  Play,
  Plus,
  Trash2,
} from "lucide-react";
import { WebSelectionCalendar } from "./WebSelectionCalendar";
import { Cpns2026ScoreSimulator } from "./Cpns2026ScoreSimulator";
import { useAuth } from "../../contexts/AuthContext";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import {
  APPLICATION_STAGES,
  createApplicationId,
  getStudyTrack,
  removeJobApplication,
  upsertJobApplication,
  type ApplicationStage,
} from "../../lib/studyPreparation";
import { cn } from "../../lib/utils";

interface PreparationWorkstationViewProps {
  onLaunchExercise: (topicType: string) => void;
  onLaunchAssessment: (batteryType: string) => void;
  onOpenArtifact?: (artifactId?: string | number) => void;
  initialTab?: PrepTab;
  initialSkd?: { twk: number; tiu: number; tkp: number } | null;
}

const MODULE_KIND_LABEL = {
  artifact: "Bacaan",
  exercise: "Latihan",
  assessment: "Simulasi",
} as const;

function resolveRoadmapCardVariant(
  kind: "artifact" | "exercise" | "assessment",
  targetCategory: string,
  phaseNumber: number,
): "c-navy" | "c-red" | "c-pearl" | "c-emerald" | "c-amber" | "c-plum" | "c-wine" {
  if (kind === "assessment") return "c-red";
  if (kind === "artifact") return "c-amber";
  const lower = targetCategory.toLowerCase();
  if (
    lower.includes("national") ||
    lower.includes("government") ||
    lower.includes("history") ||
    lower.includes("bahasa indonesia") ||
    lower.includes("twk")
  ) {
    return "c-red";
  }
  if (
    lower.includes("personality") ||
    lower.includes("behavioral") ||
    lower.includes("situational") ||
    lower.includes("tkp")
  ) {
    return "c-plum";
  }
  if (lower.includes("akhlak") || lower.includes("bumn") || lower.includes("case")) {
    return "c-amber";
  }
  if (
    lower.includes("bi") ||
    lower.includes("monetary") ||
    lower.includes("macro") ||
    lower.includes("economy") ||
    lower.includes("quantitative") ||
    lower.includes("numerik") ||
    lower.includes("algebra") ||
    lower.includes("aljabar")
  ) {
    return "c-emerald";
  }
  if (
    lower.includes("english") ||
    lower.includes("verbal") ||
    lower.includes("reading") ||
    lower.includes("grammar")
  ) {
    return "c-wine";
  }
  if (phaseNumber === 4) return "c-red";
  if (phaseNumber === 3) return "c-plum";
  if (phaseNumber === 2) return "c-emerald";
  return "c-navy";
}

type PrepTab = "roadmap" | "calendar" | "cpns2026" | "tracker";

export const PreparationWorkstationView: React.FC<PreparationWorkstationViewProps> = ({
  onLaunchExercise,
  onLaunchAssessment,
  onOpenArtifact,
  initialTab,
  initialSkd = null,
}) => {
  const { profile } = useAuth();
  const { roadmap, preparation, updatePreparation } = useKarirfyData();

  const [tab, setTab] = useState<PrepTab>(initialTab ?? "roadmap");

  useEffect(() => {
    if (initialTab) setTab(initialTab);
  }, [initialTab]);

  // Job Application Tracker Form State
  const [inst, setInst] = useState("");
  const [role, setRole] = useState("");
  const [stage, setStage] = useState<ApplicationStage>("Persiapan");
  const [nextDate, setNextDate] = useState("");

  const applications = preparation.applications ?? [];

  const handleAddApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inst.trim() || !role.trim()) return;
    const entry = {
      id: createApplicationId(applications),
      institution: inst.trim(),
      roleTitle: role.trim(),
      track: getStudyTrack(profile.careerGoal),
      stage,
      nextDate: nextDate || new Date().toISOString().slice(0, 10),
      notes: "",
      updatedAt: new Date().toISOString(),
    };
    updatePreparation({
      ...preparation,
      applications: upsertJobApplication(applications, entry),
    });
    setInst("");
    setRole("");
    setNextDate("");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">
            Rencana Belajar, Kalkulator CPNS 2026 &amp; Tracker Lamaran
          </h1>
          <p className="text-xs text-[var(--text-tertiary)] mt-1">
            {roadmap.trackTitle} · {roadmap.overallProgressPct}% penguasaan kurikulum
          </p>
        </div>

        {/* Strictly Monochrome Segmented Switcher */}
        <div className="apple-segmented-track flex-wrap">
          {[
            { id: "roadmap" as const, label: "Kurikulum 4 Fase", icon: CalendarClock },
            { id: "calendar" as const, label: "Kalender Seleksi", icon: CalendarDays },
            { id: "cpns2026" as const, label: "Kalkulator CPNS 2026", icon: Calculator },
            { id: "tracker" as const, label: "Tracker Lamaran", icon: Briefcase },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  "apple-segmented-btn flex items-center gap-1.5",
                  tab === item.id && "apple-segmented-btn-active",
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {tab === "calendar" && (
        <WebSelectionCalendar
          preparation={preparation}
          defaultTrack={getStudyTrack(profile.careerGoal)}
          onUpdatePreparation={updatePreparation}
        />
      )}

      {tab === "roadmap" && (
        <div className="space-y-5">
          {/* Curriculum Progress Hero Gradient Glass Banner */}
          <section
            className={cn(
              profile.careerGoal === "CPNS" || profile.careerGoal === "Kedinasan"
                ? "c-red"
                : "c-navy",
              "p-5 lg:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4",
            )}
          >
            <div className="space-y-1.5 min-w-0">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 text-[10px] font-bold uppercase tracking-wider text-white">
                <span>Fase Aktif 0{roadmap.activePhaseNumber}</span>
                <span>·</span>
                <span>
                  {roadmap.masteredModulesCount}/{roadmap.totalModulesCount} Modul Tuntas
                </span>
              </div>
              <h2 className="text-lg font-bold text-white leading-tight">{roadmap.trackTitle}</h2>
              <p className="text-xs text-white/80 max-w-2xl">{roadmap.trackSubtitle}</p>
              <div className="w-full max-w-md h-1.5 rounded-full bg-white/20 overflow-hidden mt-2">
                <div
                  className="h-full rounded-full bg-white transition-all duration-300"
                  style={{ width: `${Math.min(100, Math.max(0, roadmap.overallProgressPct))}%` }}
                />
              </div>
            </div>

            {roadmap.nextModule && (
              <button
                type="button"
                onClick={() => {
                  const mod = roadmap.nextModule;
                  if (mod.kind === "assessment") onLaunchAssessment(mod.targetCategory);
                  else if (mod.kind === "exercise") onLaunchExercise(mod.targetCategory);
                  else if (mod.kind === "artifact") onOpenArtifact?.(mod.artifactId);
                }}
                className="px-4 py-2.5 rounded-full bg-white text-[#121212] hover:bg-white/90 text-xs font-bold inline-flex items-center gap-2 shrink-0 self-start md:self-center shadow-sm"
              >
                <Play className="w-3.5 h-3.5" />
                <span>
                  {roadmap.nextModule.kind === "artifact" ? "Baca" : "Lanjut"}:{" "}
                  {roadmap.nextModule.title}
                </span>
              </button>
            )}
          </section>

          {roadmap.phases.map((phase) => (
            <section key={phase.phaseNumber} className="space-y-3">
              <div className="flex items-center justify-between gap-2 px-1">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                    Fase 0{phase.phaseNumber}
                  </div>
                  <h2 className="text-base font-bold text-[var(--text-primary)]">{phase.title}</h2>
                  <p className="text-xs text-[var(--text-tertiary)]">{phase.subtitle}</p>
                </div>
                <span className="px-3 py-1 rounded-full apple-sub-box text-xs font-bold text-[var(--text-primary)] shrink-0">
                  {phase.progressPct}%
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {phase.modules.map((mod) => {
                  const cardVariant = resolveRoadmapCardVariant(
                    mod.kind,
                    mod.targetCategory,
                    phase.phaseNumber,
                  );
                  return (
                    <article
                      key={mod.id}
                      className={cn(cardVariant, "p-5 flex flex-col justify-between gap-4")}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-white/80">
                          <span className="px-2 py-0.5 rounded-full bg-white/15 text-white">
                            {MODULE_KIND_LABEL[mod.kind]}
                          </span>
                          <span className="inline-flex items-center gap-1 text-white/90">
                            {mod.status === "mastered" && <CheckCircle2 className="w-3 h-3" />}
                            {mod.status === "mastered"
                              ? "Tuntas"
                              : mod.status === "reinforce"
                                ? "Perkuat"
                                : "Terjadwal"}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-white mt-2.5 leading-snug">
                          {mod.title}
                        </h3>
                        <p className="text-xs text-white/80 mt-1.5 line-clamp-2 leading-relaxed">
                          {mod.subtitle}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/15">
                        <span className="text-[11px] font-medium text-white/80">
                          {mod.bestScore !== null ? `Terbaik ${mod.bestScore}%` : "Belum dikerjakan"}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            if (mod.kind === "assessment") onLaunchAssessment(mod.targetCategory);
                            else if (mod.kind === "exercise") onLaunchExercise(mod.targetCategory);
                            else if (mod.kind === "artifact") onOpenArtifact?.(mod.artifactId);
                          }}
                          className="px-3.5 py-1.5 rounded-full bg-white text-[#121212] hover:bg-white/90 text-xs font-bold inline-flex items-center gap-1.5 transition-opacity"
                        >
                          <Play className="w-3 h-3" />
                          <span>{mod.kind === "artifact" ? "Baca" : "Mulai"}</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      {tab === "cpns2026" && <Cpns2026ScoreSimulator initialSkd={initialSkd} />}

      {tab === "tracker" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <form onSubmit={handleAddApplication} className="lg:col-span-4 apple-card p-5 space-y-3 h-fit">
            <h2 className="text-sm font-bold text-[var(--text-primary)]">
              Tambah Lamaran / Instansi
            </h2>
            <input
              type="text"
              required
              aria-label="Nama instansi atau perusahaan"
              value={inst}
              onChange={(e) => setInst(e.target.value)}
              placeholder="Instansi / Perusahaan (mis. Kemenkeu)"
              className="w-full px-3.5 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
            />
            <input
              type="text"
              required
              aria-label="Jabatan atau formasi sasaran"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Jabatan / Formasi"
              className="w-full px-3.5 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
            />
            <select
              aria-label="Tahap lamaran"
              value={stage}
              onChange={(e) => setStage(e.target.value as ApplicationStage)}
              className="w-full px-3.5 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
            >
              {APPLICATION_STAGES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <input
              type="date"
              aria-label="Jadwal tahapan berikutnya"
              value={nextDate}
              onChange={(e) => setNextDate(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center justify-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Simpan ke Tracker</span>
            </button>
          </form>

          <div className="lg:col-span-8 apple-card p-5 space-y-3">
            <h2 className="text-sm font-bold text-[var(--text-primary)]">
              Daftar Lamaran Aktif ({applications.length})
            </h2>
            {applications.length === 0 ? (
              <div className="apple-sub-box p-6 text-center text-xs text-[var(--text-tertiary)]">
                Belum ada instansi dicatat. Tambahkan formasi atau program beasiswa sasaran Anda.
              </div>
            ) : (
              <div className="space-y-2">
                {applications.map((app) => (
                  <div
                    key={app.id}
                    className="apple-sub-box p-3.5 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[var(--text-primary)]">
                        {app.institution} · {app.roleTitle}
                      </div>
                      <div className="text-[11px] text-[var(--text-tertiary)]">
                        Jalur {app.track} · Jadwal berikutnya: {app.nextDate}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        aria-label={`Ubah tahap lamaran ${app.institution}`}
                        value={app.stage}
                        onChange={(e) =>
                          updatePreparation({
                            ...preparation,
                            applications: upsertJobApplication(applications, {
                              ...app,
                              stage: e.target.value as ApplicationStage,
                              updatedAt: new Date().toISOString(),
                            }),
                          })
                        }
                        className="px-2.5 py-1.5 rounded-full apple-sub-box text-[11px] font-semibold text-[var(--text-primary)]"
                      >
                        {APPLICATION_STAGES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        aria-label={`Hapus lamaran ${app.institution}`}
                        onClick={() =>
                          updatePreparation({
                            ...preparation,
                            applications: removeJobApplication(applications, app.id),
                          })
                        }
                        className="inner-pseudo-glass w-8 h-8 rounded-full flex items-center justify-center text-[var(--text-tertiary)] hover:text-red-500"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
