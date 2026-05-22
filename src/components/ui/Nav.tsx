"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    
    if (progressBarRef.current) {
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
    }
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <div 
        ref={progressBarRef} 
        className="fixed top-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#4F46E5] to-[#818CF8] z-[101]"
      />
      <nav 
        className={`fixed top-0 left-0 w-full h-[56px] px-[clamp(24px,6vw,80px)] flex items-center justify-between z-[100] transition-all duration-300 ${scrolled ? "bg-[rgba(255,255,255,0.85)] backdrop-blur-[12px] border-b border-[rgba(79,70,229,0.08)]" : "bg-transparent"}`}
      >
        <div className="text-[14px] font-bold text-[#1A1A2E] tracking-[0.1em]">
          Y.C
        </div>
        <div className="flex gap-[32px]">
          {["ABOUT", "WORK", "SKILLS", "CONTACT"].map((item) => (
            <button 
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="text-[10px] text-[#6B7280] tracking-[0.2em] transition-colors duration-200 hover:text-[#4F46E5] uppercase pointer-events-auto cursor-none"
            >
              {item}
            </button>
          ))}
        </div>
      </nav>
    </>
  );
}
