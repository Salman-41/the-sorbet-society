"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

interface CTAOverlayProps {
  triggerId: string;
}

export default function CTAOverlay({ triggerId }: CTAOverlayProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const splitHeadline = new SplitType(headlineRef.current!, {
      types: "chars,words",
      tagName: "span",
    });

    const ctx = gsap.context(() => {
      // Set initial visibility
      gsap.set(container, { visibility: "hidden" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: `#${triggerId}`,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
          onEnter: () => gsap.set(container, { visibility: "visible" }),
          onLeave: () => gsap.set(container, { visibility: "hidden" }),
          onEnterBack: () => gsap.set(container, { visibility: "visible" }),
          onLeaveBack: () => gsap.set(container, { visibility: "hidden" }),
        },
      });

      // SECTION 1: Fade In (0% -> 20% scroll)
      tl.fromTo(
        contentRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 0.2 },
        0
      );

      // SECTION 2: Kinetic Reveal (10% -> 60% scroll)
      tl.fromTo(
        splitHeadline.chars,
        { 
          opacity: 0, 
          scale: 0.5,
          y: 40,
          rotateX: 90,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          rotateX: 0,
          stagger: {
            each: 0.02,
            from: "center",
          },
          ease: "back.out(1.5)",
          duration: 0.4,
        },
        0.1
      );

      // SECTION 3: Fade Out (80% -> 100% scroll)
      tl.to(
        contentRef.current,
        {
          opacity: 0,
          y: -60,
          filter: "blur(10px)",
          duration: 0.2,
        },
        0.8
      );

    }, container);

    return () => {
      ctx.revert();
      splitHeadline.revert();
    };
  }, [triggerId]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-30 pointer-events-none flex items-center justify-center p-[5vw]"
    >
      <div 
        ref={contentRef}
        className="max-w-4xl w-full flex flex-col items-center text-center opacity-0"
      >
        <h2
          ref={headlineRef}
          className="display-section !text-mango !italic !font-black mb-8 leading-[0.8]"
          style={{ fontSize: "clamp(4rem, 12vw, 15rem)" }}
        >
          Join the <br /> Society
        </h2>
        
        <p
          className="body-large mx-auto mb-12 !text-text-hero !max-w-[45ch] !text-center"
          style={{ opacity: 0.9, textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}
        >
          Unlock exclusive flavors and priority delivery for our limited 
          collection runs. Be the first to taste perfection.
        </p>

        <div className="pointer-events-auto">
          <button className="cta-button">
            <span>Indulge Now</span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
