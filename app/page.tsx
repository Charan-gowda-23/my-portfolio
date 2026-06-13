import React from "react";
import Navbar from "../components/navbar";
import About from "../components/sections/About";
import Education from "../components/sections/Education"; // 1. Clean import added here
import Skills from "../components/sections/Skills";
import Experience from "../components/sections/Experience";
import { ProjectSection } from "../components/sections/Project";
import Contact from "../components/sections/contact";

export default function Home() {
  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-slate-50 dark:bg-[#030712] text-slate-900 dark:text-white px-6 py-16 md:px-12 max-w-5xl mx-auto space-y-28 selection:bg-amber-500/20 selection:text-amber-500 transition-colors duration-300">
        <About />
        <Education /> {/* 2. Placed perfectly right after About */}
        <Skills />
        <Experience />
        <ProjectSection />
        <Contact />
      </main>
    </>
  );
}