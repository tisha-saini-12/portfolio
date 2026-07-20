import React from "react";
import {
  SiReact,
  SiTypescript,
  SiMongodb,
  SiSupabase,
  SiNodedotjs,
  SiExpress,
  SiNextdotjs,
  SiJavascript,
  SiTailwindcss,
  SiFramer,
  SiFirebase,
  SiVercel,
  SiGithub,
  SiGit,
  SiRailway,
  SiHtml5,
  SiCss,
  SiFigma,
  SiClerk
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { 
  Code2, 
  Search, 
  Globe, 
  BrainCircuit, 
  Bot, 
  Palette,
  Network
} from "lucide-react";

export const getTechIcon = (tech: string, className?: string) => {
  const t = tech.toLowerCase();
  
  // Default sizes for icons if className is not provided, matching the original styles
  const defaultClass = className || "w-3 h-3 md:w-3.5 md:h-3.5";

  // Frameworks & Languages
  if (t.includes("react")) return <SiReact className={`${defaultClass} text-[#61DAFB]`} />;
  if (t.includes("next")) return <SiNextdotjs className={`${defaultClass} text-white`} />;
  if (t.includes("type")) return <SiTypescript className={`${defaultClass} text-[#3178C6]`} />;
  if (t.includes("java")) return <SiJavascript className={`${defaultClass} text-[#F7DF1E]`} />;
  if (t.includes("node")) return <SiNodedotjs className={`${defaultClass} text-[#339933]`} />;
  if (t.includes("express")) return <SiExpress className={`${defaultClass} text-white/80`} />;
  if (t.includes("tailwind")) return <SiTailwindcss className={`${defaultClass} text-[#38B2AC]`} />;
  if (t.includes("framer")) return <SiFramer className={`${defaultClass} text-[#0055FF]`} />;
  if (t.includes("html")) return <SiHtml5 className={`${defaultClass} text-[#E34F26]`} />;
  if (t.includes("css")) return <SiCss className={`${defaultClass} text-[#1572B6]`} />;

  // Backend & Databases
  if (t.includes("mongo")) return <SiMongodb className={`${defaultClass} text-[#47A248]`} />;
  if (t.includes("supa")) return <SiSupabase className={`${defaultClass} text-[#3ECF8E]`} />;
  if (t.includes("fire")) return <SiFirebase className={`${defaultClass} text-[#FFCA28]`} />;
  if (t.includes("api")) return <TbApi className={`${defaultClass} text-violet-400`} />;
  if (t.includes("clerk")) return <SiClerk className={`${defaultClass} text-[#6C47FF]`} />;
  
  // DevOps & Tools
  if (t.includes("github")) return <SiGithub className={`${defaultClass} text-white`} />;
  if (t.includes("git")) return <SiGit className={`${defaultClass} text-[#F05032]`} />;
  if (t.includes("vercel")) return <SiVercel className={`${defaultClass} text-white`} />;
  if (t.includes("railway")) return <SiRailway className={`${defaultClass} text-white`} />;
  
  // Concepts & Soft Skills
  if (t.includes("seo") || t.includes("geo")) return <Globe className={`${defaultClass} text-blue-400`} />;
  if (t.includes("prompt")) return <BrainCircuit className={`${defaultClass} text-pink-400`} />;
  if (t.includes("ai") || t.includes("claude") || t.includes("gemini") || t.includes("chatgpt")) return <Bot className={`${defaultClass} text-indigo-400`} />;
  if (t.includes("ui") || t.includes("ux") || t.includes("design")) return <Palette className={`${defaultClass} text-rose-400`} />;
  if (t.includes("figma")) return <SiFigma className={`${defaultClass} text-[#F24E1E]`} />;
  if (t.includes("mfa") || t.includes("auth")) return <Network className={`${defaultClass} text-teal-400`} />;

  // Fallback
  return <Code2 className={`${defaultClass} text-zinc-400`} />;
};
