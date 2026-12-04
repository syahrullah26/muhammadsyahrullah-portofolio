import React from "react";
import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { TechStack } from "@/components/TechStack";
import { GithubSection } from "@/components/GithubSection";
import { Projects } from "@/components/Projects";
import { Footer } from "@/components/footer";
import { HeaderLangToggle } from "@/components/HeaderLangToggle";

export const metadata: Metadata = {
  title: "Muhammad Syahrullah — Full-Stack Web Developer",
  description: "Portofolio Muhammad Syahrullah, IT Web Developer at Dewa United.",
};

export default function PortfolioPage() {
  return (
    <main className="bg-[#FFFDD0] text-[#4B3621] min-h-screen font-sans selection:bg-[#4C9A2A]/30 selection:text-[#4B3621]">
      {/* Editorial Header bar */}
      <header className="sticky top-0 z-50 h-[76px] bg-[#FFFDD0] border-b border-[#4B362129] px-6 md:px-12 flex items-center justify-between max-w-[1280px] mx-auto backdrop-blur-md">
        <a href="#" className="font-mono text-sm tracking-wider font-bold text-[#4B3621]">
          MUHAMMAD SYAHRULLAH
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-[#4B3621B3]">
          <a href="#about" className="hover:text-[#4C9A2A] transition-colors">About</a>
          <a href="#experience" className="hover:text-[#4C9A2A] transition-colors">Experience</a>
          <a href="#projects" className="hover:text-[#4C9A2A] transition-colors">Projects</a>
          <a href="#stack" className="hover:text-[#4C9A2A] transition-colors">Capabilities</a>
          <a href="#contact" className="hover:text-[#4C9A2A] transition-colors">Contact</a>
        </nav>
        <div className="flex items-center gap-4">
          <HeaderLangToggle />
          <a
            href="#contact"
            className="hidden sm:inline-flex px-4 py-2 rounded-lg bg-[#4B3621] text-[#FFFDD0] text-xs font-mono uppercase tracking-wider hover:bg-[#3A2919] transition-all"
          >
            Get in Touch
          </a>
        </div>
      </header>

      <Hero />
      <About />
      <Experience />
      <Projects />
      <TechStack />
      <GithubSection />
      <Footer />
    </main>
  );
}
