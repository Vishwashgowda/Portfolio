"use client";
import { motion } from "framer-motion";
import { Mail, MapPin, ArrowDown } from "lucide-react";
import { personal } from "@/data/personal";
import Terminal from "@/components/ui/Terminal";
import NeuralCanvas from "@/components/ui/NeuralCanvas";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/SocialIcons";

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-16 pb-20 overflow-hidden"
    >
      {/* Neural network background */}
      <NeuralCanvas />

      {/* Dot-grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #2a2a3a 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          opacity: 0.18,
        }}
      />

      {/* Subtle accent glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#7c6af7]/4 blur-3xl pointer-events-none" />

      {/* Fade edges so canvas blends naturally */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 50%, #0a0a0f 100%)" }}
      />

      <div className="relative max-w-6xl mx-auto px-6 w-full z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div className="flex flex-col gap-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 text-[#7c6af7] font-mono text-sm"
            >
              <span className="w-6 h-px bg-[#7c6af7]" />
              <span>B.Tech CSE @ PES University</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#f0eff6] leading-[1.05] tracking-tight"
            >
              Vishwas
              <br />
              <span className="text-[#7c6af7]">H Gowda</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="text-[#a89af9] font-mono text-sm tracking-widest uppercase"
            >
              AI/ML Engineer in the Making
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="text-[#8b8aa0] text-base leading-relaxed max-w-sm"
            >
              Building intelligent systems with Generative AI, RAG, and Computer
              Vision. Focused on practical applications that solve real problems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.32 }}
              className="flex items-center gap-2 text-[#4a4a5a] text-xs font-mono"
            >
              <MapPin size={12} />
              <span>{personal.location}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="flex flex-wrap gap-3 mt-1"
            >
              <button
                onClick={() => scrollTo("projects")}
                className="px-5 py-2.5 rounded-lg bg-[#7c6af7] text-white font-medium text-sm hover:bg-[#6a58e0] active:scale-95 transition-all"
              >
                Explore Projects
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="px-5 py-2.5 rounded-lg border border-[#2a2a3a] text-[#c8c7d8] font-medium text-sm hover:border-[#7c6af7]/50 hover:bg-[#7c6af7]/5 active:scale-95 transition-all"
              >
                Get in Touch
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.52 }}
              className="flex items-center gap-5 pt-1"
            >
              <a href={personal.github} target="_blank" rel="noopener noreferrer"
                className="text-[#8b8aa0] hover:text-[#f0eff6] transition-colors" aria-label="GitHub">
                <GitHubIcon size={19} />
              </a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer"
                className="text-[#8b8aa0] hover:text-[#f0eff6] transition-colors" aria-label="LinkedIn">
                <LinkedInIcon size={19} />
              </a>
              <a href={`mailto:${personal.email}`}
                className="text-[#8b8aa0] hover:text-[#f0eff6] transition-colors" aria-label="Email">
                <Mail size={19} />
              </a>
              <span className="h-4 w-px bg-[#2a2a3a]" />
              <span className="text-[10px] font-mono text-[#4a4a5a] tracking-widest">
                Move cursor over background ↗
              </span>
            </motion.div>
          </div>

          {/* Right — terminal */}
          <div className="flex justify-center lg:justify-end">
            <Terminal />
          </div>
        </div>

        {/* Scroll cue */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.4 }}
          onClick={() => scrollTo("about")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[#4a4a5a] hover:text-[#7c6af7] transition-colors"
          aria-label="Scroll to About"
        >
          <span className="text-[10px] font-mono tracking-widest">scroll</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
          >
            <ArrowDown size={14} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
