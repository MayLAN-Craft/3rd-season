import type { Feature } from "../types";
import { chat } from "./chat";
import { comingSoon } from "./coming-soon";
import { community } from "./community";
import { daystreaks } from "./daystreaks";
import { events } from "./events";
import { fabric } from "./fabric";
import { minecraft264 } from "./minecraft-26-4";

/**
 * Реестр фич 3 сезона. Порядок в массиве = порядок секций на странице и в хотбаре.
 * Новая фича: создай файл рядом и добавь её сюда одной строкой.
 */
export const season3: Feature[] = [
  minecraft264,
  fabric,
  chat,
  daystreaks,
  community,
  events,
  comingSoon,
];
