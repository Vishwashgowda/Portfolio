"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { personal } from "@/data/personal";
import SectionHeading from "@/components/ui/SectionHeading";
import { Brain, Cpu, Database, Telescope } from "lucide-react";

const interests = [
  { icon: Brain, label: "Generative AI & LLMs", desc: "RAG, prompt engineering, fine-tuning" },
  { icon: Cpu, label: "Computer Vision", desc: "Detection, pose estimation, tracking" },
  { icon: Database, label: "Data Engineering", desc: "Spark, Kafka, end-to-end pipelines" },
  { icon: Telescope, label: "Systems Thinking", desc: "Architecture, debugging, root-cause analysis" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="// about" title="About Me" />

        <div ref={ref} className="mt-16 grid lg:grid-cols-5 gap-14 items-start">
          {/* Bio — 3 cols */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            {personal.about.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 18 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-[#8b8aa0] leading-[1.8] text-[15px]"
              >
                {para}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.35 }}
              className="mt-3 flex items-start gap-3 rounded-xl border border-[#7c6af7]/20 bg-[#7c6af7]/5 px-5 py-4"
            >
              <span className="text-[#7c6af7] font-mono text-xs mt-0.5 shrink-0">→</span>
              <div>
                <p className="text-xs font-mono text-[#7c6af7] mb-1">currently exploring</p>
                <p className="text-[#c8c7d8] text-sm leading-relaxed">{personal.currentlyLearning}</p>
              </div>
            </motion.div>
          </div>

          {/* Interests — 2 cols */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            {interests.map(({ icon: Icon, label, desc }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                className="flex items-start gap-3.5 rounded-xl border border-[#2a2a3a] bg-[#111118] px-4 py-3.5 hover:border-[#7c6af7]/30 transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-[#7c6af7]/10 border border-[#7c6af7]/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon size={14} className="text-[#7c6af7]" />
                </div>
                <div>
                  <p className="text-[#f0eff6] text-sm font-medium group-hover:text-[#a89af9] transition-colors">{label}</p>
                  <p className="text-[#4a4a5a] text-xs mt-0.5 font-mono">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
