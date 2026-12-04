import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  PanelRightClose,
  PanelRightOpen,
  Search,
  Type,
  X,
} from "lucide-react";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { SpatialPopupSheet } from "../layout/SpatialPopupSheet";
import { cn } from "../../lib/utils";
import type { ArtifactItem } from "../../types";

const ARTIFACT_VARIANTS = [
  "c-emerald",
  "c-navy",
  "c-amber",
  "c-plum",
  "c-wine",
  "c-pearl",
  "c-milk",
] as const;

interface SectionAnchor {
  id: string;
  label: string;
  level: number;
}

interface ArtifactsLibraryViewProps {
  initialArtifactId?: string | number | null;
  onInitialArtifactHandled?: () => void;
}

export const ArtifactsLibraryView: React.FC<ArtifactsLibraryViewProps> = ({
  initialArtifactId,
  onInitialArtifactHandled,
}) => {
  const { artifacts, readArtifactIds, markArtifactRead } = useKarirfyData();
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState("ALL");
  const [activeArtifact, setActiveArtifact] = useState<ArtifactItem | null>(null);
  const [readerFont, setReaderFont] = useState<"sm" | "md" | "lg">("md");
  const [scrollPct, setScrollPct] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState<string>("intro");
  const [drawerOpen, setDrawerOpen] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true,
  );
  const bodyScrollRef = useRef<HTMLDivElement | null>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const openReader = useCallback(
    (art: ArtifactItem) => {
      sectionRefs.current = {};
      setActiveArtifact(art);
      setScrollPct(0);
      setActiveSectionId("intro");
      window.setTimeout(() => {
        if (bodyScrollRef.current) bodyScrollRef.current.scrollTop = 0;
      }, 0);
      void markArtifactRead(art.id);
    },
    [markArtifactRead],
  );

  // Deep-link / Roadmap auto-open via initialArtifactId prop
  useEffect(() => {
    if (
      initialArtifactId === undefined ||
      initialArtifactId === null ||
      !String(initialArtifactId).trim() ||
      artifacts.length === 0
    ) {
      return;
    }
    const match = artifacts.find((a) => String(a.id) === String(initialArtifactId));
    if (match) {
      openReader(match);
      onInitialArtifactHandled?.();
    }
  }, [initialArtifactId, artifacts, openReader, onInitialArtifactHandled]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    artifacts.forEach((a) => a.categories?.forEach((c) => set.add(c)));
    return ["ALL", ...Array.from(set)];
  }, [artifacts]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return artifacts.filter((a) => {
      const matchCat = selectedCat === "ALL" || a.categories?.includes(selectedCat);
      const matchQ =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [artifacts, search, selectedCat]);

  const outlineSections = useMemo<SectionAnchor[]>(() => {
    if (!activeArtifact) return [];
    const items: SectionAnchor[] = [{ id: "intro", label: "Ringkasan Utama", level: 2 }];
    activeArtifact.contentBlocks?.forEach((block, idx) => {
      if (block.type === "heading" && block.text.trim()) {
        items.push({
          id: `sec-${idx}`,
          label: block.text.trim(),
          level: block.level ?? 2,
        });
      }
    });
    return items;
  }, [activeArtifact]);

  const scrollToSection = (sectionId: string, closeDrawerAfter?: boolean) => {
    setActiveSectionId(sectionId);
    if (sectionId === "intro") {
      bodyScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const target = sectionRefs.current[sectionId];
      if (target && bodyScrollRef.current) {
        const top = target.offsetTop - 24;
        bodyScrollRef.current.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      }
    }
    if (closeDrawerAfter) setDrawerOpen(false);
  };

  useEffect(() => {
    if (!activeArtifact) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveArtifact(null);
      else if (e.key.toLowerCase() === "f" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (!tag || !["INPUT", "TEXTAREA", "SELECT"].includes(tag)) {
          e.preventDefault();
          setDrawerOpen((prev) => !prev);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeArtifact]);

  const activeListIdx = useMemo(() => {
    if (!activeArtifact) return -1;
    return filtered.findIndex((a) => String(a.id) === String(activeArtifact.id));
  }, [activeArtifact, filtered]);

  const handleReaderScroll = () => {
    const el = bodyScrollRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    if (max <= 0) {
      setScrollPct(100);
    } else {
      setScrollPct(Math.min(100, Math.max(0, Math.round((el.scrollTop / max) * 100))));
    }

    let current = "intro";
    for (const sec of outlineSections) {
      if (sec.id === "intro") continue;
      const node = sectionRefs.current[sec.id];
      if (node && node.offsetTop - 72 <= el.scrollTop) {
        current = sec.id;
      }
    }
    setActiveSectionId(current);
  };

  const readerProseClass =
    readerFont === "sm"
      ? "text-[14px] leading-[1.78]"
      : readerFont === "lg"
        ? "text-[18px] leading-[1.88]"
        : "text-[15.5px] leading-[1.82]";

  const renderOutlinePanel = (closeAfter?: boolean) => (
    <>
      <div className="shrink-0 p-4 pb-3 border-b border-[var(--glass-border)]">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
            Daftar Bagian
          </h3>
          <span className="text-xs font-bold amount text-[var(--text-primary)]">
            {scrollPct}%
          </span>
        </div>
        {activeArtifact && (
          <div className="text-[11px] text-[var(--text-tertiary)] mt-1.5 inline-flex items-center gap-1.5">
            <Clock className="w-3 h-3" />
            <span>
              {activeArtifact.readTime} mnt baca · {activeArtifact.depth}
            </span>
          </div>
        )}
      </div>

      <nav
        aria-label="Daftar Bagian Materi"
        className="flex-1 min-h-0 slab-scroll scroll-gpu-layer p-3.5 space-y-1"
      >
        {outlineSections.map((sec) => {
          const isActive = activeSectionId === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id, closeAfter)}
              className={cn(
                "w-full text-left px-3 py-2 rounded-xl text-xs transition-colors cursor-pointer",
                sec.level > 2 && "pl-5",
                isActive
                  ? "bg-[var(--accent)] text-[var(--accent-ink)] font-bold"
                  : "text-[var(--text-secondary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.07]",
              )}
            >
              <span className="line-clamp-2">{sec.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="shrink-0 p-4 border-t border-[var(--glass-border)] space-y-2.5">
        {activeArtifact && readArtifactIds.includes(String(activeArtifact.id)) && (
          <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-emerald-500 dark:text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Tercatat Sudah Dibaca</span>
          </div>
        )}
        <button
          type="button"
          onClick={() => setActiveArtifact(null)}
          className="w-full py-2.5 px-4 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold hover:opacity-90"
        >
          Selesai Membaca
        </button>
      </div>
    </>
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">
            Pustaka Artifact &amp; Referensi Kebijakan
          </h1>
          <p className="text-xs text-[var(--text-tertiary)] mt-1">
            {readArtifactIds.length} dari {artifacts.length} bacaan sudah diselesaikan
          </p>
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[var(--text-tertiary)] absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari esai atau konsep..."
            className="pl-8 pr-3.5 py-2 rounded-full apple-sub-box text-xs text-[var(--text-primary)] w-64 focus:outline-none"
          />
        </div>
      </div>

      {/* Monochrome Category Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCat(cat)}
            className={cn(
              "px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-all",
              selectedCat === cat
                ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                : "inner-pseudo-glass text-[var(--text-tertiary)]",
            )}
          >
            {cat === "ALL" ? "Semua Kategori" : cat}
          </button>
        ))}
      </div>

      {/* Semantic Colored Artifact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((art, idx) => {
          const isRead = readArtifactIds.includes(String(art.id));
          const variant = ARTIFACT_VARIANTS[idx % ARTIFACT_VARIANTS.length];
          const isMilk = variant === "c-milk";
          return (
            <article
              key={art.id}
              onClick={() => openReader(art)}
              className={cn(
                variant,
                "p-5 flex flex-col justify-between gap-4 cursor-pointer",
              )}
            >
              <div>
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider opacity-80">
                  <span>{art.categories?.[0] || "Artikel"}</span>
                  {isRead && (
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Dibaca
                    </span>
                  )}
                </div>
                <h2 className="text-base font-bold mt-2 leading-snug">{art.title}</h2>
                <p className="text-xs opacity-80 mt-1.5 line-clamp-3">{art.summary}</p>
              </div>

              <div
                className={cn(
                  "flex items-center justify-between pt-2.5 border-t",
                  isMilk ? "border-[var(--glass-border)]" : "border-white/15",
                )}
              >
                <span className="text-[11px] opacity-80 inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {art.readTime} menit · {art.depth}
                </span>
                <span
                  className={cn(
                    "px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1",
                    isMilk
                      ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "bg-white text-black",
                  )}
                >
                  <BookOpen className="w-3 h-3" />
                  Baca
                </span>
              </div>
            </article>
          );
        })}
      </div>

      {/* Wide Opsi B Spatial Split-Sheet Reader Pop-up */}
      {activeArtifact && (
        <SpatialPopupSheet
          ariaLabel={activeArtifact.title}
          progressPct={scrollPct}
          onBackdropClick={() => setActiveArtifact(null)}
          header={
            <>
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <span className="spatial-popup-btn px-2 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider shrink-0">
                  {activeArtifact.categories?.[0] || "Artifact"}
                </span>
                <h2 className="text-xs sm:text-[15px] font-bold text-[var(--text-primary)] truncate">
                  {activeArtifact.title}
                </h2>
              </div>

              <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                <span className="hidden md:inline-flex items-center gap-1 text-xs font-medium text-[var(--text-tertiary)] px-2">
                  <Clock className="w-3.5 h-3.5" />
                  {activeArtifact.readTime} mnt · {scrollPct}%
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setReaderFont((f) => (f === "sm" ? "md" : f === "md" ? "lg" : "sm"))
                  }
                  title="Ubah ukuran font baca"
                  aria-label={`Ukuran font ${readerFont.toUpperCase()}`}
                  className="spatial-popup-btn w-8 h-8 sm:w-auto sm:h-auto sm:px-3 sm:py-1.5 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1"
                >
                  <Type className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline uppercase">{readerFont}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDrawerOpen((prev) => !prev)}
                  aria-expanded={drawerOpen}
                  aria-label={drawerOpen ? "Tutup Daftar Bagian" : "Buka Daftar Isi"}
                  title={drawerOpen ? "Tutup Daftar Bagian (F)" : "Buka Daftar Isi (F)"}
                  className="spatial-popup-btn w-8 h-8 sm:w-auto sm:h-auto sm:px-3 sm:py-1.5 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                >
                  {drawerOpen ? (
                    <PanelRightClose className="w-3.5 h-3.5" />
                  ) : (
                    <PanelRightOpen className="w-3.5 h-3.5" />
                  )}
                  <span className="hidden sm:inline">
                    {drawerOpen ? "Tutup Panel" : "Daftar Isi"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveArtifact(null)}
                  className="spatial-popup-btn w-8 h-8 rounded-full flex items-center justify-center"
                  aria-label="Tutup bacaan"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </>
          }
        >
          <div className="relative flex-1 min-h-0 flex overflow-hidden">
            {/* Left / Main Wide Editorial Reader Canvas */}
            <article className="flex-1 min-w-0 flex flex-col overflow-hidden">
              <div
                ref={bodyScrollRef}
                onScroll={handleReaderScroll}
                className="flex-1 min-h-0 slab-scroll scroll-gpu-layer px-5 sm:px-10 lg:px-12 py-7 lg:py-9"
              >
                <div
                  className={cn(
                    "mx-auto space-y-6 transition-[max-width] duration-200",
                    drawerOpen ? "max-w-[74ch]" : "max-w-[84ch]",
                  )}
                >
                  <header className="space-y-3.5 pb-5 border-b border-[var(--glass-border)]">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[var(--text-tertiary)] uppercase tracking-wider">
                      <span>{activeArtifact.categories?.join(" · ") || "Pustaka Artifact"}</span>
                      <span>·</span>
                      <span>{activeArtifact.readTime} mnt baca</span>
                      <span>·</span>
                      <span>{activeArtifact.depth}</span>
                    </div>
                    <h2 className="font-serif text-2xl sm:text-4xl leading-[1.16] tracking-tight text-[var(--text-primary)]">
                      {activeArtifact.title}
                    </h2>
                    <p className="text-sm sm:text-base italic leading-relaxed text-[var(--text-tertiary)]">
                      {activeArtifact.summary}
                    </p>
                  </header>

                  {activeArtifact.image && (
                    <figure className="rounded-2xl overflow-hidden border border-[var(--glass-border)]">
                      <img
                        src={activeArtifact.image}
                        alt={activeArtifact.title}
                        className="w-full max-h-80 object-cover"
                      />
                    </figure>
                  )}

                  <div className={cn("space-y-5 text-[var(--text-secondary)]", readerProseClass)}>
                    {activeArtifact.contentBlocks?.map((block, idx) => {
                      if (block.type === "heading") {
                        const secId = `sec-${idx}`;
                        return block.level === 2 ? (
                          <h3
                            key={idx}
                            ref={(el) => {
                              sectionRefs.current[secId] = el;
                            }}
                            className="text-lg sm:text-xl font-bold text-[var(--text-primary)] pt-3 tracking-tight"
                          >
                            {block.text}
                          </h3>
                        ) : (
                          <h4
                            key={idx}
                            ref={(el) => {
                              sectionRefs.current[secId] = el;
                            }}
                            className="text-base font-bold text-[var(--text-primary)] pt-2"
                          >
                            {block.text}
                          </h4>
                        );
                      }
                      if (block.type === "quote") {
                        return (
                          <blockquote
                            key={idx}
                            className="apple-sub-box p-4 sm:p-5 border-l-2 border-[var(--accent)] italic text-[var(--text-primary)]"
                          >
                            "{block.text}"
                            {block.author && (
                              <footer className="text-xs text-[var(--text-tertiary)] mt-2 not-italic font-semibold">
                                {block.author}
                              </footer>
                            )}
                          </blockquote>
                        );
                      }
                      if (block.type === "list") {
                        return (
                          <ul key={idx} className="list-disc pl-6 space-y-2">
                            {block.items.map((item, i) => (
                              <li key={i}>{item}</li>
                            ))}
                          </ul>
                        );
                      }
                      if (block.type === "formula") {
                        return (
                          <div
                            key={idx}
                            className="apple-sub-box px-4 py-3 font-mono text-xs sm:text-sm text-[var(--text-primary)] overflow-x-auto"
                          >
                            {block.latex}
                          </div>
                        );
                      }
                      if (block.type === "image") {
                        return (
                          <figure key={idx} className="space-y-2">
                            <img
                              src={block.src}
                              alt={block.caption || activeArtifact.title}
                              className="w-full rounded-2xl border border-[var(--glass-border)]"
                            />
                            {block.caption && (
                              <figcaption className="text-xs text-[var(--text-tertiary)] text-center">
                                {block.caption}
                              </figcaption>
                            )}
                          </figure>
                        );
                      }
                      return <p key={idx}>{block.text}</p>;
                    })}
                  </div>
                </div>
              </div>

              <footer className="shrink-0 px-5 sm:px-8 py-3 border-t border-[var(--glass-border)] flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={activeListIdx <= 0}
                  onClick={() => activeListIdx > 0 && openReader(filtered[activeListIdx - 1])}
                  className="spatial-popup-btn px-4 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1 disabled:opacity-40"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Bacaan Sebelumnya</span>
                </button>

                <span className="text-[11px] font-semibold text-[var(--text-tertiary)] hidden sm:inline">
                  {activeListIdx >= 0 ? `${activeListIdx + 1} / ${filtered.length}` : ""}
                </span>

                <button
                  type="button"
                  disabled={activeListIdx < 0 || activeListIdx >= filtered.length - 1}
                  onClick={() =>
                    activeListIdx >= 0 &&
                    activeListIdx < filtered.length - 1 &&
                    openReader(filtered[activeListIdx + 1])
                  }
                  className="px-4 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1 disabled:opacity-40 hover:opacity-90"
                >
                  <span>Bacaan Berikutnya</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </footer>
            </article>

            {/* Right Collapsible Outline Drawer (Desktop Inline) */}
            {drawerOpen && (
              <aside className="hidden lg:flex w-[264px] xl:w-[292px] shrink-0 border-l border-[var(--glass-border)] flex-col overflow-hidden">
                {renderOutlinePanel()}
              </aside>
            )}

            {/* Right Slide-Over Outline Drawer (Mobile & Tablet < lg) */}
            {drawerOpen && (
              <div className="lg:hidden absolute inset-0 z-20 flex justify-end">
                <div
                  className="flex-1 bg-black/45 backdrop-blur-[2px]"
                  onClick={() => setDrawerOpen(false)}
                  aria-hidden="true"
                />
                <aside className="w-[272px] max-w-[85%] h-full bg-[var(--bg-card)] border-l border-[var(--glass-border)] flex flex-col overflow-hidden shadow-2xl">
                  {renderOutlinePanel(true)}
                </aside>
              </div>
            )}
          </div>
        </SpatialPopupSheet>
      )}
    </div>
  );
};
