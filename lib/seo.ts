import type { Profile, Site } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

/**
 * JSON-LD entity graph emitted in the root layout: the company as a
 * ProfessionalService, the founder as a Person, and the site itself as a
 * WebSite, cross-linked by @id so search engines see one connected entity.
 * Every fact comes from the content files (site.json, profile.md); nothing
 * is hardcoded here. The registered office is passed through as plain text,
 * which schema.org's `address` accepts alongside PostalAddress.
 */
export function buildStructuredData(site: Site, profile: Profile) {
  const companyId = `${SITE_URL}/#company`;
  const personId = `${SITE_URL}/about/#person`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": companyId,
        name: site.company.name,
        url: SITE_URL,
        email: site.contact.email,
        address: site.company.registeredOffice,
        areaServed: site.location,
        sameAs: [site.socials.linkedin, site.socials.github],
        founder: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        jobTitle: profile.role,
        url: `${SITE_URL}/about`,
        worksFor: { "@id": companyId },
        sameAs: (profile.links ?? []).map((link) => link.url),
      },
      {
        "@type": "WebSite",
        "@id": SITE_URL,
        url: SITE_URL,
        name: site.company.name,
        publisher: { "@id": companyId },
      },
    ],
  };
}
