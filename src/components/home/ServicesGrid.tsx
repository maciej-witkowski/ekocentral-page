import Link from "next/link";
import { Flame, Droplets, Gauge, Sun, ArrowUpRight } from "lucide-react";
import services from "@/data/services.json";

const icons = { flame: Flame, droplets: Droplets, gauge: Gauge, sun: Sun };

export function ServicesGrid() {
  return (
    <section id="oferta" className="max-w-7xl mx-auto px-6 pt-6 pb-10 md:pt-9 md:pb-14 scroll-mt-16">
      <h2 className="section-title mb-5">Nasza oferta</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
        {services.map(({ slug, icon, title, subtitle }) => {
          const Icon = icons[icon as keyof typeof icons];
          return (
            <Link key={slug} href={`/oferta/${slug}`}
              className="group relative flex items-center gap-3 md:block p-4 md:p-6 pr-8 rounded-xl border border-border bg-surface-elevated hover:border-mint-500 hover:shadow-md transition">
              <Icon className="size-8 shrink-0 text-mint-500 md:mb-4" />
              <div>
                <h3 className="font-bold text-lg md:text-xl text-navy-900 dark:text-white">{title}</h3>
                <p className="text-sm mt-1 text-text-secondary">{subtitle}</p>
              </div>
              <ArrowUpRight className="absolute right-3 md:right-6 md:top-6 size-5 text-text-secondary group-hover:text-mint-500" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
