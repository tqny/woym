const statusConfig: Record<string, { label: string; textClass: string; bgVar: string }> = {
  scheduled: { label: "Scheduled", textClass: "text-status-scheduled", bgVar: "var(--color-status-scheduled)" },
  preparing: { label: "Preparing...", textClass: "text-status-preparing", bgVar: "var(--color-status-preparing)" },
  ready: { label: "Ready", textClass: "text-status-ready", bgVar: "var(--color-status-ready)" },
  in_progress: { label: "In Progress", textClass: "text-status-in-progress", bgVar: "var(--color-status-in-progress)" },
  completed: { label: "Completed", textClass: "text-status-completed", bgVar: "var(--color-status-completed)" },
  missed: { label: "Missed", textClass: "text-status-missed", bgVar: "var(--color-status-missed)" },
};

export function StatusBadge({ status }: { status: string }) {
  const config = statusConfig[status];

  if (!config) {
    return (
      <span className="inline-flex items-center rounded-full bg-bg-elevated px-[var(--space-3)] py-[var(--space-1)] text-[length:var(--text-xs)] font-medium text-text-muted">
        {status}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-[var(--space-3)] py-[var(--space-1)] text-[length:var(--text-xs)] font-medium ${config.textClass}`}
      style={{ backgroundColor: `color-mix(in srgb, ${config.bgVar} 15%, transparent)` }}
    >
      {config.label}
    </span>
  );
}
