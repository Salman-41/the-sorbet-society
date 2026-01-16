"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

/**
 * MangoOverlay — Second Sequence Editorial Treatment
 * 
 * Features:
 * - Asymmetric right-aligned layout (contrasting with hero's left)
 * - Split-text animations synced to scroll progress
 * - Narrative storytelling through scroll
 */
export default function MangoOverlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const revealTextRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const title = titleRef.current;

    if (!container || !title) return;

    const splitTitle = new SplitType(title, {
      types: "words,chars",
      tagName: "span",
    });

    const ctx = gsap.context(() => {
      // Master timeline controlled by scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "#mango-sequence",
          start: "top top",
          end: "+=200%", // Two-thirds through the sequence
          scrub: 1,
        },
      });

      // Label fades in first
      tl.fromTo(
        labelRef.current,
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, duration: 0.3 },
        0
      );

      // Characters reveal with stagger
      tl.fromTo(
        splitTitle.chars,
        { 
          opacity: 0, 
          y: 80,
          rotateY: 90,
        },
        {
          opacity: 1,
          y: 0,
          rotateY: 0,
          duration: 0.5,
          stagger: 0.02,
        },
        0.1
      );

      // Line grows
      tl.fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.4 },
        0.3
      );

      // Subtitle fades
      tl.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.3 },
        0.4
      );

      // Reveal text appears at climax
      tl.fromTo(
        revealTextRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.3 },
        0.6
      );

      // Exit animation - everything fades
      tl.to(
        container,
        {
          opacity: 0,
          y: -80,
          scale: 0.95,
          filter: "blur(8px)",
          duration: 0.4,
        },
        0.8
      );
    }, container);

    return () => {
      ctx.revert();
      splitTitle.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-20 pointer-events-none flex items-center justify-end"
      style={{ 
        padding: "clamp(2rem, 5vw, 6rem)",
        opacity: 0,
      }}
    >
      <div 
        className="max-w-[50vw] flex flex-col gap-3 text-right"
        style={{ perspective: "1200px" }}
      >
        {/* Label */}
        <span
          ref={labelRef}
          className="label"
          style={{ opacity: 0 }}
        >
          Chapter Two
        </span>

        {/* Main Title */}
        <h2
          ref={titleRef}
          className="display-section text-mango"
          style={{ 
            fontSize: "clamp(3rem, 10vw, 10rem)",
            transformStyle: "preserve-3d",
          }}
        >
          Tropical<br />Paradise
        </h2>

        {/* Gold Line */}
        <div
          ref={lineRef}
          className="h-[2px] ml-auto my-3"
          style={{
            width: "150px",
            background: "linear-gradient(90deg, transparent, var(--color-mango-bright), var(--color-mango))",
            transformOrigin: "right center",
          }}
        />

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="body-large ml-auto"
          style={{ 
            opacity: 0,
            maxWidth: "35ch",
            textAlign: "right",
          }}
        >
          From the heart of the tropics comes
          a burst of golden sunshine.
        </p>

        {/* Climax Reveal Text */}
        <p
          ref={revealTextRef}
          className="mt-6 font-medium"
          style={{ 
            opacity: 0,
            color: "var(--color-mango-bright)",
            fontSize: "clamp(1rem, 2vw, 1.5rem)",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
          }}
        >
          Mango Sunrise
        </p>
      </div>
    </div>
  );
}
