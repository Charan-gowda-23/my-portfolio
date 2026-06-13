"use client";

import React from "react";
import { FolderGit2, ExternalLink, GitBranch } from "lucide-react";

export function ProjectSection() {
  const projects = [
    {
      title: "IoT-Based IV Bag Monitoring System",
      description: "Developed an automated medical monitoring system utilizing an ESP32 microcontroller and load cell sensors to track intravenous fluid levels in real time. Configured data transmission protocols to stream live volume metrics directly to a mobile interface via the Blynk IoT platform, establishing automated alert thresholds for low fluid states to optimize hospital ward safety.",
      tech: ["ESP32", "Blynk IoT", "Embedded C", "Load Cell / HX711", "Wi-Fi Architecture"],
      liveLink: "#",
      githubLink: "#"
    },
    {
      title: "Autonomous Pick & Place Robot Architecture",
      description: "Engineered a custom hardware-software robotic system designed to locate, grab, and precisely relocate objects along predefined coordinates. Configured motor control drivers and mechanical actuator logic to execute smooth fluid movements, managing micro-positioning accuracy and sensory feedback processing.",
      tech: ["Microcontrollers", "Motor Drivers (L293D/PCA9685)", "Embedded C/C++", "Kinematics", "Sensors"],
      liveLink: "#",
      githubLink: "#"
    }
  ];

  return (
    <section id="projects" className="w-full pt-16 transition-colors duration-300">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* Technical Section Heading */}
        <div className="space-y-3 text-center">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
            Selected Engineering <span className="text-amber-500 dark:text-amber-400">Implementations</span>
          </h2>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-normal">
            A portfolio of advanced engineering deployments, translating system architectures into production-ready functional code.
          </p>
        </div>

        {/* Clean Project Grid Layout */}
        <div className="grid md:grid-cols-2 gap-6 mt-4">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0b1324]/40 hover:border-amber-500/20 shadow-xl transition-all duration-300 flex flex-col justify-between group min-h-[260px]"
            >
              <div className="space-y-4">
                {/* Card Header Icon & Code Repository Links */}
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 dark:text-amber-400">
                    <FolderGit2 size={22} />
                  </div>
                  <div className="flex items-center gap-3 text-slate-400 dark:text-slate-500">
                    <a 
                      href={project.githubLink} 
                      className="hover:text-amber-500 dark:hover:text-amber-400 transition-colors"
                      aria-label="View Source Code"
                    >
                      <GitBranch size={18} />
                    </a>
                    <a 
                      href={project.liveLink} 
                      className="hover:text-amber-500 dark:hover:text-amber-400 transition-colors"
                      aria-label="View Live Deployment"
                    >
                      <ExternalLink size={18} />
                    </a>
                  </div>
                </div>

                {/* Project Title and Technical Description */}
                <div className="space-y-2">
                  <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Minimalist Tech Stack Footer Tags */}
              <div className="flex flex-wrap gap-2 pt-6 mt-auto border-t border-slate-100 dark:border-slate-800/50">
                {project.tech.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-900/60 text-slate-500 dark:text-slate-400 border border-slate-100 dark:border-slate-800/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}