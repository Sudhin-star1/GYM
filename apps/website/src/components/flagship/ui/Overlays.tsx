"use client";

import {
  CONTACT,
  COPY_BEATS,
  FINISHES,
  MARQUEE,
  PRICING,
  STORY,
  beatOpacity,
  segmentProgress,
  type FinishId,
} from "../lib/tokens";
import { useFlagship } from "../FlagshipContext";

export function SiteChrome() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="border-b border-[#FF3E00]/40 bg-[#FF3E00] px-3 py-1.5 text-center text-[0.65rem] font-bold tracking-[0.1em] text-white sm:px-4 sm:text-[0.7rem] sm:tracking-[0.14em] md:text-xs">
        FREE ADMISSION | 15 Bhadra to 25 Bhadra
      </div>
      <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-4 md:px-8">
        <a
          href="#top"
          className="pointer-events-auto shrink-0 font-[family-name:var(--font-display)] text-base tracking-[0.12em] text-[#F3F4F6] sm:text-lg sm:tracking-[0.14em]"
        >
          LAVA <span className="text-[#FF3E00]">FITNESS</span>
        </a>
        <a
          href="#contact"
          className="pointer-events-auto rounded-sm bg-[#FFB800] px-3 py-1.5 text-xs font-semibold text-[#070709] hover:brightness-110 sm:text-sm"
        >
          Join
        </a>
      </div>
    </header>
  );
}

export function BrandMarquee() {
  return (
    <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-40 overflow-hidden border-t border-white/10 bg-[#070709]/80 py-2 backdrop-blur-sm">
      <div className="animate-marquee flex whitespace-nowrap font-[family-name:var(--font-display)] text-sm tracking-[0.2em] text-[#FFB800]/90">
        <span className="mx-4">{MARQUEE}</span>
        <span className="mx-4" aria-hidden>
          {MARQUEE}
        </span>
        <span className="mx-4" aria-hidden>
          {MARQUEE}
        </span>
      </div>
    </div>
  );
}

export function ScrollInterstitials({ progress }: { progress: number }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex items-end px-4 pb-24 sm:px-6 sm:pb-20 md:px-10 md:pb-24">
      {COPY_BEATS.map((beat) => {
        const opacity = beatOpacity(progress, beat.range);
        return (
          <div
            key={beat.id}
            className="absolute bottom-24 left-4 right-4 max-w-xl sm:bottom-20 sm:left-6 sm:right-auto md:bottom-24 md:left-10"
            style={{
              opacity,
              transform: `translateY(${(1 - opacity) * 14}px)`,
              transition: "opacity 0.15s linear",
              pointerEvents: "none",
            }}
          >
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[#FFB800] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-[0.7rem]">
              {beat.eyebrow}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-[1.85rem] leading-[0.95] text-[#F3F4F6] drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] sm:text-3xl md:text-5xl">
              {beat.title}
            </h2>
            {beat.body ? (
              <p className="mt-2 max-w-md text-sm text-[#F3F4F6]/75 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] sm:mt-3 md:text-base">
                {beat.body}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

export function ShowroomControls({ visible }: { visible: number }) {
  const { finish, setFinish, explode, setExplode } = useFlagship();

  return (
    <div
      className="pointer-events-none fixed bottom-14 left-4 right-4 z-30 max-w-md sm:bottom-16 sm:left-6 sm:right-auto md:left-10"
      style={{
        opacity: visible,
        transform: `translateY(${(1 - visible) * 12}px)`,
        pointerEvents: visible > 0.4 ? "auto" : "none",
      }}
    >
      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[#FFB800]">
        Equipment
      </p>
      <p className="mt-1 text-sm text-[#F3F4F6]/70">Finish color</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {(Object.keys(FINISHES) as FinishId[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setFinish(id)}
            className={`rounded-sm border px-2.5 py-2 text-[0.7rem] font-semibold sm:text-xs ${
              finish === id
                ? "border-[#FFB800] bg-[#FFB800] text-[#070709]"
                : "border-white/20 bg-[#070709]/70 text-[#F3F4F6]"
            }`}
          >
            {FINISHES[id].label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setExplode(!explode)}
          className={`rounded-sm border px-2.5 py-2 text-[0.7rem] font-semibold sm:text-xs ${
            explode
              ? "border-[#FF3E00] bg-[#FF3E00] text-white"
              : "border-white/20 bg-[#070709]/70 text-[#F3F4F6]"
          }`}
        >
          {explode ? "Assembled" : "Exploded"}
        </button>
      </div>
    </div>
  );
}

export function ClaimPanel({ visible }: { visible: number }) {
  if (visible < 0.02) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-12 z-30 flex justify-center px-3 sm:bottom-14 sm:px-6"
      style={{
        opacity: visible,
        transform: `translateY(${(1 - visible) * 16}px)`,
        pointerEvents: visible > 0.45 ? "auto" : "none",
      }}
      aria-hidden={visible < 0.2}
    >
      <div className="max-h-[70vh] w-full max-w-lg overflow-y-auto rounded-lg border border-[#FF3E00]/35 bg-[#070709]/90 p-5 shadow-[0_0_60px_rgba(255,62,0,0.15)] backdrop-blur-md sm:p-6">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[#FFB800]">
          {CONTACT.brand}
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[#F3F4F6]">
          Join the floor
        </h2>
        <p className="mt-1 text-sm text-[#F3F4F6]/65">{CONTACT.address}</p>

        <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
          {PRICING.map((row) => (
            <li key={row.duration} className="flex justify-between text-sm">
              <span className="text-[#F3F4F6]/80">{row.duration}</span>
              <span className="font-semibold text-[#FFB800]">{row.price}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 space-y-1 text-sm text-[#F3F4F6]/8">
          {CONTACT.phones.map((p) => (
            <a key={p.href} href={p.href} className="block hover:text-[#FFB800]">
              {p.label}
            </a>
          ))}
          <a
            href={CONTACT.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-[#FFB800] underline-offset-2 hover:underline"
          >
            Open in Google Maps
          </a>
        </div>

        <a
          href="#contact"
          className="mt-6 inline-flex w-full items-center justify-center rounded-sm bg-[#FFB800] px-5 py-3 text-sm font-bold text-[#070709] hover:brightness-110"
        >
          Join
        </a>
      </div>
    </div>
  );
}

export function showroomVisibility(progress: number) {
  return beatOpacity(progress, STORY.showroom);
}

/** Stay visible through claim, then FlagshipLanding clears it when #info appears. */
export function claimVisibility(progress: number) {
  const t = segmentProgress(progress, STORY.claim);
  if (t <= 0) return 0;
  if (t < 0.12) return t / 0.12;
  return 1;
}
