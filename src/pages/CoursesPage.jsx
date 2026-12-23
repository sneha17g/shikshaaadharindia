import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  Clock,
  Award,
  Briefcase,
  ShieldCheck,
  MapPin,
  SlidersHorizontal,
  X,
  Eye,
  BookOpen,
  School,
  GraduationCap,
  Laptop,
  Wrench,
  Users,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import courseBanner from '../assets/img/course-banner.svg';
import { COURSES, CATEGORIES, INSTITUTES, POPULAR_CITIES } from '../data/siteData';
import { useShortlist } from '../context/ShortlistContext';
import { CampusHeroBackground } from '../components/ui/CampusHeroBackground';

const CATEGORY_ICONS = {
  schools: School,
  colleges: GraduationCap,
  coaching: BookOpen,
  'computer-it': Laptop,
  'skill-dev': Wrench,
  tuition: Users,
};

const FEE_RANGES = [
  { id: '', label: 'All Fee Ranges' },
  { id: 'under-10k', label: 'Under ₹10,000' },
  { id: '10k-20k', label: '₹10,000 – ₹20,000' },
  { id: 'above-20k', label: 'Above ₹20,000' },
];

const DURATION_RANGES = [
  { id: '', label: 'All Durations' },
  { id: 'short', label: 'Up to 3 Months' },
  { id: 'medium', label: '4 – 6 Months' },
  { id: 'long', label: '12+ Months' },
];

const PAGE_SIZE = 4;

function parseFeeAmount(feesStr) {
  if (!feesStr) return 0;
  const digits = feesStr.replace(/[^\d]/g, '');
  return digits ? Number(digits) : 0;
}

function parseDurationMonths(durationStr) {
  if (!durationStr) return 0;
  const match = durationStr.match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function CourseCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5">
      <div className="h-36 w-full rounded-xl bg-slate-200/80" />
      <div className="mt-4 flex gap-2">
        <div className="h-5 w-24 rounded-full bg-slate-200" />
        <div className="h-5 w-16 rounded-full bg-slate-200" />
      </div>
      <div className="mt-3 h-5 w-4/5 rounded bg-slate-200" />
      <div className="mt-2 h-4 w-1/2 rounded bg-slate-100" />
      <div className="mt-4 flex gap-3">
        <div className="h-4 w-20 rounded bg-slate-100" />
        <div className="h-4 w-24 rounded bg-slate-100" />
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <div className="h-5 w-20 rounded bg-slate-200" />
        <div className="flex gap-2">
          <div className="h-8 w-20 rounded-full bg-slate-200" />
          <div className="h-8 w-24 rounded-full bg-slate-200" />
        </div>
      </div>
    </div>
  );
}

export default function CoursesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { openEnquiry } = useShortlist();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCity, setSelectedCity] = useState(searchParams.get('city') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [feeRange, setFeeRange] = useState('');
  const [durationRange, setDurationRange] = useState('');
  const [mode, setMode] = useState('');
  const [certificateOnly, setCertificateOnly] = useState(false);
  const [placementOnly, setPlacementOnly] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'relevance');
  const [currentPage, setCurrentPage] = useState(1);

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [detailCourse, setDetailCourse] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState(null);

  // Enrich courses with real institute location from INSTITUTES (no invented data)
  const enrichedCourses = useMemo(() => {
    const instituteMap = new Map(
      INSTITUTES.map((inst) => [inst.name.toLowerCase(), inst])
    );
    return COURSES.map((course) => {
      const matchedInst = instituteMap.get(course.institute.toLowerCase());
      return {
        ...course,
        city: matchedInst?.city || '',
        address: matchedInst?.address || '',
        feeNumber: parseFeeAmount(course.fees),
        durationMonths: parseDurationMonths(course.duration),
      };
    });
  }, []);

  const featuredCourses = useMemo(
    () => enrichedCourses.filter((c) => c.featured),
    [enrichedCourses]
  );

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
    setSelectedCity(searchParams.get('city') || '');
    setCategory(searchParams.get('category') || '');
    setSortBy(searchParams.get('sort') || 'relevance');
  }, [searchParams]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [
    query,
    selectedCity,
    category,
    feeRange,
    durationRange,
    mode,
    certificateOnly,
    placementOnly,
    verifiedOnly,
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
    setCategory('');
    setFeeRange('');
    setDurationRange('');
    setMode('');
    setCertificateOnly(false);
    setPlacementOnly(false);
    setVerifiedOnly(false);
    setSortBy('relevance');
    setCurrentPage(1);
    setSearchParams({}, { replace: true });
    triggerLoadingFeedback();
  };

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const next = new URLSearchParams();
    if (query.trim()) next.set('q', query.trim());
    if (selectedCity) next.set('city', selectedCity);
    if (category) next.set('category', category);
    if (sortBy !== 'relevance') next.set('sort', sortBy);
    setSearchParams(next, { replace: true });
    triggerLoadingFeedback();
  };

  const filtered = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    const cityLower = selectedCity.trim().toLowerCase();

    const list = enrichedCourses.filter((c) => {
      const matchesQ =
        !qLower ||
        c.title.toLowerCase().includes(qLower) ||
        c.institute.toLowerCase().includes(qLower) ||
        c.category.toLowerCase().includes(qLower);

      const matchesCity = !cityLower || c.city.toLowerCase().includes(cityLower);
      const matchesCat = !category || c.category === category;

      const matchesFee =
        !feeRange ||
        (feeRange === 'under-10k' && c.feeNumber > 0 && c.feeNumber < 10000) ||
        (feeRange === '10k-20k' && c.feeNumber >= 10000 && c.feeNumber <= 20000) ||
        (feeRange === 'above-20k' && c.feeNumber > 20000);

      const matchesDuration =
        !durationRange ||
        (durationRange === 'short' && c.durationMonths > 0 && c.durationMonths <= 3) ||
        (durationRange === 'medium' && c.durationMonths >= 4 && c.durationMonths <= 6) ||
        (durationRange === 'long' && c.durationMonths >= 12);

      const matchesMode = !mode || c.mode.toLowerCase().includes(mode.toLowerCase());
      const matchesCert = !certificateOnly || Boolean(c.certificate);
      const matchesPlace = !placementOnly || Boolean(c.placementSupport);
      const matchesVer = !verifiedOnly || Boolean(c.verified);

      return (
        matchesQ &&
        matchesCity &&
        matchesCat &&
        matchesFee &&
        matchesDuration &&
        matchesMode &&
        matchesCert &&
        matchesPlace &&
        matchesVer
      );
    });

    if (sortBy === 'fee-asc') {
      return [...list].sort((a, b) => a.feeNumber - b.feeNumber);
    }
    if (sortBy === 'fee-desc') {
      return [...list].sort((a, b) => b.feeNumber - a.feeNumber);
    }
    if (sortBy === 'duration') {
      return [...list].sort((a, b) => a.durationMonths - b.durationMonths);
    }
    return list;
  }, [
    enrichedCourses,
    query,
    selectedCity,
    category,
    feeRange,
    durationRange,
    mode,
    certificateOnly,
    placementOnly,
    verifiedOnly,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedCourses = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage]);

  const activeFilterCount = [
    query.trim(),
    selectedCity,
    category,
    feeRange,
    durationRange,
    mode,
    certificateOnly,
    placementOnly,
    verifiedOnly,
  ].filter(Boolean).length;

  const renderFilterSidebar = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <span className="flex items-center gap-2 text-sm font-bold text-[#172D50]">
          <SlidersHorizontal className="h-4 w-4 text-[#3975BB]" />
          Filter Courses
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
        {filtered.length === 1 ? 'course' : 'courses'}
        {selectedCity && (
          <span>
            {' '}
            in <span className="font-bold text-[#3975BB]">{selectedCity}</span>
          </span>
        )}
      </p>

      {/* Category */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Category</p>
        <select
          aria-label="Filter by category"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            updateUrlParam('category', e.target.value);
          }}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F7F9FC] px-3 py-2 text-xs font-semibold text-[#172D50] focus:border-[#3975BB] focus:outline-none"
        >
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Fee Range */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Fee Range</p>
        <div className="mt-2.5 space-y-1.5">
          {FEE_RANGES.map((range) => (
            <button
              key={range.id || 'all-fees'}
              type="button"
              onClick={() => setFeeRange(range.id)}
              className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                feeRange === range.id
                  ? 'border-[#3975BB] bg-[#3975BB]/10 text-[#172D50]'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span>{range.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Duration */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Duration</p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {DURATION_RANGES.map((d) => (
            <button
              key={d.id || 'all-dur'}
              type="button"
              onClick={() => setDurationRange(d.id)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                durationRange === d.id
                  ? 'border-[#3975BB] bg-[#3975BB]/10 text-[#172D50]'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Learning Mode */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Learning Mode</p>
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          {['Online', 'Offline'].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(mode === m ? '' : m)}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                mode === m
                  ? 'border-[#3975BB] bg-[#3975BB]/10 text-[#172D50]'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Checkboxes */}
      <div className="space-y-3 border-t border-slate-100 pt-4 text-xs">
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={certificateOnly}
            onChange={(e) => setCertificateOnly(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 accent-[#3975BB]"
          />
          <span className="font-semibold text-slate-700">Certificate Available</span>
        </label>
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={placementOnly}
            onChange={(e) => setPlacementOnly(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 accent-[#3975BB]"
          />
          <span className="font-semibold text-slate-700">Placement Support</span>
        </label>
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={verifiedOnly}
            onChange={(e) => setVerifiedOnly(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 accent-[#3975BB]"
          />
          <span className="font-semibold text-slate-700">Verified Institute Only</span>
        </label>
      </div>

      {/* Sort By */}
      <div className="border-t border-slate-100 pt-4">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Sort By</p>
        <select
          aria-label="Sort courses"
          value={sortBy}
          onChange={(e) => {
            setSortBy(e.target.value);
            updateUrlParam('sort', e.target.value === 'relevance' ? '' : e.target.value);
          }}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F7F9FC] px-3 py-2 text-xs font-semibold text-[#172D50] focus:border-[#3975BB] focus:outline-none cursor-pointer"
        >
          <option value="relevance">Relevance</option>
          <option value="fee-asc">Fee: Low to High</option>
          <option value="fee-desc">Fee: High to Low</option>
          <option value="duration">Duration: Shortest</option>
        </select>
      </div>
    </div>
  );

  return (
    <div className="bg-[#F7F9FC] text-slate-800">
      {/* 1 & 2: Breadcrumb + Course Discovery Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-white via-white to-brand-ice py-12 text-slate-800 sm:py-16">
        <CampusHeroBackground />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500">
            <Link to="/" className="transition-colors hover:text-brand-blue">
              Home
            </Link>
            <span className="mx-2 text-slate-400">/</span>
            <span className="font-semibold text-brand-blue">Courses</span>
          </nav>

          <div className="mt-4 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-blue/10 bg-brand-ice px-3 py-1 text-xs font-semibold text-brand-blue">
              <BookOpen className="h-3.5 w-3.5" />
              Course &amp; Skill Discovery
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-blue sm:text-4xl lg:text-5xl">
              Find the Right Course for Your Future
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Explore career-ready IT, competitive exam, and skill-development programs from
              institutes across India — compare duration, fees, and learning modes.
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
                placeholder="Search course, skill or institute..."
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
                aria-label="Course Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-slate-700 focus:outline-none cursor-pointer"
              >
                <option value="">All Categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F4A340] px-4 py-2.5 text-sm font-bold text-[#172D50] transition-colors hover:bg-[#e5932d] sm:col-span-2 cursor-pointer"
            >
              <Search className="h-4 w-4" />
              Search Courses
            </button>
          </form>
        </div>
      </section>

      {/* 4: Featured Courses Section */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#F4A340]">
            Top Programs
          </p>
          <h2 className="mt-0.5 text-xl font-extrabold text-[#172D50] sm:text-2xl">
            Featured Courses
          </h2>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {featuredCourses.map((course) => (
            <div
              key={course.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-shadow hover:shadow-md"
            >
              <div>
                <div className="relative h-36 bg-[#F7F9FC]">
                  <img
                    src={courseBanner}
                    alt={course.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F4A340] px-2.5 py-0.5 text-[11px] font-bold text-[#172D50]">
                      <Sparkles className="h-3 w-3" />
                      Featured
                    </span>
                    {course.verified && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                        <ShieldCheck className="h-3 w-3" />
                        Verified
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-5">
                  <span className="text-xs font-bold text-[#3975BB]">{course.category}</span>
                  <h3 className="mt-1.5 text-base font-bold text-[#172D50]">{course.title}</h3>
                  <p className="mt-1 text-xs font-medium text-slate-600">{course.institute}</p>
                  <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#3975BB]" />
                      {course.duration}
                    </span>
                    {course.city && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#F4A340]" />
                        {course.city}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3.5">
                <div>
                  {course.fees && (
                    <p className="text-sm font-extrabold text-[#172D50]">{course.fees}</p>
                  )}
                  <p className="text-[11px] text-slate-500">{course.mode}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    openEnquiry({
                      name: course.title,
                      city: course.city || course.institute,
                      fees: course.fees,
                    })
                  }
                  className="rounded-full bg-[#172D50] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#3975BB] transition-colors cursor-pointer"
                >
                  Enquire Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5, 6 & 7: All Courses Section (Left Filter Sidebar + Right Course Listing) */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Desktop Left Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
              {renderFilterSidebar()}
            </div>
          </aside>

          {/* Right Course Listing */}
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
              <div className="grid gap-5 sm:grid-cols-2">
                {[1, 2, 3, 4].map((n) => (
                  <CourseCardSkeleton key={n} />
                ))}
              </div>
            ) : loadError ? (
              <div className="rounded-2xl border border-rose-200 bg-white p-10 text-center">
                <AlertCircle className="mx-auto h-10 w-10 text-rose-500" />
                <h3 className="mt-3 text-base font-bold text-[#172D50]">
                  Unable to load courses
                </h3>
                <p className="mt-1 text-sm text-slate-600">{loadError}</p>
                <button
                  type="button"
                  onClick={triggerLoadingFeedback}
                  className="mt-4 rounded-full bg-[#3975BB] px-5 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  Retry
                </button>
              </div>
            ) : paginatedCourses.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
                <BookOpen className="mx-auto h-10 w-10 text-slate-300" />
                <h3 className="mt-3 text-lg font-bold text-[#172D50]">
                  No courses match your filters
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Try clearing some filters or searching for another skill, category, or city.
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
                <div className="grid gap-5 sm:grid-cols-2">
                  {paginatedCourses.map((course) => (
                    <article
                      key={course.id}
                      className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-shadow hover:border-[#3975BB]/45 hover:shadow-md"
                    >
                      <div>
                        <img
                          src={courseBanner}
                          alt={course.title}
                          className="mb-4 h-36 w-full rounded-xl object-cover"
                        />

                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-full bg-[#3975BB]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#3975BB]">
                            {course.category}
                          </span>
                          {course.verified && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
                              <ShieldCheck className="h-3 w-3" />
                              Verified
                            </span>
                          )}
                          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                            {course.mode}
                          </span>
                        </div>

                        <h2 className="mt-3 text-lg font-bold text-[#172D50]">{course.title}</h2>
                        <p className="mt-1 text-sm font-semibold text-[#3975BB]">
                          {course.institute}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600">
                          {course.city && (
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5 text-[#F4A340]" />
                              {course.city}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-[#3975BB]" />
                            {course.duration}
                          </span>
                          {course.certificate && (
                            <span className="inline-flex items-center gap-1">
                              <Award className="h-3.5 w-3.5 text-emerald-600" />
                              Certificate
                            </span>
                          )}
                          {course.placementSupport && (
                            <span className="inline-flex items-center gap-1">
                              <Briefcase className="h-3.5 w-3.5 text-[#172D50]" />
                              Placement Support
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                        <div>
                          {course.fees && (
                            <p className="text-base font-extrabold text-[#172D50]">
                              {course.fees}
                            </p>
                          )}
                          <p className="text-[11px] text-slate-500">{course.mode}</p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setDetailCourse(course)}
                            className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-bold text-[#172D50] hover:border-[#3975BB] hover:text-[#3975BB] transition-colors cursor-pointer"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            View Details
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              openEnquiry({
                                name: course.title,
                                city: course.city || course.institute,
                                fees: course.fees,
                              })
                            }
                            className="rounded-full bg-[#172D50] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#3975BB] transition-colors cursor-pointer"
                          >
                            Enquire Now
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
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

      {/* 9: CTA for Institutes to List Their Courses */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-14 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#172D50] px-6 py-10 text-white shadow-lg sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F4A340]">
              For Training &amp; Coaching Institutes
            </span>
            <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
              List Your Courses on Shiksha Aadhar India
            </h2>
            <p className="mt-2 text-sm text-slate-200 sm:text-base">
              Get more visibility, student enquiries, and batch admissions for your academic,
              competitive, and IT skill courses.
            </p>
            <ul className="mt-4 grid gap-2 text-xs text-slate-100 sm:grid-cols-2 sm:text-sm">
              {[
                'Showcase course duration, fees & syllabus',
                'Highlight certification & placement support',
                'Receive direct student callback requests',
                'Build trust with verified institute status',
              ].map((pt) => (
                <li key={pt} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F4A340]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 shrink-0 lg:mt-0">
            <button
              type="button"
              onClick={() =>
                openEnquiry({
                  name: 'List Your Courses on Shiksha Aadhar India',
                  city: 'Pan India',
                  fees: 'Free Course Listing',
                })
              }
              className="inline-flex items-center gap-2 rounded-full bg-[#F4A340] px-6 py-3 text-sm font-extrabold text-[#172D50] transition-colors hover:bg-[#e5932d] cursor-pointer"
            >
              List Your Courses
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter courses"
        >
          <div className="flex h-full w-full max-w-xs flex-col justify-between bg-white p-5 shadow-2xl overflow-y-auto">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="text-base font-extrabold text-[#172D50]">Filter Courses</span>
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
              Show {filtered.length} Courses
            </button>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      {detailCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={detailCourse.title}
        >
          <div className="relative w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setDetailCourse(null)}
              aria-label="Close course details"
              className="absolute right-4 top-4 rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#3975BB]/10 px-3 py-1 text-xs font-bold text-[#3975BB]">
                {detailCourse.category}
              </span>
              {detailCourse.verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  <ShieldCheck className="h-3.5 w-3.5" /> Verified Institute
                </span>
              )}
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                {detailCourse.mode}
              </span>
            </div>

            <h3 className="mt-3 text-xl font-extrabold text-[#172D50]">{detailCourse.title}</h3>
            <p className="mt-1 text-sm font-semibold text-[#3975BB]">{detailCourse.institute}</p>
            {detailCourse.address && (
              <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-600">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F4A340]" />
                {detailCourse.address}
              </p>
            )}

            <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-[#F7F9FC] p-4 text-xs">
              <div>
                <p className="text-slate-500">Duration</p>
                <p className="mt-1 text-sm font-extrabold text-[#172D50]">
                  {detailCourse.duration}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Course Fee</p>
                <p className="mt-1 text-sm font-extrabold text-[#3975BB]">{detailCourse.fees}</p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
              {detailCourse.certificate && (
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-1.5 text-emerald-700">
                  <Award className="h-3.5 w-3.5" />
                  Certificate Included
                </span>
              )}
              {detailCourse.placementSupport && (
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#3975BB]/10 px-3 py-1.5 text-[#172D50]">
                  <Briefcase className="h-3.5 w-3.5 text-[#3975BB]" />
                  Placement Support
                </span>
              )}
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  const target = detailCourse;
                  setDetailCourse(null);
                  openEnquiry({
                    name: target.title,
                    city: target.city || target.institute,
                    fees: target.fees,
                  });
                }}
                className="flex-1 rounded-full bg-[#172D50] py-2.5 text-sm font-bold text-white hover:bg-[#3975BB] transition-colors cursor-pointer"
              >
                Enquire Now
              </button>
              <button
                type="button"
                onClick={() => setDetailCourse(null)}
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
