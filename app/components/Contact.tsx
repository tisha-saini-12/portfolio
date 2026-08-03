"use client";

import { motion } from "framer-motion";
import { Mail, ArrowUp } from "lucide-react";
import {
  staggerContainer,
  headingVariants,
  paragraphVariants,
  buttonVariants,
} from "../utils/animations";

const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.8 0-1.5-.5-2.8-1.4-3.8.1-.3.6-1.8-.1-3.8 0 0-1.2-.4-3.9 1.4a12.3 12.3 0 0 0-7 0C6.1 1.4 4.9 1.8 4.9 1.8c-.7 2-.2 3.5-.1 3.8-.9 1-1.4 2.3-1.4 3.8 0 5.3 3 6.5 6 6.8-.4.4-.7 1.1-.8 2.2V22" />
  </svg>
);

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact() {
  return (
    <section id="contact" className="py-16 relative overflow-hidden bg-[#020617] border-t border-white/5">
      
      {/* Huge Watermark Background Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <h1 className="text-[16vw] md:text-[14vw] font-black text-white/[0.02] uppercase tracking-tighter whitespace-nowrap">
          CONNECT
        </h1>
      </div>

      <div className="max-w-3xl mx-auto px-6 relative z-10 text-center">
        
        {/* Header */}
        <motion.div 
          className="mb-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div 
            variants={headingVariants}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-bold uppercase tracking-widest mb-5"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-violet-500"></span>
            </span>
            Contact
          </motion.div>
          
          <motion.h2 
            variants={headingVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-wide mb-3"
          >
            Let's <span className="text-violet-400">Connect</span>
          </motion.h2>
          
          <motion.p 
            variants={paragraphVariants}
            className="text-zinc-400 text-sm md:text-base font-medium max-w-md mx-auto"
          >
            Open to work as a Software Developer. <br className="hidden md:block" />Feel free to reach out to me!
          </motion.p>
        </motion.div>

        {/* Compact Details / Links */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12"
        >
          <motion.a
            variants={buttonVariants}
            href="mailto:tishasaini2004@gmail.com"
            className="flex items-center gap-2.5 px-6 py-3 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.08] hover:border-violet-500/30 transition-all text-zinc-300 hover:text-white font-semibold text-sm w-full sm:w-auto justify-center group shadow-sm hover:shadow-md"
          >
            <Mail className="w-4 h-4 text-violet-400 group-hover:scale-110 transition-transform" />
            tishasaini2004@gmail.com
          </motion.a>
          
          <motion.a
            variants={buttonVariants}
            href="https://linkedin.com/in/tisha-saini-090110287"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-6 py-3 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.08] hover:border-violet-500/30 transition-all text-zinc-300 hover:text-white font-semibold text-sm w-full sm:w-auto justify-center group shadow-sm hover:shadow-md"
          >
            <Linkedin className="w-4 h-4 text-violet-400 group-hover:scale-110 transition-transform" />
            LinkedIn
          </motion.a>
          
          <motion.a
            variants={buttonVariants}
            href="https://github.com/tisha-saini-12"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-6 py-3 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.08] hover:border-violet-500/30 transition-all text-zinc-300 hover:text-white font-semibold text-sm w-full sm:w-auto justify-center group shadow-sm hover:shadow-md"
          >
            <Github className="w-4 h-4 text-violet-400 group-hover:scale-110 transition-transform" />
            GitHub
          </motion.a>
        </motion.div>

        {/* Compact Footer */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="pt-6 border-t border-white/[0.05] text-zinc-600 text-xs font-medium flex flex-col md:flex-row justify-between items-center gap-3 relative"
        >
          <p>© {new Date().getFullYear()} Tisha Saini. All rights reserved.</p>
          <p className="md:mr-12">Built with Next.js & Tailwind</p>

          {/* Back to Top Button */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="md:absolute right-0 top-6 p-2.5 rounded-full bg-white/[0.03] border border-white/[0.05] hover:bg-violet-500/10 hover:border-violet-500/30 hover:text-violet-400 transition-all text-zinc-400 group"
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform duration-300" />
          </button>
        </motion.div>

      </div>
    </section>
  );
}
