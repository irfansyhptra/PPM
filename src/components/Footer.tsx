"use client";

import Image from "next/image";
import { BlurFade } from "@/components/motion";

export default function Footer() {
  return (
    <footer className="relative py-6 sm:py-8 px-3 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <BlurFade delay={0} yOffset={20} blur="10px">
          <div className="glass rounded-xl px-4 py-4 sm:px-6 sm:py-5">
            {/* Single row layout */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
              {/* Brand — compact */}
              <div className="flex items-center gap-2">
                <div className="relative w-7 h-7 flex-shrink-0">
                  <Image
                    src="/hmif.png"
                    alt="Logo HMIF"
                    fill
                    className="object-contain"
                    sizes="28px"
                  />
                </div>
                <span className="font-semibold text-primary text-sm">
                  PPM
                </span>
                <span className="hidden sm:inline text-[11px] text-text-muted">
                  · HMIF Universitas Syiah Kuala
                </span>
              </div>

              {/* Links + Socials row */}
              <div className="flex items-center gap-3 sm:gap-5">
                <a href="#leader" className="text-xs text-text-secondary hover:text-accent transition-colors">Leader</a>
                <a href="#proker" className="text-xs text-text-secondary hover:text-accent transition-colors">Proker</a>
                <a href="#oprec" className="text-xs text-text-secondary hover:text-accent transition-colors">Oprec</a>
                <span className="w-px h-3.5 bg-white/15 hidden sm:block" />
                <div className="flex items-center gap-1.5">
                  <a
                    href="https://www.instagram.com/hmif.fmipausk/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-7 h-7 rounded-md flex items-center justify-center text-text-muted hover:text-accent hover:bg-white/10 transition-all"
                    aria-label="Instagram"
                  >
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </a>
                  <a
                    href="mailto:litbangmaha@unila.ac.id"
                    className="w-7 h-7 rounded-md flex items-center justify-center text-text-muted hover:text-accent hover:bg-white/10 transition-all"
                    aria-label="Email"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Copyright — minimal divider */}
            <div className="mt-3 pt-3 border-t border-white/10 text-center">
              <p className="text-[10px] text-text-muted">
                &copy; {new Date().getFullYear()} PPM — HMIF Universitas Syiah Kuala
              </p>
            </div>
          </div>
        </BlurFade>
      </div>
    </footer>
  );
}
