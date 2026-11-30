import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  Eye,
  FileCode2,
  FilePlus2,
  FileText,
  Pencil,
  Plus,
  ScanText,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import {
  CV_TEMPLATES,
  createCvVersion,
  deleteCvVersion,
  EMPTY_CV,
  EMPTY_CV_ENTRY,
  getActiveCvVersion,
  getCvColumns,
  getCvDocument,
  getCvFilename,
  getCvReadingOrder,
  loadCvCollection,
  MAX_CV_VERSIONS,
  renameCvVersion,
  saveCvCollection,
  selectActiveCvVersion,
  updateActiveCvDraft,
  type CvCollectionState,
  type CvDraft,
  type CvEntry,
  type CvSection,
  type CvTemplate,
} from "../../lib/cv";
import { deliverCvFile, prepareCvPhoto } from "../../lib/cvFiles";
import {
  analyzeCvMatch,
  CV_MATCH_TARGETS,
  resolveDefaultCvMatchTarget,
  type CvMatchTarget,
} from "../../lib/cvMatcher";
import { cn } from "../../lib/utils";
import { useAuth } from "../../contexts/AuthContext";
import {
  scheduleStudyVaultPush,
  VAULT_PULLED_EVENT,
} from "../../lib/studyVaultSyncService";

const SAMPLE_PRESETS: Array<{ key: CvTemplate; label: string }> = [
  { key: "professional", label: "Profesional ATS" },
  { key: "bumn_akhlak", label: "BUMN & ODP" },
  { key: "lpdp_scholar", label: "Beasiswa LPDP" },
];

function hasSubstantialDraftContent(draft: CvDraft): boolean {
  return Boolean(
    draft.name.trim() ||
      draft.profile.trim() ||
      draft.skills.trim() ||
      draft.experience.some((e) => e.title.trim() || e.organization.trim() || e.details.trim()) ||
      draft.education.some((e) => e.title.trim() || e.organization.trim()) ||
      draft.projects.some((e) => e.title.trim() || e.details.trim()),
  );
}

export const CvStudioWorkstationView: React.FC = () => {
  const { userId, profile } = useAuth();
  const [collection, setCollection] = useState<CvCollectionState>(() => loadCvCollection());
  const [exporting, setExporting] = useState<"pdf" | "docx" | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const [loadingSample, setLoadingSample] = useState<CvTemplate | null>(null);
  const [pendingSampleKey, setPendingSampleKey] = useState<CvTemplate | null>(null);
  const [previewMode, setPreviewMode] = useState<"layout" | "ats">("layout");
  const [extraSectionsOpen, setExtraSectionsOpen] = useState(false);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameDraft, setRenameDraft] = useState("");
  const [matchTarget, setMatchTarget] = useState<CvMatchTarget>(() =>
    resolveDefaultCvMatchTarget(profile.careerGoal),
  );
  const [customJobText, setCustomJobText] = useState("");
  const [photoError, setPhotoError] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onVaultPulled = () => setCollection(loadCvCollection());
    window.addEventListener(VAULT_PULLED_EVENT, onVaultPulled);
    return () => window.removeEventListener(VAULT_PULLED_EVENT, onVaultPulled);
  }, []);

  const activeVersion = getActiveCvVersion(collection);
  const draft: CvDraft = activeVersion?.draft ?? EMPTY_CV;
  const templateMeta = CV_TEMPLATES[draft.template] ?? CV_TEMPLATES.professional;
  const atVersionLimit = collection.items.length >= MAX_CV_VERSIONS;

  const commitCollection = (next: CvCollectionState) => {
    setCollection(next);
    saveCvCollection(next);
    if (userId) scheduleStudyVaultPush(userId, 900);
  };

  const patchDraft = (patch: Partial<CvDraft>) => {
    const nextDraft = { ...draft, ...patch };
    commitCollection(updateActiveCvDraft(collection, nextDraft));
  };

  const cvDoc = useMemo(() => getCvDocument(draft), [draft]);
  const cvCols = useMemo(() => getCvColumns(cvDoc), [cvDoc]);
  const atsReadingOrder = useMemo(() => getCvReadingOrder(cvDoc), [cvDoc]);
  const matchResult = useMemo(
    () => analyzeCvMatch(draft, matchTarget, customJobText),
    [draft, matchTarget, customJobText],
  );

  const filledExtraCount = useMemo(() => {
    let count = 0;
    if (draft.projects.length > 0) count += 1;
    if (draft.certifications.trim()) count += 1;
    if (draft.publications.trim()) count += 1;
    if (draft.achievements.trim()) count += 1;
    if (draft.interests.trim()) count += 1;
    return count;
  }, [draft.projects.length, draft.certifications, draft.publications, draft.achievements, draft.interests]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setPhotoError(null);
    try {
      const dataUrl = await prepareCvPhoto(file);
      patchDraft({ photo: dataUrl });
    } catch (err) {
      setPhotoError(err instanceof Error ? err.message : "Gagal memproses pasfoto.");
    }
  };

  const applySampleTemplate = async (key: CvTemplate) => {
    setLoadingSample(key);
    setPendingSampleKey(null);
    try {
      const { cvSamples } = await import("../../data/cvSamples");
      const sampleDraft = cvSamples[key];
      if (sampleDraft) {
        patchDraft({ ...sampleDraft, photo: draft.photo });
      }
    } finally {
      setLoadingSample(null);
    }
  };

  const requestLoadSample = (key: CvTemplate) => {
    if (hasSubstantialDraftContent(draft)) {
      setPendingSampleKey(key);
      return;
    }
    void applySampleTemplate(key);
  };

  const appendKeywordToSkills = (kw: string) => {
    const existing = draft.skills.trim();
    if (existing.toLowerCase().includes(kw.toLowerCase())) return;
    patchDraft({ skills: existing ? `${existing}, ${kw}` : kw });
  };

  const handleExport = async (format: "pdf" | "docx") => {
    setExporting(format);
    setExportError(null);
    try {
      const { exportCv } = await import("../../lib/cvExport");
      const blob = await exportCv(cvDoc, format);
      await deliverCvFile(blob, getCvFilename(cvDoc.name || "Kandidat", format), () => true);
    } catch (err) {
      setExportError(
        err instanceof Error
          ? err.message
          : `Gagal mengekspor dokumen ${format.toUpperCase()}. Coba lagi.`,
      );
    } finally {
      setExporting(null);
    }
  };

  const updateListEntry = (
    field: "experience" | "education" | "projects",
    idx: number,
    patch: Partial<CvEntry>,
  ) => {
    const next = [...draft[field]];
    next[idx] = { ...next[idx], ...patch };
    patchDraft({ [field]: next });
  };

  const removeListEntry = (field: "experience" | "education" | "projects", idx: number) => {
    patchDraft({ [field]: draft[field].filter((_, i) => i !== idx) });
  };

  const renderSectionPreview = (section: CvSection, inverse = false) => (
    <section key={section.label} className="space-y-2">
      <h3
        className={cn(
          "text-[11px] font-bold uppercase tracking-wider pb-1 border-b",
          inverse ? "text-white border-white/25" : "border-zinc-200",
        )}
        style={inverse ? undefined : { color: cvDoc.layout === "yellow" ? "#272727" : cvDoc.color }}
      >
        {section.label}
      </h3>
      {section.blocks.map((blk, i) => (
        <div key={i} className="space-y-0.5 text-xs">
          {(blk.title || blk.organization || blk.period) && (
            <div
              className={cn(
                "flex flex-wrap justify-between gap-2 font-bold",
                inverse ? "text-white" : "text-zinc-900",
              )}
            >
              <span>
                {blk.title}
                {blk.organization ? ` · ${blk.organization}` : ""}
              </span>
              {blk.period && (
                <span
                  className={cn(
                    "font-normal text-[11px]",
                    inverse ? "text-white/75" : "text-zinc-500",
                  )}
                >
                  {blk.period}
                </span>
              )}
            </div>
          )}
          {blk.lines.map((line, li) => (
            <p
              key={li}
              className={cn("leading-relaxed", inverse ? "text-white/85" : "text-zinc-700")}
            >
              {section.bullets ? `• ${line}` : line}
            </p>
          ))}
        </div>
      ))}
    </section>
  );

  const isSplitLayout =
    cvDoc.layout === "navy" || cvDoc.layout === "yellow" || cvDoc.layout === "portfolio";
  const isBandHeader = cvDoc.layout === "band";
  const isCenteredHeader =
    cvDoc.layout === "center" || cvDoc.layout === "consulting" || cvDoc.layout === "serif_ats";
  const isSerifLayout = cvDoc.layout === "serif_ats" || cvDoc.layout === "editorial";

  return (
    <div className="space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">
            Studio CV ATS Gratis · {Object.keys(CV_TEMPLATES).length} Template Siap Pakai
          </h1>
          <p className="text-xs text-[var(--text-tertiary)] mt-1">
            Edit seluruh 10 bagian CV bersebelahan dengan pratinjau kertas A4 dan unduh PDF / DOCX bersih.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={atVersionLimit}
            title={
              atVersionLimit
                ? `Batas maksimum ${MAX_CV_VERSIONS} versi tercapai. Hapus versi lama untuk menambah.`
                : "Simpan salinan versi baru"
            }
            onClick={() =>
              commitCollection(
                createCvVersion(collection, {
                  title: `Versi ${(collection.items.length || 0) + 1}`,
                  draft,
                }),
              )
            }
            className="inner-pseudo-glass px-3.5 py-2 rounded-full text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5 disabled:opacity-45"
          >
            <FilePlus2 className="w-3.5 h-3.5" />
            <span>
              Simpan Versi Baru ({collection.items.length}/{MAX_CV_VERSIONS})
            </span>
          </button>

          <button
            type="button"
            disabled={exporting !== null}
            onClick={() => void handleExport("docx")}
            className="inner-pseudo-glass px-4 py-2 rounded-full text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5 disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{exporting === "docx" ? "Memproses..." : "Unduh DOCX"}</span>
          </button>

          <button
            type="button"
            disabled={exporting !== null}
            onClick={() => void handleExport("pdf")}
            className="px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-50"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{exporting === "pdf" ? "Memproses..." : "Unduh PDF"}</span>
          </button>
        </div>
      </div>

      {exportError && (
        <div
          role="alert"
          className="apple-card p-3.5 border border-red-500/35 bg-red-500/10 flex items-center justify-between gap-3 text-xs text-red-600 dark:text-red-400"
        >
          <span className="inline-flex items-center gap-2 font-medium">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{exportError}</span>
          </span>
          <button
            type="button"
            onClick={() => setExportError(null)}
            aria-label="Tutup pesan gagal ekspor"
            className="p-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Saved Versions + Sample Loader Bar */}
      <div className="space-y-2.5 apple-sub-box p-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            {collection.items.map((ver) => (
              <div key={ver.id} className="inline-flex items-center gap-1">
                {renamingId === ver.id ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      commitCollection(renameCvVersion(collection, ver.id, renameDraft));
                      setRenamingId(null);
                    }}
                    className="inline-flex items-center gap-1"
                  >
                    <input
                      type="text"
                      value={renameDraft}
                      onChange={(e) => setRenameDraft(e.target.value)}
                      onKeyDown={(e) => e.key === "Escape" && setRenamingId(null)}
                      aria-label="Ubah nama versi CV"
                      className="px-2.5 py-1 rounded-full bg-black/10 dark:bg-white/10 text-xs text-[var(--text-primary)] w-36 focus:outline-none"
                      autoFocus
                    />
                    <button
                      type="submit"
                      aria-label="Simpan nama versi"
                      className="p-1 text-emerald-600 dark:text-emerald-400"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setRenamingId(null)}
                      aria-label="Batal ubah nama versi"
                      className="p-1 text-[var(--text-tertiary)]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </form>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => commitCollection(selectActiveCvVersion(collection, ver.id))}
                      className={cn(
                        "px-3 py-1 rounded-full text-xs font-semibold",
                        ver.id === activeVersion?.id
                          ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                          : "inner-pseudo-glass text-[var(--text-secondary)]",
                      )}
                    >
                      {ver.title}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRenamingId(ver.id);
                        setRenameDraft(ver.title);
                      }}
                      className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] p-1"
                      aria-label={`Ubah nama ${ver.title}`}
                      title="Ubah nama versi"
                    >
                      <Pencil className="w-3 h-3" />
                    </button>
                    {collection.items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => commitCollection(deleteCvVersion(collection, ver.id))}
                        className="text-[var(--text-tertiary)] hover:text-red-500 p-1"
                        aria-label={`Hapus ${ver.title}`}
                        title="Hapus versi"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] text-[var(--text-tertiary)] mr-1">Muat Contoh:</span>
            {SAMPLE_PRESETS.map((sample) => (
              <button
                key={sample.key}
                type="button"
                disabled={loadingSample !== null}
                onClick={() => requestLoadSample(sample.key)}
                className="inner-pseudo-glass px-2.5 py-1 rounded-full text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-50"
              >
                {loadingSample === sample.key ? "Memuat..." : sample.label}
              </button>
            ))}
          </div>
        </div>

        {pendingSampleKey && (
          <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs text-amber-700 dark:text-amber-300">
            <span>
              Muat contoh <strong>{CV_TEMPLATES[pendingSampleKey]?.label}</strong> akan menimpa isi draf aktif saat ini. Lanjutkan?
            </span>
            <div className="flex items-center justify-end gap-2 shrink-0 flex-nowrap">
              <button
                type="button"
                onClick={() => setPendingSampleKey(null)}
                className="inner-pseudo-glass px-3 py-1 rounded-full text-[11px] font-semibold text-[var(--text-primary)] whitespace-nowrap shrink-0"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => void applySampleTemplate(pendingSampleKey)}
                className="px-3 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] font-bold whitespace-nowrap shrink-0"
              >
                Ya, Timpa Draf
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Desktop Split-View Editor + Live Paper Preview */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left Form Editor */}
        <div className="xl:col-span-6 space-y-4">
          {/* ATS & Lowongan Job Matcher Card */}
          <div className="apple-card p-5 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ScanText className="w-4 h-4 text-[var(--text-primary)]" />
                <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                  Skor Kecocokan ATS &amp; Lowongan
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <select
                  aria-label="Target seleksi CV Matcher"
                  value={matchTarget}
                  onChange={(e) => setMatchTarget(e.target.value as CvMatchTarget)}
                  className="px-2.5 py-1 rounded-full apple-sub-box text-[11px] font-semibold text-[var(--text-primary)] bg-transparent focus:outline-none"
                >
                  {CV_MATCH_TARGETS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <span className="px-3 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold amount">
                  {matchResult.overallScore}/100
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { label: "Struktur", val: matchResult.breakdown.structure },
                { label: "Metrik Angka", val: matchResult.breakdown.metrics },
                { label: "Kata Kerja", val: matchResult.breakdown.actionVerbs },
                { label: "Kata Kunci", val: matchResult.breakdown.keywords },
              ].map((m) => (
                <div key={m.label} className="apple-sub-box p-2.5">
                  <div className="flex items-center justify-between text-[10px] text-[var(--text-tertiary)]">
                    <span>{m.label}</span>
                    <span className="font-bold amount text-[var(--text-primary)]">{m.val}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-black/10 dark:bg-white/10 mt-1.5 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[var(--accent)] transition-all"
                      style={{ width: `${m.val}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <textarea
              rows={2}
              value={customJobText}
              onChange={(e) => setCustomJobText(e.target.value)}
              aria-label="Tempel deskripsi lowongan untuk dicocokkan"
              placeholder="Tempel deskripsi / kualifikasi lowongan (LinkedIn, JobStreet, SSCASN) untuk mengekstrak kata kunci ATS..."
              className="w-full p-3 rounded-xl apple-sub-box text-xs text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none"
            />

            {(matchResult.matchedKeywords.length > 0 || matchResult.missingKeywords.length > 0) && (
              <div className="space-y-2">
                {matchResult.matchedKeywords.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mr-1">
                      Cocok:
                    </span>
                    {matchResult.matchedKeywords.slice(0, 8).map((kw) => (
                      <span
                        key={kw}
                        className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 text-[10px] font-semibold inline-flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-2.5 h-2.5" />
                        {kw}
                      </span>
                    ))}
                  </div>
                )}

                {matchResult.missingKeywords.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mr-1">
                      Belum ada (klik tambah ke Keahlian):
                    </span>
                    {matchResult.missingKeywords.slice(0, 8).map((kw) => (
                      <button
                        key={kw}
                        type="button"
                        onClick={() => appendKeywordToSkills(kw)}
                        className="inner-pseudo-glass px-2 py-0.5 rounded-full text-[10px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1"
                      >
                        <Plus className="w-2.5 h-2.5" />
                        {kw}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {matchResult.suggestions.length > 0 && (
              <div className="apple-sub-box p-3 space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>Saran Peningkatan CV</span>
                </div>
                {matchResult.suggestions.slice(0, 3).map((sug, i) => (
                  <p key={i} className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                    • {sug}
                  </p>
                ))}
              </div>
            )}
          </div>

          <div className="apple-card p-5 space-y-3">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              Template ATS ({Object.keys(CV_TEMPLATES).length} Pilihan)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-44 overflow-y-auto pr-1">
              {(Object.keys(CV_TEMPLATES) as CvTemplate[]).map((tplKey) => {
                const tpl = CV_TEMPLATES[tplKey];
                const selected = draft.template === tplKey;
                return (
                  <button
                    key={tplKey}
                    type="button"
                    onClick={() => patchDraft({ template: tplKey })}
                    className={cn(
                      "p-2.5 rounded-xl text-left text-xs border transition-all",
                      selected
                        ? "bg-[var(--accent)] text-[var(--accent-ink)] font-bold border-transparent"
                        : "apple-sub-box text-[var(--text-secondary)]",
                    )}
                  >
                    <div className="truncate">{tpl.label}</div>
                    <div className="text-[10px] opacity-70">
                      {tpl.type}
                      {tpl.photo ? " · Foto" : ""}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="apple-card p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                Informasi Pribadi &amp; Ringkasan
              </h2>
              <div className="flex items-center gap-2">
                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => void handlePhotoUpload(e)}
                  className="hidden"
                />
                {draft.photo && (
                  <img
                    src={draft.photo}
                    alt="Pasfoto CV"
                    className="w-7 h-7 rounded-full object-cover border border-[var(--glass-border)]"
                  />
                )}
                <button
                  type="button"
                  onClick={() => photoInputRef.current?.click()}
                  className="inner-pseudo-glass px-3 py-1 rounded-full text-[11px] font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5"
                >
                  <Camera className="w-3 h-3" />
                  <span>{draft.photo ? "Ganti Pasfoto" : "Unggah Pasfoto"}</span>
                </button>
                {draft.photo && (
                  <button
                    type="button"
                    onClick={() => patchDraft({ photo: "" })}
                    className="text-[11px] font-semibold text-red-600 dark:text-red-400 hover:underline"
                  >
                    Hapus
                  </button>
                )}
              </div>
            </div>
            {draft.photo && !templateMeta.photo && (
              <p className="text-[11px] text-amber-700 dark:text-amber-300 apple-sub-box px-3 py-2">
                Template <strong>{templateMeta.label}</strong> tidak menampilkan pasfoto agar ramah ATS. Pilih template berfoto (Korporat &amp; MT, Klasik Berfoto, Modern Navy, atau Kreatif Kuning) bila ingin foto tampil.
              </p>
            )}
            {photoError && <p className="text-[11px] text-red-600 dark:text-red-400">{photoError}</p>}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={draft.name}
                onChange={(e) => patchDraft({ name: e.target.value })}
                placeholder="Nama Lengkap"
                className="px-3.5 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
              />
              <input
                type="text"
                value={draft.headline}
                onChange={(e) => patchDraft({ headline: e.target.value })}
                placeholder="Headline / Jabatan Sasaran"
                className="px-3.5 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
              />
              <input
                type="email"
                value={draft.email}
                onChange={(e) => patchDraft({ email: e.target.value })}
                placeholder="Email Profesional"
                className="px-3.5 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
              />
              <input
                type="text"
                value={draft.phone}
                onChange={(e) => patchDraft({ phone: e.target.value })}
                placeholder="Nomor Telepon"
                className="px-3.5 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
              />
              <input
                type="text"
                value={draft.city}
                onChange={(e) => patchDraft({ city: e.target.value })}
                placeholder="Kota / Domisili"
                className="px-3.5 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
              />
              <input
                type="text"
                value={draft.link}
                onChange={(e) => patchDraft({ link: e.target.value })}
                placeholder="LinkedIn / Portofolio"
                className="px-3.5 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
              />
            </div>
            <textarea
              rows={3}
              value={draft.profile}
              onChange={(e) => patchDraft({ profile: e.target.value })}
              placeholder="Ringkasan eksekutif 2-3 kalimat..."
              className="w-full p-3 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
            />
          </div>

          {/* Experience Section */}
          <div className="apple-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                Pengalaman Kerja / Magang ({draft.experience.length})
              </h2>
              <button
                type="button"
                onClick={() =>
                  patchDraft({
                    experience: [...draft.experience, { ...EMPTY_CV_ENTRY }],
                  })
                }
                className="inner-pseudo-glass px-3 py-1 rounded-full text-[11px] font-semibold inline-flex items-center gap-1"
              >
                <Plus className="w-3 h-3" /> Tambah
              </button>
            </div>
            {draft.experience.map((exp, idx) => (
              <div key={idx} className="apple-sub-box p-3 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  <span>Pengalaman #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() => removeListEntry("experience", idx)}
                    aria-label={`Hapus pengalaman ${idx + 1}`}
                    className="text-red-600 dark:text-red-400 hover:underline inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Hapus</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={exp.title}
                    onChange={(e) => updateListEntry("experience", idx, { title: e.target.value })}
                    placeholder="Jabatan"
                    className="px-2.5 py-1.5 rounded-lg bg-transparent border border-[var(--glass-border)] text-xs text-[var(--text-primary)]"
                  />
                  <input
                    type="text"
                    value={exp.organization}
                    onChange={(e) =>
                      updateListEntry("experience", idx, { organization: e.target.value })
                    }
                    placeholder="Instansi / Perusahaan"
                    className="px-2.5 py-1.5 rounded-lg bg-transparent border border-[var(--glass-border)] text-xs text-[var(--text-primary)]"
                  />
                  <input
                    type="text"
                    value={exp.period}
                    onChange={(e) => updateListEntry("experience", idx, { period: e.target.value })}
                    placeholder="Periode"
                    className="px-2.5 py-1.5 rounded-lg bg-transparent border border-[var(--glass-border)] text-xs text-[var(--text-primary)]"
                  />
                </div>
                <textarea
                  rows={2}
                  value={exp.details}
                  onChange={(e) => updateListEntry("experience", idx, { details: e.target.value })}
                  placeholder="Pencapaian terukur (satu poin per baris)"
                  className="w-full p-2 rounded-lg bg-transparent border border-[var(--glass-border)] text-xs text-[var(--text-primary)]"
                />
              </div>
            ))}
          </div>

          {/* Education Section (Always Visible) */}
          <div className="apple-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                Pendidikan ({draft.education.length})
              </h2>
              <button
                type="button"
                onClick={() =>
                  patchDraft({
                    education: [...draft.education, { ...EMPTY_CV_ENTRY }],
                  })
                }
                className="inner-pseudo-glass px-3 py-1 rounded-full text-[11px] font-semibold inline-flex items-center gap-1"
              >
                <Plus className="w-3 h-3" /> Tambah
              </button>
            </div>
            {draft.education.length === 0 ? (
              <p className="text-[11px] text-[var(--text-tertiary)]">
                Tambahkan riwayat pendidikan terakhir (gelar, kampus, IPK, atau judul tugas akhir) agar skor struktur ATS mencapai 100%.
              </p>
            ) : (
              draft.education.map((edu, idx) => (
                <div key={idx} className="apple-sub-box p-3 space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                    <span>Pendidikan #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => removeListEntry("education", idx)}
                      aria-label={`Hapus pendidikan ${idx + 1}`}
                      className="text-red-600 dark:text-red-400 hover:underline inline-flex items-center gap-1"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Hapus</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={edu.title}
                      onChange={(e) => updateListEntry("education", idx, { title: e.target.value })}
                      placeholder="Jenjang & Jurusan (mis. S1 Ekonomi)"
                      className="px-2.5 py-1.5 rounded-lg bg-transparent border border-[var(--glass-border)] text-xs text-[var(--text-primary)]"
                    />
                    <input
                      type="text"
                      value={edu.organization}
                      onChange={(e) =>
                        updateListEntry("education", idx, { organization: e.target.value })
                      }
                      placeholder="Universitas / Institusi"
                      className="px-2.5 py-1.5 rounded-lg bg-transparent border border-[var(--glass-border)] text-xs text-[var(--text-primary)]"
                    />
                    <input
                      type="text"
                      value={edu.period}
                      onChange={(e) => updateListEntry("education", idx, { period: e.target.value })}
                      placeholder="Tahun (mis. 2019 - 2023)"
                      className="px-2.5 py-1.5 rounded-lg bg-transparent border border-[var(--glass-border)] text-xs text-[var(--text-primary)]"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={edu.details}
                    onChange={(e) => updateListEntry("education", idx, { details: e.target.value })}
                    placeholder="IPK, predikat, atau riset/skripsi relevan (satu poin per baris)"
                    className="w-full p-2 rounded-lg bg-transparent border border-[var(--glass-border)] text-xs text-[var(--text-primary)]"
                  />
                </div>
              ))
            )}
          </div>

          <div className="apple-card p-5 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              Keahlian &amp; Bahasa
            </h2>
            <textarea
              rows={2}
              value={draft.skills}
              onChange={(e) => patchDraft({ skills: e.target.value })}
              placeholder="Contoh: Analisis Kebijakan, SQL, Python, Audit Keuangan"
              className="w-full p-3 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
            />
            <input
              type="text"
              value={draft.languages}
              onChange={(e) => patchDraft({ languages: e.target.value })}
              placeholder="Bahasa (mis. Bahasa Indonesia, English IELTS 7.5)"
              className="w-full px-3.5 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
            />
          </div>

          {/* Collapsible 5 Extra ATS Sections */}
          <div className="apple-card p-5 space-y-4">
            <button
              type="button"
              onClick={() => setExtraSectionsOpen((prev) => !prev)}
              aria-expanded={extraSectionsOpen}
              className="w-full flex items-center justify-between gap-2 text-left"
            >
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                  Bagian Tambahan ATS ({filledExtraCount}/5 Terisi)
                </h2>
                <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">
                  Proyek &amp; Kegiatan, Sertifikasi, Publikasi, Pencapaian, dan Minat
                </p>
              </div>
              {extraSectionsOpen ? (
                <ChevronUp className="w-4 h-4 text-[var(--text-tertiary)]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[var(--text-tertiary)]" />
              )}
            </button>

            {extraSectionsOpen && (
              <div className="space-y-4 pt-2 border-t border-[var(--glass-border)]">
                {/* Projects */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      Proyek &amp; Kegiatan ({draft.projects.length})
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        patchDraft({
                          projects: [...draft.projects, { ...EMPTY_CV_ENTRY }],
                        })
                      }
                      className="inner-pseudo-glass px-2.5 py-1 rounded-full text-[11px] font-semibold inline-flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" /> Tambah Proyek
                    </button>
                  </div>
                  {draft.projects.map((proj, idx) => (
                    <div key={idx} className="apple-sub-box p-3 space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                        <span>Proyek #{idx + 1}</span>
                        <button
                          type="button"
                          onClick={() => removeListEntry("projects", idx)}
                          aria-label={`Hapus proyek ${idx + 1}`}
                          className="text-red-600 dark:text-red-400 hover:underline inline-flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Hapus</span>
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={proj.title}
                          onChange={(e) =>
                            updateListEntry("projects", idx, { title: e.target.value })
                          }
                          placeholder="Nama Proyek / Peran"
                          className="px-2.5 py-1.5 rounded-lg bg-transparent border border-[var(--glass-border)] text-xs text-[var(--text-primary)]"
                        />
                        <input
                          type="text"
                          value={proj.organization}
                          onChange={(e) =>
                            updateListEntry("projects", idx, { organization: e.target.value })
                          }
                          placeholder="Organisasi / Komunitas"
                          className="px-2.5 py-1.5 rounded-lg bg-transparent border border-[var(--glass-border)] text-xs text-[var(--text-primary)]"
                        />
                        <input
                          type="text"
                          value={proj.period}
                          onChange={(e) =>
                            updateListEntry("projects", idx, { period: e.target.value })
                          }
                          placeholder="Periode"
                          className="px-2.5 py-1.5 rounded-lg bg-transparent border border-[var(--glass-border)] text-xs text-[var(--text-primary)]"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={proj.details}
                        onChange={(e) =>
                          updateListEntry("projects", idx, { details: e.target.value })
                        }
                        placeholder="Ringkasan hasil & kontribusi (satu poin per baris)"
                        className="w-full p-2 rounded-lg bg-transparent border border-[var(--glass-border)] text-xs text-[var(--text-primary)]"
                      />
                    </div>
                  ))}
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold text-[var(--text-tertiary)]">
                    Sertifikasi &amp; Pelatihan (satu per baris)
                  </label>
                  <textarea
                    rows={2}
                    value={draft.certifications}
                    onChange={(e) => patchDraft({ certifications: e.target.value })}
                    placeholder="Contoh: Brevet Pajak A/B · IAI (2025)"
                    className="w-full p-3 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold text-[var(--text-tertiary)]">
                    Publikasi &amp; Karya Tulis (satu per baris)
                  </label>
                  <textarea
                    rows={2}
                    value={draft.publications}
                    onChange={(e) => patchDraft({ publications: e.target.value })}
                    placeholder="Contoh: Analisis Transmisi Kebijakan Moneter Daerah, Jurnal Ekonomi (2024)"
                    className="w-full p-3 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold text-[var(--text-tertiary)]">
                    Pencapaian &amp; Penghargaan (satu per baris)
                  </label>
                  <textarea
                    rows={2}
                    value={draft.achievements}
                    onChange={(e) => patchDraft({ achievements: e.target.value })}
                    placeholder="Contoh: Juara 1 Kompetisi Karya Tulis Ilmiah Nasional (2024)"
                    className="w-full p-3 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold text-[var(--text-tertiary)]">
                    Minat Profesional
                  </label>
                  <input
                    type="text"
                    value={draft.interests}
                    onChange={(e) => patchDraft({ interests: e.target.value })}
                    placeholder="Contoh: Kebijakan Fiskal, Keuangan Syariah, Data Terbuka"
                    className="w-full px-3.5 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Live Paper Preview + ATS Reading Order */}
        <div className="xl:col-span-6 sticky top-0 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-[var(--text-tertiary)]">
              {templateMeta.label} · {templateMeta.type}
            </span>
            <div className="apple-segmented-track">
              <button
                type="button"
                onClick={() => setPreviewMode("layout")}
                className={cn(
                  "apple-segmented-btn inline-flex items-center gap-1",
                  previewMode === "layout" && "apple-segmented-btn-active",
                )}
              >
                <Eye className="w-3 h-3" />
                <span>Pratinjau Layout</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode("ats")}
                className={cn(
                  "apple-segmented-btn inline-flex items-center gap-1",
                  previewMode === "ats" && "apple-segmented-btn-active",
                )}
              >
                <FileCode2 className="w-3 h-3" />
                <span>Urutan Baca ATS</span>
              </button>
            </div>
          </div>

          {previewMode === "ats" ? (
            <div className="rounded-3xl bg-white text-zinc-900 p-6 shadow-2xl border border-black/10 min-h-[680px] space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 border-b border-zinc-200 pb-2">
                Simulasi Ekstraksi Teks Mesin ATS (Urutan Pembacaan Linear)
              </div>
              <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-zinc-800">
                {atsReadingOrder || "Isi nama dan riwayat CV untuk memeriksa urutan baca mesin ATS."}
              </pre>
            </div>
          ) : (
            <div
              className={cn(
                "rounded-3xl bg-white text-zinc-900 shadow-2xl border border-black/10 min-h-[680px] overflow-hidden relative",
                isSerifLayout && "font-serif",
              )}
            >
              {isSplitLayout ? (
                <div
                  className={cn(
                    "grid grid-cols-1 sm:grid-cols-12 min-h-[680px]",
                    cvDoc.layout === "portfolio" && "sm:[&>aside]:order-2",
                  )}
                >
                  <aside
                    className="sm:col-span-4 p-6 space-y-4"
                    style={{
                      backgroundColor:
                        cvDoc.layout === "navy"
                          ? cvDoc.color
                          : cvDoc.layout === "portfolio"
                            ? "#edf4ef"
                            : "#f3f4f6",
                      color: cvDoc.layout === "navy" ? "#ffffff" : "#18181b",
                    }}
                  >
                    {cvDoc.photo && (
                      <img
                        src={cvDoc.photo}
                        alt={cvDoc.name || "Pasfoto"}
                        className={cn(
                          "w-20 h-20 object-cover border",
                          cvDoc.layout === "yellow"
                            ? "rounded-full border-zinc-300"
                            : "rounded-2xl border-white/25",
                        )}
                      />
                    )}
                    {cvDoc.layout === "navy" && (
                      <div>
                        <h2 className="text-xl font-bold tracking-tight text-white">
                          {cvDoc.name || "Nama Kandidat"}
                        </h2>
                        {cvDoc.headline && (
                          <p className="text-xs text-white/85 mt-1">{cvDoc.headline}</p>
                        )}
                      </div>
                    )}
                    {cvDoc.contact.length > 0 && (
                      <div className="space-y-1 text-[11px]">
                        <div
                          className={cn(
                            "text-[10px] font-bold uppercase tracking-wider pb-1 border-b",
                            cvDoc.layout === "navy"
                              ? "text-white border-white/25"
                              : "text-zinc-800 border-zinc-300",
                          )}
                        >
                          Kontak
                        </div>
                        {cvDoc.contact.map((c) => (
                          <div
                            key={c}
                            className={
                              cvDoc.layout === "navy" ? "text-white/85 break-words" : "text-zinc-700 break-words"
                            }
                          >
                            {c}
                          </div>
                        ))}
                      </div>
                    )}
                    {cvCols.sidebar.map((sec) =>
                      renderSectionPreview(sec, cvDoc.layout === "navy"),
                    )}
                  </aside>

                  <div className="sm:col-span-8 p-6 sm:p-7 space-y-4">
                    {cvDoc.layout !== "navy" && (
                      <header
                        className="pb-3 border-b-2"
                        style={{ borderColor: cvDoc.color }}
                      >
                        <h2
                          className="text-2xl font-bold tracking-tight"
                          style={{ color: cvDoc.layout === "yellow" ? "#272727" : cvDoc.color }}
                        >
                          {cvDoc.name || "Nama Kandidat"}
                        </h2>
                        {cvDoc.headline && (
                          <p className="text-sm font-medium text-zinc-700 mt-0.5">
                            {cvDoc.headline}
                          </p>
                        )}
                      </header>
                    )}
                    {cvCols.body.map((sec) => renderSectionPreview(sec, false))}
                  </div>
                </div>
              ) : (
                <div className="p-7 sm:p-8 space-y-5">
                  <header
                    className={cn(
                      "pb-4",
                      isBandHeader
                        ? "rounded-2xl p-5 text-white"
                        : "border-b flex items-center justify-between gap-4",
                      isCenteredHeader && !isBandHeader && "flex-col text-center justify-center",
                    )}
                    style={
                      isBandHeader
                        ? { backgroundColor: cvDoc.color }
                        : { borderColor: cvDoc.color }
                    }
                  >
                    <div className="min-w-0">
                      <h2
                        className={cn(
                          "text-2xl font-bold tracking-tight",
                          cvDoc.layout === "editorial" && "italic",
                        )}
                        style={{ color: isBandHeader ? "#ffffff" : cvDoc.color }}
                      >
                        {cvDoc.name || "Nama Kandidat"}
                      </h2>
                      {cvDoc.headline && (
                        <p
                          className={cn(
                            "text-sm font-medium mt-0.5",
                            isBandHeader ? "text-white/90" : "text-zinc-700",
                          )}
                        >
                          {cvDoc.headline}
                        </p>
                      )}
                      {cvDoc.contact.length > 0 && (
                        <p
                          className={cn(
                            "text-xs mt-1.5",
                            isBandHeader ? "text-white/80" : "text-zinc-500",
                          )}
                        >
                          {cvDoc.contact.join(" · ")}
                        </p>
                      )}
                    </div>
                    {cvDoc.photo && !isBandHeader && (
                      <img
                        src={cvDoc.photo}
                        alt={cvDoc.name || "Pasfoto"}
                        className="w-16 h-16 rounded-2xl object-cover border border-zinc-200 shrink-0"
                      />
                    )}
                  </header>

                  <div className="space-y-4">
                    {[...cvCols.body, ...cvCols.sidebar].map((section) =>
                      renderSectionPreview(section, false),
                    )}
                  </div>
                </div>
              )}

              {/* Subtle A4 Single-Page Boundary Guide */}
              <div
                aria-hidden="true"
                className="pointer-events-none mx-6 my-4 border-t border-dashed border-zinc-300 flex justify-end"
              >
                <span className="-mt-2.5 bg-white px-2 text-[9px] font-semibold uppercase tracking-wider text-zinc-400">
                  Batas Panduan Halaman A4
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
