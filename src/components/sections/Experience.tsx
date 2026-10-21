"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/data/experience";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
import { Briefcase } from "lucide-react";

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  if (experience.length === 0) {
    return (
      <section id="experience" className="py-24 px-6 bg-[#0d0d12]">
        <div className="max-w-6xl mx-auto">
          <SectionHeading label="// experience" title="Experience" />
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-14 rounded-xl border border-[#2a2a3a] bg-[#111118] p-8 text-center"
          >
            <Briefcase size={28} className="text-[#4a4a5a] mx-auto mb-4" />
            <p className="text-[#8b8aa0] text-sm">
              Actively seeking internship and research opportunities. Check back soon!
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="experience" className="py-24 px-6 bg-[#0d0d12]">
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="// experience" title="Experience" />

        <div ref={ref} className="mt-14 relative">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-[#2a2a3a]" />

          <div className="flex flex-col gap-10">
            {experience.map((entry, i) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="relative pl-12"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 top-1.5 w-8 h-8 rounded-full border border-[#7c6af7]/50 bg-[#0d0d12] flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#7c6af7]" />
                </div>

                <div className="rounded-xl border border-[#2a2a3a] bg-[#111118] p-6 hover:border-[#7c6af7]/30 transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="font-semibold text-[#f0eff6]">{entry.role}</h3>
                      <p className="text-[#7c6af7] text-sm">{entry.organization}</p>
                    </div>
                    <span className="text-xs font-mono text-[#4a4a5a] whitespace-nowrap">
                      {entry.startDate} – {entry.current ? "Present" : entry.endDate}
                    </span>
                  </div>
                  <ul className="flex flex-col gap-1.5 mb-4">
                    {entry.description.map((d, j) => (
                      <li key={j} className="text-[#8b8aa0] text-sm flex gap-2">
                        <span className="text-[#7c6af7] shrink-0">›</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                  {entry.technologies && (
                    <div className="flex flex-wrap gap-1.5">
                      {entry.technologies.map((t) => (
                        <Badge key={t}>{t}</Badge>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
