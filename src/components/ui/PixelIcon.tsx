import { icons, type IconName } from "./icons";

type Props = {
  name: IconName;
  size?: number;
  /** Перекрасить отдельные символы палитры, например { o: "#ff0000" } */
  colors?: Record<string, string>;
  className?: string;
};

export function PixelIcon({ name, size = 32, colors, className }: Props) {
  const icon = icons[name];
  const palette: Record<string, string> = { ...icon.palette, ...colors };
  const height = icon.grid.length;
  const width = Math.max(...icon.grid.map((row) => row.length));

  // Склеиваем соседние пиксели одного цвета в одну полоску
  const rects: { x: number; y: number; w: number; fill: string }[] = [];
  icon.grid.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      let end = x + 1;
      while (end < row.length && row[end] === ch) end++;
      if (ch !== "." && palette[ch]) {
        rects.push({ x, y, w: end - x, fill: palette[ch] });
      }
      x = end;
    }
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${width} ${height}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      {rects.map((r) => (
        <rect
          key={`${r.x}-${r.y}`}
          x={r.x}
          y={r.y}
          width={r.w}
          height={1}
          fill={r.fill}
        />
      ))}
    </svg>
  );
}
