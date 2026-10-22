"use client";
import React from "react";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { personal } from "@/data/personal";
import Terminal from "@/components/ui/Terminal";

export default function Hero() {
  return (
    <section id="home" className="min-h-[82vh] flex items-center pt-28 pb-14 px-6">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left Column — Intro & Headline */}
          <div className="flex flex-col gap-5">
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 backdrop-blur-md text-xs font-mono w-fit text-emerald-400 shadow-xs"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>open to opportunities</span>
            </motion.div>

            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-base text-[#f1f3f9] font-medium"
            >
              <span>Hello, I&apos;m</span>{" "}
              <span className="font-semibold text-white">
                {personal.name}
              </span>{" "}
              <span className="inline-block animate-wave select-none">👋</span>
            </motion.p>

            {/* Big Highlighted Headline — Intelligence Engineer in the Making */}
            <div className="flex flex-col gap-2.5">
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15]"
              >
                <span className="grad-cyber font-extrabold">
                  Intelligence Engineer
                </span>{" "}
                <span className="text-[#f1f3f9]">in the Making.</span>
              </motion.h1>

              {/* Supporting Line — Crisp, powerful, non-repetitive */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16 }}
                className="text-base sm:text-lg text-[#8b92a5] font-normal leading-relaxed"
              >
                Building AI systems, RAG pipelines, and computer vision models to solve real-world problems.
              </motion.p>
            </div>

            {/* Clean Location & University Metadata Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="flex items-center gap-2.5 text-xs font-mono text-[#8b92a5] pt-1"
            >
              <span className="flex items-center gap-1.5">
                <Globe size={13} className="text-cyan-400" />
                Bangalore, India
              </span>
              <span className="text-white/20 select-none">·</span>
              <span>B.Tech CSE @ PES University</span>
            </motion.div>
          </div>

          {/* Right Column — Interactive Hacker Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full flex justify-center lg:justify-end"
          >
            <Terminal />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
