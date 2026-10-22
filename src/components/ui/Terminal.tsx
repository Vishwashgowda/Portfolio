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
    "│  coffee     →  Fresh Coffee stats   │",
    "│  clear      →  Clear terminal        │",
    "└──────────────────────────────────────┘",
  ],
  coffee: () => [
    "┌─ Fresh Brewed Coffee ───────────────────────┐",
    "│  Origin: Chikmagalur & Coorg Arabica/Robusta│",
    "│  Method: Fresh Drip Filter Brew             │",
    "│  Status: Freshly Brewed · 68°C              │",
    "│  Effect: 100% Neural Network Focus Fuel ☕   │",
    "└─────────────────────────────────────────────┘",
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
    ...projects.map(
      (p, i) =>
        `${i + 1}. ${p.title.padEnd(16)} ${p.tagline}`
    ),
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
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      className="cyber-card w-full rounded-2xl overflow-hidden font-mono text-sm border border-white/[0.08]"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.07] bg-[#07080c]/60 backdrop-blur-md">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-[#8b92a5] text-xs">vishwas@neural-lab ~ bash</span>
      </div>

      {/* Output */}
      <div
        ref={outputContainerRef}
        className="p-4 h-64 overflow-y-auto space-y-1 scrollbar-thin scrollbar-thumb-white/10"
      >
        <AnimatePresence initial={false}>
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={
                line.type === "input"
                  ? "text-cyan-300 font-medium"
                  : line.type === "error"
                  ? "text-rose-400"
                  : "text-[#c8d0e7]"
              }
            >
              {line.content || "\u00A0"}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Input */}
      <div className="flex items-center gap-2 px-4 py-3 border-t border-white/[0.07] bg-[#07080c]/40">
        <span className="text-cyan-400 shrink-0 font-bold">$</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          autoComplete="off"
          spellCheck={false}
          className="flex-1 bg-transparent text-white outline-none caret-cyan-400 placeholder:text-[#4e5569]"
          placeholder="type a command... (e.g. help, skills, projects)"
          aria-label="Terminal input"
        />
        <span className="w-2 h-4 bg-cyan-400 shadow-[0_0_8px_#22d3ee] animate-pulse" />
      </div>
    </motion.div>
  );
}
