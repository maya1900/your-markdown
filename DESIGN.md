# Design

## Overview

Your Markdown is a restrained product UI with a Japanese stationery and natural-paper atmosphere. The interface should feel like writing on organized paper beside a calm desk: soft neutral surfaces, botanical accents, precise borders, readable type, and no large gradient treatments.

## Color

Use OKLCH tokens. The palette is light, warm, and restrained.

```css
:root {
  --color-paper: oklch(0.982 0.009 88);
  --color-surface: oklch(0.965 0.012 93);
  --color-panel: oklch(0.944 0.016 101);
  --color-ink: oklch(0.255 0.023 82);
  --color-muted: oklch(0.51 0.025 82);
  --color-border: oklch(0.855 0.023 92);
  --color-accent: oklch(0.58 0.083 145);
  --color-accent-soft: oklch(0.89 0.052 142);
  --color-danger: oklch(0.57 0.13 31);
  --color-code: oklch(0.23 0.018 86);
}
```

Color strategy: Restrained. Accent green should stay under 10% of the surface and be reserved for primary actions, active note state, focus rings, and selected metadata.

## Typography

Use a system UI stack for the application and a monospace stack for editor/code.

```css
--font-ui: ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
--font-mono: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
```

Type scale:
- 12px: metadata and compact labels
- 14px: secondary UI and note excerpts
- 16px: body, editor, preview text
- 20px: section titles
- 28px: app title or main title field

Keep product UI fixed-size, not fluid. Markdown preview prose should cap at 72ch.

## Layout

Desktop layout:
- Left sidebar: note list, search, create button, delete controls.
- Center editor: title field and Markdown textarea.
- Right preview: rendered Markdown with syntax-highlighted code.

The layout should use clear vertical divisions rather than heavy cards. Panels can be tinted paper surfaces with 1px borders and subtle shadows only where needed. No nested cards.

Responsive layout:
- Wide screens: three-column app shell.
- Medium screens: note list above or beside editor, preview remains visible.
- Small screens: stack into tabs or vertical panels so editing and preview remain usable.

## Components

Buttons:
- Rounded 8px or less.
- Primary button uses accent green with clear hover and focus states.
- Icon buttons use lucide-react icons with accessible labels.

Inputs:
- Search and title fields should feel like paper forms: low contrast fill, precise border, strong focus ring.
- Textarea should use monospace and line-height suitable for writing.

Note list:
- Active note uses a soft green tint and stronger text.
- Each row shows title, excerpt, and updated date.
- Empty and search-empty states should be concise and useful.

Preview:
- Markdown headings, lists, links, blockquotes, tables, and code blocks are styled.
- Code blocks use syntax highlighting and scroll horizontally when needed.

## Motion

Use 150-200ms transitions for hover, focus, selection, and panel reveal. Do not animate layout properties. Respect `prefers-reduced-motion`.

## Copy

Use clear Simplified Chinese labels:
- 新建
- 搜索笔记
- 标题
- Markdown 内容
- 预览
- 删除

Keep empty-state copy short and practical.
