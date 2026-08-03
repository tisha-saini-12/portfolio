"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Code2, Database, Layout, Server, FileCode, FileJson } from "lucide-react";
import {
  staggerContainer,
  headingVariants,
  paragraphVariants,
  cardVariants,
} from "../utils/animations";

import { getTechIcon } from "../utils/techIcons";
// The project data updated to the user's real projects
const projectsData = [
  {
    num: "01 ",
    category: "Full Stack Developer",
    title: "FinTech & LegalTech Platform",
    liveLink: "https://www.lawdocscomply.com",
    description: "Built a full stack Compliance Management Software, Loan Origination System (LOS), and Loan Management System (LMS) for NBFCs and regulated entities. Dynamic dashboards, workflow automation, and compliance tracking modules end-to-end.",
    features: [
      "Integrated REST API and managed MongoDB/Supabase databases for efficient, secure data processing.",
      "Implemented secure, scalable features to streamline core business operations."
    ],
    tech: ["React.js", "Next.js", "TypeScript", "JavaScript", "Node.js", "UI-UX", "MongoDB", "Supabase", "REST API", "MFA", "GitHub", "Git", "Railway", "SEO/GEO", "Prompt enginnering", "claude/gemini/chatgpt"],
    image: "/lawdocs-dashboard.png",
  },
  {
    num: "02",
    category: "Full Stack Developer",
    title: "RBI-Compliant NBFC Website",
    liveLink: "#",
    description: "Developed a full stack, responsive corporate website aligned with RBI guidelines and regulatory requirements.",
    features: [
      "Implemented customer information pages, disclosure sections, and a mobile-friendly UI.",
      "Optimized website performance, SEO, and accessibility for improved user experience."
    ],
    tech: ["Next.js", "MongoDB", "Clerk", "Typescript", "GitHub", "Git", "Railway"],
    image: "",
  },
  {
    num: "03",
    category: "Frontend Developer",
    title: "Resume Builder",
    liveLink: "#",
    description: "Developed a dynamic resume builder application allowing users to easily create, customize, and export professional resumes.",
    features: [
      "Implemented real-time preview and seamless export functionality.",
      "Ensured a highly responsive and interactive user interface."
    ],
    tech: ["Next.js", "React.js", "JavaScript", "Tailwind CSS", "Supabase", "GitHub", "Git", "FramerMotion", "Vercel"],
    image: "",
  },
];

const Card = ({
  i,
  project,
  progress,
  range,
  targetScale,
  isLast,
}: {
  i: number;
  project: (typeof projectsData)[0];
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  isLast?: boolean;
}) => {
  const containerRef = useRef(null);

  // Scale down the card as the next one scrolls over it
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className={`md:h-[100vh] flex items-center justify-center md:sticky top-24 md:top-32 ${isLast ? "mb-10 md:mb-0" : "mb-[10vh] md:mb-[40vh]"}`}
    >
      <motion.div
        style={{
          scale,
          top: `calc(-5vh + ${i * 28}px)`, // Adjusts stacking offset
        }}
        className="relative flex flex-col w-[95%] md:w-[90%] max-w-[85rem] h-auto pb-8 md:pb-12 rounded-[24px] sm:rounded-[32px] md:rounded-[40px] border-2 border-white/10 bg-[#020617] p-4 sm:p-6 md:p-8 origin-top will-change-transform"
      >
        {/* Top Row */}
        <div className="flex flex-col md:flex-row md:items-start justify-between mb-6 md:mb-8 w-full shrink-0">
          <div className="flex items-center">
            <div className="flex flex-col pr-4 md:pr-6 border-r border-white/10 mr-4 md:mr-6">
              <span className="text-5xl md:text-7xl font-light text-white leading-none tracking-tighter">
                {project.num}
              </span>
              <span className="text-[#D7E2EA] text-[10px] md:text-xs font-light uppercase tracking-widest mt-1 md:mt-2 whitespace-nowrap">
                {project.category}
              </span>
            </div>
            <h3 className="text-white text-lg sm:text-2xl md:text-3xl lg:text-4xl font-medium tracking-tight -ml-1 md:-ml-2">
              {project.title}
            </h3>
          </div>

          <a
            href={project.liveLink}
            className="mt-4 md:mt-0 inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base hover:bg-[#D7E2EA]/10 transition-colors shrink-0"
          >
            Live Project
          </a>
        </div>

        {/* Middle Row - Content */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-10 mb-6 md:mb-8 shrink-0 flex-1">
          {/* Left Column - Text & Tech Stack */}
          <div className={`w-full ${project.image ? "md:w-[60%]" : "md:w-full"} flex flex-col gap-6 md:gap-8`}>
            <div className="flex flex-col gap-4">
              <p className="text-zinc-400 font-light text-base md:text-lg leading-relaxed">
                {project.description}
              </p>
              <ul className="space-y-3">
                {project.features?.map((feat, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3 text-zinc-300 text-sm md:text-base font-medium leading-relaxed">
                    <div className="w-2 h-2 rounded-full bg-[#D7E2EA] mt-1.5 md:mt-2 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap content-start gap-3 mt-auto">
              {project.tech?.map((t, tIdx) => (
                <span
                  key={tIdx}
                  className="flex items-center gap-2 px-3 py-2 rounded-full border border-white/20 bg-white/5 text-[#D7E2EA] text-xs font-medium tracking-wide uppercase"
                >
                  {getTechIcon(t)}
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column - Image or remove if not present */}
          {project.image && (
            <div className="relative w-full md:w-[40%] min-h-[250px] rounded-[16px] md:rounded-[24px] overflow-hidden border-2 border-white/10 shrink-0 shadow-lg group">
              <Image
                src={project.image}
                alt={`${project.title} Preview`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-w-768px) 100vw, 40vw"
              />
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default function Projects() {
  const container = useRef(null);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <section id="projects" className="relative bg-[#020617] -mt-10 md:-mt-14 pb-10 rounded-t-[40px] md:rounded-t-[60px] z-20">
      <div className="max-w-[100vw] mx-auto px-4 md:px-10 pt-16 md:pt-20">
        {/* Section Heading */}
        <motion.div
          className="flex flex-col items-center justify-center mb-10 md:mb-12 text-center"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h2
            variants={headingVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-wide mb-4"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            My<span className="italic font-extrabold text-violet-400"> Projects</span>
          </motion.h2>
          <motion.p
            variants={paragraphVariants}
            className="text-zinc-400 text-sm md:text-base max-w-2xl leading-relaxed"
          >
            A curated selection of my recent work, showcasing my expertise in building scalable web applications and delivering impactful digital solutions.
          </motion.p>
        </motion.div>

        {/* Sticky Stacking Cards Container */}
        <div ref={container} className="relative mt-[5vh]">
          {projectsData.map((project, i) => {
            const targetScale = 1 - (projectsData.length - 1 - i) * 0.03;
            return (
              <Card
                key={i}
                i={i}
                project={project}
                progress={scrollYProgress}
                range={[i * 0.25, 1]}
                targetScale={targetScale}
                isLast={i === projectsData.length - 1}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
