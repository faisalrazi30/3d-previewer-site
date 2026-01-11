"use client";

import { Html } from "@react-three/drei";

export function Hotspot({
  position,
  label,
  onClick
}: {
  position: [number, number, number];
  label: string;
  onClick: () => void;
}) {
  return (
    <group position={position}>
      <Html center>
        <button
          type="button"
          onClick={onClick}
          className="group relative flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-white backdrop-blur transition hover:bg-white/15 active:scale-[0.98]"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.55)]" />
          </span>
          <span className="whitespace-nowrap">{label}</span>
          <span className="absolute -inset-1 -z-10 rounded-full bg-emerald-500/10 opacity-0 blur-xl transition group-hover:opacity-100" />
        </button>
      </Html>
    </group>
  );
}

