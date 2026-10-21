"use client";
import React, { useEffect, useState } from "react";

export default function LeftMarginVisualizer() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress(window.scrollY / totalHeight);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const totalBars = 12;

  return (
    <div className="fixed left-4 lg:left-8 top-1/3 -translate-y-1/2 hidden md:flex flex-col gap-1.5 z-30 select-none pointer-events-none">
      {Array.from({ length: totalBars }).map((_, i) => {
        const threshold = i / totalBars;
        const isActive = scrollProgress >= threshold;
        // Vary lengths like an audio wave
        const widths = [16, 28, 22, 34, 18, 30, 24, 38, 20, 26, 32, 14];
        const width = widths[i % widths.length];

        return (
          <div
            key={i}
            className="h-[2px] rounded-full transition-all duration-300"
            style={{
              width: `${width}px`,
              backgroundColor: isActive ? "#a89af9" : "#1e1e30",
              opacity: isActive ? 0.9 : 0.35,
            }}
          />
        );
      })}
    </div>
  );
}
