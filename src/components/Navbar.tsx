/**
 * @fileoverview Navbar Component — Cinematic Navigation Experience
 *
 * Features a minimal header with the Society logo and a burger menu trigger.
 * The full-screen menu overlay displays navigation links with dynamic
 * image previews on hover, creating a premium editorial navigation feel.
 */
"use client";

import { useState } from "react";
import { gsap } from "gsap";

/** Menu item structure for the cinematic overlay */
interface MenuItem {
  name: string;
  id: string;
  image: string;
  tag: string;
  desc: string;
}

/**
 * Navbar — Fixed header with a GSAP-animated full-screen menu.
 *
 * The menu overlay uses a split-screen layout where the left side shows
 * a dynamic preview image based on the currently hovered link.
 */
export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeItem, setActiveItem] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { 
      name: "Philosophy", 
      id: "01", 
      image: "/images/labs/pure-origin.png",
      tag: "SY / LABS . ARCHIVE",
      desc: "THE MOLECULAR PURITY OF ARTISANAL FROZEN FRUIT."
    },
    { 
      name: "Collection", 
      id: "02", 
      image: "/images/flavors/watermelon.png",
      tag: "SY / BATCH . REGISTRY",
      desc: "A CURATED SELECTION OF SEASONAL BOTANICAL PROFILES."
    },
    { 
      name: "Join", 
      id: "03", 
      image: "/images/membership/card.png",
      tag: "SY / MEMBER . PORTAL",
      desc: "EXCLUSIVE ACCESS TO THE RESTRICTED EXPERIMENTAL ARCHIVE."
    }
  ];

  const toggleMenu = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);

    if (nextState) {
      gsap.to(".menu-overlay", { 
        autoAlpha: 1,
        duration: 1, 
        ease: "expo.inOut" 
      });
      gsap.fromTo(".menu-link", 
        { x: 100, opacity: 0 }, 
        { x: 0, opacity: 1, stagger: 0.1, duration: 1.2, ease: "expo.out", delay: 0.4 }
      );
      gsap.fromTo(".menu-image-container",
        { scale: 1.1, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.5, ease: "expo.out", delay: 0.2 }
      );
    } else {
      gsap.to(".menu-overlay", { 
        autoAlpha: 0,
        duration: 0.8, 
        ease: "expo.inOut" 
      });
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-[1001] px-[4vw] py-8 bg-transparent">
        <div className="flex justify-between items-center max-w-[1800px] mx-auto">
          {/* Logo Area */}
          <div className="flex items-center gap-4 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <img 
              src="/images/branding/logo.svg" 
              alt="Logo" 
              className="w-10 h-10 object-contain transition-transform duration-700 group-hover:rotate-[30deg] group-hover:scale-125" 
            />
          </div>

          {/* Burger Menu Button */}
          <button 
            onClick={toggleMenu}
            className="flex flex-col gap-2 group z-[1002] relative p-4"
          >
            <div className={`w-10 h-px bg-text-hero transition-all duration-500 ${isOpen ? "rotate-45 translate-y-2.5 !bg-accent" : "group-hover:w-6"}`} />
            <div className={`w-10 h-px bg-text-hero transition-all duration-500 ${isOpen ? "opacity-0" : "group-hover:translate-x-4"}`} />
            <div className={`w-10 h-px bg-text-hero transition-all duration-500 ${isOpen ? "-rotate-45 -translate-y-2.5 !bg-accent" : "group-hover:w-8"}`} />
          </button>
        </div>
      </nav>

      {/* Full-Screen Cinematic Menu Overlay */}
      <div 
        className="menu-overlay scrollbar-hide fixed inset-0 z-[1000] bg-deep-sea opacity-0 invisible overflow-hidden"
      >
        <div className="grid lg:grid-cols-[1fr_1.2fr] h-full w-full">
          {/* Left: Dynamic Preview Image */}
          <div className="hidden lg:block relative overflow-hidden menu-image-container border-r border-white/5">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-deep-sea z-10" />
            {menuItems.map((item, i) => (
              <div 
                key={i}
                className={`absolute inset-0 transition-all duration-1000 ease-expo ${activeItem === i ? "opacity-40 scale-100" : "opacity-0 scale-110"}`}
              >
                <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale-[0.2]" />
              </div>
            ))}
            
            {/* Meta Readout for Preview */}
            <div className="absolute bottom-20 left-20 z-20 flex flex-col gap-2">
              <span className="text-[10px] font-mono tracking-[0.5em] text-accent uppercase">{menuItems[activeItem].tag}</span>
              <p className="max-w-xs text-xs font-mono text-white/30 tracking-widest">{menuItems[activeItem].desc}</p>
            </div>
          </div>

          {/* Right: Interactive Navigation List */}
          <div className="flex flex-col justify-center px-6 md:px-[8vw] lg:px-[5vw] gap-8 md:gap-12 relative h-full overflow-y-auto py-24 md:py-0">
            <div className="flex flex-col gap-2 md:gap-4">
              {menuItems.map((item, i) => (
                <a 
                  key={item.name}
                  href={`#${item.name.toLowerCase()}`}
                  onClick={() => toggleMenu()}
                  onMouseEnter={() => setActiveItem(i)}
                  className="menu-link group flex items-start gap-4 md:gap-8 py-2 md:py-4 opacity-0"
                >
                  <span className={`text-[10px] md:text-xs font-mono mt-2 md:mt-4 transition-colors duration-500 ${activeItem === i ? "text-accent" : "text-white/20"}`}>
                    {item.id}
                  </span>
                  <div className="flex flex-col">
                    <span className={`text-4xl sm:text-5xl md:text-8xl xl:text-9xl font-display italic leading-[0.8] transition-all duration-500 ${activeItem === i ? "text-text-hero md:translate-x-4" : "text-white/10 group-hover:text-white/30"}`}>
                      {item.name}
                    </span>
                    {/* Mobile-Only: Show description below each item */}
                    <span className="md:hidden text-[10px] font-mono text-accent/50 mt-2 tracking-wider">
                      {item.tag}
                    </span>
                  </div>
                </a>
              ))}
            </div>

            {/* Sub-navigation & Archive Details */}
            <div className="menu-link opacity-0 mt-12 grid grid-cols-2 lg:grid-cols-4 gap-8 pt-12 border-t border-white/5 uppercase font-mono text-[9px] tracking-widest text-text-muted">
              <div className="flex flex-col gap-2">
                <span className="text-accent/40">Network</span>
                <a href="#" className="hover:text-accent transition-colors">Instagram</a>
                <a href="#" className="hover:text-accent transition-colors">Twitter</a>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-accent/40">Inquiry</span>
                <a href="#" className="hover:text-accent transition-colors">Contact</a>
                <a href="#" className="hover:text-accent transition-colors">Press</a>
              </div>
              <div className="hidden lg:flex flex-col gap-2">
                <span className="text-accent/40">Status</span>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  <span>Archive Ready</span>
                </div>
              </div>
              <div className="hidden lg:flex flex-col gap-2">
                <span className="text-accent/40">Location</span>
                <span>GLOBAL ARCHIVE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Cinematic Backdrop Text */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.01] pointer-events-none select-none z-0">
          <span className="text-[40vw] font-display italic leading-none translate-y-20">SOCIETY</span>
        </div>
      </div>
    </>
  );
}
