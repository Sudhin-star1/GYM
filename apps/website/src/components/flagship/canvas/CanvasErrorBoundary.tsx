"use client";

import { Component, type ReactNode } from "react";

type Props = { children: ReactNode; fallback?: ReactNode };
type State = { error: Error | null };

/** Prevents a single asset/WebGL failure from taking down the whole page. */
export class CanvasErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        this.props.fallback ?? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#070709] px-6 text-center">
            <p className="font-[family-name:var(--font-display)] text-2xl text-[#FFB800]">
              LAVA FITNESS
            </p>
            <p className="max-w-sm text-sm text-[#F3F4F6]/65">
              3D showroom couldn&apos;t start on this device. Scroll for membership
              details, or refresh to retry.
            </p>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
