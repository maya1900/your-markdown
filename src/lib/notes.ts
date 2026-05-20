export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

const defaultContent = `# 今天的笔记

这里可以写 Markdown。左边编辑，右边马上预览。

## 待办

- 整理一个想法
- 记录一段代码
- 写下明天要继续的事

> 保持轻一点，笔记才会越写越多。

\`\`\`ts
type Note = {
  title: string;
  content: string;
};

const saveNote = (note: Note) => {
  localStorage.setItem("draft", JSON.stringify(note));
};
\`\`\`
`;

const secondContent = `# Markdown 小抄

## 常用语法

**加粗**、*斜体*、\`行内代码\` 都可以直接预览。

| 类型 | 写法 |
| --- | --- |
| 标题 | \`# 标题\` |
| 列表 | \`- 项目\` |
| 引用 | \`> 内容\` |

[React Markdown](https://github.com/remarkjs/react-markdown) 负责渲染内容。`;

export const createId = () => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

export const createNote = (overrides: Partial<Pick<Note, "title" | "content">> = {}): Note => {
  const now = new Date().toISOString();

  return {
    id: createId(),
    title: overrides.title ?? "未命名笔记",
    content: overrides.content ?? "# 新笔记\n\n从这里开始写。",
    createdAt: now,
    updatedAt: now,
  };
};

export const createDefaultNotes = (): Note[] => [
  createNote({
    title: "今天的笔记",
    content: defaultContent,
  }),
  createNote({
    title: "Markdown 小抄",
    content: secondContent,
  }),
];

export const getDisplayTitle = (title: string) => {
  const trimmed = title.trim();
  return trimmed.length > 0 ? trimmed : "未命名笔记";
};

export const getNoteExcerpt = (content: string) => {
  const cleaned = content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`[\]()|~-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleaned) {
    return "没有正文内容";
  }

  return cleaned.length > 78 ? `${cleaned.slice(0, 78)}...` : cleaned;
};

export const formatDateTime = (value: string) =>
  new Intl.DateTimeFormat("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));

export const sortNotesByUpdatedAt = (notes: Note[]) =>
  [...notes].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
