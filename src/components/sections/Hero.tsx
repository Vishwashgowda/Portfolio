"use client";
import React from "react";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { personal } from "@/data/personal";
import Terminal from "@/components/ui/Terminal";

export default function Hero() {
  return (
    <section id="home" className="pt-24 pb-14 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left Column — Intro & Headline */}
          <div className="flex flex-col gap-6">
            {/* Top Status Bar: Clean version & availability */}
            <div className="flex items-center gap-4 pb-4 border-b border-[#1e1e30]">
              {/* Version Badge */}
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#2a2a3e] bg-[#111118] text-xs font-mono text-[#8b8aa0]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-semibold text-[#e8e7f0]">V</span>
                <span className="text-[#606078]">1.00</span>
              </div>

              {/* Availability status */}
              <div className="flex items-center gap-2 text-xs font-mono text-[#8b8aa0]">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-400/80 animate-ping" />
                <span>open to opportunities</span>
              </div>
            </div>

            {/* Greeting with editorial serif accent */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-base text-[#e8e7f0]"
            >
              <span
                style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
                className="italic text-lg text-[#c4b8ff] mr-1.5"
              >
                Hello, I&apos;m
              </span>
              <span className="font-semibold text-white underline decoration-1 underline-offset-4 decoration-neutral-500 hover:decoration-white transition-colors cursor-pointer">
                {personal.name}
              </span>{" "}
              <span className="inline-block animate-wave select-none">👋</span>
            </motion.p>

            {/* Big Highlighted Headline — Intelligence Engineer in the Making */}
            <div className="flex flex-col gap-2">
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15]"
              >
                <span className="bg-gradient-to-r from-[#a89af9] via-[#7c6af7] to-[#c4b8ff] bg-clip-text text-transparent">
                  Intelligence Engineer
                </span>{" "}
                <span className="text-[#e8e7f0]">in the Making.</span>
              </motion.h1>

              {/* Supporting Line — NOT highlighted, clean and muted */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16 }}
                className="text-base sm:text-lg text-[#8b8aa0] font-normal leading-relaxed pt-1"
              >
                I build AI systems and ML models to solve real world problems.
              </motion.p>
            </div>

            {/* Sub-headline / bio */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="text-sm text-[#8b8aa0] leading-relaxed max-w-xl"
            >
              B.Tech CSE student at PES University exploring generative AI,
              retrieval-augmented generation (RAG) pipelines, and computer vision systems to simplify processes and enhance efficiency.
            </motion.p>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.28 }}
              className="flex items-center gap-2 text-xs font-mono text-[#8b8aa0]"
            >
              <Globe size={14} className="text-[#7c6af7]" />
              <span>Bangalore, India</span>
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
