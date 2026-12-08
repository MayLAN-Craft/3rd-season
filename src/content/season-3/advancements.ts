import type { Feature } from "../types";

export type AdvancementCategory = {
  name: string;
  original: string;
  items: string[];
};

export const newAdvancements: AdvancementCategory[] = [
  {
    name: "Шахты",
    original: "Mining",
    items: [
      "Glaciator",
      "Thinner Ice!",
      "Frostburn",
      "Aracold",
      "Slide on By",
      "Geothermal Spring",
    ],
  },
  {
    name: "Строительство",
    original: "Building",
    items: [
      "Taking a Break",
      "Why isn’t this rainbow?",
      "Couch Potato",
      "Strawman Fallacy",
      "The Last Straw",
      "We're Gonna Make You Poplar!",
      "Fake Igloo",
      "Ice Sculptor",
      "Deep Substrate Foliated Calcite",
      "Diorite Digger",
      "Granite Grinder",
      "Andesite Accumulator",
    ],
  },
  {
    name: "Фермерство",
    original: "Farming",
    items: ["An Autumnal Equinox", "Sproing!", "Pumpkin Pastures"],
  },
  {
    name: "Монстры",
    original: "Monsters",
    items: ["Mr. Freeze"],
  },
  {
    name: "Оружие",
    original: "Weaponry",
    items: ["Ice Ball, Coming Up!", "What Goes Around Comes Around (ванильное)", "Pillow Fight!"],
  },
  {
    name: "Биомы",
    original: "Biomes",
    items: ["Poplar Vote", "The Four Seasons"],
  },
  {
    name: "Приключения",
    original: "Adventure",
    items: ["The wolves got 'em", "Happy Camper", "McFlurry", "Mixtape Maker"],
  },
  {
    name: "Зелья",
    original: "Potions",
    items: ["Brain Freeze!", "Freeze Ray!"],
  },
];

export const newTrophies = [
  "Aracold",
  "Deep Substrate Foliated Calcite",
  "The Last Straw",
  "Couch Potato",
  "Poplar Vote",
  "We Have Liftoff!",
];

export const changedAdvancements: string[] = [
  "Полная совместимость с Minecraft 26.4 и контентом дропов 26.3 и 26.4.",
  "В «Rock Polish» добавлен полированный кальцит.",
  "В «Slabs For Days», «Ah my old enemy…» и «Crazy Walls» добавлены плиты, ступени и ограды из кальцита, полированного кальцита, кальцитовых, снежных и ледяных кирпичей.",
  "В «Everybody Loves Ice!» добавлен хрупкий лёд, а в «Let There Be Light!» — ледяные кристаллы.",
  "В «Bottom to Top» добавлены кальцит, сосульки и плотный лёд (или обычный/хрупкий лёд как альтернатива).",
  "В «Target Practise» и «Multiclassed» добавлены ледышки, в «Disc Jockey» — пластинка «Flurry».",
  "Все новые блоки и предметы добавлены в «All the Blocks!», «Stack all the Blocks!», «All the Items!» и «Stack all the Items!».",
  "Мерзляки добавлены в «Monster Hunter», «Night Runner», «Monsters Hunted», «Master Shieldsman», «Demolitions Expert», «Indiana Jones», «Monstrous Sacrifices», «Telescopic», «Highway to Hell», «Endergeddon», «Potion Master», «Biological Warfare», «Death From All», а детёныши мерзляков — в «Baby, baby, baby noo!» и «Family Reunion».",
  "В «Melting» мерзляки засчитываются наравне с зимогорами. В «Freezing» добавлены новые биомы спавна и альтернатива в виде пустынных скелетов (Parched).",
  "В «All the Balls!» добавлен холодный архетип серного куба.",
  "В «Spelunker», «Travelling Bard» и «Explorer of Worlds» добавлены ледяные пещеры.",
  "Эффект «Замерзание» добавлен в «Gas Bomb», «A Furious Cocktail», «A Furious Test Subject», «Furious Ammunition», «A Much More Doable Challenge» и «How Did We Get Here?».",
  "«All Around the World» больше не требует покупки карт исследователя у картографа — достаточно получить их любым способом. Добавлены карты кладов, древнего города, шахты, подводных руин, пустынного храма и заброшенного лагеря.",
  "В «I am Loot!» возвращена таблица добычи деревенского пастуха.",
  "Подушки добавлены в тег player_rideables: сидение на подушке теперь не считается касанием земли для «Dragon vs. Dragon II: Electric Boogaloo» и «Dragon vs Wither: The Pre-Sequel».",
  "Исправлены «Captain Etho» (теперь снова утопленник вместо вредины), «Basketblock Championship», критерии тополевой лодки в «All the Items» / «Stack all the Items», срабатывание корня Super Challenges и синхронизация «Benchmarking» в кооперативном режиме.",
  "Предикаты наездников в «Jockey Jamboree» теперь принимают любых зомби из тега #blazeandcave:overworld_zombies, включая мерзляков.",
  "«Rock Collection» и «Rock Polish» стали целями (goal advancements). «Pillow Fight» переименовано в «Balloon Battle».",
  "Обновлены описания «Good For Your Bones», «Shrooms» и «Baby, baby, baby noo!!». Убраны устаревшие упоминания текущей воды и лавы в коде достижений.",
  "Команды фанпаков в advancement_made_macro теперь выполняются до кооперативных команд и передают аргументы adv_id, reward_id и tier.",
  "«Serious Dedication» по-прежнему не тронуто.",
];

export const movedAdvancements: string[] = [
  "«Jockey Jamboree» снова стало видимым Super Challenge — после «I am Loot!» и перед «The World Is Ending» (с автопереносом прогресса из BACAP 1.21.x).",
  "«This Dirt is Dirtier» и «Good For Your Bones» → после «Heart of Darkness».",
  "«Spelunker» → после «Deep Slate Nine»; «Bottom to Top» → после «Spelunker».",
  "«I yearned for the mines» → после «Rock Bottom».",
  "«Its original form» → после корня вкладки Building; «Fake stronghold» → после «Its original form»; «Rock Collection» → после «Fake stronghold».",
  "«The smell of rotten eggs» → после «Deep Substrate Foliated Calcite».",
  "«Fake monument» → после «Ice Sculptor»; «Fake fortress» → после «Fake monument»; «Blackstonehenge» → после «Fake fortress».",
  "«No Chain, No Gain» → после «Jailhouse Block»; «Creepers and Withers» → после «No Chain, No Gain».",
  "«Trick or Treat!» и «Zombie Slayer» → после «Mr. Freeze».",
  "«Egging, Dude!» → после «Snowball Fight»; «Mega Mushroom» → после «Sproing!».",
  "«All Around the World» → после «Happy Camper»; «The Sound of Music» → после «Mixtape Maker»; «Raidin’ Master» → после «McFlurry».",
];

export const trophiesAndConfig: string[] = [
  "Новые трофеи добавлены для достижений: «Aracold», «Deep Substrate Foliated Calcite», «The Last Straw», «Couch Potato», «Poplar Vote» и «We Have Liftoff!».",
  "Трофей Mobbo (за «The Block of Eternal Screaming») теперь выполнен в виде головы игрока.",
  "У трофеев убраны ручные переносы строк — длинные подсказки теперь разбиваются автоматически через split_lines.",
  "В раздел Help меню настроек добавлена отладочная функция вывода всех текущих параметров конфигурации в чат.",
  "«Couch Potato» и «The Four Seasons» добавлены в триггер bac_timers.",
  "«Pumpkin Pastures» и «The World is Ending» добавлены в триггер bac_progress (подсчёт визеров теперь идёт каждую секунду вместо раза в 10 секунд).",
];

export const advancements: Feature = {
  id: "advancements",
  navLabel: "Ачивки",
  icon: "trophy",
  eyebrow: "BACAP 1.22 · Deep Freeze & Wilderness Bound",
  title: "Новые достижения",
  summary:
    "Обновление пака достижений до версии 1.22 под Minecraft 26.4: 33 новых достижения по контенту 26.3 и 26.4, 6 новых трофеев, обновлённое дерево прогресса и десятки исправлений.",
  accent: "gold",
  blocks: [
    {
      type: "facts",
      items: [
        { label: "Версия пака", value: "1.22" },
        { label: "Новых достижений", value: "33" },
        { label: "Новых трофеев", value: "6" },
        { label: "Контент", value: "26.3 и 26.4" },
      ],
    },
    { type: "custom", component: "advancements" },
  ],
};
