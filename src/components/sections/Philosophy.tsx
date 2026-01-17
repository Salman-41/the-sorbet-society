/**
 * @fileoverview Philosophy Section — Brand Manifesto & Pillars
 *
 * The "Crafted with Passion" section that explains the Society's core values.
 * Features a high-density editorial layout with a manifesto, technical
 * telemetry sidebar, and three pillar cards (Pure Origin, Arctic Precision,
 * Luxury Grade).
 */
"use client";

import EditorialCard from "@/components/EditorialCard";

/**
 * Philosophy — The brand manifesto and core values section.
 *
 * Displays the Society's philosophy with atmospheric effects, technical
 * readouts, and three pillar modules in a museum-grade grid.
 */
export default function Philosophy() {
  return (
    <section id="philosophy" className="section relative z-20 pb-0 overflow-hidden min-h-screen">
      {/* Cinematic Background Atmosphere & Technical Underlay */}
      <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-coral/10 blur-[180px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] bg-mango/10 blur-[160px] rounded-full pointer-events-none animate-pulse" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-teal-light/5 blur-[200px] rounded-full pointer-events-none" />
      
      {/* Laboratory Blueprint Background Graphic */}
      <div className="absolute top-[10%] -right-20 w-[40vw] h-[60vh] opacity-10 pointer-events-none select-none mix-blend-screen scale-125 rotate-6">
        <img src="/images/labs/blueprint-strawberry.png" alt="Lab Blueprint" className="w-full h-full object-contain" />
      </div>
      <div className="absolute bottom-[20%] -left-20 w-[30vw] h-[40vh] opacity-[0.05] pointer-events-none select-none mix-blend-screen -rotate-12 scale-150">
        <img src="/images/labs/blueprint-strawberry.png" alt="Lab Anatomy" className="w-full h-full object-contain" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header Block with Typographic Watermark */}
        <div className="text-center mb-40 relative">
          <span className="absolute -top-24 left-1/2 -translate-x-1/2 text-[22rem] font-display italic opacity-[0.02] pointer-events-none select-none whitespace-nowrap">
            Passion // Laboratory
          </span>
          <div className="flex items-center justify-center gap-4 text-accent mb-8 reveal-on-scroll">
            <div className="w-12 h-px bg-accent/40" />
            <span className="label text-accent font-bold tracking-[0.5em]">SY / LABS . ARCHIVE</span>
            <div className="w-12 h-px bg-accent/40" />
          </div>
          <h2 className="display-section mb-16 text-white text-8xl md:text-9xl leading-none">Crafted with <span className="text-accent italic font-display">Passion</span></h2>
          
          {/* The Manifesto & System Configuration Grid */}
          <div className="grid lg:grid-cols-[1.4fr_0.6fr] gap-20 xl:gap-32 items-stretch text-left">
            
            {/* Primary Manifesto Block */}
            <div className="flex flex-col gap-16">
              <p className="text-5xl md:text-7xl xl:text-8xl font-display italic text-accent leading-[0.95] reveal-on-scroll">
                The symphony <br /> of nature.
              </p>
              
              <div className="flex flex-col gap-12 border-l-2 border-accent/20 pl-10 md:pl-16 relative">
                <div className="absolute top-0 left-0 w-2 h-2 bg-accent -translate-x-1/2 -translate-y-1/2 rounded-full" />
                <div className="absolute bottom-0 left-0 w-2 h-2 bg-accent -translate-x-1/2 translate-y-1/2 rounded-full" />
                
                <p className="text-2xl md:text-4xl opacity-90 leading-relaxed font-light reveal-on-scroll stagger-1 relative">
                  <span className="float-left text-9xl md:text-[11rem] font-display text-accent mr-6 -mt-6 leading-none select-none opacity-80">E</span>
                  very scoop is a collection of the <span className="text-white font-medium">finest fruits</span>, hand-selected at
                  peak ripeness and <span className="text-accent italic font-display">transformed into frozen perfection.</span>
                </p>
                <p className="text-2xl md:text-4xl opacity-90 leading-relaxed font-light reveal-on-scroll stagger-2">
                   No shortcuts. No compromises. <span className="text-white font-medium">Just pure, explosive flavor.</span> Our process is a meticulous dialogue between raw energy and clinical precision.
                </p>
              </div>
            </div>

            {/* Technical Command Sidebar */}
            <div className="flex flex-col gap-12 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-10 relative overflow-hidden group hover:border-accent/30 transition-all duration-700 reveal-on-scroll stagger-2">
              <div className="absolute top-0 right-0 w-40 h-40 bg-accent/10 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              
              {/* Sensor Status Readouts */}
              <div>
                <h4 className="text-xs font-mono tracking-[0.4em] text-accent uppercase mb-8 flex items-center gap-3">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                  </span>
                  System Telemetry
                </h4>
                
                <div className="space-y-8">
                  {[
                    { label: "Nitrogen Level", value: "99.98%", status: "OPTIMAL", width: "w-[99%]" },
                    { label: "Cryo Stability", value: "Locked", status: "SAFE", width: "w-[85%]" },
                    { label: "Flavor Index", value: "PH 3.4", status: "CRISP", width: "w-[92%]" }
                  ].map((item, i) => (
                    <div key={i} className="space-y-3">
                      <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest text-accent/60">
                        <span>{item.label}</span>
                        <span>{item.status}</span>
                      </div>
                      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                        <div className={`h-full bg-accent ${item.width} relative`}>
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                        </div>
                      </div>
                      <div className="text-xl font-display italic text-text-hero">{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Batch Log */}
              <div className="pt-10 border-t border-white/10">
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-mono text-accent/40 tracking-widest uppercase">Batch Registry</span>
                      <span className="text-sm font-medium text-text-hero">SY-LABS-2026.01</span>
                    </div>
                    <span className="text-[10px] font-mono text-white/20">TS: 172.93.02</span>
                  </div>
                  <div className="h-px w-full bg-white/5" />
                  <div className="flex flex-col gap-2 opacity-40 font-mono text-[9px] tracking-widest uppercase">
                    <div className="flex justify-between"><span>CELL INTEGRITY:</span> <span className="text-accent">PASS</span></div>
                    <div className="flex justify-between"><span>COLOR FIDELITY:</span> <span className="text-accent">98.4%</span></div>
                    <div className="flex justify-between"><span>CRYSTAL SIZE:</span> <span className="text-accent">&lt; 10μm</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Laboratory Branding Bar */}
          <div className="mt-24 pt-12 border-t border-white/5 flex items-center justify-between reveal-on-scroll stagger-3">
            <div className="flex items-center gap-12">
              <img src="/images/branding/logo.svg" alt="Lab Seal" className="w-12 h-12 opacity-60 object-contain" />
              <div className="flex flex-col items-start gap-1">
                <span className="text-[10px] font-mono tracking-[0.5em] text-accent uppercase">Laboratory Specifications . Archive v12.0</span>
                <span className="text-[8px] font-mono text-white/20 uppercase tracking-[0.2em]">Validated // The Sorbet Society Laboratory</span>
              </div>
            </div>
            <div className="hidden lg:flex gap-12 items-center">
               <span className="text-[10px] font-mono text-accent/30 tracking-widest uppercase italic">01 // SOURCE</span>
               <span className="text-[10px] font-mono text-accent/60 tracking-widest uppercase italic">02 // PRECISION</span>
               <span className="text-[10px] font-mono text-accent/30 tracking-widest uppercase italic">03 // INDULGE</span>
            </div>
          </div>
        </div>

        {/* Laboratory Module Grid - Museum Grade Presentation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24 items-start pb-48 relative">
           {/* Vertical Lineage Detail */}
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-24 border border-accent/20 rounded-full flex items-center justify-center opacity-40 -translate-y-1/2">
              <div className="w-12 h-px bg-accent/40" />
           </div>

          <EditorialCard 
            number="01"
            moduleCode="Module: 001"
            title="Pure Origin"
            description="Sourced from local farms at their absolute seasonal peak. Each ingredient tells a story of terroir, tradition, and uncompromising quality standards."
            accentColor="#e76f51" /* Coral */
            image="/images/labs/pure-origin.png"
            className="md:scale-110"
            delay={100}
          />
          <div className="md:translate-y-32">
            <EditorialCard 
              number="02"
              moduleCode="Module: 002"
              title="Arctic Precision"
              description="Flash-frozen to preserve cellular integrity and flavor profile. Our proprietary cryogenic process locks in peak freshness at the molecular level."
              accentColor="#94d2bd" /* Teal Light */
              image="/images/labs/arctic-precision.png"
              className="md:scale-110"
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
            className="md:scale-110"
            delay={500}
          />
        </div>
      </div>
      
      {/* Visual Breathing Room */}
      <div className="h-[20vh] md:h-[40vh]" />
    </section>
  );
}
