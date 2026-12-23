import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { PlanBand } from "@/components/PlanBand";

export const metadata: Metadata = { title: "How we travel", description: "Small groups, valley guides and time to adjust to the altitude." };

const HABITS = [
  ["We sleep lower than we climb", "On high days we go up, look around, and come back down for the night wherever the road allows it."],
  ["We turn back", "Weather, a blocked road or one person with a bad headache is reason enough. The guide decides, and nobody argues."],
  ["We ask before we photograph", "People first, camera second. In some villages the answer is no, and that is fine."],
  ["We carry our rubbish out", "Everything we take to a camp comes back to a town with us."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero photo="baltoro" title="How we travel" text="A karvaan is a caravan: people who travel together, at the pace of the slowest." />
      <section className="band">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-20">
          <h2 className="title-lg">These roads were walked long before they were paved</h2>
          <div className="space-y-5 text-lg">
            <p>Traders crossed these valleys in groups because it was safer and better company. We think that is still the best way to see them.</p>
            <p>So we keep the groups small, hire guides from the valleys we visit, and leave empty space in every plan. Some of the best hours of a trip are the ones we did not schedule.</p>
          </div>
        </div>
      </section>
      <section className="bg-juniper text-white band">
        <div className="wrap">
          <h2 className="title-lg max-w-2xl">Four habits we keep on every trip</h2>
          <dl className="mt-12 grid gap-x-16 md:grid-cols-2">
            {HABITS.map(([t, d]) => <div key={t} className="rise border-t border-white/25 py-8"><dt className="font-display text-2xl font-semibold tracking-tight">{t}</dt><dd className="mt-3 text-glacier/90">{d}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="band">
        <div className="wrap grid gap-6 md:grid-cols-[1.6fr_1fr]">
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl"><Photo id="people" sizes="(min-width:768px) 60vw, 100vw" /></div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl md:aspect-auto"><Photo id="gilgit" sizes="(min-width:768px) 40vw, 100vw" /></div>
        </div>
      </section>
      <PlanBand />
    </>
  );
}
