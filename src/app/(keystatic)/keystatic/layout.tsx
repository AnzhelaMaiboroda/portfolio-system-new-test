import type { Metadata } from "next";
import KeystaticApp from "./keystatic";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

// Окремий кореневий layout: адмінка без шапки, футера й стилів сайту.
// Інтерфейс малює KeystaticApp за адресою; children (порожня сторінка) лише
// для того, щоб Next не відкидав сегмент.
export default function KeystaticLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <KeystaticApp />
        {children}
      </body>
    </html>
  );
}
