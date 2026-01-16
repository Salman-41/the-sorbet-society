"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 100;
const FRAME_PATH = "/sequence/frame-";

interface FrameSequenceProps {
  className?: string;
}

export default function FrameSequence({ className = "" }: FrameSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(0);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Preload all images
  const preloadImages = useCallback(async () => {
    const images: HTMLImageElement[] = [];
    let loadedCount = 0;

    const loadImage = (index: number): Promise<HTMLImageElement> => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        const frameNum = String(index + 1).padStart(3, "0");
        img.src = `${FRAME_PATH}${frameNum}.jpg`;

        img.onload = () => {
          loadedCount++;
          setLoadingProgress(Math.round((loadedCount / FRAME_COUNT) * 100));
          resolve(img);
        };

        img.onerror = () => reject(new Error(`Failed to load frame ${index}`));
      });
    };

    // Load all images in parallel
    const loadPromises = Array.from({ length: FRAME_COUNT }, (_, i) =>
      loadImage(i)
    );

    try {
      const loadedImages = await Promise.all(loadPromises);
      images.push(...loadedImages);
      imagesRef.current = images;
      setIsLoaded(true);
    } catch (error) {
      console.error("Error preloading images:", error);
    }
  }, []);

  // Draw frame to canvas with "cover" behavior
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const images = imagesRef.current;

    if (!canvas || !ctx || images.length === 0) return;

    const clampedIndex = Math.min(Math.max(0, frameIndex), FRAME_COUNT - 1);
    const img = images[clampedIndex];

    if (!img) return;

    // Use window dimensions for canvas size to ensure it fills the viewport
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    if (canvas.width !== viewportWidth || canvas.height !== viewportHeight) {
      canvas.width = viewportWidth;
      canvas.height = viewportHeight;
    }

    // Calculate "cover" dimensions
    const imgRatio = img.width / img.height;
    const canvasRatio = canvas.width / canvas.height;

    let drawWidth, drawHeight, offsetX, offsetY;

    if (imgRatio > canvasRatio) {
      // Image is wider than canvas
      drawHeight = canvas.height;
      drawWidth = canvas.height * imgRatio;
      offsetX = (canvas.width - drawWidth) / 2;
      offsetY = 0;
    } else {
      // Image is taller than canvas
      drawWidth = canvas.width;
      drawHeight = canvas.width / imgRatio;
      offsetX = 0;
      offsetY = (canvas.height - drawHeight) / 2;
    }

    // Clear and draw with cover logic
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    currentFrameRef.current = clampedIndex;
  }, []);

  // Initialize and setup ScrollTrigger
  useEffect(() => {
    preloadImages();
    
    // Add resize listener to update canvas
    const handleResize = () => {
      drawFrame(currentFrameRef.current);
    };
    
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [preloadImages, drawFrame]);

  useEffect(() => {
    if (!isLoaded) return;

    const container = containerRef.current;
    if (!container) return;

    // Draw first frame
    drawFrame(0);

    // Create animation object
    const frameObj = { frame: 0 };

    // Setup ScrollTrigger for Sequence Scrubbing
    const scrubTrigger = gsap.to(frameObj, {
      frame: FRAME_COUNT - 1,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "+=300%",
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
        onUpdate: (self) => {
          const frameIndex = Math.round(frameObj.frame);
          if (frameIndex !== currentFrameRef.current) {
            drawFrame(frameIndex);
          }
        },
      },
    });

    // Setup ScrollTrigger for Hero Exit Transition (Awwwards Style Zoom Out)
    const exitTrigger = gsap.fromTo(
      canvasRef.current,
      { scale: 1, opacity: 1 },
      {
        scale: 0.8,
        opacity: 0.3,
        filter: "blur(20px)",
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: container,
          start: "bottom bottom", // When user starts leaves the sequence pin
          end: "bottom center",
          scrub: true,
        },
      }
    );

    // Cleanup
    return () => {
      scrubTrigger.scrollTrigger?.kill();
      scrubTrigger.kill();
      exitTrigger.scrollTrigger?.kill();
      exitTrigger.kill();
    };
  }, [isLoaded, drawFrame]);

  return (
    <>
      {/* Loading overlay */}
      <div className={`loading-overlay ${isLoaded ? "hidden" : ""}`}>
        <span className="loading-text">Loading Experience</span>
        <div className="loading-bar">
          <div
            className="loading-progress"
            style={{ width: `${loadingProgress}%` }}
          />
        </div>
      </div>

      {/* Sequence container */}
      <div ref={containerRef} className={`sequence-container ${className}`}>
        <canvas ref={canvasRef} className="sequence-canvas" />
      </div>
    </>
  );
}
