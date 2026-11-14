import type { Status } from "@/content/types";

const labels: Record<Status, { text: string; color: string }> = {
  ready: { text: "Готово", color: "#6cc24a" },
  "in-progress": { text: "В разработке", color: "#ffc83d" },
  planned: { text: "Скоро", color: "#9babbd" },
};

export function StatusBadge({ status }: { status: Status }) {
  const { text, color } = labels[status];
  return (
    <span
      className="inline-flex items-center gap-2 border-[3px] border-line bg-deep px-2.5 py-1 font-pixel text-sm leading-none"
      style={{ color }}
    >
      <span className="size-2" style={{ background: color }} aria-hidden="true" />
      {text}
    </span>
  );
}
