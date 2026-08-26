"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useFlagship } from "../FlagshipContext";
import { STORY, lerp, segmentProgress, smoothstep } from "../lib/tokens";
import { OlympicBarbell } from "../equipment/OlympicBarbell";
import { PowerRack } from "../equipment/PowerRack";
import { SmartDumbbell, CardioRunner } from "../equipment/SmartGear";
import { GymFloorLayout } from "../equipment/GymFloorLayout";

/**
 * GSAP/Lenis write scroll into refs; this manager only reads them in useFrame.
 * Pair with Canvas frameloop="demand" + invalidate() from scroll.
 */
export function SceneManager() {
  const { progressRef, showroomRef, parallaxRef, finish } = useFlagship();

  const bar = useRef<THREE.Group>(null);
  const rack = useRef<THREE.Group>(null);
  const showroom = useRef<THREE.Group>(null);
  const floor = useRef<THREE.Group>(null);
  const look = useRef(new THREE.Vector3());
  const camPos = useRef(new THREE.Vector3(0, 1.2, 4.2));
  const tmp = useRef(new THREE.Vector3());

  useFrame(({ camera, clock }) => {
    const p = progressRef.current;
    const craft = smoothstep(segmentProgress(p, STORY.craft));
    const machinery = smoothstep(segmentProgress(p, STORY.machinery));
    const hud = smoothstep(segmentProgress(p, STORY.hud));
    const show = smoothstep(segmentProgress(p, STORY.showroom));
    const claim = smoothstep(segmentProgress(p, STORY.claim));
    const hero = 1 - craft;

    const px = parallaxRef.current.x;
    const py = parallaxRef.current.y;
    const t = clock.elapsedTime;

    const c1 = { x: 0.15 + px * 0.4, y: 1.15 + py * 0.22, z: 3.7 };
    const c2 = { x: 0.85 + px * 0.08, y: 0.5, z: 1.25 };
    const c3 = { x: -1.7, y: 1.55, z: 4.1 };
    const c4 = { x: 0.15, y: 1.75, z: 5.1 };
    const c5 = {
      x: lerp(2.6, -2.6, showroomRef.current),
      y: 1.35,
      z: 4.5,
    };
    const c6 = { x: 0.15, y: 3.5, z: 9.8 };

    let cx = c1.x;
    let cy = c1.y;
    let cz = c1.z;
    let lx = px * 0.25;
    let ly = 0.25;
    let lz = 0;

    if (p < STORY.craft[1]) {
      cx = lerp(c1.x, c2.x, craft);
      cy = lerp(c1.y, c2.y, craft);
      cz = lerp(c1.z, c2.z, craft);
      ly = lerp(0.25, 0.04, craft);
    } else if (p < STORY.machinery[1]) {
      cx = lerp(c2.x, c3.x, machinery);
      cy = lerp(c2.y, c3.y, machinery);
      cz = lerp(c2.z, c3.z, machinery);
      lx = lerp(0, -1.5, machinery);
      ly = lerp(0.04, 1.15, machinery);
      lz = lerp(0, -0.35, machinery);
    } else if (p < STORY.hud[1]) {
      cx = lerp(c3.x, c4.x, hud);
      cy = lerp(c3.y, c4.y, hud);
      cz = lerp(c3.z, c4.z, hud);
      lx = lerp(-1.5, 0, hud);
      ly = lerp(1.15, 1.35, hud);
    } else if (p < STORY.showroom[1]) {
      cx = lerp(c4.x, c5.x, show);
      cy = lerp(c4.y, c5.y, show);
      cz = lerp(c4.z, c5.z, show);
      lx = lerp(0, c5.x * 0.25, show);
      ly = 0.85;
      lz = -0.45;
    } else {
      cx = lerp(c5.x, c6.x, claim);
      cy = lerp(c5.y, c6.y, claim);
      cz = lerp(c5.z, c6.z, claim);
      lx = 0;
      ly = 0.35;
      lz = -1.1;
    }

    camPos.current.lerp(tmp.current.set(cx, cy, cz), 0.12);
    look.current.lerp(tmp.current.set(lx, ly, lz), 0.12);
    camera.position.copy(camPos.current);
    camera.lookAt(look.current);

    if (bar.current) {
      const floatY = Math.sin(t * 0.7) * 0.06 * hero;
      bar.current.rotation.y = t * 0.12 * hero + px * 0.3;
      bar.current.rotation.x = py * 0.18 + craft * 0.4;
      bar.current.position.set(
        lerp(0, -0.15, machinery),
        lerp(0.95 + floatY, 1.35, machinery),
        lerp(0, -0.7, machinery),
      );
      const barScale = Math.max(lerp(1, 0.001, smoothstep(machinery)), 0.001);
      bar.current.scale.setScalar(barScale);
      bar.current.visible = barScale > 0.02;
    }

    if (rack.current) {
      const appear = smoothstep(machinery);
      const fade = 1 - smoothstep(show) * 0.97;
      const s = Math.max(appear * fade, 0.001);
      rack.current.visible = s > 0.03;
      rack.current.scale.setScalar(s);
      rack.current.position.set(-1.55, 0, -0.55);
      rack.current.rotation.y = lerp(0.35, 0.12, hud) + px * 0.04;
    }

    if (showroom.current) {
      const a = smoothstep(show) * (1 - claim * 0.9);
      showroom.current.visible = a > 0.04;
      showroom.current.position.y = lerp(-2.2, 0, a);
      showroom.current.position.x = lerp(0, -6.2, showroomRef.current);
    }

    if (floor.current) {
      const a = smoothstep(claim);
      floor.current.visible = a > 0.04;
      floor.current.position.y = lerp(-1.8, 0, a);
    }
  });

  return (
    <group>
      <group ref={bar}>
        <OlympicBarbell finishId={finish} craft={0} />
      </group>

      <group ref={rack}>
        <PowerRack />
      </group>

      <group ref={showroom}>
        <group position={[-2.3, 0.4, 0]}>
          <SmartDumbbell />
        </group>
        <group position={[0.35, 0, -0.15]}>
          <PowerRack />
        </group>
        <group position={[3.3, 0, 0]}>
          <CardioRunner />
        </group>
      </group>

      <group ref={floor}>
        <GymFloorLayout finishId={finish} />
      </group>
    </group>
  );
}
