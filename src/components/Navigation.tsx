"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "トップ" },
  { href: "/menu", label: "品書き" },
  { href: "/info", label: "店舗案内" },
  { href: "/contact", label: "お問い合わせ" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-30 bg-syurai-bg/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-6 h-14">
        <Link
          href="/"
          className="text-syurai-cream text-lg tracking-[0.15em]"
          style={{ fontFamily: "var(--font-mincho)" }}
        >
          衆來
        </Link>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`text-sm tracking-[0.1em] transition-colors duration-200 ${
                  pathname === item.href
                    ? "text-syurai-gold"
                    : "text-syurai-dim hover:text-syurai-cream"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-label="メニューを開く"
        >
          <span
            className={`block w-5 h-px bg-syurai-cream transition-transform duration-200 ${
              open ? "rotate-45 translate-y-[3.5px]" : ""
            }`}
          />
          <span
            className={`block w-5 h-px bg-syurai-cream transition-opacity duration-200 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-px bg-syurai-cream transition-transform duration-200 ${
              open ? "-rotate-45 -translate-y-[3.5px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-syurai-bg/95 backdrop-blur-md ${
          open ? "max-h-60" : "max-h-0"
        }`}
      >
        <ul className="px-6 py-4 space-y-4">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block text-sm tracking-[0.1em] transition-colors duration-200 ${
                  pathname === item.href
                    ? "text-syurai-gold"
                    : "text-syurai-dim hover:text-syurai-cream"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
