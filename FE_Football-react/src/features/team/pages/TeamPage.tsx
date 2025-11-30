import { useNavigate } from "react-router-dom";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { TeamHeader } from "../components/TeamHeader";
import { PlayerList } from "../components/PlayerList";
import { ListingDialog } from "../components/ListingDialog";
import { useTeamData } from "../hooks/useTeamData";
import { usePlayerListing } from "../hooks/usePlayerListing";
import { useTeamLogout } from "../hooks/useTeamLogout";
import { Button } from "@/components/ui/button";
import { FaShoppingCart, FaSignOutAlt, FaHistory } from "react-icons/fa";
import { GiTrophyCup } from "react-icons/gi";

const TeamPage = () => {
  const navigate = useNavigate();
  const { team, players, myListings, loading, error, setMyListings } = useTeamData();
  const { handleLogout } = useTeamLogout();
  
  const {
    listingPlayer,
    listingPrice,
    listingDialogOpen,
    cancellingListing,
    setListingPrice,
    setListingDialogOpen,
    openListingDialog,
    handleCreateListing,
    handleCancelListing,
  } = usePlayerListing({ team, players, myListings, setMyListings });

  if (loading) {
    return <LoadingSpinner message="Loading your team..." />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        <header className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-xl border-b-4 border-accent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-4">
                <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full ring-4 ring-white/30">
                  <GiTrophyCup className="w-10 h-10" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold tracking-tight">Fantasy Football Manager</h1>
                  <p className="text-primary-foreground/80 text-sm">Logged in as: {localStorage.getItem("userEmail")}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 flex-wrap justify-center">
                <Button
                  variant="secondary"
                  onClick={() => navigate("/market")}
                  className="shadow-lg hover:scale-105 transition-transform"
                  size="lg"
                >
                  <FaShoppingCart className="mr-2" />
                  Market
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => navigate("/transfers")}
                  className="shadow-lg hover:scale-105 transition-transform"
                  size="lg"
                >
                  <FaHistory className="mr-2" />
                  Transfers
                </Button>
                <Button
                  variant="outline"
                  onClick={handleLogout}
                  className="shadow-lg hover:scale-105 transition-transform bg-white/10 hover:bg-white/20"
                  size="lg"
                >
                  <FaSignOutAlt className="mr-2" />
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </header>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="text-center py-12">
            <EmptyState icon={null} message={error} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <TeamHeader
        team={team}
        playerCount={players.length}
        onNavigateMarket={() => navigate("/market")}
        onNavigateTransfers={() => navigate("/transfers")}
        onLogout={handleLogout}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <PlayerList
          players={players}
          listings={myListings}
          onList={openListingDialog}
          onCancelListing={handleCancelListing}
          cancellingListing={cancellingListing}
        />
      </div>

      <ListingDialog
        open={listingDialogOpen}
        player={listingPlayer}
        price={listingPrice}
        onPriceChange={setListingPrice}
        onConfirm={handleCreateListing}
        onCancel={() => setListingDialogOpen(false)}
      />
    </div>
  );
};

export default TeamPage;
