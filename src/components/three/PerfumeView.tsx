"use client";

import { Suspense } from "react";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  PerspectiveCamera,
  View,
} from "@react-three/drei";

import { GltfBottle } from "./GltfBottle";
import type { Perfume } from "@/data/perfumes";

/**
 * A drei <View> that renders one fragrance into a tracked DOM slot via the
 * shared canvas. Lighting and environment are coloured by the fragrance's mood,
 * so two products built from the same GLB read as different scents.
 */
export function PerfumeView({
  perfume,
  hovered = false,
  className,
  fit = 3.7,
}: {
  perfume: Perfume;
  hovered?: boolean;
  className?: string;
  fit?: number;
}) {
  const { mood } = perfume;

  return (
    <View className={className}>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={30} />

      <ambientLight intensity={0.3} />
      <spotLight
        position={[5, 8, 6]}
        angle={0.45}
        penumbra={1}
        intensity={42}
        color="#fff3da"
        distance={40}
      />
      <pointLight position={[-6, -1, -4]} intensity={12} color={mood.light} />

      <Environment resolution={64} frames={1}>
        <Lightformer
          form="rect"
          intensity={4}
          color="#fff6e2"
          position={[0, 5, 1]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[8, 8, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3.2}
          color={mood.env}
          position={[-5, 1.5, 1]}
          rotation={[0, Math.PI / 4, 0]}
          scale={[3, 8, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2}
          color="#ffffff"
          position={[0, 0, 5]}
          scale={[0.5, 6, 1]}
        />
      </Environment>

      <Float
        speed={1.3}
        rotationIntensity={0.18}
        floatIntensity={0.5}
        floatingRange={[-0.05, 0.05]}
      >
        <Suspense fallback={null}>
          <GltfBottle
            url={perfume.model}
            mood={mood}
            hovered={hovered}
            fit={fit}
            quality="low"
          />
        </Suspense>
      </Float>

      <ContactShadows
        position={[0, -2.1, 0]}
        opacity={0.45}
        scale={9}
        blur={2.8}
        far={4}
        resolution={256}
        frames={1}
        color="#000000"
      />
    </View>
  );
}
