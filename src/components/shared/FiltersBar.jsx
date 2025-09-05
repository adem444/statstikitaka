import React from 'react';
import { Filter, X, RefreshCw } from 'lucide-react';

const FiltersBar = ({
  teamLabel = 'Equipe',
  positionLabel = 'Poste',
  teamOptions = [],
  positionOptions = [],
  teamValue,
  positionValue,
  onTeamChange,
  onPositionChange,
}) => {
  const hasActiveFilters = teamValue !== 'Tous' || positionValue !== 'Tous';

  const clearFilters = () => {
    onTeamChange('Tous');
    onPositionChange('Tous');
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-6 mb-6 p-4 lg:p-5 bg-secondary/30 backdrop-blur-sm rounded-2xl border border-border/40 shadow-lg">
      {/* Filter Icon and Title */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
          <Filter className="w-4 h-4 text-primary" />
        </div>
        <div>
          <span className="text-sm font-semibold text-card-foreground">Filtres</span>
          <p className="text-xs text-muted-foreground">Affiner les résultats</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 lg:gap-6 flex-1 w-full">
        {/* Team Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full sm:w-auto">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">
            {teamLabel}
          </label>
        <select
          value={teamValue}
          onChange={(e) => onTeamChange(e.target.value)}
            className="px-4 py-3 bg-card/60 backdrop-blur-sm border border-border/40 rounded-xl text-sm text-card-foreground focus-ring transition-all min-w-[140px] w-full sm:w-[180px] hover:bg-card/80"
        >
          {teamOptions.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

        {/* Position Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full sm:w-auto">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">
            {positionLabel}
          </label>
        <select
          value={positionValue}
          onChange={(e) => onPositionChange(e.target.value)}
            className="px-4 py-3 bg-card/60 backdrop-blur-sm border border-border/40 rounded-xl text-sm text-card-foreground focus-ring transition-all min-w-[140px] w-full sm:w-[180px] hover:bg-card/80"
        >
          {positionOptions.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>
      </div>

      {/* Clear Filters Button */}
      {hasActiveFilters && (
        <button
          onClick={clearFilters}
          className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-muted-foreground hover:text-card-foreground transition-all duration-200 focus-ring rounded-xl hover:bg-card/30 group"
        >
          <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
          <span className="hidden sm:inline">Réinitialiser</span>
        </button>
      )}
    </div>
  );
};

export default FiltersBar;


