"use client";

import React from "react";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="w-full pt-12 transition-colors duration-300">
      <div className="grid md:grid-cols-[350px_1fr] gap-8 items-start max-w-5xl mx-auto">
        
        {/* Left Side: Photo Frame Container */}
        <div className="relative group mx-auto md:mx-0">
          <div className="w-[300px] h-[350px] rounded-3xl bg-slate-100 dark:bg-[#0b1324] border border-slate-200 dark:border-slate-800/90 shadow-2xl flex flex-col items-center justify-center overflow-hidden transition-all duration-300 group-hover:border-amber-500/30">
            <Image 
              src="/dcharan.jpg" 
              alt="Charan Gowda D" 
              width={300}
              height={350}
              className="w-full h-full object-cover rounded-3xl"
              priority
            />
          </div>
          
          {/* Portfolio Branding Badge - Cleaned up to show only ECE Engineer */}
          <div className="absolute -bottom-3 -right-3 bg-white dark:bg-[#0b1324] border border-slate-200 dark:border-slate-800 p-3 rounded-2xl shadow-xl z-10 text-left">
            <h4 className="text-xs font-bold text-amber-600 dark:text-amber-500 uppercase tracking-wider">ECE Engineer</h4>
          </div>
        </div>

        {/* Right Side: Narrative Details with Dynamic Theme Text Contrast */}
        <div className="space-y-6 text-left">
          <span className="inline-block px-2.5 py-1 text-[11px] font-mono font-bold tracking-wider uppercase rounded-md bg-slate-100 dark:bg-[#1e293b] text-amber-600 dark:text-amber-400 border border-slate-200 dark:border-slate-800">
            About Me
          </span>

          {/* Heading with fixed Light & Dark contrast tokens */}
          <div className="space-y-3">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
              Transforming Complex <span className="text-amber-500 dark:text-amber-400">ECE Concepts</span> into <br />
              Modern <span className="text-amber-500 dark:text-amber-400">Real-Time</span> Applications.
            </h1>
            <p className="text-xs font-mono tracking-widest text-amber-600 dark:text-amber-400 font-bold uppercase mt-1">
              Bridging Architecture & Ecosystems
            </p>
          </div>

          {/* Core Body Paragraphs */}
          <div className="space-y-5 text-slate-700 dark:text-slate-300 font-normal leading-relaxed text-[15px] md:text-base">
            <p>
              My foundation in <strong className="text-slate-900 dark:text-white font-semibold">Electronics and Communication Engineering</strong> provides me with a rigorous approach to system design, allowing me to view technology through both physical and digital lenses. I have spent my academic journey analyzing complex circuit dynamics, debugging signal paths, and writing firmware, while simultaneously developing a strong command over modern, scalable web architectures.
            </p>
            <p>
              My engineering experience spans from configuring embedded logic modules to building full-stack applications with high performance and clean code principles. I am driven by the challenge of connecting robust backend systems with seamless interfaces, aiming to design efficient, cohesive digital solutions that bridge the gap between low-level hardware intelligence and high-level software ecosystems.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}