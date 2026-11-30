import React, { useState } from "react";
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
}

const MODULE_KIND_LABEL = {
  artifact: "Bacaan",
  exercise: "Latihan",
  assessment: "Simulasi",
} as const;

type PrepTab = "roadmap" | "calendar" | "cpns2026" | "tracker";

export const PreparationWorkstationView: React.FC<PreparationWorkstationViewProps> = ({
  onLaunchExercise,
  onLaunchAssessment,
  onOpenArtifact,
}) => {
  const { profile } = useAuth();
  const { roadmap, preparation, updatePreparation } = useKarirfyData();

  const [tab, setTab] = useState<PrepTab>("roadmap");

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
        <div className="space-y-4">
          {roadmap.phases.map((phase) => (
            <section key={phase.phaseNumber} className="apple-card p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                    Fase 0{phase.phaseNumber}
                  </div>
                  <h2 className="text-base font-bold text-[var(--text-primary)]">{phase.title}</h2>
                  <p className="text-xs text-[var(--text-tertiary)]">{phase.subtitle}</p>
                </div>
                <span className="px-3 py-1 rounded-full apple-sub-box text-xs font-bold text-[var(--text-primary)]">
                  {phase.progressPct}%
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {phase.modules.map((mod) => (
                  <div
                    key={mod.id}
                    className="apple-sub-box p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                        <span>{MODULE_KIND_LABEL[mod.kind]}</span>
                        <span className="inline-flex items-center gap-1">
                          {mod.status === "mastered" && <CheckCircle2 className="w-3 h-3" />}
                          {mod.status === "mastered"
                            ? "Tuntas"
                            : mod.status === "reinforce"
                              ? "Perkuat"
                              : "Terjadwal"}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-[var(--text-primary)] mt-1">
                        {mod.title}
                      </h3>
                      <p className="text-[11px] text-[var(--text-tertiary)] mt-1 line-clamp-2">
                        {mod.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[var(--glass-border)]">
                      <span className="text-[11px] text-[var(--text-tertiary)]">
                        {mod.bestScore !== null ? `Terbaik ${mod.bestScore}%` : "Belum dikerjakan"}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          if (mod.kind === "assessment") onLaunchAssessment(mod.targetCategory);
                          else if (mod.kind === "exercise") onLaunchExercise(mod.targetCategory);
                          else if (mod.kind === "artifact") onOpenArtifact?.(mod.artifactId);
                        }}
                        className="px-3 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] font-bold inline-flex items-center gap-1"
                      >
                        <Play className="w-3 h-3" />
                        <span>{mod.kind === "artifact" ? "Baca" : "Mulai"}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {tab === "cpns2026" && <Cpns2026ScoreSimulator />}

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
