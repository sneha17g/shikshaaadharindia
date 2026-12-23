import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Star,
  MapPin,
  Code2,
  GraduationCap,
  SlidersHorizontal,
  X,
  Eye,
  Users,
  BadgeCheck,
  ContactRound,
  Clock3,
  Monitor,
} from 'lucide-react';
import {
  TEACHERS_AND_TECH_SKILLS,
  TECH_SKILL_TRACKS,
  POPULAR_CITIES,
} from '../data/siteData';
import { useShortlist } from '../context/ShortlistContext';
import { CampusHeroBackground } from '../components/ui/CampusHeroBackground';

const CLASS_LEVEL_OPTIONS = [
  'Class 11–12',
  'JEE / NEET',
  'Tech & Coding',
  'Data & Cloud',
];

const EXPERIENCE_OPTIONS = [
  { id: 0, label: 'Any' },
  { id: 4, label: '4+ Years' },
  { id: 5, label: '5+ Years' },
  { id: 8, label: '8+ Years' },
];

const FEE_OPTIONS = [
  { id: '', label: 'All Fees' },
  { id: 'under-600', label: 'Up to ₹600 / hr' },
  { id: 'above-600', label: 'Above ₹600 / hr' },
];

function parseYears(expStr) {
  if (!expStr) return 0;
  const match = expStr.match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function parseFee(feeStr) {
  if (!feeStr) return 0;
  const match = feeStr.replace(/,/g, '').match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function matchesClassLevel(mentor, level) {
  if (!level) return true;
  const text = `${mentor.role} ${mentor.skills.join(' ')}`.toLowerCase();
  if (level === 'Class 11–12') return text.includes('class 11');
  if (level === 'JEE / NEET') return text.includes('jee') || text.includes('neet');
  if (level === 'Tech & Coding')
    return text.includes('react') || text.includes('javascript') || text.includes('node');
  if (level === 'Data & Cloud')
    return text.includes('python') || text.includes('sql') || text.includes('docker') || text.includes('aws');
  return true;
}

export default function TeachersTechPage() {
  const { openEnquiry } = useShortlist();

  const [query, setQuery] = useState('');
  const [cityFilter, setCityFilter] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('');
  const [classLevel, setClassLevel] = useState('');
  const [modeFilter, setModeFilter] = useState('');
  const [minExp, setMinExp] = useState(0);
  const [feeRange, setFeeRange] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('relevance');

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [detailMentor, setDetailMentor] = useState(null);

  const allSubjects = useMemo(() => {
    const set = new Set();
    TEACHERS_AND_TECH_SKILLS.forEach((m) => m.skills.forEach((s) => set.add(s)));
    return Array.from(set).sort();
  }, []);

  const clearFilters = () => {
    setQuery('');
    setCityFilter('');
    setSubjectFilter('');
    setClassLevel('');
    setModeFilter('');
    setMinExp(0);
    setFeeRange('');
    setMinRating(0);
    setSortBy('relevance');
  };

  const filteredMentors = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    const list = TEACHERS_AND_TECH_SKILLS.filter((m) => {
      const matchesQ =
        !qLower ||
        m.name.toLowerCase().includes(qLower) ||
        m.role.toLowerCase().includes(qLower) ||
        m.city.toLowerCase().includes(qLower) ||
        m.skills.some((s) => s.toLowerCase().includes(qLower));

      const matchesCity = !cityFilter || m.city.toLowerCase().includes(cityFilter.toLowerCase());
      const matchesSubject = !subjectFilter || m.skills.includes(subjectFilter);
      const matchesLevel = matchesClassLevel(m, classLevel);
      const matchesMode =
        !modeFilter || m.mode.toLowerCase().includes(modeFilter.toLowerCase());
      const matchesExp = parseYears(m.experience) >= minExp;
      const feeNum = parseFee(m.fee);
      const matchesFee =
        !feeRange ||
        (feeRange === 'under-600' && feeNum > 0 && feeNum <= 600) ||
        (feeRange === 'above-600' && feeNum > 600);
      const matchesRating = (m.rating || 0) >= minRating;

      return (
        matchesQ &&
        matchesCity &&
        matchesSubject &&
        matchesLevel &&
        matchesMode &&
        matchesExp &&
        matchesFee &&
        matchesRating
      );
    });

    if (sortBy === 'rating') {
      return [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }
    if (sortBy === 'experience') {
      return [...list].sort((a, b) => parseYears(b.experience) - parseYears(a.experience));
    }
    if (sortBy === 'fee-asc') {
      return [...list].sort((a, b) => parseFee(a.fee) - parseFee(b.fee));
    }
    if (sortBy === 'fee-desc') {
      return [...list].sort((a, b) => parseFee(b.fee) - parseFee(a.fee));
    }
    return list;
  }, [
    query,
    cityFilter,
    subjectFilter,
    classLevel,
    modeFilter,
    minExp,
    feeRange,
    minRating,
    sortBy,
  ]);

  const activeFilterCount = [
    query.trim(),
    cityFilter,
    subjectFilter,
    classLevel,
    modeFilter,
    minExp > 0,
    feeRange,
    minRating > 0,
  ].filter(Boolean).length;

  const renderFilterSidebar = () => (
    <div className="space-y-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <span className="flex items-center gap-2 text-sm font-bold text-[#172D50]">
          <SlidersHorizontal className="h-4 w-4 text-[#3975BB]" />
          Filter Teachers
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
        Showing <span className="font-extrabold text-[#172D50]">{filteredMentors.length}</span>{' '}
        {filteredMentors.length === 1 ? 'teacher' : 'teachers'}
        {cityFilter && (
          <span>
            {' '}
            in <span className="font-bold text-[#3975BB]">{cityFilter}</span>
          </span>
        )}
      </p>

      {/* Subject / Skill */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Subject / Skill
        </p>
        <select
          aria-label="Filter by subject"
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F7F9FC] px-3 py-2 text-xs font-semibold text-[#172D50] focus:border-[#3975BB] focus:outline-none"
        >
          <option value="">All Subjects &amp; Skills</option>
          {allSubjects.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Class / Level */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Class / Level
        </p>
        <select
          aria-label="Filter by class or level"
          value={classLevel}
          onChange={(e) => setClassLevel(e.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F7F9FC] px-3 py-2 text-xs font-semibold text-[#172D50] focus:border-[#3975BB] focus:outline-none"
        >
          <option value="">All Classes &amp; Levels</option>
          {CLASS_LEVEL_OPTIONS.map((lvl) => (
            <option key={lvl} value={lvl}>
              {lvl}
            </option>
          ))}
        </select>
      </div>

      {/* City */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">City</p>
        <select
          aria-label="Filter by city"
          value={cityFilter}
          onChange={(e) => setCityFilter(e.target.value)}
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

      {/* Teaching Mode */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Teaching Mode
        </p>
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          {['Online', 'Home tuition', 'At institute', 'Offline'].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setModeFilter(modeFilter === m ? '' : m)}
              className={`rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                modeFilter === m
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
          {EXPERIENCE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setMinExp(opt.id)}
              className={`rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                minExp === opt.id
                  ? 'border-[#3975BB] bg-[#3975BB]/10 text-[#172D50]'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Hourly Fee */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Hourly Fee</p>
        <div className="mt-2 space-y-1.5">
          {FEE_OPTIONS.map((f) => (
            <button
              key={f.id || 'all-fee'}
              type="button"
              onClick={() => setFeeRange(f.id)}
              className={`flex w-full items-center justify-between rounded-xl border px-3 py-1.5 text-left text-xs font-semibold transition-colors cursor-pointer ${
                feeRange === f.id
                  ? 'border-[#3975BB] bg-[#3975BB]/10 text-[#172D50]'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span>{f.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Rating</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {[4.8, 4.5].map((r) => (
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

      {/* Sort By */}
      <div className="border-t border-slate-100 pt-4">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Sort By</p>
        <select
          aria-label="Sort teachers"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F7F9FC] px-3 py-2 text-xs font-semibold text-[#172D50] focus:border-[#3975BB] focus:outline-none cursor-pointer"
        >
          <option value="relevance">Relevance</option>
          <option value="rating">Rating: High to Low</option>
          <option value="experience">Experience: High to Low</option>
          <option value="fee-asc">Fee: Low to High</option>
          <option value="fee-desc">Fee: High to Low</option>
        </select>
      </div>
    </div>
  );

  return (
    <div className="bg-[#F7F9FC] text-slate-800">
      {/* Breadcrumb + Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-white via-white to-brand-ice py-12 text-slate-800 sm:py-16">
        <CampusHeroBackground />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500">
            <Link to="/" className="transition-colors hover:text-brand-blue">
              Home
            </Link>
            <span className="mx-2 text-slate-400">/</span>
            <span className="font-semibold text-brand-blue">Teachers &amp; Tech Skill</span>
          </nav>

          <div className="mt-4 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-blue/10 bg-brand-ice px-3 py-1 text-xs font-semibold text-brand-blue">
              <Users className="h-3.5 w-3.5" />
              Verified Educators &amp; Tech Mentors
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-blue sm:text-4xl lg:text-5xl">
              Find Teachers, Home Tutors &amp; Tech Skill Mentors
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Connect with verified subject educators, home tutors, and hands-on IT &amp; tech
              skill trainers across India.
            </p>
          </div>

          {/* Search Interface */}
          <div className="mt-8 grid gap-2.5 rounded-2xl border border-slate-200 bg-white p-2.5 text-slate-800 shadow-lg shadow-slate-900/5 sm:grid-cols-12">
            <div className="flex items-center gap-2.5 px-3 py-2 sm:col-span-6">
              <Search className="h-4 w-4 shrink-0 text-[#3975BB]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by teacher name, React, Python, Physics..."
                className="w-full text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 border-t border-slate-100 px-3 py-2 sm:col-span-3 sm:border-l sm:border-t-0">
              <MapPin className="h-4 w-4 shrink-0 text-[#F4A340]" />
              <select
                aria-label="Select city"
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-slate-700 focus:outline-none cursor-pointer"
              >
                <option value="">All Cities</option>
                {POPULAR_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2 border-t border-slate-100 px-3 py-2 sm:col-span-3 sm:border-l sm:border-t-0">
              <select
                aria-label="Filter by mode"
                value={modeFilter}
                onChange={(e) => setModeFilter(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-slate-700 focus:outline-none cursor-pointer"
              >
                <option value="">All Teaching Modes</option>
                <option value="Online">Online</option>
                <option value="Home tuition">Home tuition</option>
                <option value="At institute">At institute</option>
                <option value="Offline">Offline</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Main Teachers Directory with Left Filters */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Desktop Left Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
              {renderFilterSidebar()}
            </div>
          </aside>

          {/* Right Teacher Cards */}
          <div className="lg:col-span-9">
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

            {filteredMentors.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
                <Users className="mx-auto h-10 w-10 text-slate-300" />
                <h2 className="mt-3 text-lg font-bold text-[#172D50]">
                  No teachers match these filters
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Try adjusting your subject, class level, city, or fee filters.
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
              <div className="grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filteredMentors.map((mentor) => (
                  <article
                    key={mentor.id}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#3975BB]/45 hover:shadow-xl"
                  >
                    <div className="h-1.5 bg-gradient-to-r from-[#172D50] via-[#3975BB] to-[#F4A340]" />
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start gap-3">
                        {mentor.photo || mentor.image || mentor.avatar ? (
                          <img
                            src={mentor.photo || mentor.image || mentor.avatar}
                            alt={mentor.name}
                            className="h-14 w-14 shrink-0 rounded-2xl object-cover ring-1 ring-slate-200"
                          />
                        ) : (
                          <div aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3975BB]/15 to-[#F4A340]/20 text-lg font-extrabold text-[#172D50] ring-1 ring-[#3975BB]/10">
                            {mentor.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase()}
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="font-heading text-base font-bold leading-snug text-[#172D50]">{mentor.name}</h2>
                          {mentor.verified === true && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                              <BadgeCheck className="h-3 w-3" /> Verified
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm font-semibold leading-snug text-[#3975BB]">{mentor.role}</p>
                        {mentor.city && <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500"><MapPin className="h-3.5 w-3.5 shrink-0 text-[#F4A340]" />{mentor.location || mentor.city}</p>}
                        </div>
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-2.5">
                        {mentor.experience && <div className="rounded-xl bg-[#F7F9FC] px-3 py-2.5"><span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-400"><Clock3 className="h-3.5 w-3.5 text-[#3975BB]" />Experience</span><span className="mt-1 block text-xs font-bold text-[#172D50]">{mentor.experience}</span></div>}
                        {mentor.mode && <div className="rounded-xl bg-[#F7F9FC] px-3 py-2.5"><span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-400"><Monitor className="h-3.5 w-3.5 text-[#3975BB]" />Teaching mode</span><span className="mt-1 block whitespace-nowrap text-[11px] font-bold tracking-tight text-[#172D50]">{mentor.mode}</span></div>}
                      </div>

                      {mentor.qualification && <p className="mt-3 flex items-start gap-2 text-xs text-slate-600"><GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3975BB]" /><span><span className="font-semibold text-[#172D50]">Qualification:</span> {mentor.qualification}</span></p>}
                      {mentor.classes && <p className="mt-3 rounded-xl border border-slate-100 px-3 py-2.5 text-xs text-slate-600"><span className="font-semibold text-[#172D50]">Classes:</span> {Array.isArray(mentor.classes) ? mentor.classes.join(', ') : mentor.classes}</p>}

                      {!!mentor.skills?.length && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                        {mentor.skills.slice(0, 3).map((skill) => (
                          <span key={skill} className="rounded-full bg-[#3975BB]/[0.07] px-2.5 py-1 text-[11px] font-semibold text-[#172D50] ring-1 ring-[#3975BB]/10">{skill}</span>
                        ))}
                      </div>
                      )}

                      <div className="mt-auto pt-5">
                      <div className="flex min-h-10 items-center justify-between gap-2 border-t border-slate-100 pt-3">
                        {mentor.fee && <span className="text-sm font-extrabold text-[#172D50]"><span className="mr-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">Fee</span>{mentor.fee}</span>}
                        {mentor.availability && <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">{mentor.availability}</span>}
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setDetailMentor(mentor)}
                          className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#172D50]/20 px-2 py-2.5 text-[11px] font-bold whitespace-nowrap text-[#172D50] transition-colors hover:border-[#3975BB] hover:bg-[#3975BB]/5 hover:text-[#3975BB] cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View Profile
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            openEnquiry({
                              name: `${mentor.name} — ${mentor.role}`,
                              city: mentor.city,
                              fees: mentor.fee,
                            })
                          }
                          className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#172D50] px-2 py-2.5 text-[11px] font-bold whitespace-nowrap text-white hover:bg-[#3975BB] transition-colors cursor-pointer"
                        >
                          <ContactRound className="h-3.5 w-3.5" />
                          Contact
                        </button>
                      </div>
                    </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* In-Demand Tech & Career Skill Tracks */}
      <section className="border-t border-slate-200/80 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#3975BB]">
            Tech Skill Programs
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-[#172D50] sm:text-3xl">
            In-Demand Tech &amp; Career Skill Tracks
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Practical, mentor-led tracks designed for students, graduates, and working
            professionals.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_SKILL_TRACKS.map((track) => (
              <div
                key={track.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F7F9FC] p-5"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3975BB]/10 text-[#3975BB]">
                    <Code2 className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-bold text-[#172D50]">{track.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{track.topics}</p>
                </div>
                <div className="mt-4 border-t border-slate-200/70 pt-3">
                  <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                    {track.level}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter teachers"
        >
          <div className="flex h-full w-full max-w-xs flex-col justify-between bg-white p-5 shadow-2xl overflow-y-auto">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="text-base font-extrabold text-[#172D50]">Filter Teachers</span>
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
              Show {filteredMentors.length} Teachers
            </button>
          </div>
        </div>
      )}

      {/* Teacher Detail Modal */}
      {detailMentor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={detailMentor.name}
        >
          <div className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setDetailMentor(null)}
              aria-label="Close teacher details"
              className="absolute right-4 top-4 rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="mt-3 text-xl font-extrabold text-[#172D50]">{detailMentor.name}</h3>
            <p className="mt-1 text-sm font-semibold text-[#3975BB]">{detailMentor.role}</p>

            <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-[#F7F9FC] p-4 text-xs">
              {detailMentor.city && <div>
                <p className="text-slate-500">City</p>
                <p className="mt-1 font-bold text-[#172D50]">{detailMentor.location || detailMentor.city}</p>
              </div>}
              {detailMentor.experience && <div>
                <p className="text-slate-500">Experience</p>
                <p className="mt-1 font-bold text-[#172D50]">{detailMentor.experience}</p>
              </div>}
              {detailMentor.mode && <div>
                <p className="text-slate-500">Teaching Mode</p>
                <p className="mt-1 font-bold text-[#172D50]">{detailMentor.mode}</p>
              </div>}
              {detailMentor.fee && <div>
                <p className="text-slate-500">Session Fee</p>
                <p className="mt-1 font-bold text-[#3975BB]">{detailMentor.fee}</p>
              </div>}
              {detailMentor.qualification && <div><p className="text-slate-500">Highest Qualification</p><p className="mt-1 font-bold text-[#172D50]">{detailMentor.qualification}</p></div>}
              {detailMentor.classes && <div><p className="text-slate-500">Classes Taught</p><p className="mt-1 font-bold text-[#172D50]">{Array.isArray(detailMentor.classes) ? detailMentor.classes.join(', ') : detailMentor.classes}</p></div>}
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {detailMentor.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-xl bg-[#F7F9FC] px-3 py-1 text-xs font-semibold text-[#172D50] ring-1 ring-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  const target = detailMentor;
                  setDetailMentor(null);
                  openEnquiry({
                    name: `${target.name} — ${target.role}`,
                    city: target.city,
                    fees: target.fee,
                  });
                }}
                className="flex-1 rounded-full bg-[#172D50] py-2.5 text-sm font-bold text-white hover:bg-[#3975BB] transition-colors cursor-pointer"
              >
                Contact
              </button>
              <button
                type="button"
                onClick={() => setDetailMentor(null)}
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
