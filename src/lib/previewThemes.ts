export type PreviewThemeId = "washi" | "forest" | "ink" | "sakura";

export interface PreviewTheme {
  id: PreviewThemeId;
  label: string;
  swatch: string;
}

export const previewThemes: PreviewTheme[] = [
  {
    id: "washi",
    label: "和纸",
    swatch: "bg-[oklch(0.94_0.028_92)]",
  },
  {
    id: "forest",
    label: "森林",
    swatch: "bg-[oklch(0.76_0.08_145)]",
  },
  {
    id: "ink",
    label: "墨迹",
    swatch: "bg-[oklch(0.34_0.025_248)]",
  },
  {
    id: "sakura",
    label: "樱草",
    swatch: "bg-[oklch(0.86_0.055_22)]",
  },
];

export const defaultPreviewTheme: PreviewThemeId = "washi";

export const isPreviewThemeId = (value: unknown): value is PreviewThemeId =>
  typeof value === "string" && previewThemes.some((theme) => theme.id === value);
