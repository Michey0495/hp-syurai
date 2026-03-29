import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "品書き（メニュー）",
  description:
    "衆來のメニュー。自家製麺と豚骨魚介スープの鶏醤油・まろやか味噌・辛味噌らーめん。北海道帯広市。",
};

const IMG = {
  ramen1:
    "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=640&h=640&fit=crop&q=80",
  ramen2:
    "https://images.unsplash.com/photo-1552611052-33e04de8127b?w=640&h=640&fit=crop&q=80",
  ramen3:
    "https://images.unsplash.com/photo-1591814468924-caf88d1232e1?w=640&h=640&fit=crop&q=80",
  noodles:
    "https://images.unsplash.com/photo-1623341214825-9f4f963727da?w=640&h=640&fit=crop&q=80",
  miso: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=640&h=640&fit=crop&q=80",
  gyoza:
    "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=640&h=640&fit=crop&q=80",
};

function MenuItem({
  name,
  price,
  note,
}: {
  name: string;
  price: string;
  note?: string;
}) {
  return (
    <div className="flex items-baseline justify-between py-3 border-b border-syurai-gold/10 last:border-b-0">
      <div>
        <span className="text-base md:text-lg tracking-wide">{name}</span>
        {note && (
          <span className="text-syurai-dim text-xs ml-2">{note}</span>
        )}
      </div>
      <span className="text-syurai-dim text-sm ml-4 whitespace-nowrap">
        {price}
      </span>
    </div>
  );
}

export default function MenuPage() {
  return (
    <div className="pt-14">
      {/* Page header */}
      <div className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <Image
          src={IMG.ramen1}
          alt="ラーメン イメージ写真"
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
            品書き
          </h1>
          <p className="text-syurai-dim text-sm tracking-[0.15em] mt-3">
            MENU
          </p>
        </div>
      </div>

      {/* Concept */}
      <section className="px-6 md:px-12 lg:px-24 py-16 max-w-4xl mx-auto text-center">
        <p className="text-base md:text-lg leading-[1.9] text-syurai-cream/80">
          閉店した名店「寶來」の味を受け継いだ一杯。
          <br />
          自家製麺と丁寧に炊き上げた豚骨魚介スープが自慢です。
        </p>
      </section>

      <div className="weathered-line" />

      {/* Ramen section */}
      <section className="px-6 md:px-12 lg:px-24 py-16 max-w-4xl mx-auto">
        <h2
          className="text-syurai-red text-xl tracking-[0.15em] mb-8 text-center"
          style={{ fontFamily: "var(--font-mincho)" }}
        >
          麺類
        </h2>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <MenuItem name="鶏醤油らーめん" price="850円〜" note="一番人気" />
            <MenuItem name="まろやか味噌らーめん" price="900円〜" />
            <MenuItem name="辛味噌らーめん" price="900円〜" note="辛さ調節可" />
            <MenuItem name="塩らーめん" price="850円〜" />
            <MenuItem name="つけ麺" price="950円〜" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="aspect-square overflow-hidden">
              <Image
                src={IMG.ramen1}
                alt="鶏醤油らーめん イメージ"
                width={640}
                height={640}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square overflow-hidden">
              <Image
                src={IMG.ramen2}
                alt="味噌らーめん イメージ"
                width={640}
                height={640}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square overflow-hidden">
              <Image
                src={IMG.ramen3}
                alt="辛味噌らーめん イメージ"
                width={640}
                height={640}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square overflow-hidden">
              <Image
                src={IMG.noodles}
                alt="自家製麺 イメージ"
                width={640}
                height={640}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="weathered-line" />

      {/* Toppings & sides */}
      <section className="px-6 md:px-12 lg:px-24 py-16 max-w-4xl mx-auto">
        <h2
          className="text-syurai-red text-xl tracking-[0.15em] mb-8 text-center"
          style={{ fontFamily: "var(--font-mincho)" }}
        >
          トッピング・サイド
        </h2>

        <div className="max-w-md mx-auto">
          <MenuItem name="味玉" price="120円" />
          <MenuItem name="チャーシュー増し" price="200円" />
          <MenuItem name="メンマ増し" price="100円" />
          <MenuItem name="バター" price="60円" />
          <MenuItem name="コーン" price="100円" />
          <MenuItem name="ライス" price="150円" />
          <MenuItem name="ミニチャーシュー丼" price="300円" />
        </div>
      </section>

      {/* Note */}
      <section className="px-6 py-12 max-w-4xl mx-auto text-center">
        <p className="text-syurai-dim text-xs leading-relaxed">
          ※価格は目安です。仕入れ状況等により変動する場合がございます。
          <br />
          ※詳細は店頭でご確認ください。
        </p>
      </section>
    </div>
  );
}
