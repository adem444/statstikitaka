import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Trophy, 
  TrendingUp, 
  Users, 
  Target, 
  Award, 
  Star,
  Crown,
  BarChart3,
  TrendingDown,
  Shield,
  Flame,
  Snowflake,
  Medal,
  Goal,
  MessageSquare,
  Calendar,
  Users2,
  Eye,
  ChevronDown,
  ChevronRight,
  Clock,
  Zap,
  Activity
} from 'lucide-react';

const GameweekStats = ({ gameweek = 1 }) => {
  // State for filters and pagination
  const [teamFilter, setTeamFilter] = useState('Tous');
  const [positionFilter, setPositionFilter] = useState('Tous');
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [showPlayerDetails, setShowPlayerDetails] = useState(false);
  const [expandedGW, setExpandedGW] = useState(null);

  // Mock data for KPIs
  const kpis = {
    highestPoints: { points: 156, manager: "Adem" },
    mostCaptainedPlayer: { 
      percentage: 55.2, 
      name: "Raki Aouani", 
      team: "EST", 
      img: "/jercy1/est .webp" 
    }
  };

  // Mock data for GW statistics
  const gwStats = {
    totalMatches: 8,
    totalGoals: 23,
    totalAssists: 18,
    totalYellowCards: 12,
    totalRedCards: 1,
    totalCleanSheets: 3
  };

  // Mock data for top 16 teams
  const top16Teams = [
    { name: "EST", points: 89, img: "/jercy1/est .webp" },
    { name: "CSS", points: 87, img: "/jercy1/css.webp" },
    { name: "CA", points: 84, img: "/jercy1/ca.webp" },
    { name: "CAB", points: 81, img: "/jercy1/cab.webp" },
    { name: "USM", points: 78, img: "/jercy1/usm 2.webp" },
    { name: "ESS", points: 75, img: "/jercy1/ess.webp" },
    { name: "ST", points: 72, img: "/jercy1/st.webp" },
    { name: "USBG", points: 69, img: "/jercy1/usbg.webp" },
    { name: "METLAOUI", points: 66, img: "/jercy1/metlaoui.webp" },
    { name: "BEJA", points: 63, img: "/jercy1/beja.webp" },
    { name: "OMRAN", points: 60, img: "/jercy1/omran.webp" },
    { name: "SLIMANE", points: 57, img: "/jercy1/slimane.webp" },
    { name: "JERJIS", points: 54, img: "/jercy1/jerjis.webp" },
    { name: "KAIROUANE", points: 51, img: "/jercy1/kairouane.webp" },
    { name: "MARSA", points: 48, img: "/jercy1/marsa.webp" },
    { name: "AS GABES", points: 45, img: "/jercy1/as gabes.webp" }
  ];

  // Mock data for top players with detailed stats
  const topPlayersWeek = [
    { 
      name: "Raki Aouani",
      team: "EST", 
      position: "FWD", 
      points: 18, 
      img: "/jercy1/est .webp", 
      ownership: 89.5, 
      value: 12.5,
      gameweekStats: [
        { 
          gw: gameweek, 
          points: 18, 
          details: [
            { action: "A joué 60 minutes ou plus", points: 2 },
            { action: "2 Buts marqués", points: 8 },
            { action: "Passe décisive", points: 3 },
            { action: "Bonus", points: 5 }
          ]
        }
      ]
    },
    { 
      name: "Hamza Lahmar", 
      team: "CSS", 
      position: "MID", 
      points: 15, 
      img: "/jercy1/css.webp", 
      ownership: 76.2, 
      value: 9.8,
      gameweekStats: [
        { 
          gw: gameweek, 
          points: 15, 
          details: [
            { action: "A joué 60 minutes ou plus", points: 2 },
            { action: "But marqué", points: 4 },
            { action: "Passe décisive", points: 3 },
            { action: "Bonus", points: 4 },
            { action: "Clean sheet", points: 2 }
          ]
        }
      ]
    },
    { 
      name: "Youssef Msakni", 
      team: "CA", 
      position: "FWD", 
      points: 12, 
      img: "/jercy1/ca.webp", 
      ownership: 64.3, 
      value: 11.2,
      gameweekStats: [
        { 
          gw: gameweek, 
          points: 12, 
          details: [
            { action: "A joué 60 minutes ou plus", points: 2 },
            { action: "But marqué", points: 4 },
            { action: "Bonus", points: 4 },
            { action: "Clean sheet", points: 2 }
          ]
        }
      ]
    },
    { 
      name: "Hamza Jelassi", 
      team: "CAB", 
      position: "MID", 
      points: 11, 
      img: "/jercy1/cab.webp", 
      ownership: 51.8, 
      value: 8.9,
      gameweekStats: [
        { 
          gw: gameweek, 
          points: 11, 
          details: [
            { action: "A joué 60 minutes ou plus", points: 2 },
            { action: "But marqué", points: 4 },
            { action: "Bonus", points: 3 },
            { action: "Clean sheet", points: 2 }
          ]
        }
      ]
    },
    { 
      name: "Ali Maaloul", 
      team: "EST", 
      position: "DEF", 
      points: 9, 
      img: "/jercy1/est .webp", 
      ownership: 48.1, 
      value: 7.5,
      gameweekStats: [
        { 
          gw: gameweek, 
          points: 9, 
          details: [
            { action: "A joué 60 minutes ou plus", points: 2 },
            { action: "Clean sheet", points: 4 },
            { action: "Bonus", points: 3 }
          ]
        }
      ]
    }
  ];

  // Mock data for dream team
  const dreamTeam = [
    { name: "Moez Ben Cherifia", team: "EST", pos: "GK", points: 12, img: "/jercy1/est .webp" },
    { name: "Ali Maaloul", team: "EST", pos: "DEF", points: 9, img: "/jercy1/est .webp" },
    { name: "Hamza Mathlouthi", team: "CSS", pos: "DEF", points: 8, img: "/jercy1/css.webp" },
    { name: "Bilel Ifa", team: "CA", pos: "DEF", points: 7, img: "/jercy1/ca.webp" },
    { name: "Wajdi Kechrida", team: "CAB", pos: "DEF", points: 6, img: "/jercy1/cab.webp" },
    { name: "Hamza Lahmar", team: "CSS", pos: "MID", points: 15, img: "/jercy1/css.webp" },
    { name: "Hamza Jelassi", team: "CAB", pos: "MID", points: 11, img: "/jercy1/cab.webp" },
    { name: "Ferjani Sassi", team: "EST", pos: "MID", points: 10, img: "/jercy1/est .webp" },
    { name: "Anis Ben Slimane", team: "CSS", pos: "MID", points: 9, img: "/jercy1/css.webp" },
    { name: "Raki Aouani", team: "EST", pos: "FWD", points: 18, img: "/jercy1/est .webp" },
    { name: "Youssef Msakni", team: "CA", pos: "FWD", points: 12, img: "/jercy1/ca.webp" }
  ];

  // Mock data for position totals
  const positionTotals = [
    { position: "Gardien", totalPoints: 156, avgPoints: 11, team: "EST" },
    { position: "Défenseur", totalPoints: 234, avgPoints: 8, team: "CSS" },
    { position: "Milieu", totalPoints: 198, avgPoints: 9, team: "CAB" },
    { position: "Attaquant", totalPoints: 267, avgPoints: 12, team: "EST" }
  ];

  const teamOptions = ['Tous', ...Array.from(new Set(topPlayersWeek.map((p) => p.team)))];
  const positionOptions = ['Tous', 'GK', 'DEF', 'MID', 'FWD'];

  const filteredPlayers = topPlayersWeek.filter((p) => {
    const teamOk = teamFilter === 'Tous' || p.team === teamFilter;
    const posOk = positionFilter === 'Tous' || p.position === positionFilter;
    return teamOk && posOk;
  });

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* GW Statistics Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4">
        <Card className="modern-card hover-lift">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
              <Calendar className="w-3 h-3" />
              Matches
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-lg font-bold text-primary">{gwStats.totalMatches}</div>
            <div className="text-xs text-muted-foreground">Total</div>
          </CardContent>
        </Card>

        <Card className="modern-card hover-lift">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-chart-2 rounded-full"></div>
              <Goal className="w-3 h-3" />
              Buts
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-lg font-bold text-chart-2">{gwStats.totalGoals}</div>
            <div className="text-xs text-muted-foreground">Total</div>
          </CardContent>
        </Card>

        <Card className="modern-card hover-lift">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-chart-3 rounded-full"></div>
              <MessageSquare className="w-3 h-3" />
              Passes
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-lg font-bold text-chart-3">{gwStats.totalAssists}</div>
            <div className="text-xs text-muted-foreground">Total</div>
          </CardContent>
        </Card>

        <Card className="modern-card hover-lift">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></div>
              <Target className="w-3 h-3" />
              Cartons J
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-lg font-bold text-yellow-500">{gwStats.totalYellowCards}</div>
            <div className="text-xs text-muted-foreground">Total</div>
          </CardContent>
        </Card>

        <Card className="modern-card hover-lift">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
              <Target className="w-3 h-3" />
              Cartons R
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-lg font-bold text-red-500">{gwStats.totalRedCards}</div>
            <div className="text-xs text-muted-foreground">Total</div>
          </CardContent>
        </Card>

        <Card className="modern-card hover-lift">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
              <Shield className="w-3 h-3" />
              Clean S
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-lg font-bold text-green-500">{gwStats.totalCleanSheets}</div>
            <div className="text-xs text-muted-foreground">Total</div>
          </CardContent>
        </Card>
      </div>

      {/* KPIs - Enhanced Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
        <Card className="modern-card hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <div className="w-2 h-2 bg-chart-2 rounded-full"></div>
              <Trophy className="w-4 h-4" />
              Meilleur Score - GW {gameweek}
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-center">
              <div className="text-3xl font-bold text-chart-2 mb-2">{kpis.highestPoints.points} pts</div>
              <div className="text-sm text-muted-foreground mb-3">Score le plus élevé</div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-chart-2/10 rounded-lg border border-chart-2/20">
                <Users className="w-4 h-4 text-chart-2" />
                <span className="text-sm font-medium text-chart-2">{kpis.highestPoints.manager}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="modern-card hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <div className="w-2 h-2 bg-chart-3 rounded-full"></div>
              <Award className="w-4 h-4" />
              Capitaine % - GW {gameweek}
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-center">
              <div className="text-3xl font-bold text-chart-3 mb-2">{kpis.mostCaptainedPlayer.percentage}%</div>
              <div className="text-sm text-muted-foreground mb-3">Capitanat</div>
              <div className="flex items-center justify-center gap-3 p-3 bg-chart-3/10 rounded-lg border border-chart-3/20">
                <img src={kpis.mostCaptainedPlayer.img} alt={kpis.mostCaptainedPlayer.name} className="w-12 h-12 rounded-lg shadow-sm" />
                <div className="text-left">
                  <div className="text-sm font-semibold text-card-foreground">{kpis.mostCaptainedPlayer.name}</div>
                  <div className="text-xs text-muted-foreground">{kpis.mostCaptainedPlayer.team} • FWD</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Two Column Layout: Team Classification (Left) and Top Players (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {/* Left Column: Team Classification */}
        <Card className="modern-card h-[600px] flex flex-col">
          <CardHeader>
            <CardTitle className="text-lg lg:text-xl font-bold text-card-foreground flex items-center gap-2">
              <Trophy className="w-5 h-5 text-primary" />
              Classement des Équipes - GW {gameweek}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto">
            <div className="space-y-3">
              {top16Teams.map((team, index) => (
                <div 
                  key={team.name} 
                  className={`team-card ${index === 0 ? 'champion' : index <= 2 ? 'podium' : 'regular'}`}
                >
                  <div className="flex items-center justify-between p-3">
                    <div className="flex items-center space-x-3">
                      <div className={`rank-badge ${index === 0 ? 'gold' : index === 1 ? 'silver' : index === 2 ? 'bronze' : 'standard'}`}>
                        <span className="text-xs font-bold">{index + 1}</span>
                      </div>
                      <img src={team.img} alt={team.name} className="w-8 h-8 rounded" />
                      <span className="font-semibold text-card-foreground">{team.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-primary">{team.points} pts</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Right Column: Top Players */}
        <Card className="modern-card h-[600px] flex flex-col">
          <CardHeader>
            <CardTitle className="text-lg lg:text-xl font-bold text-card-foreground flex items-center gap-2">
              <Star className="w-5 h-5 text-primary" />
              Top 20 Joueurs - GW {gameweek}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col">
            {/* Enhanced Filters Bar */}
            <div className="mb-4 p-3 bg-secondary/50 rounded-lg border border-border/50">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <label className="text-xs font-medium text-muted-foreground mb-1 block">Équipe</label>
                  <select
                    value={teamFilter}
                    onChange={(e) => setTeamFilter(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-background border border-border rounded-md focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  >
                    {teamOptions.map((team) => (
                      <option key={team} value={team}>{team}</option>
                    ))}
                  </select>
                </div>
                <div className="flex-1">
                  <label className="text-xs font-medium text-muted-foreground mb-1 block">Position</label>
                  <select
                    value={positionFilter}
                    onChange={(e) => setPositionFilter(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-background border border-border rounded-md focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  >
                    {positionOptions.map((pos) => (
                      <option key={pos} value={pos}>{pos}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              <div className="space-y-2">
                {filteredPlayers.map((player, index) => (
                  <div key={player.name} className="group flex items-center justify-between p-3 bg-secondary/80 rounded-xl hover:bg-secondary transition-all duration-200 hover:shadow-md">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white shadow-sm ${
                        index === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' :
                        index === 1 ? 'bg-gradient-to-br from-gray-400 to-gray-600' :
                        index === 2 ? 'bg-gradient-to-br from-amber-500 to-amber-700' :
                        'bg-gradient-to-br from-muted to-muted-foreground'
                      }`}>
                        <span className="text-sm">{index + 1}</span>
                      </div>
                      <img src={player.img} alt={player.name} className="w-10 h-10 rounded-lg shadow-sm" />
                      <div>
                        <div className="font-semibold text-card-foreground text-sm group-hover:text-primary transition-colors">{player.name}</div>
                        <div className="text-xs text-muted-foreground">{player.team} • {player.position}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="text-lg font-bold text-primary">{player.points} pts</div>
                        <div className="text-xs text-muted-foreground">{player.ownership}% • {player.value}M</div>
                      </div>
                      <button
                        onClick={() => {
                          setSelectedPlayer(player);
                          setShowPlayerDetails(true);
                        }}
                        className="p-2.5 text-primary hover:bg-primary/10 rounded-lg transition-all duration-200 hover:scale-105 focus:ring-2 focus:ring-primary/20"
                        title="Voir les détails"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Dream Team - 4-4-2 Formation Centered */}
      <Card className="modern-card">
        <CardHeader>
          <CardTitle className="text-lg lg:text-xl font-bold text-card-foreground flex items-center gap-2">
            <Crown className="w-5 h-5 text-primary" />
            Équipe de Rêve - GW {gameweek} (Formation 4-4-2)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="max-w-4xl mx-auto">
            {/* Goalkeeper */}
            <div className="text-center mb-6">
              <div className="text-sm font-semibold text-muted-foreground mb-3 flex items-center justify-center gap-2">
                🥅 Gardien
              </div>
              <div className="flex justify-center">
                <div className="flex items-center p-3 bg-secondary/60 rounded-lg hover:bg-secondary transition-colors">
                  <img src={dreamTeam[0].img} alt={dreamTeam[0].name} className="w-12 h-12 rounded mr-3" />
                  <div className="text-center">
                    <div className="font-semibold text-card-foreground text-base">{dreamTeam[0].name}</div>
                    <div className="text-xs text-muted-foreground">{dreamTeam[0].team}</div>
                    <div className="text-xl font-bold text-primary mt-1">{dreamTeam[0].points} pts</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Defenders */}
            <div className="mb-6">
              <div className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                🛡️ Défenseurs (4)
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {dreamTeam.filter(p => p.pos === 'DEF').slice(0, 4).map((player, idx) => (
                  <div key={idx} className="flex items-center p-2.5 bg-secondary/60 rounded-lg hover:bg-secondary transition-colors">
                    <img src={player.img} alt={player.name} className="w-10 h-10 rounded mr-2.5" />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-card-foreground text-sm truncate">{player.name}</div>
                      <div className="text-xs text-muted-foreground truncate">{player.team}</div>
                      <div className="text-base font-bold text-primary">{player.points} pts</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Midfielders */}
            <div className="mb-6">
              <div className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                ⚡ Milieux (4)
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {dreamTeam.filter(p => p.pos === 'MID').slice(0, 4).map((player, idx) => (
                  <div key={idx} className="flex items-center p-2.5 bg-secondary/60 rounded-lg hover:bg-secondary transition-colors">
                    <img src={player.img} alt={player.name} className="w-10 h-10 rounded mr-2.5" />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-card-foreground text-sm truncate">{player.name}</div>
                      <div className="text-xs text-muted-foreground truncate">{player.team}</div>
                      <div className="text-base font-bold text-primary">{player.points} pts</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Forwards */}
            <div>
              <div className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                🎯 Attaquants (2)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto">
                {dreamTeam.filter(p => p.pos === 'FWD').slice(0, 2).map((player, idx) => (
                  <div key={idx} className="flex items-center p-2.5 bg-secondary/60 rounded-lg hover:bg-secondary transition-colors">
                    <img src={player.img} alt={player.name} className="w-10 h-10 rounded mr-2.5" />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-card-foreground text-sm truncate">{player.name}</div>
                      <div className="text-xs text-muted-foreground truncate">{player.team}</div>
                      <div className="text-base font-bold text-primary">{player.points} pts</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Position Totals - Enhanced with Team Filter */}
      <Card className="modern-card">
        <CardHeader>
          <CardTitle className="text-lg lg:text-xl font-bold text-card-foreground flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" />
            Total Points par Poste - GW {gameweek}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Team Filter */}
          <div className="mb-4 p-3 bg-secondary/50 rounded-lg border border-border/50">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Équipe</label>
                <select
                  value={teamFilter}
                  onChange={(e) => setTeamFilter(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-background border border-border rounded-md focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                >
                  <option value="Tous">Toutes les équipes</option>
                  {teamOptions.filter(team => team !== 'Tous').map((team) => (
                    <option key={team} value={team}>{team}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {positionTotals.map((row) => (
              <div key={row.position} className="text-center p-4 bg-secondary/60 rounded-lg border border-border/30">
                <div className="text-lg font-bold text-primary">{row.totalPoints}</div>
                <div className="text-sm text-muted-foreground">{row.position}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Player Details Modal */}
      {showPlayerDetails && selectedPlayer && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Header with Close Button */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <img src={selectedPlayer.img} alt={selectedPlayer.name} className="w-20 h-20 rounded-lg shadow-lg" />
                  <div>
                    <h2 className="text-2xl font-bold text-card-foreground">{selectedPlayer.name}</h2>
                    <p className="text-muted-foreground text-lg">{selectedPlayer.team} • {selectedPlayer.position}</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowPlayerDetails(false)}
                  className="p-2 text-muted-foreground hover:text-card-foreground hover:bg-secondary rounded-lg transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Player Stats Overview */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="text-center p-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl border border-primary/20">
                  <div className="text-3xl font-bold text-primary">{selectedPlayer.points}</div>
                  <div className="text-sm text-muted-foreground font-medium">Points GW {gameweek}</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-chart-2/10 to-chart-2/5 rounded-xl border border-chart-2/20">
                  <div className="text-3xl font-bold text-chart-2">{selectedPlayer.ownership}%</div>
                  <div className="text-sm text-muted-foreground font-medium">% Sélection</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-chart-3/10 to-chart-3/5 rounded-xl border border-chart-3/20">
                  <div className="text-3xl font-bold text-chart-3">{selectedPlayer.value}M</div>
                  <div className="text-sm text-muted-foreground font-medium">Valeur</div>
                </div>
              </div>

              {/* Gameweek Performance Table */}
              <div>
                <h3 className="text-xl font-semibold text-card-foreground mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Performance par Journée
                </h3>
                <div className="bg-secondary/30 rounded-lg border border-border/50 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-secondary/50 border-b border-border/50">
                          <th className="px-4 py-3 text-left text-sm font-semibold text-card-foreground">Journée</th>
                          <th className="px-4 py-3 text-center text-sm font-semibold text-card-foreground">Points</th>
                          <th className="px-4 py-3 text-center text-sm font-semibold text-card-foreground">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedPlayer.gameweekStats.map((gw) => (
                          <React.Fragment key={gw.gw}>
                            <tr className="border-b border-border/30 hover:bg-secondary/50 transition-colors">
                              <td className="px-4 py-3">
                                <button
                                  onClick={() => setExpandedGW(expandedGW === gw.gw ? null : gw.gw)}
                                  className="flex items-center gap-2 text-left hover:text-primary transition-colors"
                                >
                                  <span className="font-semibold text-card-foreground">GW {gw.gw}</span>
                                  <ChevronDown className={`w-4 h-4 transition-transform ${expandedGW === gw.gw ? 'rotate-180' : ''}`} />
                                </button>
                              </td>
                              <td className="px-4 py-3 text-center">
                                <span className="text-lg font-bold text-primary">{gw.points} pts</span>
                              </td>
                              <td className="px-4 py-3 text-center">
                                <span className="text-sm text-muted-foreground">
                                  {gw.details.length} action{gw.details.length > 1 ? 's' : ''}
                                </span>
                              </td>
                            </tr>
                            
                            {/* Expanded Details Row */}
                            {expandedGW === gw.gw && (
                              <tr className="bg-muted/50">
                                <td colSpan="3" className="px-4 py-4">
                                  <div className="space-y-3">
                                    <div className="text-sm font-medium text-muted-foreground mb-2">
                                      Détail des points pour GW {gw.gw}:
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                      {gw.details.map((detail, idx) => (
                                        <div key={idx} className="flex items-center justify-between p-3 bg-background rounded-lg border border-border/30">
                                          <span className="text-sm text-card-foreground">{detail.action}</span>
                                          <span className="font-semibold text-primary text-lg">+{detail.points} pts</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .team-card {
          background: var(--secondary);
          border-radius: 12px;
          transition: all 0.2s ease;
          border: 1px solid var(--border);
        }
        
        .team-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        }
        
        .team-card.champion {
          background: linear-gradient(135deg, var(--chart-2), var(--chart-2)/0.8);
          color: white;
        }
        
        .team-card.podium {
          background: linear-gradient(135deg, var(--chart-3), var(--chart-3)/0.8);
          color: white;
        }
        
        .rank-badge {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
        }
        
        .rank-badge.gold {
          background: #FFD700;
          color: #000;
        }
        
        .rank-badge.silver {
          background: #C0C0C0;
          color: #000;
        }
        
        .rank-badge.bronze {
          background: #CD7F32;
          color: #fff;
        }
        
        .rank-badge.standard {
          background: var(--muted);
          color: var(--muted-foreground);
        }
      `}</style>
    </div>
  );
};

export default GameweekStats;
