import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FaArrowRight, FaDollarSign } from "react-icons/fa";
import { GiSoccerBall } from "react-icons/gi";
import { Transfer } from "@/lib/api";

interface TransferCardProps {
  transfer: Transfer;
  isMyTeam: (teamId: string) => boolean;
  getTeamName: (teamId: string) => string;
  getPlayerName: (playerId: string) => string;
}

export const TransferCard = ({ transfer, isMyTeam, getTeamName, getPlayerName }: TransferCardProps) => {
  const isBought = isMyTeam(transfer.buyer_team_id);
  const isSold = isMyTeam(transfer.seller_team_id);
  
  return (
    <Card className="hover:shadow-xl transition-all duration-300 border-2 bg-gradient-to-br from-card to-card/50">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start mb-3">
          <div className="bg-primary/10 p-3 rounded-full">
            <GiSoccerBall className="w-6 h-6 text-primary" />
          </div>
          {isBought && (
            <Badge className="bg-green-500/20 text-green-300 border-green-500/50">
              Bought
            </Badge>
          )}
          {isSold && (
            <Badge className="bg-red-500/20 text-red-300 border-red-500/50">
              Sold
            </Badge>
          )}
        </div>
        <CardTitle className="text-lg">{getPlayerName(transfer.player_id)}</CardTitle>
        <p className="text-xs text-muted-foreground">
          {new Date(transfer.occurred_at).toLocaleString()}
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">{getTeamName(transfer.seller_team_id)}</span>
            <FaArrowRight className="text-primary" />
            <span className="text-muted-foreground">{getTeamName(transfer.buyer_team_id)}</span>
          </div>
          <div className="bg-accent/20 rounded-lg p-3 border border-accent/30">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Transfer Fee</span>
              <div className="flex items-center gap-1 text-accent-foreground font-bold text-lg">
                <FaDollarSign className="w-4 h-4" />
                {parseFloat(transfer.price).toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
