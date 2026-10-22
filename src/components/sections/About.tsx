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
          className="text-lg font-semibold text-white mb-6 flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
          <span>About</span>
        </motion.h2>

        <div className="flex flex-col gap-4 text-sm text-[#8b92a5] leading-relaxed">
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
              className="mt-2 p-4 rounded-xl cyber-card border border-cyan-500/20 bg-cyan-500/5 flex items-start gap-3"
            >
              <span className="text-cyan-400 font-mono text-xs mt-0.5 animate-pulse">⚡</span>
              <p className="text-xs text-[#8b92a5]">
                <strong className="text-white font-medium">Currently exploring:</strong>{" "}
                {personal.currentlyLearning}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
