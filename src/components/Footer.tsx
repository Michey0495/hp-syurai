import Link from "next/link";

export default function Footer() {
  return (
    <footer className="px-6 py-12 text-center border-t border-white/5 pb-24 md:pb-12">
      <div className="max-w-4xl mx-auto">
        <p
          className="text-syurai-gold text-lg tracking-[0.15em] mb-6"
          style={{ fontFamily: "var(--font-mincho)" }}
        >
          衆來
        </p>
        <div className="flex justify-center gap-6 text-sm text-syurai-dim mb-8">
          <Link href="/" className="hover:text-syurai-cream transition-colors">
            トップ
          </Link>
          <Link href="/menu" className="hover:text-syurai-cream transition-colors">
            品書き
          </Link>
          <Link href="/info" className="hover:text-syurai-cream transition-colors">
            店舗案内
          </Link>
          <Link href="/contact" className="hover:text-syurai-cream transition-colors">
            お問い合わせ
          </Link>
        </div>
        <p className="text-syurai-dim text-xs leading-relaxed">
          ※掲載写真はイメージです。実際の料理・店内とは異なります。
        </p>
        <p className="text-syurai-dim/50 text-xs mt-4">
          本サイトはEZOAIによるデモ制作です
        </p>
      </div>
    </footer>
  );
}
