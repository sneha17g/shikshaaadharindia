import { useState } from 'react';
import { BookOpen, Clock, ArrowRight, X, CheckCircle2 } from 'lucide-react';
import { BLOG_POSTS } from '../../data/siteData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { SectionHeader } from '../ui/SectionHeader';

export function BlogSection() {
  const [activePost, setActivePost] = useState(null);
  const [leadPost, ...sidePosts] = BLOG_POSTS;

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Latest from Our Blog"
        title="Admission Guides & Student Tips"
        subtitle="Practical checklists and career insights to help students and parents make confident decisions."
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* Featured Editorial Story */}
        {leadPost && (
          <div className="flex flex-col justify-between rounded-3xl bg-brand-ice/75 p-7 ring-1 ring-brand-blue/15 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <Badge tone="sky">{leadPost.category}</Badge>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600">
                  <Clock className="h-3.5 w-3.5 text-brand-teal" />
                  {leadPost.readTime}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-extrabold leading-snug text-slate-900 sm:text-2xl">
                {leadPost.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{leadPost.excerpt}</p>
              <ul className="mt-4 space-y-2 text-xs text-slate-700">
                {leadPost.takeaways.slice(0, 2).map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-green" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-brand-blue/10 pt-4">
              <span className="text-xs font-semibold text-slate-500">{leadPost.date}</span>
              <Button
                size="sm"
                variant="primary"
                className="rounded-full"
                onClick={() => setActivePost(leadPost)}
              >
                Read Full Guide
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        )}

        {/* Side Stacked Editorial List */}
        <div className="flex flex-col justify-between divide-y divide-slate-200/80 rounded-3xl border border-slate-200/90 bg-white px-6 shadow-sm lg:col-span-6">
          {sidePosts.map((post) => (
            <div key={post.id} className="flex flex-col justify-between py-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="emerald">{post.category}</Badge>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                    <Clock className="h-3.5 w-3.5 text-brand-teal" />
                    {post.readTime}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold leading-snug text-slate-900">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">{post.date}</span>
                <button
                  type="button"
                  onClick={() => setActivePost(post)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-brand-blue hover:text-brand-green transition-colors cursor-pointer"
                >
                  Read Guide
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={activePost.title}
        >
          <div className="relative w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setActivePost(null)}
              aria-label="Close guide"
              className="absolute right-4 top-4 rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2">
              <Badge tone="sky">{activePost.category}</Badge>
              <span className="text-xs font-medium text-slate-500">{activePost.readTime}</span>
            </div>

            <h3 className="mt-3 flex items-start gap-2 text-xl font-extrabold text-slate-900">
              <BookOpen className="mt-1 h-5 w-5 shrink-0 text-brand-blue" />
              <span>{activePost.title}</span>
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">{activePost.excerpt}</p>

            <div className="mt-5 rounded-2xl bg-brand-ice/60 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                Key Takeaways
              </p>
              <ul className="mt-3 space-y-2.5">
                {activePost.takeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button onClick={() => setActivePost(null)} className="mt-5 w-full rounded-full">
              Got It
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
