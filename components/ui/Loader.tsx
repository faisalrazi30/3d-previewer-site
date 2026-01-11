"use client";

import { Html, useProgress } from "@react-three/drei";

export function Loader() {
  const { active, progress, item } = useProgress();

  return (
    <Html fullscreen>
      <div className="pointer-events-none absolute inset-0 grid place-items-center bg-ink-950/40 backdrop-blur-sm">
        <div className="w-[min(420px,90vw)] rounded-2xl border border-white/10 bg-white/5 p-5 text-white shadow-[0_30px_120px_rgba(0,0,0,0.65)]">
          <div className="flex items-center justify-between gap-3">
            <div className="text-sm font-medium">Loading scene</div>
            <div className="text-xs tabular-nums text-white/70">{Math.round(progress)}%</div>
          </div>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-indigo-400 to-pink-400 transition-[width]"
              style={{ width: `${Math.max(3, progress)}%` }}
            />
          </div>
          <div className="mt-3 text-xs text-white/60">
            {active ? (
              <>
                Fetching <span className="font-mono text-white/75">{item ?? "assets"}</span>
              </>
            ) : (
              <>Preparing...</>
            )}
          </div>
        </div>
      </div>
    </Html>
  );
}

