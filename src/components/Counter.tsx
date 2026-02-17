"use client";

import { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";

// Target: 18 February 2026, 23:59:59
const TARGET_DATE = new Date("2026-02-18T23:59:59").getTime();

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const now = Date.now();
  const diff = Math.max(0, TARGET_DATE - now);

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(n: number): string {
  return n.toString().padStart(2, "0");
}

interface DigitCardProps {
  value: string;
  prevValue: string;
}

function DigitCard({ value, prevValue }: DigitCardProps) {
  const cardRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (value !== prevValue && cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { rotateX: -40, opacity: 0.3, scale: 0.95 },
        {
          rotateX: 0,
          opacity: 1,
          scale: 1,
          duration: 0.4,
          ease: "power2.out",
        }
      );
    }
  }, [value, prevValue]);

  return (
    <span
      ref={cardRef}
      className="inline-flex items-center justify-center rounded-lg font-mono font-bold"
      style={{
        width: "clamp(32px, 8vw, 40px)",
        height: "clamp(42px, 10vw, 52px)",
        fontSize: "clamp(20px, 5vw, 28px)",
        background: "rgba(255,255,255,0.08)",
        backdropFilter: "blur(8px)",
        border: "1px solid rgba(255,255,255,0.1)",
        color: "#fff",
        perspective: "200px",
      }}
    >
      {value}
    </span>
  );
}

interface TimeUnitProps {
  value: number;
  prevValue: number;
  label: string;
}

function TimeUnit({ value, prevValue, label }: TimeUnitProps) {
  const current = pad(value);
  const prev = pad(prevValue);

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex gap-0.5 sm:gap-1">
        <DigitCard value={current[0]} prevValue={prev[0]} />
        <DigitCard value={current[1]} prevValue={prev[1]} />
      </div>
      <span
        className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-widest"
        style={{ color: "rgba(255,255,255,0.5)" }}
      >
        {label}
      </span>
    </div>
  );
}

function Separator() {
  return (
    <div className="flex flex-col items-center justify-center gap-1.5 sm:gap-2 pb-4 sm:pb-5">
      <span
        className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full animate-pulse"
        style={{ background: "rgba(255,255,255,0.5)" }}
      />
      <span
        className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full animate-pulse"
        style={{ background: "rgba(255,255,255,0.5)", animationDelay: "0.3s" }}
      />
    </div>
  );
}

export default function Counter() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [prevTime, setPrevTime] = useState<TimeLeft | null>(null);

  useEffect(() => {
    // Initialize only on client to avoid hydration mismatch
    const initial = getTimeLeft();
    setTimeLeft(initial);
    setPrevTime(initial);
  }, []);

  useEffect(() => {
    if (!timeLeft) return;

    const interval = setInterval(() => {
      setPrevTime(timeLeft);
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft]);

  // Show placeholder while mounting on client
  if (!timeLeft || !prevTime) {
    return (
      <div className="flex items-center gap-1.5 sm:gap-3">
        {["Hari", "Jam", "Menit", "Detik"].map((label, i) => (
          <div key={label} className="flex flex-col items-center gap-1">
            <div className="flex gap-0.5 sm:gap-1">
              <span
                className="inline-flex items-center justify-center rounded-lg font-mono font-bold"
                style={{
                  width: "clamp(32px, 8vw, 40px)",
                  height: "clamp(42px, 10vw, 52px)",
                  fontSize: "clamp(20px, 5vw, 28px)",
                  background: "rgba(255,255,255,0.08)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#fff",
                }}
              >
                -
              </span>
              <span
                className="inline-flex items-center justify-center rounded-lg font-mono font-bold"
                style={{
                  width: "clamp(32px, 8vw, 40px)",
                  height: "clamp(42px, 10vw, 52px)",
                  fontSize: "clamp(20px, 5vw, 28px)",
                  background: "rgba(255,255,255,0.08)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#fff",
                }}
              >
                -
              </span>
            </div>
            <span
              className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-widest"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              {label}
            </span>
            {i < 3 && <span />}
          </div>
        ))}
      </div>
    );
  }

  const isExpired =
    timeLeft.days === 0 &&
    timeLeft.hours === 0 &&
    timeLeft.minutes === 0 &&
    timeLeft.seconds === 0;

  if (isExpired) {
    return (
      <div className="flex items-center justify-center py-4">
        <span className="text-xl font-bold text-accent animate-pulse">
          🚀 Waktu Habis!
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1.5 sm:gap-3">
      <TimeUnit value={timeLeft.days} prevValue={prevTime.days} label="Hari" />
      <Separator />
      <TimeUnit value={timeLeft.hours} prevValue={prevTime.hours} label="Jam" />
      <Separator />
      <TimeUnit
        value={timeLeft.minutes}
        prevValue={prevTime.minutes}
        label="Menit"
      />
      <Separator />
      <TimeUnit
        value={timeLeft.seconds}
        prevValue={prevTime.seconds}
        label="Detik"
      />
    </div>
  );
}
