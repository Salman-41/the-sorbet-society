"use client";

import KineticHeader from "@/components/KineticHeader";

export default function Collection() {
  return (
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
  );
}
