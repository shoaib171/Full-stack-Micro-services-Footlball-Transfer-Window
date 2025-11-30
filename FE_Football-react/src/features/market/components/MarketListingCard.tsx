import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FaFutbol, FaDollarSign } from "react-icons/fa";
import { GiSoccerBall, GiTrophyCup } from "react-icons/gi";
import { MarketListing } from "@/lib/api";

interface MarketListingCardProps {
  listing: MarketListing;
  canAfford: boolean;
  onBuy: (listing: MarketListing) => void;
  buying: boolean;
}

const positionColors: Record<string, string> = {
  GK: "bg-purple-500/20 text-purple-300 border-purple-500/50",
  DEF: "bg-blue-500/20 text-blue-300 border-blue-500/50",
  MID: "bg-green-500/20 text-green-300 border-green-500/50",
  ATT: "bg-red-500/20 text-red-300 border-red-500/50",
};

export const MarketListingCard = ({ listing, canAfford, onBuy, buying }: MarketListingCardProps) => {
  const askingPrice = parseFloat(listing.price);
  const actualPrice = askingPrice * 0.95;
  
  return (
    <Card className="hover:shadow-2xl hover:scale-105 transition-all duration-300 border-2 hover:border-primary/50 bg-gradient-to-br from-card to-card/50">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start mb-3">
          <div className="bg-primary/10 p-3 rounded-full">
            <GiSoccerBall className="w-8 h-8 text-primary" />
          </div>
          <Badge
            className={`font-semibold border ${positionColors[listing.player_name.split(" ")[0]] || "bg-muted"}`}
          >
            {listing.player_name.split(" ")[0]}
          </Badge>
        </div>
        <CardTitle className="text-lg mb-1">{listing.player_name}</CardTitle>
        <p className="text-sm text-muted-foreground flex items-center gap-1">
          <FaFutbol className="w-3 h-3" />
          {listing.seller_team_name}
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="bg-accent/20 rounded-lg p-3 border border-accent/30">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-muted-foreground">Asking Price</span>
              <div className="flex items-center gap-1 text-accent-foreground font-bold text-xl">
                <FaDollarSign className="w-4 h-4" />
                {askingPrice.toLocaleString()}
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-accent/20">
              <span className="text-xs font-medium text-muted-foreground">You Pay (95%)</span>
              <div className="flex items-center gap-1 text-primary font-bold text-lg">
                <FaDollarSign className="w-3 h-3" />
                {actualPrice.toLocaleString()}
              </div>
            </div>
          </div>
          <Button
            onClick={() => onBuy(listing)}
            disabled={buying || !canAfford}
            className="w-full shadow-lg hover:scale-105 transition-transform font-semibold"
            size="lg"
          >
            {buying ? (
              <>
                <FaFutbol className="mr-2 animate-spin" />
                Buying...
              </>
            ) : (
              <>
                <GiTrophyCup className="mr-2" />
                Buy Player
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
