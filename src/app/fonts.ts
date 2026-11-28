import { Bona_Nova_SC, Roboto_Serif } from "next/font/google";

// Display-шрифт: логотип, підпис, навички. Статичний, тому ваги вказані явно.
export const bonaNova = Bona_Nova_SC({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "700"],
  variable: "--font-bona-nova",
  display: "swap",
});

// Основний шрифт: заголовок, меню, кнопки. Змінний шрифт (ваги 400–700).
export const robotoSerif = Roboto_Serif({
  subsets: ["latin", "cyrillic"],
  variable: "--font-roboto-serif",
  display: "swap",
});

// Класи змінних шрифтів для <html> (і для декоратора в Storybook).
export const fontVariables = `${bonaNova.variable} ${robotoSerif.variable}`;
