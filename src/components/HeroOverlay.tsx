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
  const locationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Split text for kinetic reveals
    const splitPure = new SplitType(pureRef.current!, { types: "chars" });
    const splitFlavor = new SplitType(flavorRef.current!, { types: "chars" });

    const ctx = gsap.context(() => {
      // 1. INITIAL STATE
      gsap.set([splitPure.chars, splitFlavor.chars], { 
        yPercent: 120,
        rotateX: -110,
        opacity: 0,
        scale: 0.8
      });
      gsap.set(".location-mask", { scaleX: 0 });
      gsap.set(".marker-line", { scaleX: 0 });
      gsap.set(".marker-text", { opacity: 0, y: 15 });
      gsap.set(".marker-item", { opacity: 0 });

      // 2. ENTRANCE TIMELINE (On Load)
      const entranceTl = gsap.timeline({ defaults: { ease: "expo.out", duration: 1.8 }});

      entranceTl
        .to(".marker-item", { autoAlpha: 1, duration: 0.5 }, 0.2)
        .to(splitPure.chars, {
          yPercent: 0,
          rotateX: 0,
          autoAlpha: 1,
          scale: 1,
          stagger: { each: 0.04, from: "start" },
        }, 0.3)
        .to(splitFlavor.chars, {
          yPercent: 0,
          rotateX: 0,
          autoAlpha: 1,
          scale: 1,
          stagger: { each: 0.04, from: "end" },
        }, 0.4)
        .to(".location-mask", { scaleX: 1, duration: 1.2 }, 0.7)
        .to(".marker-line", { scaleX: 1, stagger: 0.1, duration: 1 }, 0.8)
        .to(".marker-text", { autoAlpha: 1, y: 0, stagger: 0.05, duration: 1 }, 1.0);

      // 3. EXIT TIMELINE (Explosion synchronized with Sequence Frames)
      const exitTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "+=300%",
          scrub: 0.5,
          onLeave: () => gsap.set(container, { visibility: "hidden" }),
          onEnterBack: () => gsap.set(container, { visibility: "visible" }),
        }
      });

      const blastRadius = 500;
      const rotateMax = 360;
      const scaleMax = 5;

      gsap.set([splitPure.chars, splitFlavor.chars], { 
        willChange: "transform, opacity",
        force3D: true
      });

      // Pure chars explosion
      splitPure.chars?.forEach((char, i) => {
        const randomX = (Math.random() - 0.5) * blastRadius * 1.5; // Slightly reduced multiplier
        const randomY = (Math.random() - 0.5) * blastRadius * 2;
        const randomRotation = (Math.random() - 0.5) * rotateMax;
        const randomZ = Math.random() * 600;
        
        exitTl.to(char, {
          x: randomX,
          y: randomY,
          z: randomZ,
          rotation: randomRotation,
          rotationX: randomRotation * 0.5,
          autoAlpha: 0,
          scale: scaleMax * (0.8 + Math.random()),
          filter: "blur(8px)",
          duration: 75,
          ease: "power2.in",
          overwrite: "auto",
          immediateRender: false
        }, 15);
      });

      // Flavor chars explosion
      splitFlavor.chars?.forEach((char, i) => {
        const randomX = (Math.random() - 0.5) * blastRadius * 2;
        const randomY = (Math.random() - 0.5) * blastRadius * 2;
        const randomRotation = (Math.random() - 0.5) * rotateMax;
        const randomZ = Math.random() * 600;

        exitTl.to(char, {
          x: randomX,
          y: randomY,
          z: randomZ,
          rotation: randomRotation,
          rotationX: randomRotation * 0.5,
          autoAlpha: 0,
          scale: scaleMax * (0.8 + Math.random()),
          filter: "blur(8px)", 
          duration: 75, 
          ease: "power2.in",
          overwrite: "auto",
          immediateRender: false
        }, 15);
      });

      // Marker elements blow away
      exitTl.to(".marker-item", {
        x: (i) => (i % 2 === 0 ? -blastRadius : blastRadius),
        y: (i) => (i < 2 ? -blastRadius : blastRadius),
        autoAlpha: 0,
        rotate: (i) => (i % 2 === 0 ? -90 : 90),
        scale: 0.2,
        duration: 40,
        stagger: 0.5,
        ease: "power2.in"
      }, 10);
 // Markers start flinching earlier at frame 10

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
      className="fixed inset-0 z-50 pointer-events-none flex flex-col justify-between p-[4vw] pt-[12vw] md:pt-[10vw]"
      style={{ perspective: "1500px", transformStyle: "preserve-3d" }}
    >
      {/* Top Section */}
      <div className="flex justify-between items-start w-full">
        {/* Top-Left: Technical Data + Frame */}
        <div className="marker-item text-left relative">
          <div className="absolute -top-2 -left-2 text-accent/50 text-[12px] font-light">+</div >
          <div className="marker-line h-px w-16 bg-accent/40 origin-left mb-3" />
          
          <div className="flex items-center gap-2 mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <p className="marker-text text-[10px] uppercase tracking-[0.4em] text-accent font-bold">
              Pure Source
            </p>
          </div>

          <div ref={locationRef} className="relative overflow-hidden pl-3 border-l border-white/10">
            <p className="marker-text text-[9px] uppercase tracking-[0.2em] text-text-muted mb-1 font-mono">
              Lot: #SC2026-X
            </p>
            <p className="marker-text text-[11px] uppercase tracking-[0.3em] text-text-hero">
              Amalfi Coast [IT]
            </p>
            <div className="location-mask absolute inset-0 bg-accent/20 origin-left" />
          </div>
        </div>

        {/* Top-Right: Hero Word */}
        <div className="flex items-start gap-[3vw]">
          <div className="marker-item mt-4 text-right flex flex-col items-end">
             <div className="flex items-center gap-2">
               <span className="text-accent/50 text-[10px]">+</span>
             </div>
             <div className="marker-line h-px w-24 bg-white/10 mt-2" />
          </div>
          <div ref={pureRef} className="overflow-visible px-[2vw] py-[2vw] -m-[2vw]">
            <h2 
              className="text-[14vw] font-display uppercase leading-[0.8] tracking-tighter text-text-hero"
              style={{ paddingLeft: "15px" }}
            >
              Pure
            </h2>
          </div>
        </div>
      </div>

      {/* Middle Spacer */}
      <div className="flex-1" />

      {/* Bottom Section */}
      <div className="flex justify-between items-end w-full">
        {/* Bottom-Left: Main Hero Word */}
        <div 
          ref={flavorRef} 
          className="overflow-visible px-[4vw] py-[4vw] -m-[4vw]"
        >
          <h1 
            className="text-[20vw] font-display italic leading-[0.6] tracking-tighter text-accent"
            style={{ paddingRight: "40px", paddingBottom: "20px" }}
          >
            Flavor
          </h1>
        </div>

        {/* Bottom-Right: Technical Stats */}
        <div className="marker-item text-right pb-[4vw] relative">
          <div className="absolute -bottom-2 -right-2 text-accent/50 text-[12px] font-light">+</div >
          
          <div className="flex flex-col items-end gap-1 border-r border-accent/30 pr-3 mr-1">
            <div className="flex items-center gap-3">
              <span className="text-[9px] uppercase tracking-[0.2em] text-text-muted">Stability</span>
              <span className="text-[11px] font-mono text-text-hero">99.2%</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[9px] uppercase tracking-[0.2em] text-text-muted">Temp</span>
              <span className="text-[11px] font-mono text-accent">-18.4°C</span>
            </div>
          </div>

          <div className="mt-4">
            <p className="marker-text text-[10px] uppercase tracking-[0.5em] text-accent font-bold">
              Grade: A++
            </p>
            <div className="marker-line h-px w-16 bg-accent origin-right mt-2 ml-auto" />
          </div>
        </div>
      </div>
    </div>
  );
}
