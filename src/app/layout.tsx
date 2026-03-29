import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PhoneBar from "@/components/PhoneBar";

export const metadata: Metadata = {
  metadataBase: new URL("https://hp-syurai.vercel.app"),
  title: {
    default: "衆來（しゅうらい）| 北海道帯広市のラーメン",
    template: "%s | 衆來（しゅうらい）",
  },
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
      <body className="min-h-dvh">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: "衆來（しゅうらい）",
              description:
                "閉店した名店「寶來」の味を受け継ぎ、自家製麺と豚骨魚介スープにこだわるラーメン店。",
              servesCuisine: "ラーメン",
              priceRange: "¥999〜¥1999",
              address: {
                "@type": "PostalAddress",
                streetAddress: "西17条南37丁目1-2",
                addressLocality: "帯広市",
                addressRegion: "北海道",
                postalCode: "080-0837",
                addressCountry: "JP",
              },
              telephone: "0155-29-4033",
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday",
                  ],
                  opens: "11:00",
                  closes: "14:30",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday",
                  ],
                  opens: "17:00",
                  closes: "20:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Tuesday"],
                  opens: "11:00",
                  closes: "14:30",
                },
              ],
              url: "https://hp-syurai.vercel.app",
              sameAs: [
                "https://www.instagram.com/ramen_syurai/",
                "https://page.line.me/128uxpvf",
              ],
            }),
          }}
        />
        <Navigation />
        <main>{children}</main>
        <Footer />
        <PhoneBar />
      </body>
    </html>
  );
}
