"use client";

import { ContactShadows } from "@react-three/drei";
import { useFlagship } from "../FlagshipContext";

/**
 * Local studio lights only.
 * Do NOT use <Environment preset="..." /> — those HDR files are fetched from a CDN
 * and crash the page when offline (empty_warehouse_01_1k.hdr).
 */
export function LightingRig() {
  const { quality } = useFlagship();
  const high = quality === "high";
  const low = quality === "low";

  return (
    <>
      <color attach="background" args={["#070709"]} />
      <fog attach="fog" args={["#070709", 10, low ? 20 : 28]} />

      <ambientLight intensity={0.48} />
      <hemisphereLight color="#fff2e0" groundColor="#1a0804" intensity={0.6} />

      <directionalLight
        castShadow={!low}
        position={[5.5, 8, 3]}
        intensity={2.15}
        color="#fff5e8"
        shadow-mapSize={[high ? 2048 : 1024, high ? 2048 : 1024]}
        shadow-bias={-0.0002}
      />
      <directionalLight position={[-3.5, 4, -2]} intensity={0.7} color="#FFB800" />
      <spotLight
        position={[-4, 6, 2]}
        angle={0.45}
        penumbra={0.55}
        intensity={2.5}
        color="#FFB800"
        castShadow={!low}
      />
      <pointLight position={[2.5, 2.2, -2]} intensity={1.7} color="#FF3E00" distance={12} />
      <pointLight position={[-2.5, 1.8, 2.5]} intensity={0.75} color="#FFB800" distance={10} />
      <pointLight position={[0, 3.5, 4]} intensity={0.5} color="#F3F4F6" distance={14} />

      {!low && (
        <ContactShadows
          position={[0, -0.01, 0]}
          opacity={0.65}
          scale={14}
          blur={2.2}
          far={6}
        />
      )}
    </>
  );
}
