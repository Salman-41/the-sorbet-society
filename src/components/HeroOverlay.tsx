"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

/**
 * HeroOverlay — Awwwards-Level Editorial Typography
 * 
 * Features:
 * - Split-text character animations
 * - Asymmetric off-center positioning
 * - Scroll-linked opacity and parallax
 * - Elegant gradient separator line
 */
export default function HeroOverlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const headline = headlineRef.current;
    const tagline = taglineRef.current;
    const line = lineRef.current;
    const label = labelRef.current;

    if (!container || !headline || !tagline || !line || !label) return;

    // Split headline into characters for staggered animation
    const splitHeadline = new SplitType(headline, {
      types: "words,chars",
      tagName: "span",
    });

    const ctx = gsap.context(() => {
      // Initial entrance timeline (not scroll-linked)
      const entranceTl = gsap.timeline({
        defaults: { ease: "power4.out" },
        delay: 0.3,
      });

      // Label fade in
      entranceTl.fromTo(
        label,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 },
        0
      );

      // Staggered character reveal
      entranceTl.fromTo(
        splitHeadline.chars,
        { 
          opacity: 0, 
          y: 100,
          rotateX: -90,
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 1,
          stagger: {
            each: 0.02,
            from: "start",
          },
        },
        0.2
      );

      // Line grows in
      entranceTl.fromTo(
        line,
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 1.2, ease: "power2.out" },
        0.6
      );

      // Tagline fade in
      entranceTl.fromTo(
        tagline,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1 },
        0.8
      );

      // Scroll-linked exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero-pin-wrapper",
          start: "top top",
          end: "+=150%",
          scrub: 1,
        },
      });

      // Fade out and parallax up as user scrolls
      scrollTl.to(container, {
        y: -150,
        opacity: 0,
        scale: 0.95,
        filter: "blur(10px)",
        duration: 1,
      });
    }, container);

    return () => {
      ctx.revert();
      splitHeadline.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-20 pointer-events-none flex items-center"
      style={{ padding: "clamp(2rem, 5vw, 6rem)" }}
    >
      <div className="max-w-[55vw] flex flex-col gap-4">
        {/* Editorial Label */}
        <span
          ref={labelRef}
          className="label opacity-0"
        >
          Est. 2024 — Artisanal Frozen Luxury
        </span>

        {/* Main Headline */}
        <h1
          ref={headlineRef}
          className="display-hero"
          style={{ perspective: "1000px" }}
        >
          <span className="block">Pure</span>
          <span className="block text-accent">Flavor</span>
          <span className="block">Unleashed</span>
        </h1>

        {/* Gradient Separator */}
        <div
          ref={lineRef}
          className="w-[200px] h-[2px] my-4"
          style={{
            background: "linear-gradient(90deg, var(--color-coral), var(--color-mango), transparent)",
            transformOrigin: "left center",
          }}
        />

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="body-large opacity-0"
        >
          Experience the explosion of artisanal sorbet.<br />
          Flash-frozen at the peak of perfection.
        </p>
      </div>
    </div>
  );
}
