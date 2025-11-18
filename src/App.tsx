import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { useAppStore } from './store/useAppStore';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import ScreeningPage from './pages/ScreeningPage';
import VaccinesPage from './pages/VaccinesPage';
import CounselingPage from './pages/CounselingPage';
import PrenatalPage from './pages/PrenatalPage';
import CasesPage from './pages/CasesPage';
import AssessmentPage from './pages/AssessmentPage';
import GlossaryPage from './pages/GlossaryPage';
import SettingsPage from './pages/SettingsPage';

function App() {
  const { theme, settings } = useAppStore();

  useEffect(() => {
    // Apply theme
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');

    if (settings.theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
      root.classList.add(systemTheme);
    } else {
      root.classList.add(settings.theme);
    }
  }, [theme, settings.theme]);

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/screening" element={<ScreeningPage />} />
          <Route path="/vaccines" element={<VaccinesPage />} />
          <Route path="/counseling" element={<CounselingPage />} />
          <Route path="/prenatal" element={<PrenatalPage />} />
          <Route path="/cases" element={<CasesPage />} />
          <Route path="/assessment" element={<AssessmentPage />} />
          <Route path="/glossary" element={<GlossaryPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
