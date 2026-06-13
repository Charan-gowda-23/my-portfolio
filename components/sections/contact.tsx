"use client";

import React from 'react';
// Using the most basic icons to ensure no import errors
import { Mail, Globe, Code, Send } from 'lucide-react';

const ContactSection = () => {
  const contactInfo = [
    {
      name: "Email",
      value: "charangowdasd6519@gmail.com",
      icon: <Mail size={24} />,
      link: "mailto:charangowdasd6519@gmail.com",
      label: "Send a message"
    },
    {
      name: "LinkedIn",
      value: "Connect on LinkedIn",
      icon: <Globe size={24} />, // Using Globe as a safe backup for Socials
      link: "https://www.linkedin.com/in/charan-gowda-61b194350", 
      label: "Let's connect"
    },
    {
      name: "GitHub",
      value: "View My Work",
      icon: <Code size={24} />, // Using Code as a safe backup for GitHub
      link: "https://github.com/yourusername", // Update this with your GitHub username when ready
      label: "View my code"
    }
  ];

  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-4xl mx-auto text-center">
        
        {/* Technical & Professional Title Upgrades */}
        <div className="mb-16">
          <h2 className="text-sm font-bold tracking-[0.2em] text-amber-500 uppercase mb-3">
            Establish Connection
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Initiate System <span className="text-amber-500">Integration</span>
          </h3>
          <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto text-base font-normal leading-relaxed">
            Open for technical collaborations, full-stack pipeline development, or hardware-software engineering inquiries. Let's deploy optimized solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactInfo.map((info) => (
            <a
              key={info.name}
              href={info.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-8 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-3xl hover:border-amber-500/50 transition-all duration-300"
            >
              <div className="flex flex-col items-center">
                <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl text-slate-700 dark:text-slate-300 group-hover:text-amber-500 transition-all mb-4">
                  {info.icon}
                </div>
                <h4 className="text-slate-900 dark:text-white font-bold mb-1">
                  {info.name}
                </h4>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-3">
                  {info.value}
                </p>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity">
                  {info.label} →
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10">
          <a 
            href="mailto:charangowdasd6519@gmail.com" 
            className="inline-flex items-center gap-2 px-10 py-4 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-2xl transition-all shadow-lg shadow-amber-500/20"
          >
            <Send size={20} />
            Say Hello
          </a>
        </div>
        
        <div className="mt-24 pt-8 border-t border-slate-200 dark:border-slate-800">
          <p className="text-slate-500 dark:text-slate-500 text-sm">
            © 2026 Designed & Built by <span className="text-amber-500 font-medium">Charan Gowda D</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;