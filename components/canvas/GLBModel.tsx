"use client";

import { useEffect } from "react";
import { useGLTF } from "@react-three/drei";
import type { ThreeElements } from "@react-three/fiber";
import * as THREE from "three";
import { SAMPLE_MODEL_URL } from "@/components/sampleAssets";

export function GLBModel({
  url,
  ...props
}: {
  url: string;
} & ThreeElements["group"]) {
  // Second arg enables Draco decoding (CDN-based decoder by default).
  const gltf = useGLTF(url, true);

  useEffect(() => {
    gltf.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
  }, [gltf.scene]);

  return <primitive object={gltf.scene} {...props} />;
}

useGLTF.preload("/model.glb");
useGLTF.preload(SAMPLE_MODEL_URL);

