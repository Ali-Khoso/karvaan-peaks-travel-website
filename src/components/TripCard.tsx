import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { metres, topAlt, type Trip } from "@/data/trips";
import { Photo } from "./Photo";

export function TripCard({ trip, wide = false }: { trip: Trip; wide?: boolean }) {
  return (
    <Link href={`/trips/${trip.slug}`} className="group block">
      <div className={`relative overflow-hidden rounded-2xl bg-juniper-soft ${wide ? "aspect-[4/3] md:aspect-[16/9]" : "aspect-[4/3]"}`}>
        <Photo id={trip.photo} sizes={wide ? "(min-width:768px) 60vw, 100vw" : "(min-width:768px) 40vw, 100vw"} className="transition-transform duration-700 group-hover:scale-105" />
      </div>
      <h3 className="mt-5 flex items-start justify-between gap-4 text-2xl">
        {trip.name}
        <ArrowRight aria-hidden="true" className="mt-0.5 shrink-0 transition-transform group-hover:translate-x-1" />
      </h3>
      <p className="mt-1.5 text-stone">{trip.line}</p>
      <p className="mt-3 font-medium">{trip.days} days, {trip.level.toLowerCase()}, up to {metres(topAlt(trip))}</p>
    </Link>
  );
}
