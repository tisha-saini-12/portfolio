"use client";

import { Home, User, Briefcase, FolderGit2, Mail } from "lucide-react";
import { useState, useEffect } from "react";

export default function MobileNav() {
  const [activeSection, setActiveSection] = useState("home");

  const tabs = [
    { name: "Home", id: "home", icon: <Home className="w-5 h-5" />, href: "#home" },
    { name: "About", id: "about", icon: <User className="w-5 h-5" />, href: "#about" },
    { name: "Skills", id: "skills", icon: <Briefcase className="w-5 h-5" />, href: "#skills" },
    { name: "Projects", id: "projects", icon: <FolderGit2 className="w-5 h-5" />, href: "#projects" },
    { name: "Contact", id: "contact", icon: <Mail className="w-5 h-5" />, href: "#contact" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-[#020617]/95 backdrop-blur-xl border-t border-white/10 z-[100] flex items-center justify-around px-2 pb-safe">
      {tabs.map((tab) => (
        <a 
          key={tab.name} 
          href={tab.href}
          onClick={() => setActiveSection(tab.id)}
          className={`flex flex-col items-center justify-center w-14 h-full transition-colors ${activeSection === tab.id ? "text-violet-400" : "text-zinc-500 hover:text-zinc-300"}`}
        >
          {tab.icon}
          <span className="text-[9px] mt-1 font-medium">{tab.name}</span>
        </a>
      ))}
    </div>
  );
}
