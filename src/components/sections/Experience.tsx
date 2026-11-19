"use client";
import { experience } from "@/data/experience";
import SectionIntro from "@/components/ui/SectionIntro";
import Reveal from "@/components/ui/Reveal";

export default function Experience() {
  return (
    <section id="experience" className="section scroll-mt-24">
      <div className="shell">
        <SectionIntro
          index="02"
          eyebrow="Experience & Leadership"
          title={
            <>
              Experience <span className="serif">&amp; leadership.</span>
            </>
          }
          aside={<span className="eyebrow">{experience.length} roles · 2025 — 2026</span>}
        />

        <div className="mt-14 border-t border-edge-strong/70 lg:mt-20">
          {experience.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06}>
              <article className="group grid gap-5 border-b border-edge py-9 transition-colors duration-300 hover:bg-brand/[0.025] md:grid-cols-[64px_1fr_190px] md:gap-10 md:py-11">
                <div className="flex items-center gap-3 md:block">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-brand">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div>
                  <h3 className="display max-w-[30rem] text-[1.7rem] leading-[1.15] text-ink sm:text-[2rem]">
                    {item.role}
                  </h3>
                  <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                    {item.organization}
                  </p>

                  <ul className="mt-6 flex max-w-[38rem] flex-col gap-2.5">
                    {item.description.map((desc, i) => (
                      <li key={i} className="flex gap-3 text-[0.88rem] leading-[1.8] text-body">
                        <span className="mt-[0.7rem] h-px w-3 shrink-0 bg-brand/70" aria-hidden="true" />
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>

                  {item.technologies && item.technologies.length > 0 && (
                    <p className="mt-5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-subtle">
                      {item.technologies.join("  /  ")}
                    </p>
                  )}
                </div>

                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle md:text-right">
                  {item.startDate} — {item.current ? "Present" : item.endDate}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
