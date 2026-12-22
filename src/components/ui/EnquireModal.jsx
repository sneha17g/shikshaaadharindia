import { useState } from 'react';
import { X, CheckCircle2, PhoneCall, Send } from 'lucide-react';
import { useShortlist } from '../../context/ShortlistContext';
import { Button } from './Button';

export function EnquireModal() {
  const { enquiryTarget, closeEnquiry } = useShortlist();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!enquiryTarget) return null;

  const handleClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setMessage('');
    closeEnquiry();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Quick Enquiry"
    >
      <div className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-emerald/15 text-brand-green">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-4 text-xl font-extrabold text-slate-900">
              Enquiry Sent Successfully!
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Thank you, <span className="font-semibold text-slate-900">{name}</span>. The team for{' '}
              <span className="font-semibold text-brand-blue">{enquiryTarget.name}</span> will contact
              you on <span className="font-semibold">{phone}</span> shortly.
            </p>
            <Button onClick={handleClose} className="mt-6 w-full rounded-full">
              Continue Exploring
            </Button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-green">
              <PhoneCall className="h-3.5 w-3.5" />
              Direct Enquiry
            </div>
            <h3 className="mt-1.5 text-xl font-extrabold text-slate-900">
              {enquiryTarget.name}
            </h3>
            {(enquiryTarget.city || enquiryTarget.fees) && (
              <p className="mt-1 text-xs font-medium text-slate-500">
                {[enquiryTarget.city, enquiryTarget.fees].filter(Boolean).join(' • ')}
              </p>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Student / Parent Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-blue focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Mobile / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-blue focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Course / Query (Optional)
                </label>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about batch timings, fee structure, or demo class..."
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-brand-blue focus:bg-white focus:outline-none"
                />
              </div>

              <Button type="submit" className="w-full rounded-full" size="md">
                <Send className="h-4 w-4" />
                Request Callback
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
