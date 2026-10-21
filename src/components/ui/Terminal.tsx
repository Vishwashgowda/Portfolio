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
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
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
      className="w-full max-w-xl rounded-xl border border-[#2a2a3a] bg-[#0d0d14] shadow-2xl shadow-black/50 overflow-hidden font-mono text-sm"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[#2a2a3a] bg-[#111120]">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-[#8b8aa0] text-xs">vishwas@portfolio ~ bash</span>
      </div>

      {/* Output */}
      <div className="p-4 h-64 overflow-y-auto space-y-1 scrollbar-thin scrollbar-thumb-[#2a2a3a]">
        <AnimatePresence initial={false}>
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={
                line.type === "input"
                  ? "text-[#7c6af7]"
                  : line.type === "error"
                  ? "text-[#f87171]"
                  : "text-[#c8c7d8]"
              }
            >
              {line.content || "\u00A0"}
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div className="flex items-center gap-2 px-4 py-3 border-t border-[#2a2a3a]">
        <span className="text-[#7c6af7] shrink-0">$</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          autoComplete="off"
          spellCheck={false}
          className="flex-1 bg-transparent text-[#f0eff6] outline-none caret-[#7c6af7] placeholder:text-[#4a4a5a]"
          placeholder="type a command..."
          aria-label="Terminal input"
        />
        <span className="w-2 h-4 bg-[#7c6af7] animate-pulse opacity-70" />
      </div>
    </motion.div>
  );
}
