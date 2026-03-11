import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
}

export function GlassCard({ children, className = "", glow = false }: GlassCardProps) {
  return (
    <div
      className={`bg-[#121212]/80 backdrop-blur-xl rounded-2xl border border-[#FF2E88]/20 p-6 ${className}`}
      style={
        glow
          ? {
              boxShadow: "0 0 30px rgba(255, 46, 136, 0.3), 0 0 60px rgba(255, 127, 191, 0.1)",
            }
          : {}
      }
    >
      {children}
    </div>
  );
}
