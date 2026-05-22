import { useState } from "react";
import { Download, FileText, Info, Leaf, Printer } from "lucide-react";
import { formatDateTime, getDisplayTitle, type Note } from "../lib/notes";
import { AboutDialog } from "./AboutDialog";

interface TopBarProps {
  note: Note | null;
  onExportMarkdown: () => void;
  onExportPdf: () => void;
}

export function TopBar({ note, onExportMarkdown, onExportPdf }: TopBarProps) {
  const [aboutOpen, setAboutOpen] = useState(false);
  return (
    <header className="topbar">
      <div className="flex min-w-0 items-center gap-3">
        <div className="brand-mark" aria-hidden="true">
          <Leaf className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <p className="truncate text-base font-semibold text-[oklch(var(--color-ink))]">Your Markdown</p>
            <span className="hidden rounded-full border border-[oklch(var(--color-accent)/0.28)] bg-[oklch(var(--color-accent-soft)/0.48)] px-2 py-0.5 text-[11px] font-medium text-[oklch(var(--color-accent))] sm:inline">
              local notes
            </span>
          </div>
          <p className="truncate text-xs text-[oklch(var(--color-muted))]">
            {note ? `${getDisplayTitle(note.title)} · ${formatDateTime(note.updatedAt)}` : "本地优先的 Markdown 书写桌面"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="button-secondary" type="button" disabled={!note} onClick={onExportMarkdown}>
          <Download aria-hidden="true" className="h-4 w-4" />
          <span className="hidden sm:inline">导出 MD</span>
          <span className="sm:hidden">MD</span>
        </button>
        <button className="button-secondary" type="button" disabled={!note} onClick={onExportPdf}>
          <Printer aria-hidden="true" className="h-4 w-4" />
          <span className="hidden sm:inline">导出 PDF</span>
          <span className="sm:hidden">PDF</span>
        </button>
        <button
          aria-label="关于"
          className="button-secondary"
          type="button"
          onClick={() => setAboutOpen(true)}
        >
          <Info aria-hidden="true" className="h-4 w-4" />
          <span className="hidden sm:inline">关于</span>
        </button>
        <FileText aria-hidden="true" className="hidden h-4 w-4 text-[oklch(var(--color-muted)/0.7)] md:block" />
      </div>
      <AboutDialog open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </header>
  );
}
