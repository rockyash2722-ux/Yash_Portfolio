"use client";

import { portfolio } from "@/data/portfolio";
import { Trophy, Calendar } from "lucide-react";

export default function Achievements() {
  if (!portfolio.achievements || portfolio.achievements.length === 0) {
    return null;
  }

  return (
    <section id="achievements" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5" />
            <span>Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Honors &amp; Achievements
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolio.achievements.map((item) => (
            <div key={item.id} className="p-6 rounded-2xl glass-panel glass-panel-hover space-y-2">
              <h3 className="text-lg font-bold text-slate-100">{item.title}</h3>
              {item.organization && <p className="text-sm text-cyan-400">{item.organization}</p>}
              {item.year && (
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  <span>{item.year}</span>
                </div>
              )}
              {item.description && (
                <p className="text-xs text-slate-300 pt-2 border-t border-white/5">{item.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
