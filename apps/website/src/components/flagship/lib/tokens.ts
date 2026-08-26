export type FinishId = "anodizedGold" | "arcticChrome" | "magmaOrange";

export type Finish = {
  id: FinishId;
  label: string;
  color: string;
  metalness: number;
  roughness: number;
  clearcoat: number;
  clearcoatRoughness: number;
  envMapIntensity: number;
};

export const FINISHES: Record<FinishId, Finish> = {
  anodizedGold: {
    id: "anodizedGold",
    label: "Anodized Gold",
    color: "#FFD700",
    metalness: 0.95,
    roughness: 0.18,
    clearcoat: 0.75,
    clearcoatRoughness: 0.1,
    envMapIntensity: 1.6,
  },
  arcticChrome: {
    id: "arcticChrome",
    label: "Arctic Chrome",
    color: "#F3F4F6",
    metalness: 1,
    roughness: 0.12,
    clearcoat: 0.55,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.8,
  },
  magmaOrange: {
    id: "magmaOrange",
    label: "Magma Orange",
    color: "#FF3E00",
    metalness: 0.85,
    roughness: 0.28,
    clearcoat: 0.4,
    clearcoatRoughness: 0.2,
    envMapIntensity: 1.2,
  },
};

export type QualityTier = "high" | "medium" | "low";

export const PRICING = [
  { duration: "1 Month", price: "2,000/-" },
  { duration: "3 Months", price: "5,000/-" },
  { duration: "6 Months", price: "9,000/-" },
  { duration: "12 Months", price: "17,000/-" },
] as const;

export const FEATURES = [
  "Modern Equipments",
  "Expert Trainers",
  "Clean & Hygienic",
  "Friendly Environment",
  "Zumba Fitness",
] as const;

export const CONTACT = {
  phones: [
    { label: "+977 9855032768", href: "tel:+9779855032768" },
    { label: "056-593433", href: "tel:+97756593433" },
  ],
  mapUrl: "https://maps.app.goo.gl/EJ4knUVUxCzYKPcSA",
  address: "Bharatpur-15, Chitwan",
  brand: "LAVA FITNESS",
} as const;

export const MARQUEE = "BUILD TODAY | BE STRONG TOMORROW | ";

/** Camera segments (keys kept for SceneManager). */
export const STORY = {
  hero: [0, 0.14] as const,
  craft: [0.14, 0.36] as const,
  machinery: [0.36, 0.5] as const,
  hud: [0.5, 0.58] as const,
  showroom: [0.58, 0.82] as const,
  claim: [0.82, 1] as const,
};

export type CopyBeat = {
  id: string;
  range: readonly [number, number];
  eyebrow: string;
  title: string;
  body?: string;
};

/** Only useful gym facts over the 3D scroll — no filler quotes. */
export const COPY_BEATS: CopyBeat[] = [
  {
    id: "hero",
    range: STORY.hero,
    eyebrow: "LAVA FITNESS · Bharatpur-15, Chitwan",
    title: "TRAIN • BUILD • RISE",
    body: "BUILD TODAY | BE STRONG TOMORROW",
  },
  {
    id: "features",
    range: STORY.craft,
    eyebrow: "Facilities",
    title: "What we offer",
    body: "Modern Equipments · Expert Trainers · Clean & Hygienic · Friendly Environment · Zumba Fitness",
  },
  {
    id: "pricing",
    range: STORY.machinery,
    eyebrow: "Membership",
    title: "Plans from 2,000/-",
    body: "1 Month 2,000/- · 3 Months 5,000/- · 6 Months 9,000/- · 12 Months 17,000/-",
  },
  {
    id: "contact",
    range: STORY.hud,
    eyebrow: "Contact",
    title: "+977 9855032768",
    body: "056-593433 · Bharatpur-15, Chitwan · Free admission 15–25 Bhadra",
  },
];

export function segmentProgress(overall: number, range: readonly [number, number]) {
  const [a, b] = range;
  if (overall <= a) return 0;
  if (overall >= b) return 1;
  return (overall - a) / (b - a);
}

export function beatOpacity(overall: number, range: readonly [number, number]) {
  const t = segmentProgress(overall, range);
  if (t <= 0 || t >= 1) return 0;
  const fade = 0.18;
  if (t < fade) return t / fade;
  if (t > 1 - fade) return (1 - t) / fade;
  return 1;
}

export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function clamp01(n: number) {
  return Math.min(1, Math.max(0, n));
}

export function smoothstep(t: number) {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
}
