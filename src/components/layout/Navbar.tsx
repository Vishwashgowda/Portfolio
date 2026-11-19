"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, FileText, Menu, Moon, Sun, X } from "lucide-react";
import { personal } from "@/data/personal";
import { applyTheme, isLightTheme, THEME_EVENT } from "@/lib/theme";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [isLight, setIsLight] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsLight(isLightTheme());
    const sync = () => setIsLight(isLightTheme());
    window.addEventListener(THEME_EVENT, sync);
    return () => window.removeEventListener(THEME_EVENT, sync);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-42% 0px -52% 0px" }
    );
    navLinks.forEach((link) => {
      const el = document.querySelector(link.href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-edge bg-night/70 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[84px] w-full max-w-[1200px] items-center justify-between gap-6 px-[clamp(1.15rem,4vw,2.5rem)]">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="group flex items-baseline leading-none"
          aria-label={`${personal.name} — home`}
        >
          <span className="font-display text-[0.96rem] font-semibold leading-none tracking-[-0.025em] text-ink transition-colors group-hover:text-brand">
            Vishwas H Gowda
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 rounded-full border border-edge bg-night/50 p-1 backdrop-blur-xl lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNav(link.href);
              }}
              aria-current={active === link.href ? "true" : undefined}
              className={`rounded-full px-3.5 py-2 font-display text-[10px] uppercase tracking-[0.14em] transition-all duration-300 ${
                active === link.href
                  ? "bg-ink/[0.08] text-ink"
                  : "text-muted hover:bg-ink/[0.05] hover:text-ink"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={personal.resume}
            className="hidden items-center gap-3 rounded-full border border-edge py-1.5 pl-4 pr-1.5 font-display text-[10px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-brand/60 sm:inline-flex"
          >
            <FileText size={12} className="text-muted" />
            <span>Resume</span>
            <span className="grid h-7 w-7 place-items-center rounded-full bg-brand text-white">
              <ArrowUpRight size={13} />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-edge text-ink transition-colors hover:border-brand/60 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-edge bg-night/95 backdrop-blur-2xl lg:hidden"
          >
            <nav className="mx-auto w-full max-w-[1200px] px-[clamp(1.15rem,4vw,2.5rem)] py-5" aria-label="Mobile">
              {navLinks.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(link.href);
                  }}
                  className="flex items-baseline justify-between border-b border-edge py-3.5 last:border-b-0"
                >
                  <span className="font-display text-[1.7rem] font-normal tracking-tight text-ink">
                    {link.label}
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.16em] text-subtle">
                    0{i + 1}
                  </span>
                </a>
              ))}

              <div className="mt-5 flex items-center justify-between gap-3">
                <a
                  href={personal.resume}
                  className="btn btn-primary flex-1 !rounded-full"
                  onClick={() => setOpen(false)}
                >
                  <FileText size={13} />
                  <span>Resume</span>
                </a>
                <button
                  type="button"
                  onClick={() => applyTheme(!isLight)}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-edge text-muted transition-colors hover:border-brand hover:text-brand"
                  aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
                >
                  {isLight ? <Moon size={15} /> : <Sun size={15} />}
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
