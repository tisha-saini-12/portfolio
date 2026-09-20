"use client";

import { Briefcase, Sparkles, Code2 } from "lucide-react";
import { getTechIcon } from "../../utils/techIcons";
import { motion } from "framer-motion";

export default function MobileExperience() {
  const experiences = [
    {
      role: "Full-Stack Developer Intern",
      company: "Lawdocs",
      period: "Dec 2025 – Jul 2026",
      bullets: [
        "Architected Compliance Management System, Loan Origination System (LOS), and LMS for NBFCs.",
        "Shipped 3+ production web apps and 10+ interactive dashboards with React.js, TypeScript, MongoDB & Supabase.",
        "Designed REST APIs and optimized database queries, accelerating workflow automation reliability."
      ],
      tech: ["React.js", "TypeScript", "Node.js", "MongoDB", "Supabase", "REST APIs"],
    },
    {
      role: "Full-Stack Developer Intern",
      company: "Grass Solutions",
      period: "Jun 2025 – Jul 2025",
      bullets: [
        "Built and deployed full-stack web applications on the MERN stack from requirement to production.",
        "Engineered reusable UI modules and integrated REST APIs, cutting feature development time."
      ],
      tech: ["React.js", "Node.js", "MongoDB", "REST APIs"],
    }
  ];

  return (
    <section id="experience" className="py-20 px-6 bg-[#020617] relative">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-10">
        <h2 className="text-4xl font-bold text-white tracking-wide" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
          Work <span className="text-violet-500 italic font-medium">Experience</span>
        </h2>
      </div>

      <div className="flex flex-col gap-6 relative">
        {/* Timeline Line */}
        <div className="absolute left-[23px] top-6 bottom-6 w-px bg-violet-500/30" />

        {experiences.map((exp, idx) => (
          <div key={idx} className="relative flex gap-5">
            <div className="w-12 h-12 rounded-full bg-[#020617] flex items-center justify-center shrink-0 border-4 border-[#020617] z-10">
              <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                <Briefcase className="w-4 h-4 text-violet-500" />
              </div>
            </div>

            <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-5 mt-2">
              <h3 className="text-lg font-bold text-white leading-snug">
                {exp.role}
              </h3>
              <p className="text-violet-400 font-bold text-sm mt-1">{exp.company}</p>
              <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mt-2 mb-4">
                {exp.period}
              </p>

              <ul className="space-y-3 mb-5">
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2">
                    <Sparkles className="w-3 h-3 text-violet-500/70 mt-1 shrink-0" />
                    <span className="text-zinc-400 text-[13px] leading-relaxed">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.tech.map((tech, tIdx) => (
                  <div key={tIdx} className="flex items-center gap-1 px-2 py-1 rounded bg-white/5 border border-white/10 text-zinc-300 text-[10px] font-bold uppercase tracking-wider">
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      </motion.div>
    </section>
  );
}
