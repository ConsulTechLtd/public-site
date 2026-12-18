import type { Metadata } from "next";
import { loadSite } from "@/lib/content";

export const metadata: Metadata = {
  title: "Legal",
  description: "Company registration and legal information.",
};

export default function LegalPage() {
  const site = loadSite();
  const { company } = site;
  const rows: Array<[string, string]> = [
    ["Company name", company.name],
    ["Company number", company.registrationNumber],
    ["Registered office", company.registeredOffice],
    ["VAT number", company.vatNumber ?? "Not VAT registered"],
    ["Location", site.location],
  ];
  return (
    <div className="max-w-prose">
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-primary">
        Legal
      </h1>
      <dl className="mt-8 divide-y rounded-lg border">
        {rows.map(([label, value]) => (
          <div
            key={label}
            className="grid gap-1 px-5 py-3 sm:grid-cols-3 sm:gap-4"
          >
            <dt className="font-medium">{label}</dt>
            <dd className="text-muted-foreground sm:col-span-2">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 text-sm text-muted-foreground">
        Questions about this information? Email{" "}
        <a
          href={`mailto:${site.contact.email}`}
          className="underline underline-offset-4 hover:text-primary"
        >
          {site.contact.email}
        </a>
        .
      </p>
    </div>
  );
}
