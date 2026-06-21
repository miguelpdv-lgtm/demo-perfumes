"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Center, Resize, useGLTF } from "@react-three/drei";
import * as THREE from "three";

import { MODEL_PRIMARY, MODEL_SECONDARY, type Mood } from "@/data/perfumes";

/**
 * Renders one of the two shared GLB flacons, re-skinned per fragrance via a
 * {@link Mood}: the materials are cloned and re-tinted (liquid colour), their
 * reflection strength and inner glow adjusted, and the bottle is turned to a
 * different facet — so the same geometry reads as a distinct product.
 *
 * Each instance deep-clones the model + its materials, so the same GLB can live
 * in the grid, discovery panel and preview modal at once without conflict.
 */
export function GltfBottle({
  url,
  mood,
  hovered = false,
  spin = 0.3,
  fit = 3.7,
  quality = "low",
}: {
  url: string;
  mood: Mood;
  hovered?: boolean;
  spin?: number;
  fit?: number;
  quality?: "low" | "high";
}) {
  const { scene } = useGLTF(url);
  const root = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);

  const model = useMemo(() => {
    const clone = scene.clone(true);
    const tint = new THREE.Color(mood.tint);
    const emissive = mood.emissive ? new THREE.Color(mood.emissive) : null;
    const lowQuality = quality === "low";

    clone.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh || !mesh.material) return;
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      mesh.material = mats.map((m) => {
        const mat = m.clone() as THREE.MeshPhysicalMaterial;
        if (mat.color) mat.color.lerp(tint, mood.tintStrength);
        if ("envMapIntensity" in mat) mat.envMapIntensity = mood.envIntensity;
        if (emissive && mat.emissive) {
          mat.emissive.copy(emissive);
          mat.emissiveIntensity = mood.emissiveIntensity ?? 0.1;
        }
        // Grid/discovery: drop the expensive transmission pass — the bottle
        // reads as polished tinted glass via reflections only. Real refraction
        // is reserved for the hero and the focus modal (one bottle at a time).
        if (lowQuality && "transmission" in mat && mat.transmission > 0) {
          mat.transmission = 0;
          mat.thickness = 0;
          mat.transparent = false;
          mat.opacity = 1;
          mat.roughness = Math.min(mat.roughness ?? 0.2, 0.25);
        }
        mat.needsUpdate = true;
        return mat;
      });
      if (Array.isArray(mesh.material) && mesh.material.length === 1) {
        mesh.material = mesh.material[0];
      }
    });
    return clone;
  }, [scene, mood, quality]);

  useFrame((_state, delta) => {
    const dt = Math.min(delta, 1 / 30);
    if (inner.current) {
      inner.current.rotation.y += dt * (hovered ? spin + 0.6 : spin);
    }
    if (root.current) {
      const target = hovered ? 1.06 : 1;
      const next = THREE.MathUtils.damp(root.current.scale.x, target, 6, dt);
      root.current.scale.setScalar(next);
    }
  });

  return (
    <group ref={root} dispose={null}>
      <group scale={fit}>
        <group ref={inner} rotation={[0, mood.rotation, 0]}>
          <Center>
            <Resize>
              <primitive object={model} />
            </Resize>
          </Center>
        </group>
      </group>
    </group>
  );
}

useGLTF.preload(MODEL_PRIMARY);
useGLTF.preload(MODEL_SECONDARY);
