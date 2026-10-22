"use client";
import React from "react";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";

export default function ResumePage() {
  const pdfUrl = "/resume%20vishwas.pdf";

  const handleReturn = (e: React.MouseEvent) => {
    e.preventDefault();
    // Closes this tab and returns focus directly to the original portfolio tab
    window.close();

    // Fallback if the tab was opened via direct URL and browser blocks window.close()
    setTimeout(() => {
      if (!window.closed) {
        if (window.history.length > 1) {
          window.history.back();
        } else {
          window.location.href = "/";
        }
      }
    }, 150);
  };

  return (
    <div className="fixed inset-0 flex flex-col bg-[#07080c] text-white overflow-hidden z-50">
      {/* Top Bar Navigation */}
      <header className="h-14 shrink-0 border-b border-white/[0.08] bg-[#0d0f16]/95 backdrop-blur-md px-4 sm:px-8 flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <button
            onClick={handleReturn}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#8b92a5] hover:text-cyan-300 transition-colors px-2.5 py-1.5 rounded-lg border border-white/[0.06] hover:border-cyan-400/40 bg-[#07080c] cursor-pointer"
            title="Close this tab and return to the portfolio tab"
          >
            <ArrowLeft size={13} />
            <span>Return to Portfolio</span>
          </button>
          <span className="hidden sm:inline text-xs font-mono text-[#4e5569]">/</span>
          <span className="hidden sm:inline text-xs font-mono text-[#8b92a5]">
            resume_vishwas.pdf
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={pdfUrl}
            download="Vishwas_H_Gowda_Resume.pdf"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-white bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 px-3.5 py-1.5 rounded-lg transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] font-semibold cursor-pointer"
          >
            <Download size={13} />
            <span>Download PDF</span>
          </a>

          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#8b92a5] hover:text-white px-2.5 py-1.5 rounded-lg border border-white/[0.06] hover:border-white/20 transition-all"
            title="Open raw PDF file"
          >
            <ExternalLink size={13} />
          </a>
        </div>
      </header>

      {/* Embedded Full-Viewport PDF Viewer */}
      <main className="flex-1 w-full h-[calc(100vh-3.5rem)] relative bg-[#1e2029]">
        <object
          data={`${pdfUrl}#view=FitH`}
          type="application/pdf"
          className="w-full h-full block"
          style={{ width: "100%", height: "100%" }}
        >
          <iframe
            src={`${pdfUrl}#view=FitH`}
            title="Vishwas H Gowda Resume"
            className="w-full h-full border-0 block"
            style={{ width: "100%", height: "100%" }}
          />
        </object>
      </main>
    </div>
  );
}
