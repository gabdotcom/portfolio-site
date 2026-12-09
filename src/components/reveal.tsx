import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/**
 * Content is always visible. Scroll-triggered opacity animations caused
 * whole sections to disappear on mobile when the observer did not fire, so
 * motion now lives in the hero, topology viewer, and walkthrough player.
 */
export function Reveal({ children, className }: RevealProps) {
  return <div className={className}>{children}</div>;
}
