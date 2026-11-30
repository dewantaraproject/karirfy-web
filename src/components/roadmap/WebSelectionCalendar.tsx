import React, { useMemo, useState } from "react";
import { CalendarDays, Check, ChevronLeft, ChevronRight, Plus, Trash2, X } from "lucide-react";
import {
  AGENDA_CATEGORIES,
  calendarDays,
  moveCalendar,
  selectionEvents,
  type AgendaItem,
  type CalendarView,
} from "../../lib/selectionCalendar";
import { STUDY_TRACKS, type PreparationState } from "../../lib/studyPreparation";
import { toLocalISO } from "../../lib/curriculumRoadmap";
import { cn } from "../../lib/utils";
import type { StudyTrack } from "../../types";

const WEEKDAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
const monthFormat = new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric" });
const dayFormat = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

function asDate(iso: string): Date {
  return new Date(`${iso}T12:00:00`);
}

interface WebSelectionCalendarProps {
  preparation: PreparationState;
  defaultTrack: StudyTrack;
  onUpdatePreparation: (next: PreparationState) => void;
}

export const WebSelectionCalendar: React.FC<WebSelectionCalendarProps> = ({
  preparation,
  defaultTrack,
  onUpdatePreparation,
}) => {
  const today = toLocalISO(new Date());
  const [view, setView] = useState<CalendarView>("month");
  const [selectedDate, setSelectedDate] = useState(today);
  const [trackFilter, setTrackFilter] = useState<StudyTrack | "all">("all");
  const [editor, setEditor] = useState<AgendaItem | null>(null);

  const dates = useMemo(() => calendarDays(selectedDate, view), [selectedDate, view]);
  const events = useMemo(
    () => selectionEvents(preparation, trackFilter),
    [preparation, trackFilter],
  );

  const eventsByDate = useMemo(() => {
    const map = new Map<string, typeof events>();
    for (const ev of events) {
      const list = map.get(ev.date) ?? [];
      list.push(ev);
      map.set(ev.date, list);
    }
    return map;
  }, [events]);

  const selectedEvents = eventsByDate.get(selectedDate) ?? [];

  const openNewAgenda = () => {
    const agendaList = preparation.agenda ?? [];
    const maxId = agendaList.reduce((acc, item) => Math.max(acc, item.id), 30000);
    setEditor({
      id: maxId + 1,
      track: trackFilter === "all" ? defaultTrack : trackFilter,
      date: selectedDate,
      time: "",
      title: "",
      category: "Belajar",
      notes: "",
      done: false,
      remind: false,
    });
  };

  const saveAgenda = (item: AgendaItem, remove = false) => {
    const current = preparation.agenda ?? [];
    const nextAgenda = remove
      ? current.filter((a) => a.id !== item.id)
      : [...current.filter((a) => a.id !== item.id), item].sort((a, b) =>
          `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`),
        );
    onUpdatePreparation({
      ...preparation,
      agenda: nextAgenda,
    });
    setSelectedDate(item.date);
    setEditor(null);
  };

  const toggleAgendaDone = (item: AgendaItem) => {
    saveAgenda({ ...item, done: !item.done });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      {/* Left Calendar Grid */}
      <div className="lg:col-span-7 apple-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedDate(today)}
              className="inner-pseudo-glass px-3 py-1.5 rounded-full text-xs font-semibold text-[var(--text-primary)]"
            >
              Hari Ini
            </button>
            <div className="apple-segmented-track">
              {(
                [
                  { id: "month" as const, label: "Bulan" },
                  { id: "week" as const, label: "Minggu" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setView(opt.id)}
                  className={cn(
                    "apple-segmented-btn",
                    view === opt.id && "apple-segmented-btn-active",
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedDate(moveCalendar(selectedDate, view, -1))}
              aria-label="Periode sebelumnya"
              className="inner-pseudo-glass w-8 h-8 rounded-full flex items-center justify-center text-[var(--text-secondary)]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-bold text-[var(--text-primary)] min-w-[130px] text-center capitalize">
              {monthFormat.format(asDate(selectedDate))}
            </span>
            <button
              type="button"
              onClick={() => setSelectedDate(moveCalendar(selectedDate, view, 1))}
              aria-label="Periode berikutnya"
              className="inner-pseudo-glass w-8 h-8 rounded-full flex items-center justify-center text-[var(--text-secondary)]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Track Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(["all", ...STUDY_TRACKS] as const).map((trk) => (
            <button
              key={trk}
              type="button"
              onClick={() => setTrackFilter(trk)}
              className={cn(
                "px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all",
                trackFilter === trk
                  ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                  : "inner-pseudo-glass text-[var(--text-tertiary)]",
              )}
            >
              {trk === "all" ? "Semua Jalur" : trk}
            </button>
          ))}
        </div>

        {/* 7-Column Grid */}
        <div className="grid grid-cols-7 gap-1.5 text-center">
          {WEEKDAYS.map((wd) => (
            <div
              key={wd}
              className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] py-1"
            >
              {wd}
            </div>
          ))}
          {dates.map((date) => {
            const dayItems = eventsByDate.get(date) ?? [];
            const isSelected = date === selectedDate;
            const isToday = date === today;
            const isOutside = view === "month" && date.slice(0, 7) !== selectedDate.slice(0, 7);
            const allDone = dayItems.length > 0 && dayItems.every((ev) => ev.done);

            return (
              <button
                key={date}
                type="button"
                aria-label={`${dayFormat.format(asDate(date))}${dayItems.length ? `, ${dayItems.length} agenda` : ""}`}
                aria-current={isToday ? "date" : undefined}
                onClick={() => setSelectedDate(date)}
                className={cn(
                  "h-12 rounded-2xl flex flex-col items-center justify-center gap-0.5 text-xs font-semibold border transition-all relative",
                  isSelected
                    ? "bg-[var(--accent)] text-[var(--accent-ink)] border-transparent shadow-sm font-bold"
                    : isToday
                      ? "apple-sub-box border-[var(--line-strong)] text-[var(--text-primary)] font-bold"
                      : "apple-sub-box border-transparent text-[var(--text-secondary)] hover:border-[var(--glass-border)]",
                  isOutside && !isSelected && "opacity-40",
                )}
              >
                <span className="amount">{Number(date.slice(-2))}</span>
                {dayItems.length > 0 && (
                  <span
                    className={cn(
                      "w-1.5 h-1.5 rounded-full",
                      allDone
                        ? "bg-emerald-500"
                        : isSelected
                          ? "bg-[var(--accent-ink)]"
                          : "bg-[var(--text-primary)]",
                    )}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Selected Day Agenda + Inline Editor */}
      <div className="lg:col-span-5 apple-card p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] flex items-center gap-1">
              <CalendarDays className="w-3 h-3" />
              <span>Agenda Tanggal Dipilih</span>
            </div>
            <h2 className="text-sm font-bold text-[var(--text-primary)] capitalize mt-0.5">
              {dayFormat.format(asDate(selectedDate))}
            </h2>
          </div>
          <button
            type="button"
            onClick={openNewAgenda}
            className="px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Tambah Agenda</span>
          </button>
        </div>

        {editor ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!editor.title.trim()) return;
              saveAgenda({
                ...editor,
                title: editor.title.trim(),
                notes: editor.notes.trim(),
              });
            }}
            className="apple-sub-box p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[var(--text-primary)]">
                {(preparation.agenda ?? []).some((a) => a.id === editor.id)
                  ? "Edit Agenda"
                  : "Agenda Baru"}
              </span>
              <button
                type="button"
                onClick={() => setEditor(null)}
                aria-label="Tutup form agenda"
                className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <input
              type="text"
              required
              maxLength={100}
              value={editor.title}
              onChange={(e) => setEditor({ ...editor, title: e.target.value })}
              placeholder="Judul agenda (mis. Simulasi SKD CPNS / Verifikasi Berkas)"
              className="w-full px-3 py-2 rounded-xl bg-transparent border border-[var(--glass-border)] text-xs text-[var(--text-primary)]"
            />

            <div className="grid grid-cols-2 gap-2">
              <input
                type="date"
                required
                value={editor.date}
                onChange={(e) => setEditor({ ...editor, date: e.target.value })}
                className="px-3 py-2 rounded-xl bg-transparent border border-[var(--glass-border)] text-xs text-[var(--text-primary)]"
              />
              <input
                type="time"
                value={editor.time}
                onChange={(e) => setEditor({ ...editor, time: e.target.value })}
                className="px-3 py-2 rounded-xl bg-transparent border border-[var(--glass-border)] text-xs text-[var(--text-primary)]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <select
                aria-label="Jalur seleksi agenda"
                value={editor.track}
                onChange={(e) => setEditor({ ...editor, track: e.target.value as StudyTrack })}
                className="px-3 py-2 rounded-xl bg-transparent border border-[var(--glass-border)] text-xs text-[var(--text-primary)]"
              >
                {STUDY_TRACKS.map((trk) => (
                  <option key={trk} value={trk}>
                    {trk}
                  </option>
                ))}
              </select>
              <select
                aria-label="Kategori agenda"
                value={editor.category}
                onChange={(e) =>
                  setEditor({ ...editor, category: e.target.value as AgendaItem["category"] })
                }
                className="px-3 py-2 rounded-xl bg-transparent border border-[var(--glass-border)] text-xs text-[var(--text-primary)]"
              >
                {AGENDA_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <textarea
              rows={2}
              maxLength={400}
              value={editor.notes}
              onChange={(e) => setEditor({ ...editor, notes: e.target.value })}
              placeholder="Catatan tambahan (opsional)..."
              className="w-full px-3 py-2 rounded-xl bg-transparent border border-[var(--glass-border)] text-xs text-[var(--text-primary)]"
            />

            <div className="flex items-center justify-between gap-2 pt-1">
              {(preparation.agenda ?? []).some((a) => a.id === editor.id) ? (
                <button
                  type="button"
                  onClick={() => saveAgenda(editor, true)}
                  className="px-3 py-1.5 rounded-full border border-red-500/35 bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-semibold inline-flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Hapus</span>
                </button>
              ) : (
                <span />
              )}
              <button
                type="submit"
                className="px-4 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold"
              >
                Simpan Agenda
              </button>
            </div>
          </form>
        ) : null}

        {selectedEvents.length === 0 ? (
          <div className="apple-sub-box p-6 text-center text-xs text-[var(--text-tertiary)]">
            Belum ada agenda seleksi atau lamaran pada tanggal ini.
          </div>
        ) : (
          <div className="space-y-2 max-h-[320px] slab-scroll pr-1">
            {selectedEvents.map((ev) => (
              <div
                key={ev.key}
                className="apple-sub-box p-3 flex items-center justify-between gap-3 text-xs"
              >
                <div className="min-w-0 flex items-center gap-2.5">
                  {ev.type === "agenda" ? (
                    <button
                      type="button"
                      onClick={() => toggleAgendaDone(ev.item)}
                      aria-label={ev.done ? "Tandai belum selesai" : "Tandai selesai"}
                      className={cn(
                        "w-5 h-5 rounded-full border flex items-center justify-center shrink-0",
                        ev.done
                          ? "bg-emerald-500 border-emerald-500 text-white"
                          : "border-[var(--glass-border)] text-transparent",
                      )}
                    >
                      <Check className="w-3 h-3" />
                    </button>
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-[var(--text-primary)] shrink-0 ml-1.5" />
                  )}
                  <div className="min-w-0">
                    <div
                      className={cn(
                        "font-bold text-[var(--text-primary)] truncate",
                        ev.done && "line-through opacity-60",
                      )}
                    >
                      {ev.title}
                    </div>
                    <div className="text-[11px] text-[var(--text-tertiary)]">
                      {ev.track} · {ev.time || "Seharian"} ·{" "}
                      {ev.type === "agenda"
                        ? ev.item.category
                        : ev.type === "application"
                          ? "Lamaran"
                          : ev.type === "radar"
                            ? "Target Seleksi"
                            : "Fokus"}
                    </div>
                    {ev.type === "agenda" && ev.item.notes && (
                      <p className="text-[11px] text-[var(--text-secondary)] mt-1 whitespace-pre-line">
                        {ev.item.notes}
                      </p>
                    )}
                  </div>
                </div>
                {ev.type === "agenda" && (
                  <button
                    type="button"
                    onClick={() => setEditor(ev.item)}
                    className="inner-pseudo-glass px-2.5 py-1 rounded-full text-[11px] font-semibold text-[var(--text-secondary)] shrink-0"
                  >
                    Edit
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
