# Maylan Craft — Сезон 3

Страница-анонс 3 сезона приватного ванильного сервера Maylan Craft.
Next.js (App Router) + TypeScript + Tailwind CSS v4, полностью статическая.

## Запуск

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # продакшен-сборка
npm run lint
```

## Деплой на GitHub Pages

Репозиторий настроен на статический экспорт (`output: "export"` в `next.config.ts`) и автодеплой через GitHub Actions (`.github/workflows/deploy.yml`).

1. Запушь проект в GitHub (ветка `main`).
2. Открой **Settings → Pages** в репозитории.
3. В разделе **Build and deployment → Source** выбери **GitHub Actions**.

При каждом пуше в `main` сайт автоматически соберётся в `out/` и опубликуется. `basePath` подставляется автоматически из настроек GitHub Pages (работает и для `username.github.io/repo`, и для своего домена).

## Где что лежит

```
src/
  content/                 ← весь текст сайта, вёрстку трогать не нужно
    site.ts                ссылки для заявок, дата старта сезона
    types.ts               типы фич и блоков
    season-3/
      index.ts             реестр фич: порядок секций и хотбара
      minecraft-26-4.ts    по файлу на фичу
      fabric.ts  chat.ts  daystreaks.ts  community.ts  events.ts  coming-soon.ts
  components/
    layout/                Hero, HotbarNav, Footer
    feature/               FeatureSection — обёртка секции
    blocks/                BlockRenderer — рендер типовых блоков
    custom/                интерактив: ChatMock, StreakDemo, EventList
    ui/                    PixelIcon + icons.ts, кнопки, бейджи
```

## Как добавить новую фичу

1. Создай файл `src/content/season-3/my-feature.ts`:

```ts
import type { Feature } from "../types";

export const myFeature: Feature = {
  id: "my-feature",          // якорь: /#my-feature
  navLabel: "Фича",          // подпись в хотбаре
  icon: "crystal",           // любая иконка из components/ui/icons.ts
  eyebrow: "Категория",
  title: "Заголовок секции",
  summary: "Пара предложений о сути.",
  status: "in-progress",     // ready | in-progress | planned
  accent: "amethyst",        // ice | grass | gold | redstone | amethyst | copper
  blocks: [
    { type: "cards", columns: 3, items: [{ icon: "bolt", title: "…", text: "…" }] },
    { type: "callout", tone: "info", text: "…" },
  ],
};
```

2. Добавь её в массив в `src/content/season-3/index.ts`.

Секция, номер, якорь и слот в хотбаре появятся сами.

Если фича ещё не готова к показу — поставь `status: "planned"` и `blocks: []`: получится карточка-тизер.

### Типы блоков

| `type`    | Что рисует                                   |
| --------- | -------------------------------------------- |
| `prose`   | абзацы текста                                |
| `facts`   | ряд «подпись — значение»                     |
| `cards`   | сетка карточек с иконками (2 или 3 колонки)  |
| `pillars` | крупные пронумерованные блоки со списками    |
| `compare` | таблица «было / стало»                       |
| `steps`   | пронумерованные шаги                         |
| `callout` | заметка или предупреждение со ссылкой        |
| `custom`  | интерактивный компонент из `components/custom` |

Новый тип блока: опиши его в `Block` (`content/types.ts`) и добавь `case` в `components/blocks/BlockRenderer.tsx` — TypeScript подскажет, если что-то забыто.

## Как добавить ивент

Допиши объект в массив `seasonEvents` в `src/content/season-3/events.ts`:

```ts
{
  id: "double-xp",
  icon: "star",
  title: "Название",
  text: "Что происходит.",
  when: "1–7 декабря",
  status: "upcoming",        // active | upcoming | tba
  rules: ["Необязательный список правил"],
}
```

## Что нужно заполнить (помечено `TODO` в коде)

- `content/site.ts` — дата старта сезона
- `content/season-3/daystreaks.ts` — реальные пороги, названия и цвета значков
- `content/season-3/chat.ts` — точные шаги и команды привязки профилей
- `content/season-3/minecraft-26-4.ts` — `dropName`, когда Mojang объявит официальное название дропа

## Иконки

Вся графика — собственный пиксель-арт, текстуры Minecraft не используются. Иконка — это сетка символов в `components/ui/icons.ts`; новая запись там сразу доступна по имени в контенте.

Сведения о версии 26.4 пересказаны по [Minecraft Wiki](https://minecraft.wiki/w/Fourth_Drop_2026).
Проект неофициальный и не связан с Mojang и Microsoft.
