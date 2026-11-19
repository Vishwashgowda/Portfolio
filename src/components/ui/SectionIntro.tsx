import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface SectionIntroProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  aside?: ReactNode;
}

export default function SectionIntro({ index, eyebrow, title, aside }: SectionIntroProps) {
  return (
    <div className="flex flex-col gap-7">
      <Reveal>
        <div className="flex items-center gap-4">
          <span className="font-mono text-[10px] tracking-[0.16em] text-brand">{index}</span>
          <span className="h-px w-12 bg-edge-strong/70" aria-hidden="true" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
      </Reveal>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <Reveal delay={0.05}>
          <h2 className="display display-section text-ink">{title}</h2>
        </Reveal>
        {aside ? (
          <Reveal delay={0.12} className="shrink-0 pb-2">
            {aside}
          </Reveal>
        ) : null}
      </div>
    </div>
  );
}
