"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "motion/react";
import GradientText from "@/components/GradientText";
import GlowText from "@/components/GlowText";
import { BlurFade, GlowPulse } from "@/components/motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const slides = [
  {
    src: "/ppm-team-1.jpg",
    alt: "Departemen PPM — Kabinet Beyond",
    caption: "Kabinet Beyond",
  },
  {
    src: "/ppm-team-2.jpg",
    alt: "Anggota Departemen PPM",
    caption: "Anggota Departemen",
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0); // -1 = prev, 1 = next
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback(
    (idx: number) => {
      setDirection(idx > current ? 1 : -1);
      setCurrent(idx);
    },
    [current]
  );

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  // Auto-play
  useEffect(() => {
    timerRef.current = setInterval(next, 5000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [next]);

  // Reset timer on manual interaction
  const handleManual = useCallback(
    (fn: () => void) => {
      if (timerRef.current) clearInterval(timerRef.current);
      fn();
      timerRef.current = setInterval(next, 5000);
    },
    [next]
  );

  // GSAP parallax shapes
  useEffect(() => {
    if (!sectionRef.current) return;

    const shapes = sectionRef.current.querySelectorAll(".about-shape");
    shapes.forEach((shape, i) => {
      gsap.to(shape, {
        yPercent: -20 * (i + 1) * 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (
          t.trigger &&
          sectionRef.current &&
          sectionRef.current.contains(t.trigger as Node)
        ) {
          t.kill();
        }
      });
    };
  }, []);

  const slideVariants = {
    enter: (d: number) => ({
      x: d > 0 ? 300 : -300,
      opacity: 0,
      scale: 1.08,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
    },
    exit: (d: number) => ({
      x: d > 0 ? -300 : 300,
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const },
    }),
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-16 sm:py-24 md:py-32 px-3 sm:px-6 overflow-hidden"
    >
      {/* Decorative shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="about-shape floating-shape w-72 h-72 bg-indigo-500/20 -top-10 -right-20" />
        <div className="about-shape floating-shape w-56 h-56 bg-purple-500/15 bottom-10 -left-10" />
      </div>

      {/* Section Header */}
      <div className="max-w-5xl mx-auto text-center mb-8 sm:mb-12">
        <BlurFade delay={0} yOffset={20}>
          <span className="inline-block glass px-4 py-1.5 rounded-full text-sm font-medium text-accent mb-4">
            Tentang Kami
          </span>
        </BlurFade>
        <GlowText
          text="Tentang Departemen"
          as="h2"
          className="section-heading mb-4"
          delay={0.15}
          stagger={0.08}
        />
      </div>

      {/* About Card — Image Slider + Text */}
      <div className="max-w-5xl mx-auto">
        <GlowPulse delay={0.3} color="rgba(99, 102, 241, 0.25)">
          <div className="glass-card glow-hover rounded-2xl border border-white/10 overflow-hidden">
            <div className="flex flex-col lg:flex-row">
              {/* ── Left: Image Slider ── */}
              <BlurFade delay={0.4} duration={0.8} className="lg:w-1/2 w-full">
                <div className="relative aspect-[4/3] sm:aspect-[4/4] lg:aspect-auto lg:h-full min-h-[260px] sm:min-h-[320px] overflow-hidden group">
                  {/* Slides */}
                  <AnimatePresence initial={false} custom={direction} mode="popLayout">
                    <motion.div
                      key={current}
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className="absolute inset-0"
                    >
                      <Image
                        src={slides[current].src}
                        alt={slides[current].alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        priority={current === 0}
                      />
                      {/* Gradient overlays */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10 lg:to-black/30" />
                    </motion.div>
                  </AnimatePresence>

                  {/* Caption */}
                  <div className="absolute bottom-4 left-4 right-4 z-10">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={current}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="inline-flex items-center gap-2 glass px-3 py-1.5 rounded-full text-xs font-medium text-white/90"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                        {slides[current].caption}
                      </motion.span>
                    </AnimatePresence>
                  </div>

                  {/* Nav arrows — visible on hover */}
                  <button
                    onClick={() => handleManual(prev)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full glass border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/15 transition-all opacity-0 group-hover:opacity-100 duration-300"
                    aria-label="Previous"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleManual(next)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full glass border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/15 transition-all opacity-0 group-hover:opacity-100 duration-300"
                    aria-label="Next"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>

                  {/* Dot indicators */}
                  <div className="absolute bottom-4 right-4 z-10 flex gap-1.5">
                    {slides.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleManual(() => goTo(idx))}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          idx === current
                            ? "w-6 bg-accent"
                            : "w-1.5 bg-white/40 hover:bg-white/60"
                        }`}
                        aria-label={`Slide ${idx + 1}`}
                      />
                    ))}
                  </div>

                  {/* Progress bar */}
                  <div className="absolute top-0 left-0 right-0 z-10 h-0.5 bg-white/10">
                    <motion.div
                      className="h-full bg-gradient-to-r from-accent to-purple-400"
                      key={current}
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 5, ease: "linear" }}
                    />
                  </div>
                </div>
              </BlurFade>

              {/* ── Right: Text Content ── */}
              <div className="lg:w-1/2 w-full p-5 sm:p-8 lg:p-10 flex flex-col justify-center">
                <BlurFade delay={0.5} duration={0.8} blur="16px">
                  {/* Decorative accent line */}
                  <div className="flex items-center gap-3 mb-4 sm:mb-6">
                    <div className="h-px flex-1 max-w-12 bg-gradient-to-r from-accent to-transparent" />
                    <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                      PPM HMIF
                    </span>
                    <div className="h-px flex-1 max-w-12 bg-gradient-to-l from-accent to-transparent" />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 font-[family-name:var(--font-heading)]">
                    Penelitian & Pengembangan{" "}
                    <span className="text-accent">Mahasiswa</span>
                  </h3>

                  <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-5">
                    Departemen Penelitian dan Pengembangan Mahasiswa adalah departemen yang
                    berfungsi untuk pengembangan kemampuan dan penalaran mahasiswa Jurusan
                    Informatika.
                  </p>

                  <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-5">
                    Departemen ini juga memiliki Club untuk penunjang pengembangan skill
                    mahasiswa Informatika, yaitu{" "}
                    <GradientText
                      colors={["#5227FF", "#FF9FFC", "#B19EEF", "#5227FF"]}
                      animationSpeed={8}
                      showBorder={false}
                      className="inline-flex font-semibold"
                    >
                      IDSC (Informatics Developer Student Club)
                    </GradientText>
                    . Club ini berfokus pada pelatihan serta sharing mengenai Website, Programming,
                    Data Analyst, Software Development serta lainnya.
                  </p>

                  <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-5 sm:mb-8">
                    Dengan adanya departemen ini diharapkan dapat meningkatkan kualitas mahasiswa
                    Jurusan Informatika, sehingga tercipta lingkungan akademik yang kompeten dan
                    dinamis.
                  </p>

                  {/* Quick stats */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    {[
                      { value: "6+", label: "Program Kerja" },
                      { value: "13", label: "Anggota" },
                      { value: "1", label: "Club Aktif" },
                    ].map((stat, i) => (
                      <div
                        key={i}
                        className="text-center p-2 sm:p-3 rounded-xl bg-white/[0.04] border border-white/[0.06] hover:border-accent/20 hover:bg-white/[0.06] transition-all duration-300"
                      >
                        <p className="text-xl sm:text-2xl font-bold text-accent font-[family-name:var(--font-heading)]">
                          {stat.value}
                        </p>
                        <p className="text-[11px] sm:text-xs text-text-muted mt-0.5">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </BlurFade>
              </div>
            </div>
          </div>
        </GlowPulse>
      </div>
    </section>
  );
}
