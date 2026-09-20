"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function MobileAbout() {
  return (
    <section id="about" className="py-20 px-6 bg-[#020617] relative">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col gap-10"
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
            <span className="text-violet-400 font-bold text-lg">Me</span>
          </div>
          <h2 className="text-4xl font-bold text-white tracking-wide" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
            About <span className="italic text-violet-400 font-medium">Me</span>.
          </h2>
        </div>

        <div className="relative w-full aspect-square max-w-[280px] mx-auto rounded-3xl overflow-hidden border border-white/10 bg-white/5">
          <Image src="/tisha-avatar.png" alt="Tisha Saini" fill className="object-cover p-2 drop-shadow-2xl" sizes="(max-w-768px) 100vw, 50vw" />
        </div>

        <div className="space-y-5 text-white/60 font-light text-[15px] leading-relaxed">
          <p>
            <strong className="text-white font-normal">I'm Tisha Saini</strong>, a Software Developer with ~1 year of experience building full-stack web applications using <strong className="text-white/90 font-normal">React.js, Next.js, Node.js, TypeScript, MongoDB, Supabase, and REST APIs</strong>.
          </p>
          <p>
            At <strong className="text-white font-normal">Lawdocs</strong>, I architected Compliance Management Systems (CMS), Loan Origination Systems (LOS), and Loan Management Systems (LMS) for NBFCs.
          </p>
          <p>
            <strong className="text-violet-400 font-normal">I'm open to full-time Software Developer opportunities.</strong>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-2">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <p className="text-[10px] text-white/40 uppercase tracking-widest mb-1.5 font-bold">Role</p>
            <p className="text-sm text-white font-medium">Software Dev</p>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <p className="text-[10px] text-white/40 uppercase tracking-widest mb-1.5 font-bold">Location</p>
            <p className="text-sm text-white font-medium">Jaipur, India</p>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <p className="text-[10px] text-white/40 uppercase tracking-widest mb-1.5 font-bold">Education</p>
            <p className="text-sm text-white font-medium">B.Tech (ECE)</p>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <p className="text-[10px] text-white/40 uppercase tracking-widest mb-1.5 font-bold">Status</p>
            <p className="text-sm text-emerald-400 font-medium">Open to Work</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
