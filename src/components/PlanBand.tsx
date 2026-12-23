import Link from "next/link";
import { Photo } from "./Photo";

export function PlanBand() {
  return (
    <section className="relative overflow-hidden bg-juniper-deep text-white">
      <div className="drift absolute inset-0"><Photo id="skardu" decorative /></div>
      <div aria-hidden="true" className="absolute inset-0 bg-juniper-deep/55" />
      <div className="wrap band relative">
        <h2 className="title-lg max-w-2xl">Tell us your dates. We will tell you what is open.</h2>
        <p className="mt-5 max-w-lg text-lg">Two or three lines are enough: when, how many of you, and how much you like walking uphill.</p>
        <Link href="/contact" className="btn btn-main mt-8">Plan a trip</Link>
      </div>
    </section>
  );
}
