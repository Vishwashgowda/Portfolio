"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { applyTheme, isLightTheme, readPreferredTheme } from "@/lib/theme";

export default function LampThemeSwitch() {
  const [isLight, setIsLight] = useState(true);
  const [isPulling, setIsPulling] = useState(false);
  const [flash, setFlash] = useState(false);
  const [clickPos, setClickPos] = useState({ x: 0, y: 0 });

  // Sync with current theme on mount
  useEffect(() => {
    const isLightMode = readPreferredTheme();

    setIsLight(isLightMode);
    applyTheme(isLightMode, false);

    const handleThemeChange = () => {
      setIsLight(isLightTheme());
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

    applyTheme(nextState);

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
              isLight ? "bg-[#f7f6ef]/95" : "bg-[#0a0d07]"
            }`}
          />
        )}
      </AnimatePresence>

      {/* Hanging Lamp Fixture — part of the right-hand visual rail */}
      <div className="fixed right-5 top-[86px] z-40 hidden select-none flex-col items-center lg:flex xl:right-[72px]">
        {/* Delicate suspension wire from the header */}
        <div className="h-9 w-px bg-gradient-to-b from-transparent via-[#a9b0a0] to-[#a9b0a0]" />

        {/* Pixel socket cap */}
        <div className="h-2 w-3.5 bg-gradient-to-r from-[#8d9484] via-[#e6e4d8] to-[#8d9484]" />

        {/* The Pixel Lightbulb */}
        <motion.div
          onClick={toggleTheme}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.94 }}
          className="group relative flex cursor-pointer flex-col items-center rounded focus:outline-none focus-visible:ring-1 focus-visible:ring-brand"
          title={isLight ? "Switch to Dark mode" : "Switch to Light mode"}
          role="button"
          tabIndex={0}
          aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              toggleTheme(event as unknown as React.MouseEvent);
            }
          }}
        >
          {/* Pixel Bulb Graphic (16x16 with crisp edges) */}
          <div className="relative w-8 h-8 flex items-center justify-center">
            {/* Ambient Warm Golden Glow when turned on */}
            {isLight && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1.2 }}
                className="absolute inset-0 rounded-full bg-gradient-to-b from-[#9ccf9e]/45 via-[#4a7a4b]/25 to-transparent blur-md pointer-events-none"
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
                  <rect x="1" y="2" width="1" height="1" fill="#cfe0c0" />
                  <rect x="14" y="2" width="1" height="1" fill="#cfe0c0" />
                  <rect x="0" y="6" width="1" height="1" fill="#a9c79c" />
                  <rect x="15" y="6" width="1" height="1" fill="#a9c79c" />
                  <rect x="1" y="10" width="1" height="1" fill="#cfe0c0" />
                  <rect x="14" y="10" width="1" height="1" fill="#cfe0c0" />
                </>
              )}

              {/* Socket Connector (y=2 to 3) */}
              <rect x="6" y="2" width="4" height="2" fill="#a9b0a0" />

              {/* Bulb Glass Outer Rows */}
              <rect
                x="5"
                y="4"
                width="6"
                height="1"
                fill={isLight ? "#f7f8ee" : "#31486a"}
              />
              <rect
                x="4"
                y="5"
                width="8"
                height="4"
                fill={isLight ? "#eef3e2" : "#22344f"}
              />
              <rect
                x="5"
                y="9"
                width="6"
                height="1"
                fill={isLight ? "#cfdcbf" : "#31486a"}
              />
              <rect
                x="6"
                y="10"
                width="4"
                height="1"
                fill={isLight ? "#a9c79c" : "#22344f"}
              />

              {/* Pixel Filament Core (y=6-7) */}
              {isLight ? (
                <>
                  <rect x="7" y="6" width="2" height="1" fill="#a9c79c" />
                  <rect x="7" y="7" width="2" height="1" fill="#4a7a4b" />
                </>
              ) : (
                <rect x="7" y="6" width="2" height="2" fill="#47638b" />
              )}

              {/* Glass Pixel Highlight */}
              <rect
                x="5"
                y="5"
                width="1"
                height="2"
                fill={isLight ? "#ffffff" : "#47638b"}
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
                  className="h-1.5 w-1.5 rounded-none bg-gradient-to-r from-[#8d9484] via-[#dcdccf] to-[#8d9484]"
                  style={{ imageRendering: "pixelated" }}
                />
              ))}
            </div>

            {/* Teardrop pixel pull handle */}
            <div
              className={`w-2.5 h-3.5 transition-all duration-300 shadow-sm ${
                isLight
                  ? "scale-105 bg-gradient-to-b from-[#cfe0c0] to-[#4a7a4b]"
                  : "bg-gradient-to-b from-[#8d9484] to-[#4a5343] group-hover:from-[#9ccf9e] group-hover:to-[#4a7a4b]"
              }`}
            />
          </motion.div>
        </motion.div>


      </div>
    </>
  );
}
