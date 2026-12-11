import { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";
import services from "@/data/services.json";

const service = services.find((s) => s.slug === "technika-sanitarna")!;

export const metadata: Metadata = {
  title: "Technika sanitarna – armatura, ceramika, systemy odpływowe",
  description: service.seo.description,
};

export default function TechnikaSanitarnaPage() {
  return <ServicePageTemplate service={service} />;
}
