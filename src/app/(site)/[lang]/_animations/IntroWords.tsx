import { Fragment } from "react";

/** Заголовок по словах для вхідної анімації: кожне слово в окремому span ще на сервері. */
export function IntroWords({ text }: { text: string }) {
  return text.split(" ").map((word, index) => (
    <Fragment key={index}>
      {/* Пробіл в окремому елементі: голий текстовий вузол плутається після перемикання мови */}
      {index > 0 ? <span> </span> : null}
      <span data-intro-word className="inline-block max-w-full">
        {word}
      </span>
    </Fragment>
  ));
}
