"use client";

import MobileNav from "./MobileNav";
import MobileHero from "./MobileHero";
import MobileAbout from "./MobileAbout";
import MobileSkills from "./MobileSkills";
import MobileExperience from "./MobileExperience";
import MobileProjects from "./MobileProjects";
import MobileContact from "./MobileContact";

export default function MobileApp() {
  return (
    <div className="flex flex-col min-h-[100dvh] bg-[#020617] text-zinc-900 selection:bg-emerald-500/20 selection:text-zinc-950 font-[family-name:var(--font-outfit)]">
      {/* Top Header - Simple and fixed */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-[#020617]/90 backdrop-blur-md z-[100] border-b border-white/5 flex items-center px-6">
        <div className="flex items-center justify-center w-10 h-10 rounded-full overflow-hidden bg-transparent border border-white/10">
          {/* Re-using the same logo from Desktop Navbar */}
          <img src="/image copy.png" alt="Logo" className="w-full h-full object-cover" />
        </div>
        <span className="ml-3 text-white font-bold tracking-widest text-sm" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>TS.</span>
      </header>

      {/* Main Content Areas */}
      <main className="flex-grow w-full overflow-x-hidden">
        <MobileHero />
        <MobileAbout />
        <MobileSkills />
        <MobileExperience />
        <MobileProjects />
        <MobileContact />
      </main>

      {/* Bottom Tab Navigation */}
      <MobileNav />
    </div>
  );
}
