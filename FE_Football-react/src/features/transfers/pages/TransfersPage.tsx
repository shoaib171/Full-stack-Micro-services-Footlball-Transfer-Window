import { useNavigate } from "react-router-dom";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { TransferHeader } from "../components/TransferHeader";
import { TransferList } from "../components/TransferList";
import { useTransferData } from "../hooks/useTransferData";

const TransfersPage = () => {
  const navigate = useNavigate();
  const { transfers, myTeam, loading } = useTransferData();

  if (loading) {
    return <LoadingSpinner message="Loading transfer history..." />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <TransferHeader
        team={myTeam}
        transferCount={transfers.length}
        onNavigateTeam={() => navigate("/team")}
        onNavigateMarket={() => navigate("/market")}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <TransferList transfers={transfers} myTeamId={myTeam?.id || null} />
      </div>
    </div>
  );
};

export default TransfersPage;
