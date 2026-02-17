"use client";

import { ReactNode, useRef, useState, useEffect as useEff } from "react";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  Variants,
} from "motion/react";

/* ═══════════════════════════════════════════
   1. BLUR-FADE — fade in with a blur-to-sharp
   ═══════════════════════════════════════════ */
interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  inView?: boolean;
  blur?: string;
}

export function BlurFade({
  children,
  className,
  delay = 0,
  duration = 0.6,
  yOffset = 24,
  inView = true,
  blur = "12px",
}: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const shouldAnimate = inView ? isInView : true;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: yOffset, filter: `blur(${blur})` }}
      animate={
        shouldAnimate
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y: yOffset, filter: `blur(${blur})` }
      }
      transition={{
        delay,
        duration,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
    >
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════
   2. STAGGER CONTAINER — orchestrates children
   ═══════════════════════════════════════════ */
interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}

export function StaggerContainer({
  children,
  className,
  stagger = 0.1,
  delay = 0,
}: StaggerContainerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════
   3. STAGGER ITEM — child of StaggerContainer
   ═══════════════════════════════════════════ */
interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
  distance?: number;
  rotate?: number;
  scale?: number;
}

export function StaggerItem({
  children,
  className,
  direction = "up",
  distance = 40,
  rotate = 0,
  scale = 0.95,
}: StaggerItemProps) {
  const directionMap = {
    up: { y: distance, x: 0 },
    down: { y: -distance, x: 0 },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
  };

  const { x, y } = directionMap[direction];

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      x,
      y,
      rotate,
      scale,
      filter: "blur(8px)",
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      rotate: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.7,
        ease: [0.21, 0.47, 0.32, 0.98],
      },
    },
  };

  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════
   4. SLIDE-IN — slide from any direction
   ═══════════════════════════════════════════ */
interface SlideInProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
  duration?: number;
  distance?: number;
}

export function SlideIn({
  children,
  className,
  direction = "up",
  delay = 0,
  duration = 0.7,
  distance = 60,
}: SlideInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const directionMap = {
    up: { y: distance, x: 0 },
    down: { y: -distance, x: 0 },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{
        opacity: 0,
        ...directionMap[direction],
        filter: "blur(6px)",
      }}
      animate={
        isInView
          ? { opacity: 1, x: 0, y: 0, filter: "blur(0px)" }
          : undefined
      }
      transition={{
        delay,
        duration,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
    >
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════
   5. SCALE-IN — scale + fade + optional rotate
   ═══════════════════════════════════════════ */
interface ScaleInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  initialScale?: number;
  rotate?: number;
}

export function ScaleIn({
  children,
  className,
  delay = 0,
  duration = 0.6,
  initialScale = 0.85,
  rotate = 0,
}: ScaleInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{
        opacity: 0,
        scale: initialScale,
        rotate,
        filter: "blur(10px)",
      }}
      animate={
        isInView
          ? { opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }
          : undefined
      }
      transition={{
        delay,
        duration,
        ease: [0.34, 1.56, 0.64, 1], // spring-like
      }}
    >
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════
   6. TEXT REVEAL — word-by-word or char-by-char
   ═══════════════════════════════════════════ */
interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  mode?: "word" | "char";
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

export function TextReveal({
  text,
  className,
  delay = 0,
  stagger = 0.04,
  mode = "word",
  as: Tag = "p",
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const items = mode === "word" ? text.split(" ") : text.split("");

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 20,
      filter: "blur(8px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.4,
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
    >
      <Tag className={className}>
        {items.map((item, i) => (
          <motion.span
            key={i}
            variants={itemVariants}
            className="inline-block"
          >
            {item}
            {mode === "word" && i < items.length - 1 ? "\u00A0" : ""}
          </motion.span>
        ))}
      </Tag>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════
   7. PARALLAX — scroll-driven parallax offset
   ═══════════════════════════════════════════ */
interface ParallaxProps {
  children: ReactNode;
  className?: string;
  speed?: number;
  direction?: "up" | "down";
}

export function Parallax({
  children,
  className,
  speed = 0.3,
  direction = "up",
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const multiplier = direction === "up" ? -1 : 1;
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [multiplier * speed * 100, multiplier * speed * -100]
  );

  return (
    <motion.div ref={ref} className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════
   8. GLOW PULSE — pulsing glow on scroll enter
   ═══════════════════════════════════════════ */
interface GlowPulseProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  color?: string;
}

export function GlowPulse({
  children,
  className,
  delay = 0,
  color = "rgba(99, 102, 241, 0.4)",
}: GlowPulseProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{
        opacity: 0,
        scale: 0.9,
        boxShadow: `0 0 0px ${color}`,
      }}
      animate={
        isInView
          ? {
              opacity: 1,
              scale: 1,
              boxShadow: [
                `0 0 0px ${color}`,
                `0 0 40px ${color}`,
                `0 0 20px ${color}`,
              ],
            }
          : undefined
      }
      transition={{
        delay,
        duration: 0.8,
        ease: [0.21, 0.47, 0.32, 0.98],
        boxShadow: {
          duration: 1.5,
          ease: "easeOut",
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════
   9. COUNTER NUMBER — animated number count up
   ═══════════════════════════════════════════ */
interface CountUpProps {
  target: number;
  className?: string;
  duration?: number;
  suffix?: string;
  prefix?: string;
}

export function CountUp({
  target,
  className,
  duration = 2,
  suffix = "",
  prefix = "",
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEff(() => {
    if (!isInView) return;
    let startTime: number | null = null;
    const animate = (now: number) => {
      if (!startTime) startTime = now;
      const elapsed = (now - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, target, duration]);

  return (
    <motion.span
      ref={ref}
      className={className}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : undefined}
    >
      {prefix}{display}{suffix}
    </motion.span>
  );
}
