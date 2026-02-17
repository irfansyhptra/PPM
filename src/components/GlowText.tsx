"use client";

import { useRef } from "react";
import { motion, useInView, Variants } from "motion/react";

interface GlowTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  stagger?: number;
  /** Glow color for the text shadow */
  glowColor?: string;
  /** Secondary glow color */
  glowColorSecondary?: string;
}

export default function GlowText({
  text,
  className = "",
  as: Tag = "h2",
  delay = 0.1,
  stagger = 0.08,
  glowColor = "rgba(74, 144, 217, 0.8)",
  glowColorSecondary = "rgba(167, 139, 250, 0.6)",
}: GlowTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const words = text.split(" ");

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const wordVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.9,
      filter: "blur(12px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.6,
        ease: [0.21, 0.47, 0.32, 0.98],
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="relative"
    >
      <Tag
        className={`${className} relative`}
        style={
          {
            "--glow-primary": glowColor,
            "--glow-secondary": glowColorSecondary,
          } as React.CSSProperties
        }
      >
        {words.map((word, i) => (
          <motion.span
            key={i}
            variants={wordVariants}
            className="glow-text-word inline-block"
            style={{ animationDelay: `${i * 0.3}s` }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        ))}

        {/* Shimmer overlay — sweeps across on scroll-in */}
        <motion.span
          className="absolute inset-0 pointer-events-none overflow-hidden rounded"
          aria-hidden
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: [0, 1, 0] } : undefined}
          transition={{ delay: delay + words.length * stagger + 0.2, duration: 1.2 }}
        >
          <motion.span
            className="block absolute inset-y-0 w-1/3"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
            }}
            initial={{ left: "-33%" }}
            animate={isInView ? { left: "133%" } : undefined}
            transition={{
              delay: delay + words.length * stagger + 0.3,
              duration: 1,
              ease: "easeInOut",
            }}
          />
        </motion.span>
      </Tag>
    </motion.div>
  );
}
