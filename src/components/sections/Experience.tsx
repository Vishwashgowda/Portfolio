"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/data/experience";

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="experience" className="py-10 px-6">
      <div className="max-w-2xl mx-auto">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="text-lg font-semibold text-white mb-6 flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_#6366f1]" />
          <span>Experience</span>
        </motion.h2>

        <div className="flex flex-col gap-4">
          {experience.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="cyber-card rounded-2xl p-5 sm:p-6 transition-all"
            >
              <div className="flex flex-col gap-1.5">
                {/* Role */}
                <h3 className="font-semibold text-white text-[15px]">
                  {item.role}
                </h3>

                {/* Organization & Dates */}
                <p className="text-xs font-mono text-[#8b92a5]">
                  <span className="text-indigo-400 font-medium">{item.organization}</span>
                  {" · "}
                  <span>
                    {item.startDate} — {item.current ? "Present" : item.endDate}
                  </span>
                </p>

                {/* Description */}
                {item.description && item.description.length > 0 && (
                  <p className="text-xs text-[#8b92a5] leading-relaxed mt-1.5">
                    {item.description.join(" ")}
                  </p>
                )}

                {/* Tech tags */}
                {item.technologies && item.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {item.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#07080c]/60 text-[#8b92a5] border border-white/[0.06]"
                      >
                        {t}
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
