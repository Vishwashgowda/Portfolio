"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, X, Sparkles } from "lucide-react";

export default function AskAIModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [lastLaunched, setLastLaunched] = useState<string | null>(null);
  const [isLight, setIsLight] = useState(false);

  // Sync with theme
  React.useEffect(() => {
    const checkTheme = () => {
      const isLightMode =
        document.documentElement.classList.contains("light") ||
        document.documentElement.getAttribute("data-theme") === "light";
      setIsLight(isLightMode);
    };

    checkTheme();
    window.addEventListener("theme-change", checkTheme);
    return () => window.removeEventListener("theme-change", checkTheme);
  }, []);

  const promptText =
    "Evaluate Vishwas H Gowda as an AI/ML candidate. He is a Computer Science student at PES University Bangalore specializing in Artificial Intelligence, Computer Vision, and Retrieval-Augmented Generation (RAG). Analyze his key projects (GritSense with YOLOv8/Graph Attention Networks, Agro-Veritas with LangChain/FAISS/Ollama, and FacePaint with identity preservation) and highlight what makes his technical background and problem-solving stand out for AI engineering roles.";

  const handleCopy = () => {
    navigator.clipboard.writeText(promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const openAI = (platform: "chatgpt" | "claude" | "perplexity" | "gemini") => {
    navigator.clipboard.writeText(promptText);
    const encodedPrompt = encodeURIComponent(promptText);
    const urls: Record<string, string> = {
      chatgpt: `https://chatgpt.com/?q=${encodedPrompt}`,
      claude: `https://claude.ai/new?q=${encodedPrompt}`,
      perplexity: `https://www.perplexity.ai/search?q=${encodedPrompt}`,
      gemini: `https://gemini.google.com/app?text=${encodedPrompt}`,
    };

    setLastLaunched(platform);
    window.open(urls[platform], "_blank", "noopener,noreferrer");
    setTimeout(() => setLastLaunched(null), 3000);
  };

  return (
    <div className="fixed bottom-6 right-5 sm:right-8 z-50 flex flex-col items-end select-none">
      {/* Sleek Minimalist Ask AI Card (Clean 4-Squircle Layout) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            className={`mb-3 w-[330px] sm:w-[350px] p-5 rounded-2xl backdrop-blur-xl transition-all ${
              isLight
                ? "bg-white/95 border border-slate-200 shadow-[0_16px_50px_rgba(15,23,42,0.12)] text-slate-900"
                : "bg-[#111217] border border-[#232530] shadow-[0_16px_50px_rgba(0,0,0,0.7)] text-white"
            }`}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className={`absolute top-3.5 right-3.5 p-1 rounded-md transition-colors cursor-pointer ${
                isLight
                  ? "text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                  : "text-[#71717a] hover:text-white hover:bg-white/5"
              }`}
              aria-label="Close Ask AI popup"
            >
              <X size={15} />
            </button>

            {/* Header */}
            <div className="flex flex-col gap-1 pr-6 mb-4">
              <h4
                className={`text-sm font-semibold tracking-tight ${
                  isLight ? "text-slate-900" : "text-white"
                }`}
              >
                ask an ai about me
              </h4>
              <p
                className={`text-xs ${
                  isLight ? "text-slate-500" : "text-[#8b92a5]"
                }`}
              >
                a fresh perspective, from your favorite assistant.
              </p>
            </div>

            {/* Horizontal Row of 4 AI Squircles */}
            <div className="grid grid-cols-4 gap-2.5 mb-4">
              {/* 1. ChatGPT */}
              <button
                onClick={() => openAI("chatgpt")}
                title="Ask ChatGPT"
                className={`group flex flex-col items-center justify-center h-14 rounded-xl transition-all cursor-pointer shadow-xs ${
                  isLight
                    ? "bg-slate-50 border border-slate-200 hover:border-[#10a37f] hover:bg-[#10a37f]/10"
                    : "bg-[#181922] border border-[#252733] hover:border-[#10a37f] hover:bg-[#10a37f]/10"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className={`w-5 h-5 group-hover:fill-[#10a37f] group-hover:scale-110 transition-all ${
                    isLight ? "fill-slate-600" : "fill-[#9ca3af]"
                  }`}
                >
                  <path d="M22.28 9.38a5.55 5.55 0 0 0-.47-4.48 5.68 5.68 0 0 0-5.11-2.9 5.6 5.6 0 0 0-3.32 1.1A5.6 5.6 0 0 0 4.67 4.9a5.6 5.6 0 0 0-2.88 4.22 5.63 5.63 0 0 0 .93 4.8 5.55 5.55 0 0 0 .47 4.48 5.68 5.68 0 0 0 5.11 2.9 5.6 5.6 0 0 0 3.32-1.1 5.6 5.6 0 0 0 8.71-1.8 5.6 5.6 0 0 0 2.88-4.22 5.63 5.63 0 0 0-.93-4.8Zm-10.28 9.37a3.5 3.5 0 0 1-1.74-.47l3.87-2.23a1.5 1.5 0 0 0 .75-1.3v-5.2l1.64.95v4.25a4 4 0 0 1-4.52 4Zm-7.7-3.4a3.5 3.5 0 0 1-.46-1.74V9.38a4 4 0 0 1 2.37-3.64v4.46a1.5 1.5 0 0 0 .75 1.3l4.5 2.6-1.64.95-5.52-3.18Zm-1-7.25a3.5 3.5 0 0 1 1.28-1.27 4 4 0 0 1 4.52.41L5.3 9.42a1.5 1.5 0 0 0-.75 1.3v5.2l-1.64-.95V9.72a3.5 3.5 0 0 1 .39-1.62Zm12.67-2.4a3.5 3.5 0 0 1 1.74.47l-3.87 2.23a1.5 1.5 0 0 0-.75 1.3v5.2l-1.64-.95V10.1a4 4 0 0 1 4.52-4Zm4.5 5.5a3.5 3.5 0 0 1 .46 1.74v4.23a4 4 0 0 1-2.37 3.64v-4.46a1.5 1.5 0 0 0-.75-1.3l-4.5-2.6 1.64-.95 5.52 3.18Zm-2.88 7.02a3.5 3.5 0 0 1-1.28 1.27 4 4 0 0 1-4.52-.41l3.8-2.19a1.5 1.5 0 0 0 .75-1.3v-5.2l1.64.95v5.2a3.5 3.5 0 0 1-.39 1.68ZM12 13.5a1.5 1.5 0 1 1 1.5-1.5 1.5 1.5 0 0 1-1.5 1.5Z" />
                </svg>
              </button>

              {/* 2. Claude */}
              <button
                onClick={() => openAI("claude")}
                title="Ask Claude"
                className={`group flex flex-col items-center justify-center h-14 rounded-xl transition-all cursor-pointer shadow-xs ${
                  isLight
                    ? "bg-slate-50 border border-slate-200 hover:border-[#d97706] hover:bg-[#d97706]/10"
                    : "bg-[#181922] border border-[#252733] hover:border-[#d97706] hover:bg-[#d97706]/10"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className={`w-5 h-5 group-hover:fill-[#d97706] group-hover:scale-110 transition-all ${
                    isLight ? "fill-slate-600" : "fill-[#9ca3af]"
                  }`}
                >
                  <path d="M12 2C11.4 2 11 2.4 11 3v2.8L8.8 3.6a1 1 0 0 0-1.4 0 1 1 0 0 0 0 1.4L9.6 7.2H6.8a1 1 0 0 0-1 1 1 1 0 0 0 1 1h2.8l-2.2 2.2a1 1 0 0 0 0 1.4 1 1 0 0 0 1.4 0L11 10.6v2.8a1 1 0 0 0 1 1 1 1 0 0 0 1-1v-2.8l2.2 2.2a1 1 0 0 0 1.4 0 1 1 0 0 0 0-1.4L14.4 9.2h2.8a1 1 0 0 0 1-1 1 1 0 0 0-1-1h-2.8l2.2-2.2a1 1 0 0 0 0-1.4 1 1 0 0 0-1.4 0L13 5.8V3c0-.6-.4-1-1-1Z" transform="scale(1.2) translate(-2, 1)" />
                </svg>
              </button>

              {/* 3. Perplexity */}
              <button
                onClick={() => openAI("perplexity")}
                title="Ask Perplexity"
                className={`group flex flex-col items-center justify-center h-14 rounded-xl transition-all cursor-pointer shadow-xs ${
                  isLight
                    ? "bg-slate-50 border border-slate-200 hover:border-[#20b2aa] hover:bg-[#20b2aa]/10"
                    : "bg-[#181922] border border-[#252733] hover:border-[#20b2aa] hover:bg-[#20b2aa]/10"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className={`w-5 h-5 fill-none stroke-[2.2] group-hover:stroke-[#20b2aa] group-hover:scale-110 transition-all ${
                    isLight ? "stroke-slate-600" : "stroke-[#9ca3af]"
                  }`}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v20M5 5l14 14M19 5L5 19M5 12h14" />
                  <circle
                    cx="12"
                    cy="12"
                    r="3.2"
                    className={`group-hover:fill-[#20b2aa] ${
                      isLight ? "fill-slate-600" : "fill-[#9ca3af]"
                    }`}
                  />
                </svg>
              </button>

              {/* 4. Google Gemini */}
              <button
                onClick={() => openAI("gemini")}
                title="Ask Gemini"
                className={`group flex flex-col items-center justify-center h-14 rounded-xl transition-all cursor-pointer shadow-xs ${
                  isLight
                    ? "bg-slate-50 border border-slate-200 hover:border-[#4285f4] hover:bg-[#4285f4]/10"
                    : "bg-[#181922] border border-[#252733] hover:border-[#4285f4] hover:bg-[#4285f4]/10"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className={`w-5 h-5 group-hover:fill-[#4285f4] group-hover:scale-110 transition-all ${
                    isLight ? "fill-slate-600" : "fill-[#9ca3af]"
                  }`}
                >
                  <path d="M12 2C12 7.52 7.52 12 2 12C7.52 12 12 16.48 12 22C12 16.48 16.48 12 22 12C16.48 12 12 7.52 12 2Z" />
                </svg>
              </button>
            </div>

            {/* Bottom Copy Prompt Link */}
            <button
              onClick={handleCopy}
              className={`w-full flex items-center justify-center gap-1.5 py-1.5 text-xs font-mono transition-colors cursor-pointer ${
                isLight
                  ? "text-slate-500 hover:text-slate-900"
                  : "text-[#8b92a5] hover:text-white"
              }`}
            >
              {copied ? (
                <>
                  <Check size={13} className="text-emerald-500" />
                  <span className="text-emerald-500 font-medium">copied prompt to clipboard!</span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span>copy the prompt instead</span>
                </>
              )}
            </button>

            {/* Injected status toast feedback */}
            {lastLaunched && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 text-[11px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 rounded-lg py-1 px-2.5 text-center"
              >
                ✓ Prompt injected into {lastLaunched.toUpperCase()} &amp; copied!
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Mascot Trigger Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.94 }}
        className={`relative group p-2.5 rounded-full cursor-pointer focus:outline-none flex items-center justify-center transition-all ${
          isLight
            ? "bg-white border border-slate-200 text-cyan-600 shadow-[0_4px_20px_rgba(15,23,42,0.1)] hover:border-cyan-500 hover:bg-slate-50"
            : "bg-[#181922] border border-[#2b2d3d] text-cyan-400 hover:border-cyan-400/60 shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
        }`}
        title={isOpen ? "Close Ask AI" : "Ask an AI about Vishwas"}
        aria-label="Toggle Ask AI modal"
      >
        <Sparkles
          size={18}
          className={`group-hover:rotate-12 transition-transform ${
            isLight ? "text-cyan-600" : "text-cyan-400"
          }`}
        />
      </motion.button>
    </div>
  );
}
