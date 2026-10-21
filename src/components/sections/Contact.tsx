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
      Icon: () => <Mail size={16} className="text-[#7c6af7]" />,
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
    <section id="contact" className="py-24 px-6 bg-[#0d0d12]">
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
                className="flex items-center gap-4 rounded-xl border border-[#2a2a3a] bg-[#111118] px-5 py-4 hover:border-[#7c6af7]/40 hover:bg-[#111120] transition-all group"
              >
                <div className="w-9 h-9 rounded-lg bg-[#1a1a24] border border-[#2a2a3a] flex items-center justify-center shrink-0 text-[#7c6af7] group-hover:border-[#7c6af7]/40 transition-colors">
                  <Icon />
                </div>
                <div>
                  <p className="text-xs font-mono text-[#4a4a5a]">{label}</p>
                  <p className="text-[#c8c7d8] text-sm">{value}</p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-xl border border-[#2a2a3a] bg-[#111118] p-7 flex flex-col justify-between gap-6"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#7c6af7]/10 border border-[#7c6af7]/30 flex items-center justify-center mb-4">
                <Send size={16} className="text-[#7c6af7]" />
              </div>
              <p className="text-[#f0eff6] font-medium mb-2">
                Let&apos;s work together
              </p>
              <p className="text-[#8b8aa0] text-sm leading-relaxed">
                Whether it&apos;s an internship opportunity, a research
                collaboration, or just an interesting technical conversation —
                I&apos;d love to hear from you.
              </p>
            </div>
            <a
              href={`mailto:${personal.email}`}
              className="flex items-center justify-center gap-2 bg-[#7c6af7] hover:bg-[#6a58e0] text-white text-sm font-medium px-5 py-3 rounded-lg transition-colors"
            >
              <Mail size={14} />
              Send me an email
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
