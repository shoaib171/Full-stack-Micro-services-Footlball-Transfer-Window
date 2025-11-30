import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { marketApi, Team, Player, MarketListing } from "@/lib/api";

interface UsePlayerListingProps {
  team: Team | null;
  players: Player[];
  myListings: MarketListing[];
  setMyListings: (listings: MarketListing[]) => void;
}

export const usePlayerListing = ({ team, players, myListings, setMyListings }: UsePlayerListingProps) => {
  const navigate = useNavigate();
  const [listingPlayer, setListingPlayer] = useState<Player | null>(null);
  const [listingPrice, setListingPrice] = useState("");
  const [listingDialogOpen, setListingDialogOpen] = useState(false);
  const [cancellingListing, setCancellingListing] = useState<string | null>(null);

  const openListingDialog = (player: Player) => {
    if (players.length <= 15) {
      toast.error("Cannot list player. Minimum 15 players required in team.");
      return;
    }
    setListingPlayer(player);
    setListingPrice("");
    setListingDialogOpen(true);
  };

  const handleCreateListing = async () => {
    if (!team || !listingPlayer) return;

    const price = parseFloat(listingPrice);
    if (isNaN(price) || price <= 0) {
      toast.error("Please enter a valid price");
      return;
    }

    const token = localStorage.getItem("authToken");
    if (!token) {
      navigate("/");
      return;
    }

    try {
      const listing = await marketApi.createListing(token, {
        sellerTeamId: team.id,
        playerId: listingPlayer.id,
        price: price,
      });

      toast.success(`${listingPlayer.name} listed for $${price.toLocaleString()}!`, {
        duration: 4000,
      });
      setMyListings([...myListings, listing]);
      setListingDialogOpen(false);
    } catch (error: any) {
      toast.error(error.message || "Failed to list player");
      console.error("Error listing player:", error);
    }
  };

  const handleCancelListing = async (listingId: string) => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      navigate("/");
      return;
    }

    try {
      setCancellingListing(listingId);
      await marketApi.cancelListing(token, listingId);
      
      const listing = myListings.find(l => l.id === listingId);
      toast.success(`Listing cancelled for ${listing?.player_name}`, {
        duration: 3000,
      });
      
      setMyListings(myListings.filter(l => l.id !== listingId));
    } catch (error: any) {
      toast.error(error.message || "Failed to cancel listing");
      console.error("Error cancelling listing:", error);
    } finally {
      setCancellingListing(null);
    }
  };

  return {
    listingPlayer,
    listingPrice,
    listingDialogOpen,
    cancellingListing,
    setListingPrice,
    setListingDialogOpen,
    openListingDialog,
    handleCreateListing,
    handleCancelListing,
  };
};
