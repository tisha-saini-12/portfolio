"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function MobileHero() {
  return (
    <section id="home" className="min-h-[100dvh] pt-20 pb-16 px-6 flex flex-col justify-center relative overflow-hidden bg-slate-950">
      <div className="absolute top-[10%] left-[5%] w-[300px] h-[300px] rounded-full bg-emerald-100/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[300px] h-[300px] rounded-full bg-violet-500/10 blur-[100px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-start gap-4"
      >
        <span className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] text-white/70 font-medium tracking-widest uppercase">
          Software Developer
        </span>
        
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-white mt-2 leading-tight">
          Hi, I'm <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-emerald-400 italic font-medium" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>Tisha Saini</span>
        </h1>
        
        <p className="text-white/60 font-light text-base leading-relaxed mt-2 max-w-sm">
          Full-stack Software Developer building scalable web applications using React.js, Next.js, Node.js, TypeScript, MongoDB, Supabase, and REST APIs.
        </p>

        <div className="flex flex-col w-full gap-3 mt-8">
          <a href="#contact" className="w-full flex items-center justify-center gap-2 py-4 bg-white text-black font-semibold rounded-2xl active:scale-95 transition-transform text-sm tracking-wide">
            Open to Work
          </a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="w-full flex items-center justify-center gap-2 py-4 bg-white/5 border border-white/20 text-white font-medium rounded-2xl active:scale-95 transition-transform text-sm tracking-wide">
            View Resume <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
