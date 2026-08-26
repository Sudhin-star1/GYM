"use client";

import { Instances, Instance } from "@react-three/drei";
import { FinishMaterial } from "./materials";
import type { FinishId } from "../lib/tokens";

export function GymFloorLayout({
  finishId,
  visible = 1,
}: {
  finishId: FinishId;
  visible?: number;
}) {
  const plates: Array<[number, number, number]> = [];
  for (let x = -4; x <= 4; x += 2) {
    for (let z = -3; z <= 3; z += 2) {
      plates.push([x * 0.55, 0.02, z * 0.55]);
    }
  }

  return (
    <group visible={visible > 0.05} scale={[visible, visible, visible]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, 0]}>
        <planeGeometry args={[16, 12]} />
        <meshStandardMaterial color="#0c0d10" roughness={0.95} metalness={0.1} />
      </mesh>

      <Instances limit={plates.length} range={plates.length}>
        <boxGeometry args={[0.95, 0.04, 0.95]} />
        <meshStandardMaterial color="#15171c" roughness={0.88} metalness={0.15} />
        {plates.map((p, i) => (
          <Instance key={i} position={p} />
        ))}
      </Instances>

      {/* feature racks silhouette */}
      <mesh position={[-3.2, 1.1, -2]} castShadow>
        <boxGeometry args={[0.08, 2.2, 0.08]} />
        <FinishMaterial finishId={finishId} />
      </mesh>
      <mesh position={[-2.4, 1.1, -2]} castShadow>
        <boxGeometry args={[0.08, 2.2, 0.08]} />
        <FinishMaterial finishId={finishId} />
      </mesh>
      <mesh position={[-2.8, 2.15, -2]} castShadow>
        <boxGeometry args={[0.9, 0.06, 0.06]} />
        <FinishMaterial finishId={finishId} />
      </mesh>

      <mesh position={[3, 0.55, -1.5]} castShadow>
        <boxGeometry args={[1.2, 1.1, 0.7]} />
        <FinishMaterial finishId={finishId} />
      </mesh>
    </group>
  );
}
