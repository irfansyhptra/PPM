"use client";

import { useState } from "react";
import { Timeline } from "@/components/ui/timeline";
import { BlurFade, Parallax } from "@/components/motion";
import GlowText from "@/components/GlowText";
import { HoverBorderGradient } from "@/components/hover-border-gradient";
import OprecModal from "@/components/OprecModal";

export default function OprecSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const data = [
    {
      title: "Step 1",
      content: (
        <div>
          <h4 className="text-lg md:text-2xl font-bold text-white mb-2">
            Baca Persyaratan
          </h4>
          <p className="text-sm md:text-base text-neutral-300 mb-4">
            Pastikan kamu telah memenuhi semua persyaratan yang diperlukan sebelum mendaftar.
          </p>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-neutral-300">
              ✅ Mahasiswa aktif Jurusan Informatika
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-300">
              ✅ Semester 4 — 6
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-300">
              ✅ Berkomitmen dan berdedikasi tinggi
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-300">
              ✅ Bersedia mengikuti seluruh rangkaian kegiatan
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Step 2",
      content: (
        <div>
          <h4 className="text-lg md:text-2xl font-bold text-white mb-2">
            Isi Formulir Pendaftaran
          </h4>
          <p className="text-sm md:text-base text-neutral-300 mb-6">
            Lengkapi formulir pendaftaran online dengan data diri dan motivasi kamu bergabung
            di Departemen Penelitian dan Pengembangan Mahasiswa.
          </p>
          <div className="mt-4 sm:mt-6 p-3 sm:p-4 glass rounded-xl">
            <p className="text-xs sm:text-sm text-text-muted">
              Pendaftaran Untuk Wakil Departemen ditutup{" "}
              <span className="font-semibold text-white">
                18 Februari 2026
              </span>
            </p>
          </div>
          <div className="mt-3 sm:mt-6 p-3 sm:p-4 glass rounded-xl">
            <p className="text-xs sm:text-sm text-text-muted">
              Pendaftaran Untuk Anggota ditutup{" "}
              <span className="font-semibold text-white">
                22 Februari 2026
              </span>
            </p>
          </div>
          <div className="space-y-2 mt-4 sm:mt-6">
          <HoverBorderGradient
            containerClassName="rounded-full"
            as="button"
            className="bg-white/10 backdrop-blur-md border border-white/10 text-white flex items-center justify-center space-x-2 px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-semibold hover:bg-white/20 transition-colors"
            onClick={() => setIsModalOpen(true)}
          >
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
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <span>Daftar Sekarang</span>
          </HoverBorderGradient>
        </div>
        </div>
      ),
    },
    {
      title: "Step 3",
      content: (
        <div>
          <h4 className="text-lg md:text-2xl font-bold text-white mb-2">
            Seleksi & Wawancara
          </h4>
          <p className="text-sm md:text-base text-neutral-300 mb-4">
            Setelah mendaftar, kamu akan melewati tahap wawancara
            untuk mengenal potensi serta motivasimu lebih dalam.
          </p>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-neutral-300">
              - Wawancara dengan tim departemen
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-300">
              - Pengumuman hasil seleksi
            </div>
          </div>
          <div className="mt-4 sm:mt-6 p-3 sm:p-4 glass rounded-xl">
            <p className="text-xs sm:text-sm text-text-muted">
              Wawancara Untuk Wakil Departemen dilaksanakan pada{" "}
              <span className="font-semibold text-white">
                19 Februari 2026
              </span>
            </p>
          </div>
          <div className="mt-3 sm:mt-6 p-3 sm:p-4 glass rounded-xl">
            <p className="text-xs sm:text-sm text-text-muted">
              Wawancara Untuk Anggota dilaksanakan pada{" "}
              <span className="font-semibold text-white">
                23 Februari 2026
              </span>
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Step 4",
      content: (
        <div>
          <h4 className="text-lg md:text-2xl font-bold text-white mb-2">
            Bergabung & Berkontribusi
          </h4>
          <p className="text-sm md:text-base text-neutral-300 mb-4">
            Selamat! Kamu resmi menjadi bagian dari Departemen Penelitian dan Pengembangan
            Mahasiswa. Saatnya berkontribusi, belajar, dan berkembang bersama!
          </p>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-neutral-300">
              - Orientasi anggota baru
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-300">
              - Mulai ikut program kerja & IDSC
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-300">
              - Networking dengan seluruh anggota
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section
      id="oprec"
      className="relative py-16 sm:py-24 md:py-32 px-3 sm:px-6 overflow-hidden"
    >
      {/* Background shapes with parallax */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Parallax speed={0.3}>
          <div className="floating-shape w-96 h-96 bg-accent/20 -top-20 left-1/4" />
        </Parallax>
        <Parallax speed={0.4} direction="down">
          <div className="floating-shape w-72 h-72 bg-purple-400/20 bottom-0 right-1/4" />
        </Parallax>
      </div>

      {/* Section Header */}
      <div className="relative z-10 max-w-4xl mx-auto text-center mb-8">
        <BlurFade delay={0}>
          <span className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-accent">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
            </span>
            Open Recruitment
          </span>
        </BlurFade>
        <GlowText
          text="Bergabung Bersama Kami!"
          as="h2"
          className="section-heading mt-4 mb-4"
          delay={0.15}
          stagger={0.08}
        />
        <BlurFade delay={0.3} yOffset={16}>
          <p className="section-subheading mx-auto">
            Buka kesempatan untuk berkembang, belajar, dan berkontribusi dalam
            dunia penelitian dan pengembangan mahasiswa.
          </p>
        </BlurFade>
      </div>

      {/* Timeline */}
      <div className="relative z-10">
        <Timeline data={data} />
      </div>

      {/* Registration Modal */}
      <OprecModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
