"use client";

import { useState, useEffect } from "react";
import { gsap } from "gsap";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);

    if (nextState) {
      // Open Animation
      gsap.to(".menu-overlay", { 
        clipPath: "circle(150% at 100% 0)", 
        duration: 1.2, 
        ease: "expo.inOut" 
      });
      gsap.fromTo(".menu-link", 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: "power4.out", delay: 0.5 }
      );
    } else {
      // Close Animation
      gsap.to(".menu-overlay", { 
        clipPath: "circle(0% at 100% 0)", 
        duration: 1, 
        ease: "expo.inOut" 
      });
    }
  };

  return (
    <>
      <nav 
        className="fixed top-0 left-0 w-full z-[1001] transition-all duration-700 px-[4vw] py-6 bg-transparent"
      >
        <div className="flex justify-between items-center max-w-[1800px] mx-auto">
          {/* Logo Area */}
          <div className="flex items-center gap-4 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div className="w-10 h-10 rounded-full border border-accent/20 flex items-center justify-center overflow-hidden relative group-hover:border-accent/40 transition-colors duration-500">
              <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <img 
                src="/images/branding/logo-mini.png" 
                alt="Logo" 
                className="w-full h-full object-contain p-1.5 transition-transform duration-700 group-hover:rotate-[30deg] group-hover:scale-110" 
              />
            </div>
            <span className="text-xs uppercase tracking-[0.4em] font-medium text-text-hero">
              The Sorbet Society
            </span>
          </div>

          {/* Burger Menu Button */}
          <button 
            onClick={toggleMenu}
            className="flex flex-col gap-1.5 group z-[1002] relative"
          >
            <div className={`w-8 h-px bg-text-hero transition-all duration-500 ${isOpen ? "rotate-45 translate-y-2 !bg-accent" : "group-hover:w-5"}`} />
            <div className={`w-8 h-px bg-text-hero transition-all duration-500 ${isOpen ? "opacity-0" : "group-hover:translate-x-3"}`} />
            <div className={`w-8 h-px bg-text-hero transition-all duration-500 ${isOpen ? "-rotate-45 -translate-y-2 !bg-accent" : "group-hover:w-6"}`} />
          </button>
        </div>
      </nav>

      {/* Full-Screen Menu Overlay */}
      <div 
        className="menu-overlay fixed inset-0 z-[1000] bg-deep-sea flex items-center justify-center pointer-events-auto"
        style={{ clipPath: "circle(0% at 100% 0)" }}
      >
        <div className="flex flex-col items-center gap-8">
          {["Philosophy", "Collection", "Join"].map((item, i) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => toggleMenu()}
              className="menu-link text-5xl md:text-8xl font-display italic text-text-hero hover:text-accent transition-colors duration-300 relative group opacity-0"
            >
              <span className="text-xs font-sans not-italic mr-4 text-accent">0{i + 1}</span>
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-1 bg-accent transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
          
          <div className="mt-12 menu-link opacity-0 flex gap-8">
            <span className="text-[10px] uppercase tracking-widest text-text-muted">Instagram</span>
            <span className="text-[10px] uppercase tracking-widest text-text-muted">Twitter</span>
            <span className="text-[10px] uppercase tracking-widest text-text-muted">Contact</span>
          </div>
        </div>
      </div>
    </>
  );
}
