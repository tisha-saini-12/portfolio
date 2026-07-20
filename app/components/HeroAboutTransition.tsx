"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Hero from "./Hero";
import About from "./About";

gsap.registerPlugin(ScrollTrigger);

export default function HeroAboutTransition() {
  const containerRef = useRef<HTMLDivElement>(null);
  const aboutWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only run on client after mount
    const ctx = gsap.context(() => {
      // Initialize the mask variable to start off-screen to the LEFT
      const target = { val: -20 };

      // Make sure initial state is set
      if (aboutWrapperRef.current) {
        aboutWrapperRef.current.style.clipPath = `polygon(0% 0%, ${target.val}vw 0%, ${target.val + 15}vw 50%, ${target.val}vw 100%, 0% 100%)`;
      }

      gsap.to(target, {
        val: 105, // sweep completely past the RIGHT edge
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=120%", // wipe duration
          pin: true,
          scrub: 1, // heavy, luxurious scrub
        },
        onUpdate: function () {
          if (aboutWrapperRef.current) {
            // Apply polygon masking to create the sharp sweep
            const v = target.val;
            aboutWrapperRef.current.style.clipPath = `polygon(0% 0%, ${v}vw 0%, ${v + 15}vw 50%, ${v}vw 100%, 0% 100%)`;
          }
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full bg-[#020617]">
      {/* Background Hero Layer - Pinned in place via GSAP container pin */}
      <div className="w-full h-screen sticky top-0 left-0 overflow-hidden">
        <Hero />
      </div>

      {/* Foreground About Layer - Wiped in via GSAP */}
      <div
        ref={aboutWrapperRef}
        className="absolute top-0 left-0 w-full min-h-screen z-10"
        style={{
          willChange: "clip-path",
        }}
      >
        <About />
      </div>
    </div>
  );
}
