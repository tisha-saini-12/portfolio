"use client";

import { Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function MobileContact() {
  return (
    <section id="contact" className="py-20 px-6 bg-[#020617] relative border-t border-white/5 pb-32">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center text-center"
      >
        <span className="px-3 py-1 bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-bold uppercase tracking-widest rounded-full mb-6">
          Contact
        </span>
        
        <h2 className="text-4xl font-bold text-white tracking-wide mb-4">
          Let's <span className="text-violet-400">Connect</span>
        </h2>
        
        <p className="text-zinc-400 text-sm mb-10 max-w-[250px]">
          Open to work as a Software Developer. Feel free to reach out to me!
        </p>

        <div className="flex flex-col gap-3 w-full">
          <a href="mailto:tishasaini2004@gmail.com" className="flex items-center justify-center gap-3 w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-semibold active:scale-95 transition-transform">
            <Mail className="w-5 h-5 text-violet-400" /> Email Me
          </a>
          <a href="https://linkedin.com/in/tisha-saini-090110287" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-semibold active:scale-95 transition-transform">
            LinkedIn
          </a>
          <a href="https://github.com/tisha-saini-12" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-semibold active:scale-95 transition-transform">
            GitHub
          </a>
        </div>
      </motion.div>
    </section>
  );
}
