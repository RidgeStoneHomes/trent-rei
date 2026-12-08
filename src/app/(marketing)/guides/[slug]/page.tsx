import Link from "next/link";
import { notFound } from "next/navigation";
import { guides, getGuide } from "@/content/guides";
import { site } from "@/config/site";
import { siteUrl } from "@/lib/url";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: { title: g.title, description: g.description, url: `/guides/${g.slug}`, images: [{ url: g.photo }] },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const url = siteUrl(`/guides/${g.slug}`);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.title,
      description: g.description,
      image: siteUrl(g.photo),
      url,
      author: { "@type": "Organization", name: site.brand, url: siteUrl("/") },
      publisher: { "@type": "Organization", name: site.brand, url: siteUrl("/") },
      about: { "@type": "Place", name: "Lake Texoma" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: g.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  const others = guides.filter((o) => o.slug !== g.slug);

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <header className="container-x max-w-3xl pt-12">
        <Link href="/guides" className="eyebrow">Lake Texoma guides</Link>
        <h1 className="mt-3 text-4xl leading-tight sm:text-5xl">{g.title}</h1>
        <p className="mt-5 text-lg text-ink-soft">{g.intro}</p>
      </header>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={g.photo} alt="" className="container-x mt-10 aspect-[16/9] max-w-4xl rounded-3xl object-cover !px-0" />
      <div className="container-x max-w-3xl py-12">
        {g.sections.map((s) => (
          <section key={s.heading} className="mt-10 first:mt-0">
            <h2 className="text-3xl">{s.heading}</h2>
            {s.body.map((p, i) => <p key={i} className="mt-4 leading-relaxed text-ink-soft">{p}</p>)}
            {s.list && (
              <ul className="mt-4 space-y-2">
                {s.list.map((li) => <li key={li} className="flex gap-3 text-ink-soft"><span className="text-ember">✦</span>{li}</li>)}
              </ul>
            )}
          </section>
        ))}

        <section className="mt-14">
          <h2 className="text-3xl">Quick answers</h2>
          <dl className="mt-4 divide-y divide-ink/10">
            {g.faqs.map((f) => (
              <div key={f.q} className="py-4">
                <dt className="font-medium">{f.q}</dt>
                <dd className="mt-1 text-ink-soft">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-14 rounded-3xl bg-lake-deep p-8 text-sand">
          <p className="font-display text-3xl">Stay at Ironwood Acres</p>
          <p className="mt-2 text-sand/80">Sleeps 12 · putting green · 7-person hot tub · game room · 2 miles from Highport Marina.</p>
          <Link href="/ironwood-acres" className="btn-brass mt-6">See photos & check dates</Link>
        </div>

        {others.length > 0 && (
          <div className="mt-12">
            <p className="eyebrow">More guides</p>
            <ul className="mt-3 space-y-2">
              {others.map((o) => <li key={o.slug}><Link href={`/guides/${o.slug}`} className="underline">{o.title}</Link></li>)}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}
