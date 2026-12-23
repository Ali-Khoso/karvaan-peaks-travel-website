"use client";

import { useState, type FormEvent } from "react";
import { MONTHS_LONG, site } from "@/data/site";
import { trips } from "@/data/trips";

/** Writes the enquiry as an email in the visitor's own mail app. Nothing is stored. */
export function EnquiryForm({ initialTrip = "" }: { initialTrip?: string }) {
  const [message, setMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const body = [`Name: ${v("name")}`, `Trip: ${v("trip")}`, `Month: ${v("month")}`, `People: ${v("people")}`, "", v("note")].join("\n").trim();
    setCopied(false);
    setMessage(body);
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Trip enquiry: ${v("trip")}`)}&body=${encodeURIComponent(body)}`;
  };

  const copy = async () => {
    try { await navigator.clipboard.writeText(`To: ${site.email}\n\n${message}`); setCopied(true); } catch { setCopied(false); }
  };

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <label className="sm:col-span-2"><span className="mb-1.5 block font-semibold">Your name</span><input className="field" name="name" autoComplete="name" required /></label>
      <label className="sm:col-span-2"><span className="mb-1.5 block font-semibold">Trip</span>
        <select key={initialTrip} className="field" name="trip" defaultValue={initialTrip || "Not sure yet"}>
          <option>Not sure yet</option>{trips.map((t) => <option key={t.slug}>{t.name}</option>)}
        </select></label>
      <label><span className="mb-1.5 block font-semibold">Month</span>
        <select className="field" name="month" defaultValue="Flexible"><option>Flexible</option>{MONTHS_LONG.slice(3, 10).map((m) => <option key={m}>{m}</option>)}</select></label>
      <label><span className="mb-1.5 block font-semibold">People</span><input className="field" name="people" type="number" min={1} max={12} defaultValue={2} required /></label>
      <label className="sm:col-span-2"><span className="mb-1.5 block font-semibold">Anything we should know</span><textarea className="field min-h-32" name="note" placeholder="Walking experience, health, dates you cannot move" /></label>
      <div className="sm:col-span-2">
        <button className="btn bg-juniper text-white hover:bg-juniper-soft" type="submit">Write the email</button>
        <p className="mt-3 text-sm text-stone">This opens your email app with the message ready to send.</p>
      </div>
      {message && (
        <div role="status" className="rounded-xl bg-glacier p-5 sm:col-span-2">
          <p className="font-semibold">Your message is ready. Press send in your email app.</p>
          <p className="mt-1">If nothing opened, copy it and send it to <span className="break-all">{site.email}</span>.</p>
          <button type="button" onClick={copy} className="btn btn-line mt-4">{copied ? "Copied" : "Copy message"}</button>
        </div>
      )}
    </form>
  );
}
