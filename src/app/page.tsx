import { Nav } from "@/components/ui/Nav";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="relative bg-[#FFFFFF]">
      <CustomCursor />
      <Nav />
      <Hero />
      <div className="w-full h-[1px] bg-[rgba(79,70,229,0.06)]" />
      <About />
      <div className="w-full h-[1px] bg-[rgba(79,70,229,0.06)]" />
      <Projects />
      <div className="w-full h-[1px] bg-[rgba(79,70,229,0.06)]" />
      <Skills />
      <div className="w-full h-[1px] bg-[rgba(79,70,229,0.06)]" />
      <Contact />
    </main>
  );
}
