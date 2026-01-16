"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

interface KineticHeaderProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

export default function KineticHeader({ 
  title, 
  subtitle, 
  align = "center",
  className = "" 
}: KineticHeaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const splitTitle = new SplitType(titleRef.current!, { types: "chars,words" });

    const ctx = gsap.context(() => {
      gsap.set(splitTitle.chars, { 
        yPercent: 100,
        rotateX: -45,
        opacity: 0 
      });

      gsap.fromTo(splitTitle.chars, 
        { 
          yPercent: 100,
          rotateX: -45,
          opacity: 0 
        },
        {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          stagger: 0.02,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: {
            trigger: container,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );

      if (subtitle) {
        gsap.fromTo(".subtitle-reveal", 
          { opacity: 0, y: 20 },
          { 
            opacity: 1, 
            y: 0, 
            duration: 1, 
            ease: "power2.out",
            scrollTrigger: {
              trigger: container,
              start: "top 80%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }
    }, container);

    return () => {
      ctx.revert();
      splitTitle.revert();
    };
  }, [subtitle]);

  const alignClass = align === "left" ? "text-left items-start" : align === "right" ? "text-right items-end" : "text-center items-center";

  return (
    <div ref={containerRef} className={`flex flex-col mb-16 ${alignClass} ${className}`}>
      {subtitle && (
        <span className="subtitle-reveal label block mb-4 opacity-0">{subtitle}</span>
      )}
      <div className="overflow-hidden">
        <h2 ref={titleRef} className="display-section mb-0">
          {title}
        </h2>
      </div>
      <div className="w-24 h-px bg-accent mt-8 opacity-50" />
    </div>
  );
}
