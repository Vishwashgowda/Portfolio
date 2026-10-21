"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, FolderGit2, Briefcase, GraduationCap, Code2, Mail, FileText, Sparkles, X } from "lucide-react";
import { projects } from "@/data/projects";
import { personal } from "@/data/personal";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandItem {
  label: string;
  sub?: string;
  icon: React.ElementType;
  action: () => void;
}

interface CommandGroup {
  category: string;
  items: CommandItem[];
}

export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        onClose();
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const items: CommandGroup[] = [
    {
      category: "Navigation",
      items: [
        { label: "Experience", icon: Briefcase, action: () => scrollToSection("experience") },
        { label: "Education", icon: GraduationCap, action: () => scrollToSection("education") },
        { label: "Projects", icon: FolderGit2, action: () => scrollToSection("projects") },
        { label: "Stack & Skills", icon: Code2, action: () => scrollToSection("skills") },
        { label: "Contact", icon: Mail, action: () => scrollToSection("contact") },
      ],
    },
    {
      category: "Projects",
      items: projects.map((p) => ({
        label: p.title,
        sub: p.tagline,
        icon: FolderGit2,
        action: () => {
          if (p.github) window.open(p.github, "_blank");
          else scrollToSection("projects");
        },
      })),
    },
    {
      category: "Actions",
      items: [
        {
          label: "Copy Email",
          sub: personal.email,
          icon: Mail,
          action: () => {
            navigator.clipboard.writeText(personal.email);
            alert("Email copied to clipboard!");
          },
        },
        {
          label: "View Resume",
          sub: "PDF document",
          icon: FileText,
          action: () => window.open(personal.resume, "_blank"),
        },
      ],
    },
  ];

  const scrollToSection = (id: string) => {
    onClose();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const filteredItems = items
    .map((group) => ({
      ...group,
      items: group.items.filter(
        (i) =>
          i.label.toLowerCase().includes(query.toLowerCase()) ||
          (i.sub && i.sub.toLowerCase().includes(query.toLowerCase()))
      ),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.18 }}
            className="w-full max-w-lg rounded-2xl bg-[#111118] border border-[#2a2a3e] shadow-2xl overflow-hidden"
          >
            {/* Input bar */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[#1e1e30]">
              <Search size={16} className="text-[#7a798e]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search..."
                className="w-full bg-transparent text-sm text-[#e8e7f0] placeholder-[#7a798e] focus:outline-none"
              />
              <button
                onClick={onClose}
                className="text-[#7a798e] hover:text-[#e8e7f0] p-1 rounded"
              >
                <X size={15} />
              </button>
            </div>

            {/* Results list */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filteredItems.length === 0 ? (
                <div className="p-6 text-center text-xs font-mono text-[#7a798e]">
                  No matching commands found.
                </div>
              ) : (
                filteredItems.map((group) => (
                  <div key={group.category} className="mb-2">
                    <p className="px-3 py-1.5 text-[10px] font-mono text-[#7a798e] uppercase tracking-wider">
                      {group.category}
                    </p>
                    {group.items.map((item, idx) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={idx}
                          onClick={() => {
                            item.action();
                            onClose();
                          }}
                          className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-[#1a1a28] text-left transition-colors cursor-pointer group"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Icon size={14} className="text-[#7c6af7] shrink-0" />
                            <span className="text-sm text-[#e8e7f0] group-hover:text-[#a89af9]">
                              {item.label}
                            </span>
                          </div>
                          {item.sub && (
                            <span className="text-xs text-[#7a798e] truncate max-w-[160px]">
                              {item.sub}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-4 py-2 border-t border-[#1e1e30] bg-[#0c0c14] text-[11px] font-mono text-[#7a798e]">
              <span>Navigate with cursor</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
