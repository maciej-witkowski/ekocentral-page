import { Metadata } from "next";
import { salesPhone } from "@/lib/contact";
import Image from "next/image";
import { PageHero } from "@/components/shared/PageHero";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";

export const metadata: Metadata = {
  title: "O nas - hurtownia instalacyjna z wysoką jakością produktów",
  description:
    "Poznaj historię naszej hurtowni instalacyjnej, która oferuje wysokiej jakości produkty grzewcze i sanitarne. Dzięki szybkiej dostawie, wsparciu technicznemu oraz konkurencyjnym cenom, zyskaliśmy zaufanie fachowców w branży.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="O nas"
        breadcrumbs={[{ label: "O nas" }]}
      />

      {/* Kim jesteśmy */}
      <section className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <AnimatedSection>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl dark:shadow-black/20">
                <Image
                  src="/images/building.jpg"
                  alt="Siedziba EKOCENTRAL"
                  width={700}
                  height={500}
                  className="w-full h-auto object-cover"
                />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <h2 className="section-title mb-5">Hurtownia instalacyjna w Bydgoszczy</h2>
              <p className="text-text-secondary leading-relaxed mb-4">
                Przy ul. Grunwaldzkiej 227 zaopatrujemy instalatorów i klientów indywidualnych.
                Oferujemy urządzenia i osprzęt do instalacji grzewczych, sanitarnych i gazowych
                oraz systemów wykorzystujących odnawialne źródła energii.
              </p>
              <p className="text-text-secondary leading-relaxed">
                Przynieś projekt lub listę materiałów. Pomożemy dobrać produkty,
                sprawdzimy dostępność i ustalimy termin dostawy.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Grupa SBS */}
      <section className="py-10 md:py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <AnimatedSection>
              <span className="text-mint-500 font-semibold text-sm uppercase tracking-widest">
                Partnerstwo
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">
                Ekocentral – Członek Grupy Zakupowej SBS
              </h2>
              <div className="w-16 h-1 rounded-full bg-mint-500 mx-auto mb-8" />
              <p className="text-text-secondary leading-relaxed mb-4">
                Z dumą informujemy, że Ekocentral jest częścią prestiżowej Grupy
                Zakupowej SBS – największej w Polsce organizacji zrzeszającej
                hurtownie i sklepy instalacyjne. Dzięki tej współpracy możemy
                oferować naszym klientom najwyższej jakości produkty w
                konkurencyjnych cenach oraz dostęp do innowacyjnych rozwiązań w
                branży instalacyjnej i grzewczej.
              </p>
              <p className="text-text-secondary leading-relaxed">
                Ekocentral to firma stworzona przez doświadczoną załogę z blisko
                20-letnim doświadczeniem, specjalizująca się w sprzedaży
                nowoczesnych systemów grzewczych, wodno-kanalizacyjnych i
                instalacyjnych. Naszą misją jest dostarczanie ekologicznych i
                energooszczędnych rozwiązań, które spełniają oczekiwania zarówno
                profesjonalistów, jak i klientów indywidualnych.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <WhyChooseUs />

      {/* CTA */}
      <section className="py-16 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection>
            <a
              href={salesPhone}
              className="inline-flex items-center px-8 py-4 bg-mint-500 text-navy-900 font-semibold rounded-xl hover:bg-mint-400 transition-all hover:shadow-xl hover:shadow-mint-500/25 text-lg"
            >
              Zadzwoń do działu sprzedaży
            </a>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
