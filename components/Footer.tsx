"use client";

import { portfolio } from "@/data/portfolio";
import { Terminal, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/10 bg-[#060910] text-slate-400 py-12 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/5">
          {/* Brand & Designation */}
          <div className="flex items-center gap-3 text-center md:text-left">
            <div className="w-10 h-10 rounded-xl bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <div className="text-base font-semibold text-slate-100">{portfolio.name}</div>
              <div className="text-xs text-slate-400 font-normal">{portfolio.role} &bull; GLA University</div>
            </div>
          </div>

          {/* Direct Email Link */}
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <Mail className="w-4 h-4 text-cyan-400" />
            <a
              href={`mailto:${portfolio.email}`}
              className="text-slate-300 hover:text-cyan-300 transition-colors"
            >
              {portfolio.email}
            </a>
          </div>

          {/* Back to top button */}
          <button
            type="button"
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/30 transition-all flex items-center gap-1.5 text-xs"
            aria-label="Scroll to top"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 text-center sm:text-left">
          <p>&copy; {new Date().getFullYear()} {portfolio.name}. All rights reserved.</p>
          <p className="font-mono text-[11px]">Built with Next.js, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
