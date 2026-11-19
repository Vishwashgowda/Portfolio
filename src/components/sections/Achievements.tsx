"use client";
import { ArrowUpRight } from "lucide-react";
import { achievements } from "@/data/achievements";
import SectionIntro from "@/components/ui/SectionIntro";
import Reveal from "@/components/ui/Reveal";

export default function Achievements() {
  if (!achievements || achievements.length === 0) return null;

  return (
    <section id="certifications" className="section scroll-mt-24">
      <div className="shell">
        <SectionIntro
          index="—"
          eyebrow="Certifications & Accreditations"
          title={
            <>
              Certifications<span className="serif">.</span>
            </>
          }
          aside={null}
        />

        <div className="mt-12 border-t border-edge lg:mt-16">
          {achievements.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.035}>
              <div className="group grid gap-3 border-b border-edge py-6 md:grid-cols-[48px_1fr_auto] md:items-start md:gap-8">
                <span className="font-mono text-[9.5px] tracking-[0.18em] text-subtle">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-[1.05rem] font-normal leading-snug tracking-tight text-ink">
                      {item.title}
                    </h3>
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-subtle transition-colors hover:text-brand"
                        title="Verify credential"
                      >
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    {item.issuer}
                    {item.credentialId && (
                      <span className="text-subtle"> · ID {item.credentialId}</span>
                    )}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
