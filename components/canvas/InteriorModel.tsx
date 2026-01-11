"use client";

import { useEffect, useState } from "react";
import { Center, Float, MeshReflectorMaterial, RoundedBox } from "@react-three/drei";
import { GLBModel } from "@/components/canvas/GLBModel";
import { SAMPLE_MODEL_URL } from "@/components/sampleAssets";

export function InteriorModel() {
  const [available, setAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetch("/model.glb", { method: "HEAD" })
      .then((res) => {
        if (!cancelled) setAvailable(res.ok);
      })
      .catch(() => {
        if (!cancelled) setAvailable(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (available) {
    return (
      <Center>
        <GLBModel url="/model.glb" />
      </Center>
    );
  }

  if (available === null) {
    // While checking local asset availability, keep a lightweight placeholder.
    return <PlaceholderInterior checking />;
  }

  // If `public/model.glb` doesn't exist yet, load a small sample model from the internet.
  return (
    <Center>
      <GLBModel url={SAMPLE_MODEL_URL} scale={2.2} rotation={[0, Math.PI, 0]} />
    </Center>
  );
}

function PlaceholderInterior({ checking }: { checking: boolean }) {
  return (
    <group>
      <Center position={[0, -0.6, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[14, 14]} />
          <MeshReflectorMaterial
            blur={[300, 80]}
            resolution={1024}
            mixBlur={1}
            mixStrength={24}
            roughness={0.85}
            depthScale={1.2}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#0b1020"
            metalness={0.12}
          />
        </mesh>
      </Center>

      <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.35}>
        <Center position={[0, 0.5, 0]}>
          <group>
            <RoundedBox args={[3.2, 1.8, 2.6]} radius={0.12} smoothness={8} castShadow>
              <meshStandardMaterial color="#101a2c" roughness={0.35} metalness={0.2} />
            </RoundedBox>
            <RoundedBox args={[1.7, 0.18, 1.2]} radius={0.08} smoothness={8} position={[0.35, -0.65, 0]} castShadow>
              <meshStandardMaterial color="#0f172a" roughness={0.55} metalness={0.15} />
            </RoundedBox>
            <mesh position={[-1.2, 0.4, 1.15]} castShadow>
              <sphereGeometry args={[0.12, 24, 24]} />
              <meshStandardMaterial
                emissive="#34d399"
                emissiveIntensity={checking ? 1.1 : 0.55}
                color="#0b1020"
              />
            </mesh>
          </group>
        </Center>
      </Float>
    </group>
  );
}

