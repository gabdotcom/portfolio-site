"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

const tracked = new Set<HTMLElement>();
let listening = false;
let frame = 0;

function update() {
  frame = 0;

  const viewport = window.innerHeight;
  const entryLine = viewport * 0.9;
  const show: HTMLElement[] = [];
  const reset: HTMLElement[] = [];

  for (const element of tracked) {
    const rect = element.getBoundingClientRect();

    if (element.dataset.reveal === "pending") {
      if (rect.top <= entryLine && rect.bottom >= 0) show.push(element);
      continue;
    }

    if (rect.bottom <= 0 || rect.top >= viewport) reset.push(element);
  }

  for (const element of show) element.dataset.reveal = "shown";
  for (const element of reset) element.dataset.reveal = "pending";
}

function schedule() {
  if (frame) return;
  frame = window.requestAnimationFrame(update);
}

function startListening() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
}

function stopListening() {
  if (!listening) return;
  listening = false;
  window.removeEventListener("scroll", schedule);
  window.removeEventListener("resize", schedule);
  if (frame) window.cancelAnimationFrame(frame);
  frame = 0;
}

function register(element: HTMLElement) {
  tracked.add(element);

  const rect = element.getBoundingClientRect();
  const viewport = window.innerHeight;
  const visible = rect.top < viewport && rect.bottom > 0;

  // Visible content starts settled so the first paint does not animate.
  // Everything else arms until it enters view.
  element.dataset.reveal = visible ? "settled" : "pending";

  startListening();
  schedule();

  return () => {
    tracked.delete(element);
    if (tracked.size === 0) stopListening();
  };
}

/**
 * Scroll-triggered fade and rise. Content stays visible by default and only
 * arms below-the-fold elements after mount, so a blocked or failed script can
 * never leave a section invisible. Each element resets once it has fully left
 * the viewport, so the animation replays on every later entry.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) return;

    return register(element);
  }, []);

  return (
    <div
      ref={elementRef}
      className={cn(className)}
      style={
        delay > 0
          ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties)
          : undefined
      }
    >
      {children}
    </div>
  );
}
