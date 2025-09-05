import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Users, 
  Trophy, 
  TrendingUp, 
  BarChart3, 
  Crown,
  Award,
  Activity,
  Target,
  UserCheck,
  Star
} from 'lucide-react';

const PrivateLeagues = ({ season }) => {
  // Mock leagues
  const leagues = Array.from({ length: 32 }, (_, i) => ({
    id: i + 1,
    name: `Ligue ${i + 1}`,
    admin: `admin_${i + 1}`,
    members: 10 + (i % 40),
    avgPointsSeason: 1800 - (i % 20) * 10,
    // season-only view; per-GW removed
  }));

  const totalLeagues = leagues.length;
  const totalMembers = leagues.reduce((s, l) => s + l.members, 0);
  const avgLeagueSize = Math.round((totalMembers / Math.max(1, totalLeagues)) * 10) / 10;
  const avgPointsPerLeagueSeason = Math.round((leagues.reduce((s, l) => s + l.avgPointsSeason, 0) / Math.max(1, totalLeagues)) * 10) / 10;

  const [pageSize, setPageSize] = React.useState(10);
  const [currentPage, setCurrentPage] = React.useState(1);
  const pageCount = Math.ceil(leagues.length / pageSize);
  const pagedLeagues = leagues.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 lg:gap-4 mb-6">
        <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-card-foreground">
          Statistiques des Ligues Privées
        </h2>
        <div className="px-3 py-1.5 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-full text-sm font-medium shadow-lg">
          {season}
        </div>
      </div>

      {/* League KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <Card className="modern-card hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              Total des Ligues Privées
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl lg:text-3xl font-bold text-primary glow-text">{totalLeagues.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground mt-1">Ligues actives</div>
          </CardContent>
        </Card>
        
        <Card className="modern-card hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <div className="w-2 h-2 bg-chart-2 rounded-full"></div>
              Total des Membres
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl lg:text-3xl font-bold text-chart-2">{totalMembers.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground mt-1">Participants</div>
          </CardContent>
        </Card>
        
        <Card className="modern-card hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <div className="w-2 h-2 bg-chart-3 rounded-full"></div>
              Taille Moyenne des Ligues
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl lg:text-3xl font-bold text-chart-3">{avgLeagueSize}</div>
            <div className="text-sm text-muted-foreground mt-1">Membres par ligue</div>
          </CardContent>
        </Card>
        
        <Card className="modern-card hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <div className="w-2 h-2 bg-chart-4 rounded-full"></div>
              Total pts par Ligue (Saison)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl lg:text-3xl font-bold text-chart-4">{avgPointsPerLeagueSeason}</div>
            <div className="text-sm text-muted-foreground mt-1">Moyenne par ligue</div>
          </CardContent>
        </Card>
      </div>

      {/* League Table */}
      <Card className="modern-card">
        <CardHeader>
          <CardTitle className="text-lg lg:text-xl font-bold text-card-foreground flex items-center gap-2">
            <Crown className="w-5 h-5 text-primary" />
            Classement des Ligues (Saison)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
            <div className="text-muted-foreground">Affichage de {pagedLeagues.length} sur {leagues.length}</div>
            <div className="flex items-center gap-3">
              <span className="text-muted-foreground">Afficher</span>
              <select 
                className="bg-secondary border border-border rounded-lg px-3 py-2 text-card-foreground focus-ring" 
                value={pageSize} 
                onChange={(e) => { setPageSize(parseInt(e.target.value)); setCurrentPage(1); }}
              >
                {[10, 25, 50].map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border">
              <thead className="bg-secondary">
                <tr>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 text-left text-[11px] sm:text-xs font-semibold text-muted-foreground uppercase">#</th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 text-left text-[11px] sm:text-xs font-semibold text-muted-foreground uppercase">Ligue</th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 text-left text-[11px] sm:text-xs font-semibold text-muted-foreground uppercase">Administrateur</th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 text-left text-[11px] sm:text-xs font-semibold text-muted-foreground uppercase">Membres</th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 text-left text-[11px] sm:text-xs font-semibold text-muted-foreground uppercase">Total pts (Saison)</th>
                </tr>
              </thead>
              <tbody className="bg-card divide-y divide-border">
                {pagedLeagues.map((l, idx) => (
                  <tr key={l.id} className="hover:bg-secondary transition-colors">
                    <td className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 text-sm font-semibold text-card-foreground">{(currentPage - 1) * pageSize + idx + 1}</td>
                    <td className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 text-sm text-card-foreground">{l.name}</td>
                    <td className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 text-sm text-card-foreground">{l.admin}</td>
                    <td className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 text-sm text-card-foreground">{l.members}</td>
                    <td className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 text-sm font-bold text-primary">{l.avgPointsSeason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-6 text-sm gap-4">
            <button 
              className="px-3 lg:px-4 py-2 rounded-lg border border-border bg-secondary text-card-foreground hover:bg-muted transition-colors disabled:opacity-50 focus-ring" 
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} 
              disabled={currentPage === 1}
            >
              Précédent
            </button>
            <div className="text-muted-foreground">Page {currentPage} / {pageCount}</div>
            <button 
              className="px-3 lg:px-4 py-2 rounded-lg border border-border bg-secondary text-card-foreground hover:bg-muted transition-colors disabled:opacity-50 focus-ring" 
              onClick={() => setCurrentPage((p) => Math.min(pageCount, p + 1))} 
              disabled={currentPage === pageCount}
            >
              Suivant
            </button>
          </div>
        </CardContent>
      </Card>

      {/* League Size Distribution */}
      <Card className="modern-card">
        <CardHeader>
          <CardTitle className="text-lg lg:text-xl font-bold text-card-foreground flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            Taille des Ligues (répartition)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
            {[10, 20, 30, 40].map((size) => (
              <div key={size} className="p-3 lg:p-4 bg-secondary rounded-xl flex items-center justify-between hover-lift">
                <span className="text-sm text-muted-foreground">≤ {size} membres</span>
                <span className="text-base lg:text-lg font-bold text-primary">{leagues.filter(l => l.members <= size).length}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PrivateLeagues;
