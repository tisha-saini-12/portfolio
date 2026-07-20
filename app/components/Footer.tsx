"use client";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.04] py-8 bg-[#09090b]">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">
            &copy; {new Date().getFullYear()} Tisha Saini. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <span className="text-zinc-600 text-xs font-medium">
            Designed & Engineered with Next.js & Tailwind CSS
          </span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-zinc-500 hover:text-emerald-400 text-xs font-bold transition-colors cursor-pointer"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
