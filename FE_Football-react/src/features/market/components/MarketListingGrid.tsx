import { GiSoccerBall } from "react-icons/gi";
import { MarketListing, Team } from "@/lib/api";
import { MarketListingCard } from "./MarketListingCard";

interface MarketListingGridProps {
  listings: MarketListing[];
  team: Team | null;
  buyingListingId: string | null;
  onBuy: (listing: MarketListing) => void;
}

export const MarketListingGrid = ({ listings, team, buyingListingId, onBuy }: MarketListingGridProps) => {
  if (listings.length === 0) {
    return (
      <div className="text-center py-16">
        <GiSoccerBall className="w-20 h-20 text-muted-foreground/30 mx-auto mb-4" />
        <p className="text-xl text-muted-foreground">No players match your search criteria</p>
      </div>
    );
  }

  return (
    <>
      <div className="mb-8 bg-card/50 backdrop-blur-sm rounded-2xl p-6 border-2 border-primary/20 shadow-lg">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <GiSoccerBall className="text-primary w-6 h-6" />
            <span className="font-semibold text-lg">{listings.length} Players Available</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {listings.map((listing) => {
          const actualPrice = parseFloat(listing.price) * 0.95;
          const canAfford = team ? parseFloat(team.budget) >= actualPrice : false;
          
          return (
            <MarketListingCard
              key={listing.id}
              listing={listing}
              canAfford={canAfford}
              onBuy={onBuy}
              buying={buyingListingId === listing.id}
            />
          );
        })}
      </div>
    </>
  );
};
