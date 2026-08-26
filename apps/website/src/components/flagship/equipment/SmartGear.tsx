"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { FinishMaterial, RubberGrip, SteelAccent, EmberEmissive } from "./materials";
import { useFlagship } from "../FlagshipContext";
import { lerp } from "../lib/tokens";

export function SmartDumbbell() {
  const { finish, explodeRef } = useFlagship();
  const left = useRef<Group>(null);
  const right = useRef<Group>(null);
  const sensor = useRef<Group>(null);

  useFrame(() => {
    const e = explodeRef.current;
    const gap = lerp(0.22, 0.45, e);
    if (left.current) left.current.position.x = -gap;
    if (right.current) right.current.position.x = gap;
    if (sensor.current) sensor.current.position.y = lerp(0, 0.28, e);
  });

  return (
    <group>
      <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.045, 0.045, 0.7, 32]} />
        <FinishMaterial finishId={finish} />
      </mesh>
      <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.05, 0.05, 0.28, 24]} />
        <RubberGrip />
      </mesh>

      <group ref={left}>
        <Plate finishId={finish} />
      </group>
      <group ref={right}>
        <Plate finishId={finish} />
      </group>

      <group ref={sensor}>
        <mesh castShadow>
          <boxGeometry args={[0.12, 0.06, 0.06]} />
          <SteelAccent />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <sphereGeometry args={[0.025, 16, 16]} />
          <EmberEmissive intensity={1.6} />
        </mesh>
      </group>
    </group>
  );
}

function Plate({ finishId }: { finishId: ReturnType<typeof useFlagship>["finish"] }) {
  return (
    <group>
      <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.18, 0.18, 0.08, 48]} />
        <FinishMaterial finishId={finishId} />
      </mesh>
      <mesh castShadow rotation={[0, 0, Math.PI / 2]} position={[0.06, 0, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.05, 40]} />
        <FinishMaterial finishId={finishId} />
      </mesh>
    </group>
  );
}

export function CardioRunner() {
  const { finish, explodeRef } = useFlagship();
  const deck = useRef<Group>(null);
  const console = useRef<Group>(null);

  useFrame(() => {
    const e = explodeRef.current;
    if (deck.current) deck.current.position.y = lerp(0, 0.35, e);
    if (console.current) console.current.position.y = lerp(0, 0.55, e);
  });

  return (
    <group>
      <group ref={deck}>
        <mesh castShadow position={[0, 0.18, 0]} receiveShadow>
          <boxGeometry args={[0.85, 0.08, 2.1]} />
          <FinishMaterial finishId={finish} />
        </mesh>
        <mesh castShadow position={[0, 0.23, 0]}>
          <boxGeometry args={[0.72, 0.02, 1.9]} />
          <meshStandardMaterial color="#1a1c20" roughness={0.85} />
        </mesh>
        {Array.from({ length: 8 }).map((_, i) => (
          <mesh key={i} position={[0, 0.245, -0.8 + i * 0.22]}>
            <boxGeometry args={[0.7, 0.005, 0.03]} />
            <meshStandardMaterial color="#2a2e34" />
          </mesh>
        ))}
      </group>

      {([-0.38, 0.38] as const).map((x) => (
        <mesh key={x} castShadow position={[x, 0.7, -0.85]}>
          <boxGeometry args={[0.05, 1.1, 0.05]} />
          <FinishMaterial finishId={finish} />
        </mesh>
      ))}

      <group ref={console} position={[0, 1.15, -0.9]}>
        <mesh castShadow>
          <boxGeometry args={[0.55, 0.12, 0.08]} />
          <FinishMaterial finishId={finish} />
        </mesh>
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[0.42, 0.08]} />
          <meshStandardMaterial color="#051018" emissive="#1ee0ff" emissiveIntensity={0.7} />
        </mesh>
      </group>

      <mesh castShadow position={[0, 0.08, 0.85]}>
        <boxGeometry args={[0.9, 0.16, 0.25]} />
        <FinishMaterial finishId={finish} />
      </mesh>
    </group>
  );
}
