"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float } from "@react-three/drei";
import {
  Bloom,
  BrightnessContrast,
  EffectComposer,
  HueSaturation,
  SMAA,
  Vignette,
} from "@react-three/postprocessing";
import * as THREE from "three";

import { GltfBottle } from "./GltfBottle";
import { StudioEnvironment } from "./StudioEnvironment";
import type { Perfume } from "@/data/perfumes";

/** Cinematic dolly-in on open + feather-light pointer parallax. */
function CameraIntro({ azimuth }: { azimuth: number }) {
  const t = useRef(0);
  const baseX = Math.sin(azimuth) * 1.1;
  const baseY = 0.25;
  const baseZ = 7.8;

  useFrame((state, delta) => {
    t.current = Math.min(1, t.current + delta * 0.9);
    const e = 1 - Math.pow(1 - t.current, 3); // easeOutCubic
    const { camera, pointer } = state;
    const dt = Math.min(delta, 1 / 30);

    const targetX = baseX + pointer.x * 0.7;
    const targetY = baseY + pointer.y * 0.5;
    const targetZ = THREE.MathUtils.lerp(baseZ + 3.5, baseZ, e);

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 4, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 4, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 4, dt);
    camera.lookAt(0, 0.1, 0);
  });

  return null;
}

/**
 * Focused, hero-grade render of one fragrance for the preview modal — its own
 * canvas so the heavy transmission pass, bloom and per-product colour grade
 * only run while open.
 */
export default function PreviewScene({
  perfume,
  postfx = true,
}: {
  perfume: Perfume;
  postfx?: boolean;
}) {
  const { mood } = perfume;

  return (
    <Canvas
      shadows
      dpr={[1, 1.9]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0.25, 11], fov: 30 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.1;
      }}
    >
      <StudioEnvironment />

      <spotLight
        position={[5, 9, 7]}
        angle={0.38}
        penumbra={1}
        intensity={55}
        color="#fff3da"
        distance={40}
      />
      <pointLight position={[-7, -2, -5]} intensity={13} color={mood.light} />
      <pointLight position={[4, 2, 6]} intensity={5} color={mood.env} />

      <Float
        speed={1.1}
        rotationIntensity={0.16}
        floatIntensity={0.45}
        floatingRange={[-0.05, 0.05]}
      >
        <Suspense fallback={null}>
          <GltfBottle
            url={perfume.model}
            mood={mood}
            spin={0.4}
            fit={4}
            quality="high"
          />
        </Suspense>
      </Float>

      <ContactShadows
        position={[0, -2.1, 0]}
        opacity={0.6}
        scale={11}
        blur={2.8}
        far={4.6}
        resolution={512}
        color="#000000"
      />

      <CameraIntro azimuth={mood.rotation} />

      {postfx && (
        <EffectComposer multisampling={0} enableNormalPass={false}>
          <Bloom
            intensity={0.7}
            luminanceThreshold={0.6}
            luminanceSmoothing={0.25}
            mipmapBlur
            radius={0.6}
          />
          <HueSaturation hue={mood.grade.hue} saturation={mood.grade.saturation} />
          <BrightnessContrast
            brightness={mood.grade.brightness}
            contrast={mood.grade.contrast}
          />
          <Vignette eskil={false} offset={0.3} darkness={0.82} />
          <SMAA />
        </EffectComposer>
      )}
    </Canvas>
  );
}
