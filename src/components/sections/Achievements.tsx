"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { achievements } from "@/data/achievements";
import SectionHeading from "@/components/ui/SectionHeading";
import { Award, ExternalLink } from "lucide-react";

export default function Achievements() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  if (achievements.length === 0) return null;

  return (
    <section id="achievements" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="// certifications"
          title="Certifications & Achievements"
          subtitle="Courses, certifications, and programs I've completed."
        />

        <div ref={ref} className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group flex flex-col gap-3 rounded-xl border border-[#2a2a3a] bg-[#111118] p-5 hover:border-[#7c6af7]/30 transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#7c6af7]/10 border border-[#7c6af7]/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Award size={14} className="text-[#7c6af7]" />
                </div>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#4a4a5a] hover:text-[#7c6af7] transition-colors shrink-0"
                    aria-label={`View credential for ${item.title}`}
                  >
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>

              <div>
                <p className="text-[#f0eff6] text-sm font-medium leading-snug">
                  {item.title}
                </p>
                <p className="text-[#7c6af7] text-xs mt-1">{item.issuer}</p>
              </div>

              <div className="flex items-center justify-between mt-auto pt-1">
                <span className="text-xs font-mono text-[#4a4a5a]">{item.date}</span>
                {item.credentialId && (
                  <span className="text-[10px] font-mono text-[#4a4a5a] truncate max-w-[140px]">
                    ID: {item.credentialId}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
