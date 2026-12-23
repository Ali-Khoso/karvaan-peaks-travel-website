"use client";

import Link from "next/link";
import { useState } from "react";
import { MONTHS, MONTHS_LONG } from "@/data/site";
import { trips } from "@/data/trips";
import { Photo } from "./Photo";

const NOTES: Record<number, string> = {
  4: "Blossom in Hunza. The high roads are still under snow.",
  5: "Green valleys and few visitors. High treks have not opened yet.",
  6: "The passes and trekking routes begin to open.",
  7: "Everything is open. Lower valleys are hot, and rain can block the road.",
  8: "Full summer on the high plains, and the busiest month in Hunza.",
  9: "Clear skies and cool nights. Our favourite month to walk.",
  10: "Poplars turn gold in Hunza. Everything higher is closing.",
};

export function MonthPicker() {
  const [month, setMonth] = useState(9);
  const open = trips.filter((t) => t.months.includes(month));
  return (
    <div>
      <div role="group" aria-label="Month of travel" className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
        {MONTHS.map((m, i) => (
          <button key={m} type="button" aria-label={MONTHS_LONG[i]} aria-pressed={month === i + 1} onClick={() => setMonth(i + 1)}
            className="min-h-12 rounded-full border border-juniper/25 font-semibold transition-colors hover:border-juniper aria-pressed:border-juniper aria-pressed:bg-juniper aria-pressed:text-white">{m}</button>
        ))}
      </div>
      <div aria-live="polite" className="mt-8 min-h-[26rem] md:min-h-[21rem]">
        <p className="title-md font-display font-semibold tracking-tight">
          {open.length ? `${open.length} ${open.length === 1 ? "trip runs" : "trips run"} in ${MONTHS_LONG[month - 1]}` : `We do not run trips in ${MONTHS_LONG[month - 1]}`}
        </p>
        <p className="mt-1 text-stone">{NOTES[month] ?? "Snow closes most of our roads. Write to us now and we will plan for spring or summer."}</p>
        <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
          {open.map((t) => (
            <li key={t.slug} className="border-t border-juniper/20">
              <Link href={`/trips/${t.slug}`} className="group flex items-center gap-4 py-3">
                <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-glacier"><Photo id={t.photo} sizes="160px" decorative /></span>
                <span className="min-w-0 flex-1 font-semibold group-hover:underline underline-offset-4">{t.name}</span>
                <span className="shrink-0 text-stone">{t.days} days</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
