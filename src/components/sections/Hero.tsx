"use client";
import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import { personal } from "@/data/personal";
import Terminal from "@/components/ui/Terminal";
import NeuralCanvas from "@/components/ui/NeuralCanvas";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/SocialIcons";

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden"
    >
      <NeuralCanvas />
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full bg-[#7c6af7]/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#080810] to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <div className="flex flex-col gap-5">

            {/* Greeting with highlighted name */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex items-center gap-2 text-sm font-mono text-[#7a798e]"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block shrink-0" />
              <span>
                Hello, I&apos;m{" "}
                <span className="text-[#a89af9] font-semibold">Vishwas H Gowda</span>
                {" "}👋
              </span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.07 }}
              className="text-xs font-mono uppercase tracking-[0.18em] text-[#7c6af7]"
            >
              Intelligence Engineer in the Making
            </motion.p>

            {/* Main headline */}
            <div className="flex flex-col gap-1.5">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.13 }}
                className="text-[#e8e7f0] text-4xl md:text-[2.75rem] font-bold tracking-tight leading-tight"
              >
                I build
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.19 }}
                className="text-3xl md:text-4xl font-bold tracking-tight leading-tight flex flex-wrap gap-x-3 items-baseline"
              >
                <span className="relative inline-block text-[#e8e7f0]">
                  AI systems
                  <span className="absolute -bottom-0.5 left-0 w-full h-[2.5px] bg-gradient-to-r from-[#7c6af7] to-[#a89af9] rounded-full" />
                </span>
                <span className="text-[#3a3a52]">&amp;</span>
                <span className="relative inline-block text-[#e8e7f0]">
                  ML models
                  <span className="absolute -bottom-0.5 left-0 w-full h-[2.5px] bg-gradient-to-r from-[#7c6af7] to-[#a89af9] rounded-full" />
                </span>
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="text-3xl md:text-4xl font-bold tracking-tight leading-tight text-[#e8e7f0]"
              >
                that solve real problems.
              </motion.p>
            </div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.32 }}
              className="text-[#7a798e] text-[15px] leading-[1.8] max-w-[420px]"
            >
              B.Tech CSE student at PES University exploring Generative AI,
              RAG pipelines, and Computer Vision — focused on building things
              that work end-to-end.
            </motion.p>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.37 }}
              className="flex items-center gap-1.5 text-[#3a3a52] text-xs font-mono"
            >
              <MapPin size={11} />
              <span>{personal.location}</span>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.43 }}
              className="flex flex-wrap gap-3 mt-1"
            >
              <button
                onClick={() => scrollTo("projects")}
                className="px-5 py-2.5 rounded-lg bg-[#7c6af7] text-white font-semibold text-sm hover:bg-[#6a58e0] active:scale-95 transition-all shadow-[0_0_24px_rgba(124,106,247,0.25)]"
              >
                See my projects
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="px-5 py-2.5 rounded-lg border border-[#2a2a3e] text-[#e8e7f0] font-semibold text-sm hover:border-[#7c6af7]/50 hover:bg-[#7c6af7]/5 active:scale-95 transition-all"
              >
                Get in touch
              </button>
            </motion.div>

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.52 }}
              className="flex items-center gap-5 pt-1"
            >
              <a href={personal.github} target="_blank" rel="noopener noreferrer"
                className="text-[#3a3a52] hover:text-[#e8e7f0] transition-colors" aria-label="GitHub">
                <GitHubIcon size={19} />
              </a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer"
                className="text-[#3a3a52] hover:text-[#e8e7f0] transition-colors" aria-label="LinkedIn">
                <LinkedInIcon size={19} />
              </a>
              <a href={`mailto:${personal.email}`}
                className="text-[#3a3a52] hover:text-[#e8e7f0] transition-colors" aria-label="Email">
                <Mail size={19} />
              </a>
            </motion.div>
          </div>

          {/* RIGHT — Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <Terminal />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
