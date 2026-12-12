import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Shell } from '@/components/layout/Shell';
import Home from '@/pages/Home';

const Planner = lazy(() => import('@/pages/Planner'));
const LifespanMap = lazy(() => import('@/pages/LifespanMap'));
const Learn = lazy(() => import('@/pages/Learn'));
const LearnTopic = lazy(() => import('@/pages/LearnTopic'));
const Vaccines = lazy(() => import('@/pages/Vaccines'));
const Pregnancy = lazy(() => import('@/pages/Pregnancy'));
const WellChild = lazy(() => import('@/pages/WellChild'));
const Cases = lazy(() => import('@/pages/Cases'));
const CasePage = lazy(() => import('@/pages/CasePage'));
const Practice = lazy(() => import('@/pages/Practice'));
const Flashcards = lazy(() => import('@/pages/Flashcards'));
const Sources = lazy(() => import('@/pages/Sources'));
const NotFound = lazy(() => import('@/pages/NotFound'));

export default function App() {
  return (
    <BrowserRouter>
      <Shell>
        <Suspense fallback={<div className="py-20 text-center text-muted-foreground">Loading…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/planner" element={<Planner />} />
            <Route path="/map" element={<LifespanMap />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/learn/:id" element={<LearnTopic />} />
            <Route path="/vaccines" element={<Vaccines />} />
            <Route path="/pregnancy" element={<Pregnancy />} />
            <Route path="/well-child" element={<WellChild />} />
            <Route path="/cases" element={<Cases />} />
            <Route path="/cases/:id" element={<CasePage />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/flashcards" element={<Flashcards />} />
            <Route path="/sources" element={<Sources />} />
            {/* links from the first version of the app */}
            <Route path="/screening" element={<Navigate to="/map" replace />} />
            <Route path="/screening/*" element={<Navigate to="/map" replace />} />
            <Route path="/counseling" element={<Navigate to="/learn/behavior" replace />} />
            <Route path="/counseling/*" element={<Navigate to="/learn/behavior" replace />} />
            <Route path="/prenatal" element={<Navigate to="/pregnancy" replace />} />
            <Route path="/pediatric" element={<Navigate to="/well-child" replace />} />
            <Route path="/immunizations" element={<Navigate to="/vaccines" replace />} />
            <Route path="/assessment" element={<Navigate to="/practice" replace />} />
            <Route path="/glossary" element={<Navigate to="/learn" replace />} />
            <Route path="/settings" element={<Navigate to="/sources" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Shell>
    </BrowserRouter>
  );
}
