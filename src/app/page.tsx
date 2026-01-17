"use client";

import { useEffect, useState } from "react";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import FrameSequence from "@/components/FrameSequence";
import Marquee from "@/components/Marquee";
import ScrollProgress from "@/components/ScrollProgress";
import ScrollReveal from "@/components/ScrollReveal";
import HeroOverlay from "@/components/HeroOverlay";
import KineticHeader from "@/components/KineticHeader";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Preloader from "@/components/Preloader";
import EditorialCard from "@/components/EditorialCard";

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);
  const [preloaderComplete, setPreloaderComplete] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return <div className="bg-deep-sea min-h-screen" />;

  return (
    <>
      {!preloaderComplete && (
        <Preloader onComplete={() => setPreloaderComplete(true)} />
      )}
      
      <div className={`${preloaderComplete ? "opacity-100" : "opacity-0 pointer-events-none"} transition-opacity duration-1000 ease-in-out`}>
        <SmoothScrollProvider>
          <ScrollProgress />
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
                text="PURE FLAVOR • EXPLOSIVE TASTE • ARTISANAL CRAFT • FROZEN PERFECTION • PURE FLAVOR • EXPLOSIVE TASTE • ARTISANAL CRAFT • FROZEN PERFECTION • "
                speed={40}
                direction="left"
                className="text-4xl md:text-6xl font-display italic text-text-hero/30"
              />
            </section>

            {/* ═══════════════════════════════════════════════════════════════════
                ABOUT SECTION — Philosophy
            ═══════════════════════════════════════════════════════════════════ */}
            <section id="philosophy" className="section relative z-20">

              <KineticHeader 
                title="Crafted with Passion"
                subtitle="Our Philosophy"
                align="center"
              />

              <div className="max-w-3xl mx-auto mb-32 text-center relative px-6">
                <span className="absolute -top-12 left-1/2 -translate-x-1/2 text-[12rem] font-display italic opacity-[0.02] pointer-events-none select-none">
                  Society
                </span>
                <p className="text-xl md:text-2xl opacity-90 leading-relaxed font-light">
                  <span className="text-accent font-display italic mr-2">The symphony of nature.</span>
                  Every scoop is a collection of the finest fruits, hand-selected at
                  peak ripeness and transformed into frozen perfection. No
                  shortcuts. No compromises. Just pure, explosive flavor.
                </p>
              </div>

              {/* Asymmetric Editorial Grid */}
              <div className="relative max-w-7xl mx-auto px-[4vw]">
                <div className="flex flex-col md:flex-row gap-12 md:gap-0">
                  
                  {/* 01: Pure Origin */}
                  <div className="md:w-1/3 md:pt-20">
                    <EditorialCard 
                      number="01"
                      title="Pure Origin"
                      description="Sourced from local farms at their absolute seasonal peak. Each ingredient tells a story of terroir, tradition, and uncompromising quality standards."
                      accentColor="var(--color-coral)"
                      delay={100}
                    />
                  </div>

                  {/* 02: Arctic Precision */}
                  <div className="md:w-1/3 md:translate-y-40 md:flex md:justify-center">
                    <EditorialCard 
                      number="02"
                      title="Arctic Precision"
                      description="Flash-frozen to preserve cellular integrity and flavor profile. Our proprietary cryogenic process locks in peak freshness at the molecular level."
                      accentColor="var(--color-teal-light)"
                      delay={250}
                    />
                  </div>

                  {/* 03: Luxury Grade */}
                  <div className="md:w-1/3 md:translate-y-20 md:flex md:justify-end">
                    <EditorialCard 
                      number="03"
                      title="Luxury Grade"
                      description="Crafted for those who demand the pinnacle of indulgence. Every batch undergoes rigorous quality control to ensure an experience worthy of the finest palates."
                      accentColor="var(--color-accent)"
                      delay={400}
                    />
                  </div>

                </div>
              </div>
              
              {/* Visual Breathing Room for the shift */}
              <div className="h-[20vh] md:h-[40vh]" />
            </section>

            {/* ═══════════════════════════════════════════════════════════════════
                MARQUEE — Flavors Showcase
            ═══════════════════════════════════════════════════════════════════ */}
            <section className="relative z-20 py-8 overflow-hidden">
              <Marquee 
                text="WATERMELON WAKEUP • MANGO SUNRISE • ARCTIC MINT • WATERMELON WAKEUP • MANGO SUNRISE • ARCTIC MINT • "
                speed={30}
                direction="right"
                className="text-2xl md:text-3xl font-display italic text-mango/40"
              />
            </section>

            {/* ═══════════════════════════════════════════════════════════════════
                FLAVORS SECTION — The Collection
            ═══════════════════════════════════════════════════════════════════ */}
            <section id="collection" className="section relative z-30">
              <KineticHeader 
                title="Signature Flavors"
                subtitle="The Collection"
                align="left"
                className="!items-start"
              />

              <div className="flavor-grid">
                {/* Watermelon */}
                <div className="flavor-card coral group">
                  <div className="flex items-start justify-between mb-6">
                    <span
                      className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest uppercase rounded-full"
                      style={{
                        background: "rgba(231, 111, 81, 0.15)",
                        color: "var(--color-coral)",
                        border: "1px solid rgba(231, 111, 81, 0.3)"
                      }}
                    >
                      Signature
                    </span>
                    <div 
                      className="text-6xl font-display italic opacity-10 group-hover:opacity-20 transition-opacity duration-700"
                      style={{ 
                        color: "var(--color-coral)",
                        lineHeight: 0.8,
                        fontWeight: 300
                      }}
                    >
                      I
                    </div>
                  </div>
                  <h3
                    className="text-4xl md:text-5xl font-medium mb-4"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontStyle: "italic",
                      color: "var(--color-text-hero)",
                      lineHeight: 1.1
                    }}
                  >
                    Watermelon<br />Wakeup
                  </h3>
                  <p
                    className="text-base leading-relaxed"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    Sun-ripened watermelon essence, crisp mountain ice, and a
                    refreshing whisper of garden-fresh mint. The taste of summer,
                    frozen in time.
                  </p>
                </div>

                {/* Mango */}
                <div className="flavor-card mango group">
                  <div className="flex items-start justify-between mb-6">
                    <span
                      className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest uppercase rounded-full"
                      style={{
                        background: "rgba(233, 196, 106, 0.15)",
                        color: "var(--color-mango)",
                        border: "1px solid rgba(233, 196, 106, 0.3)"
                      }}
                    >
                      Bestseller
                    </span>
                    <div 
                      className="text-6xl font-display italic opacity-10 group-hover:opacity-20 transition-opacity duration-700"
                      style={{ 
                        color: "var(--color-mango)",
                        lineHeight: 0.8,
                        fontWeight: 300
                      }}
                    >
                      II
                    </div>
                  </div>
                  <h3
                    className="text-4xl md:text-5xl font-medium mb-4"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontStyle: "italic",
                      color: "var(--color-text-hero)",
                      lineHeight: 1.1
                    }}
                  >
                    Mango<br />Sunrise
                  </h3>
                  <p
                    className="text-base leading-relaxed"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    Alphonso mangoes from the tropics, blended with passion fruit
                    and a clean citrus zest finish. Pure tropical bliss.
                  </p>
                </div>

                {/* Mint */}
                <div className="flavor-card mint group">
                  <div className="flex items-start justify-between mb-6">
                    <span
                      className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest uppercase rounded-full"
                      style={{
                        background: "rgba(82, 183, 136, 0.15)",
                        color: "var(--color-mint)",
                        border: "1px solid rgba(82, 183, 136, 0.3)"
                      }}
                    >
                      Limited Edition
                    </span>
                    <div 
                      className="text-6xl font-display italic opacity-10 group-hover:opacity-20 transition-opacity duration-700"
                      style={{ 
                        color: "var(--color-mint)",
                        lineHeight: 0.8,
                        fontWeight: 300
                      }}
                    >
                      III
                    </div>
                  </div>
                  <h3
                    className="text-4xl md:text-5xl font-medium mb-4"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontStyle: "italic",
                      color: "var(--color-text-hero)",
                      lineHeight: 1.1
                    }}
                  >
                    Arctic<br />Mint
                  </h3>
                  <p
                    className="text-base leading-relaxed"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    Cool peppermint infused with cucumber essence and a touch of
                    lime. The ultimate palate cleanser.
                  </p>
                </div>
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════════════
                CTA SECTION — Final Impulse
            ═══════════════════════════════════════════════════════════════════ */}
            <section id="join" className="section relative z-40 bg-deep-sea">
              <div className="max-w-3xl mx-auto text-center">
                <h2
                  className="display-section mb-6"
                  style={{ fontSize: "clamp(3rem, 8vw, 8rem)" }}
                >
                  Join the <br />
                  <span className="text-accent">Society</span>
                </h2>
                <p
                  className="body-large mx-auto mb-12"
                >
                  Unlock exclusive flavors and priority delivery for our limited
                  collection runs. Be the first to taste perfection.
                </p>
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
            </section>

            {/* ═══════════════════════════════════════════════════════════════════
                FOOTER
            ═══════════════════════════════════════════════════════════════════ */}
            <footer className="footer">
              <div className="footer-inner">
                <div className="footer-logo">The Sorbet Society</div>
                <div className="footer-links">
                  <a href="#">Instagram</a>
                  <a href="#">Twitter</a>
                  <a href="#">Contact</a>
                </div>
                <div className="footer-copy">
                  © 2026 The Sorbet Society. All rights reserved.
                </div>
              </div>
            </footer>
          </main>
        </SmoothScrollProvider>
      </div>
    </>
  );
}
