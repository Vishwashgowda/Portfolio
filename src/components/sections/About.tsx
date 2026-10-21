"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { personal } from "@/data/personal";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="about" className="py-10 px-6">
      <div className="max-w-2xl mx-auto">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="text-lg font-semibold text-[#e8e7f0] mb-6 flex items-center gap-2"
        >
          <span>About</span>
        </motion.h2>

        <div className="flex flex-col gap-4 text-sm text-[#8b8aa0] leading-relaxed">
          {personal.about.map((p, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              {p}
            </motion.p>
          ))}

          {personal.currentlyLearning && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="mt-2 p-4 rounded-xl border border-[#1e1e30] bg-[#101018]/60 flex items-start gap-3"
            >
              <span className="text-[#a89af9] font-mono text-xs mt-0.5">⚡</span>
              <p className="text-xs text-[#8b8aa0]">
                <strong className="text-[#e8e7f0] font-medium">Currently exploring:</strong>{" "}
                {personal.currentlyLearning}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
