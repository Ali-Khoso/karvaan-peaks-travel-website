import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PlanBand } from "@/components/PlanBand";
import { TripList } from "@/components/TripList";

export const metadata: Metadata = { title: "Trips", description: "Six small-group trips in northern Pakistan, from an easy week in Hunza to three weeks on the Baltoro Glacier." };

export default function TripsPage() {
  return (
    <>
      <PageHero photo="passu" title="The trips" text="Start with how much you want to walk. The easy trips stay on roads and short paths. The hard one is three weeks on a glacier." />
      <section className="band"><div className="wrap"><TripList /></div></section>
      <PlanBand />
    </>
  );
}
