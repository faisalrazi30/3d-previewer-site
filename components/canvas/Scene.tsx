"use client";

import { Suspense } from "react";
import { ContactShadows, Environment } from "@react-three/drei";
import type { HotspotData } from "@/components/PortfolioExperience";
import { CameraController } from "@/components/canvas/CameraController";
import { Hotspot } from "@/components/canvas/Hotspot";
import { InteriorModel } from "@/components/canvas/InteriorModel";
import { Loader } from "@/components/ui/Loader";

export function Scene({
  hotspots,
  onHotspotSelect
}: {
  hotspots: HotspotData[];
  onHotspotSelect: (hotspot: HotspotData) => void;
}) {
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight
        castShadow
        position={[4, 6, 2]}
        intensity={1.2}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      <Environment preset="apartment" />
      <ContactShadows position={[0, -0.9, 0]} opacity={0.35} blur={1.2} far={12} />

      <CameraController />

      <Suspense fallback={<Loader />}>
        <group>
          <InteriorModel />

          {hotspots.map((h) => (
            <Hotspot
              key={h.id}
              position={h.position}
              label={h.label}
              onClick={() => onHotspotSelect(h)}
            />
          ))}
        </group>
      </Suspense>
    </>
  );
}

