import { ApplyButtons } from "@/components/ui/ApplyButtons";
import { site } from "@/content/site";

const COLUMNS = 96;
const ROWS = 14;

/** Детерминированный «шум» — высота столбца блоков */
function ridge(i: number, seed: number, base: number, amp: number) {
  const n =
    Math.sin(i * 0.31 + seed) +
    0.6 * Math.sin(i * 0.83 + seed * 2.3) +
    0.3 * Math.sin(i * 2.1 + seed * 0.7);
  return Math.max(1, Math.round(base + amp * n));
}

/** Блочный заснеженный хребет внизу героя */
function Terrain() {
  const columns = Array.from({ length: COLUMNS }, (_, i) => i);
  return (
    <svg
      viewBox={`0 0 ${COLUMNS} ${ROWS}`}
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-32 w-full sm:h-44 lg:h-56"
    >
      {columns.map((i) => {
        const h = ridge(i, 1.7, 8, 2.6);
        return <rect key={`b${i}`} x={i} y={ROWS - h} width={1.02} height={h} fill="#16324a" />;
      })}
      {columns.map((i) => {
        const h = ridge(i, 4.2, 4.5, 1.8);
        const y = ROWS - h;
        return (
          <g key={`f${i}`}>
            <rect x={i} y={y} width={1.02} height={h} fill="#2c6d99" />
            <rect x={i} y={y + 1} width={1.02} height={1} fill="#5fa8d3" />
            <rect x={i} y={y} width={1.02} height={1} fill="#eef9ff" />
          </g>
        );
      })}
    </svg>
  );
}

export function Hero() {
  return (
    <header className="relative isolate overflow-hidden bg-gradient-to-b from-[#070b12] via-night to-[#143049]">
      <div className="snow snow-far" />
      <Terrain />
      <div className="snow snow-near" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 pt-16 pb-44 text-center sm:pt-24 sm:pb-60 lg:pb-72">
        <p className="font-pixel text-lg tracking-[0.2em] text-ice uppercase sm:text-2xl">
          Приватный ванильный сервер
        </p>

        <h1 className="hero-title mt-6">
          <span className="block">MAYLAN</span>
          <span className="block">CRAFT</span>
        </h1>

        <div className="mt-10 -rotate-3 border-[3px] border-line bg-gold px-5 py-2 font-display text-lg text-[#2a1c00] shadow-[inset_3px_3px_0_rgb(255_255_255/0.45),inset_-3px_-4px_0_rgb(0_0_0/0.25),0_5px_0_#04070b] sm:text-3xl">
          СЕЗОН {site.season}
        </div>

        <p className="mt-10 max-w-2xl text-lg text-ink/90 sm:text-xl">
          Minecraft 26.4 Deep Freeze, переход на Fabric, переписанный чат, дейстрики, система MDP,
          новые достижения, временные ивенты и комьюнити, которое играет не только в Minecraft.
        </p>

        <p className="mt-4 font-pixel text-lg text-muted">
          Старт сезона: <span className="text-ink">{site.startDate}</span>
        </p>

        <ApplyButtons className="mt-8 justify-center" />
      </div>
    </header>
  );
}
