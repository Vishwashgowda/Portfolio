"use client";
import { useEffect, useState } from "react";

const sections = [
  { id: "about", label: "About", n: "01" },
  { id: "experience", label: "Experience", n: "02" },
  { id: "education", label: "Education", n: "03" },
  { id: "projects", label: "Projects", n: "04" },
  { id: "skills", label: "Skills", n: "05" },
  { id: "contact", label: "Contact", n: "06" },
];

export default function SectionRail() {
  const [active, setActive] = useState("about");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? Math.min(1, window.scrollY / total) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <aside
      aria-label="Section index"
      className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex"
    >
      <span className="font-mono text-[7.5px] uppercase tracking-[0.28em] text-subtle [writing-mode:vertical-rl]">
        Index
      </span>

      <div className="relative h-16 w-px bg-edge-strong/60">
        <span
          className="absolute left-0 top-0 w-px bg-brand transition-[height] duration-200"
          style={{ height: `${Math.max(8, progress * 100)}%` }}
        />
      </div>

      <nav className="flex flex-col items-center gap-4">
        {sections.map((section) => {
          const isActive = active === section.id;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => goTo(section.id)}
              className="group relative flex h-5 w-5 items-center justify-center"
              aria-label={`Go to ${section.label}`}
              aria-current={isActive ? "true" : undefined}
            >
              <span
                className={`rounded-full transition-all duration-300 ${
                  isActive
                    ? "h-[6px] w-[6px] bg-brand ring-1 ring-brand/35 ring-offset-2 ring-offset-night"
                    : "h-[4px] w-[4px] bg-subtle group-hover:bg-ink"
                }`}
              />
              <span className="pointer-events-none absolute right-7 whitespace-nowrap border border-edge-strong bg-night/95 px-2 py-1 font-mono text-[7.5px] uppercase tracking-[0.2em] text-ink opacity-0 backdrop-blur transition-opacity duration-200 group-hover:opacity-100">
                {section.n} / {section.label}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
