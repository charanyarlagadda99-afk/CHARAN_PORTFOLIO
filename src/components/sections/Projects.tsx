"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, MeshDistortMaterial } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    num: "001",
    name: "VAANI",
    tag: "AI EMERGENCY DISPATCH",
    desc: "Real-time multilingual voice pipeline for India's 112 helpline. Sub-200ms latency across 8 languages. 3 live dashboards. Dispatch brief generated in under 30 seconds.",
    stack: ["LiveKit", "Murf Falcon TTS", "Deepgram Nova-3", "Groq", "Qwen"],
    status: "DEPLOYED",
    github: "https://github.com/charanyarlagadda99-afk",
    type: "torusKnot"
  },
  {
    num: "002",
    name: "POLYLINGUA AI",
    tag: "MULTILINGUAL VOICE ASSISTANT",
    desc: "Offline voice assistant for 5 Indian languages — zero internet required. Web version supports 40+ languages with Firebase auth and ₹299/mo freemium model.",
    stack: ["Llama 3 8B", "Ollama", "Whisper STT", "Firebase"],
    status: "LIVE",
    github: "https://github.com/charanyarlagadda99-afk",
    type: "icosahedron"
  },
  {
    num: "003",
    name: "SEMANTIC SEARCH ENGINE",
    tag: "RAG PIPELINE",
    desc: "Hybrid retrieval on Flipkart product reviews. BM25 + FAISS + Reciprocal Rank Fusion + Cross-Encoder reranking. Evaluated with Precision@K, MRR, NDCG.",
    stack: ["FAISS", "BM25", "Cross-Encoder", "RAG"],
    status: "COMPLETE",
    github: "https://github.com/charanyarlagadda99-afk",
    type: "octahedron"
  },
  {
    num: "004",
    name: "VECTOR SEARCH PIPELINE",
    tag: "END-TO-END RAG",
    desc: "Semantic search on Amazon Fine Food Reviews. Embeddings + FAISS retrieval + LLM generation. Full EDA with distribution analysis.",
    stack: ["FAISS", "Semantic Embeddings", "LLM Generation"],
    status: "COMPLETE",
    github: "https://github.com/charanyarlagadda99-afk",
    type: "cube"
  },
  {
    num: "005",
    name: "AI PRODUCT STUDIO",
    tag: "E-COMMERCE IMAGE GENERATOR",
    desc: "E-commerce product image generator with 7 expert prompt profiles and 5 photography presets. Stable Diffusion v1.5 + Qwen 2.5 classifier. img2img editing via Gradio.",
    stack: ["Stable Diffusion", "Qwen 2.5", "Gradio"],
    status: "COMPLETE",
    github: "https://github.com/charanyarlagadda99-afk",
    type: "sphere"
  }
];

function Shape({ type, isHovered }: { type: string, isHovered: boolean }) {
  const meshRef = useRef<any>(null);
  const materialColor = isHovered ? "#6366F1" : "#4F46E5";

  useFrame((state, delta) => {
    if (meshRef.current) {
      const speed = isHovered ? 2 : 0.5;
      meshRef.current.rotation.x += delta * 0.2 * speed;
      meshRef.current.rotation.y += delta * 0.3 * speed;
    }
  });

  if (type === "torusKnot") {
    // Sound Wave (VAANI)
    return (
      <group>
        {Array.from({ length: 15 }).map((_, i) => {
          const x = (i - 7) * 0.2;
          return (
            <SoundBar key={i} x={x} index={i} isHovered={isHovered} color={materialColor} />
          );
        })}
      </group>
    );
  }

  if (type === "icosahedron") {
    // Globe (POLYLINGUA)
    return (
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.2, 16, 16]} />
        <meshBasicMaterial color={materialColor} wireframe />
      </mesh>
    );
  }

  if (type === "octahedron") {
    // Knowledge Graph (SEMANTIC SEARCH)
    return (
      <group ref={meshRef}>
        <mesh>
          <icosahedronGeometry args={[1.2, 1]} />
          <meshBasicMaterial color={materialColor} wireframe transparent opacity={0.4} />
        </mesh>
        {Array.from({ length: 12 }).map((_, i) => (
          <mesh key={i} position={[
            Math.sin(i * Math.PI / 6) * 1.2,
            Math.cos(i * Math.PI / 6) * 1.2,
            Math.sin(i * Math.PI / 3) * 0.5
          ]}>
            <sphereGeometry args={[0.08, 8, 8]} />
            <meshBasicMaterial color={materialColor} />
          </mesh>
        ))}
      </group>
    );
  }

  if (type === "cube") {
    // Vector Space (VECTOR SEARCH)
    return (
      <group ref={meshRef}>
        <mesh>
          <boxGeometry args={[2, 2, 2]} />
          <meshBasicMaterial color={materialColor} wireframe transparent opacity={0.2} />
        </mesh>
        <points>
          <bufferGeometry>
            <bufferAttribute 
              attach="attributes-position"
              count={100}
              args={[new Float32Array(300).map(() => (Math.random() - 0.5) * 2), 3]}
            />
          </bufferGeometry>
          <pointsMaterial color={materialColor} size={0.05} />
        </points>
      </group>
    );
  }

  if (type === "sphere") {
    // Rendering Frame (AI PRODUCT STUDIO)
    return (
      <group ref={meshRef}>
        <mesh>
          <boxGeometry args={[1.8, 1.8, 1.8]} />
          <meshBasicMaterial color={materialColor} wireframe />
        </mesh>
        <mesh>
          <boxGeometry args={[1.2, 1.2, 1.2]} />
          <meshBasicMaterial color={materialColor} wireframe transparent opacity={0.5} />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.5, 0]} />
          <meshBasicMaterial color={materialColor} />
        </mesh>
      </group>
    );
  }

  return null;
}

function SoundBar({ x, index, isHovered, color }: { x: number, index: number, isHovered: boolean, color: string }) {
  const barRef = useRef<any>(null);
  
  useFrame((state) => {
    if (barRef.current) {
      const speed = isHovered ? 8 : 3;
      const scaleY = 0.2 + Math.abs(Math.sin(state.clock.elapsedTime * speed + index * 0.5)) * 1.5;
      barRef.current.scale.y = scaleY;
    }
  });

  return (
    <mesh ref={barRef} position={[x, 0, 0]}>
      <boxGeometry args={[0.1, 1, 0.1]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

function ProjectItem({ project, index }: { project: any, index: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const tagDescRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [pixelRatio, setPixelRatio] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setPixelRatio(Math.min(window.devicePixelRatio, 2));
    setIsMobile(window.innerWidth <= 768);

    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        }
      });

      gsap.set(nameRef.current, { x: -40, opacity: 0 });
      if (tagDescRef.current) gsap.set(tagDescRef.current.children, { y: 20, opacity: 0 });
      gsap.set(canvasRef.current, { scale: 0.5, opacity: 0 });

      tl.to(nameRef.current, { x: 0, opacity: 1, duration: 0.7 })
        .to(tagDescRef.current ? tagDescRef.current.children : [], { y: 0, opacity: 1, stagger: 0.1, duration: 0.5 }, "-=0.3")
        .to(canvasRef.current, { scale: 1, opacity: 1, duration: 0.8 }, "-=0.6");

    }, containerRef);

    return () => {
      window.removeEventListener("resize", handleResize);
      ctx.revert();
    };
  }, []);

  const isEven = index % 2 === 1;

  return (
    <div 
      ref={containerRef} 
      className="project-item w-full min-h-screen flex items-center justify-center px-[clamp(24px,6vw,120px)] py-[120px]"
    >
      <div className={`w-full max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-24 ${isEven ? 'md:flex-row-reverse' : ''}`}>
        <div 
          ref={textRef} 
          className="w-full md:w-[45%] flex flex-col justify-center z-10"
        >
        <div className="text-[10px] text-[#4F46E5] tracking-[0.3em] mb-4">
          PRJ / {project.num}
        </div>
        
        <h3 ref={nameRef} className="text-[clamp(32px,5vw,64px)] font-bold text-[#1A1A2E] leading-[1.1] tracking-[-0.02em] mb-4 uppercase">
          {project.name}
        </h3>
        
        <div ref={tagDescRef} className="flex flex-col">
          <div className="text-[10px] uppercase text-[#4F46E5] opacity-60 tracking-[0.25em] mb-6">
            {project.tag}
          </div>
          
          <p className="text-[15px] text-[#4B5563] leading-[1.8] max-w-[440px] mb-6">
            {project.desc}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-6 max-w-[440px]">
            {project.stack.map((s: string, i: number) => (
              <span key={i} className="border border-[#4F46E5] border-opacity-30 px-[10px] py-[3px] text-[10px] text-[#4F46E5]">
                {s}
              </span>
            ))}
          </div>
          
          <div className="flex items-center gap-6">
            <div className="bg-[#4F46E5] text-white text-[9px] px-3 py-1 tracking-wider">
              {project.status}
            </div>
            
            <a href="#" className="text-[11px] tracking-[0.2em] text-[#4F46E5] hover:underline pointer-events-auto cursor-none">
              VIEW PROJECT &rarr;
            </a>
            
            <a href={project.github} target="_blank" rel="noreferrer" className="text-[11px] tracking-[0.2em] text-[#4F46E5] hover:underline pointer-events-auto cursor-none">
              GITHUB &rarr;
            </a>
          </div>
        </div>
      </div>

      <div 
        ref={canvasRef} 
        className="w-full md:w-1/2 h-[40vh] md:h-[60vh] relative flex items-center justify-center mt-12 md:mt-0"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {isMobile ? (
          <div className="w-[200px] h-[200px] bg-[#4F46E5] opacity-10 rounded-full" />
        ) : (
          <div className="absolute inset-0 max-w-[500px] max-h-[500px] mx-auto my-auto rounded-[12px] overflow-hidden bg-white shadow-[0_20px_40px_rgba(26,26,46,0.08)]">
            <Canvas camera={{ position: [0, 0, 4] }} dpr={pixelRatio}>
              <ambientLight intensity={0.5} />
              <directionalLight position={[10, 10, 10]} intensity={1} />
              <Shape type={project.type} isHovered={isHovered} />
            </Canvas>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}

export function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="work" className="w-full bg-[#FFFFFF] overflow-x-hidden relative">
      {projects.map((proj, i) => (
        <ProjectItem key={i} project={proj} index={i} />
      ))}
    </section>
  );
}
