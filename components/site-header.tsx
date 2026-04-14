"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { FullscreenMenu } from "@/components/fullscreen-menu";
import { navItems, quickLinks } from "@/data/site-content";

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const defaultIndex = Math.max(
    navItems.findIndex((item) =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href),
    ),
    0,
  );
  const [activeIndex, setActiveIndex] = useState(defaultIndex);

  useEffect(() => {
    setActiveIndex(defaultIndex);
  }, [defaultIndex]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[rgba(4,12,33,0.72)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <Link className="flex items-center gap-3" href="/">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/8 text-lg font-semibold text-white">
              SV
            </div>
            <div>
              <p className="text-[0.65rem] uppercase tracking-[0.35em] text-[var(--color-fog)]">
                Vereinswebsite
              </p>
              <p className="text-lg font-semibold text-white">SV Zweckel</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-3 lg:flex">
            {quickLinks.map((link) => (
              <Link
                key={link.label}
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/80 transition hover:border-white/30 hover:text-white"
                href={link.href}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <motion.button
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Menü schließen" : "Menü öffnen"}
            className="flex items-center gap-3 rounded-full border border-[var(--color-bright)]/35 bg-[var(--color-bright)]/12 px-5 py-3 text-sm font-medium text-white transition hover:border-[var(--color-bright)]/60 hover:bg-[var(--color-bright)]/20"
            onClick={() => {
              setActiveIndex(defaultIndex);
              setIsMenuOpen((value) => !value);
            }}
            type="button"
            whileTap={{ scale: 0.98 }}
          >
            <span>{isMenuOpen ? "Schließen" : "Menü"}</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
              {isMenuOpen ? "×" : "☰"}
            </span>
          </motion.button>
        </div>
      </header>

      <FullscreenMenu
        activeIndex={activeIndex}
        isOpen={isMenuOpen}
        items={navItems}
        onChange={setActiveIndex}
        onClose={() => setIsMenuOpen(false)}
      />
    </>
  );
}
