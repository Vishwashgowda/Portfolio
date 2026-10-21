"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { personal } from "@/data/personal";
import SectionHeading from "@/components/ui/SectionHeading";
import { BookOpen, Brain, Cpu, Telescope } from "lucide-react";

const interests = [
  { icon: Brain, label: "Generative AI & LLMs" },
  { icon: Cpu, label: "Computer Vision" },
  { icon: BookOpen, label: "RAG Systems" },
  { icon: Telescope, label: "Real-time Analytics" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="// about" title="About Me" />

        <div ref={ref} className="mt-14 grid lg:grid-cols-5 gap-12 items-start">
          {/* Bio — 3 cols */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            {personal.about.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 18 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-[#8b8aa0] leading-relaxed text-base"
              >
                {para}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.35 }}
              className="mt-2 rounded-lg border border-[#2a2a3a] bg-[#111118] px-5 py-4"
            >
              <p className="text-xs font-mono text-[#7c6af7] mb-1.5">Currently exploring</p>
              <p className="text-[#c8c7d8] text-sm">{personal.currentlyLearning}</p>
            </motion.div>
          </div>

          {/* Interests — 2 cols */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="text-xs font-mono text-[#4a4a5a] uppercase tracking-widest"
            >
              Interests
            </motion.p>
            {interests.map(({ icon: Icon, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.25 + i * 0.07 }}
                className="flex items-center gap-3 rounded-lg border border-[#2a2a3a] bg-[#111118] px-4 py-3 hover:border-[#7c6af7]/30 transition-colors"
              >
                <Icon size={16} className="text-[#7c6af7] shrink-0" />
                <span className="text-[#c8c7d8] text-sm">{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
