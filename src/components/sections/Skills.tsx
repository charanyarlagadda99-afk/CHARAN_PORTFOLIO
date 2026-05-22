"use client";

import { useEffect, useRef, useState, useMemo } from "react";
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

function Constellation() {
  const groupRef = useRef<THREE.Group>(null);
  
  // Create points and lines
  const { points, linesGeometry } = useMemo(() => {
    const numPoints = 40;
    const positions = new Float32Array(numPoints * 3);
    const pts: THREE.Vector3[] = [];
    
    // Spread in a large area, Z is shallow
    for(let i=0; i<numPoints; i++) {
      const x = (Math.random() - 0.5) * 20;
      const y = (Math.random() - 0.5) * 20;
      const z = (Math.random() - 0.5) * 5;
      positions[i*3] = x;
      positions[i*3+1] = y;
      positions[i*3+2] = z;
      pts.push(new THREE.Vector3(x, y, z));
    }
    
    // Connect nearby points
    const linePositions: number[] = [];
    for(let i=0; i<numPoints; i++) {
      for(let j=i+1; j<numPoints; j++) {
        if(pts[i].distanceTo(pts[j]) < 3.5) { // increased threshold since area is larger
          linePositions.push(pts[i].x, pts[i].y, pts[i].z);
          linePositions.push(pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }
    
    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    
    return { points: positions, linesGeometry: linesGeo };
  }, []);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.z += 0.0005;
      groupRef.current.rotation.x += 0.0002;
    }
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={points.length/3} args={[points, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.06} color="#4F46E5" transparent opacity={0.2} />
      </points>
      <lineSegments geometry={linesGeometry}>
        <lineBasicMaterial color="#4F46E5" transparent opacity={0.06} />
      </lineSegments>
    </group>
  );
}

function ProgressRing({ targetProgress, startAnim }: { targetProgress: number, startAnim: boolean }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const [currentProgress, setCurrentProgress] = useState(0);
  
  useFrame((state, delta) => {
    if (materialRef.current && startAnim) {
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

function SkillCard({ skill, index, startAnim }: { skill: typeof skills[0], index: number, startAnim: boolean }) {
  const [displayPct, setDisplayPct] = useState(0);

  useEffect(() => {
    if (startAnim) {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: skill.pct,
        duration: 1.5,
        ease: "power2.out",
        onUpdate: () => {
          setDisplayPct(Math.round(obj.val));
        }
      });
    }
  }, [startAnim, skill.pct]);

  return (
    <div className="skill-card bg-[rgba(255,255,255,0.8)] backdrop-blur-md border-[0.5px] border-[#4F46E5] border-opacity-15 p-[32px] flex flex-col items-center justify-between opacity-0 translate-y-[30px] relative z-10">
      <div className="text-[16px] font-bold text-[#1A1A2E] w-full text-center mb-6 uppercase tracking-wider">
        {skill.name}
      </div>
      
      <div className="relative w-[120px] h-[120px] mb-8">
        <div className="absolute inset-0">
          <Canvas camera={{ position: [0, 0, 2.5] }} dpr={Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 2)}>
            <ProgressRing targetProgress={skill.pct} startAnim={startAnim} />
          </Canvas>
        </div>
        <div className="absolute inset-0 flex items-center justify-center text-[20px] font-bold text-[#1A1A2E]">
          {displayPct}%
        </div>
      </div>
      
      <div className="text-[11px] text-[#6B7280] text-center uppercase tracking-widest leading-relaxed h-[40px] flex items-center justify-center">
        {skill.list}
      </div>
    </div>
  );
}

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [startAnim, setStartAnim] = useState(false);
  const [pixelRatio, setPixelRatio] = useState(1);

  useEffect(() => {
    setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const ctx = gsap.context(() => {
      // 1. Entrance animation for the section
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

      // 2. Trigger for skill cards & arcs
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top 70%",
        onEnter: () => {
          // Add a 300ms delay to ensure canvas is ready
          setTimeout(() => {
            setStartAnim(true);
            gsap.to(".skill-card", {
              opacity: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.1,
              ease: "power2.out"
            });
          }, 300);
        }
      });
    }, containerRef);
    
    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="opacity-0 relative w-full bg-[#FFFFFF] py-[140px] px-[40px] md:px-[80px] border-t border-[rgba(79,70,229,0.08)] overflow-hidden">
      
      {/* Constellation Background */}
      <div className="absolute inset-0 z-0">
        <Canvas 
          orthographic 
          camera={{ zoom: 50, position: [0, 0, 100] }} 
          dpr={pixelRatio}
        >
          <Constellation />
        </Canvas>
      </div>

      <div ref={containerRef} className="max-w-[1200px] mx-auto relative z-10 pointer-events-none">
        <div className="mb-20 text-center md:text-left">
          <div className="text-[9px] text-[#4F46E5] tracking-[0.3em] mb-4">
            04 / SKILLS
          </div>
          <h2 className="text-[clamp(32px,5vw,56px)] font-bold text-[#1A1A2E] leading-none">
            THE ARSENAL
          </h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pointer-events-auto">
          {skills.map((skill, i) => (
            <SkillCard key={i} skill={skill} index={i} startAnim={startAnim} />
          ))}
        </div>
      </div>
    </section>
  );
}
