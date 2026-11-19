"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

/**
 * Self-attention visualiser.
 *
 * A hand-authored attention matrix over the hero line, so the page's own
 * pitch is the thing being computed. Hover or tab through the tokens and the
 * row lights up with the weights that token places on every other word.
 */

const TOKENS = ["intelligence", "engineer", "in", "the", "making"];

// Rows sum to 1. Weights tuned by hand so the diagram reads like a model that
// has actually learned something about the sentence.
const WEIGHTS = [
  [0.38, 0.29, 0.04, 0.22, 0.07],
  [0.27, 0.4, 0.03, 0.26, 0.04],
  [0.06, 0.09, 0.12, 0.48, 0.25],
  [0.22, 0.18, 0.2, 0.26, 0.14],
  [0.16, 0.11, 0.14, 0.44, 0.15],
];

function strongest(row: number) {
  const weights = WEIGHTS[row];
  let best = 0;
  for (let i = 1; i < weights.length; i += 1) {
    if (weights[i] > weights[best]) best = i;
  }
  return { index: best, weight: weights[best] };
}

export default function AttentionWidget() {
  const [open, setOpen] = useState(false);
  const [row, setRow] = useState(2);

  const top = strongest(row);

  return (
    <div className="fixed bottom-24 right-4 z-40 hidden flex-col items-end gap-2 sm:flex sm:bottom-28">
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="w-[214px] rounded-lg border border-edge-strong/70 bg-night/92 p-3 shadow-[0_18px_36px_-26px_rgba(20,26,14,0.55)] backdrop-blur-md"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[7.5px] uppercase tracking-[0.2em] text-muted">
                Self-attention
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Hide attention view"
                className="grid h-5 w-5 place-items-center rounded-full border border-edge text-subtle transition-colors hover:border-brand/60 hover:text-ink"
              >
                <X size={10} />
              </button>
            </div>

            <div className="mt-2 flex flex-wrap gap-1">
              {TOKENS.map((token, i) => (
                <button
                  key={token}
                  type="button"
                  onMouseEnter={() => setRow(i)}
                  onFocus={() => setRow(i)}
                  onClick={() => setRow(i)}
                  aria-pressed={row === i}
                  className={`rounded-[3px] px-1.5 py-[3px] font-mono text-[7.5px] tracking-[0.08em] transition-colors ${
                    row === i
                      ? "bg-brand/15 text-ink"
                      : "text-subtle hover:bg-ink/[0.05] hover:text-muted"
                  }`}
                >
                  {token}
                </button>
              ))}
            </div>

            <div className="mt-2.5 flex gap-[2px]" onMouseLeave={() => setRow(2)}>
              {TOKENS.map((_, x) => (
                <div key={x} className="flex flex-1 flex-col gap-[2px]">
                  {TOKENS.map((__, y) => {
                    const weight = WEIGHTS[y][x];
                    const active = y === row;
                    const isTop = active && x === top.index;
                    return (
                      <div
                        key={x}
                        className="aspect-square w-full rounded-[1px]"
                        style={{
                          background: isTop
                            ? "#d9b26a"
                            : active
                              ? "var(--brand)"
                              : "var(--text)",
                          opacity: isTop ? 1 : active ? 0.2 + weight * 0.9 : 0.05 + weight * 0.22,
                        }}
                        aria-hidden="true"
                      />
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="mt-2.5 flex items-center justify-between border-t border-edge pt-2 font-mono text-[7px] uppercase tracking-[0.14em] text-subtle">
              <span>{TOKENS[row]}</span>
              <span className="text-brand">
                → {TOKENS[top.index]} {top.weight.toFixed(2)}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Hide attention view" : "Show attention view"}
        aria-expanded={open}
        className="group grid h-11 w-11 place-items-center rounded-full border border-edge-strong/70 bg-night/90 text-muted shadow-[0_12px_28px_-22px_rgba(20,26,14,0.6)] backdrop-blur-md transition-colors hover:border-brand/60 hover:text-brand"
      >
        <span className="grid grid-cols-3 gap-[2px]" aria-hidden="true">
          {[0.9, 0.35, 0.2, 0.4, 1, 0.45, 0.2, 0.4, 0.7].map((o, i) => (
            <span
              key={i}
              className="h-[3px] w-[3px] rounded-[0.5px] bg-current"
              style={{ opacity: o }}
            />
          ))}
        </span>
      </button>
    </div>
  );
}
