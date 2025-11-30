import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { marketApi, teamApi, MarketListing, Team } from "@/lib/api";

interface UsePlayerPurchaseProps {
  myTeam: Team | null;
  setListings: (updater: (prev: MarketListing[]) => MarketListing[]) => void;
  setMyTeam: (team: Team) => void;
  refetchData: () => void;
}

export const usePlayerPurchase = ({ myTeam, setListings, setMyTeam, refetchData }: UsePlayerPurchaseProps) => {
  const navigate = useNavigate();
  const [buying, setBuying] = useState<string | null>(null);

  const handleBuy = async (listing: MarketListing) => {
    if (!myTeam) {
      toast.error("Team information not available");
      return;
    }

    if (listing.seller_team_id === myTeam.id) {
      toast.error("You cannot buy your own listing");
      return;
    }

    const token = localStorage.getItem("authToken");
    if (!token) {
      navigate("/");
      return;
    }

    const askingPrice = parseFloat(listing.price);
    const actualPrice = askingPrice * 0.95; // Buy at 95% of asking price
    const teamBudget = parseFloat(myTeam.budget);

    if (teamBudget < actualPrice) {
      toast.error("Insufficient budget to buy this player");
      return;
    }

    try {
      setBuying(listing.id);
      
      // Fetch current team to check player count
      const teamsResponse = await teamApi.getMyTeams(token);
      if (teamsResponse.items.length > 0) {
        const currentTeam = teamsResponse.items[0];
        const playersResponse = await teamApi.getTeamPlayers(currentTeam.id, token);
        
        // Check team size constraint: must have at most 25 players
        if (playersResponse.items.length >= 25) {
          toast.error("Cannot buy player. Maximum 25 players allowed in team.");
          setBuying(null);
          return;
        }
      }

      const result = await marketApi.buyListing(token, listing.id, myTeam.id);

      toast.success(
        `Successfully bought ${listing.player_name}! Paid $${actualPrice.toLocaleString()}`,
        { duration: 4000 }
      );

      // Immediately remove the listing from the UI
      setListings((prevListings) => prevListings.filter((l) => l.id !== listing.id));

      // Update team budget from API response
      if (result.buyerBudget) {
        setMyTeam({
          ...myTeam,
          budget: result.buyerBudget,
        });
      }

      // Refresh listings from server to ensure sync
      setTimeout(() => refetchData(), 1000);
    } catch (error: any) {
      toast.error(error.message || "Failed to buy player");
      console.error("Error buying player:", error);
    } finally {
      setBuying(null);
    }
  };

  return {
    buying,
    handleBuy,
  };
};
