"use client";

import { useEffect, useRef } from "react";

interface MarqueeProps {
  text: string;
  speed?: number;
  direction?: "left" | "right";
  className?: string;
}

export default function Marquee({ 
  text, 
  speed = 50, 
  direction = "left",
  className = "" 
}: MarqueeProps) {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    const content = marquee.querySelector(".marquee-content") as HTMLElement;
    if (!content) return;

    // Duplicate content for seamless loop
    const clone = content.cloneNode(true) as HTMLElement;
    marquee.appendChild(clone);

    let position = direction === "left" ? 0 : -content.offsetWidth;
    let animationId: number;
    let isVisible = false;

    const animate = () => {
      if (!isVisible) return;

      if (direction === "left") {
        position -= speed / 60;
        if (position <= -content.offsetWidth) {
          position = 0;
        }
      } else {
        position += speed / 60;
        if (position >= 0) {
          position = -content.offsetWidth;
        }
      }

      content.style.transform = `translate3d(${position}px, 0, 0)`; // Use translate3d
      clone.style.transform = `translate3d(${position}px, 0, 0)`;

      animationId = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          animationId = requestAnimationFrame(animate);
        } else {
          cancelAnimationFrame(animationId);
        }
      },
      { threshold: 0 }
    );

    observer.observe(marquee);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationId);
      if (clone.parentNode) {
        clone.parentNode.removeChild(clone);
      }
    };
  }, [speed, direction]);

  return (
    <div 
      ref={marqueeRef}
      className={`marquee-container overflow-hidden whitespace-nowrap ${className}`}
      style={{ position: "relative" }}
    >
      <div 
        className="marquee-content inline-block"
        style={{ willChange: "transform", backfaceVisibility: "hidden" }}
      >
        {text}
      </div>
    </div>
  );
}
