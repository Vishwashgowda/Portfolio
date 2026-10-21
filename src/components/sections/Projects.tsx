"use client";
import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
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
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-14 px-6">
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

        {/* Integrated Project Cards List (Embedded Media, No Clunky Popups) */}
        <div className="flex flex-col gap-6">
          {filteredProjects.map((project, i) => {
            const previewImg = previewImages[project.id];

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="group relative rounded-2xl border border-[#1e1e30] bg-[#101018]/80 p-6 hover:border-[#3a3a54] hover:bg-[#12121e] transition-all overflow-hidden"
              >
                <div className="grid md:grid-cols-12 gap-6 items-start">
                  {/* Left Column: Project Details (7 cols) */}
                  <div className="md:col-span-7 flex flex-col gap-3">
                    {/* Header: Title + Category badge */}
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="font-bold text-lg sm:text-xl text-[#e8e7f0] group-hover:text-[#a89af9] transition-colors">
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

                    {/* Tagline */}
                    <p className="text-sm font-medium text-[#c4b8ff]">
                      {project.tagline}
                    </p>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-[#8b8aa0] leading-relaxed">
                      {project.description}
                    </p>

                    {/* Key Metric / Benchmark Result */}
                    {project.results && (
                      <div className="flex items-start gap-2 p-2.5 rounded-lg bg-[#151524] border border-[#22223a] text-xs font-mono text-[#a89af9]">
                        <Sparkles size={13} className="shrink-0 text-[#7c6af7] mt-0.5" />
                        <span>{project.results}</span>
                      </div>
                    )}

                    {/* Tech Stack Chips */}
                    {project.techStack && project.techStack.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#181824] border border-[#252538] text-[#8b8aa0]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Actions / Links */}
                    <div className="flex items-center gap-2.5 pt-2">
                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#8b8aa0] hover:text-[#a89af9] border border-[#222234] hover:border-[#7c6af7]/50 px-3 py-1.5 rounded-lg bg-[#161622] transition-all"
                          aria-label={`GitHub repo for ${project.title}`}
                        >
                          <GitHubIcon size={13} />
                          <span>View Code</span>
                          <ArrowUpRight size={13} />
                        </a>
                      ) : (
                        <span
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#6b6a80] border border-[#1e1e2c] px-3 py-1.5 rounded-lg bg-[#12121a]"
                          title="Private repository"
                        >
                          <Lock size={12} />
                          <span>Private Repo</span>
                        </span>
                      )}

                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#8b8aa0] hover:text-white border border-[#222234] hover:border-[#383850] px-3 py-1.5 rounded-lg bg-[#161622] transition-all"
                        >
                          <span>Live Demo</span>
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Embedded Visual Preview Window (5 cols) */}
                  {previewImg && (
                    <div className="md:col-span-5 w-full">
                      <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-[#25253a] group-hover:border-[#7c6af7]/40 bg-[#0d0d16] shadow-md transition-all">
                        <Image
                          src={previewImg}
                          alt={`${project.title} Preview`}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                          sizes="(max-width: 768px) 100vw, 360px"
                        />
                        {/* Subtle dark vignette */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                        
                        {/* Title pill over image */}
                        <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between px-2.5 py-1 rounded bg-[#0b0b14]/80 backdrop-blur-md border border-white/10 text-[10px] font-mono text-[#a89af9]">
                          <span>{project.title} system</span>
                          <span className="text-[#8b8aa0]">architecture</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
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
            className="inline-flex items-center gap-2 text-xs font-mono text-[#8b8aa0] hover:text-[#e8e7f0] transition-colors border border-[#222234] hover:border-[#3a3a52] px-3.5 py-2 rounded-lg bg-[#111118]"
          >
            <GitHubIcon size={14} />
            <span>View all repositories on GitHub</span>
            <ArrowUpRight size={13} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
