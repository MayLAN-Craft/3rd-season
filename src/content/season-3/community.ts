import type { Feature } from "../types";

export const community: Feature = {
  id: "community",
  navLabel: "Комьюнити",
  icon: "people",
  eyebrow: "Discord и Telegram",
  title: "Больше, чем сервер",
  summary:
    "Discord и Telegram переоформлены вокруг людей, а не только вокруг Minecraft. Это место, где можно собрать пати в другую игру, поболтать на любую тему и остаться на связи между сезонами.",
  status: "ready",
  accent: "gold",
  blocks: [
    {
      type: "cards",
      columns: 3,
      items: [
        {
          icon: "gamepad",
          title: "Пати в другие игры",
          text: "Надоело копать — зови народ в кооп, шутер или настолку. Искать компанию теперь можно прямо у нас.",
        },
        {
          icon: "chat",
          title: "Разговоры по темам",
          text: "Отдельные пространства для разных интересов, чтобы обсуждения не тонули в общем чате.",
        },
        {
          icon: "grass",
          title: "Minecraft никуда не делся",
          text: "Новости сервера, анонсы ивентов и общий чат с игрой — всё на месте, просто теперь это часть чего-то большего.",
        },
      ],
    },
    { type: "custom", component: "apply" },
  ],
};
