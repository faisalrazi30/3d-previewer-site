"use client";

import { useMemo, useState } from "react";
import { SceneCanvas } from "@/components/canvas/SceneCanvas";
import { VideoModal } from "@/components/ui/VideoModal";
import { SAMPLE_VIDEO_URL } from "@/components/sampleAssets";

export type HotspotData = {
  id: string;
  label: string;
  position: [number, number, number];
  videoSrc: string;
  videoTitle: string;
};

export default function PortfolioExperience() {
  const hotspots = useMemo<HotspotData[]>(
    () => [
      {
        id: "kitchen",
        label: "Sample video",
        position: [1.4, 1.1, -0.8],
        videoSrc: SAMPLE_VIDEO_URL,
        videoTitle: "Sample overlay video (replace with your Premiere export)"
      },
      {
        id: "living",
        label: "Sample video",
        position: [-1.2, 1.0, 1.2],
        videoSrc: SAMPLE_VIDEO_URL,
        videoTitle: "Sample overlay video (replace with your Premiere export)"
      },
      {
        id: "detail",
        label: "Sample video",
        position: [0.2, 0.8, 0.2],
        videoSrc: SAMPLE_VIDEO_URL,
        videoTitle: "Sample overlay video (replace with your Premiere export)"
      }
    ],
    []
  );

  const [active, setActive] = useState<HotspotData | null>(null);

  return (
    <main className="relative h-dvh w-full overflow-hidden">
      <SceneCanvas hotspots={hotspots} onHotspotSelect={setActive} />

      {/* Top HUD */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10">
        <div className="mx-auto max-w-6xl px-5 pt-6">
          <div className="flex items-start justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.6)]" />
                Scrollytelling interior portfolio
              </div>
              <h1 className="mt-3 text-balance text-2xl font-semibold tracking-tight md:text-4xl">
                A cinematic walk through space, light, and material.
              </h1>
              <p className="mt-2 max-w-2xl text-pretty text-sm text-white/70 md:text-base">
                Scroll to orbit the design. Tap hotspots to play Premiere Pro videos layered over the
                scene.
              </p>
            </div>

            <div className="hidden md:block">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/70 backdrop-blur">
                <div className="font-medium text-white">Controls</div>
                <div className="mt-2 space-y-1">
                  <div>Scroll / swipe: move the camera</div>
                  <div>Click hotspots: play video</div>
                  <div>Esc: close video</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      {/* Bottom hint */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto max-w-6xl px-5 pb-6">
          <div className="flex items-center justify-between">
            <div className="text-xs text-white/60">
              Tip: add your Blender export at{" "}
              <span className="font-mono text-white/80">/public/model.glb</span> (otherwise a sample model loads)
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs text-white/60">
              <span className="h-8 w-5 rounded-full border border-white/20 bg-white/5 p-1">
                <span className="block h-2 w-full rounded-full bg-white/30" />
              </span>
              Scroll
            </div>
          </div>
        </div>
      </div>

      <VideoModal
        open={!!active}
        title={active?.videoTitle ?? ""}
        src={active?.videoSrc ?? ""}
        onClose={() => setActive(null)}
      />
    </main>
  );
}

