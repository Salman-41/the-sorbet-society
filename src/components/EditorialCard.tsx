/**
 * @fileoverview EditorialCard Component — Museum-Grade Content Module
 *
 * A reusable card component for displaying archival content with technical
 * markers, image slots, and accent color theming. Used for both Philosophy
 * pillars and Collection flavor showcases.
 */
"use client";

import { useRef } from "react";
import ScrollReveal from "./ScrollReveal";

/** Props for the EditorialCard component */
interface EditorialCardProps {
  /** Display number (e.g., "01") */
  number: string;
  /** Technical module code (e.g., "Module: 001") */
  moduleCode: string;
  /** Card title */
  title: string;
  /** Card description text */
  description: string;
  /** Accent color for glows and highlights (hex format) */
  accentColor: string;
  /** Optional image path */
  image?: string;
  /** Animation delay in ms */
  delay?: number;
  /** Additional CSS classes */
  className?: string;
}

export default function EditorialCard({
  number,
  moduleCode,
  title,
  description,
  accentColor,
  image,
  delay = 0,
  className = ""
}: EditorialCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <ScrollReveal delay={delay}>
      <div 
        ref={cardRef}
        className={`relative group max-w-sm ${className}`}
        data-cursor-label="Explore"
      >
        {/* Editorial Frame Markers */}
        <div className="absolute -top-2 -left-2 text-accent/20 text-[8px] font-light tracking-tighter cursor-default select-none group-hover:text-accent/40 transition-colors duration-700">＋</div >
        <div className="absolute -bottom-2 -right-2 text-accent/20 text-[8px] font-light tracking-tighter cursor-default select-none group-hover:text-accent/40 transition-colors duration-700">＋</div >
        
        {/* Content Container */}
        <div className="relative z-10 rounded-2xl bg-deep-sea/60 border border-white/5 backdrop-blur-md overflow-hidden group-hover:border-accent/50 transition-all duration-700 shadow-2xl">
          
          {/* Image Slot */}
          {image && (
            <div className="relative h-56 overflow-hidden transition-all duration-1000">
              <img 
                src={image} 
                alt={title}
                className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
              />
              {/* Colorful Image Overlay */}
              <div 
                className="absolute inset-0 opacity-40 mix-blend-overlay group-hover:opacity-20 transition-opacity duration-700" 
                style={{ backgroundColor: accentColor }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-sea/90 via-transparent to-transparent" />
              <div className="absolute top-4 right-4 flex gap-1.5">
                <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: accentColor, boxShadow: `0 0 10px ${accentColor}` }} />
                <div className="w-2 h-2 bg-white/10 rounded-full" />
              </div>
            </div>
          )}

          <div className="p-8 relative">
            {/* Per-Card Kinetic Glow */}
            <div 
              className="absolute -right-20 -top-20 w-40 h-40 rounded-full blur-[80px] opacity-0 group-hover:opacity-30 transition-all duration-1000 pointer-events-none"
              style={{ backgroundColor: accentColor }}
            />

            {/* Top Marker */}
            <div className="flex items-center gap-3 mb-8">
              <span className="text-[10px] font-mono text-accent uppercase tracking-[0.4em] font-bold">{moduleCode}</span>
              <div className="h-px flex-grow bg-white/10 group-hover:bg-accent/30 transition-colors duration-500" />
              <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor, boxShadow: `0 0 10px ${accentColor}` }} />
            </div>

            {/* Heading */}
            <h3 
              className="text-3xl font-display italic text-text-hero mb-6 leading-tight group-hover:text-accent transition-colors duration-500"
              style={{ textShadow: "0 10px 30px rgba(0,0,0,0.3)" }}
            >
              {title}
            </h3>

            {/* Description */}
            <p className="text-sm leading-relaxed text-text-muted mb-8 relative z-20 font-light">
              {description}
            </p>

            {/* Bottom Marker */}
            <div className="flex items-center justify-between pt-6 border-t border-white/5">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-text-hero uppercase tracking-[0.2em]">{number} / SY . LABS</span>
                <span className="text-[8px] opacity-30 font-mono tracking-widest mt-1">S.SOCIETY // 2026</span>
              </div>
              <div className="flex gap-1.5 items-end">
                <div className="w-1 h-3 bg-white/10 rounded-full" />
                <div className="w-1 h-5 bg-white/10 rounded-full" />
                <div 
                  className="w-1.5 h-8 rounded-full group-hover:h-10 transition-all duration-700"
                  style={{ backgroundColor: accentColor, boxShadow: `0 0 15px ${accentColor}` }}
                />
              </div>
            </div>
          </div>

          {/* Strong Interactive Glow */}
          <div 
            className="absolute inset-0 opacity-0 group-hover:opacity-[0.15] transition-opacity duration-1000 pointer-events-none bg-gradient-to-br via-transparent to-transparent" 
            style={{ backgroundImage: `linear-gradient(135deg, ${accentColor}, transparent, transparent)` }}
          />
        </div>
      </div>
    </ScrollReveal>
  );
}
