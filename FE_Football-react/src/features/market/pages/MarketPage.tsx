import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { MarketHeader } from "../components/MarketHeader";
import { MarketFilters } from "../components/MarketFilters";
import { MarketListingGrid } from "../components/MarketListingGrid";
import { useMarketData } from "../hooks/useMarketData";
import { useMarketFilters } from "../hooks/useMarketFilters";
import { usePlayerPurchase } from "../hooks/usePlayerPurchase";

const MarketPage = () => {
  const navigate = useNavigate();
  const { listings, myTeam, loading, setListings, setMyTeam, refetchData } = useMarketData();
  
  const { searchTerm, minPrice, maxPrice, status, filteredListings, setSearchTerm, setMinPrice, setMaxPrice, setStatus } = useMarketFilters({
    listings,
    myTeam,
  });

  const { buying, handleBuy } = usePlayerPurchase({
    myTeam,
    setListings,
    setMyTeam,
    refetchData,
  });

  useEffect(() => {
    refetchData({ searchTerm, minPrice, maxPrice, status });
  }, [searchTerm, minPrice, maxPrice, status]);

  if (loading) {
    return <LoadingSpinner message="Loading transfer market..." />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <MarketHeader 
        team={myTeam} 
        onNavigateTeam={() => navigate("/team")} 
        onNavigateTransfers={() => navigate("/transfers")}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <MarketFilters
          searchTerm={searchTerm}
          minPrice={minPrice}
          maxPrice={maxPrice}
          status={status}
          onSearchChange={setSearchTerm}
          onMinPriceChange={setMinPrice}
          onMaxPriceChange={setMaxPrice}
          onStatusChange={setStatus}
        />

        <MarketListingGrid
          listings={filteredListings}
          team={myTeam}
          buyingListingId={buying}
          onBuy={handleBuy}
        />
      </div>
    </div>
  );
};

export default MarketPage;
