import { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";
import services from "@/data/services.json";

const service = services.find((s) => s.slug === "technika-grzewcza")!;

export const metadata: Metadata = {
  title: "Nowoczesne rozwiązania grzewcze dla budownictwa",
  description: service.seo.description,
};

export default function TechnikaGrzewczaPage() {
  return <ServicePageTemplate service={service} />;
}
