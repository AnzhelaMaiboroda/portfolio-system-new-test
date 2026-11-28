import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Єва Мартинюк — портфоліо",
  description: "Архітектура + діджитал",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
