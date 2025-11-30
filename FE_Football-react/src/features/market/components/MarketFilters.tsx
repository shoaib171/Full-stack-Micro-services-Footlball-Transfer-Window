import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FaSearch, FaFilter, FaDollarSign } from "react-icons/fa";

interface MarketFiltersProps {
  searchTerm: string;
  minPrice: string;
  maxPrice: string;
  status: string;
  onSearchChange: (value: string) => void;
  onMinPriceChange: (value: string) => void;
  onMaxPriceChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

export const MarketFilters = ({ searchTerm, minPrice, maxPrice, status, onSearchChange, onMinPriceChange, onMaxPriceChange, onStatusChange }: MarketFiltersProps) => {
  return (
    <Card className="mb-8 border-2 border-primary/20 bg-card/50 backdrop-blur-sm shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3">
          <FaFilter className="text-primary w-5 h-5" />
          <CardTitle className="text-xl">Search & Filter</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <Select value={status} onValueChange={onStatusChange}>
              <SelectTrigger className="border-2 focus:border-primary">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="sold">Sold</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by player or team name..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 border-2 focus:border-primary"
            />
          </div>
          <div className="relative">
            <FaDollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            <Input
              type="number"
              placeholder="Min price..."
              value={minPrice}
              onChange={(e) => onMinPriceChange(e.target.value)}
              className="pl-10 border-2 focus:border-primary"
            />
          </div>
          <div className="relative">
            <FaDollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            <Input
              type="number"
              placeholder="Max price..."
              value={maxPrice}
              onChange={(e) => onMaxPriceChange(e.target.value)}
              className="pl-10 border-2 focus:border-primary"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
