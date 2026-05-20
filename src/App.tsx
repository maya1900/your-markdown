import { useEffect, useMemo, useRef, useState } from "react";
import { EditorPane } from "./components/EditorPane";
import { NoteList } from "./components/NoteList";
import { PreviewPane } from "./components/PreviewPane";
import { TopBar } from "./components/TopBar";
import { createNote, sortNotesByUpdatedAt, type Note } from "./lib/notes";
import { exportNoteAsMarkdown, exportNoteAsPdf } from "./lib/export";
import { type PreviewThemeId } from "./lib/previewThemes";
import { loadNotes, loadPreviewTheme, saveNotes, savePreviewTheme } from "./lib/storage";

function App() {
  const [initialState] = useState(loadNotes);
  const [notes, setNotes] = useState<Note[]>(initialState.notes);
  const [activeNoteId, setActiveNoteId] = useState<string | null>(initialState.activeNoteId);
  const [searchQuery, setSearchQuery] = useState("");
  const [previewTheme, setPreviewTheme] = useState<PreviewThemeId>(loadPreviewTheme);
  const isSyncingScroll = useRef(false);
  const editorRef = useRef<HTMLTextAreaElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);

  const activeNote = useMemo(
    () => notes.find((note) => note.id === activeNoteId) ?? null,
    [activeNoteId, notes],
  );

  const filteredNotes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return notes;
    }

    return notes.filter((note) =>
      `${note.title}\n${note.content}`.toLowerCase().includes(query),
    );
  }, [notes, searchQuery]);

  useEffect(() => {
    saveNotes(notes, activeNoteId);
  }, [activeNoteId, notes]);

  useEffect(() => {
    savePreviewTheme(previewTheme);
  }, [previewTheme]);

  const handleCreateNote = () => {
    const note = createNote();
    setNotes((currentNotes) => [note, ...currentNotes]);
    setActiveNoteId(note.id);
    setSearchQuery("");
  };

  const handleUpdateNote = (updates: Pick<Note, "title" | "content">) => {
    if (!activeNoteId) {
      return;
    }

    const now = new Date().toISOString();

    setNotes((currentNotes) =>
      currentNotes.map((note) =>
        note.id === activeNoteId
          ? {
              ...note,
              ...updates,
              updatedAt: now,
            }
          : note,
      ),
    );
  };

  const handleDeleteNote = (id: string) => {
    setNotes((currentNotes) => {
      const nextNotes = currentNotes.filter((note) => note.id !== id);

      if (id === activeNoteId) {
        setActiveNoteId(sortNotesByUpdatedAt(nextNotes)[0]?.id ?? null);
      }

      return nextNotes;
    });
  };

  const syncScrollFromEditor = () => {
    if (isSyncingScroll.current) {
      return;
    }

    const editor = editorRef.current;
    const preview = previewRef.current;

    if (!editor || !preview) {
      return;
    }

    const editorScrollable = Math.max(editor.scrollHeight - editor.clientHeight, 1);
    const previewScrollable = Math.max(preview.scrollHeight - preview.clientHeight, 1);
    const ratio = editor.scrollTop / editorScrollable;

    isSyncingScroll.current = true;
    preview.scrollTop = ratio * previewScrollable;
    window.requestAnimationFrame(() => {
      isSyncingScroll.current = false;
    });
  };

  const syncScrollFromPreview = () => {
    if (isSyncingScroll.current) {
      return;
    }

    const editor = editorRef.current;
    const preview = previewRef.current;

    if (!editor || !preview) {
      return;
    }

    const editorScrollable = Math.max(editor.scrollHeight - editor.clientHeight, 1);
    const previewScrollable = Math.max(preview.scrollHeight - preview.clientHeight, 1);
    const ratio = preview.scrollTop / previewScrollable;

    isSyncingScroll.current = true;
    editor.scrollTop = ratio * editorScrollable;
    window.requestAnimationFrame(() => {
      isSyncingScroll.current = false;
    });
  };

  return (
    <main className="min-h-screen bg-[oklch(var(--color-surface))] text-[oklch(var(--color-ink))]">
      <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col overflow-hidden border-x border-[oklch(var(--color-border)/0.72)] bg-[oklch(var(--color-paper)/0.66)] shadow-[0_28px_90px_oklch(var(--color-ink)/0.07)]">
        <TopBar
          note={activeNote}
          onExportMarkdown={() => {
            if (activeNote) {
              exportNoteAsMarkdown(activeNote);
            }
          }}
          onExportPdf={() => {
            if (activeNote) {
              exportNoteAsPdf(activeNote, previewRef.current);
            }
          }}
        />
        <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden border-t border-[oklch(var(--color-border)/0.58)] lg:grid-cols-[320px_minmax(0,1fr)_minmax(360px,0.95fr)]">
          <NoteList
            activeNoteId={activeNoteId}
            notes={filteredNotes}
            searchQuery={searchQuery}
            onCreateNote={handleCreateNote}
            onDeleteNote={handleDeleteNote}
            onSearchChange={setSearchQuery}
            onSelectNote={setActiveNoteId}
          />
          <EditorPane
            note={activeNote}
            editorRef={editorRef}
            onCreateNote={handleCreateNote}
            onEditorScroll={syncScrollFromEditor}
            onUpdateNote={handleUpdateNote}
          />
          <PreviewPane
            note={activeNote}
            previewRef={previewRef}
            previewTheme={previewTheme}
            onPreviewScroll={syncScrollFromPreview}
            onPreviewThemeChange={setPreviewTheme}
          />
        </div>
      </div>
    </main>
  );
}

export default App;
