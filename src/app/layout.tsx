import type { Metadata, Viewport } from "next";
import { Press_Start_2P, Rubik } from "next/font/google";
import localFont from "next/font/local";
import { site } from "@/content/site";
import "./globals.css";

const minecraftDefault = localFont({
  src: "./fonts/MinecraftDefault.ttf",
  variable: "--font-minecraft",
  weight: "400",
  style: "normal",
  display: "swap",
  adjustFontFallback: false,
  declarations: [{ prop: "size-adjust", value: "125%" }],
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
    <html
      lang="ru"
      className={`${minecraftDefault.variable} ${pressStart.variable} ${rubik.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
