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
                text="PURE FLAVOR • EXPLOSIVE TASTE • ARTISANAL CRAFT • FROZEN PERFECTION"
                speed={50}
                direction="left"
                className="text-4xl md:text-7xl font-display italic text-coral/20"
              />
            </section>

            {/* ═══════════════════════════════════════════════════════════════════
                ABOUT SECTION — Philosophy (Museum Gallery Redesign)
            ═══════════════════════════════════════════════════════════════════ */}
            <section id="philosophy" className="section relative z-20 pb-0 overflow-hidden">
              {/* Cinematic Background Atmosphere */}
              <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-coral/10 blur-[180px] rounded-full pointer-events-none animate-pulse" />
              <div className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] bg-mango/10 blur-[160px] rounded-full pointer-events-none animate-pulse" style={{ animationDelay: '2s' }} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-teal-light/5 blur-[200px] rounded-full pointer-events-none" />

              <div className="max-w-7xl mx-auto px-6 relative z-10">
                {/* Header Block */}
                <div className="text-center mb-32 relative">
                  <span className="absolute -top-16 left-1/2 -translate-x-1/2 text-[16rem] font-display italic opacity-[0.03] pointer-events-none select-none">
                    Passion
                  </span>
                  <div className="flex items-center justify-center gap-4 text-accent mb-6">
                    <div className="w-8 h-px bg-accent/30" />
                    <span className="label text-accent font-bold">OUR PHILOSOPHY</span>
                    <div className="w-8 h-px bg-accent/30" />
                  </div>
                  <h2 className="display-section mb-12">Crafted with Passion</h2>
                  
                  <div className="max-w-7xl mx-auto px-4">
                    <div className="inline-flex items-center gap-4 text-accent/60 mb-12 font-mono text-[10px] tracking-[0.3em] uppercase reveal-on-scroll">
                      <div className="w-8 h-px bg-accent/30" />
                      <span>The Society // Manifesto v2.6 // Lab Notes</span>
                    </div>

                    <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-16 xl:gap-24 items-start relative">
                      {/* Left Side: The Main Manifesto */}
                      <div className="flex flex-col gap-12">
                        <p className="text-4xl md:text-6xl xl:text-7xl font-display italic text-accent leading-[1.05] reveal-on-scroll">
                          The symphony <br className="hidden md:block" /> of nature.
                        </p>
                        
                        <div className="flex flex-col gap-10 border-l border-white/5 pl-8 md:pl-12">
                          <p className="text-xl md:text-2xl opacity-90 leading-relaxed font-light reveal-on-scroll stagger-1 relative">
                            <span className="float-left text-7xl md:text-8xl font-display text-accent mr-5 -mt-3 leading-none select-none">E</span>
                            very scoop is a collection of the <span className="text-white font-medium">finest fruits</span>, hand-selected at
                            peak ripeness and <span className="text-accent italic font-display">transformed into frozen perfection.</span>
                          </p>
                          <p className="text-xl md:text-2xl opacity-90 leading-relaxed font-light reveal-on-scroll stagger-2">
                             No shortcuts. No compromises. <span className="text-white font-medium">Just pure, explosive flavor.</span> Our process is a meticulous dialogue between the raw energy of the earth and the precision of the laboratory.
                          </p>
                        </div>
                      </div>

                      {/* Right Side: Laboratory Bio & DNA */}
                      <div className="flex flex-col gap-12 pt-4 relative">
                        {/* Kinetic Background Number */}
                        <div className="absolute top-0 right-0 text-[12rem] font-display italic opacity-[0.02] pointer-events-none select-none translate-x-1/4 -translate-y-1/4">
                          01
                        </div>

                        <div className="reveal-on-scroll stagger-2">
                          <h4 className="text-xs font-mono tracking-[0.4em] text-accent uppercase mb-6 flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                            Laboratory Ethos
                          </h4>
                          <p className="text-base text-text-muted leading-relaxed font-light mb-8">
                            We don't just freeze fruit; we preserve moments. Through cryogenic alchemy and molecular precision, we capture the exact vibration of a fruit at its peak. This is the Laboratory's promise: true fidelity to nature.
                          </p>
                          
                          {/* Technical DNA List */}
                          <div className="grid grid-cols-2 gap-x-8 gap-y-4 pt-8 border-t border-white/5">
                            <div className="flex flex-col gap-1">
                              <span className="text-[10px] font-mono text-accent/50 tracking-widest uppercase">Brix Level</span>
                              <span className="text-sm font-medium text-text-hero">24.5° // High Intensity</span>
                            </div>
                            <div className="flex flex-col gap-1">
                              <span className="text-[10px] font-mono text-accent/50 tracking-widest uppercase">PH Balance</span>
                              <span className="text-sm font-medium text-text-hero">3.2 // Crisp Acidic</span>
                            </div>
                            <div className="flex flex-col gap-1">
                              <span className="text-[10px] font-mono text-accent/50 tracking-widest uppercase">Micron Size</span>
                              <span className="text-sm font-medium text-text-hero">8μm // Ultra Silk</span>
                            </div>
                            <div className="flex flex-col gap-1">
                              <span className="text-[10px] font-mono text-accent/50 tracking-widest uppercase">Temp. Lock</span>
                              <span className="text-sm font-medium text-text-hero">-18.4°C // Stable</span>
                            </div>
                          </div>
                        </div>

                        {/* Technical Footer Accent */}
                        <div className="pt-8 flex items-center justify-between reveal-on-scroll stagger-3">
                          <span className="text-[10px] font-bold opacity-30 tracking-[0.3em] uppercase">
                            S.Society // Crafted In London
                          </span>
                          <div className="flex gap-1">
                            <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                            <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Laboratory Module Grid - Balanced 3-Column */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 items-start pb-40">
                  <EditorialCard 
                    number="01"
                    moduleCode="Module: 001"
                    title="Pure Origin"
                    description="Sourced from local farms at their absolute seasonal peak. Each ingredient tells a story of terroir, tradition, and uncompromising quality standards."
                    accentColor="#e76f51" /* Coral */
                    image="/images/labs/pure-origin.png"
                    delay={100}
                  />
                  <div className="md:translate-y-20">
                    <EditorialCard 
                      number="02"
                      moduleCode="Module: 002"
                      title="Arctic Precision"
                      description="Flash-frozen to preserve cellular integrity and flavor profile. Our proprietary cryogenic process locks in peak freshness at the molecular level."
                      accentColor="#94d2bd" /* Teal Light */
                      image="/images/labs/arctic-precision.png"
                      delay={300}
                    />
                  </div>
                  <EditorialCard 
                    number="03"
                    moduleCode="Module: 003"
                    title="Luxury Grade"
                    description="Crafted for those who demand the pinnacle of indulgence. Every batch undergoes rigorous quality control to ensure an experience worthy of the finest palates."
                    accentColor="#e9c46a" /* Mango */
                    image="/images/labs/luxury-grade.png"
                    delay={500}
                  />
                </div>
              </div>
              
              {/* Visual Breathing Room */}
              <div className="h-[20vh] md:h-[40vh]" />
            </section>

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
