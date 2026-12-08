import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { cancellationSentence, depositSentence, getProperty, hasComingSoon, listedProperties, propertyPath, site } from "@/config/site";
import { ComingSoonCard } from "@/components/ComingSoonCard";
import { OwnerRezWidget } from "@/components/OwnerRezWidget";
import { PropertyJsonLd } from "@/components/PropertyJsonLd";
import { propertyFacts } from "@/lib/facts";
import { Media } from "@/components/Media";
import { Gallery } from "@/components/Gallery";
import { BookingWidget } from "@/components/BookingWidget";
import { bookedNights } from "@/lib/availability";
import { addDays, isIsoDate, todayLocal } from "@/lib/dates";
import { formatMoney } from "@/lib/money";
import { lowestRate } from "@/lib/pricing";
import { RateTable } from "@/components/RateTable";
import { LeadForm } from "@/components/LeadForm";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProperty((await params).slug);
  if (p?.comingSoon) return {};
  if (!p) return {};
  const description = `${p.name}: ${p.bedrooms}-bedroom luxury vacation home in Pottsboro on Lake Texoma, sleeps ${p.maxGuests}. ${p.highlights.slice(0, 3).join(". ")}. Book direct for the best rate.`;
  const ogImage = p.heroPhoto?.src ?? p.images[0]?.src;
  return {
    title: `${p.name} · Luxury Lake Texoma Vacation Rental`,
    description,
    alternates: { canonical: propertyPath(p.slug) },
    openGraph: { title: `${p.name} · Lake Texoma`, description, url: propertyPath(p.slug), images: ogImage ? [{ url: ogImage }] : undefined },
  };
}

export default async function PropertyPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const property = getProperty((await params).slug);
  const q = await searchParams;
  const initial = isIsoDate(q.checkIn) && isIsoDate(q.checkOut) ? { checkIn: q.checkIn, checkOut: q.checkOut, guests: Number(q.guests) || 2 } : undefined;
  if (!property) notFound();
  // Homes that aren't public yet stay hidden behind the "Coming soon" card
  if (property.comingSoon) redirect("/stays#coming-soon");
  // If the database isn't reachable yet, still show the home and offer contact instead of booking
  let booked: string[] = [];
  let bookingOpen = true;
  try {
    booked = await bookedNights(property.slug);
  } catch (err) {
    console.error("[stays] availability unavailable:", err);
    bookingOpen = false;
  }
  const other = listedProperties.find((p) => p.slug !== property.slug);

  return (
    <>
      <PropertyJsonLd property={property} />
      <section className="container-x pt-10">
        <p className="eyebrow animate-rise">{property.location}</p>
        <h1 className="mt-3 animate-rise text-5xl [animation-delay:100ms] sm:text-6xl">{property.name}</h1>
        <p className="mt-3 animate-rise text-lg text-ink-soft [animation-delay:200ms]">{property.headline}</p>
        <div className="relative mt-8 grid h-[28rem] animate-rise grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-3xl [animation-delay:300ms]">
          <div className="col-span-4 row-span-2 overflow-hidden sm:col-span-2">
            <Media property={property} index={0} size="full" eager className="h-full w-full transition duration-700 hover:scale-105" label="Photo coming soon" />
          </div>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="hidden overflow-hidden sm:block">
              <Media property={property} index={i} eager className="h-full w-full transition duration-700 hover:scale-105" />
            </div>
          ))}
          <Gallery photos={property.images} name={property.name} />
        </div>
        {property.video && (
          <div className="mt-10">
            <p className="eyebrow">Video tour</p>
            <video
              src={property.video.src}
              poster={property.video.poster}
              controls
              playsInline
              preload="none"
              className="mt-3 aspect-video w-full rounded-3xl bg-ink object-cover"
              aria-label={property.video.title}
            />
          </div>
        )}
      </section>

      <section className="container-x grid gap-12 py-14 lg:grid-cols-[1fr_26rem]">
        <div>
          <p className="text-sm uppercase tracking-wider text-ink-soft">
            {property.bedrooms} bedrooms · {property.beds} beds · {property.baths} baths · sleeps {property.maxGuests}
          </p>
          <p className="mt-6 font-display text-2xl leading-snug">{property.summary}</p>
          <div className="prose-luxe mt-6">{property.story.map((s, i) => <p key={i}>{s}</p>)}</div>

          <h2 className="mt-12 text-3xl">Highlights</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {property.highlights.map((h) => (
              <li key={h} data-reveal className="card !p-4 text-sm transition hover:-translate-y-0.5 hover:shadow-md"><span className="text-ember">✦</span> {h}</li>
            ))}
          </ul>

          {property.rooms && (
            <>
              <h2 className="mt-12 text-3xl">Where you'll sleep</h2>
              {property.sleepIntro && <p className="mt-3 max-w-2xl text-ink-soft">{property.sleepIntro}</p>}
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {property.rooms.map((r) => (
                  <div key={r.name} data-reveal className="card overflow-hidden !bg-white !p-0 transition hover:-translate-y-0.5 hover:shadow-md">
                    {r.photo && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={r.photo.sm ?? r.photo.src} alt={r.photo.alt} loading="lazy" decoding="async" className="aspect-[3/2] w-full object-cover" />
                    )}
                    <div className="p-6">
                    <p className="font-display text-2xl">{r.name}</p>
                    <p className="text-xs uppercase tracking-wider text-brass-dark">{r.beds}</p>
                    <p className="mt-2 text-sm text-ink-soft">{r.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {property.spaces ? (
            <div className="mt-12 grid gap-10 sm:grid-cols-2">
              {property.spaces.map((sp) => (
                <div key={sp.title}>
                  <h2 className="text-3xl">{sp.title}</h2>
                  {sp.blurb && <p className="mt-2 text-sm text-ink-soft">{sp.blurb}</p>}
                  <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                    {sp.items.map((i) => <li key={i}>· {i}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <>
              <h2 className="mt-12 text-3xl">Amenities</h2>
              <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-ink-soft sm:grid-cols-3">
                {property.amenities.map((a) => <li key={a}>· {a}</li>)}
              </ul>
            </>
          )}

          {property.nearby && (
            <>
              <h2 className="mt-12 text-3xl">Getting around</h2>
              <div className="mt-5 grid grid-cols-3 gap-4">
                {property.nearby.map((n) => (
                  <div key={n.place} className="card !p-4 text-center">
                    <p className="font-display text-2xl">{n.distance}</p>
                    <p className="text-xs uppercase tracking-wider text-ink-soft">{n.place}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          <div data-reveal className="relative mt-12 overflow-hidden rounded-2xl bg-lake-deep p-8 text-sand">
            <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 animate-glow rounded-full bg-ember/25 blur-3xl" />
            <p className="eyebrow !text-brass-light">Included with every direct stay</p>
            <h3 className="mt-2 text-3xl">The Insider Portal</h3>
            <p className="mt-3 text-sand/80">
              Your private trip page with arrival details, your digital Guest Pass, and private offers from the local
              partners we're adding around the lake.
            </p>
            <Link href="/experiences" className="btn-brass mt-6">Learn more</Link>
          </div>

          <h2 className="mt-12 text-3xl">{property.name} at a glance</h2>
          <dl className="mt-4 divide-y divide-ink/10 rounded-2xl bg-white/70 px-5 text-sm ring-1 ring-ink/5">
            {propertyFacts(property).map((f) => (
              <div key={f.label} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
                <dt className="font-medium">{f.label}</dt>
                <dd className="text-ink-soft">{f.value}</dd>
              </div>
            ))}
          </dl>

          <RateTable property={property} today={todayLocal()} until={addDays(todayLocal(), site.policies.bookingWindowDays)} />

          <h2 className="mt-12 text-3xl">Good to know</h2>
          <div className="mt-5 grid gap-6 text-sm sm:grid-cols-3">
            <div>
              <p className="font-medium">Check-in / out</p>
              <p className="mt-1 text-ink-soft">After {site.policies.checkInTime} · Before {site.policies.checkOutTime}</p>
            </div>
            <div>
              <p className="font-medium">Cancellation</p>
              <p className="mt-1 text-ink-soft">{cancellationSentence()}</p>
              <p className="mt-3 font-medium">Security deposit</p>
              <p className="mt-1 text-ink-soft">{depositSentence()}</p>
            </div>
            <div>
              <p className="font-medium">House rules</p>
              <ul className="mt-1 text-ink-soft">{property.houseRules.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
            {property.cameraDisclosure && (
              <div className="sm:col-span-3">
                <p className="font-medium">Security cameras</p>
                <p className="mt-1 text-ink-soft">{property.cameraDisclosure}</p>
              </div>
            )}
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          {property.comingSoon ? (
            <div id="book" className="card !bg-white">
              <p className="eyebrow">Opening soon</p>
              <p className="mt-2 font-display text-3xl">{property.name} is almost ready.</p>
              <p className="mt-2 text-sm text-ink-soft">Join the guest list and we'll let you know the moment dates open.</p>
              <div className="mt-5"><LeadForm source={property.slug} compact /></div>
              <p className="mt-4 text-xs text-ink-soft">Need room now? <Link href={propertyPath("ironwood-acres")} className="underline">Ironwood Acres</Link> is half a mile away and booking today.</p>
            </div>
          ) : (
          <BookingWidget
            slug={property.slug}
            today={todayLocal()}
            lastCheckIn={addDays(todayLocal(), site.policies.bookingWindowDays)}
            booked={booked}
            maxGuests={property.maxGuests}
            minNights={property.minNights}
            allowsPets={property.petFeeCents !== null}
            baseRateCents={lowestRate(property)}
            initial={initial}
            bookingOpen={bookingOpen}
          />
          )}
          {!property.comingSoon && <p className="mt-3 text-center text-xs text-ink-soft">
            Rates vary by season · Cleaning {formatMoney(property.cleaningFeeCents)}
            {property.stayDiscounts?.length ? ` · Save up to ${Math.max(...property.stayDiscounts.map((d) => d.percent))}% on longer stays` : ""}
          </p>}
        </aside>
      </section>

      {property.ownerRezWidget && (
        <section id="inquire" className="scroll-mt-24 border-t border-ink/5 bg-white/60">
          <div className="container-x py-16">
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow">Have a question?</p>
              <h2 className="mt-3 text-4xl">Send us an inquiry</h2>
              <p className="mt-3 text-ink-soft">Ask about dates, groups or special requests and we'll get back to you quickly.</p>
            </div>
            <div className="mx-auto mt-8 max-w-3xl">
              <OwnerRezWidget propertyId={property.ownerRezWidget.propertyId} widgetId={property.ownerRezWidget.widgetId} />
            </div>
          </div>
        </section>
      )}

      {other && (
        <section className="border-t border-ink/5">
          <div className="container-x flex flex-wrap items-center justify-between gap-6 py-12">
            <div>
              <p className="eyebrow">Also consider</p>
              <p className="mt-2 font-display text-3xl">{other.name}</p>
              <p className="text-sm text-ink-soft">{other.headline}</p>
            </div>
            <Link href={propertyPath(other.slug)} className="btn-ghost">View {other.name}</Link>
          </div>
        </section>
      )}
      {!other && hasComingSoon && (
        <section className="border-t border-ink/5">
          <div className="container-x py-12"><ComingSoonCard className="mx-auto max-w-3xl" /></div>
        </section>
      )}

      {/* Mobile: keep the price and a jump to the calendar in reach */}
      <div className="no-print fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-ink/10 bg-sand/95 px-4 py-3 backdrop-blur lg:hidden">
        <p className="text-sm">
          {property.comingSoon ? <span className="font-display text-2xl">Opening soon</span> : <>from <span className="font-display text-2xl">{formatMoney(lowestRate(property))}</span> / night</>}
        </p>
        <a href="#book" className="btn-primary !py-2.5">{property.comingSoon ? "Get notified" : "Check dates"}</a>
      </div>
      <div aria-hidden className="h-16 lg:hidden" />
    </>
  );
}
