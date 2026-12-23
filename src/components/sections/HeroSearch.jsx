import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layers, MapPin, Search } from 'lucide-react';
import { CATEGORIES, POPULAR_CITIES, SITE_INFO } from '../../data/siteData';
import { Button } from '../ui/Button';
import { CampusHeroBackground } from '../ui/CampusHeroBackground';

const POPULAR_SEARCHES = [
  'Schools',
  'Coaching Centres',
  'Computer & IT',
  'Home Tuition',
];

export function HeroSearch({
  titlePrefix = 'Your Complete Education &',
  titleAccent = 'Career Discovery Platform',
}) {
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('');
  const [category, setCategory] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (city) params.set('city', city);
    if (category) params.set('category', category);
    navigate(`/institutes${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const searchPopular = (search) => {
    setQuery(search);
    navigate(`/institutes?q=${encodeURIComponent(search)}`);
  };

  return (
    <section className="relative isolate flex min-h-[520px] items-center overflow-hidden border-b border-slate-200 bg-slate-50 text-slate-900">
      <CampusHeroBackground />

      <div className="relative w-full px-5 py-12 sm:px-7 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-brand-blue shadow-sm">
          <span className="h-2 w-2 animate-pulse rounded-full bg-brand-emerald" />
          <span>{SITE_INFO.tagline}</span>
          <span className="rounded-full bg-brand-gold px-2 py-0.5 text-[10px] font-bold text-[#26344a]">
            India
          </span>
        </div>

        <h1 className="mt-5 max-w-5xl text-3xl font-extrabold leading-tight tracking-tight text-brand-blue sm:text-3xl lg:text-4xl">
          {titlePrefix}{' '}
          <span className="text-brand-green">{titleAccent}</span>
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700 sm:text-lg">
          Find institutes, explore courses, connect with teachers and discover teaching
          opportunities — all in one place.
        </p>

        <form
          onSubmit={handleSearch}
          className="mt-8 flex w-full max-w-4xl flex-col gap-1.5 rounded-2xl bg-white/95 p-2 shadow-lg shadow-slate-900/10 sm:flex-row sm:items-center"
        >
          <label className="flex min-w-0 flex-1 items-center gap-3 px-3 py-2">
            <Search className="h-5 w-5 shrink-0 text-slate-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search schools, colleges, coaching, courses or city..."
              aria-label="Search schools, colleges, coaching, courses or city"
              className="w-full min-w-0 bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none sm:text-base"
            />
          </label>

          <label className="flex items-center gap-3 border-t border-slate-200 px-3 py-2 sm:w-60 sm:border-l sm:border-t-0">
            <MapPin className="h-5 w-5 shrink-0 text-slate-500" />
            <select
              aria-label="Select city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full min-w-0 bg-transparent text-sm text-slate-700 focus:outline-none sm:text-base"
            >
              <option value="">Select City</option>
              {POPULAR_CITIES.map((popularCity) => (
                <option key={popularCity} value={popularCity}>
                  {popularCity}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-3 border-t border-slate-200 px-3 py-2 sm:w-64 sm:border-l sm:border-t-0">
            <Layers className="h-5 w-5 shrink-0 text-slate-500" />
            <select
              aria-label="Select category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full min-w-0 bg-transparent text-sm text-slate-700 focus:outline-none sm:text-base"
            >
              <option value="">Select Category</option>
              {CATEGORIES.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>

          <Button
            type="submit"
            variant="green"
            size="md"
            className="h-12 shrink-0 rounded-xl px-7 sm:h-14"
          >
            <Search className="h-4 w-4" />
            Search
          </Button>
        </form>

        <div className="mt-5 flex w-full max-w-5xl flex-wrap items-center gap-2 text-xs text-slate-600">
          <span className="shrink-0 font-semibold text-brand-blue">Popular:</span>
          {POPULAR_SEARCHES.map((search) => (
            <button
              key={search}
              type="button"
              onClick={() => searchPopular(search)}
              title={search}
              className="rounded-full border border-slate-200 bg-white/90 px-3.5 py-1.5 font-semibold text-slate-700 transition-colors hover:border-brand-blue/30 hover:bg-white"
            >
              {search}
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
