"use client";

import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, AdaptiveEvents, Preload, ScrollControls } from "@react-three/drei";
import type { HotspotData } from "@/components/PortfolioExperience";
import { Scene } from "@/components/canvas/Scene";

export function SceneCanvas({
  hotspots,
  onHotspotSelect
}: {
  hotspots: HotspotData[];
  onHotspotSelect: (hotspot: HotspotData) => void;
}) {
  return (
    <div className="absolute inset-0">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ fov: 45, position: [0, 2.2, 9] }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />

        <ScrollControls pages={5} damping={0.2}>
          <Scene hotspots={hotspots} onHotspotSelect={onHotspotSelect} />
        </ScrollControls>

        <Preload all />
      </Canvas>
    </div>
  );
}

