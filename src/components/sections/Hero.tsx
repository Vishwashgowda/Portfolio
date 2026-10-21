"use client";
import React from "react";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { personal } from "@/data/personal";
import Terminal from "@/components/ui/Terminal";

export default function Hero() {
  return (
    <section id="home" className="pt-24 pb-12 px-6">
      <div className="max-w-2xl mx-auto flex flex-col gap-8">
        {/* Top Status Bar: Clean version & availability */}
        <div className="flex items-center justify-between pb-6 border-b border-[#1e1e30]">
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

        {/* Hero Content */}
        <div className="flex flex-col gap-5">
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

          {/* Main Headline with underlined interactive phrases */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col gap-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#e8e7f0] leading-snug"
          >
            <p>I build</p>
            <p>
              <span className="underline decoration-2 underline-offset-4 decoration-[#7c6af7] hover:decoration-[#a89af9] text-white transition-colors cursor-pointer">
                AI systems
              </span>{" "}
              and{" "}
              <span className="underline decoration-2 underline-offset-4 decoration-[#7c6af7] hover:decoration-[#a89af9] text-white transition-colors cursor-pointer">
                ML models
              </span>{" "}
              to solve real world problems.
            </p>
          </motion.div>

          {/* Sub-headline / bio */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="text-sm text-[#8b8aa0] leading-relaxed max-w-xl"
          >
            Intelligence Engineer in the making experimenting with generative AI,
            retrieval-augmented generation (RAG) pipelines, and computer vision systems to simplify processes and enhance efficiency.
          </motion.p>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.22 }}
            className="flex items-center gap-2 text-xs font-mono text-[#8b8aa0] pt-1"
          >
            <Globe size={14} className="text-[#7c6af7]" />
            <span>Bangalore, India</span>
          </motion.div>
        </div>

        {/* Interactive Hacker Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="pt-2"
        >
          <Terminal />
        </motion.div>
      </div>
    </section>
  );
}
