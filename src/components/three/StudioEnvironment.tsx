"use client";

import { Environment, Lightformer } from "@react-three/drei";

/**
 * A photographic studio built from light cards (Lightformers) rather than an
 * external HDRI — fully self-contained (no network asset) and baked once
 * (frames={1}) so it never re-renders the cubemap per frame. The bottle's own
 * rotation moves the reflections across it.
 */
export function StudioEnvironment() {
  return (
    <Environment resolution={128} frames={1}>
      <color attach="background" args={["#050403"]} />
      {/* Key softbox overhead */}
      <Lightformer
        form="rect"
        intensity={5}
        color="#fff6e2"
        position={[0, 5, 1]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[8, 8, 1]}
      />
      {/* Warm gold rim, camera-left */}
      <Lightformer
        form="rect"
        intensity={3.5}
        color="#d9b063"
        position={[-5, 1.5, 1]}
        rotation={[0, Math.PI / 4, 0]}
        scale={[3, 8, 1]}
      />
      {/* Cool counter-rim, camera-right */}
      <Lightformer
        form="rect"
        intensity={2.5}
        color="#9fb4ff"
        position={[5, 0.5, 1]}
        rotation={[0, -Math.PI / 4, 0]}
        scale={[3, 8, 1]}
      />
      {/* Bright front strip for vertical streak highlights on the glass */}
      <Lightformer
        form="rect"
        intensity={2}
        color="#ffffff"
        position={[0, 0, 5]}
        scale={[0.6, 6, 1]}
      />
      {/* Soft ground bounce */}
      <Lightformer
        form="ring"
        intensity={1.4}
        color="#e8d3a0"
        position={[0, -4, 3]}
        scale={6}
      />
    </Environment>
  );
}
