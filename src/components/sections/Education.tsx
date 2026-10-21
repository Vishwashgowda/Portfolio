"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { education } from "@/data/education";

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="education" className="py-16 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-xl font-semibold text-[#e8e7f0] mb-8"
          ref={ref}
        >
          Education
        </motion.h2>

        <div className="flex flex-col">
          {education.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group relative flex flex-col gap-2 py-6 border-b border-[#1e1e30] last:border-0 hover:bg-[#ffffff03] transition-colors -mx-4 px-4 rounded-lg"
            >
              {/* Degree + Period */}
              <div className="flex items-start justify-between gap-6 flex-wrap">
                <h3 className="font-semibold text-[#e8e7f0] text-base leading-snug group-hover:text-[#a89af9] transition-colors">
                  {edu.degree ? `${edu.degree} in ${edu.specialization}` : edu.specialization}
                </h3>
                <span className="text-xs font-mono text-[#8b8aa0] whitespace-nowrap shrink-0 mt-0.5">
                  {edu.startDate} — {edu.current ? "Present" : edu.endDate}
                </span>
              </div>

              {/* Institution + Note */}
              <div className="flex items-center gap-2 text-sm">
                <span className="text-[#7c6af7] font-medium">{edu.institution}</span>
                {edu.current && (
                  <span className="text-xs font-mono text-[#8b8aa0]">
                    · Expected {edu.endDate}
                  </span>
                )}
              </div>

              {/* Coursework */}
              {edu.coursework && edu.coursework.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {edu.coursework.map((course) => (
                    <span
                      key={course}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#1e1e2e] text-[#a89af9] border border-[#2a2a40]"
                    >
                      {course}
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
