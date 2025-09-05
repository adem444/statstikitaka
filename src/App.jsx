import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import './App.css';

// Core Components
import SeasonOverview from './components/SeasonOverview';
import GameweekStats from './components/GameweekStats';
import InjuriesSuspensions from './components/InjuriesSuspensions';
import TeamStandings from './components/TeamStandings';
import PrivateLeagues from './components/PrivateLeagues';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

// Navigation Configuration
const NAVIGATION_CONFIG = [
  { path: '/', label: 'Résumé Saison', id: 'season-overview' },
  { path: '/gameweek-stats', label: 'Statistiques Journée', id: 'gameweek-stats' },
  { path: '/statut-joueurs', label: 'Statut Joueurs', id: 'statut-joueurs' },
  { path: '/team-standings', label: "Classement Équipes", id: 'team-standings' },
  { path: '/private-leagues', label: 'Ligues Privées', id: 'private-leagues' }
];

// Main Layout Component
function AppLayout() {
  const [selectedGameweek, setSelectedGameweek] = useState(1);
  const [selectedSeason, setSelectedSeason] = useState('2024-25');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const currentTab = NAVIGATION_CONFIG.find(tab => tab.path === location.pathname) || NAVIGATION_CONFIG[0];

  // Handle sidebar state based on screen size
  useEffect(() => {
    const handleResize = () => {
      const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
      setSidebarOpen(isDesktop);
    };

    handleResize(); // Initial setup
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Prevent background scroll when mobile sidebar is open
  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 1023px)').matches;
    if (isMobile && sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [sidebarOpen]);

  return (
    <div className="min-h-screen gradient-bg flex">
      {/* Sidebar Navigation */}
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        selectedSeason={selectedSeason}
        setSelectedSeason={setSelectedSeason}
        selectedGameweek={selectedGameweek}
        setSelectedGameweek={setSelectedGameweek}
        currentTab={currentTab}
        tabs={NAVIGATION_CONFIG}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <Header
          currentTab={currentTab}
          selectedSeason={selectedSeason}
          selectedGameweek={selectedGameweek}
          onToggleSidebar={() => setSidebarOpen((v) => !v)}
        />

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          <Routes>
            <Route path="/" element={<SeasonOverview season={selectedSeason} />} />
            <Route path="/gameweek-stats" element={<GameweekStats gameweek={selectedGameweek} />} />
            <Route path="/statut-joueurs" element={<InjuriesSuspensions gameweek={selectedGameweek} />} />
            <Route path="/team-standings" element={<TeamStandings />} />
            <Route path="/private-leagues" element={<PrivateLeagues season={selectedSeason} />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

// Root App Component
function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
