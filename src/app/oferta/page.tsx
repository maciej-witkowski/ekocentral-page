import { Metadata } from "next";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { SalesContact } from "@/components/home/TrustedPartner";
import { PageHero } from "@/components/shared/PageHero";
export const metadata: Metadata = {
  title: "Oferta instalacji i usług - wysoka jakość i szybka dostawa",
  description:
    "Zapoznaj się z naszą ofertą instalacji i usług. Oferujemy wysoką jakość produktów, szybką dostawę, wsparcie techniczne oraz konkurencyjne ceny.",
};

export default function OfertaPage() {
  return (
    <>
      <PageHero
        title="Oferta"
        breadcrumbs={[{ label: "Oferta" }]}
      />

      <ServicesGrid />
      <SalesContact />
    </>
  );
}
