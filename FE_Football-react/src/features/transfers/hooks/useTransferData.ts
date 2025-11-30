import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { transferApi, teamApi, Transfer, Team } from "@/lib/api";

export const useTransferData = () => {
  const navigate = useNavigate();
  const [transfers, setTransfers] = useState<Transfer[]>([]);
  const [myTeam, setMyTeam] = useState<Team | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchTransferData = async () => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      navigate("/");
      return;
    }

    try {
      setLoading(true);

      // Get team first
      const teamsResponse = await teamApi.getMyTeams(token);
      if (teamsResponse.items.length > 0) {
        const team = teamsResponse.items[0];
        setMyTeam(team);

        // Then get transfers for this team
        const transfersResponse = await transferApi.getTransfers(token, team.id, {
          limit: 50,
          offset: 0,
        });
        setTransfers(transfersResponse.items);
      }
    } catch (error) {
      toast.error("Failed to load transfer history");
      console.error("Error fetching transfer data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransferData();
  }, [navigate]);

  return {
    transfers,
    myTeam,
    loading,
    refetchTransferData: fetchTransferData,
  };
};
