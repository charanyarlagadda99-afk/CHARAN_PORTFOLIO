"use client";

import { useState, useEffect } from "react";
import { Nav } from "@/components/ui/Nav";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";
import { Preloader } from "@/components/ui/Preloader";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

export default function Home() {
  const [showContent, setShowContent] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // If preloader was already shown, show content immediately
    if (sessionStorage.getItem("preloader_shown")) {
      setShowContent(true);
    }
  }, []);

  if (!isClient) {
    return <main className="relative bg-[#FFFFFF] min-h-screen" />;
  }

  const shouldShowPreloader = !sessionStorage.getItem("preloader_shown") && !showContent;

  return (
    <main className="relative bg-[#FFFFFF]">
      <CustomCursor />
      
      {/* Show preloader. It will call onComplete when done */}
      {shouldShowPreloader && (
        <Preloader onComplete={() => setShowContent(true)} />
      )}
      
      {showContent && (
        <>
          <ScrollProgress />
          <Nav />
          <Hero />
          <div className="w-full h-[1px] bg-[rgba(79,70,229,0.06)] m-0" />
          <About />
          <div className="w-full h-[1px] bg-[rgba(79,70,229,0.06)] m-0" />
          <Projects />
          <div className="w-full h-[1px] bg-[rgba(79,70,229,0.06)] m-0" />
          <Skills />
          <div className="w-full h-[1px] bg-[rgba(79,70,229,0.06)] m-0" />
          <Contact />
        </>
      )}
    </main>
  );
}
