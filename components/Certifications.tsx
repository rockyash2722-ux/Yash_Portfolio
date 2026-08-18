"use client";

import { portfolio } from "@/data/portfolio";
import { Award, ExternalLink, Calendar } from "lucide-react";

export default function Certifications() {
  if (!portfolio.certifications || portfolio.certifications.length === 0) {
    return null;
  }

  return (
    <section id="certifications" className="py-20 relative bg-[#090e1a]/60 border-t border-b border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Certifications &amp; Training
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolio.certifications.map((cert) => (
            <div key={cert.id} className="p-6 rounded-2xl glass-panel glass-panel-hover flex flex-col justify-between">
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-100">{cert.name}</h3>
                <p className="text-sm text-cyan-400">{cert.organization}</p>
                <div className="flex items-center gap-1.5 text-xs text-slate-400 pt-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  <span>{cert.year}</span>
                </div>
              </div>

              {cert.certificateUrl && (
                <div className="pt-4 border-t border-white/5 mt-4">
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-cyan-300 hover:text-cyan-200"
                  >
                    <span>View Credential</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
