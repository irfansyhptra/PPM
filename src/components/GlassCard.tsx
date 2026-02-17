"use client";

import { useRef, useEffect, ReactNode } from "react";
import { tiltEffect } from "@/lib/animations";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
  glow?: boolean;
  hover?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  tilt = false,
  glow = true,
  hover = true,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!tilt || !cardRef.current) return;
    const cleanup = tiltEffect(cardRef.current);
    return cleanup;
  }, [tilt]);

  return (
    <div
      ref={cardRef}
      className={`
        glass-card
        ${glow ? "glow-hover" : ""}
        ${hover ? "" : "!transform-none hover:!transform-none"}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
