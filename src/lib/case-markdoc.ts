// Текст кейсу з Markdoc у прості дані: порядок блоків той самий, що в адмінці.
import Markdoc, { Tag, type Config, type Node, type RenderableTreeNode } from "@markdoc/markdoc";

export type CaseContent = RenderableTreeNode;

/** `images`: адреса для показу й розміри картинок тексту за їхньою адресою в тексті. */
export function toRenderable(node: Node, images: Map<string, { src: string; width: number; height: number }>): CaseContent {
  const config: Config = {
    nodes: {
      document: { ...Markdoc.nodes.document, render: "div" },
      // У тексті кейсу найвищий заголовок h2: h1 на сторінці вже є назва
      heading: {
        ...Markdoc.nodes.heading,
        transform: (heading, cfg) =>
          new Tag(`h${Math.min(Math.max(heading.attributes.level, 2), 6)}`, {}, heading.transformChildren(cfg)),
      },
      // Абзац з картинкою стає div: <figure> не може стояти всередині <p>
      paragraph: {
        ...Markdoc.nodes.paragraph,
        transform: (paragraph, cfg) => {
          const hasImage = [...paragraph.walk()].some((child) => child.type === "image");
          return new Tag(hasImage ? "div" : "p", {}, paragraph.transformChildren(cfg));
        },
      },
      image: {
        ...Markdoc.nodes.image,
        transform: (image) => {
          const { src, alt, title } = image.attributes;
          const size = images.get(src);
          return size ? new Tag("CaseImage", { src: size.src, alt, title, width: size.width, height: size.height }) : null;
        },
      },
    },
  };
  // Через JSON: лишаються прості об'єкти, які можна кешувати
  return JSON.parse(JSON.stringify(Markdoc.transform(node, config)));
}
