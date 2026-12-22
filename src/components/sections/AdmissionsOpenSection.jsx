import { Link } from 'react-router-dom';
import { CalendarClock, MapPin, ArrowRight, Sparkles } from 'lucide-react';
import { ADMISSIONS_OPEN } from '../../data/siteData';
import { useShortlist } from '../../context/ShortlistContext';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { SectionHeader } from '../ui/SectionHeader';

export function AdmissionsOpenSection() {
  const { openEnquiry } = useShortlist();

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Admissions"
        accent="gold"
        title="Admission Open Now"
        subtitle="Apply before deadlines close and enquire directly with verified institutes."
        action={
          <Link to="/institutes">
            <Button variant="outline" size="sm" className="rounded-full">
              View All <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        }
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ADMISSIONS_OPEN.map((item) => (
          <Card key={item.id} className="flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <Badge tone="emerald">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-green animate-pulse" />
                  Open Now
                </Badge>
                <Badge tone="amber">
                  <Sparkles className="h-3 w-3" />
                  {item.seatsLeft}
                </Badge>
              </div>

              <h3 className="mt-3 text-base font-bold leading-snug text-slate-900">
                {item.program}
              </h3>
              <p className="mt-1 text-sm font-medium text-brand-blue">{item.institute}</p>

              <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-600">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-green" />
                {item.city} • {item.mode}
              </p>

              <div className="mt-3 flex items-center gap-2 rounded-xl bg-brand-ice/70 px-3 py-2 text-xs">
                <CalendarClock className="h-4 w-4 shrink-0 text-brand-blue" />
                <div>
                  <span className="text-slate-500">Deadline: </span>
                  <span className="font-bold text-slate-900">{item.deadline}</span>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-xs font-bold text-slate-800">{item.fees}</span>
              <Button
                size="sm"
                variant="secondary"
                className="rounded-full"
                onClick={() =>
                  openEnquiry({
                    name: `${item.program} (${item.institute})`,
                    city: item.city,
                    fees: item.fees,
                  })
                }
              >
                Enquire Now
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
