import { Button } from "@/components/ui/button";
import { FaShoppingCart, FaSignOutAlt, FaDollarSign, FaHistory } from "react-icons/fa";
import { GiTrophyCup } from "react-icons/gi";
import { Team } from "@/lib/api";

interface TeamHeaderProps {
  team: Team;
  playerCount: number;
  onNavigateMarket: () => void;
  onNavigateTransfers: () => void;
  onLogout: () => void;
}

export const TeamHeader = ({ team, playerCount, onNavigateMarket, onNavigateTransfers, onLogout }: TeamHeaderProps) => {
  return (
    <header className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-xl border-b-4 border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full ring-4 ring-white/30">
              <GiTrophyCup className="w-10 h-10" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">{team.name}</h1>
              <p className="text-primary-foreground/80 text-sm">{playerCount} players in squad</p>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <div className="bg-accent text-accent-foreground px-6 py-3 rounded-xl font-bold text-lg flex items-center gap-2 shadow-lg">
              <FaDollarSign className="w-5 h-5" />
              <span>${parseFloat(team.budget).toLocaleString()}</span>
            </div>
            <Button
              variant="secondary"
              onClick={onNavigateMarket}
              className="shadow-lg hover:scale-105 transition-transform"
              size="lg"
            >
              <FaShoppingCart className="mr-2" />
              Market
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
            <Button
              variant="outline"
              onClick={onLogout}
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
  );
};
