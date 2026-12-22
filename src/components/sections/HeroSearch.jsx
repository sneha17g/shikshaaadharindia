import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  ShieldCheck,
  Star,
  MapPin,
  PhoneCall,
  Sparkles,
  GraduationCap,
  CheckCircle2,
} from 'lucide-react';
import heroIllustration from '../../assets/img/hero-illustration.svg';
import { CATEGORIES, SITE_INFO } from '../../data/siteData';
import { Button } from '../ui/Button';

export function HeroSearch() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (category) params.set('category', category);
    navigate(`/institutes${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <section className="relative -mt-[86px] overflow-hidden border-b border-brand-blue-dark bg-gradient-to-br from-[#032d62] via-brand-blue to-[#0a5b9e] pt-[calc(3.5rem_+_86px)] pb-14 text-white sm:-mt-[94px] sm:pt-[calc(4.5rem_+_94px)] sm:pb-18 lg:pt-[calc(5.5rem_+_94px)] lg:pb-22">
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.15) 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Ambient logo-palette glow accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-96 w-96 rounded-full bg-sky-300/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-brand-emerald/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-gold/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Marketplace Copy & Search */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-brand-emerald animate-pulse" />
            <span>{SITE_INFO.tagline}</span>
              <span className="rounded-full bg-brand-gold px-2 py-0.5 text-[10px] font-bold text-[#26344a]">
              India
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[3.15rem] lg:leading-[1.1]">
            Your Complete Education &amp;{' '}
            <span className="text-brand-gold">Career Discovery Platform</span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
            Find institutes, explore courses, connect with teachers and discover teaching
            opportunities — all in one place.
          </p>

          {/* Elevated Marketplace Search Bar */}
          <form
            onSubmit={handleSearch}
            className="mt-8 rounded-2xl border border-white/70 bg-white p-2 shadow-2xl shadow-slate-950/25 ring-4 ring-white/10 sm:flex sm:items-center sm:gap-2"
          >
            <div className="flex flex-1 items-center gap-2.5 px-3 py-2">
              <Search className="h-4.5 w-4.5 shrink-0 text-brand-blue" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search schools, colleges, coaching, courses or city..."
                className="w-full text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            <div className="border-t border-slate-100 pt-2 sm:border-l sm:border-t-0 sm:pl-2 sm:pt-0">
              <select
                aria-label="Select Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl bg-brand-ice/70 px-3 py-2.5 text-sm font-semibold text-slate-700 focus:outline-none sm:w-44 cursor-pointer"
              >
                <option value="">All Categories</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <Button
              type="submit"
              variant="green"
              size="md"
              className="mt-2 w-full rounded-xl px-6 sm:mt-0 sm:w-auto"
            >
              Search
            </Button>
          </form>

          {/* Popular Quick Chips */}
          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-blue-100">
            <span className="font-semibold text-white">Popular:</span>
            {['Schools', 'Coaching Centres', 'Computer & IT', 'Home Tuition'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => navigate(`/institutes?category=${encodeURIComponent(tag)}`)}
                className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-semibold text-white backdrop-blur hover:border-white/50 hover:bg-white/20 transition-all cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Marketplace Trust Strip */}
          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/20 pt-6 sm:max-w-lg">
            <div>
              <p className="flex items-center gap-1.5 text-base font-extrabold text-white sm:text-lg">
                <ShieldCheck className="h-4 w-4 text-brand-green" />
                4,500+
              </p>
              <p className="text-xs font-medium text-blue-100">Verified Listings</p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-base font-extrabold text-white sm:text-lg">
                <MapPin className="h-4 w-4 text-brand-blue" />
                10+ Cities
              </p>
              <p className="text-xs font-medium text-blue-100">Across India</p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-base font-extrabold text-white sm:text-lg">
                <PhoneCall className="h-4 w-4 text-[#b57409]" />
                Direct
              </p>
              <p className="text-xs font-medium text-blue-100">Institute Connect</p>
            </div>
          </div>
        </div>

        {/* Right Premium Marketplace Showcase */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-3xl border border-white bg-white/90 p-3.5 shadow-2xl shadow-brand-blue/12 backdrop-blur-md">
              <div className="overflow-hidden rounded-2xl bg-brand-ice/50">
                <img
                  src={heroIllustration}
                  alt="Explore schools, colleges, and coaching centers on Shiksha Aadhar India"
                  className="w-full object-cover"
                />
              </div>

              {/* Curated Marketplace Summary Strip */}
              <div className="mt-3 grid grid-cols-3 gap-2 rounded-2xl bg-slate-50 p-3 text-center">
                <div className="rounded-xl bg-white p-2 shadow-2xs">
                  <p className="text-xs font-extrabold text-brand-blue">1,240+</p>
                  <p className="text-[11px] font-medium text-slate-500">Schools</p>
                </div>
                <div className="rounded-xl bg-white p-2 shadow-2xs">
                  <p className="text-xs font-extrabold text-brand-green">950+</p>
                  <p className="text-[11px] font-medium text-slate-500">Coaching</p>
                </div>
                <div className="rounded-xl bg-white p-2 shadow-2xs">
                  <p className="text-xs font-extrabold text-[#b57409]">520+</p>
                  <p className="text-[11px] font-medium text-slate-500">IT &amp; Skills</p>
                </div>
              </div>
            </div>

            {/* Floating Top-Left Rating Card */}
            <div className="hidden sm:flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-white px-3.5 py-2.5 shadow-xl shadow-slate-900/8 absolute -top-5 -left-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gold/20 text-[#9c7208]">
                <Star className="h-4.5 w-4.5 fill-brand-gold text-brand-gold" />
              </span>
              <div>
                <p className="flex items-center gap-1 text-xs font-extrabold text-slate-900">
                  4.8+ Rated
                  <Sparkles className="h-3 w-3 text-brand-gold" />
                </p>
                <p className="text-[11px] text-slate-500">Student Reviewed</p>
              </div>
            </div>

            {/* Floating Bottom-Right Verified Card */}
            <div className="hidden sm:flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-white px-3.5 py-2.5 shadow-xl shadow-slate-900/8 absolute -bottom-5 -right-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-emerald/15 text-brand-green">
                <GraduationCap className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="flex items-center gap-1 text-xs font-extrabold text-slate-900">
                  100% Verified
                  <CheckCircle2 className="h-3 w-3 text-brand-green" />
                </p>
                <p className="text-[11px] text-slate-500">Admissions &amp; Mentors</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
