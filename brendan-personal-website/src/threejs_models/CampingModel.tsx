// src/threejs_models/CampingModel.tsx
import { useRef, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { Mesh, type Group, type Material } from "three";

export default function CampingModel({ wireframe = false }) {
  const campingRef = useRef<Group>(null);
  const { scene } = useGLTF("/assets/low_poly_forest_campfire/scene.gltf");

  // Clone the scene once
  const clonedScene = useMemo(() => scene.clone(), [scene]);

  // Wireframe toggling
  useEffect(() => {
    clonedScene.traverse((child) => {
      if (!(child instanceof Mesh) || !child.material) return;
      const material: Material | Material[] = child.material;
      if (!Array.isArray(material) && "wireframe" in material) {
        const copy = material.clone();
        copy.wireframe = wireframe;
        child.material = copy;
      }
    });
  }, [clonedScene, wireframe]);

  // Bob up and down
  useFrame(({ clock }) => {
    if (campingRef.current) {
      const t = clock.getElapsedTime();
      const amplitude = 0.3; // vertical range
      const speed = 0.3; // cycles per second
      campingRef.current.position.y = Math.sin(t * speed) * amplitude;
    }
  });

  const scale = 0.5;

  return (
    <primitive
      ref={campingRef}
      object={clonedScene}
      scale={[scale, scale, scale]}
      rotation={[0, 0, 0]}
      position={[0, 0, 0]}
    />
  );
}

// Pre-load the model
useGLTF.preload("/assets/low_poly_forest_campfire/scene.gltf");
