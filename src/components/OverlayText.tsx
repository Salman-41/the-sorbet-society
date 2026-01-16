"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface OverlayTextProps {
  triggerSelector?: string;
}

export default function OverlayText({
  triggerSelector = ".sequence-container",
}: OverlayTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pureFlavorRef = useRef<HTMLDivElement>(null);
  const unleashedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const pureFlavor = pureFlavorRef.current;
    const unleashed = unleashedRef.current;

    if (!container || !pureFlavor || !unleashed) return;

    // Wait for ScrollTrigger to be ready
    const ctx = gsap.context(() => {
      // "PURE FLAVOR" fades out as scroll starts (0% → 30%)
      gsap.fromTo(
        pureFlavor,
        { opacity: 1, y: 0, scale: 1 },
        {
          opacity: 0,
          y: -50,
          scale: 0.95,
          ease: "power2.in",
          scrollTrigger: {
            trigger: triggerSelector,
            start: "top top",
            end: "+=30%",
            scrub: true,
          },
        }
      );

      // "UNLEASHED" fades in near the end (70% → 100%)
      gsap.fromTo(
        unleashed,
        { opacity: 0, y: 50, scale: 1.05 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: triggerSelector,
            start: "top -200%",
            end: "+=30%",
            scrub: true,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, [triggerSelector]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-10 flex items-center justify-center"
    >
      {/* "PURE FLAVOR" - visible at start */}
      <div
        ref={pureFlavorRef}
        className="overlay-text absolute inset-0 flex flex-col items-center justify-center"
      >
        <span className="overlay-subtitle mb-4 text-[--color-ice-blue]">Experience</span>
        <h1 className="overlay-title text-[--color-text-main]">
          <span className="block">PURE</span>
          <span className="block text-[--color-sorbet-pink] drop-shadow-2xl">FLAVOR</span>
        </h1>
      </div>

      {/* "UNLEASHED" - visible at end */}
      <div
        ref={unleashedRef}
        className="overlay-text absolute inset-0 flex flex-col items-center justify-center opacity-0"
      >
        <h2 className="overlay-title text-[--color-sorbet-pink] drop-shadow-2xl">UNLEASHED</h2>
        <span className="overlay-subtitle mt-4 text-[--color-ice-blue]">Taste the explosion</span>
      </div>
    </div>
  );
}
