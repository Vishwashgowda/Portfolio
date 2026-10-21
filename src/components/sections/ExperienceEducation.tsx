"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/data/experience";
import { education } from "@/data/education";

// Merge and sort experience + education into one timeline
const timeline = [
  ...experience.map((e) => ({
    type: "experience" as const,
    title: e.role,
    org: e.organization,
    period: `${e.startDate} — ${e.current ? "Present" : e.endDate}`,
    description: e.description,
    tags: e.technologies,
    note: undefined as string | undefined,
  })),
  ...education.map((e) => ({
    type: "education" as const,
    title: e.degree ? `${e.degree} in ${e.specialization}` : e.specialization,
    org: e.institution,
    period: `${e.startDate} — ${e.current ? "Present" : e.endDate}`,
    description: [] as string[],
    tags: undefined as string[] | undefined,
    note: e.current ? `Expected ${e.endDate}` : undefined,
  })),
];

export default function ExperienceEducation() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="experience" className="py-24 px-6 bg-[#0b0b14]">
      <div className="max-w-3xl mx-auto">
        {/* Section heading — same style as friend's */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-xl font-semibold text-[#e8e7f0] mb-10"
          ref={ref}
        >
          Experience and Education
        </motion.h2>

        <div className="flex flex-col">
          {timeline.map((item, i) => (
            <motion.div
              key={`${item.type}-${i}`}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group relative flex flex-col gap-2 py-6 border-b border-[#1e1e30] last:border-0 hover:bg-[#ffffff03] transition-colors -mx-4 px-4 rounded-lg"
            >
              {/* Title + period row */}
              <div className="flex items-start justify-between gap-6 flex-wrap">
                <h3 className="font-semibold text-[#e8e7f0] text-base leading-snug group-hover:text-[#a89af9] transition-colors">
                  {item.title}
                </h3>
                <span className="text-xs font-mono text-[#3a3a52] whitespace-nowrap shrink-0 mt-0.5">
                  {item.period}
                </span>
              </div>

              {/* Org + type */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-[#7c6af7]">{item.org}</span>
                {item.note && (
                  <>
                    <span className="text-[#3a3a52]">·</span>
                    <span className="text-xs font-mono text-[#3a3a52]">{item.note}</span>
                  </>
                )}
              </div>

              {/* Description bullets */}
              {item.description.length > 0 && (
                <ul className="flex flex-col gap-1.5 mt-1">
                  {item.description.map((d, j) => (
                    <li key={j} className="text-[#7a798e] text-sm leading-relaxed flex gap-2">
                      <span className="text-[#3a3a52] mt-1 shrink-0">—</span>
                      {d}
                    </li>
                  ))}
                </ul>
              )}

              {/* Tech tags */}
              {item.tags && item.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#13131f] border border-[#1e1e30] text-[#7a798e]"
                    >
                      {t}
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
