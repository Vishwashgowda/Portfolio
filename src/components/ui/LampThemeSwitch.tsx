"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LampThemeSwitch() {
  const [isLight, setIsLight] = useState(false);
  const [isPulling, setIsPulling] = useState(false);
  const [flash, setFlash] = useState(false);
  const [clickPos, setClickPos] = useState({ x: 0, y: 0 });

  // Load initial theme from localStorage or system preference
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light") {
      setIsLight(true);
      document.body.classList.add("light");
      document.documentElement.setAttribute("data-theme", "light");
    }
  }, []);

  // Web Audio click-clack sound effect for the pull chain switch
  const playSwitchSound = (turnOn: boolean) => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      
      // Mechanical metallic snap
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(turnOn ? 1200 : 700, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.08);
      
      gain.gain.setValueAtTime(0.35, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.09);

      // Secondary click reverberation
      setTimeout(() => {
        try {
          const osc2 = ctx.createOscillator();
          const gain2 = ctx.createGain();
          osc2.type = "sine";
          osc2.frequency.setValueAtTime(turnOn ? 1800 : 900, ctx.currentTime);
          osc2.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.06);
          gain2.gain.setValueAtTime(0.2, ctx.currentTime);
          gain2.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.06);
          osc2.connect(gain2);
          gain2.connect(ctx.destination);
          osc2.start();
          osc2.stop(ctx.currentTime + 0.07);
        } catch {}
      }, 35);
    } catch {}
  };

  const toggleTheme = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setClickPos({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });

    setIsPulling(true);
    setFlash(true);

    const nextState = !isLight;
    playSwitchSound(nextState);
    setIsLight(nextState);

    if (nextState) {
      document.body.classList.add("light");
      document.documentElement.setAttribute("data-theme", "light");
      localStorage.setItem("theme", "light");
    } else {
      document.body.classList.remove("light");
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
    }

    setTimeout(() => setIsPulling(false), 300);
    setTimeout(() => setFlash(false), 600);
  };

  return (
    <>
      {/* Expanding radial blast of light transition effect */}
      <AnimatePresence>
        {flash && (
          <motion.div
            initial={{
              clipPath: `circle(0px at ${clickPos.x || window.innerWidth - 60}px ${clickPos.y || 100}px)`,
              opacity: 0.9,
            }}
            animate={{
              clipPath: `circle(${Math.max(window.innerWidth, window.innerHeight) * 1.5}px at ${clickPos.x || window.innerWidth - 60}px ${clickPos.y || 100}px)`,
              opacity: 0,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed inset-0 pointer-events-none z-50 ${
              isLight ? "bg-amber-100" : "bg-[#080810]"
            }`}
          />
        )}
      </AnimatePresence>

      {/* Hanging Lamp Fixture — Top right margin */}
      <div className="fixed top-0 right-6 sm:right-12 lg:right-20 z-40 flex flex-col items-center select-none">
        {/* Hanging wire from ceiling */}
        <div className="w-[1.5px] h-12 bg-gradient-to-b from-neutral-600 to-neutral-400" />

        {/* Brass socket cap */}
        <div className="w-5 h-3.5 rounded-t-sm bg-gradient-to-r from-amber-700 via-amber-500 to-amber-800 shadow-sm" />

        {/* The Lightbulb */}
        <motion.div
          onClick={toggleTheme}
          whileHover={{ scale: 1.05 }}
          className="relative cursor-pointer group flex flex-col items-center"
          title={isLight ? "Pull to turn off light (Dark mode)" : "Pull to ignite light (Light mode)"}
        >
          {/* Bulb glass body */}
          <div
            className={`relative w-8 h-10 rounded-b-full rounded-t-lg transition-all duration-500 flex items-center justify-center ${
              isLight
                ? "bg-amber-100/90 shadow-[0_0_40px_16px_rgba(251,191,36,0.55)] border border-amber-300"
                : "bg-white/5 border border-white/20 shadow-[0_0_10px_rgba(255,255,255,0.05)] hover:border-amber-400/50"
            }`}
          >
            {/* Filament inside bulb */}
            <svg viewBox="0 0 24 24" className="w-5 h-5">
              <path
                d="M9 12 L11 8 L13 8 L15 12"
                stroke={isLight ? "#f59e0b" : "#52525b"}
                strokeWidth="1.5"
                fill="none"
                className="transition-colors duration-300"
              />
              <circle
                cx="12"
                cy="8"
                r="1.5"
                fill={isLight ? "#fbbf24" : "#3f3f46"}
                className={isLight ? "animate-pulse" : ""}
              />
            </svg>

            {/* Ambient light cone cast downwards when turned on */}
            {isLight && (
              <div className="absolute top-8 w-32 h-44 bg-gradient-to-b from-amber-300/25 via-amber-200/5 to-transparent -z-10 pointer-events-none blur-md rounded-full" />
            )}
          </div>

          {/* Hanging Pull-Chain */}
          <motion.div
            animate={
              isPulling
                ? { y: [0, 18, 0], rotate: [0, -6, 4, 0] }
                : { y: 0, rotate: 0 }
            }
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex flex-col items-center mt-0.5 cursor-pointer"
          >
            {/* Beaded chain */}
            <div className="flex flex-col items-center gap-[3px] py-1">
              {[0, 1, 2, 3, 4, 5].map((b) => (
                <div
                  key={b}
                  className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-700 shadow-xs"
                />
              ))}
            </div>

            {/* Brass teardrop pull handle */}
            <div
              className={`w-3 h-4 rounded-b-full rounded-t-sm transition-all duration-300 shadow-md ${
                isLight
                  ? "bg-gradient-to-b from-amber-400 to-amber-600 scale-105"
                  : "bg-gradient-to-b from-neutral-400 to-neutral-600 group-hover:from-amber-500 group-hover:to-amber-700"
              }`}
            />
          </motion.div>
        </motion.div>

        {/* Text prompt below cord */}
        <button
          onClick={toggleTheme}
          className="mt-2 text-[10px] font-mono tracking-wider uppercase px-2 py-0.5 rounded border border-[#2a2a3e] bg-[#111118]/80 text-[#8b8aa0] hover:text-[#e8e7f0] hover:border-amber-400/50 transition-all cursor-pointer backdrop-blur flex items-center gap-1 shadow-sm"
        >
          <span className={isLight ? "text-amber-400 animate-spin" : "text-[#7a798e]"}>
            {isLight ? "☀" : "💡"}
          </span>
          <span>{isLight ? "lights off" : "fire light"}</span>
        </button>
      </div>
    </>
  );
}
