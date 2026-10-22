"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stack = [
  {
    num: "01",
    label: "Language",
    items: ["Python", "C", "C++", "SQL"],
  },
  {
    num: "02",
    label: "ML & Deep Learning",
    items: ["PyTorch", "YOLOv8", "BlazePose", "Graph Attention Networks", "MTCNN", "OpenCV"],
  },
  {
    num: "03",
    label: "Workflow & AI",
    items: ["LangChain", "FAISS", "Ollama", "RAG", "Streamlit", "MediaPipe"],
  },
  {
    num: "04",
    label: "Databases & Cloud",
    items: ["MySQL", "MongoDB", "AWS EC2", "AWS VPC", "Apache Spark", "Kafka"],
  },
  {
    num: "05",
    label: "Tooling",
    items: ["Linux CLI", "Git", "GitHub", "Docker", "Kubernetes", "Flask"],
  },
  {
    num: "06",
    label: "Engineering",
    items: ["SDLC", "OOP", "Design Patterns", "Test Case Design", "Code Review", "Root Cause Analysis"],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="skills" className="py-10 px-6">
      <div className="max-w-2xl mx-auto">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-lg font-semibold text-white mb-6 flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
          <span>Stack</span>
        </motion.h2>

        <div className="flex flex-col">
          {stack.map((group, i) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="flex items-start gap-6 py-4 border-b border-white/[0.06] last:border-0"
            >
              {/* Number + label */}
              <div className="w-36 shrink-0 flex items-center gap-2 pt-0.5">
                <span className="text-xs font-mono text-cyan-400 font-semibold">{group.num}</span>
                <span className="text-sm text-[#8b92a5]">{group.label}</span>
              </div>

              {/* Chips */}
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs font-mono text-[#f1f3f9] hover:text-cyan-300 px-2.5 py-1 rounded-md bg-[#07080c]/50 border border-white/[0.06] hover:border-cyan-400/40 transition-all cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
