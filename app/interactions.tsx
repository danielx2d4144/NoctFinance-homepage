"use client";

import { useEffect } from "react";

/**
 * All animation is a client-side enhancement layered over server-rendered
 * markup: the page is complete and readable with JS disabled (SSR/SEO),
 * and every effect respects prefers-reduced-motion.
 */
export function Interactions() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];

    /* sticky nav blur */
    const nav = document.getElementById("nav");
    const onScroll = () => nav?.classList.toggle("scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    /* cursor spotlight — viewport-wide, follows the pointer over every section */
    const spot = document.getElementById("spot");
    if (spot && !reduced) {
      const onMove = (e: PointerEvent) => {
        spot.style.setProperty("--mx", ((e.clientX / window.innerWidth) * 100).toFixed(1) + "%");
        spot.style.setProperty("--my", ((e.clientY / window.innerHeight) * 100).toFixed(1) + "%");
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      cleanups.push(() => window.removeEventListener("pointermove", onMove));
    }

    /* phone menu — the <details> opens on its own; this only closes it again
       after a selection, on Escape, or on a tap outside */
    const menu = document.getElementById("navMenu") as HTMLDetailsElement | null;
    if (menu) {
      const close = () => menu.removeAttribute("open");
      const onMenuClick = (e: Event) => {
        if ((e.target as HTMLElement).closest("a")) close();
      };
      const onDocPointer = (e: Event) => {
        if (menu.open && !menu.contains(e.target as Node)) close();
      };
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") close();
      };
      menu.addEventListener("click", onMenuClick);
      document.addEventListener("pointerdown", onDocPointer);
      document.addEventListener("keydown", onKey);
      cleanups.push(() => {
        menu.removeEventListener("click", onMenuClick);
        document.removeEventListener("pointerdown", onDocPointer);
        document.removeEventListener("keydown", onKey);
      });
    }

    /* cipher decrypt on the hero keyword */
    const GLYPHS = "!<>-_\\/[]{}—=+*^?#01";
    function decrypt(el: HTMLElement, done?: () => void) {
      const target = el.getAttribute("data-text") ?? "";
      let frame = 0;
      const queue = Array.from(target).map((ch) => ({
        ch,
        start: Math.floor(Math.random() * 22),
        end: Math.floor(Math.random() * 22) + 18,
      }));
      let raf = 0;
      const step = () => {
        let out = "";
        let complete = 0;
        for (const q of queue) {
          if (frame >= q.end) {
            complete++;
            out += q.ch;
          } else if (frame >= q.start) {
            out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          } else {
            out += " ";
          }
        }
        el.textContent = out;
        if (complete === queue.length) {
          done?.();
          return;
        }
        frame++;
        raf = requestAnimationFrame(step);
      };
      step();
      cleanups.push(() => cancelAnimationFrame(raf));
    }
    const dec = document.getElementById("decrypt");
    if (dec && !reduced) {
      const t = setTimeout(() => decrypt(dec), 350);
      cleanups.push(() => clearTimeout(t));
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
