import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FaFutbol, FaDollarSign } from "react-icons/fa";
import { GiSoccerBall } from "react-icons/gi";
import { Player, MarketListing } from "@/lib/api";

interface PlayerCardProps {
  player: Player;
  listing: MarketListing | undefined;
  onList: (player: Player) => void;
  onCancelListing: (listingId: string) => void;
  cancellingListing: string | null;
}

const positionColors: Record<string, string> = {
  GK: "bg-purple-500/20 text-purple-300 border-purple-500/50",
  DEF: "bg-blue-500/20 text-blue-300 border-blue-500/50",
  MID: "bg-green-500/20 text-green-300 border-green-500/50",
  ATT: "bg-red-500/20 text-red-300 border-red-500/50",
};

export const PlayerCard = ({ player, listing, onList, onCancelListing, cancellingListing }: PlayerCardProps) => {
  return (
    <Card className="hover:shadow-2xl hover:scale-105 transition-all duration-300 border-2 hover:border-primary/50 bg-gradient-to-br from-card to-card/50">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start mb-3">
          <div className="bg-primary/10 p-3 rounded-full">
            <GiSoccerBall className="w-8 h-8 text-primary" />
          </div>
          <Badge className={`font-semibold border ${positionColors[player.position] || "bg-muted"}`}>
            {player.position}
          </Badge>
        </div>
        <CardTitle className="text-lg">{player.name}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {listing ? (
            <>
              <div className="bg-accent/20 rounded-lg p-3 border border-accent/30">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">Listed for</span>
                  <div className="flex items-center gap-1 text-accent-foreground font-bold text-lg">
                    <FaDollarSign className="w-4 h-4" />
                    {parseFloat(listing.price).toLocaleString()}
                  </div>
                </div>
              </div>
              <Badge variant="secondary" className="w-full justify-center py-2 bg-accent/30 text-accent-foreground border-accent/50">
                <FaFutbol className="mr-2 w-3 h-3" />
                Listed on Market
              </Badge>
              <Button
                onClick={() => onCancelListing(listing.id)}
                variant="destructive"
                disabled={cancellingListing === listing.id}
                className="w-full shadow-lg hover:scale-105 transition-transform"
              >
                {cancellingListing === listing.id ? (
                  <>
                    <FaFutbol className="mr-2 animate-spin" />
                    Cancelling...
                  </>
                ) : (
                  <>Cancel Listing</>
                )}
              </Button>
            </>
          ) : (
            <>
              <Badge variant="outline" className="w-full justify-center py-2 border-primary/30">
                Available
              </Badge>
              <Button
                onClick={() => onList(player)}
                className="w-full shadow-lg hover:scale-105 transition-transform"
              >
                <FaDollarSign className="mr-2" />
                List for Sale
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
