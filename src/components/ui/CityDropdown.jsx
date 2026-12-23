import { useEffect, useMemo, useRef, useState } from 'react';
import { MapPin, Search, ChevronDown, Check, X } from 'lucide-react';
import { POPULAR_CITIES } from '../../data/siteData';

export function CityDropdown({
  value = 'All Cities',
  onChange,
  fullWidth = false,
  dark = false,
  buttonClassName = '',
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  const filteredCities = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return POPULAR_CITIES;
    return POPULAR_CITIES.filter((city) => city.toLowerCase().includes(q));
  }, [search]);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 0);
    } else {
      setSearch('');
    }
  }, [open]);

  const handleSelect = (city) => {
    onChange?.(city);
    setOpen(false);
  };

  const displayLabel = value === 'All Cities' ? 'Select city' : value;

  return (
    <div ref={containerRef} className={`relative ${fullWidth ? 'w-full' : ''}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex items-center justify-between gap-2 border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
          dark
            ? 'border-white/25 bg-white/5 text-white hover:border-white/50 hover:bg-white/10'
            : 'border-slate-200 bg-brand-ice/60 text-slate-700 hover:border-brand-blue/40 hover:bg-brand-ice'
        } ${
          fullWidth ? 'w-full rounded-xl py-2.5 text-sm' : 'rounded-full'
        } ${
          open
            ? dark
              ? 'border-white/60 ring-2 ring-white/15'
              : 'border-brand-blue ring-2 ring-brand-blue/15'
            : ''
        } ${buttonClassName}`}
      >
        <span className="flex items-center gap-1.5 truncate">
          <MapPin
            className={`h-3.5 w-3.5 shrink-0 ${dark ? 'text-orange-300' : 'text-brand-green'}`}
          />
          <span className="truncate">{displayLabel}</span>
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
            dark ? 'text-white/70' : 'text-slate-500'
          } ${
            open ? `rotate-180 ${dark ? 'text-white' : 'text-brand-blue'}` : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Select city"
          className={`absolute z-50 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-brand-blue/10 ${
            fullWidth ? 'left-0 right-0' : 'right-0 w-72'
          }`}
        >
          {/* Search Input */}
          <div className="border-b border-slate-100 p-2.5">
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 focus-within:border-brand-blue focus-within:bg-white">
              <Search className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search city..."
                className="w-full bg-transparent text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear city search"
                  className="text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* City Options */}
          <div className="p-2">
            {!search.trim() && (
              <button
                type="button"
                role="option"
                aria-selected={value === 'All Cities'}
                onClick={() => handleSelect('All Cities')}
                className={`mb-1 flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  value === 'All Cities'
                    ? 'bg-brand-ice text-brand-blue'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>All Cities</span>
                {value === 'All Cities' && <Check className="h-3.5 w-3.5 text-brand-blue" />}
              </button>
            )}

            {filteredCities.length === 0 ? (
              <p className="px-3 py-4 text-center text-xs text-slate-500">
                No city found for "{search}"
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-1">
                {filteredCities.map((city) => {
                  const active = value === city;
                  return (
                    <button
                      key={city}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => handleSelect(city)}
                      className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-brand-ice text-brand-blue'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="flex items-center gap-1.5 truncate">
                        <MapPin
                          className={`h-3.5 w-3.5 shrink-0 ${
                            active ? 'text-brand-green' : 'text-slate-400'
                          }`}
                        />
                        <span className="truncate">{city}</span>
                      </span>
                      {active && <Check className="h-3.5 w-3.5 shrink-0 text-brand-blue" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
