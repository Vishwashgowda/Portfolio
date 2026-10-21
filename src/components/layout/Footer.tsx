"use client";
import { useState, useEffect } from "react";
import { Mail } from "lucide-react";
import { personal } from "@/data/personal";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/SocialIcons";

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-[#2a2a3a] py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-[#4a4a5a] text-sm">
          &copy; {year ?? "2025"} {personal.name}. Built with Next.js &amp; Tailwind.
        </p>
        <div className="flex items-center gap-5">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#4a4a5a] hover:text-[#f0eff6] transition-colors"
            aria-label="GitHub"
          >
            <GitHubIcon size={18} />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#4a4a5a] hover:text-[#f0eff6] transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedInIcon size={18} />
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="text-[#4a4a5a] hover:text-[#f0eff6] transition-colors"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
