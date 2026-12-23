import { Header } from './Header';
import { Footer } from './Footer';
import { ShortlistProvider } from '../../context/ShortlistContext';
import { CompareBar } from '../ui/CompareBar';
import { EnquireModal } from '../ui/EnquireModal';
import { AuthModal } from '../ui/AuthModal';

export function Layout({ children }) {
  return (
    <ShortlistProvider>
      <div className="flex min-h-screen flex-col section-soft-gradient text-slate-900">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CompareBar />
        <EnquireModal />
        <AuthModal />
      </div>
    </ShortlistProvider>
  );
}
