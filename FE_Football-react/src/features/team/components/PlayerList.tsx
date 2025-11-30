import { Player, MarketListing } from "@/lib/api";
import { PlayerCard } from "./PlayerCard";

interface PlayerListProps {
  players: Player[];
  listings: MarketListing[];
  onList: (player: Player) => void;
  onCancelListing: (listingId: string) => void;
  cancellingListing: string | null;
}

export const PlayerList = ({ players, listings, onList, onCancelListing, cancellingListing }: PlayerListProps) => {
  const getPlayerListing = (playerId: string) => {
    return listings.find(l => l.player_id === playerId);
  };

  const positions = ["GK", "DEF", "MID", "ATT"];

  return (
    <div className="space-y-8">
      {positions.map((position) => {
        const positionPlayers = players.filter(p => p.position === position);
        
        if (positionPlayers.length === 0) return null;
        
        return (
          <div key={position}>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="bg-primary/10 px-4 py-2 rounded-lg">{position}</span>
              <span className="text-muted-foreground text-lg">({positionPlayers.length})</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {positionPlayers.map((player) => (
                <PlayerCard
                  key={player.id}
                  player={player}
                  listing={getPlayerListing(player.id)}
                  onList={onList}
                  onCancelListing={onCancelListing}
                  cancellingListing={cancellingListing}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};
