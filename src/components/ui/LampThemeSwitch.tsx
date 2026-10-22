"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LampThemeSwitch() {
  const [isLight, setIsLight] = useState(false);
  const [isPulling, setIsPulling] = useState(false);
  const [flash, setFlash] = useState(false);
  const [clickPos, setClickPos] = useState({ x: 0, y: 0 });

  // Sync with current theme on mount
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const isLightMode =
      saved === "light" ||
      (!saved && window.matchMedia("(prefers-color-scheme: light)").matches);

    setIsLight(isLightMode);
    document.documentElement.classList.toggle("light", isLightMode);
    document.body.classList.toggle("light", isLightMode);
    document.documentElement.setAttribute("data-theme", isLightMode ? "light" : "dark");

    const handleThemeChange = () => {
      const active = document.documentElement.classList.contains("light");
      setIsLight(active);
    };

    window.addEventListener("theme-change", handleThemeChange);
    return () => window.removeEventListener("theme-change", handleThemeChange);
  }, []);

  // Web Audio click-clack sound effect for the pull chain switch
  const playSwitchSound = (turnOn: boolean) => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();

      // Primary mechanical metallic snap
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

      // Secondary click echo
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

    // Apply to DOM immediately
    document.documentElement.classList.toggle("light", nextState);
    document.body.classList.toggle("light", nextState);
    document.documentElement.setAttribute("data-theme", nextState ? "light" : "dark");
    localStorage.setItem("theme", nextState ? "light" : "dark");
    window.dispatchEvent(new Event("theme-change"));

    setTimeout(() => setIsPulling(false), 300);
    setTimeout(() => setFlash(false), 550);
  };

  return (
    <>
      {/* Expanding radial blast transition effect */}
      <AnimatePresence>
        {flash && (
          <motion.div
            initial={{
              clipPath: `circle(0px at ${clickPos.x || window.innerWidth - 60}px ${clickPos.y || 100}px)`,
              opacity: 0.95,
            }}
            animate={{
              clipPath: `circle(${Math.max(window.innerWidth, window.innerHeight) * 1.5}px at ${clickPos.x || window.innerWidth - 60}px ${clickPos.y || 100}px)`,
              opacity: 0,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed inset-0 pointer-events-none z-50 ${
              isLight ? "bg-white/95" : "bg-[#07080c]"
            }`}
          />
        )}
      </AnimatePresence>

      {/* Hanging Lamp Fixture — Top right margin */}
      <div className="fixed top-0 right-5 sm:right-8 lg:right-12 z-40 flex flex-col items-center select-none">
        {/* Delicate suspension wire from ceiling */}
        <div className="w-[1px] h-8 bg-gradient-to-b from-neutral-600 via-neutral-400 to-neutral-500" />

        {/* Pixel-Art Brushed Metal Socket Cap */}
        <div className="w-3.5 h-2 bg-gradient-to-r from-zinc-600 via-zinc-400 to-zinc-700 shadow-xs" />

        {/* The Pixel Lightbulb */}
        <motion.div
          onClick={toggleTheme}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.94 }}
          className="relative cursor-pointer group flex flex-col items-center"
          title={isLight ? "Switch to Dark mode" : "Switch to Light mode"}
        >
          {/* Pixel Bulb Graphic (16x16 with crisp edges) */}
          <div className="relative w-8 h-8 flex items-center justify-center">
            {/* Ambient Warm Golden Glow when turned on */}
            {isLight && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1.2 }}
                className="absolute inset-0 bg-gradient-to-b from-amber-400/35 via-yellow-300/20 to-transparent blur-md rounded-full pointer-events-none animate-pulse"
              />
            )}

            <svg
              viewBox="0 0 16 16"
              className="w-7 h-7 drop-shadow-md transition-transform"
              style={{ shapeRendering: "crispEdges" }}
            >
              {/* Pixel Light Rays when turned on */}
              {isLight && (
                <>
                  <rect x="1" y="2" width="1" height="1" fill="#facc15" />
                  <rect x="14" y="2" width="1" height="1" fill="#facc15" />
                  <rect x="0" y="6" width="1" height="1" fill="#f59e0b" />
                  <rect x="15" y="6" width="1" height="1" fill="#f59e0b" />
                  <rect x="1" y="10" width="1" height="1" fill="#facc15" />
                  <rect x="14" y="10" width="1" height="1" fill="#facc15" />
                </>
              )}

              {/* Socket Connector (y=2 to 3) */}
              <rect x="6" y="2" width="4" height="2" fill="#71717a" />

              {/* Bulb Glass Outer Rows */}
              <rect
                x="5"
                y="4"
                width="6"
                height="1"
                fill={isLight ? "#fef08a" : "#3f3f46"}
              />
              <rect
                x="4"
                y="5"
                width="8"
                height="4"
                fill={isLight ? "#fef9c3" : "#27272a"}
              />
              <rect
                x="5"
                y="9"
                width="6"
                height="1"
                fill={isLight ? "#fde047" : "#3f3f46"}
              />
              <rect
                x="6"
                y="10"
                width="4"
                height="1"
                fill={isLight ? "#eab308" : "#27272a"}
              />

              {/* Pixel Filament Core (y=6-7) */}
              {isLight ? (
                <>
                  <rect x="7" y="6" width="2" height="1" fill="#f59e0b" />
                  <rect x="7" y="7" width="2" height="1" fill="#dc2626" />
                </>
              ) : (
                <rect x="7" y="6" width="2" height="2" fill="#52525b" />
              )}

              {/* Glass Pixel Highlight */}
              <rect
                x="5"
                y="5"
                width="1"
                height="2"
                fill={isLight ? "#ffffff" : "#52525b"}
                opacity="0.8"
              />
            </svg>
          </div>

          {/* Hanging Pull-Chain */}
          <motion.div
            animate={
              isPulling
                ? { y: [0, 14, 0], rotate: [0, -5, 3, 0] }
                : { y: 0, rotate: 0 }
            }
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex flex-col items-center cursor-pointer"
          >
            {/* Beaded chain */}
            <div className="flex flex-col items-center gap-[2px] py-0.5">
              {[0, 1, 2, 3].map((b) => (
                <div
                  key={b}
                  className="w-1.5 h-1.5 bg-gradient-to-r from-zinc-500 via-zinc-300 to-zinc-600 rounded-none shadow-2xs"
                  style={{ imageRendering: "pixelated" }}
                />
              ))}
            </div>

            {/* Teardrop pixel pull handle */}
            <div
              className={`w-2.5 h-3.5 transition-all duration-300 shadow-sm ${
                isLight
                  ? "bg-gradient-to-b from-amber-300 to-amber-500 scale-105"
                  : "bg-gradient-to-b from-neutral-500 to-neutral-700 group-hover:from-cyan-400 group-hover:to-cyan-600"
              }`}
            />
          </motion.div>
        </motion.div>

        {/* Minimalist Micro Mode Indicator (Floating directly on background, no box) */}
        <button
          onClick={toggleTheme}
          className="mt-1.5 text-[9px] font-mono tracking-wider px-2 py-0.5 rounded-full border border-white/[0.1] bg-[#0d0f16]/80 text-[#8b92a5] hover:text-white hover:border-cyan-400/50 transition-all cursor-pointer flex items-center gap-1 shadow-xs"
          title="Toggle light / dark mode"
        >
          <span className={isLight ? "text-amber-500 font-bold" : "text-cyan-400"}>
            {isLight ? "☀" : "🌙"}
          </span>
          <span className="uppercase">{isLight ? "dark" : "light"}</span>
        </button>
      </div>
    </>
  );
}
