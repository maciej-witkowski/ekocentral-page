import { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { ContactForm } from "@/components/shared/ContactForm";
import { Phone, Mail, MapPin, Clock, Users, ShoppingCart, Calculator } from "lucide-react";
import siteData from "@/data/site.json";
import { directions } from "@/lib/contact";
import { formatPhone } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Kontakt z hurtownią instalacyjną",
  description:
    "Skontaktuj się z nami, aby uzyskać więcej informacji o produktach, wsparciu technicznym i cenach. Sprawdź naszą ofertę i skontaktuj się z nami już dziś.",
};

const departmentIcons: Record<string, React.ReactNode> = {
  "Dział sprzedaży": <Users className="w-4 h-4" />,
  "Zakupy": <ShoppingCart className="w-4 h-4" />,
  "Księgowość": <Calculator className="w-4 h-4" />,
};

export default function KontaktPage() {
  const { contact, hours } = siteData;

  return (
    <>
      <PageHero title="Kontakt" breadcrumbs={[{ label: "Kontakt" }]} />

      <section className="py-9 md:py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact info */}
            <AnimatedSection>
              <h2 className="text-3xl font-bold text-foreground mb-8">
                Skontaktuj się z nami
              </h2>

              <div className="space-y-6">
                {/* Phone departments */}
                <div className="flex items-start gap-3 p-4 sm:p-6 rounded-xl bg-surface hover:bg-mint-200/20 dark:hover:bg-mint-500/10 transition-colors">
                  <div className="hidden sm:flex w-12 h-12 rounded-xl bg-mint-500/15 items-center justify-center text-mint-500 flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-4">Telefon</h3>
                    <div className="space-y-4">
                      {contact.departments.map((dept) => (
                        <div key={dept.name}>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-mint-500">
                              {departmentIcons[dept.name]}
                            </span>
                            <span className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
                              {dept.name}
                            </span>
                          </div>
                          <div className="sm:pl-6">
                            {dept.contacts.map((c) => (
                              <a
                                key={c.phone}
                                href={`tel:${formatPhone(c.phone)}`}
                                className="flex min-h-11 flex-wrap items-center justify-between gap-x-2 text-sm text-text-secondary hover:text-mint-500 transition-colors py-0.5"
                              >
                                <span className="font-medium text-foreground/80">{c.person}</span>
                                <span className="whitespace-nowrap">{c.phone}</span>
                              </a>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3 p-4 sm:p-6 rounded-xl bg-surface hover:bg-mint-200/20 dark:hover:bg-mint-500/10 transition-colors">
                  <div className="hidden sm:flex w-12 h-12 rounded-xl bg-mint-500/15 items-center justify-center text-mint-500 flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Email</h3>
                    {contact.emails.map((email) => (
                      <a
                        key={email}
                        href={`mailto:${email}`}
                        className="block text-text-secondary hover:text-mint-500 transition-colors"
                      >
                        {email}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3 p-4 sm:p-6 rounded-xl bg-surface hover:bg-mint-200/20 dark:hover:bg-mint-500/10 transition-colors">
                  <div className="hidden sm:flex w-12 h-12 rounded-xl bg-mint-500/15 items-center justify-center text-mint-500 flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Adres</h3>
                    <p className="text-text-secondary">{contact.address.full}</p>
                    <a href={directions} className="inline-block py-2 font-semibold underline underline-offset-4">Wyznacz trasę</a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-3 p-4 sm:p-6 rounded-xl bg-surface hover:bg-mint-200/20 dark:hover:bg-mint-500/10 transition-colors">
                  <div className="hidden sm:flex w-12 h-12 rounded-xl bg-mint-500/15 items-center justify-center text-mint-500 flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Godziny otwarcia</h3>
                    <p className="text-text-secondary">{hours.weekdays.label}: {hours.weekdays.open} - {hours.weekdays.close}</p>
                    <p className="text-text-secondary">{hours.saturday.label}: {hours.saturday.open} - {hours.saturday.close}</p>
                    <p className="text-text-secondary">{hours.sunday.label}: {hours.sunday.status}</p>
                  </div>
                </div>

                {/* Company name + NIP + KRS */}
                <div className="p-6 rounded-xl bg-surface">
                  <p className="text-sm font-medium text-foreground mb-1">{siteData.company.fullName}</p>
                  <p className="text-sm text-text-muted">NIP: {siteData.company.nip}</p>
                  <p className="text-sm text-text-muted">KRS: {siteData.company.krs}</p>
                  <p className="text-sm text-text-muted">Kapitał zakładowy: {siteData.company.kapitalZakladowy}</p>
                </div>
              </div>
            </AnimatedSection>

            {/* Contact form */}
            <AnimatedSection delay={0.2}>
              <ContactForm />
            </AnimatedSection>
          </div>

          {/* Map */}
          <AnimatedSection delay={0.3} className="mt-16">
            <div className="rounded-2xl overflow-hidden shadow-lg h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2400.5!2d17.9903!3d53.1235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47030738e9e7e8e7%3A0x9c0d41e0eae6e8d2!2sGrunwaldzka%20227%2C%2085-451%20Bydgoszcz%2C%20Poland!5e0!3m2!1spl!2spl!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokalizacja EKOCENTRAL - ul. Grunwaldzka 227, Bydgoszcz"
              />
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
