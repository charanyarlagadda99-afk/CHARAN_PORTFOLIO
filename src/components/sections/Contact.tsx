"use client";

import { useRef, useState } from "react";
import gsap from "gsap";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    
    setTimeout(() => {
      if (successRef.current) {
        gsap.fromTo(successRef.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 });
      }
    }, 50);
  };

  return (
    <section className="relative w-full min-h-screen bg-[#FFFFFF] flex items-center justify-center py-[100px] px-[40px] md:px-[80px] overflow-hidden">
      
      <div className="absolute top-1/2 -translate-y-1/2 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(79,70,229,0.04)_0%,transparent_70%)] pointer-events-none rounded-full translate-x-1/4" />
      
      <div className="relative z-10 w-full max-w-[1200px] mx-auto flex flex-col md:flex-row gap-16 md:gap-8 justify-between">
        
        <div className="w-full md:w-1/2 flex flex-col justify-center">
          <div className="text-[9px] text-[#4F46E5] tracking-[0.3em] mb-6">
            05 / CONTACT
          </div>
          
          <h2 className="text-[clamp(28px,4vw,48px)] font-semibold text-[#1A1A2E] leading-tight max-w-[420px] mb-6">
            Let's build something that matters.
          </h2>
          
          <p className="text-[14px] text-[#6B7280] leading-relaxed max-w-[420px] mb-12">
            Open to collaborations, internships, and ideas worth pursuing. If you're building something ambitious — let's talk.
          </p>
          
          <div className="flex gap-6 mb-8">
            <a href="https://github.com/charanyarlagadda99-afk" target="_blank" rel="noreferrer" className="text-[11px] text-[#4F46E5] tracking-[0.15em] hover:underline pointer-events-auto">
              GITHUB
            </a>
            <a href="https://www.linkedin.com/in/y-charan-487643318" target="_blank" rel="noreferrer" className="text-[11px] text-[#4F46E5] tracking-[0.15em] hover:underline pointer-events-auto">
              LINKEDIN
            </a>
          </div>
          
          <div className="text-[10px] text-[#4F46E5] opacity-60 tracking-wider">
            SPEAKS: EN · TE · KN · HI · DE
          </div>
        </div>
        
        <div className="w-full md:w-[45%] lg:w-[40%] flex flex-col justify-center">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-8 w-full pointer-events-auto">
              <input 
                type="text" 
                placeholder="YOUR NAME" 
                required
                className="w-full bg-transparent border-0 border-b border-[#E8E8F0] focus:border-[#4F46E5] focus:outline-none focus:ring-0 pb-3 text-[12px] font-mono text-[#1A1A2E] placeholder:text-[#6B7280]"
              />
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                required
                className="w-full bg-transparent border-0 border-b border-[#E8E8F0] focus:border-[#4F46E5] focus:outline-none focus:ring-0 pb-3 text-[12px] font-mono text-[#1A1A2E] placeholder:text-[#6B7280]"
              />
              <textarea 
                placeholder="WHAT ARE YOU BUILDING?" 
                rows={4}
                required
                className="w-full bg-transparent border-0 border-b border-[#E8E8F0] focus:border-[#4F46E5] focus:outline-none focus:ring-0 pb-3 text-[12px] font-mono text-[#1A1A2E] placeholder:text-[#6B7280] resize-none"
              />
              
              <button 
                type="submit" 
                className="w-full bg-[#4F46E5] text-white py-[14px] text-[12px] tracking-[0.2em] transition-opacity duration-200 hover:opacity-85 mt-4"
              >
                SEND MESSAGE &rarr;
              </button>
            </form>
          ) : (
            <div ref={successRef} className="text-[#4F46E5] text-[14px] tracking-widest font-semibold flex items-center h-full opacity-0">
              MESSAGE RECEIVED.
            </div>
          )}
        </div>
        
      </div>
    </section>
  );
}
