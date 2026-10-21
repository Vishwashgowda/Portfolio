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
            className="fixed bottom-6 right-6 z-40 w-[340px] sm:w-[380px] p-5 rounded-2xl bg-[#111118] border border-[#2a2a3e] shadow-[0_12px_40px_rgba(0,0,0,0.55)]"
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
              {/* 1. ChatGPT (Official OpenAI spiral logo) */}
              <button
                onClick={() => openAI("chatgpt")}
                title="Ask ChatGPT"
                className="group flex flex-col items-center justify-center gap-1.5 h-16 rounded-xl bg-[#181824] border border-[#252538] hover:border-[#10a37f] hover:bg-[#10a37f]/10 transition-all cursor-pointer shadow-xs"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 fill-[#10a37f] group-hover:scale-110 transition-transform"
                >
                  <path d="M22.28 9.38a5.55 5.55 0 0 0-.47-4.48 5.68 5.68 0 0 0-5.11-2.9 5.6 5.6 0 0 0-3.32 1.1A5.6 5.6 0 0 0 4.67 4.9a5.6 5.6 0 0 0-2.88 4.22 5.63 5.63 0 0 0 .93 4.8 5.55 5.55 0 0 0 .47 4.48 5.68 5.68 0 0 0 5.11 2.9 5.6 5.6 0 0 0 3.32-1.1 5.6 5.6 0 0 0 8.71-1.8 5.6 5.6 0 0 0 2.88-4.22 5.63 5.63 0 0 0-.93-4.8Zm-10.28 9.37a3.5 3.5 0 0 1-1.74-.47l3.87-2.23a1.5 1.5 0 0 0 .75-1.3v-5.2l1.64.95v4.25a4 4 0 0 1-4.52 4Zm-7.7-3.4a3.5 3.5 0 0 1-.46-1.74V9.38a4 4 0 0 1 2.37-3.64v4.46a1.5 1.5 0 0 0 .75 1.3l4.5 2.6-1.64.95-5.52-3.18Zm-1-7.25a3.5 3.5 0 0 1 1.28-1.27 4 4 0 0 1 4.52.41L5.3 9.42a1.5 1.5 0 0 0-.75 1.3v5.2l-1.64-.95V9.72a3.5 3.5 0 0 1 .39-1.62Zm12.67-2.4a3.5 3.5 0 0 1 1.74.47l-3.87 2.23a1.5 1.5 0 0 0-.75 1.3v5.2l-1.64-.95V10.1a4 4 0 0 1 4.52-4Zm4.5 5.5a3.5 3.5 0 0 1 .46 1.74v4.23a4 4 0 0 1-2.37 3.64v-4.46a1.5 1.5 0 0 0-.75-1.3l-4.5-2.6 1.64-.95 5.52 3.18Zm-2.88 7.02a3.5 3.5 0 0 1-1.28 1.27 4 4 0 0 1-4.52-.41l3.8-2.19a1.5 1.5 0 0 0 .75-1.3v-5.2l1.64.95v5.2a3.5 3.5 0 0 1-.39 1.68ZM12 13.5a1.5 1.5 0 1 1 1.5-1.5 1.5 1.5 0 0 1-1.5 1.5Z" />
                </svg>
                <span className="text-[10px] font-mono text-[#8b8aa0] group-hover:text-emerald-400 transition-colors">
                  ChatGPT
                </span>
              </button>

              {/* 2. Claude (Official Anthropic starburst logo) */}
              <button
                onClick={() => openAI("claude")}
                title="Ask Claude"
                className="group flex flex-col items-center justify-center gap-1.5 h-16 rounded-xl bg-[#181824] border border-[#252538] hover:border-[#d97706] hover:bg-[#d97706]/10 transition-all cursor-pointer shadow-xs"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 fill-[#d97706] group-hover:scale-110 transition-transform"
                >
                  <path d="M12 2C11.4 2 11 2.4 11 3v2.8L8.8 3.6a1 1 0 0 0-1.4 0 1 1 0 0 0 0 1.4L9.6 7.2H6.8a1 1 0 0 0-1 1 1 1 0 0 0 1 1h2.8l-2.2 2.2a1 1 0 0 0 0 1.4 1 1 0 0 0 1.4 0L11 10.6v2.8a1 1 0 0 0 1 1 1 1 0 0 0 1-1v-2.8l2.2 2.2a1 1 0 0 0 1.4 0 1 1 0 0 0 0-1.4L14.4 9.2h2.8a1 1 0 0 0 1-1 1 1 0 0 0-1-1h-2.8l2.2-2.2a1 1 0 0 0 0-1.4 1 1 0 0 0-1.4 0L13 5.8V3c0-.6-.4-1-1-1Z" transform="scale(1.2) translate(-2, 1)" />
                </svg>
                <span className="text-[10px] font-mono text-[#8b8aa0] group-hover:text-amber-500 transition-colors">
                  Claude
                </span>
              </button>

              {/* 3. Perplexity (Official Perplexity interlocking asterisk knot) */}
              <button
                onClick={() => openAI("perplexity")}
                title="Ask Perplexity"
                className="group flex flex-col items-center justify-center gap-1.5 h-16 rounded-xl bg-[#181824] border border-[#252538] hover:border-[#20b2aa] hover:bg-[#20b2aa]/10 transition-all cursor-pointer shadow-xs"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 fill-none stroke-[#20b2aa] stroke-[2] group-hover:scale-110 transition-transform"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v20M5 5l14 14M19 5L5 19M5 12h14" />
                  <circle cx="12" cy="12" r="3.5" fill="#20b2aa" />
                </svg>
                <span className="text-[10px] font-mono text-[#8b8aa0] group-hover:text-teal-400 transition-colors">
                  Perplexity
                </span>
              </button>

              {/* 4. Google Gemini (Official 4-point sparkle gradient star) */}
              <button
                onClick={() => openAI("gemini")}
                title="Ask Gemini"
                className="group flex flex-col items-center justify-center gap-1.5 h-16 rounded-xl bg-[#181824] border border-[#252538] hover:border-[#7c6af7] hover:bg-[#7c6af7]/10 transition-all cursor-pointer shadow-xs"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 group-hover:scale-110 transition-transform"
                >
                  <defs>
                    <linearGradient id="geminiGradModal" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#4285f4" />
                      <stop offset="50%" stopColor="#9b72cb" />
                      <stop offset="100%" stopColor="#d96570" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M12 2C12 7.52 7.52 12 2 12C7.52 12 12 16.48 12 22C12 16.48 16.48 12 22 12C16.48 12 12 7.52 12 2Z"
                    fill="url(#geminiGradModal)"
                  />
                </svg>
                <span className="text-[10px] font-mono text-[#8b8aa0] group-hover:text-purple-400 transition-colors">
                  Gemini
                </span>
              </button>
            </div>

            {/* Copy prompt button */}
            <button
              onClick={handleCopy}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-mono text-[#8b8aa0] hover:text-[#e8e7f0] rounded-lg border border-[#252538] hover:bg-[#181824] transition-all cursor-pointer"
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
