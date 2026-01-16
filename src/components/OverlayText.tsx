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
      // Create a timeline for the text overlay
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero-pin-wrapper",
          start: "top top",
          end: "+=300%",
          scrub: 0.5,
        },
      });

      // 1. "PURE FLAVOR" Fades out at the start
      tl.to(pureFlavorRef.current, {
        opacity: 0,
        y: -50,
        scale: 1.1,
        duration: 1,
      }, 0);

      // 2. "UNLEASHED" Fades in at the end of explosion (70-100% of hero pin)
      tl.fromTo(
        unleashedRef.current,
        { opacity: 0, y: 50, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 1 },
        2 // Starts around 2/3rds into the timeline
      );

      // 3. EXIT ANIMATION: Fade out UNLEASHED as we leave the pin
      // We'll use a separate ScrollTrigger for the exit to be precise
      gsap.to(containerRef.current, {
        opacity: 0,
        y: -100,
        scale: 0.9,
        scrollTrigger: {
          trigger: ".hero-pin-wrapper",
          start: "bottom bottom", // When pinned section starts to unpin
          end: "bottom center",
          scrub: true,
        },
      });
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
