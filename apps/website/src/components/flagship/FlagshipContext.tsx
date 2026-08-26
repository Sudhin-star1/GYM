"use client";

import {
  createContext,
  useContext,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from "react";
import type { FinishId, QualityTier } from "./lib/tokens";

type FlagshipContextValue = {
  progressRef: MutableRefObject<number>;
  showroomRef: MutableRefObject<number>;
  parallaxRef: MutableRefObject<{ x: number; y: number }>;
  explodeRef: MutableRefObject<number>;
  finish: FinishId;
  setFinish: (id: FinishId) => void;
  explode: boolean;
  setExplode: (v: boolean) => void;
  quality: QualityTier;
  setQuality: (q: QualityTier | ((prev: QualityTier) => QualityTier)) => void;
  invalidateRef: MutableRefObject<(() => void) | null>;
};

const FlagshipContext = createContext<FlagshipContextValue | null>(null);

export function FlagshipProvider({ children }: { children: ReactNode }) {
  const progressRef = useRef(0);
  const showroomRef = useRef(0);
  const parallaxRef = useRef({ x: 0, y: 0 });
  const explodeRef = useRef(0);
  const invalidateRef = useRef<(() => void) | null>(null);
  const [finish, setFinish] = useState<FinishId>("anodizedGold");
  const [explode, setExplode] = useState(false);
  const [quality, setQuality] = useState<QualityTier>("high");

  const value = useMemo(
    () => ({
      progressRef,
      showroomRef,
      parallaxRef,
      explodeRef,
      finish,
      setFinish,
      explode,
      setExplode,
      quality,
      setQuality: (q: QualityTier | ((prev: QualityTier) => QualityTier)) => {
        setQuality((prev) => (typeof q === "function" ? q(prev) : q));
      },
      invalidateRef,
    }),
    [finish, explode, quality],
  );

  return (
    <FlagshipContext.Provider value={value}>{children}</FlagshipContext.Provider>
  );
}

export function useFlagship() {
  const ctx = useContext(FlagshipContext);
  if (!ctx) throw new Error("useFlagship must be used within FlagshipProvider");
  return ctx;
}
