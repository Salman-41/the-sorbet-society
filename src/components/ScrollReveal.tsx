/**
 * @fileoverview ScrollReveal Component — IntersectionObserver Wrapper
 *
 * A utility component that wraps children and applies a "revealed" class
 * when the element enters the viewport. Works with CSS animations defined
 * in globals.css.
 */
"use client";

import { useEffect, useRef, ReactNode } from "react";

/** Props for the ScrollReveal component */
interface ScrollRevealProps {
  /** Child elements to reveal */
  children: ReactNode;
  /** Additional CSS classes */
  className?: string;
  /** Delay in ms before adding the revealed class */
  delay?: number;
}

/**
 * ScrollReveal — Viewport-triggered reveal animation wrapper.
 *
 * Uses IntersectionObserver to detect when the element enters the
 * viewport and applies the "revealed" class for CSS animations.
 */
export default function ScrollReveal({ 
  children, 
  className = "", 
  delay = 0 
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add("revealed");
            }, delay);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={elementRef} className={`reveal-on-scroll ${className}`}>
      {children}
    </div>
  );
}
