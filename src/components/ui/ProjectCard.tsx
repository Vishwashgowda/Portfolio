"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Lock } from "lucide-react";
import type { Project } from "@/data/projects";
import Badge from "./Badge";
import { GitHubIcon } from "@/components/icons/SocialIcons";

export default function ProjectCard({ project }: { project: Project }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const categoryColors: Record<string, string> = {
    "ai-ml": "bg-violet-500/10 text-violet-400 border-violet-500/30",
    "computer-vision": "bg-blue-500/10 text-blue-400 border-blue-500/30",
    rag: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    analytics: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    web: "bg-rose-500/10 text-rose-400 border-rose-500/30",
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="group relative flex flex-col gap-4 rounded-xl border border-[#2a2a3a] bg-[#111118] p-6 hover:border-[#7c6af7]/40 transition-colors duration-300 h-full"
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <span
            className={`inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border mb-2 ${
              categoryColors[project.category] ??
              "bg-[#1a1a24] text-[#8b8aa0] border-[#2a2a3a]"
            }`}
          >
            {project.category.replace("-", " ")}
          </span>
          <h3 className="text-lg font-semibold text-[#f0eff6] group-hover:text-[#a89af9] transition-colors">
            {project.title}
          </h3>
        </div>
        <div className="flex items-center gap-2 shrink-0 mt-1">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8b8aa0] hover:text-[#f0eff6] transition-colors"
              aria-label={`GitHub repository for ${project.title}`}
            >
              <GitHubIcon size={17} />
            </a>
          ) : (
            <span className="text-[#4a4a5a]" title="Private repository">
              <Lock size={15} />
            </span>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8b8aa0] hover:text-[#f0eff6] transition-colors"
              aria-label={`Live demo for ${project.title}`}
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>

      <p className="text-[#8b8aa0] text-sm leading-relaxed">{project.tagline}</p>

      {project.results && (
        <div className="rounded-lg bg-[#7c6af7]/5 border border-[#7c6af7]/15 px-3 py-2">
          <p className="text-xs font-mono text-[#a89af9] leading-relaxed">{project.results}</p>
        </div>
      )}

      <div className="flex flex-wrap gap-1.5 mt-auto">
        {project.techStack.slice(0, 5).map((tech) => (
          <Badge key={tech}>{tech}</Badge>
        ))}
        {project.techStack.length > 5 && (
          <Badge>+{project.techStack.length - 5}</Badge>
        )}
      </div>

      {project.status === "private" && (
        <p className="text-[10px] text-[#4a4a5a] font-mono mt-1">
          Private repository
        </p>
      )}
    </motion.div>
  );
}
