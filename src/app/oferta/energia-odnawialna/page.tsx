import { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";
import services from "@/data/services.json";

const service = services.find((s) => s.slug === "energia-odnawialna")!;

export const metadata: Metadata = {
  title: "Energia odnawialna – pompy ciepła, panele solarne",
  description: service.seo.description,
};

export default function EnergiaOdnawialnaPage() {
  return <ServicePageTemplate service={service} />;
}
