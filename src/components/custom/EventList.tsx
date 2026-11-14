import { PixelIcon } from "@/components/ui/PixelIcon";
import { seasonEvents } from "@/content/season-3/events";
import type { EventStatus } from "@/content/types";

const statusLabels: Record<EventStatus, { text: string; color: string }> = {
  active: { text: "Идёт сейчас", color: "#6cc24a" },
  upcoming: { text: "Скоро", color: "#ffc83d" },
  tba: { text: "Анонс", color: "#9babbd" },
};

/** Карточки временных ивентов из content/season-3/events.ts */
export function EventList() {
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {seasonEvents.map((event) => {
        const status = statusLabels[event.status];
        return (
          <li key={event.id} className="pixel-frame flex flex-col p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="pixel-slot flex size-20 shrink-0 items-center justify-center">
                <PixelIcon name={event.icon} size={52} />
              </div>
              <span
                className="border-[3px] border-line bg-deep px-2.5 py-1 font-pixel text-sm leading-none"
                style={{ color: status.color }}
              >
                {status.text}
              </span>
            </div>
            <h3 className="mt-5 font-pixel text-3xl leading-none font-bold text-white">
              {event.title}
            </h3>
            <p className="mt-3 text-ink/85">{event.text}</p>
            {event.rules && (
              <ul className="mt-3 space-y-1.5">
                {event.rules.map((rule) => (
                  <li key={rule} className="flex gap-3 text-[0.95rem] text-ink/90">
                    <span className="mt-2 size-2 shrink-0 bg-(--accent)" aria-hidden="true" />
                    {rule}
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-auto flex items-center gap-2 pt-5 font-pixel text-lg text-(--accent)">
              <PixelIcon name="calendar" size={20} />
              {event.when}
            </p>
          </li>
        );
      })}
      <li className="flex min-h-56 flex-col items-center justify-center border-[3px] border-dashed border-white/15 p-6 text-center">
        <PixelIcon name="question" size={48} className="bob" />
        <p className="mt-4 font-pixel text-xl text-muted">Следующий ивент — скоро</p>
      </li>
    </ul>
  );
}
