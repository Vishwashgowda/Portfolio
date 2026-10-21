"use client";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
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

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  return (
    <section id="projects" className="py-24 px-6" onMouseMove={handleMouseMove}>
      <div className="max-w-3xl mx-auto">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-xl font-semibold text-[#e8e7f0] mb-10"
        >
          Projects
        </motion.h2>

        <div className="flex flex-col">
          {/* Group label */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-[10px] font-mono text-[#7c6af7] uppercase tracking-widest mb-1 flex items-center gap-2"
          >
            <span className="text-[#7c6af7]">📁</span> Main Projects
          </motion.p>

          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.14 + i * 0.07 }}
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
              className="group flex items-center justify-between gap-4 py-3.5 border-b border-[#1e1e30] last:border-0 -mx-4 px-4 hover:bg-[#ffffff03] rounded-lg transition-colors cursor-default"
            >
              {/* Left */}
              <div className="flex items-baseline gap-4 min-w-0">
                <span
                  className={`font-semibold text-[15px] transition-colors whitespace-nowrap shrink-0 ${
                    hovered === project.id ? "text-[#a89af9]" : "text-[#e8e7f0]"
                  }`}
                >
                  {project.title}
                </span>
                <span className="text-[#3a3a52] text-sm truncate hidden sm:block">
                  {project.tagline}
                </span>
              </div>

              {/* Right */}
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
                  >
                    <ArrowUpRight size={15} />
                  </a>
                ) : (
                  <span className="text-[#3a3a52]" title="Private repo">
                    <Lock size={13} />
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* GitHub */}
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

      {/* Hover preview — follows cursor, fixed position */}
      <AnimatePresence>
        {hovered && previewImages[hovered] && (
          <motion.div
            key={hovered}
            initial={{ opacity: 0, scale: 0.92, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="fixed z-50 pointer-events-none rounded-xl overflow-hidden shadow-2xl border border-[#2a2a3e]"
            style={{
              left: mousePos.x + 24,
              top: mousePos.y - 120,
              width: 280,
              height: 175,
            }}
          >
            <Image
              src={previewImages[hovered]}
              alt={hovered}
              fill
              className="object-cover"
              sizes="280px"
            />
            {/* Project name overlay */}
            <div className="absolute bottom-0 left-0 right-0 px-3 py-2 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-xs font-mono text-[#a89af9]">
                {projects.find((p) => p.id === hovered)?.title} —{" "}
                {projects.find((p) => p.id === hovered)?.tagline}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
