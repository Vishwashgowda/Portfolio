"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface Props {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export default function SectionHeading({ label, title, subtitle, align = "left" }: Props) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className={align === "center" ? "text-center" : ""}>
      {label && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="text-cyan-400 text-xs font-mono uppercase tracking-widest mb-3 flex items-center gap-1.5"
        >
          <span>{label}</span>
        </motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="text-3xl md:text-4xl font-extrabold text-white tracking-tight"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.12 }}
          className="mt-3 text-[#8b92a5] text-base max-w-xl"
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{ originX: align === "center" ? 0.5 : 0 }}
        className="mt-4 h-[2px] w-14 bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full shadow-[0_0_8px_rgba(6,182,212,0.4)]"
      />
    </div>
  );
}
