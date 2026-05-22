"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: "AI / ML", pct: 85, list: "Python, TensorFlow, Llama, Whisper, FAISS" },
  { name: "VOICE SYSTEMS", pct: 80, list: "LiveKit, Deepgram, Murf TTS, WebRTC" },
  { name: "BACKEND", pct: 75, list: "Node.js, FastAPI, REST APIs, Firebase" },
  { name: "FRONTEND", pct: 70, list: "React, Next.js, TypeScript, Tailwind" },
  { name: "DATA ENGINEERING", pct: 78, list: "RAG, Vector DBs, BM25, Embeddings" },
  { name: "TOOLS / INFRA", pct: 72, list: "Docker, Git, Vercel, Gradio, Ollama" }
];

function ProgressRing({ targetProgress, startAnim }: { targetProgress: number, startAnim: boolean }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const [currentProgress, setCurrentProgress] = useState(0);
  
  useFrame((state, delta) => {
    if (materialRef.current && startAnim) {
      // Lerp progress
      materialRef.current.uniforms.uProgress.value = THREE.MathUtils.lerp(
        materialRef.current.uniforms.uProgress.value,
        targetProgress / 100,
        delta * 2
      );
    }
  });

  return (
    <mesh>
      <ringGeometry args={[0.85, 1, 64]} />
      <shaderMaterial
        ref={materialRef}
        transparent
        uniforms={{
          uProgress: { value: 0 },
          uColorBg: { value: new THREE.Color("#E8E8F0") },
          uColorProgress: { value: new THREE.Color("#4F46E5") }
        }}
        vertexShader={`
          varying vec2 vUv;
          varying vec3 vPosition;
          void main() {
            vUv = uv;
            vPosition = position;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          varying vec2 vUv;
          varying vec3 vPosition;
          uniform float uProgress;
          uniform vec3 uColorBg;
          uniform vec3 uColorProgress;
          
          #define PI 3.14159265359

          void main() {
            float angle = atan(vPosition.x, vPosition.y);
            float normalizedAngle = angle / (2.0 * PI);
            if (normalizedAngle < 0.0) normalizedAngle += 1.0;
            
            if (normalizedAngle <= uProgress) {
              gl_FragColor = vec4(uColorProgress, 1.0);
            } else {
              gl_FragColor = vec4(uColorBg, 1.0);
            }
          }
        `}
      />
    </mesh>
  );
}

function SkillCard({ skill, index, startAnim }: { skill: any, index: number, startAnim: boolean }) {
  const [displayPct, setDisplayPct] = useState(0);

  useEffect(() => {
    if (startAnim) {
      gsap.to({ val: 0 }, {
        val: skill.pct,
        duration: 1.5,
        ease: "power2.out",
        onUpdate: function() {
          setDisplayPct(Math.round(this.targets()[0].val));
        }
      });
    }
  }, [startAnim, skill.pct]);

  return (
    <div className="skill-card bg-[#FFFFFF] border-[0.5px] border-[#4F46E5] border-opacity-15 p-[28px] flex flex-col items-center justify-between opacity-0 translate-y-[30px]">
      <div className="text-[16px] font-semibold text-[#1A1A2E] w-full text-center mb-6 uppercase">
        {skill.name}
      </div>
      
      <div className="relative w-[120px] h-[120px] mb-6">
        <div className="absolute inset-0">
          <Canvas camera={{ position: [0, 0, 2.5] }} dpr={Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 2)}>
            <ProgressRing targetProgress={skill.pct} startAnim={startAnim} />
          </Canvas>
        </div>
        <div className="absolute inset-0 flex items-center justify-center text-[18px] font-bold text-[#1A1A2E]">
          {displayPct}%
        </div>
      </div>
      
      <div className="text-[10px] text-[#6B7280] text-center uppercase tracking-widest leading-relaxed">
        {skill.list}
      </div>
    </div>
  );
}

export function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [startAnim, setStartAnim] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top 70%",
        onEnter: () => {
          setStartAnim(true);
          gsap.to(".skill-card", {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out"
          });
        }
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full bg-[#FFFFFF] py-[120px] px-[40px] md:px-[80px]">
      <div className="max-w-[1200px] mx-auto">
        <div className="mb-16">
          <div className="text-[9px] text-[#4F46E5] tracking-[0.3em] mb-4">
            04 / SKILLS
          </div>
          <h2 className="text-[clamp(32px,5vw,56px)] font-bold text-[#1A1A2E] leading-none">
            THE ARSENAL
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => (
            <SkillCard key={i} skill={skill} index={i} startAnim={startAnim} />
          ))}
        </div>
      </div>
    </section>
  );
}
