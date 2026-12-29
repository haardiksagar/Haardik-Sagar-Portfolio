"use client";

import { useEffect, useState } from "react";
import { profile } from "../content";
import ThemeToggle from "./ThemeToggle";

const NAV_ITEMS = [
  { id: "about", num: "00", label: "ABOUT" },
  { id: "projects", num: "01", label: "PROJECTS" },
  { id: "technical", num: "02", label: "STACK" },
  { id: "activity", num: "03", label: "ACTIVITY" },
  { id: "contact", num: "04", label: "CONTACT" },
];

export default function TopNav() {
  const [activeId, setActiveId] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveId(NAV_ITEMS[NAV_ITEMS.length - 1].id);
        return;
      }

      const threshold = window.innerHeight * 0.35;
      let current = NAV_ITEMS[0].id;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = item.id;
        }
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-line bg-ink">
      <div className="relative w-full px-6 sm:px-8 h-14 flex items-center justify-between sm:justify-center gap-4">
        <button
          type="button"
          onClick={scrollToTop}
          className="sm:absolute sm:left-8 font-display italic text-lg text-paper hover:text-gold transition-colors shrink-0"
        >
          {profile.handle}
          <span className="text-gold">.</span>
        </button>

        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`px-2 sm:px-2.5 py-1.5 rounded font-mono text-[10px] tracking-[0.14em] uppercase transition-colors whitespace-nowrap ${
                  isActive
                    ? "bg-panel text-paper border border-line"
                    : "text-muted hover:text-paper border border-transparent"
                }`}
              >
                <span
                  className={`hidden sm:inline mr-1.5 tabular-nums ${
                    isActive ? "text-gold" : "text-muted2"
                  }`}
                >
                  {item.num}
                </span>
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="sm:absolute sm:right-8 shrink-0">
          <ThemeToggle variant="nav" />
        </div>
      </div>
    </header>
  );
}
