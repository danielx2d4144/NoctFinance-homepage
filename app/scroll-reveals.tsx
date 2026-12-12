"use client";

import { useEffect } from "react";

export function ScrollReveals() {
  useEffect(() => {
    const root = document.documentElement;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let intersectionObserver: IntersectionObserver | undefined;
    let mutationObserver: MutationObserver | undefined;

    const markReady = () => {
      const timeout = root.dataset.revealTimeout;
      if (timeout) {
        window.clearTimeout(Number(timeout));
        delete root.dataset.revealTimeout;
      }
      root.classList.add("reveal-ready");
    };

    const showAll = () => {
      root.classList.remove("reveal-enabled");
      document.querySelectorAll<HTMLElement>(".reveal").forEach((element) => {
        element.classList.add("in");
      });
      intersectionObserver?.disconnect();
      mutationObserver?.disconnect();
    };

    const onMotionChange = () => {
      if (motionPreference.matches) showAll();
    };
    motionPreference.addEventListener("change", onMotionChange);

    if (
      motionPreference.matches ||
      !("IntersectionObserver" in window) ||
      !("MutationObserver" in window) ||
      !root.classList.contains("reveal-enabled")
    ) {
      showAll();
      markReady();
      return () => motionPreference.removeEventListener("change", onMotionChange);
    }

    intersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || entry.intersectionRatio < 0.15) continue;
          entry.target.classList.add("in");
          intersectionObserver?.unobserve(entry.target);
        }
      },
      { threshold: 0.15 },
    );

    const observe = (element: HTMLElement) => {
      if (!element.classList.contains("in")) intersectionObserver?.observe(element);
    };
    const observeTree = (node: Node) => {
      if (!(node instanceof HTMLElement)) return;
      if (node.matches(".reveal")) observe(node);
      node.querySelectorAll<HTMLElement>(".reveal").forEach(observe);
    };

    document.querySelectorAll<HTMLElement>(".reveal").forEach(observe);
    mutationObserver = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach(observeTree);
      }
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });
    markReady();

    return () => {
      motionPreference.removeEventListener("change", onMotionChange);
      intersectionObserver?.disconnect();
      mutationObserver?.disconnect();
    };
  }, []);

  return null;
}
