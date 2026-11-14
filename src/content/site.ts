/** Общие настройки сайта. Всё, что меняется чаще всего, лежит здесь. */
export const site = {
  name: "Maylan Craft",
  season: 3,
  tagline: "Приватный ванильный сервер. Новый сезон — с чистого листа.",
  description:
    "3 сезон Maylan Craft: Minecraft 26.4, переход на Fabric, новый чат с привязкой Discord и Telegram, дейстрики, временные ивенты и обновлённое комьюнити.",
  /** TODO: дата старта сезона, например «20 декабря 2026». null — «дата уточняется». */
  startDate: null as string | null,
  /** Куда подавать заявку на сервер */
  apply: {
    discord: "https://discord.gg/vW5V8bKhve",
    telegram: "https://t.me/maylancraft_bot",
  },
};
