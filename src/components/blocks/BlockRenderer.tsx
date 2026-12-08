import { customBlocks } from "@/components/custom";
import { PixelIcon } from "@/components/ui/PixelIcon";
import type { Block } from "@/content/types";

type Of<T extends Block["type"]> = Extract<Block, { type: T }>;

function Prose({ block }: { block: Of<"prose"> }) {
  return (
    <div className="max-w-3xl space-y-4 text-lg text-ink/90">
      {block.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

function Facts({ block }: { block: Of<"facts"> }) {
  return (
    <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {block.items.map((item) => (
        <div key={item.label} className="pixel-slot px-4 py-3">
          <dt className="text-sm text-muted">{item.label}</dt>
          <dd className="mt-1 font-pixel text-xl font-semibold text-(--accent) sm:text-2xl">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Cards({ block }: { block: Of<"cards"> }) {
  const cols = block.columns === 2 ? "md:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <div>
      {block.title && (
        <h3 className="mb-4 flex items-center gap-3 font-pixel text-2xl font-semibold text-white">
          <span className="h-3 w-3 bg-(--accent)" aria-hidden="true" />
          {block.title}
        </h3>
      )}
      <ul className={`grid gap-4 ${cols}`}>
        {block.items.map((item) => (
          <li key={item.title} className="pixel-frame flex gap-4 p-5">
            {item.icon && (
              <div className="pixel-slot flex size-14 shrink-0 items-center justify-center">
                <PixelIcon name={item.icon} size={32} />
              </div>
            )}
            <div className="min-w-0">
              {item.eyebrow && (
                <p className="font-pixel text-sm tracking-wider text-(--accent) uppercase">
                  {item.eyebrow}
                </p>
              )}
              <h4 className="font-pixel text-xl leading-tight font-semibold text-white">
                {item.title}
              </h4>
              {item.original && <p className="text-xs text-muted">{item.original}</p>}
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink/85">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Pillars({ block }: { block: Of<"pillars"> }) {
  return (
    <ol className="grid gap-5 lg:grid-cols-3">
      {block.items.map((item, i) => (
        <li key={item.title} className="pixel-frame relative p-6 pt-8">
          <span className="absolute -top-4 left-5 border-[3px] border-line bg-(--accent) px-2 font-pixel text-lg font-bold text-deep">
            {i + 1}
          </span>
          <PixelIcon name={item.icon} size={56} />
          <h3 className="mt-4 font-pixel text-2xl leading-tight font-bold text-white">
            {item.title}
          </h3>
          <p className="mt-3 text-ink/85">{item.text}</p>
          <ul className="mt-4 space-y-2">
            {item.points.map((point) => (
              <li key={point} className="flex gap-3 text-[0.95rem] text-ink/90">
                <span className="mt-2 size-2 shrink-0 bg-(--accent)" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

function Compare({ block }: { block: Of<"compare"> }) {
  return (
    <div className="pixel-frame overflow-x-auto">
      <table className="w-full min-w-[34rem] border-collapse text-left">
        <thead>
          <tr className="font-pixel text-lg">
            <th className="w-1/4 p-4 font-normal text-muted">
              <span className="sr-only">Параметр</span>
            </th>
            <th className="p-4 font-semibold text-muted">{block.before}</th>
            <th className="p-4 font-semibold text-(--accent)">{block.after}</th>
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row) => (
            <tr key={row.label} className="border-t-[3px] border-line align-top">
              <th scope="row" className="p-4 font-pixel text-lg font-semibold text-white">
                {row.label}
              </th>
              <td className="p-4 text-muted">{row.before}</td>
              <td className="p-4 text-ink">{row.after}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Steps({ block }: { block: Of<"steps"> }) {
  return (
    <div>
      {block.title && (
        <h3 className="mb-4 font-pixel text-2xl font-semibold text-white">{block.title}</h3>
      )}
      <ol className="grid gap-4 md:grid-cols-3">
        {block.items.map((item, i) => (
          <li key={item.title} className="pixel-slot flex gap-4 p-5">
            <span className="font-pixel text-4xl leading-none font-bold text-(--accent)">
              {i + 1}
            </span>
            <div>
              <h4 className="font-pixel text-xl leading-tight font-semibold text-white">
                {item.title}
              </h4>
              <p className="mt-1 text-[0.95rem] text-ink/85">{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function formatInlineCode(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, i) =>
    part.startsWith("`") && part.endsWith("`") ? (
      <code
        key={i}
        className="border-2 border-line bg-deep px-1.5 py-0.5 font-pixel text-base text-(--accent)"
      >
        {part.slice(1, -1)}
      </code>
    ) : (
      part
    ),
  );
}

function List({ block }: { block: Of<"list"> }) {
  return (
    <div className="pixel-frame p-6 sm:p-8">
      {block.title && (
        <h3 className="mb-4 font-pixel text-2xl font-semibold text-white">{block.title}</h3>
      )}
      <ul className="space-y-3.5">
        {block.items.map((item) => (
          <li key={item} className="flex gap-3.5 text-base leading-relaxed text-ink/90 sm:text-lg">
            <span className="mt-2.5 size-2.5 shrink-0 bg-(--accent)" aria-hidden="true" />
            <span>{formatInlineCode(item)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Callout({ block }: { block: Of<"callout"> }) {
  const color = block.tone === "warn" ? "#ffc83d" : "#7fd6ff";
  return (
    <aside
      className="flex flex-col gap-2 border-[3px] border-line border-l-[9px] bg-panel px-5 py-4 text-ink/90 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
      style={{ borderLeftColor: color }}
    >
      <p>{block.text}</p>
      {block.link && (
        <a
          href={block.link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring shrink-0 font-pixel text-lg underline underline-offset-4"
          style={{ color }}
        >
          {block.link.label} →
        </a>
      )}
    </aside>
  );
}

/** Выбирает компонент по полю `type`. Новый тип блока = новый case. */
export function BlockRenderer({ block }: { block: Block }) {
  switch (block.type) {
    case "prose":
      return <Prose block={block} />;
    case "facts":
      return <Facts block={block} />;
    case "cards":
      return <Cards block={block} />;
    case "pillars":
      return <Pillars block={block} />;
    case "compare":
      return <Compare block={block} />;
    case "steps":
      return <Steps block={block} />;
    case "list":
      return <List block={block} />;
    case "callout":
      return <Callout block={block} />;
    case "custom":
      return customBlocks[block.component]();
  }
}
