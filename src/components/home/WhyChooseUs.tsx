import { ShieldCheck, Truck, Headset, BadgePercent } from "lucide-react";
import { features } from "@/data/site.json";

const icons = { "shield-check": ShieldCheck, truck: Truck, headset: Headset, "badge-percent": BadgePercent };

export function WhyChooseUs() {
  return (
    <section className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Dlaczego Ekocentral?</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7 mt-8">
          {features.map(({ title, description, icon }) => {
            const Icon = icons[icon as keyof typeof icons];
            return (
              <div key={icon}>
                <Icon className="text-mint-400 size-7 mb-3" />
                <h3 className="text-xl font-semibold mb-2">{title}</h3>
                <p className="text-white/80 leading-relaxed">{description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
