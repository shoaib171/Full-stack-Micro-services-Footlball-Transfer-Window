import { Button } from "@/components/ui/button";
import { FaHome, FaDollarSign, FaHistory } from "react-icons/fa";
import { GiTrophyCup } from "react-icons/gi";
import { Team } from "@/lib/api";

interface MarketHeaderProps {
  team: Team | null;
  onNavigateTeam: () => void;
  onNavigateTransfers: () => void;
}

export const MarketHeader = ({ team, onNavigateTeam, onNavigateTransfers }: MarketHeaderProps) => {
  return (
    <header className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-xl border-b-4 border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full ring-4 ring-white/30">
              <GiTrophyCup className="w-10 h-10" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Transfer Market</h1>
              <p className="text-primary-foreground/80 text-sm">Buy the best players for your team</p>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-wrap justify-center">
            {team && (
              <div className="bg-accent text-accent-foreground px-6 py-3 rounded-xl font-bold text-lg flex items-center gap-2 shadow-lg">
                <FaDollarSign className="w-5 h-5" />
                <span>${parseFloat(team.budget).toLocaleString()}</span>
              </div>
            )}
            <Button
              variant="secondary"
              onClick={onNavigateTeam}
              className="shadow-lg hover:scale-105 transition-transform"
              size="lg"
            >
              <FaHome className="mr-2" />
              My Team
            </Button>
            <Button
              variant="secondary"
              onClick={onNavigateTransfers}
              className="shadow-lg hover:scale-105 transition-transform"
              size="lg"
            >
              <FaHistory className="mr-2" />
              Transfers
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
