import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';

const HomePage = lazy(() => import('./pages/HomePage'));
const InstitutesPage = lazy(() => import('./pages/InstitutesPage'));
const CoursesPage = lazy(() => import('./pages/CoursesPage'));
const JobsPage = lazy(() => import('./pages/JobsPage'));
const TeachersTechPage = lazy(() => import('./pages/TeachersTechPage'));

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-xs">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-sky-700 border-t-transparent" />
        <span className="text-sm font-semibold text-slate-700">Loading page...</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/institutes" element={<InstitutesPage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/jobs" element={<JobsPage />} />
            <Route path="/teachers" element={<TeachersTechPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}
