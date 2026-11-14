"use client";

import { useEffect, useRef, useState } from "react";
import { PixelIcon } from "@/components/ui/PixelIcon";
import type { IconName } from "@/components/ui/icons";

export type NavItem = { id: string; label: string; icon: IconName };

/** Липкая навигация в виде хотбара: слот на каждую секцию */
export function HotbarNav({ items }: { items: NavItem[] }) {
  const [active, setActive] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          setActive((prev) => (entry.isIntersecting ? id : prev === id ? null : prev));
        }
      },
      // Активна секция, пересекающая полосу в верхней трети экрана
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const item of items) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [items]);

  // На узких экранах подкручиваем хотбар, чтобы активный слот был виден
  useEffect(() => {
    const list = listRef.current;
    const slot = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!list || !slot) return;
    const left = slot.offsetLeft - (list.clientWidth - slot.offsetWidth) / 2;
    list.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  return (
    <nav
      aria-label="Разделы страницы"
      className="sticky top-0 z-40 border-y-[3px] border-line bg-panel/95 backdrop-blur"
    >
      <ul
        ref={listRef}
        className="relative mx-auto flex max-w-6xl gap-1.5 overflow-x-auto px-4 py-2 sm:justify-center"
      >
        {items.map((item, index) => {
          const isActive = item.id === active;
          return (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`focus-ring pixel-slot relative flex h-16 w-[4.5rem] flex-col items-center justify-center gap-1 transition-colors sm:w-24 ${
                  isActive ? "!border-white bg-panel-2" : "hover:bg-panel-2"
                }`}
              >
                <span className="absolute top-0.5 left-1.5 font-pixel text-xs text-muted">
                  {index + 1}
                </span>
                <PixelIcon name={item.icon} size={24} />
                <span
                  className={`font-pixel text-xs leading-none sm:text-sm ${
                    isActive ? "text-white" : "text-muted"
                  }`}
                >
                  {item.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
