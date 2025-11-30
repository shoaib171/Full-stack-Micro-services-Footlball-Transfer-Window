import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { teamApi, marketApi, Team, Player, MarketListing } from "@/lib/api";

export const useTeamData = () => {
  const navigate = useNavigate();
  const [team, setTeam] = useState<Team | null>(null);
  const [players, setPlayers] = useState<Player[]>([]);
  const [myListings, setMyListings] = useState<MarketListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTeamData = async (retryCount = 0) => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      navigate("/");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const teamsResponse = await teamApi.getMyTeams(token);
      if (teamsResponse.items.length > 0) {
        const myTeam = teamsResponse.items[0];
        setTeam(myTeam);

        const playersResponse = await teamApi.getTeamPlayers(myTeam.id, token);
        setPlayers(playersResponse.items);

        const listingsResponse = await marketApi.getListings(token, { limit: 20 });
        const teamListings = listingsResponse.items.filter(
          l => l.seller_team_id === myTeam.id && l.status === 'active'
        );
        setMyListings(teamListings);
        setLoading(false);
      } else {
        // Team not found yet, retry up to 10 times with 2 second intervals
        if (retryCount < 10) {
          setTimeout(() => fetchTeamData(retryCount + 1), 2000);
        } else {
          setError("No team found for this account");
          setLoading(false);
        }
      }
    } catch (error) {
      setError("Failed to connect to server. Please check your API configuration.");
      toast.error("Failed to load team data");
      console.error("Error fetching team data:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeamData();
  }, [navigate]);

  return {
    team,
    players,
    myListings,
    loading,
    error,
    setMyListings,
    refetchTeamData: fetchTeamData,
  };
};
