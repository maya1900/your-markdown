import { getDisplayTitle, type Note } from "./notes";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const getFileName = (title: string, extension: "md" | "pdf") => {
  const safeTitle = getDisplayTitle(title)
    .replace(/[\\/:*?"<>|]/g, "")
    .replace(/\s+/g, "-")
    .slice(0, 48);

  return `${safeTitle || "markdown-note"}.${extension}`;
};

const markdownStartsWithTitle = (note: Note) => {
  const title = getDisplayTitle(note.title);
  const firstLine = note.content.trimStart().split("\n")[0]?.trim();

  return firstLine === `# ${title}`;
};

const collectStyleMarkup = () =>
  Array.from(document.querySelectorAll('link[rel="stylesheet"], style')).reduce((html, node) => {
    if (node.tagName === "LINK") {
      const link = node as HTMLLinkElement;
      if (!link.href) {
        return html;
      }

      return `${html}<link rel="stylesheet" href="${link.href}">`;
    }

    return `${html}<style>${node.textContent ?? ""}</style>`;
  }, "");

export const buildMarkdownExport = (note: Note) => {
  if (!note.title.trim() || markdownStartsWithTitle(note)) {
    return note.content;
  }

  return `# ${getDisplayTitle(note.title)}\n\n${note.content.trimStart()}`;
};

export const exportNoteAsMarkdown = (note: Note) => {
  const blob = new Blob([buildMarkdownExport(note)], {
    type: "text/markdown;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = getFileName(note.title, "md");
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};

export const exportNoteAsPdf = (note: Note, previewElement: HTMLElement | null) => {
  const card = previewElement?.querySelector(".markdown-preview");
  const printWindow = window.open("", "_blank", "width=960,height=720");

  if (!printWindow) {
    window.print();
    return;
  }

  const title = getDisplayTitle(note.title);
  const cardHtml = card?.outerHTML
    ? card.outerHTML
    : `<div class="markdown-preview"><pre>${escapeHtml(buildMarkdownExport(note))}</pre></div>`;

  printWindow.document.write(`<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <title>${escapeHtml(title)}</title>
    ${collectStyleMarkup()}
    <style>
      @page { margin: 12mm; }
      html,
      body {
        margin: 0;
        padding: 0;
        background: oklch(var(--color-paper));
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      body {
        display: flex;
        justify-content: center;
        padding: 1.5rem;
      }
      .markdown-preview {
        max-width: 72ch;
        width: 100%;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      @media print {
        body {
          padding: 0;
          background: oklch(var(--color-paper));
        }
      }
    </style>
  </head>
  <body>
    ${cardHtml}
    <script>
      window.addEventListener("load", () => {
        window.focus();
        window.print();
      });
    </script>
  </body>
</html>`);
  printWindow.document.close();
};
