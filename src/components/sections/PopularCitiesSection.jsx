import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { POPULAR_CITIES } from '../../data/siteData';
import { SectionHeader } from '../ui/SectionHeader';

export function PopularCitiesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Cities"
        accent="green"
        title="Browse by Popular Cities"
        subtitle="Discover schools, colleges, and coaching centers across major education hubs in India."
      />

      <div className="mt-6 flex flex-wrap gap-3">
        {POPULAR_CITIES.map((city) => (
          <Link
            key={city}
            to={`/institutes?city=${encodeURIComponent(city)}`}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-2xs hover:border-brand-blue/40 hover:bg-brand-ice hover:text-brand-blue transition-colors"
          >
            <MapPin className="h-4 w-4 text-brand-green" />
            {city}
          </Link>
        ))}
      </div>
    </section>
  );
}
