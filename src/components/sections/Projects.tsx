"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { projects } from "@/data/projects";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";
import { personal } from "@/data/personal";
import { GitHubIcon } from "@/components/icons/SocialIcons";

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="projects" className="py-24 px-6 bg-[#0d0d12]">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="// projects"
          title="Featured Projects"
          subtitle="A selection of things I've built — focused on AI, computer vision, and intelligent systems."
        />

        <div ref={ref} className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="mt-10 flex justify-center"
        >
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-[#8b8aa0] hover:text-[#f0eff6] border border-[#2a2a3a] hover:border-[#7c6af7]/40 px-5 py-2.5 rounded-lg transition-colors"
          >
            <GitHubIcon size={16} />
            View all on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
