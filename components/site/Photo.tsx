import { existsSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";

// Real-life photos (Unsplash licence, credits in public/images/CREDITS.md).
// Each photo ships as AVIF and WebP at 480, 800 and 1200px wide (16:9), so the browser takes
// the smallest file that fills the slot (brief: "Use WebP or AVIF images at the right size").
// The homepage hero photo is 5:4 (its window is nearly square) and has larger sizes as well.
export type PhotoRef = [name: string, alt: string];

const WIDTHS = [480, 800, 1200];
const HERO_WIDTHS = [800, 1200, 1600, 2000];
const file = (name: string, w: number, ext: string) => join(process.cwd(), "public", "images", `${name}-${w}.${ext}`);
/** Pages are built ahead of time, so this looks in public/images during the build. A photo that has
    not been added yet is left out and the section shows its photo-free layout, never a broken image. */
export const hasPhoto = ([name]: PhotoRef, widths = WIDTHS) => widths.every((w) => existsSync(file(name, w, "webp")) && existsSync(file(name, w, "avif")));
export const hasHeroPhoto = (src: PhotoRef) => hasPhoto(src, HERO_WIDTHS);
// In the WordPress theme build the photos are served straight from the theme folder
const BASE = process.env.NEXT_PUBLIC_ASSET_BASE ?? "";
const set = (name: string, ext: string, widths: number[]) => widths.map((w) => `${BASE}/images/${name}-${w}.${ext} ${w}w`).join(", ");

export function Photo({ src: [name, alt], sizes, priority = false, className, widths = WIDTHS, height = 675 }: {
  src: PhotoRef; sizes: string; priority?: boolean; className?: string; widths?: number[]; height?: number;
}) {
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set(name, "avif", widths)} sizes={sizes} />
      <source type="image/webp" srcSet={set(name, "webp", widths)} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element -- static export-friendly <picture> */}
      <img src={`${BASE}/images/${name}-800.webp`} alt={alt} width={1200} height={height} decoding="async"
        loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} />
    </picture>
  );
}

/** Framed photo for the dark product-page heroes: soft navy grade, glass rim, subtle 3D tilt */
export function HeroPhoto({ src, children }: { src: PhotoRef; children?: ReactNode }) {
  return (
    <figure className="ph-frame">
      <Photo src={src} priority sizes="(max-width: 560px) 92vw, (max-width: 1180px) 80vw, 480px" />
      {children}
    </figure>
  );
}

/** Homepage hero: a real photo in a window that runs off the right of the screen, lit along its edge */
export function HeroBackdrop({ src, children }: { src: PhotoRef; children?: ReactNode }) {
  return (
    <figure className="hero-photo">
      <Photo src={src} priority sizes="(max-width: 1180px) 100vw, 60vw" widths={HERO_WIDTHS} height={960} />
      {children}
    </figure>
  );
}
