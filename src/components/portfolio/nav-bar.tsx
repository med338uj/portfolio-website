"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { navSections, profile } from "@/lib/portfolio-data";

/**
 * Swiss-style fixed navigation bar.
 * - Left: logo + name
 * - Center: section anchors (desktop)
 * - Right: clock, contact CTA and, below md, a menu button
 * Top: thin scroll progress bar in Swiss red.
 */
export function NavBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });

  const [time, setTime] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: "Africa/Casablanca",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const i = setInterval(tick, 1000);
    return () => clearInterval(i);
  }, []);

  // Close the mobile menu on Escape, and when the viewport grows to desktop.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const desktopItems = navSections.filter((s) => s.href !== "#contact");

  return (
    <>
      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-swiss-red origin-left z-50"
      />

      <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
          <div className="flex items-center justify-between h-14">
            {/* Left: logo + name */}
            <a
              href="#top"
              className="font-display font-bold text-sm tracking-tightest uppercase flex items-center gap-2 group"
            >
              <Image
                src="/logo-mb.png"
                alt=""
                width={24}
                height={24}
                className="w-6 h-6 transition-transform duration-300 group-hover:rotate-6"
                priority
              />
              {profile.name}
            </a>

            {/* Center: nav (desktop only) */}
            <nav
              aria-label="Sections"
              className="hidden md:flex items-center gap-8"
            >
              {desktopItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="link-underline text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span className="text-swiss-red mr-1">{item.index}</span>
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Right: clock + contact + mobile menu */}
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="hidden sm:inline font-mono text-xs text-muted-foreground tabular-nums">
                {time} <span className="text-swiss-red">CAS</span>
              </span>
              <a
                href="#contact"
                className="text-xs font-mono uppercase tracking-wider border border-foreground px-3 py-1.5 hover:bg-foreground hover:text-background transition-colors"
              >
                Contact
              </a>
              <button
                type="button"
                className="md:hidden relative w-9 h-9 flex items-center justify-center border border-foreground hover:bg-foreground hover:text-background transition-colors"
                aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((v) => !v)}
              >
                <span className="sr-only">Menu</span>
                <span
                  aria-hidden="true"
                  className={`absolute h-[1.5px] w-4 bg-current transition-transform duration-300 ${
                    open ? "rotate-45" : "-translate-y-[4px]"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`absolute h-[1.5px] w-4 bg-current transition-transform duration-300 ${
                    open ? "-rotate-45" : "translate-y-[4px]"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-menu"
              aria-label="Menu principal"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden overflow-hidden border-t border-border bg-background"
            >
              <ul className="px-6 py-4">
                {navSections.map((item) => (
                  <li key={item.href} className="border-b border-border last:border-0">
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-3 py-4 font-display text-2xl font-bold uppercase tracking-tightest hover:text-swiss-red transition-colors"
                    >
                      <span className="font-mono text-xs text-swiss-red">
                        {item.index}
                      </span>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
