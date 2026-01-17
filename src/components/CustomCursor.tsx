/**
 * @fileoverview Custom Cursor Component — GSAP-Driven Interactive Pointer
 *
 * Provides a museum-grade custom cursor experience with a precision inner dot
 * and a technical outer follower ring. Supports dynamic labels via the
 * `data-cursor-label` attribute on interactive elements.
 */
"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

/**
 * CustomCursor — A dual-layer GSAP cursor system.
 *
 * Features:
 * - Inner precision dot with instant tracking
 * - Outer ring with eased follow and scale-on-hover
 * - Dynamic labeling via `data-cursor-label` attribute
 * - MutationObserver for handling dynamic content
 */
export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const [activeLabel, setActiveLabel] = useState("");

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    
    if (!cursor || !follower) return;

    // Movement animation
    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      
      gsap.to(cursor, {
        x: clientX,
        y: clientY,
        duration: 0.1,
        ease: "power2.out"
      });

      gsap.to(follower, {
        x: clientX,
        y: clientY,
        duration: 0.4,
        ease: "power3.out"
      });
    };

    // Interaction states
    const onMouseEnter = (e: MouseEvent) => {
      const target = (e.currentTarget || e.target) as HTMLElement;
      
      // Check for custom data labels
      const label = target.getAttribute("data-cursor-label");
      if (label) setActiveLabel(label);

      gsap.to(follower, {
        scale: 2.2,
        backgroundColor: "rgba(231, 111, 81, 0.05)", // Soft Coral tint
        borderColor: "rgba(231, 111, 81, 0.4)",
        duration: 0.4,
        ease: "expo.out"
      });
      
      gsap.to(cursor, {
        scale: 0,
        opacity: 0,
        duration: 0.3
      });
    };

    const onMouseLeave = () => {
      setActiveLabel("");
      
      gsap.to(follower, {
        scale: 1,
        backgroundColor: "transparent",
        borderColor: "rgba(148, 210, 189, 0.3)",
        duration: 0.4,
        ease: "expo.out"
      });
      
      gsap.to(cursor, {
        scale: 1,
        opacity: 1,
        duration: 0.3
      });
    };

    window.addEventListener("mousemove", onMouseMove);
    
    // Select all interactive elements and observe for new ones
    const updateListeners = () => {
      const interactables = document.querySelectorAll('a, button, .group, [role="button"], .interactive');
      interactables.forEach(el => {
        el.addEventListener("mouseenter", onMouseEnter as EventListener);
        el.addEventListener("mouseleave", onMouseLeave as EventListener);
      });
    };

    updateListeners();

    // Re-bind on route changes or content updates (simplified)
    const observer = new MutationObserver(updateListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Inner Dot */}
      <div 
        ref={cursorRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-accent rounded-full z-[99999] pointer-events-none -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
      />
      
      {/* Outer Follower Ring */}
      <div 
        ref={followerRef}
        className="fixed top-0 left-0 w-10 h-10 border border-teal-light/30 rounded-full z-[99998] pointer-events-none -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-colors duration-300"
      >
        {/* Technical Crosshairs / Markers */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-1.5 bg-accent/20" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-1.5 bg-accent/20" />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-[1px] bg-accent/20" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-[1px] bg-accent/20" />

        {/* Dynamic Interaction Label */}
        {activeLabel && (
          <span className="text-[7px] font-mono tracking-[0.3em] text-accent uppercase whitespace-nowrap animate-in fade-in zoom-in duration-300">
            {activeLabel}
          </span>
        )}
      </div>
    </>
  );
}
