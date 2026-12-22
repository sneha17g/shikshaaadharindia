import { Link } from 'react-router-dom';
import { Building2, BookOpen, Users, Briefcase, ArrowRight } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';

const DISCOVERY_ITEMS = [
  {
    title: 'Find Institutes',
    subtitle: 'Schools, colleges & coaching',
    to: '/institutes',
    icon: Building2,
  },
  {
    title: 'Explore Courses',
    subtitle: 'Academic, IT & skill courses',
    to: '/courses',
    icon: BookOpen,
  },
  {
    title: 'Find Teachers',
    subtitle: 'Home tutors & tech mentors',
    to: '/teachers',
    icon: Users,
  },
  {
    title: 'Teaching Jobs',
    subtitle: 'Faculty & tutor openings',
    to: '/jobs',
    icon: Briefcase,
  },
];

export function QuickDiscoveryStrip() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-10 pb-2 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Quick Access"
        accent="green"
        title="Explore What You Need"
      />
      <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {DISCOVERY_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.title}
              to={item.to}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-gradient-to-br from-[#1b3e73] to-[#122b5d] p-4 shadow-md shadow-[#122b5d]/10 transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-300/50 hover:shadow-lg"
            >
              <div className="flex items-center gap-3.5">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#ff7a1a] transition-colors duration-200 group-hover:bg-[#f36e13] group-hover:text-white"
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white transition-colors group-hover:text-orange-100">
                    {item.title}
                  </h2>
                  <p className="text-xs text-blue-100/75">{item.subtitle}</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-orange-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-orange-200" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
