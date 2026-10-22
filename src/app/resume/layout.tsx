import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume — Vishwas H Gowda",
  description: "Curriculum Vitae of Vishwas H Gowda — AI/ML Engineer and CSE Student at PES University",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    shortcut: "/favicon.ico",
  },
};

export default function ResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
