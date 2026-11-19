"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personal } from "@/data/personal";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

interface Line {
  type: "input" | "output" | "error";
  content: string;
}

const COMMANDS: Record<string, () => string[]> = {
  help: () => [
    "┌─ Available commands ─────────────────┐",
    "│  about      →  Who is Vishwas?       │",
    "│  skills     →  Tech stack            │",
    "│  projects   →  Featured projects     │",
    "│  contact    →  Get in touch          │",
    "│  clear      →  Clear terminal        │",
    "└──────────────────────────────────────┘",
  ],
  about: () => [
    `> ${personal.displayName} — ${personal.headline}`,
    `> ${personal.location}`,
    "",
    personal.about[0],
    personal.about[1],
    "",
    `Currently exploring: ${personal.currentlyLearning}`,
  ],
  skills: () => [
    "> Tech stack overview",
    "",
    ...skillGroups.slice(0, 4).map(
      (g) => `${g.category.padEnd(28)} ${g.skills.slice(0, 3).join(", ")}`
    ),
    "",
    "Type 'projects' to see what I've built with these.",
  ],
  projects: () => [
    "> Featured projects",
    "",
    ...projects.map((p, i) => `${i + 1}. ${p.title.padEnd(16)} ${p.tagline}`),
    "",
    "All repos: github.com/Vishwashgowda",
  ],
  contact: () => [
    "> Contact info",
    "",
    `Email     ${personal.email}`,
    `GitHub    ${personal.github}`,
    `LinkedIn  ${personal.linkedin}`,
    "",
    "Open to internships, collaborations & interesting problems.",
  ],
};

const QUICK_COMMANDS = ["about", "projects", "skills", "contact"];

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { type: "output", content: "Welcome! Type 'help' to see available commands." },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const outputContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (outputContainerRef.current && lines.length > 1) {
      outputContainerRef.current.scrollTop = outputContainerRef.current.scrollHeight;
    }
  }, [lines]);

  const run = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newLines: Line[] = [...lines, { type: "input", content: `$ ${cmd}` }];

    if (!trimmed) {
      setLines(newLines);
      return;
    }

    if (trimmed === "clear") {
      setLines([]);
      setInput("");
      return;
    }

    const fn = COMMANDS[trimmed];
    if (fn) {
      const out = fn().map((l) => ({ type: "output" as const, content: l }));
      setLines([...newLines, ...out]);
    } else {
      setLines([
        ...newLines,
        {
          type: "error",
          content: `Command not found: '${trimmed}'. Type 'help' for options.`,
        },
      ]);
    }

    setHistory((h) => [cmd, ...h]);
    setHistoryIdx(-1);
    setInput("");
  };

  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      run(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const idx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(idx);
      setInput(history[idx] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const idx = Math.max(historyIdx - 1, -1);
      setHistoryIdx(idx);
      setInput(idx === -1 ? "" : history[idx] ?? "");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="terminal w-full min-w-0 max-w-full"
      onClick={() => inputRef.current?.focus()}
    >
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.035] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate font-mono text-[9.5px] tracking-[0.12em] text-[#8c9483]">
          vishwas@neural-lab ~ bash
        </span>
        <span className="ml-auto hidden items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-[#7f8875] sm:inline-flex">
          <span className="h-1 w-1 rounded-full bg-[#8fcf9b]" />
          interactive
        </span>
      </div>

      {/* output */}
      <div
        ref={outputContainerRef}
        aria-live="polite"
        className="terminal-body h-[280px] overflow-y-auto overflow-x-auto px-4 py-4 text-[11px] leading-[1.8] sm:h-[330px] sm:text-[11.5px]"
      >
        <AnimatePresence initial={false}>
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className={`whitespace-pre ${
                line.type === "input"
                  ? "mt-3 font-medium text-[#a7d8ae]"
                  : line.type === "error"
                  ? "text-[#ff9aa8]"
                  : "text-[#d3d8cb]"
              }`}
            >
              {line.content || "\u00A0"}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* input */}
      <div className="flex items-center gap-2.5 border-t border-white/10 bg-white/[0.025] px-4 py-3">
        <span className="shrink-0 font-mono text-[12px] font-medium text-[#8fcf9b]">❯</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          autoComplete="off"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent font-mono text-[11px] tracking-[0.02em] text-[#eef0e6] caret-[#8fcf9b] outline-none placeholder:text-[#6e7665] sm:text-[11.5px]"
          placeholder="type a command… (help, skills, projects)"
          aria-label="Terminal input"
        />
        <span className="caret h-3.5 w-[7px] shrink-0 bg-[#8fcf9b]" aria-hidden="true" />
      </div>

      {/* quick commands */}
      <div className="flex flex-wrap gap-1.5 border-t border-white/[0.07] px-3 py-2.5">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              run(cmd);
              inputRef.current?.focus();
            }}
            className="rounded border border-white/15 bg-white/[0.05] px-2 py-1 font-mono text-[8.5px] uppercase tracking-[0.16em] text-[#b6bdaa] transition-colors hover:border-[#8fcf9b]/60 hover:text-white"
          >
            {cmd}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
