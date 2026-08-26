"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { useFlagship } from "../FlagshipContext";

export function useExplodeTween() {
  const { explode, explodeRef, invalidateRef } = useFlagship();

  useLayoutEffect(() => {
    const proxy = { v: explodeRef.current };
    const tween = gsap.to(proxy, {
      v: explode ? 1 : 0,
      duration: 1.1,
      ease: "power3.inOut",
      onUpdate: () => {
        explodeRef.current = proxy.v;
        invalidateRef.current?.();
      },
    });
    return () => {
      tween.kill();
    };
  }, [explode, explodeRef, invalidateRef]);
}
