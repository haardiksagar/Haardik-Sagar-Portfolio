"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle({
  variant = "hero",
}: {
  variant?: "hero" | "nav";
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return variant === "nav" ? (
      <div className="h-7 w-16" />
    ) : (
      <div className="h-6 w-20 mt-6" />
    );
  }

  const isDark = resolvedTheme === "dark";

  if (variant === "nav") {
    return (
      <button
        type="button"
        onClick={() => setTheme(isDark ? "light" : "dark")}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className="flex items-center justify-center gap-1.5 sm:w-[84px] px-2.5 py-1.5 rounded border border-line font-mono text-[10px] tracking-[0.14em] uppercase text-muted hover:text-paper hover:border-muted2 transition-colors shrink-0"
      >
        {isDark ? (
          <>
            <Sun size={13} />
            <span className="hidden sm:inline">LIGHT</span>
          </>
        ) : (
          <>
            <Moon size={13} />
            <span className="hidden sm:inline">DARK</span>
          </>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="flex items-center gap-2 font-mono text-xs tracking-[0.1em] text-[#E5E4DF] hover:text-[#C6A15B] transition-colors duration-200 mt-6"
    >
      {isDark ? (
        <>
          <Sun size={14} />
          LIGHT
        </>
      ) : (
        <>
          <Moon size={14} />
          DARK
        </>
      )}
    </button>
  );
}
