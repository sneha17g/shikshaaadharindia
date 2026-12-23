import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, ArrowRight } from 'lucide-react';
import logo from '../../assets/img/logo.svg';
import { SITE_INFO, CATEGORIES } from '../../data/siteData';
import { Button } from '../ui/Button';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-ice p-1.5 shadow-sm ring-1 ring-slate-200">
                <img src={logo} alt="Shiksha Aadhar India" className="h-full w-full" />
              </div>
              <div>
                <div className="text-lg font-extrabold tracking-tight text-brand-blue">
                  {SITE_INFO.brandName} {SITE_INFO.brandSuffix}
                </div>
                <p className="text-xs font-semibold text-slate-500">{SITE_INFO.tagline}</p>
              </div>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              {SITE_INFO.heroSubtitle}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a href={`tel:${SITE_INFO.phone}`}>
                <Button size="sm" variant="secondary" className="rounded-full">
                  <Phone className="h-3.5 w-3.5" />
                  Call Now
                </Button>
              </a>
              <a href={`mailto:${SITE_INFO.email}`}>
                <Button size="sm" variant="green" className="rounded-full">
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </Button>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-blue">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'Institutes', to: '/institutes' },
                { label: 'Courses', to: '/courses' },
                { label: 'Jobs', to: '/jobs' },
                { label: 'Teachers & Tech Skills', to: '/teachers' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-1.5 font-medium text-slate-600 transition-colors hover:text-brand-blue"
                  >
                    <ArrowRight className="h-3 w-3 -translate-x-1 text-brand-green opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-blue">
              Education Categories
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/institutes?category=${encodeURIComponent(cat.name)}`}
                    className="font-medium text-slate-600 transition-colors hover:text-brand-blue"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Card */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                Find Your Next Step
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Explore education options by category and city to build your shortlist.
              </p>
              <div className="mt-4 space-y-3 border-t border-slate-200 pt-4 text-xs text-slate-700">
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="flex items-start gap-2.5 transition-colors hover:text-brand-blue"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-ice text-brand-blue">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <span className="pt-1 font-medium break-all">{SITE_INFO.email}</span>
                </a>
                <div className="flex items-start gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-emerald/15 text-brand-green">
                    <MapPin className="h-3.5 w-3.5" />
                  </span>
                  <span className="pt-0.5 leading-relaxed">{SITE_INFO.address}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 bg-slate-50 text-xs text-slate-600">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © 2026 {SITE_INFO.brandName} {SITE_INFO.brandSuffix}. All rights reserved.
          </p>
          <p>
            Designed &amp; Developed by{' '}
            <span className="font-semibold text-brand-blue">{SITE_INFO.credit}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
