import { ShieldCheck, Search, Star, MapPin, GitCompare, PhoneCall } from 'lucide-react';
import { WHY_CHOOSE } from '../../data/siteData';
import { Card } from '../ui/Card';
import { SectionHeader } from '../ui/SectionHeader';

const FEATURE_ICONS = [ShieldCheck, Search, Star, MapPin, GitCompare, PhoneCall];

export function WhyChooseSection() {
  return (
    <section className="bg-white py-14 border-y border-slate-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Learn • Explore • Grow"
          title="Why Choose Shiksha Aadhar India?"
          subtitle="Everything students and parents need to compare options and connect directly with trusted institutes."
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE.map((item, idx) => {
            const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
            return (
              <Card key={item.title} hover={false} className="bg-slate-50/70">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-ice text-brand-blue">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-bold text-slate-900">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
