import { createContext, useContext, useEffect, useState } from 'react';

const ShortlistContext = createContext(null);
const STORAGE_KEY = 'shiksha_aadhar_shortlist_v1';

export function ShortlistProvider({ children }) {
  const [shortlist, setShortlist] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [compareOpen, setCompareOpen] = useState(false);
  const [enquiryTarget, setEnquiryTarget] = useState(null);
  const [authMode, setAuthMode] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(shortlist));
    } catch {
      // ignore storage errors
    }
  }, [shortlist]);

  const toggleShortlist = (institute) => {
    setShortlist((prev) => {
      const exists = prev.some((item) => item.id === institute.id);
      if (exists) {
        return prev.filter((item) => item.id !== institute.id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), institute];
      }
      return [...prev, institute];
    });
  };

  const isShortlisted = (id) => shortlist.some((item) => item.id === id);
  const clearShortlist = () => {
    setShortlist([]);
    setCompareOpen(false);
  };

  const openEnquiry = (target) => setEnquiryTarget(target);
  const closeEnquiry = () => setEnquiryTarget(null);
  const openAuth = (mode = 'login') => setAuthMode(mode);
  const closeAuth = () => setAuthMode(null);

  return (
    <ShortlistContext.Provider
      value={{
        shortlist,
        toggleShortlist,
        isShortlisted,
        clearShortlist,
        compareOpen,
        setCompareOpen,
        enquiryTarget,
        openEnquiry,
        closeEnquiry,
        authMode,
        setAuthMode,
        openAuth,
        closeAuth,
      }}
    >
      {children}
    </ShortlistContext.Provider>
  );
}

export function useShortlist() {
  const ctx = useContext(ShortlistContext);
  if (!ctx) {
    throw new Error('useShortlist must be used inside ShortlistProvider');
  }
  return ctx;
}
