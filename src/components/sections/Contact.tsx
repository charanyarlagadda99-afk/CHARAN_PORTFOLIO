"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);
  const formContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation for the section wrapper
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
    }, sectionRef);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Animate form out
    gsap.to(formContainerRef.current, {
      opacity: 0,
      y: -20,
      duration: 0.4,
      onComplete: () => {
        setSubmitted(true);
        // Animate success in
        setTimeout(() => {
          if (successRef.current) {
            gsap.fromTo(successRef.current, 
              { opacity: 0, y: 20 }, 
              { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
            );
          }
        }, 50);
      }
    });
  };

  return (
    <section ref={sectionRef} id="contact" className="opacity-0 relative w-full bg-[#FFFFFF] pt-[140px] pb-[40px] px-[40px] md:px-[80px] border-t border-[rgba(79,70,229,0.08)]">
      
      {/* Top Section */}
      <div className="w-full max-w-[700px] mx-auto text-center">
        <div className="text-[9px] text-[#4F46E5] tracking-[0.35em] mb-6 uppercase">
          05 / LET'S CONNECT
        </div>
        
        <h2 className="text-[clamp(36px,5vw,64px)] font-bold text-[#1A1A2E] leading-[1.1] tracking-tight mb-6">
          Have an idea worth building?
        </h2>
        
        <p className="text-[15px] text-[#6B7280] leading-[1.8] max-w-[520px] mx-auto mb-[64px]">
          I'm open to collaborations, internships, research projects, and conversations about AI. If you're working on something ambitious — reach out.
        </p>
      </div>

      {/* Three Info Columns */}
      <div className="w-full max-w-[900px] mx-auto mb-[64px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] border-[0.5px] border-[rgba(79,70,229,0.1)] bg-[rgba(79,70,229,0.1)]">
          
          {/* Column 1 */}
          <div className="bg-[#FFFFFF] p-[32px_24px] text-center flex flex-col items-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <div className="text-[9px] text-[#4F46E5] tracking-[0.25em] mt-3 uppercase">BASED IN</div>
            <div className="text-[14px] text-[#1A1A2E] font-medium mt-1.5">Bhongir, Telangana · India</div>
          </div>
          
          {/* Column 2 */}
          <div className="bg-[#FFFFFF] p-[32px_24px] text-center flex flex-col items-center">
            <style>{`
              @keyframes pulse {
                0% { transform: scale(1); opacity: 1; }
                50% { transform: scale(1.5); opacity: 0.5; }
                100% { transform: scale(1); opacity: 1; }
              }
            `}</style>
            <div className="w-[6px] h-[6px] rounded-full bg-[#10B981] mb-2 relative" style={{ animation: 'pulse 2s infinite' }}></div>
            <div className="text-[9px] text-[#4F46E5] tracking-[0.25em] mt-3 uppercase">AVAILABILITY</div>
            <div className="text-[14px] text-[#1A1A2E] font-medium mt-1.5">Open to Opportunities</div>
          </div>
          
          {/* Column 3 */}
          <div className="bg-[#FFFFFF] p-[32px_24px] text-center flex flex-col items-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            <div className="text-[9px] text-[#4F46E5] tracking-[0.25em] mt-3 uppercase">RESPONSE TIME</div>
            <div className="text-[14px] text-[#1A1A2E] font-medium mt-1.5">Within 24 hours</div>
          </div>
          
        </div>
      </div>

      {/* Contact Form */}
      <div className="w-full max-w-[560px] mx-auto min-h-[350px] relative">
        {!submitted ? (
          <div ref={formContainerRef} className="w-full">
            <form onSubmit={handleSubmit} className="flex flex-col w-full pointer-events-auto">
              <input 
                type="text" 
                placeholder="YOUR NAME" 
                required
                className="w-full bg-transparent border-0 border-b border-[rgba(79,70,229,0.15)] focus:border-b-[#4F46E5] focus:outline-none focus:ring-0 p-[14px_0] text-[14px] font-mono text-[#1A1A2E] placeholder:text-[#6B7280] mb-[36px] transition-colors duration-200"
              />
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                required
                className="w-full bg-transparent border-0 border-b border-[rgba(79,70,229,0.15)] focus:border-b-[#4F46E5] focus:outline-none focus:ring-0 p-[14px_0] text-[14px] font-mono text-[#1A1A2E] placeholder:text-[#6B7280] mb-[36px] transition-colors duration-200"
              />
              
              <div className="relative mb-[36px]">
                <select 
                  required
                  className="w-full bg-transparent border-0 border-b border-[rgba(79,70,229,0.15)] focus:border-b-[#4F46E5] focus:outline-none focus:ring-0 p-[14px_0] text-[14px] font-mono text-[#1A1A2E] transition-colors duration-200 appearance-none rounded-none cursor-pointer"
                  style={{
                    backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%234F46E5' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right center',
                    backgroundSize: '16px'
                  }}
                  defaultValue=""
                >
                  <option value="" disabled className="text-[#6B7280]">SUBJECT</option>
                  <option value="COLLABORATION">COLLABORATION</option>
                  <option value="INTERNSHIP">INTERNSHIP</option>
                  <option value="RESEARCH PROJECT">RESEARCH PROJECT</option>
                  <option value="JUST SAYING HI">JUST SAYING HI</option>
                  <option value="OTHER">OTHER</option>
                </select>
              </div>

              <textarea 
                placeholder="TELL ME WHAT YOU'RE BUILDING..." 
                rows={5}
                required
                className="w-full bg-transparent border-0 border-b border-[rgba(79,70,229,0.15)] focus:border-b-[#4F46E5] focus:outline-none focus:ring-0 p-[14px_0] text-[14px] font-mono text-[#1A1A2E] placeholder:text-[#6B7280] mb-[36px] transition-colors duration-200 resize-y"
              />
              
              <div className="w-full flex justify-center">
                <MagneticButton className="w-full">
                  <button 
                    type="submit" 
                    className="w-full bg-[#4F46E5] text-white p-[16px] text-[12px] tracking-[0.25em] transition-colors duration-200 hover:bg-[#3730A3] uppercase"
                  >
                    SEND MESSAGE &rarr;
                  </button>
                </MagneticButton>
              </div>
            </form>
          </div>
        ) : (
          <div ref={successRef} className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-0">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mb-5">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            <div className="text-[20px] font-semibold text-[#1A1A2E] tracking-tight">
              MESSAGE RECEIVED.
            </div>
            <div className="text-[14px] text-[#6B7280] mt-2">
              I'll be in touch within 24 hours.
            </div>
          </div>
        )}
      </div>

      {/* Footer Row */}
      <div className="w-full max-w-[1200px] mx-auto mt-[80px] pt-[40px] border-t border-[rgba(79,70,229,0.08)] flex flex-row flex-wrap justify-between items-center gap-[20px]">
        <div className="text-[10px] text-[#6B7280] tracking-[0.15em]">
          &copy; 2026 Y. CHARAN
        </div>
        
        <div className="flex flex-row gap-[24px] pointer-events-auto">
          <a href="https://github.com/charanyarlagadda99-afk" target="_blank" rel="noreferrer" className="text-[10px] text-[#4F46E5] tracking-[0.15em] relative after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[1px] after:bg-[#4F46E5] after:transition-all after:duration-300 hover:after:w-full cursor-none">
            GITHUB &rarr;
          </a>
          <a href="https://www.linkedin.com/in/y-charan-487643318" target="_blank" rel="noreferrer" className="text-[10px] text-[#4F46E5] tracking-[0.15em] relative after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[1px] after:bg-[#4F46E5] after:transition-all after:duration-300 hover:after:w-full cursor-none">
            LINKEDIN &rarr;
          </a>
          <a href="mailto:charanyarlagadda99@gmail.com" className="text-[10px] text-[#4F46E5] tracking-[0.15em] relative after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[1px] after:bg-[#4F46E5] after:transition-all after:duration-300 hover:after:w-full cursor-none">
            EMAIL &rarr;
          </a>
        </div>

        <div className="text-[10px] text-[#6B7280] tracking-[0.15em]">
          EN &middot; TE &middot; KN &middot; HI &middot; DE
        </div>
      </div>

    </section>
  );
}
