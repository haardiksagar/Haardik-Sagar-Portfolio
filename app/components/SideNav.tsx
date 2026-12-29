"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "about", num: "00", label: "ABOUT" },
  { id: "projects", num: "01", label: "PROJECTS" },
  { id: "technical", num: "02", label: "TECHNICAL" },
  { id: "activity", num: "03", label: "ACTIVITY" },
  { id: "contact", num: "04", label: "CONTACT" },
];

export default function SideNav() {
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

  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      aria-label="Section navigation"
      className="hidden xl:flex fixed left-8 2xl:left-14 top-1/2 -translate-y-1/2 z-30 flex-col gap-5"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = activeId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleClick(item.id)}
            className="group flex items-center gap-3.5 text-left outline-none"
          >
            <span
              aria-hidden="true"
              className={`h-px w-4 transition-opacity duration-200 bg-gold ${
                isActive ? "opacity-100" : "opacity-0 group-hover:opacity-40"
              }`}
            />
            <span
              className={`font-mono text-[11px] tabular-nums transition-colors duration-200 ${
                isActive
                  ? "text-gold"
                  : "text-muted2 group-hover:text-muted"
              }`}
            >
              {item.num}
            </span>
            <span
              className={`font-mono text-[11px] tracking-[0.22em] uppercase transition-colors duration-200 ${
                isActive
                  ? "text-paper font-medium"
                  : "text-muted2 group-hover:text-paper"
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
