"use client";

import { CONTACT, FEATURES, PRICING } from "../lib/tokens";

/** One clear info block after the 3D story — facts only. */
export function SiteSections() {
  return (
    <div id="info" className="relative z-20 border-t border-white/10 bg-[#070709] pb-28">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-8 md:px-12 md:py-20">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#FFB800]">
          {CONTACT.brand}
        </p>
        <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-[#F3F4F6] md:text-5xl">
          TRAIN • BUILD • RISE
        </h2>
        <p className="mt-2 text-base text-[#F3F4F6]/7">
          BUILD TODAY | BE STRONG TOMORROW
        </p>
        <p className="mt-1 text-sm text-[#F3F4F6]/55">{CONTACT.address}</p>

        <p className="mt-4 inline-block rounded-sm bg-[#FF3E00] px-3 py-2 text-xs font-bold text-white">
          FREE ADMISSION | 15 Bhadra to 25 Bhadra
        </p>

        <h3 className="mt-12 text-xs font-semibold uppercase tracking-[0.16em] text-[#FF3E00]">
          Facilities
        </h3>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <li key={f} className="border-l-2 border-[#FF3E00] pl-3 text-sm text-[#F3F4F6]/85">
              {f}
            </li>
          ))}
        </ul>

        <h3
          id="pricing"
          className="mt-12 scroll-mt-28 text-xs font-semibold uppercase tracking-[0.16em] text-[#FF3E00]"
        >
          Membership
        </h3>
        <ul className="mt-4">
          {PRICING.map((row) => (
            <li
              key={row.duration}
              className="flex items-baseline justify-between border-t border-white/10 py-3"
            >
              <span className="text-[#F3F4F6]">{row.duration}</span>
              <span className="font-semibold text-[#FFB800]">{row.price}</span>
            </li>
          ))}
        </ul>

        <h3
          id="contact"
          className="mt-12 scroll-mt-28 text-xs font-semibold uppercase tracking-[0.16em] text-[#FF3E00]"
        >
          Contact
        </h3>
        <div className="mt-4 space-y-2 text-base text-[#F3F4F6]/85">
          {CONTACT.phones.map((p) => (
            <a key={p.href} href={p.href} className="block hover:text-[#FFB800]">
              {p.label}
            </a>
          ))}
          <a
            href={CONTACT.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-[#FFB800] underline-offset-2 hover:underline"
          >
            Open in Google Maps →
          </a>
        </div>

        <a
          href={CONTACT.phones[0].href}
          className="mt-10 inline-flex rounded-sm bg-[#FFB800] px-6 py-3 text-sm font-bold text-[#070709] hover:brightness-110"
        >
          Call {CONTACT.phones[0].label}
        </a>
      </div>

      <footer className="border-t border-white/10 px-4 py-8 text-center">
        <p className="text-xs tracking-[0.14em] text-[#F3F4F6]/45">
          Built by{" "}
          <span className="font-semibold text-[#FFB800]/80">HIMALBYTE</span>
        </p>
      </footer>
    </div>
  );
}
