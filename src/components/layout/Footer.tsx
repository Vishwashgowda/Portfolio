"use client";
import { useEffect, useState } from "react";
import { personal } from "@/data/personal";

export default function Footer() {
  const [bengaluruTime, setBengaluruTime] = useState("");
  const [year, setYear] = useState("");

  useEffect(() => {
    setYear(String(new Date().getFullYear()));

    const updateTime = () => {
      setBengaluruTime(
        new Date().toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="relative z-10 border-t border-edge">
      <div className="shell py-6">
        <div className="flex flex-col justify-between gap-3 font-mono text-[8px] uppercase tracking-[0.16em] text-subtle sm:flex-row sm:items-center">
          <span>
            © {year} {personal.name}
          </span>
          <span className="inline-flex items-center gap-3">
            Bengaluru, IN
            {bengaluruTime && (
              <>
                <span className="h-3 w-px bg-edge-strong/60" aria-hidden="true" />
                {bengaluruTime} IST
              </>
            )}
          </span>
        </div>
      </div>
    </footer>
  );
}
