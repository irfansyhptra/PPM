"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Fade in elements with Y-axis slide, staggered
 */
export function fadeInUp(
  elements: string | Element | Element[],
  options?: {
    delay?: number;
    duration?: number;
    stagger?: number;
    y?: number;
    scrollTrigger?: ScrollTrigger.Vars;
  }
) {
  const {
    delay = 0,
    duration = 0.8,
    stagger = 0.15,
    y = 40,
    scrollTrigger,
  } = options || {};

  return gsap.fromTo(
    elements,
    {
      opacity: 0,
      y,
    },
    {
      opacity: 1,
      y: 0,
      duration,
      delay,
      stagger,
      ease: "power3.out",
      scrollTrigger: scrollTrigger
        ? {
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
            ...scrollTrigger,
          }
        : undefined,
    }
  );
}

/**
 * Scale in animation for cards
 */
export function scaleIn(
  elements: string | Element | Element[],
  options?: {
    delay?: number;
    duration?: number;
    stagger?: number;
    scrollTrigger?: ScrollTrigger.Vars;
  }
) {
  const { delay = 0, duration = 0.6, stagger = 0.12, scrollTrigger } =
    options || {};

  return gsap.fromTo(
    elements,
    {
      opacity: 0,
      scale: 0.9,
    },
    {
      opacity: 1,
      scale: 1,
      duration,
      delay,
      stagger,
      ease: "back.out(1.4)",
      scrollTrigger: scrollTrigger
        ? {
            start: "top 85%",
            toggleActions: "play none none reverse",
            ...scrollTrigger,
          }
        : undefined,
    }
  );
}

/**
 * Navbar reveal animation
 */
export function navbarReveal(navbar: string | Element) {
  return gsap.fromTo(
    navbar,
    { y: -100, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power3.out",
      delay: 0.2,
    }
  );
}

/**
 * Staggered text reveal for hero section — cinematic entrance
 */
export function heroTextReveal(container: string | Element) {
  const tl = gsap.timeline({ delay: 0.3 });

  // Tag — clip-path wipe + blur
  tl.fromTo(
    `${container} .hero-tag`,
    {
      opacity: 0,
      y: 30,
      scale: 0.9,
      filter: "blur(12px)",
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      duration: 0.8,
      ease: "power4.out",
    }
  )
    // Title — dramatic 3D slide-up with rotation
    .fromTo(
      `${container} .hero-title`,
      {
        opacity: 0,
        y: 60,
        rotateX: 15,
        transformPerspective: 800,
        filter: "blur(16px)",
      },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        filter: "blur(0px)",
        duration: 1,
        ease: "power4.out",
      },
      "-=0.4"
    )
    // Subtitle — smooth fade up
    .fromTo(
      `${container} .hero-subtitle`,
      {
        opacity: 0,
        y: 30,
        filter: "blur(10px)",
      },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.8,
        ease: "power3.out",
      },
      "-=0.5"
    )
    // CTA buttons — bounce in with scale
    .fromTo(
      `${container} .hero-cta`,
      {
        opacity: 0,
        y: 30,
        scale: 0.85,
        filter: "blur(8px)",
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        duration: 0.7,
        ease: "back.out(1.7)",
        stagger: 0.15,
      },
      "-=0.3"
    );

  return tl;
}

/**
 * Floating shapes parallax animation
 */
export function floatingShapes(shapes: string | Element[]) {
  gsap.utils.toArray<Element>(shapes).forEach((shape, i) => {
    const speed = 15 + i * 8;
    const direction = i % 2 === 0 ? 1 : -1;

    gsap.to(shape, {
      y: direction * speed,
      x: direction * (speed * 0.5),
      rotation: direction * 10,
      duration: 3 + i * 0.5,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });
  });
}

/**
 * Magnetic button interaction
 */
export function magneticButton(button: HTMLElement) {
  const handleMouseMove = (e: MouseEvent) => {
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(button, {
      x: x * 0.2,
      y: y * 0.2,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(button, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.4)",
    });
  };

  button.addEventListener("mousemove", handleMouseMove);
  button.addEventListener("mouseleave", handleMouseLeave);

  return () => {
    button.removeEventListener("mousemove", handleMouseMove);
    button.removeEventListener("mouseleave", handleMouseLeave);
  };
}

/**
 * Subtle parallax for sections
 */
export function parallaxSection(
  element: string | Element,
  speed: number = 0.3
) {
  return gsap.to(element, {
    yPercent: -10 * speed,
    ease: "none",
    scrollTrigger: {
      trigger: element as gsap.DOMTarget,
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
    },
  });
}

/**
 * Card tilt effect on hover
 */
export function tiltEffect(card: HTMLElement) {
  const handleMouseMove = (e: MouseEvent) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(card, {
      rotateX: -y * 8,
      rotateY: x * 8,
      duration: 0.3,
      ease: "power2.out",
      transformPerspective: 800,
    });
  };

  const handleMouseLeave = () => {
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: "power2.out",
    });
  };

  card.addEventListener("mousemove", handleMouseMove);
  card.addEventListener("mouseleave", handleMouseLeave);

  return () => {
    card.removeEventListener("mousemove", handleMouseMove);
    card.removeEventListener("mouseleave", handleMouseLeave);
  };
}

/**
 * GSAP Timeline reveal for section (used for Oprec CTA) — cinematic version
 */
export function timelineReveal(container: string | Element) {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container as gsap.DOMTarget,
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
  });

  tl.fromTo(
    `${container} .reveal-tag`,
    { opacity: 0, y: 30, scale: 0.9, filter: "blur(10px)" },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      duration: 0.6,
      ease: "power4.out",
    }
  )
    .fromTo(
      `${container} .reveal-heading`,
      {
        opacity: 0,
        y: 50,
        rotateX: 12,
        transformPerspective: 600,
        filter: "blur(14px)",
      },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        filter: "blur(0px)",
        duration: 0.9,
        ease: "power4.out",
      },
      "-=0.3"
    )
    .fromTo(
      `${container} .reveal-text`,
      { opacity: 0, y: 25, filter: "blur(8px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.7,
        ease: "power3.out",
      },
      "-=0.4"
    )
    .fromTo(
      `${container} .reveal-btn`,
      { opacity: 0, scale: 0.8, y: 20, filter: "blur(6px)" },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.6,
        ease: "back.out(1.7)",
      },
      "-=0.2"
    );

  return tl;
}
