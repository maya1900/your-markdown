import { useEffect } from "react";
import { Github, MessageSquareWarning, X } from "lucide-react";

const REPO_URL = "https://github.com/maya1900/your-markdown";
const ISSUES_URL = `${REPO_URL}/issues`;

interface AboutDialogProps {
  open: boolean;
  onClose: () => void;
}

export function AboutDialog({ open, onClose }: AboutDialogProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-title"
    >
      <button
        type="button"
        aria-label="关闭关于面板"
        className="absolute inset-0 h-full w-full cursor-default bg-[oklch(var(--color-ink)/0.32)] backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md rounded-2xl border border-[oklch(var(--color-border))] bg-[oklch(var(--color-paper))] p-6 shadow-[0_28px_80px_oklch(var(--color-ink)/0.18)]">
        <button
          type="button"
          aria-label="关闭"
          className="absolute right-3 top-3 rounded-full p-1.5 text-[oklch(var(--color-muted))] hover:bg-[oklch(var(--color-panel))] hover:text-[oklch(var(--color-ink))]"
          onClick={onClose}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
        <h2
          id="about-title"
          className="text-lg font-semibold text-[oklch(var(--color-ink))]"
        >
          关于 Your Markdown
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[oklch(var(--color-muted))]">
          一个本地优先的 Markdown 笔记应用，支持创建、搜索、编辑、实时预览、删除笔记和代码块语法高亮，数据保存在浏览器本地。
        </p>
        <div className="mt-5 flex flex-col gap-2">
          <a
            className="inline-flex items-center gap-2 rounded-lg border border-[oklch(var(--color-border))] bg-[oklch(var(--color-paper)/0.8)] px-3 py-2 text-sm font-medium text-[oklch(var(--color-ink))] hover:bg-[oklch(var(--color-panel)/0.75)]"
            href={REPO_URL}
            target="_blank"
            rel="noreferrer noopener"
          >
            <Github aria-hidden="true" className="h-4 w-4" />
            <span>GitHub 仓库</span>
            <span className="ml-auto truncate text-xs text-[oklch(var(--color-muted))]">
              maya1900/your-markdown
            </span>
          </a>
          <a
            className="inline-flex items-center gap-2 rounded-lg border border-[oklch(var(--color-border))] bg-[oklch(var(--color-paper)/0.8)] px-3 py-2 text-sm font-medium text-[oklch(var(--color-ink))] hover:bg-[oklch(var(--color-panel)/0.75)]"
            href={ISSUES_URL}
            target="_blank"
            rel="noreferrer noopener"
          >
            <MessageSquareWarning aria-hidden="true" className="h-4 w-4" />
            <span>提交反馈 / Issues</span>
          </a>
        </div>
      </div>
    </div>
  );
}
