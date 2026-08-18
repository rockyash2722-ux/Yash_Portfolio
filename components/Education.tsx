"use client";

import { portfolio } from "@/data/portfolio";
import { GraduationCap, Calendar, Award, School, MapPin } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-20 relative bg-[#090e1a]/60 border-t border-b border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Education Timeline
          </h2>
          <p className="text-slate-400 text-base">
            Formal education and current undergraduate program progression.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Connecting Line */}
          <div
            aria-hidden="true"
            className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyan-500/50 via-blue-500/30 to-indigo-500/10 -translate-x-1/2"
          />

          <div className="space-y-8 sm:space-y-12">
            {portfolio.education.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Center Node Marker */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-6 z-10 w-8 h-8 rounded-full bg-[#080c14] border-2 border-cyan-400 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                    <div className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                  </div>

                  {/* Card Content */}
                  <div className="w-full sm:w-1/2 pl-12 sm:pl-0 sm:px-8">
                    <div className="p-6 rounded-2xl glass-panel glass-panel-hover space-y-3 relative">
                      {/* Current tag for undergraduate */}
                      {item.currentYear && (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                          <span>Currently in {item.currentYear}</span>
                        </div>
                      )}

                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-lg font-bold text-slate-100">{item.institution}</h3>
                          <p className="text-sm font-medium text-cyan-400">{item.degree}</p>
                        </div>
                      </div>

                      {item.field && (
                        <p className="text-xs text-slate-300 font-medium">
                          {item.field}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-500" />
                          <span>{item.period}</span>
                        </div>

                        {item.score && (
                          <div className="flex items-center gap-1 font-semibold text-cyan-300 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/40">
                            <Award className="w-3.5 h-3.5 text-cyan-400" />
                            <span>Score: {item.score}</span>
                          </div>
                        )}
                      </div>

                      {item.description && (
                        <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-white/5">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
