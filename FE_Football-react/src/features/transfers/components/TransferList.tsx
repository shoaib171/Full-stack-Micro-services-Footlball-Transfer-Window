import { GiSoccerBall } from "react-icons/gi";
import { Transfer } from "@/lib/api";
import { TransferCard } from "./TransferCard";

interface TransferListProps {
  transfers: Transfer[];
  myTeamId: string | null;
}

export const TransferList = ({ transfers, myTeamId }: TransferListProps) => {
  const isMyTeam = (teamId: string) => myTeamId === teamId;

  // For now, using IDs as names - in a real app, you'd fetch team/player names
  const getTeamName = (teamId: string) => {
    if (myTeamId === teamId) return "My Team";
    return `Team ${teamId.substring(0, 8)}...`;
  };

  const getPlayerName = (playerId: string) => {
    return `Player ${playerId.substring(0, 8)}...`;
  };

  if (transfers.length === 0) {
    return (
      <div className="text-center py-16">
        <GiSoccerBall className="w-20 h-20 text-muted-foreground/30 mx-auto mb-4" />
        <p className="text-xl text-muted-foreground">No transfer history yet</p>
        <p className="text-sm text-muted-foreground mt-2">
          Buy or sell players to see your transfer history here
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="mb-8 bg-card/50 backdrop-blur-sm rounded-2xl p-6 border-2 border-primary/20 shadow-lg">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <GiSoccerBall className="text-primary w-6 h-6" />
            <span className="font-semibold text-lg">{transfers.length} Transfers</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {transfers.map((transfer) => (
          <TransferCard
            key={transfer.id}
            transfer={transfer}
            isMyTeam={isMyTeam}
            getTeamName={getTeamName}
            getPlayerName={getPlayerName}
          />
        ))}
      </div>
    </>
  );
};
