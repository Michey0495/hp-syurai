import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "衆來（しゅうらい）| 北海道帯広市のラーメン",
  description:
    "北海道帯広市の衆來（しゅうらい）。閉店した名店「寶來」の味を受け継ぎ、自家製麺と豚骨魚介スープにこだわるラーメン店。鶏醤油・まろやか味噌・辛味噌が人気。",
  openGraph: {
    title: "衆來（しゅうらい）| 北海道帯広市のラーメン",
    description:
      "名店「寶來」の味を継承。自家製麺と豚骨魚介スープにこだわるラーメン店。",
    type: "website",
    locale: "ja_JP",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Zen+Antique+Soft&family=Zen+Maru+Gothic:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
