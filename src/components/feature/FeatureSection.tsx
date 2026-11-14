import { BlockRenderer } from "@/components/blocks/BlockRenderer";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { accentColors, type Feature } from "@/content/types";

export function FeatureSection({ feature, index }: { feature: Feature; index: number }) {
  const number = String(index + 1).padStart(2, "0");
  const isTeaser = feature.status === "planned" && feature.blocks.length === 0;

  return (
    <section
      id={feature.id}
      aria-labelledby={`${feature.id}-title`}
      className="scroll-mt-24 px-4 py-20 sm:py-28"
      style={{ "--accent": accentColors[feature.accent] } as React.CSSProperties}
    >
      <div className="mx-auto max-w-6xl">
        {isTeaser ? (
          <div className="pixel-frame flex flex-col items-center border-dashed px-6 py-14 text-center">
            <PixelIcon name={feature.icon} size={72} className="bob" />
            <p className="mt-6 font-pixel text-lg tracking-widest text-(--accent) uppercase">
              {feature.eyebrow}
            </p>
            <h2
              id={`${feature.id}-title`}
              className="mt-4 font-display text-xl leading-snug text-white sm:text-3xl"
            >
              {feature.title}
            </h2>
            <p className="mt-4 max-w-xl text-lg text-muted">{feature.summary}</p>
          </div>
        ) : (
          <>
            <header className="flex flex-col gap-6 sm:flex-row sm:items-end">
              <span className="section-number text-6xl sm:text-8xl" aria-hidden="true">
                {number}
              </span>
              <div className="min-w-0 sm:pb-2">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-pixel text-lg tracking-widest text-(--accent) uppercase">
                    {feature.eyebrow}
                  </p>
                  <StatusBadge status={feature.status} />
                </div>
                <h2
                  id={`${feature.id}-title`}
                  className="mt-3 font-display text-xl leading-snug text-white sm:text-3xl lg:text-4xl"
                >
                  {feature.title}
                </h2>
              </div>
            </header>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink/90 sm:text-xl">
              {feature.summary}
            </p>
            <div className="mt-10 space-y-10">
              {feature.blocks.map((block, i) => (
                <BlockRenderer key={i} block={block} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
