"use client";

import { useEffect, useState } from "react";
import { MagneticButton } from "./MagneticButton";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 w-full h-[56px] px-[clamp(24px,6vw,80px)] flex items-center justify-between z-[100] transition-all duration-300 ${scrolled ? "bg-[rgba(255,255,255,0.85)] backdrop-blur-[12px] border-b border-[rgba(79,70,229,0.08)]" : "bg-transparent"}`}
    >
      <MagneticButton>
        <div className="text-[14px] font-bold text-[#1A1A2E] tracking-[0.1em] pointer-events-auto cursor-none">
          Y.C
        </div>
      </MagneticButton>
      
      <div className="flex gap-[32px]">
        {["ABOUT", "WORK", "SKILLS", "CONTACT"].map((item) => (
          <MagneticButton key={item}>
            <button 
              onClick={() => scrollToSection(item.toLowerCase())}
              className="text-[10px] text-[#6B7280] tracking-[0.2em] transition-colors duration-200 hover:text-[#4F46E5] uppercase pointer-events-auto cursor-none relative after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[1px] after:bg-[#4F46E5] after:transition-all after:duration-300 hover:after:w-full"
            >
              {item}
            </button>
          </MagneticButton>
        ))}
      </div>
    </nav>
  );
}
