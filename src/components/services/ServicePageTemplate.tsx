import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SalesContact } from "@/components/home/TrustedPartner";
import type services from "@/data/services.json";

export function ServicePageTemplate({ service }: { service: (typeof services)[number] }) {
  return (
    <>
      <PageHero title={service.title} breadcrumbs={[{ label: "Oferta", path: "/oferta" }, { label: service.title }]} />
      <section className="bg-surface">
        <div className="max-w-7xl mx-auto px-6 py-10 md:py-14">
          <h2 className="section-title mb-6">W naszej ofercie</h2>
          <ul className="grid md:grid-cols-2 gap-4">
            {service.products.map(({ name, description }) => (
              <li key={name} className="flex items-start gap-3 p-5 rounded-xl border border-border bg-surface-elevated">
                <Check className="text-mint-500 shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-xl mb-1">{name}</h3>
                  <p className="text-text-secondary leading-relaxed">{description}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link href="/oferta" className="inline-flex items-center gap-2 mt-6 font-semibold hover:underline">
            <ArrowLeft size={18} /> Wszystkie kategorie
          </Link>
        </div>
      </section>
      <SalesContact />
    </>
  );
}
