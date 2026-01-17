# The Sorbet Society

> **Molecular Purity. Artisanal Indulgence. Frozen Perfection.**

The Sorbet Society is a high-fidelity, cinematic web experience designed to showcase the "Scientific Art" of premium frozen desserts. Created as a "just for fun" exploration of liquid-smooth motion, scrollytelling, and editorial web design.

![The Sorbet Society Hero Sequence](public/sequence/frame-001.jpg)

## The Experience

This project focuses on **sensory web design**—making the user feel the "chill" and the "flavor" through performance-driven animations.

- **Cinematic Sequence Preloader**: A high-impact 60fps image sequence intro that transitions seamlessly into the experience.
- **Scrollytelling Hero**: A 100-frame "Watermelon Explosion" sequence synchronized with your scroll wheel.
- **Editorial Navigation**: A museum-grade, split-screen menu featuring dynamic image reveals and archival metadata.
- **Precision Typography**: A pairing of the luxury serif *Bodoni Moda* and the geometric sans *Sora*.
- **Archival Aesthetics**: A design system built on "Scientific Archiving"—featuring technical watermarks, lab blueprints, and telemetry readouts.
- **Adaptive Precision**: Completely responsive logic for mobile, including touch-optimized interaction states and typography.

## Technical Anatomy

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animation Engine**: [GSAP (GreenSock)](https://greensock.com/gsap/) with ScrollTrigger for sequence scrubbing.
- **Smooth Scroll**: [Lenis](https://github.com/darkroomengineering/lenis) for that buttery liquid feel.
- **Type Manipulation**: [SplitType](https://github.com/lukePeavey/SplitType) for kinetic character reveals.

## Scientific Breakdown

### Frame Sequencing
The core visual engine uses a custom `<FrameSequence />` component that renders extracted video frames to an HTML5 Canvas, ensuring 60fps scrubbing even with high-resolution assets.

### Custom Cursor System
A dual-layer GSAP-driven cursor:
- **Inner Precision Dot**: Instant tracking for input accuracy.
- **Outer Follower Ring**: Eased motion with dynamic `data-cursor-label` support for contextual interaction.

---

## Getting Started

**Inventory Requirements:**
- Node.js 18+
- pnpm / npm / yarn

**Protocol:**
1. Clone the archive:
   ```bash
   git clone https://github.com/your-username/the-sorbet-society.git
   ```
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Initialize the lab:
   ```bash
   pnpm dev
   ```

## License
This project is an experimental archive. "Just for fun."

---
