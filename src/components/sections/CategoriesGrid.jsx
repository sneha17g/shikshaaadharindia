import { Link } from 'react-router-dom';
import {
  School,
  GraduationCap,
  BookOpenCheck,
  Laptop,
  Award,
  Home,
  ArrowRight,
} from 'lucide-react';
import { CATEGORIES } from '../../data/siteData';
import { Card } from '../ui/Card';
import { SectionHeader } from '../ui/SectionHeader';

const ICON_MAP = {
  schools: School,
  colleges: GraduationCap,
  coaching: BookOpenCheck,
  'computer-it': Laptop,
  'skill-dev': Award,
  tuition: Home,
};

export function CategoriesGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Explore"
        title="Education Categories"
        subtitle="Find the right educational institute, training centre, or learning service based on your needs."
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((category) => {
          const Icon = ICON_MAP[category.id] || School;
          return (
            <Link
              key={category.id}
              to={`/institutes?category=${encodeURIComponent(category.name)}`}
              className="group"
            >
              <Card className="flex h-full items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-ice text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-colors">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 group-hover:text-brand-blue transition-colors">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{category.description}</p>
                    <p className="mt-2 text-xs font-semibold text-brand-teal">{category.count}</p>
                  </div>
                </div>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 group-hover:translate-x-0.5 group-hover:text-brand-blue transition-all" />
              </Card>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
