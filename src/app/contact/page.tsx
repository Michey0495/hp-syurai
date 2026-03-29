import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description:
    "衆來へのお問い合わせ。電話: 0155-29-4033。北海道帯広市西17条南37丁目1-2。",
};

function PhoneIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <div className="pt-14">
      {/* Page header */}
      <div className="bg-syurai-bg py-20 md:py-28 text-center border-b border-white/5">
        <h1
          className="text-syurai-gold text-3xl md:text-4xl tracking-[0.2em]"
          style={{ fontFamily: "var(--font-mincho)" }}
        >
          お問い合わせ
        </h1>
        <p className="text-syurai-dim text-sm tracking-[0.15em] mt-3">
          CONTACT
        </p>
      </div>

      {/* Phone CTA */}
      <section className="px-6 py-20 max-w-2xl mx-auto text-center">
        <p className="text-base md:text-lg leading-[1.9] text-syurai-cream/80 mb-10">
          ご予約・お問い合わせはお電話にて承っております。
          <br />
          お気軽にご連絡ください。
        </p>
        <a href="tel:0155-29-4033" className="phone-cta">
          <PhoneIcon />
          0155-29-4033
        </a>
        <p className="text-syurai-dim text-sm mt-6">
          受付時間: 営業時間内
        </p>
      </section>

      <div className="weathered-line" />

      {/* Quick info */}
      <section className="px-6 md:px-12 py-16 max-w-2xl mx-auto">
        <div className="space-y-8">
          <div className="flex gap-4 items-start">
            <div className="text-syurai-gold mt-0.5 shrink-0">
              <ClockIcon />
            </div>
            <div>
              <h3 className="text-syurai-gold text-sm tracking-[0.15em] mb-2">
                営業時間
              </h3>
              <div className="text-base leading-relaxed space-y-1">
                <p>月・木・金・土・日</p>
                <p className="text-syurai-cream/60 pl-2">
                  11:00〜14:30 / 17:00〜20:00（L.O.19:45）
                </p>
                <p className="mt-2">火曜日</p>
                <p className="text-syurai-cream/60 pl-2">11:00〜14:30</p>
                <p className="text-syurai-red text-sm mt-2">
                  定休日: 水曜日（祝日の場合は翌日）
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="text-syurai-gold mt-0.5 shrink-0">
              <MapPinIcon />
            </div>
            <div>
              <h3 className="text-syurai-gold text-sm tracking-[0.15em] mb-2">
                所在地
              </h3>
              <p className="text-base leading-relaxed">
                〒080-0837
                <br />
                北海道帯広市西17条南37丁目1-2
              </p>
              <p className="text-syurai-cream/60 text-sm mt-2">
                駐車場完備
              </p>
            </div>
          </div>
        </div>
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
      </section>

      {/* SNS links */}
      <section className="px-6 py-12 max-w-2xl mx-auto text-center">
        <p className="text-syurai-dim text-sm mb-4">SNSでも情報を発信中</p>
        <div className="flex justify-center gap-6 text-sm">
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
      </section>
    </div>
  );
}
