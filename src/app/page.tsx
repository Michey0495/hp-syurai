"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/* ─── Unsplash image URLs ─── */
const IMG = {
  hero: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1920&h=1080&fit=crop&q=80",
  ramen1:
    "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=640&h=640&fit=crop&q=80",
  ramen2:
    "https://images.unsplash.com/photo-1552611052-33e04de8127b?w=640&h=640&fit=crop&q=80",
  ramen3:
    "https://images.unsplash.com/photo-1591814468924-caf88d1232e1?w=640&h=640&fit=crop&q=80",
  interior:
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop&q=80",
  noodles:
    "https://images.unsplash.com/photo-1623341214825-9f4f963727da?w=640&h=640&fit=crop&q=80",
};

/* ─── Scroll reveal hook ─── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

/* ─── Components ─── */
function Section({ children, id }: { children: React.ReactNode; id?: string }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      id={id}
      className="reveal px-6 md:px-12 lg:px-24 py-20 md:py-32 max-w-4xl mx-auto"
    >
      {children}
    </div>
  );
}

function Separator() {
  return <div className="weathered-line" />;
}

function MenuItem({ name, price }: { name: string; price: string }) {
  return (
    <div className="flex items-baseline justify-between py-3 border-b border-syurai-gold/10 last:border-b-0">
      <span className="text-base md:text-lg tracking-wide">{name}</span>
      <span className="text-syurai-dim text-sm ml-4 whitespace-nowrap">
        {price}
      </span>
    </div>
  );
}

function PhoneIcon() {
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
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function GrainOverlay() {
  return (
    <div className="grain-overlay">
      <svg width="100%" height="100%">
        <filter id="grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </div>
  );
}

/* ─── Loading Screen ─── */
function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFadeOut(true), 2200);
    const t2 = setTimeout(() => onDone(), 3000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onDone]);

  return (
    <div className={`loading-screen ${fadeOut ? "fade-out" : ""}`}>
      <div className="loading-text text-syurai-red text-6xl md:text-8xl tracking-[0.2em]">
        衆來
      </div>
      <div className="loading-sub text-syurai-dim text-sm tracking-[0.3em] mt-6">
        寶來の味を継ぐ
      </div>
    </div>
  );
}

/* ─── Main Page ─── */
export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}
      <GrainOverlay />

      {/* ── Hero ── */}
      <header className="relative h-dvh flex items-center justify-center overflow-hidden">
        <Image
          src={IMG.hero}
          alt="ラーメン イメージ写真"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 text-center px-4">
          <h1 className="hero-title text-syurai-cream">衆來</h1>
          <p
            className="mt-4 text-syurai-dim tracking-[0.3em] text-sm md:text-base"
            style={{ fontFamily: "var(--font-gothic)" }}
          >
            名店の味を、この地で継ぐ
          </p>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <div className="w-px h-12 bg-syurai-gold/40 animate-pulse" />
        </div>
      </header>

      {/* ── Story ── */}
      <Section id="story">
        <h2 className="section-heading text-center mb-12">受け継いだ一杯</h2>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-base md:text-lg leading-[1.9] text-syurai-cream/80">
              帯広で愛された名店「寶來」。その閉店を惜しむ声に応え、
              2016年、衆來は「寶來」の味を正統に受け継ぎ開業しました。
            </p>
            <p className="text-base md:text-lg leading-[1.9] text-syurai-cream/80 mt-4">
              自家製麺と丁寧に炊き上げた豚骨魚介スープ。
              一杯一杯に込める想いは、あの頃と変わりません。
            </p>
          </div>
          <div className="aspect-square overflow-hidden">
            <Image
              src={IMG.ramen1}
              alt="ラーメン イメージ写真"
              width={640}
              height={640}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </Section>

      <Separator />

      {/* ── Menu ── */}
      <Section id="menu">
        <h2 className="section-heading text-center mb-12">品書き</h2>

        <div className="mb-10">
          <h3
            className="text-syurai-red text-lg tracking-[0.15em] mb-6"
            style={{ fontFamily: "var(--font-mincho)" }}
          >
            麺類
          </h3>
          <MenuItem name="鶏醤油らーめん" price="850円〜" />
          <MenuItem name="まろやか味噌らーめん" price="900円〜" />
          <MenuItem name="辛味噌らーめん" price="900円〜" />
          <MenuItem name="塩らーめん" price="850円〜" />
          <MenuItem name="つけ麺" price="950円〜" />
        </div>

        <div className="mb-10">
          <h3
            className="text-syurai-red text-lg tracking-[0.15em] mb-6"
            style={{ fontFamily: "var(--font-mincho)" }}
          >
            トッピング・サイド
          </h3>
          <MenuItem name="味玉" price="120円" />
          <MenuItem name="チャーシュー増し" price="200円" />
          <MenuItem name="ライス" price="150円" />
        </div>

        <p className="text-syurai-dim text-xs mt-8 text-center">
          ※価格は目安です。詳細は店頭でご確認ください。
        </p>

        {/* Menu photo grid */}
        <div className="grid grid-cols-3 gap-3 mt-12">
          {[IMG.ramen1, IMG.ramen2, IMG.noodles].map((src, i) => (
            <div key={i} className="aspect-square overflow-hidden">
              <Image
                src={src}
                alt="料理 イメージ写真"
                width={640}
                height={640}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </Section>

      <Separator />

      {/* ── Info ── */}
      <Section id="info">
        <h2 className="section-heading text-center mb-12">店舗案内</h2>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div>
              <h3 className="text-syurai-gold text-sm tracking-[0.2em] mb-2">
                所在地
              </h3>
              <p className="text-base leading-relaxed">
                〒080-0837
                <br />
                北海道帯広市西17条南37丁目1-2
              </p>
            </div>

            <div>
              <h3 className="text-syurai-gold text-sm tracking-[0.2em] mb-2">
                電話番号
              </h3>
              <a
                href="tel:0155-29-4033"
                className="text-base hover:text-syurai-red transition-colors"
              >
                0155-29-4033
              </a>
            </div>

            <div>
              <h3 className="text-syurai-gold text-sm tracking-[0.2em] mb-2">
                営業時間
              </h3>
              <div className="text-base leading-relaxed space-y-1">
                <p>月・木・金・土・日</p>
                <p className="text-syurai-cream/70 pl-4">
                  11:00〜14:30 / 17:00〜20:00（L.O.19:45）
                </p>
                <p className="mt-2">火曜日</p>
                <p className="text-syurai-cream/70 pl-4">11:00〜14:30</p>
              </div>
            </div>

            <div>
              <h3 className="text-syurai-gold text-sm tracking-[0.2em] mb-2">
                定休日
              </h3>
              <p className="text-base">水曜日（祝日の場合は翌日）</p>
            </div>

            <div>
              <h3 className="text-syurai-gold text-sm tracking-[0.2em] mb-2">
                設備
              </h3>
              <p className="text-base text-syurai-cream/70">
                全席禁煙 / 駐車場あり
              </p>
            </div>
          </div>

          {/* Map */}
          <div className="aspect-[4/3] md:aspect-auto md:min-h-[400px] overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2920.0!2d143.1700!3d42.8800!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5f736c1e3e8b1111%3A0x1111111111111111!2z6KGG5L6G!5e0!3m2!1sja!2sjp!4v1700000000000!5m2!1sja!2sjp"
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
        </div>
      </Section>

      <Separator />

      {/* ── Contact ── */}
      <Section id="contact">
        <h2 className="section-heading text-center mb-8">
          ご予約・お問い合わせ
        </h2>
        <p className="text-center text-syurai-cream/70 mb-10 text-base leading-relaxed">
          お電話にてお気軽にお問い合わせください。
        </p>
        <div className="text-center">
          <a href="tel:0155-29-4033" className="phone-cta">
            <PhoneIcon />
            0155-29-4033
          </a>
        </div>
        <div className="flex justify-center gap-6 mt-10 text-sm text-syurai-dim">
          <a
            href="https://www.instagram.com/ramen_syurai/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-syurai-cream transition-colors"
          >
            Instagram
          </a>
          <a
            href="https://page.line.me/128uxpvf"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-syurai-cream transition-colors"
          >
            LINE公式
          </a>
        </div>
      </Section>

      {/* ── Footer ── */}
      <footer className="px-6 py-12 text-center border-t border-white/5 pb-20 md:pb-12">
        <p className="text-syurai-dim text-xs leading-relaxed">
          ※掲載写真はイメージです。実際の料理・店内とは異なります。
        </p>
        <p className="text-syurai-dim/50 text-xs mt-4">
          本サイトはEZOAIによるデモ制作です
        </p>
      </footer>

      {/* ── Mobile phone bar ── */}
      <div className="mobile-phone-bar">
        <a href="tel:0155-29-4033">
          <PhoneIcon />
          電話で問い合わせ
        </a>
      </div>
    </>
  );
}
