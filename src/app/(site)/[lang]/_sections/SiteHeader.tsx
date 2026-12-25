"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

/**
 * Обгортка шапки сайту в `layout`: ті самі бічні відступи й фон, що були в Hero, і якір `#top`
 * на самому верху сторінки. Вимірює висоту шапки й віддає її в `--header-h`, щоб перший екран
 * (Hero) лишався заввишки з екран разом із шапкою, як і раніше.
 */
export function SiteHeader({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const root = document.documentElement;
    const update = () => root.style.setProperty("--header-h", `${element.getBoundingClientRect().height}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--header-h");
    };
  }, []);

  return (
    <div ref={ref} id="top" data-intro-scope className="bg-canvas px-4 text-ink tablet:px-8">
      {children}
    </div>
  );
}
