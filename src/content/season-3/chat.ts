import type { Feature } from "../types";

export type ChatSource = "mc" | "discord" | "telegram";

/** Строки для макета чата (ChatMock). Ники вымышленные. */
export const chatDemo: {
  nick: string;
  source: ChatSource;
  text: string;
  streak?: number;
}[] = [
  { nick: "Brusnika", source: "mc", text: "кто на ледяные пещеры?", streak: 14 },
  { nick: "Tolik", source: "discord", text: "буду через 10 минут, займите место" },
  { nick: "Varya", source: "telegram", text: "скиньте координаты, я с телефона" },
  { nick: "Brusnika", source: "mc", text: "-340 / 12 / 1180, под снежным склоном", streak: 14 },
  { nick: "Omut", source: "mc", text: "захватите кожаную броню, там морозит", streak: 3 },
];

export const chat: Feature = {
  id: "chat",
  navLabel: "Чат",
  icon: "chat",
  eyebrow: "Общение",
  title: "Чат переписан с нуля",
  summary:
    "Игровой чат, Discord и Telegram теперь — один разговор. Профили привязываются к игровому аккаунту по отдельности: можно подключить что-то одно или оба сразу.",
  status: "in-progress",
  accent: "amethyst",
  blocks: [
    { type: "custom", component: "chat-mock" },
    {
      type: "cards",
      columns: 3,
      items: [
        {
          icon: "link",
          title: "Отдельная привязка",
          text: "Discord и Telegram линкуются к Minecraft независимо друг от друга. Не пользуешься одним из них — привязывай только второй.",
        },
        {
          icon: "chat",
          title: "Один чат на всех",
          text: "Сообщения из игры видны в мессенджерах и наоборот — с пометкой, откуда человек пишет.",
        },
        {
          icon: "people",
          title: "Понятно, кто есть кто",
          text: "У привязанного игрока один и тот же профиль везде: по нику в игре видно, кто это в Discord и Telegram.",
        },
      ],
    },
    {
      // TODO: заменить на точные команды, когда привязка будет готова
      type: "steps",
      title: "Как привязать профиль",
      items: [
        {
          title: "Запроси код в игре",
          text: "Зайди на сервер и получи одноразовый код привязки.",
        },
        {
          title: "Отправь код боту",
          text: "В Discord или в Telegram — смотря какой профиль подключаешь.",
        },
        {
          title: "Готово",
          text: "Профиль связан с игровым аккаунтом. Второй мессенджер подключается так же, в любой момент.",
        },
      ],
    },
    {
      type: "callout",
      tone: "info",
      text: "Точные команды привязки опубликуем ближе к старту сезона.",
    },
  ],
};
