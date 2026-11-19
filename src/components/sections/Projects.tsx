"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Lock, X } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { personal } from "@/data/personal";
import { GitHubIcon } from "@/components/icons/SocialIcons";
import SectionIntro from "@/components/ui/SectionIntro";
import ProjectVisual from "@/components/ui/ProjectVisual";
import Reveal from "@/components/ui/Reveal";

const categoryLabels: Record<string, string> = {
  "ai-ml": "Machine Learning",
  "computer-vision": "Computer Vision",
  rag: "RAG & LLMs",
  analytics: "Real-time Analytics",
  web: "Full-Stack",
  backend: "Enterprise Backend",
};

const statusLabels: Record<Project["status"], string> = {
  live: "Live",
  private: "Private",
  wip: "In progress",
};

const visualNotes: Record<string, string> = {
  gritsense: "Actual detection & pose output",
  loanflow: "MuleSoft API-led architecture",
  "agro-veritas": "Retrieval architecture",
  facepaint: "Landmark & transfer output",
};

const featuredStats: Record<string, [string, string][]> = {
  gritsense: [
    ["57.4%", "Hit@1"],
    ["85.3%", "Hit@3"],
    ["36.8", "mAP"],
  ],
  "agro-veritas": [
    ["41.67%", "Top-1 accuracy"],
    ["44.72%", "Hallucination rate"],
    ["120", "Test cases"],
  ],
  facepaint: [
    ["95.35%", "JAFFE accuracy"],
    ["03", "Approaches compared"],
    ["MTCNN", "Landmark detection"],
  ],
};

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const featured = projects.find((project) => project.featured) ?? projects[0];
  const rest = projects.filter((project) => project.id !== featured?.id);

  if (!featured) return null;

  return (
    <section id="projects" className="section band-blue scroll-mt-24">
      <div className="shell">
        <SectionIntro
          index="04"
          eyebrow="Selected engineering work"
          title={
            <>
              Selected <span className="serif">work.</span>
            </>
          }
          aside={
            <span className="eyebrow text-muted">{projects.length} systems documented</span>
          }
        />

        {/* featured project */}
        <Reveal delay={0.05}>
          <article className="group relative mt-14 grid gap-8 border-t border-edge-strong/70 pt-8 lg:mt-20 lg:grid-cols-[0.94fr_1.06fr] lg:gap-14 lg:pt-10">
            <button
              type="button"
              onClick={() => setActive(featured)}
              className="absolute inset-0 z-20 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              aria-label={`Open case study: ${featured.title}`}
              data-cursor="view"
            />

            <div className="flex flex-col justify-between gap-9">
              <div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-brand">
                    Featured / 01
                  </span>
                  <span className="h-px w-6 bg-edge-strong" aria-hidden="true" />
                  <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-subtle">
                    {categoryLabels[featured.category] ?? featured.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-subtle">
                    <span
                      className={`h-1 w-1 rounded-full ${
                        featured.status === "wip" ? "bg-[#ffce6a]" : "bg-[#7cf0c0]"
                      }`}
                    />
                    {statusLabels[featured.status]}
                  </span>
                </div>

                <h3 className="display mt-6 text-[clamp(2.6rem,5.2vw,3.9rem)] leading-[0.95] text-ink transition-colors group-hover:text-brand">
                  {featured.title}
                </h3>

                <p className="mt-4 max-w-[27rem] text-[1rem] leading-[1.75] text-body">
                  {featured.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {featured.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-edge px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <span className="mt-7 inline-flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.16em] text-ink">
                  More details
                  <span className="grid h-7 w-7 place-items-center rounded-full border border-edge-strong/80 transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                    <ArrowUpRight size={12} />
                  </span>
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-edge pt-5">
                {featuredStats[featured.id]?.map(([value, label]) => (
                  <div key={label}>
                    <p className="font-display text-[1.35rem] leading-none tracking-tight text-ink">
                      {value}
                    </p>
                    <p className="mt-2 font-mono text-[7px] uppercase leading-[1.6] tracking-[0.14em] text-subtle">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <figure className="relative">
              <div className="rounded-xl border border-edge bg-surface-solid p-2 shadow-[0_30px_70px_-52px_rgba(20,26,14,0.85)] sm:p-2.5">
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-[#0b0f14]">
                  <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.015]">
                    <ProjectVisual project={featured} />
                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,10,22,0.08),transparent_45%,rgba(4,10,22,0.5))]" />
                  </div>
                  <span className="absolute bottom-3 left-3 z-10 border border-white/20 bg-black/45 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.16em] text-white/85 backdrop-blur">
                    {visualNotes[featured.id]}
                  </span>
                </div>
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-[7px] uppercase tracking-[0.16em] text-subtle">
                <span>
                  Figure 01 / {featured.title}
                </span>
                <span>Open case sheet</span>
              </figcaption>
            </figure>
          </article>
        </Reveal>

        {/* index */}
        <div className="mt-16 lg:mt-24">
          <div className="flex items-baseline justify-between border-b border-edge pb-3">
            <p className="eyebrow">More systems</p>
            <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-subtle">
              {String(rest.length).padStart(2, "0")} projects
            </span>
          </div>

          {rest.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.05}>
              <article className="group relative grid grid-cols-1 items-center gap-5 border-b border-edge py-7 sm:grid-cols-[36px_1fr_132px] sm:gap-7 lg:grid-cols-[40px_0.95fr_1.05fr_140px] lg:gap-9">
                <button
                  type="button"
                  onClick={() => setActive(project)}
                  className="absolute inset-0 z-20 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  aria-label={`Open case study: ${project.title}`}
                  data-cursor="view"
                />

                <span className="hidden font-mono text-[9px] tracking-[0.16em] text-subtle sm:block">
                  {String(index + 2).padStart(2, "0")}
                </span>

                <div className="min-w-0">
                  <h3 className="display text-[1.75rem] leading-none text-ink transition-colors group-hover:text-brand">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 font-mono text-[7.5px] uppercase tracking-[0.16em] text-brand">
                    {categoryLabels[project.category] ?? project.category}
                  </p>
                </div>

                <div className="min-w-0 sm:col-start-2 lg:col-start-3">
                  <p className="max-w-[27rem] text-[0.86rem] leading-[1.75] text-body">
                    {project.tagline}
                  </p>
                  <p className="mt-3 font-mono text-[7.5px] uppercase tracking-[0.13em] text-subtle">
                    {project.techStack.slice(0, 3).join("  /  ")}
                  </p>
                </div>

                <div className="relative hidden h-[78px] w-[136px] overflow-hidden rounded-md border border-edge bg-surface-solid p-1 sm:block">
                  <div className="relative h-full w-full overflow-hidden rounded-[3px] bg-[#0b0f14]">
                    <ProjectVisual project={project} />
                    <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black/55 px-2 py-0.5 font-mono text-[6px] uppercase tracking-[0.12em] text-white/85 backdrop-blur-sm">
                      View
                      <ArrowUpRight size={8} />
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex justify-end">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="line-link font-display text-[9.5px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
            >
              All repositories on GitHub
              <ArrowUpRight size={11} />
            </a>
          </div>
        </Reveal>
      </div>

      <ProjectDetail project={active} onClose={() => setActive(null)} />
    </section>
  );
}

function ProjectDetail({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-detail"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[80] overflow-y-auto bg-[#02050b]/85 backdrop-blur-md"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <div className="flex min-h-full items-end justify-center p-0 sm:items-center sm:p-6">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-detail-title"
              initial={{ opacity: 0, y: 24, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.99 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-3xl overflow-hidden rounded-t-2xl border border-edge-strong bg-solid shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)] sm:rounded-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-edge bg-solid/95 px-5 py-3.5 backdrop-blur-md sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[9px] tracking-[0.16em] text-brand">
                    Case{" "}
                    {String(projects.findIndex((p) => p.id === project.id) + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px w-6 bg-edge" aria-hidden="true" />
                  <span className="eyebrow">
                    {categoryLabels[project.category] ?? project.category}
                  </span>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  className="grid h-8 w-8 place-items-center rounded-full border border-edge text-muted transition-colors hover:border-brand hover:text-ink"
                  aria-label="Close project details"
                >
                  <X size={15} />
                </button>
              </div>

              <div className="border-b border-edge bg-surface-solid p-2 sm:p-3">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#0b0f14]">
                  <ProjectVisual project={project} />
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,10,22,0.2),transparent_40%,rgba(4,10,22,0.5))]" />
                  <span className="absolute bottom-3 left-4 border border-white/20 bg-black/40 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.16em] text-white/85 backdrop-blur">
                    {visualNotes[project.id]}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-7 p-5 sm:p-8">
                <header className="flex flex-col gap-3">
                  <h2
                    id="project-detail-title"
                    className="display text-[clamp(2.1rem,4.6vw,3.1rem)] text-ink"
                  >
                    {project.title}
                  </h2>
                  <p className="max-w-xl text-[0.98rem] leading-[1.75] text-body">
                    {project.tagline}
                  </p>

                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted">
                      <span
                        className={`h-1 w-1 rounded-full ${
                          project.status === "wip" ? "bg-[#ffce6a]" : "bg-[#7cf0c0]"
                        }`}
                      />
                      {statusLabels[project.status]}
                    </span>
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-brand transition-colors hover:text-ink"
                      >
                        <GitHubIcon size={13} />
                        Source code
                        <ArrowUpRight size={11} />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-subtle">
                        <Lock size={11} />
                        Internal repository
                      </span>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-brand transition-colors hover:text-ink"
                      >
                        Live system
                        <ArrowUpRight size={11} />
                      </a>
                    )}
                  </div>
                </header>

                <DetailBlock n="01" label="Overview">
                  {project.description}
                </DetailBlock>

                <DetailBlock n="02" label="My contribution">
                  {project.myRole}
                </DetailBlock>

                <DetailBlock n="03" label="Technical challenge">
                  {project.challenges}
                </DetailBlock>

                {project.features.length > 0 && (
                  <section className="border-t border-edge pt-5">
                    <DetailLabel n="04" label="Key features" />
                    <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex gap-2.5 text-[0.84rem] leading-[1.7] text-body"
                        >
                          <span
                            className="mt-[0.6rem] h-1 w-1 shrink-0 bg-brand"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {project.results && (
                  <section className="border-y border-brand/35 py-5">
                    <DetailLabel n="05" label="Outcome" accent />
                    <p className="mt-2.5 max-w-xl font-display text-[1.05rem] leading-[1.7] text-ink">
                      {project.results}
                    </p>
                  </section>
                )}

                <section className="border-t border-edge pt-5">
                  <DetailLabel n="06" label="Stack" />
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-edge px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-edge pt-5">
                  <button
                    type="button"
                    onClick={onClose}
                    className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
                  >
                    ← Back to projects
                  </button>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary !rounded-full !py-2.5"
                    >
                      <GitHubIcon size={13} />
                      View repository
                      <ArrowUpRight size={12} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function DetailLabel({ n, label, accent = false }: { n: string; label: string; accent?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className={`font-mono text-[8px] tracking-[0.16em] ${accent ? "text-brand" : "text-subtle"}`}>
        {n}
      </span>
      <span
        className={`font-mono text-[8px] uppercase tracking-[0.18em] ${
          accent ? "text-brand" : "text-muted"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

function DetailBlock({
  n,
  label,
  children,
}: {
  n: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-edge pt-5">
      <DetailLabel n={n} label={label} />
      <p className="mt-2.5 max-w-xl text-[0.9rem] leading-[1.9] text-body">{children}</p>
    </section>
  );
}
