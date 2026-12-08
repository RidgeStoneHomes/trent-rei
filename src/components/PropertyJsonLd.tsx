import { propertyPath, site, type Property } from "@/config/site";
import { formatMoney } from "@/lib/money";
import { lowestRate } from "@/lib/pricing";
import { siteUrl } from "@/lib/url";

// Structured data for one home, so Google and AI assistants can read its facts directly.
export function PropertyJsonLd({ property: p }: { property: Property }) {
  const url = siteUrl(propertyPath(p.slug));
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "VacationRental",
      "@id": `${url}#rental`,
      name: p.name,
      url,
      description: [p.summary, ...p.story].join(" "),
      brand: { "@type": "Brand", name: site.brand },
      image: p.images.slice(0, 8).map((i) => siteUrl(i.src)),
      address: { "@type": "PostalAddress", addressLocality: "Pottsboro", addressRegion: "TX", postalCode: "75076", addressCountry: "US" },
      containedInPlace: { "@type": "Place", name: "Lake Texoma" },
      telephone: site.phone,
      email: site.email,
      checkinTime: site.policies.checkInTime,
      checkoutTime: site.policies.checkOutTime,
      petsAllowed: p.petFeeCents !== null,
      priceRange: `From ${formatMoney(lowestRate(p))} per night`,
      amenityFeature: p.amenities.map((a) => ({ "@type": "LocationFeatureSpecification", name: a, value: true })),
      containsPlace: {
        "@type": "Accommodation",
        additionalType: "EntirePlace",
        numberOfBedrooms: p.bedrooms,
        numberOfBathroomsTotal: p.baths,
        numberOfRooms: p.bedrooms,
        occupancy: { "@type": "QuantitativeValue", value: p.maxGuests },
        bed: (p.rooms ?? []).map((r) => ({ "@type": "BedDetails", typeOfBed: r.beds })),
      },
      ...(site.facebook ? { sameAs: [site.facebook] } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: site.brand, item: siteUrl("/") },
        { "@type": "ListItem", position: 2, name: p.name, item: url },
      ],
    },
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
