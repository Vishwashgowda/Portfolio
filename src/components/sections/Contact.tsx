"use client";
import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { personal } from "@/data/personal";
import Reveal from "@/components/ui/Reveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden border-t border-edge">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_620px_at_78%_18%,rgba(122,164,110,0.18),transparent_66%),radial-gradient(600px_420px_at_8%_90%,rgba(158,190,144,0.16),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full border border-edge/70"
      />

      <div className="shell relative py-[clamp(5rem,10vw,9rem)]">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="font-mono text-[10px] tracking-[0.16em] text-brand">06</span>
              <span className="h-px w-12 bg-edge-strong/70" aria-hidden="true" />
              <span className="eyebrow">Contact</span>
            </div>
            <span className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-subtle">
              Bengaluru, India · IST +5:30
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="statement mt-12 max-w-[15ch] text-ink">
            Let&apos;s build something <span className="serif text-brand">useful.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-16 grid gap-12 border-t border-edge-strong/70 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            <div>
              <p className="eyebrow">Email</p>
              <a
                href={`mailto:${personal.email}`}
                className="line-link mt-4 inline-flex max-w-full items-center gap-3 break-all font-display text-[clamp(1.15rem,2.5vw,1.85rem)] tracking-tight text-ink"
              >
                {personal.email}
                <ArrowUpRight size={18} className="shrink-0 text-brand" />
              </a>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
                >
                  {copied ? <Check size={11} className="text-brand" /> : <Copy size={11} />}
                  {copied ? "Copied to clipboard" : "Copy address"}
                </button>
                <a
                  href={`mailto:${personal.email}`}
                  className="inline-flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
                >
                  Open mail client
                </a>
              </div>

              <p className="mt-10 max-w-[27rem] text-[0.92rem] leading-[1.95] text-body">
                Open to internships, research collaborations, and interesting projects. Whether
                it&apos;s an opportunity, a collaboration, or just an interesting technical
                conversation — I&apos;d love to hear from you.
              </p>
            </div>

            <div className="grid gap-10 sm:grid-cols-2">
              <div>
                <p className="eyebrow">Elsewhere</p>
                <div className="mt-4 border-t border-edge">
                  {[
                    { label: "GitHub", href: personal.github, external: true },
                    { label: "LinkedIn", href: personal.linkedin, external: true },
                    { label: "Résumé", href: personal.resume, external: false },
                  ].map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="group flex items-center justify-between border-b border-edge py-3.5 font-display text-[0.92rem] text-ink transition-colors hover:text-brand"
                    >
                      {link.label}
                      <ArrowUpRight
                        size={13}
                        className="text-subtle transition-colors group-hover:text-brand"
                      />
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <p className="eyebrow">Based in</p>
                <div className="mt-4 border-t border-edge">
                  <div className="border-b border-edge py-3.5">
                    <p className="text-[0.86rem] text-ink">Bengaluru, Karnataka</p>
                    <p className="mt-1 font-mono text-[7.5px] uppercase tracking-[0.14em] text-subtle">
                      India · GMT +5:30
                    </p>
                  </div>
                  <div className="border-b border-edge py-3.5">
                    <p className="text-[0.86rem] text-ink">PES University</p>
                    <p className="mt-1 font-mono text-[7.5px] uppercase tracking-[0.14em] text-subtle">
                      B.Tech CSE · 2023 — 2027
                    </p>
                  </div>
                  <div className="border-b border-edge py-3.5">
                    <p className="inline-flex items-center gap-2 text-[0.86rem] text-ink">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-40" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
                      </span>
                      Open to opportunities
                    </p>
                    <p className="mt-1 font-mono text-[7.5px] uppercase tracking-[0.14em] text-subtle">
                      Internships · research · collaboration
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="mt-20 flex flex-col gap-4 border-t border-edge pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-[0.95rem] tracking-tight text-ink">{personal.name}</p>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="line-link font-mono text-[8px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink"
            >
              Back to top
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
