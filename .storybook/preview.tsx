import type { Preview } from "@storybook/nextjs-vite";
import { fontVariables } from "../src/app/fonts";
import "../src/app/globals.css";

const preview: Preview = {
  parameters: {
    layout: "fullscreen",
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    // Тло Storybook збігається з canvas, щоб історії виглядали як на сайті
    backgrounds: { disabled: true },
  },
  decorators: [
    // next/font віддає змінні шрифтів класами; на сайті вони стоять на <html>
    (Story) => (
      <div className={`${fontVariables} bg-canvas font-body text-ink min-h-screen`}>
        <Story />
      </div>
    ),
  ],
};

export default preview;
