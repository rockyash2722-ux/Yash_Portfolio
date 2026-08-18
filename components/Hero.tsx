"use client";

import { useEffect, useRef } from "react";
import { portfolio } from "@/data/portfolio";
import {
  ArrowRight,
  Mail,
  FileDown,
  Sparkles,
  Cpu,
  Database,
  Code2,
  GraduationCap,
} from "lucide-react";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);

    // AI / Neural Network Particle Node Graph
    const nodeCount = 28;
    const nodes: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
    }[] = [];

    const colors = ["#22d3ee", "#38bdf8", "#818cf8", "#67e8f9"];

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2.2 + 1.2,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Connect lines
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            const opacity = (1 - dist / 110) * 0.25;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.shadowColor = node.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[90vh] pt-32 pb-20 flex items-center justify-center overflow-hidden bg-grid-pattern"
    >
      {/* Ambient background glows */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Introduction & Call to Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Honest Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-medium backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>GLA University &bull; 3rd Year Undergrad</span>
            </div>

            {/* Name & Role */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
                Hi, I&apos;m{" "}
                <span className="text-gradient-accent">{portfolio.name}</span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-slate-300 flex items-center justify-center lg:justify-start gap-2">
                <Cpu className="w-5 h-5 text-cyan-400" />
                <span>{portfolio.role}</span>
              </p>
            </div>

            {/* Real Honest Tagline */}
            <p className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed font-normal">
              {portfolio.tagline}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium shadow-lg shadow-cyan-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-white/10 hover:border-cyan-500/40 text-slate-200 hover:text-white font-medium transition-all"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>Contact Me</span>
              </a>

              {/* Resume button shown only if real resume URL is provided */}
              {portfolio.resumeUrl ? (
                <a
                  href={portfolio.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-white/10 hover:border-blue-500/40 text-slate-200 font-medium transition-all"
                >
                  <FileDown className="w-4 h-4 text-blue-400" />
                  <span>Download Resume</span>
                </a>
              ) : null}
            </div>

            {/* Quick Facts Chips */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-lg bg-slate-900/40 border border-white/5 text-left">
                <span className="text-xs text-slate-500 block">Focus Track</span>
                <span className="text-sm font-semibold text-slate-200">AI & Machine Learning</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/40 border border-white/5 text-left">
                <span className="text-xs text-slate-500 block">Degree Span</span>
                <span className="text-sm font-semibold text-slate-200">2025 &mdash; 2029</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/40 border border-white/5 text-left col-span-2 sm:col-span-1">
                <span className="text-xs text-slate-500 block">Current Metric</span>
                <span className="text-sm font-semibold text-cyan-400">70% Aggregate</span>
              </div>
            </div>
          </div>

          {/* Right Column: Custom AI & Developer Graphic (No stock photos) */}
          <div className="lg:col-span-5 flex items-center justify-center relative">
            <div className="w-full max-w-[420px] aspect-square relative rounded-2xl p-1 bg-gradient-to-b from-cyan-500/20 via-blue-500/10 to-transparent border border-white/10 shadow-2xl overflow-hidden backdrop-blur-xl">
              {/* Particle / Neural Canvas */}
              <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
              />

              {/* Central Abstract Terminal & AI HUD Overlay */}
              <div className="relative h-full flex flex-col justify-between p-5 z-10">
                {/* HUD Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                    <span className="text-xs font-mono text-slate-400 ml-1">yash@cse-aiml</span>
                  </div>
                  <span className="text-[11px] font-mono text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/40">
                    Active
                  </span>
                </div>

                {/* Floating Tech Badges within HUD */}
                <div className="space-y-3 my-auto">
                  <div className="p-3 rounded-xl bg-[#0b1222]/85 border border-cyan-500/30 backdrop-blur-md shadow-lg shadow-black/40 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-cyan-500/15 text-cyan-400 border border-cyan-500/20">
                      <Code2 className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-cyan-400">Core Language</div>
                      <div className="text-sm font-semibold text-slate-200">Python Programming</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#0b1222]/85 border border-blue-500/30 backdrop-blur-md shadow-lg shadow-black/40 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-500/15 text-blue-400 border border-blue-500/20">
                      <Database className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-blue-400">Data & Queries</div>
                      <div className="text-sm font-semibold text-slate-200">MySQL Database</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#0b1222]/85 border border-indigo-500/30 backdrop-blur-md shadow-lg shadow-black/40 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-indigo-500/15 text-indigo-400 border border-indigo-500/20">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-indigo-400">Academics</div>
                      <div className="text-sm font-semibold text-slate-200">GLA University CSE AI-ML</div>
                    </div>
                  </div>
                </div>

                {/* HUD Footer status */}
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-2 border-t border-white/5">
                  <span className="flex items-center gap-1.5 text-slate-300">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Learning & Skill Building</span>
                  </span>
                  <span className="text-slate-500">Year 3 / 4</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
