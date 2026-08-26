"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { FlagshipProvider, useFlagship } from "./FlagshipContext";
import { useLenisGsap } from "./hooks/useLenisGsap";
import { useExplodeTween } from "./hooks/useExplodeTween";
import {
  SiteChrome,
  BrandMarquee,
  ScrollInterstitials,
  ShowroomControls,
  ClaimPanel,
  showroomVisibility,
  claimVisibility,
} from "./ui/Overlays";
import { SiteSections } from "./ui/SiteSections";

const FlagshipCanvas = dynamic(
  () => import("./canvas/FlagshipCanvas").then((m) => m.FlagshipCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#070709] text-zinc-500">
        Loading LAVA FITNESS…
      </div>
    ),
  },
);

function FlagshipInner() {
  const { progressRef, showroomRef, parallaxRef, invalidateRef } = useFlagship();
  const [progress, setProgress] = useState(0);

  useExplodeTween();

  const onProgress = useCallback(
    (p: number) => {
      progressRef.current = p;
      setProgress(p);
    },
    [progressRef],
  );

  const onShowroom = useCallback(
    (p: number) => {
      showroomRef.current = p;
    },
    [showroomRef],
  );

  const invalidate = useCallback(() => {
    invalidateRef.current?.();
  }, [invalidateRef]);

  useLenisGsap({ onProgress, onShowroom, invalidate });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      parallaxRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      parallaxRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
      invalidateRef.current?.();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [parallaxRef, invalidateRef]);

  const showroomVis = showroomVisibility(progress);
  const claimVis = claimVisibility(progress);
  /** Hide story overlays once the real info block is on screen. */
  const [pastStory, setPastStory] = useState(false);

  useEffect(() => {
    const info = document.getElementById("info");
    if (!info) return;
    const io = new IntersectionObserver(
      ([entry]) => setPastStory(Boolean(entry?.isIntersecting && (entry.intersectionRatio ?? 0) > 0.08)),
      { threshold: [0, 0.08, 0.2] },
    );
    io.observe(info);
    return () => io.disconnect();
  }, []);

  const inStory = progress < 0.98 && !pastStory;
  const claimShown = pastStory ? 0 : claimVis;
  const showroomShown = pastStory ? 0 : showroomVis;

  return (
    <div id="top" className="relative bg-[#070709]">
      <SiteChrome />
      {inStory ? <BrandMarquee /> : null}

      <div id="flagship-story" className="relative">
        <div className="sticky top-0 z-0 h-screen w-full">
          <FlagshipCanvas />
        </div>

        <ScrollInterstitials progress={pastStory ? 1 : progress} />
        <ShowroomControls visible={showroomShown} />
        <ClaimPanel visible={claimShown} />

        <div className="relative z-10 -mt-[100vh] pointer-events-none">
          <div className="h-screen" />
          <div className="h-[55vh]" />
          <div className="h-[55vh]" />
          <div className="h-[55vh]" />
          <section id="showroom-pin" className="h-screen" />
          <div className="h-[40vh]" />
        </div>
      </div>

      {/* Same page: About · Pricing · Contact + CTAs */}
      <SiteSections />
    </div>
  );
}

export function FlagshipLanding() {
  return (
    <FlagshipProvider>
      <FlagshipInner />
    </FlagshipProvider>
  );
}
