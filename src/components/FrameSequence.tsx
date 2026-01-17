/**
 * @fileoverview FrameSequence Component — Scroll-Driven Image Sequence Player
 *
 * Renders a series of images to a canvas element in sync with the scroll position.
 * Uses GSAP ScrollTrigger to pin the container and scrub through frames,
 * creating Apple-style product reveal animations.
 */
"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Props for the FrameSequence component */
interface FrameSequenceProps {
  /** Total number of frames in the sequence */
  frameCount: number;
  /** Base path to frames (e.g., "/sequence/frame-") */
  framePath: string;
  /** Unique identifier for this sequence (used for ScrollTrigger IDs) */
  uniqueId: string;
  /** Additional CSS classes */
  className?: string;
  /** How far to scroll to complete the sequence (default: "300%") */
  pinDistance?: string;
  /** Whether to show a loading indicator */
  showLoading?: boolean;
  /** Exit animation style: "blur", "fade", or "none" */
  exitType?: "blur" | "fade" | "none";
}

export default function FrameSequence({
  frameCount,
  framePath,
  uniqueId,
  className = "",
  pinDistance = "300%",
  showLoading = true,
  exitType = "blur",
}: FrameSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(0);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Preload all images
  const preloadImages = useCallback(async () => {
    const isMounted = { current: true };
    const images: HTMLImageElement[] = [];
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
          resolve(img);
        };

        img.onerror = () => reject(new Error(`Failed to load frame ${index} at ${img.src}`));
      });
    };

    // Load all images in parallel
    const loadPromises = Array.from({ length: frameCount }, (_, i) =>
      loadImage(i)
    );

    try {
      const loadedImages = await Promise.all(loadPromises);
      if (!isMounted.current) return;
      images.push(...loadedImages);
      imagesRef.current = images;
      setIsLoaded(true);
    } catch (error) {
      if (isMounted.current) {
        console.error(`Error preloading images for ${uniqueId}:`, error);
      }
    }

    return () => {
      isMounted.current = false;
    };
  }, [frameCount, framePath, uniqueId]);

  const drawParamsRef = useRef<{ dw: number, dh: number, ox: number, oy: number } | null>(null);
  
  // Draw frame to canvas with "cover" behavior
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const images = imagesRef.current;

    if (!canvas || !ctx || images.length === 0) return;

    const clampedIndex = Math.min(Math.max(0, frameIndex), frameCount - 1);
    const img = images[clampedIndex];
    if (!img) return;

    const w = window.innerWidth;
    const h = window.innerHeight;

    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      drawParamsRef.current = null; // Invalidate cache on resize
    }

    // Use cached draw parameters if available
    if (!drawParamsRef.current) {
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
      drawParamsRef.current = { dw, dh, ox, oy };
    }

    const { dw, dh, ox, oy } = drawParamsRef.current;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, ox, oy, dw, dh);
    currentFrameRef.current = clampedIndex;
  }, [frameCount]);

  useEffect(() => {
    const cancelPreload = preloadImages();
    
    const handleResize = () => {
      drawFrame(currentFrameRef.current);
    };
    
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelPreload.then(cleanup => cleanup?.());
    };
  }, [preloadImages, drawFrame]);

  useEffect(() => {
    if (!isLoaded) return;

    const container = containerRef.current;
    if (!container) return;

    // Draw first frame
    drawFrame(0);

    const frameObj = { frame: 0 };

    const scrubTrigger = gsap.to(frameObj, {
      frame: frameCount - 1,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        id: `${uniqueId}-scrub`,
        start: "top top",
        end: `+=${pinDistance}`,
        pin: true,
        scrub: 0.1, // Added slight smoothing to prevent repaint thrashing
        anticipatePin: 0,
        onUpdate: (self) => {
          const frameIndex = Math.floor(frameObj.frame);
          if (frameIndex !== currentFrameRef.current) {
             drawFrame(frameIndex);
          }
        },
      },
    });

    // Aggressive exit: vanish as soon as we leave the pin zone
    let exitTrigger: gsap.core.Tween | null = null;
    if (exitType !== "none") {
      exitTrigger = gsap.fromTo(
        canvasRef.current,
        { scale: 1, opacity: 1, filter: "none" },
        {
          scale: 1,
          opacity: 0,
          duration: 0.2,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            id: `${uniqueId}-exit`,
            start: "bottom bottom", // Exit starts exactly at the end of pin
            end: "bottom center",
            scrub: true,
            onLeave: () => gsap.set(container, { autoAlpha: 0 }),
            onEnterBack: () => gsap.set(container, { autoAlpha: 1 }),
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getById(`${uniqueId}-scrub`)?.kill();
      ScrollTrigger.getById(`${uniqueId}-exit`)?.kill();
      scrubTrigger.kill();
      exitTrigger?.kill();
    };
  }, [isLoaded, drawFrame, frameCount, uniqueId, pinDistance]);

  return (
    <>
      {showLoading && (
        <div className={`loading-overlay ${isLoaded ? "hidden" : ""}`}>
          <span className="loading-text">Loading Experience</span>
          <div className="loading-bar">
            <div
              className="loading-progress"
              style={{ width: `${loadingProgress}%` }}
            />
          </div>
        </div>
      )}

      <div ref={containerRef} className={`sequence-container ${className}`}>
        <canvas ref={canvasRef} className="sequence-canvas" />
      </div>
    </>
  );
}
