import type { Feature } from "../types";

/** Тизер для того, что ещё не анонсировано. Удали из реестра, когда станет не нужен. */
export const comingSoon: Feature = {
  id: "soon",
  navLabel: "Скоро",
  icon: "question",
  eyebrow: "Это ещё не всё",
  title: "Список не окончательный",
  summary:
    "Над сезоном продолжается работа. Новые фичи будут появляться на этой странице по мере готовности — заглядывай.",
  status: "planned",
  accent: "ice",
  blocks: [],
};
