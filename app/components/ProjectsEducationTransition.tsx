"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Projects from "./Projects";
import EducationAchievements from "./EducationAchievements";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsEducationTransition() {
  const containerRef = useRef<HTMLDivElement>(null);
  const projectsWrapperRef = useRef<HTMLDivElement>(null);
  const educationWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only run on client after mount
    const ctx = gsap.context(() => {
      if (!projectsWrapperRef.current || !educationWrapperRef.current) return;

      // Ensure Education starts with the desired entry state
      gsap.set(educationWrapperRef.current, {
        opacity: 0,
      });

      // Create a unified timeline for pinning and animating
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: projectsWrapperRef.current,
          start: "bottom bottom", // Pin when the bottom of Projects hits the bottom of the viewport
          end: () => `+=${window.innerHeight}`, // Pin for exactly one screen height
          pin: true,
          pinSpacing: false, // Allows the next element (Education) to scroll up naturally and overlay
          scrub: 1, // Luxurious smooth scrub
        }
      });

      // 1. Projects scales down and fades out slightly
      tl.to(projectsWrapperRef.current, {
        scale: 0.95,
        opacity: 0.2,
        ease: "power2.inOut" // Premium easing
      }, 0);

      // 2. Education section fades in as it naturally scrolls up
      tl.to(educationWrapperRef.current, {
        opacity: 1,
        ease: "power2.inOut"
      }, 0);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full bg-[#020617] flex flex-col z-20 overflow-visible">
      {/* Projects Layer (Bottom) */}
      <div 
        ref={projectsWrapperRef} 
        className="w-full relative z-0 transform-gpu will-change-transform"
        style={{ transformOrigin: "bottom center" }}
      >
        <Projects />
      </div>

      {/* Education Layer (Top, overlays due to pinSpacing: false on the pin above) */}
      <div 
        ref={educationWrapperRef} 
        className="w-full relative z-10 bg-[#020617] transform-gpu will-change-transform"
      >
        <EducationAchievements />
      </div>
    </div>
  );
}
