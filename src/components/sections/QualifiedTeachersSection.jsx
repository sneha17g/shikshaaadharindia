import { Link } from 'react-router-dom';
import { ArrowRight, Star, MapPin, GraduationCap } from 'lucide-react';
import { TEACHERS_AND_TECH_SKILLS } from '../../data/siteData';
import { useShortlist } from '../../context/ShortlistContext';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { SectionHeader } from '../ui/SectionHeader';

function getInitials(name) {
  return name
    .replace(/^Dr\.\s+/i, '')
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

export function QualifiedTeachersSection() {
  const { openEnquiry } = useShortlist();
  const teachers = TEACHERS_AND_TECH_SKILLS.slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Teachers & Mentors"
        accent="green"
        title="Find Qualified Teachers"
        subtitle="Explore teacher profiles, subjects, experience and teaching mode across India."
        action={
          <Link to="/teachers">
            <Button variant="outline" size="sm" className="rounded-full">
              View All <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        }
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {teachers.map((teacher) => (
          <Card key={teacher.id} className="flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-ice text-sm font-extrabold text-brand-blue ring-1 ring-brand-blue/15">
                  {getInitials(teacher.name)}
                </div>
                <Badge tone="amber">
                  <Star className="h-3 w-3 fill-brand-gold text-brand-gold" />
                  {teacher.rating}
                </Badge>
              </div>

              <h3 className="mt-3 text-base font-bold text-slate-900">{teacher.name}</h3>
              <p className="mt-0.5 text-xs font-semibold text-brand-blue">{teacher.role}</p>

              <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                <p className="flex items-center gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5 shrink-0 text-brand-green" />
                  <span>{teacher.experience} experience</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-blue" />
                  <span>{teacher.city}</span>
                </p>
              </div>

              <div className="mt-3">
                <Badge tone="emerald">{teacher.mode}</Badge>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {teacher.skills.slice(0, 3).map((subject) => (
                  <Badge key={subject} tone="slate">
                    {subject}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-xs font-bold text-slate-900">{teacher.fee}</span>
              <Button
                size="sm"
                variant="primary"
                className="rounded-full"
                onClick={() =>
                  openEnquiry({
                    name: `${teacher.name} — ${teacher.role}`,
                    city: teacher.city,
                    fees: teacher.fee,
                  })
                }
              >
                Book Demo
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
