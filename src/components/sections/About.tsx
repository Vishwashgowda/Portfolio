"use client";
import { personal } from "@/data/personal";
import SectionIntro from "@/components/ui/SectionIntro";
import Reveal from "@/components/ui/Reveal";

export default function About() {
  const facts = [
    { label: "Location", value: personal.location },
    { label: "Interests", value: "API-Led Integration, Backend Engineering, Generative AI Applications, Computer Vision" },
    { label: "Exploring", value: "Enterprise Integration, Distributed Systems, AI API Integration and Scalable Software Architecture" },
  ];

  return (
    <section id="about" className="section scroll-mt-24">
      <div className="shell">
        <SectionIntro
          index="01"
          eyebrow="Background"
          title={
            <>
              A little <span className="serif">about me.</span>
            </>
          }
          aside={<span className="eyebrow">Who / How / Why</span>}
        />

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div className="flex flex-col gap-6">
            {personal.about.map((paragraph, idx) => (
              <Reveal key={idx} delay={idx * 0.06}>
                <p
                  className={
                    idx === 0
                      ? "max-w-[30rem] text-[1.25rem] leading-[1.6] text-ink"
                      : "max-w-[30rem] text-[0.95rem] leading-[1.85] text-body"
                  }
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="flex flex-col gap-5">
              {facts.map((fact) => (
                <div key={fact.label} className="flex flex-col gap-1">
                  <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-subtle">
                    {fact.label}
                  </span>
                  <span className="text-[0.85rem] leading-[1.6] text-ink">{fact.value}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
