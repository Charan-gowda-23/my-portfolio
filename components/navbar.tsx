"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Menu, X, User, Code, FolderGit2, Briefcase, Mail } from "lucide-react";

const navLinks = [
  { name: "About", href: "#about", icon: <User size={16} /> },
  { name: "Skills", href: "#skills", icon: <Code size={16} /> },
  { name: "Projects", href: "#projects", icon: <FolderGit2 size={16} /> },
  { name: "Experience", href: "#experience", icon: <Briefcase size={16} /> },
  { name: "Contact", href: "#contact", icon: <Mail size={16} /> },
];

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="h-16" />;
  }

  return (
    <nav className="fixed w-full z-50 top-0 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-amber-500/20 transition-all duration-300 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Brand Name - Top profile image circle has been completely removed */}
        <div className="flex items-center gap-3">
          <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            <span className="text-amber-500">Charan Gowda D</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-amber-500 dark:hover:text-amber-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
          
          <button
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20 transition-all border border-amber-500/20"
            aria-label="Toggle theme"
          >
            {resolvedTheme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>

        {/* Mobile Action Controls */}
        <div className="md:hidden flex items-center gap-3">
          <button 
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")} 
            className="p-2 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20"
            aria-label="Toggle theme"
          >
            {resolvedTheme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="p-2 rounded-xl text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-900"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Clean Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-white dark:bg-slate-950 border-b border-amber-500/20 px-6 py-4 flex flex-col gap-1 shadow-xl z-40 max-h-[calc(100vh-4rem)] overflow-y-auto">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-700 dark:text-slate-300 hover:text-amber-500 hover:bg-amber-500/5 dark:hover:bg-amber-500/10 font-medium transition-all text-sm"
            >
              <span className="text-slate-400 dark:text-slate-500">
                {link.icon}
              </span>
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}