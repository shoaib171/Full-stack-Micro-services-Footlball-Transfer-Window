import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { marketApi, teamApi, MarketListing, Team } from "@/lib/api";

export const useMarketData = () => {
  const navigate = useNavigate();
  const [listings, setListings] = useState<MarketListing[]>([]);
  const [myTeam, setMyTeam] = useState<Team | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async (opts?: { searchTerm?: string; minPrice?: string; maxPrice?: string; status?: string }) => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      navigate("/");
      return;
    }

    try {
      setLoading(true);

      const teamsResponse = await teamApi.getMyTeams(token);
      if (teamsResponse.items.length > 0) {
        setMyTeam(teamsResponse.items[0]);
      }

      const params: any = {};
      
      if (opts?.status) {
        params.status = opts.status;
      }
      
      if (opts?.searchTerm) {
        params.player = opts.searchTerm;
        params.team = opts.searchTerm;
      }
      
      if (opts?.minPrice) {
        params.minPrice = parseFloat(opts.minPrice);
      }
      
      if (opts?.maxPrice) {
        params.maxPrice = parseFloat(opts.maxPrice);
      }

      const listingsResponse = await marketApi.getListings(token, params);
      
      setListings(listingsResponse.items);
    } catch (error) {
      toast.error("Failed to load market data");
      console.error("Error fetching market data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return {
    listings,
    myTeam,
    loading,
    setListings,
    setMyTeam,
    refetchData: fetchData,
  };
};
