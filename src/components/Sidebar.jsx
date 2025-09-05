import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  BarChart3, 
  Trophy, 
  Users, 
  Activity, 
  Settings, 
  Menu,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Target
} from 'lucide-react';

const Sidebar = ({ 
  sidebarOpen, 
  setSidebarOpen, 
  selectedSeason, 
  setSelectedSeason, 
  selectedGameweek, 
  setSelectedGameweek,
  currentTab,
  tabs 
}) => {
  const navigationItems = [
    { path: '/', label: 'Résumé Saison', id: 'season-overview', icon: BarChart3 },
    { path: '/gameweek-stats', label: 'Statistiques Journée', id: 'gameweek-stats', icon: Activity },
    { path: '/statut-joueurs', label: 'Statut Joueurs', id: 'statut-joueurs', icon: Users },
    { path: '/team-standings', label: "Classement Équipes", id: 'team-standings', icon: Trophy },
    { path: '/private-leagues', label: 'Ligues Privées', id: 'private-leagues', icon: Users },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <div
        role="navigation"
        aria-label="Main navigation"
        className={`
          fixed lg:sticky lg:top-0 z-50
          ${sidebarOpen ? 'w-64 sm:w-72' : 'w-20'} 
          lg:w-72 lg:flex-shrink-0
          bg-sidebar/90 backdrop-blur-xl border-r border-sidebar-border/40
          transition-all duration-300 ease-out
          flex-shrink-0 h-screen
          transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0
          shadow-xl
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 lg:p-6 border-b border-sidebar-border/40">
            <div className="flex items-center justify-between">
              {sidebarOpen && (
                <div className="flex items-center gap-3">
                
                  <div>
                    <h1 className="text-lg font-semibold text-sidebar-foreground">
                      <span className="text-primary">Tiki-TAKA</span>
                      <span className="text-sidebar-foreground"> TUNISIE</span>
                    </h1>
                    <p className="text-xs text-muted-foreground font-medium tracking-wider">STATISTIQUES</p>
                  </div>
                </div>
              )}
              {/* Only show toggle button on mobile/tablet */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2.5 rounded-xl hover:bg-sidebar-accent/30 transition-all duration-200 focus-ring group"
                aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
                aria-expanded={sidebarOpen}
              >
                {sidebarOpen ? (
                  <ChevronLeft className="w-4 h-4 text-sidebar-foreground group-hover:text-white transition-colors" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-sidebar-foreground group-hover:text-white transition-colors" />
                )}
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-4 lg:p-6 space-y-6">
              {/* Season & Gameweek Selector */}
              {sidebarOpen && (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 block flex items-center gap-2">
                      <Calendar className="w-3 h-3" />
                      Saison
                    </label>
                    <select
                      value={selectedSeason}
                      onChange={(e) => setSelectedSeason(e.target.value)}
                      className="w-full px-3 py-3 bg-sidebar-accent/30 border border-sidebar-border/40 rounded-xl text-sidebar-foreground text-sm focus-ring transition-all hover:bg-sidebar-accent/50"
                    >
                      <option value="2024-25">Saison 2024-25</option>
                      <option value="2023-24">Saison 2023-24</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 block flex items-center gap-2">
                      <Activity className="w-3 h-3" />
                      Journée
                    </label>
                    <select
                      value={selectedGameweek}
                      onChange={(e) => setSelectedGameweek(parseInt(e.target.value))}
                      className="w-full px-3 py-3 bg-sidebar-accent/30 border border-sidebar-border/40 rounded-xl text-sidebar-foreground text-sm focus-ring transition-all hover:bg-sidebar-accent/50"
                    >
                      {Array.from({ length: 30 }, (_, i) => (
                        <option key={i + 1} value={i + 1}>Journée {i + 1}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <nav className="space-y-2">
                {navigationItems.map((item) => {
                  const IconComponent = item.icon;
                  const isActive = currentTab.path === item.path;
                  const handleNavClick = () => {
                    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                      setSidebarOpen(false);
                    }
                  };

                  return (
                    <NavLink
                      key={item.id}
                      to={item.path}
                      onClick={handleNavClick}
                      className={`
                        flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group
                        ${isActive 
                          ? 'bg-primary text-primary-foreground shadow-lg' 
                          : 'text-sidebar-foreground hover:bg-sidebar-accent/30 hover:text-white'
                        }
                        focus-ring
                      `}
                    >
                      <IconComponent className={`w-5 h-5 transition-colors ${
                        isActive ? 'text-primary-foreground' : 'text-muted-foreground group-hover:text-white'
                      }`} />
                      {sidebarOpen && (
                        <span className="text-sm font-medium truncate">{item.label}</span>
                      )}
                    </NavLink>
                  );
                })}
              </nav>
            </div>
          </div>

       
        </div>
      </div>
    </>
  );
};

export default Sidebar; 