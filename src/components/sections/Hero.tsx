"use client";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { personal } from "@/data/personal";
import Terminal from "@/components/ui/Terminal";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export default function Hero() {
  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative pt-[124px] lg:pt-[148px]">
      <div className="shell">
        <div className="grid min-w-0 gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:items-start lg:gap-16">
          {/* intro */}
          <motion.div
            initial="hidden"
            animate="show"
            transition={{ staggerChildren: 0.07, delayChildren: 0.05 }}
            className="min-w-0"
          >
            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.85 }}
              className="display text-[clamp(3rem,7.6vw,5.9rem)] leading-[0.9] text-ink"
            >
              <span className="block">Intelligence</span>
              <span className="block">Engineer</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className="display mt-4 text-[clamp(1.4rem,2.7vw,2.1rem)] leading-[1.1] text-ink"
            >
              <span className="serif text-brand">in the making.</span>
            </motion.p>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="mt-6 max-w-[31rem] text-[0.98rem] leading-[1.8] text-body"
            >
              Building intelligent applications by combining Generative AI, API integrations, and
              computer vision to solve real-world engineering problems.
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="mt-8 flex flex-wrap items-center gap-2.5"
            >
              <button type="button" onClick={scrollToProjects} className="btn btn-primary !rounded-full">
                Selected work
                <ArrowDownRight size={13} />
              </button>
              <span className="inline-flex items-center gap-2 rounded-full border border-edge px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-40" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
                </span>
                Open to opportunities
              </span>
            </motion.div>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-edge pt-5"
            >
              {[
                { label: "GitHub", href: personal.github },
                { label: "LinkedIn", href: personal.linkedin },
                { label: "Email", href: `mailto:${personal.email}` },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="line-link font-display text-[9.5px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
                >
                  {social.label}
                  <ArrowUpRight size={10} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* terminal */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-w-0 flex-col justify-start gap-2.5 lg:pt-2"
          >
            <Terminal />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
