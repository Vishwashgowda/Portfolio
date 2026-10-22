interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent";
}

export default function Badge({ children, variant = "default" }: BadgeProps) {
  return (
    <span
      className={`inline-block text-xs font-mono px-2.5 py-0.5 rounded-full border ${
        variant === "accent"
          ? "border-indigo-500/40 bg-indigo-500/10 text-cyan-400"
          : "border-white/[0.08] bg-[#07080c]/60 text-[#8b92a5]"
      }`}
    >
      {children}
    </span>
  );
}
