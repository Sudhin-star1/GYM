"use client";

import { useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { FinishMaterial, EmberEmissive, SteelAccent } from "./materials";
import { useFlagship } from "../FlagshipContext";
import { lerp } from "../lib/tokens";

export function PowerRack() {
  const { finish, explodeRef } = useFlagship();
  const left = useRef<Group>(null);
  const right = useRef<Group>(null);
  const cross = useRef<Group>(null);
  const arms = useRef<Group>(null);
  const pulse = useRef(0.6);

  useFrame(({ clock }) => {
    const e = explodeRef.current;
    const gap = lerp(0.85, 1.35, e);
    if (left.current) left.current.position.x = -gap;
    if (right.current) right.current.position.x = gap;
    if (cross.current) {
      cross.current.position.y = lerp(2.55, 3.1, e);
      cross.current.scale.x = gap / 0.85;
    }
    if (arms.current) arms.current.position.y = lerp(0, -0.35, e);
    pulse.current = 0.55 + Math.sin(clock.elapsedTime * 2.4) * 0.55;
  });

  return (
    <group>
      <group ref={left}>
        <Upright finishId={finish} />
      </group>
      <group ref={right}>
        <Upright finishId={finish} />
      </group>

      <group ref={cross} position={[0, 2.55, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.8, 0.08, 0.08]} />
          <FinishMaterial finishId={finish} />
        </mesh>
      </group>

      <group ref={arms}>
        {([-0.35, 0.35] as const).map((x) => (
          <mesh key={x} castShadow position={[x, 0.95, 0.35]}>
            <boxGeometry args={[0.55, 0.05, 0.08]} />
            <SteelAccent />
          </mesh>
        ))}
      </group>

      <mesh castShadow position={[0, 1.45, 0.05]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.035, 0.035, 1.5, 24]} />
        <SteelAccent />
      </mesh>

      <PulseOrbs intensityRef={pulse} />

      <mesh receiveShadow position={[0, 0.02, 0.15]}>
        <boxGeometry args={[2.4, 0.04, 1.2]} />
        <meshStandardMaterial color="#141518" roughness={0.9} metalness={0.2} />
      </mesh>
    </group>
  );
}

function Upright({ finishId }: { finishId: ReturnType<typeof useFlagship>["finish"] }) {
  return (
    <group>
      <mesh castShadow position={[0, 1.35, 0]}>
        <boxGeometry args={[0.09, 2.7, 0.09]} />
        <FinishMaterial finishId={finishId} />
      </mesh>
      <mesh castShadow position={[0, 0.06, 0.35]}>
        <boxGeometry args={[0.14, 0.12, 0.9]} />
        <FinishMaterial finishId={finishId} />
      </mesh>
      {Array.from({ length: 10 }).map((_, i) => (
        <mesh key={i} position={[0.048, 0.45 + i * 0.2, 0]}>
          <boxGeometry args={[0.01, 0.03, 0.03]} />
          <meshStandardMaterial color="#0a0a0c" />
        </mesh>
      ))}
      <mesh position={[0, 1.2, 0.12]}>
        <boxGeometry args={[0.12, 0.05, 0.22]} />
        <SteelAccent />
      </mesh>
    </group>
  );
}

function PulseOrbs({ intensityRef }: { intensityRef: MutableRefObject<number> }) {
  const a = useRef<Group>(null);
  const b = useRef<Group>(null);
  useFrame(() => {
    const s = 0.9 + intensityRef.current * 0.15;
    a.current?.scale.setScalar(s);
    b.current?.scale.setScalar(s);
  });
  return (
    <>
      <group ref={a} position={[-0.55, 1.45, 0.05]}>
        <mesh>
          <sphereGeometry args={[0.045, 16, 16]} />
          <EmberEmissive intensity={1.4} />
        </mesh>
      </group>
      <group ref={b} position={[0.55, 1.45, 0.05]}>
        <mesh>
          <sphereGeometry args={[0.045, 16, 16]} />
          <EmberEmissive intensity={1.4} />
        </mesh>
      </group>
    </>
  );
}
