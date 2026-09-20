"use client";

import { motion } from "framer-motion";
import { Briefcase, Sparkles, Code2 } from "lucide-react";
import { getTechIcon } from "../utils/techIcons";
import {
  staggerContainer,
  headingVariants,
  paragraphVariants,
  cardVariants,
} from "../utils/animations";

export default function Experience() {
  const experiences = [
    {
      role: "Full-Stack Developer Intern",
      company: "Lawdocs",
      period: "Dec 2025 – Jul 2026",
      bullets: [
        "Architected a Compliance Management System, Loan Origination System (LOS), and Loan Management System (LMS) for NBFCs, streamlining manual compliance tracking through automated workflows.",
        "Shipped 3+ production web applications and 10+ interactive dashboards using React.js, TypeScript, MongoDB, and Supabase, enabling regulated financial clients to process loan data end-to-end without manual spreadsheets.",
        "Designed and integrated REST APIs and optimized backend database queries, reducing data processing time and improving workflow automation reliability.",
        "Partnered with cross-functional teams of developers and product stakeholders to deliver scalable, secure, and user-friendly software solutions on schedule."
      ],
      tech: ["React.js", "TypeScript", "Next.js", "Node.js", "MongoDB", "Supabase", "REST APIs", "Claude Code", "Google Antigravity", "Gemini API", "SEO/GEO Optimization"],
    },
    {
      role: "Full-Stack Developer Intern",
      company: "Grass Solutions",
      period: "Jun 2025 – Jul 2025",
      bullets: [
        "Built and deployed full-stack web applications on the MERN stack (MongoDB, React.js, Node.js), taking features from requirement to production.",
        "Engineered reusable, component-based UI modules and integrated REST APIs, cutting frontend development time for new features."
      ],
      tech: ["React.js", "Node.js", "MongoDB", "JavaScript", "REST APIs"],
    }
  ];

  return (
    <section id="experience" className="py-16 md:py-20 relative overflow-hidden bg-[#020617]">
      {/* Decorative background glow */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-violet-500/[0.03] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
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


          </motion.div>
          <motion.h2
            variants={headingVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-4"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Work <span className="text-violet-500 italic font-medium">Experience</span>
          </motion.h2>
          <motion.p
            variants={paragraphVariants}
            className="text-zinc-400 text-sm md:text-base max-w-xl leading-relaxed"
          >
            A chronological timeline of my professional journey, building scalable software and delivering business impact.
          </motion.p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Main vertical line */}
          <div className="absolute left-[19px] md:left-[39px] top-4 bottom-4 w-px bg-gradient-to-b from-violet-500/50 via-zinc-800 to-transparent hidden sm:block" />

          <div className="space-y-12 md:space-y-16">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="relative flex flex-col sm:flex-row gap-6 md:gap-10 group"
              >
                {/* Timeline Node (Icon) */}
                <div className="hidden sm:flex flex-col items-center shrink-0 relative z-10">
                  <div className="w-10 h-10 md:w-20 md:h-20 rounded-full bg-[#020617] border-4 border-[#020617] flex items-center justify-center">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-sm group-hover:border-violet-500/50 group-hover:bg-violet-500/10 transition-colors duration-500">
                      <Briefcase className="w-4 h-4 md:w-5 md:h-5 text-violet-500" />
                    </div>
                  </div>
                </div>

                {/* Experience Card */}
                <div className="flex-1 flex flex-col md:flex-row gap-6 md:gap-10 bg-white/[0.03] hover:bg-white/[0.05] border border-white/[0.05] hover:border-violet-500/30 rounded-2xl p-6 md:p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(139,92,246,0.1)]">
                  {/* Left Column: Role and Description */}
                  <div className="flex-1">
                    {/* Header */}
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-6">
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-violet-400 transition-colors duration-300">
                          {exp.role}
                        </h3>
                        <div className="flex items-center gap-2">
                          <span className="text-violet-500 font-bold text-base md:text-lg">
                            {exp.company}
                          </span>
                        </div>
                      </div>
                      {/* Period Badge */}
                      <div className="shrink-0">
                        <span className="inline-block px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-bold uppercase tracking-widest">
                          {exp.period}
                        </span>
                      </div>
                    </div>

                    {/* Description Bullets */}
                    <ul className="space-y-4">
                      {exp.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-3">
                          <Sparkles className="w-4 h-4 text-violet-500/70 mt-1 shrink-0" />
                          <span className="text-zinc-400 text-sm leading-relaxed group-hover:text-zinc-300 transition-colors duration-300">
                            {bullet}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right Column: Skills */}
                  <div className="md:w-64 lg:w-80 shrink-0 flex flex-col pt-4 md:pt-0 md:border-l md:border-white/5 md:pl-8">
                    <div className="flex items-center gap-2 mb-4">
                      <Code2 className="w-4 h-4 text-violet-500/50" />
                      <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">
                        Skills & Tech
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((tech, tIdx) => (
                        <div
                          key={tIdx}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-zinc-300 text-[10px] md:text-xs font-bold uppercase tracking-widest cursor-default group-hover:bg-white/10 group-hover:border-white/20 transition-colors duration-300"
                        >
                          {getTechIcon(tech)}
                          {tech}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
