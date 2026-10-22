"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MAX_SIPS = 5;

const SIP_REACTIONS = [
  "Freshly brewed coffee! Rich aroma",
  "⚡ +100 Focus — Cognitive throughput maximized",
  "🧠 Neural network loss converged to 0.001",
  "✨ Bugs fear this level of caffeine",
  "🎉 Finished cup! Ready to brew a fresh one",
];

export default function CoffeeCup() {
  const [isBrewed, setIsBrewed] = useState(false);
  const [sipCount, setSipCount] = useState(0);
  const [reaction, setReaction] = useState<string | null>(null);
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

  const playBrewSound = (brewed: boolean) => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();

      if (!brewed) {
        // Rich water bubbling / pour sound for brewing
        const now = ctx.currentTime;
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();

        osc1.type = "sine";
        osc1.frequency.setValueAtTime(320, now);
        osc1.frequency.exponentialRampToValueAtTime(740, now + 0.18);

        osc2.type = "triangle";
        osc2.frequency.setValueAtTime(440, now);
        osc2.frequency.exponentialRampToValueAtTime(980, now + 0.22);

        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.25);
        osc2.stop(now + 0.25);
      } else {
        // Ceramic sip sound
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(1100, now + 0.08);

        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.1);
      }
    } catch {}
  };

  const isDraggingRef = React.useRef(false);

  const handleInteraction = () => {
    if (isDraggingRef.current) return;

    if (!isBrewed) {
      playBrewSound(false);
      setIsBrewed(true);
      setSipCount(0);
      setReaction("Fresh coffee brewed (68°C)!");
      setTimeout(() => setReaction(null), 2500);
    } else {
      playBrewSound(true);
      const nextCount = sipCount + 1;
      setSipCount(nextCount);

      if (nextCount >= MAX_SIPS) {
        setReaction("🎉 Finished cup! Ready to brew a fresh one");
        // Automatically reset to unbrewed state after finishing the cup!
        setTimeout(() => {
          setIsBrewed(false);
          setSipCount(0);
          setReaction(null);
        }, 1600);
      } else {
        const msg = SIP_REACTIONS[nextCount - 1];
        setReaction(msg);
        setTimeout(() => setReaction(null), 2400);
      }
    }
  };

  return (
    /* Movable Draggable Pixel Coffee Brewer (Desktop & Mobile) */
    <motion.div
      drag
      dragMomentum={false}
      onDragStart={() => {
        isDraggingRef.current = true;
      }}
      onDragEnd={() => {
        setTimeout(() => {
          isDraggingRef.current = false;
        }, 150);
      }}
      whileDrag={{ scale: 1.1, cursor: "grabbing" }}
      className="fixed top-64 sm:top-72 right-4 sm:right-7 lg:right-11 z-40 flex flex-col items-center select-none cursor-grab active:cursor-grabbing touch-none group"
    >
      {/* Floating Reaction Toast Bubble */}
      <AnimatePresence>
        {reaction && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 450, damping: 25 }}
            className={`absolute -top-10 right-0 whitespace-nowrap px-3 py-1 rounded-full text-[11px] font-mono backdrop-blur-md pointer-events-none z-50 flex items-center gap-1.5 shadow-md ${
              isLight
                ? "bg-white/95 border border-amber-300 text-amber-900 shadow-amber-500/10"
                : "bg-[#0d0f16]/95 border border-amber-500/40 text-amber-300 shadow-amber-500/20"
            }`}
          >
            <span>{reaction}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Pixel Coffee Brewer */}
      <div
        onClick={handleInteraction}
        className="flex flex-col items-center gap-1.5 focus:outline-none"
        title={isBrewed ? "Take a sip (or drag anywhere)" : "Click to brew (or drag anywhere)"}
        aria-label="Interactive pixel coffee brewer"
      >
        {/* Pixel Art Coffee Cup Container */}
        <div className="relative w-16 h-16 flex items-center justify-center">
          {/* Ambient Warm Pixel Glow when brewed */}
          {isBrewed && sipCount < MAX_SIPS && (
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1.15 }}
              className="absolute -inset-2 bg-gradient-to-t from-amber-500/35 via-amber-400/20 to-transparent blur-md rounded-full pointer-events-none animate-pulse"
            />
          )}

          {/* Steaming 8-bit Pixel Vapor Particles (Curling, multi-shade pixel steam) */}
          {isBrewed && sipCount < MAX_SIPS && (
            <div className="absolute -top-4 inset-x-0 flex justify-center gap-2.5 pointer-events-none">
              {/* Left curling wisp */}
              <motion.div
                animate={{
                  y: [0, -5, -11, -17, -24],
                  x: [0, -1, 1, -2, -1],
                  opacity: [0, 0.9, 1, 0.7, 0],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="flex flex-col gap-0.5 items-center"
              >
                <div className="w-1 h-1 bg-amber-200/90 shadow-[0_0_3px_#fbbf24]" style={{ imageRendering: "pixelated" }} />
                <div className="w-1 h-1 bg-amber-300/80" style={{ imageRendering: "pixelated" }} />
              </motion.div>

              {/* Center tall curling wisp */}
              <motion.div
                animate={{
                  y: [0, -6, -13, -20, -28],
                  x: [0, 1, -1, 1, 0],
                  opacity: [0, 1, 1, 0.8, 0],
                }}
                transition={{ duration: 2.3, repeat: Infinity, delay: 0.4, ease: "linear" }}
                className="flex flex-col gap-0.5 items-center"
              >
                <div className="w-1.5 h-1 bg-[#fffbeb] shadow-[0_0_4px_#fde68a]" style={{ imageRendering: "pixelated" }} />
                <div className="w-1 h-1 bg-cyan-200/80 shadow-[0_0_3px_#67e8f9]" style={{ imageRendering: "pixelated" }} />
              </motion.div>

              {/* Right drifting wisp */}
              <motion.div
                animate={{
                  y: [0, -5, -10, -16, -22],
                  x: [0, 1, 2, 1, 2],
                  opacity: [0, 0.85, 1, 0.6, 0],
                }}
                transition={{ duration: 1.8, repeat: Infinity, delay: 0.8, ease: "linear" }}
                className="flex flex-col gap-0.5 items-center"
              >
                <div className="w-1 h-1 bg-amber-200/80" style={{ imageRendering: "pixelated" }} />
                <div className="w-1 h-1 bg-amber-400/90 shadow-[0_0_3px_#f59e0b]" style={{ imageRendering: "pixelated" }} />
              </motion.div>
            </div>
          )}

          {/* Premium 24x24 Pixel Art SVG Mug (Crisp Edge Rendering) */}
          <svg
            viewBox="0 0 24 24"
            className="w-14 h-14 sm:w-15 sm:h-15 drop-shadow-lg transition-transform"
            style={{ shapeRendering: "crispEdges" }}
          >
            {/* ---- 1. CAST SHADOW UNDER SAUCER ---- */}
            <rect
              x="5"
              y="22"
              width="14"
              height="1"
              fill={isLight ? "#94a3b8" : "#09090b"}
              opacity="0.5"
            />

            {/* ---- 2. SAUCER BASE (y=21) ---- */}
            <rect
              x="4"
              y="21"
              width="16"
              height="1"
              fill={isBrewed ? "#78350f" : isLight ? "#94a3b8" : "#27272a"}
            />
            {/* Saucer Bottom Highlight */}
            <rect
              x="6"
              y="21"
              width="6"
              height="1"
              fill={isBrewed ? "#b45309" : isLight ? "#cbd5e1" : "#3f3f46"}
            />

            {/* ---- 3. SAUCER UPPER RIM (y=20) ---- */}
            <rect
              x="2"
              y="20"
              width="20"
              height="1"
              fill={isBrewed ? "#92400e" : isLight ? "#cbd5e1" : "#3f3f46"}
            />
            {/* Saucer Rim Specular Highlight */}
            <rect
              x="5"
              y="20"
              width="8"
              height="1"
              fill={isBrewed ? "#d97706" : isLight ? "#e2e8f0" : "#52525b"}
            />
            <rect
              x="6"
              y="20"
              width="3"
              height="1"
              fill={isBrewed ? "#fbbf24" : isLight ? "#ffffff" : "#71717a"}
            />

            {/* ---- 4. MUG BASE FOOT (y=19) ---- */}
            <rect
              x="7"
              y="19"
              width="10"
              height="1"
              fill={
                isBrewed && sipCount < MAX_SIPS
                  ? "#5c2509"
                  : isLight
                  ? "#cbd5e1"
                  : "#18181b"
              }
            />

            {/* ---- 5. MUG LOWER BODY (y=17 to 18) ---- */}
            <rect
              x="6"
              y="17"
              width="12"
              height="2"
              fill={
                isBrewed && sipCount < MAX_SIPS
                  ? "#78350f"
                  : isLight
                  ? "#e2e8f0"
                  : "#27272a"
              }
            />
            {/* Lower Shadow Edge (Right) */}
            <rect
              x="16"
              y="17"
              width="2"
              height="2"
              fill={
                isBrewed && sipCount < MAX_SIPS
                  ? "#451a03"
                  : isLight
                  ? "#cbd5e1"
                  : "#18181b"
              }
            />

            {/* ---- 6. MUG MID BODY (y=15 to 16) ---- */}
            <rect
              x="5"
              y="15"
              width="14"
              height="2"
              fill={
                isBrewed && sipCount < MAX_SIPS
                  ? "#92400e"
                  : isLight
                  ? "#f1f5f9"
                  : "#27272a"
              }
            />

            {/* ---- 7. LUXURY BRASS ACCENT BAND (y=14) ---- */}
            <rect
              x="5"
              y="14"
              width="14"
              height="1"
              fill={isBrewed ? "#fbbf24" : isLight ? "#cbd5e1" : "#52525b"}
            />
            {/* Brass Glint Specular */}
            <rect
              x="7"
              y="14"
              width="3"
              height="1"
              fill={isBrewed ? "#fef08a" : isLight ? "#ffffff" : "#71717a"}
            />

            {/* ---- 8. MUG UPPER BODY (y=11 to 13) ---- */}
            <rect
              x="5"
              y="11"
              width="14"
              height="3"
              fill={
                isBrewed && sipCount < MAX_SIPS
                  ? "#92400e"
                  : isLight
                  ? "#ffffff"
                  : "#27272a"
              }
            />
            {/* Right Outer Wall Shading */}
            <rect
              x="17"
              y="11"
              width="2"
              height="3"
              fill={
                isBrewed && sipCount < MAX_SIPS
                  ? "#5c2509"
                  : isLight
                  ? "#cbd5e1"
                  : "#18181b"
              }
            />

            {/* Left Curvature Specular Highlight Strip */}
            <rect
              x="6"
              y="12"
              width="1"
              height="5"
              fill={
                isBrewed && sipCount < MAX_SIPS
                  ? "#d97706"
                  : isLight
                  ? "#f8fafc"
                  : "#3f3f46"
              }
              opacity="0.9"
            />
            <rect
              x="7"
              y="12"
              width="1"
              height="2"
              fill={
                isBrewed && sipCount < MAX_SIPS
                  ? "#fde68a"
                  : isLight
                  ? "#ffffff"
                  : "#52525b"
              }
              opacity="0.85"
            />

            {/* ---- 9. MUG HANDLE (Right Side: y=12 to 18) ---- */}
            {/* Top Root */}
            <rect
              x="19"
              y="12"
              width="3"
              height="1"
              fill={isBrewed ? "#92400e" : isLight ? "#94a3b8" : "#3f3f46"}
            />
            {/* Outer Curve */}
            <rect
              x="21"
              y="13"
              width="2"
              height="4"
              fill={isBrewed ? "#d97706" : isLight ? "#cbd5e1" : "#52525b"}
            />
            <rect
              x="22"
              y="14"
              width="1"
              height="2"
              fill={isBrewed ? "#fbbf24" : isLight ? "#ffffff" : "#71717a"}
            />
            {/* Bottom Root */}
            <rect
              x="19"
              y="17"
              width="3"
              height="1"
              fill={isBrewed ? "#78350f" : isLight ? "#94a3b8" : "#3f3f46"}
            />
            {/* Handle Inner Void */}
            <rect
              x="19"
              y="13"
              width="2"
              height="4"
              fill="transparent"
            />

            {/* ---- 10. MUG TOP RIM (y=9 to 10) ---- */}
            <rect
              x="4"
              y="9"
              width="16"
              height="1"
              fill={isBrewed ? "#d97706" : isLight ? "#94a3b8" : "#3f3f46"}
            />
            <rect
              x="6"
              y="9"
              width="6"
              height="1"
              fill={isBrewed ? "#fbbf24" : isLight ? "#e2e8f0" : "#52525b"}
            />

            {/* ---- 11. COFFEE SURFACE & LATTE ART (Inside Rim: y=10 to 11) ---- */}
            {isBrewed && sipCount < MAX_SIPS ? (
              <>
                {/* Dark Espresso Base Layer */}
                <rect x="5" y="10" width="14" height="2" fill="#2d1508" />

                {/* Golden Velvety Crema Layer */}
                <rect x="6" y="10" width="12" height="1" fill="#c26d2d" />
                <rect x="7" y="10" width="9" height="1" fill="#e08838" />

                {/* Micro Foam Swirl / Crema Rings */}
                <rect x="7" y="11" width="10" height="1" fill="#853d16" />
                <rect x="8" y="11" width="7" height="1" fill="#b45309" />

                {/* Pixel Latte Art Heart in the Center */}
                {/* Heart Lobes */}
                <rect x="9" y="10" width="2" height="1" fill="#fef3c7" />
                <rect x="12" y="10" width="2" height="1" fill="#fef3c7" />
                {/* Heart Center & Point */}
                <rect x="10" y="11" width="3" height="1" fill="#fffbeb" />
                <rect x="11" y="11" width="1" height="1" fill="#ffffff" />
              </>
            ) : (
              /* Empty Interior Bowl (Unbrewed State) */
              <>
                <rect
                  x="5"
                  y="10"
                  width="14"
                  height="2"
                  fill={isLight ? "#e2e8f0" : "#18181b"}
                />
                <rect
                  x="6"
                  y="10"
                  width="12"
                  height="1"
                  fill={isLight ? "#cbd5e1" : "#141416"}
                />
              </>
            )}
          </svg>
        </div>

        {/* Clean Retro Pixel Prompt Label (Floating, no box) */}
        <span
          className={`text-[9px] font-mono tracking-wider uppercase px-2.5 py-0.5 rounded-sm border transition-all ${
            isBrewed
              ? isLight
                ? "bg-amber-100/90 border-amber-300 text-amber-900 shadow-xs"
                : "bg-amber-500/10 border-amber-500/40 text-amber-400 shadow-xs"
              : isLight
              ? "bg-white/90 border-slate-300 text-slate-700 group-hover:text-slate-900 group-hover:border-slate-400 shadow-xs"
              : "bg-[#0d0f16]/90 border-white/[0.12] text-[#8b92a5] group-hover:text-white group-hover:border-white/30 shadow-xs"
          }`}
        >
          {!isBrewed
            ? "Brew coffee"
            : sipCount >= MAX_SIPS
            ? "Finished!"
            : "Take a sip"}
        </span>
      </div>
    </motion.div>
  );
}
