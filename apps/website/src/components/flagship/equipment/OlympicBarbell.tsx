"use client";

import { useMemo } from "react";
import { FinishMaterial, RubberGrip, SteelAccent, LavaEmissive } from "./materials";
import type { FinishId } from "../lib/tokens";

/** High-end Olympic barbell — procedural stand-in for a Draco GLTF. */
export function OlympicBarbell({
  finishId,
  craft = 0,
  wireframe = false,
}: {
  finishId: FinishId;
  craft?: number;
  wireframe?: boolean;
}) {
  const knurl = useMemo(() => Array.from({ length: 18 }, (_, i) => i), []);
  const plateScale = 1 + craft * 0.08;

  return (
    <group>
      <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.032, 0.032, 2.2, 48]} />
        <FinishMaterial finishId={finishId} wireframe={wireframe} />
      </mesh>

      {knurl.map((i) => {
        const x = -0.55 + i * 0.065;
        return (
          <mesh key={i} castShadow position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.0335, 0.0335, 0.028, 32]} />
            <meshPhysicalMaterial
              color="#FFB800"
              metalness={1}
              roughness={0.35 - craft * 0.15}
              clearcoat={0.35}
              emissive="#FF3E00"
              emissiveIntensity={0.2}
              wireframe={wireframe}
            />
          </mesh>
        );
      })}

      {([-1, 1] as const).map((side) => (
        <group key={side} position={[side * 0.95, 0, 0]}>
          <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.045, 0.045, 0.35, 32]} />
            <SteelAccent />
          </mesh>
          {[0.12, 0.2, 0.27].map((r, idx) => (
            <group key={r}>
              <mesh
                castShadow
                position={[side * (0.08 + idx * 0.07), 0, 0]}
                rotation={[0, 0, Math.PI / 2]}
                scale={[1, plateScale, 1]}
              >
                <cylinderGeometry args={[r, r, 0.045, 64]} />
                <FinishMaterial finishId={finishId} wireframe={wireframe} />
              </mesh>
              <mesh
                position={[side * (0.08 + idx * 0.07), 0, 0]}
                rotation={[0, 0, Math.PI / 2]}
              >
                <torusGeometry args={[r * 0.92, 0.008, 8, 48]} />
                <LavaEmissive intensity={2.4} />
              </mesh>
            </group>
          ))}
          <mesh castShadow position={[side * 0.08, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.06, 0.01, 12, 48]} />
            <LavaEmissive intensity={1.8} />
          </mesh>
        </group>
      ))}

      <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.034, 0.034, 0.42, 32]} />
        <RubberGrip />
      </mesh>
    </group>
  );
}
