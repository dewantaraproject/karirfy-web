import React, { useEffect, useMemo, useState } from "react";
import { Check, CheckCircle2, Copy, Download, Mic, Sparkles } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { EMPTY_CV, getActiveCvVersion, loadCvCollection, type CvDraft } from "../../lib/cv";
import {
  buildContributionEssayOutline,
  buildStarStoriesFromCv,
  countWords,
  ESSAY_RUBRIC_CRITERIA,
  loadStarStudioState,
  saveStarStudioState,
  STAR_PROMPTS_BY_TRACK,
  type StarStoryDraft,
  type StarStudioSavedState,
} from "../../lib/interviewStar";
import { getStudyTrack } from "../../lib/studyPreparation";
import { scheduleStudyVaultPush, VAULT_PULLED_EVENT } from "../../lib/studyVaultSyncService";
import { cn } from "../../lib/utils";

function readActiveCvDraft(): CvDraft {
  const col = loadCvCollection();
  return getActiveCvVersion(col)?.draft ?? EMPTY_CV;
}

export const StarStudioView: React.FC = () => {
  const { userId, profile } = useAuth();
  const track = getStudyTrack(profile.careerGoal);
  const [state, setState] = useState<StarStudioSavedState>(() => loadStarStudioState());
  const [activeCv, setActiveCv] = useState<CvDraft>(() => readActiveCvDraft());
  const [selectedPromptIdx, setSelectedPromptIdx] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const [essayCopied, setEssayCopied] = useState(false);
  const [selectedCvStoryIdx, setSelectedCvStoryIdx] = useState(0);
  const [confirmOverwrite, setConfirmOverwrite] = useState<StarStoryDraft | null>(null);

  const prompts = STAR_PROMPTS_BY_TRACK[track] ?? STAR_PROMPTS_BY_TRACK.CPNS;
  const activePrompt = prompts[selectedPromptIdx] || prompts[0];

  useEffect(() => {
    const onVaultPulled = () => {
      setState(loadStarStudioState());
      setActiveCv(readActiveCvDraft());
    };
    window.addEventListener(VAULT_PULLED_EVENT, onVaultPulled);
    return () => window.removeEventListener(VAULT_PULLED_EVENT, onVaultPulled);
  }, []);

  const cvStories = useMemo(() => buildStarStoriesFromCv(activeCv, track), [activeCv, track]);
  const outline = useMemo(() => buildContributionEssayOutline(activeCv, track), [activeCv, track]);

  const currentStory: StarStoryDraft = state.stories[activePrompt] ?? {
    id: `story-${selectedPromptIdx}`,
    sourceTitle: track,
    sourceOrg: "Karirfy",
    question: activePrompt,
    situation: "",
    task: "",
    action: "",
    result: "",
  };

  const totalEssayWords = useMemo(
    () =>
      outline.reduce(
        (sum, sec) => sum + countWords(state.essaySections[sec.id] ?? sec.draft),
        0,
      ),
    [outline, state.essaySections],
  );

  const persist = (next: StarStudioSavedState) => {
    setState(next);
    saveStarStudioState(next);
    if (userId) scheduleStudyVaultPush(userId, 800);
  };

  const formatStarScript = () =>
    [
      `Naskah Wawancara STAR (${track})`,
      `Pertanyaan: ${activePrompt}`,
      "",
      `[Situation]\n${currentStory.situation || "-"}`,
      "",
      `[Task]\n${currentStory.task || "-"}`,
      "",
      `[Action]\n${currentStory.action || "-"}`,
      "",
      `[Result]\n${currentStory.result || "-"}`,
    ].join("\n");

  const formatEssayScript = () =>
    [
      track === "Beasiswa LPDP"
        ? "Outline Esai Kontribusi Indonesia (LPDP)"
        : `Outline Pernyataan Motivasi & Kontribusi (${track})`,
      `Total kata: ${totalEssayWords} kata`,
      "",
      ...outline.flatMap((sec) => [
        sec.heading,
        state.essaySections[sec.id] ?? sec.draft,
        "",
      ]),
    ].join("\n");

  const handleCopyScript = async () => {
    try {
      await navigator.clipboard.writeText(formatStarScript());
      setCopiedNotice(true);
      window.setTimeout(() => setCopiedNotice(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleCopyEssay = async () => {
    try {
      await navigator.clipboard.writeText(formatEssayScript());
      setEssayCopied(true);
      window.setTimeout(() => setEssayCopied(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const downloadPlainText = (text: string, filename: string) => {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
  };

  const updateStoryField = (
    field: "situation" | "task" | "action" | "result",
    value: string,
  ) => {
    persist({
      ...state,
      stories: {
        ...state.stories,
        [activePrompt]: { ...currentStory, [field]: value },
      },
    });
  };

  const applyCvStory = (chosen: StarStoryDraft) => {
    setConfirmOverwrite(null);
    persist({
      ...state,
      stories: {
        ...state.stories,
        [activePrompt]: { ...chosen, question: activePrompt },
      },
    });
  };

  const generateFromCv = () => {
    const chosen = cvStories[selectedCvStoryIdx] ?? cvStories[0];
    if (!chosen) return;
    const hasExisting = Boolean(
      currentStory.situation.trim() ||
        currentStory.task.trim() ||
        currentStory.action.trim() ||
        currentStory.result.trim(),
    );
    if (hasExisting) {
      setConfirmOverwrite(chosen);
      return;
    }
    applyCvStory(chosen);
  };

  const toggleRubric = (criterion: string) => {
    const has = state.rubricChecks.includes(criterion);
    const rubricChecks = has
      ? state.rubricChecks.filter((x) => x !== criterion)
      : [...state.rubricChecks, criterion];
    persist({ ...state, rubricChecks });
  };

  const essayTitle =
    track === "Beasiswa LPDP"
      ? "Outline Esai Kontribusi Indonesia"
      : `Outline Pernyataan Motivasi & Kontribusi · ${track}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">
            Interview STAR &amp; Essay Studio · {track}
          </h1>
          <p className="text-xs text-[var(--text-tertiary)] mt-1">
            Susun kerangka wawancara Situation, Task, Action, Result dan garis besar esai kontribusi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void handleCopyScript()}
            className="inner-pseudo-glass px-3.5 py-2 rounded-full text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5"
          >
            {copiedNotice ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedNotice ? "Tersalin" : "Salin Naskah STAR"}</span>
          </button>
          <button
            type="button"
            onClick={() =>
              downloadPlainText(
                formatStarScript(),
                `karirfy-star-${track.toLowerCase().replace(/\s+/g, "-")}.txt`,
              )
            }
            className="inner-pseudo-glass px-3.5 py-2 rounded-full text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Unduh STAR .TXT</span>
          </button>
          {cvStories.length > 1 && (
            <select
              aria-label="Pilih cerita pengalaman dari Studio CV ATS"
              value={Math.min(selectedCvStoryIdx, cvStories.length - 1)}
              onChange={(e) => setSelectedCvStoryIdx(Number(e.target.value))}
              className="px-3 py-2 rounded-full apple-sub-box text-xs font-semibold text-[var(--text-primary)]"
            >
              {cvStories.map((st, i) => (
                <option key={st.id} value={i}>
                  Cerita #{i + 1}: {st.sourceTitle}
                </option>
              ))}
            </select>
          )}
          <button
            type="button"
            onClick={generateFromCv}
            className="px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ekstrak Cerita dari Studio CV</span>
          </button>
        </div>
      </div>

      {confirmOverwrite && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs text-amber-700 dark:text-amber-300">
          <span>
            Kolom STAR untuk pertanyaan ini sudah terisi. Timpa dengan cerita{" "}
            <strong>{confirmOverwrite.sourceTitle}</strong> dari Studio CV ATS?
          </span>
          <div className="flex items-center justify-end gap-2 shrink-0 flex-nowrap">
            <button
              type="button"
              onClick={() => setConfirmOverwrite(null)}
              className="inner-pseudo-glass px-3 py-1 rounded-full text-[11px] font-semibold text-[var(--text-primary)] whitespace-nowrap shrink-0"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={() => applyCvStory(confirmOverwrite)}
              className="px-3 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] font-bold whitespace-nowrap shrink-0"
            >
              Ya, Timpa
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 apple-card p-5 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-primary)]">
            <Mic className="w-4 h-4" />
            <span>Pilih Pertanyaan Panelis</span>
          </div>

          <div className="space-y-1.5">
            {prompts.map((p, idx) => (
              <button
                key={p}
                type="button"
                onClick={() => {
                  setSelectedPromptIdx(idx);
                  setConfirmOverwrite(null);
                }}
                className={cn(
                  "w-full p-3 rounded-xl text-left text-xs border transition-all",
                  idx === selectedPromptIdx
                    ? "bg-[var(--accent)] text-[var(--accent-ink)] font-semibold border-transparent"
                    : "apple-sub-box text-[var(--text-secondary)]",
                )}
              >
                {p}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {(
              [
                ["situation", "Situation (Konteks & Tantangan)"],
                ["task", "Task (Peran & Tanggung Jawab)"],
                ["action", "Action (Langkah Spesifik)"],
                ["result", "Result (Dampak Terukur)"],
              ] as const
            ).map(([field, label]) => {
              const fieldId = `star-${field}-${selectedPromptIdx}`;
              return (
                <div key={field}>
                  <label
                    htmlFor={fieldId}
                    className="block text-[11px] font-semibold text-[var(--text-tertiary)] mb-1"
                  >
                    {label}
                  </label>
                  <textarea
                    id={fieldId}
                    rows={4}
                    value={currentStory[field]}
                    onChange={(e) => updateStoryField(field, e.target.value)}
                    className="w-full p-3 rounded-xl apple-sub-box text-xs text-[var(--text-primary)] focus:outline-none"
                    placeholder={`Tulis ${label}...`}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="apple-card p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-[var(--text-primary)]">{essayTitle}</h2>
                <p className="text-[11px] text-[var(--text-tertiary)] amount">
                  Total {totalEssayWords} kata
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => void handleCopyEssay()}
                  className="inner-pseudo-glass px-2.5 py-1 rounded-full text-[11px] font-semibold text-[var(--text-primary)] inline-flex items-center gap-1"
                >
                  {essayCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{essayCopied ? "Tersalin" : "Salin Esai"}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadPlainText(
                      formatEssayScript(),
                      `karirfy-esai-${track.toLowerCase().replace(/\s+/g, "-")}.txt`,
                    )
                  }
                  className="inner-pseudo-glass px-2.5 py-1 rounded-full text-[11px] font-semibold text-[var(--text-primary)] inline-flex items-center gap-1"
                >
                  <Download className="w-3 h-3" />
                  <span>.TXT</span>
                </button>
              </div>
            </div>
            <div className="space-y-2.5">
              {outline.map((sec) => {
                const text = state.essaySections[sec.id] ?? sec.draft;
                const secId = `essay-${sec.id}`;
                return (
                  <div key={sec.id} className="apple-sub-box p-3 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-bold text-[var(--text-primary)]">
                      <label htmlFor={secId}>{sec.heading}</label>
                      <span className="text-[var(--text-tertiary)] amount">
                        {countWords(text)} kata
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--text-tertiary)]">{sec.prompt}</p>
                    <textarea
                      id={secId}
                      rows={3}
                      value={text}
                      onChange={(e) =>
                        persist({
                          ...state,
                          essaySections: { ...state.essaySections, [sec.id]: e.target.value },
                        })
                      }
                      className="w-full p-2.5 rounded-xl bg-transparent border border-[var(--glass-border)] text-xs text-[var(--text-primary)]"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="apple-card p-5 space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                Daftar Periksa Rubrik Esai ({track})
              </h2>
              <span className="text-[11px] font-semibold text-[var(--text-secondary)] amount">
                {state.rubricChecks.length}/{ESSAY_RUBRIC_CRITERIA.length}
              </span>
            </div>
            {ESSAY_RUBRIC_CRITERIA.map((criterion) => {
              const checked = state.rubricChecks.includes(criterion);
              return (
                <button
                  key={criterion}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => toggleRubric(criterion)}
                  className={cn(
                    "w-full apple-sub-box p-2.5 flex items-center gap-2 text-left text-xs border transition-colors",
                    checked
                      ? "border-emerald-500/35 bg-emerald-500/10"
                      : "border-transparent",
                  )}
                >
                  <CheckCircle2
                    className={cn(
                      "w-4 h-4 shrink-0",
                      checked
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-[var(--text-tertiary)]",
                    )}
                  />
                  <span
                    className={
                      checked
                        ? "text-emerald-700 dark:text-emerald-300 font-medium"
                        : "text-[var(--text-primary)]"
                    }
                  >
                    {criterion}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
