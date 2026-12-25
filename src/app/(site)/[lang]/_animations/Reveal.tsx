"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const DURATION = 0.65; // поява тексту, рядка чи картки, с
const DRAW = 0.8; // лінії, креслення й фото, с
const STAGGER = 0.15; // пауза між сусідніми елементами в черзі, с
const CARD_STAGGER = 0.3; // те саме між картками проєктів
const CARD_WAIT = 0.5; // картки не випереджають заголовок сторінки після відкриття, с
const MAX_DELAY = 2; // найдовше очікування своєї черги, с
const CARD_SHIFT = 60;
const SHIFT = 40; // з якої відстані виїжджає елемент, px
const CLEAR = "opacity,transform,translate,rotate,scale,clipPath,--draw";

const HIDDEN_CLIP: Record<string, string> = {
  line: "inset(-8px 100% -8px 0%)", // зліва направо
  photo: "inset(0% 0% 100% 0%)", // згори вниз
};
const SHOWN_CLIP: Record<string, string> = {
  line: "inset(-8px 0% -8px 0%)",
  photo: "inset(0% 0% 0% 0%)",
};

/** Що вже з'являлося за цей візит: сторінка може змонтуватися заново після переходів. */
const seen = new Set<string>();

const words = (el: Element) => el.querySelectorAll("[data-intro-word]");
const hasRule = (el: Element) => el.classList.contains("draw-top") || el.classList.contains("draw-bottom");

function hide(el: HTMLElement, reduce: boolean) {
  const kind = el.dataset.reveal!;
  if (reduce) {
    gsap.set(kind === "title" ? words(el) : el, { opacity: 0 });
    return;
  }
  if (kind === "title") gsap.set(words(el), { opacity: 0, y: SHIFT });
  if (kind === "up") gsap.set(el, { opacity: 0, y: SHIFT });
  if (kind === "card") gsap.set(el, { opacity: 0, y: CARD_SHIFT });
  if (kind in HIDDEN_CLIP) gsap.set(el, { clipPath: HIDDEN_CLIP[kind] });
  if (hasRule(el)) gsap.set(el, { "--draw": 0 });
}

function show(el: HTMLElement, delay: number, reduce: boolean) {
  const kind = el.dataset.reveal!;
  const vars = { delay, ease: "power2.out", clearProps: CLEAR, lazy: false };
  if (reduce) {
    gsap.to(kind === "title" ? words(el) : el, { ...vars, opacity: 1, duration: DURATION });
    return;
  }
  if (kind === "title") gsap.to(words(el), { ...vars, opacity: 1, y: 0, duration: 0.5, stagger: { amount: 0.25 } });
  if (kind === "up") gsap.to(el, { ...vars, opacity: 1, y: 0, duration: DURATION });
  if (kind === "card") gsap.to(el, { ...vars, opacity: 1, y: 0, duration: DRAW });
  if (kind in SHOWN_CLIP) gsap.to(el, { ...vars, clipPath: SHOWN_CLIP[kind], duration: DRAW });
  if (hasRule(el)) gsap.to(el, { "--draw": 1, delay, duration: DRAW, ease: "power2.inOut", clearProps: "--draw" });
}

/**
 * Рух при скролі. Загортає вміст сторінки (або футер). Елементи позначаються:
 * `data-reveal="title|up|card|line|photo|rule"` (поява один раз), `data-parallax` (фото трохи
 * рухається за скролом), `data-draw-down` (вертикальна вісь росте за скролом).
 * Перший екран сюди не входить: його анімує `Intro`. Зі «зменшити рух» лише проявлення.
 */
export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const mm = gsap.matchMedia();
      // Зі «зменшити рух» елементи лише проявляються: без зсувів, масштабу й обрізання
      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" },
        (context) => {
          const reduce = Boolean(context.conditions?.reduce);
        const root = ref.current!;

        const pending = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]")).filter((el, index) => {
          el.dataset.revealKey ??= `${window.location.pathname}|${index}`;
          if (el.dataset.revealed !== undefined || seen.has(el.dataset.revealKey)) {
            el.dataset.revealed = "";
            el.dataset.revealReady = "";
            return false;
          }
          // JavaScript прийшов запізно і CSS уже показав елемент: вдруге не ховаємо
          const tooLate = el.dataset.revealReady === undefined && getComputedStyle(el).opacity !== "0";
          if (!tooLate) hide(el, reduce);
          else el.dataset.revealed = "";
          el.dataset.revealReady = "";
          return !tooLate;
        });

        // Спільна черга: елементи виходять один за одним, навіть якщо зайшли на екран різними порціями
        const now = () => performance.now() / 1000;
        const mounted = now();
        let free = 0;

        const reveal = contextSafe!((entries: IntersectionObserverEntry[]) => {
          entries
            .filter((entry) => entry.isIntersecting)
            .map((entry) => entry.target as HTMLElement)
            .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
            .forEach((el) => {
              observer.unobserve(el);
              el.dataset.revealed = "";
              seen.add(el.dataset.revealKey!);
              const card = el.dataset.reveal === "card";
              const time = now();
              const start = Math.min(Math.max(time, free, card ? mounted + CARD_WAIT : 0), time + MAX_DELAY);
              free = start + (card ? CARD_STAGGER : STAGGER);
              show(el, start - time, reduce);
            });
        });
        const observer = new IntersectionObserver(reveal, { rootMargin: "0px 0px -48px 0px" });
        pending.forEach((el) => observer.observe(el));

        // Паралакс і ріст осі це чистий рух: зі «зменшити рух» їх немає
        gsap.utils.toArray<HTMLElement>(reduce ? [] : "[data-parallax]").forEach((el) => {
          const image = el.querySelector("img");
          if (!image) return;
          // "down": портрет першого екрана, без рамки; інакше фото в рамці, із запасом масштабу
          const down = el.dataset.parallax === "down";
          gsap.fromTo(
            image,
            down ? { yPercent: 0 } : { yPercent: -5, scale: 1.12 },
            {
              yPercent: down ? 8 : 5,
              ...(down ? {} : { scale: 1.12 }),
              ease: "none",
              scrollTrigger: { trigger: el, start: down ? 0 : "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>(reduce ? [] : "[data-draw-down]").forEach((el) => {
          gsap.fromTo(
            el,
            { scaleY: 0, transformOrigin: "top" },
            { scaleY: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 80%", scrub: true } },
          );
        });

        // Висота сторінки міняється (картинки, переходи): перераховуємо точки скролу
        const refresh = gsap.delayedCall(0.2, () => ScrollTrigger.refresh()).pause();
        const resize = new ResizeObserver(() => refresh.restart(true));
        resize.observe(document.body);

        return () => {
          observer.disconnect();
          resize.disconnect();
        };
        },
      );
    },
    { scope: ref },
  );

  return (
    <div ref={ref} data-reveal-scope>
      {children}
    </div>
  );
}
