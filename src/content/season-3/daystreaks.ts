import type { Feature } from "../types";

export type StreakTier = {
  /** Сколько дней подряд нужно для этого значка */
  minDays: number;
  /** Символ значка из шрифта Minecraft */
  symbol: string;
  /** Цвет в формате Minecraft */
  color: string;
};

export const streakTiers: StreakTier[] = [
  { minDays: 0, symbol: "✦", color: "#686868" },
  { minDays: 1, symbol: "🔥", color: "#AAAAAA" },
  { minDays: 3, symbol: "🔥", color: "#FFFF55" },
  { minDays: 7, symbol: "🔥", color: "#FFAA00" },
  { minDays: 14, symbol: "🔥", color: "#FF5555" },
  { minDays: 30, symbol: "⚡", color: "#FF55FF" },
  { minDays: 100, symbol: "★", color: "#55FFFF" },
];

export const daystreaks: Feature = {
  id: "daystreaks",
  navLabel: "Дейстрики",
  icon: "flame",
  eyebrow: "Активность",
  title: "Новые дейстрики",
  summary:
    "Суффикс рядом с ником, который показывает, сколько дней подряд ты заходишь на сервер. Чем длиннее серия — тем круче цвет и значок.",
  accent: "copper",
  blocks: [
    { type: "custom", component: "streak-demo" },
    {
      type: "cards",
      columns: 3,
      items: [
        {
          icon: "flame",
          title: "Растёт каждый день",
          text: "Зашёл на сервер — серия продолжается. На 1, 3, 7, 14, 30 и 100 днях суффикс меняет цвет и значок.",
        },
        {
          icon: "snowflake",
          title: "Заморозка серии",
          text: "Уезжаешь, сессия, болеешь? По уважительной причине текущий значок можно заморозить — серия не сгорит, пока тебя нет.",
        },
        {
          icon: "chat",
          title: "Видно всем",
          text: "Суффикс отображается рядом с ником в чате и в списке игроков, а лидеры попадают в топ по дейстрикам.",
        },
      ],
    },
  ],
};
