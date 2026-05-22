"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollProgress() {
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (progressBarRef.current) {
      const ctx = gsap.context(() => {
        gsap.to(progressBarRef.current, {
          width: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          }
        });
      });
      return () => ctx.revert();
    }
  }, []);

  return (
    <div 
      ref={progressBarRef} 
      className="fixed top-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#4F46E5] to-[#818CF8] z-[200] rounded-none pointer-events-none"
    />
  );
}
