"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { BrandMark } from "@/components/brand-mark";

type Phase = "idle" | "exit" | "done";

export function LinkUpIntro() {
  const [phase, setPhase] = useState<Phase>("idle");
  const exitTimer = useRef<number | null>(null);

  const finish = useCallback(() => {
    setPhase((current) => {
      if (current === "exit" || current === "done") return current;
      return "exit";
    });

    if (exitTimer.current !== null) return;

    exitTimer.current = window.setTimeout(() => {
      setPhase("done");
      document.documentElement.dataset.intro = "done";
      try {
        window.sessionStorage.setItem("gr-intro-seen", "1");
      } catch {
        // Session storage can be blocked. The intro will simply replay.
      }
    }, 560);
  }, []);

  useEffect(() => {
    if (document.documentElement.dataset.intro !== "play") return;

    const autoTimer = window.setTimeout(finish, 1050);

    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === "Escape" ||
        event.key === "Enter" ||
        event.key === " "
      ) {
        finish();
      }
    };
    const onPointerDown = () => finish();

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);

    return () => {
      window.clearTimeout(autoTimer);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [finish]);

  useEffect(
    () => () => {
      if (exitTimer.current !== null) {
        window.clearTimeout(exitTimer.current);
      }
    },
    [],
  );

  if (phase === "done") return null;

  return (
    <div
      className={`link-up-intro${phase === "exit" ? " is-exiting" : ""}`}
      aria-hidden="true"
    >
      <div className="link-up-panel link-up-panel-top" />
      <div className="link-up-panel link-up-panel-bottom" />

      <div className="link-up-core">
        <div className="link-up-mark">
          <BrandMark className="size-14" />
        </div>
        <p className="link-up-name">Gabriel Reyes</p>
        <p className="link-up-sub">Network portfolio</p>

        <div className="link-up-track">
          <span className="link-up-line" />
          <span className="link-up-node link-up-node-a" />
          <span className="link-up-node link-up-node-b" />
          <span className="link-up-node link-up-node-c" />
          <span className="link-up-pulse" />
        </div>

        <p className="link-up-status">
          <span className="link-up-dot" />
          Link up
        </p>
      </div>
    </div>
  );
}
