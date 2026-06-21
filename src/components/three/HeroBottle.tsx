"use client";

import { Suspense } from "react";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  PerspectiveCamera,
  Sparkles,
  View,
} from "@react-three/drei";

import { GltfBottle } from "./GltfBottle";
import { MODEL_PRIMARY, type Mood } from "@/data/perfumes";

// The hero shows the single most premium model — the transmission-glass flacon —
// suspended in a violet, volumetric atmosphere with a slow, weightless turn.
const HERO_MOOD: Mood = {
  tint: "#7a52c8",
  tintStrength: 0.4,
  light: "#9b6dff",
  env: "#6d49b5",
  envIntensity: 1.7,
  emissive: "#2a1550",
  emissiveIntensity: 0.22,
  rotation: 0,
  grade: { hue: 0, saturation: 0, brightness: 0, contrast: 0 },
};

export function HeroBottle({ className }: { className?: string }) {
  return (
    <View className={className}>
      <PerspectiveCamera makeDefault position={[0, 0.2, 9]} fov={30} />

      <ambientLight intensity={0.3} />
      <spotLight
        position={[4, 9, 7]}
        angle={0.4}
        penumbra={1}
        intensity={48}
        color="#fff3da"
        distance={45}
      />
      <pointLight position={[-6, 0, -3]} intensity={16} color="#7c4dff" />
      <pointLight position={[5, -2, 2]} intensity={8} color="#b89bff" />

      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={4}
          color="#fff6e2"
          position={[0, 5, 1]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[10, 10, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3.5}
          color="#8b5cff"
          position={[-5, 1, 1]}
          rotation={[0, Math.PI / 4, 0]}
          scale={[4, 9, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#ffffff"
          position={[0, 0, 6]}
          scale={[0.6, 7, 1]}
        />
      </Environment>

      <Float
        speed={1}
        rotationIntensity={0.22}
        floatIntensity={0.7}
        floatingRange={[-0.09, 0.09]}
      >
        <Suspense fallback={null}>
          <GltfBottle
            url={MODEL_PRIMARY}
            mood={HERO_MOOD}
            spin={0.16}
            fit={4.3}
            quality="high"
          />
        </Suspense>
      </Float>

      <Sparkles
        count={28}
        scale={[7, 9, 5]}
        size={2.6}
        speed={0.25}
        opacity={0.55}
        color="#cdb4ff"
      />

      <ContactShadows
        position={[0, -2.3, 0]}
        opacity={0.5}
        scale={11}
        blur={3}
        far={4.6}
        resolution={512}
        color="#000000"
      />
    </View>
  );
}
