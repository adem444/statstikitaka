import React from 'react';
import { 
  Heart, 
  Download, 
  Settings, 
  Menu,
  Bell,
  Search,
  User,
  BarChart3,
  Calendar
} from 'lucide-react';

const Header = ({ currentTab, selectedSeason, selectedGameweek, onToggleSidebar }) => {
  return (
    <header className="modern-header px-4 lg:px-6 py-4 relative z-10 safe-x safe-t">
      <div className="flex items-center justify-between">
        {/* Left side - Title and breadcrumb */}
        <div className="flex items-center gap-4 lg:gap-6">
          {/* Mobile menu button */}
          <button 
            className="lg:hidden p-2.5 rounded-xl hover:bg-secondary/30 transition-all duration-200 focus-ring group"
            aria-label="Toggle mobile menu"
            onClick={onToggleSidebar}
          >
            <Menu className="w-5 h-5 text-muted-foreground group-hover:text-card-foreground transition-colors" />
          </button>
          
          <div className="flex flex-col min-w-0">
            <h2 className="text-xl lg:text-2xl font-semibold text-card-foreground flex items-center gap-2 truncate">
              <BarChart3 className="w-5 h-5 text-primary" />
              <span className="truncate">{currentTab.label}</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="w-3 h-3" />
              <span className="font-medium">{selectedSeason}</span>
              <span className="text-primary">•</span>
              <span className="font-medium">Journée {selectedGameweek}</span>
            </div>
          </div>
        </div>
        
     
      </div>
    </header>
  );
};

export default Header; 