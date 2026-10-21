"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/data/experience";

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="experience" className="py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-xl font-semibold text-[#e8e7f0] mb-8"
          ref={ref}
        >
          Experience
        </motion.h2>

        <div className="flex flex-col">
          {experience.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group relative flex flex-col gap-2.5 py-6 border-b border-[#1e1e30] last:border-0 hover:bg-[#ffffff03] transition-colors -mx-4 px-4 rounded-lg"
            >
              {/* Role + Period */}
              <div className="flex items-start justify-between gap-6 flex-wrap">
                <h3 className="font-semibold text-[#e8e7f0] text-base leading-snug group-hover:text-[#a89af9] transition-colors">
                  {item.role}
                </h3>
                <span className="text-xs font-mono text-[#8b8aa0] whitespace-nowrap shrink-0 mt-0.5">
                  {item.startDate} — {item.current ? "Present" : item.endDate}
                </span>
              </div>

              {/* Organization */}
              <div className="text-sm font-medium text-[#7c6af7]">
                {item.organization}
              </div>

              {/* Description bullet points */}
              {item.description && item.description.length > 0 && (
                <ul className="flex flex-col gap-1.5 mt-1">
                  {item.description.map((desc, dIdx) => (
                    <li
                      key={dIdx}
                      className="text-sm text-[#8b8aa0] leading-relaxed flex items-start gap-2"
                    >
                      <span className="text-[#7c6af7] select-none shrink-0">—</span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Technologies / tags */}
              {item.technologies && item.technologies.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#1e1e2e] text-[#a89af9] border border-[#2a2a40]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
