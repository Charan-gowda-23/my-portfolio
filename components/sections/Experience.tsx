"use client";

import React from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      role: "Full-Stack Developer Intern",
      company: "SandHut",
      duration: "Present",
      location: "Bengaluru, India",
      points: [
        "Developed and maintained dynamic, responsive web interfaces by leveraging JavaScript (ES6+) paradigms and reusable React.js component architectures.",
        "Engineered scalable, event-driven server-side features and RESTful APIs using Node.js and Express to manage high-efficiency database interactions.",
        "Collaborated on performance optimization tasks across full-stack layers, implementing modern state management systems and clean code practices."
      ]
    }
  ];

  return (
    <section id="experience" className="w-full pt-16 transition-colors duration-300">
      <div className="max-w-5xl mx-auto space-y-10 text-left">
        
        {/* Section Heading */}
        <div className="space-y-3 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
            Professional <span className="text-amber-500 dark:text-amber-400">Milestones</span>
          </h2>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-2xl font-normal">
            A chronicle of structured engineering contributions, blending industry-grade web systems with embedded hardware logic.
          </p>
        </div>

        {/* Timeline Layout Container */}
        <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 md:ml-6 space-y-12">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative pl-8 group">
              
              {/* Timeline Indicator Node */}
              <div className="absolute -left-[11px] top-1.5 p-1.5 rounded-full bg-white dark:bg-[#030712] border-2 border-amber-500 text-amber-500 transition-all duration-300 group-hover:bg-amber-500 group-hover:text-white shadow-md">
                <Briefcase size={12} />
              </div>

              {/* SandHut Experience Card */}
              <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0b1324]/40 hover:border-amber-500/20 shadow-xl transition-all duration-300 space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-amber-600 dark:text-amber-400 font-mono mt-0.5 uppercase tracking-wider">
                      {exp.company}
                    </p>
                  </div>
                  
                  {/* Metadata Indicators */}
                  <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {exp.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Description Bullet Details with focus on Javascript, Node, and React */}
                <ul className="space-y-2.5 text-sm md:text-[15px] text-slate-600 dark:text-slate-300 font-normal leading-relaxed list-disc list-inside">
                  {exp.points.map((point, pIdx) => (
                    <li key={pIdx} className="marker:text-amber-500">
                      <span className="pl-1">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}