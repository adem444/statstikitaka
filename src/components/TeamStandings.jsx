import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, Medal, TrendingUp, Users } from 'lucide-react';

const TeamStandings = () => {
  const standings = [
    { team: 'Tiki Taka United', logo: '/ess.webp', points: 2480, wins: 15, draws: 8, losses: 7, change: 2 },
    { team: 'Carthage FC', logo: '/ess.webp', points: 2435, wins: 14, draws: 9, losses: 7, change: 1 },
    { team: 'Atlas Warriors', logo: '/ess.webp', points: 2392, wins: 13, draws: 10, losses: 7, change: -1 },
    { team: 'Sahara Stars', logo: '/ess.webp', points: 2368, wins: 12, draws: 11, losses: 7, change: 0 },
  ];

  const totalTeams = standings.length;
  const avgPoints = Math.round(standings.reduce((sum, team) => sum + team.points, 0) / totalTeams);
  const totalWins = standings.reduce((sum, team) => sum + team.wins, 0);
  const totalDraws = standings.reduce((sum, team) => sum + team.draws, 0);

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 lg:gap-4 mb-6">
        <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-card-foreground flex items-center gap-3">
          <Trophy className="w-8 h-8 text-primary" />
          Classement d'équipe
        </h2>
        <div className="px-4 py-2 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-full text-sm font-semibold shadow-lg">
          Selon points
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <Card className="modern-card hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <Users className="w-4 h-4" />
              Total Équipes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl lg:text-3xl font-bold text-primary glow-text">{totalTeams}</div>
            <div className="text-sm text-muted-foreground mt-1">Équipes participantes</div>
          </CardContent>
        </Card>

        <Card className="modern-card hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <div className="w-2 h-2 bg-chart-2 rounded-full"></div>
              <Trophy className="w-4 h-4" />
              Points Moyens
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl lg:text-3xl font-bold text-chart-2">{avgPoints}</div>
            <div className="text-sm text-muted-foreground mt-1">Moyenne par équipe</div>
          </CardContent>
        </Card>

        <Card className="modern-card hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <div className="w-2 h-2 bg-chart-3 rounded-full"></div>
              <Medal className="w-4 h-4" />
              Total Victoires
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl lg:text-3xl font-bold text-chart-3">{totalWins}</div>
            <div className="text-sm text-muted-foreground mt-1">Victoires totales</div>
          </CardContent>
        </Card>

        <Card className="modern-card hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <div className="w-2 h-2 bg-chart-4 rounded-full"></div>
              <TrendingUp className="w-4 h-4" />
              Total Nuls
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl lg:text-3xl font-bold text-chart-4">{totalDraws}</div>
            <div className="text-sm text-muted-foreground mt-1">Matchs nuls</div>
          </CardContent>
        </Card>
      </div>
      
      {/* Main Table */}
      <Card className="modern-card">
        <CardHeader>
          <CardTitle className="text-lg lg:text-xl font-bold text-card-foreground flex items-center gap-2">
            <Trophy className="w-5 h-5 text-primary" />
            Classement par équipe
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border/60">
              <thead className="bg-secondary/50">
                <tr>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 text-left text-[11px] sm:text-xs font-semibold text-muted-foreground uppercase tracking-wider">#</th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 text-left text-[11px] sm:text-xs font-semibold text-muted-foreground uppercase tracking-wider">Club</th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 text-left text-[11px] sm:text-xs font-semibold text-muted-foreground uppercase tracking-wider">Points</th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 text-left text-[11px] sm:text-xs font-semibold text-muted-foreground uppercase tracking-wider">V</th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 text-left text-[11px] sm:text-xs font-semibold text-muted-foreground uppercase tracking-wider">N</th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 text-left text-[11px] sm:text-xs font-semibold text-muted-foreground uppercase tracking-wider">D</th>
                  <th className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 text-left text-[11px] sm:text-xs font-semibold text-muted-foreground uppercase tracking-wider">Évolution</th>
                </tr>
              </thead>
              <tbody className="bg-card/50 divide-y divide-border/60">
                {standings
                  .slice()
                  .sort((a, b) => b.points - a.points)
                  .map((row, idx) => (
                  <tr key={row.team} className="hover:bg-secondary/30 transition-colors duration-200">
                    <td className="px-4 lg:px-6 py-3 lg:py-4 whitespace-nowrap text-sm font-semibold text-card-foreground">
                      <div className="flex items-center gap-2">
                        {idx < 3 && (
                          <Medal className={`w-4 h-4 ${
                            idx === 0 ? 'text-yellow-400' : 
                            idx === 1 ? 'text-gray-400' : 'text-amber-600'
                          }`} />
                        )}
                        {idx + 1}
                      </div>
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 whitespace-nowrap text-sm text-card-foreground">
                      <div className="flex items-center gap-4">
                        <img src={row.logo} alt={row.team} className="w-10 h-10 object-cover rounded-lg" />
                        <span className="font-semibold text-card-foreground truncate max-w-[140px] sm:max-w-none">{row.team}</span>
                      </div>
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 whitespace-nowrap text-sm font-bold text-primary">
                      {row.points.toLocaleString()}
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 whitespace-nowrap text-sm text-card-foreground">
                      {row.wins}
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 whitespace-nowrap text-sm text-card-foreground">
                      {row.draws}
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 whitespace-nowrap text-sm text-card-foreground">
                      {row.losses}
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-3 lg:py-4 whitespace-nowrap text-sm text-card-foreground">
                      <div className="flex items-center gap-1">
                        <TrendingUp className={`w-4 h-4 ${
                          row.change > 0 ? 'text-green-500' : 
                          row.change < 0 ? 'text-red-500 rotate-180' : 'text-muted-foreground'
                        }`} />
                        <span className={`text-xs font-medium ${
                          row.change > 0 ? 'text-green-500' : 
                          row.change < 0 ? 'text-red-500' : 'text-muted-foreground'
                        }`}>
                          {row.change > 0 ? `+${row.change}` : row.change}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Top 3 Teams Highlight */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
        {standings
          .slice()
          .sort((a, b) => b.points - a.points)
          .slice(0, 3)
          .map((team, idx) => (
            <Card key={team.team} className={`modern-card hover-lift ${
              idx === 0 ? 'ring-2 ring-yellow-400/30' :
              idx === 1 ? 'ring-2 ring-gray-400/30' :
              'ring-2 ring-amber-600/30'
            }`}>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Medal className={`w-4 h-4 ${
                    idx === 0 ? 'text-yellow-400' : 
                    idx === 1 ? 'text-gray-400' : 'text-amber-600'
                  }`} />
                  {idx === 0 ? '1er' : idx === 1 ? '2ème' : '3ème'} Place
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3 mb-3">
                  <img src={team.logo} alt={team.team} className="w-12 h-12 object-cover rounded-lg" />
                  <div>
                    <div className="font-semibold text-card-foreground text-sm lg:text-base">{team.team}</div>
                    <div className="text-xs text-muted-foreground">{team.points} points</div>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>V: {team.wins}</span>
                  <span>N: {team.draws}</span>
                  <span>D: {team.losses}</span>
                </div>
              </CardContent>
            </Card>
          ))}
      </div>
    </div>
  );
};

export default TeamStandings;


