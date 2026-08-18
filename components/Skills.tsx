"use client";

import { portfolio } from "@/data/portfolio";
import { Code, Database, Layout, Sparkles, Terminal, Layers } from "lucide-react";

export default function Skills() {
  const activeCategories = [
    {
      id: "programming",
      title: "Programming Languages",
      icon: Code,
      skills: portfolio.skills.programming,
      description: "Foundational programming and algorithmic problem solving",
      badgeColor: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
    },
    {
      id: "database",
      title: "Databases & Storage",
      icon: Database,
      skills: portfolio.skills.databases,
      description: "Relational database querying and structured data handling",
      badgeColor: "bg-blue-500/10 text-blue-300 border-blue-500/30",
    },
    {
      id: "frontend",
      title: "Frontend Markup",
      icon: Layout,
      skills: portfolio.skills.frontend,
      description: "Semantic web page structure and standard document markup",
      badgeColor: "bg-indigo-500/10 text-indigo-300 border-indigo-500/30",
    },
  ];

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
            <Terminal className="w-3.5 h-3.5" />
            <span>Technical Skills</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Current Technical Competencies
          </h2>
          <p className="text-slate-400 text-base">
            Verified core skills currently in active development.
          </p>
        </div>

        {/* Active Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {activeCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                className="p-6 rounded-2xl glass-panel glass-panel-hover flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center text-cyan-400">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 text-slate-400 border border-white/5">
                      {cat.skills.length} {cat.skills.length === 1 ? "Skill" : "Skills"}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-slate-100 mb-1.5">{cat.title}</h3>
                  <p className="text-xs text-slate-400 mb-5 leading-relaxed">{cat.description}</p>
                </div>

                <div className="pt-4 border-t border-white/5">
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium border ${cat.badgeColor}`}
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Academic Learning Pipeline Notice */}
        <div className="mt-8 p-5 rounded-xl bg-slate-900/40 border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-800/40 text-cyan-400 flex-shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-200">
                AI/ML &amp; Computer Science Core Curriculum
              </h4>
              <p className="text-xs text-slate-400">
                Additional algorithms, frameworks, and tools will be displayed as coursework and verified projects conclude.
              </p>
            </div>
          </div>
          <span className="text-xs font-mono px-3 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-800/50 text-cyan-300 flex-shrink-0">
            2nd Year Pipeline
          </span>
        </div>
      </div>
    </section>
  );
}
