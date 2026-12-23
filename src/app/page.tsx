import Link from "next/link";
import { MonthPicker } from "@/components/MonthPicker";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { PlanBand } from "@/components/PlanBand";
import { RoadUp } from "@/components/RoadUp";
import { TripCard } from "@/components/TripCard";
import { trips } from "@/data/trips";

export default function Home() {
  return (
    <>
      <PageHero tall photo="hero" title="Go north. Go slowly." text="Small-group trips through Hunza, Baltistan and Chitral, with local guides and enough days to enjoy the height.">
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/trips" className="btn btn-main">See the trips</Link>
          <Link href="/plan" className="btn btn-line">When to go</Link>
        </div>
      </PageHero>

      <section className="band">
        <div className="wrap">
          <h2 className="title-lg max-w-3xl">When can you travel?</h2>
          <p className="mt-4 mb-9 max-w-xl text-lg text-stone">Snow decides the calendar here. Pick a month to see which roads and trails we use then.</p>
          <MonthPicker />
        </div>
      </section>

      <RoadUp />

      <section className="band">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 className="title-lg max-w-2xl">Six trips, from easy to very hard</h2>
            <Link href="/trips" className="py-2 font-semibold underline decoration-apricot-deep decoration-2 underline-offset-8">Compare all trips</Link>
          </div>
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-5">
            {trips.slice(0, 4).map((t, i) => {
              const wide = i === 0 || i === 3;
              return <div key={t.slug} className={`rise ${wide ? "md:col-span-3" : "md:col-span-2"}`}><TripCard trip={t} wide={wide} /></div>;
            })}
          </div>
        </div>
      </section>

      <section className="bg-glacier">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[380px] overflow-hidden lg:min-h-[680px]"><div className="drift absolute inset-0"><Photo id="people" sizes="(min-width:1024px) 50vw, 100vw" /></div></div>
          <div className="flex flex-col justify-center px-5 py-16 md:px-16 lg:py-24">
            <h2 className="title-lg max-w-lg">Slow is the safe way up</h2>
            <dl className="mt-9 max-w-lg">
              {[["Rest days are part of the plan", "Every route above 3,000 m has time built in to adjust before we go higher."],
                ["Guides from the valley you are in", "They know which bridge washed out last week and whose kitchen is open."],
                ["Twelve people at most", "Eight on the harder treks. One guide can keep an eye on everyone."]].map(([t, d]) => (
                <div key={t} className="border-t border-juniper/25 py-5"><dt className="text-xl font-semibold">{t}</dt><dd className="mt-1 text-juniper/80">{d}</dd></div>
              ))}
            </dl>
            <Link href="/about" className="btn mt-4 self-start bg-juniper text-white hover:bg-juniper-soft">How we travel</Link>
          </div>
        </div>
      </section>

      <PlanBand />
    </>
  );
}
