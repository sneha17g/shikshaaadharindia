import { useState } from 'react';
import { X, LogIn, UserPlus, CheckCircle2 } from 'lucide-react';
import { useShortlist } from '../../context/ShortlistContext';
import { Button } from './Button';

const ACCOUNT_TYPES = ['Student / Parent', 'Teacher', 'Institute'];

export function AuthModal() {
  const { authMode, setAuthMode, closeAuth } = useShortlist();
  const [accountType, setAccountType] = useState('Student / Parent');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!authMode) return null;

  const isSignUp = authMode === 'signup';

  const handleClose = () => {
    setSubmitted(false);
    setName('');
    setContact('');
    setPassword('');
    closeAuth();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!contact.trim() || !password.trim()) return;
    if (isSignUp && !name.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={isSignUp ? 'Sign Up' : 'Login'}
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
              {isSignUp ? 'Account Created!' : 'Welcome Back!'}
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              {isSignUp
                ? `Your ${accountType} account for ${name} is ready on Shiksha Aadhar India.`
                : `Signed in as ${contact}.`}
            </p>
            <Button onClick={handleClose} className="mt-6 w-full rounded-full">
              Continue
            </Button>
          </div>
        ) : (
          <>
            {/* Mode Tabs */}
            <div className="mt-2 grid grid-cols-2 gap-1 rounded-full border border-slate-200 bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-bold transition-all cursor-pointer ${
                  !isSignUp
                    ? 'bg-white text-brand-blue shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LogIn className="h-3.5 w-3.5" />
                Login
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('signup')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-bold transition-all cursor-pointer ${
                  isSignUp
                    ? 'bg-white text-brand-blue shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <UserPlus className="h-3.5 w-3.5" />
                Sign Up
              </button>
            </div>

            <h3 className="mt-5 text-xl font-extrabold text-slate-900">
              {isSignUp ? 'Create Your Account' : 'Sign In to Shiksha Aadhar'}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              {isSignUp
                ? 'Save shortlisted institutes, track enquiries, and apply for teaching jobs.'
                : 'Access your shortlisted institutes, courses, and saved applications.'}
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              {isSignUp && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Account Type
                    </label>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {ACCOUNT_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setAccountType(type)}
                          className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                            accountType === type
                              ? 'border-brand-blue bg-brand-ice text-brand-blue'
                              : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Full Name *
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
                </>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Email or Mobile Number *
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="you@example.com or +91 98765 43210"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-blue focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Password *
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-blue focus:bg-white focus:outline-none"
                />
              </div>

              <Button type="submit" className="w-full rounded-full" size="md">
                {isSignUp ? 'Create Account' : 'Login'}
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
