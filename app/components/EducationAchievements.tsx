"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, Star, Trophy, Search, Sparkles, Code2 } from "lucide-react";
import {
  staggerContainer,
  headingVariants,
  paragraphVariants,
  cardVariants,
} from "../utils/animations";

export default function EducationAchievements() {
  return (
    <section id="education-achievements" className="py-16 md:py-20 relative overflow-hidden bg-[#020617]">
      {/* Decorative background squiggles (optional minimal glow) */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-violet-500/[0.02] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-10">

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

            <span className="text-white/40 font-bold text-[11px] uppercase tracking-widest">
              My Journey
            </span>
          </motion.div>
          <motion.h2
            variants={headingVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-wide mb-4 whitespace-nowrap"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Education <span className="text-violet-500 italic font-medium">&</span> Achievements
          </motion.h2>
          <motion.p
            variants={paragraphVariants}
            className="text-zinc-400 text-sm md:text-base max-w-xl leading-relaxed"
          >
            A snapshot of my academic background and key achievements that reflect my passion for learning and building.
          </motion.p>
        </motion.div>

        {/* 2 Column Layout with center line */}
        <div className="relative grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-10 md:gap-0">

          {/* LEFT COLUMN: Education */}
          <div className="relative md:pr-10 lg:pr-16">
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 rounded-full bg-[#13161c] flex items-center justify-center border border-zinc-800/80 shrink-0 shadow-sm">
                <GraduationCap className="w-4 h-4 text-violet-500" />
              </div>
              <div className="relative">
                <h3 className="text-white font-bold text-xl tracking-wide">Education</h3>
                <div className="absolute -bottom-3 left-0 w-10 h-[3px] bg-violet-500 rounded-full" />
              </div>
            </div>

            {/* Timeline Line */}
            <div className="absolute left-5 top-[60px] bottom-6 w-[1px] bg-zinc-800/80 -z-10" />

            <motion.div
              className="space-y-4"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {/* Node 1: Degree */}
              <motion.div variants={cardVariants} className="relative pl-12">
                <div className="absolute left-[17px] top-1.5 w-1.5 h-1.5 rounded-full bg-violet-500 shadow-[0_0_8px_rgba(139,92,246,0.8)]" />
                <div className="mb-1">
                  <span className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.2em]">DEGREE</span>
                </div>
                <h4 className="text-white font-bold text-lg leading-snug mb-2">B.Tech in Electronics & <br className="hidden md:block" /> Communication Engineering</h4>
                <p className="text-zinc-400 text-[13px] mb-1">Swami Keshvanand Institute of Technology (SKIT)</p>
                <p className="text-zinc-500 text-[13px]">Jaipur, Rajasthan</p>
              </motion.div>

              {/* Node 2: Duration */}
              <motion.div variants={cardVariants} className="relative pl-12">
                <div className="absolute left-[8px] top-0.5 w-6 h-6 rounded-full bg-[#13161c] flex items-center justify-center border border-zinc-800/80">
                  <Calendar className="w-3 h-3 text-violet-500" />
                </div>
                <div className="mb-1 pt-0.5">
                  <span className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.2em]">DURATION</span>
                </div>
                <p className="text-white font-bold text-base">Nov 2022 – Apr 2026</p>
              </motion.div>

              {/* Node 3: Academic Score */}
              <motion.div variants={cardVariants} className="relative pl-12 flex items-start gap-4">
                <div className="absolute left-[17px] top-1.5 w-1.5 h-1.5 rounded-full bg-violet-500 shadow-[0_0_8px_rgba(139,92,246,0.8)]" />
                <div className="flex flex-col">
                  <span className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">ACADEMIC SCORE</span>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#13161c] flex items-center justify-center border border-zinc-800/80 shrink-0">
                      <Star className="w-4 h-4 text-violet-500" />
                    </div>
                    <p className="text-white font-bold text-xl flex items-baseline gap-2 tracking-wide">
                      CGPA <span className="text-violet-500 text-3xl font-extrabold ml-1">8.8</span> <span className="text-zinc-500 text-sm font-medium">/ 10</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* CENTER DIVIDER (Hidden on mobile) */}
          <div className="relative hidden md:block w-px bg-zinc-800/60 self-stretch mx-4">
            {/* Glowing dot in center */}
            <div className="absolute top-[40%] left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-violet-500 rounded-full shadow-[0_0_12px_4px_rgba(139,92,246,0.4)]" />
          </div>

          {/* RIGHT COLUMN: Key Achievements */}
          <div className="relative md:pl-10 lg:pl-16">
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 rounded-full bg-[#13161c] flex items-center justify-center border border-zinc-800/80 shrink-0 shadow-sm">
                <Trophy className="w-4 h-4 text-violet-500" />
              </div>
              <div className="relative">
                <h3 className="text-white font-bold text-xl tracking-wide">Key Achievements</h3>
                <div className="absolute -bottom-2 left-0 w-10 h-[3px] bg-violet-500 rounded-full" />
              </div>
            </div>

            <motion.div
              className="space-y-4"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {/* Ach 1 */}
              <motion.div variants={cardVariants} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-[#13161c] flex items-center justify-center border border-zinc-800/80 shrink-0 mt-1">
                  <Search className="w-4 h-4 text-violet-500" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-[15px] mb-2 tracking-wide">SEO & GEO Optimization Expert</h4>
                  <p className="text-zinc-400 text-[13px] leading-relaxed">
                    Implemented advanced Search Engine Optimization and Generative Engine Optimization (GEO) strategies to improve application visibility across traditional search models and AI search agents.
                  </p>
                </div>
              </motion.div>

              {/* Ach 2 */}
              <motion.div variants={cardVariants} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-[#13161c] flex items-center justify-center border border-zinc-800/80 shrink-0 mt-1">
                  <Sparkles className="w-4 h-4 text-violet-500" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-[15px] mb-2 tracking-wide">AI-Assisted Workflows</h4>
                  <p className="text-zinc-400 text-[13px] leading-relaxed">
                    Applied prompt engineering guidelines and advanced AI models (ClaudeCode, Gemini, Antigravity) to optimize writing, testing, and debugging processes.
                  </p>
                </div>
              </motion.div>

              {/* Ach 3 */}
              <motion.div variants={cardVariants} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-[#13161c] flex items-center justify-center border border-zinc-800/80 shrink-0 mt-1">
                  <Code2 className="w-4 h-4 text-violet-500" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-[15px] mb-2 tracking-wide">Full Stack Development</h4>
                  <p className="text-zinc-400 text-[13px] leading-relaxed">
                    Built scalable and responsive web applications using modern technologies like React, Next.js, Node.js, TypeScript, and MongoDB.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Footer Quote */}
        <div className="mt-8 flex justify-center text-center relative">
          {/* Subtle line behind quote */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-800/80 to-transparent -z-10" />


        </div>

      </div>
    </section>
  );
}
