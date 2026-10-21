"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface WebStrand {
  id: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  timestamp: number;
}

export default function WebShooter() {
  const [webs, setWebs] = useState<WebStrand[]>([]);
  const [active, setActive] = useState(false);
  const [shootCount, setShootCount] = useState(0);
  const mascotRef = useRef<HTMLDivElement>(null);

  const playThwip = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(900, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.12);
      
      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.13);
    } catch {
      // Audio might be blocked before first user interaction
    }
  };

  const shootAt = (targetX: number, targetY: number) => {
    if (!mascotRef.current) return;
    const rect = mascotRef.current.getBoundingClientRect();
    const startX = rect.left + rect.width / 2;
    const startY = rect.top + rect.height / 2;

    playThwip();

    const newWeb: WebStrand = {
      id: Date.now() + Math.random(),
      startX,
      startY,
      endX: targetX,
      endY: targetY,
      timestamp: Date.now(),
    };

    setWebs((prev) => [...prev.slice(-12), newWeb]);
    setShootCount((c) => c + 1);
  };

  // Click anywhere on page when active shoots web
  useEffect(() => {
    if (!active) return;
    const handleClick = (e: MouseEvent) => {
      // Don't shoot if clicking directly on the toggle button
      if ((e.target as HTMLElement)?.closest(".web-shooter-btn")) return;
      shootAt(e.clientX, e.clientY);
    };

    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, [active]);

  // Clean old webs after 8 seconds
  useEffect(() => {
    if (webs.length === 0) return;
    const interval = setInterval(() => {
      const now = Date.now();
      setWebs((prev) => prev.filter((w) => now - w.timestamp < 10000));
    }, 2000);
    return () => clearInterval(interval);
  }, [webs]);

  const handleShootButtonClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Shoot towards the middle of the viewport
    const targetX = window.innerWidth / 2 + (Math.random() * 200 - 100);
    const targetY = window.innerHeight / 2 + (Math.random() * 200 - 100);
    shootAt(targetX, targetY);
    setActive(true);
  };

  return (
    <>
      {/* Canvas SVG overlay for web strands */}
      <svg className="fixed inset-0 w-full h-full pointer-events-none z-50">
        <defs>
          <radialGradient id="webCenterGlow">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#c4b8ff" stopOpacity="0" />
          </radialGradient>
        </defs>
        {webs.map((w) => {
          const midX = (w.startX + w.endX) / 2;
          const midY = (w.startY + w.endY) / 2 + 15;
          return (
            <g key={w.id} className="transition-opacity duration-1000">
              {/* Main anchor strand */}
              <path
                d={`M ${w.startX} ${w.startY} Q ${midX} ${midY} ${w.endX} ${w.endY}`}
                stroke="rgba(255, 255, 255, 0.75)"
                strokeWidth="1.6"
                strokeDasharray="4 2"
                fill="none"
              />
              {/* Radiating spiderweb spokes at target */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, idx) => {
                const rad = (angle * Math.PI) / 180;
                const r = 24;
                const spokeX = w.endX + Math.cos(rad) * r;
                const spokeY = w.endY + Math.sin(rad) * r;
                return (
                  <line
                    key={idx}
                    x1={w.endX}
                    y1={w.endY}
                    x2={spokeX}
                    y2={spokeY}
                    stroke="rgba(255, 255, 255, 0.5)"
                    strokeWidth="1"
                  />
                );
              })}
              {/* Concentric spiral web loop */}
              <circle
                cx={w.endX}
                cy={w.endY}
                r="12"
                stroke="rgba(255, 255, 255, 0.45)"
                strokeWidth="1"
                fill="none"
              />
              <circle
                cx={w.endX}
                cy={w.endY}
                r="22"
                stroke="rgba(255, 255, 255, 0.3)"
                strokeWidth="0.8"
                fill="none"
              />
              {/* Center dot */}
              <circle cx={w.endX} cy={w.endY} r="3" fill="#ffffff" />
            </g>
          );
        })}
      </svg>

      {/* Mascot Container — Right margin on desktop, sticky on mobile */}
      <div
        ref={mascotRef}
        className="fixed top-20 right-4 lg:right-12 z-40 flex flex-col items-center gap-2 select-none group"
      >
        {/* Pixel Art Spidey Mascot */}
        <motion.div
          whileHover={{ scale: 1.1, rotate: [-2, 2, 0] }}
          whileTap={{ scale: 0.95 }}
          onClick={handleShootButtonClick}
          className="cursor-pointer relative"
          title="Click to shoot web!"
        >
          {/* Pixel grid SVG character */}
          <div className="w-14 h-16 relative flex items-center justify-center filter drop-shadow-[0_4px_12px_rgba(239,68,68,0.35)]">
            <svg
              viewBox="0 0 16 18"
              className="w-full h-full"
              style={{ imageRendering: "pixelated" }}
            >
              {/* Head / Red Mask */}
              <rect x="5" y="1" width="6" height="6" fill="#ef4444" />
              <rect x="4" y="2" width="8" height="4" fill="#ef4444" />
              {/* Eyes */}
              <rect x="5" y="3" width="2" height="2" fill="#ffffff" />
              <rect x="9" y="3" width="2" height="2" fill="#ffffff" />
              <rect x="6" y="3" width="1" height="1" fill="#1e1e2e" />
              <rect x="9" y="3" width="1" height="1" fill="#1e1e2e" />
              {/* Web pattern lines on mask */}
              <rect x="7" y="1" width="2" height="6" fill="#b91c1c" />
              <rect x="4" y="4" width="8" height="1" fill="#b91c1c" />
              {/* Torso / Suit */}
              <rect x="5" y="7" width="6" height="5" fill="#ef4444" />
              {/* Blue sides / arms */}
              <rect x="3" y="7" width="2" height="4" fill="#3b82f6" />
              <rect x="11" y="7" width="2" height="4" fill="#3b82f6" />
              <rect x="3" y="11" width="2" height="2" fill="#ef4444" />
              <rect x="11" y="11" width="2" height="2" fill="#ef4444" />
              {/* Spider emblem */}
              <rect x="7" y="8" width="2" height="2" fill="#000000" />
              <rect x="6" y="9" width="4" height="1" fill="#000000" />
              {/* Belt */}
              <rect x="5" y="12" width="6" height="1" fill="#ef4444" />
              {/* Legs / Blue pants */}
              <rect x="5" y="13" width="2" height="3" fill="#1d4ed8" />
              <rect x="9" y="13" width="2" height="3" fill="#1d4ed8" />
              {/* Boots / Red */}
              <rect x="4" y="16" width="3" height="2" fill="#dc2626" />
              <rect x="9" y="16" width="3" height="2" fill="#dc2626" />
            </svg>
          </div>

          {/* Floating web badge if active */}
          {active && (
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500" />
            </span>
          )}
        </motion.div>

        {/* Shoot Web Button */}
        <button
          onClick={handleShootButtonClick}
          className="web-shooter-btn text-[11px] font-mono tracking-tight text-[#8b8aa0] hover:text-white transition-colors flex items-center gap-1 px-2 py-0.5 rounded border border-[#2a2a3e] bg-[#111118]/80 backdrop-blur cursor-pointer hover:border-[#ef4444]/60"
        >
          <span className="text-red-400">🕸</span>
          <span>Shoot web</span>
        </button>

        {/* Clear webs button if any active */}
        <AnimatePresence>
          {webs.length > 0 && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={(e) => {
                e.stopPropagation();
                setWebs([]);
              }}
              className="text-[10px] font-mono text-[#7a798e] hover:text-[#e8e7f0] transition-colors underline cursor-pointer"
            >
              clear webs ({webs.length})
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
