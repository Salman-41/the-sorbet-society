import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import FrameSequence from "@/components/FrameSequence";
import OverlayText from "@/components/OverlayText";
import ContentReveal from "../components/ContentReveal";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <main className="relative">
        {/* ═══════════════════════════════════════════════════════════════════
            Hero Section — Flavor Detonation
            The canvas is pinned for 300vh while the sequence plays
        ═══════════════════════════════════════════════════════════════════ */}
        <section id="hero" className="relative">
          {/* Canvas Sequence */}
          <FrameSequence />

          {/* Overlay Text */}
          <OverlayText />
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            About Section — Post-Explosion Content
        ═══════════════════════════════════════════════════════════════════ */}
        <ContentReveal className="content-section relative z-20 min-h-screen border-t border-white/5">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-[family-name:var(--font-heading)] text-5xl md:text-7xl mb-12 leading-tight text-[--color-text-main]">
              Crafted with
              <span className="text-[--color-sorbet-pink] drop-shadow-[0_0_20px_rgba(188,71,73,0.3)]"> Passion</span>
            </h2>
            <p className="font-[family-name:var(--font-body)] text-xl md:text-2xl leading-relaxed text-[--color-text-muted] opacity-80 max-w-2xl mx-auto mb-20">
              Every scoop is a symphony of the finest fruits, hand-selected at peak ripeness and transformed into frozen perfection.
            </p>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-16">
              <div className="frosted-card rounded-2xl p-10">
                <div className="text-6xl mb-6 filter drop-shadow-lg">🍓</div>
                <h3 className="font-[family-name:var(--font-heading)] text-2xl mb-4 text-[--color-text-main]">
                  Pure Origin
                </h3>
                <p className="text-[--color-text-muted] text-base">
                  Sourced from local farms at their absolute seasonal peak.
                </p>
              </div>

              <div className="frosted-card rounded-2xl p-10">
                <div className="text-6xl mb-6 filter drop-shadow-lg">❄️</div>
                <h3 className="font-[family-name:var(--font-heading)] text-2xl mb-4 text-[--color-text-main]">
                  Arctic Chill
                </h3>
                <p className="text-[--color-text-muted] text-base">
                  Flash-frozen to preserve cellular integrity and flavor profile.
                </p>
              </div>

              <div className="frosted-card rounded-2xl p-10 border-b-4 border-b-[--color-sorbet-pink]">
                <div className="text-6xl mb-6 filter drop-shadow-lg">✨</div>
                <h3 className="font-[family-name:var(--font-heading)] text-2xl mb-4 text-[--color-text-main]">
                  Luxury Grade
                </h3>
                <p className="text-[--color-text-muted] text-base">
                  Crafted for those who demand the pinnacle of frozen indulgence.
                </p>
              </div>
            </div>
          </div>
        </ContentReveal>

        {/* ═══════════════════════════════════════════════════════════════════
            Flavors Section
        ═══════════════════════════════════════════════════════════════════ */}
        <ContentReveal className="content-section relative z-20 min-h-screen pt-32">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-[family-name:var(--font-heading)] text-5xl md:text-8xl text-center mb-24 text-[--color-text-main]">
              The <span className="text-[--color-sorbet-pink]">Collection</span>
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Flavor 1 */}
              <div className="frosted-card group overflow-hidden rounded-3xl p-12 transition-all duration-700">
                <div className="flex justify-between items-start mb-8">
                  <span className="inline-block px-5 py-2 text-xs tracking-widest uppercase bg-[--color-sorbet-pink]/20 text-[--color-sorbet-pink] rounded-full font-bold">
                    Signature
                  </span>
                  <div className="w-20 h-20 bg-[--color-sorbet-pink]/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                </div>
                <h3 className="font-[family-name:var(--font-heading)] text-3xl md:text-5xl mb-6 text-[--color-text-main]">
                  Watermelon Wakeup
                </h3>
                <p className="text-[--color-text-muted] text-lg leading-relaxed mb-8">
                  Sun-ripened watermelon essence, crisp mountain ice, and a refreshing whisper of garden-fresh mint.
                </p>
                <div className="h-1 w-0 bg-[--color-sorbet-pink] group-hover:w-full transition-all duration-700" />
              </div>

              {/* Flavor 2 */}
              <div className="frosted-card group overflow-hidden rounded-3xl p-12">
                <div className="flex justify-between items-start mb-8">
                  <span className="inline-block px-5 py-2 text-xs tracking-widest uppercase bg-[--color-yellow-green]/20 text-[--color-yellow-green] rounded-full font-bold">
                    Bestseller
                  </span>
                  <div className="w-20 h-20 bg-[--color-yellow-green]/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                </div>
                <h3 className="font-[family-name:var(--font-heading)] text-3xl md:text-5xl mb-6 text-[--color-text-main]">
                  Mango Sunrise
                </h3>
                <p className="text-[--color-text-muted] text-lg leading-relaxed mb-8">
                  Alphonso mangoes from the tropics, blended with passion fruit and a clean citrus zest finish.
                </p>
                <div className="h-1 w-0 bg-[--color-yellow-green] group-hover:w-full transition-all duration-700" />
              </div>
            </div>
          </div>
        </ContentReveal>

        {/* ═══════════════════════════════════════════════════════════════════
            CTA Section
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="content-section relative z-20 py-48 text-center bg-transparent">
          <div className="mx-auto max-w-4xl relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-[--color-sorbet-pink]/5 blur-[120px] rounded-full -z-10" />
            <h2 className="font-[family-name:var(--font-heading)] text-6xl md:text-9xl mb-12 text-[--color-text-main]">
              Join the <br />
              <span className="text-[--color-sorbet-pink] font-bold">Society</span>
            </h2>
            <p className="text-xl md:text-2xl text-[--color-text-muted] mb-16 max-w-xl mx-auto">
              Unlock exclusive flavors and priority delivery for our limited collection runs.
            </p>
            <button className="group relative overflow-hidden px-16 py-7 bg-[--color-sorbet-pink] text-[--color-white] font-[family-name:var(--font-body)] font-bold text-xl tracking-widest rounded-full transition-all duration-500 hover:scale-110 hover:shadow-[0_0_50px_rgba(239,71,111,0.4)]">
              <span className="relative z-10 uppercase">Indulge Now</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 cubic-bezier(0.19, 1, 0.22, 1)" />
            </button>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            Footer
        ═══════════════════════════════════════════════════════════════════ */}
        <footer className="relative z-20 border-t border-[--color-text-muted] py-12">
          <div className="mx-auto max-w-6xl px-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="font-[family-name:var(--font-heading)] text-2xl text-[--color-text-main]">
                The Sorbet Society
              </div>
              <div className="flex gap-8 text-sm text-[--color-text-accent]">
                <a href="#" className="hover:text-[--color-text-main] transition-colors">
                  Instagram
                </a>
                <a href="#" className="hover:text-[--color-text-main] transition-colors">
                  Twitter
                </a>
                <a href="#" className="hover:text-[--color-text-main] transition-colors">
                  Contact
                </a>
              </div>
              <div className="text-sm text-[--color-text-muted] opacity-40">
                © 2026 The Sorbet Society. All rights reserved.
              </div>
            </div>
          </div>
        </footer>
      </main>
    </SmoothScrollProvider>
  );
}
