import { site } from "@/content/site";

/** Кнопки подачи заявки. Ссылки берутся из content/site.ts */
export function ApplyButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-4 ${className}`}>
      <a
        href={site.apply.discord}
        target="_blank"
        rel="noopener noreferrer"
        className="pixel-btn"
        style={{ "--btn": "#8ea1ff" } as React.CSSProperties}
      >
        Заявка в Discord
      </a>
      <a
        href={site.apply.telegram}
        target="_blank"
        rel="noopener noreferrer"
        className="pixel-btn"
        style={{ "--btn": "#7fd6ff" } as React.CSSProperties}
      >
        Заявка в Telegram
      </a>
    </div>
  );
}
