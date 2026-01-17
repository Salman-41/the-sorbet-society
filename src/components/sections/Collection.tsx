/**
 * @fileoverview Collection Section — Signature Flavors Showcase
 *
 * The "Signature Flavors" section displaying the Society's curated selection.
 * Features a high-density header with telemetry, a scanning bar animation,
 * and an editorial grid of flavor cards.
 */
import EditorialCard from "@/components/EditorialCard";
import KineticHeader from "@/components/KineticHeader";

/**
 * Collection — The signature flavors showcase section.
 *
 * Displays three flagship flavors (Watermelon Wakeup, Mango Sunrise,
 * Arctic Mint) with technical batch registry scanning effects.
 */
export default function Collection() {
  return (
    <section id="collection" className="section relative z-30 overflow-hidden bg-deep-sea py-32 md:py-48">
      {/* Editorial Atmosphere & Technical Overlays */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-coral/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[800px] h-[400px] bg-teal-light/5 blur-[150px] rounded-full pointer-events-none -translate-y-1/2" />

      {/* Laboratory Blueprint Background Graphics */}
      <div className="absolute top-[5%] -left-20 w-[35vw] h-[50vh] opacity-10 pointer-events-none select-none mix-blend-screen -rotate-6 scale-125">
        <img src="/images/labs/blueprint-strawberry.png" alt="Lab Blueprint" className="w-full h-full object-contain" />
      </div>
      <div className="absolute bottom-[10%] -right-20 w-[45vw] h-[65vh] opacity-[0.05] pointer-events-none select-none mix-blend-screen rotate-12 scale-150">
        <img src="/images/labs/blueprint-strawberry.png" alt="Lab Anatomy" className="w-full h-full object-contain" />
      </div>

      {/* Kinetic Watermark Background */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none overflow-hidden">
        <span className="text-[35vw] font-display italic whitespace-nowrap leading-none transition-transform duration-1000 rotate-[-5deg]">
          The Collection // Archive
        </span>
      </div>

      <div className="max-w-[1800px] mx-auto px-6 relative z-10">
        {/* Header Block inspired by Philosophy section */}
        <div className="text-center mb-48 relative pt-20">
          <span className="absolute -top-12 left-1/2 -translate-x-1/2 text-[20rem] font-display italic opacity-[0.02] pointer-events-none select-none whitespace-nowrap">
            Signature // Collection
          </span>
          <div className="flex items-center justify-center gap-4 text-accent mb-8 reveal-on-scroll">
            <div className="w-12 h-px bg-accent/40" />
            <span className="label text-accent font-bold tracking-[0.5em]">SY / BATCH . ARCHIVE</span>
            <div className="w-12 h-px bg-accent/40" />
          </div>
          <h2 className="display-section mb-16 text-white text-8xl md:text-9xl leading-none">The <span className="text-accent italic font-display">Signature</span> Flavors</h2>
          
          <div className="max-w-4xl mx-auto flex flex-col items-center gap-12">
            <p className="text-2xl md:text-4xl opacity-90 leading-relaxed font-light reveal-on-scroll stagger-1">
              A curated selection of the season&apos;s <span className="text-white font-medium">most explosive botanical profiles.</span> Each flavor is a masterclass in molecular balance and raw sensory impact.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12 pt-12 border-t border-white/5 w-full reveal-on-scroll stagger-2">
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-mono tracking-[0.5em] text-accent/60 uppercase">Catalog Index</span>
                <span className="text-2xl font-display italic text-text-hero">S.S-2026.V2</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-mono tracking-[0.5em] text-accent/60 uppercase">Global Availability</span>
                <span className="text-2xl font-display italic text-text-hero">98.4%</span>
              </div>
              <div className="hidden md:flex flex-col gap-2">
                <span className="text-[10px] font-mono tracking-[0.5em] text-accent/60 uppercase">Batch Integrity</span>
                <div className="flex items-center justify-center gap-3">
                  <span className="text-2xl font-display italic text-text-hero">CALIBRATED</span>
                  <div className="w-2 h-2 rounded-full bg-mint animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* High-Density Batch Registry Scanning Bar */}
        <div className="relative h-24 mb-32 border-y border-white/5 flex items-center overflow-hidden reveal-on-scroll stagger-3">
          {/* Scanning Line Animation */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/5 to-transparent w-1/3 animate-shimmer" />
          
          <div className="flex items-center gap-12 whitespace-nowrap px-4 font-mono text-[9px] tracking-[0.3em] uppercase opacity-40">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="flex items-center gap-12">
                <span className="text-accent italic font-bold">Registry: SEQ.{(1024 + i).toString(16)}</span>
                <span>//</span>
                <span>Archive: SS.{(2026 + i)}</span>
                <span>//</span>
                <span>Origin: BOTANICAL.SCAN</span>
                <div className="w-1 h-1 rounded-full bg-accent" />
              </div>
            ))}
          </div>
          
          {/* Overlay Markers */}
          <div className="absolute top-1/2 left-10 -translate-y-1/2 flex items-center gap-4">
            <div className="w-2 h-2 rounded-full border border-accent animate-ping" />
            <span className="text-[10px] font-mono text-accent">SCANNING_IN_PROGRESS</span>
          </div>
          <div className="absolute top-1/2 right-10 -translate-y-1/2 flex items-center gap-4">
            <span className="text-[10px] font-mono text-white/20">SYSTEM_READY // 0xAF32</span>
            <div className="w-20 h-[1px] bg-white/10" />
          </div>
        </div>

        {/* Dynamic Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16 items-start">
          {/* Watermelon Wakeup */}
          <div className="reveal-on-scroll">
            <EditorialCard 
              number="01"
              moduleCode="Collection: 001"
              title="Watermelon Wakeup"
              description="Sun-ripened watermelon essence, crisp mountain ice, and a refreshing whisper of garden-fresh mint. A high-clarity profile designed for immediate sensory impact."
              accentColor="#e76f51" /* Coral */
              image="/images/flavors/watermelon.png"
              delay={0}
              className="!max-w-none"
            />
          </div>

          {/* Mango Sunrise - Elevated */}
          <div className="lg:translate-y-24 reveal-on-scroll stagger-1">
            <EditorialCard 
              number="02"
              moduleCode="Collection: 002"
              title="Mango Sunrise"
              description="Alphonso mangoes from the tropics, blended with passion fruit and a clean citrus zest finish. A rich, heavy-density texture with a vibrant, acidic backbone."
              accentColor="#e9c46a" /* Mango */
              image="/images/flavors/mango.png"
              delay={100}
              className="!max-w-none"
            />
          </div>

          {/* Arctic Mint */}
          <div className="reveal-on-scroll stagger-2">
            <EditorialCard 
              number="03"
              moduleCode="Collection: 003"
              title="Arctic Mint"
              description="Cool peppermint infused with cucumber essence and a touch of lime. A precision-engineered palate cleanser that resets the senses for the next experience."
              accentColor="#94d2bd" /* Teal Light */
              image="/images/flavors/mint.png"
              delay={200}
              className="!max-w-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
