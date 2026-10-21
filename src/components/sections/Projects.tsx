"use client";
import React, { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { projects } from "@/data/projects";
import { personal } from "@/data/personal";
import { ArrowUpRight, Lock, ExternalLink, Sparkles } from "lucide-react";
import { GitHubIcon } from "@/components/icons/SocialIcons";

const categoryLabel: Record<string, string> = {
  "ai-ml": "AI / ML",
  "computer-vision": "AI / Vision",
  rag: "AI / RAG",
  analytics: "AI / Analytics",
  web: "Web",
};

const previewImages: Record<string, string> = {
  gritsense: "/gritsense.jpg",
  "agro-veritas": "/agroveritas.jpg",
  facepaint: "/facepaint.jpg",
};

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-14 px-6" onMouseMove={handleMouseMove}>
      <div className="max-w-4xl mx-auto">
        {/* Section Heading & Category Filters */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <motion.h2
              ref={ref}
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45 }}
              className="text-xl font-bold text-[#e8e7f0] tracking-tight"
            >
              Featured Projects
            </motion.h2>
            <p className="text-xs font-mono text-[#8b8aa0] mt-1">
              Production pipelines, computer vision models, and generative AI systems
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
            {[
              { id: "all", label: "All" },
              { id: "computer-vision", label: "Vision" },
              { id: "rag", label: "RAG" },
              { id: "ai-ml", label: "Deep Learning" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  activeFilter === tab.id
                    ? "bg-[#7c6af7] text-white font-medium shadow-sm"
                    : "border border-[#222234] bg-[#111118]/60 text-[#8b8aa0] hover:text-[#e8e7f0] hover:border-[#333348]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Expanded Project Cards List */}
        <div className="flex flex-col gap-6">
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
              className="group relative rounded-xl border border-[#1e1e30] bg-[#101018]/70 p-6 hover:border-[#35354e] hover:bg-[#12121e] transition-all"
            >
              <div className="flex flex-col gap-3">
                {/* Header Row: Title + Category + Status + Link */}
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-3">
                    <h3 className="font-bold text-lg text-[#e8e7f0] group-hover:text-[#a89af9] transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#181824] border border-[#26263a] text-[#8b8aa0]">
                      // {categoryLabel[project.category] ?? project.category}
                    </span>
                    {project.status === "wip" && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400">
                        In Progress
                      </span>
                    )}
                  </div>

                  {/* Actions / Links */}
                  <div className="flex items-center gap-2.5">
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-[#8b8aa0] hover:text-[#a89af9] border border-[#222234] hover:border-[#7c6af7]/50 px-2.5 py-1 rounded-md bg-[#161622] transition-all"
                        aria-label={`GitHub repo for ${project.title}`}
                      >
                        <GitHubIcon size={13} />
                        <span>Code</span>
                        <ArrowUpRight size={13} />
                      </a>
                    ) : (
                      <span
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-[#6b6a80] border border-[#1e1e2c] px-2.5 py-1 rounded-md bg-[#12121a]"
                        title="Private repository"
                      >
                        <Lock size={12} />
                        <span>Private</span>
                      </span>
                    )}

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-[#8b8aa0] hover:text-white border border-[#222234] hover:border-[#383850] px-2.5 py-1 rounded-md bg-[#161622] transition-all"
                      >
                        <span>Demo</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Tagline */}
                <p className="text-sm font-medium text-[#c4b8ff]">
                  {project.tagline}
                </p>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#8b8aa0] leading-relaxed">
                  {project.description}
                </p>

                {/* Key Metric / Benchmark Result (if available) */}
                {project.results && (
                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#151524] border border-[#22223a] text-xs font-mono text-[#a89af9]">
                    <Sparkles size={13} className="shrink-0 text-[#7c6af7]" />
                    <span>{project.results}</span>
                  </div>
                )}

                {/* Tech Stack Chips */}
                {project.techStack && project.techStack.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#181824] border border-[#252538] text-[#8b8aa0] hover:text-[#e8e7f0] transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* GitHub link footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="mt-8 flex justify-end"
        >
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#8b8aa0] hover:text-[#e8e7f0] transition-colors border border-[#222234] hover:border-[#3a3a52] px-3 py-1.5 rounded-lg bg-[#111118]"
          >
            <GitHubIcon size={14} />
            <span>View all repositories on GitHub</span>
            <ArrowUpRight size={13} />
          </a>
        </motion.div>
      </div>

      {/* Floating Hover Preview Card (Follows cursor) */}
      <AnimatePresence>
        {hovered && previewImages[hovered] && (
          <motion.div
            key={hovered}
            initial={{ opacity: 0, scale: 0.92, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="fixed z-50 pointer-events-none rounded-xl overflow-hidden shadow-2xl border border-[#2a2a3e] hidden md:block"
            style={{
              left: Math.min(mousePos.x + 24, window.innerWidth - 320),
              top: Math.max(mousePos.y - 120, 20),
              width: 290,
              height: 180,
            }}
          >
            <Image
              src={previewImages[hovered]}
              alt={hovered}
              fill
              className="object-cover"
              sizes="290px"
            />
            {/* Project name overlay */}
            <div className="absolute bottom-0 left-0 right-0 px-3 py-2 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
              <p className="text-xs font-mono text-[#a89af9] font-medium">
                {projects.find((p) => p.id === hovered)?.title}
              </p>
              <p className="text-[11px] text-[#8b8aa0] truncate">
                {projects.find((p) => p.id === hovered)?.tagline}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
