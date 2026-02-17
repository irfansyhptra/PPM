"use client";

import { useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import { heroTextReveal, floatingShapes } from "@/lib/animations";
import Counter from "@/components/Counter";
import GradientText from "@/components/GradientText";
import ShinyText from "@/components/ShinyText";
import TextType from "@/components/TextType";
import { HoverBorderGradient } from "@/components/hover-border-gradient";
import { Parallax } from "@/components/motion";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

// eslint-disable-next-line @typescript-eslint/no-require-imports
const robotAnimation = require("../../public/Ai Robot Vector Art.json");

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const shapesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    heroTextReveal("#hero");

    if (shapesRef.current) {
      const shapes = shapesRef.current.querySelectorAll(".floating-shape");
      floatingShapes(Array.from(shapes));
    }
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden px-3 sm:px-6"
    >
      {/* Floating Abstract Shapes with parallax */}
      <div ref={shapesRef} className="absolute inset-0 pointer-events-none">
        <Parallax speed={0.2}>
          <div className="floating-shape w-72 h-72 bg-accent top-20 -left-20" />
        </Parallax>
        <Parallax speed={0.4} direction="down">
          <div className="floating-shape w-96 h-96 bg-purple-400 -top-10 right-0" />
        </Parallax>
        <Parallax speed={0.15}>
          <div className="floating-shape w-64 h-64 bg-blue-300 bottom-20 left-1/3" />
        </Parallax>
        <Parallax speed={0.3} direction="down">
          <div className="floating-shape w-48 h-48 bg-indigo-300 bottom-10 right-1/4" />
        </Parallax>
        <Parallax speed={0.25}>
          <div className="floating-shape w-40 h-40 bg-cyan-300 top-1/3 right-10" />
        </Parallax>
      </div>

      {/* Two-Column Layout */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center py-24 sm:py-20">
        {/* ── Left: Text Content ── */}
        <div className="flex flex-col items-start text-left">
          {/* Tag */}
          <div className="hero-tag opacity-0 mb-6">
            <span className="glass inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-primary">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <ShinyText
                text="Himpunan Mahasiswa Informatika"
                speed={2}
                delay={0}
                color="#b5b5b5"
                shineColor="#ffffff"
                spread={120}
                direction="left"
                yoyo={false}
                pauseOnHover={false}
                disabled={false}
              />
            </span>
          </div>

          {/* Title */}
          <h1
            className="hero-title opacity-0 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-4 sm:mb-6"
            style={{ fontFamily: "var(--font-heading), sans-serif" }}
          >
            Departemen{" "}
            <GradientText
              colors={["#5227FF", "#FF9FFC", "#B19EEF", "#5227FF"]}
              animationSpeed={8}
              showBorder={false}
              className="inline-flex text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight"
            >
              Penelitian &amp; Pengembangan
            </GradientText>{" "}
            Mahasiswa
          </h1>

          {/* Subtitle */}
          <div className="hero-subtitle opacity-0 text-base sm:text-lg md:text-xl text-text-secondary max-w-xl mb-6 sm:mb-10 leading-relaxed">
            <TextType
              text={[
                "Membangun Inovasi, Mengembangkan Potensi — Wadah kolaborasi untuk mahasiswa yang ingin berkontribusi dalam penelitian dan pengembangan diri."
              ]}
              typingSpeed={30}
              deletingSpeed={20}
              pauseDuration={4000}
              showCursor
              cursorCharacter="|"
              cursorBlinkDuration={0.5}
            />
          </div>

          {/* CTA */}
          <div className="hero-cta opacity-0 flex flex-wrap gap-3 sm:gap-4 items-start">
            <HoverBorderGradient
              containerClassName="rounded-full"
              as="a"
              className="bg-white/10 backdrop-blur-md border border-white/10 text-white flex items-center justify-center space-x-2 px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-semibold hover:bg-white/20 transition-colors"
              onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                e.preventDefault();
                document.querySelector("#oprec")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span>Gabung Sekarang</span>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </HoverBorderGradient>
            <HoverBorderGradient
              containerClassName="rounded-full"
              as="a"
              className="bg-white/5 backdrop-blur-md border border-white/10 text-white flex items-center justify-center space-x-2 px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-semibold hover:bg-white/15 transition-colors"
              onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                e.preventDefault();
                document.querySelector("#leader")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Kenali Kami
            </HoverBorderGradient>
          </div>
        </div>

        {/* ── Right: Lottie + Countdown ── */}
        <div className="hero-cta opacity-0 flex flex-col items-center gap-6 sm:gap-8">
          {/* Lottie Animation */}
          <div className="w-full max-w-[240px] sm:max-w-sm lg:max-w-md">
            <Lottie
              animationData={robotAnimation}
              loop
              autoplay
              style={{ width: "100%", height: "auto" }}
            />
          </div>

          {/* Countdown Timer */}
          <div className="flex flex-col items-center gap-2 sm:gap-3">
            <span
              className="text-[10px] sm:text-sm font-semibold uppercase tracking-widest text-center"
              style={{ color: "rgba(255,255,255,0.45)" }}
            >
              Open Recruitment Ditutup Dalam
            </span>
            <Counter />
          </div>
        </div>
      </div>
    </section>
  );
}
