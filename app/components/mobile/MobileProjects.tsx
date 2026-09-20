"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const projectsData = [
  {
    num: "01",
    category: "Full Stack Developer",
    title: "FinTech & LegalTech Platform",
    liveLink: "https://www.lawdocscomply.com",
    description: "Delivered an end-to-end Compliance Management, LOS, and LMS platform live in production for NBFC clients.",
    tech: ["React.js", "TypeScript", "Node.js", "MongoDB", "Supabase", "REST APIs"],
    image: "/lawdocs-dashboard.png",
  },
  {
    num: "02",
    category: "Full Stack Developer",
    title: "AI Interview Preparation Platform",
    liveLink: "#",
    description: "Built an AI-powered interview platform with mock interviews, ATS resume analysis, and Gemini API integration.",
    tech: ["Next.js", "React.js", "TypeScript", "MongoDB", "Gemini API", "Tailwind CSS"],
    image: "",
  },
];

export default function MobileProjects() {
  return (
    <section id="projects" className="py-20 px-6 bg-[#020617] relative">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-10">
        <h2 className="text-4xl font-bold text-white tracking-wide" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
          My <span className="text-violet-500 italic font-medium">Projects</span>
        </h2>
      </div>

      <div className="flex flex-col gap-8">
        {projectsData.map((project, idx) => (
          <div key={idx} className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden flex flex-col">
            {project.image && (
              <div className="relative w-full aspect-video bg-zinc-900 border-b border-white/10">
                <Image src={project.image} alt={project.title} fill className="object-cover" />
              </div>
            )}
            
            <div className="p-6 flex flex-col">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl font-light text-white">{project.num}</span>
                <span className="text-xs font-bold uppercase tracking-widest text-violet-400">{project.category}</span>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t, i) => (
                  <span key={i} className="px-2 py-1 bg-white/5 border border-white/10 rounded text-[10px] font-bold text-zinc-300 uppercase">
                    {t}
                  </span>
                ))}
              </div>

              <a href={project.liveLink} className="w-full py-3 bg-white text-black font-bold text-sm rounded-xl text-center active:scale-95 transition-transform">
                View Project
              </a>
            </div>
          </div>
        ))}
      </div>
      </motion.div>
    </section>
  );
}
