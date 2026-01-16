"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface FrameSequenceProps {
  frameCount: number;
  framePath: string;
  uniqueId: string;
  className?: string;
  pinDistance?: string;
  showLoading?: boolean;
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

  // Draw frame to canvas with "cover" behavior
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const images = imagesRef.current;

    if (!canvas || !ctx || images.length === 0) return;

    const clampedIndex = Math.min(Math.max(0, frameIndex), frameCount - 1);
    const img = images[clampedIndex];

    if (!img) return;

    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    if (canvas.width !== viewportWidth || canvas.height !== viewportHeight) {
      canvas.width = viewportWidth;
      canvas.height = viewportHeight;
    }

    const imgRatio = img.width / img.height;
    const canvasRatio = canvas.width / canvas.height;

    let drawWidth, drawHeight, offsetX, offsetY;

    if (imgRatio > canvasRatio) {
      drawHeight = canvas.height;
      drawWidth = canvas.height * imgRatio;
      offsetX = (canvas.width - drawWidth) / 2;
      offsetY = 0;
    } else {
      drawWidth = canvas.width;
      drawHeight = canvas.width / imgRatio;
      offsetX = 0;
      offsetY = (canvas.height - drawHeight) / 2;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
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

    // Only add exit animation if exitType is not "none"
    let exitTrigger: gsap.core.Tween | null = null;
    if (exitType !== "none") {
      exitTrigger = gsap.fromTo(
        canvasRef.current,
        { scale: 1, opacity: 1, filter: "none" },
        {
          scale: exitType === "blur" ? 0.8 : 1,
          opacity: 0,
          filter: exitType === "blur" ? "blur(30px)" : "none",
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: container,
            id: `${uniqueId}-exit`,
            start: "bottom bottom",
            end: "bottom top",
            scrub: true,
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
