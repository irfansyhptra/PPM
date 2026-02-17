"use client";

import { DirectionAwareHover } from "@/components/ui/direction-aware-hover";
import GlowText from "@/components/GlowText";
import {
  BlurFade,
  SlideIn,
  StaggerContainer,
  StaggerItem,
  Parallax,
} from "@/components/motion";

interface Leader {
  name: string;
  role: string;
  photo: string;
}

const LEADERS: Leader[] = [
  {
    name: "Irfan Syahputra",
    role: "Ketua Departemen",
    photo: "/KetuaDepartemen.jpg",
  },
  {
    name: "Khalisha Adzraini Arif",
    role: "Sekretaris Departemen",
    photo: "/SekretarisDepartemen.jpeg",
  },
];

export default function LeaderSection() {
  return (
    <section
      id="leader"
      className="relative py-16 sm:py-24 md:py-32 px-3 sm:px-6 overflow-hidden"
    >
      {/* Decorative shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <Parallax speed={0.2}>
          <div className="floating-shape w-80 h-80 bg-purple-500/15 -top-20 -left-20" />
        </Parallax>
        <Parallax speed={0.35} direction="down">
          <div className="floating-shape w-60 h-60 bg-accent/10 bottom-0 right-10" />
        </Parallax>
      </div>

      {/* Section Header */}
      <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-16">
        <BlurFade delay={0}>
          <span className="inline-block glass px-4 py-1.5 rounded-full text-sm font-medium text-accent mb-4">
            Tim Kami
          </span>
        </BlurFade>
        <GlowText
          text="Struktur Kepemimpinan"
          as="h2"
          className="section-heading mb-4"
          delay={0.1}
          stagger={0.08}
        />
        <BlurFade delay={0.3} yOffset={16}>
          <p className="section-subheading mx-auto">
            Berkenalan dengan para penggerak departemen yang berdedikasi dalam
            memajukan penelitian dan pengembangan mahasiswa.
          </p>
        </BlurFade>
      </div>

      {/* Leader Grid — cards slide in from opposite directions */}
      <StaggerContainer
        className="max-w-4xl mx-auto flex flex-row items-center justify-center gap-3 sm:gap-6 md:gap-8"
        stagger={0.2}
        delay={0.2}
      >
        {LEADERS.map((leader, idx) => (
          <StaggerItem
            key={idx}
            direction={idx === 0 ? "left" : "right"}
            distance={80}
            rotate={idx === 0 ? -3 : 3}
          >
            <DirectionAwareHover
              imageUrl={leader.photo}
              className="h-[16rem] w-[10rem] sm:h-[24rem] sm:w-60 md:h-[32rem] md:w-80 rounded-2xl"
              imageClassName="object-cover object-top"
            >
              <p className="font-bold text-sm sm:text-lg md:text-xl">{leader.role}</p>
              <p className="font-normal text-xs sm:text-sm text-white/80">{leader.name}</p>
            </DirectionAwareHover>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
