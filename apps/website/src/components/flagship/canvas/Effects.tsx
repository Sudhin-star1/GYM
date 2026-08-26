"use client";

import {
  EffectComposer,
  Bloom,
  ChromaticAberration,
  Vignette,
} from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { useFlagship } from "../FlagshipContext";

export function Effects() {
  const { quality } = useFlagship();
  if (quality === "low") return null;

  return (
    <EffectComposer multisampling={quality === "high" ? 2 : 0} enableNormalPass={false}>
      <Bloom
        intensity={quality === "high" ? 1.15 : 0.75}
        luminanceThreshold={0.2}
        luminanceSmoothing={0.35}
        mipmapBlur
      />
      {quality === "high" ? (
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={[0.00025, 0.0004]}
        />
      ) : null}
      <Vignette eskil={false} offset={0.18} darkness={0.55} />
    </EffectComposer>
  );
}
