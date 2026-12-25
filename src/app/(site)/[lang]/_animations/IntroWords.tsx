import { Fragment } from "react";

/** Заголовок по словах для вхідної анімації: кожне слово в окремому span ще на сервері. */
export function IntroWords({ text }: { text: string }) {
  return text.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 ? " " : null}
      <span data-intro-word className="inline-block max-w-full">
        {word}
      </span>
    </Fragment>
  ));
}
