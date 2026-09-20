"use client";

import { motion } from "framer-motion";
import { Code2, LayoutTemplate, Database, Sparkles, Wrench, ArrowUpRight } from "lucide-react";
import MagicBento from "./MagicBento";
import { getTechIcon } from "../utils/techIcons";

import {
  staggerContainer,
  headingVariants,
  paragraphVariants,
  skillIconVariants,
} from "../utils/animations";

export default function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      subtitle: "Core languages I code with.",
      icon: <Code2 className="w-5 h-5 md:w-6 md:h-6 text-violet-400" />,
      colSpan: "col-span-1 md:col-span-4",
      skills: [
        { name: "JavaScript", badge: "JS", bg: "bg-[#F7DF1E]", text: "text-black" },
        { name: "TypeScript", badge: "TS", bg: "bg-[#3178C6]", text: "text-white" },
        { name: "C", badge: "C", bg: "bg-[#A8B9CC]", text: "text-white" },
      ],
    },
    {
      title: "Frontend Development",
      subtitle: "Technologies I use to build modern interfaces.",
      icon: <LayoutTemplate className="w-5 h-5 md:w-6 md:h-6 text-violet-400" />,
      colSpan: "col-span-1 md:col-span-8",
      skills: [
        { name: "React.js", badge: "Re", bg: "bg-[#61DAFB]", text: "text-black" },
        { name: "Next.js", badge: "N", bg: "bg-black", text: "text-white" },
        { name: "HTML5", badge: "5", bg: "bg-[#E34F26]", text: "text-white" },
        { name: "CSS3", badge: "#", bg: "bg-[#1572B6]", text: "text-white" },
        { name: "Tailwind CSS", badge: "~", bg: "bg-[#06B6D4]", text: "text-white" },
      ],
    },
    {
      title: "Backend & Databases",
      subtitle: "Technologies for building robust backends & databases.",
      icon: <Database className="w-5 h-5 md:w-6 md:h-6 text-violet-400" />,
      colSpan: "col-span-1 md:col-span-6",
      skills: [
        { name: "Node.js", badge: "No", bg: "bg-[#339933]", text: "text-white" },
        { name: "REST APIs Design & Integration", badge: "{}", bg: "bg-blue-500", text: "text-white" },
        { name: "MongoDB", badge: "M", bg: "bg-[#47A248]", text: "text-white" },
        { name: "Supabase", badge: "Su", bg: "bg-[#3ECF8E]", text: "text-black" },
      ],
    },
    {
      title: "Developer Tools & Cloud",
      subtitle: "Developer tools, platforms & version control.",
      icon: <Wrench className="w-5 h-5 md:w-6 md:h-6 text-violet-400" />,
      colSpan: "col-span-1 md:col-span-6",
      skills: [
        { name: "Git", badge: "Gt", bg: "bg-[#F05032]", text: "text-white" },
        { name: "GitHub", badge: "Gh", bg: "bg-black", text: "text-white" },
        { name: "Postman", badge: "Pm", bg: "bg-[#FF6C37]", text: "text-white" },
        { name: "VS Code", badge: "VS", bg: "bg-[#007ACC]", text: "text-white" },
        { name: "Vercel", badge: "V", bg: "bg-black", text: "text-white" },
        { name: "Cloud Deployment", badge: "Cd", bg: "bg-blue-600", text: "text-white" },
        { name: "CI/CD Basics", badge: "Ci", bg: "bg-indigo-600", text: "text-white" },
      ],
    },
    {
      title: "AI-Assisted Development",
      subtitle: "AI tools & prompt engineering workflows.",
      icon: <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-violet-400" />,
      colSpan: "col-span-1 md:col-span-5",
      skills: [
        { name: "Claude Code", badge: "C", bg: "bg-[#D97757]", text: "text-white" },
        { name: "Google Antigravity", badge: "A", bg: "bg-zinc-950", text: "text-white" },
        { name: "Gemini API", badge: "G", bg: "bg-[#1A73E8]", text: "text-white" },
        { name: "Prompt Engineering", badge: "P", bg: "bg-purple-500", text: "text-white" },
      ],
    },
    {
      title: "Core Concepts & Soft Skills",
      subtitle: "Fundamentals and interpersonal skills.",
      icon: <LayoutTemplate className="w-5 h-5 md:w-6 md:h-6 text-violet-400" />,
      colSpan: "col-span-1 md:col-span-7",
      skills: [
        { name: "API Integration", badge: "A", bg: "bg-indigo-500", text: "text-white" },
        { name: "Responsive Web Design", badge: "R", bg: "bg-blue-400", text: "text-white" },
        { name: "UI/UX Design", badge: "U", bg: "bg-pink-500", text: "text-white" },
        { name: "SEO & GEO Optimization", badge: "S", bg: "bg-orange-500", text: "text-white" },
        { name: "Problem Solving", badge: "Ps", bg: "bg-zinc-600", text: "text-white" },
        { name: "Communication", badge: "Co", bg: "bg-zinc-600", text: "text-white" },
        { name: "Team Collaboration", badge: "Tc", bg: "bg-zinc-600", text: "text-white" },
        { name: "Adaptability", badge: "Ad", bg: "bg-zinc-600", text: "text-white" },
        { name: "Time Management", badge: "Tm", bg: "bg-zinc-600", text: "text-white" },
      ],
    }
  ];

  return (
    <section id="skills" className="py-16 md:py-20 bg-[#020617] relative overflow-hidden">
      <div className="max-w-[90rem] w-full mx-auto px-6 md:px-10">
        {/* Section Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="mb-10 md:mb-12 max-w-2xl mx-auto text-center flex flex-col items-center"
        >
          <motion.div
            variants={headingVariants}
            className="flex items-center justify-center gap-2 mb-2 md:mb-3"
          >
            <div className="w-2 h-2 rounded-full bg-violet-500" />
            <span className="text-white/40 font-bold text-[11px] uppercase tracking-widest">
              What I work with
            </span>
          </motion.div>
          <motion.h2
            variants={headingVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-wide mb-4 whitespace-nowrap"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Skills <span className="text-violet-500 italic font-medium">&</span> Expertise
          </motion.h2>
          <motion.p
            variants={paragraphVariants}
            className="text-zinc-400 text-sm md:text-base max-w-xl leading-relaxed"
          >
            A blend of modern technologies, frameworks, and tools I use to build scalable and impactful digital experiences.
          </motion.p>
        </motion.div>

        {/* Skills Bento Grid */}
        <MagicBento
          cards={skillCategories.map(cat => ({ ...cat, colSpan: `${cat.colSpan} bg-white/[0.08] hover:bg-white/[0.12] backdrop-blur-xl border border-white/10 hover:border-white/20 shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 p-3 md:p-4 rounded-3xl` }))}
          gridClassName="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-3"
          textAutoHide={false}
          enableStars={true}
          enableSpotlight={true}
          enableBorderGlow={true}
          enableTilt={true}
          enableMagnetism={true}
          clickEffect={true}
          spotlightRadius={400}
          particleCount={12}
          glowColor="139, 92, 246" /* Violet-500 rgb */
          renderContent={(category: any) => (
            <>
              {/* Card Header Area */}
              <div className="flex justify-between items-start mb-2 md:mb-3 relative z-20">
                <div className="flex items-center gap-3 md:gap-4">
                  {/* Category Icon */}
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-[0.6rem] md:rounded-xl bg-white/10 flex items-center justify-center shadow-sm border border-white/10 shrink-0">
                    {category.icon}
                  </div>
                  {/* Title & Subtitle */}
                  <div className="flex flex-col">
                    <h3 className="text-white font-bold text-xs tracking-wide uppercase">
                      {category.title}
                    </h3>
                    <p className="text-white/40 text-[9px] md:text-[10px] font-medium mt-0.5 max-w-[200px]">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                {/* Top Right Arrow */}
                <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-white/5 flex items-center justify-center shadow-sm shrink-0 border border-white/10">
                  <ArrowUpRight className="w-3 h-3 md:w-4 md:h-4 text-white/40" />
                </div>
              </div>

              {/* Skill Tags */}
              <motion.div 
                className="flex flex-wrap gap-1.5 md:gap-2 relative z-20 mt-2 md:mt-3"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                {category.skills.map((skill: any, sIdx: number) => (
                  <motion.div
                    key={sIdx}
                    variants={skillIconVariants}
                    className="flex items-center gap-1.5 md:gap-2 px-2 md:px-2.5 py-1 md:py-1.5 bg-white/5 rounded-lg shadow-sm border border-white/10 hover:bg-white/10 transition-colors duration-200 cursor-default"
                  >
                    {getTechIcon(skill.name)}
                    <span className="text-white/90 text-[10px] md:text-[11px] font-bold tracking-wide">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </>
          )}
        />
      </div>
    </section>
  );
}
