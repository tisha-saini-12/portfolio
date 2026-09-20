"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import {
  aboutHeadingVariants,
  aboutParagraphVariants,
  aboutInfoVariants,
  aboutImageVariants,
} from "../utils/animations";

export default function About() {
  const quickFacts = [
    { label: "Role", value: "Software Developer" },
    { label: "Location", value: "Jaipur, Rajasthan" },
    { label: "Education", value: "B.Tech (ECE)" },
    { label: "Availability", value: "Open to Full-Time" },
  ];

  return (
    <section id="about" className="py-16 md:py-20 bg-[#020617] relative overflow-hidden flex flex-col justify-center min-h-screen">
      {/* Background Decorative Glows */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[20%] -right-[10%] w-[500px] h-[500px] rounded-full bg-violet-500/[0.05] blur-[120px]" />
        <div className="absolute -bottom-[20%] -left-[10%] w-[500px] h-[500px] rounded-full bg-indigo-500/[0.04] blur-[120px]" />
      </div>

      <div className="max-w-[80rem] w-full mx-auto px-6 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          {/* Left Column: Avatar */}
          <motion.div variants={aboutImageVariants} className="lg:col-span-5 flex justify-center lg:justify-start lg:-ml-26 relative">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px]">
              <Image
                src="/tisha-avatar.png"
                alt="Tisha Saini"
                fill
                className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                sizes="(max-w-768px) 100vw, 50vw"
                priority
              />
            </div>
            
            {/* Hand-drawn Arrow */}
            <motion.div 
              variants={aboutImageVariants}
              className="hidden lg:block absolute top-[2%] -right-8 z-20 text-white w-36 h-36 transform rotate-[20deg] opacity-80"
            >
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-lg">
                <path d="M 10 70 C 30 30, 60 30, 70 50 C 80 70, 50 80, 40 60 C 30 40, 60 20, 95 25" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M 80 10 L 95 25 L 75 35" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.div>
          </motion.div>

          {/* Right Column: Bio Content */}
          <div className="lg:col-span-7 space-y-7 pt-8 lg:pt-12">
            <div>
              <motion.h2
                variants={aboutHeadingVariants}
                className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-wide"
                style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
              >
                About<span className="italic font-medium text-violet-400"> Me</span>.
              </motion.h2>
            </div>

            <motion.div
              variants={aboutParagraphVariants}
              className="space-y-4 text-white/60 font-light text-base md:text-lg leading-snug max-w-2xl"
            >
              <p>
                <strong className="text-white font-normal">I&apos;m Tisha Saini</strong>, a Software Developer with approximately 1 year of experience building full-stack web applications using <strong className="text-white/90 font-normal">React.js, Next.js, Node.js, TypeScript, MongoDB, Supabase, and REST APIs</strong>. Skilled in developing scalable applications and designing efficient database solutions for regulated financial platforms.
              </p>
              <p>
                At <strong className="text-white font-normal">Lawdocs</strong>, I architected Compliance Management Systems, Loan Origination Systems (LOS), and Loan Management Systems (LMS) for NBFCs, delivering production applications and 10+ interactive dashboards.
              </p>
              <p>
                Passionate about building reliable, user-focused software and integrating modern AI-assisted development workflows. <strong className="text-violet-400 font-normal">I&apos;m open to full-time Software Developer opportunities</strong> where I can contribute to impactful products.
              </p>
            </motion.div>

            {/* Quick Facts Row */}
            <motion.div
              className="pt-6 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4 w-full"
            >
              {quickFacts.map((fact, idx) => (
                <motion.div key={idx} variants={aboutInfoVariants} className="flex flex-col text-left">
                  <span className="text-[10px] font-medium text-white/40 uppercase tracking-widest mb-2">
                    {fact.label}
                  </span>
                  <span className="text-sm md:text-base font-medium text-white/90 tracking-wide">
                    {fact.value}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
