"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, X, Sparkles } from "lucide-react";

export default function AskAIModal() {
  const [isOpen, setIsOpen] = useState(true);
  const [copied, setCopied] = useState(false);

  const promptText =
    "Tell me about Vishwas H Gowda (Computer Science & Engineering student at PES University Bangalore). What are his key technical skills in AI/ML, computer vision, and RAG? What are his notable projects like GritSense, Agro-Veritas, and FacePaint, and what makes his engineering background stand out?";

  const handleCopy = () => {
    navigator.clipboard.writeText(promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const openAI = (platform: "chatgpt" | "claude" | "perplexity" | "gemini") => {
    const encodedPrompt = encodeURIComponent(promptText);
    const urls: Record<string, string> = {
      chatgpt: `https://chatgpt.com/?q=${encodedPrompt}`,
      claude: `https://claude.ai/new?q=${encodedPrompt}`,
      perplexity: `https://www.perplexity.ai/search?q=${encodedPrompt}`,
      gemini: `https://gemini.google.com/app?text=${encodedPrompt}`,
    };
    window.open(urls[platform], "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* Floating Widget */}
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-6 right-6 z-40 w-[340px] sm:w-[380px] p-5 rounded-2xl bg-[#111118]/95 backdrop-blur-xl border border-[#2a2a3e] shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
          >
            {/* Close button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3.5 right-3.5 text-[#7a798e] hover:text-[#e8e7f0] p-1 rounded-md hover:bg-[#1e1e2e] transition-colors"
              aria-label="Close Ask AI popup"
            >
              <X size={15} />
            </button>

            {/* Header */}
            <div className="flex flex-col gap-1 pr-6">
              <h4 className="text-[15px] font-semibold text-[#e8e7f0] flex items-center gap-2">
                <span>ask an ai about me</span>
              </h4>
              <p className="text-xs text-[#8b8aa0]">
                a fresh perspective, from your favorite assistant.
              </p>
            </div>

            {/* AI Platform Icons Grid */}
            <div className="grid grid-cols-4 gap-2.5 my-4">
              {/* ChatGPT */}
              <button
                onClick={() => openAI("chatgpt")}
                title="Ask ChatGPT"
                className="group flex items-center justify-center h-12 rounded-xl bg-[#181824] border border-[#252538] hover:border-[#10a37f] hover:bg-[#10a37f]/10 transition-all cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6 fill-[#8b8aa0] group-hover:fill-[#10a37f] transition-colors"
                >
                  <path d="M22.28 9.38a5.55 5.55 0 0 0-.47-4.48 5.68 5.68 0 0 0-5.11-2.9 5.6 5.6 0 0 0-3.32 1.1A5.6 5.6 0 0 0 4.67 4.9a5.6 5.6 0 0 0-2.88 4.22 5.63 5.63 0 0 0 .93 4.8 5.55 5.55 0 0 0 .47 4.48 5.68 5.68 0 0 0 5.11 2.9 5.6 5.6 0 0 0 3.32-1.1 5.6 5.6 0 0 0 8.71-1.8 5.6 5.6 0 0 0 2.88-4.22 5.63 5.63 0 0 0-.93-4.8ZM12 14.5a2.5 2.5 0 1 1 2.5-2.5 2.5 2.5 0 0 1-2.5 2.5Z" />
                </svg>
              </button>

              {/* Claude / Anthropic */}
              <button
                onClick={() => openAI("claude")}
                title="Ask Claude"
                className="group flex items-center justify-center h-12 rounded-xl bg-[#181824] border border-[#252538] hover:border-[#d97706] hover:bg-[#d97706]/10 transition-all cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6 fill-[#8b8aa0] group-hover:fill-[#d97706] transition-colors"
                >
                  <path d="M12 2L13.5 8.5L20 10L13.5 11.5L12 18L10.5 11.5L4 10L10.5 8.5L12 2Z" />
                  <path d="M18 16L19 19L22 20L19 21L18 24L17 21L14 20L17 19L18 16Z" opacity="0.6" />
                </svg>
              </button>

              {/* Perplexity */}
              <button
                onClick={() => openAI("perplexity")}
                title="Ask Perplexity"
                className="group flex items-center justify-center h-12 rounded-xl bg-[#181824] border border-[#252538] hover:border-[#20b2aa] hover:bg-[#20b2aa]/10 transition-all cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6 stroke-[#8b8aa0] group-hover:stroke-[#20b2aa] fill-none stroke-2 transition-colors"
                >
                  <circle cx="12" cy="12" r="9" />
                  <line x1="3.6" y1="9" x2="20.4" y2="15" />
                  <line x1="3.6" y1="15" x2="20.4" y2="9" />
                </svg>
              </button>

              {/* Gemini / Grok */}
              <button
                onClick={() => openAI("gemini")}
                title="Ask Gemini"
                className="group flex items-center justify-center h-12 rounded-xl bg-[#181824] border border-[#252538] hover:border-[#7c6af7] hover:bg-[#7c6af7]/10 transition-all cursor-pointer"
              >
                <Sparkles
                  size={22}
                  className="text-[#8b8aa0] group-hover:text-[#7c6af7] transition-colors"
                />
              </button>
            </div>

            {/* Copy prompt button */}
            <button
              onClick={handleCopy}
              className="w-full flex items-center justify-center gap-2 py-2 text-xs font-mono text-[#8b8aa0] hover:text-[#e8e7f0] rounded-lg border border-[#252538] hover:bg-[#181824] transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check size={13} className="text-emerald-400" />
                  <span className="text-emerald-400">copied prompt to clipboard!</span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span>copy the prompt instead</span>
                </>
              )}
            </button>
          </motion.div>
        ) : (
          /* Minimized button */
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#181824] border border-[#2a2a3e] hover:border-[#7c6af7] shadow-lg text-[#a89af9] hover:scale-105 transition-all cursor-pointer flex items-center gap-2"
            title="Ask an AI about me"
          >
            <Sparkles size={18} />
            <span className="text-xs font-mono font-medium hidden sm:inline text-[#e8e7f0]">
              ask ai
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
