"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { personal } from "@/data/personal";
import SectionHeading from "@/components/ui/SectionHeading";
import { Mail, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/SocialIcons";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const links = [
    {
      Icon: () => <Mail size={16} className="text-cyan-400" />,
      label: "Email",
      value: personal.email,
      href: `mailto:${personal.email}`,
      external: false,
    },
    {
      Icon: () => <GitHubIcon size={16} />,
      label: "GitHub",
      value: "github.com/Vishwashgowda",
      href: personal.github,
      external: true,
    },
    {
      Icon: () => <LinkedInIcon size={16} />,
      label: "LinkedIn",
      value: "linkedin.com/in/vishwashgowda",
      href: personal.linkedin,
      external: true,
    },
  ];

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="// contact"
          title="Get In Touch"
          subtitle="Open to internships, research collaborations, and interesting projects. Feel free to reach out."
        />

        <div ref={ref} className="mt-14 grid md:grid-cols-2 gap-8 max-w-3xl">
          {/* Links */}
          <div className="flex flex-col gap-4">
            {links.map(({ Icon, label, value, href, external }, i) => (
              <motion.a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="cyber-card flex items-center gap-4 rounded-2xl px-5 py-4 group transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center shrink-0 text-cyan-400 group-hover:border-cyan-400/50 group-hover:scale-105 transition-all">
                  <Icon />
                </div>
                <div>
                  <p className="text-xs font-mono text-[#4e5569]">{label}</p>
                  <p className="text-[#f1f3f9] text-sm font-medium">{value}</p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="cyber-card rounded-2xl p-7 flex flex-col justify-between gap-6"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mb-4 text-cyan-400 shadow-[0_0_15px_-3px_rgba(6,182,212,0.3)]">
                <Send size={18} />
              </div>
              <p className="text-white font-semibold text-base mb-2">
                Let&apos;s work together
              </p>
              <p className="text-[#8b92a5] text-sm leading-relaxed">
                Whether it&apos;s an internship opportunity, a research
                collaboration, or just an interesting technical conversation —
                I&apos;d love to hear from you.
              </p>
            </div>
            <a
              href={`mailto:${personal.email}`}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 text-white font-semibold text-sm px-5 py-3 rounded-xl transition-all shadow-[0_0_25px_rgba(6,182,212,0.35)] hover:shadow-[0_0_35px_rgba(6,182,212,0.5)] cursor-pointer"
            >
              <Mail size={15} />
              Send me an email
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
