"use client";

import dynamic from "next/dynamic";

const FlagshipLanding = dynamic(
  () =>
    import("@/components/flagship/FlagshipLanding").then((m) => m.FlagshipLanding),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-screen items-center justify-center bg-[#070709] text-[#FFB800]">
        Loading LAVA FITNESS…
      </div>
    ),
  },
);

export default function HomePage() {
  return <FlagshipLanding />;
}
