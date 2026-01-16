"use client";

import { useEffect, useState } from "react";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import FrameSequence from "@/components/FrameSequence";
import CTAOverlay from "@/components/CTAOverlay";

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return <div className="bg-deep-sea min-h-screen" />;

  return (
    <SmoothScrollProvider>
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
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            TRANSITION
        ═══════════════════════════════════════════════════════════════════ */}
        <section 
          className="relative z-20 h-screen flex items-center justify-center bg-deep-sea"
        >
          <div className="section-intro">
            <h2 className="display-section mb-8">
              Pure <span className="text-accent">Essence</span>
            </h2>
            <p className="body-large mx-auto">
              No distractions. No additive. Just the raw power of nature 
              captured in high-fidelity motion.
            </p>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            CTA SECTION — Cinematic Climax
            The mango sequence is now the backdrop for the final invitation.
        ═══════════════════════════════════════════════════════════════════ */}
        <section id="cta-scrollytelling" className="relative z-20">
          <FrameSequence
            frameCount={120}
            framePath="/sequence2/frame-"
            uniqueId="cta-mango"
            showLoading={false}
            exitType="fade"
          />
          <CTAOverlay triggerId="cta-scrollytelling" />
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            FOOTER
        ═══════════════════════════════════════════════════════════════════ */}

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
