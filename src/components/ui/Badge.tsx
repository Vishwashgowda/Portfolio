interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent";
}

export default function Badge({ children, variant = "default" }: BadgeProps) {
  return (
    <span
      className={`inline-block text-xs font-mono px-2.5 py-0.5 rounded-full border ${
        variant === "accent"
          ? "border-[#7c6af7]/50 bg-[#7c6af7]/10 text-[#a89af9]"
          : "border-[#2a2a3a] bg-[#1a1a24] text-[#8b8aa0]"
      }`}
    >
      {children}
    </span>
  );
}
