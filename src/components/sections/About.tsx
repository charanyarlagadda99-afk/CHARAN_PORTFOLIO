"use client";

import { useEffect, useRef, useState } from "react";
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
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const statementsRef = useRef<(HTMLDivElement | null)[]>([]);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation for section wrapper
      gsap.fromTo(sectionRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.4,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
          }
        }
      );

      // Main ScrollTimeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          onUpdate: (self) => {
            // progress is 0 to 1
            const progress = self.progress;
            // Determine active step based on progress (0 to 0.25 is step 0, etc.)
            let step = Math.floor(progress * 4);
            if (step >= 4) step = 3;
            setActiveStep(step);
          }
        }
      });

      // Progress line fill animation
      tl.fromTo(progressLineRef.current, { height: "0%" }, { height: "100%", ease: "none" }, 0);

      // We have 4 segments: [0, 0.25], [0.25, 0.5], [0.5, 0.75], [0.75, 1.0]
      // Incoming takes 0.08 of total progress, Outgoing takes 0.08
      statementsRef.current.forEach((el, index) => {
        if (!el) return;

        // Set initial states
        if (index === 0) {
          gsap.set(el, { opacity: 1, x: 0 });
        } else {
          gsap.set(el, { opacity: 0, x: 80 });
        }

        const startSegment = index * 0.25;
        const endSegment = (index + 1) * 0.25;

        // Animate incoming
        if (index > 0) {
          tl.to(el, {
            opacity: 1,
            x: 0,
            duration: 0.08,
            ease: "power2.out"
          }, startSegment);
        }

        // Animate outgoing (except for the last one)
        if (index < statements.length - 1) {
          tl.to(el, {
            opacity: 0,
            x: -60,
            duration: 0.08,
            ease: "power2.in"
          }, endSegment - 0.08);
        }
      });

    }, containerRef);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} id="about" className="opacity-0 relative w-full border-t border-[rgba(79,70,229,0.08)] bg-[#FFFFFF]">
      {/* 400vh container to create scroll distance */}
      <div ref={containerRef} className="w-full min-h-[400vh] relative">
        
        {/* Sticky Inner Container */}
        <div className="sticky top-0 w-full h-screen overflow-hidden bg-[#FFFFFF] flex items-center px-[clamp(24px,6vw,120px)]">
          
          <div className="absolute top-[40px] left-[clamp(24px,6vw,120px)] text-[9px] tracking-[0.3em] text-[#4F46E5]">
            02 / ABOUT
          </div>

          <div className="relative w-full max-w-[800px] mx-auto h-full flex items-center justify-center">
            {statements.map((stmt, i) => (
              <div 
                key={i} 
                ref={(el) => {
                  if (el) statementsRef.current[i] = el;
                }}
                className="absolute w-full top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none"
              >
                {/* Decorative Element */}
                <div 
                  className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 font-bold select-none -z-10 leading-none"
                  style={{
                    fontSize: 'clamp(120px, 20vw, 200px)',
                    color: 'rgba(79,70,229,0.04)',
                    fontWeight: 700
                  }}
                >
                  {stmt.num}
                </div>
                
                <div className="w-full text-left pointer-events-auto">
                  <h2 className="text-[clamp(28px,4vw,52px)] font-semibold text-[#1A1A2E] max-w-[700px] leading-tight pt-[20px]">
                    {stmt.headline}
                  </h2>
                  
                  <div className="w-full h-[1px] bg-[rgba(79,70,229,0.08)] my-[48px]" />
                  
                  <p className="text-[15px] text-[#6B7280] leading-[1.9] max-w-[560px]">
                    {stmt.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Progress Indicator */}
          <div className="absolute right-[clamp(24px,6vw,80px)] top-1/2 -translate-y-1/2 h-[300px] flex flex-col items-center justify-between">
            <div className="absolute top-0 bottom-0 w-[1px] bg-[rgba(79,70,229,0.1)] left-1/2 -translate-x-1/2" />
            <div ref={progressLineRef} className="absolute top-0 w-[1px] bg-[#4F46E5] left-1/2 -translate-x-1/2" />
            
            {statements.map((_, i) => (
              <div key={i} className="relative z-10 w-[8px] h-[8px] rounded-full bg-[#FFFFFF] flex items-center justify-center">
                <div 
                  className={`w-[6px] h-[6px] rounded-full transition-all duration-300 ${
                    i === activeStep ? "bg-[#4F46E5]" : "border border-[#4F46E5] bg-transparent"
                  }`} 
                />
              </div>
            ))}

            <div className="absolute -bottom-8 whitespace-nowrap text-[10px] text-[#4F46E5] tracking-[0.2em] font-mono left-1/2 -translate-x-1/2">
              0{activeStep + 1} / 04
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
