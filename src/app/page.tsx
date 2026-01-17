/**
 * @fileoverview The Sorbet Society — Main Homepage
 * 
 * This is the entry point for the single-page luxury sorbet experience.
 * It orchestrates the preloader, hero sequence, and all content sections.
 * 
 * @author Salman Yousufzai <salman.yz@outlook.com>
 * @version 1.0.0
 */
"use client";

import { useEffect, useState } from "react";

// Core Experience Components
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import FrameSequence from "@/components/FrameSequence";
import Marquee from "@/components/Marquee";
import HeroOverlay from "@/components/HeroOverlay";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Preloader from "@/components/Preloader";

// Content Sections
import Philosophy from "@/components/sections/Philosophy";
import Collection from "@/components/sections/Collection";
import JoinSociety from "@/components/sections/JoinSociety";
import Footer from "@/components/sections/Footer";

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);
  const [preloaderComplete, setPreloaderComplete] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    // Global Scroll Reveal Observer
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -100px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll(".reveal-on-scroll");
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [preloaderComplete]); 

  if (!isMounted) return <div className="bg-deep-sea min-h-screen" />;

  return (
    <>
      {!preloaderComplete && (
        <Preloader onComplete={() => setPreloaderComplete(true)} />
      )}
      
      <div className={`${preloaderComplete ? "opacity-100" : "opacity-0 pointer-events-none"} transition-opacity duration-1000 ease-in-out`}>
        <SmoothScrollProvider>
          <Navbar />
          <CustomCursor />
          <main className="relative">
            {/* ═══════════════════════════════════════════════════════════════════
                HERO SEQUENCE
            ═══════════════════════════════════════════════════════════════════ */}
            <section id="hero" className="relative">
              <FrameSequence
                frameCount={100}
                framePath="/sequence/frame-"
                uniqueId="hero-watermelon"
                exitType="fade" 
              />
              <HeroOverlay />
            </section>

            {/* ═══════════════════════════════════════════════════════════════════
                MARQUEE — Statement
            ═══════════════════════════════════════════════════════════════════ */}
            <section className="relative z-20 py-12 overflow-hidden border-y border-white/10">
              <Marquee 
                text="PURE FLAVOR • EXPLOSIVE TASTE • ARTISANAL CRAFT • FROZEN PERFECTION"
                speed={50}
                direction="left"
                className="text-4xl md:text-7xl font-display italic text-coral/20"
              />
            </section>

            {/* Philosophy Section */}
            <Philosophy />

            {/* ═══════════════════════════════════════════════════════════════════
                MARQUEE — Flavors Showcase
            ═══════════════════════════════════════════════════════════════════ */}
            <section className="relative z-20 py-8 overflow-hidden">
              <Marquee 
                text="WATERMELON WAKEUP • MANGO SUNRISE • ARCTIC MINT"
                speed={60}
                direction="right"
                className="text-2xl md:text-4xl font-display italic text-mango/30"
              />
            </section>

            {/* Collection Section */}
            <Collection />

            {/* Join Society Section */}
            <JoinSociety />

            {/* Footer */}
            <Footer />
          </main>
        </SmoothScrollProvider>
      </div>
    </>
  );
}
