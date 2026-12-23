import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-juniper text-white">
      <div className="wrap"><h1 className="title-xl">This path ends here</h1><p className="mt-5 text-lg">The page has moved or never existed.</p><Link href="/trips" className="btn btn-main mt-8">See the trips</Link></div>
    </section>
  );
}
