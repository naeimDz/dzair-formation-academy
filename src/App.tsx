import React, { Suspense, lazy } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Contact from '@/components/sections/Contact';
import HomePage from '@/pages/HomePage';

const CourseSchedulePage = lazy(() => import('@/pages/CourseSchedulePage'));
const MachinesCatalogPage = lazy(() => import('@/pages/MachinesCatalogPage'));
const MachineDetailPage = lazy(() => import('@/pages/MachineDetailPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

const PageFallback: React.FC = () => (
  <div className="min-h-screen bg-industrial-dark flex items-center justify-center text-industrial-yellow font-bold">
    جاري التحميل...
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <div
        className="min-h-screen w-full bg-industrial-dark font-sans text-right"
        dir="rtl"
      >
        <Navbar />
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/schedule" element={<CourseSchedulePage />} />
            <Route path="/machines" element={<MachinesCatalogPage />} />
            <Route path="/machines/:id" element={<MachineDetailPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
        <SpeedInsights />
      </div>
    </Router>
  );
};

export default App;
