"use client";

import { useState } from "react";
import { trips, type Trip } from "@/data/trips";
import { TripCard } from "./TripCard";

const LEVELS: ("All" | Trip["level"])[] = ["All", "Easy", "Moderate", "Hard"];

export function TripList() {
  const [level, setLevel] = useState<(typeof LEVELS)[number]>("All");
  const shown = trips.filter((t) => level === "All" || t.level === level);
  return (
    <>
      <div className="mb-10 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by difficulty">
        {LEVELS.map((l) => (
          <button key={l} type="button" aria-pressed={l === level} onClick={() => setLevel(l)}
            className="min-h-12 rounded-full border border-juniper/25 px-6 font-semibold transition-colors hover:border-juniper aria-pressed:border-juniper aria-pressed:bg-juniper aria-pressed:text-white">{l}</button>
        ))}
        <p aria-live="polite" className="ml-2 text-stone">{shown.length} {shown.length === 1 ? "trip" : "trips"}</p>
      </div>
      <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">{shown.map((t) => <TripCard key={t.slug} trip={t} />)}</div>
    </>
  );
}
