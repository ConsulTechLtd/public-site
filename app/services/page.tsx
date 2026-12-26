import type { Metadata } from "next";
import { ServiceIcon } from "@/components/illustrations";
import { loadServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Software development, technical leadership, and technical management " +
    "consultancy services.",
};

export default function ServicesPage() {
  const services = loadServices();
  return (
    <div>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-primary">
        Services
      </h1>
      <p className="mt-4 max-w-prose">
        We take on contract engagements in software development, technical
        leadership, and technical management. Outside IR35 is our preference but
        we&apos;re also open to Inside IR35 contracts where the terms are right.
      </p>
      <ul className="mt-8 grid gap-4">
        {services.map((service) => (
          <li key={service.slug} className="rounded-lg bg-surface p-6">
            <div className="flex items-center gap-3">
              <ServiceIcon
                slug={service.slug}
                className="h-6 w-6 shrink-0 text-accent"
              />
              <h2 className="text-lg font-semibold">{service.title}</h2>
            </div>
            <p className="mt-2 max-w-prose text-sm leading-6 text-muted-foreground">
              {service.summary}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
