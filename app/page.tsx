import Navbar from "./components/Navbar";
import HeroAboutTransition from "./components/HeroAboutTransition";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import ProjectsEducationTransition from "./components/ProjectsEducationTransition";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen text-zinc-900 selection:bg-emerald-500/20 selection:text-zinc-950">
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
  );
}
