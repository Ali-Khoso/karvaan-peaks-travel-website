import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Minus } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { Profile } from "@/components/Profile";
import { TripCard } from "@/components/TripCard";
import { MONTHS_LONG } from "@/data/site";
import { getTrip, metres, rupees, topAlt, trips } from "@/data/trips";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => trips.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = getTrip((await params).slug);
  return t ? { title: t.name, description: t.line } : {};
}

export default async function TripPage({ params }: Props) {
  const trip = getTrip((await params).slug);
  if (!trip) notFound();
  const at = trips.indexOf(trip);
  const others = [1, 2].map((n) => trips[(at + n) % trips.length]);
  const facts = [
    ["Length", `${trip.days} days`],
    ["Difficulty", trip.level],
    ["Highest point", metres(topAlt(trip))],
    ["Season", `${MONTHS_LONG[trip.months[0] - 1]} to ${MONTHS_LONG[trip.months.at(-1)! - 1]}`],
    ["Group", `Up to ${trip.group} people`],
    ["From", rupees(trip.price)],
  ];
  return (
    <>
      <PageHero photo={trip.photo} title={trip.name} text={trip.line} />

      <section className="bg-juniper text-white">
        <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-7 py-10 md:grid-cols-3 lg:grid-cols-6">
          {facts.map(([k, v]) => <div key={k}><dt className="text-sm text-glacier/80">{k}</dt><dd className="mt-0.5 text-lg font-semibold">{v}</dd></div>)}
        </dl>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
            <p className="font-display text-[clamp(1.4rem,2.5vw,2.1rem)] leading-snug font-medium tracking-tight">{trip.intro}</p>
            <div>
              <h2 className="text-xl">How hard is it?</h2>
              <p className="mt-2 text-stone">{trip.levelNote}</p>
              <Link href={`/contact?trip=${trip.slug}`} className="btn btn-main mt-6">Ask about this trip</Link>
            </div>
          </div>
          <div className="mt-20">
            <h2 className="title-md mb-6">How high you go</h2>
            <Profile stops={trip.stops} label={`Altitude at each stop on ${trip.name}`} />
            <p className="mt-4 text-sm text-stone">Altitudes are approximate. Stops are evenly spaced, not to distance.</p>
          </div>
        </div>
      </section>

      <section className="bg-glacier band">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <h2 className="title-lg">Day by day</h2>
            <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-2xl max-lg:aspect-[16/10] lg:sticky lg:top-28"><Photo id={trip.second} sizes="(min-width:1024px) 40vw, 100vw" /></div>
          </div>
          <ol>
            {trip.plan.map((d) => (
              <li key={d.days} className="grid gap-x-8 gap-y-1 border-t border-juniper/25 py-7 sm:grid-cols-[8.5rem_1fr]">
                <p className="font-semibold text-apricot-deep">{d.days}</p>
                <div><h3 className="text-xl">{d.title}</h3><p className="mt-2 text-juniper/80">{d.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid gap-12 md:grid-cols-3">
          <div><h2 className="title-md">In the price</h2><ul className="mt-5 space-y-3">{trip.included.map((x) => <li key={x} className="flex gap-3"><Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-apricot-deep" />{x}</li>)}</ul></div>
          <div><h2 className="title-md">Not in the price</h2><ul className="mt-5 space-y-3">{trip.notIncluded.map((x) => <li key={x} className="flex gap-3"><Minus aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-stone" />{x}</li>)}</ul></div>
          <div><h2 className="title-md">Good to know</h2><p className="mt-5">{trip.know}</p></div>
        </div>
      </section>

      <section className="border-t border-juniper/15 band">
        <div className="wrap"><h2 className="title-lg mb-10">Or go here instead</h2><div className="grid gap-x-8 gap-y-14 md:grid-cols-2">{others.map((t) => <TripCard key={t.slug} trip={t} />)}</div></div>
      </section>
    </>
  );
}
