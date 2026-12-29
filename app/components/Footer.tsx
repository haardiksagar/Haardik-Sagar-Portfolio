"use client";

import { profile } from "../content";
import ViewCounter from "./ViewCounter";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-24 mb-0 flex flex-col items-center text-center">
      {/* Editorial sign-off */}
      <h2 className="font-display italic text-5xl sm:text-6xl text-paper tracking-tight">
        see you soon
      </h2>

      <p className="mt-6 font-mono text-[11px] tracking-[0.22em] uppercase text-muted">
        {profile.handle.toUpperCase()} · © {year} · AVAILABLE FOR BUILDING THINGS
      </p>

      {/* Section jump links */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.2em] uppercase text-muted">
        <a href="#projects" className="hover:text-gold transition-colors">
          PROJECTS
        </a>
        <a href="#technical" className="hover:text-gold transition-colors">
          STACK
        </a>
        <a href="#activity" className="hover:text-gold transition-colors">
          ACTIVITY
        </a>
        <a
          href="https://github.com/haardiksagar"
          target="_blank"
          rel="noreferrer"
          className="hover:text-gold transition-colors inline-flex items-center gap-1"
        >
          GITHUB <span aria-hidden="true">↗</span>
        </a>
      </div>

      {/* Bottom divider + social links + Back to top + ViewCounter */}
      <div className="mt-10 w-full border-t border-line pt-6 flex flex-col items-center gap-5">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.18em] uppercase text-muted2">
          <a
            href={`mailto:${profile.email}`}
            className="hover:text-gold transition-colors"
          >
            HELLO@HAARDIK
          </a>
          <a
            href="https://x.com/haardiiksagar"
            target="_blank"
            rel="noreferrer"
            className="hover:text-gold transition-colors inline-flex items-center gap-1"
          >
            X <span aria-hidden="true">↗</span>
          </a>
          <a
            href="https://github.com/haardiksagar"
            target="_blank"
            rel="noreferrer"
            className="hover:text-gold transition-colors inline-flex items-center gap-1"
          >
            GITHUB <span aria-hidden="true">↗</span>
          </a>
          <a
            href="https://www.linkedin.com/in/haardik-s-sagar/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-gold transition-colors inline-flex items-center gap-1"
          >
            LINKEDIN <span aria-hidden="true">↗</span>
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="hover:text-gold transition-colors inline-flex items-center gap-1 uppercase"
          >
            BACK TO TOP <span aria-hidden="true">↑</span>
          </button>
        </div>

        <div className="font-mono text-xs tracking-wider text-muted hover:text-gold transition-colors duration-300">
          <ViewCounter />
        </div>
      </div>
    </footer>
  );
}
