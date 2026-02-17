"use client";

import { useRef, useEffect, ReactNode } from "react";
import { magneticButton } from "@/lib/animations";

interface AnimatedButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary" | "glass";
  size?: "sm" | "md" | "lg";
}

export default function AnimatedButton({
  children,
  href,
  onClick,
  className = "",
  variant = "primary",
  size = "md",
}: AnimatedButtonProps) {
  const btnRef = useRef<HTMLAnchorElement & HTMLButtonElement>(null);

  useEffect(() => {
    if (!btnRef.current) return;
    const cleanup = magneticButton(btnRef.current);
    return cleanup;
  }, []);

  const baseStyles =
    "magnetic-btn ripple-container gradient-border inline-flex items-center justify-center font-semibold transition-all duration-300 cursor-pointer select-none";

  const variants = {
    primary:
      "bg-accent text-white hover:bg-accent-light rounded-xl shadow-lg hover:shadow-xl hover:shadow-accent/20",
    secondary:
      "bg-white/10 text-white border border-white/15 hover:bg-white/15 rounded-xl backdrop-blur-sm",
    glass:
      "glass text-primary hover:bg-white/10 rounded-xl",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm gap-1.5",
    md: "px-6 py-3 text-base gap-2",
    lg: "px-8 py-4 text-lg gap-2.5",
  };

  const combinedStyles = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <a
        ref={btnRef}
        href={href}
        className={combinedStyles}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button ref={btnRef} onClick={onClick} className={combinedStyles}>
      {children}
    </button>
  );
}
