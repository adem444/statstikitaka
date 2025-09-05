import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  AlertTriangle, 
  XCircle, 
  UserX, 
  Clock, 
  Activity,
  Shield,
  AlertCircle
} from 'lucide-react';

const InjuriesSuspensions = ({ gameweek }) => {
  // Mock data for injuries and suspensions
  const injuredPlayers = [
    { name: "Raki Aouani", team: "CHE", img: "/ess.webp", reason: "Ischio-jambiers", status: "Absent" },
    { name: "Raki Aouani", team: "LIV", img: "/ess.webp", reason: "Hanche", status: "Incertain" },
    { name: "Raki Aouani", team: "CHE", img: "/ess.webp", reason: "LCA", status: "Absent" },
  ];

  const suspendedPlayers = [
    { name: "Raki Aouani", team: "MUN", img: "/ess.webp", reason: "Carton rouge", status: "Absent" },
    { name: "Raki Aouani", team: "NEW", img: "/ess.webp", reason: "Accumulation de jaunes", status: "Absent" },
  ];

  const absents = [
    ...injuredPlayers.filter((p) => p.status === 'Absent'),
    ...suspendedPlayers,
  ];
  const doubtfulPlayers = injuredPlayers.filter((p) => p.status === 'Incertain');

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 lg:gap-4 mb-6">
        <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-card-foreground">
          Statut Joueurs
        </h2>
        {gameweek && (
          <div className="px-3 py-1.5 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-full text-sm font-medium shadow-lg">
            GW {gameweek}
          </div>
        )}
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        <Card className="modern-card hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <div className="w-2 h-2 bg-destructive rounded-full"></div>
              <UserX className="w-4 h-4" />
              Joueurs Absents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl lg:text-3xl font-bold text-destructive">{absents.length}</div>
            <div className="text-sm text-muted-foreground mt-1">Blessés et suspendus</div>
          </CardContent>
        </Card>

        <Card className="modern-card hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <div className="w-2 h-2 bg-chart-3 rounded-full"></div>
              <Clock className="w-4 h-4" />
              Joueurs Incertains
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl lg:text-3xl font-bold text-chart-3">{doubtfulPlayers.length}</div>
            <div className="text-sm text-muted-foreground mt-1">Statut à confirmer</div>
          </CardContent>
        </Card>

        <Card className="modern-card hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <Activity className="w-4 h-4" />
              Total Affectés
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl lg:text-3xl font-bold text-primary">{absents.length + doubtfulPlayers.length}</div>
            <div className="text-sm text-muted-foreground mt-1">Tous statuts confondus</div>
          </CardContent>
        </Card>
      </div>

      {/* Liste des absents */}
      <Card className="modern-card">
        <CardHeader>
          <CardTitle className="text-lg lg:text-xl font-bold text-card-foreground flex items-center gap-2">
            <XCircle className="w-5 h-5 text-destructive" />
            Liste des absents
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 lg:space-y-4">
            {absents.map((player, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 lg:p-4 bg-secondary rounded-xl hover-lift">
                <div className="flex items-center gap-3 lg:gap-4">
                  <img src={player.img} alt={player.name} className="w-8 " />
                  <div>
                    <div className="font-semibold text-card-foreground text-sm lg:text-base truncate max-w-[160px] sm:max-w-none">{player.name}</div>
                    <div className="text-xs lg:text-sm text-muted-foreground">{player.team}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-destructive">{player.status}</div>
                  <div className="text-xs text-muted-foreground">{player.reason}</div>
                </div>
              </div>
            ))}
            {absents.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Shield className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-sm">Aucun joueur absent pour cette journée</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Liste des incertains */}
      <Card className="modern-card">
        <CardHeader>
          <CardTitle className="text-lg lg:text-xl font-bold text-card-foreground flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-chart-3" />
            Liste des incertains
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 lg:space-y-4">
            {doubtfulPlayers.map((player, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 lg:p-4 bg-secondary rounded-xl hover-lift">
                <div className="flex items-center gap-3 lg:gap-4">
                  <img src={player.img} alt={player.name} className="w-8" />
                  <div>
                    <div className="font-semibold text-card-foreground text-sm lg:text-base truncate max-w-[160px] sm:max-w-none">{player.name}</div>
                    <div className="text-xs lg:text-sm text-muted-foreground">{player.team}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-chart-3">{player.status}</div>
                  <div className="text-xs text-muted-foreground">{player.reason}</div>
                </div>
              </div>
            ))}
            {doubtfulPlayers.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-sm">Aucun joueur incertain pour cette journée</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

    
    </div>
  );
};

export default InjuriesSuspensions; 