"use client";

import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, Preload, View } from "@react-three/drei";
import * as THREE from "three";

import { useIsMobile } from "@/hooks/useMediaQuery";

/**
 * One fixed, transparent canvas for the whole boutique. Every <View> scattered
 * through the page (hero atmosphere, collection bottles, discovery) is tunnelled
 * here and scissored to its tracked DOM slot — a single WebGL context drives the
 * entire multi-bottle experience. pointer-events stay off; hover is DOM-driven.
 */
export default function SharedCanvasInner() {
  const isMobile = useIsMobile();

  return (
    <Canvas
      shadows={false}
      dpr={isMobile ? [1, 1.25] : [1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
      style={{ position: "absolute", inset: 0 }}
    >
      <View.Port />
      <AdaptiveDpr pixelated />
      <Preload all />
    </Canvas>
  );
}
