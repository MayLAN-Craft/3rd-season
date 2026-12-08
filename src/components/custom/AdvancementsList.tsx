import { PixelIcon } from "@/components/ui/PixelIcon";
import {
  changedAdvancements,
  movedAdvancements,
  newAdvancements,
  newTrophies,
  trophiesAndConfig,
} from "@/content/season-3/advancements";

function ChangelogDetails({
  title,
  count,
  items,
}: {
  title: string;
  count: number;
  items: string[];
}) {
  return (
    <details className="pixel-frame group">
      <summary className="focus-ring flex cursor-pointer list-none items-center justify-between gap-4 p-5 select-none">
        <span className="flex items-center gap-3 font-pixel text-xl text-white">
          <span className="h-3 w-3 bg-(--accent)" aria-hidden="true" />
          {title}
        </span>
        <span className="flex items-center gap-3 font-pixel text-base text-muted">
          <span>{count}</span>
          <span className="text-(--accent) transition-transform group-open:rotate-90" aria-hidden="true">
            ▸
          </span>
        </span>
      </summary>
      <ul className="space-y-2.5 border-t-[3px] border-line px-5 py-5">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink/90">
            <span className="mt-2 size-2 shrink-0 bg-(--accent)" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </details>
  );
}

/** Список новых достижений, трофеев и подробный чейнджлог BACAP 1.22 */
export function AdvancementsList() {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="mb-4 flex items-center gap-3 font-pixel text-2xl font-semibold text-white">
          <span className="h-3 w-3 bg-(--accent)" aria-hidden="true" />
          Новые достижения по вкладкам
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {newAdvancements.map((cat) => (
            <div key={cat.original} className="pixel-frame flex flex-col p-5">
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="font-pixel text-xl text-white">{cat.name}</h4>
                <span className="font-pixel text-sm text-(--accent)">+{cat.items.length}</span>
              </div>
              <p className="text-xs text-muted">{cat.original}</p>
              <ul className="mt-3 space-y-1.5">
                {cat.items.map((name) => (
                  <li key={name} className="flex gap-2.5 text-sm leading-snug text-ink/90">
                    <span className="mt-1.5 size-1.5 shrink-0 bg-(--accent)" aria-hidden="true" />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="pixel-slot flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:gap-6">
        <div className="flex items-center gap-3 shrink-0">
          <PixelIcon name="trophy" size={32} />
          <div>
            <p className="font-pixel text-sm tracking-wider text-(--accent) uppercase">
              Новые трофеи
            </p>
            <p className="font-pixel text-xl text-white">6 наград</p>
          </div>
        </div>
        <ul className="flex flex-wrap gap-2">
          {newTrophies.map((trophy) => (
            <li
              key={trophy}
              className="border-[3px] border-line bg-panel px-3 py-1 font-pixel text-sm text-ink"
            >
              {trophy}
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-4">
        <ChangelogDetails
          title="Изменённые достижения и исправления"
          count={changedAdvancements.length}
          items={changedAdvancements}
        />
        <ChangelogDetails
          title="Перемещения в дереве достижений"
          count={movedAdvancements.length}
          items={movedAdvancements}
        />
        <ChangelogDetails
          title="Трофеи, награды и настройки"
          count={trophiesAndConfig.length}
          items={trophiesAndConfig}
        />
      </div>
    </div>
  );
}
