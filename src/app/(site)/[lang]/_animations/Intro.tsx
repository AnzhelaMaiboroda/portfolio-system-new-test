"use client";

import { useRef, type ReactNode } from "react";
import { DESKTOP_MIN } from "@/breakpoints";
import { gsap, useGSAP } from "@/lib/gsap";

/** Порядок виходу на десктопі: значення атрибута `data-intro`. Груп, яких на сторінці немає, не чекаємо. */
const ORDER = ["logo", "menu", "card", "title", "text", "button", "media", "skills"];
const STEP = 0.15; // пауза між групами, с
const DURATION = 0.4; // поява однієї групи, с

/**
 * Вхідна анімація першого екрана. Загортає вміст сторінки; елементи позначаються `data-intro`.
 * Шапка (`SiteHeader`) анімується разом зі сторінкою лише при повному завантаженні: під час
 * переходів вона вже на екрані. До старту елементи приховує CSS у `globals.css`. Зі «зменшити рух»
 * лише проявлення.
 */
export function Intro({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Зі «зменшити рух» елементи лише проявляються: без зсувів, масштабу й обрізання
      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" },
        (context) => {
          const reduce = Boolean(context.conditions?.reduce);
        const root = document.documentElement;
        const firstLoad = !root.hasAttribute("data-intro-done");
        const scopes = firstLoad
          ? Array.from(document.querySelectorAll("[data-intro-scope]"))
          : [ref.current!];
        const targets = scopes.flatMap((scope) => Array.from(scope.querySelectorAll<HTMLElement>("[data-intro]")));
        if (!targets.length) return;

        // JavaScript прийшов запізно і CSS уже показав вміст: вдруге не ховаємо, щоб не блимало
        const tooLate = firstLoad && getComputedStyle(targets[0]).opacity !== "0";
        root.setAttribute("data-intro-done", "");
        if (tooLate) return;

        let finished = false;
        const timeline = gsap.timeline({
          // lazy: false, щоб початковий стан записався одразу, а не в наступному кадрі (інакше блимає)
          defaults: { duration: DURATION, ease: "power2.out", lazy: false },
          onComplete: () => {
            finished = true;
          },
        });

        // До 1120px блоки стоять один під одним (фото вище тексту), тож виходять зверху вниз, як на екрані
        const stacked = window.innerWidth < DESKTOP_MIN;
        const top = (el: HTMLElement) => el.getBoundingClientRect().top;
        const shift = reduce ? 0 : 16;
        const groups = stacked
          ? targets
              .filter((el) => el.getClientRects().length)
              .sort((a, b) => top(a) - top(b))
              .map((el) => [el])
          : ORDER.map((name) => targets.filter((el) => el.dataset.intro === name)).filter((group) => group.length);
        groups.forEach((group, index) => {
          const at = index * STEP;
          const name = group[0].dataset.intro;
          if (name === "title") {
            const words = group.flatMap((el) => Array.from(el.querySelectorAll("[data-intro-word]")));
            timeline.from(words, { opacity: 0, y: shift, stagger: { amount: 0.2 }, clearProps: "opacity,transform,translate,rotate,scale" }, at);
          } else if (name === "skills" && !reduce) {
            timeline.fromTo(
              group,
              { clipPath: "inset(0% 0% 100% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", clearProps: "clipPath" },
              at,
            );
          } else {
            timeline.from(group, { opacity: 0, y: shift, clearProps: "opacity,transform,translate,rotate,scale" }, at);
          }
        });

        // Перервали на півдорозі (зокрема подвійний запуск у розробці): наступний запуск почне з шапки
        return () => {
          if (firstLoad && !finished) root.removeAttribute("data-intro-done");
        };
        },
      );
    },
    { scope: ref },
  );

  return (
    <div ref={ref} data-intro-scope>
      {children}
    </div>
  );
}
