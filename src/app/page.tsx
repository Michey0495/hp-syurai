"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";

const IMG = {
  hero: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1920&h=1080&fit=crop&q=80",
  ramen1:
    "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=640&h=640&fit=crop&q=80",
  ramen2:
    "https://images.unsplash.com/photo-1552611052-33e04de8127b?w=640&h=640&fit=crop&q=80",
  noodles:
    "https://images.unsplash.com/photo-1623341214825-9f4f963727da?w=640&h=640&fit=crop&q=80",
};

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

function Section({ children }: { children: React.ReactNode }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className="reveal px-6 md:px-12 lg:px-24 py-20 md:py-32 max-w-4xl mx-auto"
    >
      {children}
    </div>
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

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const handleLoaded = useCallback(() => setLoaded(true), []);

  return (
    <>
      {!loaded && <LoadingScreen onDone={handleLoaded} />}
      <GrainOverlay />

      {/* Hero */}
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

      {/* Story */}
      <Section>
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

      <div className="weathered-line" />

      {/* Quick links */}
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              href: "/menu",
              title: "品書き",
              desc: "自家製麺と豚骨魚介スープの一杯",
              img: IMG.ramen2,
            },
            {
              href: "/info",
              title: "店舗案内",
              desc: "営業時間・アクセス",
              img: IMG.noodles,
            },
            {
              href: "/contact",
              title: "お問い合わせ",
              desc: "ご予約・お問い合わせはお電話で",
              img: IMG.hero,
            },
          ].map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group relative aspect-[4/3] overflow-hidden block cursor-pointer"
            >
              <Image
                src={card.img}
                alt={card.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-all duration-200" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                <h3
                  className="text-syurai-gold text-xl tracking-[0.15em] mb-2"
                  style={{ fontFamily: "var(--font-mincho)" }}
                >
                  {card.title}
                </h3>
                <p className="text-syurai-cream/60 text-sm">{card.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
