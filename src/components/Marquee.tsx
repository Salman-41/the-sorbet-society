/**
 * @fileoverview Marquee Component — Infinite Scrolling Text Banner
 *
 * A continuously scrolling text component with CSS-based animation.
 * Uses IntersectionObserver to pause animation when off-screen for performance.
 */
"use client";

import { useEffect, useRef } from "react";

/** Props for the Marquee component */
interface MarqueeProps {
  /** Text content to scroll */
  text: string;
  /** Animation speed (higher = faster, default: 50) */
  speed?: number;
  /** Scroll direction */
  direction?: "left" | "right";
  /** Additional CSS classes for styling */
  className?: string;
}

export default function Marquee({ 
  text, 
  speed = 50, 
  direction = "left",
  className = "" 
}: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          container.classList.remove("animation-paused");
        } else {
          container.classList.add("animation-paused");
        }
      },
      { threshold: 0 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const totalItems = 10;

  return (
    <div 
      ref={containerRef}
      className={`marquee-container overflow-hidden whitespace-nowrap group ${className}`}
      style={{ 
        position: "relative",
        display: "flex",
        maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
      } as any}
    >
      <style>{`
        @keyframes marquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .marquee-track {
          display: flex;
          align-items: center;
          width: fit-content;
          animation: marquee ${speed}s linear infinite;
          transition: animation-play-state 0.6s cubic-bezier(0.19, 1, 0.22, 1);
          will-change: transform;
        }
        .group:hover .marquee-track {
          animation-play-state: paused;
        }
        .animation-paused .marquee-track {
          animation-play-state: paused;
        }
        .marquee-item {
          display: flex;
          align-items: center;
          padding: 0 4vw;
          letter-spacing: 0.05em;
          text-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        .marquee-separator {
          display: inline-block;
          width: clamp(6px, 1vw, 12px);
          height: clamp(6px, 1vw, 12px);
          border-radius: 50%;
          background: currentColor;
          margin-left: 4vw;
          opacity: 0.3;
          flex-shrink: 0;
          box-shadow: 0 0 15px currentColor;
        }
      `}</style>
      <div className="marquee-track">
        {Array.from({ length: totalItems }).map((_, i) => (
          <div key={i} className="marquee-item">
            <span>{text}</span>
            <span className="marquee-separator" />
          </div>
        ))}
      </div>
    </div>
  );
}
