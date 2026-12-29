"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  size: number;
  baseAlpha: number;
  speed: number;
  phase: number;
  isGold: boolean;
  isCross: boolean;
};

export default function PixelStars() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let frameId: number | null = null;

    const buildStars = () => {
      const area = width * height;
      const count = Math.min(160, Math.max(60, Math.floor(area / 12000)));
      stars = Array.from({ length: count }, () => {
        const rand = Math.random();
        return {
          // Snap to 2px pixel grid for crisp pixel-art alignment
          x: Math.floor((Math.random() * width) / 2) * 2,
          y: Math.floor((Math.random() * height) / 2) * 2,
          size: rand > 0.82 ? 3 : 2,
          baseAlpha: 0.14 + Math.random() * 0.45,
          speed: 0.6 + Math.random() * 1.6,
          phase: Math.random() * Math.PI * 2,
          isGold: Math.random() > 0.8,
          isCross: rand > 0.92,
        };
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      ctx.imageSmoothingEnabled = false;
      buildStars();
    };

    const draw = (timeMs: number) => {
      const styles = getComputedStyle(document.documentElement);
      const paperColor = styles.getPropertyValue("--color-paper").trim() || "#F2F1EC";
      const goldColor = styles.getPropertyValue("--color-gold").trim() || "#C6A15B";

      ctx.clearRect(0, 0, width, height);
      const t = timeMs * 0.001;

      for (const star of stars) {
        const twinkle = reduceMotion
          ? 1
          : 0.45 + 0.55 * Math.sin(t * star.speed + star.phase);
        const alpha = star.baseAlpha * twinkle;

        ctx.globalAlpha = alpha;
        ctx.fillStyle = star.isGold ? goldColor : paperColor;

        if (star.isCross) {
          // 3x3 pixel plus-shaped twinkle star
          ctx.fillRect(star.x, star.y - 2, 2, 6);
          ctx.fillRect(star.x - 2, star.y, 6, 2);
        } else {
          ctx.fillRect(star.x, star.y, star.size, star.size);
        }
      }

      ctx.globalAlpha = 1;

      if (!reduceMotion) {
        frameId = requestAnimationFrame(draw);
      }
    };

    resize();
    frameId = requestAnimationFrame(draw);
    window.addEventListener("resize", resize, { passive: true });

    return () => {
      window.removeEventListener("resize", resize);
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none -z-10"
    />
  );
}
