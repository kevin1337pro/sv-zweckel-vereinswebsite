"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import type { NavItem } from "@/data/site-content";

type FullscreenMenuProps = {
  items: NavItem[];
  activeIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onChange: (index: number) => void;
};

export function FullscreenMenu({
  items,
  activeIndex,
  isOpen,
  onClose,
  onChange,
}: FullscreenMenuProps) {
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "";
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const activeItem = items[activeIndex];

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          aria-hidden={!isOpen}
          className="fixed inset-0 z-50 overflow-y-auto bg-[rgba(4,12,33,0.97)] backdrop-blur-xl"
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mx-auto grid min-h-screen max-w-7xl gap-8 px-6 pb-10 pt-24 lg:grid-cols-[1.15fr_1fr_1.1fr] lg:px-10">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.4em] text-[var(--color-fog)]">
                Navigation
              </p>
              <div className="space-y-2">
                {items.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: -28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.08 + index * 0.08 }}
                  >
                    <Link
                      className={`group flex w-full items-start gap-4 rounded-3xl border px-5 py-4 text-left transition ${
                        activeIndex === index
                          ? "border-white/20 bg-white/10 text-white"
                          : "border-white/8 bg-white/[0.03] text-white/58 hover:border-white/16 hover:text-white"
                      }`}
                      href={item.href}
                      onClick={onClose}
                      onFocus={() => onChange(index)}
                      onMouseEnter={() => onChange(index)}
                    >
                      <span className="mt-1 h-3 w-3 rounded-full bg-[var(--color-bright)] transition group-hover:scale-110" />
                      <span>
                        <span className="menu-title block">{item.label}</span>
                        <span className="mt-1 block max-w-md text-sm leading-6 text-white/66">
                          {item.description}
                        </span>
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6"
            >
              <p className="text-xs uppercase tracking-[0.4em] text-[var(--color-fog)]">
                Bereiche
              </p>
              <div className="mt-5 space-y-3">
                {activeItem.links.map((link, index) => (
                  <Link
                    key={link.label}
                    className="group flex items-center justify-between rounded-2xl border border-white/6 bg-black/10 px-4 py-4 text-sm text-white/80 transition hover:border-[var(--color-bright)]/40 hover:bg-white/5 hover:text-white"
                    href={link.href}
                    onClick={onClose}
                  >
                    <span>{link.label}</span>
                    <span className="text-white/35 transition group-hover:translate-x-1 group-hover:text-white">
                      0{index + 1}
                    </span>
                  </Link>
                ))}
              </div>
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38 }}
              className="flex flex-col justify-between rounded-[2rem] border border-[var(--color-bright)]/20 bg-[linear-gradient(160deg,rgba(30,113,255,0.18),rgba(0,0,0,0.1))] p-6"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-[var(--color-fog)]">
                  {activeItem.promo.eyebrow}
                </p>
                <h3 className="mt-4 text-3xl font-semibold text-white">
                  {activeItem.promo.title}
                </h3>
                <p className="mt-4 max-w-xl text-base leading-7 text-white/78">
                  {activeItem.promo.copy}
                </p>
              </div>

              <div className="space-y-4">
                <Link className="cta-button" href={activeItem.promo.href} onClick={onClose}>
                  {activeItem.promo.cta}
                </Link>
                <div className="rounded-[1.75rem] border border-white/10 bg-black/20 p-5 text-sm leading-6 text-white/74">
                  App, Tickets, Shop und Business-Flächen bleiben im Menü bewusst als Conversion-Zonen sichtbar.
                </div>
              </div>
            </motion.aside>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
