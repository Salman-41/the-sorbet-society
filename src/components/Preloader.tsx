/**
 * @fileoverview Preloader Component — Cinematic Sequence Brand Intro
 *
 * Uses an image sequence to create a high-impact entry experience.
 * Handles image preloading, canvas rendering, kinetic typography,
 * and a seamless GSAP-powered transition into the main application.
 */
"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";

/** Props for the Preloader component */
interface PreloaderProps {
  /** Callback fired when the animation completes and the site is ready */
  onComplete: () => void;
}

/**
 * Preloader — Cinematic image sequence intro animation.
 *
 * Renders a mango fruit sequence to a canvas element with "cover" behavior,
 * overlays kinetic typography, and gracefully fades out once complete.
 *
 * @param props - Component props
 * @param props.onComplete - Callback to signal that the main app can be shown
 */
export default function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isImagesLoaded, setIsImagesLoaded] = useState(false);
  const [isAnimationComplete, setIsAnimationComplete] = useState(false);

  const frameCount = 100;
  const framePath = "/sequence-mango/frame-";

  // Preload all images in the mango sequence
  const preloadImages = useCallback(async () => {
    const isMounted = { current: true };
    let loadedCount = 0;

    const loadImage = (index: number): Promise<HTMLImageElement> => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        const frameNum = String(index + 1).padStart(3, "0");
        img.src = `${framePath}${frameNum}.jpg`;

        img.onload = () => {
          if (!isMounted.current) return;
          loadedCount++;
          setLoadingProgress(Math.round((loadedCount / frameCount) * 100));
          
          // CRITICAL: Draw frame 0 immediately when it arrives for an "instant start"
          if (index === 0) {
            imagesRef.current[0] = img;
            drawFrame(0);
          }
          
          resolve(img);
        };

        img.onerror = () => reject(new Error(`Failed to load frame ${index}`));
      });
    };

    const loadPromises = Array.from({ length: frameCount }, (_, i) => loadImage(i));

    try {
      const loadedImages = await Promise.all(loadPromises);
      if (!isMounted.current) return;
      imagesRef.current = loadedImages;
      setIsImagesLoaded(true);
      drawFrame(0);
    } catch (error) {
      console.error("Error preloading images:", error);
    }

    return () => {
      isMounted.current = false;
    };
  }, []);

  // Draw frame to canvas with high-performance "cover" behavior
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const images = imagesRef.current;

    if (!canvas || !ctx || images.length === 0) return;

    const img = images[frameIndex];
    if (!img) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    const imgRatio = img.width / img.height;
    const canvasRatio = w / h;

    let dw, dh, ox, oy;
    if (imgRatio > canvasRatio) {
      dh = h;
      dw = h * imgRatio;
      ox = (w - dw) / 2;
      oy = 0;
    } else {
      dw = w;
      dh = w / imgRatio;
      ox = 0;
      oy = (h - dh) / 2;
    }

    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, ox, oy, dw, dh);
  }, []);

  useEffect(() => {
    preloadImages();
  }, [preloadImages]);

  useEffect(() => {
    if (!isImagesLoaded) return;

    const frameObj = { frame: 0 };
    
    // Create the playback timeline
    const playTimeline = gsap.timeline({
      onComplete: () => {
        // Master exit transition
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 1.5,
          ease: "expo.inOut",
          onComplete: () => {
            setIsAnimationComplete(true);
            onComplete();
          }
        });
      }
    });

    // Animate through the sequence - constant velocity for high-impact feel
    playTimeline.to(frameObj, {
      frame: frameCount - 1,
      duration: 4.0, // Snappier playback
      ease: "none",
      onUpdate: () => {
        drawFrame(Math.round(frameObj.frame));
      }
    });

    // TYPOGRAPHIC REVEAL: "Pure Flavor"
    playTimeline.fromTo(".preloader-brand", 
      { autoAlpha: 0, y: 60, scale: 0.9, filter: "blur(10px)" },
      { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 2.0, ease: "expo.out" },
      0.5
    );

    // SEPARATE Floating animation to avoid blocking timeline onComplete
    gsap.to(".preloader-brand", {
      scale: 1.05,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 1.5
    });

    const handleResize = () => drawFrame(Math.round(frameObj.frame));
    window.addEventListener("resize", handleResize);
    
    return () => {
      window.removeEventListener("resize", handleResize);
      playTimeline.kill();
      // Aggressive memory cleanup: clear image references
      imagesRef.current = [];
    };
  }, [isImagesLoaded, drawFrame, onComplete]);

  if (isAnimationComplete) return null;

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-[10000] bg-deep-sea flex items-center justify-center overflow-hidden"
    >
      {/* Sequence Canvas - Always visible foundation */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full object-cover opacity-100 transition-opacity duration-1000" 
      />
      
      {/* Subtle Atmospheric Glare */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(10,147,150,0.1)_0%,transparent_70%)] pointer-events-none" />

      {/* Kinetic Brand Lockup (Pure Flavor) - Responsive */}
      {isImagesLoaded && (
        <div className="preloader-brand opacity-0 invisible relative z-20 flex flex-col items-center pointer-events-none drop-shadow-[0_0_50px_rgba(231,111,81,0.3)] px-4">
          <div className="flex flex-col items-center text-center">
             <span className="text-[10px] sm:text-[12px] md:text-[14px] uppercase tracking-[0.5em] sm:tracking-[0.8em] md:tracking-[1em] text-accent/90 mb-4 md:mb-6 font-bold">
               The Sorbet Society
             </span>
             <h1 className="text-[14vw] sm:text-[12vw] md:text-[10vw] font-display italic leading-[0.75] md:leading-[0.7] text-text-hero">
                Pure <span className="text-mango drop-shadow-[0_0_40px_rgba(233,196,106,0.5)]">Flavor</span>
             </h1>
          </div>
        </div>
      )}

      {/* Finishing Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.5)_100%)]" />
    </div>
  );
}
