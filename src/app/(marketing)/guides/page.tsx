import Link from "next/link";
import { guides } from "@/content/guides";

export const metadata = {
  title: "Lake Texoma Trip Guides",
  description: "Planning guides for Lake Texoma: large-group rentals, golf weekends, and things to do near Highport Marina and Pottsboro, Texas.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndex() {
  return (
    <section className="container-x py-16 sm:py-20">
      <p className="eyebrow">Lake Texoma</p>
      <h1 className="mt-3 text-5xl sm:text-6xl">Trip guides</h1>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {guides.map((g) => (
          <Link key={g.slug} href={`/guides/${g.slug}`} className="group overflow-hidden rounded-3xl bg-white ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={g.photo} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <div className="p-5">
              <h2 className="font-display text-2xl">{g.title}</h2>
              <p className="mt-2 text-sm text-ink-soft">{g.description}</p>
              <span className="mt-3 inline-block text-xs uppercase tracking-wider text-brass-dark">Read the guide →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
