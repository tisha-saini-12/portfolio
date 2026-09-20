"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let prevScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 20);

      if (currentScrollY <= 50) {
        setVisible(true);
      } else if (currentScrollY > prevScrollY + 5) {
        // Hide when scrolling down
        setVisible(false);
      } else if (currentScrollY < prevScrollY - 5) {
        // Show when scrolling up
        setVisible(true);
      }

      prevScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{
        y: visible || mobileOpen ? 0 : -100,
        opacity: visible || mobileOpen ? 1 : 0
      }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-[#020617]/85 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/50"
          : "py-4 bg-transparent"
      }`}
    >
      <div className="max-w-[90rem] w-full mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Left: Logo */}
          <a
            href="#home"
            className="flex items-center justify-center w-18 h-18 rounded-full bg-transparent overflow-hidden hover:scale-110 transition-transform duration-300"
          >
            <Image src="/image copy.png" alt="Logo" width={66} height={66} className="w-full h-full object-cover" />
          </a>

          {/* Center: Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                className="group relative px-4 py-2 text-[11px] font-bold uppercase tracking-[0.15em] text-white/60 hover:text-white transition-colors duration-300"
              >
                {link.label}
                <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 h-[2px] w-0 bg-violet-400 rounded-full transition-all duration-300 ease-out group-hover:w-[60%]" />
              </motion.a>
            ))}
          </nav>

          {/* Right: CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <MagneticButton>
              <a
                href="#contact"
                className="hidden md:flex px-6 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-[0.1em] bg-white text-black items-center gap-2 shadow-md shadow-white/5 transition-all duration-300 hover:bg-zinc-200 hover:scale-105 active:scale-95"
              >
                Let&apos;s Talk
                <span className="text-sm">→</span>
              </a>
            </MagneticButton>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden flex flex-col items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm gap-1.5 transition-all duration-300 hover:bg-white/10"
              aria-label="Toggle menu"
            >
              <span
                className={`block w-4 h-[1.5px] bg-white rounded-full transition-all duration-300 origin-center ${mobileOpen ? "rotate-45 translate-y-[4px]" : ""
                  }`}
              />
              <span
                className={`block w-4 h-[1.5px] bg-white rounded-full transition-all duration-300 origin-center ${mobileOpen ? "-rotate-45 -translate-y-[4px]" : ""
                  }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden"
          >
            <div className="mx-4 mt-2 p-5 rounded-2xl bg-zinc-950/90 backdrop-blur-xl border border-white/10 shadow-xl shadow-black/50">
              <nav className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="px-4 py-3 text-[11px] font-bold uppercase tracking-[0.1em] text-white/60 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-200"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>
              <div className="mt-4 pt-4 border-t border-white/10">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-[11px] font-bold uppercase tracking-[0.1em] bg-white text-black shadow-md transition-all duration-300 hover:bg-zinc-200"
                >
                  Let&apos;s Talk <span>→</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

/* ─── Magnetic Hover Button Wrapper ─── */
function MagneticButton({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate(0, 0)";
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="magnetic-btn"
    >
      {children}
    </div>
  );
}
