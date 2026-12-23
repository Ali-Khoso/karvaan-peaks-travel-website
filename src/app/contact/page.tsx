import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Photo } from "@/components/Photo";
import { site } from "@/data/site";
import { getTrip } from "@/data/trips";

export const metadata: Metadata = { title: "Plan a trip", description: "Send Karvaan Peaks your dates and group size." };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ trip?: string | string[] }> }) {
  const { trip } = await searchParams;
  const chosen = typeof trip === "string" ? getTrip(trip) : undefined;
  return (
    <div className="grid lg:min-h-[100svh] lg:grid-cols-2">
      <section className="relative flex min-h-[56svh] items-end overflow-hidden bg-juniper-deep text-white">
        <Photo id="attabad" eager sizes="(min-width:1024px) 50vw, 100vw" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-juniper-deep via-juniper-deep/55 to-juniper-deep/40" />
        <div className="relative px-5 pt-28 pb-12 md:px-12 lg:pb-16">
          <h1 className="text-[clamp(2.6rem,5vw,4.6rem)]">Plan a trip</h1>
          <p className="mt-5 max-w-md text-lg">Rough dates are fine. We will answer with what is open and what we would do.</p>
          <p className="mt-6"><a className="underline decoration-apricot underline-offset-4 break-all" href={`mailto:${site.email}`}>{site.email}</a><br />{site.base}</p>
        </div>
      </section>
      <section aria-label="Enquiry" className="flex items-center px-5 py-16 md:px-12 lg:px-16 lg:pt-28"><div className="w-full max-w-xl"><EnquiryForm initialTrip={chosen?.name} /></div></section>
    </div>
  );
}
