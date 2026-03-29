import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "店舗案内",
  description:
    "衆來の店舗情報。住所: 北海道帯広市西17条南37丁目1-2、電話: 0155-29-4033。営業時間・アクセス・駐車場情報。",
};

const IMG_INTERIOR =
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop&q=80";

function InfoRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[100px_1fr] md:grid-cols-[140px_1fr] gap-4 py-4 border-b border-syurai-gold/10">
      <dt className="text-syurai-gold text-sm tracking-[0.15em]">{label}</dt>
      <dd className="text-base leading-relaxed">{children}</dd>
    </div>
  );
}

export default function InfoPage() {
  return (
    <div className="pt-14">
      {/* Page header */}
      <div className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <Image
          src={IMG_INTERIOR}
          alt="店内 イメージ写真"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 text-center">
          <h1
            className="text-syurai-gold text-3xl md:text-4xl tracking-[0.2em]"
            style={{ fontFamily: "var(--font-mincho)" }}
          >
            店舗案内
          </h1>
          <p className="text-syurai-dim text-sm tracking-[0.15em] mt-3">
            INFORMATION
          </p>
        </div>
      </div>

      {/* Info table */}
      <section className="px-6 md:px-12 lg:px-24 py-16 max-w-3xl mx-auto">
        <dl>
          <InfoRow label="店名">衆來（しゅうらい）</InfoRow>
          <InfoRow label="所在地">
            〒080-0837
            <br />
            北海道帯広市西17条南37丁目1-2
          </InfoRow>
          <InfoRow label="電話番号">
            <a
              href="tel:0155-29-4033"
              className="hover:text-syurai-red transition-colors duration-200"
            >
              0155-29-4033
            </a>
          </InfoRow>
          <InfoRow label="営業時間">
            <div className="space-y-2">
              <div>
                <p className="text-syurai-cream/90">月・木・金・土・日</p>
                <p className="text-syurai-cream/60 pl-2">
                  11:00〜14:30 / 17:00〜20:00（L.O.19:45）
                </p>
              </div>
              <div>
                <p className="text-syurai-cream/90">火曜日</p>
                <p className="text-syurai-cream/60 pl-2">11:00〜14:30</p>
              </div>
            </div>
          </InfoRow>
          <InfoRow label="定休日">水曜日（祝日の場合は翌日）</InfoRow>
          <InfoRow label="座席">カウンター・テーブル席</InfoRow>
          <InfoRow label="設備">全席禁煙 / 駐車場あり</InfoRow>
          <InfoRow label="SNS">
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/ramen_syurai/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-syurai-dim hover:text-syurai-cream transition-colors duration-200"
              >
                Instagram
              </a>
              <a
                href="https://page.line.me/128uxpvf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-syurai-dim hover:text-syurai-cream transition-colors duration-200"
              >
                LINE公式
              </a>
            </div>
          </InfoRow>
        </dl>
      </section>

      <div className="weathered-line" />

      {/* Map */}
      <section className="px-6 md:px-12 lg:px-24 py-16 max-w-3xl mx-auto">
        <h2
          className="text-syurai-gold text-xl tracking-[0.15em] mb-8 text-center"
          style={{ fontFamily: "var(--font-mincho)" }}
        >
          アクセス
        </h2>
        <div className="aspect-[16/9] overflow-hidden">
          <iframe
            src="https://www.google.com/maps?q=衆來+北海道帯広市西17条南37丁目1-2&output=embed&hl=ja"
            width="100%"
            height="100%"
            style={{
              border: 0,
              filter: "saturate(0.3) brightness(0.7)",
              minHeight: "300px",
            }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="衆來 所在地"
          />
        </div>
        <p className="text-syurai-dim text-sm mt-4 text-center">
          駐車場完備。お車でお越しの方もお気軽にどうぞ。
        </p>
      </section>
    </div>
  );
}
