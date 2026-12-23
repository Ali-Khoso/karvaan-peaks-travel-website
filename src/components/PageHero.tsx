import type { ReactNode } from "react";
import type { PhotoKey } from "@/data/photos";
import { Photo } from "./Photo";

export function PageHero({ photo, title, text, tall = false, children }: { photo: PhotoKey; title: string; text: string; tall?: boolean; children?: ReactNode }) {
  return (
    <section className={`relative flex items-end overflow-hidden bg-juniper-deep text-white ${tall ? "min-h-[100svh]" : "min-h-[68svh]"}`}>
      <div className="hero-photo absolute inset-0"><Photo id={photo} eager /></div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-juniper-deep/90 via-juniper-deep/30 to-juniper-deep/45" />
      <div className="wrap relative pt-32 pb-12 md:pb-16">
        <h1 className="title-xl max-w-5xl">{title}</h1>
        <p className="mt-6 max-w-xl text-lg md:text-xl">{text}</p>
        {children}
      </div>
    </section>
  );
}
