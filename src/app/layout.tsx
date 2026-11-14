import type { Metadata, Viewport } from "next";
import { Press_Start_2P, Rubik, Tiny5 } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const tiny5 = Tiny5({
  variable: "--font-tiny5",
  weight: "400",
  subsets: ["latin", "cyrillic"],
});

const pressStart = Press_Start_2P({
  variable: "--font-press-start",
  weight: "400",
  subsets: ["latin", "cyrillic"],
});

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin", "cyrillic"],
});

const title = `${site.name} — Сезон ${site.season}`;

export const metadata: Metadata = {
  title,
  description: site.description,
  openGraph: {
    title,
    description: site.description,
    type: "website",
    locale: "ru_RU",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1017",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${tiny5.variable} ${pressStart.variable} ${rubik.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
