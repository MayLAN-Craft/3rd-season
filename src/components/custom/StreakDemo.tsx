"use client";

import { useState } from "react";
import { streakTiers } from "@/content/season-3/daystreaks";

const FROZEN_COLOR = "#bfeaff";
const FROZEN_SYMBOL = "❄";
const maxDays = Math.max(120, streakTiers[streakTiers.length - 1].minDays + 20);

/** Интерактив: двигаешь дни — меняется суффикс рядом с ником */
export function StreakDemo() {
  const [days, setDays] = useState(7);
  const [frozen, setFrozen] = useState(false);

  const tier = [...streakTiers].reverse().find((t) => days >= t.minDays) ?? streakTiers[0];
  const next = streakTiers.find((t) => t.minDays > days);
  const color = frozen ? FROZEN_COLOR : tier.color;
  const symbol = frozen ? FROZEN_SYMBOL : tier.symbol;

  return (
    <div className="pixel-frame grid gap-8 p-5 sm:p-8 lg:grid-cols-[1.3fr_1fr]">
      <div>
        <p className="font-pixel text-sm tracking-wider text-(--accent) uppercase">
          Попробуй сам
        </p>

        <div
          className="pixel-slot mt-3 flex min-h-24 flex-wrap items-center gap-x-3 gap-y-1 bg-black/60 px-5 py-4 font-pixel text-2xl sm:text-3xl"
          aria-live="polite"
        >
          <span className="font-bold text-white">Brusnika</span>
          <span
            className="inline-flex items-center gap-1.5"
            style={{ color, fontVariantEmoji: "text" }}
          >
            <span aria-hidden="true">{symbol}</span>
            {days}
          </span>
        </div>

        <label className="mt-6 block">
          <span className="flex items-baseline justify-between font-pixel text-lg">
            <span className="text-muted">Дней подряд</span>
            <span className="text-2xl font-bold text-white">{days}</span>
          </span>
          <input
            type="range"
            min={0}
            max={maxDays}
            value={days}
            disabled={frozen}
            onChange={(e) => setDays(Number(e.target.value))}
            className="pixel-range mt-3 disabled:opacity-50"
            style={{ "--accent": color } as React.CSSProperties}
          />
        </label>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setFrozen((v) => !v)}
            aria-pressed={frozen}
            disabled={days === 0}
            className="pixel-btn disabled:opacity-50"
            style={{ "--btn": frozen ? "#ff8a3d" : FROZEN_COLOR } as React.CSSProperties}
          >
            <span aria-hidden="true" style={{ fontVariantEmoji: "text" }}>
              {frozen ? "🔥" : FROZEN_SYMBOL}
            </span>
            {frozen ? "Разморозить" : "Заморозить"}
          </button>
          <p className="min-w-0 flex-1 basis-56 text-sm text-muted">
            {frozen
              ? "Серия на паузе: значок сохранён и не сгорит, пока тебя нет."
              : next
                ? `До следующего значка (${next.minDays} дн.) — ещё ${next.minDays - days} дн.`
                : "Максимальный значок получен."}
          </p>
        </div>
      </div>

      <div>
        <p className="font-pixel text-sm tracking-wider text-muted uppercase">Значки</p>
        <ul className="mt-3 space-y-1.5">
          {streakTiers.map((t) => {
            const current = t === tier;
            const reached = days >= t.minDays;
            return (
              <li key={t.minDays}>
                <button
                  type="button"
                  onClick={() => {
                    setFrozen(false);
                    setDays(t.minDays);
                  }}
                  className={`focus-ring flex w-full cursor-pointer items-center gap-3 border-[3px] px-3 py-1.5 text-left font-pixel text-lg transition-colors ${
                    current ? "border-white bg-panel-2" : "border-transparent hover:bg-panel-2/60"
                  } ${reached ? "" : "opacity-50"}`}
                >
                  <span
                    className="inline-flex items-center gap-2"
                    style={{ color: t.color, fontVariantEmoji: "text" }}
                  >
                    <span className="inline-block w-6 text-center" aria-hidden="true">
                      {t.symbol}
                    </span>
                    <span>{t.minDays}</span>
                  </span>
                  <span className="ml-auto text-muted">
                    {t.minDays === 0 ? "0 дн." : `от ${t.minDays} дн.`}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
