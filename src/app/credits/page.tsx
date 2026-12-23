import type { Metadata } from "next";
import { photos } from "@/data/photos";

export const metadata: Metadata = { title: "Photo credits" };

export default function CreditsPage() {
  return (
    <>
      <div className="h-[72px] bg-juniper-deep" />
      <section className="wrap py-16 md:py-24">
        <h1 className="title-lg">Photo credits</h1>
        <ul className="mt-10 max-w-3xl">
          {Object.values(photos).map((p) => (
            <li key={p.src} className="border-t border-juniper/20 py-4"><p className="font-semibold">{p.alt}</p><p className="text-stone">{p.credit}, {p.licence}. <a className="underline underline-offset-4" href={p.source}>Original photo</a></p></li>
          ))}
        </ul>
      </section>
    </>
  );
}
