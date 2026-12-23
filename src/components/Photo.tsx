import Image from "next/image";
import { photos, type PhotoKey } from "@/data/photos";

/** Fills its parent, which must be positioned. */
export function Photo({ id, sizes = "100vw", className = "", eager = false, decorative = false }: {
  id: PhotoKey; sizes?: string; className?: string; eager?: boolean; decorative?: boolean;
}) {
  const p = photos[id];
  return (
    <Image src={p.src} alt={decorative ? "" : p.alt} fill sizes={sizes} quality={eager ? 88 : 75} preload={eager}
      style={{ objectPosition: p.focus }} className={`object-cover ${className}`} />
  );
}
