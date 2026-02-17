"use client";

import GlassCard from "@/components/GlassCard";
import GlowText from "@/components/GlowText";
import {
  BlurFade,
  StaggerContainer,
  StaggerItem,
  Parallax,
  ScaleIn,
} from "@/components/motion";

interface Proker {
  title: string;
  description: string;
  icon: string;
  subItems?: string[];
}

const PROKER_LIST: Proker[] = [
  {
    title: "IDSC (Informatics Developer Student Club)",
    description:
      "Club pengembangan skill mahasiswa Informatika yang berfokus pada berbagai bidang teknologi.",
    icon: "💻",
    subItems: ["RPL", "Data Mining", "GIS", "Jaringan", "Programming Contest"],
  },
  {
    title: "Tech Talk",
    description:
      "Forum diskusi dan sharing seputar perkembangan teknologi terkini bersama praktisi dan mahasiswa.",
    icon: "🎤",
  },
  {
    title: "Ngobar Bidang Minat",
    description:
      "Ngobrol bareng seputar bidang minat di Informatika untuk membantu mahasiswa menemukan passion.",
    icon: "☕",
  },
  {
    title: "Pelatihan IT",
    description:
      "Program pelatihan intensif untuk meningkatkan kompetensi teknis mahasiswa di berbagai bidang IT.",
    icon: "🛠️",
  },
  {
    title: "Open Talk",
    description:
      "Sesi sharing terbuka yang menghadirkan narasumber inspiratif dari berbagai latar belakang.",
    icon: "🎤",
  },
  {
    title: "Kuis IT",
    description:
      "Kompetisi kuis seputar teknologi informasi untuk menguji dan mengasah pengetahuan mahasiswa.",
    icon: "🧠",
  },
];

export default function ProkerSection() {
  return (
    <section
      id="proker"
      className="relative py-16 sm:py-24 md:py-32 px-3 sm:px-6 overflow-hidden"
    >
      {/* Background accent with parallax */}
      <div className="absolute inset-0 pointer-events-none">
        <Parallax speed={0.25}>
          <div className="floating-shape w-80 h-80 bg-accent/30 top-0 right-0" />
        </Parallax>
        <Parallax speed={0.35} direction="down">
          <div className="floating-shape w-64 h-64 bg-purple-300/30 bottom-0 left-0" />
        </Parallax>
      </div>

      {/* Section Header */}
      <div className="relative z-10 max-w-4xl mx-auto text-center mb-10 sm:mb-16">
        <BlurFade delay={0}>
          <span className="inline-block glass px-4 py-1.5 rounded-full text-sm font-medium text-accent mb-4">
            Program Kerja
          </span>
        </BlurFade>
        <GlowText
          text="Program Kerja Kami"
          as="h2"
          className="section-heading mb-4"
          delay={0.1}
          stagger={0.08}
        />
        <BlurFade delay={0.3} yOffset={16}>
          <p className="section-subheading mx-auto">
            Berbagai program unggulan yang dirancang untuk mendorong semangat riset
            dan pengembangan potensi mahasiswa.
          </p>
        </BlurFade>
      </div>

      {/* Proker Grid — staggered card entrance */}
      <StaggerContainer
        className="relative z-10 max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-5"
        stagger={0.12}
        delay={0.2}
      >
        {PROKER_LIST.map((proker, idx) => (
          <StaggerItem
            key={idx}
            direction={idx % 2 === 0 ? "up" : "down"}
            distance={50}
            rotate={idx % 2 === 0 ? -2 : 2}
            scale={0.9}
          >
            <GlassCard tilt glow className="p-3 sm:p-4 md:p-5 h-full flex flex-col">
              {/* Icon with scale-in */}
              <div className="flex items-start justify-between mb-2 sm:mb-3">
                <ScaleIn delay={0.3 + idx * 0.08} initialScale={0.5} rotate={-10}>
                  <span className="text-xl sm:text-2xl md:text-3xl block">{proker.icon}</span>
                </ScaleIn>
              </div>

              {/* Content */}
              <h3 className="text-xs sm:text-sm md:text-base font-bold text-primary mb-1 sm:mb-2 leading-snug">
                {proker.title}
              </h3>
              <p className="text-[11px] sm:text-xs md:text-sm text-text-secondary leading-relaxed">
                {proker.description}
              </p>

              {/* Sub-items */}
              {proker.subItems && proker.subItems.length > 0 && (
                <ul className="mt-2 sm:mt-3 space-y-1 flex-1">
                  {proker.subItems.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-1.5 text-[11px] sm:text-xs md:text-sm text-text-secondary"
                    >
                      <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-accent/60 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {/* Bottom accent */}
              <div className="mt-3 sm:mt-4 pt-2 sm:pt-3 border-t border-white/30">
                <span className="text-[10px] sm:text-xs text-text-muted font-medium flex items-center gap-1">
                  <svg
                    className="w-3 h-3 sm:w-3.5 sm:h-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                  Selengkapnya
                </span>
              </div>
            </GlassCard>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
