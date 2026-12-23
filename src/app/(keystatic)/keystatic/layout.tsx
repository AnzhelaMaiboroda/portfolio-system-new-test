import type { Metadata } from "next";
import { notFound } from "next/navigation";
import config from "../../../../keystatic.config";
import KeystaticApp from "./keystatic";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

// Окремий кореневий layout: адмінка без шапки, футера й стилів сайту.
// Інтерфейс малює KeystaticApp за адресою; children (порожня сторінка) лише
// для того, щоб Next не відкидав сегмент.
export default function KeystaticLayout({ children }: { children: React.ReactNode }) {
  // Локальний режим лише для розробки (див. route.ts у api/keystatic)
  if (config.storage.kind === "local" && process.env.NODE_ENV === "production") notFound();

  return (
    <html lang="en">
      <body>
        <KeystaticApp />
        {children}
      </body>
    </html>
  );
}
