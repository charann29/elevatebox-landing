"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import s from "./christmas-theme.module.css";

/** Load the artwork once. CSS moves the team across the viewport and loops it off screen. */
export function ChristmasSleigh({ art, children }: { art: string; children: ReactNode }) {
  const pathname = usePathname();
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const layer = document.querySelector<HTMLElement>(`.${s.layer}`);
    if (!layer || document.documentElement.dataset.xmas === "off") return;

    // Keep the sleigh and tree off the intro copy on tall screens. The fixed
    // overlay follows the viewport again when the reader leaves the hero.
    const hero = pathname === "/" ? document.querySelector(".hero-3d") : null;
    const style = layer.style;
    let atTop = window.scrollY < 80;
    function place() {
      if (hero && atTop) {
        style.setProperty("--hero-bottom", `${hero.getBoundingClientRect().bottom + window.scrollY}px`);
      } else {
        style.removeProperty("--hero-bottom");
      }
    }
    function onScroll() {
      const next = window.scrollY < 80;
      if (atTop === next) return;
      atTop = next;
      place();
    }

    const observer = new ResizeObserver(place);
    if (hero) {
      observer.observe(hero);
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sprite = new Image();
    let retry = 0;
    function prepare() {
      window.clearTimeout(retry);
      // Booking pages hide .eb-float. Do not fetch the sleigh when it cannot fly.
      if (motion.matches || document.hidden || !layer?.getClientRects().length) {
        setDuration(0);
      } else if (sprite.naturalWidth) {
        setDuration(Math.min(16_000, Math.max(9_000, 6_000 + window.innerWidth * 7)));
      } else {
        sprite.src = art;
      }
    }

    sprite.onload = prepare;
    sprite.onerror = () => { retry = window.setTimeout(prepare, 15_000); };
    const frame = requestAnimationFrame(prepare);
    motion.addEventListener("change", prepare);
    document.addEventListener("visibilitychange", prepare);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(retry);
      sprite.onload = sprite.onerror = null;
      observer.disconnect();
      style.removeProperty("--hero-bottom");
      motion.removeEventListener("change", prepare);
      document.removeEventListener("visibilitychange", prepare);
      window.removeEventListener("scroll", onScroll);
    };
  }, [art, pathname]);

  if (!duration) return null;
  return (
    <div className={s.pass} style={{ "--sleigh-duration": `${duration}ms` } as CSSProperties}>
      <div className={s.arc}>
        <div className={s.glide}>{children}</div>
      </div>
    </div>
  );
}
