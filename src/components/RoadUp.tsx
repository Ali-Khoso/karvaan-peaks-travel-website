"use client";

import { useEffect, useRef, useState } from "react";
import { metres } from "@/data/trips";
import type { PhotoKey } from "@/data/photos";
import { Photo } from "./Photo";
import { Profile } from "./Profile";

const ROAD: { name: string; alt: number; photo: PhotoKey; text: string }[] = [
  { name: "Chilas", alt: 1265, photo: "road", text: "Hot, bare rock with the Indus beside the road. We stop here only to sleep, and leave early." },
  { name: "Gilgit", alt: 1500, photo: "gilgit", text: "The last big bazaar. Buy your warm socks and dried mulberries here." },
  { name: "Karimabad", alt: 2500, photo: "hunza", text: "Terraces, poplars and Baltit Fort above the town. We stop for three nights so your lungs can catch up." },
  { name: "Passu", alt: 2400, photo: "passu", text: "The road drops a little and the Cones stand up at the end of it." },
  { name: "Khunjerab", alt: 4693, photo: "khunjerab", text: "The border with China. Walk slowly, drink water, take the photo and go back down to sleep." },
];

/** Scroll through the Karakoram Highway; the altitude follows. */
export function RoadUp() {
  const box = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = box.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = -r.top / (r.height - window.innerHeight);
      setAt(Math.max(0, Math.min(ROAD.length - 1, Math.floor(p * ROAD.length))));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const goTo = (i: number) => {
    const el = box.current;
    if (!el) return;
    const start = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: start + ((i + 0.5) / ROAD.length) * (el.offsetHeight - window.innerHeight) });
  };

  const stop = ROAD[at];
  return (
    <section ref={box} aria-labelledby="road-title" className="relative bg-juniper text-white" style={{ height: `${ROAD.length * 75 + 100}svh` }}>
      <div className="sticky top-0 flex h-[100svh] min-h-[620px] flex-col overflow-hidden pt-[72px]">
        <div className="relative min-h-0 flex-1">
          {ROAD.map((s, i) => (
            <div key={s.name} aria-hidden={i !== at} className={`absolute inset-0 transition-opacity duration-700 ${i === at ? "opacity-100" : "opacity-0"}`}>
              <Photo id={s.photo} />
            </div>
          ))}
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-juniper from-5% via-juniper/60 via-45% to-juniper/50" />
          <div className="wrap relative flex h-full flex-col justify-between py-6 md:py-10">
            <h2 id="road-title" className="title-md">The Karakoram Highway climbs as you scroll</h2>
            <div className="grid items-end gap-x-12 gap-y-2 md:grid-cols-[auto_1fr]">
              <p className="num text-[clamp(3.4rem,11vw,9rem)] leading-[.9]">{metres(stop.alt)}</p>
              <div className="max-w-md">
                <h3 className="text-2xl">{stop.name}</h3>
                <p className="mt-1 min-h-[4.8em] md:min-h-0">{stop.text}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="wrap pb-5 [&_svg]:!h-[104px] md:[&_svg]:!h-[150px]">
          <Profile dark label="Altitude along the Karakoram Highway from Chilas to Khunjerab" stops={ROAD} active={at} onPick={goTo} />
        </div>
      </div>
    </section>
  );
}
