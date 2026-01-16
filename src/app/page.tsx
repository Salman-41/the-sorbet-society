"use client";

import { useEffect, useState } from "react";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import FrameSequence from "@/components/FrameSequence";
import HeroOverlay from "@/components/HeroOverlay";
import MangoOverlay from "@/components/MangoOverlay";

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return <div className="bg-deep-sea min-h-screen" />;

  return (
    <SmoothScrollProvider>
      <main className="relative">
        {/* ... existing content ... */}
        {/* ═══════════════════════════════════════════════════════════════════
            HERO SECTION — Flavor Detonation
        ═══════════════════════════════════════════════════════════════════ */}
        <section id="hero" className="relative">
          <FrameSequence
            frameCount={100}
            framePath="/sequence/frame-"
            uniqueId="hero-watermelon"
            exitType="fade" // Cleaner than blur for hero -> content
          />
          <HeroOverlay />
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            ABOUT SECTION — Post-Explosion Content
            Frosted glass cards with staggered entrance animations.
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="section relative z-20">
          <div className="section-intro mb-20">
            <span className="label block mb-4">Our Philosophy</span>
            <h2 className="display-section mb-8">
              Crafted with <span className="text-accent">Passion</span>
            </h2>
            <p className="body-large mx-auto">
              Every scoop is a symphony of the finest fruits, hand-selected at
              peak ripeness and transformed into frozen perfection. No
              shortcuts. No compromises. Just pure, explosive flavor.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="frost-card text-center">
              <div className="text-5xl mb-6">🍓</div>
              <h3 className="text-xl font-medium mb-3" style={{ color: "var(--color-text-hero)" }}>
                Pure Origin
              </h3>
              <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
                Sourced from local farms at their absolute seasonal peak.
              </p>
            </div>

            <div className="frost-card text-center">
              <div className="text-5xl mb-6">❄️</div>
              <h3 className="text-xl font-medium mb-3" style={{ color: "var(--color-text-hero)" }}>
                Arctic Chill
              </h3>
              <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
                Flash-frozen to preserve cellular integrity and flavor profile.
              </p>
            </div>

            <div className="frost-card text-center" style={{ borderBottom: "3px solid var(--color-coral)" }}>
              <div className="text-5xl mb-6">✨</div>
              <h3 className="text-xl font-medium mb-3" style={{ color: "var(--color-text-hero)" }}>
                Luxury Grade
              </h3>
              <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
                Crafted for those who demand the pinnacle of indulgence.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            TRANSITION — Visual Breathing Room
            Dramatic gradient fade before the mango sequence
        ═══════════════════════════════════════════════════════════════════ */}
        <section 
          className="relative z-20 h-[50vh] flex items-center justify-center"
          style={{
            background: "linear-gradient(180deg, var(--color-deep-sea) 0%, var(--color-teal-dark) 100%)",
          }}
        >
          <div className="flex flex-col items-center gap-4 opacity-30">
            <span className="label !text-[10px]">Scroll to Reveal</span>
            <div className="w-[1px] h-20 bg-gradient-to-b from-teal-mid to-transparent" />
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            MANGO SEQUENCE — Second Scrollytelling Experience
            120 frames of mango reveal with editorial overlay.
        ═══════════════════════════════════════════════════════════════════ */}
        <section id="mango-sequence" className="relative z-20">
          <FrameSequence
            frameCount={120}
            framePath="/sequence2/frame-"
            uniqueId="collection-mango"
            showLoading={false}
            exitType="none" // Keep it crisp for the flavors section
          />
          <MangoOverlay />
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            FLAVORS SECTION — The Collection
            Premium flavor cards with hover effects and accent colors.
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="section relative z-30">
          <div className="section-intro mb-16">
            <span className="label block mb-4">The Collection</span>
            <h2 className="display-section mb-8">
              Signature <span className="text-accent">Flavors</span>
            </h2>
          </div>

          <div className="flavor-grid">
            {/* Watermelon */}
            <div className="flavor-card coral">
              <span
                className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest uppercase rounded-full mb-6"
                style={{
                  background: "rgba(231, 111, 81, 0.15)",
                  color: "var(--color-coral)",
                }}
              >
                Signature
              </span>
              <h3
                className="text-3xl md:text-4xl font-medium mb-4"
                style={{
                  fontFamily: "var(--font-display)",
                  fontStyle: "italic",
                  color: "var(--color-text-hero)",
                }}
              >
                Watermelon Wakeup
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
            <div className="flavor-card mango">
              <span
                className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest uppercase rounded-full mb-6"
                style={{
                  background: "rgba(233, 196, 106, 0.15)",
                  color: "var(--color-mango)",
                }}
              >
                Bestseller
              </span>
              <h3
                className="text-3xl md:text-4xl font-medium mb-4"
                style={{
                  fontFamily: "var(--font-display)",
                  fontStyle: "italic",
                  color: "var(--color-text-hero)",
                }}
              >
                Mango Sunrise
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
            <div className="flavor-card mint">
              <span
                className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest uppercase rounded-full mb-6"
                style={{
                  background: "rgba(82, 183, 136, 0.15)",
                  color: "var(--color-mint)",
                }}
              >
                Limited Edition
              </span>
              <h3
                className="text-3xl md:text-4xl font-medium mb-4"
                style={{
                  fontFamily: "var(--font-display)",
                  fontStyle: "italic",
                  color: "var(--color-text-hero)",
                }}
              >
                Arctic Mint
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
            CTA SECTION
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="cta-section relative z-20">
          <div className="max-w-3xl mx-auto">
            <h2
              className="display-section mb-6"
              style={{ fontSize: "clamp(3rem, 8vw, 8rem)" }}
            >
              Join the <br />
              <span className="text-accent">Society</span>
            </h2>
            <p
              className="body-large mx-auto mb-12"
              style={{ textAlign: "center" }}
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
  );
}
