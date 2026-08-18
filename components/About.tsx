"use client";

import { portfolio } from "@/data/portfolio";
import { User, BookOpen, Target, Sparkles, CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 relative bg-[#090e1a]/60 border-t border-b border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
            <User className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Driven by Curiosity &amp; Structured Learning
          </h2>
          <p className="text-slate-400 text-base">
            An authentic look at my academic journey, technical focus, and goals.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8 rounded-2xl glass-panel relative overflow-hidden">
            <div className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-semibold text-slate-100 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-cyan-400" />
                <span>{portfolio.about.heading}</span>
              </h3>

              {portfolio.about.bio.map((paragraph, index) => (
                <p key={index} className="text-slate-300 leading-relaxed text-sm sm:text-base font-normal">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Consistent Academic Track</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Python &amp; SQL Foundations</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Internship Readiness</span>
              </div>
            </div>
          </div>

          {/* Key Academic Facts & Objectives */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            {/* Highlights Card */}
            <div className="p-6 rounded-2xl glass-panel space-y-4">
              <div className="flex items-center gap-2 text-slate-200 font-semibold text-base border-b border-white/10 pb-3">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Academic Overview</span>
              </div>
              <dl className="space-y-3">
                {portfolio.about.highlights.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-sm py-1 border-b border-white/5 last:border-0">
                    <dt className="text-slate-400">{item.label}</dt>
                    <dd className="font-medium text-slate-200 text-right">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Direct Goal Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-950/40 via-slate-900/60 to-blue-950/30 border border-cyan-500/20 space-y-2">
              <div className="flex items-center gap-2 text-cyan-300 font-semibold text-sm">
                <Target className="w-4 h-4 text-cyan-400" />
                <span>Current Objective</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Seeking undergraduate internships and mentorship opportunities where I can apply Python and database competencies to solve real-world problems while expanding AI/ML knowledge.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
