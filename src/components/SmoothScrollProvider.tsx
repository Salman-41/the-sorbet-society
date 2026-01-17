/**
 * @fileoverview SmoothScrollProvider — Lenis-Powered Smooth Scrolling
 *
 * Wraps the application with Lenis smooth scrolling and syncs it with
 * GSAP ScrollTrigger for seamless animation integration. Provides a
 * premium, buttery scroll feel.
 */
"use client";

import { useEffect, useRef, ReactNode } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Props for the SmoothScrollProvider component */
interface SmoothScrollProviderProps {
  /** Child components to wrap */
  children: ReactNode;
}

/**
 * SmoothScrollProvider — Enables Lenis smooth scrolling.
 *
 * Initializes Lenis with optimized easing and syncs with GSAP ticker
 * for smooth animation handoff.
 */
export default function SmoothScrollProvider({
  children,
}: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Cleanup
    return () => {
      lenis.destroy();
      gsap.ticker.remove((time) => {
        lenis.raf(time * 1000);
      });
    };
  }, []);

  return <>{children}</>;
}
