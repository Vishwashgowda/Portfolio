"use client";
import React from "react";
import { ArrowLeft, Download } from "lucide-react";

export default function ResumePage() {
  const pdfUrl = "/resume_vishwas.pdf";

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
    <div className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-[#04070d] text-[#eef5ff]">
      {/* Top Bar Navigation */}
      <header className="z-20 flex h-16 shrink-0 items-center justify-between border-b border-white/10 bg-[#04070d]/95 px-4 backdrop-blur-md sm:px-8">
        <div className="flex items-center gap-3">
          <button
            onClick={handleReturn}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9db0cc] transition-colors hover:border-white/30 hover:text-white"
            title="Close this tab and return to the portfolio tab"
          >
            <ArrowLeft size={13} />
            <span>Return to Portfolio</span>
          </button>
          <span className="hidden font-mono text-[10px] text-[#47638b] sm:inline">/</span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-[#9db0cc] sm:inline">
            resume_vishwas.pdf
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={pdfUrl}
            download="Vishwas_H_Gowda_Resume.pdf"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-[#1a6ae6] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white transition-all hover:bg-[#2f8bff]"
          >
            <Download size={13} />
            <span>Download PDF</span>
          </a>

        </div>
      </header>

      {/* Embedded Full-Viewport PDF Viewer */}
      <main className="relative h-[calc(100vh-4rem)] w-full flex-1 bg-[#071427]">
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
