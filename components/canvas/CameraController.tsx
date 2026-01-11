"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import gsap from "gsap";
import * as THREE from "three";

type CameraStop = {
  t: number; // 0..1
  theta: number; // radians
  radius: number;
  y: number;
};

const STOPS: CameraStop[] = [
  { t: 0.0, theta: 0.15 * Math.PI * 2, radius: 9.2, y: 2.2 },
  { t: 0.2, theta: 0.32 * Math.PI * 2, radius: 8.4, y: 2.1 },
  { t: 0.5, theta: 0.62 * Math.PI * 2, radius: 10.6, y: 2.0 },
  { t: 0.8, theta: 0.86 * Math.PI * 2, radius: 9.4, y: 2.35 },
  { t: 1.0, theta: 1.05 * Math.PI * 2, radius: 8.8, y: 2.25 }
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function sampleStops(offset01: number) {
  const t = THREE.MathUtils.clamp(offset01, 0, 1);

  let a = STOPS[0];
  let b = STOPS[STOPS.length - 1];
  for (let i = 0; i < STOPS.length - 1; i++) {
    const cur = STOPS[i]!;
    const next = STOPS[i + 1]!;
    if (t >= cur.t && t <= next.t) {
      a = cur;
      b = next;
      break;
    }
  }

  const segT = a.t === b.t ? 0 : (t - a.t) / (b.t - a.t);
  return {
    theta: lerp(a.theta, b.theta, segT),
    radius: lerp(a.radius, b.radius, segT),
    y: lerp(a.y, b.y, segT)
  };
}

export function CameraController() {
  const scroll = useScroll();
  const { camera } = useThree();

  const lookAt = useRef(new THREE.Vector3(0, 1.1, 0));
  const focus = useRef(new THREE.Vector3(0, 1.1, 0));
  const targetPos = useMemo(() => new THREE.Vector3(), []);

  const quickTo = useRef<{
    x: (v: number) => void;
    y: (v: number) => void;
    z: (v: number) => void;
  } | null>(null);

  useEffect(() => {
    quickTo.current = {
      x: gsap.quickTo(camera.position, "x", { duration: 0.75, ease: "power3.out" }),
      y: gsap.quickTo(camera.position, "y", { duration: 0.75, ease: "power3.out" }),
      z: gsap.quickTo(camera.position, "z", { duration: 0.75, ease: "power3.out" })
    };
  }, [camera]);

  useFrame((_state, delta) => {
    const { theta, radius, y } = sampleStops(scroll.offset);

    targetPos.set(Math.sin(theta) * radius, y, Math.cos(theta) * radius);
    quickTo.current?.x(targetPos.x);
    quickTo.current?.y(targetPos.y);
    quickTo.current?.z(targetPos.z);

    // Subtle focus drift to keep the tour feeling alive.
    focus.current.set(0, 1.05 + Math.sin(scroll.offset * Math.PI * 2) * 0.08, 0);
    lookAt.current.lerp(focus.current, 1 - Math.pow(0.001, delta)); // framerate-independent smoothing
    camera.lookAt(lookAt.current);
  });

  return null;
}

