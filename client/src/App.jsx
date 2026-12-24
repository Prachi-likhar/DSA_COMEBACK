import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { SeasonProvider } from './context/SeasonContext.jsx';
import Layout from './components/Layout.jsx';
import WelcomePage from './pages/WelcomePage.jsx';
import PlacementPage from './pages/PlacementPage.jsx';
import HomePage from './pages/HomePage.jsx';
import CheckinPage from './pages/CheckinPage.jsx';
import SessionPage from './pages/SessionPage.jsx';
import MapPage from './pages/MapPage.jsx';
import TopicPage from './pages/TopicPage.jsx';
import PracticePage from './pages/PracticePage.jsx';
import CardsPage from './pages/CardsPage.jsx';
import CardDetailPage from './pages/CardDetailPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import AdminGoogleFocusPage from './pages/AdminGoogleFocusPage.jsx';
import SeedFlashcardsPage from './pages/SeedFlashcardsPage.jsx';
import CompaniesPage from './pages/CompaniesPage.jsx';
import CheatSheetPage from './pages/CheatSheetPage.jsx';

function AppRoutes() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-500 text-sm font-medium">
        Loading DSA Quest...
      </div>
    );
  }

  if (!user) {
    return (
      <Routes>
        <Route path="*" element={<WelcomePage />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route path="/placement" element={<PlacementPage />} />
      <Route
        path="*"
        element={
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/checkin" element={<CheckinPage />} />
              <Route path="/session/:date" element={<SessionPage />} />
              <Route path="/map" element={<MapPage />} />
              <Route path="/topics/:slug" element={<TopicPage />} />
              <Route path="/practice" element={<PracticePage />} />
              <Route path="/companies" element={<CompaniesPage />} />
              <Route path="/cheatsheet" element={<CheatSheetPage />} />
              <Route path="/cards" element={<CardsPage />} />
              <Route path="/cards/:slug" element={<CardDetailPage />} />
              <Route path="/flashcards/:slug" element={<SeedFlashcardsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/admin/google-focus" element={<AdminGoogleFocusPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SeasonProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </SeasonProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
