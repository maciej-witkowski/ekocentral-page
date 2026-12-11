import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { contact, hours } from "@/data/site.json";
import { directions, salesPhone } from "@/lib/contact";

export function HeroSection() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-900 text-white">
        <Image src="/images/building-drone.jpg" alt="" fill priority
          className="-z-20 object-cover object-[65%_50%] md:object-[50%_46%]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy-900 via-navy-900/85 to-navy-900/70 lg:via-navy-900/70 lg:to-navy-900/10" />
        <div className="max-w-7xl mx-auto px-6 py-9 md:py-16">
          <p className="text-mint-300 uppercase text-xs font-bold tracking-[0.16em]">
            Ekocentral &nbsp; / &nbsp; {contact.address.city}
          </p>
          <h1 className="my-4 md:my-5 text-[clamp(2rem,10vw,3.75rem)] font-bold leading-[1.05] tracking-tight">
            Hurtownia instalacyjna<br />
            <span className="text-mint-400">dla fachowców</span>
          </h1>
          <p className="text-gray-100 leading-relaxed md:text-lg max-w-lg">
            Dobierzemy urządzenia i materiały do Twojej instalacji. Zapytaj dział sprzedaży o ceny i dostępność.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-5 md:mt-8">
            <a href={salesPhone} className="action-primary">
              <Phone size={18} /> Zadzwoń do działu sprzedaży
            </a>
            <a href="#oferta" className="inline-flex items-center justify-center gap-3 px-6 py-3 rounded-lg bg-navy-900/50 border border-white/50 hover:bg-navy-900 font-semibold">
              Zobacz ofertę <ArrowDown size={18} />
            </a>
          </div>
        </div>
      </section>
      <div className="bg-gray-100 dark:bg-surface">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap flex-col lg:flex-row lg:items-center gap-1 lg:gap-8 text-sm md:text-base">
          <strong className="flex items-center gap-2"><MapPin size={18} />{contact.address.street}, {contact.address.city}</strong>
          <span>Pon.–pt. {hours.weekdays.open}–{hours.weekdays.close} · Sob. {hours.saturday.open}–{hours.saturday.close}</span>
          <a href={directions} className="inline-flex items-center gap-1 font-semibold hover:underline lg:ml-auto py-1">
            Wyznacz trasę <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </>
  );
}
