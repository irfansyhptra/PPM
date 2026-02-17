"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Leader", href: "#leader" },
  { label: "Proker", href: "#proker" },
  { label: "Oprec", href: "#oprec" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const brandRef = useRef<HTMLSpanElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const logoGroupRef = useRef<HTMLAnchorElement>(null);
  const navLinksRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const isHoveredRef = useRef(false);
  const lastScrollY = useRef(0);
  const isHiddenRef = useRef(false);
  const isCollapsedRef = useRef(false);

  // ── Collapse: only shorten the bar (tighter padding & gaps, same scale) ──
  const collapseNavbar = useCallback(() => {
    if (!barRef.current) return;
    if (isCollapsedRef.current) return;
    isCollapsedRef.current = true;

    const dur = 0.6;
    const ease = "power2.inOut";

    gsap.to(barRef.current, {
      width: "auto",
      paddingLeft: 14,
      paddingRight: 14,
      gap: 20,
      duration: dur,
      ease,
    });

    linksRef.current.forEach((link) => {
      if (link) {
        gsap.to(link, {
          paddingLeft: 12,
          paddingRight: 12,
          duration: dur,
          ease,
        });
      }
    });

    if (logoGroupRef.current) {
      gsap.to(logoGroupRef.current, { gap: 6, duration: dur, ease });
    }

    if (navLinksRef.current) {
      gsap.to(navLinksRef.current, { gap: 4, duration: dur, ease });
    }
  }, []);

  // ── Expand: stretch bar back to full width ──
  const expandNavbar = useCallback(() => {
    if (!barRef.current) return;
    if (!isCollapsedRef.current) return;
    isCollapsedRef.current = false;

    const dur = 0.55;
    const ease = "power2.out";

    gsap.to(barRef.current, {
      width: "100%",
      paddingLeft: 32,
      paddingRight: 32,
      gap: 0,
      duration: dur,
      ease,
    });

    linksRef.current.forEach((link) => {
      if (link) {
        gsap.to(link, {
          paddingLeft: 20,
          paddingRight: 20,
          duration: dur,
          ease,
        });
      }
    });

    if (logoGroupRef.current) {
      gsap.to(logoGroupRef.current, { gap: 12, duration: dur, ease });
    }

    if (navLinksRef.current) {
      gsap.to(navLinksRef.current, { gap: 6, duration: dur, ease });
    }
  }, []);

  // ── Initial reveal → then immediately collapse ──
  useEffect(() => {
    if (!navRef.current) return;
    gsap.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        delay: 0.3,
        onComplete: () => {
          // Collapse right away after reveal
          collapseNavbar();
        },
      }
    );
  }, [collapseNavbar]);

  // ── Scroll: hide/show navbar ──
  useEffect(() => {
    if (!navRef.current) return;

    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastScrollY.current;

        if (currentY < 80) {
          // Near top — always show
          if (isHiddenRef.current) {
            isHiddenRef.current = false;
            gsap.to(navRef.current, {
              y: 0,
              duration: 0.5,
              ease: "power2.out",
            });
          }
        } else if (delta > 8 && !isHiddenRef.current) {
          // Scrolling down — hide
          isHiddenRef.current = true;
          gsap.to(navRef.current, {
            y: -120,
            duration: 0.5,
            ease: "power2.inOut",
          });
        } else if (delta < -8 && isHiddenRef.current) {
          // Scrolling up — show (collapsed state)
          isHiddenRef.current = false;
          gsap.to(navRef.current, {
            y: 0,
            duration: 0.5,
            ease: "power2.out",
          });
        }

        lastScrollY.current = currentY;
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── Hover: expand on enter, collapse IMMEDIATELY on leave ──
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const onEnter = () => {
      isHoveredRef.current = true;
      expandNavbar();
    };

    const onLeave = () => {
      isHoveredRef.current = false;
      collapseNavbar();
    };

    nav.addEventListener("mouseenter", onEnter);
    nav.addEventListener("mouseleave", onLeave);
    return () => {
      nav.removeEventListener("mouseenter", onEnter);
      nav.removeEventListener("mouseleave", onLeave);
    };
  }, [expandNavbar, collapseNavbar]);

  // ── Active section tracking ──
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.querySelector(item.href)
    ).filter(Boolean) as Element[];

    const observers = sections.map((section) => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(`#${section.id}`);
            }
          });
        },
        { threshold: 0.3, rootMargin: "-80px 0px -40% 0px" }
      );
      observer.observe(section);
      return observer;
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  // ── Mobile menu animation ──
  useEffect(() => {
    if (!menuRef.current) return;

    if (isOpen) {
      gsap.fromTo(
        menuRef.current,
        { opacity: 0, y: -10, scaleY: 0.95 },
        {
          opacity: 1,
          y: 0,
          scaleY: 1,
          duration: 0.35,
          ease: "power3.out",
          transformOrigin: "top",
        }
      );
      gsap.fromTo(
        menuRef.current.querySelectorAll("a"),
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.3,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.1,
        }
      );
    }
  }, [isOpen]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offset = 80;
        const top =
          target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
      setIsOpen(false);
    },
    []
  );

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 opacity-0"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-8 pt-3 sm:pt-4 flex justify-center">
        <div
          ref={barRef}
          className="glass-strong rounded-2xl flex items-center justify-between w-full overflow-hidden bg-black/85 md:bg-white/10"
          style={{ paddingLeft: 16, paddingRight: 16, paddingTop: 12, paddingBottom: 12 }}
        >
          {/* Logo + Brand */}
          <a
            ref={logoGroupRef}
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center group flex-shrink-0"
            style={{ gap: 12 }}
          >
            <div ref={logoRef} className="relative flex-shrink-0" style={{ width: 32, height: 32 }}>
              <Image
                src="/hmif.png"
                alt="Logo HMIF"
                fill
                className="object-contain drop-shadow-[0_0_6px_rgba(74,144,217,0.4)] group-hover:drop-shadow-[0_0_12px_rgba(74,144,217,0.6)] transition-all duration-300"
                sizes="32px"
                priority
              />
            </div>
            <span
              ref={brandRef}
              className="font-bold text-primary tracking-tight hover:text-accent transition-colors duration-300 hidden sm:block whitespace-nowrap"
              style={{ fontSize: 18 }}
            >
              PPM
            </span>
          </a>

          {/* Desktop Menu */}
          <div ref={navLinksRef} className="hidden md:flex items-center relative nav-links" style={{ gap: 6 }}>
            {NAV_ITEMS.map((item, i) => (
              <a
                key={item.href}
                ref={(el) => { linksRef.current[i] = el; }}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`
                  rounded-xl font-medium transition-colors duration-300 whitespace-nowrap
                  ${
                    activeSection === item.href
                      ? "text-accent bg-accent/8"
                      : "text-text-secondary hover:text-primary hover:bg-white/10"
                  }
                `}
                style={{ paddingLeft: 20, paddingRight: 20, paddingTop: 10, paddingBottom: 10, fontSize: 15 }}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <span
              className={`w-5 h-0.5 bg-primary rounded-full transition-all duration-300 ${
                isOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`w-5 h-0.5 bg-primary rounded-full transition-all duration-300 ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`w-5 h-0.5 bg-primary rounded-full transition-all duration-300 ${
                isOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-8">
          <div
            ref={menuRef}
            className="md:hidden mt-2 glass-strong rounded-2xl p-3 flex flex-col gap-1 bg-black/85"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`
                  px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300
                  ${
                    activeSection === item.href
                      ? "text-accent bg-accent/10"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }
                `}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
