"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { education } from "@/data/education";
import SectionHeading from "@/components/ui/SectionHeading";
import { GraduationCap } from "lucide-react";

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="// education" title="Education" />

        <div ref={ref} className="mt-14 flex flex-col gap-6 max-w-3xl">
          {education.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-xl border border-[#2a2a3a] bg-[#111118] p-6 hover:border-[#7c6af7]/30 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="mt-0.5 w-10 h-10 rounded-lg border border-[#2a2a3a] bg-[#1a1a24] flex items-center justify-center shrink-0">
                  <GraduationCap size={18} className="text-[#7c6af7]" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-[#f0eff6]">{edu.institution}</h3>
                      <p className="text-[#7c6af7] text-sm mt-0.5">
                        {edu.degree} in {edu.specialization}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs font-mono text-[#4a4a5a]">
                        {edu.startDate} – {edu.current ? "Present" : edu.endDate}
                      </span>
                      {edu.current && (
                        <span className="block text-xs font-mono text-[#7c6af7] mt-0.5">
                          Expected {edu.endDate}
                        </span>
                      )}
                    </div>
                  </div>

                  {edu.coursework && edu.coursework.length > 0 && (
                    <div className="mt-4">
                      <p className="text-xs font-mono text-[#4a4a5a] uppercase tracking-wider mb-2">
                        Relevant Coursework
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((c) => (
                          <span
                            key={c}
                            className="text-xs px-2.5 py-0.5 rounded-full bg-[#1a1a24] border border-[#2a2a3a] text-[#8b8aa0]"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
