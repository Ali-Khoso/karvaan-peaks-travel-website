import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { PlanBand } from "@/components/PlanBand";
import { MONTHS, MONTHS_LONG } from "@/data/site";
import { trips } from "@/data/trips";

export const metadata: Metadata = { title: "When to go", description: "Which northern Pakistan trips run in which months, and what to pack for the altitude." };

const QUESTIONS = [
  ["Will the altitude make me ill?", "It can affect anyone, fit or not. Headache and poor sleep are common above about 3,000 m. We climb gradually, and if symptoms get worse we go down. Speak to your doctor before you book."],
  ["What if the road is closed?", "Landslides and snow close roads here every year. Each plan has a second option, and your guide will choose it early rather than wait and hope."],
  ["Do I need a visa?", "Most foreign visitors do. Rules change, so check the Pakistan government's online visa site before you buy flights."],
  ["Is there signal?", "In the main towns, usually. On the treks, assume none and tell your family so."],
  ["What should I pack?", "Broken-in walking shoes, a warm jacket, a rain layer, sun cream, a head torch and any medicine you take. Nights are cold at altitude even in August."],
];

export default function PlanPage() {
  return (
    <>
      <PageHero photo="phander" title="When to go" text="Hunza is open from blossom to autumn gold. The high plains and treks have a much shorter summer." />
      <section className="band">
        <div className="wrap">
          <h2 className="title-lg mb-10">What runs when</h2>
          <div className="hidden md:block">
            <table className="w-full table-fixed text-left">
              <thead><tr><th scope="col" className="w-[30%] pb-3 font-semibold">Trip</th>{MONTHS.map((m, i) => <th key={m} scope="col" abbr={MONTHS_LONG[i]} className="pb-3 text-center text-sm font-medium text-stone">{m}</th>)}</tr></thead>
              <tbody>
                {trips.map((t) => (
                  <tr key={t.slug} className="border-t border-juniper/20">
                    <th scope="row" className="py-4 pr-4 font-semibold"><Link className="hover:underline underline-offset-4" href={`/trips/${t.slug}`}>{t.name}</Link></th>
                    {MONTHS.map((m, i) => {
                      const on = t.months.includes(i + 1);
                      return <td key={m} className="px-[1px]">{on ? <span className={`block h-7 bg-apricot ${t.months[0] === i + 1 ? "rounded-l-full" : ""} ${t.months.at(-1) === i + 1 ? "rounded-r-full" : ""}`}><span className="sr-only">Runs</span></span> : <span className="sr-only">Closed</span>}</td>;
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="md:hidden">
            {trips.map((t) => <li key={t.slug} className="border-t border-juniper/20 py-4"><Link href={`/trips/${t.slug}`} className="font-semibold underline-offset-4 hover:underline">{t.name}</Link><p className="text-stone">{MONTHS_LONG[t.months[0] - 1]} to {MONTHS_LONG[t.months.at(-1)! - 1]}</p></li>)}
          </ul>
        </div>
      </section>
      <section className="bg-glacier band">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <h2 className="title-lg">Questions people ask first</h2>
          <div>
            {QUESTIONS.map(([q, a]) => (
              <details key={q} className="group border-t border-juniper/25">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-semibold [&::-webkit-details-marker]:hidden">{q}<span aria-hidden="true" className="text-2xl transition-transform group-open:rotate-45">+</span></summary>
                <p className="max-w-xl pb-6">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <PlanBand />
    </>
  );
}
