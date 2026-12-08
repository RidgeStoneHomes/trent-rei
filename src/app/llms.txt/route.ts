import { listedProperties, propertyPath, site, hasComingSoon } from "@/config/site";
import { faqs } from "@/content/faq";
import { areaGuide } from "@/content/guide";
import { guides } from "@/content/guides";
import { propertyFacts } from "@/lib/facts";
import { siteUrl } from "@/lib/url";

// /llms.txt: a plain-language summary of Reynolds Retreats for AI assistants and answer
// engines (ChatGPT, Claude, Perplexity, Google AI Overviews). Built from the same config as
// the website, so prices and policies here are always current.
export const revalidate = 3600;

export function GET() {
  const homes = listedProperties
    .map((p) => {
      const facts = propertyFacts(p).map((f) => `- **${f.label}:** ${f.value}`).join("\n");
      const amenities = p.amenities.map((a) => `- ${a}`).join("\n");
      return `## ${p.name}\n\n${p.summary}\n\n${facts}\n\n### Amenities\n\n${amenities}\n\n### Best for\n\nFamily reunions, golf weekends, holiday gatherings, milestone birthdays and anniversaries, and groups of friends up to ${p.maxGuests}.\n\nPage: ${siteUrl(propertyPath(p.slug))}`;
    })
    .join("\n\n");

  const body = `# ${site.brand}

> ${site.brand} is a family-owned collection of private luxury vacation homes on Lake Texoma in Pottsboro, Texas (North Texas, about 75 minutes north of Dallas). Owned and hosted by ${site.hostName}. Guests get the best rate by booking direct at ${siteUrl("/")}.

${homes}
${hasComingSoon ? "\nA second home half a mile away is coming soon.\n" : ""}
## Extended and corporate stays

Monthly stays (30+ nights) for project crews, relocating families, insurance (ALE) placements and travel nurses, near Sherman and Denison. Details and quote requests: ${siteUrl("/extended-stays")}

## Around Lake Texoma

${areaGuide.map((g) => `- **${g.place}** (${g.category}): ${g.note}`).join("\n")}

## Trip guides

${guides.map((g) => `- [${g.title}](${siteUrl(`/guides/${g.slug}`)}): ${g.description}`).join("\n")}

## Frequently asked questions

${faqs.map((f) => `**${f.q}**\n${f.a}`).join("\n\n")}

## Contact

- Website: ${siteUrl("/")}
- Phone or text: ${site.phone} (${site.contactName})
- Email: ${site.email}
${site.facebook ? `- Facebook: ${site.facebook}\n` : ""}`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
