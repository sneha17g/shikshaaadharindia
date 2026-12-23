import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, ShieldCheck, ArrowRight, Sparkles, BookOpen, Laptop } from 'lucide-react';
import campusStudentBanner from '../assets/img/home-campus-student.png';
import { INSTITUTES } from '../data/siteData';
import { useShortlist } from '../context/ShortlistContext';
import { HeroSearch } from '../components/sections/HeroSearch';
import { QuickDiscoveryStrip } from '../components/sections/QuickDiscoveryStrip';
import { PopularCoursesSection } from '../components/sections/PopularCoursesSection';
import { AdmissionsOpenSection } from '../components/sections/AdmissionsOpenSection';
import { QualifiedTeachersSection } from '../components/sections/QualifiedTeachersSection';
import { LatestTeachingJobsSection } from '../components/sections/LatestTeachingJobsSection';
import { JoinShikshaAadharSection } from '../components/sections/JoinShikshaAadharSection';
import { CategoriesGrid } from '../components/sections/CategoriesGrid';
import { WhyChooseSection } from '../components/sections/WhyChooseSection';
import { PopularCitiesSection } from '../components/sections/PopularCitiesSection';
import { GrowInstituteCta } from '../components/sections/GrowInstituteCta';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { SectionHeader } from '../components/ui/SectionHeader';

const FEATURED_TABS = ['All', 'Coaching Centres', 'Computer & IT', 'Colleges', 'Schools'];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('All');
  const { openEnquiry } = useShortlist();

  const featuredInstitutes = [...INSTITUTES]
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .filter((i) => (activeTab === 'All' ? true : i.category === activeTab))
    .slice(0, 3);

  const topRatedInstitutes = [...INSTITUTES].sort((a, b) => b.rating - a.rating).slice(0, 3);

  return (
    <>
      <HeroSearch />
      <div className="w-full section-soft-gradient">
        <QuickDiscoveryStrip />
      </div>

      <div className="w-full bg-white">
        <section className="mx-auto max-w-7xl px-4 pt-12 pb-14 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured"
          title="Featured Institutes"
          subtitle="Handpicked and verified institutes — compare up to 3 side-by-side or enquire directly."
          action={
            <Link to="/institutes">
              <Button variant="outline" size="sm" className="rounded-full">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          }
        />

        {/* Interactive Category Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {FEATURED_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-brand-blue text-white shadow-xs'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-brand-blue/40 hover:text-brand-blue'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mt-6 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredInstitutes.map((inst) => {
            return (
              <Card key={inst.id} className="flex h-full flex-col overflow-hidden !p-0">
                <div className="relative h-44 overflow-hidden bg-[#172D50]/5">
                  <img
                    src={inst.coverImage || campusStudentBanner}
                    alt="Student on a college campus"
                    loading="lazy"
                    className="h-full w-full object-cover object-right transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                    {inst.featured && <span className="inline-flex items-center gap-1 rounded-full bg-[#F4A340] px-2.5 py-1 text-[11px] font-bold text-[#172D50]"><Sparkles className="h-3 w-3" />Featured</span>}
                    {inst.verified === true && <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white"><ShieldCheck className="h-3 w-3" />Verified</span>}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-[#3975BB]/10 px-2.5 py-1 text-[11px] font-bold text-[#3975BB]">{inst.category}</span>
                    {inst.mode && <span className="text-xs font-semibold text-slate-500">{inst.mode}</span>}
                  </div>
                  <div className="mt-3 flex items-start gap-3">
                    {inst.logo && <img src={inst.logo} alt={`${inst.name} logo`} className="h-11 w-11 shrink-0 rounded-xl border border-slate-200 object-contain p-1" />}
                    <h3 className="font-heading text-lg font-bold leading-snug text-[#172D50]">{inst.name}</h3>
                  </div>
                  {(inst.address || inst.city) && <p className="mt-2 flex items-start gap-1.5 text-xs leading-relaxed text-slate-500"><MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F4A340]" />{inst.address || inst.city}</p>}
                  {!!inst.highlights?.length && <div className="mt-4 flex flex-wrap gap-1.5">{inst.highlights.slice(0, 3).map((item) => <span key={item} className="inline-flex items-center gap-1 rounded-lg bg-[#F7F9FC] px-2.5 py-1.5 text-[11px] font-medium text-[#172D50] ring-1 ring-slate-200/70"><BookOpen className="h-3 w-3 text-[#3975BB]" />{item}</span>)}</div>}
                  {inst.totalCourses != null && <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-slate-600"><Laptop className="h-3.5 w-3.5 text-[#3975BB]" />{inst.totalCourses} courses</p>}
                  <div className="mt-auto grid grid-cols-2 gap-2 border-t border-slate-100 pt-4">
                    <Link to={`/institutes?detail=${inst.id}`} className="inline-flex items-center justify-center rounded-xl border border-[#172D50]/20 px-3 py-2.5 text-xs font-bold text-[#172D50] transition-colors hover:border-[#3975BB] hover:bg-[#3975BB]/5 hover:text-[#3975BB]">View Details</Link>
                    <Button size="sm" variant="primary" onClick={() => openEnquiry(inst)} className="rounded-xl">Enquire Now</Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
        </section>
      </div>

      <div className="w-full section-soft-gradient">
        <PopularCoursesSection />
      </div>
      <div className="w-full bg-white">
        <AdmissionsOpenSection />
      </div>
      <div className="w-full section-soft-gradient">
        <QualifiedTeachersSection />
      </div>
      <div className="w-full bg-white">
        <LatestTeachingJobsSection />
      </div>
      <div className="w-full section-soft-gradient">
        <PopularCitiesSection />
      </div>
      <div className="w-full bg-white">
        <JoinShikshaAadharSection />
      </div>
      <div className="w-full section-soft-gradient">
        <CategoriesGrid />
      </div>

      <div className="w-full bg-white">
        <section className="mx-auto max-w-7xl px-4 pt-14 pb-14 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Top Rated"
          title="Top Rated Institutes"
          subtitle="Best reviewed by students."
          action={
            <Link to="/institutes?sort=rating">
              <Button variant="outline" size="sm" className="rounded-full">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          }
        />

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {topRatedInstitutes.map((inst) => (
            <Card key={inst.id} className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <Badge tone="amber">
                    <Star className="h-3 w-3 fill-brand-gold text-brand-gold" />
                    {inst.rating} Rated
                  </Badge>
                  <span className="text-xs font-semibold text-slate-500">{inst.mode}</span>
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900">{inst.name}</h3>
                <p className="mt-1 text-sm text-slate-600">{inst.city}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {inst.highlights.map((h) => (
                    <Badge key={h} tone="slate">
                      {h}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
                <span className="font-semibold text-slate-800">{inst.fees}</span>
                <button
                  type="button"
                  onClick={() => openEnquiry(inst)}
                  className="font-semibold text-brand-blue hover:underline cursor-pointer"
                >
                  Enquire →
                </button>
              </div>
            </Card>
          ))}
        </div>
        </section>
      </div>

      <div className="w-full section-soft-gradient">
        <WhyChooseSection />
      </div>
      <div className="w-full bg-white">
        <GrowInstituteCta />
      </div>
    </>
  );
}
