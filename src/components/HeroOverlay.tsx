"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

/**
 * HeroOverlay — Awwwards-Level Kinetic Editorial
 * 
 * An asymmetric, high-impact typographic composition that frames the 
 * watermelon detonation. Features staggered character reveals and 
 * precise scroll-bound lifecycle.
 */
export default function HeroOverlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pureRef = useRef<HTMLDivElement>(null);
  const flavorRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Split text for kinetic reveals
    const splitPure = new SplitType(pureRef.current!, { types: "chars" });
    const splitFlavor = new SplitType(flavorRef.current!, { types: "chars" });

    const ctx = gsap.context(() => {
      // 1. INITIAL STATE
      gsap.set([splitPure.chars, splitFlavor.chars], { 
        yPercent: 100,
        rotateX: -90,
        opacity: 0 
      });
      gsap.set(".marker-line", { scaleX: 0 });
      gsap.set(".marker-text", { opacity: 0, y: 10 });

      // 2. ENTRANCE TIMELINE (On Load)
      const entranceTl = gsap.timeline({ defaults: { ease: "expo.out", duration: 1.5 }});

      entranceTl
        .to(splitPure.chars, {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          stagger: 0.03,
        }, 0.2)
        .to(splitFlavor.chars, {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          stagger: -0.03, // Stagger from the end for flavor
        }, 0.3)
        .to(".marker-line", { scaleX: 1, stagger: 0.1 }, 0.5)
        .to(".marker-text", { opacity: 1, y: 0, stagger: 0.1 }, 0.7);

      // 3. EXIT TIMELINE (Scroll-Bound)
      // Closes well before the hero section (300vh) ends
      const exitTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "50% top", // Ends at 150vh, sequence continues solo
          scrub: 1,
          onLeave: () => gsap.set(container, { visibility: "hidden" }),
          onEnterBack: () => gsap.set(container, { visibility: "visible" }),
        }
      });

      exitTl
        .to(splitPure.chars, { 
          yPercent: -100, 
          rotateX: 45, 
          opacity: 0, 
          stagger: 0.02 
        }, 0)
        .to(splitFlavor.chars, { 
          yPercent: -100, 
          rotateX: 45, 
          opacity: 0, 
          stagger: -0.02 
        }, 0.05)
        .to(".marker-item", { opacity: 0, y: -20, stagger: 0.05 }, 0);

    }, container);

    return () => {
      ctx.revert();
      splitPure.revert();
      splitFlavor.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 pointer-events-none flex flex-col justify-between p-[4vw]"
    >
      {/* Top Section: "PURE" + Editorial Markers */}
      <div className="flex justify-between items-start w-full">
        <div className="marker-item text-left">
          <div className="marker-line h-px w-12 bg-accent origin-left mb-2" />
          <p className="marker-text text-[10px] uppercase tracking-[0.3em] text-accent font-medium">
            Origin: Organic Valleys
          </p>
          <p className="marker-text text-[10px] uppercase tracking-[0.3em] text-text-muted mt-1">
            Batch No. 882-FS
          </p>
        </div>

        <div ref={pureRef} className="overflow-hidden">
          <h2 className="text-[12vw] font-display uppercase leading-none tracking-tighter text-text-hero">
            Pure
          </h2>
        </div>
      </div>

      {/* Middle Spacer - allowing the detonation to breathe */}
      <div className="flex-1" />

      {/* Bottom Section: "FLAVOR" + CTA Hint */}
      <div className="flex justify-between items-end w-full">
        <div ref={flavorRef} className="overflow-hidden">
          <h1 className="text-[18vw] font-display italic leading-[0.7] tracking-tighter text-accent">
            Flavor
          </h1>
        </div>

        <div className="marker-item text-right pb-[2vw]">
          <p className="marker-text text-[10px] uppercase tracking-[0.3em] text-text-muted mb-1">
            Temp: -18°C
          </p>
          <p className="marker-text text-[10px] uppercase tracking-[0.3em] text-accent font-medium">
            Grade: A++
          </p>
          <div className="marker-line h-px w-12 bg-accent origin-right mt-2 ml-auto" />
        </div>
      </div>
    </div>
  );
}
