import ReactMarkdown from "react-markdown";
import { Eye } from "lucide-react";
import { type RefObject } from "react";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";
import bash from "react-syntax-highlighter/dist/esm/languages/prism/bash";
import javascript from "react-syntax-highlighter/dist/esm/languages/prism/javascript";
import json from "react-syntax-highlighter/dist/esm/languages/prism/json";
import jsx from "react-syntax-highlighter/dist/esm/languages/prism/jsx";
import markdown from "react-syntax-highlighter/dist/esm/languages/prism/markdown";
import typescript from "react-syntax-highlighter/dist/esm/languages/prism/typescript";
import remarkGfm from "remark-gfm";
import { EmptyState } from "./EmptyState";
import { getDisplayTitle, type Note } from "../lib/notes";
import { previewThemes, type PreviewThemeId } from "../lib/previewThemes";

SyntaxHighlighter.registerLanguage("bash", bash);
SyntaxHighlighter.registerLanguage("javascript", javascript);
SyntaxHighlighter.registerLanguage("json", json);
SyntaxHighlighter.registerLanguage("jsx", jsx);
SyntaxHighlighter.registerLanguage("markdown", markdown);
SyntaxHighlighter.registerLanguage("typescript", typescript);
SyntaxHighlighter.registerLanguage("ts", typescript);
SyntaxHighlighter.registerLanguage("tsx", typescript);

interface PreviewPaneProps {
  note: Note | null;
  onPreviewScroll: () => void;
  onPreviewThemeChange: (theme: PreviewThemeId) => void;
  previewRef: RefObject<HTMLDivElement>;
  previewTheme: PreviewThemeId;
}

export function PreviewPane({
  note,
  onPreviewScroll,
  onPreviewThemeChange,
  previewRef,
  previewTheme,
}: PreviewPaneProps) {
  return (
    <section className="app-panel bg-[oklch(var(--color-paper)/0.76)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[oklch(var(--color-muted))]">
          <Eye aria-hidden="true" className="h-4 w-4" />
          预览
        </div>
        <div className="flex min-w-0 items-center gap-3">
          <div aria-label="选择预览主题" className="theme-switcher" role="radiogroup">
            {previewThemes.map((theme) => (
              <button
                aria-checked={previewTheme === theme.id}
                className="theme-option"
                key={theme.id}
                role="radio"
                type="button"
                onClick={() => onPreviewThemeChange(theme.id)}
              >
                <span className={`theme-swatch ${theme.swatch}`} aria-hidden="true" />
                {theme.label}
              </button>
            ))}
          </div>
          {note ? (
            <span className="hidden max-w-32 truncate text-xs text-[oklch(var(--color-muted))] xl:inline">
              {getDisplayTitle(note.title)}
            </span>
          ) : null}
        </div>
      </div>

      <div ref={previewRef} className="mt-5 min-h-0 flex-1 overflow-y-auto" onScroll={onPreviewScroll}>
        {note ? (
          <div className="markdown-preview" data-preview-theme={previewTheme}>
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                a({ children, href }) {
                  return (
                    <a href={href} rel="noreferrer" target="_blank">
                      {children}
                    </a>
                  );
                },
                code({ children, className, ...props }) {
                  const languageMatch = /language-(\w+)/.exec(className ?? "");
                  const code = String(children).replace(/\n$/, "");

                  if (languageMatch) {
                    return (
                      <SyntaxHighlighter
                        PreTag="div"
                        language={languageMatch[1]}
                        style={oneLight}
                        customStyle={{
                          background: "oklch(var(--preview-code-bg))",
                          border: "1px solid oklch(var(--preview-border))",
                          borderRadius: "0.5rem",
                          fontSize: "0.875rem",
                          margin: "1rem 0",
                          padding: "1rem",
                        }}
                        codeTagProps={{
                          style: {
                            fontFamily: "var(--font-mono)",
                          },
                        }}
                      >
                        {code}
                      </SyntaxHighlighter>
                    );
                  }

                  return (
                    <code className={className} {...props}>
                      {children}
                    </code>
                  );
                },
                table({ children }) {
                  return (
                    <div className="overflow-x-auto">
                      <table>{children}</table>
                    </div>
                  );
                },
              }}
            >
              {note.content}
            </ReactMarkdown>
          </div>
        ) : (
          <EmptyState
            description="新建或选择一条笔记后，这里会实时显示 Markdown 效果。"
            icon="note"
            title="等待预览"
          />
        )}
      </div>
    </section>
  );
}
