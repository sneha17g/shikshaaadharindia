import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Award, Briefcase, ShieldCheck } from 'lucide-react';
import courseBanner from '../../assets/img/course-banner.svg';
import { COURSES } from '../../data/siteData';
import { useShortlist } from '../../context/ShortlistContext';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { SectionHeader } from '../ui/SectionHeader';

export function PopularCoursesSection() {
  const { openEnquiry } = useShortlist();
  const popularCourses = [...COURSES]
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Courses"
        accent="green"
        title="Popular Courses"
        subtitle="Explore job-ready IT, competitive exam, and academic courses from verified institutes."
        action={
          <Link to="/courses">
            <Button variant="outline" size="sm" className="rounded-full">
              View All <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        }
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {popularCourses.map((course) => (
          <Card key={course.id} className="flex flex-col justify-between">
            <div>
              <img
                src={courseBanner}
                alt={course.title}
                className="mb-4 h-32 w-full rounded-xl object-cover"
              />
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="sky">{course.category}</Badge>
                {course.verified && (
                  <Badge tone="emerald">
                    <ShieldCheck className="h-3 w-3" /> Verified
                  </Badge>
                )}
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900">{course.title}</h3>
              <p className="mt-1 text-sm font-medium text-slate-600">{course.institute}</p>

              <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-brand-blue" />
                  {course.duration}
                </span>
                {course.certificate && (
                  <span className="inline-flex items-center gap-1">
                    <Award className="h-3.5 w-3.5 text-brand-green" />
                    Certificate
                  </span>
                )}
                {course.placementSupport && (
                  <span className="inline-flex items-center gap-1">
                    <Briefcase className="h-3.5 w-3.5 text-brand-teal" />
                    Placement
                  </span>
                )}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <div>
                <p className="text-base font-extrabold text-slate-900">{course.fees}</p>
                <p className="text-xs text-slate-500">{course.mode}</p>
              </div>
              <Button
                size="sm"
                variant="green"
                className="rounded-full"
                onClick={() =>
                  openEnquiry({
                    name: course.title,
                    city: course.institute,
                    fees: course.fees,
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
