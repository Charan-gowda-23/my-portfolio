"use client";

import React from "react";
import { GraduationCap, Calendar } from "lucide-react";

export default function Education() {
  const educationTimeline = [
    {
      degree: "Bachelor of Engineering (B.E.)",
      major: "Electronics and Communication Engineering",
      institution: "Bangalore Institute of Technology (BIT)",
      duration: "2024 - 2027",
      details: "Advancing core competencies in signal dynamics, embedded system architecture, and high-performance computing pipelines while bridging low-level hardware design with software ecosystems."
    },
    {
      degree: "Diploma",
      major: "Electronics and Communication Engineering",
      institution: "East West Polytechnic, Bengaluru",
      duration: "2021 - 2024",
      details: "Acquired fundamental circuit design principles, hands-on microchip architecture mastery, and practical testing methodologies for communication systems."
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC)",
      major: "10th Standard Academic Education",
      institution: "BBMP High School, Bengaluru",
      duration: "Completed 2021",
      details: "Built foundational analytical, logical, and mathematical skills required for advanced technical engineering study paths."
    }
  ];

  return (
    <section id="education" className="w-full pt-16 transition-colors duration-300">
      <div className="max-w-5xl mx-auto space-y-10 text-left">
        
        {/* Technical Section Heading */}
        <div className="space-y-3 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
            Academic <span className="text-amber-500 dark:text-amber-400">Foundation</span>
          </h2>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-2xl font-normal leading-relaxed">
            A precise progression of formal engineering training, mapping standard academic logic and deep polytechnic frameworks to advanced circuit and application architectures.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 md:ml-6 space-y-8">
          {educationTimeline.map((edu, idx) => (
            <div key={idx} className="relative pl-8 group">
              
              {/* Timeline Bullet Node */}
              <div className="absolute -left-[11px] top-1.5 p-1.5 rounded-full bg-white dark:bg-[#030712] border-2 border-amber-500 text-amber-500 transition-all duration-300 group-hover:bg-amber-500 group-hover:text-white shadow-md">
                <GraduationCap size={12} />
              </div>

              {/* Education Block Card */}
              <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0b1324]/40 hover:border-amber-500/20 shadow-xl transition-all duration-300 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-medium text-amber-600 dark:text-amber-400 font-mono mt-0.5 uppercase tracking-wider">
                      {edu.major}
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
                      {edu.institution}
                    </p>
                  </div>
                  
                  {/* Timeline Badge */}
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1 self-start sm:self-center bg-slate-50 dark:bg-slate-900/50 px-3 py-1.5 rounded-lg border border-slate-100 dark:border-slate-800/40 whitespace-nowrap">
                    <Calendar size={14} className="text-amber-500" />
                    {edu.duration}
                  </div>
                </div>

                <p className="text-sm md:text-[15px] text-slate-600 dark:text-slate-300 font-normal leading-relaxed pt-3 border-t border-slate-100 dark:border-slate-800/40">
                  {edu.details}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}