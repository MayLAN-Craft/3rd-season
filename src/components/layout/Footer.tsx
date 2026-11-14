import { ApplyButtons } from "@/components/ui/ApplyButtons";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-deep to-[#143049]">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-20 text-center">
        <h2 className="font-display text-xl leading-snug text-white sm:text-4xl">
          Увидимся в {site.season} сезоне
        </h2>
        <p className="mt-4 max-w-xl text-lg text-muted">
          Сервер приватный — попасть можно по заявке. Оставь её в Discord или через бота в
          Telegram.
        </p>
        <ApplyButtons className="mt-8 justify-center" />
      </div>
      <div className="border-t-[3px] border-line bg-deep px-4 py-6 text-center text-sm text-muted">
        <p>
          {site.name} · Сезон {site.season}
        </p>
        <p className="mt-1">
          Неофициальный проект. Не связан с Mojang и Microsoft и не одобрен ими.
        </p>
      </div>
    </footer>
  );
}
