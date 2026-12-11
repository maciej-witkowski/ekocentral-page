import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import { contact } from "@/data/site.json";
import { salesPhone } from "@/lib/contact";

export function TrustedPartner() {
  return (
    <section className="bg-surface">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 grid md:grid-cols-2 items-center gap-8 lg:gap-16">
        <div>
          <h2 className="section-title">Marki w programie INTEGRIS+</h2>
          <p className="mt-4 mb-2 text-text-secondary leading-relaxed">
            INTEGRIS+ łączy instalatorów, hurtownie i producentów. Poznaj wybrane marki i sprawdź, kto jeszcze uczestniczy w programie.
          </p>
          <Link href="/integris" className="inline-flex items-center gap-2 font-semibold py-2 hover:underline">
            Poznaj INTEGRIS+ <ArrowRight size={18} />
          </Link>
        </div>
        <div className="bg-white text-navy-900 rounded-xl border border-border p-5">
          <Image src="/images/logo-integris.png" width={220} height={88} className="mx-auto h-auto max-w-full" alt="INTEGRIS+" />
          <ul className="grid grid-cols-2 lg:grid-cols-4 text-center gap-3 pt-5 mt-5 border-t border-gray-200 font-semibold">
            {["Salus", "Uponor", "Thermes", "Werit"].map(brand => <li key={brand}>{brand}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function SalesContact() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12 md:py-16 flex flex-col lg:flex-row justify-between items-center gap-6 text-center lg:text-left">
      <div>
        <h2 className="section-title">Masz listę materiałów?</h2>
        <p className="mt-3 text-text-secondary">Skontaktuj się z nami, żeby sprawdzić ceny i termin dostawy.</p>
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-5">
        <a href={salesPhone} className="action-primary"><Phone size={18} /> {contact.topBarPhone}</a>
        <Link href="/kontakt" className="inline-flex items-center gap-2 font-semibold py-2 hover:underline">
          Napisz do nas <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
