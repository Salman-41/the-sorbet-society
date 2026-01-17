/**
 * @fileoverview JoinSociety Section — Membership Portal
 *
 * The "Become a Member" section with a two-column layout featuring benefits
 * on the left and a terminal-style membership card with CTA on the right.
 * Includes atmospheric effects and archival watermarks.
 */
"use client";

/**
 * JoinSociety — The membership conversion section.
 *
 * Displays exclusive member benefits and a premium CTA terminal card
 * with the Society's membership identity graphic.
 */
export default function JoinSociety() {
  return (
    <section id="join" className="section relative z-40 bg-deep-sea overflow-hidden py-32 md:py-64">
      {/* Cinematic Background Atmosphere & Technical Underlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/[0.02] to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-coral/5 blur-[200px] rounded-full pointer-events-none animate-pulse" />
      
      {/* Laboratory Blueprint Background Background */}
      <div className="absolute top-[20%] -right-40 w-[50vw] h-[70vh] opacity-[0.05] pointer-events-none select-none mix-blend-screen scale-150 rotate-[15deg]">
        <img src="/images/labs/blueprint-strawberry.png" alt="Lab Blueprint" className="w-full h-full object-contain" />
      </div>
      <div className="absolute bottom-[0%] -left-40 w-[40vw] h-[60vh] opacity-[0.03] pointer-events-none select-none mix-blend-screen -rotate-[22deg] scale-125">
        <img src="/images/labs/blueprint-strawberry.png" alt="Lab Anatomy" className="w-full h-full object-contain" />
      </div>

      {/* Kinetic Watermark Background */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none select-none overflow-hidden">
        <span className="text-[40vw] font-display italic whitespace-nowrap leading-none rotate-3">
          Access // Archive
        </span>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 relative z-10">
        {/* Header Block inspired by Philosophy section */}
        <div className="text-center mb-32 relative">
          <div className="flex items-center justify-center gap-4 text-accent mb-8 reveal-on-scroll">
            <div className="w-12 h-px bg-accent/40" />
            <span className="label text-accent font-bold tracking-[0.5em]">SY / MEMBERSHIP . PORTAL</span>
            <div className="w-12 h-px bg-accent/40" />
          </div>
          <h2 className="display-section mb-16 text-white text-8xl md:text-9xl leading-none">Become a <span className="text-accent italic font-display">Member</span></h2>
        </div>

        {/* High-Density Two-Column Layout */}
        <div className="grid lg:grid-cols-[1fr_1fr] gap-20 xl:gap-32 items-center">
          
          {/* Left: Manifesto & Benefits */}
          <div className="flex flex-col gap-12 text-left relative">
            <div className="absolute top-0 -left-8 w-px h-full bg-gradient-to-b from-accent/40 via-accent/10 to-transparent" />
            
            <p className="text-3xl md:text-4xl font-display italic text-accent leading-tight reveal-on-scroll">
              The privilege <br /> of precision.
            </p>
            
            <div className="flex flex-col gap-8 reveal-on-scroll stagger-1">
              <p className="text-xl md:text-2xl opacity-90 leading-relaxed font-light">
                Unlock <span className="text-white font-medium">exclusive experimental flavors</span> and priority access to our limited-batch collection runs before they enter the public archive.
              </p>
              
              <div className="space-y-6 pt-8 border-t border-white/5">
                {[
                  { id: "01", label: "Flavor Prototyping Access", detail: "Early beta-testing of seasonal profiles" },
                  { id: "02", label: "Priority Cryo-Shipping", detail: "Locked delivery slots for batch releases" },
                  { id: "03", label: "Archival Registry Pass", detail: "Private access to the SY-Labs molecular database" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 group">
                    <span className="text-accent font-mono text-xs mt-1">{item.id}</span>
                    <div className="flex flex-col gap-1">
                      <span className="text-lg font-medium text-text-hero group-hover:text-accent transition-colors duration-300">{item.label}</span>
                      <span className="text-sm opacity-50 tracking-wide font-light">{item.detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: The Membership Terminal */}
          <div className="relative group reveal-on-scroll stagger-2">
            {/* Archival Terminal Card */}
            <div className="relative rounded-3xl bg-white/[0.03] backdrop-blur-2xl border border-white/10 p-12 overflow-hidden hover:border-accent/40 transition-all duration-700 shadow-2xl">
              <div className="absolute -top-20 -right-20 w-80 h-80 bg-accent/10 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              
              {/* Membership Identity Image */}
              <div className="relative h-64 mb-12 rounded-2xl overflow-hidden shadow-2xl border border-white/5 group-hover:scale-[1.02] transition-transform duration-1000">
                <img src="/images/membership/card.png" alt="Membership Card" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-sea/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <span className="text-[10px] font-mono tracking-widest text-accent uppercase">Security Status: CLEAR</span>
                </div>
              </div>

              {/* Terminal Inputs / CTA Area */}
              <div className="space-y-8 text-center">
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-mono text-accent/40 tracking-[0.4em] uppercase">Membership Registration</span>
                  <div className="h-px w-full bg-white/5" />
                </div>
                
                <p className="text-sm text-text-muted font-light leading-relaxed px-4">
                  Register your botanical lineage to access the restricted archives of The Sorbet Society.
                </p>

                <button 
                  className="cta-button w-full flex items-center justify-center gap-4 group/btn"
                  data-cursor-label="Join"
                >
                  <span>Initialize Access</span>
                  <div className="w-5 h-5 relative flex items-center justify-center">
                    <div className="absolute inset-0 bg-deep-sea rounded-full scale-0 group-hover/btn:scale-100 transition-transform duration-500" />
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="relative z-10 transition-transform duration-500 group-hover/btn:translate-x-1"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </button>

                {/* Micro Telemetry Footer */}
                <div className="flex justify-between items-center pt-8 border-t border-white/5 opacity-30">
                  <span className="text-[8px] font-mono tracking-widest uppercase">Protocol: SYL-MEM-99</span>
                  <div className="flex gap-1">
                    <div className="w-1 h-1 bg-accent rounded-full" />
                    <div className="w-1 h-1 bg-accent rounded-full opacity-50" />
                    <div className="w-1 h-1 bg-accent rounded-full opacity-20" />
                  </div>
                  <span className="text-[8px] font-mono tracking-widest uppercase">TS: {new Date().getTime().toString().slice(-8)}</span>
                </div>
              </div>
            </div>

            {/* Perspective Elements */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border border-white/5 rounded-3xl -z-10 group-hover:-bottom-8 group-hover:-right-8 transition-all duration-700" />
          </div>
        </div>
      </div>
    </section>
  );
}
