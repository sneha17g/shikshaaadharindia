import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  MapPin,
  Briefcase,
  Clock,
  IndianRupee,
  ShieldCheck,
  SlidersHorizontal,
  X,
  Eye,
  GraduationCap,
  School,
  Laptop,
  BookOpen,
  Users,
  Video,
  Award,
  MessageSquare,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  UserPlus,
} from 'lucide-react';
import { TEACHING_JOBS, INSTITUTES, POPULAR_CITIES } from '../data/siteData';
import { useShortlist } from '../context/ShortlistContext';
import { CampusHeroBackground } from '../components/ui/CampusHeroBackground';

const JOB_CATEGORIES = [
  { label: 'School Teacher', icon: School },
  { label: 'College Professor', icon: GraduationCap },
  { label: 'Computer Teacher', icon: Laptop },
  { label: 'Coaching Faculty', icon: BookOpen },
  { label: 'Home Tutor', icon: Users },
  { label: 'Online Educator', icon: Video },
  { label: 'Principal/Coordinator', icon: Award },
  { label: 'Academic Counsellor', icon: MessageSquare },
];

const SUBJECT_OPTIONS = [
  'Physics & Mathematics',
  'React & JavaScript',
  'Spoken English & Soft Skills',
  'Science & Computer',
  'Mathematics',
];

const DATE_POSTED_OPTIONS = ['Last 24 hours', 'Last 7 days', 'Last 30 days'];
const SALARY_OPTIONS = ['Up to ₹10,000', '₹10,001 – 20,000', '₹20,001 – 40,000'];
const QUALIFICATION_OPTIONS = ['B.Ed / CTET', 'Graduate / B.Tech', 'Post Graduate'];

const PAGE_SIZE = 4;

function inferCategory(job) {
  const t = job.title.toLowerCase();
  if (t.includes('school') || t.includes('tgt')) return 'School Teacher';
  if (t.includes('react') || t.includes('computer') || t.includes('technical'))
    return 'Computer Teacher';
  if (t.includes('faculty') || t.includes('jee') || t.includes('neet'))
    return 'Coaching Faculty';
  if (job.mode === 'Home tuition' || t.includes('home tutor')) return 'Home Tutor';
  if (job.mode === 'Online' || t.includes('online')) return 'Online Educator';
  return 'School Teacher';
}

function inferSubject(job) {
  const t = job.title.toLowerCase();
  if (t.includes('physics')) return 'Physics & Mathematics';
  if (t.includes('react')) return 'React & JavaScript';
  if (t.includes('spoken english')) return 'Spoken English & Soft Skills';
  if (t.includes('science')) return 'Science & Computer';
  if (t.includes('maths')) return 'Mathematics';
  return '';
}

function parseMaxSalary(salaryStr) {
  if (!salaryStr) return 0;
  const nums = salaryStr.replace(/,/g, '').match(/\d+/g);
  if (!nums || nums.length === 0) return 0;
  return Number(nums[nums.length - 1]);
}

function parsePostedDays(postedStr) {
  if (!postedStr) return 99;
  if (postedStr.includes('24 hours')) return 1;
  if (postedStr.includes('7 days')) return 7;
  if (postedStr.includes('30 days')) return 30;
  return 99;
}

function JobCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex gap-2">
        <div className="h-5 w-20 rounded-full bg-slate-200" />
        <div className="h-5 w-20 rounded-full bg-slate-200" />
        <div className="h-5 w-24 rounded-full bg-slate-100" />
      </div>
      <div className="mt-3 h-5 w-3/4 rounded bg-slate-200" />
      <div className="mt-2 h-4 w-1/2 rounded bg-slate-100" />
      <div className="mt-4 flex flex-wrap gap-4">
        <div className="h-4 w-20 rounded bg-slate-100" />
        <div className="h-4 w-24 rounded bg-slate-100" />
        <div className="h-4 w-28 rounded bg-slate-200" />
      </div>
      <div className="mt-5 flex justify-end gap-2 border-t border-slate-100 pt-4">
        <div className="h-8 w-24 rounded-full bg-slate-200" />
        <div className="h-8 w-24 rounded-full bg-slate-200" />
      </div>
    </div>
  );
}

export default function JobsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { openEnquiry } = useShortlist();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCity, setSelectedCity] = useState(searchParams.get('city') || '');
  const [jobType, setJobType] = useState(searchParams.get('type') || '');
  const [jobCategory, setJobCategory] = useState(searchParams.get('category') || '');
  const [subject, setSubject] = useState('');
  const [datePosted, setDatePosted] = useState('');
  const [teachingMode, setTeachingMode] = useState('');
  const [experience, setExperience] = useState('');
  const [salaryRange, setSalaryRange] = useState('');
  const [qualification, setQualification] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);

  const [appliedIds, setAppliedIds] = useState([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [detailJob, setDetailJob] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState(null);

  // Enrich jobs strictly from existing TEACHING_JOBS + INSTITUTES verification status
  const enrichedJobs = useMemo(() => {
    const instituteMap = new Map(
      INSTITUTES.map((inst) => [inst.name.toLowerCase(), inst])
    );
    return TEACHING_JOBS.map((job) => {
      const matchedInst = instituteMap.get(job.institute.toLowerCase());
      return {
        ...job,
        verified: Boolean(matchedInst?.verified),
        jobCategory: job.category || inferCategory(job),
        subject: job.subject || inferSubject(job),
        maxSalary: parseMaxSalary(job.salary),
        postedDays: parsePostedDays(job.posted),
      };
    });
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [
    query,
    selectedCity,
    jobType,
    jobCategory,
    subject,
    datePosted,
    teachingMode,
    experience,
    salaryRange,
    qualification,
    sortBy,
  ]);

  const triggerLoadingFeedback = () => {
    setLoadError(null);
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 180);
    return () => clearTimeout(timer);
  };

  const updateUrlParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next, { replace: true });
  };

  const clearFilters = () => {
    setQuery('');
    setSelectedCity('');
    setJobType('');
    setJobCategory('');
    setSubject('');
    setDatePosted('');
    setTeachingMode('');
    setExperience('');
    setSalaryRange('');
    setQualification('');
    setSortBy('newest');
    setCurrentPage(1);
    setSearchParams({}, { replace: true });
    triggerLoadingFeedback();
  };

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const next = new URLSearchParams();
    if (query.trim()) next.set('q', query.trim());
    if (selectedCity) next.set('city', selectedCity);
    if (jobType) next.set('type', jobType);
    if (jobCategory) next.set('category', jobCategory);
    setSearchParams(next, { replace: true });
    triggerLoadingFeedback();
  };

  const handleApply = (id) => {
    setAppliedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const filtered = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    const cityLower = selectedCity.trim().toLowerCase();

    const list = enrichedJobs.filter((job) => {
      const matchesQ =
        !qLower ||
        job.title.toLowerCase().includes(qLower) ||
        job.institute.toLowerCase().includes(qLower) ||
        job.city.toLowerCase().includes(qLower) ||
        job.subject.toLowerCase().includes(qLower);

      const matchesCity = !cityLower || job.city.toLowerCase().includes(cityLower);
      const matchesType = !jobType || job.jobType === jobType;
      const matchesCategory = !jobCategory || job.jobCategory === jobCategory;
      const matchesSubject = !subject || job.subject === subject;
      const matchesDate = !datePosted || job.posted === datePosted;
      const matchesMode = !teachingMode || job.mode === teachingMode;
      const matchesExp = !experience || job.experience === experience;
      const matchesSalary = !salaryRange || job.salary === salaryRange;
      const matchesQual = !qualification || job.qualification === qualification;

      return (
        matchesQ &&
        matchesCity &&
        matchesType &&
        matchesCategory &&
        matchesSubject &&
        matchesDate &&
        matchesMode &&
        matchesExp &&
        matchesSalary &&
        matchesQual
      );
    });

    if (sortBy === 'newest') {
      return [...list].sort((a, b) => a.postedDays - b.postedDays);
    }
    if (sortBy === 'salary-desc') {
      return [...list].sort((a, b) => b.maxSalary - a.maxSalary);
    }
    return list;
  }, [
    enrichedJobs,
    query,
    selectedCity,
    jobType,
    jobCategory,
    subject,
    datePosted,
    teachingMode,
    experience,
    salaryRange,
    qualification,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedJobs = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage]);

  const activeFilterCount = [
    query.trim(),
    selectedCity,
    jobType,
    jobCategory,
    subject,
    datePosted,
    teachingMode,
    experience,
    salaryRange,
    qualification,
  ].filter(Boolean).length;

  const renderFilterSidebar = () => (
    <div className="space-y-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <span className="flex items-center gap-2 text-sm font-bold text-[#172D50]">
          <SlidersHorizontal className="h-4 w-4 text-[#3975BB]" />
          Filter Jobs
          {activeFilterCount > 0 && (
            <span className="rounded-full bg-[#3975BB] px-2 py-0.5 text-[10px] font-bold text-white">
              {activeFilterCount}
            </span>
          )}
        </span>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-semibold text-[#3975BB] hover:underline cursor-pointer"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Results Count */}
      <p className="rounded-xl bg-[#F7F9FC] px-3 py-2 text-xs font-medium text-slate-600">
        Showing <span className="font-extrabold text-[#172D50]">{filtered.length}</span>{' '}
        {filtered.length === 1 ? 'opening' : 'openings'}
        {selectedCity && (
          <span>
            {' '}
            in <span className="font-bold text-[#3975BB]">{selectedCity}</span>
          </span>
        )}
      </p>

      {/* Job Category */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Job Category</p>
        <select
          aria-label="Job Category"
          value={jobCategory}
          onChange={(e) => {
            setJobCategory(e.target.value);
            updateUrlParam('category', e.target.value);
          }}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F7F9FC] px-3 py-2 text-xs font-semibold text-[#172D50] focus:border-[#3975BB] focus:outline-none"
        >
          <option value="">All Job Categories</option>
          {JOB_CATEGORIES.map((c) => (
            <option key={c.label} value={c.label}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      {/* Subject */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Subject</p>
        <select
          aria-label="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F7F9FC] px-3 py-2 text-xs font-semibold text-[#172D50] focus:border-[#3975BB] focus:outline-none"
        >
          <option value="">All Subjects</option>
          {SUBJECT_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Date Posted */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Date Posted</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {DATE_POSTED_OPTIONS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDatePosted(datePosted === d ? '' : d)}
              className={`rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                datePosted === d
                  ? 'border-[#3975BB] bg-[#3975BB]/10 text-[#172D50]'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Job Type */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Job Type</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {['Full-time', 'Part-time'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setJobType(jobType === t ? '' : t)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                jobType === t
                  ? 'border-[#3975BB] bg-[#3975BB]/10 text-[#172D50]'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Teaching Mode */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Teaching Mode</p>
        <div className="mt-2 flex flex-col gap-1.5">
          {['At institute', 'Online', 'Home tuition'].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setTeachingMode(teachingMode === m ? '' : m)}
              className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                teachingMode === m
                  ? 'border-[#3975BB] bg-[#3975BB]/10 text-[#172D50]'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Experience</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {['Fresher', '1–3 years', '4–5 years'].map((exp) => (
            <button
              key={exp}
              type="button"
              onClick={() => setExperience(experience === exp ? '' : exp)}
              className={`rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                experience === exp
                  ? 'border-[#3975BB] bg-[#3975BB]/10 text-[#172D50]'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {exp}
            </button>
          ))}
        </div>
      </div>

      {/* Salary Range */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Salary Range</p>
        <div className="mt-2 space-y-1.5">
          {SALARY_OPTIONS.map((sal) => (
            <button
              key={sal}
              type="button"
              onClick={() => setSalaryRange(salaryRange === sal ? '' : sal)}
              className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                salaryRange === sal
                  ? 'border-[#3975BB] bg-[#3975BB]/10 text-[#172D50]'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span>{sal}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Qualification */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Qualification</p>
        <select
          aria-label="Qualification"
          value={qualification}
          onChange={(e) => setQualification(e.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F7F9FC] px-3 py-2 text-xs font-semibold text-[#172D50] focus:border-[#3975BB] focus:outline-none"
        >
          <option value="">All Qualifications</option>
          {QUALIFICATION_OPTIONS.map((q) => (
            <option key={q} value={q}>
              {q}
            </option>
          ))}
        </select>
      </div>

      {/* Sort By */}
      <div className="border-t border-slate-100 pt-4">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Sort By</p>
        <select
          aria-label="Sort jobs"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F7F9FC] px-3 py-2 text-xs font-semibold text-[#172D50] focus:border-[#3975BB] focus:outline-none cursor-pointer"
        >
          <option value="newest">Newest</option>
          <option value="salary-desc">Salary: High to Low</option>
          <option value="relevance">Relevance</option>
        </select>
      </div>
    </div>
  );

  return (
    <div className="bg-[#F7F9FC] text-slate-800">
      {/* 1 & 2: Breadcrumb + Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-white via-white to-brand-ice py-12 text-slate-800 sm:py-16">
        <CampusHeroBackground />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500">
            <Link to="/" className="transition-colors hover:text-brand-blue">
              Home
            </Link>
            <span className="mx-2 text-slate-400">/</span>
            <span className="font-semibold text-brand-blue">Jobs</span>
          </nav>

          <div className="mt-4 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-blue/10 bg-brand-ice px-3 py-1 text-xs font-semibold text-brand-blue">
              <Briefcase className="h-3.5 w-3.5" />
              Education Career Portal
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-blue sm:text-4xl lg:text-5xl">
              Find the Right Teaching Job for Your Career
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Schools, coaching centres, colleges, and IT institutes are hiring qualified educators
              across India. Search vacancies and apply directly.
            </p>
          </div>

          {/* Search Interface */}
          <form
            onSubmit={handleHeroSearch}
            className="mt-8 grid gap-2.5 rounded-2xl border border-slate-200 bg-white p-2.5 text-slate-800 shadow-lg shadow-slate-900/5 sm:grid-cols-12"
          >
            <div className="flex items-center gap-2.5 px-3 py-2 sm:col-span-5">
              <Search className="h-4 w-4 shrink-0 text-[#3975BB]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Job title, subject or institute..."
                className="w-full text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 border-t border-slate-100 px-3 py-2 sm:col-span-3 sm:border-l sm:border-t-0">
              <MapPin className="h-4 w-4 shrink-0 text-[#F4A340]" />
              <select
                aria-label="Select city"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-slate-700 focus:outline-none cursor-pointer"
              >
                <option value="">All Cities</option>
                {POPULAR_CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2 border-t border-slate-100 px-3 py-2 sm:col-span-2 sm:border-l sm:border-t-0">
              <select
                aria-label="Job Type"
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-slate-700 focus:outline-none cursor-pointer"
              >
                <option value="">All Job Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
              </select>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F4A340] px-4 py-2.5 text-sm font-bold text-[#172D50] transition-colors hover:bg-[#e5932d] sm:col-span-2 cursor-pointer"
            >
              <Search className="h-4 w-4" />
              Search Jobs
            </button>
          </form>
        </div>
      </section>

      {/* 4, 5 & 6: Latest Teaching Jobs (Left Sidebar Filters + Right Job Cards) */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Desktop Left Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
              {renderFilterSidebar()}
            </div>
          </aside>

          {/* Right Job Cards */}
          <div className="lg:col-span-9">
            {/* Mobile Filter Trigger */}
            <div className="mb-4 flex items-center justify-between lg:hidden">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-[#172D50] shadow-xs cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#3975BB]" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="rounded-full bg-[#3975BB] px-1.5 text-[10px] text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>

            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((n) => (
                  <JobCardSkeleton key={n} />
                ))}
              </div>
            ) : loadError ? (
              <div className="rounded-2xl border border-rose-200 bg-white p-10 text-center">
                <AlertCircle className="mx-auto h-10 w-10 text-rose-500" />
                <h3 className="mt-3 text-base font-bold text-[#172D50]">Unable to load jobs</h3>
                <p className="mt-1 text-sm text-slate-600">{loadError}</p>
                <button
                  type="button"
                  onClick={triggerLoadingFeedback}
                  className="mt-4 rounded-full bg-[#3975BB] px-5 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  Retry
                </button>
              </div>
            ) : paginatedJobs.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
                <Briefcase className="mx-auto h-10 w-10 text-slate-300" />
                <h3 className="mt-3 text-lg font-bold text-[#172D50]">
                  No teaching jobs match your filters
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Try changing your subject, city, experience, or salary range filters to see more
                  openings.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 rounded-full bg-[#172D50] px-5 py-2 text-xs font-bold text-white hover:bg-[#3975BB] transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-4">
                  {paginatedJobs.map((job) => {
                    const isApplied = appliedIds.includes(job.id);
                    return (
                      <article
                        key={job.id}
                        className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-shadow hover:border-[#3975BB]/45 hover:shadow-md sm:flex-row sm:items-center"
                      >
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-[#3975BB]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#3975BB]">
                              {job.jobType}
                            </span>
                            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                              {job.mode}
                            </span>
                            {job.verified && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
                                <ShieldCheck className="h-3 w-3" />
                                Verified
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400">
                              <Clock className="h-3 w-3" />
                              {job.posted}
                            </span>
                          </div>

                          <h3 className="text-lg font-bold text-[#172D50]">{job.title}</h3>
                          <p className="text-sm font-semibold text-[#3975BB]">{job.institute}</p>

                          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600">
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5 text-[#F4A340]" />
                              {job.city}
                            </span>
                            {job.subject && (
                              <span className="inline-flex items-center gap-1">
                                <BookOpen className="h-3.5 w-3.5 text-[#3975BB]" />
                                {job.subject}
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1">
                              <Briefcase className="h-3.5 w-3.5 text-slate-400" />
                              {job.experience}
                            </span>
                            {job.qualification && (
                              <span className="inline-flex items-center gap-1">
                                <GraduationCap className="h-3.5 w-3.5 text-slate-400" />
                                {job.qualification}
                              </span>
                            )}
                            {job.salary && (
                              <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                                <IndianRupee className="h-3.5 w-3.5" />
                                {job.salary} / month
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-2 border-t border-slate-100 pt-3 sm:border-t-0 sm:pt-0">
                          <button
                            type="button"
                            onClick={() => setDetailJob(job)}
                            className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3.5 py-2 text-xs font-bold text-[#172D50] hover:border-[#3975BB] hover:text-[#3975BB] transition-colors cursor-pointer"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            View Details
                          </button>
                          <button
                            type="button"
                            onClick={() => handleApply(job.id)}
                            className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                              isApplied
                                ? 'border border-emerald-600 bg-emerald-50 text-emerald-700'
                                : 'bg-[#172D50] text-white hover:bg-[#3975BB]'
                            }`}
                          >
                            {isApplied ? (
                              <>
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Applied
                              </>
                            ) : (
                              'Apply Now'
                            )}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-8 flex items-center justify-between rounded-2xl border border-slate-200/90 bg-white px-4 py-3">
                    <p className="text-xs font-medium text-slate-500">
                      Page <span className="font-bold text-[#172D50]">{safePage}</span> of{' '}
                      <span className="font-bold text-[#172D50]">{totalPages}</span>
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={safePage <= 1}
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-[#172D50] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-slate-50"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                        Prev
                      </button>
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => setCurrentPage(pageNum)}
                          className={`h-8 w-8 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                            safePage === pageNum
                              ? 'bg-[#172D50] text-white'
                              : 'text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {pageNum}
                        </button>
                      ))}
                      <button
                        type="button"
                        disabled={safePage >= totalPages}
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-[#172D50] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-slate-50"
                      >
                        Next
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* 8 & 9: Hiring CTA + Teacher Registration CTA */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Hiring CTA */}
          <div className="flex flex-col justify-between rounded-3xl bg-[#172D50] p-7 text-white shadow-lg lg:col-span-7">
            <div>
              <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F4A340]">
                For Schools, Colleges &amp; Coaching
              </span>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                Hire Qualified Teachers for Your Institute
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                Institutes on Shiksha Aadhar can post jobs free and connect directly with
                qualified teachers, faculty, and technical trainers.
              </p>
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={() =>
                  openEnquiry({
                    name: 'Post a Teaching Job (Institute)',
                    city: 'Pan India',
                    fees: 'Free Job Posting',
                  })
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#F4A340] px-6 py-3 text-sm font-extrabold text-[#172D50] transition-colors hover:bg-[#e5932d] cursor-pointer"
              >
                Post a Job Free
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Teacher Registration CTA */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-xs lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3975BB]/10 px-3 py-1 text-xs font-bold text-[#3975BB]">
                <UserPlus className="h-3.5 w-3.5" />
                For Educators &amp; Tutors
              </span>
              <h2 className="mt-3 text-xl font-extrabold text-[#172D50] sm:text-2xl">
                Create Your Teacher Profile
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Showcase your subjects, teaching experience, and preferred mode to get discovered
                by institutes and parents.
              </p>
            </div>
            <div className="mt-6">
              <Link
                to="/teachers"
                className="inline-flex items-center gap-2 rounded-full border border-[#172D50] px-6 py-2.5 text-sm font-bold text-[#172D50] transition-colors hover:bg-[#172D50] hover:text-white"
              >
                Explore Teacher Directory
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter jobs"
        >
          <div className="flex h-full w-full max-w-xs flex-col justify-between bg-white p-5 shadow-2xl overflow-y-auto">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="text-base font-extrabold text-[#172D50]">Filter Jobs</span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {renderFilterSidebar()}
            </div>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full rounded-full bg-[#172D50] py-2.5 text-sm font-bold text-white cursor-pointer"
            >
              Show {filtered.length} Jobs
            </button>
          </div>
        </div>
      )}

      {/* Job Details Modal */}
      {detailJob && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={detailJob.title}
        >
          <div className="relative w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setDetailJob(null)}
              aria-label="Close job details"
              className="absolute right-4 top-4 rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#3975BB]/10 px-3 py-1 text-xs font-bold text-[#3975BB]">
                {detailJob.jobType}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                {detailJob.mode}
              </span>
              {detailJob.verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  <ShieldCheck className="h-3.5 w-3.5" /> Verified Institute
                </span>
              )}
            </div>

            <h3 className="mt-3 text-xl font-extrabold text-[#172D50]">{detailJob.title}</h3>
            <p className="mt-1 text-sm font-semibold text-[#3975BB]">{detailJob.institute}</p>

            <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-[#F7F9FC] p-4 text-xs">
              <div>
                <p className="text-slate-500">Location</p>
                <p className="mt-1 font-bold text-[#172D50]">{detailJob.city}</p>
              </div>
              <div>
                <p className="text-slate-500">Experience</p>
                <p className="mt-1 font-bold text-[#172D50]">{detailJob.experience}</p>
              </div>
              <div>
                <p className="text-slate-500">Monthly Salary</p>
                <p className="mt-1 font-bold text-emerald-700">{detailJob.salary}</p>
              </div>
              <div>
                <p className="text-slate-500">Posted</p>
                <p className="mt-1 font-bold text-[#172D50]">{detailJob.posted}</p>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  handleApply(detailJob.id);
                  setDetailJob(null);
                }}
                className="flex-1 rounded-full bg-[#172D50] py-2.5 text-sm font-bold text-white hover:bg-[#3975BB] transition-colors cursor-pointer"
              >
                {appliedIds.includes(detailJob.id) ? 'Applied ✓' : 'Apply Now'}
              </button>
              <button
                type="button"
                onClick={() => setDetailJob(null)}
                className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-bold text-[#172D50] hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
