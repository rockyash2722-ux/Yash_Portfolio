"use client";

import { portfolio } from "@/data/portfolio";
import { Globe, ExternalLink, Code2 } from "lucide-react";

export default function CodingProfiles() {
  const activeProfiles = portfolio.codingProfiles?.filter((p) => p.url && p.url.trim().length > 0) || [];

  if (activeProfiles.length === 0) {
    return null;
  }

  return (
    <section id="profiles" className="py-16 relative bg-[#090e1a]/60 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
            <Globe className="w-3.5 h-3.5" />
            <span>Coding Profiles</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Competitive &amp; Developer Profiles
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {activeProfiles.map((p) => (
            <a
              key={p.platform}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl glass-panel glass-panel-hover flex items-center gap-3 border border-white/10 text-slate-200 hover:text-cyan-300"
            >
              <Code2 className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-medium">{p.platform}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
