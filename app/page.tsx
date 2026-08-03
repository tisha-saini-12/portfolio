import Navbar from "./components/Navbar";
import HeroAboutTransition from "./components/HeroAboutTransition";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import ProjectsEducationTransition from "./components/ProjectsEducationTransition";
import Contact from "./components/Contact";
import MobileApp from "./components/mobile/MobileApp";

export default function Home() {
  return (
    <>
      {/* --- DESKTOP LAYOUT --- */}
      <div className="hidden lg:flex flex-col min-h-screen text-zinc-900 selection:bg-emerald-500/20 selection:text-zinc-950">
        {/* Header Navigation */}
        <Navbar />

        {/* Main Content Layout */}
        <main className="flex-grow">
          {/* GSAP Sweep Transition for Hero -> About */}
          <HeroAboutTransition />

          {/* Skills Section */}
          <Skills />

          {/* Experience Section */}
          <Experience />

          {/* Projects -> Education Transition */}
          <ProjectsEducationTransition />

          {/* Contact Section */}
          <Contact />
        </main>
      </div>

      {/* --- MOBILE LAYOUT (NATIVE APP FEEL) --- */}
      <div className="block lg:hidden">
        <MobileApp />
      </div>
    </>
  );
}
