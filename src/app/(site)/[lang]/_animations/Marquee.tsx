"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const SPEED = 60; // швидкість рядка, px за секунду

/**
 * Нескінченний горизонтальний рядок: дві однакові копії вмісту зсуваються на свою ширину й
 * повторюються без шва. При наведенні курсора плавно зупиняється. Зі «зменшити рух» другої копії
 * й руху немає, вміст стоїть на місці.
 */
export function Marquee({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const root = ref.current!;
        const groups = gsap.utils.toArray<HTMLElement>("[data-marquee-group]");
        const loop = gsap.to(groups, {
          xPercent: -100,
          duration: groups[0].offsetWidth / SPEED,
          ease: "none",
          repeat: -1,
          force3D: true, // translate3d: рух рахує відеокарта
        });

        // Пауза лише там, де є курсор: на дотик «наведення» залипало б
        const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
        const slow = (timeScale: number) => {
          if (pointer.matches) gsap.to(loop, { timeScale, duration: 0.6, overwrite: true });
        };
        const pause = () => slow(0);
        const play = () => slow(1);
        root.addEventListener("pointerenter", pause);
        root.addEventListener("pointerleave", play);
        return () => {
          root.removeEventListener("pointerenter", pause);
          root.removeEventListener("pointerleave", play);
          gsap.killTweensOf(loop);
        };
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="flex select-none overflow-hidden motion-safe:marquee-fade">
      <div data-marquee-group className="w-full shrink-0 motion-safe:w-auto motion-safe:min-w-full">
        {children}
      </div>
      <div data-marquee-group aria-hidden="true" className="hidden shrink-0 motion-safe:block motion-safe:min-w-full">
        {children}
      </div>
    </div>
  );
}
