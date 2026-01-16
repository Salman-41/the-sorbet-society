"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

/**
 * MangoOverlay — Awwwards-Level Kinetic Editorial V2
 * 
 * Features:
 * - Floating Typography: Words that move with scroll momentum
 * - Liquid Masking: Text appears to "splash" into view
 * - High-Contrast Editorial: Sharp typography, no muddy overlays
 * - Interactive Parallax: Elements respond differently to scroll speed
 */
export default function MangoOverlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Split headline for character-level control
    const splitTitle = new SplitType(headlineRef.current!, {
      types: "chars,words",
      tagName: "span",
    });

    const ctx = gsap.context(() => {
      // 1. Entrance timeline
      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#mango-sequence",
          start: "top bottom",
          end: "top top",
          scrub: true,
        },
      });

      entranceTl.fromTo(
        detailRef.current,
        { opacity: 0, x: -50 },
        { opacity: 1, x: 0 },
        0
      );

      // 2. Main Scroll Narrative
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#mango-sequence",
          start: "top top",
          end: "+=250%",
          scrub: 1.5, // Smoother follow for "luxury" feel
        },
      });

      // Headline creates a "fan" effect as you scroll
      masterTl.fromTo(
        splitTitle.chars,
        { 
          opacity: 0, 
          scale: 0.5,
          y: 100,
          rotateX: -120,
          perspective: 1000,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          rotateX: 0,
          stagger: {
            each: 0.05,
            from: "center",
          },
          ease: "power3.out",
        },
        0
      );

      // Detail text moves in opposition (Counter-parallax)
      masterTl.to(
        detailRef.current,
        {
          y: -150,
          opacity: 0.5,
          duration: 1,
        },
        0.5
      );

      // Stats reveal at peak splash
      masterTl.fromTo(
        statsRef.current?.children || [],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, stagger: 0.2, duration: 0.5 },
        0.8
      );

      // 3. Crisp Fade Out (NO BLUR as per user request)
      gsap.to(container, {
        opacity: 0,
        y: -100,
        scrollTrigger: {
          trigger: "#mango-sequence",
          start: "bottom center",
          end: "bottom top",
          scrub: true,
        },
      });

    }, container);

    return () => {
      ctx.revert();
      splitTitle.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-center"
      style={{ padding: "clamp(2rem, 8vw, 10rem)" }}
    >
      {/* Upper Editorial Detail */}
      <div 
        ref={detailRef}
        className="absolute top-[15%] left-[10%] opacity-0"
      >
        <span className="label text-mango !text-[10px] tracking-[0.5em] mb-4 block">
          Seasonal Selection — Batch 07
        </span>
        <p className="font-display italic text-2xl text-text-hero">
          "The heart of the tropics,<br />captured in ice."
        </p>
      </div>

      {/* Center Kinetic Headline */}
      <div className="w-full text-center">
        <h2 
          ref={headlineRef}
          className="display-hero !text-mango !italic !font-bold"
          style={{ 
            fontSize: "clamp(4rem, 15vw, 18rem)",
            lineHeight: 0.8,
          }}
        >
          Golden<br />Sunrise
        </h2>
      </div>

      {/* Bottom Stats Grid */}
      <div 
        ref={statsRef}
        className="absolute bottom-[15%] right-[10%] flex gap-12 text-right"
      >
        <div className="flex flex-col gap-1">
          <span className="label !text-[8px] !text-text-muted">Sugar Level</span>
          <span className="text-2xl font-display text-mango">14.2%</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="label !text-[8px] !text-text-muted">Texture Index</span>
          <span className="text-2xl font-display text-mango">Silky</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="label !text-[8px] !text-text-muted">Chilling Time</span>
          <span className="text-2xl font-display text-mango">48 Hours</span>
        </div>
      </div>
    </div>
  );
}
