"use client";
import { motion } from "framer-motion";
import { Mail, MapPin, ArrowDown, FileText } from "lucide-react";
import { personal } from "@/data/personal";
import Terminal from "@/components/ui/Terminal";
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
      {/* Dot-grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, #2a2a3a 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          opacity: 0.4,
        }}
      />
      {/* Accent glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-[#7c6af7]/6 blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div className="flex flex-col gap-6">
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
              className="text-5xl md:text-6xl font-bold text-[#f0eff6] leading-[1.1] tracking-tight"
            >
              Vishwas
              <br />
              <span className="text-[#7c6af7]">H Gowda</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="text-[#a89af9] font-mono text-base tracking-wide"
            >
              AI/ML Engineer in the Making
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="text-[#8b8aa0] text-lg leading-relaxed max-w-md"
            >
              Building intelligent systems with Generative AI, RAG, and Computer
              Vision. Focused on practical applications that solve real problems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="flex items-center gap-2 text-[#4a4a5a] text-sm font-mono"
            >
              <MapPin size={13} />
              <span>{personal.location}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="flex flex-wrap gap-3 mt-2"
            >
              <button
                onClick={() => scrollTo("projects")}
                className="px-5 py-2.5 rounded-lg bg-[#7c6af7] text-white font-medium text-sm hover:bg-[#6a58e0] transition-colors"
              >
                Explore Projects
              </button>
              <a
                href={personal.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#2a2a3a] text-[#f0eff6] font-medium text-sm hover:border-[#7c6af7]/50 hover:bg-[#7c6af7]/5 transition-colors"
              >
                <FileText size={14} />
                View Resume
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.55 }}
              className="flex items-center gap-4 pt-1"
            >
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8b8aa0] hover:text-[#f0eff6] transition-colors"
                aria-label="GitHub"
              >
                <GitHubIcon size={20} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8b8aa0] hover:text-[#f0eff6] transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedInIcon size={20} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="text-[#8b8aa0] hover:text-[#f0eff6] transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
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
          transition={{ delay: 1.2, duration: 0.4 }}
          onClick={() => scrollTo("about")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[#4a4a5a] hover:text-[#7c6af7] transition-colors"
          aria-label="Scroll to About"
        >
          <span className="text-xs font-mono">scroll</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ArrowDown size={15} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
