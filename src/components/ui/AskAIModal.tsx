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

  const openAI = (platform: "chatgpt" | "claude" | "perplexity" | "grok") => {
    navigator.clipboard.writeText(promptText);
    const encodedPrompt = encodeURIComponent(promptText);
    const urls: Record<string, string> = {
      chatgpt: `https://chatgpt.com/?q=${encodedPrompt}`,
      claude: `https://claude.ai/new?q=${encodedPrompt}`,
      perplexity: `https://www.perplexity.ai/search?q=${encodedPrompt}`,
      grok: `https://grok.com/?q=${encodedPrompt}`,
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
              {/* 1. ChatGPT (Official OpenAI Vector) */}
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
                  <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
                </svg>
              </button>

              {/* 2. Claude (Official Anthropic Sparkle Vector) */}
              <button
                onClick={() => openAI("claude")}
                title="Ask Claude"
                className={`group flex flex-col items-center justify-center h-14 rounded-xl transition-all cursor-pointer shadow-xs ${
                  isLight
                    ? "bg-slate-50 border border-slate-200 hover:border-[#D97757] hover:bg-[#D97757]/10"
                    : "bg-[#181922] border border-[#252733] hover:border-[#D97757] hover:bg-[#D97757]/10"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className={`w-5 h-5 group-hover:fill-[#D97757] group-hover:scale-110 transition-all ${
                    isLight ? "fill-slate-600" : "fill-[#9ca3af]"
                  }`}
                >
                  <path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" />
                </svg>
              </button>

              {/* 3. Perplexity (Official Geometric Star Vector) */}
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
                  className={`w-5 h-5 group-hover:fill-[#20b2aa] group-hover:scale-110 transition-all ${
                    isLight ? "fill-slate-600" : "fill-[#9ca3af]"
                  }`}
                >
                  <path d="M22.3977 7.0896h-2.3106V.0676l-7.5094 6.3542V.1577h-1.1554v6.1966L4.4904 0v7.0896H1.6023v10.3976h2.8882V24l6.932-6.3591v6.2005h1.1554v-6.0469l6.9318 6.1807v-6.4879h2.8882V7.0896zm-3.4657-4.531v4.531h-5.355l5.355-4.531zm-13.2862.0676 4.8691 4.4634H5.6458V2.6262zM2.7576 16.332V8.245h7.8476l-6.1149 6.1147v1.9723H2.7576zm2.8882 5.0404v-3.8852h.0001v-2.6488l5.7763-5.7764v7.0111l-5.7764 5.2993zm12.7086.0248-5.7766-5.1509V9.0618l5.7766 5.7766v6.5588zm2.8882-5.0652h-1.733v-1.9723L13.3948 8.245h7.8478v8.087z" />
                </svg>
              </button>

              {/* 4. Grok (Official xAI Grok Orbit Vector) */}
              <button
                onClick={() => openAI("grok")}
                title="Ask Grok"
                className={`group flex flex-col items-center justify-center h-14 rounded-xl transition-all cursor-pointer shadow-xs ${
                  isLight
                    ? "bg-slate-50 border border-slate-200 hover:border-slate-800 hover:bg-slate-900/5"
                    : "bg-[#181922] border border-[#252733] hover:border-white/60 hover:bg-white/10"
                }`}
              >
                <svg
                  viewBox="0 0 512 510"
                  className={`w-5 h-5 group-hover:fill-slate-900 dark:group-hover:fill-white group-hover:scale-110 transition-all ${
                    isLight ? "fill-slate-600" : "fill-[#9ca3af]"
                  }`}
                >
                  <path d="M213.235 306.019l178.976-180.002v.169l51.695-51.763c-.924 1.32-1.86 2.605-2.785 3.89-39.281 54.164-58.46 80.649-43.07 146.922l-.09-.101c10.61 45.11-.744 95.137-37.398 131.836-46.216 46.306-120.167 56.611-181.063 14.928l42.462-19.675c38.863 15.278 81.392 8.57 111.947-22.03 30.566-30.6 37.432-75.159 22.065-112.252-2.92-7.025-11.67-8.795-17.792-4.263l-124.947 92.341zm-25.786 22.437l-.033.034L68.094 435.217c7.565-10.429 16.957-20.294 26.327-30.149 26.428-27.803 52.653-55.359 36.654-94.302-21.422-52.112-8.952-113.177 30.724-152.898 41.243-41.254 101.98-51.661 152.706-30.758 11.23 4.172 21.016 10.114 28.638 15.639l-42.359 19.584c-39.44-16.563-84.629-5.299-112.207 22.313-37.298 37.308-44.84 102.003-1.128 143.81z" />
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
