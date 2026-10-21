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
    <section id="skills" className="py-24 px-6 bg-[#0b0b14]">
      <div className="max-w-3xl mx-auto">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-xl font-semibold text-[#e8e7f0] mb-10"
        >
          Stack
        </motion.h2>

        <div className="flex flex-col">
          {stack.map((group, i) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="flex items-start gap-6 py-4 border-b border-[#1e1e30] last:border-0"
            >
              {/* Number + label */}
              <div className="w-36 shrink-0 flex items-center gap-2 pt-0.5">
                <span className="text-xs font-mono text-[#3a3a52]">{group.num}</span>
                <span className="text-sm text-[#7a798e]">{group.label}</span>
              </div>

              {/* Chips */}
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-sm text-[#e8e7f0] hover:text-[#a89af9] transition-colors cursor-default"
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
