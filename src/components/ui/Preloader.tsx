"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const topPanelRef = useRef<SVGRectElement>(null);
  const bottomPanelRef = useRef<SVGRectElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sessionStorage.getItem("preloader_shown")) {
      onComplete();
      return;
    }
    setMounted(true);
  }, [onComplete]);

  useEffect(() => {
    if (!mounted) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem("preloader_shown", "true");
          onComplete();
        }
      });

      // Counter & Line animation
      tl.to({ val: 0 }, {
        val: 100,
        duration: 2.0,
        ease: "power2.inOut",
        onUpdate: function() {
          if (counterRef.current) {
            const val = Math.round(this.targets()[0].val);
            counterRef.current.innerText = val.toString().padStart(3, '0');
          }
        }
      }, 0);

      tl.fromTo(lineRef.current, 
        { width: "0%" }, 
        { width: "100%", duration: 2.0, ease: "power2.inOut" }, 
        0
      );

      // Fade out content
      tl.to(contentRef.current, {
        opacity: 0,
        duration: 0.2,
      });

      // SVG Curtain Wipe
      tl.to(topPanelRef.current, {
        y: "-50vh",
        duration: 0.8,
        ease: "power3.inOut"
      }, "+=0.1");

      tl.to(bottomPanelRef.current, {
        y: "50vh",
        duration: 0.8,
        ease: "power3.inOut"
      }, "<"); // animate simultaneously
      
    }, containerRef);

    return () => ctx.revert();
  }, [mounted, onComplete]);

  if (!mounted) return null;

  return (
    <div ref={containerRef} className="fixed inset-0 z-[9999] pointer-events-none">
      {/* SVG Curtain */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
        <rect ref={topPanelRef} x="0" y="0" width="100%" height="50%" fill="#1A1A2E" />
        <rect ref={bottomPanelRef} x="0" y="50%" width="100%" height="50%" fill="#1A1A2E" />
      </svg>
      
      {/* Content */}
      <div ref={contentRef} className="absolute inset-0 bg-[#FFFFFF] flex flex-col items-center justify-center pointer-events-auto">
        <div ref={counterRef} className="text-[96px] font-bold text-[#1A1A2E] leading-none mb-4">
          000
        </div>
        <div className="w-[200px] h-[1px] bg-[rgba(79,70,229,0.2)] overflow-hidden relative mb-4">
          <div ref={lineRef} className="absolute top-0 left-0 h-full bg-[#4F46E5] w-0" />
        </div>
        <div className="text-[9px] text-[#4F46E5] tracking-[0.3em]">
          INITIALIZING PORTFOLIO
        </div>
      </div>
    </div>
  );
}
