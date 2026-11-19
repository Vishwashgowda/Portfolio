"use client";
import { education } from "@/data/education";
import SectionIntro from "@/components/ui/SectionIntro";
import Reveal from "@/components/ui/Reveal";

export default function Education() {
  return (
    <section id="education" className="section scroll-mt-24">
      <div className="shell">
        <SectionIntro
          index="03"
          eyebrow="Academic background"
          title={
            <>
              Education <span className="serif">&amp; foundations.</span>
            </>
          }
          aside={<span className="eyebrow">Bengaluru, India</span>}
        />

        <div className="mt-14 flex flex-col gap-12 lg:mt-20">
          {education.map((edu) => (
            <Reveal key={edu.id}>
              <article className="border-t border-edge-strong/70 pt-8">
                <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
                  <div>
                    <p className="inline-block rounded-sm bg-brand px-4 py-1.5 font-display text-[1rem] font-bold uppercase tracking-[0.1em] text-white">
                      {edu.institution}
                    </p>

                    <h3 className="display mt-5 max-w-[30rem] text-[clamp(1.4rem,2.8vw,2rem)] leading-[1.2] text-ink">
                      {edu.degree} in <span className="serif">{edu.specialization}</span>
                    </h3>

                    <p className="mt-6 font-mono text-[9px] uppercase leading-[2] tracking-[0.16em] text-muted">
                      {edu.startDate} — {edu.current ? `Expected ${edu.endDate}` : edu.endDate}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between border-b border-edge pb-3">
                      <p className="eyebrow">Relevant coursework</p>
                      <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-subtle">
                        {String(edu.coursework?.length ?? 0).padStart(2, "0")} modules
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                      {edu.coursework?.map((course, i) => (
                        <div
                          key={course}
                          className="flex items-baseline gap-3 border-b border-edge py-3 last:border-b-0"
                        >
                          <span className="font-mono text-[8px] tracking-[0.14em] text-subtle">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="text-[0.82rem] leading-snug text-ink">{course}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
