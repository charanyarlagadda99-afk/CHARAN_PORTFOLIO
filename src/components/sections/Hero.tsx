"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, ScrollTrigger);

function ParticleSphere() {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate particles
  const { positions, colors } = useMemo(() => {
    const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;
    const count = isMobile ? 800 : 3000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const color1 = new THREE.Color("#4F46E5");
    const color2 = new THREE.Color("#C7C7E8");

    for (let i = 0; i < count; i++) {
      // Spherical coordinates
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      const r = 2.2;

      positions[i * 3] = r * Math.cos(theta) * Math.sin(phi);
      positions[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const isColor1 = Math.random() < 0.3;
      const c = isColor1 ? color1 : color2;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    return { positions, colors };
  }, []);

  useFrame(() => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.001;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.012}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 0.4;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 0.4;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.x += (mouse.current.y - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y += (mouse.current.x - groupRef.current.rotation.y) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <ParticleSphere />
    </group>
  );
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  
  const [pixelRatio, setPixelRatio] = useState(1);

  useEffect(() => {
    setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const ctx = gsap.context(() => {
      // 1. Canvas opacity 0→1, duration 1.2s
      gsap.to(canvasContainerRef.current, { opacity: 1, duration: 1.2 });
      
      // 2. Label: opacity 0→1, y: -10→0, duration 0.6s, delay 0.8s
      gsap.fromTo(labelRef.current, 
        { opacity: 0, y: -10 }, 
        { opacity: 1, y: 0, duration: 0.6, delay: 0.8 }
      );
      
      // 3. Name: each character splits and animates in with SplitText, stagger 0.05s, blur 8px→0, opacity 0→1, delay 1.0s
      if (nameRef.current) {
        const split = new SplitText(nameRef.current, { type: "chars" });
        gsap.fromTo(split.chars, 
          { opacity: 0, filter: "blur(8px)" }, 
          { opacity: 1, filter: "blur(0px)", stagger: 0.05, duration: 0.8, delay: 1.0, onComplete: () => split.revert() }
        );
      }
      
      // 4. Subtitle: opacity 0→1, delay 1.6s
      gsap.fromTo(subtitleRef.current, { opacity: 0 }, { opacity: 1, duration: 0.8, delay: 1.6 });
      
      // 5. CTA: opacity 0→1, y: 10→0, delay 1.9s
      gsap.fromTo(ctaRef.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.8, delay: 1.9 });
      
      // 6. Scroll indicator: opacity 0→1, delay 2.2s
      gsap.fromTo(scrollIndicatorRef.current, { opacity: 0 }, { opacity: 1, duration: 0.8, delay: 2.2 });

      // On scroll: sphere slowly scales down from 1.0 to 0.3 as user scrolls past hero
      gsap.to(canvasContainerRef.current, {
        scale: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        }
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-screen bg-[#FFFFFF] overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#F0F0FF_0%,#FFFFFF_100%)] z-0" />
      
      <div ref={canvasContainerRef} className="absolute inset-0 z-0 opacity-0">
        <Canvas 
          camera={{ position: [0, 0, 5], fov: 60 }} 
          dpr={pixelRatio}
          gl={{ antialias: true, alpha: true }}
        >
          <Scene />
        </Canvas>
      </div>
      
      {/* HTML Layer */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-16 pointer-events-none text-center md:text-left w-full max-w-[1200px] px-[40px] md:px-[80px]">
        
        {/* Photo Section */}
        <div className="order-1 md:order-2 w-[160px] md:w-[260px] flex justify-center items-center relative">
          <style>{`
            @keyframes float { 
              0%,100% { transform: translateY(0px) } 
              50% { transform: translateY(-12px) } 
            }
            @keyframes orbit { 
              from { transform: rotate(0deg) translateX(130px) rotate(0deg) } 
              to { transform: rotate(360deg) translateX(130px) rotate(-360deg) } 
            }
            @media (max-width: 768px) {
              @keyframes orbit { 
                from { transform: rotate(0deg) translateX(100px) rotate(0deg) } 
                to { transform: rotate(360deg) translateX(100px) rotate(-360deg) } 
              }
            }
          `}</style>
          <div className="relative w-[160px] h-[160px] md:w-[220px] md:h-[220px]">
            <div className="relative w-full h-full" style={{ animation: 'float 4s ease-in-out infinite' }}>
              <div 
                className="w-full h-full rounded-full bg-center bg-cover border-[2px] border-[rgba(79,70,229,0.25)] transition-all duration-400 pointer-events-auto"
                style={{
                  backgroundImage: 'url("/PROF_PIC_2.png")',
                  filter: 'grayscale(10%) contrast(1.05)',
                  boxShadow: '0 0 0 8px rgba(79,70,229,0.06), 0 0 0 16px rgba(79,70,229,0.03)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.filter = 'grayscale(0%) contrast(1.05)';
                  e.currentTarget.style.borderColor = 'rgba(79,70,229,0.6)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.filter = 'grayscale(10%) contrast(1.05)';
                  e.currentTarget.style.borderColor = 'rgba(79,70,229,0.25)';
                }}
              />
              
              <div className="absolute top-1/2 left-1/2 w-[5px] h-[5px] bg-[#4F46E5] rounded-full opacity-40 -mt-[2.5px] -ml-[2.5px]" style={{ animation: 'orbit 8s linear infinite' }} />
              <div className="absolute top-1/2 left-1/2 w-[5px] h-[5px] bg-[#4F46E5] rounded-full opacity-40 -mt-[2.5px] -ml-[2.5px]" style={{ animation: 'orbit 12s linear infinite', animationDelay: '-4s' }} />
              <div className="absolute top-1/2 left-1/2 w-[5px] h-[5px] bg-[#4F46E5] rounded-full opacity-40 -mt-[2.5px] -ml-[2.5px]" style={{ animation: 'orbit 16s linear infinite', animationDelay: '-8s' }} />
            </div>
          </div>
        </div>

        {/* Text Section */}
        <div className="order-2 md:order-1 flex-1 flex flex-col items-center md:items-start text-center md:text-left">
          <div 
            ref={labelRef} 
            className="text-[10px] tracking-[0.4em] text-[#4F46E5] opacity-70 mb-2"
          >
            BUILDING THE FUTURE
          </div>
          
          <h1 
            ref={nameRef} 
            className="text-[clamp(48px,8vw,96px)] font-bold text-[#1A1A2E] tracking-[0.08em] leading-none"
          >
            Y. CHARAN
          </h1>
          
          <p 
            ref={subtitleRef} 
            className="text-[14px] text-[#6B7280] tracking-[0.2em] mt-[12px]"
          >
            AI Engineer · Aspiring Entrepreneur · Builder
          </p>
          
          <a 
            ref={ctaRef} 
            href="#work" 
            className="mt-8 border border-[#4F46E5] text-[#4F46E5] px-[28px] py-[10px] text-[11px] tracking-[0.2em] transition-colors duration-300 hover:bg-[#4F46E5] hover:text-white pointer-events-auto cursor-none"
          >
            VIEW MY WORK &darr;
          </a>
        </div>
      </div>

      <div ref={scrollIndicatorRef} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none">
        <div className="w-[4px] h-[4px] bg-[#4F46E5] rounded-full animate-bounce mb-2" />
        <span className="text-[8px] text-[#4F46E5] tracking-[0.2em]">SCROLL</span>
      </div>
    </section>
  );
}
