"use client";

import dynamic from "next/dynamic";

const FloatingLines = dynamic(() => import("@/components/FloatingLines"), {
  ssr: false,
});

export default function Background() {
  return (
    <div
      className="fixed inset-0 w-full h-full z-0"
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
    >
      <div className="w-full h-full" style={{ pointerEvents: "auto" }}>
        <FloatingLines
          enabledWaves={["top", "middle", "bottom"]}
          lineCount={5}
          lineDistance={5}
          bendRadius={5}
          bendStrength={-0.5}
          interactive={true}
          parallax={true}
          mixBlendMode="normal"
        />
      </div>
    </div>
  );
}
