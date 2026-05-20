import { Edit3 } from "lucide-react";
import { type RefObject } from "react";
import { EmptyState } from "./EmptyState";
import { type Note } from "../lib/notes";

interface EditorPaneProps {
  note: Note | null;
  editorRef: RefObject<HTMLTextAreaElement>;
  onCreateNote: () => void;
  onEditorScroll: () => void;
  onUpdateNote: (updates: Pick<Note, "title" | "content">) => void;
}

export function EditorPane({
  note,
  editorRef,
  onCreateNote,
  onEditorScroll,
  onUpdateNote,
}: EditorPaneProps) {
  if (!note) {
    return (
      <section className="app-panel border-b border-[oklch(var(--color-border))] lg:border-b-0 lg:border-r">
        <EmptyState
          actionLabel="新建笔记"
          description="列表空了也没关系，新建一页就能继续写。"
          icon="note"
          title="还没有笔记"
          onAction={onCreateNote}
        />
      </section>
    );
  }

  return (
    <section className="app-panel border-b border-[oklch(var(--color-border))] lg:border-b-0 lg:border-r">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[oklch(var(--color-muted))]">
        <Edit3 aria-hidden="true" className="h-4 w-4" />
        编辑器
      </div>

      <label className="mt-5 block">
        <span className="sr-only">标题</span>
        <input
          className="w-full border-0 bg-transparent text-[1.75rem] font-semibold leading-tight text-[oklch(var(--color-ink))] outline-none placeholder:text-[oklch(var(--color-muted)/0.6)] focus-visible:ring-0"
          placeholder="标题"
          value={note.title}
          onChange={(event) =>
            onUpdateNote({
              title: event.target.value,
              content: note.content,
            })
          }
        />
      </label>

      <label className="mt-5 flex min-h-0 flex-1 flex-col">
        <span className="mb-2 text-xs font-medium text-[oklch(var(--color-muted))]">Markdown 内容</span>
        <textarea
          ref={editorRef}
          className="min-h-[360px] flex-1 resize-none rounded-lg border border-[oklch(var(--color-border))] bg-[oklch(var(--color-paper)/0.72)] px-4 py-4 font-mono text-sm leading-7 text-[oklch(var(--color-ink))] outline-none transition placeholder:text-[oklch(var(--color-muted)/0.58)] focus:border-[oklch(var(--color-accent)/0.65)] focus:bg-[oklch(var(--color-paper))] focus:ring-4 focus:ring-[oklch(var(--color-accent-soft)/0.72)]"
          placeholder="# 从这里开始写"
          spellCheck="false"
          value={note.content}
          onScroll={onEditorScroll}
          onChange={(event) =>
            onUpdateNote({
              title: note.title,
              content: event.target.value,
            })
          }
        />
      </label>
    </section>
  );
}
