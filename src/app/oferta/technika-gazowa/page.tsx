import { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";
import services from "@/data/services.json";

const service = services.find((s) => s.slug === "technika-gazowa")!;

export const metadata: Metadata = {
  title: "Technika gazowa – kotły, armatura, zabezpieczenia",
  description: service.seo.description,
};

export default function TechnikaGazowaPage() {
  return <ServicePageTemplate service={service} />;
}
