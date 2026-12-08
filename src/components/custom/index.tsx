import type { ReactNode } from "react";
import { ApplyButtons } from "@/components/ui/ApplyButtons";
import type { CustomBlockName } from "@/content/types";
import { AdvancementsList } from "./AdvancementsList";
import { ChatMock } from "./ChatMock";
import { EventList } from "./EventList";
import { StreakDemo } from "./StreakDemo";

/**
 * Интерактивные блоки под конкретные фичи.
 * Новый блок: добавь имя в CustomBlockName (content/types.ts) и запись сюда,
 * затем используй в контенте: { type: "custom", component: "имя" }.
 */
export const customBlocks: Record<CustomBlockName, () => ReactNode> = {
  "chat-mock": () => <ChatMock />,
  "streak-demo": () => <StreakDemo />,
  events: () => <EventList />,
  advancements: () => <AdvancementsList />,
  apply: () => (
    <div className="pixel-frame flex flex-col items-start gap-5 p-6 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <h3 className="font-pixel text-2xl font-bold text-white">Хочешь к нам?</h3>
        <p className="mt-1 text-ink/85">
          Сервер приватный. Оставь заявку там, где тебе удобнее.
        </p>
      </div>
      <ApplyButtons />
    </div>
  ),
};
