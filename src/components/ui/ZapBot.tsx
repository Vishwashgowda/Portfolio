"use client";
import { useEffect, useRef, useState, useCallback } from "react";

interface Bolt {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  trail: { x: number; y: number }[];
}

let boltId = 0;

export default function ZapBot() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boltsRef = useRef<Bolt[]>([]);
  const rafRef = useRef<number>(0);
  const [zapCount, setZapCount] = useState(0);
  const [label, setLabel] = useState("zap it");

  const fireBolts = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const W = canvas.width;
    const H = canvas.height;

    // Fire 4-6 bolts from bottom-right corner where bot sits
    const originX = W - 80;
    const originY = H - 80;
    const count = 4 + Math.floor(Math.random() * 3);

    for (let i = 0; i < count; i++) {
      const angle = -Math.PI + (Math.random() * Math.PI * 1.4);
      const speed = 5 + Math.random() * 8;
      boltsRef.current.push({
        id: boltId++,
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 90 + Math.random() * 60,
        trail: [],
      });
    }

    setZapCount((c) => c + 1);
    setLabel("⚡ ZAP!");
    setTimeout(() => setLabel("zap it"), 700);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const W = canvas.width;
      const H = canvas.height;

      boltsRef.current = boltsRef.current.filter((b) => b.life < b.maxLife);

      boltsRef.current.forEach((bolt) => {
        bolt.trail.push({ x: bolt.x, y: bolt.y });
        if (bolt.trail.length > 18) bolt.trail.shift();

        bolt.x += bolt.vx;
        bolt.y += bolt.vy;

        // Bounce off walls
        if (bolt.x < 0 || bolt.x > W) { bolt.vx *= -1; bolt.x = Math.max(0, Math.min(W, bolt.x)); }
        if (bolt.y < 0 || bolt.y > H) { bolt.vy *= -1; bolt.y = Math.max(0, Math.min(H, bolt.y)); }

        bolt.life++;
        const alpha = 1 - bolt.life / bolt.maxLife;

        // Draw trail
        for (let i = 1; i < bolt.trail.length; i++) {
          const t = i / bolt.trail.length;
          const trailAlpha = alpha * t * 0.6;
          ctx.beginPath();
          ctx.moveTo(bolt.trail[i - 1].x, bolt.trail[i - 1].y);
          ctx.lineTo(bolt.trail[i].x, bolt.trail[i].y);
          ctx.strokeStyle = `rgba(168,154,249,${trailAlpha})`;
          ctx.lineWidth = t * 2.5;
          ctx.lineCap = "round";
          ctx.stroke();
        }

        // Draw bolt head glow
        const gradient = ctx.createRadialGradient(bolt.x, bolt.y, 0, bolt.x, bolt.y, 10);
        gradient.addColorStop(0, `rgba(200,190,255,${alpha * 0.9})`);
        gradient.addColorStop(0.4, `rgba(124,106,247,${alpha * 0.5})`);
        gradient.addColorStop(1, `rgba(124,106,247,0)`);
        ctx.beginPath();
        ctx.arc(bolt.x, bolt.y, 10, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(bolt.x, bolt.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(220,215,255,${alpha})`;
        ctx.fill();
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      {/* Full-screen canvas for bolt effects */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-40"
        aria-hidden="true"
      />

      {/* The ZapBot character */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-2 select-none">
        <button
          onClick={fireBolts}
          aria-label="Fire neural zap"
          className="group relative flex flex-col items-center gap-1.5"
        >
          {/* Bot body */}
          <div className="float-anim">
            <svg
              width="52" height="64" viewBox="0 0 52 64"
              className="drop-shadow-[0_0_12px_rgba(124,106,247,0.6)] group-hover:drop-shadow-[0_0_20px_rgba(168,154,249,0.8)] transition-all duration-300"
            >
              {/* Antenna */}
              <line x1="26" y1="0" x2="26" y2="10" stroke="#7c6af7" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="26" cy="3" r="3" fill="#a89af9" className="group-hover:fill-[#c4b8ff]"/>
              {/* Head */}
              <rect x="10" y="10" width="32" height="22" rx="5" fill="#13131f" stroke="#7c6af7" strokeWidth="1.5"/>
              {/* Eyes */}
              <circle cx="20" cy="21" r="4" fill="#7c6af7" />
              <circle cx="32" cy="21" r="4" fill="#7c6af7" />
              <circle cx="21" cy="20" r="1.5" fill="#c4b8ff" />
              <circle cx="33" cy="20" r="1.5" fill="#c4b8ff" />
              {/* Mouth */}
              <rect x="18" y="28" width="16" height="2" rx="1" fill="#3a3a52"/>
              {/* Body */}
              <rect x="8" y="34" width="36" height="22" rx="4" fill="#0e0e1a" stroke="#7c6af7" strokeWidth="1.5"/>
              {/* Chest light */}
              <rect x="20" y="40" width="12" height="8" rx="2" fill="#7c6af7" opacity="0.3"/>
              <circle cx="26" cy="44" r="3" fill="#7c6af7" opacity="0.8"/>
              {/* Arms */}
              <rect x="0" y="36" width="8" height="14" rx="3" fill="#0e0e1a" stroke="#7c6af7" strokeWidth="1.5"/>
              <rect x="44" y="36" width="8" height="14" rx="3" fill="#0e0e1a" stroke="#7c6af7" strokeWidth="1.5"/>
              {/* Legs */}
              <rect x="13" y="56" width="10" height="8" rx="3" fill="#0e0e1a" stroke="#7c6af7" strokeWidth="1.5"/>
              <rect x="29" y="56" width="10" height="8" rx="3" fill="#0e0e1a" stroke="#7c6af7" strokeWidth="1.5"/>
            </svg>
          </div>

          {/* Label */}
          <span className="text-[10px] font-mono text-[#7c6af7] group-hover:text-[#a89af9] transition-colors tracking-widest uppercase zap-pulse px-2 py-0.5 rounded-full border border-[#7c6af7]/30 bg-[#7c6af7]/5">
            {label}
          </span>

          {/* Zap count badge */}
          {zapCount > 0 && (
            <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] rounded-full bg-[#7c6af7] text-white text-[9px] font-mono flex items-center justify-center px-1">
              {zapCount}
            </span>
          )}
        </button>
      </div>
    </>
  );
}
