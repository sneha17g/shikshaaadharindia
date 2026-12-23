import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Search,
  Star,
  MapPin,
  ShieldCheck,
  SlidersHorizontal,
  GitCompare,
  Check,
  X,
  Building2,
  School,
  GraduationCap,
  BookOpen,
  Laptop,
  Wrench,
  Users,
  ArrowRight,
  AlertCircle,
  Eye,
  CheckCircle2,
  Sparkles,
  Info,
} from 'lucide-react';
import instituteBanner from '../assets/img/institute-banner.svg';
import { INSTITUTES, CATEGORIES, POPULAR_CITIES } from '../data/siteData';
import { useShortlist } from '../context/ShortlistContext';
import { CampusHeroBackground } from '../components/ui/CampusHeroBackground';

const CATEGORY_CARDS = [
  { label: 'Schools', value: 'Schools', icon: School, hint: 'CBSE, ICSE & State Board' },
  { label: 'Colleges', value: 'Colleges', icon: GraduationCap, hint: 'Degree & Management' },
  { label: 'Coaching', value: 'Coaching Centres', icon: BookOpen, hint: 'JEE, NEET, UPSC & SSC' },
  { label: 'Computer & IT', value: 'Computer & IT', icon: Laptop, hint: 'Coding, Web & Tally' },
  { label: 'Skill Development', value: 'Skill Development', icon: Wrench, hint: 'Job-Ready Training' },
  { label: 'Tuition Centres', value: 'Home Tuition', icon: Users, hint: 'Personal & Batch Tutors' },
];

function InstituteCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5">
      <div className="h-36 w-full rounded-xl bg-slate-200/80" />
      <div className="mt-4 flex gap-2">
        <div className="h-5 w-20 rounded-full bg-slate-200" />
        <div className="h-5 w-16 rounded-full bg-slate-200" />
      </div>
      <div className="mt-3 h-5 w-3/4 rounded bg-slate-200" />
      <div className="mt-2 h-4 w-1/2 rounded bg-slate-100" />
      <div className="mt-4 flex gap-2">
        <div className="h-5 w-24 rounded-full bg-slate-100" />
        <div className="h-5 w-24 rounded-full bg-slate-100" />
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
        <div className="h-5 w-20 rounded bg-slate-200" />
        <div className="flex gap-2">
          <div className="h-8 w-20 rounded-full bg-slate-200" />
          <div className="h-8 w-24 rounded-full bg-slate-200" />
        </div>
      </div>
    </div>
  );
}

export default function InstitutesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { toggleShortlist, isShortlisted, openEnquiry } = useShortlist();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCity, setSelectedCity] = useState(searchParams.get('city') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [minRating, setMinRating] = useState(0);
  const [mode, setMode] = useState('');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [featuredOnly, setFeaturedOnly] = useState(searchParams.get('featured') === 'true');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'relevance');

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [detailInstitute, setDetailInstitute] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState(null);

  // Sync URL query parameters when navigated from Header or Home
  useEffect(() => {
    setQuery(searchParams.get('q') || '');
    setSelectedCity(searchParams.get('city') || '');
    setCategory(searchParams.get('category') || '');
    setSortBy(searchParams.get('sort') || 'relevance');
    setFeaturedOnly(searchParams.get('featured') === 'true');
    const requestedDetail = searchParams.get('detail');
    if (requestedDetail) {
      const requestedInstitute = INSTITUTES.find((inst) => String(inst.id) === requestedDetail);
      if (requestedInstitute) setDetailInstitute(requestedInstitute);
    }
  }, [searchParams]);

  // Brief loading skeleton feedback when major filters change
  const triggerFilterFeedback = () => {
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

  const clearAll = () => {
    setQuery('');
    setSelectedCity('');
    setCategory('');
    setMinRating(0);
    setMode('');
    setVerifiedOnly(false);
    setFeaturedOnly(false);
    setSortBy('relevance');
    setSearchParams({}, { replace: true });
    triggerFilterFeedback();
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const next = new URLSearchParams();
    if (query.trim()) next.set('q', query.trim());
    if (selectedCity) next.set('city', selectedCity);
    if (category) next.set('category', category);
    if (sortBy !== 'relevance') next.set('sort', sortBy);
    setSearchParams(next, { replace: true });
    triggerFilterFeedback();
  };

  const featuredInstitutes = useMemo(
    () => INSTITUTES.filter((inst) => inst.featured).slice(0, 3),
    []
  );

  const filtered = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    const cityLower = selectedCity.trim().toLowerCase();

    const list = INSTITUTES.filter((inst) => {
      const matchesQ =
        !qLower ||
        inst.name.toLowerCase().includes(qLower) ||
        inst.city.toLowerCase().includes(qLower) ||
        inst.category.toLowerCase().includes(qLower) ||
        inst.highlights.some((h) => h.toLowerCase().includes(qLower));
      const matchesCity = !cityLower || inst.city.toLowerCase().includes(cityLower);
      const matchesCat = !category || inst.category === category;
      const matchesRating = (inst.rating || 0) >= minRating;
      const matchesMode = !mode || inst.mode.toLowerCase().includes(mode.toLowerCase());
      const matchesVerified = !verifiedOnly || Boolean(inst.verified);
      const matchesFeatured = !featuredOnly || Boolean(inst.featured);

      return (
        matchesQ &&
        matchesCity &&
        matchesCat &&
        matchesRating &&
        matchesMode &&
        matchesVerified &&
        matchesFeatured
      );
    });

    if (sortBy === 'rating') {
      return [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }
    if (sortBy === 'popularity') {
      return [...list].sort((a, b) => (b.reviews || 0) - (a.reviews || 0));
    }
    if (sortBy === 'newest') {
      return [...list].sort((a, b) => b.id - a.id);
    }
    return list;
  }, [query, selectedCity, category, minRating, mode, verifiedOnly, featuredOnly, sortBy]);

  const activeFilterCount = [
    query.trim(),
    selectedCity,
    category,
    minRating > 0,
    mode,
    verifiedOnly,
    featuredOnly,
  ].filter(Boolean).length;

  const renderFilterControls = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <span className="flex items-center gap-2 text-sm font-bold text-[#172D50]">
          <SlidersHorizontal className="h-4 w-4 text-[#3975BB]" />
          Filters
          {activeFilterCount > 0 && (
            <span className="rounded-full bg-[#3975BB] px-2 py-0.5 text-[10px] font-bold text-white">
              {activeFilterCount}
            </span>
          )}
        </span>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={clearAll}
            className="text-xs font-semibold text-[#3975BB] hover:underline cursor-pointer"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Results Count */}
      <p className="rounded-xl bg-[#F7F9FC] px-3 py-2 text-xs font-medium text-slate-600">
        Showing <span className="font-extrabold text-[#172D50]">{filtered.length}</span>{' '}
        {filtered.length === 1 ? 'institute' : 'institutes'}
        {selectedCity && (
          <span>
            {' '}
            in <span className="font-bold text-[#3975BB]">{selectedCity}</span>
          </span>
        )}
      </p>

      {/* Category Filter */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Category</p>
        <select
          aria-label="Sidebar category filter"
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

      {/* City Filter */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">City</p>
        <select
          aria-label="Sidebar city filter"
          value={selectedCity}
          onChange={(e) => {
            setSelectedCity(e.target.value);
            updateUrlParam('city', e.target.value);
          }}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F7F9FC] px-3 py-2 text-xs font-semibold text-[#172D50] focus:border-[#3975BB] focus:outline-none"
        >
          <option value="">All Cities</option>
          {POPULAR_CITIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Rating Filter */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Rating</p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {[4.5, 4, 3.5, 3].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setMinRating(minRating === r ? 0 : r)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                minRating === r
                  ? 'border-[#3975BB] bg-[#3975BB]/10 text-[#172D50]'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {r}+ ★
            </button>
          ))}
        </div>
      </div>

      {/* Mode of Learning */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Mode of Learning
        </p>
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

      {/* Verification & Featured Toggles */}
      <div className="space-y-3 border-t border-slate-100 pt-4 text-xs">
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={verifiedOnly}
            onChange={(e) => setVerifiedOnly(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 accent-[#3975BB]"
          />
          <span className="font-semibold text-slate-700">Verified Institutes Only</span>
        </label>
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={featuredOnly}
            onChange={(e) => setFeaturedOnly(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 accent-[#3975BB]"
          />
          <span className="font-semibold text-slate-700">Featured Institutes Only</span>
        </label>
      </div>

      {/* Sort By */}
      <div className="border-t border-slate-100 pt-4">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Sort By</p>
        <select
          aria-label="Sort institutes"
          value={sortBy}
          onChange={(e) => {
            setSortBy(e.target.value);
            updateUrlParam('sort', e.target.value === 'relevance' ? '' : e.target.value);
          }}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F7F9FC] px-3 py-2 text-xs font-semibold text-[#172D50] focus:border-[#3975BB] focus:outline-none cursor-pointer"
        >
          <option value="relevance">Relevance</option>
          <option value="rating">Rating</option>
          <option value="popularity">Popularity</option>
          <option value="newest">Newest</option>
        </select>
      </div>
    </div>
  );

  return (
    <div className="bg-[#F7F9FC] text-slate-800">
      {/* 1 & 2 & 3: Breadcrumb + Hero + Large Search Interface */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-white via-white to-brand-ice py-12 text-slate-800 sm:py-16">
        <CampusHeroBackground />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-brand-blue/5 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500">
            <Link to="/" className="transition-colors hover:text-brand-blue">
              Home
            </Link>
            <span className="mx-2 text-slate-400">/</span>
            <span className="font-semibold text-brand-blue">Institutes</span>
          </nav>

          <div className="mt-4 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-blue/10 bg-brand-ice px-3 py-1 text-xs font-semibold text-brand-blue">
              <Building2 className="h-3.5 w-3.5" />
              Verified Institute Discovery Marketplace
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-blue sm:text-4xl lg:text-5xl">
              Discover the Right Institute for Your Future
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Compare schools, colleges, coaching centres, and skill institutes across India by
              courses, fees, learning mode, and student reviews.
            </p>
          </div>

          {/* Large Search Interface: Institute Name, City, Category */}
          <form
            onSubmit={handleSearchSubmit}
            className="mt-8 grid gap-2.5 rounded-2xl border border-slate-200 bg-white p-2.5 text-slate-800 shadow-lg shadow-slate-900/5 sm:grid-cols-12"
          >
            <div className="flex items-center gap-2.5 rounded-xl px-3 py-2 sm:col-span-5">
              <Search className="h-4 w-4 shrink-0 text-[#3975BB]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Institute name, course or keyword..."
                className="w-full text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 border-t border-slate-100 px-3 py-2 sm:col-span-3 sm:border-l sm:border-t-0">
              <MapPin className="h-4 w-4 shrink-0 text-[#F4A340]" />
              <select
                aria-label="Search by city"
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
                aria-label="Search by category"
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
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F4A340] px-5 py-2.5 text-sm font-bold text-[#172D50] shadow-sm transition-colors hover:bg-[#e5932d] sm:col-span-2 cursor-pointer"
            >
              <Search className="h-4 w-4" />
              Search
            </button>
          </form>
        </div>
      </section>

      {/* 5: Featured Institutes Section */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#F4A340]">
              Handpicked Showcase
            </p>
            <h2 className="mt-0.5 text-xl font-extrabold text-[#172D50] sm:text-2xl">
              Featured Institutes
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-slate-600">
            <Info className="h-3.5 w-3.5 text-[#3975BB]" />
            Sample Directory Preview
          </span>
        </div>

        <div className="mt-5 grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {featuredInstitutes.map((inst) => (
            <div
              key={inst.id}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#3975BB]/45 hover:shadow-lg"
            >
                <div className="relative h-44 overflow-hidden bg-[#172D50]/5">
                  <img
                    src={inst.coverImage || instituteBanner}
                    alt={inst.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F4A340] px-2.5 py-0.5 text-[11px] font-bold text-[#172D50] shadow-xs">
                      <Sparkles className="h-3 w-3" />
                      Featured
                    </span>
                    {inst.verified === true && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-bold text-white shadow-xs">
                        <ShieldCheck className="h-3 w-3" />
                        Verified
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-[#3975BB]/10 px-2.5 py-1 font-bold text-[#3975BB]">{inst.category}</span>
                    {inst.mode && <span className="font-semibold text-slate-500">{inst.mode}</span>}
                  </div>
                  <div className="mt-3 flex items-start gap-3">
                    {inst.logo && <img src={inst.logo} alt={`${inst.name} logo`} className="h-11 w-11 shrink-0 rounded-xl border border-slate-200 object-contain p-1" />}
                    <h3 className="font-heading text-lg font-bold leading-snug text-[#172D50]">{inst.name}</h3>
                  </div>
                  {(inst.address || inst.city) && <p className="mt-2 flex items-start gap-1.5 text-xs leading-relaxed text-slate-500"><MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F4A340]" />{inst.address || inst.city}</p>}
                  {!!inst.highlights?.length && <div className="mt-4 flex flex-wrap gap-1.5">{inst.highlights.slice(0, 3).map((item) => <span key={item} className="rounded-lg bg-[#F7F9FC] px-2.5 py-1.5 text-[11px] font-medium text-[#172D50] ring-1 ring-slate-200/70">{item}</span>)}</div>}
                  {inst.totalCourses != null && <p className="mt-3 text-xs font-semibold text-slate-600">{inst.totalCourses} courses</p>}
                  <div className="mt-auto grid grid-cols-2 gap-2 border-t border-slate-100 pt-4">
                    <button type="button" onClick={() => setDetailInstitute(inst)} className="rounded-xl border border-[#172D50]/20 px-3 py-2.5 text-xs font-bold text-[#172D50] transition-colors hover:border-[#3975BB] hover:bg-[#3975BB]/5 hover:text-[#3975BB] cursor-pointer">View Details</button>
                    <button type="button" onClick={() => openEnquiry(inst)} className="rounded-xl bg-[#172D50] px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#3975BB] cursor-pointer">Enquire Now</button>
                  </div>
                </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6: Main Institute Directory */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Desktop Left Sidebar Filters */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
              {renderFilterControls()}
            </div>
          </aside>

          {/* Directory Results */}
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

            {/* Loading / Error / Empty / Listing States */}
            {isLoading ? (
              <div className="grid gap-5 sm:grid-cols-2">
                {[1, 2, 3, 4].map((n) => (
                  <InstituteCardSkeleton key={n} />
                ))}
              </div>
            ) : loadError ? (
              <div className="rounded-2xl border border-rose-200 bg-white p-10 text-center">
                <AlertCircle className="mx-auto h-10 w-10 text-rose-500" />
                <h3 className="mt-3 text-base font-bold text-[#172D50]">
                  Unable to load institutes
                </h3>
                <p className="mt-1 text-sm text-slate-600">{loadError}</p>
                <button
                  type="button"
                  onClick={triggerFilterFeedback}
                  className="mt-4 rounded-full bg-[#3975BB] px-5 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  Try Again
                </button>
              </div>
            ) : filtered.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
                <Building2 className="mx-auto h-10 w-10 text-slate-300" />
                <h3 className="mt-3 text-lg font-bold text-[#172D50]">
                  No institutes match your filters
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Try clearing some filters or searching in another city or category.
                </p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="mt-5 rounded-full bg-[#172D50] px-5 py-2 text-xs font-bold text-white hover:bg-[#3975BB] transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2">
                {filtered.map((inst) => {
                  const shortlisted = isShortlisted(inst.id);
                  return (
                    <article
                      key={inst.id}
                      className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#3975BB]/45 hover:shadow-md"
                    >
                      <div>
                        <div className="relative mb-4 overflow-hidden rounded-xl bg-[#F7F9FC]">
                          <img
                            src={instituteBanner}
                            alt={inst.name}
                            className="h-36 w-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => toggleShortlist(inst)}
                            className={`absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-sm transition-colors cursor-pointer ${
                              shortlisted
                                ? 'bg-emerald-600 text-white'
                                : 'bg-white/95 text-[#172D50] hover:bg-[#3975BB] hover:text-white'
                            }`}
                          >
                            {shortlisted ? (
                              <>
                                <Check className="h-3 w-3" /> Added
                              </>
                            ) : (
                              <>
                                <GitCompare className="h-3 w-3" /> Compare
                              </>
                            )}
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-full bg-[#3975BB]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#3975BB]">
                            {inst.category}
                          </span>
                          {inst.verified && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
                              <ShieldCheck className="h-3 w-3" />
                              Verified
                            </span>
                          )}
                          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                            {inst.mode}
                          </span>
                        </div>

                        <h2 className="mt-3 text-lg font-bold text-[#172D50]">{inst.name}</h2>
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-600">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F4A340]" />
                          {inst.address}
                        </p>

                        {/* Available Courses / Highlights */}
                        {inst.highlights?.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {inst.highlights.map((course) => (
                              <span
                                key={course}
                                className="rounded-lg bg-[#F7F9FC] px-2.5 py-1 text-[11px] font-medium text-slate-700 ring-1 ring-slate-200/70"
                              >
                                {course}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                        <div>
                          {inst.rating && (
                            <div className="flex items-center gap-1 text-sm font-bold text-[#172D50]">
                              <Star className="h-4 w-4 fill-[#F4A340] text-[#F4A340]" />
                              <span>{inst.rating}</span>
                              <span className="text-xs font-normal text-slate-500">
                                ({inst.reviews} reviews)
                              </span>
                            </div>
                          )}
                          {inst.fees && (
                            <p className="text-xs font-bold text-[#3975BB]">{inst.fees}</p>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setDetailInstitute(inst)}
                            className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-bold text-[#172D50] hover:border-[#3975BB] hover:text-[#3975BB] transition-colors cursor-pointer"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            View Details
                          </button>
                          <button
                            type="button"
                            onClick={() => openEnquiry(inst)}
                            className="rounded-full bg-[#172D50] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#3975BB] transition-colors cursor-pointer"
                          >
                            Enquire Now
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 8: List Your Institute Promotional CTA */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-14 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#172D50] via-[#23477d] to-[#3975BB] px-6 py-10 text-white shadow-xl sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F4A340]">
              For Educational Institutions
            </span>
            <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
              List Your Institute on Shiksha Aadhar India
            </h2>
            <p className="mt-2 text-sm text-slate-200 sm:text-base">
              Reach thousands of students and parents across India. Showcase your courses, fees,
              and verified credentials to receive direct admission enquiries.
            </p>
            <ul className="mt-4 grid gap-2 text-xs text-slate-100 sm:grid-cols-2 sm:text-sm">
              {[
                'Verified listing badge & trust profile',
                'Direct student enquiries & callback leads',
                'Course, fee & batch showcase',
                'Zero middlemen — direct contact',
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
                  name: 'List Your Institute on Shiksha Aadhar India',
                  city: 'Pan India',
                  fees: 'Free Listing Available',
                })
              }
              className="inline-flex items-center gap-2 rounded-full bg-[#F4A340] px-6 py-3 text-sm font-extrabold text-[#172D50] shadow-md transition-colors hover:bg-[#e5932d] cursor-pointer"
            >
              List Your Institute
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
          aria-label="Filter institutes"
        >
          <div className="flex h-full w-full max-w-xs flex-col justify-between bg-white p-5 shadow-2xl overflow-y-auto">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="text-base font-extrabold text-[#172D50]">Filter Directory</span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {renderFilterControls()}
            </div>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full rounded-full bg-[#172D50] py-2.5 text-sm font-bold text-white cursor-pointer"
            >
              Show {filtered.length} Institutes
            </button>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      {detailInstitute && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={detailInstitute.name}
        >
          <div className="relative w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setDetailInstitute(null)}
              aria-label="Close details"
              className="absolute right-4 top-4 rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#3975BB]/10 px-3 py-1 text-xs font-bold text-[#3975BB]">
                {detailInstitute.category}
              </span>
              {detailInstitute.verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  <ShieldCheck className="h-3.5 w-3.5" /> Verified
                </span>
              )}
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                {detailInstitute.mode}
              </span>
            </div>

            <h3 className="mt-3 text-xl font-extrabold text-[#172D50]">{detailInstitute.name}</h3>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
              <MapPin className="h-4 w-4 shrink-0 text-[#F4A340]" />
              {detailInstitute.address}
            </p>

            {detailInstitute.fees && <div className="mt-4 rounded-2xl bg-[#F7F9FC] p-4 text-xs">
              <div>
                <p className="text-slate-500">Indicative Fees</p>
                <p className="mt-1 text-sm font-extrabold text-[#3975BB]">
                  {detailInstitute.fees}
                </p>
              </div>
            </div>}

            <div className="mt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Available Courses &amp; Facilities
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {detailInstitute.highlights.map((h) => (
                  <span
                    key={h}
                    className="rounded-xl bg-[#F7F9FC] px-3 py-1.5 text-xs font-semibold text-[#172D50] ring-1 ring-slate-200"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  const target = detailInstitute;
                  setDetailInstitute(null);
                  openEnquiry(target);
                }}
                className="flex-1 rounded-full bg-[#172D50] py-2.5 text-sm font-bold text-white hover:bg-[#3975BB] transition-colors cursor-pointer"
              >
                Enquire Now
              </button>
              <button
                type="button"
                onClick={() => toggleShortlist(detailInstitute)}
                className="rounded-full border border-slate-200 px-4 py-2.5 text-sm font-bold text-[#172D50] hover:bg-slate-50 cursor-pointer"
              >
                {isShortlisted(detailInstitute.id) ? 'Shortlisted' : 'Compare'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
