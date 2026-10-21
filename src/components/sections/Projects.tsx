"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { projects } from "@/data/projects";
import { personal } from "@/data/personal";
import { ArrowUpRight, Lock } from "lucide-react";
import { GitHubIcon } from "@/components/icons/SocialIcons";

const categoryLabel: Record<string, string> = {
  "ai-ml": "AI / ML",
  "computer-vision": "AI / Vision",
  rag: "AI / RAG",
  analytics: "AI / Analytics",
  web: "Web",
};

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-xl font-semibold text-[#e8e7f0] mb-2"
        >
          Projects
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="text-sm text-[#3a3a52] font-mono mb-10"
        >
          Things I&apos;ve built
        </motion.p>

        {/* Project list */}
        <div className="flex flex-col">
          {/* Featured label */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.12 }}
            className="text-[10px] font-mono text-[#3a3a52] uppercase tracking-widest mb-3 ml-0"
          >
            // Main Projects
          </motion.p>

          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.14 + i * 0.07 }}
              className="group flex items-center justify-between gap-4 py-4 border-b border-[#1e1e30] last:border-0 -mx-4 px-4 hover:bg-[#ffffff03] rounded-lg transition-colors cursor-default"
            >
              {/* Left — name + description */}
              <div className="flex items-baseline gap-4 min-w-0">
                <span className="font-semibold text-[#e8e7f0] text-[15px] group-hover:text-[#a89af9] transition-colors whitespace-nowrap shrink-0">
                  {project.title}
                </span>
                <span className="text-[#3a3a52] text-sm truncate hidden sm:block">
                  {project.tagline}
                </span>
              </div>

              {/* Right — category tag + links */}
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-mono text-[#7a798e] hidden sm:block">
                  // {categoryLabel[project.category] ?? project.category}
                </span>
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#3a3a52] hover:text-[#a89af9] transition-colors"
                    aria-label={`GitHub for ${project.title}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ArrowUpRight size={15} />
                  </a>
                ) : (
                  <span className="text-[#3a3a52]" title="Private">
                    <Lock size={13} />
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* GitHub link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="mt-8"
        >
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-[#7a798e] hover:text-[#e8e7f0] transition-colors font-mono"
          >
            <GitHubIcon size={14} />
            github.com/Vishwashgowda
            <ArrowUpRight size={13} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
