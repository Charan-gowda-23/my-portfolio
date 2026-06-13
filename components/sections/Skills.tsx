"use client";

import React, { useState } from "react";
import { Cpu, Code2, HardDrive, Network, Terminal, Globe, Server, Cloud } from "lucide-react";

export default function Skills() {
  const [activeTab, setActiveTab] = useState<"hardware" | "software">("hardware");

  const hardwareCards = [
    { title: "VLSI Design", tag: "CIRCUIT", desc: "CMOS, Verilog, IC Layout", icon: <Cpu size={20} /> },
    { title: "Embedded Systems", tag: "CORE", desc: "ARM, AVR, RTOS", icon: <Terminal size={20} />, isActive: true },
    { title: "PCB Design", tag: "LAYOUT", desc: "KiCad, Fabrication", icon: <HardDrive size={20} /> },
    { title: "IoT Architectures", tag: "NETWORK", desc: "MQTT, Sensor Networks", icon: <Network size={20} /> },
  ];

  const softwareCards = [
    { title: "Frontend", desc: ["React.js", "Next.js", "TypeScript", "Tailwind"], icon: <Globe size={20} /> },
    { title: "Backend", desc: ["Node.js", "Express.js", "MongoDB", "MySQL"], icon: <Server size={20} /> },
    { title: "Cloud & DevOps", desc: ["AWS", "Docker", "Git", "Vercel"], icon: <Cloud size={20} /> },
  ];

  return (
    <section id="skills" className="w-full pt-16 transition-colors duration-300">
      <div className="max-w-5xl mx-auto text-center space-y-10">
        
        {/* Upgraded Professional Headings */}
        <div className="space-y-3">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
            Technical <span className="text-amber-500 dark:text-amber-400">Expertise</span>
          </h2>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-normal">
            An integrated framework spanning physical silicon architectures and modern digital ecosystems.
          </p>
        </div>

        {/* Tab Toggle Controls */}
        <div className="flex justify-center">
          <div className="flex bg-slate-100 dark:bg-slate-900/90 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-inner">
            <button
              onClick={() => setActiveTab("hardware")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold tracking-wide transition-all ${
                activeTab === "hardware"
                  ? "bg-white dark:bg-[#0b1324] text-amber-500 dark:text-amber-400 shadow-md border border-slate-200/50 dark:border-slate-800"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              <Cpu size={16} />
              Hardware
            </button>
            <button
              onClick={() => setActiveTab("software")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold tracking-wide transition-all ${
                activeTab === "software"
                  ? "bg-white dark:bg-[#0b1324] text-amber-500 dark:text-amber-400 shadow-md border border-slate-200/50 dark:border-slate-800"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              <Code2 size={16} />
              Software
            </button>
          </div>
        </div>

        {/* Dynamic Cards Container */}
        <div className="mt-6">
          {activeTab === "hardware" ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {hardwareCards.map((card, idx) => (
                <div
                  key={idx}
                  className={`relative p-6 rounded-2xl border text-left flex flex-col justify-between min-h-[180px] transition-all duration-300 shadow-xl ${
                    card.isActive
                      ? "bg-[#0b1324] border-amber-500/40 shadow-amber-500/5" 
                      : "bg-white dark:bg-[#0b1324]/40 border-slate-200 dark:border-slate-800/80 hover:border-amber-500/20"
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <span className={`text-[10px] font-mono font-bold tracking-widest px-2 py-0.5 rounded uppercase ${
                        card.isActive 
                          ? "bg-amber-500/10 text-amber-400" 
                          : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                      }`}>
                        {card.tag}
                      </span>
                      <div className={card.isActive ? "text-amber-400" : "text-slate-400 dark:text-slate-500"}>
                        {card.icon}
                      </div>
                    </div>
                    <h3 className={`text-lg font-bold tracking-tight mb-2 ${
                      card.isActive ? "text-white" : "text-slate-900 dark:text-slate-200"
                    }`}>
                      {card.title}
                    </h3>
                  </div>
                  <p className={`text-xs font-mono mt-2 ${
                    card.isActive ? "text-amber-200/70" : "text-slate-500 dark:text-slate-400"
                  }`}>
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {softwareCards.map((card, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0b1324]/40 text-left flex flex-col min-h-[180px] hover:border-amber-500/20 shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500 dark:text-amber-400">
                      {card.icon}
                    </div>
                    <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-200">
                      {card.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {card.desc.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-800/50"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}