"use client";

import { FINISHES, type FinishId } from "../lib/tokens";

export function FinishMaterial({
  finishId,
  wireframe = false,
}: {
  finishId: FinishId;
  wireframe?: boolean;
}) {
  const f = FINISHES[finishId];
  return (
    <meshPhysicalMaterial
      color={f.color}
      metalness={f.metalness}
      roughness={f.roughness}
      clearcoat={f.clearcoat}
      clearcoatRoughness={f.clearcoatRoughness}
      envMapIntensity={f.envMapIntensity}
      wireframe={wireframe}
      reflectivity={1}
    />
  );
}

export function SteelAccent() {
  return (
    <meshPhysicalMaterial
      color="#FFB800"
      metalness={1}
      roughness={0.16}
      clearcoat={0.6}
      clearcoatRoughness={0.1}
      envMapIntensity={1.5}
      emissive="#FF3E00"
      emissiveIntensity={0.15}
    />
  );
}

export function RubberGrip() {
  return (
    <meshStandardMaterial color="#1a1a1e" roughness={0.9} metalness={0.08} />
  );
}

/** Magma glow for rings, joints, indicators — feeds Bloom at low threshold. */
export function LavaEmissive({ intensity = 2.2 }: { intensity?: number }) {
  return (
    <meshStandardMaterial
      color="#FF3E00"
      emissive="#FF3E00"
      emissiveIntensity={intensity}
      roughness={0.35}
      metalness={0.15}
      toneMapped={false}
    />
  );
}

/** @deprecated use LavaEmissive */
export function EmberEmissive({ intensity = 2.2 }: { intensity?: number }) {
  return <LavaEmissive intensity={intensity} />;
}
