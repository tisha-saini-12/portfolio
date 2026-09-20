"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Download, Sparkle, ArrowRight } from "lucide-react";
import DarkVeil from "./ui/DarkVeil";

import {
  staggerContainer,
  typewriterStagger,
  typewriterLetter,
  headingVariants,
  paragraphVariants,
  buttonVariants,
} from "../utils/animations";

export default function Hero() {
  const glowRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  /* Mouse-follow glow */
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!glowRef.current) return;
    glowRef.current.style.left = `${e.clientX}px`;
    glowRef.current.style.top = `${e.clientY}px`;
    glowRef.current.style.opacity = "1";
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!glowRef.current) return;
    glowRef.current.style.opacity = "0";
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    section.addEventListener("mousemove", handleMouseMove);
    section.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseLeave]);

  const socials = [
    {
      label: "GitHub",
      href: "https://github.com/tisha-saini-12",
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/tisha-saini-090110287",
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      label: "Email",
      href: "mailto:tishasaini2004@gmail.com",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
          />
        </svg>
      ),
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-slate-950 select-none pt-20"
    >
      <div className="absolute inset-0 z-0 pointer-events-none opacity-60">
        <DarkVeil speed={2.6} />
      </div>
      <>
        {/* Mouse Glow */}
        <div ref={glowRef} className="mouse-glow opacity-0 z-10" />

        {/* Soft Background Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[10%] left-[5%] w-[500px] h-[500px] rounded-full bg-emerald-100/10 blur-[120px]" />
          <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] rounded-full bg-indigo-200/10 blur-[100px]" />
          <div className="absolute top-[40%] right-[30%] w-[300px] h-[300px] rounded-full bg-purple-100/10 blur-[100px]" />
        </div>

        <div className="w-full h-full flex flex-col justify-center px-6 sm:px-8 md:px-16 lg:px-24 z-10 relative pt-[10vh] md:pt-[15vh] min-h-screen">
          <motion.div 
            className="max-w-3xl"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* Eyebrow */}
            <motion.div
              variants={headingVariants}
              className="mb-4"
            >
              <span className="text-[10px] md:text-xs font-medium text-white/40 tracking-[0.3em] uppercase">

              </span>
            </motion.div>

            {/* Giant Name */}
            <motion.h1
              variants={typewriterStagger}
              className="text-[12vw] sm:text-[9vw] md:text-[7vw] lg:text-[6vw] font-medium tracking-tight text-white mb-2 whitespace-nowrap flex"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontStyle: 'italic' }}
            >
              {"Tisha Saini".split("").map((char, index) => (
                <motion.span key={index} variants={typewriterLetter} className={char === " " ? "w-[3vw]" : ""}>
                  {char}
                </motion.span>
              ))}
            </motion.h1>

            {/* Subtitle */}
            <motion.h2
              variants={headingVariants}
              className="text-lg md:text-2xl font-light text-white/70 tracking-wide mb-6"
            >
              A <span style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontStyle: 'italic' }} className="font-medium text-white">Software Developer</span> based in Jaipur, Rajasthan.
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={paragraphVariants}
              className="text-white/40 font-light text-base md:text-lg leading-relaxed max-w-2xl mb-10"
            >
              Full-stack Software Developer with experience building scalable web applications using React.js, Next.js, Node.js, TypeScript, MongoDB, Supabase, and REST APIs for regulated financial platforms.
            </motion.p>

            <motion.div
              variants={buttonVariants}
              className="flex items-center gap-4"
            >
              <a
                href="#contact"
                className="group relative cursor-pointer flex items-center justify-center px-8 py-3 bg-white rounded-full overflow-hidden text-black font-semibold text-xs md:text-sm tracking-wide"
              >
                <span className="translate-y-0 group-hover:-translate-y-12 group-hover:opacity-0 transition-all duration-300 inline-block">
                  Open to Work
                </span>
                <div className="flex gap-2 text-white bg-green-500 z-10 items-center absolute left-0 top-0 h-full w-full justify-center translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 rounded-full group-hover:rounded-none">
                  <span>Open to Work</span>
                </div>
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative cursor-pointer flex items-center justify-center px-8 py-3 bg-transparent border border-white/20 rounded-full overflow-hidden text-white font-medium text-xs md:text-sm tracking-wide"
              >
                <span className="translate-x-1 group-hover:translate-x-12 group-hover:opacity-0 transition-all duration-300 inline-block z-10">
                  Resume
                </span>
                <div className="flex gap-2 text-white z-20 items-center absolute top-0 h-full w-full justify-center translate-x-12 opacity-0 group-hover:-translate-x-1 group-hover:opacity-100 transition-all duration-300">
                  <span>Resume</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
                <div className="absolute top-[40%] left-[20%] h-2 w-2 group-hover:h-full group-hover:w-full rounded-lg bg-violet-600 scale-[1] group-hover:scale-[1.8] transition-all duration-300 group-hover:top-[0%] group-hover:left-[0%] z-0"></div>
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Vertical Social Links on the Right */}
        <motion.div 
          className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 z-50 flex-col gap-6 items-center"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {socials.map((social, index) => (
            <motion.a
              key={social.label}
              variants={buttonVariants}
              href={social.href}
              target={social.label !== "Email" ? "_blank" : undefined}
              rel={social.label !== "Email" ? "noopener noreferrer" : undefined}
              className="flex items-center justify-center text-white/40 hover:text-white hover:-translate-x-1 transition-all duration-300"
              aria-label={social.label}
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>
      </>
    </section>
  );
}
