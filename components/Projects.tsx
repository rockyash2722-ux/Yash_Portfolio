"use client";

import { portfolio, ProjectItem } from "@/data/portfolio";
import { FolderGit2, ExternalLink, Sparkles, Hammer, CheckCircle, Code2 } from "lucide-react";
import Image from "next/image";

export default function Projects() {
  const hasProjects = portfolio.projects && portfolio.projects.length > 0;

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Practical Projects
          </h2>
          <p className="text-slate-400 text-base">
            Software solutions and experiments built to apply computer science and AI concepts.
          </p>
        </div>

        {hasProjects ? (
          /* Dynamic Projects Grid (When items are added in portfolio.ts) */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.projects.map((project: ProjectItem) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          /* Honest, Professional Empty State */
          <div className="max-w-2xl mx-auto p-8 sm:p-10 rounded-2xl glass-panel text-center relative overflow-hidden border border-cyan-500/20">
            <div
              aria-hidden="true"
              className="absolute -top-24 left-1/2 -translate-x-1/2 w-48 h-48 bg-cyan-500/10 blur-3xl rounded-full pointer-events-none"
            />

            <div className="w-16 h-16 rounded-2xl bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mx-auto mb-5 shadow-lg shadow-cyan-500/20">
              <Hammer className="w-8 h-8 animate-pulse" />
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-slate-100 mb-2">
              Projects are currently being built
            </h3>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-md mx-auto mb-6">
              I am currently working on practical programming and database implementations. Verified project case studies and code repositories will appear here soon.
            </p>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/80 border border-white/10 text-xs font-mono text-cyan-300">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>Pipeline: Python &amp; SQL problem sets in progress</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="rounded-2xl glass-panel glass-panel-hover flex flex-col justify-between overflow-hidden border border-white/10">
      {project.image && (
        <div className="relative w-full h-48 bg-slate-900 overflow-hidden border-b border-white/10">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      )}

      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-slate-100">{project.title}</h3>
          <p className="text-sm text-slate-300 leading-relaxed">{project.description}</p>

          {project.problem && (
            <div className="p-3 rounded-lg bg-slate-900/60 border border-white/5 text-xs text-slate-300">
              <strong className="text-cyan-400 block mb-1">Problem Addressed:</strong>
              {project.problem}
            </div>
          )}

          {project.features && project.features.length > 0 && (
            <ul className="space-y-1 pt-2">
              {project.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-400">
                  <CheckCircle className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          {/* Tech stack badges */}
          <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5 mb-4">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded-md bg-cyan-950/40 text-cyan-300 border border-cyan-800/40 text-xs font-mono"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex items-center gap-3 pt-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Code</span>
              </a>
            )}
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
