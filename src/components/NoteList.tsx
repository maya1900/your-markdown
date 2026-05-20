import { FilePlus2, Search, Trash2 } from "lucide-react";
import { EmptyState } from "./EmptyState";
import { formatDateTime, getDisplayTitle, getNoteExcerpt, sortNotesByUpdatedAt, type Note } from "../lib/notes";

interface NoteListProps {
  activeNoteId: string | null;
  notes: Note[];
  onCreateNote: () => void;
  onDeleteNote: (id: string) => void;
  onSelectNote: (id: string) => void;
  onSearchChange: (value: string) => void;
  searchQuery: string;
}

export function NoteList({
  activeNoteId,
  notes,
  onCreateNote,
  onDeleteNote,
  onSelectNote,
  onSearchChange,
  searchQuery,
}: NoteListProps) {
  const sortedNotes = sortNotesByUpdatedAt(notes);

  return (
    <aside className="app-panel border-b border-[oklch(var(--color-border))] lg:border-b-0 lg:border-r">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[oklch(var(--color-muted))]">
            Your Markdown
          </p>
          <h1 className="mt-2 text-xl font-semibold text-[oklch(var(--color-ink))]">笔记</h1>
        </div>
        <button className="button-primary shrink-0" type="button" onClick={onCreateNote}>
          <FilePlus2 aria-hidden="true" className="h-4 w-4" />
          新建
        </button>
      </div>

      <label className="mt-6 block">
        <span className="sr-only">搜索笔记</span>
        <span className="relative block">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[oklch(var(--color-muted))]"
          />
          <input
            className="field-input field-input-leading-icon"
            placeholder="搜索笔记"
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </span>
      </label>

      <div className="mt-5 flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pr-1">
        {sortedNotes.length > 0 ? (
          sortedNotes.map((note) => {
            const isActive = note.id === activeNoteId;

            return (
              <article
                className={`group relative rounded-lg border p-3 text-left transition duration-150 ease-out ${
                  isActive
                    ? "border-[oklch(var(--color-accent)/0.4)] bg-[oklch(var(--color-accent-soft)/0.6)] shadow-[0_10px_24px_oklch(var(--color-accent)/0.08)]"
                    : "border-transparent bg-transparent hover:border-[oklch(var(--color-border))] hover:bg-[oklch(var(--color-paper)/0.72)]"
                }`}
                key={note.id}
              >
                <button
                  className="block w-full rounded-md text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[oklch(var(--color-accent))]"
                  type="button"
                  onClick={() => onSelectNote(note.id)}
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-[oklch(var(--color-ink))]">
                        {getDisplayTitle(note.title)}
                      </span>
                      <span className="mt-1 line-clamp-2 block text-xs leading-5 text-[oklch(var(--color-muted))]">
                        {getNoteExcerpt(note.content)}
                      </span>
                    </span>
                    <time className="shrink-0 whitespace-nowrap text-[11px] text-[oklch(var(--color-muted)/0.78)]">
                      {formatDateTime(note.updatedAt)}
                    </time>
                  </span>
                </button>
                <button
                  aria-label={`删除 ${getDisplayTitle(note.title)}`}
                  className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-md text-[oklch(var(--color-muted))] opacity-0 transition hover:bg-[oklch(var(--color-danger)/0.09)] hover:text-[oklch(var(--color-danger))] focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[oklch(var(--color-accent))] group-hover:opacity-100"
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onDeleteNote(note.id);
                  }}
                >
                  <Trash2 aria-hidden="true" className="h-4 w-4" />
                </button>
              </article>
            );
          })
        ) : (
          <EmptyState
            description="换个关键词试试，或者新建一页重新开始。"
            icon="search"
            title="没找到匹配笔记"
          />
        )}
      </div>
    </aside>
  );
}
