import { useEffect, useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import logo from '../../assets/img/logo.svg';
import { SITE_INFO } from '../../data/siteData';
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
      className={`sticky top-0 z-40 px-3 sm:px-5 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-50/90 py-1 backdrop-blur-md'
          : 'bg-transparent py-3'
      }`}
    >
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-orange-300/30 bg-[linear-gradient(110deg,#1d4782_0%,#142e60_55%,#101e48_100%)] shadow-[0_12px_36px_rgba(8,24,58,0.2)]">
        <div className="flex items-center justify-between gap-3 px-3 py-2.5 sm:gap-4 sm:px-5 lg:px-7">
          <Link to="/" className="group flex shrink-0 items-center gap-2.5 sm:gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1 ring-1 ring-white/30 transition-transform duration-200 group-hover:scale-105 sm:h-12 sm:w-12">
              <img src={logo} alt="Shiksha Aadhar India" className="h-full w-full" />
            </div>
            <div>
              <div className="whitespace-nowrap text-sm font-extrabold leading-tight tracking-tight text-white sm:text-base lg:text-lg">
                {SITE_INFO.brandName}{' '}
                <span className="text-orange-300">{SITE_INFO.brandSuffix}</span>
              </div>
              <p className="hidden text-[10px] font-medium text-blue-100/70 sm:block">
                {SITE_INFO.tagline}
              </p>
            </div>
          </Link>

          <nav
            className="hidden items-center gap-0.5 xl:flex"
            aria-label="Main navigation"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-full px-2.5 py-2 text-xs font-semibold transition-all duration-150 2xl:px-3 2xl:text-sm ${
                    isActive
                      ? 'bg-white/10 text-orange-200'
                      : 'text-white/90 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 xl:flex">
            <CityDropdown value={selectedCity} onChange={handleCityChange} dark />
            <Button
              size="sm"
              variant="ghost"
              className="whitespace-nowrap rounded-full px-2.5 !text-white hover:bg-white/10 hover:!text-white"
            >
              Login
            </Button>
            <Link to="/institutes">
              <Button
                size="sm"
                variant="secondary"
                className="whitespace-nowrap rounded-full px-3.5"
              >
                List Your Institute
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 p-2 text-white transition-colors hover:bg-white/15 xl:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-white/15 px-3 py-3 xl:hidden sm:px-5">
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
                        ? 'bg-white/10 text-orange-200'
                        : 'text-white/90 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-3 flex flex-col gap-2.5 border-t border-white/15 pt-3">
              <CityDropdown
                value={selectedCity}
                onChange={handleCityChange}
                fullWidth
                dark
              />
              <Button
                variant="ghost"
                size="md"
                className="w-full rounded-full border border-white/25 !text-white hover:bg-white/10 hover:!text-white"
              >
                Login
              </Button>
              <Link to="/institutes" onClick={() => setMobileOpen(false)}>
                <Button className="w-full rounded-full" size="md">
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
