import type { IconName } from "@/components/ui/icons";
import type { Feature } from "../types";

export type StreakTier = {
  /** Сколько дней подряд нужно для этого значка */
  minDays: number;
  name: string;
  icon: IconName;
  color: string;
};

/**
 * TODO: пороги, названия и цвета — заглушки для демо.
 * Подставь реальные значения, когда система будет готова:
 * интерактив на странице подхватит их автоматически.
 */
export const streakTiers: StreakTier[] = [
  { minDays: 1, name: "Искра", icon: "spark", color: "#9babbd" },
  { minDays: 3, name: "Огонёк", icon: "flame", color: "#ffd76b" },
  { minDays: 7, name: "Костёр", icon: "flame", color: "#ff8a3d" },
  { minDays: 14, name: "Пламя", icon: "flame", color: "#ff5a4f" },
  { minDays: 30, name: "Пламя душ", icon: "flame", color: "#5fe0d0" },
  { minDays: 60, name: "Аметист", icon: "star", color: "#b98cff" },
  { minDays: 100, name: "Легенда", icon: "star", color: "#ffc83d" },
];

export const daystreaks: Feature = {
  id: "daystreaks",
  navLabel: "Дейстрики",
  icon: "flame",
  eyebrow: "Активность",
  title: "Новые дейстрики",
  summary:
    "Суффикс рядом с ником, который показывает, сколько дней подряд ты заходишь на сервер. Чем длиннее серия — тем круче цвет и значок.",
  status: "in-progress",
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
          text: "Зашёл на сервер — серия продолжается. На определённых отметках суффикс меняет цвет и значок.",
        },
        {
          icon: "snowflake",
          title: "Заморозка серии",
          text: "Уезжаешь, сессия, болеешь? По уважительной причине текущий значок можно заморозить — серия не сгорит, пока тебя нет.",
        },
        {
          icon: "chat",
          title: "Видно всем",
          text: "Суффикс отображается рядом с ником в чате и в списке игроков.",
        },
      ],
    },
  ],
};
