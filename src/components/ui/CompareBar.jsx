import { X, GitCompare, Star, ShieldCheck, Trash2 } from 'lucide-react';
import { useShortlist } from '../../context/ShortlistContext';
import { Button } from './Button';
import { Badge } from './Badge';

export function CompareBar() {
  const {
    shortlist,
    toggleShortlist,
    clearShortlist,
    compareOpen,
    setCompareOpen,
    openEnquiry,
  } = useShortlist();

  if (shortlist.length === 0) return null;

  return (
    <>
      {/* Floating Shortlist Bar */}
      <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-4xl -translate-x-1/2 rounded-2xl border border-brand-blue/20 bg-white/95 p-3 shadow-2xl shadow-brand-blue/15 backdrop-blur-md">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-brand-ice px-2.5 py-1 text-xs font-bold text-brand-blue">
              <GitCompare className="h-3.5 w-3.5" />
              Compare ({shortlist.length}/3)
            </span>
            {shortlist.map((inst) => (
              <span
                key={inst.id}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700"
              >
                <span className="max-w-[140px] truncate">{inst.name}</span>
                <button
                  type="button"
                  onClick={() => toggleShortlist(inst)}
                  aria-label={`Remove ${inst.name}`}
                  className="text-slate-400 hover:text-rose-600 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={clearShortlist}
              className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear
            </button>
            <Button
              size="sm"
              variant="primary"
              className="rounded-full"
              onClick={() => setCompareOpen(true)}
            >
              Compare Now
            </Button>
          </div>
        </div>
      </div>

      {/* Side-by-Side Compare Modal */}
      {compareOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Compare Shortlisted Institutes"
        >
          <div className="relative max-h-[90vh] w-full max-w-4xl overflow-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                  Side-by-Side Comparison
                </p>
                <h3 className="text-xl font-extrabold text-slate-900">
                  Compare Your Shortlisted Institutes
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                aria-label="Close comparison"
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {shortlist.map((inst) => (
                <div
                  key={inst.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <Badge tone="sky">{inst.category}</Badge>
                      {inst.verified && (
                        <Badge tone="emerald">
                          <ShieldCheck className="h-3 w-3" /> Verified
                        </Badge>
                      )}
                    </div>
                    <h4 className="text-base font-bold text-slate-900">{inst.name}</h4>
                    <div className="space-y-1.5 text-xs text-slate-600">
                      <p>
                        <span className="font-semibold text-slate-800">City:</span> {inst.city}
                      </p>
                      <p>
                        <span className="font-semibold text-slate-800">Mode:</span> {inst.mode}
                      </p>
                      <p>
                        <span className="font-semibold text-slate-800">Fees:</span>{' '}
                        <span className="font-bold text-brand-green">{inst.fees}</span>
                      </p>
                      <p className="flex items-center gap-1">
                        <span className="font-semibold text-slate-800">Rating:</span>
                        <Star className="h-3.5 w-3.5 fill-brand-gold text-brand-gold" />
                        <span className="font-bold text-slate-900">{inst.rating}</span>
                        <span>({inst.reviews} reviews)</span>
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {inst.highlights.map((h) => (
                        <Badge key={h} tone="slate">
                          {h}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex gap-2 border-t border-slate-200/80 pt-3">
                    <Button
                      size="sm"
                      className="flex-1 rounded-full"
                      onClick={() => {
                        setCompareOpen(false);
                        openEnquiry(inst);
                      }}
                    >
                      Enquire Now
                    </Button>
                    <button
                      type="button"
                      onClick={() => toggleShortlist(inst)}
                      className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-white cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
