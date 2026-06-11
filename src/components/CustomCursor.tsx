"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Only show on mouse/trackpad devices
    if (!window.matchMedia("(pointer: fine)").matches) {
      document.body.style.cursor = "auto";
      return;
    }

    let raf = 0;
    let rx = -100, ry = -100;
    let mx = -100, my = -100;
    let visible = false;

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;

      // Snap dot immediately
      dot.style.left = `${mx}px`;
      dot.style.top = `${my}px`;

      // Reveal on first move (avoids flash at 0,0)
      if (!visible) {
        visible = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
        rx = mx;
        ry = my;
      }
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const tick = () => {
      rx = lerp(rx, mx, 0.12);
      ry = lerp(ry, my, 0.12);
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const handleEnter = () => {
      dot.classList.add("hovering");
      ring.classList.add("hovering");
    };
    const handleLeave = () => {
      dot.classList.remove("hovering");
      ring.classList.remove("hovering");
    };

    const interactiveSelector =
      "a, button, [role='button'], input, select, textarea, label[for]";

    const attach = () => {
      document.querySelectorAll(interactiveSelector).forEach((el) => {
        el.addEventListener("mouseenter", handleEnter);
        el.addEventListener("mouseleave", handleLeave);
      });
    };
    attach();

    window.addEventListener("mousemove", onMouseMove);
    const observer = new MutationObserver(attach);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(raf);
      observer.disconnect();
      document.querySelectorAll(interactiveSelector).forEach((el) => {
        el.removeEventListener("mouseenter", handleEnter);
        el.removeEventListener("mouseleave", handleLeave);
      });
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
