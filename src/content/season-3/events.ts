import type { Feature, SeasonEvent } from "../types";

/**
 * Временные ивенты сезона. Новый ивент = новый объект в этом массиве.
 * status: "active" — идёт сейчас, "upcoming" — дата известна, "tba" — дата уточняется.
 */
export const seasonEvents: SeasonEvent[] = [
  {
    id: "head-hunt",
    icon: "head",
    title: "Неделя охоты за головами",
    text: "Целую неделю с игроков можно выбить голову. Собирай трофеи, украшай базу и береги собственную.",
    when: "Дата уточняется",
    status: "tba",
  },
];

export const events: Feature = {
  id: "events",
  navLabel: "Ивенты",
  icon: "calendar",
  eyebrow: "Временные события",
  title: "Ивенты по расписанию",
  summary:
    "В течение сезона будут включаться временные события: на неделю-другую в игре появляется особое правило, а потом исчезает. Пропустил — жди следующего раза.",
  status: "in-progress",
  accent: "redstone",
  blocks: [{ type: "custom", component: "events" }],
};
