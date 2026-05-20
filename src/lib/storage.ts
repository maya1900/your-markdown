import { createDefaultNotes, type Note } from "./notes";
import { defaultPreviewTheme, isPreviewThemeId, type PreviewThemeId } from "./previewThemes";

const notesKey = "your-markdown.notes.v1";
const activeNoteKey = "your-markdown.active-note-id.v1";
const previewThemeKey = "your-markdown.preview-theme.v1";

const isNote = (value: unknown): value is Note => {
  if (!value || typeof value !== "object") {
    return false;
  }

  const note = value as Record<string, unknown>;

  return (
    typeof note.id === "string" &&
    typeof note.title === "string" &&
    typeof note.content === "string" &&
    typeof note.createdAt === "string" &&
    typeof note.updatedAt === "string"
  );
};

export const loadNotes = () => {
  try {
    const rawNotes = localStorage.getItem(notesKey);
    const rawActiveId = localStorage.getItem(activeNoteKey);

    if (!rawNotes) {
      const notes = createDefaultNotes();
      return {
        notes,
        activeNoteId: notes[0]?.id ?? null,
      };
    }

    const parsed = JSON.parse(rawNotes) as unknown;

    if (!Array.isArray(parsed) || !parsed.every(isNote)) {
      const notes = createDefaultNotes();
      return {
        notes,
        activeNoteId: notes[0]?.id ?? null,
      };
    }

    const activeNoteId = parsed.some((note) => note.id === rawActiveId)
      ? rawActiveId
      : parsed[0]?.id ?? null;

    return {
      notes: parsed,
      activeNoteId,
    };
  } catch {
    const notes = createDefaultNotes();
    return {
      notes,
      activeNoteId: notes[0]?.id ?? null,
    };
  }
};

export const saveNotes = (notes: Note[], activeNoteId: string | null) => {
  try {
    localStorage.setItem(notesKey, JSON.stringify(notes));

    if (activeNoteId) {
      localStorage.setItem(activeNoteKey, activeNoteId);
    } else {
      localStorage.removeItem(activeNoteKey);
    }
  } catch {
    // LocalStorage 可能被禁用或容量不足，应用保持可用即可。
  }
};

export const loadPreviewTheme = (): PreviewThemeId => {
  try {
    const value = localStorage.getItem(previewThemeKey);
    return isPreviewThemeId(value) ? value : defaultPreviewTheme;
  } catch {
    return defaultPreviewTheme;
  }
};

export const savePreviewTheme = (theme: PreviewThemeId) => {
  try {
    localStorage.setItem(previewThemeKey, theme);
  } catch {
    // 主题偏好写不进去也不影响核心写作。
  }
};
