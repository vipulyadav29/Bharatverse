import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import StudentDashboard from '../pages/StudentDashboard';
import LearnHistory from '../pages/LearnHistory';
import ExploreBharat from '../pages/ExploreBharat';
import BharatQuest from '../pages/BharatQuest';
import QuestGameplay from '../pages/QuestGameplay';
import CultureCraft from '../pages/CultureCraft';
import BharatGames from '../pages/BharatGames';
import Achievements from '../pages/Achievements';
import UserProfile from '../pages/UserProfile';
import Settings from '../pages/Settings';
import HistoricalDetails from '../pages/HistoricalDetails';
import ProtectedRoute from '../components/auth/ProtectedRoute';
import PlaceholderPage from '../components/PlaceholderPage';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      {/* Public Historical Dossier Pages */}
      <Route path="/history/:slug" element={<HistoricalDetails />} />
      <Route path="/learn-history/:slug" element={<HistoricalDetails />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/learn-history"
        element={
          <ProtectedRoute>
            <LearnHistory />
          </ProtectedRoute>
        }
      />
      <Route
        path="/explore-bharat"
        element={
          <ProtectedRoute>
            <ExploreBharat />
          </ProtectedRoute>
        }
      />
      <Route
        path="/explore-bharat/monument/:id"
        element={
          <ProtectedRoute>
            <ExploreBharat />
          </ProtectedRoute>
        }
      />
      <Route
        path="/bharatquest"
        element={
          <ProtectedRoute>
            <BharatQuest />
          </ProtectedRoute>
        }
      />
      <Route
        path="/bharatquest/quest/:id"
        element={
          <ProtectedRoute>
            <QuestGameplay />
          </ProtectedRoute>
        }
      />
      <Route
        path="/culturecraft"
        element={
          <ProtectedRoute>
            <CultureCraft />
          </ProtectedRoute>
        }
      />
      <Route
        path="/bharat-games"
        element={
          <ProtectedRoute>
            <BharatGames />
          </ProtectedRoute>
        }
      />
      <Route
        path="/achievements"
        element={
          <ProtectedRoute>
            <Achievements />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <UserProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<PlaceholderPage title="Page Not Found" subtitle="Return to the ancient corridors of BharatVerse" icon="Compass" />} />
    </Routes>
  );
};

export default AppRoutes;
