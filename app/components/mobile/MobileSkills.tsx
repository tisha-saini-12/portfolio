"use client";

import { Code2, LayoutTemplate, Database, Sparkles, Wrench } from "lucide-react";
import { getTechIcon } from "../../utils/techIcons";
import { motion } from "framer-motion";

export default function MobileSkills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code2 className="w-5 h-5 text-violet-400" />,
      skills: ["JavaScript", "TypeScript", "C"],
    },
    {
      title: "Frontend Development",
      icon: <LayoutTemplate className="w-5 h-5 text-violet-400" />,
      skills: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
    },
    {
      title: "Backend Development & DB",
      icon: <Database className="w-5 h-5 text-violet-400" />,
      skills: ["Node.js", "REST APIs Design & Integration", "MongoDB", "Supabase"],
    },
    {
      title: "Developer Tools & Cloud",
      icon: <Wrench className="w-5 h-5 text-violet-400" />,
      skills: ["Git", "GitHub", "Postman", "VS Code", "Vercel", "Cloud Deployment", "CI/CD Basics"],
    },
    {
      title: "AI-Assisted Development",
      icon: <Sparkles className="w-5 h-5 text-violet-400" />,
      skills: ["Claude Code", "Google Antigravity", "Gemini API", "Prompt Engineering"],
    },
    {
      title: "Core Concepts & Soft Skills",
      icon: <LayoutTemplate className="w-5 h-5 text-violet-400" />,
      skills: ["API Integration", "Responsive Web Design", "UI/UX Design", "SEO & GEO Optimization", "Problem Solving", "Communication", "Team Collaboration", "Adaptability", "Time Management"],
    },
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-[#020617] relative">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-10">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
          <span className="text-white/40 font-bold text-[10px] uppercase tracking-widest">
            What I work with
          </span>
        </div>
        <h2 className="text-4xl font-bold text-white tracking-wide" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
          Skills <span className="text-violet-500 italic font-medium">&</span> Expertise
        </h2>
      </div>

      <div className="flex flex-col gap-4">
        {skillCategories.map((category, idx) => (
          <div key={idx} className="bg-white/5 border border-white/10 rounded-3xl p-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/10 shrink-0">
                {category.icon}
              </div>
              <h3 className="text-white font-bold text-sm tracking-wide uppercase">
                {category.title}
              </h3>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, sIdx) => (
                <div key={sIdx} className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-lg border border-white/10">
                  {getTechIcon(skill)}
                  <span className="text-white/90 text-xs font-bold tracking-wide">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      </motion.div>
    </section>
  );
}
