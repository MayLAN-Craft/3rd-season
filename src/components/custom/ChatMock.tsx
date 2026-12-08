import { PixelIcon } from "@/components/ui/PixelIcon";
import { chatDemo, type ChatSource } from "@/content/season-3/chat";
import { streakTiers } from "@/content/season-3/daystreaks";

const sources: Record<ChatSource, { tag: string; label: string; color: string }> = {
  mc: { tag: "MC", label: "из игры", color: "#6cc24a" },
  discord: { tag: "DS", label: "из Discord", color: "#8ea1ff" },
  telegram: { tag: "TG", label: "из Telegram", color: "#7fd6ff" },
};

function tierFor(days: number) {
  return [...streakTiers].reverse().find((tier) => days >= tier.minDays);
}

/** Макет игрового чата с сообщениями из трёх источников */
export function ChatMock() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
      <div className="pixel-slot bg-black/60 p-4 font-pixel text-base leading-relaxed sm:p-5 sm:text-lg">
        <ul className="space-y-1.5">
          {chatDemo.map((line, i) => {
            const source = sources[line.source];
            const tier = line.streak ? tierFor(line.streak) : undefined;
            return (
              <li key={i} className="flex flex-wrap items-baseline gap-x-2">
                <span style={{ color: source.color }} title={source.label}>
                  [{source.tag}]
                </span>
                <span className="font-semibold text-white">{line.nick}</span>
                {tier && (
                  <span
                    className="inline-flex items-center gap-1"
                    style={{ color: tier.color, fontVariantEmoji: "text" }}
                  >
                    <span aria-hidden="true">{tier.symbol}</span>
                    {line.streak}
                  </span>
                )}
                <span className="text-ink/90">{line.text}</span>
              </li>
            );
          })}
        </ul>
        <div className="mt-4 flex items-center border-t-[3px] border-white/10 pt-3 text-muted">
          <span>&gt;&nbsp;</span>
          <span className="inline-block h-5 w-2.5 bg-ink/70 bob" aria-hidden="true" />
        </div>
      </div>

      <div className="pixel-frame p-5">
        <p className="font-pixel text-sm tracking-wider text-(--accent) uppercase">
          Профиль игрока
        </p>
        <div className="mt-3 flex items-center gap-4">
          <div className="pixel-slot flex size-16 items-center justify-center">
            <PixelIcon name="head" size={44} />
          </div>
          <p className="font-pixel text-2xl font-bold text-white">Brusnika</p>
        </div>
        <ul className="mt-4 space-y-2 font-pixel text-lg">
          {(["discord", "telegram"] as const).map((key) => (
            <li key={key} className="pixel-slot flex items-center justify-between px-3 py-2">
              <span style={{ color: sources[key].color }}>
                {key === "discord" ? "Discord" : "Telegram"}
              </span>
              <span className="text-[#6cc24a]">привязан</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">
          Метка перед ником показывает, откуда пришло сообщение.
        </p>
      </div>
    </div>
  );
}
