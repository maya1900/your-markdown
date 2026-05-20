import { FilePlus2, Search } from "lucide-react";

interface EmptyStateProps {
  actionLabel?: string;
  description: string;
  icon: "note" | "search";
  onAction?: () => void;
  title: string;
}

const icons = {
  note: FilePlus2,
  search: Search,
};

export function EmptyState({ actionLabel, description, icon, onAction, title }: EmptyStateProps) {
  const Icon = icons[icon];

  return (
    <div className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-lg border border-dashed border-stone-300/80 bg-[oklch(var(--color-panel)/0.48)] px-6 py-10 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[oklch(var(--color-accent-soft))] text-[oklch(var(--color-accent))]">
        <Icon aria-hidden="true" className="h-5 w-5" />
      </div>
      <div className="max-w-64 space-y-1">
        <h2 className="text-base font-semibold text-[oklch(var(--color-ink))]">{title}</h2>
        <p className="text-sm leading-6 text-[oklch(var(--color-muted))]">{description}</p>
      </div>
      {actionLabel && onAction ? (
        <button className="button-primary" type="button" onClick={onAction}>
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}
