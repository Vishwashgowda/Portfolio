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
          className="text-lg font-semibold text-[#e8e7f0] mb-6 flex items-center gap-2"
        >
          <span>Education</span>
        </motion.h2>

        <div className="flex flex-col gap-4">
          {education.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="rounded-xl border border-[#1e1e30] bg-[#101018]/60 p-5 hover:border-[#2f2f45] transition-all hover:bg-[#12121c]"
            >
              <div className="flex flex-col gap-1">
                {/* Degree */}
                <h3 className="font-semibold text-[#e8e7f0] text-[15px]">
                  {edu.degree ? `${edu.degree} in ${edu.specialization}` : edu.specialization}
                </h3>

                {/* Institution & Dates */}
                <p className="text-xs font-mono text-[#8b8aa0]">
                  <span className="text-[#a89af9]">{edu.institution}</span>
                  {" · "}
                  <span>
                    {edu.startDate} — {edu.current ? "Present" : edu.endDate}
                  </span>
                  {edu.current && (
                    <span className="text-[#7c6af7]"> · Expected {edu.endDate}</span>
                  )}
                </p>

                {/* Description or details */}
                <p className="text-xs text-[#8b8aa0] leading-relaxed mt-2">
                  Pursuing studies in Computer Science with a strong emphasis on Artificial Intelligence, Machine Learning systems, Data Structures, and Software Architecture.
                </p>

                {/* Coursework */}
                {edu.coursework && edu.coursework.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {edu.coursework.map((c) => (
                      <span
                        key={c}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#181824] text-[#8b8aa0] border border-[#222234]"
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
