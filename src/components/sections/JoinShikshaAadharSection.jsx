import { Link } from 'react-router-dom';
import { GraduationCap, Building2, UserCheck, ArrowRight } from 'lucide-react';
import { useShortlist } from '../../context/ShortlistContext';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { SectionHeader } from '../ui/SectionHeader';

const JOIN_ROLES = [
  {
    title: 'For Students & Parents',
    description:
      'Discover verified schools, colleges & coaching centres, compare fees side-by-side, and enquire directly.',
    cta: 'Explore Institutes',
    to: '/institutes',
    icon: GraduationCap,
    iconStyle: 'bg-brand-ice text-brand-blue',
  },
  {
    title: 'For Institutes & Coaching',
    description:
      'List your institute for free, showcase courses & achievements, and receive genuine student admission leads.',
    cta: 'List Your Institute',
    action: 'enquiry',
    icon: Building2,
    iconStyle: 'bg-brand-emerald/15 text-brand-green',
  },
  {
    title: 'For Teachers & Tech Mentors',
    description:
      'Create your educator profile, connect with students for home/online tuition, or apply for teaching jobs.',
    cta: 'Explore Teaching Jobs',
    to: '/jobs',
    icon: UserCheck,
    iconStyle: 'bg-brand-gold/20 text-[#8a6608]',
  },
];

export function JoinShikshaAadharSection() {
  const { openEnquiry } = useShortlist();

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Join Shiksha Aadhar India"
        title="One Platform for Learners, Teachers & Institutes"
        subtitle="Whether you are searching for the right institute, hiring faculty, or starting your teaching journey — get started in minutes."
      />

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {JOIN_ROLES.map((role) => {
          const Icon = role.icon;
          return (
            <Card key={role.title} className="flex flex-col justify-between">
              <div>
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${role.iconStyle}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{role.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {role.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                {role.action === 'enquiry' ? (
                  <Button
                    size="sm"
                    variant="primary"
                    className="w-full rounded-full"
                    onClick={() =>
                      openEnquiry({
                        name: 'List Your Institute on Shiksha Aadhar India',
                        city: 'Pan India',
                        fees: 'Free Listing Available',
                      })
                    }
                  >
                    {role.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Link to={role.to}>
                    <Button size="sm" variant="outline" className="w-full rounded-full">
                      {role.cta}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
