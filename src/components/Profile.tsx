"use client";

import { useState } from "react";
import { metres, type Stop } from "@/data/trips";

const W = 1000, H = 300, TOP = 34, BASE = 268;

/**
 * Altitude profile of a route. Stops are evenly spaced, not to distance.
 * Hover, tap or use the stop list to read a value. Pass `active` to control it.
 */
export function Profile({ stops, active, onPick, dark = false, label }: {
  stops: Stop[]; active?: number; onPick?: (i: number) => void; dark?: boolean; label: string;
}) {
  const highest = stops.reduce((m, s, i) => (s.alt > stops[m].alt ? i : m), 0);
  const [own, setOwn] = useState(highest);
  const at = active ?? own;
  const pick = onPick ?? setOwn;

  const max = Math.ceil((stops[highest].alt + 1) / 1000) * 1000;
  // Each point sits over the middle of its label below.
  const x = (i: number) => ((i + 0.5) / stops.length) * W;
  const y = (alt: number) => BASE - (alt / max) * (BASE - TOP);
  const line = stops.map((s, i) => `${i ? "L" : "M"}${x(i)} ${y(s.alt)}`).join(" ");
  const step = max > 4000 ? 2000 : 1000;
  const grid = Array.from({ length: Math.floor(max / step) + 1 }, (_, i) => i * step);
  const stroke = dark ? "var(--color-apricot)" : "var(--color-apricot-deep)";
  const surface = dark ? "var(--color-juniper)" : "var(--color-snow)";

  const fromPointer = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return Math.max(0, Math.min(stops.length - 1, Math.floor(((e.clientX - r.left) / r.width) * stops.length)));
  };

  return (
    <figure aria-label={label}>
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true" className="block h-[170px] w-full touch-pan-y md:h-[250px]"
          onPointerMove={(e) => { if (!onPick && e.pointerType === "mouse") pick(fromPointer(e)); }}
          onClick={(e) => pick(fromPointer(e as unknown as React.PointerEvent<SVGSVGElement>))}>
          {grid.map((g) => <line key={g} x1="0" x2={W} y1={y(g)} y2={y(g)} stroke="currentColor" strokeOpacity={g ? 0.14 : 0.35} vectorEffect="non-scaling-stroke" />)}
          <path d={`${line} L${x(stops.length - 1)} ${BASE} L${x(0)} ${BASE}Z`} fill={stroke} fillOpacity="0.12" />
          <line x1={x(at)} x2={x(at)} y1={TOP - 20} y2={BASE} stroke="currentColor" strokeOpacity="0.5" vectorEffect="non-scaling-stroke" />
          <path d={line} fill="none" stroke={stroke} strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        {grid.slice(1).map((g) => (
          <span key={g} aria-hidden="true" className="pointer-events-none absolute left-0 hidden -translate-y-full md:block text-xs tabular-nums opacity-70" style={{ top: `${(y(g) / H) * 100}%` }}>{metres(g)}</span>
        ))}
        {stops.map((s, i) => (
          <span key={s.name} aria-hidden="true" className="pointer-events-none absolute rounded-full transition-[width,height] duration-200"
            style={{ left: `${x(i) / 10}%`, top: `${(y(s.alt) / H) * 100}%`, width: i === at ? 16 : 10, height: i === at ? 16 : 10, transform: "translate(-50%,-50%)", background: stroke, boxShadow: `0 0 0 2px ${surface}` }} />
        ))}
      </div>
      <ol className="mt-2 grid max-md:grid-cols-2 max-md:gap-x-6 md:grid-flow-col md:auto-cols-fr">
        {stops.map((s, i) => (
          <li key={s.name}>
            <button type="button" aria-pressed={i === at} onClick={() => pick(i)} onFocus={() => { if (!onPick) pick(i); }}
              className={`flex min-h-11 w-full justify-between gap-2 border-t-2 py-2 md:block md:text-center ${i === at ? "border-current" : "border-transparent opacity-75 hover:opacity-100"}`}>
              <span className="num block text-lg whitespace-nowrap">{metres(s.alt)}</span>
              <span className="block text-sm max-md:self-center max-md:text-right">{s.name}</span>
            </button>
          </li>
        ))}
      </ol>
    </figure>
  );
}
