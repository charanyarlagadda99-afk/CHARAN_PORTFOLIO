"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const statements = [
  {
    num: "01",
    headline: "I build things that matter.",
    body: "First-year BTech in AI & Data Engineering. While others are still planning, I'm shipping. VAANI, PolyLingua, RAG pipelines — real systems built to solve real problems."
  },
  {
    num: "02",
    headline: "Engineer by training. Entrepreneur by instinct.",
    body: "I don't separate building from thinking. Every project starts with a problem worth solving. Code is just how I prove it's possible."
  },
  {
    num: "03",
    headline: "Obsessed with what AI can do for 1 billion people.",
    body: "Voice systems in 8 languages. Offline assistants for regions with no internet. The bar I set isn't demo quality — it's deployment quality."
  },
  {
    num: "04",
    headline: "The goal isn't a job. It's a body of work.",
    body: "Building at the intersection of AI and scale. Starting now. Starting at year one. No waiting for the right moment — this is the right moment."
  }
];

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const statementsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "+=300%",
        pin: pinRef.current,
        scrub: 1,
      });

      statementsRef.current.forEach((el, index) => {
        if (!el) return;
        
        const isLast = index === statements.length - 1;
        
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: `top+=${index * 75}% top`,
            end: `top+=${(index + 1) * 75}% top`,
            scrub: 1,
          }
        });
        
        gsap.set(el, { opacity: 0, x: 80, display: "none" });

        tl.to(el, { display: "block", duration: 0 })
          .to(el, { opacity: 1, x: 0, duration: 0.3 })
          .to(el, { opacity: 1, x: 0, duration: 0.4 });
          
        if (!isLast) {
          tl.to(el, { opacity: 0, x: -80, duration: 0.3 })
            .to(el, { display: "none", duration: 0 });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="about" className="relative w-full h-[300vh] bg-[#FFFFFF] border-t border-[rgba(79,70,229,0.08)]">
      <div 
        ref={pinRef} 
        className="w-full h-screen relative overflow-hidden flex items-center px-[clamp(24px,6vw,120px)] pt-[120px] pb-[120px]"
      >
        
        <div className="absolute top-[40px] left-[clamp(24px,6vw,120px)] text-[9px] tracking-[0.3em] text-[#4F46E5]">
          02 / ABOUT
        </div>

        <div className="absolute top-0 bottom-0 left-[clamp(24px,6vw,120px)] w-[1px] bg-[#4F46E5] opacity-15" />

        <div className="relative w-full max-w-[800px] mx-auto h-full flex items-center justify-center">
          {statements.map((stmt, i) => (
            <div 
              key={i} 
              ref={(el) => {
                if (el) statementsRef.current[i] = el;
              }}
              className="absolute w-full top-1/2 -translate-y-1/2"
            >
              <div className="absolute top-0 left-[-20px] text-[80px] font-bold text-[#E8E8F0] select-none -z-10 leading-none">
                {stmt.num}
              </div>
              
              <h2 className="text-[clamp(28px,4vw,52px)] font-semibold text-[#1A1A2E] max-w-[700px] leading-tight pt-[20px]">
                {stmt.headline}
              </h2>
              
              <div className="w-full h-[1px] bg-[rgba(79,70,229,0.08)] my-[48px]" />
              
              <p className="text-[15px] text-[#6B7280] leading-[1.9] max-w-[560px]">
                {stmt.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
