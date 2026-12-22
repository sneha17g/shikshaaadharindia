import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';

export function GrowInstituteCta({
  title = 'Grow Your Institute with Shiksha Aadhar India',
  subtitle = 'Get more visibility, enquiries and admissions. List your institute today!',
  ctaLabel = 'List Your Institute',
  ctaTo = '/institutes',
}) {
  const points = [
    'Reach thousands of students across India',
    'Showcase your courses, facilities and achievements',
    'Get genuine enquiries and leads',
    'Build trust with a verified listing',
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-blue via-brand-blue-mid to-brand-teal px-6 py-10 text-white shadow-xl shadow-brand-blue/15 sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-10 h-56 w-56 rounded-full bg-brand-gold/15 blur-3xl"
        />
        <div className="relative max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-gold">
            Grow Your Reach • Grow Your Admissions
          </p>
          <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">{title}</h2>
          <p className="mt-2.5 text-sm text-brand-ice sm:text-base">{subtitle}</p>
          <ul className="mt-5 grid gap-2.5 text-sm text-brand-ice/95 sm:grid-cols-2">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-gold" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mt-7 shrink-0 lg:mt-0">
          <Link to={ctaTo}>
            <Button variant="secondary" size="lg" className="rounded-full shadow-md">
              {ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
