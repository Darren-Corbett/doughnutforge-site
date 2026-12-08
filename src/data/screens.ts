// The v2 app screenshots, one set per language, made from the store screenshots
// by scripts/images-from-pack.mjs. Pages show each language its own screens.
import type { ImageMetadata } from "astro";
// Languages with no screenshots of their own yet show another language's (Arabic,
// Hebrew, Persian and Urdu show English until their store screenshots exist)
import fallback from "./screen-fallback.json";

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/app/v2/*/*.webp", { eager: true });

export type Screen =
  | "iphone-files-dark"
  | "iphone-text-dark"
  | "iphone-identity-dark"
  | "iphone-encrypt-light"
  | "iphone-progress-light"
  | "ipad-files-light";

export const screen = (lang: string, name: Screen): ImageMetadata => {
  const folder = (fallback as Record<string, string>)[lang] ?? lang;
  const file = files[`../assets/app/v2/${folder}/${name}.webp`];
  if (!file) throw new Error(`No ${name} screenshot for ${lang}: run node scripts/images-from-pack.mjs`);
  return file.default;
};
