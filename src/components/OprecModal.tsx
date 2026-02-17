"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

interface OprecModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function OprecModal({ isOpen, onClose }: OprecModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  // Close on clicking backdrop
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  const roles = [
    {
      title: "Wakil Departemen",
      description:
        "Daftar sebagai Wakil Departemen PPM dan bantu pimpin arah pengembangan departemen.",
      icon: (
        <svg
          className="w-6 h-6 sm:w-8 sm:h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.562.562 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
          />
        </svg>
      ),
      link: "https://forms.gle/Xi9oBWqdTucXuzsY7",
      badge: "Ditutup 18 Feb 2026",
    },
    {
      title: "Anggota",
      description:
        "Daftar sebagai Anggota PPM dan mulai berkontribusi dalam kegiatan dan program kerja.",
      icon: (
        <svg
          className="w-6 h-6 sm:w-8 sm:h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
          />
        </svg>
      ),
      link: "https://forms.gle/ybDWtuH5q8piYmXD9",
      badge: "Ditutup 22 Feb 2026",
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={handleBackdropClick}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            ref={modalRef}
            className="relative w-full max-w-lg mx-3 sm:mx-0 rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-2xl shadow-2xl shadow-accent/10 overflow-hidden max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            transition={{
              type: "spring",
              damping: 25,
              stiffness: 300,
            }}
          >
            {/* Glow accent */}
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-accent/20 blur-3xl pointer-events-none" />

            {/* Header */}
            <div className="relative px-4 sm:px-6 pt-5 sm:pt-6 pb-3 sm:pb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white font-[family-name:var(--font-heading)]">
                  Formulir Pendaftaran
                </h3>
                <p className="text-xs sm:text-sm text-text-muted mt-1">
                  Pilih posisi yang ingin kamu daftarkan
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors text-text-muted hover:text-white"
                aria-label="Tutup modal"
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
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Divider */}
            <div className="mx-4 sm:mx-6 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

            {/* Role Cards */}
            <div className="relative p-4 sm:p-6 space-y-3 sm:space-y-4">
              {roles.map((role, index) => (
                <motion.a
                  key={role.title}
                  href={role.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 transition-all duration-300 hover:border-accent/40 hover:bg-white/[0.08] hover:shadow-lg hover:shadow-accent/5"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + index * 0.1, duration: 0.4 }}
                >
                  <div className="flex items-start gap-3 sm:gap-4">
                    {/* Icon */}
                    <div className="flex-shrink-0 w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
                      {role.icon}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1">
                        <h4 className="text-sm sm:text-base font-semibold text-white group-hover:text-accent transition-colors">
                          {role.title}
                        </h4>
                        <span className="inline-flex items-center rounded-full bg-accent/10 border border-accent/20 px-2 sm:px-2.5 py-0.5 text-[10px] sm:text-[11px] font-medium text-accent">
                          {role.badge}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                        {role.description}
                      </p>
                    </div>

                    {/* Arrow — hide on very small screens */}
                    <div className="flex-shrink-0 mt-1 text-text-muted group-hover:text-accent group-hover:translate-x-1 transition-all duration-300 hidden sm:block">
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
                          d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                        />
                      </svg>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Footer */}
            <div className="px-4 sm:px-6 pb-4 sm:pb-6">
              <div className="rounded-xl bg-white/[0.03] border border-white/5 p-2.5 sm:p-3 text-center">
                <p className="text-[11px] sm:text-xs text-text-muted">
                  Formulir akan terbuka di tab baru. Pastikan kamu mengisi
                  dengan data yang benar.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
