import { useEffect, useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight, LogIn, Search } from 'lucide-react';
import logo from '../../assets/img/logo.svg';
import { SITE_INFO } from '../../data/siteData';
import { useShortlist } from '../../context/ShortlistContext';
import { Button } from '../ui/Button';
import { CityDropdown } from '../ui/CityDropdown';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Institutes', to: '/institutes' },
  { label: 'Courses', to: '/courses' },
  { label: 'Teachers', to: '/teachers' },
  { label: 'Jobs', to: '/jobs' },
  { label: 'Admission', to: '/admission' },
  { label: 'Articles', to: '/articles' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const { openAuth } = useShortlist();

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  const handleCityChange = (city) => {
    setSelectedCity(city);
    setMobileOpen(false);
    navigate(
      city === 'All Cities'
        ? '/institutes'
        : `/institutes?city=${encodeURIComponent(city)}`
    );
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 px-3 backdrop-blur-md transition-all duration-300 ${
        isScrolled ? 'py-1' : 'py-2'
      }`}
    >
      <div className="mx-auto w-full max-w-[1900px] px-2">
        <div className="flex items-center justify-between gap-3 px-1 py-2">
          <Link to="/" className="group flex shrink-0 items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center transition-transform duration-200 group-hover:scale-105 min-[1800px]:h-14 min-[1800px]:w-14">
              <img src={logo} alt="Shiksha Aadhar India" className="h-full w-full" />
            </div>
            <div>
              <div className="whitespace-nowrap text-base font-extrabold leading-tight tracking-tight text-brand-blue min-[1800px]:text-[28px]">
                {SITE_INFO.brandName}{' '}
                <span className="text-brand-green">{SITE_INFO.brandSuffix}</span>
              </div>
              <p className="hidden text-[9px] font-medium text-slate-500 sm:block min-[1800px]:text-xs">
                {SITE_INFO.tagline}
              </p>
            </div>
          </Link>

          <nav
            className="hidden items-center gap-2 min-[1100px]:flex min-[1500px]:gap-4 min-[1800px]:gap-7"
            aria-label="Main navigation"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `whitespace-nowrap py-2 text-xs transition-colors duration-150 min-[1500px]:text-sm min-[1800px]:text-[17px] ${
                    isActive
                      ? 'font-bold text-brand-blue'
                      : 'font-medium text-slate-800 hover:text-brand-blue'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-1 min-[1100px]:flex min-[1500px]:gap-2 min-[1800px]:gap-4">
            <CityDropdown
              value={selectedCity}
              onChange={handleCityChange}
              buttonClassName="min-[1800px]:px-4 min-[1800px]:py-2.5 min-[1800px]:text-sm"
            />
            <button
              type="button"
              onClick={() => navigate('/institutes')}
              aria-label="Search institutes"
              className="inline-flex h-9 w-9 items-center justify-center text-slate-500 transition-colors hover:text-brand-blue min-[1800px]:h-11 min-[1800px]:w-11"
            >
              <Search className="h-5 w-5 min-[1800px]:h-6 min-[1800px]:w-6" />
            </button>
            <Button
              onClick={() => openAuth('login')}
              size="sm"
              variant="outline"
              className="!h-10 whitespace-nowrap rounded-xl border-slate-300 bg-white px-3 text-xs text-slate-700 shadow-sm hover:border-brand-blue/40 hover:bg-brand-ice min-[1800px]:!h-12 min-[1800px]:px-5 min-[1800px]:text-base"
            >
              <LogIn className="h-4 w-4 text-brand-blue" />
              Login / Sign up
            </Button>
            <Link to="/institutes">
              <Button
                size="sm"
                variant="green"
                className="!h-10 whitespace-nowrap rounded-xl px-3.5 text-xs shadow-md shadow-brand-green/20 transition-transform hover:-translate-y-0.5 min-[1800px]:!h-12 min-[1800px]:px-5 min-[1800px]:text-base"
              >
                List Your Institute
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white p-2 text-slate-700 transition-colors hover:bg-slate-50 min-[1100px]:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="mt-3 border-t border-slate-200 px-1 py-3 min-[1100px]:hidden">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-brand-ice text-brand-blue'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-brand-blue'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-3 flex flex-col gap-2.5 border-t border-slate-200 pt-3">
              <CityDropdown
                value={selectedCity}
                onChange={handleCityChange}
                fullWidth
              />
              <Button
                onClick={() => {
                  setMobileOpen(false);
                  openAuth('login');
                }}
                variant="outline"
                size="md"
                className="h-11 w-full rounded-xl border-slate-300 bg-white text-slate-700 shadow-sm hover:bg-brand-ice"
              >
                <LogIn className="h-4 w-4 text-brand-blue" />
                Login / Sign up
              </Button>
              <Link to="/institutes" onClick={() => setMobileOpen(false)}>
                <Button className="h-11 w-full rounded-xl shadow-md shadow-brand-green/20" variant="green" size="md">
                  List Your Institute
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
