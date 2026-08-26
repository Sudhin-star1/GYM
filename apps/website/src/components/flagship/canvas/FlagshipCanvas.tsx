"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { Suspense, useEffect, useState } from "react";
import { LightingRig } from "./LightingRig";
import { Effects } from "./Effects";
import { SceneManager } from "./SceneManager";
import { CanvasErrorBoundary } from "./CanvasErrorBoundary";
import { useFlagship } from "../FlagshipContext";
import type { QualityTier } from "../lib/tokens";

function InvalidateBridge() {
  const { invalidate } = useThree();
  const { invalidateRef } = useFlagship();

  useEffect(() => {
    invalidateRef.current = invalidate;
    return () => {
      invalidateRef.current = null;
    };
  }, [invalidate, invalidateRef]);

  return null;
}

function nextLower(q: QualityTier): QualityTier {
  if (q === "high") return "medium";
  return "low";
}

function nextHigher(q: QualityTier): QualityTier {
  if (q === "low") return "medium";
  return "high";
}

function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px), (pointer: coarse)");
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return mobile;
}

export function FlagshipCanvas() {
  const { setQuality, quality } = useFlagship();
  const mobile = useIsMobile();

  useEffect(() => {
    if (mobile) setQuality("low");
  }, [mobile, setQuality]);

  return (
    <CanvasErrorBoundary>
      <Canvas
        className="h-full w-full"
        style={{ touchAction: "pan-y" }}
        shadows={!mobile && quality !== "low"}
        dpr={mobile || quality === "low" ? [1, 1.1] : quality === "medium" ? [1, 1.4] : [1, 1.65]}
        gl={{
          antialias: !mobile && quality !== "low",
          alpha: false,
          powerPreference: mobile || quality === "low" ? "low-power" : "high-performance",
          stencil: false,
          failIfMajorPerformanceCaveat: false,
        }}
        camera={{
          position: [0.2, 1.2, mobile ? 4.4 : 3.8],
          fov: mobile ? 48 : 40,
          near: 0.05,
          far: 80,
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
          });
        }}
      >
        <Suspense fallback={null}>
          <InvalidateBridge />
          <LightingRig />
          <SceneManager />
          {!mobile ? <Effects /> : null}
          <PerformanceMonitor
            onDecline={() => setQuality((q) => nextLower(q))}
            onIncline={() => {
              if (!mobile) setQuality((q) => nextHigher(q));
            }}
            flipflops={3}
            factor={0.85}
          />
        </Suspense>
      </Canvas>
    </CanvasErrorBoundary>
  );
}
