import type { IconName } from "@/components/ui/icons";

/** Готовность фичи. `planned` показывает секцию как тизер «Скоро». */
export type Status = "ready" | "in-progress" | "planned";

export type Accent = "ice" | "grass" | "gold" | "redstone" | "amethyst" | "copper";

export const accentColors: Record<Accent, string> = {
  ice: "#7fd6ff",
  grass: "#6cc24a",
  gold: "#ffc83d",
  redstone: "#ff6a5c",
  amethyst: "#b98cff",
  copper: "#f0935f",
};

/** Имена интерактивных блоков из src/components/custom/index.tsx */
export type CustomBlockName = "chat-mock" | "streak-demo" | "events" | "apply";

export type CardItem = {
  icon?: IconName;
  eyebrow?: string;
  title: string;
  /** Оригинальное (английское) название, показывается мелко рядом */
  original?: string;
  text: string;
};

export type Block =
  /** Обычные абзацы текста */
  | { type: "prose"; paragraphs: string[] }
  /** Ряд коротких фактов «подпись — значение» */
  | { type: "facts"; items: { label: string; value: string }[] }
  /** Сетка карточек с иконками */
  | { type: "cards"; title?: string; columns?: 2 | 3; items: CardItem[] }
  /** Крупные «столпы» со списком пунктов */
  | {
      type: "pillars";
      items: { icon: IconName; title: string; text: string; points: string[] }[];
    }
  /** Таблица сравнения «было / стало» */
  | {
      type: "compare";
      before: string;
      after: string;
      rows: { label: string; before: string; after: string }[];
    }
  /** Пронумерованные шаги */
  | { type: "steps"; title?: string; items: { title: string; text: string }[] }
  /** Заметка / предупреждение */
  | {
      type: "callout";
      tone: "info" | "warn";
      text: string;
      link?: { href: string; label: string };
    }
  /** Интерактивный компонент под конкретную фичу */
  | { type: "custom"; component: CustomBlockName };

export type Feature = {
  /** Якорь секции: /#id */
  id: string;
  /** Короткая подпись в хотбаре */
  navLabel: string;
  icon: IconName;
  eyebrow: string;
  title: string;
  summary: string;
  status: Status;
  accent: Accent;
  blocks: Block[];
};

export type EventStatus = "active" | "upcoming" | "tba";

export type SeasonEvent = {
  id: string;
  icon: IconName;
  title: string;
  text: string;
  /** Когда проходит, свободным текстом: «1–7 декабря» */
  when: string;
  status: EventStatus;
  rules?: string[];
};
