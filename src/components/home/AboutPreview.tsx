import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function AboutPreview() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12 md:py-16 grid md:grid-cols-2 items-center gap-8 lg:gap-16">
      <div className="relative aspect-[16/10] rounded-xl overflow-hidden">
        <Image src="/images/building.jpg" fill sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover" alt="Hurtownia Ekocentral przy ul. Grunwaldzkiej w Bydgoszczy" />
      </div>
      <div>
        <Image src="/images/logo-sbs.jpg" width={94} height={42} alt="Grupa SBS" className="mb-5" />
        <h2 className="section-title">Poznaj naszą hurtownię w Bydgoszczy</h2>
        <p className="mt-4 leading-relaxed text-text-secondary">
          Nasz zespół ma blisko 20 lat doświadczenia w branży instalacyjnej.
          Na miejscu pomożemy Ci dobrać urządzenia i osprzęt do konkretnego projektu.
        </p>
        <p className="my-4 leading-relaxed text-text-secondary">
          Należymy do Grupy Zakupowej SBS. Dzięki wspólnym zakupom możemy zaoferować szeroki wybór produktów w konkurencyjnych cenach.
        </p>
        <Link href="/o-nas" className="inline-flex items-center gap-2 font-semibold py-2 hover:underline">
          Więcej o Ekocentral <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
