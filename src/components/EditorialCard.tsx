"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import ScrollReveal from "./ScrollReveal";

interface EditorialCardProps {
  number: string;
  title: string;
  description: string;
  accentColor: string;
  delay?: number;
  align?: "left" | "right";
  className?: string;
}

export default function EditorialCard({
  number,
  title,
  description,
  accentColor,
  delay = 0,
  align = "left",
  className = ""
}: EditorialCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    // Subtle magnetic effect on card
    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { left, top, width, height } = card.getBoundingClientRect();
      const x = (clientX - (left + width / 2)) * 0.1;
      const y = (clientY - (top + height / 2)) * 0.1;

      gsap.to(card, {
        x,
        y,
        duration: 0.6,
        ease: "power2.out"
      });
    };

    const onMouseLeave = () => {
      gsap.to(card, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: "elastic.out(1, 0.3)"
      });
    };

    card.addEventListener("mousemove", onMouseMove);
    card.addEventListener("mouseleave", onMouseLeave);

    return () => {
      card.removeEventListener("mousemove", onMouseMove);
      card.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <ScrollReveal delay={delay}>
      <div 
        ref={cardRef}
        className={`relative group max-w-sm ${className}`}
      >
        {/* Technical Frame Markers */}
        <div className="absolute -top-3 -left-3 text-accent/30 text-[10px] font-light">+</div >
        <div className="absolute -bottom-3 -right-3 text-accent/30 text-[10px] font-light">+</div >
        
        {/* Content Container */}
        <div className="relative z-10 p-8 rounded-2xl bg-deep-sea/40 border border-white/5 backdrop-blur-sm overflow-hidden group-hover:border-accent/20 transition-colors duration-500">
          
          {/* Background Number (Kinetic) */}
          <div 
            ref={numberRef}
            className="absolute -right-4 -top-8 text-[12rem] font-display italic opacity-[0.03] group-hover:opacity-[0.07] group-hover:-translate-y-4 transition-all duration-1000 select-none pointer-events-none"
            style={{ color: accentColor }}
          >
            {number}
          </div>

          {/* Top Marker */}
          <div className="flex items-center gap-3 mb-8">
            <span className="text-[9px] font-mono text-accent uppercase tracking-[0.3em]">Module: 0{number}</span>
            <div className="h-px w-8 bg-accent/30" />
            <div className="w-1 h-1 rounded-full bg-accent animate-pulse" />
          </div>

          {/* Heading */}
          <h3 
            className="text-3xl md:text-4xl font-display italic text-text-hero mb-6 leading-tight group-hover:text-accent transition-colors duration-500"
          >
            {title}
          </h3>

          {/* Description */}
          <p className="text-sm leading-relaxed text-text-muted mb-8 relative z-20">
            {description}
          </p>

          {/* Bottom Marker */}
          <div className="flex items-center justify-between pt-6 border-t border-white/5">
            <span className="text-[10px] font-bold text-text-hero uppercase tracking-[0.2em]">{number} . SY / LABS</span>
            <div className="flex gap-1">
              <div className="w-1 h-1 bg-white/20 rounded-full" />
              <div className="w-1 h-1 bg-accent/40 rounded-full" />
              <div className="w-4 h-1 bg-accent rounded-full" />
            </div>
          </div>

          {/* Interactive Glow */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none bg-gradient-to-br from-accent via-transparent to-transparent" />
        </div>
      </div>
    </ScrollReveal>
  );
}
