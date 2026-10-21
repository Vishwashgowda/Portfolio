"use client";
import { motion } from "framer-motion";
import { Mail, MapPin, ArrowDownRight } from "lucide-react";
import { personal } from "@/data/personal";
import Terminal from "@/components/ui/Terminal";
import NeuralCanvas from "@/components/ui/NeuralCanvas";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/SocialIcons";

const ROLES = ["Generative AI", "RAG Systems", "Computer Vision", "ML Engineering"];

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="noise relative min-h-screen flex flex-col justify-center pt-16 overflow-hidden">
      {/* Neural canvas bg */}
      <NeuralCanvas />

      {/* Gradient blobs */}
      <div className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-[#7c6af7]/8 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#5b4de0]/6 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-16">
        {/* Top tag */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono text-[#7a798e] tracking-widest uppercase">
              Available for internships · 2025
            </span>
          </div>
        </motion.div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-[1fr_440px] gap-12 xl:gap-20 items-start">
          {/* LEFT — Text */}
          <div className="flex flex-col">
            {/* Giant name */}
            <div className="overflow-hidden mb-4">
              <motion.h1
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="text-[clamp(3.5rem,10vw,7.5rem)] font-bold leading-[0.92] tracking-[-0.03em] text-[#e8e7f0]"
              >
                Vishwas
              </motion.h1>
            </div>
            <div className="overflow-hidden mb-2">
              <motion.h1
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="text-[clamp(3.5rem,10vw,7.5rem)] font-bold leading-[0.92] tracking-[-0.03em] grad-text"
              >
                H Gowda
              </motion.h1>
            </div>

            {/* Role chips */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-2 mt-8 mb-6"
            >
              {ROLES.map((role, i) => (
                <span
                  key={role}
                  style={{ animationDelay: `${i * 0.1}s` }}
                  className="text-xs font-mono px-3 py-1.5 rounded-full border border-[#2a2a3e] bg-[#0e0e1a] text-[#a89af9] hover:border-[#7c6af7]/50 hover:bg-[#7c6af7]/8 transition-all cursor-default"
                >
                  {role}
                </span>
              ))}
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38 }}
              className="text-[#7a798e] text-base leading-[1.75] max-w-[480px] mb-8"
            >
              B.Tech CSE student at PES University building real-world AI systems —
              from RAG pipelines to computer vision. I care about getting things to
              actually work.
            </motion.p>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.44 }}
              className="flex items-center gap-1.5 text-[#3a3a52] text-xs font-mono mb-8"
            >
              <MapPin size={11} />
              <span>{personal.location}</span>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.5 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <button
                onClick={() => scrollTo("projects")}
                className="group flex items-center gap-2 px-6 py-3 rounded-xl bg-[#7c6af7] text-white font-semibold text-sm hover:bg-[#6a58e0] active:scale-95 transition-all shadow-[0_0_30px_rgba(124,106,247,0.3)]"
              >
                View Projects
                <ArrowDownRight size={14} className="group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="px-6 py-3 rounded-xl border border-[#2a2a3e] text-[#e8e7f0] font-semibold text-sm hover:border-[#7c6af7]/60 hover:bg-[#7c6af7]/6 active:scale-95 transition-all"
              >
                Say Hello
              </button>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.6 }}
              className="flex items-center gap-6"
            >
              <a href={personal.github} target="_blank" rel="noopener noreferrer"
                className="text-[#3a3a52] hover:text-[#e8e7f0] transition-colors" aria-label="GitHub">
                <GitHubIcon size={20} />
              </a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer"
                className="text-[#3a3a52] hover:text-[#e8e7f0] transition-colors" aria-label="LinkedIn">
                <LinkedInIcon size={20} />
              </a>
              <a href={`mailto:${personal.email}`}
                className="text-[#3a3a52] hover:text-[#e8e7f0] transition-colors" aria-label="Email">
                <Mail size={20} />
              </a>
              <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-[#2a2a3e] to-transparent" />
              <span className="text-[9px] font-mono text-[#3a3a52] tracking-[0.2em] uppercase">Portfolio 2025</span>
            </motion.div>
          </div>

          {/* RIGHT — Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4"
          >
            <Terminal />
            {/* Stats below terminal */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: "3", label: "AI Projects" },
                { value: "95%", label: "JAFFE Acc." },
                { value: "57%", label: "Hit@1 Score" },
              ].map(({ value, label }) => (
                <div
                  key={label}
                  className="rounded-xl border border-[#1e1e30] bg-[#0e0e1a]/80 p-3 text-center backdrop-blur-sm"
                >
                  <p className="text-xl font-bold grad-text">{value}</p>
                  <p className="text-[10px] font-mono text-[#3a3a52] mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#080810] to-transparent pointer-events-none" />
    </section>
  );
}
