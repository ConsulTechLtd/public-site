import { describe, expect, it } from "vitest";
import { loadProfile, loadSite } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { buildStructuredData } from "./seo";

type Node = Record<string, unknown>;

describe("buildStructuredData", () => {
  const site = loadSite();
  const profile = loadProfile();
  const [company, person, website] = buildStructuredData(site, profile)[
    "@graph"
  ] as Node[];

  it("describes the company as a ProfessionalService", () => {
    expect(company["@type"]).toBe("ProfessionalService");
    expect(company["name"]).toBe(site.company.name);
    expect(company["email"]).toBe(site.contact.email);
    expect(company["sameAs"] as string[]).toContain(site.socials.linkedin);
  });

  it("links company, founder and site together by @id", () => {
    const personId = `${SITE_URL}/about/#person`;
    const companyId = `${SITE_URL}/#company`;
    expect(company["@id"]).toBe(companyId);
    expect(company["founder"]).toEqual({ "@id": personId });
    expect(person["@id"]).toBe(personId);
    expect(person["worksFor"]).toEqual({ "@id": companyId });
    expect(website["publisher"]).toEqual({ "@id": companyId });
  });

  it("carries the founder's personal links, not the company's", () => {
    const personal = (profile.links ?? []).map((link) => link.url);
    expect(person["sameAs"]).toEqual(personal);
    expect(person["sameAs"] as string[]).not.toContain(site.socials.linkedin);
  });
});
