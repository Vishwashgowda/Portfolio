"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { education } from "@/data/education";

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="education" className="py-6 px-6">
      <div className="max-w-2xl mx-auto">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="text-lg font-semibold text-white mb-6 flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
          <span>Education</span>
        </motion.h2>

        <div className="flex flex-col gap-4">
          {education.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="cyber-card rounded-2xl p-5 sm:p-6 transition-all"
            >
              <div className="flex flex-col gap-1.5">
                {/* Degree */}
                <h3 className="font-semibold text-white text-[15px]">
                  {edu.degree ? `${edu.degree} in ${edu.specialization}` : edu.specialization}
                </h3>

                {/* Institution & Dates */}
                <p className="text-xs font-mono text-[#8b92a5]">
                  <span className="text-cyan-400 font-medium">{edu.institution}</span>
                  {" · "}
                  <span>
                    {edu.startDate} — {edu.current ? "Present" : edu.endDate}
                  </span>
                  {edu.current && (
                    <span className="text-emerald-400 font-medium"> · Expected {edu.endDate}</span>
                  )}
                </p>

                {/* Description or details */}
                <p className="text-xs text-[#8b92a5] leading-relaxed mt-1.5">
                  Pursuing studies in Computer Science with a strong emphasis on Artificial Intelligence, Machine Learning systems, Data Structures, and Software Architecture.
                </p>

                {/* Coursework */}
                {edu.coursework && edu.coursework.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {edu.coursework.map((c) => (
                      <span
                        key={c}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#07080c]/60 text-[#8b92a5] border border-white/[0.06]"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
